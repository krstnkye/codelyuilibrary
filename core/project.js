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
  var LIMITS = { name: 80, description: 400, pages: 100, blocks: 500, assets: 500, dependencies: 100, forms: 100, fields: 100, text: 20000, source: 400000, project: 900000 };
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
  function rawText(value, max, field, required) {
    var out = String(value == null ? '' : value);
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
      variant: text(block.variant || 'default', 80, base + '.variant', true),
      content: safeObject(block.content, base + '.content'),
      design: safeObject(block.design, base + '.design'),
      layout: safeObject(block.layout, base + '.layout'),
      customization: safeObject(block.customization, base + '.customization'),
      responsive: safeObject(block.responsive, base + '.responsive'),
      motion: safeObject(block.motion, base + '.motion'),
      editable: list(block.editable, 100, base + '.editable').map(function (x, i) { return text(x, 120, base + '.editable[' + i + ']', true); }),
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
      layout: safeObject(page.layout, base + '.layout'),
      settings: safeObject(page.settings, base + '.settings')
    };
  }
  function cleanAsset(asset, index) {
    var base = 'assets[' + index + ']';
    if (!plain(asset)) throw ProjectError(base + ' must be an object.', base);
    return { id: id(asset.id, base + '.id'), name: text(asset.name, LIMITS.name, base + '.name', true), type: text(asset.type, 80, base + '.type', true), source: rawText(asset.source, LIMITS.source, base + '.source', true), meta: safeObject(asset.meta, base + '.meta') };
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
  function cleanFormField(field, formIndex, fieldIndex) {
    var base = 'forms[' + formIndex + '].fields[' + fieldIndex + ']';
    if (!plain(field)) throw ProjectError(base + ' must be an object.', base);
    var type = field.type || 'text';
    if (['text', 'email', 'tel', 'number', 'textarea', 'select', 'checkbox'].indexOf(type) === -1) throw ProjectError('Unsupported form field type.', base + '.type');
    var inputValidation = field.validation || {}, validation = {};
    if (!plain(inputValidation)) throw ProjectError(base + '.validation must be an object.', base + '.validation');
    ['minLength', 'maxLength'].forEach(function (key) { if (inputValidation[key] != null) { var n = Math.floor(Number(inputValidation[key])); if (!isFinite(n) || n < 0 || n > 10000) throw ProjectError(base + '.validation.' + key + ' is invalid.', base + '.validation.' + key); validation[key] = n; } });
    ['min', 'max'].forEach(function (key) { if (inputValidation[key] != null) { var n = Number(inputValidation[key]); if (!isFinite(n)) throw ProjectError(base + '.validation.' + key + ' is invalid.', base + '.validation.' + key); validation[key] = n; } });
    if (inputValidation.pattern != null) { var pattern = rawText(inputValidation.pattern, 120, base + '.validation.pattern', true); try { new RegExp(pattern); } catch (e) { throw ProjectError(base + '.validation.pattern is not a valid expression.', base + '.validation.pattern'); } validation.pattern = pattern; }
    var options = list(field.options, 100, base + '.options').map(function (x, i) { return text(x, 120, base + '.options[' + i + ']', true); });
    if (type === 'select' && !options.length) throw ProjectError(base + ' select fields require options.', base + '.options');
    return { id: id(field.id, base + '.id'), label: text(field.label, LIMITS.name, base + '.label', true), type: type, required: !!field.required, options: options, validation: validation };
  }
  function cleanForm(form, index) {
    var base = 'forms[' + index + ']';
    if (!plain(form)) throw ProjectError(base + ' must be an object.', base);
    var fields = list(form.fields, LIMITS.fields, base + '.fields').map(function (field, i) { return cleanFormField(field, index, i); });
    unique(fields, base + '.fields');
    var submit = plain(form.submit) ? form.submit : {}, mode = submit.mode || 'none';
    if (['none', 'endpoint'].indexOf(mode) === -1) throw ProjectError('Form submit mode must be none or endpoint.', base + '.submit.mode');
    if (mode === 'endpoint' && !submit.endpointId) throw ProjectError('Endpoint forms require an authorized endpointId.', base + '.submit.endpointId');
    return {
      id: id(form.id, base + '.id'), name: text(form.name, LIMITS.name, base + '.name', true), fields: fields,
      submit: { mode: mode, endpointId: submit.endpointId == null ? null : id(submit.endpointId, base + '.submit.endpointId'), successPageId: submit.successPageId == null ? null : id(submit.successPageId, base + '.submit.successPageId') },
      privacy: { consentText: text(form.privacy && form.privacy.consentText || '', 1000, base + '.privacy.consentText', false), retentionDays: Math.max(0, Math.min(3650, Math.floor(Number(form.privacy && form.privacy.retentionDays) || 0))) }
    };
  }
  function cleanFunnel(funnel) {
    if (funnel == null) return null;
    if (!plain(funnel)) throw ProjectError('funnel must be an object.', 'funnel');
    var steps = list(funnel.steps, LIMITS.pages, 'funnel.steps').map(function (step, index) {
      var base = 'funnel.steps[' + index + ']';
      if (!plain(step)) throw ProjectError(base + ' must be an object.', base);
      return { id: id(step.id, base + '.id'), pageId: id(step.pageId, base + '.pageId'), nextStepId: step.nextStepId == null ? null : id(step.nextStepId, base + '.nextStepId') };
    });
    unique(steps, 'funnel.steps');
    return { entryStepId: id(funnel.entryStepId, 'funnel.entryStepId'), steps: steps };
  }
  /* Design Genome layers (motion, type, surfaces, responsive) and Brand Kit inheritance are optional
     and additive. Without core/design-genome.js they are simply not stored, as before. */
  function genomeApi() {
    if (typeof module === 'object' && module.exports && typeof require === 'function') { try { return require('./design-genome.js'); } catch (e) { return null; } }
    return typeof self !== 'undefined' && self.CodelyGenome ? self.CodelyGenome : null;
  }
  function cleanDesignSystem(value) {
    if (value == null || plain(value) && !Object.keys(value).length) return {};
    if (!plain(value)) throw ProjectError('designSystem must be an object.', 'designSystem');
    var colors = {}, fonts = {}, inputColors = value.colors || {}, inputFonts = value.fonts || {};
    if (!plain(inputColors) || !plain(inputFonts)) throw ProjectError('Design system colours and fonts must be objects.', 'designSystem');
    Object.keys(inputColors).forEach(function (key) {
      if (!/^[A-Za-z][A-Za-z0-9_-]{0,39}$/.test(key) || !/^#[0-9a-fA-F]{6}$/.test(inputColors[key])) throw ProjectError('Design colour ' + key + ' must be a 6-digit hex value.', 'designSystem.colors.' + key);
      colors[key] = String(inputColors[key]).toUpperCase();
    });
    Object.keys(inputFonts).forEach(function (key) {
      if (!/^(heading|body|code)$/.test(key)) throw ProjectError('Unsupported design font role ' + key + '.', 'designSystem.fonts.' + key);
      fonts[key] = String(inputFonts[key] || '').replace(/[^A-Za-z0-9 -]/g, '').slice(0, 60);
    });
    var radius = Number(value.radius); if (!isFinite(radius)) radius = 12;
    var out = {
      name: text(value.name || 'Project design system', LIMITS.name, 'designSystem.name', true), colors: colors, fonts: fonts,
      radius: Math.max(0, Math.min(40, Math.round(radius))), spacing: ['compact', 'comfortable', 'spacious'].indexOf(value.spacing) === -1 ? 'comfortable' : value.spacing,
      shadow: ['none', 'soft', 'strong', 'glow'].indexOf(value.shadow) === -1 ? 'soft' : value.shadow, mode: ['dark', 'light', 'both'].indexOf(value.mode) === -1 ? 'dark' : value.mode
    };
    if (value.direction != null) out.direction = text(String(value.direction), 80, 'designSystem.direction', false);
    var md = Number(value.motionDuration); if (isFinite(md) && md > 0) out.motionDuration = Math.max(0, Math.min(10000, Math.round(md)));
    if (typeof value.motionEasing === 'string' && value.motionEasing) out.motionEasing = text(value.motionEasing, 120, 'designSystem.motionEasing', false);
    var G = genomeApi();
    if (G) {
      var layers = G.cleanLayers(value).layers;
      Object.keys(layers).forEach(function (k) { out[k] = layers[k]; });
      var inh = value.inherits != null ? G.cleanInherits(value.inherits) : null;
      if (inh) out.inherits = inh;
    }
    return out;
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
    var forms = list(input.forms, LIMITS.forms, 'forms').map(cleanForm);
    unique(pages, 'pages'); unique(assets, 'assets'); unique(dependencies, 'dependencies'); unique(forms, 'forms');
    pages.forEach(function (page) { unique(page.blocks, 'page ' + page.id + ' blocks'); });
    var out = {
      schemaVersion: SCHEMA_VERSION,
      name: text(input.name, LIMITS.name, 'name', true),
      description: text(input.description || '', LIMITS.description, 'description', false),
      type: type,
      visibility: visibility,
      pages: pages,
      designSystem: cleanDesignSystem(input.designSystem),
      assets: assets,
      dependencies: dependencies,
      forms: forms,
      funnel: cleanFunnel(input.funnel),
      settings: safeObject(input.settings, 'settings')
    };
    if (JSON.stringify(out).length > LIMITS.project) throw ProjectError('Project is too large.', 'project');
    return out;
  }

  function validate(input) { try { return { ok: true, value: normalize(input), errors: [] }; } catch (e) { return { ok: false, value: null, errors: [{ field: e.field || null, message: e.message }] }; } }
  function blank(name, pageId) {
    return normalize({ name: name || 'Untitled project', pages: [{ id: pageId || 'home', name: 'Home', slug: '/', blocks: [], settings: {} }] });
  }

  function safeId(value, fallback) {
    var out = String(value || fallback || 'item').replace(/[^A-Za-z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
    return ID.test(out) ? out : String(fallback || 'item');
  }
  /* Explicit, additive migration from the existing local project shape. The caller keeps the local
     record until the migrated server copy is confirmed, so a failed migration cannot lose data. */
  function migrate(input) {
    if (!plain(input)) throw ProjectError('Project must be an object.', 'project');
    if (input.schemaVersion === SCHEMA_VERSION || Array.isArray(input.pages)) return normalize(input);
    if (!Array.isArray(input.items)) throw ProjectError('Unsupported legacy project format.', 'project');
    var assets = [], blocks = [], used = {};
    function uniqueId(value, fallback) { var base = safeId(value, fallback), next = base, n = 1; while (used[next]) { n++; next = base.slice(0, 74) + '-' + n; } used[next] = true; return next; }
    input.items.forEach(function (item, index) {
      var blockId = uniqueId(item.id, 'block-' + (index + 1));
      var resourceId = item.componentId && ID.test(item.componentId) ? item.componentId : null;
      var content = { name: String(item.name || 'Untitled component').slice(0, LIMITS.name) };
      if (!resourceId) {
        var currentId = uniqueId('asset-' + blockId, 'asset-' + (index + 1));
        assets.push({ id: currentId, name: content.name + ' code', type: 'codely/code-bundle', source: JSON.stringify(item.code || {}), meta: { source: item.source || 'local' } });
        content.assetId = currentId;
      }
      blocks.push({ id: blockId, resourceId: resourceId, kind: resourceId ? 'component' : 'legacy-code', content: content, variant: 'default' });
    });
    return normalize({
      name: input.name || 'Migrated project', description: input.description || '', visibility: input.visibility || 'private', type: 'website',
      pages: [{ id: 'home', name: 'Home', slug: '/', blocks: blocks }], assets: assets,
      settings: { migratedFrom: 'codely-ws-v1', legacyProjectId: input.id || null, legacyBrandKitId: typeof input.brandKit === 'string' ? input.brandKit : null }
    });
  }

  return { SCHEMA_VERSION: SCHEMA_VERSION, TYPES: TYPES, VISIBILITY: VISIBILITY, LIMITS: LIMITS, normalize: normalize, validate: validate, migrate: migrate, blank: blank, copy: copy };
});
