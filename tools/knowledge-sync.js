#!/usr/bin/env node
/* Codely Knowledge Core sync.
   Rebuilds the knowledge snapshot from the published component registry and approved docs,
   compares it with the last synced index (by id and content hash), validates every record,
   and writes:
     data/knowledge-index.json        public metadata + content hashes (no source code, no secrets)
     data/knowledge-sync-report.json  added / updated / renamed / removed + validation results
   The running server already rebuilds its knowledge when source files change; this command
   records each sync, shows what changed, and fails (exit 1) on validation errors.
   Usage: node tools/knowledge-sync.js [--check]   (--check validates and reports without writing) */
'use strict';
const fs = require('fs');
const path = require('path');
const { buildKnowledge } = require('../server/knowledge/core.js');
const Prompts = require('../core/prompts.js');

const root = path.join(__dirname, '..');
const indexFile = path.join(root, 'data', 'knowledge-index.json');
const reportFile = path.join(root, 'data', 'knowledge-sync-report.json');
const checkOnly = process.argv.indexOf('--check') !== -1;

function validate(k) {
  const errors = [], warnings = [];
  const cats = new Set(k.categories.map(function (c) { return c.id; }));
  const names = {};
  k.components.forEach(function (c) {
    if (!c.id || !/^[a-z0-9-]+$/.test(c.id)) errors.push(c.name + ': invalid id "' + c.id + '"');
    if (!c.name) errors.push(c.id + ': missing name');
    if (!cats.has(c.category)) errors.push(c.id + ': unknown category "' + c.category + '"');
    if (!c.size.html && !c.size.css) errors.push(c.id + ': no HTML or CSS source');
    if (!c.description) warnings.push(c.id + ': no description (harder for Codely AI to recommend)');
    if (names[c.id]) errors.push(c.id + ': duplicate id (also ' + names[c.id] + ')');
    names[c.id] = c.sourceFile || 'unknown file';
  });
  k.docs.forEach(function (d) { if (!d.title) errors.push(d.id + ': document without a title'); });
  Prompts.validate(k.prompts, k.byId).forEach(function (e) { errors.push(e); });
  return { errors: errors, warnings: warnings };
}

function diff(prevList, next) {
  const before = {}, after = {};
  (prevList || []).forEach(function (c) { before[c.id] = c; });
  next.forEach(function (c) { after[c.id] = c; });
  let added = next.filter(function (c) { return !before[c.id]; }).map(function (c) { return c.id; });
  let removed = Object.keys(before).filter(function (id) { return !after[id]; });
  const updated = next.filter(function (c) { return before[c.id] && before[c.id].hash !== c.hash; }).map(function (c) { return c.id; });
  const renamed = [];
  removed.forEach(function (oldId) {
    const match = next.find(function (c) { return added.indexOf(c.id) !== -1 && c.hash === before[oldId].hash; });
    if (match) renamed.push({ from: oldId, to: match.id });
  });
  added = added.filter(function (id) { return !renamed.some(function (r) { return r.to === id; }); });
  removed = removed.filter(function (id) { return !renamed.some(function (r) { return r.from === id; }); });
  return { added: added, updated: updated, renamed: renamed, removed: removed };
}

const started = Date.now();
const k = buildKnowledge(root);
let prev = null; try { prev = JSON.parse(fs.readFileSync(indexFile, 'utf8')); } catch (e) { /* first sync */ }
const v = validate(k);
const changes = diff(prev && prev.components, k.components);
const promptChanges = diff(prev && prev.prompts, k.prompts);
const index = {
  schemaVersion: 1,
  syncedAt: new Date().toISOString(),
  stats: k.stats,
  categories: k.categories,
  components: k.components.map(function (c) {
    return { id: c.id, name: c.name, category: c.category, tags: c.tags, frameworks: c.frameworks, sourceFile: c.sourceFile, hash: c.hash, status: c.status };
  }),
  prompts: k.prompts.map(function (p) { return { id: p.id, title: p.title, category: p.category, hash: p.hash, status: p.status }; }),
  docs: k.docs.map(function (d) { return { id: d.id, kind: d.kind, title: d.title, href: d.href }; })
};
const report = {
  syncedAt: index.syncedAt, previousSync: prev ? prev.syncedAt : null, durationMs: Date.now() - started,
  totals: { components: k.stats.components, categories: k.stats.categories, prompts: k.stats.prompts, docs: k.docs.length },
  changes: changes, promptChanges: promptChanges, validation: { errors: v.errors, warnings: v.warnings.length, warningSamples: v.warnings.slice(0, 20) }
};

console.log('Codely Knowledge Core: ' + k.stats.components + ' components, ' + k.stats.categories + ' categories, ' + k.stats.prompts + ' prompts, ' + k.docs.length + ' docs.');
console.log('Changes since ' + (prev ? prev.syncedAt : 'never') + ': +' + changes.added.length + ' added, ~' + changes.updated.length + ' updated, ' + changes.renamed.length + ' renamed, -' + changes.removed.length + ' removed.');
['added', 'updated', 'removed'].forEach(function (key) { if (changes[key].length) console.log('  ' + key + ': ' + changes[key].slice(0, 15).join(', ') + (changes[key].length > 15 ? ' ...' : '')); });
changes.renamed.forEach(function (r) { console.log('  renamed: ' + r.from + ' -> ' + r.to); });
console.log('Prompts: +' + promptChanges.added.length + ' added, ~' + promptChanges.updated.length + ' updated, -' + promptChanges.removed.length + ' removed.');
console.log('Validation: ' + v.errors.length + ' errors, ' + v.warnings.length + ' warnings.');
v.errors.slice(0, 20).forEach(function (e) { console.log('  error: ' + e); });

if (!checkOnly && !v.errors.length) {
  fs.writeFileSync(indexFile, JSON.stringify(index, null, 1) + '\n');
  fs.writeFileSync(reportFile, JSON.stringify(report, null, 2) + '\n');
  console.log('Wrote data/knowledge-index.json and data/knowledge-sync-report.json.');
}
process.exit(v.errors.length ? 1 : 0);
