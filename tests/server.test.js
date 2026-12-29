'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path'), fs = require('fs'), os = require('os');
delete process.env.ANTHROPIC_API_KEY;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-server-'));
process.env.CODELY_DATA_DIR = tmp;
process.env.CODELY_AI_PROVIDER = 'none';
const { server } = require(path.join(__dirname, '..', 'serve.js'));
const { createStore, createAccount } = require(path.join(__dirname, '..', 'server', 'auth.js'));
let base, cookie = '', csrf = '', savedProjectId = '';
const rawFetch = global.fetch;
/* Every request below is made as a signed-in member, except anon() requests. */
global.fetch = function (url, opts) {
  opts = Object.assign({}, opts || {}); opts.headers = Object.assign({}, opts.headers || {});
  if (cookie && !opts.anon) opts.headers.cookie = cookie;
  return rawFetch(url, opts);
};
function anon(url, opts) { return global.fetch(url, Object.assign({ anon: true }, opts || {})); }
test.before(async function () {
  await new Promise(function (res) { server.listen(0, '127.0.0.1', function () { base = 'http://127.0.0.1:' + server.address().port; res(); }); });
  await createAccount(createStore(path.join(tmp, 'accounts.json')), 'member@example.com', 'correct horse battery staple', 'user');
  const s = await rawFetch(base + '/api/auth/session');
  csrf = (await s.json()).csrfToken; const csrfCookie = s.headers.getSetCookie()[0].split(';')[0];
  const l = await rawFetch(base + '/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie: csrfCookie, 'x-csrf-token': csrf }, body: JSON.stringify({ email: 'member@example.com', password: 'correct horse battery staple' }) });
  assert.equal(l.status, 200);
  csrf = (await l.clone().json()).csrfToken;
  cookie = l.headers.getSetCookie().map(function (c) { return c.split(';')[0]; }).join('; ');
});
test.after(function () { server.close(); global.fetch = rawFetch; fs.rmSync(tmp, { recursive: true, force: true }); });

test('Creator Agent Pack requires a session and CSRF and returns a real inspected ZIP without saving', async function () {
  const Creator = require('../core/creator');
  const url = base + '/api/projects/agent-pack';
  const project = Creator.createFromKit('atelier-architecture', { businessName: 'Studio Sample' });
  const options = { method: 'POST', headers: { 'content-type': 'application/json', origin: base }, body: JSON.stringify({ project }) };
  assert.equal((await anon(url, options)).status, 401);
  assert.equal((await fetch(url, options)).status, 403);
  options.headers['x-csrf-token'] = csrf;
  const count = (await (await fetch(base + '/api/projects')).json()).projects.length;
  const response = await fetch(url, options);
  assert.equal(response.status, 200, response.status === 200 ? undefined : await response.text());
  const pack = await response.json();
  const files = require('../tools/quality/lib/zip-read').readZip(Buffer.from(pack.zip, 'base64'));
  assert.ok(files.every(file => file.crcOk));
  assert.deepEqual(pack.files, files.map(file => file.path));
  assert.ok(pack.files.includes('PROJECT_SETUP.md') && pack.files.includes('index.html'));
  assert.match(files.find(file => file.path === 'index.html').content.toString(), /Studio Sample/);
  assert.equal((await (await fetch(base + '/api/projects')).json()).projects.length, count);
  options.body = JSON.stringify({ project, includeProjectBrain: true });
  assert.equal((await fetch(url, options)).status, 400);
});

test('without a session only the sign-in page is served', async function () {
  let r = await anon(base + '/');
  assert.equal(r.status, 200);
  const html = await r.text();
  assert.ok(html.includes('/auth/auth.js')); assert.ok(!html.includes('recipes-1.js') && !html.includes('app.js'));
  assert.equal(r.headers.get('cache-control'), 'no-store');
  for (const p of ['/index.html', '/app.js', '/recipes-1.js', '/platform/account.js', '/core/registry.js', '/data/component-registry.json', '/lab.js', '/style.css', '/content/learn.js', '/README.md']) {
    r = await anon(base + p);
    assert.ok(p === '/index.html' ? !(await r.text()).includes('recipes-1.js') : r.status === 401, p + ' must not be served without a session');
  }
  for (const p of ['/api/ai/status', '/api/projects', '/api/client-workspaces']) assert.equal((await anon(base + p)).status, 401, p);
  assert.equal((await anon(base + '/client-preview/not-a-token')).status, 404);
  assert.equal((await anon(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })).status, 401);
  assert.equal((await anon(base + '/api/ai/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' })).status, 401);
  for (const p of ['/auth/auth.js', '/auth/auth.css', '/favicon.svg', '/favicon.ico', '/mascot.webp']) assert.equal((await anon(base + p)).status, 200, p);
  // signed in: the app itself
  r = await fetch(base + '/');
  assert.ok((await r.text()).includes('recipes-1.js'));
  assert.equal((await fetch(base + '/recipes-1.js')).status, 200);
});

