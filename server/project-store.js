'use strict';
/* Durable, tenant-isolated project persistence. The public project configuration is validated by
   core/project.js; ownership, revisions and archive state are server-controlled metadata. */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const Project = require('../core/project.js');
const ProjectBrain = require('../core/project-brain.js');

const HISTORY_LIMIT = 30;

function fault(message, status, code) {
  const e = new Error(message); e.status = status || 400; e.code = code || 'project_error'; return e;
}
function createProjectStore(file, options) {
  options = options || {};
  const now = options.now || function () { return new Date().toISOString(); };
  const uid = options.uid || function () { return crypto.randomUUID(); };
  let data = { version: 1, projects: [] }, mtime = -1, seenFile = false;

  function load() {
    let stat;
    try { stat = fs.statSync(file); } catch (e) { if (e.code !== 'ENOENT') throw e; stat = null; }
    const stamp = stat ? stat.mtimeMs : 0;
    if (stamp === mtime) return;
    if (!stat) {
      if (seenFile) throw new Error('Previously initialized project store is unavailable. Restore a validated backup before writing.');
      data = { version: 1, projects: [] }; mtime = stamp; return;
    }
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.projects)) throw new Error('Project store format is invalid. Restore a validated backup before writing.');
    data = parsed;
    mtime = stamp;
    seenFile = true;
  }
  function save(next) {
    const temp = file + '.' + process.pid + '.' + crypto.randomUUID() + '.tmp';
    try {
      fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
      fs.writeFileSync(temp, JSON.stringify(next, null, 2), { mode: 0o600, flag: 'wx' });
      fs.renameSync(temp, file);
    } catch (error) {
      try { fs.unlinkSync(temp); } catch (ignore) {}
      throw error;
    }
    data = next;
    seenFile = true;
    try { mtime = fs.statSync(file).mtimeMs; } catch (ignore) { mtime = -1; }
  }
  function insert(record) {
    save({ version: 1, projects: data.projects.concat([record]) });
    return current(record);
  }
  function replace(record, next) {
    save({ version: 1, projects: data.projects.map(function (entry) { return entry === record ? next : entry; }) });
    return current(next);
  }
  function owned(ownerId, projectId) {
    load();
    return data.projects.find(function (record) { return record.id === projectId && record.ownerId === ownerId; }) || null;
  }
  function current(record) {
    const brain = ProjectBrain.normalize(record.brain || {});
    return {
      id: record.id,
      revision: record.revision,
      archived: !!record.archived,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      project: Project.copy(record.project),
      brain: Project.copy(brain),
      brainSummary: ProjectBrain.summary(brain)
    };
  }
  function summary(record) {
    return {
      id: record.id,
      revision: record.revision,
      archived: !!record.archived,
      createdAt: record.createdAt,
      updatedAt: record.updatedAt,
      name: record.project.name,
      description: record.project.description,
      type: record.project.type,
      visibility: record.project.visibility,
      pageCount: record.project.pages.length,
      brainConfigured: ProjectBrain.configured(record.brain || {})
    };
  }
  function expect(record, baseRevision) {
    if (!Number.isInteger(baseRevision) || baseRevision < 1) throw fault('baseRevision must be a positive integer.', 400, 'invalid_revision');
    if (record.revision !== baseRevision) {
      const e = fault('This project changed on another device. Reload it before saving again.', 409, 'revision_conflict');
      e.currentRevision = record.revision; throw e;
    }
  }
  function checkpoint(record, label) {
    record.history.unshift({ revision: record.revision, at: record.updatedAt, label: String(label || 'Saved revision').slice(0, 80), project: Project.copy(record.project), brain: Project.copy(ProjectBrain.normalize(record.brain || {})) });
    if (record.history.length > HISTORY_LIMIT) record.history.length = HISTORY_LIMIT;
  }
  function changed(record, project, brain, label, archived) {
    const next = Project.copy(record);
    const normalizedProject = project === undefined ? undefined : Project.normalize(project);
    const normalizedBrain = brain === undefined ? undefined : ProjectBrain.normalize(brain);
    checkpoint(next, label);
    if (normalizedProject !== undefined) next.project = normalizedProject;
    if (normalizedBrain !== undefined) next.brain = normalizedBrain;
    next.revision++;
    if (archived !== undefined) next.archived = !!archived;
    next.updatedAt = now();
    return replace(record, next);
  }

  return {
    create: function (ownerId, project) {
      load();
      const at = now();
      const record = { id: uid(), ownerId: ownerId, revision: 1, archived: false, createdAt: at, updatedAt: at, project: Project.normalize(project), brain: ProjectBrain.empty(), history: [] };
      return insert(record);
    },
    list: function (ownerId, includeArchived) {
      load();
      return data.projects.filter(function (record) { return record.ownerId === ownerId && (includeArchived || !record.archived); }).sort(function (a, b) { return b.updatedAt.localeCompare(a.updatedAt); }).map(summary);
    },
    get: function (ownerId, projectId) { const record = owned(ownerId, projectId); return record ? current(record) : null; },
    getRevision: function (ownerId, projectId, revision) {
      const record = owned(ownerId, projectId); if (!record) return null;
      if (record.revision === revision) return current(record);
      const source = record.history.find(function (entry) { return entry.revision === revision; });
      if (!source) return null;
      return { id: record.id, revision: source.revision, archived: !!record.archived, createdAt: record.createdAt, updatedAt: source.at, project: Project.copy(source.project), brain: Project.copy(ProjectBrain.normalize(source.brain || {})), brainSummary: ProjectBrain.summary(source.brain || {}) };
    },
    history: function (ownerId, projectId) {
      const record = owned(ownerId, projectId);
      if (!record) return null;
      return [{ revision: record.revision, at: record.updatedAt, label: 'Current' }].concat(record.history.map(function (entry) { return { revision: entry.revision, at: entry.at, label: entry.label }; }));
    },
    update: function (ownerId, projectId, baseRevision, project, label) {
      const record = owned(ownerId, projectId); if (!record) return null;
      if (record.archived) throw fault('Restore this archived project before saving it.', 409, 'project_archived');
      expect(record, baseRevision);
      if (project == null) throw fault('A project document is required.', 400, 'invalid_project');
      return changed(record, project, undefined, label);
    },
    restoreRevision: function (ownerId, projectId, baseRevision, revision) {
      const record = owned(ownerId, projectId); if (!record) return null;
      expect(record, baseRevision);
      if (!Number.isInteger(revision) || revision < 1) throw fault('revision must be a positive integer.', 400, 'invalid_revision');
      const source = record.history.find(function (entry) { return entry.revision === revision; });
      if (!source) throw fault('That revision is no longer available.', 404, 'revision_not_found');
      return changed(record, source.project, source.brain || {}, 'Restored revision ' + revision, false);
    },
    duplicate: function (ownerId, projectId, baseRevision, name) {
      const source = owned(ownerId, projectId); if (!source) return null;
      expect(source, baseRevision);
      const at = now(), project = Project.copy(source.project);
      project.name = String(name || project.name + ' copy').replace(/\s+/g, ' ').trim().slice(0, Project.LIMITS.name);
      const record = { id: uid(), ownerId: ownerId, revision: 1, archived: false, createdAt: at, updatedAt: at, project: Project.normalize(project), brain: Project.copy(ProjectBrain.normalize(source.brain || {})), history: [] };
      return insert(record);
    },
    updateBrain: function (ownerId, projectId, baseRevision, brain) {
      const record = owned(ownerId, projectId); if (!record) return null;
      if (record.archived) throw fault('Restore this archived project before editing Project Brain.', 409, 'project_archived');
      expect(record, baseRevision);
      if (brain == null) throw fault('A Project Brain document is required.', 400, 'invalid_brain');
      return changed(record, undefined, brain, 'Updated Project Brain');
    },
    clearBrain: function (ownerId, projectId, baseRevision) {
      const record = owned(ownerId, projectId); if (!record) return null;
      if (record.archived) throw fault('Restore this archived project before clearing Project Brain.', 409, 'project_archived');
      expect(record, baseRevision); return changed(record, undefined, ProjectBrain.empty(), 'Cleared Project Brain');
    },
    projectContext: function (ownerId, projectId) {
      const record = owned(ownerId, projectId); if (!record) return null;
      return { id: record.id, revision: record.revision, text: ProjectBrain.context(record.brain || {}, record.project, record.revision), summary: ProjectBrain.summary(record.brain || {}) };
    },
    setArchived: function (ownerId, projectId, baseRevision, archived) {
      const record = owned(ownerId, projectId); if (!record) return null;
      expect(record, baseRevision);
      return changed(record, undefined, undefined, archived ? 'Archived' : 'Restored from archive', archived);
    },
    _file: file
  };
}

module.exports = { createProjectStore, HISTORY_LIMIT };
