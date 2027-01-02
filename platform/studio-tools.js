/* Codely Studio: shared services + hub (#create) + vault (#create/saved).
   Gradient Maker lives in platform/studio-gradient.js, Background Maker in platform/studio-background.js.
   Everything here runs without an AI API. Saved work stays in this browser (localStorage key codely-studio-v1).

   Adding a future tool (Palette, Shadow, Pattern ...): register it with CX.studio.registerTool({...}) once the
   tool really works, then add its route view. The hub only lists registered tools, so nothing appears until
   it is built (see docs/CODELY_STUDIO.md). */
(function () {
  'use strict';
  var CX = window.CX; if (!CX) return;
  var V = CX.views, U = CX.util, esc = U.esc, $ = U.$, $$ = U.$$, el = U.el, icon = CX.icon;
  var C = window.CodelyColor, G = window.CodelyGradient, B = window.CodelyBackground;
  var ST = CX.studio = {};

  /* ---------------- tool registry (only working tools are registered) ---------------- */
  var TOOLS = [];
  ST.registerTool = function (t) { if (!TOOLS.some(function (x) { return x.id === t.id; })) TOOLS.push(t); };
  ST.tools = function () { return TOOLS.slice(); };

  /* ---------------- local workspace (private, no account) ---------------- */
  var KEY = 'codely-studio-v1', MAX_DESIGNS = 200, MAX_RECENT = 24, MAX_COLORS = 24;
  function blank() { return { v: 1, designs: [], favs: { gradient: [], background: [] }, recents: { gradient: [], background: [] }, colors: { history: [], favs: [] }, drafts: {}, prefs: {} }; }
  function loadData() {
    var d; try { d = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { d = null; }
    var b = blank(); if (!d || typeof d !== 'object') return b;
    b.designs = Array.isArray(d.designs) ? d.designs.filter(function (x) { return x && x.id && (x.kind === 'gradient' || x.kind === 'background' || x.kind === 'motion' || x.kind === 'director' || x.kind === '2050' || x.kind === 'atlas'); }).slice(0, MAX_DESIGNS) : [];
    ['gradient', 'background', 'motion', 'director', '2050', 'atlas'].forEach(function (k) { b.favs[k] = (d.favs && Array.isArray(d.favs[k]) ? d.favs[k] : []).map(String).slice(0, 300); b.recents[k] = (d.recents && Array.isArray(d.recents[k]) ? d.recents[k] : []).map(String).slice(0, MAX_RECENT); });
    if (d.colors) { b.colors.history = (d.colors.history || []).filter(C.valid).slice(0, MAX_COLORS); b.colors.favs = (d.colors.favs || []).filter(C.valid).slice(0, MAX_COLORS); }
    b.drafts = d.drafts && typeof d.drafts === 'object' ? d.drafts : {};
    b.prefs = d.prefs && typeof d.prefs === 'object' ? d.prefs : {};
    return b;
  }
  var data = loadData();
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(data)); return true; }
    catch (e) { CX.notify('Browser storage is full. Delete a few saved designs or large image layers.', 'error'); return false; }
  }
  /* Re-read what is really stored. Used before changing saved designs, so a tab that has been open for a while
     cannot overwrite work saved in another tab, and after a failed write, so a design that was not stored is
     never listed as if it were. */
  function refresh() { try { localStorage.getItem(KEY); } catch (e) { return; } data = loadData(); }
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === null) refresh(); });
  ST.data = function () { return data; };
  ST.persist = persist;
  ST.pref = function (k, v) { if (arguments.length < 2) return data.prefs[k]; data.prefs[k] = v; persist(); };
  function uid(p) { return p + '-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  var MM = typeof CodelyMotion !== 'undefined' ? CodelyMotion : null;
  var KINDS = ['gradient', 'background', 'motion', 'director', '2050', 'atlas'];
  ST.normalizeConfig = function (kind, cfg) { return kind === 'atlas' ? window.CodelyGenome.cleanAtlas(cfg) : kind === 'gradient' ? G.normalize(cfg) : kind === 'motion' && MM ? MM.normalize(cfg) : kind === 'director' && MM ? MM.normalizeDirector(cfg) : B.normalize(cfg); };
  ST.saveDesign = function (kind, cfg, name, id) {
    /* loadData() drops kinds it does not know, so storing one would look saved and be gone after a reload */
    if (KINDS.indexOf(kind) === -1) { CX.notify('Not saved: “' + kind + '” is not a Studio design type.', 'error'); return null; }
    /* a copy: editing on after a save must not change the saved design */
    try { cfg = JSON.parse(JSON.stringify(ST.normalizeConfig(kind, cfg))); } catch (e) { CX.notify('Not saved: ' + e.message, 'error'); return null; }
    if (name) cfg.name = String(name).replace(/[<>]/g, '').slice(0, 60).trim() || cfg.name;
    refresh();
    var now = new Date().toISOString(), d = id && data.designs.filter(function (x) { return x.id === id; })[0];
    if (d) { d.config = cfg; d.name = cfg.name; d.updatedAt = now; data.designs.splice(data.designs.indexOf(d), 1); data.designs.unshift(d); }
    else { if (data.designs.length >= MAX_DESIGNS) { CX.notify('Your vault holds ' + MAX_DESIGNS + ' designs. Delete a few to save more.', 'error'); return null; } d = { id: uid(kind === 'gradient' ? 'g' : 'b'), kind: kind, name: cfg.name, config: cfg, createdAt: now, updatedAt: now }; data.designs.unshift(d); }
    if (persist()) return d;
    refresh(); return null;
  };
  /* Shared "Save" for tools without an inline name field. Keeping the name updates the design that is open
     (`id`); typing another name saves a separate copy, so an earlier design is never replaced by accident.
     Resolves to the stored design, or null when cancelled or not stored (saveDesign already said why). */
  ST.saveDialog = function (kind, cfg, id) {
    var current = id && ST.design(id) ? id : null;
    return CX.prompt('Save design', 'Name', cfg.name, 'Save', current ? 'Keep the name to update this design, or change it to save a copy.' : '').then(function (name) {
      if (!name) return null;
      var d = ST.saveDesign(kind, cfg, name, name === cfg.name ? current : null);
      if (d) { CX.notify('Saved to My designs', null, { label: 'Open vault', fn: function () { location.hash = '#create/saved?kind=' + kind; } }); ST.react('celebrate'); }
      return d;
    });
  };
  ST.designs = function (kind) { return data.designs.filter(function (d) { return !kind || d.kind === kind; }); };
  ST.design = function (id) { return data.designs.filter(function (d) { return d.id === id; })[0] || null; };
  ST.deleteDesign = function (id) { refresh(); data.designs = data.designs.filter(function (d) { return d.id !== id; }); persist(); };
  ST.renameDesign = function (id, name) { refresh(); var d = ST.design(id); if (!d) return; d.name = d.config.name = String(name).replace(/[<>]/g, '').slice(0, 60); d.updatedAt = new Date().toISOString(); persist(); };
  ST.toggleFav = function (kind, id) { var a = data.favs[kind], i = a.indexOf(id); if (i === -1) a.unshift(id); else a.splice(i, 1); persist(); return i === -1; };
  ST.isFav = function (kind, id) { return data.favs[kind].indexOf(id) !== -1; };
  ST.addRecent = function (kind, id) { if (!id) return; var a = data.recents[kind], i = a.indexOf(id); if (i !== -1) a.splice(i, 1); a.unshift(id); data.recents[kind] = a.slice(0, MAX_RECENT); persist(); };
  /* Drafts wait 600 ms, one slot per tool, and are written at once when the page is hidden or closed.
     A draft that could not be stored stays pending, so it is still there when the tool is reopened. */
  var pending = {}, draftTimer;
  function flushDrafts() {
    clearTimeout(draftTimer); var kinds = Object.keys(pending); if (!kinds.length) return;
    refresh(); kinds.forEach(function (k) { data.drafts[k] = pending[k]; });
    if (persist()) pending = {};
  }
  ST.saveDraft = function (kind, cfg) { pending[kind] = cfg; clearTimeout(draftTimer); draftTimer = setTimeout(flushDrafts, 600); };
  window.addEventListener('pagehide', flushDrafts);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushDrafts(); });
  ST.draft = function (kind) { var d = pending[kind] || data.drafts[kind]; if (!d) return null; try { return ST.normalizeConfig(kind, d); } catch (e) { return null; } };
  ST.rememberColor = function (c) { if (!C.valid(c)) return; c = C.hex(c); var h = data.colors.history, i = h.indexOf(c); if (i !== -1) h.splice(i, 1); h.unshift(c); data.colors.history = h.slice(0, MAX_COLORS); persist(); };
  ST.toggleColorFav = function (c) { c = C.hex(c); var f = data.colors.favs, i = f.indexOf(c); if (i === -1) f.unshift(c); else f.splice(i, 1); data.colors.favs = f.slice(0, MAX_COLORS); persist(); return i === -1; };

  /* ---------------- validated import (never executes anything) ---------------- */
  var MAX_IMPORT = 2 * 1024 * 1024;
  ST.parseImport = function (text) {
    if (typeof text !== 'string' || !text.trim()) throw new Error('The file is empty.');
    if (text.length > MAX_IMPORT) throw new Error('That file is larger than 2 MB, so it is not a Codely Studio config.');
    var o; try { o = JSON.parse(text); } catch (e) { throw new Error('This is not valid JSON. Export a config from Codely Studio and import that file.'); }
    if (!o || typeof o !== 'object' || Array.isArray(o)) throw new Error('Expected a JSON object.');
    if (o.codelyStudio && o.config) { o = { kind: o.kind, cfg: o.config }; }
    else o = { kind: Array.isArray(o.layers) ? 'background' : Array.isArray(o.stops) || o.mesh ? 'gradient' : Array.isArray(o.tracks) && o.scene ? 'motion' : o.profile ? 'director' : o.universe && o.cfg ? '2050' : o.tokens ? 'atlas' : null, cfg: o };
    if (o.kind !== 'gradient' && o.kind !== 'background' && o.kind !== 'motion' && o.kind !== 'director' && o.kind !== '2050' && o.kind !== 'atlas') throw new Error('This JSON is not a Codely Studio config.');
    if (o.kind === 'background' && !o.cfg.layers.length) throw new Error('This background config has no layers.');
    var cfg = ST.normalizeConfig(o.kind, o.cfg);
    if (o.kind === 'background' && cfg.layers.length < o.cfg.layers.length) CX.notify('Some layers were skipped: unknown layer types or over the limit of ' + B.LIMITS.layers + ' layers / ' + B.LIMITS.canvas + ' canvas layers.', 'error');
    return { kind: o.kind, cfg: cfg };
  };
  ST.wrapConfig = function (kind, cfg) { return JSON.stringify({ codelyStudio: 1, kind: kind, exportedAt: new Date().toISOString(), config: cfg }, null, 2); };
  ST.pickFile = function (accept, cb) {
    var inp = el('input', { type: 'file', accept: accept, style: 'display:none' }); document.body.appendChild(inp);
    inp.onchange = function () { var f = inp.files && inp.files[0]; inp.remove(); if (f) cb(f); };
    inp.click();
  };
  ST.importDialog = function (expectKind, onOK) {
    ST.pickFile('.json,application/json', function (f) {
      if (f.size > MAX_IMPORT) { CX.notify('That file is larger than 2 MB.', 'error'); return; }
      var fr = new FileReader();
      fr.onload = function () {
        try { var r = ST.parseImport(String(fr.result)); if (expectKind && r.kind !== expectKind) { CX.notify('This is a ' + r.kind + ' config. Opening it in the ' + (r.kind === 'gradient' ? 'Gradient' : 'Background') + ' Maker.'); ST.open(r.kind, r.cfg); return; } onOK(r.cfg); CX.notify('Config imported'); }
        catch (e) { CX.notify(e.message, 'error'); CX.mascotEvent('confused'); }
      };
      fr.readAsText(f);
    });
  };
  /* hand a config to a tool (used by remix, vault, cross-tool links) */
  ST.handoff = null;
  ST.open = function (kind, cfg, opts) { try { cfg = ST.normalizeConfig(kind, cfg); } catch (e) { CX.notify(e.message, 'error'); return; } ST.handoff = { kind: kind, cfg: cfg, opts: opts || {} }; location.hash = kind === 'gradient' ? '#create/gradient' : kind === 'motion' ? '#create/motion' : kind === 'director' ? '#create/director' : kind === '2050' ? '#create/2050' : kind === 'atlas' ? '#create/atlas' : '#create/background'; };
  ST.takeHandoff = function (kind) { var h = ST.handoff; if (h && h.kind === kind) { ST.handoff = null; return h; } return null; };

  /* ---------------- undo / redo ---------------- */
  ST.history = function (initial, limit) {
    var stack = [JSON.stringify(initial)], i = 0; limit = limit || 80;
    return {
      push: function (cfg) { var s = JSON.stringify(cfg); if (s === stack[i]) return false; stack = stack.slice(0, i + 1); stack.push(s); if (stack.length > limit) stack.shift(); i = stack.length - 1; return true; },
      undo: function () { if (i > 0) { i--; return JSON.parse(stack[i]); } return null; },
      redo: function () { if (i < stack.length - 1) { i++; return JSON.parse(stack[i]); } return null; },
      canUndo: function () { return i > 0; }, canRedo: function () { return i < stack.length - 1; },
      reset: function (cfg) { stack = [JSON.stringify(cfg)]; i = 0; }
    };
  };

  /* ---------------- lifecycle: stop engines + key handlers when the route changes ---------------- */
  var owned = [];
  ST.own = function (root, fn) { owned.push([root, fn]); };
  function sweep() { owned = owned.filter(function (o) { if (document.body.contains(o[0])) return true; try { o[1](); } catch (e) {} return false; }); }
  window.addEventListener('hashchange', function () { setTimeout(sweep, 0); });
  ST.keys = function (root, map) {
    function onKey(e) {
      if (!document.body.contains(root) || document.querySelector('.cx-scrim')) return;
      var t = e.target, typing = t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
      var k = (e.ctrlKey || e.metaKey ? 'mod+' : '') + (e.altKey ? 'alt+' : '') + (e.shiftKey ? 'shift+' : '') + e.key.toLowerCase();
      if (typing && k.indexOf('mod+') !== 0) return;
      if (map[k]) { e.preventDefault(); map[k](e); }
    }
    document.addEventListener('keydown', onKey);
    ST.own(root, function () { document.removeEventListener('keydown', onKey); });
  };

  /* ---------------- mascot reactions (subtle, rate-limited by the shell) ---------------- */
  ST.react = function (ev) { try { CX.mascotEvent(ev); } catch (e) {} };

  /* ---------------- reduced motion ---------------- */
  ST.reducedMotion = function () { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); };

  /* ---------------- colour picker (popover) ---------------- */
  var FORMATS = [['hex', 'HEX'], ['rgb', 'RGB'], ['hsl', 'HSL'], ['hsv', 'HSV'], ['oklch', 'OKLCH'], ['oklab', 'OKLAB']];
  function brandColors() {
    var out = [['Codely', ['#B9F36B', '#A78BFA', '#151719', '#F5F5F0', '#22272B']]];
    try { (CX.store && CX.store.brandKits() || []).slice(0, 6).forEach(function (k) { var c = k.colors || {}; var list = ['primary', 'secondary', 'accent', 'background', 'surface', 'text'].map(function (x) { return c[x]; }).filter(C.valid); if (list.length) out.push([k.name, list]); }); } catch (e) {}
    return out;
  }
  ST.brandColors = brandColors;
  /* value: any colour string; alpha: 0..1 or null to hide alpha; onChange(hex, alpha, final) */
  ST.colorPicker = function (anchor, value, alpha, onChange, opts) {
    opts = opts || {};
    $$('.cx-cpk').forEach(function (n) { n.remove(); });
    var cur = C.parse(value) || C.parse('#B9F36B'), a = alpha == null ? null : +alpha, fmt = ST.pref('colorFormat') || 'hex';
    var hsv = C.toHsv ? C.toHsv(cur) : null;
    var pop = el('div', { class: 'cx-cpk cxp', role: 'dialog', 'aria-label': opts.label || 'Colour picker' });
    document.body.appendChild(pop);
    function hexNow() { return C.hex(cur); }
    function fmtText() { return C.format(cur, fmt); }
    function render() {
      var h = hsvOf(cur);
      pop.innerHTML = '<div class="cx-cpk-sv" tabindex="0" role="slider" aria-label="Saturation and brightness" aria-valuetext="' + esc(hexNow()) + '" style="--h:' + Math.round(h.h) + '"><i style="left:' + (h.s * 100) + '%;top:' + ((1 - h.v) * 100) + '%"></i></div>' +
        '<label class="cx-cpk-row"><span class="cx-sr">Hue</span><input type="range" class="cx-cpk-hue" min="0" max="360" step="1" value="' + Math.round(h.h) + '" aria-label="Hue"></label>' +
        (a != null ? '<label class="cx-cpk-row"><span class="cx-sr">Opacity</span><input type="range" class="cx-cpk-alpha" min="0" max="100" step="1" value="' + Math.round(a * 100) + '" aria-label="Opacity" style="--c:' + hexNow() + '"><output>' + Math.round(a * 100) + '%</output></label>' : '') +
        '<div class="cx-cpk-row"><select class="cx-select cx-cpk-fmt" aria-label="Colour format">' + FORMATS.map(function (f) { return '<option value="' + f[0] + '"' + (f[0] === fmt ? ' selected' : '') + '>' + f[1] + '</option>'; }).join('') + '</select><input class="cx-input cx-cpk-txt" spellcheck="false" aria-label="Colour value" value="' + esc(fmtText()) + '">' +
        ('EyeDropper' in window ? '<button type="button" class="cx-iconbtn" data-eye aria-label="Pick a colour from the screen" data-tip="Eyedropper">' + icon('eye') + '</button>' : '') +
        '<button type="button" class="cx-iconbtn" data-fav aria-label="Save to favourite colours" data-tip="Favourite">' + icon('star') + '</button></div>' +
        swatchRow('Recent', data.colors.history) + swatchRow('Favourites', data.colors.favs) + brandColors().map(function (b) { return swatchRow(b[0], b[1]); }).join('') +
        '<div class="cx-cpk-foot"><span class="cx-cpk-prev" style="background:' + C.css(cur, a == null ? 1 : a) + '"></span><span class="cx-mono">' + esc(hexNow()) + '</span><span class="grow"></span><button type="button" class="btn xs pri" data-done>Done</button></div>';
      wire();
    }
    function swatchRow(label, list) { if (!list || !list.length) return ''; return '<div class="cx-cpk-sw"><span>' + esc(label) + '</span><div>' + list.slice(0, 12).map(function (c) { return '<button type="button" data-sw="' + esc(C.hex(c)) + '" style="background:' + esc(C.hex(c)) + '" aria-label="' + esc(label + ' ' + C.hex(c)) + '"></button>'; }).join('') + '</div></div>'; }
    function emit(final) { onChange(hexNow(), a, !!final); }
    function setFromHsv(h, s, v) { cur = C.parse(C.format(fromHsv(h, s, v), 'hex')); }
    function wire() {
      var sv = $('.cx-cpk-sv', pop), hue = $('.cx-cpk-hue', pop);
      function svAt(e) { var r = sv.getBoundingClientRect(), s = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), v = 1 - Math.min(1, Math.max(0, (e.clientY - r.top) / r.height)); setFromHsv(+hue.value, s, v); soft(); emit(false); }
      sv.onpointerdown = function (e) { sv.setPointerCapture(e.pointerId); svAt(e); sv.onpointermove = svAt; };
      sv.onpointerup = function () { sv.onpointermove = null; emit(true); render(); $('.cx-cpk-sv', pop).focus(); };
      sv.onkeydown = function (e) { var h = hsvOf(cur), st = e.shiftKey ? 0.1 : 0.02; if (e.key === 'ArrowLeft') h.s -= st; else if (e.key === 'ArrowRight') h.s += st; else if (e.key === 'ArrowUp') h.v += st; else if (e.key === 'ArrowDown') h.v -= st; else return; e.preventDefault(); setFromHsv(h.h, Math.min(1, Math.max(0, h.s)), Math.min(1, Math.max(0, h.v))); emit(true); render(); $('.cx-cpk-sv', pop).focus(); };
      hue.oninput = function () { var h = hsvOf(cur); setFromHsv(+hue.value, h.s, h.v); soft(); emit(false); };
      hue.onchange = function () { emit(true); };
      var al = $('.cx-cpk-alpha', pop); if (al) { al.oninput = function () { a = +al.value / 100; al.nextSibling.textContent = al.value + '%'; soft(); emit(false); }; al.onchange = function () { emit(true); }; }
      $('.cx-cpk-fmt', pop).onchange = function () { fmt = this.value; ST.pref('colorFormat', fmt); $('.cx-cpk-txt', pop).value = fmtText(); };
      var txt = $('.cx-cpk-txt', pop);
      txt.onchange = function () { var p = C.parse(txt.value); if (!p) { txt.setAttribute('aria-invalid', 'true'); return; } txt.removeAttribute('aria-invalid'); cur = p; if (a != null && p.a < 1) a = p.a; emit(true); render(); };
      $$('[data-sw]', pop).forEach(function (b) { b.onclick = function () { cur = C.parse(b.getAttribute('data-sw')); emit(true); render(); }; });
      var eye = $('[data-eye]', pop); if (eye) eye.onclick = function () { new window.EyeDropper().open().then(function (r) { cur = C.parse(r.sRGBHex); emit(true); render(); }).catch(function () {}); };
      $('[data-fav]', pop).onclick = function () { var on = ST.toggleColorFav(hexNow()); CX.notify(on ? 'Saved to favourite colours' : 'Removed from favourites'); render(); };
      $('[data-done]', pop).onclick = close;
    }
    function soft() {
      var h = hsvOf(cur), sv = $('.cx-cpk-sv', pop), dot = $('i', sv);
      sv.style.setProperty('--h', Math.round(h.h)); dot.style.left = h.s * 100 + '%'; dot.style.top = (1 - h.v) * 100 + '%';
      $('.cx-cpk-prev', pop).style.background = C.css(cur, a == null ? 1 : a); $('.cx-cpk-foot .cx-mono', pop).textContent = hexNow(); $('.cx-cpk-txt', pop).value = fmtText();
    }
    function place() {
      var r = anchor.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
      var x = Math.min(innerWidth - w - 8, Math.max(8, r.left)), y = r.bottom + 6; if (y + h > innerHeight - 8) y = Math.max(8, r.top - h - 6);
      pop.style.left = x + 'px'; pop.style.top = y + 'px';
    }
    function close() { if (!pop.parentNode) return; ST.rememberColor(hexNow()); pop.remove(); document.removeEventListener('pointerdown', outside, true); document.removeEventListener('keydown', esc1, true); try { anchor.focus(); } catch (e) {} if (opts.onClose) opts.onClose(); }
    function outside(e) { if (!pop.contains(e.target) && e.target !== anchor) close(); }
    function esc1(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } }
    render(); place();
    setTimeout(function () { document.addEventListener('pointerdown', outside, true); document.addEventListener('keydown', esc1, true); var f = $('.cx-cpk-txt', pop); if (f) f.focus(); }, 0);
    return { close: close };
  };
  function hsvOf(c) { var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0; if (d) { if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return { h: h, s: mx ? d / mx : 0, v: mx }; }
  function fromHsv(h, s, v) { var c = v * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = v - c, r = 0, g = 0, b = 0; if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; } else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; } return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255), a: 1 }; }
  /* a swatch button that opens the picker */
  ST.swatch = function (value, alpha, label, onChange) {
    var b = el('button', { type: 'button', class: 'cx-swbtn', 'aria-label': label + ': ' + C.hex(value) });
    function paint(v, a) { b.style.setProperty('--sw', C.css(v, a == null ? 1 : a)); b.setAttribute('aria-label', label + ': ' + C.hex(v)); b.title = C.hex(v); }
    paint(value, alpha);
    b.onclick = function () { ST.colorPicker(b, value, alpha, function (v, a, final) { value = v; alpha = a; paint(v, a); onChange(v, a, final); }, { label: label }); };
    b.set = function (v, a) { value = v; alpha = a; paint(v, a); };
    return b;
  };

  /* ---------------- image export (shared) ---------------- */
  var RES = [['720p', 1280, 720], ['1080p', 1920, 1080], ['1440p', 2560, 1440], ['4K', 3840, 2160], ['Square', 1080, 1080], ['Portrait 4:5', 1080, 1350], ['Story 9:16', 1080, 1920], ['Ultrawide 21:9', 2560, 1080]];
  var MAX_SIDE = 3840 * 2, MAX_PIXELS = 3840 * 2160 * 1.05;
  ST.RES = RES; ST.MAX_PIXELS = MAX_PIXELS;
  ST.imageSize = function (w, h) { w = Math.round(+w || 0); h = Math.round(+h || 0); if (w < 16 || h < 16) throw new Error('Width and height must be at least 16 px.'); if (w > MAX_SIDE || h > MAX_SIDE) throw new Error('Each side can be at most ' + MAX_SIDE + ' px.'); if (w * h > MAX_PIXELS) throw new Error('That is more than 4K worth of pixels (' + Math.round(MAX_PIXELS / 1e6 * 10) / 10 + ' MP). Pick a smaller size.'); return [w, h]; };
  ST.canvasBlob = function (cv, type, q) { return new Promise(function (res, rej) { if (!cv.toBlob) { rej(new Error('This browser cannot export images.')); return; } cv.toBlob(function (b) { if (!b) rej(new Error('The browser could not encode this image. Try PNG or a smaller size.')); else if (type !== 'image/png' && b.type === 'image/png') rej(new Error('This browser cannot encode ' + type.split('/')[1].toUpperCase() + '. Use PNG instead.')); else res(b); }, type, q); }); };
  /* renders an image section into `host`; raster(W,H,{transparent}) -> Promise<canvas> */
  ST.imagePanel = function (host, name, raster, opts) {
    opts = opts || {};
    var sel = ST.pref('exportRes') || '1080p';
    host.innerHTML = '<div class="cx-st-img"><div class="cx-chips" role="group" aria-label="Resolution">' + RES.map(function (r) { return '<button type="button" class="cx-chip" data-res="' + r[0] + '" aria-pressed="' + (r[0] === sel) + '">' + r[0] + ' <small>' + r[1] + '×' + r[2] + '</small></button>'; }).join('') + '<button type="button" class="cx-chip" data-res="custom" aria-pressed="' + (sel === 'custom') + '">Custom</button></div>' +
      '<div class="cx-row cx-st-imgrow"><label class="cx-field"><span class="cx-label">Width</span><input class="cx-input" type="number" min="16" max="7680" data-w></label><label class="cx-field"><span class="cx-label">Height</span><input class="cx-input" type="number" min="16" max="7680" data-h></label>' +
      '<label class="cx-field"><span class="cx-label">Format</span><select class="cx-select" data-fmt><option value="image/png">PNG</option><option value="image/jpeg">JPEG</option><option value="image/webp">WebP</option></select></label>' +
      '<label class="cx-check"><input type="checkbox" data-tr> Transparent background</label></div>' +
      '<p class="cx-hint" data-note>Images are drawn in your browser from the same layers as the preview. Animated designs export their first frame. Largest size: 4K (about 8.3 MP).</p>' +
      '<div class="cx-row"><button type="button" class="btn pri" data-go>' + icon('download') + 'Download image</button><span class="cx-hint" role="status" data-st></span></div></div>';
    var w = $('[data-w]', host), h = $('[data-h]', host), fmt = $('[data-fmt]', host), tr = $('[data-tr]', host), st = $('[data-st]', host);
    function setRes(k) { sel = k; ST.pref('exportRes', k); $$('[data-res]', host).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-res') === k)); }); var r = RES.filter(function (x) { return x[0] === k; })[0]; if (r) { w.value = r[1]; h.value = r[2]; } }
    $$('[data-res]', host).forEach(function (b) { b.onclick = function () { setRes(b.getAttribute('data-res')); if (sel === 'custom') w.focus(); }; });
    w.oninput = h.oninput = function () { sel = 'custom'; $$('[data-res]', host).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-res') === 'custom')); }); };
    function syncTr() { var jpg = fmt.value === 'image/jpeg'; tr.disabled = jpg; if (jpg) tr.checked = false; tr.parentNode.title = jpg ? 'JPEG has no transparency' : ''; }
    fmt.onchange = syncTr;
    if (opts.size) { w.value = opts.size[0]; h.value = opts.size[1]; sel = 'custom'; } else setRes(RES.some(function (r) { return r[0] === sel; }) ? sel : '1080p');
    if (opts.transparent) tr.checked = true;
    syncTr();
    $('[data-go]', host).onclick = function () {
      var size; try { size = ST.imageSize(w.value, h.value); } catch (e) { st.textContent = e.message; return; }
      var btn = this; btn.disabled = true; st.textContent = 'Rendering ' + size[0] + '×' + size[1] + '…'; ST.react('coding');
      Promise.resolve().then(function () { return raster(size[0], size[1], { transparent: tr.checked }); })
        .then(function (cv) { return ST.canvasBlob(cv, fmt.value, 0.92); })
        .then(function (blob) { CX.download(G.slug(name) + '-' + size[0] + 'x' + size[1] + '.' + fmt.value.split('/')[1].replace('jpeg', 'jpg'), blob); st.textContent = 'Done (' + Math.round(blob.size / 1024) + ' KB).'; })
        .catch(function (e) { st.textContent = e.message || 'Export failed.'; ST.react('confused'); })
        .then(function () { btn.disabled = false; });
    };
  };

  /* ---------------- Factory draft (never counted as an official component) ---------------- */
  ST.factoryDraft = function (kind, cfg, code) {
    var slug = G.slug(cfg.name);
    return {
      schemaVersion: 1, status: 'draft', id: 'studio-' + slug, name: cfg.name,
      description: (kind === 'gradient' ? 'Gradient' : 'Background') + ' made in Codely Studio. Review before registering: drafts are never counted as official components.',
      category: kind === 'gradient' ? 'backgrounds' : 'backgrounds', family: 'studio-' + kind, designStyles: [], tags: ['codely-studio', kind],
      complexity: code.js ? 'medium' : 'easy', frameworks: ['html', 'react'], dependencies: [], selector: '.' + (code.cls || 'cbg'),
      source: { html: code.html || '', css: code.css || '', javascript: code.js || '' }, preview: { layout: 'full' },
      customization: { studioConfig: cfg }, quality: { reviewed: false, accessibilityChecked: false, reducedMotion: true },
      provenance: { tool: 'codely-studio-' + kind, createdAt: new Date().toISOString(), generator: 'deterministic (no AI)' }
    };
  };

  /* ---------------- shared export dialog ---------------- */
  /* files: [{path, content}]; extra: [{label, icon, fn}]; raster: fn for images; note: html string */
  ST.exportDialog = function (o) {
    var body = el('div', { class: 'cx-st-export' });
    body.innerHTML = '<div class="cx-tabs" role="tablist" aria-label="Export type"><button type="button" class="cx-tab" role="tab" aria-selected="true" data-x="code">Code</button>' + (o.raster ? '<button type="button" class="cx-tab" role="tab" aria-selected="false" data-x="img">Image</button>' : '') + '<button type="button" class="cx-tab" role="tab" aria-selected="false" data-x="more">Files &amp; handoff</button></div><div data-p="code"></div><div data-p="img" hidden></div><div data-p="more" hidden></div>';
    var files = o.files.filter(function (f) { return f && f.content; });
    $('[data-p="code"]', body).appendChild(CX.codeViewer(files));
    if (o.note) $('[data-p="code"]', body).insertAdjacentHTML('afterbegin', '<div class="cx-st-method">' + o.note + '</div>');
    if (o.raster) ST.imagePanel($('[data-p="img"]', body), o.name, o.raster, o.imageOpts);
    var more = $('[data-p="more"]', body);
    more.innerHTML = '<div class="cx-st-acts">' + (o.extra || []).map(function (x, i) { return '<button type="button" class="cx-st-act" data-e="' + i + '">' + icon(x.icon || 'download') + '<span><b>' + esc(x.label) + '</b><small>' + esc(x.hint || '') + '</small></span></button>'; }).join('') + '</div>';
    $$('[data-e]', more).forEach(function (b) { b.onclick = function () { o.extra[+b.getAttribute('data-e')].fn(); }; });
    $$('[data-x]', body).forEach(function (t) { t.onclick = function () { $$('[data-x]', body).forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); }); $$('[data-p]', body).forEach(function (p) { p.hidden = p.getAttribute('data-p') !== t.getAttribute('data-x'); }); }; });
    var dialog = CX.dialog({ title: o.title || 'Export', size: 'wide', body: body, footer: false });
    ST.react('coding');
    return dialog;
  };

  /* ---------------- "Ask Codely AI" (real AI only when a provider is connected) ---------------- */
  ST.askAI = function (prompt) {
    var A = window.CodelyAgent;
    (A && A.status ? A.status() : Promise.resolve({ connected: false })).then(function (s) {
      if (!s.connected) CX.notify('Codely AI is not connected on this server, so the chat will answer with the offline helper. Studio tools work fully without AI.');
      if (window.CodelyChat) window.CodelyChat.ask(prompt); else CX.notify('The chat panel is not available on this page.', 'error');
    });
  };
  ST.aiBadge = function (node) { var A = window.CodelyAgent; if (!A || !A.status) { node.textContent = 'AI not connected'; return; } A.status().then(function (s) { node.textContent = s.connected ? 'AI connected' : 'AI not connected (offline helper)'; node.className = 'cx-badge ' + (s.connected ? 'pri' : 'soon'); }); };

  /* ---------------- offline "describe it" parser (keywords, not AI) ---------------- */
  var WORDS = {
    styles: { aurora: 'aurora', northern: 'aurora', blur: 'blurred', blurry: 'blurred', soft: 'blurred', grain: 'grainy', grainy: 'grainy', noise: 'grainy', noisy: 'grainy', glass: 'glass', frosted: 'glass', metal: 'metallic', metallic: 'metallic', chrome: 'metallic', silver: 'metallic', iridescent: 'iridescent', pearl: 'iridescent', holo: 'holographic', holographic: 'holographic', neon: 'neon', glow: 'neon', spotlight: 'spotlight', duotone: 'duotone', pastel: 'pastel', mono: 'monochromatic', monochrome: 'monochromatic', cinematic: 'cinematic', film: 'cinematic', movie: 'cinematic', organic: 'organic', natural: 'organic', mesh: 'mesh' },
    types: { linear: 'linear', radial: 'radial', circle: 'radial', conic: 'conic', cone: 'conic', sweep: 'conic', mesh: 'mesh' },
    moods: { dark: 'dark', night: 'dark', moody: 'dark', bright: 'vibrant', vibrant: 'vibrant', bold: 'vibrant', calm: 'soft', gentle: 'soft', pastel: 'pastel', contrast: 'high-contrast', brand: 'brand', codely: 'brand' },
    anims: { animated: 'auto', moving: 'auto', flowing: 'pan', flow: 'pan', rotating: 'rotate', spin: 'rotate', spinning: 'rotate', pulse: 'pulse', pulsing: 'pulse', breathing: 'pulse', cursor: 'cursor', mouse: 'cursor', interactive: 'cursor', scroll: 'scroll', shifting: 'hue', rainbow: 'hue' },
    bg: { particles: 'particles', particle: 'particles', stars: 'stars', starfield: 'stars', space: 'stars', galaxy: 'stars', rain: 'rain', matrix: 'matrix', code: 'matrix', grid: 'grid', dots: 'dots', dotted: 'dots', waves: 'waves', wave: 'waves', blob: 'blobs', blobs: 'blobs', fog: 'fog', clouds: 'clouds', cloud: 'clouds', synthwave: 'retro-grid', retro: 'retro-grid', outrun: 'retro-grid', scanlines: 'scanlines', crt: 'scanlines', circuit: 'circuit', network: 'particles', constellation: 'particles', ripple: 'ripples', ripples: 'ripples', topo: 'topo', topographic: 'topo', noise: 'grain', grain: 'grain', vignette: 'vignette', spotlight: 'cursor-spotlight', aurora: 'aurora', mesh: 'mesh', stripes: 'diagonal', checker: 'checker', blueprint: 'blueprint' }
  };
  var COLOR_WORDS = { lime: '#B9F36B', violet: '#A78BFA', purple: '#8B5CF6', blue: '#3B82F6', navy: '#1E3A8A', cyan: '#22D3EE', teal: '#14B8A6', green: '#22C55E', emerald: '#10B981', mint: '#6EE7B7', yellow: '#FACC15', gold: '#D4A84B', orange: '#F97316', peach: '#FDBA74', red: '#EF4444', pink: '#EC4899', rose: '#FB7185', magenta: '#D946EF', black: '#0B0B0F', white: '#F5F5F0', grey: '#9CA3AF', gray: '#9CA3AF', sunset: '#FB7185', ocean: '#0EA5E9', forest: '#15803D', sand: '#E7D3A7', coral: '#FF7F6B', lavender: '#C4B5FD', indigo: '#6366F1', brown: '#92400E', beige: '#E8DCC4', cream: '#F5EBDD' };
  ST.describe = function (text) {
    var words = String(text || '').toLowerCase().replace(/[^a-z\s#0-9]/g, ' ').split(/\s+/).filter(Boolean), out = { colors: [], style: null, type: null, mood: null, anim: null, bg: [], matched: [] };
    words.forEach(function (w) {
      if (/^#[0-9a-f]{3,8}$/.test(w) && C.valid(w)) { out.colors.push(C.hex(w)); out.matched.push(w); return; }
      if (COLOR_WORDS[w]) { out.colors.push(COLOR_WORDS[w]); out.matched.push(w); }
      if (WORDS.styles[w] && !out.style) { out.style = WORDS.styles[w]; out.matched.push(w); }
      if (WORDS.types[w] && !out.type) { out.type = WORDS.types[w]; out.matched.push(w); }
      if (WORDS.moods[w] && !out.mood) { out.mood = WORDS.moods[w]; out.matched.push(w); }
      if (WORDS.anims[w] && !out.anim) { out.anim = WORDS.anims[w]; out.matched.push(w); }
      if (WORDS.bg[w] && out.bg.indexOf(WORDS.bg[w]) === -1 && B.BY[WORDS.bg[w]]) { out.bg.push(WORDS.bg[w]); if (out.matched.indexOf(w) === -1) out.matched.push(w); }
    });
    out.matched = out.matched.filter(function (w, i, a) { return a.indexOf(w) === i; });
    return out;
  };
  ST.describeGradient = function (text, prev) {
    var d = ST.describe(text), seed = C.hashSeed ? C.hashSeed(text) : String(text).length, g;
    if (d.style) g = G.style(d.style, { seed: seed, base: d.colors[0] });
    else g = G.generate(d.mood || (d.colors.length > 1 ? 'random' : 'analogous'), { seed: seed, base: d.colors[0], type: d.type || undefined, brand: d.mood === 'brand' ? null : undefined });
    if (d.colors.length > 1 && g.type !== 'mesh') g.stops = d.colors.slice(0, 6).map(function (c, i, a) { return { c: c, a: 1, p: Math.round(i / (a.length - 1) * 100) }; });
    if (d.colors.length > 1 && g.type === 'mesh') g.mesh.points.forEach(function (p, i) { p.c = d.colors[i % d.colors.length]; });
    if (d.type && d.type !== g.type) g.type = d.type;
    if (d.anim) { var allowed = G.ANIM_FOR[g.type]; var k = d.anim === 'auto' ? allowed[1] : d.anim; if (allowed.indexOf(k) !== -1) g.anim = { kind: k, dur: 10, ease: 'ease-in-out', dir: 'alternate', amount: 50 }; }
    if (d.mood === 'dark' || d.mood === 'pastel') { var dl = d.mood === 'dark' ? { l: -0.22, c: 0.9 } : { l: 0.15, c: 0.5 }; g.stops.forEach(function (s) { s.c = C.hex(C.adjust(s.c, dl)); }); if (g.mesh) { g.mesh.points.forEach(function (p) { p.c = C.hex(C.adjust(p.c, dl)); }); if (d.mood === 'dark') g.mesh.base = C.hex(C.adjust(g.mesh.base, { l: -0.1 })); } }
    if (/\b(grain|grainy|noise|noisy|film)\b/.test(String(text).toLowerCase()) && !g.noise) g.noise = 26;
    g.name = text.slice(0, 40) || g.name;
    return { cfg: G.normalize(g), parsed: d };
  };

  /* ---------------- thumbnails (static, lazy; never dozens of live animations) ---------------- */
  var thumbIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) { thumbIO.unobserve(e.target); var f = e.target.__paint; e.target.__paint = null; if (f) f(); } }); }, { rootMargin: '200px' }) : null;
  ST.lazy = function (node, paint) { if (!thumbIO) { paint(); return; } node.__paint = paint; thumbIO.observe(node); };
  var thumbN = 0;
  /* a still, CSS-only render of a background config (canvas layers draw a single frame) */
  ST.bgThumb = function (node, cfg) {
    ST.lazy(node, function () {
      try {
        var m = B.mount(node, cfg, { root: 'cst' + (++thumbN), still: true });
        node.classList.add('cx-still');
        ST.own(node, m.destroy);
      } catch (e) { node.textContent = ''; }
    });
  };
  ST.gradThumbCSS = function (g) { var b = G.build(g, '.x'); return (b.base ? 'background-color:' + b.base + ';' : '') + 'background-image:' + b.images.join(',') + ';' + (/background-size/.test(b.decl) && b.cfg.anim.kind !== 'pan' && b.cfg.anim.kind !== 'drift' && b.cfg.anim.kind !== 'pulse' ? 'background-size:' + b.decl.match(/background-size: ([^;]+);/)[1] + ';background-position:' + b.decl.match(/background-position: ([^;]+);/)[1] + ';background-repeat:' + b.decl.match(/background-repeat: ([^;]+);/)[1] + ';' : '') + (b.cfg.type === 'mesh' && b.cfg.mesh.blur ? 'filter:blur(' + Math.min(12, b.cfg.mesh.blur / 3) + 'px);' : ''); };

  /* ---------------- overlays shared by both makers (content previews) ---------------- */
  ST.OVERLAYS = [
    ['none', 'No content'], ['hero', 'Hero section'], ['nav', 'Navigation bar'], ['heading', 'Large heading'], ['cards', 'Cards'], ['login', 'Login form'], ['portfolio', 'Portfolio'], ['cta', 'Call to action'], ['button', 'Button'], ['text', 'Gradient text'], ['border', 'Gradient border']
  ];
  ST.overlayHTML = function (k, text) {
    text = text || '#F5F5F0';
    var sub = C.css(text, 0.72);
    var card = 'background:rgba(20,22,26,.55);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:16px;';
    switch (k) {
      case 'hero': return '<div class="cx-ov cx-ov-hero" style="color:' + text + '"><span class="cx-ov-eye" style="color:' + sub + '">New · Codely Studio</span><h2 data-ct>Build something beautiful</h2><p style="color:' + sub + '">Your imagination. Your canvas. Your code.</p><div><span class="cx-ov-btn">Get started</span><span class="cx-ov-btn ghost" style="color:' + text + '">Learn more</span></div></div>';
      case 'nav': return '<div class="cx-ov cx-ov-nav" style="color:' + text + '"><b data-ct>codely</b><span style="color:' + sub + '">Product</span><span style="color:' + sub + '">Pricing</span><span style="color:' + sub + '">Docs</span><span class="grow"></span><span class="cx-ov-btn sm">Sign up</span></div>';
      case 'heading': return '<div class="cx-ov cx-ov-heading" style="color:' + text + '"><h2 data-ct>Design at the speed of thought.</h2></div>';
      case 'cards': return '<div class="cx-ov cx-ov-cards">' + ['Fast', 'Accessible', 'Yours'].map(function (t, i) { return '<div style="' + card + 'color:#F5F5F0"><b' + (i ? '' : ' data-ct') + '>' + t + '</b><p style="color:rgba(245,245,240,.7)">Ready-to-paste code you can actually ship.</p></div>'; }).join('') + '</div>';
      case 'login': return '<div class="cx-ov cx-ov-login"><div style="' + card + 'color:#F5F5F0"><b data-ct>Welcome back</b><span class="cx-ov-in">you@example.com</span><span class="cx-ov-in">••••••••</span><span class="cx-ov-btn">Sign in</span></div></div>';
      case 'portfolio': return '<div class="cx-ov cx-ov-port" style="color:' + text + '"><h2 data-ct>Alex Rivera</h2><p style="color:' + sub + '">Product designer & creative developer</p><div>' + [1, 2, 3].map(function () { return '<i style="' + card + '"></i>'; }).join('') + '</div></div>';
      case 'cta': return '<div class="cx-ov cx-ov-cta" style="color:' + text + '"><h2 data-ct>Ready to launch?</h2><span class="cx-ov-btn">Start free</span></div>';
      default: return '';
    }
  };

  /* ---------------- contrast checker (samples the rendered background) ---------------- */
  /* rasterFn(w,h) -> Promise<canvas>. Region: fractions [x0,y0,x1,y1] where the text sits. */
  ST.contrast = function (rasterFn, text, region) {
    region = region || [0.2, 0.3, 0.8, 0.7];
    return rasterFn(240, 150).then(function (cv) {
      var ctx = cv.getContext('2d'), W = cv.width, H = cv.height, x0 = Math.floor(region[0] * W), y0 = Math.floor(region[1] * H), w = Math.max(1, Math.floor((region[2] - region[0]) * W)), h = Math.max(1, Math.floor((region[3] - region[1]) * H));
      var px = ctx.getImageData(x0, y0, w, h).data, t = C.parse(text), worst = 99, sum = 0, n = 0, worstC = null;
      for (var i = 0; i < px.length; i += 16) { var c = { r: px[i], g: px[i + 1], b: px[i + 2], a: 1 }, r = C.contrast(t, c); sum += r; n++; if (r < worst) { worst = r; worstC = c; } }
      var avg = sum / Math.max(1, n);
      return { worst: Math.round(worst * 100) / 100, avg: Math.round(avg * 100) / 100, grade: C.grade(worst), worstColor: worstC ? C.hex(worstC) : null, suggestion: C.hex(C.bestText ? C.bestText(worstC || t) : '#FFFFFF') };
    });
  };
  ST.contrastHTML = function (r, animated) {
    if (!r) return '';
    var ok = r.worst >= 4.5, large = r.worst >= 3;
    return '<span class="cx-badge ' + (ok ? 'pri' : large ? 'warn' : 'err') + '">' + (ok ? 'AA' : large ? 'AA large only' : 'Fails AA') + '</span> <span class="cx-mono">' + r.worst + ':1</span> lowest, <span class="cx-mono">' + r.avg + ':1</span> average behind the text.' + (ok ? '' : ' Try text ' + r.suggestion + ', add a scrim, or reduce busy layers behind the text.') + (animated ? ' <em>This background moves, so contrast changes over time; this checks the first frame.</em>' : '');
  };

  /* ---------------- apply to real Codely components ---------------- */
  var ACCENT = /#b9f36b\b/i;
  ST.accentComponents = function () {
    var list = (CX.reg && CX.reg.list) || [];
    return list.filter(function (r) { var raw = r.raw || {}; return raw._hasCss === false ? false : ACCENT.test(r.code.css || raw.css || '') || raw._accent; });
  };
  /* swap the lime accent fills of a component for the gradient; colour uses become the gradient's first colour */
  ST.applyGradientToCode = function (code, g) {
    var b = G.build(g, '.x'), bg = (b.base ? b.base + ' ' : '') + b.images.join(', ').replace(/\n\s*/g, ' '), first = (g.type === 'mesh' ? g.mesh.points[0].c : G.sortedStops(g)[0].c);
    var css = String(code.css || '');
    css = css.replace(/background(-color)?\s*:\s*#b9f36b\s*(!important)?\s*;/gi, function (m0, isColor, imp) { return 'background: ' + bg + (imp ? ' !important' : '') + ';'; });
    css = css.replace(/#b9f36b\b/gi, first);
    css = css.replace(/rgba\(\s*185\s*,\s*243\s*,\s*107\s*,/g, function () { var p = C.parse(first); return 'rgba(' + p.r + ',' + p.g + ',' + p.b + ','; });
    return { html: code.html || '', css: css, js: code.js || '' };
  };
  ST.loadComponent = function (rec) {
    var A = CX.API;
    if (A && A.ensureRecipe && rec.raw && rec.raw._loaded === false) return A.ensureRecipe(rec.id).then(function (full) { return { html: full.h || '', css: full.css || '', js: full.js || '' }; });
    return Promise.resolve({ html: rec.code.html, css: rec.code.css, js: rec.code.js });
  };
  ST.pickComponent = function (onPick) {
    var list = ST.accentComponents();
    var body = el('div', { class: 'cx-st-pick' });
    body.innerHTML = '<p class="cx-muted" style="margin-top:0">These library components use the Codely lime accent. Their lime fills become your gradient and the result opens in the Playground. The original component is not changed.</p><div class="cx-search">' + icon('search') + '<input class="cx-input" type="search" placeholder="Search ' + list.length + ' components" aria-label="Search components"></div><div class="cx-st-picklist" role="list"></div>';
    var inp = $('input', body), box = $('.cx-st-picklist', body), dlg;
    function draw() { var q = inp.value.trim().toLowerCase(); var hits = list.filter(function (r) { return !q || (r.name + ' ' + r.groupName).toLowerCase().indexOf(q) !== -1; }).slice(0, 60); box.innerHTML = hits.map(function (r) { return '<button type="button" role="listitem" data-id="' + esc(r.id) + '"><b>' + esc(r.name) + '</b><small>' + esc(r.groupName) + '</small></button>'; }).join('') || '<p class="cx-muted">No matching components.</p>'; $$('[data-id]', box).forEach(function (b) { b.onclick = function () { var r = CX.reg.byId[b.getAttribute('data-id')]; dlg.close(); onPick(r); }; }); }
    inp.oninput = U.debounce(draw, 80);
    dlg = CX.dialog({ title: 'Apply to a Codely component', body: body, footer: false });
    draw();
  };

  /* ---------------- hub: #create ---------------- */
  ST.registerTool({ id: 'gradient', name: 'Gradient Maker', route: '#create/gradient', desc: 'Linear, radial, conic and mesh gradients with a draggable stop editor, advanced colour picker, motion, image-to-gradient and 200+ presets.', icon: 'palette' });
  ST.registerTool({ id: 'background', name: 'Background Maker', route: '#create/background', desc: 'Layer 80+ generators (patterns, particles, aurora, grids, retro, interactive) into backgrounds you can export as code or images.', icon: 'layers' });
  if (MM) {
    ST.registerTool({ id: 'motion', name: 'Motion Studio', route: '#create/motion', desc: MM.PRESETS.length + ' presets with a visual timeline, keyframe editor and live preview. Export CSS, JavaScript, or standalone HTML. Reduced motion built in.', icon: 'spark' });
    ST.registerTool({ id: 'director', name: 'Motion Director', route: '#create/director', desc: MM.PROFILES.length + ' motion profiles that export a full motion system: CSS tokens, runtime, page transitions and a Markdown guide.', icon: 'spark' });
  }

  V['create/studio'] = function (root) {
    CX.setMeta('Codely Studio', 'Codely Studio: design gradients, backgrounds and motion visually, then export clean code or images. Works in your browser, no account or AI needed.');
    var gp = window.CODELY_GRADIENT_PRESETS || [], bp = window.CODELY_BG_PRESETS || [];
    var saved = ST.designs();
    root.innerHTML = '<div class="cx-page cx-st-hub">' +
      '<section class="cx-st-hero"><div class="cx-st-herobg" aria-hidden="true"></div><div class="cx-st-herotxt"><span class="cx-eyebrow">Codely Studio</span><h1>Your imagination.<br>Your canvas. <span>Your code.</span></h1><p>Design gradients and backgrounds visually, then copy clean CSS, HTML, JS, React or Tailwind, or download images up to 4K. Everything runs in your browser and saves privately on this device.</p>' +
      '<div class="cx-row"><a class="btn pri" href="#create/gradient">' + icon('palette') + 'Open Gradient Maker</a><a class="btn" href="#create/background">' + icon('layers') + 'Open Background Maker</a>' + (saved.length ? '<a class="btn ghost" href="#create/saved">' + icon('folder') + 'My designs (' + saved.length + ')</a>' : '') + '</div></div><div class="cx-st-heromascot"></div></section>' +
      '<section class="cx-st-tools" aria-label="Tools">' + TOOLS.map(function (t) { return '<a class="cx-st-tool" href="' + t.route + '"><span class="cx-st-toolprev" data-tool="' + t.id + '" aria-hidden="true"></span><span class="cx-st-toolbody"><b>' + icon(t.icon) + esc(t.name) + '</b><span>' + esc(t.desc) + '</span><em>Open ' + esc(t.name) + ' ' + icon('chevron') + '</em></span></a>'; }).join('') + '</section>' +
      '<section class="cx-section"><div class="cx-head"><div><h2>Start from a gradient</h2><p>' + gp.length + ' curated presets. Click one to open it in the Gradient Maker.</p></div><a class="btn" href="#create/gradient?tab=presets">Browse all</a></div><div class="cx-st-strip" data-g></div></section>' +
      '<section class="cx-section"><div class="cx-head"><div><h2>Start from a background</h2><p>' + bp.length + ' layered presets in ' + (window.CODELY_BG_COLLECTIONS || []).length + ' collections, plus ' + B.GENS.length + ' single generators.</p></div><a class="btn" href="#create/background?tab=presets">Browse all</a></div><div class="cx-st-strip bg" data-b></div></section>' +
      '<section class="cx-section cx-st-facts"><div class="cx-card"><h3>' + icon('check') + 'Works without AI</h3><p class="cx-muted">Generators, randomizers, presets and exports are deterministic and run offline. The “Describe it” box is a keyword matcher, and Ask Codely AI only uses a model when one is connected.</p></div><div class="cx-card"><h3>' + icon('a11y') + 'Accessible by default</h3><p class="cx-muted">Exports respect reduced motion, canvases pause when hidden, nothing strobes, and a contrast checker samples the real background behind your text.</p></div><div class="cx-card"><h3>' + icon('folder') + 'Private workspace</h3><p class="cx-muted">Saved designs, favourites and colours stay in this browser. Export a config file to back them up or move them.</p></div></section></div>';
    $('.cx-st-heromascot', root).appendChild(CX.mascot('welcome', 150));
    var heroCfg = bp[0] ? B.presetToConfig(bp[0]) : null;
    if (heroCfg) { var hb = $('.cx-st-herobg', root); var m = B.mount(hb, heroCfg, { root: 'csthero', still: ST.reducedMotion() }); ST.own(root, m.destroy); }
    var gt = $('[data-tool="gradient"]', root); if (gt && gp[3]) gt.style.cssText = ST.gradThumbCSS(G.presetToConfig(gp[3]));
    var bt = $('[data-tool="background"]', root); if (bt && bp[1]) ST.bgThumb(bt, B.presetToConfig(bp[1]));
    var gs = $('[data-g]', root);
    gp.filter(function (p) { return p.f; }).concat(gp).filter(function (p, i, a) { return a.indexOf(p) === i; }).slice(0, 12).forEach(function (p) {
      var b = el('button', { type: 'button', class: 'cx-st-sw', 'aria-label': 'Open ' + p.n + ' gradient' }, '<i style="' + esc(ST.gradThumbCSS(G.presetToConfig(p))) + '"></i><span>' + esc(p.n) + '</span>');
      b.onclick = function () { ST.addRecent('gradient', p.id); ST.open('gradient', G.presetToConfig(p)); }; gs.appendChild(b);
    });
    var bs = $('[data-b]', root);
    bp.filter(function (p, i) { return i % 4 === 0; }).slice(0, 8).forEach(function (p) {
      var b = el('button', { type: 'button', class: 'cx-st-sw', 'aria-label': 'Open ' + p.n + ' background' }, '<i class="cx-st-bgth"></i><span>' + esc(p.n) + '</span>');
      b.onclick = function () { ST.addRecent('background', p.id); ST.open('background', B.presetToConfig(p)); }; bs.appendChild(b);
      ST.bgThumb($('i', b), B.presetToConfig(p));
    });
  };

  /* ---------------- vault: #create/saved ---------------- */
  function atlasThumbCSS(cfg) {
    try { var t = ST.normalizeConfig('atlas', cfg).tokens, c = [t.background, t.surface, t.primary, t.secondary, t.accent, t.text]; return 'background:linear-gradient(90deg,' + c.map(function (x, i) { return x + ' ' + i * 100 / c.length + '% ' + (i + 1) * 100 / c.length + '%'; }).join(',') + ')'; }
    catch (e) { return ''; }
  }
  V['create/saved'] = function (root, r) {
    CX.setMeta('My Studio designs', 'Gradients and backgrounds you saved in Codely Studio. Stored privately in this browser.');
    var filter = r.q.kind === 'gradient' || r.q.kind === 'background' || r.q.kind === 'motion' || r.q.kind === 'director' || r.q.kind === '2050' || r.q.kind === 'atlas' ? r.q.kind : '';
    root.innerHTML = '<div class="cx-page"><div class="cx-head"><div><span class="cx-eyebrow">Codely Studio · Vault</span><h1>My designs</h1><p>Saved privately in this browser. Generated designs are your own work: they are not added to the component library.</p></div><div class="cx-row"><button type="button" class="btn" data-imp>' + icon('upload') + 'Import config</button><button type="button" class="btn" data-backup>' + icon('download') + 'Back up all</button></div></div>' +
      '<div class="cx-seg" role="group" aria-label="Filter"><button type="button" data-f="" aria-pressed="' + !filter + '">All</button><button type="button" data-f="gradient" aria-pressed="' + (filter === 'gradient') + '">Gradients</button><button type="button" data-f="background" aria-pressed="' + (filter === 'background') + '">Backgrounds</button>' + (MM ? '<button type="button" data-f="motion" aria-pressed="' + (filter === 'motion') + '">Motion</button><button type="button" data-f="director" aria-pressed="' + (filter === 'director') + '">Director</button>' : '') + '<button type="button" data-f="2050" aria-pressed="' + (filter === '2050') + '">2050</button><button type="button" data-f="atlas" aria-pressed="' + (filter === 'atlas') + '">Atlas</button></div><div class="cx-st-vault" data-list></div></div>';
    function draw() {
      var list = ST.designs(filter), box = $('[data-list]', root);
      if (!list.length) { box.innerHTML = '<div class="cx-empty"><div class="cx-mascot-slot"></div><h2>Nothing saved yet</h2><p>Make something in the <a href="#create/gradient">Gradient Maker</a> or <a href="#create/background">Background Maker</a> and press Save.</p></div>'; $('.cx-mascot-slot', box).appendChild(CX.mascot('waiting', 90)); return; }
      box.innerHTML = '';
      list.forEach(function (d) {
        var c = el('article', { class: 'cx-st-vitem' });
        var kindLbl = d.kind === 'gradient' ? 'Gradient' : d.kind === 'motion' ? 'Motion' : d.kind === 'director' ? 'Director' : d.kind === '2050' ? '2050' : d.kind === 'atlas' ? 'Atlas' : 'Background';
        c.innerHTML = '<button type="button" class="cx-st-vprev" data-open aria-label="Open ' + esc(d.name) + '"><i></i></button><div class="cx-st-vbody"><b>' + esc(d.name) + '</b><small>' + kindLbl + ' · ' + esc(U.ago(d.updatedAt)) + '</small></div><button type="button" class="cx-iconbtn" data-more aria-label="More actions for ' + esc(d.name) + '" aria-haspopup="menu">' + icon('list') + '</button>';
        var th = $('i', c);
        if (d.kind === 'gradient') th.style.cssText = ST.gradThumbCSS(d.config); else if (d.kind === 'atlas') th.style.cssText = atlasThumbCSS(d.config); else ST.bgThumb(th, d.config);
        $('[data-open]', c).onclick = function () { ST.open(d.kind, d.config, { designId: d.id }); };
        $('[data-more]', c).onclick = function () {
          CX.menu(this, [
            { label: 'Open', icon: 'edit', fn: function () { ST.open(d.kind, d.config, { designId: d.id }); } },
            { label: 'Rename', icon: 'edit', fn: function () { CX.prompt('Rename design', 'Name', d.name, 'Rename').then(function (n) { if (n) { ST.renameDesign(d.id, n); draw(); } }); } },
            { label: 'Duplicate', icon: 'dup', fn: function () { ST.saveDesign(d.kind, d.config, d.name + ' copy'); draw(); } },
            d.kind === 'gradient' ? { label: 'Use as background', icon: 'layers', fn: function () { ST.open('background', { name: d.name, bg: '#0E0F11', layers: [B.layer('gradient', { gradient: d.config })] }); } } : { label: 'Extract gradient', icon: 'palette', fn: function () { var g = B.toGradient(d.config); if (g) ST.open('gradient', g); else CX.notify('This background has no gradient-like layer to extract.'); } },
            { label: 'Download config', icon: 'download', fn: function () { CX.download(G.slug(d.name) + '.codely-' + d.kind + '.json', ST.wrapConfig(d.kind, d.config), 'application/json'); } },
            '-',
            { label: 'Delete', icon: 'trash', fn: function () { CX.confirm('Delete “' + d.name + '”?', 'This removes it from this browser. It cannot be undone.', 'Delete', true).then(function (ok) { if (ok) { ST.deleteDesign(d.id); draw(); CX.notify('Deleted'); } }); } }
          ]);
        };
        box.appendChild(c);
      });
    }
    $$('[data-f]', root).forEach(function (b) { b.onclick = function () { filter = b.getAttribute('data-f'); $$('[data-f]', root).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); CX.setQuery('create/saved', { kind: filter }); draw(); }; });
    $('[data-imp]', root).onclick = function () { ST.pickFile('.json,application/json', function (f) { var fr = new FileReader(); fr.onload = function () { try { var t = String(fr.result), o = JSON.parse(t); if (o && o.codelyStudioBackup && Array.isArray(o.designs)) { var n = 0; o.designs.slice(0, 200).forEach(function (d) { try { var p = ST.parseImport(JSON.stringify({ codelyStudio: 1, kind: d.kind, config: d.config })); if (ST.saveDesign(p.kind, p.cfg, d.name)) n++; } catch (e) {} }); CX.notify(n + ' designs imported'); } else { var p = ST.parseImport(t); if (ST.saveDesign(p.kind, p.cfg)) CX.notify('Imported “' + p.cfg.name + '”'); } draw(); } catch (e) { CX.notify(e.message, 'error'); } }; fr.readAsText(f); }); };
    $('[data-backup]', root).onclick = function () { CX.download('codely-studio-backup.json', JSON.stringify({ codelyStudioBackup: 1, exportedAt: new Date().toISOString(), designs: ST.designs() }, null, 2), 'application/json'); };
    draw();
  };

  /* ---------------- Creative-to-Creator bridge ---------------- */
  var BRIDGE_KEY = 'codely-studio-creator-bridge';
  ST.creatorBridge = {
    prepare: function (patch) {
      var stored = {};
      try { stored = JSON.parse(localStorage.getItem(BRIDGE_KEY) || '{}'); } catch (e) {}
      Object.keys(patch).forEach(function (k) { stored[k] = patch[k]; });
      stored.ts = Date.now();
      try { localStorage.setItem(BRIDGE_KEY, JSON.stringify(stored)); } catch (e) {}
    },
    consume: function () {
      var d = null;
      try { d = JSON.parse(localStorage.getItem(BRIDGE_KEY) || 'null'); localStorage.removeItem(BRIDGE_KEY); } catch (e) {}
      return d;
    },
    sendMotion: function (dirCfg) {
      var M = window.CodelyMotion; if (!M) return;
      var t = M.directorTokens(M.normalizeDirector(dirCfg));
      ST.creatorBridge.prepare({ motion: { profile: dirCfg.profile, reveal: dirCfg.reveal, tokens: t } });
    },
    sendGradient: function (cfg) {
      var stops = cfg && cfg.stops; if (!stops || !stops.length) return;
      var from = stops[0].color || '#151719', to = stops[stops.length - 1].color || '#A78BFA';
      ST.creatorBridge.prepare({ gradient: { from: from, to: to, angle: cfg.angle || 135 } });
    },
    sendColors: function (tokens) {
      if (!tokens) return;
      var colors = {};
      if (tokens.primary) colors.primary = tokens.primary;
      if (tokens.background) colors.background = tokens.background;
      if (tokens.surface) colors.surface = tokens.surface;
      if (tokens.text) colors.text = tokens.text;
      if (tokens.secondary) colors.secondary = tokens.secondary;
      ST.creatorBridge.prepare({ colors: colors });
    },
    applyTo: function (project) {
      var d = ST.creatorBridge.consume();
      if (!d) return project;
      var Creator = window.CodelyCreator; if (!Creator) return project;
      var ds = project.designSystem || {};
      if (d.colors) {
        ds.colors = ds.colors || {};
        Object.keys(d.colors).forEach(function (k) { ds.colors[k] = d.colors[k]; });
      }
      if (d.gradient && project.pages) {
        project.pages.forEach(function (page) {
          (page.blocks || []).forEach(function (block) {
            if (block.kind === 'hero') {
              block.customization = block.customization || {};
              block.customization.background = { type: 'gradient', from: d.gradient.from, to: d.gradient.to, angle: d.gradient.angle };
            }
          });
        });
      }
      if (d.motion && d.motion.tokens) {
        var t = d.motion.tokens;
        var dur = typeof t.duration === 'object' && t.duration ? (t.duration.primary || 540) : (t.duration || 540);
        if (dur) ds.motionDuration = dur;
        if (t.easing) ds.motionEasing = t.easing;
        if (d.motion.reveal) {
          project.pages.forEach(function (page) {
            (page.blocks || []).forEach(function (block) {
              if (block.motion && block.kind !== 'navigation' && block.kind !== 'footer') {
                block.motion.preset = 'reveal';
                block.motion.duration = dur;
                block.motion.easing = t.easing || 'cubic-bezier(.2,.8,.2,1)';
              }
            });
          });
        }
      }
      project.designSystem = ds;
      return project;
    }
  };

  /* ---------------- shared drawer behaviour for studio panels ---------------- */
  ST.panelToggle = function (root, app) {
    var focusBefore = null;
    function activeClass() { return app.classList.contains('show-left') ? 'show-left' : app.classList.contains('show-right') ? 'show-right' : ''; }
    function closeDrawer() {
      var was = activeClass(); if (!was) return;
      app.classList.remove('show-left', 'show-right');
      $$('[data-left],[data-right]', root).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
      if (focusBefore && focusBefore.isConnected) { try { focusBefore.focus(); } catch (e) {} }
      focusBefore = null;
      var bd = $('[data-drawer-backdrop]', root); if (bd) bd.remove();
    }
    function openDrawer(cls, btn) {
      var already = activeClass();
      if (already === cls) { closeDrawer(); return; }
      if (already) closeDrawer();
      focusBefore = btn;
      app.classList.add(cls);
      btn.setAttribute('aria-expanded', 'true');
      var panel = cls === 'show-left' ? $('.cx-st-left', root) : $('.cx-st-right', root);
      if (panel) {
        var first = panel.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (first) try { first.focus(); } catch (e) {}
      }
      var existing = $('[data-drawer-backdrop]', root);
      if (!existing) {
        var bd = el('div', { 'data-drawer-backdrop': '', style: 'position:fixed;inset:0;z-index:69;background:rgba(0,0,0,.3)' });
        bd.addEventListener('pointerdown', function (e) { e.preventDefault(); e.stopPropagation(); closeDrawer(); });
        app.appendChild(bd);
      }
    }
    function wireBtn(btnSel, cls) {
      var b = $(btnSel, root); if (!b) return;
      b.onclick = function () { openDrawer(cls, b); };
    }
    wireBtn('[data-left]', 'show-left');
    wireBtn('[data-right]', 'show-right');
    root.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && activeClass()) { e.stopPropagation(); closeDrawer(); }
    });
    return closeDrawer;
  };
})();
