'use strict';
/* Private beta (server/beta.js): unsafe configurations are refused, access is time-boxed and admin routes are closed. */
const test = require('node:test'), assert = require('node:assert'), os = require('os'), path = require('path'), fs = require('fs');
const Beta = require('../server/beta.js');
const HASH = 'scrypt$32768$8$1$c2FsdHNhbHRzYWx0c2FsdA==$' + Buffer.alloc(64, 1).toString('base64');
function env(extra) {
  return Object.assign({ CODELY_BETA: '1', CODELY_BETA_START: '2026-12-15T00:00:00Z', CODELY_BETA_END: '2026-12-22T00:00:00Z', CODELY_BETA_INVITES: 'tester01=' + HASH + ';tester02=' + HASH, CODELY_DATA_DIR: path.join(os.tmpdir(), 'codely-beta-test-' + process.pid) }, extra || {});
}
function fakeRes() { const r = { headers: {}, setHeader: function (k, v) { r.headers[k] = v; } }; return r; }
function run(cfg, url, t) {
  const out = {}; const res = fakeRes();
  const handled = Beta.guard(cfg, { url: url, headers: {} }, res, { json: function (r, code, body) { out.code = code; out.body = body; }, send: function (r, code, body) { out.code = code; out.body = body; }, secure: function () { return true; } }, t);
  return { handled: handled, code: out.code, headers: res.headers };
}

test('beta is off unless CODELY_BETA=1', function () { assert.strictEqual(Beta.configure({}), null); });
test('a valid beta config forces demo AI, synthetic data and closed sign-up', function () {
  const c = Beta.configure(env());
  assert.strictEqual(c.testers.length, 2);
  assert.strictEqual(c.env.CODELY_AI_PROVIDER, 'none');
  assert.strictEqual(c.env.CODELY_DATA_ENVIRONMENT, 'synthetic');
  assert.strictEqual(c.env.CODELY_ALLOW_SIGNUP, '0');
});
test('unsafe settings are refused', function () {
  [{ GEMINI_API_KEY: 'x' }, { ANTHROPIC_API_KEY: 'x' }, { DATABASE_URL: 'postgres://x' }, { STRIPE_SECRET_KEY: 'x' }, { CODELY_AI_PROVIDER: 'gemini' }, { CODELY_DATA_ENVIRONMENT: 'founder' }, { CODELY_ALLOW_SIGNUP: '1' }, { CODELY_DATA_DIR: '/tmp/founder-data' }, { CODELY_BETA_END: '2026-12-23T00:00:00Z' }, { CODELY_BETA_INVITES: '' }, { CODELY_BETA_INVITES: 'admin=' + HASH }, { CODELY_BETA_INVITES: 'tester01=plaintext-code' }, { CODELY_BETA_FEEDBACK_URL: 'http://forms.example' }]
    .forEach(function (extra) { assert.throws(function () { Beta.configure(env(extra)); }, /Beta configuration refused/, JSON.stringify(extra)); });
  assert.throws(function () { Beta.configure(env({ CODELY_DATA_DIR: path.join(__dirname, '..', 'codely-beta') }), { appRoot: path.join(__dirname, '..') }); }, /outside the application/);
});
test('seeded testers are synthetic members that expire with the beta', function () {
  const c = Beta.configure(env());
  Beta.seed(c);
  const doc = JSON.parse(fs.readFileSync(path.join(c.dataDir, 'accounts.json'), 'utf8'));
  assert.deepStrictEqual(doc.users.map(function (u) { return u.email; }), ['tester01@beta.codely', 'tester02@beta.codely']);
  doc.users.forEach(function (u) { assert.strictEqual(u.role, 'user'); assert.strictEqual(u.accessExpiresAt, '2026-12-22T00:00:00.000Z'); assert.strictEqual(u.paymentConfirmed, false); });
  assert.strictEqual(JSON.parse(fs.readFileSync(path.join(c.dataDir, '.codely-environment.json'), 'utf8')).environment, 'synthetic');
  fs.rmSync(c.dataDir, { recursive: true, force: true });
});
test('admin, sign-up, public previews and internal files are closed; time window is enforced', function () {
  const c = Beta.configure(env()), open = Date.parse('2026-12-16T00:00:00Z');
  ['/api/admin/users', '/api/auth/admin/login', '/api/auth/register', '/client-preview/x', '/api/client-preview/x', '/CODELY_SECURITY_REVIEW.md', '/tools/create-admin.js', '/qa/agent03/x.cjs', '/factory/batches/a.json', '/render.yaml', '/%74ools/create-admin.js'].forEach(function (u) {
    const r = run(c, u, open); assert.ok(r.handled && r.code === 404, u + ' ' + r.code);
  });
  ['/', '/app.js', '/api/auth/login', '/api/ai/status'].forEach(function (u) { assert.strictEqual(run(c, u, open).handled, false, u); });
  assert.strictEqual(run(c, '/', Date.parse('2026-12-22T00:00:01Z')).code, 410);
  assert.strictEqual(run(c, '/api/auth/login', Date.parse('2026-12-22T00:00:01Z')).code, 410);
  assert.strictEqual(run(c, '/', Date.parse('2026-12-14T00:00:00Z')).code, 403);
  assert.match(run(c, '/', open).headers['X-Robots-Tag'], /noindex/);
});
