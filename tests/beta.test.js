'use strict';
/* Private beta (server/beta.js): unsafe configurations are refused, access is time-boxed and admin routes are closed. */
const test = require('node:test'), assert = require('node:assert'), os = require('os'), path = require('path'), fs = require('fs');
const Beta = require('../server/beta.js');
const { spawnSync } = require('node:child_process');
const HASH = 'scrypt$32768$8$1$c2FsdHNhbHRzYWx0c2FsdA==$' + Buffer.alloc(64, 1).toString('base64');
function env(extra) {
  return Object.assign({ CODELY_BETA: '1', CODELY_BETA_START: '2026-12-15T00:00:00Z', CODELY_BETA_END: '2027-01-14T00:00:00Z', CODELY_BETA_MAX_DAYS: '30', CODELY_BETA_INVITES: 'tester01=' + HASH + ';tester02=' + HASH, CODELY_DATA_DIR: path.join(os.tmpdir(), 'codely-beta-test-' + process.pid) }, extra || {});
}
function fakeRes() { const r = { headers: {}, setHeader: function (k, v) { r.headers[k] = v; } }; return r; }
function run(cfg, url, t) {
  const out = {}; const res = fakeRes();
  const handled = Beta.guard(cfg, { url: url, headers: {} }, res, { json: function (r, code, body) { out.code = code; out.body = body; }, send: function (r, code, body) { out.code = code; out.body = body; }, secure: function () { return true; } }, t);
  return { handled: handled, code: out.code, headers: res.headers };
}

test('beta is off unless CODELY_BETA=1', function () { assert.strictEqual(Beta.configure({}), null); });
test('seven and thirty UTC days are valid; longer windows and timezone offsets are refused', function () {
  const seven = Beta.configure(env({ CODELY_BETA_END: '2026-12-22T00:00:00Z', CODELY_BETA_MAX_DAYS: '7' }));
  const thirty = Beta.configure(env({ CODELY_BETA_START: '2027-03-01T00:00:00.000Z', CODELY_BETA_END: '2027-03-31T00:00:00Z' }));
  assert.strictEqual(seven.publicConfig.durationDays, 7);
  assert.strictEqual(thirty.publicConfig.durationDays, 30);
  assert.strictEqual(thirty.publicConfig.maxDays, 30);
  for (const extra of [
    { CODELY_BETA_END: '2027-01-14T00:00:00.001Z' },
    { CODELY_BETA_MAX_DAYS: '31' },
    { CODELY_BETA_START: '2026-12-15T08:00:00+08:00' },
    { CODELY_BETA_END: '2027-01-14' },
    { CODELY_BETA_END: '2027-02-30T00:00:00Z' },
    { CODELY_BETA_EXTENSIONS: 'tester01=2027-01-14T00:00:00.001Z' },
    { CODELY_BETA_EXTENSIONS: 'tester01=2027-01-13T08:00:00+08:00' }
  ]) assert.throws(function () { Beta.configure(env(extra)); }, /Beta configuration refused/);
});
test('a valid beta config forces demo AI, synthetic data and closed sign-up', function () {
  const c = Beta.configure(env());
  assert.strictEqual(c.testers.length, 2);
  assert.strictEqual(c.env.CODELY_AI_PROVIDER, 'none');
  assert.strictEqual(c.env.CODELY_DATA_ENVIRONMENT, 'synthetic');
  assert.strictEqual(c.env.CODELY_ALLOW_SIGNUP, '0');
  assert.strictEqual(c.minFreeBytes, 64 * 1024 * 1024);
  assert.strictEqual(Beta.configure(env({ CODELY_BETA_MIN_FREE_BYTES: '16777216' })).minFreeBytes, 16777216);
  for (const value of ['0', '16777215', '1073741825', 'not-a-number', '1.5'])
    assert.throws(function () { Beta.configure(env({ CODELY_BETA_MIN_FREE_BYTES: value })); }, /CODELY_BETA_MIN_FREE_BYTES/);
});
test('hosted beta refuses temporary storage and requires explicit durable-store approval', function () {
  assert.throws(function () { Beta.configure(env({ RENDER: 'true' })); }, /approved durable data directory/);
  const persistent = path.resolve(os.tmpdir(), '..', 'codely-beta-approved-test');
  assert.throws(function () { Beta.configure(env({ RENDER: 'true', CODELY_DATA_DIR: persistent })); }, /approved durable data directory/);
  assert.strictEqual(Beta.configure(env({ RENDER: 'true', CODELY_DATA_DIR: persistent, CODELY_BETA_DURABLE_STORE_APPROVED: '1' })).dataDir, persistent);
});
test('newer beta store marker is rejected before seed changes records', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-format-'));
  const marker = path.join(dir, '.codely-environment.json');
  const account = path.join(dir, 'accounts.json');
  try {
    fs.writeFileSync(marker, JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'codely-private-beta', betaStoreVersion: 3 }));
    fs.writeFileSync(account, '{"preserve":true}');
    assert.throws(function () { Beta.seed(Beta.configure(env({ CODELY_DATA_DIR: dir }))); }, /compatible runtime/);
    assert.strictEqual(fs.readFileSync(account, 'utf8'), '{"preserve":true}');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
