'use strict';

// Runs the candidate's real server with disposable data and a QA-controlled clock.
const assert = require('node:assert/strict');
const { execFileSync, fork } = require('node:child_process');
const { randomBytes } = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

if (process.argv[2] === '--qa-server') {
  const [, , , appRoot, clockPath] = process.argv;
  const entry = path.join(appRoot, 'serve.js');
  Date.now = () => +fs.readFileSync(clockPath, 'utf8');
  process.argv = [process.execPath, entry, appRoot];
  const { server } = require(entry);
  server.listen(0, '127.0.0.1', () => process.send(server.address().port));
  return;
}

const [checkout, expected, reportFile] = process.argv.slice(2);
assert.ok(checkout && /^[a-f0-9]{40}$/.test(expected || '') && reportFile,
  'Usage: node beta-runtime.cjs <clean checkout> <full SHA> <report.json>');
const root = path.resolve(checkout);
const git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim();
assert.equal(git('rev-parse', 'HEAD'), expected, 'Pin the exact candidate SHA');
assert.equal(git('status', '--porcelain', '--untracked-files=no'), '', 'Use unchanged source');
assert.ok(!fs.existsSync(path.join(root, '.env')), 'Use a checkout without .env');

const report = { revision: expected, mode: 'disposable loopback test, simulated dates, no external access', checks: [], ports: [] };
const scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-qa-'));
const clock = path.join(scratch, 'clock');
const fixture = path.join(scratch, 'codely-beta-runtime');
const ordinary = path.join(scratch, 'ordinary-development');
const invalid = path.join(scratch, 'codely-beta-refused');
const { createAccount, createStore, hashPassword } = require(path.join(root, 'server/auth.js'));
const Beta = require(path.join(root, 'server/beta.js'));
const { chromium } = require(path.join(root, 'node_modules/playwright'));
const start = '2030-01-01T00:00:00Z';
const inviteEnd = '2030-01-03T00:00:00Z';
const end = '2030-01-08T00:00:00Z';
const extension = '2030-01-10T00:00:00Z';
const feedback = 'https://feedback.example.test/qa';
const adminEmail = 'qa-admin@example.test';
const invite = randomBytes(20).toString('base64url');
const password = randomBytes(24).toString('base64url');
const adminPassword = randomBytes(24).toString('base64url');
const baseEnv = { PATH: process.env.PATH, SYSTEMROOT: process.env.SYSTEMROOT, NODE_ENV: 'test',
  HOST: '127.0.0.1', CODELY_AI_PROVIDER: 'none', CODELY_ALLOW_SIGNUP: '0',
  CODELY_COOKIE_SECURE: 'auto', CODELY_TRUST_PROXY: '0', CODELY_DATA_ENVIRONMENT: 'synthetic' };

let child;
function at(iso) { fs.writeFileSync(clock, String(Date.parse(iso))); }
function pass(name, evidence = {}) { report.checks.push({ name, status: 'PASS', ...evidence }); }

async function launch(env, expectRefusal = false) {
  child = fork(__filename, ['--qa-server', root, clock], {
    cwd: root, env: { ...baseEnv, ...env }, stdio: ['ignore', 'ignore', 'pipe', 'ipc'],
  });
  const current = child;
  let stderr = '';
  current.stderr.on('data', bytes => { stderr = (stderr + bytes).slice(-4096); });
  const outcome = await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Loopback start timed out')), 15000);
    current.once('message', port => { clearTimeout(timer); resolve({ port }); });
    current.once('exit', code => { clearTimeout(timer); resolve({ code }); });
    current.once('error', error => { clearTimeout(timer); reject(error); });
  });
  if (expectRefusal) {
    assert.notEqual(outcome.code, 0);
    assert.ok(!outcome.port && stderr.includes('Beta configuration refused:'));
    return null;
  }
  assert.ok(outcome.port, 'The local server exited before readiness');
  report.ports.push(outcome.port);
  return 'http://127.0.0.1:' + outcome.port;
}

async function stop() {
  if (!child || child.exitCode !== null || child.signalCode !== null) return;
  const finished = new Promise(resolve => child.once('exit', resolve));
  child.kill();
  await finished;
}

function client(base, jar = new Map()) {
  let csrf;
  return {
    jar,
    async request(route, payload) {
      const headers = { Cookie: [...jar].map(([key, value]) => key + '=' + value).join('; ') };
      if (payload !== undefined) Object.assign(headers, {
        Origin: base, 'Sec-Fetch-Site': 'same-origin', 'Content-Type': 'application/json', 'X-CSRF-Token': csrf,
      });
      const result = await fetch(base + route, { headers, method: payload === undefined ? 'GET' : 'POST',
        body: payload === undefined ? undefined : JSON.stringify(payload), signal: AbortSignal.timeout(6000) });
      for (const cookie of result.headers.getSetCookie()) {
        const [nameValue] = cookie.split(';');
        const index = nameValue.indexOf('=');
        if (/; max-age=0/i.test(cookie)) jar.delete(nameValue.slice(0, index));
        else jar.set(nameValue.slice(0, index), nameValue.slice(index + 1));
      }
      const json = result.headers.get('content-type')?.includes('application/json');
      const body = json ? await result.json() : await result.text();
      if (body?.csrfToken) csrf = body.csrfToken;
      return { status: result.status, headers: result.headers, body };
    },
  };
}

