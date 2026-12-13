'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { loadPersistenceConfig } = require('../server/persistence/config.js');
const { initializePersistence, assertLegacyApplicationDriver } = require('../server/persistence/composition.js');

function postgresConfig() {
  return loadPersistenceConfig({
    CODELY_PERSISTENCE_DRIVER: 'postgres',
    CODELY_ENVIRONMENT: 'test',
    CODELY_ALLOW_TEST_DATABASE: 'true',
    DATABASE_URL: 'postgres://synthetic:synthetic@127.0.0.1:55432/codely_test'
  });
}

test('JSON composition remains explicit legacy storage for the founder application', async function () {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-composition-'));
  try {
    const context = await initializePersistence({ dataDir: directory, env: { CODELY_PERSISTENCE_DRIVER: 'json' } });
    assert.equal(context.driver, 'json');
    assert.equal(context.shared, false);
    assert.equal(context.legacy.migrationSource, true);
    assert.equal(context.legacy.authoritativeForSharedMode, false);
    await context.close();
  } finally { fs.rmSync(directory, { recursive: true, force: true }); }
});

test('legacy HTTP application rejects PostgreSQL instead of silently using JSON', function () {
  const config = postgresConfig();
  assert.throws(function () { assertLegacyApplicationDriver(config); }, function (error) {
    return error.code === 'postgres_application_wiring_incomplete' && error.status === 503 && /stopped instead of using local JSON/.test(error.message);
  });
});

test('PostgreSQL composition verifies readiness and closes resources when repositories are incomplete', async function () {
  const config = postgresConfig(), pool = { query: async function () {}, end: async function () { pool.closed = true; } };
  await assert.rejects(initializePersistence({
    config: config,
    dataDir: path.resolve('.'),
    createPool: function () { return pool; },
    verifyPool: async function () { pool.verified = true; },
    createRepositories: function () { return {}; }
  }), function (error) { return error.code === 'invalid_repository'; });
  assert.equal(pool.verified, true);
  assert.equal(pool.closed, true);
});

test('partial PostgreSQL composition is available only through an explicit development option', async function () {
  const config = postgresConfig(), pool = { query: async function () {}, end: async function () { pool.closed = true; } };
  const context = await initializePersistence({
    config: config,
    dataDir: path.resolve('.'),
    createPool: function () { return pool; },
    verifyPool: async function () { pool.verified = true; },
    createRepositories: function () { return { accounts: {} }; },
    allowPartial: true
  });
  assert.equal(context.driver, 'postgres');
  assert.equal(context.shared, true);
  assert.equal(context.complete, false);
  assert.equal(pool.verified, true);
  await context.close();
  assert.equal(pool.closed, true);
});
