#!/usr/bin/env node
'use strict';
/*
 * Phase 11 stabilization: deduplicated defect ledger (one row per failing component ID of the
 * original 2,186 coverage run). Automated evidence only, never acceptance.
 *
 *   node tools/quality/stabilization-ledger.js --before <coverage dir> --after <full rerun dir>
 *        [--repairs docs/quality/stabilization/repaired-ids.json] [--out docs/quality/stabilization]
 *
 * <coverage dir> and <full rerun dir> hold stage folders (sN-*) with results.jsonl.
 * Writes DEFECT_LEDGER.csv and DEFECT_LEDGER.json; DEFECT_LEDGER.md is written by hand around them.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.resolve(__dirname, '..', '..');
const arg = (k, d) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const before = arg('--before'), after = arg('--after');
const outDir = path.resolve(ROOT, arg('--out', 'docs/quality/stabilization'));
const repairs = JSON.parse(fs.readFileSync(path.resolve(ROOT, arg('--repairs', 'docs/quality/stabilization/repaired-ids.json')), 'utf8')).components;

function load(dir) {
  const m = new Map(); if (!dir) return m;
  const stages = fs.readdirSync(dir).filter((d) => /^s\d/.test(d) && fs.existsSync(path.join(dir, d, 'results.jsonl')));
  for (const s of stages) for (const l of fs.readFileSync(path.join(dir, s, 'results.jsonl'), 'utf8').split('\n')) {
    if (!l) continue; const o = JSON.parse(l); o.__dir = path.join(dir, s); m.set(o.componentId, o); /* last attempt wins */
  }
  return m;
}
const B = load(before), A = load(after);
const fails = (o) => o ? Object.entries(o.checks).filter(([, v]) => v.status === 'fail').map(([k]) => k) : null;

const RID = ['as-featured-in-strip', 'sound-on-vsl-banner', 'or-text-divider'];
const PRIOR = { 'business-card-layout': 'c073d3f', 'six-digit-verification-entry': 'c073d3f', 'center-fade-gradient-rule': 'c073d3f' };
const MANUAL = {
  'logo-marquee': 'Logotype placeholders (WCAG 1.4.3 logotype exception); needs a person to decide if placeholder text reads as content',
  'logo-strip-with-caption': 'Logotype placeholders (WCAG 1.4.3 logotype exception), large 22px/800 text at 2.47:1',
  'inline-date-picker': 'Measured days are disabled buttons (inactive UI components are exempt from 1.4.3)',
  'date-range-picker': 'Measured days are disabled buttons (inactive UI components are exempt from 1.4.3)',
  'appointment-time-slot-picker': 'Measured slots are disabled (booked) buttons; exempt from 1.4.3',
  'size-and-colour-picker': 'XS is a disabled, struck-through out-of-stock size; exempt from 1.4.3',
  'numbered-step-card': 'Ghost watermark numeral (70px, 1.35:1). Designer decision: decorative (aria-hidden + visible step label) or raise to 3:1 (alpha .4)',
  'orbit-dots-loader': 'Deliberate reduced-motion alternative: spin replaced by an opacity fade (non-vestibular)',
  'infinite-scroll-loader': 'Deliberate reduced-motion alternative: status spinner slowed to 2s; essential-motion decision',
  'dna-helix-loader': 'Deliberate reduced-motion alternative: slowed to 6s but still translates 50px; recommend opacity-only fallback',
  'square-grid-pulse-loader': 'Deliberate reduced-motion alternative: pulse slowed to 4s; essential-motion decision',
  'print-page-header': 'Print-only by design (display:none on screen, @media print shows it); engine has no print-media check',
};
const HARNESS = {
  'pill-segmented-tabs': 'Contrast probe cannot see the sliding indicator layer behind the active label (screenshot: ink on lime)',
  'file-type-icon-set': 'Contrast probe cannot see the coloured badge layer behind the label (screenshot: ink on colour)',
  'gradient-pill-button-group': 'Contrast probe cannot see the gradient indicator behind the active label (screenshot)',
  'milestone-progress-track': 'Label is positioned outside the lime dot; probe used the ancestor background (screenshot)',
  'styled-range-slider': '::-moz-range-thumb rule dropped by Chromium by design; engine fixed in 714880a',
  'price-range-filter': '::-moz-range-thumb rule dropped by Chromium by design; engine fixed in 714880a',
  'variable-weight-wave-text': '@import counted as a dropped rule; engine fixed in 714880a',
};
const COMMIT = { 'B-export': '4bbf1e5', 'B-preview': 'c13f7b1', 'C-blank': '0e1f100', 'D-contrast': '6e47e09', 'D-names': '6e47e09', 'D-motion': '6e47e09', 'harness-css-valid': '714880a' };
// --commit-fingerprints FILE: { "<commit>": { "<id>": sha256 }, ... } in commit order (first = base).
// When given, a repair is attributed to every commit that changed that component's fingerprint
// (measured), instead of the workstream default above.
const MEASURED = {};
if (arg('--commit-fingerprints')) {
  const fp = JSON.parse(fs.readFileSync(path.resolve(ROOT, arg('--commit-fingerprints')), 'utf8')), cs = Object.keys(fp);
  for (let k = 1; k < cs.length; k++) for (const id of Object.keys(fp[cs[k]])) if (fp[cs[k]][id] !== fp[cs[k - 1]][id]) MEASURED[id] = (MEASURED[id] ? MEASURED[id] + '+' : '') + cs[k];
}
const COMMIT_OVERRIDE = Object.assign({ 'device-frame-video': '4bbf1e5+c13f7b1', 'single-offer-price-card': '4bbf1e5+c13f7b1', 'searchable-dropdown': 'c13f7b1', 'dual-panel-hero': 'c13f7b1+ff37b59' }, MEASURED);

