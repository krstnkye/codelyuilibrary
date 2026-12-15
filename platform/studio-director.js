/* Codely Motion Director — project-level motion system designer.
   Route: #create/director. Depends on CodelyMotion (core/motion.js) and CX.studio (studio-tools.js). */
(function () {
  'use strict';
  var M = typeof CodelyMotion !== 'undefined' ? CodelyMotion : null;
  if (!M) return;
  var V = CX.views, ST = CX.studio, U = CX.util, esc = U.esc, $ = U.$, el = U.el, icon = CX.icon;

  V['create/director'] = function (root) {
    CX.setMeta('Motion Director', 'Choose a motion profile and export a complete motion system: CSS tokens, runtime, page transitions and a Markdown guide.');
    var cfg = (ST.handoff && ST.handoff.kind === 'director') ? ST.handoff.cfg : (ST.draft('director') || M.normalizeDirector({}));
    ST.handoff = null;

    root.innerHTML = '<div class="cx-st-app cx-st-director">' +
      '<div class="cx-st-bar"><a href="#create/studio" class="cx-iconbtn" aria-label="Back to Studio">' + icon('arrow-left') + '</a>' +
      '<span class="cx-st-tgl"><button type="button" class="cx-iconbtn" data-left aria-label="Show profiles panel" aria-expanded="false">' + icon('grid') + '</button></span>' +
      '<span class="cx-st-name" data-name></span><div class="cx-row">' +
      '<button type="button" class="btn sm" data-save>' + icon('check') + 'Save</button>' +
      '<button type="button" class="btn sm ghost" data-export>' + icon('download') + 'Export</button>' +
      '<span class="cx-st-tgl"><button type="button" class="cx-iconbtn" data-right aria-label="Show inspector panel" aria-expanded="false">' + icon('gear') + '</button></span>' +
      '</div></div>' +
      '<div class="cx-st-left">' +
        '<div class="cx-st-profiles" data-profiles></div>' +
      '</div>' +
      '<div class="cx-st-center">' +
        '<div class="cx-st-stagewrap"><div class="cx-st-canvas cx-st-dir-preview" data-stage></div></div>' +
      '</div>' +
      '<div class="cx-st-right">' +
        '<div class="cx-st-inspector" data-insp></div>' +
      '</div>' +
    '</div>';

    var stageEl = $('[data-stage]', root), inspEl = $('[data-insp]', root), profilesEl = $('[data-profiles]', root);
    var sysCtrl = null, app = root.firstChild, $$ = U.$$;
    function panelToggle(btnSel, cls) { var b = $(btnSel, root); if (!b) return; b.onclick = function () { var on = !app.classList.contains(cls); app.classList.remove('show-left', 'show-right'); if (on) app.classList.add(cls); $$('[data-left],[data-right]', root).forEach(function (x) { x.setAttribute('aria-expanded', 'false'); }); b.setAttribute('aria-expanded', String(on)); }; }
    panelToggle('[data-left]', 'show-left'); panelToggle('[data-right]', 'show-right');

    /* ---- profiles ---- */
    function drawProfiles() {
      var h = '<div class="cx-st-phead"><span class="cx-eyebrow">Profiles</span></div>';
      M.PROFILES.forEach(function (p) {
        h += '<button type="button" class="cx-st-preset' + (cfg.profile === p.id ? ' active' : '') + '" data-pid="' + p.id + '" title="' + esc(p.desc) + '"><b>' + esc(p.n) + '</b><small>' + esc(p.desc) + '</small></button>';
      });
      profilesEl.innerHTML = h;
      profilesEl.onclick = function (e) {
        var btn = e.target.closest('[data-pid]'); if (!btn) return;
        cfg = M.normalizeDirector({ profile: btn.dataset.pid });
        ST.saveDraft('director', cfg);
        rebuild();
      };
    }

    /* ---- stage: mock site preview using the director CSS/JS ---- */
    function mountStage() {
      if (sysCtrl) { sysCtrl.destroy(); sysCtrl = null; }
      var tokens = M.directorTokens(cfg);
      stageEl.innerHTML = '<style>' + M.directorCSS(cfg, '.cx-st-dir-preview') + '\n' +
        '.cx-st-dir-preview{color:var(--cm-paper,#F5F5F0);font:16px/1.5 Inter,system-ui,sans-serif;--cm-lime:#B9F36B;--cm-violet:#A78BFA;--cm-ink:#151719;--cm-paper:#F5F5F0;--cm-surface:#22272B;overflow-y:auto;background:var(--cm-ink);padding:0;position:relative}\n' +
        '.cx-st-dir-preview .dir-hero{padding:clamp(24px,5vw,48px);min-height:200px}\n' +
        '.cx-st-dir-preview .dir-eyebrow{font:600 11px/1 "JetBrains Mono",monospace;text-transform:uppercase;letter-spacing:.1em;color:var(--cm-lime)}\n' +
        '.cx-st-dir-preview .dir-title{font:700 clamp(28px,4vw,44px)/1.05 "Space Grotesk",sans-serif;letter-spacing:-.02em;margin:.3em 0}\n' +
        '.cx-st-dir-preview .dir-text{color:rgba(245,245,240,.7);max-width:36ch}\n' +
        '.cx-st-dir-preview .dir-btn{display:inline-flex;padding:.7em 1.1em;border-radius:999px;background:var(--cm-lime);color:var(--cm-ink);font:600 14px/1 Inter,sans-serif;text-decoration:none;border:0;cursor:pointer;margin-top:1em}\n' +
        '.cx-st-dir-preview .dir-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;padding:0 clamp(16px,4vw,48px) clamp(24px,4vw,48px)}\n' +
        '.cx-st-dir-preview .dir-card{background:var(--cm-surface);border:1px solid rgba(245,245,240,.08);border-radius:14px;padding:16px}\n' +
        '.cx-st-dir-preview .dir-card b{display:block;font:600 15px/1.3 "Space Grotesk",sans-serif;margin-bottom:.3em}\n' +
        '.cx-st-dir-preview .dir-card p{margin:0;font-size:13px;color:rgba(245,245,240,.6)}\n' +
        '.cx-st-dir-preview .dir-orb{position:absolute;border-radius:50%;filter:blur(1px);opacity:.5}\n' +
        '</style>' +
        '<div class="dir-hero">' +
          '<p class="dir-eyebrow" data-hero="1">New release</p>' +
          '<h2 class="dir-title" data-hero="2">Build the unbelievable</h2>' +
          '<p class="dir-text" data-hero="3" data-level="secondary">Motion that guides attention, then gets out of the way.</p>' +
          '<a class="dir-btn" href="#" data-hero="4" data-hover onclick="return false">Get started →</a>' +
        '</div>' +
        '<div class="dir-grid" data-reveal-group>' +
          '<div class="dir-card" data-reveal data-hover tabindex="0"><b>Plan</b><p>Short copy here.</p></div>' +
          '<div class="dir-card" data-reveal data-hover tabindex="0"><b>Design</b><p>Short copy here.</p></div>' +
          '<div class="dir-card" data-reveal data-hover tabindex="0"><b>Build</b><p>Short copy here.</p></div>' +
        '</div>' +
        (tokens.parallax > 0 ? '<span class="dir-orb" data-parallax="0.3" style="width:80px;height:80px;left:70%;top:30%;background:var(--cm-violet)" aria-hidden="true"></span><span class="dir-orb" data-parallax="0.6" style="width:50px;height:50px;left:12%;top:60%;background:var(--cm-lime)" aria-hidden="true"></span>' : '');

      sysCtrl = M.systemRuntime(stageEl, tokens);
    }

    /* ---- inspector ---- */
    function drawInspector() {
      var t = M.directorTokens(cfg);
      var h = '<div class="cx-st-insp-sec"><span class="cx-eyebrow">Settings</span>';
      h += '<label>Duration <input type="range" data-d="dur" value="' + cfg.dur + '" min="150" max="1600" step="10"><output>' + cfg.dur + ' ms</output></label>';
      h += '<label>Easing <select data-d="ease">' + Object.keys(M.EASINGS).map(function (e) { return '<option value="' + e + '"' + (cfg.ease === e ? ' selected' : '') + '>' + esc(M.EASE_LBL[e] || e) + '</option>'; }).join('') + '</select></label>';
      h += '<label>Distance <input type="range" data-d="dist" value="' + cfg.dist + '" min="0" max="80" step="1"><output>' + cfg.dist + ' px</output></label>';
      h += '<label>Stagger <input type="range" data-d="stagger" value="' + cfg.stagger + '" min="0" max="300" step="10"><output>' + cfg.stagger + ' ms</output></label>';
      h += '<label>Intensity <input type="range" data-d="intensity" value="' + cfg.intensity + '" min="0.3" max="1.6" step="0.05"><output>' + cfg.intensity + '</output></label>';
      h += '</div>';

      h += '<div class="cx-st-insp-sec"><span class="cx-eyebrow">Styles</span>';
      h += '<label>Reveal <select data-d="reveal">' + Object.keys(M.REVEALS).map(function (k) { return '<option value="' + k + '"' + (cfg.reveal === k ? ' selected' : '') + '>' + esc(M.REVEALS[k]) + '</option>'; }).join('') + '</select></label>';
      h += '<label>Hero <select data-d="hero">' + Object.keys(M.HEROES).map(function (k) { return '<option value="' + k + '"' + (cfg.hero === k ? ' selected' : '') + '>' + esc(M.HEROES[k]) + '</option>'; }).join('') + '</select></label>';
      h += '<label>Hover <select data-d="hover">' + Object.keys(M.HOVERS).map(function (k) { return '<option value="' + k + '"' + (cfg.hover === k ? ' selected' : '') + '>' + esc(M.HOVERS[k]) + '</option>'; }).join('') + '</select></label>';
      h += '<label>Page transition <select data-d="page">' + Object.keys(M.PAGE_KINDS).map(function (k) { return '<option value="' + k + '"' + (cfg.page === k ? ' selected' : '') + '>' + esc(M.PAGE_KINDS[k]) + '</option>'; }).join('') + '</select></label>';
      h += '<label>Parallax <input type="range" data-d="parallax" value="' + cfg.parallax + '" min="0" max="1" step="0.05"><output>' + Math.round(cfg.parallax * 100) + '%</output></label>';
      h += '</div>';

      h += '<div class="cx-st-insp-sec"><span class="cx-eyebrow">Options</span>';
      h += '<label><input type="checkbox" data-d="loops"' + (cfg.loops ? ' checked' : '') + '> Allow continuous loops</label>';
      h += '<label><input type="checkbox" data-d="repeat"' + (cfg.repeat ? ' checked' : '') + '> Repeat reveals on scroll-back</label>';
      h += '<label>Reduced motion <select data-d="reduced"><option value="fade"' + (cfg.reduced === 'fade' ? ' selected' : '') + '>Short fade</option><option value="static"' + (cfg.reduced === 'static' ? ' selected' : '') + '>No animation</option></select></label>';
      h += '</div>';

      h += '<div class="cx-st-insp-sec"><span class="cx-eyebrow">Tokens preview</span><pre class="cx-st-tokens">' +
        '--motion-dur: ' + t.duration.primary + 'ms;\n--motion-dur-secondary: ' + t.duration.secondary + 'ms;\n--motion-ease: ' + t.easing + ';\n--motion-distance: ' + t.distance + 'px;\n--motion-stagger: ' + t.stagger + 'ms;</pre></div>';

      h += '<div class="cx-st-insp-sec"><button type="button" class="btn sm" data-hero-open>' + icon('spark') + 'Open hero in Motion Studio</button>' +
        '<button type="button" class="btn sm ghost" data-send-creator>' + icon('upload') + 'Send to Creator</button></div>';

      inspEl.innerHTML = h;

      inspEl.onchange = inspEl.oninput = function (e) {
        var k = e.target.dataset.d; if (!k) return;
        if (e.target.type === 'checkbox') cfg[k] = e.target.checked;
        else if (e.target.type === 'range' || e.target.type === 'number') cfg[k] = parseFloat(e.target.value);
        else cfg[k] = e.target.value;
        cfg = M.normalizeDirector(cfg);
        ST.saveDraft('director', cfg);
        var out = e.target.parentNode.querySelector('output');
        if (out) {
          if (k === 'parallax') out.textContent = Math.round(cfg.parallax * 100) + '%';
          else if (k === 'dur' || k === 'stagger') out.textContent = cfg[k] + ' ms';
          else if (k === 'dist') out.textContent = cfg[k] + ' px';
          else out.textContent = cfg[k];
        }
        rebuild();
      };
      inspEl.onclick = function (e) {
        if (e.target.closest('[data-hero-open]')) {
          ST.open('motion', M.heroConfig(cfg));
        }
        if (e.target.closest('[data-send-creator]')) {
          ST.creatorBridge.sendMotion(cfg);
          CX.notify('Motion settings sent to Creator. Open a Creator project to apply.');
          location.hash = '#create';
        }
      };
    }

    /* ---- controls ---- */
    function setupBar() {
      var nameEl = $('[data-name]', root);
      nameEl.textContent = cfg.name;
      nameEl.onclick = function () {
        CX.prompt('Rename profile', cfg.name, function (n) {
          if (n) { cfg.name = n.slice(0, M.LIMITS.name); nameEl.textContent = cfg.name; ST.saveDraft('director', cfg); }
        });
      };
      $('[data-save]', root).onclick = function () {
        CX.prompt('Save as', cfg.name, function (n) {
          if (!n) return;
          cfg.name = n.slice(0, M.LIMITS.name);
          ST.saveDesign('director', cfg, n);
          CX.notify('Saved to your vault');
        });
      };
      $('[data-export]', root).onclick = function () {
        ST.exportDialog({
          title: 'Export Motion System', name: M.slug(cfg.name) + '-system',
          files: [
            { path: 'motion-system.css', content: M.directorCSS(cfg) },
            { path: 'motion-system.js', content: M.directorJS(cfg) },
            { path: 'motion-tokens.json', content: JSON.stringify(M.directorTokens(cfg), null, 2) },
            { path: 'motion-guide.md', content: M.directorGuide(cfg) },
            { path: 'motion-director-config.json', content: JSON.stringify({ codelyStudio: 1, kind: 'director', exportedAt: new Date().toISOString(), config: cfg }, null, 2) }
          ],
          note: 'Load motion-system.css in the head and motion-system.js with defer. Mark elements with data-reveal, data-hero="1..5", data-hover, data-parallax="0..1". The guide explains every token and attribute. Page transitions use the View Transitions API (Chrome 126+, Safari 18.2+); other browsers navigate normally.',
          extra: [
            { label: 'Replay preview', hint: 'Replay the motion preview', icon: 'refresh', fn: function () { if (sysCtrl) sysCtrl.replay(); } }
          ]
        });
      };
    }

    /* ---- rebuild ---- */
    function rebuild() {
      mountStage();
      drawInspector();
      drawProfiles();
      $('[data-name]', root).textContent = cfg.name;
    }

    setupBar();
    rebuild();

    ST.takeHandoff = function (kind, c) { if (kind === 'director') { cfg = M.normalizeDirector(c); ST.saveDraft('director', cfg); rebuild(); } };
    ST.own(root, function () { if (sysCtrl) sysCtrl.destroy(); ST.takeHandoff = null; });
  };
})();
