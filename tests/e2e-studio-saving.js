/* Studio save / reload / reopen checks in a real browser against real localStorage.
     npm run e2e:studio-saving              (all tools)
     node tests/e2e-studio-saving.js motion (one tool: motion, director, atlas)
   Nothing is stubbed: every persistence check reads localStorage or reloads the page, and the
   "storage full" checks really fill the browser's quota. */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { console.error('Playwright is not installed. Run: npm install && npx playwright install chromium'); process.exit(1); }
const path = require('path'), fs = require('fs'), os = require('os');
delete process.env.ANTHROPIC_API_KEY;
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-e2e-saving-'));
process.env.CODELY_DATA_DIR = dataDir;
const only = process.argv.splice(2); /* serve.js would read these as its folder and port */
const { server } = require(path.join(__dirname, '..', 'serve.js'));
const { createStore, createAccount } = require(path.join(__dirname, '..', 'server', 'auth.js'));
const KEY = 'codely-studio-v1';
let failed = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) failed++; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

/* ---------- helpers ---------- */
const stored = p => p.evaluate(k => JSON.parse(localStorage.getItem(k) || '{"designs":[],"drafts":{}}'), KEY);
const designs = async (p, kind) => (await stored(p)).designs.filter(d => d.kind === kind);
async function go(p, hash, ready) { await p.evaluate(h => { location.hash = h; }, hash); await p.waitForSelector(ready, { state: 'attached' }); }
async function reload(p, ready) { await p.reload(); await p.waitForSelector('#cx-acct'); await p.waitForSelector(ready, { state: 'attached' }); }
async function setField(p, sel, v) { await p.evaluate(([s, val]) => { const e = document.querySelector(s); e.value = val; e.dispatchEvent(new Event('input', { bubbles: true })); if (e.isConnected) e.dispatchEvent(new Event('change', { bubbles: true })); }, [sel, String(v)]); }
async function answer(p, name) { await p.waitForSelector('#cx-prompt-in'); const shown = await p.inputValue('#cx-prompt-in'); if (name != null) await p.fill('#cx-prompt-in', name); await p.click('.cx-dialog-f .btn.pri'); await p.waitForSelector('.cx-dialog', { state: 'detached' }); return shown; }
async function openFromVault(p, name, ready) { await go(p, '#create/saved', '.cx-st-vitem'); await p.click('button[aria-label="Open ' + name + '"]'); await p.waitForSelector(ready, { state: 'attached' }); }
const toast = (p, text) => p.locator('.cx-toast', { hasText: text }).first().waitFor({ timeout: 3000 }).then(() => true, () => false);
const clearToasts = p => p.evaluate(() => document.querySelectorAll('.cx-toast').forEach(t => t.remove()));
/* Use up the origin's real localStorage quota. */
const fill = p => p.evaluate(() => { let n = 1 << 20, i = 0; while (n >= 1) { try { localStorage.setItem('zz-fill-' + i++, 'x'.repeat(n)); } catch (e) { n = n >> 1; } } });
const unfill = p => p.evaluate(() => Object.keys(localStorage).filter(k => k.indexOf('zz-fill-') === 0).forEach(k => localStorage.removeItem(k)));

