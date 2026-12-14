/* Codely UI Library — recipes part 7: Badges & Chips, Avatars, Cursor Effects, Toggles & Switches, Counters & Stats, Timelines & Steps */

/* ================= BADGES & CHIPS ================= */
R({c:'badges',n:'Status Badge Set',d:'Pill badges for Active, Pending, Failed and Draft with a coloured dot.',l:'Easy',s:'.cl-sbadge',
h:`<div class="cl-sbadge-w"><span class="cl-sbadge ok">Active</span><span class="cl-sbadge wa">Pending</span><span class="cl-sbadge er">Failed</span><span class="cl-sbadge mu">Draft</span></div>`,
css:`.cl-sbadge-w{display:flex;gap:8px;flex-wrap:wrap}
.cl-sbadge{--c:#B9F36B;display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;font-size:13px;font-weight:600;color:var(--c);background:color-mix(in srgb,var(--c) 14%,transparent);border:1px solid color-mix(in srgb,var(--c) 35%,transparent)}
.cl-sbadge::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--c)}
.cl-sbadge.wa{--c:#F5C76B}.cl-sbadge.er{--c:#FF7777}.cl-sbadge.mu{--c:#92999F}`});

R({c:'badges',n:'Removable Filter Chips',d:'Tag chips with an × button that removes them, plus a clear-all link.',l:'Easy',s:'.cl-chips',
h:`<div class="cl-chips"><span>Buttons <button aria-label="Remove Buttons">×</button></span><span>Dark mode <button aria-label="Remove Dark mode">×</button></span><span>Animated <button aria-label="Remove Animated">×</button></span><a href="#" class="clr">Clear all</a></div>`,
css:`.cl-chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.cl-chips span{display:inline-flex;align-items:center;gap:6px;padding:6px 6px 6px 12px;border-radius:999px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-size:14px;transition:.2s}
.cl-chips button{width:22px;height:22px;border-radius:50%;border:0;background:#343A3F;color:#F5F5F0;cursor:pointer;line-height:1}
.cl-chips button:hover{background:#FF7777}
.cl-chips .clr{color:#B9F36B;font-size:14px}
.cl-chips span.out{opacity:0;transform:scale(.8)}
@media (prefers-reduced-motion:reduce){.cl-chips,.cl-chips *,.cl-chips::before,.cl-chips::after,.cl-chips *::before,.cl-chips *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-chips').forEach(function(w){function rm(s){s.classList.add('out');setTimeout(function(){s.remove()},200)}
w.querySelectorAll('span button').forEach(function(b){b.onclick=function(){rm(b.parentElement)}});w.querySelector('.clr').onclick=function(e){e.preventDefault();w.querySelectorAll('span').forEach(rm)}});})();`});

