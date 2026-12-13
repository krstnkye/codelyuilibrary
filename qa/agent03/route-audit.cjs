'use strict';

/* Run with an already-started local server: QA_BASE_URL=http://127.0.0.1:8080
 * node qa/agent03/route-audit.cjs. This is a smoke audit, not a substitute for
 * authenticated workflow tests. */
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.env.QA_BASE_URL || 'http://127.0.0.1:8080';
const routes = (process.env.QA_ROUTES || '#home,#components,#sections,#templates,#animations,#playground,#ai,#a11y,#prompts,#learn,#dashboard,#projects,#collections,#favorites,#brand-kits,#settings,#library,#explore,#finder,#studio,#checker,#doctor,#recent,#account,#admin,#login,#signup,#admin/login').split(',');
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_PATH || undefined });
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
  const failures = [], consoleErrors = [], requests = [];
  page.on('console', m => { if (m.type() === 'error') consoleErrors.push(m.text()); });
  page.on('requestfailed', r => requests.push(`${r.method()} ${r.url()} :: ${r.failure()?.errorText || 'failed'}`));
  for (const route of routes.map(x => x.trim()).filter(Boolean)) {
    await page.goto(`${base}/${route}`, { waitUntil: 'networkidle' });
    const result = await page.evaluate(() => ({
      title: document.title,
      blank: !document.querySelector('main, #app, #root') || !document.body.innerText.trim(),
      duplicateIds: [...document.querySelectorAll('[id]')].map(x => x.id).filter((id, i, all) => all.indexOf(id) !== i),
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1
    }));
    if (!result.title.trim()) failures.push(`${route}: missing title`);
    if (result.blank) failures.push(`${route}: blank page`);
    if (result.duplicateIds.length) failures.push(`${route}: duplicate ids ${result.duplicateIds.join(',')}`);
    if (result.overflow) failures.push(`${route}: horizontal overflow`);
  }
  await browser.close();
  const report = { base, routes: routes.length, failures, consoleErrors, failedRequests: requests };
  console.log(JSON.stringify(report, null, 2));
  assert.equal(failures.length, 0, 'route audit failures');
  assert.equal(consoleErrors.length, 0, 'route audit console errors');
  assert.equal(requests.length, 0, 'route audit failed requests');
})().catch(error => { console.error(error.stack || error); process.exitCode = 1; });
