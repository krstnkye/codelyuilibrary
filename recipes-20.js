/* Codely — batch 4 (Dec 9 2026), file 3 of 4: page sections — heroes, features, bento, pricing, testimonials, FAQ, footers, rows, layouts, team, blog, stats.
   Conventions: class prefix clk-*, accent #B9F36B, violet #A78BFA, ink #151719, JS hooks use data-* attributes,
   JS wrapped in an IIFE, every animation has a prefers-reduced-motion fallback. Copy is placeholder: no invented customer numbers. */

/* ---------- HEROES ---------- */
R({c:'heroes', n:'Waitlist Hero with Live Position', d:'A pre-launch hero with an email field; after joining, the form swaps to a "You\'re on the list" confirmation with a referral link.', l:'Medium', s:'.clk-wait', p:'full', tags:['waitlist','prelaunch','email'],
h:`<section class="clk-wait">
  <span class="pill">Private beta · Spring 2027</span>
  <h1>The page builder that <em>writes itself</em></h1>
  <p>Join the waitlist for early access and founder pricing.</p>
  <form data-wait><label class="sr" for="clk-w-e">Email address</label><input id="clk-w-e" type="email" placeholder="you@company.com" autocomplete="email" required><button type="submit">Join waitlist</button></form>
  <div class="done" hidden role="status"><strong>You're on the list ✓</strong><span>Share your link to move up:</span><code>codely.app/r/<b data-ref>you</b></code></div>
</section>`,
css:`.clk-wait{display:grid;justify-items:center;gap:18px;padding:90px 20px;text-align:center;background:radial-gradient(ellipse at top,rgba(185,243,107,.12),transparent 60%),#151719;font:16px Inter,system-ui,sans-serif;color:#92999F}
.clk-wait .pill{padding:6px 14px;border-radius:999px;border:1px solid #343A3F;color:#F5F5F0;font-size:13px}
.clk-wait h1{margin:0;max-width:780px;color:#F5F5F0;font:800 clamp(34px,6vw,68px)/1.05 "Space Grotesk",Inter,sans-serif;letter-spacing:-.02em}
.clk-wait em{font-style:normal;background:linear-gradient(90deg,#B9F36B,#A78BFA);-webkit-background-clip:text;background-clip:text;color:transparent}
.clk-wait p{margin:0}
.clk-wait form{display:flex;gap:8px;width:min(460px,100%);padding:6px;border-radius:14px;background:#22272B;border:1px solid #343A3F;box-sizing:border-box}
.clk-wait input{flex:1;min-width:0;border:0;background:none;color:#F5F5F0;font:inherit;padding:0 12px}.clk-wait input:focus{outline:none}
.clk-wait form:focus-within{border-color:#B9F36B}
.clk-wait button{padding:12px 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer;white-space:nowrap}
.clk-wait button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clk-wait .done{display:grid;gap:8px;padding:18px 24px;border-radius:14px;background:rgba(185,243,107,.08);border:1px solid rgba(185,243,107,.4)}
.clk-wait .done strong{color:#B9F36B;font-size:18px}.clk-wait code{color:#F5F5F0;font:14px "JetBrains Mono",monospace}
.clk-wait [hidden]{display:none!important}.clk-wait .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (max-width:480px){.clk-wait form{flex-direction:column}.clk-wait input{padding:10px 12px}}`,
js:`(function(){
  var s=document.querySelector('.clk-wait');if(!s)return;var f=s.querySelector('[data-wait]'),d=s.querySelector('.done');
  f.addEventListener('submit',function(e){e.preventDefault();var v=f.querySelector('input').value.split('@')[0].replace(/[^a-z0-9]/gi,'').toLowerCase()||'you';
    s.querySelector('[data-ref]').textContent=v;f.hidden=true;d.hidden=false;});
})();`});

R({c:'heroes', n:'Gradient Orb Product Hero', d:'A centred SaaS hero with a big blurred gradient orb, two CTAs and a floating app screenshot frame.', l:'Easy', s:'.clk-orb', p:'full', tags:['saas','gradient','screenshot'],
h:`<section class="clk-orb">
  <div class="glow" aria-hidden="true"></div>
  <h1>Ship landing pages<br>before lunch</h1>
  <p>Paste-ready components for every page builder, styled to your brand in one click.</p>
  <div class="cta"><a href="#" class="p">Start free</a><a href="#" class="s">Watch demo ▶</a></div>
  <div class="shot"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div><img src="{{IMG}}" alt="Codely editor screenshot"></div>
</section>`,
css:`.clk-orb{position:relative;overflow:hidden;display:grid;justify-items:center;gap:20px;padding:90px 20px 0;text-align:center;background:#151719;font:17px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clk-orb .glow{position:absolute;top:-180px;width:720px;height:520px;border-radius:50%;background:radial-gradient(circle at 35% 50%,#B9F36B,transparent 55%),radial-gradient(circle at 65% 50%,#A78BFA,transparent 55%);filter:blur(70px);opacity:.45;animation:clk-orb 9s ease-in-out infinite alternate}
.clk-orb>*{position:relative}
.clk-orb h1{margin:0;color:#F5F5F0;font:800 clamp(36px,6.5vw,74px)/1.02 "Space Grotesk",Inter,sans-serif;letter-spacing:-.03em}
.clk-orb p{margin:0;max-width:560px}
.clk-orb .cta{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.clk-orb .cta a{padding:14px 24px;border-radius:12px;font-weight:700;text-decoration:none}
.clk-orb .p{background:#B9F36B;color:#151719}.clk-orb .s{border:1px solid #343A3F;color:#F5F5F0}
.clk-orb a:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.clk-orb .shot{width:min(900px,100%);margin-top:30px;border-radius:16px 16px 0 0;border:1px solid #343A3F;border-bottom:0;background:#22272B;overflow:hidden;box-shadow:0 -20px 80px rgba(185,243,107,.15)}
.clk-orb .bar{display:flex;gap:6px;padding:12px}.clk-orb .bar i{width:10px;height:10px;border-radius:50%;background:#343A3F}
.clk-orb .shot img{display:block;width:100%;aspect-ratio:16/8;object-fit:cover}
@keyframes clk-orb{to{transform:translateX(60px) scale(1.1)}}
@media (prefers-reduced-motion:reduce){.clk-orb .glow{animation:none}}`,
js:``});

R({c:'heroes', n:'Agency Hero with Service Ticker', d:'A bold agency hero with oversized type, a rotating services ticker and a "available for projects" status dot.', l:'Medium', s:'.clk-agency', p:'full', tags:['agency','portfolio','ticker'],
h:`<section class="clk-agency">
  <p class="st"><i aria-hidden="true"></i> Available for new projects</p>
  <h1>We design brands<br>people <span>remember.</span></h1>
  <div class="tick" aria-label="Services: Branding, Web design, Motion, Strategy, Packaging"><div aria-hidden="true"><span>Branding</span><span>Web design</span><span>Motion</span><span>Strategy</span><span>Packaging</span><span>Branding</span><span>Web design</span><span>Motion</span><span>Strategy</span><span>Packaging</span></div></div>
  <a href="#" class="go">Start a project →</a>
</section>`,
css:`.clk-agency{overflow:hidden;padding:80px 24px 60px;background:#151719;font:16px Inter,system-ui,sans-serif;color:#F5F5F0}
.clk-agency .st{display:flex;align-items:center;gap:8px;margin:0 0 20px;color:#92999F}
.clk-agency .st i{width:9px;height:9px;border-radius:50%;background:#B9F36B;box-shadow:0 0 0 0 rgba(185,243,107,.6);animation:clk-ag 1.8s infinite}
.clk-agency h1{margin:0 0 40px;font:800 clamp(40px,9vw,120px)/.95 "Space Grotesk",Inter,sans-serif;letter-spacing:-.04em}
.clk-agency h1 span{color:#B9F36B;font-style:italic}
.clk-agency .tick{margin:0 -24px 40px;padding:16px 0;border-top:1px solid #343A3F;border-bottom:1px solid #343A3F;overflow:hidden}
.clk-agency .tick div{display:flex;gap:40px;width:max-content;animation:clk-tk 22s linear infinite}
.clk-agency .tick span{font:600 22px "Space Grotesk",Inter,sans-serif;color:#92999F;white-space:nowrap}
.clk-agency .tick span::after{content:"✦";margin-left:40px;color:#A78BFA}
.clk-agency .go{display:inline-block;padding:16px 26px;border-radius:999px;background:#F5F5F0;color:#151719;font-weight:700;text-decoration:none}
.clk-agency .go:hover{background:#B9F36B}.clk-agency .go:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@keyframes clk-ag{70%{box-shadow:0 0 0 10px rgba(185,243,107,0)}100%{box-shadow:0 0 0 0 rgba(185,243,107,0)}}
@keyframes clk-tk{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.clk-agency .tick div,.clk-agency .st i{animation:none}}`,
js:``});

R({c:'heroes', n:'Course Launch Hero with Curriculum Peek', d:'An info-product hero with headline, instructor line, price + guarantee and a mini curriculum list on the right.', l:'Easy', s:'.clk-course', p:'full', tags:['course','info product','launch'],
h:`<section class="clk-course">
  <div class="l">
    <span class="tag">6-week online course</span>
    <h1>Build a profitable funnel from scratch</h1>
    <p>Step-by-step lessons, templates you can copy and live Q&amp;A every Friday.</p>
    <div class="buy"><a href="#">Enroll now — $197</a><small>30-day money-back guarantee</small></div>
  </div>
  <ol class="cur" aria-label="Curriculum">
    <li><b>Week 1</b>Finding your offer</li><li><b>Week 2</b>Opt-in pages that convert</li><li><b>Week 3</b>Email sequences</li><li><b>Week 4</b>Sales page anatomy</li><li><b>Week 5</b>Checkout &amp; upsells</li><li><b>Week 6</b>Traffic &amp; launch</li>
  </ol>
</section>`,
css:`.clk-course{display:grid;grid-template-columns:1.2fr 1fr;gap:48px;align-items:center;max-width:1080px;margin:0 auto;padding:70px 24px;font:16px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clk-course .tag{display:inline-block;margin-bottom:14px;padding:5px 12px;border-radius:999px;background:rgba(167,139,250,.15);color:#A78BFA;font-weight:600;font-size:13px}
.clk-course h1{margin:0 0 14px;color:#F5F5F0;font:800 clamp(32px,5vw,54px)/1.08 "Space Grotesk",Inter,sans-serif}
.clk-course p{margin:0 0 26px}
.clk-course .buy{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.clk-course .buy a{padding:15px 26px;border-radius:12px;background:#B9F36B;color:#151719;font-weight:800;text-decoration:none}
.clk-course .buy a:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.clk-course small{font-size:13px}.clk-course small::before{content:"🛡 "}
.clk-course .cur{list-style:none;margin:0;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;display:grid;gap:4px;counter-reset:w}
.clk-course .cur li{display:grid;grid-template-columns:70px 1fr;padding:10px 8px;border-radius:10px;color:#F5F5F0}
.clk-course .cur li:nth-child(odd){background:#2B3136}
.clk-course .cur b{color:#B9F36B;font:600 13px "JetBrains Mono",monospace;align-self:center}
@media (max-width:760px){.clk-course{grid-template-columns:1fr}}`,
js:``});

