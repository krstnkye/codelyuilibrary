// usage: node aboutcheck.js <label>  -> screenshots + JSON metrics for About promise and ecosystem
// Needs: server on 127.0.0.1:8080 and a member account review@example.com / "violet lime charcoal shelf" (create with server/auth.js createAccount in a temp CODELY_DATA_DIR). Writes results to /tmp/qs.
const { chromium } = require('playwright');
const fs = require('fs');
const label = process.argv[2] || 'run';
const widths = [320, 360, 390, 768, 1024, 1280, 1440, 1920];
const themes = ['dark', 'midnight', 'light'];
fs.mkdirSync('/tmp/qs/about/' + label, { recursive: true });
function lum(c) { const m = c.match(/[\d.]+/g).map(Number); const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(m[0]) + .7152 * f(m[1]) + .0722 * f(m[2]); }
function ratio(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); }
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  const out = [];
  for (const theme of themes) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage(); const errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.addInitScript(t => { try { localStorage.setItem('codely-intro-seen', 'true'); localStorage.setItem('codely-theme', t); } catch (e) {} }, theme);
    await p.goto('http://127.0.0.1:8080/#login'); await p.waitForSelector('#au-pass'); await p.waitForTimeout(600);
    await p.fill('#au-email', 'review@example.com'); await p.fill('#au-pass', 'violet lime charcoal shelf'); await p.click('button[type=submit]');
    await p.waitForSelector('#cx-acct', { timeout: 15000 });
    for (const w of widths) {
      await p.setViewportSize({ width: w, height: 900 });
      await p.goto('http://127.0.0.1:8080/#about'); await p.waitForTimeout(900);
      const m = await p.evaluate(() => {
        const r = { theme: document.documentElement.getAttribute('data-theme'), overflow: document.documentElement.scrollWidth - innerWidth };
        const pr = document.querySelector('.cx-about-promise');
        const bgOf = el => { while (el) { const c = getComputedStyle(el).backgroundColor; if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c; el = el.parentElement; } return 'rgb(255,255,255)'; };
        r.promise = [...pr.querySelectorAll('.cx-eyebrow,h2,p,.btn')].map(e => ({ t: e.tagName + '.' + e.className, fg: getComputedStyle(e).color, bg: bgOf(e) }));
        r.eco = [...document.querySelectorAll('.cx-about-ecosystem')].map(list => [...list.querySelectorAll('article')].map(a => {
          const d = a.querySelector('div'), p = a.querySelector('p'), l = a.querySelector('a');
          const R = e => e ? Math.round(e.getBoundingClientRect().left) : null;
          return { name: R(d), desc: R(p), link: R(l), descTop: p ? Math.round(p.getBoundingClientRect().top - a.getBoundingClientRect().top) : null, h: Math.round(a.getBoundingClientRect().height), aw: Math.round(a.getBoundingClientRect().right) , over: a.scrollWidth - a.clientWidth };
        }));
        return r;
      });
      m.width = w; m.errs = errs.slice();
      m.promise.forEach(x => { x.ratio = +ratio(x.fg, x.bg).toFixed(2); });
      out.push(m);
      if ([320, 390, 1440].includes(w)) {
        for (const [sel, nm] of [['.cx-about-promise', 'promise'], ['[data-about-product]', 'eco']]) {
          const el = await p.$(sel); if (!el) continue;
          const target = nm === 'eco' ? await p.evaluateHandle(() => document.querySelector('[data-about-product]').closest('section')) : el;
          await target.screenshot({ path: `/tmp/qs/about/${label}/${nm}-${theme}-${w}.png` });
        }
      }
    }
    await ctx.close();
  }
  fs.writeFileSync(`/tmp/qs/about/${label}/metrics.json`, JSON.stringify(out, null, 1));
  for (const m of out) {
    const low = m.promise.filter(x => x.ratio < 4.5).map(x => x.t.split('.')[0] + ':' + x.ratio);
    const e = m.eco[0];
    const cols = w => [...new Set(e.map(r => r[w]).filter(v => v !== null))];
    console.log(m.theme, m.width, 'overflow', m.overflow, 'lowContrast', low.join(' ') || '-', 'eco desc x', cols('desc').join('/'), 'link x', cols('link').join('/'), 'errs', m.errs.length);
  }
  await b.close();
})();