/* Motion Studio and Motion Director share one save flow, so they get the same checks. */
async function motionTool(p, t) {
  const route = '#create/' + t.kind, ready = '.cx-st-' + t.kind + ' ' + t.field, label = t.label + ': ';
  const value = () => p.inputValue(t.field);
  await go(p, route, ready);
  await setField(p, t.field, t.v1);
  const before = (await stored(p)).designs;

  await p.click('[data-save]');
  ok(!/function/.test(await p.textContent('.cx-dialog') + await p.inputValue('#cx-prompt-in')), label + 'save dialog shows no program source');
  ok(await p.inputValue('#cx-prompt-in') === await p.textContent('[data-name]'), label + 'save dialog offers the current name');
  await p.click('.cx-dialog-f .btn:not(.pri)'); await p.waitForSelector('.cx-dialog', { state: 'detached' });
  ok(same((await stored(p)).designs, before), label + 'Cancel saves nothing');
  await p.click('[data-save]'); await p.fill('#cx-prompt-in', '   '); await p.click('.cx-dialog-f .btn.pri');
  ok(/enter a name/i.test(await p.textContent('#cx-prompt-err')), label + 'an empty name is refused with a message');
  await p.keyboard.press('Escape'); await p.waitForSelector('.cx-dialog', { state: 'detached' });
  ok((await designs(p, t.kind)).length === 0, label + 'Escape saves nothing');

  await p.click('[data-save]'); await answer(p, 'First save');
  ok(await toast(p, 'Saved to My designs'), label + 'success is reported');
  let list = await designs(p, t.kind);
  ok(list.length === 1 && list[0].name === 'First save' && t.read(list[0].config) === t.v1, label + 'the design is in browser storage with its values');
  const first = list[0];

  await reload(p, ready);
  ok(!!first && same((await designs(p, t.kind))[0], first), label + 'the saved design is unchanged by a reload');
  await setField(p, t.field, t.v2); /* draft now differs from the saved design */
  await openFromVault(p, 'First save', ready);
  ok(+(await value()) === t.v1 && await p.textContent('[data-name]') === 'First save', label + 'reopening from My designs restores the saved values');

  await setField(p, t.field, t.v2);
  ok(t.read((await designs(p, t.kind))[0].config) === t.v1, label + 'editing does not change the saved design until Save');
  await p.click('[data-save]'); await answer(p);
  list = await designs(p, t.kind);
  ok(list.length === 1 && list[0].id === first.id && t.read(list[0].config) === t.v2, label + 'saving again under the same name updates the same design');
  await setField(p, t.field, t.v3);
  await p.click('[data-save]'); await answer(p, 'Second save');
  list = await designs(p, t.kind);
  ok(list.length === 2 && t.read(list.find(d => d.id === first.id).config) === t.v2 && t.read(list.find(d => d.name === 'Second save').config) === t.v3, label + 'a new name saves a copy and keeps the original');

  await p.click('[data-name]'); await answer(p, 'Renamed here');
  ok(await p.textContent('[data-name]') === 'Renamed here', label + 'rename works');
  await setField(p, t.field, t.v1);
  await reload(p, ready); /* straight away, inside the draft delay */
  ok(+(await value()) === t.v1 && await p.textContent('[data-name]') === 'Renamed here', label + 'unsaved edits survive an immediate reload');

  /* choosing a preset starts a new design: it must not replace the one that was open */
  await openFromVault(p, 'First save', ready);
  await p.evaluate(s => [...document.querySelectorAll(s)].pop().click(), '[data-pid]');
  await p.click('[data-save]'); await answer(p);
  ok(t.read((await designs(p, t.kind)).find(d => d.id === first.id).config) === t.v2, label + 'starting from a preset does not overwrite the open design');

  /* real quota failure */
  await openFromVault(p, 'First save', ready); await setField(p, t.field, t.v3);
  await p.waitForFunction(([k, kind]) => JSON.parse(localStorage.getItem(k)).drafts[kind].name === 'First save', [KEY, t.kind]);
  const safe = await designs(p, t.kind);
  await fill(p); await clearToasts(p);
  await p.click('[data-save]'); await answer(p, 'Does not fit');
  ok(await toast(p, 'storage is full'), label + 'a full browser store is reported');
  ok(await p.locator('.cx-toast', { hasText: 'Saved to My designs' }).count() === 0, label + 'no success message when nothing was stored');
  ok(same(await designs(p, t.kind), safe), label + 'earlier designs are intact after a failed save');
  ok(await p.evaluate(() => !CX.studio.designs().some(d => d.name === 'Does not fit')), label + 'the failed design is not listed as saved');
  ok(+(await value()) === t.v3, label + 'the work is still in the editor after a failed save');
  await unfill(p);
  await p.click('[data-save]'); await answer(p, 'Fits now');
  ok((await designs(p, t.kind)).some(d => d.name === 'Fits now' && t.read(d.config) === t.v3), label + 'saving works once there is space');

  /* a second tab that was already open must not wipe this tab's save, and the reverse */
  const q = await p.context().newPage(); await q.goto(p.url()); await q.waitForSelector(ready, { state: 'attached' });
  await p.click('[data-save]'); await answer(p, 'From tab one');
  await q.click('[data-save]'); await answer(q, 'From tab two');
  const names = (await designs(p, t.kind)).map(d => d.name);
  ok(names.includes('From tab one') && names.includes('From tab two'), label + 'saves from two open tabs are both kept');
  await q.close();
}

