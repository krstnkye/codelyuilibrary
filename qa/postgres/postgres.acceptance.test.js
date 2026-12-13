'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Pool } = require('pg');
const { loadPersistenceConfig } = require('../../server/persistence/config.js');
const { createPostgresPool, verifyPostgresPool, closePostgresPool } = require('../../server/persistence/pool.js');
const { createPostgresProjectRepository } = require('../../server/persistence/postgres.js');
const { ACCOUNTS, project } = require('./fixtures/synthetic.js');

const root = path.resolve(__dirname, '../..');
const databaseUrl = process.env.DATABASE_URL || '';
const adminUrl = process.env.DATABASE_ADMIN_URL || databaseUrl;
const runtimeUrl = process.env.DATABASE_RUNTIME_URL || '';
const required = process.env.POSTGRES_ACCEPTANCE_REQUIRED === '1';
const live = Boolean(databaseUrl && adminUrl);
const liveTest = (name, fn) => {
  if (!live && required) return test(name, () => { throw new Error('PostgreSQL acceptance requires DATABASE_URL and DATABASE_ADMIN_URL.'); });
  return live ? test(name, fn) : test(name, { skip: 'No disposable PostgreSQL DATABASE_URL configured.' }, fn);
};
const rlsTest = (name, fn) => {
  if (!runtimeUrl && required) return test(name, () => { throw new Error('RLS acceptance requires DATABASE_RUNTIME_URL for a non-owner role.'); });
  return runtimeUrl ? test(name, fn) : test(name, { skip: 'DATABASE_RUNTIME_URL is not configured for non-owner RLS checks.' }, fn);
};

function config(url, overrides) {
  return loadPersistenceConfig(Object.assign({
    CODELY_PERSISTENCE_DRIVER: 'postgres', DATABASE_URL: url,
    CODELY_ENVIRONMENT: 'test', CODELY_ALLOW_TEST_DATABASE: 'true',
    CODELY_DATABASE_SSL: 'false'
  }, overrides || {}));
}

async function applyMigration(pool) {
  const sql = fs.readFileSync(path.join(root, 'migrations/postgres/001_codely_foundation.sql'), 'utf8');
  await pool.query(sql);
}

async function seed(pool) {
  await pool.query(`INSERT INTO codely_accounts (id,email,name,role,password_hash)
    VALUES ($1,'alice@qa.invalid','Synthetic Alice','user','synthetic-not-for-login'),
           ($2,'bob@qa.invalid','Synthetic Bob','user','synthetic-not-for-login')
    ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, name = EXCLUDED.name`, [ACCOUNTS.alice, ACCOUNTS.bob]);
}

liveTest('schema readiness and migration repeatability', async () => {
  const admin = new Pool({ connectionString: adminUrl });
  try {
    await applyMigration(admin);
    await applyMigration(admin);
    const version = await admin.query('SELECT max(version)::int AS version FROM codely_schema_migrations');
    assert.equal(version.rows[0].version, 1);
    const tables = await admin.query("SELECT count(*)::int AS count FROM pg_tables WHERE schemaname='public' AND tablename LIKE 'codely_%'");
    assert.equal(tables.rows[0].count, 14);
  } finally { await admin.end(); }
});

liveTest('project persistence, history and concurrent revision conflict', async () => {
  const admin = new Pool({ connectionString: adminUrl });
  const one = createPostgresPool(config(databaseUrl)), two = createPostgresPool(config(databaseUrl));
  try {
    await applyMigration(admin); await seed(admin);
    const repoOne = createPostgresProjectRepository(one), repoTwo = createPostgresProjectRepository(two);
    const created = await repoOne.create(ACCOUNTS.alice, project('Synthetic project'));
    assert.equal(created.revision, 1);
    const results = await Promise.allSettled([
      repoOne.save(ACCOUNTS.alice, created.id, 1, project('Writer one'), 'writer one'),
      repoTwo.save(ACCOUNTS.alice, created.id, 1, project('Writer two'), 'writer two')
    ]);
    assert.equal(results.filter(result => result.status === 'fulfilled').length, 1);
    const rejected = results.find(result => result.status === 'rejected');
    assert.equal(rejected.reason.code, 'revision_conflict');
    const history = await repoOne.history(ACCOUNTS.alice, created.id);
    assert.deepEqual(history.map(item => item.revision), [2, 1]);
  } finally { await closePostgresPool(one); await closePostgresPool(two); await admin.end(); }
});

rlsTest('non-owner role enforces account and tenant isolation', async () => {
  const admin = new Pool({ connectionString: adminUrl });
  const runtime = createPostgresPool(config(runtimeUrl));
  try {
    await applyMigration(admin); await seed(admin);
    const repo = createPostgresProjectRepository(runtime);
    const created = await repo.create(ACCOUNTS.alice, project('Alice private project'));
    assert.equal((await repo.list(ACCOUNTS.bob)).length, 0);
    assert.equal(await repo.get(ACCOUNTS.bob, created.id), null);
    const hidden = await runtime.query('SELECT count(*)::int AS count FROM codely_projects');
    assert.equal(hidden.rows[0].count, 0);
  } finally { await closePostgresPool(runtime); await admin.end(); }
});

liveTest('bounded query timeout is enforced by the pool', async () => {
  const pool = createPostgresPool(config(databaseUrl, { CODELY_DATABASE_STATEMENT_TIMEOUT_MS: '1000' }));
  try { await assert.rejects(pool.query('SELECT pg_sleep(3)')); } finally { await closePostgresPool(pool); }
});

test('database outage is explicit and never falls back to JSON', async () => {
  const bad = createPostgresPool(config('postgres://invalid:invalid@127.0.0.1:39999/codely_test', { CODELY_DATABASE_CONNECT_TIMEOUT_MS: '1000' }));
  try { await assert.rejects(verifyPostgresPool(bad, 1), error => error.code === 'persistence_unavailable' && error.status === 503 && /did not switch to local JSON/.test(error.message)); }
  finally { await closePostgresPool(bad); }
});
