/* Codely — batch 3 (Dec 9 2026), file 3 of 4: Onboarding, Empty states, Error pages, Cookie consent, Print layouts, Blog & articles.
   Conventions: class prefix clg-*, accent #B9F36B, violet #A78BFA, ink #151719, JS in an IIFE, reduced-motion fallbacks. */

/* ================= ONBOARDING ================= */
R({c:'onboarding', n:'Welcome Screen with Name Prompt', d:'A first-run welcome card that asks for a name, then greets the person and reveals a "Let\'s go" button. Remembers the name locally.', l:'Easy', s:'.clg-welcome', p:'center', tags:['welcome','first-run','personalise'],
h:`<section class="clg-welcome" data-welcome>
  <div class="wave" aria-hidden="true">👋</div>
  <h2 class="hi">Welcome to Codely</h2>
  <p class="sub">What should we call you?</p>
  <form><label for="clg-wl-n" class="sr">Your first name</label><input id="clg-wl-n" autocomplete="given-name" placeholder="Your first name" required><button type="submit">Continue</button></form>
  <a href="#" class="go" hidden>Let's go →</a>
</section>`,
css:`.clg-welcome{box-sizing:border-box;width:min(420px,100%);padding:36px 28px;border-radius:24px;background:radial-gradient(circle at 50% 0,rgba(185,243,107,.18),transparent 60%),#22272B;border:1px solid #343A3F;font:15px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-welcome .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clg-welcome .wave{font-size:48px;display:inline-block;transform-origin:70% 70%;animation:clg-wave 2.2s ease-in-out infinite}
.clg-welcome h2{margin:10px 0 4px;font:700 28px "Space Grotesk",sans-serif}.clg-welcome .sub{margin:0 0 18px;color:#92999F}
.clg-welcome form{display:flex;gap:8px}
.clg-welcome input{flex:1;min-width:0;padding:12px;border-radius:12px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clg-welcome button,.clg-welcome .go{padding:12px 18px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer;text-decoration:none}
.clg-welcome .go{display:inline-block;animation:clg-rise .4s ease}
.clg-welcome :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-wave{0%,60%,100%{transform:rotate(0)}10%,30%{transform:rotate(14deg)}20%,40%{transform:rotate(-8deg)}}
@keyframes clg-rise{from{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.clg-welcome .wave,.clg-welcome .go{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-welcome]');if(!w)return;var f=w.querySelector('form'),inp=f.querySelector('input'),KEY='clg-welcome-name';
function greet(n){w.querySelector('.hi').textContent='Nice to meet you, '+n+'!';w.querySelector('.sub').textContent='Your workspace is ready. Let\\'s build something.';f.hidden=true;var g=w.querySelector('.go');g.hidden=false;g.focus();}
try{var saved=localStorage.getItem(KEY);if(saved)greet(saved);}catch(e){}
f.addEventListener('submit',function(e){e.preventDefault();var n=inp.value.trim();if(!n)return;try{localStorage.setItem(KEY,n);}catch(e){}greet(n);});
})();`});

R({c:'onboarding', n:'Feature Tour Spotlight', d:'A guided product tour that dims the page, spotlights one element at a time and shows a tooltip with Back, Next and Skip.', l:'Advanced', s:'.clg-tour', p:'full', tags:['tour','walkthrough','spotlight'],
h:`<section class="clg-tour" data-tour>
  <header><b class="logo">◆ Codely</b><input type="search" placeholder="Search components" aria-label="Search components" data-step="Search every component by name, tag or platform."><button type="button" class="nb" data-step="Create a new page from any template here.">+ New page</button></header>
  <div class="body"><nav data-step="Your projects and saved components live in this sidebar."><a href="#">Dashboard</a><a href="#">Projects</a><a href="#">Saved</a></nav><main><button type="button" class="start">▶ Start tour</button></main></div>
  <div class="spot" hidden></div>
  <div class="tip" role="dialog" aria-live="polite" hidden><p class="txt"></p><div class="ft"><span class="n"></span><button type="button" class="skip">Skip</button><button type="button" class="back">Back</button><button type="button" class="next">Next</button></div></div>
</section>`,
css:`.clg-tour{position:relative;min-height:400px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;background:#151719;overflow:hidden}
.clg-tour header{display:flex;align-items:center;gap:14px;padding:14px 20px;border-bottom:1px solid #343A3F}
.clg-tour .logo{font:700 18px "Space Grotesk",sans-serif;color:#B9F36B}
.clg-tour header input{flex:1;max-width:320px;padding:9px 12px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit}
.clg-tour .nb{margin-left:auto;padding:9px 14px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}
.clg-tour .body{display:grid;grid-template-columns:180px 1fr;min-height:340px}
.clg-tour nav{display:grid;align-content:start;gap:4px;padding:16px;border-right:1px solid #343A3F}.clg-tour nav a{padding:8px 10px;border-radius:8px;color:#92999F;text-decoration:none}
.clg-tour main{display:grid;place-items:center}
.clg-tour .start{padding:12px 20px;border:1px solid #A78BFA;border-radius:12px;background:none;color:#A78BFA;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-tour .spot{position:absolute;z-index:5;border-radius:12px;box-shadow:0 0 0 9999px rgba(10,12,14,.75),0 0 0 3px #B9F36B;pointer-events:none;transition:all .35s cubic-bezier(.2,.7,.2,1)}
.clg-tour .tip{position:absolute;z-index:6;width:260px;padding:14px;border-radius:14px;background:#F5F5F0;color:#151719;box-shadow:0 20px 40px rgba(0,0,0,.4);transition:top .35s,left .35s}
.clg-tour .txt{margin:0 0 12px;font-weight:500;line-height:1.45}
.clg-tour .ft{display:flex;align-items:center;gap:6px}.clg-tour .n{flex:1;color:#6b7177;font-size:12px;font-weight:700}
.clg-tour .ft button{padding:6px 10px;border:0;border-radius:8px;background:#E4E6E2;color:#151719;font:700 12px Inter,sans-serif;cursor:pointer}.clg-tour .ft .next{background:#151719;color:#B9F36B}.clg-tour .ft .skip{background:none;color:#6b7177}
.clg-tour button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:640px){.clg-tour .body{grid-template-columns:1fr}.clg-tour nav{display:flex;border-right:0;border-bottom:1px solid #343A3F}}
@media (prefers-reduced-motion:reduce){.clg-tour .spot,.clg-tour .tip{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-tour]');if(!w)return;var steps=w.querySelectorAll('[data-step]'),spot=w.querySelector('.spot'),tip=w.querySelector('.tip'),i=0,opener=null;
function place(){var el=steps[i],r=el.getBoundingClientRect(),b=w.getBoundingClientRect(),pad=6;
spot.style.left=(r.left-b.left-pad)+'px';spot.style.top=(r.top-b.top-pad)+'px';spot.style.width=(r.width+pad*2)+'px';spot.style.height=(r.height+pad*2)+'px';
var top=r.bottom-b.top+14,left=Math.min(Math.max(8,r.left-b.left),b.width-268);if(top+150>b.height)top=r.top-b.top-150;tip.style.top=top+'px';tip.style.left=left+'px';
tip.querySelector('.txt').textContent=el.dataset.step;tip.querySelector('.n').textContent=(i+1)+' of '+steps.length;tip.querySelector('.back').hidden=i===0;tip.querySelector('.next').textContent=i===steps.length-1?'Done':'Next';tip.querySelector('.next').focus();}
function open(){opener=document.activeElement;i=0;spot.hidden=tip.hidden=false;place();}
function close(){spot.hidden=tip.hidden=true;if(opener)opener.focus();}
w.querySelector('.start').addEventListener('click',open);
tip.querySelector('.next').addEventListener('click',function(){if(i<steps.length-1){i++;place();}else close();});
tip.querySelector('.back').addEventListener('click',function(){i--;place();});tip.querySelector('.skip').addEventListener('click',close);
w.addEventListener('keydown',function(e){if(e.key==='Escape'&&!tip.hidden)close();});window.addEventListener('resize',function(){if(!tip.hidden)place();});
})();`});

R({c:'onboarding', n:'Onboarding Checklist Widget', d:'A collapsible "Get started" checklist with a progress ring, step descriptions, action links and a celebration when everything is done.', l:'Medium', s:'.clg-check', p:'center', tags:['checklist','progress','setup'],
h:`<section class="clg-check" data-check>
  <button type="button" class="hd" aria-expanded="true" aria-controls="clg-ck-b">
    <svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle class="v" cx="18" cy="18" r="15" pathLength="100"/></svg>
    <span><b>Get started</b><small class="ct">1 of 4 done</small></span><i aria-hidden="true">▾</i></button>
  <ol id="clg-ck-b">
    <li class="done"><label><input type="checkbox" checked><span><b>Create your account</b></span></label></li>
    <li><label><input type="checkbox"><span><b>Pick a template</b><small>Start from one of 40+ layouts.</small></span></label><a href="#">Browse</a></li>
    <li><label><input type="checkbox"><span><b>Add your brand colours</b><small>Every component updates automatically.</small></span></label><a href="#">Open Brand Kit</a></li>
    <li><label><input type="checkbox"><span><b>Publish your first page</b><small>Copy the code into your builder.</small></span></label><a href="#">How to</a></li>
  </ol>
  <p class="yay" role="status"></p>
</section>`,
css:`.clg-check{box-sizing:border-box;width:min(380px,100%);border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;overflow:hidden}
.clg-check .hd{display:flex;align-items:center;gap:12px;width:100%;padding:14px 16px;border:0;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.clg-check svg{width:40px;height:40px;transform:rotate(-90deg)}.clg-check circle{fill:none;stroke:#343A3F;stroke-width:4}
.clg-check circle.v{stroke:#B9F36B;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:var(--o,75);transition:stroke-dashoffset .4s}
.clg-check .hd span{flex:1;display:grid}.clg-check small{color:#92999F;font-size:12px;font-weight:400}
.clg-check .hd i{font-style:normal;transition:transform .2s}.clg-check .hd[aria-expanded=false] i{transform:rotate(-90deg)}
.clg-check ol{list-style:none;margin:0;padding:0 8px 8px}
.clg-check li{display:flex;align-items:center;gap:8px;padding:10px 8px;border-radius:12px}.clg-check li:hover{background:#2B3136}
.clg-check label{flex:1;display:flex;gap:10px;cursor:pointer}
.clg-check input{flex:none;width:20px;height:20px;margin:0;accent-color:#B9F36B}
.clg-check label span{display:grid}.clg-check .done b{color:#92999F;text-decoration:line-through}.clg-check .done small{display:none}
.clg-check li a{color:#B9F36B;font-size:12px;font-weight:700;white-space:nowrap}.clg-check .done a{display:none}
.clg-check .yay{margin:0;padding:0 16px;color:#B9F36B;font-weight:700}.clg-check .yay:not(:empty){padding:0 16px 14px}
.clg-check :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clg-check,.clg-check *,.clg-check::before,.clg-check::after,.clg-check *::before,.clg-check *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-check]');if(!w)return;var hd=w.querySelector('.hd'),ol=w.querySelector('ol');
function upd(){var all=w.querySelectorAll('li input'),d=0;all.forEach(function(c){c.closest('li').classList.toggle('done',c.checked);if(c.checked)d++;});
w.querySelector('.ct').textContent=d+' of '+all.length+' done';w.querySelector('circle.v').style.setProperty('--o',100-d/all.length*100);w.querySelector('.yay').textContent=d===all.length?'🎉 All set! You are ready to build.':'';}
ol.addEventListener('change',upd);hd.addEventListener('click',function(){var o=hd.getAttribute('aria-expanded')==='true';hd.setAttribute('aria-expanded',!o);ol.hidden=o;});upd();
})();`});

R({c:'onboarding', n:'Role Selection Cards', d:'"What best describes you?" with large icon cards (single select). Continue unlocks once a role is picked.', l:'Easy', s:'.clg-role', p:'center', tags:['survey','personalise','radio-cards'],
h:`<form class="clg-role" data-role>
  <h2>What best describes you?</h2><p>We'll tailor your templates and tips.</p>
  <fieldset><legend class="sr">Your role</legend>
    <label><input type="radio" name="clg-role" value="designer"><span><i aria-hidden="true">🎨</i><b>Designer</b><small>I make things look great</small></span></label>
    <label><input type="radio" name="clg-role" value="dev"><span><i aria-hidden="true">💻</i><b>Developer</b><small>I ship the code</small></span></label>
    <label><input type="radio" name="clg-role" value="marketer"><span><i aria-hidden="true">📈</i><b>Marketer</b><small>I build funnels that convert</small></span></label>
    <label><input type="radio" name="clg-role" value="freelancer"><span><i aria-hidden="true">🚀</i><b>Freelancer</b><small>I do a bit of everything</small></span></label>
  </fieldset>
  <button type="submit" disabled>Continue</button>
</form>`,
css:`.clg-role{box-sizing:border-box;width:min(520px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-role .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clg-role h2{margin:0;font:700 26px "Space Grotesk",sans-serif}.clg-role>p{margin:6px 0 20px;color:#92999F}
.clg-role fieldset{border:0;padding:0;margin:0 0 18px;display:grid;grid-template-columns:1fr 1fr;gap:12px}
.clg-role label{position:relative}.clg-role input{position:absolute;opacity:0}
.clg-role label span{display:grid;justify-items:center;gap:4px;padding:20px 12px;border-radius:16px;border:1.5px solid #343A3F;background:#22272B;cursor:pointer;transition:border-color .2s,transform .2s}
.clg-role label span:hover{transform:translateY(-2px)}
.clg-role i{font-style:normal;font-size:30px}.clg-role small{color:#92999F}
.clg-role input:checked+span{border-color:#B9F36B;background:rgba(185,243,107,.07)}
.clg-role input:focus-visible+span{outline:2px solid #A78BFA;outline-offset:2px}
.clg-role button{width:100%;padding:13px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}
.clg-role button:disabled{opacity:.35;cursor:not-allowed}
@media (prefers-reduced-motion:reduce){.clg-role label span{transition:none}}`,
js:`(function(){
var f=document.querySelector('[data-role]');if(!f)return;var b=f.querySelector('button');
f.addEventListener('change',function(){b.disabled=false;});f.addEventListener('submit',function(e){e.preventDefault();b.textContent='✓ Saved';});
})();`});

R({c:'onboarding', n:'Interest Picker Chips', d:'Pick at least three topics from toggle chips; a counter shows progress and Continue enables at three.', l:'Easy', s:'.clg-int', p:'center', tags:['interests','chips','personalise'],
h:`<div class="clg-int" data-int>
  <h2>Pick 3 or more topics</h2>
  <p role="status" class="ct">0 selected</p>
  <div class="chips">
    <button type="button" aria-pressed="false">🎨 UI design</button><button type="button" aria-pressed="false">⚡ Animation</button><button type="button" aria-pressed="false">🛒 E-commerce</button><button type="button" aria-pressed="false">📧 Email</button><button type="button" aria-pressed="false">📱 Mobile</button><button type="button" aria-pressed="false">♿ Accessibility</button><button type="button" aria-pressed="false">📊 Dashboards</button><button type="button" aria-pressed="false">✍️ Copywriting</button><button type="button" aria-pressed="false">🔍 SEO</button><button type="button" aria-pressed="false">🤖 AI tools</button>
  </div>
  <button type="button" class="go" disabled>Continue</button>
</div>`,
css:`.clg-int{box-sizing:border-box;width:min(480px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-int h2{margin:0;font:700 24px "Space Grotesk",sans-serif}.clg-int .ct{margin:6px 0 18px;color:#92999F}
.clg-int .chips{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-bottom:20px}
.clg-int .chips button{padding:9px 14px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer;transition:transform .15s,background .15s}
.clg-int .chips button:hover{transform:translateY(-1px)}
.clg-int .chips [aria-pressed=true]{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clg-int .go{width:100%;padding:13px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}.clg-int .go:disabled{opacity:.35;cursor:not-allowed}
.clg-int button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clg-int,.clg-int *,.clg-int::before,.clg-int::after,.clg-int *::before,.clg-int *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-int]');if(!w)return;var go=w.querySelector('.go'),ct=w.querySelector('.ct');
w.querySelectorAll('.chips button').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');var n=w.querySelectorAll('.chips [aria-pressed=true]').length;ct.textContent=n+' selected'+(n<3?' · pick '+(3-n)+' more':' · nice!');go.disabled=n<3;});});
})();`});

