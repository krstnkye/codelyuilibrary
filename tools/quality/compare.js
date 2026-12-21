#!/usr/bin/env node
'use strict';
/*
 * Regression comparison between two Automated Quality Engine runs, usually on
 * different commits.
 *
 *   node tools/quality/compare.js <old report.json|run dir> <new report.json|run dir> [--out file.md] [--json file.json]
 *
 * Reports, per check: new failures (regressions), fixed failures, and status
 * changes, plus components whose fingerprint changed between the runs.
 * Exit code 1 when there is at least one regression.
 */
const fs = require('fs');
const path = require('path');

function load(p) {
  const f = fs.statSync(p).isDirectory() ? path.join(p, 'report.json') : p;
  return JSON.parse(fs.readFileSync(f, 'utf8'));
}

function compare(a, b) {
  const A = new Map(a.components.map((c) => [c.componentId, c]));
  const out = { from: a.sourceRevision, to: b.sourceRevision, regressions: [], fixes: [], changes: [], fingerprintChanged: [], onlyInOld: [], onlyInNew: [] };
  for (const nb of b.components) {
    const na = A.get(nb.componentId);
    if (!na) { out.onlyInNew.push(nb.componentId); continue; }
    if (na.fingerprint.sha256 !== nb.fingerprint.sha256) out.fingerprintChanged.push(nb.componentId);
    for (const [check, v] of Object.entries(nb.checks)) {
      const old = na.checks[check];
      if (!old || old.status === v.status) continue;
      const row = { componentId: nb.componentId, check, from: old.status, to: v.status, problems: v.problems || [] };
      if (v.status === 'fail' && old.status === 'pass') out.regressions.push(row);
      else if (old.status === 'fail' && v.status === 'pass') out.fixes.push(row);
      else out.changes.push(row);
    }
  }
  const B = new Set(b.components.map((c) => c.componentId));
  for (const id of A.keys()) if (!B.has(id)) out.onlyInOld.push(id);
  return out;
}

function toMarkdown(d) {
  const L = ['# Quality engine comparison', '', `From \`${d.from}\` to \`${d.to}\`.`, '', `Regressions: ${d.regressions.length}. Fixed: ${d.fixes.length}. Other status changes: ${d.changes.length}. Fingerprint changes: ${d.fingerprintChanged.length}.`, ''];
  const table = (title, rows) => { L.push('## ' + title, ''); if (!rows.length) { L.push('None.', ''); return; } L.push('| Component | Check | From | To | Detail |', '|---|---|---|---|---|'); for (const r of rows) L.push(`| ${r.componentId} | ${r.check} | ${r.from} | ${r.to} | ${(r.problems || []).join('; ').replace(/\|/g, '\\|').slice(0, 200)} |`); L.push(''); };
  table('Regressions', d.regressions); table('Fixed', d.fixes); table('Other changes', d.changes);
  L.push('## Fingerprint changes', '', d.fingerprintChanged.length ? d.fingerprintChanged.join(', ') : 'None.', '');
  if (d.onlyInOld.length || d.onlyInNew.length) L.push('## Coverage differences', '', `Only in old run: ${d.onlyInOld.length}. Only in new run: ${d.onlyInNew.length}.`, '');
  return L.join('\n');
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const files = args.filter((x, i) => !x.startsWith('--') && !(args[i - 1] || '').startsWith('--'));
  const opt = (k) => { const i = args.indexOf(k); return i >= 0 ? args[i + 1] : null; };
  if (files.length !== 2) { console.error('usage: compare.js <old> <new> [--out file.md] [--json file.json]'); process.exit(2); }
  const d = compare(load(files[0]), load(files[1]));
  const md = toMarkdown(d);
  if (opt('--out')) fs.writeFileSync(opt('--out'), md); else console.log(md);
  if (opt('--json')) fs.writeFileSync(opt('--json'), JSON.stringify(d, null, 1));
  process.exit(d.regressions.length ? 1 : 0);
}
module.exports = { compare, toMarkdown };
