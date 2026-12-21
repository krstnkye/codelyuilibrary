'use strict';
const crypto = require('crypto');
const Project = require('../core/project.js');
const ProjectBrain = require('../core/project-brain.js');
const Context = require('../core/project-context.js');
const Compiler = require('../core/project-compiler.js');
const Quality = require('../core/quality.js');
const Zip = require('../core/zip.js');

const FORMAT = 'codely-agent-pack', VERSION = 1;
const REQUIRED = ['README.md', 'AGENTS.md', 'CLAUDE.md', 'DESIGN.md', 'PRD.md', 'BUILD_PROMPT.md', 'ARCHITECTURE.md', 'DATABASE.md', 'API.md', 'SECURITY.md', 'MOTION.md', 'TASKS.md', 'PROGRESS.md', 'COMPONENTS.md', 'ACCESSIBILITY.md', 'IMPLEMENTATION.md', 'design-tokens.json', 'component-manifest.json', 'project-config.json', 'asset-manifest.json'];
function error(message, field) { const e = new Error(message); e.name = 'AgentPackError'; e.field = field || null; return e; }
function hash(content) { return crypto.createHash('sha256').update(Buffer.from(content)).digest('hex'); }
function safePath(value) {
  const path = String(value || '');
  return !!path && path.length <= 240 && !/[\\:\u0000-\u001f]/.test(path) && path.charAt(0) !== '/' && !/\/\//.test(path) && /^[A-Za-z0-9._/-]+$/.test(path) && path.split('/').every(function (part) { return part && part !== '.' && part !== '..' && part.charAt(0) !== '.' && !/^(node_modules)$/i.test(part); });
}
function secretLike(content) {
  const value = String(content || '');
  return /\b(?:api[_ -]?key|access[_ -]?token|password|secret)\s*[:=]\s*["']?[^\s"']{8,}/i.test(value) || /\bsk-[A-Za-z0-9_-]{10,}\b/.test(value) || /-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(value);
}
function bullets(values, empty) { return values.length ? values.map(function (value) { return '- ' + value; }).join('\n') : '- ' + empty; }
function fileMap(files) { const map = {}; files.forEach(function (file) { map[file.path] = file.content; }); return map; }
function selectedAssets(project, supplied) {
  supplied = supplied || [];
  if (!Array.isArray(supplied) || supplied.length > 100) throw error('authorizedAssets must contain at most 100 files.', 'authorizedAssets');
  const known = {}; project.assets.forEach(function (asset) { known[asset.id] = asset; });
  const byId = {}, files = []; let total = 0;
  supplied.forEach(function (entry, index) {
    if (!entry || !known[entry.id] || byId[entry.id]) throw error('authorizedAssets[' + index + '] must identify one unique project asset.', 'authorizedAssets[' + index + '].id');
    if (!safePath(entry.path) || entry.path.indexOf('assets/') !== 0) throw error('Authorized asset paths must be safe and begin with assets/.', 'authorizedAssets[' + index + '].path');
    if (typeof entry.content !== 'string' && !(entry.content instanceof Uint8Array) && !Buffer.isBuffer(entry.content)) throw error('Authorized asset content must be text or bytes.', 'authorizedAssets[' + index + '].content');
    const bytes = Buffer.byteLength(Buffer.from(entry.content)); total += bytes;
    if (bytes > 2 * 1024 * 1024 || total > 20 * 1024 * 1024) throw error('Authorized assets exceed the Agent Pack size limit.', 'authorizedAssets');
    byId[entry.id] = entry.path; files.push({ path: entry.path, content: entry.content });
  });
  return { paths: byId, files: files };
}
function exportProject(input, authorized) {
  const project = Project.copy(input);
  project.assets = project.assets.map(function (asset) { return { id: asset.id, name: asset.name, type: asset.type, source: authorized.paths[asset.id] || 'excluded-from-agent-pack', meta: {} }; });
  return Project.normalize(project);
}
function componentManifest(project) {
  const records = [];
  project.pages.forEach(function (page) { page.blocks.forEach(function (block) { records.push({ pageId: page.id, blockId: block.id, resourceId: block.resourceId, variant: block.variant, kind: block.kind, dependencies: block.dependencies }); }); });
  return { version: 1, records: records };
}
function docs(project, context, quality, compiled, assets) {
  const pages = project.pages.map(function (page) { return page.name + ' (`' + page.slug + '`)'; });
  const hosted = compiled.manifest.hostedRequirements || [];
  const components = componentManifest(project);
  const motion = [];
  project.pages.forEach(function (page) { page.blocks.forEach(function (block) { if (block.motion && block.motion.preset && block.motion.preset !== 'none') motion.push(page.name + ' / ' + block.id + ': ' + block.motion.preset); }); });
  const findings = quality.findings.map(function (item) { return '[' + item.severity + '/' + item.certainty + '] ' + item.code + ': ' + item.message; });
  const limits = ['This is a frontend-only standalone HTML/CSS/JavaScript implementation.', 'No database, authentication service, payment system or hosted form processor is included.', 'Only files and dependencies present in this package are supported.'];
  const common = ['Use `project-config.json` as the canonical product configuration.', 'Preserve resource IDs in `component-manifest.json`.', 'Preserve the values in `DESIGN.md` and `design-tokens.json` unless the user approves a design change.', 'Do not invent APIs, database tables, integrations or validation results.', 'Run the exported source independently after each material change.'];
  return [
    { path: 'README.md', content: '# ' + project.name + '\n\nCodely Agent Pack generated from a validated canonical project.\n\n## Start\n\nServe `index.html` with a static server. Read `PROJECT_SETUP.md`, `IMPLEMENTATION.md`, `DESIGN.md`, and `SECURITY.md` before editing.\n\n## Pages\n\n' + bullets(pages, 'No pages') + '\n\n## Limitations\n\n' + bullets(limits, 'None recorded') + '\n' },
    { path: 'AGENTS.md', content: '# Agent instructions\n\n' + bullets(common, 'Follow the canonical project') + '\n' },
    { path: 'CLAUDE.md', content: '# Claude Code instructions\n\n' + bullets(common, 'Follow the canonical project') + '\n' },
    { path: 'PRD.md', content: '# Product requirements\n\n- Project: ' + project.name + '\n- Type: ' + project.type + '\n- Description: ' + (project.description || 'Not specified') + '\n\n## Pages\n\n' + bullets(pages, 'No pages') + '\n\n## Forms\n\n' + bullets(project.forms.map(function (form) { return form.name + ' — submission mode: `' + form.submit.mode + '`'; }), 'No forms') + '\n' },
    { path: 'BUILD_PROMPT.md', content: context.markdown },
    { path: 'ARCHITECTURE.md', content: '# Architecture\n\n- Runtime: standalone HTML, CSS and JavaScript\n- Pages: ' + project.pages.length + '\n- Shared assets: `assets/style.css`, `assets/script.js`\n- Canonical configuration: `project-config.json`\n- Full-stack backend included: no\n\n' + bullets(limits, 'None recorded') + '\n' },
    { path: 'DATABASE.md', content: '# Database\n\nNo database schema or database client is included in this frontend-only package. Do not invent one. Define persistence separately if the project requirements are expanded and approved.\n' },
    { path: 'API.md', content: '# API and hosted functionality\n\n' + (hosted.length ? bullets(hosted.map(function (item) { return 'Form `' + item.formId + '` requires authorized endpoint `' + item.endpointId + '`; the endpoint and credentials are not included.'; }), 'No hosted requirements') : 'No hosted API is enabled. Display-only forms do not submit information.\n') + '\n' },
    { path: 'SECURITY.md', content: '# Security\n\n- No credentials or account records are included.\n- Preview untrusted changes in an opaque-origin sandbox.\n- Treat form handling as unavailable unless `API.md` names an authorized endpoint.\n- Validate imported paths and files before use.\n- Re-run the Quality Engine after changes.\n' },
    { path: 'MOTION.md', content: '# Motion\n\n' + bullets(motion, 'No project block enables a motion preset') + '\n\nAll motion must preserve the exported `prefers-reduced-motion` fallback.\n' },
    { path: 'TASKS.md', content: '# Tasks\n\n- [ ] Read the canonical configuration and Design Lock.\n- [ ] Serve and inspect every exported page.\n- [ ] Verify navigation and responsive layout.\n- [ ] Resolve measured Quality Engine errors before delivery.\n- [ ] Keep unsupported hosted functionality disabled.\n' },
    { path: 'PROGRESS.md', content: '# Progress checkpoint\n\n- Canonical configuration validated\n- Compatibility audit passed\n- Standalone source compiled\n- Quality findings recorded in `ACCESSIBILITY.md`\n- Agent Pack archive verified\n' },
    { path: 'COMPONENTS.md', content: '# Components\n\n' + bullets(components.records.map(function (item) { return '`' + item.pageId + '/' + item.blockId + '` — ' + (item.resourceId ? '`' + item.resourceId + '` variant `' + item.variant + '`' : 'local canonical block without an approved resource ID'); }), 'No components') + '\n' },
    { path: 'ACCESSIBILITY.md', content: '# Accessibility and quality findings\n\nQuality result: **' + (quality.ok ? 'passed' : 'blocked') + '**. Findings are labelled measured or heuristic.\n\n' + bullets(findings, 'No findings') + '\n' },
    { path: 'IMPLEMENTATION.md', content: '# Implementation\n\n1. Serve `index.html` from a static web server.\n2. Keep `assets/style.css` and `assets/script.js` with the exported pages.\n3. Use `project-config.json` and `component-manifest.json` when making targeted changes.\n4. Do not enable display-only forms or claim full-stack behavior.\n5. Re-run compatibility, quality and independent browser checks before delivery.\n' },
    { path: 'component-manifest.json', content: JSON.stringify(components, null, 2) + '\n' },
    { path: 'project-config.json', content: JSON.stringify(project, null, 2) + '\n' },
    { path: 'asset-manifest.json', content: JSON.stringify({ version: 1, assets: project.assets.map(function (asset) { return { id: asset.id, name: asset.name, type: asset.type, included: !!assets.paths[asset.id], path: assets.paths[asset.id] || null }; }) }, null, 2) + '\n' }
  ];
}
function verify(files) {
  const seen = {}, findings = [];
  files.forEach(function (file) {
    const key = String(file.path || '').toLowerCase();
    if (!safePath(file.path)) findings.push('Unsafe path: ' + file.path);
    if (seen[key]) findings.push('Duplicate path: ' + file.path); seen[key] = true;
    if (typeof file.content === 'string' && secretLike(file.content)) findings.push('Possible credential in ' + file.path);
  });
  REQUIRED.forEach(function (path) { if (!seen[path.toLowerCase()]) findings.push('Missing required file: ' + path); });
  return { ok: findings.length === 0, findings: findings };
}
function build(input, registry, options) {
  options = options || {};
  if (!registry || typeof registry.render !== 'function') throw error('A compatible approved Smart Block registry is required.', 'registry');
  if (options.framework && options.framework !== 'html' && options.framework !== 'standalone') throw error('Complete Agent Packs currently support standalone HTML only.', 'framework');
  const canonical = Project.normalize(input), assets = selectedAssets(canonical, options.authorizedAssets), project = exportProject(canonical, assets);
  const compiled = Compiler.compile(project, registry, { when: options.when });
  const quality = Quality.audit(project, registry, { compiled: compiled, platform: 'standalone' });
  if (!quality.ok) throw error('The project failed the Quality Engine and cannot be packaged.', 'quality');
  const brain = options.includeProjectBrain ? ProjectBrain.normalize(options.brain || {}) : ProjectBrain.empty();
  const context = Context.compose(project, brain, { task: options.task || 'continue', revision: options.revision, request: options.request || 'Implement and maintain the validated project without changing unrelated work.' });
  let files = compiled.files.map(function (file) { return { path: file.path === 'README.md' ? 'PROJECT_SETUP.md' : file.path, content: file.content }; }).concat(assets.files, docs(project, context, quality, compiled, assets));
  const validation = verify(files); if (!validation.ok) throw error('Agent Pack validation failed: ' + validation.findings.slice(0, 3).join('; '), 'files');
  const manifest = { format: FORMAT, version: VERSION, projectSchemaVersion: project.schemaVersion, projectName: project.name, framework: 'html', fullStack: false, sourceIncluded: true, projectBrainIncluded: !!options.includeProjectBrain, files: files.map(function (file) { return { path: file.path, bytes: Buffer.from(file.content).length, sha256: hash(file.content) }; }), limitations: ['No database or hosted backend is included.', 'External platform compatibility is not claimed.', 'Hosted integrations require separate authorized infrastructure.'] };
  files.push({ path: 'agent-pack.json', content: JSON.stringify(manifest, null, 2) + '\n' });
  const finalValidation = verify(files); if (!finalValidation.ok) throw error('Agent Pack validation failed: ' + finalValidation.findings.slice(0, 3).join('; '), 'files');
  return { project: project, context: context, quality: quality, files: files, manifest: manifest, zip: Zip.create(files, options.when || new Date(2000, 0, 1)) };
}
module.exports = { FORMAT, VERSION, REQUIRED, build, verify, safePath };
