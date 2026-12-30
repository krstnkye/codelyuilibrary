'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { backupData, verifyBackup, restoreData, MANIFEST } = require('../tools/data-recovery');

function fixture(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-recovery-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const data = path.join(root, 'synthetic-data');
  const backups = path.join(root, 'backups');
  const restores = path.join(root, 'restores');
  fs.mkdirSync(path.join(data, 'assets'), { recursive: true });
  fs.mkdirSync(backups);
  fs.mkdirSync(restores);
  fs.writeFileSync(path.join(data, 'accounts.json'), JSON.stringify({ schemaVersion: 1, users: [{ id: 'synthetic-user' }] }));
  fs.writeFileSync(path.join(data, 'projects.json'), JSON.stringify({ schemaVersion: 1, projects: [{ id: 'synthetic-project' }] }));
  fs.writeFileSync(path.join(data, 'assets', 'sample.bin'), Buffer.from([0, 1, 2, 3]));
  return { root, data, backups, restores };
}

test('backup, integrity verification and non-destructive restore round-trip synthetic data', t => {
  const paths = fixture(t);
  const backup = path.join(paths.backups, 'checkpoint-1');
  const target = path.join(paths.restores, 'restored');
  const created = backupData(paths.data, backup);
  assert.equal(created.files, 3);
  assert.ok(created.bytes > 0);
  assert.deepEqual(verifyBackup(backup), created);
  assert.deepEqual(restoreData(backup, target), created);
  assert.deepEqual(fs.readFileSync(path.join(target, 'assets', 'sample.bin')), Buffer.from([0, 1, 2, 3]));
  assert.equal(fs.existsSync(path.join(target, MANIFEST)), false);
});

test('verification detects modified and unrecorded backup files', t => {
  const paths = fixture(t);
  const backup = path.join(paths.backups, 'checkpoint-2');
  backupData(paths.data, backup);
  fs.appendFileSync(path.join(backup, 'accounts.json'), 'tampered');
  assert.throws(() => verifyBackup(backup), /integrity validation/);
  fs.writeFileSync(path.join(backup, 'unrecorded.txt'), 'unexpected');
  assert.throws(() => verifyBackup(backup), /unrecorded file/);
});

test('backup and restore refuse overwrite targets', t => {
  const paths = fixture(t);
  const backup = path.join(paths.backups, 'checkpoint-3');
  backupData(paths.data, backup);
  assert.throws(() => backupData(paths.data, backup), /already exists/);
  const target = path.join(paths.restores, 'existing');
  fs.mkdirSync(target);
  fs.writeFileSync(path.join(target, 'keep.txt'), 'preserve');
  assert.throws(() => restoreData(backup, target), /already exists/);
  assert.equal(fs.readFileSync(path.join(target, 'keep.txt'), 'utf8'), 'preserve');
});

test('backup refuses destinations inside the source repository', t => {
  const paths = fixture(t);
  const repositoryOutput = path.resolve(__dirname, '..', 'work', `unsafe-backup-${Date.now()}`);
  t.after(() => fs.rmSync(repositoryOutput, { recursive: true, force: true }));
  fs.mkdirSync(path.dirname(repositoryOutput), { recursive: true });
  assert.throws(() => backupData(paths.data, repositoryOutput), /outside the source repository/);
});
