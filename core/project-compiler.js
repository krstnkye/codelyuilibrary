/* Codely — deterministic compiler for canonical projects and approved Smart Blocks. */
(function (root, factory) {
  var isNode = typeof module === 'object' && module.exports;
  var m = factory(isNode ? require('./project.js') : root.CodelyProject, isNode ? require('./compatibility.js') : root.CodelyCompatibility,
    isNode ? require('./brand.js') : root.CodelyBrand, isNode ? require('./zip.js') : root.CodelyZip);
  if (isNode) module.exports = m; else root.CodelyProjectCompiler = m;
})(typeof self !== 'undefined' ? self : this, function (Project, Compatibility, Brand, Zip) {
  'use strict';
  function CompilerError(message, findings) { var e = new Error(message); e.name = 'ProjectCompilerError'; e.findings = findings || []; return e; }
  function esc(v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pagePath(slug) { var clean = String(slug || '/').replace(/^\/+|\/+$/g, ''); return clean ? clean + '/index.html' : 'index.html'; }
  function relativeAssets(file) { var depth = file.split('/').length - 1, prefix = ''; while (depth--) prefix += '../'; return prefix + 'assets/'; }
  function motionCSS() {
    return '[data-codely-motion="fade-up"]{opacity:0;transform:translateY(24px);transition:opacity var(--motion-duration,500ms) ease,transform var(--motion-duration,500ms) ease}[data-codely-motion="fade-up"].is-visible{opacity:1;transform:none}@media(prefers-reduced-motion:reduce){[data-codely-motion]{opacity:1!important;transform:none!important;transition:none!important}}';
  }
  function runtimeJS(project) {
    var disabled = project.forms.filter(function (form) { return form.submit.mode === 'none'; }).map(function (form) { return form.id; });
    var hosted = project.forms.filter(function (form) { return form.submit.mode === 'endpoint'; }).map(function (form) { return { id: form.id, endpointId: form.submit.endpointId }; });
    return '(function(){\n' +
      '  var moving=[].slice.call(document.querySelectorAll("[data-codely-motion]"));\n' +
      '  if("IntersectionObserver" in window){var observer=new IntersectionObserver(function(entries){entries.forEach(function(entry){if(entry.isIntersecting){entry.target.classList.add("is-visible");observer.unobserve(entry.target)}})},{threshold:.12});moving.forEach(function(el){observer.observe(el)})}else{moving.forEach(function(el){el.classList.add("is-visible")})}\n' +
      '  var disabled=' + JSON.stringify(disabled) + ',hosted=' + JSON.stringify(hosted) + ';\n' +
      '  document.addEventListener("submit",function(event){var form=event.target.closest&&event.target.closest("[data-codely-form]");if(!form)return;event.preventDefault();var id=form.getAttribute("data-codely-form"),status=form.querySelector(".sb-form-status");if(!status)return;var integration=hosted.filter(function(item){return item.id===id})[0];status.textContent=integration?"Submission requires the hosted integration "+integration.endpointId+". No information was sent.":"Submission is not configured. Your information was not sent."})\n' +
      '})();\n';
  }
  function designMarkdown(project) {
    var d = project.designSystem || {}, c = d.colors || {}, fonts = d.fonts || {}, out = ['# ' + (d.name || project.name) + ' design system', '', 'Generated from the canonical Codely project configuration.', '', '## Colours', ''];
    Object.keys(c).sort().forEach(function (key) { out.push('- `' + key + '`: `' + c[key] + '`'); });
    out.push('', '## Typography', ''); Object.keys(fonts).sort().forEach(function (key) { out.push('- `' + key + '`: ' + fonts[key]); });
    out.push('', '## Layout', '', '- Spacing: ' + (d.spacing || 'not specified'), '- Radius: ' + (d.radius == null ? 'not specified' : d.radius + 'px'), '- Shadow: ' + (d.shadow || 'not specified'), '', '## Smart Block gradients', '');
    var gradients = [];
    project.pages.forEach(function (page) { page.blocks.forEach(function (block) { if (block.design && block.design.gradient) gradients.push({ page: page.name, block: block.id, value: block.design.gradient }); }); });
    if (!gradients.length) out.push('- None'); else gradients.forEach(function (item) { out.push('- ' + item.page + ' / `' + item.block + '`: ' + item.value.angle + 'deg from `' + item.value.from + '` to `' + item.value.to + '`'); });
    return out.join('\n') + '\n';
  }
  function dependencyMarkdown(project, rendered) {
    var deps = {}, hosted = [];
    project.dependencies.forEach(function (dep) { deps[dep.id] = dep; });
    rendered.forEach(function (part) { (part.dependencies || []).forEach(function (dep) { deps[dep.id] = dep; }); });
    project.forms.forEach(function (form) { if (form.submit.mode === 'endpoint') hosted.push('Form `' + form.id + '` requires the authorized server endpoint `' + form.submit.endpointId + '`. The standalone export does not contain credentials or submit private data.'); });
    var out = ['# Dependencies', ''];
    var keys = Object.keys(deps).sort(); if (!keys.length) out.push('No package dependencies.'); else keys.forEach(function (key) { var dep = deps[key]; out.push('- `' + key + '` ' + (dep.version || '') + ' (' + (dep.source || 'codely') + ')'); });
    out.push('', '# Hosted functionality', ''); if (!hosted.length) out.push('No hosted functionality is enabled. Forms with `mode: none` remain display-only and never simulate a successful submission.'); else hosted.forEach(function (line) { out.push('- ' + line); });
    return out.join('\n') + '\n';
  }
  function readmeMarkdown(project) {
    return '# ' + project.name + '\n\n' +
      'This is a portable static website compiled by Codely from the project configuration in `project.json`.\n\n' +
      '## Preview locally\n\nRun a local static server in this folder, then open its loopback address in a browser. For example:\n\n' +
      '```sh\npython -m http.server 8080\n```\n\n' +
      'The generated site uses relative HTML, CSS and JavaScript files and does not require a package installation. Do not open nested pages through `file://`; a local static server preserves normal routing and asset behavior.\n\n' +
      '## Package contents\n\n- `index.html` and page folders: generated pages\n- `assets/`: shared styles and browser behavior\n- `project.json`: canonical project configuration\n- `design-tokens.json` and `design-tokens.css`: design tokens\n- `DESIGN.md`: design guidance\n- `DEPENDENCIES.md`: dependencies and hosted-service limitations\n- `blueprint.json`: portable page manifest\n\n' +
      '## Important limitations\n\nReview `DEPENDENCIES.md` before publishing. Display-only forms do not submit data, and no authentication, database, payment or external AI service is included unless an authorized integration is explicitly documented there.\n';
  }
  function runtimeManifest() {
    return { directFile: false, http: true, environment: 'static HTTP server', launch: 'Serve the export root with a static server, for example python -m http.server 8080, then open the loopback URL.', requirements: ['A local or hosted static HTTP server', 'A current browser with JavaScript enabled'], notes: ['Nested pages and root-relative navigation are not supported through file://.', 'Hosted forms, authentication, databases, payments and AI require separately authorized services documented in DEPENDENCIES.md.'] };
  }
  function compilePage(project, page, registry) {
    var rendered = page.blocks.map(function (block) { return registry.render(block, { project: project, page: page }); });
    return { page: page, body: rendered.map(function (part) { return part.html; }).join('\n'), css: rendered.map(function (part) { return part.css; }).filter(Boolean).join('\n'), js: rendered.map(function (part) { return part.js; }).filter(Boolean).join('\n'), rendered: rendered };
  }
  function document(project, compiled, assets) {
    var title = compiled.page.settings.title || compiled.page.name + ' · ' + project.name;
    return '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width,initial-scale=1">\n  <title>' + esc(title) + '</title>\n  <link rel="icon" href="data:,">\n  <link rel="stylesheet" href="' + assets + 'style.css">\n</head>\n<body>\n' + compiled.body + '\n  <script src="' + assets + 'script.js"></script>\n</body>\n</html>\n';
  }
  function verify(files) {
    var map = {}, findings = [];
    files.forEach(function (file) { if (map[file.path]) findings.push({ severity: 'error', code: 'duplicate_export_path', path: file.path, message: 'Export path is duplicated.' }); map[file.path] = file.content; });
    Object.keys(map).filter(function (path) { return /index\.html$/.test(path); }).forEach(function (path) {
      var html = map[path];
      if (!/<meta name="viewport"/.test(html)) findings.push({ severity: 'error', code: 'missing_viewport', path: path, message: 'Page has no viewport metadata.' });
      if (/javascript:/i.test(html)) findings.push({ severity: 'error', code: 'unsafe_url', path: path, message: 'Page contains a javascript URL.' });
      var assets = relativeAssets(path); ['style.css', 'script.js'].forEach(function (name) { var expected = assets + name, normalized = expected.replace(/(?:^|\/)\.\.\/[^/]+\//g, ''); if (!map[normalized] && !map['assets/' + name]) findings.push({ severity: 'error', code: 'missing_export_asset', path: path, message: 'Page references missing ' + name + '.' }); });
    });
    return { ok: !findings.some(function (item) { return item.severity === 'error'; }), findings: findings };
  }
  function compile(input, registry, options) {
    options = options || {};
    var report = Compatibility.audit(input, registry, options);
    if (!report.ok) throw CompilerError('Project is not compatible with the requested export.', report.findings);
    var project = report.project, compiled = project.pages.map(function (page) { return compilePage(project, page, registry); });
    var rendered = []; compiled.forEach(function (page) { rendered = rendered.concat(page.rendered); });
    var tokenCSS = project.designSystem && project.designSystem.name ? Brand.toCSS(project.designSystem) : ':root{}\n';
    var tokenJSON = project.designSystem && project.designSystem.name ? Brand.toJSON(project.designSystem) : JSON.stringify({ name: project.name, tokens: {} }, null, 2) + '\n';
    var sharedCSS = '*,*::before,*::after{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--color-background,#151719);color:var(--color-text,#F5F5F0);font-family:var(--font-body,Inter,system-ui,sans-serif)}\n' + motionCSS() + '\n' + compiled.map(function (page) { return page.css; }).join('\n');
    var sharedJS = runtimeJS(project) + compiled.map(function (page) { return page.js; }).filter(Boolean).join('\n');
    var files = compiled.map(function (page) { var path = pagePath(page.page.slug); return { path: path, content: document(project, page, relativeAssets(path)) }; });
    files = files.concat([
      { path: 'assets/style.css', content: tokenCSS + '\n' + sharedCSS + '\n' }, { path: 'assets/script.js', content: sharedJS },
      { path: 'project.json', content: JSON.stringify(project, null, 2) + '\n' }, { path: 'design-tokens.json', content: tokenJSON }, { path: 'design-tokens.css', content: tokenCSS },
      { path: 'README.md', content: readmeMarkdown(project) }, { path: 'DESIGN.md', content: designMarkdown(project) }, { path: 'DEPENDENCIES.md', content: dependencyMarkdown(project, rendered) }
    ]);
    var hosted = project.forms.filter(function (form) { return form.submit.mode === 'endpoint'; }).map(function (form) { return { formId: form.id, endpointId: form.submit.endpointId }; });
    var manifest = { format: 'codely-blueprint', version: 1, projectSchemaVersion: project.schemaVersion, projectName: project.name, runtime: runtimeManifest(), pages: project.pages.map(function (page) { return { id: page.id, slug: page.slug, file: pagePath(page.slug) }; }), dependencies: project.dependencies, hostedRequirements: hosted };
    files.push({ path: 'blueprint.json', content: JSON.stringify(manifest, null, 2) + '\n' });
    var validation = verify(files); if (!validation.ok) throw CompilerError('Compiled files failed export validation.', validation.findings);
    return { project: project, files: files, manifest: manifest, findings: report.findings.concat(validation.findings), zip: Zip.create(files, options.when || new Date(2000, 0, 1)) };
  }
  function preview(input, pageId, registry, options) {
    var report = Compatibility.audit(input, registry, options || {}); if (!report.ok) throw CompilerError('Project is not compatible with preview.', report.findings);
    var page = report.project.pages.filter(function (candidate) { return candidate.id === pageId; })[0]; if (!page) throw CompilerError('Preview page does not exist.');
    var compiled = compilePage(report.project, page, registry);
    return { html: compiled.body, css: (report.project.designSystem.name ? Brand.toCSS(report.project.designSystem) : '') + '\n' + motionCSS() + '\n' + compiled.css, js: runtimeJS(report.project) + compiled.js, page: page };
  }
  return { compile: compile, preview: preview, verify: verify, pagePath: pagePath, runtime: runtimeManifest };
});
