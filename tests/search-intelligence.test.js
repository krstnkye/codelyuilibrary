'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const Intent = require('../core/search-intelligence.js');
const Registry = require('../core/registry.js');
const { loadRegistry } = require('../tools/lib/registry.js');
const { buildKnowledge } = require('../server/knowledge/core.js');
const Search = require('../server/knowledge/search.js');

const root = path.resolve(__dirname, '..');
const loaded = loadRegistry(root);
const reg = Registry.build(loaded.recipes, {});
const knowledge = buildKnowledge(root);

function serverIds(query, options) {
  return Search.searchComponents(knowledge, query, Object.assign({ limit: 5 }, options)).map(function (hit) { return hit.doc.id; });
}
function browserIds(query, options) {
  return Registry.query(reg, Object.assign({ q: query }, options)).slice(0, 5).map(function (record) { return record.id; });
}

test('library framework filters can page beyond the first 100 matches', function () {
  const expected = reg.list.filter(record => record.frameworks.includes('systeme'));
  const results = Registry.query(reg, { q: 'Systeme.io' });
  assert.ok(expected.length > 100);
  assert.equal(results.length, expected.length);
  assert.equal(new Set(results.map(record => record.id)).size, expected.length);
  assert.ok(results.every(record => record.frameworks.includes('systeme')));
  assert.equal(Intent.rank(reg.list, 'Systeme.io').length, 100);
});

test('search intent extracts explicit framework and platform constraints', function () {
  const next = Intent.analyze('Animated Next.js hero section');
  assert.equal(next.framework, 'next');
  assert.equal(next.animation, true);
  assert.deepEqual(next.terms, ['hero']);
  const systeme = Intent.analyze('Components compatible with Systeme.io');
  assert.equal(systeme.framework, 'systeme');
  assert.equal(systeme.platform, 'systeme');
  assert.equal(Intent.analyze('React component with no package dependency').dependencyFree, true);
  assert.equal(Intent.analyze('component for framework xyz').unsupportedFramework, true);
});

test('server retrieval applies natural-language framework constraints', function () {
  const checks = [
    ['React testimonial carousel', 'react'],
    ['Next.js hero section', 'next'],
    ['TypeScript modal dialog', 'tsx'],
    ['Components compatible with Systeme.io', 'systeme']
  ];
  checks.forEach(function (entry) {
    const ids = serverIds(entry[0]);
    assert.ok(ids.length, entry[0] + ' returned no results');
    ids.forEach(function (id) { assert.ok(knowledge.byId[id].frameworks.includes(entry[1]), id + ' is not ' + entry[1] + ' compatible'); });
  });
});

test('honest no-match handling does not pad results with unrelated components', function () {
  assert.deepEqual(serverIds('quantum teleportation widget'), []);
  assert.deepEqual(browserIds('quantum teleportation widget'), []);
  assert.deepEqual(serverIds('unsupported framework xyz'), []);
  const dependencyFree = serverIds('React component with no package dependency');
  assert.ok(dependencyFree.length);
  dependencyFree.forEach(function (id) { assert.equal(knowledge.byId[id].dependencies.length, 0); });
  const alternatives = Intent.suggest(knowledge.components, 'quantum teleportation widget', { limit: 3 });
  assert.ok(alternatives.length, 'recognized component words should produce separately labelled alternatives');
  assert.ok(alternatives.every(function (item) { return /widget/i.test(item.record.name + ' ' + item.record.description); }));
});

test('natural-language discovery ranks the requested component family first', function () {
  const checks = [
    ['Animated hero for a luxury brand', function (r) { return r.group === 'heroes' && r.isAnimation; }],
    ['Dark SaaS dashboard', function (r) { return r.group === 'dashboards'; }],
    ['Gradient pricing cards', function (r) { return r.group === 'pricing' && r.tags.includes('gradient'); }],
    ['Responsive navigation', function (r) { return r.group === 'navigation'; }],
    ['Interactive cursor effect', function (r) { return r.category === 'cursor' || r.group === 'hover'; }]
  ];
  checks.forEach(function (entry) {
    const ids = serverIds(entry[0]);
    assert.ok(ids.length, entry[0] + ' returned no results');
    assert.ok(entry[1](knowledge.byId[ids[0]]), entry[0] + ' ranked ' + ids[0] + ' first');
  });
});

test('browser and server search share the same leading result for representative queries', function () {
  ['cookie consent banner', 'testimonial carousel', 'responsive navigation', 'animated hero'].forEach(function (query) {
    const server = serverIds(query), browser = browserIds(query);
    assert.ok(server.length && browser.length, query + ' returned no results');
    assert.equal(browser[0], server[0], query + ' disagrees across search surfaces');
  });
});

test('shared search remains responsive with more than 2,000 records', function () {
  const synthetic = Array.from({ length: 2200 }, function (_, index) {
    return { id: 'item-' + index, name: index === 2199 ? 'Animated luxury hero' : 'Synthetic card ' + index, description: 'Reusable interface pattern', category: 'cards', categoryName: 'Cards', group: index === 2199 ? 'heroes' : 'cards', groupName: index === 2199 ? 'Hero sections' : 'Cards', tags: index === 2199 ? ['animated'] : ['css-only'], frameworks: ['html'], isAnimation: index === 2199 };
  });
  const started = performance.now();
  const result = Intent.rank(synthetic, 'animated luxury hero', { limit: 5 });
  const elapsed = performance.now() - started;
  assert.equal(result[0].record.id, 'item-2199');
  assert.ok(elapsed < 100, 'search took ' + Math.round(elapsed) + 'ms');
});
