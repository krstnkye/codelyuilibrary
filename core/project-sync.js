/* Codely — explicit account project sync transport, version 1.
   It owns no storage, timers, background writes or UI. A browser consumer calls it only after
   the user chooses to upload or save an account copy; local drafts remain caller-owned. */
(function (root, factory) {
  var isNode = typeof module === 'object' && module.exports;
  var m = factory(isNode ? require('./project.js') : root.CodelyProject);
  if (isNode) module.exports = m; else root.CodelyProjectSync = m;
})(typeof self !== 'undefined' ? self : this, function (Project) {
  'use strict';
  var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  function fault(message, status, code) { var e = new Error(message); e.name = 'ProjectSyncError'; e.status = status; e.code = code; return e; }
  function revision(value) { return typeof value === 'number' && isFinite(value) && Math.floor(value) === value && value >= 1 && value <= 9007199254740991; }
  function metadata(value) {
    if (!value || !UUID.test(value.serverId || '') || !revision(value.revision)) throw fault('Invalid account project link.', 400, 'invalid_sync_link');
    return { serverId: value.serverId, revision: value.revision, syncedAt: value.syncedAt || null };
  }
  function createClient(options) {
    options = options || {};
    var transport = options.fetch || (typeof fetch === 'function' && function (url, opts) { return fetch(url, opts); });
    var accountId = options.accountId, now = options.now || function () { return new Date().toISOString(); };
    if (typeof accountId !== 'string' || !accountId) throw fault('Select a signed-in account before syncing.', 401, 'account_required');
    if (typeof transport !== 'function') throw fault('Account sync is unavailable.', 0, 'offline');
    function request(route, method, body, csrf) {
      var headers = { Accept: 'application/json' }, opts = { method: method, credentials: 'same-origin', cache: 'no-store', redirect: 'error', headers: headers };
      if (method === 'POST') { headers['Content-Type'] = 'application/json'; headers['X-CSRF-Token'] = csrf; opts.body = JSON.stringify(body); }
      return Promise.resolve().then(function () { return transport(route, opts); }).catch(function () { throw fault('Cannot confirm the account request. Your local draft has not been changed.', 0, 'network_unconfirmed'); }).then(function (response) {
        return response.json().catch(function () { return null; }).then(function (value) {
          if (!response.ok) {
            var e = fault(value && value.error || 'Account request failed (' + response.status + ').', response.status, value && value.code || 'request_failed');
            if (value && revision(value.currentRevision)) e.currentRevision = value.currentRevision;
            if (value && typeof value.field === 'string') e.field = value.field;
            throw e;
          }
          if (!value || typeof value !== 'object' || Array.isArray(value)) throw fault('Unexpected account response.', 502, 'invalid_response');
          return value;
        });
      });
    }
    function session() {
      return request('/api/auth/session', 'GET').then(function (value) {
        if (!value.user || value.user.mustChangePassword) throw fault('Sign in before syncing.', 401, 'account_required');
        if (value.user.id !== accountId) throw fault('The signed-in account changed. Review the local project before syncing.', 409, 'account_changed');
        if (typeof value.csrfToken !== 'string' || !/^[A-Za-z0-9_-]{40,60}$/.test(value.csrfToken)) throw fault('The session token is unavailable.', 403, 'csrf');
        return value.csrfToken;
      });
    }
    function result(value, expectedId) {
      var record = value.project;
      if (!record || !UUID.test(record.id || '') || (expectedId && expectedId !== record.id) || !revision(record.revision) || !record.project) throw fault('Unexpected project response.', 502, 'invalid_response');
      return { project: Project.normalize(record.project), link: { serverId: record.id, revision: record.revision, syncedAt: now() }, archived: !!record.archived };
    }
    function confirmCurrent(value, remoteWriteConfirmed) {
      return session().then(function () { return value; }).catch(function (error) { if (remoteWriteConfirmed) error.remoteWriteConfirmed = true; throw error; });
    }
    function list() {
      return session().then(function () { return request('/api/projects', 'GET'); }).then(function (value) {
        if (!Array.isArray(value.projects)) throw fault('Unexpected account project list.', 502, 'invalid_response');
        var items = value.projects.filter(function (record) { return record && UUID.test(record.id || '') && revision(record.revision) && !record.archived; }).map(function (record) { return { serverId: record.id, revision: record.revision, name: String(record.name || 'Untitled').slice(0, Project.LIMITS.name), type: record.type }; });
        return confirmCurrent(items);
      });
    }
    function create(project) {
      return Promise.resolve().then(function () { return Project.normalize(project); }).then(function (normalized) {
        return session().then(function (csrf) { return request('/api/projects', 'POST', { project: normalized }, csrf); }).then(function (value) { return confirmCurrent(result(value), true); });
      });
    }
    function get(link) {
      return Promise.resolve().then(function () { return metadata(link); }).then(function (record) {
        return session().then(function () { return request('/api/projects/' + record.serverId, 'GET'); }).then(function (value) { return confirmCurrent(result(value, record.serverId)); });
      });
    }
    function save(link, project, label) {
      return Promise.resolve().then(function () { return { link: metadata(link), project: Project.normalize(project) }; }).then(function (input) {
        return session().then(function (csrf) { return request('/api/projects/' + input.link.serverId + '/save', 'POST', { baseRevision: input.link.revision, project: input.project, label: String(label || 'Creator account save').slice(0, 80) }, csrf); }).then(function (value) { return confirmCurrent(result(value, input.link.serverId), true); });
      });
    }
    function duplicateDraft(project, name) {
      return Promise.resolve().then(function () { var draft = Project.normalize(project); draft.name = name || draft.name.slice(0, Project.LIMITS.name - 5) + ' copy'; return create(draft); });
    }
    function agentPack(project) {
      var draft = Project.normalize(project);
      return session().then(function (csrf) {
        return request('/api/projects/agent-pack', 'POST', { project: draft }, csrf);
      }).then(function (pack) {
        if (!Array.isArray(pack.files) || !pack.files.length || typeof pack.zip !== 'string' || pack.zip.indexOf('UEsDB') !== 0) {
          throw fault('The server did not return a valid Agent Pack.', 502, 'invalid_response');
        }
        return confirmCurrent(pack);
      });
    }
    return { create: create, get: get, save: save, duplicateDraft: duplicateDraft, list: list, agentPack: agentPack };
  }
  return { VERSION: 1, createClient: createClient, metadata: metadata };
});
