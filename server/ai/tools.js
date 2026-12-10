/* Codely AI agent tools. Every tool runs a real lookup in Codely Knowledge Core.
   All tools here are READ-ONLY: they cannot change components, the registry, the Factory, files,
   projects or settings. Actions that change user data (save to project, open Playground, remix)
   are offered to the user as buttons in the chat and run in the browser, only when the user clicks.
   Arguments from the model are validated against each tool's schema before anything runs. */
'use strict';
const Search = require('../knowledge/search.js');
const Resources = require('../knowledge/resources.js');
const Prompts = require('../../core/prompts.js');

const FRAMEWORKS = ['html', 'react', 'tsx', 'next', 'tailwind', 'systeme'];
const MAX_SOURCE = 12000;

function card(c) {
  return { id: c.id, name: c.name, category: c.categoryName, description: c.description, tags: c.tags.slice(0, 6), difficulty: c.difficulty, frameworks: c.frameworks, animated: c.isAnimation, href: '#component/' + c.id };
}
function notFound(id) { return { error: 'No published Codely component has the id "' + id + '". Use searchComponents to find real ids.' }; }
function resourceCard(resource) {
  return { key: resource.key, id: resource.id, type: resource.type, name: resource.name, summary: resource.summary, status: resource.status, tags: resource.tags.slice(0, 8), platforms: resource.platforms, href: resource.href || null };
}
function resourceNotFound(key) { return { error: 'No approved Codely resource has the key "' + key + '". Use searchResources to find real keys.' }; }

