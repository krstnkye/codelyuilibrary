'use strict';
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const Client = require('../core/client-workspace.js');

function fault(message, status, code) { const error = new Error(message); error.status = status || 400; error.code = code || 'client_workspace_error'; return error; }
function createClientStore(file, options) {
  options = options || {};
  const now = options.now || function () { return new Date().toISOString(); };
  const uid = options.uid || function () { return crypto.randomUUID(); };
  const token = options.token || function () { return crypto.randomBytes(32).toString('hex'); };
  let data = { version: 1, workspaces: [] }, mtime = -1, seenFile = false;
  function load() {
    let stat;
    try { stat = fs.statSync(file); } catch (error) { if (error.code !== 'ENOENT') throw error; stat = null; }
    const stamp = stat ? stat.mtimeMs : 0;
    if (stamp === mtime) return;
    if (!stat) {
      if (seenFile) throw new Error('Previously initialized client workspace store is unavailable. Restore a validated backup before writing.');
      data = { version: 1, workspaces: [] }; mtime = stamp; return;
    }
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.workspaces)) throw new Error('Client workspace store format is invalid. Restore a validated backup before writing.');
    data = parsed;
    mtime = stamp;
    seenFile = true;
  }
  function save() {
    const temp = file + '.' + process.pid + '.' + crypto.randomUUID() + '.tmp';
    try {
      fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
      fs.writeFileSync(temp, JSON.stringify(data, null, 2), { mode: 0o600, flag: 'wx' });
      fs.renameSync(temp, file);
      seenFile = true;
      try { mtime = fs.statSync(file).mtimeMs; } catch (ignore) { mtime = -1; }
    } catch (error) {
      mtime = -1; // discard mutated in-memory state on the next read
      try { fs.unlinkSync(temp); } catch (ignore) {}
      throw error;
    }
  }
  function owned(ownerId, workspaceId) { load(); return data.workspaces.find(function (record) { return record.id === workspaceId && record.ownerId === ownerId; }) || null; }
  function expect(record, revision) { if (!Number.isInteger(revision) || revision < 1) throw fault('baseRevision must be a positive integer.', 400, 'invalid_revision'); if (record.revision !== revision) { const error = fault('This client workspace changed. Reload it before saving again.', 409, 'revision_conflict'); error.currentRevision = record.revision; throw error; } }
  function publicGrant(grant) { return { id: grant.id, projectId: grant.projectId, projectRevision: grant.projectRevision, pageId: grant.pageId, reviewerName: grant.reviewerName, permissions: Client.copy(grant.permissions), expiresAt: grant.expiresAt, revokedAt: grant.revokedAt, createdAt: grant.createdAt }; }
  function current(record) { return { id: record.id, revision: record.revision, archived: !!record.archived, createdAt: record.createdAt, updatedAt: record.updatedAt, workspace: Client.copy(record.workspace), previews: record.grants.map(publicGrant), feedback: Client.copy(record.feedback), approvals: Client.copy(record.approvals), audit: Client.copy(record.audit) }; }
  function changed(record, label) { record.revision++; record.updatedAt = now(); record.audit.push({ id: uid(), type: label, at: record.updatedAt, actor: 'owner' }); save(); return current(record); }
  function validateExpiry(value) { if (value == null || value === '') return null; const date = new Date(value); if (!Number.isFinite(date.getTime()) || date.getTime() <= Date.now()) throw fault('Preview expiration must be in the future.', 400, 'invalid_expiration'); if (date.getTime() > Date.now() + 90 * 24 * 60 * 60 * 1000) throw fault('Preview expiration cannot exceed 90 days.', 400, 'invalid_expiration'); return date.toISOString(); }
  function resolve(rawToken) { load(); if (!/^[0-9a-f]{64}$/i.test(String(rawToken || ''))) return null; const hash = crypto.createHash('sha256').update(String(rawToken)).digest('hex'); for (const record of data.workspaces) { const grant = record.grants.find(function (item) { return item.tokenHash === hash; }); if (!grant) continue; if (grant.revokedAt) throw fault('This preview was revoked.', 410, 'preview_revoked'); if (grant.expiresAt && Date.parse(grant.expiresAt) <= Date.now()) throw fault('This preview expired.', 410, 'preview_expired'); return { record: record, grant: grant }; } return null; }
  return {
    create: function (ownerId, workspace) { load(); const at = now(), record = { id: uid(), ownerId: ownerId, revision: 1, archived: false, createdAt: at, updatedAt: at, workspace: Client.normalize(workspace), grants: [], feedback: [], approvals: [], audit: [{ id: uid(), type: 'workspace_created', at: at, actor: 'owner' }] }; data.workspaces.push(record); save(); return current(record); },
    list: function (ownerId) { load(); return data.workspaces.filter(function (record) { return record.ownerId === ownerId && !record.archived; }).map(function (record) { return { id: record.id, revision: record.revision, name: record.workspace.name, organizationName: record.workspace.organizationName, projectCount: record.workspace.projectRefs.length, updatedAt: record.updatedAt }; }); },
    get: function (ownerId, workspaceId) { const record = owned(ownerId, workspaceId); return record ? current(record) : null; },
    addBrand: function (ownerId, workspaceId, baseRevision, brand) { const record = owned(ownerId, workspaceId); if (!record) return null; expect(record, baseRevision); const value = Client.normalizeBrand(brand); if (record.workspace.brandProfiles.some(function (item) { return item.id === value.id; })) throw fault('Brand profile id already exists.', 409, 'duplicate_brand'); record.workspace.brandProfiles.push(value); record.workspace = Client.normalize(record.workspace); return changed(record, 'brand_profile_created'); },
    addBrief: function (ownerId, workspaceId, baseRevision, brief) { const record = owned(ownerId, workspaceId); if (!record) return null; expect(record, baseRevision); const value = Client.normalizeBrief(brief); if (record.workspace.briefs.some(function (item) { return item.id === value.id; })) throw fault('Brief id already exists.', 409, 'duplicate_brief'); record.workspace.briefs.push(value); record.workspace = Client.normalize(record.workspace); return changed(record, 'brief_created'); },
    linkProject: function (ownerId, workspaceId, baseRevision, ref) { const record = owned(ownerId, workspaceId); if (!record) return null; expect(record, baseRevision); const value = Client.normalizeReference(ref); record.workspace.projectRefs = record.workspace.projectRefs.filter(function (item) { return item.projectId !== value.projectId; }); record.workspace.projectRefs.push(value); record.workspace = Client.normalize(record.workspace); return changed(record, 'project_linked'); },
    createGrant: function (ownerId, workspaceId, baseRevision, input) { const record = owned(ownerId, workspaceId); if (!record) return null; expect(record, baseRevision); const ref = record.workspace.projectRefs.find(function (item) { return item.projectId === input.projectId; }); if (!ref || ref.projectRevision !== input.projectRevision) throw fault('Preview must target a linked project revision.', 400, 'invalid_preview_project'); const raw = token(), at = now(), grant = { id: uid(), tokenHash: crypto.createHash('sha256').update(raw).digest('hex'), projectId: ref.projectId, projectRevision: ref.projectRevision, pageId: String(input.pageId || ''), reviewerName: String(input.reviewerName || '').replace(/\s+/g, ' ').trim().slice(0, 120), permissions: { feedback: !!(input.permissions && input.permissions.feedback), approval: !!(input.permissions && input.permissions.approval) }, expiresAt: validateExpiry(input.expiresAt), revokedAt: null, createdAt: at }; if (!grant.pageId || !grant.reviewerName) throw fault('pageId and reviewerName are required.', 400, 'invalid_preview'); record.grants.push(grant); changed(record, 'preview_created'); return { token: raw, preview: publicGrant(grant), workspace: current(record) }; },
    revokeGrant: function (ownerId, workspaceId, baseRevision, grantId) { const record = owned(ownerId, workspaceId); if (!record) return null; expect(record, baseRevision); const grant = record.grants.find(function (item) { return item.id === grantId; }); if (!grant) throw fault('Preview not found.', 404, 'preview_not_found'); if (!grant.revokedAt) grant.revokedAt = now(); return changed(record, 'preview_revoked'); },
    resolveGrant: function (rawToken) { const match = resolve(rawToken); return match ? { workspaceId: match.record.id, workspaceName: match.record.workspace.name, organizationName: match.record.workspace.organizationName, ownerId: match.record.ownerId, preview: publicGrant(match.grant) } : null; },
    addFeedback: function (rawToken, input) { const match = resolve(rawToken); if (!match) return null; if (!match.grant.permissions.feedback) throw fault('Feedback is not enabled for this preview.', 403, 'feedback_not_allowed'); if (match.record.feedback.length >= 500) throw fault('Feedback limit reached.', 409, 'feedback_limit'); const comment = String(input.comment || '').replace(/\s+/g, ' ').trim(); if (!comment || comment.length > 2000) throw fault('Feedback must be between 1 and 2000 characters.', 400, 'invalid_feedback'); const target = input.target || {}, event = { id: uid(), grantId: match.grant.id, projectId: match.grant.projectId, projectRevision: match.grant.projectRevision, pageId: match.grant.pageId, blockId: target.blockId ? String(target.blockId).slice(0, 120) : null, comment: comment, reviewerName: match.grant.reviewerName, resolved: false, createdAt: now(), resolvedAt: null }; match.record.feedback.push(event); match.record.audit.push({ id: uid(), type: 'feedback_created', at: event.createdAt, actor: match.grant.reviewerName, grantId: match.grant.id, revision: match.grant.projectRevision }); match.record.updatedAt = event.createdAt; save(); return Client.copy(event); },
    resolveFeedback: function (ownerId, workspaceId, baseRevision, feedbackId, resolved) { const record = owned(ownerId, workspaceId); if (!record) return null; expect(record, baseRevision); const item = record.feedback.find(function (entry) { return entry.id === feedbackId; }); if (!item) throw fault('Feedback not found.', 404, 'feedback_not_found'); item.resolved = resolved !== false; item.resolvedAt = item.resolved ? now() : null; return changed(record, item.resolved ? 'feedback_resolved' : 'feedback_reopened'); },
    addApproval: function (rawToken, input) { const match = resolve(rawToken); if (!match) return null; if (!match.grant.permissions.approval) throw fault('Approval is not enabled for this preview.', 403, 'approval_not_allowed'); const status = input.status === 'approved' ? 'approved' : input.status === 'changes_requested' ? 'changes_requested' : ''; if (!status) throw fault('Approval status must be approved or changes_requested.', 400, 'invalid_approval'); const event = { id: uid(), grantId: match.grant.id, projectId: match.grant.projectId, projectRevision: match.grant.projectRevision, pageId: match.grant.pageId, reviewerName: match.grant.reviewerName, status: status, note: String(input.note || '').replace(/\s+/g, ' ').trim().slice(0, 2000), createdAt: now() }; match.record.approvals.push(event); match.record.audit.push({ id: uid(), type: 'approval_' + status, at: event.createdAt, actor: match.grant.reviewerName, grantId: match.grant.id, revision: match.grant.projectRevision }); match.record.updatedAt = event.createdAt; save(); return Client.copy(event); },
    _file: file
  };
}
module.exports = { createClientStore, fault };
