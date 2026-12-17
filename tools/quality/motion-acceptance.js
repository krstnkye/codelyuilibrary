#!/usr/bin/env node
'use strict';
/*
 * Motion-controls acceptance test (Phase 11 stabilization, Workstream E). Developer-only.
 *
 * Measures what the Animation speed / delay / play controls actually do to the running
 * animations, not whether the slider value or the generated code changed:
 *   - anim-delay 1.5s  -> every CSS animation's effect delay grows by 1500 ms
 *   - anim-play paused -> every CSS animation's playState is "paused"
 *   - anim-speed 2x    -> every CSS animation's iteration duration doubles
 * Each component is rendered from CodelyCustomize.apply() output (core/customize.js,
 * owned by Codex 02; this tool only reads it) in the same document shape as the preview,
 * once at defaults and once per control value, and compared with document.getAnimations().
 *
 *   node tools/quality/motion-acceptance.js --ids a,b,c [--out FILE.json]
 *
 * Exit code 1 when any offered control does not change the measured animation behaviour.
 * Expected today: SYS-03 components fail (see CODEX02_MOTION_CONTROLS_REPRO.md).
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const { chromium } = require('playwright');
const { loadInventory } = require('./lib/inventory');
const Customize = require(path.join(ROOT, 'core', 'customize.js'));

const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const ids = (arg('--ids') || '').split(',').filter(Boolean);
if (!ids.length) { console.error('usage: motion-acceptance.js --ids a,b,c [--out file]'); process.exit(2); }
const inv = new Map(); for (const c of loadInventory(ROOT).components) if (!inv.has(c.id)) inv.set(c.id, c);

function doc(code, layout) {
  return '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>*{box-sizing:border-box;margin:0}html{color-scheme:dark}body{background:#22272B;color:#F5F5F0;font:15px/1.5 Inter,system-ui,sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;padding:24px}body.full{display:block;padding:0}' +
    (code.css || '') + '</style></head><body class="' + layout + '">' + String(code.html || '').replace(/\{\{IMG\}\}/g, 'data:,') + '<script>' + (code.js || '') + '<\/script></body></html>';
}
async function measure(page, html) {
  await page.setContent(html); await page.waitForTimeout(400);
  return page.evaluate(() => document.getAnimations().filter((a) => a.animationName !== undefined).map((a) => {
    const t = a.effect.target, tm = a.effect.getTiming();
    return { key: (t ? t.tagName + '.' + (typeof t.className === 'string' ? t.className : '') : '?') + (a.effect.pseudoElement || '') + '#' + a.animationName, delay: tm.delay, duration: tm.duration, playState: a.playState };
  }));
}

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1024, height: 800 } });
  const results = []; let failing = 0;
  for (const id of ids) {
    const c = inv.get(id); if (!c) { results.push({ id, error: 'unknown id' }); failing++; continue; }
    const r = c.recipe, sel = r.s || '', code = { html: r.h, css: r.css, js: r.js };
    const layout = r.p === 'full' ? 'full' : 'center';
    const schema = Customize.analyze(code, sel), defaults = {}; schema.forEach((k) => { defaults[k.key] = k.value; });
    const base = await measure(page, doc(Customize.apply(code, schema, defaults, sel), layout));
    const row = { id, selector: sel, animations: base.length, controls: {} };
    const tests = { 'anim-delay': 1.5, 'anim-play': 'paused', 'anim-speed': 2 };
    for (const [key, value] of Object.entries(tests)) {
      if (!schema.some((k) => k.key === key)) continue;
      const after = await measure(page, doc(Customize.apply(code, schema, Object.assign({}, defaults, { [key]: value }), sel), layout));
      const byKey = new Map(after.map((a) => [a.key, a]));
      const pairs = base.map((b) => [b, byKey.get(b.key)]).filter((p) => p[1]);
      let ok, detail;
      if (key === 'anim-delay') { const good = pairs.filter(([b, a]) => Math.abs(a.delay - b.delay - 1500) < 1); ok = pairs.length > 0 && good.length === pairs.length; detail = `${good.length}/${pairs.length} animations delayed by +1500ms`; }
      else if (key === 'anim-play') { const good = pairs.filter(([, a]) => a.playState === 'paused'); ok = pairs.length > 0 && good.length === pairs.length; detail = `${good.length}/${pairs.length} animations paused`; }
      else { const good = pairs.filter(([b, a]) => typeof b.duration === 'number' && Math.abs(a.duration - b.duration * 2) < 1); ok = pairs.length > 0 && good.length === pairs.length; detail = `${good.length}/${pairs.length} animations at 2x duration`; }
      row.controls[key] = { pass: ok, detail };
      if (!ok) failing++;
    }
    results.push(row);
    console.log(`${id}: ${base.length} animation(s); ` + Object.entries(row.controls).map(([k, v]) => `${k} ${v.pass ? 'PASS' : 'FAIL'} (${v.detail})`).join('; '));
  }
  await browser.close();
  const out = arg('--out'); if (out) fs.writeFileSync(out, JSON.stringify({ schema: 'codely-motion-acceptance/1', certification: 'automated-only', generatedAt: new Date().toISOString(), results }, null, 1));
  console.log(failing ? `${failing} control check(s) do not change animation behaviour` : 'All offered motion controls change animation behaviour');
  process.exit(failing ? 1 : 0);
})();
