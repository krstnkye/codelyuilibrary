'use strict';
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('path'), fs = require('fs'), os = require('os');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-auth-'));
fs.writeFileSync(path.join(tmp, '.codely-environment.json'), JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'auth-test' }));
process.env.CODELY_DATA_DIR = tmp;
process.env.CODELY_DATA_ENVIRONMENT = 'test';
process.env.CODELY_AI_PROVIDER = 'none';
process.env.CODELY_REQUEST_RATE_LIMIT = '50';
process.env.CODELY_TRUST_PROXY = '1';
const { server } = require(path.join(__dirname, '..', 'serve.js'));
const { createStore, createAccount, hashPassword, verifyPassword, passwordProblem } = require(path.join(__dirname, '..', 'server', 'auth.js'));

let base, host;
test.before(function () { return new Promise(function (res) { server.listen(0, '127.0.0.1', function () { host = '127.0.0.1:' + server.address().port; base = 'http://' + host; res(); }); }); });
test.after(function () { server.close(); fs.rmSync(tmp, { recursive: true, force: true }); });

/* A tiny cookie-keeping browser. */
function browser(ip) {
  const jar = {};
  let csrf = '';
  function keep(r) { (r.headers.getSetCookie ? r.headers.getSetCookie() : []).forEach(function (c) { const kv = c.split(';')[0], i = kv.indexOf('='); jar[kv.slice(0, i)] = kv.slice(i + 1); if (/Max-Age=0/.test(c)) delete jar[kv.slice(0, i)]; }); }
  function cookie() { return Object.keys(jar).map(function (k) { return k + '=' + jar[k]; }).join('; '); }
  return {
    jar: jar,
    async session() { const r = await fetch(base + '/api/auth/session', { headers: { cookie: cookie() } }); keep(r); const j = await r.json(); csrf = j.csrfToken; return j; },
    async post(p, body, opts) {
      opts = opts || {};
      const headers = Object.assign({ 'content-type': 'application/json', origin: base, cookie: cookie(), 'x-csrf-token': csrf }, ip ? { 'x-forwarded-for': ip } : {}, opts.headers || {});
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
function addMonths(iso, months) {
  const d = new Date(iso), day = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + months);
  d.setUTCDate(Math.min(day, new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate()));
  return d.toISOString();
}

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

test('session identifies the running source and data environment without exposing a path', async function () {
  const value = await browser().session();
  assert.equal(value.dataEnvironment.id, 'test');
  assert.equal(value.dataEnvironment.founderData, false);
  assert.equal(Object.prototype.hasOwnProperty.call(value.dataEnvironment, 'directory'), false);
  assert.match(value.build.revision, /^[0-9a-f]{40}$/);
  assert.match(value.build.shortRevision, /^[0-9a-f]{12}$/);
});

/* Request access, then approve as admin. Returns the temporary password. */
async function approved(admin, email, name) {
  const v = browser(); await v.session();
  const r = await v.post('/api/auth/register', { name: name || 'Member', email: email });
  assert.equal(r.status, 202);
  const list = await admin.get('/api/admin/users');
  const u = list.body.users.filter(function (x) { return x.email === email; })[0];
  const a = await admin.post('/api/admin/users/' + u.id + '/approve', { paymentConfirmed: true, durationDays: 30 });
  assert.equal(a.status, 200, JSON.stringify(a.body));
  return { id: u.id, temp: a.body.tempPassword };
}
let admin;
test('admin signs in on the admin endpoint only', async function () {
  const store = createStore(path.join(tmp, 'accounts.json'));
  await createAccount(store, 'boss@example.com', GOOD, 'admin');
  const b = browser(); await b.session();
  assert.equal((await b.post('/api/auth/login', { email: 'boss@example.com', password: GOOD })).status, 401, 'admin cannot use the member page');
  admin = browser(); await admin.session();
  assert.equal((await admin.post('/api/auth/admin/login', { email: 'boss@example.com', password: GOOD })).status, 200);
});

test('CSRF and origin checks block forged requests', async function () {
  const b = browser();
  await b.session();
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { 'x-csrf-token': 'wrong' } })).status, 403);
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { 'x-csrf-token': null } })).status, 403);
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { origin: 'https://evil.example' } })).status, 403);
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { origin: null } })).status, 403);
  assert.equal((await b.post('/api/auth/login', { email: 'x@example.com', password: GOOD }, { headers: { 'sec-fetch-site': 'cross-site' } })).status, 403);
  assert.equal((await b.post('/api/auth/register', { name: 'X', email: 'x@example.com' }, { headers: { 'x-csrf-token': 'wrong' } })).status, 403);
});

