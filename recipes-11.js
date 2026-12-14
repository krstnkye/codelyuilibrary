/* Codely — batch 3 (Dec 9 2026), file 2 of 4: Navigation, Pagination, Search, Data Tables, Charts, Stats, Timelines, Progress.
   Conventions: class prefix clb-*, accent #B9F36B, violet #A78BFA, ink #151719, JS in an IIFE, reduced-motion fallbacks. */

/* ================= NAVIGATION ================= */
R({c:'navigation', n:'Mega Menu with Promo Panel', d:'Click-to-open mega menu with grouped links, icons and a featured promo card. Escape closes it and focus returns to the trigger.', l:'Advanced', s:'.clb-mega', p:'full', tags:['mega-menu','dropdown','header'],
h:`<header class="clb-mega" data-mega>
  <a href="#" class="clb-mega-logo">codely</a>
  <nav aria-label="Main">
    <button type="button" aria-expanded="false" aria-controls="clb-mega-p">Products <span aria-hidden="true">&#9662;</span></button>
    <a href="#">Pricing</a><a href="#">Docs</a>
    <div class="clb-mega-panel" id="clb-mega-p" hidden>
      <div><h3>Build</h3><a href="#"><i>&#9638;</i><span><b>Library</b><small>350+ blocks</small></span></a><a href="#"><i>&#9998;</i><span><b>Playground</b><small>Edit live</small></span></a></div>
      <div><h3>Grow</h3><a href="#"><i>&#9650;</i><span><b>Funnels</b><small>Curated packs</small></span></a><a href="#"><i>&#9733;</i><span><b>Templates</b><small>Full pages</small></span></a></div>
      <a href="#" class="clb-mega-promo"><span>New</span><b>AI Studio</b><small>Describe a section, get the code.</small></a>
    </div>
  </nav>
</header>`,
css:`.clb-mega{position:relative;display:flex;align-items:center;gap:28px;padding:14px 24px;background:#1A1D20;border-bottom:1px solid #2B3136;font-family:Inter,system-ui,sans-serif;min-height:360px;align-content:flex-start;flex-wrap:wrap}
.clb-mega-logo{color:#B9F36B;font:800 20px "Space Grotesk",sans-serif;text-decoration:none}
.clb-mega nav{display:flex;gap:6px;align-items:center}
.clb-mega nav>a,.clb-mega nav>button{padding:8px 12px;border:0;border-radius:8px;background:none;color:#C9CDD1;font:500 14px Inter,sans-serif;text-decoration:none;cursor:pointer}
.clb-mega nav>a:hover,.clb-mega nav>button:hover,.clb-mega nav>button[aria-expanded=true]{background:#22272B;color:#F5F5F0}
.clb-mega a:focus-visible,.clb-mega button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clb-mega-panel{position:absolute;left:24px;right:24px;top:64px;display:grid;grid-template-columns:1fr 1fr 1.1fr;gap:20px;padding:22px;border-radius:16px;background:#22272B;border:1px solid #343A3F;box-shadow:0 30px 60px rgba(0,0,0,.45);animation:clb-mega .2s ease}
.clb-mega-panel[hidden]{display:none}
.clb-mega-panel h3{margin:0 0 8px;color:#92999F;font:600 12px Inter,sans-serif;text-transform:uppercase;letter-spacing:.08em}
.clb-mega-panel div a{display:flex;gap:12px;padding:10px;border-radius:10px;color:#F5F5F0;text-decoration:none}
.clb-mega-panel div a:hover{background:#2B3136}
.clb-mega-panel i{display:grid;place-items:center;width:34px;height:34px;border-radius:9px;background:rgba(185,243,107,.12);color:#B9F36B;font-style:normal}
.clb-mega-panel b{display:block;font-size:14px}.clb-mega-panel small{color:#92999F;font-size:12.5px}
.clb-mega-promo{display:flex;flex-direction:column;justify-content:flex-end;gap:4px;padding:18px;border-radius:12px;background:linear-gradient(150deg,rgba(167,139,250,.35),rgba(185,243,107,.15));color:#F5F5F0;text-decoration:none}
.clb-mega-promo span{align-self:flex-start;padding:2px 9px;border-radius:999px;background:#B9F36B;color:#151719;font-size:11px;font-weight:700}
@keyframes clb-mega{from{opacity:0;transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){.clb-mega-panel{animation:none}}
@media (max-width:720px){.clb-mega-panel{grid-template-columns:1fr}}`,
js:`(function(){
var m=document.querySelector('[data-mega]');if(!m)return;
var b=m.querySelector('[aria-controls]'),p=m.querySelector('#clb-mega-p');
function set(o){b.setAttribute('aria-expanded',o);p.hidden=!o;}
b.addEventListener('click',function(){set(p.hidden)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden){set(false);b.focus();}});
document.addEventListener('click',function(e){if(!m.contains(e.target))set(false)});
})();`});

R({c:'navigation', n:'Floating Dock Navbar', d:'A pill-shaped navbar that floats at the bottom of the screen with a sliding active indicator. Ideal for one-page sites and apps.', l:'Medium', s:'.clb-dock', p:'center', tags:['dock','indicator','app'],
h:`<nav class="clb-dock" aria-label="Sections" data-dock>
  <span class="clb-dock-ind" aria-hidden="true"></span>
  <a href="#" aria-current="page">Home</a><a href="#">Work</a><a href="#">About</a><a href="#">Contact</a>
</nav>`,
css:`.clb-dock{position:relative;display:inline-flex;gap:4px;padding:6px;border-radius:999px;background:rgba(34,39,43,.85);border:1px solid #343A3F;backdrop-filter:blur(12px);box-shadow:0 20px 40px rgba(0,0,0,.35);font-family:Inter,system-ui,sans-serif}
.clb-dock a{position:relative;z-index:1;padding:10px 18px;border-radius:999px;color:#C9CDD1;text-decoration:none;font-size:14px;font-weight:600;transition:color .2s}
.clb-dock a[aria-current=page]{color:#151719}
.clb-dock a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clb-dock-ind{position:absolute;top:6px;bottom:6px;left:0;width:0;border-radius:999px;background:#B9F36B;transition:transform .35s cubic-bezier(.3,1.3,.6,1),width .35s}
@media (prefers-reduced-motion:reduce){.clb-dock-ind{transition:none}}
/* a11y: contrast and focus */.clb-dock > a:nth-of-type(1){color:#969798}`,
js:`(function(){
var d=document.querySelector('[data-dock]');if(!d)return;
var ind=d.querySelector('.clb-dock-ind'),links=d.querySelectorAll('a');
function move(a){ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)';}
links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();links.forEach(function(x){x.removeAttribute('aria-current')});a.setAttribute('aria-current','page');move(a);})});
move(d.querySelector('[aria-current]'));addEventListener('resize',function(){move(d.querySelector('[aria-current]'))});
})();`});

R({c:'navigation', n:'Off-Canvas Menu with Overlay', d:'A full-height slide-out navigation with a dimmed overlay, nested section toggles and focus trapping.', l:'Advanced', s:'.clb-oc', p:'full', tags:['off-canvas','mobile','drawer'],
h:`<div class="clb-oc" data-oc>
  <button type="button" class="clb-oc-open" aria-expanded="false" aria-controls="clb-oc-panel">&#9776; Menu</button>
  <div class="clb-oc-dim" hidden></div>
  <nav id="clb-oc-panel" class="clb-oc-panel" aria-label="Main" hidden>
    <button type="button" class="clb-oc-close" aria-label="Close menu">&times;</button>
    <a href="#">Home</a>
    <details><summary>Components</summary><a href="#">Buttons</a><a href="#">Cards</a><a href="#">Forms</a></details>
    <details><summary>Resources</summary><a href="#">Docs</a><a href="#">Lessons</a></details>
    <a href="#">Pricing</a>
    <a href="#" class="cta">Get started</a>
  </nav>
</div>`,
css:`.clb-oc{position:relative;min-height:420px;background:#151719;overflow:hidden;font-family:Inter,system-ui,sans-serif}
.clb-oc-open{margin:16px;padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clb-oc-dim{position:absolute;inset:0;background:rgba(0,0,0,.55);animation:clb-oc-f .25s}
.clb-oc-panel{box-sizing:border-box;position:absolute;top:0;right:0;bottom:0;width:min(320px,85%);display:flex;flex-direction:column;gap:2px;padding:56px 18px 18px;background:#22272B;border-left:1px solid #343A3F;animation:clb-oc-s .3s cubic-bezier(.2,.7,.2,1)}
.clb-oc-panel[hidden],.clb-oc-dim[hidden]{display:none}
.clb-oc-panel a,.clb-oc-panel summary{display:block;padding:12px;border-radius:10px;color:#F5F5F0;text-decoration:none;font-size:15px;cursor:pointer}
.clb-oc-panel a:hover,.clb-oc-panel summary:hover{background:#2B3136}
.clb-oc-panel details a{padding-left:26px;color:#C9CDD1;font-size:14px}
.clb-oc-panel summary{list-style:none;display:flex;justify-content:space-between}
.clb-oc-panel summary::after{content:"+";color:#B9F36B}.clb-oc-panel details[open] summary::after{content:"−"}
.clb-oc-panel .cta{margin-top:auto;background:#B9F36B;color:#151719;text-align:center;font-weight:700}
.clb-oc-close{position:absolute;top:12px;right:12px;width:36px;height:36px;border-radius:50%;border:0;background:#2B3136;color:#F5F5F0;font-size:20px;cursor:pointer}
.clb-oc button:focus-visible,.clb-oc a:focus-visible,.clb-oc summary:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@keyframes clb-oc-s{from{transform:translateX(100%)}}@keyframes clb-oc-f{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.clb-oc-panel,.clb-oc-dim{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-oc]');if(!w)return;
var open=w.querySelector('.clb-oc-open'),p=w.querySelector('.clb-oc-panel'),dim=w.querySelector('.clb-oc-dim');
function f(){return p.querySelectorAll('a,button,summary')}
function set(o){p.hidden=dim.hidden=!o;open.setAttribute('aria-expanded',o);if(o)f()[0].focus();else open.focus();}
open.addEventListener('click',function(){set(true)});
w.querySelector('.clb-oc-close').addEventListener('click',function(){set(false)});
dim.addEventListener('click',function(){set(false)});
p.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);if(e.key!=='Tab')return;var l=[].filter.call(f(),function(x){return x.offsetParent});var a=l[0],z=l[l.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
})();`});

R({c:'navigation', n:'Vertical Icon Rail', d:'A slim icon-only side rail for apps with tooltips on hover and focus, and an active marker.', l:'Easy', s:'.clb-rail', p:'center', tags:['sidebar','icons','app'],
h:`<nav class="clb-rail" aria-label="App">
  <a href="#" aria-current="page" data-tip="Dashboard">&#9638;<span class="clb-sr">Dashboard</span></a>
  <a href="#" data-tip="Projects">&#9707;<span class="clb-sr">Projects</span></a>
  <a href="#" data-tip="Messages">&#9993;<span class="clb-sr">Messages</span></a>
  <a href="#" data-tip="Settings">&#9881;<span class="clb-sr">Settings</span></a>
</nav>`,
css:`.clb-rail{display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font-family:Inter,system-ui,sans-serif}
.clb-rail a{position:relative;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;color:#92999F;text-decoration:none;font-size:18px;transition:background .2s,color .2s}
.clb-rail a:hover{background:#2B3136;color:#F5F5F0}
.clb-rail a[aria-current=page]{background:rgba(185,243,107,.14);color:#B9F36B}
.clb-rail a[aria-current=page]::before{content:"";position:absolute;left:-10px;top:12px;bottom:12px;width:3px;border-radius:2px;background:#B9F36B}
.clb-rail a::after{content:attr(data-tip);position:absolute;left:calc(100% + 12px);top:50%;transform:translate(-4px,-50%);padding:6px 10px;border-radius:8px;background:#F5F5F0;color:#151719;font-size:12.5px;font-weight:600;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.clb-rail a:hover::after,.clb-rail a:focus-visible::after{opacity:1;transform:translate(0,-50%)}
.clb-rail a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.clb-rail,.clb-rail *,.clb-rail::before,.clb-rail::after,.clb-rail *::before,.clb-rail *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`, js:''});

