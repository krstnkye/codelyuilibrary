/* Approved reference definitions and projects for Agent 02 and automated engine tests. They are not
   loaded by the application yet, so this file cannot compete with frontend work. */
(function (root, factory) {
  var m = factory(typeof module === 'object' && module.exports ? require('../core/smart-block.js') : root.CodelySmartBlock);
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyPlatformEngineExample = m;
})(typeof self !== 'undefined' ? self : this, function (SmartBlock) {
'use strict';

function base(id, name, category, properties, implementation, extras) {
  extras = extras || {};
  return {
    schemaVersion: 1, id: id, name: name, version: '1.0.0', category: category, properties: properties,
    editableElements: extras.editableElements || [], variants: extras.variants || ['default'], dependencies: extras.dependencies || [],
    compatibility: { projectTypes: extras.projectTypes || ['website', 'funnel'], browsers: ['last 2 versions'], conflicts: [] },
    renderers: ['html'], exportAdapters: ['html', 'project-json', 'blueprint'], validation: { accessibility: true, responsive: true },
    implementation: { html: implementation }
  };
}
function commonMotion() { return { preset: { type: 'enum', values: ['none', 'fade-up'], default: 'none' }, duration: { type: 'number', min: 0, max: 2000, default: 500 } }; }
function commonResponsive() { return { stackAt: { type: 'enum', values: ['480px', '768px', '1024px'], default: '768px' } }; }
function scope(ctx) { return '.sb-' + String((ctx.page ? ctx.page.id + '-' : '') + ctx.block.id).replace(/[^A-Za-z0-9_-]/g, ''); }
function motionAttr(v, h) { return v.motion.preset === 'none' ? '' : ' data-codely-motion="' + h.esc(v.motion.preset) + '" style="--motion-duration:' + v.motion.duration + 'ms"'; }

var definitions = [
  base('codely-nav', 'Codely Navigation', 'navigation', {
    content: { brand: { type: 'string', required: true, maxLength: 80 }, links: { type: 'json', default: [], maxLength: 8000 } },
    design: { background: { type: 'color', default: '#151719' }, color: { type: 'color', default: '#F5F5F0' }, accent: { type: 'color', default: '#B9F36B' } },
    layout: { maxWidth: { type: 'number', min: 640, max: 1800, default: 1200 }, align: { type: 'enum', values: ['spread', 'center'], default: 'spread' } },
    responsive: commonResponsive(), motion: commonMotion()
  }, function (v, ctx, h) {
    var s = scope(ctx), links = Array.isArray(v.content.links) ? v.content.links : [];
    var html = '<nav class="' + s.slice(1) + '" aria-label="Primary"' + motionAttr(v, h) + '><a class="sb-brand" href="/">' + h.esc(v.content.brand) + '</a><div class="sb-links">' + links.map(function (link) { return '<a href="' + h.esc(h.href(link && link.href)) + '">' + h.esc(link && link.label) + '</a>'; }).join('') + '</div></nav>';
    var css = s + '{max-width:' + v.layout.maxWidth + 'px;margin:auto;padding:20px 24px;display:flex;align-items:center;justify-content:' + (v.layout.align === 'center' ? 'center' : 'space-between') + ';gap:24px;background:' + v.design.background + ';color:' + v.design.color + '}' + s + ' a{color:inherit;text-decoration:none}' + s + ' .sb-brand{font-weight:800}' + s + ' .sb-links{display:flex;gap:20px}' + s + ' .sb-links a:hover,' + s + ' .sb-links a:focus-visible{color:' + v.design.accent + '}@media(max-width:' + v.responsive.stackAt + '){' + s + '{align-items:flex-start;flex-direction:column}' + s + ' .sb-links{flex-wrap:wrap}}';
    return { html: html, css: css };
  }, { editableElements: ['content.brand', 'content.links', 'design.background', 'design.color', 'design.accent'] }),

  base('codely-hero', 'Codely Hero', 'hero', {
    content: { eyebrow: { type: 'string', default: '', maxLength: 100 }, heading: { type: 'string', required: true, maxLength: 180 }, body: { type: 'string', default: '', maxLength: 1200 }, primaryLabel: { type: 'string', default: 'Get started', maxLength: 80 }, primaryHref: { type: 'url', default: '#' } },
    design: { textColor: { type: 'color', default: '#F5F5F0' }, accent: { type: 'color', default: '#B9F36B' }, gradient: { type: 'gradient', default: { from: '#151719', to: '#302450', angle: 135 } } },
    layout: { align: { type: 'enum', values: ['left', 'center'], default: 'left' }, maxWidth: { type: 'number', min: 640, max: 1800, default: 1200 } },
    responsive: commonResponsive(), motion: commonMotion()
  }, function (v, ctx, h) {
    var s = scope(ctx), g = v.design.gradient;
    var html = '<section class="' + s.slice(1) + '"' + motionAttr(v, h) + '><div><p class="sb-eyebrow">' + h.esc(v.content.eyebrow) + '</p><h1>' + h.esc(v.content.heading) + '</h1><p class="sb-copy">' + h.esc(v.content.body) + '</p><a class="sb-button" href="' + h.esc(h.href(v.content.primaryHref)) + '">' + h.esc(v.content.primaryLabel) + '</a></div></section>';
    var css = s + '{max-width:' + v.layout.maxWidth + 'px;margin:auto;padding:96px 32px;text-align:' + v.layout.align + ';color:' + v.design.textColor + ';background:linear-gradient(' + g.angle + 'deg,' + g.from + ',' + g.to + ');border-radius:24px}' + s + '>div{max-width:760px' + (v.layout.align === 'center' ? ';margin:auto' : '') + '}' + s + ' .sb-eyebrow{color:' + v.design.accent + ';font-weight:700}' + s + ' h1{font-size:clamp(2.5rem,7vw,5.5rem);line-height:1;margin:16px 0}' + s + ' .sb-copy{font-size:1.15rem;line-height:1.7}' + s + ' .sb-button{display:inline-block;margin-top:28px;padding:14px 20px;border-radius:12px;background:' + v.design.accent + ';color:#151719;text-decoration:none;font-weight:800}@media(max-width:' + v.responsive.stackAt + '){' + s + '{padding:64px 20px;border-radius:16px}}';
    return { html: html, css: css };
  }, { editableElements: ['content.eyebrow', 'content.heading', 'content.body', 'content.primaryLabel', 'content.primaryHref', 'design.textColor', 'design.accent', 'design.gradient', 'motion.preset'], variants: ['default', 'centered'] }),

  base('codely-cta', 'Codely Call to Action', 'cta', {
    content: { heading: { type: 'string', required: true, maxLength: 180 }, body: { type: 'string', default: '', maxLength: 800 }, label: { type: 'string', default: 'Continue', maxLength: 80 }, href: { type: 'url', default: '#' } },
    design: { background: { type: 'color', default: '#22272B' }, textColor: { type: 'color', default: '#F5F5F0' }, accent: { type: 'color', default: '#B9F36B' } },
    layout: { align: { type: 'enum', values: ['left', 'center'], default: 'center' }, maxWidth: { type: 'number', min: 480, max: 1800, default: 1000 } },
    responsive: commonResponsive(), motion: commonMotion()
  }, function (v, ctx, h) {
    var s = scope(ctx), html = '<section class="' + s.slice(1) + '"' + motionAttr(v, h) + '><h2>' + h.esc(v.content.heading) + '</h2><p>' + h.esc(v.content.body) + '</p><a href="' + h.esc(h.href(v.content.href)) + '">' + h.esc(v.content.label) + '</a></section>';
    var css = s + '{max-width:' + v.layout.maxWidth + 'px;margin:48px auto;padding:56px 28px;text-align:' + v.layout.align + ';border-radius:20px;background:' + v.design.background + ';color:' + v.design.textColor + '}' + s + ' h2{font-size:clamp(2rem,5vw,3.5rem);margin:0 0 12px}' + s + ' p{line-height:1.7}' + s + '>a{display:inline-block;margin-top:24px;padding:13px 20px;border-radius:10px;background:' + v.design.accent + ';color:#151719;text-decoration:none;font-weight:800}';
    return { html: html, css: css };
  }, { editableElements: ['content.heading', 'content.body', 'content.label', 'content.href', 'design.background', 'design.textColor', 'design.accent', 'motion.preset'], variants: ['default', 'banner'] }),

  base('codely-form', 'Codely Form', 'forms', {
    content: { formId: { type: 'string', required: true, maxLength: 80 }, submitLabel: { type: 'string', default: 'Submit', maxLength: 80 } },
    design: { background: { type: 'color', default: '#22272B' }, color: { type: 'color', default: '#F5F5F0' }, accent: { type: 'color', default: '#B9F36B' } },
    layout: { maxWidth: { type: 'number', min: 320, max: 1000, default: 640 }, align: { type: 'enum', values: ['left', 'center'], default: 'left' } },
    responsive: commonResponsive(), motion: commonMotion()
  }, function (v, ctx, h) {
    var form = (ctx.project.forms || []).filter(function (candidate) { return candidate.id === v.content.formId; })[0];
    if (!form) throw new Error('Form ' + v.content.formId + ' does not exist in this project.');
    var s = scope(ctx), fields = form.fields.map(function (field) {
      var attrs = (field.required ? ' required' : '');
      Object.keys(field.validation || {}).forEach(function (key) { var attr = { minLength: 'minlength', maxLength: 'maxlength', min: 'min', max: 'max', pattern: 'pattern' }[key]; if (attr) attrs += ' ' + attr + '="' + h.esc(field.validation[key]) + '"'; });
      var input;
      if (field.type === 'textarea') input = '<textarea id="' + h.esc(field.id) + '" name="' + h.esc(field.id) + '"' + attrs + '></textarea>';
      else if (field.type === 'select') input = '<select id="' + h.esc(field.id) + '" name="' + h.esc(field.id) + '"' + attrs + '>' + field.options.map(function (option) { return '<option value="' + h.esc(option) + '">' + h.esc(option) + '</option>'; }).join('') + '</select>';
      else input = '<input id="' + h.esc(field.id) + '" name="' + h.esc(field.id) + '" type="' + h.esc(field.type) + '"' + attrs + '>';
      return '<label for="' + h.esc(field.id) + '">' + h.esc(field.label) + '</label>' + input;
    }).join('');
    var hosted = form.submit.mode === 'endpoint';
    var html = '<form class="' + s.slice(1) + '" data-codely-form="' + h.esc(form.id) + '" data-submit-mode="' + h.esc(form.submit.mode) + '"' + (hosted ? ' data-endpoint-id="' + h.esc(form.submit.endpointId) + '"' : '') + motionAttr(v, h) + '>' + fields + '<button type="submit">' + h.esc(v.content.submitLabel) + '</button><p class="sb-form-status" aria-live="polite"></p></form>';
    var css = s + '{max-width:' + v.layout.maxWidth + 'px;margin:48px auto;padding:32px;display:grid;gap:12px;text-align:' + v.layout.align + ';border-radius:16px;background:' + v.design.background + ';color:' + v.design.color + '}' + s + ' label{font-weight:700}' + s + ' input,' + s + ' textarea,' + s + ' select{width:100%;padding:12px;border:1px solid currentColor;border-radius:8px;background:transparent;color:inherit}' + s + ' button{margin-top:12px;padding:13px;border:0;border-radius:10px;background:' + v.design.accent + ';color:#151719;font-weight:800;cursor:pointer}';
    return { html: html, css: css, dependencies: hosted ? [{ id: form.submit.endpointId, hosted: true }] : [] };
  }, { editableElements: ['content.formId', 'content.submitLabel', 'design.background', 'design.color', 'design.accent'], variants: ['default'], projectTypes: ['website', 'funnel', 'application'] })
];

function registry() { return SmartBlock.createRegistry(definitions); }

function websiteProject() {
  var blocks = registry();
  return {
    name: 'Codely Engine Demo', type: 'website', visibility: 'private',
    designSystem: { name: 'Codely Engine', colors: { primary: '#B9F36B', secondary: '#A78BFA', accent: '#22D3EE', background: '#151719', surface: '#22272B', text: '#F5F5F0', muted: '#A7ADB2' }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, radius: 12, spacing: 'comfortable', shadow: 'soft', mode: 'dark' },
    pages: [{ id: 'home', name: 'Home', slug: '/', blocks: [
      blocks.instantiate('codely-nav', 'main-nav', { content: { brand: 'Codely', links: [{ label: 'Features', href: '/features/' }, { label: 'Contact', href: '/contact/' }] } }),
      blocks.instantiate('codely-hero', 'home-hero', { content: { eyebrow: 'Creative development, connected', heading: 'Build the unbelievable.', body: 'One project configuration powers every supported Codely product.', primaryLabel: 'Explore features', primaryHref: '/features/' }, design: { gradient: { from: '#151719', to: '#4C2A85', angle: 135 } }, motion: { preset: 'fade-up', duration: 500 } }),
      blocks.instantiate('codely-cta', 'home-cta', { content: { heading: 'Ready to build?', body: 'Continue to the contact page.', label: 'Contact us', href: '/contact/' } })
    ] },
    { id: 'features', name: 'Features', slug: '/features/', blocks: [blocks.instantiate('codely-nav', 'features-nav', { content: { brand: 'Codely', links: [{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact/' }] } }), blocks.instantiate('codely-hero', 'features-hero', { content: { heading: 'Shared platform engines', body: 'Projects, blocks, compatibility and exports use one contract.', primaryLabel: 'Get in touch', primaryHref: '/contact/' }, design: { gradient: { from: '#151719', to: '#302450', angle: 135 } } })] },
    { id: 'contact', name: 'Contact', slug: '/contact/', blocks: [blocks.instantiate('codely-nav', 'contact-nav', { content: { brand: 'Codely', links: [{ label: 'Home', href: '/' }] } }), blocks.instantiate('codely-hero', 'contact-hero', { content: { heading: 'Start a project', body: 'Tell us what you want to build.', primaryLabel: 'Back home', primaryHref: '/' } }), blocks.instantiate('codely-form', 'contact-form', { content: { formId: 'contact', submitLabel: 'Send request' } })] }],
    forms: [{ id: 'contact', name: 'Contact request', fields: [{ id: 'name', label: 'Name', type: 'text', required: true }, { id: 'email', label: 'Email', type: 'email', required: true }, { id: 'message', label: 'Message', type: 'textarea', required: true }], submit: { mode: 'none' }, privacy: { consentText: 'Your information is not submitted until an authorized endpoint is configured.', retentionDays: 0 } }]
  };
}

function funnelProject() {
  var blocks = registry();
  return {
    name: 'Three-step launch funnel', type: 'funnel', visibility: 'private', designSystem: websiteProject().designSystem,
    pages: [
      { id: 'landing', name: 'Landing', slug: '/', blocks: [blocks.instantiate('codely-hero', 'landing-hero', { content: { heading: 'Launch your next idea', body: 'A supported three-step funnel.', primaryLabel: 'See the offer', primaryHref: '/offer/' } })] },
      { id: 'offer', name: 'Offer', slug: '/offer/', blocks: [blocks.instantiate('codely-hero', 'offer-hero', { content: { heading: 'The complete offer', body: 'Continue when you are ready.', primaryLabel: 'Complete', primaryHref: '/complete/' } })] },
      { id: 'complete', name: 'Complete', slug: '/complete/', blocks: [blocks.instantiate('codely-hero', 'complete-hero', { content: { heading: 'You reached the final step', body: 'No submission or purchase is simulated.', primaryLabel: 'Return home', primaryHref: '/' } })] }
    ],
    funnel: { entryStepId: 'landing-step', steps: [{ id: 'landing-step', pageId: 'landing', nextStepId: 'offer-step' }, { id: 'offer-step', pageId: 'offer', nextStepId: 'complete-step' }, { id: 'complete-step', pageId: 'complete', nextStepId: null }] }
  };
}

return { definitions: definitions, registry: registry, websiteProject: websiteProject, funnelProject: funnelProject };
});
