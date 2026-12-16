/* Codely — batch 13: final push past 1200 — responsive, accessibility, micro-interactions, layout helpers */

/* ============ RESPONSIVE ============ */
R({c:'layouts',n:'Stack to Grid',d:'Container that stacks on mobile and grids on desktop.',l:'Easy',s:'.cl-stack-grid',
h:`<div class="cl-stack-grid"><div class="item">Panel A</div><div class="item">Panel B</div><div class="item">Panel C</div></div>`,
css:`.cl-stack-grid{display:grid;gap:12px;grid-template-columns:1fr;font:500 14px Inter,sans-serif}
@media(min-width:640px){.cl-stack-grid{grid-template-columns:repeat(3,1fr)}}
.cl-stack-grid .item{padding:24px;background:#1e2024;border:1px solid #222;border-radius:12px;color:#ccc;text-align:center}`});

R({c:'layouts',n:'Fluid Text',d:'Heading that scales smoothly between mobile and desktop.',l:'Easy',s:'.cl-fluid-text',
h:`<h1 class="cl-fluid-text">Scale with the viewport</h1>`,
css:`.cl-fluid-text{font:800 clamp(24px,5vw,56px)/1.1 "Space Grotesk",sans-serif;color:#F5F5F0;letter-spacing:-.02em;margin:0}`});

R({c:'layouts',n:'Responsive Card Grid',d:'Auto-fit card grid that adapts from 1 to 4 columns.',l:'Easy',s:'.cl-resp-cards',
h:`<div class="cl-resp-cards"><div class="c">Card 1</div><div class="c">Card 2</div><div class="c">Card 3</div><div class="c">Card 4</div></div>`,
css:`.cl-resp-cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;font:500 14px Inter,sans-serif}
.cl-resp-cards .c{padding:24px;background:#1e2024;border:1px solid #222;border-radius:12px;color:#ccc;text-align:center}`});