R({c:'navigation', n:'Scroll Progress Navbar', d:'A sticky header with a thin progress line along its bottom edge that fills as the reader scrolls the page.', l:'Easy', s:'.clb-pnav', p:'full', tags:['sticky','progress','header'],
h:`<div class="clb-pnav-wrap">
  <header class="clb-pnav" data-pnav><b>codely</b><nav aria-label="Main"><a href="#">Blog</a><a href="#">Guides</a><a href="#">Subscribe</a></nav><span class="clb-pnav-bar" aria-hidden="true"></span></header>
  <article><h2>How to write a headline that converts</h2><p>Scroll this preview to watch the bar along the top fill up.</p><p>Readers love a sense of progress. A thin bar tells them how far along they are without stealing attention from the content.</p><p>Keep it 2 to 3 pixels tall and use your accent colour.</p><p>Pair it with a sticky header so it is always visible.</p><p>That is it. Small detail, big polish.</p></article>
</div>`,
css:`.clb-pnav-wrap{background:#151719;color:#C9CDD1;font-family:Inter,system-ui,sans-serif}
.clb-pnav{position:sticky;top:0;z-index:2;display:flex;justify-content:space-between;align-items:center;padding:14px 24px;background:rgba(26,29,32,.9);backdrop-filter:blur(10px);border-bottom:1px solid #2B3136}
.clb-pnav b{color:#B9F36B;font:800 18px "Space Grotesk",sans-serif}
.clb-pnav nav{display:flex;gap:18px}.clb-pnav a{color:#C9CDD1;text-decoration:none;font-size:14px}
.clb-pnav a:hover,.clb-pnav a:focus-visible{color:#F5F5F0}
.clb-pnav-bar{position:absolute;left:0;bottom:-1px;height:3px;width:100%;background:linear-gradient(90deg,#B9F36B,#A78BFA);transform-origin:0 50%;transform:scaleX(var(--p,0))}
.clb-pnav-wrap article{max-width:640px;margin:0 auto;padding:40px 24px 60vh;line-height:1.7}
.clb-pnav-wrap h2{color:#F5F5F0;font:700 30px/1.2 "Space Grotesk",Inter,sans-serif}`,
js:`(function(){
var h=document.querySelector('[data-pnav]');if(!h)return;
function u(){var d=document.documentElement,m=d.scrollHeight-d.clientHeight;h.style.setProperty('--p',m>0?(d.scrollTop/m).toFixed(4):0)}
addEventListener('scroll',u,{passive:true});u();
})();`});

R({c:'navigation', n:'Segmented Top Tabs with Badges', d:'App-style page tabs with count badges and an animated underline. Arrow keys move between tabs.', l:'Medium', s:'.clb-segtabs', p:'center', tags:['tabs','badges','app'],
h:`<div class="clb-segtabs" data-segtabs>
  <div role="tablist" aria-label="Inbox">
    <button role="tab" aria-selected="true" id="clb-t1" aria-controls="clb-p1">All <span>24</span></button>
    <button role="tab" aria-selected="false" id="clb-t2" aria-controls="clb-p2" tabindex="-1">Unread <span>5</span></button>
    <button role="tab" aria-selected="false" id="clb-t3" aria-controls="clb-p3" tabindex="-1">Mentions <span>2</span></button>
  </div>
  <div role="tabpanel" id="clb-p1" aria-labelledby="clb-t1">24 conversations in total.</div>
  <div role="tabpanel" id="clb-p2" aria-labelledby="clb-t2" hidden>5 unread conversations.</div>
  <div role="tabpanel" id="clb-p3" aria-labelledby="clb-t3" hidden>2 people mentioned you.</div>
</div>`,
css:`.clb-segtabs{box-sizing:border-box;width:min(460px,100%);font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.clb-segtabs [role=tablist]{display:flex;gap:4px;border-bottom:1px solid #343A3F}
.clb-segtabs [role=tab]{position:relative;padding:12px 14px;border:0;background:none;color:#92999F;font:600 14px Inter,sans-serif;cursor:pointer}
.clb-segtabs [role=tab] span{margin-left:6px;padding:1px 8px;border-radius:999px;background:#2B3136;font-size:12px}
.clb-segtabs [role=tab][aria-selected=true]{color:#F5F5F0}
.clb-segtabs [role=tab][aria-selected=true] span{background:#B9F36B;color:#151719}
.clb-segtabs [role=tab]::after{content:"";position:absolute;left:10px;right:10px;bottom:-1px;height:2px;background:#B9F36B;transform:scaleX(0);transition:transform .25s}
.clb-segtabs [role=tab][aria-selected=true]::after{transform:none}
.clb-segtabs [role=tab]:focus-visible{outline:2px solid #B9F36B;outline-offset:-2px;border-radius:8px}
.clb-segtabs [role=tabpanel]{padding:18px 4px;color:#C9CDD1;font-size:14px}
@media (prefers-reduced-motion:reduce){.clb-segtabs [role=tab]::after{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-segtabs]');if(!w)return;
var tabs=[].slice.call(w.querySelectorAll('[role=tab]'));
function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});t.focus();}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t)});t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();sel(tabs[(i+d+tabs.length)%tabs.length]);}})});
})();`});

/* ================= PAGINATION ================= */
R({c:'pagination', n:'Smart Ellipsis Pagination', d:'Pagination that shows first, last and nearby pages with ellipses in between. Fully working, keyboard friendly.', l:'Medium', s:'.clb-pg', p:'center', tags:['pagination','ellipsis'],
h:`<nav class="clb-pg" aria-label="Pagination" data-pg data-total="20" data-page="7"></nav>`,
css:`.clb-pg{display:flex;flex-wrap:wrap;gap:6px;align-items:center;font-family:Inter,system-ui,sans-serif}
.clb-pg button,.clb-pg span{min-width:40px;height:40px;padding:0 10px;border-radius:10px;font:600 14px Inter,sans-serif}
.clb-pg button{border:1px solid #343A3F;background:#22272B;color:#C9CDD1;cursor:pointer;transition:border-color .2s,color .2s}
.clb-pg button:hover:not(:disabled){border-color:#B9F36B;color:#F5F5F0}
.clb-pg button[aria-current=page]{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clb-pg button:disabled{opacity:.4;cursor:not-allowed}
.clb-pg button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clb-pg span{display:grid;place-items:center;color:#7A828A}
@media (prefers-reduced-motion:reduce){.clb-pg,.clb-pg *,.clb-pg::before,.clb-pg::after,.clb-pg *::before,.clb-pg *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var n=document.querySelector('[data-pg]');if(!n)return;
var total=+n.dataset.total,page=+n.dataset.page;
function btn(label,p,opts){var b=document.createElement('button');b.type='button';b.textContent=label;if(opts&&opts.aria)b.setAttribute('aria-label',opts.aria);if(p===page&&!(opts&&opts.nav))b.setAttribute('aria-current','page');if(p<1||p>total)b.disabled=true;b.addEventListener('click',function(){page=p;draw();var c=n.querySelector('[aria-current]');if(c)c.focus();});return b;}
function draw(){n.innerHTML='';n.appendChild(btn('\\u2039',page-1,{aria:'Previous page',nav:1}));
var set=[1,total,page-1,page,page+1].filter(function(p){return p>=1&&p<=total}).sort(function(a,b){return a-b}).filter(function(p,i,a){return a.indexOf(p)===i});
set.forEach(function(p,i){if(i&&p-set[i-1]>1){var s=document.createElement('span');s.textContent='\\u2026';s.setAttribute('aria-hidden','true');n.appendChild(s);}n.appendChild(btn(String(p),p,{aria:'Page '+p}))});
n.appendChild(btn('\\u203a',page+1,{aria:'Next page',nav:1}));}
draw();
})();`});

R({c:'pagination', n:'Table Footer Pagination', d:'A data-table footer with rows-per-page select, "1–10 of 248" range text and prev/next buttons.', l:'Easy', s:'.clb-tfoot', p:'center', tags:['table','rows-per-page'],
h:`<div class="clb-tfoot" data-tfoot data-total="248">
  <label>Rows per page <select><option>10</option><option>25</option><option>50</option></select></label>
  <p role="status">1–10 of 248</p>
  <div><button type="button" data-d="-1" aria-label="Previous page" disabled>&#8249;</button><button type="button" data-d="1" aria-label="Next page">&#8250;</button></div>
</div>`,
css:`.clb-tfoot{display:flex;flex-wrap:wrap;align-items:center;gap:18px;padding:12px 16px;border-radius:12px;background:#22272B;border:1px solid #343A3F;color:#C9CDD1;font:14px Inter,system-ui,sans-serif}
.clb-tfoot select{margin-left:8px;padding:6px 8px;border-radius:8px;border:1px solid #343A3F;background:#151719;color:#F5F5F0}
.clb-tfoot p{margin:0 0 0 auto}
.clb-tfoot button{width:34px;height:34px;border-radius:8px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font-size:18px;cursor:pointer}
.clb-tfoot button+button{margin-left:6px}
.clb-tfoot button:disabled{opacity:.35;cursor:not-allowed}
.clb-tfoot button:focus-visible,.clb-tfoot select:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-tfoot]');if(!w)return;
var total=+w.dataset.total,start=0,sel=w.querySelector('select'),out=w.querySelector('p'),bs=w.querySelectorAll('[data-d]');
function draw(){var n=+sel.value,end=Math.min(start+n,total);out.textContent=(start+1)+'\\u2013'+end+' of '+total;bs[0].disabled=start===0;bs[1].disabled=end>=total;}
bs.forEach(function(b){b.addEventListener('click',function(){start=Math.max(0,start+ +b.dataset.d*+sel.value);draw();})});
sel.addEventListener('change',function(){start=0;draw()});draw();
})();`});

R({c:'pagination', n:'Infinite Scroll Loader', d:'Loads more items automatically when a sentinel scrolls into view, with a visible "Load more" fallback button and a live count.', l:'Medium', s:'.clb-inf', p:'full', tags:['infinite-scroll','load-more','observer'],
h:`<section class="clb-inf" data-inf>
  <ul><li>Post 1</li><li>Post 2</li><li>Post 3</li><li>Post 4</li><li>Post 5</li><li>Post 6</li></ul>
  <div class="clb-inf-s"><span class="clb-inf-spin" aria-hidden="true"></span><button type="button">Load more</button></div>
  <p class="clb-sr" role="status"></p>
</section>`,
css:`.clb-inf{max-width:520px;margin:0 auto;padding:24px;background:#151719;font-family:Inter,system-ui,sans-serif}
.clb-inf ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.clb-inf li{padding:28px 18px;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;animation:clb-inf .4s ease both}
.clb-inf-s{display:flex;justify-content:center;align-items:center;gap:12px;padding:20px}
.clb-inf-spin{width:22px;height:22px;border-radius:50%;border:3px solid #343A3F;border-top-color:#B9F36B;animation:clb-spin .8s linear infinite;opacity:0}
.clb-inf.loading .clb-inf-spin{opacity:1}
.clb-inf button{padding:10px 18px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clb-inf button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@keyframes clb-inf{from{opacity:0;transform:translateY(10px)}}@keyframes clb-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.clb-inf li{animation:none}.clb-inf-spin{animation-duration:2s}}`,
js:`(function(){
var w=document.querySelector('[data-inf]');if(!w)return;
var ul=w.querySelector('ul'),btn=w.querySelector('button'),st=w.querySelector('[role=status]'),s=w.querySelector('.clb-inf-s'),busy=false,max=30;
function more(){if(busy)return;var n=ul.children.length;if(n>=max){btn.textContent='All caught up';btn.disabled=true;return;}busy=true;w.classList.add('loading');
setTimeout(function(){for(var i=1;i<=6;i++){var li=document.createElement('li');li.textContent='Post '+(n+i);ul.appendChild(li);}busy=false;w.classList.remove('loading');st.textContent='Loaded 6 more posts. '+ul.children.length+' shown.';},700);}
btn.addEventListener('click',more);
if('IntersectionObserver' in window)new IntersectionObserver(function(es){if(es[0].isIntersecting)more()},{rootMargin:'200px'}).observe(s);
})();`});

