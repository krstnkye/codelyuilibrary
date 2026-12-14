/* Codely — batch 4 (Dec 9 2026), file 5: extra cursor effects and animations (cursor, entrance, scroll, hover).
   Conventions: class prefix clm-*, accent #B9F36B, violet #A78BFA, ink #151719, JS wrapped in an IIFE.
   Cursor effects are scoped to their own section, switch off on touch screens (hover:none) and for reduced motion. */

/* ---------- CURSOR ---------- */
R({c:'cursor', n:'Ring and Dot Cursor', d:'A classic custom cursor: a small dot that tracks the pointer exactly and a ring that trails behind, growing over links and buttons.', l:'Medium', s:'.clm-ring', p:'full', tags:['custom cursor','ring','trail'],
h:`<section class="clm-ring"><h2>Hover the <a href="#">links</a> and <button type="button">buttons</button></h2><span class="dot" aria-hidden="true"></span><span class="rg" aria-hidden="true"></span></section>`,
css:`.clm-ring{position:relative;display:grid;place-items:center;min-height:360px;padding:20px;background:#151719;overflow:hidden;cursor:none}
.clm-ring h2{margin:0;text-align:center;color:#F5F5F0;font:700 clamp(26px,5vw,44px) "Space Grotesk",Inter,sans-serif}
.clm-ring a,.clm-ring button{cursor:none;color:#B9F36B;font:inherit;background:none;border:0;padding:0;text-decoration:underline;text-underline-offset:6px}
.clm-ring .dot,.clm-ring .rg{position:absolute;left:0;top:0;border-radius:50%;pointer-events:none;opacity:0;transition:opacity .2s}
.clm-ring .dot{width:8px;height:8px;margin:-4px 0 0 -4px;background:#B9F36B}
.clm-ring .rg{width:40px;height:40px;margin:-20px 0 0 -20px;border:1.5px solid rgba(185,243,107,.7);transition:opacity .2s,width .25s,height .25s,margin .25s,background .25s}
.clm-ring.in .dot,.clm-ring.in .rg{opacity:1}
.clm-ring.big .rg{width:70px;height:70px;margin:-35px 0 0 -35px;background:rgba(185,243,107,.12)}
@media (hover:none),(prefers-reduced-motion:reduce){.clm-ring,.clm-ring a,.clm-ring button{cursor:auto}.clm-ring .dot,.clm-ring .rg{display:none}}`,
js:`(function(){
  var s=document.querySelector('.clm-ring');if(!s||(window.matchMedia&&matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches))return;
  var d=s.querySelector('.dot'),r=s.querySelector('.rg'),x=0,y=0,rx=0,ry=0;
  s.addEventListener('pointermove',function(e){var b=s.getBoundingClientRect();x=e.clientX-b.left;y=e.clientY-b.top;d.style.transform='translate('+x+'px,'+y+'px)';s.classList.add('in');s.classList.toggle('big',!!e.target.closest('a,button'));});
  s.addEventListener('pointerleave',function(){s.classList.remove('in');});
  (function loop(){rx+=(x-rx)*.18;ry+=(y-ry)*.18;r.style.transform='translate('+rx+'px,'+ry+'px)';requestAnimationFrame(loop);})();
})();`});

