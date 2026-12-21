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

    await check('Registry previews preserve normal motion and reduce non-essential motion', async function () {
      const registry = require('../../tools/lib/registry.js').loadRegistry(root);
      const names = ['Animated Gradient', 'Floating Product', 'Load More Button', 'Glass Hero'];
      const recipes = names.map(function (name) {
        const recipe = registry.recipes.find(function (item) { return item.n === name; });
        assert.ok(recipe, 'missing representative recipe: ' + name);
        return recipe;
      });
      async function mount(page, recipe) {
        // Assign a normal HTTP SiteInstance before attaching the opaque-origin
        // srcdoc frame. Chromium on Windows can terminate an unassigned
        // about:blank page when site isolation creates the sandboxed child.
        if (page.url() === 'about:blank') await page.goto(base + '/auth');
        await page.setContent('<iframe title="Reduced-motion component preview" sandbox="allow-scripts"></iframe>');
        const locator = page.locator('iframe');
        await locator.evaluate(function (frame, source) {
          frame.srcdoc = '<!doctype html><meta name="viewport" content="width=device-width"><style>' + source.css + '</style>' + source.h + (source.js ? '<script>' + source.js.split('</script').join('<\\/script') + '</script>' : '');
        }, recipe);
        const handle = await locator.elementHandle();
        const frame = handle && await handle.contentFrame();
        assert.ok(frame, 'representative component frame is missing');
        await frame.waitForLoadState('domcontentloaded');
        await frame.waitForFunction(function () { return document.body && document.body.children.length > 0; });
        return frame;
      }

      const normal = await aliceContext.newPage(); normal.setDefaultTimeout(4000);
      const normalFrame = await mount(normal, recipes[0]);
      await normalFrame.waitForFunction(function () { return document.getAnimations().some(function (animation) { return animation.playState === 'running'; }); }, null, { polling: 'raf' });
      const start = await normalFrame.evaluate(function () { return document.getAnimations()[0].currentTime; });
      await normalFrame.waitForFunction(function (before) { return document.getAnimations().some(function (animation) { return typeof animation.currentTime === 'number' && animation.currentTime > before; }); }, start, { polling: 'raf' });
      await normal.close();

      const reducedContext = await browser.newContext({ reducedMotion: 'reduce' });
      try {
        const reduced = await reducedContext.newPage(); reduced.setDefaultTimeout(4000);
        for (const recipe of recipes) {
          const frame = await mount(reduced, recipe);
          if (recipe.n === 'Load More Button') {
            await frame.locator('button').click();
            await frame.waitForFunction(function () { return document.querySelectorAll('.cl-lmore li').length > 3; }, null, { timeout: 2000 });
          }
          const state = await frame.evaluate(function () {
            return {
              reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
              visibleContent: Array.from(document.body.querySelectorAll('*')).some(function (element) {
                var box = element.getBoundingClientRect(), style = getComputedStyle(element);
                return box.width > 0 && box.height > 0 && style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity || 1) > 0;
              }),
              moving: document.getAnimations().filter(function (animation) {
                var timing = animation.effect && animation.effect.getComputedTiming();
                return animation.playState === 'running' && timing && timing.duration > 1;
              }).length
            };
          });
          assert.ok(state.reduced, recipe.n + ' preview did not inherit reduced motion');
          assert.ok(state.visibleContent, recipe.n + ' hides content with reduced motion');
          assert.equal(state.moving, 0, recipe.n + ' keeps a non-essential animation running');
        }
        await reduced.close();
      } finally {
        await reducedContext.close();
      }
    });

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
    async function stageFrame(page) {
      const locator = page.locator('[data-res] [data-stage] iframe').first();
      await locator.waitFor({ state: 'attached' });
      const handle = await locator.elementHandle();
      const frame = handle && await handle.contentFrame();
      assert.ok(frame, 'isolated preview frame is missing');
      await frame.waitForLoadState('domcontentloaded');
      return frame;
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
      const exportedCss = Object.entries(files).filter(function (entry) { return /\.css$/i.test(entry[0]); }).map(function (entry) { return entry[1]; }).join('\n');
      assert.match(exportedCss, /prefers-reduced-motion\s*:\s*reduce/i, 'Creator export omits reduced-motion behavior');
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
      const frame = await stageFrame(alice);
      await frame.waitForFunction(function () { return document.getAnimations().some(function (animation) { return animation.playState === 'running'; }); }, null, { timeout: 3000, polling: 'raf' });
      const before = await frame.evaluate(function () { var animation = document.getAnimations().find(function (item) { return item.playState === 'running'; }); return animation && animation.currentTime; });
      assert.equal(typeof before, 'number', 'preview animation has no numeric timeline');
      await frame.waitForFunction(function (start) {
        var animation = document.getAnimations().find(function (item) { return item.playState === 'running'; });
        return Boolean(animation && typeof animation.currentTime === 'number' && animation.currentTime > start);
      }, before, { timeout: 2000, polling: 'raf' });
    });

    await check('AI-2 preview and export respect reduced motion', [generated], async function () {
      const reducedContext = await browser.newContext({ acceptDownloads: true, reducedMotion: 'reduce' });
      try {
        const reduced = await login(reducedContext, 'alice');
        const sourceResult = await alice.evaluate(function () { return CX.store.aiHistory()[0].result; });
        await reduced.goto(base + '/#ai'); await reduced.waitForSelector('#ai-resource');
        await reduced.selectOption('#ai-fw', 'html');
        await reduced.selectOption('#ai-resource', sourceResult.source.componentId);
        await reduced.fill('#ai-prompt', 'A professional animated hero section in #3B82F6');
        await reduced.click('[data-go]'); await reduced.waitForSelector('[data-res] [data-zip]');
        const frame = await stageFrame(reduced);
        await frame.waitForFunction(function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; });
        const state = await frame.evaluate(function () {
          return {
            visibleText: Boolean((document.body.textContent || '').trim()),
            reduced: matchMedia('(prefers-reduced-motion: reduce)').matches,
            computedAnimation: getComputedStyle(document.querySelector('.cl-ghero-blob') || document.body).animationName,
            reducedRules: Array.from(document.styleSheets).flatMap(function (sheet) { return Array.from(sheet.cssRules || []); }).filter(function (rule) { return /prefers-reduced-motion/.test(rule.conditionText || ''); }).map(function (rule) { return rule.cssText; }),
            moving: document.getAnimations().filter(function (animation) {
              var timing = animation.effect && animation.effect.getComputedTiming();
              return animation.playState === 'running' && timing && timing.duration > 1;
            }).map(function (animation) {
              var target = animation.effect && animation.effect.target;
              var timing = animation.effect && animation.effect.getComputedTiming();
              return { name: animation.animationName || '', target: target && (target.id || target.className || target.tagName), duration: timing && timing.duration };
            })
          };
        });
        assert.ok(state.visibleText, 'reduced-motion preview hides its content');
        assert.deepEqual(state.moving, [], 'non-essential preview animation continues with reduced motion: ' + JSON.stringify(state));
        const result = await reduced.evaluate(function () { return CX.store.aiHistory()[0].result; });
        assert.match(result.code.css, /prefers-reduced-motion\s*:\s*reduce/i, 'export source omits its reduced-motion fallback');
        const downloadPromise = reduced.waitForEvent('download'); await reduced.click('[data-res] [data-zip]');
        const files = unzip(fs.readFileSync(await (await downloadPromise).path()));
        const exportedCss = Object.entries(files).filter(function (entry) { return /\.css$/i.test(entry[0]); }).map(function (entry) { return entry[1]; }).join('\n');
        assert.match(exportedCss, /prefers-reduced-motion\s*:\s*reduce/i, 'downloaded implementation omits its reduced-motion fallback');

        await reduced.goto(base + '/#create');
        await reduced.locator('[data-creative-kit="signal-saas"] [data-choose-kit]').click();
        await reduced.fill('#cr-project-name', 'Reduced motion creator preview');
        await reduced.fill('#cr-business', 'Synthetic studio');
        await reduced.click('[data-create-project]'); await reduced.waitForSelector('[data-creative-editor]');
        const creatorLocator = reduced.locator('[data-creative-editor] [data-stage] iframe').first();
        await creatorLocator.waitFor({ state: 'attached' });
        const creatorHandle = await creatorLocator.elementHandle();
        const creatorFrame = creatorHandle && await creatorHandle.contentFrame();
        assert.ok(creatorFrame, 'Creator reduced-motion preview frame is missing');
        await creatorFrame.waitForFunction(function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; });
        const creatorState = await creatorFrame.evaluate(function () {
          return {
            visibleText: Boolean((document.body.textContent || '').trim()),
            moving: document.getAnimations().filter(function (animation) {
              var timing = animation.effect && animation.effect.getComputedTiming();
              return animation.playState === 'running' && timing && timing.duration > 1;
            }).length
          };
        });
        assert.ok(creatorState.visibleText, 'Creator reduced-motion preview hides its content');
        assert.equal(creatorState.moving, 0, 'Creator preview keeps non-essential animation running');
      } finally {
        await reducedContext.close();
      }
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
