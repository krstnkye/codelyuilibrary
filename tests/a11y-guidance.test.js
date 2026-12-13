const test = require('node:test');
const assert = require('node:assert/strict');
const A11y = require('../core/a11y.js');

test('accessibility findings include actionable beginner guidance', () => {
  const guide = A11y.guidance({ id: 'image-alt', impact: 'critical', selector: 'img.hero', snippet: '<img class="hero">', message: 'Image has no alt attribute.', help: 'Add alt text.' });
  assert.equal(guide.severity, 'critical');
  assert.match(guide.why, /screen reader/i);
  assert.match(guide.example, /alt=/i);
  assert.match(guide.verify, /screen reader|inspect/i);
  assert.match(guide.prompt, /img\.hero/i);
});

test('unknown findings still receive honest generic remediation', () => {
  const guide = A11y.guidance({ id: 'custom-check', impact: 'minor', selector: '.thing', message: 'Review this.', help: 'Check manually.' });
  assert.match(guide.why, /accessibility/i);
  assert.match(guide.verify, /manual/i);
  assert.equal(guide.automated, true);
});
