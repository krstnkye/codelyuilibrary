/* Codely — bounded project context for AI and portable implementation instructions. */
(function (root, factory) {
  var isNode = typeof module === 'object' && module.exports;
  var m = factory(isNode ? require('./project.js') : root.CodelyProject, isNode ? require('./project-brain.js') : root.CodelyProjectBrain);
  if (isNode) module.exports = m; else root.CodelyProjectContext = m;
})(typeof self !== 'undefined' ? self : this, function (Project, ProjectBrain) {
  'use strict';
  var VERSION = 1, MAX_MARKDOWN = 24000;
  var TASKS = ['build', 'edit', 'fix', 'continue'];
  function ContextError(message, field) { var e = new Error(message); e.name = 'ProjectContextError'; e.field = field || null; return e; }
  function clean(value, max, field) {
    var out = String(value == null ? '' : value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim();
    if (out.length > max) throw ContextError(field + ' must be ' + max + ' characters or fewer.', field);
    if (/\b(?:api[_ -]?key|password|secret|access[_ -]?token)\s*[:=]\s*\S+/i.test(out) || /\bsk-[A-Za-z0-9_-]{10,}\b/.test(out)) throw ContextError('Keep credentials out of project context.', field);
    return out;
  }
  function select(project, options) {
    var pages = project.pages, blocks = [];
    if (options.pageId) pages = pages.filter(function (page) { return page.id === options.pageId; });
    if (!pages.length) throw ContextError('The requested page does not exist.', 'pageId');
    pages.forEach(function (page) {
      page.blocks.forEach(function (block) { if (!options.blockId || block.id === options.blockId) blocks.push({ pageId: page.id, block: block }); });
    });
    if (options.blockId && !blocks.length) throw ContextError('The requested block does not exist.', 'blockId');
    return { pages: pages, blocks: blocks };
  }
  function unique(values) { var seen = {}; return values.filter(function (value) { if (!value || seen[value]) return false; seen[value] = true; return true; }); }
  function compose(input, brainInput, options) {
    options = options || {};
    var project = Project.normalize(input), brain = ProjectBrain.normalize(brainInput || {}), chosen = select(project, options);
    var task = TASKS.indexOf(options.task) === -1 ? 'build' : options.task;
    var resources = chosen.blocks.map(function (entry) { return entry.block.resourceId ? 'smart-block:' + entry.block.resourceId : ''; });
    resources = unique(resources.concat(brain.selectedResources.map(function (entry) { return entry.key; })));
    var design = project.designSystem || {}, checkpoint = {
      projectSchemaVersion: project.schemaVersion,
      revision: Number.isInteger(options.revision) && options.revision > 0 ? options.revision : null,
      scope: options.blockId ? 'block' : options.pageId ? 'page' : 'project',
      pageId: options.pageId || null, blockId: options.blockId || null
    };
    var result = {
      version: VERSION, task: task, project: { name: project.name, type: project.type, description: project.description }, checkpoint: checkpoint,
      architecture: {
        pages: chosen.pages.map(function (page) { return { id: page.id, name: page.name, slug: page.slug, blocks: page.blocks.map(function (block) { return { id: block.id, resourceId: block.resourceId, variant: block.variant, kind: block.kind }; }) }; }),
        dependencies: project.dependencies, forms: project.forms.map(function (form) { return { id: form.id, name: form.name, submitMode: form.submit.mode, endpointId: form.submit.endpointId }; }), funnel: project.funnel
      },
      designLock: { name: design.name || '', colors: design.colors || {}, fonts: design.fonts || {}, radius: design.radius, spacing: design.spacing, shadow: design.shadow, mode: design.mode },
      objectives: brain.objectives, audience: brain.audience, requirements: brain.technical, relevantResources: resources,
      instructions: [
        task === 'fix' ? 'Fix only the identified defect and preserve unrelated behavior.' : task === 'edit' ? 'Modify only the selected scope and preserve unrelated elements.' : task === 'continue' ? 'Continue from the checkpoint without recreating completed work.' : 'Build from the canonical project configuration and approved resources.',
        'Preserve the project schema, resource identifiers and Design Lock.',
        'Do not invent APIs, database tables, integrations or test results.',
        'Keep untrusted code inside the Codely sandbox and report unsupported requirements.'
      ],
      request: clean(options.request || '', 2000, 'request')
    };
    var markdown = toMarkdown(result);
    if (markdown.length > MAX_MARKDOWN) throw ContextError('Project context is too large. Narrow the page or block scope.', 'context');
    result.markdown = markdown;
    return result;
  }
  function toMarkdown(value) {
    var out = ['# Codely implementation context', '', '- Project: ' + value.project.name, '- Type: ' + value.project.type, '- Task: ' + value.task, '- Scope: ' + value.checkpoint.scope + (value.checkpoint.revision ? ' at revision ' + value.checkpoint.revision : ''), ''];
    if (value.request) out.push('## Requested outcome', '', value.request, '');
    out.push('## Architecture', '');
    value.architecture.pages.forEach(function (page) { out.push('- ' + page.name + ' (`' + page.slug + '`): ' + page.blocks.map(function (block) { return '`' + block.id + '`' + (block.resourceId ? ' → `' + block.resourceId + '`' : ''); }).join(', ')); });
    out.push('', '## Design Lock', '', 'Do not change these values unless the user explicitly approves the change.', '', '```json', JSON.stringify(value.designLock, null, 2), '```', '', '## Relevant approved resources', '');
    if (value.relevantResources.length) value.relevantResources.forEach(function (key) { out.push('- `' + key + '`'); }); else out.push('- No approved resource identifier is attached to this scope.');
    if (value.objectives.length) { out.push('', '## Objectives', ''); value.objectives.forEach(function (item) { out.push('- ' + item); }); }
    if (value.requirements.requirements.length || value.requirements.constraints.length) { out.push('', '## Technical requirements', ''); value.requirements.requirements.concat(value.requirements.constraints).forEach(function (item) { out.push('- ' + item); }); }
    out.push('', '## Implementation instructions', ''); value.instructions.forEach(function (item) { out.push('- ' + item); });
    return out.join('\n') + '\n';
  }
  return { VERSION: VERSION, MAX_MARKDOWN: MAX_MARKDOWN, compose: compose, toMarkdown: toMarkdown };
});
