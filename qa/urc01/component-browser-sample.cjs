'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { createHash, randomBytes } = require('node:crypto');
const { performance } = require('node:perf_hooks');

const [checkout, revision, out, idsArg, ...options] = process.argv.slice(2);
const creative = options.includes('--creative');
const interactions = options.includes('--interactions');
const preserveArchives = options.includes('--preserve-archives');
const narrow = options.includes('--narrow');
const profiles = [[390, 'light', 'no-preference'], [1440, 'dark', 'no-preference'], [390, 'midnight', 'reduce']];
if (narrow) profiles.unshift([320, 'light', 'no-preference']);
const { checkInteraction } = require('./component-interactions.cjs');
assert.ok(checkout && /^[a-f0-9]{40}$/.test(revision) && out && idsArg,
  'Usage: node component-browser-sample.cjs <clean checkout> <full SHA> <fresh evidence directory> <id,id,... or -> [--creative] [--interactions] [--preserve-archives] [--narrow]');
const root = path.resolve(checkout);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
assert.equal(git('rev-parse', 'HEAD'), revision);
assert.equal(git('status', '--porcelain'), '');
assert.equal(fs.existsSync(path.join(root, '.env')), false);
const ids = idsArg === '-' ? [] : [...new Set(idsArg.split(','))];
assert.ok(ids.length || creative);
assert.ok(ids.every(id => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)));
fs.mkdirSync(out);
if (preserveArchives) fs.mkdirSync(path.join(out, 'archives'));
const { chromium } = require(path.join(root, 'node_modules/playwright'));
const { readZip } = require(path.join(root, 'tools/quality/lib/zip-read.js'));
const { loadInventory } = require(path.join(root, 'tools/quality/lib/inventory.js'));
const inventory = new Map(loadInventory(root).components.map(component => [component.id, component]));
assert.ok(ids.every(id => inventory.has(id)), 'Unknown sample component');
const { measureRender } = require(path.join(root, 'tools/quality/lib/page-probe.js'));
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-cert-'));
for (const key of Object.keys(process.env)) if (key.startsWith('CODELY_')) delete process.env[key];
Object.assign(process.env, {
  CODELY_DATA_DIR: data, CODELY_DATA_ENVIRONMENT: 'synthetic', CODELY_AI_PROVIDER: 'none',
  CODELY_BETA: '0', HOST: '127.0.0.1', CODELY_TRUST_PROXY: '0',
});
const { server, auth, beta } = require(path.join(root, 'serve.js'));
assert.ok(!beta);
const { createAccount } = require(path.join(root, 'server/auth.js'));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
const samples = new Map();
let archive = new Map();
const exportServer = http.createServer((req, res) => {
  const key = new URL(req.url, 'http://127.0.0.1').pathname.slice(1);
  const content = archive.get(key);
  if (!content) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': types[path.extname(key)] || 'application/octet-stream' });
  res.end(content);
});
const report = {
  schemaVersion: 1, revision, browser: null, node: process.version, platform: os.platform(), arch: os.arch(),
  cpu: os.cpus()[0]?.model, logicalCpus: os.cpus().length, systemMemoryBytes: os.totalmem(),
  scope: { widths: [...new Set(profiles.map(([width]) => width))], repetitions: 3, themes: ['light', 'dark', 'midnight'],
    network: 'loopback only; remote requests recorded and blocked', directFile: 'untested by this HTTP probe' },
  rows: [], creative: [],
};
const limits = { previewStartupMs: 1500, iframeDecodedResourceBytes: 1_000_000, medianAnimationFrameMs: 34 };
report.investigationThresholds = limits;
const listen = srv => new Promise((resolve, reject) => {
  srv.once('error', reject).listen(0, '127.0.0.1', () => resolve('http://127.0.0.1:' + srv.address().port));
});
const sha = content => createHash('sha256').update(content).digest('hex');
const median = values => [...values].sort((a, b) => a - b)[Math.floor(values.length / 2)];

async function metrics(frame) {
  return frame.evaluate(async () => {
    const intervals = [];
    let last = performance.now();
    for (let i = 0; i < 12; i++) {
      await new Promise(resolve => requestAnimationFrame(resolve));
      const now = performance.now();
      intervals.push(now - last);
      last = now;
    }
    const resources = performance.getEntriesByType('resource');
    const animations = document.getAnimations();
    const running = animations.filter(animation => animation.playState === 'running');
    return {
      domNodes: document.querySelectorAll('*').length,
      decodedResourceBytes: resources.reduce((bytes, item) => bytes + item.decodedBodySize, 0),
      resourceRequests: resources.length,
      sampledHeapBytes: performance.memory?.usedJSHeapSize ?? null,
      runningAnimations: running.length,
      longRunningAnimations: running.filter(animation => animation.effect?.getComputedTiming().endTime > 5000).length,
      frameIntervalsMs: intervals.map(value => Math.round(value * 100) / 100),
    };
  });
}

