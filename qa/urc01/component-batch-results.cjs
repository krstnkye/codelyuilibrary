'use strict';

const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const [planFile, registryFile, evidenceDir, output] = process.argv.slice(2);
assert.ok(planFile && registryFile && evidenceDir && output,
  'Usage: node component-batch-results.cjs <plan.json> <baseline register> <evidence dir> <results.json>');
const read = file => {
  const bytes = fs.readFileSync(file);
  return { value: JSON.parse(bytes), sha256: createHash('sha256').update(bytes).digest('hex') };
};
const totalBy = (rows, get) => Object.fromEntries([...Map.groupBy(rows, get)].map(([key, group]) => [key, group.length]));
const plan = read(planFile).value;
const registry = read(registryFile);
assert.equal(plan.sha, registry.value.revision);
assert.equal(plan.registerSha256, registry.sha256);
const byId = new Map(registry.value.components.map(row => [row.id, row]));
const files = {};

function evidence(relative) {
  const entry = read(path.join(evidenceDir, relative));
  assert.equal(entry.value.revision || entry.value.sourceRevision, plan.sha, 'Wrong evidence revision: ' + relative);
  files[relative] = entry.sha256;
  return entry.value;
}

const workflows = new Map();
for (const relative of ['workflows/http-browser-sample.json', 'paired/http-browser-sample.json', 'narrow/http-browser-sample.json']) {
  const input = evidence(relative);
  for (const row of input.rows) {
    assert.equal(row.fingerprint, byId.get(row.id)?.fingerprint);
    assert.equal(row.category, byId.get(row.id)?.category);
    if (!workflows.has(row.id)) workflows.set(row.id, []);
    workflows.get(row.id).push({
      evidence: relative,
      status: row.status,
      fingerprints: row.fingerprint,
      preview: row.profiles.map(profile => ({ viewport: profile.width, theme: profile.theme,
        frameWidth: profile.measurements.vw, overflow: profile.measurements.scrollWidth - profile.measurements.vw,
        visibleArea: profile.measurements.maxVisibleArea, interaction: profile.interaction || null })),
      standalone: row.export ? { zipSha256: row.export.archiveSha256, customized: row.export.customized,
        htmlCustomization: row.export.htmlCustomization, tailwindCustomization: row.export.tailwindCustomization,
        profiles: row.export.profiles } : null,
    });
  }
}
const frameworkReport = evidence('framework/report.json');
assert.equal(frameworkReport.sourceEvidenceSha256, files['workflows/http-browser-sample.json']);
for (const row of frameworkReport.rows) {
  assert.equal(row.archiveSha256, workflows.get(row.id)?.[0]?.standalone?.zipSha256,
    'Framework result does not link to the exact downloaded archive');
}
const framework = Map.groupBy(frameworkReport.rows, row => row.id);
const riskAccessibilityPath = 'risk-a11y/report.json';
const riskAccessibility = evidence(riskAccessibilityPath);
assert.equal(riskAccessibility.recipesDirty, false);
assert.deepEqual(riskAccessibility.options.viewports, [1024]);
assert.deepEqual(riskAccessibility.options.checks, ['accessible-names', 'contrast']);
assert.equal(riskAccessibility.inventory.completed, plan.risk.selection.length);
const riskAccessibilityById = new Map(riskAccessibility.components.map(row => [row.componentId, row]));
assert.equal(riskAccessibilityById.size, plan.risk.selection.length);
const batchChecks = (rows, selected) => Object.fromEntries(selected.map(check =>
  [check, totalBy(rows, row => row.gates[check])]));
