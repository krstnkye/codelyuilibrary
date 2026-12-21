'use strict';
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const registry = require('../../data/component-registry.json').components;
const ids = ['neon-glow-button', 'hover-zoom-frame', 'clip-reveal-on-scroll', 'magnetic-button', 'smooth-follower-cursor', 'settings-toggle-list'];
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined });
  const results = [];
  const inspectPreview = async page => page.evaluate(() => {
    const candidate = [...document.body.children].find(element => !['SCRIPT', 'STYLE'].includes(element.tagName));
    if (!candidate) return { visible: false, durations: [] };
    const rect = candidate.getBoundingClientRect();
    const style = getComputedStyle(candidate);
    const visible = rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity || 1) > 0;
    const durations = [...document.querySelectorAll('*')]
      .flatMap(element => getComputedStyle(element).transitionDuration.split(','))
      .map(value => value.trim())
      .filter(value => value !== '0s');
    return { visible, durations };
  });
  for (const id of ids) {
    const c = registry.find(x => x.id === id); assert.ok(c, `missing ${id}`);
    const page = await browser.newPage();
    const html = `<!doctype html><style>${c.source.css}</style>${c.source.html}<script>${c.source.javascript || ''}</script>`;
    await page.emulateMedia({ reducedMotion: 'no-preference' }); await page.setContent(html);
    await page.waitForFunction(() => [...document.body.children].some(element => !['SCRIPT', 'STYLE'].includes(element.tagName) && element.getBoundingClientRect().width > 0 && element.getBoundingClientRect().height > 0));
    const normal = await inspectPreview(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const reduced = await inspectPreview(page);
    const fallback = /prefers-reduced-motion|data-motion\s*=\s*["']?reduce|motion-reduce/.test(c.source.css + c.source.javascript);
    results.push({ id, normalVisible: normal.visible, reducedVisible: reduced.visible, normalMotion: normal.durations, reducedMotion: reduced.durations, fallback, pass: normal.visible && reduced.visible && (fallback || reduced.durations.length === 0) });
    await page.close();
  }
  console.log(JSON.stringify({ results, passed: results.filter(x => x.pass).length, failed: results.filter(x => !x.pass).length }, null, 2));
  await browser.close();
  if (results.some(x => !x.pass)) process.exitCode = 1;
})().catch(error => { console.error(error.stack || error); process.exitCode = 1; });
