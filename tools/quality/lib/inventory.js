'use strict';
/*
 * Component inventory for the Codely Automated Quality Engine.
 *
 * Source of truth: the recipes loaded by index.html (via tools/lib/registry.js,
 * after recipe-accessibility.js) cross-checked against data/component-registry.json.
 *
 * Fingerprints use exactly the algorithm of Codex 03's
 * qa/agent03/component-fingerprints.cjs (sha256 over every enumerable field of the
 * loaded recipe, keys sorted, `key=value` lines; functions serialised with
 * toString) so both agents can join evidence on (componentId, fingerprint).
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');
const { loadRegistry } = require('../../lib/registry');
const Registry = require('../../../core/registry.js');

const sha = (s) => crypto.createHash('sha256').update(String(s == null ? '' : s)).digest('hex');
const ser = (v) => (typeof v === 'function' ? v.toString() : JSON.stringify(v));
/* The published registry ID and the application route ID must use the same
   canonical implementation. Keeping a second regex here previously turned
   punctuation-prefixed names into false missing-component failures. */
const slug = (v) => String(v).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const appRid = (n) => Registry.rid({ n: String(n) });

function fingerprint(rec) {
  const keys = Object.keys(rec).sort();
  const { h: html, css, js, ...meta } = rec;
  return {
    sha256: sha(keys.map((k) => k + '=' + ser(rec[k])).join('\n')),
    html: sha(html).slice(0, 16),
    css: sha(css).slice(0, 16),
    js: sha(ser(js)).slice(0, 16),
    meta: sha(JSON.stringify(meta)).slice(0, 16),
  };
}

function gitInfo(root) {
  const run = (args) => { try { return execFileSync('git', args, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) { return null; } };
  const status = run(['status', '--porcelain', '--', 'recipes-*.js', 'recipe-accessibility.js']);
  return { revision: run(['rev-parse', 'HEAD']), branch: run(['rev-parse', '--abbrev-ref', 'HEAD']), recipesDirty: !!(status && status.length) };
}

function loadInventory(root) {
  root = path.resolve(root);
  const reg = loadRegistry(root);
  const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const loadedFiles = new Set([...index.matchAll(/src="(recipes-\d+\.js)"/g)].map((m) => m[1]));
  let registryJson = null;
  try { registryJson = JSON.parse(fs.readFileSync(path.join(root, 'data', 'component-registry.json'), 'utf8')); } catch (e) { /* optional */ }
  const regById = new Map(((registryJson && registryJson.components) || []).map((c) => [c.id, c]));

  const components = [];
  const seen = new Map();
  for (const rec of reg.recipes) {
    const id = rec.id || slug(rec.n || rec.title);
    const entry = {
      id,
      appId: appRid(rec.n || rec.title || ''),
      name: rec.n,
      category: rec.c,
      sourceFile: rec.__sourceFile,
      sourceIndex: rec.__sourceIndex,
      loaded: loadedFiles.has(rec.__sourceFile),
      selector: rec.s || '',
      layout: rec.p === 'full' ? 'full' : 'center',
      hasJs: !!rec.js,
      fingerprint: fingerprint(rec),
      inRegistryJson: regById.has(id),
      duplicateOf: seen.has(id) ? seen.get(id) : null,
      recipe: rec,
    };
    if (!seen.has(id)) seen.set(id, rec.__sourceFile + '#' + rec.__sourceIndex);
    components.push(entry);
  }
  return { root, git: gitInfo(root), recipeFiles: reg.recipeFiles, loadedFiles: [...loadedFiles], registryJson, components, categories: reg.categories };
}

/* Check 1: ID uniqueness and consistency between the ID derivations. */
function idChecks(inv) {
  const out = new Map();
  const regIds = new Set(((inv.registryJson && inv.registryJson.components) || []).map((c) => c.id));
  const invIds = new Set(inv.components.map((c) => c.id));
  for (const c of inv.components) {
    const problems = [];
    if (c.duplicateOf) problems.push(`duplicate id (first defined at ${c.duplicateOf})`);
    if (c.appId !== c.id) problems.push(`app route id "${c.appId}" differs from registry id "${c.id}"`);
    if (inv.registryJson && !c.inRegistryJson) problems.push('missing from data/component-registry.json');
    if (!c.loaded) problems.push(`${c.sourceFile} is not loaded by index.html`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id)) problems.push('id is not a clean slug');
    out.set(c.id + '@' + c.sourceFile + '#' + c.sourceIndex, problems);
  }
  const orphans = [...regIds].filter((id) => !invIds.has(id));
  return { perComponent: out, orphans };
}

function fingerprintManifest(inv) {
  const comps = {};
  for (const c of inv.components) {
    if (comps[c.id]) continue;
    comps[c.id] = { file: c.sourceFile, cat: c.category, loaded: c.loaded, ...c.fingerprint };
  }
  return { rev: inv.git.revision, dirty: inv.git.recipesDirty, generatedAt: new Date().toISOString(), files: inv.recipeFiles.length, total: Object.keys(comps).length, components: comps };
}

/* Check 16: fingerprint changes against a baseline manifest (ours or Codex 03's). */
function fingerprintDiff(baseline, current) {
  const out = { from: baseline.rev || null, to: current.rev || null, added: [], removed: [], changed: [] };
  for (const id of Object.keys(current.components)) {
    const a = baseline.components[id], b = current.components[id];
    if (!a) out.added.push(id);
    else if (a.sha256 !== b.sha256) out.changed.push({ id, parts: ['html', 'css', 'js', 'meta'].filter((k) => a[k] !== b[k]) });
  }
  for (const id of Object.keys(baseline.components)) if (!current.components[id]) out.removed.push(id);
  return out;
}

/* Test fixtures: a recipes-style file (R({...}) calls) appended to the inventory
   as loaded components, used to prove each check passes and fails correctly. */
function loadFixtures(file) {
  const vm = require('vm');
  const recipes = []; let i = 0;
  const ctx = { R: (rec) => { i++; Object.defineProperties(rec, { __sourceFile: { value: path.basename(file), enumerable: false }, __sourceIndex: { value: i, enumerable: false } }); recipes.push(rec); } };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(file, 'utf8'), ctx, { filename: file });
  return recipes.map((rec) => ({ id: rec.id || slug(rec.n), appId: appRid(rec.n), name: rec.n, category: rec.c, sourceFile: rec.__sourceFile, sourceIndex: rec.__sourceIndex, loaded: true, selector: rec.s || '', layout: rec.p === 'full' ? 'full' : 'center', hasJs: !!rec.js, fingerprint: fingerprint(rec), inRegistryJson: true, duplicateOf: null, fixture: true, expect: rec.expect || null, recipe: rec }));
}

module.exports = { loadFixtures, loadInventory, idChecks, fingerprint, fingerprintManifest, fingerprintDiff, slug, appRid, sha };
