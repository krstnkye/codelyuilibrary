'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const Beta = require('../server/beta.js');
const { backupBeta, verifyBeta, restoreBeta, rollbackCheck } = require('../tools/beta-recovery.js');

const HASH = 'scrypt$32768$8$1$c2FsdHNhbHRzYWx0c2FsdA==$' + Buffer.alloc(64, 1).toString('base64');
test('beta backup rejects foreign stores, corruption and overwrite; restore retains revocation', function (t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-backup-test-'));
  t.after(function () { fs.rmSync(root, { recursive: true, force: true }); });
  const source = path.join(root, 'codely-beta-source');
  const env = { CODELY_BETA: '1', CODELY_BETA_START: '2026-12-15T00:00:00Z',
    CODELY_BETA_END: '2027-01-14T00:00:00Z', CODELY_BETA_MAX_DAYS: '30',
    CODELY_BETA_INVITES: 'tester01=' + HASH + ';tester02=' + HASH, CODELY_DATA_DIR: source };
  Beta.seed(Beta.configure(env));
  Beta.seed(Beta.configure(Object.assign({}, env, { CODELY_BETA_INVITES: 'tester01=' + HASH })));
  const original = fs.readFileSync(path.join(source, 'accounts.json'));
  const backup = path.join(root, 'backup');
  const target = path.join(root, 'codely-beta-restored');
  const summary = backupBeta(source, backup);
  assert.deepEqual(verifyBeta(backup), summary);
  assert.deepEqual(restoreBeta(backup, target), summary);
  assert.deepEqual(rollbackCheck(source, target), summary);
  const restored = JSON.parse(fs.readFileSync(path.join(target, 'accounts.json'), 'utf8'));
  const revoked = restored.users.find(function (user) { return user.email === 'tester02@beta.codely'; });
  assert.equal(revoked.disabled, true);
  assert.equal(revoked.betaInviteRevoked, true);
  assert.deepEqual(fs.readFileSync(path.join(source, 'accounts.json')), original);
  const changed = JSON.parse(fs.readFileSync(path.join(source, 'accounts.json'), 'utf8'));
  changed.users[0].name = 'Newer profile edit';
  fs.writeFileSync(path.join(source, 'accounts.json'), JSON.stringify(changed));
  assert.throws(function () { rollbackCheck(source, target); }, /stores differ/);
  assert.throws(function () { restoreBeta(backup, target); }, /already exists/);
  fs.appendFileSync(path.join(backup, 'accounts.json'), 'tampered');
  assert.throws(function () { verifyBeta(backup); }, /integrity validation/);
  const foreign = path.join(root, 'codely-beta-foreign');
  fs.mkdirSync(foreign);
  fs.writeFileSync(path.join(foreign, '.codely-environment.json'), JSON.stringify({ version: 1, environment: 'founder' }));
  fs.writeFileSync(path.join(foreign, 'accounts.json'), '{}');
  assert.throws(function () { backupBeta(foreign, path.join(root, 'rejected')); }, /compatible synthetic beta store/);
});