R({c:'heroes', n:'Local Business Hero with Hours', d:'A hero for a café, salon or studio: photo background, tagline, Book / Call buttons and today\'s opening hours computed live.', l:'Medium', s:'.clk-local', p:'full', tags:['local','restaurant','hours'],
h:`<section class="clk-local">
  <div class="in">
    <h1>Fresh coffee, slow mornings.</h1>
    <p>Specialty roasts and pastries baked daily in Makati.</p>
    <div class="cta"><a href="#" class="p">Book a table</a><a href="tel:+630000000000" class="s">Call us</a></div>
    <p class="hrs" data-hours><span class="dot" aria-hidden="true"></span><span class="t">Open today 7:00 – 20:00</span></p>
  </div>
</section>`,
css:`.clk-local{display:flex;align-items:flex-end;min-height:480px;padding:40px 24px;background:linear-gradient(0deg,rgba(21,23,25,.95),rgba(21,23,25,.2) 70%),url("{{IMG}}") center/cover;font:16px Inter,system-ui,sans-serif;color:#F5F5F0}
.clk-local .in{max-width:620px}
.clk-local h1{margin:0 0 10px;font:800 clamp(34px,6vw,62px)/1.05 "Space Grotesk",Inter,sans-serif}
.clk-local p{margin:0 0 22px;color:#d7d7d0}
.clk-local .cta{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:20px}
.clk-local .cta a{padding:13px 22px;border-radius:999px;font-weight:700;text-decoration:none}
.clk-local .p{background:#B9F36B;color:#151719}.clk-local .s{background:rgba(245,245,240,.12);color:#F5F5F0;backdrop-filter:blur(6px)}
.clk-local a:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.clk-local .hrs{display:inline-flex;align-items:center;gap:8px;margin:0;padding:8px 14px;border-radius:999px;background:rgba(21,23,25,.6);font-size:14px}
.clk-local .dot{width:8px;height:8px;border-radius:50%;background:#B9F36B}.clk-local .hrs.closed .dot{background:#FF7777}`,
js:`(function(){
  var p=document.querySelector('[data-hours]');if(!p)return;var open=7,close=20,h=new Date().getHours(),t=p.querySelector('.t');
  if(h>=open&&h<close){t.textContent='Open now · until '+close+':00';}else{p.classList.add('closed');t.textContent='Closed now · opens '+open+':00';}
})();`});

/* ---------- FEATURES ---------- */
R({c:'features', n:'Feature Accordion with Image Swap', d:'A features list on the left that expands one item at a time; the image on the right crossfades to match.', l:'Medium', s:'.clk-faimg', p:'full', tags:['accordion','image','features'],
h:`<section class="clk-faimg">
  <div class="list">
    <h2>One workspace, every step</h2>
    <details name="clk-fa" open data-i="0"><summary>Browse 600+ components</summary><p>Filter by category, platform and difficulty, then preview on any device.</p></details>
    <details name="clk-fa" data-i="1"><summary>Theme with your brand</summary><p>Upload your colours and fonts once, and every snippet updates instantly.</p></details>
    <details name="clk-fa" data-i="2"><summary>Export anywhere</summary><p>Copy for Systeme.io, WordPress, Webflow or export React and Tailwind.</p></details>
  </div>
  <div class="pics" aria-hidden="true"><img src="{{IMG}}" alt="" class="on"><img src="{{IMG}}" alt="" style="filter:hue-rotate(70deg)"><img src="{{IMG}}" alt="" style="filter:hue-rotate(200deg)"></div>
</section>`,
css:`.clk-faimg{display:grid;grid-template-columns:1fr 1.1fr;gap:40px;align-items:center;max-width:1080px;margin:0 auto;padding:60px 24px;font:15px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clk-faimg h2{margin:0 0 20px;color:#F5F5F0;font:800 clamp(28px,4vw,42px)/1.1 "Space Grotesk",Inter,sans-serif}
.clk-faimg details{border-left:3px solid #343A3F;padding:12px 0 12px 18px;transition:border-color .3s}
.clk-faimg details[open]{border-color:#B9F36B}
.clk-faimg summary{list-style:none;cursor:pointer;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clk-faimg summary::-webkit-details-marker{display:none}
.clk-faimg summary:focus-visible{outline:2px solid #A78BFA;outline-offset:4px;border-radius:4px}
.clk-faimg details p{margin:8px 0 0}
.clk-faimg .pics{position:relative;aspect-ratio:4/3;border-radius:18px;overflow:hidden;border:1px solid #343A3F}
.clk-faimg .pics img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .5s}
.clk-faimg .pics img.on{opacity:1}
@media (max-width:760px){.clk-faimg{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clk-faimg,.clk-faimg *,.clk-faimg::before,.clk-faimg::after,.clk-faimg *::before,.clk-faimg *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clk-faimg');if(!s)return;var ds=s.querySelectorAll('details'),imgs=s.querySelectorAll('.pics img');
  ds.forEach(function(d){d.addEventListener('toggle',function(){if(!d.open)return;ds.forEach(function(o){if(o!==d)o.open=false;});var i=+d.getAttribute('data-i');imgs.forEach(function(im,k){im.classList.toggle('on',k===i);});});});
})();`});

R({c:'features', n:'Integration Logos Grid with Search', d:'A searchable grid of integration tiles (initial-letter logos) with category chips — perfect for an "Integrations" page.', l:'Medium', s:'.clk-integ', p:'full', tags:['integrations','search','grid'],
h:`<section class="clk-integ">
  <h2>Works with your stack</h2>
  <div class="tools"><label class="sr" for="clk-ig-q">Search integrations</label><input id="clk-ig-q" type="search" placeholder="Search integrations…"><div class="chips" role="group" aria-label="Category"><button type="button" aria-pressed="true" data-c="all">All</button><button type="button" aria-pressed="false" data-c="builder">Builders</button><button type="button" aria-pressed="false" data-c="email">Email</button><button type="button" aria-pressed="false" data-c="pay">Payments</button></div></div>
  <ul>
    <li data-c="builder"><b style="--c:#B9F36B">S</b>Systeme.io</li><li data-c="builder"><b style="--c:#A78BFA">W</b>WordPress</li><li data-c="builder"><b style="--c:#7DD3FC">F</b>Webflow</li><li data-c="builder"><b style="--c:#F5C76B">S</b>Shopify</li>
    <li data-c="email"><b style="--c:#FF7777">M</b>Mailchimp</li><li data-c="email"><b style="--c:#B9F36B">C</b>ConvertKit</li><li data-c="pay"><b style="--c:#A78BFA">S</b>Stripe</li><li data-c="pay"><b style="--c:#7DD3FC">P</b>PayPal</li>
  </ul>
  <p class="none" hidden>No integrations match. <a href="#">Request one</a></p>
</section>`,
css:`.clk-integ{max-width:920px;margin:0 auto;padding:50px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clk-integ h2{margin:0 0 20px;text-align:center;font:800 clamp(28px,4vw,40px) "Space Grotesk",Inter,sans-serif}
.clk-integ .tools{display:flex;flex-wrap:wrap;gap:10px;justify-content:space-between;margin-bottom:18px}
.clk-integ input{flex:1;min-width:200px;max-width:320px;padding:11px 14px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit}
.clk-integ input:focus{outline:2px solid #B9F36B;border-color:transparent}
.clk-integ .chips{display:flex;gap:6px;flex-wrap:wrap}
.clk-integ .chips button{padding:8px 14px;border:1px solid #343A3F;border-radius:999px;background:none;color:#92999F;font:600 13px Inter,sans-serif;cursor:pointer}
.clk-integ .chips button[aria-pressed=true]{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clk-integ .chips button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clk-integ ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}
.clk-integ li{display:flex;align-items:center;gap:12px;padding:14px;border-radius:14px;background:#22272B;border:1px solid #343A3F;font-weight:600;transition:border-color .2s,transform .2s}
.clk-integ li:hover{border-color:#B9F36B;transform:translateY(-2px)}
.clk-integ li b{display:grid;place-items:center;width:38px;height:38px;border-radius:10px;background:var(--c);color:#151719;font:800 17px "Space Grotesk",sans-serif}
.clk-integ .none{text-align:center;color:#92999F}.clk-integ .none a{color:#B9F36B}
.clk-integ [hidden]{display:none!important}.clk-integ .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.clk-integ,.clk-integ *,.clk-integ::before,.clk-integ::after,.clk-integ *::before,.clk-integ *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clk-integ');if(!s)return;var q=s.querySelector('input'),bs=s.querySelectorAll('.chips button'),li=s.querySelectorAll('li'),none=s.querySelector('.none'),cat='all';
  function f(){var t=q.value.trim().toLowerCase(),n=0;li.forEach(function(l){var ok=(cat==='all'||l.getAttribute('data-c')===cat)&&l.textContent.toLowerCase().indexOf(t)>-1;l.hidden=!ok;if(ok)n++;});none.hidden=n>0;}
  q.addEventListener('input',f);
  bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed','false');});b.setAttribute('aria-pressed','true');cat=b.getAttribute('data-c');f();});});
})();`});

R({c:'features', n:'Problem Solution Cards', d:'Paired cards: a red-tinted "the problem" card and a lime "the fix" card for each pain point — great for sales pages.', l:'Easy', s:'.clk-ps', p:'full', tags:['problem','solution','sales page'],
h:`<section class="clk-ps">
  <h2>Sound familiar?</h2>
  <div class="row"><div class="pb"><small>The problem</small><p>Your page builder's blocks all look the same as everyone else's.</p></div><div class="fx"><small>The fix</small><p>Drop in distinctive, on-brand sections in seconds.</p></div></div>
  <div class="row"><div class="pb"><small>The problem</small><p>Custom code from forums breaks on mobile.</p></div><div class="fx"><small>The fix</small><p>Every component is tested at phone, tablet and desktop widths.</p></div></div>
  <div class="row"><div class="pb"><small>The problem</small><p>Hiring a developer for small tweaks is slow and costly.</p></div><div class="fx"><small>The fix</small><p>Ask Codely AI to adjust colours, spacing or copy for you.</p></div></div>
</section>`,
css:`.clk-ps{max-width:900px;margin:0 auto;padding:50px 20px;font:16px/1.5 Inter,system-ui,sans-serif}
.clk-ps h2{margin:0 0 24px;text-align:center;color:#F5F5F0;font:800 clamp(28px,4vw,42px) "Space Grotesk",Inter,sans-serif}
.clk-ps .row{position:relative;display:grid;grid-template-columns:1fr 1fr;gap:28px;margin-bottom:14px}
.clk-ps .row::after{content:"→";position:absolute;left:50%;top:50%;display:grid;place-items:center;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:#151719;border:1px solid #343A3F;color:#B9F36B;font-weight:700}
.clk-ps .pb,.clk-ps .fx{padding:18px 20px;border-radius:14px}
.clk-ps .pb{background:rgba(255,119,119,.06);border:1px solid rgba(255,119,119,.3);color:#d7d7d0}
.clk-ps .fx{background:rgba(185,243,107,.06);border:1px solid rgba(185,243,107,.35);color:#F5F5F0}
.clk-ps small{display:block;margin-bottom:6px;font:700 11px "JetBrains Mono",monospace;letter-spacing:.1em;text-transform:uppercase}
.clk-ps .pb small{color:#FF7777}.clk-ps .fx small{color:#B9F36B}
.clk-ps p{margin:0}
@media (max-width:640px){.clk-ps .row{grid-template-columns:1fr;gap:20px}.clk-ps .row::after{content:"↓"}}`,
js:``});

