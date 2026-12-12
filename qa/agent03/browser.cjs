/* Agent 03 acceptance gates adapted to the active Creator and AI Studio.
   Real Chromium, isolated synthetic accounts, real downloads. No hosted AI. */
'use strict';
const fs = require('fs'), os = require('os'), path = require('path'), assert = require('node:assert/strict');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '../..');
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-agent03-'));
const resultDir = path.join(root, 'work', 'agent03');
fs.mkdirSync(resultDir, { recursive: true });
process.env.CODELY_DATA_DIR = dir;
process.env.CODELY_AI_PROVIDER = 'none';
const { server } = require('../../serve.js');
const Auth = require('../../server/auth.js');
const results = [], status = Object.create(null);

async function check(name, dependencies, fn) {
  if (typeof dependencies === 'function') { fn = dependencies; dependencies = []; }
  const unmet = (dependencies || []).filter(function (dependency) { return !status[dependency] || status[dependency].status !== 'passed'; });
  if (unmet.length) {
    const result = { name, status: 'blocked', reason: 'Prerequisite did not pass: ' + unmet.join(', ') };
    status[name] = result; results.push(result); console.log('BLOCKED ' + name + ': ' + result.reason); return;
  }
  try {
    await fn();
    const result = { name, status: 'passed' };
    status[name] = result; results.push(result); console.log('PASS ' + name);
  } catch (error) {
    const result = { name, status: 'failed', error: error && error.message || String(error) };
    status[name] = result; results.push(result); console.log('FAIL ' + name + ': ' + result.error);
  }
}

function unzip(buffer) {
  const files = {}; let offset = 0;
  while (offset + 30 <= buffer.length && buffer.readUInt32LE(offset) === 0x04034b50) {
    const method = buffer.readUInt16LE(offset + 8), size = buffer.readUInt32LE(offset + 18);
    const nameLength = buffer.readUInt16LE(offset + 26), extraLength = buffer.readUInt16LE(offset + 28);
    const name = buffer.subarray(offset + 30, offset + 30 + nameLength).toString();
    assert.ok(!name.includes('..') && !name.startsWith('/'), 'unsafe ZIP path: ' + name);
    const start = offset + 30 + nameLength + extraLength, data = buffer.subarray(start, start + size);
    files[name] = (method === 8 ? require('zlib').inflateRawSync(data) : data).toString();
    offset = start + size;
  }
  assert.ok(Object.keys(files).length, 'downloaded ZIP contains no readable files');
  return files;
}

