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
    const projectFile = path.join(dir, 'projects.json');
    const workspaceFile = path.join(dir, 'client-workspaces.json');
    fs.writeFileSync(projectFile, '{"version":1,"projects":[{"id":"preserved-project"}]}');
    fs.writeFileSync(workspaceFile, '{"version":1,"workspaces":[{"id":"preserved-workspace"}]}');
    const projectBytes = fs.readFileSync(projectFile);
    const workspaceBytes = fs.readFileSync(workspaceFile);
    const config = { dataDir: dir, testers: [{ id: 'tester01', hash: 'synthetic-hash', end: Date.now() + 86400000 }] };
    for (const original of [
      '{"version":2,"users":[],"retained":"future data"}',
      '{"version":1,"accounts":[{"id":"existing","avatar":"synthetic-profile-photo"}]}',
      '{"version":1,"users":[null]}',
      '{"version":1,"users":{}}',
      '{"version":1,"users":['
    ]) {
      fs.writeFileSync(accounts, original);
      const beforeMarker = fs.readFileSync(marker);
      assert.throws(function () { Beta.seed(config); });
      assert.throws(function () { createStore(accounts); });
      assert.equal(fs.readFileSync(accounts, 'utf8'), original);
      assert.deepEqual(fs.readFileSync(marker), beforeMarker);
      assert.deepEqual(fs.readFileSync(projectFile), projectBytes);
      assert.deepEqual(fs.readFileSync(workspaceFile), workspaceBytes);
    }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('failed account writes preserve committed profile, revocation state and bytes', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-account-fault-'));
  const file = path.join(dir, 'accounts.json');
  const rename = fs.renameSync, writeFile = fs.writeFileSync;
  try {
    fs.writeFileSync(file, JSON.stringify({ version: 1, users: [], metadata: { syntheticRevision: 1 } }));
    const store = createStore(file);
    const account = store.add({ id: 'synthetic-tester', email: 'tester01@beta.codely', name: 'Tester',
      role: 'user', status: 'active', avatar: 'synthetic-profile-photo', betaInvite: true,
      betaInviteRevoked: false, disabled: false, sessionVersion: 1 });
    const committed = fs.readFileSync(file);
    fs.renameSync = function (from, to) {
      if (String(to) === file) { const error = new Error('synthetic disk full'); error.code = 'ENOSPC'; throw error; }
      return rename.apply(this, arguments);
    };
    assert.throws(function () { store.update(account.id, { disabled: true, betaInviteRevoked: true, sessionVersion: 2 }); }, /disk full/);
    assert.equal(store.byId(account.id).disabled, false);
    assert.equal(store.byId(account.id).sessionVersion, 1);
    assert.equal(store.byId(account.id).avatar, 'synthetic-profile-photo');
    assert.deepEqual(fs.readFileSync(file), committed);
    assert.equal(fs.readdirSync(dir).some(function (name) { return name.endsWith('.tmp'); }), false);
    fs.renameSync = rename;
    fs.writeFileSync = function (target) {
      if (String(target).startsWith(file + '.') && String(target).endsWith('.tmp')) {
        const error = new Error('synthetic read-only storage'); error.code = 'EACCES'; throw error;
      }
      return writeFile.apply(this, arguments);
    };
    assert.throws(function () { store.add({ id: 'uncommitted', email: 'tester02@beta.codely' }); }, /read-only storage/);
    assert.equal(store.byId('uncommitted'), null);
    assert.deepEqual(fs.readFileSync(file), committed);
    fs.writeFileSync = writeFile;
    assert.equal(createStore(file).byId(account.id).disabled, false, 'restart sees only committed state');
    store.update(account.id, { disabled: true, betaInviteRevoked: true, sessionVersion: 2 });
    const recovered = createStore(file).byId(account.id);
    assert.equal(recovered.disabled, true);
    assert.equal(recovered.betaInviteRevoked, true);
    assert.equal(recovered.sessionVersion, 2);
    assert.equal(recovered.avatar, 'synthetic-profile-photo');
    assert.deepEqual(JSON.parse(fs.readFileSync(file, 'utf8')).metadata, { syntheticRevision: 1 });
  } finally {
    fs.renameSync = rename; fs.writeFileSync = writeFile;
    fs.rmSync(dir, { recursive: true, force: true });
  }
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
  let server, auth;
  const rename = fs.renameSync;
  const writeFile = fs.writeFileSync;
  const statfs = fs.statfsSync;
  try {
    ({ server, auth } = require('../serve.js'));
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
    assert.equal(anotherLogin.headers.getSetCookie().some(function (item) { return /codely_sid=/.test(item); }), false,
      'failed sign-in must not issue a session cookie');
    const logout = await fetch(base + '/api/auth/logout', { method: 'POST', headers: {
      origin: base, cookie: cookies, 'content-type': 'application/json', 'x-csrf-token': signedInData.csrfToken
    }, body: '{}' });
    assert.equal(logout.status, 503);
    assert.equal(server.listening, true);
    assert.deepEqual(fs.readFileSync(sessionFile), committed);
    assert.equal(fs.existsSync(sessionFile + '.' + process.pid + '.tmp'), false);
    fs.renameSync = rename;
    assert.equal((await fetch(base + '/healthz')).status, 200);
    assert.equal((await fetch(base + '/api/projects', { headers: { cookie: initialCookie.join('; ') } })).status, 401,
      'failed sign-in cannot leave an uncommitted session');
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
    const accountsFile = path.join(dir, 'accounts.json');
    const accountBytes = fs.readFileSync(accountsFile);
    fs.renameSync = function (from, to) {
      if (String(to) === accountsFile) throw new Error('synthetic account rename failure');
      return rename.apply(this, arguments);
    };
    const accountFault = await fetch(base + '/api/auth/login', { method: 'POST', headers: {
      origin: base, cookie: initialCookie.join('; '), 'content-type': 'application/json', 'x-csrf-token': initialData.csrfToken
    }, body: JSON.stringify({ email: 'tester01@beta.codely', password: password }) });
    assert.equal(accountFault.status, 503);
    assert.match((await accountFault.json()).error, /account storage/i);
    assert.deepEqual(fs.readFileSync(accountsFile), accountBytes);
    fs.renameSync = rename;
    const missingFile = accountsFile + '.held';
    fs.renameSync(accountsFile, missingFile);
    try {
      const missing = await fetch(base + '/api/projects', { headers: { cookie: cookies } });
      assert.equal(missing.status, 503);
      assert.equal(fs.existsSync(accountsFile), false, 'an unavailable account file is not reseeded');
      assert.equal((await fetch(base + '/healthz')).status, 503);
      assert.equal(server.listening, true);
    } finally { fs.renameSync(missingFile, accountsFile); }
    assert.deepEqual(fs.readFileSync(accountsFile), accountBytes);
    assert.equal((await fetch(base + '/api/projects', { headers: { cookie: cookies } })).status, 200);
    fs.statfsSync = function (target) {
      const result = statfs.apply(this, arguments);
      return String(target) === dir ? Object.assign({}, result, { bavail: 1, bsize: 4096 }) : result;
    };
    assert.equal((await fetch(base + '/healthz')).status, 503, 'low disk space fails readiness');
    fs.statfsSync = statfs;
    assert.equal((await fetch(base + '/healthz')).status, 200);
    for (const item of [
      { name: 'projects.json', contents: '{"version":1,"projects":[]}' },
      { name: 'client-workspaces.json', contents: '{"version":1,"workspaces":[]}' }
    ]) {
      const file = path.join(dir, item.name);
      fs.writeFileSync(file, item.contents);
      assert.equal((await fetch(base + '/healthz')).status, 200);
      fs.renameSync(file, file + '.held');
      try {
        assert.equal((await fetch(base + '/healthz')).status, 503, item.name + ' disappearance fails readiness');
        assert.equal(fs.existsSync(file), false);
      } finally { fs.renameSync(file + '.held', file); }
      assert.equal(fs.readFileSync(file, 'utf8'), item.contents);
      assert.equal((await fetch(base + '/healthz')).status, 200);
    }
    auth.store.update(signedInData.user.id, { disabled: true, betaInviteRevoked: true, sessionVersion: 2 });
    const committedAfterRevocation = fs.readFileSync(sessionFile);
    fs.renameSync = function (from, to) {
      if (String(to) === sessionFile) throw new Error('synthetic revocation session failure');
      return rename.apply(this, arguments);
    };
    const revokedFault = await fetch(base + '/api/projects', { headers: { cookie: cookies } });
    assert.equal(revokedFault.status, 503, 'revoked-session cleanup failure is controlled');
    assert.deepEqual(fs.readFileSync(sessionFile), committedAfterRevocation);
    fs.renameSync = rename;
    assert.equal((await fetch(base + '/api/projects', { headers: { cookie: cookies } })).status, 401,
      'recovery still refuses the revoked account');
    assert.equal(createStore(accountsFile).byId(signedInData.user.id).disabled, true);
  } finally {
    fs.renameSync = rename;
    fs.writeFileSync = writeFile;
    fs.statfsSync = statfs;
    if (server && server.listening) await new Promise(function (resolve) { server.close(resolve); });
    Object.keys(previous).forEach(function (key) { if (previous[key] === undefined) delete process.env[key]; else process.env[key] = previous[key]; });
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
