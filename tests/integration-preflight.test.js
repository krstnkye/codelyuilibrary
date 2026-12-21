'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { parseArgs, validateRegistry } = require('../tools/integration-preflight');

test('integration preflight parses explicit release invariants', () => {
  const options = parseArgs([
    '--base', 'origin/main', '--candidate', 'HEAD', '--expected', 'abc123',
    '--canonical', 'origin/main', '--expected-components', '2186',
    '--expected-categories', '57', '--exclude', 'audio-ref', '--output', 'work/report.json',
  ], {});
  assert.equal(options.expectedComponents, 2186);
  assert.equal(options.expectedCategories, 57);
  assert.deepEqual(options.exclude, ['audio-ref']);
  assert.equal(options.output, 'work/report.json');
});

test('integration preflight rejects invalid counts and unknown options', () => {
  assert.throws(() => parseArgs(['--expected-components', '0'], {}), /positive integer/);
  assert.throws(() => parseArgs(['--unexpected', 'value'], {}), /Unknown/);
});

test('registry validation reports duplicate, missing and count failures', () => {
  const result = validateRegistry({
    components: [{ id: 'one' }, { id: 'one' }, { id: '' }],
    categories: [{ id: 'buttons' }, { id: 'buttons' }],
  }, 4, 3);
  assert.deepEqual(result.duplicateIds, ['one']);
  assert.deepEqual(result.duplicateCategories, ['buttons']);
  assert.equal(result.errors.length, 5);
});

test('registry validation accepts a complete unique registry', () => {
  const result = validateRegistry({
    components: [{ id: 'one' }, { id: 'two' }],
    categories: [{ id: 'buttons' }],
  }, 2, 1);
  assert.deepEqual(result.errors, []);
});
