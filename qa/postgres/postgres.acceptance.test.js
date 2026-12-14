'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { Pool } = require('pg');
const { loadPersistenceConfig } = require('../../server/persistence/config.js');
const { createPostgresPool, verifyPostgresPool, closePostgresPool } = require('../../server/persistence/pool.js');
const { createPostgresProjectRepository } = require('../../server/persistence/postgres.js');
const { createPostgresAccountRepository } = require('../../server/persistence/accounts.js');
const { createPostgresSessionRepository } = require('../../server/persistence/sessions.js');
const { createPostgresAuthThrottleRepository } = require('../../server/persistence/auth-throttle.js');
const { createPostgresPersonalizationRepository } = require('../../server/persistence/personalization.js');
const { createPostgresBrandRepository, createPostgresAssetRepository } = require('../../server/persistence/brands-assets.js');
const { createPostgresUsageRepository, createPostgresIdempotencyRepository } = require('../../server/persistence/usage-idempotency.js');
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
  const directory = path.join(root, 'migrations', 'postgres');
  for (const name of fs.readdirSync(directory).filter(name => /^\d+.*\.sql$/.test(name)).sort()) {
    await pool.query(fs.readFileSync(path.join(directory, name), 'utf8'));
  }
}

async function seed(pool) {
  await pool.query(`INSERT INTO codely_accounts (id,email,name,role,password_hash)
    VALUES ($1,'alice@qa.invalid','Synthetic Alice','user','synthetic-not-for-login'),
           ($2,'bob@qa.invalid','Synthetic Bob','user','synthetic-not-for-login')
    ON CONFLICT (id) DO UPDATE SET email = EXCLUDED.email, name = EXCLUDED.name`, [ACCOUNTS.alice, ACCOUNTS.bob]);
}

liveTest('schema readiness and migration repeatability', async () => {
  const admin = new Pool({ connectionString: adminUrl });
  const application = createPostgresPool(config(databaseUrl));
  try {
    await applyMigration(admin);
    await applyMigration(admin);
    const version = await admin.query('SELECT max(version)::int AS version FROM codely_schema_migrations');
    assert.equal(version.rows[0].version, 2);
    assert.deepEqual(await verifyPostgresPool(application, 2), { ready: true, schemaVersion: 2 });
    const tables = await admin.query("SELECT count(*)::int AS count FROM pg_tables WHERE schemaname='public' AND tablename LIKE 'codely_%'");
    assert.equal(tables.rows[0].count, 14);
  } finally { await closePostgresPool(application); await admin.end(); }
});

liveTest('account, hashed session and authentication throttle repositories persist durably', async () => {
  const pool = createPostgresPool(config(databaseUrl));
  const accountId = '33333333-3333-4333-8333-333333333333';
  const passwordHash = 'scrypt$32768$8$1$YWJjZGVmZ2hpamtsbW5vcA==$YWJjZGVmZ2hpamtsbW5vcHFyc3R1dnd4eXo=';
  const tokenHash = 'c'.repeat(64), scopeHash = 'd'.repeat(64);
  try {
    await applyMigration(pool);
    await pool.query('DELETE FROM codely_sessions WHERE account_id=$1', [accountId]);
    await pool.query('DELETE FROM codely_auth_throttle WHERE scope_hash=$1', [scopeHash]);
    await pool.query('DELETE FROM codely_accounts WHERE id=$1', [accountId]);
    const accounts = createPostgresAccountRepository(pool), sessions = createPostgresSessionRepository(pool), throttle = createPostgresAuthThrottleRepository(pool);
    const created = await accounts.create({ id: accountId, email: 'durable-auth@qa.invalid', name: 'Synthetic Durable Auth', role: 'user', status: 'active', hash: passwordHash, sessionVersion: 1 });
    assert.equal(created.id, accountId); assert.equal(created.hash, passwordHash);
    const updated = await accounts.update(accountId, { sessionVersion: 2, lastLoginAt: '2026-12-14T00:00:00.000Z' });
    assert.equal(updated.sessionVersion, 2);
    const session = await sessions.create({ accountId, tokenHash, role: 'user', sessionVersion: 2, expiresAt: '2099-01-01T00:00:00.000Z', deviceLabel: 'Synthetic instance A' });
    assert.equal(session.tokenHash, tokenHash); assert.equal((await sessions.findByTokenHash(tokenHash)).accountId, accountId);
    assert.equal(await sessions.revoke(tokenHash), true); assert.equal(await sessions.findByTokenHash(tokenHash), null);
    let lock;
    for (let i = 0; i < 5; i += 1) lock = await throttle.recordFailure(scopeHash, new Date(Date.UTC(2026, 11, 14, 0, 0, i)), { windowMs: 900000, lockAfter: 5, lockMs: 900000, lockMaxMs: 86400000 });
    assert.equal(lock.lockCount, 1); assert.ok(lock.lockedUntil);
  } finally { await closePostgresPool(pool); }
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
    assert.equal((await repoOne.getRevision(ACCOUNTS.alice, created.id, 1)).project.name, 'Synthetic project');
    const brain = await repoOne.updateBrain(ACCOUNTS.alice, created.id, 2, { objectives: ['Synthetic objective'], brand: { name: 'QA' } });
    assert.equal(brain.revision, 3); assert.equal((await repoTwo.projectContext(ACCOUNTS.alice, created.id)).summary.configured, true);
    assert.equal((await repoOne.setArchived(ACCOUNTS.alice, created.id, 3, true)).archived, true);
    assert.equal((await repoTwo.setArchived(ACCOUNTS.alice, created.id, 4, false)).archived, false);
    const restored = await repoOne.restoreRevision(ACCOUNTS.alice, created.id, 5, 1);
    assert.equal(restored.revision, 6); assert.equal(restored.project.name, 'Synthetic project');
    const duplicate = await repoTwo.duplicate(ACCOUNTS.alice, created.id, 6, 'Synthetic duplicate');
    assert.equal(duplicate.revision, 1); assert.equal(duplicate.project.name, 'Synthetic duplicate');
  } finally { await closePostgresPool(one); await closePostgresPool(two); await admin.end(); }
});

