'use strict';

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const digest = data => createHash('sha256').update(data).digest('hex');
const sourceKey = (file, index) => file + '#' + index;
const POLICY = {
  'selector-candidate': {
    severity: 'low', functional: 'Potentially missing selector-dependent controls. Existing controls are independent.',
    remediation: 'Verify that the candidate is the intended root. Compare customization and export before documenting it.',
  },
  'selector-candidate-no-controls': {
    severity: 'review-priority', functional: 'No controls detected without a selector. The candidate enables controls in source analysis.',
    remediation: 'Confirm intended customization in the UI. Add a verified root only if the controls are meaningful.',
  },
  'selector-ambiguous': {
    severity: 'low', functional: 'No unambiguous styled root inferred from the first tag. Multiple roots and internal selectors are possible.',
    remediation: 'Inspect valid roots and supported controls manually. Record an intentional selectorless design when appropriate.',
  },
  'selector-no-css': {
    severity: 'informational', functional: 'No CSS found to scope selector-based customization.',
    remediation: 'Confirm the intended HTML-only or script-led behavior and document the limitation if appropriate.',
  },
  'source-duplicate': {
    severity: 'low', functional: 'Factory found an exact normalized source match. Different intent or metadata may justify both entries.',
    remediation: 'Compare both IDs and intended usage. Preserve published IDs pending owner review.',
  },
  'reduced-motion-missing': {
    severity: 'review-priority', functional: 'Factory found animation without a component-level media query.',
    remediation: 'Measure motion with OS reduction in preview and standalone. Repair confirmed unmet behavior.',
  },
};

