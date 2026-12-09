/* Codely 2050 — Design Universes
   Each universe is a creative direction: a name, a one-line description,
   a motif word the concept SVG uses, and shared defaults for its experiences. */
(function () {
  'use strict';
  window.C2050_UNIVERSES = [
    {
      id: 'cinematic-realities',
      name: 'Cinematic Realities',
      line: 'Film-grade lighting, editorial pacing and widescreen compositions that feel like opening titles.',
      motif: 'cinematic',
      defaults: {
        voice: 'Confident, editorial and unhurried — a luxury brand at its most restrained.',
        materials: 'Matte surfaces, metallic accents, volumetric fog, film grain and anamorphic lens flares.',
        lighting: 'Dramatic key light with soft fill; golden hour, neon wash or desaturated noir.',
        atmosphere: 'The first thirty seconds of a Villeneuve film: silence, scale and anticipation.',
        assets: 'Cinematic stills or slow-motion footage, monochrome with selective colour.',
        timing: 'Ease-out curves; long entrances (0.8–1.2 s), deliberate scroll pacing.',
        fallback: 'Replace 3D with a cinematic still and CSS parallax layers.'
      }
    },
    {
      id: 'spatial-futures',
      name: 'Spatial Futures',
      line: 'Floating panels, perspective grids and depth layers that turn a page into a navigable space.',
      motif: 'spatial',
      defaults: {
        voice: 'Clear and forward-looking — the calm confidence of a product that already works.',
        materials: 'Frosted glass, translucent panels, thin borders, soft drop shadows and depth-of-field blur.',
        lighting: 'Even ambient light with subtle directional highlights on interactive elements.',
        atmosphere: 'An architect\'s model rendered in light: precise, airy and open.',
        assets: 'Isometric illustrations, clean product renders or abstract spatial diagrams.',
        timing: 'Spring-based easing; snappy 0.3–0.5 s transitions, parallax on scroll.',
        fallback: 'Flatten to card layout with layered box-shadows.'
      }
    },
    {
      id: 'synthetic-life',
      name: 'Synthetic Life',
      line: 'Generative organisms, reaction-diffusion patterns and growth algorithms that feel alive.',
      motif: 'synthetic',
      defaults: {
        voice: 'Curious and scientific — a field journal from an artist-researcher.',
        materials: 'Organic textures, translucent membranes, cell-like circles, soft blurs and hand-drawn strokes.',
        lighting: 'Soft, diffused and even, like a lightbox or microscope slide.',
        atmosphere: 'A petri dish seen through a macro lens: beautiful, strange and calm.',
        assets: 'Generative art, biology illustrations, macro photography or scientific diagrams.',
        timing: 'Slow ease-in-out; growth animations 1–2 s, continuous ambient loops.',
        fallback: 'Static SVG of the generative pattern with CSS colour transitions.'
      }
    },
    {
      id: 'liquid-dimensions',
      name: 'Liquid Dimensions',
      line: 'Fluid shapes, metallic blobs, iridescent gradients and surfaces that ripple on touch.',
      motif: 'liquid',
      defaults: {
        voice: 'Playful and sensory — an invitation to touch and explore.',
        materials: 'Glossy, iridescent, chrome and glass surfaces with refraction and caustics.',
        lighting: 'Multi-coloured environment reflections; bright highlights, deep shadows.',
        atmosphere: 'A drop of mercury on a holographic surface: mesmerising and tactile.',
        assets: 'Abstract 3D renders, metallic blobs, gradient meshes or macro fluid photography.',
        timing: 'Critically damped springs; bouncy 0.4–0.7 s transitions, mouse-follow effects.',
        fallback: 'CSS gradient animation with border-radius morphing and backdrop-filter.'
      }
    },
    {
      id: 'cosmic-architecture',
      name: 'Cosmic Architecture',
      line: 'Star fields, orbital paths, planetary scales and the deep patience of astronomical time.',
      motif: 'cosmic',
      defaults: {
        voice: 'Grand and contemplative — an observatory narrating the universe.',
        materials: 'Deep blacks, pin-point stars, nebula gradients, thin orbital lines and lens flare.',
        lighting: 'A single distant star: stark key light, absolute shadow, rim highlights.',
        atmosphere: 'The overview effect: vast, humbling and profoundly quiet.',
        assets: 'Star maps, planet renders, astronomical photography or orbital diagrams.',
        timing: 'Very slow ease-in-out; long parallax scrolls, continuous rotation at 0.5–2 rpm.',
        fallback: 'CSS radial-gradient starfield with floating dot particles.'
      }
    },
    {
      id: 'post-digital-editorial',
      name: 'Post-Digital Editorial',
      line: 'Oversized type, anti-grid layouts, mixed media collage and the energy of an indie magazine.',
      motif: 'editorial',
      defaults: {
        voice: 'Bold, opinionated and direct — a manifesto, not a brochure.',
        materials: 'Raw type, mixed weights, torn edges, duotone images, ink textures and newsprint grain.',
        lighting: 'Flat and graphic; contrast comes from colour and scale, not light.',
        atmosphere: 'A freshly printed zine: ink-smudged, unapologetic and alive.',
        assets: 'Mixed-media collage, editorial photography, hand-drawn marks or screen-printed textures.',
        timing: 'Snappy ease-out; staggered type reveals 50–80 ms apart, scroll-triggered layout shifts.',
        fallback: 'The design is CSS-first; it works without JavaScript.'
      }
    },
    {
      id: 'machine-intelligence',
      name: 'Machine Intelligence',
      line: 'Network graphs, data streams, terminal aesthetics and the quiet hum of computation.',
      motif: 'machine',
      defaults: {
        voice: 'Precise and understated — a system that explains itself clearly.',
        materials: 'Monospace type, thin lines, node-link diagrams, subtle scan-line effects and data tables.',
        lighting: 'Low-key; terminal green or cool blue on near-black, with selective bright accents.',
        atmosphere: 'A well-organised control room at 2 a.m.: focused, competent and calm.',
        assets: 'Data visualisations, network diagrams, code snippets or generative typography.',
        timing: 'Linear or ease-out; fast 0.15–0.3 s transitions, typewriter reveals, counter animations.',
        fallback: 'Static SVG network graph with CSS pulse animations on nodes.'
      }
    },
    {
      id: 'beyond-minimalism',
      name: 'Beyond Minimalism',
      line: 'Extreme restraint with one unexpected gesture — a single stroke of colour, light or motion.',
      motif: 'minimal',
      defaults: {
        voice: 'Quiet and assured — every word earns its place.',
        materials: 'Generous whitespace, single-weight type, hairline rules, one accent colour and no texture.',
        lighting: 'Even and neutral; shadow only to separate interactive layers.',
        atmosphere: 'A gallery with one painting and perfect light.',
        assets: 'One hero image, abstract or architectural, with ample negative space.',
        timing: 'Ease-out; short 0.2–0.4 s transitions, micro-interactions on focus and hover only.',
        fallback: 'The design is pure CSS; the one accent animation is a CSS transition.'
      }
    },
    {
      id: 'digital-dreamscapes',
      name: 'Digital Dreamscapes',
      line: 'Surreal landscapes, impossible physics, pastel skies and the logic of a lucid dream.',
      motif: 'dreamscape',
      defaults: {
        voice: 'Imaginative and gentle — a bedtime story told with code.',
        materials: 'Soft gradients, rounded shapes, floating objects, pastel colours and watercolour textures.',
        lighting: 'Soft, warm and diffused; no harsh shadows, twilight or golden hour.',
        atmosphere: 'A Miyazaki landscape rendered in WebGL: magical but grounded.',
        assets: 'Illustrated scenes, low-poly landscapes, watercolour textures or dreamy photography.',
        timing: 'Ease-in-out; gentle floats 2–4 s, parallax clouds, slow ambient loops.',
        fallback: 'Layered CSS gradients with floating SVG elements and CSS animation.'
      }
    },
    {
      id: 'future-nostalgia',
      name: 'Future Nostalgia',
      line: 'CRT scan-lines, VHS tracking, pixel grids and 8-bit palettes reimagined at 4K resolution.',
      motif: 'nostalgia',
      defaults: {
        voice: 'Warm and playful — a love letter to the machines that raised us.',
        materials: 'Pixel grids, scan-line overlays, CRT curvature, neon on dark, bitmap type and noise.',
        lighting: 'CRT glow: bright centres fading to dark edges, colour fringing and bloom.',
        atmosphere: 'An arcade at closing time: warm phosphor glow, fading high scores and quiet nostalgia.',
        assets: 'Pixel art, retro UI elements, CRT mockups or VHS-style photography.',
        timing: 'Step or linear easing; instant state changes, blinking cursors, typewriter at 40–60 ms/char.',
        fallback: 'CSS grid pixel art with scan-line pseudo-elements and step() animations.'
      }
    }
  ];
})();
