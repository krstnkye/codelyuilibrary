/* Codely — versioned client workspace, Brand Vault and creative brief contracts. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyClientWorkspace = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var LIMITS = { name: 120, text: 4000, list: 100, brands: 50, briefs: 50, projects: 200, assets: 200 };
  function fail(message, field) { var e = new Error(message); e.name = 'ClientWorkspaceValidationError'; e.code = 'invalid_client_workspace'; e.field = field; throw e; }
  function copy(value) { return value == null ? value : JSON.parse(JSON.stringify(value)); }
  function clean(value, field, max, required) { var out = String(value == null ? '' : value).replace(/\s+/g, ' ').trim(); if (required && !out) fail(field + ' is required.', field); if (out.length > max) fail(field + ' is too long.', field); return out; }
  function id(value, field) { var out = clean(value, field, 120, true); if (!/^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(out)) fail(field + ' must use letters, numbers, underscores or hyphens.', field); return out; }
  function uuid(value, field) { var out = clean(value, field, 36, true); if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(out)) fail(field + ' must be a UUID.', field); return out; }
  function list(value, field, maxItems, maxText) { if (value == null) return []; if (!Array.isArray(value) || value.length > maxItems) fail(field + ' must be a bounded list.', field); return value.map(function (item, index) { return clean(item, field + '[' + index + ']', maxText || 500, true); }); }
  function safe(value, field) {
    if (typeof value === 'string') { if (/\b(api[_ -]?key|secret|password|access[_ -]?token|private[_ -]?key)\s*[:=]/i.test(value)) fail('Keep credentials and secrets out of client workspace data.', field); return; }
    if (!value || typeof value !== 'object') return;
    Object.keys(value).forEach(function (key) { if (key === '__proto__' || key === 'prototype' || key === 'constructor') fail('Unsafe key in ' + field + '.', field); safe(value[key], field + '.' + key); });
  }
  function colors(value, field) { var out = {}, source = value && typeof value === 'object' && !Array.isArray(value) ? value : {}; Object.keys(source).slice(0, 32).forEach(function (key) { var token = id(key, field + '.' + key), color = clean(source[key], field + '.' + key, 80, true); if (!/^(#[0-9a-f]{3,8}|rgb\(|hsl\(|oklch\(|var\(--)/i.test(color)) fail('Unsupported color value.', field + '.' + key); out[token] = color; }); return out; }
  function normalizeBrand(input) {
    input = input || {}; safe(input, 'brandProfile');
    var typography = input.typography && typeof input.typography === 'object' ? input.typography : {};
    return { id: id(input.id, 'brandProfile.id'), name: clean(input.name, 'brandProfile.name', LIMITS.name, true), logoAssetIds: list(input.logoAssetIds, 'brandProfile.logoAssetIds', 20, 120), colors: colors(input.colors, 'brandProfile.colors'), typography: { heading: clean(typography.heading, 'brandProfile.typography.heading', 120, false), body: clean(typography.body, 'brandProfile.typography.body', 120, false), code: clean(typography.code, 'brandProfile.typography.code', 120, false) }, personality: list(input.personality, 'brandProfile.personality', 20, 120), tone: clean(input.tone, 'brandProfile.tone', 1000, false), layoutPreferences: list(input.layoutPreferences, 'brandProfile.layoutPreferences', 30, 200), motionGuidelines: clean(input.motionGuidelines, 'brandProfile.motionGuidelines', 1000, false), approvedAssetIds: list(input.approvedAssetIds, 'brandProfile.approvedAssetIds', 100, 120), instructions: clean(input.instructions, 'brandProfile.instructions', LIMITS.text, false) };
  }
  function normalizeBrief(input) {
    input = input || {}; safe(input, 'brief');
    return { id: id(input.id, 'brief.id'), name: clean(input.name, 'brief.name', LIMITS.name, true), template: !!input.template, businessObjectives: list(input.businessObjectives, 'brief.businessObjectives', 30, 500), targetAudiences: list(input.targetAudiences, 'brief.targetAudiences', 30, 500), projectRequirements: list(input.projectRequirements, 'brief.projectRequirements', 50, 500), requiredPages: list(input.requiredPages, 'brief.requiredPages', 100, 200), functionalRequirements: list(input.functionalRequirements, 'brief.functionalRequirements', 100, 500), creativeDirection: clean(input.creativeDirection, 'brief.creativeDirection', LIMITS.text, false), technicalPreferences: list(input.technicalPreferences, 'brief.technicalPreferences', 50, 500), deliverables: list(input.deliverables, 'brief.deliverables', 100, 500), acceptanceCriteria: list(input.acceptanceCriteria, 'brief.acceptanceCriteria', 100, 500) };
  }
  function normalizeAsset(input) { input = input || {}; var mime = clean(input.mimeType, 'asset.mimeType', 100, true), allowed = /^(image\/(png|jpeg|webp|svg\+xml)|font\/woff2|application\/pdf)$/i; if (!allowed.test(mime)) fail('Unsupported approved asset type.', 'asset.mimeType'); var size = Number(input.size); if (!Number.isInteger(size) || size < 1 || size > 10 * 1024 * 1024) fail('Approved asset size must be between 1 byte and 10 MB.', 'asset.size'); var sha = clean(input.sha256, 'asset.sha256', 64, true); if (!/^[0-9a-f]{64}$/i.test(sha)) fail('asset.sha256 must be a SHA-256 digest.', 'asset.sha256'); return { id: id(input.id, 'asset.id'), name: clean(input.name, 'asset.name', 200, true), mimeType: mime, size: size, sha256: sha.toLowerCase(), approved: input.approved === true }; }
  function normalizeReference(input) { input = input || {}; return { projectId: uuid(input.projectId, 'projectRef.projectId'), projectRevision: Number(input.projectRevision), brandProfileId: input.brandProfileId == null ? null : id(input.brandProfileId, 'projectRef.brandProfileId'), briefId: input.briefId == null ? null : id(input.briefId, 'projectRef.briefId') }; }
  function unique(records, field) { var seen = {}; records.forEach(function (record) { if (seen[record.id]) fail('Duplicate ' + field + ' id: ' + record.id, field); seen[record.id] = true; }); }
  function normalize(input) {
    input = input || {}; safe(input, 'workspace');
    if (input.schemaVersion != null && input.schemaVersion !== 1) fail('Unsupported client workspace schema version.', 'schemaVersion');
    var brands = (input.brandProfiles || []).map(normalizeBrand), briefs = (input.briefs || []).map(normalizeBrief), refs = (input.projectRefs || []).map(normalizeReference), assets = (input.approvedAssets || []).map(normalizeAsset);
    if (brands.length > LIMITS.brands || briefs.length > LIMITS.briefs || refs.length > LIMITS.projects || assets.length > LIMITS.assets) fail('Client workspace collection is too large.', 'workspace');
    unique(brands, 'brandProfiles'); unique(briefs, 'briefs'); unique(assets, 'approvedAssets');
    refs.forEach(function (ref) { if (!Number.isInteger(ref.projectRevision) || ref.projectRevision < 1) fail('projectRef.projectRevision must be a positive integer.', 'projectRef.projectRevision'); if (ref.brandProfileId && !brands.some(function (b) { return b.id === ref.brandProfileId; })) fail('Referenced brand profile does not exist.', 'projectRef.brandProfileId'); if (ref.briefId && !briefs.some(function (b) { return b.id === ref.briefId; })) fail('Referenced brief does not exist.', 'projectRef.briefId'); });
    return { schemaVersion: 1, name: clean(input.name, 'name', LIMITS.name, true), organizationName: clean(input.organizationName, 'organizationName', LIMITS.name, true), notes: clean(input.notes, 'notes', LIMITS.text, false), brandProfiles: brands, briefs: briefs, projectRefs: refs, approvedAssets: assets };
  }
  function brandDesignSystem(brand) { brand = normalizeBrand(brand); return { name: brand.name, colors: copy(brand.colors), fonts: copy(brand.typography), spacing: brand.layoutPreferences[0] || 'comfortable', radius: 12, shadow: 'soft', motion: brand.motionGuidelines || 'respect reduced motion' }; }
  return { VERSION: 1, LIMITS: LIMITS, normalize: normalize, normalizeBrand: normalizeBrand, normalizeBrief: normalizeBrief, normalizeAsset: normalizeAsset, normalizeReference: normalizeReference, brandDesignSystem: brandDesignSystem, copy: copy };
});
