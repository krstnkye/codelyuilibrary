'use strict';

const assert = require('node:assert/strict');
const path = require('node:path');
const test = require('node:test');
const BuildInfo = require('../server/build-info.js');

test('build information accepts only bounded revision metadata', function () {
  const revision = 'a'.repeat(40);
  const value = BuildInfo.detect(path.resolve(__dirname, '..'), {
    CODELY_SOURCE_COMMIT: revision,
    CODELY_SOURCE_BRANCH: 'main',
    CODELY_SOURCE_DIRTY: '0'
  });
  assert.deepEqual(value, { revision: revision, shortRevision: revision.slice(0, 12), branch: 'main', dirty: false });
  assert.equal(BuildInfo.cleanCommit('not-a-commit'), '');
  assert.equal(BuildInfo.cleanBranch('main;echo unsafe'), '');
  assert.equal(BuildInfo.cleanBranch('codex/founder-local-readiness'), 'codex/founder-local-readiness');
});
