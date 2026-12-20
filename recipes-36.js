/* Codely — batch 14: filling thin categories (print, video, maps, countdown, bento, consent, compare,
   dividers, glass, team, images, onboarding, pricing, tooltips, empty, charts, errors, progress).
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0.
   No inline handlers, no class= inside JS strings (keeps React export clean). */

/* ============ PRINT ============ */
R({c:'print',n:'Printable Invoice Sheet',d:'A4-ready invoice with line items, totals and print styles that drop the dark theme.',l:'Medium',s:'.cl-inv',
h:`<article class="cl-inv"><header><div><strong>Northwind Studio</strong><span>12 Harbor Lane, Lisbon</span></div><div class="no"><span>Invoice</span><b>#2041</b></div></header><table><thead><tr><th>Item</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead><tbody><tr><td>Brand workshop</td><td>1</td><td>€1,200</td><td>€1,200</td></tr><tr><td>Landing page build</td><td>1</td><td>€2,400</td><td>€2,400</td></tr><tr><td>Revisions (hours)</td><td>6</td><td>€80</td><td>€480</td></tr></tbody><tfoot><tr><td colspan="3">Total due</td><td>€4,080</td></tr></tfoot></table><footer>Due 30 days from issue. Thank you for the work together.</footer></article>`,
css:`.cl-inv{max-width:620px;padding:32px;background:#1a1c1f;border:1px solid #2a2d31;border-radius:14px;color:#F5F5F0;font:400 14px/1.5 Inter,sans-serif}
.cl-inv header{display:flex;justify-content:space-between;gap:16px;margin-bottom:24px}
.cl-inv header span{display:block;color:#8b8f94;font-size:13px}
.cl-inv .no{text-align:right}.cl-inv .no b{font:700 22px "Space Grotesk",sans-serif;color:#B9F36B}
.cl-inv table{width:100%;border-collapse:collapse}
.cl-inv th{text-align:left;font:500 11px "JetBrains Mono",monospace;text-transform:uppercase;letter-spacing:.08em;color:#8b8f94;padding:8px 0;border-bottom:1px solid #2a2d31}
.cl-inv td{padding:10px 0;border-bottom:1px solid #222528}
.cl-inv th:not(:first-child),.cl-inv td:not(:first-child){text-align:right}
.cl-inv tfoot td{border:0;padding-top:16px;font-weight:700;font-size:16px}
.cl-inv footer{margin-top:24px;color:#8b8f94;font-size:13px}
@media print{.cl-inv{background:#fff;color:#111;border:0;max-width:none}.cl-inv .no b{color:#111}.cl-inv th,.cl-inv header span,.cl-inv footer{color:#555}.cl-inv td,.cl-inv th{border-color:#ddd}}`});

R({c:'print',n:'Print Page Button',d:'Button that opens the print dialog, hidden itself when printing.',l:'Easy',s:'.cl-print-btn',
h:`<button type="button" class="cl-print-btn"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 8V3h10v5M5 14H3V8h14v6h-2M6 12h8v5H6z"/></svg>Print this page</button>`,
css:`.cl-print-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 16px;background:#1e2024;color:#F5F5F0;border:1px solid #2f3237;border-radius:10px;font:500 14px Inter,sans-serif;cursor:pointer}
.cl-print-btn svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linejoin:round}
.cl-print-btn:hover{border-color:#B9F36B}.cl-print-btn:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media print{.cl-print-btn{display:none}}`,
js:`(function(){var b=document.querySelector('.cl-print-btn');if(b)b.addEventListener('click',function(){window.print()})})()`});

/* ============ VIDEO ============ */
R({c:'video',n:'Chapter Jump Player',d:'Player frame with a clickable chapter list that marks the current chapter.',l:'Medium',s:'.cl-chapters',
h:`<div class="cl-chapters"><div class="screen" aria-hidden="true"><span>02:14</span></div><ol><li><button type="button" aria-current="true"><time>00:00</time>Intro</button></li><li><button type="button"><time>01:05</time>Setting up tokens</button></li><li><button type="button"><time>04:40</time>Building the hero</button></li><li><button type="button"><time>09:12</time>Motion pass</button></li></ol></div>`,
css:`.cl-chapters{display:grid;grid-template-columns:1.6fr 1fr;gap:12px;max-width:640px;font:400 14px Inter,sans-serif;color:#F5F5F0}
.cl-chapters .screen{aspect-ratio:16/9;border-radius:12px;background:radial-gradient(circle at 30% 40%,#2a3a1a,#151719 70%);display:flex;align-items:flex-end;padding:12px}
.cl-chapters .screen span{font:500 12px "JetBrains Mono",monospace;background:#0008;padding:3px 8px;border-radius:6px}
.cl-chapters ol{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
.cl-chapters button{width:100%;display:flex;gap:10px;align-items:baseline;text-align:left;padding:10px;border-radius:8px;border:0;background:none;color:#b6b9bd;font:inherit;cursor:pointer}
.cl-chapters button:hover{background:#1e2024;color:#F5F5F0}
.cl-chapters button[aria-current=true]{background:#1e2024;color:#F5F5F0;box-shadow:inset 2px 0 0 #B9F36B}
.cl-chapters time{font:500 12px "JetBrains Mono",monospace;color:#B9F36B}
@media(max-width:560px){.cl-chapters{grid-template-columns:1fr}}`,
js:`(function(){var w=document.querySelector('.cl-chapters');if(!w)return;var t=w.querySelector('.screen span');w.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;w.querySelectorAll('button').forEach(function(x){x.removeAttribute('aria-current')});b.setAttribute('aria-current','true');t.textContent=b.querySelector('time').textContent})})()`});

