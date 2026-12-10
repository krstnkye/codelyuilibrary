/* Codely — actionable compatibility checks for canonical projects and approved Smart Blocks. */
(function (root, factory) {
  var m = factory(typeof module === 'object' && module.exports ? require('./project.js') : root.CodelyProject);
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyCompatibility = m;
})(typeof self !== 'undefined' ? self : this, function (Project) {
  'use strict';
  function finding(severity, code, path, message, alternatives) { return { severity: severity, code: code, path: path || '', message: message, alternatives: alternatives || [] }; }
  function ids(list) { var out = {}; (list || []).forEach(function (item) { out[item.id] = item; }); return out; }
  function assetRefs(value, path, out) {
    if (!value || typeof value !== 'object') return;
    Object.keys(value).forEach(function (key) {
      var next = path ? path + '.' + key : key;
      if (/assetId$/i.test(key) && typeof value[key] === 'string') out.push({ id: value[key], path: next });
      else assetRefs(value[key], next, out);
    });
  }
  function internalLinks(value, path, out) {
    if (!value || typeof value !== 'object') return;
    Object.keys(value).forEach(function (key) {
      var next = path ? path + '.' + key : key, v = value[key];
      if (/(?:href|url)$/i.test(key) && typeof v === 'string' && /^\//.test(v)) out.push({ href: v, path: next });
      else internalLinks(v, next, out);
    });
  }
  function alternatives(registry, projectType) {
    return registry.all().filter(function (def) { var types = def.compatibility.projectTypes || []; return !types.length || types.indexOf(projectType) !== -1; }).slice(0, 3).map(function (def) { return def.id; });
  }
  function audit(input, registry, options) {
    options = options || {};
    var results = [], project;
    try { project = Project.normalize(input); } catch (e) { return { ok: false, project: null, findings: [finding('error', 'invalid_project', e.field, e.message)] }; }
    var pages = ids(project.pages), assets = ids(project.assets), forms = ids(project.forms), slugs = {}, dependencies = {};
    project.dependencies.forEach(function (dep) { dependencies[dep.id] = { dep: dep, path: 'dependencies' }; });
    project.pages.forEach(function (page, pageIndex) {
      if (slugs[page.slug]) results.push(finding('error', 'duplicate_slug', 'pages[' + pageIndex + '].slug', 'Page slug ' + page.slug + ' is used more than once.'));
      if (!/^\/(?:[a-z0-9-]+\/)*$/.test(page.slug)) results.push(finding('error', 'invalid_slug', 'pages[' + pageIndex + '].slug', 'Page slugs must start and end with / and use lowercase letters, numbers or hyphens.'));
      slugs[page.slug] = page.id;
    });
    project.pages.forEach(function (page, pageIndex) {
      page.blocks.forEach(function (block, blockIndex) {
        var path = 'pages[' + pageIndex + '].blocks[' + blockIndex + ']', def = registry.get(block.resourceId);
        if (!def) { results.push(finding('error', 'unknown_smart_block', path + '.resourceId', 'Smart Block ' + (block.resourceId || '(missing)') + ' is not approved or available.', alternatives(registry, project.type))); return; }
        var valid = registry.validate(block); valid.errors.forEach(function (error) { results.push(finding('error', 'invalid_smart_block', path + '.' + error.field, error.message)); });
        var types = def.compatibility.projectTypes || [];
        if (types.length && types.indexOf(project.type) === -1) results.push(finding('error', 'project_type_conflict', path, def.name + ' does not support ' + project.type + ' projects.', alternatives(registry, project.type)));
        (def.dependencies || []).forEach(function (dep) {
          var existing = dependencies[dep.id];
          if (existing && existing.dep.version && dep.version && existing.dep.version !== dep.version) results.push(finding('error', 'dependency_version_conflict', path + '.dependencies', dep.id + ' requires ' + dep.version + ' here but ' + existing.dep.version + ' is already selected.'));
          else dependencies[dep.id] = { dep: dep, path: path + '.dependencies' };
        });
        var refs = []; assetRefs(block.content, path + '.content', refs); refs.forEach(function (ref) { if (!assets[ref.id]) results.push(finding('error', 'missing_asset', ref.path, 'Asset ' + ref.id + ' does not exist in this project.')); });
        var links = []; internalLinks(block.content, path + '.content', links); links.forEach(function (link) { var normalized = /\/$/.test(link.href) ? link.href : link.href + '/'; if (!slugs[link.href] && !slugs[normalized] && link.href !== '/') results.push(finding('warning', 'unknown_internal_link', link.path, 'No project page currently uses ' + link.href + '.')); });
        if (block.resourceId === 'codely-form' && !forms[block.content.formId]) results.push(finding('error', 'missing_form', path + '.content.formId', 'Form ' + block.content.formId + ' does not exist.'));
        if (block.layout.position === 'fixed') results.push(finding('warning', 'fixed_layout', path + '.layout.position', 'Fixed blocks can overlap other page content; verify every viewport.'));
      });
    });
    project.forms.forEach(function (form, index) {
      if (form.submit.successPageId && !pages[form.submit.successPageId]) results.push(finding('error', 'missing_confirmation_page', 'forms[' + index + '].submit.successPageId', 'Confirmation page ' + form.submit.successPageId + ' does not exist.'));
      if (form.submit.mode === 'endpoint' && (options.authorizedEndpoints || []).indexOf(form.submit.endpointId) === -1) results.push(finding('error', 'unauthorized_form_endpoint', 'forms[' + index + '].submit.endpointId', 'Endpoint ' + form.submit.endpointId + ' is not authorized for this export. Configure it on the server before accepting submissions.'));
      if (form.submit.mode === 'none') results.push(finding('info', 'form_submission_disabled', 'forms[' + index + '].submit.mode', 'This form is display-only. The export will not simulate a successful submission.'));
    });
    if (project.funnel) {
      var steps = ids(project.funnel.steps), entry = steps[project.funnel.entryStepId], visited = {}, cursor = entry;
      if (!entry) results.push(finding('error', 'missing_funnel_entry', 'funnel.entryStepId', 'The funnel entry step does not exist.'));
      project.funnel.steps.forEach(function (step, index) {
        if (!pages[step.pageId]) results.push(finding('error', 'missing_funnel_page', 'funnel.steps[' + index + '].pageId', 'Funnel page ' + step.pageId + ' does not exist.'));
        if (step.nextStepId && !steps[step.nextStepId]) results.push(finding('error', 'missing_funnel_step', 'funnel.steps[' + index + '].nextStepId', 'Next step ' + step.nextStepId + ' does not exist.'));
      });
      while (cursor && !visited[cursor.id]) { visited[cursor.id] = true; cursor = cursor.nextStepId ? steps[cursor.nextStepId] : null; }
      if (cursor) results.push(finding('error', 'funnel_cycle', 'funnel.steps', 'The primary funnel path contains a cycle at ' + cursor.id + '.'));
      project.funnel.steps.forEach(function (step) { if (!visited[step.id]) results.push(finding('warning', 'unreachable_funnel_step', 'funnel.steps', 'Funnel step ' + step.id + ' is not reachable from the entry step.')); });
    }
    if (!project.pages.length) results.push(finding('error', 'empty_project', 'pages', 'A compiled project needs at least one page.'));
    return { ok: !results.some(function (item) { return item.severity === 'error'; }), project: project, findings: results };
  }
  return { audit: audit };
});
