/* Unified registry of approved public Codely resources.
   This module only reads version-controlled product sources. It never reads .data, .env,
   user projects or drafts. Invalid source records are reported and excluded. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const SmartBlock = require('../../core/smart-block.js');
const C2050 = require('../../core/c2050.js');

const TYPES = [
  '3d-scene', 'animation', 'background', 'component', 'design-system', 'documentation',
  'funnel-kit', 'gradient', 'product', 'prompt', 'shader', 'smart-block', 'template',
  'website-kit'
];
const STATUSES = ['blueprint', 'documented', 'published', 'validated'];
const ID = /^[a-z0-9-]{2,120}$/;
const KEY = /^[a-z0-9-]+:[a-z0-9-]{2,120}$/;
const RELATION = /^[a-z][a-z-]{1,39}$/;

function hash(value) { return crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex').slice(0, 16); }
function list(value) { return Array.isArray(value) ? value : []; }
function text(value, max, field, required) {
  const out = String(value == null ? '' : value).replace(/[\u0000-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim();
  if (required && !out) throw new Error(field + ' is required');
  if (out.length > max) throw new Error(field + ' is too long');
  return out;
}
function textList(value, maxItems, maxLength, field) {
  if (!Array.isArray(value)) throw new Error(field + ' must be an array');
  if (value.length > maxItems) throw new Error(field + ' has too many entries');
  return value.map(function (item, index) { return text(item, maxLength, field + '[' + index + ']', true); });
}
function sourcePath(value) {
  const out = text(value, 240, 'source', true).replace(/\\/g, '/');
  if (out[0] === '/' || out.indexOf('../') !== -1 || !/^[A-Za-z0-9_./-]+$/.test(out)) throw new Error('source must be a repository-relative path');
  return out;
}
function normalize(record) {
  if (!record || typeof record !== 'object' || Array.isArray(record)) throw new Error('resource must be an object');
  const type = text(record.type, 40, 'type', true), id = text(record.id, 80, 'id', true);
  if (TYPES.indexOf(type) === -1) throw new Error('unknown resource type ' + type);
  if (!ID.test(id)) throw new Error('invalid resource id ' + id);
  const status = text(record.status, 20, 'status', true);
  if (STATUSES.indexOf(status) === -1) throw new Error('unknown resource status ' + status);
  const href = text(record.href || '', 240, 'href', false);
  if (href && href[0] !== '#') throw new Error('href must be a Codely hash route');
  const relations = list(record.relations).map(function (relation, index) {
    const relationType = text(relation && relation.type, 40, 'relations[' + index + '].type', true);
    const target = text(relation && relation.target, 160, 'relations[' + index + '].target', true);
    if (!RELATION.test(relationType)) throw new Error('invalid relation type ' + relationType);
    if (!KEY.test(target)) throw new Error('invalid relation target ' + target);
    return { type: relationType, target: target };
  });
  const out = {
    key: type + ':' + id,
    id: id,
    type: type,
    name: text(record.name, 120, 'name', true),
    summary: text(record.summary, 500, 'summary', true),
    status: status,
    source: sourcePath(record.source),
    href: href,
    tags: textList(record.tags || [], 50, 80, 'tags'),
    platforms: textList(record.platforms || [], 50, 80, 'platforms'),
    capabilities: textList(record.capabilities || [], 50, 500, 'capabilities'),
    limitations: textList(record.limitations || [], 50, 500, 'limitations'),
    relations: relations,
    metadata: record.metadata && typeof record.metadata === 'object' && !Array.isArray(record.metadata) ? JSON.parse(JSON.stringify(record.metadata)) : {}
  };
  out.hash = hash(out);
  return out;
}

function loadC2050(root) {
  const files = [
    'codely2050/src/universes.js',
    'codely2050/src/experiences-flagship.js',
    'codely2050/src/experiences-concepts-1.js',
    'codely2050/src/experiences-concepts-2.js'
  ];
  const context = { window: {} }, sourceById = {};
  vm.createContext(context);
  files.forEach(function (file) {
    const before = list(context.window.C2050_EXPERIENCES).length;
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file, timeout: 1000 });
    list(context.window.C2050_EXPERIENCES).slice(before).forEach(function (experience) { sourceById[experience.id] = file; });
  });
  return { universes: list(context.window.C2050_UNIVERSES), experiences: list(context.window.C2050_EXPERIENCES), sourceById: sourceById };
}

function build(rootDirectory, input) {
  const root = path.resolve(rootDirectory), diagnostics = [], records = [], seen = {};
  input = input || {};
  function add(record) {
    try {
      const clean = normalize(record);
      if (seen[clean.key]) throw new Error('duplicate resource key ' + clean.key);
      if (!fs.existsSync(path.join(root, clean.source))) throw new Error('source file does not exist: ' + clean.source);
      seen[clean.key] = clean;
      records.push(clean);
    } catch (error) {
      diagnostics.push({ source: record && record.source || 'unknown', key: record && record.type && record.id ? record.type + ':' + record.id : null, message: error.message });
    }
  }

  list(input.components).forEach(function (component) {
    add({
      id: component.id, type: 'component', name: component.name, summary: component.description,
      status: 'published', source: component.sourceFile, href: '#component/' + component.id,
      tags: component.tags, platforms: component.frameworks,
      capabilities: ['source implementation', component.layout + ' layout'].concat(component.isAnimation ? ['motion'] : []).concat(component.isSection ? ['full-width section'] : []),
      limitations: component.size.tailwind ? [] : ['No hand-written Tailwind version is published for this component.'],
      relations: [], metadata: { category: component.category, difficulty: component.difficulty, dependencies: component.dependencies, accessibility: component.accessibility }
    });
  });
  list(input.prompts).forEach(function (prompt) {
    add({
      id: prompt.id, type: 'prompt', name: prompt.title, summary: prompt.summary, status: 'published',
      source: 'content/prompts.js', href: prompt.href, tags: prompt.tags || [], platforms: [],
      capabilities: ['reviewed reusable prompt', 'variable substitution'], limitations: [],
      relations: list(prompt.related).filter(function (id) { return input.componentById && input.componentById[id]; }).map(function (id) { return { type: 'references', target: 'component:' + id }; }),
      metadata: { category: prompt.category, use: prompt.use, variables: list(prompt.variables).map(function (variable) { return variable.key; }) }
    });
  });
  list(input.docs).filter(function (doc) { return doc.kind !== 'prompt'; }).forEach(function (doc) {
    const isProduct = doc.kind === 'product';
    add({
      id: String(doc.id).replace(/^[^:]+:/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase(),
      type: isProduct ? 'product' : 'documentation', name: doc.title, summary: doc.summary || doc.body.slice(0, 300),
      status: 'documented', source: isProduct ? 'data/product-registry.json' : doc.kind === 'lesson' ? 'content/learn.js' : 'server/knowledge/pages.js',
      href: doc.href || '', tags: [doc.kind], platforms: [], capabilities: ['approved platform knowledge'],
      limitations: isProduct && doc.status !== 'functional' ? ['Product registry status: ' + doc.status + '.'] : [], relations: [], metadata: { kind: doc.kind, status: doc.status || null }
    });
  });

  try {
    const examples = require('../../examples/platform-engine-example.js');
    list(examples.definitions).forEach(function (definition) {
      try { SmartBlock.assertDefinition(definition); } catch (error) { diagnostics.push({ source: 'examples/platform-engine-example.js', key: 'smart-block:' + definition.id, message: error.message }); return; }
      const metadata = SmartBlock.metadata(definition);
      add({
        id: metadata.id, type: 'smart-block', name: metadata.name, summary: 'Validated ' + metadata.category + ' Smart Block with typed editable properties and approved HTML rendering.',
        status: 'validated', source: 'examples/platform-engine-example.js', href: '#projects', tags: [metadata.category, 'smart-block'],
        platforms: metadata.exportAdapters, capabilities: ['typed properties', 'targeted editing', 'responsive configuration', 'motion configuration', 'preview and export parity'],
        limitations: metadata.exportAdapters.indexOf('react') === -1 ? ['No React Smart Block renderer is implemented.'] : [], relations: [], metadata: metadata
      });
    });
  } catch (error) {
    diagnostics.push({ source: 'examples/platform-engine-example.js', key: null, message: error.message });
  }

  try {
    const approved = JSON.parse(fs.readFileSync(path.join(root, 'data', 'resource-registry.json'), 'utf8'));
    if (approved.schemaVersion !== 1) throw new Error('unsupported resource registry schema version');
    list(approved.resources).forEach(add);
  } catch (error) {
    diagnostics.push({ source: 'data/resource-registry.json', key: null, message: error.message });
  }

  try {
    const c2050 = loadC2050(root), validation = C2050.validate(c2050.universes, c2050.experiences, {}), invalid = {};
    validation.forEach(function (message) {
      const match = /^experience ([^:]+):/.exec(message);
      if (match) invalid[match[1]] = true;
      diagnostics.push({ source: match && c2050.sourceById[match[1]] || 'codely2050/src', key: match ? 'template:' + match[1] : null, message: message });
    });
    c2050.experiences.filter(function (experience) { return !invalid[experience.id]; }).forEach(function (experience) {
      const source = c2050.sourceById[experience.id], relations = [];
      list(experience.related && experience.related.experiences).forEach(function (id) { if (!invalid[id]) relations.push({ type: 'related-to', target: 'template:' + id }); });
      list(experience.related && experience.related.components).forEach(function (id) { if (input.componentById && input.componentById[id]) relations.push({ type: 'uses', target: 'component:' + id }); });
      if (experience.is3D && experience.scene) relations.push({ type: 'specifies', target: '3d-scene:' + experience.id + '-scene' });
      if (list(experience.render).indexOf('webgl') !== -1) relations.push({ type: 'specifies', target: 'shader:' + experience.id + '-shader' });
      add({
        id: experience.id, type: 'template', name: experience.name, summary: experience.tagline, status: 'blueprint', source: source, href: '',
        tags: list(experience.tags).concat(['codely-2050']), platforms: Object.keys(C2050.FRAMEWORKS),
        capabilities: ['structured creative brief', 'implementation prompt', 'concept preview'].concat(experience.is3D ? ['3D scene specification'] : []),
        limitations: ['Blueprint/specification only; no live demo source is present in this repository branch.'], relations: relations,
        metadata: { universe: experience.universe, industry: experience.industry, purpose: experience.purpose, render: experience.render, complexity: experience.complexity, performance: experience.perf }
      });
      if (experience.is3D && experience.scene) add({
        id: experience.id + '-scene', type: '3d-scene', name: experience.name + ' Scene Specification', summary: text(experience.scene.objects || experience.scene.environment || experience.signature && experience.signature.how, 500, 'scene summary', true),
        status: 'blueprint', source: source, href: '', tags: list(experience.tags).concat(['3d-scene']), platforms: Object.keys(C2050.FRAMEWORKS),
        capabilities: ['scene specification', 'implementation guidance'], limitations: ['Specification only; no executable 3D scene source is published.'],
        relations: [{ type: 'belongs-to', target: 'template:' + experience.id }], metadata: { scene: experience.scene }
      });
      if (list(experience.render).indexOf('webgl') !== -1) add({
        id: experience.id + '-shader', type: 'shader', name: experience.name + ' Shader Specification', summary: text(experience.tech && experience.tech.rendering || experience.signature && experience.signature.how, 500, 'shader summary', true),
        status: 'blueprint', source: source, href: '', tags: list(experience.tags).concat(['shader', 'webgl']), platforms: Object.keys(C2050.FRAMEWORKS),
        capabilities: ['shader specification', 'performance guidance', 'fallback guidance'], limitations: ['Specification only; no executable shader source is published.'],
        relations: [{ type: 'belongs-to', target: 'template:' + experience.id }], metadata: { rendering: experience.tech && experience.tech.rendering, performance: experience.perf }
      });
    });
  } catch (error) {
    diagnostics.push({ source: 'codely2050/src', key: null, message: error.message });
  }

  const byKey = {}; records.forEach(function (record) { byKey[record.key] = record; });
  records.forEach(function (record) {
    record.relations.forEach(function (relation) {
      if (!byKey[relation.target]) diagnostics.push({ source: record.source, key: record.key, message: 'relationship target does not exist: ' + relation.target });
    });
  });
  const inbound = {};
  records.forEach(function (record) { record.relations.forEach(function (relation) { if (byKey[relation.target]) (inbound[relation.target] = inbound[relation.target] || []).push({ type: relation.type, source: record.key }); }); });
  const counts = {}; records.forEach(function (record) { counts[record.type] = (counts[record.type] || 0) + 1; });
  return { schemaVersion: 1, resources: records, byKey: byKey, inbound: inbound, types: counts, diagnostics: diagnostics };
}

module.exports = { TYPES: TYPES, STATUSES: STATUSES, normalize: normalize, build: build, loadC2050: loadC2050 };
