/* Isolated 30-day beta restart and recovery checks. No hosted requests. */
'use strict';
const { chromium } = require('playwright');
const { fork } = require('node:child_process');
const { once } = require('node:events');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { hashPassword } = require('../server/auth');
const root = path.resolve(__dirname, '..');
const dir = process.argv[2] === 'child' ? process.env.CODELY_DATA_DIR : fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-recovery-'));
const code = 'synthetic-beta-code-1234';

if (process.argv[2] === 'child') {
  Date.now = () => Date.parse('2026-12-16T00:00:00Z');
  const server = require('../serve').createServer(root);
  server.listen(Number(process.env.PORT), '127.0.0.1', () => process.send(server.address().port));
  process.on('message', () => server.close(() => process.exit(0)));
} else run().catch(error => { console.error(error); process.exitCode = 1; });

async function run() {
  let child, browser, port = 0;
  const env = {
    PATH: process.env.PATH, SystemRoot: process.env.SystemRoot, HOST: '127.0.0.1',
    CODELY_DATA_DIR: dir, CODELY_DATA_ENVIRONMENT: 'synthetic', CODELY_AI_PROVIDER: 'none',
    CODELY_BETA: '1', CODELY_BETA_START: '2026-12-15T00:00:00Z', CODELY_BETA_END: '2027-01-14T00:00:00Z',
    CODELY_BETA_MAX_DAYS: '30', CODELY_COOKIE_SECURE: '0', CODELY_ALLOW_SIGNUP: '0'
  };
  const hash = await hashPassword(code);
  async function start(ids) {
    child = fork(__filename, ['child'], {
      cwd: root, env: { ...env, PORT: String(port), CODELY_BETA_INVITES: ids.map(id => id + '=' + hash).join(';') }
    });
    const ready = await Promise.race([once(child, 'message'), once(child, 'exit').then(() => { throw Error('Server exited'); })]);
    port = ready[0];
  }
  async function stop() {
    if (!child || child.exitCode !== null) return;
    const done = once(child, 'exit');
    child.send('close');
    await done;
  }
  try {
    await start(['tester01','tester02']);
    const base = 'http://127.0.0.1:' + port + '/';
    browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
    async function open(account) {
      const p = await browser.newPage({ viewport: { width: 1024, height: 800 } });
      p.setDefaultTimeout(10000);
      await p.route('**/*', route => route.request().url().startsWith(base) ? route.continue() : route.abort());
      await p.addInitScript(() => {
        localStorage.setItem('codely-intro-seen', 'true');
        localStorage.setItem('codely-beta-notice-ack', '2026-12-15T00:00:00.000Z');
      });
      await p.goto(base + '#home');
      await login(p, account);
      return p;
    }
    async function login(p, account) {
      await p.fill('#au-email', account + '@beta.codely');
      await p.fill('#au-pass', code);
      await p.click('button[type=submit]');
      await p.waitForFunction(() => window.CX?.auth?.user);
    }
    const p = await open('tester01');
    const other = await open('tester02');
    const post = (url, data) => p.evaluate(([url, data]) => CX.auth.post(url, data), [url, data]);
    const read = (page, url) => page.evaluate(async url => {
      const response = await fetch(url);
      return { status: response.status, body: await response.json().catch(() => null) };
    }, url);
    await p.goto(base + '#account');
    const photo = await p.evaluate(() => document.createElement('canvas').toDataURL());
    await post('/api/auth/profile', { avatar: photo });
    await p.goto(base + '#create');
    await p.click('[data-creative-kit="signal-saas"] [data-choose-kit]');
    await p.fill('#cr-project-name', 'Recovery sample');
    await p.fill('#cr-business', 'Example');
    await p.fill('#cr-objective', 'Synthetic plan');
    await p.click('[data-create-project]');
    await p.locator('[data-creative-editor]').waitFor();
    const localUrl = p.url();
    const title = p.locator('[data-content="title"]');
    const edit = async value => { await title.fill(value); await title.blur(); };
    const status = p.locator('[data-persistence-status]');
    await p.click('[data-account-sync]');
    await p.click('.cx-dialog-f .btn.pri');
    await status.filter({ hasText: 'revision 1' }).waitFor();
    await edit('Committed headline');
    await p.click('[data-account-sync]');
    await status.filter({ hasText: 'revision 2' }).waitFor();
    const project = (await read(p, '/api/projects')).body.projects[0];
    const workspace = (await post('/api/client-workspaces', { workspace: { name: 'Sample', organizationName: 'Example' } })).workspace;
    const url = '/api/client-workspaces/' + workspace.id;
    await post(url + '/projects', { baseRevision: workspace.revision, projectId: project.id, projectRevision: project.revision });
    assert.equal((await read(other, url)).status, 404);
    assert.equal((await read(other, '/api/projects/' + project.id)).status, 404);
    console.log('PASS two revisions, linked client workspace and tenant isolation');
    await edit('Recovered draft');
    await stop();
    await start(['tester01']);
    assert.equal((await read(p, '/api/projects')).status, 401);
    assert.equal((await read(other, '/api/projects')).status, 401);
    await other.reload();
    await other.locator('#au-email').waitFor();
    await other.fill('#au-email', 'tester02@beta.codely');
    await other.fill('#au-pass', code);
    const denied = other.waitForResponse(r => r.url().endsWith('/api/auth/login'));
    await other.click('button[type=submit]');
    assert.ok([401,403].includes((await denied).status()));
    await p.evaluate(() => window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })));
    await p.locator('#au-email').waitFor();
    await p.getByText(/Your session ended/).waitFor();
    await login(p, 'tester01');
    assert.equal(await p.evaluate(() => CX.auth.user.avatar), photo);
    const recovered = (await read(p, url)).body.workspace;
    assert.equal(recovered.workspace.projectRefs[0].projectId, project.id);
    assert.equal((await read(p, '/api/projects/' + project.id)).body.project.revision, 2);
    await p.goto(localUrl);
    await p.locator('[data-recovery-banner]').waitFor();
    assert.equal(await title.inputValue(), 'Recovered draft');
    console.log('PASS process restart, reauthentication, revoked tester, profile, linked workspace and draft');
    await p.route('**/api/projects/*/save', route => route.fulfill({ status: 503, json: { error: 'Storage unavailable', code: 'persistence_unavailable' } }));
    await p.click('[data-account-sync]');
    await status.filter({ hasText: 'unavailable' }).waitFor();
    assert.equal(await title.inputValue(), 'Recovered draft');
    assert.equal((await read(p, '/api/projects/' + project.id)).body.project.revision, 2);
    await p.unroute('**/api/projects/*/save');
    console.log('PASS unavailable storage preserves the last confirmed remote revision');
    await p.evaluate(() => {
      const write = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key, value) {
        if (key === 'codely-ws-v1') throw new DOMException('Blocked', 'QuotaExceededError');
        return write.call(this, key, value);
      };
    });
    await edit('Unsaved browser edit');
    await p.click('[data-creator-save]');
    console.log('observed local status', await status.innerText());
    assert.match(await status.innerText(), /not saved|could not save/i);
    assert.equal(await title.inputValue(), 'Unsaved browser edit');
    await p.reload();
    await p.locator('[data-recovery-banner]').waitFor();
    assert.equal(await title.inputValue(), 'Recovered draft');
    console.log('PASS browser quota error and confirmed draft recovery');
    let saves = 0;
    await p.route('**/api/projects/*/save', async route => {
      saves++;
      const result = await route.fetch();
      assert.equal(result.status(), 200);
      await route.abort();
    });
    await p.click('[data-account-sync]');
    await p.locator('[data-sync-review]').waitFor();
    assert.equal(await p.locator('[data-account-sync]').isDisabled(), true);
    assert.equal((await read(p, '/api/projects/' + project.id)).body.project.revision, 3);
    await p.reload();
    await p.locator('[data-sync-review]').waitFor();
    assert.equal(saves, 1);
    console.log('PASS lost response leaves one committed revision and requires review before retry');
    await p.unroute('**/api/projects/*/save');
    await startNewTester();
    async function startNewTester() {
      await stop();
      await start(['tester01', 'tester03']);
      await p.reload();
      await login(p, 'tester03');
      await p.goto(localUrl);
      await p.getByRole('heading', { name: 'Project unavailable' }).waitFor();
      assert.equal(await p.locator('[data-creative-editor]').count(), 0);
      assert.equal(await p.evaluate(() => CX.visibleCreatorProjects().length), 0);
      assert.equal((await read(p, '/api/projects/' + project.id)).status, 404);
      console.log('PASS changed account cannot reopen another tester’s linked draft');
    }
  } finally {
    if (browser) await browser.close();
    await stop();
    fs.rmSync(dir, { recursive: true, force: true });
  }
}
