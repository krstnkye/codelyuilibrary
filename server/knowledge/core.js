/* Codely Knowledge Core: Codely's platform memory.
   Built only from approved, public sources in this repository:
     - published component recipes (recipes-N.js), through the same loader the Component Factory
       uses (tools/lib/registry.js) and the same record builder the browser uses (core/registry.js),
       so component IDs match the app's #component/<id> routes exactly
     - hand-written Tailwind versions (content/tailwind.js)
     - lessons (content/learn.js)
     - the product registry (data/product-registry.json)
     - the map of Codely pages (server/knowledge/pages.js)
     - the approved resource registry, validated Smart Block examples and valid Codely 2050 blueprints
   Never read: .env, server code, git data, factory/drafts (unapproved), user data.
   The knowledge is rebuilt automatically when any of those files change (see createKnowledge). */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');
const { loadRegistry } = require('../../tools/lib/registry.js');
const Registry = require('../../core/registry.js');
const { PAGES } = require('./pages.js');
const Search = require('./search.js');
const Resources = require('./resources.js');

const SOURCE_PATTERNS = [/^recipes-\d+\.js$/, /^content[\\/](tailwind|learn|prompts)\.js$/, /^data[\\/](product|resource)-registry\.json$/, /^examples[\\/]platform-engine-example\.js$/, /^codely2050[\\/]src[\\/].+\.js$/, /^app\.js$/, /^lab\.js$/];

function hash(s) { return crypto.createHash('sha256').update(s).digest('hex').slice(0, 16); }

function loadLessons(root) {
  const file = path.join(root, 'content', 'learn.js');
  if (!fs.existsSync(file)) return [];
  const ctx = { window: {} }; ctx.self = ctx.window;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: 'content/learn.js' });
  return ctx.window.CODELY_LESSONS || [];
}
/* Codely Prompts: only the reviewed registry in content/prompts.js (never AI drafts). */
function loadPrompts(root) {
  const file = path.join(root, 'content', 'prompts.js');
  if (!fs.existsSync(file)) return [];
  const ctx = { window: {} }; ctx.self = ctx.window;
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: 'content/prompts.js' });
  return JSON.parse(JSON.stringify(ctx.window.CODELY_PROMPTS || []));
}
function loadProducts(root) {
  try { return JSON.parse(fs.readFileSync(path.join(root, 'data', 'product-registry.json'), 'utf8')).products || []; } catch (e) { return []; }
}
function sourceFiles(root) {
  const files = fs.readdirSync(root).filter(function (n) { return /^recipes-\d+\.js$/.test(n); });
  return files.concat(['app.js', 'lab.js', path.join('content', 'tailwind.js'), path.join('content', 'learn.js'), path.join('content', 'prompts.js'), path.join('data', 'product-registry.json'), path.join('data', 'resource-registry.json'), path.join('examples', 'platform-engine-example.js'), path.join('codely2050', 'src', 'universes.js'), path.join('codely2050', 'src', 'experiences-flagship.js'), path.join('codely2050', 'src', 'experiences-concepts-1.js'), path.join('codely2050', 'src', 'experiences-concepts-2.js')])
    .filter(function (f) { return fs.existsSync(path.join(root, f)); });
}
function fingerprint(root) {
  return sourceFiles(root).map(function (f) { const s = fs.statSync(path.join(root, f)); return f + ':' + s.size + ':' + s.mtimeMs; }).join('|');
}

