/* Codely — batch 4 (Dec 9 2026), file 1 of 4: buttons, text effects, hover, loaders, backgrounds, decor, cursor, entrance.
   Conventions: class prefix cli-*, accent #B9F36B, violet #A78BFA, ink #151719, JS hooks use data-* attributes,
   JS wrapped in an IIFE, every animation has a prefers-reduced-motion fallback. */

/* ---------- BUTTONS ---------- */
R({c:'buttons', n:'Liquid Fill Button', d:'A pill button that fills with a wavy liquid from the bottom on hover and focus.', l:'Medium', s:'.cli-liquid', p:'center', tags:['wave','fill','hover'],
h:`<button type="button" class="cli-liquid"><span>Get Started</span></button>`,
css:`.cli-liquid{position:relative;overflow:hidden;padding:15px 34px;border:2px solid #B9F36B;border-radius:999px;background:transparent;color:#B9F36B;font:700 16px "Space Grotesk",Inter,sans-serif;cursor:pointer;isolation:isolate;transition:color .35s}
.cli-liquid::before{content:"";position:absolute;left:-50%;top:100%;width:200%;height:200%;background:#B9F36B;border-radius:42%;z-index:-1;transition:top .6s ease;animation:cli-liq 4s linear infinite}
.cli-liquid:hover,.cli-liquid:focus-visible{color:#151719}
.cli-liquid:hover::before,.cli-liquid:focus-visible::before{top:-60%}
.cli-liquid:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@keyframes cli-liq{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cli-liquid::before{animation:none;transition:none}}`,
js:``});

R({c:'buttons', n:'Hold to Confirm Button', d:'A destructive action that only fires after the user presses and holds for 1.2 seconds, with a progress fill. Works with mouse, touch and keyboard (hold Space or Enter).', l:'Advanced', s:'.cli-hold', p:'center', tags:['hold','confirm','delete'],
h:`<button type="button" class="cli-hold" data-hold><span class="f" aria-hidden="true"></span><span class="t">Hold to delete</span></button>
<p class="cli-hold-msg" role="status" aria-live="polite"></p>`,
css:`.cli-hold{position:relative;overflow:hidden;padding:14px 28px;border:1px solid #FF7777;border-radius:10px;background:#22272B;color:#FF7777;font:700 15px Inter,system-ui,sans-serif;cursor:pointer;user-select:none;-webkit-user-select:none;touch-action:none}
.cli-hold .f{position:absolute;inset:0;background:#FF7777;transform:scaleX(0);transform-origin:left}
.cli-hold .t{position:relative}
.cli-hold.on .t{color:#151719}
.cli-hold:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.cli-hold-msg{min-height:20px;margin:12px 0 0;text-align:center;color:#92999F;font:14px Inter,system-ui,sans-serif}
@media (prefers-reduced-motion:reduce){.cli-hold,.cli-hold *,.cli-hold::before,.cli-hold::after,.cli-hold *::before,.cli-hold *::after,.cli-hold-msg,.cli-hold-msg *,.cli-hold-msg::before,.cli-hold-msg::after,.cli-hold-msg *::before,.cli-hold-msg *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var b=document.querySelector('[data-hold]');if(!b)return;
  var f=b.querySelector('.f'),t=b.querySelector('.t'),msg=document.querySelector('.cli-hold-msg'),start=0,raf=0,DUR=1200,done=false;
  function tick(now){var p=Math.min(1,(now-start)/DUR);f.style.transform='scaleX('+p+')';if(p>.5)b.classList.add('on');if(p>=1){done=true;t.textContent='Deleted';msg.textContent='Item deleted.';return;}raf=requestAnimationFrame(tick);}
  function down(e){if(done)return;if(e.type==='keydown'){if(e.key!==' '&&e.key!=='Enter')return;e.preventDefault();if(e.repeat)return;}start=performance.now();raf=requestAnimationFrame(tick);}
  function up(){if(done)return;cancelAnimationFrame(raf);f.style.transform='scaleX(0)';b.classList.remove('on');msg.textContent='Keep holding to confirm.';}
  b.addEventListener('pointerdown',down);b.addEventListener('keydown',down);
  ['pointerup','pointerleave','keyup','blur'].forEach(function(ev){b.addEventListener(ev,up);});
})();`});

R({c:'buttons', n:'Copy to Clipboard Button', d:'An icon + label button that copies a value and morphs into a check mark for two seconds.', l:'Easy', s:'.cli-copy', p:'center', tags:['copy','clipboard','feedback'],
h:`<div class="cli-copy">
  <code>npm i codely-ui</code>
  <button type="button" data-copy="npm i codely-ui" aria-label="Copy install command">
    <svg class="i1" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>
    <svg class="i2" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>
  </button>
  <span class="sr" role="status" aria-live="polite"></span>
</div>`,
css:`.cli-copy{display:inline-flex;align-items:center;gap:10px;padding:8px 8px 8px 18px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.cli-copy code{font:14px "JetBrains Mono",ui-monospace,monospace;color:#F5F5F0}
.cli-copy button{position:relative;display:grid;place-items:center;width:38px;height:38px;border:0;border-radius:9px;background:#2B3136;color:#F5F5F0;cursor:pointer;transition:background .2s}
.cli-copy button:hover{background:#343A3F}.cli-copy button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cli-copy svg{position:absolute;width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .25s,opacity .25s}
.cli-copy .i2{opacity:0;transform:scale(.4);stroke:#B9F36B}
.cli-copy.ok .i1{opacity:0;transform:scale(.4)}.cli-copy.ok .i2{opacity:1;transform:none}
.cli-copy .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.cli-copy,.cli-copy *,.cli-copy::before,.cli-copy::after,.cli-copy *::before,.cli-copy *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var w=document.querySelector('.cli-copy');if(!w)return;var b=w.querySelector('[data-copy]'),sr=w.querySelector('.sr'),tm;
  b.addEventListener('click',function(){
    var v=b.getAttribute('data-copy');
    function ok(){w.classList.add('ok');sr.textContent='Copied';clearTimeout(tm);tm=setTimeout(function(){w.classList.remove('ok');sr.textContent='';},2000);}
    if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(ok,ok);}else{ok();}
  });
})();`});

R({c:'buttons', n:'Stacked Shadow Button', d:'A retro button with an offset hard shadow that presses down flat when clicked.', l:'Easy', s:'.cli-stack', p:'center', tags:['retro','brutalist','press'],
h:`<button type="button" class="cli-stack">Claim my spot</button>`,
css:`.cli-stack{padding:15px 30px;border:2px solid #151719;border-radius:10px;background:#B9F36B;color:#151719;font:800 16px "Space Grotesk",Inter,sans-serif;cursor:pointer;box-shadow:6px 6px 0 #A78BFA,6px 6px 0 2px #151719;transition:transform .12s,box-shadow .12s}
.cli-stack:hover{transform:translate(-2px,-2px);box-shadow:8px 8px 0 #A78BFA,8px 8px 0 2px #151719}
.cli-stack:active{transform:translate(6px,6px);box-shadow:0 0 0 #A78BFA,0 0 0 0 #151719}
.cli-stack:focus-visible{outline:3px solid #F5F5F0;outline-offset:4px}
@media (prefers-reduced-motion:reduce){.cli-stack,.cli-stack *,.cli-stack::before,.cli-stack::after,.cli-stack *::before,.cli-stack *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

R({c:'buttons', n:'Icon Expand Button', d:'A round icon button that expands to reveal its label on hover or focus — great for floating actions.', l:'Easy', s:'.cli-expand', p:'center', tags:['fab','expand','icon'],
h:`<button type="button" class="cli-expand"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg><span>New project</span></button>`,
css:`.cli-expand{display:inline-flex;align-items:center;height:52px;max-width:52px;overflow:hidden;padding:0 15px;gap:12px;border:0;border-radius:999px;background:#B9F36B;color:#151719;font:700 15px Inter,system-ui,sans-serif;white-space:nowrap;cursor:pointer;box-shadow:0 10px 30px rgba(185,243,107,.25);transition:max-width .4s cubic-bezier(.2,.8,.2,1)}
.cli-expand svg{flex:none;width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2.5;stroke-linecap:round}
.cli-expand span{opacity:0;transition:opacity .2s}
.cli-expand:hover,.cli-expand:focus-visible{max-width:220px}
.cli-expand:hover span,.cli-expand:focus-visible span{opacity:1;transition-delay:.12s}
.cli-expand:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.cli-expand{transition:none}}`,
js:``});

R({c:'buttons', n:'Social Share Fan Button', d:'A share button that fans out three social action buttons in an arc when opened.', l:'Medium', s:'.cli-fan', p:'center', tags:['share','fan','menu'],
h:`<div class="cli-fan">
  <button type="button" class="main" aria-expanded="false" aria-controls="cli-fan-list" aria-label="Share"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button>
  <ul id="cli-fan-list">
    <li><a href="#" aria-label="Share on X">X</a></li>
    <li><a href="#" aria-label="Share on LinkedIn">in</a></li>
    <li><a href="#" aria-label="Copy link">🔗</a></li>
  </ul>
</div>`,
css:`.cli-fan{position:relative;width:64px;height:64px;margin:90px}
.cli-fan .main{position:relative;z-index:2;width:64px;height:64px;border:0;border-radius:50%;background:#B9F36B;color:#151719;cursor:pointer;display:grid;place-items:center;transition:transform .3s}
.cli-fan .main svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2}
.cli-fan .main:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.cli-fan.open .main{transform:rotate(-20deg)}
.cli-fan ul{list-style:none;margin:0;padding:0}
.cli-fan li{position:absolute;left:8px;top:8px;transition:transform .35s cubic-bezier(.3,1.5,.6,1),opacity .2s;opacity:0;pointer-events:none}
.cli-fan a{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font:700 15px Inter,system-ui,sans-serif;text-decoration:none}
.cli-fan a:hover,.cli-fan a:focus-visible{background:#A78BFA;color:#151719;outline:none}
.cli-fan.open li{opacity:1;pointer-events:auto}
.cli-fan.open li:nth-child(1){transform:translate(-78px,-20px)}
.cli-fan.open li:nth-child(2){transform:translate(0,-80px);transition-delay:.05s}
.cli-fan.open li:nth-child(3){transform:translate(78px,-20px);transition-delay:.1s}
@media (prefers-reduced-motion:reduce){.cli-fan li,.cli-fan .main{transition:opacity .2s}}`,
js:`(function(){
  var w=document.querySelector('.cli-fan');if(!w)return;var b=w.querySelector('.main');
  function set(o){w.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');}
  b.addEventListener('click',function(){set(!w.classList.contains('open'));});
  w.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);b.focus();}});
  document.addEventListener('click',function(e){if(!w.contains(e.target))set(false);});
})();`});

R({c:'buttons', n:'Gradient Pill Button Group', d:'A segmented group of three pill buttons sharing one moving gradient highlight.', l:'Medium', s:'.cli-pgroup', p:'center', tags:['segmented','gradient','group'],
h:`<div class="cli-pgroup" role="group" aria-label="Billing period">
  <span class="hl" aria-hidden="true"></span>
  <button type="button" aria-pressed="true">Weekly</button>
  <button type="button" aria-pressed="false">Monthly</button>
  <button type="button" aria-pressed="false">Yearly</button>
