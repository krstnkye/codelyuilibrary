/* Codely Prompts helpers, shared by the browser (#prompts page) and the server (Codely AI tools).
   fill(): puts the user's values into a prompt's {{variables}}. Values are plain text: they are
   never evaluated, and {{ }} inside a value is not expanded again. UMD for Node tests. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyPrompts = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var MAX_VALUE = 300;
  var VAR = /\{\{([a-z][a-z0-9_]*)\}\}/g;

  function keysOf(text) { var out = [], m; VAR.lastIndex = 0; while ((m = VAR.exec(text))) if (out.indexOf(m[1]) === -1) out.push(m[1]); return out; }

  /* p: prompt record; values: {key: text}. Unfilled variables fall back to the example, marked [like this]. */
  function fill(p, values) {
    values = values || {};
    var missing = [], used = {};
    var text = String(p.prompt).replace(VAR, function (all, key) {
      var v = values[key];
      if (typeof v === 'string' && v.trim()) { used[key] = 1; return v.trim().slice(0, MAX_VALUE).replace(/\{\{|\}\}/g, ''); }
      if (missing.indexOf(key) === -1) missing.push(key);
      var def = (p.variables || []).filter(function (x) { return x.key === key; })[0];
      return '[' + (def ? def.example : key) + ']';
    });
    var unknown = Object.keys(values).filter(function (key) { return !used[key] && keysOf(p.prompt).indexOf(key) === -1; });
    return { text: text, missing: missing, unknown: unknown };
  }

  /* "brand=Acme; mood: calm" or one "key: value" per line -> {brand:'Acme', mood:'calm'} */
  function parseValues(s) {
    var out = {};
    String(s || '').split(/[;\n]/).forEach(function (part) {
      var m = /^\s*([a-z][a-z0-9_]*)\s*[:=]\s*([\s\S]*?)\s*$/i.exec(part);
      if (m && m[2]) out[m[1].toLowerCase()] = m[2];
    });
    return out;
  }

  /* Checks the prompt registry; returns a list of problems (used by lint and knowledge sync). */
  function validate(list, componentIds) {
    var errors = [], seen = {};
    (list || []).forEach(function (p, i) {
      var where = 'prompt ' + (p && p.id ? p.id : '#' + i);
      if (!p || !/^[a-z0-9-]{3,80}$/.test(p.id || '')) { errors.push(where + ': id must be lowercase-with-dashes'); return; }
      if (seen[p.id]) errors.push(where + ': duplicate id'); seen[p.id] = 1;
      ['title', 'category', 'summary', 'prompt', 'use'].forEach(function (f) { if (typeof p[f] !== 'string' || !p[f].trim()) errors.push(where + ': missing ' + f); });
      var declared = (p.variables || []).map(function (v) { return v.key; });
      keysOf(p.prompt || '').forEach(function (key) { if (declared.indexOf(key) === -1) errors.push(where + ': {{' + key + '}} is not declared in variables'); });
      declared.forEach(function (key) { if (keysOf(p.prompt || '').indexOf(key) === -1) errors.push(where + ': variable ' + key + ' is not used in the prompt'); });
      (p.variables || []).forEach(function (v) { if (!v.label || !v.example) errors.push(where + ': variable ' + v.key + ' needs a label and an example'); });
      if (componentIds) (p.related || []).forEach(function (id) { if (!componentIds[id]) errors.push(where + ': related component ' + id + ' does not exist'); });
    });
    return errors;
  }

  return { fill: fill, parseValues: parseValues, validate: validate, keysOf: keysOf, MAX_VALUE: MAX_VALUE };
});