R({c:'cursor', n:'Comet Tail Cursor', d:'A glowing comet tail of fading dots that follows the pointer on a canvas.', l:'Advanced', s:'.clm-comet', p:'full', tags:['trail','canvas','glow'],
h:`<section class="clm-comet"><canvas aria-hidden="true"></canvas><h2>Leave a trail</h2></section>`,
css:`.clm-comet{position:relative;display:grid;place-items:center;min-height:360px;background:#0f1113;overflow:hidden}
.clm-comet canvas{position:absolute;inset:0;width:100%;height:100%}
.clm-comet h2{position:relative;margin:0;color:#F5F5F0;font:700 clamp(26px,5vw,44px) "Space Grotesk",Inter,sans-serif;pointer-events:none}
@media (prefers-reduced-motion:reduce){.clm-comet,.clm-comet *,.clm-comet::before,.clm-comet::after,.clm-comet *::before,.clm-comet *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clm-comet');if(!s||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var c=s.querySelector('canvas'),x=c.getContext('2d'),pts=[],dpr=Math.min(2,window.devicePixelRatio||1),W,H;
  function size(){W=s.clientWidth;H=s.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
  s.addEventListener('pointermove',function(e){var b=s.getBoundingClientRect();pts.push({x:e.clientX-b.left,y:e.clientY-b.top,l:1});if(pts.length>40)pts.shift();});
  (function loop(){x.clearRect(0,0,W,H);for(var i=0;i<pts.length;i++){var p=pts[i];p.l-=.025;if(p.l<=0)continue;var k=i/pts.length;
      x.beginPath();x.arc(p.x,p.y,2+k*8*p.l,0,6.283);x.fillStyle='rgba('+(k>.5?'185,243,107':'167,139,250')+','+(p.l*k)+')';x.shadowBlur=12;x.shadowColor='#B9F36B';x.fill();}
    pts=pts.filter(function(p){return p.l>0;});requestAnimationFrame(loop);})();
  addEventListener('resize',size);size();
})();`});

R({c:'cursor', n:'Emoji Trail Cursor', d:'Playful emojis pop out behind the cursor and float away — great for fun brands, birthdays or launch pages.', l:'Easy', s:'.clm-emoji', p:'full', tags:['emoji','fun','trail'],
h:`<section class="clm-emoji" data-emojis="✨,🚀,💚,⭐,🎉"><h2>Move around for a surprise</h2></section>`,
css:`.clm-emoji{position:relative;display:grid;place-items:center;min-height:340px;background:#151719;overflow:hidden}
.clm-emoji h2{margin:0;color:#F5F5F0;font:700 clamp(24px,4.5vw,40px) "Space Grotesk",Inter,sans-serif;pointer-events:none}
.clm-emoji .e{position:absolute;font-size:22px;pointer-events:none;animation:clm-em 1s ease-out forwards}
@keyframes clm-em{to{transform:translate(var(--dx),-60px) rotate(var(--r)) scale(.4);opacity:0}}
@media (prefers-reduced-motion:reduce){.clm-emoji .e{animation:none;display:none}}`,
js:`(function(){
  var s=document.querySelector('.clm-emoji');if(!s||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var em=s.getAttribute('data-emojis').split(','),last=0,i=0;
  s.addEventListener('pointermove',function(e){var now=Date.now();if(now-last<70)return;last=now;var b=s.getBoundingClientRect(),el=document.createElement('span');
    el.className='e';el.setAttribute('aria-hidden','true');el.textContent=em[i++%em.length];el.style.left=(e.clientX-b.left-11)+'px';el.style.top=(e.clientY-b.top-11)+'px';
    el.style.setProperty('--dx',(Math.random()*60-30)+'px');el.style.setProperty('--r',(Math.random()*90-45)+'deg');s.appendChild(el);setTimeout(function(){el.remove();},1000);});
})();`});

R({c:'cursor', n:'Text Label Follow Cursor', d:'Over each card, the cursor becomes a pill that says what clicking will do ("View", "Play", "Drag").', l:'Medium', s:'.clm-lbl', p:'full', tags:['label','contextual','portfolio'],
h:`<section class="clm-lbl"><a href="#" data-cur="View →"><img src="{{IMG}}" alt="Project one"></a><a href="#" data-cur="▶ Play"><img src="{{IMG}}" alt="Project video" style="filter:hue-rotate(90deg)"></a><a href="#" data-cur="Read"><img src="{{IMG}}" alt="Case study" style="filter:hue-rotate(220deg)"></a><span class="pill" aria-hidden="true"></span></section>`,
css:`.clm-lbl{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:30px 20px;background:#151719}
.clm-lbl a{display:block;border-radius:16px;overflow:hidden}
.clm-lbl img{display:block;width:100%;aspect-ratio:4/5;object-fit:cover;transition:transform .5s}
.clm-lbl a:hover img{transform:scale(1.05)}
.clm-lbl a:focus-visible{outline:2px solid #B9F36B;outline-offset:3px}
.clm-lbl .pill{position:absolute;left:0;top:0;padding:10px 16px;border-radius:999px;background:#B9F36B;color:#151719;font:700 14px Inter,system-ui,sans-serif;white-space:nowrap;pointer-events:none;transform:translate(-50%,-50%) scale(0);transition:transform .25s cubic-bezier(.3,1.5,.6,1)}
.clm-lbl.on .pill{transform:translate(-50%,-50%) scale(1)}
.clm-lbl.on a{cursor:none}
@media (max-width:640px){.clm-lbl{grid-template-columns:1fr 1fr}}
@media (hover:none){.clm-lbl .pill{display:none}}
@media (prefers-reduced-motion:reduce){.clm-lbl,.clm-lbl *,.clm-lbl::before,.clm-lbl::after,.clm-lbl *::before,.clm-lbl *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clm-lbl');if(!s||(window.matchMedia&&matchMedia('(hover: none)').matches))return;var p=s.querySelector('.pill');
  s.addEventListener('pointermove',function(e){var b=s.getBoundingClientRect(),a=e.target.closest('[data-cur]');p.style.left=(e.clientX-b.left)+'px';p.style.top=(e.clientY-b.top)+'px';
    if(a){p.textContent=a.getAttribute('data-cur');s.classList.add('on');}else s.classList.remove('on');});
  s.addEventListener('pointerleave',function(){s.classList.remove('on');});
})();`});

