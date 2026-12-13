'use strict';

const Project = require('../../core/project.js');
const ProjectBrain = require('../../core/project-brain.js');
const { requireUuid, requireRevision, revisionConflict, unavailable } = require('./contracts.js');
const { assertMigrationHistory } = require('./migrations.js');

function rows(result) { return result && Array.isArray(result.rows) ? result.rows : []; }
function row(result) { return rows(result)[0] || null; }
function copy(value) { return JSON.parse(JSON.stringify(value)); }

async function withOwner(pool, ownerId, work) {
  requireUuid(ownerId, 'ownerId');
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query("SELECT set_config('codely.account_id', $1, true)", [ownerId]);
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    try { await client.query('ROLLBACK'); } catch (ignore) {}
    throw error;
  } finally { client.release(); }
}

function projectView(record) {
  if (!record) return null;
  const brain = ProjectBrain.normalize(record.brain || {});
  return {
    id: record.id,
    revision: Number(record.revision),
    archived: !!record.archived,
    createdAt: new Date(record.created_at).toISOString(),
    updatedAt: new Date(record.updated_at).toISOString(),
    project: Project.normalize(record.document),
    brain: copy(brain),
    brainSummary: ProjectBrain.summary(brain)
  };
}

function createPostgresProjectRepository(pool) {
  if (!pool || typeof pool.query !== 'function' || typeof pool.connect !== 'function') throw unavailable('A PostgreSQL pool is required.');
  return {
    create: async function (ownerId, document, options) {
      const normalized = Project.normalize(document), brain = ProjectBrain.empty();
      return withOwner(pool, ownerId, async function (client) {
        const result = await client.query('INSERT INTO codely_projects (owner_id, document, brain) VALUES ($1, $2::jsonb, $3::jsonb) RETURNING *', [ownerId, JSON.stringify(normalized), JSON.stringify(brain)]);
        return projectView(row(result));
      });
    },
    list: async function (ownerId, includeArchived) {
      return withOwner(pool, ownerId, async function (client) {
        const result = await client.query('SELECT * FROM codely_projects WHERE owner_id = $1 AND ($2::boolean OR archived = false) ORDER BY updated_at DESC', [ownerId, !!includeArchived]);
        return rows(result).map(projectView);
      });
    },
    get: async function (ownerId, projectId) {
      requireUuid(projectId, 'projectId');
      return withOwner(pool, ownerId, async function (client) {
        return projectView(row(await client.query('SELECT * FROM codely_projects WHERE id = $1 AND owner_id = $2', [projectId, ownerId])));
      });
    },
    save: async function (ownerId, projectId, baseRevision, document, label) {
      requireUuid(ownerId, 'ownerId'); requireUuid(projectId, 'projectId'); requireRevision(baseRevision, 'baseRevision');
      const normalized = Project.normalize(document), client = await pool.connect();
      try {
        await client.query('BEGIN');
        await client.query("SELECT set_config('codely.account_id', $1, true)", [ownerId]);
        const locked = row(await client.query('SELECT * FROM codely_projects WHERE id = $1 AND owner_id = $2 FOR UPDATE', [projectId, ownerId]));
        if (!locked) { await client.query('ROLLBACK'); return null; }
        if (Number(locked.revision) !== baseRevision) { await client.query('ROLLBACK'); throw revisionConflict(Number(locked.revision)); }
        if (locked.archived) { await client.query('ROLLBACK'); const error = new Error('Restore this archived project before saving it.'); error.code = 'project_archived'; error.status = 409; throw error; }
        await client.query(
          'INSERT INTO codely_project_revisions (project_id, revision, document, brain, label, created_by) VALUES ($1,$2,$3::jsonb,$4::jsonb,$5,$6)',
          [projectId, baseRevision, JSON.stringify(locked.document), JSON.stringify(locked.brain || {}), String(label || 'Saved revision').slice(0, 80), ownerId]
        );
        const updated = row(await client.query(
          'UPDATE codely_projects SET document=$1::jsonb, revision=revision+1, updated_at=now() WHERE id=$2 AND owner_id=$3 AND revision=$4 RETURNING *',
          [JSON.stringify(normalized), projectId, ownerId, baseRevision]
        ));
        if (!updated) { await client.query('ROLLBACK'); throw revisionConflict(baseRevision + 1); }
        await client.query('COMMIT');
        return projectView(updated);
      } catch (error) {
        try { await client.query('ROLLBACK'); } catch (ignore) {}
        throw error;
      } finally { client.release(); }
    },
    history: async function (ownerId, projectId) {
      requireUuid(projectId, 'projectId');
      return withOwner(pool, ownerId, async function (client) {
        const current = row(await client.query('SELECT revision, updated_at FROM codely_projects WHERE id=$1 AND owner_id=$2', [projectId, ownerId]));
        if (!current) return null;
        const result = await client.query('SELECT revision, created_at, label FROM codely_project_revisions WHERE project_id=$1 ORDER BY revision DESC', [projectId]);
        return [{ revision: Number(current.revision), at: new Date(current.updated_at).toISOString(), label: 'Current' }].concat(rows(result).map(function (item) {
          return { revision: Number(item.revision), at: new Date(item.created_at).toISOString(), label: item.label };
        }));
      });
    }
  };
}

async function assertSchemaCompatibility(pool, expectedVersion, expectedMigrations) {
  const result = await pool.query('SELECT max(version) AS version FROM codely_schema_migrations');
  const actual = Number(row(result) && row(result).version || 0);
  if (actual !== expectedVersion) {
    const error = unavailable('Database schema version ' + actual + ' is incompatible with application schema version ' + expectedVersion + '.');
    error.code = 'schema_version_mismatch'; error.details = { expected: expectedVersion, actual: actual };
    throw error;
  }
  if (expectedMigrations) await assertMigrationHistory(pool, expectedMigrations);
  return actual;
}

module.exports = { createPostgresProjectRepository, assertSchemaCompatibility, projectView, withOwner };
