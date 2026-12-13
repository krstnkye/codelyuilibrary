'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createPostgresBrandRepository, createPostgresAssetRepository, cleanName, metadata, storageKey } = require('../server/persistence/brands-assets.js');

const accountId = '11111111-1111-4111-8111-111111111111', brandId = '33333333-3333-4333-8333-333333333333', assetId = '44444444-4444-4444-8444-444444444444';
function pool(handler) { const client = { queries: [], query: async function (sql, params) { this.queries.push([sql, params]); if (/^(BEGIN|COMMIT|ROLLBACK|SELECT set_config)/.test(sql)) return { rows: [] }; return handler(sql, params); }, release: function () {} }; return { client: client, connect: async function () { return client; } }; }
function brand() { return { id: 'northstar', name: 'Northstar', logoAssetIds: [], colors: { primary: '#165DFF' }, typography: { heading: 'Inter', body: 'Inter', code: '' }, personality: ['clear'], tone: 'Direct', layoutPreferences: [], motionGuidelines: 'Respect reduced motion', approvedAssetIds: [], instructions: '' }; }
function brandRow(revision) { return { id: brandId, revision: revision, profile: brand(), created_at: '2026-12-14T00:00:00Z', updated_at: '2026-12-14T00:00:00Z' }; }

test('asset validation enforces names, account namespaces, media rules and font licenses', function () {
  assert.equal(cleanName(' Brand.woff2 '), 'Brand.woff2');
  assert.equal(storageKey(accountId, 'accounts/' + accountId + '/fonts/brand-1'), 'accounts/' + accountId + '/fonts/brand-1');
  assert.throws(function () { storageKey(accountId, 'accounts/other/private'); }, function (error) { return error.code === 'invalid_storage_key'; });
  assert.throws(function () { cleanName('../secret'); }, function (error) { return error.code === 'invalid_asset_name'; });
  assert.throws(function () { metadata({ kind: 'font' }, 'font/woff2', 100); }, function (error) { return error.code === 'font_license_required'; });
  assert.equal(metadata({ kind: 'font', licenseAcknowledged: true }, 'font/woff2', 100).kind, 'font');
});

test('brand profiles are normalized and protected by optimistic revisions', async function () {
  const db = pool(async function (sql) { if (/SELECT revision/.test(sql)) return { rows: [{ revision: 2 }] }; if (/UPDATE codely_brand_profiles/.test(sql)) return { rows: [brandRow(3)] }; return { rows: [] }; });
  const saved = await createPostgresBrandRepository(db).save(accountId, { id: brandId, baseRevision: 2, profile: brand() });
  assert.equal(saved.revision, 3); assert.equal(saved.profile.name, 'Northstar');
  assert.ok(db.client.queries.some(function (entry) { return /account_id=\$3/.test(entry[0]) && entry[1][2] === accountId; }));
});

test('private asset metadata requires project ownership and stays account scoped', async function () {
  const projectId = '22222222-2222-4222-8222-222222222222';
  const row = { id: assetId, account_id: accountId, project_id: projectId, storage_key: 'accounts/' + accountId + '/fonts/brand-1', original_name: 'Brand.woff2', media_type: 'font/woff2', byte_size: 100, sha256: 'a'.repeat(64), metadata: { kind: 'font', licenseAcknowledged: true }, created_at: '2026-12-14T00:00:00Z', deleted_at: null };
  const db = pool(async function (sql) { if (/SELECT id FROM codely_projects/.test(sql)) return { rows: [{ id: projectId }] }; if (/INSERT INTO codely_assets/.test(sql)) return { rows: [row] }; return { rows: [] }; });
  const saved = await createPostgresAssetRepository(db).create(accountId, { projectId: projectId, storageKey: row.storage_key, originalName: row.original_name, mediaType: row.media_type, byteSize: 100, sha256: row.sha256, metadata: row.metadata });
  assert.equal(saved.id, assetId); assert.equal(saved.metadata.kind, 'font');
  assert.ok(db.client.queries.some(function (entry) { return /owner_id=\$2/.test(entry[0]) && entry[1][1] === accountId; }));
});

test('asset deletion is a recoverable owner-scoped metadata tombstone', async function () {
  const deleted = { id: assetId, account_id: accountId, project_id: null, storage_key: 'accounts/' + accountId + '/photos/profile-1', original_name: 'profile.png', media_type: 'image/png', byte_size: 50, sha256: 'b'.repeat(64), metadata: { kind: 'profile-photo' }, created_at: '2026-12-14T00:00:00Z', deleted_at: '2026-12-14T01:00:00Z' };
  const db = pool(async function (sql) { return /UPDATE codely_assets/.test(sql) ? { rows: [deleted] } : { rows: [] }; });
  const result = await createPostgresAssetRepository(db).markDeleted(accountId, assetId);
  assert.ok(result.deletedAt); assert.ok(db.client.queries.some(function (entry) { return /UPDATE codely_assets/.test(entry[0]) && entry[1][1] === accountId; }));
});
