/* recipes-4.js — additional effects from reference analysis */

/* ===== TEXT ===== */

R({c:'text',n:'Cursor Highlight Animation',d:'Text highlights with a moving cursor-like effect',l:'Medium',s:'.cl-cursor-hl',
h:'<p class="cl-cursor-hl">Highlight text with a <span class="cl-cursor-word">cursor animation</span> that draws attention.</p>',
css:'.cl-cursor-hl{font-size:1.4rem;line-height:1.6;color:#F5F5F0}.cl-cursor-word{position:relative;display:inline-block}.cl-cursor-word::after{content:"";position:absolute;right:-2px;top:0;width:2px;height:100%;background:#B9F36B;animation:cl-cur-blink .8s step-end infinite}.cl-cursor-word::before{content:"";position:absolute;left:0;bottom:2px;width:0;height:3px;background:rgba(185,243,107,.35);animation:cl-cur-draw 1.5s ease forwards}@keyframes cl-cur-blink{50%{opacity:0}}@keyframes cl-cur-draw{to{width:100%}}',
js:''});

R({c:'text',n:'Blur Reveal Text',d:'Text starts blurred and reveals on scroll or load',l:'Medium',s:'.cl-blur-reveal',
h:'<h2 class="cl-blur-reveal">This text reveals from blur</h2>',
css:'.cl-blur-reveal{font-size:2rem;font-weight:700;color:#F5F5F0;filter:blur(12px);opacity:0;transition:filter .8s ease,opacity .8s ease}.cl-blur-reveal.cl-visible{filter:blur(0);opacity:1}\n@media (prefers-reduced-motion:reduce){.cl-blur-reveal,.cl-blur-reveal *,.cl-blur-reveal::before,.cl-blur-reveal::after,.cl-blur-reveal *::before,.cl-blur-reveal *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}',
js:'document.querySelectorAll(".cl-blur-reveal").forEach(function(el){var o=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){el.classList.add("cl-visible");o.unobserve(el)}})},{threshold:0.3});o.observe(el)});'});

R({c:'text',n:'Fade-Up Headline',d:'Headline fades up into view with a smooth slide',l:'Easy',s:'.cl-fadeup-head',
h:'<h1 class="cl-fadeup-head">Your Big Bold Headline</h1>',
css:'.cl-fadeup-head{font-size:2.4rem;font-weight:700;color:#F5F5F0;opacity:0;transform:translateY(30px);transition:opacity .7s ease,transform .7s ease}.cl-fadeup-head.cl-visible{opacity:1;transform:translateY(0)}\n@media (prefers-reduced-motion:reduce){.cl-fadeup-head,.cl-fadeup-head *,.cl-fadeup-head::before,.cl-fadeup-head::after,.cl-fadeup-head *::before,.cl-fadeup-head *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}',
js:'document.querySelectorAll(".cl-fadeup-head").forEach(function(el){var o=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){el.classList.add("cl-visible");o.unobserve(el)}})},{threshold:0.2});o.observe(el)});'});

R({c:'text',n:'Word Accent Pill',d:'A keyword wrapped in a coloured pill for emphasis',l:'Easy',s:'.cl-accent-pill',
h:'<p class="cl-accent-pill-wrap">Get your <span class="cl-accent-pill">FREE</span> copy today</p>',
css:'.cl-accent-pill-wrap{font-size:1.3rem;color:#F5F5F0}.cl-accent-pill{display:inline-block;background:#B9F36B;color:#151719;font-weight:700;padding:2px 12px;border-radius:999px;font-size:.85em;vertical-align:baseline;animation:cl-pill-pop .4s ease}@keyframes cl-pill-pop{0%{transform:scale(0)}60%{transform:scale(1.15)}100%{transform:scale(1)}}',
js:''});

/* ===== IMAGES ===== */

R({c:'images',n:'Diagonal Image Reveal',d:'Image reveals with a diagonal wipe animation on scroll',l:'Advanced',s:'.cl-diag-reveal',
h:'<div class="cl-diag-reveal"><img src="{{IMG}}" alt="Reveal"></div>',
css:'.cl-diag-reveal{position:relative;overflow:hidden;display:inline-block}.cl-diag-reveal::after{content:"";position:absolute;inset:0;background:#22272B;transform-origin:top right;transform:skewX(0deg);transition:transform .9s cubic-bezier(.77,0,.18,1)}.cl-diag-reveal.cl-visible::after{transform:skewX(-5deg) translateX(105%)}.cl-diag-reveal img{display:block;width:100%;max-width:500px;height:auto;opacity:0;transition:opacity .4s .3s}.cl-diag-reveal.cl-visible img{opacity:1}\n@media (prefers-reduced-motion:reduce){.cl-diag-reveal,.cl-diag-reveal *,.cl-diag-reveal::before,.cl-diag-reveal::after,.cl-diag-reveal *::before,.cl-diag-reveal *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}',
js:'document.querySelectorAll(".cl-diag-reveal").forEach(function(el){var o=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){el.classList.add("cl-visible");o.unobserve(el)}})},{threshold:0.3});o.observe(el)});'});