liveTest('settings, recently used, favorites and collections synchronize through PostgreSQL', async () => {
  const admin = new Pool({ connectionString: adminUrl });
  const pool = createPostgresPool(config(databaseUrl));
  try {
    await applyMigration(admin); await seed(admin);
    await admin.query('DELETE FROM codely_collection_items WHERE collection_id IN (SELECT id FROM codely_collections WHERE account_id=$1)', [ACCOUNTS.alice]);
    await admin.query('DELETE FROM codely_collections WHERE account_id=$1', [ACCOUNTS.alice]);
    await admin.query('DELETE FROM codely_favorites WHERE account_id=$1', [ACCOUNTS.alice]);
    await admin.query('DELETE FROM codely_account_settings WHERE account_id=$1', [ACCOUNTS.alice]);
    const repo = createPostgresPersonalizationRepository(pool);
    const settings = await repo.saveSettings(ACCOUNTS.alice, 0, { preferences: { theme: 'dark' }, recentlyUsed: ['component:glass-hero'] });
    assert.equal(settings.revision, 1); assert.equal((await repo.getSettings(ACCOUNTS.alice)).preferences.theme, 'dark');
    assert.deepEqual(await repo.replaceFavorites(ACCOUNTS.alice, ['component:glass-hero', 'prompt:launch']), ['component:glass-hero', 'prompt:launch']);
    assert.deepEqual(await repo.listFavorites(ACCOUNTS.alice), ['component:glass-hero', 'prompt:launch']);
    const collection = await repo.saveCollection(ACCOUNTS.alice, { name: 'Launch', resources: ['component:glass-hero', 'prompt:launch'] });
    assert.equal(collection.revision, 1); assert.deepEqual((await repo.listCollections(ACCOUNTS.alice))[0].resources, ['component:glass-hero', 'prompt:launch']);
    assert.deepEqual(await repo.listFavorites(ACCOUNTS.bob), []);
  } finally { await closePostgresPool(pool); await admin.end(); }
});

liveTest('brand profiles and private asset metadata remain owner scoped', async () => {
  const admin = new Pool({ connectionString: adminUrl });
  const pool = createPostgresPool(config(databaseUrl));
  try {
    await applyMigration(admin); await seed(admin);
    await admin.query("DELETE FROM codely_assets WHERE storage_key LIKE 'accounts/11111111-1111-4111-8111-111111111111/qa/%'");
    const brands = createPostgresBrandRepository(pool), assets = createPostgresAssetRepository(pool);
    const profile = { id: 'qa-brand', name: 'QA Brand', logoAssetIds: [], colors: { primary: '#165DFF' }, typography: { heading: 'Inter', body: 'Inter', code: '' }, personality: ['clear'], tone: 'Direct', layoutPreferences: [], motionGuidelines: 'Respect reduced motion', approvedAssetIds: [], instructions: '' };
    const brand = await brands.save(ACCOUNTS.alice, { profile: profile });
    assert.equal(brand.revision, 1); assert.equal((await brands.list(ACCOUNTS.bob)).length, 0);
    const asset = await assets.create(ACCOUNTS.alice, { storageKey: 'accounts/' + ACCOUNTS.alice + '/qa/font-1', originalName: 'QA.woff2', mediaType: 'font/woff2', byteSize: 100, sha256: 'e'.repeat(64), metadata: { kind: 'font', licenseAcknowledged: true } });
    assert.equal(asset.metadata.kind, 'font'); assert.equal(await assets.get(ACCOUNTS.bob, asset.id), null);
    assert.ok((await assets.markDeleted(ACCOUNTS.alice, asset.id)).deletedAt);
  } finally { await closePostgresPool(pool); await admin.end(); }
});

