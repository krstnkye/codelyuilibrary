'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { loadPersistenceConfig } = require('../server/persistence/config.js');
const Contracts = require('../server/persistence/contracts.js');
const { createPostgresProjectRepository, assertSchemaCompatibility } = require('../server/persistence/postgres.js');
const { createLegacyJsonSources } = require('../server/persistence/legacy-json.js');
const { createPostgresPool, verifyPostgresPool, closePostgresPool } = require('../server/persistence/pool.js');
const { loadExpectedMigrations } = require('../server/persistence/migrations.js');
const os = require('node:os');

const owner = '11111111-1111-4111-8111-111111111111';
const projectId = '22222222-2222-4222-8222-222222222222';
function project(name) { return { name: name, description: '', type: 'website', visibility: 'private', pages: [{ id: 'home', name: 'Home', slug: '/', blocks: [], settings: {} }], designSystem: {}, assets: [], dependencies: [], settings: {} }; }

test('shared persistence never silently falls back without PostgreSQL configuration', function () {
  assert.equal(loadPersistenceConfig({}).driver, 'json');
  assert.throws(function () { loadPersistenceConfig({ CODELY_PERSISTENCE_DRIVER: 'postgres' }); }, function (error) { return error.code === 'database_url_required' && error.status === 503; });
  assert.throws(function () { loadPersistenceConfig({ CODELY_PERSISTENCE_DRIVER: 'postgres', DATABASE_URL: 'postgres://synthetic', CODELY_ENVIRONMENT: 'test' }); }, function (error) { return error.code === 'test_database_not_authorized'; });
  const config = loadPersistenceConfig({ CODELY_PERSISTENCE_DRIVER: 'postgres', DATABASE_URL: 'postgres://synthetic', CODELY_ENVIRONMENT: 'test', CODELY_ALLOW_TEST_DATABASE: 'true', CODELY_DATABASE_SSL: 'false' });
  assert.equal(config.shared, true); assert.equal(config.ssl, false); assert.equal(config.expectedSchemaVersion, 3);
});

test('PostgreSQL pool is bounded, TLS-verifying and never logs credentials', async function () {
  let supplied, handler, ended = false;
  function Pool(options) { supplied = options; this.on = function (name, fn) { if (name === 'error') handler = fn; }; this.end = async function () { ended = true; }; }
  const config = loadPersistenceConfig({ CODELY_PERSISTENCE_DRIVER: 'postgres', DATABASE_URL: 'postgres://user:secret@example.test/codely', CODELY_DATABASE_SSL: 'true', CODELY_DATABASE_CA: 'line1\\nline2', CODELY_DATABASE_POOL_MAX: '4', CODELY_DATABASE_CONNECT_TIMEOUT_MS: '2500', CODELY_DATABASE_IDLE_TIMEOUT_MS: '9000', CODELY_DATABASE_STATEMENT_TIMEOUT_MS: '7000' });
  let safeError;
  const pool = createPostgresPool(config, { pg: { Pool: Pool }, onPoolError: function (error) { safeError = error; } });
  assert.equal(supplied.max, 4); assert.equal(supplied.connectionTimeoutMillis, 2500); assert.equal(supplied.statement_timeout, 7000);
  assert.deepEqual(supplied.ssl, { rejectUnauthorized: true, ca: 'line1\nline2' });
  handler(Object.assign(new Error('postgres://user:secret@example.test/codely'), { code: 'ECONNRESET' }));
  assert.deepEqual(safeError, { code: 'ECONNRESET', message: 'The shared database connection failed.' });
  await closePostgresPool(pool); assert.equal(ended, true);
});

test('PostgreSQL readiness is explicit and fails closed', async function () {
  const queries = [];
  const expected = loadExpectedMigrations(path.join(__dirname, '..'));
  const ready = await verifyPostgresPool({ query: async function (sql) { queries.push(sql); if (/max\(version\)/.test(sql)) return { rows: [{ version: 3 }] }; if (/SELECT version,name,checksum/.test(sql)) return { rows: expected.map(function (item) { return { version: item.version, name: item.name, checksum: item.sha256 }; }) }; return { rows: [{ ready: 1 }] }; } }, 3);
  assert.deepEqual(ready, { ready: true, schemaVersion: 3 });
  assert.equal(queries.length, 3);
  await assert.rejects(verifyPostgresPool({ query: async function () { const error = new Error('private connection detail'); error.code = 'ECONNREFUSED'; throw error; } }, 1), function (error) { return error.code === 'persistence_unavailable' && error.status === 503 && error.causeCode === 'ECONNREFUSED' && !/private/.test(error.message); });
});

test('repository contracts reject incomplete providers', function () {
  assert.throws(function () { Contracts.validateRepositorySet({}); }, /accounts repository/);
  assert.equal(Contracts.requireUuid(owner), owner);
  assert.throws(function () { Contracts.requireUuid('../account'); }, function (error) { return error.code === 'invalid_identifier'; });
});

test('legacy JSON is an explicit compatibility and migration source', function () {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-legacy-'));
  try {
    const sources = createLegacyJsonSources(directory);
    assert.equal(sources.kind, 'legacy-json');
    assert.equal(sources.authoritativeForSharedMode, false);
    assert.equal(sources.migrationSource, true);
    assert.deepEqual(sources.projects.list(owner), []);
    assert.throws(function () { createLegacyJsonSources('relative-data'); }, /absolute path/);
  } finally { fs.rmSync(directory, { recursive: true, force: true }); }
});

