/* Agent 03 independent acceptance: Motion Studio and Motion Director mobile panels.
   Written against the checkpoint before Claude 01's mobile fix, so it fails there by design.
   It does not assume Claude 01's exact markup: the panel toggle is found by role and accessible
   name (a button with aria-expanded whose name mentions presets/profiles), falling back to the
   Studio convention [data-left].

     CHROME_PATH="C:/Program Files/Google/Chrome/Application/chrome.exe" node qa/agent03/creative-mobile-acceptance.cjs
     Options: --json=path  writes the per-check results.  --widths=320,390  overrides widths. */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { console.error('Playwright is not installed.'); process.exit(2); }
const path = require('path'), fs = require('fs'), os = require('os');
delete process.env.ANTHROPIC_API_KEY;
const ARGS = process.argv.slice(2); process.argv.length = 2; /* serve.js reads argv[2] as its folder */
const arg = n => { const a = ARGS.find(x => x.startsWith('--' + n + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const WIDTHS = (arg('widths') || '320,390').split(',').map(Number);
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-qa-mobile-'));
process.env.CODELY_DATA_DIR = dataDir;
const root = path.join(__dirname, '..', '..');
const { server } = require(path.join(root, 'serve.js'));
const { createStore, createAccount } = require(path.join(root, 'server', 'auth.js'));

const TOOLS = [
  { route: 'create/motion', label: 'Motion Studio', kind: 'preset', name: /preset/i, list: '[data-presets]' },
  { route: 'create/director', label: 'Motion Director', kind: 'profile', name: /profile/i, list: '[data-profiles]' }
];
const results = [];
let failed = 0;
const ok = (c, id, m) => { results.push({ id, pass: !!c, check: m }); console.log((c ? 'PASS ' : 'FAIL ') + id + ' ' + m); if (!c) failed++; };

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  const b = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  await createAccount(createStore(path.join(dataDir, 'accounts.json')), 'qa-mobile@example.com', 'correct horse battery staple', 'user');
  const errs = [];

  async function session(width) {
    const ctx = await b.newContext({ viewport: { width, height: 760 }, acceptDownloads: true });
    const p = await ctx.newPage();
    p.on('pageerror', e => errs.push(width + ' PAGEERR ' + e.message));
    if (process.env.QA_DEBUG) { p.on('console', m => console.log('CONSOLE', m.text())); p.on('response', r => { if (r.status() >= 400) console.log('HTTP', r.status(), r.url()); }); }
    await p.addInitScript(() => { try { localStorage.setItem('codely-intro-seen', 'true'); } catch (e) {} });
    await p.goto(base + '#home'); await p.waitForTimeout(800);
    if (!(await p.locator('#au-email').count())) console.log('DEBUG', p.url(), (await p.evaluate(() => document.body.innerText)).slice(0, 300));
    await p.fill('#au-email', 'qa-mobile@example.com'); await p.fill('#au-pass', 'correct horse battery staple'); await p.click('button[type=submit]');
    await p.waitForSelector('#cx-acct', { timeout: 15000 }); await p.waitForTimeout(400);
    return { ctx, p };
  }

  /* Finds the panel toggle without assuming exact markup. Returns a selector string usable later. */
  async function findToggle(p, nameRe) {
    return p.evaluate(src => {
      const re = new RegExp(src, 'i');
      const vis = el => { const r = el.getBoundingClientRect(), s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
      const cands = [...document.querySelectorAll('.cx-st-app button[aria-expanded], .cx-st-app [role=button][aria-expanded]')].filter(vis);
      let el = cands.find(x => re.test((x.getAttribute('aria-label') || '') + ' ' + x.textContent));
      if (!el) el = [...document.querySelectorAll('.cx-st-app [data-left]')].find(vis);
      if (!el) return null;
      el.setAttribute('data-qa-toggle', '1');
      return '[data-qa-toggle="1"]';
    }, nameRe.source);
  }
  const panelState = p => p.evaluate(() => {
    const el = document.querySelector('.cx-st-app .cx-st-left'); if (!el) return { exists: false };
    const r = el.getBoundingClientRect(), s = getComputedStyle(el);
    const visible = s.display !== 'none' && s.visibility !== 'hidden' && r.width > 40 && r.height > 40 && r.right > 4 && r.left < innerWidth - 4;
    return { exists: true, visible, left: Math.round(r.left), right: Math.round(r.right), width: Math.round(r.width), vw: innerWidth, focusInside: el.contains(document.activeElement) };
  });
  const activeId = (p, list) => p.evaluate(l => { const a = document.querySelector(l + ' .active[data-pid]'); return a ? a.dataset.pid : null; }, list);
  const overflowX = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);

  for (const w of WIDTHS) {
    const { ctx, p } = await session(w);
    for (const t of TOOLS) {
      const id = (s) => `${t.kind}@${w}:${s}`;
      await p.goto(base + '#' + t.route); await p.waitForTimeout(1000);
      ok(await p.locator('h1, .cx-st-app').count() > 0, id('render'), `${t.label} renders at ${w}px`);
      ok(await overflowX(p) <= 1, id('no-overflow'), `no horizontal page overflow at ${w}px (${await overflowX(p)}px)`);

      /* preview */
      const stage = await p.evaluate(() => { const s = document.querySelector('[data-stage]'); if (!s) return null; const r = s.getBoundingClientRect(); return { w: Math.round(r.width), h: Math.round(r.height), left: r.left, right: r.right, kids: s.children.length }; });
      ok(stage && stage.w >= 200 && stage.h >= 120 && stage.left >= -1 && stage.right <= w + 1 && stage.kids > 0, id('preview-visible'), `live preview is visible and inside the viewport (${stage ? stage.w + 'x' + stage.h : 'missing'})`);

      /* toggle */
      const tg = await findToggle(p, t.name);
      ok(!!tg, id('toggle-exists'), `a visible ${t.kind} panel toggle exists`);
      const closed = await panelState(p);
      ok(closed.exists && !closed.visible, id('starts-closed'), `${t.kind} panel starts closed so it does not cover the preview`);
      if (!tg) ok(false, id('open'), 'open the panel (no toggle): panel, selection and focus checks skipped');
      else {
      const box = await p.locator(tg).boundingBox();
      ok(box && box.width >= 24 && box.height >= 24, id('target-size'), `toggle target is at least 24x24 (${box ? Math.round(box.width) + 'x' + Math.round(box.height) : '-'})`);
      ok(await p.getAttribute(tg, 'aria-expanded') === 'false', id('aria-collapsed'), 'toggle reports aria-expanded=false');
      const ctrls = await p.getAttribute(tg, 'aria-controls');
      ok(!ctrls || await p.locator('#' + ctrls).count() === 1, id('aria-controls'), 'aria-controls (if present) points at an existing panel');

      /* open by keyboard */
      await p.focus(tg); await p.keyboard.press('Enter'); await p.waitForTimeout(450);
      let st = await panelState(p);
      ok(st.visible, id('open-keyboard'), `Enter on the toggle opens the panel (left=${st.left} right=${st.right})`);
      ok(await p.getAttribute(tg, 'aria-expanded') === 'true', id('aria-expanded'), 'toggle reports aria-expanded=true when open');
      ok(st.visible && st.left >= -1 && st.right <= w + 1, id('panel-in-viewport'), 'open panel fits inside the viewport');
      if (!st.focusInside) { await p.keyboard.press('Tab'); st = await panelState(p); }
      ok(st.focusInside, id('focus-into-panel'), 'focus moves into the panel on open (directly or on the next Tab)');

      /* Escape closes and returns focus */
      await p.keyboard.press('Escape'); await p.waitForTimeout(450);
      st = await panelState(p);
      ok(!st.visible, id('escape-closes'), 'Escape closes the panel');
      ok(await p.evaluate(s => document.activeElement === document.querySelector(s), tg), id('focus-return'), 'focus returns to the toggle after Escape');

      /* select by keyboard */
      const before = await activeId(p, t.list);
      await p.focus(tg); await p.keyboard.press('Space'); await p.waitForTimeout(450);
      const target = await p.evaluate(([l, cur]) => { const bs = [...document.querySelectorAll(l + ' [data-pid]')]; const pick = bs.find(x => x.dataset.pid !== cur && x.offsetParent !== null) || bs.find(x => x.dataset.pid !== cur); return pick ? pick.dataset.pid : null; }, [t.list, before]);
      ok(!!target, id('choices'), `more than one ${t.kind} is available to choose`);
      const stageBefore = await p.evaluate(() => (document.querySelector('[data-stage]') || {}).innerHTML || '');
      if (target) {
        await p.locator(`${t.list} [data-pid="${target}"]`).scrollIntoViewIfNeeded().catch(() => {});
        await p.focus(`${t.list} [data-pid="${target}"]`).catch(() => {});
        await p.keyboard.press('Enter'); await p.waitForTimeout(700);
      }
      ok(target && await activeId(p, t.list) === target, id('select-keyboard'), `Enter on a ${t.kind} selects it`);
      const stageAfter = await p.evaluate(() => (document.querySelector('[data-stage]') || {}).innerHTML || '');
      ok(stageAfter !== stageBefore && stageAfter.length > 0, id('preview-updates'), `preview updates after choosing a ${t.kind}`);
      st = await panelState(p);
      const tgAfter = await findToggle(p, t.name);
      if (st.visible && tgAfter) { await p.click(tgAfter); await p.waitForTimeout(450); st = await panelState(p); }
      ok(!st.visible, id('close-toggle'), 'the panel can be closed again (auto-close after choosing, or the toggle)');

      /* pointer selection */
      const tg2 = await findToggle(p, t.name);
      if (tg2) { await p.click(tg2); await p.waitForTimeout(450); }
      const target2 = await p.evaluate(([l, cur]) => { const bs = [...document.querySelectorAll(l + ' [data-pid]')]; const pick = bs.reverse().find(x => x.dataset.pid !== cur); return pick ? pick.dataset.pid : null; }, [t.list, await activeId(p, t.list)]);
      let tapped = false;
      if (target2) { try { await p.locator(`${t.list} [data-pid="${target2}"]`).click({ timeout: 4000 }); tapped = true; } catch (e) {} await p.waitForTimeout(700); }
      ok(tapped && await activeId(p, t.list) === target2, id('select-pointer'), `tapping a ${t.kind} selects it (no overlay intercepts the tap)`);

      /* preserved selection */
      const tg3 = await findToggle(p, t.name);
      if ((await panelState(p)).visible && tg3) { await p.click(tg3); await p.waitForTimeout(400); }
      if (tg3) { await p.click(tg3); await p.waitForTimeout(400); }
      ok(await activeId(p, t.list) === target2, id('preserved-reopen'), 'selection is preserved after closing and reopening the panel');
      await p.reload(); await p.waitForTimeout(1200);
      ok(await activeId(p, t.list) === target2, id('preserved-reload'), 'selection is preserved after a reload (draft)');

      }

      /* motion preview controls */
      if (t.kind === 'preset') {
        const play = p.locator('[data-play]');
        let played = false; try { await play.click({ timeout: 3000 }); played = true; } catch (e) {}
        ok(played, id('preview-play'), 'Play control is reachable and clickable');
      }

      /* responsive export */
      const ex = await p.evaluate(() => { const e = document.querySelector('.cx-st-app [data-export]'); if (!e) return null; const r = e.getBoundingClientRect(); return { left: r.left, right: r.right, w: r.width, h: r.height }; });
      ok(ex && ex.w >= 24 && ex.h >= 24 && ex.left >= -1 && ex.right <= w + 1, id('export-visible'), `Export control is visible inside the viewport (${ex ? Math.round(ex.left) + '..' + Math.round(ex.right) : 'missing'})`);
      let opened = false; try { await p.click('.cx-st-app [data-export]', { timeout: 3000 }); opened = true; } catch (e) {}
      await p.waitForTimeout(500);
      const dlg = await p.evaluate(() => { const d = [...document.querySelectorAll('[role=dialog], dialog[open], .cx-modal, .cx-code')].find(x => x.getBoundingClientRect().width > 0); if (!d) return null; const r = d.getBoundingClientRect(); return { left: r.left, right: r.right, tabs: d.querySelectorAll('[role=tab]').length }; });
      ok(opened && dlg && dlg.left >= -1 && dlg.right <= w + 1, id('export-dialog-fits'), `export dialog opens and fits the width (${dlg ? Math.round(dlg.left) + '..' + Math.round(dlg.right) : 'none'})`);
      ok(dlg && dlg.tabs >= 4, id('export-files'), `export dialog lists the generated files (${dlg ? dlg.tabs : 0})`);
      ok(await overflowX(p) <= 1, id('export-no-overflow'), 'no horizontal overflow with the export dialog open');
      await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    }
    await ctx.close();
  }

  /* desktop regression: panels stay inline, no drawer behaviour is forced on desktop */
  {
    const { ctx, p } = await session(1440);
    for (const t of TOOLS) {
      await p.goto(base + '#' + t.route); await p.waitForTimeout(900);
      const st = await panelState(p);
      ok(st.visible, `${t.kind}@1440:inline-panel`, `${t.label} ${t.kind} panel is visible inline on desktop`);
    }
    await ctx.close();
  }

  ok(errs.length === 0, 'page-errors', 'no page errors' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  const out = arg('json');
  if (out) fs.writeFileSync(out, JSON.stringify({ commit: require('child_process').execSync('git rev-parse HEAD', { cwd: root }).toString().trim(), widths: WIDTHS, failed, total: results.length, results }, null, 2));
  console.log(`\n${results.length - failed}/${results.length} passed`);
  await b.close(); server.close();
  process.exit(failed ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