R({c:'onboarding', n:'Swipe Intro Carousel', d:'Mobile-style intro slides with illustrations, swipe/scroll-snap, dot indicators and a Next button that becomes "Get started".', l:'Medium', s:'.clg-intro', p:'center', tags:['intro','slides','mobile'],
h:`<section class="clg-intro" data-intro aria-roledescription="carousel" aria-label="Welcome tour">
  <div class="track">
    <article aria-label="1 of 3"><div class="art" style="--g:linear-gradient(135deg,#B9F36B,#5EE7F5)">🧩</div><h3>Copy. Paste. Done.</h3><p>150+ components that work in any page builder.</p></article>
    <article aria-label="2 of 3"><div class="art" style="--g:linear-gradient(135deg,#A78BFA,#FF9FD2)">🎨</div><h3>Make it yours</h3><p>Set your brand colours once and every block updates.</p></article>
    <article aria-label="3 of 3"><div class="art" style="--g:linear-gradient(135deg,#F5C76B,#FF7777)">✦</div><h3>Ask Codely AI</h3><p>Describe what you need and get working code in seconds.</p></article>
  </div>
  <div class="ft"><div class="dots" role="tablist" aria-label="Slides"></div><button type="button" class="nx">Next</button></div>
</section>`,
css:`.clg-intro{box-sizing:border-box;width:min(340px,100%);padding:18px;border-radius:28px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-intro .track{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;scroll-behavior:smooth}
.clg-intro .track::-webkit-scrollbar{display:none}
.clg-intro article{flex:0 0 100%;scroll-snap-align:center;padding:4px}
.clg-intro .art{display:grid;place-items:center;aspect-ratio:1;border-radius:22px;background:var(--g);font-size:72px;margin-bottom:16px}
.clg-intro h3{margin:0 0 6px;font:700 22px "Space Grotesk",sans-serif}.clg-intro p{margin:0;color:#92999F;line-height:1.5;min-height:3em}
.clg-intro .ft{display:flex;justify-content:space-between;align-items:center;margin-top:18px}
.clg-intro .dots{display:flex;gap:6px}
.clg-intro .dots button{width:8px;height:8px;padding:0;border:0;border-radius:999px;background:#4A5257;cursor:pointer;transition:width .25s,background .25s}
.clg-intro .dots [aria-selected=true]{width:24px;background:#B9F36B}
.clg-intro .nx{padding:11px 20px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-intro button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clg-intro .track{scroll-behavior:auto}}`,
js:`(function(){
var w=document.querySelector('[data-intro]');if(!w)return;var tr=w.querySelector('.track'),sl=tr.children,dots=w.querySelector('.dots'),nx=w.querySelector('.nx'),i=0;
for(var k=0;k<sl.length;k++){(function(k){var d=document.createElement('button');d.type='button';d.setAttribute('role','tab');d.setAttribute('aria-label','Slide '+(k+1));d.addEventListener('click',function(){go(k)});dots.appendChild(d);})(k);}
function mark(){dots.querySelectorAll('button').forEach(function(d,k){d.setAttribute('aria-selected',k===i)});nx.textContent=i===sl.length-1?'Get started':'Next';}
function go(k){i=k;tr.scrollLeft=tr.clientWidth*k;mark();}
tr.addEventListener('scroll',function(){var k=Math.round(tr.scrollLeft/tr.clientWidth);if(k!==i){i=k;mark();}});
nx.addEventListener('click',function(){if(i<sl.length-1)go(i+1);else nx.textContent='✓ Welcome!';});mark();
})();`});

R({c:'onboarding', n:'Workspace Setup Wizard', d:'Name your workspace and pick an accent colour and icon; a live sidebar preview updates as you type.', l:'Medium', s:'.clg-ws', p:'full', tags:['setup','wizard','preview'],
h:`<section class="clg-ws" data-ws>
  <form>
    <span class="step">Step 2 of 3</span><h2>Set up your workspace</h2>
    <label>Workspace name<input name="n" value="Studio Co" maxlength="24"></label>
    <fieldset><legend>Accent colour</legend><div class="cols">
      <label><input type="radio" name="clg-ws-c" value="#B9F36B" checked><span style="--c:#B9F36B"></span><b class="sr">Lime</b></label>
      <label><input type="radio" name="clg-ws-c" value="#A78BFA"><span style="--c:#A78BFA"></span><b class="sr">Violet</b></label>
      <label><input type="radio" name="clg-ws-c" value="#5EE7F5"><span style="--c:#5EE7F5"></span><b class="sr">Sky</b></label>
      <label><input type="radio" name="clg-ws-c" value="#F5C76B"><span style="--c:#F5C76B"></span><b class="sr">Amber</b></label>
      <label><input type="radio" name="clg-ws-c" value="#FF9FD2"><span style="--c:#FF9FD2"></span><b class="sr">Pink</b></label></div></fieldset>
    <label>Icon<select name="i"><option>◆</option><option>★</option><option>●</option><option>▲</option><option>✦</option></select></label>
    <button type="submit">Continue</button>
  </form>
  <div class="pv" aria-label="Preview" role="img">
    <div class="sb"><div class="ws"><span class="ic">◆</span><b class="nm">Studio Co</b></div><i class="on"></i><i></i><i></i><i></i></div>
    <div class="mn"><i class="h"></i><i></i><i></i><i class="btn"></i></div>
  </div>
</section>`,
css:`.clg-ws{--a:#B9F36B;display:grid;grid-template-columns:1fr 1fr;gap:28px;align-items:center;max-width:900px;margin:0 auto;padding:36px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-ws .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clg-ws form{display:grid;gap:14px}.clg-ws .step{color:#92999F;font-size:12px;font-weight:700}.clg-ws h2{margin:0;font:700 26px "Space Grotesk",sans-serif}
.clg-ws form>label{display:grid;gap:6px;font-weight:600}
.clg-ws input[name=n],.clg-ws select{padding:11px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit}
.clg-ws fieldset{border:0;padding:0;margin:0}.clg-ws legend{font-weight:600;margin-bottom:8px}
.clg-ws .cols{display:flex;gap:10px}.clg-ws .cols label{position:relative}.clg-ws .cols input{position:absolute;opacity:0}
.clg-ws .cols span{display:block;width:30px;height:30px;border-radius:50%;background:var(--c);cursor:pointer;box-shadow:0 0 0 2px #151719,0 0 0 3px #343A3F}
.clg-ws .cols input:checked+span{box-shadow:0 0 0 3px #151719,0 0 0 5px var(--c)}.clg-ws .cols input:focus-visible+span{outline:2px solid #F5F5F0;outline-offset:6px}
.clg-ws button{padding:12px;border:0;border-radius:10px;background:var(--a);color:#151719;font:700 14px Inter,sans-serif;cursor:pointer;transition:background .2s}
.clg-ws .pv{display:grid;grid-template-columns:130px 1fr;height:300px;border-radius:18px;overflow:hidden;border:1px solid #343A3F;background:#1B1E21}
.clg-ws .sb{display:grid;align-content:start;gap:8px;padding:14px 10px;background:#22272B}
.clg-ws .ws{display:flex;align-items:center;gap:8px;margin-bottom:8px;min-width:0}.clg-ws .ic{display:grid;place-items:center;flex:none;width:26px;height:26px;border-radius:8px;background:var(--a);color:#151719;font-weight:800;transition:background .2s}
.clg-ws .nm{font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.clg-ws .sb i{height:10px;border-radius:5px;background:#343A3F}.clg-ws .sb i.on{background:var(--a);opacity:.7}
.clg-ws .mn{display:grid;align-content:start;gap:10px;padding:18px}.clg-ws .mn i{height:12px;border-radius:6px;background:#2B3136}.clg-ws .mn .h{height:22px;width:60%;background:#343A3F}.clg-ws .mn .btn{width:90px;height:28px;border-radius:8px;background:var(--a)}
.clg-ws :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:720px){.clg-ws{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clg-ws,.clg-ws *,.clg-ws::before,.clg-ws::after,.clg-ws *::before,.clg-ws *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-ws]');if(!w)return;var f=w.querySelector('form');
function upd(){w.style.setProperty('--a',f.querySelector('input[type=radio]:checked').value);w.querySelector('.nm').textContent=f.n.value||'Workspace';w.querySelector('.ic').textContent=f.i.value;}
f.addEventListener('input',upd);f.addEventListener('change',upd);f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('button').textContent='✓ Saved';});upd();
})();`});

R({c:'onboarding', n:'Product Hotspots', d:'Pulsing numbered dots on a product mock-up; click or focus a dot to open a popover explaining that feature.', l:'Medium', s:'.clg-hot', p:'center', tags:['hotspots','popover','product'],
h:`<div class="clg-hot" data-hot>
  <div class="mock" aria-hidden="true"><i class="bar"></i><i class="side"></i><i class="card a"></i><i class="card b"></i><i class="card c"></i></div>
  <button type="button" class="dot" style="left:12%;top:9%" aria-expanded="false" data-t="Global search: find any component in under a second.">1</button>
  <button type="button" class="dot" style="left:8%;top:52%" aria-expanded="false" data-t="Sidebar: your projects, favourites and brand kits.">2</button>
  <button type="button" class="dot" style="left:62%;top:40%" aria-expanded="false" data-t="Live preview: switch desktop, tablet and phone views.">3</button>
  <div class="pop" role="tooltip" hidden></div>
</div>`,
css:`.clg-hot{position:relative;width:min(520px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-hot .mock{position:relative;aspect-ratio:16/10;border-radius:18px;background:#1B1E21;border:1px solid #343A3F;overflow:hidden}
.clg-hot .mock i{position:absolute;border-radius:8px;background:#2B3136}
.clg-hot .bar{left:0;right:0;top:0;height:12%;border-radius:0!important;background:#22272B!important}
.clg-hot .side{left:0;top:12%;bottom:0;width:22%;border-radius:0!important;background:#22272B!important}
.clg-hot .card.a{left:28%;top:20%;width:66%;height:30%;background:linear-gradient(135deg,rgba(185,243,107,.3),rgba(167,139,250,.3))!important}
.clg-hot .card.b{left:28%;top:56%;width:31%;height:36%}.clg-hot .card.c{left:63%;top:56%;width:31%;height:36%}
.clg-hot .dot{position:absolute;width:28px;height:28px;margin:-14px;border:0;border-radius:50%;background:#B9F36B;color:#151719;font:800 12px Inter,sans-serif;cursor:pointer}
.clg-hot .dot::before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #B9F36B;animation:clg-ping 1.8s ease-out infinite}
.clg-hot .dot[aria-expanded=true]{background:#F5F5F0}
.clg-hot .dot:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.clg-hot .pop{position:absolute;z-index:3;width:220px;padding:12px 14px;border-radius:12px;background:#F5F5F0;color:#151719;font-weight:500;line-height:1.45;box-shadow:0 14px 30px rgba(0,0,0,.4);animation:clg-pop .2s ease}
@keyframes clg-ping{to{transform:scale(2);opacity:0}}@keyframes clg-pop{from{opacity:0;transform:translateY(4px)}}
@media (prefers-reduced-motion:reduce){.clg-hot .dot::before,.clg-hot .pop{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-hot]');if(!w)return;var pop=w.querySelector('.pop'),cur=null;pop.id='clg-hot-pop';
function close(){if(cur){cur.setAttribute('aria-expanded','false');cur.removeAttribute('aria-describedby');}cur=null;pop.hidden=true;}
w.querySelectorAll('.dot').forEach(function(d){d.addEventListener('click',function(){if(cur===d)return close();close();cur=d;d.setAttribute('aria-expanded','true');d.setAttribute('aria-describedby','clg-hot-pop');pop.textContent=d.dataset.t;pop.hidden=false;
var l=d.offsetLeft+20,t=d.offsetTop-10;if(l+230>w.clientWidth)l=d.offsetLeft-240;pop.style.left=Math.max(0,l)+'px';pop.style.top=t+'px';});});
w.addEventListener('keydown',function(e){if(e.key==='Escape'&&cur){var c=cur;close();c.focus();}});document.addEventListener('click',function(e){if(!w.contains(e.target))close()});
})();`});

R({c:'onboarding', n:'What\'s New Release Modal', d:'A "What\'s new in v2.4" dialog with a hero banner, three highlights, a version badge and a "Don\'t show again" option.', l:'Medium', s:'.clg-new', p:'center', tags:['changelog','announcement','dialog'],
h:`<div class="clg-new" data-new>
  <button type="button" class="open">✨ What's new</button>
  <dialog aria-labelledby="clg-new-h">
    <div class="hero" aria-hidden="true"><span>v2.4</span></div>
    <h2 id="clg-new-h">What's new in Codely 2.4</h2>
    <ul>
      <li><i aria-hidden="true">🗓️</i><div><b>Calendar &amp; booking blocks</b><p>Date pickers, schedulers and event cards.</p></div></li>
      <li><i aria-hidden="true">💬</i><div><b>Chat UI kit</b><p>Bubbles, typing dots, emoji picker and an AI chat.</p></div></li>
      <li><i aria-hidden="true">🖨️</i><div><b>Print-ready layouts</b><p>Invoices, certificates and résumés that print cleanly.</p></div></li>
    </ul>
    <label class="dont"><input type="checkbox"> Don't show this again</label>
    <button type="button" class="ok">Got it</button>
  </dialog>
</div>`,
css:`.clg-new{font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-new .open{padding:10px 16px;border-radius:999px;border:1px solid #A78BFA;background:rgba(167,139,250,.1);color:#A78BFA;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-new dialog{width:min(420px,92vw);padding:0 0 20px;border-radius:22px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;overflow:hidden}
.clg-new dialog[open]{animation:clg-dlg .3s cubic-bezier(.2,.7,.2,1)}
.clg-new dialog::backdrop{background:rgba(0,0,0,.6);backdrop-filter:blur(4px)}
.clg-new .hero{display:grid;place-items:center;height:120px;background:radial-gradient(circle at 30% 30%,#B9F36B,transparent 60%),radial-gradient(circle at 70% 70%,#A78BFA,transparent 60%),#151719}
.clg-new .hero span{padding:6px 14px;border-radius:999px;background:#151719;color:#B9F36B;font:800 16px "JetBrains Mono",monospace}
.clg-new h2{margin:18px 20px 8px;font:700 20px "Space Grotesk",sans-serif}
.clg-new ul{list-style:none;margin:0;padding:0 20px;display:grid;gap:12px}
.clg-new li{display:flex;gap:12px}.clg-new li i{font-style:normal;font-size:20px}.clg-new li p{margin:2px 0 0;color:#92999F}
.clg-new .dont{display:flex;align-items:center;gap:8px;margin:16px 20px 12px;color:#92999F;font-size:13px}.clg-new .dont input{accent-color:#B9F36B}
.clg-new .ok{display:block;width:calc(100% - 40px);margin:0 20px;padding:12px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-new :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-dlg{from{opacity:0;transform:translateY(16px) scale(.97)}}
@media (prefers-reduced-motion:reduce){.clg-new dialog[open]{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-new]');if(!w)return;var d=w.querySelector('dialog'),open=w.querySelector('.open'),KEY='clg-whatsnew-2.4';
open.addEventListener('click',function(){d.showModal()});
w.querySelector('.ok').addEventListener('click',function(){if(w.querySelector('.dont input').checked){try{localStorage.setItem(KEY,'1')}catch(e){}}d.close();});
d.addEventListener('close',function(){open.focus()});
})();`});

/* ================= EMPTY STATES ================= */
R({c:'empty', n:'Empty Cart State', d:'A friendly empty shopping cart with an animated bag illustration, encouraging copy and links to popular categories.', l:'Easy', s:'.clg-ecart', p:'center', tags:['empty','cart','ecommerce'],
h:`<section class="clg-ecart">
  <div class="bag" aria-hidden="true"><span class="h"></span><span class="b"></span></div>
  <h3>Your cart is empty</h3>
  <p>Looks like you haven't added anything yet. Here are some places to start:</p>
  <div class="links"><a href="#">New arrivals</a><a href="#">Best sellers</a><a href="#">On sale</a></div>
  <a href="#" class="cta">Continue shopping</a>
</section>`,
css:`.clg-ecart{box-sizing:border-box;width:min(400px,100%);padding:32px 24px;border-radius:22px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-ecart .bag{position:relative;width:84px;height:96px;margin:0 auto 16px;animation:clg-bob 3s ease-in-out infinite}
.clg-ecart .h{position:absolute;left:50%;top:0;width:40px;height:30px;margin-left:-20px;border:5px solid #A78BFA;border-bottom:0;border-radius:24px 24px 0 0}
.clg-ecart .b{position:absolute;left:0;right:0;bottom:0;height:72px;border-radius:12px 12px 18px 18px;background:linear-gradient(135deg,#B9F36B,#7EE0B5)}
.clg-ecart .b::after{content:"";position:absolute;left:50%;top:26px;width:26px;height:12px;margin-left:-13px;border:4px solid #151719;border-top:0;border-radius:0 0 20px 20px}
.clg-ecart h3{margin:0 0 6px;font:700 20px "Space Grotesk",sans-serif}.clg-ecart p{margin:0 0 16px;color:#92999F;line-height:1.5}
.clg-ecart .links{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-bottom:18px}
.clg-ecart .links a{padding:6px 12px;border-radius:999px;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;font-size:13px}.clg-ecart .links a:hover{border-color:#B9F36B}
.clg-ecart .cta{display:inline-block;padding:12px 20px;border-radius:12px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.clg-ecart a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-bob{50%{transform:translateY(-6px) rotate(-3deg)}}
@media (prefers-reduced-motion:reduce){.clg-ecart .bag{animation:none}}`,
js:``});

