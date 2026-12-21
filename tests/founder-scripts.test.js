'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const DataEnvironment = require('../server/data-environment.js');

test('Windows founder backup is additive and writes an integrity manifest', { skip: process.platform !== 'win32' }, function () {
  const suffix = process.pid + '-' + Date.now();
  const data = path.join(os.homedir(), '.codely-founder-script-test-' + suffix);
  const backup = path.join(os.homedir(), '.codely-founder-backup-test-' + suffix);
  const id = '22222222-2222-4222-8222-222222222222';
  try {
    fs.mkdirSync(data);
    fs.writeFileSync(path.join(data, '.codely-environment.json'), JSON.stringify({ version: 1, environment: 'founder', confirmedAccountFingerprint: DataEnvironment.fingerprint(id) }));
    fs.writeFileSync(path.join(data, 'accounts.json'), JSON.stringify({ version: 1, users: [{ id: id, role: 'admin', status: 'active', hash: 'synthetic-only' }] }));
    const result = spawnSync('powershell.exe', ['-NoProfile', '-File', path.join(__dirname, '..', 'tools', 'backup-founder.ps1'), '-DataDir', data, '-BackupRoot', backup], { encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    const directories = fs.readdirSync(backup);
    assert.equal(directories.length, 1);
    const target = path.join(backup, directories[0]);
    const manifest = fs.readFileSync(path.join(target, 'SHA256SUMS.txt'), 'utf8');
    assert.match(manifest, /accounts\.json/);
    assert.match(manifest, /\.codely-environment\.json/);
    assert.equal(fs.existsSync(path.join(target, 'accounts.json')), true);
    assert.equal(fs.existsSync(path.join(data, 'SHA256SUMS.txt')), false, 'live data remains unchanged');
  } finally {
    fs.rmSync(data, { recursive: true, force: true });
    fs.rmSync(backup, { recursive: true, force: true });
  }
});