async function login(who, email, secret, role = 'user') {
  await who.request('/api/auth/session');
  return who.request(role === 'admin' ? '/api/auth/admin/login' : '/api/auth/login', { email, password: secret });
}

async function browserFeedback(base, expectedLink) {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(8000);
    await page.route('**/*', route => new URL(route.request().url()).origin === base ? route.continue() : route.abort());
    await page.goto(base);
    await page.locator('.cb-dialog').waitFor();
    const links = page.locator('.cb-dialog a');
    assert.equal(await links.count(), expectedLink ? 1 : 0);
    if (expectedLink) {
      assert.equal(await links.getAttribute('href'), expectedLink);
      assert.equal(await links.getAttribute('target'), '_blank');
      assert.match(await links.getAttribute('rel'), /noopener noreferrer/);
    } else {
      assert.match(await page.locator('.cb-dialog .cb-missing').innerText(), /not configured/i);
    }
  } finally { await browser.close(); }
}

async function run() {
  for (const dir of [fixture, ordinary, invalid]) fs.mkdirSync(dir, { mode: 0o700 });
  const marker = { version: 1, environment: 'synthetic', purpose: 'codely-private-beta' };
  fs.writeFileSync(path.join(fixture, '.codely-environment.json'), JSON.stringify(marker), { mode: 0o600 });
  fs.writeFileSync(path.join(invalid, '.codely-environment.json'), JSON.stringify({ ...marker, environment: 'founder' }), { mode: 0o600 });
  const invalidFiles = () => fs.readdirSync(invalid);
  const ordinaryPath = path.join(ordinary, 'accounts.json');
  const fixturePath = path.join(fixture, 'accounts.json');
  await createAccount(createStore(fixturePath), adminEmail, adminPassword, 'admin', 'Synthetic QA admin');
  await createAccount(createStore(ordinaryPath), 'ordinary@example.test', adminPassword, 'admin', 'Synthetic ordinary sentinel');
  const ordinaryBytes = fs.readFileSync(ordinaryPath);
  const env = { CODELY_BETA: '1', CODELY_DATA_DIR: fixture, CODELY_BETA_START: start, CODELY_BETA_END: end,
    CODELY_BETA_INVITE_END: inviteEnd, CODELY_BETA_MAX_DAYS: '14' };
  const hash = await hashPassword(invite);
  env.CODELY_BETA_INVITES = ['tester01', 'tester02', 'tester03'].map(id => id + '=' + hash).join(';');
  const before = invalidFiles();
  at('2030-01-02T00:00:00Z');
  await launch({ ...env, CODELY_DATA_DIR: invalid }, true);
  assert.deepEqual(invalidFiles(), before);
  for (const extra of [{ OPENAI_API_KEY: 'qa-sentinel' }, { DATABASE_URL: 'qa-sentinel' },
    { STRIPE_SECRET_KEY: 'qa-sentinel' }, { CODELY_FOUNDER_DATA_DIR: invalid }, { CODELY_ALLOW_SIGNUP: '1' },
    { CODELY_BETA_FEEDBACK_URL: 'http://feedback.example.test/qa' }]) {
    assert.throws(() => Beta.configure({ ...env, ...extra }, { appRoot: root }), /Beta configuration refused/);
  }
  pass('refuses unsafe setup and non-synthetic marker without writing records');

  let base = await launch(env);
  const outsider = client(base);
  const unauthenticated = await outsider.request('/api/auth/session');
  assert.equal(unauthenticated.body.signup, false);
  assert.equal((await outsider.request('/api/auth/register', {})).status, 404);
  assert.equal((await outsider.request('/api/projects')).status, 401);
  assert.equal((await outsider.request('/api/admin/users')).status, 401);
  assert.equal((await outsider.request('/client-preview/qa-sample')).status, 404);
  assert.equal((await login(outsider, 'uninvited@example.test', invite)).status, 401);
  const config = await outsider.request('/beta/config.json');
  assert.deepEqual(Object.keys(config.body).sort(), ['beta','durationDays','end','feedbackUrl','gateEnd','inviteEnd','maxDays','start'].sort());
  assert.equal(config.body.feedbackUrl, null);
  assert.match(config.headers.get('X-Robots-Tag'), /noindex/);
  await browserFeedback(base, null);
  pass('invite-only registration, signed-out access, noindex and optional feedback');

  const tester = client(base);
  const result = await login(tester, 'tester01@beta.codely', invite);
  assert.equal(result.status, 200);
  assert.equal(result.body.user.mustChangePassword, true);
  assert.match(result.headers.getSetCookie().find(x => x.startsWith('codely_sid=')), /HttpOnly; SameSite=Strict/);
  assert.equal((await tester.request('/api/projects')).status, 401);
  const activated = await tester.request('/api/auth/password', { password });
  assert.equal(activated.status, 200);
  assert.equal(activated.body.user.mustChangePassword, false);
  const testerId = activated.body.user.id;
  assert.equal((await tester.request('/api/projects')).status, 200);
  assert.equal((await tester.request('/app.js')).status, 200);
  assert.equal((await tester.request('/api/admin/users')).status, 403);
  assert.equal((await tester.request('/api/ai/status')).body.configured, false);
  assert.equal((await login(client(base), 'tester01@beta.codely', invite)).status, 401);
  pass('first-password replacement gates app access and retires the invitation credential');

  const admin = client(base);
  assert.equal((await login(admin, adminEmail, adminPassword, 'admin')).status, 200);
  assert.equal((await admin.request('/api/admin/users')).status, 200);
  assert.equal((await admin.request('/api/admin/users/create', {})).status, 404);
  assert.equal((await admin.request('/api/admin/users/' + testerId + '/disable', {})).status, 200);
  assert.equal((await tester.request('/api/projects')).status, 401);
  assert.equal((await admin.request('/api/admin/users/' + testerId + '/enable', {})).status, 200);
  assert.equal((await tester.request('/api/projects')).status, 401);
  assert.equal((await login(tester, 'tester01@beta.codely', password)).status, 200);
  pass('role-protected tester administration and revocation of an existing session');

  const regularTester = client(base);
  assert.equal((await login(regularTester, 'tester02@beta.codely', invite)).status, 200);
  assert.equal((await regularTester.request('/api/auth/password', { password })).status, 200);

  at('2030-01-03T00:00:00Z');
  assert.equal((await login(client(base), 'tester03@beta.codely', invite)).status, 401);
  const oldSession = new Map(tester.jar);
  await stop();
  base = await launch({ ...env, CODELY_BETA_EXTENSIONS: 'tester01=' + extension, CODELY_BETA_FEEDBACK_URL: feedback });
  assert.equal((await client(base, oldSession).request('/api/projects')).status, 401);
  const afterRestart = client(base);
  const resumed = await login(afterRestart, 'tester01@beta.codely', password);
  assert.equal(resumed.status, 200);
  assert.equal(resumed.body.user.id, testerId);
  assert.equal(resumed.body.user.accessExpiresAt, new Date(extension).toISOString());
  await browserFeedback(base, feedback);
  pass('invitation cutoff, authorized extension, claimed identity across restart, HTTPS feedback link');

  at('2030-01-08T00:00:00Z');
  const standardExpired = await login(client(base), 'tester02@beta.codely', password);
  assert.equal(standardExpired.status, 403);
  const expiryCopy = String(standardExpired.body.error || '');
  if (/renew your subscription/i.test(expiryCopy)) report.findings = [{
    id: 'BETA-EXPIRY-COPY',
    status: standardExpired.status,
    message: expiryCopy,
  }];
  const extendedTester = client(base);
  assert.equal((await login(extendedTester, 'tester01@beta.codely', password)).status, 200);
  assert.equal((await extendedTester.request('/api/projects')).status, 200);
  at('2030-01-09T23:59:59Z');
  const nearEnd = client(base);
  assert.equal((await login(nearEnd, 'tester01@beta.codely', password)).status, 200);
  at(extension);
  assert.equal((await nearEnd.request('/api/projects')).status, 410);
  const expiredHome = await client(base).request('/');
  assert.equal(expiredHome.status, 410);
  assert.ok(expiredHome.body.includes(feedback));
  assert.equal((await client(base).request('/healthz')).body.active, false);
  pass('server-enforced hard stop on a previously authorized session at the extended deadline');

  await stop();
  const preserved = fs.readFileSync(fixturePath);
  base = await launch({ CODELY_BETA: '0', CODELY_DATA_DIR: ordinary, CODELY_ALLOW_SIGNUP: '0' });
  const off = client(base);
  assert.equal((await off.request('/beta/config.json')).status, 401);
  assert.doesNotMatch((await off.request('/')).body, /\/beta\/beta\.js/);
  assert.deepEqual(fs.readFileSync(ordinaryPath), ordinaryBytes);
  assert.deepEqual(fs.readFileSync(fixturePath), preserved);
  pass('explicit deactivation with separate data store preserves both data sets');
}

run().catch(error => { report.error = error.message.split('\n')[0]; }).finally(async () => {
  try {
    await stop();
    fs.writeFileSync(path.resolve(reportFile), JSON.stringify(report, null, 2) + '\n');
    console.log(report.checks.map(check => 'PASS ' + check.name).join('\n'));
    if (report.error) { console.error(report.error); process.exitCode = 1; }
  } finally { fs.rmSync(scratch, { recursive: true, force: true }); }
});
