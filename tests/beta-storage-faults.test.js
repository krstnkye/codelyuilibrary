'use strict';
/* Synthetic beta stores only. Verify invalid accounts and session I/O faults fail closed. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Beta = require('../server/beta.js');
const { hashPassword, createStore } = require('../server/auth.js');

test('beta seeding preserves unsupported account envelopes byte for byte', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-invalid-'));
  try {
    const marker = path.join(dir, '.codely-environment.json');
    fs.writeFileSync(marker, JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'codely-private-beta', betaStoreVersion: 2 }));
    const accounts = path.join(dir, 'accounts.json');
    const config = { dataDir: dir, testers: [{ id: 'tester01', hash: 'synthetic-hash', end: Date.now() + 86400000 }] };
    for (const original of [
      '{"version":2,"users":[],"retained":"future data"}',
      '{"version":1,"accounts":[{"id":"existing"}]}',
      '{"version":1,"users":[null]}',
      '{"version":1,"users":{}}'
    ]) {
      fs.writeFileSync(accounts, original);
      const beforeMarker = fs.readFileSync(marker);
      assert.throws(function () { Beta.seed(config); }, /unsupported format/);
      assert.throws(function () { createStore(accounts); }, /unsupported format/);
      assert.equal(fs.readFileSync(accounts, 'utf8'), original);
      assert.deepEqual(fs.readFileSync(marker), beforeMarker);
    }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('beta session write failure returns 503 without revoking or dropping a committed session', async function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-session-fault-'));
  const password = 'synthetic-beta-code-1234';
  const hash = await hashPassword(password);
  const previous = {};
  const settings = {
    CODELY_BETA: '1', CODELY_BETA_START: new Date(Date.now() - 86400000).toISOString(),
    CODELY_BETA_END: new Date(Date.now() + 6 * 86400000).toISOString(), CODELY_BETA_MAX_DAYS: '30',
    CODELY_BETA_INVITES: 'tester01=' + hash, CODELY_DATA_DIR: dir, CODELY_DATA_ENVIRONMENT: 'synthetic',
    CODELY_AI_PROVIDER: 'none', CODELY_ALLOW_SIGNUP: '0', CODELY_COOKIE_SECURE: '0'
  };
  Object.keys(process.env).forEach(function (key) {
    if (/^(CODELY_FOUNDER_DATA_DIR|DATABASE_URL|POSTGRES_URL|SUPABASE_.*|STRIPE_.*|GEMINI_API_KEY|ANTHROPIC_API_KEY|OPENAI_API_KEY|DEEPSEEK_API_KEY|OLLAMA_HOST)$/.test(key)) {
      previous[key] = process.env[key]; delete process.env[key];
    }
  });
  Object.keys(settings).forEach(function (key) { previous[key] = process.env[key]; process.env[key] = settings[key]; });
  let server;
  const rename = fs.renameSync;
  const writeFile = fs.writeFileSync;
  try {
    ({ server } = require('../serve.js'));
    await new Promise(function (resolve) { server.listen(0, '127.0.0.1', resolve); });
    const base = 'http://127.0.0.1:' + server.address().port;
    const initial = await fetch(base + '/api/auth/session');
    const initialData = await initial.json();
    const initialCookie = initial.headers.getSetCookie().map(function (c) { return c.split(';')[0]; });
    const signedIn = await fetch(base + '/api/auth/login', { method: 'POST', headers: {
      origin: base, cookie: initialCookie.join('; '), 'content-type': 'application/json', 'x-csrf-token': initialData.csrfToken
    }, body: JSON.stringify({ email: 'tester01@beta.codely', password: password }) });
    assert.equal(signedIn.status, 200);
    const signedInData = await signedIn.json();
    const jar = new Map();
    initialCookie.concat(signedIn.headers.getSetCookie().map(function (c) { return c.split(';')[0]; })).forEach(function (item) {
      const index = item.indexOf('='); jar.set(item.slice(0, index), item.slice(index + 1));
    });
    const cookies = Array.from(jar, function (entry) { return entry[0] + '=' + entry[1]; }).join('; ');
    const sessionFile = path.join(dir, 'beta-sessions.json');
    const committed = fs.readFileSync(sessionFile);
    fs.renameSync = function (from, to) {
      if (String(to) === sessionFile) throw new Error('synthetic rename failure');
      return rename.apply(this, arguments);
    };
    const unhealthy = await fetch(base + '/healthz');
    assert.equal(unhealthy.status, 503);
    assert.equal((await unhealthy.json()).ok, false);
    const denied = await fetch(base + '/api/projects', { headers: { cookie: cookies } });
    assert.equal(denied.status, 503);
    assert.match((await denied.json()).error, /session storage/i);
    const lookup = await fetch(base + '/api/auth/session', { headers: { cookie: cookies } });
    assert.equal(lookup.status, 503);
    const anotherLogin = await fetch(base + '/api/auth/login', { method: 'POST', headers: {
      origin: base, cookie: initialCookie.join('; '), 'content-type': 'application/json', 'x-csrf-token': initialData.csrfToken
    }, body: JSON.stringify({ email: 'tester01@beta.codely', password: password }) });
    assert.equal(anotherLogin.status, 503);
    const logout = await fetch(base + '/api/auth/logout', { method: 'POST', headers: {
      origin: base, cookie: cookies, 'content-type': 'application/json', 'x-csrf-token': signedInData.csrfToken
    }, body: '{}' });
    assert.equal(logout.status, 503);
    assert.equal(server.listening, true);
    assert.deepEqual(fs.readFileSync(sessionFile), committed);
    assert.equal(fs.existsSync(sessionFile + '.' + process.pid + '.tmp'), false);
    fs.renameSync = rename;
    assert.equal((await fetch(base + '/healthz')).status, 200);
    const recovered = await fetch(base + '/api/projects', { headers: { cookie: cookies } });
    assert.equal(recovered.status, 200, 'the committed session remains usable after storage recovery');
    const beforeCreateFault = fs.readFileSync(sessionFile);
    fs.writeFileSync = function (target) {
      if (String(target) === sessionFile + '.' + process.pid + '.tmp') throw new Error('synthetic temporary-file failure');
      return writeFile.apply(this, arguments);
    };
    assert.equal((await fetch(base + '/healthz')).status, 503);
    const unavailable = await fetch(base + '/api/projects', { headers: { cookie: cookies } });
    assert.equal(unavailable.status, 503);
    assert.deepEqual(fs.readFileSync(sessionFile), beforeCreateFault);
    fs.writeFileSync = writeFile;
    assert.equal((await fetch(base + '/api/projects', { headers: { cookie: cookies } })).status, 200);
  } finally {
    fs.renameSync = rename;
    fs.writeFileSync = writeFile;
    if (server && server.listening) await new Promise(function (resolve) { server.close(resolve); });
    Object.keys(previous).forEach(function (key) { if (previous[key] === undefined) delete process.env[key]; else process.env[key] = previous[key]; });
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
