'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { randomBytes, createHash } = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { performance } = require('node:perf_hooks');

const [checkout, revision, output, scope] = process.argv.slice(2);
assert.ok(checkout && /^[a-f0-9]{40}$/.test(revision) && output);
const root = path.resolve(checkout);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
assert.equal(git('rev-parse', 'HEAD'), revision);
assert.equal(git('status', '--porcelain', '--untracked-files=no'), '');
assert.equal(fs.existsSync(path.join(root, '.env')), false);

const { chromium } = require(path.join(root, 'node_modules/playwright'));
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'cq-'));
for (const key of Object.keys(process.env)) if (key.startsWith('CODELY_')) delete process.env[key];
Object.assign(process.env, { CODELY_DATA_DIR: data, CODELY_DATA_ENVIRONMENT: 'synthetic',
  CODELY_AI_PROVIDER: 'none', CODELY_BETA: '0', CODELY_TRUST_PROXY: '0', HOST: '127.0.0.1' });
const { server, auth, beta } = require(path.join(root, 'serve.js'));
const { createAccount } = require(path.join(root, 'server/auth.js'));
assert.ok(!beta);
let html = '';
const standalone = http.createServer((request, response) => {
  response.writeHead(request.url === '/' ? 200 : 404, { 'Content-Type': 'text/html; charset=utf-8' });
  response.end(request.url === '/' ? html : '');
});
const listen = server => new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1',
  () => resolve('http://127.0.0.1:' + server.address().port)));
const report = { revision, node: process.version, platform: process.platform, cpu: os.cpus()[0]?.model,
  browser: null, routes: {}, exports: {}, checks: [], browserErrors: [] };
const checks = report.checks;
async function check(name, fn) {
  try { checks.push({ name, state: 'pass', result: await fn() }); }
  catch (error) { checks.push({ name, state: 'fail', reason: error.message.replace(/\s+/g, ' ').slice(0, 420) }); }
}

