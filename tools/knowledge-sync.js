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
const crypto = require('crypto');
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
  k.resources.forEach(function (resource) {
    if (!resource.key || !resource.name || !resource.source) errors.push((resource.key || 'resource') + ': incomplete approved resource');
    resource.relations.forEach(function (relation) { if (!k.resourceByKey[relation.target]) errors.push(resource.key + ': missing relationship target ' + relation.target); });
  });
  k.resourceDiagnostics.forEach(function (diagnostic) {
    const message = (diagnostic.key || diagnostic.source) + ': ' + diagnostic.message;
    if (/^(data\/resource-registry\.json|examples\/platform-engine-example\.js)/.test(diagnostic.source)) errors.push(message);
    else warnings.push(message);
  });
  return { errors: errors, warnings: warnings };
}

function diff(prevList, next, keyField) {
  keyField = keyField || 'id';
  const before = {}, after = {};
  (prevList || []).forEach(function (c) { before[c[keyField]] = c; });
  next.forEach(function (c) { after[c[keyField]] = c; });
  let added = next.filter(function (c) { return !before[c[keyField]]; }).map(function (c) { return c[keyField]; });
  let removed = Object.keys(before).filter(function (id) { return !after[id]; });
  const updated = next.filter(function (c) { return before[c[keyField]] && before[c[keyField]].hash !== c.hash; }).map(function (c) { return c[keyField]; });
  const renamed = [];
  removed.forEach(function (oldId) {
    const match = next.find(function (c) { return added.indexOf(c[keyField]) !== -1 && c.hash === before[oldId].hash; });
    if (match) renamed.push({ from: oldId, to: match[keyField] });
  });
  added = added.filter(function (id) { return !renamed.some(function (r) { return r.to === id; }); });
  removed = removed.filter(function (id) { return !renamed.some(function (r) { return r.from === id; }); });
  return { added: added, updated: updated, renamed: renamed, removed: removed };
}

function digest(value) { return crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 16); }
function docsForIndex(docs) {
  return docs.map(function (d) { return { id: d.id, kind: d.kind, title: d.title, href: d.href, hash: digest([d.summary, d.body, d.status, d.level, d.related]) }; });
}

const started = Date.now();
const k = buildKnowledge(root);
let prev = null; try { prev = JSON.parse(fs.readFileSync(indexFile, 'utf8')); } catch (e) { /* first sync */ }
const v = validate(k);
const changes = diff(prev && prev.components, k.components);
const promptChanges = diff(prev && prev.prompts, k.prompts);
const resourceChanges = diff(prev && prev.resources, k.resources, 'key');
const indexedDocs = docsForIndex(k.docs);
const index = {
  schemaVersion: 2,
  syncedAt: new Date().toISOString(),
  stats: k.stats,
  categories: k.categories,
  components: k.components.map(function (c) {
    return { id: c.id, name: c.name, category: c.category, tags: c.tags, frameworks: c.frameworks, sourceFile: c.sourceFile, hash: c.hash, status: c.status };
  }),
  prompts: k.prompts.map(function (p) { return { id: p.id, title: p.title, category: p.category, hash: p.hash, status: p.status }; }),
  docs: indexedDocs,
  resources: k.resources.map(function (resource) { return { key: resource.key, id: resource.id, type: resource.type, name: resource.name, summary: resource.summary, status: resource.status, source: resource.source, href: resource.href, tags: resource.tags, platforms: resource.platforms, capabilities: resource.capabilities, limitations: resource.limitations, relations: resource.relations, hash: resource.hash }; })
};
const stale = !prev || changes.added.length || changes.updated.length || changes.renamed.length || changes.removed.length || promptChanges.added.length || promptChanges.updated.length || promptChanges.renamed.length || promptChanges.removed.length || resourceChanges.added.length || resourceChanges.updated.length || resourceChanges.renamed.length || resourceChanges.removed.length || JSON.stringify(prev.stats || {}) !== JSON.stringify(index.stats) || JSON.stringify(prev.categories || []) !== JSON.stringify(index.categories) || JSON.stringify(prev.docs || []) !== JSON.stringify(index.docs);
const report = {
  syncedAt: index.syncedAt, previousSync: prev ? prev.syncedAt : null, durationMs: Date.now() - started,
  totals: { components: k.stats.components, categories: k.stats.categories, prompts: k.stats.prompts, docs: k.docs.length, resources: k.stats.resources, resourceTypes: k.stats.resourceTypes },
  changes: changes, promptChanges: promptChanges, resourceChanges: resourceChanges, validation: { errors: v.errors, warnings: v.warnings.length, warningSamples: v.warnings.slice(0, 20) }
};

console.log('Codely Knowledge Core: ' + k.stats.components + ' component recipes, ' + k.stats.categories + ' categories, ' + k.stats.prompts + ' prompts, ' + k.docs.length + ' docs, ' + k.stats.resources + ' approved resources.');
console.log('Changes since ' + (prev ? prev.syncedAt : 'never') + ': +' + changes.added.length + ' added, ~' + changes.updated.length + ' updated, ' + changes.renamed.length + ' renamed, -' + changes.removed.length + ' removed.');
['added', 'updated', 'removed'].forEach(function (key) { if (changes[key].length) console.log('  ' + key + ': ' + changes[key].slice(0, 15).join(', ') + (changes[key].length > 15 ? ' ...' : '')); });
changes.renamed.forEach(function (r) { console.log('  renamed: ' + r.from + ' -> ' + r.to); });
console.log('Prompts: +' + promptChanges.added.length + ' added, ~' + promptChanges.updated.length + ' updated, -' + promptChanges.removed.length + ' removed.');
console.log('Resources: +' + resourceChanges.added.length + ' added, ~' + resourceChanges.updated.length + ' updated, -' + resourceChanges.removed.length + ' removed.');
console.log('Validation: ' + v.errors.length + ' errors, ' + v.warnings.length + ' warnings.');
v.errors.slice(0, 20).forEach(function (e) { console.log('  error: ' + e); });
if (checkOnly && stale) console.log('Generated Knowledge index is stale. Run npm run knowledge:sync and commit the regenerated data files.');

if (!checkOnly && !v.errors.length) {
  fs.writeFileSync(indexFile, JSON.stringify(index, null, 1) + '\n');
  fs.writeFileSync(reportFile, JSON.stringify(report, null, 2) + '\n');
  console.log('Wrote data/knowledge-index.json and data/knowledge-sync-report.json.');
}
process.exit(v.errors.length || (checkOnly && stale) ? 1 : 0);