test('an access request gives no access until an admin approves it', async function () {
  const v = browser(); await v.session();
  let r = await v.post('/api/auth/register', { name: '', email: 'pat@example.com' });
  assert.equal(r.status, 400); assert.equal(r.body.field, 'name');
  r = await v.post('/api/auth/register', { name: 'Pat Lee', email: 'Pat@Example.com' });
  assert.equal(r.status, 202);
  assert.ok(!r.headers.getSetCookie().join('').includes('codely_sid'), 'no session for a request');
  assert.equal((await v.session()).user, null);
  const again = await v.post('/api/auth/register', { name: 'Pat Lee', email: 'pat@example.com' });
  assert.equal(again.status, 202, 'same answer for a known email');
  r = await v.post('/api/auth/login', { email: 'pat@example.com', password: GOOD });
  assert.equal(r.status, 401); assert.match(r.body.error, /admin has to approve/);
  const list = await admin.get('/api/admin/users');
  const pat = list.body.users.filter(function (x) { return x.email === 'pat@example.com'; })[0];
  assert.equal(pat.status, 'pending'); assert.equal(pat.name, 'Pat Lee');
  assert.equal(list.body.users.filter(function (x) { return x.email === 'pat@example.com'; }).length, 1, 'no duplicates');
  // payment must be confirmed
  assert.equal((await admin.post('/api/admin/users/' + pat.id + '/approve', {})).status, 400);
  assert.equal((await admin.post('/api/admin/users/' + pat.id + '/approve', { paymentConfirmed: true })).status, 400, 'an access period is required');
  // members cannot approve
  const m = browser(); await m.session();
  assert.equal((await m.post('/api/admin/users/' + pat.id + '/approve', { paymentConfirmed: true })).status, 401);
});

test('admin creates paid members, expired access blocks sessions, and confirmed renewal restores sign-in', async function () {
  const store = createStore(path.join(tmp, 'accounts.json'));
  let r = await admin.post('/api/admin/users/create', { name: 'Paid Member', email: 'paid@example.com', durationDays: 0 });
  assert.equal(r.status, 400); assert.equal(r.body.field, 'durationDays');
  r = await admin.post('/api/admin/users/create', { name: 'Paid Member', email: 'paid@example.com', durationMonths: 0 });
  assert.equal(r.status, 400); assert.equal(r.body.field, 'durationMonths');
  r = await admin.post('/api/admin/users/create', { name: 'Paid Member', email: 'paid@example.com', durationMonths: 2 });
  assert.equal(r.status, 201, JSON.stringify(r.body)); assert.ok(r.body.tempPassword); assert.equal(r.body.user.accessExpiresAt, addMonths(r.body.user.approvedAt, 2));
  assert.equal((await admin.post('/api/admin/users/create', { name: 'Duplicate', email: 'paid@example.com', durationMonths: 2 })).status, 409);

  const member = browser(); await member.session();
  assert.equal((await member.post('/api/auth/login', { email: 'paid@example.com', password: r.body.tempPassword })).status, 200);
  assert.equal((await member.post('/api/auth/password', { password: GOOD })).status, 200);
  const paid = store.byEmail('paid@example.com');
  store.update(paid.id, { accessExpiresAt: new Date(Date.now() - 1000).toISOString() });
  fs.utimesSync(path.join(tmp, 'accounts.json'), new Date(), new Date(Date.now() + 1000));
  assert.equal((await member.session()).user, null, 'an existing session ends when paid access ends');
  let blocked = await member.post('/api/auth/login', { email: 'paid@example.com', password: GOOD });
  assert.equal(blocked.status, 403); assert.equal(blocked.body.code, 'renewal_required'); assert.match(blocked.body.error, /renew/i);

  const renewed = await admin.post('/api/admin/users/' + paid.id + '/renew', { durationMonths: 1 });
  assert.equal(renewed.status, 200); assert.ok(Date.parse(renewed.body.user.accessExpiresAt) > Date.now());
  assert.equal((await member.post('/api/auth/login', { email: 'paid@example.com', password: GOOD })).status, 200);
  const firstEnd = Date.parse(renewed.body.user.accessExpiresAt);
  const extended = await admin.post('/api/admin/users/' + paid.id + '/renew', { durationMonths: 2 });
  assert.equal(extended.body.user.accessExpiresAt, addMonths(new Date(firstEnd).toISOString(), 2), 'early renewal keeps the remaining paid time');
});

