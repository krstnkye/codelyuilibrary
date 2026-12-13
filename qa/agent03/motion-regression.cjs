'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const registry = require('../../data/component-registry.json').components;
const ids = ['neon-glow-button', 'hover-zoom-frame', 'clip-reveal-on-scroll', 'magnetic-button', 'smooth-follower-cursor', 'settings-toggle-list'];
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined });
  const results = [];
  for (const id of ids) {
    const c = registry.find(x => x.id === id); assert.ok(c, `missing ${id}`);
    const page = await browser.newPage();
    const html = `<!doctype html><style>${c.source.css}</style>${c.source.html}<script>${c.source.javascript || ''}</script>`;
    await page.emulateMedia({ reducedMotion: 'no-preference' }); await page.setContent(html);
    const normal = await page.evaluate(() => ({ visible: !!document.body.innerText.trim(), durations: [...document.querySelectorAll('*')].flatMap(e => getComputedStyle(e).transitionDuration.split(',')).map(x => x.trim()).filter(x => x !== '0s') }));
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const reduced = await page.evaluate(() => ({ visible: !!document.body.innerText.trim(), durations: [...document.querySelectorAll('*')].flatMap(e => getComputedStyle(e).transitionDuration.split(',')).map(x => x.trim()).filter(x => x !== '0s') }));
    const fallback = /prefers-reduced-motion|data-motion\s*=\s*["']?reduce|motion-reduce/.test(c.source.css + c.source.javascript);
    results.push({ id, normalVisible: normal.visible, reducedVisible: reduced.visible, normalMotion: normal.durations, reducedMotion: reduced.durations, fallback, pass: normal.visible && reduced.visible && (fallback || reduced.durations.length === 0) });
    await page.close();
  }
  console.log(JSON.stringify({ results, passed: results.filter(x => x.pass).length, failed: results.filter(x => !x.pass).length }, null, 2));
  await browser.close();
  if (results.some(x => !x.pass)) process.exitCode = 1;
})().catch(error => { console.error(error.stack || error); process.exitCode = 1; });
