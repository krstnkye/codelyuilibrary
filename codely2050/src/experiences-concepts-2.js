/* Codely 2050 — Prompt-only experiences batch 2 (IDs 24–36) */
(function () {
  'use strict';
  function reg(e) { (window.C2050_EXPERIENCES = window.C2050_EXPERIENCES || []).push(e); }

  /* 24. KINETIC TYPE — Post-Digital Editorial */
  reg({
    id: 'kinetic-type', name: 'KINETIC TYPE', tagline: 'Letters that dance, split and reassemble as you scroll through a manifesto.',
    universe: 'post-digital-editorial', industry: 'creative-agency', purpose: 'editorial',
    audience: 'Creative agencies and type foundries showcasing expressive typography.',
    concept: 'Each section is a single word or phrase that animates with a unique kinetic treatment: letters explode on scroll, reassemble on hover, wave like a flag, or melt. The page reads as a typographic manifesto with no images — just motion and type.',
    experience: 'The raw power of letters freed from the page.',
    signature: { name: 'Letter Physics', how: 'Each character is wrapped in a span. Per-section CSS animations driven by Intersection Observer: translateY offsets for wave, scale+rotate for explosion, skewX for italic rush. FLIP technique for reassembly. Variable font weight animates on hover via font-variation-settings.' },
    tone: 'dark', mood: ['bold', 'expressive', 'editorial'],
    palette: [['bg','Black','#000000','Pure black'],['surface','Dark','#111111','Cards'],['ink','White','#FFFFFF','Text'],['muted','Grey','#666666','Secondary'],['accent','Red','#FF0000','Single accent'],['accent2','Red Dark','#CC0000','Hover']],
    type: { display: 'Bricolage Grotesque', body: 'Inter', mono: null, notes: 'Variable weight Bricolage for kinetic effects.' },
    layout: 'Full-viewport sections, one word/phrase each.', nav: 'None — scroll only.', hero: 'Title word explodes into letters.', cta: '"Read the manifesto"', footer: 'Credits in small type.',
    routes: [], sections: [
      { name: 'Overture', content: 'Agency name and one-sentence manifesto introduction.', layout: 'Full viewport centred with the readable heading preserved as one DOM node.', visuals: 'A decorative duplicate splits into scattered letter spans around the title.', motion: 'Decorative letters assemble on load while the readable heading remains stable.', interaction: 'Focus or hover gives individual decorative letters a short weight shift.', responsive: 'Clamp the display size and reduce the scatter radius; show the complete heading without clipping at 360 px.' },
      { name: 'Form', content: 'Manifesto statement: form should reveal meaning, not decorate it.', layout: 'Full viewport with one phrase aligned to an editorial grid.', visuals: 'The word FORM expands from condensed to wide variable-font settings.', motion: 'Weight and width interpolate once when the section enters.', interaction: 'Focus or hover reverses the interpolation without moving the readable text.', responsive: 'Use two balanced lines on narrow screens and retain the same reading order.' },
      { name: 'Voice', content: 'Manifesto statement: every brand deserves a voice people can recognise.', layout: 'Full viewport with the statement stepping diagonally across the grid.', visuals: 'A restrained red accent follows the active word.', motion: 'Words resolve from a skewed rush into a level baseline.', interaction: 'Keyboard focus highlights each phrase in sequence.', responsive: 'Replace the diagonal arrangement with a vertical stack and keep the accent beside, not behind, text.' },
      { name: 'Rhythm', content: 'Manifesto statement: rhythm turns separate messages into one coherent experience.', layout: 'Full viewport with four short lines arranged like a typographic score.', visuals: 'Alternating sizes and weights create cadence without imagery.', motion: 'A single wave passes through decorative letter copies, then stops.', interaction: 'A visible replay button can run the wave again; it is disabled when reduced motion is active.', responsive: 'Keep the score as four lines with smaller amplitude and no horizontal overflow.' },
      { name: 'Practice', content: 'Three concise principles explaining how the agency applies form, voice and rhythm to real work.', layout: 'A calm editorial list after the kinetic manifesto chapters.', visuals: 'Numbered principles with generous spacing and a thin red rule.', motion: 'Principles fade in together without letter-level movement.', interaction: 'Each principle links to a matching case-study anchor.', responsive: 'Single-column list with 44 px link targets.' },
      { name: 'Contact', content: 'A direct invitation to discuss a project, plus agency credits and an accessible email link.', layout: 'Centred closing section followed by a compact credit footer.', visuals: 'The kinetic letters settle into one stable line.', motion: 'No continuous animation; the final composition is deliberately still.', interaction: 'Email and case-study links have visible focus states.', responsive: 'Keep the complete call to action visible above the credits without viewport locking.' }
    ],
    motion: { entrance: 'Title letters fly in.', hero: 'Assembly animation.', scroll: 'Each section triggers its kinetic treatment.', camera: 'None.', hover: 'Letter-level interaction.', click: 'CTA.', timing: 'Spring physics for letters.', exit: 'Letters drift away.', reduced: 'Static type, no animation.' },
    scene: null, tech: { rendering: 'DOM spans + CSS transforms.', libraries: [], components: 'kinetic.js, letters.js.', state: 'Scroll position, letter positions.', budget: 'Under 35 KB.' },
    render: ['css'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'light',
    a11y: ['Real text in DOM.', 'Screen readers read normally.', 'Reduced motion: static.'], tags: ['typography', 'kinetic', 'editorial', 'dark-theme', 'scroll-driven'],
    status: 'prompt', experimental: false, related: { experiences: ['chronos', 'echo'], components: [] }, version: 2, addedAt: '2026-12-09'
  });

  /* 25. DEPTH MAP — Cinematic Realities */
  reg({
    id: 'depth-map', name: 'DEPTH MAP', tagline: 'Photos come alive with parallax depth — hover to look around inside the image.',
    universe: 'cinematic-realities', industry: 'photography', purpose: 'gallery',
    audience: 'Photographers and visual artists creating immersive portfolio presentations.',
    concept: 'Static photos are split into depth layers (foreground, mid, background) using CSS. Mouse movement creates a 3D parallax effect within each photo, as if looking through a window into the scene. A clean, gallery-style layout with generous white space.',
    experience: 'The surprise of a flat photo revealing hidden depth.',
    signature: { name: 'Parallax Layers', how: 'Each photo is 3 stacked div layers with the same image but different clip-paths. Mouse position drives translateX/Y on each layer with different magnitudes (foreground ±15px, mid ±8px, bg ±3px). CSS perspective on the container adds subtle 3D rotation. All CSS transforms, no canvas.' },
    tone: 'light', mood: ['immersive', 'artistic', 'serene'],
    palette: [['bg','White','#FFFFFF','Gallery white'],['surface','Light','#F5F5F5','Cards'],['ink','Black','#111111','Text'],['muted','Grey','#888888','Captions'],['accent','Warm Black','#2A2A28','Frame'],['accent2','Gold','#C4A44A','Highlight']],
    type: { display: 'Instrument Serif', body: 'Inter', mono: null, notes: 'Instrument Serif italic for photo titles.' },
    layout: 'Grid of depth photos with generous spacing.', nav: 'Thin top bar.', hero: 'Featured photo at large scale with depth effect.', cta: '"View gallery"', footer: 'Photographer credits.',
    routes: [], sections: [
      { name: 'Featured Frame', content: 'Featured photograph, title, location and one-sentence context.', layout: 'Full-width image window with a readable caption below the visual.', visuals: 'Three licensed or original image layers: background, subject and foreground.', motion: 'Pointer movement creates bounded parallax only after the image has loaded.', interaction: 'Pointer, focus and touch reveal a depth-off toggle and image details.', responsive: 'Use one static responsive image on coarse pointers; never require gyroscope permission.' },
      { name: 'Series Index', content: 'Three named photographic series with dates and short curatorial descriptions.', layout: 'Horizontal editorial index beside a stable thumbnail strip.', visuals: 'Monochrome thumbnails gain the series accent on selection.', motion: 'Selection crossfades the active thumbnail without spatial movement.', interaction: 'Arrow keys move through the tab-like series controls and Enter opens the series.', responsive: 'Convert to a labelled select control followed by the active series summary.' },
      { name: 'Depth Gallery', content: 'Six photographs with accurate alt text, title, medium and year.', layout: 'Two-column gallery alternating wide and portrait frames.', visuals: 'Each eligible photograph uses authored foreground, subject and background masks.', motion: 'Individual bounded parallax activates only while a frame has pointer focus.', interaction: 'Click or press Enter to open a labelled full-screen viewer; Escape restores focus.', responsive: 'Single column with static source images and captions below each frame.' },
      { name: 'Process Notes', content: 'A transparent explanation of capture, layer preparation and why depth is used for each selected image.', layout: 'Narrow text column paired with one annotated layer diagram.', visuals: 'Three labelled translucent layer silhouettes rather than another parallax scene.', motion: 'The diagram crossfades between layers on explicit control input.', interaction: 'Buttons expose each layer description to keyboard and touch users.', responsive: 'Stack the diagram after the text and keep every annotation in normal document flow.' },
      { name: 'About and Credits', content: 'Photographer biography, exhibition details, image credits and a direct contact link.', layout: 'Two-column biography and credits block followed by the footer.', visuals: 'Static portrait or typographic monogram with no depth treatment.', motion: 'One short opacity entrance; no pointer parallax.', interaction: 'Contact and credit links use visible focus styles.', responsive: 'Single column with biography before credits and minimum 44 px targets.' }
    ],
    motion: { entrance: 'Photos fade in staggered.', hero: 'Continuous mouse parallax.', scroll: 'Standard.', camera: 'Mouse-driven per photo.', hover: 'Parallax activates.', click: 'Full-screen overlay.', timing: 'Smooth lerp on mouse.', exit: 'None.', reduced: 'Static photos, no parallax.' },
    scene: null, tech: { rendering: 'CSS transforms on layered divs.', libraries: [], components: 'depth.js, gallery.js.', state: 'Mouse position per photo.', budget: 'Under 40 KB + images.' },
    render: ['css'], is3D: false, complexity: 'considered', interactivity: 'interactive', perf: 'light',
    a11y: ['Photos are img with alt text.', 'Parallax is decorative.', 'Reduced motion: static.'], tags: ['css', 'parallax', 'photography', 'gallery', 'light-theme'],
    status: 'prompt', experimental: false, related: { experiences: ['prismatic', 'crystal'], components: [] }, version: 2, addedAt: '2026-12-09'
  });

  /* 26. ORBITAL — Cosmic Architecture */
  reg({
    id: 'orbital', name: 'ORBITAL', tagline: 'Team members orbit a central mission — a living org chart in the cosmos.',
    universe: 'cosmic-architecture', industry: 'startup', purpose: 'about',
    audience: 'Startups and tech companies presenting their team and mission.',
    concept: 'The company mission sits at the centre. Team members orbit it like planets, each on a different ring representing their department. Scroll zooms into individual orbits. Click a member to see their bio. Stars and nebula in the background.',
    experience: 'The feeling that every person is part of something bigger, in constant motion.',
    signature: { name: 'Orbital Rings', how: 'CSS animation: each team member div rotates around the centre using transform: rotate(Ndeg) translateX(radius) rotate(-Ndeg). Different departments have different radii and speeds. Scroll drives a zoom (scale) on the container. Canvas 2D star field behind.' },
    tone: 'dark', mood: ['aspirational', 'connected', 'cosmic'],
    palette: [['bg','Space','#060810','Deep space'],['surface','Nebula','#101828','Cards'],['ink','Starlight','#E8ECF0','Text'],['muted','Dust','#6878A0','Secondary'],['accent','Solar','#FFAA44','Mission, primary'],['accent2','Nebula Blue','#4488FF','Departments']],
    type: { display: 'Space Grotesk', body: 'Inter', mono: null, notes: 'Space Grotesk for cosmic headings.' },
    layout: 'Full-viewport orbital system; bio panel overlay.', nav: 'Transparent top bar.', hero: 'Orbital system at full zoom-out.', cta: '"Join our orbit"', footer: 'Careers link.',
    routes: [], sections: [
      { name: 'System', content: 'Orbital team visualization.', layout: 'Full viewport.', visuals: 'Orbiting team nodes around mission.', motion: 'Continuous orbit.', interaction: 'Click member for bio.', responsive: 'List view on mobile with orbital header.' },
      { name: 'Bio Panel', content: 'Member name, role, bio.', layout: 'Right panel overlay.', visuals: 'Photo placeholder, department colour.', motion: 'Slides in.', interaction: 'Close button.', responsive: 'Bottom sheet.' },
      { name: 'Mission', content: 'Company mission statement.', layout: 'Centred below orbital.', visuals: 'None.', motion: 'Fade in.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Careers', content: 'Open positions.', layout: 'Card grid.', visuals: 'Cards with department colours.', motion: 'Stagger.', interaction: 'Links.', responsive: 'Stack.' }
    ],
    motion: { entrance: 'Members fly in to their orbits.', hero: 'Continuous orbital rotation.', scroll: 'Zoom into departments.', camera: 'Scale-based zoom.', hover: 'Member node enlarges.', click: 'Bio panel.', timing: 'Smooth orbits; snappy UI.', exit: 'None.', reduced: 'Static org chart grid.' },
    scene: null, tech: { rendering: 'CSS rotation + Canvas 2D stars.', libraries: [], components: 'orbital.js, bio.js, stars.js.', state: 'Team data, selected member.', budget: 'Under 50 KB.' },
    render: ['css', 'canvas2d'], is3D: false, complexity: 'considered', interactivity: 'interactive', perf: 'light',
    a11y: ['Team list accessible as HTML list.', 'Orbital is decorative.', 'Keyboard navigable.', 'Reduced motion: static grid.'], tags: ['css', 'canvas2d', 'team', 'startup', 'dark-theme', 'interactive'],
    status: 'prompt', experimental: false, related: { experiences: ['event-horizon', 'aurora'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 27. INK WASH — Future Nostalgia */
  reg({
    id: 'ink-wash', name: 'INK WASH', tagline: 'Brush strokes bleed across the page like ink meeting water — a calligraphy portfolio.',
    universe: 'future-nostalgia', industry: 'art', purpose: 'portfolio',
    audience: 'Calligraphers, painters and artists blending traditional and digital practice.',
    concept: 'Canvas 2D simulates ink wash effects. As the visitor scrolls, brush strokes appear and bleed, revealing content beneath. The aesthetic is traditional East Asian ink painting meets modern web. Muted tones with one vermillion accent.',
    experience: 'The meditative beauty of watching ink spread through wet paper.',
    signature: { name: 'Ink Bleed', how: 'Canvas 2D: each stroke is a series of circles with decreasing opacity along a bezier path. A blur filter simulates bleeding. Scroll position triggers strokes: each section has a predefined stroke path that "paints" as the visitor scrolls past. The ink layer sits over white, revealing content through globalCompositeOperation.' },
    tone: 'light', mood: ['meditative', 'artistic', 'traditional'],
    palette: [['bg','Rice Paper','#F5F0E8','Warm white'],['surface','Parchment','#EDE5D8','Cards'],['ink','Sumi','#1A1A1A','Ink black'],['muted','Wash Grey','#8A8A80','Diluted ink'],['accent','Vermillion','#CC3322','Seal red'],['accent2','Indigo','#2A3A6A','Deep ink']],
    type: { display: 'Newsreader', body: 'Source Serif 4', mono: null, notes: 'Newsreader for brush-like headlines.' },
    layout: 'Full-viewport ink canvas over content.', nav: 'Minimal — seal stamp as home link.', hero: 'Blank rice paper; first stroke on scroll.', cta: '"View the collection"', footer: 'Artist seal and name.',
    routes: [], sections: [
      { name: 'First Stroke', content: 'Artist name revealed by ink stroke.', layout: 'Centred.', visuals: 'Ink stroke paints across.', motion: 'Scroll triggers stroke.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Works 1–4', content: 'Four portfolio pieces.', layout: 'Alternating layout.', visuals: 'Each revealed by a different stroke style.', motion: 'Scroll-linked painting.', interaction: 'Click for detail.', responsive: 'Stack.' },
      { name: 'Process', content: 'Artist statement.', layout: 'Narrow centred.', visuals: 'Wash background.', motion: 'Fade in.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Contact', content: 'Email and exhibitions.', layout: 'Centred.', visuals: 'Final seal stamp.', motion: 'Stamp appears.', interaction: 'Email link.', responsive: 'Same.' }
    ],
    motion: { entrance: 'Paper texture appears.', hero: 'First brush stroke on scroll.', scroll: 'Strokes paint as sections enter.', camera: 'None.', hover: 'None.', click: 'Portfolio detail.', timing: 'Smooth bezier strokes.', exit: 'None.', reduced: 'All strokes pre-painted. Static layout.' },
    scene: null, tech: { rendering: 'Canvas 2D brush simulation.', libraries: [], components: 'ink.js, strokes.js, ui.js.', state: 'Stroke progress per section.', budget: 'Under 50 KB.' },
    render: ['canvas2d'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'light',
    a11y: ['Canvas is decorative overlay.', 'Content in HTML beneath.', 'Reduced motion: static.'], tags: ['canvas2d', 'ink', 'calligraphy', 'art', 'light-theme', 'scroll-driven'],
    status: 'prompt', experimental: false, related: { experiences: ['neural-bloom', 'herbarium'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 28. NEON DISTRICT — Digital Dreamscapes */
  reg({
    id: 'neon-district', name: 'NEON DISTRICT', tagline: 'A cyberpunk city street glows with neon — explore the shops and find the content.',
    universe: 'digital-dreamscapes', industry: 'entertainment', purpose: 'interactive',
    audience: 'Entertainment companies, game studios and brands targeting a young, tech-savvy audience.',
    concept: 'A side-scrolling cyberpunk street scene built with CSS layers. Neon signs glow with CSS text-shadow and animation. Each "shop" is a content section (About, Work, Services, Contact). The visitor walks left/right with arrow keys or swipe. Rain falls as CSS particles.',
    experience: 'Exploring a rain-soaked neon city and discovering what each doorway holds.',
    signature: { name: 'Neon Glow', how: 'CSS text-shadow with multiple layers creates neon glow. Keyframe animations pulse the glow. The street is a horizontally scrolling container with CSS perspective for depth. Rain is CSS animation on small div elements falling. Each shop door is a clickable section that expands into content.' },
    tone: 'dark', mood: ['cyberpunk', 'immersive', 'energetic'],
    palette: [['bg','Night','#08080C','Dark city'],['surface','Concrete','#181820','Building walls'],['ink','Neon White','#F0F0FF','Text'],['muted','Rain Grey','#5A5A70','Secondary'],['accent','Hot Pink','#FF1188','Neon sign 1'],['accent2','Electric Blue','#00BBFF','Neon sign 2']],
    type: { display: 'Orbitron', body: 'Inter', mono: 'JetBrains Mono', notes: 'Orbitron for neon sign headings.' },
    layout: 'Horizontally scrolling street scene.', nav: 'Arrow key / swipe navigation indicator.', hero: 'Street entrance with "Welcome to the District" neon sign.', cta: '"Enter a shop"', footer: 'Hidden — accessible from last shop.',
    routes: [], sections: [
      { name: 'Street', content: 'Cyberpunk street with buildings and signs.', layout: 'Horizontal scroll.', visuals: 'Neon signs, rain, parallax layers.', motion: 'Rain falls, signs pulse.', interaction: 'Arrow keys / swipe to move.', responsive: 'Vertical scroll with same aesthetic on mobile.' },
      { name: 'Shop: About', content: 'Company info.', layout: 'Expandable from shop door.', visuals: 'Interior lit by neon.', motion: 'Door opens.', interaction: 'Click door.', responsive: 'Standard section on mobile.' },
      { name: 'Shop: Work', content: 'Portfolio grid.', layout: 'Expandable.', visuals: 'Neon-lit gallery.', motion: 'Door opens.', interaction: 'Click door.', responsive: 'Standard.' },
      { name: 'Shop: Contact', content: 'Contact form (decorative).', layout: 'Expandable.', visuals: 'Dim interior.', motion: 'Door opens.', interaction: 'Form.', responsive: 'Standard.' }
    ],
    motion: { entrance: 'Rain begins, neon signs flicker on.', hero: 'Signs pulse.', scroll: 'Horizontal street movement.', camera: 'Parallax layers at different speeds.', hover: 'Signs brighten.', click: 'Shop door opens.', timing: 'Smooth scroll; flickering neon.', exit: 'Walk off into the rain.', reduced: 'Static street image. Vertical sections.' },
    scene: null, tech: { rendering: 'CSS layers, text-shadow, keyframes.', libraries: [], components: 'street.js, rain.js, shops.js, neon.js.', state: 'Scroll position, open shop.', budget: 'Under 60 KB.' },
    render: ['css'], is3D: false, complexity: 'advanced', interactivity: 'playable', perf: 'light',
    a11y: ['Keyboard navigation.', 'Content accessible without horizontal scroll.', 'Reduced motion: static layout.'], tags: ['css', 'cyberpunk', 'neon', 'entertainment', 'dark-theme', 'interactive', 'horizontal-scroll'],
    status: 'prompt', experimental: false, related: { experiences: ['retro-terminal', 'signal'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 29. TESSELLATE — Beyond Minimalism */
  reg({
    id: 'tessellate', name: 'TESSELLATE', tagline: 'Geometric tiles shift and rearrange to reveal content — a living mosaic.',
    universe: 'beyond-minimalism', industry: 'architecture', purpose: 'portfolio',
    audience: 'Architecture firms and interior designers presenting project portfolios.',
    concept: 'The page is a grid of geometric tiles (triangles, hexagons, squares) that rearrange on scroll and hover. Content appears as tiles move apart. The palette is monochrome with one gold accent. Each project is a tile cluster.',
    experience: 'The precision of geometry in motion — orderly yet surprising.',
    signature: { name: 'Tile Shuffle', how: 'CSS Grid with clip-path shapes. On scroll (Intersection Observer), tiles transition their grid positions and clip-paths using CSS transitions. FLIP animation pattern for smooth rearrangement. Tiles move apart to reveal content cards underneath.' },
    tone: 'light', mood: ['precise', 'architectural', 'sophisticated'],
    palette: [['bg','White','#FAFAFA','Clean field'],['surface','Concrete','#E8E5E0','Tile fill'],['ink','Graphite','#222228','Text'],['muted','Stone','#8A8880','Secondary'],['accent','Gold','#B89A5A','Accent line'],['accent2','Charcoal','#333338','Dark tile']],
    type: { display: 'DM Serif Display', body: 'Inter', mono: null, notes: 'DM Serif for architectural elegance.' },
    layout: 'Tile mosaic that rearranges into content layouts.', nav: 'Thin top bar.', hero: 'Full mosaic that parts to reveal firm name.', cta: '"View projects"', footer: 'Minimal.',
    routes: [], sections: [
      { name: 'Mosaic Hero', content: 'Firm name revealed by parting tiles.', layout: 'Full viewport grid.', visuals: 'Geometric tiles.', motion: 'Tiles part on load.', interaction: 'Hover shifts tiles.', responsive: 'Fewer, larger tiles.' },
      { name: 'Projects', content: 'Four architecture projects.', layout: 'Tiles rearrange into project cards.', visuals: 'Project images in tile shapes.', motion: 'Scroll triggers rearrangement.', interaction: 'Click for detail.', responsive: 'Standard grid.' },
      { name: 'Philosophy', content: 'Firm statement.', layout: 'Tiles form a frame around text.', visuals: 'Gold accent tiles.', motion: 'Frame assembles.', interaction: 'None.', responsive: 'Standard.' },
      { name: 'Contact', content: 'Address and email.', layout: 'Tiles settle into final pattern.', visuals: 'Minimal tile border.', motion: 'Final arrangement.', interaction: 'Links.', responsive: 'Same.' }
    ],
    motion: { entrance: 'Tiles assemble from scattered.', hero: 'Parting reveal.', scroll: 'Rearrangement per section.', camera: 'None.', hover: 'Nearby tiles shift.', click: 'Project detail.', timing: 'FLIP transitions 0.6 s.', exit: 'Tiles scatter.', reduced: 'Standard grid layout, no tile motion.' },
    scene: null, tech: { rendering: 'CSS Grid + clip-path + FLIP.', libraries: [], components: 'tiles.js, flip.js, ui.js.', state: 'Tile positions array, scroll state.', budget: 'Under 45 KB.' },
    render: ['css'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'light',
    a11y: ['Content in DOM order.', 'Tiles decorative.', 'Reduced motion: static.'], tags: ['css', 'geometric', 'architecture', 'light-theme', 'scroll-driven', 'FLIP'],
    status: 'prompt', experimental: false, related: { experiences: ['paper-fold', 'monolith'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 30. SOUND GARDEN — Synthetic Life */
  reg({
    id: 'sound-garden', name: 'SOUND GARDEN', tagline: 'Click to plant sounds — each grows into a visual organism that plays its note.',
    universe: 'synthetic-life', industry: 'music', purpose: 'interactive',
    audience: 'Music apps, sound design studios and interactive art installations.',
    concept: 'A blank canvas where the visitor plants "sound seeds" by clicking. Each seed grows into a unique visual organism (procedural SVG shape) that plays a musical note via Web Audio. Multiple organisms create a generative composition. The garden persists for the session.',
    experience: 'The joy of creating music by growing a garden of living sounds.',
    signature: { name: 'Audio Flora', how: 'Click spawns an SVG group at that position. A growth animation (scaling + path morphing) plays over 2 s. Simultaneously, Web Audio oscillator plays a note from a pentatonic scale (based on Y position = pitch, X = pan). Each organism has a unique shape from a procedural SVG path generator. Organisms pulse to a shared BPM.' },
    tone: 'dark', mood: ['creative', 'generative', 'playful'],
    palette: [['bg','Dark Earth','#0A0E08','Garden soil'],['surface','Night Green','#141A14','Panels'],['ink','Pale Green','#C8E8C0','Text'],['muted','Moss','#5A7A50','Secondary'],['accent','Bioluminescent','#44FF88','Growth glow'],['accent2','Pollen','#FFDD44','Highlights']],
    type: { display: 'Space Grotesk', body: 'Inter', mono: 'JetBrains Mono', notes: 'Space Grotesk for headings.' },
    layout: 'Full-viewport garden canvas; instruction overlay.', nav: 'None — instruction tooltip.', hero: 'Empty garden with "Click to plant" prompt.', cta: '"Start planting"', footer: 'Hidden.',
    routes: [], sections: [
      { name: 'Invitation', content: 'A concise explanation that planting creates optional sound, plus a Start audio button and a silent-use promise.', layout: 'Centred introduction over a still garden field.', visuals: 'One dormant seed and a simple frequency legend.', motion: 'The seed brightens only after explicit activation; nothing moves or plays automatically.', interaction: 'Start audio requests user activation, while Continue silently enters without creating an AudioContext.', responsive: 'Keep both choices visible without overlaying the instruction text.' },
      { name: 'Seed Palette', content: 'Five labelled seed types mapped to a pentatonic scale, instrument timbre and colour.', layout: 'Compact toolbar above the garden with one selected seed.', visuals: 'Original SVG seed symbols paired with text labels.', motion: 'Selection uses colour and a short scale change, never animation alone.', interaction: 'Arrow keys change seed, Enter confirms and touch targets are at least 44 px.', responsive: 'Wrap into a two-row toolbar with the selected seed announced in a live region.' },
      { name: 'Garden', content: 'Interactive sound garden containing the visitor’s planted organisms and an equivalent ordered text list.', layout: 'Large SVG canvas beside a semantic specimen list.', visuals: 'Procedural organisms derived from seed type, position and note.', motion: 'A planted organism grows once and can pulse to the shared beat.', interaction: 'Click or keyboard plants; selecting an organism plays its note only when audio is enabled.', responsive: 'Use the full-width SVG above the specimen list and support keyboard planting at the current cursor position.' },
      { name: 'Composition Console', content: 'Tempo, master volume, mute, pause motion, clear garden and session-reset controls.', layout: 'Persistent labelled control panel below the garden rather than an overlapping bar.', visuals: 'Minimal dark controls with current numeric values shown as text.', motion: 'No entrance animation; state changes are immediate.', interaction: 'Native range and button controls with announcements for destructive clear and audio state.', responsive: 'Two-column control grid becomes one column without hiding labels or values.' },
      { name: 'Session Score', content: 'A chronological list of planted notes, seed names and timing, with an export of the session as JSON—not recorded audio.', layout: 'Scrollable score followed by implementation and privacy notes.', visuals: 'Monospace event rows with matching organism colour markers.', motion: 'New rows appear without moving existing content when reduced motion is active.', interaction: 'Copy score and download JSON buttons; reset requires confirmation.', responsive: 'Use a vertically scrolling list with no horizontal dependency.' }
    ],
    motion: { entrance: 'Soil texture fades in.', hero: 'First seed waits.', scroll: 'No scroll — single viewport.', camera: 'None.', hover: 'Organism brightens.', click: 'Plant new organism.', timing: 'Growth 2 s ease-out; pulse to BPM.', exit: 'Organisms fade.', reduced: 'No auto-pulse. Static organisms. Click still plants.' },
    scene: null, tech: { rendering: 'SVG + Web Audio API.', libraries: [], components: 'garden.js, organisms.js, audio.js.', state: 'Organism array with positions, notes, shapes.', budget: 'Under 50 KB.' },
    render: ['svg', 'webaudio'], is3D: false, complexity: 'advanced', interactivity: 'playable', perf: 'light',
    a11y: ['Each organism has aria-label with its note.', 'Keyboard: space plants at centre, arrows move.', 'Reduced motion: static.'], tags: ['svg', 'web-audio', 'generative', 'music', 'dark-theme', 'interactive'],
    status: 'prompt', experimental: false, related: { experiences: ['echo', 'herbarium'], components: [] }, version: 2, addedAt: '2026-12-09'
  });

  /* 31. GLASS MORPHISM — Spatial Futures */
  reg({
    id: 'glass-morphism', name: 'GLASS MORPHISM', tagline: 'Frosted glass panels float over a gradient sky — a weather app concept.',
    universe: 'spatial-futures', industry: 'weather', purpose: 'product',
    audience: 'Weather apps and dashboard products embracing glassmorphism design.',
    concept: 'Frosted glass cards (backdrop-filter: blur) float at different depths over an animated gradient sky. The sky changes with scroll (dawn → day → dusk → night). Weather data appears on the glass cards. The glass panels have subtle parallax on mouse movement.',
    experience: 'Looking through frosted windows at a beautiful sky that never stops changing.',
    signature: { name: 'Frosted Panels', how: 'backdrop-filter: blur(20px) saturate(1.5) on cards with semi-transparent white backgrounds. The sky is a CSS gradient animated with @keyframes (hue rotation). Scroll position maps to time-of-day, shifting gradient stops. Cards have CSS perspective transform driven by mouse position for a floating effect.' },
    tone: 'light', mood: ['airy', 'modern', 'clean'],
    palette: [['bg','Sky','#E8F0FF','Dawn sky start'],['surface','Glass','#FFFFFF','Frosted card at 30% opacity'],['ink','Dark Blue','#1A2A4A','Text'],['muted','Cloud Grey','#7A8AA0','Secondary'],['accent','Sun Gold','#FFCC44','Temperature, highlights'],['accent2','Rain Blue','#4488DD','Precipitation']],
    type: { display: 'DM Sans', body: 'Inter', mono: 'JetBrains Mono', notes: 'DM Sans for clean, airy headings.' },
    layout: 'Floating glass cards over full-viewport gradient sky.', nav: 'Glass nav bar.', hero: 'Large temperature card over dawn sky.', cta: '"Check forecast"', footer: 'Glass footer bar.',
    routes: [], sections: [
      { name: 'Current', content: 'Temperature, conditions, location.', layout: 'Large centred glass card.', visuals: 'Frosted glass over gradient sky.', motion: 'Sky gradient shifts on scroll.', interaction: 'Mouse parallax on card.', responsive: 'Full-width card.' },
      { name: 'Hourly', content: 'Hourly forecast row (decorative data).', layout: 'Horizontal glass strip.', visuals: 'Icons on frosted glass.', motion: 'Slides in.', interaction: 'Scroll horizontally.', responsive: 'Same.' },
      { name: 'Weekly', content: 'Seven-day forecast.', layout: 'Glass card grid.', visuals: 'Cards at different depths.', motion: 'Stagger in with parallax.', interaction: 'Hover lifts card.', responsive: 'Stack.' },
      { name: 'Details', content: 'UV, humidity, wind, pressure.', layout: 'Small glass cards.', visuals: 'Icons and values.', motion: 'Fade in.', interaction: 'None.', responsive: 'Grid.' }
    ],
    motion: { entrance: 'Sky brightens, cards float in.', hero: 'Continuous gradient shift.', scroll: 'Time-of-day progression.', camera: 'Mouse parallax.', hover: 'Card lifts.', click: 'None.', timing: 'Smooth gradient; snappy cards.', exit: 'Night sky.', reduced: 'Static sky. Cards appear instantly.' },
    scene: null, tech: { rendering: 'CSS backdrop-filter + gradient animation.', libraries: [], components: 'sky.js, cards.js, ui.js.', state: 'Scroll = time, mouse position.', budget: 'Under 30 KB.' },
    render: ['css'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'light',
    a11y: ['Cards have solid fallback bg for browsers without backdrop-filter.', 'All data in HTML.', 'Reduced motion: static sky.'], tags: ['css', 'glassmorphism', 'weather', 'light-theme', 'scroll-driven', 'parallax'],
    status: 'prompt', experimental: false, related: { experiences: ['zero-gravity', 'soft-matter'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 32. VINYL — Future Nostalgia */
  reg({
    id: 'vinyl', name: 'VINYL', tagline: 'A record spins on a turntable — scroll to browse the album collection.',
    universe: 'future-nostalgia', industry: 'music', purpose: 'product',
    audience: 'Music labels, vinyl shops and artists presenting album releases.',
    concept: 'A CSS turntable with a spinning record occupies the top of the page. Scrolling changes the album: the record sleeve slides out, the label changes, and album info updates. The tone arm moves to match. Below, a track listing and album notes. Warm, analogue aesthetic.',
    experience: 'The ritual of pulling a record from its sleeve and placing the needle.',
    signature: { name: 'Spinning Platter', how: 'CSS animation: rotate 360deg infinite linear on a circular div with grooves (repeating-radial-gradient). Record label is a centred div with album art. Scroll position maps to album index. Sleeve slides with translateX. Tone arm rotates with a transform-origin at its pivot point.' },
    tone: 'dark', mood: ['nostalgic', 'warm', 'rhythmic'],
    palette: [['bg','Walnut','#1A1410','Dark wood'],['surface','Leather','#2A2018','Card/shelf'],['ink','Cream','#F0E8D8','Text'],['muted','Dust','#8A7A68','Secondary'],['accent','Red Label','#CC3322','Labels, accents'],['accent2','Gold Foil','#C4A44A','Premium highlights']],
    type: { display: 'Libre Baskerville', body: 'Inter', mono: null, notes: 'Libre Baskerville for album titles.' },
    layout: 'Turntable top half; album info bottom half.', nav: 'Album count and arrows.', hero: 'Spinning record with current album.', cta: '"Play the collection"', footer: 'Label credits.',
    routes: [], sections: [
      { name: 'Turntable', content: 'Spinning record with tone arm.', layout: 'Full-width top half.', visuals: 'Record grooves, label, tone arm.', motion: 'Continuous spin; sleeve slide on album change.', interaction: 'Scroll changes album.', responsive: 'Smaller turntable.' },
      { name: 'Album Info', content: 'Title, artist, year, description.', layout: 'Below turntable.', visuals: 'None.', motion: 'Crossfade on album change.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Track List', content: 'Numbered tracks with durations.', layout: 'List.', visuals: 'None.', motion: 'Stagger in.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Collection', content: 'Grid of album covers.', layout: 'Grid below.', visuals: 'Album art placeholders.', motion: 'Stagger.', interaction: 'Click to spin that album.', responsive: 'Grid.' }
    ],
    motion: { entrance: 'Record slides out of sleeve.', hero: 'Continuous spin.', scroll: 'Album changes with snap.', camera: 'None.', hover: 'Collection covers tilt.', click: 'Jump to album.', timing: 'Sleeve slide 0.5 s; spin continuous.', exit: 'Record slides back into sleeve.', reduced: 'No spin. Static album display.' },
    scene: null, tech: { rendering: 'CSS gradients + animations.', libraries: [], components: 'turntable.js, albums.js, ui.js.', state: 'Current album index.', budget: 'Under 40 KB.' },
    render: ['css'], is3D: false, complexity: 'considered', interactivity: 'interactive', perf: 'light',
    a11y: ['Album info in HTML.', 'Turntable decorative.', 'Keyboard: left/right changes album.', 'Reduced motion: no spin.'], tags: ['css', 'music', 'vinyl', 'retro', 'dark-theme', 'interactive'],
    status: 'prompt', experimental: false, related: { experiences: ['chronos', 'retro-terminal'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 33. TOPOLOGY — Machine Intelligence */
  reg({
    id: 'topology', name: 'TOPOLOGY', tagline: 'A network topology map that visualises your infrastructure in real time.',
    universe: 'machine-intelligence', industry: 'devops', purpose: 'dashboard',
    audience: 'DevOps teams and cloud companies visualising system architecture.',
    concept: 'An SVG network diagram where nodes represent services and edges represent connections. Nodes pulse with "health" status (green/amber/red). The visitor can drag nodes to rearrange. Click reveals service details. Dark theme with status colours.',
    experience: 'The control-room confidence of seeing your entire system at a glance.',
    signature: { name: 'Live Topology', how: 'SVG with draggable circle nodes and line/path edges. A force simulation gently positions nodes. Simulated health updates (setInterval) change node stroke colour and add pulse animations. Click opens a detail panel. Drag uses pointer events to update node position and connected edges.' },
    tone: 'dark', mood: ['technical', 'confident', 'focused'],
    palette: [['bg','Terminal','#0C1018','Dark background'],['surface','Panel','#161C28','Detail panels'],['ink','Light','#D8DCE0','Text'],['muted','Slate','#5868A0','Secondary'],['accent','Healthy Green','#44DD66','Status: OK'],['accent2','Alert Amber','#FFAA22','Status: warning']],
    type: { display: 'Space Grotesk', body: 'Inter', mono: 'JetBrains Mono', notes: 'Mono for service names and IPs.' },
    layout: 'Full-viewport topology; detail panel right.', nav: 'Dark toolbar with filter controls.', hero: 'Topology map fills viewport.', cta: '"Monitor your stack"', footer: 'Status summary.',
    routes: [], sections: [
      { name: 'Operations Toolbar', content: 'Environment selector, service search, status filters, last-updated time and a labelled refresh action.', layout: 'Stable toolbar above the visualization, never on top of the map.', visuals: 'Compact controls with text and status icons.', motion: 'No decorative motion; refresh state uses text and a progress indicator.', interaction: 'Keyboard-operable filters update both the map and service list.', responsive: 'Wrap controls into labelled rows and keep search first at 360 px.' },
      { name: 'Topology Map', content: 'Network topology SVG plus a synchronized semantic list of services and connections.', layout: 'Map occupies the primary column; service list remains available beside it.', visuals: 'Nodes, directional edges and status badges use shape and text as well as colour.', motion: 'Health changes may pulse once, then settle; force layout stops after stabilization.', interaction: 'Drag with pointer, move nodes with keyboard commands and select a node for detail.', responsive: 'Replace free drag with zoom controls and a grouped service list; do not depend on pinch gestures.' },
      { name: 'Service Detail', content: 'Selected service owner, status, dependency summary, latest metrics and explicit data timestamp.', layout: 'Right-side panel associated with the selected node.', visuals: 'Status badge, text metrics and a labelled static sparkline.', motion: 'Panel crossfades without moving focus; reduced motion removes the transition.', interaction: 'Close returns focus to the selected node; dependency links select related nodes.', responsive: 'Render as an in-flow section below the map rather than a modal bottom sheet.' },
      { name: 'Incident Timeline', content: 'Chronological synthetic incident events clearly labelled as demonstration data.', layout: 'Full-width timeline beneath the map and service detail.', visuals: 'Severity icons, timestamps and service names in a readable list.', motion: 'New simulated events do not auto-scroll or flash.', interaction: 'Filters select severity and service; each event links back to the affected service.', responsive: 'Single-column event list with timestamp before summary.' },
      { name: 'Status Legend and Summary', content: 'Definitions for healthy, degraded, unavailable and unknown states, followed by aggregate counts and data limitations.', layout: 'Persistent legend beside a textual status summary and compact footer.', visuals: 'Every state combines icon, label and colour.', motion: 'Static in all motion modes.', interaction: 'Legend buttons filter the map and expose pressed state.', responsive: 'Place the legend before summary counts and allow labels to wrap.' }
    ],
    motion: { entrance: 'Nodes appear one by one.', hero: 'Continuous health pulses.', scroll: 'None — single viewport.', camera: 'Pan and zoom.', hover: 'Node and edges highlight.', click: 'Detail panel.', timing: 'Smooth drag; pulse 1 s.', exit: 'None.', reduced: 'Static diagram. No pulses.' },
    scene: null, tech: { rendering: 'SVG + pointer events.', libraries: [], components: 'topology.js, force.js, detail.js.', state: 'Node/edge arrays, health states.', budget: 'Under 60 KB.' },
    render: ['svg'], is3D: false, complexity: 'advanced', interactivity: 'playable', perf: 'light',
    a11y: ['Nodes are SVG groups with role and aria-label.', 'Keyboard navigation.', 'Reduced motion: static.'], tags: ['svg', 'devops', 'topology', 'dark-theme', 'interactive', 'draggable'],
    status: 'prompt', experimental: false, related: { experiences: ['signal', 'grid-city'], components: [] }, version: 2, addedAt: '2026-12-09'
  });

  /* 34. BLOOM — Digital Dreamscapes */
  reg({
    id: 'bloom', name: 'BLOOM', tagline: 'Flowers open in slow motion as you scroll through a botanical beauty brand.',
    universe: 'digital-dreamscapes', industry: 'beauty', purpose: 'brand',
    audience: 'Beauty brands, perfumeries and botanical skincare lines.',
    concept: 'SVG flower illustrations open their petals as the visitor scrolls, revealing product information inside. Each flower is a different product line. The petal opening uses SVG path morphing driven by scroll position. Soft, feminine colour palette.',
    experience: 'The unhurried beauty of watching a flower open — each petal reveals a secret.',
    signature: { name: 'Petal Unfurl', how: 'SVG paths for each petal, morphed between closed and open states using path interpolation driven by scroll position (Intersection Observer). Each petal is a separate path element with its own morph target. Opening is staggered: outer petals first, inner last. Centre of the flower holds a product image placeholder.' },
    tone: 'light', mood: ['feminine', 'luxurious', 'natural'],
    palette: [['bg','Petal White','#FFF8F5','Soft warm white'],['surface','Blush','#FFF0F0','Cards'],['ink','Plum','#3A2030','Text'],['muted','Rose Grey','#9A8088','Secondary'],['accent','Rose','#DD6688','Primary'],['accent2','Sage','#88AA88','Secondary']],
    type: { display: 'Cormorant Garamond', body: 'Inter', mono: null, notes: 'Cormorant italic for botanical elegance.' },
    layout: 'Single column of flowers that open on scroll.', nav: 'Thin bar with brand name.', hero: 'Closed bud that begins opening.', cta: '"Discover the range"', footer: 'Brand credits.',
    routes: [], sections: [
      { name: 'Bud', content: 'Brand name inside a closed flower.', layout: 'Full viewport centred.', visuals: 'SVG closed bud.', motion: 'Begins opening on scroll.', interaction: 'None.', responsive: 'Smaller SVG.' },
      { name: 'Product 1–3', content: 'Three products, each in a flower.', layout: 'Stacked, centred.', visuals: 'Flower opens to reveal product.', motion: 'Scroll-linked petal morph.', interaction: 'Hover brightens petals.', responsive: 'Same, smaller.' },
      { name: 'Ingredients', content: 'Key ingredients list.', layout: 'Narrow centred.', visuals: 'Petal border decorations.', motion: 'Fade in.', interaction: 'None.', responsive: 'Same.' },
      { name: 'CTA', content: 'Shop link.', layout: 'Centred in final flower.', visuals: 'Flower fully open.', motion: 'Last petal reveals CTA.', interaction: 'Button.', responsive: 'Same.' }
    ],
    motion: { entrance: 'First bud appears.', hero: 'Petal opening begins.', scroll: 'Each flower opens as it enters.', camera: 'None.', hover: 'Petals brighten.', click: 'CTA.', timing: 'Smooth scroll mapping; staggered petals.', exit: 'All flowers open.', reduced: 'All flowers pre-opened. Static layout.' },
    scene: null, tech: { rendering: 'SVG path morphing.', libraries: [], components: 'flowers.js, morph.js, ui.js.', state: 'Petal morph progress per flower.', budget: 'Under 50 KB.' },
    render: ['svg'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'light',
    a11y: ['Product info in HTML.', 'SVG decorative.', 'Reduced motion: open flowers.'], tags: ['svg', 'botanical', 'beauty', 'light-theme', 'scroll-driven', 'morph'],
    status: 'prompt', experimental: false, related: { experiences: ['herbarium', 'soft-matter'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 35. CIPHER — Machine Intelligence */
  reg({
    id: 'cipher', name: 'CIPHER', tagline: 'Encrypted text decodes as you scroll — a cybersecurity firm that earns your trust character by character.',
    universe: 'machine-intelligence', industry: 'cybersecurity', purpose: 'brand',
    audience: 'Cybersecurity companies and infosec consultancies.',
    concept: 'All text starts as random characters (cipher text). As sections enter the viewport, characters decode one by one into readable text, like a decryption animation. The effect is fast but noticeable. Green-on-dark terminal aesthetic with modern typography.',
    experience: 'The suspense of watching a secret message reveal itself.',
    signature: { name: 'Decode Reveal', how: 'Each text element has its characters wrapped in spans. On viewport entry, a staggered interval replaces random characters with the real ones, left to right, 10 ms per character. The random characters cycle through a cipher alphabet (hex, symbols) before settling on the real character. Pure DOM manipulation.' },
    tone: 'dark', mood: ['mysterious', 'technical', 'confident'],
    palette: [['bg','Vault Black','#080A10','Secure dark'],['surface','Panel','#121620','Cards'],['ink','Terminal Green','#44DD88','Decoded text'],['muted','Cipher Grey','#446655','Encrypted text'],['accent','Red Alert','#FF4444','Warnings'],['accent2','Blue Key','#4488FF','Links']],
    type: { display: 'Space Grotesk', body: 'JetBrains Mono', mono: 'JetBrains Mono', notes: 'Monospace everywhere for cipher feel.' },
    layout: 'Single column; each section decodes on scroll.', nav: 'Already-decoded nav bar.', hero: 'Company name decoding animation.', cta: '"Request assessment"', footer: 'Decoded last.',
    routes: [], sections: [
      { name: 'Hero', content: 'Company name and tagline.', layout: 'Full viewport centred.', visuals: 'Cipher text decoding.', motion: 'Character-by-character decode.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Services', content: 'Four security services.', layout: 'Grid.', visuals: 'Cards decode on entry.', motion: 'Staggered decode.', interaction: 'Hover re-encodes then decodes.', responsive: 'Stack.' },
      { name: 'Approach', content: 'Methodology description.', layout: 'Narrow centred.', visuals: 'Text decodes paragraph by paragraph.', motion: 'Scroll-triggered decode.', interaction: 'None.', responsive: 'Same.' },
      { name: 'CTA', content: 'Contact form.', layout: 'Centred card.', visuals: 'Card decodes.', motion: 'Decode.', interaction: 'Form.', responsive: 'Full width.' }
    ],
    motion: { entrance: 'Hero cipher text appears.', hero: 'Decode animation.', scroll: 'Each section decodes on entry.', camera: 'None.', hover: 'Re-encrypt then re-decode.', click: 'CTA.', timing: '10 ms/char decode; 3 cycles before settling.', exit: 'None.', reduced: 'All text pre-decoded. No animation.' },
    scene: null, tech: { rendering: 'DOM text manipulation.', libraries: [], components: 'cipher.js, decode.js, ui.js.', state: 'Decoded state per section.', budget: 'Under 30 KB.' },
    render: ['css'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'light',
    a11y: ['Real text in DOM from the start (visually hidden, aria-live).', 'Cipher is visual effect only.', 'Reduced motion: instant reveal.'], tags: ['dom', 'text-effect', 'cybersecurity', 'dark-theme', 'scroll-driven'],
    status: 'prompt', experimental: false, related: { experiences: ['retro-terminal', 'signal'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 36. SPECTRUM — Post-Digital Editorial */
  reg({
    id: 'spectrum', name: 'SPECTRUM', tagline: 'A magazine that changes its entire colour scheme as you turn the page.',
    universe: 'post-digital-editorial', industry: 'media', purpose: 'editorial',
    audience: 'Digital magazines, online publications and editorial platforms.',
    concept: 'Each "page" (full-viewport section) has a completely different colour scheme, typeface pairing and mood. The transition between pages is a smooth colour crossfade. Content is editorial: articles, pull quotes, images. The variety shows editorial range.',
    experience: 'The surprise of each page turn revealing a completely different world.',
    signature: { name: 'Page Mood Shift', how: 'Each section defines CSS custom properties (--bg, --ink, --accent, --display-font). On scroll snap to each section, the properties transition via a 0.5 s CSS transition on the root. Each section loads its own Google Font display face. Sections use scroll-snap-type: y mandatory.' },
    tone: 'mixed', mood: ['diverse', 'editorial', 'surprising'],
    palette: [['bg','Variable','#FFFFFF','Changes per section'],['surface','Variable','#F5F5F5','Changes'],['ink','Variable','#111111','Changes'],['muted','Variable','#888888','Changes'],['accent','Variable','#FF0000','Changes'],['accent2','Variable','#0000FF','Changes']],
    type: { display: 'Variable per section', body: 'Inter', mono: null, notes: 'Each section has a different display font.' },
    layout: 'Full-viewport scroll-snap sections.', nav: 'Page counter.', hero: 'First editorial spread.', cta: '"Subscribe"', footer: 'On last page.',
    routes: [], sections: [
      { name: 'Cover', content: 'Magazine title and cover story.', layout: 'Full viewport.', visuals: 'Bold type, single colour.', motion: 'Snap into view.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Feature 1', content: 'Long-form article excerpt.', layout: 'Two-column.', visuals: 'Completely new palette and type.', motion: 'Colour crossfade from cover.', interaction: 'None.', responsive: 'Single column.' },
      { name: 'Feature 2', content: 'Photo essay.', layout: 'Full-bleed images.', visuals: 'Third palette.', motion: 'Crossfade.', interaction: 'None.', responsive: 'Stack.' },
      { name: 'Feature 3', content: 'Interview format.', layout: 'Q&A layout.', visuals: 'Fourth palette.', motion: 'Crossfade.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Subscribe', content: 'Subscription CTA.', layout: 'Centred.', visuals: 'Fifth palette.', motion: 'Final crossfade.', interaction: 'Button.', responsive: 'Full width.' }
    ],
    motion: { entrance: 'Cover fades in.', hero: 'Snap scroll.', scroll: 'Snap between sections with colour crossfade.', camera: 'None.', hover: 'None.', click: 'CTA.', timing: 'Scroll snap + 0.5 s colour transition.', exit: 'None.', reduced: 'No transition. Instant colour change.' },
    scene: null, tech: { rendering: 'CSS custom properties + scroll-snap.', libraries: [], components: 'magazine.js, themes.js, ui.js.', state: 'Current section index.', budget: 'Under 35 KB.' },
    render: ['css'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'light',
    a11y: ['Standard HTML content.', 'Colour contrast verified per theme.', 'Reduced motion: instant changes.'], tags: ['css', 'editorial', 'magazine', 'mixed-theme', 'scroll-snap'],
    status: 'prompt', experimental: false, related: { experiences: ['chronos', 'kinetic-type'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

})();
