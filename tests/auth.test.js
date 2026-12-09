'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path'), fs = require('fs'), os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-auth-'));
process.env.CODELY_DATA_DIR = tmp;
process.env.CODELY_AI_PROVIDER = 'none';
const { server } = require(path.join(__dirname, '..', 'serve.js'));
const { createStore, createAccount, hashPassword, verifyPassword, passwordProblem } = require(path.join(__dirname, '..', 'server', 'auth.js'));

let base, host;
test.before(function () { return new Promise(function (res) { server.listen(0, '127.0.0.1', function () { host = '127.0.0.1:' + server.address().port; base = 'http://' + host; res(); }); }); });
test.after(function () { server.close(); fs.rmSync(tmp, { recursive: true, force: true }); });

/* A tiny cookie-keeping browser. */
function browser() {
  const jar = {};
  let csrf = '';
  function keep(r) { (r.headers.getSetCookie ? r.headers.getSetCookie() : []).forEach(function (c) { const kv = c.split(';')[0], i = kv.indexOf('='); jar[kv.slice(0, i)] = kv.slice(i + 1); if (/Max-Age=0/.test(c)) delete jar[kv.slice(0, i)]; }); }
  function cookie() { return Object.keys(jar).map(function (k) { return k + '=' + jar[k]; }).join('; '); }
  return {
    jar: jar,
    async session() { const r = await fetch(base + '/api/auth/session', { headers: { cookie: cookie() } }); keep(r); const j = await r.json(); csrf = j.csrfToken; return j; },
    async post(p, body, opts) {
      opts = opts || {};
      const headers = Object.assign({ 'content-type': 'application/json', origin: base, cookie: cookie(), 'x-csrf-token': csrf }, opts.headers || {});
      Object.keys(headers).forEach(function (k) { if (headers[k] === null) delete headers[k]; });
      const r = await fetch(base + p, { method: 'POST', headers: headers, body: JSON.stringify(body || {}) });
      keep(r); const j = await r.json().catch(function () { return {}; });
      if (j.csrfToken) csrf = j.csrfToken;
      return { status: r.status, body: j, headers: r.headers };
    },
    async get(p) { const r = await fetch(base + p, { headers: { cookie: cookie() } }); keep(r); return { status: r.status, body: await r.json().catch(function () { return {}; }) }; }
  };
}
const GOOD = 'correct horse battery staple';

test('passwords are hashed with scrypt and verified', async function () {
  const h = await hashPassword(GOOD);
  assert.match(h, /^scrypt\$32768\$8\$1\$/);
  assert.ok(!h.includes(GOOD));
  assert.equal(await verifyPassword(GOOD, h), true);
  assert.equal(await verifyPassword(GOOD + 'x', h), false);
  assert.notEqual(await hashPassword(GOOD), h, 'salted');
  assert.ok(passwordProblem('short', 'a@b.co'));
  assert.ok(passwordProblem('password123', 'a@b.co'));
  assert.ok(passwordProblem('aaaaaaaaaaaaaa', 'a@b.co'));
  assert.equal(passwordProblem(GOOD, 'a@b.co'), '');
});

test('session cookie is HttpOnly and SameSite=Strict; accounts file is not served', async function () {
  const b = browser();
  await b.session();
  const r = await b.post('/api/auth/register', { email: 'cookie@example.com', password: GOOD });
  assert.equal(r.status, 201);
  const set = r.headers.getSetCookie().join('\n');
  assert.match(set, /codely_sid=[^;]+; Path=\/; HttpOnly; SameSite=Strict/);
  assert.ok(!JSON.stringify(r.body).includes('hash'), 'no hash in responses');
  for (const p of ['/.data/accounts.json', '/server/auth.js']) assert.notEqual((await fetch(base + p)).status, 200, p);
  const stored = fs.readFileSync(path.join(tmp, 'accounts.json'), 'utf8');
  assert.ok(!stored.includes(GOOD), 'no plain-text password on disk');
});

test('CSRF and origin checks block forged requests', async function () {
  const b = browser();
  await b.session();
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { 'x-csrf-token': 'wrong' } })).status, 403);
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { 'x-csrf-token': null } })).status, 403);
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { origin: 'https://evil.example' } })).status, 403);
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { origin: null } })).status, 403);
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { 'sec-fetch-site': 'cross-site' } })).status, 403);
});

