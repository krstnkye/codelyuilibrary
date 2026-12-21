'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');

const [checkout, revision] = process.argv.slice(2);
assert.ok(checkout && /^[0-9a-f]{40}$/.test(revision));
const root = path.resolve(checkout);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
assert.equal(git('rev-parse', 'HEAD'), revision);
assert.equal(git('status', '--porcelain', '--untracked-files=no'), '');

const { backupData, verifyBackup, restoreData, MANIFEST } = require(path.join(root, 'tools/data-recovery'));
const { createProjectStore } = require(path.join(root, 'server/project-store'));
const Project = require(path.join(root, 'core/project'));
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'cq-recovery-'));
const fixture = path.join(temporary, 'synthetic-data');
const backup = path.join(temporary, 'backup');
const portable = path.join(temporary, 'portable-copy');
const target = path.join(temporary, 'recovered');
const partial = path.join(temporary, 'incomplete.partial');
const malformed = path.join(temporary, 'malformed-copy');

try {
  fs.mkdirSync(fixture);
  const owned = createProjectStore(path.join(fixture, 'projects.json'));
  const record = owned.create('synthetic-owner', Project.blank({ name: 'Recovery QA' }));
  const asset = Buffer.from([0, 1, 3, 255, 7]);
  fs.writeFileSync(path.join(fixture, 'asset.bin'), asset);
  const begin = backupData(fixture, backup);
  const metadata = JSON.parse(fs.readFileSync(path.join(backup, MANIFEST), 'utf8'));
  assert.deepEqual(begin, verifyBackup(backup));
  assert.equal(metadata.files.find(entry => entry.path === 'asset.bin').sha256,
    createHash('sha256').update(asset).digest('hex'));
  fs.cpSync(backup, portable, { recursive: true });
  assert.deepEqual(verifyBackup(portable), begin);
  assert.deepEqual(restoreData(portable, target), begin);
  const recovered = createProjectStore(path.join(target, 'projects.json'));
  assert.equal(recovered.list('synthetic-owner').length, 1);
  assert.equal(recovered.list('synthetic-other').length, 0);
  assert.equal(recovered.list('synthetic-owner')[0].id, record.id);
  assert.deepEqual(fs.readFileSync(path.join(target, 'asset.bin')), asset);
  assert.throws(() => restoreData(portable, target), /already exists/i);
  assert.deepEqual(fs.readFileSync(path.join(target, 'asset.bin')), asset);
  if (process.platform !== 'win32') {
    assert.equal(fs.statSync(path.join(target, 'asset.bin')).mode & 0o077, 0);
    assert.equal(fs.statSync(path.join(backup, MANIFEST)).mode & 0o077, 0);
  }
  fs.mkdirSync(partial);
  fs.writeFileSync(path.join(partial, 'asset.bin'), asset);
  assert.throws(() => verifyBackup(partial), /manifest is missing/i);
  fs.cpSync(backup, malformed, { recursive: true });
  fs.writeFileSync(path.join(malformed, MANIFEST), '{');
  assert.throws(() => verifyBackup(malformed), /not valid JSON/i);
  fs.writeFileSync(path.join(portable, 'asset.bin'), Buffer.from([0, 1, 3, 254, 7]));
  assert.throws(() => verifyBackup(portable), /failed integrity validation/i);
  assert.equal(verifyBackup(backup).files, 2);
  console.log(JSON.stringify({ revision, node: process.version, platform: process.platform, files: begin.files,
    checks: ['manifest-digest', 'portable-copy', 'restore-round-trip', 'persistence-reopen', 'owner-list-boundary',
      'existing-target-refusal', 'unix-file-mode', 'incomplete-checkpoint-refusal',
      'malformed-manifest-refusal', 'same-length-corruption-refusal'] }, null, 2));
} finally {
  fs.rmSync(temporary, { recursive: true, force: true });
}