R({c:'cursor', n:'Magnetic Grid Cursor', d:'A grid of short lines that all rotate to point at the cursor, like iron filings around a magnet.', l:'Advanced', s:'.clm-mag', p:'full', tags:['grid','rotate','interactive'],
h:`<section class="clm-mag" aria-hidden="true"></section>`,
css:`.clm-mag{display:grid;grid-template-columns:repeat(auto-fill,minmax(34px,1fr));gap:0;min-height:340px;padding:20px;background:#151719;align-content:center}
.clm-mag i{display:grid;place-items:center;height:34px}
.clm-mag i::before{content:"";width:16px;height:2px;border-radius:2px;background:#343A3F;transform:rotate(var(--a,0deg));transition:background .2s}
.clm-mag i.n::before{background:#B9F36B}
@media (prefers-reduced-motion:reduce){.clm-mag,.clm-mag *,.clm-mag::before,.clm-mag::after,.clm-mag *::before,.clm-mag *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clm-mag');if(!s)return;for(var i=0;i<220;i++)s.appendChild(document.createElement('i'));var cells=s.children;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;if(still)return;
  s.addEventListener('pointermove',function(e){for(var k=0;k<cells.length;k++){var c=cells[k],r=c.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);
    c.style.setProperty('--a',Math.atan2(dy,dx)+'rad');c.classList.toggle('n',dx*dx+dy*dy<9000);}});
})();`});

R({c:'cursor', n:'Click Shockwave Cursor', d:'Every click inside the section sends out an expanding lime shockwave ring from the click point.', l:'Easy', s:'.clm-shock', p:'full', tags:['click','ripple','effect'],
h:`<section class="clm-shock"><h2>Click anywhere</h2></section>`,
css:`.clm-shock{position:relative;display:grid;place-items:center;min-height:320px;background:#151719;overflow:hidden;cursor:pointer;user-select:none}
.clm-shock h2{margin:0;color:#F5F5F0;font:700 clamp(26px,5vw,44px) "Space Grotesk",Inter,sans-serif;pointer-events:none}
.clm-shock .w{position:absolute;width:20px;height:20px;margin:-10px 0 0 -10px;border-radius:50%;border:2px solid #B9F36B;pointer-events:none;animation:clm-sw .7s ease-out forwards}
.clm-shock .w.b{border-color:#A78BFA;animation-delay:.1s;opacity:0}
@keyframes clm-sw{0%{transform:scale(0);opacity:1}100%{transform:scale(9);opacity:0}}
@media (prefers-reduced-motion:reduce){.clm-shock .w{animation:none;display:none}}`,
js:`(function(){
  var s=document.querySelector('.clm-shock');if(!s||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  s.addEventListener('pointerdown',function(e){var b=s.getBoundingClientRect();['w','w b'].forEach(function(cn){var w=document.createElement('span');w.className=cn;w.style.left=(e.clientX-b.left)+'px';w.style.top=(e.clientY-b.top)+'px';s.appendChild(w);setTimeout(function(){w.remove();},900);});});
})();`});

