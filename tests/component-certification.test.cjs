'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const test = require('node:test');
const { parseWarnings, classifyWarning, readEvidence } = require('../qa/urc01/component-certification.cjs');

test('factory warning intake requires a complete recognized list', () => {
  const row = '- recipes-41.js#1: selector is not documented';
  assert.deepEqual(parseWarnings('Warnings: 1\n\nWarnings:\n  ' + row + '\n'), [
    { source: 'recipes-41.js#1', message: 'selector is not documented' },
  ]);
  assert.throws(() => parseWarnings('Warnings: 2\n\nWarnings:\n  ' + row), /Incomplete/);
  assert.throws(() => parseWarnings('Warnings: 1\n\nWarnings:\n  unknown'), /Unrecognized/);
});

test('selector classification preserves existing controls and calls ambiguous roots out', () => {
  const warning = { source: 'recipes-41.js#1', message: 'selector is not documented' };
  const customize = {
    rulesFor: (_, selector) => ['.card', '.container'].includes(selector) ? 'padding:8px' : '',
    analyze: (_, selector) => selector ? [{ key: 'accent' }, { key: 'padding' }] : [{ key: 'accent' }],
  };
  const component = { id: 'card', recipe: { h: '<section class="card other"></section>', css: '.card{padding:8px}' } };
  const review = classifyWarning(warning, component, customize);
  assert.equal(review.classification, 'selector-candidate');
  assert.deepEqual(review.existingControls, ['accent']);
  assert.deepEqual(review.scopedControls, ['padding']);
  component.recipe.h = '<section class="container card"></section>';
  assert.equal(classifyWarning(warning, component, customize).classification, 'selector-ambiguous');
});

test('only same-revision, clean, fingerprint-matching browser evidence is accepted', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'certification-test-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const file = path.join(dir, 'report.json');
  const revision = 'a'.repeat(40);
  const component = { category: 'cards', fingerprint: { sha256: 'b'.repeat(64) } };
  const known = new Map([['one', component]]);
  const row = { componentId: 'one', sourceRevision: revision, recipesDirty: false, ...component };
  const record = { schema: 'codely-quality-engine/1', sourceRevision: revision, recipesDirty: false,
    options: { viewports: [390] }, components: [row] };
  const save = data => fs.writeFileSync(file, JSON.stringify(data));
  save(record);
  assert.equal(readEvidence(file, revision, known).records.size, 1);
  assert.throws(() => readEvidence(file, 'c'.repeat(40), known), /different revision/);
  save({ ...record, recipesDirty: true });
  assert.throws(() => readEvidence(file, revision, known), /Dirty/);
  save({ ...record, components: [{ ...row, fingerprint: { sha256: 'd'.repeat(64) } }] });
  assert.throws(() => readEvidence(file, revision, known), /Fingerprint mismatch/);
  save({ ...record, components: [row, row] });
  assert.throws(() => readEvidence(file, revision, known), /Duplicate/);
});