async function run() {
  const origin = await listen(server);
  const files = await listen(standalone);
  const password = randomBytes(20).toString('base64url');
  const accounts = ['owner', 'other'];
  for (const name of accounts) await createAccount(auth.store, name + '@example.test', password, 'user', 'Synthetic QA');
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  report.browser = browser.version();
  try {
    async function context() {
      const ctx = await browser.newContext({ acceptDownloads: true, viewport: { width: 1440, height: 900 } });
      await ctx.route('**/*', route => {
        const url = new URL(route.request().url());
        return [origin, files].includes(url.origin) || /^(about:|data:|blob:)$/.test(url.protocol) ? route.continue() : route.abort();
      });
      return ctx;
    }
    async function signIn(ctx, name) {
      const page = await ctx.newPage();
      page.setDefaultTimeout(6500);
      await page.addInitScript(() => { if (self === top) localStorage.setItem('codely-intro-seen', 'true'); });
      await page.goto(origin + '/#home', { waitUntil: 'domcontentloaded' });
      await page.locator('#au-email').fill(name + '@example.test');
      await page.locator('#au-pass').fill(password);
      await page.locator('button[type=submit]').click();
      await page.locator('.cx-hero').waitFor();
      page.on('pageerror', error => report.browserErrors.push(error.message));
      return page;
    }
    const ctx = await context();
    const page = await signIn(ctx, accounts[0]);
    const go = hash => page.evaluate(hash => { location.hash = hash; }, hash);
    const feature = await page.evaluate(() => ({
      inheritance: typeof window.CodelyGenome?.link === 'function',
      atlas: typeof window.CX?.views?.['create/atlas'] === 'function',
    }));
    const live = !['--genome-only', '--perf-only'].includes(scope) && fs.existsSync(path.join(root, 'tests/e2e-c2050.js'));
    const title = page.locator('.cx-hero');
    for (let i = 0; i < 3; i++) {
      const start = performance.now();
      await page.reload({ waitUntil: 'domcontentloaded' });
      await title.waitFor();
      report.routes.home ??= [];
      report.routes.home.push(await page.evaluate(ms => ({
        readyMs: Math.round(ms),
        decodedJsBytes: performance.getEntriesByType('resource').filter(resource => /\.js(?:\?|$)/.test(resource.name))
          .reduce((sum, resource) => sum + resource.decodedBodySize, 0),
        heapBytes: performance.memory?.usedJSHeapSize ?? null,
      }), performance.now() - start));
    }
    for (const [route, ready] of [['create/studio', 'h1'], ['create/atlas', '[class*="cx-st-atlas-sec"]'],
      ['create/director', '.dir-hero'], ['create/2050', '.cx-st-2050-intro']]) {
      await check('route:' + route, async () => {
        report.routes[route] = [];
        for (let trial = 0; trial < 3; trial++) {
          await go('home'); await title.waitFor();
          const started = performance.now();
          await go(route);
          await title.waitFor({ state: 'detached' });
          await page.locator(ready).first().waitFor();
          report.routes[route].push(Math.round(performance.now() - started));
        }
        return { route: new URL(page.url()).hash };
      });
    }

    if (scope === '--perf-only') {
      for (const tool of ['gradient', 'background']) {
        await go('home'); await title.waitFor();
        const from = await page.title();
        await go('create/' + tool);
        await page.waitForFunction(from => document.title !== from, from);
        report.routes[tool + '-client-navigation'] = {
          title: await page.title(), error: (await page.locator('#app .cx-404 pre').allTextContents())[0] || null,
        };
      }
      if (fs.existsSync(path.join(root, 'tests/e2e-c2050.js'))) {
        report.previewPerformance = [];
        for (const id of ['echo', 'monolith', 'chronos']) {
          await go('home'); await title.waitFor();
          const start = performance.now();
          await go('create/2050?x=' + id);
          const locator = page.locator('.cx-st-2050-iframe').first();
          await locator.waitFor();
          const frame = await (await locator.elementHandle()).contentFrame();
          await frame.waitForFunction(() => !!window.C2050);
          const ready = Math.round(performance.now() - start);
          const data = await frame.evaluate(async () => {
            const rafMs = [];
            let last = performance.now();
            for (let i = 0; i < 13; i++) {
              const now = await new Promise(requestAnimationFrame);
              rafMs.push(now - last);
              last = now;
            }
            return { rafMs: rafMs.slice(1), heapBytes: performance.memory?.usedJSHeapSize ?? null };
          });
          await go('home'); await title.waitFor();
          report.previewPerformance.push({ id, readyMs: ready, ...data, frameDetached: frame.isDetached() });
        }
      }
    }

    if (feature.inheritance && !['--live-only', '--perf-only'].includes(scope)) {
      await check('studio-primary-and-legacy-links', async () => {
        const entries = page.locator('.sb a[data-v^="create/"]');
        assert.deepEqual(await entries.evaluateAll(links => links.map(link => link.getAttribute('href'))), ['#create/studio']);
        const deepLinks = ['gradient','background','motion','director','2050','atlas','reference','unified','packs','saved'];
        const routeChecks = [];
        report.studioDeepLinks = routeChecks;
        for (const tool of deepLinks) {
          await go('home');
          await title.waitFor();
          const fromTitle = await page.title();
          await go('create/' + tool);
          await page.waitForFunction(fromTitle => document.title !== fromTitle && !document.querySelector('.cx-hero'), fromTitle);
          routeChecks.push({ tool, title: await page.title(), errorBoundary: (await page.locator('#app .cx-404 pre').allTextContents())[0] || null,
            active: await page.locator('.sb a[data-v="create/studio"]').evaluate(link => link.classList.contains('on')) });
        }
        assert.deepEqual(routeChecks.filter(row => row.tool !== 'saved' && !row.active).map(row => row.tool), []);
        return { count: deepLinks.length };
      });
      await check('studio-keyboard-entry-mobile-desktop', async () => {
        const result = [];
        for (const [width, theme] of [[1440, 'light'], [390, 'dark']]) {
          await page.setViewportSize({ width, height: 900 });
          await go('home');
          await page.evaluate(theme => localStorage.setItem('codely-theme', theme), theme);
          await page.reload();
          const burger = page.locator('#burger');
          if (await burger.getAttribute('aria-expanded') === 'false') await burger.press('Enter');
          const link = page.locator('.sb a[data-v="create/studio"]');
          await link.waitFor();
          await link.focus();
          assert.ok(await link.evaluate(node => node === document.activeElement));
          await link.press('Enter');
          await page.waitForURL(/#create\/studio$/);
          assert.equal(await page.locator('html').getAttribute('data-theme'), theme);
          result.push({ width, theme, focusAfterNavigation: await page.evaluate(() => document.activeElement?.id || document.activeElement?.tagName) });
        }
        await page.setViewportSize({ width: 1440, height: 900 });
        return result;
      });
      await check('atlas-kit-load-save-download', async () => {
        const kit = await page.evaluate(() => window.CX.store.saveBrandKit({ name: 'QA Genome Seed',
          colors: { primary: '#335577', accent: '#3a8877' },
          motion: { duration: 660, easing: 'ease-out', distance: 22, stagger: 55, reduced: 'fade' },
          type: { base: 18, ratio: 1.25, lineHeight: 1.55 } }));
        await go('create/atlas');
        await page.getByRole('button', { name: 'Brand Kits', exact: true }).click();
        const kitCard = page.getByText('QA Genome Seed', { exact: true });
        await kitCard.click();
        const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export Genome JSON' }).click()]);
        const genome = JSON.parse(fs.readFileSync(await file.path(), 'utf8'));
        assert.equal(genome.version, 2);
        assert.equal(genome.motion.duration, 660);
        assert.equal(genome.type.base, 18);
        await page.getByRole('button', { name: 'Save as new kit' }).click();
        const saved = await page.evaluate(() => window.CX.store.brandKits().find(kit => kit.name === 'Atlas design'));
        assert.equal(saved.motion.duration, 660);
        assert.equal(saved.type.base, 18);
        await page.reload();
        await page.getByRole('button', { name: 'Brand Kits', exact: true }).click();
        await page.getByText('Atlas design', { exact: true }).waitFor();
        assert.ok(await page.getByText('Unsupported properties', { exact: true }).isVisible());
        const second = await context();
        try {
          const unrelated = await signIn(second, accounts[1]);
          assert.equal(await unrelated.evaluate(name => window.CX.store.brandKits().some(kit => kit.name === name), kit.name), false);
        } finally { await second.close(); }
        return { version: genome.version, exportedMotionDuration: genome.motion.duration, exportedTypeBase: genome.type.base };
      });
    }

    if (live) for (const id of ['echo', 'monolith', 'chronos']) {
      let liveFrame;
      const iframe = page.locator('.cx-st-2050-iframe').first();
      await check(id + ':responsive-keyboard-motion', async () => {
        const runs = [];
        for (const width of [1440, 390]) {
          await page.setViewportSize({ width, height: 900 });
          await page.emulateMedia({ reducedMotion: width === 390 ? 'reduce' : 'no-preference' });
          await go('home'); await title.waitFor();
          const start = performance.now();
          await go('create/2050?x=' + id);
          await iframe.waitFor();
          const handle = await iframe.elementHandle();
          const frame = await handle.contentFrame();
          await frame.waitForFunction(() => !!window.C2050);
          const ready = Math.round(performance.now() - start);
          assert.equal(await iframe.getAttribute('sandbox'), 'allow-scripts');
          const profile = await frame.evaluate(() => ({
            viewport: innerWidth, scroll: document.documentElement.scrollWidth,
            reduced: document.documentElement.classList.contains('c2050-reduced'),
            heap: performance.memory?.usedJSHeapSize ?? null,
          }));
          runs.push({ width, ready, ...profile });
          assert.ok(profile.scroll <= profile.viewport + 1, JSON.stringify(profile));
          assert.equal(profile.reduced, width === 390);
          const control = id === 'echo' ? '#play' : id === 'monolith' ? '#clock' : '#gridBtn';
          const input = frame.locator(control);
          await input.focus();
          assert.ok(await input.evaluate(element => element === document.activeElement));
          if (id === 'echo') {
            assert.equal(await frame.evaluate(() => window.__echo.isPlaying()), false);
            await input.press('Enter');
            await frame.waitForFunction(() => window.__echo.isPlaying());
            await frame.locator('#vol').press('ArrowLeft');
            await frame.locator('#mute').press('Space');
            assert.equal(await frame.locator('#mute').getAttribute('aria-pressed'), 'true');
            await input.press('Enter');
            await frame.waitForFunction(() => !window.__echo.isPlaying());
          } else if (id === 'monolith') {
            await input.press('Home');
            await input.press('ArrowRight');
            await frame.locator('#follow').waitFor();
          } else {
            await input.press('Space');
            assert.equal(await input.getAttribute('aria-pressed'), 'true');
          }
          liveFrame = frame;
        }
        return runs;
      });
      await check(id + ':persist-download-playground', async () => {
        const name = 'QA ' + id;
        await page.setViewportSize({ width: 1440, height: 900 });
        await go('create/2050?x=' + id);
        const field = page.locator('#c2050-t-Sitename');
        await field.fill(name);
        await page.waitForFunction(name => Object.keys(localStorage).some(key => (localStorage.getItem(key) || '').includes(name)), name);
        await page.reload();
        await field.waitFor();
        assert.equal(await field.inputValue(), name);
        const openExports = async () => {
          await page.getByRole('button', { name: 'Export', exact: true }).click();
          await page.locator('.cx-dialog [data-x="more"]').click();
        };
        await openExports();
        const [download] = await Promise.all([page.waitForEvent('download'), page.getByText('Download live demo (HTML)', { exact: true }).click()]);
        html = fs.readFileSync(await download.path(), 'utf8');
        const preview = await ctx.newPage();
        let label;
        try {
          await preview.goto(files + '/');
          await preview.waitForFunction(() => !!window.C2050);
          label = await preview.locator('[data-c2050-name]').first().textContent();
          if (id === 'echo') assert.equal(await preview.evaluate(() => window.__echo.isPlaying()), false);
        } finally { await preview.close(); }
        report.exports[id] = { bytes: Buffer.byteLength(html), sha256: createHash('sha256').update(html).digest('hex'),
          expectedName: name, renderedStandaloneName: label, standaloneNameApplied: label === name };
        checks.push({ name: id + ':standalone-name', state: label === name ? 'pass' : 'fail',
          result: { expected: name, observed: label } });
        await page.getByText('Open in Playground', { exact: true }).click();
        await page.waitForURL(/#playground/);
        const dialog = page.locator('.cx-dialog:visible').first();
        const leftOpen = await dialog.isVisible();
        report.exports[id].playgroundDialogRemainedOpen = leftOpen;
        if (leftOpen) await page.keyboard.press('Escape');
        await page.locator('[data-stage] iframe').waitFor();
        const playground = await page.locator('[data-stage] iframe').first().elementHandle();
        const frame = await playground.contentFrame();
        await frame.waitForFunction(() => !!window.C2050);
        const transferredName = await frame.locator('[data-c2050-name]').first().textContent();
        report.exports[id].playgroundName = transferredName;
        assert.equal(transferredName, name);
        assert.ok(!liveFrame || liveFrame.isDetached());
        return { bytes: Buffer.byteLength(html), sha256: createHash('sha256').update(html).digest('hex') };
      });
      if (await page.locator('.cx-dialog:visible').first().isVisible()) await page.keyboard.press('Escape');
      await go('home');
      await title.waitFor();
    }
  } finally { await browser.close(); }
}

run().catch(error => { report.failure = error.message; process.exitCode = 1; }).finally(async () => {
  for (const listener of [server, standalone]) if (listener.listening) await new Promise(resolve => listener.close(resolve));
  fs.rmSync(data, { recursive: true, force: true });
  fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
  if (checks.some(row => row.state === 'fail') || report.browserErrors.length) process.exitCode = 1;
});