R({c:'cursor', n:'Flashlight Reveal Cursor', d:'A dark section where the cursor acts as a flashlight, revealing hidden text and imagery beneath.', l:'Medium', s:'.clm-torch', p:'full', tags:['flashlight','mask','reveal'],
h:`<section class="clm-torch"><div class="hid"><h2>You found the secret offer</h2><p>Use code <b>TORCH20</b> for 20% off</p></div><div class="dark" aria-hidden="true"></div><p class="hint">Move your cursor to explore</p></section>`,
css:`.clm-torch{position:relative;display:grid;place-items:center;min-height:360px;background:radial-gradient(circle,#2B3136,#151719);overflow:hidden;text-align:center;font:16px Inter,system-ui,sans-serif;--x:50%;--y:50%}
.clm-torch .hid h2{margin:0 0 8px;color:#B9F36B;font:800 clamp(26px,5vw,46px) "Space Grotesk",Inter,sans-serif}.clm-torch .hid p{margin:0;color:#F5F5F0}.clm-torch b{color:#A78BFA}
.clm-torch .dark{position:absolute;inset:0;background:radial-gradient(circle 120px at var(--x) var(--y),transparent 0,rgba(10,11,12,.97) 140px)}
.clm-torch .hint{position:absolute;bottom:14px;margin:0;color:#92999F;font-size:13px}
@media (hover:none),(prefers-reduced-motion:reduce){.clm-torch .dark{display:none}}`,
js:`(function(){
  var s=document.querySelector('.clm-torch');if(!s)return;
  s.addEventListener('pointermove',function(e){var b=s.getBoundingClientRect();s.style.setProperty('--x',(e.clientX-b.left)+'px');s.style.setProperty('--y',(e.clientY-b.top)+'px');});
})();`});

/* ---------- ENTRANCE ---------- */
R({c:'entrance', n:'Stagger Grid Pop In', d:'A grid of tiles that pop in with a ripple stagger from the centre outward when scrolled into view.', l:'Medium', s:'.clm-gpop', p:'full', tags:['stagger','grid','ripple'],
h:`<section class="clm-gpop" aria-label="Feature tiles"></section>`,
css:`.clm-gpop{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;max-width:760px;margin:40px auto;padding:0 20px}
.clm-gpop i{aspect-ratio:1;border-radius:14px;background:#22272B;border:1px solid #343A3F;opacity:0;transform:scale(.4);transition:opacity .45s,transform .55s cubic-bezier(.3,1.5,.6,1);transition-delay:var(--d)}
.clm-gpop i:nth-child(5n){background:#B9F36B}.clm-gpop i:nth-child(7n){background:#A78BFA}
.clm-gpop.in i{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.clm-gpop i{opacity:1;transform:none;transition:none}}`,
js:`(function(){
  var s=document.querySelector('.clm-gpop');if(!s)return;var cols=6,rows=4;
  for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){var i=document.createElement('i');var d=Math.hypot(c-(cols-1)/2,r-(rows-1)/2);i.style.setProperty('--d',(d*.08)+'s');s.appendChild(i);}
  if(!('IntersectionObserver' in window)){s.classList.add('in');return;}
  var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){s.classList.add('in');io.disconnect();}},{threshold:.3});io.observe(s);
})();`});

R({c:'entrance', n:'Slide and Rotate Cards Entrance', d:'Cards fly in from alternating sides with a slight rotation and settle into place as you scroll.', l:'Easy', s:'.clm-srot', p:'full', tags:['slide','rotate','scroll'],
h:`<section class="clm-srot"><article>Fast setup</article><article>Brand ready</article><article>Mobile first</article><article>Accessible</article></section>`,
css:`.clm-srot{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:16px;max-width:900px;margin:0 auto;padding:50px 20px;overflow:hidden}
.clm-srot article{display:grid;place-items:center;height:150px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font:700 19px "Space Grotesk",Inter,sans-serif;opacity:0;transition:transform .9s cubic-bezier(.2,.8,.2,1),opacity .6s}
.clm-srot article:nth-child(odd){transform:translateX(-120px) rotate(-10deg)}.clm-srot article:nth-child(even){transform:translateX(120px) rotate(10deg)}
.clm-srot article:nth-child(2){transition-delay:.1s}.clm-srot article:nth-child(3){transition-delay:.2s}.clm-srot article:nth-child(4){transition-delay:.3s;border-color:#B9F36B}
.clm-srot.in article{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.clm-srot article{opacity:1;transform:none;transition:none}}`,
js:`(function(){
  var s=document.querySelector('.clm-srot');if(!s)return;
  if(!('IntersectionObserver' in window)){s.classList.add('in');return;}
  var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){s.classList.add('in');io.disconnect();}},{threshold:.25});io.observe(s);
})();`});