R({c:'pagination', n:'Prev / Next Article Cards', d:'Bottom-of-article navigation with previous and next post titles, arrows and hover motion.', l:'Easy', s:'.clb-pn', p:'center', tags:['blog','prev-next'],
h:`<nav class="clb-pn" aria-label="More articles">
  <a href="#" rel="prev"><small>&#8592; Previous</small><b>Choosing a colour palette for funnels</b></a>
  <a href="#" rel="next"><small>Next &#8594;</small><b>Writing microcopy that converts</b></a>
</nav>`,
css:`.clb-pn{box-sizing:border-box;display:grid;grid-template-columns:1fr 1fr;gap:14px;width:min(680px,100%);font-family:Inter,system-ui,sans-serif}
.clb-pn a{display:flex;flex-direction:column;gap:6px;padding:20px;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;transition:border-color .2s,transform .2s}
.clb-pn a[rel=next]{text-align:right}
.clb-pn small{color:#92999F;font-size:13px}
.clb-pn b{font:700 17px/1.3 "Space Grotesk",Inter,sans-serif}
.clb-pn a:hover,.clb-pn a:focus-visible{border-color:#B9F36B;outline:none}
.clb-pn a[rel=prev]:hover{transform:translateX(-3px)}.clb-pn a[rel=next]:hover{transform:translateX(3px)}
@media (max-width:560px){.clb-pn{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clb-pn a{transition:none}.clb-pn a:hover{transform:none}}`, js:''});

/* ================= SEARCH ================= */
R({c:'search', n:'Grouped Command Menu', d:'A ⌘K / Ctrl+K command menu with grouped results, fuzzy filtering, arrow-key navigation and Enter to run.', l:'Advanced', s:'.clb-cmd', p:'center', tags:['command-palette','keyboard','search'],
h:`<div class="clb-cmd" data-cmd>
  <button type="button" class="clb-cmd-open">Search… <kbd>Ctrl K</kbd></button>
  <div class="clb-cmd-box" role="dialog" aria-modal="true" aria-label="Command menu" hidden>
    <input type="text" placeholder="Type a command or search…" aria-label="Command" role="combobox" aria-expanded="true" aria-controls="clb-cmd-list" autocomplete="off">
    <ul id="clb-cmd-list" role="listbox"></ul>
    <p class="clb-cmd-foot"><span>&#8593;&#8595; navigate</span><span>&#8629; select</span><span>esc close</span></p>
  </div>
  <p class="clb-cmd-out" role="status"></p>
</div>`,
css:`.clb-cmd{box-sizing:border-box;width:min(520px,100%);font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.clb-cmd-open{display:flex;justify-content:space-between;align-items:center;width:100%;padding:12px 14px;border-radius:12px;border:1px solid #343A3F;background:#22272B;color:#92999F;font:14px Inter,sans-serif;cursor:pointer}
kbd{padding:2px 7px;border-radius:6px;border:1px solid #343A3F;background:#151719;color:#C9CDD1;font:12px "JetBrains Mono",monospace}
.clb-cmd-box{margin-top:10px;border-radius:14px;background:#22272B;border:1px solid #343A3F;box-shadow:0 30px 60px rgba(0,0,0,.45);overflow:hidden}
.clb-cmd-box input{width:100%;box-sizing:border-box;padding:16px;border:0;border-bottom:1px solid #343A3F;background:none;color:#F5F5F0;font:15px Inter,sans-serif;outline:none}
.clb-cmd-box ul{list-style:none;margin:0;padding:6px;max-height:260px;overflow:auto}
.clb-cmd-box li.h{padding:10px 10px 4px;color:#7A828A;font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.clb-cmd-box li[role=option]{display:flex;gap:10px;padding:10px;border-radius:8px;font-size:14px;cursor:pointer}
.clb-cmd-box li[aria-selected=true]{background:rgba(185,243,107,.12);color:#B9F36B}
.clb-cmd-box li.none{padding:18px;color:#92999F;text-align:center}
.clb-cmd-foot{display:flex;gap:14px;margin:0;padding:10px 14px;border-top:1px solid #343A3F;color:#7A828A;font-size:12px}
.clb-cmd-out{min-height:20px;color:#B9F36B;font-size:13px}
.clb-cmd-open:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-cmd]');if(!w)return;
var data={'Navigation':['Go to Dashboard','Go to Projects','Go to Settings'],'Create':['New page','New component','New brand kit'],'Help':['Keyboard shortcuts','Contact support']};
var box=w.querySelector('.clb-cmd-box'),inp=box.querySelector('input'),ul=box.querySelector('ul'),out=w.querySelector('.clb-cmd-out'),opener=w.querySelector('.clb-cmd-open'),items=[],cur=0;
function fuzzy(q,s){q=q.toLowerCase();s=s.toLowerCase();var i=0;for(var k=0;k<s.length&&i<q.length;k++)if(s[k]===q[i])i++;return i===q.length;}
function draw(){var q=inp.value.trim();ul.innerHTML='';items=[];Object.keys(data).forEach(function(g){var m=data[g].filter(function(x){return fuzzy(q,x)});if(!m.length)return;var h=document.createElement('li');h.className='h';h.textContent=g;h.setAttribute('role','presentation');ul.appendChild(h);m.forEach(function(x){var li=document.createElement('li');li.setAttribute('role','option');li.id='clb-o'+items.length;li.textContent=x;li.addEventListener('click',function(){run(x)});ul.appendChild(li);items.push(li);});});
if(!items.length){var n=document.createElement('li');n.className='none';n.textContent='No results for "'+q+'"';ul.appendChild(n);}cur=0;mark();}
function mark(){items.forEach(function(li,i){li.setAttribute('aria-selected',i===cur)});if(items[cur]){inp.setAttribute('aria-activedescendant',items[cur].id);items[cur].scrollIntoView({block:'nearest'});}}
function show(o){box.hidden=!o;if(o){inp.value='';draw();inp.focus();}else opener.focus();}
function run(x){out.textContent='Ran: '+x;show(false);}
opener.addEventListener('click',function(){show(box.hidden)});
document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();show(box.hidden);}});
inp.addEventListener('input',draw);
inp.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();cur=Math.min(cur+1,items.length-1);mark();}else if(e.key==='ArrowUp'){e.preventDefault();cur=Math.max(cur-1,0);mark();}else if(e.key==='Enter'&&items[cur]){run(items[cur].textContent);}else if(e.key==='Escape'){show(false);}});
})();`});

R({c:'search', n:'Tag Token Search Input', d:'A search field that turns typed filters into removable tokens (press Enter or comma). Backspace removes the last token.', l:'Medium', s:'.clb-tok', p:'center', tags:['tokens','chips','filters'],
h:`<div class="clb-tok" data-tok>
  <label for="clb-tok-in">Filter by tags</label>
  <div class="clb-tok-box"><ul aria-label="Selected tags"><li>dark<button type="button" aria-label="Remove dark">&times;</button></li></ul><input id="clb-tok-in" type="text" placeholder="Add a tag…" autocomplete="off"></div>
  <p class="clb-tok-s" role="status"></p>
</div>`,
css:`.clb-tok{box-sizing:border-box;width:min(480px,100%);font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.clb-tok label{display:block;margin-bottom:8px;font-size:14px;font-weight:600}
.clb-tok-box{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-radius:12px;border:1px solid #343A3F;background:#22272B;cursor:text}
.clb-tok-box:focus-within{border-color:#B9F36B;box-shadow:0 0 0 3px rgba(185,243,107,.18)}
.clb-tok ul{display:contents;list-style:none}
.clb-tok li{display:inline-flex;align-items:center;gap:4px;padding:4px 4px 4px 10px;border-radius:999px;background:rgba(167,139,250,.18);color:#D4C8FF;font-size:13px;font-weight:600;animation:clb-tok .2s ease}
.clb-tok li button{width:20px;height:20px;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;font-size:14px;line-height:1}
.clb-tok li button:hover,.clb-tok li button:focus-visible{background:rgba(167,139,250,.35);outline:none}
.clb-tok input{flex:1;min-width:120px;border:0;background:none;color:#F5F5F0;font:14px Inter,sans-serif;outline:none;padding:4px}
.clb-tok-s{min-height:18px;margin:6px 0 0;color:#92999F;font-size:12.5px}
@keyframes clb-tok{from{transform:scale(.7);opacity:0}}
@media (prefers-reduced-motion:reduce){.clb-tok li{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-tok]');if(!w)return;
var ul=w.querySelector('ul'),inp=w.querySelector('input'),st=w.querySelector('.clb-tok-s');
w.querySelector('.clb-tok-box').addEventListener('click',function(e){if(e.target===this)inp.focus()});
function tags(){return [].map.call(ul.children,function(li){return li.firstChild.textContent})}
function add(t){t=t.trim().toLowerCase();if(!t||tags().indexOf(t)>-1)return;var li=document.createElement('li');li.appendChild(document.createTextNode(t));var b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Remove '+t);b.textContent='\\u00d7';li.appendChild(b);ul.appendChild(li);st.textContent='Added '+t+'. '+tags().length+' tags.';}
ul.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var t=b.parentNode.firstChild.textContent;b.parentNode.remove();st.textContent='Removed '+t+'.';inp.focus();});
inp.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===','){e.preventDefault();add(inp.value);inp.value='';}else if(e.key==='Backspace'&&!inp.value&&ul.lastElementChild){var t=ul.lastElementChild.firstChild.textContent;ul.lastElementChild.remove();st.textContent='Removed '+t+'.';}});
})();`});

/* ================= DATA TABLES ================= */
R({c:'tables', n:'Sortable Data Table', d:'Click any column header to sort ascending or descending. Uses aria-sort, works with numbers, text and dates.', l:'Medium', s:'.clb-sort', p:'center', tags:['table','sort','data'],
h:`<div class="clb-sort" data-sort>
<table>
  <caption>Top landing pages this month</caption>
  <thead><tr><th scope="col"><button type="button">Page</button></th><th scope="col" data-type="num"><button type="button">Visitors</button></th><th scope="col" data-type="num"><button type="button">Conv. %</button></th><th scope="col" data-type="date"><button type="button">Published</button></th></tr></thead>
  <tbody>
    <tr><td>Spring Sale</td><td>12,480</td><td>4.8</td><td>2026-03-02</td></tr>
    <tr><td>Webinar Signup</td><td>8,214</td><td>11.2</td><td>2026-05-19</td></tr>
    <tr><td>Course Launch</td><td>15,030</td><td>3.1</td><td>2026-01-11</td></tr>
    <tr><td>Free Guide</td><td>6,902</td><td>18.6</td><td>2026-08-27</td></tr>
    <tr><td>Agency Home</td><td>4,377</td><td>2.4</td><td>2025-11-30</td></tr>
  </tbody>
</table>
</div>`,
css:`.clb-sort{box-sizing:border-box;width:min(680px,100%);overflow-x:auto;border-radius:14px;border:1px solid #343A3F;background:#22272B;font-family:Inter,system-ui,sans-serif}
.clb-sort table{width:100%;border-collapse:collapse;color:#C9CDD1;font-size:14px}
.clb-sort caption{padding:14px 16px;text-align:left;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.clb-sort th{padding:0;text-align:left;border-bottom:1px solid #343A3F;background:#1E2226}
.clb-sort th button{all:unset;box-sizing:border-box;display:flex;gap:6px;align-items:center;width:100%;padding:12px 16px;color:#92999F;font-weight:600;font-size:12.5px;text-transform:uppercase;letter-spacing:.05em;cursor:pointer}
.clb-sort th button::after{content:"\\2195";opacity:.4;font-size:12px}
.clb-sort th[aria-sort=ascending] button::after{content:"\\2191";opacity:1;color:#B9F36B}
.clb-sort th[aria-sort=descending] button::after{content:"\\2193";opacity:1;color:#B9F36B}
.clb-sort th button:hover{color:#F5F5F0}
.clb-sort th button:focus-visible{outline:2px solid #B9F36B;outline-offset:-2px}
.clb-sort td{padding:12px 16px;border-bottom:1px solid #2B3136;white-space:nowrap}
.clb-sort td:not(:first-child){font-variant-numeric:tabular-nums}
.clb-sort tbody tr:last-child td{border-bottom:0}
.clb-sort tbody tr:hover{background:#262C30}
.clb-sort td:first-child{color:#F5F5F0;font-weight:600}`,
js:`(function(){
var w=document.querySelector('[data-sort]');if(!w)return;
var ths=[].slice.call(w.querySelectorAll('th')),tb=w.querySelector('tbody');
function val(td,t){var s=td.textContent.trim();if(t==='num')return parseFloat(s.replace(/[^0-9.-]/g,''));if(t==='date')return Date.parse(s);return s.toLowerCase();}
ths.forEach(function(th,i){th.querySelector('button').addEventListener('click',function(){var dir=th.getAttribute('aria-sort')==='ascending'?'descending':'ascending';ths.forEach(function(x){x.removeAttribute('aria-sort')});th.setAttribute('aria-sort',dir);var t=th.dataset.type,m=dir==='ascending'?1:-1;
[].slice.call(tb.rows).sort(function(a,b){var x=val(a.cells[i],t),y=val(b.cells[i],t);return (x>y?1:x<y?-1:0)*m;}).forEach(function(r){tb.appendChild(r)});});});
})();`});

