/* Codely — batch 3 (Dec 9 2026), file 1 of 4: new categories + Entrance Animations, Scroll, Layout Patterns, Bento.
   Conventions: class prefix cla-*, accent #B9F36B, violet #A78BFA, ink #151719, JS hooks use data-* attributes,
   JS wrapped in an IIFE, every animation has a prefers-reduced-motion fallback. */
(window.CL_CATS = window.CL_CATS || []).push(
  { k: 'entrance', n: 'Entrance Animations', lbl: 'ENTRANCE FX', kind: 'motion', a11y: 'Content must be visible without JS and without motion: start hidden only after JS adds a class, and skip the animation for prefers-reduced-motion.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 15h14"/><path d="M6 11l4-6 4 6"/><path d="M10 5v10"/></svg>' },
  { k: 'layouts', n: 'Layout Patterns', lbl: 'LAYOUT', kind: 'layout', a11y: 'Keep the HTML source order the same as the reading order; CSS grid placement must not reorder meaning.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="16" height="16" rx="2"/><path d="M2 7h16M8 7v11"/></svg>' },
  { k: 'tables', n: 'Data Tables', lbl: 'TABLE', kind: 'content', a11y: 'Use real <table>, <caption>, <th scope>. Sortable headers are buttons inside <th> with aria-sort on the th.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="16" height="14" rx="2"/><path d="M2 8h16M2 12.5h16M8 3v14"/></svg>' },
  { k: 'charts', n: 'Charts & Graphs', lbl: 'CHART', kind: 'content', a11y: 'Every chart needs a text alternative: an SVG <title>/<desc>, a visible summary, or a hidden data table.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 17V3M3 17h14"/><rect x="6" y="10" width="2.5" height="7"/><rect x="10.5" y="6" width="2.5" height="11"/><rect x="15" y="12" width="2" height="5"/></svg>' },
  { k: 'ecommerce', n: 'E-commerce', lbl: 'SHOP', kind: 'cta', a11y: 'Prices must be text. Quantity steppers need labelled buttons and a real input. Announce cart changes with role="status".', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 3h2.5l2 10h9l2-7H5.5"/><circle cx="8" cy="16.5" r="1.3"/><circle cx="14.5" cy="16.5" r="1.3"/></svg>' },
  { k: 'community', n: 'Social & Community', lbl: 'COMMUNITY', kind: 'trust', a11y: 'Give icon-only actions (like, reply, share) an aria-label and aria-pressed for toggles. Use <article> for each post or comment.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4h10v7H7l-3 3v-3H3z"/><path d="M13 7h4v7h-1v3l-3-3H9v-2"/></svg>' }
);

/* ================= ENTRANCE ANIMATIONS ================= */
R({c:'entrance', n:'Blur-In Entrance', d:'Elements fade in from a soft blur and slight scale as the page loads. Pure CSS with staggered delays.', l:'Easy', s:'.cla-blurin', p:'center', tags:['load','blur','stagger'],
h:`<div class="cla-blurin">
  <span class="cla-blurin-pill">New in v4</span>
  <h2>Build pages that feel alive</h2>
  <p>Each line arrives from a soft focus, one after another.</p>
  <a href="#" class="cla-blurin-btn">Get started</a>
</div>`,
css:`.cla-blurin{max-width:520px;text-align:center;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cla-blurin>*{animation:cla-blurin .9s cubic-bezier(.2,.7,.2,1) both}
.cla-blurin>*:nth-child(2){animation-delay:.12s}.cla-blurin>*:nth-child(3){animation-delay:.24s}.cla-blurin>*:nth-child(4){animation-delay:.36s}
.cla-blurin-pill{display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(185,243,107,.12);color:#B9F36B;font-size:12px;font-weight:600}
.cla-blurin h2{font:700 clamp(28px,5vw,44px)/1.1 "Space Grotesk",Inter,sans-serif;margin:16px 0 10px}
.cla-blurin p{color:#92999F;margin:0 0 22px}
.cla-blurin-btn{display:inline-block;padding:12px 22px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.cla-blurin-btn:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
@keyframes cla-blurin{from{opacity:0;filter:blur(12px);transform:scale(.96)}to{opacity:1;filter:none;transform:none}}
@media (prefers-reduced-motion:reduce){.cla-blurin>*{animation:none}}`, js:''});

R({c:'entrance', n:'Staggered Card Cascade', d:'A grid of cards rises into place one by one when it scrolls into view, using IntersectionObserver and a CSS index variable.', l:'Medium', s:'.cla-cascade', p:'full', tags:['stagger','grid','scroll'],
h:`<section class="cla-cascade" data-cascade>
  <article style="--i:0"><b>01</b><h3>Plan</h3><p>Map the page before you build.</p></article>
  <article style="--i:1"><b>02</b><h3>Design</h3><p>Pick blocks from the library.</p></article>
  <article style="--i:2"><b>03</b><h3>Build</h3><p>Paste, tweak, preview.</p></article>
  <article style="--i:3"><b>04</b><h3>Launch</h3><p>Ship it to any builder.</p></article>
  <article style="--i:4"><b>05</b><h3>Measure</h3><p>Watch conversions climb.</p></article>
  <article style="--i:5"><b>06</b><h3>Repeat</h3><p>Iterate with confidence.</p></article>
</section>`,
css:`.cla-cascade{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;padding:40px 24px;background:#151719;font-family:Inter,system-ui,sans-serif}
.cla-cascade article{padding:22px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.cla-cascade b{color:#B9F36B;font:700 13px "JetBrains Mono",monospace}
.cla-cascade h3{margin:10px 0 6px;font:700 20px "Space Grotesk",Inter,sans-serif}
.cla-cascade p{margin:0;color:#92999F;font-size:14px}
.cla-cascade.js article{opacity:0;transform:translateY(28px)}
.cla-cascade.in article{opacity:1;transform:none;transition:opacity .6s ease,transform .6s cubic-bezier(.2,.7,.2,1);transition-delay:calc(var(--i)*90ms)}
@media (prefers-reduced-motion:reduce){.cla-cascade.js article{opacity:1;transform:none;transition:none}}`,
js:`(function(){
var g=document.querySelector('[data-cascade]');if(!g)return;
if(!('IntersectionObserver' in window))return;
g.classList.add('js');
new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){g.classList.add('in');o.disconnect();}})},{threshold:.2}).observe(g);
})();`});

R({c:'entrance', n:'Mask Wipe Headline', d:'Each line of a headline is revealed by a sliding mask, like a curtain lifting. CSS only, line-by-line delay.', l:'Easy', s:'.cla-wipe', p:'center', tags:['headline','mask','reveal'],
h:`<h2 class="cla-wipe"><span><span>Ship landing pages</span></span><span><span>in an <em>afternoon</em>,</span></span><span><span>not a sprint.</span></span></h2>`,
css:`.cla-wipe{margin:0;color:#F5F5F0;font:700 clamp(30px,6vw,56px)/1.08 "Space Grotesk",Inter,sans-serif;letter-spacing:-.02em}
.cla-wipe>span{display:block;overflow:hidden}
.cla-wipe>span>span{display:inline-block;animation:cla-wipe .9s cubic-bezier(.7,0,.2,1) both}
.cla-wipe>span:nth-child(2)>span{animation-delay:.12s}.cla-wipe>span:nth-child(3)>span{animation-delay:.24s}
.cla-wipe em{font-style:normal;color:#B9F36B}
@keyframes cla-wipe{from{transform:translateY(105%)}to{transform:none}}
@media (prefers-reduced-motion:reduce){.cla-wipe>span>span{animation:none}}`, js:''});

R({c:'entrance', n:'Pop-In Icon Row', d:'A row of icon tiles that pop in with a springy overshoot, one after another. Great under a hero.', l:'Easy', s:'.cla-pop', p:'center', tags:['icons','spring','stagger'],
h:`<ul class="cla-pop" aria-label="Integrations">
  <li style="--i:0">&#9889;<span>Fast</span></li>
  <li style="--i:1">&#128274;<span>Secure</span></li>
  <li style="--i:2">&#127912;<span>Themeable</span></li>
  <li style="--i:3">&#128241;<span>Responsive</span></li>
  <li style="--i:4">&#9855;<span>Accessible</span></li>
</ul>`,
css:`.cla-pop{display:flex;flex-wrap:wrap;gap:14px;justify-content:center;list-style:none;margin:0;padding:0;font-family:Inter,system-ui,sans-serif}
.cla-pop li{display:flex;flex-direction:column;align-items:center;gap:8px;width:96px;padding:18px 8px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font-size:26px;animation:cla-pop .6s cubic-bezier(.34,1.56,.64,1) both;animation-delay:calc(var(--i)*.08s + .1s)}
.cla-pop span{font-size:12.5px;color:#C9CDD1;font-weight:600}
@keyframes cla-pop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.cla-pop li{animation:none}}`, js:''});

R({c:'entrance', n:'Split Letter Drop', d:'Headline letters drop in one at a time with a small rotation. JS splits the text and keeps an accessible label.', l:'Medium', s:'.cla-drop', p:'center', tags:['letters','headline','split'],
h:`<h2 class="cla-drop" data-drop>Hello, creators</h2>`,
css:`.cla-drop{margin:0;color:#F5F5F0;font:800 clamp(34px,7vw,64px)/1.1 "Space Grotesk",Inter,sans-serif}
.cla-drop .ch{display:inline-block;animation:cla-drop .55s cubic-bezier(.3,1.4,.6,1) both;animation-delay:calc(var(--i)*40ms)}
.cla-drop .ch:nth-child(3n){color:#B9F36B}
@keyframes cla-drop{from{opacity:0;transform:translateY(-60px) rotate(-12deg)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.cla-drop .ch{animation:none}}`,
js:`(function(){
var el=document.querySelector('[data-drop]');if(!el)return;
var t=el.textContent;el.setAttribute('aria-label',t);el.textContent='';
t.split('').forEach(function(c,i){var s=document.createElement('span');s.className='ch';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',i);s.textContent=c===' '?'\\u00a0':c;el.appendChild(s);});
})();`});

R({c:'entrance', n:'Draw-On SVG Icon', d:'Line icons that draw themselves on load with stroke-dasharray. Swap the path for any outline icon.', l:'Easy', s:'.cla-draw', p:'center', tags:['svg','stroke','icon'],
h:`<div class="cla-draw">
  <svg viewBox="0 0 64 64" role="img" aria-label="Success"><circle cx="32" cy="32" r="28" pathLength="1"/><path d="M20 33l8 8 16-18" pathLength="1"/></svg>
  <p>Payment received</p>
</div>`,
css:`.cla-draw{text-align:center;color:#F5F5F0;font:600 18px Inter,system-ui,sans-serif}
.cla-draw svg{width:96px;height:96px;fill:none;stroke:#B9F36B;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.cla-draw circle,.cla-draw path{stroke-dasharray:1;stroke-dashoffset:1;animation:cla-draw 1s ease forwards}
.cla-draw path{animation-delay:.6s;animation-duration:.5s}
.cla-draw p{margin:14px 0 0;animation:cla-draw-t .5s 1s both}
@keyframes cla-draw{to{stroke-dashoffset:0}}
@keyframes cla-draw-t{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){.cla-draw circle,.cla-draw path{animation:none;stroke-dashoffset:0}.cla-draw p{animation:none}}`, js:''});

R({c:'entrance', n:'Flip-Up 3D Cards', d:'Cards rotate up from a 3D tilt into place when they enter the viewport. Uses perspective and IntersectionObserver.', l:'Medium', s:'.cla-flipup', p:'full', tags:['3d','scroll','cards'],
h:`<section class="cla-flipup" data-flipup>
  <article><h3>Templates</h3><p>40+ page starters.</p></article>
  <article><h3>Blocks</h3><p>Hundreds of sections.</p></article>
  <article><h3>Exports</h3><p>HTML, React and more.</p></article>
</section>`,
css:`.cla-flipup{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:18px;padding:48px 24px;background:#151719;perspective:900px;font-family:Inter,system-ui,sans-serif}
.cla-flipup article{padding:28px;border-radius:16px;background:linear-gradient(160deg,#2B3136,#22272B);border:1px solid #343A3F;color:#F5F5F0;transform-origin:50% 100%}
.cla-flipup h3{margin:0 0 6px;font:700 20px "Space Grotesk",Inter,sans-serif}
.cla-flipup p{margin:0;color:#92999F}
.cla-flipup.js article{opacity:0;transform:rotateX(-55deg) translateY(30px)}
.cla-flipup article.in{opacity:1;transform:none;transition:transform .8s cubic-bezier(.2,.8,.2,1),opacity .5s}
.cla-flipup article:nth-child(2).in{transition-delay:.1s}.cla-flipup article:nth-child(3).in{transition-delay:.2s}
@media (prefers-reduced-motion:reduce){.cla-flipup.js article{opacity:1;transform:none;transition:none}}`,
js:`(function(){
var s=document.querySelector('[data-flipup]');if(!s||!('IntersectionObserver' in window))return;
s.classList.add('js');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}})},{threshold:.25});
s.querySelectorAll('article').forEach(function(a){io.observe(a)});
})();`});

R({c:'entrance', n:'Counter Badge Slide-In', d:'A notification-style badge slides in from the side after a short delay, with a bounce and a dismiss button.', l:'Easy', s:'.cla-slidebadge', p:'center', tags:['badge','delay','notice'],
h:`<div class="cla-slidebadge" role="status" data-slidebadge>
  <span class="cla-slidebadge-dot" aria-hidden="true"></span>
  <p><b>127 people</b> joined this week</p>
  <button type="button" aria-label="Dismiss">&times;</button>
</div>`,
css:`.cla-slidebadge{display:flex;align-items:center;gap:12px;padding:12px 14px 12px 16px;border-radius:999px;background:#22272B;border:1px solid #343A3F;color:#C9CDD1;font:14px Inter,system-ui,sans-serif;animation:cla-sb .7s cubic-bezier(.34,1.56,.64,1) .6s both}
.cla-slidebadge p{margin:0}.cla-slidebadge b{color:#F5F5F0}
.cla-slidebadge-dot{width:10px;height:10px;border-radius:50%;background:#B9F36B;box-shadow:0 0 0 0 rgba(185,243,107,.6);animation:cla-sb-p 1.8s infinite}
.cla-slidebadge button{border:0;background:#2B3136;color:#F5F5F0;width:26px;height:26px;border-radius:50%;cursor:pointer;font-size:16px;line-height:1}
.cla-slidebadge button:focus-visible{outline:2px solid #B9F36B}
.cla-slidebadge.out{animation:cla-sb-o .3s ease forwards}
@keyframes cla-sb{from{opacity:0;transform:translateX(-80px)}to{opacity:1;transform:none}}
@keyframes cla-sb-o{to{opacity:0;transform:translateX(-40px)}}
@keyframes cla-sb-p{70%{box-shadow:0 0 0 10px rgba(185,243,107,0)}100%{box-shadow:0 0 0 0 rgba(185,243,107,0)}}
@media (prefers-reduced-motion:reduce){.cla-slidebadge,.cla-slidebadge-dot{animation:none}}`,
js:`(function(){
var b=document.querySelector('[data-slidebadge]');if(!b)return;
b.querySelector('button').addEventListener('click',function(){b.classList.add('out');setTimeout(function(){b.remove()},320);});
})();`});

R({c:'entrance', n:'Spotlight Fade Section', d:'A dark section where a radial spotlight grows open to reveal the content, like stage lights coming up.', l:'Medium', s:'.cla-spot', p:'full', tags:['spotlight','reveal','section'],
h:`<section class="cla-spot">
  <div class="cla-spot-in">
    <h2>Lights up on your launch</h2>
    <p>Draw every eye to the one thing that matters.</p>
  </div>
</section>`,
css:`.cla-spot{position:relative;display:grid;place-items:center;min-height:360px;padding:40px 24px;background:#0E1012;overflow:hidden;font-family:Inter,system-ui,sans-serif;text-align:center}
.cla-spot::before{content:"";position:absolute;inset:-20%;background:radial-gradient(circle at 50% 45%,rgba(185,243,107,.22),rgba(167,139,250,.08) 30%,transparent 55%);animation:cla-spot 1.6s cubic-bezier(.2,.7,.2,1) both}
.cla-spot-in{position:relative;animation:cla-spot-t 1s .5s both}
.cla-spot h2{margin:0 0 10px;color:#F5F5F0;font:700 clamp(28px,5vw,46px)/1.1 "Space Grotesk",Inter,sans-serif}
.cla-spot p{margin:0;color:#92999F}
@keyframes cla-spot{from{transform:scale(.2);opacity:0}to{transform:none;opacity:1}}
@keyframes cla-spot-t{from{opacity:0;letter-spacing:.08em}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.cla-spot::before,.cla-spot-in{animation:none}}`, js:''});

R({c:'entrance', n:'Typing Code Block', d:'A code window that types its contents character by character with a blinking caret. Static text is in the HTML for no-JS.', l:'Medium', s:'.cla-typecode', p:'center', tags:['code','typewriter','terminal'],
h:`<figure class="cla-typecode">
  <div class="cla-typecode-bar" aria-hidden="true"><i></i><i></i><i></i><span>button.css</span></div>
  <pre data-typecode><code>.btn {
  background: #B9F36B;
  border-radius: 10px;
  transition: transform .2s;
}
.btn:hover { transform: translateY(-2px); }</code></pre>
</figure>`,
css:`.cla-typecode{margin:0;width:min(460px,100%);border-radius:14px;background:#0F1113;border:1px solid #343A3F;overflow:hidden;font-family:Inter,system-ui,sans-serif}
.cla-typecode-bar{display:flex;align-items:center;gap:6px;padding:10px 12px;background:#1A1D20;border-bottom:1px solid #2B3136}
.cla-typecode-bar i{width:10px;height:10px;border-radius:50%;background:#FF7777}.cla-typecode-bar i:nth-child(2){background:#F5C76B}.cla-typecode-bar i:nth-child(3){background:#B9F36B}
.cla-typecode-bar span{margin-left:8px;color:#92999F;font-size:12px}
.cla-typecode pre{margin:0;padding:18px;min-height:150px;color:#C9CDD1;font:13.5px/1.6 "JetBrains Mono",monospace;white-space:pre-wrap}
.cla-typecode code::after{content:"";display:inline-block;width:8px;height:1.1em;margin-left:1px;vertical-align:text-bottom;background:#B9F36B;animation:cla-caret 1s steps(1) infinite}
@keyframes cla-caret{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.cla-typecode code::after{animation:none}}`,
js:`(function(){
var pre=document.querySelector('[data-typecode]');if(!pre)return;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var c=pre.querySelector('code'),full=c.textContent,i=0;pre.setAttribute('aria-label',full);c.textContent='';
(function tick(){c.textContent=full.slice(0,++i);if(i<full.length)setTimeout(tick,full[i-1]==='\\n'?140:22+Math.random()*30);})();
})();`});

R({c:'entrance', n:'Gradient Sweep Reveal', d:'Text starts as a dim outline and a lime-to-violet gradient sweeps across it to fill in. CSS background-clip trick.', l:'Easy', s:'.cla-sweep', p:'center', tags:['gradient','text','fill'],
h:`<h2 class="cla-sweep">Design better. Build faster.</h2>`,
css:`.cla-sweep{margin:0;font:800 clamp(30px,6vw,58px)/1.1 "Space Grotesk",Inter,sans-serif;background:linear-gradient(90deg,#B9F36B,#A78BFA 50%,#343A3F 50.1%) 100% 0/200% 100% no-repeat;-webkit-background-clip:text;background-clip:text;color:transparent;animation:cla-sweep 1.6s cubic-bezier(.6,0,.2,1) .2s forwards}
@keyframes cla-sweep{to{background-position:0 0}}
@media (prefers-reduced-motion:reduce){.cla-sweep{animation:none;background-position:0 0}}`, js:''});

R({c:'entrance', n:'Scale-Up Image Grid', d:'A photo grid where each image scales up from 80% inside a clipped frame as it scrolls into view.', l:'Medium', s:'.cla-scaleimg', p:'full', tags:['images','grid','scroll'],
h:`<section class="cla-scaleimg" data-scaleimg>
  <figure><img src="{{IMG}}" alt="Workspace with laptop" loading="lazy"></figure>
  <figure><img src="{{IMG}}" alt="Team meeting" loading="lazy"></figure>
  <figure><img src="{{IMG}}" alt="Product close-up" loading="lazy"></figure>
  <figure><img src="{{IMG}}" alt="Sketches on paper" loading="lazy"></figure>
</section>`,
css:`.cla-scaleimg{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;padding:32px 24px;background:#151719}
.cla-scaleimg figure{margin:0;aspect-ratio:4/5;border-radius:14px;overflow:hidden;background:#22272B}
.cla-scaleimg img{width:100%;height:100%;object-fit:cover;display:block}
.cla-scaleimg.js img{transform:scale(1.25);opacity:0}
.cla-scaleimg.js figure{clip-path:inset(12% 12% 12% 12% round 14px)}
.cla-scaleimg figure.in{clip-path:inset(0 0 0 0 round 14px);transition:clip-path 1s cubic-bezier(.2,.7,.2,1)}
.cla-scaleimg figure.in img{transform:none;opacity:1;transition:transform 1.2s cubic-bezier(.2,.7,.2,1),opacity .6s}
@media (prefers-reduced-motion:reduce){.cla-scaleimg.js img{transform:none;opacity:1}.cla-scaleimg.js figure{clip-path:none}}`,
js:`(function(){
var g=document.querySelector('[data-scaleimg]');if(!g||!('IntersectionObserver' in window))return;
g.classList.add('js');
var io=new IntersectionObserver(function(es){es.forEach(function(e,k){if(e.isIntersecting){var f=e.target;setTimeout(function(){f.classList.add('in')},k*100);io.unobserve(f);}})},{threshold:.2});
g.querySelectorAll('figure').forEach(function(f){io.observe(f)});
})();`});

/* ================= SCROLL ================= */
R({c:'scroll', n:'Sticky Stacking Cards', d:'Cards pin at the top one after another and stack like a deck as you scroll. Pure CSS position: sticky.', l:'Medium', s:'.cla-stack', p:'full', tags:['sticky','cards','stack'],
h:`<section class="cla-stack">
  <article style="--i:0"><span>01</span><h3>Discover</h3><p>Browse hundreds of ready-made blocks.</p></article>
  <article style="--i:1"><span>02</span><h3>Customize</h3><p>Change colours, copy and spacing live.</p></article>
  <article style="--i:2"><span>03</span><h3>Export</h3><p>Copy clean code for any builder.</p></article>
  <article style="--i:3"><span>04</span><h3>Launch</h3><p>Publish and start collecting leads.</p></article>
</section>`,
css:`.cla-stack{padding:24px 24px 120px;background:#151719;font-family:Inter,system-ui,sans-serif}
.cla-stack article{position:sticky;top:calc(20px + var(--i)*18px);max-width:560px;margin:0 auto 60px;min-height:200px;padding:28px;border-radius:18px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;box-shadow:0 -10px 30px rgba(0,0,0,.35)}
.cla-stack article:nth-child(2){background:#262C30}.cla-stack article:nth-child(3){background:#2B3136}.cla-stack article:nth-child(4){background:#B9F36B;color:#151719}
.cla-stack span{font:700 13px "JetBrains Mono",monospace;opacity:.7}
.cla-stack h3{margin:8px 0;font:700 28px "Space Grotesk",Inter,sans-serif}
.cla-stack p{margin:0;opacity:.8}`, js:''});

R({c:'scroll', n:'Scroll-Driven Progress Ring', d:'A corner ring that fills as the page scrolls, using CSS scroll-driven animations with a JS fallback.', l:'Medium', s:'.cla-ring', p:'center', tags:['progress','scroll-timeline','ring'],
h:`<a href="#" class="cla-ring" aria-label="Back to top" data-ring>
  <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="19" class="bg"/><circle cx="22" cy="22" r="19" class="fg" pathLength="100"/></svg>
  <span aria-hidden="true">&#8593;</span>
</a>`,
css:`.cla-ring{position:relative;display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#22272B;color:#F5F5F0;text-decoration:none;font-size:20px}
.cla-ring svg{position:absolute;inset:0;transform:rotate(-90deg)}
.cla-ring circle{fill:none;stroke-width:3}
.cla-ring .bg{stroke:#343A3F}
.cla-ring .fg{stroke:#B9F36B;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:calc(100 - var(--p,0)*100)}
.cla-ring:focus-visible{outline:2px solid #B9F36B;outline-offset:3px}
@supports (animation-timeline:scroll()){.cla-ring .fg{animation:cla-ring linear both;animation-timeline:scroll(root)}}
@keyframes cla-ring{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}`,
js:`(function(){
var r=document.querySelector('[data-ring]');if(!r)return;
r.addEventListener('click',function(e){e.preventDefault();window.scrollTo({top:0,behavior:'smooth'})});
if(CSS.supports('animation-timeline','scroll()'))return;
function u(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;r.style.setProperty('--p',m>0?h.scrollTop/m:0)}
addEventListener('scroll',u,{passive:true});u();
})();`});

R({c:'scroll', n:'Horizontal Snap Gallery', d:'A swipeable card row with CSS scroll-snap, arrow buttons and keyboard support. Works with touch, trackpad and mouse.', l:'Medium', s:'.cla-snap', p:'full', tags:['scroll-snap','carousel','gallery'],
h:`<section class="cla-snap" aria-label="Featured templates" data-snap>
  <div class="cla-snap-head"><h2>Featured templates</h2><div><button type="button" data-dir="-1" aria-label="Previous">&#8592;</button><button type="button" data-dir="1" aria-label="Next">&#8594;</button></div></div>
  <ul class="cla-snap-track" tabindex="0">
    <li><img src="{{IMG}}" alt=""><b>SaaS Launch</b></li>
    <li><img src="{{IMG}}" alt=""><b>Course Sales</b></li>
    <li><img src="{{IMG}}" alt=""><b>Webinar Signup</b></li>
    <li><img src="{{IMG}}" alt=""><b>Agency Portfolio</b></li>
    <li><img src="{{IMG}}" alt=""><b>Coaching Funnel</b></li>
    <li><img src="{{IMG}}" alt=""><b>Product Drop</b></li>
  </ul>
</section>`,
css:`.cla-snap{padding:32px 0 32px 24px;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cla-snap-head{display:flex;justify-content:space-between;align-items:center;padding-right:24px;margin-bottom:16px}
.cla-snap h2{margin:0;font:700 22px "Space Grotesk",Inter,sans-serif}
.cla-snap-head button{width:40px;height:40px;margin-left:8px;border-radius:50%;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;cursor:pointer;font-size:16px}
.cla-snap-head button:hover{border-color:#B9F36B}
.cla-snap button:focus-visible,.cla-snap-track:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cla-snap-track{display:flex;gap:14px;list-style:none;margin:0;padding:0 24px 10px 0;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:thin;scrollbar-color:#343A3F transparent}
.cla-snap-track li{flex:0 0 min(260px,78%);scroll-snap-align:start;border-radius:14px;background:#22272B;border:1px solid #343A3F;overflow:hidden}
.cla-snap-track img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;background:#2B3136}
.cla-snap-track b{display:block;padding:12px 14px;font-size:14px}
@media (prefers-reduced-motion:reduce){.cla-snap-track{scroll-behavior:auto}}`,
js:`(function(){
var s=document.querySelector('[data-snap]');if(!s)return;
var t=s.querySelector('.cla-snap-track');
s.querySelectorAll('[data-dir]').forEach(function(b){b.addEventListener('click',function(){var li=t.querySelector('li');t.scrollBy({left:(li.offsetWidth+14)*+b.dataset.dir,behavior:'smooth'})})});
})();`});

R({c:'scroll', n:'Pinned Word Highlight', d:'A paragraph pinned in place whose words light up one by one as you scroll through the section.', l:'Advanced', s:'.cla-pinword', p:'full', tags:['sticky','scrollytelling','text'],
h:`<section class="cla-pinword" data-pinword>
  <div class="cla-pinword-sticky">
    <p>Codely turns hours of fiddly layout work into minutes of picking, tweaking and pasting, so you can spend your time on the ideas that actually move the needle.</p>
  </div>
</section>`,
css:`.cla-pinword{height:260vh;background:#151719;font-family:"Space Grotesk",Inter,sans-serif}
.cla-pinword-sticky{position:sticky;top:0;height:100vh;display:grid;place-items:center;padding:0 24px}
.cla-pinword p{max-width:760px;margin:0;color:#F5F5F0;font-size:clamp(24px,4vw,40px);line-height:1.3;font-weight:600}
.cla-pinword .w{opacity:.18;transition:opacity .25s}
.cla-pinword .w.on{opacity:1}
.cla-pinword .w.on:nth-child(7n){color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cla-pinword{height:auto}.cla-pinword-sticky{position:static;height:auto;padding:60px 24px}.cla-pinword .w{opacity:1}}`,
js:`(function(){
var s=document.querySelector('[data-pinword]');if(!s)return;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var p=s.querySelector('p'),words=p.textContent.trim().split(/\\s+/);p.setAttribute('aria-label',p.textContent.trim());p.textContent='';
var spans=words.map(function(w){var e=document.createElement('span');e.className='w';e.setAttribute('aria-hidden','true');e.textContent=w+' ';p.appendChild(e);return e;});
function u(){var r=s.getBoundingClientRect(),tot=s.offsetHeight-innerHeight,pr=Math.min(1,Math.max(0,-r.top/tot)),n=Math.round(pr*spans.length);spans.forEach(function(e,i){e.classList.toggle('on',i<n)})}
addEventListener('scroll',u,{passive:true});u();
})();`});

R({c:'scroll', n:'Zoom-Out Hero Image', d:'A full-width image that starts zoomed in and pulls back to its frame as you scroll, with rounded corners growing in.', l:'Medium', s:'.cla-zoomout', p:'full', tags:['hero','zoom','scroll'],
h:`<section class="cla-zoomout" data-zoomout>
  <div class="cla-zoomout-frame"><img src="{{IMG}}" alt="Product dashboard on a laptop"></div>
  <h2>See everything in one place</h2>
</section>`,
css:`.cla-zoomout{padding:40px 24px 60px;background:#151719;text-align:center;font-family:Inter,system-ui,sans-serif}
.cla-zoomout-frame{--z:0;max-width:960px;margin:0 auto;overflow:hidden;border-radius:calc(4px + var(--z)*20px);transform:scale(calc(1.15 - var(--z)*.15))}
.cla-zoomout img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#22272B;transform:scale(calc(1.3 - var(--z)*.3))}
.cla-zoomout h2{margin:28px 0 0;color:#F5F5F0;font:700 clamp(24px,4vw,36px) "Space Grotesk",Inter,sans-serif}
@media (prefers-reduced-motion:reduce){.cla-zoomout-frame,.cla-zoomout img{transform:none!important;border-radius:20px}}`,
js:`(function(){
var s=document.querySelector('[data-zoomout]');if(!s)return;
var f=s.querySelector('.cla-zoomout-frame');
function u(){var r=f.getBoundingClientRect(),z=1-Math.min(1,Math.max(0,(r.top)/(innerHeight*.8)));f.style.setProperty('--z',z.toFixed(3))}
addEventListener('scroll',u,{passive:true});addEventListener('resize',u);u();
})();`});

R({c:'scroll', n:'Scrollspy Table of Contents', d:'A sticky table of contents that highlights the section you are reading, using IntersectionObserver.', l:'Medium', s:'.cla-toc', p:'full', tags:['toc','scrollspy','docs'],
h:`<div class="cla-toc" data-toc>
  <nav aria-label="On this page"><p>On this page</p><a href="#cla-s1">Getting started</a><a href="#cla-s2">Installation</a><a href="#cla-s3">Customizing</a><a href="#cla-s4">Publishing</a></nav>
  <article>
    <section id="cla-s1"><h2>Getting started</h2><p>Pick a component from the library and open it in the playground. Every block is self-contained.</p><p>Read through the options on the right to see what you can change.</p></section>
    <section id="cla-s2"><h2>Installation</h2><p>Copy the HTML, CSS and JS into your page builder. Most builders accept a custom code element.</p><p>Paste CSS in the head and JS before the closing body tag.</p></section>
    <section id="cla-s3"><h2>Customizing</h2><p>Change the accent colour once and every component follows. Fonts can be swapped in the CSS.</p><p>Keep the class names so the JS hooks still find their elements.</p></section>
    <section id="cla-s4"><h2>Publishing</h2><p>Preview on desktop, tablet and phone, then publish from your builder as usual.</p><p>Run the Code Checker first if you edited anything by hand.</p></section>
  </article>
</div>`,
css:`.cla-toc{display:grid;grid-template-columns:200px 1fr;gap:32px;padding:32px 24px;background:#151719;color:#C9CDD1;font-family:Inter,system-ui,sans-serif}
.cla-toc nav{position:sticky;top:20px;align-self:start;display:flex;flex-direction:column;border-left:1px solid #343A3F}
.cla-toc nav p{margin:0 0 8px 14px;color:#F5F5F0;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.06em}
.cla-toc nav a{padding:6px 14px;margin-left:-1px;border-left:2px solid transparent;color:#92999F;text-decoration:none;font-size:14px;transition:color .2s,border-color .2s}
.cla-toc nav a:hover{color:#F5F5F0}
.cla-toc nav a[aria-current=true]{color:#B9F36B;border-left-color:#B9F36B}
.cla-toc nav a:focus-visible{outline:2px solid #B9F36B}
.cla-toc section{min-height:60vh;padding-bottom:20px}
.cla-toc h2{margin:0 0 12px;color:#F5F5F0;font:700 24px "Space Grotesk",Inter,sans-serif}
@media (max-width:700px){.cla-toc{grid-template-columns:1fr}.cla-toc nav{position:static}}
@media (prefers-reduced-motion:reduce){.cla-toc,.cla-toc *,.cla-toc::before,.cla-toc::after,.cla-toc *::before,.cla-toc *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var t=document.querySelector('[data-toc]');if(!t)return;
var links=t.querySelectorAll('nav a');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.toggleAttribute('aria-current',a.getAttribute('href')==='#'+e.target.id);if(a.hasAttribute('aria-current'))a.setAttribute('aria-current','true')})}})},{rootMargin:'-30% 0px -60% 0px'});
t.querySelectorAll('section[id]').forEach(function(s){io.observe(s)});
})();`});

/* ================= LAYOUT PATTERNS ================= */
R({c:'layouts', n:'CSS Masonry Columns', d:'Pinterest-style masonry with CSS columns: cards of different heights flow top to bottom with no JS.', l:'Easy', s:'.cla-masonry', p:'full', tags:['masonry','columns','gallery'],
h:`<section class="cla-masonry">
  <figure style="--h:220px"><figcaption>Moodboard</figcaption></figure>
  <figure style="--h:150px"><figcaption>Palette</figcaption></figure>
  <figure style="--h:280px"><figcaption>Hero shot</figcaption></figure>
  <figure style="--h:180px"><figcaption>Typography</figcaption></figure>
  <figure style="--h:240px"><figcaption>Icons</figcaption></figure>
  <figure style="--h:160px"><figcaption>Buttons</figcaption></figure>
  <figure style="--h:260px"><figcaption>Mobile</figcaption></figure>
  <figure style="--h:190px"><figcaption>Footer</figcaption></figure>
</section>`,
css:`.cla-masonry{columns:4 200px;column-gap:14px;padding:24px;background:#151719;font-family:Inter,system-ui,sans-serif}
.cla-masonry figure{break-inside:avoid;position:relative;height:var(--h);margin:0 0 14px;border-radius:14px;background:linear-gradient(150deg,#2B3136,#22272B);border:1px solid #343A3F;overflow:hidden}
.cla-masonry figure:nth-child(3n){background:linear-gradient(150deg,rgba(185,243,107,.25),#22272B)}
.cla-masonry figure:nth-child(4n){background:linear-gradient(150deg,rgba(167,139,250,.3),#22272B)}
.cla-masonry figcaption{position:absolute;left:12px;bottom:12px;padding:4px 10px;border-radius:999px;background:rgba(21,23,25,.75);color:#F5F5F0;font-size:12.5px;font-weight:600}`, js:''});

R({c:'layouts', n:'Magazine Editorial Layout', d:'A newspaper-style grid with a lead story, side stories and a ruled headline list. Reflows to one column on phones.', l:'Medium', s:'.cla-mag', p:'full', tags:['editorial','blog','grid'],
h:`<section class="cla-mag">
  <article class="cla-mag-lead"><img src="{{IMG}}" alt=""><span>Design</span><h2>The quiet power of whitespace on sales pages</h2><p>Why the best-converting pages say less, and how to cut without losing the pitch.</p></article>
  <article class="cla-mag-side"><img src="{{IMG}}" alt=""><span>Growth</span><h3>Five opt-in tweaks that doubled our list</h3></article>
  <article class="cla-mag-side"><img src="{{IMG}}" alt=""><span>Code</span><h3>Scroll animations that do not hurt performance</h3></article>
  <aside class="cla-mag-list" aria-label="Latest"><h3>Latest</h3><ol><li><a href="#">Writing button copy people click</a></li><li><a href="#">Dark mode without the headaches</a></li><li><a href="#">Choosing fonts for funnels</a></li><li><a href="#">A/B testing on a small list</a></li></ol></aside>
</section>`,
css:`.cla-mag{display:grid;grid-template-columns:2fr 1fr 1fr;grid-template-rows:auto auto;gap:24px;padding:32px 24px;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cla-mag img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:12px;background:#22272B;margin-bottom:12px}
.cla-mag span{color:#B9F36B;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.cla-mag-lead{grid-row:span 2}
.cla-mag-lead h2{margin:8px 0;font:700 clamp(24px,3vw,34px)/1.15 "Space Grotesk",Inter,sans-serif}
.cla-mag-lead p{color:#92999F;margin:0}
.cla-mag-side h3{margin:6px 0 0;font:700 18px/1.25 "Space Grotesk",Inter,sans-serif}
.cla-mag-list{grid-column:2/4;border-top:2px solid #F5F5F0;padding-top:12px}
.cla-mag-list h3{margin:0 0 8px;font:700 14px Inter,sans-serif;text-transform:uppercase;letter-spacing:.08em}
.cla-mag-list ol{margin:0;padding:0;list-style:none;counter-reset:m;columns:2 200px}
.cla-mag-list li{counter-increment:m;display:flex;gap:10px;padding:10px 0;border-bottom:1px solid #2B3136;break-inside:avoid}
.cla-mag-list li::before{content:counter(m,decimal-leading-zero);color:#A78BFA;font:700 13px "JetBrains Mono",monospace}
.cla-mag-list a{color:#C9CDD1;text-decoration:none;font-size:14px}
.cla-mag a:hover,.cla-mag a:focus-visible{color:#B9F36B;text-decoration:underline}
@media (max-width:800px){.cla-mag{grid-template-columns:1fr}.cla-mag-lead{grid-row:auto}.cla-mag-list{grid-column:auto}}`, js:''});

R({c:'layouts', n:'Sticky Split Screen', d:'Left half stays pinned with a big image while the right half scrolls through content. Stacks on mobile.', l:'Easy', s:'.cla-split', p:'full', tags:['split','sticky','two-column'],
h:`<section class="cla-split">
  <div class="cla-split-media"><img src="{{IMG}}" alt="Founder at work"></div>
  <div class="cla-split-copy">
    <span>Our story</span>
    <h2>Built by makers, for makers</h2>
    <p>We started Codely after copying the same button code into our tenth funnel. There had to be a better way.</p>
    <p>Today, thousands of designers and freelancers use our blocks to launch pages that look custom without the custom price tag.</p>
    <p>Every component is hand-built, tested across builders and checked for accessibility before it ships.</p>
    <a href="#">Read the full story &#8594;</a>
  </div>
</section>`,
css:`.cla-split{display:grid;grid-template-columns:1fr 1fr;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cla-split-media{position:sticky;top:0;height:100vh;max-height:640px}
.cla-split-media img{width:100%;height:100%;object-fit:cover;display:block;background:#22272B}
.cla-split-copy{padding:clamp(32px,6vw,80px)}
.cla-split-copy span{color:#B9F36B;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.cla-split h2{margin:10px 0 18px;font:700 clamp(28px,4vw,44px)/1.1 "Space Grotesk",Inter,sans-serif}
.cla-split p{color:#C9CDD1;line-height:1.7;margin:0 0 16px;font-size:16px}
.cla-split a{color:#B9F36B;font-weight:600;text-decoration:none}
.cla-split a:focus-visible{outline:2px solid #B9F36B;outline-offset:3px}
@media (max-width:760px){.cla-split{grid-template-columns:1fr}.cla-split-media{position:static;height:280px}}`, js:''});

R({c:'layouts', n:'Holy Grail Page Layout', d:'Classic header, nav, main, aside and footer arranged with CSS grid template areas. Collapses neatly on small screens.', l:'Easy', s:'.cla-grail', p:'full', tags:['grid-areas','page','template'],
h:`<div class="cla-grail">
  <header>Header</header>
  <nav aria-label="Section">Nav</nav>
  <main>Main content: put your article or page body here. This column grows to fill the space.</main>
  <aside>Aside</aside>
  <footer>Footer</footer>
</div>`,
css:`.cla-grail{display:grid;grid-template:"h h h" auto "n m a" 1fr "f f f" auto/180px 1fr 200px;gap:12px;min-height:420px;padding:12px;background:#151719;color:#F5F5F0;font:600 14px Inter,system-ui,sans-serif}
.cla-grail>*{padding:18px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.cla-grail header{grid-area:h;background:rgba(185,243,107,.12);border-color:rgba(185,243,107,.35)}
.cla-grail nav{grid-area:n}.cla-grail main{grid-area:m;font-weight:400;color:#C9CDD1;line-height:1.6}
.cla-grail aside{grid-area:a;background:rgba(167,139,250,.12);border-color:rgba(167,139,250,.35)}
.cla-grail footer{grid-area:f}
@media (max-width:720px){.cla-grail{grid-template:"h" "n" "m" "a" "f"/1fr}}`, js:''});

R({c:'layouts', n:'Auto-Fit Card Grid', d:'The one-line responsive grid: repeat(auto-fit, minmax()) makes as many columns as fit, no media queries needed.', l:'Easy', s:'.cla-autofit', p:'full', tags:['grid','responsive','utility'],
h:`<section class="cla-autofit">
  <article><h3>Starter</h3><p>Everything you need to launch.</p></article>
  <article><h3>Funnels</h3><p>Opt-in, sales and thank-you.</p></article>
  <article><h3>Courses</h3><p>Lesson pages and dashboards.</p></article>
  <article><h3>Events</h3><p>Webinar and summit pages.</p></article>
  <article><h3>Shops</h3><p>Product and checkout blocks.</p></article>
</section>`,
css:`.cla-autofit{--min:220px;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(var(--min),100%),1fr));gap:16px;padding:24px;background:#151719;font-family:Inter,system-ui,sans-serif}
.cla-autofit article{padding:22px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.cla-autofit h3{margin:0 0 6px;font:700 18px "Space Grotesk",Inter,sans-serif}
.cla-autofit p{margin:0;color:#92999F;font-size:14px}`, js:''});

R({c:'layouts', n:'Full-Bleed Breakout Grid', d:'Article layout where text stays at a readable width but images and callouts can break out to wide or full width.', l:'Medium', s:'.cla-bleed', p:'full', tags:['article','breakout','grid'],
h:`<article class="cla-bleed">
  <h2>Writing pages people finish</h2>
  <p>Long lines tire the eye. Keep body text near 65 characters wide, and let visuals breathe wider than the text.</p>
  <figure class="wide"><img src="{{IMG}}" alt="Wide illustration"></figure>
  <p>The grid has named lines, so any child can choose how far it stretches without extra wrappers.</p>
  <aside class="full"><p>Full-bleed callout: this band touches both edges of the viewport.</p></aside>
  <p>Back to the reading column for the rest of the article.</p>
</article>`,
css:`.cla-bleed{display:grid;grid-template-columns:[full-start] minmax(16px,1fr) [wide-start] minmax(0,120px) [content-start] min(65ch,100% - 32px) [content-end] minmax(0,120px) [wide-end] minmax(16px,1fr) [full-end];row-gap:18px;padding:32px 0;background:#151719;color:#C9CDD1;font:16px/1.7 Inter,system-ui,sans-serif}
.cla-bleed>*{grid-column:content;margin:0}
.cla-bleed h2{color:#F5F5F0;font:700 32px/1.15 "Space Grotesk",Inter,sans-serif}
.cla-bleed .wide{grid-column:wide}
.cla-bleed .full{grid-column:full;padding:28px 16px;background:linear-gradient(90deg,rgba(185,243,107,.16),rgba(167,139,250,.16));text-align:center;color:#F5F5F0;font-weight:600}
.cla-bleed img{display:block;width:100%;aspect-ratio:21/9;object-fit:cover;border-radius:14px;background:#22272B}`, js:''});

R({c:'layouts', n:'Overlapping Cards Stack', d:'Feature section where an image and a text card overlap using grid cell stacking, no absolute positioning.', l:'Medium', s:'.cla-overlap', p:'full', tags:['overlap','grid','feature'],
h:`<section class="cla-overlap">
  <img src="{{IMG}}" alt="Designer reviewing a layout">
  <div class="cla-overlap-card"><span>Case study</span><h2>From blank page to 4.2% conversion</h2><p>How a two-person team rebuilt their funnel with 12 Codely blocks in one weekend.</p><a href="#">Read the case study</a></div>
</section>`,
css:`.cla-overlap{display:grid;grid-template-columns:repeat(12,1fr);align-items:center;padding:40px 24px;background:#151719;font-family:Inter,system-ui,sans-serif}
.cla-overlap img{grid-column:1/9;grid-row:1;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:18px;background:#22272B}
.cla-overlap-card{grid-column:7/13;grid-row:1;z-index:1;padding:32px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;box-shadow:0 30px 60px rgba(0,0,0,.4)}
.cla-overlap-card span{color:#A78BFA;font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.cla-overlap h2{margin:8px 0 10px;font:700 26px/1.15 "Space Grotesk",Inter,sans-serif}
.cla-overlap p{color:#92999F;margin:0 0 16px}
.cla-overlap a{color:#B9F36B;font-weight:600}
@media (max-width:760px){.cla-overlap img{grid-column:1/-1}.cla-overlap-card{grid-column:2/12;grid-row:2;margin-top:-60px}}`, js:''});

R({c:'layouts', n:'Container Query Card', d:'A card that switches from stacked to side-by-side based on its own width (container queries), not the screen width.', l:'Medium', s:'.cla-cq', p:'full', tags:['container-queries','responsive','card'],
h:`<div class="cla-cq-demo">
  <div class="cla-cq"><article><img src="{{IMG}}" alt=""><div><h3>Narrow slot</h3><p>In a sidebar the card stacks.</p></div></article></div>
  <div class="cla-cq"><article><img src="{{IMG}}" alt=""><div><h3>Wide slot</h3><p>In the main column the same card sits side by side, with no extra classes.</p></div></article></div>
</div>`,
css:`.cla-cq-demo{display:grid;grid-template-columns:240px 1fr;gap:16px;padding:24px;background:#151719;font-family:Inter,system-ui,sans-serif}
.cla-cq{container-type:inline-size}
.cla-cq article{display:grid;gap:14px;padding:14px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.cla-cq img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:10px;background:#2B3136}
.cla-cq h3{margin:0 0 4px;font:700 18px "Space Grotesk",Inter,sans-serif}
.cla-cq p{margin:0;color:#92999F;font-size:14px}
@container (min-width:420px){.cla-cq article{grid-template-columns:180px 1fr;align-items:center}}
@media (max-width:600px){.cla-cq-demo{grid-template-columns:1fr}}`, js:''});

R({c:'layouts', n:'Asymmetric Feature Grid', d:'An off-balance grid with one tall tile and one wide tile for a more editorial feel than equal columns.', l:'Easy', s:'.cla-asym', p:'full', tags:['grid','asymmetric','features'],
h:`<section class="cla-asym">
  <article class="tall"><h3>Unlimited projects</h3><p>Keep every client page in its own workspace.</p></article>
  <article><h3>Brand kits</h3><p>Colours and fonts in one place.</p></article>
  <article><h3>Version history</h3><p>Roll back any change.</p></article>
  <article class="wide"><h3>Export anywhere</h3><p>HTML, React, Next.js, Systeme.io and more, one click each.</p></article>
</section>`,
css:`.cla-asym{display:grid;grid-template-columns:1.3fr 1fr 1fr;grid-auto-rows:minmax(150px,auto);gap:14px;padding:24px;background:#151719;font-family:Inter,system-ui,sans-serif}
.cla-asym article{padding:24px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;display:flex;flex-direction:column;justify-content:flex-end}
.cla-asym .tall{grid-row:span 2;background:linear-gradient(170deg,rgba(185,243,107,.2),#22272B 60%)}
.cla-asym .wide{grid-column:span 2;background:linear-gradient(110deg,rgba(167,139,250,.22),#22272B 60%)}
.cla-asym h3{margin:0 0 6px;font:700 20px "Space Grotesk",Inter,sans-serif}
.cla-asym p{margin:0;color:#92999F;font-size:14px}
@media (max-width:700px){.cla-asym{grid-template-columns:1fr}.cla-asym .tall,.cla-asym .wide{grid-row:auto;grid-column:auto}}`, js:''});

R({c:'layouts', n:'Fluid Type Scale', d:'A clamp()-based type scale that grows smoothly from phone to desktop. Copy the custom properties into any project.', l:'Easy', s:'.cla-fluid', p:'center', tags:['typography','clamp','utility','responsive'],
h:`<div class="cla-fluid">
  <p class="step-4">Display</p>
  <p class="step-3">Heading one</p>
  <p class="step-2">Heading two</p>
  <p class="step-1">Heading three</p>
  <p class="step-0">Body text scales gently between 16px and 18px so it is never too small.</p>
  <p class="step--1">Caption and fine print</p>
</div>`,
css:`.cla-fluid{--step--1:clamp(.83rem,.8rem + .15vw,.9rem);--step-0:clamp(1rem,.95rem + .25vw,1.125rem);--step-1:clamp(1.25rem,1.1rem + .6vw,1.6rem);--step-2:clamp(1.55rem,1.3rem + 1.1vw,2.2rem);--step-3:clamp(1.95rem,1.5rem + 2vw,3rem);--step-4:clamp(2.45rem,1.7rem + 3.4vw,4.2rem);color:#F5F5F0;font-family:Inter,system-ui,sans-serif;max-width:640px}
.cla-fluid p{margin:0 0 .4em;line-height:1.15}
.cla-fluid .step-4{font:800 var(--step-4) "Space Grotesk",Inter,sans-serif;color:#B9F36B}
.cla-fluid .step-3{font:700 var(--step-3) "Space Grotesk",Inter,sans-serif}
.cla-fluid .step-2{font:700 var(--step-2) "Space Grotesk",Inter,sans-serif}
.cla-fluid .step-1{font:600 var(--step-1) "Space Grotesk",Inter,sans-serif}
.cla-fluid .step-0{font-size:var(--step-0);line-height:1.6;color:#C9CDD1}
.cla-fluid .step--1{font-size:var(--step--1);color:#92999F}`, js:''});

R({c:'layouts', n:'Responsive Visibility Utilities', d:'Tiny utility classes to show or hide elements per breakpoint (phone, tablet, desktop), with a live indicator.', l:'Easy', s:'.cla-vis', p:'center', tags:['utility','breakpoints','responsive'],
h:`<div class="cla-vis">
  <p>You are viewing on:</p>
  <span class="cla-only-phone">&#128241; Phone (&lt; 640px)</span>
  <span class="cla-only-tablet">&#128187; Tablet (640–1023px)</span>
  <span class="cla-only-desktop">&#128421; Desktop (1024px+)</span>
  <p class="cla-hide-phone">This line is hidden on phones.</p>
</div>`,
css:`/* utilities */
@media (max-width:639px){.cla-hide-phone{display:none!important}}
@media (min-width:640px){.cla-only-phone{display:none!important}}
@media (max-width:639px),(min-width:1024px){.cla-only-tablet{display:none!important}}
@media (max-width:1023px){.cla-only-desktop{display:none!important}}
/* demo */
.cla-vis{padding:24px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#C9CDD1;font:15px Inter,system-ui,sans-serif;text-align:center}
.cla-vis p{margin:0 0 10px}
.cla-vis span{display:inline-block;padding:8px 16px;border-radius:999px;background:rgba(185,243,107,.14);color:#B9F36B;font-weight:700;margin-bottom:12px}`, js:''});

R({c:'layouts', n:'Aspect Ratio Boxes', d:'Media frames locked to 1:1, 4:3, 16:9 and 9:16 with aspect-ratio and object-fit. Handy for video and image slots.', l:'Easy', s:'.cla-ratio', p:'full', tags:['aspect-ratio','media','utility'],
h:`<div class="cla-ratio">
  <figure style="--r:1/1"><img src="{{IMG}}" alt=""><figcaption>1:1</figcaption></figure>
  <figure style="--r:4/3"><img src="{{IMG}}" alt=""><figcaption>4:3</figcaption></figure>
  <figure style="--r:16/9"><img src="{{IMG}}" alt=""><figcaption>16:9</figcaption></figure>
  <figure style="--r:9/16"><img src="{{IMG}}" alt=""><figcaption>9:16</figcaption></figure>
</div>`,
css:`.cla-ratio{display:flex;flex-wrap:wrap;align-items:flex-start;gap:14px;padding:24px;background:#151719;font-family:Inter,system-ui,sans-serif}
.cla-ratio figure{position:relative;flex:1 1 160px;max-width:260px;margin:0;aspect-ratio:var(--r);border-radius:12px;overflow:hidden;background:#22272B;border:1px solid #343A3F}
.cla-ratio figure[style*="9/16"]{flex:0 1 120px}
.cla-ratio img{width:100%;height:100%;object-fit:cover;display:block}
.cla-ratio figcaption{position:absolute;top:8px;left:8px;padding:3px 9px;border-radius:999px;background:#151719;color:#B9F36B;font:700 12px "JetBrains Mono",monospace}`, js:''});

R({c:'layouts', n:'Sidebar Stack Switcher', d:'The "sidebar" layout primitive: sidebar and content sit side by side until content would get too narrow, then stack. No media queries.', l:'Medium', s:'.cla-sidebar', p:'full', tags:['flex','intrinsic','responsive'],
h:`<div class="cla-sidebar">
  <aside><h3>Filters</h3><label><input type="checkbox" checked> Free</label><label><input type="checkbox"> Premium</label><label><input type="checkbox"> Animated</label></aside>
  <div class="cla-sidebar-main"><h3>Results</h3><p>This panel takes the rest of the space and wraps below the filters when it would drop under 60% of the container width.</p></div>
</div>`,
css:`.cla-sidebar{display:flex;flex-wrap:wrap;gap:16px;padding:24px;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cla-sidebar aside{flex-basis:220px;flex-grow:1;display:flex;flex-direction:column;gap:8px;padding:18px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.cla-sidebar-main{flex-basis:0;flex-grow:999;min-inline-size:60%;padding:18px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.cla-sidebar h3{margin:0 0 6px;font:700 16px "Space Grotesk",Inter,sans-serif}
.cla-sidebar label{display:flex;gap:8px;align-items:center;font-size:14px;color:#C9CDD1}
.cla-sidebar input{accent-color:#B9F36B}
.cla-sidebar p{margin:0;color:#92999F;font-size:14px;line-height:1.6}`, js:''});

/* ================= BENTO ================= */
R({c:'bento', n:'Bento Product Showcase', d:'A product launch bento with a large hero tile, spec tiles, a colour swatch tile and a CTA tile.', l:'Medium', s:'.cla-bp', p:'full', tags:['bento','product','launch'],
h:`<section class="cla-bp" aria-label="Product highlights">
  <article class="hero"><span>Introducing</span><h2>Pulse Earbuds</h2><img src="{{IMG}}" alt="Pulse earbuds in charging case"></article>
  <article><b>32h</b><p>Battery with case</p></article>
  <article><b>-42dB</b><p>Noise cancelling</p></article>
  <article class="sw"><p>Colours</p><div><i style="background:#B9F36B"></i><i style="background:#A78BFA"></i><i style="background:#F5F5F0"></i><i style="background:#151719"></i></div></article>
  <article class="cta"><p>From $129</p><a href="#">Pre-order</a></article>
</section>`,
css:`.cla-bp{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:150px;gap:12px;padding:24px;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cla-bp article{padding:20px;border-radius:20px;background:#22272B;border:1px solid #343A3F;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end}
.cla-bp .hero{grid-column:span 2;grid-row:span 2;position:relative;justify-content:flex-start;background:radial-gradient(circle at 70% 80%,rgba(185,243,107,.25),#22272B 60%)}
.cla-bp .hero span{color:#B9F36B;font-size:13px;font-weight:600}
.cla-bp .hero h2{margin:4px 0 0;font:700 34px "Space Grotesk",Inter,sans-serif;position:relative;z-index:1}
.cla-bp .hero img{position:absolute;right:-10px;bottom:-10px;width:65%;aspect-ratio:1;object-fit:cover;border-radius:20px;background:#2B3136}
.cla-bp b{font:700 34px "Space Grotesk",Inter,sans-serif;color:#B9F36B}
.cla-bp p{margin:4px 0 0;color:#92999F;font-size:14px}
.cla-bp .sw div{display:flex;gap:8px;margin-top:10px}
.cla-bp .sw i{width:28px;height:28px;border-radius:50%;border:2px solid #343A3F}
.cla-bp .cta{background:#B9F36B;color:#151719}
.cla-bp .cta p{color:#151719;font-weight:600}
.cla-bp .cta a{margin-top:10px;align-self:flex-start;padding:10px 18px;border-radius:10px;background:#151719;color:#F5F5F0;font-weight:700;text-decoration:none}
.cla-bp .cta a:focus-visible{outline:2px solid #151719;outline-offset:3px}
@media (max-width:760px){.cla-bp{grid-template-columns:1fr 1fr}.cla-bp .hero{grid-column:span 2}}`, js:''});

R({c:'bento', n:'Bento Profile Card Grid', d:'A personal link-in-bio bento: avatar tile, location, socials, latest project and a now-playing tile.', l:'Medium', s:'.cla-bme', p:'full', tags:['bento','portfolio','link-in-bio'],
h:`<section class="cla-bme">
  <article class="me"><span class="av" aria-hidden="true">AK</span><h2>Alex Kim</h2><p>Product designer making funnels feel friendly.</p></article>
  <article class="loc"><p>&#128205; Lisbon, PT</p><small>GMT+0</small></article>
  <a class="soc" href="#"><b>&#120143;</b><span>@alexdesigns</span></a>
  <a class="soc" href="#"><b>in</b><span>LinkedIn</span></a>
  <article class="proj"><img src="{{IMG}}" alt=""><p>Latest: Course launch for Mira Studio</p></article>
  <article class="now"><small>Now playing</small><p>Lo-fi focus mix</p><div class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></div></article>
</section>`,
css:`.cla-bme{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:140px;gap:12px;padding:24px;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cla-bme>*{padding:18px;border-radius:20px;background:#22272B;border:1px solid #343A3F;overflow:hidden}
.cla-bme .me{grid-column:span 2;grid-row:span 2;display:flex;flex-direction:column;justify-content:flex-end}
.cla-bme .av{display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font:800 24px "Space Grotesk",sans-serif;margin-bottom:auto}
.cla-bme h2{margin:0;font:700 28px "Space Grotesk",Inter,sans-serif}
.cla-bme p{margin:4px 0 0;color:#C9CDD1;font-size:14px}
.cla-bme small{color:#92999F;font-size:12px}
.cla-bme .soc{display:flex;flex-direction:column;justify-content:space-between;color:#F5F5F0;text-decoration:none;transition:border-color .2s,transform .2s}
.cla-bme .soc b{font-size:26px}
.cla-bme .soc:hover,.cla-bme .soc:focus-visible{border-color:#B9F36B;transform:translateY(-2px);outline:none}
.cla-bme .proj{grid-column:span 2;position:relative;padding:0}
.cla-bme .proj img{width:100%;height:100%;object-fit:cover;background:#2B3136}
.cla-bme .proj p{position:absolute;left:12px;bottom:12px;margin:0;padding:6px 12px;border-radius:999px;background:rgba(21,23,25,.85);color:#F5F5F0;font-size:13px}
.cla-bme .eq{display:flex;gap:3px;align-items:flex-end;height:22px;margin-top:10px}
.cla-bme .eq i{width:4px;background:#B9F36B;border-radius:2px;animation:cla-eq 1s ease-in-out infinite alternate}
.cla-bme .eq i:nth-child(2){animation-delay:.2s}.cla-bme .eq i:nth-child(3){animation-delay:.4s}.cla-bme .eq i:nth-child(4){animation-delay:.1s}
@keyframes cla-eq{from{height:4px}to{height:22px}}
@media (prefers-reduced-motion:reduce){.cla-bme .eq i{animation:none;height:12px}}
@media (max-width:640px){.cla-bme{grid-template-columns:1fr 1fr}}`, js:''});

R({c:'bento', n:'Bento Pricing Overview', d:'Pricing summarized as a bento: a featured plan tile, feature tiles and a money-back tile in one glance.', l:'Medium', s:'.cla-bpr', p:'full', tags:['bento','pricing'],
h:`<section class="cla-bpr" aria-labelledby="cla-bpr-h">
  <h2 id="cla-bpr-h">One plan. Everything included.</h2>
  <div class="g">
    <article class="plan"><span>Pro</span><p class="price"><b>$19</b>/month</p><a href="#">Start free trial</a></article>
    <article><h3>350+ components</h3><p>All current and future blocks.</p></article>
    <article><h3>AI assistant</h3><p>Generate and fix code.</p></article>
    <article><h3>Brand kits</h3><p>Unlimited palettes.</p></article>
    <article class="guar"><h3>30-day guarantee</h3><p>Full refund, no questions.</p></article>
  </div>
</section>`,
css:`.cla-bpr{padding:32px 24px;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cla-bpr h2{margin:0 0 18px;text-align:center;font:700 clamp(24px,4vw,34px) "Space Grotesk",Inter,sans-serif}
.cla-bpr .g{display:grid;grid-template-columns:1.2fr 1fr 1fr;grid-auto-rows:minmax(120px,auto);gap:12px;max-width:900px;margin:0 auto}
.cla-bpr article{padding:20px;border-radius:20px;background:#22272B;border:1px solid #343A3F}
.cla-bpr .plan{grid-row:span 2;display:flex;flex-direction:column;background:linear-gradient(160deg,rgba(185,243,107,.18),#22272B 55%);border-color:rgba(185,243,107,.4)}
.cla-bpr .plan span{align-self:flex-start;padding:4px 12px;border-radius:999px;background:#B9F36B;color:#151719;font-weight:700;font-size:12px}
.cla-bpr .price{margin:auto 0 14px;color:#92999F}.cla-bpr .price b{font:700 48px "Space Grotesk",sans-serif;color:#F5F5F0}
.cla-bpr .plan a{padding:12px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-align:center;text-decoration:none}
.cla-bpr .plan a:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
.cla-bpr h3{margin:0 0 4px;font:700 17px "Space Grotesk",Inter,sans-serif}
.cla-bpr article p{margin:0;color:#92999F;font-size:14px}
.cla-bpr .guar{grid-column:span 2;background:linear-gradient(110deg,rgba(167,139,250,.2),#22272B 60%)}
@media (max-width:700px){.cla-bpr .g{grid-template-columns:1fr}.cla-bpr .plan,.cla-bpr .guar{grid-row:auto;grid-column:auto}}`, js:''});

R({c:'bento', n:'Bento Hover Expand Grid', d:'Bento tiles that expand on hover or focus while neighbours shrink, using grid-template-columns transitions.', l:'Advanced', s:'.cla-bexp', p:'full', tags:['bento','hover','interactive'],
h:`<section class="cla-bexp" data-bexp aria-label="Services">
  <button type="button" class="on"><b>Design</b><span>Pixel-perfect pages built from our blocks.</span></button>
  <button type="button"><b>Build</b><span>Paste into any builder in minutes.</span></button>
  <button type="button"><b>Grow</b><span>Optimize with A/B ready variants.</span></button>
</section>`,
css:`.cla-bexp{--a:2fr;--b:1fr;--c:1fr;display:grid;grid-template-columns:var(--a) var(--b) var(--c);gap:12px;height:260px;padding:24px;background:#151719;transition:grid-template-columns .5s cubic-bezier(.2,.7,.2,1);font-family:Inter,system-ui,sans-serif}
.cla-bexp button{all:unset;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;min-width:0;padding:20px;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;cursor:pointer;overflow:hidden}
.cla-bexp button.on{background:linear-gradient(160deg,rgba(185,243,107,.25),#22272B 70%);border-color:rgba(185,243,107,.45)}
.cla-bexp button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cla-bexp b{font:700 22px "Space Grotesk",Inter,sans-serif}
.cla-bexp span{color:#92999F;font-size:14px;opacity:0;transform:translateY(8px);transition:opacity .3s,transform .3s;white-space:nowrap}
.cla-bexp button.on span{opacity:1;transform:none;white-space:normal}
@media (prefers-reduced-motion:reduce){.cla-bexp{transition:none}}
@media (max-width:640px){.cla-bexp{grid-template-columns:1fr!important;height:auto}.cla-bexp span{opacity:1;transform:none;white-space:normal}}`,
js:`(function(){
var g=document.querySelector('[data-bexp]');if(!g)return;
var bs=[].slice.call(g.querySelectorAll('button'));
function set(i){bs.forEach(function(b,k){b.classList.toggle('on',k===i);g.style.setProperty('--'+'abc'[k],k===i?'2fr':'1fr')})}
bs.forEach(function(b,i){b.addEventListener('mouseenter',function(){set(i)});b.addEventListener('focus',function(){set(i)});b.addEventListener('click',function(){set(i)})});
})();`});