(async function () {
  let browser;
  try {
    await new Promise(function (resolve) { server.listen(0, '127.0.0.1', resolve); });
    const base = 'http://127.0.0.1:' + server.address().port;
    const store = Auth.createStore(path.join(dir, 'accounts.json'));
    for (const name of ['alice', 'bob']) await Auth.createAccount(store, name + '@example.test', 'synthetic development password', 'user', name);
    browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
    const aliceContext = await browser.newContext({ acceptDownloads: true });
    const bobContext = await browser.newContext({ acceptDownloads: true });

    async function login(context, name) {
      const page = await context.newPage(); page.setDefaultTimeout(8000);
      await page.addInitScript(function () { localStorage.setItem('codely-intro-seen', 'true'); });
      await page.goto(base); await page.fill('#au-email', name + '@example.test');
      await page.fill('#au-pass', 'synthetic development password'); await page.click('button[type=submit]');
      await page.waitForSelector('#cx-acct'); return page;
    }
    const alice = await login(aliceContext, 'alice'), bob = await login(bobContext, 'bob');

    async function api(page, url, method, body) {
      return page.evaluate(async function (input) {
        const session = await (await fetch('/api/auth/session')).json();
        const response = await fetch(input.url, { method: input.method || 'GET', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': session.csrfToken }, body: input.body ? JSON.stringify(input.body) : undefined });
        return { status: response.status, data: await response.json() };
      }, { url, method, body });
    }
    async function browserLogin(page, name) {
      await page.evaluate(async function (input) {
        const session = await (await fetch('/api/auth/session')).json();
        const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': session.csrfToken }, body: JSON.stringify({ email: input + '@example.test', password: 'synthetic development password' }) });
        if (!response.ok) throw new Error('Synthetic account switch failed');
      }, name);
    }
    const records = function () { return alice.evaluate(function () { return CX.store.setting('creativeProjects') || []; }); };
    let created, localId, linkedId;

    const creatorSetup = 'Creator local creation and explicit upload confirmation';
    await check(creatorSetup, async function () {
      await alice.goto(base + '/#create');
      await alice.locator('[data-creative-kit="signal-saas"] [data-choose-kit]').click();
      await alice.fill('#cr-project-name', 'Agent03 synthetic site'); await alice.fill('#cr-business', 'Agent03 studio');
      await alice.click('[data-create-project]'); await alice.waitForSelector('[data-creative-editor]');
      assert.equal((await api(alice, '/api/projects')).data.projects.length, 0);
      localId = (await records())[0].id;
      await alice.getByRole('button', { name: 'Create account copy', exact: true }).click();
      const dialog = alice.locator('.cx-dialog:has-text("Create account copy")'); await dialog.waitFor();
      assert.equal((await api(alice, '/api/projects')).data.projects.length, 0);
      await dialog.locator('.cx-dialog-f .btn.pri').click();
      await alice.waitForFunction(function (id) {
        const record = (CX.store.setting('creativeProjects') || []).find(function (item) { return item.id === id; });
        return record && record.sync && record.sync.revision === 1;
      }, localId);
      created = (await records()).find(function (item) { return item.id === localId; });
      linkedId = created.sync.serverId; assert.equal(created.sync.revision, 1);
    });

    await check('Creator retrieval and cross-account read/write/list isolation', [creatorSetup], async function () {
      assert.equal((await api(alice, '/api/projects/' + linkedId)).data.project.project.name, created.project.name);
      assert.equal((await api(bob, '/api/projects')).data.projects.length, 0);
      assert.equal((await api(bob, '/api/projects/' + linkedId)).status, 404);
      assert.equal((await api(bob, '/api/projects/' + linkedId + '/save', 'POST', { baseRevision: 1, project: created.project })).status, 404);
    });

    const conflictCheck = 'Creator stale revision preserves draft and original link';
    await check(conflictCheck, [creatorSetup], async function () {
      const serverProject = Object.assign({}, created.project, { name: 'Server revision two' });
      assert.equal((await api(alice, '/api/projects/' + linkedId + '/save', 'POST', { baseRevision: 1, project: serverProject })).status, 200);
      await alice.fill('[data-project-name]', 'Unsaved local draft'); await alice.locator('[data-project-name]').blur();
      await alice.click('[data-account-sync]');
      const dialog = alice.locator('.cx-dialog:has-text("Newer account copy found")'); await dialog.waitFor();
      const local = (await records()).find(function (item) { return item.id === localId; });
      assert.equal(local.sync.revision, 1); assert.equal(await alice.inputValue('[data-project-name]'), 'Unsaved local draft');
      assert.equal((await api(alice, '/api/projects/' + linkedId)).data.project.project.name, 'Server revision two');
      await dialog.getByRole('button', { name: 'Keep editing locally', exact: true }).click();
    });

    await check('Creator conflict duplicate preserves both account projects', [conflictCheck], async function () {
      await alice.click('[data-account-sync]');
      const dialog = alice.locator('.cx-dialog:has-text("Newer account copy found")'); await dialog.waitFor();
      await dialog.getByRole('button', { name: 'Duplicate my local draft', exact: true }).click();
      await alice.waitForFunction(function (id) {
        return (CX.store.setting('creativeProjects') || []).some(function (item) { return item.id !== id && item.sync && item.sync.revision === 1 && item.project.name.includes('copy'); });
      }, localId);
      const accountProjects = (await api(alice, '/api/projects')).data.projects;
      assert.equal(accountProjects.length, 2); assert.ok(accountProjects.some(function (item) { return item.id === linkedId; }));
    });

    await check('Creator account project reopening is available from the UI', [creatorSetup], async function () {
      await alice.goto(base + '/#create');
      await alice.getByRole('button', { name: /open account project/i }).click();
      const dialog = alice.locator('.cx-dialog:has-text("Account projects")'); await dialog.waitFor();
      assert.ok(await dialog.locator('[data-open-account]').count() >= 2, 'account project list omits a confirmed copy');
      await dialog.locator('[data-open-account]').first().click();
      await alice.waitForSelector('[data-creative-editor]');
    });

    const uncertainSave = 'Creator unconfirmed network write blocks repeated account saves';
    await check(uncertainSave, [creatorSetup], async function () {
      await alice.goto(base + '/#creator/' + localId); await alice.waitForSelector('[data-creative-editor]');
      await alice.route('**/api/projects/*/save', function (route) { route.abort('failed'); });
      try {
        await alice.fill('[data-project-name]', 'Network recovery draft'); await alice.locator('[data-project-name]').blur();
        await alice.click('[data-account-sync]'); await alice.waitForTimeout(500);
        const blocked = await alice.locator('[data-sync-pending],[data-sync-clear]').count() || await alice.locator('[data-account-sync][disabled]').count();
        assert.ok(blocked, 'an unconfirmed account write remains immediately retryable and has no recovery status');
      } finally { await alice.unroute('**/api/projects/*/save'); }
    });

    await check('Creator local draft recovery survives an unconfirmed write and reload', [creatorSetup], async function () {
      await alice.goto(base + '/#creator/' + localId);
      await alice.fill('[data-project-name]', 'Network recovery draft'); await alice.locator('[data-project-name]').blur();
      await alice.reload(); await alice.waitForSelector('[data-recovery-banner]');
      assert.equal(await alice.inputValue('[data-project-name]'), 'Network recovery draft');
    });

    await check('Creator supported ZIP contains actual recovered configuration and design files', [creatorSetup], async function () {
      await alice.click('[data-export]'); const downloadPromise = alice.waitForEvent('download');
      await alice.click('[data-export-all]'); const files = unzip(fs.readFileSync(await (await downloadPromise).path()));
      assert.ok(files['project.json'] || files['project-config.json']); assert.ok(files['DESIGN.md']);
      const config = JSON.parse(files['project.json'] || files['project-config.json']); assert.equal(config.name, 'Network recovery draft');
    });

    await check('Creator canonical compiler and Quality review integrated in export UI', [creatorSetup], async function () {
      await alice.keyboard.press('Escape'); await alice.click('[data-export]');
      const text = await alice.locator('.cx-dialog').innerText();
      assert.ok(!text.includes('Requires compiler-ready Smart Blocks'), 'canonical export still unavailable');
      assert.match(text, /Quality|measured|heuristic/); await alice.keyboard.press('Escape');
    });

    await check('Creator stale async read is rejected after real account switch', [creatorSetup], async function () {
      await browserLogin(alice, 'alice'); const owner = await api(alice, '/api/auth/session');
      const link = (await records()).find(function (item) { return item.id === localId; }).sync;
      let release, started; const arrived = new Promise(function (resolve) { started = resolve; });
      const hold = new Promise(function (resolve) { release = resolve; });
      await alice.route('**/api/projects/' + link.serverId, async function (route) { const response = await route.fetch(); started(); await hold; await route.fulfill({ response }); });
      await alice.evaluate(function (input) { window.qaPending = CodelyProjectSync.createClient({ accountId: input.id }).get(input.link).then(function () { return { accepted: true }; }, function (error) { return { code: error.code }; }); }, { id: owner.data.user.id, link });
      await arrived; await browserLogin(alice, 'bob'); release();
      assert.equal((await alice.evaluate(function () { return window.qaPending; })).code, 'account_changed');
      await alice.unroute('**/api/projects/' + link.serverId);
    });

    await check('Creator account switching preserves local copies and disables foreign writes', [creatorSetup], async function () {
      await browserLogin(alice, 'alice'); await alice.goto(base + '/#creator/' + localId);
      const before = await records(); await browserLogin(alice, 'bob'); await alice.reload();
      await alice.waitForSelector('[data-creative-editor]'); assert.deepEqual(await records(), before);
      assert.equal((await api(alice, '/api/projects')).data.projects.length, 0);
      const button = alice.locator('[data-account-sync]');
      await alice.waitForSelector('[data-sync-owner-mismatch]');
      assert.ok(await button.isDisabled() && /another account/i.test(await button.innerText()), 'foreign account copy remains writable from the Creator UI');
    });

    const resourceSelection = 'AI-2 explicit compatible resource selection is available';
    await check(resourceSelection, async function () {
      await alice.goto(base + '/#ai'); await alice.waitForSelector('#ai-resource');
      const resource = await alice.evaluate(function () { return CX.reg.list.find(function (item) { return item.group === 'heroes' && item.tags.indexOf('animated') !== -1 && item.frameworks.indexOf('html') !== -1; }); });
      assert.ok(resource, 'no approved animated HTML hero exists in the registry');
      await alice.selectOption('#ai-fw', 'html'); await alice.selectOption('#ai-resource', resource.id);
      assert.equal(await alice.inputValue('#ai-resource'), resource.id); assert.ok(resource.frameworks.includes('html'));
    });

    const generated = 'AI-2 deterministic animated hero request returns real provenance';
    await check(generated, [resourceSelection], async function () {
      await alice.fill('#ai-prompt', 'A professional animated hero section in #3B82F6'); await alice.click('[data-go]');
      await alice.waitForSelector('[data-res] [data-zip]');
      const source = alice.locator('[data-res] [data-source] a[href^="#component/"]'); await source.waitFor();
      const id = (await source.getAttribute('href')).split('/')[1];
      const knowledge = require('../../server/knowledge/core.js').buildKnowledge(root);
      assert.ok(knowledge.byId[id], 'visible source is absent from approved knowledge');
      assert.match(await alice.locator('[data-source-frameworks]').innerText(), /html/i);
      const result = await alice.evaluate(function () { return CX.store.aiHistory()[0].result; });
      assert.equal(result.source.componentId, id); assert.equal(result.source.resourceKey, 'component:' + id);
    });

    await check('AI-2 animated request produces actual motion source', [generated], async function () {
      const result = await alice.evaluate(function () { return CX.store.aiHistory()[0].result; });
      assert.match(result.code.css + result.code.js, /@keyframes|animation\s*:|requestAnimationFrame/);
      const frame = alice.frames().find(function (candidate) { return candidate !== alice.mainFrame() && candidate.url() === 'about:srcdoc'; });
      assert.ok(frame, 'isolated preview frame is missing');
      await frame.waitForFunction(function () { return document.getAnimations().some(function (animation) { return animation.playState === 'running'; }); });
      const before = await frame.evaluate(function () { var animation = document.getAnimations().find(function (item) { return item.playState === 'running'; }); return animation && animation.currentTime; });
      await alice.waitForTimeout(120);
      const after = await frame.evaluate(function () { var animation = document.getAnimations().find(function (item) { return item.playState === 'running'; }); return animation && animation.currentTime; });
      assert.ok(typeof before === 'number' && typeof after === 'number' && after > before, 'preview animation timeline did not advance');
    });

    let preview = '';
    const customized = 'AI-2 customization changes actual preview CSS';
    await check(customized, [generated], async function () {
      const control = alice.locator('[data-custom] input[type="color"]').first(); await control.waitFor();
      await control.evaluate(function (input) { input.value = '#123456'; input.dispatchEvent(new Event('change', { bubbles: true })); });
      await alice.waitForFunction(function () { const frame = document.querySelector('[data-res] [data-stage] iframe'); return frame && /#123456/i.test(frame.getAttribute('srcdoc') || ''); });
      preview = await alice.locator('[data-res] [data-stage] iframe').getAttribute('srcdoc'); assert.match(preview, /#123456/i);
    });

    await check('AI-2 preview isolation and actual accessibility findings', [generated], async function () {
      const frame = alice.locator('[data-res] [data-stage] iframe').first();
      assert.equal(await frame.getAttribute('sandbox'), 'allow-scripts'); assert.match(await frame.getAttribute('srcdoc'), /connect-src 'none'/);
      await alice.click('[data-a11y] [data-run]'); await alice.waitForSelector('[data-a11y] .cx-sevbar');
      assert.equal(await alice.locator('[data-a11y] .cx-sevbar').count(), 1);
    });

    await check('AI-2 ZIP contents equal the customized preview implementation', [customized], async function () {
      const downloadPromise = alice.waitForEvent('download'); await alice.click('[data-res] [data-zip]');
      const files = unzip(fs.readFileSync(await (await downloadPromise).path()));
      const cssEntries = Object.entries(files).filter(function (entry) { return /\/html\/.*\.css$/i.test(entry[0]) || entry[0] === 'style.css'; });
      assert.ok(cssEntries.length, 'HTML export contains no stylesheet');
      const css = cssEntries.map(function (entry) { return entry[1]; }).join('\n');
      fs.writeFileSync(path.join(resultDir, 'hero-export.json'), JSON.stringify(files, null, 2));
      assert.match(css, /#123456/i);
      assert.ok(preview.replace(/\s+/g, '').includes(cssEntries[0][1].replace(/\s+/g, '')), 'exported stylesheet differs from preview');
    });

    await check('AI-2 accessibility renderer also denies external requests', [generated], async function () {
      await alice.click('[data-a11y] [data-run]');
      const frame = alice.locator('iframe[title="Accessibility check sandbox"]'); await frame.waitFor({ state: 'attached' });
      assert.equal(await frame.getAttribute('sandbox'), 'allow-scripts'); assert.match(await frame.getAttribute('srcdoc'), /connect-src 'none'/);
      await alice.waitForSelector('[data-a11y] .cx-sevbar');
    });

    await check('AI-2 selected variant updates visible source attribution', [generated], async function () {
      const tabs = alice.locator('[data-vi]'); assert.ok(await tabs.count() > 1);
      const before = { href: await alice.locator('[data-source] a').getAttribute('href'), variant: await alice.locator('[data-source-variant]').innerText() };
      await tabs.nth(1).click();
      const after = { href: await alice.locator('[data-source] a').getAttribute('href'), variant: await alice.locator('[data-source-variant]').innerText() };
      assert.notDeepEqual(after, before, 'variant source attribution is unchanged');
    });
  } finally {
    if (browser) await browser.close();
    await new Promise(function (resolve) { server.close(resolve); });
    fs.rmSync(dir, { recursive: true, force: true });
    const summary = {
      passed: results.filter(function (result) { return result.status === 'passed'; }).length,
      failed: results.filter(function (result) { return result.status === 'failed'; }).length,
      blocked: results.filter(function (result) { return result.status === 'blocked'; }).length,
      untested: results.filter(function (result) { return result.status === 'untested'; }).length
    };
    fs.writeFileSync(path.join(resultDir, 'browser-results.json'), JSON.stringify({ summary, results }, null, 2));
    console.log(JSON.stringify(summary));
    if (summary.failed || summary.blocked) process.exitCode = 1;
  }
})().catch(function (error) { console.error(error); process.exitCode = 1; });
