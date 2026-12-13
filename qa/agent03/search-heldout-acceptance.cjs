/* Independent held-out search acceptance.  This set is intentionally separate
   from qa/agent03/search-benchmark.json and is not used to tune the ranker. */
'use strict';
const assert = require('node:assert/strict');
const { loadRegistry } = require('../../tools/lib/registry.js');
const Registry = require('../../core/registry.js');
const { buildKnowledge } = require('../../server/knowledge/core.js');
const Search = require('../../server/knowledge/search.js');
const Intent = require('../../core/search-intelligence.js');

const root = require('node:path').resolve(__dirname, '../..');
const loaded = loadRegistry(root);
const registry = Registry.build(loaded.recipes, {});
const knowledge = buildKnowledge(root);

function server(query, options) { return Search.searchComponents(knowledge, query, Object.assign({ limit: 5 }, options)).map(x => x.doc); }
function browser(query, options) { return Registry.query(registry, Object.assign({ q: query }, options)).slice(0, 5); }
function ids(records) { return records.map(x => x.id); }
function everyCompatible(records, framework) { return records.length > 0 && records.every(x => x.frameworks.includes(framework)); }

const cases = [
  { id: 'H01', query: 'Soft Bounce Button', first: 'soft-bounce-button' },
  { id: 'H02', query: 'soft bounc button', first: 'soft-bounce-button' },
  { id: 'H03', query: 'pindutan', accepted: ['soft-bounce-button', 'pulse-button', 'neon-glow-button', 'shine-sweep-button', 'arrow-slide-button'] },
  { id: 'H04', query: 'dialog popup', group: 'modals' },
  { id: 'H05', query: 'React navigation', framework: 'react', compatibility: true, group: 'navigation' },
  { id: 'H06', query: 'Systeme.io pricing', framework: 'systeme', compatibility: true, group: 'pricing' },
  { id: 'H07', query: 'luxury editorial hero', group: 'heroes' },
  { id: 'H08', query: 'drag drop file uploader', first: 'drag-and-drop-file-uploader' },
  { id: 'H09', query: 'quantum teleportation widget', noMatch: true },
  { id: 'H10', query: 'unicorn blockchain teleporter', noMatch: true },
  { id: 'H11', query: 'animated cursor effect', group: 'hover' },
  { id: 'H12', query: 'Next.js analytics dashboard', framework: 'next', compatibility: true, group: 'dashboards' }
];

const results = cases.map(c => {
  const started = performance.now();
  const hits = server(c.query, { framework: c.framework });
  const elapsedMs = Math.round((performance.now() - started) * 1000) / 1000;
  const out = { id: c.id, query: c.query, elapsedMs, ids: ids(hits), status: 'PASS' };
  try {
    if (c.noMatch) assert.deepEqual(out.ids, []);
    if (c.first) assert.equal(out.ids[0], c.first);
    if (c.accepted) assert.ok(c.accepted.includes(out.ids[0]), out.ids[0] + ' was not in the derived acceptable set');
    if (c.group) assert.equal(hits[0] && hits[0].group, c.group, 'top result was not in the requested family');
    if (c.compatibility) assert.ok(everyCompatible(hits, c.framework), 'all results must satisfy the explicit framework');
    if (c.id === 'H05' || c.id === 'H06') assert.deepEqual(ids(hits), ids(browser(c.query, { framework: c.framework })), 'browser/server leading set diverged');
  } catch (error) { out.status = 'FAIL'; out.error = error.message; }
  return out;
});

const failures = results.filter(x => x.status === 'FAIL');
const report = { version: 1, registryCount: registry.list.length, knowledgeCount: knowledge.components.length, cases: results, passed: results.length - failures.length, failed: failures.length };
console.log(JSON.stringify(report, null, 2));
if (failures.length) process.exitCode = 1;