const TOOLS = [
  {
    name: 'searchComponents',
    description: 'Search the published Codely UI component library. Returns real components with ids, names, categories and links. Use before recommending any component.',
    parameters: { type: 'object', properties: {
      query: { type: 'string', description: 'What the user is looking for, e.g. "neon pricing card" or "faq accordion".', maxLength: 200 },
      category: { type: 'string', description: 'Optional category id or name from listCategories.', maxLength: 60 },
      framework: { type: 'string', enum: FRAMEWORKS, description: 'Optional: only components available for this framework.' },
      animated: { type: 'boolean', description: 'Optional: only animated components.' },
      limit: { type: 'integer', minimum: 1, maximum: 10, description: 'How many results (default 6).' }
    }, required: ['query'] },
    run: function (k, a) {
      const hits = Search.searchComponents(k, a.query, { category: a.category, framework: a.framework, animated: a.animated, limit: a.limit || 6 });
      return { total: hits.length, results: hits.filter(function (h) { return h.score > 0 || !a.query; }).map(function (h) { return card(h.doc); }) };
    }
  },
  {
    name: 'getComponentDetails',
    description: 'Get full metadata for one component: description, category, tags, frameworks, dependencies, accessibility notes, browser support, code sizes.',
    parameters: { type: 'object', properties: { id: { type: 'string', maxLength: 120, description: 'Component id from searchComponents.' } }, required: ['id'] },
    run: function (k, a) {
      const c = k.byId[a.id]; if (!c) return notFound(a.id);
      return Object.assign(card(c), { dependencies: c.dependencies, accessibility: c.accessibility, browserSupport: c.compat, layout: c.layout, hasJavaScript: c.size.js > 0, hasTailwindVersion: c.size.tailwind > 0, addedAt: c.addedAt, links: { view: '#component/' + c.id, playground: '#playground/' + c.id, remix: '#ai?mode=remix&component=' + c.id } });
    }
  },
  {
    name: 'getComponentSource',
    description: 'Get the actual source code of one component (HTML, CSS, JavaScript, or the hand-written Tailwind version). Use when the user needs the real code or a customisation of it.',
    parameters: { type: 'object', properties: { id: { type: 'string', maxLength: 120 }, part: { type: 'string', enum: ['all', 'html', 'css', 'js', 'tailwind'], description: 'Which part (default all).' } }, required: ['id'] },
    run: function (k, a) {
      const c = k.byId[a.id]; if (!c) return notFound(a.id);
      const s = k.sources[a.id], part = a.part || 'all', out = { id: c.id, name: c.name };
      ['html', 'css', 'js', 'tailwind'].forEach(function (p) { if (part === 'all' ? p !== 'tailwind' : part === p) out[p] = s[p]; });
      let total = 0;
      Object.keys(out).forEach(function (p) { if (p === 'id' || p === 'name') return; if (total + out[p].length > MAX_SOURCE) { out[p] = out[p].slice(0, Math.max(0, MAX_SOURCE - total)) + '\n/* ...truncated: the full code is on ' + '#component/' + c.id + ' */'; out.truncated = true; } total += out[p].length; });
      if (part === 'tailwind' && !s.tailwind) out.note = 'This component has no hand-written Tailwind version.';
      return out;
    }
  },
  {
    name: 'getRelatedComponents',
    description: 'Find components similar to a given component (same category, group and tags).',
    parameters: { type: 'object', properties: { id: { type: 'string', maxLength: 120 }, limit: { type: 'integer', minimum: 1, maximum: 10 } }, required: ['id'] },
    run: function (k, a) {
      const c = k.byId[a.id]; if (!c) return notFound(a.id);
      const scored = k.components.filter(function (r) { return r.id !== c.id; }).map(function (r) {
        let s = 0; if (r.category === c.category) s += 3; if (r.group === c.group) s += 2; r.tags.forEach(function (t) { if (c.tags.indexOf(t) !== -1) s += 0.5; }); return { r: r, s: s };
      }).filter(function (x) { return x.s > 0; }).sort(function (x, y) { return y.s - x.s; }).slice(0, a.limit || 6);
      return { for: c.id, results: scored.map(function (x) { return card(x.r); }) };
    }
  },
  {
    name: 'listCategories',
    description: 'List every component category with its real component count.',
    parameters: { type: 'object', properties: {} },
    run: function (k) { return { total: k.categories.length, categories: k.categories.map(function (c) { return { id: c.id, name: c.name, count: c.count }; }) }; }
  },
  {
    name: 'getLibraryStats',
    description: 'Get the real, current numbers for the Codely library (components, categories, animated, sections, Tailwind versions, lessons) and the status of the six Codely products.',
    parameters: { type: 'object', properties: {} },
    run: function (k) {
      return Object.assign({}, k.stats, {
        frameworkNote: 'HTML is the source of every component; React, TSX, Next.js and Systeme.io versions are produced by Codely\'s converter. Tailwind versions are hand-written for the listed number only.',
        componentCountNote: 'The component count is the number of published recipe records. It is not a claim that every recipe is an independently designed or manually browser-verified component.',
        products: k.docs.filter(function (d) { return d.kind === 'product'; }).map(function (d) { return { name: d.title, status: d.status, href: d.href || null }; }),
        knowledgeBuiltAt: k.builtAt
      });
    }
  },
  {
    name: 'searchDocumentation',
    description: 'Search Codely lessons, product descriptions and page guide. Use for "how do I", "where is", and setup questions.',
    parameters: { type: 'object', properties: { query: { type: 'string', maxLength: 200 }, kind: { type: 'string', enum: ['lesson', 'product', 'page', 'prompt'] } }, required: ['query'] },
    run: function (k, a) {
      return { results: Search.searchDocs(k, a.query, { kind: a.kind, limit: 4 }).map(function (h) { const d = h.doc; return { title: d.title, kind: d.kind, summary: d.summary, excerpt: d.body.slice(0, 600), href: d.href }; }) };
    }
  },
  {
    name: 'searchResources',
    description: 'Search Codely\'s unified approved resource registry across Smart Blocks, kits, design systems, backgrounds, gradients, animations, Codely 2050 blueprints, scene and shader specifications, documentation, prompts and components. Status and limitations distinguish working source from specifications.',
    parameters: { type: 'object', properties: {
      query: { type: 'string', maxLength: 200, description: 'What the user needs.' },
      type: { type: 'string', enum: Resources.TYPES, description: 'Optional approved resource type.' },
      status: { type: 'string', enum: Resources.STATUSES, description: 'Optional publication/implementation status.' },
      platform: { type: 'string', maxLength: 80, description: 'Optional supported platform or export adapter.' },
      limit: { type: 'integer', minimum: 1, maximum: 12 }
    }, required: ['query'] },
    run: function (k, a) {
      const hits = Search.searchResources(k, a.query, { type: a.type, status: a.status, platform: a.platform, limit: a.limit || 8 });
      return { total: hits.length, results: hits.map(function (hit) { return resourceCard(hit.doc); }), availableTypes: Object.assign({}, k.stats.resourceTypes) };
    }
  },
  {
    name: 'getResourceDetails',
    description: 'Get one approved resource by its typed key, including capabilities, limitations, source record and verified relationships. This returns metadata, not private project data.',
    parameters: { type: 'object', properties: { key: { type: 'string', maxLength: 160, description: 'Typed key from searchResources, for example smart-block:codely-hero.' } }, required: ['key'] },
    run: function (k, a) {
      const resource = k.resourceByKey[a.key]; if (!resource) return resourceNotFound(a.key);
      return Object.assign(resourceCard(resource), { capabilities: resource.capabilities, limitations: resource.limitations, source: resource.source, relationships: resource.relations, referencedBy: k.resourceInbound[resource.key] || [], metadata: resource.metadata });
    }
  },
  {
    name: 'getRelatedResources',
    description: 'Follow validated relationships between approved Codely resources without guessing. Returns both resources referenced by this record and records that reference it.',
    parameters: { type: 'object', properties: { key: { type: 'string', maxLength: 160 }, relation: { type: 'string', maxLength: 40 }, limit: { type: 'integer', minimum: 1, maximum: 20 } }, required: ['key'] },
    run: function (k, a) {
      const resource = k.resourceByKey[a.key]; if (!resource) return resourceNotFound(a.key);
      const found = [], limit = a.limit || 10;
      resource.relations.forEach(function (relation) {
        if ((!a.relation || relation.type === a.relation) && k.resourceByKey[relation.target]) found.push({ direction: 'outbound', relation: relation.type, resource: resourceCard(k.resourceByKey[relation.target]) });
      });
      (k.resourceInbound[resource.key] || []).forEach(function (relation) {
        if ((!a.relation || relation.type === a.relation) && k.resourceByKey[relation.source]) found.push({ direction: 'inbound', relation: relation.type, resource: resourceCard(k.resourceByKey[relation.source]) });
      });
      return { for: resource.key, results: found.slice(0, limit) };
    }
  },
  {
    name: 'searchPrompts',
    description: 'Search Codely Prompts, the reviewed library of reusable AI prompts (component building, pages, copywriting, design, code review, images). Use before recommending or writing a prompt.',
    parameters: { type: 'object', properties: {
      query: { type: 'string', maxLength: 200, description: 'What the prompt should help with.' },
      category: { type: 'string', maxLength: 60, description: 'Optional category, e.g. Components, Design, Copywriting.' },
      limit: { type: 'integer', minimum: 1, maximum: 8 }
    }, required: ['query'] },
    run: function (k, a) {
      const hits = Search.searchDocs(k, a.query, { kind: 'prompt', limit: 10 }).map(function (h) { return k.promptById[h.doc.id.slice(7)]; })
        .filter(function (p) { return p && (!a.category || p.category.toLowerCase() === String(a.category).toLowerCase()); }).slice(0, a.limit || 5);
      return { total: hits.length, results: hits.map(promptCard), categories: uniq(k.prompts.map(function (p) { return p.category; })) };
    }
  },
  {
    name: 'getPromptDetails',
    description: 'Get one Codely prompt in full: its text with {{variables}}, the variables to fill, and related components.',
    parameters: { type: 'object', properties: { id: { type: 'string', maxLength: 80 } }, required: ['id'] },
    run: function (k, a) {
      const p = k.promptById[a.id]; if (!p) return promptNotFound(a.id);
      return Object.assign(promptCard(p), { prompt: p.prompt, variables: p.variables, related: (p.related || []).filter(function (id) { return k.byId[id]; }).map(function (id) { return card(k.byId[id]); }) });
    }
  },
  {
    name: 'customizePrompt',
    description: 'Fill a Codely prompt\'s variables with the user\'s details and return the ready-to-use text. Variables left empty show their example in [brackets].',
    parameters: { type: 'object', properties: {
      id: { type: 'string', maxLength: 80 },
      values: { type: 'string', maxLength: 2000, description: 'Variable values as "key=value; key=value", using the keys from getPromptDetails.' }
    }, required: ['id', 'values'] },
    run: function (k, a) {
      const p = k.promptById[a.id]; if (!p) return promptNotFound(a.id);
      const out = Prompts.fill(p, Prompts.parseValues(a.values));
      return { id: p.id, title: p.title, text: out.text, unfilled: out.missing, ignoredKeys: out.unknown, href: p.href, note: 'Adapted from Codely Prompts. The original prompt is unchanged.' };
    }
  }
];
function promptCard(p) { return { id: p.id, title: p.title, category: p.category, use: p.use, summary: p.summary, tags: (p.tags || []).slice(0, 6), variables: (p.variables || []).map(function (v) { return v.key; }), href: p.href }; }
function promptNotFound(id) { return { error: 'No Codely prompt has the id "' + id + '". Use searchPrompts to find real ids.' }; }
function uniq(list) { return list.filter(function (x, i) { return list.indexOf(x) === i; }); }
const BY_NAME = {}; TOOLS.forEach(function (t) { BY_NAME[t.name] = t; });

