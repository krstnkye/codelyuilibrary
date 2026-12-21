'use strict';

const { spawn, spawnSync } = require('node:child_process');
const { createHash, randomBytes } = require('node:crypto');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const MAIN = 'refs/remotes/origin/main';
const PORT = 8080;
const npmCli = process.env.npm_execpath;

function git(args, allowMissing = false) {
  const result = spawnSync('git', args, { cwd: ROOT, encoding: 'utf8' });
  if (result.error) throw result.error;
  if (result.status === 0) return result.stdout.trim();
  if (allowMissing && result.status === 1) return null;
  throw Error(`Git ${args[0]} failed. Check remote access or the current Git operation. Inspect Git's diagnostics privately if needed.`);
}

function command(args, env = process.env) {
  if (!npmCli) throw Error('Run this command through npm in the Codely checkout.');
  const result = spawnSync(process.execPath, [npmCli, ...args], {
    cwd: ROOT, env, stdio: 'inherit',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) throw Error(`npm ${args.join(' ')} failed (${result.status ?? result.signal}). Review its output and retry after correcting the failure.`);
}

const isAncestor = (a, b) => git(['merge-base', '--is-ancestor', a, b], true) !== null;
const ref = name => git(['rev-parse', '--verify', '--quiet', name], true);
const pendingOperation = () => ['MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD',
  'rebase-merge', 'rebase-apply', 'sequencer', 'BISECT_START'].some(name =>
  fs.existsSync(path.resolve(ROOT, git(['rev-parse', '--git-path', name]))));
const dirty = () => Boolean(git(['status', '--porcelain', '--untracked-files=normal']));

function snapshot() {
  git(['fetch', '--no-tags', 'origin', 'refs/heads/main:refs/remotes/origin/main']);
  const head = ref('HEAD');
  const remote = ref(MAIN);
  const local = ref('refs/heads/main');
  const branch = git(['symbolic-ref', '--quiet', '--short', 'HEAD'], true);
  const state = head === remote ? 'current' : isAncestor(remote, head) ? 'ahead of main'
    : isAncestor(head, remote) ? 'behind main' : 'diverged from main';
  console.log(`Branch: ${branch ?? '(detached)'} | ${state}\nHEAD: ${head}\nLocal main: ${local ?? '(absent)'}\nFetched origin/main: ${remote}`);
  console.log(`Local and fetched main match: ${local === remote ? 'yes' : 'no'}`);
  return { branch, head, remote, state };
}

function checkWorkspace(state) {
  if (pendingOperation()) throw Error('A Git operation is in progress. Finish it with its owner before synchronizing.');
  if (dirty()) throw Error('The worktree has staged, unstaged or untracked changes. Preserve them or use a clean worktree.');
  if (!state.branch) throw Error('HEAD is detached. Create or select an authorized task branch in a clean worktree.');
  if (state.state === 'diverged from main' || (state.branch === 'main' && state.state === 'ahead of main')) {
    throw Error('This history needs review. Preserve the commits and reconcile them on a task branch with the owner.');
  }
}

const modules = path.join(ROOT, 'node_modules');
const stamp = path.join(modules, '.codely-dependency-state');
function dependencyState() {
  const hash = createHash('sha256');
  for (const file of ['package.json', 'package-lock.json']) hash.update(fs.readFileSync(path.join(ROOT, file)));
  return hash.update(JSON.stringify([process.version, process.platform, process.arch, process.env.npm_config_user_agent])).digest('hex');
}

function dependenciesCurrent(expected = dependencyState()) {
  if (!fs.existsSync(stamp) || fs.readFileSync(stamp, 'utf8') !== expected) return false;
  const { dependencies = {}, devDependencies = {} } = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
  return Object.keys({ ...dependencies, ...devDependencies }).every(name =>
    fs.existsSync(path.join(modules, name, 'package.json')));
}

async function ensurePortAvailable() {
  const listener = net.createServer();
  await new Promise((resolve, reject) => {
    listener.once('error', err => reject(Error(
      `Cannot listen on 127.0.0.1:${PORT} (${err.code}). Identify the listener and coordinate with its owner before retrying.`)));
    listener.listen(PORT, '127.0.0.1', () => listener.close(resolve));
  });
}

async function sync(starting = false) {
  const state = snapshot();
  checkWorkspace(state);
  if (starting || state.state === 'behind main' || !dependenciesCurrent()) await ensurePortAvailable();
  if (state.state === 'behind main') {
    checkWorkspace(state);
    if (ref('HEAD') !== state.head) throw Error('HEAD changed during synchronization. Review the worktree and retry.');
    git(['merge', '--ff-only', '--no-autostash', state.remote]);
  }
  if (!isAncestor(state.remote, 'HEAD')) throw Error('The checkout must include the fetched main revision.');
  const expected = dependencyState();
  if (!dependenciesCurrent(expected)) {
    if (fs.existsSync(modules) && fs.realpathSync.native(modules) !== path.join(fs.realpathSync.native(ROOT), 'node_modules')) {
      throw Error('node_modules points outside this worktree. Use a private dependency directory before reinstalling.');
    }
    command(['ci', '--ignore-scripts']);
    if (expected !== dependencyState()) throw Error('Dependency inputs changed during installation. Review and retry.');
    fs.writeFileSync(stamp, expected);
    console.log('Installed locked dependencies.');
  }
  console.log(`Synchronized checkout ${ref('HEAD')} with fetched main ${state.remote}.`);
}

function isolated(data) {
  const marker = path.join(data, '.codely-environment.json');
  if (!fs.existsSync(marker)) fs.writeFileSync(marker, JSON.stringify({ version: 1, environment: 'synthetic', purpose: 'development-workflow' }, null, 2));
  return { ...process.env, HOST: '127.0.0.1', CODELY_DATA_DIR: data, CODELY_DATA_ENVIRONMENT: 'synthetic',
    CODELY_BETA: '0', CODELY_AI_PROVIDER: 'none', CODELY_COOKIE_SECURE: 'auto', CODELY_TRUST_PROXY: '0',
    CODELY_ALLOW_SIGNUP: '1', CODELY_SOURCE_COMMIT: ref('HEAD'), CODELY_SOURCE_BRANCH: git(['branch', '--show-current']),
    CODELY_SOURCE_DIRTY: dirty() ? '1' : '0' };
}

async function health(port) {
  const response = await fetch(`http://127.0.0.1:${port}/api/auth/session`, {
    redirect: 'error', signal: AbortSignal.timeout(3000),
  });
  const state = response.ok ? await response.json() : null;
  if (state?.user !== null || typeof state?.csrfToken !== 'string') throw Error('Codely session health check failed.');
  console.log(`Codely session health verified at http://127.0.0.1:${port}`);
}

async function verify(browser) {
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-verify-'));
  const env = { ...isolated(data), TMPDIR: data, TMP: data, TEMP: data };
  let server;
  try {
    command(['run', 'lint'], env);
    command(['run', 'check'], env);
    command(['test', '--', '--test-concurrency=1'], env);
    Object.assign(process.env, env);
    ({ server } = require('../serve'));
    await new Promise((resolve, reject) => server.once('error', reject).listen(0, '127.0.0.1', resolve));
    await health(server.address().port);
    if (browser) command(['run', 'e2e'], env);
  } finally {
    if (server?.listening) await new Promise(resolve => server.close(resolve));
    fs.rmSync(data, { recursive: true, force: true });
  }
}

async function preview(checkOnly) {
  await sync(true);
  const data = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-preview-'));
  const env = isolated(data);
  let child, closed, stop;
  try {
    const email = 'preview@example.test';
    const password = randomBytes(18).toString('base64url');
    if (!checkOnly) {
      const { createAccount, createStore } = require('../server/auth');
      await createAccount(createStore(path.join(data, 'accounts.json')), email, password, 'user', 'Local preview');
    }
    child = spawn(process.execPath, ['serve.js', '.', String(PORT)], {
      cwd: ROOT, env, stdio: ['inherit', 'pipe', 'inherit'],
    });
    closed = new Promise(resolve => child.once('close', (code, signal) => resolve({ code, signal })));
    let stopping = false;
    stop = () => { stopping = true; child.kill(); };
    process.on('SIGINT', stop);
    process.on('SIGTERM', stop);
    let timeout;
    await new Promise((resolve, reject) => {
      let output = '';
      timeout = setTimeout(() => reject(Error('The new Codely process did not report startup. Check its output.')), 10000);
      child.once('error', reject);
      closed.then(() => reject(Error('The new Codely process stopped before startup. Check its output.')));
      child.stdout.on('data', chunk => {
        process.stdout.write(chunk);
        output = (output + chunk).slice(-2048);
        if (output.includes(`Codely is running at http://localhost:${PORT}`)) resolve();
      });
    }).finally(() => clearTimeout(timeout));
    await health(PORT);
    if (!checkOnly) {
      console.log(`Disposable local login: ${email} / ${password}`);
      console.log('Ctrl+C stops this preview and removes its temporary data.');
      const result = await closed;
      if (!stopping && result.code !== 0) throw Error('The preview process exited unexpectedly.');
    }
  } finally {
    if (stop) { process.removeListener('SIGINT', stop); process.removeListener('SIGTERM', stop); }
    if (child) { if (child.exitCode === null && child.signalCode === null) child.kill(); await closed; }
    fs.rmSync(data, { recursive: true, force: true });
  }
}

async function main() {
  const [mode, option, extra] = process.argv.slice(2);
  const options = { dev: '--check', verify: '--browser' };
  if (!['sync', 'dev', 'verify', 'doctor', 'handoff'].includes(mode) ||
      extra || (option && options[mode] !== option)) throw Error('Invalid workflow command or option.');
  if (mode === 'sync') return sync();
  if (mode === 'dev') return preview(option === '--check');
  if (mode === 'verify') return verify(option === '--browser');

  const state = snapshot();
  console.log(`Working tree: ${dirty() ? 'changed' : 'clean'}`);
  console.log(`Dependencies: ${dependenciesCurrent() ? 'current' : 'run npm run sync'}`);
  try { await health(PORT); }
  catch { console.log('No healthy Codely response on localhost:8080. Check the listener before starting a preview.'); }
  if (mode === 'handoff') {
    console.log('Scope and owner:\nValidation results:\nExercised localhost revision and data mode:\nMigration or dependency notes:\nPR / integration status:\nRemaining blockers:');
    return;
  }
  checkWorkspace(state);
  if (!isAncestor(state.remote, state.head) || !dependenciesCurrent()) throw Error('Workspace needs synchronization. Run npm run sync.');
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