const SECTIONS = {
  motion: p => motionTool(p, { kind: 'motion', label: 'Motion Studio', field: '[data-f="dur"]', v1: 1250, v2: 850, v3: 2000, read: c => c.tracks[0].dur }),
  director: async p => {
    await motionTool(p, { kind: 'director', label: 'Motion Director', field: '[data-d="dur"]', v1: 1200, v2: 700, v3: 400, read: c => c.dur });
    /* every setting, not only the duration, comes back after a save and a reload */
    const ready = '.cx-st-director [data-d="dur"]', want = { ease: 'out-back', dist: 44, stagger: 130, intensity: 1.4, reveal: 'flip', hero: 'none', hover: 'scale', parallax: 0.35, reduced: 'static' };
    await go(p, '#create/director', ready);
    want.hero = await p.evaluate(() => [...document.querySelector('[data-d="hero"]').options].pop().value);
    for (const k of Object.keys(want)) await setField(p, '[data-d="' + k + '"]', want[k]);
    await p.click('[data-save]'); await answer(p, 'All settings');
    await reload(p, ready); await openFromVault(p, 'All settings', ready);
    const got = await p.evaluate(ks => Object.fromEntries(ks.map(k => [k, document.querySelector('[data-d="' + k + '"]').value])), Object.keys(want));
    ok(Object.keys(want).every(k => String(want[k]) === got[k]), 'Motion Director: every setting is restored ' + JSON.stringify(got));
  },
  atlas: async p => {
    const ready = '.cx-st-atlas-sec', label = 'Design Atlas: ';
    const section = n => p.click('.cx-st-left .cx-st-preset:text-is("' + n + '")');
    /* read what the page shows: inspector inputs, then the motion and type sections */
    const shown = async () => {
      const read = () => p.evaluate(() => [...document.querySelectorAll('.cx-st-wrap input, .cx-st-wrap select')].map(e => e.value));
      await section('Motion'); const a = await read(); await section('Typography'); const c = await read(); return JSON.stringify([a, c]);
    };
    const save = async name => { await p.click('button:text-is("Save to vault")'); return answer(p, name); };
    const insp = n => '.cx-st-insp > .cx-st-insp-sec:nth-of-type(' + n + ') ';
    const primary = () => p.inputValue(insp(2) + 'input');
    await go(p, '#create/atlas', ready);
    const defaults = await shown();
    await setField(p, insp(2) + 'input', '#ab12cd'); await setField(p, insp(3) + 'input', '#00ff88');
    await p.evaluate(s => { const e = document.querySelector(s); e.value = [...e.options].pop().value; e.dispatchEvent(new Event('change', { bubbles: true })); }, insp(9) + 'select');
    await setField(p, insp(12) + 'input', 19);
    await section('Motion');
    await p.evaluate(() => { const s = [...document.querySelectorAll('.cx-st-atlas-sec .cx-st-insp-sec')]; const set = (i, v) => { const e = s[i].querySelector('input,select'); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }; set(0, 900); set(1, 'linear'); set(2, 33); set(3, 120); set(4, 'static'); });
    await section('Typography');
    await p.evaluate(() => { const e = document.querySelector('.cx-st-atlas-sec .cx-st-insp-sec input'); e.value = 18; e.dispatchEvent(new Event('input', { bubbles: true })); });
    const mine = await shown();
    ok(mine !== defaults, label + 'the edits are visible before saving');

    /* recovery of unsaved work: leave, come back, reload at once */
    await go(p, '#create/saved', '[data-list]'); await go(p, '#create/atlas', ready);
    ok(await shown() === mine, label + 'leaving the page and coming back keeps unsaved edits');
    await reload(p, ready);
    ok(await shown() === mine, label + 'unsaved edits survive an immediate reload');

    await p.click('button:text-is("Save to vault")'); await p.click('.cx-dialog-f .btn:not(.pri)'); await p.waitForSelector('.cx-dialog', { state: 'detached' });
    ok((await designs(p, 'atlas')).length === 0, label + 'Cancel saves nothing');
    await save('My system');
    ok(await toast(p, 'Saved to My designs'), label + 'success is reported');
    let list = await designs(p, 'atlas'); const first = list[0];
    ok(list.length === 1 && first.name === 'My system' && first.config.tokens.primary === '#ab12cd' && first.config.tokens.radius === 19 && first.config.motion.duration === 900 && first.config.type.base === 18, label + 'tokens, motion and type are in browser storage');

    await p.click('button:text-is("Reset to Codely brand")');
    await reload(p, ready); await go(p, '#create/saved', '.cx-st-vitem');
    ok(!!first && same((await designs(p, 'atlas'))[0], first) && await p.locator('.cx-st-vitem', { hasText: 'My system' }).count() === 1, label + 'the saved design is still in My designs after a reload');
    await openFromVault(p, 'My system', ready);
    ok(await shown() === mine, label + 'reopening restores every control');

    await setField(p, insp(2) + 'input', '#123456'); await save();
    list = await designs(p, 'atlas');
    ok(list.length === 1 && list[0].id === first.id && list[0].config.tokens.primary === '#123456', label + 'saving again under the same name updates the same design');
    await setField(p, insp(2) + 'input', '#654321'); await save('A copy');
    list = await designs(p, 'atlas');
    ok(list.length === 2 && list.find(d => d.id === first.id).config.tokens.primary === '#123456', label + 'a new name saves a copy and keeps the original');
    await openFromVault(p, 'My system', ready); await p.click('button:text-is("Reset to Codely brand")'); await save();
    ok((await designs(p, 'atlas')).find(d => d.id === first.id).config.tokens.primary === '#123456', label + 'saving after a reset does not overwrite the open design');

    /* real quota failure */
    await openFromVault(p, 'My system', ready); await setField(p, insp(2) + 'input', '#0f0f0f');
    await p.waitForFunction(k => JSON.parse(localStorage.getItem(k)).drafts.atlas.tokens.primary === '#0f0f0f', KEY);
    const safe = await designs(p, 'atlas');
    await fill(p); await clearToasts(p); await save('Does not fit');
    ok(await toast(p, 'storage is full') && await p.locator('.cx-toast', { hasText: 'Saved to My designs' }).count() === 0, label + 'a full browser store is reported and not as success');
    ok(same(await designs(p, 'atlas'), safe) && await primary() === '#0f0f0f', label + 'earlier designs and the work in the editor are intact after a failed save');
    await unfill(p);

    /* the panel that holds Save used to be hidden, with no way to open it, at 1100 px and below */
    await p.setViewportSize({ width: 390, height: 844 });
    await setField(p, insp(2) + 'input', '#a0b0c0'); await p.click('button:text-is("Save to vault")', { timeout: 3000 }).then(() => answer(p, 'From a phone'), () => {});
    ok((await designs(p, 'atlas')).some(d => d.name === 'From a phone'), label + 'saving works on a phone-sized screen');
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), label + 'no sideways scrolling on a phone-sized screen');
    await p.setViewportSize({ width: 1440, height: 900 });

    /* Workflow Packs save Atlas designs through the same path */
    await go(p, '#create/packs', '.cx-st-pack-card');
    const pack = await p.evaluate(() => { const k = CODELY_WORKFLOW_PACKS[1]; return { name: k.name, tokens: k.tokens }; });
    await p.click('.cx-st-pack-card >> nth=1 >> button:text-is("Import to vault")');
    await reload(p, '.cx-st-pack-card');
    const imported = (await designs(p, 'atlas')).find(d => d.name === pack.name);
    ok(!!imported && Object.keys(pack.tokens).every(k => imported.config.tokens[k] === pack.tokens[k]), label + 'an imported pack keeps its tokens after a reload');
    await p.click('.cx-st-pack-card >> nth=1 >> button:text-is("Open in Atlas")'); await p.waitForSelector(ready);
    ok((await primary()).toLowerCase() === pack.tokens.primary.toLowerCase(), label + 'a pack opens in Atlas with its own palette');

    /* an entry left by the old importer, without tokens: explained, not replaced by a default design, not deleted */
    await p.evaluate(k => { const d = JSON.parse(localStorage.getItem(k)); d.designs.unshift({ id: 'b-old', kind: 'atlas', name: 'Old entry', config: { name: 'Untitled background', layers: [] }, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }); localStorage.setItem(k, JSON.stringify(d)); }, KEY);
    await reload(p, ready); await go(p, '#create/saved', '.cx-st-vitem'); await p.click('button[aria-label="Open Old entry"]');
    ok(await toast(p, 'no design tokens') && /#create\/saved/.test(p.url()) && (await designs(p, 'atlas')).some(d => d.id === 'b-old'), label + 'an old entry without tokens is explained and kept');
  }
};

