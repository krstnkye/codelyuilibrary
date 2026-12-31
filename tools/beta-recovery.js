'use strict';
/* Quiescent, synthetic beta backups. Never restores over an existing store. */
const fs = require('node:fs');
const path = require('node:path');
const recovery = require('./data-recovery.js');

function betaStore(directory, requireBetaName) {
  const root = fs.realpathSync(directory);
  if (requireBetaName && !/^codely-beta/.test(path.basename(root))) throw new Error('Expected an isolated codely-beta data directory.');
  const marker = JSON.parse(fs.readFileSync(path.join(root, '.codely-environment.json'), 'utf8'));
  if (marker.version !== 1 || marker.environment !== 'synthetic' || marker.purpose !== 'codely-private-beta' ||
      marker.betaStoreVersion !== 2) throw new Error('Not a compatible synthetic beta store.');
  const accounts = JSON.parse(fs.readFileSync(path.join(root, 'accounts.json'), 'utf8'));
  if (accounts.version !== 1 || !Array.isArray(accounts.users) || accounts.users.some(function (user) {
    return !user || user.betaInvite !== true || user.role !== 'user' || !/^tester[0-9]{2,3}@beta\.codely$/.test(user.email);
  })) throw new Error('Not a compatible synthetic beta account store.');
  require('../server/beta.js').inspectStore(root, { allowBackupName: !requireBetaName }); // inspect verified backups without live-store naming rules
  return root;
}

function backupBeta(source, output) {
  return recovery.backupData(betaStore(source, true), output);
}
function verifyBeta(backup) {
  const result = recovery.verifyBackup(backup);
  betaStore(backup);
  return result;
}
function restoreBeta(backup, target) {
  verifyBeta(backup);
  if (!/^codely-beta/.test(path.basename(path.resolve(target)))) throw new Error('Restore target must be an isolated codely-beta directory.');
  return recovery.restoreData(backup, target);
}
function rollbackCheck(current, restored) {
  const a = recovery.manifestFor(betaStore(current, true)).files;
  const b = recovery.manifestFor(betaStore(restored, true)).files;
  if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('Rollback refused: stores differ. Reconcile later writes, including revocations, before activation.');
  return { files: a.length, bytes: a.reduce(function (sum, item) { return sum + item.bytes; }, 0) };
}

function main(argv) {
  const command = argv[0], source = argv[1], destination = argv[2];
  if (!source || (command !== 'verify' && !destination) || !['backup', 'verify', 'restore', 'rollback-check'].includes(command))
    throw new Error('Usage: beta-recovery.js backup <stopped-data-dir> <new-backup-dir> | verify <backup-dir> | restore <backup-dir> <new-codely-beta-dir> | rollback-check <current-codely-beta-dir> <restored-codely-beta-dir>');
  const result = command === 'backup' ? backupBeta(source, destination) : command === 'verify' ? verifyBeta(source) : command === 'restore' ? restoreBeta(source, destination) : rollbackCheck(source, destination);
  console.log(command + ' verified: ' + result.files + ' files, ' + result.bytes + ' bytes.');
}

if (require.main === module) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { betaStore: betaStore, backupBeta: backupBeta, verifyBeta: verifyBeta, restoreBeta: restoreBeta, rollbackCheck: rollbackCheck };
