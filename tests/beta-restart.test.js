'use strict';
/* Real subprocess restarts against one disposable synthetic beta directory. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { hashPassword } = require('../server/auth.js');
const { backupBeta, verifyBeta, restoreBeta } = require('../tools/beta-recovery.js');

const DAY = 86400000;
const root = path.join(__dirname, '..');
function iso(value) { return new Date(value).toISOString().replace(/\.\d{3}Z$/, 'Z'); }
function cleanEnv() {
  const env = {};
  Object.keys(process.env).forEach(function (key) {
    if (!/^(CODELY_|PG|DATABASE_URL|POSTGRES_URL|SUPABASE_|STRIPE_|OPENAI_|ANTHROPIC_|GEMINI_|DEEPSEEK_|OLLAMA_)/.test(key)) env[key] = process.env[key];
  });
  return env;
}
async function start(env, options) {
  const failedWorkspaceWrite = options && options.failWorkspaceRename
    ? "const fs=require('fs');const rename=fs.renameSync;fs.renameSync=function(from,to){if(String(to).endsWith('client-workspaces.json'))throw new Error('synthetic workspace rename failure');return rename(from,to)};"
    : '';
  const code = failedWorkspaceWrite + "const {server}=require('./serve.js');server.listen(0,'127.0.0.1',()=>console.log('BETA_TEST_PORT='+server.address().port))";
  const child = spawn(process.execPath, ['-e', code], { cwd: root, env: env, stdio: ['ignore', 'pipe', 'pipe'] });
  let output = '';
  const port = await new Promise(function (resolve, reject) {
    const timeout = setTimeout(function () { reject(new Error('Disposable beta startup timed out: ' + output.slice(-300))); }, 15000);
    function fail(error) { clearTimeout(timeout); reject(error); }
    child.once('error', fail);
    child.once('exit', function (status) { fail(new Error('Disposable beta exited before listening (' + status + '): ' + output.slice(-300))); });
    child.stdout.on('data', function (bytes) {
      output += bytes.toString();
      const match = /BETA_TEST_PORT=(\d+)/.exec(output);
      if (match) { clearTimeout(timeout); resolve(Number(match[1])); }
    });
    child.stderr.on('data', function (bytes) { output += bytes.toString(); });
  });
  return { child: child, base: 'http://127.0.0.1:' + port };
}
async function stop(instance) {
  if (!instance || instance.child.exitCode !== null) return;
  await new Promise(function (resolve) { instance.child.once('exit', resolve); instance.child.kill(); });
}
async function login(base, email, password) {
  const session = await fetch(base + '/api/auth/session');
  assert.equal(session.status, 200);
  const csrf = await session.json();
  const initialCookie = session.headers.getSetCookie().map(function (item) { return item.split(';')[0]; }).join('; ');
  const response = await fetch(base + '/api/auth/login', { method: 'POST', headers: {
    origin: base, cookie: initialCookie, 'content-type': 'application/json', 'x-csrf-token': csrf.csrfToken
  }, body: JSON.stringify({ email: email, password: password }) });
  if (response.status !== 200) return { status: response.status };
  const result = await response.json();
  return { status: 200, user: result.user, csrf: result.csrfToken,
    cookie: response.headers.getSetCookie().map(function (item) { return item.split(';')[0]; }).join('; ') };
}

test('beta restart retains accounts, profiles, projects and workspaces; failures and withdrawal fail closed', async function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-restart-'));
  const recoveryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-recovery-'));
  const password = 'synthetic-beta-code-1234';
  const hash = await hashPassword(password);
  const startAt = Date.now() - DAY;
  const env = Object.assign(cleanEnv(), {
    CODELY_BETA: '1', CODELY_BETA_START: iso(startAt), CODELY_BETA_END: iso(startAt + 7 * DAY),
    CODELY_BETA_MAX_DAYS: '30', CODELY_BETA_INVITES: 'tester01=' + hash + ';tester02=' + hash,
    CODELY_DATA_DIR: dir, CODELY_DATA_ENVIRONMENT: 'synthetic', CODELY_AI_PROVIDER: 'none',
    CODELY_ALLOW_SIGNUP: '0', CODELY_COOKIE_SECURE: '0'
  });
  let instance;
  try {
    instance = await start(env);
    const first = await login(instance.base, 'tester01@beta.codely', password);
    assert.equal(first.status, 200);
    assert.equal(first.user.role, 'user');
    const made = await fetch(instance.base + '/api/projects', { method: 'POST', headers: {
      origin: instance.base, cookie: first.cookie, 'content-type': 'application/json', 'x-csrf-token': first.csrf
    }, body: JSON.stringify({ project: { name: 'Synthetic restart drill', pages: [{ id: 'home', name: 'Home', slug: '/', blocks: [] }] } }) });
    assert.equal(made.status, 201);
    const project = (await made.json()).project;
    const workspaceMade = await fetch(instance.base + '/api/client-workspaces', { method: 'POST', headers: {
      origin: instance.base, cookie: first.cookie, 'content-type': 'application/json', 'x-csrf-token': first.csrf
    }, body: JSON.stringify({ workspace: { name: 'Synthetic client', organizationName: 'Synthetic organization', brandProfiles: [], briefs: [], projectRefs: [], approvedAssets: [] } }) });
    assert.equal(workspaceMade.status, 201);
    const workspace = (await workspaceMade.json()).workspace;
    const avatar = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/uLcAAAAASUVORK5CYII=';
    const profile = await fetch(instance.base + '/api/auth/profile', { method: 'POST', headers: {
      origin: instance.base, cookie: first.cookie, 'content-type': 'application/json', 'x-csrf-token': first.csrf
    }, body: JSON.stringify({ avatar: avatar }) });
    assert.equal(profile.status, 200);
    assert.equal((await profile.json()).user.avatar, avatar);
    const before = JSON.parse(fs.readFileSync(path.join(dir, 'accounts.json'), 'utf8')).users[0];
    await stop(instance);
    const archive = path.join(recoveryRoot, 'backup');
    const restoredDir = path.join(recoveryRoot, 'codely-beta-restored');
    const archived = backupBeta(dir, archive);
    assert.ok(archived.files >= 3);
    assert.deepEqual(verifyBeta(archive), archived);
    assert.deepEqual(restoreBeta(archive, restoredDir), archived);
    const restored = await start(Object.assign({}, env, { CODELY_DATA_DIR: restoredDir }));
    try {
      const restoredSession = await fetch(restored.base + '/api/projects/' + project.id, { headers: { cookie: first.cookie } });
      assert.equal(restoredSession.status, 200, 'verified backup restores the same session and project');
      assert.equal((await restoredSession.json()).project.id, project.id);
      const restoredWorkspace = await fetch(restored.base + '/api/client-workspaces/' + workspace.id, { headers: { cookie: first.cookie } });
      assert.equal(restoredWorkspace.status, 200, 'verified backup restores the client workspace');
      assert.equal((await restoredWorkspace.json()).workspace.revision, workspace.revision);
      const restoredProfile = await fetch(restored.base + '/api/auth/session', { headers: { cookie: first.cookie } });
      assert.equal((await restoredProfile.json()).user.avatar, avatar, 'verified backup restores the profile');
    } finally { await stop(restored); }
    assert.deepEqual(verifyBeta(archive), archived, 'restoration leaves the archive unchanged');
    instance = await start(env);
    const resumed = await fetch(instance.base + '/api/projects', { headers: { cookie: first.cookie } });
    assert.equal(resumed.status, 200, 'hashed beta session survives restart');
    const second = await login(instance.base, 'tester01@beta.codely', password);
    assert.equal(second.status, 200);
    assert.equal(second.user.id, first.user.id);
    const saved = await fetch(instance.base + '/api/projects/' + project.id, { headers: { cookie: second.cookie } });
    assert.equal(saved.status, 200);
    assert.equal((await saved.json()).project.project.name, 'Synthetic restart drill');
    const savedWorkspace = await fetch(instance.base + '/api/client-workspaces/' + workspace.id, { headers: { cookie: second.cookie } });
    assert.equal(savedWorkspace.status, 200, 'workspace survives process restart');
    assert.equal((await savedWorkspace.json()).workspace.workspace.name, 'Synthetic client');
    const savedProfile = await fetch(instance.base + '/api/auth/session', { headers: { cookie: second.cookie } });
    assert.equal((await savedProfile.json()).user.avatar, avatar, 'profile survives process restart');
    const after = JSON.parse(fs.readFileSync(path.join(dir, 'accounts.json'), 'utf8')).users[0];
    assert.equal(after.id, before.id); assert.equal(after.hash, before.hash);
    await stop(instance);
    const workspaceFile = path.join(dir, 'client-workspaces.json');
    const committedWorkspace = fs.readFileSync(workspaceFile, 'utf8');
    instance = await start(env, { failWorkspaceRename: true });
    const refused = await fetch(instance.base + '/api/client-workspaces', { method: 'POST', headers: {
      origin: instance.base, cookie: first.cookie, 'content-type': 'application/json', 'x-csrf-token': first.csrf
    }, body: JSON.stringify({ workspace: { name: 'Must not be saved', organizationName: 'Synthetic organization' } }) });
    assert.equal(refused.status, 500, 'failed workspace replacement must not report success');
    const stillSaved = await fetch(instance.base + '/api/client-workspaces', { headers: { cookie: first.cookie } });
    assert.equal(stillSaved.status, 200);
    assert.deepEqual((await stillSaved.json()).workspaces.map(function (item) { return item.id; }), [workspace.id]);
    assert.equal(fs.readFileSync(workspaceFile, 'utf8'), committedWorkspace, 'failed write leaves committed bytes intact');
    await stop(instance);
    const invalidWorkspace = '{"version":99,"workspaces":[]}';
    fs.writeFileSync(workspaceFile, invalidWorkspace);
    instance = await start(env);
    const corruptRead = await fetch(instance.base + '/api/client-workspaces', { headers: { cookie: first.cookie } });
    assert.equal(corruptRead.status, 500, 'incompatible workspace format is not presented as an empty list');
    const corruptWrite = await fetch(instance.base + '/api/client-workspaces', { method: 'POST', headers: {
      origin: instance.base, cookie: first.cookie, 'content-type': 'application/json', 'x-csrf-token': first.csrf
    }, body: JSON.stringify({ workspace: { name: 'Must not replace corrupt store', organizationName: 'Synthetic organization' } }) });
    assert.equal(corruptWrite.status, 500);
    assert.equal(fs.readFileSync(workspaceFile, 'utf8'), invalidWorkspace, 'incompatible store is not overwritten');
    await stop(instance);
    fs.writeFileSync(workspaceFile, committedWorkspace);
    instance = await start(env);
    const afterFailureRestart = await fetch(instance.base + '/api/client-workspaces', { headers: { cookie: first.cookie } });
    assert.deepEqual((await afterFailureRestart.json()).workspaces.map(function (item) { return item.id; }), [workspace.id]);
    await stop(instance);
    env.CODELY_BETA_INVITES = 'tester02=' + hash;
    instance = await start(env);
    const revokedSession = await fetch(instance.base + '/api/projects', { headers: { cookie: first.cookie } });
    assert.equal(revokedSession.status, 401);
    const revokedWorkspace = await fetch(instance.base + '/api/client-workspaces/' + workspace.id, { headers: { cookie: first.cookie } });
    assert.equal(revokedWorkspace.status, 401, 'withdrawn tester cannot reopen a saved workspace');
    const withdrawn = await login(instance.base, 'tester01@beta.codely', password);
    assert.notEqual(withdrawn.status, 200);
    const records = JSON.parse(fs.readFileSync(path.join(dir, 'accounts.json'), 'utf8')).users;
    assert.equal(records.length, 2);
    const revoked = records.find(function (record) { return record.email === 'tester01@beta.codely'; });
    assert.equal(revoked.id, before.id);
    assert.equal(revoked.disabled, true);
    assert.equal(revoked.sessionVersion, before.sessionVersion + 1);
    assert.equal(fs.existsSync(path.join(dir, 'projects.json')), true);
    await stop(instance);
    const revokedArchive = path.join(recoveryRoot, 'backup-revoked');
    const revokedRestoreDir = path.join(recoveryRoot, 'codely-beta-revoked');
    backupBeta(dir, revokedArchive);
    restoreBeta(revokedArchive, revokedRestoreDir);
    const revokedRestore = await start(Object.assign({}, env, { CODELY_DATA_DIR: revokedRestoreDir }));
    try {
      const oldCookie = await fetch(revokedRestore.base + '/api/projects', { headers: { cookie: first.cookie } });
      assert.equal(oldCookie.status, 401, 'restoration must not revive a revoked tester session');
      const retained = JSON.parse(fs.readFileSync(path.join(revokedRestoreDir, 'accounts.json'), 'utf8')).users;
      assert.equal(retained.find(function (user) { return user.id === revoked.id; }).betaInviteRevoked, true);
    } finally { await stop(revokedRestore); }
    instance = await start(env);
    const survivor = await login(instance.base, 'tester02@beta.codely', password);
    assert.equal(survivor.status, 200);
    const isolatedWorkspace = await fetch(instance.base + '/api/client-workspaces/' + workspace.id, { headers: { cookie: survivor.cookie } });
    assert.equal(isolatedWorkspace.status, 404, 'another tester cannot read the withdrawn tester workspace');
    await stop(instance);
    const sessionFile = path.join(dir, 'beta-sessions.json');
    const savedSessions = JSON.parse(fs.readFileSync(sessionFile, 'utf8'));
    savedSessions.sessions.forEach(function (entry) {
      if (entry[1].userId === survivor.user.id) {
        entry[1].created = Date.now() - 8 * DAY;
        entry[1].lastSeen = entry[1].created;
      }
    });
    fs.writeFileSync(sessionFile, JSON.stringify(savedSessions));
    instance = await start(env);
    const expired = await fetch(instance.base + '/api/projects', { headers: { cookie: survivor.cookie } });
    assert.equal(expired.status, 401, 'hard-expired cookie stays expired after restart');
  } finally {
    await stop(instance);
    fs.rmSync(dir, { recursive: true, force: true });
    fs.rmSync(recoveryRoot, { recursive: true, force: true });
  }
});
