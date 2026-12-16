/* Codely Studio — colour engine (Browser + Node, no DOM).
   Parse/format HEX, RGB(A), HSL(A), HSV, OKLab, OKLCH; WCAG contrast; perceptual mixing;
   seeded randomness; colour harmonies; palette extraction from pixel data (k-means in OKLab).
   Every colour that leaves this module is re-serialised from numbers, so generated CSS never
   carries user text. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyColor = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function clamp(v, a, b) { v = +v; if (v !== v) v = a; return v < a ? a : v > b ? b : v; }
  function round(v, d) { var p = Math.pow(10, d || 0); return Math.round(v * p) / p; }

  var NAMED = { black: '000000', white: 'ffffff', red: 'ff0000', green: '008000', lime: '00ff00', blue: '0000ff', yellow: 'ffff00', cyan: '00ffff', magenta: 'ff00ff', orange: 'ffa500', purple: '800080', pink: 'ffc0cb', gray: '808080', grey: '808080', navy: '000080', teal: '008080', gold: 'ffd700', violet: 'ee82ee', indigo: '4b0082', coral: 'ff7f50', salmon: 'fa8072', crimson: 'dc143c', silver: 'c0c0c0', beige: 'f5f5dc', ivory: 'fffff0', lavender: 'e6e6fa', mint: 'aaf0d1', cream: 'fffdd0', peach: 'ffe5b4', turquoise: '40e0d0', maroon: '800000', olive: '808000', transparent: '00000000' };

  /* ---------- conversions (r,g,b in 0..255; a in 0..1) ---------- */
  function toLin(c) { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function fromLin(c) { var v = c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055; return v * 255; }
  function rgbToOklab(c) {
    var r = toLin(c.r), g = toLin(c.g), b = toLin(c.b);
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return { L: 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, a: 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, b: 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s, alpha: c.a == null ? 1 : c.a };
  }
  function oklabToRgbRaw(o) {
    var l = o.L + 0.3963377774 * o.a + 0.2158037573 * o.b, m = o.L - 0.1055613458 * o.a - 0.0638541728 * o.b, s = o.L - 0.0894841775 * o.a - 1.2914855480 * o.b;
    l = l * l * l; m = m * m * m; s = s * s * s;
    return { r: fromLin(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s), g: fromLin(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s), b: fromLin(-0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s), a: o.alpha == null ? 1 : o.alpha };
  }
  function inGamut(c) { return c.r >= -0.5 && c.r <= 255.5 && c.g >= -0.5 && c.g <= 255.5 && c.b >= -0.5 && c.b <= 255.5; }
  function fix(c) { return { r: clamp(c.r, 0, 255), g: clamp(c.g, 0, 255), b: clamp(c.b, 0, 255), a: clamp(c.a == null ? 1 : c.a, 0, 1) }; }
  function oklabToRgb(o) { return fix(oklabToRgbRaw(o)); }
  function oklabToOklch(o) { var C = Math.sqrt(o.a * o.a + o.b * o.b), H = Math.atan2(o.b, o.a) * 180 / Math.PI; if (H < 0) H += 360; return { L: o.L, C: C, H: C < 1e-4 ? 0 : H, alpha: o.alpha }; }
  function oklchToOklab(o) { var h = o.H * Math.PI / 180; return { L: o.L, a: o.C * Math.cos(h), b: o.C * Math.sin(h), alpha: o.alpha }; }
  /* OKLCH -> sRGB, reducing chroma until the colour fits (so harmonies never clip into mud). */
  function oklchToRgb(o) {
    var lab = oklchToOklab(o), c = oklabToRgbRaw(lab);
    if (inGamut(c)) return fix(c);
    var lo = 0, hi = o.C;
    for (var i = 0; i < 18; i++) { var mid = (lo + hi) / 2; c = oklabToRgbRaw(oklchToOklab({ L: o.L, C: mid, H: o.H, alpha: o.alpha })); if (inGamut(c)) lo = mid; else hi = mid; }
    return fix(oklabToRgbRaw(oklchToOklab({ L: o.L, C: lo, H: o.H, alpha: o.alpha })));
  }
  function rgbToHsl(c) {
    var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), h = 0, s = 0, l = (mx + mn) / 2, d = mx - mn;
    if (d) { s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; }
    return { h: h, s: s * 100, l: l * 100, a: c.a == null ? 1 : c.a };
  }
  function hslToRgb(o) {
    var h = ((o.h % 360) + 360) % 360 / 360, s = clamp(o.s, 0, 100) / 100, l = clamp(o.l, 0, 100) / 100;
    function f(p, q, t) { if (t < 0) t += 1; if (t > 1) t -= 1; if (t < 1 / 6) return p + (q - p) * 6 * t; if (t < 1 / 2) return q; if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6; return p; }
    if (!s) return { r: l * 255, g: l * 255, b: l * 255, a: o.a == null ? 1 : o.a };
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    return { r: f(p, q, h + 1 / 3) * 255, g: f(p, q, h) * 255, b: f(p, q, h - 1 / 3) * 255, a: o.a == null ? 1 : o.a };
  }
  function rgbToHsv(c) { var r = c.r / 255, g = c.g / 255, b = c.b / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = rgbToHsl(c).h; return { h: h, s: mx ? d / mx * 100 : 0, v: mx * 100, a: c.a == null ? 1 : c.a }; }
  function hsvToRgb(o) { var s = clamp(o.s, 0, 100) / 100, v = clamp(o.v, 0, 100) / 100, l = v * (1 - s / 2), sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l); return hslToRgb({ h: o.h, s: sl * 100, l: l * 100, a: o.a }); }

  /* ---------- parsing ---------- */
  function num(s, scale) { s = String(s).trim(); if (/%$/.test(s)) return parseFloat(s) / 100 * scale; return parseFloat(s); }
  function parse(input) {
    if (input && typeof input === 'object' && 'r' in input) return fix(input);
    var s = String(input == null ? '' : input).trim().toLowerCase(), m;
    if (!s) return null;
    if (NAMED[s]) s = '#' + NAMED[s];
    if ((m = s.match(/^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/))) {
      var h = m[1];
      if (h.length <= 4) h = h.split('').map(function (x) { return x + x; }).join('');
      return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: h.length === 8 ? round(parseInt(h.slice(6, 8), 16) / 255, 3) : 1 };
    }
    if ((m = s.match(/^(rgba?|hsla?|hsv|oklch|oklab)\(([^)]*)\)$/))) {
      var parts = m[2].replace(/\s*\/\s*/, ' / ').split(/[\s,]+/).filter(Boolean), a = 1, slash = parts.indexOf('/');
      if (slash !== -1) { a = num(parts[slash + 1], 1); parts = parts.slice(0, slash); } else if (parts.length === 4) { a = num(parts[3], 1); parts = parts.slice(0, 3); }
      if (parts.length < 3 || parts.some(function (p) { return isNaN(parseFloat(p)); })) return null;
      a = clamp(a, 0, 1);
      var f = m[1];
      if (f === 'rgb' || f === 'rgba') return fix({ r: num(parts[0], 255), g: num(parts[1], 255), b: num(parts[2], 255), a: a });
      if (f === 'hsl' || f === 'hsla') return fix(hslToRgb({ h: parseFloat(parts[0]), s: parseFloat(parts[1]), l: parseFloat(parts[2]), a: a }));
      if (f === 'hsv') return fix(hsvToRgb({ h: parseFloat(parts[0]), s: parseFloat(parts[1]), v: parseFloat(parts[2]), a: a }));
      if (f === 'oklch') return oklchToRgb({ L: num(parts[0], 1), C: num(parts[1], 0.4), H: parseFloat(parts[2]), alpha: a });
      if (f === 'oklab') return oklabToRgb({ L: num(parts[0], 1), a: num(parts[1], 0.4), b: num(parts[2], 0.4), alpha: a });
    }
    return null;
  }
  function valid(s) { return parse(s) !== null; }

  /* ---------- formatting ---------- */
  function hx(v) { var s = Math.round(clamp(v, 0, 255)).toString(16); return s.length < 2 ? '0' + s : s; }
  function hex(c, withAlpha) { c = parse(c) || { r: 0, g: 0, b: 0, a: 1 }; var out = '#' + hx(c.r) + hx(c.g) + hx(c.b); if (withAlpha && c.a < 1) out += hx(c.a * 255); return out.toUpperCase(); }
  function rgb(c) { c = parse(c) || { r: 0, g: 0, b: 0, a: 1 }; var r = Math.round(c.r), g = Math.round(c.g), b = Math.round(c.b); return c.a < 1 ? 'rgba(' + r + ',' + g + ',' + b + ',' + round(c.a, 3) + ')' : 'rgb(' + r + ',' + g + ',' + b + ')'; }
  function hsl(c) { c = parse(c); var o = rgbToHsl(c); var s = 'hsl(' + round(o.h, 1) + ' ' + round(o.s, 1) + '% ' + round(o.l, 1) + '%'; return s + (o.a < 1 ? ' / ' + round(o.a, 3) : '') + ')'; }
  function oklch(c) { c = parse(c); var o = oklabToOklch(rgbToOklab(c)); return 'oklch(' + round(o.L * 100, 2) + '% ' + round(o.C, 4) + ' ' + round(o.H, 2) + (o.alpha < 1 ? ' / ' + round(o.alpha, 3) : '') + ')'; }
  function oklab(c) { c = parse(c); var o = rgbToOklab(c); return 'oklab(' + round(o.L * 100, 2) + '% ' + round(o.a, 4) + ' ' + round(o.b, 4) + (o.alpha < 1 ? ' / ' + round(o.alpha, 3) : '') + ')'; }
  /* CSS-safe string: hex when opaque, rgba otherwise. */
  function css(c, alpha) { c = parse(c) || { r: 0, g: 0, b: 0, a: 1 }; if (alpha != null) c = { r: c.r, g: c.g, b: c.b, a: clamp(c.a * alpha, 0, 1) }; return c.a >= 0.999 ? hex(c) : rgb(c); }
  function format(c, mode) { return mode === 'rgb' ? rgb(c) : mode === 'hsl' ? hsl(c) : mode === 'oklch' ? oklch(c) : mode === 'oklab' ? oklab(c) : mode === 'hsv' ? hsvStr(c) : hex(c, true); }
  function hsvStr(c) { c = parse(c); var o = rgbToHsv(c); return 'hsv(' + round(o.h, 1) + ' ' + round(o.s, 1) + '% ' + round(o.v, 1) + '%' + (c.a < 1 ? ' / ' + round(c.a, 3) : '') + ')'; }
  function withAlpha(c, a) { c = parse(c); return { r: c.r, g: c.g, b: c.b, a: clamp(a, 0, 1) }; }

  /* ---------- measurement ---------- */
  function luminance(c) { c = parse(c); return 0.2126 * toLin(c.r) + 0.7152 * toLin(c.g) + 0.0722 * toLin(c.b); }
  function contrast(a, b) { var l1 = luminance(a), l2 = luminance(b), hi = Math.max(l1, l2), lo = Math.min(l1, l2); return (hi + 0.05) / (lo + 0.05); }
  function grade(ratio) { return ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA Large' : 'Fail'; }
  function bestText(bg) { return contrast(bg, '#FFFFFF') >= contrast(bg, '#151719') ? '#FFFFFF' : '#151719'; }
  function over(top, bottom) { var t = parse(top), b = parse(bottom), a = t.a; return { r: t.r * a + b.r * (1 - a), g: t.g * a + b.g * (1 - a), b: t.b * a + b.b * (1 - a), a: 1 }; }
  function deltaE(a, b) { var x = rgbToOklab(parse(a)), y = rgbToOklab(parse(b)); return Math.sqrt(Math.pow(x.L - y.L, 2) + Math.pow(x.a - y.a, 2) + Math.pow(x.b - y.b, 2)); }

  /* ---------- mixing in a colour space ---------- */
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hueLerp(a, b, t) { var d = ((b - a + 540) % 360) - 180; return (a + d * t + 360) % 360; }
  function mix(a, b, t, space) {
    a = parse(a); b = parse(b); space = space || 'srgb';
    var alpha = lerp(a.a, b.a, t);
    if (space === 'oklab') { var x = rgbToOklab(a), y = rgbToOklab(b); return oklabToRgb({ L: lerp(x.L, y.L, t), a: lerp(x.a, y.a, t), b: lerp(x.b, y.b, t), alpha: alpha }); }
    if (space === 'oklch') { var p = oklabToOklch(rgbToOklab(a)), q = oklabToOklch(rgbToOklab(b)); var H = p.C < 0.01 ? q.H : q.C < 0.01 ? p.H : hueLerp(p.H, q.H, t); return oklchToRgb({ L: lerp(p.L, q.L, t), C: lerp(p.C, q.C, t), H: H, alpha: alpha }); }
    if (space === 'hsl') { var u = rgbToHsl(a), v = rgbToHsl(b); var h = u.s < 1 ? v.h : v.s < 1 ? u.h : hueLerp(u.h, v.h, t); return fix(hslToRgb({ h: h, s: lerp(u.s, v.s, t), l: lerp(u.l, v.l, t), a: alpha })); }
    return { r: lerp(a.r, b.r, t), g: lerp(a.g, b.g, t), b: lerp(a.b, b.b, t), a: alpha };
  }
  function adjust(c, o) { /* o: {l: +-L (0..1), c: chroma mult, h: deg} in OKLCH */
    var p = oklabToOklch(rgbToOklab(parse(c)));
    return oklchToRgb({ L: clamp(p.L + (o.l || 0), 0, 1), C: clamp(p.C * (o.c == null ? 1 : o.c), 0, 0.37), H: (p.H + (o.h || 0) + 360) % 360, alpha: p.alpha });
  }
  function toOklch(c) { return oklabToOklch(rgbToOklab(parse(c))); }
  function fromOklch(L, C, H, a) { return hex(oklchToRgb({ L: L, C: C, H: ((H % 360) + 360) % 360, alpha: a == null ? 1 : a })); }

  /* ---------- seeded randomness (mulberry32) ---------- */
  function hashSeed(s) { s = String(s); var h = 1779033703 ^ s.length; for (var i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return (h >>> 0) || 1; }
  function rng(seed) {
    var a = typeof seed === 'number' ? seed >>> 0 : hashSeed(seed);
    function next() { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    next.range = function (lo, hi) { return lo + next() * (hi - lo); };
    next.int = function (lo, hi) { return Math.floor(lo + next() * (hi - lo + 1)); };
    next.pick = function (arr) { return arr[Math.floor(next() * arr.length)]; };
    next.chance = function (p) { return next() < p; };
    return next;
  }
  function newSeed() { return Math.floor(Math.random() * 1e9).toString(36).toUpperCase(); }

  /* ---------- harmonies (all in OKLCH so steps look even) ---------- */
  var MOODS = {
    vibrant: { L: [0.62, 0.8], C: [0.16, 0.24] }, pastel: { L: [0.86, 0.94], C: [0.05, 0.09] }, soft: { L: [0.72, 0.86], C: [0.06, 0.12] },
    dark: { L: [0.18, 0.38], C: [0.05, 0.14] }, neon: { L: [0.72, 0.88], C: [0.2, 0.3] }, muted: { L: [0.5, 0.7], C: [0.03, 0.08] }, balanced: { L: [0.5, 0.82], C: [0.1, 0.2] }
  };
  function harmony(base, kind, count, opt) {
    opt = opt || {}; count = clamp(count || 3, 2, 8);
    var r = rng(opt.seed || 1), p = toOklch(base), out = [], i;
    var hues;
    switch (kind) {
      case 'complementary': hues = [0, 180]; break;
      case 'split': hues = [0, 150, 210]; break;
      case 'triadic': hues = [0, 120, 240]; break;
      case 'tetradic': hues = [0, 90, 180, 270]; break;
      case 'analogous': hues = [-30, 0, 30, 60]; break;
      default: hues = [0];
    }
    for (i = 0; i < count; i++) {
      var t = count === 1 ? 0 : i / (count - 1), H, L, C;
      if (kind === 'monochromatic') { H = p.H + r.range(-6, 6); L = clamp(lerp(Math.max(0.18, p.L - 0.35), Math.min(0.95, p.L + 0.3), t), 0.1, 0.97); C = clamp(p.C * lerp(0.7, 1.1, t), 0, 0.3); }
      else if (kind === 'high-contrast') { H = p.H + (i % 2 ? 180 : 0) + r.range(-10, 10); L = i % 2 ? (p.L > 0.5 ? 0.22 : 0.9) : p.L; C = Math.max(0.12, p.C); }
      else {
        H = p.H + hues[Math.min(hues.length - 1, Math.round(t * (hues.length - 1)))] + (hues.length < count ? (t - 0.5) * 24 : 0) + r.range(-5, 5);
        var mood = MOODS[opt.mood] || null;
        L = mood ? r.range(mood.L[0], mood.L[1]) : clamp(p.L + r.range(-0.08, 0.08), 0.15, 0.95);
        C = mood ? r.range(mood.C[0], mood.C[1]) : clamp(p.C + r.range(-0.03, 0.03), 0.02, 0.3);
      }
      out.push(fromOklch(L, C, H));
    }
    if (kind !== 'monochromatic' && kind !== 'high-contrast' && opt.keepBase !== false) out[0] = hex(base);
    return out;
  }
  /* A pleasant random palette: hue walk with controlled lightness so neighbours never clash. */
  function randomPalette(seed, count, mood) {
    var r = rng(seed), m = MOODS[mood] || MOODS.balanced, h = r.range(0, 360), step = r.pick([25, 35, 50, 120, 160]) * (r.chance(0.5) ? 1 : -1), out = [];
    for (var i = 0; i < (count || 3); i++) { out.push(fromOklch(r.range(m.L[0], m.L[1]), r.range(m.C[0], m.C[1]), h + step * i + r.range(-8, 8))); }
    return out;
  }

  /* ---------- palette extraction: k-means in OKLab on a pixel sample ---------- */
  function extractPalette(data, k, opt) {
    opt = opt || {}; k = clamp(k || 5, 1, 10);
    var px = [], stride = Math.max(1, Math.floor(data.length / 4 / (opt.sample || 4000))), i, j;
    for (i = 0; i < data.length; i += 4 * stride) { if (data[i + 3] < 128) continue; px.push(rgbToOklab({ r: data[i], g: data[i + 1], b: data[i + 2], a: 1 })); }
    if (!px.length) return [];
    var r = rng(opt.seed || 7), cents = [px[Math.floor(r() * px.length)]];
    while (cents.length < Math.min(k, px.length)) { /* k-means++ seeding */
      var d = px.map(function (p) { var best = Infinity; cents.forEach(function (c) { var e = Math.pow(p.L - c.L, 2) + Math.pow(p.a - c.a, 2) + Math.pow(p.b - c.b, 2); if (e < best) best = e; }); return best; });
      var sum = d.reduce(function (a, b) { return a + b; }, 0), pick = r() * sum, acc = 0;
      for (j = 0; j < px.length; j++) { acc += d[j]; if (acc >= pick) break; }
      cents.push(px[Math.min(j, px.length - 1)]);
    }
    var assign = new Array(px.length);
    for (var it = 0; it < 12; it++) {
      var sums = cents.map(function () { return { L: 0, a: 0, b: 0, n: 0 }; });
      px.forEach(function (p, pi) { var best = 0, bd = Infinity; cents.forEach(function (c, ci) { var e = Math.pow(p.L - c.L, 2) + Math.pow(p.a - c.a, 2) + Math.pow(p.b - c.b, 2); if (e < bd) { bd = e; best = ci; } }); assign[pi] = best; var s = sums[best]; s.L += p.L; s.a += p.a; s.b += p.b; s.n++; });
      cents = sums.map(function (s, ci) { return s.n ? { L: s.L / s.n, a: s.a / s.n, b: s.b / s.n, n: s.n } : cents[ci]; });
    }
    return cents.filter(function (c) { return c.n; }).sort(function (a, b) { return b.n - a.n; }).map(function (c) { return { color: hex(oklabToRgb({ L: c.L, a: c.a, b: c.b, alpha: 1 })), share: round(c.n / px.length, 3), L: c.L }; });
  }

  return {
    parse: parse, valid: valid, hex: hex, rgb: rgb, hsl: hsl, oklch: oklch, oklab: oklab, css: css, format: format, withAlpha: withAlpha,
    rgbToHsl: rgbToHsl, hslToRgb: hslToRgb, rgbToHsv: rgbToHsv, hsvToRgb: hsvToRgb, rgbToOklab: rgbToOklab, oklabToRgb: oklabToRgb, toOklch: toOklch, fromOklch: fromOklch,
    luminance: luminance, contrast: contrast, grade: grade, bestText: bestText, over: over, deltaE: deltaE,
    mix: mix, adjust: adjust, harmony: harmony, randomPalette: randomPalette, extractPalette: extractPalette,
    rng: rng, hashSeed: hashSeed, newSeed: newSeed, clamp: clamp, round: round, MOODS: MOODS
  };
});
