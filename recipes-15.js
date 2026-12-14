/* Codely — batch 3 (Dec 9 2026), file 2 of 4: E-commerce, Dashboard widgets, Authentication.
   Conventions: class prefix clf-*, accent #B9F36B, violet #A78BFA, ink #151719, JS in an IIFE, reduced-motion fallbacks. */

/* ================= E-COMMERCE ================= */
R({c:'ecommerce', n:'Filterable Product Grid', d:'A shop grid with category checkboxes, a max-price slider and sort select. The result count is announced as filters change.', l:'Advanced', s:'.clf-shop', p:'full', tags:['filters','products','sort'],
h:`<section class="clf-shop" data-shop>
  <aside><h3>Filters</h3>
    <fieldset><legend>Category</legend><label><input type="checkbox" value="tees" checked> T-shirts</label><label><input type="checkbox" value="hoodies" checked> Hoodies</label><label><input type="checkbox" value="caps" checked> Caps</label></fieldset>
    <label class="rng">Max price: <b class="mx">$80</b><input type="range" min="10" max="80" step="5" value="80"></label>
  </aside>
  <div class="main">
    <div class="top"><p role="status" class="cnt"></p><label>Sort <select><option value="pop">Popular</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></label></div>
    <ul class="grid">
      <li data-c="tees" data-p="28" data-r="5"><div class="im" style="--g:#B9F36B"></div><b>Logo Tee</b><span>$28</span></li>
      <li data-c="hoodies" data-p="64" data-r="9"><div class="im" style="--g:#A78BFA"></div><b>Cloud Hoodie</b><span>$64</span></li>
      <li data-c="caps" data-p="22" data-r="3"><div class="im" style="--g:#5EE7F5"></div><b>Dad Cap</b><span>$22</span></li>
      <li data-c="tees" data-p="34" data-r="8"><div class="im" style="--g:#F5C76B"></div><b>Pocket Tee</b><span>$34</span></li>
      <li data-c="hoodies" data-p="78" data-r="6"><div class="im" style="--g:#FF9FD2"></div><b>Zip Hoodie</b><span>$78</span></li>
      <li data-c="caps" data-p="18" data-r="7"><div class="im" style="--g:#7EE0B5"></div><b>Beanie</b><span>$18</span></li>
    </ul>
  </div>
</section>`,
css:`.clf-shop{display:grid;grid-template-columns:200px 1fr;gap:24px;max-width:1000px;margin:0 auto;padding:32px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-shop h3{margin:0 0 12px;font:700 18px "Space Grotesk",sans-serif}
.clf-shop fieldset{border:0;padding:0;margin:0 0 18px;display:grid;gap:8px}.clf-shop legend{margin-bottom:8px;color:#92999F;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.clf-shop input[type=checkbox],.clf-shop input[type=range]{accent-color:#B9F36B}.clf-shop .rng{display:grid;gap:6px}.clf-shop .mx{color:#B9F36B}
.clf-shop .top{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;gap:10px}.clf-shop .cnt{margin:0;color:#92999F}
.clf-shop select{margin-left:6px;padding:8px;border-radius:8px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit}
.clf-shop .grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:14px}
.clf-shop li{padding:10px;border-radius:16px;background:#22272B;border:1px solid #343A3F;animation:clf-in .3s ease}
.clf-shop .im{aspect-ratio:1;border-radius:12px;margin-bottom:10px;background:radial-gradient(circle at 50% 40%,var(--g) 0 28%,transparent 29%),#2B3136}
.clf-shop li b{display:block}.clf-shop li span{color:#B9F36B;font-weight:700}
.clf-shop :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-in{from{opacity:0;transform:translateY(6px)}}
@media (max-width:680px){.clf-shop{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clf-shop li{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-shop]');if(!w)return;var ul=w.querySelector('.grid'),items=Array.prototype.slice.call(ul.children),rng=w.querySelector('input[type=range]'),sel=w.querySelector('select');
function run(){var cats=Array.prototype.map.call(w.querySelectorAll('input[type=checkbox]:checked'),function(c){return c.value}),mx=+rng.value,n=0;w.querySelector('.mx').textContent='$'+mx;
var s=items.slice().sort(function(a,b){return sel.value==='lo'?a.dataset.p-b.dataset.p:sel.value==='hi'?b.dataset.p-a.dataset.p:b.dataset.r-a.dataset.r;});
s.forEach(function(li){var ok=cats.indexOf(li.dataset.c)>-1&&+li.dataset.p<=mx;li.hidden=!ok;if(ok)n++;ul.appendChild(li);});w.querySelector('.cnt').textContent=n+' product'+(n===1?'':'s');}
w.addEventListener('change',run);rng.addEventListener('input',run);run();
})();`});

R({c:'ecommerce', n:'Wishlist Heart Grid', d:'Product cards with heart buttons that pop when toggled; a header counter shows how many items are saved.', l:'Easy', s:'.clf-wish', p:'center', tags:['wishlist','favorites','toggle'],
h:`<section class="clf-wish" data-wish>
  <header><h3>New arrivals</h3><span class="ct" role="status">♡ <b>0</b> saved</span></header>
  <div class="grid">
    <article><div class="im" style="--g:linear-gradient(135deg,#B9F36B,#5EE7F5)"></div><button type="button" aria-pressed="false" aria-label="Save Trail Runner to wishlist">♥</button><b>Trail Runner</b><span>$120</span></article>
    <article><div class="im" style="--g:linear-gradient(135deg,#A78BFA,#FF9FD2)"></div><button type="button" aria-pressed="false" aria-label="Save Canvas Tote to wishlist">♥</button><b>Canvas Tote</b><span>$45</span></article>
    <article><div class="im" style="--g:linear-gradient(135deg,#F5C76B,#FF7777)"></div><button type="button" aria-pressed="false" aria-label="Save Desk Lamp to wishlist">♥</button><b>Desk Lamp</b><span>$89</span></article>
  </div>
</section>`,
css:`.clf-wish{box-sizing:border-box;width:min(560px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-wish header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.clf-wish h3{margin:0;font:700 18px "Space Grotesk",sans-serif}
.clf-wish .ct{padding:6px 12px;border-radius:999px;background:#22272B;color:#92999F}.clf-wish .ct b{color:#FF7777}
.clf-wish .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.clf-wish article{position:relative;padding:8px 8px 12px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clf-wish .im{aspect-ratio:1;border-radius:12px;background:var(--g);margin-bottom:8px}
.clf-wish article b{display:block;margin:0 4px}.clf-wish article span{margin:0 4px;color:#92999F}
.clf-wish button{position:absolute;top:14px;right:14px;width:34px;height:34px;border:0;border-radius:50%;background:rgba(21,23,25,.6);color:rgba(245,245,240,.6);font-size:16px;cursor:pointer;backdrop-filter:blur(6px)}
.clf-wish button[aria-pressed=true]{color:#FF7777;animation:clf-pop .35s cubic-bezier(.3,1.8,.5,1)}
.clf-wish button:focus-visible{outline:2px solid #B9F36B}
@keyframes clf-pop{50%{transform:scale(1.35)}}
@media (max-width:480px){.clf-wish .grid{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.clf-wish button{animation:none!important}}`,
js:`(function(){
var w=document.querySelector('[data-wish]');if(!w)return;var b=w.querySelector('.ct b');
w.querySelectorAll('article button').forEach(function(x){x.addEventListener('click',function(){x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');b.textContent=w.querySelectorAll('[aria-pressed=true]').length;});});
})();`});

R({c:'ecommerce', n:'Colour Swatch Product Preview', d:'Round colour swatches recolour the product preview and update the colour name; out-of-stock swatches are crossed out.', l:'Easy', s:'.clf-swatch', p:'center', tags:['swatches','variants','colour'],
h:`<div class="clf-swatch" data-swatch>
  <div class="prev" aria-hidden="true"><div class="shoe"></div></div>
  <h3>Everyday Sneaker</h3>
  <p>Colour: <b class="nm">Lime</b></p>
  <div class="sw" role="radiogroup" aria-label="Colour">
    <button type="button" role="radio" aria-checked="true" style="--c:#B9F36B" aria-label="Lime"></button>
    <button type="button" role="radio" aria-checked="false" style="--c:#A78BFA" aria-label="Violet"></button>
    <button type="button" role="radio" aria-checked="false" style="--c:#5EE7F5" aria-label="Sky"></button>
    <button type="button" role="radio" aria-checked="false" style="--c:#F5F5F0" aria-label="Chalk"></button>
    <button type="button" role="radio" aria-checked="false" style="--c:#FF7777" aria-label="Coral (sold out)" disabled></button>
  </div>
</div>`,
css:`.clf-swatch{box-sizing:border-box;width:min(340px,100%);padding:16px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;--c:#B9F36B}
.clf-swatch .prev{display:grid;place-items:center;aspect-ratio:4/3;border-radius:14px;background:radial-gradient(circle at 50% 60%,color-mix(in srgb,var(--c) 25%,transparent),transparent 60%),#151719;transition:background .3s}
.clf-swatch .shoe{width:60%;height:28%;border-radius:40% 60% 20% 20%/70% 70% 20% 20%;background:var(--c);box-shadow:inset 0 -10px 0 rgba(0,0,0,.25),0 14px 24px rgba(0,0,0,.4);transition:background .3s}
.clf-swatch h3{margin:14px 0 4px;font:700 18px "Space Grotesk",sans-serif}.clf-swatch p{margin:0 0 10px;color:#92999F}.clf-swatch .nm{color:#F5F5F0}
.clf-swatch .sw{display:flex;gap:10px}
.clf-swatch .sw button{position:relative;width:32px;height:32px;border-radius:50%;border:2px solid #22272B;background:var(--c);box-shadow:0 0 0 1px #343A3F;cursor:pointer;transition:box-shadow .2s}
.clf-swatch .sw [aria-checked=true]{box-shadow:0 0 0 2px #F5F5F0}
.clf-swatch .sw button:disabled{cursor:not-allowed;opacity:.5}
.clf-swatch .sw button:disabled::after{content:"";position:absolute;left:50%;top:-3px;bottom:-3px;width:2px;background:#F5F5F0;transform:rotate(45deg)}
.clf-swatch .sw button:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.clf-swatch,.clf-swatch *,.clf-swatch::before,.clf-swatch::after,.clf-swatch *::before,.clf-swatch *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-swatch]');if(!w)return;
w.querySelectorAll('.sw button').forEach(function(b){b.addEventListener('click',function(){w.querySelectorAll('.sw button').forEach(function(x){x.setAttribute('aria-checked',x===b)});w.style.setProperty('--c',b.style.getPropertyValue('--c'));w.querySelector('.nm').textContent=b.getAttribute('aria-label');});});
})();`});

R({c:'ecommerce', n:'Size Guide Dialog', d:'A "Size guide" link opens a native dialog with a measurement table and a cm/inch toggle that converts every value.', l:'Medium', s:'.clf-size', p:'center', tags:['size-chart','dialog','units'],
h:`<div class="clf-size" data-size>
  <button type="button" class="open">📏 Size guide</button>
  <dialog aria-labelledby="clf-size-h">
    <header><h3 id="clf-size-h">Size guide · Tops</h3><button type="button" class="x" aria-label="Close">×</button></header>
    <div class="unit" role="group" aria-label="Units"><button type="button" aria-pressed="true" data-u="cm">cm</button><button type="button" aria-pressed="false" data-u="in">in</button></div>
    <table><caption class="sr">Body measurements by size</caption><thead><tr><th scope="col">Size</th><th scope="col">Chest</th><th scope="col">Waist</th><th scope="col">Length</th></tr></thead>
    <tbody><tr><th scope="row">S</th><td data-cm="92">92</td><td data-cm="78">78</td><td data-cm="69">69</td></tr><tr><th scope="row">M</th><td data-cm="100">100</td><td data-cm="86">86</td><td data-cm="72">72</td></tr><tr><th scope="row">L</th><td data-cm="108">108</td><td data-cm="94">94</td><td data-cm="74">74</td></tr><tr><th scope="row">XL</th><td data-cm="116">116</td><td data-cm="102">102</td><td data-cm="76">76</td></tr></tbody></table>
    <p>Between sizes? Size up for a relaxed fit.</p>
  </dialog>
</div>`,
css:`.clf-size{font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-size .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clf-size .open{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clf-size dialog{width:min(440px,92vw);padding:20px;border-radius:20px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0}
.clf-size dialog::backdrop{background:rgba(0,0,0,.6);backdrop-filter:blur(3px)}
.clf-size header{display:flex;justify-content:space-between;align-items:center}.clf-size h3{margin:0;font:700 18px "Space Grotesk",sans-serif}
.clf-size .x{width:32px;height:32px;border:0;border-radius:8px;background:#2B3136;color:#F5F5F0;font-size:18px;cursor:pointer}
.clf-size .unit{display:inline-flex;margin:14px 0;padding:3px;border-radius:10px;background:#151719}
.clf-size .unit button{padding:6px 14px;border:0;border-radius:7px;background:none;color:#92999F;font:700 13px Inter,sans-serif;cursor:pointer}.clf-size .unit [aria-pressed=true]{background:#B9F36B;color:#151719}
.clf-size table{width:100%;border-collapse:collapse;text-align:center}.clf-size th,.clf-size td{padding:10px;border-bottom:1px solid #343A3F}
.clf-size thead th{color:#92999F;font-size:12px;text-transform:uppercase}.clf-size tbody th{color:#B9F36B}
.clf-size p{margin:14px 0 0;color:#92999F;font-size:13px}
.clf-size button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-size]');if(!w)return;var d=w.querySelector('dialog'),open=w.querySelector('.open');
open.addEventListener('click',function(){d.showModal();});w.querySelector('.x').addEventListener('click',function(){d.close();});
d.addEventListener('click',function(e){if(e.target===d)d.close();});d.addEventListener('close',function(){open.focus();});
w.querySelectorAll('[data-u]').forEach(function(b){b.addEventListener('click',function(){w.querySelectorAll('[data-u]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
w.querySelectorAll('td[data-cm]').forEach(function(td){td.textContent=b.dataset.u==='cm'?td.dataset.cm:(td.dataset.cm/2.54).toFixed(1);});});});
})();`});

R({c:'ecommerce', n:'Product Reviews Section', d:'A reviews block with average score, star breakdown bars you can click to filter, verified badges and "Helpful" voting.', l:'Advanced', s:'.clf-rev', p:'full', tags:['reviews','ratings','filter'],
h:`<section class="clf-rev" data-rev>
  <div class="sum">
    <b class="avg">4.6</b><span class="st" aria-hidden="true">★★★★★</span><small>Based on 128 reviews</small>
    <div class="bars" role="group" aria-label="Filter by rating">
      <button type="button" data-s="5"><span>5★</span><i style="--w:72%"></i><em>92</em></button>
      <button type="button" data-s="4"><span>4★</span><i style="--w:18%"></i><em>23</em></button>
      <button type="button" data-s="3"><span>3★</span><i style="--w:6%"></i><em>8</em></button>
      <button type="button" data-s="2"><span>2★</span><i style="--w:2%"></i><em>3</em></button>
      <button type="button" data-s="1"><span>1★</span><i style="--w:2%"></i><em>2</em></button>
    </div>
    <button type="button" class="all" hidden>Show all reviews</button>
  </div>
  <div class="list" aria-live="polite">
    <article data-s="5"><header><b>Priya N.</b><span class="v">✓ Verified buyer</span><span class="s" aria-label="5 out of 5 stars">★★★★★</span></header><h4>Exactly what I needed</h4><p>Setup took five minutes and it has not missed a beat in two months.</p><button type="button" class="h">👍 Helpful (<span>14</span>)</button></article>
    <article data-s="4"><header><b>Marco D.</b><span class="v">✓ Verified buyer</span><span class="s" aria-label="4 out of 5 stars">★★★★☆</span></header><h4>Great, one small gripe</h4><p>Love the build quality. Wish the cable were a little longer.</p><button type="button" class="h">👍 Helpful (<span>6</span>)</button></article>
    <article data-s="5"><header><b>Hana S.</b><span class="s" aria-label="5 out of 5 stars">★★★★★</span></header><h4>Bought a second one</h4><p>Gave the first as a gift and immediately ordered another for myself.</p><button type="button" class="h">👍 Helpful (<span>3</span>)</button></article>
    <article data-s="3"><header><b>Tom W.</b><span class="v">✓ Verified buyer</span><span class="s" aria-label="3 out of 5 stars">★★★☆☆</span></header><h4>Fine for the price</h4><p>Does the job. Instructions could be clearer.</p><button type="button" class="h">👍 Helpful (<span>1</span>)</button></article>
  </div>
</section>`,
css:`.clf-rev{display:grid;grid-template-columns:280px 1fr;gap:28px;max-width:960px;margin:0 auto;padding:36px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-rev .sum{align-self:start;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F}
.clf-rev .avg{display:block;font:700 52px/1 "Space Grotesk",sans-serif}.clf-rev .st{color:#F5C76B;letter-spacing:2px}.clf-rev small{display:block;color:#92999F;margin:4px 0 14px}
.clf-rev .bars{display:grid;gap:4px}
.clf-rev .bars button{display:grid;grid-template-columns:28px 1fr 28px;align-items:center;gap:8px;padding:4px 6px;border:0;border-radius:8px;background:none;color:#92999F;font:600 12px Inter,sans-serif;cursor:pointer}
.clf-rev .bars button:hover,.clf-rev .bars [aria-pressed=true]{background:#2B3136;color:#F5F5F0}
.clf-rev .bars i{height:8px;border-radius:999px;background:linear-gradient(#F5C76B,#F5C76B) 0/var(--w) 100% no-repeat,#343A3F}
.clf-rev .all{margin-top:10px;border:0;background:none;color:#B9F36B;font:600 13px Inter,sans-serif;cursor:pointer;padding:0}
.clf-rev .list{display:grid;gap:12px;align-content:start}
.clf-rev article{padding:16px 18px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clf-rev article header{display:flex;flex-wrap:wrap;align-items:center;gap:10px}.clf-rev .v{color:#B9F36B;font-size:12px}.clf-rev .s{margin-left:auto;color:#F5C76B}
.clf-rev h4{margin:8px 0 4px;font:700 15px "Space Grotesk",sans-serif}.clf-rev p{margin:0 0 10px;color:#C9CED2;line-height:1.5}
.clf-rev .h{padding:6px 10px;border-radius:8px;border:1px solid #343A3F;background:none;color:#92999F;font:600 12px Inter,sans-serif;cursor:pointer}
.clf-rev .h[aria-pressed=true]{border-color:#B9F36B;color:#B9F36B}
.clf-rev button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:720px){.clf-rev{grid-template-columns:1fr}}`,
js:`(function(){
var w=document.querySelector('[data-rev]');if(!w)return;var all=w.querySelector('.all'),arts=w.querySelectorAll('article');
function filt(s){arts.forEach(function(a){a.hidden=s&&a.dataset.s!==s});w.querySelectorAll('.bars button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.s===s)});all.hidden=!s;}
w.querySelectorAll('.bars button').forEach(function(b){b.addEventListener('click',function(){filt(b.dataset.s)})});all.addEventListener('click',function(){filt(null)});
w.querySelectorAll('.h').forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')==='true',n=b.querySelector('span');n.textContent=+n.textContent+(on?-1:1);b.setAttribute('aria-pressed',!on);});});
})();`});