test('project API validates CSRF and preserves optimistic revisions', async function () {
  const headers = { 'content-type': 'application/json', origin: base, 'x-csrf-token': csrf };
  let r = await fetch(base + '/api/projects', { method: 'POST', headers: headers, body: JSON.stringify({ project: { name: 'Launch site', pages: [{ id: 'home', name: 'Home', slug: '/', blocks: [] }] } }) });
  assert.equal(r.status, 201); const made = (await r.json()).project;
  savedProjectId = made.id;
  assert.equal(made.revision, 1); assert.equal(made.project.schemaVersion, 1);
  r = await fetch(base + '/api/projects'); assert.equal(r.status, 200); assert.equal((await r.json()).projects.length, 1);
  const changed = Object.assign({}, made.project, { name: 'Launch site v2' });
  r = await fetch(base + '/api/projects/' + made.id + '/save', { method: 'POST', headers: headers, body: JSON.stringify({ baseRevision: 1, project: changed }) });
  assert.equal(r.status, 200); assert.equal((await r.json()).project.revision, 2);
  r = await fetch(base + '/api/projects/' + made.id + '/save', { method: 'POST', headers: headers, body: JSON.stringify({ baseRevision: 1, project: changed }) });
  assert.equal(r.status, 409); assert.equal((await r.json()).code, 'revision_conflict');
  r = await fetch(base + '/api/projects/' + made.id + '/duplicate', { method: 'POST', headers: headers, body: JSON.stringify({ baseRevision: 2, name: 'Launch site copy' }) });
  assert.equal(r.status, 201); const duplicate = (await r.json()).project; assert.notEqual(duplicate.id, made.id); assert.equal(duplicate.project.name, 'Launch site copy'); assert.equal(duplicate.revision, 1);
  const brain = { objectives: ['Sell the launch service'], brand: { name: 'Northstar' }, audience: { summary: 'Independent founders' }, selectedResources: [{ key: 'smart-block:codely-hero', purpose: 'Homepage' }] };
  r = await fetch(base + '/api/projects/' + made.id + '/brain', { method: 'POST', headers: headers, body: JSON.stringify({ baseRevision: 2, brain: brain }) });
  assert.equal(r.status, 200); assert.equal((await r.json()).project.revision, 3);
  r = await fetch(base + '/api/projects/' + made.id + '/brain'); assert.equal(r.status, 200); const storedBrain = await r.json(); assert.equal(storedBrain.brain.brand.name, 'Northstar'); assert.equal(storedBrain.summary.configured, true);
  r = await fetch(base + '/api/projects/' + made.id + '/brain', { method: 'POST', headers: headers, body: JSON.stringify({ baseRevision: 2, brain: brain }) }); assert.equal(r.status, 409);
  r = await fetch(base + '/api/projects/' + made.id + '/brain', { method: 'DELETE', headers: headers, body: JSON.stringify({ baseRevision: 3 }) }); assert.equal(r.status, 200); assert.equal((await r.json()).project.brainSummary.configured, false);
  r = await fetch(base + '/api/projects', { method: 'POST', headers: { 'content-type': 'application/json', origin: base }, body: '{}' });
  assert.equal(r.status, 403, 'writes require the session CSRF token');
});

