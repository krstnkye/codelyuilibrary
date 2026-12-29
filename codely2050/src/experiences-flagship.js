/* Codely 2050 — Flagship experience blueprints (the 9 that get live demos).
   Each blueprint is a full structured prompt: concept, palette, type, sections,
   motion storyboard, 3D scene (when applicable), tech spec and review placeholder. */
(function () {
  'use strict';

  /* helper: register one experience */
  function reg(e) { (window.C2050_EXPERIENCES = window.C2050_EXPERIENCES || []).push(e); }

  /* Live-demo review records. Gates come from tools/c2050-demo-check.js (browser, Codely sandbox CSP);
     the score is the share of those automated gates that passed. Status stays 'demo' (not 'validated')
     until Agent 03 accepts the demos independently. */
  function review(gates, date) {
    var k = Object.keys(gates), ok = k.filter(function (x) { return gates[x] === 'pass'; }).length;
    return { score: Math.round(ok / k.length * 100), gates: gates, method: 'tools/c2050-demo-check.js', reviewedAt: date, reviewer: 'Automated gates (Claude 02); independent acceptance pending' };
  }
  var BASE_GATES = { loads: 'pass', network: 'pass', pauseControl: 'pass', liveConfig: 'pass', names: 'pass', cleanup: 'pass', mobile360: 'pass', reducedMotion: 'pass' };
  function gatesWith(extra) { var g = {}, k; for (k in BASE_GATES) g[k] = BASE_GATES[k]; for (k in extra || {}) g[k] = extra[k]; return g; }
  var REVIEW_ECHO = review(gatesWith({ audioControls: 'pass' }), '2026-12-21');
  var REVIEW_MONOLITH = review(gatesWith(), '2026-12-21');
  var REVIEW_CHRONOS = review(gatesWith(), '2026-12-21');

  /* ───────────────────────────────────────────────
     1. AETHER — Cinematic Realities
     Raymarched iridescent SDF orb on a pearl background
     ─────────────────────────────────────────────── */
  reg({
    id: 'aether',
    name: 'AETHER',
    tagline: 'An iridescent sphere that breathes with light — scroll and it dissolves into the page.',
    universe: 'cinematic-realities',
    industry: 'luxury',
    purpose: 'brand',
    audience: 'Design-aware consumers and creative directors browsing high-end brand identities.',
    concept: 'A single iridescent SDF sphere floats on a warm pearl field. As the visitor scrolls, the sphere deforms, splits and reforms around the page sections, its surface reflecting the palette of each chapter. The feeling is calm yet alive — breathing light.',
    experience: 'Quiet awe followed by curiosity. Each scroll step reveals a new refraction, inviting exploration without pressure.',
    signature: { name: 'Iridescent SDF Orb', how: 'A raymarched signed-distance-field sphere in a full-screen WebGL canvas. The surface uses a thin-film interference colour model keyed to the view angle and scroll position. On scroll, the SDF morphs via smooth-union and smooth-subtraction operations, creating organic splits and merges. The orb\'s colour shifts to match each section\'s accent palette using uniform interpolation.' },
    identity: 'Refined, light and precious — pearl, opal and morning light.',
    tone: 'light',
    mood: ['serene', 'luxurious', 'contemplative'],
    paletteTag: 'pearl-iridescent',
    palette: [
      ['bg',      'Pearl',         '#F5F0EB', 'Warm off-white field'],
      ['surface', 'Soft Linen',    '#EDE7DF', 'Card and section backgrounds'],
      ['ink',     'Warm Charcoal', '#2C2824', 'Body text and headings'],
      ['muted',   'Warm Grey',     '#8A8078', 'Secondary text and captions'],
      ['accent',  'Opal Rose',     '#D4A0A0', 'Primary accent, CTA highlights'],
      ['accent2', 'Opal Blue',     '#A0BCD4', 'Secondary accent, orb reflections']
    ],
    type: { display: 'Fraunces', body: 'Inter', mono: 'JetBrains Mono', notes: 'Fraunces optical-size axis for headlines (opsz 72); Inter for running text at 16/26.' },
    layout: 'Single-column, centred, generous vertical rhythm (clamp 4–8 rem between sections). The orb canvas is position:fixed behind the content.',
    materials: 'The page itself is flat and typographic; all visual richness lives in the WebGL orb.',
    nav: 'A minimal top bar: wordmark left, three section links right, collapsing to a full-screen overlay menu below 768 px.',
    hero: 'The orb fills 80 vh behind a centred headline and a single tagline. A gentle down-arrow pulses below.',
    cta: '"Explore the Collection" — a pill button in Opal Rose with a hover glow.',
    footer: 'Wordmark, three links and a legal line on a linen background.',
    routes: [],
    sections: [
      { name: 'Hero', content: 'Brand name, tagline and a single action.', layout: 'Centred overlay on the orb canvas.', visuals: 'The orb at rest, slowly rotating.', motion: 'Headline fades in over 1 s; orb rotation is continuous at 0.3 rpm.', interaction: 'Mouse gently tilts the orb (gyroscope on mobile).', responsive: 'Orb scales to 60 vmin; headline clamps between 2.5 and 5 rem.' },
      { name: 'Philosophy', content: 'Two paragraphs on the brand\'s ethos, with a pull quote.', layout: 'Narrow text column (max 38 rem) centred.', visuals: 'The orb deforms into a wide lens shape behind the text, tinting rose.', motion: 'Scroll-linked morph over 300 vh; text paragraphs fade in staggered.', interaction: 'None beyond scroll.', responsive: 'Single column, font size scales down, orb simplifies to a gradient on low-end devices.' },
      { name: 'Collection', content: 'A grid of four product cards with image, name and price placeholder.', layout: '2 × 2 grid (single column on phones), gap 2 rem.', visuals: 'The orb splits into four smaller spheres behind each card, each tinted to its product image.', motion: 'Cards rise 20 px and fade in staggered (100 ms apart). Orb split animates over 0.8 s.', interaction: 'Hover lifts card 4 px with a shadow; the matching sphere pulses.', responsive: 'Stack to one column; spheres become subtle gradient circles behind each card.' },
      { name: 'Craft', content: 'Short paragraph on materials and process, with a looping macro video or animation.', layout: 'Text left (5 col), video right (7 col), reversing on even sections.', visuals: 'The orb reforms and rotates slowly, now with a subtle noise displacement.', motion: 'Cross-fade text and video on entering viewport.', interaction: 'Video autoplays muted; tap to unmute with a visible control.', responsive: 'Stack; video fills width, text below.' },
      { name: 'Testimonial', content: 'One pull-quote with attribution placeholder.', layout: 'Full-width pale surface band, centred quote.', visuals: 'Orb settles into a calm sphere, nearly transparent, pulsing gently.', motion: 'Quote types in one character at a time (skippable with a tap).', interaction: 'Tap skips the type animation.', responsive: 'Quote font clamps to 1.5–2.5 rem.' },
      { name: 'Contact', content: 'Email field, one-line message and submit — purely decorative (no real backend).', layout: 'Narrow column, centred, above the footer.', visuals: 'Orb dissolves into tiny particles that drift upward and fade.', motion: 'Particles drift over 4 s on entering viewport.', interaction: 'Focus on the input brightens nearby particles.', responsive: 'Full width with generous padding.' }
    ],
    motion: {
      entrance: 'Orb fades in from transparent over 1.2 s while scaling from 0.9 to 1.',
      hero: 'Continuous slow rotation (0.3 rpm) with mouse-tilt parallax (max 8 degrees).',
      scroll: 'Scroll position drives SDF morph uniforms and palette-tint uniforms.',
      camera: 'Subtle dolly: the virtual camera moves 5% closer on the first 50 vh of scroll.',
      hover: 'Product cards lift 4 px; associated orb sphere pulses.',
      click: 'CTA button ripple.',
      timing: 'Critically damped spring for morph transitions; CSS ease-out for text.',
      exit: 'Orb particles drift up and fade over 2 s.',
      reduced: 'Orb is static at its rest position with no rotation, morph or particles. Sections appear instantly with no fade.'
    },
    scene: {
      geometry: 'Single SDF sphere (radius 1 in normalised coords); smooth-union and subtraction for morph.',
      camera: 'Perspective camera at z = 3, FOV 45 degrees.',
      movement: 'Dolly z ± 0.15 linked to scroll; mouse tilt ± 8 degrees.',
      lighting: 'One directional key light (warm white) and an ambient hemisphere (pearl/sky).',
      materials: 'Thin-film interference: surface normal dot view angle maps to a rainbow ramp texture, blended with the section palette accent.',
      reflections: 'Environment map sampled from a 64 px cube of the palette gradient.',
      shadows: 'None — the orb floats on a bright field.',
      environment: 'Solid pearl background (bg colour).',
      particles: 'Only in the exit section: 200–400 small spheres drift upward.',
      interaction: 'Mouse position passed as a uniform; scroll progress as another.',
      fallback: 'Replace the WebGL canvas with a CSS radial-gradient orb and animate its colours with CSS transitions.'
    },
    tech: { rendering: 'Full-screen WebGL 2 fragment shader (raymarching). No libraries needed; the shader is fewer than 200 lines.', libraries: [], components: 'orb.js (shader + uniforms), sections.js (intersection observers), ui.js (nav, reduced-motion toggle).', state: 'Scroll position and section index drive all uniforms.', budget: 'Under 100 KB total (HTML + CSS + JS + shader); Google Fonts loaded async.' },
    render: ['webgl'],
    is3D: true,
    complexity: 'advanced',
    interactivity: 'interactive',
    perf: 'medium',
    a11y: ['Orb is aria-hidden; all content is in HTML text above it.', 'Scroll-linked morph degrades to static orb with prefers-reduced-motion.'],
    tags: ['webgl', 'raymarching', 'sdf', 'iridescent', 'luxury', 'brand', 'light-theme', 'scroll-driven'],
    status: 'prompt',
    experimental: false,
    related: { experiences: ['monolith', 'neural-bloom'], components: [] },
    version: 1,
    addedAt: '2026-12-09',
    featured: true
  });

  /* ───────────────────────────────────────────────
     2. MONOLITH — Beyond Minimalism
     Raymarched brutalist monolith, sun/time-of-day on scroll
     ─────────────────────────────────────────────── */
  reg({
    id: 'monolith',
    name: 'MONOLITH',
    tagline: 'A single stone slab stands in a desert. Scroll, and the sun crosses the sky.',
    universe: 'beyond-minimalism',
    industry: 'architecture',
    purpose: 'portfolio',
    audience: 'Architecture studios and furniture designers seeking a portfolio presence that shows restraint and confidence.',
    concept: 'One brutalist monolith rendered in a WebGL desert. Scrolling moves the sun across the sky: dawn, midday, golden hour, night. Each scroll chapter changes the light, the shadow and the mood. Text floats beside the slab. The page is a sundial.',
    experience: 'Meditative focus. The visitor controls time itself, watching light and shadow reveal form.',
    signature: { name: 'Solar Monolith', how: 'A raymarched rectangular SDF box on a ground plane. A single directional light (the sun) orbits from east to west based on scroll position. Soft shadows are computed with SDF shadow marching. The sky is a procedural gradient that shifts from predawn indigo through warm noon to amber sunset to starlit navy. Ground contact shadows sharpen and lengthen as the sun angle changes.' },
    tone: 'light',
    mood: ['contemplative', 'monumental', 'serene'],
    paletteTag: 'desert-mineral',
    palette: [
      ['bg',      'Desert Sand',    '#E8DFD0', 'Warm neutral ground'],
      ['surface', 'Warm Stone',     '#D9CEBD', 'Card backgrounds and bands'],
      ['ink',     'Raw Umber',      '#3D3328', 'Text and headings'],
      ['muted',   'Sandstone',      '#9B8E7B', 'Secondary text'],
      ['accent',  'Terracotta',     '#C2654A', 'Accent and CTA'],
      ['accent2', 'Burnt Sienna',   '#A0522D', 'Hover states and details']
    ],
    type: { display: 'DM Serif Display', body: 'Inter', mono: null, notes: 'DM Serif Display for large headlines; Inter for body. Generous letter-spacing on caps headings.' },
    layout: 'Single-column, wide margins (12–20 vw on desktop). The monolith canvas is position:fixed; text sections scroll over it.',
    nav: 'Wordmark top-left, one "Contact" link top-right, both in small caps. No hamburger; the page is one scroll.',
    hero: 'Full-viewport monolith at dawn. The studio name appears bottom-left in large serif type after a 1 s fade.',
    cta: '"View Projects" — an underlined text link, no button chrome.',
    footer: 'Studio name, city, email and a copyright line, set in small type on stone.',
    routes: [],
    sections: [
      { name: 'Dawn', content: 'Studio name, tagline: "Form follows light."', layout: 'Centred overlay, bottom-left on desktop.', visuals: 'Monolith in pre-dawn indigo, long horizontal shadow.', motion: 'Title fades up over 1 s.', interaction: 'None.', responsive: 'Title at 2 rem, centred.' },
      { name: 'Projects', content: 'Four project cards: image placeholder, name, year.', layout: 'Stacked cards, offset alternately left and right of centre.', visuals: 'Sun at 10 o\'clock, warm light, medium shadow.', motion: 'Cards fade in staggered (150 ms). Sun moves with scroll.', interaction: 'Hover dims other cards to 60% opacity.', responsive: 'Cards full-width, no offset.' },
      { name: 'Process', content: 'Three short paragraphs: Concept, Material, Light.', layout: 'Narrow centred column (32 rem).', visuals: 'Sun at noon, shortest shadow, brightest stone.', motion: 'Paragraphs rise 12 px and fade in on viewport enter.', interaction: 'None.', responsive: 'Same column, smaller font.' },
      { name: 'Detail', content: 'One large image placeholder with a caption.', layout: 'Full-bleed image with text overlay at bottom.', visuals: 'Sun at 2 o\'clock, shadow lengthening.', motion: 'Image scales from 1.02 to 1 on enter.', interaction: 'None.', responsive: 'Image 100vw, caption below.' },
      { name: 'Golden Hour', content: 'A pull-quote about the relationship between architecture and light.', layout: 'Centred serif text, large (clamp 1.8–3 rem).', visuals: 'Sunset amber light, long dramatic shadow.', motion: 'Quote fades in word-by-word (40 ms per word, skippable).', interaction: 'Tap to complete instantly.', responsive: 'Font scales down; still centred.' },
      { name: 'Contact', content: 'Email address and city. No form.', layout: 'Centred small type above footer.', visuals: 'Night sky with stars; monolith in silhouette.', motion: 'Stars fade in over 2 s.', interaction: 'Email is a mailto link.', responsive: 'Same.' }
    ],
    motion: {
      entrance: 'Monolith fades from black over 1.5 s as the sky lightens to dawn.',
      hero: 'Sun at 7 o\'clock (east), casting a long shadow.',
      scroll: 'Scroll progress (0–1) maps to sun angle (east → overhead → west → below horizon). Sky gradient and shadow update continuously.',
      camera: 'Static — no camera movement. Depth comes from light and shadow only.',
      hover: 'Project cards: others dim. CTA underline extends.',
      click: 'None.',
      timing: 'All transitions ease-out 0.3–0.6 s. Sun interpolation is linear with scroll.',
      exit: 'Sun sets fully; stars appear; monolith silhouettes.',
      reduced: 'Show the golden-hour state as a static image. No sun animation. Sections appear instantly.'
    },
    scene: {
      geometry: 'SDF box (1 × 3 × 0.6) on an infinite ground plane.',
      camera: 'Perspective at z = 5, slightly below eye level (y = 0.8), FOV 50.',
      movement: 'None — the camera is fixed.',
      lighting: 'One directional sun light; colour and angle from scroll-driven uniforms. Ambient sky hemisphere.',
      materials: 'Stone: diffuse Lambert with subtle noise for grain. Ground: slightly darker diffuse.',
      reflections: 'None.',
      shadows: 'SDF soft shadows: penumbra factor 8–16 from the sun direction.',
      environment: 'Procedural sky gradient (time-of-day palette array interpolated by scroll).',
      particles: 'None.',
      interaction: 'Scroll only.',
      fallback: 'Six still images (one per time-of-day) cross-faded by scroll position.'
    },
    tech: { rendering: 'Full-screen WebGL 2 fragment shader. Under 180 lines of GLSL.', libraries: [], components: 'monolith.js (shader), time.js (scroll-to-sun mapping), ui.js.', state: 'Scroll position is the only state.', budget: 'Under 80 KB total.' },
    render: ['webgl'],
    is3D: true,
    complexity: 'advanced',
    interactivity: 'ambient',
    perf: 'medium',
    a11y: ['Canvas is aria-hidden; all project info is in real HTML.', 'Scroll-linked sun replaced with static golden-hour image under reduced motion.'],
    tags: ['webgl', 'raymarching', 'brutalist', 'architecture', 'portfolio', 'light-theme', 'scroll-driven', 'minimalist'],
    status: 'demo',
    demo: { file: 'demos/monolith.html', live: ['colors', 'siteName', 'quality'], notes: 'Live demo renders the scene with Canvas 2D (shaded faces, projected shadow, stars), not the raymarched WebGL described in the blueprint, so it runs on every device and only redraws when the time changes. Scroll or the Time slider moves the sun.' },
    review: REVIEW_MONOLITH,
    experimental: false,
    related: { experiences: ['aether', 'chronos'], components: [] },
    version: 1,
    addedAt: '2026-12-09',
    featured: true
  });

  /* ───────────────────────────────────────────────
     3. EVENT HORIZON — Cosmic Architecture
     Black-hole gravitational lensing shader
     ─────────────────────────────────────────────── */
  reg({
    id: 'event-horizon',
    name: 'EVENT HORIZON',
    tagline: 'A black hole bends light and text alike. Scroll closer — if you dare.',
    universe: 'cosmic-architecture',
    industry: 'science',
    purpose: 'editorial',
    audience: 'Science communicators, space agencies and educators building immersive explainers.',
    concept: 'A gravitational lensing shader warps a star field around a central black hole. As the visitor scrolls, the camera spirals closer. Text sections appear on floating cards that distort near the event horizon. The feeling is awe and vertigo.',
    experience: 'The thrill of falling toward something irresistible, with just enough information to understand what you are seeing.',
    signature: { name: 'Gravitational Lens', how: 'A full-screen WebGL fragment shader renders a procedural star field. Each star ray is bent around a central mass using a simplified Schwarzschild metric approximation (ray deflection ∝ 1/impact parameter). Scroll position moves the virtual camera along a logarithmic spiral toward the centre. An accretion disk (a thin torus of orange–white noise) orbits the singularity. Doppler shifting tints the approaching side blue and the receding side red.' },
    tone: 'dark',
    mood: ['awe', 'dramatic', 'intellectual'],
    paletteTag: 'deep-space',
    palette: [
      ['bg',      'Void',          '#08080C', 'Near-black background'],
      ['surface', 'Deep Space',    '#12121A', 'Card and panel backgrounds'],
      ['ink',     'Star White',    '#E8E6E1', 'Text'],
      ['muted',   'Nebula Grey',   '#6B6878', 'Secondary text'],
      ['accent',  'Accretion',     '#FF8844', 'Warm accent, accretion disk highlights'],
      ['accent2', 'Doppler Blue',  '#4488FF', 'Cool accent, lensed star highlights']
    ],
    type: { display: 'Cormorant Garamond', body: 'IBM Plex Sans', mono: 'IBM Plex Mono', notes: 'Cormorant Garamond in italic for large display; IBM Plex Sans for body; Mono for data captions.' },
    layout: 'Full-screen shader canvas behind floating card sections. Cards are 32 rem max, translucent dark surface with a bright border on accent.',
    nav: 'Hidden on first load; a floating "chapters" button top-right reveals a side index.',
    hero: 'Full-viewport black hole with the title "EVENT HORIZON" in large Cormorant italic, slightly warped by the lens shader near the centre.',
    cta: '"Begin descent" — a text link with a down-arrow icon, triggering smooth scroll to the first chapter.',
    footer: 'Minimal: "Data: ESA/Hubble (simulated)" disclaimer and a credits link.',
    routes: [],
    sections: [
      { name: 'Hero — The Void', content: 'Title and tagline over the black hole.', layout: 'Centred overlay, vertically centred.', visuals: 'Full lensing effect, accretion disk slowly rotating.', motion: 'Title fades in over 1.5 s; stars drift.', interaction: 'Mouse tilts the star field parallax by ±3 degrees.', responsive: 'Title clamps to 2–4.5 rem; shader resolution halved on phones.' },
      { name: 'What is a Black Hole?', content: 'Three paragraphs explaining event horizons, singularities and lensing in plain language.', layout: 'Floating card, left-aligned at 20% from left, 60% down.', visuals: 'Camera begins spiralling closer; lensing intensifies.', motion: 'Card slides in from left over 0.6 s.', interaction: 'Scroll controls spiral progress.', responsive: 'Card full-width with padding.' },
      { name: 'Accretion', content: 'Short paragraph on accretion disks, with inline data: temperature, speed, luminosity placeholders.', layout: 'Card centre-right.', visuals: 'Accretion disk dominates; Doppler shift visible.', motion: 'Data numbers count up on enter.', interaction: 'Hover on a data point highlights the matching disk region.', responsive: 'Data stacks vertically.' },
      { name: 'Lensing', content: 'Diagram-style explanation: a labelled overlay showing light paths bending around the mass.', layout: 'Full-width translucent overlay.', visuals: 'Thin SVG light-path lines overlaid on the shader, bending with the actual lens math.', motion: 'Lines draw on (stroke-dashoffset) over 1.2 s.', interaction: 'None.', responsive: 'Lines simplified to three paths on small screens.' },
      { name: 'The Descent', content: 'One line: "Beyond this point, nothing returns."', layout: 'Centred, large italic display type.', visuals: 'Camera very close to the event horizon; extreme lensing, stars streaking.', motion: 'Text types in slowly. Screen vibrates subtly (CSS translate noise ±1 px for 0.5 s, then calm).', interaction: 'None.', responsive: 'Same.' },
      { name: 'Credits', content: 'Attribution, data sources, rendering notes.', layout: 'Narrow column, centred, over a faded shader.', visuals: 'Shader fades to near-black; a few stars remain.', motion: 'Fade in over 0.8 s.', interaction: 'None.', responsive: 'Same.' }
    ],
    motion: {
      entrance: 'Stars fade in from pure black over 2 s; accretion disk begins rotating.',
      hero: 'Continuous slow accretion-disk rotation (2 rpm). Parallax on mouse.',
      scroll: 'Camera spirals inward on a logarithmic path. Lensing distortion increases.',
      camera: 'Logarithmic spiral: starts at distance 10, ends at ~1.5 (just outside the event horizon).',
      hover: 'Cards brighten border. Data highlights disk region.',
      click: '"Begin descent" triggers smooth scroll.',
      timing: 'Scroll interpolation with critically damped spring for momentum. Card transitions ease-out 0.5 s.',
      exit: 'Shader fades to black.',
      reduced: 'Show a static star field image with the accretion disk. No spiral, no lensing animation. Sections appear instantly.'
    },
    scene: {
      geometry: 'No explicit geometry — pure raymarched space with an implicit sphere (the event horizon) and a torus (accretion disk).',
      camera: 'Virtual camera on a spiral path, FOV 60.',
      movement: 'Scroll-driven spiral inward.',
      lighting: 'Stars are point emitters. Accretion disk self-illuminates. No external light.',
      materials: 'Stars: white dots with bloom. Disk: noise-based emission with Doppler colour shift.',
      reflections: 'None.',
      shadows: 'The event horizon casts a "shadow" — it absorbs all light rays that pass within its radius.',
      environment: 'Procedural star field (pseudo-random dots based on ray direction hash).',
      particles: 'None (stars are shader-based, not particles).',
      interaction: 'Mouse tilt and scroll spiral.',
      fallback: 'A layered CSS radial-gradient black hole with star-dot pseudo-elements and CSS rotation on the disk.'
    },
    tech: { rendering: 'WebGL 2 fragment shader. Gravitational lensing via ray deflection formula. About 250 lines of GLSL.', libraries: [], components: 'blackhole.js (shader + camera spiral), cards.js (intersection + position), ui.js.', state: 'Scroll position drives camera distance and angle.', budget: 'Under 120 KB.' },
    render: ['webgl'],
    is3D: true,
    complexity: 'experimental',
    interactivity: 'interactive',
    perf: 'heavy',
    a11y: ['Shader is aria-hidden; all science content is in HTML cards.', 'Screen vibration respects reduced motion (removed entirely).', 'Cards have sufficient contrast against the dark shader via solid backgrounds.'],
    tags: ['webgl', 'raymarching', 'space', 'science', 'editorial', 'dark-theme', 'scroll-driven', 'physics'],
    status: 'prompt',
    experimental: false,
    related: { experiences: ['chronos', 'aether'], components: [] },
    version: 1,
    addedAt: '2026-12-09',
    featured: true
  });

  /* ───────────────────────────────────────────────
     4. BIOFORM — Synthetic Life
     CPU Gray-Scott reaction-diffusion
     ─────────────────────────────────────────────── */
  reg({
    id: 'bioform',
    name: 'BIOFORM',
    tagline: 'Touch the screen and watch life bloom — a reaction-diffusion organism that responds to you.',
    universe: 'synthetic-life',
    industry: 'biotech',
    purpose: 'product',
    audience: 'Biotech startups and research labs presenting work at the intersection of biology and technology.',
    concept: 'A Canvas 2D Gray-Scott reaction-diffusion simulation fills the background. The visitor\'s pointer seeds new growth; the organism spreads, branches and finds equilibrium. Sections float above on translucent cards. The palette is bone, moss and coral — scientific yet warm.',
    experience: 'The wonder of watching something grow from your touch, as if the screen were alive.',
    signature: { name: 'Living Surface', how: 'A Gray-Scott reaction-diffusion system running on a 2D canvas at half resolution. Two chemical concentrations (U, V) are updated each frame using the standard feed/kill parameters (F ≈ 0.055, k ≈ 0.062 for coral growth). The visitor\'s pointer seeds chemical V in a 20 px radius. The simulation runs 4–8 steps per frame for visible growth speed. Colour mapping: U concentration maps from bone (high) through moss (mid) to coral (low V means coral tips).' },
    tone: 'light',
    mood: ['organic', 'curious', 'warm'],
    paletteTag: 'bio-mineral',
    palette: [
      ['bg',      'Bone',         '#F0EBE3', 'Base field'],
      ['surface', 'Parchment',    '#E5DFD5', 'Card backgrounds'],
      ['ink',     'Deep Moss',    '#2A3A2A', 'Text'],
      ['muted',   'Lichen',       '#7A8A72', 'Secondary text'],
      ['accent',  'Coral',        '#D4654A', 'Accent and growth tips'],
      ['accent2', 'Moss',         '#6B9A5E', 'Secondary accent and established growth']
    ],
    type: { display: 'Newsreader', body: 'Inter', mono: 'JetBrains Mono', notes: 'Newsreader optical-size for headlines (warm, organic serif). Inter body.' },
    layout: 'Single column, wide margins. Reaction-diffusion canvas is position:fixed. Content sections are translucent cards above.',
    nav: 'Thin top bar: brand left, four links right. Mobile: bottom sheet menu.',
    hero: 'Full-viewport simulation at rest (pre-seeded with a subtle organic pattern). Brand name and "Touch to begin" instruction centred.',
    cta: '"Discover our research" — pill button in Coral.',
    footer: 'Minimal: brand, three links, legal line on parchment.',
    routes: [],
    sections: [
      { name: 'Hero', content: 'Brand name and "Touch to begin" instruction.', layout: 'Centred overlay.', visuals: 'Simulation at rest with a subtle pre-seeded pattern.', motion: 'Text fades in over 0.8 s. Simulation starts on first pointer event.', interaction: 'Pointer seeds the simulation; first touch triggers the full growth cycle.', responsive: 'Simulation resolution halved on phones (quarter on Performance tier).' },
      { name: 'Mission', content: 'Two paragraphs on the company\'s biological mission.', layout: 'Narrow centred card (max 36 rem).', visuals: 'Simulation growing underneath.', motion: 'Card fades in; simulation continues.', interaction: 'Pointer continues to seed through card edges.', responsive: 'Card full-width with padding.' },
      { name: 'Research', content: 'Three research areas, each a card with title, one line and an icon placeholder.', layout: 'Three cards in a row (stack on mobile).', visuals: 'Simulation shows three distinct growth clusters corresponding to card positions.', motion: 'Cards stagger in (120 ms). Growth clusters pre-seeded at card centres 2 s before cards enter.', interaction: 'Hover on a card pulses its growth cluster.', responsive: 'Stack to column; clusters merge into one field.' },
      { name: 'Process', content: 'A timeline of four steps: Discover → Engineer → Test → Deliver.', layout: 'Horizontal timeline (vertical on mobile).', visuals: 'A line of growth connects the steps across the canvas.', motion: 'Steps reveal left to right, each triggering a growth seed at its position.', interaction: 'None.', responsive: 'Vertical timeline, left-aligned.' },
      { name: 'Team', content: 'Four team member cards: name, role placeholder, circular photo placeholder.', layout: '2×2 grid.', visuals: 'Simulation at steady state, gently shifting.', motion: 'Cards fade in staggered.', interaction: 'Hover slightly enlarges photo.', responsive: 'Stack to column.' },
      { name: 'Contact', content: 'Email and location, with a simple message field (decorative, no backend).', layout: 'Narrow centred card.', visuals: 'Simulation fades to near-transparent.', motion: 'Field focus triggers a small ring of growth around the card.', interaction: 'Focus seeds simulation.', responsive: 'Full width.' }
    ],
    motion: {
      entrance: 'Canvas fades in with pre-seeded pattern over 1 s.',
      hero: 'Simulation at rest until first pointer event.',
      scroll: 'Scroll does not drive the simulation; it only positions content cards. Growth is autonomous.',
      camera: 'No camera — 2D simulation.',
      hover: 'Cards: subtle lift. Research cards pulse their growth cluster.',
      click: 'CTA button ripple.',
      timing: 'Ease-out for cards (0.3 s). Simulation runs continuously at 60 fps.',
      exit: 'Simulation fades out.',
      reduced: 'Show a static image of a mature growth pattern. No live simulation. Cards appear instantly.'
    },
    scene: null,
    tech: { rendering: 'Canvas 2D with ImageData pixel manipulation for the Gray-Scott simulation. No WebGL — works on all browsers.', libraries: [], components: 'rd.js (reaction-diffusion simulation), cards.js, ui.js.', state: 'Simulation state is a pair of Float32Arrays (U, V). Pointer position seeds V.', budget: 'Under 60 KB. Simulation is CPU-bound: resolution scales with device capability.' },
    render: ['canvas2d'],
    is3D: false,
    complexity: 'advanced',
    interactivity: 'playable',
    perf: 'medium',
    a11y: ['Canvas is aria-hidden; all content is in HTML.', 'Touch instruction has a keyboard alternative: pressing Enter seeds the centre.', 'Simulation disabled under reduced motion; static pattern shown.'],
    tags: ['canvas2d', 'reaction-diffusion', 'generative', 'biotech', 'product', 'light-theme', 'interactive', 'organic'],
    status: 'prompt',
    experimental: false,
    related: { experiences: ['neural-bloom', 'echo'], components: [] },
    version: 1,
    addedAt: '2026-12-09',
    featured: true
  });

  /* ───────────────────────────────────────────────
     5. NEURAL BLOOM — Synthetic Life
     Canvas 2D space-colonisation growth algorithm
     ─────────────────────────────────────────────── */
  reg({
    id: 'neural-bloom',
    name: 'NEURAL BLOOM',
    tagline: 'Watch an invisible network grow into something beautiful — neural pathways rendered in ink.',
    universe: 'synthetic-life',
    industry: 'education',
    purpose: 'editorial',
    audience: 'Educational publishers, neuroscience communicators and design-forward research organisations.',
    concept: 'A space-colonisation algorithm grows branching tree structures on a Canvas 2D surface. The growth resembles neurons, blood vessels or botanical illustrations — rendered in ink strokes on warm paper. Sections of editorial content float above. The network grows as the visitor scrolls, connecting the chapters.',
    experience: 'The quiet fascination of watching a drawing appear, line by line, as if an invisible hand were sketching.',
    signature: { name: 'Ink Growth', how: 'A space-colonisation (inverse attraction) algorithm: 200–400 attractor points are scattered. Growth nodes extend toward the nearest attractor. Each new segment is drawn as a tapered bezier stroke on a Canvas 2D surface, using strokeStyle with varying lineWidth (thick near root, thin at tips). Colour: ink (#2A2420) on paper (#F5F0E8), with vermilion (#C94030) tips on the newest growth. Scroll progress releases new waves of attractors at section positions, so the tree grows downward with the reader.' },
    tone: 'light',
    mood: ['contemplative', 'intellectual', 'organic'],
    paletteTag: 'ink-on-paper',
    palette: [
      ['bg',      'Warm Paper',    '#F5F0E8', 'Background — warm unbleached paper'],
      ['surface', 'Light Paper',   '#EDE8DF', 'Card backgrounds'],
      ['ink',     'Ink',           '#2A2420', 'Text and tree branches'],
      ['muted',   'Pencil',        '#8A837A', 'Secondary text and thin branches'],
      ['accent',  'Vermilion',     '#C94030', 'Growth tips and accents'],
      ['accent2', 'Sienna',        '#A0603A', 'Secondary accent for mature branches']
    ],
    type: { display: 'Newsreader', body: 'Source Serif 4', mono: 'JetBrains Mono', notes: 'Newsreader for display headlines (editorial, warm). Source Serif for body text (reading comfort). Mono for labels.' },
    layout: 'Single-column editorial. Canvas is position:fixed. Text sections are cards with generous margins.',
    nav: 'Side index: a vertical list of chapter titles on the left, with a reading-progress indicator. Becomes a bottom sheet on phones.',
    hero: 'Full viewport of warm paper. A single growth node in the centre. The title "NEURAL BLOOM" in large Newsreader, with a subtitle.',
    cta: '"Read the study" — underlined text link in vermilion.',
    footer: 'Publication credits, licence, citation format, legal line.',
    routes: [],
    sections: [
      { name: 'Title Page', content: 'Publication title, authors placeholder, date, abstract.', layout: 'Centred, narrow column.', visuals: 'A single root node with two or three initial branches.', motion: 'Branches grow over 2 s. Title fades in after 0.5 s.', interaction: 'None.', responsive: 'Same layout, smaller font.' },
      { name: 'Introduction', content: 'Three paragraphs introducing the topic.', layout: 'Narrow left-aligned column (max 36 rem).', visuals: 'Tree extends right, reaching toward the first section.', motion: 'Scroll releases attractors at this section\'s Y position; tree grows toward them.', interaction: 'None.', responsive: 'Full width with padding.' },
      { name: 'Chapter 1 — Growth', content: 'Explanation of growth patterns in nature, with pull quotes.', layout: 'Text column with a pull quote in the margin.', visuals: 'Dense branching fills the right margin area.', motion: 'New branches grow as reader scrolls through.', interaction: 'None.', responsive: 'Pull quote inline.' },
      { name: 'Chapter 2 — Connection', content: 'Neural networks, mycelium, rivers — patterns that connect.', layout: 'Text with inline diagrams (SVG).', visuals: 'Branches merge and form loops on the canvas.', motion: 'Two growth fronts meet and join.', interaction: 'None.', responsive: 'Diagrams stack below text.' },
      { name: 'Chapter 3 — Emergence', content: 'How complex structures emerge from simple rules.', layout: 'Text with a large figure (the final tree).', visuals: 'Full tree visible; new vermilion tips still growing at edges.', motion: 'Growth slows to a few tips per second.', interaction: 'Pointer near a tip accelerates its growth.', responsive: 'Figure above text.' },
      { name: 'Conclusion', content: 'Summary and citation.', layout: 'Narrow centred column.', visuals: 'Tree complete; vermilion fades to ink colour.', motion: 'Tips colour-shift from vermilion to ink over 2 s.', interaction: 'None.', responsive: 'Same.' }
    ],
    motion: {
      entrance: 'First root node appears (a dot expanding over 0.3 s). Two branches grow over 2 s.',
      hero: 'Slow continuous growth near the root.',
      scroll: 'Scroll releases attractor waves at each section. The tree grows toward them.',
      camera: 'No camera — 2D.',
      hover: 'Pointer near a growing tip accelerates it.',
      click: 'None.',
      timing: 'Growth steps per frame: 1–3 segments. Bezier curves drawn with ease-in width taper.',
      exit: 'All tips shift from vermilion to ink, signalling completion.',
      reduced: 'Show the full completed tree as a static SVG overlay. No live growth. Sections appear instantly.'
    },
    scene: null,
    tech: { rendering: 'Canvas 2D, drawing bezier strokes with varying lineWidth.', libraries: [], components: 'colonisation.js (space-colonisation algorithm), renderer.js (canvas drawing), scroll.js, ui.js.', state: 'Tree node array, attractor array, scroll-released flags per section.', budget: 'Under 70 KB. CPU: 200–400 attractors and up to 2000 nodes.' },
    render: ['canvas2d'],
    is3D: false,
    complexity: 'advanced',
    interactivity: 'ambient',
    perf: 'light',
    a11y: ['Canvas is aria-hidden; all editorial content is HTML.', 'Side index provides chapter navigation.', 'Reduced motion: static complete tree.'],
    tags: ['canvas2d', 'generative', 'space-colonisation', 'editorial', 'education', 'light-theme', 'scroll-driven', 'organic'],
    status: 'prompt',
    experimental: false,
    related: { experiences: ['bioform', 'aether'], components: [] },
    version: 1,
    addedAt: '2026-12-09',
    featured: true
  });

  /* ───────────────────────────────────────────────
     6. ZERO GRAVITY — Spatial Futures
     CSS 3D floating gallery with flat-index toggle
     ─────────────────────────────────────────────── */
  reg({
    id: 'zero-gravity',
    name: 'ZERO GRAVITY',
    tagline: 'Portfolio pieces float in space — grab them, spin them, or flatten to a grid.',
    universe: 'spatial-futures',
    industry: 'creative',
    purpose: 'portfolio',
    audience: 'Photographers, illustrators and digital artists who want their portfolio to feel like a gallery in zero-g.',
    concept: 'Portfolio cards float in a CSS 3D perspective space with gentle drift. The visitor can grab and throw cards (they decelerate and bounce off viewport edges). A toggle switches to a flat grid index for quick scanning. The palette is sky blue with navy accents — airy and confident.',
    experience: 'The playful freedom of moving things in space, with the reassurance of a flat grid when you need to find something.',
    signature: { name: 'Floating Gallery', how: 'CSS 3D transforms (translateZ, rotateX, rotateY) on a perspective container. Each card has a randomised initial position, rotation and drift velocity. A requestAnimationFrame loop updates positions. Pointer down on a card begins drag (pointer capture); release imparts velocity from the last 100 ms of movement. Cards bounce off viewport edges (invert velocity component, multiply by 0.7 restitution). The flat-index toggle lerps all cards to a grid layout over 0.5 s using FLIP.' },
    tone: 'light',
    mood: ['playful', 'free', 'confident'],
    paletteTag: 'open-sky',
    palette: [
      ['bg',      'Sky',           '#EDF3FA', 'Light blue-grey field'],
      ['surface', 'Cloud',         '#F8FAFC', 'Card backgrounds'],
      ['ink',     'Deep Navy',     '#1A2744', 'Text'],
      ['muted',   'Steel',         '#6B7A8D', 'Secondary text'],
      ['accent',  'Bright Orange', '#E8742A', 'Accent and interactions'],
      ['accent2', 'Navy',          '#2A3F6E', 'Secondary accent and borders']
    ],
    type: { display: 'Sora', body: 'Inter', mono: null, notes: 'Sora (geometric, modern) for headlines. Inter for body.' },
    layout: 'Full-viewport 3D perspective space for the gallery. A top bar overlays with the name, grid toggle and filter chips.',
    nav: 'Fixed top bar: name left, grid/space toggle centre, filter tags right. Mobile: toggle and filter move to a bottom bar.',
    hero: 'The gallery is the hero. Cards drift in from random directions on first load (staggered over 1.5 s).',
    cta: '"View all" — toggles to flat grid.',
    footer: 'Visible only in grid mode: a minimal bar at the bottom with name, links and legal.',
    routes: [],
    sections: [
      { name: 'Gallery (3D)', content: '8–12 portfolio cards, each with an image placeholder, title and category tag.', layout: '3D perspective space, full viewport.', visuals: 'Cards floating with gentle drift and rotation.', motion: 'Cards drift continuously at 0.5–1 px/frame with ±2 degree rotation wobble.', interaction: 'Drag to throw. Hover stops drift. Click opens detail overlay.', responsive: 'On phones: 2D scattered layout (no translateZ), still draggable.' },
      { name: 'Gallery (Grid)', content: 'Same cards, in a responsive grid.', layout: '3-column grid on desktop, 2 on tablet, 1 on phone.', visuals: 'Cards flat, aligned, uniform spacing.', motion: 'FLIP transition from 3D positions to grid over 0.5 s.', interaction: 'Click opens detail. Filter chips narrow the set with a layout animation.', responsive: 'Column count adapts.' },
      { name: 'Detail Overlay', content: 'Full-screen overlay: large image, title, description placeholder, tags, next/prev.', layout: 'Image top 60%, text bottom 40%.', visuals: 'Background blurred via backdrop-filter.', motion: 'Card expands from its position (FLIP) into the overlay.', interaction: 'Swipe or arrow keys for next/prev. Escape closes.', responsive: 'Image 40%, text scrolls below.' },
      { name: 'About (in grid mode)', content: 'Short bio, contact, social links placeholder.', layout: 'Narrow centred section below the grid.', visuals: 'None — text only.', motion: 'Fade in on grid mode scroll.', interaction: 'None.', responsive: 'Full width with padding.' }
    ],
    motion: {
      entrance: 'Cards fly in from random off-screen positions, staggered 100 ms apart, decelerating to their drift speed.',
      hero: 'Continuous gentle drift and wobble.',
      scroll: 'No scroll in 3D mode (cards fill the viewport). Grid mode scrolls normally.',
      camera: 'No camera movement — the perspective origin is fixed at the viewport centre.',
      hover: 'Card stops drifting, lifts (translateZ + 30 px) and shows a subtle shadow.',
      click: 'Card expands to detail overlay via FLIP.',
      timing: 'Spring easing for FLIP transitions (0.5 s). Linear drift. Ease-out for drag release deceleration.',
      exit: 'Cards drift off screen in random directions over 0.8 s.',
      reduced: 'Start in grid mode. FLIP transitions replaced with cross-fades. No drift or throw.'
    },
    scene: null,
    tech: { rendering: 'CSS 3D transforms and requestAnimationFrame for position updates. No WebGL.', libraries: [], components: 'gallery.js (card physics), flip.js (FLIP layout transitions), detail.js (overlay), filter.js, ui.js.', state: 'Card positions, velocities, rotations in an array. Mode (3d|grid). Active filters.', budget: 'Under 80 KB. Physics is simple per-frame position updates — very lightweight.' },
    render: ['css3d'],
    is3D: false,
    complexity: 'considered',
    interactivity: 'playable',
    perf: 'light',
    a11y: ['Cards are <article> elements with role and aria-label.', 'Keyboard: Tab focuses cards, Enter opens detail, Escape closes.', 'Grid mode is the default for screen readers (3D positions are aria-hidden on individual cards).', 'Reduced motion: grid mode default, no physics.'],
    tags: ['css3d', 'portfolio', 'creative', 'light-theme', 'interactive', 'drag', 'physics', 'FLIP'],
    status: 'prompt',
    experimental: false,
    related: { experiences: ['liquid-archive', 'chronos'], components: [] },
    version: 1,
    addedAt: '2026-12-09',
    featured: true
  });

  /* ───────────────────────────────────────────────
     7. ECHO — Machine Intelligence
     Web Audio 16-step sequencer + kinetic variable type
     ─────────────────────────────────────────────── */
  reg({
    id: 'echo',
    name: 'ECHO',
    tagline: 'A website you can hear — tap the grid, build a beat, and watch the type dance to it.',
    universe: 'machine-intelligence',
    industry: 'music',
    purpose: 'product',
    audience: 'Music tech startups, audio software companies and electronic musicians.',
    concept: 'A 16-step drum sequencer grid dominates the page. Visitors toggle cells to build a beat. The page\'s typography responds: letter-spacing, font-weight (variable font axis) and baseline shift pulse with the rhythm. Audio plays only after a click. The palette is aubergine and tangerine — dark, warm and energetic.',
    experience: 'The joy of making music instantly, and seeing the entire page move with what you created.',
    signature: { name: 'Rhythmic Typography', how: 'A 16-step sequencer built with Web Audio API: a ScriptProcessorNode (or AudioWorklet where supported) triggers oscillator and noise voices at BPM-synced intervals. Each active step fires a custom event. A style loop reads the current step and adjusts CSS custom properties (--beat-weight, --beat-spacing, --beat-shift) on the body. Text elements that opt in (data-echo-text) bind to these properties via CSS: font-variation-settings wght axis, letter-spacing and translateY. The result is type that pulses, stretches and bounces with the beat.' },
    tone: 'dark',
    mood: ['energetic', 'playful', 'technical'],
    paletteTag: 'neon-rhythm',
    palette: [
      ['bg',      'Aubergine',      '#1A1020', 'Deep purple-black background'],
      ['surface', 'Deep Purple',    '#261830', 'Card and grid backgrounds'],
      ['ink',     'Cream',          '#F0E8DC', 'Text'],
      ['muted',   'Lavender Grey',  '#8A7898', 'Secondary text'],
      ['accent',  'Tangerine',      '#FF8832', 'Active beats, CTA, highlights'],
      ['accent2', 'Electric Violet','#A855F7', 'Secondary accent, hover states']
    ],
    type: { display: 'Bricolage Grotesque', body: 'Inter', mono: 'JetBrains Mono', notes: 'Bricolage Grotesque (variable, wdth and wght axes) for headlines — the wght axis pulses with the beat. Inter body. Mono for step numbers and BPM.' },
    layout: 'Sequencer grid fills the top 60 vh; content sections below. Single-column, dark theme.',
    nav: 'Thin top bar: brand left, BPM control and play/stop button right. Mobile: bottom bar.',
    hero: 'The sequencer grid is the hero. 4 rows × 16 columns. Title "ECHO" above in pulsing variable type.',
    cta: '"Start your project" — pill button in tangerine.',
    footer: 'Brand, three links, legal line. Type still pulses if the beat is playing.',
    routes: [],
    sections: [
      { name: 'Sequencer', content: '4 × 16 step grid. Rows: kick, snare, hi-hat, synth.', layout: 'Grid fills top 60 vh, responsive down to 2 rows × 8 steps on small screens.', visuals: 'Active cells glow tangerine. Current step column highlights.', motion: 'Playhead sweeps across columns. Active cells pulse on trigger.', interaction: 'Click/tap toggles cells. Play/stop controls the loop. BPM slider (60–180).', responsive: 'Grid shrinks; step count stays 16 but columns are narrower. Touch targets remain 44 px.' },
      { name: 'Features', content: 'Four feature cards: Instant, Responsive, Exportable, Open.', layout: 'Horizontal scroll row on mobile, 2×2 grid on desktop.', visuals: 'Cards pulse border on the beat.', motion: 'Cards fade in staggered. Border pulse is CSS animation synced via custom property.', interaction: 'Hover reveals more detail.', responsive: 'Horizontal scroll with snap.' },
      { name: 'How It Works', content: 'Three steps: Choose sounds, Build a pattern, Export.', layout: 'Vertical timeline.', visuals: 'Each step number pulses with the beat.', motion: 'Steps fade in on scroll.', interaction: 'None.', responsive: 'Same layout.' },
      { name: 'Presets', content: 'Four preset beat buttons (House, Breakbeat, Minimal, Custom).', layout: 'Row of four buttons below the sequencer.', visuals: 'Active preset highlighted.', motion: 'Grid updates instantly on preset click.', interaction: 'Click loads a preset pattern into the grid.', responsive: 'Buttons stack 2×2.' },
      { name: 'CTA', content: 'Sign-up prompt and email field (decorative).', layout: 'Centred, narrow column.', visuals: 'Background pulses subtly.', motion: 'Text types in synced to the beat.', interaction: 'Email field (decorative).', responsive: 'Full width.' }
    ],
    motion: {
      entrance: 'Grid cells fade in with a wave (left to right, 30 ms apart).',
      hero: 'Playhead animation is continuous while playing.',
      scroll: 'No scroll-linked motion. The beat continues regardless of scroll position.',
      camera: 'No camera.',
      hover: 'Grid cells brighten. Feature cards show detail.',
      click: 'Toggle cells, play/stop, preset buttons.',
      timing: 'Beat timing is BPM-locked. UI transitions ease-out 0.2 s.',
      exit: 'Beat fades out over 1 s (gain ramp to 0).',
      reduced: 'Grid still works visually (cells light up) but no typographic pulsing. Audio still available on user action (audio is not "motion").'
    },
    scene: null,
    tech: { rendering: 'DOM grid + CSS custom properties driven by Web Audio timing. No canvas needed.', libraries: [], components: 'sequencer.js (audio engine + grid state), type-pulse.js (custom property sync), ui.js.', state: 'Grid state: 4×16 boolean array. BPM. Playing flag. Current step.', budget: 'Under 50 KB. Audio synthesis is minimal (oscillators + noise).' },
    render: ['webaudio'],
    is3D: false,
    complexity: 'advanced',
    interactivity: 'playable',
    perf: 'light',
    a11y: ['Grid cells are <button> with aria-pressed.', 'Audio never starts automatically — requires user click.', 'Mute button stops all audio.', 'Keyboard: arrow keys navigate grid, Space toggles cell, Enter play/stop.', 'Beat pulses are visual only; content reads fine without them.', 'Screen reader announces "row kick step 3 active" when toggling.'],
    tags: ['webaudio', 'music', 'sequencer', 'variable-font', 'interactive', 'dark-theme', 'product', 'kinetic-type'],
    status: 'demo',
    demo: { file: 'demos/echo.html', live: ['colors', 'siteName', 'motion'], notes: 'Every sound is synthesised in the browser with the Web Audio API: no audio files or samples. Nothing plays until Play is pressed; Mute, Volume, Escape and leaving the page stop or silence it.' },
    review: REVIEW_ECHO,
    experimental: false,
    related: { experiences: ['chronos', 'bioform'], components: [] },
    version: 1,
    addedAt: '2026-12-09',
    featured: true
  });

  /* ───────────────────────────────────────────────
     8. CHRONOS — Post-Digital Editorial
     Era timeline with changing type systems
     ─────────────────────────────────────────────── */
  reg({
    id: 'chronos',
    name: 'CHRONOS',
    tagline: 'Scroll through time — the page transforms its own typography as you travel between eras.',
    universe: 'post-digital-editorial',
    industry: 'media',
    purpose: 'editorial',
    audience: 'Editorial publications, cultural magazines and history museums creating interactive longform stories.',
    concept: 'A vertical timeline of five typographic eras. As the visitor scrolls between eras, the page\'s entire type system transitions: fonts, sizes, spacing, colours and layout shift to match the period. The feeling is a time machine for graphic design — each era is immersive and accurate.',
    experience: 'The delight of watching a page redesign itself in real time, and recognising each era\'s graphic identity.',
    signature: { name: 'Era Morph', how: 'Five era configurations define fonts (loaded via Google Fonts), colours, spacing, layout grid and decorative elements. Scroll position maps to era progress (0–4). Between eras, CSS custom properties interpolate (colours, sizes, spacing) and font-family swaps at the midpoint with a 0.3 s opacity dip. Uses View Transitions API where supported (with a cross-fade fallback). Each era also swaps a decorative SVG border/ornament.' },
    tone: 'mixed',
    mood: ['playful', 'intellectual', 'nostalgic'],
    paletteTag: 'era-shifting',
    palette: [
      ['bg',      'Paper',          '#F5F0E8', 'Base — shifts per era'],
      ['surface', 'Card',           '#EDE8DF', 'Base — shifts per era'],
      ['ink',     'Black',          '#1A1A1A', 'Base — shifts per era'],
      ['muted',   'Grey',           '#6B6B6B', 'Base — shifts per era'],
      ['accent',  'Red',            '#CC3333', 'Base — shifts per era'],
      ['accent2', 'Gold',           '#B8860B', 'Base — shifts per era']
    ],
    type: { display: 'Playfair Display', body: 'Lora', mono: 'Courier Prime', notes: 'These are the starting era (Victorian). Each era loads its own fonts. All five eras: 1. Victorian (Playfair + Lora), 2. Art Deco (Poiret One + Raleway), 3. Swiss/International (Helvetica Now / Inter + Inter), 4. Grunge 90s (Permanent Marker + Roboto Mono), 5. Neo-Digital (Space Grotesk + Inter).' },
    layout: 'Single-column editorial. Each era occupies ~200 vh of scroll. The layout grid itself shifts (centered → asymmetric → strict grid → chaotic → fluid).',
    nav: 'A floating era indicator on the right edge: five dots, the active one labelled with the era name. Click jumps to that era.',
    hero: 'Victorian era: an ornate border, large Playfair serif headline "CHRONOS", a subtitle "A journey through typographic time".',
    cta: '"Enter the timeline" — scroll down.',
    footer: 'Adapts to the final era\'s style. Credits, sources and legal.',
    routes: [],
    sections: [
      { name: 'Victorian (1850–1900)', content: 'The birth of display type. Paragraph on the era, with decorative drop caps and ornamental borders.', layout: 'Centred, narrow column with ornate SVG borders.', visuals: 'Sepia tones, Playfair Display, decorative rules, fleurons.', motion: 'Drop cap scales in. Border elements draw on (SVG stroke).', interaction: 'None.', responsive: 'Borders simplify to top/bottom rules.' },
      { name: 'Art Deco (1920–1940)', content: 'Geometry meets glamour. Paragraph on the era with geometric patterns.', layout: 'Asymmetric: text offset left, geometric pattern right.', visuals: 'Gold on black, Poiret One headlines, angular dividers, sunburst motifs.', motion: 'Transition from Victorian: colour shift, font swap with 0.3 s opacity dip, borders morph to geometric.', interaction: 'None.', responsive: 'Stack; patterns behind text.' },
      { name: 'Swiss International (1950–1970)', content: 'The grid as gospel. Paragraph on modernism, Muller-Brockmann, Vignelli.', layout: 'Strict 12-column grid with mathematical spacing.', visuals: 'Red/black/white, Helvetica (Inter as web substitute), clean rules, asymmetric balance.', motion: 'Transition: colours snap crisply, layout jumps to grid alignment.', interaction: 'None.', responsive: 'Maintains grid proportions.' },
      { name: 'Grunge (1990s)', content: 'Rules are broken. Paragraph on David Carson, Ray Gun, anti-design.', layout: 'Deliberately chaotic: rotated text blocks, overlapping elements, mixed alignment.', visuals: 'Gritty textures, Permanent Marker, neon on dark, noise overlay.', motion: 'Transition: elements scatter and rotate; a brief "screen tear" CSS animation.', interaction: 'None.', responsive: 'Less rotation, still messy but readable.' },
      { name: 'Neo-Digital (2020s+)', content: 'Fluid, variable, responsive. Paragraph on modern web type, variable fonts, fluid scales.', layout: 'Fluid: clamp-based sizes, container queries, modern CSS grid.', visuals: 'Clean, light, Space Grotesk, subtle gradients, generous white space.', motion: 'Transition: calm and smooth, elements settle into alignment.', interaction: 'A variable font slider lets the visitor adjust wght and wdth of the headline.', responsive: 'Fully fluid — this era is natively responsive.' }
    ],
    motion: {
      entrance: 'Victorian border draws on over 1.5 s. Title fades in.',
      hero: 'Subtle float on the ornamental elements.',
      scroll: 'Scroll position (0–1 across 5 eras) drives CSS custom property interpolation and font swaps.',
      camera: 'No camera.',
      hover: 'Era dots in the navigator expand to show the name.',
      click: 'Era dots jump to that section.',
      timing: 'Property interpolation is linear with scroll. Font swap is instant with a 0.3 s opacity dip.',
      exit: 'The final era\'s style holds.',
      reduced: 'Each era is a distinct page section with no interpolation. Font swaps happen at section boundaries with a simple fade.'
    },
    scene: null,
    tech: { rendering: 'CSS custom properties, View Transitions API (with fallback), Google Fonts dynamic loading.', libraries: [], components: 'eras.js (era configs + scroll mapping), transitions.js (property interpolation + font swap), nav.js (era indicator), ui.js.', state: 'Current era index (0–4) and progress within era (0–1).', budget: 'Under 60 KB JS. Font loading is progressive — each era\'s fonts load as the visitor approaches.' },
    render: ['css'],
    is3D: false,
    complexity: 'advanced',
    interactivity: 'interactive',
    perf: 'light',
    a11y: ['All content is semantic HTML.', 'Font changes are decorative; screen readers see consistent structure.', 'Era navigator has aria labels.', 'Variable font slider is a labelled range input.', 'Reduced motion: no interpolation, clean section breaks.'],
    tags: ['css', 'typography', 'editorial', 'history', 'variable-font', 'scroll-driven', 'view-transitions', 'mixed-theme'],
    status: 'demo',
    demo: { file: 'demos/chronos.html', live: ['colors', 'siteName'], notes: 'Fonts come from Google Fonts with system fallbacks. Inter stands in for Helvetica. Under reduced motion each era switches at its section boundary without interpolation.' },
    review: REVIEW_CHRONOS,
    experimental: false,
    related: { experiences: ['echo', 'liquid-archive'], components: [] },
    version: 1,
    addedAt: '2026-12-09',
    featured: true
  });

  /* ───────────────────────────────────────────────
     9. LIQUID ARCHIVE — Liquid Dimensions
     FLIP grid reading modes, monochrome + ultramarine
     ─────────────────────────────────────────────── */
  reg({
    id: 'liquid-archive',
    name: 'LIQUID ARCHIVE',
    tagline: 'A magazine that rearranges itself — switch between mosaic, list and reading modes in one fluid motion.',
    universe: 'liquid-dimensions',
    industry: 'media',
    purpose: 'magazine',
    audience: 'Digital publications, news outlets and content platforms seeking a modern reading experience.',
    concept: 'A content archive with three layout modes: mosaic grid, list view and immersive reading mode. Switching between them uses FLIP animations — every card smoothly transitions from its old position to its new one. The palette is monochrome with ultramarine accents. Cards have subtle parallax tilt on hover.',
    experience: 'The satisfaction of a perfectly fluid layout change, like shuffling a deck of cards into a new order.',
    signature: { name: 'Liquid Layout', how: 'Three layout modes (mosaic, list, reader) each compute CSS grid positions. On mode switch: 1) Record every card\'s current bounds (First). 2) Apply the new layout class (Last). 3) Compute the delta (Invert). 4) Animate from inverted position to final (Play) using CSS transforms over 0.5 s with a stagger of 20 ms per card. The reader mode expands one card to full-width while others shrink and fade. Hover tilt is CSS perspective + rotateX/Y keyed to mouse position via custom properties set in JS.' },
    tone: 'light',
    mood: ['refined', 'dynamic', 'editorial'],
    paletteTag: 'ink-ultramarine',
    palette: [
      ['bg',      'White',         '#FAFAFA', 'Clean background'],
      ['surface', 'Light Grey',    '#F0F0F0', 'Card backgrounds'],
      ['ink',     'Near Black',    '#1A1A1E', 'Text'],
      ['muted',   'Mid Grey',      '#6E6E78', 'Secondary text'],
      ['accent',  'Ultramarine',   '#3344CC', 'Links, active states, highlights'],
      ['accent2', 'Deep Blue',     '#1A2266', 'Hover states and borders']
    ],
    type: { display: 'Syne', body: 'Inter', mono: 'JetBrains Mono', notes: 'Syne for display (distinctive, geometric, modern). Inter for body. Mono for dates and metadata.' },
    layout: 'Mosaic: masonry-like grid (3–4 columns). List: single-column rows. Reader: one article expanded, sidebar of thumbnails.',
    nav: 'Fixed top bar: publication name left, layout toggle icons centre, search and filter right. Mobile: layout toggle in a bottom bar.',
    hero: 'No traditional hero — the archive grid is the first thing the visitor sees, with a subtle "Welcome to the Archive" message that fades out after 2 s.',
    cta: '"Subscribe" — pill button in ultramarine in the nav bar.',
    footer: 'Publication info, links, legal line. Visible at the bottom of the archive.',
    routes: [],
    sections: [
      { name: 'Archive (Mosaic)', content: '12–16 article cards with image placeholder, title, excerpt, date, category tag.', layout: 'Masonry grid: 4 columns desktop, 2 tablet, 1 phone.', visuals: 'Cards with subtle shadow, rounded corners. Category tags in ultramarine.', motion: 'Cards load with a staggered fade-rise (50 ms per card). Infinite scroll loads more.', interaction: 'Hover tilts card via CSS perspective. Click opens reader. Layout toggle switches mode.', responsive: 'Column count adapts. Tilt disabled on touch.' },
      { name: 'Archive (List)', content: 'Same articles as horizontal rows: thumbnail left, title + excerpt right.', layout: 'Single-column list, bordered rows.', visuals: 'Minimal, text-focused.', motion: 'FLIP transition from mosaic: each card animates from grid position to list position.', interaction: 'Click opens reader. Hover highlights row.', responsive: 'Thumbnail smaller on mobile.' },
      { name: 'Reader Mode', content: 'One article expanded: large hero image, title, body text (lorem placeholder). Sidebar of other article thumbnails.', layout: 'Article: 8 columns. Sidebar: 4 columns (hidden on mobile, accessible via swipe).', visuals: 'Clean editorial layout. Generous margins.', motion: 'FLIP: selected card expands to fill the article area; others shrink to sidebar thumbnails.', interaction: 'Scroll reads the article. Click a sidebar thumbnail to switch (FLIP again). Close returns to archive.', responsive: 'Full-width article; sidebar becomes a bottom sheet.' },
      { name: 'Filter Bar', content: 'Category chips, date range, search field.', layout: 'Horizontal bar below the nav.', visuals: 'Active filters highlighted in ultramarine.', motion: 'Filtering triggers a FLIP re-layout: cards that leave fade out, remaining cards move to fill gaps.', interaction: 'Click chips to toggle. Search filters as you type.', responsive: 'Chips scroll horizontally. Search expands on focus.' }
    ],
    motion: {
      entrance: 'Cards stagger-rise over 1 s.',
      hero: 'None — the grid is the hero.',
      scroll: 'Standard scroll with infinite-scroll loading.',
      camera: 'No camera.',
      hover: 'Card tilt (±5 degrees) via CSS perspective and custom properties.',
      click: 'FLIP transitions between modes.',
      timing: 'FLIP: 0.5 s with 20 ms stagger per card, ease-out.',
      exit: 'Cards fade out.',
      reduced: 'No FLIP animation — instant layout switch with a 0.2 s opacity transition. No hover tilt.'
    },
    scene: null,
    tech: { rendering: 'CSS Grid + FLIP technique using requestAnimationFrame and CSS transforms.', libraries: [], components: 'archive.js (grid state, layout computation), flip.js (FLIP engine), reader.js, filter.js, ui.js.', state: 'Article array, current mode, active filters, reader article id.', budget: 'Under 70 KB. FLIP calculations are fast (pure DOM rect reads and transform writes).' },
    render: ['css'],
    is3D: false,
    complexity: 'considered',
    interactivity: 'interactive',
    perf: 'light',
    a11y: ['Articles are <article> with heading, time, and category.', 'Layout mode announced to screen readers via aria-live region.', 'Reader mode: article is the main landmark, sidebar is a nav.', 'Keyboard: Tab navigates cards, Enter opens reader, Escape closes.', 'Reduced motion: instant layout changes.'],
    tags: ['css', 'grid', 'FLIP', 'magazine', 'editorial', 'media', 'light-theme', 'interactive', 'layout'],
    status: 'prompt',
    experimental: false,
    related: { experiences: ['zero-gravity', 'chronos'], components: [] },
    version: 1,
    addedAt: '2026-12-09',
    featured: true
  });

})();
