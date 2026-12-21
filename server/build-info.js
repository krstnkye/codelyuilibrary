'use strict';

const child = require('node:child_process');

function cleanCommit(value) {
  value = String(value || '').trim().toLowerCase();
  return /^[0-9a-f]{40}$/.test(value) ? value : '';
}
function cleanBranch(value) {
  value = String(value || '').trim();
  return value && value.length <= 160 && /^[A-Za-z0-9._\/-]+$/.test(value) ? value : '';
}
function command(root, args) {
  const result = child.spawnSync('git', args, { cwd: root, encoding: 'utf8', windowsHide: true });
  return result.status === 0 ? result.stdout.trim() : '';
}
function detect(root, env) {
  env = env || process.env;
  let revision = cleanCommit(env.CODELY_SOURCE_COMMIT);
  let branch = cleanBranch(env.CODELY_SOURCE_BRANCH);
  if (!revision) revision = cleanCommit(command(root, ['rev-parse', 'HEAD']));
  if (!branch) branch = cleanBranch(command(root, ['branch', '--show-current']));
  let dirty;
  if (/^[01]$/.test(String(env.CODELY_SOURCE_DIRTY || ''))) dirty = env.CODELY_SOURCE_DIRTY === '1';
  else dirty = Boolean(command(root, ['status', '--porcelain', '--untracked-files=normal']));
  return Object.freeze({ revision: revision || null, shortRevision: revision ? revision.slice(0, 12) : 'unavailable', branch: branch || null, dirty: dirty });
}

module.exports = { cleanCommit: cleanCommit, cleanBranch: cleanBranch, detect: detect };