R({c:'ecommerce', n:'Order Confirmation Receipt', d:'A thank-you page receipt with an animated check, order number with copy button, line items, totals and delivery estimate.', l:'Medium', s:'.clf-rcpt', p:'center', tags:['receipt','thank-you','order'],
h:`<section class="clf-rcpt" data-rcpt>
  <div class="ok" aria-hidden="true"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg></div>
  <h2>Thanks, Jamie! Your order is confirmed.</h2>
  <p class="no">Order <b>#CD-48213</b> <button type="button" aria-label="Copy order number">Copy</button></p>
  <ul>
    <li><span class="th" style="--g:#B9F36B"></span><span>Cloud Hoodie · M<small>Qty 1</small></span><b>$64.00</b></li>
    <li><span class="th" style="--g:#A78BFA"></span><span>Logo Tee · L<small>Qty 2</small></span><b>$56.00</b></li>
  </ul>
  <dl><dt>Subtotal</dt><dd>$120.00</dd><dt>Shipping</dt><dd>Free</dd><dt>Tax</dt><dd>$9.60</dd><dt class="t">Total</dt><dd class="t">$129.60</dd></dl>
  <p class="eta">📦 Arrives <b>Thu, Dec 12 – Sat, Dec 14</b>. We emailed your receipt.</p>
</section>`,
css:`.clf-rcpt{box-sizing:border-box;width:min(440px,100%);padding:28px;border-radius:22px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clf-rcpt .ok svg{width:64px;height:64px;fill:none;stroke:#B9F36B;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.clf-rcpt circle{stroke-dasharray:151;stroke-dashoffset:151;animation:clf-draw .6s ease forwards}.clf-rcpt .ok path{stroke-dasharray:40;stroke-dashoffset:40;animation:clf-draw .4s .5s ease forwards}
.clf-rcpt h2{margin:12px 0 6px;font:700 20px/1.3 "Space Grotesk",sans-serif}
.clf-rcpt .no{margin:0 0 18px;color:#92999F}.clf-rcpt .no b{color:#F5F5F0;font-family:"JetBrains Mono",monospace}
.clf-rcpt .no button{margin-left:6px;padding:3px 8px;border-radius:6px;border:1px solid #343A3F;background:none;color:#B9F36B;font:600 11px Inter,sans-serif;cursor:pointer}
.clf-rcpt ul{list-style:none;margin:0;padding:0;text-align:left}
.clf-rcpt li{display:flex;align-items:center;gap:12px;padding:10px 0;border-top:1px solid #343A3F}
.clf-rcpt .th{width:44px;height:44px;border-radius:10px;background:radial-gradient(circle,var(--g) 0 35%,#2B3136 36%)}
.clf-rcpt li span:nth-child(2){flex:1}.clf-rcpt small{display:block;color:#92999F}
.clf-rcpt dl{display:grid;grid-template-columns:1fr auto;gap:6px;margin:0;padding:14px 0;border-top:1px solid #343A3F;text-align:left}
.clf-rcpt dt{color:#92999F}.clf-rcpt dd{margin:0}.clf-rcpt .t{padding-top:8px;border-top:1px dashed #343A3F;color:#F5F5F0;font-weight:700;font-size:16px}
.clf-rcpt .eta{margin:4px 0 0;padding:12px;border-radius:12px;background:rgba(185,243,107,.08);color:#C9CED2}
.clf-rcpt button:focus-visible{outline:2px solid #A78BFA}
@keyframes clf-draw{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.clf-rcpt circle,.clf-rcpt .ok path{animation:none;stroke-dashoffset:0}}`,
js:`(function(){
var w=document.querySelector('[data-rcpt]');if(!w)return;var b=w.querySelector('.no button');
b.addEventListener('click',function(){if(navigator.clipboard)navigator.clipboard.writeText(w.querySelector('.no b').textContent);b.textContent='Copied ✓';setTimeout(function(){b.textContent='Copy'},1500);});
})();`});

R({c:'ecommerce', n:'Mini Cart Dropdown', d:'A header cart icon with a count badge that opens a dropdown of items with remove buttons, a subtotal and checkout link.', l:'Medium', s:'.clf-mcart', p:'center', tags:['cart','dropdown','header'],
h:`<div class="clf-mcart" data-mcart>
  <button type="button" class="tg" aria-expanded="false" aria-controls="clf-mc-p">🛒 Cart <span class="n">3</span></button>
  <div class="p" id="clf-mc-p" hidden>
    <ul>
      <li data-p="64"><span class="th" style="--g:#B9F36B"></span><span class="nm">Cloud Hoodie<small>M · Qty 1</small></span><b>$64</b><button type="button" aria-label="Remove Cloud Hoodie">×</button></li>
      <li data-p="28"><span class="th" style="--g:#A78BFA"></span><span class="nm">Logo Tee<small>L · Qty 1</small></span><b>$28</b><button type="button" aria-label="Remove Logo Tee">×</button></li>
      <li data-p="22"><span class="th" style="--g:#5EE7F5"></span><span class="nm">Dad Cap<small>One size</small></span><b>$22</b><button type="button" aria-label="Remove Dad Cap">×</button></li>
    </ul>
    <p class="empty" hidden>Your cart is empty.</p>
    <div class="ft"><span>Subtotal <b class="sub">$114</b></span><a href="#">Checkout</a></div>
  </div>
  <p class="sr" role="status"></p>
</div>`,
css:`.clf-mcart{position:relative;display:inline-block;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;min-height:340px}
.clf-mcart .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clf-mcart .tg{display:flex;align-items:center;gap:8px;padding:10px 14px;border-radius:12px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clf-mcart .n{min-width:20px;height:20px;border-radius:999px;background:#B9F36B;color:#151719;font:800 11px/20px Inter,sans-serif}
.clf-mcart .p{position:absolute;top:calc(100% + 8px);left:0;width:300px;padding:12px;border-radius:16px;background:#22272B;border:1px solid #343A3F;box-shadow:0 20px 50px rgba(0,0,0,.5);animation:clf-dd .2s ease}
.clf-mcart ul{list-style:none;margin:0;padding:0}
.clf-mcart li{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #2B3136}
.clf-mcart .th{width:40px;height:40px;border-radius:10px;background:radial-gradient(circle,var(--g) 0 35%,#2B3136 36%)}
.clf-mcart .nm{flex:1}.clf-mcart small{display:block;color:#92999F;font-size:12px}
.clf-mcart li button{width:26px;height:26px;border:0;border-radius:7px;background:#2B3136;color:#92999F;cursor:pointer}.clf-mcart li button:hover{color:#FF7777}
.clf-mcart .empty{text-align:center;color:#92999F}
.clf-mcart .ft{display:flex;justify-content:space-between;align-items:center;margin-top:12px}
.clf-mcart .ft a{padding:10px 16px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.clf-mcart button:focus-visible,.clf-mcart a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-dd{from{opacity:0;transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){.clf-mcart .p{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-mcart]');if(!w)return;var tg=w.querySelector('.tg'),p=w.querySelector('.p'),st=w.querySelector('[role=status]');
function set(on){p.hidden=!on;tg.setAttribute('aria-expanded',on);}
function upd(){var li=w.querySelectorAll('li'),s=0;li.forEach(function(x){s+=+x.dataset.p});w.querySelector('.n').textContent=li.length;w.querySelector('.sub').textContent='$'+s;w.querySelector('.empty').hidden=li.length>0;}
tg.addEventListener('click',function(){set(p.hidden)});
w.querySelectorAll('li button').forEach(function(b){b.addEventListener('click',function(){var li=b.closest('li');st.textContent=li.querySelector('.nm').firstChild.textContent+' removed';li.remove();upd();tg.focus();});});
document.addEventListener('click',function(e){if(!w.contains(e.target))set(false)});w.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);tg.focus();}});
})();`});

R({c:'ecommerce', n:'Frequently Bought Together', d:'A bundle builder: tick or untick add-on products and the bundle total, savings and button label update live.', l:'Medium', s:'.clf-fbt', p:'center', tags:['bundle','upsell','cross-sell'],
h:`<section class="clf-fbt" data-fbt>
  <h3>Frequently bought together</h3>
  <div class="row" aria-hidden="true"><span class="im" style="--g:#B9F36B"></span><i>+</i><span class="im" style="--g:#A78BFA" data-k="1"></span><i>+</i><span class="im" style="--g:#5EE7F5" data-k="2"></span></div>
  <ul>
    <li><label><input type="checkbox" checked disabled data-p="89"> <b>This item:</b> Desk Lamp <span>$89</span></label></li>
    <li><label><input type="checkbox" checked data-p="24" data-k="1"> Smart Bulb 2-pack <span>$24</span></label></li>
    <li><label><input type="checkbox" checked data-p="19" data-k="2"> Cable Organiser <span>$19</span></label></li>
  </ul>
  <div class="tot"><span>Bundle price: <b class="t">$118.80</b> <s class="o">$132</s> <em class="sv">Save 10%</em></span><button type="button">Add 3 to cart</button></div>
</section>`,
css:`.clf-fbt{box-sizing:border-box;width:min(460px,100%);padding:20px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-fbt h3{margin:0 0 14px;font:700 18px "Space Grotesk",sans-serif}
.clf-fbt .row{display:flex;align-items:center;gap:10px;margin-bottom:14px}.clf-fbt .row i{color:#92999F;font-style:normal;font-size:18px}
.clf-fbt .im{width:72px;height:72px;border-radius:14px;background:radial-gradient(circle,var(--g) 0 30%,#2B3136 31%);transition:opacity .2s}.clf-fbt .im.off{opacity:.25}
.clf-fbt ul{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:8px}
.clf-fbt label{display:flex;align-items:center;gap:8px;cursor:pointer}.clf-fbt label span{margin-left:auto;color:#92999F}
.clf-fbt input{accent-color:#B9F36B;width:16px;height:16px}
.clf-fbt .tot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding-top:14px;border-top:1px solid #343A3F}
.clf-fbt .t{font-size:18px}.clf-fbt s{color:#92999F}.clf-fbt em{font-style:normal;color:#B9F36B;font-weight:700;font-size:12px}
.clf-fbt button{padding:11px 16px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-fbt button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clf-fbt,.clf-fbt *,.clf-fbt::before,.clf-fbt::after,.clf-fbt *::before,.clf-fbt *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-fbt]');if(!w)return;
function upd(){var boxes=w.querySelectorAll('input:checked'),sum=0;boxes.forEach(function(b){sum+=+b.dataset.p});var n=boxes.length,disc=n>1?.1:0;
w.querySelector('.t').textContent='$'+(sum*(1-disc)).toFixed(2);w.querySelector('.o').textContent=disc?'$'+sum:'';w.querySelector('.sv').textContent=disc?'Save 10%':'';
w.querySelector('button').textContent=n===1?'Add to cart':'Add '+n+' to cart';
w.querySelectorAll('input[data-k]').forEach(function(b){w.querySelector('.im[data-k="'+b.dataset.k+'"]').classList.toggle('off',!b.checked)});}
w.addEventListener('change',upd);upd();
})();`});

R({c:'ecommerce', n:'Back-in-Stock Notify Form', d:'Choosing a sold-out size swaps Add to Cart for an email "Notify me" form with a success confirmation.', l:'Medium', s:'.clf-notify', p:'center', tags:['stock','waitlist','email'],
h:`<div class="clf-notify" data-notify>
  <p class="lb" id="clf-n-l">Size</p>
  <div class="sz" role="radiogroup" aria-labelledby="clf-n-l">
    <button type="button" role="radio" aria-checked="false">S</button><button type="button" role="radio" aria-checked="true">M</button><button type="button" role="radio" aria-checked="false" data-out>L</button><button type="button" role="radio" aria-checked="false" data-out>XL</button>
  </div>
  <button type="button" class="add">Add to cart · $64</button>
  <form hidden><p>Size <b class="s"></b> is sold out. Get an email when it's back.</p><label for="clf-n-e" class="sr">Email</label><div class="f"><input id="clf-n-e" type="email" required placeholder="you@email.com" autocomplete="email"><button type="submit">Notify me</button></div></form>
  <p class="ok" role="status"></p>
</div>`,
css:`.clf-notify{box-sizing:border-box;width:min(360px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-notify .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clf-notify .lb{margin:0 0 8px;font-weight:600}
.clf-notify .sz{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px}
.clf-notify .sz button{position:relative;padding:10px 0;border-radius:10px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer;overflow:hidden}
.clf-notify .sz [data-out]{color:#92999F;background:repeating-linear-gradient(135deg,transparent 0 6px,#2B3136 6px 7px)}
.clf-notify .sz [aria-checked=true]{border-color:#B9F36B;box-shadow:inset 0 0 0 1px #B9F36B}
.clf-notify .add,.clf-notify form button{width:100%;padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-notify form p{margin:0 0 10px;color:#C9CED2}
.clf-notify .f{display:flex;gap:6px}.clf-notify input{flex:1;min-width:0;padding:10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clf-notify form button{width:auto;padding:0 14px;background:#A78BFA}
.clf-notify .ok{margin:10px 0 0;color:#B9F36B;min-height:1em}
.clf-notify button:focus-visible,.clf-notify input:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-notify]');if(!w)return;var add=w.querySelector('.add'),f=w.querySelector('form'),ok=w.querySelector('.ok');
w.querySelectorAll('.sz button').forEach(function(b){if(b.hasAttribute('data-out'))b.setAttribute('aria-label',b.textContent+', sold out');b.addEventListener('click',function(){w.querySelectorAll('.sz button').forEach(function(x){x.setAttribute('aria-checked',x===b)});var out=b.hasAttribute('data-out');add.hidden=out;f.hidden=!out;ok.textContent='';w.querySelector('.s').textContent=b.textContent;});});
f.addEventListener('submit',function(e){e.preventDefault();ok.textContent='✓ We will email '+f.querySelector('input').value+' when size '+w.querySelector('.s').textContent+' is back.';f.reset();});
add.addEventListener('click',function(){ok.textContent='Added to cart.';});
})();`});

