/* Codely 2050 core. Pure functions (no DOM), UMD: the browser (window.CodelyC2050), the build tool
   (tools/c2050.js), the Knowledge Core and the Node tests all use the same code.
   - validate(): checks universes and experience blueprints before they are published
   - summary(), search(), facets(): the light index the gallery filters
   - defaults(), sanitize(), changes(): the customizer configuration
   - compile(): turns a blueprint plus the user's configuration into one implementation prompt
   - blueprintJSON(): the same data as structured JSON
   - liveConfig(): the part of a configuration a live demo can show
   - prepareDemo(), splitDemo(): live demo documents for the sandbox, downloads and the Playground
   - conceptSVG(): an honest, clearly labelled concept preview for prompt-only experiences
   - recommend(): the rules-based Experience Director */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyC2050 = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ROLES = ['bg', 'surface', 'ink', 'muted', 'accent', 'accent2'];
  var ROLE_LABEL = { bg: 'Background', surface: 'Surface', ink: 'Text', muted: 'Secondary text', accent: 'Accent', accent2: 'Second accent' };
  var STATUS = {
    validated: { label: 'Validated demo', desc: 'Working demo that passed every Codely 2050 review gate on the tested browsers.' },
    demo: { label: 'Live demo', desc: 'Working demo built from this blueprint. Open it, try it and download its source.' },
    prompt: { label: 'Prompt only', desc: 'Complete implementation prompt. Not built yet: the picture is a concept preview of its art direction, not a working site.' }
  };
  var COMPLEXITY = ['considered', 'advanced', 'experimental'];
  var RENDER = ['css', 'svg', 'canvas2d', 'webgl', 'css3d', 'webaudio'];
  var RENDER_LABEL = { css: 'CSS', svg: 'SVG', canvas2d: 'Canvas 2D', webgl: 'WebGL / GLSL', css3d: 'CSS 3D transforms', webaudio: 'Web Audio' };
  var TONES = ['light', 'dark', 'mixed'];
  var PERF = ['light', 'medium', 'heavy'];
  var INTERACT = ['ambient', 'interactive', 'playable'];

  var FRAMEWORKS = {
    html: { label: 'HTML, CSS and JavaScript (no build step)', lines: [
      'Files: index.html, styles.css and main.js as native ES modules; keep shader source in template strings or in a /shaders folder.',
      'No framework and no bundler. It must run from any static server (for example `npx serve .`).',
      'Give every visual system its own module (scene.js, motion.js, ui.js) with init() and destroy() so it can be paused, rebuilt and removed cleanly.'] },
    react: { label: 'React 19 + Vite', lines: [
      'Scaffold with Vite (React template). One component per page section; the signature visual is its own component that owns a canvas ref.',
      'Create renderers inside useEffect and return a cleanup that cancels animation frames, removes listeners and disposes GPU resources (StrictMode mounts twice in development).',
      'Share paused, reduced-motion and quality state through a small MotionProvider context instead of prop drilling.',
      'If you choose Three.js, use either plain three inside an effect or @react-three/fiber. Do not mix both.'] },
    next: { label: 'Next.js (App Router)', lines: [
      'Server-render every piece of text. Load the canvas or WebGL component with next/dynamic and ssr: false behind a "use client" boundary.',
      'Load fonts with next/font and metric-matched fallbacks so the page does not shift.',
      'Keep the signature scene out of the critical rendering path; route metadata goes in metadata exports.',
      'Clean up renderers in effect cleanups and never touch window during render.'] },
    vue: { label: 'Vue 3 + Vite', lines: [
      'One single-file component per section. The signature visual creates its renderer in onMounted and disposes it in onBeforeUnmount.',
      'Keep paused, reduced-motion and quality state in a small useMotion composable.',
      'Use <Transition> for DOM elements only; canvas animation runs from requestAnimationFrame.'] },
    svelte: { label: 'SvelteKit', lines: [
      'Prerender text routes. Create renderers in onMount (return the cleanup) and guard browser-only code with the browser flag.',
      'Keep motion state in a store shared by the components.',
      'Svelte transitions are for DOM elements; the canvas keeps its own frame loop.'] }
  };
  var STYLING = {
    css: 'Plain CSS with a custom property for every palette role, font and spacing step.',
    tailwind: 'Tailwind CSS v4: declare the palette and fonts as theme variables (@theme), use utilities for layout and spacing, and keep shader canvases, masks and complex keyframes in one small CSS file.'
  };
  var OPTIONS = {
    nav: {
      blueprint: 'As specified in the blueprint below.',
      'minimal-bar': 'A minimal top bar: wordmark on the left, three to five links on the right, collapsing to a full-screen menu below 768 px.',
      'side-index': 'A fixed side index that lists the chapters and shows reading progress; it becomes a bottom sheet on phones.',
      'floating-dock': 'A floating dock centred at the bottom of the viewport with text labels; it becomes a full-width bottom bar on phones.',
      'type-menu': 'An oversized typographic menu overlay opened from one "Menu" button, links set in the display face, closing with Escape.'
    },
    hero: {
      blueprint: 'As specified in the blueprint below.',
      'fullbleed-scene': 'The live scene fills the viewport behind the headline; the headline sits bottom-left over a soft scrim for contrast.',
      'split-editorial': 'A split layout: headline and copy in a five-column text block, the visual in the remaining seven columns.',
      typographic: 'A type-led hero: the headline is the visual and the scene becomes a texture inside or behind the letters.',
      'centered-object': 'One hero object centred on a calm field, the headline above it and the actions below.'
    },
    footer: {
      blueprint: 'As specified in the blueprint below.',
      minimal: 'A minimal footer: wordmark, three links, legal line.',
      index: 'An index footer: full site map in columns, a newsletter field with a real label, legal line.',
      statement: 'A statement footer: one oversized closing line, a contact action and the legal line.'
    },
    camera: {
      blueprint: 'Camera movement as storyboarded.',
      'static': 'No camera movement. Depth comes only from layered parallax of at most 4% of the viewport.',
      subtle: 'Subtle camera: at most 3 degrees of rotation and 5% dolly, eased with critically damped springs.',
      cinematic: 'Cinematic camera paths linked to scroll progress (never hijacking the scroll), smoothed with critically damped springs.'
    },
    particles: { low: 'Low particle density: at most 2,000 particles.', medium: 'Medium particle density: at most 10,000 particles.', high: 'High particle density: up to 40,000 particles on desktop, automatically halved on phones.' },
    hover: { subtle: 'Hover states are subtle: colour, 2 px lifts and short opacity changes.', expressive: 'Hover states are expressive: magnetic pull, image distortion or scene response, always with a focus equivalent.' },
    reduced: { 'static': 'With reduced motion, replace every animation with its final static composition.', crossfade: 'With reduced motion, keep only opacity crossfades of 200 ms or less and remove all movement.' },
    quality: { performance: 'Performance', balanced: 'Balanced', cinematic: 'Cinematic', ultra: 'Ultra' }
  };
  var A11Y = [
    'Semantic landmarks (header, nav, main, footer) and exactly one h1; headings in order.',
    'Everything works with a keyboard, with visible focus styles of at least 3:1 contrast and no keyboard traps.',
    'Text contrast of at least 4.5:1 (3:1 for display type of 24 px and up) against whatever sits behind it, including canvas and video layers. Add scrims where needed.',
    'Essential content is real HTML text. Canvas, WebGL and decorative SVG are aria-hidden and have a static fallback; anything they communicate is repeated in text.',
    'Respect prefers-reduced-motion and add a visible "Pause motion" control that stops all decorative motion: CSS, canvas and WebGL.',
    'No flashing more than three times per second, no strobing, no forced auto-scrolling and no scroll hijacking. Native scrolling always works.',
    'Touch targets of at least 44 by 44 px; anything shown on hover is also available on focus or tap.',
    'Audio never starts on its own; any sound has a visible mute control and the experience works in silence.',
    'Decorative duplicate text (split letters, masks, particle type) is aria-hidden; the readable text exists once in the DOM.'
  ];
  var PERFORMANCE = [
    'Text, navigation and the primary call to action render before any WebGL, canvas or font work completes. Never show a blank screen while loading.',
    'Initialise 3D and shader work after first paint (or when its section nears the viewport) and pause it when off-screen or when the tab is hidden.',
    'Cap devicePixelRatio by quality tier (Performance 1, Balanced 1.5, Cinematic 2, Ultra 2.5) and render full-screen shaders at a reduced internal resolution.',
    'Detect capability (WebGL support, coarse pointer, small screen, deviceMemory where available) and default phones to Performance or Balanced.',
    'Handle WebGL context loss (preventDefault on webglcontextlost, rebuild on restore) and dispose every GPU resource when a view unmounts.',
    'Keep JavaScript under about 200 KB gzipped before optional libraries, avoid layout shift from late fonts (font-display: swap with metric fallbacks), and target 60 fps on a mid-range laptop.'
  ];
  var OUTPUT = [
    'Complete, runnable source for every file. No placeholders such as "rest of the code here".',
    'A project tree, the dependency list with versions, and setup, run and build instructions.',
    'Responsive layouts checked at 360, 768, 1280 and 1920 px wide.',
    'Working interactions: every button, link and control does something real or is visibly disabled with a reason.',
    'Error handling: a readable fallback when WebGL, audio or a web font is unavailable.',
    'The accessibility and reduced-motion behaviour specified above.',
    'A short testing checklist (keyboard only, reduced motion, phone, WebGL disabled, slow network) and a list of known limitations.',
    'Comments only where code is not self-explanatory: shader maths, timing constants and accessibility decisions.'
  ];
  var HONESTY = [
    'Do not invent testimonials, client names, awards, statistics, prices or performance scores. Use clearly marked placeholders such as [client quote].',
    'Use only original, procedural or properly licensed assets, and list every asset with its licence.',
    'Do not copy the branding, layout or assets of an existing website.',
    'Different AI tools give different results. Do not claim a pixel-perfect match with the Codely demo.'
  ];

  /* ---------------- small helpers ---------------- */
  function isStr(s) { return typeof s === 'string' && s.trim().length > 0; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function hex(s) { return typeof s === 'string' && /^#[0-9a-fA-F]{6}$/.test(s); }
  function clean(s, max) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').replace(/\s+/g, ' ').trim().slice(0, max || 120); }
  function escXml(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function hashStr(s) { var h = 2166136261; s = String(s); for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { var a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function cap(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
  function color(exp, role) { var p = arr(exp.palette).filter(function (x) { return x[0] === role; })[0]; return p ? p[2] : null; }
  function universeOf(universes, id) { return arr(universes).filter(function (u) { return u.id === id; })[0] || null; }

  /* ---------------- validation ---------------- */
  var REQUIRED = ['id', 'name', 'tagline', 'universe', 'industry', 'purpose', 'audience', 'concept', 'experience', 'layout', 'nav', 'hero', 'cta', 'footer'];
  function validate(universes, list, opts) {
    opts = opts || {};
    var errors = [], seen = {}, uniIds = {};
    arr(universes).forEach(function (u, i) {
      var w = 'universe ' + (u && u.id || '#' + i);
      if (!u || !/^[a-z0-9-]{3,40}$/.test(u.id || '')) { errors.push(w + ': id must be lowercase-with-dashes'); return; }
      if (uniIds[u.id]) errors.push(w + ': duplicate id');
      uniIds[u.id] = 1;
      ['name', 'line', 'motif'].forEach(function (f) { if (!isStr(u[f])) errors.push(w + ': missing ' + f); });
    });
    arr(list).forEach(function (e, i) {
      var w = 'experience ' + (e && e.id || '#' + i);
      if (!e || !/^[a-z0-9-]{2,60}$/.test(e.id || '')) { errors.push(w + ': id must be lowercase-with-dashes'); return; }
      if (seen[e.id]) errors.push(w + ': duplicate id');
      seen[e.id] = 1;
      REQUIRED.forEach(function (f) { if (!isStr(e[f])) errors.push(w + ': missing ' + f); });
      if (!uniIds[e.universe]) errors.push(w + ': unknown universe "' + e.universe + '"');
      if (!e.signature || !isStr(e.signature.name) || !isStr(e.signature.how)) errors.push(w + ': signature needs name and how');
      if (TONES.indexOf(e.tone) === -1) errors.push(w + ': tone must be one of ' + TONES.join(', '));
      if (COMPLEXITY.indexOf(e.complexity) === -1) errors.push(w + ': complexity must be one of ' + COMPLEXITY.join(', '));
      if (PERF.indexOf(e.perf) === -1) errors.push(w + ': perf must be one of ' + PERF.join(', '));
      if (INTERACT.indexOf(e.interactivity) === -1) errors.push(w + ': interactivity must be one of ' + INTERACT.join(', '));
      if (!STATUS[e.status]) errors.push(w + ': status must be one of ' + Object.keys(STATUS).join(', '));
      var roles = {};
      arr(e.palette).forEach(function (p) {
        if (!Array.isArray(p) || p.length < 3) { errors.push(w + ': palette entries are [role, name, hex, use]'); return; }
        if (ROLES.indexOf(p[0]) === -1) errors.push(w + ': unknown palette role ' + p[0]);
        if (!hex(p[2])) errors.push(w + ': palette ' + p[0] + ' is not a #rrggbb colour');
        roles[p[0]] = 1;
      });
      ['bg', 'ink', 'accent'].forEach(function (r) { if (!roles[r]) errors.push(w + ': palette needs a ' + r + ' colour'); });
      if (!e.type || !isStr(e.type.display) || !isStr(e.type.body)) errors.push(w + ': type needs display and body');
      if (arr(e.sections).length < 4) errors.push(w + ': needs at least 4 sections');
      arr(e.sections).forEach(function (s, j) { if (!s || !isStr(s.name) || !isStr(s.content)) errors.push(w + ': section ' + (j + 1) + ' needs name and content'); });
      if (!e.motion || !isStr(e.motion.entrance) || !isStr(e.motion.reduced)) errors.push(w + ': motion needs at least entrance and reduced');
      if (!e.tech || !isStr(e.tech.rendering)) errors.push(w + ': tech needs rendering');
      if (!arr(e.render).length || arr(e.render).some(function (r) { return RENDER.indexOf(r) === -1; })) errors.push(w + ': render must list ' + RENDER.join('/'));
      if (e.is3D && !e.scene) errors.push(w + ': is3D needs a scene specification');
      if (e.status !== 'prompt') {
        if (!e.demo || !/^demos\/[a-z0-9-]+\.html$/.test(e.demo.file || '')) errors.push(w + ': a live demo needs demo.file like demos/<id>.html');
        if (e.demo && opts.fileExists && !opts.fileExists(e.demo.file)) errors.push(w + ': demo file ' + e.demo.file + ' does not exist');
        if (e.demo && e.demo.thumb && opts.fileExists && !opts.fileExists(e.demo.thumb)) errors.push(w + ': thumbnail ' + e.demo.thumb + ' does not exist');
        if (!e.review || typeof e.review.score !== 'number') errors.push(w + ': a live demo needs a review record');
      } else if (e.demo) errors.push(w + ': prompt-only experiences must not declare a demo');
      if (e.review && e.review.score > 100) errors.push(w + ': review score above 100');
      if (e.status === 'validated' && !(e.review && e.review.gates && Object.keys(e.review.gates).every(function (k) { return e.review.gates[k] === 'pass'; }))) errors.push(w + ': validated needs every gate to pass');
    });
    arr(list).forEach(function (e) {
      arr(e.related && e.related.experiences).forEach(function (r) { if (!seen[r]) errors.push('experience ' + e.id + ': related experience ' + r + ' does not exist'); });
      if (opts.componentIds) arr(e.related && e.related.components).forEach(function (c) { if (!opts.componentIds[c]) errors.push('experience ' + e.id + ': related component ' + c + ' does not exist'); });
    });
    return errors;
  }

  /* ---------------- index ---------------- */
  function firstSentence(s) { var m = /^(.+?[.!?])(\s|$)/.exec(String(s || '')); return m ? m[1] : String(s || ''); }
  function summary(e) {
    var hasDemo = e.status !== 'prompt';
    return {
      id: e.id, name: e.name, tagline: e.tagline, universe: e.universe, industry: e.industry, purpose: e.purpose,
      tone: e.tone, mood: arr(e.mood), paletteTag: e.paletteTag || '', palette: arr(e.palette).map(function (p) { return [p[0], p[2]]; }),
      display: e.type ? e.type.display : '', body: e.type ? e.type.body : '',
      render: arr(e.render), is3D: !!e.is3D, complexity: e.complexity, interactivity: e.interactivity, perf: e.perf,
      status: e.status, experimental: !!e.experimental, hasDemo: hasDemo, hasSource: hasDemo,
      live: hasDemo && e.demo ? arr(e.demo.live) : [], thumb: hasDemo && e.demo && e.demo.thumb ? e.demo.thumb : '',
      signature: e.signature ? e.signature.name : '', concept: firstSentence(e.concept), tags: arr(e.tags),
      comp: e.comp || '', featured: !!e.featured, addedAt: e.addedAt || '', score: e.review && typeof e.review.score === 'number' ? e.review.score : null,
      sections: arr(e.sections).length
    };
  }
  function words(q) { return String(q || '').toLowerCase().split(/[^a-z0-9#]+/).filter(function (w) { return w.length > 1; }); }
  function haystack(r, uni) {
    return [r.name, r.tagline, r.industry, r.purpose, r.concept, r.signature, r.tone, r.paletteTag, uni ? uni.name : '', arr(r.mood).join(' '), arr(r.tags).join(' '), arr(r.render).map(function (x) { return RENDER_LABEL[x] || x; }).join(' ')].join(' ').toLowerCase();
  }
  /* filters: {universe, industry, purpose, tone, complexity, render, is3D, availability ('demo'|'prompt'|'source'), perf, interactivity, paletteTag, mood}; sort: 'featured'|'newest'|'name'|'score' */
  function search(index, q, filters, sort, universes) {
    filters = filters || {};
    var ws = words(q);
    var out = [];
    arr(index).forEach(function (r) {
      var f = filters;
      if (f.universe && r.universe !== f.universe) return;
      if (f.industry && r.industry !== f.industry) return;
      if (f.purpose && r.purpose !== f.purpose) return;
      if (f.tone && r.tone !== f.tone) return;
      if (f.complexity && r.complexity !== f.complexity) return;
      if (f.perf && r.perf !== f.perf) return;
      if (f.interactivity && r.interactivity !== f.interactivity) return;
      if (f.paletteTag && r.paletteTag !== f.paletteTag) return;
      if (f.mood && arr(r.mood).indexOf(f.mood) === -1) return;
      if (f.render && arr(r.render).indexOf(f.render) === -1) return;
      if (f.is3D === true && !r.is3D) return;
      if (f.availability === 'demo' && !r.hasDemo) return;
      if (f.availability === 'source' && !r.hasSource) return;
      if (f.availability === 'prompt' && r.hasDemo) return;
      var score = 0;
      if (ws.length) {
        var hay = haystack(r, universeOf(universes, r.universe)), name = r.name.toLowerCase();
        for (var i = 0; i < ws.length; i++) {
          var w = ws[i];
          if (hay.indexOf(w) === -1) return;
          score += name.indexOf(w) !== -1 ? 6 : 1;
          if ((r.industry || '').toLowerCase().indexOf(w) !== -1) score += 2;
        }
      }
      out.push({ r: r, s: score });
    });
    var key = sort || (ws.length ? 'relevance' : 'featured');
    out.sort(function (a, b) {
      if (key === 'relevance' && b.s !== a.s) return b.s - a.s;
      if (key === 'newest' && a.r.addedAt !== b.r.addedAt) return a.r.addedAt < b.r.addedAt ? 1 : -1;
      if (key === 'score') return (b.r.score || 0) - (a.r.score || 0) || (a.r.name < b.r.name ? -1 : 1);
      if (key === 'name') return a.r.name < b.r.name ? -1 : 1;
      if (key === 'featured' || key === 'relevance') {
        var fa = (a.r.featured ? 4 : 0) + (a.r.hasDemo ? 2 : 0), fb = (b.r.featured ? 4 : 0) + (b.r.hasDemo ? 2 : 0);
        if (fa !== fb) return fb - fa;
      }
      return a.r.name < b.r.name ? -1 : 1;
    });
    return out.map(function (x) { return x.r; });
  }
  function facets(index) {
    var f = { universe: {}, industry: {}, purpose: {}, tone: {}, complexity: {}, render: {}, perf: {}, interactivity: {}, paletteTag: {}, mood: {}, availability: { demo: 0, prompt: 0, source: 0 }, is3D: 0 };
    function add(k, v) { if (v) f[k][v] = (f[k][v] || 0) + 1; }
    arr(index).forEach(function (r) {
      add('universe', r.universe); add('industry', r.industry); add('purpose', r.purpose); add('tone', r.tone); add('complexity', r.complexity);
      add('perf', r.perf); add('interactivity', r.interactivity); add('paletteTag', r.paletteTag);
      arr(r.render).forEach(function (x) { add('render', x); });
      arr(r.mood).forEach(function (x) { add('mood', x); });
      if (r.hasDemo) f.availability.demo++; else f.availability.prompt++;
      if (r.hasSource) f.availability.source++;
      if (r.is3D) f.is3D++;
    });
    return f;
  }

  /* ---------------- customizer configuration ---------------- */
  function defaults(e) {
    var c = {
      siteName: e.name.charAt(0) + e.name.slice(1).toLowerCase().replace(/\b([a-z])/g, function (m, l, i) { return i === 0 ? l : m; }),
      brand: e.brand || '', industry: e.industry, audience: e.audience, purpose: e.purpose, description: '', voice: e.voice || '',
      fontDisplay: e.type ? e.type.display : '', fontBody: e.type ? e.type.body : '',
      nav: 'blueprint', hero: 'blueprint', footer: 'blueprint', cta: '',
      intensity: 60, speed: 1, camera: 'blueprint', particles: 'medium', scrollFx: true, hover: e.hover || 'subtle', reduced: 'static',
      framework: 'html', styling: 'css', quality: e.perf === 'heavy' ? 'balanced' : 'cinematic', mobileLight: e.perf === 'heavy',
      exclude: []
    };
    c.siteName = titleCase(e.name);
    ROLES.forEach(function (r) { var v = color(e, r); if (v) c['c_' + r] = v.toUpperCase(); });
    return c;
  }
  function titleCase(s) { return String(s).toLowerCase().replace(/(^|[\s-])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }); }
  function pick(v, set, d) { return Object.prototype.hasOwnProperty.call(set, v) ? v : d; }
  function sanitize(e, cfg) {
    var d = defaults(e), c = {}, src = cfg || {};
    c.siteName = clean(src.siteName, 60) || d.siteName;
    c.brand = clean(src.brand, 60);
    c.industry = clean(src.industry, 80) || d.industry;
    c.audience = clean(src.audience, 200) || d.audience;
    c.purpose = clean(src.purpose, 120) || d.purpose;
    c.description = clean(src.description, 400);
    c.voice = clean(src.voice, 120) || d.voice;
    c.fontDisplay = clean(src.fontDisplay, 60) || d.fontDisplay;
    c.fontBody = clean(src.fontBody, 60) || d.fontBody;
    c.nav = pick(src.nav, OPTIONS.nav, 'blueprint');
    c.hero = pick(src.hero, OPTIONS.hero, 'blueprint');
    c.footer = pick(src.footer, OPTIONS.footer, 'blueprint');
    c.cta = clean(src.cta, 60);
    var n = Number(src.intensity); c.intensity = isFinite(n) && src.intensity !== '' && src.intensity != null ? Math.max(0, Math.min(100, Math.round(n))) : d.intensity;
    var s = Number(src.speed); c.speed = isFinite(s) && src.speed !== '' && src.speed != null ? Math.max(0.5, Math.min(1.5, Math.round(s * 100) / 100)) : 1;
    c.camera = pick(src.camera, OPTIONS.camera, 'blueprint');
    c.particles = pick(src.particles, OPTIONS.particles, d.particles);
    c.scrollFx = src.scrollFx === undefined ? true : !!src.scrollFx;
    c.hover = pick(src.hover, OPTIONS.hover, d.hover);
    c.reduced = pick(src.reduced, OPTIONS.reduced, 'static');
    c.framework = pick(src.framework, FRAMEWORKS, 'html');
    c.styling = pick(src.styling, STYLING, 'css');
    c.quality = pick(src.quality, OPTIONS.quality, d.quality);
    c.mobileLight = src.mobileLight === undefined ? d.mobileLight : !!src.mobileLight;
    ROLES.forEach(function (r) { if (d['c_' + r]) c['c_' + r] = hex(src['c_' + r]) ? src['c_' + r].toUpperCase() : d['c_' + r]; });
    var count = arr(e.sections).length;
    c.exclude = arr(src.exclude).map(Number).filter(function (i, k, a) { return i >= 0 && i < count && Math.floor(i) === i && a.indexOf(i) === k; }).sort(function (a, b) { return a - b; });
    if (c.exclude.length >= count - 1) c.exclude = c.exclude.slice(0, Math.max(0, count - 2));
    return c;
  }
  /* What the user changed, as readable lines (also used to label the prompt). */
  function changes(e, cfg) {
    var d = defaults(e), c = sanitize(e, cfg), out = [];
    function ch(label, a, b) { if (String(a) !== String(b)) out.push(label + ': ' + b); }
    ch('Website name', d.siteName, c.siteName); ch('Brand', d.brand, c.brand); ch('Industry', d.industry, c.industry); ch('Audience', d.audience, c.audience);
    ch('Purpose', d.purpose, c.purpose); if (c.description) out.push('Offer: ' + c.description); ch('Content tone', d.voice, c.voice);
    ROLES.forEach(function (r) { if (d['c_' + r]) ch(ROLE_LABEL[r] + ' colour', d['c_' + r], c['c_' + r]); });
    ch('Display font', d.fontDisplay, c.fontDisplay); ch('Body font', d.fontBody, c.fontBody);
    if (c.nav !== 'blueprint') out.push('Navigation: ' + c.nav.replace(/-/g, ' '));
    if (c.hero !== 'blueprint') out.push('Hero: ' + c.hero.replace(/-/g, ' '));
    if (c.footer !== 'blueprint') out.push('Footer: ' + c.footer);
    if (c.cta) out.push('Primary call to action: ' + c.cta);
    if (c.exclude.length) out.push('Removed sections: ' + c.exclude.map(function (i) { return e.sections[i].name; }).join(', '));
    ch('Motion intensity', d.intensity, c.intensity); ch('Motion speed', d.speed, c.speed);
    if (c.camera !== 'blueprint') out.push('Camera: ' + c.camera); ch('Particles', d.particles, c.particles);
    if (!c.scrollFx) out.push('Scroll effects: off'); ch('Hover', d.hover, c.hover); ch('Reduced motion', d.reduced, c.reduced);
    ch('Framework', d.framework, FRAMEWORKS[c.framework].label); if (c.styling !== 'css') out.push('Styling: Tailwind CSS');
    ch('Default quality', d.quality, c.quality); if (c.mobileLight !== d.mobileLight) out.push('Lightweight on mobile: ' + (c.mobileLight ? 'yes' : 'no'));
    return out;
  }
  /* The configuration a live demo can apply (see codely2050/kit.js apply()). */
  function liveConfig(e, cfg) {
    var c = sanitize(e, cfg), colors = {};
    ROLES.forEach(function (r) { if (c['c_' + r]) colors[r] = c['c_' + r]; });
    return { colors: colors, siteName: c.siteName, motion: Math.round((c.intensity / 60) * c.speed * 100) / 100, quality: c.quality };
  }

  /* ---------------- Brand Kit / Design Genome identity -> 2050 customisation ----------------
     kit: a Brand Kit (core/brand.js shape, optionally with the Design Genome v2 motion/type layers).
     opts: {colors, motion, fonts} (default all true). Returns {cfg, applied, kept, warnings}.
     The experience keeps its own concept: light-toned experiences take the kit's light colours, dark ones
     its dark colours, and a pairing that fails WCAG contrast keeps the blueprint's text and background. */
  var PROFILE_INTENSITY = { minimal: 25, professional: 40, editorial: 50, futuristic: 70, energetic: 75, cinematic: 85, experimental: 90 };
  function rgbOf(h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }
  function lum(h) { return rgbOf(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
  function ratio(a, b) { var x = lum(a), y = lum(b); return Math.round((Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) * 100) / 100; }
  function mixHex(a, b, k) { var x = rgbOf(a), y = rgbOf(b); return '#' + x.map(function (v, i) { var c = Math.round(v + (y[i] - v) * k).toString(16); return c.length < 2 ? '0' + c : c; }).join('').toUpperCase(); }
  function applyIdentity(e, cfg, kit, opts) {
    opts = opts || {};
    var c = sanitize(e, cfg), applied = [], kept = [], warnings = [];
    if (!kit || typeof kit !== 'object') return { cfg: c, applied: applied, kept: kept, warnings: ['No Brand Kit selected.'] };
    var k = kit.colors || {}, light = e.tone === 'light' || (e.tone === 'mixed' && kit.mode === 'light');
    function hx(v) { return hex(v) ? v.toUpperCase() : null; }
    if (opts.colors !== false) {
      var bg = light ? hx(k.lightBackground) : hx(k.background), ink = light ? hx(k.lightText) : hx(k.text);
      if (bg && ink && ratio(bg, ink) >= 4.5) {
        c.c_bg = bg; c.c_ink = ink;
        c.c_surface = !light && hx(k.surface) ? hx(k.surface) : mixHex(bg, ink, 0.06);
        c.c_muted = !light && hx(k.muted) && ratio(bg, k.muted) >= 3 ? hx(k.muted) : mixHex(bg, ink, 0.45);
        applied.push('Background, surface, text and secondary text from the ' + (light ? 'light' : 'dark') + ' colours');
      } else {
        kept.push('Background and text: ' + (bg && ink ? 'the kit pairing measures ' + ratio(bg, ink) + ':1 (needs 4.5:1)' : 'the kit has no ' + (light ? 'light' : 'dark') + ' background and text') + ', so the blueprint colours stay');
      }
      var acc = hx(k.primary) || hx(k.accent), acc2 = hx(k.secondary) || hx(k.accent);
      if (acc) { c.c_accent = acc; applied.push('Accent from ' + (hx(k.primary) ? 'primary' : 'accent')); if (ratio(acc, c.c_bg || color(e, 'bg') || '#000000') < 3) warnings.push('Accent measures ' + ratio(acc, c.c_bg || color(e, 'bg')) + ':1 on the background; WCAG asks 3:1 for large text and controls.'); }
      if (acc2) { c.c_accent2 = acc2; applied.push('Second accent from ' + (hx(k.secondary) ? 'secondary' : 'accent')); }
    }
    if (opts.motion !== false && kit.motion && typeof kit.motion === 'object') {
      var m = kit.motion;
      if (PROFILE_INTENSITY[m.profile]) { c.intensity = PROFILE_INTENSITY[m.profile]; applied.push('Motion intensity ' + c.intensity + ' from the ' + m.profile + ' profile'); }
      if (typeof m.duration === 'number' && m.duration > 0) { c.speed = Math.max(0.5, Math.min(1.5, Math.round(240 / m.duration * 10) / 10)); applied.push('Motion speed ' + c.speed + ' from a ' + m.duration + ' ms base duration'); }
    } else if (opts.motion !== false) kept.push('Motion: the kit has no motion layer, so the blueprint motion stays');
    if (opts.fonts !== false && kit.fonts) {
      if (kit.fonts.heading) { c.fontDisplay = clean(kit.fonts.heading, 60); applied.push('Display font ' + c.fontDisplay + ' (prompt and blueprint; live demos keep their own type)'); }
      if (kit.fonts.body) { c.fontBody = clean(kit.fonts.body, 60); applied.push('Body font ' + c.fontBody + ' (prompt and blueprint)'); }
    }
    c.brand = clean(kit.name, 60);
    return { cfg: sanitize(e, c), applied: applied, kept: kept, warnings: warnings };
  }

  /* ---------------- prompt compiler ---------------- */
  function intensityText(n) {
    if (n <= 25) return 'Calm (' + n + '/100): halve every travel distance and parallax depth, keep camera rotation under 2 degrees and make durations 30% longer.';
    if (n <= 60) return 'Balanced (' + n + '/100): use the storyboard as written.';
    if (n <= 85) return 'Expressive (' + n + '/100): up to 1.3 times the storyboarded travel and parallax with richer secondary motion; keep each entrance under 1.2 s.';
    return 'Cinematic (' + n + '/100): the fullest choreography the storyboard allows, still under 1.6 s per entrance and never delaying reading.';
  }
  function bullet(label, value) { return isStr(value) ? '- **' + label + ':** ' + value : ''; }
  function lines(a) { return a.filter(function (x) { return x !== '' && x != null; }).join('\n'); }
  function compile(e, uni, cfg) {
    var c = sanitize(e, cfg), u = uni || { name: e.universe, defaults: {} }, ud = u.defaults || {};
    var fw = FRAMEWORKS[c.framework], changed = changes(e, cfg);
    var sections = arr(e.sections).filter(function (s, i) { return c.exclude.indexOf(i) === -1; });
    var pal = arr(e.palette).map(function (p) { var v = c['c_' + p[0]] || p[2]; return '| ' + ROLE_LABEL[p[0]] + ' | ' + p[1] + ' | `' + v + '` | ' + (p[3] || '') + ' |'; });
    var status = e.status === 'prompt' ? 'Concept: Codely has not built this one yet, so you are the first implementation.' : 'Codely has a live demo of this blueprint; use it as a reference for feel, not as something to copy pixel for pixel.';
    var m = e.motion || {}, sc = e.scene, t = e.tech || {};
    var out = [];
    out.push('# ' + c.siteName + ' — ' + e.tagline);
    out.push('');
    out.push('> Codely 2050 implementation prompt, based on the "' + e.name + '" blueprint (' + u.name + ', v' + (e.version || 1) + ').');
    out.push('> Output: ' + fw.label + (c.styling === 'tailwind' ? ' with Tailwind CSS' : '') + '. ' + status);
    out.push('> AI coding tools differ. Review, run and test what you get.');
    out.push('');
    out.push('Act as a senior creative developer, motion designer and accessibility engineer. Build the complete website described below. Every item is a requirement unless it says optional. When requirements conflict, accessibility wins, then performance, then visual fidelity.');
    out.push('');
    out.push('## 1. Project overview');
    out.push(lines([bullet('Website name', c.siteName), bullet('Brand', c.brand || c.siteName), bullet('Purpose', c.purpose), bullet('Industry', c.industry), bullet('Target audience', c.audience),
      bullet('What it offers', c.description), bullet('Content tone', c.voice || ud.voice), bullet('Creative concept', e.concept), bullet('Intended experience', e.experience)]));
    out.push('');
    out.push('## 2. Signature mechanism: ' + e.signature.name);
    out.push(e.signature.how);
    out.push('Build this mechanism first as an isolated module with init, update and destroy, then compose the page around it. It is what makes the site distinctive, so do not replace it with a generic effect.');
    out.push('');
    out.push('## 3. Art direction');
    out.push(lines([bullet('Visual identity', e.identity || e.concept)]));
    out.push('- **Colour palette** (exact values; expose each as a CSS custom property):');
    out.push('');
    out.push('| Role | Name | Hex | Use |');
    out.push('|---|---|---|---|');
    out.push(pal.join('\n'));
    out.push('');
    var ty = e.type || {};
    out.push(lines([
      '- **Typography:** display `' + c.fontDisplay + '`, body `' + c.fontBody + '`' + (ty.mono ? ', utility `' + ty.mono + '`' : '') + '. ' + (ty.notes || '') + (c.fontDisplay !== ty.display || c.fontBody !== ty.body ? ' (Fonts changed by the user: keep the hierarchy and spacing described here, adjusted to the new faces.)' : ''),
      bullet('Layout philosophy', e.layout), bullet('Materials', e.materials || ud.materials), bullet('Lighting', e.lighting || ud.lighting),
      bullet('Atmosphere', e.atmosphere || ud.atmosphere), bullet('Image and asset direction', e.assets || ud.assets)]));
    out.push('');
    out.push('## 4. Website structure');
    out.push(lines([
      '- **Navigation:** ' + (c.nav === 'blueprint' ? e.nav : OPTIONS.nav[c.nav]),
      '- **Hero:** ' + (c.hero === 'blueprint' ? e.hero : OPTIONS.hero[c.hero] + ' Keep the content of the blueprint hero: ' + e.hero),
      '- **Page sequence:** ' + sections.map(function (s, i) { return (i + 1) + '. ' + s.name; }).join('; ') + '.',
      '- **Primary call to action:** ' + (c.cta ? '"' + c.cta + '". ' : '') + e.cta,
      '- **Footer:** ' + (c.footer === 'blueprint' ? e.footer : OPTIONS.footer[c.footer]),
      arr(e.routes).length ? '- **Additional routes:** ' + arr(e.routes).join('; ') : '- **Additional routes:** none required; a single page with anchor navigation is fine.']));
    out.push('');
    out.push('## 5. Section-by-section specification');
    sections.forEach(function (s, i) {
      out.push('');
      out.push('### 5.' + (i + 1) + ' ' + s.name);
      out.push(lines([bullet('Content', s.content), bullet('Layout', s.layout), bullet('Typography', s.type), bullet('Visual elements', s.visuals),
        bullet('Animation', c.scrollFx || !/scroll/i.test(s.motion || '') ? s.motion : (s.motion + ' (Scroll effects are off: trigger once when the section enters the viewport instead.)')),
        bullet('Interaction', s.interaction), bullet('Responsive', s.responsive || 'Stack to one column below 768 px and keep the reading order identical to the visual order.')]));
    });
    out.push('');
    out.push('## 6. Motion storyboard');
    out.push('');
    out.push('| Moment | Behaviour |');
    out.push('|---|---|');
    [['Page entrance', m.entrance], ['Hero', m.hero], ['Scroll', c.scrollFx ? m.scroll : 'Scroll-linked effects are off. Sections reveal once on entering the viewport with a 300 ms fade and 12 px rise.'],
      ['Camera', c.camera === 'blueprint' ? m.camera : OPTIONS.camera[c.camera]], ['Hover', (m.hover ? m.hover + ' ' : '') + OPTIONS.hover[c.hover]], ['Click and tap', m.click],
      ['Timing and easing', m.timing || ud.timing], ['Exit and route change', m.exit], ['Reduced motion', m.reduced + ' ' + OPTIONS.reduced[c.reduced]]
    ].forEach(function (row) { if (isStr(row[1])) out.push('| ' + row[0] + ' | ' + String(row[1]).replace(/\|/g, '/') + ' |'); });
    out.push('');
    out.push('Motion intensity: ' + intensityText(c.intensity) + (c.speed !== 1 ? ' Speed multiplier ' + c.speed + ' (divide every duration by it).' : ''));
    if (sc) {
      out.push('');
      out.push('## 7. 3D scene specification');
      out.push(lines([bullet('Geometry', sc.geometry), bullet('Camera position', sc.camera), bullet('Camera movement', c.camera === 'blueprint' ? sc.movement : OPTIONS.camera[c.camera]), bullet('Lighting', sc.lighting),
        bullet('Materials', sc.materials), bullet('Reflections', sc.reflections), bullet('Shadows', sc.shadows), bullet('Environment', sc.environment),
        bullet('Particles', sc.particles ? sc.particles + ' ' + OPTIONS.particles[c.particles] : ''), bullet('Interaction', sc.interaction), bullet('Performance fallback', sc.fallback || ud.fallback)]));
    }
    out.push('');
    out.push('## ' + (sc ? 8 : 7) + '. Technical implementation');
    out.push(lines(['- **Framework:** ' + fw.label + '.'].concat(fw.lines.map(function (l) { return '  - ' + l; })).concat([
      '- **Styling:** ' + STYLING[c.styling],
      bullet('Rendering technique', t.rendering),
      '- **Libraries:** ' + (arr(t.libraries).length ? arr(t.libraries).join(', ') + '. Install only what is listed.' : 'None required. Write the rendering and motion code directly; add a library only if it removes real complexity, and say why.'),
      bullet('Component architecture', t.components), bullet('State', t.state),
      '- **Quality tiers:** Performance, Balanced, Cinematic, Ultra. Default to ' + OPTIONS.quality[c.quality] + (c.mobileLight ? ', and Performance on phones and tablets. Keep phones lightweight: no post-processing, half resolution shaders, fewer particles.' : '.') + ' Performance keeps all content and interaction and lowers only visual fidelity.',
      bullet('Performance budget', t.budget)])));
    PERFORMANCE.forEach(function (p) { out.push('  - ' + p); });
    out.push('');
    var n = sc ? 9 : 8;
    out.push('## ' + n + '. Accessibility requirements');
    A11Y.concat(arr(e.a11y)).forEach(function (a) { out.push('- ' + a); });
    out.push('');
    out.push('## ' + (n + 1) + '. Output requirements');
    OUTPUT.forEach(function (o) { out.push('- ' + o); });
    out.push('');
    out.push('## ' + (n + 2) + '. Honesty rules');
    HONESTY.forEach(function (o) { out.push('- ' + o); });
    if (changed.length) {
      out.push('');
      out.push('## ' + (n + 3) + '. Customisation applied');
      out.push('These choices come from the person who customised this prompt and override the blueprint wherever they differ:');
      changed.forEach(function (x) { out.push('- ' + x); });
    }
    return out.join('\n').replace(/\n{3,}/g, '\n\n') + '\n';
  }
  /* Structured export of the same blueprint (Export JSON, Copy technical blueprint). */
  function blueprintJSON(e, uni, cfg) {
    var c = sanitize(e, cfg);
    var copy = JSON.parse(JSON.stringify(e));
    delete copy.review;
    copy.sections = arr(copy.sections).filter(function (s, i) { return c.exclude.indexOf(i) === -1; });
    copy.palette = arr(copy.palette).map(function (p) { return { role: p[0], name: p[1], hex: c['c_' + p[0]] || p[2], use: p[3] || '' }; });
    return { format: 'codely-2050-blueprint', version: 1, source: { id: e.id, name: e.name, universe: uni ? uni.name : e.universe, status: e.status, blueprintVersion: e.version || 1 }, customization: c, changes: changes(e, cfg), blueprint: copy };
  }

  /* ---------------- live demo documents ---------------- */
  function safeScript(s) { return String(s || '').replace(/<\/script/gi, '<\\/script'); }
  /* html: a complete demo document. opts: {kit (string), csp, bridge (string), config (liveConfig), comment} */
  function prepareDemo(html, opts) {
    opts = opts || {};
    var doc = String(html || '');
    var top = '';
    if (opts.csp) top += '<meta http-equiv="Content-Security-Policy" content="' + String(opts.csp).replace(/"/g, '&quot;') + '">\n';
    if (opts.bridge) top += '<script>' + safeScript(opts.bridge) + '<\/script>\n';
    var kit = '<script>' + safeScript(opts.kit || '') + (opts.config ? '\nwindow.C2050&&C2050.apply(' + JSON.stringify(opts.config).replace(/</g, '\\u003c') + ');' : '') + '<\/script>';
    if (/<script data-c2050-kit><\/script>/.test(doc)) doc = doc.replace(/<script data-c2050-kit><\/script>/, function () { return kit; });
    else top += kit + '\n';
    if (opts.comment) doc = doc.replace(/<!DOCTYPE html>/i, function (m) { return m + '\n<!-- ' + String(opts.comment).replace(/--/g, '-') + ' -->'; });
    var headAt = /<head[^>]*>/i.exec(doc);
    if (headAt) doc = doc.slice(0, headAt.index + headAt[0].length) + '\n' + top + doc.slice(headAt.index + headAt[0].length);
    else doc = top + doc;
    return doc;
  }
  /* Splits a demo document into {html, css, js} for the Codely Playground (kit prepended to js). */
  function splitDemo(html, kit) {
    var src = String(html || ''), css = [], js = [], links = [];
    var head = (/<head[^>]*>([\s\S]*?)<\/head>/i.exec(src) || [])[1] || '';
    var body = (/<body[^>]*>([\s\S]*)<\/body>/i.exec(src) || [])[1] || src;
    head.replace(/<link\b[^>]*rel=["']?stylesheet["']?[^>]*>/gi, function (m) { links.push(m); return ''; });
    (head + body).replace(/<style[^>]*>([\s\S]*?)<\/style>/gi, function (m, s) { css.push(s.trim()); return ''; });
    (head + body).replace(/<script(?![^>]*\bsrc=)(?![^>]*type=["']?application\/(?:ld\+)?json)([^>]*)>([\s\S]*?)<\/script>/gi, function (m, attrs, s) { if (!/data-c2050-kit/.test(attrs) && s.trim()) js.push(s.trim()); return ''; });
    var bodyHtml = body.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').trim();
    var bodyClass = (/<body[^>]*class=["']([^"']*)["']/i.exec(src) || [])[1];
    if (bodyClass) js.unshift('document.body.className+=' + JSON.stringify(' ' + bodyClass) + ';');
    return { html: (links.length ? links.join('\n') + '\n' : '') + bodyHtml, css: css.join('\n\n'), js: (kit ? kit + '\n' : '') + js.join('\n\n') };
  }

  /* ---------------- concept previews (prompt-only experiences) ---------------- */
  var SERIF = /serif|garamond|fraunces|playfair|newsreader|cormorant|instrument|gloock|lora|bodoni|didot|caslon|libre baskerville|spectral|crimson|eb /i;
  var MONO = /mono|code|courier|plex mono|space mono|silkscreen|press start|vt323/i;
  function fontStack(name) {
    if (MONO.test(name)) return "'" + name + "',ui-monospace,Menlo,monospace";
    if (SERIF.test(name) && !/sans/i.test(name)) return "'" + name + "',Georgia,'Times New Roman',serif";
    return "'" + name + "',Inter,system-ui,sans-serif";
  }
  function pc(rec, role, fb) { var p = arr(rec.palette).filter(function (x) { return x[0] === role; })[0]; return p ? (p.length > 2 ? p[2] : p[1]) : fb; }
  /* rec: an index record (or blueprint). Returns an SVG string, 800x500. Deterministic per id. */
  function conceptSVG(rec, motif) {
    var W = 800, H = 500, R = rng(hashStr(rec.id || rec.name)), r = function (a, b) { return a + R() * (b - a); };
    var bg = pc(rec, 'bg', '#151719'), ink = pc(rec, 'ink', '#F5F5F0'), ac = pc(rec, 'accent', '#B9F36B'), ac2 = pc(rec, 'accent2', ac), sf = pc(rec, 'surface', bg), mu = pc(rec, 'muted', ink);
    var font = fontStack(rec.display || (rec.type && rec.type.display) || 'Inter'), name = escXml(rec.name), id = 'c' + (hashStr(rec.id || rec.name) % 100000);
    var g = [], defs = [];
    defs.push('<linearGradient id="' + id + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + ac + '"/><stop offset="1" stop-color="' + ac2 + '"/></linearGradient>');
    defs.push('<radialGradient id="' + id + 'r" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="' + ac + '" stop-opacity=".55"/><stop offset="1" stop-color="' + ac + '" stop-opacity="0"/></radialGradient>');
    var i, x, y;
    switch (motif) {
      case 'cinematic':
        defs.push('<linearGradient id="' + id + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + ac + '" stop-opacity=".5"/><stop offset=".6" stop-color="' + ac + '" stop-opacity="0"/></linearGradient>');
        g.push('<polygon points="' + r(80, 260) + ',0 ' + r(300, 420) + ',0 ' + r(620, 800) + ',' + H + ' ' + r(260, 420) + ',' + H + '" fill="url(#' + id + 'b)"/>');
        g.push('<rect y="' + (H * 0.62).toFixed(0) + '" width="' + W + '" height="1" fill="' + mu + '" opacity=".5"/>');
        g.push('<rect width="' + W + '" height="58" fill="#000" opacity=".85"/><rect y="' + (H - 58) + '" width="' + W + '" height="58" fill="#000" opacity=".85"/>');
        g.push('<text x="48" y="' + (H - 96) + '" font-family="' + font + '" font-size="64" fill="' + ink + '" letter-spacing="2">' + name + '</text>');
        g.push('<text x="' + (W - 48) + '" y="38" text-anchor="end" font-family="ui-monospace,monospace" font-size="12" fill="' + mu + '" letter-spacing="3">CHAPTER 01 / 05</text>');
        break;
      case 'spatial':
        for (i = 0; i <= 12; i++) g.push('<line x1="' + (W / 2) + '" y1="' + (H * 0.55) + '" x2="' + (i * W / 12) + '" y2="' + H + '" stroke="' + mu + '" stroke-opacity=".25"/>');
        for (i = 0; i < 6; i++) { y = H * 0.55 + Math.pow(i / 6, 2) * H * 0.45; g.push('<line x1="0" x2="' + W + '" y1="' + y.toFixed(1) + '" y2="' + y.toFixed(1) + '" stroke="' + mu + '" stroke-opacity=".2"/>'); }
        for (i = 0; i < 5; i++) {
          x = 90 + i * 130 + r(-20, 20); y = r(90, 210); var w = r(110, 170), h = w * 0.7, sk = r(-14, 14);
          g.push('<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') skewY(' + sk.toFixed(1) + ')"><rect width="' + w.toFixed(0) + '" height="' + h.toFixed(0) + '" rx="10" fill="' + sf + '" fill-opacity=".85" stroke="' + (i === 2 ? ac : mu) + '" stroke-opacity="' + (i === 2 ? 1 : .4) + '"/><rect x="12" y="12" width="' + (w * 0.5).toFixed(0) + '" height="6" rx="3" fill="' + ink + '" opacity=".6"/><rect x="12" y="26" width="' + (w * 0.3).toFixed(0) + '" height="6" rx="3" fill="' + mu + '" opacity=".5"/></g>');
        }
        g.push('<text x="48" y="64" font-family="' + font + '" font-size="40" fill="' + ink + '">' + name + '</text>');
        break;
      case 'synthetic':
        for (i = 0; i < 26; i++) { x = r(0, W); y = r(0, H); var rad = r(8, 70); g.push('<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="' + rad.toFixed(0) + '" fill="' + (i % 3 ? ac : ac2) + '" fill-opacity="' + r(.08, .35).toFixed(2) + '" stroke="' + ink + '" stroke-opacity=".12"/>'); }
        for (i = 0; i < 7; i++) { x = r(100, 700); g.push('<path d="M' + x.toFixed(0) + ' ' + H + ' C' + (x + r(-80, 80)).toFixed(0) + ' ' + r(300, 400).toFixed(0) + ' ' + (x + r(-120, 120)).toFixed(0) + ' ' + r(150, 260).toFixed(0) + ' ' + (x + r(-160, 160)).toFixed(0) + ' ' + r(40, 140).toFixed(0) + '" stroke="' + ink + '" stroke-opacity=".35" fill="none" stroke-width="' + r(1, 3).toFixed(1) + '"/>'); }
        g.push('<text x="48" y="' + (H - 48) + '" font-family="' + font + '" font-size="56" fill="' + ink + '">' + name + '</text>');
        break;
      case 'liquid':
        for (i = 0; i < 9; i++) { y = 60 + i * 50 + r(-10, 10); g.push('<path d="M-20 ' + y.toFixed(0) + ' C 200 ' + (y - r(40, 120)).toFixed(0) + ', 520 ' + (y + r(40, 120)).toFixed(0) + ', 820 ' + (y - r(0, 60)).toFixed(0) + '" stroke="url(#' + id + 'a)" stroke-width="' + r(10, 34).toFixed(0) + '" fill="none" stroke-linecap="round" opacity="' + r(.25, .7).toFixed(2) + '"/>'); }
        g.push('<circle cx="' + r(520, 640).toFixed(0) + '" cy="' + r(180, 260).toFixed(0) + '" r="110" fill="url(#' + id + 'a)" opacity=".9"/><ellipse cx="560" cy="170" rx="40" ry="18" fill="#fff" opacity=".35"/>');
        g.push('<text x="48" y="' + (H - 56) + '" font-family="' + font + '" font-size="60" fill="' + ink + '">' + name + '</text>');
        break;
      case 'cosmic':
        for (i = 0; i < 160; i++) g.push('<circle cx="' + r(0, W).toFixed(0) + '" cy="' + r(0, H).toFixed(0) + '" r="' + r(.4, 1.6).toFixed(1) + '" fill="' + ink + '" opacity="' + r(.2, .9).toFixed(2) + '"/>');
        x = r(470, 580); y = r(200, 280);
        for (i = 1; i <= 4; i++) g.push('<ellipse cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="' + (70 + i * 52) + '" ry="' + (22 + i * 16) + '" fill="none" stroke="' + mu + '" stroke-opacity=".35" transform="rotate(-14 ' + x.toFixed(0) + ' ' + y.toFixed(0) + ')"/>');
        g.push('<circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="150" fill="url(#' + id + 'r)"/><circle cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" r="58" fill="' + sf + '" stroke="' + ac + '" stroke-width="2"/>');
        g.push('<text x="48" y="' + (H - 56) + '" font-family="' + font + '" font-size="54" fill="' + ink + '" letter-spacing="4">' + name + '</text>');
        break;
      case 'editorial':
        g.push('<text x="-8" y="210" font-family="' + font + '" font-size="210" font-weight="700" fill="' + ink + '" letter-spacing="-8">' + name + '</text>');
        for (i = 0; i < 3; i++) { x = 48 + i * 250; g.push('<rect x="' + x + '" y="270" width="' + r(150, 220).toFixed(0) + '" height="' + r(120, 180).toFixed(0) + '" fill="' + (i === 1 ? ac : sf) + '" opacity="' + (i === 1 ? .9 : 1) + '"/>'); for (var k = 0; k < 5; k++) g.push('<rect x="' + x + '" y="' + (460 + k * 9 - 40) + '" width="' + r(120, 200).toFixed(0) + '" height="3" fill="' + mu + '" opacity=".6"/>'); }
        g.push('<line x1="48" x2="' + (W - 48) + '" y1="250" y2="250" stroke="' + ink + '"/>');
        break;
      case 'machine':
        var pts = [];
        for (i = 0; i < 34; i++) pts.push([r(40, W - 40), r(40, H - 40)]);
        pts.forEach(function (p, a) { pts.forEach(function (q, b) { if (b > a && Math.hypot(p[0] - q[0], p[1] - q[1]) < 140) g.push('<line x1="' + p[0].toFixed(0) + '" y1="' + p[1].toFixed(0) + '" x2="' + q[0].toFixed(0) + '" y2="' + q[1].toFixed(0) + '" stroke="' + mu + '" stroke-opacity=".35"/>'); }); });
        pts.forEach(function (p, a) { g.push('<circle cx="' + p[0].toFixed(0) + '" cy="' + p[1].toFixed(0) + '" r="' + (a % 7 ? 3 : 7) + '" fill="' + (a % 7 ? ink : ac) + '"/>'); });
        g.push('<rect x="40" y="40" width="300" height="70" fill="' + bg + '" opacity=".85"/><text x="56" y="92" font-family="' + font + '" font-size="44" fill="' + ink + '">' + name + '</text>');
        break;
      case 'minimal':
        x = r(440, 560);
        g.push('<polygon points="' + x + ',' + 380 + ' ' + (x + 90) + ',' + 380 + ' ' + (x + 330) + ',' + 470 + ' ' + (x + 240) + ',470" fill="' + ink + '" opacity=".08"/>');
        g.push('<rect x="' + x + '" y="110" width="90" height="270" fill="' + sf + '" stroke="' + mu + '" stroke-opacity=".3"/><rect x="' + x + '" y="110" width="22" height="270" fill="' + ac + '" opacity=".55"/>');
        g.push('<line x1="0" x2="' + W + '" y1="380" y2="380" stroke="' + mu + '" stroke-opacity=".4"/>');
        g.push('<text x="56" y="140" font-family="' + font + '" font-size="34" fill="' + ink + '" letter-spacing="6">' + name + '</text><rect x="56" y="160" width="40" height="2" fill="' + ac + '"/>');
        break;
      case 'dreamscape':
        defs.push('<linearGradient id="' + id + 's" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + ac2 + '" stop-opacity=".55"/><stop offset="1" stop-color="' + bg + '" stop-opacity="0"/></linearGradient>');
        g.push('<rect width="' + W + '" height="' + H + '" fill="url(#' + id + 's)"/>');
        for (i = 0; i < 4; i++) { x = r(80, 700); y = r(120, 360); var s = r(.6, 1.3); g.push('<g transform="translate(' + x.toFixed(0) + ' ' + y.toFixed(0) + ') scale(' + s.toFixed(2) + ')"><ellipse rx="70" ry="14" fill="' + sf + '"/><polygon points="-66,2 66,2 8,90 -10,70" fill="' + ac + '" opacity=".8"/><path d="M-20 -10 v-40 a20 20 0 0 1 40 0 v40" fill="none" stroke="' + ink + '" stroke-opacity=".7" stroke-width="3"/></g>'); }
        g.push('<text x="48" y="80" font-family="' + font + '" font-size="48" fill="' + ink + '">' + name + '</text>');
        break;
      case 'nostalgia':
        for (i = 0; i < 40; i++) for (var j = 0; j < 24; j++) if (R() < 0.12) g.push('<rect x="' + (i * 20) + '" y="' + (j * 21) + '" width="18" height="18" fill="' + (R() < .5 ? ac : ac2) + '" opacity="' + r(.15, .6).toFixed(2) + '"/>');
        for (i = 0; i < H; i += 4) g.push('<rect y="' + i + '" width="' + W + '" height="1" fill="#000" opacity=".18"/>');
        g.push('<rect x="24" y="24" width="' + (W - 48) + '" height="' + (H - 48) + '" rx="36" fill="none" stroke="' + ink + '" stroke-opacity=".4" stroke-width="3"/>');
        g.push('<text x="64" y="' + (H - 72) + '" font-family="ui-monospace,Menlo,monospace" font-size="56" fill="' + ink + '" letter-spacing="2">' + name + '</text>');
        break;
      default:
        g.push('<circle cx="560" cy="230" r="170" fill="url(#' + id + 'r)"/><text x="48" y="' + (H - 56) + '" font-family="' + font + '" font-size="56" fill="' + ink + '">' + name + '</text>');
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Concept preview of ' + name + ', not a working site"><defs>' + defs.join('') + '</defs><rect width="' + W + '" height="' + H + '" fill="' + bg + '"/>' + g.join('') + '</svg>';
  }

  /* ---------------- Experience Director (rules-based) ---------------- */
  /* brief: {purpose, industry, audience, emotion, tone, keywords, mobileLight, render} -> [{rec, score, reasons}] */
  function recommend(index, brief, universes) {
    brief = brief || {};
    var kw = words([brief.keywords, brief.emotion, brief.audience, brief.purpose, brief.industry].join(' '));
    var res = arr(index).map(function (r) {
      var s = 0, why = [], hay = haystack(r, universeOf(universes, r.universe));
      if (brief.industry && r.industry === brief.industry) { s += 4; why.push('made for ' + r.industry.toLowerCase()); }
      if (brief.purpose && r.purpose === brief.purpose) { s += 3; why.push('built as a ' + r.purpose.toLowerCase()); }
      if (brief.tone && r.tone === brief.tone) { s += 2; why.push(r.tone + ' aesthetic'); }
      if (brief.emotion && arr(r.mood).indexOf(brief.emotion) !== -1) { s += 3; why.push('feels ' + brief.emotion); }
      if (brief.universe && r.universe === brief.universe) { s += 2; why.push('from the universe you picked'); }
      if (brief.render && arr(r.render).indexOf(brief.render) !== -1) { s += 1; why.push('uses ' + (RENDER_LABEL[brief.render] || brief.render)); }
      var hits = kw.filter(function (w) { return hay.indexOf(w) !== -1; });
      if (hits.length) { s += Math.min(4, hits.length); why.push('matches "' + hits.slice(0, 3).join('", "') + '"'); }
      if (brief.mobileLight && r.perf === 'heavy') { s -= 3; why.push('heavy on phones: the prompt keeps it light'); }
      if (brief.mobileLight && r.perf === 'light') s += 1;
      if (r.hasDemo) s += 0.5;
      return { rec: r, score: s, reasons: why };
    }).filter(function (x) { return x.score > 0.5; });
    res.sort(function (a, b) { return b.score - a.score || (a.rec.name < b.rec.name ? -1 : 1); });
    return res;
  }

  return {
    ROLES: ROLES, ROLE_LABEL: ROLE_LABEL, STATUS: STATUS, COMPLEXITY: COMPLEXITY, RENDER: RENDER, RENDER_LABEL: RENDER_LABEL, TONES: TONES, PERF: PERF, INTERACT: INTERACT,
    FRAMEWORKS: FRAMEWORKS, STYLING: STYLING, OPTIONS: OPTIONS, A11Y: A11Y, PERFORMANCE: PERFORMANCE, OUTPUT: OUTPUT, HONESTY: HONESTY,
    validate: validate, summary: summary, applyIdentity: applyIdentity, search: search, facets: facets, defaults: defaults, sanitize: sanitize, changes: changes, liveConfig: liveConfig,
    compile: compile, blueprintJSON: blueprintJSON, prepareDemo: prepareDemo, splitDemo: splitDemo, conceptSVG: conceptSVG, recommend: recommend,
    titleCase: titleCase, hashStr: hashStr
  };
});
