/* Unified Creative Studio — #create/unified
   Cross-tool creative dashboard: recent work, creative workflows,
   tool status and quick-start cards. Depends: CX.*, ST */
(function () {
  'use strict';
  var V = CX.views, U = CX.util, ST = CX.studio;
  var $ = U.$, $$ = U.$$, el = U.el, esc = U.esc, icon = CX.icon;

  /* ── workflow templates ── */
  var WORKFLOWS = [
    {
      id: 'brand-identity',
      name: 'Brand identity kit',
      desc: 'Build a complete brand: colours, typography, gradients, backgrounds and motion profile.',
      steps: [
        { tool: '#create/atlas', label: 'Set up design tokens in Design Atlas' },
        { tool: '#create/gradient', label: 'Create brand gradient presets' },
        { tool: '#create/background', label: 'Design hero backgrounds' },
        { tool: '#create/director', label: 'Define motion personality' },
        { tool: '#prompts/design-token-audit', label: 'Audit tokens for accessibility' }
      ]
    },
    {
      id: 'landing-page',
      name: 'Landing page design',
      desc: 'Design all visual assets for a landing page: hero background, section gradients, entrance animations.',
      steps: [
        { tool: '#prompts/landing-page-outline', label: 'Plan sections with Prompt Lab' },
        { tool: '#create/background', label: 'Design hero background' },
        { tool: '#create/gradient', label: 'Create section gradients' },
        { tool: '#create/motion', label: 'Choreograph entrance animations' },
        { tool: '#prompts/motion-entrance-choreography', label: 'Plan motion choreography' }
      ]
    },
    {
      id: 'immersive-experience',
      name: 'Immersive experience',
      desc: 'Plan and prototype an immersive web experience from concept to implementation brief.',
      steps: [
        { tool: '#create/2050', label: 'Browse experience blueprints' },
        { tool: '#prompts/experience-blueprint-brief', label: 'Write creative brief' },
        { tool: '#create/atlas', label: 'Define design tokens' },
        { tool: '#create/motion', label: 'Prototype key animations' },
        { tool: '#prompts/scroll-storytelling-plan', label: 'Plan scroll interactions' }
      ]
    },
    {
      id: 'design-system',
      name: 'Design system bootstrap',
      desc: 'Create a design system from scratch: tokens, motion, gradients and documentation.',
      steps: [
        { tool: '#create/atlas', label: 'Build token foundation' },
        { tool: '#create/gradient', label: 'Define gradient primitives' },
        { tool: '#create/director', label: 'Set motion language' },
        { tool: '#create/reference', label: 'Browse component patterns' },
        { tool: '#prompts/design-token-audit', label: 'Validate token coverage' }
      ]
    },
    {
      id: 'animation-pack',
      name: 'Animation pack',
      desc: 'Build a reusable animation library: entrance, exit, hover and scroll presets with a motion profile.',
      steps: [
        { tool: '#create/director', label: 'Choose motion personality' },
        { tool: '#create/motion', label: 'Design entrance presets' },
        { tool: '#prompts/motion-system-profile', label: 'Document motion tokens' },
        { tool: '#prompts/motion-entrance-choreography', label: 'Plan page choreography' }
      ]
    }
  ];

  /* ── tool definitions for status cards ── */
  var TOOL_CARDS = [
    { id: 'gradient', name: 'Gradient Maker', route: '#create/gradient', icon: 'palette', desc: 'Linear, radial, conic and mesh gradients' },
    { id: 'background', name: 'Background Maker', route: '#create/background', icon: 'layers', desc: '80+ layered generators' },
    { id: 'motion', name: 'Motion Studio', route: '#create/motion', icon: 'spark', desc: '52+ motion presets with timeline' },
    { id: 'director', name: 'Motion Director', route: '#create/director', icon: 'spark', desc: '7 motion personality profiles' },
    { id: '2050', name: 'Codely 2050', route: '#create/2050', icon: 'spark', desc: '36 immersive experience blueprints' },
    { id: 'atlas', name: 'Design Atlas', route: '#create/atlas', icon: 'palette', desc: 'Design-system token builder' },
    { id: 'reference', name: 'Reference Studio', route: '#create/reference', icon: 'book', desc: 'Component reference browser' }
  ];

  V['create/unified'] = function (root) {
    history.replaceState(null, '', '#create/studio');
    if (V['create/studio']) { V['create/studio'](root); return; }
    root.innerHTML = '';
    CX.setMeta('Unified Creative Studio', 'Cross-tool creative dashboard: recent work, creative workflows, tool quick-launch and design vault.');

    var page = el('div', 'cx-page');

    /* ── hero ── */
    var hero = el('section', 'cx-st-uni-hero');
    hero.innerHTML =
      '<div class="cx-st-herotxt">' +
        '<span class="cx-eyebrow">Unified Creative Studio</span>' +
        '<h1>All creative tools.<br>One workspace.</h1>' +
        '<p>Design gradients, backgrounds, animations, motion systems, immersive experiences and design tokens — all from one place, with cross-tool workflows and a shared vault.</p>' +
        '<div class="cx-row">' +
          '<a class="btn pri" href="#create/studio">' + icon('palette') + 'Classic Studio</a>' +
          '<a class="btn" href="#create/saved">' + icon('folder') + 'My designs</a>' +
        '</div>' +
      '</div>';
    page.appendChild(hero);

    /* ── recent work ── */
    var recentDesigns = ST.designs().slice(0, 6);
    if (recentDesigns.length) {
      var recSec = el('section', 'cx-section');
      recSec.innerHTML = '<div class="cx-head"><div><h2>Recent work</h2><p>Your latest saved designs across all tools.</p></div><a class="btn" href="#create/saved">View all</a></div>';
      var recGrid = el('div', 'cx-st-uni-recent');
      recentDesigns.forEach(function (d) {
        var kindLabel = d.kind === 'gradient' ? 'Gradient' : d.kind === 'motion' ? 'Motion' : d.kind === 'director' ? 'Director' : d.kind === '2050' ? '2050' : d.kind === 'atlas' ? 'Atlas' : 'Background';
        var card = el('a', 'cx-st-uni-rcard');
        card.href = d.kind === 'gradient' ? '#create/gradient' : d.kind === 'motion' ? '#create/motion' : d.kind === 'director' ? '#create/director' : d.kind === '2050' ? '#create/2050' : d.kind === 'atlas' ? '#create/atlas' : '#create/background';
        card.innerHTML =
          '<div class="cx-st-uni-rthumb"></div>' +
          '<div class="cx-st-uni-rmeta"><b>' + esc(d.name) + '</b><small>' + esc(kindLabel) + ' · ' + esc(U.ago(d.updatedAt)) + '</small></div>';
        recGrid.appendChild(card);
      });
      recSec.appendChild(recGrid);
      page.appendChild(recSec);
    }

    /* ── tools grid ── */
    var toolSec = el('section', 'cx-section');
    toolSec.innerHTML = '<div class="cx-head"><div><h2>Creative tools</h2><p>7 specialised tools for every part of the creative process.</p></div></div>';
    var toolGrid = el('div', 'cx-st-uni-tools');
    TOOL_CARDS.forEach(function (t) {
      var card = el('a', 'cx-st-uni-tcard');
      card.href = t.route;
      card.innerHTML = '<span class="cx-st-uni-ticon">' + icon(t.icon) + '</span><b>' + esc(t.name) + '</b><span class="cx-mute">' + esc(t.desc) + '</span>';
      toolGrid.appendChild(card);
    });
    toolSec.appendChild(toolGrid);
    page.appendChild(toolSec);

    /* ── workflows ── */
    var wfSec = el('section', 'cx-section');
    wfSec.innerHTML = '<div class="cx-head"><div><h2>Creative workflows</h2><p>Guided multi-tool workflows for common creative tasks.</p></div></div>';
    var wfGrid = el('div', 'cx-st-uni-workflows');
    WORKFLOWS.forEach(function (wf) {
      var card = el('div', 'cx-st-uni-wfcard');
      var stepsHtml = wf.steps.map(function (s, i) {
        return '<a class="cx-st-uni-step" href="' + esc(s.tool) + '"><span class="cx-st-uni-stepnum">' + (i + 1) + '</span>' + esc(s.label) + '</a>';
      }).join('');
      card.innerHTML =
        '<div class="cx-st-uni-wfhead"><b>' + esc(wf.name) + '</b><p class="cx-mute">' + esc(wf.desc) + '</p></div>' +
        '<div class="cx-st-uni-steps">' + stepsHtml + '</div>';
      wfGrid.appendChild(card);
    });
    wfSec.appendChild(wfGrid);
    page.appendChild(wfSec);

    /* ── creative prompts ── */
    var promptSec = el('section', 'cx-section');
    promptSec.innerHTML = '<div class="cx-head"><div><h2>Creative prompts</h2><p>Reviewed AI prompts for creative design tasks.</p></div><a class="btn" href="#prompts">Browse all prompts</a></div>';
    var pList = el('div', 'cx-st-uni-prompts');
    var creativePrompts = [
      { id: 'gradient-hero-system', title: 'Gradient hero system' },
      { id: 'background-layer-recipe', title: 'Layered background recipe' },
      { id: 'motion-entrance-choreography', title: 'Motion choreography' },
      { id: 'motion-system-profile', title: 'Motion system profile' },
      { id: 'experience-blueprint-brief', title: 'Experience blueprint brief' },
      { id: 'design-token-audit', title: 'Design token audit' },
      { id: 'scroll-storytelling-plan', title: 'Scroll storytelling plan' }
    ];
    creativePrompts.forEach(function (p) {
      var link = el('a', 'cx-st-uni-plink');
      link.href = '#prompts/' + p.id;
      link.innerHTML = icon('doc') + esc(p.title);
      pList.appendChild(link);
    });
    promptSec.appendChild(pList);
    page.appendChild(promptSec);

    /* ── facts ── */
    var factSec = el('section', 'cx-section cx-st-facts');
    factSec.innerHTML =
      '<div class="cx-card"><h3>' + icon('check') + 'No AI required</h3><p class="cx-muted">All creative tools run entirely in your browser. Generators, presets and exports work offline.</p></div>' +
      '<div class="cx-card"><h3>' + icon('a11y') + 'Accessible output</h3><p class="cx-muted">Every animation respects reduced motion. Contrast is checked. Keyboard navigation works throughout.</p></div>' +
      '<div class="cx-card"><h3>' + icon('folder') + 'Shared vault</h3><p class="cx-muted">All tools save to one private vault in your browser. Export to back up or share your creative work.</p></div>';
    page.appendChild(factSec);

    root.appendChild(page);
    ST.own(root, function () { root.innerHTML = ''; });
  };

  ST.registerTool({
    id: 'unified', name: 'Unified Studio', icon: 'create',
    desc: 'Cross-tool creative dashboard with workflows, recent work and quick-launch for all 7 creative tools.',
    route: '#create/unified'
  });
})();
