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
     - Codely Studio capabilities, generators and preset collections (core/background.js,
       content/gradient-presets.js, content/background-presets.js, core/motion.js): docs only, never counted as components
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

const SOURCE_PATTERNS = [/^recipes-\d+\.js$/, /^content[\\/](tailwind|learn|prompts)\.js$/, /^data[\\/](product|resource)-registry\.json$/, /^examples[\\/]platform-engine-example\.js$/, /^codely2050[\\/]src[\\/].+\.js$/, /^content[\\/](gradient|background|motion)-presets\.js$/, /^core[\\/](background|gradient|motion)\.js$/, /^app\.js$/, /^lab\.js$/];

/* Codely Studio: evaluate the browser modules in an isolated context (no DOM is touched at load time). */
function loadStudio(root) {
  const files = ['core/color.js', 'core/paint.js', 'core/gradient.js', 'core/bg-engines.js', 'core/background.js', 'core/motion.js', 'content/gradient-presets.js', 'content/background-presets.js'];
  if (!files.every(function (f) { return fs.existsSync(path.join(root, f)); })) return null;
  const ctx = {}; ctx.self = ctx; ctx.window = ctx; ctx.Math = Math; ctx.JSON = JSON;
  vm.createContext(ctx);
  try { files.forEach(function (f) { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f, timeout: 2000 }); }); }
  catch (e) { return null; }
  return { B: ctx.CodelyBackground, G: ctx.CodelyGradient, M: ctx.CodelyMotion || null, gp: ctx.CODELY_GRADIENT_PRESETS || [], gc: ctx.CODELY_GRADIENT_COLLECTIONS || [], bp: ctx.CODELY_BG_PRESETS || [], bc: ctx.CODELY_BG_COLLECTIONS || [] };
}
function studioDocs(root) {
  const S = loadStudio(root); if (!S || !S.B || !S.G) return [];
  const slug = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); };
  const out = [];
  out.push({ id: 'studio:overview', kind: 'studio', title: 'Codely Studio', summary: 'Visual tools to design gradients, backgrounds and motion, then export clean code or images. Runs in the browser without an AI API; saved designs stay in the browser (not official components).', body: 'Tools: Gradient Maker (#create/gradient), Background Maker (#create/background), Motion Studio (#create/motion), Motion Director (#create/director), My designs vault (#create/saved). Exports: CSS, HTML, JavaScript, React, Tailwind (when expressible), CSS variables, SVG (linear, radial, CSS mesh), standalone page, config JSON, PNG, JPEG, WebP up to 4K, Factory draft JSON, Open in Playground. No video or GIF export. Reduced motion respected; canvases pause when hidden.', href: '#create' });
  out.push({ id: 'studio:gradient-maker', kind: 'studio', title: 'Gradient Maker', summary: 'Linear, radial, conic and mesh gradients (plus repeating) with a draggable stop editor, angle wheel, advanced colour picker (HEX, RGB, HSL, HSV, OKLCH, OKLAB, alpha, eyedropper), motion, image-to-gradient and ' + S.gp.length + ' presets.', body: 'Types: ' + S.G.TYPES.join(', ') + '. Styles: ' + Object.keys(S.G.STYLES).map(function (k) { return S.G.STYLES[k]; }).join(', ') + '. Generators: ' + Object.keys(S.G.GEN_KINDS).map(function (k) { return S.G.GEN_KINDS[k]; }).join(', ') + '. Animations: ' + Object.keys(S.G.ANIMS).map(function (k) { return S.G.ANIMS[k]; }).join(', ') + '. Interpolation: ' + S.G.INTERP.join(', ') + ' (baked into sRGB stops). Mesh: layered radial CSS approximation or true canvas point blend. Apply to text, buttons, borders or a Codely component.', href: '#create/gradient' });
  out.push({ id: 'studio:background-maker', kind: 'studio', title: 'Background Maker', summary: S.B.GENS.length + ' generators combined in up to ' + S.B.LIMITS.layers + ' layers (max ' + S.B.LIMITS.canvas + ' canvas layers) with opacity, blend modes, locks, randomizer with seeds, content overlays and a contrast checker.', body: 'Categories: ' + S.B.CATS.map(function (c) { return c[1]; }).join(', ') + '. ' + S.bp.length + ' layered presets in ' + S.bc.length + ' collections.', href: '#create/background' });
  S.B.CATS.forEach(function (c) {
    const gens = S.B.GENS.filter(function (g) { return g.cat === c[0]; });
    out.push({ id: 'studio:generators:' + c[0], kind: 'studio', title: c[1] + ' background generators', summary: gens.length + ' Background Maker generators: ' + gens.map(function (g) { return g.name; }).join(', ') + '.', body: gens.map(function (g) { return g.name + ' (' + g.method + (g.anim ? ', animated' : '') + (g.inter ? ', interactive' : '') + '): ' + g.desc; }).join(' '), href: '#create/background?tab=add' });
  });
  S.gc.forEach(function (c) { const list = S.gp.filter(function (p) { return p.cat === c; }); out.push({ id: 'studio:gradient-presets:' + slug(c), kind: 'studio', title: c + ' gradient presets', summary: list.length + ' Gradient Maker presets: ' + list.map(function (p) { return p.n; }).join(', ') + '.', body: list.map(function (p) { return p.n + ' ' + p.t + ' ' + p.s.join(' '); }).join(' '), href: '#create/gradient?tab=presets' }); });
  S.bc.forEach(function (c) { const list = S.bp.filter(function (p) { return p.col === c; }); out.push({ id: 'studio:background-presets:' + slug(c), kind: 'studio', title: c + ' background presets', summary: list.length + ' Background Maker presets: ' + list.map(function (p) { return p.n; }).join(', ') + '.', body: list.map(function (p) { return p.n + ': ' + p.l.map(function (l) { return S.B.BY[l[0]] ? S.B.BY[l[0]].name : l[0]; }).join(' + '); }).join('. '), href: '#create/background?tab=presets' }); });
  if (S.M) {
    out.push({ id: 'studio:motion-studio', kind: 'studio', title: 'Motion Studio', summary: S.M.PRESETS.length + ' motion presets with a visual timeline, keyframe editor and live preview. Export CSS animations, CSS transitions, Web Animations API JavaScript, or standalone HTML. Every preset respects prefers-reduced-motion.', body: 'Triggers: ' + S.M.TRIGGERS.join(', ') + '. Categories: ' + S.M.CATS.map(function (c) { return c[1]; }).join(', ') + '. Scenes: ' + Object.keys(S.M.SCENES).join(', ') + '. Generators: ' + Object.keys(S.M.GENS).join(', ') + '. Easings: ' + Object.keys(S.M.EASINGS).join(', ') + '. Export formats: CSS animations, CSS transitions, Web Animations API JavaScript, standalone HTML page, config JSON.', href: '#create/motion' });
    out.push({ id: 'studio:motion-director', kind: 'studio', title: 'Motion Director', summary: S.M.PROFILES.length + ' motion personality profiles that generate a complete motion system: CSS tokens, a reveal and parallax runtime, page transitions via View Transitions, and a Markdown guide.', body: 'Profiles: ' + S.M.PROFILES.map(function (p) { return p.n; }).join(', ') + '. Reveals: ' + Object.keys(S.M.REVEALS).join(', ') + '. Hero choreographies: ' + Object.keys(S.M.HEROES).join(', ') + '. Hover styles: ' + Object.keys(S.M.HOVERS).join(', ') + '. Page transitions: ' + Object.keys(S.M.PAGE_KINDS).join(', ') + '.', href: '#create/director' });
    S.M.CATS.forEach(function (c) {
      const list = S.M.PRESETS.filter(function (p) { return p.cat === c[0]; });
      if (list.length) out.push({ id: 'studio:motion-presets:' + c[0], kind: 'studio', title: c[1] + ' motion presets', summary: list.length + ' Motion Studio presets: ' + list.map(function (p) { return p.n; }).join(', ') + '.', body: list.map(function (p) { return p.n + ': ' + p.desc; }).join(' '), href: '#create/motion?tab=presets' });
    });
  }
  return out;
}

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
  studioDocs(root).forEach(function (d) { docs.push(d); });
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
    studioDocs: docs.filter(function (d) { return d.kind === 'studio'; }).length,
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
