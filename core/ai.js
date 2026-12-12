/* Codely — AI Studio engine
   - RESULT_SCHEMA: the structured output every mode returns (server + demo share it)
   - validate(): strict validation, so nothing relies on parsing free-form AI text
   - providers: 'server' (POST /api/ai, keys stay on the server) and 'demo' (runs locally, no AI)
   - demo engines for all 7 modes, built from the component library and rule-based code tools */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyAI = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MODES = ['generate', 'remix', 'repair', 'explain', 'convert', 'brand', 'page'];
  var FRAMEWORKS = ['html', 'react', 'tsx', 'next', 'tailwind', 'systeme'];
  var PROPERTY_TYPES = ['color', 'length', 'number', 'text', 'select'];
  var str = { type: 'string' }, strArr = { type: 'array', items: { type: 'string' } };
  var codeSchema = { type: 'object', additionalProperties: false, required: ['html', 'css', 'js'], properties: { html: str, css: str, js: str } };
  var sourceSchema = { type: 'object', additionalProperties: false, properties: { resourceKey: str, componentId: str, variant: str, grounding: str, implementationHash: str, outputHash: str, basis: { type: 'string', enum: ['published-registry', 'deterministic-local', 'generated'] }, components: strArr, resources: strArr } };
  var RESULT_SCHEMA = {
    type: 'object', additionalProperties: false,
    required: ['title', 'summary', 'framework', 'dependencies', 'files', 'code', 'properties', 'install', 'accessibility', 'warnings', 'variants', 'explanation'],
    properties: {
      title: str, summary: str, framework: { type: 'string', enum: FRAMEWORKS },
      dependencies: strArr,
      files: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['path', 'content'], properties: { path: str, content: str } } },
      code: codeSchema,
      properties: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['label', 'selector', 'property', 'type', 'value'], properties: { label: str, selector: str, property: str, type: { type: 'string', enum: ['color', 'length', 'number', 'text', 'select'] }, value: str } } },
      install: strArr, accessibility: strArr, warnings: strArr,
      variants: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['title', 'code'], properties: { title: str, code: codeSchema, source: sourceSchema } } },
      source: sourceSchema,
      explanation: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['heading', 'body'], properties: { heading: str, body: str } } }
    }
  };

  function validate(r, approved) {
    var errors = [];
    function isStr(v, p) { if (typeof v !== 'string') errors.push(p + ' must be a string'); }
    function isArr(v, p) { if (!Array.isArray(v)) { errors.push(p + ' must be an array'); return false; } return true; }
    function code(c, p) { if (!c || typeof c !== 'object') { errors.push(p + ' must be an object'); return; } ['html', 'css', 'js'].forEach(function (k) { isStr(c[k], p + '.' + k); }); }
    if (!r || typeof r !== 'object') return { ok: false, errors: ['Result is not an object'] };
    RESULT_SCHEMA.required.forEach(function (k) { if (!(k in r)) errors.push('missing ' + k); });
    if (errors.length) return { ok: false, errors: errors };
    isStr(r.title, 'title'); isStr(r.summary, 'summary');
    if (FRAMEWORKS.indexOf(r.framework) === -1) errors.push('framework must be one of ' + FRAMEWORKS.join(', '));
    ['dependencies', 'install', 'accessibility', 'warnings'].forEach(function (k) { if (isArr(r[k], k)) r[k].forEach(function (x, i) { isStr(x, k + '[' + i + ']'); }); });
    var paths = {};
    if (isArr(r.files, 'files')) r.files.forEach(function (f, i) {
      if (!f || typeof f !== 'object') { errors.push('files[' + i + '] invalid'); return; }
      isStr(f.path, 'files[' + i + '].path'); isStr(f.content, 'files[' + i + '].content');
      var p = f.path || '', parts = p.split('/');
      if (!p || p.length > 240 || /[\\:\u0000-\u001f]/.test(p) || /^\//.test(p) || /\/\//.test(p) || !/^[A-Za-z0-9._/-]+$/.test(p) || parts.some(function (part) { return !part || part === '.' || part === '..'; })) errors.push('files[' + i + '].path must be a safe repository-relative path');
      var lower = p.toLowerCase(); if (paths[lower]) errors.push('files[' + i + '].path is duplicated'); paths[lower] = true;
    });
    code(r.code, 'code');
    if (isArr(r.properties, 'properties')) r.properties.forEach(function (p, i) {
      ['label', 'selector', 'property', 'type', 'value'].forEach(function (k) { isStr(p && p[k], 'properties[' + i + '].' + k); });
      if (!p || PROPERTY_TYPES.indexOf(p.type) === -1) errors.push('properties[' + i + '].type must be one of ' + PROPERTY_TYPES.join(', '));
      if (p && !/^[A-Za-z][A-Za-z0-9_-]{0,79}$/.test(p.property || '')) errors.push('properties[' + i + '].property is invalid');
      if (p && p.type === 'color' && !/^(#[0-9a-f]{3,8}|(?:rgb|hsl)a?\([^\r\n]{1,80}\)|var\(--[a-z0-9-]+\))$/i.test(p.value || '')) errors.push('properties[' + i + '].value is not a supported color');
      if (p && p.type === 'number' && (!/^[-+]?(?:\d+|\d*\.\d+)$/.test(p.value || '') || !isFinite(Number(p.value)))) errors.push('properties[' + i + '].value is not a finite number');
      if (p && p.type === 'length' && !/^(?:[-+]?(?:\d+|\d*\.\d+)(?:px|rem|em|%|vh|vw|ch|ex|vmin|vmax)?|var\(--[a-z0-9-]+\))$/i.test(p.value || '')) errors.push('properties[' + i + '].value is not a supported length');
    });
    function provenance(s, p) {
      if (s == null) return;
      if (!s || typeof s !== 'object' || Array.isArray(s)) { errors.push(p + ' must be an object'); return; }
      var allowed = { resourceKey: 1, componentId: 1, variant: 1, grounding: 1, implementationHash: 1, outputHash: 1, basis: 1, components: 1, resources: 1 };
      Object.keys(s).forEach(function (k) { if (!allowed[k]) errors.push(p + '.' + k + ' is not supported'); });
      ['resourceKey', 'componentId', 'variant', 'grounding', 'implementationHash', 'outputHash', 'basis'].forEach(function (k) { if (s[k] != null) isStr(s[k], p + '.' + k); });
      if (s.resourceKey && !/^component:[a-z0-9-]{2,120}$/.test(s.resourceKey)) errors.push(p + '.resourceKey is invalid');
      if (s.componentId && !/^[a-z0-9-]{2,120}$/.test(s.componentId)) errors.push(p + '.componentId is invalid');
      if (s.resourceKey && s.componentId && s.resourceKey !== 'component:' + s.componentId) errors.push(p + ' identifies different resources');
      if (s.basis && ['published-registry', 'deterministic-local', 'generated'].indexOf(s.basis) === -1) errors.push(p + '.basis is invalid');
      var components = s.components == null ? [] : s.components, resources = s.resources == null ? [] : s.resources;
      if (s.components != null && isArr(components, p + '.components')) components.forEach(function (id, i) { isStr(id, p + '.components[' + i + ']'); if (typeof id === 'string' && !/^[a-z0-9-]{2,120}$/.test(id)) errors.push(p + '.components[' + i + '] is invalid'); });
      if (s.resources != null && isArr(resources, p + '.resources')) resources.forEach(function (key, i) { isStr(key, p + '.resources[' + i + ']'); if (typeof key === 'string' && !/^[a-z][a-z0-9-]*:[a-z0-9-]{2,120}$/.test(key)) errors.push(p + '.resources[' + i + '] is invalid'); });
      var registryClaim = s.basis === 'published-registry' || s.grounding === 'approved-registry-source';
      if (registryClaim && !s.componentId && !s.resourceKey && !components.length && !resources.length) errors.push(p + ' claims published-registry grounding without any resource identifiers');
      if (s.grounding === 'approved-registry-source' && (!s.componentId || !s.resourceKey)) errors.push(p + ' approved-registry source requires matching componentId and resourceKey');
      if (components.length && resources.length) components.forEach(function (id) { if (resources.indexOf('component:' + id) === -1) errors.push(p + ' does not match component ' + id + ' to its resource metadata'); });
      if (approved && approved.byId) {
        if (s.componentId && !approved.byId[s.componentId]) errors.push(p + '.componentId is not an approved component');
        components.forEach(function (id, i) { if (!approved.byId[id]) errors.push(p + '.components[' + i + '] is not an approved component'); });
      }
      if (approved && approved.resourceByKey) {
        if (s.resourceKey && (!approved.resourceByKey[s.resourceKey] || approved.resourceByKey[s.resourceKey].status !== 'published')) errors.push(p + '.resourceKey is not an approved published resource');
        resources.forEach(function (key, i) { if (!approved.resourceByKey[key] || approved.resourceByKey[key].status !== 'published') errors.push(p + '.resources[' + i + '] is not an approved published resource'); });
      }
    }
    provenance(r.source, 'source');
    if (isArr(r.variants, 'variants')) r.variants.forEach(function (v, i) { isStr(v && v.title, 'variants[' + i + '].title'); code(v && v.code, 'variants[' + i + '].code'); provenance(v && v.source, 'variants[' + i + '].source'); });
    if (isArr(r.explanation, 'explanation')) r.explanation.forEach(function (e, i) { isStr(e && e.heading, 'explanation[' + i + '].heading'); isStr(e && e.body, 'explanation[' + i + '].body'); });
    var size = JSON.stringify(r).length;
    if (size > 600000) errors.push('result is too large');
    return { ok: !errors.length, errors: errors };
  }

  function emptyResult(title) {
    return { title: title || 'Result', summary: '', framework: 'html', dependencies: [], files: [], code: { html: '', css: '', js: '' }, properties: [], install: [], accessibility: [], warnings: [], variants: [], explanation: [] };
  }

  /* ---------------- rule-based code tools (used by demo mode and by Repair everywhere) ---------------- */
  var VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr|param)$/i;

  function detectLang(src) {
    if (/\bimport\s+React|from\s+["']react["']|useState\(|className=|export default function/.test(src)) return 'react';
    if (/<[a-z][\s\S]*>/i.test(src)) return 'html';
    if (/[.#]?[a-z-]+\s*\{[^}]*:[^}]*\}/i.test(src) && !/function|=>|const |let |var /.test(src)) return 'css';
    return 'js';
  }

  function repairHTML(h, changes) {
    h = h.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
    var ids = {};
    h = h.replace(/<img\b(?![^>]*\balt=)([^>]*?)(\/?)>/gi, function (m, a, s) { changes.push('Added alt="" to an image (describe it if it carries meaning).'); return '<img' + a + ' alt=""' + s + '>'; });
    h = h.replace(/<button\b(?![^>]*\btype=)/gi, function () { changes.push('Added type="button" to a button so it cannot submit forms by accident.'); return '<button type="button"'; });
    h = h.replace(/<(input|textarea|select)\b(?![^>]*\b(aria-label|id)=)([^>]*?)\bplaceholder="([^"]+)"([^>]*)>/gi, function (m, t, _, a, ph, b) { changes.push('Added aria-label="' + ph + '" to a ' + t + ' that only had a placeholder.'); return '<' + t + a + 'placeholder="' + ph + '" aria-label="' + ph + '"' + b + '>'; });
    h = h.replace(/<a\b(?![^>]*\bhref=)([^>]*\bonclick=[^>]*)>/gi, function (m, a) { changes.push('Gave a clickable <a> without href role="button" and tabindex="0" (better: use <button>).'); return '<a role="button" tabindex="0"' + a + '>'; });
    h = h.replace(/\bid="([^"]+)"/g, function (m, id) { if (ids[id]) { ids[id]++; changes.push('Renamed duplicate id "' + id + '".'); return 'id="' + id + '-' + ids[id] + '"'; } ids[id] = 1; return m; });
    /* balance tags */
    var stack = [], out = '', re = /<\/?([a-zA-Z][\w-]*)\b[^>]*?>/g, m, last = 0;
    while ((m = re.exec(h))) {
      out += h.slice(last, m.index); last = re.lastIndex;
      var tag = m[1].toLowerCase(), closing = m[0].charAt(1) === '/', self = /\/>$/.test(m[0]) || VOID.test(tag);
      if (!closing) { out += m[0]; if (!self) stack.push(tag); continue; }
      if (VOID.test(tag)) { changes.push('Removed a stray closing </' + tag + '> (void element).'); continue; }
      var idx = stack.lastIndexOf(tag);
      if (idx === -1) { changes.push('Removed an unmatched closing </' + tag + '>.'); continue; }
      while (stack.length - 1 > idx) { var t = stack.pop(); out += '</' + t + '>'; changes.push('Closed an unclosed <' + t + '>.'); }
      stack.pop(); out += m[0];
    }
    out += h.slice(last);
    while (stack.length) { var t2 = stack.pop(); out += '</' + t2 + '>'; changes.push('Closed an unclosed <' + t2 + '> at the end.'); }
    return out;
  }

  function balance(s, open, close, changes, what) {
    var d = 0, q = '', i, c;
    for (i = 0; i < s.length; i++) {
      c = s[i];
      if (q) { if (c === '\\') { i++; continue; } if (c === q) q = ''; continue; }
      if (c === '"' || c === "'" || c === '`') { q = c; continue; }
      if (c === '/' && s[i + 1] === '*') { var e = s.indexOf('*/', i + 2); i = e < 0 ? s.length : e + 1; continue; }
      if (c === open) d++;
      else if (c === close) { if (d === 0) { s = s.slice(0, i) + s.slice(i + 1); i--; changes.push('Removed an extra "' + close + '" in the ' + what + '.'); } else d--; }
    }
    while (d-- > 0) { s += '\n' + close; changes.push('Added a missing "' + close + '" at the end of the ' + what + '.'); }
    return s;
  }

  function repairCSS(c, changes) {
    c = c.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
    c = balance(c, '{', '}', changes, 'CSS');
    c = c.replace(/([a-z-]+\s*:\s*[^;{}\n]+?)(\s*\n\s*)(?=[a-z-]+\s*:)/gi, function (m, decl, ws) { changes.push('Added a missing semicolon after "' + decl.trim() + '".'); return decl + ';' + ws; });
    c = c.replace(/(\b\d+)\s+(px|rem|em|%|vh|vw)\b/g, function (m, n, u) { changes.push('Removed a space in "' + m + '".'); return n + u; });
    if (/:focus\s*\{[^}]*outline\s*:\s*(none|0)/.test(c) && !/:focus-visible/.test(c)) { c += '\n/* Added by Codely Repair: keep focus visible for keyboard users */\n:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }\n'; changes.push('Added a :focus-visible outline because focus outlines were removed.'); }
    if (/@keyframes/.test(c) && !/prefers-reduced-motion/.test(c)) { c += '\n@media (prefers-reduced-motion: reduce) {\n  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }\n}\n'; changes.push('Added a prefers-reduced-motion rule for the animations.'); }
    return c;
  }

  function repairJS(j, changes) {
    j = j.replace(/[“”]/g, '"').replace(/[‘’]/g, "'");
    if (/[“”‘’]/.test(j)) changes.push('Replaced curly quotes with straight quotes.');
    j = balance(j, '(', ')', changes, 'JavaScript');
    j = balance(j, '{', '}', changes, 'JavaScript');
    j = balance(j, '[', ']', changes, 'JavaScript');
    j = j.replace(/document\.getElementByID/g, function () { changes.push('Fixed getElementByID to getElementById.'); return 'document.getElementById'; })
      .replace(/\.innerHtml\b/g, function () { changes.push('Fixed innerHtml to innerHTML.'); return '.innerHTML'; })
      .replace(/\.addEventlistener\(/g, function () { changes.push('Fixed addEventlistener to addEventListener.'); return '.addEventListener('; })
      .replace(/\bfunciton\b/g, function () { changes.push('Fixed "funciton" typo.'); return 'function'; });
    var q = j.match(/(?:document\.)?querySelector\((['"][^'"]+['"])\)\.(?!length)/g);
    if (q) changes.push('Note: ' + q.length + ' querySelector call(s) are used without a null check. If the element is missing the script stops; check with if (el) { ... }.');
    return j;
  }

  function repairReact(src, changes) {
    var s = src.replace(/\sclass=/g, function () { changes.push('Changed class= to className=.'); return ' className='; })
      .replace(/\sfor=/g, function () { changes.push('Changed for= to htmlFor=.'); return ' htmlFor='; })
      .replace(/<(img|input|br|hr|meta|link)\b([^>]*?)(?<!\/)>/g, function (m, t, a) { changes.push('Self-closed <' + t + '>.'); return '<' + t + a + ' />'; })
      .replace(/\sonclick=/gi, function () { changes.push('Changed onclick to onClick.'); return ' onClick='; })
      .replace(/\sstyle="([^"]*)"/g, function (m, st) {
        changes.push('Converted a style string to a style object.');
        return ' style={{ ' + st.split(';').filter(function (x) { return x.indexOf(':') > 0; }).map(function (d) { var i = d.indexOf(':'); return d.slice(0, i).trim().replace(/-([a-z])/g, function (_, c) { return c.toUpperCase(); }) + ': ' + JSON.stringify(d.slice(i + 1).trim()); }).join(', ') + ' }}';
      });
    s = balance(s, '{', '}', changes, 'component');
    s = balance(s, '(', ')', changes, 'component');
    return s;
  }

  function repair(input) {
    var changes = [], res = emptyResult('Repaired code'), code = { html: input.html || '', css: input.css || '', js: input.js || '' };
    if (input.source && !input.html && !input.css && !input.js) {
      var lang = detectLang(input.source);
      if (lang === 'react') { res.framework = 'react'; var fixed = repairReact(input.source, changes); res.files = [{ path: 'Component.jsx', content: fixed }]; }
      else if (lang === 'css') code.css = input.source;
      else if (lang === 'js') code.js = input.source;
      else {
        var src = input.source;
        src = src.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, function (m, c) { code.css += c; return ''; });
        src = src.replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, function (m, j) { code.js += j; return ''; });
        code.html = src.trim();
      }
    }
    if (code.html) code.html = repairHTML(code.html, changes);
    if (code.css) code.css = repairCSS(code.css, changes);
    if (code.js) code.js = repairJS(code.js, changes);
    res.code = code;
    res.summary = changes.length ? 'Made ' + changes.length + ' fix' + (changes.length === 1 ? '' : 'es') + '. Review each one: automatic repair cannot know your intent.' : 'No common problems found. The code may still have logic errors that only show up when it runs.';
    res.explanation = changes.map(function (c, i) { return { heading: 'Fix ' + (i + 1), body: c }; });
    res.warnings = ['Rule-based repair checks structure, common typos and accessibility basics. It does not run or fully parse your code.'];
    res.accessibility = changes.filter(function (c) { return /alt|label|focus|motion|role|button/i.test(c); });
    return res;
  }

  var CSS_WORDS = {
    display: 'controls the layout model (block, flex, grid, inline...)', position: 'decides how the element is placed (relative, absolute, fixed, sticky)',
    'grid-template-columns': 'defines the columns of a CSS grid', gap: 'sets the space between flex or grid children', 'justify-content': 'aligns children along the main axis',
    'align-items': 'aligns children on the cross axis', padding: 'adds space inside the element, between its border and content', margin: 'adds space outside the element',
    'border-radius': 'rounds the corners', 'box-shadow': 'draws a shadow around the box', background: 'sets the background colour, gradient or image',
    color: 'sets the text colour', 'font-size': 'sets the text size', 'font-weight': 'sets how bold the text is', transition: 'animates changes between states (like hover) smoothly',
    transform: 'moves, scales or rotates the element without affecting layout', animation: 'runs a @keyframes animation', opacity: 'sets transparency (0 = invisible, 1 = solid)',
    'backdrop-filter': 'blurs or tints whatever is behind the element (the glass effect)', 'z-index': 'controls which element sits on top when they overlap', overflow: 'decides what happens to content that does not fit',
    cursor: 'changes the mouse pointer', 'max-width': 'stops the element from growing wider than a value', width: 'sets the width', height: 'sets the height', inset: 'shorthand for top/right/bottom/left',
    'background-clip': 'with "text", paints the background only inside the letters (gradient text)', filter: 'applies effects like blur or brightness', 'clip-path': 'cuts the element into a shape',
    'letter-spacing': 'adds space between letters', 'line-height': 'sets the height of each line of text', 'text-align': 'aligns text left, centre or right', 'aspect-ratio': 'keeps a fixed width-to-height ratio', border: 'draws a border'
  };
  var JS_WORDS = [
    [/querySelectorAll?\(/, 'querySelector / querySelectorAll', 'finds elements on the page using a CSS selector.'],
    [/addEventListener\(\s*['"](\w+)/, 'addEventListener', 'runs a function when something happens (a click, scroll, key press...).'],
    [/classList\.(toggle|add|remove)/, 'classList', 'adds or removes CSS classes, which is how the script switches the look between states.'],
    [/IntersectionObserver/, 'IntersectionObserver', 'notices when an element scrolls into view, without checking on every scroll event.'],
    [/setInterval\(/, 'setInterval', 'repeats a function every few milliseconds (used for timers and carousels).'],
    [/setTimeout\(/, 'setTimeout', 'runs a function once after a delay.'],
    [/requestAnimationFrame/, 'requestAnimationFrame', 'schedules smooth animation work right before the browser paints.'],
    [/localStorage/, 'localStorage', 'remembers small values in the browser between visits.'],
    [/fetch\(/, 'fetch', 'loads data from a server.'],
    [/setAttribute\(\s*['"]aria-/, 'ARIA attributes', 'keeps screen readers informed when the state changes (for example aria-expanded).'],
    [/\.style\./, 'element.style', 'changes inline styles directly from JavaScript.'],
    [/Date\(/, 'Date', 'works with dates and times (used by countdowns).']
  ];

  function explain(input) {
    var c = { html: input.html || '', css: input.css || '', js: input.js || '' };
    if (input.source && !c.html && !c.css && !c.js) {
      var s = input.source;
      s = s.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, function (m, x) { c.css += x; return ''; }).replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, function (m, x) { c.js += x; return ''; });
      var lang = detectLang(s);
      if (lang === 'css') c.css += s; else if (lang === 'js') c.js += s; else c.html += s;
    }
    var res = emptyResult('Code explained'), ex = [];
    if (c.html.trim()) {
      var tags = {}; (c.html.match(/<([a-z][a-z0-9-]*)/gi) || []).forEach(function (t) { t = t.slice(1).toLowerCase(); tags[t] = (tags[t] || 0) + 1; });
      var sem = Object.keys(tags).filter(function (t) { return /^(header|nav|main|section|article|aside|footer|button|form|label|ul|ol|h[1-6]|figure|details|summary|dialog)$/.test(t); });
      ex.push({ heading: 'The HTML (structure)', body: 'The markup uses ' + Object.keys(tags).length + ' kinds of elements: ' + Object.keys(tags).slice(0, 12).map(function (t) { return '<' + t + '>' + (tags[t] > 1 ? ' x' + tags[t] : ''); }).join(', ') + '. ' +
        (sem.length ? 'Meaningful (semantic) elements such as ' + sem.slice(0, 6).map(function (t) { return '<' + t + '>'; }).join(', ') + ' tell browsers and screen readers what each part is.' : 'It mostly uses generic <div>/<span> elements; swapping in semantic tags (section, nav, button) helps accessibility.') });
      var classes = (c.html.match(/class="([^"]+)"/g) || []).length;
      if (classes) ex.push({ heading: 'Class names', body: classes + ' elements have class names. The CSS targets these names, so keep them identical in both places if you rename anything.' });
    }
    if (c.css.trim()) {
      var props = {}; (c.css.match(/([a-z-]+)\s*:/g) || []).forEach(function (p) { p = p.replace(/\s*:$/, ''); if (CSS_WORDS[p]) props[p] = 1; });
      var keys = Object.keys(props);
      ex.push({ heading: 'The CSS (looks)', body: keys.length ? keys.slice(0, 10).map(function (p) { return p + ' ' + CSS_WORDS[p]; }).join('; ') + '.' : 'The CSS sets colours, sizes and spacing for the classes in the HTML.' });
      var extras = [];
      if (/:hover/.test(c.css)) extras.push(':hover styles change the look while the mouse is over an element');
      if (/::?(before|after)/.test(c.css)) extras.push('::before/::after add decorative pieces without extra HTML');
      if (/@keyframes/.test(c.css)) extras.push('@keyframes define an animation step by step');
      if (/@media/.test(c.css)) extras.push('@media rules adapt the design to screen size or user preferences');
      if (/var\(--/.test(c.css)) extras.push('var(--name) reads a CSS custom property, which makes theming easy');
      if (extras.length) ex.push({ heading: 'Special CSS features', body: extras.join('; ') + '.' });
    }
    if (c.js.trim()) {
      var found = JS_WORDS.filter(function (w) { return w[0].test(c.js); });
      ex.push({ heading: 'The JavaScript (behaviour)', body: found.length ? found.map(function (w) { return w[1] + ' ' + w[2]; }).join(' ') : 'The script adds behaviour after the page loads.' });
      ex.push({ heading: 'When it runs', body: /DOMContentLoaded|readyState/.test(c.js) ? 'It waits for the page to finish loading before looking for elements.' : 'It runs as soon as it is read. Place it at the end of the page (or wrap it in DOMContentLoaded) so the elements it looks for already exist.' });
    }
    if (!ex.length) ex.push({ heading: 'Nothing to explain', body: 'Paste some HTML, CSS, JavaScript or a React component.' });
    res.explanation = ex;
    res.summary = 'A plain-language walkthrough of what this code does, section by section.';
    res.code = c;
    res.warnings = ['Demo explanations are generated by rules, not AI, so they describe what is present rather than why it was written that way.'];
    return res;
  }

  /* ---------------- library-backed generators ---------------- */
  var TYPE_WORDS = [
    ['buttons', /\b(button|cta|btn)s?\b/], ['pricing', /\b(pricing|price|plans?|tiers?)\b/], ['heroes', /\b(hero|landing header|above the fold)\b/],
    ['auth', /\b(login|log in|sign ?in|sign ?up|register|auth|password)\b/], ['dashboards', /\b(dashboard|stats?|analytics|kpi|metrics?|chart)\b/],
    ['testimonials', /\b(testimonials?|reviews?|quotes?)\b/], ['accordions', /\b(accordion|faq|collapsible|questions)\b/], ['modals', /\b(modal|popup|pop-up|dialog|lightbox|toast|alert)\b/],
    ['navigation', /\b(nav|navbar|menu|header|tabs?|breadcrumbs?)\b/], ['footers', /\bfooter\b/], ['forms', /\b(form|input|newsletter|subscribe|contact|search|toggle|switch)\b/],
    ['cards', /\b(cards?|profile|tile)\b/], ['bento', /\b(bento|feature grid|features)\b/], ['loaders', /\b(loader|loading|spinner|skeleton)\b/],
    ['empty', /\b(empty state|no results|nothing here|404)\b/], ['backgrounds', /\b(background|gradient bg|particles|aurora)\b/], ['text', /\b(text effect|headline|typewriter|title)\b/],
    ['hover', /\b(hover)\b/]
  ];
  var COLORS = { red: '#EF4444', orange: '#F97316', amber: '#F59E0B', yellow: '#EAB308', lime: '#B9F36B', green: '#22C55E', emerald: '#10B981', teal: '#14B8A6', cyan: '#22D3EE', sky: '#38BDF8', blue: '#3B82F6', indigo: '#6366F1', violet: '#8B5CF6', purple: '#A855F7', pink: '#EC4899', rose: '#F43F5E', white: '#FFFFFF', gold: '#D4AF37' };

  function interpret(prompt) {
    var p = String(prompt || '').toLowerCase(), group = null, color = null, m;
    for (var i = 0; i < TYPE_WORDS.length; i++) if (TYPE_WORDS[i][1].test(p)) { group = TYPE_WORDS[i][0]; break; }
    if ((m = p.match(/#([0-9a-f]{6})\b/))) color = '#' + m[1].toUpperCase();
    else Object.keys(COLORS).some(function (k) { if (new RegExp('\\b' + k + '\\b').test(p)) { color = COLORS[k]; return true; } return false; });
    var framework = /\btsx|typescript\b/.test(p) ? 'tsx' : /\bnext(\.js|js)?\b/.test(p) ? 'next' : /\breact\b/.test(p) ? 'react' : /\btailwind\b/.test(p) ? 'tailwind' : /\bsysteme\b/.test(p) ? 'systeme' : 'html';
    return { group: group, color: color, framework: framework, rounded: /\b(rounded|pill|soft|round)\b/.test(p), sharp: /\b(sharp|square|brutal)\b/.test(p), light: /\b(light|white background|bright)\b/.test(p), minimal: /\b(minimal|simple|clean)\b/.test(p), animated: /\b(animated|animation|motion|glow)\b/.test(p) };
  }

  function recolor(code, hex) {
    if (!hex) return code;
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    function s(x) { return (x || '').replace(/#B9F36B|#a3ff12/gi, hex).replace(/rgba\((185|163),\s*(243|255),\s*(107|18),\s*([^)]+)\)/gi, function (_, a, bb, c, al) { return 'rgba(' + r + ',' + g + ',' + b + ',' + al + ')'; }); }
    return { html: s(code.html), css: s(code.css), js: s(code.js) };
  }
  function radiusShift(code, mode) {
    return { html: code.html, js: code.js, css: (code.css || '').replace(/border-radius\s*:\s*(\d+(?:\.\d+)?)px/g, function (m, v) { v = +v; if (v >= 999 || v === 50) return m; return 'border-radius:' + (mode === 'sharp' ? Math.min(v, 4) : Math.round(v * 1.6 + 4)) + 'px'; }) };
  }
  function scopeOverride(code, sel, css) { return { html: code.html, js: code.js, css: (code.css || '') + '\n/* Variant overrides */\n' + (sel ? sel + '{' + css + '}' : css) + '\n' }; }

  function createEngine(deps) {
    deps = deps || {};
    var reg = deps.registry, R = deps.Registry, C = deps.Convert, B = deps.Brand;

    function fromRec(rec) { return { html: rec.code.html, css: rec.code.css, js: rec.code.js }; }
    function asResult(title, rec, code, extra) {
      var res = emptyResult(title);
      res.summary = extra && extra.summary || '';
      res.code = code;
      res.dependencies = rec ? rec.dependencies.map(function (d) { return d.name; }) : [];
      res.accessibility = rec ? rec.accessibility.slice() : [];
      res.install = ['No install needed for HTML/CSS/JS. Use the Export tab for React, TypeScript, Next.js or Systeme.io files.'];
      if (rec && rec.selector) res.properties = [{ label: 'Accent colour', selector: rec.selector, property: 'accent', type: 'color', value: '#B9F36B' }];
      if (rec) res.source = provenance(rec, 'default');
      return res;
    }

    function provenance(rec, variant) { return { resourceKey: 'component:' + rec.id, componentId: rec.id, variant: variant || 'default', grounding: 'approved-registry-source' }; }

    function generate(input) {
      var it = interpret(input.prompt);
      var terms = String(input.prompt || '');
      var anchored = input.componentId && reg && reg.byId[input.componentId];
      if (input.componentId && !anchored) throw new Error('The selected approved resource is no longer available.');
      if (anchored && input.framework && anchored.frameworks.indexOf(input.framework) === -1) throw new Error('The selected resource is not available for ' + input.framework + '.');
      if (!it.group && reg && R.query(reg, { q: terms }).length === 0) {
        var r0 = emptyResult('Need a bit more detail');
        r0.summary = 'Tell me what kind of component you want, for example "a pricing table with three plans" or "a glowing blue button".';
        r0.warnings = ['needs-input'];
        return r0;
      }
      var pool = R.query(reg, { group: it.group || '', q: '' });
      var scored = R.query(reg, { group: it.group || '', q: terms.replace(/\b(a|an|the|with|and|for|make|me|create|build|generate|component|please|that|in|of|style|styled)\b/gi, ' ') });
      var picks = (scored.length ? scored : pool).slice(0, 3);
      if (anchored) picks = [anchored].concat(picks.filter(function (rec) { return rec.id !== anchored.id; })).slice(0, 3);
      if (!picks.length) picks = pool.slice(0, 3);
      if (!picks.length) { var r1 = emptyResult('Nothing matched'); r1.summary = 'No library component matches that yet. Try another wording.'; r1.warnings = ['needs-input']; return r1; }
      var shape = it.sharp ? 'sharp' : it.rounded ? 'round' : null;
      var made = picks.map(function (rec) { var c = recolor(fromRec(rec), it.color); if (shape) c = radiusShift(c, shape); return { rec: rec, code: c }; });
      var res = asResult(made[0].rec.name + (it.color ? ' (custom colour)' : ''), made[0].rec, made[0].code, { summary: 'Demo mode picked "' + made[0].rec.name + '" from the library as the closest match' + (it.color ? ', recoloured to ' + it.color : '') + (shape ? ', with ' + (shape === 'sharp' ? 'sharper' : 'rounder') + ' corners' : '') + '.' });
      res.framework = it.framework;
      if (res.properties.length && it.color) res.properties[0].value = it.color;
      res.variants = made.slice(1).map(function (m) { return { title: m.rec.name, code: m.code, source: provenance(m.rec, 'default') }; });
      res.warnings.push('Demo mode: assembled from Codely library components, not written by an AI model.');
      if (it.framework !== 'html' && C) { var conv = C.build(it.framework === 'tailwind' ? 'react' : it.framework, { name: made[0].rec.name, html: made[0].code.html, css: made[0].code.css, js: made[0].code.js }); res.files = conv.files; res.install = [conv.install]; res.dependencies = conv.dependencies; if (it.framework === 'tailwind') res.warnings.push('Tailwind output is only available for components that ship a Tailwind version; this one is shown as React.'); }
      return res;
    }

    function remix(input) {
      var rec = input.componentId && reg.byId[input.componentId];
      var base = rec ? fromRec(rec) : { html: input.html || '', css: input.css || '', js: input.js || '' };
      var sel = rec ? rec.selector : '';
      var name = rec ? rec.name : 'Your component';
      var variants = [
        { title: 'Soft and rounded', code: radiusShift(recolor(base, '#A78BFA'), 'round') },
        { title: 'Electric blue, sharp corners', code: radiusShift(recolor(base, '#3B82F6'), 'sharp') },
        { title: 'Calm (no motion)', code: scopeOverride(recolor(base, '#22D3EE'), '', '@media all{' + (sel || '*') + ',' + (sel || '*') + ' *{animation:none!important;transition-duration:.01ms!important}}') }
      ];
      var res = asResult(name + ' remixes', rec, variants[0].code, { summary: 'Three controlled variations of ' + name + ': colour, corner shape and motion change; structure and behaviour stay the same.' });
      res.variants = variants.map(function (variant, index) { variant.source = rec ? provenance(rec, 'generated-' + (index + 1)) : undefined; return variant; });
      res.warnings.push('Demo mode: variations are produced by deterministic style transforms.');
      return res;
    }

    function convertMode(input) {
      var target = input.target || 'react';
      var code = { name: input.name || 'Converted Component', html: input.html || '', css: input.css || '', js: input.js || '' };
      if (input.source && !code.html && !code.css && !code.js) {
        var s = input.source;
        s = s.replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, function (m, x) { code.css += x; return ''; }).replace(/<script[^>]*>([\s\S]*?)<\/script>/gi, function (m, x) { code.js += x; return ''; });
        code.html = s.trim();
      }
      var res = emptyResult('Converted to ' + target);
      if (detectLang(input.source || code.html) === 'react') { res.summary = 'Converting from React back to HTML needs an AI model (it requires running the component). Configure the server AI provider for this direction.'; res.warnings = ['unsupported-direction']; return res; }
      if (target === 'tailwind') { res.summary = 'Tailwind conversion needs an AI model to map CSS to utility classes reliably, so demo mode does not attempt it.'; res.warnings = ['unsupported-direction']; return res; }
      var out = C.build(target, code);
      res.framework = target; res.files = out.files; res.dependencies = out.dependencies; res.install = [out.install, out.placement]; res.warnings = out.warnings.concat(out.limitations); res.code = { html: code.html, css: code.css, js: code.js };
      res.summary = 'Converted with Codely\'s deterministic converter (no AI involved), so the output matches the input exactly.';
      return res;
    }

    function brand(input) {
      var kit = input.kit;
      var rec = input.componentId && reg.byId[input.componentId];
      var base = rec ? fromRec(rec) : { html: input.html || '', css: input.css || '', js: input.js || '' };
      var res = emptyResult((rec ? rec.name : 'Component') + ' in ' + (kit ? kit.name : 'your brand'));
      if (!kit) { res.summary = 'Create a brand kit first (Brand Kits page), then pick it here.'; res.warnings = ['needs-input']; return res; }
      res.code = B.applyToCode(base, kit);
      if (rec) res.source = provenance(rec, 'default');
      res.summary = 'Applied ' + kit.name + ': colours, fonts and corner radius. The original is untouched; save this as a new version.';
      res.accessibility = B.checks(kit).filter(function (c) { return !c.pass; }).map(function (c) { return 'Contrast warning: ' + c.pair + ' is ' + c.ratio + ':1 (needs ' + c.need + ':1).'; });
      return res;
    }

    var PAGE_ORDER = [['navigation', 'nav'], ['heroes', 'hero'], ['bento', 'features'], ['testimonials', 'social proof'], ['pricing', 'pricing'], ['accordions', 'faq'], ['footers', 'footer']];
    function page(input) {
      var p = String(input.prompt || '').toLowerCase(), it = interpret(p);
      var want = PAGE_ORDER.filter(function (s) { return s[0] === 'heroes' || s[0] === 'footers' || s[0] === 'navigation' || p.indexOf(s[1]) !== -1 || !/(only|just)/.test(p); });
      var parts = [];
      want.forEach(function (s) {
        var pool = R.query(reg, { group: s[0], q: '' }).filter(function (r) { return r.layout === 'full' || /^(heroes|bento|pricing|footers|navigation)$/.test(s[0]); });
        var pickFrom = R.query(reg, { group: s[0], q: p.replace(/[^a-z ]/g, ' ') });
        var rec = (pickFrom[0] && pool.indexOf(pickFrom[0]) !== -1 ? pickFrom[0] : pool[0]);
        if (rec) parts.push(rec);
      });
      var html = '', css = '', js = '';
      parts.forEach(function (rec) {
        var c = recolor(fromRec(rec), it.color);
        html += '\n<!-- ' + rec.name + ' -->\n<section class="cl-page-block">\n' + c.html + '\n</section>\n';
        css += '\n/* ' + rec.name + ' */\n' + c.css + '\n';
        if (c.js) js += '\n/* ' + rec.name + ' */\n(function(){\n' + c.js + '\n})();\n';
      });
      css = '.cl-page-block{display:flex;justify-content:center;padding:48px 20px}\n.cl-page-block:nth-child(even){background:rgba(255,255,255,.02)}\n' + css;
      var res = emptyResult('Landing page (' + parts.length + ' sections)');
      res.code = { html: html.trim(), css: css.trim(), js: js.trim() };
      res.summary = 'Combined ' + parts.map(function (r) { return r.name; }).join(', ') + ' into one page' + (it.color ? ', recoloured to ' + it.color : '') + '.';
      res.accessibility = ['Check the heading order across sections: each component was designed standalone, so there may be more than one h1.', 'Run the Accessibility check on the result.'];
      res.warnings = ['Demo mode: sections are chosen from the library, not written by an AI model.'];
      res.source = { components: parts.map(function (r) { return r.id; }) };
      return res;
    }

    function run(mode, input) {
      if (mode === 'generate') return generate(input);
      if (mode === 'remix') return remix(input);
      if (mode === 'repair') return repair(input);
      if (mode === 'explain') return explain(input);
      if (mode === 'convert') return convertMode(input);
      if (mode === 'brand') return brand(input);
      if (mode === 'page') return page(input);
      throw new Error('Unknown mode ' + mode);
    }
    return { run: run, interpret: interpret };
  }

  /* ---------------- providers ---------------- */
  function serverProvider(endpoint) {
    endpoint = endpoint || 'api/ai';
    return {
      name: 'server',
      status: function () {
        if (typeof fetch === 'undefined') return Promise.resolve({ configured: false });
        return fetch(endpoint + '/status', { headers: { accept: 'application/json' } }).then(function (r) { return r.ok ? r.json() : { configured: false }; }).catch(function () { return { configured: false }; });
      },
      run: function (mode, input, signal) {
        return fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ mode: mode, input: input }), signal: signal })
          .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j && j.error || 'AI request failed (' + r.status + ')'); return j; }); })
          .then(function (j) { var v = validate(j.result); if (!v.ok) throw new Error('The AI returned an invalid result: ' + v.errors.slice(0, 3).join('; ')); j.result.provider = j.provider || 'server'; return j.result; });
      }
    };
  }
  function demoProvider(engine) {
    return {
      name: 'demo',
      status: function () { return Promise.resolve({ configured: true, demo: true }); },
      run: function (mode, input, signal) {
        return new Promise(function (resolve, reject) {
          var t = setTimeout(function () {
            try { var r = engine.run(mode, input); var v = validate(r); if (!v.ok) throw new Error(v.errors.join('; ')); r.provider = 'demo'; resolve(r); } catch (e) { reject(e); }
          }, 450 + Math.random() * 400);
          if (signal) signal.addEventListener('abort', function () { clearTimeout(t); var e = new Error('Generation cancelled'); e.name = 'AbortError'; reject(e); });
        });
      }
    };
  }

  return { MODES: MODES, RESULT_SCHEMA: RESULT_SCHEMA, validate: validate, emptyResult: emptyResult, createEngine: createEngine, repair: repair, explain: explain, detectLang: detectLang, interpret: interpret, serverProvider: serverProvider, demoProvider: demoProvider };
});