</div>`,
css:`.cli-pgroup{position:relative;display:inline-grid;grid-template-columns:repeat(3,1fr);padding:5px;border-radius:999px;background:#22272B;border:1px solid #343A3F}
.cli-pgroup .hl{position:absolute;top:5px;bottom:5px;left:5px;width:calc((100% - 10px)/3);border-radius:999px;background:linear-gradient(90deg,#B9F36B,#A78BFA);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.cli-pgroup button{position:relative;padding:11px 22px;border:0;background:none;color:#92999F;font:600 14px Inter,system-ui,sans-serif;border-radius:999px;cursor:pointer;transition:color .2s}
.cli-pgroup button[aria-pressed=true]{color:#151719}
.cli-pgroup button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cli-pgroup .hl{transition:none}}
/* a11y: contrast and focus */.cli-pgroup > button:nth-of-type(1){color:#969798}`,
js:`(function(){
  var g=document.querySelector('.cli-pgroup');if(!g)return;var hl=g.querySelector('.hl'),bs=g.querySelectorAll('button');
  Array.prototype.forEach.call(bs,function(b,i){b.addEventListener('click',function(){
    Array.prototype.forEach.call(bs,function(x){x.setAttribute('aria-pressed','false');});
    b.setAttribute('aria-pressed','true');hl.style.transform='translateX('+(i*100)+'%)';
  });});
})();`});

R({c:'buttons', n:'Download Progress Button', d:'A download button that turns into a progress bar with a percent label, then a finished state.', l:'Medium', s:'.cli-dl', p:'center', tags:['download','progress','state'],
h:`<button type="button" class="cli-dl" data-dl><span class="bar" aria-hidden="true"></span><span class="lbl">Download PDF</span></button>`,
css:`.cli-dl{position:relative;overflow:hidden;min-width:220px;padding:15px 26px;border:0;border-radius:10px;background:#2B3136;color:#F5F5F0;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}
.cli-dl .bar{position:absolute;left:0;top:0;bottom:0;width:0;background:#B9F36B;transition:width .15s linear}
.cli-dl .lbl{position:relative;mix-blend-mode:difference;color:#F5F5F0}
.cli-dl.done{background:#B9F36B}.cli-dl.done .lbl{mix-blend-mode:normal;color:#151719}
.cli-dl:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.cli-dl[aria-busy=true]{cursor:progress}
@media (prefers-reduced-motion:reduce){.cli-dl,.cli-dl *,.cli-dl::before,.cli-dl::after,.cli-dl *::before,.cli-dl *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var b=document.querySelector('[data-dl]');if(!b)return;var bar=b.querySelector('.bar'),l=b.querySelector('.lbl'),busy=false;
  b.addEventListener('click',function(){
    if(busy)return;if(b.classList.contains('done')){b.classList.remove('done');bar.style.width='0';l.textContent='Download PDF';return;}
    busy=true;b.setAttribute('aria-busy','true');var p=0;
    var iv=setInterval(function(){p=Math.min(100,p+Math.random()*12+3);bar.style.width=p+'%';l.textContent=Math.round(p)+'%';
      if(p>=100){clearInterval(iv);busy=false;b.removeAttribute('aria-busy');b.classList.add('done');l.textContent='✓ Downloaded';}},120);
  });
})();`});

R({c:'buttons', n:'Arrow Circle CTA', d:'A text CTA paired with a circular arrow badge that rotates and fills on hover.', l:'Easy', s:'.cli-acta', p:'center', tags:['cta','arrow','link'],
h:`<a href="#" class="cli-acta">See the case study <span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M8 7h9v9"/></svg></span></a>`,
css:`.cli-acta{display:inline-flex;align-items:center;gap:14px;color:#F5F5F0;font:600 18px "Space Grotesk",Inter,sans-serif;text-decoration:none}
.cli-acta span{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;border:1.5px solid #B9F36B;color:#B9F36B;transition:background .25s,color .25s,transform .35s}
.cli-acta svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.cli-acta:hover span,.cli-acta:focus-visible span{background:#B9F36B;color:#151719;transform:rotate(45deg)}
.cli-acta:focus-visible{outline:2px solid #A78BFA;outline-offset:6px;border-radius:999px}
@media (prefers-reduced-motion:reduce){.cli-acta span{transition:background .2s,color .2s}.cli-acta:hover span{transform:none}}`,
js:``});

R({c:'buttons', n:'Confetti Burst Button', d:'A celebratory button that sprays brand-coloured confetti from the click point. Skips the effect when the user prefers reduced motion.', l:'Advanced', s:'.cli-confetti', p:'center', tags:['confetti','celebrate','click'],
h:`<button type="button" class="cli-confetti">🎉 Celebrate</button>`,
css:`.cli-confetti{position:relative;padding:15px 30px;border:0;border-radius:10px;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font:800 16px "Space Grotesk",Inter,sans-serif;cursor:pointer}
.cli-confetti:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
.cli-confetti-bit{position:fixed;width:8px;height:12px;border-radius:2px;pointer-events:none;z-index:9999}
@media (prefers-reduced-motion:reduce){.cli-confetti,.cli-confetti *,.cli-confetti::before,.cli-confetti::after,.cli-confetti *::before,.cli-confetti *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var b=document.querySelector('.cli-confetti');if(!b)return;var cols=['#B9F36B','#A78BFA','#F5F5F0','#F5C76B'];
  b.addEventListener('click',function(e){
    if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var r=b.getBoundingClientRect(),x=e.clientX||r.left+r.width/2,y=e.clientY||r.top+r.height/2;
    for(var i=0;i<40;i++){(function(){
      var d=document.createElement('span');d.className='cli-confetti-bit';d.style.background=cols[i%4];d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);
      var a=Math.random()*Math.PI*2,v=4+Math.random()*7,vx=Math.cos(a)*v,vy=Math.sin(a)*v-6,px=0,py=0,rot=0,t=0;
      (function step(){t++;vy+=.35;px+=vx;py+=vy;rot+=12;d.style.transform='translate('+px+'px,'+py+'px) rotate('+rot+'deg)';d.style.opacity=String(1-t/70);if(t<70)requestAnimationFrame(step);else d.remove();})();
    })();}
  });
})();`});

/* ---------- TEXT ---------- */
R({c:'text', n:'Variable Weight Wave Text', d:'A headline whose letters ripple through font weights like a wave, using a variable font axis.', l:'Medium', s:'.cli-vwave', p:'center', tags:['variable font','wave','headline'],
h:`<h2 class="cli-vwave" aria-label="Design in motion"><span aria-hidden="true">D</span><span aria-hidden="true">e</span><span aria-hidden="true">s</span><span aria-hidden="true">i</span><span aria-hidden="true">g</span><span aria-hidden="true">n</span><span aria-hidden="true">&nbsp;</span><span aria-hidden="true">i</span><span aria-hidden="true">n</span><span aria-hidden="true">&nbsp;</span><span aria-hidden="true">m</span><span aria-hidden="true">o</span><span aria-hidden="true">t</span><span aria-hidden="true">i</span><span aria-hidden="true">o</span><span aria-hidden="true">n</span></h2>`,
css:`@import url("https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap");
.cli-vwave{margin:0;font:100 clamp(36px,7vw,76px) Inter,system-ui,sans-serif;color:#F5F5F0;letter-spacing:-.02em}
.cli-vwave span{display:inline-block;animation:cli-vw 2.4s ease-in-out infinite}
.cli-vwave span:nth-child(odd){color:#B9F36B}
.cli-vwave span:nth-child(1){animation-delay:0s}.cli-vwave span:nth-child(2){animation-delay:.08s}.cli-vwave span:nth-child(3){animation-delay:.16s}.cli-vwave span:nth-child(4){animation-delay:.24s}.cli-vwave span:nth-child(5){animation-delay:.32s}.cli-vwave span:nth-child(6){animation-delay:.4s}.cli-vwave span:nth-child(8){animation-delay:.56s}.cli-vwave span:nth-child(9){animation-delay:.64s}.cli-vwave span:nth-child(11){animation-delay:.8s}.cli-vwave span:nth-child(12){animation-delay:.88s}.cli-vwave span:nth-child(13){animation-delay:.96s}.cli-vwave span:nth-child(14){animation-delay:1.04s}.cli-vwave span:nth-child(15){animation-delay:1.12s}.cli-vwave span:nth-child(16){animation-delay:1.2s}
@keyframes cli-vw{0%,100%{font-weight:100}50%{font-weight:900}}
@media (prefers-reduced-motion:reduce){.cli-vwave span{animation:none;font-weight:700}}`,
js:``});

R({c:'text', n:'Gradient Text Scroll Fill', d:'A paragraph whose words fill from muted grey to bright text as you scroll it through the viewport.', l:'Medium', s:'.cli-sfill', p:'full', tags:['scroll','reveal','paragraph'],
h:`<section class="cli-sfill">
  <p data-sfill>We build tools for people who ship. Every component is accessible, themeable and ready to paste into the builder you already use. No lock-in, no bloat, just good defaults.</p>
</section>`,
css:`.cli-sfill{padding:30vh 24px;background:#151719}
.cli-sfill p{max-width:820px;margin:0 auto;font:600 clamp(26px,4vw,44px)/1.3 "Space Grotesk",Inter,sans-serif;color:#343A3F}
.cli-sfill .w{transition:color .3s}.cli-sfill .w.on{color:#F5F5F0}.cli-sfill .w.on.hi{color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cli-sfill,.cli-sfill *,.cli-sfill::before,.cli-sfill::after,.cli-sfill *::before,.cli-sfill *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var p=document.querySelector('[data-sfill]');if(!p)return;
  var words=p.textContent.trim().split(/\\s+/);p.textContent='';
  var spans=words.map(function(w,i){var s=document.createElement('span');s.className='w'+(/ship|accessible|paste/.test(w)?' hi':'');s.textContent=w+(i<words.length-1?' ':'');p.appendChild(s);return s;});
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){spans.forEach(function(s){s.classList.add('on');});return;}
  function upd(){var r=p.getBoundingClientRect(),vh=innerHeight,prog=Math.max(0,Math.min(1,(vh*.8-r.top)/(r.height+vh*.3))),n=Math.round(prog*spans.length);
    spans.forEach(function(s,i){s.classList.toggle('on',i<n);});}
  addEventListener('scroll',upd,{passive:true});addEventListener('resize',upd);upd();
})();`});

R({c:'text', n:'Strikethrough Rewrite Headline', d:'A headline that crosses out an old word and writes a better one next to it — perfect for before/after positioning.', l:'Easy', s:'.cli-strike', p:'center', tags:['strikethrough','headline','copywriting'],
h:`<h2 class="cli-strike">Stop <s>guessing</s> <em>knowing</em> what converts.</h2>`,
css:`.cli-strike{margin:0;max-width:760px;text-align:center;font:700 clamp(30px,5vw,56px)/1.15 "Space Grotesk",Inter,sans-serif;color:#F5F5F0}
.cli-strike s{position:relative;text-decoration:none;color:#92999F}
.cli-strike s::after{content:"";position:absolute;left:-4%;top:52%;width:108%;height:.12em;background:#FF7777;border-radius:4px;transform:scaleX(0);transform-origin:left;animation:cli-st .6s .4s ease forwards}
.cli-strike em{display:inline-block;font-style:normal;color:#B9F36B;opacity:0;transform:translateY(.3em);animation:cli-em .5s 1s ease forwards}
@keyframes cli-st{to{transform:scaleX(1)}}
@keyframes cli-em{to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.cli-strike s::after{animation:none;transform:none}.cli-strike em{animation:none;opacity:1;transform:none}}`,
js:``});

R({c:'text', n:'Split Color Headline', d:'A headline split horizontally across two colours with a hard edge, using background-clip text.', l:'Easy', s:'.cli-split', p:'center', tags:['split','gradient','headline'],
h:`<h2 class="cli-split">BUILD FASTER</h2>`,
css:`.cli-split{margin:0;font:900 clamp(44px,10vw,120px)/1 "Space Grotesk",Inter,sans-serif;letter-spacing:-.03em;background:linear-gradient(180deg,#F5F5F0 0 52%,#B9F36B 52% 100%);-webkit-background-clip:text;background-clip:text;color:transparent}`,
js:``});

R({c:'text', n:'Letter Spacing Breathe Text', d:'A calm, editorial headline that slowly expands and contracts its letter spacing.', l:'Easy', s:'.cli-breathe', p:'center', tags:['letter spacing','calm','editorial'],
h:`<h2 class="cli-breathe">BREATHE</h2>`,
css:`.cli-breathe{margin:0;font:300 clamp(32px,7vw,72px) "Space Grotesk",Inter,sans-serif;color:#F5F5F0;letter-spacing:.1em;animation:cli-br 5s ease-in-out infinite;text-shadow:0 0 30px rgba(185,243,107,.25)}
@keyframes cli-br{50%{letter-spacing:.45em;color:#B9F36B}}
@media (prefers-reduced-motion:reduce){.cli-breathe{animation:none;letter-spacing:.25em}}`,
js:``});

R({c:'text', n:'Highlighted Keyword Cycle', d:'A sentence where one keyword is boxed in a lime highlight that cycles through alternatives.', l:'Medium', s:'.cli-kwc', p:'center', tags:['rotate','keyword','highlight'],
h:`<h2 class="cli-kwc">Codely is made for <span class="box" data-kwc="designers,developers,freelancers,agencies" aria-live="polite">designers</span></h2>`,
css:`.cli-kwc{margin:0;text-align:center;font:700 clamp(28px,5vw,52px)/1.25 "Space Grotesk",Inter,sans-serif;color:#F5F5F0}
.cli-kwc .box{display:inline-block;padding:0 .3em;border-radius:.2em;background:#B9F36B;color:#151719;transition:opacity .25s,transform .25s}
.cli-kwc .box.out{opacity:0;transform:translateY(-.3em) scale(.95)}
@media (prefers-reduced-motion:reduce){.cli-kwc .box{transition:none}}`,
js:`(function(){
  var b=document.querySelector('[data-kwc]');if(!b)return;var words=b.getAttribute('data-kwc').split(','),i=0;
  setInterval(function(){b.classList.add('out');setTimeout(function(){i=(i+1)%words.length;b.textContent=words[i];b.classList.remove('out');},250);},2200);
})();`});

R({c:'text', n:'Text Mask Image Fill', d:'Giant display text filled with a slowly panning image using background-clip.', l:'Easy', s:'.cli-tmask', p:'center', tags:['mask','image','display'],
h:`<h2 class="cli-tmask">EXPLORE</h2>`,
css:`.cli-tmask{margin:0;font:900 clamp(56px,14vw,170px)/.9 "Space Grotesk",Inter,sans-serif;letter-spacing:-.04em;background:url("{{IMG}}") center/cover,#B9F36B;-webkit-background-clip:text;background-clip:text;color:transparent;animation:cli-tm 14s ease-in-out infinite alternate}
@keyframes cli-tm{to{background-position:80% 30%}}
@media (prefers-reduced-motion:reduce){.cli-tmask{animation:none}}`,
js:``});

R({c:'text', n:'Number Ticker Headline', d:'A headline with a big number that ticks up digit by digit, slot-machine style, when it enters the viewport.', l:'Medium', s:'.cli-nticker', p:'center', tags:['counter','slot','stats'],
h:`<div class="cli-nticker"><p class="big" data-ticker="12480" aria-label="12,480">0</p><p>creators shipped a page with Codely this month</p></div>`,
css:`.cli-nticker{text-align:center;font:16px Inter,system-ui,sans-serif;color:#92999F}
.cli-nticker p{margin:0}
.cli-nticker .big{display:flex;justify-content:center;font:800 clamp(52px,10vw,110px)/1 "JetBrains Mono",ui-monospace,monospace;color:#B9F36B;margin-bottom:10px}
.cli-nticker .d{display:inline-block;height:1em;overflow:hidden}
.cli-nticker .d i{display:block;font-style:normal;transition:transform 1.4s cubic-bezier(.2,.8,.2,1)}
.cli-nticker .d i span{display:block;height:1em}
@media (prefers-reduced-motion:reduce){.cli-nticker .d i{transition:none}}`,
js:`(function(){
  var el=document.querySelector('[data-ticker]');if(!el)return;var str=Number(el.getAttribute('data-ticker')).toLocaleString('en-US');el.textContent='';
  var cols=[];str.split('').forEach(function(ch,i){var d=document.createElement('span');d.className='d';d.setAttribute('aria-hidden','true');
    if(/\\d/.test(ch)){var col=document.createElement('i');for(var n=0;n<=9;n++){var s=document.createElement('span');s.textContent=n;col.appendChild(s);}d.appendChild(col);cols.push({col:col,n:+ch,i:i});}else{d.textContent=ch;}
    el.appendChild(d);});
  function go(){cols.forEach(function(c){c.col.style.transitionDelay=(c.i*.08)+'s';c.col.style.transform='translateY(-'+c.n+'em)';});}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){go();io.disconnect();}});io.observe(el);}else go();
})();`});

R({c:'text', n:'Hand-Drawn Circle Highlight', d:'A word in a headline gets circled with a hand-drawn SVG stroke that draws itself on load.', l:'Easy', s:'.cli-circle', p:'center', tags:['svg','highlight','hand drawn'],
h:`<h2 class="cli-circle">Launch in <span>one day<svg viewBox="0 0 220 80" preserveAspectRatio="none" aria-hidden="true"><path d="M30 18C80 4 190 6 208 30c16 22-40 42-110 44C38 76 6 60 12 40 18 22 60 10 120 9"/></svg></span>, not one month.</h2>`,
css:`.cli-circle{margin:0;max-width:760px;text-align:center;font:700 clamp(28px,5vw,54px)/1.25 "Space Grotesk",Inter,sans-serif;color:#F5F5F0}
.cli-circle span{position:relative;display:inline-block;color:#B9F36B}
.cli-circle svg{position:absolute;left:-12%;top:-22%;width:124%;height:144%;overflow:visible;fill:none;stroke:#A78BFA;stroke-width:3;stroke-linecap:round;stroke-dasharray:600;stroke-dashoffset:600;animation:cli-cd 1.2s .3s ease forwards}
@keyframes cli-cd{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.cli-circle svg{animation:none;stroke-dashoffset:0}}`,
js:``});

R({c:'text', n:'Terminal Prompt Headline', d:'A command-line style headline with a blinking block cursor and typed command output.', l:'Medium', s:'.cli-term', p:'center', tags:['terminal','typing','developer'],
h:`<div class="cli-term" role="img" aria-label="Terminal: codely add hero, output: Added hero section in 0.4 seconds">
  <div class="bar" aria-hidden="true"><i></i><i></i><i></i></div>
  <pre aria-hidden="true"><span class="p">$</span> <span data-term="codely add hero --theme lime"></span><span class="cur"></span>
<span class="out">✓ Added hero section in 0.4s</span></pre>
</div>`,
css:`.cli-term{width:min(560px,100%);box-sizing:border-box;border-radius:14px;background:#0f1113;border:1px solid #343A3F;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.cli-term .bar{display:flex;gap:7px;padding:12px 14px;background:#22272B}.cli-term .bar i{width:11px;height:11px;border-radius:50%;background:#343A3F}.cli-term .bar i:first-child{background:#FF7777}.cli-term .bar i:nth-child(2){background:#F5C76B}.cli-term .bar i:nth-child(3){background:#B9F36B}
.cli-term pre{margin:0;padding:20px;font:15px/1.7 "JetBrains Mono",ui-monospace,monospace;color:#F5F5F0;white-space:pre-wrap}
.cli-term .p{color:#B9F36B}.cli-term .out{color:#A78BFA;opacity:0;transition:opacity .4s}.cli-term .out.on{opacity:1}
.cli-term .cur{display:inline-block;width:.6em;height:1.1em;vertical-align:-.2em;background:#B9F36B;animation:cli-blk 1s steps(1) infinite}
@keyframes cli-blk{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.cli-term .cur{animation:none}}`,
js:`(function(){
  var t=document.querySelector('[data-term]');if(!t)return;var s=t.getAttribute('data-term'),out=document.querySelector('.cli-term .out'),i=0;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){t.textContent=s;out.classList.add('on');return;}
  (function type(){t.textContent=s.slice(0,++i);if(i<s.length)setTimeout(type,55+Math.random()*60);else setTimeout(function(){out.classList.add('on');},400);})();
})();`});

/* ---------- HOVER ---------- */
R({c:'hover', n:'Image Reveal Link List', d:'A list of large text links that each reveal a floating image preview following the cursor on hover.', l:'Advanced', s:'.cli-rlist', p:'full', tags:['portfolio','cursor','image'],
h:`<section class="cli-rlist">
  <ul>
    <li><a href="#" data-hue="0">Brand identity <span>01</span></a></li>
    <li><a href="#" data-hue="90">Product design <span>02</span></a></li>
    <li><a href="#" data-hue="200">Web development <span>03</span></a></li>
    <li><a href="#" data-hue="280">Motion & video <span>04</span></a></li>
  </ul>
  <img class="pv" src="{{IMG}}" alt="" aria-hidden="true">
</section>`,
css:`.cli-rlist{position:relative;max-width:900px;margin:0 auto;padding:40px 20px;font-family:"Space Grotesk",Inter,sans-serif}
.cli-rlist ul{list-style:none;margin:0;padding:0}
.cli-rlist a{display:flex;justify-content:space-between;align-items:baseline;padding:22px 0;border-bottom:1px solid #343A3F;color:#F5F5F0;font-weight:700;font-size:clamp(26px,5vw,52px);text-decoration:none;transition:color .2s,padding .3s}
.cli-rlist a span{font:14px "JetBrains Mono",monospace;color:#92999F}
.cli-rlist a:hover,.cli-rlist a:focus-visible{color:#B9F36B;padding-left:14px;outline:none}
.cli-rlist .pv{position:fixed;left:0;top:0;width:240px;height:160px;object-fit:cover;border-radius:12px;pointer-events:none;opacity:0;transform:translate(-50%,-50%) scale(.8);transition:opacity .25s,transform .25s;z-index:5}
.cli-rlist .pv.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
@media (hover:none){.cli-rlist .pv{display:none}}
/* a11y: contrast and focus */.cli-rlist :focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cli-rlist,.cli-rlist *,.cli-rlist::before,.cli-rlist::after,.cli-rlist *::before,.cli-rlist *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var w=document.querySelector('.cli-rlist');if(!w)return;var pv=w.querySelector('.pv'),x=0,y=0,cx=0,cy=0,raf;
  function loop(){if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){cx=x;cy=y}else{cx+=(x-cx)*.15;cy+=(y-cy)*.15}pv.style.left=cx+'px';pv.style.top=cy+'px';raf=requestAnimationFrame(loop);}
  w.querySelectorAll('a').forEach(function(a){
    a.addEventListener('mouseenter',function(){pv.style.filter='hue-rotate('+a.getAttribute('data-hue')+'deg)';pv.classList.add('on');if(!raf)loop();});
    a.addEventListener('mouseleave',function(){pv.classList.remove('on');});
  });
  w.addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;});
})();`});

R({c:'hover', n:'Directional Hover Fill Card', d:'A card whose fill slides in from whichever edge the pointer entered.', l:'Advanced', s:'.cli-dir', p:'center', tags:['direction','fill','card'],
h:`<div class="cli-dirs">
  <a href="#" class="cli-dir"><span class="fill" aria-hidden="true"></span><strong>Strategy</strong><small>Plan the launch</small></a>
  <a href="#" class="cli-dir"><span class="fill" aria-hidden="true"></span><strong>Design</strong><small>Make it beautiful</small></a>
  <a href="#" class="cli-dir"><span class="fill" aria-hidden="true"></span><strong>Build</strong><small>Ship it fast</small></a>
</div>`,
css:`.cli-dirs{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:14px;width:min(720px,100%);box-sizing:border-box}
.cli-dir{position:relative;overflow:hidden;display:grid;gap:6px;padding:34px 22px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;font-family:Inter,system-ui,sans-serif}
.cli-dir .fill{position:absolute;inset:0;background:#B9F36B;transform:translate(0,101%);transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.cli-dir strong,.cli-dir small{position:relative;transition:color .3s}
.cli-dir strong{font:700 22px "Space Grotesk",Inter,sans-serif}.cli-dir small{color:#92999F;font-size:14px}
.cli-dir.in strong,.cli-dir.in small{color:#151719}
.cli-dir:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.cli-dir:focus-visible .fill{transform:none}.cli-dir:focus-visible strong,.cli-dir:focus-visible small{color:#151719}
@media (prefers-reduced-motion:reduce){.cli-dir,.cli-dir *,.cli-dir::before,.cli-dir::after,.cli-dir *::before,.cli-dir *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  function side(el,e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;return Math.abs(x)>Math.abs(y)?(x>0?'translate(101%,0)':'translate(-101%,0)'):(y>0?'translate(0,101%)':'translate(0,-101%)');}
  document.querySelectorAll('.cli-dir').forEach(function(c){var f=c.querySelector('.fill');
    c.addEventListener('mouseenter',function(e){f.style.transition='none';f.style.transform=side(c,e);f.offsetWidth;f.style.transition='';f.style.transform='translate(0,0)';c.classList.add('in');});
    c.addEventListener('mouseleave',function(e){f.style.transform=side(c,e);c.classList.remove('in');});
  });
})();`});

R({c:'hover', n:'Glare Sweep Card', d:'A product card with a glossy glare stripe that sweeps across on hover, like light over glass.', l:'Easy', s:'.cli-glare', p:'center', tags:['glare','shine','card'],
h:`<article class="cli-glare"><img src="{{IMG}}" alt="Product photo"><div><h3>Aurora Headphones</h3><p>Spatial audio, 40h battery</p></div></article>`,
css:`.cli-glare{position:relative;overflow:hidden;width:min(300px,100%);box-sizing:border-box;border-radius:18px;background:#22272B;border:1px solid #343A3F;font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.cli-glare img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover}
.cli-glare div{padding:16px 18px}.cli-glare h3{margin:0 0 4px;font:700 18px "Space Grotesk",Inter,sans-serif}.cli-glare p{margin:0;color:#92999F;font-size:14px}
.cli-glare::after{content:"";position:absolute;top:-50%;left:-80%;width:50%;height:200%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.28),transparent);transform:rotate(20deg);transition:left .7s ease}
.cli-glare:hover::after{left:130%}
@media (prefers-reduced-motion:reduce){.cli-glare::after{display:none}}`,
js:``});

R({c:'hover', n:'Underline Grow List Links', d:'A vertical nav list where a thick lime bar grows from the left of the hovered item and the label nudges right.', l:'Easy', s:'.cli-ugl', p:'center', tags:['nav','list','underline'],
h:`<nav class="cli-ugl" aria-label="Docs"><a href="#">Getting started</a><a href="#" aria-current="page">Components</a><a href="#">Theming</a><a href="#">Exporting</a></nav>`,
css:`.cli-ugl{display:grid;gap:4px;width:240px;font:600 16px Inter,system-ui,sans-serif}
.cli-ugl a{position:relative;padding:10px 14px;color:#92999F;text-decoration:none;border-radius:8px;transition:color .2s,padding .25s}
.cli-ugl a::before{content:"";position:absolute;left:0;top:20%;bottom:20%;width:4px;border-radius:4px;background:#B9F36B;transform:scaleY(0);transition:transform .25s}
.cli-ugl a:hover,.cli-ugl a:focus-visible,.cli-ugl a[aria-current]{color:#F5F5F0;padding-left:22px;outline:none}
.cli-ugl a:hover::before,.cli-ugl a:focus-visible::before,.cli-ugl a[aria-current]::before{transform:scaleY(1)}
.cli-ugl a:focus-visible{background:#22272B}
@media (prefers-reduced-motion:reduce){.cli-ugl,.cli-ugl *,.cli-ugl::before,.cli-ugl::after,.cli-ugl *::before,.cli-ugl *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
/* a11y: contrast and focus */.cli-ugl :focus-visible{outline:2px solid #B9F36B;outline-offset:2px}`,
js:``});

R({c:'hover', n:'Pixelate Reveal Image', d:'An image that starts pixelated and sharpens into focus on hover, using a canvas mosaic.', l:'Advanced', s:'.cli-pix', p:'center', tags:['pixel','canvas','image'],
h:`<figure class="cli-pix"><canvas width="320" height="220" aria-hidden="true"></canvas><img src="{{IMG}}" alt="Mountain landscape at sunset"><figcaption>Hover to focus</figcaption></figure>`,
css:`.cli-pix{position:relative;margin:0;width:min(320px,100%);font:13px Inter,system-ui,sans-serif;color:#92999F;text-align:center}
.cli-pix img,.cli-pix canvas{display:block;width:100%;aspect-ratio:32/22;border-radius:14px;object-fit:cover}
.cli-pix canvas{position:absolute;left:0;top:0;image-rendering:pixelated;transition:opacity .4s}
.cli-pix:hover canvas{opacity:0}
.cli-pix figcaption{margin-top:8px}
@media (prefers-reduced-motion:reduce){.cli-pix,.cli-pix *,.cli-pix::before,.cli-pix::after,.cli-pix *::before,.cli-pix *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var f=document.querySelector('.cli-pix');if(!f)return;var img=f.querySelector('img'),c=f.querySelector('canvas'),x=c.getContext('2d');
  function draw(){try{var s=16;x.imageSmoothingEnabled=false;x.drawImage(img,0,0,c.width/s,c.height/s);x.drawImage(c,0,0,c.width/s,c.height/s,0,0,c.width,c.height);}catch(e){c.style.display='none';}}
  if(img.complete)draw();else img.addEventListener('load',draw);
})();`});

R({c:'hover', n:'Stacked Photos Spread', d:'A stack of three photos that fan out into a spread when hovered or focused.', l:'Easy', s:'.cli-spread', p:'center', tags:['photos','stack','fan'],
h:`<a href="#" class="cli-spread" aria-label="Open the Summer 2026 album"><img src="{{IMG}}" alt=""><img src="{{IMG}}" alt=""><img src="{{IMG}}" alt=""><span>Summer 2026</span></a>`,
css:`.cli-spread{position:relative;display:block;width:220px;height:240px;margin:30px 80px;text-decoration:none}
.cli-spread img{position:absolute;inset:0;width:100%;height:200px;object-fit:cover;border-radius:12px;border:5px solid #F5F5F0;box-shadow:0 14px 30px rgba(0,0,0,.4);transition:transform .45s cubic-bezier(.3,1.4,.5,1)}
.cli-spread img:nth-child(1){transform:rotate(-4deg)}.cli-spread img:nth-child(2){transform:rotate(3deg);filter:hue-rotate(60deg)}.cli-spread img:nth-child(3){filter:hue-rotate(200deg)}
.cli-spread:hover img:nth-child(1),.cli-spread:focus-visible img:nth-child(1){transform:translateX(-80px) rotate(-14deg)}
.cli-spread:hover img:nth-child(2),.cli-spread:focus-visible img:nth-child(2){transform:translateX(80px) rotate(14deg)}
.cli-spread:hover img:nth-child(3),.cli-spread:focus-visible img:nth-child(3){transform:translateY(-10px)}
.cli-spread span{position:absolute;left:0;right:0;bottom:0;text-align:center;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.cli-spread:focus-visible{outline:2px solid #B9F36B;outline-offset:8px;border-radius:12px}
@media (prefers-reduced-motion:reduce){.cli-spread img{transition:none}}`,
js:``});

/* ---------- LOADING ---------- */
R({c:'loading', n:'DNA Helix Loader', d:'Two rows of dots that orbit each other like a DNA helix.', l:'Medium', s:'.cli-dna', p:'center', tags:['dots','helix','spinner'],
h:`<div class="cli-dna" role="status" aria-label="Loading"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>`,
css:`.cli-dna{display:flex;gap:9px;height:60px;align-items:center}
.cli-dna i{position:relative;width:10px;height:60px}
.cli-dna i::before,.cli-dna i::after{content:"";position:absolute;left:0;width:10px;height:10px;border-radius:50%;animation:cli-dna 1.6s ease-in-out infinite}
.cli-dna i::before{background:#B9F36B;top:0}.cli-dna i::after{background:#A78BFA;bottom:0;animation-name:cli-dnb}
.cli-dna i:nth-child(2)::before,.cli-dna i:nth-child(2)::after{animation-delay:-.2s}.cli-dna i:nth-child(3)::before,.cli-dna i:nth-child(3)::after{animation-delay:-.4s}.cli-dna i:nth-child(4)::before,.cli-dna i:nth-child(4)::after{animation-delay:-.6s}.cli-dna i:nth-child(5)::before,.cli-dna i:nth-child(5)::after{animation-delay:-.8s}.cli-dna i:nth-child(6)::before,.cli-dna i:nth-child(6)::after{animation-delay:-1s}.cli-dna i:nth-child(7)::before,.cli-dna i:nth-child(7)::after{animation-delay:-1.2s}.cli-dna i:nth-child(8)::before,.cli-dna i:nth-child(8)::after{animation-delay:-1.4s}
@keyframes cli-dna{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(50px) scale(.6)}}
@keyframes cli-dnb{0%,100%{transform:translateY(0) scale(.6)}50%{transform:translateY(-50px) scale(1)}}
@media (prefers-reduced-motion:reduce){.cli-dna i::before,.cli-dna i::after{animation-duration:6s}}`,
js:``});

R({c:'loading', n:'Typing Dots Text Loader', d:'A "Generating" label with a gradient sheen and three bouncing dots — ideal for AI responses.', l:'Easy', s:'.cli-gen', p:'center', tags:['ai','dots','text'],
h:`<div class="cli-gen" role="status"><span class="t">Generating</span><span class="d" aria-hidden="true"><i></i><i></i><i></i></span></div>`,
css:`.cli-gen{display:inline-flex;align-items:center;gap:8px;padding:12px 18px;border-radius:999px;background:#22272B;border:1px solid #343A3F;font:600 15px Inter,system-ui,sans-serif}
.cli-gen .t{background:linear-gradient(90deg,#92999F 0%,#F5F5F0 40%,#B9F36B 50%,#92999F 70%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:cli-gs 2s linear infinite}
.cli-gen .d{display:flex;gap:4px}.cli-gen .d i{width:6px;height:6px;border-radius:50%;background:#B9F36B;animation:cli-gb 1s ease-in-out infinite}
.cli-gen .d i:nth-child(2){animation-delay:.15s}.cli-gen .d i:nth-child(3){animation-delay:.3s}
@keyframes cli-gs{from{background-position:100% 0}to{background-position:-150% 0}}
@keyframes cli-gb{0%,100%{transform:translateY(0);opacity:.4}50%{transform:translateY(-5px);opacity:1}}
@media (prefers-reduced-motion:reduce){.cli-gen .t,.cli-gen .d i{animation:none}.cli-gen .t{color:#F5F5F0}}`,
js:``});

R({c:'loading', n:'Square Grid Pulse Loader', d:'A 3×3 grid of squares that pulse in a diagonal wave.', l:'Easy', s:'.cli-sq', p:'center', tags:['grid','pulse','spinner'],
h:`<div class="cli-sq" role="status" aria-label="Loading"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>`,
css:`.cli-sq{display:grid;grid-template-columns:repeat(3,16px);gap:5px}
.cli-sq i{width:16px;height:16px;border-radius:4px;background:#B9F36B;animation:cli-sq 1.3s ease-in-out infinite}
.cli-sq i:nth-child(2),.cli-sq i:nth-child(4){animation-delay:.1s}.cli-sq i:nth-child(3),.cli-sq i:nth-child(5),.cli-sq i:nth-child(7){animation-delay:.2s}.cli-sq i:nth-child(6),.cli-sq i:nth-child(8){animation-delay:.3s}.cli-sq i:nth-child(9){animation-delay:.4s}
.cli-sq i:nth-child(even){background:#A78BFA}
@keyframes cli-sq{0%,70%,100%{transform:scale(1)}35%{transform:scale(0)}}
@media (prefers-reduced-motion:reduce){.cli-sq i{animation-duration:4s}}`,
js:``});

R({c:'loading', n:'Upload Cloud Loader', d:'A cloud icon with an arrow that loops upward and a progress line underneath — for upload states.', l:'Easy', s:'.cli-cloud', p:'center', tags:['upload','cloud','icon'],
h:`<div class="cli-cloud" role="status"><svg viewBox="0 0 64 48" aria-hidden="true"><path class="c" d="M18 40h30a10 10 0 0 0 1-20 14 14 0 0 0-27-3A11 11 0 0 0 18 40z"/><g class="a"><path d="M32 36V20M25 27l7-7 7 7"/></g></svg><span class="line" aria-hidden="true"></span><span>Uploading…</span></div>`,
css:`.cli-cloud{display:grid;justify-items:center;gap:10px;color:#92999F;font:14px Inter,system-ui,sans-serif}
.cli-cloud svg{width:84px;height:63px;fill:none;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.cli-cloud .c{stroke:#F5F5F0}.cli-cloud .a{stroke:#B9F36B;animation:cli-up 1.4s ease-in-out infinite}
.cli-cloud .line{width:120px;height:4px;border-radius:4px;background:#343A3F;overflow:hidden;position:relative}
.cli-cloud .line::after{content:"";position:absolute;inset:0;width:40%;background:#B9F36B;border-radius:4px;animation:cli-ln 1.4s ease-in-out infinite}
@keyframes cli-up{0%{transform:translateY(6px);opacity:0}40%{opacity:1}100%{transform:translateY(-6px);opacity:0}}
@keyframes cli-ln{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
@media (prefers-reduced-motion:reduce){.cli-cloud .a,.cli-cloud .line::after{animation:none}}`,
js:``});

R({c:'loading', n:'Progress Steps Loader', d:'A multi-step status loader that ticks off steps one by one ("Analyzing", "Generating", "Polishing").', l:'Medium', s:'.cli-psteps', p:'center', tags:['steps','status','ai'],
h:`<ol class="cli-psteps" aria-live="polite">
  <li>Analyzing your brand</li><li>Generating layouts</li><li>Writing copy</li><li>Polishing details</li>
</ol>`,
css:`.cli-psteps{list-style:none;margin:0;padding:22px;width:min(320px,100%);box-sizing:border-box;display:grid;gap:14px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font:15px Inter,system-ui,sans-serif;color:#92999F}
.cli-psteps li{display:flex;align-items:center;gap:12px;transition:color .3s}
.cli-psteps li::before{content:"";flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #343A3F;box-sizing:border-box}
.cli-psteps li.run{color:#F5F5F0}.cli-psteps li.run::before{border-color:#B9F36B;border-right-color:transparent;animation:cli-spin .8s linear infinite}
.cli-psteps li.ok{color:#F5F5F0}.cli-psteps li.ok::before{content:"✓";display:grid;place-items:center;border:0;background:#B9F36B;color:#151719;font:900 11px Inter,sans-serif}
@keyframes cli-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cli-psteps li.run::before{animation:none}}`,
js:`(function(){
  var ol=document.querySelector('.cli-psteps');if(!ol)return;var li=ol.querySelectorAll('li'),i=0;
  function step(){li.forEach(function(l,k){l.className=k<i?'ok':k===i?'run':'';});i++;if(i<=li.length)setTimeout(step,1100);else setTimeout(function(){i=0;step();},2200);}
  step();
})();`});

/* ---------- BACKGROUNDS ---------- */
R({c:'backgrounds', n:'Animated Topography Lines', d:'A section background of slowly drifting contour lines drawn with layered radial gradients.', l:'Easy', s:'.cli-topo', p:'full', tags:['contour','lines','map'],
h:`<section class="cli-topo"><h2>Map your next move</h2></section>`,
css:`.cli-topo{position:relative;overflow:hidden;display:grid;place-items:center;min-height:360px;background:#151719;color:#F5F5F0;font:700 clamp(28px,5vw,48px) "Space Grotesk",Inter,sans-serif}
.cli-topo::before{content:"";position:absolute;inset:-50%;background:repeating-radial-gradient(circle at 30% 40%,transparent 0 22px,rgba(185,243,107,.14) 22px 23px),repeating-radial-gradient(circle at 75% 70%,transparent 0 30px,rgba(167,139,250,.12) 30px 31px);animation:cli-topo 30s linear infinite}
.cli-topo h2{position:relative;margin:0;font:inherit}
@keyframes cli-topo{to{transform:translate(8%,6%) rotate(8deg)}}
@media (prefers-reduced-motion:reduce){.cli-topo::before{animation:none}}`,
js:``});

R({c:'backgrounds', n:'Interactive Dot Grid', d:'A canvas grid of dots that swell and light up near the cursor — a subtle, techy backdrop.', l:'Advanced', s:'.cli-dgrid', p:'full', tags:['canvas','interactive','dots'],
h:`<section class="cli-dgrid"><canvas aria-hidden="true"></canvas><h2>Move your cursor</h2></section>`,
css:`.cli-dgrid{position:relative;display:grid;place-items:center;min-height:380px;background:#151719;overflow:hidden}
.cli-dgrid canvas{position:absolute;inset:0;width:100%;height:100%}
.cli-dgrid h2{position:relative;margin:0;color:#F5F5F0;font:700 clamp(26px,5vw,44px) "Space Grotesk",Inter,sans-serif;pointer-events:none}
@media (prefers-reduced-motion:reduce){.cli-dgrid,.cli-dgrid *,.cli-dgrid::before,.cli-dgrid::after,.cli-dgrid *::before,.cli-dgrid *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.cli-dgrid');if(!s)return;var c=s.querySelector('canvas'),x=c.getContext('2d'),mx=-999,my=-999,dpr=Math.min(2,window.devicePixelRatio||1),W,H;
  var still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size(){W=s.clientWidth;H=s.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);}
  function draw(){x.clearRect(0,0,W,H);for(var gx=12;gx<W;gx+=24)for(var gy=12;gy<H;gy+=24){var d=Math.hypot(gx-mx,gy-my),k=Math.max(0,1-d/140);x.beginPath();x.arc(gx,gy,1.2+k*3.2,0,6.283);x.fillStyle=k>0?'rgba(185,243,107,'+(.2+k*.8)+')':'rgba(146,153,159,.25)';x.fill();}
    if(!still)requestAnimationFrame(draw);}
  s.addEventListener('pointermove',function(e){var r=s.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;if(still)draw();});
  s.addEventListener('pointerleave',function(){mx=my=-999;if(still)draw();});
  addEventListener('resize',function(){size();if(still)draw();});size();draw();
})();`});

R({c:'backgrounds', n:'Gradient Beams Background', d:'Vertical light beams that fall down a dark section like a sci-fi data stream.', l:'Easy', s:'.cli-beams', p:'full', tags:['beams','lines','tech'],
h:`<section class="cli-beams"><i></i><i></i><i></i><i></i><i></i><i></i><h2>Data in motion</h2></section>`,
css:`.cli-beams{position:relative;overflow:hidden;display:grid;place-items:center;min-height:360px;background:#151719;background-image:linear-gradient(90deg,rgba(52,58,63,.5) 1px,transparent 1px);background-size:calc(100%/6) 100%}
.cli-beams i{position:absolute;top:-40%;width:2px;height:40%;background:linear-gradient(transparent,#B9F36B);border-radius:2px;animation:cli-beam 4s linear infinite;opacity:.8}
.cli-beams i:nth-child(1){left:16.66%;animation-delay:0s}.cli-beams i:nth-child(2){left:33.33%;animation-delay:1.3s;background:linear-gradient(transparent,#A78BFA)}.cli-beams i:nth-child(3){left:50%;animation-delay:2.6s}.cli-beams i:nth-child(4){left:66.66%;animation-delay:.7s;background:linear-gradient(transparent,#A78BFA)}.cli-beams i:nth-child(5){left:83.33%;animation-delay:2s}.cli-beams i:nth-child(6){left:0;animation-delay:3.2s}
.cli-beams h2{position:relative;margin:0;color:#F5F5F0;font:700 clamp(28px,5vw,48px) "Space Grotesk",Inter,sans-serif}
@keyframes cli-beam{to{top:110%}}
@media (prefers-reduced-motion:reduce){.cli-beams i{animation:none;top:30%}}`,
js:``});

R({c:'backgrounds', n:'Conic Spotlight Sweep', d:'A slowly rotating conic-gradient spotlight behind a centred headline.', l:'Easy', s:'.cli-conic', p:'full', tags:['conic','spotlight','rotate'],
h:`<section class="cli-conic"><div class="ray" aria-hidden="true"></div><h2>Center stage</h2></section>`,
css:`.cli-conic{position:relative;overflow:hidden;display:grid;place-items:center;min-height:380px;background:#151719}
.cli-conic .ray{position:absolute;width:160%;aspect-ratio:1;background:conic-gradient(from 0deg,transparent 0 70%,rgba(185,243,107,.35) 80%,rgba(167,139,250,.3) 88%,transparent 95%);animation:cli-cs 10s linear infinite;-webkit-mask:radial-gradient(circle,#000 10%,transparent 60%);mask:radial-gradient(circle,#000 10%,transparent 60%)}
.cli-conic h2{position:relative;margin:0;color:#F5F5F0;font:800 clamp(30px,6vw,60px) "Space Grotesk",Inter,sans-serif}
@keyframes cli-cs{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cli-conic .ray{animation:none}}`,
js:``});

R({c:'backgrounds', n:'Floating Bubbles Background', d:'Translucent bubbles rising gently through a section — playful and lightweight (pure CSS).', l:'Easy', s:'.cli-bub', p:'full', tags:['bubbles','float','playful'],
h:`<section class="cli-bub"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><h2>Fresh ideas rising</h2></section>`,
css:`.cli-bub{position:relative;overflow:hidden;display:grid;place-items:center;min-height:360px;background:linear-gradient(#151719,#1b1f22)}
.cli-bub i{position:absolute;bottom:-80px;border-radius:50%;border:1px solid rgba(185,243,107,.4);background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.15),rgba(185,243,107,.05));animation:cli-bub 12s linear infinite}
.cli-bub i:nth-child(1){left:8%;width:40px;height:40px}.cli-bub i:nth-child(2){left:22%;width:70px;height:70px;animation-delay:-3s;animation-duration:15s}.cli-bub i:nth-child(3){left:40%;width:28px;height:28px;animation-delay:-6s}.cli-bub i:nth-child(4){left:58%;width:90px;height:90px;animation-delay:-2s;animation-duration:18s;border-color:rgba(167,139,250,.4)}.cli-bub i:nth-child(5){left:72%;width:36px;height:36px;animation-delay:-8s}.cli-bub i:nth-child(6){left:86%;width:60px;height:60px;animation-delay:-5s;border-color:rgba(167,139,250,.4)}.cli-bub i:nth-child(7){left:50%;width:20px;height:20px;animation-delay:-10s}
.cli-bub h2{position:relative;margin:0;color:#F5F5F0;font:700 clamp(26px,5vw,46px) "Space Grotesk",Inter,sans-serif}
@keyframes cli-bub{to{transform:translate(30px,-520px)}}
@media (prefers-reduced-motion:reduce){.cli-bub i{animation:none;bottom:20%}}`,
js:``});

/* ---------- DECOR ---------- */
R({c:'decor', n:'Squiggle Underline Accent', d:'A wavy SVG squiggle placed under a word, drawn in on load.', l:'Easy', s:'.cli-squig', p:'center', tags:['squiggle','svg','accent'],
h:`<h2 class="cli-squig">Make it <span>memorable<svg viewBox="0 0 200 16" preserveAspectRatio="none" aria-hidden="true"><path d="M2 10 Q 14 2 26 10 T 50 10 T 74 10 T 98 10 T 122 10 T 146 10 T 170 10 T 198 10"/></svg></span></h2>`,
css:`.cli-squig{margin:0;font:700 clamp(30px,5vw,56px) "Space Grotesk",Inter,sans-serif;color:#F5F5F0}
.cli-squig span{position:relative;display:inline-block}
.cli-squig svg{position:absolute;left:0;bottom:-.25em;width:100%;height:.3em;fill:none;stroke:#B9F36B;stroke-width:3;stroke-linecap:round;stroke-dasharray:260;stroke-dashoffset:260;animation:cli-sq-d 1s .3s ease forwards}
@keyframes cli-sq-d{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.cli-squig svg{animation:none;stroke-dashoffset:0}}`,
js:``});

R({c:'decor', n:'Sparkle Stars Accent', d:'Little four-point sparkles that twinkle around a headline or badge.', l:'Easy', s:'.cli-sparkle', p:'center', tags:['sparkle','stars','new'],
h:`<div class="cli-sparkle"><svg class="s1" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/></svg><svg class="s2" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/></svg><svg class="s3" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5z"/></svg><h2>Brand new</h2></div>`,
css:`.cli-sparkle{position:relative;display:inline-block;padding:20px 30px}
.cli-sparkle h2{margin:0;font:800 clamp(30px,6vw,60px) "Space Grotesk",Inter,sans-serif;color:#F5F5F0}
.cli-sparkle svg{position:absolute;fill:#B9F36B;animation:cli-tw 1.8s ease-in-out infinite}
.cli-sparkle .s1{width:22px;left:0;top:0}.cli-sparkle .s2{width:14px;right:6px;top:10px;fill:#A78BFA;animation-delay:.6s}.cli-sparkle .s3{width:18px;right:30%;bottom:0;animation-delay:1.2s}
@keyframes cli-tw{0%,100%{transform:scale(.3) rotate(0);opacity:.3}50%{transform:scale(1) rotate(90deg);opacity:1}}
@media (prefers-reduced-motion:reduce){.cli-sparkle svg{animation:none}}`,
js:``});

R({c:'decor', n:'Isometric Cube Stack', d:'A pure-CSS isometric stack of three cubes in brand colours — a nice hero or empty-state illustration.', l:'Medium', s:'.cli-iso', p:'center', tags:['isometric','3d','illustration'],
h:`<div class="cli-iso" aria-hidden="true"><div class="cube c1"><i></i><i></i><i></i></div><div class="cube c2"><i></i><i></i><i></i></div><div class="cube c3"><i></i><i></i><i></i></div></div>`,
css:`.cli-iso{position:relative;width:200px;height:220px}
.cli-iso .cube{position:absolute;width:80px;height:80px;transform-style:preserve-3d;transform:rotateX(-30deg) rotateY(45deg);animation:cli-isob 4s ease-in-out infinite}
.cli-iso i{position:absolute;inset:0}
.cli-iso i:nth-child(1){background:#B9F36B;transform:rotateX(90deg) translateZ(40px)}
.cli-iso i:nth-child(2){background:#8fc24f;transform:translateZ(40px)}
.cli-iso i:nth-child(3){background:#6f9a3b;transform:rotateY(90deg) translateZ(40px)}
.cli-iso .c1{left:60px;top:120px}.cli-iso .c2{left:60px;top:60px;animation-delay:.3s}.cli-iso .c3{left:60px;top:0;animation-delay:.6s}
.cli-iso .c2 i:nth-child(1){background:#A78BFA}.cli-iso .c2 i:nth-child(2){background:#8b6fe0}.cli-iso .c2 i:nth-child(3){background:#6d54b8}
.cli-iso .c3 i:nth-child(1){background:#F5F5F0}.cli-iso .c3 i:nth-child(2){background:#d6d6cf}.cli-iso .c3 i:nth-child(3){background:#b5b5ae}
@keyframes cli-isob{50%{margin-top:-10px}}
@media (prefers-reduced-motion:reduce){.cli-iso .cube{animation:none}}`,
js:``});

R({c:'decor', n:'Rotating Badge Seal', d:'A circular text seal ("Made with Codely • 2026 •") that spins slowly around a centre icon.', l:'Easy', s:'.cli-seal', p:'center', tags:['seal','circle text','badge'],
h:`<div class="cli-seal" role="img" aria-label="Made with Codely, 2026"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="cli-seal-p" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0"/></defs><text><textPath href="#cli-seal-p">MADE WITH CODELY • EST. 2026 • MADE WITH CODELY • </textPath></text></svg><span aria-hidden="true">✦</span></div>`,
css:`.cli-seal{position:relative;display:grid;place-items:center;width:140px;height:140px;border-radius:50%;background:#22272B;border:1px solid #343A3F}
.cli-seal svg{position:absolute;inset:0;width:100%;height:100%;animation:cli-seal 14s linear infinite}
.cli-seal text{font:700 9.6px "JetBrains Mono",monospace;letter-spacing:1.4px;fill:#F5F5F0}
.cli-seal span{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#B9F36B;color:#151719;font-size:22px}
@keyframes cli-seal{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cli-seal svg{animation:none}}`,
js:``});

/* ---------- CURSOR ---------- */
R({c:'cursor', n:'Blend Mode Cursor', d:'A large circular cursor that inverts whatever it passes over using mix-blend-mode: difference.', l:'Medium', s:'.cli-blendc', p:'full', tags:['cursor','blend','invert'],
h:`<section class="cli-blendc"><h2>Hover the words.<br>Watch them flip.</h2><span class="dot" aria-hidden="true"></span></section>`,
css:`.cli-blendc{position:relative;display:grid;place-items:center;min-height:360px;background:#F5F5F0;cursor:none;overflow:hidden}
.cli-blendc h2{margin:0;text-align:center;font:800 clamp(30px,6vw,64px)/1.1 "Space Grotesk",Inter,sans-serif;color:#151719}
.cli-blendc .dot{position:absolute;left:0;top:0;width:90px;height:90px;border-radius:50%;background:#F5F5F0;mix-blend-mode:difference;pointer-events:none;transform:translate(-200px,-200px);transition:width .2s,height .2s}
@media (hover:none){.cli-blendc{cursor:auto}.cli-blendc .dot{display:none}}
@media (prefers-reduced-motion:reduce){.cli-blendc,.cli-blendc *,.cli-blendc::before,.cli-blendc::after,.cli-blendc *::before,.cli-blendc *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.cli-blendc');if(!s)return;var d=s.querySelector('.dot'),x=-200,y=-200,cx=x,cy=y;
  s.addEventListener('pointermove',function(e){var r=s.getBoundingClientRect();x=e.clientX-r.left;y=e.clientY-r.top;});
  s.addEventListener('pointerleave',function(){x=y=-200;});
  (function loop(){if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){cx=x;cy=y}else{cx+=(x-cx)*.2;cy+=(y-cy)*.2}d.style.transform='translate('+(cx-45)+'px,'+(cy-45)+'px)';requestAnimationFrame(loop);})();
})();`});

R({c:'cursor', n:'Crosshair Coordinates Cursor', d:'Full-width crosshair lines that follow the pointer with live X/Y coordinates — a design-tool aesthetic.', l:'Medium', s:'.cli-cross', p:'full', tags:['crosshair','coordinates','tool'],
h:`<section class="cli-cross"><span class="h" aria-hidden="true"></span><span class="v" aria-hidden="true"></span><span class="xy" aria-hidden="true">0, 0</span><h2>Pixel perfect</h2></section>`,
css:`.cli-cross{position:relative;display:grid;place-items:center;min-height:360px;background:#151719;background-image:linear-gradient(#22272B 1px,transparent 1px),linear-gradient(90deg,#22272B 1px,transparent 1px);background-size:40px 40px;overflow:hidden;cursor:crosshair}
.cli-cross h2{margin:0;color:#F5F5F0;font:700 clamp(28px,5vw,48px) "Space Grotesk",Inter,sans-serif;pointer-events:none}
.cli-cross .h,.cli-cross .v{position:absolute;background:rgba(185,243,107,.6);pointer-events:none;opacity:0;transition:opacity .2s}
.cli-cross .h{left:0;right:0;height:1px;top:0}.cli-cross .v{top:0;bottom:0;width:1px;left:0}
.cli-cross .xy{position:absolute;left:0;top:0;padding:3px 7px;border-radius:5px;background:#B9F36B;color:#151719;font:600 11px "JetBrains Mono",monospace;pointer-events:none;opacity:0}
.cli-cross:hover .h,.cli-cross:hover .v,.cli-cross:hover .xy{opacity:1}
@media (prefers-reduced-motion:reduce){.cli-cross,.cli-cross *,.cli-cross::before,.cli-cross::after,.cli-cross *::before,.cli-cross *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.cli-cross');if(!s)return;var h=s.querySelector('.h'),v=s.querySelector('.v'),xy=s.querySelector('.xy');
  s.addEventListener('pointermove',function(e){var r=s.getBoundingClientRect(),x=Math.round(e.clientX-r.left),y=Math.round(e.clientY-r.top);
    h.style.transform='translateY('+y+'px)';v.style.transform='translateX('+x+'px)';xy.style.transform='translate('+(x+10)+'px,'+(y+10)+'px)';xy.textContent=x+', '+y;});
})();`});

/* ---------- ENTRANCE ---------- */
R({c:'entrance', n:'Curtain Reveal Section', d:'Two panels slide apart like stage curtains to reveal the content when it scrolls into view.', l:'Medium', s:'.cli-curtain', p:'full', tags:['curtain','reveal','scroll'],
h:`<section class="cli-curtain"><div class="in"><h2>The big reveal</h2><p>Announce launches with a little theatre.</p></div><span class="l" aria-hidden="true"></span><span class="r" aria-hidden="true"></span></section>`,
css:`.cli-curtain{position:relative;overflow:hidden;display:grid;place-items:center;min-height:340px;margin:40px 0;background:#22272B;color:#F5F5F0;font-family:Inter,system-ui,sans-serif;text-align:center}
.cli-curtain h2{margin:0 0 8px;font:800 clamp(30px,6vw,56px) "Space Grotesk",Inter,sans-serif;color:#B9F36B}.cli-curtain p{margin:0;color:#92999F}
.cli-curtain .l,.cli-curtain .r{position:absolute;top:0;bottom:0;width:50.5%;background:#A78BFA;transition:transform 1.1s cubic-bezier(.7,0,.2,1)}
.cli-curtain .l{left:0;background:repeating-linear-gradient(90deg,#8b6fe0 0 30px,#A78BFA 30px 60px)}.cli-curtain .r{right:0;background:repeating-linear-gradient(90deg,#A78BFA 0 30px,#8b6fe0 30px 60px)}
.cli-curtain.open .l{transform:translateX(-100%)}.cli-curtain.open .r{transform:translateX(100%)}
@media (prefers-reduced-motion:reduce){.cli-curtain .l,.cli-curtain .r{display:none}}`,
js:`(function(){
  var s=document.querySelector('.cli-curtain');if(!s)return;
  if(!('IntersectionObserver' in window)){s.classList.add('open');return;}
  var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){s.classList.add('open');io.disconnect();}},{threshold:.4});io.observe(s);
})();`});

R({c:'entrance', n:'Flip-In Card Row', d:'A row of cards that flip up from a 3D angle one after another as they enter the viewport.', l:'Easy', s:'.cli-flipin', p:'full', tags:['3d','stagger','cards'],
h:`<section class="cli-flipin"><div>Plan</div><div>Design</div><div>Build</div><div>Launch</div></section>`,
css:`.cli-flipin{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:16px;max-width:900px;margin:0 auto;padding:40px 20px;perspective:900px}
.cli-flipin div{display:grid;place-items:center;height:160px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font:700 22px "Space Grotesk",Inter,sans-serif;opacity:0;transform:rotateX(-70deg);transform-origin:top;transition:transform .8s cubic-bezier(.2,.9,.3,1.2),opacity .5s}
.cli-flipin div:nth-child(2){transition-delay:.12s}.cli-flipin div:nth-child(3){transition-delay:.24s}.cli-flipin div:nth-child(4){transition-delay:.36s;background:#B9F36B;color:#151719}
.cli-flipin.in div{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.cli-flipin div{opacity:1;transform:none;transition:none}}`,
js:`(function(){
  var s=document.querySelector('.cli-flipin');if(!s)return;
  if(!('IntersectionObserver' in window)){s.classList.add('in');return;}
  var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){s.classList.add('in');io.disconnect();}},{threshold:.3});io.observe(s);
})();`});

R({c:'entrance', n:'Line-by-Line Text Reveal', d:'Paragraph lines slide up from behind a mask one after another, like film credits.', l:'Medium', s:'.cli-lines', p:'center', tags:['mask','lines','stagger'],
h:`<div class="cli-lines"><span><i>Great products</i></span><span><i>are built in public,</i></span><span><i>one small release</i></span><span><i>at a time.</i></span></div>`,
css:`.cli-lines{font:700 clamp(28px,5vw,52px)/1.15 "Space Grotesk",Inter,sans-serif;color:#F5F5F0}
.cli-lines span{display:block;overflow:hidden}
.cli-lines i{display:block;font-style:normal;transform:translateY(110%);animation:cli-ln-up .8s cubic-bezier(.2,.8,.2,1) forwards}
.cli-lines span:nth-child(2) i{animation-delay:.12s}.cli-lines span:nth-child(3) i{animation-delay:.24s;color:#B9F36B}.cli-lines span:nth-child(4) i{animation-delay:.36s}
@keyframes cli-ln-up{to{transform:none}}
@media (prefers-reduced-motion:reduce){.cli-lines i{animation:none;transform:none}}`,
js:``});

R({c:'entrance', n:'Zoom Blur Entrance', d:'Content zooms up from a soft blur for a cinematic first impression.', l:'Easy', s:'.cli-zblur', p:'center', tags:['zoom','blur','intro'],
h:`<div class="cli-zblur"><p class="eyebrow">Introducing</p><h2>Codely 2.0</h2></div>`,
css:`.cli-zblur{text-align:center;max-width:100%;animation:cli-zb 1.2s cubic-bezier(.2,.8,.2,1) both}
.cli-zblur .eyebrow{margin:0 0 6px;color:#B9F36B;font:600 13px "JetBrains Mono",monospace;letter-spacing:.2em;text-transform:uppercase}
.cli-zblur h2{margin:0;color:#F5F5F0;font:800 clamp(44px,9vw,100px) "Space Grotesk",Inter,sans-serif;letter-spacing:-.03em}
@keyframes cli-zb{from{opacity:0;transform:scale(.85);filter:blur(14px)}}
@media (prefers-reduced-motion:reduce){.cli-zblur{animation:none}}`,
js:``});
