'use strict';
/* Component Quality Report v1 (qa/agent03 shared contract): the producer in
   tools/quality/contract.js must emit reports that pass the unmodified schema
   and the semantic evidence rules, and the validator must reject bad reports. */
const test = require('node:test'), assert = require('node:assert/strict');
const path = require('node:path'), fs = require('node:fs');
const ROOT = path.join(__dirname, '..');
const C = require('../tools/quality/contract');
const load = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const example = () => load('qa/agent03/component-quality-report-v1.example.json');
const native = () => load('tests/fixtures/quality/native-report-v1.json');
const errs = (doc) => C.validateSchema(doc).concat(C.validateSemantics(doc, ROOT));

test('contract: shared schema is the verified, unmodified file', () => {
  assert.ok(C.schemaIntact(), 'schema sha256 must be ' + C.SCHEMA_SHA256);
  assert.equal(C.SCHEMA_SHA256, 'f25b5a20f1711fef111f893da081d36a099cfcaa7ce139e068a07237b61f3728');
});

test('contract: the shared example report is valid', () => {
  assert.deepEqual(errs(example()), []);
});

test('contract: a native engine report (fixture run) is valid', () => {
  const r = native();
  assert.equal(r.run.kind, 'native');
  assert.deepEqual(errs(r), []);
});

test('contract: native fixture report never passes engine-unverifiable gates', () => {
  for (const c of native().components) for (const res of c.results) for (const g of ['keyboard', 'pointer', 'manualAccessibility']) {
    assert.notEqual(res.gates[g].status, 'PASS', `${c.id} ${res.profileId} ${g}`);
  }
});

test('contract: native fixture report keeps every expected fixture failure', () => {
  const r = native();
  const failing = (id) => r.components.find((c) => c.id === id).results.some((x) => (x.failures || []).length);
  assert.equal(failing('qf-control-button'), false);
  for (const id of ['qf-overflow-panel', 'qf-script-error', 'qf-low-contrast-note', 'qf-broken-markup', 'qf-missing-asset']) assert.ok(failing(id), id);
});

test('contract: an unknown gate status is rejected', () => {
  const r = example();
  r.components[0].results[0].gates.preview.status = 'OK';
  assert.ok(C.validateSchema(r).length > 0);
});

test('contract: FAIL without a failure record is rejected', () => {
  const r = native();
  const res = r.components.find((c) => c.id === 'qf-control-button').results[0];
  res.gates.preview = { status: 'FAIL', reason: 'synthetic' };
  assert.ok(C.validateSemantics(r, ROOT).some((m) => /failure/i.test(m)));
});

test('contract: duplicate component rows are rejected', () => {
  const r = native();
  r.components.push(JSON.parse(JSON.stringify(r.components[0])));
  assert.ok(errs(r).length > 0);
});

test('contract: responsive PASS with measured overflow is rejected', () => {
  const r = native();
  const res = r.components.find((c) => c.id === 'qf-control-button').results.find((x) => x.gates.responsive && x.gates.responsive.status === 'PASS');
  res.gates.responsive.measurements = Object.assign({}, res.gates.responsive.measurements, { overflowCssPx: 40 });
  assert.ok(C.validateSemantics(r, ROOT).length > 0);
});

test('contract: native run without registry hash fails the schema', () => {
  const r = native();
  delete r.run.registrySha256;
  assert.ok(C.validateSchema(r).length > 0);
});

test('contract: a missing artifact file is rejected', () => {
  const r = native();
  r.artifacts.push({ id: 'artifact:missing', path: 'does/not/exist.png', sha256: '0'.repeat(64), kind: 'screenshot' });
  assert.ok(C.validateSemantics(r, ROOT).some((m) => /missing/.test(m)));
});
