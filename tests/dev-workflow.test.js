'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');

function git(root, ...args) {
  const result = spawnSync('git', args, { cwd: root, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.error?.message);
  return result.stdout.trim();
}

test('sync preserves a dirty tree and divergent history, fast-forwards clean work and refreshes locked inputs', t => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-sync-test-'));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const upstream = path.join(tmp, 'upstream');
  const remote = path.join(tmp, 'origin.git');
  const checkout = path.join(tmp, 'checkout');
  fs.mkdirSync(upstream);
  git(upstream, 'init', '-b', 'main');
  git(upstream, 'config', 'user.name', 'Codely synthetic test');
  git(upstream, 'config', 'user.email', 'workflow@example.test');
  git(upstream, 'init', '--bare', remote);
  fs.mkdirSync(path.join(upstream, 'tools'));
  // Use an OS-assigned port in the fixture so the test can run alongside a real preview.
  const workflowSource = fs.readFileSync(path.join(__dirname, '../tools/dev-workflow.js'), 'utf8');
  fs.writeFileSync(path.join(upstream, 'tools/dev-workflow.js'), workflowSource.replace('const PORT = 8080;', 'const PORT = 0;'));
  fs.writeFileSync(path.join(upstream, '.gitignore'), 'node_modules/\n');
  fs.writeFileSync(path.join(upstream, 'package.json'), '{}\n');
  fs.writeFileSync(path.join(upstream, 'package-lock.json'), '{}\n');
  fs.writeFileSync(path.join(upstream, 'content.txt'), 'initial\n');
  git(upstream, 'add', '.');
  git(upstream, 'commit', '-m', 'initial');
  git(upstream, 'push', remote, 'main');
  git(upstream, 'clone', '--branch', 'main', remote, checkout);

  // Exercise the real Git workflow without installing packages in the fixture.
  const npm = path.join(tmp, 'npm-fixture.cjs');
  fs.writeFileSync(npm, "const fs = require('node:fs'); if (process.argv.slice(2).join(' ') !== 'ci --ignore-scripts') process.exit(1); fs.mkdirSync('node_modules', { recursive: true }); fs.appendFileSync('node_modules/installs', '1');");
  const original = git(checkout, 'rev-parse', 'HEAD');
  const workflow = () => spawnSync(process.execPath, ['tools/dev-workflow.js', 'sync'], {
    cwd: checkout, encoding: 'utf8', env: { ...process.env, npm_execpath: npm },
  });
  function publish(filename, content) {
    fs.writeFileSync(path.join(upstream, filename), content);
    git(upstream, 'add', filename);
    git(upstream, 'commit', '-m', 'update ' + filename);
    git(upstream, 'push', remote, 'main');
  }
  const localFile = path.join(checkout, 'content.txt');
  publish('package-lock.json', '{ "lockfileVersion": 3 }\n');
  const originalContents = fs.readFileSync(localFile);
  fs.appendFileSync(localFile, 'local edit\n');
  const dirtyContents = fs.readFileSync(localFile);
  const dirty = workflow();
  assert.equal(dirty.status, 1);
  assert.match(dirty.stderr, /worktree has staged, unstaged or untracked changes/i);
  assert.equal(git(checkout, 'rev-parse', 'HEAD'), original);
  assert.deepEqual(fs.readFileSync(localFile), dirtyContents);

  fs.writeFileSync(localFile, originalContents);
  const clean = workflow();
  assert.equal(clean.status, 0, clean.stderr);
  const synced = git(checkout, 'rev-parse', 'HEAD');
  assert.equal(synced, git(upstream, 'rev-parse', 'HEAD'));
  assert.notEqual(synced, original);
  const installs = path.join(checkout, 'node_modules/installs');
  assert.equal(fs.readFileSync(installs, 'utf8'), '1');
  const again = workflow();
  assert.equal(again.status, 0, again.stderr);
  assert.equal(fs.readFileSync(installs, 'utf8'), '1');

  git(checkout, 'switch', '-c', 'topic');
  git(checkout, 'config', 'user.name', 'Codely synthetic test');
  git(checkout, 'config', 'user.email', 'workflow@example.test');
  fs.writeFileSync(localFile, 'topic work\n');
  git(checkout, 'commit', '-am', 'topic');
  const topic = git(checkout, 'rev-parse', 'HEAD');
  publish('content.txt', 'different upstream work\n');
  const diverged = workflow();
  assert.equal(diverged.status, 1);
  assert.match(diverged.stderr, /history needs review/);
  assert.equal(git(checkout, 'rev-parse', 'HEAD'), topic);
  assert.equal(fs.readFileSync(localFile, 'utf8'), 'topic work\n');
});
