/* Codely — batch 4 (Dec 9 2026), file 4 of 4: app UI — dashboards, tables, charts, e-commerce, auth, chat, community, calendar, media, onboarding, empty, errors, timeline, cards, misc.
   Conventions: class prefix cll-*, accent #B9F36B, violet #A78BFA, ink #151719, JS hooks use data-* attributes,
   JS wrapped in an IIFE, every animation has a prefers-reduced-motion fallback. Numbers shown are sample data. */

/* ---------- DASHBOARDS ---------- */
R({c:'dashboards', n:'Goal Progress Dashboard Card', d:'A monthly goal card with a big ring, amount raised vs target, days left and a daily pace hint.', l:'Medium', s:'.cll-goal', p:'center', tags:['goal','ring','revenue'],
h:`<article class="cll-goal">
  <header><h3>December revenue goal</h3><span>12 days left</span></header>
  <div class="body">
    <svg viewBox="0 0 120 120" role="img" aria-label="68% of goal"><circle cx="60" cy="60" r="50"/><circle class="p" cx="60" cy="60" r="50" style="--p:68"/><text x="60" y="66">68%</text></svg>
    <dl><div><dt>Raised</dt><dd>$6,800</dd></div><div><dt>Target</dt><dd>$10,000</dd></div><div><dt>Needed per day</dt><dd class="hi">$267</dd></div></dl>
  </div>
</article>`,
css:`.cll-goal{width:min(420px,100%);box-sizing:border-box;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-goal header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.cll-goal h3{margin:0;color:#F5F5F0;font:700 17px "Space Grotesk",Inter,sans-serif}
.cll-goal header span{padding:3px 9px;border-radius:999px;background:#2B3136;font-size:12px}
.cll-goal .body{display:flex;align-items:center;gap:22px}
.cll-goal svg{flex:none;width:120px;height:120px;transform:rotate(-90deg)}
.cll-goal circle{fill:none;stroke:#343A3F;stroke-width:12}
.cll-goal .p{stroke:#B9F36B;stroke-linecap:round;stroke-dasharray:314.16;stroke-dashoffset:calc(314.16 - 314.16 * var(--p) / 100);animation:cll-gr 1.4s ease-out}
.cll-goal text{transform:rotate(90deg);transform-origin:60px 60px;fill:#F5F5F0;font:800 22px "Space Grotesk",sans-serif;text-anchor:middle}
.cll-goal dl{margin:0;display:grid;gap:10px;flex:1}.cll-goal dl div{display:flex;justify-content:space-between}
.cll-goal dd{margin:0;color:#F5F5F0;font-weight:700}.cll-goal .hi{color:#B9F36B}
@keyframes cll-gr{from{stroke-dashoffset:314.16}}
@media (prefers-reduced-motion:reduce){.cll-goal .p{animation:none}}
@media (max-width:400px){.cll-goal .body{flex-direction:column}}`,
js:``});

R({c:'dashboards', n:'Team Activity Heatmap Week', d:'A 7-day × 24-hour activity heatmap with a colour legend and hour labels, generated from a data array.', l:'Advanced', s:'.cll-heat', p:'center', tags:['heatmap','activity','grid'],
h:`<figure class="cll-heat"><figcaption>When your team is most active</figcaption><div class="g" role="img" aria-label="Heatmap of activity by weekday and hour. Busiest on weekday mornings."></div><div class="lg" aria-hidden="true"><span>Less</span><i></i><i></i><i></i><i></i><i></i><span>More</span></div></figure>`,
css:`.cll-heat{width:min(640px,100%);box-sizing:border-box;margin:0;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:11px Inter,system-ui,sans-serif;color:#92999F;overflow-x:auto}
.cll-heat figcaption{margin-bottom:12px;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.cll-heat .g{display:grid;grid-template-columns:30px repeat(24,minmax(12px,1fr));gap:3px;min-width:420px}
.cll-heat .g i{aspect-ratio:1;border-radius:3px;background:#2B3136}
.cll-heat .g b{font-weight:500;align-self:center}
.cll-heat .l1{background:rgba(185,243,107,.2)!important}.cll-heat .l2{background:rgba(185,243,107,.4)!important}.cll-heat .l3{background:rgba(185,243,107,.65)!important}.cll-heat .l4{background:#B9F36B!important}
.cll-heat .lg{display:flex;align-items:center;justify-content:flex-end;gap:3px;margin-top:10px}
.cll-heat .lg i{width:12px;height:12px;border-radius:3px;background:#2B3136}
.cll-heat .lg i:nth-child(3){background:rgba(185,243,107,.2)}.cll-heat .lg i:nth-child(4){background:rgba(185,243,107,.4)}.cll-heat .lg i:nth-child(5){background:rgba(185,243,107,.65)}.cll-heat .lg i:nth-child(6){background:#B9F36B}`,
js:`(function(){
  var g=document.querySelector('.cll-heat .g');if(!g)return;var days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  days.forEach(function(d,di){var b=document.createElement('b');b.textContent=d;g.appendChild(b);
    for(var h=0;h<24;h++){var work=di<5&&h>=8&&h<=18,peak=di<5&&(h===10||h===14),v=peak?4:work?1+((h*7+di*3)%3):(h>19&&h<23&&di<6?1:0);
      var c=document.createElement('i');if(v)c.className='l'+v;c.title=d+' '+h+':00';g.appendChild(c);}});
})();`});

R({c:'dashboards', n:'Funnel Conversion Steps', d:'A horizontal funnel showing visitors → leads → customers with drop-off percentages between steps.', l:'Easy', s:'.cll-funnel', p:'center', tags:['funnel','conversion','marketing'],
h:`<figure class="cll-funnel"><figcaption>Funnel, last 30 days (sample data)</figcaption>
  <ol>
    <li style="--w:100%"><b>Visitors</b><span>12,400</span></li>
    <li class="drop">−78%</li>
    <li style="--w:62%"><b>Opt-ins</b><span>2,730</span></li>
    <li class="drop">−84%</li>
    <li style="--w:34%"><b>Customers</b><span>436</span></li>
  </ol>
</figure>`,
css:`.cll-funnel{width:min(520px,100%);box-sizing:border-box;margin:0;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-funnel figcaption{margin-bottom:14px;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.cll-funnel ol{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.cll-funnel li:not(.drop){display:flex;justify-content:space-between;align-items:center;width:var(--w);margin:0 auto;padding:14px 16px;border-radius:10px;background:linear-gradient(90deg,rgba(185,243,107,.25),rgba(167,139,250,.25));border:1px solid #343A3F;box-sizing:border-box;color:#F5F5F0;min-width:180px}
.cll-funnel li:last-child{background:#B9F36B;color:#151719}
.cll-funnel span{font:700 16px "JetBrains Mono",monospace}
.cll-funnel .drop{text-align:center;color:#FF7777;font:600 12px "JetBrains Mono",monospace}.cll-funnel .drop::before{content:"↓ "}`,
js:``});

R({c:'dashboards', n:'Invoices Status Board', d:'A compact list of invoices with status pills (Paid, Due, Overdue), totals and a filter segmented control.', l:'Medium', s:'.cll-inv', p:'center', tags:['invoices','billing','status'],
h:`<section class="cll-inv">
  <div class="hd"><h3>Invoices</h3><div class="seg" role="group" aria-label="Filter"><button type="button" aria-pressed="true" data-f="all">All</button><button type="button" aria-pressed="false" data-f="due">Due</button><button type="button" aria-pressed="false" data-f="overdue">Overdue</button></div></div>
  <ul>
    <li data-s="paid"><b>#1042</b><span>Northwind Studio</span><em>$1,200</em><i>Paid</i></li>
    <li data-s="due"><b>#1043</b><span>Acme Co</span><em>$860</em><i>Due Dec 15</i></li>
    <li data-s="overdue"><b>#1039</b><span>Lumen Labs</span><em>$2,400</em><i>Overdue</i></li>
    <li data-s="due"><b>#1044</b><span>Halcyon</span><em>$540</em><i>Due Dec 20</i></li>
  </ul>
</section>`,
css:`.cll-inv{width:min(560px,100%);box-sizing:border-box;padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-inv .hd{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px}
.cll-inv h3{margin:0;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cll-inv .seg{display:flex;padding:3px;border-radius:10px;background:#151719}
.cll-inv .seg button{padding:6px 12px;border:0;border-radius:8px;background:none;color:#92999F;font:600 13px Inter,sans-serif;cursor:pointer}
.cll-inv .seg button[aria-pressed=true]{background:#343A3F;color:#F5F5F0}
.cll-inv .seg button:focus-visible{outline:2px solid #B9F36B}
.cll-inv [hidden]{display:none!important}.cll-inv ul{list-style:none;margin:0;padding:0}
.cll-inv li{display:grid;grid-template-columns:60px 1fr auto 100px;gap:10px;align-items:center;padding:12px 4px;border-top:1px solid #343A3F}
.cll-inv b{color:#92999F;font:600 13px "JetBrains Mono",monospace}.cll-inv span{color:#F5F5F0}.cll-inv em{font-style:normal;color:#F5F5F0;font-weight:700}
.cll-inv i{justify-self:end;padding:3px 9px;border-radius:999px;font-style:normal;font-size:12px;font-weight:600}
.cll-inv [data-s=paid] i{background:rgba(185,243,107,.12);color:#B9F36B}.cll-inv [data-s=due] i{background:rgba(245,199,107,.12);color:#F5C76B}.cll-inv [data-s=overdue] i{background:rgba(255,119,119,.12);color:#FF7777}
@media (max-width:480px){.cll-inv li{grid-template-columns:1fr auto}.cll-inv b{display:none}}`,
js:`(function(){
  var s=document.querySelector('.cll-inv');if(!s)return;var bs=s.querySelectorAll('.seg button'),li=s.querySelectorAll('li');
  bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed','false');});b.setAttribute('aria-pressed','true');var f=b.getAttribute('data-f');li.forEach(function(l){l.hidden=f!=='all'&&l.getAttribute('data-s')!==f;});});});
})();`});

/* ---------- TABLES ---------- */
R({c:'tables', n:'Pricing Feature Table with Sticky Column', d:'A wide comparison table that scrolls horizontally on mobile while the feature-name column stays pinned.', l:'Medium', s:'.cll-stickycol', p:'center', tags:['sticky column','responsive','table'],
h:`<div class="cll-stickycol" tabindex="0" role="region" aria-label="Feature comparison (scrolls horizontally)">
  <table>
    <thead><tr><th scope="col">Feature</th><th scope="col">Free</th><th scope="col">Starter</th><th scope="col">Pro</th><th scope="col">Team</th></tr></thead>
    <tbody>
      <tr><th scope="row">Components</th><td>50</td><td>200</td><td>All</td><td>All</td></tr>
      <tr><th scope="row">Brand Kits</th><td>—</td><td>1</td><td>5</td><td>Unlimited</td></tr>
      <tr><th scope="row">React export</th><td>—</td><td>—</td><td>✓</td><td>✓</td></tr>
      <tr><th scope="row">Team seats</th><td>1</td><td>1</td><td>1</td><td>10+</td></tr>
      <tr><th scope="row">Support</th><td>Community</td><td>Email</td><td>Priority</td><td>Dedicated</td></tr>
    </tbody>
  </table>
</div>`,
css:`.cll-stickycol{width:min(640px,100%);box-sizing:border-box;overflow-x:auto;border-radius:14px;border:1px solid #343A3F;background:#22272B;font:14px Inter,system-ui,sans-serif}
.cll-stickycol:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cll-stickycol table{border-collapse:separate;border-spacing:0;min-width:620px;width:100%}
.cll-stickycol th,.cll-stickycol td{padding:13px 16px;text-align:center;border-bottom:1px solid #343A3F;color:#F5F5F0;white-space:nowrap}
.cll-stickycol thead th{color:#92999F;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.cll-stickycol th:first-child{position:sticky;left:0;z-index:1;text-align:left;background:#2B3136;box-shadow:2px 0 0 #343A3F}
.cll-stickycol thead th:nth-child(4),.cll-stickycol td:nth-child(4){background:rgba(185,243,107,.07);color:#B9F36B}
.cll-stickycol tr:last-child>*{border-bottom:0}`,
js:``});

