'use strict';
/* Private beta readiness and redacted operational events. Never log an exception message,
   path, request body, cookie, invitation hash or account identifier. */
const fs = require('node:fs');
const path = require('node:path');

function event(level, code, log, now, metrics) {
  const record = { at: new Date(now()).toISOString(), level: level, event: 'beta_storage', code: code };
  if (metrics) { record.freeBytes = metrics.freeBytes; record.totalBytes = metrics.totalBytes; }
  (log || console.error)(JSON.stringify(record));
}

function requestFailure(scope, log, now) {
  const allowed = ['http', 'auth', 'projects', 'workspaces', 'ai', 'ai_chat'];
  const record = { at: new Date((now || Date.now)()).toISOString(), level: 'error',
    event: 'beta_request_failure', scope: allowed.includes(scope) ? scope : 'http' };
  (log || console.error)(JSON.stringify(record));
}

function createBetaStorageMonitor(options) {
  const io = options.fs || fs;
  const now = options.now || Date.now;
  const directory = options.dataDir;
  const minimum = options.minFreeBytes;
  let lastCode = '', lastLog = 0;
  function check() {
    let code = 'ready', metrics;
    try {
      const directoryStat = io.lstatSync(directory);
      if (!directoryStat.isDirectory() || directoryStat.isSymbolicLink()) code = 'invalid_directory';
      const marker = path.join(directory, '.codely-environment.json');
      const markerStat = io.lstatSync(marker);
      if (!markerStat.isFile() || markerStat.isSymbolicLink()) code = 'invalid_marker';
      const value = JSON.parse(io.readFileSync(marker, 'utf8'));
      if (!value || value.version !== 1 || value.environment !== 'synthetic' ||
          value.purpose !== 'codely-private-beta' || value.betaStoreVersion !== 2) code = 'invalid_marker';
      const space = io.statfsSync(directory);
      metrics = { freeBytes: Number(space.bavail) * Number(space.bsize), totalBytes: Number(space.blocks) * Number(space.bsize) };
      if (!Number.isSafeInteger(metrics.freeBytes) || !Number.isSafeInteger(metrics.totalBytes)) code = 'capacity_unavailable';
      else if (metrics.freeBytes < minimum) code = 'low_capacity';
      if (code === 'ready') options.probe();
    } catch (ignore) { code = 'storage_unavailable'; }
    if (code !== lastCode || now() - lastLog >= 60 * 60 * 1000) {
      event(code === 'ready' ? 'info' : 'error', code, options.log, now, metrics);
      lastCode = code; lastLog = now();
    }
    if (code !== 'ready') {
      const error = new Error('Private beta storage is unavailable.');
      error.code = 'BETA_STORAGE_UNAVAILABLE';
      throw error;
    }
    return metrics;
  }
  return { check: check };
}

module.exports = { createBetaStorageMonitor, event, requestFailure };