R({c:'tables', n:'Sticky Header Scroll Table', d:'A tall table inside a scroll box with a sticky header and a sticky first column, for wide datasets.', l:'Easy', s:'.clb-stick', p:'center', tags:['table','sticky','scroll'],
h:`<div class="clb-stick" tabindex="0" role="region" aria-label="Monthly traffic by channel">
<table>
  <thead><tr><th scope="col">Channel</th><th scope="col">Jan</th><th scope="col">Feb</th><th scope="col">Mar</th><th scope="col">Apr</th><th scope="col">May</th><th scope="col">Jun</th><th scope="col">Jul</th></tr></thead>
  <tbody>
    <tr><th scope="row">Organic</th><td>4.2k</td><td>4.8k</td><td>5.1k</td><td>5.6k</td><td>6.0k</td><td>6.4k</td><td>7.1k</td></tr>
    <tr><th scope="row">Paid</th><td>2.1k</td><td>2.4k</td><td>2.2k</td><td>2.9k</td><td>3.3k</td><td>3.0k</td><td>3.8k</td></tr>
    <tr><th scope="row">Email</th><td>1.4k</td><td>1.6k</td><td>1.9k</td><td>2.0k</td><td>2.2k</td><td>2.5k</td><td>2.6k</td></tr>
    <tr><th scope="row">Social</th><td>0.9k</td><td>1.1k</td><td>1.0k</td><td>1.4k</td><td>1.7k</td><td>1.8k</td><td>2.2k</td></tr>
    <tr><th scope="row">Referral</th><td>0.6k</td><td>0.7k</td><td>0.9k</td><td>0.8k</td><td>1.0k</td><td>1.2k</td><td>1.3k</td></tr>
    <tr><th scope="row">Direct</th><td>3.0k</td><td>3.1k</td><td>3.4k</td><td>3.3k</td><td>3.6k</td><td>3.9k</td><td>4.0k</td></tr>
    <tr><th scope="row">Affiliates</th><td>0.4k</td><td>0.5k</td><td>0.7k</td><td>0.9k</td><td>1.1k</td><td>1.0k</td><td>1.4k</td></tr>
    <tr><th scope="row">Podcast</th><td>0.2k</td><td>0.3k</td><td>0.3k</td><td>0.5k</td><td>0.6k</td><td>0.8k</td><td>0.9k</td></tr>
  </tbody>
</table>
</div>`,
css:`.clb-stick{box-sizing:border-box;width:min(560px,100%);max-height:280px;overflow:auto;border-radius:14px;border:1px solid #343A3F;background:#22272B;font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.clb-stick:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clb-stick table{border-collapse:separate;border-spacing:0;min-width:640px;width:100%}
.clb-stick th,.clb-stick td{padding:11px 14px;border-bottom:1px solid #2B3136;text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
.clb-stick thead th{position:sticky;top:0;z-index:2;background:#1E2226;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.clb-stick tbody th,.clb-stick thead th:first-child{position:sticky;left:0;text-align:left;background:#22272B;color:#F5F5F0;box-shadow:1px 0 0 #343A3F}
.clb-stick thead th:first-child{z-index:3;background:#1E2226}
.clb-stick tbody tr:hover td{background:#262C30}`, js:''});

R({c:'tables', n:'Bulk Select Table', d:'Row checkboxes with a select-all (including the indeterminate state) and a bulk action bar that appears when rows are selected.', l:'Medium', s:'.clb-bulk', p:'center', tags:['table','checkbox','bulk-actions'],
h:`<div class="clb-bulk" data-bulk>
  <div class="clb-bulk-bar" hidden><span role="status"></span><button type="button">Archive</button><button type="button" class="d">Delete</button></div>
  <table>
    <thead><tr><th scope="col"><input type="checkbox" aria-label="Select all rows" data-all></th><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Plan</th></tr></thead>
    <tbody>
      <tr><td><input type="checkbox" aria-label="Select Maya Johnson"></td><td>Maya Johnson</td><td>maya@example.com</td><td>Pro</td></tr>
      <tr><td><input type="checkbox" aria-label="Select Ravi Tan"></td><td>Ravi Tan</td><td>ravi@example.com</td><td>Free</td></tr>
      <tr><td><input type="checkbox" aria-label="Select Lena Schmidt"></td><td>Lena Schmidt</td><td>lena@example.com</td><td>Team</td></tr>
      <tr><td><input type="checkbox" aria-label="Select Ade Okafor"></td><td>Ade Okafor</td><td>ade@example.com</td><td>Pro</td></tr>
    </tbody>
  </table>
</div>`,
css:`.clb-bulk{box-sizing:border-box;position:relative;width:min(640px,100%);overflow-x:auto;border-radius:14px;border:1px solid #343A3F;background:#22272B;font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.clb-bulk table{width:100%;border-collapse:collapse}
.clb-bulk th,.clb-bulk td{padding:12px 14px;text-align:left;border-bottom:1px solid #2B3136;white-space:nowrap}
.clb-bulk th{background:#1E2226;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.clb-bulk th:first-child,.clb-bulk td:first-child{width:24px}
.clb-bulk input{width:16px;height:16px;accent-color:#B9F36B;cursor:pointer}
.clb-bulk tr.sel td{background:rgba(185,243,107,.07)}
.clb-bulk-bar{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#B9F36B;color:#151719;font-weight:600}
.clb-bulk-bar[hidden]{display:none}
.clb-bulk-bar span{margin-right:auto}
.clb-bulk-bar button{padding:7px 14px;border-radius:8px;border:0;background:#151719;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.clb-bulk-bar .d{background:#FF7777;color:#151719}
.clb-bulk button:focus-visible,.clb-bulk input:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-bulk]');if(!w)return;
var all=w.querySelector('[data-all]'),rows=[].slice.call(w.querySelectorAll('tbody input')),bar=w.querySelector('.clb-bulk-bar'),st=bar.querySelector('span');
function sync(){var n=rows.filter(function(r){return r.checked}).length;all.checked=n===rows.length;all.indeterminate=n>0&&n<rows.length;bar.hidden=!n;st.textContent=n+' selected';rows.forEach(function(r){r.closest('tr').classList.toggle('sel',r.checked)});}
all.addEventListener('change',function(){rows.forEach(function(r){r.checked=all.checked});sync();});
rows.forEach(function(r){r.addEventListener('change',sync)});
bar.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var n=rows.filter(function(r){return r.checked});n.forEach(function(r){r.closest('tr').remove()});rows=rows.filter(function(r){return n.indexOf(r)<0});sync();})});
})();`});

R({c:'tables', n:'Expandable Row Table', d:'Rows that expand to reveal details underneath, using a disclosure button with aria-expanded.', l:'Medium', s:'.clb-exp', p:'center', tags:['table','expand','details'],
h:`<div class="clb-exp" data-exp>
<table>
  <thead><tr><th scope="col"><span class="clb-sr">Details</span></th><th scope="col">Order</th><th scope="col">Customer</th><th scope="col">Total</th><th scope="col">Status</th></tr></thead>
  <tbody>
    <tr><td><button type="button" aria-expanded="false" aria-controls="clb-x1" aria-label="Show details for order 1042"></button></td><td>#1042</td><td>Maya J.</td><td>$129.00</td><td><span class="ok">Paid</span></td></tr>
    <tr id="clb-x1" class="det" hidden><td></td><td colspan="4">2 × Starter Kit, 1 × Icon Pack · Shipped to Lisbon, PT · Card ending 4242</td></tr>
    <tr><td><button type="button" aria-expanded="false" aria-controls="clb-x2" aria-label="Show details for order 1043"></button></td><td>#1043</td><td>Ravi T.</td><td>$49.00</td><td><span class="wait">Pending</span></td></tr>
    <tr id="clb-x2" class="det" hidden><td></td><td colspan="4">1 × Funnel Pack · Awaiting bank transfer</td></tr>
  </tbody>
</table>
</div>`,
css:`.clb-exp{position:relative;box-sizing:border-box;width:min(640px,100%);overflow-x:auto;border-radius:14px;border:1px solid #343A3F;background:#22272B;font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.clb-exp table{width:100%;border-collapse:collapse}
.clb-exp th,.clb-exp td{padding:12px 14px;text-align:left;border-bottom:1px solid #2B3136}
.clb-exp th{background:#1E2226;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.clb-exp td:first-child{width:28px}
.clb-exp button{width:28px;height:28px;border-radius:8px;border:1px solid #343A3F;background:#151719;color:#B9F36B;cursor:pointer}
.clb-exp button::before{content:"\\203A";display:inline-block;font-size:18px;line-height:1;transition:transform .2s}
.clb-exp button[aria-expanded=true]::before{transform:rotate(90deg)}
.clb-exp button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clb-exp .det td{background:#1E2226;color:#92999F;font-size:13.5px}
.clb-exp .ok,.clb-exp .wait{padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700}
.clb-exp .ok{background:rgba(185,243,107,.14);color:#B9F36B}.clb-exp .wait{background:rgba(245,199,107,.14);color:#F5C76B}
.clb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.clb-exp,.clb-exp *,.clb-exp::before,.clb-exp::after,.clb-exp *::before,.clb-exp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-exp]');if(!w)return;
w.querySelectorAll('button[aria-controls]').forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);document.getElementById(b.getAttribute('aria-controls')).hidden=!o;})});
})();`});

R({c:'tables', n:'Stacked Mobile Table', d:'A normal table on desktop that turns each row into a labelled card on phones, using data-label attributes.', l:'Easy', s:'.clb-stack', p:'center', tags:['table','responsive','mobile'],
h:`<table class="clb-stack">
  <caption>Plan comparison</caption>
  <thead><tr><th scope="col">Plan</th><th scope="col">Price</th><th scope="col">Projects</th><th scope="col">Support</th></tr></thead>
  <tbody>
    <tr><td data-label="Plan">Starter</td><td data-label="Price">$0</td><td data-label="Projects">3</td><td data-label="Support">Community</td></tr>
    <tr><td data-label="Plan">Pro</td><td data-label="Price">$19/mo</td><td data-label="Projects">Unlimited</td><td data-label="Support">Email</td></tr>
    <tr><td data-label="Plan">Team</td><td data-label="Price">$49/mo</td><td data-label="Projects">Unlimited</td><td data-label="Support">Priority</td></tr>
  </tbody>
</table>`,
css:`.clb-stack{box-sizing:border-box;width:min(620px,100%);border-collapse:collapse;color:#C9CDD1;font:14px Inter,system-ui,sans-serif;background:#22272B;border-radius:14px;overflow:hidden}
.clb-stack caption{padding:0 0 12px;text-align:left;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clb-stack th,.clb-stack td{padding:12px 16px;text-align:left;border-bottom:1px solid #2B3136}
.clb-stack th{background:#1E2226;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.clb-stack td:first-child{color:#B9F36B;font-weight:700}
@media (max-width:560px){
.clb-stack,.clb-stack tbody,.clb-stack tr,.clb-stack td{display:block;width:100%}
.clb-stack{background:none}
.clb-stack thead{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clb-stack tr{margin-bottom:12px;border-radius:14px;background:#22272B;border:1px solid #343A3F;overflow:hidden}
.clb-stack td{display:flex;justify-content:space-between;gap:12px}
.clb-stack td::before{content:attr(data-label);color:#92999F;font-weight:600}
.clb-stack td:last-child{border-bottom:0}}`, js:''});

