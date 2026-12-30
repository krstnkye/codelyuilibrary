/* Codely Quality Engine: deterministic project and export checks.
   Findings state whether they are measured from source/configuration or heuristic. */
(function (root, factory) {
  var isNode = typeof module === 'object' && module.exports;
  var m = factory(isNode ? require('./project.js') : root.CodelyProject,
    isNode ? require('./compatibility.js') : root.CodelyCompatibility,
    isNode ? require('./project-compiler.js') : root.CodelyProjectCompiler,
    isNode ? require('./brand.js') : root.CodelyBrand);
  if (isNode) module.exports = m; else root.CodelyQuality = m;
})(typeof self !== 'undefined' ? self : this, function (Project, Compatibility, Compiler, Brand) {
  'use strict';

  function finding(severity, code, certainty, scope, message, recommendation) {
    return { severity: severity, code: code, certainty: certainty, scope: scope || null, message: message, recommendation: recommendation || '' };
  }
  function addCompatibility(out, report) {
    report.findings.forEach(function (item) {
      var recommendation = item.alternatives && item.alternatives.length ? 'Try: ' + item.alternatives.join(', ') + '.' : item.severity === 'info' ? 'No change is required unless this capability should be enabled.' : 'Correct the referenced project configuration.';
      out.push(finding(item.severity, item.code, 'measured', item.path, item.message, recommendation));
    });
  }
  function fileMap(files) { var map = {}; (files || []).forEach(function (file) { map[file.path] = file.content; }); return map; }
  function pageSlugSet(project) { var set = {}; project.pages.forEach(function (page) { set[page.slug.replace(/\/+$/, '') || '/'] = true; }); return set; }
  function auditLinks(path, html, slugs, out, map) {
    var re = /<a\b[^>]*\bhref=(?:"([^"]*)"|'([^']*)')[^>]*>/gi, match;
    while ((match = re.exec(html))) {
      var href = match[1] || match[2] || '';
      if (/^javascript:/i.test(href)) out.push(finding('error', 'unsafe_link', 'measured', path, 'A link uses a JavaScript URL.', 'Use a normal route or button event inside the sandboxed implementation.'));
      else if (href.charAt(0) === '/' || href.charAt(0) === '#') {
        var parts = href.split('#'), slug = parts[0].replace(/\/+$/, '') || '/';
        var target = parts[0] ? map[slug === '/' ? 'index.html' : slug.slice(1) + '/index.html'] : html;
        var anchor = parts[1];
        if ((parts[0] && !slugs[slug]) || (anchor && (!target || target.indexOf('id="' + anchor + '"') < 0))) {
          out.push(finding('error', 'broken_internal_link', 'measured', path, 'Internal link "' + href + '" does not match a project page or section.', 'Point the link to a valid page or section.'));
        }
      }
    }
  }
  function auditHeadings(path, html, out) {
    var headings = [], re = /<h([1-6])\b/gi, match;
    while ((match = re.exec(html))) headings.push(+match[1]);
    var h1 = headings.filter(function (level) { return level === 1; }).length;
    if (h1 !== 1) out.push(finding('error', h1 ? 'multiple_h1' : 'missing_h1', 'measured', path, h1 ? 'The page contains ' + h1 + ' level-one headings.' : 'The page has no level-one heading.', 'Give each page exactly one descriptive h1.'));
    for (var i = 1; i < headings.length; i++) if (headings[i] > headings[i - 1] + 1) out.push(finding('warning', 'heading_level_skipped', 'measured', path, 'Heading order jumps from h' + headings[i - 1] + ' to h' + headings[i] + '.', 'Use the next heading level to preserve document structure.'));
  }
  function auditFormLabels(path, html, out) {
    var re = /<(input|select|textarea)\b[^>]*>/gi, match;
    while ((match = re.exec(html))) {
      var tag = match[0];
      if (/\btype=["']?hidden/i.test(tag) || /\baria-label(?:ledby)?\s*=/i.test(tag)) continue;
      var idMatch = /\bid=["']([^"']+)/i.exec(tag), before = html.slice(0, match.index), wrapped = before.lastIndexOf('<label') > before.lastIndexOf('</label>');
      var labelled = idMatch && new RegExp('<label\\b[^>]*\\bfor=["\']' + idMatch[1].replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '["\']', 'i').test(html);
      if (!wrapped && !labelled) out.push(finding('error', 'missing_form_label', 'measured', path, 'A ' + match[1].toLowerCase() + ' has no associated label.', 'Wrap the field in a label, use label[for], or supply an accessible name.'));
    }
  }
  function auditMotion(map, out) {
    var html = Object.keys(map).filter(function (path) { return /index\.html$/.test(path); }).map(function (path) { return map[path]; }).join('\n');
    var css = map['assets/style.css'] || '';
    if (/data-codely-motion/.test(html) && !/@media\s*\([^)]*prefers-reduced-motion\s*:\s*reduce/i.test(css)) out.push(finding('error', 'missing_reduced_motion', 'measured', 'assets/style.css', 'Motion is enabled without a reduced-motion rule.', 'Add a prefers-reduced-motion fallback that removes movement.'));
  }
  function auditOverflow(map, out) {
    var css = map['assets/style.css'] || '', minRe = /min-width\s*:\s*(\d+(?:\.\d+)?)px/gi, match;
    while ((match = minRe.exec(css))) if (+match[1] > 360) { out.push(finding('warning', 'possible_mobile_overflow', 'heuristic', 'assets/style.css', 'CSS declares min-width:' + match[1] + 'px, which may overflow a 360px viewport.', 'Confirm this element at 360px and add a responsive override if it overflows.')); break; }
  }
  function auditContrast(project, out) {
    var colors = project.designSystem && project.designSystem.colors || {}, pairs = [['text', 'background'], ['muted', 'background'], ['text', 'surface']];
    pairs.forEach(function (pair) {
      if (!colors[pair[0]] || !colors[pair[1]]) return;
      var ratio = Brand.contrast(colors[pair[0]], colors[pair[1]]);
      if (ratio < 4.5) out.push(finding('error', 'low_color_contrast', 'measured', 'designSystem.colors.' + pair[0], pair[0] + ' on ' + pair[1] + ' has a declared contrast ratio of ' + (Math.round(ratio * 100) / 100) + ':1.', 'Use colors with at least 4.5:1 contrast for normal text.'));
    });
  }
  function auditExport(files, project, out) {
    var map = fileMap(files), required = ['assets/style.css', 'assets/script.js', 'project.json', 'design-tokens.json', 'design-tokens.css', 'DESIGN.md', 'DEPENDENCIES.md', 'blueprint.json'];
    project.pages.forEach(function (page) { var clean = page.slug.replace(/^\/+|\/+$/g, ''); required.push(clean ? clean + '/index.html' : 'index.html'); });
    required.forEach(function (path) { if (!Object.prototype.hasOwnProperty.call(map, path)) out.push(finding('error', 'missing_export_file', 'measured', path, 'The export is missing ' + path + '.', 'Regenerate the export and do not publish an incomplete package.')); });
    Compiler.verify(files).findings.forEach(function (item) { out.push(finding(item.severity, item.code, 'measured', item.path, item.message, 'Regenerate or repair the referenced export file.')); });
    var slugs = pageSlugSet(project);
    Object.keys(map).filter(function (path) { return /index\.html$/.test(path); }).forEach(function (path) { auditLinks(path, map[path], slugs, out, map); auditHeadings(path, map[path], out); auditFormLabels(path, map[path], out); });
    auditMotion(map, out); auditOverflow(map, out);
  }
  function audit(input, registry, options) {
    options = options || {};
    var findings = [], project;
    try { project = Project.normalize(input); } catch (error) { return report(null, [finding('error', 'invalid_project', 'measured', error.field, error.message, 'Fix the canonical project configuration before running other checks.')]); }
    var platform = options.platform || 'html';
    if (platform !== 'html' && platform !== 'standalone') findings.push(finding('error', 'unsupported_project_adapter', 'measured', 'platform', 'Complete-project export for ' + platform + ' is not implemented or verified.', 'Use standalone HTML or a separately documented component-level converter.'));
    var compatibility = Compatibility.audit(project, registry, options); addCompatibility(findings, compatibility);
    if (!compatibility.ok) return report(project, findings);
    var compiled = options.compiled;
    if (!compiled) { try { compiled = Compiler.compile(project, registry, options); } catch (error) { (error.findings || []).forEach(function (item) { findings.push(finding(item.severity || 'error', item.code || 'compile_error', 'measured', item.path, item.message || error.message, 'Resolve the compiler finding before export.')); }); if (!error.findings || !error.findings.length) findings.push(finding('error', 'compile_error', 'measured', null, error.message, 'Resolve the compiler error before export.')); return report(project, findings); } }
    auditExport(compiled.files || [], project, findings);
    auditContrast(project, findings);
    return report(project, findings);
  }
  function report(project, findings) {
    var counts = { error: 0, warning: 0, info: 0, measured: 0, heuristic: 0 };
    findings.forEach(function (item) { counts[item.severity] = (counts[item.severity] || 0) + 1; counts[item.certainty] = (counts[item.certainty] || 0) + 1; });
    return { ok: counts.error === 0, project: project, findings: findings, counts: counts };
  }

  return { audit: audit };
});
