'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { buildDoc, SANDBOX } = require('../core/sandbox');
const { components } = require('../data/component-registry.json');

async function check(browser, reducedMotion) {
  const page = await browser.newPage({ reducedMotion, viewport: { width: 390, height: 850 } });
  page.setDefaultTimeout(5000);
  try {
    const { source } = components.find(item => item.id === 'delivery-radius-selector');
    const { doc } = buildDoc({ html: source.html, css: source.css, js: source.javascript });
    await page.route('**/*', route => route.request().url() === 'http://127.0.0.1/'
      ? route.fulfill({ contentType: 'text/html', body: `<iframe sandbox="${SANDBOX}" width="370" height="800"></iframe>` })
      : route.abort());
    await page.goto('http://127.0.0.1/');
    const frame = page.locator('iframe');
    await frame.evaluate((el, html) => { el.srcdoc = html; }, doc);
    const preview = frame.contentFrame();
    const slider = preview.getByRole('slider', { name: /Delivery radius/ });
    const circle = preview.locator('.map .c');
    await slider.waitFor();
    await circle.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
    const initial = await circle.evaluate(el => el.getBoundingClientRect().width);
    await circle.evaluate(el => {
      el.addEventListener('transitionrun', event => {
        if (event.propertyName === 'width') el.dataset.animated = 'yes';
      });
    });
    await slider.press('End');
    const state = await circle.evaluate(async el => {
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      await Promise.all(el.getAnimations().map(a => a.finished));
      return {
        width: el.getBoundingClientRect().width,
        animated: el.dataset.animated === 'yes',
        reduced: matchMedia('(prefers-reduced-motion: reduce)').matches
      };
    });
    assert.equal(state.reduced, reducedMotion === 'reduce');
    assert.equal(state.animated, reducedMotion === 'no-preference');
    assert.ok(state.width > initial);
    assert.equal(await slider.inputValue(), '15');
    assert.match(await preview.getByRole('status').innerText(), /6 neighbourhoods covered · Delivery fee \$7\.50/);
    assert.equal(await preview.locator('.map i.in').count(), 6);
    console.log('PASS delivery radius', reducedMotion, state);
  } finally {
    await page.close();
  }
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined });
  try {
    await check(browser, 'no-preference');
    await check(browser, 'reduce');
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