liveTest('AI usage reservations and idempotency are durable across pools', async () => {
  const admin = new Pool({ connectionString: adminUrl });
  const one = createPostgresPool(config(databaseUrl)), two = createPostgresPool(config(databaseUrl));
  const requestId = '55555555-5555-4555-8555-555555555555', staleRequestId = '77777777-7777-4777-8777-777777777777', recoveredRequestId = '88888888-8888-4888-8888-888888888888', key = 'qa-idempotency-key-0001', expiredKey = 'qa-idempotency-key-expired', hash = 'f'.repeat(64);
  try {
    await applyMigration(admin); await seed(admin);
    await admin.query('DELETE FROM codely_ai_usage_ledger WHERE account_id=$1 AND request_id=$2', [ACCOUNTS.alice, requestId]);
    await admin.query('DELETE FROM codely_ai_usage_ledger WHERE account_id=$1 AND request_id=ANY($2::uuid[])', [ACCOUNTS.alice, [staleRequestId, recoveredRequestId]]);
    await admin.query('DELETE FROM codely_idempotency WHERE account_id=$1 AND operation=$2 AND idempotency_key=ANY($3::text[])', [ACCOUNTS.alice, 'qa:create', [key, expiredKey]]);
    const usageOne = createPostgresUsageRepository(one), usageTwo = createPostgresUsageRepository(two);
    const results = await Promise.all([usageOne.reserve(ACCOUNTS.alice, { requestId: requestId, surface: 'ai-studio', accountDailyLimit: 20, serverDailyLimit: 500 }), usageTwo.reserve(ACCOUNTS.alice, { requestId: requestId, surface: 'ai-studio', accountDailyLimit: 20, serverDailyLimit: 500 })]);
    assert.equal(results.filter(result => result.duplicate === false).length, 1); assert.equal(results.filter(result => result.duplicate === true).length, 1);
    assert.equal((await usageTwo.summary(ACCOUNTS.alice)).used >= 1, true);
    const idemOne = createPostgresIdempotencyRepository(one), idemTwo = createPostgresIdempotencyRepository(two);
    assert.equal((await idemOne.claim(ACCOUNTS.alice, 'qa:create', key, hash, '2099-01-01T00:00:00Z')).state, 'claimed');
    assert.equal(await idemOne.complete(ACCOUNTS.alice, 'qa:create', key, 201, { ok: true }), true);
    assert.equal((await idemTwo.claim(ACCOUNTS.alice, 'qa:create', key, hash, '2099-01-01T00:00:00Z')).state, 'replay');
    await admin.query("INSERT INTO codely_ai_usage_ledger(account_id,request_id,surface,status,request_units,reserved_at) VALUES($1,$2,'ai-studio','reserved',1,now()-interval '1 hour')", [ACCOUNTS.alice, staleRequestId]);
    assert.equal((await usageTwo.reserve(ACCOUNTS.alice, { requestId: recoveredRequestId, surface: 'ai-studio', accountDailyLimit: 20, serverDailyLimit: 500, abandonBefore: new Date(Date.now() - 15 * 60000).toISOString() })).accepted, true);
    assert.equal((await admin.query('SELECT status FROM codely_ai_usage_ledger WHERE account_id=$1 AND request_id=$2', [ACCOUNTS.alice, staleRequestId])).rows[0].status, 'released');
    await admin.query("INSERT INTO codely_idempotency(account_id,operation,idempotency_key,request_hash,status,expires_at) VALUES($1,'qa:create',$2,$3,'processing',now()-interval '1 minute')", [ACCOUNTS.alice, expiredKey, 'a'.repeat(64)]);
    const reclaimed = await idemTwo.claim(ACCOUNTS.alice, 'qa:create', expiredKey, hash, '2099-01-01T00:00:00Z');
    assert.deepEqual(reclaimed, { state: 'claimed', recovered: true });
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
  try { await assert.rejects(verifyPostgresPool(bad, 2), error => error.code === 'persistence_unavailable' && error.status === 503 && /did not switch to local JSON/.test(error.message)); }
  finally { await closePostgresPool(bad); }
});
