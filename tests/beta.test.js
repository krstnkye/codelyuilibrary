'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const Beta = require('../server/beta.js');
const Auth = require('../server/auth.js');

const START = '2026-12-15T00:00:00Z';
const INVITE_END = '2026-12-22T00:00:00Z';
const END = '2027-01-14T00:00:00Z';

function environment(directory, hash, extra) {
  return Object.assign({
    CODELY_BETA: '1',
    CODELY_BETA_START: START,
    CODELY_BETA_END: END,
    CODELY_BETA_INVITE_END: INVITE_END,
    CODELY_BETA_MAX_DAYS: '30',
    CODELY_BETA_INVITES: 'tester01=' + hash + ';tester02=' + hash,
    CODELY_DATA_DIR: directory,
    CODELY_ALLOW_SIGNUP: '0',
    CODELY_AI_PROVIDER: 'none',
    CODELY_DATA_ENVIRONMENT: 'synthetic'
  }, extra || {});
}

function temporary(name) {
  return fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-' + name + '-'));
}

function writeUsers(directory, users) {
  fs.mkdirSync(directory, { recursive: true });
  const marker = path.join(directory, '.codely-environment.json');
  if (!fs.existsSync(marker)) fs.writeFileSync(marker, JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'codely-private-beta' }, null, 2));
  fs.writeFileSync(path.join(directory, 'accounts.json'), JSON.stringify({ version: 1, users: users }, null, 2));
}

function response() {
  const value = { headers: {} };
  value.setHeader = function (name, header) { value.headers[name] = header; };
  return value;
}

function guard(config, route, now) {
  const output = {};
  const res = response();
  const handled = Beta.guard(config, { url: route, headers: {}, socket: {} }, res, {
    json: function (_, code, body) { output.code = code; output.body = body; },
    send: function (_, code, body) { output.code = code; output.body = body; },
    secure: function () { return true; }
  }, now);
  return { handled: handled, code: output.code, body: output.body, headers: res.headers };
}

test('beta is inert unless explicitly enabled', function () {
  assert.equal(Beta.configure({}), null);
  assert.equal(Beta.configure({ CODELY_BETA: '0' }), null);
});

test('beta initializer creates only a new purpose-marked empty environment', function () {
  const parent = temporary('initializer');
  const directory = path.join(parent, 'codely-beta-initialized');
  const script = path.join(__dirname, '..', 'tools', 'beta-init.js');
  let result = spawnSync(process.execPath, [script, directory], { encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(directory, '.codely-environment.json'), 'utf8')), { version: 1, environment: 'synthetic', purpose: 'codely-private-beta' });
  result = spawnSync(process.execPath, [script, directory], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /marker already exists/i);
  fs.rmSync(parent, { recursive: true, force: true });
});

test('beta configuration fails closed on unsafe or incomplete settings', async function () {
  const directory = temporary('config');
  const hash = await Auth.hashPassword('Invitation-Code-Example');
  const base = environment(directory, hash);
  const config = Beta.configure(base, { appRoot: path.join(directory, 'unrelated-app') });
  assert.equal(config.env.CODELY_ALLOW_SIGNUP, '0');
  assert.equal(config.env.CODELY_AI_PROVIDER, 'none');
  assert.equal(config.env.CODELY_DATA_ENVIRONMENT, 'synthetic');
  assert.equal(config.publicConfig.inviteEnd, new Date(INVITE_END).toISOString());
  [
    { GEMINI_API_KEY: 'secret' },
    { DATABASE_URL: 'postgres://private' },
    { STRIPE_SECRET_KEY: 'secret' },
    { CODELY_FOUNDER_DATA_DIR: directory },
    { CODELY_ALLOW_SIGNUP: '1' },
    { CODELY_AI_PROVIDER: 'gemini' },
    { CODELY_DATA_ENVIRONMENT: 'founder' },
    { CODELY_BETA_INVITE_END: '2027-01-15T00:00:00Z' },
    { CODELY_BETA_MAX_DAYS: '91' },
    { CODELY_BETA_INVITES: 'tester01=plaintext' },
    { CODELY_BETA_FEEDBACK_URL: 'http://example.test/form' }
  ].forEach(function (change) {
    assert.throws(function () { Beta.configure(Object.assign({}, base, change)); }, /Beta configuration refused/);
  });
  assert.throws(function () { Beta.configure(Object.assign({}, base, { CODELY_DATA_DIR: path.join(os.tmpdir(), 'founder-data') })); }, /codely-beta/);
  fs.rmSync(directory, { recursive: true, force: true });
});

