'use strict';
/*
 * Functions evaluated inside the browser by the Automated Quality Engine.
 * They must be self-contained (Playwright serialises them).
 *
 * prepareInApp(ids) runs in a signed-in Codely page and uses the app's own
 * modules (CX.reg, CodelyCustomize, CodelySandbox, CodelyConvert, CX.exportZip,
 * CodelyZip) so the engine tests the real code paths, not a re-implementation.
 *
 * measureRender(opts) runs in a page whose content is a component document.
 */

function prepareInApp(ids) {
  /* eslint-disable no-undef */
  function alt(c) {
    if (c.type === 'color') return String(c.value).toUpperCase() === '#3D8BFF' ? '#FF5A5F' : '#3D8BFF';
    if (c.type === 'range') { var v = +c.value; return v !== +c.max ? +c.max : +c.min; }
    if (c.type === 'select') { var o = (c.options || []).filter(function (x) { return x[0] !== c.value; })[0]; return o ? o[0] : c.value; }
    return c.value;
  }
  function countRules(css) {
    try { var s = new CSSStyleSheet(); s.replaceSync(String(css || '').replace(/@import[^;]+;/g, '')); return s.cssRules.length; } catch (e) { return -1; }
  }
  function topLevelBlocks(css) {
    var s = String(css || '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, '""');
    var depth = 0, n = 0, start = 0;
    /* A top-level rule whose selector targets another engine's vendor pseudo (::-moz-range-thumb,
       :-ms-input-placeholder) is valid cross-browser CSS that Chromium drops by design; it is not
       counted, so only genuinely invalid rules make css-valid fail. */
    var vendor = /::?-(moz|ms)-/;
    for (var i = 0; i < s.length; i++) {
      if (s[i] === '{') { if (depth === 0 && !vendor.test(s.slice(start, i))) n++; depth++; }
      else if (s[i] === '}') { depth = Math.max(0, depth - 1); if (depth === 0) start = i + 1; }
      else if (s[i] === ';' && depth === 0) start = i + 1;
    }
    /* @charset/@layer/@namespace statements without blocks. @import is not counted: countRules()
       strips @import before parsing, so counting it here reported every @import as a dropped rule. */
    return n + (s.match(/@(charset|layer|namespace)[^;{]*;/g) || []).length;
  }
  function b64(u8) { var s = ''; for (var i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); }

  var out = [];
  ids.forEach(function (id) {
    var rec = CX.reg.byId[id];
    if (!rec) { out.push({ id: id, found: false }); return; }
    var r = { id: id, found: true, name: rec.name, layout: rec.layout, selector: rec.selector || '' };
    try {
      var base0 = { html: rec.code.html, css: rec.code.css, js: rec.code.js };
      var schema = CodelyCustomize.analyze(rec.code, rec.selector);
      var values = {}; schema.forEach(function (c) { values[c.key] = c.value; });
      var base = CodelyCustomize.apply(base0, schema, values, rec.selector); base.tailwind = rec.code.tailwind;
      var prev = CX.codeFor(rec, base);
      r.previewDoc = CodelySandbox.buildDoc({ html: prev.html, css: prev.css, js: prev.js, layout: rec.layout, theme: 'dark' }).doc;
      r.css = { source: topLevelBlocks(prev.css), parsed: countRules(prev.css) };
      var exp = CodelyConvert.build('html', CX.fmt(CX.exportCode(rec, base)));
      r.exportFiles = exp.files;
      r.controls = schema.map(function (c) {
        var vals = Object.assign({}, values); var v = alt(c); vals[c.key] = v;
        var o = CodelyCustomize.apply(base0, schema, vals, rec.selector);
        var changed = o.css !== base.css || o.html !== base.html || o.js !== base.js;
        var parsed = countRules(o.css);
        return { key: c.key, type: c.type, from: c.value, to: v, changed: changed, parsedRules: parsed, baseRules: r.css.parsed };
      });
      /* ZIP parity: customise (accent if present, else the first control that changes
         the code), export through the real CX.exportZip, capture the files. */
      var pick = schema.filter(function (c) { return c.key === 'accent'; })[0] || schema.filter(function (c, i) { return r.controls[i].changed; })[0];
      var cvals = Object.assign({}, values); if (pick) cvals[pick.key] = alt(pick);
      var custom = CodelyCustomize.apply(base0, schema, cvals, rec.selector); custom.tailwind = rec.code.tailwind;
      var captured = null, baseline = null, realDl = CX.downloadZip;
      CX.downloadZip = function (name, files) { captured = { name: name, files: files }; };
      try {
        CX.exportZip(CX.exportCode(rec, base), CodelyConvert.formats(rec), rec.accessibility); baseline = captured; captured = null;
        CX.exportZip(CX.exportCode(rec, custom), CodelyConvert.formats(rec), rec.accessibility);
      } finally { CX.downloadZip = realDl; }
      r.baselineZip = baseline ? { name: baseline.name, base64: b64(CodelyZip.create(baseline.files)), expectedHtmlFiles: exp.files, formats: CodelyConvert.formats(rec) } : null;
      var expected = CodelyConvert.build('html', CX.fmt(CX.exportCode(rec, custom))).files;
      r.zip = captured ? { name: captured.name, base64: b64(CodelyZip.create(captured.files)), control: pick ? { key: pick.key, to: cvals[pick.key] } : null, expectedHtmlFiles: expected, formats: CodelyConvert.formats(rec) } : null;
    } catch (e) { r.prepareError = String(e && e.stack || e).slice(0, 600); }
    out.push(r);
  });
  return out;
}

function measureRender(opts) {
  var vw = document.documentElement.clientWidth;
  var res = { vw: vw };
  var de = document.documentElement, body = document.body;
  res.scrollWidth = Math.max(de.scrollWidth, body ? body.scrollWidth : 0);
  res.overflowX = res.scrollWidth > vw + 1;
  var all = body ? body.querySelectorAll('*') : [];
  var offenders = [], maxArea = 0;
  function describe(el) { return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : ''); }
  function hiddenByAncestor(el) { for (var p = el; p && p !== body; p = p.parentElement) { var cs = getComputedStyle(p); if (cs.overflowX === 'hidden' || cs.overflowX === 'clip' || cs.overflow === 'hidden') return p !== el; } return false; }
  for (var i = 0; i < all.length; i++) {
    var el = all[i];
    if (/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(el.tagName)) continue;
    var r = el.getBoundingClientRect();
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    var area = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0)) * Math.max(0, r.height);
    if (area > maxArea) maxArea = area;
    if (res.overflowX && r.right > vw + 1 && cs.position !== 'fixed' && !hiddenByAncestor(el) && offenders.length < 3) offenders.push({ el: describe(el), right: Math.round(r.right) });
  }
  res.offenders = offenders;
  var root = (opts.selector && (function () { try { return document.querySelector(opts.selector); } catch (e) { return null; } })()) || (body && body.firstElementChild);
  while (root && /^(SCRIPT|STYLE)$/.test(root.tagName)) root = root.nextElementSibling;
  if (root) { var rr = root.getBoundingClientRect(); res.root = { el: describe(root), w: Math.round(rr.width), h: Math.round(rr.height) }; }
  res.maxVisibleArea = Math.round(maxArea);

  if (opts.contrast) {
    var low = [], sampled = 0;
    function parse(c) { var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(/[\s,\/]+/).filter(Boolean).map(parseFloat); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
    function lum(c) { var a = [c[0], c[1], c[2]].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2]; }
    /* Effective background behind a text element (Phase 11.1). The old walk used DOM ancestors only, so a label
       painted over a sibling layer (sliding tab indicator, badge chip) or positioned outside its coloured parent
       was measured against the wrong colour. Now the background is resolved by paint order at points inside the
       text's own line boxes: every element under the text at that point (document.elementsFromPoint, with hit
       testing forced on so pointer-events:none layers count) is composited bottom-up with its alpha and
       opacity. A gradient layer resolves to its worst colour stop only when every stop is solid; images,
       filters, blend modes, backdrop filters or unresolved gradients make the sample indeterminate, which is
       reported and never counted as a pass. Returns {bgs:[colour per point]} or {indeterminate:reason}. */
    function over(top, a, under) { return [top[0] * a + under[0] * (1 - a), top[1] * a + under[1] * (1 - a), top[2] * a + under[2] * (1 - a), 1]; }
    function opacityOf(el) { var o = 1; for (var q = el; q && q.nodeType === 1; q = q.parentElement) o *= +getComputedStyle(q).opacity; return o; }
    function stops(img) {
      if (!/^(repeating-)?(linear|radial|conic)-gradient\(/.test(img) || /url\(/.test(img) || img.indexOf('gradient(') !== img.lastIndexOf('gradient(')) return null;
      var cs = img.match(/rgba?\([^)]+\)/g); if (!cs || cs.length < 2) return null;
      var out = cs.map(parse); return out.some(function (c) { return !c || c[3] < 0.99; }) ? null : out;
    }
    function layersAt(x, y, t) {
      var stack = document.elementsFromPoint(x, y), i = stack.indexOf(t);
      if (i < 0) { for (i = 0; i < stack.length && !t.contains(stack[i]); i++); if (i === stack.length) return null; }
      return stack.slice(i).reverse(); /* bottom (html) first, text element last */
    }
    function bgAt(x, y, t) {
      var layers = layersAt(x, y, t); if (!layers) return { indeterminate: 'text not hit-testable' };
      var canvas = parse(getComputedStyle(document.documentElement).backgroundColor);
      var acc = [[255, 255, 255, 1]]; /* a set of candidate colours: more than one only after a resolved gradient */
      if (canvas && canvas[3] > 0.05) acc = acc.map(function (u) { return over(canvas, canvas[3], u); });
      /* composite one painted box (element or pseudo-element) onto acc; returns a reason when it cannot be resolved */
      function paint(cs, op, what) {
        if (cs.filter !== 'none' || cs.mixBlendMode !== 'normal' || (cs.backdropFilter && cs.backdropFilter !== 'none')) return 'filter or blend on ' + what;
        if (cs.backgroundImage && cs.backgroundImage !== 'none') {
          if (op <= 0.01) return null;
          var st = stops(cs.backgroundImage); if (!st || op < 0.99) return 'image or translucent gradient on ' + what;
          acc = st; return null;
        }
        var c = parse(cs.backgroundColor); if (!c || c[3] * op <= 0.01) return null;
        acc = acc.map(function (u) { return over(c, c[3] * op, u); }); return null;
      }
      /* Absolutely positioned ::before/::after boxes are not returned by elementsFromPoint. Their used offsets
         are in px, so their box is rebuilt from the host's padding box. One with z-index < 0 paints under the text
         and is composited; a visible one at z-index >= 0 over the sample point may cover the glyphs, so the
         sample is indeterminate rather than guessed. */
      function pseudoAt(e, which, op) {
        var ps = getComputedStyle(e, which);
        if (ps.content === 'none' || ps.content === 'normal' || ps.display === 'none' || ps.visibility === 'hidden' || !/^(absolute|fixed)$/.test(ps.position)) return null;
        var bgc = parse(ps.backgroundColor), vis = (ps.backgroundImage && ps.backgroundImage !== 'none') || (bgc && bgc[3] > 0.01);
        var pop = op * +ps.opacity; if (!vis || pop <= 0.01) return null;
        var hr = e.getBoundingClientRect(), hcs = getComputedStyle(e), ox = ps.position === 'fixed' ? 0 : hr.left + parseFloat(hcs.borderLeftWidth), oy = ps.position === 'fixed' ? 0 : hr.top + parseFloat(hcs.borderTopWidth);
        var L = ox + parseFloat(ps.left), T = oy + parseFloat(ps.top), W = parseFloat(ps.width), H = parseFloat(ps.height);
        if (!(W > 0 && H > 0) || isNaN(L) || isNaN(T) || x < L || x > L + W || y < T || y > T + H) return null;
        if (!(parseInt(ps.zIndex, 10) < 0)) return 'pseudo-element ' + which + ' of ' + describe(e) + ' may cover the text';
        return paint(ps, pop, describe(e) + which);
      }
      for (var li = 0; li < layers.length; li++) {
        var e = layers[li]; if (e === document.documentElement) continue;
        var op = opacityOf(e), why = paint(getComputedStyle(e), op, describe(e));
        if (!why) why = pseudoAt(e, '::before', op);
        if (!why) why = pseudoAt(e, '::after', op);
        if (why) return { indeterminate: why };
      }
      return { bgs: acc };
    }
    function textPoints(t) {
      var pts = [], range = document.createRange();
      for (var k = 0; k < t.childNodes.length && pts.length < 3; k++) {
        var n = t.childNodes[k]; if (n.nodeType !== 3 || !n.nodeValue.trim()) continue;
        range.selectNodeContents(n); var rects = range.getClientRects();
        for (var q = 0; q < rects.length && pts.length < 3; q++) { var rc = rects[q]; if (rc.width < 1 || rc.height < 1) continue;
          var cy = rc.top + rc.height / 2; [0.5, 0.15, 0.85].forEach(function (f) { var x = rc.left + rc.width * f; if (pts.length < 3 && x >= 0 && x < innerWidth && cy >= 0 && cy < innerHeight) pts.push([x, cy]); }); }
      }
      return pts;
    }
    var indeterminate = [], hitStyle = document.createElement('style');
    hitStyle.textContent = '*,*::before,*::after{pointer-events:auto!important}';
    document.head.appendChild(hitStyle);
    for (var j = 0; j < all.length && sampled < 80; j++) {
      var t = all[j];
      var direct = false; for (var k = 0; k < t.childNodes.length; k++) if (t.childNodes[k].nodeType === 3 && t.childNodes[k].nodeValue.trim().length > 1) { direct = true; break; }
      if (!direct) continue;
      var tcs = getComputedStyle(t);
      if (tcs.display === 'none' || tcs.visibility === 'hidden' || +tcs.opacity < 0.99) continue;
      var tr = t.getBoundingClientRect(); if (tr.width < 2 || tr.height < 2) continue;
      if (tcs.webkitTextFillColor && /rgba\(0, 0, 0, 0\)|transparent/.test(tcs.webkitTextFillColor)) continue; /* gradient text */
      if (tcs.textShadow && tcs.textShadow !== 'none') continue;
      var fg0 = parse(tcs.color); if (!fg0) continue;
      var pts = textPoints(t); if (!pts.length) continue;
      /* the text's own background is behind its glyphs, so it is a layer like any other (t is last in the stack) */
      var worst = Infinity, why = null;
      for (var pi = 0; pi < pts.length; pi++) {
        var b = bgAt(pts[pi][0], pts[pi][1], t); if (b.indeterminate) { why = b.indeterminate; break; }
        b.bgs.forEach(function (bg) {
          var fg = fg0[3] < 0.99 ? over(fg0, fg0[3], bg) : fg0;
          var L1 = lum(fg), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
          if (ratio < worst) worst = ratio;
        });
      }
      if (why) { indeterminate.push({ el: describe(t), reason: why }); continue; }
      sampled++;
      if (worst < opts.contrastMin) low.push({ el: describe(t), text: t.textContent.trim().slice(0, 40), ratio: Math.round(worst * 100) / 100 });
    }
    hitStyle.remove();
    res.contrast = { sampled: sampled, low: low.slice(0, 5), lowCount: low.length, indeterminate: indeterminate.slice(0, 5), indeterminateCount: indeterminate.length };
  }
  if (opts.motion) {
    var anims = document.getAnimations ? document.getAnimations() : [];
    var running = anims.filter(function (a) { return a.playState === 'running'; });
    var infinite = running.filter(function (a) { var t = a.effect && a.effect.getComputedTiming ? a.effect.getComputedTiming() : {}; return t.iterations === Infinity || (t.endTime || 0) > 5000; });
    res.motion = { animations: anims.length, running: running.length, longOrInfinite: infinite.length };
  }
  return res;
}

module.exports = { prepareInApp, measureRender };
