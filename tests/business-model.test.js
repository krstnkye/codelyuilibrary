'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
function read(file) { return fs.readFileSync(path.join(root, file), 'utf8'); }

test('Codely exposes one full-access subscription without feature tiers', function () {
  const studio = read('platform/studio.js'), shell = read('platform/shell.js'), registry = read('core/registry.js'), index = read('index.html');
  assert.doesNotMatch(studio, /Free while Codely grows|plan\('Free'|plan\('Pro'|plan\('Team'/);
  assert.match(studio, /location\.replace\('#account'\)/);
  assert.doesNotMatch(shell, /\['Pricing',\s*'#pricing'/);
  assert.match(registry, /tier:\s*'member'/); assert.match(registry, /entitlement:\s*'full-member-access'/);
  assert.doesNotMatch(registry, /record\.tier === q\.tier|rec\.tier !== q\.tier/);
  assert.doesNotMatch(index, /"price":"0"/);
});

test('official business model policy forbids invented prices and feature entitlements', function () {
  const policy = read('CODELY_BUSINESS_MODEL.md');
  assert.match(policy, /subscription-only/i); assert.match(policy, /complete member access/i);
  assert.match(policy, /confirmed payment date/i); assert.match(policy, /administrative roles/i);
  assert.match(policy, /operational AI usage/i); assert.doesNotMatch(policy, /\$\d/);
});
