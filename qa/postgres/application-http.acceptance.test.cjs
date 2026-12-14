'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { Pool } = require('pg');
const { createPostgresTestApplication } = require('../../serve.js');
const { createProvider } = require('../../server/ai-provider.js');
const { hashPassword } = require('../../server/auth.js');
const AI = require('../../core/ai.js');
const { ACCOUNTS, project } = require('./fixtures/synthetic.js');

const databaseUrl = process.env.DATABASE_URL || '';
const required = process.env.POSTGRES_ACCEPTANCE_REQUIRED === '1';
const liveTest = databaseUrl ? test : (required ? function (name, fn) { return test(name, function () { throw new Error('Application HTTP acceptance requires DATABASE_URL.'); }); } : function (name, fn) { return test(name, { skip: 'No disposable PostgreSQL DATABASE_URL configured.' }, fn); });

function env() {
  return {
    CODELY_PERSISTENCE_DRIVER: 'postgres', CODELY_ENVIRONMENT: 'test', CODELY_ALLOW_TEST_DATABASE: 'true', CODELY_ENABLE_POSTGRES_HTTP_ACCEPTANCE: '1', CODELY_ENABLE_POSTGRES_AI_ACCEPTANCE: '1',
    DATABASE_URL: databaseUrl, CODELY_DATABASE_SSL: 'false', CODELY_COOKIE_SECURE: '0', CODELY_AI_PROVIDER: 'anthropic', CODELY_AI_ACCOUNT_DAILY_REQUESTS: '1', CODELY_AI_DAILY_REQUESTS: '5', CODELY_AI_RATE_LIMIT: '50', CODELY_REQUEST_RATE_LIMIT: '50'
  };
}

function client(base, initial) {
  const jar = Object.assign({}, initial || {}); let csrf = '';
  function keep(response) { response.headers.getSetCookie().forEach(function (value) { const pair = value.split(';')[0], index = pair.indexOf('='), name = pair.slice(0, index); if (/Max-Age=0/.test(value)) delete jar[name]; else jar[name] = pair.slice(index + 1); }); }
  function cookies() { return Object.keys(jar).map(function (name) { return name + '=' + jar[name]; }).join('; '); }
  async function result(response) { keep(response); const body = await response.json(); if (body.csrfToken) csrf = body.csrfToken; return { status: response.status, body: body }; }
  return {
    jar: jar,
    clone: function (nextBase) { return client(nextBase, jar); },
    session: function () { return fetch(base + '/api/auth/session', { headers: { cookie: cookies() } }).then(result); },
    get: function (path) { return fetch(base + path, { headers: { cookie: cookies() } }).then(result); },
    write: function (method, path, body, headers) { return fetch(base + path, { method: method, headers: Object.assign({ 'content-type': 'application/json', origin: base, cookie: cookies(), 'x-csrf-token': csrf }, headers || {}), body: JSON.stringify(body || {}) }).then(result); },
    upload: function (path, bytes, headers) { return fetch(base + path, { method: 'POST', headers: Object.assign({ origin: base, cookie: cookies(), 'x-csrf-token': csrf }, headers || {}), body: bytes }).then(result); },
    remove: function (path) { return fetch(base + path, { method: 'DELETE', headers: { origin: base, cookie: cookies(), 'x-csrf-token': csrf } }).then(result); },
    bytes: async function (path) { const response = await fetch(base + path, { headers: { cookie: cookies() } }); return { status: response.status, body: Buffer.from(await response.arrayBuffer()) }; }
  };
}

async function listen(application) { await new Promise(function (resolve) { application.server.listen(0, '127.0.0.1', resolve); }); return 'http://127.0.0.1:' + application.server.address().port; }
function providerFactory(environment) {
  const generated = AI.emptyResult('PostgreSQL quota test'); generated.code = { html: '<button type="button" class="qa-ai">Test</button>', css: '.qa-ai{color:#151719}', js: '' };
  return function (repositories) { return createProvider({ env: environment, usageRepository: repositories.usage, idempotencyRepository: repositories.idempotency, client: { messages: { stream: function () { return { finalMessage: function () { return Promise.resolve({ stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify(generated) }] }); } }; } } } }); };
}

