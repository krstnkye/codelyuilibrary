/* Codely Project Core frontend state contract, version 1.
   This module owns no storage or transport. It only translates confirmed Project Core
   outcomes into honest UI states while callers retain their local drafts. */
(function (root, factory) {
  var value = factory();
  if (typeof module === 'object' && module.exports) module.exports = value;
  else root.CodelyPersistenceUI = value;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  var LABELS = {
    'local-only': 'Saved on this device',
    unsaved: 'Unsaved changes',
    saving: 'Saving account copy…',
    offline: 'Account save unavailable · draft safe on this device',
    conflict: 'Newer account revision found · draft preserved',
    'account-changed': 'Account changed · draft preserved',
    'session-expired': 'Sign in again · draft preserved',
    delayed: 'Account save delayed · retry manually',
    failed: 'Account save failed · draft preserved'
  };

  function copy(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }
  function fault(message) { var error = new Error(message); error.name = 'PersistenceUIError'; return error; }
  function positive(value) { return Number.isSafeInteger(value) && value >= 1; }
  function sameToken(state, token) {
    var active = state.active;
    return !!active && !!token && active.requestId === token.requestId && active.accountId === token.accountId && active.localRevision === token.localRevision;
  }
  function validLink(link) { return !!link && UUID.test(link.serverId || '') && positive(link.revision); }

  function createProjectState(options) {
    options = options || {};
    var link = options.link && validLink(options.link) ? options.link : null;
    var status = options.pending ? 'offline' : options.dirty ? 'unsaved' : link ? 'synced' : 'local-only';
    return {
      contractVersion: 1,
      accountId: options.accountId || null,
      projectId: link ? link.serverId : null,
      revision: link ? link.revision : null,
      localRevision: Number.isSafeInteger(options.localRevision) && options.localRevision >= 0 ? options.localRevision : 0,
      localSavedAt: options.localSavedAt || null,
      accountSavedAt: link ? link.syncedAt || null : null,
      status: status,
      draftPreserved: true,
      error: null,
      currentRevision: null,
      active: null
    };
  }

  function markDirty(state, localRevision) {
    var next = copy(state);
    next.localRevision = Number.isSafeInteger(localRevision) && localRevision >= 0 ? localRevision : next.localRevision + 1;
    next.status = 'unsaved'; next.active = null; next.error = null; next.draftPreserved = true;
    return next;
  }

  function markLocalSaved(state, at) {
    var next = copy(state);
    next.localSavedAt = at || new Date().toISOString();
    next.status = next.projectId ? 'unsaved' : 'local-only';
    next.active = null; next.error = null; next.draftPreserved = true;
    return next;
  }

  function beginSave(state, token) {
    if (!token || !token.requestId || !token.accountId || !Number.isSafeInteger(token.localRevision)) throw fault('A bounded account save context is required.');
    var next = copy(state);
    next.accountId = token.accountId;
    next.status = 'saving';
    next.active = copy(token);
    next.error = null;
    return next;
  }

  function confirmSave(state, token, link) {
    if (!sameToken(state, token)) return copy(state);
    if (!validLink(link)) throw fault('A confirmed account revision is required before showing a synchronized state.');
    var next = copy(state);
    next.projectId = link.serverId; next.revision = link.revision; next.accountSavedAt = link.syncedAt || null;
    next.status = 'synced'; next.active = null; next.error = null; next.currentRevision = null; next.draftPreserved = true;
    return next;
  }

  function failureStatus(error) {
    var code = error && error.code, status = error && error.status;
    if (code === 'account_changed') return 'account-changed';
    if (code === 'revision_conflict' || status === 409) return 'conflict';
    if (code === 'session_expired' || code === 'account_required' || status === 401) return 'session-expired';
    if (status === 429) return 'delayed';
    if (code === 'offline' || code === 'network_unconfirmed' || code === 'persistence_unavailable' || status === 0 || status === 503) return 'offline';
    return 'failed';
  }

  function failSave(state, token, error) {
    if (!sameToken(state, token)) return copy(state);
    var next = copy(state);
    next.status = failureStatus(error || {}); next.active = null; next.draftPreserved = true;
    next.error = { code: error && error.code || 'request_failed', status: error && error.status || 0, message: error && error.message || 'Account save failed.' };
    next.currentRevision = positive(error && error.currentRevision) ? error.currentRevision : null;
    return next;
  }

  function reportFailure(state, error) {
    var next = copy(state);
    next.status = failureStatus(error || {}); next.active = null; next.draftPreserved = true;
    next.error = { code: error && error.code || 'request_failed', status: error && error.status || 0, message: error && error.message || 'Account save failed.' };
    next.currentRevision = positive(error && error.currentRevision) ? error.currentRevision : null;
    return next;
  }

  function describe(state) {
    var label = state.status === 'synced' && positive(state.revision) ? 'Saved to account · revision ' + state.revision : LABELS[state.status] || 'Account state unavailable';
    return { state: state.status, label: label, tone: state.status === 'synced' || state.status === 'local-only' ? 'ok' : state.status === 'saving' ? 'info' : state.status === 'unsaved' || state.status === 'delayed' ? 'warn' : 'error' };
  }

  function createAccountCache() {
    var values = Object.create(null);
    function bucket(accountId) { if (!accountId) throw fault('An account ID is required for private cache data.'); return values[accountId] || (values[accountId] = Object.create(null)); }
    return {
      get: function (accountId, key) { var found = values[accountId] && values[accountId][key]; return found === undefined ? null : copy(found); },
      set: function (accountId, key, value) { bucket(accountId)[key] = copy(value); return copy(value); },
      clearAccount: function (accountId) { if (accountId) delete values[accountId]; },
      clearAll: function () { values = Object.create(null); }
    };
  }

  function createAssetState(file) { return { status: 'local-only', name: String(file && file.name || ''), accountId: null, assetId: null, active: null, error: null }; }
  function beginAssetUpload(asset, token) { if (!token || !token.requestId || !token.accountId) throw fault('A bounded asset upload context is required.'); var next = copy(asset); next.status = 'uploading'; next.accountId = token.accountId; next.active = copy(token); next.error = null; return next; }
  function confirmAssetUpload(asset, token, result) { if (!sameToken(asset, token)) return copy(asset); if (!result || !UUID.test(result.assetId || '')) throw fault('A confirmed owned asset ID is required before showing an uploaded asset.'); var next = copy(asset); next.status = 'available'; next.assetId = result.assetId; next.active = null; return next; }
  function failAssetUpload(asset, token, error) { if (!sameToken(asset, token)) return copy(asset); var next = copy(asset); next.status = failureStatus(error || {}); next.active = null; next.error = { code: error && error.code || 'upload_failed', message: error && error.message || 'Asset upload failed.' }; return next; }

  function accountStats(payload) {
    if (!payload || payload.contractVersion !== 1 || typeof payload.requestId !== 'string' || !payload.requestId || typeof payload.serverTime !== 'string' || !payload.serverTime || !payload.counts || typeof payload.counts !== 'object' || Array.isArray(payload.counts)) return { status: 'unavailable', counts: null, serverTime: null };
    var keys = Object.keys(payload.counts), valid = keys.every(function (key) { return Number.isSafeInteger(payload.counts[key]) && payload.counts[key] >= 0; });
    return valid ? { status: 'confirmed', counts: copy(payload.counts), serverTime: payload.serverTime } : { status: 'unavailable', counts: null, serverTime: null };
  }

  return {
    VERSION: 1,
    createProjectState: createProjectState,
    markDirty: markDirty,
    markLocalSaved: markLocalSaved,
    beginSave: beginSave,
    confirmSave: confirmSave,
    failSave: failSave,
    reportFailure: reportFailure,
    describe: describe,
    createAccountCache: createAccountCache,
    createAssetState: createAssetState,
    beginAssetUpload: beginAssetUpload,
    confirmAssetUpload: confirmAssetUpload,
    failAssetUpload: failAssetUpload,
    accountStats: accountStats
  };
});
