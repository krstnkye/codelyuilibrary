'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const protocol = require('../tools/dev-protocol');

test('development protocol parses git divergence counts', function () {
  assert.deepEqual(protocol.parseCounts('3\t7\n'), { left: 3, right: 7 });
  assert.deepEqual(protocol.parseCounts('0 0'), { left: 0, right: 0 });
});

test('development protocol redacts credentials embedded in HTTPS remotes', function () {
  assert.equal(
    protocol.safeRemote('https://token-value@github.com/example/repo.git'),
    'https://[redacted]@github.com/example/repo.git'
  );
  assert.equal(protocol.safeRemote('git@github.com:example/repo.git'), 'git@github.com:example/repo.git');
});