R({c:'features', n:'Feature Cards with Mini Demos', d:'Three feature cards, each with a tiny live CSS demo (toggle, progress, chat bubble) instead of a static icon.', l:'Medium', s:'.clk-mdemo', p:'full', tags:['demo','cards','animated'],
h:`<section class="clk-mdemo">
  <article><div class="demo d1" aria-hidden="true"><span></span></div><h3>Smart toggles</h3><p>Accessible switches with real ARIA states.</p></article>
  <article><div class="demo d2" aria-hidden="true"><span></span></div><h3>Live progress</h3><p>Bars and rings that animate only when visible.</p></article>
  <article><div class="demo d3" aria-hidden="true"><span>Hi! 👋</span><span>Need help?</span></div><h3>Chat widgets</h3><p>Support bubbles that feel native.</p></article>
</section>`,
css:`.clk-mdemo{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px;max-width:1000px;margin:0 auto;padding:40px 20px;font:15px/1.5 Inter,system-ui,sans-serif;color:#92999F}
.clk-mdemo article{padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F}
.clk-mdemo h3{margin:16px 0 4px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}.clk-mdemo p{margin:0}
.clk-mdemo .demo{display:grid;place-items:center;height:120px;border-radius:12px;background:#151719}
.clk-mdemo .d1 span{position:relative;width:64px;height:34px;border-radius:999px;background:#343A3F;animation:clk-d1b 3s infinite}
.clk-mdemo .d1 span::after{content:"";position:absolute;left:4px;top:4px;width:26px;height:26px;border-radius:50%;background:#F5F5F0;animation:clk-d1k 3s infinite}
.clk-mdemo .d2 span{width:70%;height:10px;border-radius:10px;background:#343A3F;overflow:hidden;position:relative}
.clk-mdemo .d2 span::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#A78BFA,#B9F36B);transform-origin:left;animation:clk-d2 3s ease-in-out infinite}
.clk-mdemo .d3{align-content:center;gap:6px;justify-items:start;padding:0 20px}
.clk-mdemo .d3 span{padding:7px 12px;border-radius:12px 12px 12px 3px;background:#343A3F;color:#F5F5F0;font-size:13px;opacity:0;animation:clk-d3 4s infinite}
.clk-mdemo .d3 span:nth-child(2){justify-self:end;border-radius:12px 12px 3px 12px;background:#B9F36B;color:#151719;animation-delay:.8s}
@keyframes clk-d1b{0%,40%{background:#343A3F}50%,90%{background:#B9F36B}}
@keyframes clk-d1k{0%,40%{transform:none}50%,90%{transform:translateX(30px)}}
@keyframes clk-d2{0%{transform:scaleX(0)}70%,100%{transform:scaleX(1)}}
@keyframes clk-d3{0%{opacity:0;transform:translateY(6px)}15%,85%{opacity:1;transform:none}100%{opacity:0}}
@media (prefers-reduced-motion:reduce){.clk-mdemo .demo *,.clk-mdemo .demo *::after{animation:none!important;opacity:1!important}}`,
js:``});

/* ---------- BENTO ---------- */
R({c:'bento', n:'Bento Grid with Live Widgets', d:'A bento layout where tiles contain small live widgets: a clock, a pulse uptime bar, a weather-style stat and a CTA tile.', l:'Advanced', s:'.clk-bwid', p:'full', tags:['bento','widgets','clock'],
h:`<section class="clk-bwid">
  <article class="big"><small>Everything in one place</small><h2>Your launch command center</h2><a href="#">Explore features →</a></article>
  <article class="clock"><small>Local time</small><time data-clock>--:--</time></article>
  <article class="up"><small>Uptime, last 30 days</small><div class="bars" aria-hidden="true"></div><b>All systems normal</b></article>
  <article class="stat"><small>Components</small><strong>600+</strong><span>and counting</span></article>
  <article class="cta"><h3>Start building today</h3><a href="#">Get started free</a></article>
</section>`,
css:`.clk-bwid{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:170px;gap:14px;max-width:1040px;margin:0 auto;padding:40px 20px;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-bwid article{display:flex;flex-direction:column;justify-content:space-between;padding:20px;border-radius:20px;background:#22272B;border:1px solid #343A3F;overflow:hidden}
.clk-bwid small{font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.clk-bwid .big{grid-column:span 2;grid-row:span 2;background:radial-gradient(circle at 80% 100%,rgba(185,243,107,.25),transparent 60%),#22272B}
.clk-bwid .big h2{margin:0;color:#F5F5F0;font:800 clamp(28px,4vw,44px)/1.05 "Space Grotesk",Inter,sans-serif}
.clk-bwid a{color:#B9F36B;font-weight:700;text-decoration:none}.clk-bwid a:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.clk-bwid time{color:#F5F5F0;font:700 44px "JetBrains Mono",monospace}
.clk-bwid .up{grid-column:span 2}
.clk-bwid .bars{display:flex;gap:3px;height:32px}.clk-bwid .bars i{flex:1;border-radius:3px;background:#B9F36B}.clk-bwid .bars i.w{background:#F5C76B}
.clk-bwid .up b{color:#B9F36B}
.clk-bwid .stat strong{color:#F5F5F0;font:800 46px "Space Grotesk",Inter,sans-serif;line-height:1}
.clk-bwid .cta{background:#B9F36B;color:#151719}.clk-bwid .cta h3{margin:0;font:800 22px "Space Grotesk",Inter,sans-serif}.clk-bwid .cta a{color:#151719;text-decoration:underline}
@media (max-width:760px){.clk-bwid{grid-template-columns:1fr 1fr}.clk-bwid .big,.clk-bwid .up{grid-column:span 2}}
@media (prefers-reduced-motion:reduce){.clk-bwid,.clk-bwid *,.clk-bwid::before,.clk-bwid::after,.clk-bwid *::before,.clk-bwid *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clk-bwid');if(!s)return;var t=s.querySelector('[data-clock]'),b=s.querySelector('.bars');
  for(var i=0;i<30;i++){var x=document.createElement('i');if(i===11)x.className='w';b.appendChild(x);}
  function tick(){var d=new Date();t.textContent=('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2);t.setAttribute('datetime',d.toISOString());}
  tick();setInterval(tick,10000);
})();`});