const batches = {};
const seen = new Set();
for (const phase of ['representative', 'risk']) {
  const expected = new Map(plan[phase].selection.map(row => [row.id, row]));
  const relative = phase + '/report.json';
  const report = evidence(relative);
  assert.equal(report.recipesDirty, false);
  assert.equal(report.inventory.selected, expected.size);
  assert.equal(report.inventory.completed, expected.size);
  assert.deepEqual(report.options.viewports, plan[phase].viewports);
  const rows = report.components.map(row => {
    const id = row.componentId;
    const inventory = byId.get(id);
    assert.ok(expected.has(id) && !seen.has(id), 'Unexpected or duplicate batch ID ' + id);
    seen.add(id);
    assert.equal(row.sourceRevision, plan.sha);
    assert.equal(row.recipesDirty, false);
    assert.equal(inventory?.fingerprint, row.fingerprint.sha256);
    assert.equal(inventory.category, row.category);
    const c = row.checks;
    const gateStatuses = Object.fromEntries(Object.entries(c).map(([name, result]) => [name, result.status]));
    let supplement = null;
    if (phase === 'risk') {
      const refreshed = riskAccessibilityById.get(id);
      assert.equal(refreshed?.sourceRevision, plan.sha);
      assert.equal(refreshed.recipesDirty, false);
      assert.equal(refreshed.fingerprint.sha256, inventory.fingerprint);
      assert.equal(refreshed.category, inventory.category);
      for (const check of riskAccessibility.options.checks) {
        assert.equal(gateStatuses[check], 'untested');
        gateStatuses[check] = refreshed.checks[check].status;
      }
      supplement = riskAccessibilityPath;
    }
    const outcomes = Object.values(gateStatuses);
    const combinedOutcome = outcomes.includes('fail') ? 'fail' : outcomes.includes('untested') ? 'untested' : 'pass';
    const preview = [c['preview-render'], c['nonzero-size'], c['js-runtime']];
    const workflow = workflows.get(id) || [];
    const actions = workflow.flatMap(trial => trial.preview).map(profile => profile.interaction?.status).filter(status => status && status !== 'not-tested');
    return { id, category: row.category, fingerprint: row.fingerprint.sha256, evidence: relative, gates: gateStatuses,
      automatedOutcome: combinedOutcome, initialEngineOutcome: row.overall, accessibilityEvidence: supplement,
      registration: c['id-unique'].status,
      previewVerification: preview.every(check => check.status === 'pass') ? 'automated-pass-in-scope' :
        preview.some(check => check.status === 'fail') ? 'automated-flag' : 'incomplete',
      functionalityVerification: actions.includes('fail') ? 'observed-failure' :
        actions.length && actions.every(status => status === 'pass') ? 'scoped-interaction-pass' : actions.length ? 'incomplete' : 'not-tested',
      customization: { applicableSourceControls: expected.get(id).controlCount, automatedOutcome: c.controls.status,
        customizedZipControl: c['zip-parity'].customized?.control || null },
      exportVerification: { clipboard: c.clipboard.status, defaultZip: c['zip-parity'].baseline?.status || 'not-tested',
        customizedZip: c['zip-parity'].customized?.control ? c['zip-parity'].customized.status : 'no-exercised-control',
        standaloneHttp: !workflow.some(trial => trial.standalone?.profiles.length) ? 'not-tested'
          : workflow.every(trial => trial.standalone?.profiles.every(profile =>
            profile.status === 200 && profile.visibleArea > 0 && !profile.errors.length && !profile.failedAssets.length))
            ? 'scoped-pass' : 'failure-or-incomplete',
        framework: (framework.get(id) || []).map(trial => ({ format: trial.format, status: trial.status })) },
      workflowEvidence: workflow, certification: 'automated-and-scoped-evidence-only',
    };
  });
  assert.equal(rows.length, expected.size);
  batches[phase] = {
    browser: report.browser, viewports: report.options.viewports, components: rows.length,
    categories: new Set(rows.map(row => row.category)).size, outcome: totalBy(rows, row => row.automatedOutcome),
    previewVerification: totalBy(rows, row => row.previewVerification),
    checks: batchChecks(rows, report.options.checks),
    rows,
  };
}

const result = {
  schemaVersion: 1, revision: plan.sha, files, stage: 'component-certification-expansion',
  registered: registry.value.summary.components, categories: registry.value.summary.categories,
  newUniqueBrowserRecords: seen.size,
  earlierPilotOverlap: [...seen].filter(id => byId.get(id).browserChecks !== null),
  fullyCertified: 0, batches,
};
fs.writeFileSync(output, JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify({ revision: result.revision, tested: result.newUniqueBrowserRecords,
  representative: result.batches.representative.outcome, risk: result.batches.risk.outcome }));
