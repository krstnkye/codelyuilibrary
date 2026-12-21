#!/usr/bin/env node
'use strict';
/*
 * Codely Component Quality Report v1 (Codex 03's authoritative contract,
 * qa/agent03/component-quality-report-v1.schema.json) for the Automated
 * Quality Engine.
 *
 *   buildReport(...)       native engine records -> contract report (run.kind "native")
 *   validateSchema(doc)    JSON Schema Draft 2020-12 validation (the keywords the
 *                          contract uses; no third-party dependency)
 *   validateSemantics(doc, baseDir)
 *                          cross-row uniqueness, profile and artifact references,
 *                          artifact hashes, gate-specific evidence rules
 *
 *   node tools/quality/contract.js validate <report.json>   (exit 1 on any error)
 *
 * The engine is automated evidence only: keyboard, pointer and manual
 * accessibility gates are always MANUAL_REVIEW, and nothing here writes to or
 * reads from Codex 03's independent acceptance ledger.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..', '..');
const SCHEMA_PATH = path.join(ROOT, 'qa', 'agent03', 'component-quality-report-v1.schema.json');
const SCHEMA_SHA256 = 'f25b5a20f1711fef111f893da081d36a099cfcaa7ce139e068a07237b61f3728';
const PRODUCER = 'tools/quality/engine.js';
const PRODUCER_VERSION = '1.1.0';
const POLICY = 'codely-quality-engine-policy-1: contrast<3:1 fails; overflow>0px with unclipped offenders fails; reduced motion = no long/infinite running animation under reduce';
const GATES = ['preview', 'responsive', 'customization', 'clipboard', 'download', 'baselineZip', 'customizedZip', 'keyboard', 'pointer', 'automatedAccessibility', 'manualAccessibility', 'print'];
/* Files whose behaviour every component's checks depend on. */
const SHARED_RUNTIME = ['index.html', 'app.js', 'lab.js', 'recipe-accessibility.js', 'core/sandbox.js', 'core/customize.js', 'core/convert.js', 'core/zip.js', 'core/registry.js', 'core/brand.js', 'platform/shell.js', 'platform/library.js', 'serve.js'];

const sha = (b) => crypto.createHash('sha256').update(b).digest('hex');

/* ---------------- JSON Schema Draft 2020-12 (subset used by the contract) ---------------- */
function validateSchema(doc, schema) {
  schema = schema || JSON.parse(fs.readFileSync(SCHEMA_PATH, 'utf8'));
  const errors = [];
  const typeOf = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : Number.isInteger(v) ? 'integer' : typeof v);
  const isType = (v, t) => t === 'number' ? typeof v === 'number' : t === 'integer' ? Number.isInteger(v) : typeOf(v) === t;
  const resolve = (ref) => ref.replace(/^#\//, '').split('/').reduce((o, k) => o[k], schema);
  function check(v, s, at) {
    const errs = [];
    const e = (m) => errs.push(at + ': ' + m);
    if (s.$ref) errs.push(...check(v, resolve(s.$ref), at));
    if (s.type && !isType(v, s.type)) { e('expected ' + s.type + ', got ' + typeOf(v)); return errs; }
    if ('const' in s && JSON.stringify(v) !== JSON.stringify(s.const)) e('must equal ' + JSON.stringify(s.const));
    if (s.enum && !s.enum.some((x) => JSON.stringify(x) === JSON.stringify(v))) e('must be one of ' + s.enum.join(', '));
    if (typeof v === 'string') {
      if (s.minLength != null && v.length < s.minLength) e('shorter than ' + s.minLength);
      if (s.pattern && !new RegExp(s.pattern, 'u').test(v)) e('does not match ' + s.pattern);
      if (s.format === 'date-time' && !(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.test(v) && !isNaN(Date.parse(v)))) e('not a date-time');
    }
    if (typeof v === 'number') {
      if (s.minimum != null && v < s.minimum) e('below minimum ' + s.minimum);
      if (s.exclusiveMinimum != null && v <= s.exclusiveMinimum) e('not above ' + s.exclusiveMinimum);
    }
    if (Array.isArray(v)) {
      if (s.items) v.forEach((x, i) => errs.push(...check(x, s.items, at + '[' + i + ']')));
      if (s.uniqueItems && new Set(v.map((x) => JSON.stringify(x))).size !== v.length) e('items are not unique');
    }
    if (typeOf(v) === 'object') {
      for (const k of s.required || []) if (!(k in v)) e('missing required property ' + k);
      for (const [k, sub] of Object.entries(s.properties || {})) if (k in v) errs.push(...check(v[k], sub, at + '.' + k));
      if (s.additionalProperties === false) for (const k of Object.keys(v)) if (!(s.properties || {})[k]) e('unexpected property ' + k);
    }
    if (s.anyOf && !s.anyOf.some((sub) => check(v, sub, at).length === 0)) e('matches none of anyOf');
    for (const sub of s.allOf || []) {
      if (sub.if) { if (check(v, sub.if, at).length === 0) { if (sub.then) errs.push(...check(v, sub.then, at)); } else if (sub.else) errs.push(...check(v, sub.else, at)); }
      else errs.push(...check(v, sub, at));
    }
    return errs;
  }
  errors.push(...check(doc, schema, '$'));
  return errors;
}

