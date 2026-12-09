/* Codely — hand-written Tailwind CSS versions of library components.
   Each entry is keyed by component id (derived from the recipe name) and must render the same
   component as the plain HTML/CSS version using Tailwind v3.4+ utilities only (arbitrary values allowed).
   Loaded after the recipes and before core/registry.js; it only fills recipes that have no `tw` yet,
   so the Tailwind tab appears on the component page and in exports. Interactive JS (if any) is
   still exported next to the markup by CodelyConvert.toTailwind. */
(function (root) {
  'use strict';
  var TW = {
    'neon-glow-button':
'<a href="#" class="inline-block rounded-full bg-[#B9F36B] px-8 py-3.5 font-bold text-[#151719] no-underline shadow-[0_0_12px_rgba(185,243,107,.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(185,243,107,.85),0_0_60px_rgba(185,243,107,.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9F36B]">Join Now</a>',

    'lift-feature-card':
'<div class="w-[280px] rounded-[18px] border border-[#232c3d] bg-[#141b28] p-[26px] font-sans text-white transition duration-300 hover:-translate-y-2 hover:border-[#B9F36B] hover:shadow-[0_20px_40px_rgba(0,0,0,.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0">\n' +
'  <div class="grid h-11 w-11 place-items-center rounded-xl bg-[#B9F36B]/10 text-xl text-[#B9F36B]" aria-hidden="true">&#9733;</div>\n' +
'  <h3 class="mb-1.5 mt-4 text-lg font-bold">Done-for-you templates</h3>\n' +
'  <p class="m-0 text-slate-400">Launch in hours, not weeks.</p>\n' +
'</div>',

    'testimonial-card':
'<figure class="m-0 w-80 max-w-full rounded-[18px] border border-[#232c3d] bg-[#141b28] p-6 font-sans text-white">\n' +
'  <div class="tracking-[2px] text-yellow-400" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>\n' +
'  <blockquote class="mb-[18px] mt-3 leading-relaxed text-slate-300">"Your customer\'s words go here. Keep it short and specific about the result."</blockquote>\n' +
'  <figcaption class="flex items-center gap-3">\n' +
'    <span class="grid h-[42px] w-[42px] place-items-center rounded-full bg-[#B9F36B] font-extrabold text-[#151719]" aria-hidden="true">AB</span>\n' +
'    <div><b>Customer Name</b><small class="block text-slate-400">Role, Company</small></div>\n' +
'  </figcaption>\n' +
'</figure>',

    'glassmorphism-card':
'<div class="rounded-[20px] bg-[#151719] bg-[radial-gradient(circle_at_20%_30%,#B9F36B,transparent_40%),radial-gradient(circle_at_80%_70%,#22d3ee,transparent_40%)] p-10">\n' +
'  <div class="w-[260px] rounded-[18px] border border-white/20 bg-white/[.08] p-[26px] font-sans text-white backdrop-blur-[14px]">\n' +
'    <h3 class="mb-1.5 mt-0 text-lg font-bold">Members Area</h3>\n' +
'    <p class="m-0 opacity-[.85]">Everything in one beautiful place.</p>\n' +
'  </div>\n' +
'</div>',

    'highlighted-pricing-card':
'<div class="relative w-[280px] rounded-[20px] border-2 border-[#B9F36B] bg-[#141b28] px-[26px] py-[30px] font-sans text-white shadow-[0_0_40px_rgba(185,243,107,.15)]">\n' +
'  <span class="absolute -top-[13px] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#B9F36B] px-3 py-[5px] text-xs font-extrabold text-[#151719]">Most Popular</span>\n' +
'  <h3 class="m-0 text-base text-slate-400">Pro</h3>\n' +
'  <p class="mb-4 mt-2 text-[44px] font-black">$49<small class="text-[15px] font-normal text-slate-400">/mo</small></p>\n' +
'  <ul class="mb-[22px] list-none p-0">\n' +
'    <li class="border-b border-[#232c3d] py-[7px] before:text-[#B9F36B] before:content-[\'\\2713\\00a0\\00a0\']">Unlimited funnels</li>\n' +
'    <li class="border-b border-[#232c3d] py-[7px] before:text-[#B9F36B] before:content-[\'\\2713\\00a0\\00a0\']">All templates</li>\n' +
'    <li class="border-b border-[#232c3d] py-[7px] before:text-[#B9F36B] before:content-[\'\\2713\\00a0\\00a0\']">Priority support</li>\n' +
'  </ul>\n' +
'  <a href="#" class="block rounded-[10px] bg-[#B9F36B] p-[13px] text-center font-extrabold text-[#151719] no-underline">Start Pro</a>\n' +
'</div>',

    'status-badge-set':
'<div class="flex flex-wrap gap-2">\n' +
'  <span class="inline-flex items-center gap-1.5 rounded-full border border-[#B9F36B]/35 bg-[#B9F36B]/15 px-3 py-[5px] text-[13px] font-semibold text-[#B9F36B]"><span class="h-[7px] w-[7px] rounded-full bg-[#B9F36B]" aria-hidden="true"></span>Active</span>\n' +
'  <span class="inline-flex items-center gap-1.5 rounded-full border border-[#F5C76B]/35 bg-[#F5C76B]/15 px-3 py-[5px] text-[13px] font-semibold text-[#F5C76B]"><span class="h-[7px] w-[7px] rounded-full bg-[#F5C76B]" aria-hidden="true"></span>Pending</span>\n' +
'  <span class="inline-flex items-center gap-1.5 rounded-full border border-[#FF7777]/35 bg-[#FF7777]/15 px-3 py-[5px] text-[13px] font-semibold text-[#FF7777]"><span class="h-[7px] w-[7px] rounded-full bg-[#FF7777]" aria-hidden="true"></span>Failed</span>\n' +
'  <span class="inline-flex items-center gap-1.5 rounded-full border border-[#92999F]/35 bg-[#92999F]/15 px-3 py-[5px] text-[13px] font-semibold text-[#92999F]"><span class="h-[7px] w-[7px] rounded-full bg-[#92999F]" aria-hidden="true"></span>Draft</span>\n' +
'</div>',

    'inline-callout-set':
'<div class="grid w-full max-w-[560px] gap-2.5 font-sans text-sm leading-normal text-[#C9CDD1]">\n' +
'  <aside role="note" class="rounded-[10px] border-l-4 border-[#5EE7F5] bg-[#5EE7F5]/10 px-4 py-3"><b class="mb-0.5 block text-[13.5px] text-[#5EE7F5]">&#8505; Note</b><p class="m-0">Paste CSS into the page head for the fastest load.</p></aside>\n' +
'  <aside role="note" class="rounded-[10px] border-l-4 border-[#B9F36B] bg-[#B9F36B]/10 px-4 py-3"><b class="mb-0.5 block text-[13.5px] text-[#B9F36B]">&#10003; Tip</b><p class="m-0">Use your Brand Kit to change the accent colour everywhere at once.</p></aside>\n' +
'  <aside role="note" class="rounded-[10px] border-l-4 border-[#F5C76B] bg-[#F5C76B]/10 px-4 py-3"><b class="mb-0.5 block text-[13.5px] text-[#F5C76B]">&#9888; Warning</b><p class="m-0">Some builders strip &lt;script&gt; tags from text blocks. Use a code element.</p></aside>\n' +
'  <aside role="note" class="rounded-[10px] border-l-4 border-[#FF7777] bg-[#FF7777]/10 px-4 py-3"><b class="mb-0.5 block text-[13.5px] text-[#FF7777]">&#10005; Danger</b><p class="m-0">Never paste API keys into client-side code.</p></aside>\n' +
'</div>',

    'glow-focus-input':
'<label class="sr-only" for="tw-first-name">First name</label>\n' +
'<input id="tw-first-name" type="text" placeholder="Your first name" class="w-[300px] max-w-full rounded-xl border border-[#2a3446] bg-[#0f1622] px-4 py-3.5 text-base text-white outline-none transition duration-200 placeholder:text-slate-500 focus:border-[#B9F36B] focus:shadow-[0_0_0_4px_rgba(185,243,107,.18),0_0_20px_rgba(185,243,107,.25)]">',

    'plus-icon-faq':
'<div class="grid w-[560px] max-w-full gap-2.5 text-[#F5F5F0]">\n' +
'  <details open class="group rounded-[14px] border border-[#343A3F] bg-[#22272B] px-5 transition-colors open:border-[#B9F36B]/50">\n' +
'    <summary class="flex cursor-pointer list-none justify-between gap-3 py-[18px] font-semibold [&::-webkit-details-marker]:hidden after:text-[22px] after:leading-none after:text-[#B9F36B] after:transition-transform after:content-[\'+\'] group-open:after:rotate-45">Does it work with my website builder?</summary>\n' +
'    <p class="mb-[18px] mt-0 leading-relaxed text-[#92999F]">Yes. Any builder that accepts custom HTML, CSS or JS works: Systeme.io, HighLevel, WordPress, Wix, Shopify and more.</p>\n' +
'  </details>\n' +
'  <details class="group rounded-[14px] border border-[#343A3F] bg-[#22272B] px-5 transition-colors open:border-[#B9F36B]/50">\n' +
'    <summary class="flex cursor-pointer list-none justify-between gap-3 py-[18px] font-semibold [&::-webkit-details-marker]:hidden after:text-[22px] after:leading-none after:text-[#B9F36B] after:transition-transform after:content-[\'+\'] group-open:after:rotate-45">Do I need to know how to code?</summary>\n' +
'    <p class="mb-[18px] mt-0 leading-relaxed text-[#92999F]">No. Copy the code, paste it into a custom-code block, and you are done.</p>\n' +
'  </details>\n' +
'  <details class="group rounded-[14px] border border-[#343A3F] bg-[#22272B] px-5 transition-colors open:border-[#B9F36B]/50">\n' +
'    <summary class="flex cursor-pointer list-none justify-between gap-3 py-[18px] font-semibold [&::-webkit-details-marker]:hidden after:text-[22px] after:leading-none after:text-[#B9F36B] after:transition-transform after:content-[\'+\'] group-open:after:rotate-45">Can I change the colours?</summary>\n' +
'    <p class="mb-[18px] mt-0 leading-relaxed text-[#92999F]">Yes. Pick your brand colour and the code updates automatically.</p>\n' +
'  </details>\n' +
'</div>',

    'centered-simple-footer':
'<footer class="border-t border-slate-800 bg-[#151719] px-5 py-10 text-center font-sans">\n' +
'  <b class="text-xl text-[#B9F36B]">YourBrand</b>\n' +
'  <nav class="my-3.5" aria-label="Footer">\n' +
'    <a href="#" class="mx-3 text-sm text-slate-400 no-underline hover:text-white">Privacy</a>\n' +
'    <a href="#" class="mx-3 text-sm text-slate-400 no-underline hover:text-white">Terms</a>\n' +
'    <a href="#" class="mx-3 text-sm text-slate-400 no-underline hover:text-white">Contact</a>\n' +
'  </nav>\n' +
'  <small class="text-slate-500">&copy; 2026 YourBrand. All rights reserved.</small>\n' +
'</footer>',

    'breadcrumb-trail':
'<nav aria-label="Breadcrumb" class="font-sans text-sm text-slate-400">\n' +
'  <ol class="m-0 flex list-none flex-wrap items-center p-0">\n' +
'    <li class="flex items-center"><a href="#" class="text-slate-300 no-underline hover:text-[#B9F36B]">Home</a><span class="mx-2.5 text-slate-600" aria-hidden="true">&#8250;</span></li>\n' +
'    <li class="flex items-center"><a href="#" class="text-slate-300 no-underline hover:text-[#B9F36B]">Courses</a><span class="mx-2.5 text-slate-600" aria-hidden="true">&#8250;</span></li>\n' +
'    <li><span aria-current="page" class="font-semibold text-[#B9F36B]">Funnel Mastery</span></li>\n' +
'  </ol>\n' +
'</nav>',

    'centered-badge-hero':
'<section class="bg-[#151719] px-5 py-[70px] text-center text-[#F5F5F0]">\n' +
'  <a href="#" class="mb-[22px] inline-flex items-center gap-2 rounded-full border border-[#343A3F] py-[5px] pl-[5px] pr-3.5 text-sm text-[#F5F5F0] no-underline"><b class="rounded-full bg-[#B9F36B] px-2.5 py-[3px] text-xs text-[#151719]">New</b> AI page builder is live &rarr;</a>\n' +
'  <h1 class="mx-auto mb-4 mt-0 max-w-[760px] text-[clamp(30px,5vw,56px)] font-bold leading-[1.08]">The fastest way to a page that converts</h1>\n' +
'  <p class="mb-7 mt-0 text-lg text-[#92999F]">Join 12,000+ creators building with ready-made sections.</p>\n' +
'  <div class="mb-4 flex flex-wrap justify-center gap-3">\n' +
'    <a href="#" class="rounded-[10px] bg-[#B9F36B] px-[26px] py-3.5 font-bold text-[#151719] no-underline">Start for free</a>\n' +
'    <a href="#" class="rounded-[10px] border border-[#343A3F] bg-[#22272B] px-[26px] py-3.5 font-bold text-[#F5F5F0] no-underline">Book a demo</a>\n' +
'  </div>\n' +
'  <small class="text-[#92999F]">No credit card required &middot; Cancel anytime</small>\n' +
'</section>',

    'icon-feature-grid':
'<section class="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 bg-[#151719] px-[5%] py-10 text-[#F5F5F0]">\n' +
[['⚡', 'Lightning fast', 'Pure CSS, no heavy libraries.'], ['🎨', 'On brand', 'Swap one colour, everything updates.'], ['📱', 'Mobile ready', 'Looks great on every screen.'], ['🔌', 'Any builder', 'Systeme, GHL, WordPress and more.'], ['♿', 'Accessible', 'Keyboard and screen-reader friendly.'], ['🤖', 'AI help', 'Ask Codely when you get stuck.']].map(function (f) {
  return '  <div class="rounded-2xl border border-[#343A3F] bg-[#22272B] p-6 transition duration-200 hover:-translate-y-[3px] hover:border-[#B9F36B] motion-reduce:hover:translate-y-0"><i aria-hidden="true" class="mb-3.5 grid h-11 w-11 place-items-center rounded-xl bg-[#B9F36B]/10 text-xl not-italic">' + f[0] + '</i><h4 class="mb-1.5 mt-0 text-[17px] font-bold">' + f[1] + '</h4><p class="m-0 text-sm text-[#92999F]">' + f[2] + '</p></div>\n';
}).join('') +
'</section>',

    'avatar-with-status-dot':
'<div class="flex gap-4">\n' +
'  <span class="relative inline-block"><img src="{{IMG}}" alt="Online user" class="block h-14 w-14 rounded-full object-cover"><span class="absolute bottom-px right-px h-5 w-5 rounded-full border-[3px] border-[#151719] bg-[#B9F36B]" aria-hidden="true"></span></span>\n' +
'  <span class="relative inline-block"><img src="{{IMG}}" alt="Away user" class="block h-14 w-14 rounded-full object-cover"><span class="absolute bottom-px right-px h-5 w-5 rounded-full border-[3px] border-[#151719] bg-[#F5C76B]" aria-hidden="true"></span></span>\n' +
'  <span class="relative inline-block"><img src="{{IMG}}" alt="Offline user" class="block h-14 w-14 rounded-full object-cover"><span class="absolute bottom-px right-px h-5 w-5 rounded-full border-[3px] border-[#151719] bg-[#92999F]" aria-hidden="true"></span></span>\n' +
'</div>',

    'big-number-stat-strip':
'<section class="flex flex-wrap bg-[#B9F36B] text-[#151719]">\n' +
'  <div class="flex-[1_1_180px] px-5 py-[34px] text-center"><b class="block text-[46px] font-extrabold leading-none">$2.4M</b><span class="font-semibold opacity-75">Revenue generated</span></div>\n' +
'  <div class="flex-[1_1_180px] border-l border-[#151719]/20 px-5 py-[34px] text-center"><b class="block text-[46px] font-extrabold leading-none">36k</b><span class="font-semibold opacity-75">Pages built</span></div>\n' +
'  <div class="flex-[1_1_180px] border-l border-[#151719]/20 px-5 py-[34px] text-center"><b class="block text-[46px] font-extrabold leading-none">150+</b><span class="font-semibold opacity-75">Countries</span></div>\n' +
'</section>',

    'ring-spinner':
'<div role="status" aria-label="Loading" class="h-12 w-12 animate-spin rounded-full border-4 border-[#232c3d] border-t-[#B9F36B] motion-reduce:animate-[spin_2.4s_linear_infinite]"></div>',

    'bouncing-dots':
'<div role="status" aria-label="Loading" class="flex gap-2">\n' +
'  <span class="h-3 w-3 rounded-full bg-[#B9F36B] motion-safe:animate-bounce"></span>\n' +
'  <span class="h-3 w-3 rounded-full bg-[#B9F36B] motion-safe:animate-bounce [animation-delay:.15s]"></span>\n' +
'  <span class="h-3 w-3 rounded-full bg-[#B9F36B] motion-safe:animate-bounce [animation-delay:.3s]"></span>\n' +
'</div>',

    'skeleton-shimmer':
'<div class="w-[280px] rounded-2xl bg-[#141b28] p-4" aria-busy="true" aria-label="Loading content">\n' +
'  <i class="block h-[140px] rounded-md bg-slate-800 motion-safe:animate-pulse"></i>\n' +
'  <i class="mt-3 block h-3.5 rounded-md bg-slate-800 motion-safe:animate-pulse"></i>\n' +
'  <i class="mt-3 block h-3.5 w-3/5 rounded-md bg-slate-800 motion-safe:animate-pulse"></i>\n' +
'</div>',

    'css-tooltip':
'<button type="button" aria-describedby="tw-tip" class="group relative cursor-pointer rounded-[10px] border border-[#343A3F] bg-[#22272B] px-5 py-3 text-[#F5F5F0]">Copy code\n' +
'  <span id="tw-tip" role="tooltip" class="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-lg bg-[#B9F36B] px-3 py-2 text-[13px] font-semibold text-[#151719] opacity-0 transition duration-200 after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-[6px] after:border-b-0 after:border-transparent after:border-t-[#B9F36B] after:content-[\'\'] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">Copies the code to your clipboard</span>\n' +
'</button>'
  };

  function rid(r) { return String(r.n || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''); }
  function attach(list) {
    var n = 0;
    (list || []).forEach(function (r) { var t = TW[rid(r)]; if (t && !r.tw) { r.tw = t; n++; } });
    return n;
  }
  root.CODELY_TW = TW;
  if (root.CL_R) attach(root.CL_R);
  if (typeof module === 'object' && module.exports) module.exports = { TW: TW, attach: attach };
})(typeof self !== 'undefined' ? self : this);
