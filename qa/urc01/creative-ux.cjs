'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { randomBytes } = require('node:crypto');

const [checkout, expectedSha, output] = process.argv.slice(2);
assert.ok(checkout && /^[a-f0-9]{40}$/.test(expectedSha) && output,
  'Usage: node creative-ux.cjs <clean checkout> <full SHA> <report.json>');
const root = path.resolve(checkout);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
assert.equal(git('rev-parse', 'HEAD'), expectedSha);
assert.equal(git('status', '--porcelain'), '');
assert.equal(fs.existsSync(path.join(root, '.env')), false);
const { chromium } = require(path.join(root, 'node_modules/playwright'));

const data = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-ux-'));
Object.assign(process.env, {
  CODELY_DATA_DIR: data,
  CODELY_DATA_ENVIRONMENT: 'synthetic',
  CODELY_AI_PROVIDER: 'none',
  CODELY_BETA: '0',
  HOST: '127.0.0.1',
});

const report = { revision: expectedSha, chromium: null, profiles: [], pageErrors: [] };
const { server, auth } = require(path.join(root, 'serve.js'));
const { createAccount } = require(path.join(root, 'server/auth.js'));

function contrastOverWhite(foreground, background, opacity) {
  const rgba = color => color.match(/[\d.]+/g).map(Number);
  const composite = (color, surface) => {
    const [red, green, blue, alpha = 1] = rgba(color);
    return [red, green, blue].map((channel, index) => alpha * channel + (1 - alpha) * surface[index]);
  };
  const luminance = color => color.map(channel => channel / 255)
    .map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
    .reduce((sum, channel, index) => sum + channel * [0.2126, 0.7152, 0.0722][index], 0);
  const plate = composite(background, [255, 255, 255]);
  const text = composite(foreground, plate);
  const overWhite = color => color.map(channel => opacity * channel + (1 - opacity) * 255);
  const colors = [luminance(overWhite(text)), luminance(overWhite(plate))];
  return (Math.max(...colors) + 0.05) / (Math.min(...colors) + 0.05);
}

async function run() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const url = 'http://127.0.0.1:' + server.address().port;
  const email = 'ux@synthetic.example';
  const password = randomBytes(18).toString('base64url');
  await createAccount(auth.store, email, password, 'user', 'Synthetic QA');
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    report.chromium = browser.version();
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    await context.route('**/*', route => {
      const target = route.request().url();
      return target.startsWith(url + '/') || /^(data:|blob:|about:)/.test(target)
        ? route.continue() : route.abort();
    });
    const page = await context.newPage();
    page.setDefaultTimeout(6500);
    page.on('pageerror', error => report.pageErrors.push(error.message));
    await page.addInitScript(() => { if (window === window.top) localStorage.setItem('codely-intro-seen', 'true'); });
    await page.goto(url + '/#home', { waitUntil: 'domcontentloaded' });
    await page.locator('#au-email').fill(email);
    await page.locator('#au-pass').fill(password);
    await page.locator('button[type=submit]').click();
    const fab = page.locator('#fab');
    const home = page.locator('.cx-hero');
    await home.waitFor();

    for (const theme of ['light', 'dark', 'midnight']) {
      await page.evaluate(theme => { location.hash = 'home'; localStorage.setItem('codely-theme', theme); }, theme);
      await page.reload({ waitUntil: 'domcontentloaded' });
      for (const width of [320, 360, 390, 768, 1024, 1440, 1920]) {
        await page.setViewportSize({ width, height: width <= 390 ? 844 : 900 });
        await page.evaluate(() => { location.hash = 'home'; });
        await home.waitFor();
        const row = await fab.evaluate(element => {
          const style = getComputedStyle(element);
          const box = element.getBoundingClientRect();
          const label = element.querySelector('span');
          return {
            theme: document.documentElement.dataset.theme,
            size: [box.width, box.height],
            labelVisible: label ? getComputedStyle(label).display !== 'none' : Boolean(element.innerText.trim()),
            color: style.color,
            background: style.backgroundColor,
            opacity: Number(style.opacity),
          };
        });
        row.accessibleName = await fab.ariaSnapshot();
        row.width = width;
        row.requestedTheme = theme;
        row.contrastOverWhite = Number(contrastOverWhite(row.color, row.background, row.opacity).toFixed(2));
        if (width <= 390) {
          await fab.focus();
          await page.keyboard.press('Enter');
          await page.locator('#chat.on').waitFor();
          await page.locator('#chat-close').click();
          row.keyboardOpenAndFocusRestored = await fab.evaluate(element => element === document.activeElement);
        }
        await page.evaluate(() => { location.hash = 'ai'; });
        row.aiStudioIcon = await page.locator('.cx-mode svg').first().evaluate(element => element.getBoundingClientRect().width);
        await page.evaluate(() => { location.hash = 'dashboard'; });
        row.dashboardIcon = await page.locator('a.cx-card.hoverable svg').first().evaluate(element => element.getBoundingClientRect().width);
        report.profiles.push(row);
      }
    }

    report.gates = {
      mobileFab: report.profiles.filter(row => row.width <= 390).every(row =>
        !row.labelVisible && row.size.every(size => size === 48) && row.keyboardOpenAndFocusRestored &&
        /^- button "Ask Codely(?: AI)?"(?:[:\s]|$)/.test(row.accessibleName)),
      visibleFabLabelContrast: report.profiles.filter(row => row.width > 390).every(row =>
        row.labelVisible && row.contrastOverWhite >= 4.5),
      aiStudioIcon: report.profiles.every(row => row.aiStudioIcon === 22),
      dashboardIcon: report.profiles.every(row => row.dashboardIcon === 20),
    };
    assert.ok(report.profiles.every(row => row.theme === row.requestedTheme), 'Theme differs from requested profile');
    assert.deepEqual(report.pageErrors, []);
    assert.ok(Object.values(report.gates).every(Boolean), 'A Claude 02 UX gate failed');
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  report.failure = error.message;
  process.exitCode = 1;
}).finally(async () => {
  if (server.listening) await new Promise(resolve => server.close(resolve));
  fs.rmSync(data, { recursive: true, force: true });
  fs.writeFileSync(output, JSON.stringify(report, null, 2) + '\n');
});
