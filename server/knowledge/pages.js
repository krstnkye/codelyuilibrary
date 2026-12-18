/* Public map of Codely pages (routes that exist in platform/*.js, app.js and lab.js).
   Keep in step with the command palette in platform/shell.js. Only list routes that work. */
'use strict';
const PAGES = [
  { href: '#home', title: 'Home', summary: 'Start page with search, featured components and AI Studio entry.' },
  { href: '#components', title: 'Components', summary: 'Browse, search and filter every published component by category, framework, difficulty and tags.', keywords: 'browse library search filter' },
  { href: '#sections', title: 'Sections', summary: 'Full-width page sections (heroes, pricing, footers and more).', keywords: 'hero footer pricing landing section' },
  { href: '#templates', title: 'Templates', summary: 'Ready-made page templates assembled from components.', keywords: 'page template landing' },
  { href: '#animations', title: 'Animations', summary: 'Animated and motion components.', keywords: 'motion animation keyframes effects' },
  { href: '#playground', title: 'Playground', summary: 'Edit HTML, CSS and JavaScript with a live, sandboxed preview. Open any component with #playground/<id>.', keywords: 'editor experiment live preview code' },
  { href: '#ai', title: 'AI Studio', summary: 'Seven focused AI modes: Generate, Remix, Repair, Explain, Convert, Brand and Page.', keywords: 'generate remix repair explain convert brand page ai' },
  { href: '#ai?mode=repair', title: 'AI Studio: Repair', summary: 'Fix broken HTML, CSS, JavaScript or React code; every change is listed.', keywords: 'fix broken bug error debug' },
  { href: '#ai?mode=convert', title: 'AI Studio: Convert', summary: 'Convert code to React, TSX, Next.js, Tailwind or Systeme.io.', keywords: 'react tsx nextjs tailwind systeme convert' },
  { href: '#ai?mode=remix', title: 'AI Studio: Remix', summary: 'Three variations of a component. Open with #ai?mode=remix&component=<id>.', keywords: 'variation remix restyle' },
  { href: '#ai?mode=page', title: 'AI Studio: Page', summary: 'Build a full landing page from a description.', keywords: 'landing page website build' },
  { href: '#a11y', title: 'Accessibility checker', summary: 'Check code for accessibility problems.', keywords: 'accessibility a11y contrast aria wcag' },
  { href: '#doctor', title: 'Code Doctor', summary: 'Auto-fix common code problems.', keywords: 'fix repair doctor' },
  { href: '#checker', title: 'Code Checker', summary: 'Analyse pasted code.', keywords: 'check analyse validate' },
  { href: '#brand-kits', title: 'Brand kits', summary: 'Save brand colours, fonts, radius and spacing, then apply them to components.', keywords: 'brand colors fonts theme tokens' },
  { href: '#projects', title: 'Projects', summary: 'Save components into projects with versions (stored in this browser).', keywords: 'save project versions' },
  { href: '#collections', title: 'Collections', summary: 'Group components into collections.', keywords: 'collection group' },
  { href: '#favorites', title: 'Favorites', summary: 'Components you starred.', keywords: 'favorite star saved' },
  { href: '#learn', title: 'Learn', summary: 'Beginner lessons on using and customising components.', keywords: 'lesson tutorial learn beginner' },
  { href: '#finder', title: 'Find My Component', summary: 'Guided finder that asks a few questions.', keywords: 'finder wizard find' },
  { href: '#studio', title: 'Mascot Studio', summary: 'Play with the Codely mascot and its animations.', keywords: 'mascot robot' },
  { href: '#settings', title: 'Settings', summary: 'Theme, motion, sound and AI connection settings.', keywords: 'settings theme motion sound' },
  { href: '#account', title: 'Subscription access', summary: 'View confirmed Codely membership status, access dates and renewal information.', keywords: 'subscription membership access renewal account' },
  { href: '#about', title: 'About Codely', summary: 'What Codely is.', keywords: 'about' }
];
module.exports = { PAGES: PAGES };
