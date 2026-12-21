'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const DataEnvironment = require('../server/data-environment.js');

function write(file, value) { fs.writeFileSync(file, JSON.stringify(value)); }
function account(id) { return { version: 1, users: [{ id: id, email: 'synthetic@example.test', role: 'admin', status: 'active', hash: 'not-used' }] }; }

test('founder environment requires its confirmed external path, marker and account', function () {
  const directory = fs.mkdtempSync(path.join(os.homedir(), '.codely-founder-test-'));
  const id = '11111111-1111-4111-8111-111111111111';
  try {
    write(path.join(directory, 'accounts.json'), account(id));
    const env = { CODELY_DATA_ENVIRONMENT: 'founder', CODELY_DATA_DIR: directory, CODELY_FOUNDER_DATA_DIR: directory, CODELY_BETA: '0' };
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: directory, env: env, appRoot: process.cwd() }); }, function (error) { return error.code === 'founder_marker_required'; });
    write(path.join(directory, '.codely-environment.json'), { version: 1, environment: 'founder', confirmedAccountFingerprint: DataEnvironment.fingerprint(id) });
    const result = DataEnvironment.resolveDataEnvironment({ dataDir: directory, env: env, appRoot: process.cwd() });
    assert.deepEqual(DataEnvironment.publicEnvironment(result), { id: 'founder', label: 'Founder development', founderData: true, synthetic: false, shared: false });
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: directory, env: Object.assign({}, env, { CODELY_FOUNDER_DATA_DIR: directory + '-other' }) }); }, function (error) { return error.code === 'founder_path_confirmation_required'; });
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: directory, env: Object.assign({}, env, { CODELY_BETA: '1' }) }); }, function (error) { return error.code === 'founder_beta_refused'; });
    write(path.join(directory, '.codely-environment.json'), { version: 1, environment: 'founder', confirmedAccountFingerprint: '000000000000' });
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: directory, env: env }); }, function (error) { return error.code === 'founder_account_mismatch'; });
  } finally { fs.rmSync(directory, { recursive: true, force: true }); }
});

test('synthetic, recovery and marked founder stores cannot be silently relabelled', function () {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-environment-test-'));
  try {
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: directory, env: { CODELY_DATA_ENVIRONMENT: 'synthetic' } }); }, function (error) { return error.code === 'synthetic_marker_required'; });
    write(path.join(directory, '.codely-environment.json'), { version: 1, environment: 'synthetic' });
    assert.equal(DataEnvironment.resolveDataEnvironment({ dataDir: directory, env: { CODELY_DATA_ENVIRONMENT: 'synthetic' } }).synthetic, true);
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: directory, env: { CODELY_DATA_ENVIRONMENT: 'development' } }); }, function (error) { return error.code === 'data_environment_mismatch'; });
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: directory, env: { CODELY_DATA_ENVIRONMENT: 'recovery' } }); }, function (error) { return error.code === 'data_environment_mismatch'; });
  } finally { fs.rmSync(directory, { recursive: true, force: true }); }
});

test('founder data is refused in source, OneDrive, agent, test and temporary paths', function () {
  ['OneDrive/data', 'tests/data', 'synthetic/data', '.codex/worktrees/data'].forEach(function (suffix) {
    assert.equal(DataEnvironment.unsafeFounderPath(path.resolve(path.sep, suffix)), true, suffix);
  });
  assert.equal(DataEnvironment.unsafeFounderPath(path.join(os.homedir(), '.codely-founder-data', 'founder-development')), false);
});