R({c:'empty', n:'All Caught Up Notifications State', d:'A calm "You\'re all caught up" state with a checkmark bell, used when a notifications list is empty.', l:'Easy', s:'.clg-caught', p:'center', tags:['empty','notifications','inbox-zero'],
h:`<section class="clg-caught">
  <div class="ic" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M24 6a12 12 0 0 0-12 12v8l-4 6h32l-4-6v-8A12 12 0 0 0 24 6z"/><path d="M19 36a5 5 0 0 0 10 0"/><path class="ck" d="M18 19l4 4 8-8"/></svg></div>
  <h3>You're all caught up</h3>
  <p>No new notifications. We'll let you know when something needs your attention.</p>
  <a href="#">Notification settings</a>
</section>`,
css:`.clg-caught{box-sizing:border-box;width:min(360px,100%);padding:32px 24px;border-radius:22px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-caught .ic{display:grid;place-items:center;width:84px;height:84px;margin:0 auto 14px;border-radius:50%;background:rgba(185,243,107,.1)}
.clg-caught svg{width:46px;height:46px;fill:none;stroke:#B9F36B;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.clg-caught .ck{stroke-dasharray:20;stroke-dashoffset:20;animation:clg-ck .5s .3s ease forwards}
.clg-caught h3{margin:0 0 6px;font:700 20px "Space Grotesk",sans-serif}.clg-caught p{margin:0 0 14px;color:#92999F;line-height:1.5}
.clg-caught a{color:#B9F36B;font-weight:600;font-size:13px}.clg-caught a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-ck{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.clg-caught .ck{animation:none;stroke-dashoffset:0}}`,
js:``});

R({c:'empty', n:'Upload Your First File State', d:'An empty file area that doubles as a dropzone: dashed outline, cloud icon, and both drag-drop and browse paths.', l:'Easy', s:'.clg-efile', p:'center', tags:['empty','upload','dropzone'],
h:`<label class="clg-efile" data-efile>
  <input type="file" multiple>
  <span class="cl" aria-hidden="true">☁️</span>
  <b>No files yet</b>
  <span class="t">Drag files here, or <u>browse your computer</u></span>
  <small role="status"></small>
</label>`,
css:`.clg-efile{position:relative;box-sizing:border-box;display:grid;justify-items:center;gap:6px;width:min(440px,100%);padding:44px 24px;border-radius:22px;border:2px dashed #343A3F;background:#22272B;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center;cursor:pointer;transition:border-color .2s,background .2s}
.clg-efile:hover,.clg-efile.over{border-color:#B9F36B;background:rgba(185,243,107,.05)}
.clg-efile:focus-within{outline:2px solid #A78BFA;outline-offset:3px}
.clg-efile input{position:absolute;inset:0;opacity:0;cursor:pointer}
.clg-efile .cl{font-size:44px;transition:transform .3s}.clg-efile:hover .cl,.clg-efile.over .cl{transform:translateY(-6px)}
.clg-efile b{font:700 18px "Space Grotesk",sans-serif}.clg-efile .t{color:#92999F}.clg-efile u{color:#B9F36B;text-underline-offset:3px}
.clg-efile small{color:#B9F36B;min-height:1em}
@media (prefers-reduced-motion:reduce){.clg-efile .cl{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-efile]');if(!w)return;var inp=w.querySelector('input'),st=w.querySelector('small');
function said(fs){if(fs&&fs.length)st.textContent=fs.length+' file'+(fs.length>1?'s':'')+' ready to upload';}
inp.addEventListener('change',function(){said(inp.files)});
['dragenter','dragover'].forEach(function(t){w.addEventListener(t,function(){w.classList.add('over')})});['dragleave','drop'].forEach(function(t){w.addEventListener(t,function(){w.classList.remove('over')})});
})();`});

R({c:'empty', n:'Permission Denied State', d:'A "You don\'t have access" state with a lock, the owner\'s name and a "Request access" button that switches to a sent state.', l:'Easy', s:'.clg-noaccess', p:'center', tags:['empty','permissions','access'],
h:`<section class="clg-noaccess" data-noaccess>
  <div class="ic" aria-hidden="true">🔒</div>
  <h3>You need access</h3>
  <p>This project belongs to <b>Ana Ortiz</b>. Ask for access, or switch to an account that has it.</p>
  <label for="clg-na-m" class="sr">Message (optional)</label>
  <textarea id="clg-na-m" rows="2" placeholder="Add a note (optional)"></textarea>
  <button type="button" class="req">Request access</button>
  <a href="#">Switch account</a>
  <p class="st" role="status"></p>
</section>`,
css:`.clg-noaccess{box-sizing:border-box;display:grid;gap:10px;width:min(380px,100%);padding:30px 24px;border-radius:22px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-noaccess .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clg-noaccess .ic{display:grid;place-items:center;width:72px;height:72px;margin:0 auto;border-radius:20px;background:#2B3136;font-size:32px}
.clg-noaccess h3{margin:4px 0 0;font:700 20px "Space Grotesk",sans-serif}.clg-noaccess p{margin:0;color:#92999F;line-height:1.5}.clg-noaccess p b{color:#F5F5F0}
.clg-noaccess textarea{resize:vertical;padding:10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clg-noaccess .req{padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-noaccess .req:disabled{background:#2B3136;color:#B9F36B;cursor:default}
.clg-noaccess a{color:#92999F;font-size:13px}.clg-noaccess .st{color:#B9F36B;font-size:13px;min-height:1em}
.clg-noaccess :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-noaccess]');if(!w)return;var b=w.querySelector('.req');
b.addEventListener('click',function(){b.disabled=true;b.textContent='✓ Request sent';w.querySelector('textarea').disabled=true;w.querySelector('.st').textContent='We emailed Ana. You will get a notification when she responds.';});
})();`});

/* ================= ERROR PAGES ================= */
R({c:'errors', n:'404 Glitch Page', d:'A bold 404 with a CSS glitch effect on the number, a short apology and buttons back home or to search.', l:'Medium', s:'.clg-404g', p:'full', tags:['404','glitch','not-found'],
h:`<section class="clg-404g">
  <p class="code" aria-hidden="true" data-t="404">404</p>
  <h1>This page drifted off the grid</h1>
  <p>The link may be broken, or the page may have moved.</p>
  <div class="btns"><a href="#">Go home</a><a href="#" class="g">Search the site</a></div>
</section>`,
css:`.clg-404g{display:grid;justify-items:center;align-content:center;min-height:460px;padding:40px 20px;text-align:center;background:radial-gradient(circle at 50% 30%,rgba(167,139,250,.15),transparent 60%),#151719;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-404g .code{position:relative;margin:0;font:800 clamp(110px,22vw,190px)/1 "Space Grotesk",sans-serif;letter-spacing:-.04em;color:#F5F5F0}
.clg-404g .code::before,.clg-404g .code::after{content:attr(data-t);position:absolute;inset:0;overflow:hidden}
.clg-404g .code::before{color:#B9F36B;transform:translateX(-3px);clip-path:inset(0 0 60% 0);animation:clg-g1 2.6s steps(1) infinite}
.clg-404g .code::after{color:#A78BFA;transform:translateX(3px);clip-path:inset(55% 0 0 0);animation:clg-g2 2.2s steps(1) infinite}
.clg-404g h1{margin:8px 0;font:700 clamp(22px,3.5vw,30px) "Space Grotesk",sans-serif}.clg-404g>p{margin:0 0 22px;color:#92999F}
.clg-404g .btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.clg-404g .btns a{padding:12px 20px;border-radius:12px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}.clg-404g .btns .g{background:none;border:1px solid #343A3F;color:#F5F5F0}
.clg-404g a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-g1{0%{clip-path:inset(0 0 60% 0)}20%{clip-path:inset(30% 0 40% 0);transform:translateX(-6px)}40%{clip-path:inset(70% 0 5% 0)}60%{clip-path:inset(10% 0 80% 0);transform:translateX(4px)}80%{clip-path:inset(50% 0 30% 0)}}
@keyframes clg-g2{0%{clip-path:inset(55% 0 0 0)}25%{clip-path:inset(5% 0 75% 0);transform:translateX(6px)}50%{clip-path:inset(40% 0 45% 0)}75%{clip-path:inset(80% 0 2% 0);transform:translateX(-4px)}}
@media (prefers-reduced-motion:reduce){.clg-404g .code::before,.clg-404g .code::after{animation:none;display:none}}`,
js:``});

R({c:'errors', n:'404 with Search and Popular Links', d:'A helpful not-found page with a search box, popular destinations and a "report a broken link" option.', l:'Easy', s:'.clg-404s', p:'full', tags:['404','search','helpful'],
h:`<section class="clg-404s" data-404s>
  <span class="tag">Error 404</span>
  <h1>We couldn't find that page</h1>
  <p>Try searching, or jump to one of these:</p>
  <form role="search"><label for="clg-404-q" class="sr">Search</label><input id="clg-404-q" type="search" placeholder="Search docs, components, help…"><button type="submit">Search</button></form>
  <ul><li><a href="#"><b>Component library</b><span>Browse 600+ blocks</span></a></li><li><a href="#"><b>Pricing</b><span>Plans and FAQs</span></a></li><li><a href="#"><b>Help center</b><span>Guides and tutorials</span></a></li><li><a href="#"><b>Contact us</b><span>We reply within a day</span></a></li></ul>
  <button type="button" class="rep">Report this broken link</button>
  <p class="st" role="status"></p>
</section>`,
css:`.clg-404s{max-width:640px;margin:0 auto;padding:56px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-404s .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clg-404s .tag{padding:4px 12px;border-radius:999px;background:rgba(255,119,119,.12);color:#FF7777;font-weight:700;font-size:12px}
.clg-404s h1{margin:16px 0 8px;font:700 clamp(26px,4vw,36px) "Space Grotesk",sans-serif}.clg-404s>p{margin:0 0 18px;color:#92999F}
.clg-404s form{display:flex;gap:8px;margin-bottom:22px}.clg-404s input{flex:1;min-width:0;padding:13px 14px;border-radius:12px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit}
.clg-404s form button{padding:0 18px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-404s ul{list-style:none;margin:0 0 20px;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:10px;text-align:left}
.clg-404s ul a{display:block;padding:14px 16px;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;transition:border-color .2s}
.clg-404s ul a:hover{border-color:#B9F36B}.clg-404s ul span{display:block;color:#92999F;font-size:13px}
.clg-404s .rep{border:0;background:none;color:#92999F;text-decoration:underline;font:13px Inter,sans-serif;cursor:pointer}
.clg-404s .st{color:#B9F36B;font-size:13px;min-height:1em}
.clg-404s :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:520px){.clg-404s ul{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clg-404s,.clg-404s *,.clg-404s::before,.clg-404s::after,.clg-404s *::before,.clg-404s *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-404s]');if(!w)return;
w.querySelector('.rep').addEventListener('click',function(e){e.target.disabled=true;w.querySelector('.st').textContent='Thanks! We logged '+location.pathname+' and will fix it.';});
w.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var q=w.querySelector('input').value.trim();if(q)w.querySelector('.st').textContent='Searching for "'+q+'"…';});
})();`});

R({c:'errors', n:'500 Server Error with Retry', d:'A calm "Something went wrong on our end" page with an error ID you can copy, a retry button with backoff and a status page link.', l:'Medium', s:'.clg-500', p:'full', tags:['500','server-error','retry'],
h:`<section class="clg-500" data-500>
  <div class="ic" aria-hidden="true"><svg viewBox="0 0 64 64"><rect x="10" y="12" width="44" height="16" rx="4"/><rect x="10" y="36" width="44" height="16" rx="4"/><circle cx="18" cy="20" r="2"/><circle cx="18" cy="44" r="2"/><path class="z" d="M40 40l6 8M46 40l-6 8"/></svg></div>
  <h1>Something went wrong on our end</h1>
  <p>It's not you, it's us. Our team has been alerted. Try again in a moment.</p>
  <div class="btns"><button type="button" class="retry">Try again</button><a href="#">Check status page</a></div>
  <p class="id">Error ID: <code>err_8f3a2c91</code> <button type="button" class="cp">Copy</button></p>
  <p class="st" role="status"></p>
</section>`,
css:`.clg-500{display:grid;justify-items:center;align-content:center;min-height:440px;padding:40px 20px;text-align:center;font:15px Inter,system-ui,sans-serif;color:#F5F5F0;background:#151719}
.clg-500 .ic svg{width:96px;height:96px;fill:none;stroke:#92999F;stroke-width:2.5;stroke-linecap:round}
.clg-500 .ic circle{fill:#B9F36B;stroke:none}.clg-500 .ic .z{stroke:#FF7777;stroke-width:3.5}
.clg-500 .ic svg rect:last-of-type{animation:clg-shake 2.5s ease-in-out infinite;transform-origin:center}
.clg-500 h1{margin:14px 0 8px;font:700 clamp(22px,3.6vw,30px) "Space Grotesk",sans-serif}.clg-500>p{margin:0 0 20px;color:#92999F;max-width:420px}
.clg-500 .btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.clg-500 .retry{padding:12px 20px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}.clg-500 .retry:disabled{opacity:.6;cursor:wait}
.clg-500 .btns a{padding:12px 20px;border-radius:12px;border:1px solid #343A3F;color:#F5F5F0;font-weight:600;text-decoration:none}
.clg-500 .id{margin:22px 0 0;color:#92999F;font-size:13px}.clg-500 code{color:#F5F5F0;font-family:"JetBrains Mono",monospace}
.clg-500 .cp{margin-left:4px;padding:3px 8px;border-radius:6px;border:1px solid #343A3F;background:none;color:#B9F36B;font:600 11px Inter,sans-serif;cursor:pointer}
.clg-500 .st{margin:8px 0 0;color:#F5C76B;font-size:13px;min-height:1em}
.clg-500 :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-shake{0%,90%,100%{transform:none}92%{transform:translateX(-2px)}96%{transform:translateX(2px)}}
@media (prefers-reduced-motion:reduce){.clg-500 .ic svg rect{animation:none!important}}`,
js:`(function(){
var w=document.querySelector('[data-500]');if(!w)return;var r=w.querySelector('.retry'),st=w.querySelector('.st'),n=0;
r.addEventListener('click',function(){n++;var wait=Math.min(8,Math.pow(2,n-1));r.disabled=true;var left=wait;st.textContent='Retrying in '+left+'s…';
var t=setInterval(function(){left--;if(left>0){st.textContent='Retrying in '+left+'s…';return;}clearInterval(t);r.disabled=false;st.textContent='Still not working (attempt '+n+'). Replace this with location.reload() in production.';},1000);});
w.querySelector('.cp').addEventListener('click',function(e){if(navigator.clipboard)navigator.clipboard.writeText(w.querySelector('code').textContent);e.target.textContent='Copied';});
})();`});