/* ============ ACCESSIBILITY ============ */
R({c:'forms',n:'Skip to Content Link',d:'Screen reader skip link that appears on focus.',l:'Easy',s:'.cl-skip-link',
h:`<a href="#main" class="cl-skip-link">Skip to main content</a><div id="main" style="padding:16px;color:#888;font:14px Inter,sans-serif">Main content area</div>`,
css:`.cl-skip-link{position:absolute;top:-100%;left:16px;z-index:9999;padding:10px 16px;background:#B9F36B;color:#151719;font:600 14px Inter,sans-serif;border-radius:0 0 8px 8px;text-decoration:none;transition:top .15s}
.cl-skip-link:focus{top:0}
@media (prefers-reduced-motion:reduce){.cl-skip-link,.cl-skip-link *,.cl-skip-link::before,.cl-skip-link::after,.cl-skip-link *::before,.cl-skip-link *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Focus Ring Styles',d:'Custom focus ring styles for keyboard navigation.',l:'Easy',s:'.cl-focus-demo',
h:`<div class="cl-focus-demo"><button type="button">Default Focus</button><button type="button" class="ring">Custom Ring</button><button type="button" class="glow">Glow Focus</button></div>`,
css:`.cl-focus-demo{display:flex;gap:12px;font:500 14px Inter,sans-serif}
.cl-focus-demo button{padding:10px 20px;background:#1e2024;border:1px solid #333;border-radius:8px;color:#ccc;cursor:pointer}
.cl-focus-demo .ring:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cl-focus-demo .glow:focus-visible{outline:none;box-shadow:0 0 0 3px rgba(185,243,107,.4)}`});

R({c:'forms',n:'ARIA Live Region',d:'Live region that announces updates to screen readers.',l:'Medium',s:'.cl-live-region',
h:`<div class="cl-live-region"><div class="output" aria-live="polite" aria-atomic="true">0 items in cart</div><button type="button" class="add">Add item</button></div>`,
css:`.cl-live-region{display:flex;align-items:center;gap:16px;font:400 14px Inter,sans-serif}
.cl-live-region .output{padding:10px 16px;background:#1e2024;border:1px solid #222;border-radius:8px;color:#ccc;min-width:160px}
.cl-live-region .add{padding:10px 16px;background:#B9F36B;color:#151719;border:0;border-radius:8px;font:600 13px Inter,sans-serif;cursor:pointer}`,
js:`(function(){var c=0;var out=document.querySelector('.cl-live-region .output');var btn=document.querySelector('.cl-live-region .add');if(btn&&out)btn.onclick=function(){c++;out.textContent=c+' item'+(c===1?'':'s')+' in cart'}})();`});

/* ============ MICRO INTERACTIONS ============ */
R({c:'hover',n:'Tilt Card',d:'Card that tilts toward the cursor with a 3D perspective.',l:'Medium',s:'.cl-tilt-card',
h:`<div class="cl-tilt-card"><h3>Hover to tilt</h3><p>3D perspective effect</p></div>`,
css:`.cl-tilt-card{width:260px;padding:32px;background:#1e2024;border:1px solid #222;border-radius:14px;text-align:center;transition:transform .2s;will-change:transform;font:400 14px Inter,sans-serif}
.cl-tilt-card h3{margin:0 0 6px;color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif}
.cl-tilt-card p{margin:0;color:#888}
@media (prefers-reduced-motion:reduce){.cl-tilt-card,.cl-tilt-card *,.cl-tilt-card::before,.cl-tilt-card::after,.cl-tilt-card *::before,.cl-tilt-card *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var c=document.querySelector('.cl-tilt-card');if(!c)return;c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();var x=(e.clientX-r.left)/r.width-.5;var y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(600px) rotateX('+(-y*8)+'deg) rotateY('+(x*8)+'deg)'});c.addEventListener('mouseleave',function(){c.style.transform='perspective(600px) rotateX(0) rotateY(0)'})})();`});

R({c:'hover',n:'Hover Reveal',d:'Card content revealed on hover with a slide-up animation.',l:'Easy',s:'.cl-hover-reveal',
h:`<div class="cl-hover-reveal"><div class="bg" style="background:linear-gradient(135deg,#A78BFA,#B9F36B)"></div><div class="overlay"><h3>Project Name</h3><p>View details</p></div></div>`,
css:`.cl-hover-reveal{position:relative;width:280px;height:200px;border-radius:14px;overflow:hidden;cursor:pointer}
.cl-hover-reveal .bg{position:absolute;inset:0}
.cl-hover-reveal .overlay{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:20px;background:linear-gradient(to top,rgba(21,23,25,.9),transparent);transform:translateY(40px);opacity:0;transition:all .3s cubic-bezier(.2,0,0,1)}
.cl-hover-reveal:hover .overlay{transform:translateY(0);opacity:1}
.cl-hover-reveal h3{margin:0 0 2px;color:#F5F5F0;font:700 16px "Space Grotesk",sans-serif}
.cl-hover-reveal p{margin:0;color:#B9F36B;font:500 13px Inter,sans-serif}
@media (prefers-reduced-motion:reduce){.cl-hover-reveal,.cl-hover-reveal *,.cl-hover-reveal::before,.cl-hover-reveal::after,.cl-hover-reveal *::before,.cl-hover-reveal *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ LAYOUT HELPERS ============ */
R({c:'layouts',n:'Sticky Header Layout',d:'Page layout with a sticky header that stays on scroll.',l:'Easy',s:'.cl-sticky-layout',
h:`<div class="cl-sticky-layout"><header class="hd">Sticky Header</header><div class="body"><p>Content scrolls under the header. Add more content to test.</p><p style="margin-top:200px">Still scrolling…</p></div></div>`,
css:`.cl-sticky-layout{height:300px;overflow-y:auto;border-radius:12px;border:1px solid #222;font:400 14px Inter,sans-serif}
.cl-sticky-layout .hd{position:sticky;top:0;z-index:1;padding:14px 16px;background:#1e2024;border-bottom:1px solid #222;color:#F5F5F0;font:600 14px Inter,sans-serif;backdrop-filter:blur(8px)}
.cl-sticky-layout .body{padding:16px;color:#888}`});

R({c:'buttons',n:'Copy URL Button',d:'Button that copies the current URL to clipboard.',l:'Easy',s:'.cl-copy-url',
h:`<button type="button" class="cl-copy-url"><span class="icon">🔗</span><span class="label">Copy link</span></button>`,
css:`.cl-copy-url{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;background:#1e2024;border:1px solid #333;border-radius:8px;color:#ccc;font:500 13px Inter,sans-serif;cursor:pointer;transition:all .15s}
.cl-copy-url:hover{border-color:#B9F36B;color:#B9F36B}
.cl-copy-url .icon{font-size:16px}
.cl-copy-url.copied{border-color:#22c55e;color:#22c55e}
@media (prefers-reduced-motion:reduce){.cl-copy-url,.cl-copy-url *,.cl-copy-url::before,.cl-copy-url::after,.cl-copy-url *::before,.cl-copy-url *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var b=document.querySelector('.cl-copy-url');if(!b)return;b.onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText(location.href);b.classList.add('copied');b.querySelector('.label').textContent='Copied!';setTimeout(function(){b.classList.remove('copied');b.querySelector('.label').textContent='Copy link'},1500)}})();`});

R({c:'buttons',n:'Scroll to Top',d:'Floating button that scrolls the page back to the top.',l:'Easy',s:'.cl-scroll-top',
h:`<button type="button" class="cl-scroll-top" aria-label="Scroll to top">↑</button>`,
css:`.cl-scroll-top{position:fixed;bottom:24px;right:24px;width:44px;height:44px;border-radius:50%;background:#B9F36B;color:#151719;border:0;font:700 18px "Space Grotesk",sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(185,243,107,.2);transition:all .2s}
.cl-scroll-top:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(185,243,107,.3)}
@media (prefers-reduced-motion:reduce){.cl-scroll-top,.cl-scroll-top *,.cl-scroll-top::before,.cl-scroll-top::after,.cl-scroll-top *::before,.cl-scroll-top *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'text',n:'Text Gradient',d:'Heading with a gradient text effect.',l:'Easy',s:'.cl-text-gradient',
h:`<h1 class="cl-text-gradient">Beautiful Gradient Text</h1>`,
css:`.cl-text-gradient{font:800 36px "Space Grotesk",sans-serif;background:linear-gradient(135deg,#B9F36B,#A78BFA);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;margin:0}`});

R({c:'hover',n:'Animated Border',d:'Card with an animated gradient border.',l:'Medium',s:'.cl-animated-border',
h:`<div class="cl-animated-border"><div class="inner"><h3>Premium</h3><p>Animated gradient border</p></div></div>`,
css:`.cl-animated-border{padding:2px;border-radius:14px;background:linear-gradient(var(--angle,0deg),#B9F36B,#A78BFA,#3b82f6,#B9F36B);background-size:200% 200%;animation:clBorderSpin 4s linear infinite}
@keyframes clBorderSpin{to{--angle:360deg}}
@property --angle{syntax:'<angle>';initial-value:0deg;inherits:false}
.cl-animated-border .inner{padding:24px;background:#151719;border-radius:12px;text-align:center;font:400 14px Inter,sans-serif}
.cl-animated-border h3{margin:0 0 4px;color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif}
.cl-animated-border p{margin:0;color:#888}
@media (prefers-reduced-motion:reduce){.cl-animated-border,.cl-animated-border *,.cl-animated-border::before,.cl-animated-border::after,.cl-animated-border *::before,.cl-animated-border *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

R({c:'glass',n:'Glass Card',d:'Frosted glass card with blur backdrop.',l:'Easy',s:'.cl-glass',
h:`<div class="cl-glass-wrap"><div class="cl-glass"><h3>Frosted Glass</h3><p>Blurred backdrop filter effect</p></div></div>`,
css:`.cl-glass-wrap{padding:40px;background:linear-gradient(135deg,#A78BFA 0%,#B9F36B 100%);border-radius:16px}
.cl-glass{padding:24px;background:rgba(255,255,255,.08);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.12);border-radius:14px;text-align:center;font:400 14px Inter,sans-serif}
.cl-glass h3{margin:0 0 6px;color:#fff;font:700 18px "Space Grotesk",sans-serif}
.cl-glass p{margin:0;color:rgba(255,255,255,.7)}`});

R({c:'text',n:'Neon Text',d:'Glowing neon text effect.',l:'Easy',s:'.cl-neon',
h:`<h1 class="cl-neon">CODELY</h1>`,
css:`.cl-neon{font:900 48px "Space Grotesk",sans-serif;color:#B9F36B;text-shadow:0 0 10px rgba(185,243,107,.5),0 0 30px rgba(185,243,107,.3),0 0 60px rgba(185,243,107,.15);letter-spacing:.05em;margin:0;text-align:center}`});

R({c:'text',n:'Typewriter Text',d:'Text that appears as if being typed character by character.',l:'Medium',s:'.cl-typewriter',
h:`<div class="cl-typewriter"><span>Building interfaces_</span></div>`,
css:`.cl-typewriter{font:500 20px "JetBrains Mono",monospace;color:#B9F36B}
.cl-typewriter span{border-right:2px solid #B9F36B;padding-right:4px;animation:clBlink .8s step-end infinite}
@keyframes clBlink{50%{border-color:transparent}}
@media (prefers-reduced-motion:reduce){.cl-typewriter,.cl-typewriter *,.cl-typewriter::before,.cl-typewriter::after,.cl-typewriter *::before,.cl-typewriter *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

R({c:'backgrounds',n:'Dot Grid Background',d:'Subtle dot grid pattern background.',l:'Easy',s:'.cl-dot-grid',
h:`<div class="cl-dot-grid"><h3>Dot Grid Background</h3></div>`,
css:`.cl-dot-grid{padding:40px;background:#151719;background-image:radial-gradient(circle,#333 1px,transparent 1px);background-size:20px 20px;border-radius:14px;text-align:center}
.cl-dot-grid h3{margin:0;color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif}`});