R({c:'ecommerce', n:'Variant Selector with Stock Levels', d:'Storage-size variant buttons that update price, show "Only 3 left" low-stock warnings and disable sold-out options.', l:'Medium', s:'.clf-var', p:'center', tags:['variants','stock','price'],
h:`<div class="clf-var" data-var>
  <h3>Pocket Drive</h3>
  <p class="price"><b>$79</b></p>
  <fieldset><legend>Capacity</legend>
    <label><input type="radio" name="clf-cap" value="79" data-s="24" checked><span>256 GB</span></label>
    <label><input type="radio" name="clf-cap" value="119" data-s="3"><span>512 GB</span></label>
    <label><input type="radio" name="clf-cap" value="169" data-s="0" disabled><span>1 TB<small>Sold out</small></span></label>
    <label><input type="radio" name="clf-cap" value="249" data-s="9"><span>2 TB</span></label>
  </fieldset>
  <p class="stock" role="status"></p>
</div>`,
css:`.clf-var{box-sizing:border-box;width:min(380px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-var h3{margin:0;font:700 20px "Space Grotesk",sans-serif}.clf-var .price{margin:4px 0 14px;font:700 26px "Space Grotesk",sans-serif;color:#B9F36B}
.clf-var fieldset{border:0;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}.clf-var legend{margin-bottom:8px;font-weight:600}
.clf-var label{position:relative}.clf-var input{position:absolute;opacity:0}
.clf-var label span{display:block;padding:12px;border-radius:12px;border:1px solid #343A3F;text-align:center;font-weight:600;cursor:pointer;transition:border-color .2s}
.clf-var small{display:block;color:#FF7777;font-size:11px;font-weight:500}
.clf-var input:checked+span{border-color:#B9F36B;background:rgba(185,243,107,.08)}
.clf-var input:disabled+span{opacity:.45;cursor:not-allowed;text-decoration:line-through}
.clf-var input:focus-visible+span{outline:2px solid #A78BFA;outline-offset:2px}
.clf-var .stock{margin:14px 0 0;font-weight:600}.clf-var .stock.low{color:#F5C76B}.clf-var .stock.ok{color:#B9F36B}
@media (prefers-reduced-motion:reduce){.clf-var,.clf-var *,.clf-var::before,.clf-var::after,.clf-var *::before,.clf-var *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-var]');if(!w)return;
function upd(){var i=w.querySelector('input:checked'),s=+i.dataset.s,st=w.querySelector('.stock');w.querySelector('.price b').textContent='$'+i.value;
st.className='stock '+(s<5?'low':'ok');st.textContent=s<5?'⚠ Only '+s+' left. Order soon.':'● In stock, ships today';}
w.addEventListener('change',upd);upd();
})();`});

R({c:'ecommerce', n:'Shop by Category Tiles', d:'Large category tiles with gradient art, product counts and an arrow that slides on hover. Responsive 4 → 2 columns.', l:'Easy', s:'.clf-cats', p:'full', tags:['categories','tiles','navigation'],
h:`<section class="clf-cats">
  <h2>Shop by category</h2>
  <ul>
    <li><a href="#" style="--g:linear-gradient(135deg,#B9F36B,#5EE7F5)"><b>Apparel</b><span>124 products</span><i aria-hidden="true">→</i></a></li>
    <li><a href="#" style="--g:linear-gradient(135deg,#A78BFA,#FF9FD2)"><b>Accessories</b><span>86 products</span><i aria-hidden="true">→</i></a></li>
    <li><a href="#" style="--g:linear-gradient(135deg,#F5C76B,#FF7777)"><b>Home</b><span>52 products</span><i aria-hidden="true">→</i></a></li>
    <li><a href="#" style="--g:linear-gradient(135deg,#5EE7F5,#A78BFA)"><b>Tech</b><span>39 products</span><i aria-hidden="true">→</i></a></li>
  </ul>
</section>`,
css:`.clf-cats{max-width:1000px;margin:0 auto;padding:40px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-cats h2{margin:0 0 18px;font:700 28px "Space Grotesk",sans-serif}
.clf-cats ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.clf-cats a{position:relative;display:flex;flex-direction:column;justify-content:flex-end;aspect-ratio:3/4;padding:18px;border-radius:20px;background:var(--g);color:#151719;text-decoration:none;overflow:hidden;transition:transform .25s}
.clf-cats a::before{content:"";position:absolute;inset:auto -20% 40% auto;width:80%;aspect-ratio:1;border-radius:50%;background:rgba(255,255,255,.25);transition:transform .4s}
.clf-cats a:hover{transform:translateY(-4px)}.clf-cats a:hover::before{transform:scale(1.2)}
.clf-cats b{position:relative;font:700 22px "Space Grotesk",sans-serif}.clf-cats span{position:relative;opacity:.75;font-weight:600}
.clf-cats i{position:absolute;right:18px;bottom:18px;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#151719;color:#F5F5F0;font-style:normal;transition:transform .25s}
.clf-cats a:hover i{transform:translateX(4px)}
.clf-cats a:focus-visible{outline:3px solid #F5F5F0;outline-offset:3px}
@media (max-width:720px){.clf-cats ul{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.clf-cats a,.clf-cats a::before,.clf-cats i{transition:none}}`,
js:``});

R({c:'ecommerce', n:'Flash Sale Product Strip', d:'A horizontal scroller of deal cards with a shared countdown, discount badges and "sold" progress bars.', l:'Medium', s:'.clf-flash', p:'full', tags:['sale','countdown','deals'],
h:`<section class="clf-flash" data-flash>
  <header><h2>⚡ Flash sale</h2><p>Ends in <b class="cd" role="timer">02:59:59</b></p></header>
  <ul class="row">
    <li><span class="off">-40%</span><div class="im" style="--g:#B9F36B"></div><b>Wireless Buds</b><p><strong>$59</strong> <s>$99</s></p><div class="sold" role="img" aria-label="82% sold"><i style="--w:82%"></i></div><small>82% sold</small></li>
    <li><span class="off">-25%</span><div class="im" style="--g:#A78BFA"></div><b>Smart Mug</b><p><strong>$74</strong> <s>$99</s></p><div class="sold" role="img" aria-label="45% sold"><i style="--w:45%"></i></div><small>45% sold</small></li>
    <li><span class="off">-50%</span><div class="im" style="--g:#5EE7F5"></div><b>Desk Mat XL</b><p><strong>$19</strong> <s>$38</s></p><div class="sold" role="img" aria-label="93% sold"><i style="--w:93%"></i></div><small>Almost gone!</small></li>
    <li><span class="off">-30%</span><div class="im" style="--g:#F5C76B"></div><b>Phone Stand</b><p><strong>$21</strong> <s>$30</s></p><div class="sold" role="img" aria-label="30% sold"><i style="--w:30%"></i></div><small>30% sold</small></li>
    <li><span class="off">-35%</span><div class="im" style="--g:#FF9FD2"></div><b>Laptop Sleeve</b><p><strong>$32</strong> <s>$49</s></p><div class="sold" role="img" aria-label="61% sold"><i style="--w:61%"></i></div><small>61% sold</small></li>
  </ul>
</section>`,
css:`.clf-flash{max-width:1000px;margin:0 auto;padding:32px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-flash header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px}.clf-flash h2{margin:0;font:700 24px "Space Grotesk",sans-serif}
.clf-flash header p{margin:0;color:#92999F}.clf-flash .cd{padding:4px 10px;border-radius:8px;background:#FF7777;color:#151719;font-family:"JetBrains Mono",monospace}
.clf-flash .row{list-style:none;margin:0;padding:0 0 10px;display:grid;grid-auto-flow:column;grid-auto-columns:200px;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory}
.clf-flash li{position:relative;padding:10px 10px 14px;border-radius:16px;background:#22272B;border:1px solid #343A3F;scroll-snap-align:start}
.clf-flash .off{position:absolute;top:16px;left:16px;padding:3px 8px;border-radius:6px;background:#FF7777;color:#151719;font-weight:800;font-size:12px}
.clf-flash .im{aspect-ratio:1;border-radius:12px;background:radial-gradient(circle,var(--g) 0 30%,#2B3136 31%);margin-bottom:8px}
.clf-flash p{margin:2px 0 8px}.clf-flash strong{color:#B9F36B;font-size:16px}.clf-flash s{color:#92999F}
.clf-flash .sold{height:6px;border-radius:999px;background:#343A3F;overflow:hidden}.clf-flash .sold i{display:block;width:var(--w);height:100%;background:linear-gradient(90deg,#F5C76B,#FF7777)}
.clf-flash small{color:#92999F;font-size:11px}
@media (prefers-reduced-motion:reduce){.clf-flash,.clf-flash *,.clf-flash::before,.clf-flash::after,.clf-flash *::before,.clf-flash *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-flash]');if(!w)return;var cd=w.querySelector('.cd'),end=Date.now()+3*3600e3;
function p(n){return ('0'+n).slice(-2);}
function tick(){var s=Math.max(0,Math.floor((end-Date.now())/1000));cd.textContent=p(Math.floor(s/3600))+':'+p(Math.floor(s%3600/60))+':'+p(s%60);}
tick();setInterval(tick,1000);
})();`});

R({c:'ecommerce', n:'Gift Card Builder', d:'Choose an amount (or type a custom one), add a recipient and message, and watch a live gift card preview update.', l:'Medium', s:'.clf-gift', p:'center', tags:['gift-card','preview','form'],
h:`<div class="clf-gift" data-gift>
  <div class="card" aria-hidden="true"><span>Codely Shop</span><b class="amt">$50</b><em class="to">For someone special</em><small class="msg">Enjoy!</small></div>
  <form>
    <fieldset><legend>Amount</legend><div class="amts"><label><input type="radio" name="clf-ga" value="25"><span>$25</span></label><label><input type="radio" name="clf-ga" value="50" checked><span>$50</span></label><label><input type="radio" name="clf-ga" value="100"><span>$100</span></label><label class="cu"><span class="sr">Custom amount</span><input type="number" min="5" max="500" placeholder="Other"></label></div></fieldset>
    <label>Recipient name<input name="to" placeholder="Alex"></label>
    <label>Message<textarea name="msg" rows="2" maxlength="80" placeholder="Enjoy!"></textarea></label>
    <button type="submit">Add gift card · <span class="btn-amt">$50</span></button>
  </form>
</div>`,
css:`.clf-gift{box-sizing:border-box;display:grid;gap:18px;width:min(380px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-gift .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clf-gift .card{position:relative;display:grid;align-content:space-between;aspect-ratio:1.6;padding:20px;box-sizing:border-box;border-radius:18px;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;overflow:hidden;box-shadow:0 20px 40px rgba(167,139,250,.25)}
.clf-gift .card::after{content:"";position:absolute;right:-30px;top:-30px;width:140px;height:140px;border-radius:50%;border:20px solid rgba(255,255,255,.25)}
.clf-gift .card span{font-weight:800;letter-spacing:.04em}.clf-gift .amt{font:700 44px/1 "Space Grotesk",sans-serif}.clf-gift .to{font-style:normal;font-weight:700}.clf-gift .msg{opacity:.75}
.clf-gift form{display:grid;gap:12px}.clf-gift fieldset{border:0;padding:0;margin:0}.clf-gift legend,.clf-gift form>label{font-weight:600}
.clf-gift .amts{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-top:6px}
.clf-gift .amts label{position:relative}.clf-gift .amts input[type=radio]{position:absolute;opacity:0}
.clf-gift .amts span{display:block;padding:10px 0;text-align:center;border-radius:10px;border:1px solid #343A3F;cursor:pointer}
.clf-gift .amts input:checked+span{border-color:#B9F36B;color:#B9F36B}.clf-gift .amts input:focus-visible+span{outline:2px solid #A78BFA}
.clf-gift input,.clf-gift textarea{box-sizing:border-box;display:block;width:100%;margin-top:6px;padding:10px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit}
.clf-gift .cu input{margin:0;padding:9px 6px;text-align:center}
.clf-gift button{padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-gift button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-gift]');if(!w)return;var f=w.querySelector('form'),cu=f.querySelector('input[type=number]');
function amt(){var r=f.querySelector('input[type=radio]:checked');return r?r.value:(cu.value||'0');}
function upd(){var a='$'+amt();w.querySelector('.amt').textContent=a;w.querySelector('.btn-amt').textContent=a;w.querySelector('.to').textContent=f.to.value?'For '+f.to.value:'For someone special';w.querySelector('.msg').textContent=f.msg.value||'Enjoy!';}
cu.addEventListener('input',function(){f.querySelectorAll('input[type=radio]').forEach(function(r){r.checked=false});upd();});
f.addEventListener('input',upd);f.addEventListener('change',function(e){if(e.target.type==='radio')cu.value='';upd();});
f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('button').textContent='✓ Added to cart';});
})();`});

R({c:'ecommerce', n:'Payment Method Selector', d:'Radio cards for Card, PayPal and Apple Pay; choosing Card reveals card fields with auto-spaced number and MM/YY formatting.', l:'Advanced', s:'.clf-pay', p:'center', tags:['payment','checkout','radio-cards'],
h:`<form class="clf-pay" data-pay>
  <fieldset><legend>Payment method</legend>
    <label class="opt"><input type="radio" name="clf-pm" value="card" checked><span>💳 Credit or debit card</span></label>
    <div class="cardf">
      <label>Card number<input inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456" maxlength="19" class="num"></label>
      <div class="two"><label>Expiry<input inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5" class="exp"></label><label>CVC<input inputmode="numeric" autocomplete="cc-csc" placeholder="123" maxlength="4"></label></div>
    </div>
    <label class="opt"><input type="radio" name="clf-pm" value="paypal"><span>🅿️ PayPal</span></label>
    <label class="opt"><input type="radio" name="clf-pm" value="apple"><span> Apple Pay</span></label>
  </fieldset>
  <button type="submit">Pay $129.60</button>
</form>`,
css:`.clf-pay{box-sizing:border-box;width:min(400px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-pay fieldset{border:0;padding:0;margin:0 0 14px;display:grid;gap:8px}.clf-pay legend{margin-bottom:10px;font:700 18px "Space Grotesk",sans-serif}
.clf-pay .opt{position:relative}.clf-pay .opt input{position:absolute;left:16px;top:50%;transform:translateY(-50%);accent-color:#B9F36B}
.clf-pay .opt span{display:block;padding:14px 14px 14px 44px;border-radius:12px;border:1px solid #343A3F;background:#22272B;font-weight:600;cursor:pointer}
.clf-pay .opt:has(input:checked) span{border-color:#B9F36B;background:rgba(185,243,107,.06)}
.clf-pay .cardf{display:grid;gap:10px;padding:14px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.clf-pay .cardf[hidden]{display:none}
.clf-pay .cardf label{display:grid;gap:6px;color:#92999F;font-size:12px;font-weight:600}
.clf-pay .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.clf-pay .cardf input{padding:10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:15px "JetBrains Mono",monospace}
.clf-pay button{width:100%;padding:14px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}
.clf-pay :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media(max-width:480px){.clf-pay{max-width:100%}.clf-pay,.clf-pay *{box-sizing:border-box}.clf-pay fieldset{max-width:100%;min-width:0}.clf-pay fieldset{grid-template-columns:1fr}.clf-pay .opt{max-width:100%;min-width:0}.clf-pay .opt{width:auto}.clf-pay .cardf{max-width:100%;min-width:0}.clf-pay .cardf{width:auto}.clf-pay .cardf{grid-template-columns:1fr}.clf-pay .cardf label{max-width:100%;min-width:0}.clf-pay .cardf label{width:auto}.clf-pay .cardf label{flex:1 1 auto}.clf-pay .two{max-width:100%;min-width:0}.clf-pay .two{width:auto}.clf-pay .two{flex:1 1 auto}.clf-pay .two label{grid-template-columns:1fr}.clf-pay .two input{max-width:100%;min-width:0}.clf-pay .two input{width:auto}.clf-pay .two input{flex:1 1 auto}}`,
js:`(function(){
var f=document.querySelector('[data-pay]');if(!f)return;var cf=f.querySelector('.cardf'),btn=f.querySelector('button');
f.addEventListener('change',function(){var v=f.querySelector('input[name=clf-pm]:checked').value;cf.hidden=v!=='card';btn.textContent=v==='paypal'?'Continue to PayPal':v==='apple'?'Pay with Apple Pay':'Pay $129.60';});
f.querySelector('.num').addEventListener('input',function(e){var d=e.target.value.replace(/\\D/g,'').slice(0,16);e.target.value=d.replace(/(.{4})/g,'$1 ').trim();});
f.querySelector('.exp').addEventListener('input',function(e){var d=e.target.value.replace(/\\D/g,'').slice(0,4);e.target.value=d.length>2?d.slice(0,2)+'/'+d.slice(2):d;});
f.addEventListener('submit',function(e){e.preventDefault();btn.textContent='Processing…';setTimeout(function(){btn.textContent='✓ Paid';},900);});
})();`});

