/* Codely — local workspace store
   Persists favorites, collections, projects (with version history), brand kits, AI history and usage
   on this device via an adapter (localStorage by default). All writes are validated.
   The adapter interface ({get(key), set(key, value)}) is where a cloud backend can plug in later. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyStore = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var KEY = 'codely-ws-v1';
  var FAV_KEY = 'codely-fav'; /* shared with the original app.js favourites */
  var LIMITS = { name: 80, desc: 400, code: 400000, versions: 30, history: 40, items: 200 };

  function localAdapter() {
    var blocked = {};
    return {
      get: function (k) {
        try {
          var raw = localStorage.getItem(k);
          if (raw === null) return null;
          var value = JSON.parse(raw);
          if (k === KEY && (!value || typeof value !== 'object' || Array.isArray(value))) throw new Error('Invalid workspace');
          return value;
        } catch (e) {
          blocked[k] = true;
          return null;
        }
      },
      blocked: function (k) { return !!blocked[k]; },
      set: function (k, v) {
        if (blocked[k]) return false;
        try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; }
      }
    };
  }
  function memoryAdapter(seed) {
    var d = seed || {};
    return { get: function (k) { return d[k] ? JSON.parse(JSON.stringify(d[k])) : null; }, set: function (k, v) { d[k] = JSON.parse(JSON.stringify(v)); return true; }, _data: d };
  }

  function ValidationError(msg) { var e = new Error(msg); e.name = 'ValidationError'; return e; }
  function cleanName(n, what) {
    n = String(n == null ? '' : n).replace(/\s+/g, ' ').trim();
    if (!n) throw ValidationError((what || 'Name') + ' cannot be empty.');
    if (n.length > LIMITS.name) throw ValidationError((what || 'Name') + ' must be ' + LIMITS.name + ' characters or fewer.');
    return n;
  }
  function cleanCode(c) {
    c = c || {};
    var out = { html: String(c.html || ''), css: String(c.css || ''), js: String(c.js || '') };
    if (out.html.length + out.css.length + out.js.length > LIMITS.code) throw ValidationError('Code is too large to save (limit ' + Math.round(LIMITS.code / 1000) + ' KB).');
    return out;
  }
  var HEX = /^#[0-9a-fA-F]{6}$/;

  function createStore(opts) {
    opts = opts || {};
    var adapter = opts.adapter || localAdapter();
    var now = opts.now || function () { return new Date().toISOString(); };
    var idn = 0;
    var uid = opts.uid || function (p) { idn++; return (p || 'id') + '_' + Date.now().toString(36) + idn.toString(36) + Math.random().toString(36).slice(2, 6); };
    var listeners = [];

    function blank() { return { v: 1, owner: 'local', collections: [], projects: [], brandKits: [], activeKit: null, aiHistory: [], usage: {}, settings: {} }; }
    var initial = adapter.get(KEY);
    var stored = JSON.stringify(initial);
    var ws = initial || blank();
    ['collections', 'projects', 'brandKits', 'aiHistory'].forEach(function (k) { if (!Array.isArray(ws[k])) ws[k] = []; });
    if (!ws.usage || typeof ws.usage !== 'object') ws.usage = {};
    if (!ws.settings || typeof ws.settings !== 'object') ws.settings = {};
    var favs = adapter.get(FAV_KEY);
    if (!Array.isArray(favs)) favs = [];
    favs = favs.filter(function (x, i) { return typeof x === 'string' && favs.indexOf(x) === i; });

    var committed = JSON.stringify(ws);
    var committedFavorites = favs.slice();
    function save(what) {
      try {
        if (JSON.stringify(adapter.get(KEY)) !== stored) {
          throw new Error('This workspace changed in another tab. Export unsaved edits before reloading.');
        }
        var next = JSON.stringify(ws);
        if (!adapter.set(KEY, ws)) throw new Error('Could not save: browser storage is full or blocked.');
        stored = committed = next;
      } catch (error) {
        ws = JSON.parse(committed);
        throw error;
      }
      if (what === 'usage') return;
      listeners.forEach(function (fn) { try { fn(what); } catch (e) {} });
    }
    function saveFavs() {
      if (!adapter.set(FAV_KEY, favs)) {
        favs = committedFavorites.slice();
        throw new Error('Could not save favorites: browser storage is full or blocked.');
      }
      committedFavorites = favs.slice();
      listeners.forEach(function (fn) { try { fn('favorites'); } catch (e) {} });
    }
    function find(arr, id, what) { for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i]; throw ValidationError((what || 'Item') + ' not found.'); }
    function own(x) { if (x.owner && x.owner !== ws.owner) throw ValidationError('You do not own this item.'); return x; }

    var api = {
      workspaceUnavailable: function () { return !!adapter.blocked && adapter.blocked(KEY); },
      LIMITS: LIMITS,
      subscribe: function (fn) { listeners.push(fn); return function () { listeners.splice(listeners.indexOf(fn), 1); }; },
      snapshot: function () { return JSON.parse(JSON.stringify({ ws: ws, favorites: favs })); },

      /* ---- favorites ---- */
      favorites: function () { return favs.slice(); },
      isFavorite: function (id) { return favs.indexOf(id) !== -1; },
      toggleFavorite: function (id) {
        if (!id) throw ValidationError('Missing component id.');
        var i = favs.indexOf(id);
        if (i === -1) favs.push(id); else favs.splice(i, 1);
        saveFavs();
        return i === -1;
      },
      reloadFavorites: function () { var f = adapter.get(FAV_KEY); if (Array.isArray(f)) favs = f.filter(function (x, i) { return f.indexOf(x) === i; }); committedFavorites = favs.slice(); },

      /* ---- collections ---- */
      collections: function () { return ws.collections.slice(); },
      collection: function (id) { return find(ws.collections, id, 'Collection'); },
      createCollection: function (name, desc) {
        var c = { id: uid('col'), owner: ws.owner, name: cleanName(name, 'Collection name'), description: String(desc || '').slice(0, LIMITS.desc), items: [], public: false, createdAt: now(), updatedAt: now() };
        ws.collections.unshift(c); save('collections'); return c;
      },
      renameCollection: function (id, name) { var c = own(find(ws.collections, id, 'Collection')); c.name = cleanName(name, 'Collection name'); c.updatedAt = now(); save('collections'); return c; },
      deleteCollection: function (id) { own(find(ws.collections, id, 'Collection')); ws.collections = ws.collections.filter(function (c) { return c.id !== id; }); save('collections'); },
      addToCollection: function (id, compId) {
        var c = own(find(ws.collections, id, 'Collection'));
        if (c.items.indexOf(compId) !== -1) return false; /* no duplicates */
        if (c.items.length >= LIMITS.items) throw ValidationError('A collection can hold up to ' + LIMITS.items + ' components.');
        c.items.push(compId); c.updatedAt = now(); save('collections'); return true;
      },
      removeFromCollection: function (id, compId) { var c = own(find(ws.collections, id, 'Collection')); c.items = c.items.filter(function (x) { return x !== compId; }); c.updatedAt = now(); save('collections'); },
      setCollectionPublic: function (id, pub) { var c = own(find(ws.collections, id, 'Collection')); c.public = !!pub; c.updatedAt = now(); save('collections'); return c; },

      /* ---- projects ---- */
      projects: function () { return ws.projects.slice().sort(function (a, b) { return b.updatedAt.localeCompare(a.updatedAt); }); },
      project: function (id) { return find(ws.projects, id, 'Project'); },
      createProject: function (name, desc) {
        var p = { id: uid('prj'), owner: ws.owner, name: cleanName(name, 'Project name'), description: String(desc || '').slice(0, LIMITS.desc), visibility: 'private', items: [], brandKit: null, createdAt: now(), updatedAt: now() };
        ws.projects.unshift(p); save('projects'); return p;
      },
      renameProject: function (id, name) { var p = own(find(ws.projects, id, 'Project')); p.name = cleanName(name, 'Project name'); p.updatedAt = now(); save('projects'); return p; },
      deleteProject: function (id) { own(find(ws.projects, id, 'Project')); ws.projects = ws.projects.filter(function (p) { return p.id !== id; }); save('projects'); },
      setProjectVisibility: function (id, vis) {
        if (vis !== 'private' && vis !== 'link') throw ValidationError('Visibility must be private or link.');
        var p = own(find(ws.projects, id, 'Project')); p.visibility = vis; p.updatedAt = now(); save('projects'); return p;
      },
      addItem: function (projectId, item) {
        var p = own(find(ws.projects, projectId, 'Project'));
        if (p.items.length >= LIMITS.items) throw ValidationError('A project can hold up to ' + LIMITS.items + ' items.');
        var code = cleanCode(item.code);
        var it = { id: uid('itm'), componentId: item.componentId || null, name: cleanName(item.name || 'Untitled component', 'Item name'),
          source: item.source || 'library', layout: item.layout === 'full' ? 'full' : 'center', code: code,
          versions: [{ id: uid('ver'), label: item.label || 'Initial version', at: now(), code: code }], createdAt: now(), updatedAt: now() };
        p.items.unshift(it); p.updatedAt = now(); save('projects'); return it;
      },
      item: function (projectId, itemId) { return find(find(ws.projects, projectId, 'Project').items, itemId, 'Item'); },
      renameItem: function (projectId, itemId, name) { var p = own(find(ws.projects, projectId, 'Project')); var it = find(p.items, itemId, 'Item'); it.name = cleanName(name, 'Item name'); it.updatedAt = p.updatedAt = now(); save('projects'); return it; },
      removeItem: function (projectId, itemId) { var p = own(find(ws.projects, projectId, 'Project')); find(p.items, itemId, 'Item'); p.items = p.items.filter(function (i) { return i.id !== itemId; }); p.updatedAt = now(); save('projects'); },
      duplicateItem: function (projectId, itemId) {
        var p = own(find(ws.projects, projectId, 'Project')), it = find(p.items, itemId, 'Item');
        var copy = JSON.parse(JSON.stringify(it));
        copy.id = uid('itm'); copy.name = (it.name + ' copy').slice(0, LIMITS.name); copy.createdAt = copy.updatedAt = now();
        copy.versions = [{ id: uid('ver'), label: 'Duplicated from ' + it.name, at: now(), code: copy.code }];
        p.items.splice(p.items.indexOf(it) + 1, 0, copy); p.updatedAt = now(); save('projects'); return copy;
      },
      /* Saves a new version; the previous code always stays in history. */
      saveVersion: function (projectId, itemId, code, label) {
        var p = own(find(ws.projects, projectId, 'Project')), it = find(p.items, itemId, 'Item');
        var c = cleanCode(code);
        it.code = c;
        it.versions.unshift({ id: uid('ver'), label: String(label || 'Saved version').slice(0, LIMITS.name), at: now(), code: c });
        if (it.versions.length > LIMITS.versions) it.versions.length = LIMITS.versions;
        it.updatedAt = p.updatedAt = now(); save('projects'); return it;
      },
      restoreVersion: function (projectId, itemId, versionId) {
        var it = find(find(ws.projects, projectId, 'Project').items, itemId, 'Item'), v = find(it.versions, versionId, 'Version');
        return api.saveVersion(projectId, itemId, v.code, 'Restored "' + v.label + '"');
      },
      moveItem: function (projectId, itemId, dir) {
        var p = own(find(ws.projects, projectId, 'Project')), i = p.items.map(function (x) { return x.id; }).indexOf(itemId), j = i + (dir < 0 ? -1 : 1);
        if (i < 0 || j < 0 || j >= p.items.length) return false;
        var t = p.items[i]; p.items[i] = p.items[j]; p.items[j] = t; p.updatedAt = now(); save('projects'); return true;
      },
      setProjectKit: function (projectId, kitId) { var p = own(find(ws.projects, projectId, 'Project')); if (kitId) find(ws.brandKits, kitId, 'Brand kit'); p.brandKit = kitId || null; p.updatedAt = now(); save('projects'); return p; },

      /* ---- brand kits ---- */
      brandKits: function () { return ws.brandKits.slice(); },
      brandKit: function (id) { return find(ws.brandKits, id, 'Brand kit'); },
      activeKit: function () { try { return ws.activeKit ? find(ws.brandKits, ws.activeKit) : null; } catch (e) { return null; } },
      setActiveKit: function (id) { if (id) find(ws.brandKits, id, 'Brand kit'); ws.activeKit = id || null; save('brandKits'); },
      saveBrandKit: function (kit) {
        var k = api.validateKit(kit);
        var existing = ws.brandKits.filter(function (x) { return x.id === k.id; })[0];
        if (existing) { own(existing); k.createdAt = existing.createdAt; k.updatedAt = now(); ws.brandKits[ws.brandKits.indexOf(existing)] = k; }
        else { k.id = uid('kit'); k.owner = ws.owner; k.createdAt = k.updatedAt = now(); ws.brandKits.unshift(k); }
        save('brandKits'); return k;
      },
      deleteBrandKit: function (id) { own(find(ws.brandKits, id, 'Brand kit')); ws.brandKits = ws.brandKits.filter(function (k) { return k.id !== id; }); if (ws.activeKit === id) ws.activeKit = null; ws.projects.forEach(function (p) { if (p.brandKit === id) p.brandKit = null; }); save('brandKits'); },
      validateKit: function (kit) {
        kit = kit || {};
        var colors = kit.colors || {}, out = { id: kit.id || null, owner: kit.owner || ws.owner, name: cleanName(kit.name, 'Brand name'), logo: '', colors: {}, fonts: {}, radius: 12, spacing: 'comfortable', shadow: 'soft', mode: 'dark' };
        var logo = String(kit.logo || '');
        if (logo && !/^data:image\/(png|jpeg|webp|svg\+xml|gif);base64,/.test(logo)) throw ValidationError('Logo must be an uploaded image.');
        if (logo.length > 300000) throw ValidationError('Logo image is too large (300 KB max).');
        out.logo = logo;
        ['primary', 'secondary', 'accent', 'background', 'surface', 'text', 'muted', 'lightBackground', 'lightText'].forEach(function (k) {
          var v = colors[k];
          if (v == null || v === '') return;
          if (!HEX.test(v)) throw ValidationError('Colour "' + k + '" must be a 6-digit hex value like #3B82F6.');
          out.colors[k] = v.toUpperCase();
        });
        if (!out.colors.primary) throw ValidationError('A primary colour is required.');
        var fonts = kit.fonts || {};
        ['heading', 'body', 'code'].forEach(function (k) { out.fonts[k] = String(fonts[k] || '').replace(/[^A-Za-z0-9 \-]/g, '').slice(0, 60); });
        var r = +kit.radius; out.radius = isFinite(r) ? Math.max(0, Math.min(40, Math.round(r))) : 12;
        out.spacing = ['compact', 'comfortable', 'spacious'].indexOf(kit.spacing) !== -1 ? kit.spacing : 'comfortable';
        out.shadow = ['none', 'soft', 'strong', 'glow'].indexOf(kit.shadow) !== -1 ? kit.shadow : 'soft';
        out.mode = kit.mode === 'light' ? 'light' : kit.mode === 'both' ? 'both' : 'dark';
        return out;
      },

      /* ---- AI history ---- */
      aiHistory: function () { return ws.aiHistory.slice(); },
      addAIHistory: function (entry) {
        ws.aiHistory.unshift({ id: uid('ai'), at: now(), mode: String(entry.mode || ''), prompt: String(entry.prompt || '').slice(0, 2000), provider: String(entry.provider || 'demo'), result: entry.result || null });
        if (ws.aiHistory.length > LIMITS.history) ws.aiHistory.length = LIMITS.history;
        save('aiHistory');
        return ws.aiHistory[0];
      },
      clearAIHistory: function () { ws.aiHistory = []; save('aiHistory'); },

      /* ---- usage (local popularity) and settings ---- */
      bump: function (id, kind) { if (!id) return; var u = ws.usage[id] || (ws.usage[id] = { open: 0, copy: 0 }); u[kind || 'open'] = (u[kind || 'open'] || 0) + 1; try { save('usage'); } catch (e) {} },
      popularity: function () { var o = {}; Object.keys(ws.usage).forEach(function (k) { var u = ws.usage[k]; o[k] = (u.open || 0) + 3 * (u.copy || 0); }); return o; },
      setting: function (k, v) { if (arguments.length > 1) { ws.settings[k] = v; save('settings'); } return ws.settings[k]; },

      /* ---- import / export ---- */
      exportWorkspace: function () { return JSON.stringify({ app: 'codely', version: 1, exportedAt: now(), favorites: favs, workspace: ws }, null, 2); },
      importWorkspace: function (json) {
        var d = typeof json === 'string' ? JSON.parse(json) : json;
        if (!d || d.app !== 'codely' || !d.workspace) throw ValidationError('This file is not a Codely workspace export.');
        var w = d.workspace;
        (w.projects || []).forEach(function (p) { if (!ws.projects.some(function (x) { return x.id === p.id; })) { cleanName(p.name); ws.projects.push(p); } });
        (w.collections || []).forEach(function (c) { if (!ws.collections.some(function (x) { return x.id === c.id; })) { cleanName(c.name); ws.collections.push(c); } });
        (w.brandKits || []).forEach(function (k) { if (!ws.brandKits.some(function (x) { return x.id === k.id; })) { var v = api.validateKit(k); v.id = k.id; v.createdAt = k.createdAt || now(); v.updatedAt = now(); ws.brandKits.push(v); } });
        (d.favorites || []).forEach(function (f) { if (favs.indexOf(f) === -1) favs.push(f); });
        save('import'); saveFavs();
        return true;
      }
    };
    return api;
  }

  return { createStore: createStore, memoryAdapter: memoryAdapter, localAdapter: localAdapter, KEY: KEY, FAV_KEY: FAV_KEY };
});