test('serves the app with security headers', async function () {
  const r = await fetch(base + '/');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('content-security-policy'), /object-src 'none'/);
  assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
});
test('never serves secrets or server code', async function () {
  for (const p of ['/.env', '/.env.example', '/.data/client-workspaces.json', '/server/ai-provider.js', '/tests/helpers.js', '/package.json', '/%2e%2e/%2e%2e/etc/passwd', '/node_modules/x']) {
    const r = await fetch(base + p);
    assert.notEqual(r.status, 200, p + ' should not be served');
  }
});
test('AI status reports demo mode without a key', async function () {
  const j = await (await fetch(base + '/api/ai/status')).json();
  assert.equal(j.configured, false);
  assert.equal(j.usage.scope, 'account');
  assert.equal(j.usage.durable, false);
  assert.equal(j.usage.dailyLimit, 20);
  assert.ok(!JSON.stringify(j).match(/sk-/));
});
test('AI endpoint validates requests', async function () {
  let r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'text/plain' }, body: 'x' });
  assert.equal(r.status, 415);
  r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{bad' });
  assert.equal(r.status, 400);
  r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://evil.example' }, body: '{}' });
  assert.equal(r.status, 403);
  r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode: 'generate', input: { prompt: 'x'.repeat(300000) } }) });
  assert.equal(r.status, 413);
  r = await fetch(base + '/api/ai', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode: 'generate', input: { prompt: 'a button' } }) });
  assert.equal(r.status, 503);
  r = await fetch(base + '/api/ai');
  assert.equal(r.status, 405);
});
test('AI chat endpoint validates requests and reports no provider', async function () {
  let r = await fetch(base + '/api/ai/chat');
  assert.equal(r.status, 405);
  r = await fetch(base + '/api/ai/chat', { method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://evil.example' }, body: '{}' });
  assert.equal(r.status, 403);
  r = await fetch(base + '/api/ai/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: [{ role: 'user', content: 'hi' }] }) });
  assert.equal(r.status, 503);
  assert.match((await r.json()).error, /No AI provider/);
  r = await fetch(base + '/api/ai/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ projectId: '00000000-0000-4000-8000-999999999999', messages: [{ role: 'user', content: 'hi' }] }) });
  assert.equal(r.status, 404, 'project context is tenant-scoped');
  r = await fetch(base + '/api/ai/chat', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ projectId: savedProjectId, messages: [{ role: 'user', content: 'hi' }] }) });
  assert.equal(r.status, 503, 'owned project context reaches the normal provider boundary');
});

test('authenticated chat rejects malformed histories before provider dispatch', async function () {
  const user = { role: 'user', content: 'Original prompt' };
  const assistant = { role: 'assistant', content: 'Later answer' };
  const post = messages => fetch(base + '/api/ai/chat', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages })
  });
  for (const messages of [[user, assistant], [], [{ ...user, content: ' ' }], [{ ...user, role: 'system' }], [{ ...user, content: 42 }]]) {
    assert.equal((await post(messages)).status, 400);
  }
  assert.equal((await post([user, assistant, user])).status, 503, 'valid retry reaches the unavailable provider boundary');
});

test('two account sessions preserve conflicting drafts and reject cross-account project access', async function () {
  const Sync = require('../core/project-sync.js'), Project = require('../core/project.js');
  async function login(email, password) {
    const session = await rawFetch(base + '/api/auth/session'), initial = await session.json();
    const firstCookie = session.headers.getSetCookie()[0].split(';')[0];
    const response = await rawFetch(base + '/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json', origin: base, cookie: firstCookie, 'x-csrf-token': initial.csrfToken }, body: JSON.stringify({ email: email, password: password }) });
    assert.equal(response.status, 200);
    const value = await response.clone().json(), cookies = response.headers.getSetCookie().map(function (item) { return item.split(';')[0]; }).join('; ');
    return { id: value.user.id, fetch: function (route, options) { options = Object.assign({}, options || {}); options.headers = Object.assign({}, options.headers || {}, { cookie: cookies, origin: base }); return rawFetch(base + route, options); } };
  }
  const first = await login('member@example.com', 'correct horse battery staple');
  const second = await login('member@example.com', 'correct horse battery staple');
  await createAccount(createStore(path.join(tmp, 'accounts.json')), 'other@example.com', 'different strong test password', 'user');
  const other = await login('other@example.com', 'different strong test password');
  const a = Sync.createClient({ accountId: first.id, fetch: first.fetch }), b = Sync.createClient({ accountId: second.id, fetch: second.fetch }), outsider = Sync.createClient({ accountId: other.id, fetch: other.fetch });
  const draft = Project.blank('Original website'), created = await a.create(draft);
  assert.equal(created.link.revision, 1);
  assert.ok((await b.list()).some(function (item) { return item.serverId === created.link.serverId; }));
  assert.equal((await outsider.list()).length, 0);
  const stale = await b.get(created.link), firstEdit = Object.assign({}, draft, { name: 'First session edit' }), secondEdit = Object.assign({}, draft, { name: 'Second session edit' });
  const saved = await a.save(created.link, firstEdit);
  assert.equal(saved.link.revision, 2);
  await assert.rejects(b.save(stale.link, secondEdit), function (error) { return error.status === 409 && error.code === 'revision_conflict' && error.currentRevision === 2; });
  assert.equal(secondEdit.name, 'Second session edit', 'the conflicting local draft remains unchanged');
  assert.equal((await b.get(stale.link)).project.name, firstEdit.name);
  const duplicate = await b.duplicateDraft(secondEdit);
  assert.notEqual(duplicate.link.serverId, created.link.serverId);
  assert.equal(duplicate.project.name, 'Second session edit copy');
  await assert.rejects(outsider.get(created.link), function (error) { return error.status === 404; });
  await assert.rejects(outsider.save(created.link, secondEdit), function (error) { return error.status === 404; });
  const wrongSession = Sync.createClient({ accountId: first.id, fetch: other.fetch });
  await assert.rejects(wrongSession.create(secondEdit), function (error) { return error.code === 'account_changed'; });
});
