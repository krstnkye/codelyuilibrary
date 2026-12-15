/* Codely Studio — curated multi-layer background presets (data only).
   Each: { id, n, col, bg, l: [[generatorId, options, opacity, blend, layerName]], fx }.
   Layers list bottom -> top. Options override the generator defaults (CodelyBackground.BY[id].def).
   Every preset opens in the Background Maker fully editable. Generators alone also appear in the
   gallery, so presets here are real combinations, not single-generator duplicates. */
(function (root) {
  'use strict';
  var g = function (type, stops, extra) { var o = { type: type, stops: stops.map(function (c, i) { return { c: c, p: Math.round(i / (stops.length - 1) * 100) }; }) }; for (var k in extra || {}) o[k] = extra[k]; return { gradient: o }; };
  var P = [
    /* Codely Signature */
    { id: 'codely-hero', n: 'Codely Hero', col: 'Codely Signature', bg: '#151719', l: [['gradient', g('linear', ['#151719', '#1A1D21', '#151719'], { angle: 180 })], ['mesh', { c1: '#B9F36B', c2: '#A78BFA', c3: '#151719', count: 3, radius: 55, seed: 'codely' }, 0.55], ['grid', { c1: 'rgba(245,245,240,.05)', size: 40 }], ['grain', { noise: 18 }], ['cursor-spotlight', { c1: '#B9F36B', shape: 380, glow: 14 }]], fx: { vignette: 25 } },
    { id: 'lime-terminal', n: 'Lime Terminal', col: 'Codely Signature', bg: '#0A0F0B', l: [['terminal', { fill: '#0A0F0B', c1: '#B9F36B' }], ['scanlines', { c1: 'rgba(0,0,0,.4)' }], ['spotlight', { c1: '#B9F36B', x: 50, y: 110, glow: 18 }]], fx: { vignette: 40 } },
    { id: 'violet-lab', n: 'Violet Lab', col: 'Codely Signature', bg: '#120F1F', l: [['animated-mesh', { fill: '#120F1F', c1: '#A78BFA', c2: '#4C1D95', c3: '#B9F36B' }], ['plus', { c1: 'rgba(245,245,240,.12)', size: 48 }], ['grain', { noise: 16 }]] },
    { id: 'code-garden', n: 'Code Garden', col: 'Codely Signature', bg: '#151719', l: [['soft-gradient', { c1: '#1B2016', c2: '#151719', angle: 180 }], ['code-confetti', {}], ['glow-orbs', { c1: '#B9F36B', c2: '#A78BFA', radius: 40 }, 0.7]] },
    /* Minimal Essentials */
    { id: 'clean-dots', n: 'Clean Dots', col: 'Minimal Essentials', bg: '#FAFAF9', l: [['dots', { c1: 'rgba(21,23,25,.18)', size: 22, dot: 1.2 }], ['spotlight', { c1: '#FFFFFF', y: 0, glow: 80 }]] },
    { id: 'graph-paper', n: 'Graph Paper', col: 'Minimal Essentials', bg: '#FFFFFF', l: [['grid', { c1: 'rgba(59,130,246,.12)', size: 16 }], ['grid', { c1: 'rgba(59,130,246,.25)', size: 80 }]] },
    { id: 'linen-desk', n: 'Linen Desk', col: 'Minimal Essentials', bg: '#F3EFE6', l: [['paper', {}], ['crosshatch', { c1: 'rgba(120,100,70,.05)', gap: 6 }]] },
    { id: 'charcoal-slate', n: 'Charcoal Slate', col: 'Minimal Essentials', bg: '#151719', l: [['soft-gradient', { c1: '#1E2226', c2: '#121416', angle: 170 }], ['grain', { noise: 20 }]], fx: { vignette: 30 } },
    /* Developer Backgrounds */
    { id: 'blueprint-docs', n: 'Blueprint Docs', col: 'Developer Backgrounds', bg: '#0D2A4A', l: [['blueprint', {}], ['spotlight', { c1: '#BAE6FD', x: 20, y: 0, glow: 18 }], ['grain', { noise: 14 }]] },
    { id: 'pcb-night', n: 'PCB Night', col: 'Developer Backgrounds', bg: '#06110B', l: [['circuit', { c1: 'rgba(74,222,128,.35)' }], ['float-particles', { c1: '#4ADE80', c2: '#B9F36B', pcount: 40, speed: 0.2 }, 0.8]], fx: { vignette: 35 } },
    { id: 'console-rain', n: 'Console Rain', col: 'Developer Backgrounds', bg: '#050805', l: [['digital-rain', { c1: '#E9FFD2', c2: '#B9F36B', density: 45, speed: 0.7 }, 0.45], ['spotlight', { c1: '#000000', x: 50, y: 50, radius: 70, glow: 60 }]] },
    { id: 'api-grid', n: 'API Grid', col: 'Developer Backgrounds', bg: '#0F172A', l: [['grid', { c1: 'rgba(148,163,184,.08)', size: 28 }], ['mesh', { fill: '#0F172A', c1: '#6366F1', c2: '#0EA5E9', c3: '#0F172A', count: 3, seed: 'api' }, 0.5]] },
    /* Premium SaaS */
    { id: 'launch-day', n: 'Launch Day', col: 'Premium SaaS', bg: '#0B0B14', l: [['gradient', g('radial', ['#4F46E5', '#0B0B14'], { cx: 50, cy: 0, shape: 'ellipse' })], ['grid', { c1: 'rgba(255,255,255,.05)', size: 56 }], ['grain', { noise: 14 }]] },
    { id: 'pricing-aura', n: 'Pricing Aura', col: 'Premium SaaS', bg: '#FAFAFA', l: [['blobs', { c1: '#C7D2FE', c2: '#FBCFE8', c3: '#A5F3FC', blur: 60, anim: true, dur: 24 }, 0.9], ['dots', { c1: 'rgba(15,23,42,.1)', size: 20 }]] },
    { id: 'dashboard-calm', n: 'Dashboard Calm', col: 'Premium SaaS', bg: '#F8FAFC', l: [['soft-gradient', { c1: '#F8FAFC', c2: '#EEF2FF', angle: 180 }], ['bento-glow', { c1: '#6366F1', c2: 'rgba(15,23,42,.05)', glow: 18 }]] },
    { id: 'glass-hero', n: 'Glass Hero', col: 'Premium SaaS', bg: '#0F0A1F', l: [['orbs', { c1: '#7C3AED', c2: '#0EA5E9', count: 4, shape: 380, blur: 60 }], ['grain', { noise: 22 }]] },
    /* Cyberpunk Collection */
    { id: 'neon-district', n: 'Neon District', col: 'Cyberpunk Collection', bg: '#0D0221', l: [['gradient', g('linear', ['#0D0221', '#261447', '#0D0221'], { angle: 180 })], ['cyber-grid', {}], ['glitch', { count: 8 }, 0.35]] },
    { id: 'night-net', n: 'Night Net', col: 'Cyberpunk Collection', bg: '#05050F', l: [['network', { c1: '#F0ABFC', c2: '#22D3EE', pcount: 80 }], ['scanlines', { c1: 'rgba(0,0,0,.35)' }]], fx: { vignette: 40 } },
    { id: 'laser-tag', n: 'Laser Tag', col: 'Cyberpunk Collection', bg: '#0A0510', l: [['laser-grid', {}], ['light-trails', { c1: '#FF3D7F', c2: '#22D3EE', count: 10 }, 0.7]] },
    /* Aurora Dreams */
    { id: 'aurora-night', n: 'Aurora Night', col: 'Aurora Dreams', bg: '#020617', l: [['starfield', { pcount: 200 }], ['aurora', {}, 0.85, 'screen'], ['fog', { c1: '#0EA5E9', scale: 1.6 }, 0.35]] },
    { id: 'polar-dawn', n: 'Polar Dawn', col: 'Aurora Dreams', bg: '#0B1120', l: [['aurora', { c1: '#F0ABFC', c2: '#34D399', c3: '#60A5FA' }], ['grain', { noise: 16 }]] },
    { id: 'aurora-glass', n: 'Aurora Glass', col: 'Aurora Dreams', bg: '#E0F2FE', l: [['aurora', { c1: '#A5F3FC', c2: '#C4B5FD', c3: '#BBF7D0', blur: 70 }], ['dots', { c1: 'rgba(15,23,42,.08)' }]] },
    /* Creative Portfolio */
    { id: 'bauhaus-poster', n: 'Bauhaus Poster', col: 'Creative Portfolio', bg: '#F5F5F0', l: [['bauhaus', {}], ['paper', { fill: 'rgba(0,0,0,0)', noise: 25 }, 0.6, 'multiply']] },
    { id: 'studio-blobs', n: 'Studio Blobs', col: 'Creative Portfolio', bg: '#FFF7ED', l: [['organic', { c1: '#FDBA74', c2: '#F9A8D4', c3: '#FDE68A', count: 6 }, 0.8], ['grain', { noise: 24 }]] },
    { id: 'topo-map', n: 'Topo Map', col: 'Creative Portfolio', bg: '#0E1512', l: [['topo', { c1: 'rgba(134,239,172,.3)' }], ['spotlight', { c1: '#86EFAC', x: 70, y: 20, glow: 12 }]] },
    { id: 'iso-studio', n: 'Iso Studio', col: 'Creative Portfolio', bg: '#1E1B4B', l: [['isometric', { c1: '#4338CA', size: 64 }], ['spotlight', { c1: '#000000', x: 50, y: 50, radius: 90, glow: 50 }]] },
    /* Retro Internet */
    { id: 'desktop-98', n: 'Desktop 98', col: 'Retro Internet', bg: '#008B8B', l: [['retro-ui', {}], ['pixel-stars', { c1: '#FFFFFF', c2: '#FFFF00', pcount: 40 }, 0.5]] },
    { id: 'outrun', n: 'Outrun', col: 'Retro Internet', bg: '#120024', l: [['vapor-sun', { y: 50 }], ['retro-grid', {}]] },
    { id: 'crt-arcade', n: 'CRT Arcade', col: 'Retro Internet', bg: '#0A0A0A', l: [['pixels', { c1: '#F472B6', c2: '#22D3EE', c3: '#FDE047', density: 18, size: 12 }, 0.6], ['scanlines', { c1: 'rgba(0,0,0,.5)', anim: true }]], fx: { vignette: 55 } },
    { id: 'zine-burst', n: 'Zine Burst', col: 'Retro Internet', bg: '#FFD36E', l: [['comic', {}], ['memphis', {}, 0.8]] },
    /* Digital Atmospheres */
    { id: 'deep-field', n: 'Deep Field', col: 'Digital Atmospheres', bg: '#02030A', l: [['nebula', {}, 0.8], ['starfield', { pcount: 320, psize: 1.2 }], ['galaxy', { x: 70, y: 35, radius: 35 }, 0.6, 'screen']] },
    { id: 'warp-drive', n: 'Warp Drive', col: 'Digital Atmospheres', bg: '#000000', l: [['starfield', { smode: 'warp', pcount: 380, speed: 1.4 }], ['spotlight', { c1: '#60A5FA', x: 50, y: 50, glow: 14, radius: 40 }]] },
    { id: 'misty-dawn', n: 'Misty Dawn', col: 'Digital Atmospheres', bg: '#1F2937', l: [['gradient', g('linear', ['#FDE68A', '#F9A8D4', '#1F2937'], { angle: 180 })], ['fog', { c1: '#F8FAFC' }, 0.7], ['light-rays', { c1: '#FFF7D6' }, 0.7]] },
    /* Soft Pastels */
    { id: 'cotton-sky', n: 'Cotton Sky', col: 'Soft Pastels', bg: '#FDF2F8', l: [['clouds', { c1: '#FFFFFF' }], ['blobs', { c1: '#FBCFE8', c2: '#BAE6FD', c3: '#FEF3C7', blur: 50 }, 0.8]] },
    { id: 'pastel-grid', n: 'Pastel Grid', col: 'Soft Pastels', bg: '#F5F3FF', l: [['gradient', g('linear', ['#F5F3FF', '#ECFEFF', '#FEFCE8'], { angle: 135 })], ['grid', { c1: 'rgba(139,92,246,.1)', size: 36 }]] },
    { id: 'macaron', n: 'Macaron', col: 'Soft Pastels', bg: '#FFF1F2', l: [['h-stripes', { c1: '#FFE4E6', c2: '#FFF1F2', size: 60 }], ['grain', { noise: 12 }]] },
    /* Monochrome */
    { id: 'mono-halftone', n: 'Mono Halftone', col: 'Monochrome', bg: '#F5F5F0', l: [['halftone', { c1: '#151719', size: 14 }], ['paper', { fill: 'rgba(0,0,0,0)' }, 0.5, 'multiply']] },
    { id: 'static-room', n: 'Static Room', col: 'Monochrome', bg: '#0B0C0E', l: [['digital-noise', { c1: '#0B0C0E', c2: '#26292E' }, 0.7], ['cine-grain', {}]] },
    { id: 'checker-mono', n: 'Checker Mono', col: 'Monochrome', bg: '#151719', l: [['checker', { c1: '#1C1F23', c2: '#151719', size: 40, rot: 45 }], ['spotlight', { c1: '#FFFFFF', y: 0, glow: 10 }]] },
    /* Experimental Motion */
    { id: 'flow-silk', n: 'Flow Silk', col: 'Experimental Motion', bg: '#07070A', l: [['flow-field', { c1: '#F472B6', c2: '#60A5FA', pcount: 200 }]] },
    { id: 'ripple-pond', n: 'Ripple Pond', col: 'Experimental Motion', bg: '#04131A', l: [['ripples', { c1: 'rgba(103,232,249,.3)', gap: 34 }], ['click-ripple', { c1: '#67E8F9', c2: '#A5F3FC' }]] },
    { id: 'liquid-dream', n: 'Liquid Dream', col: 'Experimental Motion', bg: '#0B0717', l: [['liquid', { c1: '#F472B6', c2: '#A78BFA', c3: '#22D3EE' }], ['grain', { noise: 26 }]] },
    /* Futuristic AI */
    { id: 'neural-field', n: 'Neural Field', col: 'Futuristic AI', bg: '#05060F', l: [['mesh', { fill: '#05060F', c1: '#6366F1', c2: '#06B6D4', c3: '#05060F', count: 3 }, 0.6], ['constellation', { c1: '#E0E7FF', c2: '#22D3EE' }]] },
    { id: 'hud-core', n: 'HUD Core', col: 'Futuristic AI', bg: '#020617', l: [['grid', { c1: 'rgba(34,211,238,.06)', size: 30 }], ['hud', { x: 50, y: 50 }], ['glow-orbs', { c1: '#22D3EE', c2: '#B9F36B', radius: 35 }, 0.6]] },
    { id: 'wave-mind', n: 'Wave Mind', col: 'Futuristic AI', bg: '#0A0A12', l: [['neon-waves', { c1: '#A78BFA', c2: '#22D3EE', count: 7, amp: 40 }], ['grain', { noise: 14 }]] },
    /* Luxury Editorial */
    { id: 'champagne-silk', n: 'Champagne Silk', col: 'Luxury Editorial', bg: '#F7E7CE', l: [['gradient', g('linear', ['#F7E7CE', '#E6C9A8', '#C9A27E'], { angle: 135 })], ['flowlines', { c1: '#FFFFFF', c2: '#B08D57', count: 36, thick: 0.8 }, 0.5], ['grain', { noise: 14 }]] },
    { id: 'noir-gold', n: 'Noir & Gold', col: 'Luxury Editorial', bg: '#0C0C0C', l: [['spotlight', { c1: '#D4AF37', x: 80, y: 0, glow: 14 }], ['diagonal', { c1: 'rgba(212,175,55,.06)', gap: 10 }], ['cine-grain', { glow: 40 }]] },
    { id: 'marble-editorial', n: 'Marble Editorial', col: 'Luxury Editorial', bg: '#F5F5F4', l: [['nebula', { c1: '#A8A29E', c2: '#D6D3D1', scale: 2.5, contrast: 1.8 }, 0.5], ['paper', { fill: 'rgba(0,0,0,0)', noise: 20 }, 0.5, 'multiply']] },
    /* Interactive Experiences */
    { id: 'swarm', n: 'Swarm', col: 'Interactive Experiences', bg: '#0B0D10', l: [['particle-field', { mouse: 'attract' }]] },
    { id: 'parallax-space', n: 'Parallax Space', col: 'Interactive Experiences', bg: '#0F0A1F', l: [['starfield', { pcount: 160 }], ['parallax', { depth: 20, seed: 'p1' }, 0.6], ['parallax', { depth: 55, seed: 'p2', c1: '#F472B6' }]] },
    { id: 'living-grid', n: 'Living Grid', col: 'Interactive Experiences', bg: '#101114', l: [['wave-field', {}], ['cursor-gradient', { fill: 'rgba(0,0,0,0)' }, 0.8]] },
    { id: 'chasing-light', n: 'Chasing Light', col: 'Interactive Experiences', bg: '#08080C', l: [['mouse-blobs', {}], ['dots', { c1: 'rgba(255,255,255,.1)' }], ['grain', { noise: 18 }]] },
    { id: 'tilt-world', n: 'Tilt World', col: 'Interactive Experiences', bg: '#0B1020', l: [['gradient', g('radial', ['#1E3A8A', '#0B1020'], { cx: 50, cy: 100 })], ['tilt-grid', {}]] }
  ];
  root.CODELY_BG_PRESETS = P;
  root.CODELY_BG_COLLECTIONS = ['Codely Signature', 'Minimal Essentials', 'Developer Backgrounds', 'Premium SaaS', 'Cyberpunk Collection', 'Aurora Dreams', 'Creative Portfolio', 'Retro Internet', 'Digital Atmospheres', 'Soft Pastels', 'Monochrome', 'Experimental Motion', 'Futuristic AI', 'Luxury Editorial', 'Interactive Experiences'];
  if (typeof module === 'object' && module.exports) module.exports = { presets: P, collections: root.CODELY_BG_COLLECTIONS };
})(typeof self !== 'undefined' ? self : this);
