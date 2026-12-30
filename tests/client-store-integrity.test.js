'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { createClientStore } = require('../server/client-store.js');

function workspace() { return { name: 'Synthetic client', organizationName: 'Synthetic organization', brandProfiles: [], briefs: [], projectRefs: [], approvedAssets: [] }; }

test('invalid persisted workspaces refuse repeated writes without replacing the file', function (t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-workspace-invalid-'));
  t.after(function () { fs.rmSync(dir, { recursive: true, force: true }); });
  const file = path.join(dir, 'client-workspaces.json');
  for (const invalid of ['{', '{"version":99,"workspaces":[]}']) {
    fs.writeFileSync(file, invalid);
    const store = createClientStore(file);
    for (let attempt = 0; attempt < 2; attempt++) {
      assert.throws(function () { store.create('synthetic-owner', workspace()); });
      assert.throws(function () { store.list('synthetic-owner'); });
    }
    assert.equal(fs.readFileSync(file, 'utf8'), invalid);
  }
});

test('failed workspace replacement does not expose an uncommitted revision', function (t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-workspace-write-'));
  t.after(function () { fs.rmSync(dir, { recursive: true, force: true }); });
  const file = path.join(dir, 'client-workspaces.json');
  const store = createClientStore(file);
  const first = store.create('synthetic-owner', workspace());
  const before = fs.readFileSync(file, 'utf8');
  const rename = fs.renameSync;
  try {
    fs.renameSync = function () { throw new Error('Synthetic replacement failure'); };
    assert.throws(function () { store.create('synthetic-owner', workspace()); }, /replacement failure/);
    assert.equal(store.list('synthetic-owner').length, 1);
    assert.deepEqual(store.get('synthetic-owner', first.id), first);
    assert.equal(fs.readFileSync(file, 'utf8'), before);
    assert.deepEqual(fs.readdirSync(dir), ['client-workspaces.json']);
  } finally { fs.renameSync = rename; }
});

test('failed workspace directory preparation does not expose an uncommitted record', function (t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-workspace-dir-fault-'));
  t.after(function () { fs.rmSync(dir, { recursive: true, force: true }); });
  const file = path.join(dir, 'client-workspaces.json'), store = createClientStore(file);
  const mkdir = fs.mkdirSync;
  try {
    fs.mkdirSync = function (target) {
      if (String(target) === dir) throw new Error('synthetic unavailable directory');
      return mkdir.apply(this, arguments);
    };
    assert.throws(function () { store.create('synthetic-owner', workspace()); }, /unavailable directory/);
    assert.deepEqual(store.list('synthetic-owner'), []);
    assert.equal(fs.existsSync(file), false);
  } finally { fs.mkdirSync = mkdir; }
  assert.equal(store.create('synthetic-owner', workspace()).revision, 1);
  assert.equal(store.list('synthetic-owner').length, 1);
});