async function measureCreative(page) {
  for (const [route, ready, play] of [
    ['create/unified', 'h1:has-text("All creative tools")', null],
    ['create/motion', '.cx-st-motion [data-play]', '[data-play]'],
    ['create/director', '.cx-st-dir-preview .dir-hero', null],
  ]) {
    for (const [width, reducedMotion] of [[1440, 'no-preference'], [390, 'reduce']]) {
      const row = { route, width, reducedMotion, startup: [] };
      report.creative.push(row);
      try {
        await page.setViewportSize({ width, height: 900 });
        await page.emulateMedia({ reducedMotion });
        for (let i = 0; i < 3; i++) {
          await page.evaluate(() => { location.hash = 'home'; });
          await page.locator('.cx-hero').waitFor();
          const t = performance.now();
          await page.evaluate(route => { location.hash = route; }, route);
          await page.locator(ready).first().waitFor();
          row.startup.push(Math.round(performance.now() - t));
          if (i === 2) {
            if (play) await page.locator(play).first().click();
            row.runtime = await metrics(page);
            row.medianStartupMs = median(row.startup);
            row.framePacingMs = median(row.runtime.frameIntervalsMs.slice(1));
            await page.evaluate(() => { location.hash = 'home'; });
            await page.locator(ready).first().waitFor({ state: 'detached' });
            row.surfaceDetached = true;
          }
        }
      } catch (error) {
        row.blocked = error.message.split('\n')[0];
      }
    }
  }
}

