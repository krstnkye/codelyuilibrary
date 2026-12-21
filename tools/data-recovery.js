'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const MANIFEST = 'codely-backup-manifest.json';

function fail(message) { throw Error(message); }
function inside(parent, child) {
  const relative = path.relative(parent, child);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}
function sha256(file) {
  return crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
}
function safeRelative(value) {
  return typeof value === 'string' && value !== '' && value !== MANIFEST &&
    !path.isAbsolute(value) && !value.split(/[\\/]+/).some(part => part === '..' || part === '');
}

function filesUnder(root) {
  const files = [];
  function visit(directory) {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const absolute = path.join(directory, entry.name);
      if (entry.isSymbolicLink()) fail('Data backups refuse symbolic links. Replace the link with an owned file or document the external dependency.');
      if (entry.isDirectory()) visit(absolute);
      else if (entry.isFile()) files.push(absolute);
      else fail('Data backups accept regular files and directories only.');
    }
  }
  visit(root);
  return files.sort((a, b) => path.relative(root, a).localeCompare(path.relative(root, b)));
}

function manifestFor(root) {
  const files = filesUnder(root).filter(file => path.relative(root, file) !== MANIFEST);
  return {
    schemaVersion: 1,
    createdAt: new Date().toISOString(),
    files: files.map(file => ({
      path: path.relative(root, file).split(path.sep).join('/'),
      bytes: fs.statSync(file).size,
      sha256: sha256(file),
    })),
  };
}

function copyTree(source, target) {
  fs.mkdirSync(target, { recursive: true, mode: 0o700 });
  for (const file of filesUnder(source)) {
    if (path.relative(source, file) === MANIFEST) continue;
    const relative = path.relative(source, file);
    const destination = path.join(target, relative);
    fs.mkdirSync(path.dirname(destination), { recursive: true, mode: 0o700 });
    fs.copyFileSync(file, destination, fs.constants.COPYFILE_EXCL);
    try { fs.chmodSync(destination, 0o600); } catch (_) { /* Windows ACLs remain inherited. */ }
  }
}

function readManifest(backup) {
  const file = path.join(backup, MANIFEST);
  if (!fs.existsSync(file)) fail('Backup manifest is missing.');
  let manifest;
  try { manifest = JSON.parse(fs.readFileSync(file, 'utf8')); }
  catch { fail('Backup manifest is not valid JSON.'); }
  if (manifest.schemaVersion !== 1 || !Array.isArray(manifest.files)) fail('Backup manifest version or file list is invalid.');
  const names = new Set();
  for (const entry of manifest.files) {
    if (!safeRelative(entry.path) || !Number.isSafeInteger(entry.bytes) || entry.bytes < 0 ||
        !/^[0-9a-f]{64}$/.test(entry.sha256 || '') || names.has(entry.path)) fail('Backup manifest contains an unsafe or duplicate file record.');
    names.add(entry.path);
  }
  return manifest;
}

function verifyBackup(backupPath) {
  const backup = fs.realpathSync(backupPath);
  const manifest = readManifest(backup);
  const expected = new Set(manifest.files.map(entry => entry.path));
  const actual = filesUnder(backup)
    .map(file => path.relative(backup, file).split(path.sep).join('/'))
    .filter(file => file !== MANIFEST);
  const errors = [];
  for (const file of actual) if (!expected.has(file)) errors.push('backup contains an unrecorded file');
  for (const entry of manifest.files) {
    const file = path.resolve(backup, ...entry.path.split('/'));
    if (!inside(backup, file) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      errors.push('a recorded backup file is missing');
      continue;
    }
    if (fs.statSync(file).size !== entry.bytes || sha256(file) !== entry.sha256) errors.push('a recorded backup file failed integrity validation');
  }
  if (errors.length) fail([...new Set(errors)].join('; '));
  return { files: manifest.files.length, bytes: manifest.files.reduce((sum, entry) => sum + entry.bytes, 0) };
}