test('approval issues a one-time temporary password that must be changed at first sign-in', async function () {
  const a = await approved(admin, 'sam@example.com', 'Sam');
  assert.match(a.temp, /^[A-Za-z0-9]{4}(-[A-Za-z0-9]{4}){3}$/);
  const stored = fs.readFileSync(path.join(tmp, 'accounts.json'), 'utf8');
  assert.ok(!stored.includes(a.temp), 'temporary password is only stored hashed');
  const list = await admin.get('/api/admin/users');
  assert.ok(!JSON.stringify(list.body).includes('scrypt'), 'no hashes leak');
  const b = browser(); await b.session();
  let r = await b.post('/api/auth/login', { email: 'sam@example.com', password: a.temp });
  assert.equal(r.status, 200); assert.equal(r.body.user.mustChangePassword, true);
  assert.match(r.headers.getSetCookie().join('\n'), /codely_sid=[^;]+; Path=\/; HttpOnly; SameSite=Strict/);
  assert.equal((await b.post('/api/auth/password', { password: a.temp })).status, 400, 'cannot keep the temporary password');
  assert.equal((await b.post('/api/auth/password', { password: 'short' })).status, 400);
  r = await b.post('/api/auth/password', { password: GOOD });
  assert.equal(r.status, 200); assert.equal(r.body.user.mustChangePassword, false);
  assert.equal((await b.session()).user.mustChangePassword, false);
  // from now on, normal sign-in with no approval step
  assert.equal((await b.post('/api/auth/logout', {})).status, 200);
  const c = browser(); await c.session();
  assert.equal((await c.post('/api/auth/login', { email: 'sam@example.com', password: a.temp })).status, 401, 'temporary password no longer works');
  r = await c.post('/api/auth/login', { email: 'sam@example.com', password: GOOD });
  assert.equal(r.status, 200); assert.equal(r.body.user.mustChangePassword, false);
  // a later change needs the current password
  assert.equal((await c.post('/api/auth/password', { password: 'another long passphrase' })).status, 400);
});

test('sign out, change password and other devices', async function () {
  const a = await approved(admin, 'dana@example.com', 'Dana');
  const b = browser(); await b.session();
  await b.post('/api/auth/login', { email: 'dana@example.com', password: a.temp });
  await b.post('/api/auth/password', { password: GOOD });
  const oldSid = b.jar.codely_sid;
  assert.equal((await b.post('/api/auth/logout', {})).status, 200);
  assert.equal((await b.session()).user, null);
  let r = await b.post('/api/auth/login', { email: 'nobody@example.com', password: 'wrong password here' });
  assert.equal(r.status, 401);
  const r2 = await b.post('/api/auth/login', { email: 'dana@example.com', password: 'wrong password here' });
  assert.equal(r2.body.error, r.body.error, 'same message for unknown emails');
  r = await b.post('/api/auth/login', { email: 'dana@example.com', password: GOOD });
  assert.equal(r.status, 200);
  assert.notEqual(b.jar.codely_sid, oldSid, 'new session id on sign in');
  const other = browser(); await other.session();
  assert.equal((await other.post('/api/auth/login', { email: 'dana@example.com', password: GOOD })).status, 200);
  const NEW = 'a brand new passphrase 42';
  assert.equal((await b.post('/api/auth/password', { current: 'nope', password: NEW })).status, 400);
  assert.equal((await b.post('/api/auth/password', { current: GOOD, password: NEW })).status, 200);
  assert.equal((await b.session()).user.email, 'dana@example.com', 'this device stays signed in');
  assert.equal((await other.session()).user, null, 'other devices are signed out');
});