R({c:'bento', n:'Photo Bento Gallery', d:'An editorial bento of photos in mixed sizes with captions that slide up on hover.', l:'Easy', s:'.clk-pbento', p:'full', tags:['gallery','bento','photos'],
h:`<section class="clk-pbento">
  <figure class="a"><img src="{{IMG}}" alt="Studio workspace"><figcaption>The studio</figcaption></figure>
  <figure class="b"><img src="{{IMG}}" alt="Team meeting" style="filter:hue-rotate(60deg)"><figcaption>Weekly crit</figcaption></figure>
  <figure class="c"><img src="{{IMG}}" alt="Sketches on paper" style="filter:hue-rotate(160deg)"><figcaption>Early sketches</figcaption></figure>
  <figure class="d"><img src="{{IMG}}" alt="Launch party" style="filter:hue-rotate(260deg)"><figcaption>Launch night</figcaption></figure>
  <figure class="e"><img src="{{IMG}}" alt="Product close-up" style="filter:hue-rotate(320deg)"><figcaption>Details</figcaption></figure>
</section>`,
css:`.clk-pbento{display:grid;grid-template-columns:repeat(4,1fr);grid-template-rows:200px 200px;gap:12px;max-width:1040px;margin:0 auto;padding:30px 20px}
.clk-pbento figure{position:relative;margin:0;border-radius:18px;overflow:hidden}
.clk-pbento img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.clk-pbento figure:hover img{transform:scale(1.06)}
.clk-pbento figcaption{position:absolute;left:12px;bottom:12px;padding:6px 12px;border-radius:999px;background:rgba(21,23,25,.75);color:#F5F5F0;font:600 13px Inter,system-ui,sans-serif;transform:translateY(150%);transition:transform .3s}
.clk-pbento figure:hover figcaption{transform:none}
.clk-pbento .a{grid-column:span 2;grid-row:span 2}.clk-pbento .d{grid-column:span 2}
@media (hover:none){.clk-pbento figcaption{transform:none}}
@media (max-width:640px){.clk-pbento{grid-template-columns:1fr 1fr;grid-template-rows:none;grid-auto-rows:160px}.clk-pbento .a{grid-column:span 2;grid-row:span 1}}
@media (prefers-reduced-motion:reduce){.clk-pbento,.clk-pbento *,.clk-pbento::before,.clk-pbento::after,.clk-pbento *::before,.clk-pbento *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

/* ---------- PRICING ---------- */
R({c:'pricing', n:'Pricing with Seat Calculator', d:'A team pricing card where a seat stepper updates the per-month and per-year totals live, with a volume discount note.', l:'Medium', s:'.clk-seats', p:'center', tags:['calculator','team','seats'],
h:`<article class="clk-seats">
  <h3>Team plan</h3>
  <p class="per"><b data-pp>$12</b> per seat / month</p>
  <div class="st"><span id="clk-seat-l">Seats</span><div role="group" aria-labelledby="clk-seat-l"><button type="button" data-d="-1" aria-label="Fewer seats">−</button><output data-n aria-live="polite">5</output><button type="button" data-d="1" aria-label="More seats">+</button></div></div>
  <p class="tot">Total <strong data-t>$60/mo</strong><small data-y>$720 billed yearly</small></p>
  <p class="note" data-note hidden>🎉 10+ seats: you get $2 off per seat</p>
  <a href="#">Start 14-day trial</a>
</article>`,
css:`.clk-seats{width:min(340px,100%);box-sizing:border-box;padding:26px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-seats h3{margin:0 0 4px;color:#F5F5F0;font:700 22px "Space Grotesk",Inter,sans-serif}
.clk-seats .per{margin:0 0 20px}.clk-seats .per b{color:#B9F36B;font-size:18px}
.clk-seats .st{display:flex;justify-content:space-between;align-items:center;padding:12px 0;border-top:1px solid #343A3F;border-bottom:1px solid #343A3F}
.clk-seats .st span{color:#F5F5F0;font-weight:600}
.clk-seats [role=group]{display:flex;align-items:center;gap:6px}
.clk-seats [role=group] button{width:34px;height:34px;border:1px solid #343A3F;border-radius:9px;background:#2B3136;color:#F5F5F0;font-size:18px;cursor:pointer}
.clk-seats [role=group] button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clk-seats output{min-width:32px;text-align:center;color:#F5F5F0;font:700 18px "JetBrains Mono",monospace}
.clk-seats .tot{display:grid;margin:16px 0}.clk-seats .tot strong{color:#F5F5F0;font:800 34px "Space Grotesk",Inter,sans-serif}
.clk-seats [hidden]{display:none!important}.clk-seats .note{margin:0 0 14px;padding:8px 10px;border-radius:8px;background:rgba(185,243,107,.1);color:#B9F36B}
.clk-seats a{display:block;padding:13px;border-radius:12px;background:#B9F36B;color:#151719;text-align:center;font-weight:700;text-decoration:none}
.clk-seats a:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}`,
js:`(function(){
  var c=document.querySelector('.clk-seats');if(!c)return;var n=5;
  function upd(){var pp=n>=10?10:12;c.querySelector('[data-n]').textContent=n;c.querySelector('[data-pp]').textContent='$'+pp;
    c.querySelector('[data-t]').textContent='$'+(pp*n)+'/mo';c.querySelector('[data-y]').textContent='$'+(pp*n*12).toLocaleString()+' billed yearly';c.querySelector('[data-note]').hidden=n<10;}
  c.querySelectorAll('[data-d]').forEach(function(b){b.addEventListener('click',function(){n=Math.max(1,Math.min(200,n+ +b.getAttribute('data-d')));upd();});});upd();
})();`});

R({c:'pricing', n:'Pricing Cards with Currency Switcher', d:'Three plan cards with a currency dropdown (USD / EUR / PHP / GBP) that reformats all prices using Intl.NumberFormat.', l:'Medium', s:'.clk-cur', p:'full', tags:['currency','international','plans'],
h:`<section class="clk-cur">
  <div class="top"><h2>Plans for every stage</h2><label>Currency <select data-cur><option value="USD">USD $</option><option value="EUR">EUR €</option><option value="GBP">GBP £</option><option value="PHP">PHP ₱</option></select></label></div>
  <div class="grid">
    <article><h3>Starter</h3><p class="pr" data-usd="0">$0</p><p>For trying things out</p><a href="#">Get started</a></article>
    <article class="hot"><span class="tag">Most popular</span><h3>Pro</h3><p class="pr" data-usd="19">$19</p><p>For freelancers and creators</p><a href="#">Go Pro</a></article>
    <article><h3>Studio</h3><p class="pr" data-usd="49">$49</p><p>For agencies and teams</p><a href="#">Contact sales</a></article>
  </div>
  <small>Prices shown are example conversions. You'll be billed in your local currency at checkout.</small>
</section>`,
css:`.clk-cur{max-width:980px;margin:0 auto;padding:50px 20px;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-cur .top{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:22px}
.clk-cur h2{margin:0;color:#F5F5F0;font:800 clamp(26px,4vw,38px) "Space Grotesk",Inter,sans-serif}
.clk-cur label{display:flex;align-items:center;gap:8px}
.clk-cur select{padding:9px 12px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif}
.clk-cur .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px;margin-bottom:14px}
.clk-cur article{position:relative;display:flex;flex-direction:column;gap:6px;padding:24px;border-radius:18px;background:#22272B;border:1px solid #343A3F}
.clk-cur .hot{border-color:#B9F36B;box-shadow:0 0 0 1px #B9F36B}
.clk-cur .tag{position:absolute;top:-11px;left:24px;padding:3px 10px;border-radius:999px;background:#B9F36B;color:#151719;font-weight:700;font-size:12px}
.clk-cur h3{margin:0;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clk-cur .pr{margin:4px 0;color:#F5F5F0;font:800 40px "Space Grotesk",Inter,sans-serif}.clk-cur .pr::after{content:" /mo";font:500 14px Inter,sans-serif;color:#92999F}
.clk-cur article p{margin:0}
.clk-cur article a{margin-top:auto;padding:12px;border-radius:10px;border:1px solid #343A3F;color:#F5F5F0;text-align:center;font-weight:700;text-decoration:none}
.clk-cur .hot a{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clk-cur a:focus-visible,.clk-cur select:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
  var s=document.querySelector('.clk-cur');if(!s)return;var rate={USD:1,EUR:.92,GBP:.79,PHP:56};
  function upd(c){s.querySelectorAll('[data-usd]').forEach(function(p){var v=Math.round(+p.getAttribute('data-usd')*rate[c]);
    try{p.textContent=new Intl.NumberFormat(undefined,{style:'currency',currency:c,maximumFractionDigits:0}).format(v);}catch(e){p.textContent=c+' '+v;}});}
  s.querySelector('[data-cur]').addEventListener('change',function(e){upd(e.target.value);});upd('USD');
})();`});

R({c:'pricing', n:'Lifetime Deal Price Card', d:'A one-time-payment card with a strike-through regular price, savings badge, limited-spots meter and guarantee.', l:'Easy', s:'.clk-ltd', p:'center', tags:['lifetime','deal','one-time'],
h:`<article class="clk-ltd">
  <span class="save">Save 70%</span>
  <h3>Lifetime access</h3>
  <p class="pr"><s>$330</s> <b>$99</b> <small>one-time</small></p>
  <ul><li>All current &amp; future components</li><li>Brand Kits &amp; exports</li><li>Priority feature requests</li></ul>
  <div class="spots"><div class="bar" role="progressbar" aria-valuenow="68" aria-valuemin="0" aria-valuemax="100" aria-label="Lifetime spots claimed"><i style="width:68%"></i></div><small>68% of launch spots claimed</small></div>
  <a href="#">Claim lifetime deal</a>
  <p class="g">30-day refund, no questions asked</p>
</article>`,
css:`.clk-ltd{position:relative;width:min(340px,100%);box-sizing:border-box;padding:28px;border-radius:22px;background:linear-gradient(#22272B,#22272B) padding-box,linear-gradient(135deg,#B9F36B,#A78BFA) border-box;border:2px solid transparent;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-ltd .save{position:absolute;top:18px;right:18px;padding:4px 10px;border-radius:999px;background:#A78BFA;color:#151719;font-weight:800;font-size:12px}
.clk-ltd h3{margin:0 0 6px;color:#F5F5F0;font:700 20px "Space Grotesk",Inter,sans-serif}
.clk-ltd .pr{margin:0 0 16px;display:flex;align-items:baseline;gap:8px}.clk-ltd s{color:#92999F;font-size:18px}.clk-ltd .pr b{color:#F5F5F0;font:800 48px "Space Grotesk",Inter,sans-serif}
.clk-ltd ul{list-style:none;margin:0 0 18px;padding:0;display:grid;gap:8px;color:#F5F5F0}.clk-ltd li::before{content:"✓ ";color:#B9F36B;font-weight:800}
.clk-ltd .bar{height:8px;border-radius:8px;background:#343A3F;overflow:hidden;margin-bottom:6px}.clk-ltd .bar i{display:block;height:100%;background:linear-gradient(90deg,#B9F36B,#F5C76B)}
.clk-ltd .spots{margin-bottom:18px}
.clk-ltd a{display:block;padding:14px;border-radius:12px;background:#B9F36B;color:#151719;text-align:center;font-weight:800;text-decoration:none}
.clk-ltd a:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.clk-ltd .g{margin:10px 0 0;text-align:center;font-size:12px}`,
js:``});

/* ---------- TESTIMONIALS ---------- */
R({c:'testimonials', n:'Testimonial with Before After Metrics', d:'A testimonial card that pairs a short quote with a before → after metric (placeholder numbers you replace with real results).', l:'Easy', s:'.clk-tba', p:'center', tags:['results','metrics','case study'],
h:`<figure class="clk-tba">
  <div class="m"><div><small>Before</small><b>1.2%</b></div><span aria-hidden="true">→</span><div class="af"><small>After</small><b>3.8%</b></div><p>opt-in rate (replace with your client's result)</p></div>
  <blockquote>"We swapped our opt-in section for this layout and the difference showed up in the first week."</blockquote>
  <figcaption><img src="{{IMG}}" alt=""><span><strong>Client Name</strong>Role, Company</span></figcaption>
</figure>`,
css:`.clk-tba{width:min(460px,100%);box-sizing:border-box;margin:0;padding:24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:15px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clk-tba .m{display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:16px;border-radius:14px;background:#151719;margin-bottom:16px}
.clk-tba .m div{display:grid}.clk-tba small{font-size:11px;text-transform:uppercase;letter-spacing:.08em}
.clk-tba .m b{color:#92999F;font:800 30px "Space Grotesk",Inter,sans-serif}.clk-tba .af b{color:#B9F36B}
.clk-tba .m span{color:#A78BFA;font-size:22px}
.clk-tba .m p{flex-basis:100%;margin:0;font-size:12px}
.clk-tba blockquote{margin:0 0 16px;color:#F5F5F0;font-size:17px}
.clk-tba figcaption{display:flex;align-items:center;gap:12px;font-size:13px}
.clk-tba figcaption img{width:42px;height:42px;border-radius:50%;object-fit:cover}
.clk-tba figcaption span{display:grid}.clk-tba strong{color:#F5F5F0}`,
js:``});

R({c:'testimonials', n:'Tweet Wall Columns', d:'Three columns of social-post style testimonials scrolling at different speeds in opposite directions. Pauses on hover.', l:'Medium', s:'.clk-twall', p:'full', tags:['marquee','vertical','social proof'],
h:`<section class="clk-twall" aria-label="What people say">
  <div class="col"><div class="track"><p><b>@designer</b>Saved me hours on my last client launch.</p><p><b>@coach.amy</b>Finally, sections that don't look like templates.</p><p><b>@devdan</b>Clean code. Copy, paste, done.</p><p><b>@designer</b>Saved me hours on my last client launch.</p><p><b>@coach.amy</b>Finally, sections that don't look like templates.</p><p><b>@devdan</b>Clean code. Copy, paste, done.</p></div></div>
  <div class="col rev"><div class="track"><p><b>@shopowner</b>The product cards alone were worth it.</p><p><b>@freelancer</b>My go-to library for funnel pages.</p><p><b>@agency.co</b>Our whole team uses the Brand Kit.</p><p><b>@shopowner</b>The product cards alone were worth it.</p><p><b>@freelancer</b>My go-to library for funnel pages.</p><p><b>@agency.co</b>Our whole team uses the Brand Kit.</p></div></div>
  <div class="col slow"><div class="track"><p><b>@nocode.nina</b>Works in Systeme.io without any fuss.</p><p><b>@uxmark</b>Accessible by default, love that.</p><p><b>@builder</b>The AI tweaks are surprisingly good.</p><p><b>@nocode.nina</b>Works in Systeme.io without any fuss.</p><p><b>@uxmark</b>Accessible by default, love that.</p><p><b>@builder</b>The AI tweaks are surprisingly good.</p></div></div>
</section>`,
css:`.clk-twall{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:1000px;height:460px;margin:0 auto;padding:0 20px;overflow:hidden;-webkit-mask:linear-gradient(transparent,#000 15%,#000 85%,transparent);mask:linear-gradient(transparent,#000 15%,#000 85%,transparent);font:15px/1.5 Inter,system-ui,sans-serif}
.clk-twall .track{display:grid;gap:14px;animation:clk-tw 26s linear infinite}
.clk-twall .rev .track{animation-direction:reverse}.clk-twall .slow .track{animation-duration:34s}
.clk-twall:hover .track{animation-play-state:paused}
.clk-twall p{margin:0;padding:18px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.clk-twall b{display:block;margin-bottom:6px;color:#B9F36B;font:600 13px "JetBrains Mono",monospace}
@keyframes clk-tw{to{transform:translateY(-50%)}}
@media (max-width:760px){.clk-twall{grid-template-columns:1fr}.clk-twall .rev,.clk-twall .slow{display:none}}
@media (prefers-reduced-motion:reduce){.clk-twall .track{animation:none}.clk-twall{height:auto;-webkit-mask:none;mask:none}}`,
js:``});

R({c:'testimonials', n:'Audio Testimonial Card', d:'A testimonial with a play button and animated waveform for a voice note, plus a text transcript for accessibility.', l:'Medium', s:'.clk-audio', p:'center', tags:['audio','voice','transcript'],
h:`<figure class="clk-audio">
  <div class="pl"><button type="button" aria-pressed="false" aria-label="Play voice testimonial">▶</button><div class="wave" aria-hidden="true"></div><span>0:24</span></div>
  <details><summary>Read transcript</summary><p>"I built my whole webinar funnel over a weekend. The countdown and the registration form just worked."</p></details>
  <figcaption><strong>Client Name</strong> · Course creator</figcaption>
</figure>`,
css:`.clk-audio{width:min(420px,100%);box-sizing:border-box;margin:0;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-audio .pl{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.clk-audio button{flex:none;width:46px;height:46px;border:0;border-radius:50%;background:#B9F36B;color:#151719;font-size:16px;cursor:pointer}
.clk-audio button:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.clk-audio .wave{flex:1;display:flex;align-items:center;gap:3px;height:40px}
.clk-audio .wave i{flex:1;border-radius:3px;background:#343A3F;transition:background .2s}
.clk-audio.play .wave i{background:#B9F36B;animation:clk-wv .9s ease-in-out infinite alternate}
.clk-audio summary{cursor:pointer;color:#B9F36B;font-weight:600}
.clk-audio details p{margin:8px 0 0;color:#F5F5F0;font-size:15px;line-height:1.6}
.clk-audio figcaption{margin-top:12px}.clk-audio strong{color:#F5F5F0}
@keyframes clk-wv{to{transform:scaleY(.35)}}
@media (prefers-reduced-motion:reduce){.clk-audio.play .wave i{animation:none}}`,
js:`(function(){
  var f=document.querySelector('.clk-audio');if(!f)return;var w=f.querySelector('.wave'),b=f.querySelector('button');
  for(var i=0;i<32;i++){var x=document.createElement('i');x.style.height=(20+Math.abs(Math.sin(i*1.7))*80)+'%';x.style.animationDelay=(i%7*.1)+'s';w.appendChild(x);}
  b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'❚❚':'▶';b.setAttribute('aria-label',on?'Pause voice testimonial':'Play voice testimonial');f.classList.toggle('play',on);});
})();`});

/* ---------- FAQ ---------- */
R({c:'faq', n:'FAQ with Expand All', d:'An FAQ list built on <details> with an "Expand all / Collapse all" control and smooth chevrons.', l:'Easy', s:'.clk-faqall', p:'center', tags:['faq','expand all','details'],
h:`<section class="clk-faqall">
  <div class="hd"><h2>Questions</h2><button type="button" aria-pressed="false">Expand all</button></div>
  <details><summary>Do I need to know how to code?</summary><p>No. Copy the snippet and paste it into your builder's custom code block.</p></details>
  <details><summary>Which builders are supported?</summary><p>Systeme.io, HighLevel, WordPress, Wix, Shopify, Webflow, Squarespace, ClickFunnels, Kartra and any site that accepts HTML.</p></details>
  <details><summary>Can I use components for client work?</summary><p>Yes, you can use them in unlimited client projects.</p></details>
  <details><summary>Will it slow down my page?</summary><p>Components are plain HTML/CSS with small, optional JavaScript and no external libraries.</p></details>
</section>`,
css:`.clk-faqall{width:min(640px,100%);box-sizing:border-box;font:15px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clk-faqall .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.clk-faqall h2{margin:0;color:#F5F5F0;font:800 28px "Space Grotesk",Inter,sans-serif}
.clk-faqall .hd button{padding:8px 14px;border:1px solid #343A3F;border-radius:999px;background:none;color:#B9F36B;font:600 13px Inter,sans-serif;cursor:pointer}
.clk-faqall .hd button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clk-faqall details{border-bottom:1px solid #343A3F}
.clk-faqall summary{display:flex;justify-content:space-between;gap:12px;padding:16px 0;list-style:none;cursor:pointer;color:#F5F5F0;font-weight:600}
.clk-faqall summary::-webkit-details-marker{display:none}
.clk-faqall summary::after{content:"";flex:none;width:9px;height:9px;margin-top:5px;border-right:2px solid #B9F36B;border-bottom:2px solid #B9F36B;transform:rotate(45deg);transition:transform .25s}
.clk-faqall details[open] summary::after{transform:rotate(-135deg)}
.clk-faqall summary:focus-visible{outline:2px solid #A78BFA;outline-offset:2px;border-radius:4px}
.clk-faqall details p{margin:0 0 16px}
@media (prefers-reduced-motion:reduce){.clk-faqall,.clk-faqall *,.clk-faqall::before,.clk-faqall::after,.clk-faqall *::before,.clk-faqall *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clk-faqall');if(!s)return;var b=s.querySelector('.hd button'),ds=s.querySelectorAll('details');
  function sync(){var all=Array.prototype.every.call(ds,function(d){return d.open;});b.textContent=all?'Collapse all':'Expand all';b.setAttribute('aria-pressed',all?'true':'false');}
  b.addEventListener('click',function(){var open=b.getAttribute('aria-pressed')!=='true';ds.forEach(function(d){d.open=open;});sync();});
  ds.forEach(function(d){d.addEventListener('toggle',sync);});
})();`});

R({c:'faq', n:'FAQ with Contact Card Sidebar', d:'A two-column FAQ: questions on the left, a sticky "Still stuck?" contact card with response time on the right.', l:'Easy', s:'.clk-faqc', p:'full', tags:['faq','support','sidebar'],
h:`<section class="clk-faqc">
  <div class="qs">
    <h2>Frequently asked</h2>
    <details><summary>How do refunds work?</summary><p>Email us within 30 days of purchase and we'll refund you in full.</p></details>
    <details><summary>Do you offer team discounts?</summary><p>Yes, teams of 10+ get a reduced per-seat price automatically.</p></details>
    <details><summary>Can I cancel anytime?</summary><p>Yes. Cancel from your account settings and keep access until the end of the billing period.</p></details>
  </div>
  <aside><span class="ic" aria-hidden="true">💬</span><h3>Still stuck?</h3><p>Our team usually replies within one business day.</p><a href="#">Contact support</a></aside>
</section>`,
css:`.clk-faqc{display:grid;grid-template-columns:1.6fr 1fr;gap:30px;align-items:start;max-width:960px;margin:0 auto;padding:50px 20px;font:15px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clk-faqc h2{margin:0 0 14px;color:#F5F5F0;font:800 32px "Space Grotesk",Inter,sans-serif}
.clk-faqc details{margin-bottom:10px;padding:0 18px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.clk-faqc details[open]{border-color:#B9F36B}
.clk-faqc summary{padding:16px 0;cursor:pointer;color:#F5F5F0;font-weight:600}
.clk-faqc summary:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clk-faqc details p{margin:0 0 16px}
.clk-faqc aside{position:sticky;top:20px;padding:24px;border-radius:18px;background:linear-gradient(160deg,rgba(167,139,250,.18),#22272B 60%);border:1px solid #343A3F}
.clk-faqc .ic{font-size:28px}.clk-faqc h3{margin:8px 0 4px;color:#F5F5F0;font:700 20px "Space Grotesk",Inter,sans-serif}
.clk-faqc aside p{margin:0 0 16px}
.clk-faqc aside a{display:inline-block;padding:11px 18px;border-radius:10px;background:#A78BFA;color:#151719;font-weight:700;text-decoration:none}
.clk-faqc aside a:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
@media (max-width:720px){.clk-faqc{grid-template-columns:1fr}.clk-faqc aside{position:static}}`,
js:``});

/* ---------- FOOTERS ---------- */
R({c:'footers', n:'Giant Wordmark Footer', d:'A modern footer with link columns above a huge, cropped brand wordmark spanning the full width.', l:'Easy', s:'.clk-bigft', p:'full', tags:['wordmark','modern','footer'],
h:`<footer class="clk-bigft">
  <div class="cols">
    <div><h4>Product</h4><a href="#">Components</a><a href="#">Templates</a><a href="#">Pricing</a></div>
    <div><h4>Resources</h4><a href="#">Docs</a><a href="#">Learn</a><a href="#">Changelog</a></div>
    <div><h4>Company</h4><a href="#">About</a><a href="#">Contact</a><a href="#">Privacy</a></div>
    <div class="nl"><h4>Stay in the loop</h4><p>One email a month. New components, no spam.</p><a href="#" class="sub">Subscribe →</a></div>
  </div>
  <p class="word" aria-hidden="true">codely</p>
  <p class="cp">© 2026 Codely. All rights reserved.</p>
</footer>`,
css:`.clk-bigft{overflow:hidden;padding:50px 24px 20px;background:#151719;border-top:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-bigft .cols{display:grid;grid-template-columns:repeat(3,1fr) 1.5fr;gap:24px;max-width:1080px;margin:0 auto}
.clk-bigft h4{margin:0 0 12px;color:#F5F5F0;font-size:14px}
.clk-bigft .cols div{display:grid;align-content:start;gap:8px}
.clk-bigft a{color:#92999F;text-decoration:none}.clk-bigft a:hover,.clk-bigft a:focus-visible{color:#B9F36B;outline:none}
.clk-bigft .nl p{margin:0}.clk-bigft .sub{color:#B9F36B;font-weight:700}
.clk-bigft .word{margin:30px 0 -0.18em;text-align:center;font:900 clamp(80px,22vw,300px)/1 "Space Grotesk",Inter,sans-serif;letter-spacing:-.06em;background:linear-gradient(180deg,#343A3F,#151719);-webkit-background-clip:text;background-clip:text;color:transparent}
.clk-bigft .cp{position:relative;margin:0;text-align:center;font-size:12px}
@media (max-width:720px){.clk-bigft .cols{grid-template-columns:1fr 1fr}}
/* a11y: contrast and focus */.clk-bigft :focus-visible{outline:2px solid #B9F36B;outline-offset:2px}`,
js:``});

R({c:'footers', n:'Footer with Language and Theme Pickers', d:'A compact footer row with links, a language selector and a light/dark/system theme segmented control.', l:'Medium', s:'.clk-ftpick', p:'full', tags:['language','theme','footer'],
h:`<footer class="clk-ftpick">
  <nav aria-label="Footer"><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Cookies</a><a href="#">Status</a></nav>
  <div class="r">
    <label class="sr" for="clk-ftl">Language</label><select id="clk-ftl"><option>English</option><option>Filipino</option><option>Español</option><option>Deutsch</option></select>
    <div class="th" role="radiogroup" aria-label="Theme">
      <button type="button" role="radio" aria-checked="false" aria-label="Light">☀</button><button type="button" role="radio" aria-checked="true" aria-label="Dark" tabindex="-1">☾</button><button type="button" role="radio" aria-checked="false" aria-label="System" tabindex="-1">⌂</button>
    </div>
  </div>
</footer>`,
css:`.clk-ftpick{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px;padding:18px 24px;background:#151719;border-top:1px solid #343A3F;font:13px Inter,system-ui,sans-serif}
.clk-ftpick nav{display:flex;gap:18px;flex-wrap:wrap}
.clk-ftpick a{color:#92999F;text-decoration:none}.clk-ftpick a:hover,.clk-ftpick a:focus-visible{color:#F5F5F0;outline:none;text-decoration:underline}
.clk-ftpick .r{display:flex;gap:10px;align-items:center}
.clk-ftpick select{padding:7px 10px;border-radius:8px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit}
.clk-ftpick .th{display:flex;padding:3px;border-radius:999px;border:1px solid #343A3F;background:#22272B}
.clk-ftpick .th button{width:30px;height:28px;border:0;border-radius:999px;background:none;color:#92999F;cursor:pointer}
.clk-ftpick .th button[aria-checked=true]{background:#343A3F;color:#B9F36B}
.clk-ftpick button:focus-visible,.clk-ftpick select:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clk-ftpick .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}`,
js:`(function(){
  var g=document.querySelector('.clk-ftpick .th');if(!g)return;var bs=g.querySelectorAll('button');
  function sel(b){bs.forEach(function(x){var on=x===b;x.setAttribute('aria-checked',on?'true':'false');x.tabIndex=on?0:-1;});b.focus();}
  bs.forEach(function(b,i){b.addEventListener('click',function(){sel(b);});b.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowDown'){e.preventDefault();sel(bs[(i+1)%bs.length]);}if(e.key==='ArrowLeft'||e.key==='ArrowUp'){e.preventDefault();sel(bs[(i-1+bs.length)%bs.length]);}});});
})();`});

R({c:'footers', n:'CTA Card Overlapping Footer', d:'A footer topped by a bright CTA card that overlaps the section above — a classic SaaS closer.', l:'Easy', s:'.clk-ovft', p:'full', tags:['cta','overlap','saas'],
h:`<div class="clk-ovft">
  <div class="card"><div><h3>Ready to build something great?</h3><p>Start free. No credit card needed.</p></div><a href="#">Get started</a></div>
  <footer><span class="logo">codely</span><nav aria-label="Footer"><a href="#">Docs</a><a href="#">Pricing</a><a href="#">Blog</a><a href="#">Contact</a></nav><small>© 2026 Codely</small></footer>
</div>`,
css:`.clk-ovft{padding-top:60px;font:14px Inter,system-ui,sans-serif}
.clk-ovft .card{position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:18px;max-width:900px;margin:0 auto -60px;padding:30px 34px;border-radius:22px;background:linear-gradient(120deg,#B9F36B,#A78BFA);color:#151719;box-sizing:border-box;width:calc(100% - 40px)}
.clk-ovft h3{margin:0 0 4px;font:800 clamp(22px,3vw,30px) "Space Grotesk",Inter,sans-serif}.clk-ovft .card p{margin:0}
.clk-ovft .card a{padding:14px 24px;border-radius:12px;background:#151719;color:#F5F5F0;font-weight:700;text-decoration:none}
.clk-ovft .card a:focus-visible{outline:2px solid #151719;outline-offset:3px}
.clk-ovft footer{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:96px 24px 26px;background:#22272B;color:#92999F}
.clk-ovft .logo{color:#F5F5F0;font:800 20px "Space Grotesk",Inter,sans-serif}
.clk-ovft nav{display:flex;gap:18px}.clk-ovft nav a{color:#92999F;text-decoration:none}.clk-ovft nav a:hover,.clk-ovft nav a:focus-visible{color:#B9F36B;outline:none}`,
js:``});

/* ---------- ROWS ---------- */
R({c:'rows', n:'Sticky Image Scrolling Steps', d:'A section where the image stays pinned on one side while numbered steps scroll past; the active step highlights.', l:'Medium', s:'.clk-sticky', p:'full', tags:['sticky','steps','scroll'],
h:`<section class="clk-sticky">
  <div class="pin"><img src="{{IMG}}" alt="Product preview"></div>
  <ol>
    <li><b>01</b><h3>Pick a component</h3><p>Browse by category or search for exactly what you need.</p></li>
    <li><b>02</b><h3>Make it yours</h3><p>Apply your Brand Kit or tweak colours right in the playground.</p></li>
    <li><b>03</b><h3>Paste and publish</h3><p>Copy the code into your builder. It just works.</p></li>
  </ol>
</section>`,
css:`.clk-sticky{display:grid;grid-template-columns:1fr 1fr;gap:40px;max-width:1040px;margin:0 auto;padding:50px 20px;font:16px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clk-sticky .pin{position:sticky;top:40px;align-self:start}
.clk-sticky .pin img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:20px;border:1px solid #343A3F}
.clk-sticky ol{list-style:none;margin:0;padding:0}
.clk-sticky li{min-height:300px;padding:30px 0;opacity:.35;transition:opacity .4s}
.clk-sticky li.on{opacity:1}
.clk-sticky b{color:#B9F36B;font:600 14px "JetBrains Mono",monospace}
.clk-sticky h3{margin:8px 0;color:#F5F5F0;font:800 clamp(24px,3vw,32px) "Space Grotesk",Inter,sans-serif}
.clk-sticky p{margin:0}
@media (max-width:720px){.clk-sticky{grid-template-columns:1fr}.clk-sticky .pin{position:static}.clk-sticky li{min-height:0;opacity:1}}
@media (prefers-reduced-motion:reduce){.clk-sticky,.clk-sticky *,.clk-sticky::before,.clk-sticky::after,.clk-sticky *::before,.clk-sticky *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clk-sticky');if(!s||!('IntersectionObserver' in window))return;var li=s.querySelectorAll('li');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){li.forEach(function(l){l.classList.remove('on');});e.target.classList.add('on');}});},{rootMargin:'-45% 0px -45% 0px'});
  li.forEach(function(l){io.observe(l);});li[0].classList.add('on');
})();`});

R({c:'rows', n:'Logo Strip with Caption', d:'A clean "trusted by teams at" strip of text-based placeholder logos in muted grey that brighten on hover.', l:'Easy', s:'.clk-logos', p:'full', tags:['logos','social proof','strip'],
h:`<section class="clk-logos"><p>Built for teams like yours</p><ul><li>NORTHWIND</li><li>Acme&nbsp;Co</li><li>◆ Lumen</li><li>orbit/labs</li><li>Pinecone</li><li>HALCYON</li></ul><small>Placeholder names: replace with logos you have permission to use.</small></section>`,
css:`.clk-logos{padding:40px 20px;text-align:center;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-logos p{margin:0 0 18px;text-transform:uppercase;letter-spacing:.12em;font-size:12px}
.clk-logos ul{list-style:none;margin:0 auto 12px;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:20px 46px;max-width:900px}
.clk-logos li{color:#5c636a;font:800 22px "Space Grotesk",Inter,sans-serif;transition:color .2s}
.clk-logos li:hover{color:#F5F5F0}
.clk-logos small{font-size:11px;opacity:.6}
@media (prefers-reduced-motion:reduce){.clk-logos,.clk-logos *,.clk-logos::before,.clk-logos::after,.clk-logos *::before,.clk-logos *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

R({c:'rows', n:'Video Feature Row', d:'A split row with copy and bullet points next to a video thumbnail that opens a native <dialog> player.', l:'Medium', s:'.clk-vrow', p:'full', tags:['video','split','dialog'],
h:`<section class="clk-vrow">
  <div class="tx"><h2>See it in 90 seconds</h2><ul><li>Browse and preview components</li><li>Apply your brand colours</li><li>Paste into your page builder</li></ul></div>
  <button type="button" class="thumb" aria-label="Play product video"><img src="{{IMG}}" alt=""><span aria-hidden="true">▶</span></button>
  <dialog class="clk-vrow-dlg" aria-label="Product video"><button type="button" data-close aria-label="Close video">×</button><div class="frame">Your video embed goes here</div></dialog>
</section>`,
css:`.clk-vrow{display:grid;grid-template-columns:1fr 1.2fr;gap:40px;align-items:center;max-width:1040px;margin:0 auto;padding:50px 20px;font:16px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clk-vrow h2{margin:0 0 14px;color:#F5F5F0;font:800 clamp(28px,4vw,40px) "Space Grotesk",Inter,sans-serif}
.clk-vrow ul{margin:0;padding:0;list-style:none;display:grid;gap:10px}.clk-vrow li::before{content:"●";margin-right:10px;color:#B9F36B;font-size:10px;vertical-align:middle}
.clk-vrow .thumb{position:relative;padding:0;border:0;border-radius:18px;overflow:hidden;cursor:pointer;background:none}
.clk-vrow .thumb img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;transition:transform .4s}
.clk-vrow .thumb:hover img{transform:scale(1.04)}
.clk-vrow .thumb span{position:absolute;left:50%;top:50%;display:grid;place-items:center;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;background:#B9F36B;color:#151719;font-size:24px;box-shadow:0 0 0 10px rgba(185,243,107,.25)}
.clk-vrow .thumb:focus-visible{outline:3px solid #A78BFA;outline-offset:3px}
.clk-vrow-dlg{width:min(860px,94vw);padding:0;border:0;border-radius:16px;background:#000;overflow:hidden}
.clk-vrow-dlg::backdrop{background:rgba(0,0,0,.8)}
.clk-vrow-dlg .frame{display:grid;place-items:center;aspect-ratio:16/9;color:#92999F;font:15px Inter,sans-serif}
.clk-vrow-dlg button{position:absolute;right:10px;top:10px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.15);color:#fff;font-size:20px;cursor:pointer}
@media (max-width:720px){.clk-vrow{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clk-vrow,.clk-vrow *,.clk-vrow::before,.clk-vrow::after,.clk-vrow *::before,.clk-vrow *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clk-vrow');if(!s)return;var d=s.querySelector('dialog');if(!d.showModal)return;
  s.querySelector('.thumb').addEventListener('click',function(){d.showModal();});
  d.querySelector('[data-close]').addEventListener('click',function(){d.close();});
  d.addEventListener('click',function(e){if(e.target===d)d.close();});
})();`});

/* ---------- LAYOUTS ---------- */
R({c:'layouts', n:'Docs Three-Pane Layout', d:'A documentation layout: left nav, centered readable content and a right "on this page" rail, collapsing to one column on mobile.', l:'Medium', s:'.clk-docs', p:'full', tags:['docs','three column','layout'],
h:`<div class="clk-docs">
  <nav class="side" aria-label="Docs"><h4>Getting started</h4><a href="#" aria-current="page">Introduction</a><a href="#">Installation</a><a href="#">Brand Kits</a><h4>Guides</h4><a href="#">Systeme.io</a><a href="#">WordPress</a><a href="#">Webflow</a></nav>
  <main><p class="crumb">Docs / Getting started</p><h1>Introduction</h1><p>Codely is a library of copy-paste UI components. Each one is plain HTML, CSS and a little JavaScript, so it works in any builder.</p><h2 id="clk-d-how">How it works</h2><p>Find a component, preview it on any device, then copy the code into your page.</p><h2 id="clk-d-next">Next steps</h2><p>Set up a Brand Kit so every component matches your colours.</p></main>
  <aside aria-label="On this page"><h4>On this page</h4><a href="#clk-d-how">How it works</a><a href="#clk-d-next">Next steps</a></aside>
</div>`,
css:`.clk-docs{display:grid;grid-template-columns:220px minmax(0,1fr) 180px;gap:36px;max-width:1180px;margin:0 auto;padding:30px 20px;font:15px/1.7 Inter,system-ui,sans-serif;color:#92999F}
.clk-docs .side,.clk-docs aside{display:grid;align-content:start;gap:2px;position:sticky;top:20px;align-self:start}
.clk-docs h4{margin:14px 0 6px;color:#F5F5F0;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.clk-docs .side a,.clk-docs aside a{padding:5px 10px;border-radius:8px;color:#92999F;text-decoration:none;font-size:14px}
.clk-docs .side a:hover,.clk-docs aside a:hover{color:#F5F5F0}
.clk-docs .side a[aria-current]{background:rgba(185,243,107,.1);color:#B9F36B}
.clk-docs a:focus-visible{outline:2px solid #A78BFA;outline-offset:1px}
.clk-docs main{max-width:68ch}
.clk-docs .crumb{margin:0;font-size:13px}
.clk-docs h1{margin:4px 0 12px;color:#F5F5F0;font:800 38px "Space Grotesk",Inter,sans-serif}
.clk-docs h2{margin:28px 0 6px;color:#F5F5F0;font:700 22px "Space Grotesk",Inter,sans-serif}
@media (max-width:980px){.clk-docs{grid-template-columns:200px minmax(0,1fr)}.clk-docs aside{display:none}}
@media (max-width:640px){.clk-docs{grid-template-columns:1fr}.clk-docs .side{position:static;grid-auto-flow:column;overflow-x:auto}.clk-docs .side h4{display:none}}`,
js:``});

R({c:'layouts', n:'Split Screen Scroll Layout', d:'A 50/50 layout where the left half is a fixed brand panel and the right half scrolls through content sections.', l:'Easy', s:'.clk-ssplit', p:'full', tags:['split screen','sticky','portfolio'],
h:`<div class="clk-ssplit">
  <div class="fix"><h2>Studio<br>Notes</h2><p>Field notes on design systems, by the Codely team.</p></div>
  <div class="scroll">
    <article><small>01</small><h3>Tokens before components</h3><p>Decide your colour, spacing and type scales first. Everything else gets easier.</p></article>
    <article><small>02</small><h3>Motion with purpose</h3><p>Animate to explain change, not to decorate it. Respect reduced motion.</p></article>
    <article><small>03</small><h3>Write the empty states</h3><p>The first screen most users see is empty. Make it helpful.</p></article>
  </div>
</div>`,
css:`.clk-ssplit{display:grid;grid-template-columns:1fr 1fr;min-height:100%;font:16px/1.6 Inter,system-ui,sans-serif}
.clk-ssplit .fix{position:sticky;top:0;align-self:start;height:min(100vh,620px);display:flex;flex-direction:column;justify-content:flex-end;padding:40px;box-sizing:border-box;background:#B9F36B;color:#151719}
.clk-ssplit .fix h2{margin:0 0 10px;font:900 clamp(44px,7vw,90px)/.9 "Space Grotesk",Inter,sans-serif;letter-spacing:-.04em}
.clk-ssplit .fix p{margin:0;max-width:300px}
.clk-ssplit .scroll{padding:20px 40px}
.clk-ssplit article{min-height:320px;padding:30px 0;border-bottom:1px solid #343A3F;color:#92999F}
.clk-ssplit small{color:#A78BFA;font:600 13px "JetBrains Mono",monospace}
.clk-ssplit h3{margin:8px 0;color:#F5F5F0;font:800 28px "Space Grotesk",Inter,sans-serif}
@media (max-width:720px){.clk-ssplit{grid-template-columns:1fr}.clk-ssplit .fix{position:static;height:auto;min-height:260px}.clk-ssplit .scroll{padding:10px 20px}.clk-ssplit article{min-height:0}}`,
js:``});

/* ---------- TEAM ---------- */
R({c:'team', n:'Team Carousel with Roles Filter', d:'A horizontal snap carousel of team cards with role filter chips and arrow buttons.', l:'Medium', s:'.clk-teamc', p:'full', tags:['team','carousel','filter'],
h:`<section class="clk-teamc">
  <div class="hd"><h2>Meet the team</h2><div class="nav"><button type="button" data-d="-1" aria-label="Previous">←</button><button type="button" data-d="1" aria-label="Next">→</button></div></div>
  <div class="chips" role="group" aria-label="Filter by team"><button type="button" aria-pressed="true" data-r="all">Everyone</button><button type="button" aria-pressed="false" data-r="design">Design</button><button type="button" aria-pressed="false" data-r="eng">Engineering</button></div>
  <ul class="track">
    <li data-r="design"><img src="{{IMG}}" alt=""><strong>Team Member</strong><span>Product Designer</span></li>
    <li data-r="eng"><img src="{{IMG}}" alt="" style="filter:hue-rotate(80deg)"><strong>Team Member</strong><span>Frontend Engineer</span></li>
    <li data-r="design"><img src="{{IMG}}" alt="" style="filter:hue-rotate(160deg)"><strong>Team Member</strong><span>Brand Designer</span></li>
    <li data-r="eng"><img src="{{IMG}}" alt="" style="filter:hue-rotate(240deg)"><strong>Team Member</strong><span>Platform Engineer</span></li>
    <li data-r="eng"><img src="{{IMG}}" alt="" style="filter:hue-rotate(300deg)"><strong>Team Member</strong><span>AI Engineer</span></li>
  </ul>
</section>`,
css:`.clk-teamc{max-width:1040px;margin:0 auto;padding:40px 20px;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-teamc .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.clk-teamc h2{margin:0;color:#F5F5F0;font:800 clamp(26px,4vw,38px) "Space Grotesk",Inter,sans-serif}
.clk-teamc .nav{display:flex;gap:6px}.clk-teamc .nav button{width:42px;height:42px;border:1px solid #343A3F;border-radius:50%;background:#22272B;color:#F5F5F0;cursor:pointer}
.clk-teamc .chips{display:flex;gap:6px;margin-bottom:18px;flex-wrap:wrap}
.clk-teamc .chips button{padding:7px 14px;border:1px solid #343A3F;border-radius:999px;background:none;color:#92999F;font:600 13px Inter,sans-serif;cursor:pointer}
.clk-teamc .chips button[aria-pressed=true]{background:#F5F5F0;color:#151719;border-color:#F5F5F0}
.clk-teamc button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clk-teamc [hidden]{display:none!important}.clk-teamc .track{list-style:none;margin:0;padding:0 0 10px;display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:thin}
.clk-teamc li{flex:0 0 220px;scroll-snap-align:start;display:grid;gap:2px}
.clk-teamc li img{width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:16px;margin-bottom:8px}
.clk-teamc strong{color:#F5F5F0;font-size:16px}
@media (prefers-reduced-motion:reduce){.clk-teamc .track{scroll-behavior:auto}}`,
js:`(function(){
  var s=document.querySelector('.clk-teamc');if(!s)return;var t=s.querySelector('.track'),cs=s.querySelectorAll('.chips button');
  s.querySelectorAll('[data-d]').forEach(function(b){b.addEventListener('click',function(){t.scrollBy({left:+b.getAttribute('data-d')*234,behavior:'smooth'});});});
  cs.forEach(function(c){c.addEventListener('click',function(){cs.forEach(function(x){x.setAttribute('aria-pressed','false');});c.setAttribute('aria-pressed','true');var r=c.getAttribute('data-r');
    t.querySelectorAll('li').forEach(function(l){l.hidden=r!=='all'&&l.getAttribute('data-r')!==r;});t.scrollLeft=0;});});
})();`});

R({c:'team', n:'Hiring Banner Card', d:'A "We\'re hiring" card with open role count, perks chips and a link to the careers page.', l:'Easy', s:'.clk-hire', p:'center', tags:['hiring','careers','banner'],
h:`<a href="#" class="clk-hire"><span class="tag">We're hiring</span><h3>Help us build the future of no-code design</h3><ul><li>Remote-first</li><li>4-day weeks</li><li>Learning budget</li></ul><span class="go">See 4 open roles →</span></a>`,
css:`.clk-hire{display:block;width:min(460px,100%);box-sizing:border-box;padding:26px;border-radius:20px;background:radial-gradient(circle at 100% 0,rgba(167,139,250,.3),transparent 55%),#22272B;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;font:14px Inter,system-ui,sans-serif;transition:border-color .2s,transform .2s}
.clk-hire:hover{border-color:#A78BFA;transform:translateY(-3px)}
.clk-hire:focus-visible{outline:2px solid #B9F36B;outline-offset:3px}
.clk-hire .tag{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:rgba(185,243,107,.12);color:#B9F36B;font-weight:700;font-size:12px}
.clk-hire .tag::before{content:"";width:7px;height:7px;border-radius:50%;background:#B9F36B}
.clk-hire h3{margin:14px 0;font:800 22px/1.25 "Space Grotesk",Inter,sans-serif}
.clk-hire ul{list-style:none;margin:0 0 18px;padding:0;display:flex;flex-wrap:wrap;gap:6px}
.clk-hire li{padding:5px 10px;border-radius:999px;background:#2B3136;color:#92999F;font-size:12px}
.clk-hire .go{color:#A78BFA;font-weight:700}
@media (prefers-reduced-motion:reduce){.clk-hire,.clk-hire *,.clk-hire::before,.clk-hire::after,.clk-hire *::before,.clk-hire *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

/* ---------- BLOG ---------- */
R({c:'blog', n:'Article Reading Time Header', d:'A blog post header with category, title, author, date, a computed reading time and a share row.', l:'Easy', s:'.clk-arthd', p:'center', tags:['article','reading time','header'],
h:`<header class="clk-arthd">
  <a href="#" class="cat">Design systems</a>
  <h1>How to build a component library people actually use</h1>
  <div class="meta"><img src="{{IMG}}" alt=""><span><strong>Author Name</strong><small><time datetime="2026-12-09">Dec 9, 2026</time> · <span data-rt>6 min read</span></small></span>
    <div class="share"><a href="#" aria-label="Share on X">X</a><a href="#" aria-label="Share on LinkedIn">in</a><button type="button" aria-label="Copy link">🔗</button></div></div>
</header>`,
css:`.clk-arthd{width:min(760px,100%);box-sizing:border-box;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-arthd .cat{display:inline-block;padding:5px 12px;border-radius:999px;background:rgba(185,243,107,.12);color:#B9F36B;font-weight:700;font-size:12px;text-decoration:none}
.clk-arthd h1{margin:14px 0 20px;color:#F5F5F0;font:800 clamp(30px,5vw,48px)/1.1 "Space Grotesk",Inter,sans-serif}
.clk-arthd .meta{display:flex;align-items:center;gap:12px;padding-top:18px;border-top:1px solid #343A3F}
.clk-arthd .meta img{width:44px;height:44px;border-radius:50%;object-fit:cover}
.clk-arthd .meta>span{display:grid}.clk-arthd strong{color:#F5F5F0}
.clk-arthd .share{display:flex;gap:6px;margin-left:auto}
.clk-arthd .share a,.clk-arthd .share button{display:grid;place-items:center;width:36px;height:36px;border:1px solid #343A3F;border-radius:50%;background:none;color:#F5F5F0;text-decoration:none;font:700 13px Inter,sans-serif;cursor:pointer}
.clk-arthd .share a:hover,.clk-arthd .share button:hover{border-color:#B9F36B}
.clk-arthd a:focus-visible,.clk-arthd button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:``});

R({c:'blog', n:'Newsletter Archive List', d:'A minimal list of past newsletter issues with issue number, date and title, with an inline subscribe box on top.', l:'Easy', s:'.clk-nlarch', p:'center', tags:['newsletter','archive','list'],
h:`<section class="clk-nlarch">
  <form><label for="clk-na-e">Get the next issue</label><div><input id="clk-na-e" type="email" placeholder="you@email.com" autocomplete="email" required><button type="submit">Subscribe</button></div></form>
  <ol reversed>
    <li><a href="#"><span>#24</span><b>Designing for the empty state</b><time datetime="2026-12-01">Dec 1</time></a></li>
    <li><a href="#"><span>#23</span><b>Five hero layouts that still work</b><time datetime="2026-11-17">Nov 17</time></a></li>
    <li><a href="#"><span>#22</span><b>Motion that respects your users</b><time datetime="2026-11-03">Nov 3</time></a></li>
    <li><a href="#"><span>#21</span><b>Colour contrast, quickly explained</b><time datetime="2026-10-20">Oct 20</time></a></li>
  </ol>
</section>`,
css:`.clk-nlarch{width:min(620px,100%);box-sizing:border-box;font:15px Inter,system-ui,sans-serif;color:#92999F}
.clk-nlarch form{padding:20px;border-radius:16px;background:#22272B;border:1px solid #343A3F;margin-bottom:20px}
.clk-nlarch label{display:block;margin-bottom:10px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clk-nlarch form div{display:flex;gap:8px}
.clk-nlarch input{flex:1;min-width:0;padding:11px 14px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:inherit}
.clk-nlarch input:focus{outline:2px solid #B9F36B;border-color:transparent}
.clk-nlarch button{padding:0 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;cursor:pointer}
.clk-nlarch ol{list-style:none;margin:0;padding:0}
.clk-nlarch li a{display:grid;grid-template-columns:50px 1fr auto;gap:12px;align-items:baseline;padding:14px 6px;border-bottom:1px solid #343A3F;color:inherit;text-decoration:none;transition:background .2s}
.clk-nlarch li a:hover,.clk-nlarch li a:focus-visible{background:#22272B;outline:none}
.clk-nlarch li span{color:#A78BFA;font:600 13px "JetBrains Mono",monospace}
.clk-nlarch li b{color:#F5F5F0;font-weight:600}
.clk-nlarch time{font-size:13px}
@media (prefers-reduced-motion:reduce){.clk-nlarch,.clk-nlarch *,.clk-nlarch::before,.clk-nlarch::after,.clk-nlarch *::before,.clk-nlarch *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var f=document.querySelector('.clk-nlarch form');if(!f)return;f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('button').textContent='Subscribed ✓';});})();`});

/* ---------- STATS ---------- */
R({c:'stats', n:'Stat Cards with Mini Bars', d:'KPI cards each with a big value, a change chip and a tiny bar chart for the last seven days.', l:'Easy', s:'.clk-sbars', p:'full', tags:['kpi','bars','dashboard'],
h:`<section class="clk-sbars">
  <article><small>Visitors</small><strong>8,420</strong><span class="up">▲ 12%</span><div class="b" aria-hidden="true"><i style="height:40%"></i><i style="height:55%"></i><i style="height:48%"></i><i style="height:70%"></i><i style="height:62%"></i><i style="height:85%"></i><i style="height:100%"></i></div></article>
  <article><small>Sign-ups</small><strong>312</strong><span class="up">▲ 4%</span><div class="b" aria-hidden="true"><i style="height:60%"></i><i style="height:50%"></i><i style="height:65%"></i><i style="height:58%"></i><i style="height:72%"></i><i style="height:68%"></i><i style="height:80%"></i></div></article>
  <article><small>Bounce rate</small><strong>38%</strong><span class="dn">▼ 3%</span><div class="b v" aria-hidden="true"><i style="height:90%"></i><i style="height:80%"></i><i style="height:84%"></i><i style="height:70%"></i><i style="height:66%"></i><i style="height:60%"></i><i style="height:55%"></i></div></article>
</section>`,
css:`.clk-sbars{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:14px;max-width:900px;margin:0 auto;padding:30px 20px;font:13px Inter,system-ui,sans-serif;color:#92999F}
.clk-sbars article{display:grid;grid-template-columns:1fr auto;align-items:end;gap:4px 10px;padding:18px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clk-sbars small{grid-column:1/-1;text-transform:uppercase;letter-spacing:.08em;font-size:11px}
.clk-sbars strong{color:#F5F5F0;font:800 30px "Space Grotesk",Inter,sans-serif}
.clk-sbars .up,.clk-sbars .dn{justify-self:end;padding:3px 8px;border-radius:999px;font-weight:700;font-size:12px}
.clk-sbars .up{background:rgba(185,243,107,.12);color:#B9F36B}.clk-sbars .dn{background:rgba(167,139,250,.15);color:#A78BFA}
.clk-sbars .b{grid-column:1/-1;display:flex;align-items:flex-end;gap:4px;height:44px;margin-top:10px}
.clk-sbars .b i{flex:1;border-radius:3px 3px 0 0;background:#343A3F}.clk-sbars .b i:last-child{background:#B9F36B}.clk-sbars .b.v i:last-child{background:#A78BFA}`,
js:``});

R({c:'stats', n:'Impact Numbers with Icons', d:'A mission/impact stats band — icons above large numbers with short captions, counting up when visible.', l:'Medium', s:'.clk-impact', p:'full', tags:['impact','nonprofit','count up'],
h:`<section class="clk-impact">
  <div><span aria-hidden="true">🌱</span><strong data-to="1200">0</strong><p>trees planted (example)</p></div>
  <div><span aria-hidden="true">💧</span><strong data-to="85">0</strong><p>wells funded (example)</p></div>
  <div><span aria-hidden="true">📚</span><strong data-to="3400">0</strong><p>students supported (example)</p></div>
</section>`,
css:`.clk-impact{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px;max-width:900px;margin:0 auto;padding:50px 20px;text-align:center;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-impact span{display:block;font-size:34px;margin-bottom:6px}
.clk-impact strong{display:block;color:#B9F36B;font:800 clamp(38px,6vw,56px) "Space Grotesk",Inter,sans-serif}
.clk-impact p{margin:4px 0 0}
@media (prefers-reduced-motion:reduce){.clk-impact,.clk-impact *,.clk-impact::before,.clk-impact::after,.clk-impact *::before,.clk-impact *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clk-impact');if(!s)return;var els=s.querySelectorAll('[data-to]'),still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function run(){els.forEach(function(el){var to=+el.getAttribute('data-to');if(still){el.textContent=to.toLocaleString();return;}var t0=performance.now();
    (function f(now){var p=Math.min(1,(now-t0)/1600),e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e).toLocaleString();if(p<1)requestAnimationFrame(f);})(t0);});}
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){run();io.disconnect();}});io.observe(s);}else run();
})();`});

/* ---------- COMPARE ---------- */
R({c:'compare', n:'Plan Comparison Slider Cards', d:'Mobile-friendly comparison: swipeable plan cards with checkmark rows, snapping one at a time with dot indicators.', l:'Medium', s:'.clk-pcmp', p:'center', tags:['compare','mobile','swipe'],
h:`<section class="clk-pcmp" aria-label="Compare plans">
  <ul class="track">
    <li><h3>Free</h3><p class="pr">$0</p><ul><li class="y">50 components</li><li class="y">Copy code</li><li class="n">Brand Kits</li><li class="n">React export</li></ul></li>
    <li class="hot"><h3>Pro</h3><p class="pr">$19</p><ul><li class="y">All components</li><li class="y">Copy code</li><li class="y">Brand Kits</li><li class="y">React export</li></ul></li>
    <li><h3>Team</h3><p class="pr">$49</p><ul><li class="y">All components</li><li class="y">Shared kits</li><li class="y">Brand Kits</li><li class="y">Priority support</li></ul></li>
  </ul>
  <div class="dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
</section>`,
css:`.clk-pcmp{width:min(320px,100%);box-sizing:border-box;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clk-pcmp .track{list-style:none;margin:0;padding:0;display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none}
.clk-pcmp .track::-webkit-scrollbar{display:none}
.clk-pcmp .track>li{flex:0 0 100%;scroll-snap-align:center;padding:22px;border-radius:18px;background:#22272B;border:1px solid #343A3F;box-sizing:border-box}
.clk-pcmp .hot{border-color:#B9F36B!important}
.clk-pcmp h3{margin:0;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clk-pcmp .pr{margin:4px 0 14px;color:#F5F5F0;font:800 36px "Space Grotesk",Inter,sans-serif}
.clk-pcmp li ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.clk-pcmp .y{color:#F5F5F0}.clk-pcmp .y::before{content:"✓  ";color:#B9F36B;font-weight:800}
.clk-pcmp .n{text-decoration:line-through;opacity:.5}.clk-pcmp .n::before{content:"✕  "}
.clk-pcmp .dots{display:flex;justify-content:center;gap:6px;margin-top:12px}
.clk-pcmp .dots i{width:7px;height:7px;border-radius:50%;background:#343A3F;transition:width .2s}.clk-pcmp .dots i.on{width:20px;border-radius:7px;background:#B9F36B}
@media (prefers-reduced-motion:reduce){.clk-pcmp,.clk-pcmp *,.clk-pcmp::before,.clk-pcmp::after,.clk-pcmp *::before,.clk-pcmp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.clk-pcmp');if(!s)return;var t=s.querySelector('.track'),d=s.querySelectorAll('.dots i');
  t.addEventListener('scroll',function(){var i=Math.round(t.scrollLeft/(t.clientWidth+12));d.forEach(function(x,k){x.classList.toggle('on',k===i);});},{passive:true});
})();`});
