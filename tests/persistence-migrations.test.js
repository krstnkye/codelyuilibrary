'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { loadExpectedMigrations, assertMigrationHistory } = require('../server/persistence/migrations.js');
const { assertSchemaCompatibility } = require('../server/persistence/postgres.js');

const expected = loadExpectedMigrations(path.join(__dirname, '..'));
function rows(items) { return items.map(function (item) { return { version: item.version, name: item.name, checksum: item.sha256 }; }); }
function pool(history, version) { return { query: async function (sql) { return /max\(version\)/.test(sql) ? { rows: [{ version: version == null ? expected.length : version }] } : { rows: history }; } }; }

test('migration manifest matches every ordered migration file', function () {
  assert.deepEqual(expected.map(function (item) { return [item.version, item.name, item.file]; }), [[1, 'codely_foundation', '001_codely_foundation.sql'], [2, 'auth_compatibility', '002_auth_compatibility.sql'], [3, 'ai_recovery', '003_ai_recovery.sql']]);
  expected.forEach(function (item) { assert.match(item.sha256, /^[0-9a-f]{64}$/); assert.match(item.sql, new RegExp("VALUES \\(\\s*" + item.version + ", '" + item.name + "', '" + item.sha256 + "'\\s*\\)")); });
});

test('schema readiness verifies exact version, name, checksum and complete history', async function () {
  assert.equal(await assertSchemaCompatibility(pool(rows(expected), 3), 3, expected), 3);
  await assert.rejects(assertMigrationHistory(pool(rows(expected).slice(0, 1)), expected), function (error) { return error.code === 'schema_migration_mismatch' && error.details.actualCount === 1; });
  const modified = rows(expected); modified[1].checksum = '0'.repeat(64);
  await assert.rejects(assertMigrationHistory(pool(modified), expected), function (error) { return error.code === 'schema_migration_mismatch' && error.details.expectedVersion === 2; });
  const renamed = rows(expected); renamed[0].name = 'unexpected';
  await assert.rejects(assertMigrationHistory(pool(renamed), expected), function (error) { return error.code === 'schema_migration_mismatch'; });
  const unknown = rows(expected).concat({ version: 4, name: 'unknown', checksum: '1'.repeat(64) });
  await assert.rejects(assertMigrationHistory(pool(unknown), expected), function (error) { return error.code === 'schema_migration_mismatch' && error.details.actualCount === 4; });
});
