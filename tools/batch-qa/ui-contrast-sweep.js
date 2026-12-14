// App-wide contrast + overflow + text-overflow sweep across routes, themes and widths.
// Needs: server on 127.0.0.1:8080 and a member account review@example.com / "violet lime charcoal shelf" (create with server/auth.js createAccount in a temp CODELY_DATA_DIR). Writes results to /tmp/qs.
const { chromium } = require('playwright');
const fs = require('fs');
const routes = (process.argv[2] || 'home,dashboard,components,templates,sections,playground,brand-kits,studio,learn,pricing,about,projects,create,collections,favorites,library,animations,showcase,explore,finder,settings,a11y,checker,prompts,ai,lab').split(',');
const widths = (process.argv[3] || '390,1440').split(',').map(Number);
const themes = ['dark', 'midnight', 'light'];
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const all = [];
  for (const theme of themes) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    await p.addInitScript(t => { try { localStorage.setItem('codely-intro-seen', 'true'); localStorage.setItem('codely-theme', t); } catch (e) {} }, theme);
    await p.goto('http://127.0.0.1:8080/#login'); await p.waitForSelector('#au-pass'); await p.waitForTimeout(600);
    await p.fill('#au-email', 'review@example.com'); await p.fill('#au-pass', 'violet lime charcoal shelf'); await p.click('button[type=submit]');
    await p.waitForSelector('#cx-acct', { timeout: 15000 });
    for (const w of widths) {
      await p.setViewportSize({ width: w, height: 900 });
      for (const r of routes) {
        await p.goto('http://127.0.0.1:8080/#' + r); await p.waitForTimeout(900);
        const res = await p.evaluate(() => {
          function parse(c) { const m = c.match(/[\d.]+/g); if (!m) return null; const v = m.map(Number); if (/^color\(srgb/.test(c)) { return [v[0]*255, v[1]*255, v[2]*255].concat(v.length > 3 ? [v[3]] : []); } return v; }
          function lum(m) { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(m[0]) + .7152 * f(m[1]) + .0722 * f(m[2]); }
          function bgOf(el) { while (el && el.nodeType === 1) { const cs = getComputedStyle(el); if (cs.backgroundImage !== 'none' && !/gradient/.test(cs.backgroundImage)) return null; const c = parse(cs.backgroundColor); if (c && (c.length < 4 || c[3] > .9)) return c; if (c && c.length === 4 && c[3] > 0.05) return null; el = el.parentElement; } return parse(getComputedStyle(document.body).backgroundColor); }
          const out = { low: [], overflow: document.documentElement.scrollWidth - innerWidth, clipped: [] };
          const main = document.querySelector('main') || document.body;
          const seen = new Set();
          for (const el of main.querySelectorAll('*')) {
            if (el.closest('.cl-preview,.pv,iframe,[data-recipe-preview],.cx-card-preview,.cx-prev,.rc-prev')) continue;
            const own = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1);
            if (!own) continue;
            const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
            if (r.width < 2 || r.height < 2 || cs.visibility === 'hidden' || +cs.opacity < .5) continue;
            if (el.closest('[aria-hidden=true],[disabled],.disabled')) continue;
            const fg = parse(cs.color); const bg = bgOf(el); if (!fg || !bg) continue;
            const a = fg.length === 4 ? fg[3] : 1; const mix = fg.slice(0, 3).map((v, i) => v * a + bg[i] * (1 - a));
            const L1 = lum(mix), L2 = lum(bg); const ratio = (Math.max(L1, L2) + .05) / (Math.min(L1, L2) + .05);
            const size = parseFloat(cs.fontSize), bold = +cs.fontWeight >= 700; const need = (size >= 24 || (bold && size >= 18.66)) ? 3 : 4.5;
            if (ratio < need) { const key = el.tagName + '.' + (el.className && el.className.baseVal === undefined ? el.className : '') ; if (!seen.has(key)) { seen.add(key); out.low.push({ el: key.slice(0, 70), text: el.textContent.trim().slice(0, 40), ratio: +ratio.toFixed(2), need }); } }
            if (el.scrollWidth > el.clientWidth + 2 && cs.overflowX === 'visible' && cs.whiteSpace === 'nowrap' && r.right > innerWidth) out.clipped.push(el.tagName + '.' + el.className + ' ' + el.textContent.trim().slice(0, 30));
          }
          return out;
        });
        all.push({ theme, w, r, ...res });
      }
    }
    await ctx.close();
  }
  fs.writeFileSync('/tmp/qs/sweep-' + (process.env.TAG || 'x') + '.json', JSON.stringify(all, null, 1));
  for (const x of all) if (x.low.length || x.overflow > 0 || x.clipped.length) console.log(x.theme, x.w, x.r, 'ovf', x.overflow, 'clip', x.clipped.length, JSON.stringify(x.low.slice(0, 6)));
  await b.close();
})();