async function run() {
  const appOrigin = await listen(server);
  const exportOrigin = await listen(exportServer);
  const email = 'certification@synthetic.example';
  const password = randomBytes(18).toString('base64url');
  await createAccount(auth.store, email, password, 'user', 'Synthetic component QA');
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  report.browser = browser.version();
  try {
    const context = await browser.newContext({ acceptDownloads: true, viewport: { width: 1440, height: 900 } });
    let requests = [];
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      if ([appOrigin, exportOrigin].includes(url.origin) || ['data:', 'blob:', 'about:'].includes(url.protocol)) return route.continue();
      requests.push(url.origin);
      return route.abort();
    });
    const page = await context.newPage();
    page.setDefaultTimeout(8000);
    await page.addInitScript(() => { if (self === top) localStorage.setItem('codely-intro-seen', 'true'); });
    await page.goto(appOrigin + '/#home');
    await page.locator('#au-email').fill(email);
    await page.locator('#au-pass').fill(password);
    await page.locator('button[type=submit]').click();
    await page.locator('#fab').waitFor();
    await page.waitForFunction(() => window.CX?.reg?.byId);
    for (const id of ids) {
      requests = [];
      const component = inventory.get(id);
      const row = { id, category: component.category, fingerprint: component.fingerprint.sha256, status: 'measured', startup: [], profiles: [], failures: [], export: null };
      report.rows.push(row);
      try {
        await page.waitForFunction(() => window.CX?.reg?.byId);
        const name = await page.evaluate(id => window.CX.reg.byId[id]?.name, id);
        assert.ok(name, 'Component missing from the runtime registry');
        const stage = page.locator('[data-stage] iframe').first();
        const visit = async () => {
          const start = performance.now();
          await page.evaluate(id => { location.hash = 'component/' + id; }, id);
          await page.getByRole('heading', { level: 1, name, exact: true }).waitFor();
          await stage.waitFor();
          const handle = await stage.elementHandle();
          const frame = await handle.contentFrame();
          await frame.waitForFunction(() => document.body?.childElementCount && location.href === 'about:srcdoc');
          return { frame, handle, ms: Math.round(performance.now() - start) };
        };
        await page.setViewportSize({ width: 1440, height: 900 });
        for (let i = 0; i < 3; i++) {
          const visitResult = await visit();
          row.startup.push(visitResult.ms);
          if (i === 2) {
            row.sandbox = await stage.getAttribute('sandbox');
            row.previewCsp = Boolean(await visitResult.frame.locator('meta[http-equiv="Content-Security-Policy"]').count());
            if (!row.previewCsp || row.sandbox === null || row.sandbox.split(/\s+/).includes('allow-same-origin')) row.failures.push('Sandbox or CSP requirement failed');
            row.runtime = await metrics(visitResult.frame);
          }
          await page.evaluate(() => { location.hash = 'home'; });
          await visitResult.handle.waitForElementState('hidden');
          row.previewFrameDetached = visitResult.frame.isDetached();
          if (!row.previewFrameDetached) row.failures.push('Preview frame remained mounted after route exit');
          await visitResult.handle.dispose();
        }
        for (const [width, theme, reducedMotion] of profiles) {
          await page.setViewportSize({ width, height: 900 });
          await page.emulateMedia({ reducedMotion });
          await page.evaluate(theme => localStorage.setItem('codely-theme', theme), theme);
          await page.reload({ waitUntil: 'domcontentloaded' });
          const { frame, handle } = await visit();
          const profile = { width, theme: await page.locator('html').getAttribute('data-theme'), reducedMotion,
            measurements: await frame.evaluate(measureRender, { motion: true, contrast: true, contrastMin: 4.5 }) };
          if (profile.theme !== theme) row.failures.push('Requested theme was not applied');
          const file = id + '-' + width + '-' + theme + '.png';
          await stage.screenshot({ path: path.join(out, file), timeout: 8000 });
          profile.screenshot = file;
          row.profiles.push(profile);
          if (interactions && reducedMotion === 'no-preference') {
            profile.interaction = await checkInteraction(id, frame);
          }
          await handle.dispose();
        }
        const accent = page.locator('#cx-c-accent');
        const customized = await accent.isVisible();
        if (customized) await accent.fill('#ff3366');
        const [download] = await Promise.all([page.waitForEvent('download'), page.locator('[data-zip]').click()]);
        const bytes = fs.readFileSync(await download.path());
        if (preserveArchives) fs.writeFileSync(path.join(out, 'archives', id + '.zip'), bytes);
        const entries = readZip(bytes);
        assert.ok(entries.every(entry => entry.crcOk), 'Archive CRC failure');
        archive = new Map(entries.map(entry => [entry.path, entry.content]));
        const index = entries.find(entry => /(?:^|\/)html\/index\.html$/.test(entry.path))
          || entries.find(entry => entry.path === 'index.html');
        assert.ok(index, 'Standalone HTML entry missing from ZIP');
        assert.ok(entries.some(entry => /(?:^|\/)README\.md$/i.test(entry.path) && entry.content.length > 100),
          'Export setup README missing or empty');
        const htmlPrefix = index.path.slice(0, -'index.html'.length);
        const color = /#ff3366|rgba?\(255\s*,\s*51\s*,\s*102/i;
        const matchesColor = files => files.some(file => color.test(file.content.toString('utf8')));
        row.export = { archiveSha256: sha(bytes), entries: entries.map(entry => ({ path: entry.path, sha256: sha(entry.content), bytes: entry.content.length })),
          customized, htmlCustomization: customized ? matchesColor(entries.filter(entry => entry.path.startsWith(htmlPrefix))) : null,
          tailwindCustomization: customized && entries.some(entry => /(?:^|\/)tailwind\//i.test(entry.path))
            ? matchesColor(entries.filter(entry => /(?:^|\/)tailwind\//i.test(entry.path))) : null,
          directFile: 'not-tested', profiles: [] };
        if (row.export.htmlCustomization === false || row.export.tailwindCustomization === false) row.failures.push('Export lost selected accent');
        const standalone = await context.newPage();
        const errors = [], missing = [];
        standalone.on('pageerror', error => errors.push(error.message.split('\n')[0]));
        standalone.on('response', response => { if (response.status() >= 400) missing.push(new URL(response.url()).pathname); });
        try {
          for (const width of [390, 1440]) {
            await standalone.setViewportSize({ width, height: 900 });
            const navigation = await standalone.goto(exportOrigin + '/' + index.path, { waitUntil: 'load' });
            const rendered = await standalone.evaluate(measureRender, {});
            const interaction = interactions ? await checkInteraction(id, standalone) : null;
            row.export.profiles.push({ width, status: navigation.status(), overflowCssPx: Math.max(0, rendered.scrollWidth - rendered.vw),
              visibleArea: rendered.maxVisibleArea, errors: errors.splice(0), failedAssets: missing.splice(0),
              ...(interaction ? { interaction } : {}) });
          }
        } finally { await standalone.close(); archive = new Map(); }
        for (const profile of row.export.profiles) if (profile.status !== 200 || !profile.visibleArea || profile.errors.length || profile.failedAssets.length) row.failures.push('Standalone HTTP visual, runtime or asset check failed at ' + profile.width + 'px');
        const medianStartup = median(row.startup);
        const medianAnimationFrame = median(row.runtime.frameIntervalsMs.slice(1));
        row.investigate = {
          startup: medianStartup > limits.previewStartupMs,
          resources: row.runtime.decodedResourceBytes > limits.iframeDecodedResourceBytes,
          framePacing: medianAnimationFrame > limits.medianAnimationFrameMs,
        };
        samples.set(id, medianStartup);
      } catch (error) {
        row.status = error.name === 'AssertionError' ? 'failed' : 'blocked';
        row.failures.push(error.message.split('\n')[0]);
      }
      if (row.failures.length && row.status === 'measured') row.status = 'failed';
      row.blockedExternalOrigins = [...new Set(requests)].sort();
      await page.evaluate(() => { location.hash = 'home'; });
    }
    if (creative) await measureCreative(page);
  } finally { await browser.close(); }
}

run().catch(error => {
  report.failure = error.message;
  process.exitCode = 1;
}).finally(async () => {
  for (const srv of [server, exportServer]) if (srv.listening) await new Promise(resolve => srv.close(resolve));
  fs.rmSync(data, { recursive: true, force: true });
  report.medianStartupById = Object.fromEntries(samples);
  fs.writeFileSync(path.join(out, 'http-browser-sample.json'), JSON.stringify(report, null, 2) + '\n');
  if (report.rows.some(row => row.status !== 'measured') || report.creative.some(row => row.blocked)) process.exitCode = 1;
});