R({c:'entrance', n:'SVG Path Draw Illustration', d:'A line illustration (rocket) that draws itself stroke by stroke, then fills with colour.', l:'Medium', s:'.clm-draw', p:'center', tags:['svg','draw','illustration'],
h:`<svg class="clm-draw" viewBox="0 0 200 200" role="img" aria-label="Rocket illustration"><path class="a" d="M100 20c30 25 40 60 30 110H70C60 80 70 45 100 20z"/><circle class="b" cx="100" cy="75" r="14"/><path class="c" d="M70 130l-22 30 30-8M130 130l22 30-30-8"/><path class="d" d="M88 140c0 18 6 30 12 40 6-10 12-22 12-40"/></svg>`,
css:`.clm-draw{width:220px;height:220px;fill:transparent;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.clm-draw path,.clm-draw circle{stroke-dasharray:400;stroke-dashoffset:400;animation:clm-dr 1.4s ease forwards,clm-fl .6s ease forwards}
.clm-draw .a{stroke:#F5F5F0;animation-delay:0s,1.6s;--f:#2B3136}
.clm-draw .b{stroke:#A78BFA;animation-delay:.5s,1.7s;--f:#A78BFA}
.clm-draw .c{stroke:#F5F5F0;animation-delay:.8s,1.8s;--f:#343A3F}
.clm-draw .d{stroke:#B9F36B;animation-delay:1.1s,1.9s;--f:#B9F36B}
@keyframes clm-dr{to{stroke-dashoffset:0}}
@keyframes clm-fl{to{fill:var(--f)}}
@media (prefers-reduced-motion:reduce){.clm-draw path,.clm-draw circle{animation:none;stroke-dashoffset:0;fill:var(--f)}}`,
js:``});

R({c:'entrance', n:'Counter Badge Bounce In', d:'Notification badges that bounce onto icons one after another, like a just-loaded app dashboard.', l:'Easy', s:'.clm-bdg', p:'center', tags:['badge','bounce','notifications'],
h:`<div class="clm-bdg"><span aria-label="Messages, 3 new">💬<b>3</b></span><span aria-label="Alerts, 12 new">🔔<b>12</b></span><span aria-label="Cart, 1 item">🛒<b>1</b></span></div>`,
css:`.clm-bdg{display:flex;gap:26px}
.clm-bdg span{position:relative;display:grid;place-items:center;width:60px;height:60px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font-size:26px}
.clm-bdg b{position:absolute;top:-8px;right:-8px;min-width:22px;height:22px;padding:0 6px;box-sizing:border-box;border-radius:999px;background:#B9F36B;color:#151719;font:800 12px/22px Inter,sans-serif;text-align:center;border:2px solid #151719;transform:scale(0);animation:clm-bb .6s cubic-bezier(.3,1.8,.5,1) forwards}
.clm-bdg span:nth-child(1) b{animation-delay:.3s}.clm-bdg span:nth-child(2) b{animation-delay:.5s;background:#FF7777}.clm-bdg span:nth-child(3) b{animation-delay:.7s;background:#A78BFA}
@keyframes clm-bb{to{transform:scale(1)}}
@media (prefers-reduced-motion:reduce){.clm-bdg b{animation:none;transform:none}}`,
js:``});

