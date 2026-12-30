/* Codely — canonical creative project operations.
   Pure and deterministic: the platform view owns persistence and the existing sandbox owns execution. */
(function (root, factory) {
  var m = factory(
    typeof module === 'object' && module.exports ? require('./project.js') : root.CodelyProject,
    typeof module === 'object' && module.exports ? require('../content/creative-kits.js') : root.CodelyCreativeKits,
    typeof module === 'object' && module.exports ? require('./smart-block.js') : root.CodelySmartBlock
  );
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyCreator = m;
})(typeof self !== 'undefined' ? self : this, function (Project, Kits, SmartBlock) {
  'use strict';

  var DIRECTIONS = {
    'modern-saas': { name: 'Modern SaaS', colors: { background: '#0D1011', surface: '#171C1E', text: '#F5F5F0', muted: '#9AA4A7', primary: '#B9F36B', secondary: '#77BDFB' }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'comfortable', radius: 14, shadow: 'soft' },
    'luxury-editorial': { name: 'Luxury editorial', colors: { background: '#E8E3D8', surface: '#F7F4ED', text: '#171816', muted: '#66665F', primary: '#282D24', secondary: '#9B6B4A' }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'spacious', radius: 2, shadow: 'none' },
    minimalist: { name: 'Minimalist', colors: { background: '#F5F5F0', surface: '#FFFFFF', text: '#151719', muted: '#666B6D', primary: '#151719', secondary: '#C6C9C4' }, fonts: { heading: 'Inter', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'spacious', radius: 0, shadow: 'none' },
    futurist: { name: 'Futuristic 2050', colors: { background: '#090B10', surface: '#141723', text: '#F1F3FF', muted: '#9097B3', primary: '#B9F36B', secondary: '#9A7CFF' }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'comfortable', radius: 18, shadow: 'glow' },
    organic: { name: 'Organic', colors: { background: '#F3F0E6', surface: '#FEFCF5', text: '#1D2521', muted: '#69716C', primary: '#2E5B48', secondary: '#E0A64B' }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'comfortable', radius: 10, shadow: 'soft' },
    'creative-experimental': { name: 'Creative experimental', colors: { background: '#F2EFE7', surface: '#FFFFFF', text: '#161616', muted: '#69645C', primary: '#6C4BFF', secondary: '#F05D3A' }, fonts: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'spacious', radius: 22, shadow: 'strong' }
  };
  var BLOCKS = {
    hero: { title: 'A clear headline for the work', body: 'Explain the value in plain language.', primaryAction: 'Get started' },
    features: { title: 'What makes this useful', items: ['A focused benefit', 'A practical capability', 'A clear outcome'] },
    services: { title: 'How we can help', items: ['Strategy', 'Design', 'Implementation'] },
    pricing: { title: 'Choose the right fit', items: ['Starter — configure details', 'Team — configure details'], note: 'Add verified pricing before publishing.' },
    faq: { title: 'Common questions', items: ['What is included?', 'How does the process work?', 'What happens next?'] },
    cta: { title: 'Ready for the next step?', body: 'Give people one clear action.', primaryAction: 'Continue' },
    footer: { brand: 'Your brand', note: 'Add legal and contact details before publishing.' },
    'lead-form': { title: 'Tell us about your project', fields: ['Name', 'Email', 'Message'], action: 'Continue', submissionMode: 'integration-required' }
  };

  function clone(value) { return Project.copy(value); }
  function interpolate(value, vars) {
    if (typeof value === 'string') return value.replace(/\{\{business\}\}/g, vars.businessName).replace(/\{\{objective\}\}/g, vars.publicCopy);
    if (Array.isArray(value)) return value.map(function (item) { return interpolate(item, vars); });
    if (value && typeof value === 'object') { var out = {}; Object.keys(value).forEach(function (key) { out[key] = interpolate(value[key], vars); }); return out; }
    return value;
  }
  function blockFrom(def, index) {
    return { id: def.kind.replace(/[^A-Za-z0-9_-]/g, '-') + '-' + (index + 1), resourceId: null, kind: def.kind, content: clone(def.content || {}), customization: clone(def.customization || {}), responsive: { hideOn: [] }, motion: { preset: 'none', duration: 300, delay: 0, easing: 'ease-out' }, dependencies: [] };
  }
  function createFromKit(id, answers) {
    var kit = Kits.byId(id); if (!kit) throw new Error('Creative kit not found.');
    answers = answers || {};
    var vars = { businessName: String(answers.businessName || 'Your studio').trim() || 'Your studio', objective: String(answers.objective || 'Help the right people understand the work and take a clear next step.').trim(), publicCopy: String(kit.summary || 'A focused experience built around the work and its audience.').trim() };
    var pages = kit.pages.map(function (source) {
      return { id: source.id, name: source.name, slug: source.slug, settings: clone(source.settings || {}), blocks: source.blocks.map(blockFrom) };
    });
    var project = { name: String(answers.name || vars.businessName + ' — ' + kit.name).trim(), description: kit.summary, type: kit.projectType, visibility: 'private', pages: pages, designSystem: clone(kit.designSystem), assets: [], dependencies: [], settings: { creator: { kitId: kit.id, kitName: kit.name, artDirection: kit.artDirection, objective: vars.objective, businessName: vars.businessName, mode: 'beginner' }, forms: { status: 'not-connected' }, export: { contract: 'project-config-v1', source: 'unavailable', blueprint: 'unavailable' } } };
    project = interpolate(project, vars);
    // Initial kit text and user-supplied names are candidate public copy, not approval.
    return Project.normalize(project);
  }
  function page(project, pageId) { var found = project.pages.filter(function (item) { return item.id === pageId; })[0]; if (!found) throw new Error('Page not found.'); return found; }
  function withProject(project, fn) { var next = clone(project); fn(next); return Project.normalize(next); }
  function uniqueId(records, prefix) { var n = 1, id = prefix + '-' + n; while (records.some(function (item) { return item.id === id; })) { n++; id = prefix + '-' + n; } return id; }
  function insertBlock(project, pageId, kind, index) {
    if (!BLOCKS[kind]) throw new Error('Unsupported section type.');
    return withProject(project, function (next) { var p = page(next, pageId), id = uniqueId(p.blocks, kind); var b = { id: id, resourceId: null, kind: kind, content: clone(BLOCKS[kind]), customization: {}, responsive: { hideOn: [] }, motion: { preset: 'none', duration: 300, delay: 0, easing: 'ease-out' }, dependencies: [] }; p.blocks.splice(index == null ? p.blocks.length : Math.max(0, Math.min(p.blocks.length, index)), 0, b); });
  }
  function removeBlock(project, pageId, blockId) { return withProject(project, function (next) { var p = page(next, pageId); if (p.blocks.length <= 1) throw new Error('A page needs at least one section.'); var i = p.blocks.findIndex(function (b) { return b.id === blockId; }); if (i < 0) throw new Error('Section not found.'); p.blocks.splice(i, 1); }); }
  function duplicateBlock(project, pageId, blockId) { return withProject(project, function (next) { var p = page(next, pageId), i = p.blocks.findIndex(function (b) { return b.id === blockId; }); if (i < 0) throw new Error('Section not found.'); var copy = clone(p.blocks[i]); copy.id = uniqueId(p.blocks, copy.kind); p.blocks.splice(i + 1, 0, copy); }); }
  function moveBlock(project, pageId, blockId, direction) { return withProject(project, function (next) { var p = page(next, pageId), i = p.blocks.findIndex(function (b) { return b.id === blockId; }), j = i + (direction < 0 ? -1 : 1); if (i < 0) throw new Error('Section not found.'); if (j < 0 || j >= p.blocks.length) return; var b = p.blocks[i]; p.blocks[i] = p.blocks[j]; p.blocks[j] = b; }); }
  function merge(target, patch) { Object.keys(patch || {}).forEach(function (key) { if (patch[key] && typeof patch[key] === 'object' && !Array.isArray(patch[key])) target[key] = merge(target[key] && typeof target[key] === 'object' ? target[key] : {}, patch[key]); else target[key] = patch[key]; }); return target; }
  function updateBlock(project, pageId, blockId, changes) { return withProject(project, function (next) { var b = page(next, pageId).blocks.filter(function (item) { return item.id === blockId; })[0]; if (!b) throw new Error('Section not found.'); ['content', 'customization', 'responsive', 'motion'].forEach(function (key) { if (changes && changes[key]) merge(b[key], clone(changes[key])); }); }); }
  function applyDirection(project, directionId) {
    var direction = DIRECTIONS[directionId]; if (!direction) throw new Error('Design direction not found.');
    var before = clone(project.designSystem), next = withProject(project, function (copy) { copy.designSystem = merge({ direction: directionId }, clone(direction)); });
    return { project: next, before: before };
  }
  function restoreDirection(project, designSystem) { return withProject(project, function (next) { next.designSystem = clone(designSystem); }); }

  function esc(value) { return String(value == null ? '' : value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }
  function cssColor(value, fallback) { var text = String(value || '').trim(); return /^#[0-9a-f]{3,8}$/i.test(text) ? text : fallback; }
  function cssFont(value, fallback) { var text = String(value || '').trim(); return /^[A-Za-z0-9][A-Za-z0-9 _-]{0,59}$/.test(text) ? text : fallback; }
  function list(items, cls) { return '<ul class="' + (cls || 'items') + '">' + (items || []).map(function (item, i) { return '<li><span>' + String(i + 1).padStart(2, '0') + '</span>' + esc(item) + '</li>'; }).join('') + '</ul>'; }
  function destination(project, page, label) {
    var name = String(label || '').trim().toLowerCase();
    var target = project.pages.find(function (entry) {
      return entry.name.toLowerCase() === name || entry.id.toLowerCase() === name;
    });
    if (target) return target.slug.replace(/\/*$/, '/');
    var sections = { product: 'product-showcase', pricing: 'pricing', practice: 'manifesto', index: 'project-index' };
    var kind = sections[name];
    if (kind) {
      for (var i = 0; i < project.pages.length; i++) {
        var source = project.pages[i];
        var section = source.blocks.find(function (block) { return block.kind === kind; });
        if (section) return (source.id === page.id ? '' : source.slug.replace(/\/*$/, '/')) + '#' + section.id;
      }
    }
    return '';
  }
  function actionTarget(project, page, label) {
    if (project.type === 'funnel') {
      var index = project.pages.indexOf(page);
      return (project.pages[index + 1] || project.pages[0]).slug.replace(/\/*$/, '/');
    }
    var target = destination(project, page, label);
    if (target) return target;
    if (/^view selected work$/i.test(label)) return destination(project, page, 'Projects');
    if (/^open project index$/i.test(label)) return destination(project, page, 'Index');
    if (/^(join the beta|request access|inquire|say hello|available for select work)$/i.test(label)) {
      return destination(project, page, 'Contact');
    }
    return '';
  }
  function link(label, href, cls, icon) {
    if (!href) return '<span>' + esc(label) + '</span>';
    return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(href) + '">' + esc(label) + (icon || '') + '</a>';
  }
  function action(content, project, page) {
    if (!content.primaryAction) return '';
    return link(content.primaryAction, actionTarget(project, page, content.primaryAction), 'action',
      '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 15L15 5M8 5h7v7"/></svg>');
  }
  function hasHeading(kind) { return ['navigation', 'progress', 'footer'].indexOf(kind) === -1; }
  function renderBlock(block, primaryHeading, project, page) {
    var c = block.content || {}, kind = block.kind, inside = '';
    if (kind === 'navigation') {
      var links = (c.links || []).map(function (label) { return link(label, destination(project, page, label)); });
      var cta = c.action || 'Contact';
      inside = '<nav aria-label="Primary"><strong>' + esc(c.brand) + '</strong><div>' + links.join('') +
        '</div>' + link(cta, actionTarget(project, page, cta), 'nav-action') + '</nav>';
    }
    else if (kind === 'hero') inside = '<div class="measure"><h1>' + esc(c.title) + '</h1><p class="eyebrow">' + esc(c.eyebrow || 'Introduction') + '</p><p class="lede">' + esc(c.body) + '</p>' + action(c, project, page) + '</div><div class="hero-art" aria-hidden="true"><span>' + esc(c.visual || 'PROJECT / 01') + '</span><i></i><b></b></div>';
    else if (kind === 'lead-form' || kind === 'contact') inside = '<div><p class="eyebrow">' + esc(c.eyebrow || 'Details') + '</p><' + (primaryHeading ? 'h1' : 'h2') + '>' + esc(c.title) + '</' + (primaryHeading ? 'h1' : 'h2') + '><p>' + esc(c.body || 'Complete the fields below.') + '</p></div><form aria-label="' + esc(c.title || 'Project details') + '">' + (c.fields || []).map(function (field) { return '<label>' + esc(field) + '<input disabled aria-describedby="form-note" placeholder="Connect a form provider"></label>'; }).join('') + '<button type="button" disabled>' + esc(c.action || 'Integration required') + '</button><small id="form-note">Preview only — no information is stored or submitted.</small></form>';
    else if (kind === 'confirmation') inside = '<div class="measure"><p class="eyebrow">Not submitted</p><h1>' + esc(c.title) + '</h1><p class="lede">' + esc(c.body) + '</p>' + (c.action ? link(c.action, actionTarget(project, page, c.action), 'action') : '') + '</div>';
    else if (kind === 'footer') inside = '<footer><strong>' + esc(c.brand) + '</strong><p>' + esc(c.note || 'Built with Codely.') + '</p><span>© ' + new Date().getFullYear() + '</span></footer>';
    else if (kind === 'progress') inside = '<div class="progress"><span>' + esc(c.label) + '</span><b>' + esc(c.current) + ' / ' + esc(c.total) + '</b><i style="--progress:' + Math.round((+c.current || 1) / (+c.total || 1) * 100) + '%"></i></div>';
    else inside = '<div class="section-head"><' + (primaryHeading ? 'h1' : 'h2') + '>' + esc(c.title || 'Section title') + '</' + (primaryHeading ? 'h1' : 'h2') + '><p class="eyebrow">' + esc(c.eyebrow || kind.replace(/-/g, ' ')) + '</p><p>' + esc(c.body || c.note || '') + '</p>' + action(c, project, page) + '</div>' + list(c.items || [], kind === 'project-index' || kind === 'gallery' ? 'index-list' : 'items');
    return '<section id="' + esc(block.id) + '" class="block block-' + esc(kind) + ' motion-' + esc((block.motion || {}).preset || 'none') + '" data-block="' + esc(block.id) + '">' + inside + '</section>';
  }
  function render(project, pageId) {
    project = Project.normalize(project); var p = page(project, pageId || project.pages[0].id), ds = project.designSystem || {}, colors = ds.colors || {}, typo = ds.fonts || {};
    var palette = { background: cssColor(colors.background, '#111315'), surface: cssColor(colors.surface, '#1B1E21'), text: cssColor(colors.text, '#F5F5F0'), muted: cssColor(colors.muted, '#A7A39B'), primary: cssColor(colors.primary, '#B9F36B'), secondary: cssColor(colors.secondary, '#A78BFA') };
    var hero = p.blocks.filter(function (b) { return b.kind === 'hero'; })[0], bg = hero && hero.customization && hero.customization.background, gradient = bg && bg.type === 'gradient' ? 'linear-gradient(' + (+bg.angle || 135) + 'deg,' + cssColor(bg.from, palette.background) + ',' + cssColor(bg.to, palette.surface) + ')' : palette.background;
    var css = ':root{--bg:' + palette.background + ';--surface:' + palette.surface + ';--text:' + palette.text + ';--muted:' + palette.muted + ';--primary:' + palette.primary + ';--secondary:' + palette.secondary + ';--radius:' + (+ds.radius || 0) + 'px;--hero-bg:' + gradient + ';--heading:' + cssFont(typo.heading, 'Inter') + ';--body:' + cssFont(typo.body, 'Inter') + '}*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font:16px/1.6 var(--body),system-ui,sans-serif}.site{overflow:hidden}.block{padding:clamp(3.5rem,8vw,8rem) clamp(1.25rem,6vw,7rem);border-bottom:1px solid color-mix(in srgb,var(--text) 13%,transparent)}.block-navigation{padding:1.1rem clamp(1.25rem,6vw,7rem)}nav,footer{display:flex;align-items:center;justify-content:space-between;gap:2rem}nav div{display:flex;gap:1.25rem}a{color:inherit;text-decoration:none}nav a:not(.nav-action){color:var(--muted)}.nav-action,.action{display:inline-flex;gap:.8rem;align-items:center;background:var(--primary);color:var(--bg);padding:.8rem 1rem;border-radius:999px;font-weight:750}.block-hero{min-height:76vh;background:var(--hero-bg);display:grid;grid-template-columns:minmax(0,1.2fr) minmax(260px,.8fr);align-items:center;gap:clamp(2rem,8vw,8rem)}h1,h2{font-family:var(--heading),system-ui,sans-serif;line-height:.98;letter-spacing:-.045em;margin:.2em 0}h1{font-size:clamp(3rem,7.5vw,7.8rem);max-width:11ch}h2{font-size:clamp(2.2rem,4.8vw,5rem);max-width:13ch}.eyebrow{text-transform:uppercase;letter-spacing:.14em;font:700 .72rem/1 var(--body);color:var(--primary)}.lede{font-size:clamp(1.05rem,1.8vw,1.35rem);max-width:55ch;color:var(--muted);margin:1.5rem 0 2rem}.hero-art{aspect-ratio:4/5;border:1px solid color-mix(in srgb,var(--text) 28%,transparent);border-radius:var(--radius);position:relative;display:grid;place-items:center;background:color-mix(in srgb,var(--surface) 84%,transparent);overflow:hidden}.hero-art span{font:700 .75rem/1 monospace;letter-spacing:.16em;position:absolute;top:1.2rem;left:1.2rem}.hero-art i{width:62%;aspect-ratio:1;border-radius:50%;background:var(--secondary);filter:blur(1px);box-shadow:0 0 80px color-mix(in srgb,var(--secondary) 60%,transparent)}.hero-art b{position:absolute;width:82%;height:1px;background:var(--primary);transform:rotate(-24deg)}.block:not(.block-hero):not(.block-navigation):not(.block-footer):not(.block-progress){display:grid;grid-template-columns:minmax(0,.75fr) minmax(0,1.25fr);gap:clamp(2rem,8vw,8rem)}.items,.index-list{list-style:none;padding:0;margin:0;border-top:1px solid color-mix(in srgb,var(--text) 20%,transparent)}.items li,.index-list li{display:flex;gap:1.25rem;padding:1.15rem 0;border-bottom:1px solid color-mix(in srgb,var(--text) 20%,transparent);font-size:1.05rem}.index-list li{font:600 clamp(1.3rem,2.5vw,2.5rem)/1.15 var(--heading)}li span{font:.7rem monospace;color:var(--primary)}.block-contact form,.block-lead-form form{display:grid;gap:1rem}.block label{display:grid;gap:.35rem;color:var(--muted);font-size:.8rem}.block input{border:1px solid color-mix(in srgb,var(--text) 22%,transparent);background:var(--surface);color:var(--text);padding:.9rem;border-radius:max(4px,var(--radius))}.block button{padding:.9rem;border:0;border-radius:999px}.block small{color:var(--muted)}.block-footer{padding-top:2rem;padding-bottom:2rem}.block-footer footer p{color:var(--muted)}.block-progress{padding-top:1.2rem;padding-bottom:1.2rem}.progress{display:grid;grid-template-columns:1fr auto;gap:.75rem}.progress i{grid-column:1/-1;height:2px;background:linear-gradient(90deg,var(--primary) var(--progress),color-mix(in srgb,var(--text) 15%,transparent) 0)}.motion-reveal{opacity:0;transform:translateY(22px);transition:opacity .54s cubic-bezier(.2,.8,.2,1),transform .54s cubic-bezier(.2,.8,.2,1)}.motion-reveal.is-visible{opacity:1;transform:none}@media(max-width:720px){nav{flex-wrap:wrap;gap:12px}nav div{display:flex;flex-wrap:wrap;gap:12px}.block{padding:3.5rem 1.25rem}.block-hero{grid-template-columns:1fr;min-height:auto}.hero-art{max-height:54vh}.block:not(.block-hero):not(.block-navigation):not(.block-footer):not(.block-progress){grid-template-columns:1fr;gap:2rem}footer{align-items:flex-start;flex-direction:column;gap:.35rem}h1{font-size:clamp(2.7rem,14vw,4.6rem)}}@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}.motion-reveal{opacity:1;transform:none;transition:none!important}}';
    var js = '(function(){if(matchMedia("(prefers-reduced-motion: reduce)").matches){document.querySelectorAll(".motion-reveal").forEach(function(el){el.classList.add("is-visible")});return}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("is-visible");io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll(".motion-reveal").forEach(function(el){io.observe(el)})})();';
    var firstHeading = p.blocks.findIndex(function (block) { return hasHeading(block.kind); });
    return { html: '<main class="site" data-direction="' + esc(ds.direction || 'custom') + '">' + p.blocks.map(function (block, index) { return renderBlock(block, index === firstHeading, project, p); }).join('') + '</main>', css: css, js: js };
  }

  var CREATOR_RESOURCE_ID = 'codely-creator-section';
  function compilerProject(project) {
    var next = clone(project);
    next.pages.forEach(function (p) {
      if (p.slug !== '/' && !/\/$/.test(p.slug)) p.slug += '/';
      p.blocks.forEach(function (block) {
        block.resourceId = CREATOR_RESOURCE_ID;
        block.content = { kind: block.kind, data: clone(block.content) };
        block.design = { customization: clone(block.customization) };
        block.layout = { config: clone(block.layout) };
        block.responsive = { config: clone(block.responsive) };
        block.motion = { config: clone(block.motion) };
        block.editable = ['content.data', 'design.customization', 'responsive.config', 'motion.config'];
      });
    });
    next.settings = next.settings || {}; next.settings.export = { contract: 'codely-blueprint-v1', source: 'standalone-html', blueprint: 'available' };
    return Project.normalize(next);
  }
  function displayProject(project) {
    var next = clone(project);
    next.pages.forEach(function (p) { p.blocks.forEach(function (block) {
      if (block.resourceId !== CREATOR_RESOURCE_ID) return;
      block.kind = block.content.kind; block.content = clone(block.content.data || {});
      block.customization = clone(block.design.customization || {}); block.layout = clone(block.layout.config || {});
      block.responsive = clone(block.responsive.config || {}); block.motion = clone(block.motion.config || {});
    }); });
    return Project.normalize(next);
  }
  function registry() {
    return SmartBlock.createRegistry([{
      schemaVersion: 1, id: CREATOR_RESOURCE_ID, name: 'Codely Creator Section', version: '1.0.0', category: 'creator',
      properties: {
        content: { kind: { type: 'string', required: true, maxLength: 40 }, data: { type: 'json', required: true, maxLength: 20000 } },
        design: { customization: { type: 'json', default: {}, maxLength: 20000 } },
        layout: { config: { type: 'json', default: {}, maxLength: 20000 } },
        responsive: { config: { type: 'json', default: {}, maxLength: 20000 } },
        motion: { config: { type: 'json', default: {}, maxLength: 20000 } }
      },
      editableElements: ['content.data', 'design.customization', 'responsive.config', 'motion.config'], variants: ['default'], dependencies: [],
      compatibility: { projectTypes: ['website', 'funnel', 'application'], browsers: ['last 2 versions'], conflicts: [] },
      renderers: ['html'], exportAdapters: ['html', 'project-json', 'blueprint'], validation: { accessibility: true, responsive: true },
      implementation: { html: function (values, context) {
        var p = context.page, index = p.blocks.findIndex(function (candidate) { return candidate.id === context.block.id; });
        var firstHeading = p.blocks.findIndex(function (candidate) { return hasHeading(candidate.content.kind); });
        var source = { id: context.block.id, kind: values.content.kind, content: values.content.data, customization: values.design.customization, layout: values.layout.config, responsive: values.responsive.config, motion: values.motion.config };
        var displayed = displayProject(context.project), rendered = render(displayed, p.id), html = renderBlock(source, index === firstHeading, displayed, page(displayed, p.id));
        if (index === 0) html = '<main class="site" data-direction="' + esc((context.project.designSystem || {}).direction || 'custom') + '">' + html;
        if (index === p.blocks.length - 1) html += '</main>';
        return { html: html, css: index === 0 ? rendered.css : '', js: index === 0 ? rendered.js : '' };
      } }
    }]);
  }
  function designMarkdown(project) {
    var d = project.designSystem || {}, c = d.colors || {}, t = d.fonts || {};
    return '# ' + project.name + ' — Design System\n\n## Direction\n\n' + (d.name || d.direction || 'Custom') + '\n\n## Colors\n\n' + Object.keys(c).map(function (key) { return '- `' + key + '`: `' + c[key] + '`'; }).join('\n') + '\n\n## Typography\n\n- Heading: ' + (t.heading || 'inherit') + '\n- Body: ' + (t.body || 'inherit') + '\n- Code: ' + (t.code || 'inherit') + '\n\n## Shape and spacing\n\n- Spacing: ' + (d.spacing || 'comfortable') + '\n- Radius: ' + (+d.radius || 0) + 'px\n- Shadow: ' + (d.shadow || 'none') + '\n- Motion: ' + (d.motion || 'none') + '\n\n## Responsive behavior\n\nSections collapse to one column below 720px. Motion is removed when the visitor prefers reduced motion.\n';
  }
  function exportFiles(project) {
    project = Project.normalize(project);
    var files = [{ path: 'project.json', content: JSON.stringify(project, null, 2) }, { path: 'design-tokens.json', content: JSON.stringify(project.designSystem, null, 2) }, { path: 'DESIGN.md', content: designMarkdown(project) }];
    if (project.type === 'funnel') files.push({ path: 'funnel-specification.json', content: JSON.stringify({ name: project.name, pages: project.pages.map(function (p, i) { return { order: i + 1, id: p.id, name: p.name, slug: p.slug, step: p.settings.funnelStep || null, blocks: p.blocks.map(function (b) { return b.kind; }) }; }), forms: project.settings.forms }, null, 2) });
    return files;
  }

  // Only these authored surface fields can enter a public website. A saved
  // approval is tied to the exact value; edits and legacy projects need review.
  function publicFields(project) {
    var fields = [];
    function add(key, label, value) {
      if (typeof value === 'string' || typeof value === 'number') fields.push({ key: key, label: label, value: String(value) });
    }
    function walk(key, label, value) {
      if (Array.isArray(value)) { value.forEach(function (item, index) { walk(key + '[' + index + ']', label + ' ' + (index + 1), item); }); return; }
      if (value && typeof value === 'object') { Object.keys(value).sort().forEach(function (part) { walk(key + '.' + part, label + ' / ' + part, value[part]); }); return; }
      add(key, label, value);
    }
    add('project.name', 'Website name', project.name);
    (project.pages || []).forEach(function (p) {
      var base = 'page:' + p.id;
      add(base + '.name', p.name + ' / page name', p.name);
      add(base + '.slug', p.name + ' / page address', p.slug);
      if (p.settings && p.settings.title) add(base + '.title', p.name + ' / browser title', p.settings.title);
      (p.blocks || []).forEach(function (block) { walk(base + '/block:' + block.id, p.name + ' / ' + block.kind, block.content || {}); });
    });
    return fields;
  }
  function copyFingerprint(value) {
    var text = String(value), a = 2166136261, b = 2246822519;
    for (var i = 0; i < text.length; i++) { a = Math.imul(a ^ text.charCodeAt(i), 16777619); b = Math.imul(b ^ text.charCodeAt(i), 3266489917); }
    return text.length.toString(36) + ':' + (a >>> 0).toString(36) + ':' + (b >>> 0).toString(36);
  }
  function publicContentReview(project) {
    var creator = ((project.settings || {}).creator || {}), record = creator.publicContent || {}, approved = record.version === 1 && record.fields || {};
    var fields = publicFields(project);
    return { legacy: record.version !== 1, fields: fields, pending: fields.filter(function (field) { return approved[field.key] !== copyFingerprint(field.value); }) };
  }
  function approvePublicContent(project, keys) {
    var next = clone(project), creator = next.settings && next.settings.creator;
    if (!creator) throw new Error('Creator project settings are missing.');
    var allowed = {}, previous = creator.publicContent && creator.publicContent.version === 1 ? creator.publicContent.fields || {} : {}, selected = {};
    (keys || []).forEach(function (key) { selected[key] = true; });
    publicFields(next).forEach(function (field) {
      allowed[field.key] = selected[field.key] ? copyFingerprint(field.value) : previous[field.key];
    });
    creator.publicContent = { version: 1, fields: allowed };
    return Project.normalize(next);
  }
  function publicCompilerProject(project) {
    var review = publicContentReview(project);
    if (review.pending.length) throw new Error('Review ' + review.pending.length + ' public copy field' + (review.pending.length === 1 ? '' : 's') + ' before downloading the public website.');
    var next = clone(project);
    // The compiler still produces a private project archive internally. Strip
    // planning context before that step and never ship the archive publicly.
    next.settings.creator = { publicExport: true };
    return compilerProject(next);
  }
  function publicExportFiles(project, compiledFiles) {
    if (publicContentReview(project).pending.length) throw new Error('Public copy needs review before export.');
    var files = compiledFiles.filter(function (file) { return /(?:^|\/)index\.html$|^assets\/(?:style\.css|script\.js)$/i.test(file.path); });
    if (!files.length || !files.some(function (file) { return file.path === 'index.html'; })) throw new Error('Public website files are missing.');
    var risks = publicCopyRisks(project, files);
    if (risks.length) throw new Error('Possible credential in ' + risks.join(', ') + '. Remove it before downloading the public website.');
    return files.concat([{ path: 'README.md', content: '# Public website\n\nServe this folder with a local HTTP server, such as `python -m http.server 8173 --bind 127.0.0.1`, then open http://127.0.0.1:8173/. Review all pages before publication. This package contains public website files only; your private project archive is separate.\n' }]);
  }
  function privateExportFiles(project, compiledFiles) {
    // Before copy review, retain recoverable source data without packaging
    // unreviewed HTML that might be mistaken for a publishable website.
    return publicContentReview(project).pending.length ? exportFiles(project) : compiledFiles.slice();
  }

  function publicCopyRisks(project, files) {
    return files.filter(function (file) {
      if (!/\.(html|css|js)$/i.test(file.path)) return false;
      var text = file.content;
      return /(?:api[_-]?key|password|secret|access[_-]?token)\s*[:=]\s*["']?[^\s"'<]{8,}|Bearer\s+[a-z0-9._-]{12,}/i.test(text);
    }).map(function (file) { return file.path; });
  }

  return { publicCopyRisks: publicCopyRisks, publicContentReview: publicContentReview, approvePublicContent: approvePublicContent, publicCompilerProject: publicCompilerProject, publicExportFiles: publicExportFiles, privateExportFiles: privateExportFiles, directions: DIRECTIONS, blockTypes: BLOCKS, createFromKit: createFromKit, insertBlock: insertBlock, removeBlock: removeBlock, duplicateBlock: duplicateBlock, moveBlock: moveBlock, updateBlock: updateBlock, applyDirection: applyDirection, restoreDirection: restoreDirection, render: render, exportFiles: exportFiles, designMarkdown: designMarkdown, compilerProject: compilerProject, registry: registry };
});