test('profile name is set once, email never changes, and the photo can be replaced or removed', async function () {
  const store = createStore(path.join(tmp, 'accounts.json'));
  await createAccount(store, 'profile@example.com', GOOD, 'user');
  const b = browser(); await b.session();
  assert.equal((await b.post('/api/auth/login', { email: 'profile@example.com', password: GOOD })).status, 200);
  let r = await b.post('/api/auth/profile', { name: '  Alex   Rivera  ' });
  assert.equal(r.status, 200); assert.equal(r.body.user.name, 'Alex Rivera');
  r = await b.post('/api/auth/profile', { name: 'A different name' });
  assert.equal(r.status, 409); assert.equal(store.byEmail('profile@example.com').name, 'Alex Rivera');
  r = await b.post('/api/auth/profile', { email: 'new@example.com' });
  assert.equal(r.status, 400); assert.equal(store.byEmail('profile@example.com').email, 'profile@example.com');
  const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=';
  r = await b.post('/api/auth/profile', { avatar: png });
  assert.equal(r.status, 200); assert.equal(r.body.user.avatar, png);
  assert.ok(!JSON.stringify((await admin.get('/api/admin/users')).body).includes('data:image'), 'admin list does not send profile photos');
  r = await b.post('/api/auth/profile', { avatar: '' });
  assert.equal(r.status, 200); assert.equal(r.body.user.avatar, '');
  assert.equal((await b.post('/api/auth/profile', { avatar: 'data:image/png;base64,bm90IGFuIGltYWdl' })).status, 400);
});

test('admin can reject, disable and reset; accounts file is never served', async function () {
  const v = browser(); await v.session();
  await v.post('/api/auth/register', { name: 'Rex', email: 'rex@example.com' });
  let list = await admin.get('/api/admin/users');
  const rex = list.body.users.filter(function (x) { return x.email === 'rex@example.com'; })[0];
  assert.equal((await admin.post('/api/admin/users/' + rex.id + '/reject', {})).status, 200);
  list = await admin.get('/api/admin/users');
  assert.equal(list.body.users.filter(function (x) { return x.email === 'rex@example.com'; })[0].status, 'rejected');
  const a = await approved(admin, 'kim@example.com', 'Kim');
  const c = browser(); await c.session();
  await c.post('/api/auth/login', { email: 'kim@example.com', password: a.temp });
  await c.post('/api/auth/password', { password: GOOD });
  assert.equal((await admin.post('/api/admin/users/' + a.id + '/disable', {})).status, 200);
  assert.equal((await c.session()).user, null, 'disabled member is signed out');
  assert.equal((await c.post('/api/auth/login', { email: 'kim@example.com', password: GOOD })).status, 403);
  assert.equal((await admin.post('/api/admin/users/' + a.id + '/enable', {})).status, 200);
  const reset = await admin.post('/api/admin/users/' + a.id + '/reset-password', {});
  assert.equal(reset.status, 200); assert.ok(reset.body.tempPassword);
  assert.equal((await c.post('/api/auth/login', { email: 'kim@example.com', password: GOOD })).status, 401, 'old password stops working');
  const r = await c.post('/api/auth/login', { email: 'kim@example.com', password: reset.body.tempPassword });
  assert.equal(r.status, 200); assert.equal(r.body.user.mustChangePassword, true);
  for (const p of ['/.data/accounts.json', '/server/auth.js']) assert.notEqual((await fetch(base + p)).status, 200, p);
});

test('accounts lock after repeated failures', async function () {
  const store = createStore(path.join(tmp, 'accounts.json'));
  await createAccount(store, 'lock@example.com', GOOD, 'user');
  const b = browser('198.51.100.10'); await b.session();
  for (let i = 0; i < 5; i++) assert.equal((await b.post('/api/auth/login', { email: 'lock@example.com', password: 'wrong password ' + i })).status, 401);
  const r = await b.post('/api/auth/login', { email: 'lock@example.com', password: GOOD });
  assert.equal(r.status, 429, 'locked even with the right password');
});

test('too many access requests from one network are blocked', async function () {
  const v = browser(); await v.session();
  let last;
  for (let i = 0; i < 60; i++) { last = await v.post('/api/auth/register', { name: 'Flood', email: 'flood' + i + '@example.com' }); if (last.status === 429) break; }
  assert.equal(last.status, 429);
});

test('too many failed sign-ins from one network are blocked', async function () {
  const b = browser('198.51.100.11'); await b.session();
  let last;
  for (let i = 0; i < 25; i++) { last = await b.post('/api/auth/login', { email: 'spray' + i + '@example.com', password: 'wrong password here' }); if (last.status === 429) break; }
  assert.equal(last.status, 429);
  assert.equal((await b.post('/api/auth/login', { email: 'sam@example.com', password: GOOD })).status, 429, 'blocked for every account from this IP');
});
