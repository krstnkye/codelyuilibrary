#!/usr/bin/env node
'use strict';
// Phase 11.1: write a before/after contact sheet (index.html) for a folder holding
// gallery-before/, gallery-after/, gallery-shared-patch/ and GALLERY_DEFECT_LEDGER_P111.csv.
// Usage: node tools/quality/phase11.1/evidence-index.js <evidenceDir> <ledgerCsv>
const fs = require('fs');
const path = require('path');
const [dir, csv] = process.argv.slice(2);
const lines = fs.readFileSync(csv, 'utf8').trim().split('\n');
const head = lines[0].split(',');
const parse = (l) => { const out = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; };
const rows = lines.slice(1).map((l) => Object.fromEntries(parse(l).map((v, i) => [head[i], v]))).filter((r) => r.overflowBefore !== '');
const has = (sub, f) => fs.existsSync(path.join(dir, sub, f));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const img = (sub, f) => (has(sub, f) ? `<img src="${sub}/${f}" alt="${esc(sub + ' ' + f)}" loading="lazy">` : '<span class="na">n/a</span>');
const sharedShot = (id) => fs.existsSync(path.join(dir, 'gallery-shared-patch')) && fs.readdirSync(path.join(dir, 'gallery-shared-patch')).find((f) => f === id + '.shared.png');
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Phase 11.1 gallery card: before / after</title>
<style>body{font:14px/1.4 system-ui,sans-serif;margin:24px;background:#fff;color:#111}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:6px;vertical-align:top;text-align:left}img{width:278px;display:block}.na{color:#777}code{font-size:12px}</style></head><body>
<h1>Phase 11.1 gallery card (278px, app width 320): before (ba0fc13) / after (branch) / after + shared patch</h1>
<p>${rows.length} IDs. Overflow in px from the gallery-card probe. Screenshots at DPR 2.</p>
<table><thead><tr><th>ID</th><th>Root cause / status</th><th>Before</th><th>After</th><th>After + SYS-P111</th></tr></thead><tbody>
${rows.map((r) => { const s = sharedShot(r.id); return `<tr><td><code>${esc(r.id)}</code><br>${r.overflowBefore} → ${r.overflowAfter}px</td><td>${esc(r.rootCause)}<br>${esc(r.status)}</td><td>${img('gallery-before', r.id + '.png')}</td><td>${img('gallery-after', r.id + '.png')}</td><td>${s ? img('gallery-shared-patch', s) : ''}</td></tr>`; }).join('\n')}
</tbody></table></body></html>
`;
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log('wrote', path.join(dir, 'index.html'), rows.length);
