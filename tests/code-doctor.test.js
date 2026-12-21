const test = require('node:test');
const assert = require('node:assert/strict');
const Doctor = require('../core/code-doctor.js');

test('Code Doctor exposes the approved functional issue categories', () => {
  assert.deepEqual(Doctor.CATEGORIES.map((item) => item.id), [
    'all', 'html', 'css', 'javascript', 'responsive', 'animation',
    'accessibility', 'performance', 'framework', 'integration', 'other'
  ]);
});

test('Other requires a useful description and preserves it in the report', () => {
  assert.throws(() => Doctor.analyze('<p>Hello</p>', 'other', ''), /describe/i);
  const result = Doctor.analyze('<p>Hello</p>', 'other', 'The card flashes when opened');
  assert.equal(result.context, 'The card flashes when opened');
  assert.ok(result.findings.some((item) => /manual review/i.test(item.message)));
});

test('Code Doctor performs deterministic fixes and does not claim unsupported repair', () => {
  const result = Doctor.analyze('<style>.card { color: red;</style>', 'css', '');
  assert.match(result.fixed, /}\s*$/);
  assert.ok(result.findings.some((item) => item.kind === 'fixed'));
  assert.equal(result.automated, true);
});
