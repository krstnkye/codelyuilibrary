'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const [checkout, sha, registerFile, output, riskSizeArg = '72'] = process.argv.slice(2);
assert.ok(checkout && /^[a-f0-9]{40}$/.test(sha) && registerFile && output,
  'Usage: node component-batch-plan.cjs <clean checkout> <full SHA> <register> <plan.json> [risk batch size]');
const riskSize = Number(riskSizeArg);
assert.ok(Number.isSafeInteger(riskSize) && riskSize > 0);
const root = path.resolve(checkout);
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' }).trim();
assert.equal(git('rev-parse', 'HEAD'), sha);
assert.equal(git('status', '--porcelain'), '');
const bytes = fs.readFileSync(registerFile);
const register = JSON.parse(bytes);
assert.equal(register.revision, sha);
const { loadInventory } = require(path.join(root, 'tools/quality/lib/inventory.js'));
const { analyze } = require(path.join(root, 'core/customize.js'));
const inv = loadInventory(root);
const registered = new Map(register.components.map(row => [row.id, row]));
const warningTypes = new Map(register.warnings.map(row => [row.componentId, row.classification]));
assert.equal(registered.size, inv.components.length);

const source = inv.components.map(component => {
  const { id, category, recipe, selector, fingerprint } = component;
  const row = registered.get(id);
  assert.equal(fingerprint.sha256, row?.fingerprint);
  assert.equal(category, row.category);
  const controls = analyze({ html: recipe.h, css: recipe.css, js: recipe.js }, selector);
  const warning = warningTypes.get(id) || null;
  const tags = [
    !selector && 'missing-selector',
    warning === 'selector-ambiguous' && 'ambiguous-selector',
    controls.length ? 'controls-detected' : 'no-controls-detected',
    row.complexity === 'Advanced' ? 'advanced' : 'standard',
    /<(?:input|select|textarea|button|details|dialog)\b|role\s*=\s*["'](?:tab|dialog|menu)/i.test(recipe.h) && 'interaction-candidate',
    recipe.js && 'javascript',
    /animation\s*:|@keyframes|filter\s*:|clip-path\s*:|perspective\s*:/i.test(recipe.css) && 'visual-effects',
    /@media\s*(?:screen\s*and\s*)?\([^)]*(?:width|orientation)/i.test(recipe.css) && 'responsive-css',
    recipe.tw && 'tailwind-declared',
  ].filter(Boolean);
  return { id, category, fingerprint: fingerprint.sha256, complexity: row.complexity, warning,
    controlCount: controls.length, controls: controls.map(control => control.key), tags,
    priorPilot: row.browserChecks !== null };
});
const categories = new Set(register.categories);
assert.ok(source.every(row => categories.has(row.category)));
const byId = new Map(source.map(row => [row.id, row]));
const byCategory = Map.groupBy(source, row => row.category);
const coverage = new Map();
const representative = [];
function add(selection, row, reason) {
  assert.ok(row, 'Missing candidate');
  selection.push({ ...row, reason });
  for (const tag of row.tags) coverage.set(tag, (coverage.get(tag) || 0) + 1);
}

const anchors = [
  ['receipt-confirmation-slip', 'selector-warning without detected controls'],
  ['image-gallery-masonry', 'selector-warning without detected controls'],
  ['drag-compare-image-reveal', 'ambiguous selector and pointer/keyboard candidate'],
];
for (const [id, reason] of anchors) {
  const row = byId.get(id);
  if (row && !representative.some(entry => entry.category === row.category)) add(representative, row, reason);
}
const targets = {
  'missing-selector': 26, 'ambiguous-selector': 3, 'controls-detected': 30, 'no-controls-detected': 5,
  advanced: 15, standard: 25, 'interaction-candidate': 25, javascript: 19, 'visual-effects': 18,
  'responsive-css': 24, 'tailwind-declared': 6,
};
function score(row, risk) {
  const balance = row.tags.reduce((sum, tag) => {
    const target = targets[tag];
    return sum + (target ? Math.max(0, (target - (coverage.get(tag) || 0)) / target) : 0);
  }, 0);
  const priority = risk ? Number(row.warning === 'selector-ambiguous' || row.warning === 'selector-candidate-no-controls') * 6
    + Number(row.tags.includes('tailwind-declared')) * 4
    + Number(row.tags.includes('advanced') && row.tags.includes('interaction-candidate')) * 2 : 0;
  return balance + priority - Number(row.priorPilot) * 10;
}
function top(rows, risk = false) {
  return rows.map(row => ({ row, score: score(row, risk) })).sort((a, b) =>
    b.score - a.score || (a.row.id < b.row.id ? -1 : a.row.id > b.row.id ? 1 : 0))[0]?.row;
}
for (const category of [...categories].sort()) {
  if (!representative.some(row => row.category === category)) {
    add(representative, top(byCategory.get(category)), 'category coverage with balanced source attributes');
  }
}
assert.equal(new Set(representative.map(row => row.category)).size, categories.size);
const excluded = new Set(representative.map(row => row.id));
const risk = [];
const riskCategoryCounts = new Map();
const available = source.filter(row => !row.priorPilot && !excluded.has(row.id));
while (risk.length < riskSize && available.length) {
  const eligible = available.filter(row => (riskCategoryCounts.get(row.category) || 0) < 4);
  const pick = top(eligible.length ? eligible : available, true);
  add(risk, pick, 'higher-risk source attributes and category spread');
  riskCategoryCounts.set(pick.category, (riskCategoryCounts.get(pick.category) || 0) + 1);
  available.splice(available.indexOf(pick), 1);
}

const summary = rows => ({
  components: rows.length, categories: new Set(rows.map(row => row.category)).size,
  priorPilot: rows.filter(row => row.priorPilot).length,
  tags: Object.fromEntries(Object.keys(targets).map(tag => [tag, rows.filter(row => row.tags.includes(tag)).length])),
});
const plan = {
  schemaVersion: 1, sha, registerSha256: createHash('sha256').update(bytes).digest('hex'),
  representative: { viewports: [320, 360, 390, 768, 1024, 1440], summary: summary(representative), selection: representative },
  risk: { viewports: [320, 390, 1440], summary: summary(risk), selection: risk },
};
fs.writeFileSync(output, JSON.stringify(plan, null, 2) + '\n');
console.log(JSON.stringify({ representative: plan.representative.summary, risk: plan.risk.summary }));
