'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');

let Activity = null;
try { Activity = require('../core/activity.js'); } catch (ignore) {}

test('Recently Used changes only after a confirmed clipboard write', function () {
  assert.ok(Activity, 'core/activity.js must expose the activity contract');
  const original = ['old', 'second'];
  assert.deepEqual(Activity.recordCopy(original, 'new', false), original);
  assert.deepEqual(Activity.recordCopy(original, 'new', true), ['new', 'old', 'second']);
  assert.deepEqual(Activity.recordCopy(['new', 'old'], 'old', true), ['old', 'new']);
  assert.deepEqual(original, ['old', 'second'], 'the caller list is not mutated');
});

test('Recently Used rejects missing IDs and remains bounded', function () {
  assert.deepEqual(Activity.recordCopy(['a'], '', true), ['a']);
  const many = Array.from({ length: 25 }, function (_, i) { return 'id-' + i; });
  const next = Activity.recordCopy(many, 'latest', true, 20);
  assert.equal(next.length, 20);
  assert.equal(next[0], 'latest');
});