test('seeding preserves administrators, claimed identities and profiles while revoking removed invitations', async function () {
  const directory = temporary('preserve');
  const adminHash = await Auth.hashPassword('Administrator-Synthetic-1');
  const inviteHash = await Auth.hashPassword('Invitation-Synthetic-1');
  const claimedHash = await Auth.hashPassword('Claimed-Tester-Password-1');
  const admin = { id: cryptoId(), email: 'admin@example.test', role: 'admin', status: 'active', hash: adminHash, name: 'Beta admin', sessionVersion: 2, createdAt: START, disabled: false };
  const claimed = { id: cryptoId(), email: 'tester01@beta.codely', role: 'user', status: 'active', hash: claimedHash, name: 'Preserved tester', avatar: 'kept', betaInvite: true, betaInviteId: 'tester01', mustChangePassword: false, sessionVersion: 7, createdAt: START, disabled: false };
  const removed = { id: cryptoId(), email: 'tester99@beta.codely', role: 'user', status: 'active', hash: inviteHash, betaInvite: true, betaInviteId: 'tester99', mustChangePassword: true, sessionVersion: 1, createdAt: START, disabled: false };
  writeUsers(directory, [admin, claimed, removed]);
  const config = Beta.configure(environment(directory, inviteHash));
  const inventory = Beta.seed(config, Date.parse('2026-12-16T00:00:00Z'));
  const users = JSON.parse(fs.readFileSync(path.join(directory, 'accounts.json'), 'utf8')).users;
  const nextAdmin = users.find(function (user) { return user.id === admin.id; });
  const nextClaimed = users.find(function (user) { return user.id === claimed.id; });
  const nextRemoved = users.find(function (user) { return user.id === removed.id; });
  const invited = users.find(function (user) { return user.betaInviteId === 'tester02'; });
  assert.deepEqual(inventory, { administrators: 1, configuredTesters: 2, revokedTesters: 1 });
  assert.equal(nextAdmin.hash, adminHash);
  assert.equal(nextClaimed.hash, claimedHash);
  assert.equal(nextClaimed.name, 'Preserved tester');
  assert.equal(nextClaimed.avatar, 'kept');
  assert.equal(nextClaimed.sessionVersion, 7);
  assert.equal(nextRemoved.disabled, true);
  assert.equal(nextRemoved.sessionVersion, 2);
  assert.equal(invited.mustChangePassword, true);
  assert.equal(invited.tempExpiresAt, new Date(INVITE_END).toISOString());
  assert.equal(invited.accessExpiresAt, new Date(END).toISOString());
  assert.equal(JSON.parse(fs.readFileSync(path.join(directory, '.codely-environment.json'), 'utf8')).environment, 'synthetic');
  fs.rmSync(directory, { recursive: true, force: true });
});

test('beta startup refuses missing administrators and non-beta member records', async function () {
  const directory = temporary('isolation');
  const hash = await Auth.hashPassword('Invitation-Synthetic-2');
  const config = Beta.configure(environment(directory, hash));
  writeUsers(directory, []);
  assert.throws(function () { Beta.seed(config); }, /no administrator/);
  writeUsers(directory, [
    { id: cryptoId(), email: 'admin@example.test', role: 'admin', status: 'active', hash: hash, sessionVersion: 1 },
    { id: cryptoId(), email: 'regular@example.test', role: 'user', status: 'active', hash: hash, sessionVersion: 1 }
  ]);
  assert.throws(function () { Beta.seed(config); }, /non-beta member/);
  fs.rmSync(directory, { recursive: true, force: true });
});

