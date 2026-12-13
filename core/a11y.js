/* Codely — accessibility checker
   audit(document, window) runs INSIDE the sandboxed preview (it is injected as source text), so it never
   touches Codely's own page. Results go back to the parent with postMessage.
   Automated checks find only some problems: they never prove a component is fully accessible. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyA11y = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /* NOTE: audit must stay self-contained (no outer variables): it is serialised with toString(). */
  function audit(doc, win) {
    var out = [], seen = {};
    var ROLES = 'alert alertdialog application article banner blockquote button caption cell checkbox code columnheader combobox complementary contentinfo definition deletion dialog directory document emphasis feed figure form generic grid gridcell group heading img insertion link list listbox listitem log main marquee math menu menubar menuitem menuitemcheckbox menuitemradio meter navigation none note option paragraph presentation progressbar radio radiogroup region row rowgroup rowheader scrollbar search searchbox separator slider spinbutton status strong subscript superscript switch tab table tablist tabpanel term textbox time timer toolbar tooltip tree treegrid treeitem'.split(' ');
    var ARIA = 'activedescendant atomic autocomplete busy checked colcount colindex colspan controls current describedby description details disabled errormessage expanded flowto haspopup hidden invalid keyshortcuts label labelledby level live modal multiline multiselectable orientation owns placeholder posinset pressed readonly relevant required roledescription rowcount rowindex rowspan selected setsize sort valuemax valuemin valuenow valuetext'.split(' ');
    function sel(el) {
      if (!el || !el.tagName) return '';
      var s = el.tagName.toLowerCase();
      if (el.id) return s + '#' + el.id;
      var c = (el.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean).slice(0, 2);
      return s + (c.length ? '.' + c.join('.') : '');
    }
    function snip(el) { var h = el.outerHTML || ''; return h.length > 140 ? h.slice(0, 137) + '...' : h; }
    function add(id, impact, el, message, help) {
      var key = id + '|' + sel(el);
      if (seen[key]) { seen[key].count++; return; }
      var f = { id: id, impact: impact, selector: sel(el), snippet: el ? snip(el) : '', message: message, help: help, count: 1 };
      seen[key] = f; out.push(f);
    }
    function visible(el) {
      var cs = win.getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
      var r = el.getBoundingClientRect();
      return r.width > 0 || r.height > 0;
    }
    function textOf(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim(); }
    function labelledByText(el) {
      var ids = (el.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean);
      return ids.map(function (i) { var t = doc.getElementById(i); return t ? textOf(t) : ''; }).join(' ').trim();
    }
    function accName(el) {
      if (el.getAttribute('aria-labelledby')) { var lb = labelledByText(el); if (lb) return lb; }
      var al = (el.getAttribute('aria-label') || '').trim(); if (al) return al;
      var t = textOf(el); if (t) return t;
      var imgs = el.querySelectorAll('img[alt]'); for (var i = 0; i < imgs.length; i++) if (imgs[i].getAttribute('alt').trim()) return imgs[i].getAttribute('alt');
      var st = el.querySelector('svg title'); if (st && textOf(st)) return textOf(st);
      if (el.tagName === 'INPUT' && /^(submit|button|reset)$/i.test(el.type) && el.value) return el.value;
      return (el.getAttribute('title') || '').trim();
    }
    function isFocusable(el) {
      if (el.hasAttribute('disabled')) return false;
      var t = el.tagName;
      if (t === 'A' && el.hasAttribute('href')) return true;
      if (/^(BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY|IFRAME)$/.test(t)) return !(t === 'INPUT' && el.type === 'hidden');
      var ti = el.getAttribute('tabindex');
      return ti !== null && +ti >= 0 || el.isContentEditable;
    }

    /* 1. images */
    [].forEach.call(doc.querySelectorAll('img'), function (img) {
      if (!img.hasAttribute('alt')) add('image-alt', 'critical', img, 'Image has no alt attribute.', 'Add alt="what the image shows", or alt="" if it is purely decorative.');
    });
    [].forEach.call(doc.querySelectorAll('svg[role="img"]'), function (s) {
      if (!accName(s)) add('svg-img-name', 'serious', s, 'SVG with role="img" has no accessible name.', 'Add aria-label to the <svg> or a <title> element as its first child.');
    });

    /* 2. names for buttons and links */
    [].forEach.call(doc.querySelectorAll('button, a[href], [role="button"], [role="link"], input[type="submit"], input[type="button"], input[type="image"]'), function (el) {
      if (!visible(el)) return;
      if (!accName(el)) add('control-name', 'critical', el, (el.tagName === 'A' ? 'Link' : 'Button') + ' has no accessible name.', 'Give it visible text, or an aria-label that says what it does (for example aria-label="Close").');
    });

    /* 3. form labels */
    [].forEach.call(doc.querySelectorAll('input, select, textarea'), function (el) {
      var type = (el.getAttribute('type') || 'text').toLowerCase();
      if (/^(hidden|submit|button|reset|image)$/.test(type)) return;
      var labelled = (el.id && doc.querySelector('label[for="' + el.id.replace(/"/g, '\\"') + '"]')) || el.closest('label') || el.getAttribute('aria-label') || labelledByText(el) || el.getAttribute('title');
      if (!labelled) {
        if (el.getAttribute('placeholder')) add('label-placeholder', 'serious', el, 'Field relies on a placeholder instead of a label.', 'Placeholders disappear while typing and are not reliably announced. Add a <label for="..."> (it can be visually hidden) or aria-label.');
        else add('label', 'critical', el, 'Form field has no label.', 'Add a <label for="field-id"> or wrap the field in a <label>.');
      }
    });

    /* 4. contrast */
    function parse(c) { var m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) return null; var p = m[1].split(/[,\s/]+/).filter(Boolean).map(parseFloat); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
    function lum(c) { return [c.r, c.g, c.b].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0); }
    function blend(top, bot) { var a = top.a; return { r: top.r * a + bot.r * (1 - a), g: top.g * a + bot.g * (1 - a), b: top.b * a + bot.b * (1 - a), a: 1 }; }
    function bgOf(el) {
      var layers = [];
      for (var n = el; n && n.nodeType === 1; n = n.parentElement) {
        var cs = win.getComputedStyle(n);
        if (cs.backgroundImage && cs.backgroundImage !== 'none') return { image: true };
        var b = parse(cs.backgroundColor);
        if (b && b.a > 0) { layers.push(b); if (b.a >= 1) break; }
      }
      var base = { r: 255, g: 255, b: 255, a: 1 };
      for (var i = layers.length - 1; i >= 0; i--) base = blend(layers[i], base);
      return base;
    }
    var checked = 0, needsReview = 0;
    var all = doc.body ? doc.body.querySelectorAll('*') : [];
    for (var i = 0; i < all.length && checked < 300; i++) {
      var el = all[i];
      if (/^(SCRIPT|STYLE|SVG|PATH|NOSCRIPT|OPTION)$/i.test(el.tagName)) continue;
      var direct = [].some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); });
      if (!direct || !visible(el)) continue;
      checked++;
      var cs = win.getComputedStyle(el), fg = parse(cs.color);
      if (!fg || parseFloat(cs.opacity) === 0) continue;
      if (cs.webkitTextFillColor && /rgba\(0, 0, 0, 0\)|transparent/.test(cs.webkitTextFillColor)) { needsReview++; continue; }
      var bg = bgOf(el);
      if (bg.image) { needsReview++; continue; }
      var f = blend(fg, bg), L1 = lum(f), L2 = lum(bg), ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
      var size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700, large = size >= 24 || (bold && size >= 18.66);
      var need = large ? 3 : 4.5;
      if (ratio < need) add('color-contrast', ratio < need - 1.5 ? 'serious' : 'moderate', el, 'Text contrast is ' + ratio.toFixed(2) + ':1 (needs ' + need + ':1).', 'Darken or lighten the text or its background until the ratio reaches ' + need + ':1. "' + textOf(el).slice(0, 40) + '"');
    }
    if (needsReview) out.push({ id: 'contrast-review', impact: 'minor', selector: '', snippet: '', count: needsReview, message: needsReview + ' text element(s) sit on gradients, images or clipped text, so contrast could not be measured.', help: 'Check these by eye or with a colour picker in the preview.' });

    /* 5. headings */
    var last = 0, h1 = 0;
    [].forEach.call(doc.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]'), function (h) {
      var lvl = h.getAttribute('aria-level') ? +h.getAttribute('aria-level') : +h.tagName.charAt(1) || 2;
      if (lvl === 1) h1++;
      if (last && lvl > last + 1) add('heading-order', 'moderate', h, 'Heading jumps from h' + last + ' to h' + lvl + '.', 'Use heading levels in order (h2 after h1, h3 after h2) so screen-reader users can navigate the outline. Style with CSS instead of picking a level for its size.');
      if (!textOf(h)) add('empty-heading', 'serious', h, 'Heading is empty.', 'Put text in the heading or remove it.');
      last = lvl;
    });
    if (h1 > 1) out.push({ id: 'multiple-h1', impact: 'minor', selector: 'h1', snippet: '', count: h1, message: 'There are ' + h1 + ' h1 headings.', help: 'A page normally has one h1. When pasting this component into a page that already has an h1, change it to h2.' });

    /* 6. keyboard access */
    [].forEach.call(doc.querySelectorAll('[onclick]'), function (el) {
      if (!isFocusable(el)) add('click-no-keyboard', 'serious', el, 'Clickable element cannot be reached with the keyboard.', 'Use a <button type="button"> instead of a ' + el.tagName.toLowerCase() + ', or add tabindex="0", role="button" and an Enter/Space key handler.');
    });
    [].forEach.call(doc.querySelectorAll('[role="button"],[role="link"],[role="tab"],[role="menuitem"],[role="switch"],[role="checkbox"]'), function (el) {
      if (!isFocusable(el)) add('role-not-focusable', 'serious', el, 'Element with role="' + el.getAttribute('role') + '" is not focusable.', 'Add tabindex="0" and keyboard handlers, or use the native element (button, a, input).');
    });
    [].forEach.call(doc.querySelectorAll('[tabindex]'), function (el) {
      if (+el.getAttribute('tabindex') > 0) add('tabindex-positive', 'moderate', el, 'tabindex is greater than 0.', 'Positive tabindex changes the natural tab order. Use 0 or -1.');
    });
    var pointerChecked = 0;
    [].forEach.call(doc.querySelectorAll('div, span, li, img, svg, p'), function (el) {
      if (pointerChecked > 200) return; pointerChecked++;
      if (isFocusable(el) || el.closest('a,button,label,summary')) return;
      if (win.getComputedStyle(el).cursor === 'pointer' && visible(el)) add('pointer-not-focusable', 'moderate', el, 'Looks clickable (pointer cursor) but is not keyboard focusable.', 'If it does something on click, make it a <button>. If not, remove cursor: pointer. (Needs review.)');
    });

    /* 7. button / link semantics */
    [].forEach.call(doc.querySelectorAll('a'), function (a) {
      var href = a.getAttribute('href');
      if (href === null && (a.getAttribute('onclick') || a.getAttribute('role') === 'button')) add('link-as-button', 'serious', a, 'Link without href is used as a button.', 'Use <button type="button"> for actions and <a href> for navigation.');
      else if (href === '#' || /^javascript:/i.test(href || '')) add('href-hash', 'minor', a, 'Link points to "' + href + '".', 'If it triggers an action, use a <button>. If it navigates, give it a real URL. (Fine as a demo placeholder.)');
    });
    [].forEach.call(doc.querySelectorAll('button:not([type])'), function (b) {
      if (b.closest('form')) add('button-type', 'minor', b, 'Button inside a form has no type.', 'Add type="button" unless it should submit the form; the default is submit.');
    });

    /* 8. focus visibility + 9. reduced motion (scan the stylesheets in this document) */
    var focusKilled = false, focusRestored = false, motion = false, reduced = false;
    function scan(rules) {
      [].forEach.call(rules || [], function (r) {
        if (r.cssRules && r.media) { if (/prefers-reduced-motion/.test(r.media.mediaText || r.conditionText || '')) reduced = true; scan(r.cssRules); return; }
        if (r.cssRules && !r.style) { scan(r.cssRules); return; }
        if (r.type === 7 || /Keyframes/.test(Object.prototype.toString.call(r))) { motion = true; return; }
        if (!r.style || !r.selectorText) return;
        var st = r.style, s = r.selectorText;
        if (st.animationName && st.animationName !== 'none') motion = true;
        if (/:focus/.test(s) && (st.outlineStyle === 'none' || st.outline === 'none' || st.outline === '0px' || st.outlineWidth === '0px')) {
          if (!st.boxShadow && !st.borderColor && !st.backgroundColor) focusKilled = true;
        } else if (/^\s*\*\s*$|(^|,)\s*(button|a|input)\s*(,|$)/.test(s) && (st.outlineStyle === 'none' || st.outlineWidth === '0px')) focusKilled = true;
        if (/:focus-visible|:focus/.test(s) && (st.outlineStyle && st.outlineStyle !== 'none' || st.boxShadow)) focusRestored = true;
      });
    }
    try { [].forEach.call(doc.styleSheets, function (ss) { try { scan(ss.cssRules); } catch (e) {} }); } catch (e) {}
    if (focusKilled && !focusRestored) out.push({ id: 'focus-visible', impact: 'serious', selector: ':focus', snippet: '', count: 1, message: 'Focus outline is removed without a replacement.', help: 'Keyboard users need to see where they are. Add a style such as :focus-visible { outline: 2px solid currentColor; outline-offset: 2px }.' });
    if (motion && !reduced) out.push({ id: 'reduced-motion', impact: 'moderate', selector: '@keyframes', snippet: '', count: 1, message: 'Animations do not respect prefers-reduced-motion.', help: 'Wrap the animation in @media (prefers-reduced-motion: no-preference) { ... } or turn it off inside @media (prefers-reduced-motion: reduce).' });

    /* 10. ARIA misuse */
    [].forEach.call(doc.querySelectorAll('[role]'), function (el) {
      el.getAttribute('role').split(/\s+/).forEach(function (r) { if (r && ROLES.indexOf(r) === -1) add('aria-role', 'serious', el, 'Unknown role "' + r + '".', 'Use a valid WAI-ARIA role, or remove the attribute.'); });
      if (/^(presentation|none)$/.test(el.getAttribute('role')) && isFocusable(el)) add('presentation-focusable', 'moderate', el, 'Focusable element has role="' + el.getAttribute('role') + '".', 'Focusable elements cannot be presentational; remove the role.');
    });
    [].forEach.call(doc.querySelectorAll('*'), function (el) {
      [].forEach.call(el.attributes, function (a) {
        if (a.name.indexOf('aria-') !== 0) return;
        var n = a.name.slice(5);
        if (ARIA.indexOf(n) === -1) add('aria-attr', 'minor', el, 'Unknown attribute ' + a.name + '.', 'Check the spelling against the WAI-ARIA attribute list.');
        if ((n === 'labelledby' || n === 'describedby' || n === 'controls') && a.value) {
          a.value.split(/\s+/).forEach(function (id) { if (id && !doc.getElementById(id)) add('aria-ref', 'serious', el, a.name + ' points to missing id "' + id + '".', 'Make sure the referenced element exists and has that id.'); });
        }
      });
    });
    [].forEach.call(doc.querySelectorAll('[aria-hidden="true"]'), function (el) {
      if (isFocusable(el) || [].some.call(el.querySelectorAll('a[href],button,input,select,textarea,[tabindex]'), function (c) { return isFocusable(c) && c.getAttribute('tabindex') !== '-1'; }))
        add('aria-hidden-focus', 'serious', el, 'aria-hidden content contains focusable elements.', 'Screen readers skip it but keyboard focus still lands there. Add tabindex="-1" to those elements or remove aria-hidden.');
    });
    var ids = {};
    [].forEach.call(doc.querySelectorAll('[id]'), function (el) { if (ids[el.id]) add('duplicate-id', 'moderate', el, 'Duplicate id "' + el.id + '".', 'Ids must be unique; labels and ARIA references break otherwise.'); ids[el.id] = 1; });
    [].forEach.call(doc.querySelectorAll('iframe'), function (f) { if (!f.getAttribute('title')) add('frame-title', 'serious', f, 'iframe has no title.', 'Add title="..." describing the embedded content.'); });
    [].forEach.call(doc.querySelectorAll('video[autoplay]:not([muted])'), function (v) { add('autoplay-audio', 'moderate', v, 'Video autoplays with sound.', 'Add muted, or let people start playback themselves.'); });

    var order = { critical: 0, serious: 1, moderate: 2, minor: 3 };
    out.sort(function (a, b) { return order[a.impact] - order[b.impact]; });
    return { findings: out, checkedText: checked, at: new Date().toISOString() };
  }

  /* Source injected into the sandbox: runs after load and posts results to the parent. */
  function injection() {
    return 'window.addEventListener("load",function(){setTimeout(function(){try{var r=(' + audit.toString() + ')(document,window);window.__codelySend&&window.__codelySend("a11y",r)}catch(e){window.__codelySend&&window.__codelySend("a11y",{error:String(e)})}},350)});';
  }
  var IMPACTS = ['critical', 'serious', 'moderate', 'minor'];
  var GUIDES = {
    'image-alt': { why: 'Without text, a screen reader cannot communicate the image purpose.', fix: 'Add concise alt text that conveys the same meaning, or alt="" when the image is decorative.', example: '<img src="team.jpg" alt="The design team reviewing a prototype">', verify: 'Inspect the element, then read the page with a screen reader to confirm the description is useful.' },
    'control-name': { why: 'A screen reader needs a name to tell people what the control does.', fix: 'Add visible text or a concise aria-label.', example: '<button type="button" aria-label="Close dialog">×</button>', verify: 'Inspect the accessibility tree and confirm the control has a clear name.' },
    'label': { why: 'People need a persistent name for each field, including when using speech or a screen reader.', fix: 'Connect a visible label to the field using matching for and id values.', example: '<label for="email">Email</label><input id="email" type="email">', verify: 'Click the label and confirm focus moves to the field; check its accessible name.' },
    'reduced-motion': { why: 'Large or continuous movement can cause discomfort and make content harder to use.', fix: 'Provide a static or substantially reduced alternative for people who prefer reduced motion.', example: '@media (prefers-reduced-motion: reduce) { .animated { animation: none; transform: none; } }', verify: 'Enable reduced motion in the browser or operating system and confirm content remains visible and usable.' },
    'focus-visible': { why: 'Keyboard users need a visible indicator of which control will receive the next action.', fix: 'Add a high-contrast :focus-visible outline without removing the browser fallback.', example: ':focus-visible { outline: 3px solid #A78BFA; outline-offset: 3px; }', verify: 'Use only Tab and Shift+Tab and confirm every interactive control has a visible focus indicator.' },
    'color-contrast': { why: 'Low contrast makes text difficult to read for people with low vision or in bright environments.', fix: 'Adjust foreground or background colors until normal text reaches at least 4.5:1 (3:1 for large text).', example: 'color: #F5F5F0; background: #151719;', verify: 'Re-run the automated check and manually inspect text over images or gradients.' }
  };
  function guidance(finding) {
    var f = finding || {}, g = GUIDES[f.id] || {};
    var selector = f.selector || 'the affected element';
    var fix = g.fix || f.help || 'Review the affected element and make the smallest correction that preserves its purpose.';
    return {
      severity: f.impact || 'minor', affected: selector,
      why: g.why || 'This may create an accessibility barrier and needs a manual review in context.',
      fix: fix, example: g.example || f.snippet || 'No universal code replacement is safe for this finding.',
      verify: g.verify || 'Verify the correction manually with keyboard navigation and an appropriate assistive technology.',
      prompt: 'Fix the accessibility issue "' + (f.message || f.id || 'review finding') + '" at ' + selector + '. ' + fix + ' Preserve the existing design and behavior, then explain how to verify the result.',
      automated: true
    };
  }
  return { audit: audit, injection: injection, IMPACTS: IMPACTS, guidance: guidance };
});
