'use strict';
/* Candidate component repairs (awaiting Codex 03 independent acceptance): real-browser
   regression through the Automated Quality Engine. Each repaired component must have no
   horizontal overflow and a visible, non-zero root at 320/360/390/768/1024/1440 and in
   the standalone export at 390/1440, and keep customization, clipboard, download and
   both ZIP exports passing.   npm run e2e:repairs */
const path = require('path'), fs = require('fs'), os = require('os');
const { execFileSync } = require('child_process');
const ROOT = path.join(__dirname, '..');
const REPAIRED = ['business-card-layout', 'six-digit-verification-entry', 'center-fade-gradient-rule'];
const MUST_PASS = ['preview-render', 'nonzero-size', 'no-h-overflow', 'css-valid', 'html-valid', 'clipboard', 'standalone-export', 'zip-parity', 'controls', 'asset-refs'];
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-repairs-'));
execFileSync(process.execPath, [path.join(ROOT, 'tools/quality/engine.js'), '--ids', REPAIRED.join(','), '--workers', '1', '--out', out], { stdio: 'inherit' });
let failed = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) failed++; };
const recs = new Map();
for (const l of fs.readFileSync(path.join(out, 'results.jsonl'), 'utf8').split('\n').filter(Boolean)) { const r = JSON.parse(l); recs.set(r.componentId, r); }
for (const id of REPAIRED) {
  const r = recs.get(id);
  ok(!!r, id + ': was measured');
  if (!r) continue;
  for (const c of MUST_PASS) ok(r.checks[c].status === 'pass', id + ': ' + c + ' passes' + (r.checks[c].status !== 'pass' ? ' (' + r.checks[c].status + ': ' + (r.checks[c].problems || []).join('; ') + ')' : ''));
  for (const [w, m] of Object.entries(r.viewportMeasurements || {})) ok(m.overflowCssPx === 0 && m.root && m.root.w > 0, id + ': ' + w + 'px overflow 0 and root width ' + (m.root && m.root.w));
  for (const [w, m] of Object.entries(r.exportMeasurements || {})) ok(m.overflowCssPx === 0, id + ': standalone export ' + w + 'px overflow 0');
}
const v = JSON.parse(fs.readFileSync(path.join(out, 'contract-validation.json'), 'utf8'));
ok(!v.schemaErrors.length && !v.semanticErrors.length, 'contract report is valid');
fs.rmSync(out, { recursive: true, force: true });
console.log(failed ? failed + ' failed' : 'All repair regression checks passed');
process.exit(failed ? 1 : 0);
