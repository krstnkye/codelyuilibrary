/* Codely — canonical project configuration
   Shared by browser products and the Node persistence layer. The project document is deliberately
   data-only: renderers and exporters consume it, but executable code still runs only in a sandbox. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyProject = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var SCHEMA_VERSION = 1;
  var TYPES = ['website', 'funnel', 'application', 'design-system', 'blueprint'];
  var VISIBILITY = ['private', 'link'];
  var LIMITS = { name: 80, description: 400, pages: 100, blocks: 500, assets: 500, dependencies: 100, text: 20000 };
  var ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/;

  function ProjectError(message, field) {
    var e = new Error(message); e.name = 'ProjectValidationError'; e.field = field || null; return e;
  }
  function plain(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
    if (!Object.getPrototypeOf) return true;
    var proto = Object.getPrototypeOf(value);
    return proto === Object.prototype || proto === null;
  }
  function text(value, max, field, required) {
    var out = String(value == null ? '' : value).replace(/\s+/g, ' ').trim();
    if (required && !out) throw ProjectError(field + ' is required.', field);
    if (out.length > max) throw ProjectError(field + ' must be ' + max + ' characters or fewer.', field);
    return out;
  }
  function id(value, field) {
    var out = String(value == null ? '' : value);
    if (!ID.test(out)) throw ProjectError(field + ' must use letters, numbers, underscores or hyphens.', field);
    return out;
  }
  function copy(value) { return JSON.parse(JSON.stringify(value)); }
  function assertSafeJson(value, field, seen) {
    if (value == null || typeof value === 'string' || typeof value === 'boolean' || (typeof value === 'number' && isFinite(value))) return;
    if (typeof value !== 'object') throw ProjectError(field + ' must contain JSON data only.', field);
    seen = seen || [];
    if (seen.indexOf(value) !== -1) throw ProjectError(field + ' cannot contain circular data.', field);
    seen.push(value);
    Object.keys(value).forEach(function (key) {
      if (key === '__proto__' || key === 'prototype' || key === 'constructor') throw ProjectError(field + ' contains an unsafe key.', field);
      assertSafeJson(value[key], field, seen);
    });
    seen.pop();
  }
  function safeObject(value, field) {
    if (value == null) return {};
    if (!plain(value)) throw ProjectError(field + ' must be an object.', field);
    assertSafeJson(value, field);
    var encoded = JSON.stringify(value);
    if (encoded.length > LIMITS.text) throw ProjectError(field + ' is too large.', field);
    return copy(value);
  }
  function list(value, limit, field) {
    if (value == null) return [];
    if (!Array.isArray(value)) throw ProjectError(field + ' must be a list.', field);
    if (value.length > limit) throw ProjectError(field + ' can contain at most ' + limit + ' entries.', field);
    return value;
  }
  function cleanBlock(block, pageIndex, blockIndex) {
    var base = 'pages[' + pageIndex + '].blocks[' + blockIndex + ']';
    if (!plain(block)) throw ProjectError(base + ' must be an object.', base);
    return {
      id: id(block.id, base + '.id'),
      resourceId: block.resourceId == null ? null : id(block.resourceId, base + '.resourceId'),
      kind: text(block.kind || 'component', 40, base + '.kind', true),
      content: safeObject(block.content, base + '.content'),
      customization: safeObject(block.customization, base + '.customization'),
      responsive: safeObject(block.responsive, base + '.responsive'),
      motion: safeObject(block.motion, base + '.motion'),
      dependencies: list(block.dependencies, LIMITS.dependencies, base + '.dependencies').map(function (x, i) { return id(x, base + '.dependencies[' + i + ']'); })
    };
  }
  function cleanPage(page, index) {
    var base = 'pages[' + index + ']';
    if (!plain(page)) throw ProjectError(base + ' must be an object.', base);
    var blocks = list(page.blocks, LIMITS.blocks, base + '.blocks');
    return {
      id: id(page.id, base + '.id'),
      name: text(page.name, LIMITS.name, base + '.name', true),
      slug: text(page.slug || '/', 160, base + '.slug', true),
      blocks: blocks.map(function (block, i) { return cleanBlock(block, index, i); }),
      settings: safeObject(page.settings, base + '.settings')
    };
  }
  function cleanAsset(asset, index) {
    var base = 'assets[' + index + ']';
    if (!plain(asset)) throw ProjectError(base + ' must be an object.', base);
    return { id: id(asset.id, base + '.id'), name: text(asset.name, LIMITS.name, base + '.name', true), type: text(asset.type, 80, base + '.type', true), source: text(asset.source, LIMITS.text, base + '.source', true), meta: safeObject(asset.meta, base + '.meta') };
  }
  function cleanDependency(dep, index) {
    var base = 'dependencies[' + index + ']';
    if (!plain(dep)) throw ProjectError(base + ' must be an object.', base);
    return { id: id(dep.id, base + '.id'), version: text(dep.version || '', 80, base + '.version', false), source: text(dep.source || 'codely', 80, base + '.source', true) };
  }
  function unique(records, field) {
    var seen = {};
    records.forEach(function (record) { if (seen[record.id]) throw ProjectError('Duplicate id "' + record.id + '" in ' + field + '.', field); seen[record.id] = true; });
  }

  function normalize(input) {
    input = input || {};
    if (!plain(input)) throw ProjectError('Project must be an object.', 'project');
    if (input.schemaVersion != null && input.schemaVersion !== SCHEMA_VERSION) throw ProjectError('Unsupported project schema version.', 'schemaVersion');
    var type = input.type == null ? 'website' : input.type;
    var visibility = input.visibility == null ? 'private' : input.visibility;
    if (TYPES.indexOf(type) === -1) throw ProjectError('Unsupported project type.', 'type');
    if (VISIBILITY.indexOf(visibility) === -1) throw ProjectError('Visibility must be private or link.', 'visibility');
    var pages = list(input.pages, LIMITS.pages, 'pages').map(cleanPage);
    var assets = list(input.assets, LIMITS.assets, 'assets').map(cleanAsset);
    var dependencies = list(input.dependencies, LIMITS.dependencies, 'dependencies').map(cleanDependency);
    unique(pages, 'pages'); unique(assets, 'assets'); unique(dependencies, 'dependencies');
    pages.forEach(function (page) { unique(page.blocks, 'page ' + page.id + ' blocks'); });
    return {
      schemaVersion: SCHEMA_VERSION,
      name: text(input.name, LIMITS.name, 'name', true),
      description: text(input.description || '', LIMITS.description, 'description', false),
      type: type,
      visibility: visibility,
      pages: pages,
      designSystem: safeObject(input.designSystem, 'designSystem'),
      assets: assets,
      dependencies: dependencies,
      settings: safeObject(input.settings, 'settings')
    };
  }

  function validate(input) { try { return { ok: true, value: normalize(input), errors: [] }; } catch (e) { return { ok: false, value: null, errors: [{ field: e.field || null, message: e.message }] }; } }
  function blank(name, pageId) {
    return normalize({ name: name || 'Untitled project', pages: [{ id: pageId || 'home', name: 'Home', slug: '/', blocks: [], settings: {} }] });
  }

  return { SCHEMA_VERSION: SCHEMA_VERSION, TYPES: TYPES, VISIBILITY: VISIBILITY, LIMITS: LIMITS, normalize: normalize, validate: validate, blank: blank, copy: copy };
});
