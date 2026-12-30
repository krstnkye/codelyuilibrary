/* Codely platform — unified website and funnel creator.
   Consumes the canonical project contract and existing local workspace adapter. */
(function () {
  // Readable label colour for a kit thumbnail: charcoal on light surfaces, off-white on dark ones.
  function kitInk(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
    if (!m) return '#F5F5F0';
    var n = parseInt(m[1], 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) > 0.18 ? '#151719' : '#F5F5F0';
  }

  'use strict';
  var CX = window.CX, V = CX.views, U = CX.util, Project = window.CodelyProject, Sync = window.CodelyProjectSync, Persistence = window.CodelyPersistenceUI, Creator = window.CodelyCreator, Kits = window.CodelyCreativeKits, Compiler = window.CodelyProjectCompiler, Quality = window.CodelyQuality;
  var STORE_KEY = 'creativeProjects', RECOVERY_KEY = 'creativeRecoveries', states = {};

  function read() { var value = CX.store.setting(STORE_KEY); return Array.isArray(value) ? value : []; }
  CX.visibleCreatorProjects = function () {
    return read().filter(function (record) {
      if (!record || !record.id || !record.project) return false;
      var owner = record.syncOwnerId || record.localOwnerId;
      return !owner || !!CX.auth.user && CX.auth.user.id === owner;
    });
  };
  function write(records) { CX.store.setting(STORE_KEY, records); }
  function recoveries() { var value = CX.store.setting(RECOVERY_KEY); return value && typeof value === 'object' && !Array.isArray(value) ? value : {}; }
  function saveRecovery(state) {
    var value = recoveries();
    value[state.recordId] = { at: new Date().toISOString(), project: Project.normalize(state.draft) };
    try {
      CX.store.setting(RECOVERY_KEY, value);
      state.storageError = '';
      state.recovered = true;
    } catch (error) {
      state.recovered = false;
      state.storageError = 'Draft not saved on this device. Keep this tab open and export your work.';
      CX.notify(error.message, 'error');
    }
  }
  function clearRecovery(id) { var value = recoveries(); if (!value[id]) return; delete value[id]; CX.store.setting(RECOVERY_KEY, value); }
  function copy(value) { return Project.copy(value); }
  function uid(prefix) { return prefix + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function findRecord(id) { return read().filter(function (record) { return record.id === id; })[0] || null; }
  function currentBlock(state) {
    var p = state.draft.pages.filter(function (page) { return page.id === state.pageId; })[0] || state.draft.pages[0];
    var b = p.blocks.filter(function (block) { return block.id === state.blockId; })[0] || p.blocks.filter(function (block) { return block.content && block.content.title; })[0] || p.blocks[0];
    state.pageId = p.id; state.blockId = b.id; return { page: p, block: b };
  }
  function stateFor(record) {
    if (!states[record.id]) {
      var recovery = recoveries()[record.id], draft = record.project, recovered = false;
      if (recovery && recovery.project) { try { draft = Project.normalize(recovery.project); recovered = JSON.stringify(draft) !== JSON.stringify(record.project); } catch (ignore) { clearRecovery(record.id); } }
      var first = draft.pages[0], chosen = first.blocks.filter(function (b) { return b.content && b.content.title; })[0] || first.blocks[0];
      var accountStale = !!record.sync && record.syncLocalUpdatedAt !== record.updatedAt;
      states[record.id] = { recordId: record.id, draft: copy(draft), pageId: first.id, blockId: chosen.id, undo: [], dirty: recovered, recovered: recovered, originalDesign: copy(record.project.designSystem), mode: (draft.settings.creator || {}).mode || 'beginner', proposal: null, persistence: Persistence.createProjectState({ accountId: record.syncOwnerId || null, link: record.sync || null, dirty: recovered || accountStale, pending: !!record.syncPending, localSavedAt: record.updatedAt || null }) };
    }
    return states[record.id];
  }
  function saveNew(project) {
    var records = read(), now = new Date().toISOString(), record = { id: uid('creative'), project: Project.normalize(project), revisions: [], createdAt: now, updatedAt: now };
    if (CX.auth.user) record.localOwnerId = CX.auth.user.id;
    records.unshift(record); write(records); return record;
  }
  function saveRecord(record, state, label, accountCopy) {
    var records = read(), stored = records.filter(function (item) { return item.id === record.id; })[0];
    if (!stored) throw new Error('This local project is no longer available.');
    stored.revisions = Array.isArray(stored.revisions) ? stored.revisions : [];
    if (JSON.stringify(stored.project) !== JSON.stringify(state.draft)) stored.revisions.unshift({ at: stored.updatedAt, label: label || 'Saved revision', project: copy(stored.project) });
    if (stored.revisions.length > 30) stored.revisions.length = 30;
    stored.project = Project.normalize(state.draft);
    stored.updatedAt = new Date().toISOString();
    if (accountCopy) {
      stored.sync = Sync.metadata(accountCopy.link);
      stored.syncOwnerId = accountCopy.accountId;
      stored.syncLocalUpdatedAt = stored.updatedAt;
      delete stored.syncPending;
    }
    // Persist the project, account link and recovery removal together.
    delete recoveries()[record.id];
    write(records);
    state.dirty = false; state.recovered = false; state.storageError = '';
    if (!accountCopy) state.persistence = Persistence.markLocalSaved(state.persistence, stored.updatedAt);
    return stored;
  }
  function saveSyncLink(id, link, accountId) {
    var records = read(), stored = records.filter(function (item) { return item.id === id; })[0];
    if (!stored) throw new Error('This local project is no longer available.');
    stored.sync = Sync.metadata(link); if (accountId) stored.syncOwnerId = accountId; stored.syncLocalUpdatedAt = stored.updatedAt; delete stored.syncPending; write(records); return stored;
  }
  function setSyncPending(id, pending) {
    var records = read(), stored = records.filter(function (item) { return item.id === id; })[0];
    if (!stored) return null;
    if (pending) stored.syncPending = { at: new Date().toISOString(), operation: pending }; else delete stored.syncPending;
    write(records); return stored;
  }
  function requireReview(record, state, operation) {
    try { return setSyncPending(record.id, operation); }
    catch (error) {
      record.syncPending = { operation: operation };
      state.storageError = 'Account result needs review. Local storage is unavailable. Check account projects before retrying.';
      return record;
    }
  }
  function adoptAccountProject(record, state, result) {
    var records = read(), stored = records.filter(function (item) { return item.id === record.id; })[0], now = new Date().toISOString();
    if (!stored) throw new Error('This local project is no longer available.');
    var backup = Project.normalize(copy(state.draft));
    backup.name = (backup.name.slice(0, Math.max(1, Project.LIMITS.name - 13)) + ' local backup').slice(0, Project.LIMITS.name);
    records.push({ id: uid('creative'), project: backup, revisions: [], createdAt: now, updatedAt: now });
    stored.revisions = Array.isArray(stored.revisions) ? stored.revisions : [];
    stored.revisions.unshift({ at: stored.updatedAt, label: 'Before account reload', project: copy(stored.project) });
    if (stored.revisions.length > 30) stored.revisions.length = 30;
    stored.project = Project.normalize(result.project); stored.sync = Sync.metadata(result.link); if (result.accountId) stored.syncOwnerId = result.accountId; delete stored.syncPending; stored.updatedAt = now; stored.syncLocalUpdatedAt = stored.updatedAt;
    write(records); clearRecovery(record.id); delete states[record.id]; return stored;
  }
  function conflictDialog(client, record, state, root) {
    var body = U.el('div', { class: 'cr-conflict' });
    body.innerHTML = '<p class="cx-muted">The account copy changed in another browser. Codely has not overwritten either version.</p><ul><li><b>Reload account copy</b> keeps your complete local draft as a separate local backup.</li><li><b>Duplicate my local draft</b> creates a new private account project from your current work.</li></ul>';
    CX.dialog({ title: 'Newer account copy found', body: body, dismissable: false, actions: [
      { label: 'Keep editing locally' },
      { label: 'Reload account copy', fn: function () {
        client.get(record.sync).then(function (result) { result.accountId = client.accountId; record = adoptAccountProject(record, state, result); CX.notify('Account copy reloaded; local draft kept as a backup'); renderEditor(root, record); }).catch(function (error) { CX.notify(error.message || 'The account copy could not be reloaded.', 'error'); });
      } },
      { label: 'Duplicate my local draft', kind: 'pri', fn: function () {
        var name = (state.draft.name.slice(0, Math.max(1, Project.LIMITS.name - 5)) + ' copy').slice(0, Project.LIMITS.name);
        client.duplicateDraft(state.draft, name).then(function (result) { var duplicate = saveNew(result.project); duplicate = saveSyncLink(duplicate.id, result.link, client.accountId); CX.notify('Local draft duplicated as a new account project'); location.hash = '#creator/' + duplicate.id; }).catch(function (error) { CX.notify(error.message || 'The draft could not be duplicated.', 'error'); });
      } }
    ] });
  }
  function accountClient() {
    return fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } }).then(function (response) {
      return response.json().catch(function () { return null; }).then(function (value) {
        if (!response.ok || !value || !value.user || !value.user.id) { var error = new Error(value && value.error || 'Sign in before creating an account copy.'); error.status = response.status; error.code = value && value.code || (response.status === 401 ? 'session_expired' : 'request_failed'); throw error; }
        var client = Sync.createClient({ accountId: value.user.id }); client.accountId = value.user.id; return client;
      });
    });
  }
  function mutate(state, fn) { state.undo.push(copy(state.draft)); if (state.undo.length > 30) state.undo.shift(); fn(); state.draft = Project.normalize(state.draft); state.dirty = true; state.persistence = Persistence.markDirty(state.persistence, state.persistence.localRevision + 1); state.proposal = null; saveRecovery(state); }
  function saveToken(state, accountId) { return { requestId: uid('account-save'), accountId: accountId, localRevision: state.persistence.localRevision }; }
  function slug(value) { var out = String(value || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); return out || 'page'; }

  function renderCreate(root) {
    CX.setMeta('Create a website or funnel', 'Start with a complete Codely kit and reach an editable preview in one step.');
    var selected = null, filter = 'all';
    function draw() {
      var visible = Kits.all.filter(function (kit) { return filter === 'all' || kit.projectType === filter; });
      root.innerHTML = '<main class="cx-page cr-create"><div class="cr-create-head"><div><h1>What are you creating?</h1><p>Choose a complete kit, add the essentials, and edit a working preview immediately. No AI key required.</p><button class="btn sm" type="button" data-account-projects>' + CX.icon('cloud') + 'Open account project</button></div><div class="cr-type-filter" role="group" aria-label="Project type"><button class="btn sm' + (filter === 'all' ? ' pri' : '') + '" data-filter="all">All kits</button><button class="btn sm' + (filter === 'website' ? ' pri' : '') + '" data-filter="website">Websites</button><button class="btn sm' + (filter === 'funnel' ? ' pri' : '') + '" data-filter="funnel">Funnels</button></div></div>' +
        '<div class="cr-kits">' + visible.map(function (kit) { return '<article class="cr-kit' + (selected && selected.id === kit.id ? ' selected' : '') + '" data-creative-kit="' + U.esc(kit.id) + '"><div class="cr-kit-visual" style="--kit-accent:' + U.esc(kit.accent) + ';--kit-surface:' + U.esc(kit.surface) + ';--kit-ink:' + kitInk(kit.surface) + '"><span>' + U.esc(kit.preview) + '</span><i></i><b>' + U.esc(kit.pages.length) + ' connected pages</b></div><div class="cr-kit-copy"><div><small>' + U.esc(kit.category) + ' · ' + U.esc(kit.projectType) + '</small><h2>' + U.esc(kit.name) + '</h2><p>' + U.esc(kit.summary) + '</p></div><div class="cr-kit-foot"><span>' + U.esc(kit.artDirection) + '</span><button class="btn pri sm" type="button" data-choose-kit>Use this kit</button></div></div></article>'; }).join('') + '</div>' +
        (selected ? '<section class="cr-setup" aria-labelledby="cr-setup-title"><div><h2 id="cr-setup-title">Make ' + U.esc(selected.name) + ' yours</h2><p>Three useful details are enough. Everything stays editable in the workspace.</p><ul><li>Canonical project configuration</li><li>Local save and revision history</li><li>Real configuration and design exports</li></ul></div><form data-setup-form><label>Project name<input class="cx-input" id="cr-project-name" maxlength="80" value="' + U.esc(selected.name + ' project') + '" required></label><label>Business or creator name<input class="cx-input" id="cr-business" maxlength="80" value="Your studio" required></label><label>Primary objective<textarea class="cx-input" id="cr-objective" rows="3" maxlength="400">Help the right people understand the work and take a clear next step.</textarea></label><p class="cx-hint" data-create-error role="alert"></p><button class="btn pri" type="submit" data-create-project>Open editable preview</button></form></section>' : '') + '</main>';
      U.$$('[data-filter]', root).forEach(function (button) { button.onclick = function () { filter = button.getAttribute('data-filter'); selected = null; draw(); }; });
      U.$$('[data-choose-kit]', root).forEach(function (button) { button.onclick = function () { selected = Kits.byId(button.closest('[data-creative-kit]').getAttribute('data-creative-kit')); draw(); setTimeout(function () { var setup = U.$('.cr-setup', root); if (setup) setup.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' }); }, 10); }; });
      U.$('[data-account-projects]', root).onclick = function () {
        accountClient().then(function (client) { return client.list().then(function (items) {
          var body = U.el('div', { class: 'cr-history-list' });
          body.innerHTML = items.length ? items.map(function (item) { return '<div><div><strong>' + U.esc(item.name) + '</strong><small>' + U.esc(item.type || 'project') + ' · revision ' + item.revision + '</small></div><button class="btn sm" type="button" data-open-account="' + U.esc(item.serverId) + '">Open</button></div>'; }).join('') : '<div class="cx-empty"><h3>No account projects yet</h3><p>Create an account copy from a local Creator project first.</p></div>';
          var dialog = CX.dialog({ title: 'Account projects', body: body, footer: false });
          U.$$('[data-open-account]', body).forEach(function (button) { button.onclick = function () {
            var item = items.filter(function (candidate) { return candidate.serverId === button.getAttribute('data-open-account'); })[0];
            var existing = CX.visibleCreatorProjects().filter(function (record) { return record.sync && record.sync.serverId === item.serverId; })[0];
            if (existing) { dialog.close(); location.hash = '#creator/' + existing.id; return; }
            client.get(item).then(function (result) { var record = saveNew(result.project); record = saveSyncLink(record.id, result.link, client.accountId); dialog.close(); location.hash = '#creator/' + record.id; }).catch(function (error) { CX.notify(error.message || 'The account project could not be opened.', 'error'); });
          }; });
        }); }).catch(function (error) { CX.notify(error.message || 'Account projects are unavailable.', 'error'); });
      };
      var form = U.$('[data-setup-form]', root);
      if (form) form.onsubmit = function (event) { event.preventDefault(); try { var project = Creator.createFromKit(selected.id, { name: U.$('#cr-project-name', root).value, businessName: U.$('#cr-business', root).value, objective: U.$('#cr-objective', root).value }); var record = saveNew(project); CX.notify('Project created'); location.hash = '#creator/' + record.id; } catch (error) { U.$('[data-create-error]', root).textContent = error.message; } };
    }
    draw();
  }

  function editorShell(state, record, selected) {
    var project = state.draft, p = selected.page, b = selected.block, isFunnel = project.type === 'funnel', persistence = Persistence.describe(state.persistence);
    if (state.storageError) persistence = { tone: 'error', state: 'failed', label: state.storageError };
    var flow = isFunnel ? '<div class="cr-flow-wrap"><div class="cr-flow" data-funnel-map aria-label="Funnel flow">' + project.pages.map(function (page, index) { return '<button type="button" data-funnel-step data-open-page="' + U.esc(page.id) + '" class="' + (page.id === p.id ? 'on' : '') + '"><span>' + (index + 1) + '</span>' + U.esc(page.name) + '</button>' + (index < project.pages.length - 1 ? '<i aria-hidden="true">→</i>' : ''); }).join('') + '</div><p class="cr-form-status">' + CX.icon('warn') + '<span><b>Form integration not connected</b> Preview inputs never submit or claim success.</span></p></div>' : '';
    return '<main class="cr-editor" data-creative-editor><header class="cr-editor-top"><a href="#create" class="btn sm">All kits</a><div class="cr-project-title"><input data-project-name maxlength="80" aria-label="Project name" value="' + U.esc(project.name) + '"><span class="cr-persistence ' + U.esc(persistence.tone) + '" data-persistence-status data-state="' + U.esc(persistence.state) + '" role="status">' + U.esc(persistence.label) + '</span></div><div class="cr-top-actions"><div class="cx-seg" role="group" aria-label="Editing mode"><button type="button" data-mode="beginner" aria-pressed="' + (state.mode === 'beginner') + '">Beginner</button><button type="button" data-mode="professional" aria-pressed="' + (state.mode === 'professional') + '">Professional</button></div><button class="btn sm" data-undo' + (!state.undo.length ? ' disabled' : '') + '>' + CX.icon('undo') + 'Undo</button><button class="btn sm" data-history>' + CX.icon('history') + 'History</button><button class="btn sm" data-account-sync data-sync-state="' + (record.sync ? 'linked' : 'local') + '"' + (record.syncPending ? ' data-sync-pending disabled' : state.syncing ? ' disabled' : '') + '>' + CX.icon('upload') + (record.syncPending ? 'Account save needs review' : state.syncing ? 'Saving account copy…' : record.sync ? 'Save account copy' : 'Create account copy') + '</button><button class="btn sm" data-export>' + CX.icon('download') + 'Export</button><button class="btn pri sm" data-creator-save>' + CX.icon('save') + 'Save</button></div></header>' + (state.recovered ? '<div class="cr-recovery" data-recovery-banner role="status"><span>' + CX.icon('history') + '<b>Unsaved work recovered</b> from this browser.</span><button type="button" class="btn xs" data-discard-recovery>Discard recovered changes</button></div>' : '') + (record.syncPending ? '<div class="cr-recovery" data-sync-review role="status"><span>' + CX.icon('warn') + '<b>Account save was not confirmed.</b> Your local draft is safe. Review the account copy before retrying.</span><button type="button" class="btn xs" data-sync-clear>Allow retry</button></div>' : '') + flow +
      '<div class="cr-editor-grid"><aside class="cr-tree" aria-label="Project structure"><div class="cr-panel-head"><strong>Pages</strong><button class="cx-iconbtn" data-add-page aria-label="Add page">' + CX.icon('plus') + '</button></div><div class="cr-page-list">' + project.pages.map(function (page) { return '<button type="button" data-page="' + U.esc(page.id) + '" class="' + (page.id === p.id ? 'on' : '') + '"><span>' + U.esc(page.name) + '</span><small>' + U.esc(page.slug) + '</small></button>'; }).join('') + '</div><div class="cr-page-actions"><button class="btn xs" data-rename-page>Rename</button><button class="btn xs" data-delete-page' + (project.pages.length === 1 ? ' disabled' : '') + '>Delete</button></div><div class="cr-panel-head cr-sections-head"><strong>Sections</strong><span>' + p.blocks.length + '</span></div><div class="cr-section-list">' + p.blocks.map(function (block, index) { return '<button type="button" data-section="' + U.esc(block.id) + '" class="' + (block.id === b.id ? 'on' : '') + '"><span>' + (index + 1) + '</span><b>' + U.esc(block.kind.replace(/-/g, ' ')) + '</b></button>'; }).join('') + '</div><div class="cr-insert"><select class="cx-select" id="cr-insert-kind" aria-label="Section type">' + Object.keys(Creator.blockTypes).map(function (kind) { return '<option value="' + kind + '">' + U.esc(kind.replace(/-/g, ' ')) + '</option>'; }).join('') + '</select><button class="btn sm" data-insert>' + CX.icon('plus') + 'Insert</button></div></aside><section class="cr-canvas"><div class="cr-canvas-head"><div><strong>' + U.esc(p.name) + '</strong><span>Editing <b>' + U.esc(b.kind.replace(/-/g, ' ')) + '</b></span></div><span class="cr-runtime-note">Isolated live preview</span></div><div data-stage></div></section><aside class="cr-inspector" aria-label="Inspector">' + inspector(state, selected) + '</aside></div></main>';
  }

  function textField(key, value, label, multiline) { return '<label>' + label + (multiline ? '<textarea class="cx-input" rows="3" data-content="' + key + '">' + U.esc(value || '') + '</textarea>' : '<input class="cx-input" data-content="' + key + '" value="' + U.esc(value || '') + '">') + '</label>'; }
  function inspector(state, selected) {
    var project = state.draft, b = selected.block, c = b.content || {}, bg = b.customization.background || {}, motion = b.motion || {}, ds = project.designSystem || {}, colors = ds.colors || {};
    var comparison = state.originalDesign ? '<div class="cr-compare"><div><small>Original</small><span style="--a:' + U.esc((state.originalDesign.colors || {}).primary || '#B9F36B') + ';--b:' + U.esc((state.originalDesign.colors || {}).background || '#151719') + '"></span></div><i>→</i><div><small>Current</small><span style="--a:' + U.esc(colors.primary || '#B9F36B') + ';--b:' + U.esc(colors.background || '#151719') + '"></span></div><button class="btn xs" data-restore-design>Restore</button></div>' : '';
    return '<div class="cr-inspector-head"><div><small>Selected section</small><strong>' + U.esc(b.kind.replace(/-/g, ' ')) + '</strong></div><div class="cr-section-actions"><button class="cx-iconbtn" data-move="-1" aria-label="Move section up">' + CX.icon('up') + '</button><button class="cx-iconbtn" data-move="1" aria-label="Move section down">' + CX.icon('down') + '</button><button class="cx-iconbtn" data-duplicate aria-label="Duplicate section">' + CX.icon('dup') + '</button><button class="cx-iconbtn" data-remove aria-label="Remove section">' + CX.icon('trash') + '</button></div></div><details open><summary>Content</summary><div class="cr-controls">' + (Object.prototype.hasOwnProperty.call(c, 'eyebrow') ? textField('eyebrow', c.eyebrow, 'Label') : '') + (Object.prototype.hasOwnProperty.call(c, 'title') ? textField('title', c.title, 'Heading') : '') + (Object.prototype.hasOwnProperty.call(c, 'body') ? textField('body', c.body, 'Supporting text', true) : '') + (Object.prototype.hasOwnProperty.call(c, 'primaryAction') ? textField('primaryAction', c.primaryAction, 'Primary action') : '') + (!Object.prototype.hasOwnProperty.call(c, 'title') && !Object.prototype.hasOwnProperty.call(c, 'body') ? '<p class="cx-hint">Select a content section to edit its heading and supporting copy.</p>' : '') + '</div></details><details open><summary>Visual direction</summary><div class="cr-controls"><label>Design system<select class="cx-select" id="cr-direction">' + Object.keys(Creator.directions).map(function (id) { return '<option value="' + id + '"' + (ds.direction === id ? ' selected' : '') + '>' + U.esc(Creator.directions[id].name) + '</option>'; }).join('') + '</select></label>' + comparison + '<div class="cr-inline-tools"><span class="cx-hint">Gradient controls are available below.</span><a class="btn xs" href="#brand-kits">Design systems</a></div></div></details><details open><summary>Background & motion</summary><div class="cr-controls"><div class="cr-two"><label>Gradient from<input type="color" id="cr-gradient-from" value="' + U.esc(bg.from || colors.background || '#151719') + '"></label><label>Gradient to<input type="color" id="cr-gradient-to" value="' + U.esc(bg.to || colors.secondary || '#A78BFA') + '"></label></div><label>Gradient angle <output id="cr-angle-output">' + (+bg.angle || 135) + '°</output><input type="range" id="cr-gradient-angle" min="0" max="360" value="' + (+bg.angle || 135) + '"></label><label>Motion<select class="cx-select" id="cr-motion"><option value="none">None</option><option value="reveal"' + (motion.preset === 'reveal' ? ' selected' : '') + '>Reveal on scroll</option></select></label><p class="cx-hint">Reduced-motion visitors always receive a static version.</p></div></details>' + (state.mode === 'professional' ? '<details open><summary>Professional tokens</summary><div class="cr-controls"><div class="cr-two"><label>Primary<input type="color" id="cr-primary" value="' + U.esc(colors.primary || '#B9F36B') + '"></label><label>Corner radius<input type="number" class="cx-input" id="cr-radius" min="0" max="40" value="' + (+ds.radius || 0) + '"></label></div><p class="cx-hint">These values update the same project used by Beginner mode and all supported exports.</p></div></details>' : '') + helper(state, b);
  }
  function helper(state, block) {
    var proposal = state.proposal ? '<div class="cr-proposal"><small>Proposed deterministic change</small><strong>' + U.esc(state.proposal.label) + '</strong><p>' + U.esc(state.proposal.preview) + '</p><div><button class="btn pri xs" data-accept-proposal>Accept</button><button class="btn xs" data-reject-proposal>Reject</button></div></div>' : '';
    return '<details><summary>Targeted editing helper</summary><div class="cr-controls"><p class="cx-hint">Local deterministic controls — not hosted AI. Try “shorter heading” or “more direct action”.</p><label>Instruction<textarea class="cx-input" rows="2" data-edit-instruction></textarea></label><button class="btn sm" data-propose-change>Propose change</button><span class="cx-hint" data-helper-error></span>' + proposal + '</div></details>';
  }

  function renderEditor(root, record) {
    var state = stateFor(record), selected = currentBlock(state);
    CX.setMeta(state.draft.name + ' — Creator', 'Edit a canonical Codely website or funnel project.');
    root.innerHTML = editorShell(state, record, selected);
    var stage = CX.stage({ getCode: function () { return Creator.render(state.draft, state.pageId); }, layout: 'full', title: 'Preview of ' + state.draft.name, height: 620, device: state.device || 'fit' });
    stage.frame.removeAttribute('loading');
    U.$('[data-stage]', root).appendChild(stage); stage.refresh();
    function redraw() {
      if (root.isConnected && CX.parse(location.hash).path === 'creator/' + record.id) renderEditor(root, record);
    }
    function change(fn) { mutate(state, fn); redraw(); }

    U.$$('[data-page]', root).forEach(function (button) { button.onclick = function () { state.pageId = button.getAttribute('data-page'); var p = state.draft.pages.filter(function (x) { return x.id === state.pageId; })[0]; state.blockId = (p.blocks.filter(function (b) { return b.content && b.content.title; })[0] || p.blocks[0]).id; redraw(); }; });
    U.$$('[data-open-page]', root).forEach(function (button) { button.onclick = function () { state.pageId = button.getAttribute('data-open-page'); var p = state.draft.pages.filter(function (x) { return x.id === state.pageId; })[0]; state.blockId = (p.blocks.filter(function (b) { return b.content && b.content.title; })[0] || p.blocks[0]).id; redraw(); }; });
    U.$$('[data-section]', root).forEach(function (button) { button.onclick = function () { state.blockId = button.getAttribute('data-section'); redraw(); }; });
    U.$$('[data-content]', root).forEach(function (input) { input.onchange = function () { var key = input.getAttribute('data-content'), patch = {}; patch[key] = input.value; change(function () { state.draft = Creator.updateBlock(state.draft, state.pageId, state.blockId, { content: patch }); }); }; });
    U.$('[data-project-name]', root).onchange = function () { var value = this.value.trim(); if (!value) return CX.notify('Project name cannot be empty.', 'error'); change(function () { state.draft.name = value; }); };
    U.$$('[data-mode]', root).forEach(function (button) { button.onclick = function () { state.mode = button.getAttribute('data-mode'); change(function () { state.draft.settings.creator.mode = state.mode; }); }; });
    U.$('[data-undo]', root).onclick = function () { if (!state.undo.length) return; state.draft = state.undo.pop(); state.dirty = true; state.persistence = Persistence.markDirty(state.persistence, state.persistence.localRevision + 1); state.proposal = null; saveRecovery(state); currentBlock(state); redraw(); };
    var discard = U.$('[data-discard-recovery]', root); if (discard) discard.onclick = function () { clearRecovery(record.id); delete states[record.id]; CX.notify('Recovered changes discarded'); renderEditor(root, record); };
    var retry = U.$('[data-sync-clear]', root); if (retry) retry.onclick = function () { record = setSyncPending(record.id, null); CX.notify('Review complete. You can retry the account save when ready.', 'info'); redraw(); };
    if (record.sync && record.syncOwnerId) fetch('/api/auth/session', { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } }).then(function (response) { return response.ok ? response.json() : null; }).then(function (session) {
      if (!root.isConnected || !session || !session.user || session.user.id === record.syncOwnerId) return;
      var button = U.$('[data-account-sync]', root); if (!button) return;
      state.persistence = Persistence.reportFailure(state.persistence, { code: 'account_changed', status: 409, message: 'This account copy belongs to another account.' });
      var status = Persistence.describe(state.persistence), statusNode = U.$('[data-persistence-status]', root);
      if (statusNode) { statusNode.textContent = status.label; statusNode.className = 'cr-persistence ' + status.tone; statusNode.setAttribute('data-state', status.state); }
      button.disabled = true; button.setAttribute('data-sync-owner-mismatch', ''); button.textContent = 'Account copy belongs to another account';
    }).catch(function () {});
    U.$('[data-creator-save]', root).onclick = function () {
      try {
        record = saveRecord(record, state, 'Creative workspace save');
        CX.notify('Project saved locally'); CX.mascotEvent('celebrate');
      } catch (error) {
        state.storageError = 'Project not saved. Keep this tab open and export your work.';
        CX.notify(error.message, 'error');
      }
      redraw();
    };
    U.$('[data-account-sync]', root).onclick = function () {
      if (state.syncing || state.storageError || record.syncPending) return;
      if (!record.sync) {
        CX.confirm('Create account copy', 'Your local project stays on this device. Codely will create a separate private account copy only after you confirm.', 'Create account copy').then(function (ok) {
          if (!ok) return; state.syncing = true; redraw();
          accountClient().then(function (client) {
            if (record.localOwnerId && record.localOwnerId !== client.accountId) throw new Error('This draft belongs to another account.');
            var token = saveToken(state, client.accountId); state.syncToken = token; state.persistence = Persistence.beginSave(state.persistence, token); redraw();
            return client.create(state.draft).then(function (result) { return { client: client, result: result, token: token }; });
          }).then(function (value) {
            var confirmed = Persistence.confirmSave(state.persistence, value.token, value.result.link);
            state.syncing = false; state.syncToken = null;
            if (confirmed.status !== 'synced') { record = requireReview(record, state, 'create'); CX.notify('Check account projects before retrying. Your draft changed during the request.', 'info'); redraw(); return; }
            try { record = saveRecord(record, state, 'Account copy created', { link: value.result.link, accountId: value.client.accountId }); }
            catch (error) { error.remoteWriteConfirmed = true; throw error; }
            state.persistence = confirmed; CX.notify('Private account copy created'); redraw();
          }).catch(function (error) {
            state.persistence = state.syncToken ? Persistence.failSave(state.persistence, state.syncToken, error) : Persistence.reportFailure(state.persistence, error);
            if (error.remoteWriteConfirmed || (state.syncToken && error.code === 'network_unconfirmed')) record = requireReview(record, state, 'create');
            state.syncing = false; state.syncToken = null; CX.notify(error.message || 'Account copy was not confirmed. Review your account projects.', 'error'); redraw();
          });
        });
        return;
      }
      state.syncing = true; redraw();
      accountClient().then(function (client) {
        if (record.syncOwnerId !== client.accountId) throw new Error('This account copy belongs to another account.');
        var token = saveToken(state, client.accountId); state.syncToken = token; state.persistence = Persistence.beginSave(state.persistence, token); redraw();
        return client.save(record.sync, state.draft, 'Creator account save').then(function (result) {
          var confirmed = Persistence.confirmSave(state.persistence, token, result.link);
          state.syncing = false; state.syncToken = null;
          if (confirmed.status !== 'synced') { record = requireReview(record, state, 'save'); CX.notify('Check the account revision before retrying. Your draft changed during the request.', 'info'); redraw(); return; }
          try { record = saveRecord(record, state, 'Account copy saved', { link: result.link, accountId: client.accountId }); }
          catch (error) { error.remoteWriteConfirmed = true; throw error; }
          state.persistence = confirmed; CX.notify('Account copy saved'); redraw();
        }).catch(function (error) {
          state.persistence = Persistence.failSave(state.persistence, token, error); state.syncing = false; state.syncToken = null; redraw();
          if (error && error.code === 'revision_conflict') { conflictDialog(client, record, state, root); return; }
          if (error && (error.code === 'network_unconfirmed' || error.remoteWriteConfirmed)) record = requireReview(record, state, 'save');
          CX.notify(error.message || 'The account save was not confirmed. Your local project is unchanged.', 'error');
          redraw();
        });
      }).catch(function (error) { state.persistence = Persistence.reportFailure(state.persistence, error); state.syncing = false; state.syncToken = null; CX.notify(error.message || 'Account sync is unavailable. Your local project is unchanged.', 'error'); redraw(); });
    };
    U.$('[data-history]', root).onclick = function () { historyDialog(record, state, redraw); };
    U.$('[data-export]', root).onclick = function () { exportDialog(state.draft, function (keys) { change(function () { state.draft = Creator.approvePublicContent(state.draft, keys); }); }); };
    U.$('[data-insert]', root).onclick = function () { var kind = U.$('#cr-insert-kind', root).value; change(function () { state.draft = Creator.insertBlock(state.draft, state.pageId, kind); var p = state.draft.pages.filter(function (x) { return x.id === state.pageId; })[0]; state.blockId = p.blocks[p.blocks.length - 1].id; }); };
    U.$$('[data-move]', root).forEach(function (button) { button.onclick = function () { change(function () { state.draft = Creator.moveBlock(state.draft, state.pageId, state.blockId, +button.getAttribute('data-move')); }); }; });
    U.$('[data-duplicate]', root).onclick = function () { change(function () { state.draft = Creator.duplicateBlock(state.draft, state.pageId, state.blockId); var p = state.draft.pages.filter(function (x) { return x.id === state.pageId; })[0], i = p.blocks.findIndex(function (b) { return b.id === state.blockId; }); state.blockId = p.blocks[i + 1].id; }); };
    U.$('[data-remove]', root).onclick = function () { CX.confirm('Remove this section?', 'The section will be removed from the draft. You can still use Undo before leaving the editor.', 'Remove', true).then(function (ok) { if (ok) change(function () { state.draft = Creator.removeBlock(state.draft, state.pageId, state.blockId); state.blockId = state.draft.pages.filter(function (p) { return p.id === state.pageId; })[0].blocks[0].id; }); }); };
    U.$('#cr-direction', root).onchange = function () { var direction = this.value; change(function () { state.draft = Creator.applyDirection(state.draft, direction).project; }); };
    var restore = U.$('[data-restore-design]', root); if (restore) restore.onclick = function () { change(function () { state.draft = Creator.restoreDirection(state.draft, state.originalDesign); }); };
    function backgroundChange() { var from = U.$('#cr-gradient-from', root).value, to = U.$('#cr-gradient-to', root).value, angle = +U.$('#cr-gradient-angle', root).value; change(function () { state.draft = Creator.updateBlock(state.draft, state.pageId, state.blockId, { customization: { background: { type: 'gradient', from: from, to: to, angle: angle } } }); }); }
    U.$('#cr-gradient-from', root).onchange = backgroundChange; U.$('#cr-gradient-to', root).onchange = backgroundChange; U.$('#cr-gradient-angle', root).oninput = function () { U.$('#cr-angle-output', root).textContent = this.value + '°'; }; U.$('#cr-gradient-angle', root).onchange = backgroundChange;
    U.$('#cr-motion', root).onchange = function () { var preset = this.value; change(function () { state.draft = Creator.updateBlock(state.draft, state.pageId, state.blockId, { motion: { preset: preset, duration: preset === 'reveal' ? 540 : 0, easing: 'cubic-bezier(.2,.8,.2,1)' } }); }); };
    var primary = U.$('#cr-primary', root); if (primary) primary.onchange = function () { var value = this.value; change(function () { state.draft.designSystem.colors.primary = value; }); };
    var radius = U.$('#cr-radius', root); if (radius) radius.onchange = function () { var value = Math.max(0, Math.min(40, +this.value || 0)); change(function () { state.draft.designSystem.radius = value; }); };
    U.$('[data-add-page]', root).onclick = function () { CX.prompt('Add page', 'Page name', 'New page', 'Add').then(function (name) { if (!name) return; change(function () { var id = slug(name), n = 2; while (state.draft.pages.some(function (p) { return p.id === id; })) { id = slug(name) + '-' + n++; } state.draft.pages.push({ id: id, name: name, slug: '/' + id, settings: {}, blocks: [{ id: 'hero-1', resourceId: null, kind: 'hero', content: { title: name, body: 'Add the purpose of this page.', primaryAction: 'Continue' }, customization: {}, responsive: { hideOn: [] }, motion: { preset: 'none', duration: 300, delay: 0, easing: 'ease-out' }, dependencies: [] }] }); state.pageId = id; state.blockId = 'hero-1'; }); }); };
    U.$('[data-rename-page]', root).onclick = function () { CX.prompt('Rename page', 'Page name', selected.page.name, 'Rename').then(function (name) { if (name) change(function () { selected.page.name = name; }); }); };
    U.$('[data-delete-page]', root).onclick = function () { if (state.draft.pages.length === 1) return; CX.confirm('Delete ' + selected.page.name + '?', 'This page and its sections will be removed from the draft. Undo remains available until you leave.', 'Delete page', true).then(function (ok) { if (ok) change(function () { state.draft.pages = state.draft.pages.filter(function (p) { return p.id !== state.pageId; }); state.pageId = state.draft.pages[0].id; state.blockId = state.draft.pages[0].blocks[0].id; }); }); };
    U.$('[data-propose-change]', root).onclick = function () { var instruction = U.$('[data-edit-instruction]', root).value.trim().toLowerCase(), content = selected.block.content || {}; if (/short/.test(instruction) && content.title) state.proposal = { label: 'Shorten heading', key: 'title', value: content.title.split(/[:—.]/)[0].split(' ').slice(0, 8).join(' '), preview: content.title.split(/[:—.]/)[0].split(' ').slice(0, 8).join(' ') }; else if (/direct|action/.test(instruction)) state.proposal = { label: 'Use a direct action', key: 'primaryAction', value: 'Start the conversation', preview: 'Start the conversation' }; else { U.$('[data-helper-error]', root).textContent = 'This local helper supports “shorter heading” and “more direct action”.'; return; } redraw(); };
    var accept = U.$('[data-accept-proposal]', root); if (accept) accept.onclick = function () { var proposal = state.proposal, patch = {}; patch[proposal.key] = proposal.value; change(function () { state.draft = Creator.updateBlock(state.draft, state.pageId, state.blockId, { content: patch }); }); };
    var reject = U.$('[data-reject-proposal]', root); if (reject) reject.onclick = function () { state.proposal = null; redraw(); };
    U.$$('[data-dev]', stage).forEach(function (button) { button.addEventListener('click', function () { state.device = button.getAttribute('data-dev'); }); });
  }

  function exportDialog(project, onApprove) {
    var body = U.el('div', { class: 'cr-export-list' }), files = [], publicFiles = [], report, failure = null, publicFailure = null;
    var review = Creator.publicContentReview(project);
    try {
      var canonical = Creator.compilerProject(project), registry = Creator.registry(), compiled = Compiler.compile(canonical, registry);
      report = Quality.audit(canonical, registry, { compiled: compiled }); files = compiled.files.slice();
      Creator.exportFiles(project).forEach(function (file) { if (!files.some(function (candidate) { return candidate.path === file.path; })) files.push(file); });
      if (!review.pending.length) {
        try { publicFiles = Creator.publicExportFiles(project, Compiler.compile(Creator.publicCompilerProject(project), registry).files); }
        catch (error) { publicFailure = error; }
      }
    } catch (error) { failure = error; report = { ok: false, counts: { error: 1, warning: 0, info: 0, measured: 1, heuristic: 0 }, findings: [{ severity: 'error', certainty: 'measured', message: error.message }] }; files = Creator.exportFiles(project); }
    var risks = Creator.publicCopyRisks(project, files), findings = (report.findings || []).filter(function (item) { return item.severity !== 'info'; });
    var privateReady = !failure && report.ok, publicReady = privateReady && !review.pending.length && !publicFailure && !risks.length;
    if (review.pending.length) {
      report.counts.error++;
      findings.unshift({ severity: 'error', message: 'Public website download paused. Review ' + review.pending.length + ' new or changed copy field' + (review.pending.length === 1 ? '' : 's') + '. Older projects are never approved automatically.' });
    }
    if (risks.length || publicFailure) {
      report.counts.error++;
      findings.unshift({ severity: 'error', message: publicFailure ? publicFailure.message : 'A possible credential appears in ' + risks.join(', ') + '. Remove it from public copy before downloading. Your saved project is unchanged.' });
    }
    body.innerHTML = '<p class="cx-muted">Public website downloads contain only reviewed HTML, CSS, JavaScript and launch instructions. The separate private project download contains planning context and project.json; never publish it. Before copy review it contains source data only, without compiled HTML. Use a local HTTP server to preview the website.</p>' +
      (!publicReady ? '<p role="alert" data-export-privacy>Public download paused until copy review and safety checks pass.</p>' : '') +
      '<div><span>' + CX.icon(publicReady ? 'check' : 'warn') + '<b>Quality review</b></span><small>' + report.counts.error + ' errors · ' + report.counts.warning + ' warnings · ' + report.counts.measured + ' measured · ' + report.counts.heuristic + ' heuristic</small></div>' +
      findings.slice(0, 5).map(function (item) { return '<div class="' + (item.severity === 'error' ? 'unavailable' : '') + '"><span>' + CX.icon(item.severity === 'error' ? 'warn' : 'check') + '<b>' + U.esc(item.message) + '</b></span><small>' + U.esc(item.certainty || 'measured') + '</small></div>'; }).join('') +
      (review.pending.length ? '<p class="cx-muted">Select only copy you intend to publish. Private notes belong in the project objective or another private record. Edit anything that should stay private.</p>' + review.pending.map(function (field, index) { return '<label class="cr-public-review"><input type="checkbox" data-public-field="' + index + '"><span><b>' + U.esc(field.label) + '</b><small>' + U.esc(field.value.slice(0, 150)) + '</small></span></label>'; }).join('') : '') +
      files.map(function (file) { return '<div><span>' + CX.icon('check') + '<b>' + U.esc(file.path) + '</b></span><small>' + (privateReady ? 'Private archive' : 'Configuration only') + '</small></div>'; }).join('');
    var actions = [{ label: 'Cancel' }];
    if (review.pending.length && onApprove) actions.push({ label: 'Mark selected copy public', fn: function () {
      var keys = U.$$('[data-public-field]:checked', body).map(function (input) { return review.pending[+input.getAttribute('data-public-field')].key; });
      if (!keys.length) { CX.notify('Select the copy you reviewed first.', 'error'); return false; }
      onApprove(keys);
    } });
    if (privateReady) actions.push({ label: review.pending.length ? 'Download private project data' : 'Download private project archive', fn: function () { CX.downloadZip(slug(project.name) + '-codely-private-project.zip', Creator.privateExportFiles(project, files)); }, value: true });
    if (publicReady) actions.push({ label: 'Download public website', kind: 'pri', fn: function () { CX.downloadZip(slug(project.name) + '-public-website.zip', publicFiles); }, value: true });
    var dialog = CX.dialog({ title: 'Export ' + project.name, body: body, actions: actions });
    U.$$('.btn', dialog.foot).forEach(function (button) {
      if (button.textContent === 'Download private project archive' || button.textContent === 'Download private project data') button.setAttribute('data-export-all', '');
      if (button.textContent === 'Download public website') button.setAttribute('data-export-public', '');
    });
  }

  function historyDialog(record, state, redraw) {
    var revisions = Array.isArray(record.revisions) ? record.revisions : [], body = U.el('div', { class: 'cr-history-list' });
    body.innerHTML = revisions.length ? revisions.map(function (revision, index) { return '<div data-revision="' + index + '"><div><strong>' + U.esc(revision.label || 'Saved revision') + '</strong><small>' + U.esc(U.fmtDate(revision.at)) + '</small></div><button class="btn sm" data-restore-revision="' + index + '">Restore</button></div>'; }).join('') : '<div class="cx-empty"><h3>No earlier revisions yet</h3><p>Save after making a change to create a restorable checkpoint.</p></div>';
    var dialog = CX.dialog({ title: 'Project history', body: body, footer: false });
    U.$$('[data-restore-revision]', body).forEach(function (button) { button.onclick = function () { var revision = revisions[+button.getAttribute('data-restore-revision')]; if (!revision) return; state.undo.push(copy(state.draft)); state.draft = Project.normalize(copy(revision.project)); state.pageId = state.draft.pages[0].id; state.blockId = (state.draft.pages[0].blocks.filter(function (block) { return block.content && block.content.title; })[0] || state.draft.pages[0].blocks[0]).id; state.dirty = true; state.persistence = Persistence.markDirty(state.persistence, state.persistence.localRevision + 1); saveRecovery(state); dialog.close(); CX.notify('Revision restored to the draft'); redraw(); }; });
  }

  V.create = function (root) { renderCreate(root); };
  V.creator = function (root, route) {
    var record = findRecord(route.sub);
    if (!record) return V['404'](root);
    var owner = record.syncOwnerId || record.localOwnerId;
    if (!owner) return renderEditor(root, record);
    root.innerHTML = '<p role="status">Checking project access…</p>';
    CX.auth.ready().then(function (user) {
      if (!root.isConnected || CX.parse(location.hash).path !== route.path) return;
      if (!user || user.id !== owner) {
        root.innerHTML = '<main class="cx-page"><h1>Project unavailable</h1><p role="alert">Check your connection and sign in with the account that saved this project.</p><a href="#create">Open account projects</a></main>';
        return;
      }
      renderEditor(root, record);
    });
  };
})();
