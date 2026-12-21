'use strict';

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const IDS = ['development', 'founder', 'recovery', 'synthetic', 'test'];

function fault(message, code) {
  const error = new Error(message);
  error.code = code || 'data_environment_error';
  return error;
}
function fingerprint(value) {
  return crypto.createHash('sha256').update(String(value || '')).digest('hex').slice(0, 12);
}
function unsafeFounderPath(directory, appRoot) {
  const normalized = path.resolve(directory);
  const application = appRoot ? path.resolve(appRoot) : '';
  return /(?:^|[\\/])(?:OneDrive|test-data|tests?|synthetic|tmp|temp)(?:[\\/]|$)/i.test(normalized) ||
    /[\\/]\.codex[\\/](?:test-data|worktrees)[\\/]/i.test(normalized) ||
    !!(application && (normalized === application || normalized.startsWith(application + path.sep)));
}
function readMarker(directory) {
  const file = path.join(directory, '.codely-environment.json');
  let value;
  try { value = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw fault('The data-environment marker is unreadable. Codely did not start.', 'invalid_data_environment_marker');
  }
  if (!value || value.version !== 1 || IDS.indexOf(value.environment) === -1) {
    throw fault('The data-environment marker is invalid. Codely did not start.', 'invalid_data_environment_marker');
  }
  return value;
}
function accountFingerprints(directory) {
  const file = path.join(directory, 'accounts.json');
  let document;
  try { document = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (_) {
    throw fault('The selected data directory has no readable account store.', 'account_store_unavailable');
  }
  if (!document || document.version !== 1 || !Array.isArray(document.users)) {
    throw fault('The selected account store format is invalid.', 'account_store_invalid');
  }
  return document.users.map(function (user) { return fingerprint(user && user.id); });
}
function resolveDataEnvironment(options) {
  options = options || {};
  const env = options.env || process.env;
  const directory = path.resolve(options.dataDir || '');
  const id = String(env.CODELY_DATA_ENVIRONMENT || 'development').trim().toLowerCase();
  if (IDS.indexOf(id) === -1) {
    throw fault('CODELY_DATA_ENVIRONMENT must be development, founder, recovery, synthetic or test.', 'invalid_data_environment');
  }
  const marker = readMarker(directory);
  if (marker && marker.environment !== id && !(id === 'test' && marker.environment === 'synthetic')) {
    throw fault('The selected data directory does not match CODELY_DATA_ENVIRONMENT.', 'data_environment_mismatch');
  }
  if (id === 'founder') {
    const configured = String(env.CODELY_FOUNDER_DATA_DIR || '').trim();
    if (!configured || path.resolve(configured) !== directory) {
      throw fault('Founder mode requires CODELY_FOUNDER_DATA_DIR to match CODELY_DATA_DIR.', 'founder_path_confirmation_required');
    }
    if (env.CODELY_BETA === '1') throw fault('Founder data cannot be used in beta mode.', 'founder_beta_refused');
    if (unsafeFounderPath(directory, options.appRoot)) {
      throw fault('Founder mode refuses source, OneDrive, agent, synthetic and temporary data paths.', 'unsafe_founder_data_path');
    }
    if (!marker || marker.environment !== 'founder') {
      throw fault('Founder mode requires a verified founder data marker.', 'founder_marker_required');
    }
    const expected = String(marker.confirmedAccountFingerprint || '');
    if (!/^[0-9a-f]{12}$/.test(expected) || accountFingerprints(directory).indexOf(expected) === -1) {
      throw fault('The confirmed founder account is not present in this data directory.', 'founder_account_mismatch');
    }
  }
  if ((id === 'synthetic' || id === 'test') && !marker) {
    throw fault('Synthetic and test modes require an explicit data marker.', 'synthetic_marker_required');
  }
  if (id === 'recovery' && (!marker || marker.environment !== 'recovery')) {
    throw fault('Recovery mode requires an explicit recovery marker.', 'recovery_marker_required');
  }
  return Object.freeze({
    id: id,
    label: id === 'founder' ? 'Founder development' : id === 'recovery' ? 'Account recovery' :
      id === 'synthetic' || id === 'test' ? 'Synthetic testing' : 'Local development',
    founderData: id === 'founder',
    synthetic: id === 'synthetic' || id === 'test',
    shared: false,
    directory: directory,
    marker: marker
  });
}
function publicEnvironment(value) {
  return { id: value.id, label: value.label, founderData: value.founderData, synthetic: value.synthetic, shared: value.shared };
}

module.exports = { IDS: IDS, fingerprint: fingerprint, resolveDataEnvironment: resolveDataEnvironment, publicEnvironment: publicEnvironment, unsafeFounderPath: unsafeFounderPath };
