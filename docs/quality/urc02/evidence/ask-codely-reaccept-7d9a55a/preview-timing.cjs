'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { randomBytes } = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const [checkoutArg, expectedSha, reportArg] = process.argv.slice(2);
if (!checkoutArg || !/^[0-9a-f]{40}$/.test(expectedSha || '') || !reportArg) {
  console.error('Usage: node browser-gates.cjs <candidate checkout> <full SHA> <report.json>');
  process.exit(2);
}
const root = path.resolve(checkoutArg);
const output = path.resolve(reportArg);
const git = (...args) => execFileSync('git', ['-C', root, ...args], { encoding: 'utf8' }).trim();
const revision = git('rev-parse', 'HEAD');
assert.equal(revision, expectedSha, 'Checkout HEAD does not match requested SHA');
assert.equal(git('status', '--porcelain', '--untracked-files=no'), '', 'Candidate has tracked changes');
assert.ok(!fs.existsSync(path.join(root, '.env')), 'Use an isolated checkout without a local .env file');
const { chromium } = require(path.join(root, 'node_modules/playwright'));
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-urc01-'));
for (const key of Object.keys(process.env)) {
  if (key.startsWith('CODELY_')) delete process.env[key];
}
Object.assign(process.env, {
  HOST: '127.0.0.1', CODELY_BETA: '0', CODELY_DATA_DIR: data,
  CODELY_DATA_ENVIRONMENT: 'synthetic', CODELY_AI_PROVIDER: 'none',
  CODELY_COOKIE_SECURE: 'auto', CODELY_ALLOW_SIGNUP: '1', CODELY_TRUST_PROXY: '0',
});

const report = { revision, environment: 'isolated Cloud loopback, synthetic accounts, beta off', gates: [] };
const timeout = 30000;
let browser;
let server;

async function gate(id, callback) {
  const entry = { id, status: 'PASS', observations: [] };
  report.gates.push(entry);
  try {
    await callback(entry.observations);
  } catch (error) {
    entry.status = error.name === 'AssertionError' ? 'FAIL' : 'BLOCKED';
    entry.reason = error.message.split('\n')[0];
  }
}

async function run() {
  const app = require(path.join(root, 'serve.js'));
  const { createAccount } = require(path.join(root, 'server/auth.js'));
  assert.ok(!app.beta, 'UI probes must run outside beta mode');
  server = app.server;
  const password = randomBytes(24).toString('base64url');
  for (const role of ['user', 'admin']) {
    await createAccount(app.auth.store, role + '@synthetic.example', password, role, 'URC ' + role);
  }
  for (let i = 0; i < 21; i++) {
    await createAccount(app.auth.store, 'pagination-' + i + '@synthetic.example', password, 'user', 'URC record ' + i);
  }
  await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  report.loopback = base;
  browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  report.browser = browser.version();

  async function withPage(role, callback) {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
    try {
      await context.route('**/*', route => {
        const url = new URL(route.request().url());
        return url.origin === base || ['data:', 'blob:', 'about:'].includes(url.protocol) ? route.continue() : route.abort();
      });
      await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: base });
      const page = await context.newPage();
      page.setDefaultTimeout(timeout);
      await page.addInitScript(() => {
        if (self === top) localStorage.setItem('codely-intro-seen', 'true');
      });
      const go = route => page.goto(base + '/#' + route, { waitUntil: 'domcontentloaded' });
      await go(role === 'admin' ? 'admin' : 'home');
      await page.locator('#au-email').fill(role + '@synthetic.example');
      await page.locator('#au-pass').fill(password);
      await page.locator('button[type=submit]').click();
      await page.locator('#fab').waitFor();
      await callback(page, go);
    } finally {
      await context.close();
    }
  }

  report.pid = process.pid;
  for (let sample = 1; sample <= 5; sample++) {
    await gate('preview-readiness-' + sample, observations => withPage('user', async (page, go) => {
      await page.evaluate(() => {
        window.qaPreviewTiming = {};
        const read = () => {
          const timing = window.qaPreviewTiming;
          if (!timing.start) return;
          const frame = document.querySelector('.rprev iframe');
          if (frame && timing.frameMs == null) timing.frameMs = performance.now() - timing.start;
          if (frame?.getAttribute('srcdoc') && timing.srcdocMs == null) timing.srcdocMs = performance.now() - timing.start;
        };
        new MutationObserver(read).observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:['srcdoc']});
      });
      await page.evaluate(() => {window.qaPreviewTiming.start=performance.now();});
      await go('cat/buttons');
      const fixedDelay = page.waitForTimeout(900).then(async () => page.evaluate(() =>
        /Content-Security-Policy/.test(document.querySelector('.rprev iframe')?.srcdoc || '')
      ));
      const frame = page.locator('.rprev iframe').first();
      const csp = await frame.contentFrame().locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
      const readyMs = await page.evaluate(() => performance.now() - window.qaPreviewTiming.start);
      const sandbox = await frame.getAttribute('sandbox');
      const timing = await page.evaluate(() => window.qaPreviewTiming);
      observations.push({...timing,readyMs,fixedDelayPass:await fixedDelay,sandbox,csp});
      assert.ok(sandbox && !sandbox.split(/\s+/).includes('allow-same-origin'));
      for (const directive of ['default-src','connect-src','form-action','base-uri']) {
        assert.ok(csp.split(';').map(s=>s.trim()).includes(directive + " 'none'"));
      }
    }));
  }

}

run().catch(error => { report.infrastructureError = error.message.split('\n')[0]; }).finally(async () => {
  try {
    if (browser) await browser.close();
    if (server?.listening) await new Promise(resolve => server.close(resolve));
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
    for (const result of report.gates) console.log(result.status, result.id, result.reason || '');
    if (report.infrastructureError) console.error(report.infrastructureError);
    process.exitCode = report.infrastructureError || report.gates.some(x => x.status !== 'PASS') ? 1 : 0;
  } finally {
    fs.rmSync(data, { recursive: true, force: true });
  }
});