R({c:'entrance', n:'Typewriter Paragraph Reveal', d:'A paragraph that types itself character by character when scrolled into view, with a caret that blinks at the end.', l:'Medium', s:'.clm-tpara', p:'center', tags:['typewriter','paragraph','scroll'],
h:`<p class="clm-tpara" data-text="Every great product starts with a blank page. Ours starts with 600 components you can paste in seconds.">Every great product starts with a blank page. Ours starts with 600 components you can paste in seconds.</p>`,
css:`.clm-tpara{max-width:600px;margin:0;color:#F5F5F0;font:500 clamp(20px,3vw,28px)/1.5 "Space Grotesk",Inter,sans-serif}
.clm-tpara .car{display:inline-block;width:3px;height:1em;margin-left:2px;vertical-align:-.12em;background:#B9F36B;animation:clm-car 1s steps(1) infinite}
@keyframes clm-car{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.clm-tpara .car{animation:none}}`,
js:`(function(){
  var p=document.querySelector('.clm-tpara');if(!p||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var t=p.getAttribute('data-text'),i=0;p.setAttribute('aria-label',t);p.textContent='';var txt=document.createElement('span');txt.setAttribute('aria-hidden','true');var car=document.createElement('span');car.className='car';car.setAttribute('aria-hidden','true');p.appendChild(txt);p.appendChild(car);
  function type(){txt.textContent=t.slice(0,++i);if(i<t.length)setTimeout(type,t[i-1]==='.'?260:22);}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){type();io.disconnect();}});io.observe(p);}else type();
})();`});

/* ---------- SCROLL ---------- */
R({c:'scroll', n:'Scroll Velocity Skew', d:'Images and headings skew slightly based on how fast you scroll, then spring back — a premium editorial feel.', l:'Advanced', s:'.clm-skew', p:'full', tags:['velocity','skew','editorial'],
h:`<section class="clm-skew"><h2>Scroll fast</h2><img src="{{IMG}}" alt="Gallery image one"><h2>Feel the motion</h2><img src="{{IMG}}" alt="Gallery image two" style="filter:hue-rotate(120deg)"><h2>Then let it settle</h2></section>`,
css:`.clm-skew{display:grid;justify-items:center;gap:40px;padding:80px 20px;background:#151719}
.clm-skew h2{margin:0;color:#F5F5F0;font:800 clamp(34px,7vw,80px) "Space Grotesk",Inter,sans-serif;letter-spacing:-.03em}
.clm-skew h2,.clm-skew img{transform:skewY(var(--sk,0deg));will-change:transform}
.clm-skew img{width:min(620px,100%);aspect-ratio:16/10;object-fit:cover;border-radius:18px}
@media (prefers-reduced-motion:reduce){.clm-skew,.clm-skew *,.clm-skew::before,.clm-skew::after,.clm-skew *::before,.clm-skew *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clm-skew');if(!s||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
  var last=window.scrollY,cur=0;
  (function loop(){var y=window.scrollY,v=y-last;last=y;cur+=(Math.max(-8,Math.min(8,v*.25))-cur)*.12;s.style.setProperty('--sk',cur.toFixed(2)+'deg');requestAnimationFrame(loop);})();
})();`});

R({c:'scroll', n:'Scroll Linked Rotating Wheel', d:'A large circular text wheel that rotates as the page scrolls, using CSS scroll-driven animations with a JS fallback.', l:'Medium', s:'.clm-wheel', p:'full', tags:['scroll-driven','rotate','circle text'],
h:`<section class="clm-wheel"><div class="w" role="img" aria-label="Design, build, launch, repeat"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><path id="clm-wh-p" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0"/></defs><text><textPath href="#clm-wh-p">DESIGN • BUILD • LAUNCH • REPEAT • DESIGN • BUILD • LAUNCH • REPEAT • </textPath></text></svg><span aria-hidden="true">↓</span></div></section>`,
css:`.clm-wheel{display:grid;place-items:center;min-height:130vh;background:#151719}
.clm-wheel .w{position:sticky;top:20vh;display:grid;place-items:center;width:min(320px,80vw);aspect-ratio:1}
.clm-wheel svg{position:absolute;inset:0;width:100%;height:100%;transform:rotate(var(--r,0deg))}
.clm-wheel text{fill:#F5F5F0;font:700 12.4px "JetBrains Mono",monospace;letter-spacing:2px}
.clm-wheel span{display:grid;place-items:center;width:34%;aspect-ratio:1;border-radius:50%;background:#B9F36B;color:#151719;font-size:40px}`,
js:`(function(){
  var s=document.querySelector('.clm-wheel');if(!s||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;var svg=s.querySelector('svg');
  function upd(){var r=s.getBoundingClientRect();svg.style.setProperty('--r',(-r.top*.4)+'deg');}
  addEventListener('scroll',upd,{passive:true});upd();
})();`});