function backupData(dataPath, outputPath) {
  const data = fs.realpathSync(dataPath);
  if (!fs.statSync(data).isDirectory()) fail('The data source must be a directory.');
  const output = path.resolve(outputPath);
  const parent = path.dirname(output);
  if (!fs.existsSync(parent) || !fs.statSync(parent).isDirectory()) fail('The backup parent directory must already exist.');
  if (inside(ROOT, output)) fail('Private backups must be outside the source repository.');
  if (inside(data, output)) fail('The backup destination must not be inside the source data directory.');
  if (fs.existsSync(output)) fail('The backup destination already exists; choose a new path.');
  const partial = `${output}.partial-${crypto.randomBytes(6).toString('hex')}`;
  try {
    copyTree(data, partial);
    const manifest = manifestFor(partial);
    fs.writeFileSync(path.join(partial, MANIFEST), `${JSON.stringify(manifest, null, 2)}\n`, { mode: 0o600, flag: 'wx' });
    verifyBackup(partial);
    fs.renameSync(partial, output);
    return verifyBackup(output);
  } catch (error) {
    fs.rmSync(partial, { recursive: true, force: true });
    throw error;
  }
}

function restoreData(backupPath, targetPath) {
  const backup = fs.realpathSync(backupPath);
  const result = verifyBackup(backup);
  const target = path.resolve(targetPath);
  const parent = path.dirname(target);
  if (!fs.existsSync(parent) || !fs.statSync(parent).isDirectory()) fail('The restore parent directory must already exist.');
  if (inside(ROOT, target)) fail('Restored private data must be outside the source repository.');
  if (fs.existsSync(target)) fail('The restore target already exists; restore is intentionally non-destructive.');
  const partial = `${target}.partial-${crypto.randomBytes(6).toString('hex')}`;
  try {
    fs.mkdirSync(partial, { mode: 0o700 });
    const manifest = readManifest(backup);
    for (const entry of manifest.files) {
      const source = path.resolve(backup, ...entry.path.split('/'));
      const destination = path.resolve(partial, ...entry.path.split('/'));
      if (!inside(partial, destination)) fail('Backup contains an unsafe restore path.');
      fs.mkdirSync(path.dirname(destination), { recursive: true, mode: 0o700 });
      fs.copyFileSync(source, destination, fs.constants.COPYFILE_EXCL);
      try { fs.chmodSync(destination, 0o600); } catch (_) { /* Windows ACLs remain inherited. */ }
    }
    const restoredManifest = manifestFor(partial);
    if (JSON.stringify(restoredManifest.files) !== JSON.stringify(manifest.files)) fail('Restored data does not match the backup manifest.');
    fs.renameSync(partial, target);
    return result;
  } catch (error) {
    fs.rmSync(partial, { recursive: true, force: true });
    throw error;
  }
}

function parse(argv) {
  const command = argv.shift();
  if (!['backup', 'verify', 'restore'].includes(command)) fail('Usage: data-recovery.js backup|verify|restore with explicit paths.');
  const options = {};
  while (argv.length) {
    const key = argv.shift();
    const value = argv.shift();
    if (!['--data-dir', '--output', '--backup', '--target'].includes(key) || !value) fail(`Invalid or incomplete option: ${key || '(missing)'}`);
    options[key.slice(2)] = value;
  }
  if (command === 'backup' && (!options['data-dir'] || !options.output)) fail('Backup requires --data-dir and --output.');
  if (command === 'verify' && !options.backup) fail('Verify requires --backup.');
  if (command === 'restore' && (!options.backup || !options.target)) fail('Restore requires --backup and --target.');
  return { command, options };
}

function main() {
  const { command, options } = parse(process.argv.slice(2));
  const result = command === 'backup' ? backupData(options['data-dir'], options.output)
    : command === 'verify' ? verifyBackup(options.backup) : restoreData(options.backup, options.target);
  console.log(`${command} completed: ${result.files} files, ${result.bytes} bytes verified.`);
}

if (require.main === module) {
  try { main(); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}

module.exports = { MANIFEST, backupData, verifyBackup, restoreData, manifestFor, safeRelative, parse };