R({c:'tables', n:'Table with Column Visibility Menu', d:'A data table with a "Columns" menu of checkboxes to show or hide columns.', l:'Medium', s:'.cll-colvis', p:'center', tags:['columns','toggle','data table'],
h:`<div class="cll-colvis">
  <div class="bar"><button type="button" aria-expanded="false" aria-controls="cll-cv-m">Columns ▾</button>
    <div id="cll-cv-m" class="menu" hidden><label><input type="checkbox" data-col="1" checked> Email</label><label><input type="checkbox" data-col="2" checked> Plan</label><label><input type="checkbox" data-col="3" checked> Joined</label></div></div>
  <table>
    <thead><tr><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Plan</th><th scope="col">Joined</th></tr></thead>
    <tbody>
      <tr><td>Ana Cruz</td><td>ana@example.com</td><td>Pro</td><td>Mar 2026</td></tr>
      <tr><td>Ben Ito</td><td>ben@example.com</td><td>Free</td><td>Jun 2026</td></tr>
      <tr><td>Cleo Park</td><td>cleo@example.com</td><td>Team</td><td>Sep 2026</td></tr>
    </tbody>
  </table>
</div>`,
css:`.cll-colvis{width:min(620px,100%);box-sizing:border-box;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cll-colvis .bar{position:relative;display:flex;justify-content:flex-end;margin-bottom:8px}
.cll-colvis .bar>button{padding:8px 14px;border:1px solid #343A3F;border-radius:10px;background:#22272B;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.cll-colvis .bar>button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cll-colvis .menu{position:absolute;right:0;top:calc(100% + 6px);display:grid;gap:8px;padding:12px 14px;border-radius:12px;background:#2B3136;border:1px solid #343A3F;box-shadow:0 14px 30px rgba(0,0,0,.4);z-index:3}
.cll-colvis .menu label{display:flex;gap:8px;align-items:center;cursor:pointer;white-space:nowrap}
.cll-colvis .menu input{accent-color:#B9F36B}
.cll-colvis table{width:100%;border-collapse:collapse;border-radius:14px;overflow:hidden;background:#22272B}
.cll-colvis th,.cll-colvis td{padding:10px;overflow-wrap:anywhere;text-align:left;border-bottom:1px solid #343A3F}
.cll-colvis th{color:#92999F;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.cll-colvis tr:last-child td{border-bottom:0}
.cll-colvis .off{display:none}`,
js:`(function(){
  var w=document.querySelector('.cll-colvis');if(!w)return;var b=w.querySelector('.bar>button'),m=w.querySelector('.menu');
  b.addEventListener('click',function(){var o=m.hidden;m.hidden=!o;b.setAttribute('aria-expanded',o?'true':'false');});
  document.addEventListener('click',function(e){if(!w.querySelector('.bar').contains(e.target)){m.hidden=true;b.setAttribute('aria-expanded','false');}});
  w.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){m.hidden=true;b.setAttribute('aria-expanded','false');b.focus();}});
  m.querySelectorAll('input').forEach(function(i){i.addEventListener('change',function(){var c=+i.getAttribute('data-col');w.querySelectorAll('tr').forEach(function(r){r.children[c].classList.toggle('off',!i.checked);});});});
})();`});

/* ---------- CHARTS ---------- */
R({c:'charts', n:'Area Chart with Gradient Fill', d:'A responsive SVG area chart with a gradient fill, grid lines and a hover crosshair that shows each value.', l:'Advanced', s:'.cll-area', p:'center', tags:['area chart','svg','tooltip'],
h:`<figure class="cll-area"><figcaption>Weekly sessions (sample)</figcaption><div class="wrap"><svg viewBox="0 0 400 180" preserveAspectRatio="none" role="img" aria-label="Sessions rise from 120 on Monday to 310 on Sunday"></svg><span class="tip" hidden></span></div><div class="x" aria-hidden="true"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div></figure>`,
css:`.cll-area{width:min(560px,100%);box-sizing:border-box;margin:0;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:12px Inter,system-ui,sans-serif;color:#92999F}
.cll-area figcaption{margin-bottom:12px;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.cll-area .wrap{position:relative}
.cll-area svg{display:block;width:100%;height:180px;overflow:visible}
.cll-area .x{display:flex;justify-content:space-between;margin-top:6px}
.cll-area .tip{position:absolute;top:0;padding:4px 8px;border-radius:6px;background:#F5F5F0;color:#151719;font:700 12px "JetBrains Mono",monospace;transform:translate(-50%,-120%);pointer-events:none;white-space:nowrap}`,
js:`(function(){
  var f=document.querySelector('.cll-area');if(!f)return;var svg=f.querySelector('svg'),tip=f.querySelector('.tip'),data=[120,160,140,210,190,260,310],W=400,H=180,max=350,NS='http://www.w3.org/2000/svg';
  function el(n,a){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);svg.appendChild(e);return e;}
  var defs=el('defs',{}),gr=document.createElementNS(NS,'linearGradient');gr.setAttribute('id','cll-area-g');gr.setAttribute('x1','0');gr.setAttribute('y1','0');gr.setAttribute('x2','0');gr.setAttribute('y2','1');
  [['0','#B9F36B','.45'],['1','#B9F36B','0']].forEach(function(s){var st=document.createElementNS(NS,'stop');st.setAttribute('offset',s[0]);st.setAttribute('stop-color',s[1]);st.setAttribute('stop-opacity',s[2]);gr.appendChild(st);});defs.appendChild(gr);
  for(var g=1;g<4;g++)el('line',{x1:0,x2:W,y1:H*g/4,y2:H*g/4,stroke:'#343A3F','stroke-dasharray':'4 4'});
  var pts=data.map(function(v,i){return [i*W/(data.length-1),H-v/max*H];}),line=pts.map(function(p,i){return (i?'L':'M')+p[0]+' '+p[1];}).join(' ');
  el('path',{d:line+' L'+W+' '+H+' L0 '+H+' Z',fill:'url(#cll-area-g)'});
  el('path',{d:line,fill:'none',stroke:'#B9F36B','stroke-width':2.5,'vector-effect':'non-scaling-stroke'});
  var vl=el('line',{y1:0,y2:H,stroke:'#A78BFA','stroke-width':1,'vector-effect':'non-scaling-stroke',opacity:0});
  var days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  svg.addEventListener('pointermove',function(e){var r=svg.getBoundingClientRect(),i=Math.round((e.clientX-r.left)/r.width*(data.length-1));i=Math.max(0,Math.min(data.length-1,i));
    var x=pts[i][0];vl.setAttribute('x1',x);vl.setAttribute('x2',x);vl.setAttribute('opacity',1);tip.hidden=false;tip.style.left=(x/W*100)+'%';tip.style.top=(pts[i][1]/H*180)+'px';tip.textContent=days[i]+': '+data[i];});
  svg.addEventListener('pointerleave',function(){vl.setAttribute('opacity',0);tip.hidden=true;});
})();`});

R({c:'charts', n:'Progress Comparison Dumbbell Chart', d:'A dumbbell chart comparing two values per row (last year vs this year) with connecting bars.', l:'Medium', s:'.cll-dumb', p:'center', tags:['dumbbell','comparison','chart'],
h:`<figure class="cll-dumb"><figcaption>Conversion rate by page (sample)</figcaption>
  <div class="lg"><span class="a">2025</span><span class="b">2026</span></div>
  <ul>
    <li style="--a:18;--b:42"><b>Opt-in</b><div class="t"><i class="ln"></i><i class="da"></i><i class="db"></i></div><span>18% → 42%</span></li>
    <li style="--a:22;--b:31"><b>Sales</b><div class="t"><i class="ln"></i><i class="da"></i><i class="db"></i></div><span>22% → 31%</span></li>
    <li style="--a:40;--b:58"><b>Webinar</b><div class="t"><i class="ln"></i><i class="da"></i><i class="db"></i></div><span>40% → 58%</span></li>
    <li style="--a:12;--b:19"><b>Checkout</b><div class="t"><i class="ln"></i><i class="da"></i><i class="db"></i></div><span>12% → 19%</span></li>
  </ul>
</figure>`,
css:`.cll-dumb{width:min(560px,100%);box-sizing:border-box;margin:0;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:13px Inter,system-ui,sans-serif;color:#92999F}
.cll-dumb figcaption{color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.cll-dumb .lg{display:flex;gap:14px;margin:8px 0 14px}.cll-dumb .lg span::before{content:"";display:inline-block;width:10px;height:10px;margin-right:6px;border-radius:50%;vertical-align:-1px}
.cll-dumb .lg .a::before{background:#92999F}.cll-dumb .lg .b::before{background:#B9F36B}
.cll-dumb ul{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.cll-dumb li{display:grid;grid-template-columns:70px 1fr 90px;align-items:center;gap:10px}
.cll-dumb b{color:#F5F5F0;font-weight:600}.cll-dumb li span{text-align:right;font-family:"JetBrains Mono",monospace;font-size:12px}
.cll-dumb .t{position:relative;height:14px;background:linear-gradient(90deg,#343A3F 1px,transparent 1px) 0 0/25% 100%}
.cll-dumb .ln{position:absolute;top:6px;height:2px;left:calc(var(--a)*1%);width:calc((var(--b) - var(--a))*1%);background:linear-gradient(90deg,#92999F,#B9F36B)}
.cll-dumb .da,.cll-dumb .db{position:absolute;top:1px;width:12px;height:12px;margin-left:-6px;border-radius:50%}
.cll-dumb .da{left:calc(var(--a)*1%);background:#92999F}.cll-dumb .db{left:calc(var(--b)*1%);background:#B9F36B;box-shadow:0 0 0 4px rgba(185,243,107,.2)}`,
js:``});

R({c:'charts', n:'Stacked Progress Breakdown Bar', d:'A single stacked bar showing how a total splits into categories, with a legend of values and percentages.', l:'Easy', s:'.cll-stackbar', p:'center', tags:['stacked','breakdown','legend'],
h:`<figure class="cll-stackbar"><figcaption>Storage used: 64 GB of 100 GB</figcaption>
  <div class="bar" role="img" aria-label="Videos 30 GB, Images 18 GB, Documents 10 GB, Other 6 GB"><i style="width:30%;background:#B9F36B"></i><i style="width:18%;background:#A78BFA"></i><i style="width:10%;background:#7DD3FC"></i><i style="width:6%;background:#F5C76B"></i></div>
  <ul><li style="--c:#B9F36B">Videos <b>30 GB</b></li><li style="--c:#A78BFA">Images <b>18 GB</b></li><li style="--c:#7DD3FC">Documents <b>10 GB</b></li><li style="--c:#F5C76B">Other <b>6 GB</b></li></ul>
</figure>`,
css:`.cll-stackbar{width:min(480px,100%);box-sizing:border-box;margin:0;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:13px Inter,system-ui,sans-serif;color:#92999F}
.cll-stackbar figcaption{margin-bottom:12px;color:#F5F5F0;font:700 15px "Space Grotesk",Inter,sans-serif}
.cll-stackbar .bar{display:flex;gap:3px;height:14px;padding:0;border-radius:8px;background:#343A3F;overflow:hidden}
.cll-stackbar .bar i{height:100%;animation:cll-sb .9s ease-out backwards}.cll-stackbar .bar i:nth-child(2){animation-delay:.1s}.cll-stackbar .bar i:nth-child(3){animation-delay:.2s}.cll-stackbar .bar i:nth-child(4){animation-delay:.3s}
.cll-stackbar ul{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cll-stackbar li::before{content:"";display:inline-block;width:10px;height:10px;margin-right:8px;border-radius:3px;background:var(--c);vertical-align:-1px}
.cll-stackbar b{color:#F5F5F0;margin-left:4px}
@keyframes cll-sb{from{width:0}}
@media (prefers-reduced-motion:reduce){.cll-stackbar .bar i{animation:none}}`,
js:``});

