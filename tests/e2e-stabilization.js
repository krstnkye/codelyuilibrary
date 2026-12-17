'use strict';
/* Phase 11 stabilization candidate repairs (awaiting Codex 03 independent acceptance): real-browser
   regression through the Automated Quality Engine for every ID in
   docs/quality/stabilization/repaired-ids.json. Every check must pass except the checks a
   component lists under knownOpen (SYS-03 motion controls, owned by Codex 02), and those must
   still be the only failures. Preview at 320/360/390/768/1024/1440 and the standalone export at
   390/1440 must have no horizontal overflow and visible content (the engine's visible-area measure: a closed modal's root is legitimately 0x0 while its trigger is visible).
     npm run e2e:stabilization            (all IDs, 3 workers)
     npm run e2e:stabilization -- a,b     (only these IDs) */
const path = require('path'), fs = require('fs'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'docs/quality/stabilization/repaired-ids.json'), 'utf8'));
const only = process.argv[2] ? new Set(process.argv[2].split(',')) : null;
const ids = Object.keys(manifest.components).filter((id) => !only || only.has(id));
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-stabilization-'));
execFileSync(process.execPath, [path.join(ROOT, 'tools/quality/engine.js'), '--ids', ids.join(','), '--workers', '3', '--out', out], { stdio: 'inherit' });
let failed = 0;
const ok = (c, m) => { if (!c) { console.log('FAIL ' + m); failed++; } };
const recs = new Map();
for (const l of fs.readFileSync(path.join(out, 'results.jsonl'), 'utf8').split('\n').filter(Boolean)) { const r = JSON.parse(l); recs.set(r.componentId, r); }
for (const id of ids) {
  const r = recs.get(id), open = new Set(manifest.components[id].knownOpen || []);
  ok(!!r, id + ': was measured');
  if (!r) continue;
  for (const [c, v] of Object.entries(r.checks)) {
    if (v.status === 'fail' && !open.has(c)) ok(false, `${id}: ${c} fails (${(v.problems || []).join('; ')})`);
  }
  for (const [w, m] of Object.entries(r.viewportMeasurements || {})) ok(m.overflowCssPx === 0 && m.visibleAreaPx > 0, `${id}: ${w}px overflow ${m.overflowCssPx}, visible area ${m.visibleAreaPx}px² (root ${m.root && m.root.el} ${m.root && m.root.w}x${m.root && m.root.h})`);
  for (const [w, m] of Object.entries(r.exportMeasurements || {})) ok(m.overflowCssPx === 0, `${id}: standalone export ${w}px overflow ${m.overflowCssPx}`);
}
const v = JSON.parse(fs.readFileSync(path.join(out, 'contract-validation.json'), 'utf8'));
ok(!v.schemaErrors.length && !v.semanticErrors.length, 'contract report is valid');
console.log(`${ids.length} component(s) checked; evidence kept in ${out}`);
console.log(failed ? failed + ' failed' : 'All stabilization regression checks passed');
process.exit(failed ? 1 : 0);