R({c:'badges',n:'Selectable Choice Chips',d:'Multi-select chips built on checkboxes, for interests or filters.',l:'Easy',s:'.cl-cchip',
h:`<fieldset class="cl-cchip"><legend>Pick your interests</legend><label><input type="checkbox" checked><span>Design</span></label><label><input type="checkbox"><span>Marketing</span></label><label><input type="checkbox" checked><span>Code</span></label><label><input type="checkbox"><span>Copywriting</span></label><label><input type="checkbox"><span>Video</span></label></fieldset>`,
css:`.cl-cchip{border:0;padding:0;margin:0;display:flex;gap:8px;flex-wrap:wrap;max-width:380px;color:#F5F5F0}
.cl-cchip legend{margin-bottom:10px;font-weight:600}
.cl-cchip input{position:absolute;opacity:0}
.cl-cchip span{display:inline-block;padding:8px 14px;border-radius:999px;border:1px solid #343A3F;background:#22272B;cursor:pointer;font-size:14px;transition:.2s}
.cl-cchip input:checked+span{background:#B9F36B;color:#151719;border-color:#B9F36B}
.cl-cchip input:checked+span::before{content:"✓ "}
.cl-cchip input:focus-visible+span{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cl-cchip,.cl-cchip *,.cl-cchip::before,.cl-cchip::after,.cl-cchip *::before,.cl-cchip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'badges',n:'Ribbon Corner Badge',d:'Diagonal corner ribbon like “BESTSELLER” for product or pricing cards.',l:'Easy',s:'.cl-ribbon',
h:`<div class="cl-ribbon"><span>Bestseller</span><h4>Pro Bundle</h4><p>Everything you need.</p></div>`,
css:`.cl-ribbon{position:relative;overflow:hidden;width:240px;padding:40px 24px 28px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.cl-ribbon span{position:absolute;top:18px;right:-34px;width:140px;text-align:center;transform:rotate(45deg);background:#B9F36B;color:#151719;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;padding:5px 0}
.cl-ribbon h4{margin:0 0 6px;font-size:20px}.cl-ribbon p{margin:0;color:#92999F}`});

R({c:'badges',n:'Animated New Badge',d:'Glowing “NEW” badge with a pulsing ring for menu items or features.',l:'Easy',s:'.cl-newb',
h:`<a href="#" class="cl-newb-l">AI Builder <span class="cl-newb">New</span></a>`,
css:`.cl-newb-l{color:#F5F5F0;text-decoration:none;font-weight:600;display:inline-flex;align-items:center;gap:8px}
.cl-newb{position:relative;padding:2px 8px;border-radius:999px;background:#B9F36B;color:#151719;font-size:11px;font-weight:800;text-transform:uppercase}
.cl-newb::after{content:"";position:absolute;inset:0;border-radius:inherit;box-shadow:0 0 0 0 rgba(185,243,107,.7);animation:cl-newb 1.8s infinite}
@keyframes cl-newb{to{box-shadow:0 0 0 10px rgba(185,243,107,0)}}
@media (prefers-reduced-motion:reduce){.cl-newb::after{animation:none}}`});

R({c:'badges',n:'Gradient Border Tags',d:'Tags with a lime-to-violet gradient outline.',l:'Easy',s:'.cl-gtag',
h:`<div class="cl-gtag-w"><span class="cl-gtag">CSS</span><span class="cl-gtag">JavaScript</span><span class="cl-gtag">HTML</span><span class="cl-gtag">No-code</span></div>`,
css:`.cl-gtag-w{display:flex;gap:8px;flex-wrap:wrap}
.cl-gtag{padding:6px 14px;border-radius:999px;color:#F5F5F0;font-size:13px;font-weight:600;border:1.5px solid transparent;background:linear-gradient(#151719,#151719) padding-box,linear-gradient(90deg,#B9F36B,#A78BFA) border-box}`});

R({c:'badges',n:'Notification Count Badge',d:'Small red counter bubble that pops when the number changes.',l:'Easy',s:'.cl-ncb',
h:`<button class="cl-ncb" aria-label="Cart, 2 items">🛒<span>2</span></button><button class="cl-ncb-add">Add to cart</button>`,
css:`.cl-ncb{position:relative;width:52px;height:52px;border-radius:14px;border:1px solid #343A3F;background:#22272B;font-size:22px;cursor:pointer;margin-right:14px}
.cl-ncb span{position:absolute;top:-6px;right:-6px;min-width:22px;height:22px;padding:0 6px;border-radius:999px;background:#FF7777;color:#fff;font:700 12px/22px Inter,sans-serif;border:2px solid #151719}
.cl-ncb span.pop{animation:cl-ncb .4s}
@keyframes cl-ncb{40%{transform:scale(1.5)}}
.cl-ncb-add{padding:12px 18px;border-radius:10px;border:0;background:#B9F36B;color:#151719;font:inherit;font-weight:700;cursor:pointer}
/* a11y: contrast and focus */.cl-ncb{color:#999999}.cl-ncb > span{color:#ffffff}
/* a11y: contrast and focus */.cl-ncb > span{color:#151719}`,
js:`(function(){var b=document.querySelector('.cl-ncb'),s=b&&b.querySelector('span'),a=document.querySelector('.cl-ncb-add');if(!a)return;a.onclick=function(){var n=+s.textContent+1;s.textContent=n;b.setAttribute('aria-label','Cart, '+n+' items');s.classList.remove('pop');void s.offsetWidth;s.classList.add('pop')}})();`});

/* ================= AVATARS & PROFILES ================= */
R({c:'avatars',n:'Avatar Stack with Counter',d:'Overlapping avatars with a “+N” counter. Great for “joined by” social proof.',l:'Easy',s:'.cl-avs',
h:`<div class="cl-avs"><div class="st"><img src="{{IMG}}" alt="Ana"><img src="{{IMG}}" alt="Ben"><img src="{{IMG}}" alt="Cara"><img src="{{IMG}}" alt="Dev"><span>+2k</span></div><p>Join <b>2,000+</b> happy creators</p></div>`,
css:`.cl-avs{display:flex;align-items:center;gap:14px;color:#92999F}
.cl-avs .st{display:flex}
.cl-avs img,.cl-avs .st span{width:42px;height:42px;border-radius:50%;border:3px solid #151719;object-fit:cover;margin-left:-12px;transition:transform .2s}
.cl-avs img:first-child{margin-left:0}.cl-avs img:hover{transform:translateY(-4px);z-index:2}
.cl-avs .st span{display:grid;place-items:center;background:#B9F36B;color:#151719;font-size:12px;font-weight:800}
.cl-avs p{margin:0}.cl-avs b{color:#F5F5F0}
@media (prefers-reduced-motion:reduce){.cl-avs,.cl-avs *,.cl-avs::before,.cl-avs::after,.cl-avs *::before,.cl-avs *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'avatars',n:'Avatar with Status Dot',d:'Round avatars with online, away and offline indicators.',l:'Easy',s:'.cl-avst',
h:`<div class="cl-avst-w"><span class="cl-avst on"><img src="{{IMG}}" alt="Online user"></span><span class="cl-avst aw"><img src="{{IMG}}" alt="Away user"></span><span class="cl-avst off"><img src="{{IMG}}" alt="Offline user"></span></div>`,
css:`.cl-avst-w{display:flex;gap:16px}
.cl-avst{position:relative;display:inline-block}
.cl-avst img{width:56px;height:56px;border-radius:50%;object-fit:cover;display:block}
.cl-avst::after{content:"";position:absolute;right:1px;bottom:1px;width:14px;height:14px;border-radius:50%;border:3px solid #151719;background:#92999F}
.cl-avst.on::after{background:#B9F36B}.cl-avst.aw::after{background:#F5C76B}`});

R({c:'avatars',n:'Gradient Ring Avatar',d:'Story-style avatar with an animated rotating gradient ring.',l:'Easy',s:'.cl-avr',
h:`<a href="#" class="cl-avr" aria-label="View story"><img src="{{IMG}}" alt=""></a>`,
css:`.cl-avr{position:relative;display:inline-grid;place-items:center;width:92px;height:92px;border-radius:50%}
.cl-avr::before{content:"";position:absolute;inset:0;border-radius:50%;background:conic-gradient(#B9F36B,#A78BFA,#B9F36B);animation:cl-avr 3s linear infinite}
.cl-avr img{position:relative;width:82px;height:82px;border-radius:50%;object-fit:cover;border:4px solid #151719}
@keyframes cl-avr{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cl-avr::before{animation:none}}`});

R({c:'avatars',n:'Initials Avatars',d:'Coloured initials when there is no photo. JS picks a colour from the name.',l:'Easy',s:'.cl-avi',
h:`<div class="cl-avi-w"><span class="cl-avi" data-name="Maria Lopez"></span><span class="cl-avi" data-name="John Smith"></span><span class="cl-avi" data-name="Aisha Khan"></span><span class="cl-avi" data-name="Kenji Mori"></span></div>`,
css:`.cl-avi-w{display:flex;gap:10px}
.cl-avi{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;font-weight:700;color:#151719;font-size:16px}`,
js:`(function(){var c=['#B9F36B','#A78BFA','#F5C76B','#7dd3fc','#fda4af'];document.querySelectorAll('.cl-avi').forEach(function(a){var n=a.dataset.name||'?',h=0;for(var i=0;i<n.length;i++)h=(h*31+n.charCodeAt(i))>>>0;
a.textContent=n.split(' ').map(function(w){return w[0]}).join('').slice(0,2).toUpperCase();a.style.background=c[h%c.length];a.title=n;a.setAttribute('aria-label',n);a.setAttribute('role','img')})})();`});

R({c:'avatars',n:'Profile Card',d:'Profile card with cover, avatar, bio, stats and a follow button that toggles.',l:'Medium',s:'.cl-prof',
h:`<article class="cl-prof"><div class="cv"></div><img src="{{IMG}}" alt="Sam Rivera"><h4>Sam Rivera</h4><p>Funnel designer &middot; Manila</p>
<div class="stt"><div><b>128</b>Pages</div><div><b>4.2k</b>Followers</div><div><b>312</b>Following</div></div><button aria-pressed="false">Follow</button></article>`,
css:`.cl-prof{width:280px;border-radius:20px;overflow:hidden;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;text-align:center;padding-bottom:22px}
.cl-prof .cv{height:90px;background:linear-gradient(135deg,#B9F36B,#A78BFA)}
.cl-prof img{width:84px;height:84px;border-radius:50%;object-fit:cover;border:4px solid #22272B;margin-top:-42px}
.cl-prof h4{margin:8px 0 2px;font-size:19px}.cl-prof p{margin:0;color:#92999F;font-size:14px}
.cl-prof .stt{display:flex;justify-content:center;gap:22px;margin:16px 0;font-size:12px;color:#92999F}.cl-prof .stt b{display:block;color:#F5F5F0;font-size:17px}
.cl-prof button{padding:10px 30px;border-radius:999px;border:1px solid #B9F36B;background:#B9F36B;color:#151719;font:inherit;font-weight:700;cursor:pointer;transition:.2s}
.cl-prof button[aria-pressed=true]{background:none;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-prof,.cl-prof *,.cl-prof::before,.cl-prof::after,.cl-prof *::before,.cl-prof *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-prof button').forEach(function(b){b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'Following':'Follow'}})})();`});

R({c:'avatars',n:'User Menu Dropdown',d:'Avatar button that opens an account menu with links and sign-out.',l:'Medium',s:'.cl-umenu',
h:`<div class="cl-umenu"><button aria-expanded="false" aria-haspopup="true"><img src="{{IMG}}" alt=""><span>Kian</span>▾</button>
<ul role="menu"><li role="none"><a role="menuitem" href="#">👤 Profile</a></li><li role="none"><a role="menuitem" href="#">⚙️ Settings</a></li><li role="none"><a role="menuitem" href="#">💳 Billing</a></li><li role="none" class="sep"><a role="menuitem" href="#">↪ Sign out</a></li></ul></div>`,
css:`.cl-umenu{position:relative;color:#F5F5F0;margin-bottom:180px}
.cl-umenu>button{display:flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit;cursor:pointer}
.cl-umenu img{width:32px;height:32px;border-radius:50%;object-fit:cover}
.cl-umenu ul{position:absolute;top:calc(100% + 8px);left:0;min-width:190px;list-style:none;margin:0;padding:6px;border-radius:14px;background:#22272B;border:1px solid #343A3F;box-shadow:0 18px 40px rgba(0,0,0,.4);opacity:0;visibility:hidden;transform:translateY(-6px);transition:.2s}
.cl-umenu>button[aria-expanded=true]+ul{opacity:1;visibility:visible;transform:none}
.cl-umenu a{display:block;padding:9px 12px;border-radius:8px;color:#F5F5F0;text-decoration:none;font-size:14px}
.cl-umenu a:hover,.cl-umenu a:focus{background:#2B3136;outline:none}
.cl-umenu .sep{border-top:1px solid #343A3F;margin-top:4px;padding-top:4px}.cl-umenu .sep a{color:#FF7777}
@media (prefers-reduced-motion:reduce){.cl-umenu,.cl-umenu *,.cl-umenu::before,.cl-umenu::after,.cl-umenu *::before,.cl-umenu *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-umenu').forEach(function(m){var b=m.querySelector('button');b.onclick=function(e){e.stopPropagation();b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')};
document.addEventListener('click',function(e){if(!m.contains(e.target))b.setAttribute('aria-expanded','false')});document.addEventListener('keydown',function(e){if(e.key==='Escape'){b.setAttribute('aria-expanded','false');b.focus()}})});})();`});

/* ================= CURSOR EFFECTS ================= */
R({c:'cursor',n:'Smooth Follower Cursor',d:'A dot and ring that trail the mouse with easing; the ring grows over links.',l:'Medium',s:'.cl-cfol',p:'full',
h:`<div class="cl-cfol-area"><h2>Move your mouse</h2><a href="#">Hover this link</a></div><div class="cl-cfol dot"></div><div class="cl-cfol ring"></div>`,
css:`.cl-cfol-area{min-height:360px;display:grid;place-content:center;gap:14px;text-align:center;background:#151719;color:#F5F5F0}
.cl-cfol-area a{color:#B9F36B}
.cl-cfol{position:fixed;top:0;left:0;pointer-events:none;border-radius:50%;z-index:9999;transform:translate(-50%,-50%)}
.cl-cfol.dot{width:8px;height:8px;background:#B9F36B}
.cl-cfol.ring{width:36px;height:36px;border:1.5px solid rgba(185,243,107,.6);transition:width .2s,height .2s,background .2s}
.cl-cfol.ring.big{width:64px;height:64px;background:rgba(185,243,107,.12)}
@media (hover:none){.cl-cfol{display:none}}
@media (prefers-reduced-motion:reduce){.cl-cfol.ring{transition:none}}`,
js:`(function(){var d=document.querySelector('.cl-cfol.dot'),r=document.querySelector('.cl-cfol.ring');if(!d)return;var mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
var calm=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):null,raf=0;
function place(){r.style.left=rx+'px';r.style.top=ry+'px'}
function loop(){raf=0;rx+=(mx-rx)*.15;ry+=(my-ry)*.15;place();if(Math.abs(mx-rx)>.5||Math.abs(my-ry)>.5)raf=requestAnimationFrame(loop)}
addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;d.style.left=mx+'px';d.style.top=my+'px';if(calm&&calm.matches){rx=mx;ry=my;place();return}if(!raf)raf=requestAnimationFrame(loop)});
place();
document.querySelectorAll('a,button').forEach(function(el){el.addEventListener('mouseenter',function(){r.classList.add('big')});el.addEventListener('mouseleave',function(){r.classList.remove('big')})})})();`});

R({c:'cursor',n:'Sparkle Trail Cursor',d:'Little sparkles spawn behind the mouse and fade away.',l:'Medium',s:'.cl-spk',p:'full',
h:`<div class="cl-spk"><h2>Sprinkle some magic ✨</h2></div>`,
css:`.cl-spk{min-height:360px;display:grid;place-items:center;background:#151719;color:#F5F5F0;overflow:hidden;position:relative}
.cl-spk-p{position:fixed;pointer-events:none;width:8px;height:8px;border-radius:50%;animation:cl-spk .8s ease-out forwards;z-index:9999}
@keyframes cl-spk{to{transform:translate(var(--dx),var(--dy)) scale(0);opacity:0}}`,
js:`(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;var c=['#B9F36B','#A78BFA','#fff'],last=0;
addEventListener('mousemove',function(e){var n=Date.now();if(n-last<25)return;last=n;var s=document.createElement('span');s.className='cl-spk-p';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';
s.style.background=c[Math.random()*3|0];s.style.setProperty('--dx',(Math.random()*40-20)+'px');s.style.setProperty('--dy',(Math.random()*40+5)+'px');document.body.appendChild(s);setTimeout(function(){s.remove()},800)})})();`});

R({c:'cursor',n:'Magnetic Buttons',d:'Buttons are pulled toward the cursor when it gets close.',l:'Medium',s:'.cl-mag',
h:`<div class="cl-mag-w"><a href="#" class="cl-mag">Get Started</a><a href="#" class="cl-mag ghost">Learn more</a></div>`,
css:`.cl-mag-w{display:flex;gap:24px;padding:40px}
.cl-mag{display:inline-block;padding:16px 30px;border-radius:999px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none;transition:transform .25s cubic-bezier(.2,.8,.3,1)}
.cl-mag.ghost{background:none;color:#F5F5F0;border:1px solid #343A3F}
@media (prefers-reduced-motion:reduce){.cl-mag,.cl-mag *,.cl-mag::before,.cl-mag::after,.cl-mag *::before,.cl-mag *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-mag').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.transform='translate('+x*.35+'px,'+y*.35+'px)'});
b.addEventListener('mouseleave',function(){b.style.transform=''})})})();`});

R({c:'cursor',n:'Spotlight Reveal Cursor',d:'Dark overlay with a circular spotlight that reveals the content under the mouse.',l:'Advanced',s:'.cl-srev',p:'full',
h:`<section class="cl-srev"><h2>Find the hidden offer</h2><p>Use code <b>CODELY50</b> for 50% off</p></section>`,
css:`.cl-srev{--x:-300px;--y:-300px;position:relative;min-height:360px;display:grid;place-content:center;text-align:center;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;cursor:none}
.cl-srev::after{content:"";position:absolute;inset:0;background:radial-gradient(110px circle at var(--x) var(--y),transparent 95%,#151719 100%)}
.cl-srev h2{font-size:40px;margin:0}.cl-srev p{font-size:20px}
@media (hover:none){.cl-srev::after{display:none}}`,
js:`(function(){document.querySelectorAll('.cl-srev').forEach(function(s){s.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect();s.style.setProperty('--x',e.clientX-r.left+'px');s.style.setProperty('--y',e.clientY-r.top+'px')});s.addEventListener('mouseleave',function(){s.style.setProperty('--x','-300px')})})})();`});

R({c:'cursor',n:'Cursor Label Bubble',d:'A label like “View” follows the cursor when hovering over image cards.',l:'Medium',s:'.cl-clab',
h:`<div class="cl-clab-g"><a href="#" class="cl-clab" data-label="View"><img src="{{IMG}}" alt="Project one"></a><a href="#" class="cl-clab" data-label="Play ▶"><img src="{{IMG}}" alt="Project two"></a></div><div class="cl-clab-b"></div>`,
css:`.cl-clab-g{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:520px;max-width:100%}
.cl-clab{display:block;border-radius:14px;overflow:hidden;cursor:none}.cl-clab img{width:100%;display:block;aspect-ratio:4/3;object-fit:cover}
.cl-clab-b{position:fixed;top:0;left:0;padding:10px 16px;border-radius:999px;background:#B9F36B;color:#151719;font-weight:700;font-size:14px;pointer-events:none;transform:translate(-50%,-50%) scale(0);transition:transform .2s;z-index:9999}
.cl-clab-b.on{transform:translate(-50%,-50%) scale(1)}
@media (prefers-reduced-motion:reduce){.cl-clab-b,.cl-clab,.cl-clab *,.cl-clab::before,.cl-clab::after,.cl-clab *::before,.cl-clab *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var b=document.querySelector('.cl-clab-b');if(!b)return;addEventListener('mousemove',function(e){b.style.left=e.clientX+'px';b.style.top=e.clientY+'px'});
document.querySelectorAll('.cl-clab').forEach(function(c){c.addEventListener('mouseenter',function(){b.textContent=c.dataset.label;b.classList.add('on')});c.addEventListener('mouseleave',function(){b.classList.remove('on')})})})();`});

R({c:'cursor',n:'Click Ripple Burst',d:'Every click anywhere sends out a lime ring burst from the cursor.',l:'Easy',s:'.cl-crb',p:'full',
h:`<div class="cl-crb"><p>Click anywhere</p></div>`,
css:`.cl-crb{min-height:340px;display:grid;place-items:center;background:#151719;color:#92999F}
.cl-crb-r{position:fixed;width:10px;height:10px;margin:-5px 0 0 -5px;border-radius:50%;border:2px solid #B9F36B;pointer-events:none;animation:cl-crb .6s ease-out forwards;z-index:9999}
@keyframes cl-crb{to{transform:scale(8);opacity:0}}`,
js:`(function(){addEventListener('click',function(e){var r=document.createElement('span');r.className='cl-crb-r';r.style.left=e.clientX+'px';r.style.top=e.clientY+'px';document.body.appendChild(r);setTimeout(function(){r.remove()},600)})})();`});

R({c:'cursor',n:'Tilt on Mouse Card',d:'Card tilts in 3D toward the cursor with a moving glare highlight.',l:'Medium',s:'.cl-tilt',
h:`<div class="cl-tilt"><div class="gl"></div><h3>Premium Card</h3><p>Move the mouse over me.</p></div>`,
css:`.cl-tilt{position:relative;width:280px;height:180px;padding:26px;border-radius:20px;background:linear-gradient(135deg,#2B3136,#151719);border:1px solid #343A3F;color:#F5F5F0;transform-style:preserve-3d;transition:transform .15s;overflow:hidden}
.cl-tilt h3{margin:0 0 6px}.cl-tilt p{margin:0;color:#92999F}
.cl-tilt .gl{position:absolute;inset:0;background:radial-gradient(circle at var(--gx,50%) var(--gy,50%),rgba(185,243,107,.25),transparent 55%);pointer-events:none}
@media (prefers-reduced-motion:reduce){.cl-tilt,.cl-tilt *,.cl-tilt::before,.cl-tilt::after,.cl-tilt *::before,.cl-tilt *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-tilt').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
c.style.transform='perspective(700px) rotateX('+((.5-y)*16)+'deg) rotateY('+((x-.5)*16)+'deg)';c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')});c.addEventListener('mouseleave',function(){c.style.transform=''})})})();`});

/* ================= TOGGLES & SWITCHES ================= */
R({c:'toggles',n:'Dark Light Mode Toggle',d:'Sun/moon switch that flips a data-theme attribute and remembers the choice.',l:'Medium',s:'.cl-dlt',
h:`<div class="cl-dlt-demo"><button class="cl-dlt" role="switch" aria-checked="true" aria-label="Dark mode"><span class="k"></span><span class="i">☀️</span><span class="i">🌙</span></button><p>Theme: <b class="cl-dlt-l">Dark</b></p></div>`,
css:`.cl-dlt-demo{display:grid;justify-items:center;gap:14px;padding:40px 60px;border-radius:20px;background:#151719;color:#F5F5F0;transition:background .4s,color .4s}
.cl-dlt-demo.light{background:#F5F5F0;color:#151719}
.cl-dlt{position:relative;display:flex;align-items:center;justify-content:space-between;width:76px;height:38px;padding:0 9px;border-radius:999px;border:0;background:#2B3136;cursor:pointer;transition:background .4s}
.cl-dlt[aria-checked=false]{background:#ffd98a}
.cl-dlt .k{position:absolute;top:4px;left:4px;width:30px;height:30px;border-radius:50%;background:#B9F36B;transition:transform .4s cubic-bezier(.4,1.4,.6,1);transform:translateX(38px)}
.cl-dlt[aria-checked=false] .k{transform:none;background:#fff}
.cl-dlt .i{position:relative;font-size:15px}
@media (prefers-reduced-motion:reduce){.cl-dlt-demo,.cl-dlt,.cl-dlt *,.cl-dlt::before,.cl-dlt::after,.cl-dlt *::before,.cl-dlt *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
/* a11y: contrast and focus */.cl-dlt .i{color:#a6a6a6}`,
js:`(function(){document.querySelectorAll('.cl-dlt').forEach(function(t){var w=t.closest('.cl-dlt-demo'),l=w&&w.querySelector('.cl-dlt-l');
function set(dark){t.setAttribute('aria-checked',dark);document.documentElement.setAttribute('data-theme',dark?'dark':'light');if(w)w.classList.toggle('light',!dark);if(l)l.textContent=dark?'Dark':'Light';try{localStorage.setItem('cl-theme',dark?'dark':'light')}catch(e){}}
var s;try{s=localStorage.getItem('cl-theme')}catch(e){}set(s?s==='dark':true);t.onclick=function(){set(t.getAttribute('aria-checked')!=='true')}})})();`});

R({c:'toggles',n:'iOS Style Switch',d:'Clean iOS-like toggle switch on a real checkbox. Pure CSS.',l:'Easy',s:'.cl-ios',
h:`<label class="cl-ios"><input type="checkbox" role="switch" checked><span></span>Email notifications</label>`,
css:`.cl-ios{display:inline-flex;align-items:center;gap:12px;color:#F5F5F0;cursor:pointer}
.cl-ios input{position:absolute;opacity:0}
.cl-ios span{position:relative;width:52px;height:30px;border-radius:999px;background:#343A3F;transition:background .25s}
.cl-ios span::after{content:"";position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.3);transition:transform .25s}
.cl-ios input:checked+span{background:#B9F36B}.cl-ios input:checked+span::after{transform:translateX(22px)}
.cl-ios input:focus-visible+span{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cl-ios,.cl-ios *,.cl-ios::before,.cl-ios::after,.cl-ios *::before,.cl-ios *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'toggles',n:'Labeled On Off Switch',d:'Wide switch that shows ON / OFF text inside the track.',l:'Easy',s:'.cl-onoff',
h:`<label class="cl-onoff"><input type="checkbox"><span data-on="ON" data-off="OFF"></span></label>`,
css:`.cl-onoff input{position:absolute;opacity:0}
.cl-onoff span{position:relative;display:block;width:84px;height:36px;border-radius:999px;background:#343A3F;cursor:pointer;transition:.3s;font:700 12px/36px Inter,sans-serif}
.cl-onoff span::before{content:attr(data-off);position:absolute;right:12px;color:#92999F}
.cl-onoff span::after{content:"";position:absolute;top:4px;left:4px;width:28px;height:28px;border-radius:50%;background:#F5F5F0;transition:.3s}
.cl-onoff input:checked+span{background:#B9F36B}
.cl-onoff input:checked+span::before{content:attr(data-on);left:14px;right:auto;color:#151719}
.cl-onoff input:checked+span::after{transform:translateX(48px);background:#151719}
.cl-onoff input:focus-visible+span{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cl-onoff,.cl-onoff *,.cl-onoff::before,.cl-onoff::after,.cl-onoff *::before,.cl-onoff *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'toggles',n:'Settings Toggle List',d:'Settings panel with a list of labelled switches and helper text.',l:'Easy',s:'.cl-setl',
h:`<div class="cl-setl"><label><span><b>Marketing emails</b><small>News, offers and tips</small></span><input type="checkbox" role="switch" checked><i></i></label><label><span><b>Sound effects</b><small>Play sounds on copy</small></span><input type="checkbox" role="switch"><i></i></label><label><span><b>Reduce motion</b><small>Turn off animations</small></span><input type="checkbox" role="switch"><i></i></label></div>`,
css:`.cl-setl{width:380px;max-width:100%;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.cl-setl label{display:flex;align-items:center;gap:12px;padding:16px 18px;cursor:pointer}
.cl-setl label+label{border-top:1px solid #343A3F}
.cl-setl span{flex:1}.cl-setl b{display:block;font-weight:600}.cl-setl small{color:#92999F}
.cl-setl input{position:absolute;opacity:0}
.cl-setl i{position:relative;flex:none;width:44px;height:24px;border-radius:999px;background:#343A3F;transition:.25s}
.cl-setl i::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.25s}
.cl-setl input:checked+i{background:#B9F36B}.cl-setl input:checked+i::after{transform:translateX(20px)}
.cl-setl input:focus-visible+i{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cl-setl i,.cl-setl i::after{transition:none}}`});

R({c:'toggles',n:'Animated Checkbox',d:'Custom checkbox where the tick draws itself in when checked.',l:'Easy',s:'.cl-achk',
h:`<div class="cl-achk-w"><label class="cl-achk"><input type="checkbox" checked><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6"/><path d="M6 12.5l4 4 8-9"/></svg>I agree to the terms</label><label class="cl-achk"><input type="checkbox"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="6"/><path d="M6 12.5l4 4 8-9"/></svg>Send me updates</label></div>`,
css:`.cl-achk-w{display:grid;gap:12px}
.cl-achk{display:flex;align-items:center;gap:10px;color:#F5F5F0;cursor:pointer}
.cl-achk input{position:absolute;opacity:0}
.cl-achk svg{width:24px;height:24px}
.cl-achk rect{fill:none;stroke:#343A3F;stroke-width:2;transition:.25s}
.cl-achk path{fill:none;stroke:#151719;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:20;stroke-dashoffset:20;transition:stroke-dashoffset .3s .1s}
.cl-achk input:checked+svg rect{fill:#B9F36B;stroke:#B9F36B}
.cl-achk input:checked+svg path{stroke-dashoffset:0}
.cl-achk input:focus-visible+svg{outline:2px solid #A78BFA;outline-offset:2px;border-radius:6px}
@media (prefers-reduced-motion:reduce){.cl-achk,.cl-achk *,.cl-achk::before,.cl-achk::after,.cl-achk *::before,.cl-achk *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'toggles',n:'Radio Button Cards',d:'Custom radio buttons with a filled ring, styled for dark UIs.',l:'Easy',s:'.cl-rad',
h:`<fieldset class="cl-rad"><legend>Delivery speed</legend><label><input type="radio" name="cl-rad" checked><i></i>Standard (free)</label><label><input type="radio" name="cl-rad"><i></i>Express ($9)</label><label><input type="radio" name="cl-rad"><i></i>Overnight ($19)</label></fieldset>`,
css:`.cl-rad{border:0;padding:0;margin:0;display:grid;gap:10px;color:#F5F5F0}
.cl-rad legend{font-weight:600;margin-bottom:8px}
.cl-rad label{display:flex;align-items:center;gap:10px;cursor:pointer}
.cl-rad input{position:absolute;opacity:0}
.cl-rad i{width:22px;height:22px;border-radius:50%;border:2px solid #343A3F;display:grid;place-items:center;transition:.2s}
.cl-rad i::after{content:"";width:10px;height:10px;border-radius:50%;background:#B9F36B;transform:scale(0);transition:transform .2s cubic-bezier(.4,1.6,.6,1)}
.cl-rad input:checked+i{border-color:#B9F36B}.cl-rad input:checked+i::after{transform:scale(1)}
.cl-rad input:focus-visible+i{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cl-rad,.cl-rad *,.cl-rad::before,.cl-rad::after,.cl-rad *::before,.cl-rad *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'toggles',n:'Like Heart Toggle',d:'Heart button that fills and bursts when liked, with a counter.',l:'Easy',s:'.cl-like',
h:`<button class="cl-like" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3.2 4 7 4c2.1 0 3.6 1.2 5 3 1.4-1.8 2.9-3 5-3 3.8 0 6.1 4.2 4.6 7.7C19.5 16.4 12 21 12 21z"/></svg><span>128</span></button>`,
css:`.cl-like{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;font-weight:600;cursor:pointer}
.cl-like svg{width:22px;height:22px;fill:none;stroke:#92999F;stroke-width:2;transition:.2s}
.cl-like[aria-pressed=true] svg{fill:#FF7777;stroke:#FF7777;animation:cl-like .45s}
@keyframes cl-like{30%{transform:scale(1.35)}60%{transform:scale(.9)}}`,
js:`(function(){document.querySelectorAll('.cl-like').forEach(function(b){var s=b.querySelector('span');b.onclick=function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);s.textContent=+s.textContent+(on?1:-1)}})})();`});

/* ================= COUNTERS & STATS ================= */
R({c:'stats',n:'Animated Number Counter',d:'Numbers count up from zero when scrolled into view. Real values stay in the HTML.',l:'Medium',s:'.cl-cnt',p:'full',
h:`<section class="cl-cnt"><div><b data-to="12500">12500</b><span>Happy customers</span></div><div><b data-to="98" data-suffix="%">98%</b><span>Satisfaction</span></div><div><b data-to="300" data-suffix="+">300+</b><span>Recipes</span></div><div><b data-to="24" data-suffix="/7">24/7</b><span>Support</span></div></section>`,
css:`.cl-cnt{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px;padding:40px 5%;background:#151719;text-align:center}
.cl-cnt b{display:block;font-size:44px;font-weight:800;color:#B9F36B;font-variant-numeric:tabular-nums}
.cl-cnt span{color:#92999F}
@media (prefers-reduced-motion:reduce){.cl-cnt,.cl-cnt *,.cl-cnt::before,.cl-cnt::after,.cl-cnt *::before,.cl-cnt *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var els=document.querySelectorAll('.cl-cnt [data-to]');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,to=+el.dataset.to,suf=el.dataset.suffix||'',t0=performance.now(),d=1600;if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){el.textContent=to.toLocaleString()+suf;return}
(function f(t){var p=Math.min((t-t0)/d,1),v=Math.round(to*(1-Math.pow(1-p,3)));el.textContent=v.toLocaleString()+suf;if(p<1)requestAnimationFrame(f)})(t0)})},{threshold:.4});els.forEach(function(el){io.observe(el)})})();`});

R({c:'stats',n:'KPI Dashboard Cards',d:'Metric cards with up/down change indicators and a mini sparkline.',l:'Medium',s:'.cl-kpi',
h:`<div class="cl-kpi"><div><small>Revenue</small><b>$48,210</b><em class="up">▲ 12.4%</em><svg viewBox="0 0 100 30" aria-hidden="true"><polyline points="0,25 15,20 30,22 45,14 60,16 75,8 100,4"/></svg></div>
<div><small>Visitors</small><b>9,382</b><em class="up">▲ 4.1%</em><svg viewBox="0 0 100 30" aria-hidden="true"><polyline points="0,20 20,22 40,15 60,18 80,10 100,12"/></svg></div>
<div><small>Refunds</small><b>23</b><em class="dn">▼ 2.0%</em><svg viewBox="0 0 100 30" aria-hidden="true" class="dn"><polyline points="0,6 20,10 40,8 60,16 80,18 100,24"/></svg></div></div>`,
css:`.cl-kpi{display:grid;grid-template-columns:repeat(3,180px);gap:12px;color:#F5F5F0}
.cl-kpi>div{padding:18px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.cl-kpi small{color:#92999F}.cl-kpi b{display:block;font-size:26px;margin:4px 0}
.cl-kpi em{font-style:normal;font-size:13px;font-weight:600}.cl-kpi .up{color:#B9F36B}.cl-kpi .dn{color:#FF7777}
.cl-kpi svg{display:block;width:100%;height:30px;margin-top:10px;fill:none;stroke:#B9F36B;stroke-width:2}.cl-kpi svg.dn{stroke:#FF7777}
@media(max-width:620px){.cl-kpi{grid-template-columns:1fr}}`});

R({c:'stats',n:'Circular Stat Rings',d:'Percentage rings drawn with SVG that animate when in view.',l:'Medium',s:'.cl-rings',
h:`<div class="cl-rings"><figure data-p="86"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42"/><circle class="v" cx="50" cy="50" r="42"/></svg><b>86%</b><figcaption>Completion</figcaption></figure>
<figure data-p="64"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="42"/><circle class="v" cx="50" cy="50" r="42"/></svg><b>64%</b><figcaption>Open rate</figcaption></figure></div>`,
css:`.cl-rings{display:flex;gap:28px}
.cl-rings figure{position:relative;margin:0;width:130px;text-align:center;color:#F5F5F0}
.cl-rings svg{width:130px;height:130px;transform:rotate(-90deg)}
.cl-rings circle{fill:none;stroke:#343A3F;stroke-width:9}
.cl-rings .v{stroke:#B9F36B;stroke-linecap:round;stroke-dasharray:264;stroke-dashoffset:264;transition:stroke-dashoffset 1.4s ease}
.cl-rings figure:nth-child(2) .v{stroke:#A78BFA}
.cl-rings b{position:absolute;top:44px;left:0;right:0;font-size:28px}
.cl-rings figcaption{color:#92999F;font-size:14px}
@media (prefers-reduced-motion:reduce){.cl-rings,.cl-rings *,.cl-rings::before,.cl-rings::after,.cl-rings *::before,.cl-rings *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var p=+e.target.dataset.p;e.target.querySelector('.v').style.strokeDashoffset=264-264*p/100;io.unobserve(e.target)}})},{threshold:.4});document.querySelectorAll('.cl-rings figure').forEach(function(f){io.observe(f)})})();`});

R({c:'stats',n:'Big Number Stat Strip',d:'Bold full-width strip of stats separated by dividers.',l:'Easy',s:'.cl-bns',p:'full',
h:`<section class="cl-bns"><div><b>$2.4M</b><span>Revenue generated</span></div><div><b>36k</b><span>Pages built</span></div><div><b>150+</b><span>Countries</span></div></section>`,
css:`.cl-bns{display:flex;flex-wrap:wrap;background:#B9F36B;color:#151719}
.cl-bns div{flex:1 1 180px;padding:34px 20px;text-align:center}
.cl-bns div+div{border-left:1px solid rgba(21,23,25,.18)}
.cl-bns b{display:block;font-size:46px;font-weight:800;line-height:1}.cl-bns span{font-weight:600;opacity:.75}`});

R({c:'stats',n:'Odometer Rolling Digits',d:'Digits roll like a mechanical odometer when the number changes.',l:'Advanced',s:'.cl-odo',
h:`<div class="cl-odo-w"><div class="cl-odo" data-val="4821" aria-label="4821"></div><button>Randomize</button></div>`,
css:`.cl-odo-w{display:grid;justify-items:center;gap:16px}
.cl-odo{display:flex;gap:4px;font:800 52px/1 'JetBrains Mono',monospace;color:#B9F36B}
.cl-odo .d{height:1em;overflow:hidden;padding:6px 8px;border-radius:10px;background:#22272B;border:1px solid #343A3F;box-sizing:content-box}
.cl-odo .d span{display:block;transition:transform 1s cubic-bezier(.3,1.1,.4,1)}
.cl-odo .d span i{display:block;font-style:normal;height:1em}
.cl-odo-w button{padding:10px 18px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;cursor:pointer}
@media (prefers-reduced-motion:reduce){.cl-odo,.cl-odo *,.cl-odo::before,.cl-odo::after,.cl-odo *::before,.cl-odo *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-odo').forEach(function(o){function set(v){v=String(v);o.setAttribute('aria-label',v);while(o.children.length<v.length){var d=document.createElement('div');d.className='d';d.innerHTML='<span>'+'0123456789'.split('').map(function(n){return'<i>'+n+'</i>'}).join('')+'</span>';o.appendChild(d)}
while(o.children.length>v.length)o.removeChild(o.firstChild);[].forEach.call(o.children,function(d,i){d.firstChild.style.transform='translateY(-'+(+v[i])+'em)'})}
set(o.dataset.val);var b=o.parentElement.querySelector('button');if(b)b.onclick=function(){set(1000+Math.floor(Math.random()*9000))}})})();`});

R({c:'stats',n:'Progress Goal Tracker',d:'Fundraising-style goal bar with raised amount, target and backers.',l:'Easy',s:'.cl-goal',
h:`<div class="cl-goal"><div class="t"><b>$7,420</b> raised of $10,000</div><div class="bar" role="progressbar" aria-valuenow="74" aria-valuemin="0" aria-valuemax="100"><i style="width:74%"></i></div><div class="m"><span><b>312</b> backers</span><span><b>9</b> days left</span></div></div>`,
css:`.cl-goal{width:380px;max-width:100%;padding:22px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#92999F}
.cl-goal .t b{font-size:26px;color:#F5F5F0}
.cl-goal .bar{height:12px;border-radius:999px;background:#151719;margin:12px 0;overflow:hidden}
.cl-goal .bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,#B9F36B,#A78BFA);animation:cl-goal 1.4s ease-out}
@keyframes cl-goal{from{width:0!important}}
.cl-goal .m{display:flex;justify-content:space-between;font-size:14px}.cl-goal .m b{color:#F5F5F0}
@media(max-width:480px){.cl-goal{max-width:100%}.cl-goal,.cl-goal *{box-sizing:border-box}}`});

/* ================= TIMELINES & STEPS ================= */
R({c:'timeline',n:'Vertical Timeline',d:'Classic vertical timeline with dates, dots and content cards.',l:'Easy',s:'.cl-vtl',
h:`<ol class="cl-vtl"><li><time>Jan 2025</time><h4>Idea</h4><p>Started as a folder of snippets.</p></li><li><time>Jun 2025</time><h4>Launch</h4><p>First 50 recipes went live.</p></li><li class="now"><time>Today</time><h4>178+ recipes</h4><p>Used by thousands of creators.</p></li></ol>`,
css:`.cl-vtl{list-style:none;margin:0;padding:0 0 0 28px;border-left:2px solid #343A3F;width:420px;max-width:100%;color:#F5F5F0}
.cl-vtl li{position:relative;padding:0 0 26px}
.cl-vtl li::before{content:"";position:absolute;left:-36px;top:3px;width:14px;height:14px;border-radius:50%;background:#151719;border:2px solid #92999F}
.cl-vtl li.now::before{background:#B9F36B;border-color:#B9F36B;box-shadow:0 0 0 6px rgba(185,243,107,.2)}
.cl-vtl time{font-size:12px;color:#A78BFA;font-weight:600;text-transform:uppercase;letter-spacing:.05em}
.cl-vtl h4{margin:4px 0}.cl-vtl p{margin:0;color:#92999F}
@media(max-width:480px){.cl-vtl{max-width:100%}.cl-vtl,.cl-vtl *{box-sizing:border-box}}`});

R({c:'timeline',n:'Alternating Center Timeline',d:'Timeline with a centre line and cards alternating left and right. Stacks on mobile.',l:'Medium',s:'.cl-atl',p:'full',
h:`<ol class="cl-atl"><li><div><time>Step 1</time><h4>Sign up</h4><p>Create your free account.</p></div></li><li><div><time>Step 2</time><h4>Pick recipes</h4><p>Browse and save favourites.</p></div></li><li><div><time>Step 3</time><h4>Paste &amp; publish</h4><p>Go live in minutes.</p></div></li><li><div><time>Step 4</time><h4>Grow</h4><p>Watch conversions climb.</p></div></li></ol>`,
css:`.cl-atl{position:relative;list-style:none;margin:0;padding:30px 5%;background:#151719;color:#F5F5F0}
.cl-atl::before{content:"";position:absolute;left:50%;top:30px;bottom:30px;width:2px;background:linear-gradient(#B9F36B,#A78BFA)}
.cl-atl li{position:relative;width:50%;padding:0 34px 26px}
.cl-atl li:nth-child(odd){text-align:right}.cl-atl li:nth-child(even){margin-left:50%}
.cl-atl li::after{content:"";position:absolute;top:18px;width:14px;height:14px;border-radius:50%;background:#B9F36B;border:3px solid #151719}
.cl-atl li:nth-child(odd)::after{right:-8px}.cl-atl li:nth-child(even)::after{left:-8px}
.cl-atl div{display:inline-block;text-align:left;padding:16px 18px;border-radius:14px;background:#22272B;border:1px solid #343A3F;max-width:280px}
.cl-atl time{font-size:12px;color:#B9F36B;font-weight:700}.cl-atl h4{margin:4px 0}.cl-atl p{margin:0;color:#92999F;font-size:14px}
@media(max-width:640px){.cl-atl::before{left:20px}.cl-atl li,.cl-atl li:nth-child(even){width:auto;margin-left:0;padding-left:44px;text-align:left}.cl-atl li::after,.cl-atl li:nth-child(odd)::after{left:13px;right:auto}}
.cl-atl li{box-sizing:border-box}`});

R({c:'timeline',n:'Horizontal Stepper',d:'Checkout-style progress stepper: done, current and upcoming steps.',l:'Easy',s:'.cl-hst',
h:`<ol class="cl-hst"><li class="done"><i>✓</i><span>Cart</span></li><li class="done"><i>✓</i><span>Details</span></li><li class="cur" aria-current="step"><i>3</i><span>Payment</span></li><li><i>4</i><span>Done</span></li></ol>`,
css:`.cl-hst{display:flex;list-style:none;margin:0;padding:0;width:480px;max-width:100%;color:#92999F}
.cl-hst li{flex:1;position:relative;display:grid;justify-items:center;gap:8px;font-size:13px}
.cl-hst li+li::before{content:"";position:absolute;top:17px;right:50%;width:100%;height:2px;background:#343A3F;z-index:0}
.cl-hst li.done+li::before,.cl-hst li.done::before{background:#B9F36B}
.cl-hst i{position:relative;z-index:1;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#22272B;border:2px solid #343A3F;font-style:normal;font-weight:700}
.cl-hst .done i{background:#B9F36B;border-color:#B9F36B;color:#151719}
.cl-hst .cur i{border-color:#B9F36B;color:#B9F36B;box-shadow:0 0 0 5px rgba(185,243,107,.15)}
.cl-hst .done span,.cl-hst .cur span{color:#F5F5F0}`});

R({c:'timeline',n:'Interactive Step Wizard',d:'Multi-step form wizard with next/back buttons and a progress bar.',l:'Advanced',s:'.cl-wiz',
h:`<form class="cl-wiz" onsubmit="event.preventDefault()"><div class="pb"><i></i></div><p class="st">Step 1 of 3</p>
<fieldset class="on"><legend>What's your name?</legend><input aria-label="Your name" placeholder="Your name"></fieldset><fieldset><legend>What do you sell?</legend><input aria-label="What are you building?" placeholder="e.g. Online course"></fieldset><fieldset><legend>Your email?</legend><input aria-label="Email address" type="email" placeholder="you@email.com"></fieldset>
<div class="nav"><button type="button" class="bk">Back</button><button type="button" class="nx">Next</button></div></form>`,
css:`.cl-wiz{width:380px;max-width:100%;padding:26px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.cl-wiz .pb{height:6px;border-radius:999px;background:#151719;overflow:hidden}.cl-wiz .pb i{display:block;height:100%;width:33%;background:#B9F36B;transition:width .35s}
.cl-wiz .st{color:#92999F;font-size:13px;margin:10px 0 16px}
.cl-wiz fieldset{border:0;padding:0;margin:0;display:none}.cl-wiz fieldset.on{display:block;animation:cl-wiz .35s}
.cl-wiz legend{font-size:20px;font-weight:700;margin-bottom:12px}
.cl-wiz input{width:100%;padding:12px 14px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:inherit}
.cl-wiz .nav{display:flex;justify-content:space-between;margin-top:20px}
.cl-wiz button{padding:11px 20px;border-radius:10px;font:inherit;font-weight:700;cursor:pointer;border:1px solid #343A3F;background:none;color:#F5F5F0}
.cl-wiz .nx{background:#B9F36B;border-color:#B9F36B;color:#151719}.cl-wiz .bk[disabled]{opacity:.35;cursor:default}
@keyframes cl-wiz{from{opacity:0;transform:translateX(16px)}}
@media(max-width:480px){.cl-wiz{max-width:100%}.cl-wiz,.cl-wiz *{box-sizing:border-box}}`,
js:`(function(){document.querySelectorAll('.cl-wiz').forEach(function(f){var fs=f.querySelectorAll('fieldset'),i=0,bk=f.querySelector('.bk'),nx=f.querySelector('.nx');
function show(){fs.forEach(function(x,j){x.classList.toggle('on',j===i)});f.querySelector('.pb i').style.width=((i+1)/fs.length*100)+'%';f.querySelector('.st').textContent='Step '+(i+1)+' of '+fs.length;bk.disabled=i===0;nx.textContent=i===fs.length-1?'Finish':'Next'}
nx.onclick=function(){if(i<fs.length-1){i++;show()}else{f.innerHTML='<h3 style="margin:0;color:#B9F36B">✓ All done!</h3><p style="color:#92999F">Thanks, we will be in touch.</p>'}};bk.onclick=function(){if(i>0){i--;show()}};show()})})();`});

R({c:'timeline',n:'Roadmap Columns',d:'Now / Next / Later product roadmap board.',l:'Easy',s:'.cl-road',p:'full',
h:`<section class="cl-road"><div><h4><i style="background:#B9F36B"></i>Now</h4><p>Glass components</p><p>Pricing tables</p></div><div><h4><i style="background:#A78BFA"></i>Next</h4><p>Figma export</p><p>Team libraries</p></div><div><h4><i style="background:#92999F"></i>Later</h4><p>Page templates</p><p>AI page builder</p></div></section>`,
css:`.cl-road{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;padding:30px 5%;background:#151719;color:#F5F5F0}
.cl-road>div{padding:16px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.cl-road h4{display:flex;align-items:center;gap:8px;margin:0 0 12px}.cl-road h4 i{width:10px;height:10px;border-radius:50%}
.cl-road p{margin:0 0 8px;padding:12px;border-radius:10px;background:#151719;font-size:14px}`});

R({c:'timeline',n:'Process Arrow Steps',d:'Chevron-shaped arrow steps showing a linear process.',l:'Easy',s:'.cl-arrs',
h:`<ol class="cl-arrs"><li>Discover</li><li class="on">Design</li><li>Build</li><li>Launch</li></ol>`,
css:`.cl-arrs{display:flex;list-style:none;margin:0;padding:0}
.cl-arrs li{position:relative;padding:14px 26px 14px 34px;background:#22272B;color:#92999F;font-weight:600;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,0 100%,16px 50%);margin-left:-8px}
.cl-arrs li:first-child{clip-path:polygon(0 0,calc(100% - 16px) 0,100% 50%,calc(100% - 16px) 100%,0 100%);margin-left:0;padding-left:22px}
.cl-arrs li.on{background:#B9F36B;color:#151719}
@media(max-width:480px){.cl-arrs{max-width:100%}.cl-arrs,.cl-arrs *{box-sizing:border-box}.cl-arrs{flex-wrap:wrap}.cl-arrs li{max-width:100%;min-width:0}}`});