R({c:'errors', n:'Maintenance Mode Page', d:'A scheduled-maintenance page with a spinning gear, a live countdown to "back online", progress bar and an email-me-when-done form.', l:'Medium', s:'.clg-maint', p:'full', tags:['maintenance','countdown','downtime'],
h:`<section class="clg-maint" data-maint data-mins="45">
  <div class="gears" aria-hidden="true"><span class="g1">⚙</span><span class="g2">⚙</span></div>
  <h1>We're upgrading Codely</h1>
  <p>Scheduled maintenance is in progress. Everything will be back shortly.</p>
  <div class="cd" role="timer" aria-live="off"><div><b class="m">45</b><small>minutes</small></div><div><b class="s">00</b><small>seconds</small></div></div>
  <div class="pg" aria-hidden="true"><i></i></div>
  <form><label for="clg-mt-e" class="sr">Email</label><input id="clg-mt-e" type="email" required placeholder="Email me when it's done"><button type="submit">Notify me</button></form>
  <p class="st" role="status"></p>
</section>`,
css:`.clg-maint{display:grid;justify-items:center;align-content:center;min-height:480px;padding:40px 20px;text-align:center;font:15px Inter,system-ui,sans-serif;color:#F5F5F0;background:radial-gradient(circle at 50% 0,rgba(185,243,107,.12),transparent 55%),#151719}
.clg-maint .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clg-maint .gears{position:relative;width:110px;height:80px}
.clg-maint .gears span{position:absolute;line-height:1;color:#B9F36B}.clg-maint .g1{left:0;top:0;font-size:72px;animation:clg-spin 6s linear infinite}
.clg-maint .g2{right:0;bottom:0;font-size:44px;color:#A78BFA!important;animation:clg-spin 4s linear infinite reverse}
.clg-maint h1{margin:12px 0 8px;font:700 clamp(24px,4vw,34px) "Space Grotesk",sans-serif}.clg-maint>p{margin:0 0 20px;color:#92999F}
.clg-maint .cd{display:flex;gap:10px;margin-bottom:16px}.clg-maint .cd div{min-width:84px;padding:12px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.clg-maint .cd b{display:block;font:700 34px "JetBrains Mono",monospace;color:#B9F36B}.clg-maint .cd small{color:#92999F;font-size:11px;text-transform:uppercase;letter-spacing:.08em}
.clg-maint .pg{width:min(320px,100%);height:6px;border-radius:999px;background:#2B3136;overflow:hidden;margin-bottom:22px}.clg-maint .pg i{display:block;height:100%;width:0;background:linear-gradient(90deg,#B9F36B,#A78BFA);transition:width 1s linear}
.clg-maint form{display:flex;gap:8px;width:min(400px,100%)}.clg-maint input{flex:1;min-width:0;padding:12px;border-radius:12px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit}
.clg-maint button{padding:0 16px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-maint .st{color:#B9F36B;font-size:13px;min-height:1em}.clg-maint :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.clg-maint .gears span{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-maint]');if(!w)return;var total=(+w.dataset.mins||45)*60,end=Date.now()+total*1000;
function p(n){return ('0'+n).slice(-2);}
function tick(){var s=Math.max(0,Math.round((end-Date.now())/1000));w.querySelector('.m').textContent=p(Math.floor(s/60));w.querySelector('.s').textContent=p(s%60);w.querySelector('.pg i').style.width=(100-s/total*100)+'%';}
tick();setInterval(tick,1000);
w.querySelector('form').addEventListener('submit',function(e){e.preventDefault();w.querySelector('.st').textContent='✓ We will email you when we are back.';e.target.reset();});
})();`});

R({c:'errors', n:'403 Access Denied Page', d:'A "Forbidden" error page with a shield illustration, a plain-language reason and options to log in or contact an admin.', l:'Easy', s:'.clg-403', p:'full', tags:['403','forbidden','access'],
h:`<section class="clg-403">
  <div class="sh" aria-hidden="true"><svg viewBox="0 0 64 72"><path d="M32 4L6 14v20c0 16 11 29 26 34 15-5 26-18 26-34V14z"/><path class="x" d="M24 28l16 16M40 28L24 44"/></svg></div>
  <span class="code">403 · Forbidden</span>
  <h1>You don't have permission to view this</h1>
  <p>You may be signed in with the wrong account, or this area is limited to admins.</p>
  <div class="btns"><a href="#">Log in with another account</a><a href="mailto:admin@example.com" class="g">Contact your admin</a></div>
</section>`,
css:`.clg-403{display:grid;justify-items:center;align-content:center;min-height:440px;padding:40px 20px;text-align:center;font:15px Inter,system-ui,sans-serif;color:#F5F5F0;background:#151719}
.clg-403 svg{width:88px;height:100px;fill:rgba(255,119,119,.1);stroke:#FF7777;stroke-width:3;stroke-linejoin:round;animation:clg-pulse 2.4s ease-in-out infinite}
.clg-403 .x{stroke-linecap:round;fill:none}
.clg-403 .code{margin-top:14px;color:#FF7777;font:700 13px "JetBrains Mono",monospace}
.clg-403 h1{margin:8px 0;font:700 clamp(22px,3.6vw,30px) "Space Grotesk",sans-serif;max-width:520px}.clg-403 p{margin:0 0 22px;color:#92999F;max-width:440px}
.clg-403 .btns{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.clg-403 .btns a{padding:12px 18px;border-radius:12px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}.clg-403 .btns .g{background:none;border:1px solid #343A3F;color:#F5F5F0}
.clg-403 a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-pulse{50%{filter:drop-shadow(0 0 12px rgba(255,119,119,.4))}}
@media (prefers-reduced-motion:reduce){.clg-403 svg{animation:none}}`,
js:``});

R({c:'errors', n:'Coming Soon Launch Page', d:'A pre-launch page with a gradient headline, launch countdown, email waitlist with position number and social links.', l:'Medium', s:'.clg-soon', p:'full', tags:['coming-soon','waitlist','launch'],
h:`<section class="clg-soon" data-soon data-days="14">
  <span class="pill">🚀 Launching soon</span>
  <h1>Something <em>bright</em> is on the way</h1>
  <p>Be first in line. Early members get 3 months of Pro free.</p>
  <ul class="cd" role="timer"><li><b>00</b>days</li><li><b>00</b>hours</li><li><b>00</b>mins</li><li><b>00</b>secs</li></ul>
  <form><label for="clg-sn-e" class="sr">Email</label><input id="clg-sn-e" type="email" required placeholder="you@email.com" autocomplete="email"><button type="submit">Join the waitlist</button></form>
  <p class="st" role="status"></p>
  <nav aria-label="Social"><a href="#" aria-label="Codely on X">𝕏</a><a href="#" aria-label="Codely on Instagram">◎</a><a href="#" aria-label="Codely on YouTube">▶</a></nav>
</section>`,
css:`.clg-soon{display:grid;justify-items:center;align-content:center;gap:16px;min-height:520px;padding:48px 20px;text-align:center;font:15px Inter,system-ui,sans-serif;color:#F5F5F0;background:radial-gradient(ellipse at 20% 0,rgba(185,243,107,.18),transparent 50%),radial-gradient(ellipse at 80% 100%,rgba(167,139,250,.22),transparent 50%),#151719}
.clg-soon .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clg-soon .pill{padding:6px 14px;border-radius:999px;border:1px solid #343A3F;background:#22272B;font-weight:600;font-size:13px}
.clg-soon h1{margin:0;font:700 clamp(32px,6vw,56px)/1.05 "Space Grotesk",sans-serif;letter-spacing:-.02em;max-width:700px}
.clg-soon em{font-style:normal;background:linear-gradient(90deg,#B9F36B,#A78BFA);-webkit-background-clip:text;background-clip:text;color:transparent}
.clg-soon>p{margin:0;color:#92999F}
.clg-soon .cd{list-style:none;margin:6px 0;padding:0;display:flex;gap:10px}
.clg-soon .cd li{min-width:70px;padding:12px 6px;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:#92999F;font-size:11px;text-transform:uppercase;letter-spacing:.06em}
.clg-soon .cd b{display:block;color:#F5F5F0;font:700 30px "JetBrains Mono",monospace;letter-spacing:0}
.clg-soon form{display:flex;gap:8px;width:min(440px,100%)}.clg-soon input{flex:1;min-width:0;padding:13px;border-radius:12px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit}
.clg-soon button{padding:0 18px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer;white-space:nowrap}
.clg-soon .st{margin:0;color:#B9F36B;min-height:1em}
.clg-soon nav{display:flex;gap:10px}.clg-soon nav a{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none}.clg-soon nav a:hover{border-color:#B9F36B}
.clg-soon :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:480px){.clg-soon form{flex-direction:column}.clg-soon button{padding:13px}.clg-soon .cd li{min-width:60px}}
@media (prefers-reduced-motion:reduce){.clg-soon,.clg-soon *,.clg-soon::before,.clg-soon::after,.clg-soon *::before,.clg-soon *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-soon]');if(!w)return;var end=Date.now()+(+w.dataset.days||14)*864e5,b=w.querySelectorAll('.cd b');
function p(n){return ('0'+n).slice(-2);}
function tick(){var s=Math.max(0,Math.floor((end-Date.now())/1000));b[0].textContent=p(Math.floor(s/86400));b[1].textContent=p(Math.floor(s%86400/3600));b[2].textContent=p(Math.floor(s%3600/60));b[3].textContent=p(s%60);}
tick();setInterval(tick,1000);
w.querySelector('form').addEventListener('submit',function(e){e.preventDefault();w.querySelector('.st').textContent="🎉 You're #"+(1200+Math.floor(Math.random()*300))+' on the list. Check your inbox!';e.target.reset();});
})();`});

R({c:'errors', n:'429 Too Many Requests Page', d:'A rate-limit page with an hourglass, a "try again in 60s" countdown that unlocks the retry button, and tips to avoid the limit.', l:'Easy', s:'.clg-429', p:'center', tags:['429','rate-limit','cooldown'],
h:`<section class="clg-429" data-429 data-wait="60">
  <div class="hg" aria-hidden="true">⏳</div>
  <span class="code">429 · Slow down</span>
  <h1>Too many requests</h1>
  <p>You've hit the limit for now. You can try again in <b class="t">60</b> seconds.</p>
  <button type="button" disabled>Try again</button>
  <details><summary>Why did this happen?</summary><p>To keep things fast for everyone we limit how many actions you can take per minute. Batch your requests or upgrade for higher limits.</p></details>
</section>`,
css:`.clg-429{box-sizing:border-box;width:min(420px,100%);padding:32px 24px;border-radius:22px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-429 .hg{font-size:52px;display:inline-block;animation:clg-flip 3s ease-in-out infinite}
.clg-429 .code{display:block;margin-top:8px;color:#F5C76B;font:700 12px "JetBrains Mono",monospace}
.clg-429 h1{margin:6px 0;font:700 24px "Space Grotesk",sans-serif}.clg-429>p{margin:0 0 18px;color:#92999F}.clg-429 .t{color:#F5F5F0;font-family:"JetBrains Mono",monospace}
.clg-429 button{width:100%;padding:12px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}.clg-429 button:disabled{background:#2B3136;color:#92999F;cursor:not-allowed}
.clg-429 details{margin-top:16px;text-align:left;padding:12px 14px;border-radius:12px;background:#151719}.clg-429 summary{cursor:pointer;font-weight:600}.clg-429 details p{margin:8px 0 0;color:#92999F;line-height:1.5}
.clg-429 :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-flip{0%,40%{transform:rotate(0)}50%,90%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.clg-429 .hg{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-429]');if(!w)return;var n=+w.dataset.wait||60,t=w.querySelector('.t'),b=w.querySelector('button');
var tm=setInterval(function(){n--;t.textContent=n;if(n<=0){clearInterval(tm);b.disabled=false;w.querySelector('p').textContent='You can try again now.';}},1000);
b.addEventListener('click',function(){b.textContent='Retrying…';});
})();`});

R({c:'errors', n:'Floating Astronaut 404', d:'A playful 404 with a CSS-drawn astronaut floating in space among twinkling stars, and a "Return to base" button.', l:'Medium', s:'.clg-astro', p:'full', tags:['404','illustration','space'],
h:`<section class="clg-astro">
  <div class="stars" aria-hidden="true"></div>
  <div class="man" aria-hidden="true"><span class="helm"><span class="visor"></span></span><span class="body"></span><span class="pack"></span><span class="arm l"></span><span class="arm r"></span><span class="leg l"></span><span class="leg r"></span><span class="tether"></span></div>
  <div class="txt"><p class="code">404</p><h1>Lost in space</h1><p>The page you're looking for floated out of orbit.</p><a href="#">Return to base</a></div>
</section>`,
css:`.clg-astro{position:relative;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:20px;min-height:480px;padding:40px 6vw;overflow:hidden;font:15px Inter,system-ui,sans-serif;color:#F5F5F0;background:radial-gradient(ellipse at 30% 50%,#1E2230,#0E1012 70%)}
.clg-astro .stars{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 10% 20%,#fff,transparent),radial-gradient(1px 1px at 30% 70%,#fff,transparent),radial-gradient(2px 2px at 60% 15%,#B9F36B,transparent),radial-gradient(1px 1px at 80% 40%,#fff,transparent),radial-gradient(1.5px 1.5px at 90% 80%,#A78BFA,transparent),radial-gradient(1px 1px at 45% 90%,#fff,transparent),radial-gradient(1px 1px at 20% 50%,#fff,transparent);animation:clg-tw 4s ease-in-out infinite alternate}
.clg-astro .man{position:relative;justify-self:center;width:120px;height:170px;animation:clg-float 6s ease-in-out infinite}
.clg-astro .man span{position:absolute;display:block;background:#F5F5F0}
.clg-astro .helm{left:25px;top:0;width:70px;height:64px;border-radius:50%;z-index:2}
.clg-astro .visor{left:12px;top:14px;width:46px;height:32px;border-radius:40% 40% 50% 50%;background:linear-gradient(135deg,#A78BFA,#151719)!important;box-shadow:inset -6px -4px 0 rgba(185,243,107,.35)}
.clg-astro .body{left:30px;top:56px;width:60px;height:62px;border-radius:20px}
.clg-astro .pack{left:20px;top:60px;width:80px;height:50px;border-radius:14px;background:#C9CED2!important;z-index:-1}
.clg-astro .arm{top:64px;width:22px;height:52px;border-radius:12px}.clg-astro .arm.l{left:10px;transform:rotate(25deg)}.clg-astro .arm.r{right:10px;transform:rotate(-35deg)}
.clg-astro .leg{top:110px;width:24px;height:50px;border-radius:12px}.clg-astro .leg.l{left:34px;transform:rotate(10deg)}.clg-astro .leg.r{right:34px;transform:rotate(-14deg)}
.clg-astro .tether{left:-140px;top:90px;width:150px;height:3px;background:repeating-linear-gradient(90deg,#B9F36B 0 8px,transparent 8px 14px)!important;transform:rotate(-12deg);transform-origin:right}
.clg-astro .txt{position:relative}.clg-astro .code{margin:0;font:800 72px/1 "Space Grotesk",sans-serif;color:#B9F36B}
.clg-astro h1{margin:6px 0;font:700 32px "Space Grotesk",sans-serif}.clg-astro .txt p{color:#92999F;margin:0 0 20px}
.clg-astro a{display:inline-block;padding:12px 20px;border-radius:12px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}.clg-astro a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-float{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-22px) rotate(6deg)}}
@keyframes clg-tw{to{opacity:.55}}
@media (max-width:640px){.clg-astro{grid-template-columns:1fr;text-align:center}}
@media (prefers-reduced-motion:reduce){.clg-astro .man,.clg-astro .stars{animation:none}}`,
js:``});