liveTest('two PostgreSQL-backed Codely HTTP instances share sessions, projects and personalization', async function (t) {
  const password = 'synthetic acceptance passphrase';
  const admin = new Pool({ connectionString: databaseUrl });
  const passwordHash = await hashPassword(password);
  const storageRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-postgres-http-assets-'));
  await admin.query("UPDATE codely_accounts SET password_hash=$1,status='active',disabled=false,must_change_password=false,payment_confirmed=true,access_expires_at='2099-01-01T00:00:00Z',session_version=session_version+1 WHERE id=ANY($2::uuid[])", [passwordHash, [ACCOUNTS.alice, ACCOUNTS.bob]]);
  await admin.query('DELETE FROM codely_sessions WHERE account_id=ANY($1::uuid[])', [[ACCOUNTS.alice, ACCOUNTS.bob]]);

  const environment = env(), makeProvider = providerFactory(environment);
  const first = await createPostgresTestApplication({ env: environment, storageRoot: storageRoot, providerFactory: makeProvider }), second = await createPostgresTestApplication({ env: environment, storageRoot: storageRoot, providerFactory: makeProvider });
  let third = null;
  t.after(async function () { if (third) await third.close(); await first.close(); await second.close(); await admin.end(); fs.rmSync(storageRoot, { recursive: true, force: true }); });
  const baseA = await listen(first), baseB = await listen(second);
  const aliceA = client(baseA); await aliceA.session();
  assert.equal((await aliceA.write('POST', '/api/auth/login', { email: 'alice@qa.invalid', password: password })).status, 200);

  const aliceB = aliceA.clone(baseB); const shared = await aliceB.session();
  assert.equal(shared.status, 200); assert.equal(shared.body.user.id, ACCOUNTS.alice, 'instance B resolves the session created by instance A');

  const createdResponse = await aliceA.write('POST', '/api/projects', { project: project('HTTP shared project') });
  assert.equal(createdResponse.status, 201); const created = createdResponse.body.project;
  const fromB = await aliceB.get('/api/projects/' + created.id); assert.equal(fromB.status, 200); assert.equal(fromB.body.project.project.name, 'HTTP shared project');

  await aliceA.session(); await aliceB.session();
  const concurrent = await Promise.all([
    aliceA.write('POST', '/api/projects/' + created.id + '/save', { baseRevision: 1, project: project('HTTP writer A'), label: 'A' }),
    aliceB.write('POST', '/api/projects/' + created.id + '/save', { baseRevision: 1, project: project('HTTP writer B'), label: 'B' })
  ]);
  assert.equal(concurrent.filter(function (value) { return value.status === 200; }).length, 1);
  assert.equal(concurrent.filter(function (value) { return value.status === 409 && value.body.code === 'revision_conflict'; }).length, 1);

  const settingsBefore = await aliceA.get('/api/account/settings');
  const savedSettings = await aliceA.write('PUT', '/api/account/settings', { baseRevision: settingsBefore.body.accountSettings.revision, document: { preferences: { theme: 'dark' }, recentlyUsed: ['component:glass-hero'] } });
  assert.equal(savedSettings.status, 200); assert.equal((await aliceB.get('/api/account/settings')).body.accountSettings.preferences.theme, 'dark');
  assert.equal((await aliceA.write('PUT', '/api/account/favorites', { favorites: ['component:glass-hero', 'prompt:launch'] })).status, 200);
  assert.deepEqual((await aliceB.get('/api/account/favorites')).body.favorites, ['component:glass-hero', 'prompt:launch']);
  const collection = await aliceB.write('PUT', '/api/account/collections', { collection: { name: 'HTTP Launch', resources: ['component:glass-hero'] } });
  assert.equal(collection.status, 201); assert.ok((await aliceA.get('/api/account/collections')).body.collections.some(function (value) { return value.id === collection.body.collection.id; }));
  const brand = await aliceA.write('PUT', '/api/account/brands', { brandProfile: { profile: { id: 'http-launch', name: 'HTTP Launch', colors: { primary: '#165DFF' }, typography: { heading: 'Inter', body: 'Inter', code: '' }, personality: ['clear'], tone: 'Direct', layoutPreferences: [], motionGuidelines: 'Respect reduced motion', logoAssetIds: [], approvedAssetIds: [], instructions: '' } } });
  assert.equal(brand.status, 201); assert.ok((await aliceB.get('/api/account/brands')).body.brandProfiles.some(function (value) { return value.id === brand.body.brandProfile.id; }));
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=', 'base64');
  const uploaded = await aliceA.upload('/api/account/assets', png, { 'content-type': 'image/png', 'x-codely-file-name': 'qa-profile.png', 'x-codely-asset-kind': 'profile-photo' });
  assert.equal(uploaded.status, 201); assert.equal(uploaded.body.asset.storageKey, undefined); assert.deepEqual((await aliceB.bytes('/api/account/assets/' + uploaded.body.asset.id + '/content')).body, png);
  const usageRequest = crypto.randomUUID();
  assert.equal((await aliceA.write('POST', '/api/ai', { mode: 'generate', input: { prompt: 'a shared quota button' } }, { 'x-codely-request-id': usageRequest })).status, 200);
  const durableStatus = await aliceB.get('/api/ai/status'); assert.equal(durableStatus.status, 200); assert.equal(durableStatus.body.usage.requests, 1); assert.equal(durableStatus.body.usage.durable, true);
  const duplicateUsage = await aliceB.write('POST', '/api/ai', { mode: 'generate', input: { prompt: 'a shared quota button' } }, { 'x-codely-request-id': usageRequest }); assert.equal(duplicateUsage.status, 409);
  assert.equal((await aliceB.write('POST', '/api/ai', { mode: 'generate', input: { prompt: 'another shared quota button' } }, { 'x-codely-request-id': crypto.randomUUID() })).status, 429);

  const bob = client(baseB); await bob.session(); assert.equal((await bob.write('POST', '/api/auth/login', { email: 'bob@qa.invalid', password: password })).status, 200);
  assert.equal((await bob.get('/api/projects/' + created.id)).status, 404); assert.deepEqual((await bob.get('/api/account/favorites')).body.favorites, []); assert.equal((await bob.get('/api/account/brands/' + brand.body.brandProfile.id)).status, 404); assert.equal((await bob.bytes('/api/account/assets/' + uploaded.body.asset.id + '/content')).status, 404);

  await first.close();
  third = await createPostgresTestApplication({ env: environment, storageRoot: storageRoot, providerFactory: makeProvider }); const baseC = await listen(third); const aliceC = aliceA.clone(baseC);
  const afterRestart = await aliceC.session(); assert.equal(afterRestart.status, 200); assert.equal(afterRestart.body.user.id, ACCOUNTS.alice);
  assert.ok((await aliceC.get('/api/projects')).body.projects.some(function (value) { return value.id === created.id; }));
  assert.deepEqual((await aliceC.bytes('/api/account/assets/' + uploaded.body.asset.id + '/content')).body, png);
  assert.equal((await aliceC.remove('/api/account/assets/' + uploaded.body.asset.id)).status, 200); assert.equal((await aliceB.bytes('/api/account/assets/' + uploaded.body.asset.id + '/content')).status, 404);
});