const rows = [];
for (const [id, o] of B) {
  const f = fails(o); if (!f.length) continue;
  const nh = o.checks['no-h-overflow'] || {}, a = A.get(id), fa = fails(a);
  const rep = repairs[id];
  let cls, owner, status;
  if (RID.includes(id)) { cls = 'engine-or-app-defect (rid() leading dash)'; owner = 'Codex 02 (app.js rid())'; }
  else if (PRIOR[id]) { cls = 'prior-candidate-repair (c073d3f; coverage ran without it)'; owner = 'Claude 01 candidate; Codex 03 acceptance'; }
  else if (HARNESS[id]) { cls = 'harness-defect'; owner = 'Claude 01 (quality engine)'; }
  else if (MANUAL[id]) { cls = 'manual-review'; owner = 'Codex 03 / founder decision'; }
  else if (rep) { cls = 'component-defect'; owner = 'Claude 01 candidate; Codex 03 acceptance'; }
  else if (f.length === 1 && f[0] === 'controls') { cls = 'shared-subsystem SYS-03 (motion controls)'; owner = 'Codex 02 (core/customize.js)'; }
  else { cls = 'unclassified'; owner = '?'; }
  if (rep && (rep.knownOpen || []).length) cls += ' + SYS-03 controls open';
  const openAfter = fa ? fa : null;
  if (!a) status = 'not re-run';
  else if (!fa.length) status = HARNESS[id] && !rep ? 'automated pass after engine fix (harness)' : 'automated pass (candidate, awaiting Codex 03)';
  else if (MANUAL[id] || HARNESS[id]) status = 'open: ' + (MANUAL[id] ? 'manual review' : 'harness false positive') + ' (' + fa.join('+') + ')';
  else status = 'open (' + fa.join('+') + ')';
  const ev = (rec, sub) => rec ? path.relative(ROOT, path.join(rec.__dir, 'evidence', id)).replace(/\\/g, '/') : '';
  rows.push({
    id, stage: path.basename(o.__dir), checksFailed: f.join('+'), checksCount: f.length,
    viewports: (nh.failingViewports || []).join(' '),
    measurement: (f.map((k) => (o.checks[k].problems || [])[0]).filter(Boolean)[0] || '').replace(/[\r\n]+/g, ' ').slice(0, 200),
    fingerprintBefore: o.fingerprint.sha256.slice(0, 16), class: cls, owner, status,
    workstreams: rep ? rep.workstreams.join('+') : (PRIOR[id] ? 'prior' : ''),
    repairCommit: COMMIT_OVERRIDE[id] || (rep ? COMMIT[rep.workstreams[0]] : PRIOR[id] || ''),
    fingerprintAfter: a ? a.fingerprint.sha256.slice(0, 16) : '', checksFailedAfter: openAfter ? openAfter.join('+') : '',
    note: MANUAL[id] || HARNESS[id] || '',
    evidenceBefore: ev(o), evidenceAfter: ev(a),
  });
}
rows.sort((x, y) => x.id.localeCompare(y.id));
const cols = Object.keys(rows[0]);
const csv = [cols.join(',')].concat(rows.map((r) => cols.map((c) => { const v = String(r[c]); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }).join(','))).join('\n') + '\n';
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'DEFECT_LEDGER.csv'), csv);
const summary = { byClass: {}, byStatus: {}, total: rows.length, beforeFail: rows.length, afterPass: rows.filter((r) => r.status.startsWith('automated pass')).length };
for (const r of rows) { const k = r.class.replace(/ \+ SYS-03.*/, ''); summary.byClass[k] = (summary.byClass[k] || 0) + 1; const s = r.status.replace(/ \(.*/, ''); summary.byStatus[s] = (summary.byStatus[s] || 0) + 1; }
fs.writeFileSync(path.join(outDir, 'DEFECT_LEDGER.json'), JSON.stringify({ schema: 'codely-stabilization-ledger/1', certification: 'automated-only', generatedAt: new Date().toISOString(), before, after, summary, rows }, null, 1));
console.log(JSON.stringify(summary, null, 1));
