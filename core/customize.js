/* Codely — schema-driven visual controls
   analyze(code, selector) reads a component's CSS and returns ONLY the controls that can affect it.
   apply(code, schema, values) returns new code (colour swaps + a scoped "customizations" block). */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyCustomize = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var ACCENT = /#B9F36B|#a3ff12|rgba\((185|163),\s*(243|255),\s*(107|18),/i;
  var INK = /#151719|#0b0f17/i;
  var FONTS = [['', 'Keep original'], ['Inter, system-ui, sans-serif', 'Inter'], ['"Space Grotesk", system-ui, sans-serif', 'Space Grotesk'], ['system-ui, -apple-system, "Segoe UI", sans-serif', 'System UI'], ['Georgia, "Times New Roman", serif', 'Serif'], ['"JetBrains Mono", ui-monospace, monospace', 'Monospace']];

  function rulesFor(css, sel) {
    if (!sel) return '';
    var out = '', re = /([^{}]+)\{([^{}]*)\}/g, m, esc = sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var exact = new RegExp('(^|,)\\s*' + esc + '\\s*(,|$)');
    while ((m = re.exec(css))) if (exact.test(m[1].trim())) out += m[2] + ';';
    return out;
  }
  function decl(block, prop) { var m = block.match(new RegExp('(?:^|[;\\s])' + prop + '\\s*:\\s*([^;]+)')); return m ? m[1].trim() : null; }
  function px(v) { var m = v && v.match(/^(-?\d+(?:\.\d+)?)px$/); return m ? +m[1] : null; }

  /* Name a colour by the job it does (founder feedback: no raw hex labels). */
  var BRAND_NAMES = { '#A78BFA': 'Violet accent', '#F5F5F0': 'Light text', '#FFFFFF': 'White', '#000000': 'Black' };
  function colourRole(css, hex) {
    var re = new RegExp('([a-z-]+)\\s*:[^;{}]*' + hex.replace('#', '\\#'), 'i'), m = css.match(re), p = m ? m[1].toLowerCase() : '';
    var role = /^(background|background-color|background-image)$/.test(p) ? 'Surface' : p === 'color' ? 'Text' : /^border/.test(p) || p === 'outline' ? 'Border' : /shadow/.test(p) ? 'Glow' : /fill|stroke/.test(p) ? 'Icon' : '';
    var named = BRAND_NAMES[hex.toUpperCase()];
    if (named && role && named.toLowerCase().indexOf(role.toLowerCase()) < 0) return named + ' (' + role.toLowerCase() + ')';
    if (named) return named;
    return (role || 'Extra') + ' colour';
  }

  function analyze(code, selector) {
    var css = code.css || '', all = (code.html || '') + css + (code.js || ''), ctrls = [];
    if (ACCENT.test(all)) ctrls.push({ key: 'accent', label: 'Accent colour', type: 'color', value: '#B9F36B', group: 'Colours' });
    if (INK.test(all)) ctrls.push({ key: 'ink', label: 'Dark ink colour', type: 'color', value: '#151719', group: 'Colours' });
    var seen = {}, n = 0;
    (css.match(/#[0-9a-fA-F]{6}\b/g) || []).forEach(function (h) {
      var u = h.toUpperCase();
      if (seen[u] || /^#(B9F36B|A3FF12|151719|0B0F17)$/.test(u) || n >= 4) return;
      seen[u] = 1; n++;
      ctrls.push({ key: 'color:' + u, label: colourRole(css, h), type: 'color', value: u, group: 'Colours', hex: u });
    });
    var block = rulesFor(css, selector), v;
    if (block) {
      if ((v = decl(block, 'background(?:-color)?')) && /^#[0-9a-f]{6}$/i.test(v) && !seen[v.toUpperCase()]) ctrls.push({ key: 'background', label: 'Background', type: 'color', value: v, group: 'Colours' });
      ctrls.push({ key: 'font-family', label: 'Font', type: 'select', options: FONTS, value: '', group: 'Typography' });
      if ((v = px(decl(block, 'font-size')))) ctrls.push({ key: 'font-size', label: 'Font size', type: 'range', min: 10, max: Math.max(72, v * 2), step: 1, unit: 'px', value: v, group: 'Typography' });
      if ((v = decl(block, 'font-weight'))) ctrls.push({ key: 'font-weight', label: 'Font weight', type: 'select', options: [['400', 'Regular'], ['500', 'Medium'], ['600', 'Semibold'], ['700', 'Bold'], ['800', 'Extra bold']], value: /^\d+$/.test(v) ? v : '600', group: 'Typography' });
      if ((v = decl(block, 'text-align'))) ctrls.push({ key: 'text-align', label: 'Text alignment', type: 'select', options: [['left', 'Left'], ['center', 'Centre'], ['right', 'Right']], value: v, group: 'Layout' });
      if (/display\s*:\s*(inline-)?flex/.test(block)) ctrls.push({ key: 'justify-content', label: 'Alignment', type: 'select', options: [['flex-start', 'Start'], ['center', 'Centre'], ['flex-end', 'End'], ['space-between', 'Space between']], value: decl(block, 'justify-content') || 'flex-start', group: 'Layout' });
      if ((v = decl(block, 'padding'))) { var p = px(v.split(/\s+/)[0]); if (p !== null) ctrls.push({ key: 'padding', label: 'Padding', type: 'range', min: 0, max: Math.max(64, p * 2), step: 1, unit: 'px', value: p, group: 'Spacing', original: v }); }
      if ((v = decl(block, 'gap')) && px(v) !== null) ctrls.push({ key: 'gap', label: 'Gap', type: 'range', min: 0, max: Math.max(48, px(v) * 2), step: 1, unit: 'px', value: px(v), group: 'Spacing' });
      if ((v = px(decl(block, 'max-width'))) && v > 120) ctrls.push({ key: 'max-width', label: 'Container width', type: 'range', min: 200, max: Math.max(1400, v), step: 10, unit: 'px', value: v, group: 'Layout' });
      if ((v = px(decl(block, 'border-radius'))) !== null && v < 999) ctrls.push({ key: 'border-radius', label: 'Border radius', type: 'range', min: 0, max: Math.max(40, v * 2), step: 1, unit: 'px', value: v, group: 'Shape' });
      var b = decl(block, 'border(?:-width)?'), bw = b && b.match(/(\d+(?:\.\d+)?)px/);
      if (bw) ctrls.push({ key: 'border-width', label: 'Border width', type: 'range', min: 0, max: 8, step: 1, unit: 'px', value: +bw[1], group: 'Shape' });
      if (decl(block, 'box-shadow')) ctrls.push({ key: 'box-shadow', label: 'Shadow', type: 'select', options: [['', 'Original'], ['none', 'None'], ['0 4px 14px rgba(0,0,0,.25)', 'Soft'], ['0 18px 40px rgba(0,0,0,.45)', 'Strong']], value: '', group: 'Shape' });
    }
    if (/animation\s*:|animation-duration/.test(css)) {
      ctrls.push({ key: 'anim-speed', label: 'Animation duration', type: 'range', min: 0.25, max: 3, step: 0.05, unit: '×', value: 1, group: 'Motion' });
      ctrls.push({ key: 'anim-delay', label: 'Animation delay', type: 'range', min: 0, max: 3, step: 0.1, unit: 's', value: 0, group: 'Motion' });
      ctrls.push({ key: 'anim-play', label: 'Animation', type: 'select', options: [['running', 'Playing'], ['paused', 'Paused']], value: 'running', group: 'Motion' });
    }
    if (/transition\s*:|transition-duration/.test(css)) ctrls.push({ key: 'trans-speed', label: /:hover/.test(css) ? 'Hover transition speed' : 'Transition speed', type: 'range', min: 0, max: 3, step: 0.05, unit: '×', value: 1, group: 'Motion' });
    return ctrls;
  }

  function scaleTimes(css, propRe, f) {
    return css.replace(propRe, function (m) { return m.replace(/(\d*\.?\d+)(ms|s)\b/g, function (x, n, u) { var v = +n * f; return (u === 'ms' ? Math.round(v) : Math.round(v * 1000) / 1000) + u; }); });
  }
  function hexToRgb(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }

  function apply(code, schema, values, selector) {
    var html = code.html || '', css = code.css || '', js = code.js || '';
    function swapAll(re, to) { html = html.replace(re, to); css = css.replace(re, to); js = js.replace(re, to); }
    var over = [];
    schema.forEach(function (c) {
      var v = values[c.key];
      if (v === undefined || v === c.value && c.key !== 'accent' && c.key !== 'ink') return;
      if (c.key === 'accent' && v && v.toUpperCase() !== '#B9F36B') {
        var rgb = hexToRgb(v);
        swapAll(/#B9F36B|#a3ff12/gi, v);
        swapAll(/rgba\((185|163),\s*(243|255),\s*(107|18),\s*([^)]+)\)/gi, function (m, a, b, d, al) { return 'rgba(' + rgb.join(',') + ',' + al + ')'; });
      } else if (c.key === 'ink' && v && v.toUpperCase() !== '#151719') swapAll(/#151719|#0b0f17/gi, v);
      else if (c.key.indexOf('color:') === 0) swapAll(new RegExp(c.value.replace('#', '#'), 'gi'), v);
      else if (c.key === 'anim-speed' && +v !== 1) css = scaleTimes(css, /animation(?:-duration)?\s*:[^;}]*/g, +v);
      else if (c.key === 'trans-speed' && +v !== 1) css = scaleTimes(css, /transition(?:-duration)?\s*:[^;}]*/g, +v);
      else if (c.key === 'anim-delay' && +v > 0) over.push([selector + ', ' + selector + ' *', 'animation-delay:' + v + 's']);
      else if (c.key === 'anim-play' && v === 'paused') over.push([selector + ', ' + selector + ' *, ' + selector + '::before, ' + selector + '::after', 'animation-play-state:paused']);
      else if (c.key === 'border-width') over.push([selector, 'border-width:' + v + 'px']);
      else if (c.key === 'font-family') { if (v) over.push([selector, 'font-family:' + v]); }
      else if (c.key === 'box-shadow') { if (v) over.push([selector, 'box-shadow:' + v]); }
      else if (c.unit === 'px') over.push([selector, c.key + ':' + v + 'px']);
      else if (c.type === 'color' || c.type === 'select') over.push([selector, c.key + ':' + v]);
    });
    if (over.length && selector) css += '\n\n/* Codely customizations */\n' + over.map(function (o) { return o[0] + ' { ' + o[1] + '; }'; }).join('\n') + '\n';
    return { html: html, css: css, js: js };
  }
  return { analyze: analyze, apply: apply, rulesFor: rulesFor };
});
