/* Codely AI memory (guest, on this device).
   The user decides what Codely AI remembers: short notes such as "I build on Systeme.io" or
   "I like dark, minimal designs". Notes live in localStorage only, can be viewed, edited and
   deleted at any time, and are sent with a chat message only while memory is switched on.
   Notes that look like secrets (keys, passwords, card numbers) are refused so they never reach a model.
   UMD so it can be unit-tested in Node with a fake storage. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyMemory = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var KEY = 'codely-ai-memory';
  var MAX_NOTES = 20, MAX_LEN = 240;
  var SECRET = [
    /\b(sk|pk|rk)[-_][A-Za-z0-9_-]{12,}/, /\bAIza[0-9A-Za-z_-]{20,}/, /\bgh[pousr]_[A-Za-z0-9]{20,}/,
    /\b(password|passwd|pass\s*word|api[\s_-]*key|secret|token|private key|cvv|pin code)\b\s*(is|=|:)/i,
    /\b(?:\d[ -]?){13,19}\b/, /[A-Za-z0-9+\/_-]{40,}/
  ];

  function problem(text) {
    var t = String(text == null ? '' : text).trim();
    if (!t) return 'Write something to remember first.';
    if (t.length > MAX_LEN) return 'Keep a memory note under ' + MAX_LEN + ' characters.';
    for (var i = 0; i < SECRET.length; i++) if (SECRET[i].test(t)) return 'That looks like a password, key or card number. Codely AI will not remember secrets.';
    return '';
  }

  function createMemory(storage) {
    var st = storage || (typeof localStorage !== 'undefined' ? localStorage : null);
    var data = { on: true, notes: [] };
    try { var raw = st && st.getItem(KEY); if (raw) { var d = JSON.parse(raw); if (d && Array.isArray(d.notes)) data = { on: d.on !== false, notes: d.notes.filter(function (n) { return n && typeof n.text === 'string' && !problem(n.text); }).slice(0, MAX_NOTES) }; } } catch (e) { /* corrupt memory is ignored */ }
    function save() { try { if (st) st.setItem(KEY, JSON.stringify(data)); } catch (e) { /* storage full or blocked */ } }
    function id() { return 'mem_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
    function find(nid) { for (var i = 0; i < data.notes.length; i++) if (data.notes[i].id === nid) return data.notes[i]; return null; }
    function fail(msg) { var e = new Error(msg); e.validation = true; throw e; }
    return {
      list: function () { return data.notes.slice(); },
      enabled: function () { return data.on; },
      setEnabled: function (v) { data.on = !!v; save(); },
      add: function (text) {
        var p = problem(text); if (p) fail(p);
        if (data.notes.length >= MAX_NOTES) fail('Codely AI can remember up to ' + MAX_NOTES + ' notes. Delete one first.');
        var t = String(text).trim();
        if (data.notes.some(function (n) { return n.text.toLowerCase() === t.toLowerCase(); })) fail('Codely AI already remembers that.');
        var n = { id: id(), text: t, at: new Date().toISOString() };
        data.notes.unshift(n); save(); return n;
      },
      update: function (nid, text) { var n = find(nid); if (!n) fail('That memory note no longer exists.'); var p = problem(text); if (p) fail(p); n.text = String(text).trim(); n.at = new Date().toISOString(); save(); return n; },
      remove: function (nid) { data.notes = data.notes.filter(function (n) { return n.id !== nid; }); save(); },
      clear: function () { data.notes = []; save(); },
      /* what is sent with a chat message: nothing when memory is off */
      forChat: function () { return data.on ? data.notes.map(function (n) { return n.text; }) : []; }
    };
  }

  return { createMemory: createMemory, problem: problem, MAX_NOTES: MAX_NOTES, MAX_LEN: MAX_LEN };
});
