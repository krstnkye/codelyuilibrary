/* Design Atlas — #create/atlas
   Visual design-system explorer and token builder.
   Depends: CX.*, CodelyBrand, CodelyFonts, CodelyColor */
(function () {
  'use strict';
  var V = CX.views, U = CX.util, ST = CX.studio;
  var BR = typeof CodelyBrand !== 'undefined' ? CodelyBrand : null;
  var FN = typeof CodelyFonts !== 'undefined' ? CodelyFonts : null;
  var CL = typeof CodelyColor !== 'undefined' ? CodelyColor : null;
  var GN = typeof CodelyGenome !== 'undefined' ? CodelyGenome : null;
  var MO = typeof CodelyMotion !== 'undefined' ? CodelyMotion : null;
  if (!BR) return;

  var $ = U.$, $$ = U.$$, el = U.el, esc = U.esc;

  /* ── scale helpers ── */
  var SPACING = [0, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128];
  var RADIUS = [0, 2, 4, 6, 8, 12, 16, 24, 9999];
  var SHADOWS = [
    { name: 'None', value: 'none' },
    { name: 'XS', value: '0 1px 2px rgba(0,0,0,.05)' },
    { name: 'SM', value: '0 1px 3px rgba(0,0,0,.1), 0 1px 2px rgba(0,0,0,.06)' },
    { name: 'MD', value: '0 4px 6px rgba(0,0,0,.1), 0 2px 4px rgba(0,0,0,.06)' },
    { name: 'LG', value: '0 10px 15px rgba(0,0,0,.1), 0 4px 6px rgba(0,0,0,.05)' },
    { name: 'XL', value: '0 20px 25px rgba(0,0,0,.1), 0 10px 10px rgba(0,0,0,.04)' },
    { name: '2XL', value: '0 25px 50px rgba(0,0,0,.25)' }
  ];
  var TYPE_SCALE = [
    { name: 'xs', size: 12, line: 16 },
    { name: 'sm', size: 14, line: 20 },
    { name: 'base', size: 16, line: 24 },
    { name: 'lg', size: 18, line: 28 },
    { name: 'xl', size: 20, line: 28 },
    { name: '2xl', size: 24, line: 32 },
    { name: '3xl', size: 30, line: 36 },
    { name: '4xl', size: 36, line: 40 },
    { name: '5xl', size: 48, line: 48 },
    { name: '6xl', size: 60, line: 60 }
  ];

  /* ── view ── */
  V['create/atlas'] = function (root) {
    CX.setMeta('Design Atlas', 'Visual design-system explorer: colour, typography, spacing, radius and shadow token builder with live preview and export.');
    root.innerHTML = '';
    root.className = 'cx-st-wrap cx-st-atlas';

    var tokens = {
      primary: '#3B82F6', secondary: '#A78BFA', accent: '#B9F36B',
      background: '#151719', surface: '#22272B', text: '#F5F5F0', muted: '#9AA4B2',
      fontHeading: 'Space Grotesk', fontBody: 'Inter', fontMono: 'JetBrains Mono',
      radius: 8, spacingUnit: 4
    };
    var motionState = { duration: 240, easing: 'standard', distance: 16, stagger: 60, reduced: 'none' };
    var typeState = { base: 16, ratio: 1.25, lineHeight: 1.5 };
    var loadedKitId = null;

    /* the design being edited: one opened from the vault or a pack, else the unsaved draft, else the defaults */
    var hand = ST.takeHandoff('atlas'), start = hand ? hand.cfg : ST.draft('atlas');
    var designId = hand && hand.opts.designId || null, design = { name: 'Design Atlas' };
    if (start) {
      design = { name: start.name, packId: start.packId, packName: start.packName };
      tokens = start.tokens; motionState = start.motion; typeState = start.type;
    }
    function config() { return JSON.parse(JSON.stringify({ name: design.name, packId: design.packId, packName: design.packName, tokens: tokens, motion: motionState, type: typeState })); }
    /* a different starting point is a new design, so saving it cannot replace the one that was open */
    function newDesign(name) { designId = null; design = { name: name }; }
    /* Every control sits inside root and changes the state in its own handler first, so one listener keeps the draft. */
    var lastDraft = JSON.stringify(config());
    function keepDraft() { var c = config(), s = JSON.stringify(c); if (s !== lastDraft) { lastDraft = s; ST.saveDraft('atlas', c); } }
    ['input', 'change', 'click'].forEach(function (ev) { root.addEventListener(ev, keepDraft); });

    var left = el('div', 'cx-st-left cx-st-presets');
    var stage = el('div', 'cx-st-stage');
    var right = el('div', 'cx-st-right cx-st-insp');
    root.appendChild(el('h1', 'cx-sr', 'Design Atlas'));
    root.appendChild(left);
    root.appendChild(stage);
    root.appendChild(right);

    var section = 'colors';

    /* ── left nav ── */
    function renderLeft() {
      left.innerHTML = '';
      var hd = el('div', 'cx-st-phead');
      hd.innerHTML = '<b>' + esc(design.name) + '</b>';
      left.appendChild(hd);

      var sections = [
        { id: 'brandkits', label: 'Brand Kits' },
        { id: 'colors', label: 'Colour palette' },
        { id: 'type', label: 'Typography' },
        { id: 'motion', label: 'Motion' },
        { id: 'spacing', label: 'Spacing scale' },
        { id: 'radius', label: 'Border radius' },
        { id: 'shadows', label: 'Shadows' },
        { id: 'contrast', label: 'Contrast checker' },
        { id: 'preview', label: 'Component preview' }
      ];

      var grid = el('div', 'cx-st-pgrid');
      sections.forEach(function (s) {
        var btn = el('button', 'cx-st-preset' + (section === s.id ? ' active' : ''));
        btn.textContent = s.label;
        btn.onclick = function () { section = s.id; renderLeft(); renderStage(); };
        grid.appendChild(btn);
      });
      left.appendChild(grid);

      /* quick actions */
      var actHd = el('div', 'cx-st-phead');
      actHd.innerHTML = '<b>Actions</b>';
      left.appendChild(actHd);

      var actions = el('div', 'cx-st-pgrid');
      var expBtn = el('button', 'cx-btn');
      expBtn.textContent = 'Export tokens';
      expBtn.onclick = function () { showExportDialog(); };
      actions.appendChild(expBtn);

      if (CX.store) {
        var kitBtn = el('button', 'cx-btn cx-btn-sec');
        kitBtn.textContent = loadedKitId ? 'Update Brand Kit' : 'Save as Brand Kit';
        kitBtn.onclick = function () { saveAsBrandKit(); };
        actions.appendChild(kitBtn);
      }

      var saveBtn = el('button', 'cx-btn cx-btn-sec');
      saveBtn.textContent = 'Save to vault';
      saveBtn.onclick = function () { saveToVault(); };
      actions.appendChild(saveBtn);

      var resetBtn = el('button', 'cx-btn cx-btn-sec');
      resetBtn.textContent = 'Reset to Codely brand';
      resetBtn.onclick = function () {
        tokens.primary = '#3B82F6'; tokens.secondary = '#A78BFA'; tokens.accent = '#B9F36B';
        tokens.background = '#151719'; tokens.surface = '#22272B'; tokens.text = '#F5F5F0'; tokens.muted = '#9AA4B2';
        tokens.fontHeading = 'Space Grotesk'; tokens.fontBody = 'Inter'; tokens.fontMono = 'JetBrains Mono';
        tokens.radius = 8; tokens.spacingUnit = 4;
        newDesign('Design Atlas');
        renderLeft(); renderStage(); renderInspector();
      };
      actions.appendChild(resetBtn);
      left.appendChild(actions);
    }

    /* ── stage ── */
    function renderStage() {
      stage.innerHTML = '';
      var handlers = {
        brandkits: renderBrandKits,
        colors: renderColors,
        type: renderType,
        motion: renderMotion,
        spacing: renderSpacing,
        radius: renderRadius,
        shadows: renderShadows,
        contrast: renderContrast,
        preview: renderPreview
      };
      (handlers[section] || renderColors)();
      renderInspector();
    }

    /* ── brand kits section ── */
    function renderBrandKits() {
      var wrap = el('div', 'cx-st-atlas-sec');
      wrap.innerHTML = '<h3>Brand Kits</h3><p class="cx-mute">Load a Brand Kit to edit its design identity, or save your current tokens as a new kit.</p>';
      var kits = CX.store ? CX.store.brandKits() : [];
      if (kits.length) {
        var grid = el('div', 'cx-st-atlas-colors');
        kits.forEach(function (kit) {
          var card = el('div', 'cx-st-atlas-color-card' + (loadedKitId === kit.id ? ' active' : ''));
          card.style.cursor = 'pointer';
          var swatch = el('div', 'cx-st-atlas-swatch');
          swatch.style.background = kit.colors && kit.colors.primary || '#888';
          card.appendChild(swatch);
          var label = el('div', 'cx-st-atlas-color-label');
          label.innerHTML = '<b>' + esc(kit.name || 'Untitled') + '</b><br><code>' + esc(kit.colors && kit.colors.primary || '') + '</code>';
          card.appendChild(label);
          card.onclick = function () { loadKit(kit); };
          grid.appendChild(card);
        });
        wrap.appendChild(grid);
      } else {
        var empty = el('p', 'cx-mute');
        empty.textContent = 'No Brand Kits yet. Edit the tokens and save as a Brand Kit.';
        wrap.appendChild(empty);
      }
      var saveRow = el('div', 'cx-st-atlas-sec');
      saveRow.style.marginTop = '16px';
      var saveBtn = el('button', 'cx-btn');
      saveBtn.textContent = loadedKitId ? 'Update Brand Kit' : 'Save as Brand Kit';
      saveBtn.onclick = function () { saveAsBrandKit(); };
      saveRow.appendChild(saveBtn);
      if (loadedKitId) {
        var newBtn = el('button', 'cx-btn cx-btn-sec');
        newBtn.textContent = 'Save as new kit';
        newBtn.style.marginLeft = '8px';
        newBtn.onclick = function () { loadedKitId = null; saveAsBrandKit(); };
        saveRow.appendChild(newBtn);
      }
      wrap.appendChild(saveRow);
      if (GN) {
        var genomeRow = el('div', 'cx-st-atlas-sec');
        genomeRow.style.marginTop = '12px';
        var lossInfo = genomeLossInfo();
        if (lossInfo.length) {
          var lossHd = el('p');
          lossHd.innerHTML = '<b>Unsupported properties</b>';
          genomeRow.appendChild(lossHd);
          lossInfo.forEach(function (msg) {
            var li = el('p', 'cx-mute');
            li.textContent = msg;
            genomeRow.appendChild(li);
          });
        }
        var expGenBtn = el('button', 'cx-btn cx-btn-sec');
        expGenBtn.textContent = 'Export Genome JSON';
        expGenBtn.onclick = function () { exportGenome(); };
        genomeRow.appendChild(expGenBtn);
        wrap.appendChild(genomeRow);
      }
      stage.appendChild(wrap);
    }

    function loadKit(kit) {
      loadedKitId = kit.id;
      newDesign(kit.name || 'Untitled');
      tokens.primary = kit.colors && kit.colors.primary || tokens.primary;
      tokens.secondary = kit.colors && kit.colors.secondary || tokens.secondary;
      tokens.accent = kit.colors && kit.colors.accent || tokens.accent;
      tokens.background = kit.colors && kit.colors.background || tokens.background;
      tokens.surface = kit.colors && kit.colors.surface || tokens.surface;
      tokens.text = kit.colors && kit.colors.text || tokens.text;
      tokens.muted = kit.colors && kit.colors.muted || tokens.muted;
      tokens.fontHeading = kit.fonts && kit.fonts.heading || tokens.fontHeading;
      tokens.fontBody = kit.fonts && kit.fonts.body || tokens.fontBody;
      tokens.fontMono = kit.fonts && kit.fonts.code || tokens.fontMono;
      tokens.radius = kit.radius != null ? kit.radius : tokens.radius;
      if (kit.spacing) tokens.spacingUnit = kit.spacing === 'compact' ? 2 : kit.spacing === 'spacious' ? 6 : 4;
      if (kit.motion) {
        motionState.duration = kit.motion.duration || motionState.duration;
        motionState.easing = kit.motion.easing || motionState.easing;
        motionState.distance = kit.motion.distance != null ? kit.motion.distance : motionState.distance;
        motionState.stagger = kit.motion.stagger != null ? kit.motion.stagger : motionState.stagger;
        motionState.reduced = kit.motion.reduced || motionState.reduced;
      }
      if (kit.type) {
        typeState.base = kit.type.base || typeState.base;
        typeState.ratio = kit.type.ratio || typeState.ratio;
        typeState.lineHeight = kit.type.lineHeight || typeState.lineHeight;
      }
      renderLeft(); renderStage();
      CX.notify('Loaded Brand Kit: ' + (kit.name || 'Untitled'));
    }

    function saveAsBrandKit() {
      if (!CX.store) { CX.notify('Store not available.'); return; }
      var kit = {
        name: 'Atlas design',
        colors: { primary: tokens.primary, secondary: tokens.secondary, accent: tokens.accent, background: tokens.background, surface: tokens.surface, text: tokens.text, muted: tokens.muted },
        fonts: { heading: tokens.fontHeading, body: tokens.fontBody, code: tokens.fontMono },
        radius: tokens.radius,
        spacing: tokens.spacingUnit <= 2 ? 'compact' : tokens.spacingUnit >= 6 ? 'spacious' : 'comfortable',
        shadow: 'soft', mode: 'dark'
      };
      if (GN) {
        kit.motion = JSON.parse(JSON.stringify(motionState));
        kit.type = JSON.parse(JSON.stringify(typeState));
      }
      if (loadedKitId) kit.id = loadedKitId;
      try {
        var saved = CX.store.saveBrandKit(kit);
        loadedKitId = saved.id;
        CX.notify(loadedKitId ? 'Brand Kit updated.' : 'Brand Kit saved.');
        renderLeft(); renderStage();
      } catch (e) { CX.notify('Error: ' + e.message); }
    }

    function genomeLossInfo() {
      var info = [];
      if (!GN) return info;
      info.push('Gradients and backgrounds are saved as Studio designs (not in genome).');
      info.push('Component-level styling is applied per component, not in the genome.');
      info.push('Design tokens beyond the genome schema are preserved in the original format.');
      return info;
    }

    function exportGenome() {
      if (!GN) return;
      var kit = {
        name: 'Atlas export', colors: { primary: tokens.primary, secondary: tokens.secondary, accent: tokens.accent, background: tokens.background, surface: tokens.surface, text: tokens.text, muted: tokens.muted },
        fonts: { heading: tokens.fontHeading, body: tokens.fontBody, code: tokens.fontMono },
        radius: tokens.radius, spacing: tokens.spacingUnit <= 2 ? 'compact' : tokens.spacingUnit >= 6 ? 'spacious' : 'comfortable',
        shadow: 'soft', mode: 'dark', motion: JSON.parse(JSON.stringify(motionState)), type: JSON.parse(JSON.stringify(typeState))
      };
      var g = GN.create(kit);
      CX.download('design-genome.json', GN.serialize(g), 'application/json');
    }

    /* ── motion section ── */
    function renderMotion() {
      var wrap = el('div', 'cx-st-atlas-sec');
      wrap.innerHTML = '<h3>Motion</h3>';
      if (!GN) { wrap.innerHTML += '<p class="cx-mute">Design Genome not loaded.</p>'; stage.appendChild(wrap); return; }
      var easings = Object.keys(GN.EASINGS);
      var profiles = GN.PROFILES || [];

      if (profiles.length) {
        var profHd = el('h4'); profHd.textContent = 'Director profiles'; wrap.appendChild(profHd);
        var profGrid = el('div', 'cx-st-pgrid');
        profiles.forEach(function (pid) {
          var btn = el('button', 'cx-st-preset');
          btn.textContent = pid;
          btn.onclick = function () {
            if (MO) {
              var cfg = MO.profileConfig(pid);
              motionState.duration = cfg.dur; motionState.easing = cfg.ease;
              motionState.distance = cfg.dist; motionState.stagger = cfg.stagger;
              motionState.reduced = cfg.reduced || 'none';
            }
            renderStage();
          };
          profGrid.appendChild(btn);
        });
        wrap.appendChild(profGrid);
      }

      addSlider(wrap, 'Duration (ms)', motionState.duration, 100, 1600, function (v) { motionState.duration = v; });
      addSelect(wrap, 'Easing', easings, motionState.easing, function (v) { motionState.easing = v; });
      addSlider(wrap, 'Distance (px)', motionState.distance, 0, 80, function (v) { motionState.distance = v; });
      addSlider(wrap, 'Stagger (ms)', motionState.stagger, 0, 300, function (v) { motionState.stagger = v; });
      addSelect(wrap, 'Reduced motion', ['none', 'fade', 'static'], motionState.reduced, function (v) { motionState.reduced = v; });

      var previewBox = el('div', 'cx-st-atlas-preview');
      previewBox.style.background = tokens.background;
      previewBox.style.padding = '24px';
      previewBox.style.borderRadius = tokens.radius + 'px';
      var demo = el('div');
      demo.style.background = tokens.primary;
      demo.style.width = '120px'; demo.style.height = '40px';
      demo.style.borderRadius = tokens.radius + 'px';
      demo.style.transition = 'transform ' + motionState.duration + 'ms ' + (GN.EASINGS[motionState.easing] || 'ease');
      demo.style.cursor = 'pointer';
      demo.onclick = function () {
        demo.style.transform = demo.style.transform ? '' : 'translateX(' + motionState.distance + 'px)';
      };
      var hint = el('p', 'cx-mute');
      hint.textContent = 'Click to preview motion';
      hint.style.fontSize = '12px';
      previewBox.appendChild(demo);
      previewBox.appendChild(hint);
      wrap.appendChild(previewBox);
      stage.appendChild(wrap);
    }

    function addSlider(parent, label, value, min, max, onChange) {
      var row = el('div', 'cx-st-insp-sec');
      row.innerHTML = '<label>' + esc(label) + '</label>';
      var inp = el('input'); inp.type = 'range';
      inp.min = String(min); inp.max = String(max); inp.value = String(value);
      var out = el('output'); out.textContent = String(value);
      inp.oninput = function () { var v = Number(inp.value); out.textContent = String(v); onChange(v); };
      row.appendChild(inp); row.appendChild(out);
      parent.appendChild(row);
    }

    function addSelect(parent, label, options, current, onChange) {
      var row = el('div', 'cx-st-insp-sec');
      row.innerHTML = '<label>' + esc(label) + '</label>';
      var sel = el('select');
      options.forEach(function (o) {
        var opt = el('option'); opt.value = o; opt.textContent = o;
        if (o === current) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.onchange = function () { onChange(sel.value); };
      row.appendChild(sel);
      parent.appendChild(row);
    }

    /* ── colors section ── */
    function renderColors() {
      var wrap = el('div', 'cx-st-atlas-sec');
      wrap.innerHTML = '<h3>Colour Palette</h3>';

      var roles = [
        { key: 'primary', label: 'Primary' }, { key: 'secondary', label: 'Secondary' },
        { key: 'accent', label: 'Accent' }, { key: 'background', label: 'Background' },
        { key: 'surface', label: 'Surface' }, { key: 'text', label: 'Text' }, { key: 'muted', label: 'Muted' }
      ];

      var grid = el('div', 'cx-st-atlas-colors');
      roles.forEach(function (r) {
        var card = el('div', 'cx-st-atlas-color-card');
        var swatch = el('div', 'cx-st-atlas-swatch');
        swatch.style.background = tokens[r.key];
        card.appendChild(swatch);

        var label = el('div', 'cx-st-atlas-color-label');
        label.innerHTML = '<b>' + esc(r.label) + '</b><br><code>' + esc(tokens[r.key]) + '</code>';
        card.appendChild(label);

        var inp = el('input');
        inp.type = 'color';
        inp.value = tokens[r.key];
        inp.onchange = function () { tokens[r.key] = inp.value; renderStage(); };
        card.appendChild(inp);

        grid.appendChild(card);
      });
      wrap.appendChild(grid);

      /* harmonies */
      if (CL) {
        var harmHd = el('h4');
        harmHd.textContent = 'Suggested harmonies from primary';
        wrap.appendChild(harmHd);
        var harmGrid = el('div', 'cx-st-atlas-colors');
        var harmonies = CL.harmonies ? CL.harmonies(tokens.primary) : [];
        harmonies.forEach(function (h) {
          var card = el('div', 'cx-st-atlas-color-card');
          var sw = el('div', 'cx-st-atlas-swatch');
          sw.style.background = h;
          card.appendChild(sw);
          var lb = el('div', 'cx-st-atlas-color-label');
          lb.innerHTML = '<code>' + esc(h) + '</code>';
          card.appendChild(lb);
          harmGrid.appendChild(card);
        });
        wrap.appendChild(harmGrid);
      }

      stage.appendChild(wrap);
    }

    /* ── type section ── */
    function renderType() {
      var wrap = el('div', 'cx-st-atlas-sec');
      wrap.innerHTML = '<h3>Typography Scale</h3>';

      if (GN) {
        addSlider(wrap, 'Base size (px)', typeState.base, 12, 24, function (v) { typeState.base = v; renderStage(); });
        addSlider(wrap, 'Line height', Math.round(typeState.lineHeight * 10), 12, 20, function (v) { typeState.lineHeight = v / 10; renderStage(); });
        addSelect(wrap, 'Scale ratio', Object.keys(GN.RATIOS), Object.keys(GN.RATIOS).reduce(function (best, k) {
          return Math.abs(GN.RATIOS[k] - typeState.ratio) < Math.abs(GN.RATIOS[best] - typeState.ratio) ? k : best;
        }, Object.keys(GN.RATIOS)[0]), function (v) { typeState.ratio = GN.RATIOS[v]; renderStage(); });
        var scale = GN.typeScale(typeState);
        scale.forEach(function (t) {
          var row = el('div', 'cx-st-atlas-type-row');
          row.innerHTML = '<span class="cx-st-atlas-type-label">' + esc(t.name) + ' <span class="cx-mute">' + t.px + 'px</span></span>';
          var sample = el('span', 'cx-st-atlas-type-sample');
          sample.style.fontSize = t.px + 'px';
          sample.style.lineHeight = String(typeState.lineHeight);
          sample.style.fontFamily = tokens.fontHeading;
          sample.style.color = tokens.text;
          sample.textContent = 'The quick brown fox jumps over the lazy dog';
          row.appendChild(sample);
          wrap.appendChild(row);
        });
      } else {
        TYPE_SCALE.forEach(function (t) {
          var row = el('div', 'cx-st-atlas-type-row');
          row.innerHTML = '<span class="cx-st-atlas-type-label">' + esc(t.name) + ' <span class="cx-mute">' + t.size + '/' + t.line + '</span></span>';
          var sample = el('span', 'cx-st-atlas-type-sample');
          sample.style.fontSize = t.size + 'px';
          sample.style.lineHeight = t.line + 'px';
          sample.style.fontFamily = tokens.fontHeading;
          sample.style.color = tokens.text;
          sample.textContent = 'The quick brown fox jumps over the lazy dog';
          row.appendChild(sample);
          wrap.appendChild(row);
        });
      }

      /* font families */
      var famHd = el('h4');
      famHd.textContent = 'Font families';
      wrap.appendChild(famHd);
      ['fontHeading', 'fontBody', 'fontMono'].forEach(function (k) {
        var row = el('div', 'cx-st-atlas-type-row');
        var label = k === 'fontHeading' ? 'Heading' : k === 'fontBody' ? 'Body' : 'Mono';
        row.innerHTML = '<span class="cx-st-atlas-type-label">' + esc(label) + '</span>';
        var sample = el('span', 'cx-st-atlas-type-sample');
        sample.style.fontFamily = tokens[k] + ', system-ui, sans-serif';
        sample.style.fontSize = '20px';
        sample.style.color = tokens.text;
        sample.textContent = tokens[k];
        row.appendChild(sample);
        wrap.appendChild(row);
      });
      stage.appendChild(wrap);
    }

    /* ── spacing section ── */
    function renderSpacing() {
      var wrap = el('div', 'cx-st-atlas-sec');
      wrap.innerHTML = '<h3>Spacing Scale</h3><p class="cx-mute">Base unit: ' + tokens.spacingUnit + 'px</p>';
      SPACING.forEach(function (s) {
        var row = el('div', 'cx-st-atlas-spacing-row');
        row.innerHTML = '<span class="cx-st-atlas-type-label">' + s + 'px</span>';
        var bar = el('div', 'cx-st-atlas-spacing-bar');
        bar.style.width = Math.min(s, 400) + 'px';
        bar.style.background = tokens.primary;
        row.appendChild(bar);
        wrap.appendChild(row);
      });
      stage.appendChild(wrap);
    }

    /* ── radius section ── */
    function renderRadius() {
      var wrap = el('div', 'cx-st-atlas-sec');
      wrap.innerHTML = '<h3>Border Radius</h3>';
      var grid = el('div', 'cx-st-atlas-radius-grid');
      RADIUS.forEach(function (r) {
        var card = el('div', 'cx-st-atlas-radius-card');
        card.style.borderRadius = (r === 9999 ? '9999' : r) + 'px';
        card.style.background = tokens.surface;
        card.style.border = '2px solid ' + tokens.primary;
        card.innerHTML = '<span>' + (r === 9999 ? 'Full' : r + 'px') + '</span>';
        grid.appendChild(card);
      });
      wrap.appendChild(grid);
      stage.appendChild(wrap);
    }

    /* ── shadows section ── */
    function renderShadows() {
      var wrap = el('div', 'cx-st-atlas-sec');
      wrap.innerHTML = '<h3>Shadows</h3>';
      var grid = el('div', 'cx-st-atlas-shadow-grid');
      SHADOWS.forEach(function (s) {
        var card = el('div', 'cx-st-atlas-shadow-card');
        card.style.boxShadow = s.value;
        card.style.background = tokens.surface;
        card.style.borderRadius = tokens.radius + 'px';
        card.innerHTML = '<b>' + esc(s.name) + '</b><br><code class="cx-mute" style="font-size:10px">' + esc(s.value.slice(0, 30)) + '</code>';
        grid.appendChild(card);
      });
      wrap.appendChild(grid);
      stage.appendChild(wrap);
    }

    /* ── contrast checker ── */
    function renderContrast() {
      var wrap = el('div', 'cx-st-atlas-sec');
      wrap.innerHTML = '<h3>Contrast Checker</h3>';

      var pairs = [
        ['text', 'background'], ['text', 'surface'], ['muted', 'background'],
        ['muted', 'surface'], ['primary', 'background'], ['accent', 'background'],
        ['accent', 'surface'], ['secondary', 'background']
      ];

      var table = el('div', 'cx-st-atlas-contrast');
      pairs.forEach(function (p) {
        var ratio = BR.contrast(tokens[p[0]], tokens[p[1]]);
        var rating = BR.rating(ratio);
        var row = el('div', 'cx-st-atlas-contrast-row');
        row.innerHTML =
          '<span class="cx-st-atlas-contrast-swatch" style="background:' + esc(tokens[p[1]]) + ';color:' + esc(tokens[p[0]]) + '">Aa</span>' +
          '<span>' + esc(p[0]) + ' on ' + esc(p[1]) + '</span>' +
          '<span><b>' + ratio.toFixed(2) + ':1</b></span>' +
          '<span class="cx-tag ' + (rating === 'Fail' ? 'cx-tag-fail' : 'cx-tag-pass') + '">' + rating + '</span>';
        table.appendChild(row);
      });
      wrap.appendChild(table);
      stage.appendChild(wrap);
    }

    /* ── component preview ── */
    function renderPreview() {
      var wrap = el('div', 'cx-st-atlas-sec');
      wrap.innerHTML = '<h3>Component Preview</h3>';

      var previewEl = el('div', 'cx-st-atlas-preview');
      previewEl.style.background = tokens.background;
      previewEl.style.color = tokens.text;
      previewEl.style.fontFamily = tokens.fontBody + ', system-ui, sans-serif';
      previewEl.style.borderRadius = tokens.radius + 'px';
      previewEl.style.padding = '32px';

      previewEl.innerHTML =
        '<h2 style="font-family:' + esc(tokens.fontHeading) + ',system-ui,sans-serif;color:' + esc(tokens.text) + ';margin:0 0 8px">Heading</h2>' +
        '<p style="color:' + esc(tokens.muted) + ';margin:0 0 16px">Body text in ' + esc(tokens.fontBody) + '.</p>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap">' +
          '<button style="background:' + esc(tokens.primary) + ';color:#fff;border:none;padding:8px 20px;border-radius:' + tokens.radius + 'px;font-family:inherit;cursor:pointer">Primary</button>' +
          '<button style="background:' + esc(tokens.secondary) + ';color:#fff;border:none;padding:8px 20px;border-radius:' + tokens.radius + 'px;font-family:inherit;cursor:pointer">Secondary</button>' +
          '<button style="background:transparent;color:' + esc(tokens.accent) + ';border:1px solid ' + esc(tokens.accent) + ';padding:8px 20px;border-radius:' + tokens.radius + 'px;font-family:inherit;cursor:pointer">Accent</button>' +
        '</div>' +
        '<div style="margin-top:16px;padding:16px;background:' + esc(tokens.surface) + ';border-radius:' + tokens.radius + 'px">' +
          '<p style="margin:0;font-size:14px;color:' + esc(tokens.text) + '">Card on surface</p>' +
          '<code style="font-family:' + esc(tokens.fontMono) + ',monospace;color:' + esc(tokens.accent) + ';font-size:13px">var x = "code sample";</code>' +
        '</div>';

      wrap.appendChild(previewEl);
      stage.appendChild(wrap);
    }

    /* ── inspector ── */
    function renderInspector() {
      right.innerHTML = '';
      var hd = el('div', 'cx-st-phead');
      hd.innerHTML = '<b>Tokens</b>';
      right.appendChild(hd);

      /* colour tokens */
      ['primary', 'secondary', 'accent', 'background', 'surface', 'text', 'muted'].forEach(function (k) {
        addColorInput(right, k.charAt(0).toUpperCase() + k.slice(1), tokens[k], function (v) { tokens[k] = v; renderStage(); });
      });

      /* font selects */
      var fonts = FN && FN.families ? FN.families() : ['Inter', 'Space Grotesk', 'JetBrains Mono', 'Roboto', 'Poppins', 'Montserrat'];
      addFontSelect(right, 'Heading font', fonts, tokens.fontHeading, function (v) { tokens.fontHeading = v; renderStage(); });
      addFontSelect(right, 'Body font', fonts, tokens.fontBody, function (v) { tokens.fontBody = v; renderStage(); });
      addFontSelect(right, 'Mono font', fonts, tokens.fontMono, function (v) { tokens.fontMono = v; renderStage(); });

      /* radius */
      var radRow = el('div', 'cx-st-insp-sec');
      radRow.innerHTML = '<label>Radius</label>';
      var radInp = el('input');
      radInp.type = 'range';
      radInp.min = '0'; radInp.max = '24'; radInp.value = tokens.radius;
      var radOut = el('output');
      radOut.textContent = tokens.radius + 'px';
      radInp.oninput = function () { tokens.radius = Number(radInp.value); radOut.textContent = tokens.radius + 'px'; renderStage(); };
      radRow.appendChild(radInp);
      radRow.appendChild(radOut);
      right.appendChild(radRow);
    }

    /* ── export dialog ── */
    function showExportDialog() {
      var items = [
        { label: 'CSS variables', fn: function () { CX.download('design-tokens.css', buildCSS(), 'text/css'); } },
        { label: 'JSON tokens', fn: function () { CX.download('design-tokens.json', JSON.stringify(buildJSON(), null, 2), 'application/json'); } },
        { label: 'Tailwind config', fn: function () { CX.download('tailwind-tokens.js', buildTailwind(), 'text/javascript'); } }
      ];
      if (GN) items.push({ label: 'Genome JSON', fn: function () { exportGenome(); } });
      ST.exportDialog('Design Atlas', items);
    }

    function buildCSS() {
      return ':root {\n' +
        '  --color-primary: ' + tokens.primary + ';\n' +
        '  --color-secondary: ' + tokens.secondary + ';\n' +
        '  --color-accent: ' + tokens.accent + ';\n' +
        '  --color-background: ' + tokens.background + ';\n' +
        '  --color-surface: ' + tokens.surface + ';\n' +
        '  --color-text: ' + tokens.text + ';\n' +
        '  --color-muted: ' + tokens.muted + ';\n' +
        '  --font-heading: "' + tokens.fontHeading + '", system-ui, sans-serif;\n' +
        '  --font-body: "' + tokens.fontBody + '", system-ui, sans-serif;\n' +
        '  --font-mono: "' + tokens.fontMono + '", ui-monospace, monospace;\n' +
        '  --radius: ' + tokens.radius + 'px;\n' +
        '  --spacing-unit: ' + tokens.spacingUnit + 'px;\n' +
        SPACING.map(function (s) { return '  --spacing-' + s + ': ' + s + 'px;'; }).join('\n') + '\n' +
        SHADOWS.map(function (s) { return '  --shadow-' + s.name.toLowerCase().replace(/\s+/g, '-') + ': ' + s.value + ';'; }).join('\n') + '\n' +
        TYPE_SCALE.map(function (t) { return '  --text-' + t.name + ': ' + t.size + 'px/' + t.line + 'px;'; }).join('\n') + '\n' +
        '}\n';
    }

    function buildJSON() {
      return {
        colors: { primary: tokens.primary, secondary: tokens.secondary, accent: tokens.accent, background: tokens.background, surface: tokens.surface, text: tokens.text, muted: tokens.muted },
        fonts: { heading: tokens.fontHeading, body: tokens.fontBody, mono: tokens.fontMono },
        radius: tokens.radius,
        spacingUnit: tokens.spacingUnit,
        spacing: SPACING,
        shadows: SHADOWS.map(function (s) { return { name: s.name, value: s.value }; }),
        typeScale: TYPE_SCALE
      };
    }

    function buildTailwind() {
      return '/** @type {import("tailwindcss").Config} */\n' +
        'module.exports = {\n' +
        '  theme: {\n' +
        '    extend: {\n' +
        '      colors: {\n' +
        '        primary: "' + tokens.primary + '",\n' +
        '        secondary: "' + tokens.secondary + '",\n' +
        '        accent: "' + tokens.accent + '",\n' +
        '        bg: "' + tokens.background + '",\n' +
        '        surface: "' + tokens.surface + '",\n' +
        '        text: "' + tokens.text + '",\n' +
        '        muted: "' + tokens.muted + '"\n' +
        '      },\n' +
        '      fontFamily: {\n' +
        '        heading: ["' + tokens.fontHeading + '", "system-ui", "sans-serif"],\n' +
        '        body: ["' + tokens.fontBody + '", "system-ui", "sans-serif"],\n' +
        '        mono: ["' + tokens.fontMono + '", "ui-monospace", "monospace"]\n' +
        '      },\n' +
        '      borderRadius: { DEFAULT: "' + tokens.radius + 'px" }\n' +
        '    }\n' +
        '  }\n' +
        '};\n';
    }

    function saveToVault() {
      ST.saveDialog('atlas', config(), designId).then(function (d) {
        if (!d) return;
        designId = d.id; design.name = d.name;
        renderLeft(); keepDraft();
      });
    }

    /* ── input helpers ── */
    function addColorInput(parent, label, value, onChange) {
      var row = el('div', 'cx-st-insp-sec');
      row.innerHTML = '<label>' + esc(label) + '</label>';
      var inp = el('input');
      inp.type = 'color';
      inp.value = value;
      inp.onchange = function () { onChange(inp.value); };
      row.appendChild(inp);
      parent.appendChild(row);
    }

    function addFontSelect(parent, label, fonts, current, onChange) {
      var row = el('div', 'cx-st-insp-sec');
      row.innerHTML = '<label>' + esc(label) + '</label>';
      var sel = el('select');
      fonts.forEach(function (f) {
        var opt = el('option');
        opt.value = f; opt.textContent = f;
        if (f === current) opt.selected = true;
        sel.appendChild(opt);
      });
      sel.onchange = function () { onChange(sel.value); };
      row.appendChild(sel);
      parent.appendChild(row);
    }

    /* ── init ── */
    renderLeft();
    renderStage();

    ST.own(root, function () { root.innerHTML = ''; });
  };

  ST.registerTool({
    id: 'atlas', name: 'Design Atlas', icon: 'brand',
    desc: 'Build and preview a design system: colours, typography, spacing, radius, shadows, contrast and exports.',
    route: '#create/atlas'
  });
})();