/* Minimal JSON-schema check for tool arguments (types, enums, bounds, required, no extra keys). */
function validateArgs(tool, args) {
  const p = tool.parameters, errors = [];
  if (args == null) args = {};
  if (typeof args !== 'object' || Array.isArray(args)) return { ok: false, errors: ['arguments must be an object'] };
  (p.required || []).forEach(function (r) { if (args[r] === undefined || args[r] === null || args[r] === '') errors.push('missing ' + r); });
  Object.keys(args).forEach(function (key) {
    const s = p.properties[key], v = args[key];
    if (!s) { errors.push('unknown argument ' + key); return; }
    if (v === null || v === undefined) return;
    if (s.type === 'string' && typeof v !== 'string') errors.push(key + ' must be a string');
    if (s.type === 'boolean' && typeof v !== 'boolean') errors.push(key + ' must be true or false');
    if (s.type === 'integer' && !(Number.isInteger(v))) errors.push(key + ' must be a whole number');
    if (s.enum && s.enum.indexOf(v) === -1) errors.push(key + ' must be one of ' + s.enum.join(', '));
    if (s.maxLength && typeof v === 'string' && v.length > s.maxLength) errors.push(key + ' is too long');
    if (typeof v === 'number' && ((s.minimum !== undefined && v < s.minimum) || (s.maximum !== undefined && v > s.maximum))) errors.push(key + ' is out of range');
  });
  return { ok: !errors.length, errors: errors };
}

/* Runs one tool call. Never throws: errors come back as {error} so the model can recover. */
function runTool(k, name, args) {
  const tool = BY_NAME[name];
  if (!tool) return { error: 'Unknown tool "' + name + '".' };
  if (typeof args === 'string') { try { args = JSON.parse(args || '{}'); } catch (e) { return { error: 'Arguments were not valid JSON.' }; } }
  const v = validateArgs(tool, args || {});
  if (!v.ok) return { error: 'Invalid arguments: ' + v.errors.join('; ') };
  try { return tool.run(k, args || {}); } catch (e) { return { error: 'The tool failed: ' + e.message }; }
}

/* Declarations sent to the model (no run functions). */
function declarations() { return TOOLS.map(function (t) { return { name: t.name, description: t.description, parameters: t.parameters }; }); }

module.exports = { TOOLS: TOOLS, runTool: runTool, validateArgs: validateArgs, declarations: declarations, card: card };
