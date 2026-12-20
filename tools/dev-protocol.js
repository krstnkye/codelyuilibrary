#!/usr/bin/env node
'use strict';

const childProcess = require('node:child_process');
const net = require('node:net');
const path = require('node:path');

const root = path.resolve(__dirname, '..');

function run(command, args, options) {
  const result = childProcess.spawnSync(command, args || [], Object.assign({
    cwd: root,
    encoding: 'utf8',
    stdio: 'pipe'
  }, options || {}));
  if (result.error) throw result.error;
  return result;
}

function checked(command, args, label) {
  const result = run(command, args);
  if (result.status !== 0) {
    const detail = String(result.stderr || result.stdout || '').trim();
    throw new Error((label || command) + ' failed' + (detail ? ':\n' + detail : '.'));
  }
  return String(result.stdout || '').trim();
}

function git(args, label) {
  return checked('git', ['-C', root].concat(args), label || ('git ' + args.join(' ')));
}

function runNpm(args, options) {
  if (process.env.npm_execpath) {
    return run(process.execPath, [process.env.npm_execpath].concat(args || []), options);
  }
  return run(process.platform === 'win32' ? 'npm.cmd' : 'npm', args || [], Object.assign({
    shell: process.platform === 'win32'
  }, options || {}));
}

function safeRemote(value) {
  return String(value || '').replace(/^(https?:\/\/)[^/@]+@/i, '$1[redacted]@');
}

function parseCounts(value) {
  const parts = String(value || '').trim().split(/\s+/).map(Number);
  return { left: parts[0] || 0, right: parts[1] || 0 };
}

function state() {
  checked('git', ['-C', root, 'rev-parse', '--is-inside-work-tree'], 'Git repository check');
  const branch = git(['branch', '--show-current']);
  if (!branch) throw new Error('Detached HEAD is not allowed for an agent task. Create a named contribution branch.');
  const head = git(['rev-parse', 'HEAD']);
  const status = git(['status', '--porcelain']);
  const origin = safeRemote(git(['remote', 'get-url', 'origin']));
  let upstream = '';
  try { upstream = git(['rev-parse', '--abbrev-ref', '--symbolic-full-name', '@{upstream}']); } catch (_) {}
  return { branch, head, status, origin, upstream };
}

function assertClean(info) {
  if (info.status) {
    throw new Error('The working tree is not clean. Preserve and commit the current agent work before synchronization.\n' + info.status);
  }
}

function relation(left, right) {
  return parseCounts(git(['rev-list', '--left-right', '--count', left + '...' + right]));
}

function sync() {
  let info = state();
  assertClean(info);
  console.log('Fetching origin without changing local work...');
  checked('git', ['-C', root, 'fetch', 'origin', '--prune'], 'git fetch origin --prune');
  info = state();
  if (info.branch === 'main') {
    console.log('Fast-forwarding local main only...');
    checked('git', ['-C', root, 'merge', '--ff-only', 'origin/main'], 'fast-forward main');
  } else {
    const mainDelta = relation('origin/main', 'HEAD');
    if (mainDelta.left > 0) {
      throw new Error(
        'Workspace is outdated: this branch is missing ' + mainDelta.left + ' commit(s) from origin/main.\n' +
        'Inspect the incoming commits, then explicitly rebase or merge on this contribution branch. The sync command will not choose or resolve conflicts automatically.'
      );
    }
  }
  info = state();
  if (info.upstream) {
    const upstreamDelta = relation(info.upstream, 'HEAD');
    if (upstreamDelta.left > 0) {
      throw new Error(
        'The tracking branch contains ' + upstreamDelta.left + ' remote commit(s) not present locally.\n' +
        'Inspect `git log --left-right ' + info.upstream + '...HEAD` before integrating them.'
      );
    }
  }
  console.log('Synchronization check passed.');
  printState(info);
}

function printState(info) {
  console.log('Repository: ' + root);
  console.log('Branch: ' + info.branch);
  console.log('Commit: ' + info.head);
  console.log('Origin: ' + info.origin);
  console.log('Working tree: ' + (info.status ? 'DIRTY' : 'clean'));
  console.log('Tracking branch: ' + (info.upstream || 'none'));
}

function checkNode() {
  const major = Number(process.versions.node.split('.')[0]);
  if (major < 20) throw new Error('Node.js 20 or newer is required; found ' + process.version + '.');
  console.log('Node.js: ' + process.version);
}

function checkDependencies() {
  const result = runNpm(['ls', '--depth=0']);
  if (result.status !== 0) {
    throw new Error('Dependencies are missing or do not match package-lock.json. Run `npm ci`, inspect the result, and rerun the doctor.\n' + String(result.stdout || result.stderr || '').trim());
  }
  console.log('Dependencies: installed and internally consistent');
}