R({c:'tables', n:'User Status Table', d:'A team members table with avatars, role, coloured status pills and a row actions menu button.', l:'Easy', s:'.clb-users', p:'center', tags:['table','avatars','status'],
h:`<div class="clb-users">
<table>
  <caption>Team members</caption>
  <thead><tr><th scope="col">Member</th><th scope="col">Role</th><th scope="col">Status</th><th scope="col"><span class="clb-sr">Actions</span></th></tr></thead>
  <tbody>
    <tr><td><span class="av" style="background:#B9F36B">MJ</span><span><b>Maya Johnson</b><small>maya@example.com</small></span></td><td>Owner</td><td><span class="st on">Active</span></td><td><button type="button" aria-label="Actions for Maya Johnson">&#8943;</button></td></tr>
    <tr><td><span class="av" style="background:#A78BFA">RT</span><span><b>Ravi Tan</b><small>ravi@example.com</small></span></td><td>Editor</td><td><span class="st inv">Invited</span></td><td><button type="button" aria-label="Actions for Ravi Tan">&#8943;</button></td></tr>
    <tr><td><span class="av" style="background:#F5C76B">LS</span><span><b>Lena Schmidt</b><small>lena@example.com</small></span></td><td>Viewer</td><td><span class="st off">Suspended</span></td><td><button type="button" aria-label="Actions for Lena Schmidt">&#8943;</button></td></tr>
  </tbody>
</table>
</div>`,
css:`.clb-users{position:relative;box-sizing:border-box;width:min(680px,100%);overflow-x:auto;border-radius:14px;border:1px solid #343A3F;background:#22272B;font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.clb-users table{width:100%;border-collapse:collapse}
.clb-users caption{padding:14px 16px;text-align:left;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.clb-users th,.clb-users td{padding:12px 16px;text-align:left;border-top:1px solid #2B3136;white-space:nowrap}
.clb-users th{color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.05em;background:#1E2226}
.clb-users td:first-child{display:flex;align-items:center;gap:12px}
.clb-users .av{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;color:#151719;font-weight:700;font-size:12px}
.clb-users b{display:block;color:#F5F5F0}.clb-users small{color:#7A828A;font-size:12.5px}
.clb-users .st{display:inline-flex;align-items:center;gap:6px;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:700}
.clb-users .st::before{content:"";width:6px;height:6px;border-radius:50%;background:currentColor}
.clb-users .on{background:rgba(185,243,107,.12);color:#B9F36B}.clb-users .inv{background:rgba(167,139,250,.14);color:#C4B5FD}.clb-users .off{background:rgba(255,119,119,.12);color:#FF7777}
.clb-users button{width:32px;height:32px;border-radius:8px;border:0;background:none;color:#92999F;font-size:18px;cursor:pointer}
.clb-users button:hover{background:#2B3136;color:#F5F5F0}
.clb-users button:focus-visible{outline:2px solid #B9F36B}
.clb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}`, js:''});

R({c:'tables', n:'Inline Editable Table', d:'Double-click (or press Enter) on a cell to edit it in place; Enter saves, Escape cancels. Changes are announced.', l:'Advanced', s:'.clb-edit', p:'center', tags:['table','editable','inline'],
h:`<div class="clb-edit" data-edit>
<table>
  <caption>Price list <small>(double-click or press Enter on a cell to edit)</small></caption>
  <thead><tr><th scope="col">Item</th><th scope="col">SKU</th><th scope="col">Price</th></tr></thead>
  <tbody>
    <tr><td tabindex="0">Starter Kit</td><td tabindex="0">SK-001</td><td tabindex="0">$29</td></tr>
    <tr><td tabindex="0">Funnel Pack</td><td tabindex="0">FP-114</td><td tabindex="0">$49</td></tr>
    <tr><td tabindex="0">Icon Set</td><td tabindex="0">IC-220</td><td tabindex="0">$15</td></tr>
  </tbody>
</table>
<p class="clb-edit-s" role="status"></p>
</div>`,
css:`.clb-edit{box-sizing:border-box;width:min(560px,100%);font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.clb-edit table{width:100%;border-collapse:collapse;background:#22272B;border-radius:14px;overflow:hidden;border:1px solid #343A3F}
.clb-edit caption{padding:0 0 10px;text-align:left;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.clb-edit caption small{color:#7A828A;font:400 12.5px Inter,sans-serif}
.clb-edit th,.clb-edit td{padding:0 14px;height:44px;text-align:left;border-bottom:1px solid #2B3136}
.clb-edit th{background:#1E2226;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.clb-edit td{cursor:text}
.clb-edit td:hover{background:#262C30}
.clb-edit td:focus{outline:2px solid #B9F36B;outline-offset:-2px}
.clb-edit td input{width:100%;box-sizing:border-box;padding:7px 8px;border-radius:6px;border:1px solid #B9F36B;background:#151719;color:#F5F5F0;font:14px Inter,sans-serif;outline:none}
.clb-edit td.saved{animation:clb-saved 1s ease}
.clb-edit-s{min-height:18px;margin:8px 0 0;font-size:12.5px;color:#B9F36B}
@keyframes clb-saved{from{background:rgba(185,243,107,.25)}}
@media (prefers-reduced-motion:reduce){.clb-edit td.saved{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-edit]');if(!w)return;
var st=w.querySelector('.clb-edit-s');
function edit(td){if(td.querySelector('input'))return;var old=td.textContent,inp=document.createElement('input');inp.value=old;inp.setAttribute('aria-label','Edit '+w.querySelectorAll('th')[td.cellIndex].textContent);td.textContent='';td.appendChild(inp);inp.focus();inp.select();
function done(save){var v=save?inp.value.trim()||old:old;td.textContent=v;td.focus();if(save&&v!==old){td.classList.remove('saved');void td.offsetWidth;td.classList.add('saved');st.textContent='Saved: '+v;}}
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();done(true)}else if(e.key==='Escape'){done(false)}e.stopPropagation();});
inp.addEventListener('blur',function(){if(inp.isConnected)done(true)});}
w.querySelectorAll('tbody td').forEach(function(td){td.addEventListener('dblclick',function(){edit(td)});td.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();edit(td);}})});
})();`});

R({c:'tables', n:'Leaderboard Table', d:'A ranked leaderboard with medal colours for the top three, trend arrows and a highlighted "you" row.', l:'Easy', s:'.clb-lead', p:'center', tags:['table','ranking','gamification'],
h:`<div class="clb-lead">
<table>
  <caption>Affiliate leaderboard · December</caption>
  <thead><tr><th scope="col">#</th><th scope="col">Affiliate</th><th scope="col">Sales</th><th scope="col">Trend</th></tr></thead>
  <tbody>
    <tr class="g"><td>1</td><td>Jordan Lee</td><td>214</td><td class="up">&#9650; 3</td></tr>
    <tr class="s"><td>2</td><td>Priya Nair</td><td>198</td><td class="up">&#9650; 1</td></tr>
    <tr class="b"><td>3</td><td>Sam Ortiz</td><td>176</td><td class="dn">&#9660; 2</td></tr>
    <tr><td>4</td><td>Chen Wu</td><td>140</td><td class="eq">&#8212;</td></tr>
    <tr class="you"><td>5</td><td>You</td><td>133</td><td class="up">&#9650; 4</td></tr>
  </tbody>
</table>
</div>`,
css:`.clb-lead{box-sizing:border-box;width:min(520px,100%);font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.clb-lead table{width:100%;border-collapse:separate;border-spacing:0 6px}
.clb-lead caption{padding-bottom:6px;text-align:left;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clb-lead th{padding:6px 14px;text-align:left;color:#7A828A;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.clb-lead td{padding:12px 14px;background:#22272B;font-variant-numeric:tabular-nums}
.clb-lead td:first-child{border-radius:12px 0 0 12px;width:32px;font:700 15px "Space Grotesk",sans-serif;color:#F5F5F0}
.clb-lead td:last-child{border-radius:0 12px 12px 0;text-align:right}
.clb-lead td:nth-child(2){color:#F5F5F0;font-weight:600}
.clb-lead .g td:first-child{color:#F5C76B}.clb-lead .s td:first-child{color:#C9CDD1}.clb-lead .b td:first-child{color:#D9A066}
.clb-lead .g td{background:#2A2A24}
.clb-lead .you td{background:#283222;color:#F5F5F0}
.clb-lead .you td:first-child{box-shadow:inset 3px 0 0 #B9F36B}
.clb-lead .up{color:#B9F36B}.clb-lead .dn{color:#FF7777}.clb-lead .eq{color:#7A828A}`, js:''});

/* ================= CHARTS ================= */
R({c:'charts', n:'Animated CSS Bar Chart', d:'Vertical bar chart built with CSS grid; bars grow on load, values sit on top and the data stays readable as text.', l:'Easy', s:'.clb-bars', p:'center', tags:['chart','bars','css-only'],
h:`<figure class="clb-bars">
  <figcaption>Weekly signups</figcaption>
  <ul>
    <li style="--v:42"><b>42</b><span>Mon</span></li>
    <li style="--v:68"><b>68</b><span>Tue</span></li>
    <li style="--v:55"><b>55</b><span>Wed</span></li>
    <li style="--v:90"><b>90</b><span>Thu</span></li>
    <li style="--v:74"><b>74</b><span>Fri</span></li>
    <li style="--v:31"><b>31</b><span>Sat</span></li>
    <li style="--v:26"><b>26</b><span>Sun</span></li>
  </ul>
</figure>`,
css:`.clb-bars{box-sizing:border-box;margin:0;width:min(520px,100%);padding:20px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font-family:Inter,system-ui,sans-serif}
.clb-bars figcaption{color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif;margin-bottom:16px}
.clb-bars ul{display:grid;grid-template-columns:repeat(7,1fr);align-items:end;gap:10px;height:200px;margin:0;padding:0;list-style:none;border-bottom:1px solid #343A3F;background:repeating-linear-gradient(to top,#2B3136 0 1px,transparent 1px 50px)}
.clb-bars li{position:relative;height:calc(var(--v)*1%);border-radius:8px 8px 2px 2px;background:linear-gradient(to top,#8FD14A,#B9F36B);transform-origin:bottom;animation:clb-bars .9s cubic-bezier(.2,.7,.2,1) both}
.clb-bars li:nth-child(4){background:linear-gradient(to top,#8A6EF0,#A78BFA)}
.clb-bars li:nth-child(n){animation-delay:calc(var(--v)*0s)}
.clb-bars b{position:absolute;left:0;right:0;top:-20px;text-align:center;color:#F5F5F0;font-size:12px}
.clb-bars span{position:absolute;left:0;right:0;bottom:-24px;text-align:center;color:#92999F;font-size:12px}
.clb-bars ul{margin-bottom:26px}
@keyframes clb-bars{from{transform:scaleY(0)}}
@media (prefers-reduced-motion:reduce){.clb-bars li{animation:none}}`, js:''});

R({c:'charts', n:'SVG Line Chart with Tooltip', d:'A responsive SVG line chart with gradient fill, drawn from a data array, plus a hover/keyboard tooltip on each point.', l:'Advanced', s:'.clb-line', p:'center', tags:['chart','svg','line','tooltip'],
h:`<figure class="clb-line" data-line data-values="12,18,15,24,22,31,28,36,34,42,39,48" data-labels="Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec">
  <figcaption>Monthly revenue ($k) · up 300% this year</figcaption>
  <div class="clb-line-box"><svg viewBox="0 0 600 240" preserveAspectRatio="none" role="img" aria-label="Revenue rose from 12k in January to 48k in December"></svg><div class="clb-line-tip" hidden></div></div>
</figure>`,
css:`.clb-line{box-sizing:border-box;margin:0;width:min(620px,100%);padding:20px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font-family:Inter,system-ui,sans-serif}
.clb-line figcaption{margin-bottom:14px;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.clb-line-box{position:relative}
.clb-line svg{display:block;width:100%;height:220px;overflow:visible}
.clb-line .grid{stroke:#2B3136;stroke-width:1}
.clb-line .ln{fill:none;stroke:#B9F36B;stroke-width:3;stroke-linejoin:round;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:1;stroke-dashoffset:1;animation:clb-line 1.6s ease forwards}
.clb-line .pt{fill:#151719;stroke:#B9F36B;stroke-width:2;vector-effect:non-scaling-stroke;cursor:pointer;outline:none}
.clb-line .pt:hover,.clb-line .pt:focus{fill:#B9F36B}
.clb-line-tip{position:absolute;transform:translate(-50%,-130%);padding:6px 10px;border-radius:8px;background:#F5F5F0;color:#151719;font-size:12.5px;font-weight:700;white-space:nowrap;pointer-events:none}
@keyframes clb-line{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.clb-line .ln{animation:none;stroke-dashoffset:0}}`,
js:`(function(){
var f=document.querySelector('[data-line]');if(!f)return;
var v=f.dataset.values.split(',').map(Number),lb=f.dataset.labels.split(','),svg=f.querySelector('svg'),tip=f.querySelector('.clb-line-tip'),NS='http://www.w3.org/2000/svg',W=600,H=240,P=12;
var mx=Math.max.apply(0,v)*1.1,X=function(i){return P+i*(W-2*P)/(v.length-1)},Y=function(n){return H-P-n/mx*(H-2*P)};
function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);svg.appendChild(e);return e;}
var g=el('defs',{});g.innerHTML='<linearGradient id="clb-lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9F36B" stop-opacity=".35"/><stop offset="1" stop-color="#B9F36B" stop-opacity="0"/></linearGradient>';
for(var i=1;i<4;i++)el('line',{x1:0,x2:W,y1:i*H/4,y2:i*H/4,class:'grid'});
var d=v.map(function(n,i){return (i?'L':'M')+X(i)+' '+Y(n)}).join(' ');
el('path',{d:d+' L'+X(v.length-1)+' '+H+' L'+X(0)+' '+H+' Z',fill:'url(#clb-lg)'});
el('path',{d:d,class:'ln',pathLength:1});
v.forEach(function(n,i){var c=el('circle',{cx:X(i),cy:Y(n),r:5,class:'pt',tabindex:0,'aria-label':lb[i]+': $'+n+'k'});
function show(){var r=svg.getBoundingClientRect();tip.hidden=false;tip.textContent=lb[i]+' · $'+n+'k';tip.style.left=X(i)/W*r.width+'px';tip.style.top=Y(n)/H*r.height+'px';}
c.addEventListener('mouseenter',show);c.addEventListener('focus',show);c.addEventListener('mouseleave',function(){tip.hidden=true});c.addEventListener('blur',function(){tip.hidden=true});});
})();`});