(async () => {
  const run = only.length ? only : Object.keys(SECTIONS);
  run.forEach(s => { if (!SECTIONS[s]) throw new Error('Unknown section ' + s); });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), 'saving-e2e@example.com', 'correct horse battery staple', 'user');
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const errs = [];
  for (const s of run) {
    /* a fresh browser profile per tool; existing gradient data is seeded to prove it is left alone */
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } }); ctx.setDefaultTimeout(15000);
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push('PAGEERR ' + e.message));
    p.on('console', m => { if (m.type() === 'error' && !/status of 503|status of 401/.test(m.text())) errs.push('CONSOLE ' + m.text()); });
    await ctx.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
    await p.goto(base + '#home'); await p.fill('#au-email', 'saving-e2e@example.com'); await p.fill('#au-pass', 'correct horse battery staple'); await p.click('button[type=submit]');
    await p.waitForSelector('#cx-acct');
    await p.evaluate(() => CX.studio.saveDesign('gradient', CodelyGradient.DEFAULT, 'Older gradient'));
    const older = (await designs(p, 'gradient'))[0];
    await SECTIONS[s](p);
    ok(same((await designs(p, 'gradient')), [older]), s + ': designs saved earlier in other tools are untouched');
    await ctx.close();
  }
  ok(errs.length === 0, 'no console errors' + (errs.length ? ':\n  ' + errs.join('\n  ') : ''));
  await b.close(); server.close(); fs.rmSync(dataDir, { recursive: true, force: true });
  console.log(failed ? failed + ' failed' : 'All Studio saving checks passed');
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