/* ================= COOKIE CONSENT ================= */
R({c:'consent', n:'Cookie Preferences Center', d:'A full preferences panel with category switches (Necessary locked on, Analytics, Marketing, Personalisation), descriptions and saved choices.', l:'Advanced', s:'.clg-cpc', p:'center', tags:['gdpr','preferences','switches'],
h:`<section class="clg-cpc" data-cpc aria-labelledby="clg-cpc-h">
  <h3 id="clg-cpc-h">Privacy preferences</h3>
  <p>Choose which cookies we can use. You can change this any time from the footer.</p>
  <div class="cat"><div><b>Strictly necessary</b><small>Needed for login, security and your cart. Always on.</small></div><input type="checkbox" checked disabled aria-label="Strictly necessary cookies (always on)"></div>
  <div class="cat"><div><b>Analytics</b><small>Helps us understand which pages are useful.</small></div><input type="checkbox" role="switch" data-k="analytics" aria-label="Analytics cookies"></div>
  <div class="cat"><div><b>Marketing</b><small>Lets us show you relevant ads on other sites.</small></div><input type="checkbox" role="switch" data-k="marketing" aria-label="Marketing cookies"></div>
  <div class="cat"><div><b>Personalisation</b><small>Remembers your preferences like language.</small></div><input type="checkbox" role="switch" data-k="prefs" aria-label="Personalisation cookies"></div>
  <div class="btns"><button type="button" data-a="reject">Reject all</button><button type="button" data-a="save">Save choices</button><button type="button" data-a="all" class="p">Accept all</button></div>
  <p class="st" role="status"></p>
</section>`,
css:`.clg-cpc{box-sizing:border-box;width:min(460px,100%);padding:22px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-cpc h3{margin:0 0 4px;font:700 20px "Space Grotesk",sans-serif}.clg-cpc>p{margin:0 0 14px;color:#92999F}
.clg-cpc .cat{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:12px 0;border-top:1px solid #343A3F}
.clg-cpc small{display:block;color:#92999F;font-size:12px;margin-top:2px}
.clg-cpc input{appearance:none;flex:none;width:44px;height:24px;border-radius:999px;background:#343A3F;position:relative;cursor:pointer;transition:background .2s}
.clg-cpc input::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#F5F5F0;transition:transform .2s}
.clg-cpc input:checked{background:#B9F36B}.clg-cpc input:checked::after{transform:translateX(20px);background:#151719}
.clg-cpc input:disabled{opacity:.55;cursor:not-allowed}
.clg-cpc .btns{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:14px}
.clg-cpc .btns button{padding:11px 6px;border-radius:10px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:700 13px Inter,sans-serif;cursor:pointer}
.clg-cpc .btns .p{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clg-cpc .st{margin:10px 0 0;color:#B9F36B;font-size:13px;min-height:1em}
.clg-cpc :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:420px){.clg-cpc .btns{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clg-cpc,.clg-cpc *,.clg-cpc::before,.clg-cpc::after,.clg-cpc *::before,.clg-cpc *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-cpc]');if(!w)return;var KEY='clg-consent',boxes=w.querySelectorAll('[data-k]');
try{var s=JSON.parse(localStorage.getItem(KEY)||'{}');boxes.forEach(function(b){b.checked=!!s[b.dataset.k]});}catch(e){}
w.querySelectorAll('[data-a]').forEach(function(btn){btn.addEventListener('click',function(){var a=btn.dataset.a,out={necessary:true};
boxes.forEach(function(b){if(a==='all')b.checked=true;if(a==='reject')b.checked=false;out[b.dataset.k]=b.checked;});
try{localStorage.setItem(KEY,JSON.stringify(out));}catch(e){}
/* Fire your tags here based on out.analytics / out.marketing / out.prefs */
w.querySelector('.st').textContent='✓ Preferences saved: '+Object.keys(out).filter(function(k){return out[k]}).join(', ');});});
})();`});

R({c:'consent', n:'Bottom Cookie Banner with Choices', d:'A full-width bottom banner with equal-weight Accept and Reject buttons plus a Customise link that expands inline toggles.', l:'Medium', s:'.clg-cban', p:'full', tags:['cookies','banner','gdpr'],
h:`<div class="clg-cban" data-cban>
  <div class="page" aria-hidden="true"><i></i><i></i><i></i></div>
  <section class="bar" role="region" aria-label="Cookie consent">
    <p><b>🍪 We use cookies</b> to run the site and, with your OK, to measure traffic and personalise ads. <a href="#">Cookie policy</a></p>
    <div class="opts" hidden><label><input type="checkbox" checked disabled> Necessary</label><label><input type="checkbox" data-k="a"> Analytics</label><label><input type="checkbox" data-k="m"> Marketing</label></div>
    <div class="btns"><button type="button" class="cust" aria-expanded="false">Customise</button><button type="button" data-a="reject">Reject all</button><button type="button" data-a="accept">Accept all</button></div>
  </section>
  <button type="button" class="reopen" hidden>Cookie settings</button>
</div>`,
css:`.clg-cban{position:relative;min-height:360px;background:#151719;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;overflow:hidden}
.clg-cban .page{display:grid;gap:12px;padding:30px}.clg-cban .page i{height:16px;border-radius:8px;background:#22272B}.clg-cban .page i:first-child{width:50%;height:28px}
.clg-cban .bar{position:absolute;left:0;right:0;bottom:0;display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:18px 22px;background:#22272B;border-top:1px solid #343A3F;box-shadow:0 -12px 40px rgba(0,0,0,.4);animation:clg-up .4s cubic-bezier(.2,.7,.2,1)}
.clg-cban .bar[hidden]{display:none}
.clg-cban .bar p{flex:1 1 320px;margin:0;color:#C9CED2;line-height:1.5}.clg-cban .bar b{color:#F5F5F0}.clg-cban .bar a{color:#B9F36B}
.clg-cban .opts{flex-basis:100%;order:3;display:flex;gap:16px;flex-wrap:wrap}.clg-cban .opts[hidden]{display:none}.clg-cban .opts input{accent-color:#B9F36B}
.clg-cban .btns{display:flex;gap:8px;flex-wrap:wrap}
.clg-cban .btns button{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:#2B3136;color:#F5F5F0;font:700 13px Inter,sans-serif;cursor:pointer}
.clg-cban .btns [data-a]{background:#F5F5F0;color:#151719;border-color:#F5F5F0}
.clg-cban .cust{background:none!important}
.clg-cban .reopen{position:absolute;left:16px;bottom:16px;padding:8px 12px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 12px Inter,sans-serif;cursor:pointer}
.clg-cban :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-up{from{transform:translateY(100%)}}
@media (prefers-reduced-motion:reduce){.clg-cban .bar{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-cban]');if(!w)return;var bar=w.querySelector('.bar'),opts=w.querySelector('.opts'),cust=w.querySelector('.cust'),re=w.querySelector('.reopen');
cust.addEventListener('click',function(){var o=opts.hidden;opts.hidden=!o;cust.setAttribute('aria-expanded',o);cust.textContent=o?'Save my choices':'Customise';if(!o)done();});
function done(){var c={a:w.querySelector('[data-k=a]').checked,m:w.querySelector('[data-k=m]').checked};try{localStorage.setItem('clg-cban',JSON.stringify(c))}catch(e){}bar.hidden=true;re.hidden=false;re.focus();}
w.querySelectorAll('[data-a]').forEach(function(b){b.addEventListener('click',function(){var on=b.dataset.a==='accept';w.querySelectorAll('[data-k]').forEach(function(x){x.checked=on});done();});});
re.addEventListener('click',function(){bar.hidden=false;re.hidden=true;cust.focus();});
})();`});

R({c:'consent', n:'Centered Cookie Consent Modal', d:'A blocking consent dialog with a cookie illustration, short copy, equal Accept/Reject buttons and a link to manage preferences.', l:'Medium', s:'.clg-cmod', p:'center', tags:['cookies','dialog','gdpr'],
h:`<div class="clg-cmod" data-cmod>
  <button type="button" class="open">Show consent dialog</button>
  <dialog aria-labelledby="clg-cm-h" aria-describedby="clg-cm-d">
    <div class="ck" aria-hidden="true"><i></i><i></i><i></i></div>
    <h3 id="clg-cm-h">Can we use cookies?</h3>
    <p id="clg-cm-d">We use essential cookies to make our site work. With your consent we'd also like to use analytics cookies to improve it.</p>
    <div class="btns"><button type="button" value="reject">Reject</button><button type="button" value="accept">Accept</button></div>
    <a href="#">Manage preferences</a>
  </dialog>
  <p class="st" role="status"></p>
</div>`,
css:`.clg-cmod{font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clg-cmod .open{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clg-cmod dialog{width:min(360px,90vw);padding:26px;border-radius:22px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;text-align:center}
.clg-cmod dialog::backdrop{background:rgba(0,0,0,.65);backdrop-filter:blur(3px)}
.clg-cmod .ck{position:relative;width:64px;height:64px;margin:0 auto 12px;border-radius:50%;background:#D9A55B;box-shadow:inset -6px -6px 0 rgba(0,0,0,.15);clip-path:circle(50% at 50% 50%);animation:clg-bite 4s ease-in-out infinite}
.clg-cmod .ck i{position:absolute;width:9px;height:9px;border-radius:50%;background:#5A3A1E}.clg-cmod .ck i:nth-child(1){left:16px;top:18px}.clg-cmod .ck i:nth-child(2){left:36px;top:30px}.clg-cmod .ck i:nth-child(3){left:20px;top:40px}
.clg-cmod h3{margin:0 0 6px;font:700 20px "Space Grotesk",sans-serif}.clg-cmod dialog p{margin:0 0 18px;color:#92999F;line-height:1.5}
.clg-cmod .btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:12px}
.clg-cmod .btns button{padding:12px;border-radius:10px;border:1px solid #343A3F;background:#2B3136;color:#F5F5F0;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-cmod .btns [value=accept]{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clg-cmod a{color:#92999F;font-size:13px}.clg-cmod .st{color:#B9F36B;min-height:1em}
.clg-cmod :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-bite{0%,60%{clip-path:circle(50% at 50% 50%)}70%,100%{clip-path:polygon(0 0,70% 0,78% 10%,90% 12%,100% 25%,100% 100%,0 100%)}}
@media (prefers-reduced-motion:reduce){.clg-cmod .ck{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-cmod]');if(!w)return;var d=w.querySelector('dialog'),open=w.querySelector('.open');
open.addEventListener('click',function(){d.showModal()});
d.addEventListener('cancel',function(e){e.preventDefault();});
d.querySelectorAll('.btns button').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem('clg-cmod',b.value)}catch(e){}d.close();w.querySelector('.st').textContent='Choice saved: '+b.value;open.focus();});});
})();`});

R({c:'consent', n:'Compact Corner Cookie Card', d:'A small, non-blocking card in the corner with one line of copy, OK and Decline. Slides away and remembers the choice.', l:'Easy', s:'.clg-ccard', p:'full', tags:['cookies','corner','minimal'],
h:`<div class="clg-ccard" data-ccard>
  <div class="card" role="region" aria-label="Cookie notice">
    <span aria-hidden="true">🍪</span>
    <p>We use cookies for analytics. <a href="#">Learn more</a></p>
    <div><button type="button" data-v="no">Decline</button><button type="button" data-v="yes">OK</button></div>
  </div>
</div>`,
css:`.clg-ccard{position:relative;min-height:300px;background:#151719;font:13px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-ccard .card{position:absolute;right:16px;bottom:16px;display:flex;align-items:center;gap:12px;max-width:min(380px,calc(100% - 32px));padding:12px 12px 12px 14px;box-sizing:border-box;border-radius:16px;background:#22272B;border:1px solid #343A3F;box-shadow:0 14px 40px rgba(0,0,0,.45);animation:clg-cc .4s cubic-bezier(.2,.7,.2,1);transition:opacity .3s,transform .3s}
.clg-ccard .card.out{opacity:0;transform:translateY(20px);pointer-events:none}
.clg-ccard span{font-size:22px}.clg-ccard p{flex:1;margin:0;color:#C9CED2}.clg-ccard a{color:#B9F36B}
.clg-ccard .card div{display:flex;gap:6px}
.clg-ccard button{padding:8px 12px;border-radius:9px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:700 12px Inter,sans-serif;cursor:pointer}
.clg-ccard [data-v=yes]{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clg-ccard :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-cc{from{opacity:0;transform:translateY(20px)}}
@media (prefers-reduced-motion:reduce){.clg-ccard .card{animation:none;transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-ccard]');if(!w)return;var c=w.querySelector('.card');
w.querySelectorAll('[data-v]').forEach(function(b){b.addEventListener('click',function(){try{localStorage.setItem('clg-ccard',b.dataset.v)}catch(e){}c.classList.add('out');setTimeout(function(){c.hidden=true},300);});});
})();`});

R({c:'consent', n:'Floating Cookie Settings Button', d:'A small persistent cookie icon in the corner that reopens a mini preferences popover, so visitors can change consent any time.', l:'Easy', s:'.clg-cfab', p:'full', tags:['cookies','settings','fab'],
h:`<div class="clg-cfab" data-cfab>
  <div class="pop" id="clg-cfab-p" role="dialog" aria-label="Cookie settings" hidden>
    <b>Cookie settings</b>
    <label><span>Analytics</span><input type="checkbox" role="switch" data-k="a"></label>
    <label><span>Marketing</span><input type="checkbox" role="switch" data-k="m"></label>
    <button type="button" class="sv">Save</button>
  </div>
  <button type="button" class="fab" aria-expanded="false" aria-controls="clg-cfab-p" aria-label="Cookie settings">🍪</button>
</div>`,
css:`.clg-cfab{position:relative;min-height:300px;background:#151719;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-cfab .fab{position:absolute;left:16px;bottom:16px;width:48px;height:48px;border-radius:50%;border:1px solid #343A3F;background:#22272B;font-size:22px;cursor:pointer;transition:transform .2s}
.clg-cfab .fab:hover{transform:rotate(-15deg) scale(1.05)}
.clg-cfab .pop{position:absolute;left:16px;bottom:76px;display:grid;gap:10px;width:220px;padding:14px;border-radius:16px;background:#22272B;border:1px solid #343A3F;box-shadow:0 16px 40px rgba(0,0,0,.45);animation:clg-cf .2s ease}
.clg-cfab label{display:flex;justify-content:space-between;align-items:center;cursor:pointer}
.clg-cfab input{appearance:none;width:38px;height:22px;border-radius:999px;background:#343A3F;position:relative;cursor:pointer;transition:background .2s}
.clg-cfab input::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#F5F5F0;transition:transform .2s}
.clg-cfab input:checked{background:#B9F36B}.clg-cfab input:checked::after{transform:translateX(16px);background:#151719}
.clg-cfab .sv{padding:9px;border:0;border-radius:9px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}
.clg-cfab :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-cf{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){.clg-cfab .pop{animation:none}.clg-cfab .fab{transition:none}}
/* a11y: contrast and focus */.clg-cfab .fab{color:#999999}`,
js:`(function(){
var w=document.querySelector('[data-cfab]');if(!w)return;var fab=w.querySelector('.fab'),p=w.querySelector('.pop'),KEY='clg-cfab';
try{var s=JSON.parse(localStorage.getItem(KEY)||'{}');w.querySelectorAll('[data-k]').forEach(function(b){b.checked=!!s[b.dataset.k]});}catch(e){}
function set(on){p.hidden=!on;fab.setAttribute('aria-expanded',on);if(on)p.querySelector('input').focus();}
fab.addEventListener('click',function(){set(p.hidden)});
w.querySelector('.sv').addEventListener('click',function(){var o={};w.querySelectorAll('[data-k]').forEach(function(b){o[b.dataset.k]=b.checked});try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}set(false);fab.focus();});
p.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);fab.focus();}});
})();`});

