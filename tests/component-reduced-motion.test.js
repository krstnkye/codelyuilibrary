'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { loadRegistry } = require('../tools/lib/registry');

const registry = loadRegistry(path.resolve(__dirname, '..'));

test('every animated recipe includes a component-level reduced-motion fallback', function () {
  const missing = registry.recipes.filter(function (recipe) {
    return /animation\s*:|@keyframes/.test(recipe.css || '') &&
      !/@media\s*\([^)]*prefers-reduced-motion\s*:\s*reduce/i.test(recipe.css || '');
  }).map(function (recipe) {
    return recipe.__sourceFile + '#' + recipe.__sourceIndex + ' ' + recipe.n;
  });

  assert.deepEqual(missing, [], 'missing reduced-motion fallbacks:\n' + missing.join('\n'));
});