R({c:'charts', n:'Donut Chart with Legend', d:'An SVG donut chart from data with a centre total, an accessible legend and segments that animate in.', l:'Medium', s:'.clb-donut', p:'center', tags:['chart','donut','svg'],
h:`<figure class="clb-donut" data-donut>
  <figcaption>Traffic sources</figcaption>
  <div class="clb-donut-in">
    <div class="clb-donut-ring"><svg viewBox="0 0 42 42" aria-hidden="true"></svg><p><b>12.4k</b><small>visits</small></p></div>
    <ul>
      <li data-v="45" data-c="#B9F36B">Organic <b>45%</b></li>
      <li data-v="25" data-c="#A78BFA">Social <b>25%</b></li>
      <li data-v="18" data-c="#5EE7F5">Email <b>18%</b></li>
      <li data-v="12" data-c="#F5C76B">Paid <b>12%</b></li>
    </ul>
  </div>
</figure>`,
css:`.clb-donut{box-sizing:border-box;margin:0;width:min(460px,100%);padding:20px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.clb-donut figcaption{font:700 16px "Space Grotesk",Inter,sans-serif;margin-bottom:14px}
.clb-donut-in{display:flex;flex-wrap:wrap;align-items:center;gap:24px}
.clb-donut-ring{position:relative;width:170px;height:170px}
.clb-donut svg{width:100%;height:100%;transform:rotate(-90deg)}
.clb-donut circle{fill:none;stroke-width:6;transition:stroke-dasharray 1s cubic-bezier(.2,.7,.2,1)}
.clb-donut-ring p{position:absolute;inset:0;display:grid;place-content:center;text-align:center;margin:0}
.clb-donut-ring b{font:700 26px "Space Grotesk",sans-serif}.clb-donut-ring small{color:#92999F}
.clb-donut ul{list-style:none;margin:0;padding:0;display:grid;gap:10px;flex:1;min-width:150px}
.clb-donut li{display:flex;align-items:center;gap:10px;font-size:14px;color:#C9CDD1}
.clb-donut li::before{content:"";width:12px;height:12px;border-radius:4px;background:var(--c)}
.clb-donut li b{margin-left:auto;color:#F5F5F0}
@media (prefers-reduced-motion:reduce){.clb-donut circle{transition:none}}`,
js:`(function(){
var f=document.querySelector('[data-donut]');if(!f)return;
var svg=f.querySelector('svg'),off=0,C=2*Math.PI*15.9155,NS='http://www.w3.org/2000/svg';
var bg=document.createElementNS(NS,'circle');bg.setAttribute('cx',21);bg.setAttribute('cy',21);bg.setAttribute('r',15.9155);bg.style.stroke='#2B3136';svg.appendChild(bg);
f.querySelectorAll('li').forEach(function(li){var v=+li.dataset.v;li.style.setProperty('--c',li.dataset.c);var c=document.createElementNS(NS,'circle');c.setAttribute('cx',21);c.setAttribute('cy',21);c.setAttribute('r',15.9155);c.style.stroke=li.dataset.c;c.style.strokeDasharray='0 100';c.style.strokeDashoffset=-off;svg.appendChild(c);var g=v-.8;requestAnimationFrame(function(){requestAnimationFrame(function(){c.style.strokeDasharray=g+' '+(100-g)})});off+=v;});
})();`});

R({c:'charts', n:'Horizontal Ranking Bars', d:'Labelled horizontal bars for "top 5" lists; widths come from CSS variables and the value is printed at the end.', l:'Easy', s:'.clb-hbar', p:'center', tags:['chart','bars','ranking'],
h:`<figure class="clb-hbar">
  <figcaption>Top countries by visitors</figcaption>
  <ol>
    <li style="--v:100%"><span>United States</span><b>8,420</b></li>
    <li style="--v:64%"><span>United Kingdom</span><b>5,390</b></li>
    <li style="--v:51%"><span>Philippines</span><b>4,295</b></li>
    <li style="--v:38%"><span>Canada</span><b>3,200</b></li>
    <li style="--v:22%"><span>Australia</span><b>1,850</b></li>
  </ol>
</figure>`,
css:`.clb-hbar{box-sizing:border-box;margin:0;width:min(480px,100%);padding:20px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font-family:Inter,system-ui,sans-serif}
.clb-hbar figcaption{color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif;margin-bottom:14px}
.clb-hbar ol{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.clb-hbar li{position:relative;display:flex;justify-content:space-between;padding:10px 12px;border-radius:10px;overflow:hidden;color:#F5F5F0;font-size:14px}
.clb-hbar li::before{content:"";position:absolute;inset:0 auto 0 0;width:var(--v);background:linear-gradient(90deg,rgba(185,243,107,.32),rgba(185,243,107,.12));border-radius:10px;z-index:0;animation:clb-hbar 1s cubic-bezier(.2,.7,.2,1) both}
.clb-hbar li:nth-child(n+2)::before{background:linear-gradient(90deg,rgba(167,139,250,.3),rgba(167,139,250,.1))}
.clb-hbar span,.clb-hbar b{position:relative}
.clb-hbar b{font-variant-numeric:tabular-nums}
@keyframes clb-hbar{from{width:0}}
@media (prefers-reduced-motion:reduce){.clb-hbar li::before{animation:none}}`, js:''});

R({c:'charts', n:'Stacked Bar Comparison', d:'100% stacked bars comparing segments across groups, with a shared legend and percentage labels inside each segment.', l:'Medium', s:'.clb-stk', p:'center', tags:['chart','stacked','comparison'],
h:`<figure class="clb-stk">
  <figcaption>Device split by campaign</figcaption>
  <ul class="clb-stk-legend"><li class="m">Mobile</li><li class="d">Desktop</li><li class="t">Tablet</li></ul>
  <dl>
    <dt>Spring Sale</dt><dd><span class="m" style="--v:62%">62%</span><span class="d" style="--v:30%">30%</span><span class="t" style="--v:8%"><span class="clb-sr">8%</span></span></dd>
    <dt>Webinar</dt><dd><span class="m" style="--v:41%">41%</span><span class="d" style="--v:51%">51%</span><span class="t" style="--v:8%"><span class="clb-sr">8%</span></span></dd>
    <dt>Newsletter</dt><dd><span class="m" style="--v:55%">55%</span><span class="d" style="--v:35%">35%</span><span class="t" style="--v:10%">10%</span></dd>
  </dl>
</figure>`,
css:`.clb-stk{box-sizing:border-box;margin:0;width:min(560px,100%);padding:20px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.clb-stk figcaption{font:700 16px "Space Grotesk",Inter,sans-serif}
.clb-stk-legend{display:flex;gap:16px;list-style:none;margin:10px 0 16px;padding:0;font-size:13px;color:#C9CDD1}
.clb-stk-legend li::before{content:"";display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;background:var(--c)}
.clb-stk .m{--c:#B9F36B}.clb-stk .d{--c:#A78BFA}.clb-stk .t{--c:#5EE7F5}
.clb-stk dl{display:grid;grid-template-columns:auto 1fr;gap:12px 14px;align-items:center;margin:0}
.clb-stk dt{font-size:13.5px;color:#C9CDD1}
.clb-stk dd{display:flex;margin:0;height:30px;border-radius:8px;overflow:hidden}
.clb-stk dd>span{width:var(--v);display:grid;place-items:center;background:var(--c);color:#151719;font-size:12px;font-weight:700;animation:clb-stk .9s cubic-bezier(.2,.7,.2,1) both}
.clb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@keyframes clb-stk{from{width:0}}
@media (prefers-reduced-motion:reduce){.clb-stk dd>span{animation:none}}`, js:''});

R({c:'charts', n:'Contribution Heatmap', d:'A GitHub-style activity heatmap generated from data, with five intensity levels, a legend and per-day labels.', l:'Medium', s:'.clb-heat', p:'center', tags:['chart','heatmap','calendar'],
h:`<figure class="clb-heat" data-heat>
  <figcaption>Publishing activity · last 20 weeks</figcaption>
  <div class="clb-heat-grid" role="img" aria-label="Activity heatmap, busiest in recent weeks"></div>
  <p class="clb-heat-leg">Less <i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i> More</p>
</figure>`,
css:`.clb-heat{box-sizing:border-box;margin:0;width:min(520px,100%);padding:20px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.clb-heat figcaption{font:700 16px "Space Grotesk",Inter,sans-serif;margin-bottom:14px}
.clb-heat-grid{display:grid;grid-template-rows:repeat(7,1fr);grid-auto-flow:column;grid-auto-columns:1fr;gap:4px}
.clb-heat-grid i,.clb-heat-leg i{display:block;aspect-ratio:1;border-radius:3px}
.clb-heat .l0{background:#2B3136}.clb-heat .l1{background:rgba(185,243,107,.25)}.clb-heat .l2{background:rgba(185,243,107,.5)}.clb-heat .l3{background:rgba(185,243,107,.75)}.clb-heat .l4{background:#B9F36B}
.clb-heat-leg{display:flex;align-items:center;justify-content:flex-end;gap:4px;margin:12px 0 0;color:#92999F;font-size:12px}
.clb-heat-leg i{width:12px}`,
js:`(function(){
var f=document.querySelector('[data-heat]');if(!f)return;
var g=f.querySelector('.clb-heat-grid'),seed=7;function rnd(){seed=(seed*9301+49297)%233280;return seed/233280;}
var now=new Date();for(var i=139;i>=0;i--){var d=new Date(now);d.setDate(now.getDate()-i);var n=Math.floor(rnd()*5*(1-i/200));var c=document.createElement('i');c.className='l'+Math.min(4,n);c.title=d.toDateString()+': '+n+' posts';g.appendChild(c);}
})();`});