/* ===== SCROLL ===== */

R({c:'scroll',n:'Slide Up on Scroll',d:'Element slides up smoothly when scrolled into view',l:'Easy',s:'.cl-slide-up',
h:'<div class="cl-slide-up" style="padding:40px;background:rgba(185,243,107,.08);border-radius:12px;text-align:center"><h3>I slide up on scroll</h3><p style="color:#8d9ab0">Smooth entrance animation</p></div>',
css:'.cl-slide-up{opacity:0;transform:translateY(60px);transition:opacity .7s ease,transform .7s ease}.cl-slide-up.cl-visible{opacity:1;transform:translateY(0)}\n@media (prefers-reduced-motion:reduce){.cl-slide-up,.cl-slide-up *,.cl-slide-up::before,.cl-slide-up::after,.cl-slide-up *::before,.cl-slide-up *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}',
js:'document.querySelectorAll(".cl-slide-up").forEach(function(el){var o=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){el.classList.add("cl-visible");o.unobserve(el)}})},{threshold:0.15});o.observe(el)});'});

R({c:'scroll',n:'Slide Right on Scroll',d:'Element slides in from the left when scrolled into view',l:'Easy',s:'.cl-slide-right',
h:'<div class="cl-slide-right" style="padding:40px;background:rgba(185,243,107,.08);border-radius:12px;text-align:center"><h3>I slide in from the left</h3><p style="color:#8d9ab0">Great for feature sections</p></div>',
css:'.cl-slide-right{opacity:0;transform:translateX(-60px);transition:opacity .7s ease,transform .7s ease}.cl-slide-right.cl-visible{opacity:1;transform:translateX(0)}\n@media (prefers-reduced-motion:reduce){.cl-slide-right,.cl-slide-right *,.cl-slide-right::before,.cl-slide-right::after,.cl-slide-right *::before,.cl-slide-right *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}',
js:'document.querySelectorAll(".cl-slide-right").forEach(function(el){var o=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){el.classList.add("cl-visible");o.unobserve(el)}})},{threshold:0.15});o.observe(el)});'});

R({c:'scroll',n:'Multi-Direction Scroll Reveal',d:'Different elements slide in from different directions on scroll',l:'Medium',s:'.cl-multi-dir',p:'full',
h:'<div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;padding:40px;max-width:800px;margin:0 auto"><div class="cl-multi-dir" data-dir="left" style="padding:30px;background:rgba(185,243,107,.08);border-radius:12px;text-align:center">From Left</div><div class="cl-multi-dir" data-dir="right" style="padding:30px;background:rgba(56,189,248,.08);border-radius:12px;text-align:center">From Right</div><div class="cl-multi-dir" data-dir="up" style="padding:30px;background:rgba(251,191,36,.08);border-radius:12px;text-align:center">From Bottom</div><div class="cl-multi-dir" data-dir="down" style="padding:30px;background:rgba(236,72,153,.08);border-radius:12px;text-align:center">From Top</div></div>',
css:'.cl-multi-dir{opacity:0;transition:opacity .7s ease,transform .7s ease}.cl-multi-dir[data-dir="left"]{transform:translateX(-50px)}.cl-multi-dir[data-dir="right"]{transform:translateX(50px)}.cl-multi-dir[data-dir="up"]{transform:translateY(50px)}.cl-multi-dir[data-dir="down"]{transform:translateY(-50px)}.cl-multi-dir.cl-visible{opacity:1;transform:translate(0)}\n@media (prefers-reduced-motion:reduce){.cl-multi-dir,.cl-multi-dir *,.cl-multi-dir::before,.cl-multi-dir::after,.cl-multi-dir *::before,.cl-multi-dir *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}',
js:'document.querySelectorAll(".cl-multi-dir").forEach(function(el){var o=new IntersectionObserver(function(e){e.forEach(function(en){if(en.isIntersecting){el.classList.add("cl-visible");o.unobserve(el)}})},{threshold:0.15});o.observe(el)});'});