test('PostgreSQL project save uses transaction, ownership and compare-and-swap revision', async function () {
  const calls = [], stored = { id: projectId, owner_id: owner, revision: 3, archived: false, document: project('Before'), brain: {}, created_at: new Date('2026-01-01T00:00:00Z'), updated_at: new Date('2026-01-02T00:00:00Z') };
  const client = {
    query: async function (sql, values) {
      calls.push({ sql: sql, values: values });
      if (/SELECT \* FROM codely_projects/.test(sql)) return { rows: [stored] };
      if (/UPDATE codely_projects/.test(sql)) return { rows: [Object.assign({}, stored, { revision: 4, document: project('After'), updated_at: new Date('2026-01-03T00:00:00Z') })] };
      return { rows: [] };
    },
    release: function () { calls.push({ sql: 'RELEASE' }); }
  };
  const pool = { query: async function () { return { rows: [] }; }, connect: async function () { return client; } };
  const saved = await createPostgresProjectRepository(pool).save(owner, projectId, 3, project('After'), 'Cross-device save');
  assert.equal(saved.revision, 4); assert.equal(saved.project.name, 'After');
  assert.ok(calls.some(function (call) { return call.sql === 'BEGIN'; }));
  assert.ok(calls.some(function (call) { return /set_config/.test(call.sql) && call.values[0] === owner; }));
  assert.ok(calls.some(function (call) { return /FOR UPDATE/.test(call.sql); }));
  assert.ok(calls.some(function (call) { return /revision=revision\+1/.test(call.sql) && call.values[3] === 3; }));
  assert.ok(calls.some(function (call) { return call.sql === 'COMMIT'; }));
});

test('PostgreSQL project save returns an explicit stale revision conflict', async function () {
  const client = { query: async function (sql) { if (/SELECT \*/.test(sql)) return { rows: [{ id: projectId, owner_id: owner, revision: 5, archived: false, document: project('Newer'), brain: {}, created_at: new Date(), updated_at: new Date() }] }; return { rows: [] }; }, release: function () {} };
  const repository = createPostgresProjectRepository({ query: async function () { return { rows: [] }; }, connect: async function () { return client; } });
  await assert.rejects(repository.save(owner, projectId, 4, project('Stale')), function (error) { return error.code === 'revision_conflict' && error.status === 409 && error.details.currentRevision === 5; });
});

test('schema compatibility rejects older and newer databases', async function () {
  assert.equal(await assertSchemaCompatibility({ query: async function () { return { rows: [{ version: 3 }] }; } }, 3), 3);
  await assert.rejects(assertSchemaCompatibility({ query: async function () { return { rows: [{ version: 2 }] }; } }, 3), function (error) { return error.code === 'schema_version_mismatch' && error.details.actual === 2; });
});

test('foundation migration defines required durable data and isolation controls', function () {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'migrations', 'postgres', '001_codely_foundation.sql'), 'utf8');
  ['codely_accounts', 'codely_sessions', 'codely_auth_throttle', 'codely_projects', 'codely_project_revisions', 'codely_favorites', 'codely_collections', 'codely_brand_profiles', 'codely_assets', 'codely_ai_usage_ledger', 'codely_idempotency', 'ENABLE ROW LEVEL SECURITY', 'codely_project_revisions_owner', 'codely_collection_items_owner', 'codely_ai_usage_owner'].forEach(function (term) { assert.match(sql, new RegExp(term)); });
  assert.match(sql, /PRIMARY KEY \(project_id, revision\)/);
  assert.match(sql, /UNIQUE \(account_id, request_id\)/);
  assert.doesNotMatch(sql, /password\s*=|service[_-]?role/i);
});

test('authentication compatibility migration is additive and repeatable', function () {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'migrations', 'postgres', '002_auth_compatibility.sql'), 'utf8');
  ['DROP NOT NULL', 'payment_confirmed', 'approved_at', 'approved_by', 'temp_expires_at', "VALUES (2, 'auth_compatibility'", 'ON CONFLICT (version) DO NOTHING', 'IF NOT EXISTS'].forEach(function (term) { assert.match(sql, new RegExp(term.replace(/[()]/g, '\\$&'))); });
  assert.doesNotMatch(sql, /password\s*=|service[_-]?role/i);
});

test('AI recovery migration preserves ambiguous dispatches and exposes bounded operator cleanup', function () {
  const sql = fs.readFileSync(path.join(__dirname, '..', 'migrations', 'postgres', '003_ai_recovery.sql'), 'utf8');
  ['dispatch_started_at', 'FOR UPDATE SKIP LOCKED', 'codely_cleanup_abandoned_ai_reservations', 'codely_cleanup_expired_idempotency', 'codely_ai_usage_admin_summary', "VALUES (3, 'ai_recovery'", 'REVOKE ALL'].forEach(function (term) { assert.match(sql, new RegExp(term.replace(/[()]/g, '\\$&'))); });
  assert.match(sql, /dispatch_started_at IS NULL/);
  assert.doesNotMatch(sql, /password\s*=|service[_-]?role/i);
});
