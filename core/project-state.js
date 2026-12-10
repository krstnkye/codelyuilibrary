/* Codely — predictable structured project edits with proposals, acceptance, rejection and recovery. */
(function (root, factory) {
  var m = factory(typeof module === 'object' && module.exports ? require('./project.js') : root.CodelyProject);
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyProjectState = m;
})(typeof self !== 'undefined' ? self : this, function (Project) {
  'use strict';
  var SAFE_KEY = /^[A-Za-z0-9_-]+$/;
  var ALLOWED = {
    project: ['name', 'description', 'visibility', 'designSystem', 'settings'],
    page: ['name', 'slug', 'layout', 'settings'],
    block: ['content', 'design', 'layout', 'responsive', 'motion', 'variant']
  };
  function StateError(message, code, field) { var e = new Error(message); e.name = 'ProjectStateError'; e.code = code || 'invalid_change'; e.field = field || null; return e; }
  function clone(value) { return value === undefined ? undefined : Project.copy(value); }
  function find(list, id, what) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; throw StateError(what + ' ' + id + ' was not found.', 'target_not_found', id); }
  function pathParts(path) {
    var parts = String(path || '').split('.').filter(Boolean);
    if (!parts.length || parts.some(function (part) { return !SAFE_KEY.test(part) || part === '__proto__' || part === 'prototype' || part === 'constructor'; })) throw StateError('Patch path is invalid.', 'invalid_path', path);
    return parts;
  }
  function target(project, spec) {
    if (!spec || ALLOWED[spec.type] == null) throw StateError('Patch target type must be project, page or block.', 'invalid_target');
    if (spec.type === 'project') return project;
    var page = find(project.pages, spec.pageId, 'Page');
    return spec.type === 'page' ? page : find(page.blocks, spec.blockId, 'Block');
  }
  function read(object, parts) { var value = object; for (var i = 0; i < parts.length; i++) { if (value == null) return undefined; value = value[parts[i]]; } return value; }
  function write(object, parts, value) {
    var cursor = object;
    for (var i = 0; i < parts.length - 1; i++) { if (!cursor[parts[i]] || typeof cursor[parts[i]] !== 'object' || Array.isArray(cursor[parts[i]])) cursor[parts[i]] = {}; cursor = cursor[parts[i]]; }
    cursor[parts[parts.length - 1]] = clone(value);
  }
  function checkPath(object, spec, parts) {
    if (ALLOWED[spec.type].indexOf(parts[0]) === -1) throw StateError(parts[0] + ' cannot be edited on a ' + spec.type + '.', 'unsupported_property', parts.join('.'));
    if (spec.type === 'block') {
      var full = parts.join('.'), editable = object.editable || [];
      if (editable.length && !editable.some(function (allowed) { return full === allowed || full.indexOf(allowed + '.') === 0; })) throw StateError(full + ' is not an editable property for this Smart Block.', 'unsupported_property', full);
    }
  }
  function propose(project, changes, baseRevision, validate) {
    if (!Number.isInteger(baseRevision) || baseRevision < 1) throw StateError('A positive base revision is required.', 'invalid_revision', 'baseRevision');
    if (!Array.isArray(changes) || !changes.length || changes.length > 100) throw StateError('Provide 1 to 100 changes.', 'invalid_changes', 'changes');
    var next = Project.normalize(project), comparisons = [];
    changes.forEach(function (change, index) {
      if (!change || change.op !== 'set') throw StateError('Only scoped set changes are supported.', 'unsupported_operation', 'changes[' + index + '].op');
      var object = target(next, change.target), parts = pathParts(change.path); checkPath(object, change.target, parts);
      var before = clone(read(object, parts)); write(object, parts, change.value);
      comparisons.push({ target: Project.copy(change.target), path: parts.join('.'), before: before, after: clone(change.value) });
    });
    next = Project.normalize(next);
    if (validate) { var result = validate(next); if (!result.ok) { var first = result.findings && result.findings[0]; throw StateError(first ? first.message : 'Project validation failed.', 'validation_failed', first && first.path); } }
    return { id: 'patch-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8), baseRevision: baseRevision, project: next, comparisons: comparisons };
  }
  function duplicate(project, name) { var copy = Project.normalize(project); copy.name = String(name || copy.name + ' copy').slice(0, Project.LIMITS.name); return Project.normalize(copy); }

  function create(project, options) {
    options = options || {};
    var current = Project.normalize(project), revision = Number.isInteger(options.revision) && options.revision > 0 ? options.revision : 1;
    var past = [], future = [], pending = {}, limit = options.limit || 30, validate = options.validate || null;
    function push(stack, item) { stack.push(item); if (stack.length > limit) stack.shift(); }
    function snapshot(label) { return { revision: revision, label: String(label || 'Snapshot').slice(0, 80), project: Project.copy(current) }; }
    return {
      project: function () { return Project.copy(current); }, revision: function () { return revision; }, history: function () { return past.map(function (item) { return { revision: item.revision, label: item.label }; }); },
      propose: function (changes, expectedRevision) {
        if (expectedRevision !== revision) { var e = StateError('Project revision changed. Reload before editing.', 'revision_conflict', 'baseRevision'); e.currentRevision = revision; throw e; }
        var proposal = propose(current, changes, revision, validate); pending[proposal.id] = Project.copy(proposal); return Project.copy(proposal);
      },
      accept: function (proposal, label) {
        var approved = proposal && pending[proposal.id];
        if (!approved || approved.baseRevision !== revision) { var e = StateError('Project revision changed or this proposal is not pending.', 'revision_conflict', 'baseRevision'); e.currentRevision = revision; throw e; }
        push(past, snapshot(label || 'Accepted change')); current = Project.normalize(approved.project); revision++; future = []; pending = {}; return snapshot(label || 'Accepted change');
      },
      reject: function (proposal) { if (proposal && proposal.id) delete pending[proposal.id]; return { rejected: !!proposal, revision: revision, project: Project.copy(current) }; },
      undo: function () { if (!past.length) return null; push(future, snapshot('Redo')); var previous = past.pop(); current = Project.normalize(previous.project); revision++; pending = {}; return snapshot('Undo ' + previous.label); },
      redo: function () { if (!future.length) return null; push(past, snapshot('Undo')); var next = future.pop(); current = Project.normalize(next.project); revision++; pending = {}; return snapshot('Redo'); },
      snapshot: snapshot
    };
  }
  return { ALLOWED: ALLOWED, propose: propose, duplicate: duplicate, create: create };
});