function parseWarnings(audit) {
  const count = audit.match(/^Warnings: (\d+)$/m);
  assert.ok(count, 'Factory warning total missing');
  const body = audit.split(/^Warnings:$/m)[1] || '';
  const warnings = body.trim().split(/\r?\n/).filter(Boolean).map(line => {
    const match = line.trim().match(/^- (recipes-\d+\.js#\d+): (.+)$/);
    assert.ok(match, 'Unrecognized factory warning row: ' + line);
    return { source: match[1], message: match[2] };
  });
  assert.equal(warnings.length, Number(count[1]), 'Incomplete factory warning list');
  return warnings;
}

function classifyWarning(warning, component, customize) {
  let classification;
  let candidates = [];
  const code = { html: component.recipe.h, css: component.recipe.css, js: component.recipe.js };
  const existingControls = customize.analyze(code, '').map(control => control.key);
  if (warning.message === 'selector is not documented') {
    const firstTag = code.html.trim().replace(/^(?:<!--[^]*?-->\s*)+/, '').match(/^<[a-z][^>]*>/i)?.[0] || '';
    const classes = firstTag.match(/\sclass\s*=\s*(['"])(.*?)\1/i)?.[2]?.split(/\s+/) || [];
    const rootId = firstTag.match(/\sid\s*=\s*(['"])(.*?)\1/i)?.[2];
    const selectors = classes.map(token => '.' + token).concat(rootId ? ['#' + rootId] : []);
    candidates = selectors.filter(selector => /^[.#][\w-]+$/.test(selector) && customize.rulesFor(code.css || '', selector));
    classification = !code.css?.trim() ? 'selector-no-css'
      : candidates.length !== 1 ? 'selector-ambiguous'
      : existingControls.length ? 'selector-candidate' : 'selector-candidate-no-controls';
  } else if (warning.message.startsWith('exact source duplicate of ')) classification = 'source-duplicate';
  else if (warning.message === 'animation has no component-level reduced-motion fallback') classification = 'reduced-motion-missing';
  else throw new Error('Unclassified factory warning: ' + warning.message);

  const scopedControls = candidates.length === 1
    ? customize.analyze(code, candidates[0]).map(control => control.key).filter(key => !existingControls.includes(key))
    : [];
  return { ...warning, componentId: component.id, classification, candidates, existingControls, scopedControls };
}

function readEvidence(file, revision, byId) {
  const bytes = fs.readFileSync(file);
  const report = JSON.parse(bytes);
  assert.equal(report.sourceRevision, revision, 'Evidence is for a different revision');
  assert.equal(report.recipesDirty, false, 'Dirty recipe evidence is ineligible');
  assert.equal(report.schema, 'codely-quality-engine/1');
  const records = new Map();
  for (const row of report.components) {
    assert.equal(row.sourceRevision, revision);
    assert.equal(row.recipesDirty, false);
    assert.equal(row.category, byId.get(row.componentId)?.category);
    assert.equal(row.fingerprint.sha256, byId.get(row.componentId)?.fingerprint.sha256,
      'Fingerprint mismatch for ' + row.componentId);
    assert.ok(!records.has(row.componentId), 'Duplicate engine evidence row ' + row.componentId);
    records.set(row.componentId, row);
  }
  return { records, source: { file: path.basename(file), sha256: digest(bytes), browser: report.browser, viewports: report.options.viewports } };
}

function readHttpEvidence(file, revision, byId) {
  const records = new Map();
  if (!file) return { records, source: null };
  const bytes = fs.readFileSync(file);
  const report = JSON.parse(bytes);
  assert.equal(report.schemaVersion, 1);
  assert.equal(report.revision, revision, 'HTTP evidence is for a different revision');
  for (const row of report.rows) {
    const component = byId.get(row.id);
    assert.ok(component && component.fingerprint.sha256 === row.fingerprint && component.category === row.category,
      'HTTP evidence component mismatch for ' + row.id);
    assert.ok(!records.has(row.id), 'Duplicate HTTP evidence row ' + row.id);
    records.set(row.id, row);
  }
  return { records, source: { file: path.basename(file), sha256: digest(bytes), browser: report.browser } };
}

function build(root, revision, evidenceFile, baselineFile, httpEvidenceFile) {
  const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 }).trim();
  assert.match(revision, /^[0-9a-f]{40}$/);
  assert.equal(git('rev-parse', 'HEAD'), revision);
  assert.equal(git('status', '--porcelain'), '', 'Use a clean isolated candidate checkout');
  const { loadInventory, idChecks } = require(path.join(root, 'tools/quality/lib/inventory.js'));
  const { htmlLint, cssStatic, assetRefs } = require(path.join(root, 'tools/quality/lib/static-checks.js'));
  const customize = require(path.join(root, 'core/customize.js'));
  const inv = loadInventory(root);
  const byId = new Map(inv.components.map(component => [component.id, component]));
  assert.equal(byId.size, inv.components.length, 'Duplicate recipe IDs');
  const bySource = new Map(inv.components.map(component => [sourceKey(component.sourceFile, component.sourceIndex), component]));
  const factory = execFileSync(process.execPath, ['tools/component-factory.js', 'audit'], { cwd: root, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
  assert.match(factory, /^Errors: 0$/m);
  const warnings = parseWarnings(factory).map(warning => {
    const component = bySource.get(warning.source);
    assert.ok(component, 'Warning has no registry source: ' + warning.source);
    return classifyWarning(warning, component, customize);
  });
  const warningsById = Map.groupBy(warnings, warning => warning.componentId);
  const evidence = evidenceFile ? readEvidence(evidenceFile, revision, byId) : { records: new Map(), source: null };
  const httpEvidence = readHttpEvidence(httpEvidenceFile, revision, byId);
  const jsonById = new Map(inv.registryJson.components.map(component => [component.id, component]));
  const categories = new Set(inv.registryJson.categories.map(category => category.id));
  const ids = idChecks(inv);
  assert.equal(ids.orphans.length, 0, 'Orphan registry IDs');
  assert.equal(jsonById.size, inv.registryJson.components.length, 'Duplicate generated registry IDs');

  const components = inv.components.map(component => {
    const { id, category, fingerprint, recipe } = component;
    const meta = jsonById.get(id);
    const code = { html: recipe.h, css: recipe.css, js: recipe.js };
    const html = htmlLint(code.html);
    const css = cssStatic(code.css, component.selector, (code.html || '') + (code.js || ''));
    const assets = assetRefs(code);
    const automated = evidence.records.get(id);
    const http = httpEvidence.records.get(id);
    const parsedJs = !code.js ? 'not-applicable' : (() => {
      try { new vm.Script(code.js); return 'pass'; } catch { return 'fail'; }
    })();
    const staticChecks = {
      registration: component.loaded && component.inRegistryJson && !ids.perComponent.get(id)?.length ? 'pass' : 'fail',
      category: categories.has(category) && meta?.category === category ? 'pass' : 'fail',
      metadata: meta?.name && meta?.description && meta?.complexity && meta?.frameworks?.length && Array.isArray(meta?.dependencies) ? 'pass' : 'fail',
      html: html.status,
      css: css.status,
      javascript: parsedJs,
      assetReferences: assets.status,
    };
    const warningTypes = (warningsById.get(id) || []).map(warning => warning.classification);
    return {
      id, category, fingerprint: fingerprint.sha256, source: sourceKey(component.sourceFile, component.sourceIndex),
      declaredFrameworks: meta?.frameworks || [], declaredDependencies: meta?.dependencies || [],
      designStyles: meta?.designStyles || [], complexity: meta?.complexity || null,
      checks: staticChecks,
      browserChecks: automated ? Object.fromEntries(Object.entries(automated.checks).map(([key, value]) => [key, value.status])) : null,
      httpSampleStatus: http?.status || null,
      evidence: automated || http ? { engineRecordId: automated ? id : null, httpRecordId: http ? id : null } : null,
      knownLimitations: warningTypes,
      remediationStatus: automated?.overall === 'fail' || http?.status === 'failed' ? 'runtime-finding-needs-triage'
        : warningTypes.length ? 'source-warning-triaged' : 'no-factory-warning',
      certificationStatus: staticChecks.registration !== 'pass' ? 'unregistered' : (automated || http) ? 'automated-evidence-only' : 'registered',
    };
  });
  const runtimeTree = git('ls-tree', '-r', 'HEAD', '--', 'index.html', 'app.js', 'lab.js', 'runtime-loader.js', 'platform.css', 'style.css', 'platform-studio.css', 'lab.css', 'styles', 'platform', 'core', 'content', 'server', 'serve.js', 'recipe-accessibility.js', 'data/runtime-index.js', 'data/chunks', 'package.json', 'package-lock.json');
  const sharedRuntimeSha256 = digest(runtimeTree);
  const baseline = baselineFile && baselineFile !== '-' ? JSON.parse(fs.readFileSync(baselineFile, 'utf8')) : null;
  const old = new Map((baseline?.components || []).map(component => [component.id, component.fingerprint]));
  const delta = baseline ? {
    revision: baseline.revision,
    sharedRuntimeChanged: baseline.sharedRuntimeSha256 !== sharedRuntimeSha256,
    changedOrAddedIds: components.filter(component => old.get(component.id) !== component.fingerprint).map(component => component.id),
    removedIds: [...old.keys()].filter(id => !byId.has(id)),
  } : null;
  const warningCounts = Object.fromEntries([...Map.groupBy(warnings, warning => warning.classification)]
    .map(([type, rows]) => [type, rows.length]));
  const report = {
    schemaVersion: 1, revision, sharedRuntimeSha256, categories: [...categories], delta,
    summary: { components: components.length, categories: categories.size, warnings: warnings.length,
      warnedComponents: warningsById.size, engineEvidence: evidence.records.size, httpEvidence: httpEvidence.records.size, fullyCertified: 0, warningCounts },
    evidence: { engine: evidence.source, standaloneHttp: httpEvidence.source, factoryAuditSha256: digest(factory) },
    policy: Object.fromEntries(Object.entries(POLICY).map(([type, entry]) => [type, {
      ...entry, impactStatus: 'source triage; separate runtime evidence required',
      accessibility: type === 'reduced-motion-missing' ? 'possible motion barrier' : 'no impact inferred from warning alone',
      export: 'verify default and customized parity when applicable',
      compatibility: 'verify supported browser and format profiles separately',
      owner: 'Codex 02 (component implementation triage), Claude 02 (product intent)',
      reproduce: 'npm run components:audit; locate the exact recipe file and index',
    }])),
    warnings, components,
  };
  const failures = components.filter(component =>
    ['registration', 'category', 'metadata', 'javascript'].some(check => component.checks[check] === 'fail'));
  return { report, failures };
}

module.exports = { parseWarnings, classifyWarning, readEvidence };
if (require.main === module) {
  const [root, revision, output, evidence, baseline, httpEvidence] = process.argv.slice(2);
  assert.ok(root && revision && output, 'Usage: node component-certification.cjs <clean checkout> <full SHA> <output.json> [engine report or -] [previous register or -] [HTTP evidence]');
  const { report, failures } = build(path.resolve(root), revision, evidence && evidence !== '-' ? evidence : null, baseline, httpEvidence);
  // One record per line keeps provenance reviewable in Git without expanding thousands of small arrays.
  const { warnings, components, ...header } = report;
  const lines = JSON.stringify(header, null, 2).trimEnd().slice(0, -1)
    + ',\n  "warnings": [\n    ' + warnings.map(row => JSON.stringify(row)).join(',\n    ')
    + '\n  ],\n  "components": [\n    ' + components.map(row => JSON.stringify(row)).join(',\n    ') + '\n  ]\n}\n';
  fs.writeFileSync(output, lines);
  console.log(JSON.stringify(report.summary));
  if (failures.length) {
    console.error('Registry gate failed: ' + failures.map(row => row.id).join(', '));
    process.exitCode = 1;
  }
}
