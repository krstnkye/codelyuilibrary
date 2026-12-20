/* Codely Project Blueprint — turns a project idea into a structured, honest development plan
   and a provider-neutral agent continuation package.

   Planning data never becomes site content: the blueprint is returned as documents and JSON only.
   Every feature carries a delivery status so the plan separates what Codely implements today
   from what still needs a developer, a coding agent or an external service. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyProjectBlueprint = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var VERSION = 1;

  /* Delivery status vocabulary. Keep wording literal: it is shown to users and agents. */
  var STATUS = {
    creator: 'Codely Creator builds and exports this today',
    library: 'Available as Codely library components to copy or export individually',
    agent: 'Needs implementation by a developer or coding agent',
    integration: 'Needs an external service or backend that the user connects'
  };

  /* Creator section kinds that the current Creator renderer supports (content/creative-kits.js). */
  var CREATOR_KINDS = ['navigation', 'hero', 'feature-rail', 'features', 'product-showcase', 'pricing', 'cta', 'footer', 'timeline', 'faq', 'contact',
    'project-index', 'manifesto', 'gallery', 'project-detail', 'services', 'benefits', 'lead-form', 'progress', 'confirmation'];

  /* Section kind -> component registry categories used for recommendations. */
  var SECTION_CATEGORIES = {
    navigation: ['navigation'], hero: ['heroes', 'backgrounds'], features: ['features', 'bento'], 'feature-rail': ['features', 'bento'],
    'product-showcase': ['features', 'media'], pricing: ['pricing', 'compare'], testimonials: ['testimonials'], faq: ['faq'], cta: ['buttons', 'features'],
    footer: ['footers'], contact: ['forms'], 'lead-form': ['forms'], services: ['features', 'cards'], benefits: ['features'], timeline: ['timeline'],
    gallery: ['images', 'media'], 'project-index': ['cards', 'layouts'], 'project-detail': ['images', 'text'], manifesto: ['text'], progress: ['progress'],
    confirmation: ['alerts', 'empty'], 'product-grid': ['ecommerce', 'cards'], 'product-detail': ['ecommerce', 'images'], cart: ['ecommerce', 'empty'],
    checkout: ['ecommerce', 'forms'], dashboard: ['dashboards', 'stats', 'charts'], 'data-table': ['tables', 'pagination', 'search'], auth: ['auth'],
    onboarding: ['onboarding'], settings: ['forms', 'toggles', 'tabs'], 'empty-state': ['empty'], 'error-state': ['errors'], blog: ['blog'], team: ['team'],
    stats: ['stats'], calendar: ['calendar'], search: ['search'], pagination: ['pagination'], 'course-grid': ['cards', 'progress'], lesson: ['video', 'progress', 'tabs'],
    consent: ['consent'], video: ['video'], compare: ['compare'], map: ['maps'], immersive: ['backgrounds', 'scroll', 'entrance', 'cursor'],
    story: ['scroll', 'text', 'entrance'], 'case-study': ['cards', 'images', 'text']
  };

  function pg(slug, name, purpose, sections) { return { slug: slug, name: name, purpose: purpose, sections: sections }; }
  function ft(name, status, note) { return { name: name, status: status, note: note || '' }; }

  /* Twelve professional scenarios. kit = closest Codely Creator kit; fit = how much of the scenario it covers. */
  var SCENARIOS = {
    corporate: { name: 'Corporate website', kit: 'signal-saas', fit: 'partial',
      pages: [pg('/', 'Home', 'State what the company does and route visitors', ['navigation', 'hero', 'features', 'stats', 'testimonials', 'cta', 'footer']), pg('/about/', 'About', 'Build trust: history, leadership, values', ['navigation', 'story', 'team', 'timeline', 'footer']), pg('/services/', 'Services', 'Explain offerings', ['navigation', 'services', 'faq', 'cta', 'footer']), pg('/news/', 'News', 'Publish announcements', ['navigation', 'blog', 'pagination', 'footer']), pg('/contact/', 'Contact', 'Collect inquiries', ['navigation', 'contact', 'map', 'footer'])],
      features: [ft('Marketing pages and navigation', 'creator'), ft('Team, timeline and stats sections', 'library'), ft('News or blog publishing', 'agent', 'Static pages only; a CMS is a separate decision.'), ft('Contact form delivery', 'integration'), ft('Cookie consent', 'library', 'Legal wording must be reviewed by the client.')],
      data: ['Company facts, leadership bios and approved photography', 'News articles (static files or CMS)'], integrations: ['Form endpoint or email service', 'Analytics (only with consent)', 'Optional CMS'],
      journeys: ['Prospect lands on Home, reads Services, submits Contact', 'Job seeker or journalist reaches About and News from navigation'] },
    ecommerce: { name: 'E-commerce storefront', kit: null, fit: 'none',
      pages: [pg('/', 'Home', 'Show featured products and offers', ['navigation', 'hero', 'product-grid', 'testimonials', 'footer']), pg('/shop/', 'Catalog', 'Browse and filter products', ['navigation', 'search', 'product-grid', 'pagination', 'empty-state', 'footer']), pg('/product/', 'Product detail', 'Decide and add to cart', ['navigation', 'product-detail', 'compare', 'faq', 'footer']), pg('/cart/', 'Cart', 'Review the order', ['navigation', 'cart', 'empty-state', 'footer']), pg('/checkout/', 'Checkout', 'Pay securely', ['checkout', 'error-state'])],
      features: [ft('Product cards, cart and empty-cart UI', 'library'), ft('Product catalog data and filtering', 'agent'), ft('Cart state and persistence', 'agent'), ft('Payments and order processing', 'integration', 'Use a hosted commerce or payment provider; never handle card data in custom code.'), ft('Inventory, tax and shipping rules', 'integration')],
      data: ['Product catalog (id, title, price, variants, images, stock)', 'Orders are owned by the commerce provider'], integrations: ['Commerce platform or payment provider', 'Transactional email', 'Analytics (with consent)'],
      journeys: ['Shopper browses catalog, filters, opens product, adds to cart, checks out', 'Returning shopper finds an empty cart state with a route back to the catalog'] },
    'saas-app': { name: 'SaaS application and dashboard', kit: 'signal-saas', fit: 'marketing-only',
      pages: [pg('/', 'Marketing home', 'Explain value and convert to sign-up', ['navigation', 'hero', 'feature-rail', 'pricing', 'faq', 'cta', 'footer']), pg('/app/', 'Dashboard', 'Show account state at a glance', ['navigation', 'dashboard', 'data-table', 'empty-state', 'error-state']), pg('/app/onboarding/', 'Onboarding', 'Reach first value quickly', ['onboarding', 'progress']), pg('/app/settings/', 'Settings', 'Manage account and preferences', ['settings']), pg('/sign-in/', 'Sign in', 'Authenticate', ['auth', 'error-state'])],
      features: [ft('Marketing pages', 'creator'), ft('Dashboard, tables, stats and charts UI', 'library'), ft('Authentication and sessions', 'integration'), ft('Application data, API and permissions', 'agent'), ft('Loading, empty and error states', 'library')],
      data: ['Account, workspace and domain records defined by the product', 'Usage metrics for the dashboard'], integrations: ['Auth provider', 'Database/API', 'Email', 'Error monitoring'],
      journeys: ['Visitor reads marketing page, signs up, completes onboarding, lands on dashboard', 'Member returns, signs in, reviews dashboard, changes a setting'] },
    portfolio: { name: 'Professional portfolio', kit: 'canvas-portfolio', fit: 'strong',
      pages: [pg('/', 'Work', 'Show selected work first', ['navigation', 'hero', 'project-index', 'services', 'footer']), pg('/about/', 'About', 'Explain approach and background', ['navigation', 'manifesto', 'timeline', 'footer']), pg('/contact/', 'Contact', 'Start a conversation', ['navigation', 'contact', 'footer'])],
      features: [ft('Work index, about and contact pages', 'creator'), ft('Case study detail pages', 'agent', 'Creator has no case-study template; build from library cards, images and text.'), ft('Contact form delivery', 'integration')],
      data: ['Project titles, roles, images with alt text, outcomes the owner can verify'], integrations: ['Form endpoint or email link'],
      journeys: ['Hiring manager scans work index, opens a case study, contacts the owner'] },
    agency: { name: 'Creative agency website', kit: 'canvas-portfolio', fit: 'partial',
      pages: [pg('/', 'Home', 'Signal creative quality immediately', ['navigation', 'hero', 'immersive', 'project-index', 'testimonials', 'footer']), pg('/work/', 'Work', 'Case studies', ['navigation', 'gallery', 'case-study', 'footer']), pg('/services/', 'Capabilities', 'What the agency does', ['navigation', 'services', 'faq', 'footer']), pg('/studio/', 'Studio', 'People and culture', ['navigation', 'team', 'story', 'footer']), pg('/contact/', 'New business', 'Qualify leads', ['navigation', 'lead-form', 'footer'])],
      features: [ft('Home, work index and contact', 'creator'), ft('Immersive hero effects', 'library', 'Use with reduced-motion fallbacks.'), ft('Case-study pages', 'agent'), ft('Lead qualification form delivery', 'integration')],
      data: ['Case studies with client approval to publish', 'Team bios and photography'], integrations: ['Form endpoint/CRM', 'Video hosting if reels are used'],
      journeys: ['Prospective client watches the hero, opens two case studies, submits a brief'] },
    education: { name: 'Educational platform', kit: null, fit: 'none',
      pages: [pg('/', 'Home', 'Explain what learners achieve', ['navigation', 'hero', 'features', 'testimonials', 'faq', 'footer']), pg('/courses/', 'Courses', 'Find a course', ['navigation', 'search', 'course-grid', 'empty-state', 'footer']), pg('/course/', 'Course', 'Syllabus and enrollment', ['navigation', 'timeline', 'faq', 'cta', 'footer']), pg('/learn/', 'Lesson', 'Study and track progress', ['lesson', 'progress', 'error-state']), pg('/sign-in/', 'Sign in', 'Access enrolled courses', ['auth'])],
      features: [ft('Course cards, progress, tabs and video UI', 'library'), ft('Course catalog and lesson content model', 'agent'), ft('Enrollment, accounts and progress tracking', 'integration'), ft('Video hosting with captions', 'integration', 'Captions are required for accessibility.')],
      data: ['Courses, modules, lessons, learner progress'], integrations: ['Auth', 'Video host', 'Database or LMS', 'Payments only if the client sells courses'],
      journeys: ['Learner finds a course, enrolls, completes a lesson, resumes later'] },
    'service-business': { name: 'Service-business website', kit: 'atelier-architecture', fit: 'partial',
      pages: [pg('/', 'Home', 'Show the service and service area', ['navigation', 'hero', 'services', 'testimonials', 'cta', 'footer']), pg('/services/', 'Services', 'Detail each service', ['navigation', 'services', 'faq', 'footer']), pg('/book/', 'Book', 'Request an appointment', ['navigation', 'calendar', 'lead-form', 'footer']), pg('/contact/', 'Contact', 'Location and hours', ['navigation', 'contact', 'map', 'footer'])],
      features: [ft('Home, services and contact pages', 'creator'), ft('Booking calendar UI', 'library'), ft('Real booking and availability', 'integration'), ft('Map embed', 'integration', 'Third-party maps need consent and an API key kept out of the export.')],
      data: ['Services, prices only if the client supplies them, hours, service area'], integrations: ['Booking service', 'Form endpoint', 'Maps'],
      journeys: ['Local customer finds services, checks hours, requests a booking'] },
    'lead-funnel': { name: 'Lead generation funnel', kit: 'field-notes-lead', fit: 'strong',
      pages: [pg('/', 'Landing', 'One promise, one action', ['hero', 'benefits', 'lead-form', 'footer']), pg('/project-fit/', 'Qualification', 'Collect the essentials', ['progress', 'hero', 'lead-form']), pg('/confirmation/', 'Confirmation', 'Confirm and set expectations', ['progress', 'confirmation', 'footer'])],
      features: [ft('Three-step funnel pages and progress', 'creator'), ft('Form submission and CRM delivery', 'integration', 'Codely exports never fake a successful submission.'), ft('Consent for marketing email', 'library')],
      data: ['Lead fields agreed with the client; retention period'], integrations: ['Form endpoint or CRM', 'Email automation'],
      journeys: ['Visitor reads the promise, completes qualification, sees confirmation'] },
    'product-landing': { name: 'Product landing page', kit: 'launch-sequence', fit: 'strong',
      pages: [pg('/', 'Launch', 'Explain the product mechanism', ['hero', 'product-showcase', 'cta']), pg('/release/', 'Release', 'Details and waitlist', ['progress', 'pricing', 'lead-form']), pg('/review/', 'Review', 'Confirmation', ['confirmation', 'footer'])],
      features: [ft('Launch, release and review pages', 'creator'), ft('Waitlist delivery', 'integration'), ft('Product demo video', 'library')],
      data: ['Verified product claims only; no invented metrics'], integrations: ['Waitlist/form endpoint', 'Analytics (with consent)'],
      journeys: ['Visitor understands the product, joins waitlist, sees confirmation'] },
    'startup-mvp': { name: 'Startup MVP', kit: 'signal-saas', fit: 'marketing-only',
      pages: [pg('/', 'Landing', 'Validate the problem and capture interest', ['navigation', 'hero', 'features', 'faq', 'lead-form', 'footer']), pg('/app/', 'Core workflow', 'Do the one job the MVP promises', ['navigation', 'dashboard', 'empty-state', 'error-state']), pg('/sign-in/', 'Sign in', 'Access', ['auth'])],
      features: [ft('Landing page', 'creator'), ft('App shell and states UI', 'library'), ft('Core workflow logic', 'agent'), ft('Accounts and data storage', 'integration')],
      data: ['The single domain record the MVP manages'], integrations: ['Auth', 'Database/API', 'Feedback channel'],
      journeys: ['Early adopter signs up from landing, completes the core workflow once, gives feedback'] },
    'brand-experience': { name: 'Interactive brand experience', kit: null, fit: 'none',
      pages: [pg('/', 'Experience', 'Tell the brand story through interaction', ['immersive', 'story', 'video', 'cta']), pg('/collection/', 'Collection', 'Show products in context', ['gallery', 'product-detail', 'cta'])],
      features: [ft('Scroll, entrance, cursor and background effects', 'library', 'Each needs a reduced-motion fallback.'), ft('Story sequencing and asset pipeline', 'agent'), ft('3D/WebGL scenes', 'agent', 'Progressive enhancement with a static fallback image.')],
      data: ['Approved brand assets, copy and motion guidelines'], integrations: ['Video/asset CDN'],
      journeys: ['Visitor scrolls the story, interacts with one scene, follows the call to action'] },
    'codely-2050': { name: 'Immersive Codely 2050 website', kit: null, fit: 'none',
      pages: [pg('/', 'Experience', 'Immersive entry with a static fallback', ['immersive', 'story', 'cta']), pg('/explore/', 'Explore', 'Navigable spatial content', ['immersive', 'gallery', 'footer'])],
      features: [ft('Codely 2050 experience blueprints and prompts', 'library', 'Most 2050 entries are prompt blueprints, not exportable sites.'), ft('WebGL/canvas scenes', 'agent', 'Lazy-load, pause off-screen, honour reduced motion.'), ft('Static and low-power fallback', 'agent')],
      data: ['Scene assets, copy, performance budget'], integrations: ['Asset hosting'],
      journeys: ['Visitor on a capable device explores the scene; a reduced-motion visitor gets the full content as a static page'] }
  };

  var FRAMEWORKS = {
    'static-html': { name: 'Static HTML/CSS/JS', supported: 'project', note: 'Codely Creator compiles multi-page static sites today.' },
    react: { name: 'React', supported: 'component', note: 'Library components export to React; whole projects need an agent port.' },
    next: { name: 'Next.js', supported: 'component', note: 'Library components export to Next.js; whole projects need an agent port.' },
    vue: { name: 'Vue', supported: 'none', note: 'No Vue export. An agent ports the HTML/CSS/JS output.' },
    astro: { name: 'Astro', supported: 'none', note: 'No Astro export. Static HTML pages move into Astro pages directly.' },
    wordpress: { name: 'WordPress', supported: 'none', note: 'No theme export. Use the HTML as a design reference for a theme or block build.' }
  };

  var SECRET_PATTERNS = [
    { code: 'private-key', re: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
    { code: 'assignment', re: /\b(?:api[_-]?key|secret|password|passwd|access[_-]?token|client[_-]?secret|auth[_-]?token)\s*[:=]\s*["']?[^\s"']{6,}/i },
    { code: 'openai-style-key', re: /\bsk-[A-Za-z0-9_-]{16,}\b/ },
    { code: 'github-token', re: /\bgh[pousr]_[A-Za-z0-9]{20,}\b/ },
    { code: 'aws-key', re: /\bAKIA[0-9A-Z]{16}\b/ },
    { code: 'bearer', re: /\bBearer\s+[A-Za-z0-9._-]{20,}/ },
    { code: 'connection-string', re: /\b(?:postgres|postgresql|mysql|mongodb(?:\+srv)?):\/\/[^\s:]+:[^\s@]+@/i },
  ];
  function luhn(d) { var sum = 0, alt = false; for (var i = d.length - 1; i >= 0; i--) { var n = +d[i]; if (alt) { n *= 2; if (n > 9) n -= 9; } sum += n; alt = !alt; } return sum % 10 === 0; }
  function hasCard(s) { var m = s.match(/\b\d(?:[ -]?\d){12,18}\b/g) || []; return m.some(function (x) { var d = x.replace(/\D/g, ''); return !/^(\d)\1+$/.test(d) && luhn(d); }); }

  function BlueprintError(message, field) { var e = new Error(message); e.name = 'BlueprintError'; e.field = field || null; return e; }
  function str(v, max, field) { var s = String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim(); if (s.length > max) throw BlueprintError(field + ' must be ' + max + ' characters or fewer.', field); return s; }
  function arr(v, maxItems, maxLen, field) { if (v == null || v === '') return []; if (typeof v === 'string') v = v.split(/\n|;/); if (!Array.isArray(v)) throw BlueprintError(field + ' must be a list.', field); if (v.length > maxItems) throw BlueprintError(field + ' can hold at most ' + maxItems + ' items.', field); return v.map(function (x, i) { return str(x, maxLen, field + '[' + i + ']'); }).filter(Boolean); }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }

  function scanSecrets(text) {
    var hits = [], s = String(text || '');
    SECRET_PATTERNS.forEach(function (p) { if (p.re.test(s)) hits.push(p.code); });
    if (hasCard(s)) hits.push('card-number');
    return hits;
  }

  function normalizeBrief(input) {
    input = input || {};
    var scenario = str(input.scenario, 40, 'scenario');
    if (!SCENARIOS[scenario]) throw BlueprintError('Unknown scenario. Use one of: ' + Object.keys(SCENARIOS).join(', ') + '.', 'scenario');
    var framework = str(input.framework || 'static-html', 30, 'framework');
    if (!FRAMEWORKS[framework]) throw BlueprintError('Unknown framework. Use one of: ' + Object.keys(FRAMEWORKS).join(', ') + '.', 'framework');
    var brand = input.brand || {};
    var brief = {
      name: str(input.name, 120, 'name') || 'Untitled project', scenario: scenario, framework: framework,
      idea: str(input.idea, 2000, 'idea'), audience: arr(input.audience, 12, 300, 'audience'), goals: arr(input.goals, 12, 300, 'goals'),
      mustHave: arr(input.mustHave, 30, 300, 'mustHave'), constraints: arr(input.constraints, 20, 300, 'constraints'),
      brand: { name: str(brand.name || input.name, 120, 'brand.name'), personality: arr(brand.personality, 10, 60, 'brand.personality'),
        colors: {}, fonts: { heading: str((brand.fonts || {}).heading, 60, 'brand.fonts.heading'), body: str((brand.fonts || {}).body, 60, 'brand.fonts.body') } }
    };
    Object.keys(brand.colors || {}).slice(0, 12).forEach(function (k) { var v = str(brand.colors[k], 40, 'brand.colors.' + k); if (!/^#[0-9a-f]{3,8}$/i.test(v)) throw BlueprintError('Brand colours must be hex values.', 'brand.colors.' + k); brief.brand.colors[str(k, 40, 'brand.colors')] = v; });
    var hits = scanSecrets(JSON.stringify(brief));
    if (hits.length) throw BlueprintError('The brief looks like it contains a credential or payment number (' + hits.join(', ') + '). Remove it; blueprints never carry secrets.', 'brief');
    return brief;
  }

  function words(list) { var out = {}; list.join(' ').toLowerCase().split(/[^a-z0-9]+/).forEach(function (w) { if (w.length > 3) out[w] = true; }); return out; }

  /* components: registry entries ({id,name,category,tags}); maturity: optional {id: {level, score}}. */
  function recommend(sections, components, keywords, maturity) {
    var byCat = {}; (components || []).forEach(function (c) { (byCat[c.category] = byCat[c.category] || []).push(c); });
    var out = [], used = {};
    sections.forEach(function (kind) {
      var cats = SECTION_CATEGORIES[kind] || [], pool = [];
      cats.forEach(function (cat) { (byCat[cat] || []).forEach(function (c) { if (!used[c.id]) pool.push(c); }); });
      pool.sort(function (a, b) {
        function rank(c) { var m = maturity && maturity[c.id] || {}, hay = (c.name + ' ' + (c.tags || []).join(' ') + ' ' + (c.description || '')).toLowerCase(), hit = 0; Object.keys(keywords).forEach(function (w) { if (hay.indexOf(w) >= 0) hit++; }); return hit * 10 + (m.level || 0) * 5 + (m.score || 0) / 20; }
        return rank(b) - rank(a) || (a.id < b.id ? -1 : 1);
      });
      var picks = pool.slice(0, 2).map(function (c) { used[c.id] = true; var m = maturity && maturity[c.id]; return { id: c.id, name: c.name, category: c.category, maturity: m ? 'M' + m.level : 'unscored' }; });
      out.push({ section: kind, creatorSection: CREATOR_KINDS.indexOf(kind) >= 0, categories: cats, components: picks });
    });
    return out;
  }

  function create(input, options) {
    options = options || {};
    var brief = normalizeBrief(input), sc = SCENARIOS[brief.scenario], fw = FRAMEWORKS[brief.framework];
    var keywords = words([brief.idea].concat(brief.goals, brief.mustHave, brief.brand.personality));
    var sitemap = sc.pages.map(function (p) { return { slug: p.slug, name: p.name, purpose: p.purpose, sections: p.sections.slice(), components: recommend(p.sections, options.components, keywords, options.maturity) }; });
    var features = sc.features.map(function (f) { return { name: f.name, status: f.status, statusText: STATUS[f.status], note: f.note }; });
    brief.mustHave.forEach(function (m) { if (!features.some(function (f) { return f.name.toLowerCase() === m.toLowerCase(); })) features.push({ name: m, status: 'agent', statusText: STATUS.agent, note: 'Requested in the brief; not matched to an existing Codely capability.' }); });
    var componentIds = []; sitemap.forEach(function (p) { p.components.forEach(function (s) { s.components.forEach(function (c) { if (componentIds.indexOf(c.id) < 0) componentIds.push(c.id); }); }); });
    var creatorCoverage = sitemap.reduce(function (n, p) { return n + p.sections.filter(function (s) { return CREATOR_KINDS.indexOf(s) >= 0; }).length; }, 0);
    var totalSections = sitemap.reduce(function (n, p) { return n + p.sections.length; }, 0);
    var bp = {
      format: 'codely-project-blueprint', version: VERSION, kind: 'planning-document',
      notice: 'Planning document. Nothing here is implemented until the checklist item is built and its acceptance criteria pass. Do not publish this text on the website.',
      project: { name: brief.name, scenario: brief.scenario, scenarioName: sc.name, idea: brief.idea },
      objectives: brief.goals.length ? brief.goals : ['Define measurable objectives with the client before build.'],
      audience: brief.audience.length ? brief.audience : ['Define primary audience before build.'],
      sitemap: sitemap,
      hierarchy: sitemap.map(function (p) { return { slug: p.slug, depth: p.slug === '/' ? 0 : p.slug.replace(/^\/|\/$/g, '').split('/').length, name: p.name }; }),
      features: features,
      journeys: sc.journeys.slice(),
      designDirection: { brand: copy(brief.brand), creatorKit: sc.kit, kitFit: sc.fit, guidance: designGuidance(brief) },
      responsive: ['Design mobile first at 360px; verify 390, 768, 1024 and 1440px.', 'No horizontal scrolling at 320px.', 'Touch targets at least 44 by 44px.', 'Navigation collapses to an accessible disclosure menu below 768px.'],
      dataRequirements: sc.data.slice(),
      integrations: sc.integrations.map(function (name) { return { name: name, status: 'integration', note: 'Configure in the deployment environment. Never commit keys to the repository or the export.' }; }),
      accessibility: ['WCAG 2.2 AA target: one h1 per page, landmarks, labelled form fields, visible focus.', 'Colour contrast 4.5:1 for body text, 3:1 for large text and UI.', 'Every animation honours prefers-reduced-motion.', 'Images carry meaningful alt text or are marked decorative.', 'Automated checks do not replace a manual keyboard and screen reader pass.'],
      framework: { id: brief.framework, name: fw.name, codelySupport: fw.supported, note: fw.note },
      codelyCoverage: { creatorKit: sc.kit, kitFit: sc.fit, creatorSections: creatorCoverage, totalSections: totalSections, recommendedComponents: componentIds.length,
        summary: sc.kit ? 'Codely Creator can produce ' + creatorCoverage + ' of ' + totalSections + ' planned sections with the ' + sc.kit + ' kit; the rest come from library components or new code.' : 'No Creator kit covers this scenario; build from library components and new code.' },
      constraints: brief.constraints.slice(),
      implementation: sequence(sc, brief, features),
      testing: ['npm-free static check: every page has lang, viewport, title and one h1.', 'Keyboard-only pass through every journey.', 'Viewport sweep 320-1440px with no horizontal overflow.', 'Forms: client validation messages, and no simulated success without a configured endpoint.', 'Reduced-motion pass with the OS setting enabled.', 'Lighthouse or equivalent run recorded with date and device; treat as indicative.'],
      export: { codely: sc.kit ? 'Create the project from the ' + sc.kit + ' kit, customise in Creator, then Export to get a static site ZIP (pages, assets, design tokens, DESIGN.md, DEPENDENCIES.md, blueprint.json).' : 'Collect recommended components from the library (each exports HTML, React, Next.js and other formats) and assemble them in your codebase.', continuation: 'Hand AGENTS.md, BLUEPRINT.md and IMPLEMENTATION_CHECKLIST.md to any coding agent. They are provider-neutral.' }
    };
    return bp;
  }

  function designGuidance(brief) {
    var out = [], p = brief.brand.personality.join(' ').toLowerCase();
    if (Object.keys(brief.brand.colors).length) out.push('Map brand colours to tokens (--color-background, --color-surface, --color-text, --color-accent) and check contrast before use.');
    else out.push('No brand colours supplied: pick a Creator direction, then confirm with the client.');
    if (/calm|minimal|quiet|premium|luxury/.test(p)) out.push('Restrained motion, generous spacing, one accent colour.');
    if (/bold|playful|energetic|experimental/.test(p)) out.push('Expressive type scale and motion, with reduced-motion fallbacks.');
    out.push('Use at most two type families plus a monospace for code.');
    return out;
  }

  function sequence(sc, brief, features) {
    var steps = [
      { id: 'S1', title: 'Confirm brief, objectives and content inventory', accept: ['Client approved objectives and sitemap in writing.', 'Content and assets owner named for each page.'] },
      { id: 'S2', title: 'Set up project and design tokens', accept: ['Tokens file defines colours, type, spacing, radius, motion.', 'Repository has README with run instructions; no secrets committed.'] }
    ];
    if (sc.kit) steps.push({ id: 'S3', title: 'Generate base pages with Codely Creator (' + sc.kit + ') and export', accept: ['Exported ZIP opens over HTTP with no console errors.', 'Planning text (objectives, internal notes) does not appear in page copy unless deliberately written as copy.'] });
    else steps.push({ id: 'S3', title: 'Build page shells from library components', accept: ['Each page in the sitemap exists with landmarks and one h1.'] });
    steps.push({ id: 'S4', title: 'Fill remaining sections from recommended library components', accept: ['Every section in the sitemap is present.', 'Components restyled through tokens, not hard-coded colours.'] });
    features.filter(function (f) { return f.status === 'agent'; }).forEach(function (f, i) { steps.push({ id: 'S5.' + (i + 1), title: 'Implement: ' + f.name, accept: ['Feature works for the journeys that need it.', 'Loading, empty and error states are handled.'] }); });
    features.filter(function (f) { return f.status === 'integration'; }).forEach(function (f, i) { steps.push({ id: 'S6.' + (i + 1), title: 'Connect: ' + f.name, accept: ['Credentials live in environment configuration only.', 'Failure path shows a helpful error and never claims success.'] }); });
    steps.push({ id: 'S7', title: 'Accessibility, responsive and performance pass', accept: ['Testing list in BLUEPRINT.md completed and recorded.'] });
    steps.push({ id: 'S8', title: 'Handover', accept: ['README, AGENTS.md and checklist updated with what is done and what is not.'] });
    return steps;
  }

  function list(items) { return items.map(function (x) { return '- ' + x; }).join('\n'); }

  function toMarkdown(bp) {
    var o = ['# ' + bp.project.name + ' — project blueprint', '', '> ' + bp.notice, '', '**Scenario:** ' + bp.project.scenarioName + '  ', '**Framework:** ' + bp.framework.name + ' (' + bp.framework.note + ')  ', '**Codely coverage:** ' + bp.codelyCoverage.summary, ''];
    if (bp.project.idea) o.push('## Idea', '', bp.project.idea, '');
    o.push('## Objectives', '', list(bp.objectives), '', '## Target audience', '', list(bp.audience), '', '## Sitemap and page hierarchy', '');
    bp.sitemap.forEach(function (p) { o.push('### ' + p.name + ' `' + p.slug + '`', '', p.purpose, '', '| Section | Built by Creator | Recommended components |', '| --- | --- | --- |'); p.components.forEach(function (s) { o.push('| ' + s.section + ' | ' + (s.creatorSection ? 'yes' : 'no') + ' | ' + (s.components.length ? s.components.map(function (c) { return '`' + c.id + '` (' + c.maturity + ')'; }).join(', ') : 'none found in ' + (s.categories.join(', ') || 'library')) + ' |'); }); o.push(''); });
    o.push('## Features and delivery status', '', '| Feature | Status | Note |', '| --- | --- | --- |'); bp.features.forEach(function (f) { o.push('| ' + f.name + ' | ' + f.statusText + ' | ' + (f.note || '') + ' |'); });
    o.push('', '## User journeys', '', list(bp.journeys), '', '## Design direction', '', list(bp.designDirection.guidance), '', '## Responsive behaviour', '', list(bp.responsive), '', '## Data requirements', '', list(bp.dataRequirements), '', '## Integrations', '', list(bp.integrations.map(function (i) { return i.name + ' — ' + i.note; })), '', '## Accessibility', '', list(bp.accessibility));
    if (bp.constraints.length) o.push('', '## Constraints', '', list(bp.constraints));
    o.push('', '## Implementation sequence', ''); bp.implementation.forEach(function (s) { o.push('1. **' + s.id + ' ' + s.title + '**'); });
    o.push('', '## Testing', '', list(bp.testing), '', '## Export and continuation', '', '- ' + bp.export.codely, '- ' + bp.export.continuation, '');
    return o.join('\n');
  }

  function checklist(bp) {
    var o = ['# Implementation checklist — ' + bp.project.name, '', 'Tick an item only when every acceptance criterion under it passes. Record evidence (command output, screenshot path, date) next to the tick.', ''];
    bp.implementation.forEach(function (s) { o.push('- [ ] **' + s.id + '** ' + s.title); s.accept.forEach(function (a) { o.push('  - [ ] ' + a); }); });
    return o.join('\n') + '\n';
  }

  function agentsFile(bp) {
    return ['# Agent continuation instructions', '', 'These instructions work with any coding agent or developer. They do not depend on one AI provider.', '',
      '## Read first', '', '1. `BLUEPRINT.md` — what is being built and why.', '2. `IMPLEMENTATION_CHECKLIST.md` — the ordered work and its acceptance criteria.', '3. `RECOVERY.md` — how to check current state before changing anything.', '',
      '## Ground rules', '', '- The blueprint is planning data. Never paste objectives, notes or this file into page copy.', '- Work one checklist item at a time. Commit after each item with a message naming its id.',
      '- Never add credentials, tokens or `.env` files to the repository. Use environment configuration and document the variable *names* only.',
      '- Forms must not show success unless a real endpoint accepted the submission.', '- Keep every animation behind `prefers-reduced-motion` checks.', '- Do not invent metrics, testimonials, prices or client names. Use clearly marked placeholders.',
      '- Do not claim accessibility or performance compliance from automated tools alone.', '',
      '## Target stack', '', '- ' + bp.framework.name + ': ' + bp.framework.note, '',
      '## Safe modification', '', '- Change tokens before changing component CSS.', '- When replacing a section, keep its landmark and heading level.', '- Run the testing list in BLUEPRINT.md before marking work done.', ''].join('\n');
  }

  function recoveryFile(bp) {
    return ['# Recovery and current state', '', 'Generated: planning stage. Update this file at every handover.', '',
      '## State at generation', '', '- Implemented: nothing beyond what the Codely export in `site/` contains (if present).', '- Next item: first unticked entry in `IMPLEMENTATION_CHECKLIST.md`.', '',
      '## Before you continue', '', '1. Confirm you have the latest repository revision and note its commit hash here.', '2. Run the site locally over HTTP (for a static site: `npx serve site` or `python3 -m http.server`).', '3. Re-run the testing list and record which items pass today.', '',
      '## Package contents', '', '- `blueprint.json` — machine-readable plan (format `codely-project-blueprint` v' + bp.version + ').', '- `BLUEPRINT.md`, `IMPLEMENTATION_CHECKLIST.md`, `AGENTS.md`, `RECOVERY.md`.', '- `site/` — only when a Codely Creator project was built: the Codely Agent Pack (source, `agent-pack.json`, its own README/AGENTS/PRD and quality findings).', ''].join('\n');
  }

  /* Build the continuation package. extraFiles (e.g. a compiled site) are added under site/. */
  function agentPackage(bp, extraFiles) {
    var files = [
      { path: 'README.md', content: '# ' + bp.project.name + ' — Codely continuation package\n\n' + bp.notice + '\n\nStart with `AGENTS.md`.\n' },
      { path: 'BLUEPRINT.md', content: toMarkdown(bp) }, { path: 'blueprint.json', content: JSON.stringify(bp, null, 2) + '\n' },
      { path: 'IMPLEMENTATION_CHECKLIST.md', content: checklist(bp) }, { path: 'AGENTS.md', content: agentsFile(bp) }, { path: 'RECOVERY.md', content: recoveryFile(bp) }
    ];
    (extraFiles || []).forEach(function (f) { files.push({ path: 'site/' + String(f.path).replace(/^\/+/, ''), content: f.content }); });
    var problems = [];
    files.forEach(function (f) { var h = scanSecrets(f.content); if (h.length) problems.push(f.path + ': ' + h.join(', ')); if (/(^|\/)\.env|\.pem$|id_rsa/.test(f.path)) problems.push(f.path + ': forbidden file'); });
    if (problems.length) throw BlueprintError('Package refused: possible secrets found (' + problems.join('; ') + ').', 'package');
    return files;
  }

  /* Answers for Codely Creator: audience-facing copy only, never the internal plan. */
  function creatorAnswers(bp, publicSummary) {
    return { name: bp.project.name, businessName: bp.designDirection.brand.name || bp.project.name, objective: str(publicSummary || '', 300, 'publicSummary') || 'Replace this line with audience-facing copy.' };
  }

  /* Adapter from the Client Workspace contract (core/client-workspace.js normalizeBrief/normalizeBrand). */
  function fromClientBrief(clientBrief, brandProfile, scenario, framework) {
    var b = clientBrief || {}, brand = brandProfile || {}, t = brand.typography || {};
    return { name: b.name, scenario: scenario, framework: framework || 'static-html', idea: b.creativeDirection || '',
      goals: b.businessObjectives || [], audience: b.targetAudiences || [], mustHave: (b.functionalRequirements || []).concat(b.requiredPages ? b.requiredPages.map(function (p) { return 'Page: ' + p; }) : []),
      constraints: (b.technicalPreferences || []).concat(b.acceptanceCriteria ? b.acceptanceCriteria.map(function (a) { return 'Client acceptance: ' + a; }) : []),
      brand: { name: brand.name || b.name, personality: brand.personality || [], colors: brand.colors || {}, fonts: { heading: t.heading || '', body: t.body || '' } } };
  }

  /* Readiness of every scenario: computed from this module's data, so it changes when capabilities change. */
  function readinessMatrix() {
    return Object.keys(SCENARIOS).map(function (id) {
      var sc = SCENARIOS[id], counts = { creator: 0, library: 0, agent: 0, integration: 0 };
      sc.features.forEach(function (f) { counts[f.status]++; });
      return { id: id, name: sc.name, idea: 'yes (blueprint)', customise: sc.kit ? (sc.fit === 'strong' ? 'yes (Creator)' : 'partial (Creator ' + sc.fit + ')') : 'components only', usable: counts.agent + counts.integration === 0 ? 'yes' : 'needs ' + (counts.agent ? counts.agent + ' build' : '') + (counts.agent && counts.integration ? ' + ' : '') + (counts.integration ? counts.integration + ' integration' : ''), export: sc.kit ? 'static site ZIP' : 'per-component', kit: sc.kit, fit: sc.fit, features: counts };
    });
  }

  return { VERSION: VERSION, STATUS: STATUS, SCENARIOS: SCENARIOS, FRAMEWORKS: FRAMEWORKS, SECTION_CATEGORIES: SECTION_CATEGORIES, normalizeBrief: normalizeBrief, create: create, toMarkdown: toMarkdown, checklist: checklist, agentPackage: agentPackage, creatorAnswers: creatorAnswers, fromClientBrief: fromClientBrief, scanSecrets: scanSecrets, readinessMatrix: readinessMatrix };
});