test('sign up, sign in, sign out and change password', async function () {
  const b = browser();
  await b.session();
  let r = await b.post('/api/auth/register', { email: 'Dana@Example.com', password: 'tooshort' });
  assert.equal(r.status, 400); assert.equal(r.body.field, 'password');
  r = await b.post('/api/auth/register', { name: 'Dana', email: 'Dana@Example.com', password: GOOD });
  assert.equal(r.status, 201); assert.equal(r.body.user.email, 'dana@example.com'); assert.equal(r.body.user.role, 'user');
  assert.equal((await b.post('/api/auth/register', { email: 'dana@example.com', password: GOOD })).status, 409);
  assert.equal((await b.session()).user.email, 'dana@example.com');
  const oldSid = b.jar.codely_sid;
  assert.equal((await b.post('/api/auth/logout', {})).status, 200);
  assert.equal((await b.session()).user, null);
  r = await b.post('/api/auth/login', { email: 'dana@example.com', password: 'wrong password here' });
  assert.equal(r.status, 401); assert.equal(r.body.error, 'Incorrect email or password.');
  r = await b.post('/api/auth/login', { email: 'nobody@example.com', password: 'wrong password here' });
  assert.equal(r.status, 401); assert.equal(r.body.error, 'Incorrect email or password.', 'same message for unknown emails');
  r = await b.post('/api/auth/login', { email: 'dana@example.com', password: GOOD });
  assert.equal(r.status, 200);
  assert.notEqual(b.jar.codely_sid, oldSid, 'new session id on sign in');
  // a second device
  const other = browser(); await other.session();
  assert.equal((await other.post('/api/auth/login', { email: 'dana@example.com', password: GOOD })).status, 200);
  const NEW = 'a brand new passphrase 42';
  assert.equal((await b.post('/api/auth/password', { current: 'nope', password: NEW })).status, 400);
  assert.equal((await b.post('/api/auth/password', { current: GOOD, password: NEW })).status, 200);
  assert.equal((await b.session()).user.email, 'dana@example.com', 'this device stays signed in');
  assert.equal((await other.session()).user, null, 'other devices are signed out');
});

test('accounts lock after repeated failures', async function () {
  const store = createStore(path.join(tmp, 'accounts.json'));
  await createAccount(store, 'lock@example.com', GOOD, 'user');
  const b = browser(); await b.session();
  for (let i = 0; i < 5; i++) assert.equal((await b.post('/api/auth/login', { email: 'lock@example.com', password: 'wrong password ' + i })).status, 401);
  const r = await b.post('/api/auth/login', { email: 'lock@example.com', password: GOOD });
  assert.equal(r.status, 429, 'locked even with the right password');
});

test('admins sign in only on the admin endpoint and can manage accounts', async function () {
  const store = createStore(path.join(tmp, 'accounts.json'));
  await createAccount(store, 'boss@example.com', GOOD, 'admin');
  const user = store.byEmail('cookie@example.com');
  const a = browser(); await a.session();
  assert.equal((await a.post('/api/auth/login', { email: 'boss@example.com', password: GOOD })).status, 401, 'admin cannot use the member page');
  const m = browser(); await m.session();
  assert.equal((await m.post('/api/auth/admin/login', { email: 'cookie@example.com', password: GOOD })).status, 401, 'member cannot use the admin page');
  assert.equal((await m.get('/api/admin/users')).status, 401);
  assert.equal((await a.post('/api/auth/admin/login', { email: 'boss@example.com', password: GOOD })).status, 200);
  const list = await a.get('/api/admin/users');
  assert.equal(list.status, 200); assert.ok(list.body.users.some(function (u) { return u.email === 'cookie@example.com'; }));
  assert.ok(!JSON.stringify(list.body).includes('scrypt'), 'no hashes leak');
  // disable signs the member out and blocks sign-in
  const c = browser(); await c.session();
  assert.equal((await c.post('/api/auth/login', { email: 'cookie@example.com', password: GOOD })).status, 200);
  assert.equal((await a.post('/api/admin/users/' + user.id + '/disable', {})).status, 200);
  assert.equal((await c.session()).user, null);
  assert.equal((await c.post('/api/auth/login', { email: 'cookie@example.com', password: GOOD })).status, 403);
  assert.equal((await a.post('/api/admin/users/' + user.id + '/enable', {})).status, 200);
  // a member session cannot call admin actions
  const d = browser(); await d.session();
  await d.post('/api/auth/register', { email: 'member2@example.com', password: GOOD });
  assert.equal((await d.post('/api/admin/users/' + user.id + '/disable', {})).status, 403);
});

test('too many failed sign-ins from one network are blocked', async function () {
  const b = browser(); await b.session();
  let last;
  for (let i = 0; i < 25; i++) { last = await b.post('/api/auth/login', { email: 'spray' + i + '@example.com', password: 'wrong password here' }); if (last.status === 429) break; }
  assert.equal(last.status, 429);
  assert.equal((await b.post('/api/auth/login', { email: 'member2@example.com', password: GOOD })).status, 429, 'blocked for every account from this IP');
});
