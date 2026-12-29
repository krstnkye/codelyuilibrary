'use strict';
// Read-only sampling of unresolved review flags in the production preview sandbox.
const { chromium } = require('playwright');
const { buildDoc } = require('../core/sandbox');
const registry = require('../data/component-registry.json');
const records = registry.components.filter(c => c.animation.present && !c.animation.reducedMotionReviewed);

async function sample(page, frame, source, reducedMotion) {
  await page.emulateMedia({ reducedMotion });
  const doc = buildDoc({ html: source.html, css: source.css, js: source.javascript }).doc;
  await frame.evaluate((element, html) => new Promise(resolve => {
    element.onload = resolve;
    element.srcdoc = html;
  }), doc);
  return frame.contentFrame().locator('body').evaluate(async body => {
    await new Promise(requestAnimationFrame);
    await new Promise(requestAnimationFrame);
    const visible = [...body.children].some(element =>
      !['SCRIPT', 'STYLE'].includes(element.tagName) &&
      element.checkVisibility({ opacityProperty: true, visibilityProperty: true }) &&
      element.getBoundingClientRect().height > 0
    );
    const anim = document.getAnimations().filter(a =>
      a.playState === 'running' && a.effect.getComputedTiming().duration > 100
    ).length;
    const transition = [...body.querySelectorAll('*')].some(element =>
      getComputedStyle(element).transitionDuration.split(',').some(value => parseFloat(value) > 0)
    );
    return { visible, anim, transition, reduce: matchMedia('(prefers-reduced-motion: reduce)').matches };
  });
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 850 } });
    page.setDefaultTimeout(6000);
    await page.route('**/*', route => route.abort());
    await page.route('http://127.0.0.1/', route => route.fulfill({
      contentType: 'text/html',
      body: '<iframe sandbox="allow-scripts" width="390" height="840"></iframe>'
    }));
    await page.goto('http://127.0.0.1/');
    const frame = page.locator('iframe');
    for (const item of records) {
      const { css, javascript } = item.source;
      const normal = await sample(page, frame, item.source, 'no-preference');
      const reduced = await sample(page, frame, item.source, 'reduce');
      const fallback = /prefers-reduced-motion|data-motion\s*=\s*["']?reduce|motion-reduce/.test(css + javascript);
      const js = /requestAnimationFrame|setInterval|setTimeout|IntersectionObserver/.test(javascript);
      const transition = /transition\s*:/.test(css);
      console.log(JSON.stringify({ id: item.id, fallback, js, transition, normal, reduced }));
    }
  } finally {
    await browser.close();
  }
}

run().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