test('beta guard enforces the window, closes public/commercial routes and preserves role-protected admin routes', async function () {
  const directory = temporary('guard');
  const hash = await Auth.hashPassword('Invitation-Synthetic-3');
  const config = Beta.configure(environment(directory, hash));
  const open = Date.parse('2026-12-20T00:00:00Z');
  ['/api/auth/register', '/api/admin/users/create', '/api/admin/users/00000000-0000-4000-8000-000000000000/renew', '/client-preview/example', '/api/client-preview/example', '/tools/create-admin.js'].forEach(function (route) {
    const result = guard(config, route, open); assert.equal(result.handled, true, route); assert.equal(result.code, 404, route);
  });
  ['/api/auth/login', '/api/auth/admin/login', '/api/admin/users', '/api/admin/users/00000000-0000-4000-8000-000000000000/disable'].forEach(function (route) {
    assert.equal(guard(config, route, open).handled, false, route);
  });
  assert.equal(guard(config, '/', Date.parse('2026-12-14T00:00:00Z')).code, 403);
  assert.equal(guard(config, '/', Date.parse('2027-01-14T00:00:01Z')).code, 410);
  const health = guard(config, '/healthz', open);
  assert.equal(health.code, 200);
  assert.equal(health.body.beta, true);
  assert.match(health.headers['X-Robots-Tag'], /noindex/);
  fs.rmSync(directory, { recursive: true, force: true });
});

