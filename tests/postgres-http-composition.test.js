'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createPostgresTestApplication } = require('../serve.js');
const { hashPassword } = require('../server/auth.js');

function jsonResponse(response) { return response.json().then(function (body) { return { status: response.status, body: body }; }); }
function syntheticEnv() { return { CODELY_PERSISTENCE_DRIVER: 'postgres', CODELY_ENVIRONMENT: 'test', CODELY_ALLOW_TEST_DATABASE: 'true', CODELY_ENABLE_POSTGRES_HTTP_ACCEPTANCE: '1', CODELY_COOKIE_SECURE: '0', CODELY_AI_PROVIDER: 'none' }; }

function fakePersistence(account) {
  const sessions = new Map(), personal = { settings: { revision: 0, settings: {}, preferences: {}, recentlyUsed: [], updatedAt: null }, favorites: [], collections: [], brands: [], assets: [] };
  const repositories = {
    accounts: {
      list: async function () { return [account]; }, findById: async function (id) { return id === account.id ? account : null; }, findByEmail: async function (email) { return email === account.email ? account : null; },
      create: async function (record) { Object.assign(account, record); return account; }, update: async function (id, patch) { if (id !== account.id) return null; Object.assign(account, patch); return account; }
    },
    sessions: {
      create: async function (record) { const value = Object.assign({ createdAt: new Date().toISOString(), lastSeenAt: new Date().toISOString(), revokedAt: null }, record); sessions.set(record.tokenHash, value); return value; },
      findByTokenHash: async function (hash) { const value = sessions.get(hash); return value && !value.revokedAt ? value : null; },
      touch: async function (hash, at) { const value = sessions.get(hash); if (value) value.lastSeenAt = new Date(at).toISOString(); return value || null; },
      revoke: async function (hash) { const value = sessions.get(hash); if (value) value.revokedAt = new Date().toISOString(); return !!value; }, revokeForAccount: async function () { return 0; }
    },
    authThrottle: { get: async function () { return { lockedUntil: null }; }, recordFailure: async function () { return {}; }, clear: async function () { return true; } },
    projects: {
      create: async function () { throw new Error('not used'); }, list: async function () { return []; }, get: async function () { return null; }, save: async function () { throw new Error('not used'); }, update: async function () { throw new Error('not used'); }, history: async function () { return null; }, getRevision: async function () { return null; }, restoreRevision: async function () { return null; }, duplicate: async function () { return null; }, updateBrain: async function () { return null; }, clearBrain: async function () { return null; }, projectContext: async function () { return null; }, setArchived: async function () { return null; }
    },
    personalization: {
      getSettings: async function () { return personal.settings; },
      saveSettings: async function (accountId, baseRevision, document) { personal.settings = { revision: baseRevision + 1, settings: document, preferences: document.preferences || {}, recentlyUsed: document.recentlyUsed || [], updatedAt: new Date().toISOString() }; return personal.settings; },
      listFavorites: async function () { return personal.favorites.slice(); }, replaceFavorites: async function (accountId, values) { personal.favorites = values.slice(); return personal.favorites.slice(); },
      listCollections: async function () { return personal.collections.slice(); }, saveCollection: async function (accountId, input) { const value = Object.assign({ id: input.id || '22222222-2222-4222-8222-222222222222', revision: input.id ? input.baseRevision + 1 : 1, resources: [] }, input); personal.collections = [value]; return value; }
    },
    brands: {
      list: async function () { return personal.brands.slice(); }, get: async function (accountId, id) { return personal.brands.filter(function (value) { return value.id === id; })[0] || null; },
      save: async function (accountId, input) { const value = { id: input.id || '33333333-3333-4333-8333-333333333333', revision: input.id ? input.baseRevision + 1 : 1, profile: input.profile || input }; personal.brands = [value]; return value; }
    },
    assets: {
      list: async function () { return personal.assets.filter(function (value) { return !value.deletedAt; }); }, get: async function (accountId, id) { return personal.assets.filter(function (value) { return value.id === id && !value.deletedAt; })[0] || null; },
      create: async function (accountId, input) { const value = Object.assign({ id: '44444444-4444-4444-8444-444444444444', createdAt: new Date().toISOString(), deletedAt: null }, input); personal.assets.push(value); return value; },
      markDeleted: async function (accountId, id) { const value = personal.assets.filter(function (item) { return item.id === id; })[0]; if (!value) return null; value.deletedAt = new Date().toISOString(); return value; }
    }
  };
  return { driver: 'postgres', shared: true, repositories: repositories, closeCount: 0, async close() { this.closeCount++; } };
}

