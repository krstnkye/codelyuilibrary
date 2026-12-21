/* Agent 03: per-component source fingerprints, so accepted components can be retested only when they change.
     node qa/agent03/component-fingerprints.cjs [--root=<checkout>] [--out=path]       write a manifest
     node qa/agent03/component-fingerprints.cjs --diff=old.json,new.json              list components to retest
   A fingerprint is sha256 over every field of the loaded recipe (after recipe-accessibility.js runs),
   plus separate hashes of its html, css and js so a retest can be scoped to preview, customization or export. */
'use strict';
const { execFileSync } = require('child_process');
const vm = require('vm'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..', '..');
const ARGS = process.argv.slice(2);
const arg = n => { const a = ARGS.find(x => x.startsWith('--' + n + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const slug = v => String(v).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const h = s => crypto.createHash('sha256').update(String(s == null ? '' : s)).digest('hex');

const d = arg('diff');
if (d) {
  const [a, b] = d.split(',').map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
  const out = { from: a.rev, to: b.rev, added: [], removed: [], changed: [] };
  for (const id of Object.keys(b.components)) {
    const x = a.components[id], y = b.components[id];
    if (!x) out.added.push(id);
    else if (x.sha256 !== y.sha256) out.changed.push({ id, parts: ['html', 'css', 'js', 'meta'].filter(k => x[k] !== y[k]) });
  }
  for (const id of Object.keys(a.components)) if (!b.components[id]) out.removed.push(id);
  console.log(JSON.stringify(out, null, 2));
  process.exit(0);
}

const srcRoot = path.resolve(arg('root') || root);
const { loadRegistry } = require(path.join(srcRoot, 'tools', 'lib', 'registry.js'));
const reg = loadRegistry(srcRoot);
const index = fs.readFileSync(path.join(srcRoot, 'index.html'), 'utf8');
const loaded = new Set([...index.matchAll(/src="(recipes-\d+\.js)"/g)].map(m => m[1]));
const files = reg.recipeFiles;
const ser = v => typeof v === 'function' ? v.toString() : JSON.stringify(v);
const comps = {}; const dupes = [];
for (const rec of reg.recipes) {
  const id = rec.id || slug(rec.n || rec.title);
  if (comps[id]) { dupes.push(id); continue; }
  const keys = Object.keys(rec).sort();
  const { h: html, css, js, ...meta } = rec;
  comps[id] = { file: rec.__sourceFile, cat: rec.c, loaded: loaded.has(rec.__sourceFile), sha256: h(keys.map(k => k + '=' + ser(rec[k])).join('\n')), html: h(html).slice(0, 16), css: h(css).slice(0, 16), js: h(ser(js)).slice(0, 16), meta: h(JSON.stringify(meta)).slice(0, 16) };
}
const rev = null;
let head = null; try { head = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: srcRoot }).toString().trim(); } catch (e) {}
const manifest = { rev: head, root: path.relative(root, srcRoot) || '.', dirty: execFileSync('git', ['status', '--porcelain', '--', 'recipes-*.js', 'recipe-accessibility.js'], { cwd: srcRoot }).toString().trim().length > 0, generatedAt: new Date().toISOString(), files: files.length, total: Object.keys(comps).length, loadedTotal: Object.values(comps).filter(c => c.loaded).length, duplicateNamesSkipped: dupes, components: comps };
const out = arg('out');
if (out) fs.writeFileSync(out, JSON.stringify(manifest, null, 1)); else console.log(JSON.stringify(manifest, null, 1));
console.error(`${manifest.total} components (${manifest.loadedTotal} loaded by index.html) in ${files.length} files; ${dupes.length} duplicate names skipped`);
