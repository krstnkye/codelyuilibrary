// Applies narrow-tier-fixes.json to the recipe sources (Phase 11.1, Workstream A).
// For each ID it finds that recipe's R({...}) block, appends "@media <bp>{<css>}" to the end of its css
// template literal, and verifies the result by re-evaluating the file. Idempotent: an entry already
// present is skipped. usage: node tools/quality/phase11.1/apply-narrow-tier.js [--check]
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const FIX = require('./narrow-tier-fixes.json');
const CHECK = process.argv.includes('--check');
const rid = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
const files = fs.readdirSync(ROOT).filter((f) => /^recipes-\d+\.js$/.test(f));
const block = (e) => (typeof e === 'string' ? { media: '(max-width:319px)', css: e } : e);
/* The customiser (core/customize.js rulesFor) reads every rule whose selector is exactly the recipe's main selector,
   media blocks included, so a narrow-tier rule on that bare selector would add or change customisation controls.
   Such rules are written as ":where(body) <sel>": same specificity, later in the source, invisible to the customiser. */
const guard = (css, sel) => !sel ? css : css.replace(/([^{}]+)\{/g, (all, sels) => sels.split(',').map((s) => (s.trim() === sel ? ':where(body) ' + s.trim() : s)).join(',') + '{');
const rule = (e, sel) => '\n@media ' + block(e).media + '{' + guard(block(e).css, sel) + '}';

function load(src) { const out = []; new Function('R', 'window', src)((r) => out.push(r), {}); return out; }

let applied = 0, present = 0; const missing = [];
for (const f of files) {
  let src = fs.readFileSync(path.join(ROOT, f), 'utf8'); let changed = false;
  for (const r of load(src)) {
    const id = rid(r.n), e = FIX[id]; if (!e || id[0] === '_') continue;
    if (r.css.endsWith(rule(e, r.s))) { present++; continue; }
    if (CHECK) { missing.push(id); continue; }
    const at = src.indexOf("n:'" + r.n.replace(/'/g, "\\'") + "'");
    if (at < 0) throw new Error('cannot locate ' + id + ' in ' + f);
    /* css is a template literal (multi-line) in older files and a quoted one-line string in newer ones */
    const next = src.indexOf('\nR({', at), m = /css:([`'"])/.exec(src.slice(at, next > 0 ? next : undefined));
    if (!m) throw new Error('no css string for ' + id);
    const q = m[1]; let i = at + m.index + 5; while (src[i] !== q || src[i - 1] === '\\') i++;
    src = src.slice(0, i) + (q === "`" ? rule(e, r.s) : rule(e, r.s).replace('\n', '\\n')) + src.slice(i); changed = true; applied++;
  }
  if (changed) {
    const check = load(src);
    for (const r of check) { const e = FIX[rid(r.n)]; if (e && !r.css.endsWith(rule(e, r.s))) throw new Error('verify failed ' + rid(r.n)); }
    fs.writeFileSync(path.join(ROOT, f), src);
  }
}
const want = Object.keys(FIX).filter((k) => k[0] !== '_').length;
console.log(JSON.stringify({ want, applied, alreadyPresent: present, missing }));
if (CHECK && (missing.length || present !== want)) process.exit(1);