function browser(base) {
  const jar = {}; let csrf = '';
  function keep(response) { response.headers.getSetCookie().forEach(function (value) { const pair = value.split(';')[0], index = pair.indexOf('='), name = pair.slice(0, index); if (/Max-Age=0/.test(value)) delete jar[name]; else jar[name] = pair.slice(index + 1); }); }
  function cookie() { return Object.keys(jar).map(function (name) { return name + '=' + jar[name]; }).join('; '); }
  return {
    async session() { const response = await fetch(base + '/api/auth/session', { headers: { cookie: cookie() } }); keep(response); const result = await jsonResponse(response); csrf = result.body.csrfToken; return result; },
    async login(email, password) { const response = await fetch(base + '/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie: cookie(), 'x-csrf-token': csrf }, body: JSON.stringify({ email: email, password: password }) }); keep(response); const result = await jsonResponse(response); if (result.body.csrfToken) csrf = result.body.csrfToken; return result; },
    async get(path) { return jsonResponse(await fetch(base + path, { headers: { cookie: cookie() } })); },
    async put(path, body) { return jsonResponse(await fetch(base + path, { method: 'PUT', headers: { 'content-type': 'application/json', origin: base, cookie: cookie(), 'x-csrf-token': csrf }, body: JSON.stringify(body || {}) })); },
    async upload(pathname, bytes, headers) { const response = await fetch(base + pathname, { method: 'POST', headers: Object.assign({ origin: base, cookie: cookie(), 'x-csrf-token': csrf }, headers || {}), body: bytes }); keep(response); return jsonResponse(response); },
    async remove(pathname) { return jsonResponse(await fetch(base + pathname, { method: 'DELETE', headers: { origin: base, cookie: cookie(), 'x-csrf-token': csrf } })); },
    async bytes(pathname) { const response = await fetch(base + pathname, { headers: { cookie: cookie() } }); return { status: response.status, body: Buffer.from(await response.arrayBuffer()), headers: response.headers }; }
  };
}

test('PostgreSQL HTTP application requires explicit synthetic authorization', async function () {
  let initialized = false;
  await assert.rejects(createPostgresTestApplication({ env: { CODELY_ENVIRONMENT: 'test', CODELY_ALLOW_TEST_DATABASE: 'true' }, initializePersistence: async function () { initialized = true; } }), function (error) { return error.code === 'postgres_http_test_not_authorized'; });
  assert.equal(initialized, false);
});

test('synthetic PostgreSQL HTTP composition uses one repository set and fails closed for unwired routes', async function (t) {
  const password = 'correct horse battery staple';
  const account = { id: '11111111-1111-4111-8111-111111111111', email: 'member@example.com', name: 'Member', role: 'user', status: 'active', hash: await hashPassword(password), sessionVersion: 1, disabled: false, mustChangePassword: false, accessExpiresAt: new Date(Date.now() + 86400000).toISOString(), createdAt: new Date().toISOString() };
  const persistence = fakePersistence(account), storageRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-http-assets-'));
  t.after(function () { fs.rmSync(storageRoot, { recursive: true, force: true }); });
  const app = await createPostgresTestApplication({ env: syntheticEnv(), initializePersistence: async function () { return persistence; }, storageRoot: storageRoot });
  await new Promise(function (resolve) { app.server.listen(0, '127.0.0.1', resolve); });
  t.after(function () { return app.close(); });
  const client = browser('http://127.0.0.1:' + app.server.address().port);
  const session = await client.session(); assert.equal(session.body.dataEnvironment.id, 'postgres-test'); assert.equal(session.body.dataEnvironment.synthetic, true);
  assert.equal((await client.login(account.email, password)).status, 200);
  const projects = await client.get('/api/projects'); assert.equal(projects.status, 200); assert.deepEqual(projects.body.projects, []);
  const settings = await client.put('/api/account/settings', { baseRevision: 0, document: { preferences: { theme: 'dark' }, recentlyUsed: ['component:hero'] } });
  assert.equal(settings.status, 200); assert.equal(settings.body.accountSettings.revision, 1); assert.equal(settings.body.accountSettings.preferences.theme, 'dark');
  const favorites = await client.put('/api/account/favorites', { favorites: ['component:hero'] }); assert.equal(favorites.status, 200); assert.deepEqual((await client.get('/api/account/favorites')).body.favorites, ['component:hero']);
  const collection = await client.put('/api/account/collections', { collection: { name: 'Launch', resources: ['component:hero'] } }); assert.equal(collection.status, 201); assert.equal((await client.get('/api/account/collections')).body.collections[0].name, 'Launch');
  const brand = await client.put('/api/account/brands', { brandProfile: { profile: { id: 'launch-brand', name: 'Launch Brand' } } }); assert.equal(brand.status, 201); assert.equal((await client.get('/api/account/brands')).body.brandProfiles[0].profile.name, 'Launch Brand');
  assert.equal((await client.get('/api/account/brands/' + brand.body.brandProfile.id)).status, 200);
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');
  const uploaded = await client.upload('/api/account/assets', png, { 'content-type': 'image/png', 'x-codely-file-name': 'avatar.png', 'x-codely-asset-kind': 'profile-photo' });
  assert.equal(uploaded.status, 201); assert.equal(uploaded.body.asset.originalName, 'avatar.png'); assert.equal(uploaded.body.asset.storageKey, undefined);
  const downloaded = await client.bytes('/api/account/assets/' + uploaded.body.asset.id + '/content'); assert.equal(downloaded.status, 200); assert.deepEqual(downloaded.body, png); assert.match(downloaded.headers.get('cache-control'), /private/);
  assert.equal((await client.remove('/api/account/assets/' + uploaded.body.asset.id)).status, 200); assert.equal((await client.bytes('/api/account/assets/' + uploaded.body.asset.id + '/content')).status, 404);
  const workspaces = await client.get('/api/client-workspaces'); assert.equal(workspaces.status, 503); assert.equal(workspaces.body.code, 'persistence_route_unavailable');
  const ai = await client.get('/api/ai/status'); assert.equal(ai.status, 503); assert.equal(ai.body.code, 'persistence_route_unavailable');
  await app.close(); assert.equal(persistence.closeCount, 1);
});