R({c:'consent', n:'Granular Marketing Consent Checkboxes', d:'Separate, unticked opt-in checkboxes for email, SMS and partner offers on a sign-up form, with plain-language descriptions.', l:'Easy', s:'.clg-mkt', p:'center', tags:['consent','opt-in','gdpr'],
h:`<form class="clg-mkt">
  <fieldset><legend>Stay in touch (optional)</legend>
    <label><input type="checkbox" name="email"><span><b>Email updates</b><small>Product news and tips, about twice a month.</small></span></label>
    <label><input type="checkbox" name="sms"><span><b>Text messages</b><small>Flash sales only. Msg &amp; data rates may apply.</small></span></label>
    <label><input type="checkbox" name="partners"><span><b>Partner offers</b><small>Occasional deals from tools we trust. We never sell your data.</small></span></label>
  </fieldset>
  <p class="fine">You can unsubscribe at any time. See our <a href="#">Privacy Policy</a>.</p>
</form>`,
css:`.clg-mkt{box-sizing:border-box;width:min(420px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-mkt fieldset{border:0;padding:0;margin:0;display:grid;gap:10px}.clg-mkt legend{margin-bottom:10px;font:700 16px "Space Grotesk",sans-serif}
.clg-mkt label{display:flex;gap:12px;padding:12px;border-radius:12px;border:1px solid #343A3F;cursor:pointer;transition:border-color .2s}
.clg-mkt label:has(input:checked){border-color:#B9F36B;background:rgba(185,243,107,.05)}
.clg-mkt input{flex:none;width:18px;height:18px;margin:2px 0 0;accent-color:#B9F36B}
.clg-mkt small{display:block;color:#92999F;margin-top:2px;line-height:1.4}
.clg-mkt .fine{margin:12px 0 0;color:#92999F;font-size:12px}.clg-mkt a{color:#F5F5F0}
.clg-mkt :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clg-mkt,.clg-mkt *,.clg-mkt::before,.clg-mkt::after,.clg-mkt *::before,.clg-mkt *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

/* ================= PRINT LAYOUTS ================= */
R({c:'print', n:'Printable Invoice', d:'A clean invoice that looks good on screen and prints perfectly on A4/Letter: hides the Print button, forces black on white, keeps rows together.', l:'Medium', s:'.clg-inv', p:'full', tags:['invoice','print','a4'],
h:`<article class="clg-inv" data-inv>
  <header><div><b class="logo">◆ Studio Co</b><p>221 Harbour Street<br>Brighton BN1 2AB<br>hello@studio.co</p></div><div class="meta"><h1>Invoice</h1><dl><dt>Invoice #</dt><dd>INV-2026-041</dd><dt>Issued</dt><dd>Dec 9, 2026</dd><dt>Due</dt><dd>Dec 23, 2026</dd></dl></div></header>
  <section class="to"><small>Bill to</small><b>Brightloop Ltd</b><p>12 King Road, London E1 6AA</p></section>
  <table><thead><tr><th scope="col">Description</th><th scope="col">Qty</th><th scope="col">Rate</th><th scope="col">Amount</th></tr></thead>
  <tbody><tr><td>Landing page design</td><td>1</td><td>$1,800.00</td><td>$1,800.00</td></tr><tr><td>Funnel build (3 pages)</td><td>3</td><td>$450.00</td><td>$1,350.00</td></tr><tr><td>Copy editing (hours)</td><td>6</td><td>$60.00</td><td>$360.00</td></tr></tbody>
  <tfoot><tr><td colspan="3">Subtotal</td><td>$3,510.00</td></tr><tr><td colspan="3">Tax (10%)</td><td>$351.00</td></tr><tr class="tot"><td colspan="3">Total due</td><td>$3,861.00</td></tr></tfoot></table>
  <footer><p><b>Payment:</b> Bank transfer to 12-34-56 / 87654321 · Reference INV-2026-041</p><p>Thank you for your business!</p></footer>
  <button type="button" class="pr">🖨 Print / Save as PDF</button>
</article>`,
css:`.clg-inv{max-width:760px;margin:24px auto;padding:44px;box-sizing:border-box;border-radius:8px;background:#FFFFFF;color:#151719;font:14px/1.5 Inter,system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.35)}
.clg-inv header{display:flex;justify-content:space-between;gap:24px;flex-wrap:wrap;padding-bottom:24px;border-bottom:2px solid #151719}
.clg-inv .logo{font:700 20px "Space Grotesk",sans-serif}.clg-inv header p{margin:6px 0 0;color:#5A6168}
.clg-inv h1{margin:0 0 8px;font:700 30px "Space Grotesk",sans-serif;text-align:right}
.clg-inv dl{display:grid;grid-template-columns:auto auto;gap:2px 14px;margin:0}.clg-inv dt{color:#5A6168}.clg-inv dd{margin:0;text-align:right;font-weight:600}
.clg-inv .to{margin:24px 0}.clg-inv .to small{display:block;color:#5A6168;text-transform:uppercase;font-size:11px;letter-spacing:.08em;font-weight:700}.clg-inv .to p{margin:0;color:#5A6168}
.clg-inv table{width:100%;border-collapse:collapse}.clg-inv th{text-align:left;padding:10px 8px;border-bottom:1px solid #151719;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.clg-inv td{padding:10px 8px;border-bottom:1px solid #E4E6E2}.clg-inv th:not(:first-child),.clg-inv td:not(:first-child){text-align:right}
.clg-inv tfoot td{border:0;padding:6px 8px}.clg-inv tfoot td:first-child{text-align:right;color:#5A6168}
.clg-inv .tot td{padding-top:12px;font:700 18px "Space Grotesk",sans-serif;color:#151719!important;border-top:2px solid #151719}
.clg-inv footer{margin-top:28px;padding-top:16px;border-top:1px solid #E4E6E2;color:#5A6168}.clg-inv footer p{margin:0 0 4px}
.clg-inv .pr{margin-top:20px;padding:11px 18px;border:0;border-radius:10px;background:#151719;color:#B9F36B;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-inv .pr:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:560px){.clg-inv{padding:22px}.clg-inv h1,.clg-inv dd{text-align:left}}
@media print{@page{size:A4;margin:16mm}body{background:#fff!important}.clg-inv{margin:0;padding:0;max-width:none;box-shadow:none;border-radius:0}.clg-inv .pr{display:none}.clg-inv tr{break-inside:avoid}.clg-inv *{color:#000!important}}`,
js:`(function(){
var w=document.querySelector('[data-inv]');if(!w)return;w.querySelector('.pr').addEventListener('click',function(){window.print();});
})();`});

R({c:'print', n:'Print-Friendly Article', d:'An article with dedicated print styles: hides nav and share bar, prints link URLs after links, uses serif type and avoids orphaned headings.', l:'Easy', s:'.clg-part', p:'full', tags:['article','print','typography'],
h:`<div class="clg-part" data-part>
  <nav class="no-print"><a href="#">← Blog</a><button type="button">🖨 Print article</button></nav>
  <article>
    <p class="kick">Guides · 6 min read</p>
    <h1>How to write a landing page that converts</h1>
    <p class="by">By Maya Singh · <time datetime="2026-12-09">December 9, 2026</time></p>
    <p>Most landing pages fail for one reason: they try to say everything. A great page makes <a href="https://example.com/one-promise">one promise</a> and proves it.</p>
    <h2>1. Lead with the outcome</h2>
    <p>Your headline should describe what life looks like after someone says yes. Features come later.</p>
    <h2>2. Show, then tell</h2>
    <p>Screenshots, short demos and real numbers do more than adjectives. See our <a href="https://example.com/examples">example gallery</a>.</p>
    <blockquote>"Clarity beats cleverness every single time."</blockquote>
  </article>
</div>`,
css:`.clg-part{max-width:680px;margin:0 auto;padding:28px 20px;font:17px/1.7 Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-part nav{display:flex;justify-content:space-between;align-items:center;margin-bottom:24px}.clg-part nav a{color:#92999F;text-decoration:none;font-size:14px}
.clg-part nav button{padding:8px 14px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.clg-part .kick{margin:0;color:#B9F36B;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.clg-part h1{margin:8px 0;font:700 clamp(28px,4.5vw,40px)/1.15 "Space Grotesk",sans-serif}.clg-part .by{margin:0 0 24px;color:#92999F;font-size:14px}
.clg-part h2{margin:28px 0 8px;font:700 22px "Space Grotesk",sans-serif}.clg-part p{margin:0 0 16px;color:#D4D8DB}
.clg-part a{color:#B9F36B}.clg-part blockquote{margin:24px 0;padding-left:18px;border-left:3px solid #A78BFA;font-style:italic;color:#F5F5F0}
.clg-part :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media print{.clg-part{max-width:none;padding:0;font:12pt/1.55 Georgia,"Times New Roman",serif;color:#000}.clg-part .no-print{display:none!important}
.clg-part p,.clg-part blockquote,.clg-part .by{color:#000!important}.clg-part .kick{color:#555!important}.clg-part h1,.clg-part h2{font-family:Georgia,serif;color:#000;break-after:avoid}
.clg-part a{color:#000;text-decoration:underline}.clg-part a[href^="http"]::after{content:" (" attr(href) ")";font-size:9pt;color:#555}.clg-part blockquote{border-color:#000;break-inside:avoid}.clg-part p{orphans:3;widows:3}}`,
js:`(function(){
var w=document.querySelector('[data-part]');if(!w)return;w.querySelector('nav button').addEventListener('click',function(){window.print();});
})();`});

R({c:'print', n:'Printable Certificate', d:'A landscape certificate of completion with an ornamental border, seal, signature lines and a print button. Fills the page when printed.', l:'Medium', s:'.clg-cert', p:'full', tags:['certificate','print','award'],
h:`<div class="clg-cert" data-cert>
  <article>
    <p class="org">◆ CODELY ACADEMY</p>
    <h1>Certificate of Completion</h1>
    <p class="pre">This certifies that</p>
    <p class="name" contenteditable="true" spellcheck="false" aria-label="Recipient name (editable)">Jamie Rivera</p>
    <p class="for">has successfully completed <b>Landing Page Foundations</b>, a 12-lesson course on layout, copy and conversion.</p>
    <div class="row"><div class="sig"><span>Maya Singh</span><small>Lead Instructor</small></div><div class="seal" aria-hidden="true">★</div><div class="sig"><span>December 9, 2026</span><small>Date</small></div></div>
  </article>
  <button type="button">🖨 Print certificate</button>
</div>`,
css:`.clg-cert{display:grid;justify-items:center;gap:16px;padding:24px 12px;font-family:Inter,system-ui,sans-serif}
.clg-cert article{position:relative;box-sizing:border-box;width:min(820px,100%);aspect-ratio:1.414;padding:6% 8%;background:#FFFDF7;color:#151719;text-align:center;display:grid;align-content:center;gap:2%;border:12px solid #151719;outline:2px solid #B9A46B;outline-offset:-24px;box-shadow:0 20px 60px rgba(0,0,0,.4)}
.clg-cert .org{margin:0;color:#8A7A4A;font-weight:800;letter-spacing:.3em;font-size:clamp(9px,1.4vw,13px)}
.clg-cert h1{margin:0;font:700 clamp(22px,4.4vw,44px) Georgia,"Times New Roman",serif}
.clg-cert .pre{margin:0;color:#5A6168;font-style:italic;font-size:clamp(11px,1.6vw,15px)}
.clg-cert .name{margin:0;padding:0 10%;font:italic 700 clamp(26px,5.4vw,54px) Georgia,serif;color:#151719;border-bottom:1px solid #B9A46B;outline:none}
.clg-cert .name:focus-visible{background:rgba(185,243,107,.25)}
.clg-cert .for{margin:0 auto;max-width:80%;color:#3A4046;font-size:clamp(11px,1.6vw,15px);line-height:1.5}
.clg-cert .row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:4%}
.clg-cert .sig{width:30%;border-top:1px solid #151719;padding-top:6px;font-size:clamp(10px,1.4vw,14px)}.clg-cert .sig span{display:block;font:italic 600 1.1em Georgia,serif}.clg-cert .sig small{color:#5A6168}
.clg-cert .seal{display:grid;place-items:center;width:clamp(50px,10vw,90px);aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,#D8C27A,#A88E3F);color:#FFFDF7;font-size:clamp(20px,4vw,38px);box-shadow:0 0 0 4px #FFFDF7,0 0 0 6px #A88E3F}
.clg-cert button{padding:11px 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}.clg-cert button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media print{@page{size:A4 landscape;margin:0}.clg-cert{padding:0}.clg-cert button{display:none}.clg-cert article{width:100vw;height:100vh;aspect-ratio:auto;box-shadow:none;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
@media(max-width:480px){.clg-cert{max-width:100%}.clg-cert,.clg-cert *{box-sizing:border-box}.clg-cert{grid-template-columns:1fr}.clg-cert article{max-width:100%;min-width:0}}`,
js:`(function(){
var w=document.querySelector('[data-cert]');if(!w)return;w.querySelector('button').addEventListener('click',function(){window.print();});
})();`});

R({c:'print', n:'Printable Resume Layout', d:'A two-column résumé that reads well on screen and prints to a single A4/Letter page with compact print spacing.', l:'Medium', s:'.clg-cv', p:'full', tags:['resume','cv','print'],
h:`<article class="clg-cv">
  <header><h1>Jamie Rivera</h1><p class="role">Product Designer</p><p class="ct">jamie@studio.co · +44 1234 567 890 · Brighton, UK · jamie.design</p></header>
  <div class="cols">
    <aside>
      <h2>Skills</h2><ul class="tags"><li>UI/UX</li><li>Figma</li><li>Design systems</li><li>HTML/CSS</li><li>Prototyping</li><li>User research</li></ul>
      <h2>Education</h2><p><b>BA Interaction Design</b><br>University of Brighton · 2016</p>
      <h2>Languages</h2><p>English (native)<br>Spanish (fluent)</p>
    </aside>
    <main>
      <h2>Experience</h2>
      <section><h3>Senior Product Designer · Brightloop</h3><p class="d">2022 – present</p><ul><li>Led redesign of onboarding, lifting activation by 27%.</li><li>Built a 140-component design system used by 4 squads.</li></ul></section>
      <section><h3>Product Designer · Studio Co</h3><p class="d">2018 – 2022</p><ul><li>Shipped 60+ client landing pages and funnels.</li><li>Ran weekly usability tests with real customers.</li></ul></section>
      <h2>Profile</h2><p>Designer who codes. I turn fuzzy goals into clear, accessible interfaces and love working closely with engineers.</p>
    </main>
  </div>
</article>`,
css:`.clg-cv{max-width:820px;margin:24px auto;padding:44px;box-sizing:border-box;background:#fff;color:#151719;font:14px/1.5 Inter,system-ui,sans-serif;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,.35)}
.clg-cv header{padding-bottom:18px;border-bottom:3px solid #151719}
.clg-cv h1{margin:0;font:700 36px "Space Grotesk",sans-serif;letter-spacing:-.02em}.clg-cv .role{margin:2px 0 6px;color:#6B5BD6;font-weight:700}.clg-cv .ct{margin:0;color:#5A6168;font-size:13px}
.clg-cv .cols{display:grid;grid-template-columns:200px 1fr;gap:32px;margin-top:22px}
.clg-cv h2{margin:0 0 8px;font:700 12px Inter,sans-serif;text-transform:uppercase;letter-spacing:.12em;color:#5A6168}
.clg-cv aside h2:not(:first-child),.clg-cv main h2:not(:first-child){margin-top:20px}
.clg-cv .tags{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}.clg-cv .tags li{padding:3px 8px;border-radius:6px;background:#EEF9DD;font-size:12px;font-weight:600}
.clg-cv p{margin:0}.clg-cv h3{margin:0;font:700 15px "Space Grotesk",sans-serif}.clg-cv .d{color:#5A6168;font-size:12px}
.clg-cv section{margin-bottom:14px}.clg-cv main ul{margin:6px 0 0;padding-left:18px}
@media (max-width:640px){.clg-cv{padding:22px}.clg-cv .cols{grid-template-columns:1fr}}
@media print{@page{size:A4;margin:14mm}.clg-cv{margin:0;padding:0;max-width:none;box-shadow:none;border-radius:0;font-size:10.5pt}.clg-cv .cols{grid-template-columns:170px 1fr}.clg-cv section{break-inside:avoid}.clg-cv .tags li{-webkit-print-color-adjust:exact;print-color-adjust:exact}}`,
js:``});

R({c:'print', n:'Printable Checklist', d:'A tickable checklist that saves progress in the browser and prints as a tidy paper checklist with empty boxes and a notes area.', l:'Easy', s:'.clg-pcl', p:'center', tags:['checklist','print','launch'],
h:`<article class="clg-pcl" data-pcl>
  <header><h1>Website launch checklist</h1><button type="button">🖨 Print</button></header>
  <ul>
    <li><label><input type="checkbox"> Test every form and thank-you page</label></li>
    <li><label><input type="checkbox"> Add favicon and social share image</label></li>
    <li><label><input type="checkbox"> Check pages on a real phone</label></li>
    <li><label><input type="checkbox"> Set page titles and meta descriptions</label></li>
    <li><label><input type="checkbox"> Connect analytics and cookie consent</label></li>
    <li><label><input type="checkbox"> Run an accessibility check</label></li>
    <li><label><input type="checkbox"> Set up 404 page and redirects</label></li>
  </ul>
  <div class="notes"><b>Notes</b></div>
</article>`,
css:`.clg-pcl{box-sizing:border-box;width:min(480px,100%);padding:24px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-pcl header{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}.clg-pcl h1{margin:0;font:700 20px "Space Grotesk",sans-serif}
.clg-pcl header button{padding:8px 12px;border-radius:9px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.clg-pcl ul{list-style:none;margin:0;padding:0}.clg-pcl li{padding:10px 0;border-bottom:1px dashed #343A3F}
.clg-pcl label{display:flex;gap:12px;align-items:center;cursor:pointer}.clg-pcl input{width:20px;height:20px;accent-color:#B9F36B}
.clg-pcl input:checked+*,.clg-pcl label:has(input:checked){color:#92999F;text-decoration:line-through}
.clg-pcl .notes{margin-top:18px;height:90px;padding:10px;border-radius:10px;background:repeating-linear-gradient(transparent 0 27px,#343A3F 27px 28px);color:#92999F;font-size:13px}
.clg-pcl :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media print{.clg-pcl{width:auto;border:0;background:#fff;color:#000;padding:0}.clg-pcl header button{display:none}.clg-pcl label{color:#000!important;text-decoration:none!important}
.clg-pcl input{appearance:none;width:14pt;height:14pt;border:1.5pt solid #000;border-radius:2pt}.clg-pcl input:checked{background:#000}.clg-pcl li{border-color:#999}
.clg-pcl .notes{height:200px;background:repeating-linear-gradient(#fff 0 27px,#bbb 27px 28px);color:#000;-webkit-print-color-adjust:exact;print-color-adjust:exact}}`,
js:`(function(){
var w=document.querySelector('[data-pcl]');if(!w)return;var KEY='clg-pcl',boxes=w.querySelectorAll('input');
try{var s=JSON.parse(localStorage.getItem(KEY)||'[]');boxes.forEach(function(b,i){b.checked=!!s[i]});}catch(e){}
w.addEventListener('change',function(){try{localStorage.setItem(KEY,JSON.stringify(Array.prototype.map.call(boxes,function(b){return b.checked})))}catch(e){}});
w.querySelector('header button').addEventListener('click',function(){window.print();});
})();`});

/* ================= BLOG & ARTICLES ================= */
R({c:'blog', n:'Blog Post Card Grid', d:'Article cards with cover gradients, category tag, title, excerpt, author avatar, date and reading time. Whole card is clickable.', l:'Easy', s:'.clg-bgrid', p:'full', tags:['blog','cards','grid'],
h:`<section class="clg-bgrid">
  <h2>Latest articles</h2>
  <div class="grid">
    <article><div class="cv" style="--g:linear-gradient(135deg,#B9F36B,#5EE7F5)"></div><span class="tag">Design</span><h3><a href="#">7 hero section patterns that still work in 2027</a></h3><p>What top landing pages have in common, with copy-paste examples.</p><footer><span class="av">MS</span>Maya Singh · <time datetime="2026-12-08">Dec 8</time> · 6 min</footer></article>
    <article><div class="cv" style="--g:linear-gradient(135deg,#A78BFA,#FF9FD2)"></div><span class="tag">Code</span><h3><a href="#">CSS container queries, explained with cards</a></h3><p>Stop guessing breakpoints. Let components respond to their own space.</p><footer><span class="av" style="background:#A78BFA">LK</span>Leo Kim · <time datetime="2026-12-04">Dec 4</time> · 8 min</footer></article>
    <article><div class="cv" style="--g:linear-gradient(135deg,#F5C76B,#FF7777)"></div><span class="tag">Growth</span><h3><a href="#">The checkout tweaks that lifted our sales 18%</a></h3><p>Small changes, big wins: a teardown of four A/B tests.</p><footer><span class="av" style="background:#F5C76B">AO</span>Ana Ortiz · <time datetime="2026-11-29">Nov 29</time> · 5 min</footer></article>
  </div>
</section>`,
css:`.clg-bgrid{max-width:1040px;margin:0 auto;padding:44px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-bgrid h2{margin:0 0 20px;font:700 30px "Space Grotesk",sans-serif}
.clg-bgrid .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:20px}
.clg-bgrid article{position:relative;display:flex;flex-direction:column;gap:8px;padding:12px 12px 16px;border-radius:20px;background:#22272B;border:1px solid #343A3F;transition:transform .25s,border-color .25s}
.clg-bgrid article:hover{transform:translateY(-4px);border-color:#4A5257}
.clg-bgrid .cv{aspect-ratio:16/9;border-radius:14px;background:var(--g);margin-bottom:6px}
.clg-bgrid .tag{align-self:flex-start;margin:0 4px;padding:3px 10px;border-radius:999px;background:rgba(185,243,107,.12);color:#B9F36B;font-size:12px;font-weight:700}
.clg-bgrid h3{margin:0 4px;font:700 19px/1.3 "Space Grotesk",sans-serif}
.clg-bgrid h3 a{color:inherit;text-decoration:none}.clg-bgrid h3 a::after{content:"";position:absolute;inset:0}
.clg-bgrid h3 a:focus-visible{outline:none}.clg-bgrid article:focus-within{outline:2px solid #A78BFA;outline-offset:3px}
.clg-bgrid p{margin:0 4px;color:#92999F;line-height:1.5;flex:1}
.clg-bgrid footer{display:flex;align-items:center;gap:8px;margin:6px 4px 0;color:#92999F;font-size:13px}
.clg-bgrid .av{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#B9F36B;color:#151719;font-size:10px;font-weight:800}
@media (prefers-reduced-motion:reduce){.clg-bgrid article{transition:none}}`,
js:``});

R({c:'blog', n:'Featured Article Hero with Sidebar', d:'A magazine-style top section: one big featured story on the left, a numbered "Trending" list on the right.', l:'Easy', s:'.clg-feat', p:'full', tags:['blog','magazine','featured'],
h:`<section class="clg-feat">
  <article class="big"><div class="cv" aria-hidden="true"></div><div class="tx"><span class="tag">Featured</span><h2><a href="#">Why the best websites feel calm</a></h2><p>Whitespace, rhythm and restraint: a field guide to interfaces that don't shout.</p><small>By Maya Singh · 9 min read</small></div></article>
  <aside><h3>Trending</h3><ol>
    <li><a href="#">The 5-second test for your headline</a><small>3 min</small></li>
    <li><a href="#">Dark mode colour palettes that pass WCAG</a><small>6 min</small></li>
    <li><a href="#">Micro-interactions people actually notice</a><small>4 min</small></li>
    <li><a href="#">Pricing pages: anchor, compare, decide</a><small>7 min</small></li>
  </ol></aside>
</section>`,
css:`.clg-feat{display:grid;grid-template-columns:1.6fr 1fr;gap:24px;max-width:1040px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-feat .big{position:relative;display:flex;align-items:flex-end;min-height:400px;border-radius:24px;overflow:hidden}
.clg-feat .cv{position:absolute;inset:0;background:radial-gradient(circle at 70% 30%,#A78BFA,transparent 55%),radial-gradient(circle at 20% 80%,#B9F36B,transparent 50%),#22272B;transition:transform .6s}
.clg-feat .big:hover .cv{transform:scale(1.04)}
.clg-feat .tx{position:relative;padding:28px;background:linear-gradient(transparent,rgba(21,23,25,.92) 40%)}
.clg-feat .tag{padding:4px 10px;border-radius:999px;background:#B9F36B;color:#151719;font-size:12px;font-weight:800}
.clg-feat h2{margin:12px 0 6px;font:700 clamp(26px,3.6vw,38px)/1.15 "Space Grotesk",sans-serif}.clg-feat h2 a{color:inherit;text-decoration:none}
.clg-feat h2 a::after{content:"";position:absolute;inset:0}.clg-feat .big:focus-within{outline:2px solid #A78BFA;outline-offset:3px}.clg-feat h2 a:focus-visible{outline:none}
.clg-feat .tx p{margin:0 0 8px;color:#C9CED2}.clg-feat .tx small{color:#92999F}
.clg-feat aside h3{margin:0 0 12px;font:700 13px Inter,sans-serif;text-transform:uppercase;letter-spacing:.1em;color:#92999F}
.clg-feat ol{list-style:none;margin:0;padding:0;counter-reset:t}
.clg-feat li{counter-increment:t;display:grid;grid-template-columns:44px 1fr;gap:2px 0;padding:14px 0;border-bottom:1px solid #343A3F}
.clg-feat li::before{content:"0" counter(t);grid-row:span 2;font:700 24px "Space Grotesk",sans-serif;color:#343A3F}
.clg-feat li a{color:#F5F5F0;font-weight:600;text-decoration:none;line-height:1.35}.clg-feat li a:hover{color:#B9F36B}.clg-feat li small{color:#92999F}
.clg-feat li a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:760px){.clg-feat{grid-template-columns:1fr}.clg-feat .big{min-height:320px}}
@media (prefers-reduced-motion:reduce){.clg-feat .cv{transition:none}}`,
js:``});

R({c:'blog', n:'Long-Form Article Layout', d:'A complete article page: reading-progress bar, sticky table of contents that highlights the current section, and comfy measure.', l:'Advanced', s:'.clg-long', p:'full', tags:['article','toc','reading-progress'],
h:`<div class="clg-long" data-long>
  <div class="prog" aria-hidden="true"><i></i></div>
  <aside><nav aria-label="On this page"><b>On this page</b><a href="#clg-l1">Why speed matters</a><a href="#clg-l2">Measure first</a><a href="#clg-l3">Quick wins</a><a href="#clg-l4">Keep it fast</a></nav></aside>
  <article>
    <h1>A practical guide to fast websites</h1>
    <p class="meta">By Leo Kim · 10 min read</p>
    <h2 id="clg-l1">Why speed matters</h2><p>Every extra second of load time costs attention. Visitors decide in moments whether to stay, and slow pages feel broken even when they aren't.</p><p>Search engines also reward fast pages, so speed is both a UX and a growth lever.</p>
    <h2 id="clg-l2">Measure first</h2><p>Before you optimise, measure. Use your browser's performance panel and a field-data tool to find the real bottlenecks.</p><p>Look at the largest image, the biggest script and the slowest server response first.</p>
    <h2 id="clg-l3">Quick wins</h2><p>Compress images, lazy-load anything below the fold, and remove scripts you don't need. Fonts: preload one weight and use font-display: swap.</p><p>These changes alone often halve load time.</p>
    <h2 id="clg-l4">Keep it fast</h2><p>Set a performance budget and check it in every release. Speed is a habit, not a project.</p><p>Celebrate when pages get faster, and treat regressions like bugs.</p>
  </article>
</div>`,
css:`.clg-long{position:relative;display:grid;grid-template-columns:200px minmax(0,680px);gap:40px;justify-content:center;max-height:560px;overflow:auto;padding:0 20px 40px;font:17px/1.75 Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-long .prog{position:sticky;top:0;z-index:2;grid-column:1/-1;height:4px;margin:0 -20px;background:#22272B}.clg-long .prog i{display:block;height:100%;width:0;background:linear-gradient(90deg,#B9F36B,#A78BFA)}
.clg-long aside nav{position:sticky;top:30px;display:grid;gap:2px;margin-top:30px;font-size:14px}
.clg-long aside b{margin-bottom:8px;color:#92999F;font-size:11px;text-transform:uppercase;letter-spacing:.1em}
.clg-long aside a{padding:6px 10px;border-left:2px solid #343A3F;color:#92999F;text-decoration:none;transition:color .2s,border-color .2s}
.clg-long aside a[aria-current=true]{border-color:#B9F36B;color:#F5F5F0}
.clg-long h1{margin:30px 0 6px;font:700 clamp(30px,4.5vw,42px)/1.15 "Space Grotesk",sans-serif}.clg-long .meta{margin:0 0 20px;color:#92999F;font-size:14px}
.clg-long h2{margin:36px 0 8px;font:700 24px "Space Grotesk",sans-serif;scroll-margin-top:20px}.clg-long p{margin:0 0 16px;color:#D4D8DB}
.clg-long a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:760px){.clg-long{grid-template-columns:1fr}.clg-long aside{display:none}}
@media (prefers-reduced-motion:reduce){.clg-long,.clg-long *,.clg-long::before,.clg-long::after,.clg-long *::before,.clg-long *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-long]');if(!w)return;var bar=w.querySelector('.prog i'),links=w.querySelectorAll('aside a'),hs=w.querySelectorAll('article h2');
function upd(){var max=w.scrollHeight-w.clientHeight;bar.style.width=(max>0?w.scrollTop/max*100:0)+'%';var cur=hs[0];hs.forEach(function(h){if(h.offsetTop-w.scrollTop<120)cur=h;});
links.forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+cur.id)});}
w.addEventListener('scroll',upd,{passive:true});
links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var t=w.querySelector(a.getAttribute('href'));w.scrollTo({top:t.offsetTop-20,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});});upd();
})();`});

R({c:'blog', n:'Author Bio Box', d:'An end-of-article author card with avatar, name, role, short bio, follow buttons and a link to more posts.', l:'Easy', s:'.clg-author', p:'center', tags:['author','bio','profile'],
h:`<aside class="clg-author" aria-label="About the author">
  <span class="av" aria-hidden="true">MS</span>
  <div>
    <small>Written by</small>
    <h3>Maya Singh</h3>
    <p class="role">Head of Design at Codely</p>
    <p>Maya has designed landing pages for 200+ startups. She writes about clarity, conversion and calm interfaces.</p>
    <div class="acts"><a href="#" class="f">Follow</a><a href="#" aria-label="Maya on X">𝕏</a><a href="#" aria-label="Maya on LinkedIn">in</a><a href="#" class="more">More from Maya →</a></div>
  </div>
</aside>`,
css:`.clg-author{box-sizing:border-box;display:flex;gap:18px;width:min(600px,100%);padding:22px;border-radius:20px;background:linear-gradient(135deg,rgba(185,243,107,.08),rgba(167,139,250,.08)),#22272B;border:1px solid #343A3F;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-author .av{flex:none;display:grid;place-items:center;width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font:800 22px "Space Grotesk",sans-serif}
.clg-author small{color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.clg-author h3{margin:2px 0;font:700 20px "Space Grotesk",sans-serif}.clg-author .role{margin:0 0 8px;color:#B9F36B;font-size:14px}
.clg-author p{margin:0 0 12px;color:#C9CED2;line-height:1.55}
.clg-author .acts{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.clg-author .acts a{display:grid;place-items:center;min-width:34px;height:34px;padding:0 10px;box-sizing:border-box;border-radius:9px;border:1px solid #343A3F;color:#F5F5F0;font-weight:700;font-size:13px;text-decoration:none}
.clg-author .acts .f{background:#B9F36B;border-color:#B9F36B;color:#151719}.clg-author .acts .more{border:0;margin-left:auto;color:#B9F36B}
.clg-author a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:480px){.clg-author{flex-direction:column}}`,
js:``});

R({c:'blog', n:'Sticky Share Sidebar', d:'A vertical share rail beside an article with X, LinkedIn, Facebook, email and copy-link buttons (uses the Web Share API on mobile).', l:'Medium', s:'.clg-share', p:'full', tags:['share','social','sticky'],
h:`<div class="clg-share" data-share>
  <ul class="rail" aria-label="Share this article">
    <li><button type="button" data-n="native" class="nat" hidden aria-label="Share">⤴</button></li>
    <li><a data-n="x" href="#" target="_blank" rel="noopener" aria-label="Share on X">𝕏</a></li>
    <li><a data-n="li" href="#" target="_blank" rel="noopener" aria-label="Share on LinkedIn">in</a></li>
    <li><a data-n="fb" href="#" target="_blank" rel="noopener" aria-label="Share on Facebook">f</a></li>
    <li><a data-n="mail" href="#" aria-label="Share by email">✉</a></li>
    <li><button type="button" data-n="copy" aria-label="Copy link">🔗</button></li>
  </ul>
  <article><h1>How we cut our page weight by 60%</h1><p>Our homepage used to ship 4 MB. Here's the step-by-step story of how we got it under 1.5 MB without losing any of the polish.</p><p>It started with a simple audit…</p><p class="st" role="status"></p></article>
</div>`,
css:`.clg-share{display:grid;grid-template-columns:56px minmax(0,620px);gap:24px;justify-content:center;padding:40px 20px;font:16px/1.7 Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-share .rail{position:sticky;top:20px;align-self:start;list-style:none;margin:0;padding:6px;display:grid;gap:6px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clg-share .rail a,.clg-share .rail button{display:grid;place-items:center;width:42px;height:42px;border:0;border-radius:11px;background:none;color:#F5F5F0;font:800 16px Inter,sans-serif;text-decoration:none;cursor:pointer;transition:background .2s,color .2s}
.clg-share .rail a:hover,.clg-share .rail button:hover{background:#B9F36B;color:#151719}
.clg-share .rail [hidden]{display:none}
.clg-share h1{margin:0 0 12px;font:700 32px/1.2 "Space Grotesk",sans-serif}.clg-share p{margin:0 0 14px;color:#C9CED2}
.clg-share .st{color:#B9F36B;font-size:14px;min-height:1em}
.clg-share :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:640px){.clg-share{grid-template-columns:1fr}.clg-share .rail{position:static;display:flex;justify-content:center;order:2}}
@media (prefers-reduced-motion:reduce){.clg-share,.clg-share *,.clg-share::before,.clg-share::after,.clg-share *::before,.clg-share *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-share]');if(!w)return;var url=encodeURIComponent(location.href),title=encodeURIComponent(w.querySelector('h1').textContent);
var L={x:'https://twitter.com/intent/tweet?url='+url+'&text='+title,li:'https://www.linkedin.com/sharing/share-offsite/?url='+url,fb:'https://www.facebook.com/sharer/sharer.php?u='+url,mail:'mailto:?subject='+title+'&body='+url};
w.querySelectorAll('a[data-n]').forEach(function(a){a.href=L[a.dataset.n];});
var nat=w.querySelector('.nat');if(navigator.share){nat.hidden=false;nat.addEventListener('click',function(){navigator.share({title:decodeURIComponent(title),url:location.href}).catch(function(){});});}
w.querySelector('[data-n=copy]').addEventListener('click',function(){if(navigator.clipboard)navigator.clipboard.writeText(location.href);w.querySelector('.st').textContent='Link copied to clipboard.';});
})();`});

R({c:'blog', n:'Drop Cap and Pull Quote Typography', d:'Editorial body text with a large decorative drop cap, a full-width pull quote with oversized quote marks and a figure with caption.', l:'Easy', s:'.clg-edit', p:'full', tags:['typography','editorial','drop-cap'],
h:`<article class="clg-edit">
  <p class="first">Good typography is invisible. You only notice it when it's missing: when lines run too long, when headings crowd the text, when every paragraph looks the same. The fix is rarely a new font. It's rhythm, contrast and space.</p>
  <figure class="pq"><blockquote>Typography is what language looks like.</blockquote><figcaption>Ellen Lupton</figcaption></figure>
  <p>Start with a comfortable measure of 60 to 75 characters per line. Give paragraphs room to breathe with a line height near 1.6. Then add one or two moments of drama, like the drop cap above, to pull readers in.</p>
  <figure class="img"><div class="ph" aria-hidden="true"></div><figcaption>Fig. 1: Same text, three line lengths. The middle one is easiest to read.</figcaption></figure>
</article>`,
css:`.clg-edit{max-width:660px;margin:0 auto;padding:44px 20px;font:18px/1.75 Georgia,"Times New Roman",serif;color:#E4E6E2}
.clg-edit p{margin:0 0 20px}
.clg-edit .first::first-letter{float:left;margin:8px 12px 0 0;font:700 84px/.8 "Space Grotesk",sans-serif;color:#B9F36B;background:linear-gradient(135deg,#B9F36B,#A78BFA);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.clg-edit .pq{position:relative;margin:40px 0;padding:28px 0;border-top:2px solid #B9F36B;border-bottom:2px solid #343A3F;text-align:center}
.clg-edit .pq::before{content:"\\201C";position:absolute;left:50%;top:-34px;transform:translateX(-50%);padding:0 14px;background:#151719;font:700 70px/1 Georgia,serif;color:#B9F36B}
.clg-edit blockquote{margin:0;font:italic 700 clamp(24px,3.6vw,32px)/1.3 Georgia,serif;color:#F5F5F0}
.clg-edit figcaption{margin-top:10px;color:#92999F;font:500 14px Inter,sans-serif}
.clg-edit .pq figcaption::before{content:"— "}
.clg-edit .ph{aspect-ratio:16/8;border-radius:14px;background:repeating-linear-gradient(transparent 0 18px,rgba(245,245,240,.08) 18px 22px),linear-gradient(135deg,#22272B,#2B3136)}`,
js:``});

R({c:'blog', n:'Related Posts Row', d:'"Keep reading" row of three compact cards with thumbnail, title and read time, shown at the end of an article.', l:'Easy', s:'.clg-related', p:'full', tags:['related','recommendations','blog'],
h:`<section class="clg-related" aria-labelledby="clg-rel-h">
  <header><h2 id="clg-rel-h">Keep reading</h2><a href="#">All articles →</a></header>
  <ul>
    <li><a href="#"><span class="th" style="--g:linear-gradient(135deg,#B9F36B,#5EE7F5)"></span><span><b>Designing calm dashboards</b><small>Design · 5 min</small></span></a></li>
    <li><a href="#"><span class="th" style="--g:linear-gradient(135deg,#A78BFA,#FF9FD2)"></span><span><b>Microcopy that reduces support tickets</b><small>Writing · 4 min</small></span></a></li>
    <li><a href="#"><span class="th" style="--g:linear-gradient(135deg,#F5C76B,#FF7777)"></span><span><b>When to use a modal (and when not to)</b><small>UX · 6 min</small></span></a></li>
  </ul>
</section>`,
css:`.clg-related{max-width:1000px;margin:0 auto;padding:36px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-related header{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:16px}.clg-related h2{margin:0;font:700 24px "Space Grotesk",sans-serif}.clg-related header a{color:#B9F36B;font-weight:600;font-size:14px}
.clg-related ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.clg-related li a{display:flex;gap:12px;align-items:center;padding:10px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:inherit;text-decoration:none;transition:border-color .2s}
.clg-related li a:hover{border-color:#B9F36B}.clg-related .th{flex:none;width:76px;height:76px;border-radius:12px;background:var(--g)}
.clg-related b{display:block;line-height:1.35}.clg-related small{color:#92999F;font-size:12px}
.clg-related a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:820px){.clg-related ul{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clg-related,.clg-related *,.clg-related::before,.clg-related::after,.clg-related *::before,.clg-related *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

R({c:'blog', n:'Blog Category Filter Tabs', d:'Category tabs above a post list that filter instantly, update the URL hash and show a post count per category.', l:'Medium', s:'.clg-bcat', p:'full', tags:['filter','categories','tabs'],
h:`<section class="clg-bcat" data-bcat>
  <div class="tabs" role="tablist" aria-label="Categories"></div>
  <ul class="posts">
    <li data-c="design"><span>Design</span><a href="#">Spacing systems that scale</a><time>Dec 8</time></li>
    <li data-c="code"><span>Code</span><a href="#">Writing CSS you won't hate in a year</a><time>Dec 6</time></li>
    <li data-c="growth"><span>Growth</span><a href="#">Email capture without the annoyance</a><time>Dec 3</time></li>
    <li data-c="design"><span>Design</span><a href="#">Picking an accent colour that works in dark mode</a><time>Nov 30</time></li>
    <li data-c="code"><span>Code</span><a href="#">A no-build approach to components</a><time>Nov 27</time></li>
    <li data-c="design"><span>Design</span><a href="#">Icons: outline, filled or duotone?</a><time>Nov 22</time></li>
  </ul>
</section>`,
css:`.clg-bcat{max-width:760px;margin:0 auto;padding:36px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-bcat .tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:18px}
.clg-bcat .tabs button{display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1px solid #343A3F;background:none;color:#92999F;font:600 13px Inter,sans-serif;cursor:pointer}
.clg-bcat .tabs i{font-style:normal;padding:1px 7px;border-radius:999px;background:#2B3136;font-size:11px}
.clg-bcat .tabs [aria-selected=true]{background:#F5F5F0;border-color:#F5F5F0;color:#151719}.clg-bcat .tabs [aria-selected=true] i{background:#151719;color:#F5F5F0}
.clg-bcat .posts{list-style:none;margin:0;padding:0}
.clg-bcat .posts li{display:grid;grid-template-columns:90px 1fr auto;align-items:center;gap:14px;padding:16px 4px;border-bottom:1px solid #343A3F;animation:clg-bc .3s ease}
.clg-bcat .posts span{color:#A78BFA;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.clg-bcat .posts a{color:#F5F5F0;font-weight:600;text-decoration:none}.clg-bcat .posts a:hover{color:#B9F36B}.clg-bcat time{color:#92999F;font-size:13px}
.clg-bcat :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clg-bc{from{opacity:0;transform:translateY(4px)}}
@media (max-width:540px){.clg-bcat .posts li{grid-template-columns:1fr auto}.clg-bcat .posts span{grid-column:1/-1}}
@media (prefers-reduced-motion:reduce){.clg-bcat .posts li{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-bcat]');if(!w)return;var tabs=w.querySelector('.tabs'),items=w.querySelectorAll('.posts li'),cats={all:items.length};
items.forEach(function(li){cats[li.dataset.c]=(cats[li.dataset.c]||0)+1;});
Object.keys(cats).forEach(function(c){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.c=c;b.innerHTML=(c==='all'?'All':c.charAt(0).toUpperCase()+c.slice(1))+' <i>'+cats[c]+'</i>';b.addEventListener('click',function(){sel(c,true)});tabs.appendChild(b);});
function sel(c,push){tabs.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-selected',b.dataset.c===c)});items.forEach(function(li){li.hidden=c!=='all'&&li.dataset.c!==c;});if(push&&history.replaceState)history.replaceState(null,'','#cat-'+c);}
var h=(location.hash.match(/^#cat-(\\w+)/)||[])[1];sel(cats[h]?h:'all');
})();`});

R({c:'blog', n:'Inline Newsletter Signup Card', d:'A mid-article newsletter card with an envelope icon, subscriber count social proof and an inline email form with success state.', l:'Easy', s:'.clg-news', p:'center', tags:['newsletter','email','inline'],
h:`<aside class="clg-news" data-news aria-labelledby="clg-nw-h">
  <div class="ic" aria-hidden="true">✉</div>
  <div class="tx">
    <h3 id="clg-nw-h">Enjoying this article?</h3>
    <p>Get one practical design tip every Tuesday. Join <b>12,400+</b> designers and builders.</p>
    <form><label for="clg-nw-e" class="sr">Email address</label><input id="clg-nw-e" type="email" required autocomplete="email" placeholder="you@email.com"><button type="submit">Subscribe</button></form>
    <small>No spam. Unsubscribe in one click.</small>
    <p class="ok" role="status"></p>
  </div>
</aside>`,
css:`.clg-news{box-sizing:border-box;display:flex;gap:18px;width:min(620px,100%);padding:24px;border-radius:20px;border:1px solid #343A3F;background:radial-gradient(circle at 100% 0,rgba(167,139,250,.18),transparent 50%),#22272B;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-news .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clg-news .ic{flex:none;display:grid;place-items:center;width:52px;height:52px;border-radius:14px;background:#B9F36B;color:#151719;font-size:24px}
.clg-news h3{margin:0 0 4px;font:700 20px "Space Grotesk",sans-serif}.clg-news p{margin:0 0 14px;color:#C9CED2}.clg-news p b{color:#B9F36B}
.clg-news form{display:flex;gap:8px}.clg-news input{flex:1;min-width:0;padding:12px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clg-news button{padding:0 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clg-news small{display:block;margin-top:8px;color:#92999F;font-size:12px}.clg-news .ok{margin:6px 0 0;color:#B9F36B;font-weight:600}
.clg-news :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:520px){.clg-news{flex-direction:column}.clg-news form{flex-direction:column}.clg-news button{padding:12px}}`,
js:`(function(){
var w=document.querySelector('[data-news]');if(!w)return;var f=w.querySelector('form');
f.addEventListener('submit',function(e){e.preventDefault();w.querySelector('.ok').textContent='🎉 You are in! Check '+f.querySelector('input').value+' to confirm.';f.hidden=true;});
})();`});

R({c:'blog', n:'Article Footnotes with Popovers', d:'Numbered footnote markers that show the note in a popover on hover or focus, with a full notes list at the bottom and back-links.', l:'Medium', s:'.clg-fn', p:'center', tags:['footnotes','references','popover'],
h:`<article class="clg-fn" data-fn>
  <p>The first website went live in 1991<sup><a href="#clg-fn1" id="clg-fr1" aria-describedby="clg-fn-l">1</a></sup>, and the first banner ad followed in 1994<sup><a href="#clg-fn2" id="clg-fr2" aria-describedby="clg-fn-l">2</a></sup>. Today, more than half of all web traffic comes from phones<sup><a href="#clg-fn3" id="clg-fr3" aria-describedby="clg-fn-l">3</a></sup>.</p>
  <div class="pop" role="tooltip" hidden></div>
  <h2 id="clg-fn-l">Notes</h2>
  <ol>
    <li id="clg-fn1">Tim Berners-Lee published the first page at CERN in August 1991. <a href="#clg-fr1" aria-label="Back to reference 1">↩</a></li>
    <li id="clg-fn2">It appeared on HotWired in October 1994 and had a click-through rate of about 44%. <a href="#clg-fr2" aria-label="Back to reference 2">↩</a></li>
    <li id="clg-fn3">Mobile overtook desktop in global traffic share in late 2016. <a href="#clg-fr3" aria-label="Back to reference 3">↩</a></li>
  </ol>
</article>`,
css:`.clg-fn{position:relative;box-sizing:border-box;width:min(560px,100%);font:17px/1.7 Inter,system-ui,sans-serif;color:#E4E6E2}
.clg-fn p{margin:0 0 24px}
.clg-fn sup a{display:inline-grid;place-items:center;min-width:18px;height:18px;margin-left:2px;border-radius:5px;background:rgba(185,243,107,.15);color:#B9F36B;font:700 11px Inter,sans-serif;text-decoration:none;vertical-align:super}
.clg-fn sup a:hover,.clg-fn sup a:focus-visible{background:#B9F36B;color:#151719;outline:none}
.clg-fn .pop{position:absolute;z-index:3;width:260px;padding:12px 14px;border-radius:12px;background:#2B3136;border:1px solid #343A3F;color:#F5F5F0;font-size:14px;line-height:1.5;box-shadow:0 14px 30px rgba(0,0,0,.45)}
.clg-fn h2{margin:0 0 8px;padding-top:14px;border-top:1px solid #343A3F;font:700 13px Inter,sans-serif;text-transform:uppercase;letter-spacing:.1em;color:#92999F}
.clg-fn ol{margin:0;padding-left:20px;color:#92999F;font-size:14px}.clg-fn li{margin-bottom:6px}.clg-fn li:target{color:#F5F5F0}
.clg-fn li a{color:#B9F36B;text-decoration:none}.clg-fn li a:focus-visible{outline:2px solid #A78BFA}`,
js:`(function(){
var w=document.querySelector('[data-fn]');if(!w)return;var pop=w.querySelector('.pop');
function show(a){var li=w.querySelector(a.getAttribute('href'));pop.textContent=li.firstChild.textContent.trim();pop.hidden=false;var l=a.offsetLeft-120;pop.style.left=Math.max(0,Math.min(l,w.clientWidth-270))+'px';pop.style.top=(a.offsetTop+26)+'px';}
w.querySelectorAll('sup a').forEach(function(a){a.addEventListener('mouseenter',function(){show(a)});a.addEventListener('focus',function(){show(a)});a.addEventListener('mouseleave',function(){pop.hidden=true});a.addEventListener('blur',function(){pop.hidden=true});});
w.addEventListener('keydown',function(e){if(e.key==='Escape')pop.hidden=true;});
})();`});

R({c:'blog', n:'Code Snippet Block with Copy', d:'An article code block with a filename tab, language badge, line numbers, highlighted lines and a copy button with feedback.', l:'Easy', s:'.clg-code', p:'center', tags:['code','snippet','copy'],
h:`<figure class="clg-code" data-code>
  <figcaption><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="fn">button.css</span><span class="lang">CSS</span><button type="button">Copy</button></figcaption>
  <pre><code><span class="ln">.btn {</span><span class="ln">  padding: 12px 20px;</span><span class="ln hl">  background: #B9F36B;</span><span class="ln">  border-radius: 10px;</span><span class="ln hl">  transition: transform .2s ease;</span><span class="ln">}</span><span class="ln">.btn:hover { transform: translateY(-2px); }</span></code></pre>
</figure>`,
css:`.clg-code{box-sizing:border-box;width:min(560px,100%);margin:0;border-radius:16px;background:#0F1113;border:1px solid #343A3F;overflow:hidden;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clg-code figcaption{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#1B1E21;border-bottom:1px solid #343A3F}
.clg-code .dots{display:flex;gap:5px}.clg-code .dots i{width:10px;height:10px;border-radius:50%;background:#FF7777}.clg-code .dots i:nth-child(2){background:#F5C76B}.clg-code .dots i:nth-child(3){background:#B9F36B}
.clg-code .fn{flex:1;color:#C9CED2;font:13px "JetBrains Mono",monospace}
.clg-code .lang{padding:2px 8px;border-radius:6px;background:rgba(167,139,250,.15);color:#A78BFA;font-size:11px;font-weight:700}
.clg-code button{padding:5px 10px;border-radius:7px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:600 12px Inter,sans-serif;cursor:pointer}.clg-code button:focus-visible{outline:2px solid #A78BFA}
.clg-code pre{margin:0;padding:14px 0;overflow-x:auto;font:13.5px/1.7 "JetBrains Mono",monospace;counter-reset:ln}
.clg-code .ln{display:block;padding:0 16px 0 0;counter-increment:ln;white-space:pre}
.clg-code .ln::before{content:counter(ln);display:inline-block;width:32px;margin-right:16px;text-align:right;color:#4A5257;user-select:none}
.clg-code .hl{background:rgba(185,243,107,.08);box-shadow:inset 3px 0 #B9F36B}`,
js:`(function(){
var w=document.querySelector('[data-code]');if(!w)return;var b=w.querySelector('button');
b.addEventListener('click',function(){var t=Array.prototype.map.call(w.querySelectorAll('.ln'),function(l){return l.textContent}).join(String.fromCharCode(10));if(navigator.clipboard)navigator.clipboard.writeText(t);b.textContent='Copied ✓';setTimeout(function(){b.textContent='Copy'},1500);});
})();`});
