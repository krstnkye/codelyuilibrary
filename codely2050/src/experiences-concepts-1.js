/* Codely 2050 — Prompt-only experiences batch 1 (IDs 10–23)
   These are complete blueprints without live demos — concept previews only. */
(function () {
  'use strict';
  function reg(e) { (window.C2050_EXPERIENCES = window.C2050_EXPERIENCES || []).push(e); }

  /* 10. CHROMA 2050 — Liquid Dimensions */
  reg({
    id: 'chroma-2050', name: 'CHROMA 2050', tagline: 'A colour playground where hues melt, blend and react to the cursor like living pigments.',
    universe: 'liquid-dimensions', industry: 'design', purpose: 'tool', audience: 'Designers and colour enthusiasts exploring generative palettes.',
    concept: 'A full-screen canvas of metaball-like colour blobs that merge and separate as the pointer moves. The visitor picks base colours and watches them interact through simulated fluid dynamics. Sections below explain colour theory using the live canvas as illustration.',
    experience: 'The tactile pleasure of mixing paint digitally, with the precision of code.',
    signature: { name: 'Chromatic Fluid', how: 'Metaball distance fields rendered in a WebGL fragment shader. Each blob carries a colour; overlap zones blend via weighted average. Pointer position adds a repulsion force. The blobs drift on simplex-noise velocity fields.' },
    tone: 'light', mood: ['playful', 'creative', 'sensory'], paletteTag: 'prismatic',
    palette: [['bg','White','#FAFAFA','Clean canvas'],['surface','Light Grey','#F0F0F0','Cards'],['ink','Charcoal','#222228','Text'],['muted','Warm Grey','#888890','Secondary'],['accent','Hot Pink','#FF3388','Primary accent'],['accent2','Electric Cyan','#00CCDD','Secondary accent']],
    type: { display: 'Space Grotesk', body: 'Inter', mono: 'JetBrains Mono', notes: 'Space Grotesk geometric headlines; Inter body.' },
    layout: 'Full-screen canvas hero; card sections below.', nav: 'Thin top bar.', hero: 'Full-viewport metaball canvas with colour picker overlay.', cta: '"Start mixing"', footer: 'Minimal.',
    routes: [],
    sections: [
      { name: 'Canvas', content: 'Interactive metaball colour playground.', layout: 'Full viewport.', visuals: 'Colour blobs merging.', motion: 'Continuous blob drift.', interaction: 'Pointer repels blobs; colour picker changes palette.', responsive: 'Half resolution on mobile.' },
      { name: 'Theory', content: 'Colour harmony basics.', layout: 'Card grid.', visuals: 'Canvas samples illustrate each concept.', motion: 'Cards fade in.', interaction: 'None.', responsive: 'Stack.' },
      { name: 'Palettes', content: 'Four generated palettes from the current blend.', layout: 'Row of swatches.', visuals: 'Live-sampled from the canvas.', motion: 'Swatch reveal stagger.', interaction: 'Click to copy hex.', responsive: 'Stack.' },
      { name: 'Export', content: 'Copy CSS, download PNG.', layout: 'Narrow centred.', visuals: 'None.', motion: 'Fade in.', interaction: 'Copy/download buttons.', responsive: 'Full width.' }
    ],
    motion: { entrance: 'Blobs fade in over 1 s.', hero: 'Continuous drift.', scroll: 'Canvas stays fixed behind sections.', camera: 'None.', hover: 'Blobs repel.', click: 'Colour picker.', timing: 'Spring easing.', exit: 'Blobs merge to one.', reduced: 'Static gradient image.' },
    scene: null, tech: { rendering: 'WebGL metaball shader.', libraries: [], components: 'blobs.js, picker.js, ui.js.', state: 'Blob positions and colours.', budget: 'Under 90 KB.' },
    render: ['webgl'], is3D: false, complexity: 'advanced', interactivity: 'playable', perf: 'medium',
    a11y: ['Canvas aria-hidden; theory in HTML.', 'Colour picker uses labelled inputs.'], tags: ['webgl', 'colour', 'generative', 'interactive', 'light-theme'],
    status: 'prompt', experimental: false, related: { experiences: ['aether', 'bioform'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 11. INFINITE MUSEUM — Spatial Futures */
  reg({
    id: 'infinite-museum', name: 'INFINITE MUSEUM', tagline: 'An endless gallery that builds itself as you walk through it.',
    universe: 'spatial-futures', industry: 'art', purpose: 'gallery', audience: 'Digital galleries, NFT platforms and curators presenting collections online.',
    concept: 'A first-person perspective walk through procedurally generated museum rooms. Each room holds one artwork (image placeholder). Rooms generate ahead of the visitor and recycle behind. CSS 3D transforms create the perspective; no WebGL needed.',
    experience: 'The wonder of a museum that never ends and rearranges itself for every visit.',
    signature: { name: 'Infinite Corridor', how: 'CSS 3D perspective containers represent rooms. As the visitor scrolls (or uses arrow keys), the camera advances along a Z axis. Rooms behind are removed from DOM; rooms ahead are appended. Each room has randomised wall colour, frame size and lighting (CSS gradient overlays).' },
    tone: 'light', mood: ['contemplative', 'immersive', 'serene'], paletteTag: 'gallery-white',
    palette: [['bg','Gallery White','#F5F5F0','Walls'],['surface','Warm White','#EDEDE8','Floor/ceiling tint'],['ink','Graphite','#2A2A2E','Text'],['muted','Concrete','#8A8A8E','Captions'],['accent','Scarlet','#CC2222','Highlight/frame accent'],['accent2','Gold','#C49A2A','Secondary accent']],
    type: { display: 'Cormorant Garamond', body: 'Inter', mono: null, notes: 'Cormorant Garamond for artwork titles; Inter for body.' },
    layout: 'Full-viewport 3D space. Artwork info appears as floating labels.', nav: 'Minimal overlay: room counter and exit button.', hero: 'First room entrance with "Enter the Museum" prompt.', cta: '"Enter"', footer: 'Visible after exiting: credits.',
    routes: [],
    sections: [
      { name: 'Entrance', content: 'Museum name and "Enter" prompt.', layout: 'Centred overlay on first room.', visuals: 'Door frame in perspective.', motion: 'Door opens on click.', interaction: 'Click to enter.', responsive: 'Same.' },
      { name: 'Gallery Rooms', content: 'Artwork image, title, artist name placeholder per room.', layout: 'Each room a 3D box with artwork centred on far wall.', visuals: 'Perspective walls, soft shadow under frame.', motion: 'Scroll/keys advance. Rooms cross-fade.', interaction: 'Click artwork for detail overlay.', responsive: 'Simplified 2D card gallery on phones.' },
      { name: 'Detail Overlay', content: 'Large artwork, full description, related works.', layout: 'Full-screen overlay.', visuals: 'Dark backdrop, artwork centred.', motion: 'Zoom from gallery position.', interaction: 'Escape closes.', responsive: 'Standard overlay.' },
      { name: 'Exit', content: 'Credits and attribution.', layout: 'Narrow centred column.', visuals: 'None.', motion: 'Fade in.', interaction: 'None.', responsive: 'Same.' }
    ],
    motion: { entrance: 'First room slides into perspective over 1 s.', hero: 'Door frame perspective.', scroll: 'Scroll advances through rooms.', camera: 'translateZ on the perspective container.', hover: 'Artwork frame brightens.', click: 'Detail overlay.', timing: 'Ease-out 0.5 s room transitions.', exit: 'Rooms fade to white.', reduced: 'Simple card grid with fade transitions.' },
    scene: null, tech: { rendering: 'CSS 3D transforms, procedural DOM generation.', libraries: [], components: 'museum.js, rooms.js, detail.js, ui.js.', state: 'Current room index, generated rooms array.', budget: 'Under 60 KB.' },
    render: ['css3d'], is3D: false, complexity: 'advanced', interactivity: 'interactive', perf: 'light',
    a11y: ['Artworks are img with alt text.', 'Keyboard navigation with arrows.', 'Reduced motion: flat card grid.'], tags: ['css3d', 'gallery', 'procedural', 'art', 'light-theme', 'immersive'],
    status: 'prompt', experimental: false, related: { experiences: ['zero-gravity', 'liquid-archive'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 12. PRISMATIC — Liquid Dimensions */
  reg({
    id: 'prismatic', name: 'PRISMATIC', tagline: 'Light splits into colour as you scroll — a prism-inspired fashion lookbook.',
    universe: 'liquid-dimensions', industry: 'fashion', purpose: 'lookbook', audience: 'Fashion brands and photographers presenting seasonal collections.',
    concept: 'A chromatic aberration shader splits white light into a colour spectrum as the visitor scrolls. Fashion images appear through the prism, their edges splitting into RGB channels. The effect intensifies with scroll speed. Clean, editorial text floats alongside.',
    experience: 'Seeing familiar images transformed by light — each scroll reveals something new in the colour.',
    signature: { name: 'Chromatic Split', how: 'A WebGL post-processing shader applies per-channel UV offset to images. The offset direction and magnitude are driven by scroll velocity and position. At rest, the image is clean; fast scrolling splits channels up to 20 px apart. A radial gradient mask focuses the effect on edges.' },
    tone: 'light', mood: ['luxurious', 'dynamic', 'artistic'], paletteTag: 'prismatic-white',
    palette: [['bg','White','#FFFFFF','Clean field'],['surface','Soft Grey','#F5F5F5','Cards'],['ink','Black','#111111','Text'],['muted','Mid Grey','#777777','Captions'],['accent','Spectrum Red','#FF2244','Warm channel'],['accent2','Spectrum Blue','#2244FF','Cool channel']],
    type: { display: 'Instrument Serif', body: 'Inter', mono: null, notes: 'Instrument Serif italic for editorial headlines.' },
    layout: 'Alternating full-bleed images and text sections.', nav: 'Thin top bar: brand and collection name.', hero: 'Full-viewport white field splitting into colour on scroll.', cta: '"View collection"', footer: 'Credits, photographer, stylist.',
    routes: [],
    sections: [
      { name: 'Hero', content: 'Collection name and season.', layout: 'Centred on white.', visuals: 'Chromatic aberration begins.', motion: 'Scroll triggers split.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Look 1–4', content: 'Four fashion images with editorial captions.', layout: 'Alternating left/right bleed.', visuals: 'Each image through the prism shader.', motion: 'Scroll-linked chromatic split.', interaction: 'Click for full-screen.', responsive: 'Stack full-width.' },
      { name: 'Credits', content: 'Team credits.', layout: 'Narrow centred.', visuals: 'Shader fades.', motion: 'Fade in.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Next Collection', content: 'Teaser link.', layout: 'Full-width banner.', visuals: 'Subtle split on the teaser image.', motion: 'Hover intensifies split.', interaction: 'Click navigates.', responsive: 'Same.' }
    ],
    motion: { entrance: 'White field, then first split over 0.8 s.', hero: 'Scroll-driven split.', scroll: 'Scroll velocity drives aberration magnitude.', camera: 'None.', hover: 'Images brighten slightly.', click: 'Full-screen overlay.', timing: 'Aberration smoothed with lerp (0.1 factor).', exit: 'Channels merge back.', reduced: 'No aberration. Clean images. Sections fade in.' },
    scene: null, tech: { rendering: 'WebGL post-processing on image textures.', libraries: [], components: 'prism.js, gallery.js, ui.js.', state: 'Scroll position and velocity.', budget: 'Under 100 KB + images.' },
    render: ['webgl'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'medium',
    a11y: ['Images have alt text describing the look.', 'Shader is decorative; content reads without it.', 'Reduced motion: no split.'], tags: ['webgl', 'fashion', 'chromatic-aberration', 'lookbook', 'light-theme', 'scroll-driven'],
    status: 'prompt', experimental: false, related: { experiences: ['aether', 'chroma-2050'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 13. SOFT MATTER — Digital Dreamscapes */
  reg({
    id: 'soft-matter', name: 'SOFT MATTER', tagline: 'A pastel world where soft objects float, bounce and squish — scroll to explore.',
    universe: 'digital-dreamscapes', industry: 'wellness', purpose: 'brand', audience: 'Wellness brands, skincare lines and meditation apps seeking a soft, inviting presence.',
    concept: 'Rounded 3D-looking CSS shapes (circles, pills, blobs) float on a pastel gradient background. They have soft shadows and squash-and-stretch physics when they collide. The visitor scrolls through brand sections while the shapes drift and interact. Pure CSS and JS — no WebGL.',
    experience: 'The calming comfort of a world made of pillows and clouds.',
    signature: { name: 'Squish Physics', how: 'CSS shapes with border-radius and box-shadow. A simple physics loop applies gravity, buoyancy and collision detection. On collision, shapes squash (scaleX 1.1, scaleY 0.9) and bounce apart. All transforms are CSS via custom properties updated per frame. No canvas or WebGL.' },
    tone: 'light', mood: ['calming', 'playful', 'gentle'], paletteTag: 'pastel-cloud',
    palette: [['bg','Blush','#FFF0F0','Warm pastel background'],['surface','Cream','#FFF8F0','Card backgrounds'],['ink','Plum','#4A3050','Text'],['muted','Lavender','#9A88A8','Secondary'],['accent','Peach','#FFAA88','Primary accent'],['accent2','Sky','#88CCFF','Secondary accent']],
    type: { display: 'Nunito', body: 'Inter', mono: null, notes: 'Nunito (rounded) for friendly headlines.' },
    layout: 'Full-viewport floating shapes behind content cards.', nav: 'Rounded pill nav bar.', hero: 'Shapes drift across screen with brand name centred.', cta: '"Feel better"', footer: 'Minimal in matching pastels.',
    routes: [],
    sections: [
      { name: 'Hero', content: 'Brand name and tagline.', layout: 'Centred.', visuals: 'Floating shapes.', motion: 'Shapes drift in from edges.', interaction: 'Pointer pushes shapes.', responsive: 'Fewer shapes on mobile.' },
      { name: 'Products', content: 'Three product cards.', layout: '3-column grid.', visuals: 'Shapes cluster behind cards.', motion: 'Cards rise in staggered.', interaction: 'Hover squishes nearby shape.', responsive: 'Stack.' },
      { name: 'Philosophy', content: 'Two paragraphs.', layout: 'Narrow centred.', visuals: 'Shapes slow down.', motion: 'Fade in.', interaction: 'None.', responsive: 'Same.' },
      { name: 'CTA', content: 'Sign-up prompt.', layout: 'Centred card.', visuals: 'Shapes form a ring around the card.', motion: 'Ring formation over 1 s.', interaction: 'Email field (decorative).', responsive: 'Full width.' }
    ],
    motion: { entrance: 'Shapes float in from random edges over 1.5 s.', hero: 'Continuous drift and collision.', scroll: 'Shapes drift with slight parallax.', camera: 'None.', hover: 'Shapes near pointer get pushed.', click: 'CTA interaction.', timing: 'Physics at 60 fps, ease-out collisions.', exit: 'Shapes drift off screen.', reduced: 'Static arrangement, no physics.' },
    scene: null, tech: { rendering: 'CSS shapes + JS physics loop.', libraries: [], components: 'shapes.js, physics.js, ui.js.', state: 'Shape positions, velocities.', budget: 'Under 40 KB.' },
    render: ['css'], is3D: false, complexity: 'considered', interactivity: 'interactive', perf: 'light',
    a11y: ['Shapes aria-hidden.', 'Pointer interaction is optional.', 'Reduced motion: no physics.'], tags: ['css', 'physics', 'wellness', 'pastel', 'light-theme', 'interactive', 'playful'],
    status: 'prompt', experimental: false, related: { experiences: ['zero-gravity', 'bioform'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 14. SIGNAL — Machine Intelligence */
  reg({
    id: 'signal', name: 'SIGNAL', tagline: 'Real-time data streams visualised as pulsing constellations of light.',
    universe: 'machine-intelligence', industry: 'fintech', purpose: 'dashboard', audience: 'Fintech startups and data companies presenting real-time analytics capabilities.',
    concept: 'A Canvas 2D visualisation of simulated data streams as interconnected nodes. Nodes pulse when "data arrives" (simulated). Lines between related nodes glow with throughput. The visitor can select nodes to see detail panels. Dark theme with cool blue and warm amber for different data types.',
    experience: 'The quiet satisfaction of watching a complex system running smoothly.',
    signature: { name: 'Data Constellation', how: 'Canvas 2D force-directed graph. Nodes are circles sized by "importance." Links are lines with animated dash-offset representing data flow. A simulation loop moves nodes to equilibrium. Random "events" pulse specific nodes (scale + glow via shadow blur). Mouse hover freezes the nearest node and shows a detail card.' },
    tone: 'dark', mood: ['focused', 'technical', 'confident'], paletteTag: 'data-dark',
    palette: [['bg','Midnight','#0A0E18','Deep dark background'],['surface','Dark Panel','#141A28','Card backgrounds'],['ink','Light Grey','#D8D8E0','Text'],['muted','Slate','#5A6070','Secondary'],['accent','Amber','#FFAA22','Data events, alerts'],['accent2','Cyan','#22AAFF','Data streams, links']],
    type: { display: 'Space Grotesk', body: 'Inter', mono: 'JetBrains Mono', notes: 'Space Grotesk for headings; Mono for data values.' },
    layout: 'Full-viewport constellation with side panel for details.', nav: 'Top bar with brand and simulated status indicators.', hero: 'The constellation is the hero.', cta: '"Explore the network"', footer: 'Minimal data disclaimer.',
    routes: [],
    sections: [
      { name: 'Constellation', content: 'Interactive node graph.', layout: 'Full viewport.', visuals: 'Pulsing nodes and flowing links.', motion: 'Continuous simulation.', interaction: 'Hover shows node detail. Click selects.', responsive: 'Fewer nodes on mobile.' },
      { name: 'Detail Panel', content: 'Node name, type, metrics placeholders.', layout: 'Right-side panel (bottom sheet on mobile).', visuals: 'Dark panel with data cards.', motion: 'Slides in from right.', interaction: 'Close button.', responsive: 'Bottom sheet.' },
      { name: 'Features', content: 'Four capability cards.', layout: 'Grid below constellation.', visuals: 'Cards with cyan borders.', motion: 'Stagger fade in.', interaction: 'Hover brightens.', responsive: 'Stack.' },
      { name: 'CTA', content: 'Demo request.', layout: 'Centred.', visuals: 'Constellation fades behind.', motion: 'Fade in.', interaction: 'Button.', responsive: 'Full width.' }
    ],
    motion: { entrance: 'Nodes appear one by one over 2 s.', hero: 'Continuous force simulation.', scroll: 'Below the viewport, standard scroll.', camera: 'None.', hover: 'Node highlights with glow.', click: 'Detail panel opens.', timing: 'Linear simulation; ease-out UI.', exit: 'Nodes fade out.', reduced: 'Static graph snapshot. No simulation.' },
    scene: null, tech: { rendering: 'Canvas 2D force-directed layout.', libraries: [], components: 'graph.js, simulation.js, detail.js, ui.js.', state: 'Node/link arrays, selected node.', budget: 'Under 70 KB.' },
    render: ['canvas2d'], is3D: false, complexity: 'advanced', interactivity: 'interactive', perf: 'light',
    a11y: ['Canvas aria-hidden; node info available in detail panel.', 'Keyboard: Tab cycles nodes, Enter shows detail.', 'Reduced motion: static layout.'], tags: ['canvas2d', 'data-viz', 'fintech', 'dark-theme', 'interactive', 'force-directed'],
    status: 'prompt', experimental: false, related: { experiences: ['echo', 'event-horizon'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 15. AURORA — Cosmic Architecture */
  reg({
    id: 'aurora', name: 'AURORA', tagline: 'Northern lights ripple across the sky — scroll through the seasons of the Arctic.',
    universe: 'cosmic-architecture', industry: 'travel', purpose: 'editorial', audience: 'Travel publications, tourism boards and nature documentaries.',
    concept: 'A full-screen procedural aurora borealis shader. The curtain of light sways with simplex noise and responds to scroll position (winter → spring → summer → autumn). Content sections about Arctic seasons float over the aurora. The palette shifts from deep navy to twilight violet to midnight green.',
    experience: 'The quiet majesty of standing under the northern lights, watching them dance.',
    signature: { name: 'Aurora Curtain', how: 'A WebGL fragment shader generates aurora bands using layered simplex noise offset vertically. Colour shifts from green through teal to violet based on a time uniform. Scroll position drives the season (affecting star density, horizon brightness and aurora intensity). The aurora sways with a slow sine wave plus noise perturbation.' },
    tone: 'dark', mood: ['majestic', 'serene', 'natural'], paletteTag: 'arctic-night',
    palette: [['bg','Arctic Night','#060818','Deep navy sky'],['surface','Twilight','#101828','Card backgrounds'],['ink','Snow','#E8ECF0','Text'],['muted','Ice Grey','#7888A0','Secondary'],['accent','Aurora Green','#44FF88','Aurora primary'],['accent2','Aurora Violet','#8844FF','Aurora secondary']],
    type: { display: 'Cormorant Garamond', body: 'Inter', mono: null, notes: 'Cormorant italic for poetic headings; Inter for body.' },
    layout: 'Fixed aurora canvas behind scrolling content cards.', nav: 'Transparent top bar.', hero: 'Full-screen aurora with location title.', cta: '"Plan your journey"', footer: 'Minimal on dark.',
    routes: [],
    sections: [
      { name: 'Hero', content: 'Location and "Look up" instruction.', layout: 'Centred.', visuals: 'Full aurora.', motion: 'Aurora sways continuously.', interaction: 'Mouse tilts the horizon.', responsive: 'Half shader resolution.' },
      { name: 'Winter', content: 'Paragraph on polar nights and auroras.', layout: 'Card left.', visuals: 'Intense aurora, many stars.', motion: 'Scroll drives season.', interaction: 'None.', responsive: 'Full-width card.' },
      { name: 'Spring', content: 'Thaw and midnight sun.', layout: 'Card right.', visuals: 'Aurora fading, horizon brightening.', motion: 'Scroll continues.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Summer', content: 'Midnight sun and endless day.', layout: 'Card centre.', visuals: 'No aurora, bright twilight sky.', motion: 'Sky shift.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Autumn', content: 'Return of darkness and first auroras.', layout: 'Card left.', visuals: 'Aurora returning, stars appearing.', motion: 'Aurora brightens.', interaction: 'None.', responsive: 'Same.' }
    ],
    motion: { entrance: 'Stars fade in, then aurora curtain appears over 2 s.', hero: 'Continuous sway.', scroll: 'Season progression.', camera: 'Mouse-tilt horizon.', hover: 'Cards brighten border.', click: 'None.', timing: 'Smooth scroll mapping.', exit: 'Aurora brightens to full.', reduced: 'Static aurora image per season.' },
    scene: null, tech: { rendering: 'WebGL fragment shader with simplex noise.', libraries: [], components: 'aurora.js, seasons.js, ui.js.', state: 'Scroll position = season.', budget: 'Under 80 KB.' },
    render: ['webgl'], is3D: false, complexity: 'advanced', interactivity: 'ambient', perf: 'medium',
    a11y: ['Shader aria-hidden.', 'All content in HTML cards.', 'Reduced motion: static images.'], tags: ['webgl', 'nature', 'aurora', 'travel', 'dark-theme', 'scroll-driven'],
    status: 'prompt', experimental: false, related: { experiences: ['event-horizon', 'monolith'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 16. TERRAFORM — Digital Dreamscapes */
  reg({
    id: 'terraform', name: 'TERRAFORM', tagline: 'Sculpt a landscape with your cursor — drag to raise mountains, click to plant forests.',
    universe: 'digital-dreamscapes', industry: 'gaming', purpose: 'interactive', audience: 'Game studios, interactive agencies and creative technologists.',
    concept: 'A heightmap-based terrain rendered in WebGL. The visitor sculpts it: drag up raises terrain, drag down carves valleys. Click places procedural trees. Scroll zooms. Time-of-day cycles automatically. Sections below showcase the studio\'s game projects.',
    experience: 'The god-game thrill of shaping a world.',
    signature: { name: 'Terrain Sculptor', how: 'A WebGL terrain mesh from a 128×128 heightmap texture. Mouse drag modifies the heightmap (additive Gaussian brush). The mesh vertex shader displaces Y by the heightmap sample. Trees are instanced billboard quads placed at click positions. A day-night cycle drives the directional light angle and sky gradient.' },
    tone: 'mixed', mood: ['creative', 'playful', 'immersive'], paletteTag: 'terrain',
    palette: [['bg','Sky Blue','#88BBDD','Day sky'],['surface','Earth','#8B7355','Terrain base'],['ink','Dark Brown','#2A2018','Text'],['muted','Stone','#6A6050','Secondary'],['accent','Grass Green','#55AA44','Vegetation'],['accent2','Sunset Orange','#DD8844','Evening accent']],
    type: { display: 'Archivo', body: 'Inter', mono: 'JetBrains Mono', notes: 'Archivo for bold game-style headings.' },
    layout: 'Full-viewport terrain above; project cards below.', nav: 'Overlay toolbar: brush size, terrain tools, time slider.', hero: 'Terrain fills viewport with "Shape your world" title.', cta: '"See our work"', footer: 'Studio credits.',
    routes: [],
    sections: [
      { name: 'Terrain', content: 'Interactive 3D terrain.', layout: 'Full viewport.', visuals: 'Heightmap terrain with trees.', motion: 'Day-night cycle.', interaction: 'Drag sculpts, click plants, scroll zooms.', responsive: 'Touch-friendly; smaller heightmap on mobile.' },
      { name: 'Projects', content: 'Four game project cards.', layout: 'Grid.', visuals: 'Cards with screenshots.', motion: 'Stagger fade in.', interaction: 'Hover shows details.', responsive: 'Stack.' },
      { name: 'Team', content: 'Team section.', layout: 'Grid.', visuals: 'None.', motion: 'Fade in.', interaction: 'None.', responsive: 'Stack.' },
      { name: 'Contact', content: 'Contact form (decorative).', layout: 'Centred.', visuals: 'Terrain visible behind.', motion: 'Fade in.', interaction: 'Form fields.', responsive: 'Full width.' }
    ],
    motion: { entrance: 'Terrain rises from flat over 1.5 s.', hero: 'Day-night cycle continuous.', scroll: 'Standard below terrain.', camera: 'Scroll zooms; drag orbits.', hover: 'Brush preview on terrain.', click: 'Plant tree.', timing: 'Smooth camera; snappy UI.', exit: 'None.', reduced: 'Static terrain screenshot. No sculpting.' },
    scene: { geometry: '128×128 grid mesh.', camera: 'Orbit camera at 45 degrees.', movement: 'Scroll zoom, drag orbit.', lighting: 'Directional sun, cycling.', materials: 'Height-based colouring (water, sand, grass, rock, snow).', reflections: 'None.', shadows: 'Simple.', environment: 'Procedural sky.', particles: 'None.', interaction: 'Sculpt and plant.', fallback: 'Static terrain image with CSS parallax.' },
    tech: { rendering: 'WebGL heightmap terrain.', libraries: [], components: 'terrain.js, tools.js, trees.js, ui.js.', state: 'Heightmap texture, tree positions, camera.', budget: 'Under 120 KB.' },
    render: ['webgl'], is3D: true, complexity: 'experimental', interactivity: 'playable', perf: 'heavy',
    a11y: ['Canvas aria-hidden.', 'Project info in HTML.', 'Keyboard sculpt via arrow keys.', 'Reduced motion: static.'], tags: ['webgl', '3d', 'terrain', 'gaming', 'interactive', 'mixed-theme'],
    status: 'prompt', experimental: true, related: { experiences: ['zero-gravity', 'bioform'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 17. PAPER FOLD — Beyond Minimalism */
  reg({
    id: 'paper-fold', name: 'PAPER FOLD', tagline: 'Pages that fold and unfold like origami as you scroll.',
    universe: 'beyond-minimalism', industry: 'stationery', purpose: 'product', audience: 'Stationery brands, paper goods companies and designers who value craft.',
    concept: 'Content sections are styled as folded paper panels. Scrolling unfolds each section with a CSS 3D perspective fold animation. The aesthetic is cream paper with subtle shadows, one accent colour and nothing else. Minimal to the point of poetry.',
    experience: 'The delicate precision of unfolding something hand-made.',
    signature: { name: 'Origami Scroll', how: 'Each content section is two div halves joined at a horizontal edge. CSS 3D rotateX transforms fold the top half backward and the bottom half forward. Scroll progress (Intersection Observer + scroll position) drives the fold angle from 90° (fully folded) to 0° (flat). Box-shadow on the fold edge creates a crease line. backface-visibility: hidden prevents content showing through.' },
    tone: 'light', mood: ['minimal', 'crafted', 'serene'], paletteTag: 'paper',
    palette: [['bg','Cream','#FAF6F0','Paper background'],['surface','Ivory','#F0ECE5','Folded panel face'],['ink','Dark Brown','#2C2420','Text'],['muted','Warm Grey','#8A8070','Secondary'],['accent','Rust','#B85A3A','Single accent'],['accent2','Rust Dark','#8A4028','Hover state']],
    type: { display: 'Libre Baskerville', body: 'Inter', mono: null, notes: 'Libre Baskerville italic for section titles.' },
    layout: 'Single column of folding panels.', nav: 'Tiny top bar: brand only.', hero: 'A folded invitation that unfolds on load.', cta: '"Unfold the collection"', footer: 'One line of small text.',
    routes: [],
    sections: [
      { name: 'Invitation', content: 'Brand name and welcome.', layout: 'Centred folded panel.', visuals: 'Folded paper with crease shadow.', motion: 'Unfolds on page load.', interaction: 'None.', responsive: 'Same fold, smaller scale.' },
      { name: 'Products', content: 'Four product panels.', layout: 'Stacked folding panels.', visuals: 'Each panel unfolds revealing product.', motion: 'Scroll-linked unfold.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Process', content: 'Three short paragraphs.', layout: 'Folding panels.', visuals: 'Paper texture, crease shadows.', motion: 'Scroll unfold.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Contact', content: 'Email and address.', layout: 'Final folding panel.', visuals: 'Panel opens to reveal contact.', motion: 'Last unfold.', interaction: 'Email link.', responsive: 'Same.' }
    ],
    motion: { entrance: 'Hero panel unfolds over 1 s.', hero: 'Crease shadow softens as it opens.', scroll: 'Each section unfolds as it enters viewport.', camera: 'None.', hover: 'Accent underline extends.', click: 'None.', timing: 'Ease-in-out fold animations.', exit: 'None.', reduced: 'All panels open. No fold animation.' },
    scene: null, tech: { rendering: 'CSS 3D transforms only.', libraries: [], components: 'fold.js (scroll-linked fold angles), ui.js.', state: 'Fold angles per section.', budget: 'Under 30 KB.' },
    render: ['css3d'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'light',
    a11y: ['Content always in DOM, visible even without JS.', 'Folds are decorative transforms.', 'Reduced motion: flat layout.'], tags: ['css3d', 'origami', 'minimal', 'stationery', 'light-theme', 'scroll-driven', 'craft'],
    status: 'prompt', experimental: false, related: { experiences: ['monolith', 'chronos'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 18. GRID CITY — Machine Intelligence */
  reg({
    id: 'grid-city', name: 'GRID CITY', tagline: 'An isometric city of data blocks that grows as your company scales.',
    universe: 'machine-intelligence', industry: 'saas', purpose: 'product', audience: 'SaaS companies and cloud platforms visualising infrastructure or growth.',
    concept: 'An isometric CSS grid of coloured blocks represents a city. Each block is a "service" or "feature." As the visitor scrolls, new blocks rise from the ground, the city grows, and labels appear. Hover on a block shows its detail. Pure CSS isometric transforms — no WebGL.',
    experience: 'The satisfaction of watching a city build itself, block by block.',
    signature: { name: 'Isometric Growth', how: 'CSS transforms: rotateX(60deg) rotateZ(45deg) on a grid container creates the isometric view. Each block is a div with transform-origin at centre bottom. Growth animation: scaleY from 0 to 1 staggered per block. Colour indicates category. Height indicates "usage." All CSS driven by custom properties set via JS on scroll.' },
    tone: 'dark', mood: ['technical', 'confident', 'playful'], paletteTag: 'neon-data',
    palette: [['bg','Dark Slate','#0E1218','Background'],['surface','Panel','#1A2030','Cards'],['ink','Light','#E0E0E8','Text'],['muted','Slate','#6070A0','Secondary'],['accent','Lime','#88FF44','Growth, positive'],['accent2','Coral','#FF5566','Alerts, attention']],
    type: { display: 'Space Grotesk', body: 'Inter', mono: 'JetBrains Mono', notes: 'Space Grotesk for headlines; Mono for block labels.' },
    layout: 'Isometric city fills upper viewport; feature sections below.', nav: 'Dark top bar.', hero: 'City at initial small state with "Watch us grow" title.', cta: '"Start building"', footer: 'Minimal.',
    routes: [],
    sections: [
      { name: 'City', content: 'Isometric block city.', layout: 'Full viewport with isometric perspective.', visuals: 'Coloured blocks growing.', motion: 'Scroll triggers block growth.', interaction: 'Hover shows block detail tooltip.', responsive: 'Fewer blocks, same isometric view, smaller scale.' },
      { name: 'Features', content: 'Six feature cards matching city block categories.', layout: 'Grid.', visuals: 'Cards with matching block colours.', motion: 'Stagger in.', interaction: 'Hover highlights matching city block.', responsive: 'Stack.' },
      { name: 'Pricing', content: 'Three tier cards (placeholder prices).', layout: '3-column.', visuals: 'Tier corresponds to city size.', motion: 'Fade in.', interaction: 'Hover expands details.', responsive: 'Stack.' },
      { name: 'CTA', content: 'Sign-up.', layout: 'Centred.', visuals: 'City fully grown behind.', motion: 'Fade in.', interaction: 'Button.', responsive: 'Full width.' }
    ],
    motion: { entrance: 'First row of blocks rises over 1 s.', hero: 'Staggered growth on scroll.', scroll: 'More blocks rise as visitor scrolls.', camera: 'None — isometric is fixed.', hover: 'Block brightens and shows tooltip.', click: 'Feature card highlights city block.', timing: 'Stagger 50 ms per block; ease-out growth.', exit: 'None.', reduced: 'City fully built. No growth animation.' },
    scene: null, tech: { rendering: 'CSS isometric transforms.', libraries: [], components: 'city.js, tooltip.js, ui.js.', state: 'Block array with heights and categories.', budget: 'Under 50 KB.' },
    render: ['css3d'], is3D: false, complexity: 'considered', interactivity: 'interactive', perf: 'light',
    a11y: ['Blocks have aria-label with service name.', 'Tooltip content accessible via keyboard.', 'Reduced motion: instant city.'], tags: ['css3d', 'isometric', 'saas', 'data', 'dark-theme', 'scroll-driven'],
    status: 'prompt', experimental: false, related: { experiences: ['signal', 'echo'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 19. WAVEFORM — Liquid Dimensions */
  reg({
    id: 'waveform', name: 'WAVEFORM', tagline: 'Layered sine waves carve through the page like sound made visible.',
    universe: 'liquid-dimensions', industry: 'audio', purpose: 'product', audience: 'Audio equipment brands and music streaming services.',
    concept: 'SVG sine waves layer across the page, each with different frequency, amplitude and colour. They animate continuously, creating a hypnotic interference pattern. Scroll changes the frequencies (low = calm ambient, mid = rhythm, top = energetic). Content sections sit between wave layers.',
    experience: 'The meditative flow of watching sound waves — calm, rhythmic, alive.',
    signature: { name: 'Harmonic Waves', how: 'SVG path elements with d attributes computed per frame from sine functions. Five waves with different frequencies (1–5 Hz), amplitudes and phase offsets. Animation loop updates paths. Scroll position modulates amplitude and frequency. Waves are layered with opacity for depth.' },
    tone: 'dark', mood: ['rhythmic', 'flowing', 'immersive'], paletteTag: 'audio-dark',
    palette: [['bg','Deep Navy','#0A0E1A','Background'],['surface','Dark Blue','#141828','Cards'],['ink','White','#F0F0F5','Text'],['muted','Slate Blue','#6878A0','Secondary'],['accent','Electric Blue','#3388FF','Primary waves'],['accent2','Violet','#8855FF','Secondary waves']],
    type: { display: 'DM Sans', body: 'Inter', mono: 'JetBrains Mono', notes: 'DM Sans for clean, modern headings.' },
    layout: 'Waves are fixed; content scrolls between wave layers.', nav: 'Transparent top bar.', hero: 'Full-viewport waves with product name.', cta: '"Listen now"', footer: 'Minimal.',
    routes: [],
    sections: [
      { name: 'Hero', content: 'Product name and tagline.', layout: 'Centred over waves.', visuals: 'Five layered sine waves.', motion: 'Continuous wave animation.', interaction: 'Mouse Y modulates amplitude.', responsive: 'Fewer wave layers on mobile.' },
      { name: 'Features', content: 'Four product features.', layout: 'Cards between wave layers.', visuals: 'Waves frame the cards.', motion: 'Cards fade in.', interaction: 'None.', responsive: 'Stack.' },
      { name: 'Specs', content: 'Technical specifications table.', layout: 'Narrow centred.', visuals: 'Waves calm down.', motion: 'Scroll reduces amplitude.', interaction: 'None.', responsive: 'Full width.' },
      { name: 'CTA', content: 'Purchase link.', layout: 'Centred.', visuals: 'Waves converge.', motion: 'Waves merge to single line.', interaction: 'Button.', responsive: 'Full width.' }
    ],
    motion: { entrance: 'Waves grow from flat lines over 1 s.', hero: 'Continuous animation.', scroll: 'Frequency and amplitude shift with scroll.', camera: 'None.', hover: 'Mouse Y modulates.', click: 'CTA.', timing: 'Smooth sine interpolation.', exit: 'Waves flatten.', reduced: 'Static wave image.' },
    scene: null, tech: { rendering: 'SVG path animation via requestAnimationFrame.', libraries: [], components: 'waves.js, ui.js.', state: 'Phase offsets, scroll position.', budget: 'Under 40 KB.' },
    render: ['svg'], is3D: false, complexity: 'considered', interactivity: 'ambient', perf: 'light',
    a11y: ['SVGs aria-hidden.', 'All content in HTML.', 'Reduced motion: static.'], tags: ['svg', 'audio', 'waves', 'dark-theme', 'ambient', 'product'],
    status: 'prompt', experimental: false, related: { experiences: ['echo', 'chroma-2050'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 20. HERBARIUM — Synthetic Life */
  reg({
    id: 'herbarium', name: 'HERBARIUM', tagline: 'A digital botanical garden where procedural plants grow in real time.',
    universe: 'synthetic-life', industry: 'sustainability', purpose: 'editorial', audience: 'Environmental organisations, botanical gardens and sustainability brands.',
    concept: 'L-system procedural plants grow on a Canvas 2D surface. Each section features a different plant type (fern, tree, flower, vine). The plants grow as the visitor scrolls, branching and leafing. Muted earth tones with green accents. Text is set in a warm serif for a scientific journal feel.',
    experience: 'The patience and beauty of watching a garden grow, compressed into a scroll.',
    signature: { name: 'L-System Garden', how: 'L-system grammar generates branching structures. Each production rule adds a branch segment drawn as a Canvas 2D line with lineWidth tapering. Leaves are small filled ellipses at branch tips. Scroll position drives the number of growth iterations rendered (1–6). Different plant types use different grammars and angles.' },
    tone: 'light', mood: ['natural', 'contemplative', 'scientific'], paletteTag: 'botanical',
    palette: [['bg','Parchment','#F5F0E5','Warm paper'],['surface','Linen','#EDE8DD','Cards'],['ink','Forest','#1A2A1A','Text'],['muted','Sage','#7A8A70','Secondary'],['accent','Leaf Green','#4A8A3A','Growth, accent'],['accent2','Earth Brown','#7A5A3A','Branches, secondary']],
    type: { display: 'Newsreader', body: 'Source Serif 4', mono: 'JetBrains Mono', notes: 'Newsreader for botanical titles; Source Serif for body.' },
    layout: 'Fixed canvas behind scrolling text sections.', nav: 'Side index of plant types.', hero: 'Empty parchment with a single seed dot that sprouts on scroll.', cta: '"Explore the garden"', footer: 'Credits and botanical references.',
    routes: [],
    sections: [
      { name: 'Seed', content: 'Introduction to procedural botany.', layout: 'Centred.', visuals: 'Single dot, then first sprout.', motion: 'First growth on scroll.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Fern', content: 'Paragraph on fractal ferns.', layout: 'Text left, fern grows right.', visuals: 'L-system fern.', motion: 'Scroll drives iterations.', interaction: 'None.', responsive: 'Stack.' },
      { name: 'Tree', content: 'Paragraph on branching patterns.', layout: 'Text right, tree grows left.', visuals: 'L-system tree.', motion: 'Scroll drives iterations.', interaction: 'None.', responsive: 'Stack.' },
      { name: 'Flower', content: 'Paragraph on radial symmetry.', layout: 'Text left, flower grows right.', visuals: 'L-system flower with petals.', motion: 'Scroll drives petal opening.', interaction: 'None.', responsive: 'Stack.' },
      { name: 'Garden', content: 'All plants visible together.', layout: 'Full-width canvas reveal.', visuals: 'Complete garden.', motion: 'Final growth burst.', interaction: 'Click adds random plant.', responsive: 'Same.' }
    ],
    motion: { entrance: 'Seed dot appears.', hero: 'First sprout.', scroll: 'Growth iterations increase with scroll.', camera: 'None.', hover: 'None.', click: 'Add plant in garden section.', timing: 'Growth over 0.5 s per iteration.', exit: 'Garden complete.', reduced: 'Show completed garden as static image.' },
    scene: null, tech: { rendering: 'Canvas 2D line drawing.', libraries: [], components: 'lsystem.js, renderer.js, plants.js, ui.js.', state: 'Plant grammars, iteration count per section.', budget: 'Under 60 KB.' },
    render: ['canvas2d'], is3D: false, complexity: 'advanced', interactivity: 'ambient', perf: 'light',
    a11y: ['Canvas aria-hidden.', 'All botanical info in HTML.', 'Reduced motion: static images.'], tags: ['canvas2d', 'l-system', 'generative', 'botanical', 'light-theme', 'scroll-driven'],
    status: 'prompt', experimental: false, related: { experiences: ['bioform', 'neural-bloom'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 21. RETRO TERMINAL — Future Nostalgia */
  reg({
    id: 'retro-terminal', name: 'RETRO TERMINAL', tagline: 'A portfolio that boots like an 80s computer — CRT glow, scan lines and all.',
    universe: 'future-nostalgia', industry: 'developer', purpose: 'portfolio', audience: 'Developers and engineers who appreciate retro computing aesthetics.',
    concept: 'The page simulates a CRT terminal boot sequence. Content "types in" line by line. The visitor types commands (help, about, projects, contact) to navigate. CRT effects: scan lines, slight barrel distortion (CSS), phosphor glow, flicker. Modern content in a vintage shell.',
    experience: 'The nostalgia of a command line, with the delight of discovering what each command reveals.',
    signature: { name: 'CRT Terminal', how: 'A monospace text area with typewriter rendering. CSS pseudo-elements create scan lines (repeating-linear-gradient) and CRT curvature (slight scale + border-radius on the container). Text-shadow creates phosphor glow. A blinking cursor is a CSS animation. The input field accepts commands that swap the displayed content. No canvas needed.' },
    tone: 'dark', mood: ['nostalgic', 'playful', 'technical'], paletteTag: 'phosphor',
    palette: [['bg','CRT Black','#0A0A0A','Screen background'],['surface','Dark','#141414','Panel'],['ink','Phosphor Green','#33FF66','Primary text'],['muted','Dim Green','#228844','Secondary text'],['accent','Amber','#FFAA00','Warnings, highlights'],['accent2','Cyan','#00DDDD','Links, commands']],
    type: { display: 'VT323', body: 'JetBrains Mono', mono: 'JetBrains Mono', notes: 'VT323 for the terminal; JetBrains Mono as fallback.' },
    layout: 'Single terminal window, centred, with CRT bezel frame.', nav: 'None — navigation is by typing commands.', hero: 'Boot sequence: ASCII art logo, system info, then prompt.', cta: 'Type "help" to begin.', footer: 'Hidden — accessible via "credits" command.',
    routes: [],
    sections: [
      { name: 'Boot', content: 'ASCII art logo, system version, memory check simulation.', layout: 'Terminal output.', visuals: 'CRT effects, text typing in.', motion: 'Typewriter at 20 ms/char.', interaction: 'Wait or press Enter to skip.', responsive: 'Same.' },
      { name: 'Prompt', content: 'Command line: "visitor@portfolio:~$ _"', layout: 'Input at bottom of terminal.', visuals: 'Blinking cursor.', motion: 'Cursor blink.', interaction: 'Type commands.', responsive: 'Same.' },
      { name: 'About', content: 'Bio text, typed out.', layout: 'Terminal output.', visuals: 'Green text.', motion: 'Typewriter.', interaction: 'Type "about".', responsive: 'Same.' },
      { name: 'Projects', content: 'Project list with descriptions.', layout: 'Terminal output.', visuals: 'Cyan project names.', motion: 'Typewriter.', interaction: 'Type "projects".', responsive: 'Same.' },
      { name: 'Contact', content: 'Email and social links.', layout: 'Terminal output.', visuals: 'Amber links.', motion: 'Typewriter.', interaction: 'Type "contact".', responsive: 'Same.' }
    ],
    motion: { entrance: 'CRT power-on flash, then boot sequence.', hero: 'Boot typewriter.', scroll: 'Terminal scrolls like a real terminal.', camera: 'None.', hover: 'Links brighten.', click: 'Enter submits command.', timing: 'Typewriter 20 ms/char, skippable.', exit: 'CRT power-off shrink to white line.', reduced: 'All text appears instantly. No typewriter. CRT effects remain (they are static CSS).' },
    scene: null, tech: { rendering: 'DOM text + CSS effects.', libraries: [], components: 'terminal.js, commands.js, crt.js, ui.js.', state: 'Command history, current output.', budget: 'Under 35 KB.' },
    render: ['css'], is3D: false, complexity: 'considered', interactivity: 'playable', perf: 'light',
    a11y: ['Real text in DOM.', 'Input is a labelled text field.', 'Screen reader reads output.', 'Reduced motion: instant text.'], tags: ['css', 'retro', 'terminal', 'crt', 'developer', 'portfolio', 'dark-theme', 'interactive'],
    status: 'prompt', experimental: false, related: { experiences: ['echo', 'chronos'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 22. CRYSTAL — Cinematic Realities */
  reg({
    id: 'crystal', name: 'CRYSTAL', tagline: 'A faceted gemstone rotates in light — scroll to change the cut and the colour.',
    universe: 'cinematic-realities', industry: 'jewellery', purpose: 'product', audience: 'Jewellery brands and luxury goods companies.',
    concept: 'A WebGL gemstone (icosahedron with faceted normals) refracts and reflects a coloured environment. Scroll changes the gem cut (morph between shapes) and the palette. Product information appears on floating cards. The feel is precious, quiet luxury.',
    experience: 'The mesmerising beauty of turning a gemstone in the light.',
    signature: { name: 'Faceted Light', how: 'An icosahedron mesh with flat (faceted) normals rendered in WebGL. A simple environment map (gradient cube) provides reflections. Refraction is approximated by sampling the environment map with a bent normal. Scroll morphs vertex positions between gem cuts (round, emerald, pear, marquise — four shape keyframes). Uniform colour tint shifts with scroll.' },
    tone: 'dark', mood: ['luxurious', 'mesmerising', 'precious'], paletteTag: 'gemstone',
    palette: [['bg','Velvet Black','#0A0810','Deep background'],['surface','Charcoal','#1A1820','Cards'],['ink','Pearl','#E8E4E0','Text'],['muted','Smoke','#7A7678','Secondary'],['accent','Ruby','#CC2244','Primary gem colour'],['accent2','Sapphire','#2244CC','Secondary gem colour']],
    type: { display: 'Cormorant Garamond', body: 'Inter', mono: null, notes: 'Cormorant for luxury headline feel.' },
    layout: 'Fixed gem canvas; floating product cards.', nav: 'Transparent overlay.', hero: 'Full-viewport gem with brand name.', cta: '"Discover the collection"', footer: 'Minimal luxury.',
    routes: [],
    sections: [
      { name: 'Hero', content: 'Brand name over rotating gem.', layout: 'Centred overlay.', visuals: 'Ruby faceted gem.', motion: 'Slow continuous rotation.', interaction: 'Mouse tilts gem.', responsive: 'Lower poly count on mobile.' },
      { name: 'Round Cut', content: 'Product card for round cut ring.', layout: 'Card right.', visuals: 'Gem morphs to round.', motion: 'Scroll-linked morph.', interaction: 'None.', responsive: 'Full-width card.' },
      { name: 'Emerald Cut', content: 'Product card.', layout: 'Card left.', visuals: 'Gem morphs to rectangular.', motion: 'Scroll morph + colour shift.', interaction: 'None.', responsive: 'Same.' },
      { name: 'Sapphire', content: 'Product card for sapphire collection.', layout: 'Card right.', visuals: 'Colour shifts to blue.', motion: 'Scroll colour shift.', interaction: 'None.', responsive: 'Same.' },
      { name: 'CTA', content: 'Visit store.', layout: 'Centred.', visuals: 'Gem at rest in final colour.', motion: 'Fade in.', interaction: 'Button.', responsive: 'Full width.' }
    ],
    motion: { entrance: 'Gem fades in with a sparkle.', hero: 'Continuous slow rotation.', scroll: 'Shape morph and colour shift.', camera: 'Mouse tilt.', hover: 'Cards glow border.', click: 'CTA.', timing: 'Smooth scroll interpolation.', exit: 'Gem fades.', reduced: 'Static gem image. Sections appear instantly.' },
    scene: { geometry: 'Icosahedron, ~80 faces.', camera: 'Perspective at z=3.', movement: 'Mouse tilt ±10 degrees.', lighting: 'Point light + ambient.', materials: 'Faceted normals, environment map refraction.', reflections: 'Gradient cube map.', shadows: 'None.', environment: 'Dark gradient.', particles: 'None.', interaction: 'Mouse tilt, scroll morph.', fallback: 'Static gem images per section.' },
    tech: { rendering: 'WebGL with simple geometry.', libraries: [], components: 'gem.js, morph.js, ui.js.', state: 'Scroll position drives morph and colour.', budget: 'Under 100 KB.' },
    render: ['webgl'], is3D: true, complexity: 'advanced', interactivity: 'ambient', perf: 'medium',
    a11y: ['Gem is aria-hidden.', 'Products in HTML.', 'Reduced motion: static images.'], tags: ['webgl', '3d', 'jewellery', 'luxury', 'dark-theme', 'scroll-driven'],
    status: 'prompt', experimental: false, related: { experiences: ['aether', 'monolith'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

  /* 23. MEMBRANE — Synthetic Life */
  reg({
    id: 'membrane', name: 'MEMBRANE', tagline: 'Press the screen and watch it stretch — an elastic membrane that responds to touch.',
    universe: 'synthetic-life', industry: 'healthcare', purpose: 'product', audience: 'Healthcare tech companies and medical device startups.',
    concept: 'A WebGL cloth simulation creates a soft membrane that the visitor can push and pull. The membrane surface shows health data visualisations (heartbeat waveform, cell illustrations) that distort with the physics. Clean, clinical white with one teal accent. Content sections are on the membrane itself.',
    experience: 'The tactile surprise of a website that physically responds — like pressing on something alive.',
    signature: { name: 'Elastic Surface', how: 'A WebGL plane mesh with spring-based cloth physics. Each vertex is connected to neighbours by springs. Mouse/touch applies a downward force at the nearest vertex. The mesh deforms and springs back. A health data texture (canvas-rendered waveform) is UV-mapped onto the mesh and distorts with it.' },
    tone: 'light', mood: ['clinical', 'innovative', 'tactile'], paletteTag: 'clinical',
    palette: [['bg','White','#FAFAFA','Clean clinical white'],['surface','Light Grey','#F0F0F0','Cards'],['ink','Dark Teal','#1A3A3A','Text'],['muted','Grey','#6A7A7A','Secondary'],['accent','Teal','#00AA88','Primary accent'],['accent2','Coral','#FF6655','Alert, heartbeat']],
    type: { display: 'DM Sans', body: 'Inter', mono: 'JetBrains Mono', notes: 'DM Sans for clean medical headings.' },
    layout: 'Full-viewport membrane above; content sections below.', nav: 'Clean top bar.', hero: 'Membrane with heartbeat waveform texture.', cta: '"Learn more"', footer: 'Medical disclaimer, credits.',
    routes: [],
    sections: [
      { name: 'Membrane', content: 'Interactive elastic surface.', layout: 'Full viewport.', visuals: 'WebGL cloth with data texture.', motion: 'Continuous spring physics.', interaction: 'Push and pull with pointer.', responsive: 'Lower resolution mesh on mobile.' },
      { name: 'Platform', content: 'Four capability cards.', layout: 'Grid.', visuals: 'Cards with teal accents.', motion: 'Stagger in.', interaction: 'Hover.', responsive: 'Stack.' },
      { name: 'Data', content: 'Sample dashboard (decorative).', layout: 'Wide card.', visuals: 'Charts and metrics.', motion: 'Numbers count up.', interaction: 'None.', responsive: 'Stack charts.' },
      { name: 'CTA', content: 'Contact/demo request.', layout: 'Centred.', visuals: 'Membrane calms.', motion: 'Fade in.', interaction: 'Button.', responsive: 'Full width.' }
    ],
    motion: { entrance: 'Membrane ripples once from centre.', hero: 'Spring physics continuous.', scroll: 'Standard below membrane.', camera: 'None — mesh is viewed top-down.', hover: 'Near-vertex depression.', click: 'Stronger push.', timing: 'Physics at 60 fps.', exit: 'Membrane flattens.', reduced: 'Static textured plane. No physics.' },
    scene: { geometry: '64×64 plane mesh.', camera: 'Orthographic top-down.', movement: 'None.', lighting: 'Soft ambient + directional.', materials: 'Data texture + depth shading.', reflections: 'None.', shadows: 'Soft self-shadow from displacement.', environment: 'White.', particles: 'None.', interaction: 'Push/pull vertices.', fallback: 'Static image of waveform.' },
    tech: { rendering: 'WebGL cloth simulation.', libraries: [], components: 'cloth.js, data-texture.js, ui.js.', state: 'Vertex positions and velocities.', budget: 'Under 90 KB.' },
    render: ['webgl'], is3D: true, complexity: 'advanced', interactivity: 'playable', perf: 'medium',
    a11y: ['Mesh is aria-hidden.', 'Data in HTML.', 'Reduced motion: static.'], tags: ['webgl', 'physics', 'healthcare', 'clinical', 'light-theme', 'interactive'],
    status: 'prompt', experimental: false, related: { experiences: ['bioform', 'soft-matter'], components: [] }, version: 1, addedAt: '2026-12-09'
  });

})();
