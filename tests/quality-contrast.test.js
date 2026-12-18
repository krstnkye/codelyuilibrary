/* Contrast evaluation in the quality engine (tools/quality/lib/page-probe.js measureRender), Phase 11.1.
   Runs the real browser-side function in Chromium on small fixtures: layered backgrounds that used to be false
   positives must pass, and genuine low contrast, including on layers the old ancestor walk could not see, must
   still fail. Images are indeterminate: neither a pass nor a fail. Skips when no browser is installed. */
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const { measureRender } = require('../tools/quality/lib/page-probe');

let chromium = null;
try { ({ chromium } = require('playwright')); } catch (e) { /* optional */ }
const exe = ['C:/Program Files/Google/Chrome/Application/chrome.exe', process.env.CHROME_PATH].find((p) => p && fs.existsSync(p));

const { FIXTURES } = require('./fixtures/quality/contrast-fixtures');

const skip = !chromium ? 'playwright not installed' : false;
test('contrast: layered backgrounds resolve by paint order; true positives still fail', { skip, timeout: 120000 }, async () => {
  const browser = await chromium.launch(exe ? { executablePath: exe } : {});
  try {
    const page = await browser.newPage({ viewport: { width: 640, height: 400 } });
    for (const [name, f] of Object.entries(FIXTURES)) {
      await page.setContent(`<!DOCTYPE html><html><head><style>*{box-sizing:border-box;margin:0}body{background:#22272B;color:#F5F5F0;padding:24px}</style></head><body>${f.html}</body></html>`);
      const m = await page.evaluate(measureRender, { selector: null, contrast: true, contrastMin: 3 });
      const c = m.contrast;
      const got = c.lowCount ? 'fail' : c.indeterminateCount && !c.sampled ? 'indeterminate' : c.sampled ? 'pass' : 'none';
      assert.equal(got, f.expect, `${name}: expected ${f.expect}, got ${got} ${JSON.stringify(c)}`);
      /* measuring must not leave the hit-testing override in the page */
      assert.equal(await page.evaluate(() => [...document.querySelectorAll('style')].some((s) => /pointer-events:auto!important/.test(s.textContent))), false, name + ': hit-test style removed');
    }
  } finally { await browser.close(); }
});
