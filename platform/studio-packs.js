/* Workflow Packs — #create/packs
   Browse and import pre-built creative starter kits into the vault.
   Depends: CX.*, ST, CODELY_WORKFLOW_PACKS */
(function () {
  'use strict';
  var V = CX.views, U = CX.util, ST = CX.studio;
  var $ = U.$, el = U.el, esc = U.esc, icon = CX.icon;

  V['create/packs'] = function (root) {
    root.innerHTML = '';
    CX.setMeta('Workflow Packs', 'Professional creative starter kits with design tokens, gradient presets, motion profiles and backgrounds.');

    var packs = window.CODELY_WORKFLOW_PACKS || [];
    var selectedCat = '';

    var page = el('div', 'cx-page');

    /* header */
    var hd = el('div', 'cx-head');
    hd.innerHTML =
      '<div><span class="cx-eyebrow">Creative Studio</span><h1>Workflow Packs</h1>' +
      '<p>Professional starter kits with design tokens, gradients, motion profiles and backgrounds. Import any pack into your vault and customise it in the Design Atlas.</p></div>';
    page.appendChild(hd);

    /* category filter */
    var cats = [];
    packs.forEach(function (p) { if (cats.indexOf(p.category) === -1) cats.push(p.category); });

    var filterWrap = el('div', 'cx-seg');
    filterWrap.setAttribute('role', 'group');
    filterWrap.setAttribute('aria-label', 'Filter by category');

    var allBtn = el('button');
    allBtn.type = 'button';
    allBtn.setAttribute('aria-pressed', !selectedCat);
    allBtn.textContent = 'All';
    allBtn.onclick = function () { selectedCat = ''; renderGrid(); updateFilter(); };
    filterWrap.appendChild(allBtn);

    cats.forEach(function (cat) {
      var btn = el('button');
      btn.type = 'button';
      btn.setAttribute('aria-pressed', 'false');
      btn.setAttribute('data-cat', cat);
      btn.textContent = cat;
      btn.onclick = function () { selectedCat = cat; renderGrid(); updateFilter(); };
      filterWrap.appendChild(btn);
    });
    page.appendChild(filterWrap);

    function updateFilter() {
      var btns = filterWrap.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        var cat = btns[i].getAttribute('data-cat') || '';
        btns[i].setAttribute('aria-pressed', cat === selectedCat);
      }
    }

    /* grid */
    var gridEl = el('div', 'cx-st-packs-grid');
    page.appendChild(gridEl);

    function renderGrid() {
      gridEl.innerHTML = '';
      var list = selectedCat ? packs.filter(function (p) { return p.category === selectedCat; }) : packs;

      list.forEach(function (pack) {
        var card = el('div', 'cx-st-pack-card');

        /* gradient preview */
        var preview = el('div', 'cx-st-pack-preview');
        if (pack.gradient && pack.gradient.stops) {
          var css = 'linear-gradient(' + (pack.gradient.angle || 135) + 'deg, ' +
            pack.gradient.stops.map(function (s) { return s.color + ' ' + s.pos + '%'; }).join(', ') + ')';
          preview.style.background = css;
        } else {
          preview.style.background = pack.tokens.background;
        }
        card.appendChild(preview);

        /* palette strip */
        var paletteStrip = el('div', 'cx-st-pack-palette');
        ['primary', 'secondary', 'accent', 'background', 'surface', 'text'].forEach(function (k) {
          var sw = el('span', 'cx-st-pack-sw');
          sw.style.background = pack.tokens[k];
          sw.title = k + ': ' + pack.tokens[k];
          paletteStrip.appendChild(sw);
        });
        card.appendChild(paletteStrip);

        /* info */
        var info = el('div', 'cx-st-pack-info');
        info.innerHTML =
          '<b>' + esc(pack.name) + '</b>' +
          '<span class="cx-tag">' + esc(pack.category) + '</span>' +
          '<p class="cx-mute">' + esc(pack.desc) + '</p>' +
          '<div class="cx-st-pack-meta">' +
            '<span>Motion: ' + esc(pack.motionProfile) + '</span>' +
            '<span>Radius: ' + pack.tokens.radius + 'px</span>' +
            '<span>' + esc(pack.tokens.fontHeading) + '</span>' +
          '</div>';
        card.appendChild(info);

        /* actions */
        var actions = el('div', 'cx-st-pack-actions');

        var importBtn = el('button', 'cx-btn');
        importBtn.textContent = 'Import to vault';
        importBtn.onclick = function () { importPack(pack); };
        actions.appendChild(importBtn);

        var previewBtn = el('button', 'cx-btn cx-btn-sec');
        previewBtn.textContent = 'Open in Atlas';
        previewBtn.onclick = function () { openInAtlas(pack); };
        actions.appendChild(previewBtn);

        var exportBtn = el('button', 'cx-btn cx-btn-sec');
        exportBtn.textContent = 'Export CSS';
        exportBtn.onclick = function () { exportCSS(pack); };
        actions.appendChild(exportBtn);

        card.appendChild(actions);
        gridEl.appendChild(card);
      });
    }

    renderGrid();
    root.appendChild(page);

    /* ── actions ── */
    function importPack(pack) {
      var config = {
        kind: 'atlas',
        tokens: JSON.parse(JSON.stringify(pack.tokens)),
        packId: pack.id,
        packName: pack.name
      };
      ST.saveDesign(pack.name, config);
      CX.notify(pack.name + ' imported to vault.');
    }

    function openInAtlas(pack) {
      ST.handoff = { kind: 'atlas', cfg: { tokens: JSON.parse(JSON.stringify(pack.tokens)) }, opts: {} };
      location.hash = '#create/atlas';
    }

    function exportCSS(pack) {
      var t = pack.tokens;
      var css = '/* ' + pack.name + ' — Workflow Pack */\n:root {\n' +
        '  --color-primary: ' + t.primary + ';\n' +
        '  --color-secondary: ' + t.secondary + ';\n' +
        '  --color-accent: ' + t.accent + ';\n' +
        '  --color-background: ' + t.background + ';\n' +
        '  --color-surface: ' + t.surface + ';\n' +
        '  --color-text: ' + t.text + ';\n' +
        '  --color-muted: ' + t.muted + ';\n' +
        '  --font-heading: "' + t.fontHeading + '", system-ui, sans-serif;\n' +
        '  --font-body: "' + t.fontBody + '", system-ui, sans-serif;\n' +
        '  --font-mono: "' + t.fontMono + '", ui-monospace, monospace;\n' +
        '  --radius: ' + t.radius + 'px;\n' +
        '  --motion-profile: "' + pack.motionProfile + '";\n' +
        '}\n';
      CX.download(pack.id + '-tokens.css', css, 'text/css');
    }

    ST.own(root, function () { root.innerHTML = ''; });
  };

  ST.registerTool({
    id: 'packs', name: 'Workflow Packs', icon: 'col',
    desc: 'Professional creative starter kits: design tokens, gradient presets, motion profiles and backgrounds.',
    route: '#create/packs'
  });
})();
