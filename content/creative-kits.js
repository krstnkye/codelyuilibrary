/* Codely — original website and funnel kit catalog.
   Data only: core/creator.js turns these definitions into canonical project documents. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelyCreativeKits = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function block(kind, content, customization) {
    return { kind: kind, content: content || {}, customization: customization || {} };
  }
  function page(id, name, slug, blocks, settings) {
    return { id: id, name: name, slug: slug, blocks: blocks, settings: settings || {} };
  }

  var kits = [
    {
      id: 'signal-saas', name: 'Signal / SaaS', projectType: 'website', category: 'SaaS',
      summary: 'A precise product story with a live workflow strip, proof architecture, and calm conversion path.',
      artDirection: 'Technical field guide', accent: '#B9F36B', surface: '#101415', preview: 'SIGNAL 01',
      designSystem: { direction: 'modern-saas', colors: { background: '#0D1011', surface: '#171C1E', text: '#F5F5F0', muted: '#9AA4A7', primary: '#B9F36B', secondary: '#77BDFB' }, typography: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'comfortable', radius: 14, shadow: 'soft', motion: 'precise' },
      pages: [
        page('home', 'Home', '/', [
          block('navigation', { brand: '{{business}}', links: ['Product', 'Method', 'Pricing'], action: 'Join the beta' }),
          block('hero', { eyebrow: 'A quieter way to ship', title: '{{business}} turns scattered product work into one clear signal.', body: '{{objective}}', primaryAction: 'Join the beta', secondaryAction: 'See the workflow', visual: 'signal-console' }),
          block('feature-rail', { eyebrow: 'Workflow', title: 'From question to decision without the handoff maze', items: ['Capture the signal', 'Shape the evidence', 'Share the decision'] }),
          block('product-showcase', { title: 'See the work, not another dashboard', body: 'A structured project view keeps the brief, evidence, decision, and next action in one sequence.', items: ['Decision log', 'Evidence threads', 'Release signal'] }),
          block('pricing', { eyebrow: 'Access', title: 'Start with the team you have', items: ['Pilot — for one product team', 'Studio — for several active products'], note: 'Pricing is configured by the project owner.' }),
          block('cta', { title: 'Make the next decision obvious.', body: 'Begin with a focused pilot and keep your current tools connected.', primaryAction: 'Request access' }),
          block('footer', { brand: '{{business}}', note: 'Clear product work, built deliberately.' })
        ]),
        page('method', 'Method', '/method', [block('navigation', { brand: '{{business}}', links: ['Home', 'Pricing'], action: 'Join the beta' }), block('hero', { eyebrow: 'The method', title: 'Evidence before momentum.', body: 'A four-part operating rhythm for decisions that survive contact with reality.' }), block('timeline', { title: 'A repeatable decision cycle', items: ['Frame', 'Gather', 'Decide', 'Review'] }), block('faq', { title: 'Before you begin', items: ['What replaces our current tools?', 'How does a pilot work?', 'Can we export our record?'] }), block('footer', { brand: '{{business}}' })]),
        page('contact', 'Contact', '/contact', [block('navigation', { brand: '{{business}}', links: ['Home', 'Method'], action: 'Contact' }), block('contact', { eyebrow: 'Private beta', title: 'Tell us where decisions get stuck.', body: 'This form requires a connected form provider before it can submit.', fields: ['Name', 'Work email', 'What should move faster?'], submissionMode: 'integration-required' }), block('footer', { brand: '{{business}}' })])
      ]
    },
    {
      id: 'atelier-architecture', name: 'Atelier / Architecture', projectType: 'website', category: 'Architecture',
      summary: 'An editorial practice site built around material, proportion, and project chronology.',
      artDirection: 'Architectural monograph', accent: '#D7C6A4', surface: '#EDE9DF', preview: 'ATELIER 24',
      designSystem: { direction: 'luxury-editorial', colors: { background: '#E8E3D8', surface: '#F7F4ED', text: '#171816', muted: '#66665F', primary: '#282D24', secondary: '#9B6B4A' }, typography: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'spacious', radius: 2, shadow: 'none', motion: 'editorial' },
      pages: [
        page('studio', 'Studio', '/', [block('navigation', { brand: '{{business}}', links: ['Projects', 'Practice', 'Contact'], action: 'Inquire' }), block('hero', { eyebrow: 'Architecture / interiors / objects', title: '{{business}} shapes places around light, use, and time.', body: '{{objective}}', primaryAction: 'View selected work', visual: 'plan-study' }), block('project-index', { title: 'Selected work', items: ['House for changing weather', 'Archive in a garden', 'A room for long conversations'] }), block('manifesto', { title: 'We begin with what the place already knows.', body: 'Material decisions are made slowly; spaces remain useful as lives change.' }), block('footer', { brand: '{{business}}', note: 'Independent architecture practice.' })]),
        page('projects', 'Projects', '/projects', [block('navigation', { brand: '{{business}}', links: ['Studio', 'Practice'], action: 'Inquire' }), block('gallery', { eyebrow: 'Selected work', title: 'Built, adapted, still becoming.', items: ['Coastal house / 2026', 'Civic archive / 2025', 'Courtyard rooms / 2024', 'Workshop residence / 2023'] }), block('project-detail', { title: 'House for changing weather', body: 'A linear dwelling organized by shade, cross-ventilation, and daily rituals.', items: ['Location — coastal', 'Status — complete', 'Scope — architecture and interiors'] }), block('footer', { brand: '{{business}}' })]),
        page('contact', 'Contact', '/contact', [block('navigation', { brand: '{{business}}', links: ['Studio', 'Projects'], action: 'Contact' }), block('contact', { eyebrow: 'New work', title: 'Begin with the site and the life around it.', body: 'Inquiry sending becomes available after a form provider is connected.', fields: ['Name', 'Email', 'Project location', 'A short brief'], submissionMode: 'integration-required' }), block('footer', { brand: '{{business}}' })])
      ]
    },
    {
      id: 'canvas-portfolio', name: 'Canvas / Portfolio', projectType: 'website', category: 'Portfolio',
      summary: 'A spatial creative portfolio with bold typographic pacing and a project-first index.',
      artDirection: 'Working wall', accent: '#6C4BFF', surface: '#F3F0E8', preview: 'CANVAS 07',
      designSystem: { direction: 'creative-experimental', colors: { background: '#F2EFE7', surface: '#FFFFFF', text: '#161616', muted: '#69645C', primary: '#6C4BFF', secondary: '#F05D3A' }, typography: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'spacious', radius: 22, shadow: 'strong', motion: 'playful' },
      pages: [
        page('work', 'Work', '/', [block('navigation', { brand: '{{business}}', links: ['Index', 'About', 'Contact'], action: 'Available for select work' }), block('hero', { eyebrow: 'Independent creative practice', title: '{{business}} builds identities, interfaces, and stories with a point of view.', body: '{{objective}}', primaryAction: 'Open project index', visual: 'kinetic-type' }, { background: { type: 'gradient', angle: 128, from: '#F2EFE7', to: '#D9D0FF' } }), block('project-index', { title: 'Recent commissions', items: ['Common Ground — identity system', 'Afterlight — digital exhibition', 'Field Objects — art direction', 'Intervals — interactive editorial'] }), block('services', { title: 'Useful across the whole expression', items: ['Identity direction', 'Digital product design', 'Creative development', 'Editorial systems'] }), block('footer', { brand: '{{business}}', note: 'Ideas with a working prototype.' })]),
        page('about', 'About', '/about', [block('navigation', { brand: '{{business}}', links: ['Work', 'Contact'], action: 'Say hello' }), block('manifesto', { eyebrow: 'About', title: 'Direction first. Decoration only when it carries meaning.', body: 'A small practice for teams who need the strategy and the artifact to agree.' }), block('timeline', { title: 'How projects move', items: ['Define the tension', 'Build the visual grammar', 'Prototype the behavior', 'Ship the system'] }), block('footer', { brand: '{{business}}' })]),
        page('contact', 'Contact', '/contact', [block('navigation', { brand: '{{business}}', links: ['Work', 'About'], action: 'Contact' }), block('contact', { eyebrow: 'New collaboration', title: 'Bring the difficult brief.', body: 'Sending is disabled until a form integration is connected.', fields: ['Name', 'Email', 'What are we making?', 'Timing'], submissionMode: 'integration-required' }), block('footer', { brand: '{{business}}' })])
      ]
    },
    {
      id: 'field-notes-lead', name: 'Field Notes / Lead inquiry', projectType: 'funnel', category: 'Lead generation',
      summary: 'A transparent three-step inquiry that qualifies fit without pressure tactics.',
      artDirection: 'Research notebook', accent: '#E8FF7A', surface: '#18201D', preview: 'FLOW 03',
      designSystem: { direction: 'organic', colors: { background: '#F3F0E6', surface: '#FEFCF5', text: '#1D2521', muted: '#69716C', primary: '#2E5B48', secondary: '#E0A64B' }, typography: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'comfortable', radius: 10, shadow: 'soft', motion: 'gentle' },
      pages: [
        page('landing', 'Inquiry', '/', [block('hero', { eyebrow: 'A focused working session', title: '{{business}} helps teams turn a difficult brief into a clear next move.', body: '{{objective}}', primaryAction: 'Check project fit' }), block('benefits', { title: 'What the first conversation covers', items: ['The decision underneath the brief', 'What must be true for the work to succeed', 'A realistic next step'] }), block('lead-form', { title: 'Start with the essentials', fields: ['Name', 'Work email', 'What are you trying to change?'], action: 'Continue', submissionMode: 'integration-required' }), block('footer', { brand: '{{business}}', note: 'No automatic submission is configured.' })], { funnelStep: 'landing' }),
        page('qualify', 'Project fit', '/project-fit', [block('progress', { current: 2, total: 3, label: 'Project fit' }), block('hero', { eyebrow: 'Step two', title: 'What would make this worth doing?', body: 'Choose the context that best describes the work.' }), block('lead-form', { title: 'Project context', fields: ['Project type', 'Desired outcome', 'Timing', 'Budget context'], action: 'Review inquiry', submissionMode: 'integration-required' })], { funnelStep: 'qualify' }),
        page('confirmation', 'Confirmation', '/confirmation', [block('progress', { current: 3, total: 3, label: 'Confirmation' }), block('confirmation', { title: 'Your inquiry is ready to send.', body: 'Connect a form provider to deliver this information. Nothing has been submitted yet.', action: 'Return to start', state: 'not-submitted' }), block('footer', { brand: '{{business}}' })], { funnelStep: 'confirmation' })
      ]
    },
    {
      id: 'launch-sequence', name: 'Launch Sequence / Product', projectType: 'funnel', category: 'Product launch',
      summary: 'A composed product launch path with an evidence-led offer and honest waitlist state.',
      artDirection: 'Industrial launch dossier', accent: '#FF7557', surface: '#151719', preview: 'LAUNCH 11',
      designSystem: { direction: 'cinematic', colors: { background: '#111315', surface: '#1B1E21', text: '#F5F1E8', muted: '#A7A39B', primary: '#FF7557', secondary: '#7EA7FF' }, typography: { heading: 'Space Grotesk', body: 'Inter', code: 'JetBrains Mono' }, spacing: 'spacious', radius: 8, shadow: 'strong', motion: 'cinematic' },
      pages: [
        page('launch', 'Launch', '/', [block('hero', { eyebrow: 'Release 01', title: '{{business}} is built for the moment the prototype becomes a product.', body: '{{objective}}', primaryAction: 'See the release' }, { background: { type: 'gradient', angle: 145, from: '#111315', to: '#35241F' } }), block('product-showcase', { title: 'A deliberate first release', body: 'Show the product mechanism, constraints, and intended use without invented metrics.', items: ['Core capability', 'Operating detail', 'Known limit'] }), block('cta', { title: 'Follow the release', body: 'Join the waitlist after a form integration is connected.', primaryAction: 'Open waitlist' })], { funnelStep: 'landing' }),
        page('offer', 'Release details', '/release', [block('progress', { current: 2, total: 3, label: 'Release details' }), block('pricing', { eyebrow: 'Offer', title: 'Choose only when the fit is clear', items: ['Early access — scope configured by owner', 'Team release — scope configured by owner'], note: 'No price or scarcity claim is invented by this kit.' }), block('lead-form', { title: 'Join the release list', fields: ['Name', 'Email', 'Intended use'], action: 'Review', submissionMode: 'integration-required' })], { funnelStep: 'offer' }),
        page('confirmation', 'Review', '/review', [block('confirmation', { title: 'Ready when your integration is.', body: 'This preview has not stored or sent any details. Connect a supported form service before publishing.', state: 'not-submitted' }), block('footer', { brand: '{{business}}' })], { funnelStep: 'confirmation' })
      ]
    }
  ];

  return { all: kits, byId: function (id) { return kits.filter(function (kit) { return kit.id === id; })[0] || null; } };
});
