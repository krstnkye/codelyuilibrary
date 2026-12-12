/* Codely component accessibility corrections.
   This source layer augments the named legacy recipes before previews, exports,
   Knowledge Core ingestion, and audits consume them. */
(function (root) {
  'use strict';

  var names = [
    'Shine Sweep Button', 'Ripple Click Button', 'Radar Ring Button', 'Loading State Button',
    'Floating Product', 'Ken Burns Pan', 'Marker Highlight', 'Typewriter Headline', 'Glitch Text',
    'Letter Fade-Up', 'Neon Flicker Text', 'Shimmer Text', 'Logo Marquee Strip', 'Animated Border Card',
    'Error Shake Validation', 'Animated Gradient', 'Floating Blobs', 'Aurora Glow', 'Diagonal Stripes',
    'Click-to-Open Modal', 'Timed Popup', 'Slide-In Corner Box', 'Image Lightbox', 'Flip-Style Digits',
    'Animated Progress Bar', 'Striped Animated Bar', 'Recent Activity Popup', 'Guarantee Seal',
    'Pulsing Play Button', '"Sound On" VSL Banner', 'Delayed CTA Reveal', 'Glowing Scan Line',
    'Ring Spinner', 'Bouncing Dots', 'Skeleton Shimmer', 'Page Fade-In', 'Pulse Logo Loader',
    'Preloader Overlay', 'Indeterminate Bar Loader', 'Staggered Section Entrance',
    'Cursor Highlight Animation', 'Word Accent Pill', 'Typewriter Hero', 'Toast Notification Stack',
    'Inline Form Error', 'Notification Count Badge', 'Sparkle Trail Cursor', 'Click Ripple Burst',
    'Like Heart Toggle', 'Progress Goal Tracker', 'Interactive Step Wizard', 'Load More Button',
    'Command Palette', 'Orbiting Planets', 'CSS Robot Mascot', 'Starfield Twinkle',
    'Animated Gradient Ring', 'Retro Grid Floor', 'Skeleton Card Loader', 'Skeleton List Rows',
    'Shimmer Text Loader', 'Bouncing Dots Loader', 'Animated Gradient Border Button',
    'Spinner to Success Button', 'Gradient Animated Headline', 'Glow Border Product Card',
    'Exit Intent Discount Popup', 'Scroll-Driven Progress Ring', 'Username Availability Checker'
  ];
  var target = Object.create(null);
  names.forEach(function (name) { target[name] = true; });

  (root.CL_R || []).forEach(function (recipe) {
    if (!target[recipe.n] || !recipe.s || !recipe.css || /prefers-reduced-motion/.test(recipe.css)) return;
    var s = recipe.s;
    recipe.css += '\n@media (prefers-reduced-motion: reduce){' +
      s + ',' + s + ' *,' + s + '::before,' + s + '::after,' + s + ' *::before,' + s + ' *::after{' +
      'animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;' +
      'transition-duration:.01ms!important;scroll-behavior:auto!important}}';
  });
})(typeof window !== 'undefined' ? window : globalThis);