function portOpen(port) {
  return new Promise(function (resolve) {
    const socket = net.createConnection({ host: '127.0.0.1', port });
    socket.setTimeout(1000);
    socket.on('connect', function () { socket.destroy(); resolve(true); });
    socket.on('timeout', function () { socket.destroy(); resolve(false); });
    socket.on('error', function () { resolve(false); });
  });
}

async function health(required) {
  if (!(await portOpen(8080))) {
    if (required) throw new Error('No server is listening on http://localhost:8080. Start the approved Codely environment and retry.');
    console.log('Local server: not running (port 8080 is available)');
    return false;
  }
  const controller = new AbortController();
  const timer = setTimeout(function () { controller.abort(); }, 3000);
  try {
    const response = await fetch('http://localhost:8080/api/auth/session', { signal: controller.signal, redirect: 'manual' });
    if (response.status !== 200 && response.status !== 401) {
      throw new Error('Unexpected health response HTTP ' + response.status + '. Confirm that port 8080 belongs to Codely.');
    }
    console.log('Local server: Codely responded on http://localhost:8080 (HTTP ' + response.status + ')');
    return true;
  } finally {
    clearTimeout(timer);
  }
}

async function doctor() {
  checkNode();
  const info = state();
  printState(info);
  git(['rev-parse', '--verify', 'origin/main'], 'origin/main reference check');
  const mainDelta = relation('origin/main', 'HEAD');
  if (mainDelta.left > 0) {
    throw new Error('Outdated workspace: missing ' + mainDelta.left + ' commit(s) from the last fetched origin/main. Run `npm run sync` before editing.');
  }
  checkDependencies();
  await health(false);
  console.log('Doctor checks passed.');
}

function runNpmScript(name) {
  console.log('\n> npm run ' + name);
  const result = runNpm(['run', name], { stdio: 'inherit' });
  if (result.status !== 0) throw new Error('`npm run ' + name + '` failed with exit code ' + result.status + '.');
}

function verify(includeE2E) {
  runNpmScript('lint');
  runNpmScript('test');
  runNpmScript('check');
  const build = runNpm(['run', 'build', '--if-present'], { stdio: 'inherit' });
  if (build.status !== 0) throw new Error('The optional production build failed.');
  console.log('Build: not required by the current vanilla architecture (optional build hook passed).');
  if (includeE2E) runNpmScript('e2e');
  console.log('Verification passed' + (includeE2E ? ', including browser E2E.' : '. Use `npm run verify:e2e` when browser coverage applies.'));
}

async function devSync() {
  sync();
  await doctor();
  if (await portOpen(8080)) {
    throw new Error('Port 8080 is already in use. This command will not stop another agent or founder server. Identify and stop only the authorized Codely process, then retry.');
  }
  console.log('Starting Codely at http://localhost:8080. Press Ctrl+C to stop it.');
  const result = runNpm(['start'], { stdio: 'inherit' });
  process.exitCode = result.status || 0;
}

function handoff() {
  const info = state();
  let remoteHash = 'not published';
  if (info.upstream) {
    try { remoteHash = git(['rev-parse', info.upstream]); } catch (_) {}
  }
  console.log('# Codely agent handover');
  console.log('');
  console.log('- Repository: `' + root + '`');
  console.log('- Branch: `' + info.branch + '`');
  console.log('- Local commit: `' + info.head + '`');
  console.log('- Tracking branch: `' + (info.upstream || 'none') + '`');
  console.log('- Remote commit: `' + remoteHash + '`');
  console.log('- Working tree: **' + (info.status ? 'DIRTY — preserve before handoff' : 'clean') + '**');
  console.log('- Validation: record exact commands and results here');
  console.log('- Localhost: record the verified URL, source commit and data environment here');
  console.log('- Remaining work: record blockers and the next executable action here');
  console.log('- Integration: contribution branches require authorized review; do not claim main integration until `origin/main` contains the commit');
}

async function main() {
  const command = process.argv[2] || 'doctor';
  if (command === 'sync') return sync();
  if (command === 'doctor') return doctor();
  if (command === 'verify') return verify(process.argv.includes('--e2e'));
  if (command === 'health') return health(true);
  if (command === 'dev-sync') return devSync();
  if (command === 'handoff') return handoff();
  throw new Error('Unknown command `' + command + '`. Use sync, doctor, verify, health, dev-sync or handoff.');
}

if (require.main === module) {
  main().catch(function (error) {
    console.error('\nCodely protocol error: ' + error.message);
    process.exitCode = 1;
  });
}

module.exports = { parseCounts, safeRemote };
