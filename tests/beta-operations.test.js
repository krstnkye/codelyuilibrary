'use strict';
/* Disposable beta storage only. No founder or hosted records. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createBetaStorageMonitor, requestFailure } = require('../server/beta-operations.js');
const { createProjectStore } = require('../server/project-store.js');
const { createClientStore } = require('../server/client-store.js');

test('beta health checks capacity, marker, stores and redacted transitions', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-health-'));
  const marker = path.join(dir, '.codely-environment.json');
  const io = Object.create(fs);
  const logs = [];
  let available = 128 * 1024 * 1024, probeFailure = false, time = Date.UTC(2030, 0, 1);
  io.statfsSync = function () { return { bavail: available / 4096, bsize: 4096, blocks: 256 * 1024 }; };
  try {
    fs.writeFileSync(marker, JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'codely-private-beta', betaStoreVersion: 2 }));
    const monitor = createBetaStorageMonitor({ dataDir: dir, minFreeBytes: 64 * 1024 * 1024,
      fs: io, now: function () { return time; }, log: function (line) { logs.push(line); },
      probe: function () { if (probeFailure) throw new Error('private tester@example.com token=secret'); } });
    assert.equal(monitor.check().freeBytes, available);
    assert.equal(logs.length, 1);
    available = 4096;
    assert.throws(function () { monitor.check(); }, /storage is unavailable/);
    assert.equal(JSON.parse(logs.at(-1)).code, 'low_capacity');
    probeFailure = true; available = 128 * 1024 * 1024;
    assert.throws(function () { monitor.check(); }, /storage is unavailable/);
    assert.equal(JSON.parse(logs.at(-1)).code, 'storage_unavailable');
    probeFailure = false;
    fs.writeFileSync(marker, '{bad');
    assert.throws(function () { monitor.check(); }, /storage is unavailable/);
    fs.writeFileSync(marker, JSON.stringify({ version: 3, environment: 'synthetic', purpose: 'codely-private-beta' }));
    assert.throws(function () { monitor.check(); }, /storage is unavailable/);
    assert.equal(JSON.parse(logs.at(-1)).code, 'invalid_marker');
    assert.equal(logs.join('\n').includes('tester@example.com'), false);
    assert.equal(logs.join('\n').includes('token=secret'), false);
    assert.equal(logs.join('\n').includes(dir), false);
    fs.writeFileSync(marker, JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'codely-private-beta', betaStoreVersion: 2 }));
    time += 60 * 60 * 1000;
    assert.equal(monitor.check().freeBytes, available);
    assert.equal(JSON.parse(logs.at(-1)).code, 'ready');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('a previously loaded project or workspace file cannot disappear into an empty store', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-store-loss-'));
  try {
    const projectFile = path.join(dir, 'projects.json'), workspaceFile = path.join(dir, 'client-workspaces.json');
    fs.writeFileSync(projectFile, JSON.stringify({ version: 1, projects: [] }));
    fs.writeFileSync(workspaceFile, JSON.stringify({ version: 1, workspaces: [] }));
    const projects = createProjectStore(projectFile), workspaces = createClientStore(workspaceFile);
    assert.deepEqual(projects.list('synthetic-account'), []);
    assert.deepEqual(workspaces.list('synthetic-account'), []);
    fs.renameSync(projectFile, projectFile + '.held');
    fs.renameSync(workspaceFile, workspaceFile + '.held');
    assert.throws(function () { projects.list('synthetic-account'); }, /unavailable/);
    assert.throws(function () { workspaces.list('synthetic-account'); }, /unavailable/);
    assert.equal(fs.existsSync(projectFile), false);
    assert.equal(fs.existsSync(workspaceFile), false);
    fs.renameSync(projectFile + '.held', projectFile);
    fs.renameSync(workspaceFile + '.held', workspaceFile);
    assert.deepEqual(projects.list('synthetic-account'), []);
    assert.deepEqual(workspaces.list('synthetic-account'), []);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('beta request failure logs contain only a fixed scope and no request secrets', function () {
  const lines = [];
  requestFailure('tester@example.com token=secret', function (line) { lines.push(line); }, function () { return 0; });
  const parsed = JSON.parse(lines[0]);
  assert.deepEqual(parsed, { at: '1970-01-01T00:00:00.000Z', level: 'error', event: 'beta_request_failure', scope: 'http' });
});
