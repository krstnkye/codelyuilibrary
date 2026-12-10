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

  function clean(value, max) {
    return String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 180);
  }

  function projectLines(project, mode) {
    if (!project || typeof project !== 'object') return [];
    var creator = project.settings && project.settings.creator || {}, design = project.designSystem || {}, colors = design.colors || {}, fonts = design.fonts || {}, lines = [];
    if (clean(project.name, 100)) lines.push('- Project: ' + clean(project.name, 100));
    if (clean(project.type, 40)) lines.push('- Type: ' + clean(project.type, 40));
    if (clean(creator.objective, 240)) lines.push('- Objective: ' + clean(creator.objective, 240));
    if (clean(design.direction, 80)) lines.push('- Design direction: ' + clean(design.direction, 80));
    var palette = ['primary', 'secondary', 'background', 'surface', 'text'].filter(function (key) { return /^#[0-9a-f]{6}$/i.test(colors[key] || ''); }).map(function (key) { return key + ' ' + colors[key].toUpperCase(); });
    if (palette.length) lines.push('- Verified palette: ' + palette.join(', '));
    var type = ['heading', 'body'].filter(function (key) { return clean(fonts[key], 60); }).map(function (key) { return key + ' ' + clean(fonts[key], 60); });
    if (type.length) lines.push('- Typography: ' + type.join(', '));
    var pages = Array.isArray(project.pages) ? project.pages.slice(0, 12) : [];
    if (mode === 'comprehensive' && pages.length) pages.forEach(function (page) {
      var kinds = (Array.isArray(page.blocks) ? page.blocks : []).slice(0, 20).map(function (block) { return clean(block && block.kind, 40); }).filter(Boolean);
      lines.push('- ' + clean(page.name || page.id || 'Page', 80) + ': ' + (kinds.length ? kinds.join(', ') : 'no sections recorded'));
    });
    else if (pages.length) lines.push('- Structure: ' + pages.length + ' page' + (pages.length === 1 ? '' : 's'));
    return lines;
  }

  function componentLines(component) {
    if (!component || typeof component !== 'object') return [];
    var lines = [], id = clean(component.id, 100), name = clean(component.name || component.title, 100), category = clean(component.category, 80);
    if (name || id) lines.push('- Component: ' + (name || id) + (id && name ? ' (`' + id + '`)' : ''));
    if (category) lines.push('- Category: ' + category);
    var deps = Array.isArray(component.dependencies) ? component.dependencies.slice(0, 12).map(function (v) { return clean(v && typeof v === 'object' ? v.name : v, 80); }).filter(Boolean) : [];
    if (deps.length) lines.push('- Declared dependencies: ' + deps.join(', '));
    return lines;
  }

  /* Builds portable Markdown from an approved prompt plus allowlisted, bounded project context. */
  function compose(p, values, options) {
    options = options || {};
    var mode = options.mode === 'comprehensive' ? 'comprehensive' : 'concise', filled = fill(p, values);
    var context = projectLines(options.project, mode).concat(componentLines(options.component));
    var out = ['# ' + clean(p.title || 'Codely implementation brief', 120), '', '> Portable manual instruction for ' + clean(p.use || 'a compatible coding tool', 100) + '. Review the generated code before applying it.'];
    if (context.length) out = out.concat(['', '## Project context', ''].concat(context));
    out = out.concat(['', '## Instructions', '', filled.text, '', '## Acceptance checks', '', '- Preserve existing working content and behavior unless the instructions explicitly change them.', '- Verify keyboard use, responsive behavior at 360px, and a reduced-motion alternative.', '- List changed files, dependencies, setup steps, and anything that still requires manual configuration.', '- Do not claim authentication, database, payment, form submission, AI, or platform integration unless it is actually implemented and tested.']);
    if (mode === 'comprehensive') out.push('- Explain how the result follows the supplied design direction, palette, typography, and page structure.');
    return { text: out.join('\n'), mode: mode, missing: filled.missing, unknown: filled.unknown };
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

  return { fill: fill, compose: compose, parseValues: parseValues, validate: validate, keysOf: keysOf, MAX_VALUE: MAX_VALUE };
});
