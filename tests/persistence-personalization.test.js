'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createPostgresPersonalizationRepository, safeDocument, resourceIds } = require('../server/persistence/personalization.js');

const accountId = '11111111-1111-4111-8111-111111111111';
function pool(handler) {
  const client = { queries: [], query: async function (sql, params) { this.queries.push([sql, params]); if (/^(BEGIN|COMMIT|ROLLBACK|SELECT set_config)/.test(sql)) return { rows: [] }; return handler(sql, params, this.queries); }, release: function () {} };
  return { client: client, connect: async function () { return client; } };
}
function collection(id, revision) { return { id: id, name: 'Launch', description: '', revision: revision, created_at: '2026-12-14T00:00:00Z', updated_at: '2026-12-14T00:00:00Z' }; }

test('settings preserve preferences and bounded recently used resource keys', function () {
  const value = safeDocument({ preferences: { theme: 'dark' }, recentlyUsed: ['component:hero', 'component:hero', 'prompt:launch'] });
  assert.deepEqual(value.recentlyUsed, ['component:hero', 'prompt:launch']);
  assert.throws(function () { safeDocument({ apiKey: 'not-allowed' }); }, function (error) { return error.code === 'unsafe_settings'; });
  assert.throws(function () { resourceIds(['../unsafe'], 10); }, function (error) { return error.code === 'invalid_resource_id'; });
});

test('settings use optimistic revisions and owner-scoped transactions', async function () {
  let updated = false;
  const db = pool(async function (sql) {
    if (/SELECT revision/.test(sql)) return { rows: [{ revision: 2 }] };
    if (/UPDATE codely_account_settings/.test(sql)) { updated = true; return { rows: [{ settings: { preferences: { theme: 'light' }, recentlyUsed: ['component:hero'] }, revision: 3, updated_at: '2026-12-14T00:00:00Z' }] }; }
    return { rows: [] };
  });
  const repo = createPostgresPersonalizationRepository(db);
  const saved = await repo.saveSettings(accountId, 2, { preferences: { theme: 'light' }, recentlyUsed: ['component:hero'] });
  assert.equal(updated, true); assert.equal(saved.revision, 3); assert.equal(saved.preferences.theme, 'light');
  assert.ok(db.client.queries.some(function (entry) { return /set_config/.test(entry[0]) && entry[1][0] === accountId; }));
});

test('favorites replacement is atomic, deduplicated and account scoped', async function () {
  const db = pool(async function () { return { rows: [] }; }), repo = createPostgresPersonalizationRepository(db);
  assert.deepEqual(await repo.replaceFavorites(accountId, ['component:hero', 'component:hero', 'prompt:launch']), ['component:hero', 'prompt:launch']);
  assert.equal(db.client.queries.filter(function (entry) { return /INSERT INTO codely_favorites/.test(entry[0]); }).length, 2);
  assert.ok(db.client.queries.some(function (entry) { return /DELETE FROM codely_favorites/.test(entry[0]) && entry[1][0] === accountId; }));
});

test('collection updates enforce ownership, revision and ordered resources', async function () {
  const id = '22222222-2222-4222-8222-222222222222';
  const db = pool(async function (sql) {
    if (/SELECT \* FROM codely_collections/.test(sql)) return { rows: [collection(id, 4)] };
    if (/UPDATE codely_collections/.test(sql)) return { rows: [collection(id, 5)] };
    return { rows: [] };
  });
  const repo = createPostgresPersonalizationRepository(db);
  const saved = await repo.saveCollection(accountId, { id: id, baseRevision: 4, name: 'Launch', resources: ['component:hero', 'prompt:launch'] });
  assert.equal(saved.revision, 5); assert.deepEqual(saved.resources, ['component:hero', 'prompt:launch']);
  const inserts = db.client.queries.filter(function (entry) { return /INSERT INTO codely_collection_items/.test(entry[0]); });
  assert.deepEqual(inserts.map(function (entry) { return entry[1][2]; }), [0, 1]);
});

test('collection stale revisions fail without replacing items', async function () {
  const id = '22222222-2222-4222-8222-222222222222';
  const db = pool(async function (sql) { return /SELECT \* FROM codely_collections/.test(sql) ? { rows: [collection(id, 7)] } : { rows: [] }; });
  const repo = createPostgresPersonalizationRepository(db);
  await assert.rejects(repo.saveCollection(accountId, { id: id, baseRevision: 6, name: 'Launch', resources: [] }), function (error) { return error.code === 'revision_conflict' && error.details.currentRevision === 7; });
  assert.equal(db.client.queries.some(function (entry) { return /DELETE FROM codely_collection_items/.test(entry[0]); }), false);
});