R({c:'ecommerce', n:'Order History List', d:'Past orders with status pills (Delivered, Shipped, Cancelled), item thumbnails, totals and Track / Reorder actions.', l:'Easy', s:'.clf-orders', p:'center', tags:['orders','account','history'],
h:`<section class="clf-orders">
  <h3>Your orders</h3>
  <article><header><div><b>#CD-48213</b><small>Placed Dec 8, 2026</small></div><span class="st ship">Shipped</span></header><div class="th"><i style="--g:#B9F36B"></i><i style="--g:#A78BFA"></i></div><footer><b>$129.60</b><a href="#">Track package</a></footer></article>
  <article><header><div><b>#CD-47102</b><small>Placed Nov 21, 2026</small></div><span class="st done">Delivered</span></header><div class="th"><i style="--g:#5EE7F5"></i></div><footer><b>$22.00</b><a href="#">Buy again</a></footer></article>
  <article><header><div><b>#CD-46090</b><small>Placed Oct 30, 2026</small></div><span class="st cx">Cancelled</span></header><div class="th"><i style="--g:#F5C76B"></i><i style="--g:#FF9FD2"></i><i style="--g:#7EE0B5"></i></div><footer><b>$88.00</b><a href="#">View details</a></footer></article>
</section>`,
css:`.clf-orders{box-sizing:border-box;width:min(480px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-orders h3{margin:0 0 12px;font:700 20px "Space Grotesk",sans-serif}
.clf-orders article{padding:16px;border-radius:16px;background:#22272B;border:1px solid #343A3F;margin-bottom:10px}
.clf-orders header,.clf-orders footer{display:flex;justify-content:space-between;align-items:center}
.clf-orders small{display:block;color:#92999F;font-size:12px}
.clf-orders .st{padding:4px 10px;border-radius:999px;font-size:12px;font-weight:700}
.clf-orders .ship{background:rgba(167,139,250,.15);color:#A78BFA}.clf-orders .done{background:rgba(185,243,107,.15);color:#B9F36B}.clf-orders .cx{background:rgba(255,119,119,.15);color:#FF7777}
.clf-orders .th{display:flex;gap:6px;margin:12px 0}.clf-orders .th i{width:48px;height:48px;border-radius:10px;background:radial-gradient(circle,var(--g) 0 32%,#2B3136 33%)}
.clf-orders footer a{padding:8px 12px;border-radius:9px;border:1px solid #343A3F;color:#F5F5F0;font-weight:600;text-decoration:none}
.clf-orders footer a:hover{border-color:#B9F36B}.clf-orders a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:``});

/* ================= DASHBOARD WIDGETS ================= */
R({c:'dashboards', n:'KPI Cards with Period Switcher', d:'Four KPI cards whose numbers, deltas and up/down arrows change when you switch between 7 days, 30 days and 12 months.', l:'Medium', s:'.clf-kpi', p:'full', tags:['kpi','metrics','dashboard'],
h:`<section class="clf-kpi" data-kpi>
  <header><h3>Overview</h3><div role="group" aria-label="Period"><button type="button" data-p="0" aria-pressed="false">7d</button><button type="button" data-p="1" aria-pressed="true">30d</button><button type="button" data-p="2" aria-pressed="false">12m</button></div></header>
  <div class="grid" aria-live="polite">
    <article><small>Revenue</small><b></b><span></span></article>
    <article><small>New customers</small><b></b><span></span></article>
    <article><small>Conversion rate</small><b></b><span></span></article>
    <article><small>Refunds</small><b></b><span></span></article>
  </div>
</section>`,
css:`.clf-kpi{max-width:1000px;margin:0 auto;padding:28px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-kpi header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}.clf-kpi h3{margin:0;font:700 20px "Space Grotesk",sans-serif}
.clf-kpi [role=group]{display:flex;padding:3px;border-radius:10px;background:#22272B;border:1px solid #343A3F}
.clf-kpi [role=group] button{padding:6px 12px;border:0;border-radius:7px;background:none;color:#92999F;font:700 12px Inter,sans-serif;cursor:pointer}.clf-kpi [aria-pressed=true]{background:#B9F36B!important;color:#151719!important}
.clf-kpi .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.clf-kpi article{padding:18px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clf-kpi small{color:#92999F}.clf-kpi b{display:block;margin:6px 0;font:700 28px "Space Grotesk",sans-serif;animation:clf-fade .3s}
.clf-kpi span{font-weight:700;font-size:13px}.clf-kpi .up{color:#B9F36B}.clf-kpi .dn{color:#FF7777}
.clf-kpi button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-fade{from{opacity:0;transform:translateY(4px)}}
@media (max-width:760px){.clf-kpi .grid{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.clf-kpi b{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-kpi]');if(!w)return;
var D=[[['$12.4k',8.2],['184',12.1],['3.4%',-0.4],['$310',-12]],[['$48.9k',14.6],['742',9.3],['3.7%',0.6],['$1.2k',4.1]],[['$612k',38.2],['8,904',22.4],['3.5%',0.2],['$14.8k',-6.5]]];
function show(p){w.querySelectorAll('article').forEach(function(a,i){var d=D[p][i],good=i===3?d[1]<0:d[1]>0,b=a.querySelector('b'),s=a.querySelector('span');b.textContent=d[0];b.style.animation='none';void b.offsetWidth;b.style.animation='';
s.className=good?'up':'dn';s.textContent=(d[1]>0?'▲ ':'▼ ')+Math.abs(d[1])+'% vs previous';});
w.querySelectorAll('[data-p]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.p==p)});}
w.querySelectorAll('[data-p]').forEach(function(b){b.addEventListener('click',function(){show(+b.dataset.p)})});show(1);
})();`});

R({c:'dashboards', n:'Settings Panel with Save Bar', d:'An account settings page with section nav, inputs and switches; a sticky "Unsaved changes" bar slides up when anything changes.', l:'Advanced', s:'.clf-set', p:'full', tags:['settings','form','save-bar'],
h:`<section class="clf-set" data-set>
  <nav aria-label="Settings sections"><a href="#" aria-current="page">Profile</a><a href="#">Notifications</a><a href="#">Billing</a><a href="#">Security</a></nav>
  <form>
    <h3>Profile</h3>
    <div class="two"><label>First name<input name="fn" value="Jamie"></label><label>Last name<input name="ln" value="Rivera"></label></div>
    <label>Email<input name="em" type="email" value="jamie@studio.co"></label>
    <label>Time zone<select name="tz"><option>Pacific Time (US)</option><option selected>Eastern Time (US)</option><option>London (GMT)</option><option>Manila (PHT)</option></select></label>
    <div class="sw"><span><b>Public profile</b><small>Anyone can see your projects</small></span><input type="checkbox" role="switch" name="pub" checked aria-label="Public profile"></div>
    <div class="sw"><span><b>Weekly digest</b><small>A Monday email with your stats</small></span><input type="checkbox" role="switch" name="dig" aria-label="Weekly digest"></div>
    <div class="bar" role="region" aria-label="Unsaved changes" hidden><span>You have unsaved changes</span><button type="reset" class="ghost">Discard</button><button type="submit">Save changes</button></div>
    <p class="ok" role="status"></p>
  </form>
</section>`,
css:`.clf-set{display:grid;grid-template-columns:180px 1fr;gap:28px;max-width:880px;margin:0 auto;padding:32px 20px 90px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-set nav{display:grid;align-content:start;gap:4px}
.clf-set nav a{padding:9px 12px;border-radius:10px;color:#92999F;text-decoration:none;font-weight:600}.clf-set nav a:hover{background:#22272B;color:#F5F5F0}
.clf-set nav [aria-current]{background:#22272B;color:#B9F36B}
.clf-set form{position:relative;display:grid;gap:14px}.clf-set h3{margin:0;font:700 22px "Space Grotesk",sans-serif}
.clf-set .two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.clf-set label{display:grid;gap:6px;color:#92999F;font-size:13px;font-weight:600}
.clf-set input:not([type=checkbox]),.clf-set select{padding:10px 12px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:14px Inter,sans-serif}
.clf-set .sw{display:flex;justify-content:space-between;align-items:center;padding:14px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.clf-set .sw small{display:block;color:#92999F}
.clf-set input[role=switch]{appearance:none;width:44px;height:24px;border-radius:999px;background:#343A3F;position:relative;cursor:pointer;transition:background .2s}
.clf-set input[role=switch]::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#F5F5F0;transition:transform .2s}
.clf-set input[role=switch]:checked{background:#B9F36B}.clf-set input[role=switch]:checked::after{transform:translateX(20px);background:#151719}
.clf-set .bar{position:sticky;bottom:12px;display:flex;align-items:center;gap:10px;padding:12px 14px;border-radius:14px;background:#2B3136;border:1px solid #343A3F;box-shadow:0 14px 40px rgba(0,0,0,.5);animation:clf-bar .25s ease}
.clf-set .bar span{flex:1;font-weight:600}
.clf-set .bar button{padding:9px 14px;border:0;border-radius:9px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}.clf-set .bar .ghost{background:none;color:#F5F5F0}
.clf-set .ok{margin:0;color:#B9F36B;min-height:1em}
.clf-set :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-bar{from{opacity:0;transform:translateY(12px)}}
@media (max-width:680px){.clf-set{grid-template-columns:1fr}.clf-set nav{display:flex;overflow:auto}.clf-set .two{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clf-set .bar{animation:none}.clf-set input[role=switch],.clf-set input[role=switch]::after{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-set]');if(!w)return;var f=w.querySelector('form'),bar=f.querySelector('.bar'),ok=f.querySelector('.ok');
function snap(){return Array.prototype.map.call(f.elements,function(e){return e.type==='checkbox'?e.checked:e.value}).join('|');}
var base=snap();function chk(){bar.hidden=snap()===base;if(!bar.hidden)ok.textContent='';}
f.addEventListener('input',chk);f.addEventListener('change',chk);
f.addEventListener('reset',function(){setTimeout(chk,0)});
f.addEventListener('submit',function(e){e.preventDefault();base=snap();chk();ok.textContent='✓ Settings saved';});
w.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();w.querySelectorAll('nav a').forEach(function(x){x.removeAttribute('aria-current')});a.setAttribute('aria-current','page');});});
})();`});

R({c:'dashboards', n:'Notification Preferences Matrix', d:'A table of notification types against Email, Push and SMS channels with toggle checkboxes and per-column "all" toggles.', l:'Medium', s:'.clf-npref', p:'center', tags:['notifications','preferences','table'],
h:`<div class="clf-npref" data-npref>
  <table>
    <caption>Notification preferences</caption>
    <thead><tr><th scope="col">Notify me about</th><th scope="col"><label>Email<input type="checkbox" data-all="0"></label></th><th scope="col"><label>Push<input type="checkbox" data-all="1"></label></th><th scope="col"><label>SMS<input type="checkbox" data-all="2"></label></th></tr></thead>
    <tbody>
      <tr><th scope="row">New comments<small>Replies to your posts</small></th><td><input type="checkbox" aria-label="New comments by email" checked></td><td><input type="checkbox" aria-label="New comments by push" checked></td><td><input type="checkbox" aria-label="New comments by SMS"></td></tr>
      <tr><th scope="row">Mentions<small>When someone @mentions you</small></th><td><input type="checkbox" aria-label="Mentions by email" checked></td><td><input type="checkbox" aria-label="Mentions by push" checked></td><td><input type="checkbox" aria-label="Mentions by SMS" checked></td></tr>
      <tr><th scope="row">Billing<small>Invoices and payment issues</small></th><td><input type="checkbox" aria-label="Billing by email" checked></td><td><input type="checkbox" aria-label="Billing by push"></td><td><input type="checkbox" aria-label="Billing by SMS"></td></tr>
      <tr><th scope="row">Product news<small>Monthly updates</small></th><td><input type="checkbox" aria-label="Product news by email"></td><td><input type="checkbox" aria-label="Product news by push"></td><td><input type="checkbox" aria-label="Product news by SMS"></td></tr>
    </tbody>
  </table>
</div>`,
css:`.clf-npref{box-sizing:border-box;width:min(560px,100%);padding:6px 16px 10px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;overflow-x:auto}
.clf-npref table{width:100%;border-collapse:collapse}
.clf-npref caption{padding:12px 0;text-align:left;font:700 18px "Space Grotesk",sans-serif}
.clf-npref th,.clf-npref td{padding:12px 8px;border-bottom:1px solid #343A3F;text-align:center}
.clf-npref tbody tr:last-child>*{border-bottom:0}
.clf-npref th[scope=row]{text-align:left;font-weight:600}.clf-npref small{display:block;color:#92999F;font-weight:400;font-size:12px}
.clf-npref thead th{color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.clf-npref thead th:first-child{text-align:left}
.clf-npref thead label{display:grid;justify-items:center;gap:6px;cursor:pointer}
.clf-npref input{width:18px;height:18px;accent-color:#B9F36B;cursor:pointer}
.clf-npref input:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-npref]');if(!w)return;var rows=w.querySelectorAll('tbody tr');
function col(i){return Array.prototype.map.call(rows,function(r){return r.querySelectorAll('td input')[i]});}
function sync(){w.querySelectorAll('[data-all]').forEach(function(a){var c=col(+a.dataset.all),n=c.filter(function(x){return x.checked}).length;a.checked=n===c.length;a.indeterminate=n>0&&n<c.length;});}
w.addEventListener('change',function(e){var a=e.target.dataset.all;if(a!==undefined)col(+a).forEach(function(x){x.checked=e.target.checked});sync();});sync();
})();`});

R({c:'dashboards', n:'Invite Team Members Panel', d:'Type emails to turn them into chips (Enter or comma), pick a role, and send invites. Invalid emails are flagged.', l:'Medium', s:'.clf-invite', p:'center', tags:['invite','chips','team'],
h:`<form class="clf-invite" data-invite novalidate>
  <h3>Invite your team</h3>
  <label for="clf-inv-in">Email addresses</label>
  <div class="box"><span class="chips"></span><input id="clf-inv-in" placeholder="name@company.com, …" aria-describedby="clf-inv-h"></div>
  <small id="clf-inv-h">Press Enter or comma to add each email.</small>
  <label for="clf-inv-role">Role</label>
  <select id="clf-inv-role"><option>Viewer</option><option selected>Editor</option><option>Admin</option></select>
  <button type="submit" disabled>Send invites</button>
  <p role="status" class="st"></p>
</form>`,
css:`.clf-invite{box-sizing:border-box;display:grid;gap:8px;width:min(420px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-invite h3{margin:0 0 6px;font:700 18px "Space Grotesk",sans-serif}.clf-invite label{font-weight:600}
.clf-invite .box{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-radius:12px;border:1px solid #343A3F;background:#151719}
.clf-invite .box:focus-within{border-color:#B9F36B}
.clf-invite .chips{display:contents}
.clf-invite .chip{display:flex;align-items:center;gap:4px;padding:4px 4px 4px 10px;border-radius:999px;background:#2B3136;font-size:13px}
.clf-invite .chip.bad{background:rgba(255,119,119,.15);color:#FF7777}
.clf-invite .chip button{width:20px;height:20px;border:0;border-radius:50%;background:none;color:inherit;cursor:pointer}
.clf-invite input{flex:1;min-width:140px;padding:4px;border:0;background:none;color:inherit;font:inherit;outline:none}
.clf-invite small{color:#92999F;font-size:12px;margin-bottom:6px}
.clf-invite select{padding:10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:inherit}
.clf-invite button[type=submit]{margin-top:8px;padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-invite button[type=submit]:disabled{opacity:.4;cursor:not-allowed}
.clf-invite .st{margin:0;color:#B9F36B;min-height:1em}
.clf-invite :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var f=document.querySelector('[data-invite]');if(!f)return;var inp=f.querySelector('input'),chips=f.querySelector('.chips'),btn=f.querySelector('button[type=submit]'),st=f.querySelector('.st'),list=[];
function ok(e){return /^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(e);}
function draw(){chips.innerHTML='';list.forEach(function(e,i){var c=document.createElement('span');c.className='chip'+(ok(e)?'':' bad');c.textContent=e;var x=document.createElement('button');x.type='button';x.textContent='×';x.setAttribute('aria-label','Remove '+e);x.addEventListener('click',function(){list.splice(i,1);draw();inp.focus();});c.appendChild(x);chips.appendChild(c);});
btn.disabled=!list.length||list.some(function(e){return !ok(e)});btn.textContent=list.length>1?'Send '+list.length+' invites':'Send invite';}
function add(){inp.value.split(/[,\\s]+/).forEach(function(e){e=e.trim();if(e&&list.indexOf(e)<0)list.push(e)});inp.value='';draw();}
inp.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===','){e.preventDefault();add();}else if(e.key==='Backspace'&&!inp.value&&list.length){list.pop();draw();}});
inp.addEventListener('blur',add);
f.addEventListener('submit',function(e){e.preventDefault();st.textContent='✓ Invited '+list.length+' as '+f.querySelector('select').value;list=[];draw();});
})();`});

R({c:'dashboards', n:'Usage Quota Meters', d:'Plan usage bars for API calls, storage and seats that turn amber at 80% and red at 95%, with an upgrade link.', l:'Easy', s:'.clf-quota', p:'center', tags:['usage','limits','meters'],
h:`<section class="clf-quota">
  <header><h3>Usage this month</h3><span>Pro plan · resets Jan 1</span></header>
  <div class="m" style="--p:62"><div class="t"><b>API calls</b><span>62,140 / 100,000</span></div><meter min="0" max="100" value="62" aria-label="API calls 62% used"></meter><i></i></div>
  <div class="m warn" style="--p:86"><div class="t"><b>Storage</b><span>43 GB / 50 GB</span></div><meter min="0" max="100" value="86" aria-label="Storage 86% used"></meter><i></i></div>
  <div class="m crit" style="--p:100"><div class="t"><b>Team seats</b><span>10 / 10</span></div><meter min="0" max="100" value="100" aria-label="Team seats 100% used"></meter><i></i></div>
  <a href="#">Upgrade plan →</a>
</section>`,
css:`.clf-quota{box-sizing:border-box;width:min(420px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-quota header{margin-bottom:16px}.clf-quota h3{margin:0;font:700 18px "Space Grotesk",sans-serif}.clf-quota header span{color:#92999F;font-size:12px}
.clf-quota .m{position:relative;margin-bottom:16px;--c:#B9F36B}.clf-quota .warn{--c:#F5C76B}.clf-quota .crit{--c:#FF7777}
.clf-quota .t{display:flex;justify-content:space-between;margin-bottom:6px}.clf-quota .t span{color:#92999F;font:12px "JetBrains Mono",monospace}
.clf-quota meter{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clf-quota i{display:block;height:8px;border-radius:999px;background:linear-gradient(var(--c),var(--c)) 0/calc(var(--p)*1%) 100% no-repeat,#343A3F;animation:clf-q 1s cubic-bezier(.2,.7,.2,1)}
.clf-quota .crit .t b::after{content:" · Limit reached";color:#FF7777;font-weight:500;font-size:12px}
.clf-quota a{color:#B9F36B;font-weight:700}.clf-quota a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-q{from{background-size:0 100%,auto}}
@media (prefers-reduced-motion:reduce){.clf-quota i{animation:none}}`,
js:``});

R({c:'dashboards', n:'Task Checklist Widget', d:'A to-do widget: add tasks, tick them off with a strike-through, delete them, and see a progress bar fill up.', l:'Easy', s:'.clf-todo', p:'center', tags:['todo','tasks','progress'],
h:`<section class="clf-todo" data-todo>
  <header><h3>Today</h3><span class="c">1/3</span></header>
  <div class="pg" aria-hidden="true"><i></i></div>
  <ul>
    <li><label><input type="checkbox" checked><span>Review pull requests</span></label><button type="button" aria-label="Delete task">×</button></li>
    <li><label><input type="checkbox"><span>Write release notes</span></label><button type="button" aria-label="Delete task">×</button></li>
    <li><label><input type="checkbox"><span>Prep Friday demo</span></label><button type="button" aria-label="Delete task">×</button></li>
  </ul>
  <form><label for="clf-todo-in" class="sr">New task</label><input id="clf-todo-in" placeholder="Add a task…"><button type="submit">Add</button></form>
</section>`,
css:`.clf-todo{box-sizing:border-box;width:min(380px,100%);padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-todo .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clf-todo header{display:flex;justify-content:space-between;align-items:center}.clf-todo h3{margin:0;font:700 18px "Space Grotesk",sans-serif}.clf-todo .c{color:#92999F;font-weight:600}
.clf-todo .pg{height:6px;margin:10px 0 12px;border-radius:999px;background:#343A3F;overflow:hidden}.clf-todo .pg i{display:block;height:100%;width:0;background:#B9F36B;transition:width .3s}
.clf-todo ul{list-style:none;margin:0;padding:0}
.clf-todo li{display:flex;align-items:center;gap:8px;padding:8px 4px;border-bottom:1px solid #2B3136}
.clf-todo label{flex:1;display:flex;align-items:center;gap:10px;cursor:pointer}
.clf-todo input[type=checkbox]{width:18px;height:18px;accent-color:#B9F36B}
.clf-todo input:checked+span{color:#92999F;text-decoration:line-through}
.clf-todo li button{border:0;background:none;color:#92999F;font-size:18px;cursor:pointer;opacity:0}.clf-todo li:hover button,.clf-todo li button:focus-visible{opacity:1}
.clf-todo form{display:flex;gap:6px;margin-top:12px}.clf-todo form input{flex:1;min-width:0;padding:9px 10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clf-todo form button{padding:0 14px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}
.clf-todo :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clf-todo,.clf-todo *,.clf-todo::before,.clf-todo::after,.clf-todo *::before,.clf-todo *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-todo]');if(!w)return;var ul=w.querySelector('ul'),f=w.querySelector('form'),inp=f.querySelector('input');
function upd(){var all=ul.querySelectorAll('input').length,d=ul.querySelectorAll('input:checked').length;w.querySelector('.c').textContent=d+'/'+all;w.querySelector('.pg i').style.width=(all?d/all*100:0)+'%';}
ul.addEventListener('change',upd);ul.addEventListener('click',function(e){if(e.target.matches('li button')){e.target.closest('li').remove();upd();inp.focus();}});
f.addEventListener('submit',function(e){e.preventDefault();var t=inp.value.trim();if(!t)return;var li=document.createElement('li');li.innerHTML="<label><input type='checkbox'><span></span></label><button type='button' aria-label='Delete task'>×</button>";li.querySelector('span').textContent=t;ul.appendChild(li);inp.value='';upd();});
upd();
})();`});

R({c:'dashboards', n:'Activity Goal Rings', d:'Three concentric SVG progress rings (Move, Focus, Sleep) that animate to their values, with a legend beside them.', l:'Medium', s:'.clf-rings', p:'center', tags:['rings','goals','svg'],
h:`<div class="clf-rings">
  <svg viewBox="0 0 120 120" role="img" aria-labelledby="clf-rings-t"><title id="clf-rings-t">Move 82%, Focus 64%, Sleep 91%</title>
    <circle class="bg" cx="60" cy="60" r="52"/><circle class="v" pathLength="100" cx="60" cy="60" r="52" style="--c:#B9F36B;--p:82"/>
    <circle class="bg" cx="60" cy="60" r="38"/><circle class="v" pathLength="100" cx="60" cy="60" r="38" style="--c:#A78BFA;--p:64"/>
    <circle class="bg" cx="60" cy="60" r="24"/><circle class="v" pathLength="100" cx="60" cy="60" r="24" style="--c:#5EE7F5;--p:91"/>
  </svg>
  <ul><li style="--c:#B9F36B"><b>Move</b>410 / 500 kcal</li><li style="--c:#A78BFA"><b>Focus</b>3.2 / 5 hrs</li><li style="--c:#5EE7F5"><b>Sleep</b>7.3 / 8 hrs</li></ul>
</div>`,
css:`.clf-rings{display:flex;align-items:center;gap:24px;padding:20px 24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;flex-wrap:wrap;justify-content:center}
.clf-rings svg{width:150px;height:150px;transform:rotate(-90deg)}
.clf-rings circle{fill:none;stroke-width:11;stroke-linecap:round}.clf-rings .bg{stroke:#2B3136}
.clf-rings .v{stroke:var(--c);stroke-dasharray:100;stroke-dashoffset:calc(100 - var(--p));animation:clf-ring 1.2s cubic-bezier(.2,.7,.2,1) both}
.clf-rings ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.clf-rings li{display:grid;padding-left:14px;border-left:3px solid var(--c);color:#92999F;font-size:13px}.clf-rings li b{color:var(--c);font-size:15px}
@keyframes clf-ring{from{stroke-dashoffset:100}}
@media (prefers-reduced-motion:reduce){.clf-rings .v{animation:none}}`,
js:``});

R({c:'dashboards', n:'Billing Overview Card', d:'Current plan, next invoice date and amount, saved card, and a recent invoices list with download links and paid status.', l:'Easy', s:'.clf-bill', p:'center', tags:['billing','invoices','plan'],
h:`<section class="clf-bill">
  <div class="plan"><div><small>Current plan</small><b>Pro · Annual</b></div><a href="#">Change plan</a></div>
  <dl><div><dt>Next invoice</dt><dd>$288.00 on Jan 14, 2027</dd></div><div><dt>Payment method</dt><dd><span class="cc">VISA</span> •••• 4242 <a href="#">Update</a></dd></div></dl>
  <h4>Invoices</h4>
  <ul>
    <li><span>Jan 14, 2026</span><span class="p">Paid</span><b>$288.00</b><a href="#" aria-label="Download invoice for Jan 14, 2026">PDF ↓</a></li>
    <li><span>Jan 14, 2025</span><span class="p">Paid</span><b>$240.00</b><a href="#" aria-label="Download invoice for Jan 14, 2025">PDF ↓</a></li>
    <li><span>Dec 02, 2024</span><span class="p r">Refunded</span><b>$24.00</b><a href="#" aria-label="Download invoice for Dec 2, 2024">PDF ↓</a></li>
  </ul>
</section>`,
css:`.clf-bill{box-sizing:border-box;width:min(480px,100%);padding:20px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-bill .plan{display:flex;justify-content:space-between;align-items:center;padding:16px;border-radius:14px;background:linear-gradient(135deg,rgba(185,243,107,.16),rgba(167,139,250,.16))}
.clf-bill small{display:block;color:#92999F;font-size:12px}.clf-bill .plan b{font:700 20px "Space Grotesk",sans-serif}
.clf-bill a{color:#B9F36B;font-weight:600}.clf-bill a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clf-bill dl{display:grid;gap:10px;margin:16px 0}.clf-bill dl div{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap}.clf-bill dt{color:#92999F}.clf-bill dd{margin:0}
.clf-bill .cc{padding:2px 6px;border-radius:4px;background:#F5F5F0;color:#1A1F71;font:800 10px Inter,sans-serif}
.clf-bill h4{margin:0 0 6px;font:700 14px "Space Grotesk",sans-serif}
.clf-bill ul{list-style:none;margin:0;padding:0}
.clf-bill li{display:grid;grid-template-columns:1fr auto auto auto;gap:14px;align-items:center;padding:10px 0;border-top:1px solid #343A3F}
.clf-bill .p{padding:2px 8px;border-radius:999px;background:rgba(185,243,107,.14);color:#B9F36B;font-size:11px;font-weight:700}.clf-bill .p.r{background:rgba(146,153,159,.15);color:#92999F}`,
js:``});

R({c:'dashboards', n:'Tabbed Notification Center', d:'A notification panel with All / Mentions / Unread tabs, grouped by Today and Earlier, plus "Mark all as read".', l:'Medium', s:'.clf-ntc', p:'center', tags:['notifications','tabs','inbox'],
h:`<section class="clf-ntc" data-ntc>
  <header><h3>Notifications</h3><button type="button" class="all">Mark all as read</button></header>
  <div class="tabs" role="tablist"><button type="button" role="tab" aria-selected="true" data-t="all">All</button><button type="button" role="tab" aria-selected="false" data-t="mention">Mentions</button><button type="button" role="tab" aria-selected="false" data-t="unread">Unread <span class="n"></span></button></div>
  <div class="list" role="tabpanel">
    <h4>Today</h4>
    <article class="u" data-k="mention"><span class="av" style="--c:#A78BFA">LK</span><p><b>Leo</b> mentioned you in <b>Homepage v3</b>: "@Jamie can you check the hero?"<time>5m ago</time></p></article>
    <article class="u" data-k="other"><span class="av" style="--c:#B9F36B">✓</span><p>Your export <b>brand-kit.zip</b> is ready to download.<time>1h ago</time></p></article>
    <h4>Earlier</h4>
    <article data-k="mention"><span class="av" style="--c:#5EE7F5">AN</span><p><b>Ana</b> replied to your comment on <b>Pricing</b>.<time>Yesterday</time></p></article>
    <article data-k="other"><span class="av" style="--c:#F5C76B">$</span><p>Invoice for <b>December</b> was paid.<time>Dec 2</time></p></article>
  </div>
</section>`,
css:`.clf-ntc{box-sizing:border-box;width:min(400px,100%);padding:16px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-ntc header{display:flex;justify-content:space-between;align-items:center}.clf-ntc h3{margin:0;font:700 18px "Space Grotesk",sans-serif}
.clf-ntc .all{border:0;background:none;color:#B9F36B;font:600 12px Inter,sans-serif;cursor:pointer}
.clf-ntc .tabs{display:flex;gap:4px;margin:12px 0;border-bottom:1px solid #343A3F}
.clf-ntc .tabs button{padding:8px 10px;border:0;background:none;color:#92999F;font:600 13px Inter,sans-serif;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px}
.clf-ntc .tabs [aria-selected=true]{color:#F5F5F0;border-color:#B9F36B}
.clf-ntc .n{padding:1px 6px;border-radius:999px;background:#B9F36B;color:#151719;font-size:11px}.clf-ntc .n:empty{display:none}
.clf-ntc h4{margin:10px 0 4px;color:#92999F;font-size:11px;text-transform:uppercase;letter-spacing:.08em}
.clf-ntc article{position:relative;display:flex;gap:10px;padding:10px;border-radius:12px}
.clf-ntc article.u{background:rgba(185,243,107,.05)}.clf-ntc article.u::after{content:"";position:absolute;right:10px;top:16px;width:8px;height:8px;border-radius:50%;background:#B9F36B}
.clf-ntc .av{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--c);color:#151719;font-weight:700;font-size:12px}
.clf-ntc p{margin:0;padding-right:16px;line-height:1.45}.clf-ntc time{display:block;color:#92999F;font-size:12px}
.clf-ntc button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-ntc]');if(!w)return;var t='all',arts=w.querySelectorAll('article');
function draw(){arts.forEach(function(a){a.hidden=t==='mention'?a.dataset.k!=='mention':t==='unread'?!a.classList.contains('u'):false;});
w.querySelectorAll('h4').forEach(function(h){var n=h.nextElementSibling,any=false;while(n&&n.tagName==='ARTICLE'){if(!n.hidden)any=true;n=n.nextElementSibling;}h.hidden=!any;});
var u=w.querySelectorAll('article.u').length;w.querySelector('.n').textContent=u||'';}
w.querySelectorAll('[role=tab]').forEach(function(b){b.addEventListener('click',function(){t=b.dataset.t;w.querySelectorAll('[role=tab]').forEach(function(x){x.setAttribute('aria-selected',x===b)});draw();});});
w.querySelector('.all').addEventListener('click',function(){arts.forEach(function(a){a.classList.remove('u')});draw();});
arts.forEach(function(a){a.addEventListener('click',function(){a.classList.remove('u');draw();})});
draw();
})();`});

R({c:'dashboards', n:'System Status Widget', d:'Service health list with status dots, a 30-day uptime bar per service and an overall "All systems operational" banner.', l:'Medium', s:'.clf-status', p:'center', tags:['status','uptime','monitoring'],
h:`<section class="clf-status" data-status>
  <p class="banner" role="status">● Minor issue on one service</p>
  <ul>
    <li data-u="100"><div><b>Website</b><span class="ok">Operational</span></div><div class="bars" aria-hidden="true"></div><small>100% uptime</small></li>
    <li data-u="99.94"><div><b>API</b><span class="ok">Operational</span></div><div class="bars" aria-hidden="true"></div><small>99.94% uptime</small></li>
    <li data-u="98.2" data-bad="27,28"><div><b>Email delivery</b><span class="deg">Degraded</span></div><div class="bars" aria-hidden="true"></div><small>98.2% uptime</small></li>
    <li data-u="99.99"><div><b>Payments</b><span class="ok">Operational</span></div><div class="bars" aria-hidden="true"></div><small>99.99% uptime</small></li>
  </ul>
</section>`,
css:`.clf-status{box-sizing:border-box;width:min(520px,100%);padding:18px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-status .banner{margin:0 0 14px;padding:12px 14px;border-radius:12px;background:rgba(245,199,107,.12);color:#F5C76B;font-weight:700}
.clf-status ul{list-style:none;margin:0;padding:0;display:grid;gap:14px}
.clf-status li>div:first-child{display:flex;justify-content:space-between;margin-bottom:6px}
.clf-status .ok{color:#B9F36B;font-size:12px;font-weight:700}.clf-status .deg{color:#F5C76B;font-size:12px;font-weight:700}
.clf-status .bars{display:flex;gap:2px;height:26px}.clf-status .bars i{flex:1;border-radius:2px;background:#B9F36B;opacity:.85}
.clf-status .bars i.w{background:#F5C76B}.clf-status .bars i.d{background:#FF7777}
.clf-status small{display:block;margin-top:4px;color:#92999F;font-size:11px;text-align:right}`,
js:`(function(){
var w=document.querySelector('[data-status]');if(!w)return;
w.querySelectorAll('li').forEach(function(li){var bad=(li.dataset.bad||'').split(',').map(Number),b=li.querySelector('.bars');for(var i=0;i<30;i++){var x=document.createElement('i');if(bad.indexOf(i)>-1)x.className=i===bad[0]?'w':'d';x.title=(30-i)+' days ago';b.appendChild(x);}});
if(!w.querySelector('.deg')){var bn=w.querySelector('.banner');bn.textContent='● All systems operational';bn.style.background='rgba(185,243,107,.12)';bn.style.color='#B9F36B';}
})();`});

R({c:'dashboards', n:'Date Range Filter Toolbar', d:'Preset chips (Today, 7D, 30D, QTD, YTD), a compare-to-previous switch and a readable range label for analytics pages.', l:'Easy', s:'.clf-drf', p:'center', tags:['filters','date-range','toolbar'],
h:`<div class="clf-drf" data-drf>
  <div class="chips" role="radiogroup" aria-label="Date range"><button type="button" role="radio" data-d="0" aria-checked="false">Today</button><button type="button" role="radio" data-d="7" aria-checked="false">7D</button><button type="button" role="radio" data-d="30" aria-checked="true">30D</button><button type="button" role="radio" data-d="q" aria-checked="false">QTD</button><button type="button" role="radio" data-d="y" aria-checked="false">YTD</button></div>
  <label class="cmp"><input type="checkbox" role="switch"> Compare to previous period</label>
  <p class="lbl" role="status"></p>
</div>`,
css:`.clf-drf{display:flex;flex-wrap:wrap;align-items:center;gap:14px;padding:12px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-drf .chips{display:flex;padding:3px;border-radius:11px;background:#151719}
.clf-drf .chips button{padding:7px 12px;border:0;border-radius:8px;background:none;color:#92999F;font:700 12px Inter,sans-serif;cursor:pointer}
.clf-drf .chips [aria-checked=true]{background:#2B3136;color:#B9F36B}
.clf-drf .cmp{display:flex;align-items:center;gap:8px;color:#92999F;font-size:13px;cursor:pointer}.clf-drf input{accent-color:#B9F36B;width:16px;height:16px}
.clf-drf .lbl{flex-basis:100%;margin:0;color:#92999F;font-size:13px}.clf-drf .lbl b{color:#F5F5F0}
.clf-drf :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-drf]');if(!w)return;var cur='30',cmp=w.querySelector('input');
function f(d){return d.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'});}
function range(k){var e=new Date(),s=new Date();if(k==='q')s=new Date(e.getFullYear(),Math.floor(e.getMonth()/3)*3,1);else if(k==='y')s=new Date(e.getFullYear(),0,1);else s.setDate(e.getDate()-(+k));return [s,e];}
function draw(){var r=range(cur),days=Math.max(1,Math.round((r[1]-r[0])/864e5)),t='Showing <b>'+f(r[0])+' – '+f(r[1])+'</b>';
if(cmp.checked){var ps=new Date(r[0]);ps.setDate(ps.getDate()-days);t+=' vs <b>'+f(ps)+' – '+f(r[0])+'</b>';}w.querySelector('.lbl').innerHTML=t;}
w.querySelectorAll('[data-d]').forEach(function(b){b.addEventListener('click',function(){cur=b.dataset.d;w.querySelectorAll('[data-d]').forEach(function(x){x.setAttribute('aria-checked',x===b)});draw();});});
cmp.addEventListener('change',draw);draw();
})();`});

R({c:'dashboards', n:'Dashboard Welcome Banner', d:'Greets the user by time of day ("Good morning, Jamie"), shows today\'s date and a row of quick-action buttons.', l:'Easy', s:'.clf-hello', p:'full', tags:['welcome','greeting','quick-actions'],
h:`<section class="clf-hello" data-hello data-name="Jamie">
  <div><p class="d"></p><h2></h2><p class="sub">You have <b>3 tasks</b> due today and <b>2 new</b> comments.</p></div>
  <div class="acts"><a href="#">＋ New page</a><a href="#">⤒ Import</a><a href="#">✦ Ask AI</a></div>
</section>`,
css:`.clf-hello{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;max-width:1000px;margin:0 auto;padding:32px;box-sizing:border-box;border-radius:24px;background:radial-gradient(circle at 90% 0,rgba(167,139,250,.3),transparent 50%),radial-gradient(circle at 0 100%,rgba(185,243,107,.18),transparent 50%),#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-hello .d{margin:0;color:#92999F;font-weight:600}.clf-hello h2{margin:4px 0 6px;font:700 clamp(26px,4vw,36px)/1.15 "Space Grotesk",sans-serif}
.clf-hello .sub{margin:0;color:#C9CED2}.clf-hello .sub b{color:#B9F36B}
.clf-hello .acts{display:flex;gap:8px;flex-wrap:wrap}
.clf-hello .acts a{padding:10px 14px;border-radius:12px;background:rgba(21,23,25,.6);border:1px solid #343A3F;color:#F5F5F0;font-weight:600;text-decoration:none;transition:border-color .2s}
.clf-hello .acts a:first-child{background:#B9F36B;color:#151719;border-color:#B9F36B}
.clf-hello .acts a:hover{border-color:#B9F36B}.clf-hello a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clf-hello,.clf-hello *,.clf-hello::before,.clf-hello::after,.clf-hello *::before,.clf-hello *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-hello]');if(!w)return;var n=new Date(),h=n.getHours();
w.querySelector('h2').textContent=(h<5?'Working late':h<12?'Good morning':h<18?'Good afternoon':'Good evening')+', '+(w.dataset.name||'there')+(h<5?' 🌙':h<12?' ☀️':h<18?' 👋':' 🌆');
w.querySelector('.d').textContent=n.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
})();`});

R({c:'dashboards', n:'API Keys Manager', d:'A list of API keys with masked values, reveal/hide, copy and revoke actions, plus a "Create key" button that adds a new one.', l:'Advanced', s:'.clf-keys', p:'center', tags:['api-keys','developer','copy'],
h:`<section class="clf-keys" data-keys>
  <header><h3>API keys</h3><button type="button" class="new">+ Create key</button></header>
  <ul></ul>
  <p class="st" role="status"></p>
</section>`,
css:`.clf-keys{box-sizing:border-box;width:min(540px,100%);padding:18px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-keys header{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.clf-keys h3{margin:0;font:700 18px "Space Grotesk",sans-serif}
.clf-keys .new{padding:8px 12px;border:0;border-radius:9px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}
.clf-keys ul{list-style:none;margin:0;padding:0}
.clf-keys li{display:grid;grid-template-columns:1fr auto;gap:6px 10px;padding:12px 0;border-top:1px solid #343A3F;animation:clf-k .3s ease}
.clf-keys li b{font-weight:600}.clf-keys li small{color:#92999F;font-size:12px}
.clf-keys code{grid-column:1/-1;display:block;padding:8px 10px;border-radius:8px;background:#151719;color:#B9F36B;font:13px "JetBrains Mono",monospace;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.clf-keys .a{grid-row:1;grid-column:2;display:flex;gap:4px}
.clf-keys .a button{padding:5px 9px;border-radius:7px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:600 12px Inter,sans-serif;cursor:pointer}.clf-keys .a .rv{color:#FF7777}
.clf-keys .st{margin:8px 0 0;color:#B9F36B;font-size:13px;min-height:1em}
.clf-keys button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-k{from{opacity:0;background:rgba(185,243,107,.1)}}
@media (prefers-reduced-motion:reduce){.clf-keys li{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-keys]');if(!w)return;var ul=w.querySelector('ul'),st=w.querySelector('.st'),n=0;
function rand(){var c='abcdefghijklmnopqrstuvwxyz0123456789',s='';for(var i=0;i<32;i++)s+=c[Math.floor(Math.random()*c.length)];return 'ck_live_'+s;}
function mask(k){return k.slice(0,12)+'••••••••••••'+k.slice(-4);}
function add(name,when){var k=rand(),li=document.createElement('li'),shown=false;
li.innerHTML="<div><b></b><small></small></div><div class='a'><button type='button' class='sh'>Reveal</button><button type='button' class='cp'>Copy</button><button type='button' class='rv'>Revoke</button></div><code></code>";
li.querySelector('b').textContent=name;li.querySelector('small').textContent='Created '+when;var code=li.querySelector('code');code.textContent=mask(k);
li.querySelector('.sh').addEventListener('click',function(e){shown=!shown;code.textContent=shown?k:mask(k);e.target.textContent=shown?'Hide':'Reveal';});
li.querySelector('.cp').addEventListener('click',function(){if(navigator.clipboard)navigator.clipboard.writeText(k);st.textContent='Copied '+name+' to clipboard.';});
li.querySelector('.rv').addEventListener('click',function(){li.remove();st.textContent=name+' revoked.';w.querySelector('.new').focus();});ul.prepend(li);}
add('Production server','Nov 2, 2026');add('Staging','Oct 18, 2026');
w.querySelector('.new').addEventListener('click',function(){add('New key '+(++n),'just now');st.textContent='New key created. Copy it now; you will not see it again in full.';});
})();`});

/* ================= AUTHENTICATION ================= */
R({c:'auth', n:'Social Login Buttons', d:'Continue with Google, Apple, GitHub and Microsoft buttons with simple monochrome marks, plus an email divider.', l:'Easy', s:'.clf-social', p:'center', tags:['social','oauth','sso'],
h:`<div class="clf-social">
  <h3>Create your account</h3>
  <a href="#" class="b"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.4 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z"/></svg>Continue with Google</a>
  <a href="#" class="b"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.8 1.3 10.3.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.2zM13.9 5c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z"/></svg>Continue with Apple</a>
  <a href="#" class="b"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/></svg>Continue with GitHub</a>
  <a href="#" class="b"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#F25022" d="M3 3h8.5v8.5H3z"/><path fill="#7FBA00" d="M12.5 3H21v8.5h-8.5z"/><path fill="#00A4EF" d="M3 12.5h8.5V21H3z"/><path fill="#FFB900" d="M12.5 12.5H21V21h-8.5z"/></svg>Continue with Microsoft</a>
  <div class="or"><span>or</span></div>
  <a href="#" class="b em">Continue with email</a>
  <p class="tos">By continuing you agree to our <a href="#">Terms</a> and <a href="#">Privacy Policy</a>.</p>
</div>`,
css:`.clf-social{box-sizing:border-box;display:grid;gap:10px;width:min(360px,100%);padding:24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clf-social h3{margin:0 0 8px;font:700 22px "Space Grotesk",sans-serif}
.clf-social .b{display:flex;align-items:center;justify-content:center;gap:10px;padding:12px;border-radius:12px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font-weight:600;text-decoration:none;transition:border-color .2s,background .2s}
.clf-social .b:hover{border-color:#92999F;background:#1B1E21}.clf-social .b svg{width:20px;height:20px}
.clf-social .em{background:#B9F36B;color:#151719;border-color:#B9F36B}.clf-social .em:hover{background:#C8F78A}
.clf-social .or{display:flex;align-items:center;gap:10px;color:#92999F;font-size:12px}.clf-social .or::before,.clf-social .or::after{content:"";flex:1;height:1px;background:#343A3F}
.clf-social .tos{margin:6px 0 0;color:#92999F;font-size:12px}.clf-social .tos a{color:#F5F5F0}
.clf-social a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clf-social,.clf-social *,.clf-social::before,.clf-social::after,.clf-social *::before,.clf-social *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

R({c:'auth', n:'Split-Screen Login Page', d:'A full-page login: brand panel with a quote on one side, a clean sign-in form on the other. Stacks on mobile.', l:'Medium', s:'.clf-split', p:'full', tags:['login','split','page'],
h:`<section class="clf-split">
  <aside><b class="logo">◆ Codely</b><blockquote>"We rebuilt our whole funnel in a weekend. The components just work."<cite>Dana Lee · Founder, Brightloop</cite></blockquote></aside>
  <form data-split novalidate>
    <h1>Welcome back</h1><p class="sub">Log in to your workspace</p>
    <label>Email<input type="email" autocomplete="email" required placeholder="you@company.com"></label>
    <label><span class="row">Password<a href="#">Forgot?</a></span><input type="password" autocomplete="current-password" required minlength="8" placeholder="••••••••"></label>
    <p class="err" role="alert"></p>
    <button type="submit">Log in</button>
    <p class="alt">New here? <a href="#">Create an account</a></p>
  </form>
</section>`,
css:`.clf-split{display:grid;grid-template-columns:1fr 1fr;min-height:540px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;background:#151719}
.clf-split aside{display:flex;flex-direction:column;justify-content:space-between;padding:40px;background:radial-gradient(circle at 20% 20%,rgba(185,243,107,.35),transparent 50%),radial-gradient(circle at 80% 80%,rgba(167,139,250,.4),transparent 55%),#22272B}
.clf-split .logo{font:700 20px "Space Grotesk",sans-serif;color:#B9F36B}
.clf-split blockquote{margin:0;font:600 22px/1.4 "Space Grotesk",sans-serif}.clf-split cite{display:block;margin-top:14px;color:#C9CED2;font:500 14px Inter,sans-serif;font-style:normal}
.clf-split form{display:grid;align-content:center;gap:14px;width:min(360px,100%);margin:0 auto;padding:40px 20px;box-sizing:border-box}
.clf-split h1{margin:0;font:700 30px "Space Grotesk",sans-serif}.clf-split .sub{margin:-8px 0 8px;color:#92999F}
.clf-split label{display:grid;gap:6px;font-weight:600}.clf-split .row{display:flex;justify-content:space-between}.clf-split .row a{color:#B9F36B;font-weight:500;font-size:13px}
.clf-split input{padding:12px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit}
.clf-split input[aria-invalid=true]{border-color:#FF7777}
.clf-split .err{margin:0;color:#FF7777;font-size:13px;min-height:1em}
.clf-split button{padding:13px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}
.clf-split .alt{margin:0;color:#92999F;text-align:center}.clf-split .alt a{color:#F5F5F0;font-weight:600}
.clf-split :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:720px){.clf-split{grid-template-columns:1fr}.clf-split aside{padding:24px;gap:20px}.clf-split blockquote{font-size:17px}}`,
js:`(function(){
var f=document.querySelector('[data-split]');if(!f)return;var err=f.querySelector('.err');
f.addEventListener('submit',function(e){e.preventDefault();var bad=null;f.querySelectorAll('input').forEach(function(i){var v=i.checkValidity();i.setAttribute('aria-invalid',!v);if(!v&&!bad)bad=i;});
if(bad){err.textContent=bad.type==='email'?'Enter a valid email address.':'Password must be at least 8 characters.';bad.focus();return;}err.textContent='';f.querySelector('button').textContent='Logging in…';});
})();`});

R({c:'auth', n:'Multi-Step Signup Flow', d:'A 3-step sign-up (Account → Profile → Plan) with a progress indicator, per-step validation, Back button and a done screen.', l:'Advanced', s:'.clf-msu', p:'center', tags:['signup','wizard','steps'],
h:`<form class="clf-msu" data-msu novalidate>
  <ol class="steps"><li aria-current="step">Account</li><li>Profile</li><li>Plan</li></ol>
  <fieldset data-s="0"><legend>Create your account</legend><label>Work email<input type="email" required autocomplete="email"></label><label>Password<input type="password" required minlength="8" autocomplete="new-password"></label></fieldset>
  <fieldset data-s="1" hidden><legend>Tell us about you</legend><label>Full name<input required autocomplete="name"></label><label>Company<input autocomplete="organization"></label></fieldset>
  <fieldset data-s="2" hidden><legend>Choose a plan</legend><label class="pl"><input type="radio" name="clf-msu-p" checked> Free · $0</label><label class="pl"><input type="radio" name="clf-msu-p"> Pro · $12/mo</label></fieldset>
  <div class="done" hidden><b>🎉 You're all set!</b><p>Check your inbox to verify your email.</p></div>
  <p class="err" role="alert"></p>
  <div class="nav"><button type="button" class="back" hidden>Back</button><button type="submit" class="go">Continue</button></div>
</form>`,
css:`.clf-msu{box-sizing:border-box;width:min(400px,100%);padding:24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-msu .steps{display:flex;list-style:none;margin:0 0 20px;padding:0;gap:6px;counter-reset:s}
.clf-msu .steps li{flex:1;padding-top:10px;border-top:3px solid #343A3F;color:#92999F;font-size:12px;font-weight:700;counter-increment:s}
.clf-msu .steps li::before{content:counter(s) ". "}
.clf-msu .steps .done{border-color:#B9F36B;color:#F5F5F0}.clf-msu .steps [aria-current]{border-color:#A78BFA;color:#F5F5F0}
.clf-msu fieldset{border:0;padding:0;margin:0;display:grid;gap:12px;animation:clf-st .3s ease}
.clf-msu legend{margin-bottom:12px;font:700 20px "Space Grotesk",sans-serif}
.clf-msu label{display:grid;gap:6px;font-weight:600}
.clf-msu input:not([type=radio]){padding:11px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clf-msu input[aria-invalid=true]{border-color:#FF7777}
.clf-msu .pl{display:flex;align-items:center;gap:10px;padding:14px;border-radius:12px;border:1px solid #343A3F;cursor:pointer}.clf-msu .pl input{accent-color:#B9F36B}
.clf-msu .pl:has(input:checked){border-color:#B9F36B}
.clf-msu .done{text-align:center;padding:20px 0}.clf-msu .done b{font:700 22px "Space Grotesk",sans-serif}.clf-msu .done p{color:#92999F}
.clf-msu .err{color:#FF7777;font-size:13px;min-height:1em;margin:10px 0}
.clf-msu .nav{display:flex;gap:8px}.clf-msu .nav button{flex:1;padding:12px;border-radius:10px;border:0;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-msu .go{background:#B9F36B;color:#151719}.clf-msu .back{background:#2B3136;color:#F5F5F0}
.clf-msu :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-st{from{opacity:0;transform:translateX(10px)}}
@media (prefers-reduced-motion:reduce){.clf-msu fieldset{animation:none}}`,
js:`(function(){
var f=document.querySelector('[data-msu]');if(!f)return;var s=0,fs=f.querySelectorAll('fieldset'),li=f.querySelectorAll('.steps li'),err=f.querySelector('.err'),back=f.querySelector('.back'),go=f.querySelector('.go');
function show(){fs.forEach(function(x,i){x.hidden=i!==s});li.forEach(function(x,i){x.className=i<s?'done':'';if(i===s)x.setAttribute('aria-current','step');else x.removeAttribute('aria-current');});back.hidden=s===0;go.textContent=s===2?'Create account':'Continue';err.textContent='';var first=fs[s].querySelector('input');if(first)first.focus();}
f.addEventListener('submit',function(e){e.preventDefault();var bad=null;fs[s].querySelectorAll('input').forEach(function(i){var ok=i.checkValidity();i.setAttribute('aria-invalid',!ok);if(!ok&&!bad)bad=i;});
if(bad){err.textContent='Please fix the highlighted field: '+bad.parentNode.firstChild.textContent.trim()+'.';bad.focus();return;}
if(s<2){s++;show();}else{fs[2].hidden=true;f.querySelector('.done').hidden=false;f.querySelector('.nav').hidden=true;li.forEach(function(x){x.className='done';x.removeAttribute('aria-current')});}});
back.addEventListener('click',function(){s--;show();});
})();`});

R({c:'auth', n:'Forgot Password Request', d:'Enter your email to get a reset link; the card swaps to a "Check your email" state with a resend cooldown timer.', l:'Easy', s:'.clf-forgot', p:'center', tags:['password-reset','email','cooldown'],
h:`<div class="clf-forgot" data-forgot>
  <form><span class="ic" aria-hidden="true">🔑</span><h3>Forgot your password?</h3><p>Enter the email you signed up with and we'll send a reset link.</p>
    <label for="clf-fg-e">Email</label><input id="clf-fg-e" type="email" required autocomplete="email" placeholder="you@company.com"><button type="submit">Send reset link</button><a href="#">← Back to log in</a></form>
  <div class="sent" hidden><span class="ic" aria-hidden="true">📬</span><h3>Check your email</h3><p>We sent a link to <b class="to"></b>. It expires in 30 minutes.</p><button type="button" class="re" disabled>Resend in 30s</button><a href="#">← Back to log in</a></div>
</div>`,
css:`.clf-forgot{box-sizing:border-box;width:min(380px,100%);padding:28px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clf-forgot form,.clf-forgot .sent{display:grid;gap:10px}
.clf-forgot .ic{display:grid;place-items:center;width:56px;height:56px;margin:0 auto;border-radius:16px;background:#2B3136;font-size:26px}
.clf-forgot h3{margin:6px 0 0;font:700 22px "Space Grotesk",sans-serif}.clf-forgot p{margin:0 0 6px;color:#92999F;line-height:1.5}.clf-forgot .to{color:#F5F5F0}
.clf-forgot label{text-align:left;font-weight:600}
.clf-forgot input{padding:12px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clf-forgot button{padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-forgot .re{background:#2B3136;color:#F5F5F0}.clf-forgot button:disabled{opacity:.55;cursor:not-allowed}
.clf-forgot a{color:#92999F;font-size:13px}
.clf-forgot :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clf-forgot,.clf-forgot *,.clf-forgot::before,.clf-forgot::after,.clf-forgot *::before,.clf-forgot *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-forgot]');if(!w)return;var f=w.querySelector('form'),s=w.querySelector('.sent'),re=w.querySelector('.re'),t;
function cool(){var n=30;re.disabled=true;clearInterval(t);t=setInterval(function(){n--;re.textContent='Resend in '+n+'s';if(n<=0){clearInterval(t);re.disabled=false;re.textContent='Resend email';}},1000);re.textContent='Resend in 30s';}
f.addEventListener('submit',function(e){e.preventDefault();var i=f.querySelector('input');if(!i.checkValidity()){i.reportValidity();return;}w.querySelector('.to').textContent=i.value;f.hidden=true;s.hidden=false;s.querySelector('h3').setAttribute('tabindex','-1');s.querySelector('h3').focus();cool();});
re.addEventListener('click',cool);
})();`});

R({c:'auth', n:'Set New Password Form', d:'New and confirm password fields with a live requirements checklist and match check; the submit button unlocks when all pass.', l:'Medium', s:'.clf-newpw', p:'center', tags:['password','validation','checklist'],
h:`<form class="clf-newpw" data-newpw>
  <h3>Set a new password</h3>
  <label>New password<input type="password" class="a" autocomplete="new-password" aria-describedby="clf-npw-r"></label>
  <ul id="clf-npw-r" aria-live="polite"><li data-r="len">At least 10 characters</li><li data-r="up">One uppercase letter</li><li data-r="num">One number</li><li data-r="sym">One symbol</li></ul>
  <label>Confirm password<input type="password" class="b" autocomplete="new-password"></label>
  <p class="m" aria-live="polite"></p>
  <button type="submit" disabled>Update password</button>
</form>`,
css:`.clf-newpw{box-sizing:border-box;display:grid;gap:12px;width:min(380px,100%);padding:24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-newpw h3{margin:0;font:700 20px "Space Grotesk",sans-serif}
.clf-newpw label{display:grid;gap:6px;font-weight:600}
.clf-newpw input{padding:11px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clf-newpw ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:6px}
.clf-newpw li{display:flex;align-items:center;gap:6px;color:#92999F;font-size:12px}
.clf-newpw li::before{content:"○";color:#4A5257}.clf-newpw li.ok{color:#F5F5F0}.clf-newpw li.ok::before{content:"✓";color:#B9F36B;font-weight:800}
.clf-newpw .m{margin:0;font-size:13px;min-height:1em}.clf-newpw .m.ok{color:#B9F36B}.clf-newpw .m.no{color:#FF7777}
.clf-newpw button{padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-newpw button:disabled{opacity:.4;cursor:not-allowed}
.clf-newpw :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var f=document.querySelector('[data-newpw]');if(!f)return;var a=f.querySelector('.a'),b=f.querySelector('.b'),m=f.querySelector('.m');
var R={len:function(v){return v.length>=10},up:function(v){return /[A-Z]/.test(v)},num:function(v){return /[0-9]/.test(v)},sym:function(v){return /[^A-Za-z0-9]/.test(v)}};
function chk(){var all=true;f.querySelectorAll('li').forEach(function(li){var ok=R[li.dataset.r](a.value);li.classList.toggle('ok',ok);if(!ok)all=false;});
var match=b.value&&a.value===b.value;m.className='m '+(b.value?(match?'ok':'no'):'');m.textContent=b.value?(match?'✓ Passwords match':'Passwords do not match'):'';f.querySelector('button').disabled=!(all&&match);}
a.addEventListener('input',chk);b.addEventListener('input',chk);
f.addEventListener('submit',function(e){e.preventDefault();m.className='m ok';m.textContent='✓ Password updated. You can now log in.';});
})();`});

R({c:'auth', n:'Phone Verification with SMS Code', d:'Step 1: pick a country code and enter a phone number. Step 2: type or paste the 6-digit SMS code, with a resend timer.', l:'Advanced', s:'.clf-phone', p:'center', tags:['otp','sms','phone'],
h:`<div class="clf-phone" data-phone>
  <form class="s1"><h3>Verify your phone</h3><p>We'll text you a 6-digit code.</p>
    <div class="row"><label for="clf-ph-cc" class="sr">Country code</label><select id="clf-ph-cc"><option>🇺🇸 +1</option><option>🇬🇧 +44</option><option selected>🇵🇭 +63</option><option>🇦🇺 +61</option></select>
    <label for="clf-ph-n" class="sr">Phone number</label><input id="clf-ph-n" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="917 123 4567" required></div>
    <button type="submit">Send code</button></form>
  <form class="s2" hidden><h3>Enter the code</h3><p>Sent to <b class="to"></b> · <button type="button" class="chg">Change</button></p>
    <div class="otp" role="group" aria-label="6-digit code"></div>
    <p class="msg" role="status"></p><button type="button" class="re" disabled>Resend in 30s</button></form>
</div>`,
css:`.clf-phone{box-sizing:border-box;width:min(380px,100%);padding:24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clf-phone .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clf-phone form{display:grid;gap:12px}.clf-phone h3{margin:0;font:700 20px "Space Grotesk",sans-serif}.clf-phone p{margin:0;color:#92999F}.clf-phone .to{color:#F5F5F0}
.clf-phone .row{display:flex;gap:6px}
.clf-phone select,.clf-phone input[type=tel]{padding:12px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clf-phone input[type=tel]{flex:1;min-width:0}
.clf-phone button{padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-phone .chg{padding:0;background:none;color:#B9F36B;font:600 14px Inter,sans-serif;text-decoration:underline}
.clf-phone .otp{display:flex;justify-content:center;gap:6px}
.clf-phone .otp input{width:44px;height:52px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:700 22px "JetBrains Mono",monospace;text-align:center}
.clf-phone .otp input:focus{border-color:#B9F36B;outline:none;box-shadow:0 0 0 3px rgba(185,243,107,.2)}
.clf-phone .otp.ok input{border-color:#B9F36B;color:#B9F36B}
.clf-phone .re{background:#2B3136;color:#F5F5F0}.clf-phone button:disabled{opacity:.5;cursor:not-allowed}
.clf-phone .msg{min-height:1em;color:#B9F36B}
.clf-phone button:focus-visible,.clf-phone select:focus-visible,.clf-phone input[type=tel]:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clf-phone,.clf-phone *,.clf-phone::before,.clf-phone::after,.clf-phone *::before,.clf-phone *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-phone]');if(!w)return;var s1=w.querySelector('.s1'),s2=w.querySelector('.s2'),otp=w.querySelector('.otp'),re=w.querySelector('.re'),msg=w.querySelector('.msg'),t;
for(var i=0;i<6;i++){var x=document.createElement('input');x.inputMode='numeric';x.maxLength=1;x.autocomplete=i?'off':'one-time-code';x.setAttribute('aria-label','Digit '+(i+1));otp.appendChild(x);}var ins=otp.querySelectorAll('input');
function cool(){var n=30;re.disabled=true;clearInterval(t);t=setInterval(function(){n--;re.textContent='Resend in '+n+'s';if(n<=0){clearInterval(t);re.disabled=false;re.textContent='Resend code';}},1000);}
function check(){var v=Array.prototype.map.call(ins,function(i){return i.value}).join('');if(v.length===6){otp.classList.add('ok');msg.textContent='✓ Phone verified';}else{otp.classList.remove('ok');msg.textContent='';}}
ins.forEach(function(inp,i){inp.addEventListener('input',function(){inp.value=inp.value.replace(/[^0-9]/g,'');if(inp.value&&i<5)ins[i+1].focus();check();});
inp.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!inp.value&&i>0)ins[i-1].focus();});
inp.addEventListener('paste',function(e){var d=(e.clipboardData.getData('text')||'').replace(/[^0-9]/g,'').slice(0,6);if(!d)return;e.preventDefault();d.split('').forEach(function(c,k){ins[k].value=c});ins[Math.min(d.length,5)].focus();check();});});
s1.addEventListener('submit',function(e){e.preventDefault();var n=s1.querySelector('input');if(!n.value.trim())return n.focus();w.querySelector('.to').textContent=s1.querySelector('select').value.split(' ')[1]+' '+n.value;s1.hidden=true;s2.hidden=false;ins[0].focus();cool();});
w.querySelector('.chg').addEventListener('click',function(){s2.hidden=true;s1.hidden=false;s1.querySelector('input').focus();});
re.addEventListener('click',function(){cool();msg.textContent='New code sent.';});
})();`});

R({c:'auth', n:'Session Expired Screen', d:'A friendly "You\'ve been signed out" card with lock icon, reason text, a re-login password prompt and a switch-account link.', l:'Easy', s:'.clf-expired', p:'center', tags:['session','lock','re-auth'],
h:`<div class="clf-expired">
  <div class="lock" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15" r="1.4"/></svg></div>
  <h3>Your session timed out</h3>
  <p>For your security we sign you out after 30 minutes of inactivity. Your work was saved.</p>
  <div class="who"><span class="av" aria-hidden="true">JR</span><div><b>Jamie Rivera</b><small>jamie@studio.co</small></div></div>
  <form><label for="clf-exp-p" class="sr">Password</label><input id="clf-exp-p" type="password" placeholder="Enter your password" autocomplete="current-password"><button type="submit">Continue</button></form>
  <a href="#">Not you? Switch account</a>
</div>`,
css:`.clf-expired{box-sizing:border-box;width:min(380px,100%);padding:28px;border-radius:22px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clf-expired .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clf-expired .lock{display:grid;place-items:center;width:64px;height:64px;margin:0 auto 12px;border-radius:50%;background:rgba(245,199,107,.12)}
.clf-expired svg{width:30px;height:30px;fill:none;stroke:#F5C76B;stroke-width:1.8;stroke-linecap:round;animation:clf-sh 3s ease-in-out infinite;transform-origin:50% 30%}
.clf-expired h3{margin:0 0 6px;font:700 20px "Space Grotesk",sans-serif}.clf-expired p{margin:0 0 16px;color:#92999F;line-height:1.5}
.clf-expired .who{display:flex;align-items:center;gap:10px;padding:10px;border-radius:12px;background:#151719;text-align:left;margin-bottom:10px}
.clf-expired .av{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#A78BFA;color:#151719;font-weight:700;font-size:12px}.clf-expired small{display:block;color:#92999F}
.clf-expired form{display:flex;gap:6px;margin-bottom:12px}
.clf-expired input{flex:1;min-width:0;padding:11px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clf-expired button{padding:0 16px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-expired a{color:#92999F;font-size:13px}.clf-expired :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-sh{0%,85%,100%{transform:rotate(0)}88%{transform:rotate(-10deg)}92%{transform:rotate(10deg)}96%{transform:rotate(-6deg)}}
@media (prefers-reduced-motion:reduce){.clf-expired svg{animation:none}}`,
js:``});

R({c:'auth', n:'Passkey Sign-In Prompt', d:'A modern passwordless prompt: "Sign in with a passkey" with fingerprint animation, falls back to email if passkeys are unsupported.', l:'Medium', s:'.clf-passkey', p:'center', tags:['passkey','webauthn','passwordless'],
h:`<div class="clf-passkey" data-passkey>
  <div class="fp" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M14 20a10 10 0 0 1 20 0v4M19 22a5 5 0 0 1 10 0v6c0 4-2 8-5 10M24 24v6c0 3-1 6-3 8M10 26v-4a14 14 0 0 1 22-11.5M38 22v6c0 6-3 11-7 14M15 30c0 4-1 7-3 9"/></svg><span class="scan"></span></div>
  <h3>Sign in with a passkey</h3>
  <p>Use your fingerprint, face or screen lock. No password needed.</p>
  <button type="button" class="go">Use passkey</button>
  <p class="st" role="status"></p>
  <a href="#">Use email instead</a>
</div>`,
css:`.clf-passkey{box-sizing:border-box;width:min(360px,100%);padding:28px;border-radius:22px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clf-passkey .fp{position:relative;width:84px;height:84px;margin:0 auto 14px;border-radius:24px;background:#151719;border:1px solid #343A3F;overflow:hidden}
.clf-passkey svg{width:100%;height:100%;padding:14px;box-sizing:border-box;fill:none;stroke:#B9F36B;stroke-width:2;stroke-linecap:round}
.clf-passkey .scan{position:absolute;left:0;right:0;height:3px;top:0;background:#B9F36B;box-shadow:0 0 14px #B9F36B;opacity:0}
.clf-passkey.busy .scan{opacity:1;animation:clf-scan 1.2s ease-in-out infinite alternate}
.clf-passkey h3{margin:0 0 6px;font:700 20px "Space Grotesk",sans-serif}.clf-passkey p{margin:0 0 16px;color:#92999F;line-height:1.5}
.clf-passkey .go{width:100%;padding:13px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-passkey .st{margin:10px 0;min-height:1em;font-size:13px}
.clf-passkey a{color:#92999F;font-size:13px}.clf-passkey :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-scan{to{top:calc(100% - 3px)}}
@media (prefers-reduced-motion:reduce){.clf-passkey.busy .scan{animation:none;top:50%}}`,
js:`(function(){
var w=document.querySelector('[data-passkey]');if(!w)return;var st=w.querySelector('.st'),go=w.querySelector('.go');
go.addEventListener('click',function(){if(!window.PublicKeyCredential){st.style.color='#F5C76B';st.textContent='Passkeys are not supported in this browser. Use email instead.';return;}
/* Demo only: call navigator.credentials.get({publicKey: optionsFromYourServer}) here. */
w.classList.add('busy');go.disabled=true;st.style.color='#92999F';st.textContent='Waiting for your device…';
setTimeout(function(){w.classList.remove('busy');go.disabled=false;st.style.color='#B9F36B';st.textContent='✓ Signed in';},1800);});
})();`});

R({c:'auth', n:'Human Verification Checkbox', d:'A friendly "I\'m human" checkbox that spins, then shows a green check. A UI shell to wrap your real bot-protection service.', l:'Easy', s:'.clf-human', p:'center', tags:['captcha','verification','checkbox'],
h:`<div class="clf-human" data-human>
  <button type="button" role="checkbox" aria-checked="false" class="bx"><span class="sp" aria-hidden="true"></span></button>
  <span class="lb">I'm a human</span>
  <span class="br" aria-hidden="true">🛡️<small>Protected</small></span>
</div>`,
css:`.clf-human{display:flex;align-items:center;gap:14px;width:300px;max-width:100%;box-sizing:border-box;padding:14px 16px;border-radius:12px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-human .bx{position:relative;width:28px;height:28px;border-radius:7px;border:2px solid #4A5257;background:#151719;cursor:pointer;transition:border-color .2s,background .2s}
.clf-human .bx:hover{border-color:#B9F36B}.clf-human .bx:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clf-human .busy{border-color:transparent;background:none}
.clf-human .busy .sp{position:absolute;inset:-2px;border-radius:50%;border:3px solid #343A3F;border-top-color:#B9F36B;animation:clf-spin .7s linear infinite}
.clf-human [aria-checked=true]{border-color:#B9F36B;background:#B9F36B}
.clf-human [aria-checked=true]::after{content:"";position:absolute;left:7px;top:2px;width:7px;height:13px;border:solid #151719;border-width:0 3px 3px 0;transform:rotate(45deg)}
.clf-human .lb{flex:1;font-weight:600}
.clf-human .br{display:grid;justify-items:center;font-size:18px}.clf-human small{color:#92999F;font-size:9px}
@keyframes clf-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.clf-human .busy .sp{animation-duration:2s}}`,
js:`(function(){
var w=document.querySelector('[data-human]');if(!w)return;var b=w.querySelector('.bx');b.setAttribute('aria-label',"I'm a human");
b.addEventListener('click',function(){if(b.getAttribute('aria-checked')==='true'||b.classList.contains('busy'))return;b.classList.add('busy');b.setAttribute('aria-busy','true');
/* Replace this timeout with your bot-protection provider's verify call. */
setTimeout(function(){b.classList.remove('busy');b.removeAttribute('aria-busy');b.setAttribute('aria-checked','true');},1200);});
})();`});

R({c:'auth', n:'Login and Register Tabs Card', d:'One card with Log in / Sign up tabs that slide an underline and swap forms; tabs follow the ARIA tabs pattern with arrow keys.', l:'Medium', s:'.clf-lrtabs', p:'center', tags:['tabs','login','signup'],
h:`<div class="clf-lrtabs" data-lrtabs>
  <div class="tl" role="tablist" aria-label="Account"><button type="button" role="tab" id="clf-lr-t1" aria-controls="clf-lr-p1" aria-selected="true">Log in</button><button type="button" role="tab" id="clf-lr-t2" aria-controls="clf-lr-p2" aria-selected="false" tabindex="-1">Sign up</button><i></i></div>
  <form id="clf-lr-p1" role="tabpanel" aria-labelledby="clf-lr-t1"><label>Email<input type="email" autocomplete="email"></label><label>Password<input type="password" autocomplete="current-password"></label><button type="submit">Log in</button></form>
  <form id="clf-lr-p2" role="tabpanel" aria-labelledby="clf-lr-t2" hidden><label>Name<input autocomplete="name"></label><label>Email<input type="email" autocomplete="email"></label><label>Password<input type="password" autocomplete="new-password"></label><button type="submit">Create account</button></form>
</div>`,
css:`.clf-lrtabs{box-sizing:border-box;width:min(360px,100%);padding:20px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-lrtabs .tl{position:relative;display:grid;grid-template-columns:1fr 1fr;margin-bottom:18px;border-bottom:1px solid #343A3F}
.clf-lrtabs [role=tab]{padding:12px;border:0;background:none;color:#92999F;font:700 15px Inter,sans-serif;cursor:pointer}.clf-lrtabs [aria-selected=true]{color:#F5F5F0}
.clf-lrtabs .tl i{position:absolute;left:0;bottom:-1px;width:50%;height:2px;background:#B9F36B;transition:transform .25s cubic-bezier(.2,.7,.2,1)}
.clf-lrtabs .tl.r i{transform:translateX(100%)}
.clf-lrtabs form{display:grid;gap:12px;animation:clf-tf .25s ease}
.clf-lrtabs label{display:grid;gap:6px;font-weight:600}
.clf-lrtabs input{padding:11px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.clf-lrtabs form button{margin-top:4px;padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clf-lrtabs :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-tf{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.clf-lrtabs .tl i{transition:none}.clf-lrtabs form{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-lrtabs]');if(!w)return;var tabs=w.querySelectorAll('[role=tab]'),tl=w.querySelector('.tl');
function sel(i,f){tabs.forEach(function(t,k){var on=k===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;});tl.classList.toggle('r',i===1);if(f)tabs[i].focus();}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();sel(1-i,true);}});});
w.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('button').textContent='✓ Done';});});
})();`});

R({c:'auth', n:'Verify Your Email Screen', d:'A post-signup "Check your inbox" screen with Open Gmail / Outlook buttons, a resend link with cooldown and a change-email option.', l:'Easy', s:'.clf-verify', p:'center', tags:['verification','email','onboarding'],
h:`<div class="clf-verify" data-verify>
  <div class="env" aria-hidden="true"><span>✉</span></div>
  <h3>Verify your email</h3>
  <p>We sent a confirmation link to <b>jamie@studio.co</b>. Click it to activate your account.</p>
  <div class="apps"><a href="https://mail.google.com/" target="_blank" rel="noopener">Open Gmail</a><a href="https://outlook.live.com/" target="_blank" rel="noopener">Open Outlook</a></div>
  <p class="small">Didn't get it? Check spam, or <button type="button" class="re">resend the email</button>.</p>
  <p class="st" role="status"></p>
  <a href="#" class="chg">Use a different email</a>
</div>`,
css:`.clf-verify{box-sizing:border-box;width:min(400px,100%);padding:30px;border-radius:22px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clf-verify .env{display:grid;place-items:center;width:72px;height:72px;margin:0 auto 14px;border-radius:20px;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font-size:32px;animation:clf-env 2.4s ease-in-out infinite}
.clf-verify h3{margin:0 0 8px;font:700 22px "Space Grotesk",sans-serif}.clf-verify p{margin:0 0 16px;color:#92999F;line-height:1.5}.clf-verify p b{color:#F5F5F0}
.clf-verify .apps{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:16px}
.clf-verify .apps a{padding:11px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font-weight:600;text-decoration:none}.clf-verify .apps a:hover{border-color:#B9F36B}
.clf-verify .small{font-size:13px;margin-bottom:6px}
.clf-verify .re{padding:0;border:0;background:none;color:#B9F36B;font:600 13px Inter,sans-serif;text-decoration:underline;cursor:pointer}.clf-verify .re:disabled{color:#92999F;cursor:not-allowed;text-decoration:none}
.clf-verify .st{min-height:1em;margin:0 0 10px;color:#B9F36B;font-size:13px}
.clf-verify .chg{color:#92999F;font-size:13px}.clf-verify :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clf-env{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(4deg)}}
@media (prefers-reduced-motion:reduce){.clf-verify .env{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-verify]');if(!w)return;var re=w.querySelector('.re'),st=w.querySelector('.st');
re.addEventListener('click',function(){var n=60;re.disabled=true;st.textContent='Email sent again.';var t=setInterval(function(){n--;re.textContent='resend in '+n+'s';if(n<=0){clearInterval(t);re.disabled=false;re.textContent='resend the email';}},1000);});
})();`});

R({c:'auth', n:'Account Switcher Menu', d:'An avatar button that opens a menu of signed-in accounts with a checkmark on the active one, plus "Add account" and "Sign out of all".', l:'Medium', s:'.clf-acct', p:'center', tags:['accounts','menu','profile'],
h:`<div class="clf-acct" data-acct>
  <button type="button" class="tg" aria-haspopup="menu" aria-expanded="false"><span class="av" style="--c:#B9F36B">JR</span><span class="nm">Jamie Rivera<small>Studio Co</small></span>▾</button>
  <div class="menu" role="menu" hidden>
    <p class="h">Switch account</p>
    <button type="button" role="menuitemradio" aria-checked="true"><span class="av" style="--c:#B9F36B">JR</span><span class="nm">Jamie Rivera<small>jamie@studio.co</small></span></button>
    <button type="button" role="menuitemradio" aria-checked="false"><span class="av" style="--c:#A78BFA">JR</span><span class="nm">Jamie (Personal)<small>jamie.r@gmail.com</small></span></button>
    <button type="button" role="menuitemradio" aria-checked="false"><span class="av" style="--c:#5EE7F5">AC</span><span class="nm">Acme Agency<small>jamie@acme.agency</small></span></button>
    <hr><button type="button" role="menuitem" class="plain">＋ Add another account</button><button type="button" role="menuitem" class="plain out">Sign out of all accounts</button>
  </div>
</div>`,
css:`.clf-acct{position:relative;display:inline-block;min-height:360px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-acct .tg{display:flex;align-items:center;gap:10px;padding:8px 12px 8px 8px;border-radius:14px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;cursor:pointer;text-align:left}
.clf-acct .av{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:var(--c);color:#151719;font-weight:800;font-size:12px}
.clf-acct .nm{display:grid;font-weight:600}.clf-acct small{color:#92999F;font-weight:400;font-size:12px}
.clf-acct .menu{position:absolute;top:calc(100% + 8px);left:0;width:280px;padding:8px;border-radius:16px;background:#22272B;border:1px solid #343A3F;box-shadow:0 20px 50px rgba(0,0,0,.5)}
.clf-acct .h{margin:4px 8px 8px;color:#92999F;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em}
.clf-acct .menu button{display:flex;align-items:center;gap:10px;width:100%;padding:8px;border:0;border-radius:10px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
.clf-acct .menu button:hover,.clf-acct .menu button:focus-visible{background:#2B3136;outline:none}
.clf-acct [aria-checked=true]::after{content:"✓";margin-left:auto;color:#B9F36B;font-weight:800}
.clf-acct hr{border:0;border-top:1px solid #343A3F;margin:6px 0}
.clf-acct .plain{font-weight:600!important}.clf-acct .out{color:#FF7777!important}
.clf-acct .tg:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-acct]');if(!w)return;var tg=w.querySelector('.tg'),m=w.querySelector('.menu'),items=m.querySelectorAll('button');
function set(on){m.hidden=!on;tg.setAttribute('aria-expanded',on);if(on)items[0].focus();}
tg.addEventListener('click',function(){set(m.hidden)});
m.addEventListener('keydown',function(e){var i=Array.prototype.indexOf.call(items,document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();items[(i+1)%items.length].focus();}if(e.key==='ArrowUp'){e.preventDefault();items[(i-1+items.length)%items.length].focus();}if(e.key==='Escape'){set(false);tg.focus();}});
m.querySelectorAll('[role=menuitemradio]').forEach(function(b){b.addEventListener('click',function(){m.querySelectorAll('[role=menuitemradio]').forEach(function(x){x.setAttribute('aria-checked',x===b)});tg.querySelector('.av').replaceWith(b.querySelector('.av').cloneNode(true));tg.querySelector('.nm').firstChild.textContent=b.querySelector('.nm').firstChild.textContent;set(false);tg.focus();});});
document.addEventListener('click',function(e){if(!w.contains(e.target))set(false)});
})();`});

R({c:'auth', n:'Username Availability Checker', d:'As you type a username it checks availability after a short pause, shows a spinner, then a green "available" or red "taken" with suggestions.', l:'Medium', s:'.clf-user', p:'center', tags:['username','debounce','validation'],
h:`<div class="clf-user" data-user>
  <label for="clf-un">Choose a username</label>
  <div class="box"><span>codely.page/</span><input id="clf-un" autocomplete="username" spellcheck="false" aria-describedby="clf-un-s"><i class="ic" aria-hidden="true"></i></div>
  <p id="clf-un-s" class="st" role="status">3–20 letters, numbers or underscores.</p>
  <div class="sug" hidden><small>Try:</small></div>
</div>`,
css:`.clf-user{box-sizing:border-box;width:min(380px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clf-user label{display:block;margin-bottom:6px;font-weight:600}
.clf-user .box{display:flex;align-items:center;padding:0 12px;border-radius:12px;border:1px solid #343A3F;background:#22272B;transition:border-color .2s}
.clf-user .box span{color:#92999F}
.clf-user input{flex:1;min-width:0;padding:12px 0;border:0;background:none;color:inherit;font:inherit;outline:none}
.clf-user .box:focus-within{border-color:#A78BFA}.clf-user .box.ok{border-color:#B9F36B}.clf-user .box.no{border-color:#FF7777}
.clf-user .ic{width:16px;height:16px;font-style:normal}
.clf-user .box.wait .ic{border-radius:50%;border:2px solid #343A3F;border-top-color:#A78BFA;animation:clf-u .7s linear infinite}
.clf-user .box.ok .ic::before{content:"✓";color:#B9F36B;font-weight:800}.clf-user .box.no .ic::before{content:"✕";color:#FF7777;font-weight:800}
.clf-user .st{margin:6px 0;color:#92999F;font-size:13px}.clf-user .st.ok{color:#B9F36B}.clf-user .st.no{color:#FF7777}
.clf-user .sug{display:flex;flex-wrap:wrap;align-items:center;gap:6px}.clf-user .sug small{color:#92999F}
.clf-user .sug button{padding:4px 10px;border-radius:999px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:500 12px Inter,sans-serif;cursor:pointer}
.clf-user .sug button:hover{border-color:#B9F36B}.clf-user button:focus-visible{outline:2px solid #A78BFA}
@keyframes clf-u{to{transform:rotate(360deg)}}`,
js:`(function(){
var w=document.querySelector('[data-user]');if(!w)return;var inp=w.querySelector('input'),box=w.querySelector('.box'),st=w.querySelector('.st'),sug=w.querySelector('.sug'),t;
var TAKEN=['admin','jamie','codely','studio','design','hello'];
function state(c,msg){box.className='box '+c;st.className='st '+(c==='wait'?'':c);st.textContent=msg;}
function check(){var v=inp.value.trim().toLowerCase();sug.hidden=true;sug.querySelectorAll('button').forEach(function(b){b.remove()});
if(!v){state('','3–20 letters, numbers or underscores.');return;}if(!/^[a-z0-9_]{3,20}$/.test(v)){state('no','Use 3–20 letters, numbers or underscores.');return;}
state('wait','Checking…');clearTimeout(t);t=setTimeout(function(){/* Replace with a fetch to your API */
if(TAKEN.indexOf(v)>-1){state('no','@'+v+' is taken.');[v+'_hq',v+'studio',v+new Date().getFullYear()%100].forEach(function(s){var b=document.createElement('button');b.type='button';b.textContent=s;b.addEventListener('click',function(){inp.value=s;check();inp.focus();});sug.appendChild(b);});sug.hidden=false;}
else state('ok','@'+v+' is available!');},500);}
inp.addEventListener('input',function(){clearTimeout(t);t=setTimeout(check,300);});
})();`});
