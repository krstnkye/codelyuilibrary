/* Codely Motion — motion engine for Motion Studio and Motion Director (Browser + Node, no DOM at load).
   One motion design = a plain JSON config (see DEFAULT). normalize() validates anything imported.
   compile() turns a config into a spec of CSS keyframes + timings. The SAME spec drives:
     - the Motion Studio preview (runtime(), Web Animations API),
     - the "JavaScript (Web Animations API)" export (runtime source + spec),
     - the CSS animation and CSS transition exports (same frames, same timings).
   No AI, no network, no dependencies. Every preset has a reduced-motion alternative. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CodelyMotion = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* ---------------- vocabulary ---------------- */
  var PROPS = ['opacity', 'x', 'y', 'scale', 'rotate', 'rx', 'ry', 'blur', 'skew', 'shadow', 'clip'];
  var REST = { opacity: 1, x: 0, y: 0, scale: 1, rotate: 0, rx: 0, ry: 0, blur: 0, skew: 0, shadow: 0, clip: 0 };
  var PROP_RANGE = { opacity: [0, 1], x: [-600, 600], y: [-600, 600], scale: [0, 3], rotate: [-720, 720], rx: [-180, 180], ry: [-180, 180], blur: [0, 40], skew: [-45, 45], shadow: [0, 80], clip: [0, 100] };
  var PROP_LBL = { opacity: 'Opacity', x: 'Move X (px)', y: 'Move Y (px)', scale: 'Scale', rotate: 'Rotate (°)', rx: 'Tilt X (°)', ry: 'Tilt Y (°)', blur: 'Blur (px)', skew: 'Skew (°)', shadow: 'Shadow (px)', clip: 'Clip (%)' };
  var EASINGS = {
    linear: 'linear', ease: 'ease', 'ease-in': 'ease-in', 'ease-out': 'ease-out', 'ease-in-out': 'ease-in-out',
    snappy: 'cubic-bezier(.2,.8,.2,1)', 'out-quart': 'cubic-bezier(.25,1,.5,1)', 'out-expo': 'cubic-bezier(.16,1,.3,1)',
    'out-circ': 'cubic-bezier(0,.55,.45,1)', 'out-back': 'cubic-bezier(.34,1.56,.64,1)', 'in-out-cubic': 'cubic-bezier(.65,0,.35,1)',
    'in-out-sine': 'cubic-bezier(.37,0,.63,1)', 'in-quart': 'cubic-bezier(.5,0,.75,0)'
  };
  var EASE_LBL = { linear: 'Linear', ease: 'Ease', 'ease-in': 'Ease in', 'ease-out': 'Ease out', 'ease-in-out': 'Ease in-out', snappy: 'Snappy (Codely)', 'out-quart': 'Smooth out', 'out-expo': 'Expressive out', 'out-circ': 'Circular out', 'out-back': 'Overshoot', 'in-out-cubic': 'S-curve', 'in-out-sine': 'Gentle wave', 'in-quart': 'Accelerate' };
  var TRIGGERS = ['load', 'scroll', 'hover', 'focus', 'press', 'click', 'loop', 'scroll-link', 'pointer', 'page'];
  var TRIGGER_LBL = { load: 'On page load', scroll: 'When scrolled into view', hover: 'Hover (and keyboard focus)', focus: 'Keyboard focus', press: 'Press (pointer or Enter/Space)', click: 'Click to toggle', loop: 'Continuous loop', 'scroll-link': 'Linked to scroll position', pointer: 'Follows the pointer', page: 'Page enter and exit' };
  var DIRS = ['normal', 'reverse', 'alternate', 'alternate-reverse'];
  var FILLS = ['none', 'forwards', 'backwards', 'both'];
  var ORIGINS = ['center', 'top', 'bottom', 'left', 'right', 'top left', 'top right', 'bottom left', 'bottom right'];
  var MOVES = ['up', 'down', 'left', 'right', 'none'];
  var STAGGER_FROM = ['start', 'end', 'center'];
  var LIMITS = { tracks: 12, frames: 8, dur: [50, 10000], start: [0, 20000], stagger: [0, 1000], iter: [1, 20], persp: [200, 3000], name: 60 };
  var CATS = [
    ['entrance', 'Entrance'], ['exit', 'Exit'], ['hover', 'Hover'], ['focus', 'Focus'], ['button', 'Button'], ['card', 'Card'],
    ['type', 'Typography'], ['nav', 'Navigation'], ['loading', 'Loading'], ['reveal', 'Reveal'], ['scroll', 'Scroll-triggered'],
    ['stagger', 'Stagger'], ['parallax', 'Parallax'], ['float', 'Floating'], ['perspective', 'Perspective'], ['cursor', 'Cursor'],
    ['page', 'Page transitions'], ['background', 'Background motion'], ['layout', 'Layout transitions']
  ];

  /* ---------------- demo scenes (the markup every export ships with) ---------------- */
  var SCENES = {
    hero: { name: 'Hero section', targets: { eyebrow: 1, title: 1, text: 1, actions: 2, media: 1 } },
    grid: { name: 'Card grid', targets: { cards: 6 } },
    card: { name: 'Single card', targets: { card: 1 } },
    button: { name: 'Button', targets: { button: 1 } },
    type: { name: 'Headline words', targets: { words: 5 } },
    nav: { name: 'Navigation', targets: { links: 4 } },
    loader: { name: 'Loading states', targets: { dots: 3, spinner: 1, bars: 3 } },
    page: { name: 'Page', targets: { page: 1 } },
    float: { name: 'Floating shapes', targets: { orbs: 3 } }
  };
  var TARGET_LBL = { eyebrow: 'Eyebrow', title: 'Headline', text: 'Paragraph', actions: 'Buttons (2)', media: 'Media panel', cards: 'Cards (6)', card: 'Card', button: 'Button', words: 'Words (5)', links: 'Links (4)', dots: 'Dots (3)', spinner: 'Spinner', bars: 'Skeleton bars (3)', page: 'Page', orbs: 'Shapes (3)' };

  /* ---------------- generators: parameters -> keyframes ---------------- */
  function mv(dir, d) { return dir === 'up' ? { y: -d } : dir === 'down' ? { y: d } : dir === 'left' ? { x: -d } : dir === 'right' ? { x: d } : {}; }
  function neg(o) { var r = {}; Object.keys(o).forEach(function (k) { r[k] = -o[k]; }); return r; }
  function f(o, props) { var r = { o: o }; Object.keys(props || {}).forEach(function (k) { r[k] = props[k]; }); return r; }
  function mix() { var r = {}; for (var i = 0; i < arguments.length; i++) { var a = arguments[i] || {}; Object.keys(a).forEach(function (k) { r[k] = a[k]; }); } return r; }
  var GENS = {
    fade: { n: 'Fade', uses: ['opacity'], kf: function (p) { return [f(0, { opacity: p.opacity }), f(1)]; } },
    slide: { n: 'Slide', uses: ['move', 'dist', 'opacity'], kf: function (p) { return [f(0, mix({ opacity: p.opacity }, neg(mv(p.move, p.dist)))), f(1)]; } },
    rise: { n: 'Slide + scale', uses: ['move', 'dist', 'opacity', 'scale'], kf: function (p) { return [f(0, mix({ opacity: p.opacity, scale: p.scale }, neg(mv(p.move, p.dist)))), f(1)]; } },
    zoom: { n: 'Zoom', uses: ['opacity', 'scale'], kf: function (p) { return [f(0, { opacity: p.opacity, scale: p.scale }), f(1)]; } },
    blur: { n: 'Blur focus', uses: ['move', 'dist', 'opacity', 'blur'], kf: function (p) { return [f(0, mix({ opacity: p.opacity, blur: p.blur }, neg(mv(p.move, p.dist)))), f(1)]; } },
    flip: { n: '3D flip', uses: ['move', 'rot', 'opacity'], kf: function (p) { var v = p.move === 'up' ? { rx: p.rot } : p.move === 'down' ? { rx: -p.rot } : p.move === 'left' ? { ry: -p.rot } : p.move === 'right' ? { ry: p.rot } : { rx: p.rot }; return [f(0, mix({ opacity: p.opacity }, v)), f(1)]; } },
    spin: { n: 'Rotate in', uses: ['rot', 'opacity', 'scale'], kf: function (p) { return [f(0, { opacity: p.opacity, rotate: p.rot, scale: p.scale }), f(1)]; } },
    pop: { n: 'Pop (overshoot)', uses: ['opacity', 'scale'], kf: function (p) { return [f(0, { opacity: p.opacity, scale: p.scale }), f(0.6, { scale: 1 + (1 - p.scale) * 0.12 }), f(1)]; } },
    clip: { n: 'Clip wipe', uses: ['move', 'clip', 'dist'], kf: function (p) { return [f(0, mix({ clip: p.clip }, neg(mv(p.move, p.dist)))), f(1)]; } },
    lift: { n: 'Lift', uses: ['dist', 'scale', 'shadow'], kf: function (p) { return [f(0), f(1, { y: -p.dist, scale: p.scale, shadow: p.shadow })]; } },
    grow: { n: 'Scale', uses: ['scale', 'shadow'], kf: function (p) { return [f(0), f(1, { scale: p.scale, shadow: p.shadow })]; } },
    nudge: { n: 'Nudge', uses: ['move', 'dist'], kf: function (p) { return [f(0), f(1, mv(p.move, p.dist))]; } },
    tilt: { n: 'Tilt', uses: ['rot', 'scale'], kf: function (p) { return [f(0), f(1, { rotate: p.rot, scale: p.scale })]; } },
    glow: { n: 'Glow', uses: ['shadow', 'scale'], kf: function (p) { return [f(0), f(1, { shadow: p.shadow, scale: p.scale })]; } },
    float: { n: 'Float', uses: ['move', 'dist', 'rot'], kf: function (p) { return [f(0), f(0.5, mix(mv(p.move, p.dist), { rotate: p.rot })), f(1)]; } },
    pulse: { n: 'Pulse', uses: ['scale', 'opacity'], kf: function (p) { return [f(0), f(0.5, { scale: p.scale, opacity: p.opacity }), f(1)]; } },
    turn: { n: 'Turn', uses: ['rot'], kf: function (p) { return [f(0, { rotate: 0 }), f(1, { rotate: p.rot })]; } },
    sway: { n: 'Sway', uses: ['rot'], kf: function (p) { return [f(0, { rotate: -p.rot }), f(0.5, { rotate: p.rot }), f(1, { rotate: -p.rot })]; } },
    drift: { n: 'Drift', uses: ['dist'], kf: function (p) { var d = p.dist; return [f(0), f(0.33, { x: d, y: -d * 0.6 }), f(0.66, { x: -d * 0.5, y: d * 0.4 }), f(1)]; } },
    breathe: { n: 'Breathe', uses: ['opacity'], kf: function (p) { return [f(0, { opacity: p.opacity }), f(0.5, { opacity: 1 }), f(1, { opacity: p.opacity })]; } },
    parallax: { n: 'Parallax travel', uses: ['move', 'dist', 'rot'], kf: function (p) { return [f(0, mix(neg(mv(p.move, p.dist)), { rotate: -p.rot })), f(1, mix(mv(p.move, p.dist), { rotate: p.rot }))]; } },
    /* interactive specials: driven by the runtime, not by keyframes */
    'pointer-tilt': { n: '3D tilt toward pointer', uses: ['rot'], special: 'tilt' },
    magnetic: { n: 'Magnetic pull', uses: ['dist'], special: 'magnetic' },
    spotlight: { n: 'Spotlight follows pointer', uses: [], special: 'spotlight' },
    'flip-layout': { n: 'Smooth reorder (FLIP)', uses: [], special: 'flip' }
  };
  var GEN_FOR = {
    entrance: ['fade', 'slide', 'rise', 'zoom', 'blur', 'flip', 'spin', 'pop', 'clip'],
    state: ['lift', 'grow', 'nudge', 'tilt', 'glow', 'slide', 'zoom', 'fade'],
    loop: ['float', 'pulse', 'turn', 'sway', 'drift', 'breathe'],
    link: ['parallax', 'fade', 'zoom', 'turn'],
    pointer: ['pointer-tilt', 'magnetic', 'spotlight'],
    layout: ['flip-layout']
  };
  function genGroup(trigger) { return trigger === 'loop' ? 'loop' : trigger === 'scroll-link' ? 'link' : trigger === 'pointer' ? 'pointer' : /hover|focus|press|click/.test(trigger) ? 'state' : 'entrance'; }

  /* ---------------- presets (original Codely motion resources) ---------------- */
  var P_DEF = { move: 'up', dist: 24, rot: 0, scale: 1, opacity: 0, blur: 0, shadow: 0, clip: 100 };
  function T(target, gen, p, t) { t = t || {}; return { target: target, gen: gen, params: mix(P_DEF, p), start: t.start || 0, dur: t.dur || 600, ease: t.ease || 'snappy', stagger: t.stagger || 0, iter: t.iter || 1, dir: t.dir || 'normal', origin: t.origin || 'center', exit: !!t.exit, from: t.from || 'start', spread: t.spread || 0 }; }
  function PR(id, n, cat, scene, trigger, tracks, desc, reduced, persp) { return { id: id, n: n, cat: cat, scene: scene, trigger: trigger, tracks: tracks, desc: desc, reduced: reduced || 'fade', persp: persp || 900 }; }
  var INF = 'infinite';
  var PRESETS = [
    PR('enter-fade', 'Soft Fade', 'entrance', 'card', 'load', [T('card', 'fade', {}, { dur: 500, ease: 'ease-out' })], 'A calm opacity fade. The safest entrance for any element.'),
    PR('enter-rise', 'Rise Up', 'entrance', 'card', 'load', [T('card', 'slide', { dist: 24 }, { dur: 600 })], 'Fades in while travelling up a short distance.'),
    PR('enter-glide', 'Side Glide', 'entrance', 'card', 'load', [T('card', 'slide', { move: 'left', dist: 48 }, { dur: 700, ease: 'out-expo' })], 'Glides in from the right with an expressive ease.'),
    PR('enter-zoom', 'Focus Zoom', 'entrance', 'card', 'load', [T('card', 'zoom', { scale: 0.92 }, { dur: 550, ease: 'out-quart' })], 'Scales up from slightly smaller while fading in.'),
    PR('enter-lens', 'Lens Blur', 'entrance', 'card', 'load', [T('card', 'blur', { blur: 12, dist: 12 }, { dur: 700, ease: 'out-quart' })], 'Comes into focus from a soft blur.'),
    PR('enter-pop', 'Pop In', 'entrance', 'card', 'load', [T('card', 'pop', { scale: 0.6 }, { dur: 520, ease: 'out-back' })], 'A playful pop with a small overshoot.'),
    PR('exit-fade', 'Fade Away', 'exit', 'card', 'load', [T('card', 'fade', {}, { dur: 400, ease: 'ease-in', exit: true })], 'Fades out. Use before removing an element.'),
    PR('exit-sink', 'Sink Out', 'exit', 'card', 'load', [T('card', 'slide', { move: 'up', dist: 24 }, { dur: 450, ease: 'in-quart', exit: true })], 'Drops down and fades out.'),
    PR('exit-shrink', 'Shrink Out', 'exit', 'card', 'load', [T('card', 'zoom', { scale: 0.9 }, { dur: 380, ease: 'ease-in', exit: true })], 'Shrinks slightly while fading out.'),
    PR('exit-blur', 'Blur Out', 'exit', 'card', 'load', [T('card', 'blur', { blur: 10, dist: 0, move: 'none' }, { dur: 450, ease: 'ease-in', exit: true })], 'Dissolves into a blur.'),
    PR('hover-lift', 'Lift and Shadow', 'hover', 'card', 'hover', [T('card', 'lift', { dist: 6, scale: 1.01, shadow: 28 }, { dur: 260, ease: 'out-quart' })], 'Raises the card with a deeper shadow. Also runs on keyboard focus.', 'static'),
    PR('hover-grow', 'Gentle Grow', 'hover', 'card', 'hover', [T('card', 'grow', { scale: 1.035 }, { dur: 240, ease: 'out-quart' })], 'A small, confident scale up.', 'static'),
    PR('hover-tilt', 'Playful Tilt', 'hover', 'card', 'hover', [T('card', 'tilt', { rot: -2, scale: 1.02 }, { dur: 280, ease: 'out-back' })], 'Tilts a couple of degrees with a slight scale.', 'static'),
    PR('focus-halo', 'Focus Halo', 'focus', 'button', 'focus', [T('button', 'glow', { shadow: 22, scale: 1.03 }, { dur: 220, ease: 'out-quart' })], 'Adds a soft halo when the button receives keyboard focus. Keep the visible focus outline as well.', 'fade'),
    PR('focus-nudge', 'Focus Nudge', 'focus', 'button', 'focus', [T('button', 'nudge', { move: 'right', dist: 4 }, { dur: 200, ease: 'out-quart' })], 'Nudges the focused control so keyboard users see where they are.', 'static'),
    PR('btn-press', 'Soft Press', 'button', 'button', 'press', [T('button', 'grow', { scale: 0.95 }, { dur: 120, ease: 'ease-out' })], 'Presses in under the pointer or Enter/Space.', 'static'),
    PR('btn-arrow', 'Arrow Nudge', 'button', 'button', 'hover', [T('button', 'nudge', { move: 'right', dist: 6 }, { dur: 220, ease: 'out-back' })], 'The button shifts toward its destination on hover or focus.', 'static'),
    PR('btn-glow', 'Neon Glow', 'button', 'button', 'hover', [T('button', 'glow', { shadow: 30, scale: 1.02 }, { dur: 260, ease: 'out-quart' })], 'A soft glow and lift on hover or focus. No flashing.', 'fade'),
    PR('card-rise', 'Card Rise', 'card', 'grid', 'hover', [T('cards', 'lift', { dist: 10, scale: 1.015, shadow: 36 }, { dur: 300, ease: 'out-quart' })], 'Each card in a grid lifts independently on hover or focus.', 'static'),
    PR('card-unfold', 'Card Unfold', 'card', 'grid', 'scroll', [T('cards', 'flip', { move: 'up', rot: 55 }, { dur: 700, ease: 'out-expo', stagger: 90, origin: 'bottom' })], 'Cards unfold upward in sequence when scrolled into view.', 'fade', 1000),
    PR('type-rise', 'Word Rise', 'type', 'type', 'load', [T('words', 'slide', { dist: 18 }, { dur: 600, stagger: 70, ease: 'out-expo' })], 'Each word of a headline rises in turn.'),
    PR('type-focus', 'Word Focus', 'type', 'type', 'load', [T('words', 'blur', { blur: 10, dist: 0, move: 'none' }, { dur: 650, stagger: 60, ease: 'out-quart' })], 'Words sharpen from a blur, one after another.'),
    PR('type-pop', 'Word Pop', 'type', 'type', 'load', [T('words', 'pop', { scale: 0.7 }, { dur: 480, stagger: 55, ease: 'out-back' })], 'Words pop in with a light overshoot.'),
    PR('nav-drop', 'Links Drop', 'nav', 'nav', 'load', [T('links', 'slide', { move: 'down', dist: 12 }, { dur: 450, stagger: 60 })], 'Navigation links drop into place.'),
    PR('nav-glide', 'Links Glide', 'nav', 'nav', 'load', [T('links', 'slide', { move: 'left', dist: 24 }, { dur: 500, stagger: 50, ease: 'out-expo' })], 'Links glide in from the right.'),
    PR('load-dots', 'Bouncing Dots', 'loading', 'loader', 'loop', [T('dots', 'float', { move: 'up', dist: 8 }, { dur: 900, stagger: 150, iter: INF, ease: 'in-out-sine' })], 'Three dots bounce in sequence. Reduced motion shows them still.', 'static'),
    PR('load-spinner', 'Orbit Spinner', 'loading', 'loader', 'loop', [T('spinner', 'turn', { rot: 360 }, { dur: 1000, iter: INF, ease: 'linear' })], 'A steady spinner. Reduced motion keeps it still.', 'static'),
    PR('load-skeleton', 'Skeleton Breathe', 'loading', 'loader', 'loop', [T('bars', 'breathe', { opacity: 0.45 }, { dur: 1400, stagger: 150, iter: INF, ease: 'in-out-sine' })], 'Skeleton lines breathe slowly while content loads.', 'static'),
    PR('reveal-curtain', 'Curtain Wipe', 'reveal', 'card', 'scroll', [T('card', 'clip', { move: 'up', clip: 100, dist: 0 }, { dur: 800, ease: 'in-out-cubic' })], 'Wipes upward to reveal the element when it scrolls into view.'),
    PR('reveal-sweep', 'Ink Sweep', 'reveal', 'card', 'scroll', [T('card', 'clip', { move: 'right', clip: 100, dist: 0 }, { dur: 800, ease: 'in-out-cubic' })], 'Sweeps from left to right.'),
    PR('reveal-mask-rise', 'Mask Rise', 'reveal', 'hero', 'scroll', [T('title', 'clip', { move: 'up', clip: 100, dist: 20 }, { dur: 800, ease: 'out-expo' }), T('text', 'fade', {}, { start: 300, dur: 500 })], 'The headline rises out of a mask, then the copy fades in.'),
    PR('scroll-cards', 'Cards on Scroll', 'scroll', 'grid', 'scroll', [T('cards', 'slide', { dist: 28 }, { dur: 650, stagger: 80 })], 'Cards rise in sequence once the grid scrolls into view.'),
    PR('scroll-section', 'Section Reveal', 'scroll', 'hero', 'scroll', [T('eyebrow', 'fade', {}, { dur: 400 }), T('title', 'slide', { dist: 24 }, { start: 100, dur: 650 }), T('text', 'slide', { dist: 16 }, { start: 240, dur: 600 }), T('actions', 'slide', { dist: 12 }, { start: 360, dur: 500, stagger: 80 }), T('media', 'zoom', { scale: 0.94 }, { start: 200, dur: 800, ease: 'out-quart' })], 'A full section reveal: every part arrives in order once it is visible.'),
    PR('stagger-cascade', 'Cascade', 'stagger', 'grid', 'load', [T('cards', 'rise', { dist: 20, scale: 0.97 }, { dur: 600, stagger: 60 })], 'A classic cascade across a grid.'),
    PR('stagger-center', 'Center Burst', 'stagger', 'grid', 'load', [T('cards', 'zoom', { scale: 0.85 }, { dur: 550, stagger: 70, from: 'center', ease: 'out-back' })], 'Starts from the middle of the grid and spreads outward.'),
    PR('stagger-hero', 'Hero Choreography', 'stagger', 'hero', 'load', [T('eyebrow', 'fade', {}, { dur: 450 }), T('title', 'rise', { dist: 28, scale: 0.98 }, { start: 120, dur: 750, ease: 'out-expo' }), T('text', 'slide', { dist: 16 }, { start: 280, dur: 600 }), T('actions', 'slide', { dist: 12 }, { start: 420, dur: 500, stagger: 90 }), T('media', 'zoom', { scale: 0.92 }, { start: 300, dur: 900, ease: 'out-quart' })], 'A complete hero sequence with a clear order: label, headline, copy, actions, media.'),
    PR('parallax-depth', 'Depth Layers', 'parallax', 'float', 'scroll-link', [T('orbs', 'parallax', { move: 'up', dist: 80 }, { dur: 1000, ease: 'linear', spread: 0.8 })], 'Shapes travel at different speeds as you scroll, creating depth. Reduced motion keeps them still.', 'static'),
    PR('parallax-turn', 'Drift and Turn', 'parallax', 'float', 'scroll-link', [T('orbs', 'parallax', { move: 'up', dist: 40, rot: 20 }, { dur: 1000, ease: 'linear', spread: 0.5 })], 'Shapes drift and rotate slightly with scroll.', 'static'),
    PR('float-bob', 'Gentle Bob', 'float', 'float', 'loop', [T('orbs', 'float', { move: 'up', dist: 12 }, { dur: 4000, stagger: 400, iter: INF, ease: 'in-out-sine' })], 'Slow vertical bobbing for decorative shapes.', 'static'),
    PR('float-sway', 'Leaf Sway', 'float', 'float', 'loop', [T('orbs', 'sway', { rot: 6 }, { dur: 5000, stagger: 600, iter: INF, ease: 'in-out-sine', origin: 'bottom' })], 'A soft rocking motion anchored at the bottom.', 'static'),
    PR('persp-hinge', 'Hinge Up', 'perspective', 'card', 'load', [T('card', 'flip', { move: 'up', rot: 75 }, { dur: 800, ease: 'out-expo', origin: 'bottom' })], 'Swings up from a bottom hinge in 3D.', 'fade', 900),
    PR('persp-door', 'Door Swing', 'perspective', 'card', 'load', [T('card', 'flip', { move: 'left', rot: 80 }, { dur: 850, ease: 'out-expo', origin: 'left' })], 'Opens like a door from the left edge.', 'fade', 1100),
    PR('cursor-tilt', '3D Tilt', 'cursor', 'card', 'pointer', [T('card', 'pointer-tilt', { rot: 10 }, { dur: 160, ease: 'ease-out' })], 'The card tilts toward the pointer. Off for reduced motion and touch.', 'static', 800),
    PR('cursor-magnet', 'Magnetic Button', 'cursor', 'button', 'pointer', [T('button', 'magnetic', { dist: 10 }, { dur: 180, ease: 'ease-out' })], 'The button leans toward the pointer. Off for reduced motion.', 'static'),
    PR('cursor-spotlight', 'Card Spotlight', 'cursor', 'card', 'pointer', [T('card', 'spotlight', {}, { dur: 100, ease: 'linear' })], 'A soft light follows the pointer across the card. Nothing moves, so it stays on for reduced motion.', 'static'),
    PR('page-fade', 'Crossfade', 'page', 'page', 'page', [T('page', 'fade', {}, { dur: 350, ease: 'ease-out' })], 'Pages fade in, and fade out before same-site links navigate.'),
    PR('page-slide', 'Slide Through', 'page', 'page', 'page', [T('page', 'slide', { move: 'left', dist: 40 }, { dur: 450, ease: 'out-expo' })], 'Pages slide in from the right.'),
    PR('page-curtain', 'Curtain', 'page', 'page', 'page', [T('page', 'clip', { move: 'up', clip: 100, dist: 0 }, { dur: 600, ease: 'in-out-cubic' })], 'A curtain wipe between pages.'),
    PR('page-depth', 'Depth Zoom', 'page', 'page', 'page', [T('page', 'blur', { move: 'none', dist: 0, blur: 6 }, { dur: 500, ease: 'out-quart' }), T('page', 'zoom', { scale: 0.97, opacity: 1 }, { dur: 500, ease: 'out-quart' })], 'Pages settle in from a slight zoom and blur.'),
    PR('bg-aurora', 'Aurora Drift', 'background', 'float', 'loop', [T('orbs', 'drift', { dist: 40 }, { dur: 16000, stagger: 2000, iter: INF, ease: 'in-out-sine' })], 'Large soft shapes drift slowly behind content.', 'static'),
    PR('bg-glow', 'Glow Pulse', 'background', 'float', 'loop', [T('orbs', 'pulse', { scale: 1.12, opacity: 0.75 }, { dur: 6000, stagger: 1500, iter: INF, ease: 'in-out-sine' })], 'A slow, low-contrast glow. Never flashes.', 'static'),
    PR('layout-shuffle', 'Smooth Reorder', 'layout', 'grid', 'click', [T('cards', 'flip-layout', {}, { dur: 500, stagger: 25, ease: 'out-quart' })], 'Cards glide to their new places when the order changes (FLIP technique). Press the Reorder button.', 'static')
  ];
  var BY = {}; PRESETS.forEach(function (p) { BY[p.id] = p; });

  /* ---------------- helpers ---------------- */
  function clamp(v, a, b) { v = +v; if (!isFinite(v)) v = a; return Math.min(b, Math.max(a, v)); }
  function num(v, d) { var r = Math.round(v * 1000) / 1000; if (Object.is ? Object.is(r, -0) : r === 0) r = 0; return r; }
  function pick(v, list, d) { return list.indexOf(v) === -1 ? d : v; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function slug(s) { return String(s || 'motion').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'motion'; }
  var BEZ = /^cubic-bezier\(\s*(-?\d*\.?\d+)\s*,\s*(-?\d*\.?\d+)\s*,\s*(-?\d*\.?\d+)\s*,\s*(-?\d*\.?\d+)\s*\)$/;
  function easeCSS(e) {
    if (EASINGS[e]) return EASINGS[e];
    var m = BEZ.exec(String(e || '').trim());
    if (m) { var a = [+m[1], +m[2], +m[3], +m[4]]; if (a[0] >= 0 && a[0] <= 1 && a[2] >= 0 && a[2] <= 1 && a[1] >= -2 && a[1] <= 3 && a[3] >= -2 && a[3] <= 3) return 'cubic-bezier(' + a.map(function (x) { return num(x); }).join(',') + ')'; }
    return null;
  }
  function cleanEase(e) { return EASINGS[e] ? e : easeCSS(e) ? easeCSS(e) : 'snappy'; }
  function itemCount(scene, target) { var s = SCENES[scene]; return s && s.targets[target] || 0; }

  /* ---------------- config ---------------- */
  var tid = 0;
  function newId() { tid++; return 't' + Date.now().toString(36).slice(-4) + tid.toString(36); }
  function cleanFrames(list) {
    if (!Array.isArray(list)) return null;
    var out = list.slice(0, LIMITS.frames).filter(function (k) { return k && typeof k === 'object'; }).map(function (k) {
      var r = { o: num(clamp(k.o, 0, 1)) };
      PROPS.forEach(function (p) { if (k[p] != null && isFinite(+k[p])) r[p] = num(clamp(k[p], PROP_RANGE[p][0], PROP_RANGE[p][1])); });
      return r;
    }).sort(function (a, b) { return a.o - b.o; });
    if (out.length < 2) return null;
    out[0].o = 0; out[out.length - 1].o = 1;
    return out;
  }
  function genFrames(tr) {
    var g = GENS[tr.gen]; if (!g || !g.kf) return [];
    var k = g.kf(tr.params).map(function (x) { var r = { o: x.o }; PROPS.forEach(function (p) { if (x[p] != null) r[p] = num(clamp(x[p], PROP_RANGE[p][0], PROP_RANGE[p][1])); }); return r; });
    if (tr.exit) k = k.slice().reverse().map(function (x) { var r = clone(x); r.o = num(1 - x.o); return r; });
    return k;
  }
  function cleanTrack(t, scene, trigger, i) {
    t = t && typeof t === 'object' ? t : {};
    var targets = Object.keys(SCENES[scene].targets);
    var group = genGroup(trigger), allowed = trigger === 'click' && t.gen === 'flip-layout' ? GEN_FOR.layout : GEN_FOR[group];
    var gen = allowed.indexOf(t.gen) !== -1 ? t.gen : allowed[0];
    var p = t.params && typeof t.params === 'object' ? t.params : {};
    var params = {
      move: pick(p.move, MOVES, 'up'), dist: num(clamp(p.dist == null ? 24 : p.dist, 0, 400)), rot: num(clamp(p.rot == null ? 0 : p.rot, -360, 360)),
      scale: num(clamp(p.scale == null ? 1 : p.scale, 0, 3)), opacity: num(clamp(p.opacity == null ? 0 : p.opacity, 0, 1)), blur: num(clamp(p.blur, 0, 40)),
      shadow: num(clamp(p.shadow, 0, 80)), clip: num(clamp(p.clip == null ? 100 : p.clip, 0, 100))
    };
    var loop = trigger === 'loop';
    var iter = t.iter === INF || t.iter === 'infinite' ? (loop ? INF : 1) : Math.round(clamp(t.iter == null ? 1 : t.iter, 1, 20));
    if (loop && iter !== INF && iter < 2) iter = INF;
    var tr = {
      id: typeof t.id === 'string' && /^[A-Za-z0-9_-]{1,24}$/.test(t.id) ? t.id : newId(),
      label: String(t.label || '').replace(/[<>]/g, '').slice(0, 40),
      target: targets.indexOf(t.target) !== -1 ? t.target : targets[0], gen: gen, params: params,
      start: Math.round(clamp(t.start, LIMITS.start[0], LIMITS.start[1])), dur: Math.round(clamp(t.dur == null ? 600 : t.dur, LIMITS.dur[0], LIMITS.dur[1])),
      ease: cleanEase(t.ease), iter: iter, dir: pick(t.dir, DIRS, 'normal'), fill: pick(t.fill, FILLS, 'both'), origin: pick(t.origin, ORIGINS, 'center'),
      stagger: Math.round(clamp(t.stagger, LIMITS.stagger[0], LIMITS.stagger[1])), from: pick(t.from, STAGGER_FROM, 'start'),
      spread: num(clamp(t.spread, 0, 1)), exit: !!t.exit && group === 'entrance', custom: !!t.custom
    };
    var frames = tr.custom ? cleanFrames(t.kf) : null;
    if (!frames) { tr.custom = false; frames = genFrames(tr); }
    tr.kf = frames;
    /* safety: a cycle that swings opacity strongly may never repeat faster than 2.5 times a second */
    if (iter !== 1 || tr.dir !== 'normal') {
      var ops = frames.map(function (k) { return k.opacity == null ? 1 : k.opacity; });
      if (Math.max.apply(null, ops) - Math.min.apply(null, ops) >= 0.5 && tr.dur < 400) tr.dur = 400;
    }
    if (!tr.label) tr.label = (TARGET_LBL[tr.target] || tr.target) + ' · ' + (GENS[gen] ? GENS[gen].n : gen);
    return tr;
  }
  function normalize(cfg) {
    cfg = cfg && typeof cfg === 'object' ? cfg : {};
    var scene = SCENES[cfg.scene] ? cfg.scene : 'card';
    var trigger = pick(cfg.trigger, TRIGGERS, 'load');
    var tracks = (Array.isArray(cfg.tracks) ? cfg.tracks : []).slice(0, LIMITS.tracks).map(function (t, i) { return cleanTrack(t, scene, trigger, i); });
    if (!tracks.length) tracks.push(cleanTrack({}, scene, trigger, 0));
    var seen = {}; tracks.forEach(function (t) { if (seen[t.id]) t.id = newId(); seen[t.id] = 1; });
    if (trigger === 'pointer') tracks = tracks.slice(0, 1);
    if (tracks.some(function (t) { return t.gen === 'flip-layout'; })) tracks = tracks.filter(function (t) { return t.gen === 'flip-layout'; }).slice(0, 1);
    return {
      v: 1, kind: 'motion', name: String(cfg.name || 'Untitled motion').replace(/[<>]/g, '').slice(0, LIMITS.name) || 'Untitled motion',
      preset: BY[cfg.preset] ? cfg.preset : null, scene: scene, trigger: trigger,
      reduced: pick(cfg.reduced, ['fade', 'static'], 'fade'), persp: Math.round(clamp(cfg.persp == null ? 900 : cfg.persp, LIMITS.persp[0], LIMITS.persp[1])),
      tracks: tracks
    };
  }
  function presetToConfig(p) {
    if (typeof p === 'string') p = BY[p];
    if (!p) return normalize({});
    return normalize({ name: p.n, preset: p.id, scene: p.scene, trigger: p.trigger, reduced: p.reduced, persp: p.persp, tracks: clone(p.tracks) });
  }
  var DEFAULT = presetToConfig('stagger-hero');
  function regenerate(track) { track.custom = false; track.kf = genFrames(track); return track; }

  /* ---------------- frames -> CSS ---------------- */
  function usedProps(frames) { var u = {}; frames.forEach(function (k) { PROPS.forEach(function (p) { if (k[p] != null && k[p] !== REST[p]) u[p] = 1; }); }); return u; }
  function full(k) { var r = {}; PROPS.forEach(function (p) { r[p] = k[p] == null ? REST[p] : k[p]; }); return r; }
  var CLIP_SIDE = { up: 0, down: 2, left: 3, right: 1 };
  function cssOf(k, used, track, persp) {
    var out = {}, tf = [];
    if (used.rx || used.ry) tf.push('perspective(' + persp + 'px)');
    if (used.x || used.y) tf.push('translate(' + num(k.x) + 'px, ' + num(k.y) + 'px)');
    if (used.rotate) tf.push('rotate(' + num(k.rotate) + 'deg)');
    if (used.rx) tf.push('rotateX(' + num(k.rx) + 'deg)');
    if (used.ry) tf.push('rotateY(' + num(k.ry) + 'deg)');
    if (used.scale) tf.push('scale(' + num(k.scale) + ')');
    if (used.skew) tf.push('skewX(' + num(k.skew) + 'deg)');
    if (tf.length) out.transform = tf.join(' ');
    if (used.opacity) out.opacity = String(num(k.opacity));
    if (used.blur) out.filter = 'blur(' + num(k.blur) + 'px)';
    if (used.clip) { var s = [0, 0, 0, 0]; s[CLIP_SIDE[track.params.move] == null ? 0 : CLIP_SIDE[track.params.move]] = num(k.clip); out.clipPath = 'inset(' + s.map(function (v) { return v + '%'; }).join(' ') + ')'; }
    if (used.shadow) out.boxShadow = '0 ' + num(k.shadow * 0.4) + 'px ' + num(k.shadow) + 'px rgba(10, 12, 14, ' + (k.shadow > 0 ? 0.38 : 0) + ')';
    return out;
  }
  /* order index of item i for stagger (start / end / center) */
  function orderOf(i, n, from) { if (from === 'end') return n - 1 - i; if (from === 'center') return Math.round(Math.abs(i - (n - 1) / 2) * 2) / 2 * 2 / 2; return i; }
  function itemFrames(track, i, n, persp, reduced) {
    var factor = track.spread ? 1 - track.spread + track.spread * (i + 1) / n : 1;
    var ks = track.kf.map(function (k) { var r = full(k); if (factor !== 1) { r.x *= factor; r.y *= factor; r.rotate *= factor; } return r; });
    if (reduced) ks = ks.map(function (k) { var r = full({}); r.opacity = k.opacity; r.shadow = k.shadow; return r; });
    var used = usedProps(ks);
    if (!Object.keys(used).length) return null;
    var css = ks.map(function (k) { return cssOf(k, used, track, persp); });
    var first = JSON.stringify(css[0]);
    if (css.every(function (c) { return JSON.stringify(c) === first; })) return null;
    return ks.map(function (k, j) { var o = cssOf(k, used, track, persp); o.offset = track.kf[j].o; return o; });
  }
  function endFrame(frames, dir) { if (!frames) return null; var last = dir === 'reverse' || dir === 'alternate-reverse' ? frames[0] : frames[frames.length - 1]; var r = {}; Object.keys(last).forEach(function (k) { if (k !== 'offset') r[k] = last[k]; }); return r; }
  function restFrame(frames) { if (!frames) return null; var r = {}; Object.keys(frames[0]).forEach(function (k) { if (k !== 'offset') r[k] = frames[0][k]; }); return r; }

  /* ---------------- compile: config -> runtime spec ---------------- */
  function isState(trigger) { return /^(hover|focus|press|click)$/.test(trigger); }
  function compile(cfg) {
    cfg = normalize(cfg);
    var cls = 'cm-' + slug(cfg.name), total = 0, rtotal = 0;
    var tracks = cfg.tracks.map(function (tr) {
      var n = itemCount(cfg.scene, tr.target), g = GENS[tr.gen], items = [];
      for (var i = 0; i < n; i++) {
        var ord = orderOf(i, n, tr.from), delay = tr.start + Math.round(ord * tr.stagger);
        var frames = g.special ? null : itemFrames(tr, i, n, cfg.persp, false);
        var timing = { duration: tr.dur, delay: delay, iterations: tr.iter === INF ? 'Infinity' : tr.iter, direction: tr.dir, fill: tr.fill, easing: easeCSS(tr.ease) };
        var reduceAllowed = cfg.reduced === 'fade' && !/loop|scroll-link|pointer/.test(cfg.trigger) && !g.special;
        var rframes = reduceAllowed ? itemFrames(tr, i, n, cfg.persp, true) : null;
        var rtiming = rframes ? { duration: Math.min(tr.dur, 250), delay: tr.start + Math.round(ord * Math.min(tr.stagger, 40)), iterations: 1, direction: 'normal', fill: 'both', easing: 'ease-out' } : null;
        /* the state reduced motion shows instead of moving */
        var still = !frames ? null : isState(cfg.trigger) || cfg.trigger === 'loop' || cfg.trigger === 'scroll-link' ? restFrame(frames) : endFrame(frames, tr.dir);
        var end = timing.delay + tr.dur * (tr.iter === INF ? 2 : tr.iter);
        if (end > total) total = end;
        if (rtiming && rtiming.delay + rtiming.duration > rtotal) rtotal = rtiming.delay + rtiming.duration;
        items.push({ i: i, frames: frames, timing: timing, rframes: rframes, rtiming: rtiming, still: still });
      }
      return { id: tr.id, label: tr.label, target: tr.target, gen: tr.gen, special: g.special || null, params: tr.params, origin: tr.origin, items: items };
    });
    return { v: 1, name: cfg.name, cls: cls, scene: cfg.scene, trigger: cfg.trigger, total: Math.max(total, 1), rtotal: rtotal, persp: cfg.persp, tracks: tracks };
  }

  /* ---------------- the runtime (shipped verbatim in the JavaScript export) ----------------
     ES5, no dependencies. root: the element holding [data-m] targets. Returns a controller. */
  function CodelyMotionRuntime(root, spec, opts) {
    opts = opts || {};
    var win = root.ownerDocument.defaultView || window;
    var reduce = opts.reduce != null ? !!opts.reduce : !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var canAnimate = typeof root.animate === 'function';
    var anims = [], offs = [], styled = [], rate = 1;
    function q(t) { return Array.prototype.slice.call(root.querySelectorAll('[data-m="' + t + '"]')); }
    function on(el, ev, fn, o) { el.addEventListener(ev, fn, o); offs.push(function () { el.removeEventListener(ev, fn, o); }); }
    function setStyle(el, css) { if (!css) return; Object.keys(css).forEach(function (k) { el.style[k] = css[k]; }); styled.push(el); }
    function frameList(frames, easing) { return frames.map(function (f, i) { var o = {}; Object.keys(f).forEach(function (k) { o[k] = f[k]; }); if (i < frames.length - 1) o.easing = easing; return o; }); }
    var specials = [];
    spec.tracks.forEach(function (tr) {
      var els = q(tr.target);
      tr.items.forEach(function (it) {
        var el = els[it.i]; if (!el) return;
        el.style.transformOrigin = tr.origin;
        if (tr.special) { specials.push({ tr: tr, el: el }); return; }
        var frames = reduce ? it.rframes : it.frames, timing = reduce ? it.rtiming : it.timing;
        if (!frames || !canAnimate) { setStyle(el, reduce || !canAnimate ? it.still : null); return; }
        var t = {}; Object.keys(timing).forEach(function (k) { t[k] = timing[k]; });
        t.iterations = timing.iterations === 'Infinity' ? Infinity : timing.iterations; t.easing = 'linear';
        var a = el.animate(frameList(frames, timing.easing), t);
        a.pause(); a.currentTime = 0;
        anims.push({ a: a, el: el });
      });
    });
    function each(fn) { anims.forEach(function (x) { fn(x.a, x.el); }); }
    function play() { each(function (a) { a.playbackRate = rate; a.play(); }); }
    function forward(el) { each(function (a, e) { if (!el || e === el) { a.playbackRate = rate; a.play(); } }); }
    function backward(el) { each(function (a, e) { if (!el || e === el) { a.playbackRate = -rate; a.play(); } }); }
    var trig = spec.trigger, manual = !!opts.manual;
    /* triggers */
    if (trig === 'load' || trig === 'loop') { if (!manual) play(); }
    else if (trig === 'page') {
      if (!manual) play();
      if (!opts.noLinks) on(root.ownerDocument, 'click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
        var url = new win.URL(a.href, win.location.href);
        if (url.origin !== win.location.origin || (url.pathname === win.location.pathname && url.hash)) return;
        if (!anims.length) return;
        e.preventDefault(); backward(); var done = false;
        function go() { if (!done) { done = true; win.location.href = url.href; } }
        anims[0].a.finished.then(go, go); win.setTimeout(go, 1200);
      });
    } else if (trig === 'scroll') {
      if (!manual) {
        if ('IntersectionObserver' in win) {
          var io = new win.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { play(); io.disconnect(); } }); }, { threshold: 0.2 });
          io.observe(root); offs.push(function () { io.disconnect(); });
        } else play();
      }
    } else if (trig === 'hover' || trig === 'focus' || trig === 'press' || trig === 'click') {
      var seen = [];
      anims.forEach(function (x) {
        var el = x.el; if (seen.indexOf(el) !== -1) return; seen.push(el);
        if (trig === 'hover') { on(el, 'pointerenter', function () { forward(el); }); on(el, 'pointerleave', function () { backward(el); }); }
        if (trig === 'hover' || trig === 'focus') { on(el, 'focusin', function () { forward(el); }); on(el, 'focusout', function () { backward(el); }); }
        if (trig === 'press') {
          on(el, 'pointerdown', function () { forward(el); }); on(el, 'pointerup', function () { backward(el); }); on(el, 'pointerleave', function () { backward(el); });
          on(el, 'keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') forward(el); }); on(el, 'keyup', function () { backward(el); }); on(el, 'blur', function () { backward(el); });
        }
        if (trig === 'click') { var st = false; on(el, 'click', function () { st = !st; el.setAttribute('aria-pressed', String(st)); if (st) forward(el); else backward(el); }); }
      });
    } else if (trig === 'scroll-link') {
      var scroller = opts.scroller || win, ticking = false;
      var span = 0; anims.forEach(function (x) { var tm = x.a.effect.getTiming(); span = Math.max(span, (tm.delay || 0) + tm.duration); });
      var seek = function () {
        ticking = false;
        var r = root.getBoundingClientRect(), vh = scroller === win ? win.innerHeight : scroller.getBoundingClientRect().height, top = scroller === win ? 0 : scroller.getBoundingClientRect().top;
        var p = Math.min(1, Math.max(0, (vh - (r.top - top)) / (vh + r.height)));
        anims.forEach(function (x) { x.a.currentTime = p * span; });
      };
      if (!manual) { on(scroller, 'scroll', function () { if (!ticking) { ticking = true; win.requestAnimationFrame(seek); } }, { passive: true }); on(win, 'resize', seek); seek(); }
    }
    /* pointer and layout specials */
    specials.forEach(function (s) {
      var el = s.el, p = s.tr.params, kind = s.tr.special, dur = s.tr.items[0].timing.duration, ease = s.tr.items[0].timing.easing;
      if (kind === 'spotlight') {
        on(el, 'pointermove', function (e) { var r = el.getBoundingClientRect(); el.style.setProperty('--cm-mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--cm-my', (e.clientY - r.top) + 'px'); el.classList.add('cm-lit'); });
        on(el, 'pointerleave', function () { el.classList.remove('cm-lit'); });
        return;
      }
      if (kind === 'flip') {
        var btn = root.querySelector('[data-m-trigger]'); if (!btn) return;
        var parent = el.parentNode; if (parent.getAttribute('data-m-flip')) return; parent.setAttribute('data-m-flip', '1');
        on(btn, 'click', function () {
          var kids = Array.prototype.slice.call(parent.querySelectorAll('[data-m="' + s.tr.target + '"]'));
          var first = kids.map(function (k) { return k.getBoundingClientRect(); });
          kids.slice().reverse().forEach(function (k) { parent.appendChild(k); });
          if (reduce || !canAnimate) return;
          kids.forEach(function (k, i) {
            var last = k.getBoundingClientRect(), dx = first[i].left - last.left, dy = first[i].top - last.top;
            if (!dx && !dy) return;
            k.animate([{ transform: 'translate(' + dx + 'px, ' + dy + 'px)', easing: ease }, { transform: 'none' }], { duration: dur, delay: i * (s.tr.items[i] ? s.tr.items[i].timing.delay - s.tr.items[0].timing.delay : 0), fill: 'backwards' });
          });
        });
        return;
      }
      if (reduce) return;
      el.style.transition = 'transform ' + dur + 'ms ' + ease;
      on(el, 'pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        var r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = kind === 'tilt' ? 'perspective(' + spec.persp + 'px) rotateX(' + (-y * p.rot).toFixed(2) + 'deg) rotateY(' + (x * p.rot).toFixed(2) + 'deg)' : 'translate(' + (x * p.dist * 2).toFixed(1) + 'px, ' + (y * p.dist * 2).toFixed(1) + 'px)';
      });
      on(el, 'pointerleave', function () { el.style.transform = ''; });
    });
    return {
      reduced: reduce, animations: anims.map(function (x) { return x.a; }), total: reduce ? spec.rtotal : spec.total,
      play: play, forward: forward, backward: backward,
      pause: function () { each(function (a) { a.pause(); }); },
      seek: function (ms) { each(function (a) { a.pause(); a.currentTime = Math.max(0, ms); }); },
      time: function () { return anims.length ? anims[0].a.currentTime || 0 : 0; },
      setRate: function (r) { rate = r; each(function (a) { a.playbackRate = a.playbackRate < 0 ? -r : r; }); },
      reset: function () { each(function (a) { a.pause(); a.playbackRate = rate; a.currentTime = 0; }); },
      replay: function () { each(function (a) { a.pause(); a.playbackRate = rate; a.currentTime = 0; }); play(); },
      destroy: function () { offs.forEach(function (fn) { fn(); }); each(function (a) { a.cancel(); }); styled.concat(specials.map(function (s) { return s.el; })).forEach(function (el) { el.removeAttribute('style'); }); anims = []; }
    };
  }

  /* ---------------- demo markup + base styles (identical in preview and exports) ---------------- */
  function sceneHTML(scene, cls, opts) {
    opts = opts || {};
    var inner;
    switch (scene) {
      case 'hero': inner = '<section class="cm-hero"><div class="cm-hero-copy"><span class="cm-eyebrow" data-m="eyebrow">New release</span><h2 class="cm-title" data-m="title">Build the unbelievable</h2><p class="cm-text" data-m="text">Motion that guides attention, then gets out of the way.</p><div class="cm-actions"><a class="cm-btn" href="#start" data-m="actions">Get started</a><a class="cm-btn cm-ghost" href="#tour" data-m="actions">Take the tour</a></div></div><div class="cm-media" data-m="media" aria-hidden="true"><i></i><i></i><i></i></div></section>'; break;
      case 'grid': inner = '<div class="cm-gridwrap">' + (opts.flip ? '<button type="button" class="cm-btn cm-small" data-m-trigger>Reorder cards</button>' : '') + '<div class="cm-grid">' + ['Plan', 'Design', 'Build', 'Test', 'Launch', 'Grow'].map(function (t, i) { return '<article class="cm-card" tabindex="0" data-m="cards"><b>' + (i + 1) + '. ' + t + '</b><p>Short supporting copy for this step.</p></article>'; }).join('') + '</div></div>'; break;
      case 'card': inner = '<div class="cm-center"><article class="cm-card cm-feature" tabindex="0" data-m="card"><span class="cm-eyebrow">Feature</span><b>Motion with purpose</b><p>Every animation explains a change, then rests.</p></article></div>'; break;
      case 'button': inner = '<div class="cm-center"><button type="button" class="cm-btn cm-big" data-m="button">Get started <span aria-hidden="true">→</span></button></div>'; break;
      case 'type': inner = '<div class="cm-center"><h2 class="cm-title cm-words">' + ['Design', 'that', 'moves', 'with', 'intent'].map(function (w) { return '<span data-m="words">' + w + '</span>'; }).join(' ') + '</h2></div>'; break;
      case 'nav': inner = '<nav class="cm-nav" aria-label="Demo"><b>codely</b><span class="cm-grow"></span>' + ['Product', 'Studio', 'Learn', 'About'].map(function (w) { return '<a href="#' + w.toLowerCase() + '" data-m="links">' + w + '</a>'; }).join('') + '</nav>'; break;
      case 'loader': inner = '<div class="cm-center cm-loaders" role="status" aria-label="Loading"><div class="cm-dots"><span data-m="dots"></span><span data-m="dots"></span><span data-m="dots"></span></div><i class="cm-spinner" data-m="spinner"></i><div class="cm-skel"><span data-m="bars"></span><span data-m="bars"></span><span data-m="bars"></span></div></div>'; break;
      case 'page': inner = '<main class="cm-page" data-m="page"><header class="cm-nav"><b>codely</b><span class="cm-grow"></span><a href="#about">About</a><a href="#work">Work</a></header><h2 class="cm-title">About the studio</h2><p class="cm-text">Page transitions should be short, calm and skippable.</p></main>'; break;
      case 'float': inner = '<div class="cm-floatwrap"><span class="cm-orb" data-m="orbs"></span><span class="cm-orb" data-m="orbs"></span><span class="cm-orb" data-m="orbs"></span><h2 class="cm-title">Depth without distraction</h2></div>'; break;
      default: inner = '';
    }
    return '<div class="cm-scene ' + cls + '" data-scene="' + scene + '">' + inner + '</div>';
  }
  var SCENE_CSS = [
    '.cm-scene{--cm-lime:#B9F36B;--cm-violet:#A78BFA;--cm-ink:#151719;--cm-paper:#F5F5F0;--cm-surface:#22272B;--cm-sky:#7DD3FC;box-sizing:border-box;position:relative;min-height:100%;padding:clamp(16px,4vw,40px);color:var(--cm-paper);font:16px/1.5 Inter,system-ui,sans-serif;overflow:hidden;background:var(--cm-ink)}',
    '.cm-scene *{box-sizing:border-box}.cm-scene b,.cm-scene h2{font-family:"Space Grotesk",Inter,system-ui,sans-serif}',
    '.cm-center{min-height:240px;display:grid;place-items:center;height:100%}.cm-grow{flex:1}',
    '.cm-eyebrow{display:inline-block;font:600 12px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--cm-lime)}',
    '.cm-title{font-size:clamp(28px,5vw,52px);line-height:1.02;letter-spacing:-.03em;margin:.35em 0}.cm-text{color:rgba(245,245,240,.72);max-width:42ch;margin:0 0 1.2em}',
    '.cm-btn{display:inline-flex;align-items:center;gap:.5em;padding:.75em 1.2em;border-radius:999px;border:0;background:var(--cm-lime);color:var(--cm-ink);font:700 15px/1 Inter,system-ui,sans-serif;text-decoration:none;cursor:pointer}.cm-btn:focus-visible,.cm-card:focus-visible,.cm-nav a:focus-visible{outline:3px solid var(--cm-sky);outline-offset:3px}',
    '.cm-ghost{background:transparent;color:var(--cm-paper);box-shadow:inset 0 0 0 1px rgba(245,245,240,.3)}.cm-big{font-size:18px;padding:.9em 1.5em}.cm-small{font-size:13px;padding:.55em .9em;margin-bottom:12px}',
    '.cm-hero{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(16px,4vw,40px);align-items:center;min-height:300px}.cm-actions{display:flex;gap:10px;flex-wrap:wrap}',
    '.cm-media{position:relative;aspect-ratio:4/3;border-radius:20px;background:linear-gradient(135deg,var(--cm-surface),#2d3338);overflow:hidden}.cm-media i{position:absolute;border-radius:50%;filter:blur(2px)}.cm-media i:nth-child(1){width:46%;height:60%;left:10%;top:15%;background:var(--cm-lime);opacity:.85}.cm-media i:nth-child(2){width:38%;height:50%;right:8%;top:30%;background:var(--cm-violet);opacity:.8}.cm-media i:nth-child(3){width:24%;height:32%;left:40%;bottom:6%;background:var(--cm-sky);opacity:.75}',
    '.cm-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.cm-card{display:block;background:var(--cm-surface);border:1px solid rgba(245,245,240,.1);border-radius:16px;padding:16px;color:var(--cm-paper);background-image:radial-gradient(220px circle at var(--cm-mx,50%) var(--cm-my,50%),rgba(185,243,107,0),transparent 70%)}.cm-card.cm-lit{background-image:radial-gradient(220px circle at var(--cm-mx,50%) var(--cm-my,50%),rgba(185,243,107,.16),transparent 70%)}.cm-card p{margin:.4em 0 0;color:rgba(245,245,240,.68);font-size:14px}.cm-feature{max-width:320px;padding:24px}.cm-feature b{display:block;font-size:20px;margin:.4em 0 0}',
    '.cm-words span{display:inline-block}.cm-nav{display:flex;align-items:center;gap:18px;padding:12px 16px;border-radius:14px;background:var(--cm-surface)}.cm-nav a{color:rgba(245,245,240,.8);text-decoration:none;font-size:15px;display:inline-block}',
    '.cm-loaders{gap:28px;grid-auto-flow:column}.cm-dots{display:flex;gap:8px}.cm-dots span{width:12px;height:12px;border-radius:50%;background:var(--cm-lime);display:block}.cm-spinner{display:block;width:34px;height:34px;border-radius:50%;border:3px solid rgba(245,245,240,.15);border-top-color:var(--cm-violet)}.cm-skel{display:grid;gap:8px;width:160px}.cm-skel span{display:block;height:10px;border-radius:6px;background:rgba(245,245,240,.18)}.cm-skel span:nth-child(2){width:80%}.cm-skel span:nth-child(3){width:60%}',
    '.cm-page{display:block;min-height:260px;border-radius:18px;padding:18px;background:linear-gradient(160deg,var(--cm-surface),#1b1f22)}',
    '.cm-floatwrap{position:relative;min-height:300px;display:grid;place-items:center}.cm-orb{position:absolute;display:block;border-radius:50%;filter:blur(1px);opacity:.85}.cm-orb:nth-of-type(1){width:120px;height:120px;left:12%;top:14%;background:var(--cm-violet)}.cm-orb:nth-of-type(2){width:80px;height:80px;right:16%;top:22%;background:var(--cm-lime)}.cm-orb:nth-of-type(3){width:150px;height:150px;left:42%;bottom:4%;background:var(--cm-sky);opacity:.55}.cm-floatwrap .cm-title{position:relative;text-align:center}',
    '@media (max-width:640px){.cm-hero{grid-template-columns:1fr}.cm-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.cm-nav{gap:10px;flex-wrap:wrap}}'
  ].join('\n');

  /* ---------------- exports ---------------- */
  var CSS_PROP = { transform: 'transform', opacity: 'opacity', filter: 'filter', clipPath: 'clip-path', boxShadow: 'box-shadow' };
  function decl(css) { return Object.keys(css).filter(function (k) { return k !== 'offset' && k !== 'easing'; }).map(function (k) { return CSS_PROP[k] + ': ' + css[k] + ';'; }).join(' '); }
  function pct(o) { return num(o * 100) + '%'; }
  function sel(spec, tr, i, n) { return '.' + spec.cls + ' [data-m="' + tr.target + '"]' + (n > 1 ? ':nth-of-type(' + (i + 1) + ')' : ''); }
  function sameFrames(a, b) { return JSON.stringify(a) === JSON.stringify(b); }
  function keyframesBlocks(spec, reduced) {
    var out = [], rules = [];
    spec.tracks.forEach(function (tr, ti) {
      var n = tr.items.length, made = [];
      tr.items.forEach(function (it) {
        var frames = reduced ? it.rframes : it.frames, tm = reduced ? it.rtiming : it.timing;
        if (!frames) return;
        var idx = -1; made.forEach(function (m, j) { if (sameFrames(m, frames)) idx = j; });
        if (idx === -1) { made.push(frames); idx = made.length - 1; out.push('@keyframes ' + spec.cls + '-' + (ti + 1) + (idx ? '-' + idx : '') + (reduced ? '-rm' : '') + ' {\n' + frames.map(function (fr) { return '  ' + pct(fr.offset) + ' { ' + decl(fr) + ' }'; }).join('\n') + '\n}'); }
        rules.push({ sel: sel(spec, tr, it.i, n), name: spec.cls + '-' + (ti + 1) + (idx ? '-' + idx : '') + (reduced ? '-rm' : ''), tm: tm, origin: tr.origin, tr: tr });
      });
    });
    return { keyframes: out, rules: rules };
  }
  function animDecl(r) { var t = r.tm; return 'animation: ' + r.name + ' ' + t.duration + 'ms ' + t.easing + ' ' + t.delay + 'ms ' + (t.iterations === 'Infinity' ? 'infinite' : t.iterations) + ' ' + t.direction + ' ' + t.fill + ';'; }
  function mergeRules(rules, fn) {
    /* several tracks can animate the same element: CSS needs them in one comma list */
    var by = {}, order = [];
    rules.forEach(function (r) { if (!by[r.sel]) { by[r.sel] = []; order.push(r.sel); } by[r.sel].push(r); });
    return order.map(function (s) { return fn(s, by[s]); });
  }
  function animList(list) {
    if (list.length === 1) return animDecl(list[0]) + ' transform-origin: ' + list[0].origin + ';';
    return 'animation-name: ' + list.map(function (r) { return r.name; }).join(', ') + '; animation-duration: ' + list.map(function (r) { return r.tm.duration + 'ms'; }).join(', ') + '; animation-timing-function: ' + list.map(function (r) { return r.tm.easing; }).join(', ') + '; animation-delay: ' + list.map(function (r) { return r.tm.delay + 'ms'; }).join(', ') + '; animation-iteration-count: ' + list.map(function (r) { return r.tm.iterations === 'Infinity' ? 'infinite' : r.tm.iterations; }).join(', ') + '; animation-direction: ' + list.map(function (r) { return r.tm.direction; }).join(', ') + '; animation-fill-mode: ' + list.map(function (r) { return r.tm.fill; }).join(', ') + '; animation-composition: ' + list.map(function () { return 'add'; }).join(', ') + '; transform-origin: ' + list[0].origin + ';';
  }
  function stillRules(spec) {
    var out = [];
    spec.tracks.forEach(function (tr) { tr.items.forEach(function (it) { if (it.still && !it.rframes) out.push(sel(spec, tr, it.i, tr.items.length) + ' { ' + decl(it.still) + ' }'); }); });
    return out;
  }
  var CSS_ONLY = { load: true, loop: true, scroll: true };
  /* CSS animations. Returns { css, js, supported, note } */
  function exportCSS(cfg) {
    var spec = compile(cfg), trig = spec.trigger, kb = keyframesBlocks(spec, false), rk = keyframesBlocks(spec, true);
    var head = '/* Codely Motion: ' + spec.name + ' (CSS animations)\n   Trigger: ' + TRIGGER_LBL[trig] + '. Generated by Codely Motion Studio. No dependencies. */';
    if (!CSS_ONLY[trig]) {
      return { supported: false, css: '', js: '', note: trig === 'pointer' || trig === 'scroll-link' || trig === 'page' || spec.tracks.some(function (t) { return t.special; }) ? 'This motion reacts to the pointer, scroll position or navigation, so it needs JavaScript. Use the Web Animations API export.' : 'Interactive states are exported as CSS transitions (see the transitions file), which reverse smoothly when the pointer leaves.' };
    }
    var multi = false;
    var rules = mergeRules(kb.rules, function (s, list) { if (list.length > 1) multi = true; return s + ' { ' + animList(list) + ' }'; });
    var css = [head].concat(kb.keyframes, rules);
    if (trig === 'scroll') css.push('/* Wait until the section is visible (motion.js adds .is-in). Without JavaScript the animation simply plays on load. */\nhtml.cm-js .' + spec.cls + ':not(.is-in) [data-m] { animation-play-state: paused; }');
    var rrules = mergeRules(rk.rules, function (s, list) { return '  ' + s + ' { ' + animList(list) + ' }'; });
    var still = stillRules(spec);
    css.push('/* Reduced motion: ' + (rk.rules.length ? 'a short fade replaces movement' : 'no animation, the final state is shown') + '. */\n@media (prefers-reduced-motion: reduce) {\n  .' + spec.cls + ' [data-m] { animation: none; }\n' + (rk.keyframes.length ? rk.keyframes.map(function (k) { return '  ' + k.replace(/\n/g, '\n  '); }).join('\n') + '\n' : '') + rrules.join('\n') + (rrules.length ? '\n' : '') + still.map(function (s) { return '  ' + s; }).join('\n') + (still.length ? '\n' : '') + '}');
    var js = trig === 'scroll' ? '/* Codely Motion: start ' + spec.name + ' when it scrolls into view. */\n(function () {\n  document.documentElement.classList.add(\'cm-js\');\n  var els = document.querySelectorAll(\'.' + spec.cls + '\');\n  if (!(\'IntersectionObserver\' in window)) { els.forEach(function (el) { el.classList.add(\'is-in\'); }); return; }\n  var io = new IntersectionObserver(function (entries) {\n    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add(\'is-in\'); io.unobserve(e.target); } });\n  }, { threshold: 0.2 });\n  els.forEach(function (el) { io.observe(el); });\n})();\n' : '';
    return { supported: true, css: css.join('\n\n') + '\n', js: js, note: (multi ? 'Several tracks animate the same element; they are combined with animation-composition: add (Chrome 112+, Safari 16+, Firefox 115+). ' : '') + (trig === 'scroll' ? 'Needs the small motion.js observer to wait for scroll; without it the motion plays on load.' : 'Pure CSS. Paste it after your styles.') };
  }
  /* CSS transitions: only two-keyframe, single-run tracks can become transitions. */
  function exportTransitions(cfg) {
    var c = normalize(cfg), spec = compile(c), trig = spec.trigger, out = [], skipped = [];
    var state = { hover: ':hover, SEL:focus-visible', focus: ':focus-visible', press: ':active', click: '.is-on', load: null, scroll: null, page: null };
    if (!(trig in state)) return { supported: false, css: '', js: '', note: TRIGGER_LBL[trig] + ' cannot be expressed as a CSS transition. Use CSS animations or the Web Animations API export.' };
    var props = {}, base = [], active = [], reduced = [];
    c.tracks.forEach(function (t, ti) {
      var tr = spec.tracks[ti];
      if (tr.special) { skipped.push(t.label + ' (interactive)'); return; }
      if (t.kf.length !== 2 || t.iter !== 1 || t.dir !== 'normal') { skipped.push(t.label + ' (has ' + t.kf.length + ' keyframes or repeats)'); return; }
      tr.items.forEach(function (it) {
        if (!it.frames) return;
        var s = sel(spec, tr, it.i, tr.items.length), a = it.frames[0], b = it.frames[1];
        var names = Object.keys(a).filter(function (k) { return k !== 'offset'; });
        names.forEach(function (k) { props[k] = 1; });
        var on = state[trig] ? s + state[trig].replace('SEL', s) : '.' + spec.cls + '.is-in ' + s.replace('.' + spec.cls + ' ', '');
        if (trig === 'click') on = s + '.is-on';
        base.push(s + ' { ' + decl(a) + ' transition: ' + names.map(function (k) { return CSS_PROP[k] + ' ' + it.timing.duration + 'ms ' + it.timing.easing + ' ' + it.timing.delay + 'ms'; }).join(', ') + '; transform-origin: ' + tr.origin + '; }');
        active.push(on + ' { ' + decl(b) + ' }');
        reduced.push('  ' + s + ', ' + on + ' { ' + (it.rframes ? decl(it.rframes[0]) + ' transition: opacity 200ms ease-out, box-shadow 200ms ease-out; }' : 'transition: none; }'));
        if (it.rframes) reduced.push('  ' + on + ' { ' + decl(it.rframes[1]) + ' }');
        if (!it.rframes) reduced.push('  ' + s + ' { ' + decl(state[trig] ? a : b).replace(/transform: [^;]+;\s?/, 'transform: none; ').replace(/filter: [^;]+;\s?/, 'filter: none; ').replace(/clip-path: [^;]+;\s?/, 'clip-path: none; ') + ' }');
      });
    });
    if (!base.length) return { supported: false, css: '', js: '', note: 'None of the tracks are simple from/to transitions. ' + skipped.join(', ') };
    var css = '/* Codely Motion: ' + spec.name + ' (CSS transitions)\n   Trigger: ' + TRIGGER_LBL[trig] + '. Generated by Codely Motion Studio. No dependencies. */\n\n' + base.join('\n') + '\n' + active.join('\n') + '\n\n@media (prefers-reduced-motion: reduce) {\n' + reduced.join('\n') + '\n}\n';
    var js = '';
    if (trig === 'load' || trig === 'scroll' || trig === 'page') js = '/* Codely Motion: add .is-in ' + (trig === 'scroll' ? 'when ' + spec.name + ' scrolls into view' : 'after the first frame so the transition runs') + '. */\n(function () {\n  var els = document.querySelectorAll(\'.' + spec.cls + '\');\n' + (trig === 'scroll' ? '  if (!(\'IntersectionObserver\' in window)) { els.forEach(function (el) { el.classList.add(\'is-in\'); }); return; }\n  var io = new IntersectionObserver(function (entries) { entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add(\'is-in\'); io.unobserve(e.target); } }); }, { threshold: 0.2 });\n  els.forEach(function (el) { io.observe(el); });\n' : '  requestAnimationFrame(function () { requestAnimationFrame(function () { els.forEach(function (el) { el.classList.add(\'is-in\'); }); }); });\n') + '})();\n';
    if (trig === 'click') js = '/* Codely Motion: toggle .is-on on click (also reachable by keyboard on buttons and focusable cards). */\ndocument.querySelectorAll(\'.' + spec.cls + ' [data-m]\').forEach(function (el) {\n  el.addEventListener(\'click\', function () { var on = el.classList.toggle(\'is-on\'); el.setAttribute(\'aria-pressed\', String(on)); });\n});\n';
    return { supported: true, css: css, js: js, note: (skipped.length ? 'Skipped: ' + skipped.join(', ') + '. ' : '') + (js ? 'Needs the few lines of JavaScript shown.' : 'Pure CSS.') };
  }
  /* Web Animations API: the runtime + the compiled spec. */
  function exportJS(cfg) {
    var spec = compile(cfg);
    return '/* Codely Motion: ' + spec.name + ' (JavaScript, Web Animations API)\n   Trigger: ' + TRIGGER_LBL[spec.trigger] + '. No dependencies. Works in every current browser (Element.animate).\n   Respects prefers-reduced-motion. Markup: elements with data-m="..." inside .' + spec.cls + ' (see demo HTML). */\n(function () {\n' +
      String(CodelyMotionRuntime).replace(/^/gm, '  ') + '\n\n  var spec = ' + JSON.stringify(spec) + ';\n  var start = function () { document.querySelectorAll(\'.' + spec.cls + '\').forEach(function (root) { CodelyMotionRuntime(root, spec); }); };\n  if (document.readyState === \'loading\') document.addEventListener(\'DOMContentLoaded\', start); else start();\n})();\n';
  }
  function page(cfg, mode) {
    var spec = compile(cfg), body = sceneHTML(spec.scene, spec.cls, { flip: spec.tracks.some(function (t) { return t.special === 'flip'; }) }), extra = '', script = '';
    if (mode === 'css') { var e = exportCSS(cfg), t = e.supported ? e : exportTransitions(cfg); extra = t.css; script = t.js; }
    else script = exportJS(cfg);
    var tall = spec.trigger === 'scroll' || spec.trigger === 'scroll-link';
    return '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + spec.name.replace(/[<>&]/g, '') + ' · Codely Motion</title>\n<style>\nhtml,body{margin:0;background:#151719}\n' + (tall ? '.cm-spacer{height:110vh;display:grid;place-items:center;color:#A7A39B;font:14px Inter,system-ui,sans-serif}\n' : '') + SCENE_CSS + '\n' + extra + '</style>\n</head>\n<body>\n' + (tall ? '<div class="cm-spacer">Scroll down</div>\n' : '') + body + '\n' + (tall ? '<div class="cm-spacer"></div>\n' : '') + (script ? '<script>\n' + script + '</script>\n' : '') + '</body>\n</html>\n';
  }
  function exports(cfg) {
    var c = normalize(cfg), spec = compile(c), css = exportCSS(c), tr = exportTransitions(c), js = exportJS(c);
    return { cls: spec.cls, spec: spec, css: css, transitions: tr, js: js, html: sceneHTML(spec.scene, spec.cls, { flip: spec.tracks.some(function (t) { return t.special === 'flip'; }) }), sceneCSS: SCENE_CSS, pageCSS: page(c, 'css'), pageJS: page(c, 'js'), config: JSON.stringify({ codelyStudio: 1, kind: 'motion', exportedAt: new Date().toISOString(), config: c }, null, 2) };
  }

  /* ---------------- accessibility + comfort audit ---------------- */
  function audit(cfg) {
    var c = normalize(cfg), out = [], loops = 0;
    c.tracks.forEach(function (t) {
      var big = t.kf.some(function (k) { return Math.abs(k.x || 0) > 200 || Math.abs(k.y || 0) > 200 || Math.abs(k.rotate || 0) > 180 && c.trigger !== 'loop' || (k.scale != null && (k.scale > 2 || k.scale < 0.3) && t.gen !== 'zoom'); });
      if (big) out.push({ level: 'warn', text: t.label + ': large movement can cause discomfort. The reduced-motion alternative removes it, but consider a smaller distance.' });
      if (t.iter === INF) loops += 1;
      if (/hover|focus|press/.test(c.trigger) && t.dur > 600) out.push({ level: 'warn', text: t.label + ': interaction feedback longer than 600 ms feels sluggish.' });
      if (/load|scroll|page/.test(c.trigger) && t.start + t.dur + t.stagger * 5 > 2500) out.push({ level: 'warn', text: t.label + ': the sequence takes more than 2.5 s, so people may start reading before it finishes.' });
    });
    if (loops > 2) out.push({ level: 'warn', text: loops + ' continuous loops at once is a lot of movement. Keep endless motion to one or two decorative elements.' });
    if (c.trigger === 'loop' && c.tracks.some(function (t) { return t.dur < 800 && t.gen !== 'turn' && t.gen !== 'float'; })) out.push({ level: 'info', text: 'Fast loops draw attention. Use them only for loading states.' });
    if (c.trigger === 'hover') out.push({ level: 'ok', text: 'Hover motion also runs on keyboard focus, and the card or button stays focusable.' });
    if (c.trigger === 'pointer') out.push({ level: 'ok', text: 'Pointer effects switch off for touch and for reduced motion; the content works without them.' });
    out.push({ level: 'ok', text: 'Reduced motion: ' + (c.reduced === 'fade' && !/loop|scroll-link|pointer/.test(c.trigger) ? 'movement is replaced by a short fade.' : 'no animation; the resting or final state is shown.') });
    out.push({ level: 'ok', text: 'No flashing: opacity cycles are limited to at most 2.5 per second.' });
    return out;
  }

  /* ---------------- Motion Director: project-level motion profiles ---------------- */
  var PROFILES = [
    { id: 'minimal', n: 'Minimal and refined', desc: 'Short fades and small moves. Motion is almost invisible and never in the way.', dur: 420, ease: 'out-quart', dist: 10, stagger: 50, reveal: 'fade-up', hero: 'cascade', hover: 'lift', page: 'fade', parallax: 0, loops: false, intensity: 0.6 },
    { id: 'professional', n: 'Professional and corporate', desc: 'Predictable, even timing with clear hierarchy. Confident without drama.', dur: 520, ease: 'snappy', dist: 18, stagger: 70, reveal: 'fade-up', hero: 'cascade', hover: 'lift', page: 'fade', parallax: 0, loops: false, intensity: 0.8 },
    { id: 'editorial', n: 'Luxury editorial', desc: 'Slow, elegant mask reveals and generous spacing in time. Typography leads.', dur: 900, ease: 'in-out-cubic', dist: 24, stagger: 120, reveal: 'clip', hero: 'focus', hover: 'underline', page: 'curtain', parallax: 0.2, loops: false, intensity: 0.9 },
    { id: 'energetic', n: 'Energetic creative', desc: 'Quick, springy entrances with playful overshoot and lively hover.', dur: 480, ease: 'out-back', dist: 28, stagger: 60, reveal: 'pop', hero: 'cascade', hover: 'scale', page: 'slide', parallax: 0.3, loops: true, intensity: 1.2 },
    { id: 'cinematic', n: 'Cinematic', desc: 'Long, smooth reveals with depth and blur, like a title sequence.', dur: 1100, ease: 'out-expo', dist: 36, stagger: 140, reveal: 'blur', hero: 'focus', hover: 'glow', page: 'zoom', parallax: 0.6, loops: false, intensity: 1.1 },
    { id: 'futuristic', n: 'Futuristic', desc: 'Precise, fast-out motion with glow and 3D tilt hints.', dur: 600, ease: 'out-expo', dist: 22, stagger: 50, reveal: 'scale', hero: 'split', hover: 'glow', page: 'zoom', parallax: 0.4, loops: true, intensity: 1 },
    { id: 'experimental', n: 'Experimental', desc: 'Bold travel, rotation and asymmetric timing. Use with care and test with real content.', dur: 750, ease: 'out-circ', dist: 48, stagger: 90, reveal: 'flip', hero: 'split', hover: 'tilt', page: 'curtain', parallax: 0.8, loops: true, intensity: 1.4 }
  ];
  var PROFILE_BY = {}; PROFILES.forEach(function (p) { PROFILE_BY[p.id] = p; });
  var REVEALS = { 'fade-up': 'Fade up', fade: 'Fade', scale: 'Scale in', blur: 'Blur focus', clip: 'Mask reveal', pop: 'Pop', flip: '3D unfold', none: 'No reveal' };
  var HEROES = { cascade: 'Cascade (label, headline, copy, actions)', focus: 'Focus (headline first, slow)', split: 'Split (copy and media together)', none: 'No hero sequence' };
  var HOVERS = { lift: 'Lift', scale: 'Scale', glow: 'Glow', underline: 'Underline grow', tilt: 'Tilt', none: 'No hover motion' };
  var PAGES = { fade: 'Crossfade', slide: 'Slide', curtain: 'Curtain', zoom: 'Depth zoom', none: 'None' };
  var DIRECTOR_DEFAULT = { v: 1, kind: 'director', name: 'Professional motion system', profile: 'professional' };
  function normalizeDirector(cfg) {
    cfg = cfg && typeof cfg === 'object' ? cfg : {};
    var p = PROFILE_BY[cfg.profile] || PROFILE_BY.professional;
    function g(k, lo, hi) { return cfg[k] == null || !isFinite(+cfg[k]) ? p[k] : Math.round(clamp(cfg[k], lo, hi) * 100) / 100; }
    return {
      v: 1, kind: 'director', name: String(cfg.name || p.n + ' motion').replace(/[<>]/g, '').slice(0, LIMITS.name), profile: p.id,
      dur: Math.round(g('dur', 150, 1600)), ease: EASINGS[cfg.ease] ? cfg.ease : p.ease, dist: Math.round(g('dist', 0, 80)), stagger: Math.round(g('stagger', 0, 300)),
      reveal: REVEALS[cfg.reveal] ? cfg.reveal : p.reveal, hero: HEROES[cfg.hero] ? cfg.hero : p.hero, hover: HOVERS[cfg.hover] ? cfg.hover : p.hover, page: PAGES[cfg.page] ? cfg.page : p.page,
      parallax: g('parallax', 0, 1), loops: cfg.loops == null ? p.loops : !!cfg.loops, intensity: g('intensity', 0.3, 1.6),
      repeat: !!cfg.repeat, reduced: pick(cfg.reduced, ['fade', 'static'], 'fade'),
      hierarchy: { primary: 1, secondary: Math.round(clamp(cfg.hierarchy && cfg.hierarchy.secondary != null ? cfg.hierarchy.secondary : 0.8, 0.3, 1) * 100) / 100, tertiary: Math.round(clamp(cfg.hierarchy && cfg.hierarchy.tertiary != null ? cfg.hierarchy.tertiary : 0.6, 0.2, 1) * 100) / 100 }
    };
  }
  function profileConfig(id) { return normalizeDirector({ profile: id }); }
  function revealFrom(d) {
    var dist = Math.round(d.dist * d.intensity);
    switch (d.reveal) {
      case 'fade': return 'opacity: 0;';
      case 'scale': return 'opacity: 0; transform: scale(' + num(1 - 0.06 * d.intensity) + ');';
      case 'blur': return 'opacity: 0; transform: translateY(' + Math.round(dist / 2) + 'px); filter: blur(' + Math.round(8 * d.intensity) + 'px);';
      case 'clip': return 'opacity: 0; transform: translateY(' + Math.round(dist / 2) + 'px); clip-path: inset(100% 0 0 0);';
      case 'pop': return 'opacity: 0; transform: scale(' + num(1 - 0.18 * d.intensity) + ');';
      case 'flip': return 'opacity: 0; transform: perspective(900px) rotateX(' + Math.round(40 * d.intensity) + 'deg);';
      case 'none': return '';
      default: return 'opacity: 0; transform: translateY(' + dist + 'px);';
    }
  }
  function revealTo(d) { return d.reveal === 'none' ? '' : 'opacity: 1; transform: none; filter: none; clip-path: inset(0 0 0 0);'; }
  function hoverCSS(d) {
    var lift = Math.max(2, Math.round(d.dist / 4 * d.intensity));
    switch (d.hover) {
      case 'lift': return 'transform: translateY(-' + lift + 'px); box-shadow: 0 ' + (lift * 2) + 'px ' + (lift * 5) + 'px rgba(10, 12, 14, .35);';
      case 'scale': return 'transform: scale(' + num(1 + 0.03 * d.intensity) + ');';
      case 'glow': return 'box-shadow: 0 0 0 1px rgba(185, 243, 107, .5), 0 0 ' + Math.round(24 * d.intensity) + 'px rgba(185, 243, 107, .28);';
      case 'tilt': return 'transform: rotate(' + num(-1.5 * d.intensity) + 'deg) scale(1.02);';
      case 'underline': return 'background-size: 100% 2px;';
      default: return '';
    }
  }
  function directorTokens(cfg) {
    var d = normalizeDirector(cfg);
    return { profile: d.profile, duration: { primary: d.dur, secondary: Math.round(d.dur * d.hierarchy.secondary), tertiary: Math.round(d.dur * d.hierarchy.tertiary), hover: Math.max(150, Math.round(d.dur * 0.45)), page: Math.max(200, Math.round(d.dur * 0.6)) }, easing: EASINGS[d.ease], distance: Math.round(d.dist * d.intensity), stagger: d.stagger, reveal: d.reveal, hero: d.hero, hover: d.hover, page: d.page, parallax: d.parallax, loops: d.loops, repeat: d.repeat, reducedMotion: d.reduced };
  }
  function directorCSS(cfg, scope) {
    var d = normalizeDirector(cfg), t = directorTokens(d), s = scope || ':root';
    var from = revealFrom(d), to = revealTo(d), hv = hoverCSS(d);
    var lines = [
      '/* Codely Motion Director: ' + d.name + ' (' + PROFILE_BY[d.profile].n + ')\n   Mark content with data-reveal, group siblings with data-reveal-group, rank with data-level="secondary|tertiary".\n   Hero parts: data-hero="1..5". Hover: data-hover. Parallax: data-parallax="0.2". No dependencies. */',
      s + ' {\n  --motion-dur: ' + t.duration.primary + 'ms;\n  --motion-dur-secondary: ' + t.duration.secondary + 'ms;\n  --motion-dur-tertiary: ' + t.duration.tertiary + 'ms;\n  --motion-dur-hover: ' + t.duration.hover + 'ms;\n  --motion-dur-page: ' + t.duration.page + 'ms;\n  --motion-ease: ' + t.easing + ';\n  --motion-distance: ' + t.distance + 'px;\n  --motion-stagger: ' + t.stagger + 'ms;\n}'
    ];
    if (from) lines.push('.cm-js [data-reveal], .cm-js [data-hero] { ' + from + ' transition: opacity var(--motion-dur) var(--motion-ease), transform var(--motion-dur) var(--motion-ease), filter var(--motion-dur) var(--motion-ease), clip-path var(--motion-dur) var(--motion-ease); transition-delay: calc(var(--i, 0) * var(--motion-stagger)); }\n.cm-js [data-level="secondary"] { transition-duration: var(--motion-dur-secondary); }\n.cm-js [data-level="tertiary"] { transition-duration: var(--motion-dur-tertiary); }\n.cm-js [data-reveal].is-in, .cm-js [data-hero].is-in { ' + to + ' }');
    if (hv) lines.push('[data-hover] { transition: transform var(--motion-dur-hover) var(--motion-ease), box-shadow var(--motion-dur-hover) var(--motion-ease), background-size var(--motion-dur-hover) var(--motion-ease); }' + (d.hover === 'underline' ? '\n[data-hover] { background-image: linear-gradient(currentColor, currentColor); background-repeat: no-repeat; background-position: 0 100%; background-size: 0 2px; }' : '') + '\n[data-hover]:hover, [data-hover]:focus-visible { ' + hv + ' }');
    if (d.page !== 'none') {
      var pg = { fade: ['opacity: 0;', 'opacity: 0;'], slide: ['opacity: 0; transform: translateX(' + Math.round(t.distance * 1.5) + 'px);', 'opacity: 0; transform: translateX(-' + Math.round(t.distance) + 'px);'], curtain: ['clip-path: inset(100% 0 0 0);', 'opacity: 0;'], zoom: ['opacity: 0; transform: scale(.97); filter: blur(4px);', 'opacity: 0; transform: scale(1.02);'] }[d.page];
      lines.push('/* Page transitions: cross-document View Transitions (Chrome and Edge 126+, Safari 18.2+). Other browsers navigate normally. */\n@view-transition { navigation: auto; }\n@keyframes cm-page-in { from { ' + pg[0] + ' } }\n@keyframes cm-page-out { to { ' + pg[1] + ' } }\n::view-transition-old(root) { animation: cm-page-out var(--motion-dur-page) var(--motion-ease) both; }\n::view-transition-new(root) { animation: cm-page-in var(--motion-dur-page) var(--motion-ease) both; }');
    }
    lines.push('@media (prefers-reduced-motion: reduce) {\n  .cm-js [data-reveal], .cm-js [data-hero] { ' + (d.reduced === 'fade' && d.reveal !== 'none' ? 'transform: none; filter: none; clip-path: none; transition: opacity 200ms ease-out; transition-delay: 0ms;' : 'opacity: 1; transform: none; filter: none; clip-path: none; transition: none;') + ' }\n  [data-hover] { transition: box-shadow 150ms ease-out; }\n  [data-hover]:hover, [data-hover]:focus-visible { transform: none; }\n  [data-parallax] { transform: none !important; }\n  @view-transition { navigation: none; }\n}');
    return lines.join('\n\n') + '\n';
  }
  /* director runtime (shipped verbatim in motion-system.js) */
  function CodelyMotionSystem(rootEl, tokens, opts) {
    opts = opts || {};
    var doc = rootEl.ownerDocument || rootEl, win = doc.defaultView || window, offs = [];
    var reduce = opts.reduce != null ? !!opts.reduce : !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var scope = rootEl.nodeType === 9 ? rootEl.documentElement : rootEl;
    scope.classList.add('cm-js');
    function all(s) { return Array.prototype.slice.call(scope.querySelectorAll(s)); }
    all('[data-reveal-group]').forEach(function (g) { Array.prototype.slice.call(g.querySelectorAll('[data-reveal]')).forEach(function (el, i) { el.style.setProperty('--i', i); }); });
    var heroes = all('[data-hero]').sort(function (a, b) { return (+a.getAttribute('data-hero') || 0) - (+b.getAttribute('data-hero') || 0); });
    var heroDelay = { cascade: 1, focus: 1.6, split: 0.5 }[tokens.hero] || 1;
    heroes.forEach(function (el) { el.style.setProperty('--i', String(((+el.getAttribute('data-hero') || 1) - 1) * heroDelay)); });
    var heroTimer = win.setTimeout(function () { heroes.forEach(function (el) { el.classList.add('is-in'); }); }, tokens.hero === 'none' || reduce ? 0 : 60);
    offs.push(function () { win.clearTimeout(heroTimer); });
    var items = all('[data-reveal]');
    if ('IntersectionObserver' in win && tokens.reveal !== 'none') {
      var io = new win.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); if (!tokens.repeat) io.unobserve(e.target); } else if (tokens.repeat) e.target.classList.remove('is-in'); }); }, { root: opts.scroller || null, threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
      items.forEach(function (el) { io.observe(el); }); offs.push(function () { io.disconnect(); });
    } else items.forEach(function (el) { el.classList.add('is-in'); });
    var layers = all('[data-parallax]');
    if (layers.length && !reduce && tokens.parallax > 0) {
      var scroller = opts.scroller || win, ticking = false;
      var tick = function () {
        ticking = false;
        var vh = scroller === win ? win.innerHeight : scroller.clientHeight, top = scroller === win ? 0 : scroller.getBoundingClientRect().top;
        layers.forEach(function (el) { var r = el.getBoundingClientRect(), c = (r.top - top + r.height / 2 - vh / 2) / vh, k = (+el.getAttribute('data-parallax') || 0.2) * tokens.parallax; el.style.transform = 'translate3d(0,' + (-c * k * 120).toFixed(1) + 'px,0)'; });
      };
      var onScroll = function () { if (!ticking) { ticking = true; win.requestAnimationFrame(tick); } };
      scroller.addEventListener('scroll', onScroll, { passive: true }); offs.push(function () { scroller.removeEventListener('scroll', onScroll); });
      tick();
    }
    return {
      replay: function () { all('[data-reveal],[data-hero]').forEach(function (el) { el.classList.remove('is-in'); }); void scope.offsetWidth; win.setTimeout(function () { heroes.forEach(function (el) { el.classList.add('is-in'); }); if (io) items.forEach(function (el) { io.unobserve(el); io.observe(el); }); }, 40); },
      destroy: function () { offs.forEach(function (fn) { fn(); }); scope.classList.remove('cm-js'); }
    };
  }
  function directorJS(cfg) {
    var t = directorTokens(cfg);
    return '/* Codely Motion Director runtime: reveals, hero sequence, stagger and parallax for the motion system tokens.\n   ~3 KB, no dependencies, respects prefers-reduced-motion. Load after your content (defer). */\n(function () {\n' + String(CodelyMotionSystem).replace(/^/gm, '  ') + '\n\n  var tokens = ' + JSON.stringify(t) + ';\n  var start = function () { CodelyMotionSystem(document, tokens); };\n  if (document.readyState === \'loading\') document.addEventListener(\'DOMContentLoaded\', start); else start();\n})();\n';
  }
  function directorGuide(cfg) {
    var d = normalizeDirector(cfg), t = directorTokens(d), p = PROFILE_BY[d.profile];
    return '# ' + d.name + '\n\nMotion profile: **' + p.n + '**. ' + p.desc + '\n\n## Tokens\n\n| Token | Value |\n|---|---|\n| Primary duration | ' + t.duration.primary + ' ms |\n| Secondary duration | ' + t.duration.secondary + ' ms |\n| Tertiary duration | ' + t.duration.tertiary + ' ms |\n| Hover duration | ' + t.duration.hover + ' ms |\n| Page transition | ' + t.duration.page + ' ms |\n| Easing | `' + t.easing + '` |\n| Distance | ' + t.distance + ' px |\n| Stagger | ' + t.stagger + ' ms |\n\n## Rules\n\n- Section reveal: ' + REVEALS[d.reveal] + (d.repeat ? ', repeats when scrolling back' : ', once per element') + '.\n- Hero: ' + HEROES[d.hero] + '.\n- Hover and focus: ' + HOVERS[d.hover] + ', always identical on `:hover` and `:focus-visible`.\n- Page transitions: ' + PAGES[d.page] + (d.page === 'none' ? '' : ' (View Transitions where supported; normal navigation elsewhere)') + '.\n- Parallax strength: ' + Math.round(d.parallax * 100) + '%. Continuous loops: ' + (d.loops ? 'allowed for one or two decorative elements' : 'not used') + '.\n- Hierarchy: primary content moves at full duration, secondary at ' + Math.round(d.hierarchy.secondary * 100) + '%, tertiary at ' + Math.round(d.hierarchy.tertiary * 100) + '%.\n- Reduced motion: ' + (d.reduced === 'fade' ? 'movement is replaced by a 200 ms fade' : 'no animation') + '; parallax, page transitions and hover movement are off.\n\n## Markup\n\n```html\n<section>\n  <p data-hero="1">Eyebrow</p>\n  <h1 data-hero="2">Headline</h1>\n  <p data-hero="3" data-level="secondary">Supporting copy</p>\n</section>\n<div data-reveal-group>\n  <article data-reveal data-hover tabindex="0">Card</article>\n  <article data-reveal data-hover tabindex="0">Card</article>\n</div>\n<img data-parallax="0.3" alt="">\n```\n\nLoad `motion-system.css` in the head and `motion-system.js` with `defer`.\n';
  }
  /* settings stored on a canonical Creator project (project.settings.motion) */
  function creatorSettings(cfg) {
    var d = normalizeDirector(cfg), t = directorTokens(d);
    return { profile: d.profile, name: d.name, duration: t.duration.primary, easing: t.easing, distance: t.distance, stagger: t.stagger, reveal: d.reveal, hover: d.hover, reducedMotion: d.reduced, director: d };
  }
  /* the hero choreography as a Motion Studio config, so it can be fine-tuned on a timeline */
  function heroConfig(cfg) {
    var d = normalizeDirector(cfg), t = directorTokens(d), gen = { 'fade-up': 'slide', fade: 'fade', scale: 'zoom', blur: 'blur', clip: 'clip', pop: 'pop', flip: 'flip', none: 'fade' }[d.reveal];
    var gap = d.hero === 'focus' ? 1.6 : d.hero === 'split' ? 0.5 : 1, s = t.stagger * gap, sec = t.duration.secondary;
    var P = { move: 'up', dist: t.distance, scale: d.reveal === 'pop' ? 0.82 : 0.94, blur: 8, rot: 40, clip: 100, opacity: 0 };
    return normalize({ name: d.name + ' hero', scene: 'hero', trigger: 'load', reduced: d.reduced, tracks: [
      { target: 'eyebrow', gen: 'fade', params: P, start: 0, dur: sec, ease: d.ease },
      { target: 'title', gen: gen, params: P, start: Math.round(s), dur: t.duration.primary, ease: d.ease },
      { target: 'text', gen: gen, params: P, start: Math.round(s * 2), dur: sec, ease: d.ease },
      { target: 'actions', gen: gen === 'clip' ? 'slide' : gen, params: P, start: Math.round(s * 3), dur: sec, ease: d.ease, stagger: t.stagger },
      { target: 'media', gen: 'zoom', params: P, start: Math.round(d.hero === 'split' ? s : s * 2), dur: t.duration.primary, ease: d.ease }
    ] });
  }

  return {
    PROPS: PROPS, REST: REST, PROP_LBL: PROP_LBL, PROP_RANGE: PROP_RANGE, EASINGS: EASINGS, EASE_LBL: EASE_LBL, TRIGGERS: TRIGGERS, TRIGGER_LBL: TRIGGER_LBL, DIRS: DIRS, FILLS: FILLS,
    ORIGINS: ORIGINS, MOVES: MOVES, STAGGER_FROM: STAGGER_FROM, LIMITS: LIMITS, CATS: CATS, SCENES: SCENES, TARGET_LBL: TARGET_LBL, GENS: GENS, GEN_FOR: GEN_FOR, PRESETS: PRESETS, BY: BY, DEFAULT: DEFAULT,
    genGroup: genGroup, normalize: normalize, presetToConfig: presetToConfig, regenerate: regenerate, compile: compile, easeCSS: easeCSS, itemCount: itemCount,
    runtime: CodelyMotionRuntime, sceneHTML: sceneHTML, SCENE_CSS: SCENE_CSS, exportCSS: exportCSS, exportTransitions: exportTransitions, exportJS: exportJS, page: page, exports: exports, audit: audit, slug: slug, clone: clone,
    PROFILES: PROFILES, PROFILE_BY: PROFILE_BY, REVEALS: REVEALS, HEROES: HEROES, HOVERS: HOVERS, PAGE_KINDS: PAGES, DIRECTOR_DEFAULT: DIRECTOR_DEFAULT,
    normalizeDirector: normalizeDirector, profileConfig: profileConfig, directorTokens: directorTokens, directorCSS: directorCSS, directorJS: directorJS, directorGuide: directorGuide,
    systemRuntime: CodelyMotionSystem, creatorSettings: creatorSettings, heroConfig: heroConfig
  };
});