R({c:'charts', n:'Semi-Circle Gauge', d:'A half-circle gauge for scores like page speed or NPS, with colour zones and an animated needle value.', l:'Medium', s:'.clb-gauge', p:'center', tags:['chart','gauge','score'],
h:`<figure class="clb-gauge" data-gauge data-value="82">
  <svg viewBox="0 0 200 110" role="img" aria-label="Performance score 82 out of 100">
    <path d="M20 100a80 80 0 0 1 160 0" class="bg"/>
    <path d="M20 100a80 80 0 0 1 160 0" class="fg" pathLength="100"/>
  </svg>
  <figcaption><b>0</b><span>Performance</span></figcaption>
</figure>`,
css:`.clb-gauge{margin:0;width:260px;padding:20px;border-radius:16px;background:#22272B;border:1px solid #343A3F;text-align:center;font-family:Inter,system-ui,sans-serif}
.clb-gauge svg{width:100%}
.clb-gauge path{fill:none;stroke-width:14;stroke-linecap:round}
.clb-gauge .bg{stroke:#2B3136}
.clb-gauge .fg{stroke:var(--c,#B9F36B);stroke-dasharray:100;stroke-dashoffset:100;transition:stroke-dashoffset 1.4s cubic-bezier(.2,.7,.2,1)}
.clb-gauge figcaption{margin-top:-46px}
.clb-gauge b{display:block;color:#F5F5F0;font:700 40px "Space Grotesk",sans-serif;font-variant-numeric:tabular-nums}
.clb-gauge span{color:#92999F;font-size:13px}
@media (prefers-reduced-motion:reduce){.clb-gauge .fg{transition:none}}`,
js:`(function(){
var f=document.querySelector('[data-gauge]');if(!f)return;
var v=+f.dataset.value,p=f.querySelector('.fg'),b=f.querySelector('b');
f.style.setProperty('--c',v>=90?'#B9F36B':v>=50?'#F5C76B':'#FF7777');
requestAnimationFrame(function(){p.style.strokeDashoffset=100-v});
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches,t0=null;
if(reduce){b.textContent=v;return;}
(function tick(t){t0=t0||t;var k=Math.min(1,(t-t0)/1400);b.textContent=Math.round(v*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick);})(performance.now());
})();`});

R({c:'charts', n:'Sparkline KPI Row', d:'Three compact KPI tiles each with an inline SVG sparkline drawn from data and a coloured delta.', l:'Easy', s:'.clb-spark', p:'center', tags:['chart','sparkline','kpi'],
h:`<div class="clb-spark" data-spark>
  <article data-v="4,6,5,8,7,9,12"><p>Visitors</p><b>12.4k</b><span class="up">+18%</span><svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"></svg></article>
  <article data-v="9,8,8,6,7,5,4"><p>Bounce rate</p><b>38%</b><span class="dn">-6%</span><svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"></svg></article>
  <article data-v="2,3,3,5,4,6,7"><p>Sales</p><b>$8.2k</b><span class="up">+24%</span><svg viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true"></svg></article>
</div>`,
css:`.clb-spark{box-sizing:border-box;display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;width:min(640px,100%);font-family:Inter,system-ui,sans-serif}
.clb-spark article{display:grid;grid-template-columns:1fr auto;align-items:baseline;padding:16px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.clb-spark p{grid-column:1/-1;margin:0 0 4px;color:#92999F;font-size:13px}
.clb-spark b{color:#F5F5F0;font:700 24px "Space Grotesk",sans-serif}
.clb-spark span{font-size:12.5px;font-weight:700}
.clb-spark .up{color:#B9F36B}.clb-spark .dn{color:#B9F36B}
.clb-spark svg{grid-column:1/-1;width:100%;height:36px;margin-top:10px}
.clb-spark polyline{fill:none;stroke:#A78BFA;stroke-width:2;vector-effect:non-scaling-stroke;stroke-linejoin:round}`,
js:`(function(){
document.querySelectorAll('[data-spark] article').forEach(function(a){var v=a.dataset.v.split(',').map(Number),mx=Math.max.apply(0,v),mn=Math.min.apply(0,v);
var pts=v.map(function(n,i){return (i*100/(v.length-1)).toFixed(1)+','+(28-(n-mn)/(mx-mn||1)*26).toFixed(1)}).join(' ');
a.querySelector('svg').innerHTML='<polyline points="'+pts+'"/>';});
})();`});

/* ================= STATS ================= */
R({c:'stats', n:'Trend Stat Cards', d:'Four metric cards with icon, value, an up or down trend chip and "vs last month" context.', l:'Easy', s:'.clb-trend', p:'center', tags:['kpi','dashboard','trend'],
h:`<div class="clb-trend">
  <article><i aria-hidden="true">&#36;</i><p>Revenue</p><b>$48,210</b><span class="up">&#9650; 12.5% <small>vs last month</small></span></article>
  <article><i aria-hidden="true">&#9787;</i><p>New customers</p><b>1,284</b><span class="up">&#9650; 8.1% <small>vs last month</small></span></article>
  <article><i aria-hidden="true">&#8635;</i><p>Refunds</p><b>23</b><span class="dn">&#9660; 3.2% <small>vs last month</small></span></article>
  <article><i aria-hidden="true">&#9201;</i><p>Avg. session</p><b>4m 12s</b><span class="up">&#9650; 0.4% <small>vs last month</small></span></article>
</div>`,
css:`.clb-trend{box-sizing:border-box;display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;width:min(820px,100%);font-family:Inter,system-ui,sans-serif}
.clb-trend article{padding:18px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clb-trend i{display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:rgba(185,243,107,.12);color:#B9F36B;font-style:normal;font-size:16px;margin-bottom:12px}
.clb-trend article:nth-child(even) i{background:rgba(167,139,250,.14);color:#A78BFA}
.clb-trend p{margin:0;color:#92999F;font-size:13px}
.clb-trend b{display:block;margin:4px 0 8px;color:#F5F5F0;font:700 26px "Space Grotesk",sans-serif}
.clb-trend span{font-size:12.5px;font-weight:700}
.clb-trend small{color:#7A828A;font-weight:400}
.clb-trend .up{color:#B9F36B}.clb-trend .dn{color:#FF7777}`, js:''});

R({c:'stats', n:'Before / After Stat Compare', d:'A two-number comparison showing the old value, the new value and the improvement in a highlighted badge.', l:'Easy', s:'.clb-cmp', p:'center', tags:['comparison','results','case-study'],
h:`<div class="clb-cmp">
  <p class="clb-cmp-t">Checkout conversion rate</p>
  <div class="row">
    <div><small>Before</small><b class="old">1.8%</b></div>
    <span class="arr" aria-hidden="true">&#8594;</span>
    <div><small>After Codely</small><b>4.6%</b></div>
  </div>
  <p class="badge">+156% improvement in 30 days</p>
</div>`,
css:`.clb-cmp{box-sizing:border-box;width:min(440px,100%);padding:24px;border-radius:18px;background:#22272B;border:1px solid #343A3F;text-align:center;font-family:Inter,system-ui,sans-serif}
.clb-cmp-t{margin:0 0 16px;color:#C9CDD1;font-weight:600}
.clb-cmp .row{display:flex;justify-content:center;align-items:center;gap:22px}
.clb-cmp small{display:block;color:#7A828A;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.clb-cmp b{font:700 44px "Space Grotesk",sans-serif;color:#B9F36B}
.clb-cmp b.old{color:#92999F;text-decoration:line-through;text-decoration-color:rgba(255,119,119,.7);font-size:34px}
.clb-cmp .arr{color:#A78BFA;font-size:28px}
.clb-cmp .badge{display:inline-block;margin:16px 0 0;padding:6px 14px;border-radius:999px;background:rgba(185,243,107,.14);color:#B9F36B;font-weight:700;font-size:13px}`, js:''});

R({c:'stats', n:'Mini Progress Stat Tiles', d:'Goal tiles that combine a big number with a small progress bar toward a target and a percentage.', l:'Easy', s:'.clb-mini', p:'center', tags:['goals','progress','kpi'],
h:`<div class="clb-mini">
  <article style="--p:72%"><p>Monthly sales goal</p><b>$7,200 <small>/ $10k</small></b><div class="bar" role="progressbar" aria-valuenow="72" aria-valuemin="0" aria-valuemax="100" aria-label="72% of sales goal"><i></i></div></article>
  <article style="--p:45%"><p>Email subscribers</p><b>4,500 <small>/ 10k</small></b><div class="bar" role="progressbar" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100" aria-label="45% of subscriber goal"><i></i></div></article>
  <article style="--p:90%"><p>Course completions</p><b>180 <small>/ 200</small></b><div class="bar" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100" aria-label="90% of completions goal"><i></i></div></article>
</div>`,
css:`.clb-mini{box-sizing:border-box;display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;width:min(700px,100%);font-family:Inter,system-ui,sans-serif}
.clb-mini article{padding:18px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clb-mini p{margin:0 0 4px;color:#92999F;font-size:13px}
.clb-mini b{color:#F5F5F0;font:700 22px "Space Grotesk",sans-serif}
.clb-mini small{color:#7A828A;font:500 13px Inter,sans-serif}
.clb-mini .bar{height:8px;margin-top:12px;border-radius:999px;background:#2B3136;overflow:hidden}
.clb-mini .bar i{display:block;height:100%;width:var(--p);border-radius:inherit;background:linear-gradient(90deg,#B9F36B,#A78BFA);animation:clb-mini 1.2s cubic-bezier(.2,.7,.2,1) both}
@keyframes clb-mini{from{width:0}}
@media (prefers-reduced-motion:reduce){.clb-mini .bar i{animation:none}}`, js:''});

R({c:'stats', n:'Live Visitor Counter', d:'A "people viewing now" widget with a pulsing live dot and a number that gently ticks up and down.', l:'Easy', s:'.clb-live', p:'center', tags:['live','social-proof','counter'],
h:`<div class="clb-live" data-live><span class="dot" aria-hidden="true"></span><p><b>37</b> people are viewing this page</p></div>`,
css:`.clb-live{display:inline-flex;align-items:center;gap:12px;padding:12px 18px;border-radius:999px;background:#22272B;border:1px solid #343A3F;color:#C9CDD1;font:14px Inter,system-ui,sans-serif}
.clb-live p{margin:0}
.clb-live b{display:inline-block;min-width:2ch;color:#F5F5F0;font-variant-numeric:tabular-nums;transition:transform .3s}
.clb-live b.bump{transform:translateY(-3px);color:#B9F36B}
.clb-live .dot{position:relative;width:10px;height:10px;border-radius:50%;background:#FF7777}
.clb-live .dot::after{content:"";position:absolute;inset:0;border-radius:50%;background:#FF7777;animation:clb-live 1.6s ease-out infinite}
@keyframes clb-live{to{transform:scale(2.8);opacity:0}}
@media (prefers-reduced-motion:reduce){.clb-live .dot::after{animation:none}.clb-live b{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-live]');if(!w)return;
var b=w.querySelector('b'),n=+b.textContent;
setInterval(function(){n=Math.max(12,n+Math.round(Math.random()*4-2));b.textContent=n;b.classList.add('bump');setTimeout(function(){b.classList.remove('bump')},300);},3500);
})();`});

/* ================= TIMELINES ================= */
R({c:'timeline', n:'Order Tracking Timeline', d:'A delivery tracker with completed, current and upcoming steps, timestamps and a progress line.', l:'Easy', s:'.clb-track', p:'center', tags:['order','tracking','ecommerce'],
h:`<section class="clb-track" aria-labelledby="clb-track-h">
  <h3 id="clb-track-h">Order #1042 · Arriving Thursday</h3>
  <ol>
    <li class="done"><b>Order placed</b><time>Mon, 9:14 AM</time></li>
    <li class="done"><b>Packed</b><time>Mon, 3:40 PM</time></li>
    <li class="cur" aria-current="step"><b>Out for delivery</b><time>Wed, 8:02 AM</time></li>
    <li><b>Delivered</b><time>Expected Thu</time></li>
  </ol>
</section>`,
css:`.clb-track{box-sizing:border-box;width:min(420px,100%);padding:22px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.clb-track h3{margin:0 0 18px;font:700 16px "Space Grotesk",Inter,sans-serif}
.clb-track ol{list-style:none;margin:0;padding:0}
.clb-track li{position:relative;padding:0 0 22px 36px}
.clb-track li:last-child{padding-bottom:0}
.clb-track li::before{content:"";position:absolute;left:0;top:0;width:20px;height:20px;border-radius:50%;border:2px solid #343A3F;background:#151719;box-sizing:border-box}
.clb-track li::after{content:"";position:absolute;left:9px;top:22px;bottom:2px;width:2px;background:#343A3F}
.clb-track li:last-child::after{display:none}
.clb-track li.done::before{background:#B9F36B;border-color:#B9F36B;content:"\\2713";color:#151719;font-size:11px;font-weight:900;display:grid;place-items:center}
.clb-track li.done::after{background:#B9F36B}
.clb-track li.cur::before{border-color:#B9F36B;box-shadow:0 0 0 5px rgba(185,243,107,.18)}
.clb-track b{display:block;font-size:14.5px}
.clb-track li:not(.done):not(.cur) b{color:#92999F}
.clb-track time{color:#7A828A;font-size:12.5px}`, js:''});

