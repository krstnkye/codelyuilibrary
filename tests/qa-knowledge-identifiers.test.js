'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { buildKnowledge } = require('../server/knowledge/core.js');
const Search = require('../server/knowledge/search.js');

const root = path.join(__dirname, '..');

test('Knowledge retrieval uses composite resource keys without collisions', function () {
  const k = buildKnowledge(root);
  assert.ok(k.resourceByKey['product:ai']);
  assert.ok(k.resourceByKey['documentation:ai']);
  assert.ok(k.resourceByKey['product:playground']);
  assert.ok(k.resourceByKey['documentation:playground']);
  assert.equal(Object.keys(k.resourceByKey).length, k.resources.length);
});

test('search benchmark has at least 100 reviewable queries', function () {
  const fixture = require('../qa/agent03/search-benchmark.json');
  assert.ok(fixture.queries.length >= 100);
  const k = buildKnowledge(root);
  const hits = Search.searchComponents(k, 'No match for quantum teleportation widget', { limit: 5 });
  assert.ok(Array.isArray(hits));
});
