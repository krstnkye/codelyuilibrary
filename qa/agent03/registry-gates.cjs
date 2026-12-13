'use strict';

/* Structural inventory gate. It fails only on invalid registry structure; quality
 * review gaps and near-duplicates are reported for human review. */
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const registry = JSON.parse(fs.readFileSync(path.join(root, 'data/component-registry.json'), 'utf8'));
const knowledge = JSON.parse(fs.readFileSync(path.join(root, 'data/knowledge-index.json'), 'utf8'));
const errors = [], warnings = [];
const components = Array.isArray(registry.components) ? registry.components : [];
const ids = new Set();
const names = new Map();
for (const c of components) {
  for (const key of ['id', 'slug', 'name', 'category', 'source', 'provenance']) if (!c[key]) errors.push(`${c.id || '<unknown>'}: missing ${key}`);
  if (ids.has(c.id)) errors.push(`duplicate id: ${c.id}`); ids.add(c.id);
  const key = String(c.name || '').trim().toLowerCase();
  if (names.has(key)) warnings.push(`duplicate name: ${c.name} (${names.get(key)}, ${c.id})`); else names.set(key, c.id);
  if (!Array.isArray(c.tags) || !c.tags.length) warnings.push(`${c.id}: no searchable tags`);
  if (!Array.isArray(c.frameworks) || !c.frameworks.length) warnings.push(`${c.id}: no framework metadata`);
  if (!c.source || typeof c.source.html !== 'string' || typeof c.source.css !== 'string') errors.push(`${c.id}: incomplete source`);
  if (!c.provenance.sourceFile || !Number.isInteger(c.provenance.sourceIndex)) errors.push(`${c.id}: incomplete provenance`);
  if (c.status === 'published' && c.provenance.licenseStatus !== 'approved') warnings.push(`${c.id}: published resource license is ${c.provenance.licenseStatus}`);
  if (c.animation && c.animation.present && !c.animation.reducedMotionReviewed) warnings.push(`${c.id}: motion review missing`);
}
const resourceIds = new Set();
for (const r of knowledge.resources || []) {
  if (!r.id || !r.type || !r.status) errors.push(`invalid Knowledge resource: ${r.id || '<unknown>'}`);
  if (resourceIds.has(r.id)) warnings.push(`duplicate Knowledge resource id: ${r.id}`);
  resourceIds.add(r.id);
}
if (registry.totals && registry.totals.components !== components.length) errors.push(`registry total mismatch: ${registry.totals.components} != ${components.length}`);
const report = { components: components.length, categories: new Set(components.map(c => c.category)).size, knowledgeResources: (knowledge.stats && knowledge.stats.resources) || (knowledge.resources || []).length, uniqueKnowledgeIds: resourceIds.size, errors, warnings: warnings.slice(0, 100), warningCount: warnings.length };
console.log(JSON.stringify(report, null, 2));
if (errors.length) process.exitCode = 1;
