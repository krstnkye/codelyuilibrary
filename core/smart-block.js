/* Codely — Smart Block contract and registry. Definitions are approved code; project instances are
   validated data. Renderers never evaluate strings from a project as JavaScript. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelySmartBlock = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var GROUPS = ['content', 'design', 'layout', 'responsive', 'motion'];
  var TYPES = ['string', 'number', 'boolean', 'color', 'url', 'enum', 'gradient', 'json'];
  var ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/;

  function BlockError(message, field) { var e = new Error(message); e.name = 'SmartBlockValidationError'; e.field = field || null; return e; }
  function plain(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function safeJson(v, field, seen) {
    if (v == null || typeof v === 'string' || typeof v === 'boolean' || typeof v === 'number' && isFinite(v)) return;
    if (typeof v !== 'object') throw BlockError(field + ' must contain JSON data only.', field);
    seen = seen || [];
    if (seen.indexOf(v) !== -1) throw BlockError(field + ' cannot contain circular data.', field);
    seen.push(v);
    Object.keys(v).forEach(function (key) { if (key === '__proto__' || key === 'prototype' || key === 'constructor') throw BlockError(field + ' contains an unsafe key.', field); safeJson(v[key], field, seen); });
    seen.pop();
  }
  function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function safeHref(v) { v = String(v || '#'); return /^(#|\/|https:\/\/|mailto:|tel:)/.test(v) && !/["'<>\s]/.test(v) ? v : '#'; }
  function color(v) { return /^#[0-9a-fA-F]{6}$/.test(String(v || '')); }

  function assertDefinition(def) {
    if (!plain(def) || def.schemaVersion !== 1) throw BlockError('Smart Block schemaVersion must be 1.', 'schemaVersion');
    if (!ID.test(def.id || '')) throw BlockError('Smart Block id is invalid.', 'id');
    if (!def.name || !def.version) throw BlockError('Smart Block name and version are required.', 'name');
    GROUPS.forEach(function (group) {
      if (!plain(def.properties && def.properties[group])) throw BlockError('properties.' + group + ' must be an object.', 'properties.' + group);
      Object.keys(def.properties[group]).forEach(function (key) {
        var spec = def.properties[group][key];
        if (!ID.test(key) || !plain(spec) || TYPES.indexOf(spec.type) === -1) throw BlockError('Invalid property ' + group + '.' + key + '.', 'properties.' + group + '.' + key);
        if (spec.type === 'enum' && (!Array.isArray(spec.values) || !spec.values.length)) throw BlockError('Enum properties require values.', 'properties.' + group + '.' + key);
      });
    });
    ['editableElements', 'variants', 'dependencies', 'renderers', 'exportAdapters'].forEach(function (key) { if (!Array.isArray(def[key])) throw BlockError(key + ' must be a list.', key); });
    if (!def.variants.length || !plain(def.compatibility) || !plain(def.validation) || !def.implementation || typeof def.implementation.html !== 'function') throw BlockError('Smart Block runtime contract is incomplete.', 'implementation');
    return def;
  }
  function property(value, spec, field) {
    if (value == null) {
      if (spec.required && spec.default == null) throw BlockError(field + ' is required.', field);
      return spec.default == null ? null : copy(spec.default);
    }
    if (spec.type === 'string') {
      value = String(value); if (value.length > (spec.maxLength || 2000)) throw BlockError(field + ' is too long.', field); return value;
    }
    if (spec.type === 'number') {
      if (typeof value !== 'number' || !isFinite(value) || spec.min != null && value < spec.min || spec.max != null && value > spec.max) throw BlockError(field + ' is outside its supported range.', field); return value;
    }
    if (spec.type === 'boolean') { if (typeof value !== 'boolean') throw BlockError(field + ' must be true or false.', field); return value; }
    if (spec.type === 'color') { if (!color(value)) throw BlockError(field + ' must be a 6-digit hex colour.', field); return String(value).toUpperCase(); }
    if (spec.type === 'url') { value = safeHref(value); if (value === '#' && String(arguments[0]) !== '#') throw BlockError(field + ' must be a safe relative or HTTPS URL.', field); return value; }
    if (spec.type === 'enum') { if (spec.values.indexOf(value) === -1) throw BlockError(field + ' is not a supported option.', field); return value; }
    if (spec.type === 'gradient') {
      if (!plain(value) || !color(value.from) || !color(value.to)) throw BlockError(field + ' requires from and to hex colours.', field);
      var angle = Number(value.angle); if (!isFinite(angle)) angle = 135;
      return { from: String(value.from).toUpperCase(), to: String(value.to).toUpperCase(), angle: Math.max(0, Math.min(360, angle)) };
    }
    safeJson(value, field); var encoded = JSON.stringify(value); if (encoded.length > (spec.maxLength || 20000)) throw BlockError(field + ' is too large.', field); return copy(value);
  }
  function group(def, name, input) {
    input = input || {}; if (!plain(input)) throw BlockError(name + ' must be an object.', name);
    var specs = def.properties[name], out = {};
    Object.keys(input).forEach(function (key) { if (!Object.prototype.hasOwnProperty.call(specs, key)) throw BlockError(name + '.' + key + ' is not editable for this Smart Block.', name + '.' + key); });
    Object.keys(specs).forEach(function (key) { var value = property(input[key], specs[key], name + '.' + key); if (value != null) out[key] = value; });
    return out;
  }
  function validateInstance(def, block) {
    if (!block || block.resourceId !== def.id) throw BlockError('Block does not match Smart Block ' + def.id + '.', 'resourceId');
    if (def.variants.indexOf(block.variant || 'default') === -1) throw BlockError('Unsupported variant for ' + def.id + '.', 'variant');
    var out = {};
    GROUPS.forEach(function (name) { out[name] = group(def, name, block[name]); });
    return out;
  }

  function createRegistry(definitions) {
    var records = {}, list = [];
    (definitions || []).forEach(function (definition) { var def = assertDefinition(definition); if (records[def.id]) throw BlockError('Duplicate Smart Block id ' + def.id + '.', 'id'); records[def.id] = def; list.push(def); });
    return {
      all: function () { return list.slice(); },
      get: function (id) { return records[id] || null; },
      instantiate: function (resourceId, blockId, values) {
        var def = records[resourceId]; if (!def) throw BlockError('Unknown Smart Block ' + resourceId + '.', 'resourceId');
        values = values || {};
        var block = { id: blockId, resourceId: resourceId, kind: 'smart-block', variant: values.variant || 'default', content: values.content || {}, design: values.design || {}, layout: values.layout || {}, customization: {}, responsive: values.responsive || {}, motion: values.motion || {}, editable: def.editableElements.slice(), dependencies: def.dependencies.map(function (d) { return d.id; }) };
        var clean = validateInstance(def, block); GROUPS.forEach(function (name) { block[name] = clean[name]; }); return block;
      },
      validate: function (block) { var def = records[block && block.resourceId]; if (!def) return { ok: false, errors: [{ field: 'resourceId', message: 'Unknown Smart Block.' }] }; try { validateInstance(def, block); return { ok: true, errors: [] }; } catch (e) { return { ok: false, errors: [{ field: e.field, message: e.message }] }; } },
      render: function (block, context) {
        var def = records[block && block.resourceId]; if (!def) throw BlockError('Unknown Smart Block ' + (block && block.resourceId) + '.', 'resourceId');
        var renderContext = {};
        Object.keys(context || {}).forEach(function (key) { renderContext[key] = context[key]; });
        renderContext.block = block; renderContext.definition = def;
        var clean = validateInstance(def, block), result = def.implementation.html(clean, renderContext, { esc: esc, href: safeHref });
        if (!plain(result) || typeof result.html !== 'string') throw BlockError('Renderer ' + def.id + ' did not return HTML.', 'renderer');
        return { html: result.html, css: String(result.css || ''), js: String(result.js || ''), dependencies: def.dependencies.slice(), resourceId: def.id };
      }
    };
  }

  function metadata(definition) { var out = copy(definition); delete out.implementation; return out; }
  return { GROUPS: GROUPS, TYPES: TYPES, assertDefinition: assertDefinition, createRegistry: createRegistry, metadata: metadata, esc: esc, safeHref: safeHref };
});