R({c:'scroll', n:'Horizontal Pinned Timeline Scroll', d:'Vertical scrolling moves a row of timeline cards horizontally while the section stays pinned.', l:'Advanced', s:'.clm-hpin', p:'full', tags:['horizontal','pinned','timeline'],
h:`<section class="clm-hpin"><div class="pin"><h2>Our journey</h2><div class="row"><article><b>2023</b>Idea on a napkin</article><article><b>2024</b>First 50 components</article><article><b>2025</b>Brand Kits launch</article><article><b>2026</b>AI assistant</article><article><b>2027</b>What's next?</article></div></div></section>`,
css:`.clm-hpin{height:300vh;background:#151719}
.clm-hpin .pin{position:sticky;top:0;height:100vh;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
.clm-hpin h2{margin:0 0 30px 24px;color:#F5F5F0;font:800 clamp(30px,5vw,52px) "Space Grotesk",Inter,sans-serif}
.clm-hpin .row{display:flex;gap:20px;padding:0 24px;width:max-content;will-change:transform}
.clm-hpin article{display:grid;align-content:end;gap:6px;width:min(320px,75vw);height:240px;padding:24px;box-sizing:border-box;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:#92999F;font:16px Inter,system-ui,sans-serif}
.clm-hpin b{color:#B9F36B;font:800 40px "Space Grotesk",Inter,sans-serif}
.clm-hpin article:last-child{background:#B9F36B;color:#151719}.clm-hpin article:last-child b{color:#151719}
@media (prefers-reduced-motion:reduce){.clm-hpin{height:auto}.clm-hpin .pin{position:static;height:auto;padding:40px 0}.clm-hpin .row{width:auto;overflow-x:auto}}`,
js:`(function(){
  var s=document.querySelector('.clm-hpin');if(!s||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;var row=s.querySelector('.row');
  function upd(){var r=s.getBoundingClientRect(),max=s.offsetHeight-innerHeight,p=Math.max(0,Math.min(1,-r.top/max)),dist=row.scrollWidth-s.clientWidth+48;row.style.transform='translateX('+(-p*Math.max(0,dist))+'px)';}
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
})();`});

R({c:'scroll', n:'Image Scale Down on Scroll', d:'A full-width image that starts edge-to-edge and scales down into a rounded card as you scroll through it.', l:'Medium', s:'.clm-scaledown', p:'full', tags:['scale','image','scroll'],
h:`<section class="clm-scaledown"><div class="st"><img src="{{IMG}}" alt="Product hero image"></div><p>Keep scrolling</p></section>`,
css:`.clm-scaledown{height:180vh;background:#151719}
.clm-scaledown .st{position:sticky;top:0;height:100vh;display:grid;place-items:center;overflow:hidden}
.clm-scaledown img{width:100%;height:100%;object-fit:cover;transform:scale(var(--s,1));border-radius:var(--rad,0);will-change:transform}
.clm-scaledown p{margin:0;text-align:center;color:#92999F;font:14px Inter,system-ui,sans-serif}
@media (prefers-reduced-motion:reduce){.clm-scaledown{height:auto}.clm-scaledown .st{position:static;height:60vh}}`,
js:`(function(){
  var s=document.querySelector('.clm-scaledown');if(!s||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;var img=s.querySelector('img');
  function upd(){var r=s.getBoundingClientRect(),p=Math.max(0,Math.min(1,-r.top/(s.offsetHeight-innerHeight)));img.style.setProperty('--s',(1-p*.3).toFixed(3));img.style.setProperty('--rad',(p*40)+'px');}
  addEventListener('scroll',upd,{passive:true});upd();
})();`});

