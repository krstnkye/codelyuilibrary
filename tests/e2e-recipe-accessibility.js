'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { loadRecipes, core } = require('./helpers');
const recipes = loadRecipes().list;

async function open(page, name) {
  const recipe = recipes.find(r => r.n === name);
  const files = core('convert').build('html', { name, html: recipe.h, css: recipe.css, js: recipe.js }).files;
  await page.route('http://localhost/**', route => {
    const file = files.find(f => f.path === new URL(route.request().url()).pathname.slice(1));
    return file ? route.fulfill({ body: file.content, contentType: file.path.endsWith('.js') ? 'text/javascript' : file.path.endsWith('.css') ? 'text/css' : 'text/html' }) : route.abort();
  });
  await page.goto('http://localhost/index.html');
}

async function tooltip(page) {
  await open(page, 'Definition Tooltip');
  const term = page.locator('.cl-defn button');
  const tip = page.getByRole('tooltip');
  await page.keyboard.press('Tab');
  await page.waitForFunction(() => getComputedStyle(document.querySelector('[role=tooltip]')).opacity === '1');
  await page.keyboard.press('Escape');
  assert.equal(await tip.evaluate(el => getComputedStyle(el).opacity), '0', 'Escape hides the tooltip');
  assert.equal(await term.evaluate(el => el === document.activeElement), true);
  await page.keyboard.press('Tab');
  await page.keyboard.press('Shift+Tab');
  await page.waitForFunction(() => getComputedStyle(document.querySelector('[role=tooltip]')).opacity === '1');
}

async function calendar(page) {
  await open(page, 'Inline Date Picker');
  const days = page.locator('.days');
  assert.equal(await days.getAttribute('role'), 'group');
  assert.ok(await days.getAttribute('aria-label'));
  await page.locator('.today').focus();
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.locator(':focus').getAttribute('aria-disabled'), 'true');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.out').textContent(), 'No date selected');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Space');
  assert.match(await page.locator('.out').textContent(), /^Selected:/);
  assert.equal(await days.locator('[tabindex="0"]').count(), 1);
}

(async () => {
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  try {
    for (const width of [320, 390, 1440]) {
      for (const check of [tooltip, calendar]) {
        const page = await browser.newPage({ viewport: { width, height: 800 }, reducedMotion: 'reduce' });
        page.setDefaultTimeout(5000);
        try { await check(page); console.log('PASS', check.name, width); }
        catch (error) { console.error('FAIL', check.name, width, error.message); process.exitCode = 1; }
        finally { await page.close(); }
      }
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