/* ---------- E-COMMERCE ---------- */
R({c:'ecommerce', n:'Product Bundle Builder', d:'Pick 3 items to build a bundle; slots fill as you add items and a discount unlocks when the bundle is complete.', l:'Advanced', s:'.cll-bundle', p:'center', tags:['bundle','upsell','builder'],
h:`<section class="cll-bundle">
  <h3>Build your bundle — save 20%</h3>
  <div class="slots" aria-live="polite"><span></span><span></span><span></span></div>
  <ul>
    <li><button type="button" data-p="18" data-n="Cold Brew">☕<b>Cold Brew</b><small>$18</small></button></li>
    <li><button type="button" data-p="14" data-n="Matcha">🍵<b>Matcha</b><small>$14</small></button></li>
    <li><button type="button" data-p="22" data-n="Cacao">🍫<b>Cacao</b><small>$22</small></button></li>
    <li><button type="button" data-p="16" data-n="Chai">🫖<b>Chai</b><small>$16</small></button></li>
  </ul>
  <div class="tot"><span>Total: <s hidden></s> <strong>$0</strong></span><button type="button" class="add" disabled>Add bundle to cart</button></div>
</section>`,
css:`.cll-bundle{width:min(460px,100%);box-sizing:border-box;padding:22px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-bundle h3{margin:0 0 14px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cll-bundle .slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}
.cll-bundle .slots span{display:grid;place-items:center;height:60px;border-radius:12px;border:1.5px dashed #343A3F;color:#F5F5F0;font-size:13px;font-weight:600}
.cll-bundle .slots span.f{border-style:solid;border-color:#B9F36B;background:rgba(185,243,107,.08);cursor:pointer}
.cll-bundle ul{list-style:none;margin:0 0 16px;padding:0;display:grid;grid-template-columns:repeat(2,1fr);gap:8px}
.cll-bundle li button{display:grid;justify-items:center;gap:2px;width:100%;padding:12px;border:1px solid #343A3F;border-radius:12px;background:#2B3136;color:#F5F5F0;font:22px Inter,sans-serif;cursor:pointer}
.cll-bundle li b{font-size:14px}.cll-bundle li small{font-size:12px;color:#92999F}
.cll-bundle li button:hover:not(:disabled){border-color:#B9F36B}.cll-bundle li button:disabled{opacity:.4;cursor:not-allowed}
.cll-bundle button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cll-bundle .tot{display:flex;justify-content:space-between;align-items:center;gap:10px}
.cll-bundle strong{color:#F5F5F0;font-size:20px}
.cll-bundle .add{padding:12px 16px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;cursor:pointer}.cll-bundle .add:disabled{background:#343A3F;color:#92999F;cursor:not-allowed}`,
js:`(function(){
  var s=document.querySelector('.cll-bundle');if(!s)return;var picks=[],slots=s.querySelectorAll('.slots span'),items=s.querySelectorAll('li button'),st=s.querySelector('s'),out=s.querySelector('strong'),add=s.querySelector('.add');
  function render(){slots.forEach(function(sl,i){var p=picks[i];sl.className=p?'f':'';sl.textContent=p?p.n+' ×':'';sl.setAttribute('role',p?'button':'presentation');sl.tabIndex=p?0:-1;if(p)sl.setAttribute('aria-label','Remove '+p.n);else sl.removeAttribute('aria-label');});
    var sum=picks.reduce(function(a,p){return a+p.p;},0),full=picks.length===3;items.forEach(function(b){b.disabled=full;});
    st.hidden=!full;st.textContent='$'+sum;out.textContent='$'+(full?Math.round(sum*.8):sum);add.disabled=!full;}
  items.forEach(function(b){b.addEventListener('click',function(){if(picks.length<3){picks.push({n:b.getAttribute('data-n'),p:+b.getAttribute('data-p')});render();}});});
  slots.forEach(function(sl,i){function rm(){if(picks[i]){picks.splice(i,1);render();}}sl.addEventListener('click',rm);sl.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();rm();}});});
  render();
})();`});

R({c:'ecommerce', n:'Subscribe and Save Selector', d:'A product purchase option toggle between one-time purchase and subscribe-and-save, with delivery frequency select.', l:'Medium', s:'.cll-sns', p:'center', tags:['subscription','purchase options','pdp'],
h:`<fieldset class="cll-sns"><legend>Purchase options</legend>
  <label class="opt"><input type="radio" name="cll-sns" value="once"><span><b>One-time purchase</b><em>$32.00</em></span></label>
  <label class="opt"><input type="radio" name="cll-sns" value="sub" checked><span><b>Subscribe &amp; save 15%</b><em>$27.20 <s>$32.00</s></em></span>
    <div class="freq"><label for="cll-sns-f">Deliver every</label><select id="cll-sns-f"><option>2 weeks</option><option selected>4 weeks</option><option>6 weeks</option></select><small>Skip or cancel anytime</small></div></label>
</fieldset>`,
css:`.cll-sns{width:min(420px,100%);box-sizing:border-box;margin:0;padding:0;border:0;display:grid;gap:10px;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-sns legend{margin-bottom:10px;color:#F5F5F0;font-weight:700}
.cll-sns .opt{display:block;padding:16px 16px 16px 48px;position:relative;border:1.5px solid #343A3F;border-radius:14px;background:#22272B;cursor:pointer}
.cll-sns .opt>input{position:absolute;left:16px;top:18px;width:18px;height:18px;accent-color:#B9F36B}
.cll-sns .opt>span{display:flex;justify-content:space-between;gap:10px}.cll-sns b{color:#F5F5F0}.cll-sns em{font-style:normal;color:#F5F5F0;font-weight:700}.cll-sns s{color:#92999F;font-weight:400;margin-left:4px}
.cll-sns .opt:has(input:checked){border-color:#B9F36B;background:rgba(185,243,107,.06)}
.cll-sns .freq{display:none;flex-wrap:wrap;align-items:center;gap:8px;margin-top:12px}
.cll-sns .opt:has(input:checked) .freq{display:flex}
.cll-sns select{padding:7px 10px;border-radius:8px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:inherit}
.cll-sns small{flex-basis:100%;font-size:12px}`,
js:``});

R({c:'ecommerce', n:'Recently Viewed Products Strip', d:'A horizontal strip of recently viewed product thumbnails stored in localStorage, with a clear button.', l:'Medium', s:'.cll-rv', p:'center', tags:['recently viewed','localStorage','products'],
h:`<section class="cll-rv"><img class="cll-rv-img" src="{{IMG}}" alt="" hidden><div class="hd"><h3>Recently viewed</h3><button type="button" data-clear>Clear</button></div><ul></ul><p class="empty" hidden>Nothing here yet. Browse the shop to see items here.</p></section>`,
css:`.cll-rv{width:min(600px,100%);box-sizing:border-box;font:13px Inter,system-ui,sans-serif;color:#92999F}
.cll-rv .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.cll-rv h3{margin:0;color:#F5F5F0;font:700 17px "Space Grotesk",Inter,sans-serif}
.cll-rv .hd button{border:0;background:none;color:#B9F36B;font:600 13px Inter,sans-serif;cursor:pointer}
.cll-rv [hidden]{display:none!important}.cll-rv ul{list-style:none;margin:0;padding:0 0 6px;display:flex;gap:10px;overflow-x:auto}
.cll-rv li a{display:grid;gap:4px;width:120px;color:#F5F5F0;text-decoration:none}
.cll-rv li img{width:120px;height:120px;border-radius:12px;object-fit:cover;border:1px solid #343A3F}
.cll-rv li a:hover img,.cll-rv li a:focus-visible img{border-color:#B9F36B}
.cll-rv li a:focus-visible{outline:none}
.cll-rv li small{color:#92999F}
/* a11y: contrast and focus */.cll-rv :focus-visible{outline:2px solid #B9F36B;outline-offset:2px}`,
js:`(function(){
  var s=document.querySelector('.cll-rv');if(!s)return;var ul=s.querySelector('ul'),empty=s.querySelector('.empty'),K='cll-recently-viewed',img=s.getAttribute('data-img')||'';
  var demo=[{n:'Linen Shirt',p:'$48'},{n:'Canvas Tote',p:'$24'},{n:'Ceramic Mug',p:'$18'},{n:'Wool Beanie',p:'$22'}],list;
  try{list=JSON.parse(localStorage.getItem(K))||demo;}catch(e){list=demo;}
  function render(){ul.innerHTML='';list.forEach(function(p,i){var li=document.createElement('li'),a=document.createElement('a'),im=document.createElement('img'),b=document.createElement('span'),sm=document.createElement('small');
    a.href='#';im.src=document.querySelector('.cll-rv-img')?document.querySelector('.cll-rv-img').src:'';im.alt='';im.style.filter='hue-rotate('+(i*70)+'deg)';b.textContent=p.n;sm.textContent=p.p;a.appendChild(im);a.appendChild(b);a.appendChild(sm);li.appendChild(a);ul.appendChild(li);});
    empty.hidden=list.length>0;}
  s.querySelector('[data-clear]').addEventListener('click',function(){list=[];try{localStorage.setItem(K,'[]');}catch(e){}render();});
  render();
})();`});

