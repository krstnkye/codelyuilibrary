/* Live current-schema migration-history tamper checks. Synthetic disposable DB only. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Pool } = require('pg');
const { loadExpectedMigrations, assertMigrationHistory } = require('../../server/persistence/migrations.js');

const url = process.env.DATABASE_ADMIN_URL || process.env.DATABASE_URL;
if (!url) throw new Error('DATABASE_ADMIN_URL or DATABASE_URL is required');
const pool = new Pool({ connectionString: url });
const root = path.resolve(__dirname, '../..');
const expected = loadExpectedMigrations(root);

async function applyAll() {
  for (const name of fs.readdirSync(path.join(root, 'migrations/postgres')).filter(x => /^\d+.*\.sql$/.test(x)).sort()) {
    await pool.query(fs.readFileSync(path.join(root, 'migrations/postgres', name), 'utf8'));
  }
}
async function resetHistory() {
  await pool.query('TRUNCATE codely_schema_migrations');
  for (const m of expected) await pool.query('INSERT INTO codely_schema_migrations(version,name,checksum) VALUES($1,$2,$3)', [m.version, m.name, m.sha256]);
}
async function rejected(label, mutate) {
  await resetHistory(); await mutate();
  await assert.rejects(assertMigrationHistory(pool, expected), error => error.code === 'schema_migration_mismatch');
  return { label, status: 'rejected' };
}

(async () => {
  await applyAll(); await resetHistory(); await assertMigrationHistory(pool, expected);
  const checks = [{ label: 'baseline', status: 'accepted' }];
  checks.push(await rejected('missing record', () => pool.query('DELETE FROM codely_schema_migrations WHERE version=3')));
  checks.push(await rejected('renamed record', () => pool.query("UPDATE codely_schema_migrations SET name='renamed' WHERE version=3")));
  checks.push(await rejected('modified checksum', () => pool.query("UPDATE codely_schema_migrations SET checksum=repeat('0',64) WHERE version=3")));
  checks.push(await rejected('unknown record', () => pool.query("INSERT INTO codely_schema_migrations(version,name,checksum) VALUES(4,'unknown',repeat('0',64))")));
  checks.push(await rejected('out of order', async () => { await pool.query('UPDATE codely_schema_migrations SET version=10 WHERE version=1'); await pool.query('UPDATE codely_schema_migrations SET version=1 WHERE version=2'); await pool.query('UPDATE codely_schema_migrations SET version=2 WHERE version=10'); }));
  checks.push(await rejected('wrong checksum association', () => pool.query("UPDATE codely_schema_migrations SET checksum=(SELECT checksum FROM codely_schema_migrations WHERE version=1) WHERE version=2")));
  console.log(JSON.stringify({ schemaVersion: 3, checks }, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; }).finally(() => pool.end());
