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
const timeout = 12000;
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

  await gate('admin-mobile-document-search-pagination', measurements => withPage('admin', async (page, go) => {
    await go('admin');
    const pager = page.locator('[data-account-pager]');
    await pager.waitFor();
    await page.locator('[data-account-next]').click();
    await page.locator('[data-account-page]').filter({ hasText: /Page 2 of/ }).waitFor();
    await page.locator('[data-account-prev]').click();
    await page.locator('[data-account-page]').filter({ hasText: /Page 1 of/ }).waitFor();
    for (const width of [320, 360, 390]) {
      await page.setViewportSize({ width, height: 844 });
      measurements.push(await page.evaluate(() => {
        const search = document.querySelector('[data-account-search]');
        const pager = document.querySelector('[data-account-pager]');
        return { width: innerWidth, document: document.documentElement.scrollWidth,
          search: search.scrollWidth - search.clientWidth, pager: pager.scrollWidth - pager.clientWidth };
      }));
    }
    assert.ok(measurements.every(x => x.document <= x.width && x.search <= 0 && x.pager <= 0),
      'Document, search, or pagination overflows at a tested mobile width');
  }));

  await gate('legacy-preview-csp-after-srcdoc-ready', observations => withPage('user', async (page, go) => {
    await go('cat/buttons');
    const frame = page.locator('.rprev iframe').first();
    await frame.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => Boolean(document.querySelector('.rprev iframe')?.getAttribute('srcdoc')));
    const sandbox = await frame.getAttribute('sandbox');
    const source = await frame.getAttribute('srcdoc');
    const csp = await frame.contentFrame().locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    observations.push({ sandbox, sourceLength: source.length, csp });
    assert.ok(sandbox !== null && !sandbox.split(/\s+/).includes('allow-same-origin'), 'Preview must have an opaque origin');
    for (const directive of ['default-src', 'connect-src', 'form-action', 'base-uri']) {
      const entry = csp.split(';').map(part => part.trim()).find(part => part.split(/\s+/)[0] === directive);
      assert.equal(entry, directive + " 'none'", 'Preview CSP must forbid ' + directive);
    }
  }));

  await gate('subscription-navigation-and-detail-branding', observations => withPage('user', async (page, go) => {
    await go('home');
    await page.locator('.cx-hero').waitFor();
    const pricingLinks = await page.locator('a[href="#pricing"]:visible').count();
    await go('pricing');
    await page.waitForFunction(() => Boolean(document.querySelector('h1')?.textContent.trim()));
    const pricingHeading = await page.locator('h1').first().innerText();
    await go('component/highlighted-pricing-card');
    await page.locator('.cx-detail-h').waitFor();
    const freeBadges = await page.locator('.cx-detail-h').getByText('Free', { exact: true }).count();
    observations.push({ pricingLinks, pricingHeading, freeBadges });
    assert.equal(pricingLinks, 0, 'Home exposes a legacy pricing link');
    assert.doesNotMatch(pricingHeading, /free while codely grows|pricing plans|choose (your|a) plan/i);
    assert.equal(freeBadges, 0, 'Component detail still advertises a Free tier');
  }));

  await gate('customized-copy-and-tailwind-zip', observations => withPage('user', async (page, go) => {
    await go('component/highlighted-pricing-card');
    const color = '#ff3366';
    await page.locator('#cx-c-accent').fill(color);
    const codePanel = page.locator('[data-code]');
    const copyAll = page.getByRole('button', { name: /copy all|copy component/i }).first();
    if (await copyAll.isVisible()) await copyAll.click();
    else {
      // Accept an implementation that routes the default Copy action to the changed file.
      await codePanel.getByRole('button', { name: 'Copy', exact: true }).first().click();
    }
    const clipboard = await page.evaluate(() => navigator.clipboard.readText());
    const archive = path.join(data, 'component.zip');
    const [download] = await Promise.all([page.waitForEvent('download'), page.locator('[data-zip]').click()]);
    await download.saveAs(archive);
    const entries = execFileSync('unzip', ['-Z1', archive], { encoding: 'utf8' }).trim().split(/\r?\n/);
    const htmlCss = entries.find(x => /\/html\/style\.css$/.test(x));
    const tailwind = entries.find(x => /\/tailwind\/[^/]+\.html$/.test(x));
    assert.ok(htmlCss && tailwind, 'Supported HTML and Tailwind exports must remain in this fixture ZIP');
    const readMember = name => execFileSync('unzip', ['-p', archive, name], { encoding: 'utf8' });
    const containsColor = source => /ff3366|rgb\(\s*255[,\s]+51[,\s]+102\s*\)/i.test(source);
    const snapshot = { customizedClipboard: containsColor(clipboard), customizedHtmlCss: containsColor(readMember(htmlCss)),
      customizedTailwind: containsColor(readMember(tailwind)) };
    observations.push(snapshot);
    assert.ok(snapshot.customizedClipboard && snapshot.customizedHtmlCss && snapshot.customizedTailwind,
      'Selected customization was lost in clipboard, standard CSS ZIP, or Tailwind ZIP');
  }));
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