test('invited tester activates through current auth and admin management remains role-protected', async function (t) {
  const directory = temporary('http');
  const inviteCode = 'Invitation-Tester-Code-4';
  const adminPassword = 'Administrator-Password-4';
  const inviteHash = await Auth.hashPassword(inviteCode);
  const adminHash = await Auth.hashPassword(adminPassword);
  writeUsers(directory, [{ id: cryptoId(), email: 'admin@example.test', name: 'Beta admin', role: 'admin', status: 'active', hash: adminHash, sessionVersion: 1, createdAt: START, disabled: false }]);
  const config = Beta.configure(environment(directory, inviteHash, { CODELY_BETA_MAX_DAYS: '45', CODELY_BETA_EXTENSIONS: 'tester02=2027-01-20T00:00:00Z' }));
  Beta.seed(config, Date.parse('2026-12-16T00:00:00Z'));
  let now = Date.parse('2026-12-20T00:00:00Z');
  const json = function (res, code, body) { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(body)); };
  const send = function (res, code, body, headers) { res.writeHead(code, headers || {}); res.end(body); };
  const auth = Auth.createAuth({ dataDir: directory, env: config.env, json: json, now: function () { return now; }, beta: true });
  const server = http.createServer(function (req, res) {
    if (Beta.guard(config, req, res, { json: json, send: send, secure: auth.isSecure }, now)) return;
    const route = req.url.split('?')[0];
    if (route.startsWith('/api/auth/') || route.startsWith('/api/admin/')) return auth.handle(req, res, route);
    if (route === '/member') return json(res, auth.member(req) ? 200 : 401, { user: auth.member(req) });
    return json(res, 404, { error: 'Not found.' });
  });
  await new Promise(function (resolve, reject) { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  t.after(async function () { await new Promise(function (resolve) { server.close(resolve); }); fs.rmSync(directory, { recursive: true, force: true }); });
  const base = 'http://127.0.0.1:' + server.address().port;
  const tester = client(base);
  let result = await tester.request('/api/auth/session');
  assert.equal(result.status, 200);
  result = await tester.post('/api/auth/register', { email: 'public@example.test', name: 'Public' });
  assert.equal(result.status, 404);
  result = await tester.post('/api/auth/login', { email: 'tester01@beta.codely', password: inviteCode });
  assert.equal(result.status, 200);
  assert.equal(result.body.user.mustChangePassword, true);
  result = await tester.request('/member');
  assert.equal(result.status, 401);
  result = await tester.post('/api/auth/password', { password: 'Activated-Tester-Password-4' });
  assert.equal(result.status, 200);
  assert.equal(result.body.user.mustChangePassword, false);
  result = await tester.request('/member');
  assert.equal(result.status, 200);
  assert.equal(result.body.user.id, JSON.parse(fs.readFileSync(path.join(directory, 'accounts.json'), 'utf8')).users.find(function (user) { return user.betaInviteId === 'tester01'; }).id);

  const outsider = client(base);
  await outsider.request('/api/auth/session');
  result = await outsider.request('/api/admin/users');
  assert.equal(result.status, 401);
  result = await outsider.post('/api/auth/admin/login', { email: 'admin@example.test', password: adminPassword });
  assert.equal(result.status, 200);
  result = await outsider.request('/api/admin/users');
  assert.equal(result.status, 200);
  const betaTester = result.body.users.find(function (user) { return user.email === 'tester01@beta.codely'; });
  assert.equal(betaTester.betaInvite, true);
  assert.equal(betaTester.betaInviteId, 'tester01');
  result = await outsider.post('/api/admin/users/' + betaTester.id + '/disable', {});
  assert.equal(result.status, 200);
  assert.equal(result.body.user.disabled, true);
  result = await tester.request('/member');
  assert.equal(result.status, 401);
  result = await outsider.post('/api/admin/users/' + betaTester.id + '/enable', {});
  assert.equal(result.status, 200);
  assert.equal(result.body.user.disabled, false);
  result = await outsider.post('/api/admin/users/' + betaTester.id + '/reset-password', {});
  assert.equal(result.status, 200);
  const resetPassword = result.body.tempPassword;
  assert.equal(typeof resetPassword, 'string');

  now = Date.parse('2026-12-23T00:00:00Z');
  const expiredInvite = client(base);
  await expiredInvite.request('/api/auth/session');
  result = await expiredInvite.post('/api/auth/login', { email: 'tester02@beta.codely', password: inviteCode });
  assert.equal(result.status, 401);
  assert.match(result.body.error, /temporary password has expired/i);

  now = Date.parse('2027-01-15T00:00:00Z');
  const expiredAccess = client(base);
  await expiredAccess.request('/api/auth/session');
  result = await expiredAccess.post('/api/auth/login', { email: 'tester01@beta.codely', password: resetPassword });
  assert.equal(result.status, 403);
  assert.equal(result.body.code, 'renewal_required');
  assert.match(result.body.error, /thank you for testing codely/i);
  assert.doesNotMatch(result.body.error, /subscription|renew|payment|pricing|upgrade/i);
});

function cryptoId() {
  return require('node:crypto').randomUUID();
}

function client(base) {
  const cookies = {};
  let csrf = '';
  function keep(response) {
    const values = typeof response.headers.getSetCookie === 'function' ? response.headers.getSetCookie() : [];
    values.forEach(function (value) {
      const part = value.split(';')[0], split = part.indexOf('='), name = part.slice(0, split), cookie = part.slice(split + 1);
      if (/Max-Age=0/i.test(value) || !cookie) delete cookies[name]; else cookies[name] = cookie;
    });
  }
  async function request(route, options) {
    options = options || {};
    const headers = Object.assign({}, options.headers || {}, { Cookie: Object.keys(cookies).map(function (name) { return name + '=' + cookies[name]; }).join('; ') });
    if (options.body !== undefined) {
      headers['Content-Type'] = 'application/json';
      headers.Origin = base;
      headers['Sec-Fetch-Site'] = 'same-origin';
      headers['X-CSRF-Token'] = csrf;
    }
    const response = await fetch(base + route, { method: options.method || 'GET', headers: headers, body: options.body === undefined ? undefined : JSON.stringify(options.body) });
    keep(response);
    const text = await response.text();
    let body; try { body = JSON.parse(text); } catch (_) { body = text; }
    if (body && body.csrfToken) csrf = body.csrfToken;
    return { status: response.status, body: body };
  }
  return { request: request, post: function (route, body) { return request(route, { method: 'POST', body: body }); } };
}