R({c:'video',n:'Video Testimonial Tile',d:'Portrait video tile with play affordance, name and role.',l:'Easy',s:'.cl-vtile',
h:`<figure class="cl-vtile"><button type="button" aria-label="Play testimonial from Ana Ruiz"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5l9 5.5-9 5.5z"/></svg></button><figcaption><strong>Ana Ruiz</strong><span>Design lead, Fieldnote</span></figcaption></figure>`,
css:`.cl-vtile{position:relative;width:220px;aspect-ratio:9/14;margin:0;border-radius:16px;overflow:hidden;background:linear-gradient(160deg,#3b2f5c,#151719 65%);font:400 13px Inter,sans-serif;color:#F5F5F0}
.cl-vtile button{position:absolute;top:50%;left:50%;translate:-50% -50%;width:56px;height:56px;border-radius:50%;border:1px solid #fff4;background:#fff2;backdrop-filter:blur(6px);cursor:pointer;display:grid;place-items:center;transition:scale .2s}
.cl-vtile button:hover{scale:1.08}.cl-vtile button:focus-visible{outline:2px solid #B9F36B;outline-offset:3px}
.cl-vtile svg{width:20px;height:20px;fill:#F5F5F0;margin-left:3px}
.cl-vtile figcaption{position:absolute;inset:auto 0 0;padding:16px;background:linear-gradient(transparent,#000a)}
.cl-vtile strong{display:block;font:600 15px "Space Grotesk",sans-serif}.cl-vtile span{color:#c9c9c9}
@media (prefers-reduced-motion:reduce){.cl-vtile,.cl-vtile *,.cl-vtile::before,.cl-vtile::after,.cl-vtile *::before,.cl-vtile *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ MAPS ============ */
R({c:'maps',n:'Store Locator Card',d:'Stylised map panel with pins and a list of nearby locations.',l:'Medium',s:'.cl-locator',
h:`<div class="cl-locator"><div class="map" aria-hidden="true"><i style="--x:30%;--y:40%"></i><i style="--x:62%;--y:28%" class="on"></i><i style="--x:48%;--y:70%"></i></div><ul><li><strong>Alfama</strong><span>0.4 km · Open until 20:00</span></li><li class="on"><strong>Chiado</strong><span>1.1 km · Open until 22:00</span></li><li><strong>Belém</strong><span>5.8 km · Closed today</span></li></ul></div>`,
css:`.cl-locator{display:grid;grid-template-columns:1.3fr 1fr;max-width:600px;border:1px solid #2a2d31;border-radius:14px;overflow:hidden;background:#1a1c1f;font:400 13px Inter,sans-serif;color:#F5F5F0}
.cl-locator .map{position:relative;min-height:220px;background:#16181b;background-image:linear-gradient(#22262a 1px,transparent 1px),linear-gradient(90deg,#22262a 1px,transparent 1px);background-size:28px 28px}
.cl-locator .map::before{content:"";position:absolute;inset:55% -10% auto -10%;height:18px;background:#1f2f3a;transform:rotate(-8deg)}
.cl-locator i{position:absolute;left:var(--x);top:var(--y);width:14px;height:14px;border-radius:50% 50% 50% 0;rotate:-45deg;background:#8b8f94}
.cl-locator i.on{background:#B9F36B;box-shadow:0 0 0 6px #B9F36B33}
.cl-locator ul{list-style:none;margin:0;padding:8px}
.cl-locator li{padding:12px;border-radius:10px}.cl-locator li.on{background:#22252a}
.cl-locator strong{display:block;font:600 14px "Space Grotesk",sans-serif}.cl-locator span{color:#8b8f94}
@media(max-width:520px){.cl-locator{grid-template-columns:1fr}}`});

R({c:'maps',n:'Route Summary Strip',d:'Origin to destination strip with distance, time and transport mode.',l:'Easy',s:'.cl-route',
h:`<div class="cl-route"><div class="pt"><span>From</span><strong>Studio</strong></div><div class="line" aria-hidden="true"></div><div class="meta"><strong>18 min</strong><span>4.2 km by bike</span></div><div class="line" aria-hidden="true"></div><div class="pt"><span>To</span><strong>Venue</strong></div></div>`,
css:`.cl-route{display:flex;align-items:center;gap:12px;padding:16px 20px;background:#1a1c1f;border:1px solid #2a2d31;border-radius:14px;font:400 13px Inter,sans-serif;color:#F5F5F0;max-width:560px}
.cl-route .pt span,.cl-route .meta span{display:block;color:#8b8f94;font-size:12px}
.cl-route strong{font:600 15px "Space Grotesk",sans-serif}
.cl-route .line{flex:1;height:2px;background:repeating-linear-gradient(90deg,#B9F36B 0 6px,transparent 6px 12px)}
.cl-route .meta{text-align:center}`});

/* ============ COUNTDOWN ============ */
R({c:'countdown',n:'Flip Digit Countdown',d:'Days, hours, minutes and seconds in split-flap tiles, counting to a set date.',l:'Medium',s:'.cl-flipcd',
h:`<div class="cl-flipcd" data-to="2027-03-01T09:00:00" role="timer" aria-label="Time until launch"><div><b>00</b><span>Days</span></div><div><b>00</b><span>Hours</span></div><div><b>00</b><span>Min</span></div><div><b>00</b><span>Sec</span></div></div>`,
css:`.cl-flipcd{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(4px,2vw,10px);width:min(100%,318px);font:500 11px "JetBrains Mono",monospace;color:#8b8f94;text-transform:uppercase;letter-spacing:.1em}
.cl-flipcd div{min-width:0;display:flex;flex-direction:column;align-items:center;gap:8px}
.cl-flipcd b{position:relative;display:block;width:100%;box-sizing:border-box;overflow-wrap:anywhere;padding:14px clamp(4px,2vw,8px);border-radius:10px;background:linear-gradient(#24272b 50%,#1c1e22 50%);color:#F5F5F0;font:700 clamp(22px,8vw,40px)/1 "Space Grotesk",sans-serif;text-align:center;letter-spacing:0}
.cl-flipcd b::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#0006}
@media (prefers-reduced-motion:reduce){.cl-flipcd,.cl-flipcd *,.cl-flipcd::before,.cl-flipcd::after,.cl-flipcd *::before,.cl-flipcd *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-flipcd');if(!w)return;var to=new Date(w.getAttribute('data-to')).getTime(),b=w.querySelectorAll('b');function p(n){return(n<10?'0':'')+n}function tick(){var s=Math.max(0,Math.floor((to-Date.now())/1000));b[0].textContent=p(Math.floor(s/86400));b[1].textContent=p(Math.floor(s/3600)%24);b[2].textContent=p(Math.floor(s/60)%60);b[3].textContent=p(s%60)}tick();setInterval(tick,1000)})()`});

R({c:'countdown',n:'Offer Ends Bar',d:'Slim announcement bar with a live hours-left countdown and a dismiss button.',l:'Easy',s:'.cl-offerbar',
h:`<div class="cl-offerbar" role="region" aria-label="Offer"><p>Early access pricing ends in <time>05:59:59</time></p><a href="#">Claim it</a><button type="button" aria-label="Dismiss">×</button></div>`,
css:`.cl-offerbar{display:flex;align-items:center;justify-content:center;gap:14px;padding:10px 44px;position:relative;background:#B9F36B;color:#151719;font:500 14px Inter,sans-serif}
.cl-offerbar p{margin:0}.cl-offerbar time{font:700 14px "JetBrains Mono",monospace}
.cl-offerbar a{color:#151719;font-weight:700}
.cl-offerbar button{position:absolute;right:12px;background:none;border:0;font-size:20px;line-height:1;color:#151719;cursor:pointer}
@media (prefers-reduced-motion:reduce){.cl-offerbar,.cl-offerbar *,.cl-offerbar::before,.cl-offerbar::after,.cl-offerbar *::before,.cl-offerbar *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-offerbar');if(!w)return;var t=w.querySelector('time'),end=Date.now()+6*3600e3;function p(n){return(n<10?'0':'')+n}setInterval(function(){var s=Math.max(0,Math.floor((end-Date.now())/1000));t.textContent=p(Math.floor(s/3600))+':'+p(Math.floor(s/60)%60)+':'+p(s%60)},1000);w.querySelector('button').addEventListener('click',function(){w.remove()})})()`});

/* ============ BENTO ============ */
R({c:'bento',n:'Product Stats Bento',d:'Five-tile bento with one large statement tile and four supporting metrics.',l:'Medium',s:'.cl-bento-stats',
h:`<section class="cl-bento-stats"><div class="big"><span>Shipped this quarter</span><strong>48 releases</strong><p>Weekly cadence, zero rollbacks since March.</p></div><div><span>Uptime</span><strong>99.98%</strong></div><div><span>p95 latency</span><strong>140 ms</strong></div><div class="acc"><span>New teams</span><strong>+312</strong></div><div><span>Support reply</span><strong>&lt; 2 h</strong></div></section>`,
css:`.cl-bento-stats{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:120px;gap:10px;max-width:720px;font:400 13px Inter,sans-serif;color:#F5F5F0}
.cl-bento-stats>div{padding:18px;border-radius:16px;background:#1a1c1f;border:1px solid #2a2d31;display:flex;flex-direction:column;justify-content:space-between}
.cl-bento-stats .big{grid-column:span 2;grid-row:span 2;background:radial-gradient(circle at 90% 10%,#B9F36B22,transparent 50%),#1a1c1f}
.cl-bento-stats span{color:#8b8f94}.cl-bento-stats strong{font:700 28px/1 "Space Grotesk",sans-serif}
.cl-bento-stats .big strong{font-size:48px}.cl-bento-stats p{margin:0;color:#b6b9bd}
.cl-bento-stats .acc{background:#A78BFA;border-color:#A78BFA;color:#151719}.cl-bento-stats .acc span{color:#151719b0}
@media(max-width:560px){.cl-bento-stats{grid-template-columns:1fr 1fr}}`});

R({c:'bento',n:'Media Bento Gallery',d:'Mixed-size gallery tiles with captions that fade in on hover and focus.',l:'Easy',s:'.cl-bento-media',
h:`<div class="cl-bento-media"><a href="#" class="t1"><span>Field notes</span></a><a href="#" class="t2"><span>Studio</span></a><a href="#" class="t4"><span>Archive</span></a></div>`,
css:`.cl-bento-media{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:160px 120px;gap:10px;max-width:620px;font:600 14px "Space Grotesk",sans-serif}
.cl-bento-media a{position:relative;border-radius:14px;overflow:hidden;display:flex;align-items:flex-end;padding:14px;color:#F5F5F0;text-decoration:none}
.cl-bento-media .t1{grid-row:span 2;background:linear-gradient(140deg,#2d4a1f,#151719)}
.cl-bento-media .t2{background:linear-gradient(140deg,#3b2f5c,#1a1c1f)}
.cl-bento-media .t4{background:linear-gradient(140deg,#4a3b1f,#1a1c1f)}
.cl-bento-media span{opacity:0;translate:0 6px;transition:.25s}
.cl-bento-media a:hover span,.cl-bento-media a:focus-visible span{opacity:1;translate:0}
.cl-bento-media a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media(hover:none){.cl-bento-media span{opacity:1;translate:0}}
@media (prefers-reduced-motion:reduce){.cl-bento-media,.cl-bento-media *,.cl-bento-media::before,.cl-bento-media::after,.cl-bento-media *::before,.cl-bento-media *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ CONSENT ============ */
R({c:'consent',n:'Cookie Choice Sheet',d:'Bottom sheet with three clear choices and per-category toggles.',l:'Medium',s:'.cl-cookie-sheet',
h:`<section class="cl-cookie-sheet" aria-labelledby="ccs-t"><h3 id="ccs-t">Your privacy choices</h3><p>We use cookies to run the site and, if you agree, to understand how it is used.</p><label><input type="checkbox" checked disabled> Essential <small>Always on</small></label><label><input type="checkbox"> Analytics</label><label><input type="checkbox"> Marketing</label><div class="row"><button type="button">Reject all</button><button type="button">Save choices</button><button type="button" class="pri">Accept all</button></div></section>`,
css:`.cl-cookie-sheet{max-width:440px;padding:20px;border-radius:16px;background:#1a1c1f;border:1px solid #2a2d31;font:400 14px/1.5 Inter,sans-serif;color:#F5F5F0}
.cl-cookie-sheet h3{margin:0 0 6px;font:600 17px "Space Grotesk",sans-serif}.cl-cookie-sheet p{margin:0 0 12px;color:#b6b9bd}
.cl-cookie-sheet label{display:flex;align-items:center;gap:10px;padding:8px 0;border-top:1px solid #24272b}
.cl-cookie-sheet small{margin-left:auto;color:#8b8f94}.cl-cookie-sheet input{accent-color:#B9F36B;width:16px;height:16px}
.cl-cookie-sheet .row{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}
.cl-cookie-sheet button{flex:1;padding:9px 12px;border-radius:10px;border:1px solid #2f3237;background:#1e2024;color:#F5F5F0;font:500 13px Inter,sans-serif;cursor:pointer}
.cl-cookie-sheet button.pri{background:#B9F36B;border-color:#B9F36B;color:#151719}`});

R({c:'compare',n:'Range Input Image Compare',d:'Drag or use arrow keys to compare two states of an image.',l:'Advanced',s:'.cl-ba',
h:`<div class="cl-ba" style="--p:50%"><div class="before" aria-hidden="true"><span>Before</span></div><div class="after" aria-hidden="true"><span>After</span></div><input type="range" min="0" max="100" value="50" aria-label="Comparison position"></div>`,
css:`.cl-ba{position:relative;max-width:560px;aspect-ratio:16/10;border-radius:14px;overflow:hidden;font:600 12px "JetBrains Mono",monospace;color:#F5F5F0}
.cl-ba .before,.cl-ba .after{position:absolute;inset:0;padding:12px}
.cl-ba .before{background:linear-gradient(135deg,#3a3d42,#1c1e21)}
.cl-ba .after{background:linear-gradient(135deg,#B9F36B,#A78BFA);clip-path:inset(0 0 0 var(--p));text-align:right;color:#151719}
.cl-ba::after{content:"";position:absolute;top:0;bottom:0;left:var(--p);width:2px;background:#F5F5F0;pointer-events:none}
.cl-ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}
.cl-ba input:focus-visible+*,.cl-ba:focus-within{outline:2px solid #B9F36B;outline-offset:2px}`,
js:`(function(){var w=document.querySelector('.cl-ba');if(!w)return;var r=w.querySelector('input');r.addEventListener('input',function(){w.style.setProperty('--p',r.value+'%')})})()`});

R({c:'compare',n:'Plan Difference Table',d:'Two-plan comparison that highlights only the rows where plans differ.',l:'Medium',s:'.cl-plandiff',
h:`<div class="cl-plandiff"><label><input type="checkbox"> Show differences only</label><table><thead><tr><th>Feature</th><th>Starter</th><th>Pro</th></tr></thead><tbody><tr><td>Components</td><td>All</td><td>All</td></tr><tr data-diff><td>Exports per month</td><td>50</td><td>Unlimited</td></tr><tr><td>Brand kits</td><td>1</td><td>1</td></tr><tr data-diff><td>Team seats</td><td>1</td><td>5</td></tr><tr data-diff><td>Priority support</td><td>No</td><td>Yes</td></tr></tbody></table></div>`,
css:`.cl-plandiff{max-width:520px;font:400 14px Inter,sans-serif;color:#F5F5F0}
.cl-plandiff label{display:flex;gap:8px;align-items:center;margin-bottom:10px;color:#b6b9bd}.cl-plandiff input{accent-color:#B9F36B}
.cl-plandiff table{width:100%;border-collapse:collapse;background:#1a1c1f;border-radius:12px;overflow:hidden}
.cl-plandiff th,.cl-plandiff td{padding:11px 14px;text-align:left;border-bottom:1px solid #24272b}
.cl-plandiff th{font:500 11px "JetBrains Mono",monospace;text-transform:uppercase;letter-spacing:.08em;color:#8b8f94}
.cl-plandiff tr[data-diff] td:last-child{color:#B9F36B;font-weight:600}
.cl-plandiff.only tbody tr:not([data-diff]){display:none}`,
js:`(function(){var w=document.querySelector('.cl-plandiff');if(!w)return;w.querySelector('input').addEventListener('change',function(e){w.classList.toggle('only',e.target.checked)})})()`});

/* ============ DIVIDERS ============ */
R({c:'dividers',n:'Section Number Divider',d:'Editorial divider with a section number, title and hairline rule.',l:'Easy',s:'.cl-numdiv',
h:`<div class="cl-numdiv" role="separator"><span>03</span><strong>Selected work</strong><i aria-hidden="true"></i></div>`,
css:`.cl-numdiv{display:flex;align-items:center;gap:14px;max-width:640px;color:#F5F5F0}
.cl-numdiv span{font:500 12px "JetBrains Mono",monospace;color:#B9F36B}
.cl-numdiv strong{font:600 14px "Space Grotesk",sans-serif;white-space:nowrap}
.cl-numdiv i{flex:1;height:1px;background:#2f3237}`});

R({c:'dividers',n:'Wave Edge Divider',d:'SVG wave that joins two sections of different colours.',l:'Easy',s:'.cl-wave',
h:`<div class="cl-wave"><div class="top"></div><svg viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0h1200v20c-150 30-300 30-450 10S450 0 300 20 75 50 0 30z"/></svg><div class="bottom"></div></div>`,
css:`.cl-wave{max-width:640px}.cl-wave .top{height:60px;background:#1a1c1f;border-radius:12px 12px 0 0}
.cl-wave svg{display:block;width:100%;height:40px;background:#B9F36B}.cl-wave path{fill:#1a1c1f}
.cl-wave .bottom{height:40px;background:#B9F36B;border-radius:0 0 12px 12px;margin-top:-1px}`});

/* ============ GLASS ============ */
R({c:'glass',n:'Glass Media Controls',d:'Frosted playback bar with track info over a colourful backdrop.',l:'Medium',s:'.cl-glass-player',
h:`<div class="cl-glass-player"><div class="bar"><div class="art" aria-hidden="true"></div><div class="meta"><strong>Low Tide</strong><span>Marlow Echo</span></div><button type="button" aria-label="Pause"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 4h3v12H6zM11 4h3v12h-3z"/></svg></button></div></div>`,
css:`.cl-glass-player{padding:48px 24px;border-radius:18px;background:radial-gradient(circle at 20% 30%,#A78BFA,transparent 45%),radial-gradient(circle at 80% 70%,#B9F36B,transparent 45%),#151719;max-width:520px}
.cl-glass-player .bar{display:flex;align-items:center;gap:12px;padding:10px;border-radius:14px;background:rgba(21,23,25,.45);backdrop-filter:blur(18px) saturate(1.4);border:1px solid rgba(255,255,255,.14);color:#F5F5F0;font:400 13px Inter,sans-serif}
.cl-glass-player .art{width:44px;height:44px;border-radius:10px;background:linear-gradient(135deg,#B9F36B,#A78BFA)}
.cl-glass-player .meta{flex:1}.cl-glass-player strong{display:block;font:600 14px "Space Grotesk",sans-serif}.cl-glass-player span{color:#d0d0d0}
.cl-glass-player button{width:40px;height:40px;border-radius:50%;border:0;background:#F5F5F0;cursor:pointer;display:grid;place-items:center}
.cl-glass-player svg{width:16px;height:16px;fill:#151719}
@supports not (backdrop-filter:blur(1px)){.cl-glass-player .bar{background:#1a1c1f}}`});

R({c:'glass',n:'Glass Sign In Panel',d:'Compact frosted sign-in form with a solid fallback where blur is unsupported.',l:'Medium',s:'.cl-glass-signin',
h:`<div class="cl-glass-signin"><form><h3>Welcome back</h3><label>Email<input type="email" autocomplete="email"></label><label>Password<input type="password" autocomplete="current-password"></label><button type="submit">Sign in</button></form></div>`,
css:`.cl-glass-signin{padding:40px 20px;border-radius:18px;background:conic-gradient(from 200deg at 70% 40%,#A78BFA,#151719,#B9F36B,#151719);max-width:460px}
.cl-glass-signin form{max-width:300px;margin:auto;padding:22px;border-radius:16px;background:rgba(21,23,25,.5);backdrop-filter:blur(20px);border:1px solid rgba(255,255,255,.15);display:flex;flex-direction:column;gap:12px;color:#F5F5F0;font:500 13px Inter,sans-serif}
.cl-glass-signin h3{margin:0 0 4px;font:600 20px "Space Grotesk",sans-serif}
.cl-glass-signin label{display:flex;flex-direction:column;gap:6px}
.cl-glass-signin input{padding:10px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.18);background:rgba(0,0,0,.25);color:#F5F5F0;font:400 14px Inter,sans-serif}
.cl-glass-signin input:focus{outline:2px solid #B9F36B;outline-offset:1px}
.cl-glass-signin button{padding:11px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:600 14px Inter,sans-serif;cursor:pointer}
@supports not (backdrop-filter:blur(1px)){.cl-glass-signin form{background:#1a1c1f}}
@media (max-width:319px){:where(body) .cl-glass-signin{padding:24px 10px}.cl-glass-signin form{padding:16px}.cl-glass-signin input{min-width:0;width:100%}}`,
js:`(function(){var f=document.querySelector('.cl-glass-signin form');if(f)f.addEventListener('submit',function(e){e.preventDefault()})})()`});

/* ============ TEAM ============ */
R({c:'team',n:'Team Directory List',d:'Compact searchable team list with role and location.',l:'Medium',s:'.cl-teamdir',
h:`<div class="cl-teamdir"><input type="search" placeholder="Filter people" aria-label="Filter people"><ul><li><span class="av">MK</span><div><strong>Maya Kern</strong><small>Engineering · Berlin</small></div></li><li><span class="av">TO</span><div><strong>Tomás Ortega</strong><small>Design · Madrid</small></div></li><li><span class="av">LN</span><div><strong>Lena Novak</strong><small>Research · Prague</small></div></li><li><span class="av">JA</span><div><strong>Jun Aoki</strong><small>Product · Tokyo</small></div></li></ul></div>`,
css:`.cl-teamdir{max-width:380px;font:400 13px Inter,sans-serif;color:#F5F5F0}
.cl-teamdir input{width:100%;box-sizing:border-box;padding:10px 12px;margin-bottom:8px;border-radius:10px;border:1px solid #2f3237;background:#1a1c1f;color:#F5F5F0;font:inherit}
.cl-teamdir input:focus{outline:2px solid #B9F36B;outline-offset:1px}
.cl-teamdir ul{list-style:none;margin:0;padding:0}
.cl-teamdir li{display:flex;gap:12px;align-items:center;padding:10px 6px;border-bottom:1px solid #24272b}
.cl-teamdir .av{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#24272b;font:600 12px "Space Grotesk",sans-serif;color:#B9F36B}
.cl-teamdir strong{display:block;font-weight:600}.cl-teamdir small{color:#8b8f94}`,
js:`(function(){var w=document.querySelector('.cl-teamdir');if(!w)return;var i=w.querySelector('input');i.addEventListener('input',function(){var q=i.value.toLowerCase();w.querySelectorAll('li').forEach(function(li){li.hidden=li.textContent.toLowerCase().indexOf(q)<0})})})()`});

R({c:'team',n:'Founder Quote Card',d:'Large portrait-free founder quote with signature line.',l:'Easy',s:'.cl-fquote',
h:`<figure class="cl-fquote"><blockquote>We build the tools we wished we had when we started. Every component ships the way we would ship it to a client.</blockquote><figcaption><strong>Iris Mendes</strong><span>Founder</span></figcaption></figure>`,
css:`.cl-fquote{max-width:560px;margin:0;padding:28px;border-left:3px solid #B9F36B;background:#1a1c1f;border-radius:0 14px 14px 0;color:#F5F5F0}
.cl-fquote blockquote{margin:0 0 16px;font:500 22px/1.4 "Space Grotesk",sans-serif}
.cl-fquote strong{font:600 14px Inter,sans-serif}.cl-fquote span{margin-left:8px;color:#8b8f94;font:400 13px Inter,sans-serif}`});

/* ============ IMAGES ============ */
R({c:'images',n:'Duotone Image Frame',d:'Applies a lime and violet duotone to any image with CSS blend modes.',l:'Easy',s:'.cl-duotone',
h:`<figure class="cl-duotone"><img src="{{IMG}}" alt="Sample photo in duotone"><figcaption>Duotone with blend modes</figcaption></figure>`,
css:`.cl-duotone{position:relative;max-width:420px;margin:0;border-radius:14px;overflow:hidden;background:#A78BFA;font:400 12px "JetBrains Mono",monospace;color:#F5F5F0}
.cl-duotone img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;filter:grayscale(1) contrast(1.15);mix-blend-mode:multiply}
.cl-duotone::after{content:"";position:absolute;inset:0;background:#B9F36B;mix-blend-mode:lighten;pointer-events:none}
.cl-duotone figcaption{position:absolute;left:12px;bottom:12px;z-index:1;background:#151719cc;padding:4px 8px;border-radius:6px}`});

R({c:'images',n:'Hover Zoom Thumbnail Grid',d:'Thumbnail grid where each image zooms gently inside its frame on hover.',l:'Easy',s:'.cl-zoomgrid',
h:`<div class="cl-zoomgrid"><a href="#"><img src="{{IMG}}" alt="Project one"></a><a href="#"><img src="{{IMG}}" alt="Project two"></a><a href="#"><img src="{{IMG}}" alt="Project three"></a></div>`,
css:`.cl-zoomgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:560px}
.cl-zoomgrid a{border-radius:12px;overflow:hidden;display:block}
.cl-zoomgrid img{display:block;width:100%;aspect-ratio:1;object-fit:cover;transition:scale .5s cubic-bezier(.2,.7,.2,1)}
.cl-zoomgrid a:hover img,.cl-zoomgrid a:focus-visible img{scale:1.08}
.cl-zoomgrid a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media(prefers-reduced-motion:reduce){.cl-zoomgrid img{transition:none}}`});

/* ============ ONBOARDING ============ */
R({c:'onboarding',n:'Setup Checklist Card',d:'Getting-started checklist with progress that updates as items are ticked.',l:'Medium',s:'.cl-setup',
h:`<section class="cl-setup" aria-labelledby="cs-t"><header><h3 id="cs-t">Get set up</h3><span><b>1</b> of 4 done</span></header><div class="bar"><i></i></div><label><input type="checkbox" checked> Create your workspace</label><label><input type="checkbox"> Pick a brand kit</label><label><input type="checkbox"> Save your first component</label><label><input type="checkbox"> Invite a teammate</label></section>`,
css:`.cl-setup{max-width:360px;padding:20px;border-radius:16px;background:#1a1c1f;border:1px solid #2a2d31;font:400 14px Inter,sans-serif;color:#F5F5F0}
.cl-setup header{display:flex;justify-content:space-between;align-items:baseline}.cl-setup h3{margin:0;font:600 17px "Space Grotesk",sans-serif}
.cl-setup header span{color:#8b8f94;font-size:12px}
.cl-setup .bar{height:6px;border-radius:3px;background:#24272b;margin:12px 0 8px;overflow:hidden}
.cl-setup .bar i{display:block;height:100%;width:25%;background:#B9F36B;transition:width .3s}
.cl-setup label{display:flex;gap:10px;align-items:center;padding:9px 0;cursor:pointer}
.cl-setup input{accent-color:#B9F36B;width:16px;height:16px}
.cl-setup input:checked+*,.cl-setup label:has(input:checked){color:#8b8f94;text-decoration:line-through}
@media (prefers-reduced-motion:reduce){.cl-setup,.cl-setup *,.cl-setup::before,.cl-setup::after,.cl-setup *::before,.cl-setup *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-setup');if(!w)return;var c=w.querySelectorAll('input'),b=w.querySelector('header b'),i=w.querySelector('.bar i');function u(){var n=0;c.forEach(function(x){if(x.checked)n++});b.textContent=n;i.style.width=(n/c.length*100)+'%'}w.addEventListener('change',u);u()})()`});

R({c:'onboarding',n:'Role Picker Step',d:'First-run step asking what the person does, with large selectable cards.',l:'Easy',s:'.cl-rolepick',
h:`<fieldset class="cl-rolepick"><legend>What best describes you?</legend><label><input type="radio" name="role" checked><span><strong>Designer</strong><small>I shape how things look</small></span></label><label><input type="radio" name="role"><span><strong>Developer</strong><small>I build and ship</small></span></label><label><input type="radio" name="role"><span><strong>Founder</strong><small>I do a bit of both</small></span></label></fieldset>`,
css:`.cl-rolepick{border:0;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:560px;font:400 13px Inter,sans-serif;color:#F5F5F0}
.cl-rolepick legend{grid-column:1/-1;font:600 18px "Space Grotesk",sans-serif;margin-bottom:12px}
.cl-rolepick input{position:absolute;opacity:0}
.cl-rolepick span{display:block;padding:16px;border-radius:14px;border:1px solid #2a2d31;background:#1a1c1f;cursor:pointer;height:100%;box-sizing:border-box}
.cl-rolepick strong{display:block;font:600 15px "Space Grotesk",sans-serif;margin-bottom:4px}.cl-rolepick small{color:#8b8f94}
.cl-rolepick input:checked+span{border-color:#B9F36B;box-shadow:inset 0 0 0 1px #B9F36B}
.cl-rolepick input:focus-visible+span{outline:2px solid #B9F36B;outline-offset:2px}
@media(max-width:520px){.cl-rolepick{grid-template-columns:1fr}}`});

/* ============ PRICING ============ */
R({c:'pricing',n:'Usage Based Pricing Slider',d:'Slide to an expected volume and see the monthly price update.',l:'Medium',s:'.cl-usage-price',
h:`<div class="cl-usage-price"><label for="up-r">Monthly exports <output>1,000</output></label><input id="up-r" type="range" min="0" max="5" value="1" step="1"><div class="price"><strong>€19</strong><span>per month</span></div><p>Includes all components and brand kits.</p></div>`,
css:`.cl-usage-price{max-width:380px;padding:22px;border-radius:16px;background:#1a1c1f;border:1px solid #2a2d31;font:400 14px Inter,sans-serif;color:#F5F5F0}
.cl-usage-price label{display:flex;justify-content:space-between;color:#b6b9bd}.cl-usage-price output{color:#F5F5F0;font-weight:600}
.cl-usage-price input{width:100%;margin:14px 0;accent-color:#B9F36B}
.cl-usage-price .price{display:flex;align-items:baseline;gap:8px}.cl-usage-price strong{font:700 40px/1 "Space Grotesk",sans-serif}
.cl-usage-price span,.cl-usage-price p{color:#8b8f94}.cl-usage-price p{margin:10px 0 0;font-size:13px}`,
js:`(function(){var w=document.querySelector('.cl-usage-price');if(!w)return;var steps=[[250,9],[1000,19],[5000,49],[10000,79],[25000,149],[50000,249]],r=w.querySelector('input'),o=w.querySelector('output'),p=w.querySelector('strong');r.addEventListener('input',function(){var s=steps[r.value];o.textContent=s[0].toLocaleString();p.textContent='€'+s[1]})})()`});

R({c:'pricing',n:'Single Plan Spotlight',d:'One-plan pricing block with a short include list and guarantee line.',l:'Easy',s:'.cl-oneplan',
h:`<section class="cl-oneplan"><div><span class="tag">One plan</span><h3>Everything, monthly</h3><p class="amt"><strong>€24</strong> / month</p><a href="#">Start 14-day trial</a><small>Cancel any time. No card for the trial.</small></div><ul><li>All components and sections</li><li>Playground with exports</li><li>Brand kits and themes</li><li>Codely 2050 experiences</li></ul></section>`,
css:`.cl-oneplan{display:grid;grid-template-columns:1fr 1fr;gap:24px;max-width:640px;padding:28px;border-radius:18px;background:#1a1c1f;border:1px solid #2a2d31;font:400 14px Inter,sans-serif;color:#F5F5F0}
.cl-oneplan .tag{font:500 11px "JetBrains Mono",monospace;text-transform:uppercase;letter-spacing:.1em;color:#A78BFA}
.cl-oneplan h3{margin:6px 0;font:600 22px "Space Grotesk",sans-serif}.cl-oneplan .amt{margin:0 0 16px;color:#8b8f94}
.cl-oneplan .amt strong{font:700 36px "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-oneplan a{display:inline-block;padding:11px 18px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:600;text-decoration:none}
.cl-oneplan small{display:block;margin-top:10px;color:#8b8f94}
.cl-oneplan ul{margin:0;padding:0;list-style:none;align-self:center}
.cl-oneplan li{padding:9px 0 9px 24px;border-bottom:1px solid #24272b;position:relative}
.cl-oneplan li::before{content:"";position:absolute;left:2px;top:14px;width:10px;height:5px;border:2px solid #B9F36B;border-top:0;border-right:0;rotate:-45deg}
@media(max-width:560px){.cl-oneplan{grid-template-columns:1fr}}`});

/* ============ TOOLTIPS ============ */
R({c:'tooltips',n:'Definition Tooltip',d:'Dotted-underline term that shows its definition on hover and keyboard focus.',l:'Easy',s:'.cl-defn',
h:`<p class="cl-defn">Every colour is stored as a <button type="button" aria-describedby="df-1">design token</button> so themes stay in sync.<span role="tooltip" id="df-1">A named value, like colour or spacing, shared by design and code.</span></p>`,
css:`.cl-defn{position:relative;max-width:min(100%,460px);min-width:0;font:400 15px/1.6 Inter,sans-serif;color:#d6d7d9}
.cl-defn button{padding:0;border:0;background:none;font:inherit;color:#F5F5F0;text-decoration:underline dotted #B9F36B;text-underline-offset:4px;cursor:help}
.cl-defn [role=tooltip]{position:absolute;left:50%;bottom:100%;translate:-50% 0;width:min(100%,220px);box-sizing:border-box;padding:10px 12px;overflow-wrap:anywhere;border-radius:10px;background:#F5F5F0;color:#151719;font:400 13px/1.4 Inter,sans-serif;text-align:left;visibility:hidden;opacity:0;pointer-events:none;transition:opacity .18s}
.cl-defn[data-tip-open] [role=tooltip],.cl-defn:not([data-tip-ready]) button:hover~[role=tooltip],.cl-defn:not([data-tip-ready]) button:focus-visible~[role=tooltip]{visibility:visible;opacity:1;pointer-events:auto}
@media (prefers-reduced-motion:reduce){.cl-defn,.cl-defn *,.cl-defn::before,.cl-defn::after,.cl-defn *::before,.cl-defn *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-defn').forEach(function(root){var trigger=root.querySelector('button');if(!trigger)return;root.setAttribute('data-tip-ready','');function open(){root.setAttribute('data-tip-open','')}function close(){root.removeAttribute('data-tip-open')}trigger.addEventListener('pointerenter',open);trigger.addEventListener('focus',open);trigger.addEventListener('blur',function(){if(!root.matches(':hover'))close()});root.addEventListener('pointerleave',function(){if(document.activeElement!==trigger)close()});document.addEventListener('keydown',function(event){if(event.key==='Escape')close()})})`});

R({c:'tooltips',n:'Keyboard Hint Tooltip',d:'Icon button whose tooltip shows the action and its keyboard shortcut.',l:'Easy',s:'.cl-kbtip',
h:`<button type="button" class="cl-kbtip" aria-label="Copy code (Ctrl C)"><svg viewBox="0 0 20 20" aria-hidden="true"><rect x="6" y="6" width="10" height="11" rx="2"/><path d="M4 13V4a1 1 0 0 1 1-1h8"/></svg><span aria-hidden="true">Copy code <kbd>Ctrl</kbd><kbd>C</kbd></span></button>`,
css:`.cl-kbtip{position:relative;width:40px;height:40px;border-radius:10px;border:1px solid #2f3237;background:#1e2024;color:#F5F5F0;cursor:pointer;display:grid;place-items:center}
.cl-kbtip svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.6}
.cl-kbtip span{position:absolute;top:calc(100% + 8px);left:50%;translate:-50% -4px;white-space:nowrap;padding:6px 8px;border-radius:8px;background:#F5F5F0;color:#151719;font:500 12px Inter,sans-serif;opacity:0;pointer-events:none;transition:.15s}
.cl-kbtip kbd{margin-left:4px;padding:1px 5px;border-radius:4px;background:#151719;color:#F5F5F0;font:500 11px "JetBrains Mono",monospace}
.cl-kbtip:hover span,.cl-kbtip:focus-visible span{opacity:1;translate:-50% 0}
.cl-kbtip:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cl-kbtip,.cl-kbtip *,.cl-kbtip::before,.cl-kbtip::after,.cl-kbtip *::before,.cl-kbtip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ EMPTY STATES ============ */
R({c:'empty',n:'Empty Search Results',d:'No-results state that echoes the query and offers two ways forward.',l:'Easy',s:'.cl-nores',
h:`<div class="cl-nores" role="status"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="21" cy="21" r="12"/><path d="M30 30l9 9M16 21h10"/></svg><h3>No results for "neumorph tabs"</h3><p>Try a shorter phrase, or browse the Tabs category.</p><div><a href="#">Clear search</a><a href="#" class="pri">Browse tabs</a></div></div>`,
css:`.cl-nores{max-width:380px;text-align:center;padding:32px 20px;font:400 14px Inter,sans-serif;color:#b6b9bd}
.cl-nores svg{width:48px;height:48px;fill:none;stroke:#8b8f94;stroke-width:2;stroke-linecap:round}
.cl-nores h3{margin:12px 0 6px;font:600 17px "Space Grotesk",sans-serif;color:#F5F5F0}.cl-nores p{margin:0 0 16px}
.cl-nores div{display:flex;gap:8px;justify-content:center}
.cl-nores a{padding:9px 14px;border-radius:10px;border:1px solid #2f3237;color:#F5F5F0;text-decoration:none;font-weight:500}
.cl-nores a.pri{background:#B9F36B;border-color:#B9F36B;color:#151719}`});

R({c:'empty',n:'Empty Inbox Zero',d:'Calm completed state for an inbox or task list, with a quiet illustration.',l:'Easy',s:'.cl-inbox0',
h:`<div class="cl-inbox0"><div class="art" aria-hidden="true"><i></i><i></i><i></i></div><h3>You are all caught up</h3><p>New mentions and review requests will land here.</p></div>`,
css:`.cl-inbox0{max-width:340px;text-align:center;padding:28px;font:400 14px Inter,sans-serif;color:#8b8f94}
.cl-inbox0 .art{position:relative;width:120px;height:72px;margin:0 auto 16px}
.cl-inbox0 i{position:absolute;left:50%;width:96px;height:20px;border-radius:6px;background:#24272b;translate:-50%}
.cl-inbox0 i:nth-child(1){top:0;width:72px;opacity:.5}.cl-inbox0 i:nth-child(2){top:24px;width:84px;opacity:.75}
.cl-inbox0 i:nth-child(3){top:48px;background:#B9F36B33;border:1px solid #B9F36B}
.cl-inbox0 h3{margin:0 0 6px;font:600 17px "Space Grotesk",sans-serif;color:#F5F5F0}.cl-inbox0 p{margin:0}`});

/* ============ CHARTS ============ */
R({c:'charts',n:'KPI Trend Tiles',d:'Three KPIs with inline SVG sparklines and change labels written in text.',l:'Medium',s:'.cl-sparkrow',
h:`<div class="cl-sparkrow"><div><span>Visitors</span><strong>12.4k</strong><svg viewBox="0 0 100 30" aria-hidden="true"><polyline points="0,24 15,20 30,22 45,14 60,16 75,9 100,6"/></svg><small class="up">Up 8% vs last week</small></div><div><span>Signups</span><strong>842</strong><svg viewBox="0 0 100 30" aria-hidden="true"><polyline points="0,18 15,16 30,20 45,12 60,14 75,10 100,12"/></svg><small class="up">Up 3%</small></div><div><span>Churn</span><strong>1.9%</strong><svg viewBox="0 0 100 30" aria-hidden="true"><polyline points="0,10 15,12 30,9 45,14 60,16 75,15 100,20"/></svg><small class="down">Up 0.2 pts</small></div></div>`,
css:`.cl-sparkrow{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:640px;font:400 13px Inter,sans-serif;color:#F5F5F0}
.cl-sparkrow>div{padding:16px;border-radius:14px;background:#1a1c1f;border:1px solid #2a2d31;display:flex;flex-direction:column;gap:6px}
.cl-sparkrow span{color:#8b8f94}.cl-sparkrow strong{font:700 26px/1 "Space Grotesk",sans-serif}
.cl-sparkrow svg{width:100%;height:30px}.cl-sparkrow polyline{fill:none;stroke:#B9F36B;stroke-width:2;stroke-linejoin:round;vector-effect:non-scaling-stroke}
.cl-sparkrow small.up{color:#B9F36B}.cl-sparkrow small.down{color:#f59e8b}
.cl-sparkrow div:last-child polyline{stroke:#f59e8b}
@media(max-width:560px){.cl-sparkrow{grid-template-columns:1fr}}`});

R({c:'charts',n:'Stacked Bar Breakdown',d:'Single horizontal stacked bar with a labelled legend for share of total.',l:'Easy',s:'.cl-stackbar',
h:`<figure class="cl-stackbar"><figcaption>Traffic by source</figcaption><div class="bar" role="img" aria-label="Search 46%, Direct 28%, Social 16%, Referral 10%"><i style="--w:46%;--c:#B9F36B"></i><i style="--w:28%;--c:#A78BFA"></i><i style="--w:16%;--c:#6b7280"></i><i style="--w:10%;--c:#3a3d42"></i></div><ul><li style="--c:#B9F36B">Search 46%</li><li style="--c:#A78BFA">Direct 28%</li><li style="--c:#6b7280">Social 16%</li><li style="--c:#3a3d42">Referral 10%</li></ul></figure>`,
css:`.cl-stackbar{max-width:520px;margin:0;font:400 13px Inter,sans-serif;color:#d6d7d9}
.cl-stackbar figcaption{font:600 14px "Space Grotesk",sans-serif;color:#F5F5F0;margin-bottom:10px}
.cl-stackbar .bar{display:flex;height:14px;border-radius:7px;overflow:hidden;gap:2px}
.cl-stackbar i{width:var(--w);background:var(--c)}
.cl-stackbar ul{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:6px 16px}
.cl-stackbar li::before{content:"";display:inline-block;width:8px;height:8px;border-radius:2px;background:var(--c);margin-right:6px}`});

/* ============ ERRORS ============ */
R({c:'errors',n:'Offline Banner',d:'Banner that appears when the browser goes offline and clears itself on reconnect.',l:'Medium',s:'.cl-offline',
h:`<div class="cl-offline" role="status" hidden><span class="dot" aria-hidden="true"></span>You are offline. Changes will sync when you reconnect.</div><p class="cl-offline-hint">Toggle your network to see the banner.</p>`,
css:`.cl-offline{display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:10px;background:#2a1f14;border:1px solid #f5b56b55;color:#f5d6ad;font:500 14px Inter,sans-serif;max-width:520px}
.cl-offline[hidden]{display:none}
.cl-offline .dot{width:8px;height:8px;border-radius:50%;background:#f5b56b}
.cl-offline-hint{font:400 13px Inter,sans-serif;color:#8b8f94}`,
js:`(function(){var b=document.querySelector('.cl-offline');if(!b)return;function u(){b.hidden=navigator.onLine}window.addEventListener('online',u);window.addEventListener('offline',u);u()})()`});

R({c:'errors',n:'Inline Retry Error',d:'Compact failed-to-load panel with the reason and a retry button.',l:'Easy',s:'.cl-retry',
h:`<div class="cl-retry" role="alert"><svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="8"/><path d="M10 6v5M10 14v.2"/></svg><div><strong>Could not load activity</strong><span>The server took too long to answer.</span></div><button type="button">Retry</button></div>`,
css:`.cl-retry{display:flex;align-items:center;gap:12px;padding:14px 16px;border-radius:12px;background:#1a1c1f;border:1px solid #f5868655;max-width:460px;font:400 13px Inter,sans-serif;color:#F5F5F0}
.cl-retry svg{width:20px;height:20px;flex:none;fill:none;stroke:#f58686;stroke-width:1.8;stroke-linecap:round}
.cl-retry div{flex:1}.cl-retry strong{display:block;font-weight:600}.cl-retry span{color:#8b8f94}
.cl-retry button{padding:8px 14px;border-radius:8px;border:1px solid #2f3237;background:#24272b;color:#F5F5F0;font:500 13px Inter,sans-serif;cursor:pointer}
.cl-retry button:hover{border-color:#B9F36B}`});

/* ============ PROGRESS ============ */
R({c:'progress',n:'Segmented Upload Progress',d:'File upload row with a segmented bar, percentage and cancel.',l:'Medium',s:'.cl-segup',
h:`<div class="cl-segup"><div class="top"><strong>hero-reel.mp4</strong><span><b>0</b>%</span></div><div class="segs" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" aria-label="Upload progress"></div><button type="button">Cancel</button></div>`,
css:`.cl-segup{max-width:380px;padding:16px;border-radius:14px;background:#1a1c1f;border:1px solid #2a2d31;font:400 13px Inter,sans-serif;color:#F5F5F0}
.cl-segup .top{display:flex;justify-content:space-between;margin-bottom:10px}.cl-segup .top span{color:#8b8f94;font-family:"JetBrains Mono",monospace}
.cl-segup .segs{display:grid;grid-template-columns:repeat(20,1fr);gap:3px}
.cl-segup .segs i{height:8px;border-radius:2px;background:#24272b;transition:background .2s}.cl-segup .segs i.on{background:#B9F36B}
.cl-segup button{margin-top:12px;padding:0;border:0;background:none;color:#8b8f94;font:500 12px Inter,sans-serif;cursor:pointer;text-decoration:underline}
@media (prefers-reduced-motion:reduce){.cl-segup,.cl-segup *,.cl-segup::before,.cl-segup::after,.cl-segup *::before,.cl-segup *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-segup');if(!w)return;var s=w.querySelector('.segs'),b=w.querySelector('b'),n=0,t;for(var i=0;i<20;i++)s.appendChild(document.createElement('i'));var segs=s.querySelectorAll('i');t=setInterval(function(){n=Math.min(100,n+Math.ceil(Math.random()*6));b.textContent=n;s.setAttribute('aria-valuenow',n);for(var j=0;j<20;j++)segs[j].classList.toggle('on',j<n/5);if(n>=100)clearInterval(t)},300);w.querySelector('button').addEventListener('click',function(){clearInterval(t);w.querySelector('.top strong').textContent='Upload cancelled'})})()`});

R({c:'progress',n:'Circular Goal Ring',d:'SVG ring showing progress toward a goal with the value in the centre.',l:'Easy',s:'.cl-goalring',
h:`<figure class="cl-goalring" style="--v:68"><svg viewBox="0 0 120 120" role="img" aria-label="68% of monthly goal"><circle cx="60" cy="60" r="50"/><circle cx="60" cy="60" r="50" class="v"/></svg><figcaption><strong>68%</strong><span>of monthly goal</span></figcaption></figure>`,
css:`.cl-goalring{position:relative;width:160px;margin:0;font:400 12px Inter,sans-serif;color:#8b8f94}
.cl-goalring svg{display:block;width:100%;rotate:-90deg}
.cl-goalring circle{fill:none;stroke:#24272b;stroke-width:10}
.cl-goalring .v{stroke:#B9F36B;stroke-linecap:round;stroke-dasharray:314.16;stroke-dashoffset:calc(314.16 - 314.16 * var(--v) / 100);transition:stroke-dashoffset .8s}
.cl-goalring figcaption{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.cl-goalring strong{font:700 30px/1 "Space Grotesk",sans-serif;color:#F5F5F0}
@media (prefers-reduced-motion:reduce){.cl-goalring,.cl-goalring *,.cl-goalring::before,.cl-goalring::after,.cl-goalring *::before,.cl-goalring *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});
