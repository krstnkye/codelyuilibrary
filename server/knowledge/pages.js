/* Public map of Codely pages (routes that exist in platform/*.js, app.js and lab.js).
   Keep in step with the command palette in platform/shell.js. Only list routes that work. */
'use strict';
const PAGES = [
  { href: '#home', title: 'Home', summary: 'Start page with search, featured components and AI Studio entry.' },
  { href: '#components', title: 'Components', summary: 'Browse, search and filter every published component by category, framework, difficulty and tags.', keywords: 'browse library search filter' },
  { href: '#sections', title: 'Sections', summary: 'Full-width page sections (heroes, pricing, footers and more).', keywords: 'hero footer pricing landing section' },
  { href: '#templates', title: 'Templates', summary: 'Ready-made page templates assembled from components.', keywords: 'page template landing' },
  { href: '#animations', title: 'Animations', summary: 'Animated and motion components.', keywords: 'motion animation keyframes effects' },
  { href: '#create/studio', title: 'Codely Studio', summary: 'Visual gradient and background makers that export CSS, HTML, JS, React, Tailwind or images. Works without AI; designs save in this browser.', keywords: 'studio create design gradient background maker generator' },
  { href: '#create/gradient', title: 'Gradient Maker', summary: 'Design linear, radial, conic and mesh gradients with a stop editor, colour picker, motion, image-to-gradient and 200+ presets.', keywords: 'gradient mesh aurora color stops css linear radial conic animated' },
  { href: '#create/background', title: 'Background Maker', summary: 'Layer 80+ generators (patterns, particles, aurora, grids, retro, interactive) into a background; export code or images up to 4K.', keywords: 'background pattern particles starfield grid noise grain hero wallpaper layers' },
  { href: '#create/motion', title: 'Motion Studio', summary: 'Design motion with 52+ presets, a visual timeline, keyframe editor and live preview. Export CSS animations, CSS transitions, Web Animations API JavaScript, or standalone HTML. Every preset respects prefers-reduced-motion.', keywords: 'animation motion entrance exit hover scroll loop parallax keyframe timeline easing reduced-motion waapi' },
  { href: '#create/director', title: 'Motion Director', summary: 'Choose a motion profile (7 personality presets from Minimal to Experimental) and export a complete motion system: CSS tokens, a reveal and parallax runtime, page transitions via View Transitions, and a Markdown guide. Apply to Creator projects.', keywords: 'motion system profile tokens reveal hero hover page transition parallax director design system' },
  { href: '#create/2050', title: 'Codely 2050', summary: 'Explore 36 immersive experience blueprints across 10 design universes (Cinematic Realities, Spatial Futures, Synthetic Life, Liquid Dimensions, Cosmic Architecture, Post-Digital Editorial, Machine Intelligence, Beyond Minimalism, Digital Dreamscapes, Future Nostalgia). Customise palettes, frameworks, layouts and export implementation prompts, blueprint JSON, concept SVGs or demo HTML.', keywords: 'experience blueprint universe immersive 2050 cinematic spatial synthetic cosmic editorial futuristic minimal dreamscapes nostalgia webgl canvas shader 3d prompt' },
  { href: '#create/atlas', title: 'Design Atlas', summary: 'Visual design-system explorer and token builder. Edit colour palettes with contrast ratings, preview a type scale across 10 sizes, inspect spacing and radius scales, audit shadows and export design tokens as CSS variables, JSON or Tailwind config. Includes a WCAG contrast checker and live component preview.', keywords: 'design system tokens palette typography spacing radius shadow contrast accessibility wcag css variables tailwind json brand' },
  { href: '#create/reference', title: 'Reference Studio', summary: 'Visual component reference browser. Browse all components by category group (Layout, Navigation, Hero, Data Display, Feedback, Forms, Media, Interactive, Content, Effects), search by name, ID or tags, view details with difficulty and framework info, and open any component in Playground.', keywords: 'reference browse components category search inspect usage pattern library' },
  { href: '#create/saved', title: 'My Studio designs', summary: 'Gradients and backgrounds saved in this browser. Import and back up configs.', keywords: 'saved designs vault gradients backgrounds' },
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
  { href: '#pricing', title: 'Pricing', summary: 'Codely plans.', keywords: 'price plan' },
  { href: '#about', title: 'About Codely', summary: 'What Codely is.', keywords: 'about' }
];
module.exports = { PAGES: PAGES };
