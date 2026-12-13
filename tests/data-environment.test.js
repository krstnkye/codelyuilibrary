'use strict';
const test = require('node:test'), assert = require('node:assert/strict'), fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const DataEnvironment = require('../server/data-environment.js');
function directory(name) { return fs.mkdtempSync(path.join(os.tmpdir(), name)); }
function account(id) { return { version: 1, users: [{ id: id, email: 'synthetic@example.test', role: 'admin', status: 'active', hash: 'not-used' }] }; }
function writeJson(file, value) { fs.writeFileSync(file, JSON.stringify(value)); }
test('founder environment requires a non-test path, marker and confirmed account', function () {
  const dir = fs.mkdtempSync(path.join(process.cwd(), '.founder-fixture-')), id = '11111111-1111-4111-8111-111111111111';
  try {
    writeJson(path.join(dir, 'accounts.json'), account(id));
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: dir, env: { CODELY_DATA_ENVIRONMENT: 'founder' } }); }, function (error) { return error.code === 'founder_marker_required'; });
    writeJson(path.join(dir, '.codely-environment.json'), { version: 1, environment: 'founder', confirmedAccountFingerprint: DataEnvironment.fingerprint(id) });
    const result = DataEnvironment.resolveDataEnvironment({ dataDir: dir, env: { CODELY_DATA_ENVIRONMENT: 'founder' } });
    assert.equal(result.founderData, true); assert.equal(result.synthetic, false); assert.equal(DataEnvironment.publicEnvironment(result).label, 'Founder development');
    writeJson(path.join(dir, '.codely-environment.json'), { version: 1, environment: 'founder', confirmedAccountFingerprint: '000000000000' });
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: dir, env: { CODELY_DATA_ENVIRONMENT: 'founder' } }); }, function (error) { return error.code === 'founder_account_mismatch'; });
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
test('founder mode rejects synthetic paths and recovery mode requires its own marker', function () {
  const root = directory('codely-env-'), synthetic = path.join(root, 'test-data'); fs.mkdirSync(synthetic);
  try {
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: synthetic, env: { CODELY_DATA_ENVIRONMENT: 'founder' } }); }, function (error) { return error.code === 'unsafe_founder_data_path'; });
    assert.throws(function () { DataEnvironment.resolveDataEnvironment({ dataDir: root, env: { CODELY_DATA_ENVIRONMENT: 'recovery' } }); }, function (error) { return error.code === 'recovery_marker_required'; });
    writeJson(path.join(root, '.codely-environment.json'), { version: 1, environment: 'recovery' });
    assert.equal(DataEnvironment.resolveDataEnvironment({ dataDir: root, env: { CODELY_DATA_ENVIRONMENT: 'recovery' } }).id, 'recovery');
  } finally { fs.rmSync(root, { recursive: true, force: true }); }
});