/* Builds the full knowledge snapshot. */
function buildKnowledge(rootDirectory) {
  const root = path.resolve(rootDirectory);
  const loaded = loadRegistry(root);
  try { require('../../content/tailwind.js').attach(loaded.recipes); } catch (e) { /* Tailwind file is optional */ }
  const catNames = {}, a11y = {};
  loaded.categories.forEach(function (c) { catNames[c.k] = c.n; if (c.a11y) a11y[c.k] = c.a11y; });
  const reg = Registry.build(loaded.recipes, { catNames: catNames, a11y: a11y });

  const components = reg.list.map(function (r) {
    const src = (r.code.html || '') + '\n/*css*/\n' + (r.code.css || '') + '\n/*js*/\n' + (r.code.js || '') + '\n/*tw*/\n' + (r.code.tailwind || '');
    return {
      id: r.id, name: r.name, description: r.description, category: r.category, categoryName: r.categoryName,
      group: r.group, groupName: r.groupName, tags: r.tags, difficulty: r.difficulty, frameworks: r.frameworks,
      dependencies: r.dependencies.map(function (d) { return d.name; }), layout: r.layout, isSection: r.isSection,
      isAnimation: r.isAnimation, accessibility: r.accessibility, compat: r.compat.baseline,
      order: r.order,
      sourceFile: r.raw.__sourceFile || '', addedAt: r.createdAt, updatedAt: r.updatedAt,
      size: { html: (r.code.html || '').length, css: (r.code.css || '').length, js: (r.code.js || '').length, tailwind: (r.code.tailwind || '').length },
      hash: hash(src), status: 'published'
    };
  });
  const sources = {};
  reg.list.forEach(function (r) { sources[r.id] = { html: r.code.html || '', css: r.code.css || '', js: r.code.js || '', tailwind: r.code.tailwind || '' }; });

  const counts = {};
  components.forEach(function (c) { counts[c.category] = (counts[c.category] || 0) + 1; });
  const categories = loaded.categories.filter(function (c) { return counts[c.k]; }).map(function (c) {
    return { id: c.k, name: c.n, count: counts[c.k], accessibility: c.a11y || '' };
  });

  const docs = [];
  loadLessons(root).forEach(function (l) {
    const body = (l.sections || []).map(function (s) { return [s.h].concat(s.p || [], s.list || [], s.tip ? [s.tip] : []).join(' '); }).join(' ');
    docs.push({ id: 'lesson:' + l.slug, kind: 'lesson', title: l.title, summary: l.summary || '', body: body, href: '#learn/' + l.slug, level: l.level || '', related: l.related || [] });
  });
  loadProducts(root).forEach(function (p) {
    docs.push({ id: 'product:' + p.id, kind: 'product', title: p.name, summary: p.purpose + ' Status: ' + p.status + '.', body: (p.surfaces || []).join(', '), href: p.route ? p.route.replace(/\/:.*$/, '') : '', status: p.status });
  });
  const prompts = loadPrompts(root).map(function (p) { return Object.assign({ status: 'published' }, p, { href: '#prompts/' + p.id, hash: hash(p.prompt) }); });
  prompts.forEach(function (p) {
    docs.push({ id: 'prompt:' + p.id, kind: 'prompt', title: p.title, summary: p.summary, body: [p.category, p.use, (p.tags || []).join(' '), p.prompt].join(' '), href: p.href });
  });
  PAGES.forEach(function (p) { docs.push({ id: 'page:' + p.href, kind: 'page', title: p.title, summary: p.summary, body: p.keywords || '', href: p.href }); });

  const componentById = {};
  components.forEach(function (component) { componentById[component.id] = component; });
  const resourceRegistry = Resources.build(root, { components: components, componentById: componentById, prompts: prompts, docs: docs });

  const stats = {
    components: components.length,
    categories: categories.length,
    animated: components.filter(function (c) { return c.isAnimation; }).length,
    sections: components.filter(function (c) { return c.isSection; }).length,
    withTailwind: components.filter(function (c) { return c.frameworks.indexOf('tailwind') !== -1; }).length,
    withJavaScript: components.filter(function (c) { return c.size.js > 0; }).length,
    lessons: docs.filter(function (d) { return d.kind === 'lesson'; }).length,
    prompts: prompts.length,
    resources: resourceRegistry.resources.length,
    resourceTypes: resourceRegistry.types,
    resourceDiagnostics: resourceRegistry.diagnostics.length,
    frameworks: ['html', 'react', 'tsx', 'next', 'tailwind', 'systeme'].map(function (f) { return { id: f, count: components.filter(function (c) { return c.frameworks.indexOf(f) !== -1; }).length }; })
  };
  const k = { builtAt: new Date().toISOString(), components: components, byId: {}, categories: categories, docs: docs, stats: stats, sources: sources, prompts: prompts, promptById: {}, resources: resourceRegistry.resources, resourceByKey: resourceRegistry.byKey, resourceInbound: resourceRegistry.inbound, resourceDiagnostics: resourceRegistry.diagnostics };
  components.forEach(function (c) { k.byId[c.id] = c; });
  prompts.forEach(function (p) { k.promptById[p.id] = p; });
  k.componentIndex = Search.indexComponents(components, sources);
  k.docIndex = Search.indexDocs(docs);
  k.resourceIndex = Search.indexResources(k.resources);
  return k;
}

/* Live knowledge for the server: rebuilt when a source file changes (checked at most every 3 s). */
function createKnowledge(rootDirectory, opts) {
  opts = opts || {};
  const root = path.resolve(rootDirectory);
  let current = null, print = '', checkedAt = 0, error = null;
  function get() {
    const now = Date.now();
    if (current && now - checkedAt < (opts.checkMs || 3000)) return current;
    checkedAt = now;
    let fp = '';
    try { fp = fingerprint(root); } catch (e) { return current; }
    if (!current || fp !== print) {
      try { current = buildKnowledge(root); print = fp; error = null; } catch (e) { error = e; if (!current) throw e; console.error('[knowledge] rebuild failed, keeping the previous version:', e.message); }
    }
    return current;
  }
  return { get: get, lastError: function () { return error; } };
}

module.exports = { buildKnowledge: buildKnowledge, createKnowledge: createKnowledge, SOURCE_PATTERNS: SOURCE_PATTERNS };
