/* Codely UI Library — recipes part 5: NEW CATEGORIES + Heroes, Glass & Neumorphism, Pricing, Feature Grids
   New categories are registered with window.CL_CATS (app.js merges them into the category list).
   Category fields: k=key, n=name, ic=svg icon, lbl=card type label, a11y=accessibility note, kind=finder group
   (cta | layout | content | capture | trust | motion).
   Recipe shape: R({c, n, d, l, s, h, css, js, p})  — see recipes-1.js for details. */

window.CL_CATS=(window.CL_CATS||[]).concat([
 {k:'heroes',n:'Hero Sections',lbl:'HERO',kind:'layout',a11y:'Use one h1 per page. Background video must be muted with a pause option. Keep text contrast ≥ 4.5:1 over images.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="16" height="14" rx="2"/><line x1="5" y1="8" x2="12" y2="8"/><line x1="5" y1="11" x2="10" y2="11"/><rect x="5" y="13" width="4" height="2" rx="1"/></svg>'},
 {k:'glass',n:'Glass & Neumorphism',lbl:'GLASS UI',kind:'content',a11y:'Frosted panels lower contrast: test text contrast over the busiest part of the background. backdrop-filter needs a solid fallback.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="5" width="11" height="11" rx="3"/><rect x="6" y="2.5" width="11" height="11" rx="3" opacity=".5"/></svg>'},
 {k:'pricing',n:'Pricing Tables',lbl:'PRICING',kind:'trust',a11y:'Mark the recommended plan in text, not only colour. Use a real list for features and readable prices (no images).',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="5" height="12" rx="1"/><rect x="7.5" y="2" width="5" height="16" rx="1"/><rect x="13" y="4" width="5" height="12" rx="1"/></svg>'},
 {k:'features',n:'Feature Grids',lbl:'FEATURES',kind:'content',a11y:'Icons are decorative (aria-hidden). Each feature needs a heading so screen-reader users can jump between them.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="7" height="7" rx="1.5"/><rect x="11" y="2" width="7" height="7" rx="1.5"/><rect x="2" y="11" width="7" height="7" rx="1.5"/><rect x="11" y="11" width="7" height="7" rx="1.5"/></svg>'},
 {k:'testimonials',n:'Testimonials & Team',lbl:'TESTIMONIAL',kind:'trust',a11y:'Use blockquote + cite. Auto-rotating sliders need pause controls and must stop on hover/focus.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4h14v9H8l-4 3v-3H3z"/><line x1="6" y1="8" x2="14" y2="8"/></svg>'},
 {k:'faq',n:'Accordions & FAQ',lbl:'ACCORDION',kind:'content',a11y:'Use <details>/<summary> or buttons with aria-expanded and aria-controls. Panels must be reachable by keyboard.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="16" height="4" rx="1"/><rect x="2" y="9" width="16" height="8" rx="1"/><path d="M14 4.5l1 1 1-1"/></svg>'},
 {k:'tabs',n:'Tabs & Carousels',lbl:'TABS',kind:'content',a11y:'Tabs use role=tablist/tab/tabpanel with arrow-key support. Carousels need prev/next buttons and a pause control.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 7h5V4h5v3h6v10H2z"/></svg>'},
 {k:'tooltips',n:'Tooltips & Popovers',lbl:'TOOLTIP',kind:'content',a11y:'Show on focus as well as hover. Link with aria-describedby. Never put essential info only in a tooltip.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="2" width="14" height="9" rx="2"/><path d="M8 11l2 3 2-3"/><circle cx="10" cy="17" r="1"/></svg>'},
 {k:'alerts',n:'Alerts & Toasts',lbl:'ALERT',kind:'trust',a11y:'Use role=status for info and role=alert for errors. Toasts need a close button and should not disappear too fast.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 2.5a5 5 0 0 1 5 5v3l1.5 3h-13L5 10.5v-3a5 5 0 0 1 5-5z"/><path d="M8.5 16a1.5 1.5 0 0 0 3 0"/></svg>'},
 {k:'badges',n:'Badges & Chips',lbl:'BADGE',kind:'content',a11y:'Status badges need text, not only colour. Removable chips need an accessible “Remove” label.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="16" height="8" rx="4"/><circle cx="6" cy="10" r="1.2" fill="currentColor"/></svg>'},
 {k:'avatars',n:'Avatars & Profiles',lbl:'AVATAR',kind:'trust',a11y:'Avatar images need alt text with the person’s name; initials fallbacks should be aria-hidden with a visible name nearby.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="7" r="3.5"/><path d="M3.5 17a6.5 6.5 0 0 1 13 0"/></svg>'},
 {k:'cursor',n:'Cursor Effects',lbl:'CURSOR FX',kind:'motion',a11y:'Never hide the system cursor on touch devices. Disable trails for prefers-reduced-motion.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 3l11 6-5 1.5L8 16z"/><circle cx="15" cy="15" r="2" opacity=".5"/></svg>'},
 {k:'toggles',n:'Toggles & Switches',lbl:'TOGGLE',kind:'capture',a11y:'Use a real checkbox or role=switch with aria-checked. The label must say what is toggled.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="16" height="8" rx="4"/><circle cx="14" cy="10" r="2.5" fill="currentColor"/></svg>'},
 {k:'stats',n:'Counters & Stats',lbl:'STATS',kind:'trust',a11y:'Animated numbers must end on the real value in the HTML so screen readers and no-JS visitors see it.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="4" y1="16" x2="4" y2="10"/><line x1="8" y1="16" x2="8" y2="6"/><line x1="12" y1="16" x2="12" y2="8"/><line x1="16" y1="16" x2="16" y2="3"/></svg>'},
 {k:'timeline',n:'Timelines & Steps',lbl:'TIMELINE',kind:'layout',a11y:'Use an ordered list (ol) so the order is announced. Mark the current step with aria-current="step".',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="5" y1="2" x2="5" y2="18"/><circle cx="5" cy="5" r="2" fill="currentColor"/><circle cx="5" cy="12" r="2"/><line x1="9" y1="5" x2="17" y2="5"/><line x1="9" y1="12" x2="15" y2="12"/></svg>'},
 {k:'pagination',n:'Breadcrumbs & Pagination',lbl:'PAGINATION',kind:'layout',a11y:'Wrap in nav with aria-label. Mark the current page with aria-current="page".',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="7" width="4" height="6" rx="1"/><rect x="8" y="7" width="4" height="6" rx="1" fill="currentColor"/><rect x="14" y="7" width="4" height="6" rx="1"/></svg>'},
 {k:'search',n:'Search & Filters',lbl:'SEARCH',kind:'capture',a11y:'Search inputs need a label (visible or aria-label) and role=search on the wrapper. Announce result counts.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8.5" cy="8.5" r="5.5"/><line x1="12.5" y1="12.5" x2="17.5" y2="17.5"/></svg>'},
 {k:'decor',n:'CSS Art & Decor',lbl:'DECOR',kind:'motion',a11y:'Purely decorative: add aria-hidden="true" and respect prefers-reduced-motion.',
  ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 2l2 5.5L18 8l-4.5 4 1.3 6L10 15l-4.8 3 1.3-6L2 8l6-.5z"/></svg>'}
]);

/* ================= HERO SECTIONS ================= */
R({c:'heroes',n:'Glass Hero',d:'A frosted-glass content panel floating over soft colour blobs. Modern and premium.',l:'Medium',s:'.cl-ghero',p:'full',
h:`<section class="cl-ghero">
  <div class="cl-ghero-blob b1"></div><div class="cl-ghero-blob b2"></div>
  <div class="cl-ghero-card">
    <span class="cl-ghero-tag">New &middot; Version 2.0</span>
    <h1>Build pages people actually remember</h1>
    <p>Ready-to-paste sections that look custom-made, on any website builder.</p>
    <a href="#" class="cl-ghero-btn">Start Free &rarr;</a>
  </div>
</section>`,
css:`.cl-ghero{position:relative;min-height:440px;display:grid;place-items:center;overflow:hidden;background:#151719;padding:40px 20px;font-family:inherit}
.cl-ghero-blob{position:absolute;border-radius:50%;filter:blur(60px);opacity:.7}
.cl-ghero-blob.b1{width:320px;height:320px;background:#B9F36B;top:-60px;left:10%;animation:cl-ghero-f 9s ease-in-out infinite}
.cl-ghero-blob.b2{width:300px;height:300px;background:#A78BFA;bottom:-80px;right:10%;animation:cl-ghero-f 11s ease-in-out infinite reverse}
@keyframes cl-ghero-f{50%{transform:translate(40px,30px) scale(1.1)}}
.cl-ghero-card{position:relative;max-width:560px;text-align:center;padding:44px 36px;border-radius:24px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 20px 60px rgba(0,0,0,.35)}
.cl-ghero-tag{display:inline-block;font-size:12px;font-weight:600;padding:6px 12px;border-radius:999px;background:rgba(185,243,107,.15);color:#B9F36B;margin-bottom:18px}
.cl-ghero-card h1{font-size:clamp(28px,5vw,44px);line-height:1.1;color:#F5F5F0;margin:0 0 14px}
.cl-ghero-card p{color:rgba(245,245,240,.75);margin:0 0 26px;font-size:17px}
.cl-ghero-btn{display:inline-block;padding:14px 28px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
@media (prefers-reduced-motion:reduce){.cl-ghero-blob{animation:none!important}}`});

R({c:'heroes',n:'Split Hero with Image',d:'Classic two-column hero: headline and CTA on the left, image on the right. Stacks on mobile.',l:'Easy',s:'.cl-shero',p:'full',
h:`<section class="cl-shero">
  <div class="cl-shero-txt">
    <span class="cl-shero-k">For coaches &amp; creators</span>
    <h1>Launch your offer in a <em>weekend</em></h1>
    <p>Everything you need to sell online: pages, payments and email, already connected.</p>
    <div class="cl-shero-acts"><a href="#" class="cl-shero-btn">Get Started</a><a href="#" class="cl-shero-link">Watch demo &rarr;</a></div>
  </div>
  <div class="cl-shero-img"><img src="{{IMG}}" alt="Product screenshot"></div>
</section>`,
css:`.cl-shero{display:grid;grid-template-columns:1.1fr 1fr;gap:40px;align-items:center;padding:56px 6%;background:#151719}
.cl-shero-k{color:#B9F36B;font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase}
.cl-shero h1{font-size:clamp(30px,4.6vw,52px);line-height:1.08;color:#F5F5F0;margin:12px 0 16px}
.cl-shero h1 em{font-style:normal;color:#B9F36B}
.cl-shero p{color:#92999F;font-size:17px;margin:0 0 28px;max-width:460px}
.cl-shero-acts{display:flex;gap:20px;align-items:center;flex-wrap:wrap}
.cl-shero-btn{padding:14px 26px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.cl-shero-link{color:#F5F5F0;text-decoration:none;font-weight:600}
.cl-shero-img img{width:100%;border-radius:18px;display:block;box-shadow:0 30px 60px rgba(0,0,0,.4)}
@media(max-width:760px){.cl-shero{grid-template-columns:1fr;text-align:center}.cl-shero p{margin-inline:auto}.cl-shero-acts{justify-content:center}}`});

R({c:'heroes',n:'Video Background Hero',d:'Full-width hero with a muted looping background video, dark overlay and a pause button.',l:'Medium',s:'.cl-vhero',p:'full',
h:`<section class="cl-vhero">
  <video class="cl-vhero-v" autoplay muted loop playsinline poster="{{IMG}}">
    <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4">
  </video>
  <div class="cl-vhero-in">
    <h1>Feel the difference</h1>
    <p>Swap the video URL for your own clip. Keep it short, silent and under 5 MB.</p>
    <a href="#" class="cl-vhero-btn">Explore Now</a>
  </div>
  <button class="cl-vhero-pause" type="button" aria-label="Pause background video">❚❚</button>
</section>`,
css:`.cl-vhero{position:relative;min-height:460px;display:grid;place-items:center;overflow:hidden;text-align:center;color:#fff}
.cl-vhero-v{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cl-vhero::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,23,25,.4),rgba(21,23,25,.85));z-index:1}
.cl-vhero-in{position:relative;z-index:2;max-width:620px;padding:20px}
.cl-vhero h1{font-size:clamp(32px,6vw,60px);margin:0 0 12px}
.cl-vhero p{opacity:.85;margin:0 0 26px}
.cl-vhero-btn{display:inline-block;padding:14px 30px;border-radius:999px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.cl-vhero-pause{position:absolute;z-index:2;right:16px;bottom:16px;width:40px;height:40px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:rgba(0,0,0,.4);color:#fff;cursor:pointer}`,
js:`(function(){document.querySelectorAll('.cl-vhero').forEach(function(h){var v=h.querySelector('video'),b=h.querySelector('.cl-vhero-pause');
b.addEventListener('click',function(){if(v.paused){v.play();b.textContent='❚❚';b.setAttribute('aria-label','Pause background video')}else{v.pause();b.textContent='▶';b.setAttribute('aria-label','Play background video')}});});})();`});

R({c:'heroes',n:'Animated Gradient Hero',d:'Headline over a slowly shifting brand gradient. Zero images, loads instantly.',l:'Easy',s:'.cl-agh',p:'full',
h:`<section class="cl-agh"><div><h1>Design better.<br>Build faster.</h1><p>One line of code, endless possibilities.</p><a href="#" class="cl-agh-btn">Try it free</a></div></section>`,
css:`.cl-agh{min-height:420px;display:grid;place-items:center;text-align:center;padding:40px 20px;background:linear-gradient(120deg,#151719,#2a3a1a,#B9F36B,#A78BFA,#151719);background-size:400% 400%;animation:cl-agh 14s ease infinite}
@keyframes cl-agh{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
.cl-agh h1{font-size:clamp(34px,6vw,64px);line-height:1.05;color:#fff;margin:0 0 14px;text-shadow:0 4px 30px rgba(0,0,0,.35)}
.cl-agh p{color:rgba(255,255,255,.85);margin:0 0 26px;font-size:18px}
.cl-agh-btn{display:inline-block;padding:14px 30px;border-radius:10px;background:#151719;color:#B9F36B;font-weight:700;text-decoration:none}
@media (prefers-reduced-motion:reduce){.cl-agh{animation:none}}`});

R({c:'heroes',n:'Parallax Layers Hero',d:'Three layers move at different speeds as the mouse moves, giving real depth.',l:'Advanced',s:'.cl-plx',p:'full',
h:`<section class="cl-plx">
  <div class="cl-plx-l l1" data-depth="10"></div>
  <div class="cl-plx-l l2" data-depth="25"></div>
  <div class="cl-plx-l l3" data-depth="45"></div>
  <div class="cl-plx-c"><h1>Depth you can feel</h1><p>Move your mouse around.</p></div>
</section>`,
css:`.cl-plx{position:relative;height:440px;overflow:hidden;background:radial-gradient(circle at 50% 120%,#2B3136,#151719);display:grid;place-items:center}
.cl-plx-l{position:absolute;inset:-40px;pointer-events:none;transition:transform .15s linear}
.cl-plx-l.l1{background:radial-gradient(circle at 20% 30%,rgba(167,139,250,.35) 0 60px,transparent 61px),radial-gradient(circle at 80% 70%,rgba(167,139,250,.25) 0 90px,transparent 91px)}
.cl-plx-l.l2{background:radial-gradient(circle at 70% 25%,rgba(185,243,107,.35) 0 30px,transparent 31px),radial-gradient(circle at 30% 75%,rgba(185,243,107,.3) 0 45px,transparent 46px)}
.cl-plx-l.l3{background:radial-gradient(circle at 85% 40%,#B9F36B 0 8px,transparent 9px),radial-gradient(circle at 15% 55%,#A78BFA 0 10px,transparent 11px),radial-gradient(circle at 55% 85%,#fff 0 5px,transparent 6px)}
.cl-plx-c{position:relative;text-align:center;color:#F5F5F0}
.cl-plx-c h1{font-size:clamp(30px,5vw,54px);margin:0 0 8px}
.cl-plx-c p{color:#92999F;margin:0}
@media (prefers-reduced-motion:reduce){.cl-plx,.cl-plx *,.cl-plx::before,.cl-plx::after,.cl-plx *::before,.cl-plx *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-plx').forEach(function(s){var ls=s.querySelectorAll('.cl-plx-l');
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
s.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
ls.forEach(function(l){var d=+l.dataset.depth;l.style.transform='translate('+(-x*d)+'px,'+(-y*d)+'px)'})});
s.addEventListener('mouseleave',function(){ls.forEach(function(l){l.style.transform=''})});});})();`});

R({c:'heroes',n:'Typewriter Hero',d:'Hero headline that types and deletes a rotating list of words.',l:'Medium',s:'.cl-twh',p:'full',
h:`<section class="cl-twh"><h1>Codely helps you build <span class="cl-twh-w" data-words="landing pages,sales funnels,opt-in forms,online stores"></span><span class="cl-twh-c">|</span></h1><p>Copy, paste, publish. It is that simple.</p></section>`,
css:`.cl-twh{min-height:360px;display:grid;place-content:center;text-align:center;padding:40px 20px;background:#151719}
.cl-twh h1{font-size:clamp(28px,5vw,52px);color:#F5F5F0;margin:0 0 12px;line-height:1.15}
.cl-twh-w{color:#B9F36B}
.cl-twh-c{color:#B9F36B;animation:cl-twh-b .8s step-end infinite;font-weight:300}
@keyframes cl-twh-b{50%{opacity:0}}
.cl-twh p{color:#92999F;margin:0}`,
js:`(function(){document.querySelectorAll('.cl-twh-w').forEach(function(el){var w=el.dataset.words.split(','),i=0,j=0,del=false;
function tick(){var cur=w[i];el.textContent=cur.slice(0,j);
if(!del&&j<cur.length){j++;setTimeout(tick,90)}else if(!del){del=true;setTimeout(tick,1400)}else if(j>0){j--;setTimeout(tick,45)}else{del=false;i=(i+1)%w.length;setTimeout(tick,300)}}tick();});})();`});

R({c:'heroes',n:'Grid Spotlight Hero',d:'A dotted grid background with a glowing spotlight that follows the cursor.',l:'Medium',s:'.cl-gsh',p:'full',
h:`<section class="cl-gsh"><div class="cl-gsh-in"><span>Developer-friendly</span><h1>Ship polished UI in minutes</h1><a href="#">Browse components</a></div></section>`,
css:`.cl-gsh{--x:50%;--y:40%;position:relative;min-height:420px;display:grid;place-items:center;text-align:center;background:#151719;overflow:hidden}
.cl-gsh::before{content:"";position:absolute;inset:0;background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px);background-size:22px 22px}
.cl-gsh::after{content:"";position:absolute;inset:0;background:radial-gradient(300px circle at var(--x) var(--y),rgba(185,243,107,.22),transparent 70%)}
.cl-gsh-in{position:relative;z-index:1;padding:20px}
.cl-gsh-in span{color:#A78BFA;font-weight:600;font-size:14px}
.cl-gsh-in h1{color:#F5F5F0;font-size:clamp(30px,5vw,56px);margin:10px 0 24px}
.cl-gsh-in a{display:inline-block;padding:13px 26px;border:1px solid #B9F36B;color:#B9F36B;border-radius:10px;text-decoration:none;font-weight:600}`,
js:`(function(){document.querySelectorAll('.cl-gsh').forEach(function(s){s.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect();s.style.setProperty('--x',(e.clientX-r.left)+'px');s.style.setProperty('--y',(e.clientY-r.top)+'px')})});})();`});

R({c:'heroes',n:'Centered Badge Hero',d:'Minimal centred hero with announcement badge, two CTAs and trust line.',l:'Easy',s:'.cl-cbh',p:'full',
h:`<section class="cl-cbh">
  <a href="#" class="cl-cbh-badge"><b>New</b> AI page builder is live &rarr;</a>
  <h1>The fastest way to a page that converts</h1>
  <p>Join 12,000+ creators building with ready-made sections.</p>
  <div class="cl-cbh-acts"><a href="#" class="pri">Start for free</a><a href="#" class="sec">Book a demo</a></div>
  <small>No credit card required &middot; Cancel anytime</small>
</section>`,
css:`.cl-cbh{text-align:center;padding:70px 20px;background:#151719;color:#F5F5F0}
.cl-cbh-badge{display:inline-flex;gap:8px;align-items:center;padding:5px 14px 5px 5px;border-radius:999px;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;font-size:14px;margin-bottom:22px}
.cl-cbh-badge b{background:#B9F36B;color:#151719;border-radius:999px;padding:3px 10px;font-size:12px}
.cl-cbh h1{font-size:clamp(30px,5vw,56px);max-width:760px;margin:0 auto 16px;line-height:1.08}
.cl-cbh p{color:#92999F;font-size:18px;margin:0 0 28px}
.cl-cbh-acts{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:16px}
.cl-cbh-acts a{padding:14px 26px;border-radius:10px;font-weight:700;text-decoration:none}
.cl-cbh-acts .pri{background:#B9F36B;color:#151719}.cl-cbh-acts .sec{background:#22272B;color:#F5F5F0;border:1px solid #343A3F}
.cl-cbh small{color:#92999F}`});

R({c:'heroes',n:'Aurora Hero',d:'Northern-lights style ribbons drifting behind the headline.',l:'Medium',s:'.cl-aur',p:'full',
h:`<section class="cl-aur"><div class="cl-aur-bg"><i></i><i></i><i></i></div><div class="cl-aur-in"><h1>Make it glow</h1><p>Aurora backgrounds for launches and announcements.</p></div></section>`,
css:`.cl-aur{position:relative;min-height:420px;display:grid;place-items:center;background:#0e1012;overflow:hidden;text-align:center}
.cl-aur-bg i{position:absolute;width:140%;height:180px;left:-20%;border-radius:50%;filter:blur(50px);opacity:.55;mix-blend-mode:screen}
.cl-aur-bg i:nth-child(1){top:10%;background:#B9F36B;animation:cl-aur 12s ease-in-out infinite}
.cl-aur-bg i:nth-child(2){top:35%;background:#A78BFA;animation:cl-aur 15s ease-in-out infinite reverse}
.cl-aur-bg i:nth-child(3){top:60%;background:#3ee6c4;animation:cl-aur 18s ease-in-out infinite}
@keyframes cl-aur{0%,100%{transform:rotate(-8deg) translateX(-6%)}50%{transform:rotate(6deg) translateX(6%)}}
.cl-aur-in{position:relative;color:#fff;padding:20px}
.cl-aur-in h1{font-size:clamp(36px,7vw,72px);margin:0 0 10px}
.cl-aur-in p{opacity:.8;margin:0}
@media (prefers-reduced-motion:reduce){.cl-aur-bg i{animation:none}}`});

R({c:'heroes',n:'Hero with Email Capture',d:'Lead-gen hero with an inline email field and button, ideal for opt-in pages.',l:'Easy',s:'.cl-ehero',p:'full',
h:`<section class="cl-ehero"><h1>Get the free 5-day course</h1><p>One short lesson in your inbox every morning.</p>
<form class="cl-ehero-f" onsubmit="event.preventDefault();this.innerHTML='<b>✓ Check your inbox!</b>'">
<label for="cl-ehero-e" class="cl-sr">Email address</label><input id="cl-ehero-e" type="email" placeholder="you@email.com" required><button>Send it to me</button></form>
<small>Unsubscribe anytime. No spam.</small></section>`,
css:`.cl-ehero{text-align:center;padding:64px 20px;background:linear-gradient(180deg,#22272B,#151719);color:#F5F5F0}
.cl-ehero h1{font-size:clamp(28px,5vw,48px);margin:0 0 10px}
.cl-ehero p{color:#92999F;margin:0 0 26px}
.cl-ehero-f{display:flex;gap:8px;max-width:460px;margin:0 auto 12px;padding:6px;background:#151719;border:1px solid #343A3F;border-radius:14px}
.cl-ehero-f input{flex:1;min-width:0;background:none;border:0;color:#F5F5F0;padding:0 12px;font:inherit;outline:none}
.cl-ehero-f button{padding:12px 20px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;cursor:pointer;font:inherit;font-weight:700}
.cl-ehero-f b{color:#B9F36B;padding:10px;margin:auto}
.cl-ehero small{color:#92999F}
.cl-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}`});

/* ================= GLASS & NEUMORPHISM ================= */
R({c:'glass',n:'Frosted Glass Plan Card',d:'Frosted translucent card with blur, subtle border and soft shadow.',l:'Easy',s:'.cl-glc',
h:`<div class="cl-glc-bg"><div class="cl-glc"><h3>Pro Plan</h3><p>Everything you need to grow, in one place.</p><a href="#">Upgrade</a></div></div>`,
css:`.cl-glc-bg{padding:50px;border-radius:20px;background:radial-gradient(circle at 20% 20%,#B9F36B 0 70px,transparent 71px),radial-gradient(circle at 85% 80%,#A78BFA 0 90px,transparent 91px),#151719}
.cl-glc{width:280px;padding:28px;border-radius:20px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 8px 32px rgba(0,0,0,.3);color:#F5F5F0}
.cl-glc h3{margin:0 0 8px;font-size:22px}.cl-glc p{margin:0 0 18px;opacity:.8}
.cl-glc a{display:inline-block;padding:10px 18px;border-radius:10px;background:rgba(255,255,255,.15);color:#fff;text-decoration:none;font-weight:600;border:1px solid rgba(255,255,255,.25)}
@media(max-width:480px){.cl-glc-bg{padding:28px 20px}.cl-glc{width:auto;max-width:100%}.cl-glc,.cl-glc *{box-sizing:border-box}}`});

R({c:'glass',n:'Glass Navbar',d:'Sticky translucent navbar that blurs the content scrolling underneath.',l:'Easy',s:'.cl-gnav',p:'full',
h:`<div class="cl-gnav-wrap"><nav class="cl-gnav"><b>codely<span>_</span></b><div><a href="#">Features</a><a href="#">Pricing</a><a href="#">Docs</a></div><a href="#" class="cl-gnav-cta">Sign up</a></nav>
<div class="cl-gnav-demo">Scroll me &darr; The bar stays on top and blurs what passes under it.</div></div>`,
css:`.cl-gnav-wrap{height:380px;overflow:auto;background:linear-gradient(160deg,#A78BFA,#151719 40%,#B9F36B 120%)}
.cl-gnav{position:sticky;top:12px;margin:12px;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 18px;border-radius:14px;background:rgba(21,23,25,.45);border:1px solid rgba(255,255,255,.12);backdrop-filter:blur(14px) saturate(160%);-webkit-backdrop-filter:blur(14px) saturate(160%);color:#F5F5F0;z-index:5}
.cl-gnav b span{color:#B9F36B}
.cl-gnav div{display:flex;gap:18px}.cl-gnav div a{color:#F5F5F0;text-decoration:none;font-size:14px;opacity:.85}
.cl-gnav-cta{padding:8px 16px;border-radius:999px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none;font-size:14px}
.cl-gnav-demo{height:900px;padding:60px 24px;color:#fff;font-size:28px;font-weight:700}
@media(max-width:600px){.cl-gnav div{display:none}}`});

R({c:'glass',n:'Neumorphic Button',d:'Soft extruded button that presses in when clicked. Works best on mid-tone backgrounds.',l:'Easy',s:'.cl-neub',
h:`<div class="cl-neu-bg"><button class="cl-neub">Press me</button></div>`,
css:`.cl-neu-bg{padding:50px;background:#22272B;border-radius:20px}
.cl-neub{padding:16px 34px;border:0;border-radius:14px;background:#22272B;color:#B9F36B;font:inherit;font-weight:700;cursor:pointer;box-shadow:6px 6px 14px #16191c,-6px -6px 14px #2e353a;transition:box-shadow .2s}
.cl-neub:active{box-shadow:inset 6px 6px 12px #16191c,inset -6px -6px 12px #2e353a}
@media (prefers-reduced-motion:reduce){.cl-neub,.cl-neub *,.cl-neub::before,.cl-neub::after,.cl-neub *::before,.cl-neub *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'glass',n:'Neumorphic Card',d:'Soft UI stat card with raised edges and an inset progress track.',l:'Medium',s:'.cl-neuc',
h:`<div class="cl-neu-bg2"><div class="cl-neuc"><small>Weekly goal</small><b>72%</b><div class="cl-neuc-t"><i style="width:72%"></i></div></div></div>`,
css:`.cl-neu-bg2{padding:50px;background:#22272B;border-radius:20px}
.cl-neuc{width:240px;padding:26px;border-radius:20px;background:#22272B;color:#F5F5F0;box-shadow:9px 9px 18px #16191c,-9px -9px 18px #2e353a}
.cl-neuc small{color:#92999F}.cl-neuc b{display:block;font-size:40px;margin:6px 0 16px}
.cl-neuc-t{height:12px;border-radius:999px;box-shadow:inset 3px 3px 6px #16191c,inset -3px -3px 6px #2e353a;overflow:hidden}
.cl-neuc-t i{display:block;height:100%;border-radius:999px;background:#B9F36B}`});

R({c:'glass',n:'Neumorphic Toggle',d:'A soft UI on/off switch built on a real checkbox.',l:'Easy',s:'.cl-neut',
h:`<div class="cl-neu-bg"><label class="cl-neut"><input type="checkbox" checked><span></span><em>Notifications</em></label></div>`,
css:`.cl-neut{display:flex;align-items:center;gap:14px;cursor:pointer;color:#F5F5F0}
.cl-neut input{position:absolute;opacity:0}
.cl-neut span{position:relative;width:64px;height:32px;border-radius:999px;background:#22272B;box-shadow:inset 4px 4px 8px #16191c,inset -4px -4px 8px #2e353a}
.cl-neut span::after{content:"";position:absolute;top:4px;left:4px;width:24px;height:24px;border-radius:50%;background:#92999F;box-shadow:3px 3px 6px #16191c;transition:.25s}
.cl-neut input:checked+span::after{left:36px;background:#B9F36B}
.cl-neut input:focus-visible+span{outline:2px solid #B9F36B;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.cl-neut,.cl-neut *,.cl-neut::before,.cl-neut::after,.cl-neut *::before,.cl-neut *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'glass',n:'Glass Login Panel',d:'Frosted sign-in form over a colourful background.',l:'Medium',s:'.cl-glog',
h:`<div class="cl-glog-bg"><form class="cl-glog" onsubmit="event.preventDefault()"><h3>Welcome back</h3>
<label>Email<input type="email" placeholder="you@email.com"></label><label>Password<input type="password" placeholder="••••••••"></label>
<button>Sign in</button><small>No account? <a href="#">Create one</a></small></form></div>`,
css:`.cl-glog-bg{padding:40px;border-radius:20px;background:radial-gradient(circle at 10% 10%,#A78BFA,transparent 45%),radial-gradient(circle at 90% 90%,#B9F36B,transparent 45%),#151719}
.cl-glog{width:300px;display:grid;gap:14px;padding:30px;border-radius:20px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);color:#fff}
.cl-glog h3{margin:0 0 4px;font-size:22px}
.cl-glog label{display:grid;gap:6px;font-size:13px;opacity:.9}
.cl-glog input{padding:11px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.2);color:#fff;font:inherit}
.cl-glog input:focus{outline:none;border-color:#B9F36B}
.cl-glog button{padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;font:inherit;font-weight:700;cursor:pointer}
.cl-glog small{text-align:center;opacity:.8}.cl-glog a{color:#B9F36B}
@media(max-width:480px){.cl-glog{max-width:100%}.cl-glog,.cl-glog *{box-sizing:border-box}}`});

R({c:'glass',n:'Frosted Stat Tiles',d:'Row of glass tiles with numbers, great over hero images.',l:'Easy',s:'.cl-gst',
h:`<div class="cl-gst-bg"><div class="cl-gst"><div><b>12k+</b><span>Customers</span></div><div><b>4.9★</b><span>Rating</span></div><div><b>99.9%</b><span>Uptime</span></div></div></div>`,
css:`.cl-gst-bg{padding:40px 24px;border-radius:20px;background:linear-gradient(135deg,#A78BFA,#151719 55%,#B9F36B)}
.cl-gst{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}
.cl-gst div{min-width:130px;padding:20px;text-align:center;border-radius:16px;background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#fff}
.cl-gst b{display:block;font-size:28px}.cl-gst span{font-size:13px;opacity:.8}`});

R({c:'glass',n:'Glass Icon Dock',d:'macOS-style frosted dock where icons magnify on hover.',l:'Medium',s:'.cl-dock',
h:`<div class="cl-dock-bg"><nav class="cl-dock" aria-label="Quick links"><a href="#" aria-label="Home">🏠</a><a href="#" aria-label="Search">🔍</a><a href="#" aria-label="Messages">💬</a><a href="#" aria-label="Music">🎵</a><a href="#" aria-label="Settings">⚙️</a></nav></div>`,
css:`.cl-dock-bg{padding:90px 30px 30px;border-radius:20px;background:linear-gradient(135deg,#2B3136,#151719);display:flex;justify-content:center}
.cl-dock{display:flex;align-items:flex-end;gap:10px;padding:10px 14px;border-radius:20px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
.cl-dock a{display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:rgba(255,255,255,.1);font-size:24px;text-decoration:none;transition:transform .2s;transform-origin:bottom}
.cl-dock a:hover,.cl-dock a:focus-visible{transform:scale(1.45);outline:none}
.cl-dock a:hover+a,.cl-dock a:has(+a:hover){transform:scale(1.2)}
@media (prefers-reduced-motion:reduce){.cl-dock,.cl-dock *,.cl-dock::before,.cl-dock::after,.cl-dock *::before,.cl-dock *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
/* a11y: contrast and focus */.cl-dock :focus-visible{outline:2px solid #B9F36B;outline-offset:2px}`});

/* ================= PRICING ================= */
R({c:'pricing',n:'Three-Tier Pricing Table',d:'Classic Basic / Pro / Agency pricing with a highlighted “most popular” plan.',l:'Medium',s:'.cl-pt3',p:'full',
h:`<section class="cl-pt3">
 <div class="cl-pt3-p"><h3>Starter</h3><div class="cl-pt3-pr">$19<small>/mo</small></div><ul><li>1 website</li><li>50 recipes</li><li>Email support</li></ul><a href="#">Choose Starter</a></div>
 <div class="cl-pt3-p hot"><span class="cl-pt3-tag">Most popular</span><h3>Pro</h3><div class="cl-pt3-pr">$49<small>/mo</small></div><ul><li>10 websites</li><li>All recipes</li><li>AI assistant</li><li>Priority support</li></ul><a href="#">Choose Pro</a></div>
 <div class="cl-pt3-p"><h3>Agency</h3><div class="cl-pt3-pr">$99<small>/mo</small></div><ul><li>Unlimited sites</li><li>White-label</li><li>Team seats</li></ul><a href="#">Choose Agency</a></div>
</section>`,
css:`.cl-pt3{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:18px;padding:40px 5%;background:#151719;align-items:center}
.cl-pt3-p{position:relative;padding:30px 24px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.cl-pt3-p.hot{border-color:#B9F36B;box-shadow:0 0 0 1px #B9F36B,0 20px 50px rgba(185,243,107,.15);transform:scale(1.04)}
.cl-pt3-tag{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:#B9F36B;color:#151719;font-size:12px;font-weight:700;padding:4px 12px;border-radius:999px;white-space:nowrap}
.cl-pt3-p h3{margin:0 0 8px;font-size:18px;color:#92999F}
.cl-pt3-pr{font-size:42px;font-weight:800;margin-bottom:16px}.cl-pt3-pr small{font-size:15px;color:#92999F;font-weight:500}
.cl-pt3-p ul{list-style:none;padding:0;margin:0 0 22px;display:grid;gap:8px}
.cl-pt3-p li::before{content:"✓";color:#B9F36B;margin-right:8px;font-weight:700}
.cl-pt3-p a{display:block;text-align:center;padding:12px;border-radius:10px;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;font-weight:600}
.cl-pt3-p.hot a{background:#B9F36B;color:#151719;border-color:#B9F36B}
@media(max-width:700px){.cl-pt3-p.hot{transform:none}}`});

R({c:'pricing',n:'Monthly / Yearly Pricing Toggle',d:'Switch that flips all prices between monthly and yearly billing, with a savings badge.',l:'Medium',s:'.cl-ptg',
h:`<div class="cl-ptg">
 <div class="cl-ptg-sw" role="group" aria-label="Billing period"><button class="on" data-b="m">Monthly</button><button data-b="y">Yearly <i>-20%</i></button></div>
 <div class="cl-ptg-cards">
  <div class="cl-ptg-c"><h4>Basic</h4><b data-m="$15" data-y="$12">$15</b><small>per month</small></div>
  <div class="cl-ptg-c"><h4>Plus</h4><b data-m="$39" data-y="$31">$39</b><small>per month</small></div>
 </div>
</div>`,
css:`.cl-ptg{text-align:center;color:#F5F5F0}
.cl-ptg-sw{display:inline-flex;padding:4px;border-radius:999px;background:#22272B;border:1px solid #343A3F;margin-bottom:22px}
.cl-ptg-sw button{border:0;background:none;color:#92999F;padding:9px 18px;border-radius:999px;font:inherit;font-weight:600;cursor:pointer}
.cl-ptg-sw button.on{background:#B9F36B;color:#151719}
.cl-ptg-sw i{font-style:normal;font-size:11px;background:rgba(167,139,250,.25);color:#A78BFA;padding:2px 6px;border-radius:999px;margin-left:4px}
.cl-ptg-sw button.on i{background:#151719}
.cl-ptg-cards{display:flex;gap:14px;justify-content:center;flex-wrap:wrap}
.cl-ptg-c{width:180px;padding:22px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.cl-ptg-c h4{margin:0 0 6px;color:#92999F}.cl-ptg-c b{display:block;font-size:38px;transition:opacity .2s}.cl-ptg-c small{color:#92999F}
@media (prefers-reduced-motion:reduce){.cl-ptg,.cl-ptg *,.cl-ptg::before,.cl-ptg::after,.cl-ptg *::before,.cl-ptg *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-ptg').forEach(function(w){w.querySelectorAll('.cl-ptg-sw button').forEach(function(btn){btn.addEventListener('click',function(){
w.querySelectorAll('.cl-ptg-sw button').forEach(function(x){x.classList.toggle('on',x===btn)});var k=btn.dataset.b;
w.querySelectorAll('[data-m]').forEach(function(p){p.style.opacity=0;setTimeout(function(){p.textContent=p.dataset[k];p.style.opacity=1},150)});
w.querySelectorAll('.cl-ptg-c small').forEach(function(s){s.textContent=k==='y'?'per month, billed yearly':'per month'})})})});})();`});

R({c:'pricing',n:'Single Offer Price Card',d:'One-product price box with crossed-out price, bonus list and guarantee. Built for sales pages.',l:'Easy',s:'.cl-poc',
h:`<div class="cl-poc"><span class="cl-poc-k">Today only</span><h3>The Complete Bundle</h3>
<div class="cl-poc-pr"><s>$297</s> <b>$97</b></div><ul><li>Full course (42 lessons)</li><li>Templates pack</li><li>Private community</li><li>Bonus: 1:1 audit call</li></ul>
<a href="#">Get Instant Access</a><small>🔒 Secure checkout &middot; 30-day money-back guarantee</small></div>`,
css:`.cl-poc{width:340px;max-width:100%;padding:30px;border-radius:20px;background:#22272B;border:2px dashed #B9F36B;color:#F5F5F0;text-align:center}
.cl-poc-k{display:inline-block;background:#FF7777;color:#fff;font-size:12px;font-weight:700;padding:4px 12px;border-radius:999px;text-transform:uppercase;letter-spacing:.05em}
.cl-poc h3{margin:14px 0 6px;font-size:22px}
.cl-poc-pr s{color:#92999F;font-size:22px}.cl-poc-pr b{font-size:48px;color:#B9F36B}
.cl-poc ul{text-align:left;list-style:none;padding:0;margin:16px 0 22px;display:grid;gap:8px}
.cl-poc li::before{content:"✔";color:#B9F36B;margin-right:10px}
.cl-poc a{display:block;padding:16px;border-radius:12px;background:#B9F36B;color:#151719;font-weight:800;text-decoration:none;font-size:17px;margin-bottom:12px}
.cl-poc small{color:#92999F;font-size:12px}
@media(max-width:480px){.cl-poc{max-width:100%}.cl-poc,.cl-poc *{box-sizing:border-box}}
/* a11y: contrast and focus */.cl-poc .cl-poc-k{color:#ffffff}
/* a11y: contrast and focus */.cl-poc .cl-poc-k{color:#151719}`});

R({c:'pricing',n:'Pricing Comparison Table',d:'Feature-by-feature comparison table with check and cross icons. Scrolls on mobile.',l:'Medium',s:'.cl-pcmp',
h:`<div class="cl-pcmp"><table><thead><tr><th>Feature</th><th>Free</th><th class="hot">Pro</th><th>Team</th></tr></thead>
<tbody><tr><td>Recipes</td><td>25</td><td class="hot">All</td><td>All</td></tr><tr><td>AI assistant</td><td class="no">✕</td><td class="hot yes">✓</td><td class="yes">✓</td></tr>
<tr><td>Brand kit</td><td class="no">✕</td><td class="hot yes">✓</td><td class="yes">✓</td></tr><tr><td>Team seats</td><td>1</td><td class="hot">1</td><td>10</td></tr>
<tr><td>Price</td><td>$0</td><td class="hot"><b>$29</b></td><td>$79</td></tr></tbody></table></div>`,
css:`.cl-pcmp{max-width:100%;overflow-x:auto;border-radius:16px;border:1px solid #343A3F}
.cl-pcmp table{border-collapse:collapse;min-width:460px;width:100%;color:#F5F5F0;background:#22272B}
.cl-pcmp th,.cl-pcmp td{padding:13px 16px;text-align:center;border-bottom:1px solid #343A3F}
.cl-pcmp th:first-child,.cl-pcmp td:first-child{text-align:left;color:#92999F}
.cl-pcmp thead th{background:#151719;font-size:14px}
.cl-pcmp .hot{background:rgba(185,243,107,.08)}.cl-pcmp thead .hot{color:#B9F36B}
.cl-pcmp .yes{color:#B9F36B;font-weight:700}.cl-pcmp .no{color:#FF7777}
.cl-pcmp tr:last-child td{border-bottom:0}`});

R({c:'pricing',n:'Glass Pricing Card',d:'Frosted pricing card with gradient border glow.',l:'Medium',s:'.cl-gpc',
h:`<div class="cl-gpc-bg"><div class="cl-gpc"><h4>Creator</h4><b>$29<small>/mo</small></b><p>For solo creators who want to look like an agency.</p><a href="#">Start 7-day trial</a></div></div>`,
css:`.cl-gpc-bg{padding:40px;border-radius:20px;background:radial-gradient(circle at 30% 20%,rgba(167,139,250,.6),transparent 50%),radial-gradient(circle at 70% 90%,rgba(185,243,107,.5),transparent 50%),#151719}
.cl-gpc{position:relative;width:270px;padding:28px;border-radius:20px;background:rgba(21,23,25,.5);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);color:#F5F5F0}
.cl-gpc::before{content:"";position:absolute;inset:0;border-radius:20px;padding:1px;background:linear-gradient(135deg,#B9F36B,transparent 40%,#A78BFA);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;pointer-events:none}
.cl-gpc h4{margin:0;color:#B9F36B}.cl-gpc b{display:block;font-size:44px;margin:8px 0}.cl-gpc small{font-size:15px;color:#92999F}
.cl-gpc p{color:#92999F;margin:0 0 20px}
.cl-gpc a{display:block;text-align:center;padding:12px;border-radius:10px;background:#F5F5F0;color:#151719;font-weight:700;text-decoration:none}`});

R({c:'pricing',n:'Pricing Slider Calculator',d:'Drag a slider to choose seats or contacts and see the price update live.',l:'Advanced',s:'.cl-psl',
h:`<div class="cl-psl"><label for="cl-psl-r">How many contacts?</label><output id="cl-psl-o">2,500 contacts</output>
<input id="cl-psl-r" type="range" min="500" max="50000" step="500" value="2500"><div class="cl-psl-pr"><b id="cl-psl-p">$25</b>/month</div></div>`,
css:`.cl-psl{width:360px;max-width:100%;padding:28px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;display:grid;gap:12px}
.cl-psl label{color:#92999F;font-size:14px}.cl-psl output{font-size:22px;font-weight:700}
.cl-psl input{accent-color:#B9F36B;width:100%}
.cl-psl-pr{color:#92999F}.cl-psl-pr b{font-size:40px;color:#B9F36B}
@media(max-width:480px){.cl-psl{max-width:100%}.cl-psl,.cl-psl *{box-sizing:border-box}}`,
js:`(function(){var r=document.getElementById('cl-psl-r'),o=document.getElementById('cl-psl-o'),p=document.getElementById('cl-psl-p');if(!r)return;
function up(){var v=+r.value;o.textContent=v.toLocaleString()+' contacts';p.textContent='$'+Math.round(9+v*0.0065)}r.addEventListener('input',up);up();})();`});

R({c:'pricing',n:'Horizontal Plan Picker',d:'Radio-button plan selector cards, perfect for checkout pages.',l:'Easy',s:'.cl-hpp',
h:`<fieldset class="cl-hpp"><legend>Choose your plan</legend>
<label><input type="radio" name="cl-hpp" checked><span><b>1 month</b><em>$29</em></span></label>
<label><input type="radio" name="cl-hpp"><span><b>6 months</b><em>$139</em><i>Save 20%</i></span></label>
<label><input type="radio" name="cl-hpp"><span><b>12 months</b><em>$229</em><i>Best value</i></span></label></fieldset>`,
css:`.cl-hpp{border:0;padding:0;margin:0;display:grid;gap:10px;width:340px;max-width:100%;color:#F5F5F0}
.cl-hpp legend{font-weight:700;margin-bottom:10px}
.cl-hpp input{position:absolute;opacity:0}
.cl-hpp span{display:flex;align-items:center;gap:10px;padding:16px 18px;border-radius:14px;border:2px solid #343A3F;background:#22272B;cursor:pointer;transition:.2s}
.cl-hpp b{flex:1}.cl-hpp em{font-style:normal;font-weight:700}
.cl-hpp i{font-style:normal;font-size:11px;font-weight:700;background:#A78BFA;color:#151719;padding:3px 8px;border-radius:999px}
.cl-hpp input:checked+span{border-color:#B9F36B;background:rgba(185,243,107,.08)}
.cl-hpp input:focus-visible+span{outline:2px solid #B9F36B;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cl-hpp,.cl-hpp *,.cl-hpp::before,.cl-hpp::after,.cl-hpp *::before,.cl-hpp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ================= FEATURE GRIDS ================= */
R({c:'features',n:'Icon Feature Grid',d:'Six features in a responsive grid, each with icon, title and short text.',l:'Easy',s:'.cl-fg',p:'full',
h:`<section class="cl-fg">
<div><i aria-hidden="true">⚡</i><h4>Lightning fast</h4><p>Pure CSS, no heavy libraries.</p></div>
<div><i aria-hidden="true">🎨</i><h4>On brand</h4><p>Swap one colour, everything updates.</p></div>
<div><i aria-hidden="true">📱</i><h4>Mobile ready</h4><p>Looks great on every screen.</p></div>
<div><i aria-hidden="true">🔌</i><h4>Any builder</h4><p>Systeme, GHL, WordPress and more.</p></div>
<div><i aria-hidden="true">♿</i><h4>Accessible</h4><p>Keyboard and screen-reader friendly.</p></div>
<div><i aria-hidden="true">🤖</i><h4>AI help</h4><p>Ask Codely when you get stuck.</p></div></section>`,
css:`.cl-fg{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;padding:40px 5%;background:#151719;color:#F5F5F0}
.cl-fg>div{padding:24px;border-radius:16px;background:#22272B;border:1px solid #343A3F;transition:border-color .2s,transform .2s}
.cl-fg>div:hover{border-color:#B9F36B;transform:translateY(-3px)}
.cl-fg i{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:rgba(185,243,107,.12);font-style:normal;font-size:20px;margin-bottom:14px}
.cl-fg h4{margin:0 0 6px;font-size:17px}.cl-fg p{margin:0;color:#92999F;font-size:14px}
@media (prefers-reduced-motion:reduce){.cl-fg,.cl-fg *,.cl-fg::before,.cl-fg::after,.cl-fg *::before,.cl-fg *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'features',n:'Bento Grid',d:'Modern asymmetric “bento box” feature layout with mixed tile sizes.',l:'Medium',s:'.cl-bento',p:'full',
h:`<section class="cl-bento">
<div class="t big"><h3>All-in-one builder</h3><p>Pages, funnels, email and checkout in one tool.</p></div>
<div class="t acc"><b>300+</b><span>recipes</span></div>
<div class="t"><h4>Analytics</h4><p>See what converts.</p></div>
<div class="t wide"><h4>Works with every platform</h4><p>Paste into Systeme.io, HighLevel, WordPress, Wix, Shopify…</p></div>
<div class="t vio"><h4>AI copy</h4><p>Headlines in seconds.</p></div></section>`,
css:`.cl-bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:140px;gap:14px;padding:30px 5%;background:#151719;color:#F5F5F0}
.cl-bento .t{padding:22px;border-radius:20px;background:#22272B;border:1px solid #343A3F;overflow:hidden}
.cl-bento .big{grid-column:span 2;grid-row:span 2;background:linear-gradient(140deg,#22272B 50%,rgba(185,243,107,.25))}
.cl-bento .wide{grid-column:span 2}
.cl-bento .acc{background:#B9F36B;color:#151719;display:grid;place-content:center;text-align:center}.cl-bento .acc b{font-size:44px;line-height:1}
.cl-bento .vio{background:#A78BFA;color:#151719}.cl-bento .vio p{color:#151719;opacity:.8}
.cl-bento h3{font-size:26px;margin:0 0 8px}.cl-bento h4{margin:0 0 6px}.cl-bento p{margin:0;color:#92999F;font-size:14px}
@media(max-width:700px){.cl-bento{grid-template-columns:1fr 1fr}.cl-bento .big,.cl-bento .wide{grid-column:span 2}}`});

R({c:'features',n:'Alternating Feature Rows',d:'Image and text rows that zig-zag left and right. Classic sales-page layout.',l:'Easy',s:'.cl-zig',p:'full',
h:`<section class="cl-zig">
<div class="r"><img src="{{IMG}}" alt=""><div><h3>Build in minutes</h3><p>Pick a recipe, copy, paste. Your page looks custom-built.</p></div></div>
<div class="r"><img src="{{IMG}}" alt=""><div><h3>Convert more visitors</h3><p>Proven patterns for headlines, offers and social proof.</p></div></div></section>`,
css:`.cl-zig{display:grid;gap:40px;padding:40px 6%;background:#151719;color:#F5F5F0}
.cl-zig .r{display:grid;grid-template-columns:1fr 1fr;gap:36px;align-items:center}
.cl-zig .r:nth-child(even) img{order:2}
.cl-zig img{width:100%;border-radius:16px;display:block}
.cl-zig h3{font-size:28px;margin:0 0 10px}.cl-zig p{color:#92999F;margin:0}
@media(max-width:700px){.cl-zig .r{grid-template-columns:1fr}.cl-zig .r:nth-child(even) img{order:0}}`});

R({c:'features',n:'Numbered Benefits List',d:'Big numbered benefits with a gradient number, readable and skimmable.',l:'Easy',s:'.cl-nbl',
h:`<ol class="cl-nbl"><li><h4>Save hours every week</h4><p>Stop rebuilding the same sections.</p></li><li><h4>Look professional</h4><p>Designer-grade styling on any page.</p></li><li><h4>Sell more</h4><p>Elements built to convert.</p></li></ol>`,
css:`.cl-nbl{list-style:none;counter-reset:n;padding:0;margin:0;display:grid;gap:22px;max-width:480px;color:#F5F5F0}
.cl-nbl li{counter-increment:n;display:grid;grid-template-columns:70px 1fr;align-items:start}
.cl-nbl li::before{content:counter(n,decimal-leading-zero);font-size:44px;font-weight:800;line-height:1;background:linear-gradient(135deg,#B9F36B,#A78BFA);-webkit-background-clip:text;background-clip:text;color:transparent;grid-row:span 2}
.cl-nbl h4{margin:4px 0 4px;font-size:18px}.cl-nbl p{margin:0;color:#92999F}`});

R({c:'features',n:'Spotlight Feature Cards',d:'Cards light up with a radial glow that follows the cursor across the whole grid.',l:'Advanced',s:'.cl-spf',
h:`<div class="cl-spf"><div class="c"><h4>Secure</h4><p>Bank-level encryption.</p></div><div class="c"><h4>Fast</h4><p>Under 1s page loads.</p></div><div class="c"><h4>Flexible</h4><p>Fits any brand.</p></div></div>`,
css:`.cl-spf{display:grid;grid-template-columns:repeat(3,180px);gap:12px;color:#F5F5F0}
.cl-spf .c{--x:-200px;--y:-200px;position:relative;padding:24px;border-radius:16px;background:#22272B;border:1px solid #343A3F;overflow:hidden}
.cl-spf .c::before{content:"";position:absolute;inset:0;background:radial-gradient(220px circle at var(--x) var(--y),rgba(185,243,107,.18),transparent 60%);pointer-events:none}
.cl-spf h4{margin:0 0 6px;position:relative}.cl-spf p{margin:0;color:#92999F;font-size:14px;position:relative}
@media(max-width:620px){.cl-spf{grid-template-columns:1fr}}`,
js:`(function(){document.querySelectorAll('.cl-spf').forEach(function(g){g.addEventListener('mousemove',function(e){g.querySelectorAll('.c').forEach(function(c){var r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')})})});})();`});

R({c:'features',n:'Check List Two Column',d:'“What you get” checklist split into two columns with lime ticks.',l:'Easy',s:'.cl-chk2',
h:`<ul class="cl-chk2"><li>Lifetime access</li><li>Free updates</li><li>150+ code recipes</li><li>Commercial license</li><li>Video tutorials</li><li>Private community</li></ul>`,
css:`.cl-chk2{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:12px 30px;color:#F5F5F0;max-width:480px}
.cl-chk2 li{display:flex;gap:10px;align-items:center}
.cl-chk2 li::before{content:"";flex:none;width:22px;height:22px;border-radius:50%;background:#B9F36B url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath d='M4 8l3 3 5-6' stroke='%23151719' stroke-width='2' fill='none'/%3E%3C/svg%3E") center/14px no-repeat}
@media(max-width:480px){.cl-chk2{grid-template-columns:1fr}}`});

R({c:'features',n:'Logo Cloud Grid',d:'“As seen in” brand logo grid with greyscale-to-colour hover.',l:'Easy',s:'.cl-logos',
h:`<div class="cl-logos"><p>Trusted by teams at</p><div><span>ACME</span><span>Globex</span><span>Initech</span><span>Umbrella</span><span>Hooli</span><span>Vandelay</span></div></div>`,
css:`.cl-logos{text-align:center;color:#92999F}.cl-logos p{font-size:13px;text-transform:uppercase;letter-spacing:.1em;margin:0 0 18px}
.cl-logos div{display:grid;grid-template-columns:repeat(3,1fr);gap:1px;background:#343A3F;border:1px solid #343A3F;border-radius:14px;overflow:hidden;max-width:520px}
.cl-logos span{padding:22px;background:#22272B;font-weight:800;font-size:18px;letter-spacing:.04em;filter:grayscale(1);opacity:.6;transition:.25s}
.cl-logos span:hover{opacity:1;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-logos,.cl-logos *,.cl-logos::before,.cl-logos::after,.cl-logos *::before,.cl-logos *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'features',n:'Feature Tabs with Preview',d:'Clickable feature list on the left swaps the preview panel on the right.',l:'Medium',s:'.cl-ftp',
h:`<div class="cl-ftp"><div class="cl-ftp-l" role="tablist"><button role="tab" aria-selected="true" data-i="0"><b>Design</b><span>Drag and drop sections.</span></button><button role="tab" aria-selected="false" data-i="1"><b>Automate</b><span>Emails send themselves.</span></button><button role="tab" aria-selected="false" data-i="2"><b>Analyze</b><span>See every conversion.</span></button></div>
<div class="cl-ftp-r"><div class="p on">🎨 Design panel</div><div class="p">⚙️ Automation panel</div><div class="p">📈 Analytics panel</div></div></div>`,
css:`.cl-ftp{display:grid;grid-template-columns:220px 1fr;gap:16px;width:580px;max-width:100%;color:#F5F5F0}
.cl-ftp-l{display:grid;gap:8px}
.cl-ftp-l button{text-align:left;padding:14px;border-radius:12px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit;cursor:pointer;border-left:3px solid transparent}
.cl-ftp-l button[aria-selected=true]{border-left-color:#B9F36B;background:#2B3136}
.cl-ftp-l b{display:block}.cl-ftp-l span{font-size:13px;color:#92999F}
.cl-ftp-r{position:relative;border-radius:16px;background:linear-gradient(135deg,#2B3136,#151719);border:1px solid #343A3F;min-height:200px}
.cl-ftp-r .p{position:absolute;inset:0;display:grid;place-items:center;font-size:22px;font-weight:700;opacity:0;transform:scale(.97);transition:.3s}
.cl-ftp-r .p.on{opacity:1;transform:none}
@media(max-width:560px){.cl-ftp{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.cl-ftp,.cl-ftp *,.cl-ftp::before,.cl-ftp::after,.cl-ftp *::before,.cl-ftp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-ftp').forEach(function(w){var bs=w.querySelectorAll('[role=tab]'),ps=w.querySelectorAll('.p');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-selected',x===b)});ps.forEach(function(p,i){p.classList.toggle('on',i==b.dataset.i)})})})});})();`});
