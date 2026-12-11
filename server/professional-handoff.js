'use strict';
const crypto = require('crypto');
const Zip = require('../core/zip.js');

function esc(value) { return String(value == null ? '' : value).replace(/[\r\n]+/g, ' ').trim(); }
function lines(title, values) { return ['## ' + title, ''].concat(values && values.length ? values.map(function (value) { return '- ' + esc(value); }) : ['- Not specified'], ['']); }
function sha(content) { return crypto.createHash('sha256').update(Buffer.from(typeof content === 'string' ? content : content)).digest('hex'); }
function build(options) {
  const workspaceRecord = options.workspace, workspace = workspaceRecord.workspace, projectEnvelope = options.project, project = projectEnvelope.project;
  const ref = workspace.projectRefs.find(function (item) { return item.projectId === projectEnvelope.id; });
  if (!ref || ref.projectRevision !== projectEnvelope.revision) throw new Error('The handoff must target the linked project revision.');
  const brand = ref.brandProfileId ? workspace.brandProfiles.find(function (item) { return item.id === ref.brandProfileId; }) : null;
  const brief = ref.briefId ? workspace.briefs.find(function (item) { return item.id === ref.briefId; }) : null;
  const files = (options.projectFiles || []).map(function (file) { return { path: String(file.path), content: file.content }; });
  const client = ['# Client workspace', '', '- Workspace: ' + workspace.name, '- Organization: ' + workspace.organizationName, '- Project: ' + project.name, '- Project revision: ' + projectEnvelope.revision, ''].join('\n');
  const brandDoc = brand ? ['# Brand profile', '', '- Name: ' + brand.name, '- Tone: ' + (brand.tone || 'Not specified'), '- Personality: ' + (brand.personality.join(', ') || 'Not specified'), '- Motion: ' + (brand.motionGuidelines || 'Not specified'), '', '## Implementation instructions', '', brand.instructions || 'No additional instructions.', ''].join('\n') : '# Brand profile\n\nNo brand profile was linked to this project revision.\n';
  let briefDoc = ['# Creative brief', ''];
  if (!brief) briefDoc.push('No creative brief was linked to this project revision.', '');
  else { briefDoc.push('- Name: ' + brief.name, ''); briefDoc = briefDoc.concat(lines('Business objectives', brief.businessObjectives), lines('Target audiences', brief.targetAudiences), lines('Project requirements', brief.projectRequirements), lines('Required pages or screens', brief.requiredPages), lines('Functional requirements', brief.functionalRequirements), ['## Creative direction', '', brief.creativeDirection || 'Not specified', ''], lines('Technical preferences', brief.technicalPreferences), lines('Deliverables', brief.deliverables), lines('Acceptance criteria', brief.acceptanceCriteria)); }
  const approvals = workspaceRecord.approvals.filter(function (item) { return item.projectId === projectEnvelope.id && item.projectRevision === projectEnvelope.revision; });
  const approvalDoc = ['# Approval history', ''].concat(approvals.length ? approvals.map(function (item) { return '- ' + item.createdAt + ' — ' + item.reviewerName + ': **' + item.status.replace(/_/g, ' ') + '**' + (item.note ? ' — ' + item.note : ''); }) : ['No approval has been recorded for this revision.'], ['']).join('\n');
  const quality = options.quality || { findings: [], counts: { error: 0, warning: 0, info: 1 }, note: 'Canonical Quality Engine was not applicable to this Creator specification package.' };
  const setup = ['# Setup and maintenance', '', 'This package is a professional handoff for the exact project revision named above.', '', '1. Read `CREATIVE_BRIEF.md` and `BRAND.md` before changing the project.', '2. Inspect `project.json` and `design-tokens.json` for the canonical configuration available in this package.', '3. Treat files listed as specifications as implementation guidance, not hosted functionality.', '4. Re-run Codely quality and accessibility checks after implementation changes.', ''].join('\n');
  const sourcePaths = files.filter(function (file) { return /(^|\/)(index\.html|assets\/.*\.(css|js))$/.test(file.path); }).map(function (file) { return file.path; });
  const limitations = ['# Known limitations', '', sourcePaths.length ? 'Included source files: ' + sourcePaths.join(', ') : 'No deployable website source is included. This package contains the supported project configuration, brand data, brief and design specifications.', '', 'Hosted form processing, private credentials, payment systems and external integrations are not included.', 'Platform-specific installation instructions are included only when a verified adapter produced them.', ''].join('\n');
  files.push({ path: 'CLIENT.md', content: client }, { path: 'BRAND.md', content: brandDoc }, { path: 'CREATIVE_BRIEF.md', content: briefDoc.join('\n') }, { path: 'APPROVALS.md', content: approvalDoc }, { path: 'QUALITY.json', content: JSON.stringify(quality, null, 2) + '\n' }, { path: 'SETUP.md', content: setup }, { path: 'LIMITATIONS.md', content: limitations });
  const manifest = { format: 'codely-professional-handoff', version: 1, workspaceId: workspaceRecord.id, projectId: projectEnvelope.id, projectRevision: projectEnvelope.revision, generatedAt: options.generatedAt || new Date(2000, 0, 1).toISOString(), files: files.map(function (file) { return { path: file.path, bytes: Buffer.byteLength(file.content), sha256: sha(file.content) }; }), sourceIncluded: sourcePaths.length > 0, hostedDependenciesIncluded: false };
  files.push({ path: 'HANDOFF.json', content: JSON.stringify(manifest, null, 2) + '\n' });
  return { files: files, manifest: manifest, zip: Zip.create(files, options.when || new Date(2000, 0, 1)) };
}
module.exports = { build };
