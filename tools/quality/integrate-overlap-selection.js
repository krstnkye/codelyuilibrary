'use strict';

/*
 * Reconciles the 22 recipes reviewed in CODELY_V5_OVERLAP_COMPARISON_ba0fc13.md.
 * It copies individual R({...}) calls from the exact approved source tree. It never
 * checks out a whole recipes file or applies either competing repair chain wholesale.
 *
 * Usage:
 *   node tools/quality/integrate-overlap-selection.js --check
 *   node tools/quality/integrate-overlap-selection.js --apply
 */
const fs = require('fs');
const path = require('path');
const cp = require('child_process');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..', '..');
const SOURCES = {
  v5: 'b4260c93753bc6cce8670b89ba12d6ced39d98bd',
  claude: 'ba0fc13592f4e7c0d96832685a21f7c29de2aeb5'
};
const SELECTION = {
  'inline-alert-notification': 'claude',
  'text-skeleton': 'v5',
  'searchable-dropdown': 'claude',
  'click-popover': 'v5',
  'card-carousel': 'v5',
  'tab-bar': 'v5',
  'centered-logo-navbar': 'v5',
  'gradient-divider': 'claude',
  'cta-banner': 'v5',
  'metric-dashboard-row': 'v5',
  'color-swatch': 'v5',
  'stats-counter': 'v5',
  'flip-digit-countdown': 'v5',
  'definition-tooltip': 'v5',
  'logo-and-newsletter-footer': 'v5',
  'gradient-fade-divider': 'claude',
  'content-placeholder-skeleton': 'claude',
  'dot-grid-pattern-background': 'claude',
  'video-speed-control-bar': 'claude',
  'event-countdown-card': 'v5',
  'organizational-chart-row': 'v5',
  'four-column-footer-with-newsletter': 'v5'
};

function rid(name) {
  return String(name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function digest(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}
function recipeFiles() {
  return fs.readdirSync(ROOT).filter(function (name) { return /^recipes-\d+\.js$/.test(name); }).sort(function (a, b) { return parseInt(a.slice(8), 10) - parseInt(b.slice(8), 10); });
}
function gitFile(ref, file) {
  return cp.execFileSync('git', ['show', ref + ':' + file], { cwd: ROOT, encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
}
function calls(source, file) {
  const found = [];
  const starts = [], callStart = /^[ \t]*R\(\{/gm;
  let match;
  while ((match = callStart.exec(source))) starts.push(match.index + match[0].indexOf('R'));
  starts.forEach(function (start) {
    let depth = 0, quote = '', escaped = false, lineComment = false, blockComment = false, end = -1;
    for (let i = start + 1; i < source.length; i++) {
      const ch = source[i], next = source[i + 1];
      if (lineComment) { if (ch === '\n') lineComment = false; continue; }
      if (blockComment) { if (ch === '*' && next === '/') { blockComment = false; i++; } continue; }
      if (quote) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === quote) quote = '';
        continue;
      }
      if (ch === '/' && next === '/') { lineComment = true; i++; continue; }
      if (ch === '/' && next === '*') { blockComment = true; i++; continue; }
      if (ch === "'" || ch === '"' || ch === '`') { quote = ch; continue; }
      if (ch === '(') depth++;
      else if (ch === ')') {
        depth--;
        if (depth === 0) { end = i + 1; if (source[end] === ';') end++; break; }
      }
    }
    if (end < 0) throw new Error('Unterminated recipe call in ' + file + ' at ' + start);
    const text = source.slice(start, end);
    found.push({ file: file, start: start, end: end, text: text });
  });
  return found;
}
function tree(ref) {
  const out = new Map();
  recipeFiles().forEach(function (file) {
    const source = ref ? gitFile(ref, file) : fs.readFileSync(path.join(ROOT, file), 'utf8');
    const entries = calls(source, file), values = [];
    new Function('R', 'window', source)(function (recipe) { values.push(recipe); }, {});
    if (entries.length !== values.length) throw new Error('Recipe call count mismatch in ' + file + ': source=' + entries.length + ' evaluated=' + values.length);
    entries.forEach(function (entry, index) {
      const value = values[index];
      if (!value || !value.n) throw new Error('Recipe call has no name in ' + file + ' at ' + entry.start);
      entry.id = rid(value.n); entry.name = value.n;
      if (out.has(entry.id)) throw new Error('Duplicate recipe id ' + entry.id + ' in ' + ref);
      entry.source = source;
      out.set(entry.id, entry);
    });
  });
  return out;
}

const mode = process.argv.includes('--apply') ? 'apply' : 'check';
const current = tree(null);
const sourceTrees = { v5: tree(SOURCES.v5), claude: tree(SOURCES.claude) };
const selected = [];
Object.keys(SELECTION).forEach(function (id) {
  const basis = SELECTION[id], now = current.get(id), wanted = sourceTrees[basis].get(id);
  if (!now) throw new Error('Current tree is missing ' + id);
  if (!wanted) throw new Error(SOURCES[basis] + ' is missing ' + id);
  selected.push({ id: id, basis: basis, source: SOURCES[basis], file: now.file, current: now, wanted: wanted, matches: now.text === wanted.text });
});

if (mode === 'apply') {
  const byFile = new Map();
  selected.filter(function (row) { return !row.matches; }).forEach(function (row) {
    if (!byFile.has(row.file)) byFile.set(row.file, []);
    byFile.get(row.file).push(row);
  });
  byFile.forEach(function (rows, file) {
    let source = fs.readFileSync(path.join(ROOT, file), 'utf8');
    rows.sort(function (a, b) { return b.current.start - a.current.start; }).forEach(function (row) {
      source = source.slice(0, row.current.start) + row.wanted.text + source.slice(row.current.end);
    });
    fs.writeFileSync(path.join(ROOT, file), source);
  });
}

const after = mode === 'apply' ? tree(null) : current;
const report = selected.map(function (row) {
  const actual = after.get(row.id);
  return {
    id: row.id,
    basis: row.basis,
    source: row.source,
    file: actual.file,
    sourceSha256: digest(row.wanted.text),
    actualSha256: digest(actual.text),
    matches: actual.text === row.wanted.text
  };
});
console.log(JSON.stringify({ mode: mode, count: report.length, matching: report.filter(function (row) { return row.matches; }).length, recipes: report }, null, 2));
if (report.some(function (row) { return !row.matches; })) process.exitCode = 1;
