/* Codely — component registry
   Turns the raw R({...}) recipes into normalized, searchable component records.
   Works in the browser (window.CodelyRegistry) and in Node (require) for tests. */
(function (root, factory) {
  var search = typeof module === 'object' && module.exports ? require('./search-intelligence.js') : root.CodelySearch;
  var m = factory(search);
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyRegistry = m;
})(typeof self !== 'undefined' ? self : this, function (Search) {
  'use strict';

  var AUTHOR = 'Codely Team';
  var DEFAULT_DATE = '2026-12-08';

  /* Product-level categories (the IA from the spec) mapped onto recipe category keys. */
  var GROUPS = [
    { k: 'buttons', n: 'Buttons', cats: ['buttons'] },
    { k: 'cards', n: 'Cards', cats: ['cards', 'glass'] },
    { k: 'navigation', n: 'Navigation', cats: ['navigation', 'pagination', 'tabs'] },
    { k: 'heroes', n: 'Hero sections', cats: ['heroes'] },
    { k: 'pricing', n: 'Pricing', cats: ['pricing', 'compare'] },
    { k: 'testimonials', n: 'Testimonials', cats: ['testimonials', 'social', 'avatars'] },
    { k: 'forms', n: 'Forms', cats: ['forms', 'search', 'toggles'] },
    { k: 'accordions', n: 'Accordions', cats: ['faq'] },
    { k: 'modals', n: 'Modals', cats: ['modals', 'tooltips', 'alerts', 'consent'] },
    { k: 'bento', n: 'Bento grids', cats: ['bento', 'features', 'rows', 'layouts'] },
    { k: 'footers', n: 'Footers', cats: ['footers'] },
    { k: 'auth', n: 'Authentication', cats: ['auth'] },
    { k: 'dashboards', n: 'Dashboards', cats: ['dashboards', 'stats', 'progress', 'timeline', 'tables', 'charts'] },
    { k: 'ecommerce', n: 'E-commerce', cats: ['ecommerce'] },
    { k: 'community', n: 'Social & community', cats: ['community', 'chat'] },
    { k: 'loaders', n: 'Loaders', cats: ['loading'] },
    { k: 'empty', n: 'Empty states', cats: ['empty'] },
    { k: 'backgrounds', n: 'Animated backgrounds', cats: ['backgrounds', 'decor'] },
    { k: 'text', n: 'Text effects', cats: ['text'] },
    { k: 'motion', n: 'Entrance animations', cats: ['entrance'] },
    { k: 'hover', n: 'Hover effects', cats: ['hover', 'cursor'] },
    { k: 'media', n: 'Images & video', cats: ['images', 'video', 'media'] },
    { k: 'calendar', n: 'Calendar & dates', cats: ['calendar'] },
    { k: 'maps', n: 'Maps & location', cats: ['maps'] },
    { k: 'onboarding', n: 'Onboarding', cats: ['onboarding'] },
    { k: 'errors', n: 'Error pages', cats: ['errors'] },
    { k: 'blog', n: 'Blog & articles', cats: ['blog', 'print'] },
    { k: 'about', n: 'Team & about', cats: ['team'] },
    { k: 'conversion', n: 'Conversion', cats: ['countdown', 'badges', 'dividers', 'scroll'] }
  ];
  var CAT_TO_GROUP = {};
  GROUPS.forEach(function (g) { g.cats.forEach(function (c) { CAT_TO_GROUP[c] = g.k; }); });

  var NAME_GROUPS = [[/accordion|\bfaq\b/i, 'accordions'], [/pricing|price table/i, 'pricing'], [/footer/i, 'footers'], [/\bhero\b/i, 'heroes'], [/testimonial|review/i, 'testimonials'], [/navbar|\bmenu\b|breadcrumb/i, 'navigation'], [/modal|popup|lightbox/i, 'modals'], [/sign[ -]?in|log[ -]?in|sign[ -]?up|password|two-factor|magic link/i, 'auth'], [/empty|no results|offline/i, 'empty']];
  var SECTION_CATS = ['heroes', 'features', 'rows', 'pricing', 'testimonials', 'faq', 'footers', 'bento', 'auth', 'dashboards', 'empty', 'layouts', 'errors', 'onboarding', 'blog', 'team', 'compare'];
  var ANIMATION_CATS = ['entrance', 'loading', 'backgrounds', 'text', 'hover', 'scroll', 'cursor', 'decor'];

  var FEATURED = ['neon-glow-button', 'glassmorphism-card', 'gradient-headline', 'faq-accordion', 'highlighted-pricing-card',
    'testimonial-slider', 'sticky-blur-navbar', 'floating-label-input', 'animated-gradient', 'number-count-up',
    'bento-feature-grid', 'sign-in-card', 'analytics-stat-dashboard', 'empty-inbox-state'];

  var FRAMEWORKS = [
    { k: 'html', n: 'HTML/CSS/JS' },
    { k: 'react', n: 'React' },
    { k: 'tsx', n: 'TypeScript React' },
    { k: 'next', n: 'Next.js' },
    { k: 'tailwind', n: 'Tailwind CSS' },
    { k: 'systeme', n: 'Systeme.io' }
  ];

  function slugify(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  /* Canonical public component ID. Strip punctuation-created dashes from both
     ends so quoted, emoji-prefixed and em-dash-wrapped names keep the IDs used
     by the registry, routes, saved collections and exports. */
  function rid(r) { return r.n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }

  function deriveTags(r) {
    var css = r.css || '', js = r.js || '', h = r.h || '', t = [];
    if (/@keyframes|animation\s*:/.test(css)) t.push('animated');
    if (/transition\s*:/.test(css)) t.push('transition');
    if (/:hover/.test(css)) t.push('hover');
    if (/@media/.test(css)) t.push('responsive-tuned');
    if (js) t.push('interactive');
    if (/IntersectionObserver|scroll/i.test(js)) t.push('scroll');
    if (/gradient\(/.test(css)) t.push('gradient');
    if (/backdrop-filter/.test(css)) t.push('glass');
    if (/<svg/i.test(h)) t.push('svg');
    if (/<form|<input|<textarea|<select/i.test(h)) t.push('form');
    if (/{{IMG}}|<img/i.test(h)) t.push('image');
    if (!js) t.push('css-only');
    if (r.p === 'full') t.push('full-width');
    (r.tags || []).forEach(function (x) { if (t.indexOf(x) === -1) t.push(x); });
    return t;
  }

  var COMPAT_RULES = [
    { re: /backdrop-filter/, f: 'backdrop-filter', note: 'Chrome 76+, Safari 9+ (needs -webkit- prefix before Safari 18), Firefox 103+' },
    { re: /:has\(/, f: ':has() selector', note: 'Chrome 105+, Safari 15.4+, Firefox 121+' },
    { re: /@container/, f: 'Container queries', note: 'Chrome 105+, Safari 16+, Firefox 110+' },
    { re: /background-clip\s*:\s*text/, f: 'background-clip: text', note: 'All modern browsers; keep the -webkit- prefixed version for Safari' },
    { re: /@property/, f: '@property', note: 'Chrome 85+, Safari 16.4+, Firefox 128+' },
    { re: /aspect-ratio/, f: 'aspect-ratio', note: 'Chrome 88+, Safari 15+, Firefox 89+' },
    { re: /\binset\s*:/, f: 'inset shorthand', note: 'Chrome 87+, Safari 14.1+, Firefox 66+' },
    { re: /clip-path/, f: 'clip-path', note: 'All modern browsers' },
    { re: /mask-image|-webkit-mask/, f: 'CSS masks', note: 'Use the -webkit- prefix for Safari and older Chrome' },
    { re: /\bgap\s*:/, f: 'Flex/grid gap', note: 'All modern browsers (Safari 14.1+ for flex gap)' },
    { re: /scroll-snap/, f: 'Scroll snap', note: 'All modern browsers' },
    { re: /color-mix\(/, f: 'color-mix()', note: 'Chrome 111+, Safari 16.2+, Firefox 113+' },
    { re: /animation-timeline|scroll-timeline|view-timeline/, f: 'Scroll-driven animations', note: 'Chrome 115+ only; Safari and Firefox need a fallback' },
    { re: /IntersectionObserver/, f: 'IntersectionObserver', note: 'All modern browsers' },
    { re: /\?\.|\?\?/, f: 'Optional chaining', note: 'All modern browsers (not IE)' },
    { re: /<dialog|showModal\(/, f: '<dialog>', note: 'Chrome 37+, Safari 15.4+, Firefox 98+' },
    { re: /popover/, f: 'Popover API', note: 'Chrome 114+, Safari 17+, Firefox 125+' }
  ];
  function browserCompat(r) {
    var src = (r.css || '') + '\n' + (r.js || '') + '\n' + (r.h || '');
    var list = [];
    COMPAT_RULES.forEach(function (c) { if (c.re.test(src)) list.push({ feature: c.f, support: c.note }); });
    return { baseline: list.length ? 'Modern browsers (see notes)' : 'All modern browsers (Chrome, Edge, Firefox, Safari)', features: list };
  }

  function a11yNotes(r, catNote) {
    var n = [], css = r.css || '', h = r.h || '', js = r.js || '';
    if (catNote) n.push(catNote);
    if (/@keyframes|animation\s*:/.test(css) && !/prefers-reduced-motion/.test(css))
      n.push('Animated: add a prefers-reduced-motion media query to calm or stop the motion for people who ask for less.');
    if (/prefers-reduced-motion/.test(css)) n.push('Respects prefers-reduced-motion.');
    if (/<img/i.test(h) && !/alt=/.test(h)) n.push('Give every image a meaningful alt attribute (or alt="" if decorative).');
    if (/<input|<textarea|<select/i.test(h)) n.push('Keep a visible <label> or aria-label on every field; placeholders are not labels.');
    if (/onclick|addEventListener\(['"]click/.test(h + js) && /<div|<span/.test(h)) n.push('If a div or span is clickable, use a <button> instead so it works with the keyboard.');
    if (/outline\s*:\s*(none|0)/.test(css)) n.push('This removes the focus outline somewhere: keep a visible :focus-visible style.');
    if (!n.length) n.push('Uses semantic HTML. Check contrast and focus styles after changing colours.');
    return n;
  }

  function dependencies(r) {
    var d = [], all = (r.css || '') + (r.h || '');
    var m = all.match(/fonts\.googleapis\.com\/css2?\?family=([^&"')]+)/);
    if (m) d.push({ name: 'Google Font: ' + decodeURIComponent(m[1]).replace(/\+/g, ' ').split(':')[0], kind: 'font', optional: true });
    if (/{{IMG}}/.test(all)) d.push({ name: 'Your own image (placeholder URL in the code)', kind: 'asset', optional: false });
    return d;
  }

  function normalize(r, index, ctx) {
    var id = rid(r);
    var cat = r.c;
    var group = CAT_TO_GROUP[cat] || 'conversion';
    /* name-based refinement for recipes filed under broad categories */
    if (/^(bento|conversion|cards|modals|navigation|dashboards)$/.test(group)) {
      for (var i = 0; i < NAME_GROUPS.length; i++) if (NAME_GROUPS[i][0].test(r.n)) { group = NAME_GROUPS[i][1]; break; }
    }
    var frameworks = ['html', 'react', 'tsx', 'next', 'systeme'];
    if (r.tw) frameworks.push('tailwind');
    var featured = FEATURED.indexOf(id) !== -1;
    return {
      id: id,
      slug: id,
      name: r.n,
      description: r.d || '',
      category: cat,
      categoryName: (ctx.catNames && ctx.catNames[cat]) || cat,
      group: group,
      groupName: (GROUPS.filter(function (g) { return g.k === group; })[0] || {}).n || group,
      tags: deriveTags(r),
      difficulty: r.l || 'Easy',
      frameworks: frameworks,
      dependencies: dependencies(r),
      layout: r.p === 'full' ? 'full' : 'center',
      selector: r.s || '',
      code: { html: r.h || '', css: r.css || '', js: r.js || '', tailwind: r.tw || '' },
      accessibility: a11yNotes(r, ctx.a11y && ctx.a11y[cat]),
      compat: browserCompat(r),
      author: r.author || AUTHOR,
      createdAt: r.added || DEFAULT_DATE,
      updatedAt: r.updated || r.added || DEFAULT_DATE,
      tier: r.tier === 'pro' ? 'pro' : 'free',
      featured: featured,
      isSection: SECTION_CATS.indexOf(cat) !== -1 || r.p === 'full',
      isAnimation: ANIMATION_CATS.indexOf(cat) !== -1 || /@keyframes/.test(r.css || ''),
      order: index,
      raw: r
    };
  }

  function build(recipes, ctx) {
    ctx = ctx || {};
    var list = [], byId = {}, seen = {};
    (recipes || []).forEach(function (r, i) {
      if (!r || !r.n || !r.c) return;
      var rec = normalize(r, i, ctx);
      if (seen[rec.id]) return; /* first definition wins, same as app.js */
      seen[rec.id] = true;
      byId[rec.id] = rec;
      list.push(rec);
    });
    return { list: list, byId: byId, groups: GROUPS, frameworks: FRAMEWORKS };
  }

  /* --- search + filter + sort (pure; the explorer stores this state in the URL) --- */
  function tokenize(q) { return String(q || '').toLowerCase().split(/[^a-z0-9]+/).filter(Boolean); }
  function score(rec, terms) {
    if (!terms.length) return 1;
    var name = rec.name.toLowerCase(), hay = (rec.description + ' ' + rec.categoryName + ' ' + rec.groupName + ' ' + rec.tags.join(' ')).toLowerCase();
    var s = 0;
    for (var i = 0; i < terms.length; i++) {
      var t = terms[i], hit = 0;
      if (name.indexOf(t) !== -1) hit += 5;
      if (hay.indexOf(t) !== -1) hit += 2;
      if (!hit && t.length > 3 && hay.indexOf(t.slice(0, -1)) !== -1) hit += 1; /* crude plural match */
      if (!hit) return 0;
      s += hit;
    }
    return s;
  }
  function query(reg, q) {
    q = q || {};
    var terms = tokenize(q.q);
    if (Search && q.q) {
      var ranked = Search.rank(reg.list, q.q, {
        group: q.group, category: q.category, tag: q.tag, framework: q.framework,
        difficulty: q.difficulty, section: q.section, animation: q.animation,
        limit: reg.list.length
      });
      var records = ranked.map(function (item) { return item.record; });
      if (q.tier) records = records.filter(function (record) { return record.tier === q.tier; });
      if (q.sort === 'az') records.sort(function (a, b) { return a.name.localeCompare(b.name); });
      else if (q.sort === 'za') records.sort(function (a, b) { return b.name.localeCompare(a.name); });
      else if (q.sort === 'newest') records.sort(function (a, b) { return b.createdAt.localeCompare(a.createdAt) || b.order - a.order; });
      else if (q.sort === 'popular') {
        var popularity = q.popularity || {};
        records.sort(function (a, b) { return ((popularity[b.id] || 0) + (b.featured ? 0.5 : 0)) - ((popularity[a.id] || 0) + (a.featured ? 0.5 : 0)) || a.order - b.order; });
      }
      return records;
    }
    var out = [];
    reg.list.forEach(function (rec) {
      if (q.group && rec.group !== q.group) return;
      if (q.category && rec.category !== q.category) return;
      if (q.tag && rec.tags.indexOf(q.tag) === -1) return;
      if (q.framework && rec.frameworks.indexOf(q.framework) === -1) return;
      if (q.tier && rec.tier !== q.tier) return;
      if (q.difficulty && rec.difficulty !== q.difficulty) return;
      if (q.section && !rec.isSection) return;
      if (q.animation && !rec.isAnimation) return;
      var s = score(rec, terms);
      if (!s) return;
      out.push({ rec: rec, s: s });
    });
    var pop = q.popularity || {};
    var sort = q.sort || (terms.length ? 'relevance' : 'featured');
    out.sort(function (a, b) {
      if (sort === 'az') return a.rec.name.localeCompare(b.rec.name);
      if (sort === 'za') return b.rec.name.localeCompare(a.rec.name);
      if (sort === 'newest') return (b.rec.createdAt.localeCompare(a.rec.createdAt)) || (b.rec.order - a.rec.order);
      if (sort === 'popular') return ((pop[b.rec.id] || 0) + (b.rec.featured ? 0.5 : 0)) - ((pop[a.rec.id] || 0) + (a.rec.featured ? 0.5 : 0)) || a.rec.order - b.rec.order;
      if (sort === 'relevance') return b.s - a.s || a.rec.order - b.rec.order;
      return (b.rec.featured - a.rec.featured) || a.rec.order - b.rec.order;
    });
    return out.map(function (x) { return x.rec; });
  }
  function related(reg, rec, n) {
    n = n || 6;
    return reg.list.filter(function (r) { return r.id !== rec.id; }).map(function (r) {
      var s = 0;
      if (r.category === rec.category) s += 3;
      if (r.group === rec.group) s += 2;
      r.tags.forEach(function (t) { if (rec.tags.indexOf(t) !== -1) s += 0.5; });
      return { r: r, s: s };
    }).filter(function (x) { return x.s > 0; }).sort(function (a, b) { return b.s - a.s || a.r.order - b.r.order; })
      .slice(0, n).map(function (x) { return x.r; });
  }
  function allTags(reg) {
    var c = {};
    reg.list.forEach(function (r) { r.tags.forEach(function (t) { c[t] = (c[t] || 0) + 1; }); });
    return Object.keys(c).sort(function (a, b) { return c[b] - c[a]; }).map(function (t) { return { tag: t, count: c[t] }; });
  }

  return { build: build, query: query, related: related, allTags: allTags, rid: rid, slugify: slugify, GROUPS: GROUPS, FRAMEWORKS: FRAMEWORKS, tokenize: tokenize };
});