test('damaged beta session store blocks startup before account writes', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-session-damage-'));
  try {
    const config = Beta.configure(env({ CODELY_DATA_DIR: dir }));
    Beta.seed(config);
    const accounts = path.join(dir, 'accounts.json');
    const before = fs.readFileSync(accounts, 'utf8');
    fs.writeFileSync(path.join(dir, 'beta-sessions.json'), '{not-json');
    assert.throws(function () { Beta.seed(config); });
    assert.strictEqual(fs.readFileSync(accounts, 'utf8'), before);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
test('pinned beta launch gate refuses an incompatible store without writing', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-launch-gate-'));
  const marker = path.join(dir, '.codely-environment.json');
  try {
    const original = JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'codely-private-beta', betaStoreVersion: 3 });
    fs.writeFileSync(marker, original);
    const safe = {};
    Object.keys(process.env).forEach(function (key) { if (!/^(CODELY_|RENDER$|PG|DATABASE_URL|POSTGRES_URL|SUPABASE_|STRIPE_|OPENAI_|ANTHROPIC_|GEMINI_|DEEPSEEK_|OLLAMA_)/.test(key)) safe[key] = process.env[key]; });
    const result = spawnSync(process.execPath, ['tools/beta-start-gate.js'], { cwd: path.join(__dirname, '..'),
      env: Object.assign(safe, env({ CODELY_DATA_DIR: dir })), encoding: 'utf8' });
    assert.strictEqual(result.status, 1);
    assert.match(result.stderr, /Incompatible beta data store/);
    assert.strictEqual(fs.readFileSync(marker, 'utf8'), original);
    assert.strictEqual(fs.existsSync(path.join(dir, 'accounts.json')), false);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
test('unsafe settings are refused', function () {
  [{ GEMINI_API_KEY: 'x' }, { ANTHROPIC_API_KEY: 'x' }, { DATABASE_URL: 'postgres://x' }, { STRIPE_SECRET_KEY: 'x' }, { CODELY_AI_PROVIDER: 'gemini' }, { CODELY_DATA_ENVIRONMENT: 'founder' }, { CODELY_ALLOW_SIGNUP: '1' }, { CODELY_DATA_DIR: '/tmp/founder-data' }, { CODELY_BETA_END: '2027-01-15T02:00:00Z' }, { CODELY_BETA_MAX_DAYS: '0' }, { CODELY_BETA_MAX_DAYS: '91' }, { CODELY_BETA_INVITES: '' }, { CODELY_BETA_INVITES: 'admin=' + HASH }, { CODELY_BETA_INVITES: 'tester01=plaintext-code' }, { CODELY_BETA_FEEDBACK_URL: 'http://forms.example' }]
    .forEach(function (extra) { assert.throws(function () { Beta.configure(env(extra)); }, /Beta configuration refused/, JSON.stringify(extra)); });
  assert.throws(function () { Beta.configure(env({ CODELY_DATA_DIR: path.join(__dirname, '..', 'codely-beta') }), { appRoot: path.join(__dirname, '..') }); }, /outside the application/);
});
test('seeded testers are synthetic members that expire with the beta', function () {
  const c = Beta.configure(env());
  Beta.seed(c);
  const doc = JSON.parse(fs.readFileSync(path.join(c.dataDir, 'accounts.json'), 'utf8'));
  assert.deepStrictEqual(doc.users.map(function (u) { return u.email; }), ['tester01@beta.codely', 'tester02@beta.codely']);
  doc.users.forEach(function (u) { assert.strictEqual(u.role, 'user'); assert.strictEqual(u.accessExpiresAt, '2027-01-14T00:00:00.000Z'); assert.strictEqual(u.paymentConfirmed, false); });
  assert.strictEqual(JSON.parse(fs.readFileSync(path.join(c.dataDir, '.codely-environment.json'), 'utf8')).environment, 'synthetic');
  fs.rmSync(c.dataDir, { recursive: true, force: true });
});
test('admin, sign-up, public previews and internal files are closed; time window is enforced', function () {
  const c = Beta.configure(env()), open = Date.parse('2026-12-16T00:00:00Z');
  ['/api/admin/users', '/api/auth/admin/login', '/api/auth/register', '/client-preview/x', '/api/client-preview/x', '/CODELY_SECURITY_REVIEW.md', '/tools/create-admin.js', '/qa/agent03/x.cjs', '/factory/batches/a.json', '/render.yaml', '/%74ools/create-admin.js'].forEach(function (u) {
    const r = run(c, u, open); assert.ok(r.handled && r.code === 404, u + ' ' + r.code);
  });
  ['/', '/app.js', '/api/auth/login', '/api/ai/status'].forEach(function (u) { assert.strictEqual(run(c, u, open).handled, false, u); });
  assert.strictEqual(run(c, '/', Date.parse('2027-01-14T00:00:01Z')).code, 410);
  assert.strictEqual(run(c, '/api/auth/login', Date.parse('2027-01-14T00:00:01Z')).code, 410);
  assert.strictEqual(run(c, '/', Date.parse('2026-12-14T00:00:00Z')).code, 403);
  assert.match(run(c, '/', open).headers['X-Robots-Tag'], /noindex/);
});

test('duration limit is configurable and individual extensions are enforced without resetting records', function () {
  const dir = path.join(os.tmpdir(), 'codely-beta-preserve-' + process.pid);
  fs.rmSync(dir, { recursive: true, force: true });
  const c = Beta.configure(env({ CODELY_DATA_DIR: dir, CODELY_BETA_END: '2026-12-29T00:00:00Z', CODELY_BETA_EXTENSIONS: 'tester01=2027-01-14T00:00:00Z' }));
  assert.strictEqual(c.maxDays, 30); assert.strictEqual(c.gateEnd, Date.parse('2027-01-14T00:00:00Z'));
  Beta.seed(c, Date.parse('2026-12-15T00:00:00Z'));
  const file = path.join(dir, 'accounts.json'), doc = JSON.parse(fs.readFileSync(file, 'utf8')), first = doc.users[0];
  first.name = 'Preserved tester'; first.hash = HASH.replace('AQEBAQ', 'AgICAg'); first.profileNote = 'keep'; first.sessionVersion = 7;
  fs.writeFileSync(file, JSON.stringify(doc, null, 2));
  Beta.seed(c, Date.parse('2026-12-20T00:00:00Z'));
  const next = JSON.parse(fs.readFileSync(file, 'utf8')).users;
  assert.strictEqual(next[0].id, first.id); assert.strictEqual(next[0].name, 'Preserved tester'); assert.strictEqual(next[0].hash, first.hash); assert.strictEqual(next[0].profileNote, 'keep'); assert.strictEqual(next[0].sessionVersion, 7);
  assert.strictEqual(next[0].accessExpiresAt, '2027-01-14T00:00:00.000Z'); assert.strictEqual(next[1].accessExpiresAt, '2026-12-29T00:00:00.000Z');
  assert.strictEqual(run(c, '/', Date.parse('2027-01-01T00:00:00Z')).handled, false);
  assert.strictEqual(run(c, '/', Date.parse('2027-01-14T00:00:01Z')).code, 410);
  fs.rmSync(dir, { recursive: true, force: true });
});

test('withdrawn invitations revoke access without deleting tester records', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-withdraw-'));
  try {
    Beta.seed(Beta.configure(env({ CODELY_DATA_DIR: dir })));
    const file = path.join(dir, 'accounts.json');
    const before = JSON.parse(fs.readFileSync(file, 'utf8')).users;
    Beta.seed(Beta.configure(env({ CODELY_DATA_DIR: dir, CODELY_BETA_INVITES: 'tester01=' + HASH })));
    const after = JSON.parse(fs.readFileSync(file, 'utf8')).users;
    assert.strictEqual(after.length, 2);
    assert.strictEqual(after[1].id, before[1].id);
    assert.strictEqual(after[1].hash, before[1].hash);
    assert.strictEqual(after[1].disabled, true);
    assert.strictEqual(after[1].betaInviteRevoked, true);
    assert.strictEqual(after[1].status, 'revoked');
    assert.strictEqual(after[1].sessionVersion, before[1].sessionVersion + 1, 'withdrawal invalidates prior sessions');
    Beta.seed(Beta.configure(env({ CODELY_DATA_DIR: dir, CODELY_BETA_INVITES: 'tester01=' + HASH })));
    assert.strictEqual(JSON.parse(fs.readFileSync(file, 'utf8')).users[1].sessionVersion, after[1].sessionVersion, 'repeat startup does not keep incrementing the version');
    Beta.seed(Beta.configure(env({ CODELY_DATA_DIR: dir })));
    const readded = JSON.parse(fs.readFileSync(file, 'utf8')).users[1];
    assert.strictEqual(readded.id, before[1].id);
    assert.strictEqual(readded.sessionVersion, after[1].sessionVersion, 'old sessions stay revoked after a later reinvitation');
    assert.strictEqual(readded.disabled, false);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('unmarked or non-beta data stores are rejected without changing their records', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-foreign-'));
  const file = path.join(dir, 'accounts.json');
  const original = JSON.stringify({ version: 1, users: [{ id: 'preserve', email: 'founder@example.test', role: 'admin' }] });
  try {
    fs.writeFileSync(file, original);
    const c = Beta.configure(env({ CODELY_DATA_DIR: dir }));
    assert.throws(function () { Beta.seed(c); }, /verified beta marker/);
    assert.strictEqual(fs.readFileSync(file, 'utf8'), original);
    fs.writeFileSync(path.join(dir, '.codely-environment.json'), JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'codely-private-beta', betaStoreVersion: 2 }));
    assert.throws(function () { Beta.seed(c); }, /non-beta records/);
    assert.strictEqual(fs.readFileSync(file, 'utf8'), original);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('global cutoff blocks even existing session cookies and pending invites', function () {
  const c = Beta.configure(env());
  const t = Date.parse('2027-01-14T00:00:00Z');
  assert.strictEqual(run(c, '/api/auth/session', t).code, 410);
  assert.strictEqual(run(c, '/api/auth/login', t).code, 410);
  assert.strictEqual(run(c, '/app.js', t).code, 410);
});
