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
  function withoutReducedMotion(css) {
    var source = String(css || ''), lower = source.toLowerCase(), from = 0, out = '';
    while (from < source.length) {
      var media = lower.indexOf('@media', from);
      if (media < 0) { out += source.slice(from); break; }
      var open = source.indexOf('{', media);
      if (open < 0) { out += source.slice(from); break; }
      if (lower.slice(media, open).indexOf('prefers-reduced-motion') < 0) { out += source.slice(from, open + 1); from = open + 1; continue; }
      var depth = 1, cursor = open + 1;
      while (cursor < source.length && depth) { if (source[cursor] === '{') depth++; else if (source[cursor] === '}') depth--; cursor++; }
      out += source.slice(from, media); from = cursor;
    }
    return out;
  }

  function analyze(code, selector) {
    var css = code.css || '', activeCss = withoutReducedMotion(css), all = (code.html || '') + css + (code.js || ''), ctrls = [];
    if (ACCENT.test(all)) ctrls.push({ key: 'accent', label: 'Accent colour', type: 'color', value: '#B9F36B', group: 'Colours' });
    if (INK.test(all)) ctrls.push({ key: 'ink', label: 'Dark ink colour', type: 'color', value: '#151719', group: 'Colours' });
    var seen = {}, n = 0;
    (css.match(/#[0-9a-fA-F]{6}\b/g) || []).forEach(function (h) {
      var u = h.toUpperCase();
      if (seen[u] || /^#(B9F36B|A3FF12|151719|0B0F17)$/.test(u) || n >= 4) return;
      seen[u] = 1; n++;
      ctrls.push({ key: 'color:' + u, label: 'Colour ' + u, type: 'color', value: u, group: 'Colours' });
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
    if (/animation\s*:|animation-duration/.test(activeCss)) {
      ctrls.push({ key: 'anim-speed', label: 'Animation duration', type: 'range', min: 0.25, max: 3, step: 0.05, unit: '×', value: 1, group: 'Motion' });
      ctrls.push({ key: 'anim-delay', label: 'Animation delay', type: 'range', min: 0, max: 3, step: 0.1, unit: 's', value: 0, group: 'Motion' });
      ctrls.push({ key: 'anim-play', label: 'Animation', type: 'select', options: [['running', 'Playing'], ['paused', 'Paused']], value: 'running', group: 'Motion' });
    }
    if (/transition\s*:|transition-duration/.test(activeCss)) ctrls.push({ key: 'trans-speed', label: /:hover/.test(activeCss) ? 'Hover transition speed' : 'Transition speed', type: 'range', min: 0, max: 3, step: 0.05, unit: '×', value: 1, group: 'Motion' });
    return ctrls;
  }

  function scaleTimes(css, propRe, f) {
    return css.replace(propRe, function (m) { return m.replace(/(\d*\.?\d+)(ms|s)\b/g, function (x, n, u) { var v = +n * f; return (u === 'ms' ? Math.round(v) : Math.round(v * 1000) / 1000) + u; }); });
  }
  function hexToRgb(h) { var n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function motionRuntime(speed, delay, paused) {
    var cfg = JSON.stringify({ speed: speed, delay: delay, paused: paused });
    return '\n\n/* Codely motion customization: applies to CSS animations in preview and export. */\n' +
      ';(function(){"use strict";var cfg=' + cfg + ',seen=new WeakSet(),targets=new WeakMap(),queued=false;' +
      'var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;' +
      'if(reduced){cfg.speed=1;cfg.delay=0;}' +
      'function apply(){queued=false;var list=document.getAnimations?document.getAnimations():[],occurrences=new WeakMap();' +
      'list.forEach(function(a){if(!a.effect||!a.effect.getTiming||!a.effect.updateTiming)return;' +
      'var target=a.effect.target,base=(a.animationName||"")+(a.effect.pseudoElement||""),index=0,mark,used,state,t=a.effect.getTiming(),next={};' +
      'if(target){used=occurrences.get(target)||{};index=used[base]||0;used[base]=index+1;occurrences.set(target,used);mark=base+"@"+index;used=targets.get(target);if(!used){used={};targets.set(target,used);}state=used[mark];if(state&&t.duration===state.duration&&t.delay===state.delay&&(!cfg.paused||a.playState==="paused"))return;}else{if(seen.has(a))return;seen.add(a);}' +
      'if(cfg.speed!==1&&typeof t.duration==="number")next.duration=t.duration*cfg.speed;' +
      'if(cfg.delay&&typeof t.delay==="number")next.delay=t.delay+(cfg.delay*1000);' +
      'if(Object.keys(next).length)a.effect.updateTiming(next);if(cfg.paused&&a.pause)a.pause();if(target)used[mark]={duration:next.duration===undefined?t.duration:next.duration,delay:next.delay===undefined?t.delay:next.delay};});}' +
      'function schedule(){if(queued)return;queued=true;(window.requestAnimationFrame||function(fn){setTimeout(fn,0);})(apply);}' +
      'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",schedule,{once:true});else schedule();' +
      'document.addEventListener("animationstart",schedule,true);' +
      'if(window.MutationObserver&&document.documentElement)new MutationObserver(schedule).observe(document.documentElement,{attributes:true,childList:true,subtree:true});' +
      '})();';
  }

  function apply(code, schema, values, selector) {
    var html = code.html || '', css = code.css || '', js = code.js || '', tailwind = code.tailwind || '';
    function swapAll(re, to) { html = html.replace(re, to); css = css.replace(re, to); js = js.replace(re, to); tailwind = tailwind.replace(re, to); }
    var over = [], motion = { speed: 1, delay: 0, paused: false };
    schema.forEach(function (c) {
      var v = values[c.key];
      if (v === undefined || v === c.value && c.key !== 'accent' && c.key !== 'ink') return;
      /* Accent and ink are colour swaps only. At their default value they must not
         fall through to the generic branch below, which would emit invalid
         "accent:" / "ink:" declarations into every exported stylesheet. */
      if (c.key === 'accent') {
        if (v && v.toUpperCase() !== '#B9F36B') {
          var rgb = hexToRgb(v);
          swapAll(/#B9F36B|#a3ff12/gi, v);
          swapAll(/rgba\((185|163),\s*(243|255),\s*(107|18),\s*([^)]+)\)/gi, function (m, a, b, d, al) { return 'rgba(' + rgb.join(',') + ',' + al + ')'; });
        }
      } else if (c.key === 'ink') { if (v && v.toUpperCase() !== '#151719') swapAll(/#151719|#0b0f17/gi, v); }
      else if (c.key.indexOf('color:') === 0) swapAll(new RegExp(c.value.replace('#', '#'), 'gi'), v);
      else if (c.key === 'anim-speed' && +v !== 1) motion.speed = isFinite(+v) && +v > 0 ? +v : 1;
      else if (c.key === 'trans-speed' && +v !== 1) css = scaleTimes(css, /transition(?:-duration)?\s*:[^;}]*/g, +v);
      else if (c.key === 'anim-delay' && +v > 0) motion.delay = isFinite(+v) ? +v : 0;
      else if (c.key === 'anim-play' && v === 'paused') motion.paused = true;
      else if (c.key === 'border-width') over.push([selector, 'border-width:' + v + 'px']);
      else if (c.key === 'font-family') { if (v) over.push([selector, 'font-family:' + v]); }
      else if (c.key === 'box-shadow') { if (v) over.push([selector, 'box-shadow:' + v]); }
      else if (c.unit === 'px') over.push([selector, c.key + ':' + v + 'px']);
      else if (c.type === 'color' || c.type === 'select') over.push([selector, c.key + ':' + v]);
    });
    if (over.length && selector) css += '\n\n/* Codely customizations */\n' + over.map(function (o) { return o[0] + ' { ' + o[1] + '; }'; }).join('\n') + '\n';
    if (motion.speed !== 1 || motion.delay > 0 || motion.paused) js += motionRuntime(motion.speed, motion.delay, motion.paused);
    return { html: html, css: css, js: js, tailwind: tailwind };
  }
  return { analyze: analyze, apply: apply, rulesFor: rulesFor };
});
