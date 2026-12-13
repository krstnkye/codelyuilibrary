'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createPostgresTestApplication } = require('../serve.js');
const { hashPassword } = require('../server/auth.js');

function jsonResponse(response) { return response.json().then(function (body) { return { status: response.status, body: body }; }); }
function syntheticEnv() { return { CODELY_PERSISTENCE_DRIVER: 'postgres', CODELY_ENVIRONMENT: 'test', CODELY_ALLOW_TEST_DATABASE: 'true', CODELY_ENABLE_POSTGRES_HTTP_ACCEPTANCE: '1', CODELY_COOKIE_SECURE: '0', CODELY_AI_PROVIDER: 'none' }; }

function fakePersistence(account) {
  const sessions = new Map();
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
    async login(email, password) { const response = await fetch(base + '/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie: cookie(), 'x-csrf-token': csrf }, body: JSON.stringify({ email: email, password: password }) }); keep(response); return jsonResponse(response); },
    async get(path) { return jsonResponse(await fetch(base + path, { headers: { cookie: cookie() } })); }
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
  const persistence = fakePersistence(account);
  const app = await createPostgresTestApplication({ env: syntheticEnv(), initializePersistence: async function () { return persistence; } });
  await new Promise(function (resolve) { app.server.listen(0, '127.0.0.1', resolve); });
  t.after(function () { return app.close(); });
  const client = browser('http://127.0.0.1:' + app.server.address().port);
  const session = await client.session(); assert.equal(session.body.dataEnvironment.id, 'postgres-test'); assert.equal(session.body.dataEnvironment.synthetic, true);
  assert.equal((await client.login(account.email, password)).status, 200);
  const projects = await client.get('/api/projects'); assert.equal(projects.status, 200); assert.deepEqual(projects.body.projects, []);
  const workspaces = await client.get('/api/client-workspaces'); assert.equal(workspaces.status, 503); assert.equal(workspaces.body.code, 'persistence_route_unavailable');
  const ai = await client.get('/api/ai/status'); assert.equal(ai.status, 503); assert.equal(ai.body.code, 'persistence_route_unavailable');
  await app.close(); assert.equal(persistence.closeCount, 1);
});
