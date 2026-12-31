'use strict';
/* Faults run only against disposable synthetic beta files. */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const Beta = require('../server/beta.js');

function snapshot(dir) {
  return Object.fromEntries(fs.readdirSync(dir).sort().map(function (name) {
    return [name, crypto.createHash('sha256').update(fs.readFileSync(path.join(dir, name))).digest('hex')];
  }));
}
function fixture() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-startup-'));
  const config = { dataDir: dir, testers: [
    { id: 'tester01', hash: 'synthetic-hash-one', end: Date.now() + 86400000 },
    { id: 'tester02', hash: 'synthetic-hash-two', end: Date.now() + 86400000 }
  ] };
  Beta.seed(config);
  const accounts = path.join(dir, 'accounts.json');
  const document = JSON.parse(fs.readFileSync(accounts, 'utf8'));
  document.users[0].avatar = 'data:image/png;base64,c3ludGhldGlj';
  fs.writeFileSync(accounts, JSON.stringify(document));
  fs.writeFileSync(path.join(dir, 'projects.json'), '{"version":1,"projects":[{"id":"synthetic-two-revision-project"}]}');
  fs.writeFileSync(path.join(dir, 'client-workspaces.json'), '{"version":1,"workspaces":[{"id":"synthetic-linked-workspace"}]}');
  fs.writeFileSync(path.join(dir, 'beta-sessions.json'), '{"version":1,"sessions":[]}');
  return { dir: dir, config: config };
}

test('startup refuses incompatible stores without changing any existing file', function () {
  const { dir, config } = fixture();
  try {
    for (const item of [
      ['accounts.json', '{"version":1,"accounts":[{"id":"saved","avatar":"synthetic-photo"}]}'],
      ['accounts.json', '{"version":99,"users":[]}'],
      ['accounts.json', '{broken'],
      ['projects.json', '{broken'],
      ['projects.json', '{"version":2,"projects":[]}'],
      ['client-workspaces.json', '{broken'],
      ['client-workspaces.json', '{"version":2,"workspaces":[]}'],
      ['beta-sessions.json', '{broken'],
      ['.codely-environment.json', '{"version":1,"environment":"synthetic","purpose":"codely-private-beta","betaStoreVersion":3}']
    ]) {
      const file = path.join(dir, item[0]), original = fs.readFileSync(file);
      fs.writeFileSync(file, item[1]);
      const before = snapshot(dir);
      assert.throws(function () { Beta.seed(config); }, 'must refuse ' + item[0]);
      assert.deepEqual(snapshot(dir), before, 'refusal must preserve the complete file manifest');
      fs.writeFileSync(file, original);
    }
    const accounts = path.join(dir, 'accounts.json');
    fs.renameSync(accounts, accounts + '.held');
    const before = snapshot(dir);
    assert.throws(function () { Beta.seed(config); }, /account store is unavailable/);
    assert.deepEqual(snapshot(dir), before);
    assert.equal(fs.existsSync(accounts), false);
    fs.renameSync(accounts + '.held', accounts);
    assert.equal(Beta.seed(config), 2);
    assert.match(fs.readFileSync(accounts, 'utf8'), /synthetic/);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('failed invitation revocation write preserves account and profile bytes until retry', function () {
  const { dir, config } = fixture();
  const accounts = path.join(dir, 'accounts.json'), original = fs.renameSync;
  try {
    const withdrawing = { dataDir: dir, testers: [config.testers[0]] };
    const before = snapshot(dir);
    fs.renameSync = function (from, to) {
      if (String(to) === accounts) throw new Error('synthetic disk replacement fault');
      return original.apply(this, arguments);
    };
    assert.throws(function () { Beta.seed(withdrawing); }, /replacement fault/);
    assert.deepEqual(snapshot(dir), before);
    fs.renameSync = original;
    Beta.seed(withdrawing);
    const users = JSON.parse(fs.readFileSync(accounts, 'utf8')).users;
    assert.equal(users[0].avatar, 'data:image/png;base64,c3ludGhldGlj');
    assert.equal(users[1].disabled, true);
    assert.equal(users[1].betaInviteRevoked, true);
    assert.equal(users[1].sessionVersion, 2);
  } finally { fs.renameSync = original; fs.rmSync(dir, { recursive: true, force: true }); }
});

test('new empty synthetic beta directory initializes only through explicit seed', function () {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-beta-fresh-'));
  try {
    assert.deepEqual(snapshot(dir), {});
    assert.equal(Beta.seed({ dataDir: dir, testers: [{ id: 'tester01', hash: 'synthetic-hash', end: Date.now() + 86400000 }] }), 1);
    assert.equal(JSON.parse(fs.readFileSync(path.join(dir, '.codely-environment.json'), 'utf8')).betaStoreVersion, 2);
    assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'accounts.json'), 'utf8')).users.length, 1);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});