/* ---------------- semantic evidence rules ----------------
   Hash evidence for clipboard, download and customization is required of native
   reports; legacy imports (like the contract's example) may lack it. ZIP PASS needs
   retained hashes in both, matching the example's PARTIAL for unretained hashes. */
function validateSemantics(doc, baseDir) {
  const errors = [];
  const e = (m) => errors.push(m);
  const profiles = new Map();
  for (const p of doc.profiles || []) { if (profiles.has(p.id)) e(`profile ${p.id} is defined twice`); profiles.set(p.id, p); }
  const artifacts = new Map();
  for (const a of doc.artifacts || []) {
    if (artifacts.has(a.id)) e(`artifact ${a.id} is defined twice`);
    artifacts.set(a.id, a);
    if (baseDir) {
      const file = path.join(baseDir, a.path);
      if (!fs.existsSync(file)) e(`artifact ${a.id}: file ${a.path} is missing`);
      else if (sha(fs.readFileSync(file)) !== a.sha256) e(`artifact ${a.id}: sha256 does not match ${a.path}`);
    }
  }
  const usedArtifacts = (list, where) => { for (const id of list || []) if (!artifacts.has(id)) e(`${where}: unknown artifact ${id}`); };
  const ids = new Set();
  for (const c of doc.components || []) {
    if (ids.has(c.id)) e(`component ${c.id} appears twice`);
    ids.add(c.id);
    if (c.attempted && !c.results.length) e(`${c.id}: attempted but has no results`);
    if (!c.attempted && c.results.length) e(`${c.id}: has results but attempted is false`);
    if (doc.run.kind === 'native' && (!c.fingerprint || c.fingerprint.algorithm !== 'codely-loaded-recipe-v1')) e(`${c.id}: native reports need a codely-loaded-recipe-v1 fingerprint`);
    const seen = new Set();
    for (const r of c.results) {
      const where = `${c.id} [${r.profileId} #${r.attempt}]`;
      const key = r.profileId + '#' + r.attempt;
      if (seen.has(key)) e(`${where}: duplicate profile/attempt row`);
      seen.add(key);
      if (!profiles.has(r.profileId)) e(`${where}: unknown profile`);
      const native = doc.run.kind === 'native';
      for (const [g, gate] of Object.entries(r.gates)) {
        usedArtifacts(gate.artifacts, `${where} ${g}`);
        const m = gate.measurements || {};
        if (gate.status === 'FAIL' && !r.failures.some((f) => f.gate === g)) e(`${where} ${g}: FAIL without a failure record`);
        if (g === 'responsive' && gate.status === 'PASS' && m.overflowCssPx !== 0) e(`${where} responsive PASS needs measurements.overflowCssPx = 0`);
        if (g === 'responsive' && gate.status === 'FAIL' && !(m.overflowCssPx > 0)) e(`${where} responsive FAIL needs measurements.overflowCssPx > 0`);
        if (native && g === 'clipboard' && gate.status === 'PASS' && !(m.expectedSha256 && m.expectedSha256 === m.observedSha256)) e(`${where} clipboard PASS needs equal expectedSha256/observedSha256`);
        if (native && g === 'download' && gate.status === 'PASS' && !(Array.isArray(m.files) && m.files.length && m.files.every((x) => x.expectedSha256 && x.expectedSha256 === x.observedSha256))) e(`${where} download PASS needs a matching sha256 for every downloaded file`);
        if ((g === 'baselineZip' || g === 'customizedZip') && gate.status === 'PASS' && !(m.zipSha256 && Array.isArray(m.files) && m.files.length && m.files.every((x) => x.expectedSha256 && x.expectedSha256 === x.observedSha256))) e(`${where} ${g} PASS needs zipSha256 and matching entry hashes`);
        if (native && g === 'customization' && gate.status === 'PASS' && !(m.controls > 0)) e(`${where} customization PASS needs measurements.controls > 0`);
        if (doc.run.kind === 'native' && doc.run.producer === PRODUCER && ['keyboard', 'pointer', 'manualAccessibility'].includes(g) && gate.status === 'PASS') e(`${where} ${g}: the automated engine cannot PASS a manual gate`);
      }
      for (const f of r.failures) {
        usedArtifacts(f.artifacts, `${where} failure ${f.code}`);
        if (!r.gates[f.gate] || !['FAIL', 'BLOCKED'].includes(r.gates[f.gate].status)) e(`${where}: failure ${f.code} points at gate ${f.gate}, which is not FAIL or BLOCKED`);
      }
    }
  }
  for (const id of doc.selection || []) if (!ids.has(id)) e(`selected component ${id} has no component row`);
  if (doc.run.complete) for (const c of doc.components || []) if (!c.attempted) e(`run.complete is true but ${c.id} was not attempted`);
  if (doc.run.registryCount < (doc.components || []).filter((c) => !c.fixture).length) e('registryCount is smaller than the number of components');
  return errors;
}

