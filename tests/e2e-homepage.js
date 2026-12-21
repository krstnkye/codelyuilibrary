'use strict';
const fs = require('fs'), os = require('os'), path = require('path');
const { chromium } = require('playwright');
const root = path.join(__dirname, '..');
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-home-e2e-'));
const evidenceDir = path.join(root, 'docs', 'homepage-restoration', 'evidence');
process.env.CODELY_DATA_DIR = dataDir;
delete process.env.ANTHROPIC_API_KEY;
const { server } = require(path.join(root, 'serve.js'));
const { createStore, createAccount } = require(path.join(root, 'server', 'auth.js'));

(async function () {
  var failed = 0;
  function ok(condition, message) { console.log((condition ? 'PASS ' : 'FAIL ') + message); if (!condition) failed++; }
  function captureEnabled() { return process.env.CODELY_CAPTURE_HOME === '1'; }
  async function shot(page, name) {
    if (!captureEnabled()) return;
    fs.mkdirSync(evidenceDir, { recursive: true });
    await page.screenshot({ path: path.join(evidenceDir, name + '.png'), fullPage: true });
  }
  async function signIn(page, base, email, admin) {
    await page.goto(base + (admin ? '#admin/login' : '#login'));
    await page.evaluate(function () { localStorage.setItem('codely-sb-collapsed', '0'); });
    await page.fill('#au-email', email);
    await page.fill('#au-pass', 'correct horse battery staple');
    await page.click('button[type=submit]');
    await page.waitForURL(/#home$/, { timeout: 15000 });
    await page.waitForSelector('.cx-hero');
    await page.waitForFunction(function () { return document.documentElement.classList.contains('sb-collapsed') && !document.querySelector('#sb').classList.contains('on'); });
  }
  try {
    await new Promise(function (resolve) { server.listen(0, '127.0.0.1', resolve); });
    var base = 'http://127.0.0.1:' + server.address().port + '/';
    var store = createStore(path.join(dataDir, 'accounts.json'));
    await createAccount(store, 'home-member@example.com', 'correct horse battery staple', 'user', 'Homepage Member With A Long Name');
    await createAccount(store, 'home-admin@example.com', 'correct horse battery staple', 'admin', 'Homepage Founder Administrator');
    var browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

    var publicPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await publicPage.goto(base + '#home');
    ok(await publicPage.locator('script[src="recipes-1.js"]').count() === 0 && await publicPage.locator('#au-email').count() === 1, 'signed-out visitors remain inside the approved authentication boundary');
    await shot(publicPage, 'after-public-auth-boundary-1440');
    await publicPage.close();

    var member = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await member.addInitScript(function () { localStorage.setItem('codely-intro-seen', 'true'); });
    await signIn(member, base, 'home-member@example.com', false);
    ok(await member.evaluate(function () { return location.hash === '#home' && document.documentElement.classList.contains('sb-collapsed'); }), 'member login opens #home with the sidebar closed');
    await shot(member, 'after-member-home-1440');

    var widths = [320, 360, 390, 768, 1024, 1280, 1440, 1920];
    for (var i = 0; i < widths.length; i++) {
      await member.setViewportSize({ width: widths[i], height: widths[i] <= 390 ? 844 : 900 });
      await member.waitForTimeout(80);
      var fit = await member.evaluate(function () {
        var top = document.querySelector('.top').getBoundingClientRect();
        var eyebrow = document.querySelector('.cx-hero .cx-eyebrow').getBoundingClientRect();
        return { top: top.top, gap: eyebrow.top - top.bottom, overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth };
      });
      ok(fit.top === 0 && fit.overflow === 0 && fit.gap <= 110, 'homepage fits at ' + widths[i] + 'px ' + JSON.stringify(fit));
    }
    await member.setViewportSize({ width: 390, height: 844 });
    await shot(member, 'after-member-home-390');
    await member.setViewportSize({ width: 1440, height: 900 });
    for (var t of ['dark', 'midnight', 'light']) {
      await member.evaluate(function (theme) { window.CX.applyTheme(theme); }, t);
      ok(await member.locator('.cx-hero').isVisible(), 'homepage remains visible in ' + t + ' theme');
    }
    await member.evaluate(function () { window.CX.applyTheme('dark'); });
    var demoButtons = member.locator('[data-demo]');
    ok(await demoButtons.count() === 4, 'homepage keeps four interactive component preview choices');
    for (var d = 0; d < 4; d++) {
      var button = demoButtons.nth(d), label = (await button.textContent()).trim();
      await button.click();
      ok((await member.locator('[data-demo-name]').textContent()).trim() === label && await button.getAttribute('aria-pressed') === 'true', 'interactive preview selects ' + label);
    }
    await member.setViewportSize({ width: 390, height: 844 });
    await member.click('#burger');
    ok(await member.locator('#burger').getAttribute('aria-expanded') === 'true' && await member.locator('#sb').evaluate(function (node) { return node.classList.contains('on'); }), 'mobile hamburger opens the sidebar with accurate state');
    await member.keyboard.press('Escape');
    ok(await member.locator('#burger').getAttribute('aria-expanded') === 'false' && await member.locator('#sb').evaluate(function (node) { return !node.classList.contains('on'); }) && await member.locator('#burger').evaluate(function (node) { return document.activeElement === node; }), 'Escape closes the mobile sidebar and restores hamburger focus');
    await member.close();

    var admin = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    await admin.addInitScript(function () { localStorage.setItem('codely-intro-seen', 'true'); });
    await signIn(admin, base, 'home-admin@example.com', true);
    ok(await admin.evaluate(function () { return location.hash === '#home' && document.documentElement.classList.contains('sb-collapsed'); }), 'founder administrator login opens the same #home with the sidebar closed');
    await shot(admin, 'after-admin-home-1440');
    await admin.goto(base + '#admin');
    await admin.waitForSelector('[data-create-form]');
    ok(await admin.locator('[data-create-form]').isVisible(), 'administrator console remains available when explicitly selected');
    await shot(admin, 'after-admin-console-explicit-1440');
    await admin.close();
    await browser.close();
    if (failed) throw new Error(failed + ' homepage acceptance check(s) failed');
  } finally {
    await new Promise(function (resolve) { server.close(resolve); });
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
})().catch(function (error) { console.error(error); process.exitCode = 1; try { server.close(); } catch (e) {} });