R({c:'ecommerce', n:'Product Card with Hover Second Image', d:'A shop card that swaps to a second product photo on hover and reveals a quick "Add to bag" bar.', l:'Easy', s:'.cll-swap', p:'center', tags:['product card','hover','image swap'],
h:`<article class="cll-swap">
  <a href="#" class="img"><img src="{{IMG}}" alt="Linen shirt, front"><img class="b" src="{{IMG}}" alt="" aria-hidden="true"><span class="new">New</span></a>
  <button type="button" class="add">+ Add to bag</button>
  <div class="info"><h3><a href="#">Relaxed Linen Shirt</a></h3><p><b>$48</b> · 4 colours</p></div>
</article>`,
css:`.cll-swap{position:relative;width:min(270px,100%);font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-swap .img{position:relative;display:block;aspect-ratio:3/4;border-radius:16px;overflow:hidden;background:#22272B}
.cll-swap .img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .4s,transform .6s}
.cll-swap .img .b{opacity:0;filter:hue-rotate(120deg);transform:scale(1.05)}
.cll-swap:hover .img .b,.cll-swap:focus-within .img .b{opacity:1;transform:none}
.cll-swap .new{position:absolute;left:10px;top:10px;padding:3px 9px;border-radius:999px;background:#F5F5F0;color:#151719;font-weight:700;font-size:11px}
.cll-swap .add{position:absolute;left:10px;right:10px;top:calc(min(270px,100%) * 4 / 3 - 56px);padding:11px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer;opacity:0;transform:translateY(8px);transition:opacity .25s,transform .25s}
.cll-swap:hover .add,.cll-swap .add:focus-visible{opacity:1;transform:none}
.cll-swap .add:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cll-swap .info{padding:10px 2px}.cll-swap h3{margin:0 0 2px;font:600 15px Inter,sans-serif}
.cll-swap h3 a{color:#F5F5F0;text-decoration:none}.cll-swap h3 a:hover{text-decoration:underline}
.cll-swap p{margin:0}.cll-swap p b{color:#F5F5F0}
@media (hover:none){.cll-swap .add{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.cll-swap,.cll-swap *,.cll-swap::before,.cll-swap::after,.cll-swap *::before,.cll-swap *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

R({c:'ecommerce', n:'Cart Line Item with Saved for Later', d:'A cart row with quantity stepper, remove and "save for later" actions that move the item to a saved list.', l:'Medium', s:'.cll-cart', p:'center', tags:['cart','save for later','line item'],
h:`<section class="cll-cart">
  <h3>Your bag <span data-count>(1)</span></h3>
  <ul class="bag"><li><img src="{{IMG}}" alt=""><div><b>Canvas Tote</b><small>Natural · One size</small><div class="acts"><button type="button" data-save>Save for later</button><button type="button" data-rm>Remove</button></div></div><div class="q"><button type="button" data-q="-1" aria-label="Decrease quantity">−</button><output aria-live="polite">1</output><button type="button" data-q="1" aria-label="Increase quantity">+</button></div><strong>$24</strong></li></ul>
  <p class="empty" hidden>Your bag is empty.</p>
  <h4>Saved for later</h4><ul class="saved"><li class="none">No saved items.</li></ul>
</section>`,
css:`.cll-cart{width:min(560px,100%);box-sizing:border-box;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-cart h3{margin:0 0 12px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cll-cart h4{margin:18px 0 8px;color:#F5F5F0;font-size:13px;text-transform:uppercase;letter-spacing:.06em}
.cll-cart ul{list-style:none;margin:0;padding:0}
.cll-cart .bag li,.cll-cart .saved li:not(.none){display:grid;grid-template-columns:64px 1fr auto auto;gap:12px;align-items:center;padding:10px 0;border-top:1px solid #343A3F}
.cll-cart img{width:64px;height:64px;border-radius:10px;object-fit:cover}
.cll-cart b{display:block;color:#F5F5F0}.cll-cart small{font-size:12px}
.cll-cart .acts{display:flex;gap:12px;margin-top:4px}
.cll-cart .acts button,.cll-cart .saved button{padding:0;border:0;background:none;color:#B9F36B;font:600 12px Inter,sans-serif;cursor:pointer;text-decoration:underline}
.cll-cart [data-rm]{color:#92999F!important}
.cll-cart .q{display:flex;align-items:center;gap:4px;padding:3px;border-radius:9px;border:1px solid #343A3F}
.cll-cart .q button{width:26px;height:26px;border:0;border-radius:6px;background:#2B3136;color:#F5F5F0;cursor:pointer}
.cll-cart output{min-width:20px;text-align:center;color:#F5F5F0;font-weight:700}
.cll-cart strong{color:#F5F5F0}
.cll-cart button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cll-cart [hidden]{display:none!important}.cll-cart .none{font-size:13px}`,
js:`(function(){
  var s=document.querySelector('.cll-cart');if(!s)return;var bag=s.querySelector('.bag'),saved=s.querySelector('.saved'),empty=s.querySelector('.empty'),cnt=s.querySelector('[data-count]'),price=24;
  function upd(){var n=bag.children.length;cnt.textContent='('+n+')';empty.hidden=n>0;var none=saved.querySelector('.none');if(none)none.hidden=saved.children.length>1;}
  s.addEventListener('click',function(e){var t=e.target,li=t.closest('li');if(!li)return;
    if(t.hasAttribute('data-q')){var o=li.querySelector('output'),q=Math.max(1,+o.textContent+ +t.getAttribute('data-q'));o.textContent=q;li.querySelector('strong').textContent='$'+(q*price);}
    if(t.hasAttribute('data-rm')){li.remove();}
    if(t.hasAttribute('data-save')){t.textContent='Move to bag';t.removeAttribute('data-save');t.setAttribute('data-move','');saved.appendChild(li);}
    else if(t.hasAttribute('data-move')){t.textContent='Save for later';t.removeAttribute('data-move');t.setAttribute('data-save','');bag.appendChild(li);}
    upd();});
  upd();
})();`});

/* ---------- AUTH ---------- */
R({c:'auth', n:'Passwordless Email Code Login', d:'A two-step sign-in: enter email, then a 6-digit code with auto-advance, paste support and a resend timer.', l:'Advanced', s:'.cll-otp', p:'center', tags:['otp','passwordless','code'],
h:`<section class="cll-otp">
  <form data-step="1"><h3>Sign in</h3><p>We'll email you a one-time code.</p><label for="cll-otp-e">Email</label><input id="cll-otp-e" type="email" autocomplete="email" required placeholder="you@email.com"><button type="submit">Send code</button></form>
  <form data-step="2" hidden><h3>Check your email</h3><p>Enter the 6-digit code sent to <b data-email></b></p>
    <fieldset><legend class="sr">One-time code</legend><div class="code"><input inputmode="numeric" maxlength="1" aria-label="Digit 1" autocomplete="one-time-code"><input inputmode="numeric" maxlength="1" aria-label="Digit 2"><input inputmode="numeric" maxlength="1" aria-label="Digit 3"><input inputmode="numeric" maxlength="1" aria-label="Digit 4"><input inputmode="numeric" maxlength="1" aria-label="Digit 5"><input inputmode="numeric" maxlength="1" aria-label="Digit 6"></div></fieldset>
    <button type="submit">Verify</button><p class="rs" aria-live="polite"><button type="button" data-resend disabled>Resend code in <span>30</span>s</button></p><button type="button" class="back" data-back>← Use a different email</button></form>
</section>`,
css:`.cll-otp{width:min(380px,100%);box-sizing:border-box;padding:26px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-otp form{display:grid;gap:10px}.cll-otp [hidden]{display:none!important}
.cll-otp h3{margin:0;color:#F5F5F0;font:800 22px "Space Grotesk",Inter,sans-serif}.cll-otp p{margin:0}.cll-otp b{color:#F5F5F0}
.cll-otp label{color:#F5F5F0;font-weight:600}
.cll-otp input{padding:12px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:15px Inter,sans-serif}
.cll-otp input:focus{outline:2px solid #B9F36B;border-color:transparent}
.cll-otp fieldset{border:0;margin:0;padding:0}
.cll-otp .code{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
.cll-otp .code input{min-width:0;width:100%;box-sizing:border-box;padding:12px 0;text-align:center;font:700 20px "JetBrains Mono",monospace}
.cll-otp button[type=submit]{padding:13px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}
.cll-otp .rs button,.cll-otp .back{justify-self:start;padding:0;border:0;background:none;color:#B9F36B;font:600 13px Inter,sans-serif;cursor:pointer}
.cll-otp .rs button:disabled{color:#92999F;cursor:default}
.cll-otp button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cll-otp .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.cll-otp,.cll-otp *,.cll-otp::before,.cll-otp::after,.cll-otp *::before,.cll-otp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.cll-otp');if(!s)return;var f1=s.querySelector('[data-step="1"]'),f2=s.querySelector('[data-step="2"]'),ins=f2.querySelectorAll('.code input'),rs=f2.querySelector('[data-resend]'),tm;
  function timer(){var n=30;rs.disabled=true;rs.innerHTML='';rs.appendChild(document.createTextNode('Resend code in '));var sp=document.createElement('span');sp.textContent=n;rs.appendChild(sp);rs.appendChild(document.createTextNode('s'));
    clearInterval(tm);tm=setInterval(function(){n--;sp.textContent=n;if(n<=0){clearInterval(tm);rs.disabled=false;rs.textContent='Resend code';}},1000);}
  f1.addEventListener('submit',function(e){e.preventDefault();f2.querySelector('[data-email]').textContent=f1.querySelector('input').value;f1.hidden=true;f2.hidden=false;ins[0].focus();timer();});
  f2.addEventListener('submit',function(e){e.preventDefault();f2.querySelector('button[type=submit]').textContent='✓ Signed in';});
  rs.addEventListener('click',timer);
  f2.querySelector('[data-back]').addEventListener('click',function(){f2.hidden=true;f1.hidden=false;f1.querySelector('input').focus();clearInterval(tm);});
  ins.forEach(function(inp,i){
    inp.addEventListener('input',function(){inp.value=inp.value.replace(/\\D/g,'').slice(0,1);if(inp.value&&ins[i+1])ins[i+1].focus();});
    inp.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!inp.value&&ins[i-1])ins[i-1].focus();});
    inp.addEventListener('paste',function(e){var t=(e.clipboardData||window.clipboardData).getData('text').replace(/\\D/g,'').slice(0,6);if(!t)return;e.preventDefault();t.split('').forEach(function(c,k){if(ins[k])ins[k].value=c;});(ins[t.length]||ins[5]).focus();});
  });
})();`});

R({c:'auth', n:'Account Security Checklist', d:'A security settings card listing 2FA, recovery email, backup codes and sessions with a strength score bar.', l:'Easy', s:'.cll-secure', p:'center', tags:['security','settings','2fa'],
h:`<section class="cll-secure">
  <header><h3>Account security</h3><span>Good</span></header>
  <div class="bar" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100" aria-label="Security score"><i style="width:75%"></i></div>
  <ul>
    <li class="ok"><b>Strong password</b><small>Updated 2 months ago</small><a href="#">Change</a></li>
    <li class="ok"><b>Two-factor authentication</b><small>Authenticator app</small><a href="#">Manage</a></li>
    <li class="ok"><b>Recovery email</b><small>a•••@gmail.com</small><a href="#">Edit</a></li>
    <li class="todo"><b>Backup codes</b><small>Not generated yet</small><a href="#">Generate</a></li>
  </ul>
</section>`,
css:`.cll-secure{width:min(460px,100%);box-sizing:border-box;padding:22px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-secure header{display:flex;justify-content:space-between;align-items:center}
.cll-secure h3{margin:0;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cll-secure header span{padding:3px 10px;border-radius:999px;background:rgba(185,243,107,.12);color:#B9F36B;font-weight:700;font-size:12px}
.cll-secure .bar{height:6px;margin:14px 0 8px;border-radius:6px;background:#343A3F;overflow:hidden}.cll-secure .bar i{display:block;height:100%;background:#B9F36B}
.cll-secure ul{list-style:none;margin:0;padding:0}
.cll-secure li{display:grid;grid-template-columns:28px 1fr auto;grid-template-rows:auto auto;column-gap:10px;align-items:center;padding:12px 0;border-top:1px solid #343A3F}
.cll-secure li::before{content:"✓";grid-row:span 2;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#B9F36B;color:#151719;font:900 12px Inter,sans-serif}
.cll-secure li.todo::before{content:"!";background:#F5C76B}
.cll-secure b{color:#F5F5F0;font-weight:600}.cll-secure small{grid-column:2;font-size:12px}
.cll-secure a{grid-row:1/3;grid-column:3;color:#B9F36B;font-weight:600;text-decoration:none}.cll-secure .todo a{padding:6px 12px;border-radius:8px;background:#F5C76B;color:#151719}
.cll-secure a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:``});

/* ---------- CHAT ---------- */
R({c:'chat', n:'AI Chat Suggested Prompts', d:'An AI assistant empty state with a greeting and clickable prompt cards that fill the composer.', l:'Easy', s:'.cll-prompts', p:'center', tags:['ai','prompts','assistant'],
h:`<section class="cll-prompts">
  <div class="hi"><span class="av" aria-hidden="true">✦</span><h3>How can I help you build today?</h3></div>
  <div class="grid">
    <button type="button"><b>Make a hero</b><span>for a fitness coaching offer</span></button>
    <button type="button"><b>Restyle my button</b><span>to match brand colour #FF6B6B</span></button>
    <button type="button"><b>Explain this CSS</b><span>line by line, for a beginner</span></button>
    <button type="button"><b>Write FAQ copy</b><span>for a 6-week online course</span></button>
  </div>
  <form><label class="sr" for="cll-pr-i">Message</label><textarea id="cll-pr-i" rows="1" placeholder="Ask Codely AI…"></textarea><button type="submit" aria-label="Send">↑</button></form>
</section>`,
css:`.cll-prompts{width:min(600px,100%);box-sizing:border-box;padding:24px;border-radius:20px;background:#151719;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-prompts .hi{display:grid;justify-items:center;gap:10px;margin-bottom:20px;text-align:center}
.cll-prompts .av{display:grid;place-items:center;width:48px;height:48px;border-radius:14px;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font-size:22px}
.cll-prompts h3{margin:0;color:#F5F5F0;font:700 22px "Space Grotesk",Inter,sans-serif}
.cll-prompts .grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px}
.cll-prompts .grid button{display:grid;gap:2px;padding:14px;border:1px solid #343A3F;border-radius:14px;background:#22272B;color:#92999F;font:13px Inter,sans-serif;text-align:left;cursor:pointer;transition:border-color .2s,transform .2s}
.cll-prompts .grid button:hover{border-color:#B9F36B;transform:translateY(-2px)}
.cll-prompts .grid b{color:#F5F5F0;font-size:14px}
.cll-prompts form{display:flex;align-items:flex-end;gap:8px;padding:8px 8px 8px 14px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.cll-prompts form:focus-within{border-color:#B9F36B}
.cll-prompts textarea{flex:1;border:0;background:none;color:#F5F5F0;font:inherit;resize:none;padding:8px 0;max-height:120px}.cll-prompts textarea:focus{outline:none}
.cll-prompts form button{width:36px;height:36px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:800 16px Inter,sans-serif;cursor:pointer}
.cll-prompts button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cll-prompts .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (max-width:480px){.cll-prompts .grid{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.cll-prompts,.cll-prompts *,.cll-prompts::before,.cll-prompts::after,.cll-prompts *::before,.cll-prompts *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.cll-prompts');if(!s)return;var ta=s.querySelector('textarea');
  s.querySelectorAll('.grid button').forEach(function(b){b.addEventListener('click',function(){ta.value=b.querySelector('b').textContent+' '+b.querySelector('span').textContent;ta.focus();grow();});});
  function grow(){ta.style.height='auto';ta.style.height=ta.scrollHeight+'px';}
  ta.addEventListener('input',grow);
  s.querySelector('form').addEventListener('submit',function(e){e.preventDefault();});
})();`});

R({c:'chat', n:'Support Chat Rating Prompt', d:'An end-of-chat bubble asking the user to rate the conversation with thumbs up/down and an optional note.', l:'Easy', s:'.cll-crate', p:'center', tags:['csat','rating','support'],
h:`<div class="cll-crate" role="group" aria-labelledby="cll-cr-q">
  <p id="cll-cr-q">How did we do today?</p>
  <div class="btns"><button type="button" aria-pressed="false" data-v="up" aria-label="Helpful">👍</button><button type="button" aria-pressed="false" data-v="down" aria-label="Not helpful">👎</button></div>
  <p class="thx" role="status" aria-live="polite"></p>
</div>`,
css:`.cll-crate{width:min(320px,100%);box-sizing:border-box;padding:16px;border-radius:16px 16px 16px 4px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cll-crate p{margin:0}
.cll-crate .btns{display:flex;gap:8px;margin:10px 0 0}
.cll-crate button{width:48px;height:42px;border:1px solid #343A3F;border-radius:10px;background:#2B3136;font-size:20px;cursor:pointer;transition:transform .15s,border-color .2s}
.cll-crate button:hover{transform:scale(1.08)}
.cll-crate button[aria-pressed=true]{border-color:#B9F36B;background:rgba(185,243,107,.12)}
.cll-crate button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cll-crate .thx{margin-top:8px;color:#B9F36B;font-size:13px}.cll-crate .thx:empty{display:none}
@media (prefers-reduced-motion:reduce){.cll-crate,.cll-crate *,.cll-crate::before,.cll-crate::after,.cll-crate *::before,.cll-crate *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
/* a11y: contrast and focus */.cll-crate .btns > button:nth-of-type(1){color:#a6a6a6}.cll-crate .btns > button:nth-of-type(2){color:#a6a6a6}`,
js:`(function(){
  var w=document.querySelector('.cll-crate');if(!w)return;var bs=w.querySelectorAll('button'),t=w.querySelector('.thx');
  bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});t.textContent=b.getAttribute('data-v')==='up'?'Thanks! Glad we could help.':'Sorry about that. A teammate will follow up by email.';});});
})();`});

/* ---------- COMMUNITY ---------- */
R({c:'community', n:'Upvote Feature Request List', d:'A product feedback board: requests with upvote buttons (one vote each), sorted by votes, with status tags.', l:'Medium', s:'.cll-votes', p:'center', tags:['feedback','upvote','roadmap'],
h:`<section class="cll-votes"><h3>Feature requests</h3><ol>
  <li data-v="42"><button type="button" aria-pressed="false" aria-label="Upvote Figma import"><span aria-hidden="true">▲</span><b>42</b></button><div><strong>Figma import</strong><small class="pl">Planned</small></div></li>
  <li data-v="35"><button type="button" aria-pressed="false" aria-label="Upvote Dark/light preview toggle"><span aria-hidden="true">▲</span><b>35</b></button><div><strong>Dark/light preview toggle</strong><small class="ip">In progress</small></div></li>
  <li data-v="28"><button type="button" aria-pressed="false" aria-label="Upvote Vue export"><span aria-hidden="true">▲</span><b>28</b></button><div><strong>Vue export</strong><small>Under review</small></div></li>
</ol></section>`,
css:`.cll-votes{width:min(460px,100%);box-sizing:border-box;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-votes h3{margin:0 0 12px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cll-votes ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.cll-votes li{display:flex;align-items:center;gap:14px;padding:12px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.cll-votes button{display:grid;justify-items:center;width:52px;padding:6px 0;border:1px solid #343A3F;border-radius:10px;background:#2B3136;color:#92999F;font:12px Inter,sans-serif;cursor:pointer;transition:all .2s}
.cll-votes button b{color:#F5F5F0;font-size:15px}
.cll-votes button[aria-pressed=true]{border-color:#B9F36B;background:rgba(185,243,107,.12);color:#B9F36B}.cll-votes button[aria-pressed=true] b{color:#B9F36B}
.cll-votes button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cll-votes li div{display:grid;gap:4px}.cll-votes strong{color:#F5F5F0}
.cll-votes small{justify-self:start;padding:2px 8px;border-radius:999px;background:#2B3136;font-size:11px}
.cll-votes .pl{background:rgba(167,139,250,.15);color:#A78BFA}.cll-votes .ip{background:rgba(245,199,107,.15);color:#F5C76B}
@media (prefers-reduced-motion:reduce){.cll-votes,.cll-votes *,.cll-votes::before,.cll-votes::after,.cll-votes *::before,.cll-votes *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.cll-votes');if(!s)return;var ol=s.querySelector('ol');
  s.querySelectorAll('li button').forEach(function(b){b.addEventListener('click',function(){var li=b.closest('li'),on=b.getAttribute('aria-pressed')!=='true',v=+li.getAttribute('data-v')+(on?1:-1);
    li.setAttribute('data-v',v);b.querySelector('b').textContent=v;b.setAttribute('aria-pressed',on?'true':'false');
    Array.prototype.slice.call(ol.children).sort(function(a,c){return c.getAttribute('data-v')-a.getAttribute('data-v');}).forEach(function(x){ol.appendChild(x);});b.focus();});});
})();`});

R({c:'community', n:'Event RSVP Card with Attendees', d:'A meetup card with date block, location, attendee avatars and an RSVP toggle that updates the count.', l:'Easy', s:'.cll-rsvp', p:'center', tags:['event','rsvp','meetup'],
h:`<article class="cll-rsvp">
  <div class="dt" aria-hidden="true"><b>JAN</b><span>18</span></div>
  <div class="in"><h3>Builders Meetup: Manila</h3><p>Sat, Jan 18 · 2:00 PM · BGC, Taguig</p>
    <div class="ppl"><span class="av" aria-hidden="true"><i>AC</i><i>BI</i><i>CP</i></span><span data-n>23 going</span></div></div>
  <button type="button" aria-pressed="false">RSVP</button>
</article>`,
css:`.cll-rsvp{display:grid;grid-template-columns:auto 1fr auto;gap:16px;align-items:center;width:min(520px,100%);box-sizing:border-box;padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:13px Inter,system-ui,sans-serif;color:#92999F}
.cll-rsvp .dt{display:grid;justify-items:center;width:60px;padding:8px 0;border-radius:12px;background:#151719;border:1px solid #343A3F}
.cll-rsvp .dt b{color:#FF7777;font-size:11px;letter-spacing:.1em}.cll-rsvp .dt span{color:#F5F5F0;font:800 24px "Space Grotesk",sans-serif}
.cll-rsvp h3{margin:0 0 2px;color:#F5F5F0;font:700 17px "Space Grotesk",Inter,sans-serif}.cll-rsvp p{margin:0 0 8px}
.cll-rsvp .ppl{display:flex;align-items:center;gap:8px}
.cll-rsvp .av{display:flex}.cll-rsvp .av i{display:grid;place-items:center;width:24px;height:24px;margin-left:-6px;border-radius:50%;border:2px solid #22272B;background:#A78BFA;color:#151719;font:800 9px Inter,sans-serif;font-style:normal}
.cll-rsvp .av i:first-child{margin-left:0;background:#B9F36B}.cll-rsvp .av i:last-child{background:#F5C76B}
.cll-rsvp button{padding:11px 18px;border:1px solid #B9F36B;border-radius:10px;background:none;color:#B9F36B;font:700 14px Inter,sans-serif;cursor:pointer}
.cll-rsvp button[aria-pressed=true]{background:#B9F36B;color:#151719}
.cll-rsvp button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:460px){.cll-rsvp{grid-template-columns:auto 1fr}.cll-rsvp button{grid-column:1/-1}}`,
js:`(function(){
  var c=document.querySelector('.cll-rsvp');if(!c)return;var b=c.querySelector('button'),n=c.querySelector('[data-n]'),base=23;
  b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on?'true':'false');b.textContent=on?'✓ Going':'RSVP';n.textContent=(base+(on?1:0))+' going'+(on?' (including you)':'');});
})();`});

/* ---------- CALENDAR ---------- */
R({c:'calendar', n:'Countdown Event Date Card', d:'An upcoming event card with a calendar-style date tile and a live "starts in" countdown to a target date.', l:'Medium', s:'.cll-evcd', p:'center', tags:['event','countdown','date'],
h:`<article class="cll-evcd" data-date="2027-01-15T18:00:00">
  <div class="tile" aria-hidden="true"><b data-m>JAN</b><span data-d>15</span></div>
  <div><h3>Live workshop: Funnels that convert</h3><p>Online · 6:00 PM your time</p><p class="cd" aria-live="off">Starts in <span data-cd>…</span></p></div>
</article>`,
css:`.cll-evcd{display:flex;gap:16px;align-items:center;width:min(460px,100%);box-sizing:border-box;padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:13px Inter,system-ui,sans-serif;color:#92999F}
.cll-evcd .tile{flex:none;display:grid;width:70px;border-radius:12px;overflow:hidden;text-align:center;background:#F5F5F0}
.cll-evcd .tile b{padding:4px 0;background:#B9F36B;color:#151719;font-size:12px;letter-spacing:.1em}
.cll-evcd .tile span{padding:6px 0;color:#151719;font:800 28px "Space Grotesk",sans-serif}
.cll-evcd h3{margin:0 0 4px;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}.cll-evcd p{margin:0}
.cll-evcd .cd{margin-top:8px;color:#F5F5F0}.cll-evcd [data-cd]{color:#B9F36B;font:700 13px "JetBrains Mono",monospace}
@media (prefers-reduced-motion:reduce){.cll-evcd,.cll-evcd *,.cll-evcd::before,.cll-evcd::after,.cll-evcd *::before,.cll-evcd *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var c=document.querySelector('.cll-evcd');if(!c)return;var t=new Date(c.getAttribute('data-date')),o=c.querySelector('[data-cd]');
  c.querySelector('[data-m]').textContent=t.toLocaleString('en-US',{month:'short'}).toUpperCase();c.querySelector('[data-d]').textContent=t.getDate();
  function tick(){var ms=t-new Date();if(ms<=0){o.textContent='now — join live';return;}var d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);o.textContent=d+'d '+h+'h '+m+'m';}
  tick();setInterval(tick,30000);
})();`});

R({c:'calendar', n:'Week Strip Date Selector', d:'A horizontally scrolling strip of days (like booking apps) with prev/next week buttons and keyboard support.', l:'Medium', s:'.cll-week', p:'center', tags:['booking','dates','strip'],
h:`<div class="cll-week">
  <div class="hd"><button type="button" data-w="-1" aria-label="Previous week">‹</button><b aria-live="polite" data-label></b><button type="button" data-w="1" aria-label="Next week">›</button></div>
  <div class="days" role="radiogroup" aria-label="Choose a date"></div>
</div>`,
css:`.cll-week{width:min(460px,100%);box-sizing:border-box;padding:16px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:13px Inter,system-ui,sans-serif;color:#92999F}
.cll-week .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}
.cll-week .hd b{color:#F5F5F0;font:700 15px "Space Grotesk",Inter,sans-serif}
.cll-week .hd button{width:34px;height:34px;border:1px solid #343A3F;border-radius:50%;background:none;color:#F5F5F0;font-size:18px;cursor:pointer}
.cll-week .days{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}
.cll-week .days button{display:grid;gap:2px;justify-items:center;padding:10px 0;border:1px solid #343A3F;border-radius:12px;background:#2B3136;color:#92999F;font:12px Inter,sans-serif;cursor:pointer}
.cll-week .days b{color:#F5F5F0;font:700 17px "Space Grotesk",sans-serif}
.cll-week .days button:disabled{opacity:.35;cursor:not-allowed}
.cll-week .days button[aria-checked=true]{background:#B9F36B;border-color:#B9F36B;color:#151719}.cll-week .days button[aria-checked=true] b{color:#151719}
.cll-week button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
  var w=document.querySelector('.cll-week');if(!w)return;var box=w.querySelector('.days'),lbl=w.querySelector('[data-label]'),today=new Date();today.setHours(0,0,0,0);
  var start=new Date(today),sel=new Date(today);start.setDate(start.getDate()-start.getDay());
  function render(){box.innerHTML='';var btns=[];for(var i=0;i<7;i++){var d=new Date(start);d.setDate(start.getDate()+i);var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');
      var on=d.getTime()===sel.getTime();b.setAttribute('aria-checked',on?'true':'false');b.tabIndex=on?0:-1;b.disabled=d<today;b.setAttribute('aria-label',d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'}));
      var s=document.createElement('span');s.textContent=d.toLocaleDateString('en-US',{weekday:'short'});var n=document.createElement('b');n.textContent=d.getDate();b.appendChild(s);b.appendChild(n);
      (function(d){b.addEventListener('click',function(){sel=d;render();box.querySelector('[aria-checked=true]').focus();});})(d);box.appendChild(b);btns.push(b);}
    if(!box.querySelector('[tabindex="0"]')){var f=btns.filter(function(x){return !x.disabled;})[0];if(f)f.tabIndex=0;}
    lbl.textContent=start.toLocaleDateString('en-US',{month:'long',year:'numeric'});}
  box.addEventListener('keydown',function(e){var bs=Array.prototype.filter.call(box.children,function(x){return !x.disabled;}),i=bs.indexOf(document.activeElement);if(i<0)return;
    if(e.key==='ArrowRight'&&bs[i+1]){e.preventDefault();bs[i+1].click();}if(e.key==='ArrowLeft'&&bs[i-1]){e.preventDefault();bs[i-1].click();}});
  w.querySelectorAll('[data-w]').forEach(function(b){b.addEventListener('click',function(){start.setDate(start.getDate()+7*b.getAttribute('data-w'));render();});});
  render();
})();`});

/* ---------- MEDIA ---------- */
R({c:'media', n:'Image Comparison Toggle', d:'Two image states (e.g. original / edited) with a segmented toggle and crossfade — simpler than a slider on mobile.', l:'Easy', s:'.cll-imgtog', p:'center', tags:['compare','image','toggle'],
h:`<figure class="cll-imgtog">
  <div class="st"><img src="{{IMG}}" alt="Original photo"><img class="b" src="{{IMG}}" alt="Edited photo with warm grade"></div>
  <div class="seg" role="group" aria-label="Show version"><button type="button" aria-pressed="true" data-v="a">Original</button><button type="button" aria-pressed="false" data-v="b">Edited</button></div>
</figure>`,
css:`.cll-imgtog{width:min(460px,100%);margin:0;font:13px Inter,system-ui,sans-serif}
.cll-imgtog .st{position:relative;aspect-ratio:4/3;border-radius:16px;overflow:hidden;border:1px solid #343A3F}
.cll-imgtog img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .45s}
.cll-imgtog .b{opacity:0;filter:sepia(.4) saturate(1.6) hue-rotate(-10deg) contrast(1.1)}
.cll-imgtog.ed .b{opacity:1}
.cll-imgtog .seg{display:flex;justify-content:center;gap:4px;width:max-content;margin:12px auto 0;padding:4px;border-radius:999px;background:#22272B;border:1px solid #343A3F}
.cll-imgtog .seg button{padding:8px 16px;border:0;border-radius:999px;background:none;color:#92999F;font:600 13px Inter,sans-serif;cursor:pointer}
.cll-imgtog .seg button[aria-pressed=true]{background:#B9F36B;color:#151719}
.cll-imgtog .seg button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cll-imgtog img{transition:none}}`,
js:`(function(){
  var f=document.querySelector('.cll-imgtog');if(!f)return;var bs=f.querySelectorAll('.seg button'),b=f.querySelector('.b'),a=f.querySelector('img');
  bs.forEach(function(x){x.addEventListener('click',function(){var ed=x.getAttribute('data-v')==='b';bs.forEach(function(y){y.setAttribute('aria-pressed',y===x?'true':'false');});f.classList.toggle('ed',ed);b.setAttribute('aria-hidden',ed?'false':'true');a.setAttribute('aria-hidden',ed?'true':'false');});});
  b.setAttribute('aria-hidden','true');
})();`});

R({c:'media', n:'Mini Audio Player Bar', d:'A slim sticky-style audio player with play/pause, seek bar, time labels and playback speed — works with a real <audio> source.', l:'Medium', s:'.cll-mini', p:'center', tags:['audio','player','podcast'],
h:`<div class="cll-mini">
  <audio preload="none"></audio>
  <button type="button" data-pp aria-label="Play">▶</button>
  <div class="mid"><b>Ep. 12 — Designing for trust</b><div class="row"><span data-cur>0:00</span><input type="range" min="0" max="100" value="0" aria-label="Seek"><span data-dur>18:24</span></div></div>
  <button type="button" data-rate aria-label="Playback speed 1x">1×</button>
</div>`,
css:`.cll-mini{display:flex;align-items:center;gap:12px;width:min(520px,100%);box-sizing:border-box;padding:10px 14px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font:12px Inter,system-ui,sans-serif;color:#92999F}
.cll-mini [data-pp]{flex:none;width:42px;height:42px;border:0;border-radius:50%;background:#B9F36B;color:#151719;font-size:14px;cursor:pointer}
.cll-mini .mid{flex:1;min-width:0}.cll-mini b{display:block;color:#F5F5F0;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cll-mini .row{display:flex;align-items:center;gap:8px;margin-top:4px}
.cll-mini input{flex:1;accent-color:#B9F36B}
.cll-mini span{font-family:"JetBrains Mono",monospace}
.cll-mini [data-rate]{flex:none;padding:6px 9px;border:1px solid #343A3F;border-radius:8px;background:none;color:#F5F5F0;font:700 12px "JetBrains Mono",monospace;cursor:pointer}
.cll-mini button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cll-mini,.cll-mini *,.cll-mini::before,.cll-mini::after,.cll-mini *::before,.cll-mini *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var w=document.querySelector('.cll-mini');if(!w)return;var a=w.querySelector('audio'),pp=w.querySelector('[data-pp]'),r=w.querySelector('input'),cur=w.querySelector('[data-cur]'),dur=w.querySelector('[data-dur]'),rb=w.querySelector('[data-rate]'),rates=[1,1.25,1.5,2],ri=0,fake=0,iv,total=1104;
  function fmt(s){s=Math.floor(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
  function hasSrc(){return !!a.getAttribute('src');}
  function set(play){pp.textContent=play?'❚❚':'▶';pp.setAttribute('aria-label',play?'Pause':'Play');}
  pp.addEventListener('click',function(){
    if(hasSrc()){if(a.paused){a.play();set(true);}else{a.pause();set(false);}return;}
    if(iv){clearInterval(iv);iv=0;set(false);}else{set(true);iv=setInterval(function(){fake=Math.min(total,fake+rates[ri]);r.value=fake/total*100;cur.textContent=fmt(fake);if(fake>=total){clearInterval(iv);iv=0;set(false);}},1000);}
  });
  r.addEventListener('input',function(){if(hasSrc()&&a.duration)a.currentTime=r.value/100*a.duration;else{fake=r.value/100*total;cur.textContent=fmt(fake);}});
  a.addEventListener('timeupdate',function(){if(a.duration){r.value=a.currentTime/a.duration*100;cur.textContent=fmt(a.currentTime);dur.textContent=fmt(a.duration);}});
  rb.addEventListener('click',function(){ri=(ri+1)%rates.length;a.playbackRate=rates[ri];rb.textContent=rates[ri]+'×';rb.setAttribute('aria-label','Playback speed '+rates[ri]+'x');});
})();`});

/* ---------- ONBOARDING ---------- */
R({c:'onboarding', n:'Profile Completion Card', d:'A "Complete your profile" card with a percentage ring and a checklist of remaining tasks that tick off when clicked.', l:'Easy', s:'.cll-pcomp', p:'center', tags:['profile','completion','checklist'],
h:`<section class="cll-pcomp">
  <header><div class="ring" style="--p:40" role="img" aria-label="Profile 40% complete"><span>40%</span></div><div><h3>Complete your profile</h3><p>Profiles with a photo get more replies.</p></div></header>
  <ul>
    <li><button type="button" aria-pressed="true">Add your name</button></li>
    <li><button type="button" aria-pressed="true">Verify email</button></li>
    <li><button type="button" aria-pressed="false">Upload a photo</button></li>
    <li><button type="button" aria-pressed="false">Write a short bio</button></li>
    <li><button type="button" aria-pressed="false">Connect a website</button></li>
  </ul>
</section>`,
css:`.cll-pcomp{width:min(400px,100%);box-sizing:border-box;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-pcomp header{display:flex;gap:14px;align-items:center;margin-bottom:14px}
.cll-pcomp .ring{flex:none;display:grid;place-items:center;width:64px;height:64px;border-radius:50%;background:conic-gradient(#B9F36B calc(var(--p)*1%),#343A3F 0);transition:background .4s}
.cll-pcomp .ring span{display:grid;place-items:center;width:50px;height:50px;border-radius:50%;background:#22272B;color:#F5F5F0;font:800 14px "Space Grotesk",sans-serif}
.cll-pcomp h3{margin:0;color:#F5F5F0;font:700 17px "Space Grotesk",Inter,sans-serif}.cll-pcomp p{margin:2px 0 0;font-size:13px}
.cll-pcomp ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.cll-pcomp li button{display:flex;align-items:center;gap:10px;width:100%;padding:10px;border:0;border-radius:10px;background:none;color:#F5F5F0;font:inherit;text-align:left;cursor:pointer}
.cll-pcomp li button:hover{background:#2B3136}
.cll-pcomp li button::before{content:"";flex:none;width:18px;height:18px;border-radius:50%;border:2px solid #92999F;box-sizing:border-box}
.cll-pcomp li button[aria-pressed=true]{color:#92999F;text-decoration:line-through}
.cll-pcomp li button[aria-pressed=true]::before{content:"✓";display:grid;place-items:center;border:0;background:#B9F36B;color:#151719;font:900 11px Inter,sans-serif}
.cll-pcomp button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cll-pcomp,.cll-pcomp *,.cll-pcomp::before,.cll-pcomp::after,.cll-pcomp *::before,.cll-pcomp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.cll-pcomp');if(!s)return;var bs=s.querySelectorAll('li button'),ring=s.querySelector('.ring');
  function upd(){var d=Array.prototype.filter.call(bs,function(b){return b.getAttribute('aria-pressed')==='true';}).length,p=Math.round(d/bs.length*100);ring.style.setProperty('--p',p);ring.querySelector('span').textContent=p+'%';ring.setAttribute('aria-label','Profile '+p+'% complete');}
  bs.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');upd();});});upd();
})();`});

R({c:'onboarding', n:'Goal Picker Onboarding Step', d:'An onboarding step asking "What do you want to build?" with multi-select goal cards, a progress bar and Continue/Skip.', l:'Easy', s:'.cll-goals', p:'center', tags:['onboarding','multi-select','goals'],
h:`<section class="cll-goals">
  <div class="pb" role="progressbar" aria-valuenow="2" aria-valuemin="1" aria-valuemax="4" aria-label="Step 2 of 4"><i style="width:50%"></i></div>
  <small>Step 2 of 4</small>
  <h2>What do you want to build?</h2><p>Pick as many as you like. We'll tailor your starter components.</p>
  <div class="grid" role="group" aria-label="Goals">
    <button type="button" aria-pressed="false">🚀<b>Landing page</b></button><button type="button" aria-pressed="false">🛒<b>Online store</b></button><button type="button" aria-pressed="false">🎓<b>Course site</b></button><button type="button" aria-pressed="false">📅<b>Webinar funnel</b></button><button type="button" aria-pressed="false">💼<b>Portfolio</b></button><button type="button" aria-pressed="false">📰<b>Blog</b></button>
  </div>
  <div class="ft"><button type="button" class="skip">Skip</button><button type="button" class="go" disabled>Continue</button></div>
</section>`,
css:`.cll-goals{width:min(520px,100%);box-sizing:border-box;padding:26px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-goals .pb{height:4px;border-radius:4px;background:#343A3F;margin-bottom:8px}.cll-goals .pb i{display:block;height:100%;border-radius:4px;background:#B9F36B}
.cll-goals h2{margin:12px 0 4px;color:#F5F5F0;font:800 24px "Space Grotesk",Inter,sans-serif}.cll-goals p{margin:0 0 18px}
.cll-goals .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:20px}
.cll-goals .grid button{display:grid;justify-items:center;gap:6px;padding:16px 8px;border:1.5px solid #343A3F;border-radius:14px;background:#2B3136;font-size:24px;cursor:pointer;transition:border-color .2s,background .2s}
.cll-goals .grid b{color:#F5F5F0;font:600 13px Inter,sans-serif}
.cll-goals .grid button[aria-pressed=true]{border-color:#B9F36B;background:rgba(185,243,107,.1)}
.cll-goals .ft{display:flex;justify-content:space-between}
.cll-goals .skip{padding:12px 4px;border:0;background:none;color:#92999F;font:600 14px Inter,sans-serif;cursor:pointer}
.cll-goals .go{padding:12px 22px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}.cll-goals .go:disabled{background:#343A3F;color:#92999F;cursor:not-allowed}
.cll-goals button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:460px){.cll-goals .grid{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.cll-goals,.cll-goals *,.cll-goals::before,.cll-goals::after,.cll-goals *::before,.cll-goals *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var s=document.querySelector('.cll-goals');if(!s)return;var bs=s.querySelectorAll('.grid button'),go=s.querySelector('.go');
  bs.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');var n=s.querySelectorAll('.grid [aria-pressed=true]').length;go.disabled=!n;go.textContent=n?'Continue ('+n+')':'Continue';});});
})();`});

/* ---------- EMPTY ---------- */
R({c:'empty', n:'No Favorites Yet State', d:'An empty favorites screen with an animated heart illustration, helpful copy and a browse button.', l:'Easy', s:'.cll-nofav', p:'center', tags:['favorites','empty','heart'],
h:`<section class="cll-nofav"><div class="art" aria-hidden="true"><span>♥</span><i></i><i></i><i></i></div><h3>No favorites yet</h3><p>Tap the heart on any component to save it here for later.</p><a href="#">Browse components</a></section>`,
css:`.cll-nofav{box-sizing:border-box;display:grid;justify-items:center;gap:8px;width:min(360px,100%);padding:30px 20px;text-align:center;font:14px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.cll-nofav .art{position:relative;display:grid;place-items:center;width:110px;height:110px;margin-bottom:8px;border-radius:50%;background:#22272B;border:1px dashed #343A3F}
.cll-nofav .art span{color:#A78BFA;font-size:44px;animation:cll-hb 1.6s ease-in-out infinite}
.cll-nofav .art i{position:absolute;width:8px;height:8px;border-radius:50%;background:#B9F36B;opacity:.6}
.cll-nofav .art i:nth-of-type(1){left:6px;top:24px}.cll-nofav .art i:nth-of-type(2){right:10px;top:12px;background:#A78BFA}.cll-nofav .art i:nth-of-type(3){right:2px;bottom:28px;width:5px;height:5px}
.cll-nofav h3{margin:0;color:#F5F5F0;font:700 20px "Space Grotesk",Inter,sans-serif}.cll-nofav p{margin:0 0 10px}
.cll-nofav a{padding:11px 20px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.cll-nofav a:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@keyframes cll-hb{0%,100%{transform:scale(1)}15%{transform:scale(1.18)}30%{transform:scale(1)}45%{transform:scale(1.1)}}
@media (prefers-reduced-motion:reduce){.cll-nofav .art span{animation:none}}`,
js:``});

R({c:'empty', n:'Filtered to Zero Results State', d:'An empty state for when filters hide everything, listing the active filters as removable chips plus a "Reset filters" action.', l:'Easy', s:'.cll-zero', p:'center', tags:['filters','no results','reset'],
h:`<section class="cll-zero"><h3>No components match these filters</h3><p>Try removing a filter:</p><ul><li><button type="button" aria-label="Remove filter: Advanced">Advanced ×</button></li><li><button type="button" aria-label="Remove filter: Maps">Maps ×</button></li><li><button type="button" aria-label="Remove filter: Shopify">Shopify ×</button></li></ul><button type="button" class="reset">Reset all filters</button><p class="msg" role="status" aria-live="polite"></p></section>`,
css:`.cll-zero{display:grid;justify-items:center;gap:8px;width:min(420px,100%);box-sizing:border-box;padding:30px 20px;border-radius:18px;border:1px dashed #343A3F;text-align:center;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-zero h3{margin:0;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}.cll-zero p{margin:0}
.cll-zero ul{list-style:none;margin:6px 0;padding:0;display:flex;flex-wrap:wrap;justify-content:center;gap:6px}
.cll-zero li button{padding:6px 12px;border:1px solid #343A3F;border-radius:999px;background:#22272B;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.cll-zero li button:hover{border-color:#FF7777;color:#FF7777}
.cll-zero .reset{padding:10px 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.cll-zero button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cll-zero .msg{color:#B9F36B;font-size:13px}`,
js:`(function(){
  var s=document.querySelector('.cll-zero');if(!s)return;var m=s.querySelector('.msg');
  s.querySelectorAll('li button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,nx=li.nextElementSibling||li.previousElementSibling;li.remove();m.textContent='Filter removed.';(nx?nx.querySelector('button'):s.querySelector('.reset')).focus();});});
  s.querySelector('.reset').addEventListener('click',function(){s.querySelector('ul').innerHTML='';m.textContent='All filters cleared.';});
})();`});

/* ---------- ERRORS ---------- */
R({c:'errors', n:'Payment Failed Screen', d:'A friendly payment failure page with the reason, what to try next, and Retry / Use another card actions.', l:'Easy', s:'.cll-payfail', p:'center', tags:['payment','error','checkout'],
h:`<section class="cll-payfail" role="alert" aria-labelledby="cll-pf-h">
  <div class="ic" aria-hidden="true">!</div>
  <h1 id="cll-pf-h">Your payment didn't go through</h1>
  <p>Your bank declined the charge. No money was taken.</p>
  <ul><li>Check the card number and expiry date</li><li>Make sure online payments are enabled</li><li>Try a different card or PayPal</li></ul>
  <div class="cta"><a href="#" class="p">Try again</a><a href="#" class="s">Use another payment method</a></div>
  <small>Reference: PAY-7F3K2 · <a href="#">Contact support</a></small>
</section>`,
css:`.cll-payfail{display:grid;justify-items:center;gap:10px;width:min(480px,100%);box-sizing:border-box;padding:34px 24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;text-align:center;font:14px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.cll-payfail .ic{display:grid;place-items:center;width:60px;height:60px;border-radius:50%;background:rgba(255,119,119,.12);border:2px solid #FF7777;color:#FF7777;font:900 28px "Space Grotesk",sans-serif}
.cll-payfail h1{margin:6px 0 0;color:#F5F5F0;font:800 24px "Space Grotesk",Inter,sans-serif}.cll-payfail p{margin:0}
.cll-payfail ul{margin:6px 0;padding:14px 18px 14px 34px;border-radius:12px;background:#151719;text-align:left}
.cll-payfail .cta{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin:6px 0}
.cll-payfail .cta a{padding:12px 20px;border-radius:10px;font-weight:700;text-decoration:none}
.cll-payfail .p{background:#B9F36B;color:#151719}.cll-payfail .s{border:1px solid #343A3F;color:#F5F5F0}
.cll-payfail small a{color:#B9F36B}
.cll-payfail a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:``});

R({c:'errors', n:'Browser Not Supported Notice', d:'A polite full-page notice for outdated browsers with links to update Chrome, Firefox, Safari or Edge, and a continue-anyway link.', l:'Easy', s:'.cll-browser', p:'center', tags:['browser','unsupported','notice'],
h:`<section class="cll-browser"><h1>Time for a browser update</h1><p>This page uses features your browser doesn't support yet. Updating takes a minute and makes the web safer and faster.</p>
<ul><li><a href="https://www.google.com/chrome/">Chrome</a></li><li><a href="https://www.mozilla.org/firefox/">Firefox</a></li><li><a href="https://www.apple.com/safari/">Safari</a></li><li><a href="https://www.microsoft.com/edge">Edge</a></li></ul>
<a href="#" class="skip">Continue anyway →</a></section>`,
css:`.cll-browser{width:min(520px,100%);box-sizing:border-box;padding:30px;text-align:center;font:15px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.cll-browser h1{margin:0 0 8px;color:#F5F5F0;font:800 clamp(24px,4vw,32px) "Space Grotesk",Inter,sans-serif}
.cll-browser p{margin:0 0 20px}
.cll-browser ul{list-style:none;margin:0 0 18px;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.cll-browser ul a{display:block;padding:14px 6px;border-radius:12px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-weight:600;text-decoration:none}
.cll-browser ul a:hover,.cll-browser ul a:focus-visible{border-color:#B9F36B;outline:none}
.cll-browser .skip{color:#92999F;font-size:13px}
@media (max-width:480px){.cll-browser ul{grid-template-columns:1fr 1fr}}`,
js:``});

/* ---------- TIMELINE ---------- */
R({c:'timeline', n:'Release Notes Timeline', d:'A versioned timeline of releases with tags (New, Improved, Fixed) and dates, ideal for a changelog page.', l:'Easy', s:'.cll-rel', p:'center', tags:['changelog','releases','versions'],
h:`<ol class="cll-rel">
  <li><time datetime="2026-12-09">Dec 9, 2026</time><h3>v2.4 — Batch 4 components</h3><ul><li><i class="n">New</i>150+ components across buttons, forms and sections</li><li><i class="i">Improved</i>Faster previews on mobile</li></ul></li>
  <li><time datetime="2026-12-01">Dec 1, 2026</time><h3>v2.3 — Brand Kits</h3><ul><li><i class="n">New</i>Save multiple brand kits</li><li><i class="f">Fixed</i>Copy button on Safari</li></ul></li>
  <li><time datetime="2026-11-18">Nov 18, 2026</time><h3>v2.2 — React export</h3><ul><li><i class="n">New</i>Export any component as React or Next.js</li></ul></li>
</ol>`,
css:`.cll-rel{list-style:none;margin:0;padding:0 0 0 26px;width:min(560px,100%);box-sizing:border-box;border-left:2px solid #343A3F;font:14px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.cll-rel>li{position:relative;padding:0 0 28px}
.cll-rel>li::before{content:"";position:absolute;left:-34px;top:4px;width:14px;height:14px;border-radius:50%;background:#151719;border:2px solid #B9F36B}
.cll-rel>li:first-child::before{background:#B9F36B;box-shadow:0 0 0 5px rgba(185,243,107,.2)}
.cll-rel time{font:600 12px "JetBrains Mono",monospace}
.cll-rel h3{margin:2px 0 8px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cll-rel ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.cll-rel ul li{display:flex;gap:10px;align-items:baseline;color:#F5F5F0}
.cll-rel i{flex:none;width:66px;padding:1px 0;border-radius:6px;font:700 11px Inter,sans-serif;font-style:normal;text-align:center}
.cll-rel .n{background:rgba(185,243,107,.14);color:#B9F36B}.cll-rel .i{background:rgba(167,139,250,.15);color:#A78BFA}.cll-rel .f{background:rgba(245,199,107,.14);color:#F5C76B}`,
js:``});

R({c:'timeline', n:'Delivery Status Stepper', d:'A compact horizontal order status stepper (Ordered → Packed → Shipped → Delivered) with the current step pulsing.', l:'Easy', s:'.cll-ship', p:'center', tags:['order','shipping','stepper'],
h:`<ol class="cll-ship" aria-label="Order status">
  <li class="done"><span aria-hidden="true">✓</span><b>Ordered</b><small>Dec 6</small></li>
  <li class="done"><span aria-hidden="true">✓</span><b>Packed</b><small>Dec 7</small></li>
  <li class="cur" aria-current="step"><span aria-hidden="true">🚚</span><b>Shipped</b><small>In transit</small></li>
  <li><span aria-hidden="true">4</span><b>Delivered</b><small>Est. Dec 11</small></li>
</ol>`,
css:`.cll-ship{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);width:min(560px,100%);box-sizing:border-box;font:13px Inter,system-ui,sans-serif;color:#92999F;text-align:center}
.cll-ship li{position:relative;display:grid;justify-items:center;gap:4px}
.cll-ship li:not(:last-child)::after{content:"";position:absolute;top:17px;left:calc(50% + 22px);right:calc(-50% + 22px);height:3px;border-radius:3px;background:#343A3F}
.cll-ship li.done::after{background:#B9F36B}
.cll-ship span{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#22272B;border:2px solid #343A3F;color:#92999F;font-weight:800;box-sizing:border-box}
.cll-ship .done span{background:#B9F36B;border-color:#B9F36B;color:#151719}
.cll-ship .cur span{border-color:#B9F36B;box-shadow:0 0 0 0 rgba(185,243,107,.5);animation:cll-sh 1.8s infinite}
.cll-ship b{color:#F5F5F0}.cll-ship small{font-size:11px}
@keyframes cll-sh{70%{box-shadow:0 0 0 10px rgba(185,243,107,0)}100%{box-shadow:0 0 0 0 rgba(185,243,107,0)}}
@media (prefers-reduced-motion:reduce){.cll-ship .cur span{animation:none}}`,
js:``});

/* ---------- CARDS ---------- */
R({c:'cards', n:'Expandable Info Card', d:'A card with a summary and a "Show more" button that smoothly expands hidden details using CSS grid rows.', l:'Easy', s:'.cll-exp', p:'center', tags:['expand','card','details'],
h:`<article class="cll-exp"><h3>Brand Kit</h3><p>Save your colours, fonts and radius once and every component follows.</p>
<div class="more" id="cll-exp-m"><div><ul><li>Unlimited colour palettes</li><li>Google Fonts or your own</li><li>One-click apply to any snippet</li><li>Share kits with your team</li></ul></div></div>
<button type="button" aria-expanded="false" aria-controls="cll-exp-m">Show more</button></article>`,
css:`.cll-exp{width:min(360px,100%);box-sizing:border-box;padding:22px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.cll-exp h3{margin:0 0 6px;color:#F5F5F0;font:700 19px "Space Grotesk",Inter,sans-serif}.cll-exp p{margin:0}
.cll-exp .more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s ease}
.cll-exp .more>div{overflow:hidden}
.cll-exp.open .more{grid-template-rows:1fr}
.cll-exp ul{margin:12px 0 0;padding-left:18px;color:#F5F5F0}
.cll-exp button{margin-top:12px;padding:0;border:0;background:none;color:#B9F36B;font:700 14px Inter,sans-serif;cursor:pointer}
.cll-exp button::after{content:" ↓";display:inline-block;transition:transform .3s}.cll-exp.open button::after{transform:rotate(180deg)}
.cll-exp button:focus-visible{outline:2px solid #A78BFA;outline-offset:3px;border-radius:4px}
@media (prefers-reduced-motion:reduce){.cll-exp .more{transition:none}}`,
js:`(function(){document.querySelectorAll('.cll-exp').forEach(function(c){var b=c.querySelector('button');b.addEventListener('click',function(){var o=!c.classList.contains('open');c.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');b.textContent=o?'Show less':'Show more';});});})();`});

R({c:'cards', n:'Ticket Stub Card', d:'An event ticket-style card with a perforated tear line, cut-out notches and a barcode strip.', l:'Easy', s:'.cll-ticket', p:'center', tags:['ticket','event','coupon'],
h:`<article class="cll-ticket"><div class="main"><small>Admit one</small><h3>Codely Live 2027</h3><p>Jan 18 · 2:00 PM · Manila</p><dl><div><dt>Seat</dt><dd>B12</dd></div><div><dt>Gate</dt><dd>3</dd></div></dl></div><div class="stub" aria-hidden="true"><span class="bc"></span><b>#00421</b></div></article>`,
css:`.cll-ticket{display:grid;grid-template-columns:1fr 110px;width:min(440px,100%);font:13px Inter,system-ui,sans-serif;color:#92999F;filter:drop-shadow(0 14px 24px rgba(0,0,0,.4))}
.cll-ticket .main,.cll-ticket .stub{background:#22272B;-webkit-mask:radial-gradient(circle 12px at 100% 0,transparent 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 12px at 100% 100%,transparent 98%,#000) bottom/100% 51% no-repeat;mask:radial-gradient(circle 12px at 100% 0,transparent 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 12px at 100% 100%,transparent 98%,#000) bottom/100% 51% no-repeat}
.cll-ticket .main{padding:22px;border-radius:16px 0 0 16px;border-right:2px dashed #343A3F}
.cll-ticket .stub{display:grid;place-items:center;gap:8px;padding:16px 10px;border-radius:0 16px 16px 0;background:#B9F36B;color:#151719;-webkit-mask:radial-gradient(circle 12px at 0 0,transparent 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 12px at 0 100%,transparent 98%,#000) bottom/100% 51% no-repeat;mask:radial-gradient(circle 12px at 0 0,transparent 98%,#000) top/100% 51% no-repeat,radial-gradient(circle 12px at 0 100%,transparent 98%,#000) bottom/100% 51% no-repeat}
.cll-ticket small{color:#B9F36B;font:700 11px "JetBrains Mono",monospace;letter-spacing:.15em;text-transform:uppercase}
.cll-ticket h3{margin:4px 0;color:#F5F5F0;font:800 22px "Space Grotesk",Inter,sans-serif}.cll-ticket p{margin:0 0 14px}
.cll-ticket dl{display:flex;gap:24px;margin:0}.cll-ticket dt{font-size:11px;text-transform:uppercase}.cll-ticket dd{margin:0;color:#F5F5F0;font:700 18px "JetBrains Mono",monospace}
.cll-ticket .bc{width:60px;height:70px;background:repeating-linear-gradient(90deg,#151719 0 2px,transparent 2px 4px,#151719 4px 7px,transparent 7px 9px)}
.cll-ticket .stub b{font:700 12px "JetBrains Mono",monospace}`,
js:``});

R({c:'cards', n:'Recipe Card with Servings Scaler', d:'A recipe card where changing the servings count rescales every ingredient amount live.', l:'Medium', s:'.cll-recipe', p:'center', tags:['recipe','calculator','food'],
h:`<article class="cll-recipe"><img src="{{IMG}}" alt="Bowl of garlic noodles"><div class="in"><h3>Garlic Butter Noodles</h3><p>20 min · Easy</p>
<label>Servings <input type="number" min="1" max="12" value="2" data-serv></label>
<ul data-base="2"><li data-q="200" data-u="g">spaghetti</li><li data-q="3" data-u="tbsp">butter</li><li data-q="4" data-u="cloves">garlic</li><li data-q="30" data-u="g">parmesan</li></ul></div></article>`,
css:`.cll-recipe{width:min(340px,100%);border-radius:18px;overflow:hidden;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-recipe img{display:block;width:100%;aspect-ratio:16/10;object-fit:cover}
.cll-recipe .in{padding:18px}
.cll-recipe h3{margin:0;color:#F5F5F0;font:700 19px "Space Grotesk",Inter,sans-serif}.cll-recipe p{margin:2px 0 12px;font-size:13px}
.cll-recipe label{display:flex;align-items:center;gap:10px;color:#F5F5F0;font-weight:600}
.cll-recipe input{width:60px;padding:6px 8px;border-radius:8px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:600 14px Inter,sans-serif}
.cll-recipe input:focus{outline:2px solid #B9F36B;border-color:transparent}
.cll-recipe ul{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}
.cll-recipe li{display:flex;gap:8px;color:#F5F5F0}.cll-recipe li b{min-width:80px;color:#B9F36B;font-family:"JetBrains Mono",monospace}`,
js:`(function(){
  var c=document.querySelector('.cll-recipe');if(!c)return;var inp=c.querySelector('[data-serv]'),ul=c.querySelector('ul'),base=+ul.getAttribute('data-base'),li=ul.querySelectorAll('li');
  li.forEach(function(l){var b=document.createElement('b');l.insertBefore(b,l.firstChild);});
  function upd(){var k=Math.max(1,+inp.value||1)/base;li.forEach(function(l){var q=+l.getAttribute('data-q')*k;q=q<10?Math.round(q*10)/10:Math.round(q);l.querySelector('b').textContent=q+' '+l.getAttribute('data-u');});}
  inp.addEventListener('input',upd);upd();
})();`});

/* ---------- GLASS ---------- */
R({c:'glass', n:'Glass Music Now Playing Widget', d:'A frosted-glass "now playing" widget over a blurred album-art background with progress and controls.', l:'Medium', s:'.cll-gplay', p:'center', tags:['glass','music','widget'],
h:`<div class="cll-gplay"><div class="bg" aria-hidden="true"></div><div class="card"><img src="{{IMG}}" alt="Album cover"><div class="tx"><b>Midnight Drive</b><small>Neon Coast</small></div>
<div class="pr"><i></i></div><div class="t" aria-hidden="true"><span>1:42</span><span>3:58</span></div>
<div class="ctl"><button type="button" aria-label="Previous track">⏮</button><button type="button" class="pp" aria-label="Pause">❚❚</button><button type="button" aria-label="Next track">⏭</button></div></div></div>`,
css:`.cll-gplay{position:relative;display:grid;place-items:center;width:min(360px,100%);padding:30px 20px;border-radius:24px;overflow:hidden;box-sizing:border-box}
.cll-gplay .bg{position:absolute;inset:0;background:radial-gradient(circle at 20% 20%,#A78BFA,transparent 50%),radial-gradient(circle at 80% 80%,#B9F36B,transparent 50%),#151719}
.cll-gplay .card{position:relative;width:100%;padding:18px;border-radius:20px;background:rgba(34,39,43,.45);border:1px solid rgba(245,245,240,.18);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-sizing:border-box;font:13px Inter,system-ui,sans-serif;color:#F5F5F0}
.cll-gplay img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:14px}
.cll-gplay .tx{display:grid;margin:12px 0 10px}.cll-gplay b{font:700 17px "Space Grotesk",Inter,sans-serif}.cll-gplay small{color:rgba(245,245,240,.7)}
.cll-gplay .pr{height:4px;border-radius:4px;background:rgba(245,245,240,.25)}.cll-gplay .pr i{display:block;width:43%;height:100%;border-radius:4px;background:#F5F5F0}
.cll-gplay .t{display:flex;justify-content:space-between;margin-top:4px;font:11px "JetBrains Mono",monospace;color:rgba(245,245,240,.7)}
.cll-gplay .ctl{display:flex;justify-content:center;align-items:center;gap:18px;margin-top:8px}
.cll-gplay button{border:0;background:none;color:#F5F5F0;font-size:20px;cursor:pointer}
.cll-gplay .pp{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#F5F5F0;color:#151719;font-size:16px}
.cll-gplay button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px;border-radius:50%}`,
js:`(function(){var w=document.querySelector('.cll-gplay');if(!w)return;var b=w.querySelector('.pp');b.addEventListener('click',function(){var p=b.getAttribute('aria-label')==='Pause';b.textContent=p?'▶':'❚❚';b.setAttribute('aria-label',p?'Play':'Pause');});})();`});

/* ---------- MAPS ---------- */
R({c:'maps', n:'Service Area Checker', d:'A "Do we deliver to you?" postcode checker with a stylised map illustration and success/fail states.', l:'Medium', s:'.cll-area-chk', p:'center', tags:['delivery','postcode','service area'],
h:`<section class="cll-area-chk">
  <div class="map" aria-hidden="true"><span class="zone"></span><span class="pin">📍</span></div>
  <form><label for="cll-ac-z">Check if we deliver to you</label><div class="row"><input id="cll-ac-z" inputmode="numeric" placeholder="Enter ZIP code" maxlength="5" required><button type="submit">Check</button></div></form>
  <p class="res" role="status" aria-live="polite"></p>
  <small>Demo: ZIP codes starting with 1 are in the delivery area.</small>
</section>`,
css:`.cll-area-chk{width:min(400px,100%);box-sizing:border-box;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.cll-area-chk .map{position:relative;height:140px;margin-bottom:16px;border-radius:12px;background:#151719;background-image:linear-gradient(#22272B 1px,transparent 1px),linear-gradient(90deg,#22272B 1px,transparent 1px),linear-gradient(30deg,transparent 48%,#2B3136 48% 52%,transparent 52%);background-size:24px 24px,24px 24px,100% 100%;overflow:hidden}
.cll-area-chk .zone{position:absolute;left:30%;top:20%;width:120px;height:90px;border-radius:50% 40% 55% 45%;background:rgba(185,243,107,.18);border:2px dashed #B9F36B}
.cll-area-chk .pin{position:absolute;left:44%;top:32%;font-size:24px}
.cll-area-chk label{display:block;margin-bottom:8px;color:#F5F5F0;font-weight:700}
.cll-area-chk .row{display:flex;gap:6px}
.cll-area-chk input{flex:1;min-width:0;padding:11px 12px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:inherit}
.cll-area-chk input:focus{outline:2px solid #B9F36B;border-color:transparent}
.cll-area-chk button{padding:0 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;cursor:pointer}
.cll-area-chk [hidden]{display:none!important}.cll-area-chk .res{margin:12px 0 6px;font-weight:600}.cll-area-chk .res:empty{display:none}
.cll-area-chk .res.ok{color:#B9F36B}.cll-area-chk .res.no{color:#FF7777}
.cll-area-chk small{font-size:11px}`,
js:`(function(){
  var s=document.querySelector('.cll-area-chk');if(!s)return;var f=s.querySelector('form'),r=s.querySelector('.res');
  f.addEventListener('submit',function(e){e.preventDefault();var z=f.querySelector('input').value.trim(),ok=/^1\\d{0,4}$/.test(z);
    r.className='res '+(ok?'ok':'no');r.textContent=ok?'✓ Great news, we deliver to '+z+'!':'Sorry, we don\\'t deliver to '+z+' yet. Join the waitlist for your area.';});
})();`});

/* ---------- CONSENT ---------- */
R({c:'consent', n:'Age Verification Gate', d:'An age gate dialog (for alcohol, vaping or mature content) with Yes/No and a remembered choice.', l:'Easy', s:'.cll-age', p:'center', tags:['age gate','verification','dialog'],
h:`<button type="button" class="cll-age-open">Preview age gate</button>
<dialog class="cll-age" aria-labelledby="cll-ag-h" aria-describedby="cll-ag-p"><h2 id="cll-ag-h">Are you 18 or older?</h2><p id="cll-ag-p">You must be of legal age to enter this site.</p><div class="b"><button type="button" data-y>Yes, enter</button><button type="button" data-n>No</button></div><p class="no" hidden role="alert">Sorry, you can't access this site.</p></dialog>`,
css:`.cll-age-open{padding:12px 20px;border:1px solid #343A3F;border-radius:10px;background:#22272B;color:#F5F5F0;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}
.cll-age{width:min(380px,92vw);box-sizing:border-box;padding:30px;border:1px solid #343A3F;border-radius:20px;background:#22272B;color:#92999F;text-align:center;font:14px Inter,system-ui,sans-serif}
.cll-age::backdrop{background:rgba(10,12,13,.92);backdrop-filter:blur(8px)}
.cll-age h2{margin:0 0 6px;color:#F5F5F0;font:800 24px "Space Grotesk",Inter,sans-serif}.cll-age p{margin:0 0 20px}
.cll-age .b{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cll-age button{padding:13px;border-radius:10px;font:700 15px Inter,sans-serif;cursor:pointer}
.cll-age [data-y]{border:0;background:#B9F36B;color:#151719}.cll-age [data-n]{border:1px solid #343A3F;background:none;color:#F5F5F0}
.cll-age button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cll-age [hidden]{display:none!important}.cll-age .no{margin:14px 0 0;color:#FF7777}`,
js:`(function(){
  var o=document.querySelector('.cll-age-open'),d=document.querySelector('.cll-age');if(!o||!d||!d.showModal)return;
  o.addEventListener('click',function(){d.querySelector('.no').hidden=true;d.showModal();});
  d.addEventListener('cancel',function(e){e.preventDefault();});
  d.querySelector('[data-y]').addEventListener('click',function(){try{localStorage.setItem('cll-age-ok','1');}catch(e){}d.close();});
  d.querySelector('[data-n]').addEventListener('click',function(){d.querySelector('.no').hidden=false;});
})();`});

/* ---------- PRINT ---------- */
R({c:'print', n:'Printable Event Ticket', d:'A print-ready ticket layout with a "Print ticket" button that hides itself and the page chrome when printing.', l:'Easy', s:'.cll-pticket', p:'center', tags:['print','ticket','event'],
h:`<section class="cll-pticket"><div class="t"><div><small>Codely Live 2027</small><h2>General Admission</h2><p>Saturday, January 18, 2027 · Doors 1:30 PM</p><p>Holder: <b>Attendee Name</b></p></div><div class="code" aria-label="Ticket code 00421-B12">00421-B12</div></div><button type="button" data-print>🖨 Print ticket</button></section>`,
css:`.cll-pticket{width:min(560px,100%);box-sizing:border-box;font:14px Inter,system-ui,sans-serif}
.cll-pticket .t{display:flex;justify-content:space-between;gap:20px;padding:24px;border:2px solid #F5F5F0;border-radius:14px;background:#F5F5F0;color:#151719}
.cll-pticket small{font:700 11px "JetBrains Mono",monospace;letter-spacing:.15em;text-transform:uppercase}
.cll-pticket h2{margin:4px 0 8px;font:800 24px "Space Grotesk",Inter,sans-serif}.cll-pticket p{margin:0 0 4px}
.cll-pticket .code{writing-mode:vertical-rl;padding:6px;border-left:2px dashed #151719;font:700 16px "JetBrains Mono",monospace;letter-spacing:.2em}
.cll-pticket button{margin-top:12px;padding:11px 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.cll-pticket button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media print{body *{visibility:hidden}.cll-pticket .t,.cll-pticket .t *{visibility:visible}.cll-pticket .t{position:absolute;left:0;top:0;border-color:#000}.cll-pticket button{display:none}}`,
js:`(function(){var b=document.querySelector('.cll-pticket [data-print]');if(b)b.addEventListener('click',function(){window.print();});})();`});