/* ---------------- native records -> contract ---------------- */
function runFacts(root, inventory) {
  const git = (args) => { try { return execFileSync('git', args, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 256 << 20 }); } catch (e) { return Buffer.from(''); } };
  const status = git(['status', '--porcelain', '--untracked-files=no']).toString().trim();
  const dirty = status.length > 0;
  const registrySha256 = sha(inventory.components.filter((c) => c.loaded && !c.duplicateOf).map((c) => c.id + ' ' + c.fingerprint.sha256).sort().join('\n'));
  const sharedRuntimeSha256 = sha(SHARED_RUNTIME.map((f) => f + ' ' + (fs.existsSync(path.join(root, f)) ? sha(fs.readFileSync(path.join(root, f))) : 'missing')).join('\n'));
  return { dirty, sourceDiffSha256: dirty ? sha(git(['diff', 'HEAD', '--binary'])) : null, registrySha256, sharedRuntimeSha256 };
}

function profilesFor(viewports, browser, fixtureRevision) {
  const out = viewports.map((w) => ({ id: 'screen-' + w, width: w, height: w < 768 ? 740 : 900, dpr: 1, browser, theme: 'dark', motion: 'normal', media: 'screen', fixtureId: 'codely-sandbox-preview', fixtureRevision }));
  out.push({ id: 'screen-390-reduce', width: 390, height: 740, dpr: 1, browser, theme: 'dark', motion: 'reduce', media: 'screen', fixtureId: 'codely-sandbox-preview', fixtureRevision });
  out.push({ id: 'export-390', width: 390, height: 740, dpr: 1, browser, theme: 'light', motion: 'normal', media: 'screen', fixtureId: 'standalone-html-export-file', fixtureRevision });
  out.push({ id: 'export-1440', width: 1440, height: 900, dpr: 1, browser, theme: 'light', motion: 'normal', media: 'screen', fixtureId: 'standalone-html-export-file', fixtureRevision });
  out.push({ id: 'app-1280x800', width: 1280, height: 800, dpr: 1, browser, theme: 'dark', motion: 'normal', media: 'screen', fixtureId: 'codely-component-page', fixtureRevision });
  return out;
}