/* ---------- HOVER / MOTION ---------- */
R({c:'hover', n:'Jelly Wobble Button', d:'A squishy button that wobbles like jelly on hover — fun for playful brands and kids\' products.', l:'Easy', s:'.clm-jelly', p:'center', tags:['wobble','jelly','playful'],
h:`<button type="button" class="clm-jelly">Squish me</button>`,
css:`.clm-jelly{padding:16px 34px;border:0;border-radius:16px;background:#A78BFA;color:#151719;font:800 17px "Space Grotesk",Inter,sans-serif;cursor:pointer}
.clm-jelly:hover,.clm-jelly:focus-visible{animation:clm-jl .8s both}
.clm-jelly:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
@keyframes clm-jl{0%,100%{transform:scale(1,1)}25%{transform:scale(1.2,.85)}40%{transform:scale(.88,1.12)}55%{transform:scale(1.08,.94)}70%{transform:scale(.97,1.04)}85%{transform:scale(1.02,.99)}}
@media (prefers-reduced-motion:reduce){.clm-jelly:hover,.clm-jelly:focus-visible{animation:none}}`,
js:``});

R({c:'hover', n:'Floating Icons Hover Card', d:'A card where small icons drift upward and scatter around the edges when hovered.', l:'Medium', s:'.clm-ficons', p:'center', tags:['icons','float','card'],
h:`<a href="#" class="clm-ficons"><span class="i" aria-hidden="true">⚡</span><span class="i" aria-hidden="true">✦</span><span class="i" aria-hidden="true">●</span><span class="i" aria-hidden="true">▲</span><h3>Supercharge your pages</h3><p>Hover me</p></a>`,
css:`.clm-ficons{position:relative;display:grid;place-items:center;width:min(300px,100%);height:200px;box-sizing:border-box;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;font:14px Inter,system-ui,sans-serif;overflow:hidden;align-content:center;transition:border-color .3s}
.clm-ficons h3{margin:0;font:700 19px "Space Grotesk",Inter,sans-serif}.clm-ficons p{margin:4px 0 0;color:#92999F}
.clm-ficons .i{position:absolute;left:50%;top:50%;color:#B9F36B;font-size:18px;opacity:0;transition:transform .6s cubic-bezier(.2,.8,.2,1),opacity .4s}
.clm-ficons .i:nth-child(2){color:#A78BFA}.clm-ficons .i:nth-child(4){color:#F5C76B}
.clm-ficons:hover,.clm-ficons:focus-visible{border-color:#B9F36B;outline:none}
.clm-ficons:hover .i,.clm-ficons:focus-visible .i{opacity:1}
.clm-ficons:hover .i:nth-child(1),.clm-ficons:focus-visible .i:nth-child(1){transform:translate(-120px,-70px) rotate(-20deg)}
.clm-ficons:hover .i:nth-child(2),.clm-ficons:focus-visible .i:nth-child(2){transform:translate(100px,-70px) rotate(30deg)}
.clm-ficons:hover .i:nth-child(3),.clm-ficons:focus-visible .i:nth-child(3){transform:translate(-110px,55px)}
.clm-ficons:hover .i:nth-child(4),.clm-ficons:focus-visible .i:nth-child(4){transform:translate(110px,50px) rotate(40deg)}
@media (prefers-reduced-motion:reduce){.clm-ficons .i{transition:opacity .2s}}`,
js:``});

R({c:'hover', n:'Morphing Blob Image Mask', d:'An image clipped by an organic blob shape that slowly morphs, and morphs faster on hover.', l:'Easy', s:'.clm-blobimg', p:'center', tags:['blob','mask','morph'],
h:`<img class="clm-blobimg" src="{{IMG}}" alt="Portrait photo">`,
css:`.clm-blobimg{width:260px;height:260px;object-fit:cover;border-radius:42% 58% 63% 37% / 45% 40% 60% 55%;box-shadow:0 0 0 6px #151719,0 0 0 8px #B9F36B;animation:clm-blob 9s ease-in-out infinite}
.clm-blobimg:hover{animation-duration:3s}
@keyframes clm-blob{25%{border-radius:63% 37% 45% 55% / 55% 60% 40% 45%}50%{border-radius:37% 63% 52% 48% / 38% 52% 48% 62%}75%{border-radius:55% 45% 38% 62% / 62% 38% 62% 38%}}
@media (prefers-reduced-motion:reduce){.clm-blobimg{animation:none}}`,
js:``});
