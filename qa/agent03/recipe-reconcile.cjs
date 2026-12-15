/* Agent 03: component-level three-way reconciliation of recipe files.
   Splits each recipe file into R({...}) component blocks, keys them by component ID (slug of n),
   and compares base / ours / theirs per component instead of per line or per file.

     node qa/agent03/recipe-reconcile.cjs --base=<rev> --ours=<rev> --theirs=<rev> --files=1,2,4,5,6,8
       [--apply]                 write the merged files into the working tree (ours + theirs-only components)
       [--resolve=id:ours|theirs,...]  pick a side for components changed on both sides
       [--json=path] [--md=path]

   Rules: a component changed only on one side takes that side. A component changed identically on both
   sides is kept. A component changed differently on both sides is a conflict: ours is kept unless --resolve
   names a side, and --apply refuses to write a file with unresolved conflicts. Added/removed IDs are
   reported and never applied silently. */
'use strict';
const { execFileSync } = require('child_process');
const vm = require('vm'), fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = path.join(__dirname, '..', '..');
const ARGS = process.argv.slice(2);
const arg = n => { const a = ARGS.find(x => x.startsWith('--' + n + '=')); return a ? a.split('=').slice(1).join('=') : null; };
const flag = n => ARGS.includes('--' + n);
const slug = v => String(v).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const sha = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 16);
const show = (rev, file) => { try { return execFileSync('git', ['show', rev + ':' + file], { cwd: root, maxBuffer: 1 << 28 }).toString(); } catch (e) { return null; } };
const norm = s => s.replace(/\r\n/g, '\n').replace(/\s+$/, '');

function split(text) {
  text = text.replace(/\r\n/g, '\n');
  const starts = []; const re = /^R\(\{/gm; let m;
  while ((m = re.exec(text))) starts.push(m.index);
  const pre = text.slice(0, starts.length ? starts[0] : text.length);
  const blocks = starts.map((s, i) => {
    const raw = text.slice(s, i + 1 < starts.length ? starts[i + 1] : text.length);
    let rec = null;
    try { const box = { R: r => { rec = r; } }; vm.runInNewContext(raw, box, { timeout: 2000 }); } catch (e) { rec = null; }
    const id = rec && rec.n ? slug(rec.n) : 'unparsed-' + i;
    return { id, raw, rec };
  });
  return { pre, blocks };
}

function fields(a, b) {
  if (!a || !b) return [];
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  return [...keys].filter(k => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
}

const base = arg('base'), ours = arg('ours') || 'HEAD', theirs = arg('theirs');
if (!base || !theirs) { console.error('need --base and --theirs'); process.exit(2); }
const files = (arg('files') || '1,2,4,5,6,8').split(',').map(n => /\.js$/.test(n) ? n : 'recipes-' + n + '.js');
const resolve = Object.fromEntries((arg('resolve') || '').split(',').filter(Boolean).map(x => x.split(':')));
const report = { base, ours, theirs, generatedAt: new Date().toISOString(), files: [] };
let unresolvedTotal = 0;

for (const f of files) {
  const B = split(show(base, f) || ''), O = split(show(ours, f) || ''), T = split(show(theirs, f) || '');
  const map = x => new Map(x.blocks.map(b => [b.id, b]));
  const mb = map(B), mo = map(O), mt = map(T);
  const entry = { file: f, counts: { base: B.blocks.length, ours: O.blocks.length, theirs: T.blocks.length }, preambleChanged: { ours: norm(B.pre) !== norm(O.pre), theirs: norm(B.pre) !== norm(T.pre) }, components: [] };
  const ids = [...new Set([...mb.keys(), ...mo.keys(), ...mt.keys()])];
  const out = [];
  for (const id of ids) {
    const b = mb.get(id), o = mo.get(id), t = mt.get(id);
    const nb = b && norm(b.raw), no = o && norm(o.raw), nt = t && norm(t.raw);
    const oc = nb !== no, tc = nb !== nt;
    let status, take = 'ours';
    if (!oc && !tc) status = 'unchanged';
    else if (oc && !tc) status = 'ours-only';
    else if (!oc && tc) { status = 'theirs-only'; take = 'theirs'; }
    else if (no === nt) status = 'both-identical';
    else { status = 'conflict'; take = resolve[id] || 'unresolved'; }
    if (!b && (o || t)) status = 'added-' + status;
    if (b && (!o || !t)) { status = 'removed-on-' + (!o ? 'ours' : 'theirs'); take = 'ours'; }
    const c = { id, name: (o || t || b).rec && (o || t || b).rec.n, status, take,
      fingerprint: { base: nb ? sha(nb) : null, ours: no ? sha(no) : null, theirs: nt ? sha(nt) : null },
      fields: { ours: fields(b && b.rec, o && o.rec), theirs: fields(b && b.rec, t && t.rec) } };
    if (status !== 'unchanged') entry.components.push(c);
    if (take === 'unresolved') unresolvedTotal++;
  }
  /* merged text: ours order, swap in theirs blocks where chosen */
  for (const ob of O.blocks) {
    const c = entry.components.find(x => x.id === ob.id);
    out.push(c && c.take === 'theirs' && mt.get(ob.id) ? mt.get(ob.id).raw : ob.raw);
  }
  const added = entry.components.filter(c => /^added/.test(c.status) && !mo.has(c.id));
  entry.unresolved = entry.components.filter(c => c.take === 'unresolved').map(c => c.id);
  entry.addedOnTheirsOnly = added.map(c => c.id);
  entry.merged = O.pre + out.join('');
  report.files.push(entry);
}

const md = ['# Component-level recipe reconciliation', '', `base \`${base}\` · ours \`${ours}\` · theirs \`${theirs}\``, ''];
for (const e of report.files) {
  const by = s => e.components.filter(c => c.status === s);
  md.push(`## ${e.file}`, '', `Components: base ${e.counts.base}, ours ${e.counts.ours}, theirs ${e.counts.theirs}. Header changed: ours ${e.preambleChanged.ours}, theirs ${e.preambleChanged.theirs}.`, '');
  md.push('| Component ID | Status | Ours changed fields | Theirs changed fields | Take | base/ours/theirs fingerprint |', '|---|---|---|---|---|---|');
  for (const c of e.components) md.push(`| \`${c.id}\` | ${c.status} | ${c.fields.ours.join(', ') || '-'} | ${c.fields.theirs.join(', ') || '-'} | ${c.take} | ${c.fingerprint.base}/${c.fingerprint.ours}/${c.fingerprint.theirs} |`);
  md.push('', `Unresolved: ${e.unresolved.length ? e.unresolved.join(', ') : 'none'}. Added only on theirs (not applied): ${e.addedOnTheirsOnly.length ? e.addedOnTheirsOnly.join(', ') : 'none'}.`, '');
}
const j = arg('json'), m = arg('md');
if (j) fs.writeFileSync(j, JSON.stringify({ ...report, files: report.files.map(({ merged, ...r }) => r) }, null, 2));
if (m) fs.writeFileSync(m, md.join('\n'));
if (!j && !m) console.log(md.join('\n'));
for (const e of report.files) console.error(`${e.file}: ${e.components.length} changed, ${e.unresolved.length} unresolved, theirs-only ${e.components.filter(c => c.take === 'theirs').length}`);
if (flag('apply')) {
  if (unresolvedTotal) { console.error(unresolvedTotal + ' unresolved conflicts: nothing written'); process.exit(1); }
  for (const e of report.files) fs.writeFileSync(path.join(root, e.file), e.merged);
  console.error('applied ' + report.files.length + ' files');
}