function gatesSkeleton(note) {
  const g = {};
  for (const k of GATES) g[k] = { status: 'NOT_TESTED', reason: note };
  g.keyboard = { status: 'MANUAL_REVIEW', reason: 'Keyboard interaction is outside automated scope' };
  g.pointer = { status: 'MANUAL_REVIEW', reason: 'Pointer interaction is outside automated scope' };
  g.manualAccessibility = { status: 'MANUAL_REVIEW', reason: 'Manual accessibility review is required; automated checks are not certification' };
  g.print = { status: 'NOT_TESTED', reason: 'Screen-only run' };
  return g;
}

/* classifications: { [componentId]: { [checkId]: class | { class, label, note } } }, class = application|harness|environment|unknown */
function buildReport({ records, attempts, selection, inventory, root, runId, startedAt, endedAt, complete, viewports, browser, reportDir, classifications }) {
  const facts = runFacts(root, inventory);
  const revision = inventory.git.revision;
  const fixtureRevision = PRODUCER_VERSION + '+' + facts.sharedRuntimeSha256.slice(0, 12);
  const profiles = profilesFor(viewports, browser || 'unknown', fixtureRevision);
  const artifacts = new Map();
  const art = (rel, kind) => {
    if (!rel) return null;
    const file = path.join(reportDir, rel);
    if (!fs.existsSync(file)) return null;
    const id = 'artifact:' + rel;
    if (!artifacts.has(id)) artifacts.set(id, { id, path: rel.replace(/\\/g, '/'), sha256: sha(fs.readFileSync(file)), kind });
    return id;
  };
  /* Unreviewed failures are 'unknown' until a person classifies them (docs/quality/classifications.json);
     entries may be a class string or { class, label, note }. */
  const classOf = (cid, check) => { const v = classifications && classifications[cid] && classifications[cid][check]; return (v && (typeof v === 'string' ? v : v.class)) || 'unknown'; };
  const status = (c) => (!c ? 'NOT_TESTED' : c.status === 'pass' ? 'PASS' : c.status === 'fail' ? 'FAIL' : c.reason === 'engine-error' ? 'BLOCKED' : c.reason === 'not selected' || c.status === 'untested' ? 'NOT_TESTED' : 'NOT_APPLICABLE');

  const components = [];
  const byId = new Map(inventory.components.map((c) => [c.id, c]));
  for (const id of selection) {
    const comp = byId.get(id);
    const recs = attempts.get(id) || [];
    const row = { id, sourcePath: comp ? comp.sourceFile : null, fingerprint: comp ? { algorithm: 'codely-loaded-recipe-v1', sha256: comp.fingerprint.sha256 } : null, attempted: recs.length > 0, results: [] };
    let attemptNo = 0;
    for (const rec of recs) {
      /* Earlier attempts inside one record that ended in an engine error. */
      for (const h of rec.failedAttempts || []) {
        attemptNo++;
        for (const p of profiles) {
          const gates = gatesSkeleton('Attempt ended in an engine error before this gate ran');
          for (const k of GATES) if (gates[k].status === 'NOT_TESTED' && k !== 'print') gates[k] = { status: 'BLOCKED', reason: 'Engine error: ' + h.error };
          row.results.push({ profileId: p.id, attempt: attemptNo, gates, failures: [{ gate: 'preview', code: 'engine-error', class: 'harness', expected: 'The engine completes the component', actual: h.error, reproduction: rec.reproduce }] });
        }
      }
      attemptNo++;
      const ck = rec.checks;
      const repro = rec.reproduce;
      for (const p of profiles) {
        const gates = gatesSkeleton('Evaluated in another profile of this attempt');
        const failures = [];
        const fail = (gate, code, expected, actual, arts) => failures.push({ gate, code, class: classOf(id, code), expected, actual: actual || 'see gate reason', reproduction: repro, ...(arts && arts.length ? { artifacts: arts } : {}) });
        if (p.id.startsWith('screen-') && p.motion === 'normal') {
          const w = String(p.width), v = rec.viewportMeasurements && rec.viewportMeasurements[w];
          const shot = v && art(v.screenshot, 'screenshot');
          if (!v) gates.preview = { status: 'NOT_TESTED', reason: 'Preview checks were not selected' };
          else {
            const pv = v.loadError ? 'load' : v.errors.length ? 'runtime' : v.visibleAreaPx === 0 ? 'empty' : null;
            gates.preview = { status: pv ? 'FAIL' : 'PASS', reason: pv === 'load' ? 'Preview did not load: ' + v.loadError : pv === 'runtime' ? 'Runtime errors in the preview' : pv === 'empty' ? 'Preview renders nothing visible' : 'Preview loaded with visible content and no runtime errors', measurements: { visibleAreaPx: v.visibleAreaPx, rootWidthPx: v.root ? v.root.w : null, rootHeightPx: v.root ? v.root.h : null, runtimeErrors: v.errors.length }, ...(shot ? { artifacts: [shot] } : {}) };
            if (pv) fail('preview', pv === 'runtime' ? 'js-runtime' : pv === 'empty' ? 'nonzero-size' : 'preview-render', pv === 'runtime' ? 'No runtime or console errors' : 'A visible preview', pv === 'runtime' ? v.errors.slice(0, 3).join(' | ') : pv === 'load' ? v.loadError : 'visible area 0 px²', shot ? [shot] : null);
            const failing = ck['no-h-overflow'] && (ck['no-h-overflow'].failingViewports || []).map(String).includes(w);
            if (failing) { gates.responsive = { status: 'FAIL', reason: 'Horizontal overflow at ' + w + 'px', measurements: { overflowCssPx: v.overflowCssPx, offenders: v.overflowOffenders }, ...(shot ? { artifacts: [shot] } : {}) }; fail('responsive', 'no-h-overflow', 'No horizontal overflow (0 px)', v.overflowCssPx + ' px: ' + v.overflowOffenders.map((o) => o.el + '→' + o.right).join(', '), shot ? [shot] : null); }
            else if (v.overflowCssPx === 0) gates.responsive = { status: 'PASS', reason: 'No document overflow at ' + w + 'px', measurements: { overflowCssPx: 0 } };
            else if (v.overflowCssPx != null) gates.responsive = { status: 'MANUAL_REVIEW', reason: 'Overflow comes only from fixed or clipped elements', measurements: { overflowCssPx: v.overflowCssPx } };
            if (p.width === 1024) {
              const n = ck['accessible-names'], c = ck.contrast;
              const st = [status(n), status(c)];
              const meas = { unnamedInteractive: v.unnamed ? v.unnamed.length : null, contrastSampled: v.contrast ? v.contrast.sampled : null, contrastBelow3: v.contrast ? v.contrast.lowCount : null };
              if (st.includes('FAIL')) {
                gates.automatedAccessibility = { status: 'FAIL', reason: 'Automated accessibility signals failed', measurements: meas, ...(shot ? { artifacts: [shot] } : {}) };
                if (st[0] === 'FAIL') fail('automatedAccessibility', 'accessible-names', 'Every interactive element has an accessible name', n.problems.join('; '));
                if (st[1] === 'FAIL') fail('automatedAccessibility', 'contrast', 'Text contrast of at least 3:1', c.problems.join('; '), shot ? [shot] : null);
              } else if (st[0] === 'PASS' && st[1] === 'PASS') gates.automatedAccessibility = { status: 'PARTIAL', reason: 'Accessible names and obvious contrast pass; automated signals are not a full audit', measurements: meas };
              else gates.automatedAccessibility = { status: 'PARTIAL', reason: 'Accessible names ' + st[0] + ', contrast ' + st[1] + (c && c.reason ? ' (' + c.reason + ')' : ''), measurements: meas };
            } else gates.automatedAccessibility = { status: 'NOT_TESTED', reason: 'Automated accessibility is measured in profile screen-1024' };
          }
        } else if (p.id === 'screen-390-reduce') {
          const rm = ck['reduced-motion'], st = status(rm);
          const m = rec.reducedMotion || {};
          const shot = art(m.screenshot, 'screenshot');
          const meas = { normalRunning: m.normal ? m.normal.running : null, reducedRunning: m.reduced ? m.reduced.running : null, reducedLongOrInfinite: m.reduced ? m.reduced.longOrInfinite : null };
          if (st === 'FAIL') { gates.automatedAccessibility = { status: 'FAIL', reason: 'Motion keeps running under prefers-reduced-motion', measurements: meas, ...(shot ? { artifacts: [shot] } : {}) }; fail('automatedAccessibility', 'reduced-motion', 'No long or infinite animation under reduce', rm.problems.join('; '), shot ? [shot] : null); }
          else if (st === 'PASS') gates.automatedAccessibility = { status: 'PASS', reason: 'Running motion stops under prefers-reduced-motion', measurements: meas };
          else gates.automatedAccessibility = { status: rm && rm.reason && /manual review/.test(rm.reason) ? 'MANUAL_REVIEW' : st, reason: (rm && rm.reason) || 'Reduced motion was not tested', measurements: meas };
          gates.preview = { status: 'NOT_TESTED', reason: 'This profile measures motion only' };
        } else if (p.id.startsWith('export-')) {
          const w = p.width, x = rec.exportMeasurements && rec.exportMeasurements[w];
          if (!x) gates.preview = { status: 'NOT_TESTED', reason: 'Standalone export was not rendered' };
          else {
            const shot = art(x.screenshot, 'screenshot');
            const bad = x.errors.length || x.visibleAreaPx === 0;
            gates.preview = { status: bad ? 'FAIL' : 'PASS', reason: bad ? 'Exported page fails outside Codely' : 'Exported index.html renders from disk without errors', measurements: { visibleAreaPx: x.visibleAreaPx, runtimeErrors: x.errors.length }, ...(shot ? { artifacts: [shot] } : {}) };
            if (bad) fail('preview', 'standalone-export', 'Exported page renders with no errors', x.errors.length ? x.errors.slice(0, 3).join(' | ') : 'nothing visible', shot ? [shot] : null);
            const failing = ck['no-h-overflow'] && (ck['no-h-overflow'].failingViewports || []).includes('export-' + w);
            if (failing) { gates.responsive = { status: 'FAIL', reason: 'Exported page overflows at ' + w + 'px', measurements: { overflowCssPx: x.overflowCssPx, offenders: x.overflowOffenders }, ...(shot ? { artifacts: [shot] } : {}) }; fail('responsive', 'no-h-overflow', 'No horizontal overflow in the exported page', x.overflowCssPx + ' px', shot ? [shot] : null); }
            else if (x.overflowCssPx === 0) gates.responsive = { status: 'PASS', reason: 'No document overflow in the exported page', measurements: { overflowCssPx: 0 } };
            else gates.responsive = { status: 'MANUAL_REVIEW', reason: 'Overflow comes only from fixed or clipped elements', measurements: { overflowCssPx: x.overflowCssPx } };
          }
        } else if (p.id === 'app-1280x800') {
          const stat = ['id-unique', 'html-valid', 'css-valid', 'asset-refs'].map((k) => [k, ck[k]]);
          const bad = stat.filter(([, v]) => v && v.status === 'fail');
          gates.preview = { status: bad.length ? 'FAIL' : 'PASS', reason: bad.length ? 'Registry/source integrity failed: ' + bad.map(([k]) => k).join(', ') : 'ID, HTML, CSS and asset references are valid', measurements: Object.fromEntries(stat.map(([k, v]) => [k, v ? v.status : 'untested'])) };
          for (const [k, v] of bad) fail('preview', k, 'Valid ' + k, v.problems.join('; '));
          const ct = ck.controls;
          if (ct) {
            const st = status(ct);
            gates.customization = { status: st, reason: st === 'PASS' ? 'Every customization control changes the exported code without dropping CSS rules' : st === 'FAIL' ? 'Customization controls are broken' : (ct.reason || 'Not tested'), ...(ct.controls ? { measurements: { controls: ct.controls } } : {}) };
            if (st === 'FAIL') fail('customization', 'controls', 'Each control changes the output', ct.problems.join('; '));
          }
          const cb = ck.clipboard;
          if (cb) {
            const st = status(cb);
            gates.clipboard = { status: st, reason: st === 'PASS' ? 'Copied text equals the code shown and the default export file' : st === 'FAIL' ? 'Clipboard does not match' : (cb.reason || 'Not tested'), ...(cb.expectedSha256 ? { measurements: { expectedSha256: cb.expectedSha256, observedSha256: cb.observedSha256, shownSha256: cb.shownSha256 } } : {}) };
            if (st === 'FAIL') fail('clipboard', 'clipboard', 'Clipboard equals the shown code', cb.problems.join('; '));
          }
          const se = ck['standalone-export'];
          if (se) {
            let st = status(se);
            const files = (se.downloads || []).map((d) => ({ path: d.path, expectedSha256: d.expectedSha256, observedSha256: d.observedSha256 }));
            if (st === 'PASS' && !files.length) st = 'PARTIAL';
            gates.download = { status: st, reason: st === 'PASS' ? 'Every file downloaded from the code viewer matches the export byte for byte, and index.html works from disk' : st === 'PARTIAL' ? 'Export works from disk; viewer downloads were not exercised' : st === 'FAIL' ? 'Standalone export problem' : (se.reason || 'Not tested'), measurements: { files } };
            if (st === 'FAIL') fail('download', 'standalone-export', 'Downloads match the export and the page works outside Codely', se.problems.join('; '));
          }
          const zp = ck['zip-parity'];
          if (zp && zp.baseline) for (const [gate, z, label] of [['baselineZip', zp.baseline, 'default'], ['customizedZip', zp.customized, 'customized']]) {
            const st = z.status === 'pass' ? 'PASS' : 'FAIL';
            gates[gate] = { status: st, reason: st === 'PASS' ? 'ZIP html entries equal the ' + label + ' export byte for byte' : 'ZIP does not match the ' + label + ' export', measurements: { zipSha256: z.zipSha256 || null, entries: z.entries || 0, files: z.files || [], ...(z.control ? { control: z.control.key, value: String(z.control.to) } : {}) } };
            if (st === 'FAIL') fail(gate, 'zip-parity', 'ZIP matches the ' + label + ' export', z.problems.join('; '));
          } else if (zp) { for (const [gate, label] of [['baselineZip', 'default'], ['customizedZip', 'customized']]) { gates[gate] = { status: status(zp), reason: zp.reason || (zp.problems && zp.problems.length ? zp.problems.join('; ') : 'Not tested') }; if (gates[gate].status === 'FAIL') fail(gate, 'zip-parity', 'ZIP matches the ' + label + ' export', (zp.problems || []).join('; ')); } }
        }
        row.results.push({ profileId: p.id, attempt: attemptNo, gates, failures });
      }
    }
    components.push(row);
  }
  return {
    schemaVersion: 1,
    run: { kind: 'native', runId, producer: PRODUCER, producerVersion: PRODUCER_VERSION, revision, dirty: facts.dirty, sourceDiffSha256: facts.sourceDiffSha256, registryCount: inventory.components.filter((c) => c.loaded && !c.duplicateOf && !c.fixture).length || inventory.components.length, registrySha256: facts.registrySha256, sharedRuntimeSha256: facts.sharedRuntimeSha256, policyRevision: POLICY, environment: { os: os.type() + ' ' + os.release(), node: process.version, network: 'loopback-only' }, complete, startedAt, endedAt },
    selection,
    profiles,
    components,
    artifacts: [...artifacts.values()],
  };
}

function schemaIntact() { return fs.existsSync(SCHEMA_PATH) && sha(fs.readFileSync(SCHEMA_PATH)) === SCHEMA_SHA256; }

if (require.main === module) {
  const [cmd, file] = process.argv.slice(2);
  if (cmd !== 'validate' || !file) { console.error('usage: contract.js validate <report.json>'); process.exit(2); }
  if (!schemaIntact()) { console.error('qa/agent03/component-quality-report-v1.schema.json is missing or differs from the verified bytes (' + SCHEMA_SHA256 + ')'); process.exit(1); }
  const doc = JSON.parse(fs.readFileSync(file, 'utf8'));
  const s = validateSchema(doc), m = validateSemantics(doc, path.dirname(path.resolve(file)));
  for (const x of s) console.log('schema: ' + x);
  for (const x of m) console.log('semantic: ' + x);
  console.log(`${path.basename(file)}: ${s.length} schema error(s), ${m.length} semantic error(s)`);
  process.exit(s.length || m.length ? 1 : 0);
}

module.exports = { buildReport, validateSchema, validateSemantics, schemaIntact, SCHEMA_SHA256, GATES, PRODUCER_VERSION };