R({c:'timeline', n:'Changelog Feed', d:'A product changelog with version tags, dates, and New / Improved / Fixed labels per entry.', l:'Easy', s:'.clb-log', p:'center', tags:['changelog','releases','updates'],
h:`<section class="clb-log" aria-label="Changelog">
  <article><header><span class="v">v2.4</span><time datetime="2026-12-08">Dec 8, 2026</time></header><h3>AI Studio and project folders</h3><ul><li><i class="n">New</i> Describe a section and get code.</li><li><i class="i">Improved</i> Search is 3× faster.</li></ul></article>
  <article><header><span class="v">v2.3</span><time datetime="2026-11-20">Nov 20, 2026</time></header><h3>Brand kits</h3><ul><li><i class="n">New</i> Save colour and font presets.</li><li><i class="f">Fixed</i> Copy button on Safari.</li></ul></article>
</section>`,
css:`.clb-log{box-sizing:border-box;width:min(560px,100%);font-family:Inter,system-ui,sans-serif;color:#C9CDD1}
.clb-log article{position:relative;padding:0 0 26px 26px;border-left:2px solid #343A3F}
.clb-log article::before{content:"";position:absolute;left:-7px;top:4px;width:12px;height:12px;border-radius:50%;background:#B9F36B;box-shadow:0 0 0 4px #151719}
.clb-log header{display:flex;align-items:center;gap:10px;margin-bottom:6px}
.clb-log .v{padding:2px 9px;border-radius:6px;background:#2B3136;color:#F5F5F0;font:700 12px "JetBrains Mono",monospace}
.clb-log time{color:#7A828A;font-size:13px}
.clb-log h3{margin:0 0 8px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clb-log ul{list-style:none;margin:0;padding:0;display:grid;gap:6px;font-size:14px}
.clb-log i{display:inline-block;width:72px;margin-right:6px;padding:2px 0;border-radius:6px;text-align:center;font-style:normal;font-size:11.5px;font-weight:700}
.clb-log .n{background:rgba(185,243,107,.14);color:#B9F36B}.clb-log .i{background:rgba(167,139,250,.16);color:#C4B5FD}.clb-log .f{background:rgba(245,199,107,.14);color:#F5C76B}`, js:''});

R({c:'timeline', n:'Animated Journey Timeline', d:'A vertical milestone timeline whose centre line draws downward and whose items fade in as you scroll.', l:'Medium', s:'.clb-journey', p:'full', tags:['milestones','scroll','about'],
h:`<section class="clb-journey" data-journey>
  <ol>
    <li><time>2023</time><h3>The idea</h3><p>Two freelancers tired of rebuilding the same buttons.</p></li>
    <li><time>2024</time><h3>First 100 recipes</h3><p>Launched to a small community of funnel builders.</p></li>
    <li><time>2025</time><h3>10,000 makers</h3><p>Added platform guides for every major builder.</p></li>
    <li><time>2026</time><h3>Codely 2.0</h3><p>AI Studio, playground and 450+ components.</p></li>
  </ol>
</section>`,
css:`.clb-journey{padding:40px 24px;background:#151719;font-family:Inter,system-ui,sans-serif}
.clb-journey ol{position:relative;max-width:560px;margin:0 auto;padding:0 0 0 40px;list-style:none}
.clb-journey ol::before{content:"";position:absolute;left:11px;top:0;width:2px;height:100%;background:#2B3136}
.clb-journey ol::after{content:"";position:absolute;left:11px;top:0;width:2px;height:calc(var(--p,1)*100%);background:linear-gradient(#B9F36B,#A78BFA)}
.clb-journey li{position:relative;padding-bottom:34px}
.clb-journey li::before{content:"";position:absolute;left:-36px;top:4px;width:14px;height:14px;border-radius:50%;background:#151719;border:2px solid #B9F36B}
.clb-journey time{color:#B9F36B;font:700 13px "JetBrains Mono",monospace}
.clb-journey h3{margin:4px 0;color:#F5F5F0;font:700 20px "Space Grotesk",Inter,sans-serif}
.clb-journey p{margin:0;color:#92999F}
.clb-journey.js li{opacity:0;transform:translateX(16px);transition:opacity .6s,transform .6s}
.clb-journey.js li.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.clb-journey.js li{opacity:1;transform:none;transition:none}}`,
js:`(function(){
var s=document.querySelector('[data-journey]');if(!s||!('IntersectionObserver' in window))return;
var ol=s.querySelector('ol');s.classList.add('js');ol.style.setProperty('--p',0);
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.4});
s.querySelectorAll('li').forEach(function(li){io.observe(li)});
function u(){var r=ol.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.7-r.top)/r.height));ol.style.setProperty('--p',p.toFixed(3))}
addEventListener('scroll',u,{passive:true});u();
})();`});

/* ================= PROGRESS ================= */
R({c:'progress', n:'Segmented Step Progress', d:'A progress bar split into equal segments (like story bars) that fill one by one, with Back and Next controls.', l:'Easy', s:'.clb-seg', p:'center', tags:['steps','segments','onboarding'],
h:`<div class="clb-seg" data-seg data-steps="5">
  <div class="bars" role="progressbar" aria-valuemin="1" aria-valuemax="5" aria-valuenow="2" aria-label="Onboarding progress"></div>
  <p>Step <b>2</b> of 5</p>
  <div class="ctl"><button type="button" data-d="-1">Back</button><button type="button" data-d="1">Next</button></div>
</div>`,
css:`.clb-seg{box-sizing:border-box;width:min(420px,100%);font-family:Inter,system-ui,sans-serif;color:#C9CDD1}
.clb-seg .bars{display:flex;gap:6px}
.clb-seg .bars i{flex:1;height:6px;border-radius:999px;background:#2B3136;overflow:hidden}
.clb-seg .bars i::after{content:"";display:block;height:100%;width:0;background:#B9F36B;transition:width .4s ease}
.clb-seg .bars i.on::after{width:100%}
.clb-seg p{margin:12px 0;font-size:14px}.clb-seg b{color:#F5F5F0}
.clb-seg .ctl{display:flex;gap:8px}
.clb-seg button{padding:9px 16px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clb-seg button[data-d="1"]{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clb-seg button:disabled{opacity:.4;cursor:not-allowed}
.clb-seg button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clb-seg .bars i::after{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-seg]');if(!w)return;
var n=+w.dataset.steps,bars=w.querySelector('.bars'),b=w.querySelector('b'),cur=2,btns=w.querySelectorAll('[data-d]');
for(var i=0;i<n;i++)bars.appendChild(document.createElement('i'));
function draw(){[].forEach.call(bars.children,function(x,i){x.classList.toggle('on',i<cur)});bars.setAttribute('aria-valuenow',cur);b.textContent=cur;btns[0].disabled=cur<=1;btns[1].disabled=cur>=n;}
btns.forEach(function(x){x.addEventListener('click',function(){cur=Math.min(n,Math.max(1,cur+ +x.dataset.d));draw();})});draw();
})();`});

R({c:'progress', n:'File Upload Progress List', d:'A list of uploading files with individual progress bars, sizes, a complete check and a cancel button per file.', l:'Medium', s:'.clb-up', p:'center', tags:['upload','files','progress'],
h:`<section class="clb-up" data-up aria-label="Uploads">
  <ul>
    <li data-size="2.4"><span class="ic" aria-hidden="true">PDF</span><div><b>brand-guide.pdf</b><small>0 of 2.4 MB</small><div class="bar"><i></i></div></div><button type="button" aria-label="Cancel brand-guide.pdf">&times;</button></li>
    <li data-size="8.1"><span class="ic" aria-hidden="true">PNG</span><div><b>hero-shot.png</b><small>0 of 8.1 MB</small><div class="bar"><i></i></div></div><button type="button" aria-label="Cancel hero-shot.png">&times;</button></li>
    <li data-size="1.2"><span class="ic" aria-hidden="true">ZIP</span><div><b>icons.zip</b><small>0 of 1.2 MB</small><div class="bar"><i></i></div></div><button type="button" aria-label="Cancel icons.zip">&times;</button></li>
  </ul>
  <p class="clb-sr" role="status"></p>
</section>`,
css:`.clb-up{box-sizing:border-box;width:min(460px,100%);font-family:Inter,system-ui,sans-serif}
.clb-up ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.clb-up li{display:flex;align-items:center;gap:12px;padding:14px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.clb-up .ic{display:grid;place-items:center;width:40px;height:40px;border-radius:10px;background:rgba(167,139,250,.16);color:#C4B5FD;font:700 10px Inter,sans-serif;flex:none}
.clb-up li>div{flex:1;min-width:0}
.clb-up b{display:block;color:#F5F5F0;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.clb-up small{color:#7A828A;font-size:12px}
.clb-up .bar{height:5px;margin-top:8px;border-radius:999px;background:#2B3136;overflow:hidden}
.clb-up .bar i{display:block;height:100%;width:0;background:#A78BFA;transition:width .3s linear}
.clb-up li.ok .bar i{background:#B9F36B}
.clb-up li.ok .ic{background:rgba(185,243,107,.14);color:#B9F36B}
.clb-up button{width:30px;height:30px;border:0;border-radius:50%;background:#2B3136;color:#F5F5F0;cursor:pointer;font-size:16px;flex:none}
.clb-up li.ok button{background:#B9F36B;color:#151719}
.clb-up button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clb-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.clb-up,.clb-up *,.clb-up::before,.clb-up::after,.clb-up *::before,.clb-up *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-up]');if(!w)return;
var st=w.querySelector('[role=status]');
w.querySelectorAll('li').forEach(function(li,k){var size=+li.dataset.size,p=0,bar=li.querySelector('.bar i'),sm=li.querySelector('small'),btn=li.querySelector('button'),name=li.querySelector('b').textContent;
var t=setInterval(function(){p=Math.min(100,p+Math.random()*12+3);bar.style.width=p+'%';sm.textContent=(size*p/100).toFixed(1)+' of '+size+' MB';if(p>=100){clearInterval(t);li.classList.add('ok');sm.textContent=size+' MB · Uploaded';btn.innerHTML='\\u2713';btn.setAttribute('aria-label',name+' uploaded');btn.disabled=true;st.textContent=name+' uploaded.';}},300+k*120);
btn.addEventListener('click',function(){clearInterval(t);li.remove();st.textContent=name+' cancelled.';});});
})();`});

R({c:'progress', n:'Gradient Goal Thermometer', d:'A fundraising-style vertical thermometer that fills to the raised amount with milestone ticks and a label.', l:'Medium', s:'.clb-thermo', p:'center', tags:['goal','fundraising','vertical'],
h:`<figure class="clb-thermo" style="--p:68">
  <div class="tube" role="progressbar" aria-valuemin="0" aria-valuemax="50000" aria-valuenow="34000" aria-label="Raised $34,000 of $50,000"><i></i><span style="--t:25">$12.5k</span><span style="--t:50">$25k</span><span style="--t:75">$37.5k</span></div>
  <figcaption><b>$34,000</b> raised<br><small>of $50,000 goal · 68%</small></figcaption>
</figure>`,
css:`.clb-thermo{display:flex;align-items:flex-end;gap:22px;margin:0;font-family:Inter,system-ui,sans-serif}
.clb-thermo .tube{position:relative;width:34px;height:260px;border-radius:999px;background:#22272B;border:1px solid #343A3F}
.clb-thermo .tube i{position:absolute;left:4px;right:4px;bottom:4px;height:calc((100% - 8px)*var(--p)/100);border-radius:999px;background:linear-gradient(to top,#A78BFA,#B9F36B);animation:clb-thermo 1.6s cubic-bezier(.2,.7,.2,1) both}
.clb-thermo .tube span{position:absolute;left:calc(100% + 8px);bottom:calc(var(--t)*1%);transform:translateY(50%);color:#7A828A;font-size:11.5px;white-space:nowrap}
.clb-thermo .tube span::before{content:"";display:inline-block;width:8px;height:1px;margin-right:4px;vertical-align:middle;background:#343A3F}
.clb-thermo figcaption{padding-left:50px;color:#C9CDD1}
.clb-thermo b{color:#F5F5F0;font:700 30px "Space Grotesk",sans-serif}
.clb-thermo small{color:#92999F}
@keyframes clb-thermo{from{height:0}}
@media (prefers-reduced-motion:reduce){.clb-thermo .tube i{animation:none}}`, js:''});
