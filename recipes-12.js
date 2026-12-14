/* Codely — batch 3 (Dec 9 2026), file 3 of 4: E-commerce, Social & Community, Hero sections.
   Conventions: class prefix clc-*, accent #B9F36B, violet #A78BFA, ink #151719, JS in an IIFE, reduced-motion fallbacks. */

/* ================= E-COMMERCE ================= */
R({c:'ecommerce', n:'Quick-Add Product Card', d:'Product card with image swap on hover, colour dots, rating, price and an "Add to cart" button that confirms with a tick.', l:'Medium', s:'.clc-pc', p:'center', tags:['product','card','add-to-cart'],
h:`<article class="clc-pc" data-pc>
  <div class="clc-pc-img"><img src="{{IMG}}" alt="Canvas weekender bag in olive"><span class="tag">-20%</span><button type="button" class="wish" aria-pressed="false" aria-label="Add to wishlist">&#9825;</button></div>
  <div class="clc-pc-body">
    <div class="dots" aria-label="Colours"><i style="background:#6B7B4B" title="Olive"></i><i style="background:#2B3136" title="Charcoal"></i><i style="background:#C9B48A" title="Sand"></i></div>
    <h3>Canvas Weekender</h3>
    <p class="rate"><span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9734;</span> <small>4.2 (318 reviews)</small></p>
    <p class="price"><b>$96</b> <s>$120</s></p>
    <button type="button" class="add">Add to cart</button>
    <p class="clc-sr" role="status"></p>
  </div>
</article>`,
css:`.clc-pc{width:280px;border-radius:18px;background:#22272B;border:1px solid #343A3F;overflow:hidden;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.clc-pc-img{position:relative;aspect-ratio:1;background:#2B3136;overflow:hidden}
.clc-pc-img img{width:100%;height:100%;object-fit:cover;transition:transform .5s}
.clc-pc:hover .clc-pc-img img{transform:scale(1.06)}
.clc-pc .tag{position:absolute;top:12px;left:12px;padding:4px 10px;border-radius:999px;background:#FF7777;color:#151719;font-weight:700;font-size:12px}
.clc-pc .wish{position:absolute;top:10px;right:10px;width:36px;height:36px;border-radius:50%;border:0;background:rgba(21,23,25,.75);color:#F5F5F0;font-size:18px;cursor:pointer}
.clc-pc .wish[aria-pressed=true]{color:#FF7777}
.clc-pc-body{padding:16px}
.clc-pc .dots{display:flex;gap:6px}.clc-pc .dots i{width:14px;height:14px;border-radius:50%;border:2px solid #343A3F}
.clc-pc h3{margin:10px 0 4px;font:700 17px "Space Grotesk",Inter,sans-serif}
.clc-pc .rate{margin:0;color:#F5C76B;font-size:14px}.clc-pc .rate small{color:#92999F}
.clc-pc .price{margin:8px 0 14px}.clc-pc .price b{font:700 22px "Space Grotesk",sans-serif}.clc-pc s{color:#7A828A;margin-left:6px}
.clc-pc .add{width:100%;padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer;transition:transform .15s,background .2s}
.clc-pc .add:active{transform:scale(.97)}
.clc-pc .add.ok{background:#F5F5F0}
.clc-pc button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
.clc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.clc-pc-img img{transition:none}}`,
js:`(function(){
var c=document.querySelector('[data-pc]');if(!c)return;
var add=c.querySelector('.add'),w=c.querySelector('.wish'),st=c.querySelector('[role=status]');
add.addEventListener('click',function(){add.classList.add('ok');add.textContent='\\u2713 Added';st.textContent='Canvas Weekender added to cart.';setTimeout(function(){add.classList.remove('ok');add.textContent='Add to cart';},1800);});
w.addEventListener('click',function(){var on=w.getAttribute('aria-pressed')!=='true';w.setAttribute('aria-pressed',on);w.innerHTML=on?'\\u2665':'\\u2661';st.textContent=on?'Saved to wishlist.':'Removed from wishlist.';});
})();`});

R({c:'ecommerce', n:'Product Image Gallery', d:'Main product image with clickable thumbnails, arrow-key navigation and a zoom-on-hover lens effect.', l:'Medium', s:'.clc-gal', p:'center', tags:['product','gallery','thumbnails'],
h:`<div class="clc-gal" data-gal>
  <div class="main"><img src="{{IMG}}" alt="Sneaker, side view"></div>
  <div class="thumbs" role="group" aria-label="Product images">
    <button aria-label="Sneaker, side view" type="button" aria-pressed="true" data-alt="Sneaker, side view"><img src="{{IMG}}" alt=""></button>
    <button aria-label="Sneaker, top view" type="button" aria-pressed="false" data-alt="Sneaker, top view"><img src="{{IMG}}" alt=""></button>
    <button aria-label="Sneaker sole" type="button" aria-pressed="false" data-alt="Sneaker sole"><img src="{{IMG}}" alt=""></button>
    <button aria-label="Sneaker on foot" type="button" aria-pressed="false" data-alt="Sneaker on foot"><img src="{{IMG}}" alt=""></button>
  </div>
</div>`,
css:`.clc-gal{box-sizing:border-box;width:min(420px,100%);font-family:Inter,system-ui,sans-serif}
.clc-gal .main{aspect-ratio:1;border-radius:18px;overflow:hidden;background:#22272B;border:1px solid #343A3F;cursor:zoom-in}
.clc-gal .main img{width:100%;height:100%;object-fit:cover;transition:transform .2s;transform-origin:var(--x,50%) var(--y,50%)}
.clc-gal .main:hover img{transform:scale(1.8)}
.clc-gal .thumbs{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px}
.clc-gal .thumbs button{padding:0;aspect-ratio:1;border-radius:12px;border:2px solid transparent;background:#22272B;overflow:hidden;cursor:pointer;opacity:.6;transition:opacity .2s,border-color .2s}
.clc-gal .thumbs button[aria-pressed=true]{border-color:#B9F36B;opacity:1}
.clc-gal .thumbs button:hover{opacity:1}
.clc-gal .thumbs button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
.clc-gal .thumbs img{width:100%;height:100%;object-fit:cover;display:block}
@media (prefers-reduced-motion:reduce){.clc-gal .main img{transition:none}}
@media (hover:none){.clc-gal .main:hover img{transform:none}}`,
js:`(function(){
var g=document.querySelector('[data-gal]');if(!g)return;
var main=g.querySelector('.main'),mi=main.querySelector('img'),bs=[].slice.call(g.querySelectorAll('.thumbs button'));
function sel(b){bs.forEach(function(x){x.setAttribute('aria-pressed',x===b)});mi.src=b.querySelector('img').src;mi.alt=b.dataset.alt;}
bs.forEach(function(b,i){b.addEventListener('click',function(){sel(b)});b.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){e.preventDefault();var n=bs[(i+d+bs.length)%bs.length];sel(n);n.focus();}})});
main.addEventListener('mousemove',function(e){var r=main.getBoundingClientRect();mi.style.setProperty('--x',((e.clientX-r.left)/r.width*100)+'%');mi.style.setProperty('--y',((e.clientY-r.top)/r.height*100)+'%');});
})();`});

R({c:'ecommerce', n:'Size and Colour Picker', d:'Variant selector with colour swatches and size pills built on real radio inputs, with sold-out sizes and a live selection summary.', l:'Easy', s:'.clc-var', p:'center', tags:['variants','swatches','radio'],
h:`<form class="clc-var" data-var>
  <fieldset><legend>Colour: <b data-out="c">Olive</b></legend>
    <label style="--c:#6B7B4B"><input type="radio" name="clc-c" value="Olive" checked><span class="clc-sr">Olive</span></label>
    <label style="--c:#2B3136"><input type="radio" name="clc-c" value="Charcoal"><span class="clc-sr">Charcoal</span></label>
    <label style="--c:#C9B48A"><input type="radio" name="clc-c" value="Sand"><span class="clc-sr">Sand</span></label>
    <label style="--c:#A78BFA"><input type="radio" name="clc-c" value="Lilac"><span class="clc-sr">Lilac</span></label>
  </fieldset>
  <fieldset class="sz"><legend>Size: <b data-out="s">M</b> <a href="#">Size guide</a></legend>
    <label><input type="radio" name="clc-s" value="XS" disabled><span>XS</span></label>
    <label><input type="radio" name="clc-s" value="S"><span>S</span></label>
    <label><input type="radio" name="clc-s" value="M" checked><span>M</span></label>
    <label><input type="radio" name="clc-s" value="L"><span>L</span></label>
    <label><input type="radio" name="clc-s" value="XL"><span>XL</span></label>
  </fieldset>
</form>`,
css:`.clc-var{box-sizing:border-box;width:min(380px,100%);color:#C9CDD1;font-family:Inter,system-ui,sans-serif}
.clc-var fieldset{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 18px;padding:0;border:0}
.clc-var legend{width:100%;margin-bottom:10px;font-size:14px}.clc-var legend b{color:#F5F5F0}
.clc-var legend a{float:right;color:#B9F36B;font-size:13px}
.clc-var label{position:relative;cursor:pointer}
.clc-var input{position:absolute;opacity:0;inset:0;margin:0;cursor:pointer}
.clc-var fieldset:not(.sz) label{width:34px;height:34px;border-radius:50%;background:var(--c);box-shadow:0 0 0 2px #151719,0 0 0 3px #343A3F;transition:box-shadow .2s}
.clc-var fieldset:not(.sz) label:has(:checked){box-shadow:0 0 0 2px #151719,0 0 0 4px #B9F36B}
.clc-var .sz span{display:grid;place-items:center;min-width:48px;height:42px;padding:0 10px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font-weight:600;font-size:14px;transition:border-color .2s,background .2s}
.clc-var .sz input:checked+span{border-color:#B9F36B;background:rgba(185,243,107,.12);color:#B9F36B}
.clc-var .sz input:disabled+span{color:#5A6168;text-decoration:line-through;cursor:not-allowed}
.clc-var label:has(:focus-visible){outline:2px solid #B9F36B;outline-offset:3px;border-radius:12px}
.clc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.clc-var,.clc-var *,.clc-var::before,.clc-var::after,.clc-var *::before,.clc-var *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
/* a11y: contrast and focus */.clc-var .clc-sr{color:#ffffff}.clc-var .sz > label:nth-of-type(1) > span{color:#8c9095}
/* a11y: contrast and focus */.clc-var .clc-sr{color:#151719}`,
js:`(function(){
var f=document.querySelector('[data-var]');if(!f)return;
f.addEventListener('change',function(e){var o=f.querySelector('[data-out="'+(e.target.name==='clc-c'?'c':'s')+'"]');if(o)o.textContent=e.target.value;});
})();`});

R({c:'ecommerce', n:'Quantity Stepper', d:'Accessible minus / input / plus stepper with min and max limits, typed input support and a live line total.', l:'Easy', s:'.clc-qty', p:'center', tags:['quantity','stepper','cart'],
h:`<div class="clc-qty" data-qty data-price="24">
  <label for="clc-qty-in">Quantity</label>
  <div class="ctl"><button type="button" data-d="-1" aria-label="Decrease quantity">&minus;</button><input id="clc-qty-in" type="number" inputmode="numeric" value="1" min="1" max="10"><button type="button" data-d="1" aria-label="Increase quantity">+</button></div>
  <p role="status">Total: <b>$24.00</b></p>
</div>`,
css:`.clc-qty{color:#C9CDD1;font-family:Inter,system-ui,sans-serif}
.clc-qty label{display:block;margin-bottom:8px;font-size:14px;font-weight:600;color:#F5F5F0}
.clc-qty .ctl{display:inline-flex;align-items:center;border:1px solid #343A3F;border-radius:12px;background:#22272B;overflow:hidden}
.clc-qty button{width:44px;height:44px;border:0;background:none;color:#F5F5F0;font-size:20px;cursor:pointer}
.clc-qty button:hover:not(:disabled){background:#2B3136;color:#B9F36B}
.clc-qty button:disabled{opacity:.35;cursor:not-allowed}
.clc-qty input{width:52px;height:44px;border:0;border-inline:1px solid #343A3F;background:none;color:#F5F5F0;text-align:center;font:600 16px Inter,sans-serif;-moz-appearance:textfield}
.clc-qty input::-webkit-inner-spin-button{appearance:none}
.clc-qty button:focus-visible,.clc-qty input:focus-visible{outline:2px solid #B9F36B;outline-offset:-2px}
.clc-qty p{margin:10px 0 0;font-size:14px}.clc-qty b{color:#F5F5F0}`,
js:`(function(){
var w=document.querySelector('[data-qty]');if(!w)return;
var inp=w.querySelector('input'),bs=w.querySelectorAll('[data-d]'),out=w.querySelector('b'),price=+w.dataset.price,min=+inp.min,max=+inp.max;
function set(v){v=Math.min(max,Math.max(min,parseInt(v,10)||min));inp.value=v;bs[0].disabled=v<=min;bs[1].disabled=v>=max;out.textContent='$'+(v*price).toFixed(2);}
bs.forEach(function(b){b.addEventListener('click',function(){set(+inp.value+ +b.dataset.d)})});
inp.addEventListener('change',function(){set(inp.value)});set(inp.value);
})();`});

R({c:'ecommerce', n:'Slide-Out Cart Drawer', d:'A right-side cart drawer with line items, quantity controls, remove buttons, subtotal and checkout. Focus is trapped while open.', l:'Advanced', s:'.clc-cart', p:'full', tags:['cart','drawer','checkout'],
h:`<div class="clc-cart" data-cart>
  <button type="button" class="open" aria-expanded="false" aria-controls="clc-cart-d">&#128722; Cart <span class="n">2</span></button>
  <div class="dim" hidden></div>
  <aside id="clc-cart-d" role="dialog" aria-modal="true" aria-labelledby="clc-cart-h" hidden>
    <header><h2 id="clc-cart-h">Your cart</h2><button type="button" class="x" aria-label="Close cart">&times;</button></header>
    <ul>
      <li data-p="96"><img src="{{IMG}}" alt=""><div><b>Canvas Weekender</b><small>Olive · M</small><div class="q"><button type="button" data-d="-1" aria-label="Decrease">&minus;</button><span>1</span><button type="button" data-d="1" aria-label="Increase">+</button></div></div><p>$96</p><button type="button" class="rm" aria-label="Remove Canvas Weekender">&times;</button></li>
      <li data-p="24"><img src="{{IMG}}" alt=""><div><b>Leather Tag</b><small>Tan</small><div class="q"><button type="button" data-d="-1" aria-label="Decrease">&minus;</button><span>1</span><button type="button" data-d="1" aria-label="Increase">+</button></div></div><p>$24</p><button type="button" class="rm" aria-label="Remove Leather Tag">&times;</button></li>
    </ul>
    <footer><p><span>Subtotal</span><b data-sub>$120.00</b></p><small>Shipping and taxes at checkout.</small><a href="#">Checkout</a></footer>
    <p class="clc-sr" role="status"></p>
  </aside>
</div>`,
css:`.clc-cart{position:relative;min-height:520px;background:#151719;overflow:hidden;font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.clc-cart .open{margin:16px;padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clc-cart .n{display:inline-grid;place-items:center;min-width:20px;height:20px;margin-left:4px;border-radius:999px;background:#B9F36B;color:#151719;font-size:12px}
.clc-cart .dim{position:absolute;inset:0;background:rgba(0,0,0,.55)}
.clc-cart aside{position:absolute;top:0;right:0;bottom:0;width:min(380px,92%);display:flex;flex-direction:column;background:#22272B;border-left:1px solid #343A3F;animation:clc-cart .3s cubic-bezier(.2,.7,.2,1)}
.clc-cart [hidden]{display:none!important}
.clc-cart header{display:flex;justify-content:space-between;align-items:center;padding:18px;border-bottom:1px solid #343A3F}
.clc-cart h2{margin:0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clc-cart .x,.clc-cart .rm{width:32px;height:32px;border:0;border-radius:50%;background:#2B3136;color:#F5F5F0;cursor:pointer;font-size:16px}
.clc-cart ul{flex:1;overflow:auto;list-style:none;margin:0;padding:8px 18px}
.clc-cart li{display:grid;grid-template-columns:64px 1fr auto auto;gap:12px;align-items:center;padding:12px 0;border-bottom:1px solid #2B3136}
.clc-cart li img{width:64px;height:64px;border-radius:10px;object-fit:cover;background:#2B3136}
.clc-cart li b{display:block;font-size:14px}.clc-cart li small{color:#92999F;font-size:12.5px}
.clc-cart li p{margin:0;font-weight:700}
.clc-cart .q{display:inline-flex;align-items:center;gap:8px;margin-top:6px;border:1px solid #343A3F;border-radius:8px}
.clc-cart .q button{width:26px;height:26px;border:0;background:none;color:#F5F5F0;cursor:pointer}
.clc-cart .q span{min-width:14px;text-align:center;font-size:13px}
.clc-cart footer{padding:18px;border-top:1px solid #343A3F}
.clc-cart footer p{display:flex;justify-content:space-between;margin:0 0 4px}
.clc-cart footer small{color:#92999F}
.clc-cart footer a{display:block;margin-top:14px;padding:13px;border-radius:10px;background:#B9F36B;color:#151719;text-align:center;font-weight:700;text-decoration:none}
.clc-cart button:focus-visible,.clc-cart a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@keyframes clc-cart{from{transform:translateX(100%)}}
@media (prefers-reduced-motion:reduce){.clc-cart aside{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-cart]');if(!w)return;
var open=w.querySelector('.open'),d=w.querySelector('aside'),dim=w.querySelector('.dim'),st=d.querySelector('[role=status]');
function set(o){d.hidden=dim.hidden=!o;open.setAttribute('aria-expanded',o);(o?d.querySelector('.x'):open).focus();}
function total(){var s=0,n=0;d.querySelectorAll('li').forEach(function(li){var q=+li.querySelector('.q span').textContent;s+=q*li.dataset.p;n+=q;li.querySelector('p').textContent='$'+q*li.dataset.p;});d.querySelector('[data-sub]').textContent='$'+s.toFixed(2);open.querySelector('.n').textContent=n;if(!n)d.querySelector('ul').innerHTML='<li style="display:block;color:#92999F">Your cart is empty.</li>';}
open.addEventListener('click',function(){set(true)});d.querySelector('.x').addEventListener('click',function(){set(false)});dim.addEventListener('click',function(){set(false)});
d.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var li=b.closest('li');if(b.dataset.d){var s=li.querySelector('.q span'),v=Math.max(1,+s.textContent+ +b.dataset.d);s.textContent=v;st.textContent='Quantity '+v;total();}else if(b.classList.contains('rm')){st.textContent=li.querySelector('b').textContent+' removed.';li.remove();total();d.querySelector('.x').focus();}});
d.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);if(e.key!=='Tab')return;var f=d.querySelectorAll('button,a'),a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}});
})();`});

R({c:'ecommerce', n:'Free Shipping Progress Bar', d:'A cart banner that tells shoppers how much more to spend for free shipping and celebrates when they reach it.', l:'Easy', s:'.clc-ship', p:'center', tags:['cart','upsell','progress'],
h:`<div class="clc-ship" data-ship data-goal="75" data-total="52">
  <p role="status"></p>
  <div class="bar"><i></i><span aria-hidden="true">&#128666;</span></div>
  <button type="button">+ Add $15 item (demo)</button>
</div>`,
css:`.clc-ship{box-sizing:border-box;width:min(440px,100%);padding:18px;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:#C9CDD1;font:14px Inter,system-ui,sans-serif}
.clc-ship p{margin:0 0 12px}.clc-ship b{color:#F5F5F0}
.clc-ship .bar{position:relative;height:10px;border-radius:999px;background:#2B3136}
.clc-ship .bar i{display:block;height:100%;width:var(--p,0%);border-radius:inherit;background:linear-gradient(90deg,#A78BFA,#B9F36B);transition:width .6s cubic-bezier(.2,.7,.2,1)}
.clc-ship .bar span{position:absolute;top:50%;left:var(--p,0%);transform:translate(-50%,-50%);font-size:18px;transition:left .6s cubic-bezier(.2,.7,.2,1)}
.clc-ship.done p{color:#B9F36B;font-weight:700}
.clc-ship button{margin-top:16px;padding:8px 14px;border-radius:8px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.clc-ship button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clc-ship .bar i,.clc-ship .bar span{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-ship]');if(!w)return;
var goal=+w.dataset.goal,t=+w.dataset.total,p=w.querySelector('p');
function draw(){var left=goal-t,pct=Math.min(100,t/goal*100);w.style.setProperty('--p',pct+'%');w.classList.toggle('done',left<=0);p.innerHTML=left>0?'You are <b>$'+left.toFixed(2)+'</b> away from free shipping':'\\ud83c\\udf89 You unlocked free shipping!';}
w.querySelector('button').addEventListener('click',function(){t+=15;draw();});draw();
})();`});

R({c:'ecommerce', n:'Coupon Code Field', d:'Promo code input with Apply button, loading state, success and error messages, and a removable applied-code chip.', l:'Medium', s:'.clc-coupon', p:'center', tags:['coupon','discount','checkout'],
h:`<form class="clc-coupon" data-coupon novalidate>
  <label for="clc-cp">Discount code <small>(try SAVE20)</small></label>
  <div class="row"><input id="clc-cp" type="text" autocomplete="off" aria-describedby="clc-cp-msg" placeholder="Enter code"><button type="submit">Apply</button></div>
  <p id="clc-cp-msg" class="msg" role="status"></p>
</form>`,
css:`.clc-coupon{box-sizing:border-box;width:min(400px,100%);color:#C9CDD1;font:14px Inter,system-ui,sans-serif}
.clc-coupon label{display:block;margin-bottom:8px;color:#F5F5F0;font-weight:600}.clc-coupon small{color:#7A828A;font-weight:400}
.clc-coupon .row{display:flex;gap:8px}
.clc-coupon input{flex:1;padding:12px 14px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px "JetBrains Mono",monospace;text-transform:uppercase}
.clc-coupon input:focus{outline:none;border-color:#B9F36B;box-shadow:0 0 0 3px rgba(185,243,107,.18)}
.clc-coupon input[aria-invalid=true]{border-color:#FF7777}
.clc-coupon button{padding:0 18px;border-radius:10px;border:0;background:#F5F5F0;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer;min-width:84px}
.clc-coupon button:disabled{opacity:.6;cursor:wait}
.clc-coupon button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clc-coupon .msg{min-height:20px;margin:8px 0 0}
.clc-coupon .msg.ok{color:#B9F36B}.clc-coupon .msg.err{color:#FF7777}
.clc-coupon .chip{display:inline-flex;align-items:center;gap:8px;padding:6px 6px 6px 12px;border-radius:999px;background:rgba(185,243,107,.14);color:#B9F36B;font:700 13px "JetBrains Mono",monospace}
.clc-coupon .chip button{min-width:0;width:22px;height:22px;padding:0;border-radius:50%;background:rgba(185,243,107,.25);color:#B9F36B}`,
js:`(function(){
var f=document.querySelector('[data-coupon]');if(!f)return;
var inp=f.querySelector('input'),btn=f.querySelector('button'),msg=f.querySelector('.msg'),row=f.querySelector('.row');
f.addEventListener('submit',function(e){e.preventDefault();var c=inp.value.trim().toUpperCase();if(!c){msg.className='msg err';msg.textContent='Enter a code first.';inp.setAttribute('aria-invalid','true');return;}
btn.disabled=true;btn.textContent='\\u2026';setTimeout(function(){btn.disabled=false;btn.textContent='Apply';
if(c==='SAVE20'){inp.removeAttribute('aria-invalid');row.hidden=true;msg.className='msg ok';msg.innerHTML='';var chip=document.createElement('span');chip.className='chip';chip.textContent=c+' \\u00b7 20% off ';var x=document.createElement('button');x.type='button';x.setAttribute('aria-label','Remove code '+c);x.textContent='\\u00d7';chip.appendChild(x);msg.appendChild(chip);x.addEventListener('click',function(){row.hidden=false;msg.textContent='Code removed.';inp.value='';inp.focus();});}
else{msg.className='msg err';msg.textContent='"'+c+'" is not a valid code.';inp.setAttribute('aria-invalid','true');inp.focus();}},700);});
})();`});

R({c:'ecommerce', n:'Order Summary Card', d:'A checkout sidebar summary with items, subtotal, discount, shipping, tax and a bold total, plus a trust line.', l:'Easy', s:'.clc-sum', p:'center', tags:['checkout','summary','totals'],
h:`<aside class="clc-sum" aria-labelledby="clc-sum-h">
  <h2 id="clc-sum-h">Order summary</h2>
  <ul>
    <li><img src="{{IMG}}" alt=""><span><b>Canvas Weekender</b><small>Olive · Qty 1</small></span><em>$96.00</em></li>
    <li><img src="{{IMG}}" alt=""><span><b>Leather Tag</b><small>Tan · Qty 2</small></span><em>$48.00</em></li>
  </ul>
  <dl>
    <dt>Subtotal</dt><dd>$144.00</dd>
    <dt>Discount <span class="code">SAVE20</span></dt><dd class="off">−$28.80</dd>
    <dt>Shipping</dt><dd>Free</dd>
    <dt>Tax</dt><dd>$9.22</dd>
    <dt class="tot">Total</dt><dd class="tot">$124.42</dd>
  </dl>
  <p class="trust">&#128274; Secure checkout · 30-day returns</p>
</aside>`,
css:`.clc-sum{box-sizing:border-box;width:min(380px,100%);padding:22px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#C9CDD1;font:14px Inter,system-ui,sans-serif}
.clc-sum h2{margin:0 0 14px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clc-sum ul{list-style:none;margin:0 0 16px;padding:0 0 4px;border-bottom:1px solid #343A3F}
.clc-sum li{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.clc-sum li img{width:52px;height:52px;border-radius:10px;object-fit:cover;background:#2B3136}
.clc-sum li span{flex:1}.clc-sum li b{display:block;color:#F5F5F0}.clc-sum li small{color:#7A828A}
.clc-sum li em{font-style:normal;color:#F5F5F0;font-weight:600}
.clc-sum dl{display:grid;grid-template-columns:1fr auto;gap:10px;margin:0}
.clc-sum dd{margin:0;text-align:right;color:#F5F5F0;font-variant-numeric:tabular-nums}
.clc-sum .off{color:#B9F36B}
.clc-sum .code{margin-left:4px;padding:1px 7px;border-radius:6px;background:rgba(185,243,107,.14);color:#B9F36B;font:700 11px "JetBrains Mono",monospace}
.clc-sum .tot{padding-top:12px;border-top:1px solid #343A3F;color:#F5F5F0;font:700 20px "Space Grotesk",sans-serif}
.clc-sum .trust{margin:16px 0 0;text-align:center;color:#92999F;font-size:12.5px}`, js:''});

R({c:'ecommerce', n:'One-Page Checkout Form', d:'Contact, shipping and card fields with autocomplete attributes, card number formatting and inline validation.', l:'Advanced', s:'.clc-co', p:'center', tags:['checkout','form','payment'],
h:`<form class="clc-co" data-co novalidate>
  <fieldset><legend>Contact</legend>
    <label>Email<input type="email" name="email" autocomplete="email" required></label>
  </fieldset>
  <fieldset><legend>Shipping address</legend>
    <div class="two"><label>First name<input name="fn" autocomplete="given-name" required></label><label>Last name<input name="ln" autocomplete="family-name" required></label></div>
    <label>Address<input name="addr" autocomplete="street-address" required></label>
    <div class="two"><label>City<input name="city" autocomplete="address-level2" required></label><label>Postcode<input name="zip" autocomplete="postal-code" required></label></div>
  </fieldset>
  <fieldset><legend>Payment</legend>
    <label>Card number<input name="cc" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456" maxlength="19" required></label>
    <div class="two"><label>Expiry<input name="exp" inputmode="numeric" autocomplete="cc-exp" placeholder="MM / YY" maxlength="7" required></label><label>CVC<input name="cvc" inputmode="numeric" autocomplete="cc-csc" maxlength="4" required></label></div>
  </fieldset>
  <button type="submit">Pay $124.42</button>
  <p class="msg" role="alert"></p>
</form>`,
css:`.clc-co{box-sizing:border-box;width:min(460px,100%);color:#C9CDD1;font:14px Inter,system-ui,sans-serif}
.clc-co fieldset{margin:0 0 18px;padding:0;border:0;display:grid;gap:10px}
.clc-co legend{margin-bottom:10px;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.clc-co label{display:grid;gap:6px;font-size:13px;font-weight:600}
.clc-co .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.clc-co input{width:100%;min-width:0;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:15px Inter,sans-serif}
.clc-co input:focus{outline:none;border-color:#B9F36B;box-shadow:0 0 0 3px rgba(185,243,107,.18)}
.clc-co input[aria-invalid=true]{border-color:#FF7777}
.clc-co button{width:100%;padding:15px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 16px Inter,sans-serif;cursor:pointer}
.clc-co button:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
.clc-co .msg{min-height:20px;margin:10px 0 0;font-size:13.5px;color:#FF7777}
.clc-co .msg.ok{color:#B9F36B}`,
js:`(function(){
var f=document.querySelector('[data-co]');if(!f)return;
var msg=f.querySelector('.msg');
f.cc.addEventListener('input',function(){this.value=this.value.replace(/\\D/g,'').slice(0,16).replace(/(.{4})(?=.)/g,'$1 ');});
f.exp.addEventListener('input',function(){var v=this.value.replace(/\\D/g,'').slice(0,4);this.value=v.length>2?v.slice(0,2)+' / '+v.slice(2):v;});
f.cvc.addEventListener('input',function(){this.value=this.value.replace(/\\D/g,'');});
f.addEventListener('submit',function(e){e.preventDefault();var bad=[];f.querySelectorAll('input').forEach(function(i){var ok=i.value.trim()!==''&&(i.type!=='email'||/.+@.+\\..+/.test(i.value))&&(i.name!=='cc'||i.value.replace(/\\s/g,'').length>=15);i.setAttribute('aria-invalid',!ok);if(!ok)bad.push(i);});
if(bad.length){msg.className='msg';msg.textContent='Please check '+bad.length+' field'+(bad.length>1?'s':'')+'.';bad[0].focus();}else{msg.className='msg ok';msg.textContent='Payment successful (demo).';}});
})();`});

R({c:'ecommerce', n:'Star Rating Input', d:'A 5-star rating input built from radio buttons, with hover preview, keyboard arrows and a text label for each score.', l:'Medium', s:'.clc-stars', p:'center', tags:['rating','reviews','radio'],
h:`<form class="clc-stars" data-stars>
  <fieldset><legend>Rate this product</legend>
    <div class="row">
      <input type="radio" id="clc-s5" name="clc-rate" value="5"><label for="clc-s5" title="Love it">&#9733;<span class="clc-sr">5 stars</span></label>
      <input type="radio" id="clc-s4" name="clc-rate" value="4"><label for="clc-s4" title="Like it">&#9733;<span class="clc-sr">4 stars</span></label>
      <input type="radio" id="clc-s3" name="clc-rate" value="3"><label for="clc-s3" title="It's okay">&#9733;<span class="clc-sr">3 stars</span></label>
      <input type="radio" id="clc-s2" name="clc-rate" value="2"><label for="clc-s2" title="Not great">&#9733;<span class="clc-sr">2 stars</span></label>
      <input type="radio" id="clc-s1" name="clc-rate" value="1"><label for="clc-s1" title="Hate it">&#9733;<span class="clc-sr">1 star</span></label>
    </div>
    <p role="status">Select a rating</p>
  </fieldset>
</form>`,
css:`.clc-stars fieldset{margin:0;padding:0;border:0;font-family:Inter,system-ui,sans-serif;color:#C9CDD1}
.clc-stars legend{margin-bottom:8px;color:#F5F5F0;font-weight:600}
.clc-stars .row{display:inline-flex;flex-direction:row-reverse;gap:4px}
.clc-stars input{position:absolute;opacity:0;width:1px;height:1px}
.clc-stars label{font-size:36px;line-height:1;color:#343A3F;cursor:pointer;transition:color .15s,transform .15s}
.clc-stars label:hover,.clc-stars label:hover~label,.clc-stars input:checked~label{color:#F5C76B}
.clc-stars label:hover{transform:scale(1.15)}
.clc-stars input:focus-visible+label{outline:2px solid #B9F36B;outline-offset:2px;border-radius:6px}
.clc-stars p{margin:8px 0 0;font-size:14px}
.clc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.clc-stars label{transition:none}.clc-stars label:hover{transform:none}}`,
js:`(function(){
var f=document.querySelector('[data-stars]');if(!f)return;
var p=f.querySelector('p');
f.addEventListener('change',function(e){var l=f.querySelector('label[for="'+e.target.id+'"]');p.textContent=e.target.value+' of 5 \\u2014 '+l.title;});
})();`});

R({c:'ecommerce', n:'Sticky Add-to-Cart Bar', d:'A bottom bar that slides up once the main buy button scrolls out of view, with product thumb, price and CTA.', l:'Medium', s:'.clc-sticky', p:'full', tags:['sticky','mobile','conversion'],
h:`<div class="clc-sticky" data-sticky>
  <section class="page"><h2>Canvas Weekender</h2><p>$96 · Free shipping</p><button type="button" class="buy" data-main>Add to cart</button><p class="fill">Scroll down: the bar appears when the main button leaves the screen.</p></section>
  <div class="bar" aria-hidden="true"><img src="{{IMG}}" alt=""><span><b>Canvas Weekender</b><small>$96</small></span><button type="button" class="buy" tabindex="-1">Add to cart</button></div>
</div>`,
css:`.clc-sticky{position:relative;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.clc-sticky .page{padding:40px 24px 120vh}
.clc-sticky h2{margin:0;font:700 28px "Space Grotesk",Inter,sans-serif}
.clc-sticky .fill{color:#7A828A}
.clc-sticky .buy{padding:12px 22px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clc-sticky .buy:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
.clc-sticky .bar{position:fixed;left:12px;right:12px;bottom:12px;display:flex;align-items:center;gap:12px;padding:10px 10px 10px 12px;border-radius:16px;background:rgba(34,39,43,.95);border:1px solid #343A3F;backdrop-filter:blur(10px);box-shadow:0 20px 40px rgba(0,0,0,.45);transform:translateY(140%);transition:transform .35s cubic-bezier(.2,.7,.2,1)}
.clc-sticky .bar.on{transform:none}
.clc-sticky .bar img{width:44px;height:44px;border-radius:10px;object-fit:cover;background:#2B3136}
.clc-sticky .bar span{flex:1}.clc-sticky .bar b{display:block;font-size:14px}.clc-sticky .bar small{color:#B9F36B;font-weight:700}
@media (prefers-reduced-motion:reduce){.clc-sticky .bar{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-sticky]');if(!w||!('IntersectionObserver' in window))return;
var bar=w.querySelector('.bar'),bb=bar.querySelector('button');
new IntersectionObserver(function(es){var show=!es[0].isIntersecting&&es[0].boundingClientRect.top<0;bar.classList.toggle('on',show);bar.setAttribute('aria-hidden',!show);bb.tabIndex=show?0:-1;}).observe(w.querySelector('[data-main]'));
})();`});

R({c:'ecommerce', n:'Shipping Method Selector', d:'Radio cards for delivery options with price, estimated date and a "Fastest" badge. Fully keyboard accessible.', l:'Easy', s:'.clc-shipm', p:'center', tags:['shipping','radio-cards','checkout'],
h:`<fieldset class="clc-shipm">
  <legend>Delivery method</legend>
  <label><input type="radio" name="clc-ship" checked><span class="t"><b>Standard</b><small>Arrives Dec 15–17</small></span><span class="p">Free</span></label>
  <label><input type="radio" name="clc-ship"><span class="t"><b>Express</b><small>Arrives Dec 12</small></span><span class="p">$9.90</span></label>
  <label><input type="radio" name="clc-ship"><span class="t"><b>Next day <em>Fastest</em></b><small>Arrives tomorrow by 6 PM</small></span><span class="p">$19.00</span></label>
</fieldset>`,
css:`.clc-shipm{box-sizing:border-box;width:min(440px,100%);margin:0;padding:0;border:0;display:grid;gap:10px;font-family:Inter,system-ui,sans-serif;color:#C9CDD1}
.clc-shipm legend{margin-bottom:10px;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.clc-shipm label{display:flex;align-items:center;gap:14px;padding:16px;border-radius:14px;border:1px solid #343A3F;background:#22272B;cursor:pointer;transition:border-color .2s,background .2s}
.clc-shipm label:has(:checked){border-color:#B9F36B;background:rgba(185,243,107,.07)}
.clc-shipm label:has(:focus-visible){outline:2px solid #B9F36B;outline-offset:2px}
.clc-shipm input{width:18px;height:18px;margin:0;accent-color:#B9F36B}
.clc-shipm .t{flex:1}.clc-shipm b{display:block;color:#F5F5F0;font-size:14.5px}.clc-shipm small{color:#92999F;font-size:12.5px}
.clc-shipm em{margin-left:6px;padding:1px 8px;border-radius:999px;background:#A78BFA;color:#151719;font-style:normal;font-size:11px}
.clc-shipm .p{color:#F5F5F0;font-weight:700}
@media (prefers-reduced-motion:reduce){.clc-shipm,.clc-shipm *,.clc-shipm::before,.clc-shipm::after,.clc-shipm *::before,.clc-shipm *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`, js:''});

R({c:'ecommerce', n:'Product Quick View Modal', d:'A native dialog quick view with image, price, variant select and add-to-cart, opened from a product card.', l:'Medium', s:'.clc-qv', p:'center', tags:['modal','product','dialog'],
h:`<div class="clc-qv" data-qv>
  <button type="button" class="open">Quick view</button>
  <dialog aria-labelledby="clc-qv-h">
    <button type="button" class="x" aria-label="Close">&times;</button>
    <div class="in"><img src="{{IMG}}" alt="Ceramic pour-over coffee set">
      <div><h2 id="clc-qv-h">Pour-Over Set</h2><p class="pr">$48 <small>&#9733; 4.9 (210)</small></p><p>Hand-glazed ceramic dripper, carafe and two cups.</p>
      <label>Glaze<select><option>Speckled white</option><option>Charcoal</option><option>Sage</option></select></label>
      <button type="button" class="add">Add to cart</button><a href="#">View full details &#8594;</a></div>
    </div>
  </dialog>
</div>`,
css:`.clc-qv{font-family:Inter,system-ui,sans-serif}
.clc-qv .open{padding:12px 20px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clc-qv dialog{box-sizing:border-box;width:min(680px,92vw);padding:0;border:1px solid #343A3F;border-radius:20px;background:#22272B;color:#F5F5F0}
.clc-qv dialog[open]{animation:clc-qv .25s cubic-bezier(.2,.7,.2,1)}
.clc-qv dialog::backdrop{background:rgba(0,0,0,.6);backdrop-filter:blur(3px)}
.clc-qv .in{display:grid;grid-template-columns:1fr 1fr}
.clc-qv img{width:100%;height:100%;min-height:280px;object-fit:cover;background:#2B3136}
.clc-qv .in>div{padding:28px;display:flex;flex-direction:column;gap:10px}
.clc-qv h2{margin:0;font:700 24px "Space Grotesk",Inter,sans-serif}
.clc-qv .pr{margin:0;font:700 20px "Space Grotesk",sans-serif}.clc-qv .pr small{color:#F5C76B;font:500 13px Inter,sans-serif}
.clc-qv p{margin:0;color:#C9CDD1;font-size:14px}
.clc-qv label{display:grid;gap:6px;font-size:13px;font-weight:600}
.clc-qv select{padding:10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0}
.clc-qv .add{padding:13px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clc-qv a{color:#B9F36B;font-size:13.5px}
.clc-qv .x{position:absolute;top:10px;right:10px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(21,23,25,.8);color:#F5F5F0;font-size:18px;cursor:pointer;z-index:1}
.clc-qv button:focus-visible,.clc-qv select:focus-visible,.clc-qv a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@keyframes clc-qv{from{opacity:0;transform:translateY(16px) scale(.98)}}
@media (max-width:600px){.clc-qv .in{grid-template-columns:1fr}.clc-qv img{min-height:200px}}
@media (prefers-reduced-motion:reduce){.clc-qv dialog[open]{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-qv]');if(!w)return;
var d=w.querySelector('dialog'),add=d.querySelector('.add');
w.querySelector('.open').addEventListener('click',function(){d.showModal()});
d.querySelector('.x').addEventListener('click',function(){d.close()});
d.addEventListener('click',function(e){if(e.target===d)d.close()});
add.addEventListener('click',function(){add.textContent='\\u2713 Added to cart';setTimeout(function(){add.textContent='Add to cart'},1600)});
})();`});

R({c:'ecommerce', n:'Product Compare Tray', d:'Tick "Compare" on product cards and a bottom tray collects up to three items with a Compare now button.', l:'Medium', s:'.clc-cmp', p:'full', tags:['compare','tray','products'],
h:`<div class="clc-cmp" data-cmp>
  <div class="grid">
    <article><div class="im"></div><b>Laptop Air 13</b><label><input type="checkbox" value="Laptop Air 13"> Compare</label></article>
    <article><div class="im"></div><b>Laptop Pro 14</b><label><input type="checkbox" value="Laptop Pro 14"> Compare</label></article>
    <article><div class="im"></div><b>Laptop Pro 16</b><label><input type="checkbox" value="Laptop Pro 16"> Compare</label></article>
    <article><div class="im"></div><b>Laptop Studio</b><label><input type="checkbox" value="Laptop Studio"> Compare</label></article>
  </div>
  <div class="tray" hidden><ul></ul><p role="status"></p><button type="button">Compare now</button></div>
</div>`,
css:`.clc-cmp{position:relative;padding:24px 24px 110px;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.clc-cmp .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px}
.clc-cmp article{padding:14px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.clc-cmp .im{aspect-ratio:4/3;border-radius:10px;background:linear-gradient(135deg,#2B3136,#343A3F);margin-bottom:10px}
.clc-cmp b{display:block;font-size:14px;margin-bottom:8px}
.clc-cmp label{display:flex;gap:8px;align-items:center;color:#C9CDD1;font-size:13px;cursor:pointer}
.clc-cmp input{accent-color:#B9F36B;width:16px;height:16px}
.clc-cmp input:disabled+*,.clc-cmp label:has(input:disabled){opacity:.45;cursor:not-allowed}
.clc-cmp .tray{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;gap:12px;padding:12px;border-radius:16px;background:#2B3136;border:1px solid #343A3F;box-shadow:0 20px 40px rgba(0,0,0,.4);animation:clc-tray .3s ease}
.clc-cmp .tray[hidden]{display:none}
.clc-cmp .tray ul{display:flex;gap:8px;flex:1;flex-wrap:wrap;list-style:none;margin:0;padding:0}
.clc-cmp .tray li{padding:6px 12px;border-radius:999px;background:#22272B;font-size:13px}
.clc-cmp .tray p{margin:0;color:#92999F;font-size:12.5px}
.clc-cmp .tray button{padding:10px 16px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 13.5px Inter,sans-serif;cursor:pointer}
.clc-cmp .tray button:disabled{opacity:.5;cursor:not-allowed}
.clc-cmp :focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@keyframes clc-tray{from{transform:translateY(20px);opacity:0}}
@media (prefers-reduced-motion:reduce){.clc-cmp .tray{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-cmp]');if(!w)return;
var boxes=[].slice.call(w.querySelectorAll('.grid input')),tray=w.querySelector('.tray'),ul=tray.querySelector('ul'),p=tray.querySelector('p'),btn=tray.querySelector('button');
w.addEventListener('change',function(){var on=boxes.filter(function(b){return b.checked});tray.hidden=!on.length;ul.innerHTML='';on.forEach(function(b){var li=document.createElement('li');li.textContent=b.value;ul.appendChild(li)});boxes.forEach(function(b){b.disabled=!b.checked&&on.length>=3});p.textContent=on.length+'/3 selected';btn.disabled=on.length<2;});
})();`});

/* ================= SOCIAL & COMMUNITY ================= */
R({c:'community', n:'Threaded Comment Section', d:'Nested comments with avatars, timestamps, like counts, collapsible replies and an inline reply box.', l:'Advanced', s:'.clc-cm', p:'center', tags:['comments','threads','replies'],
h:`<section class="clc-cm" data-cm aria-label="Comments">
  <article class="c"><span class="av" style="background:#B9F36B">MJ</span><div class="b"><p class="h"><b>Maya J.</b><time>2h</time></p><p>This saved me a whole afternoon. The sticky cart bar is chef's kiss.</p><div class="a"><button type="button" class="like" aria-pressed="false">&#9825; <span>12</span></button><button type="button" class="rep">Reply</button><button type="button" class="tog" aria-expanded="true">Hide replies</button></div>
    <div class="kids">
      <article class="c"><span class="av" style="background:#A78BFA">RT</span><div class="b"><p class="h"><b>Ravi T.</b><time>1h</time></p><p>Same! Did you change the bar colour or keep the lime?</p><div class="a"><button type="button" class="like" aria-pressed="false">&#9825; <span>3</span></button><button type="button" class="rep">Reply</button></div></div></article>
    </div></div></article>
  <form class="new"><label for="clc-cm-in" class="clc-sr">Add a comment</label><input id="clc-cm-in" placeholder="Add a comment…"><button type="submit">Post</button></form>
</section>`,
css:`.clc-cm{box-sizing:border-box;width:min(560px,100%);color:#C9CDD1;font:14px/1.5 Inter,system-ui,sans-serif}
.clc-cm .c{display:flex;gap:12px;margin-bottom:14px}
.clc-cm .av{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;color:#151719;font-weight:700;font-size:12px}
.clc-cm .b{flex:1;min-width:0}
.clc-cm .h{margin:0}.clc-cm .h b{color:#F5F5F0;margin-right:8px}.clc-cm time{color:#7A828A;font-size:12.5px}
.clc-cm p{margin:2px 0 6px}
.clc-cm .a{display:flex;gap:4px}
.clc-cm .a button{padding:4px 8px;border:0;border-radius:6px;background:none;color:#92999F;font:600 12.5px Inter,sans-serif;cursor:pointer}
.clc-cm .a button:hover{background:#22272B;color:#F5F5F0}
.clc-cm .like[aria-pressed=true]{color:#FF7777}
.clc-cm .kids{margin-top:12px;padding-left:14px;border-left:2px solid #2B3136}
.clc-cm .kids[hidden]{display:none}
.clc-cm form{display:flex;gap:8px;margin-top:8px}
.clc-cm form input{flex:1;padding:10px 12px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:14px Inter,sans-serif}
.clc-cm form input:focus{outline:none;border-color:#B9F36B}
.clc-cm form button{padding:0 16px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}
.clc-cm button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}`,
js:`(function(){
var s=document.querySelector('[data-cm]');if(!s)return;
function make(name,text,color){var a=document.createElement('article');a.className='c';a.innerHTML='<span class=\\'av\\'></span><div class=\\'b\\'><p class=\\'h\\'><b></b><time>now</time></p><p class=\\'t\\'></p><div class=\\'a\\'><button type=\\'button\\' class=\\'like\\' aria-pressed=\\'false\\'>\\u2661 <span>0</span></button><button type=\\'button\\' class=\\'rep\\'>Reply</button></div></div>';a.querySelector('.av').style.background=color;a.querySelector('.av').textContent=name.slice(0,2).toUpperCase();a.querySelector('b').textContent=name;a.querySelector('.t').textContent=text;return a;}
s.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
if(b.classList.contains('like')){var on=b.getAttribute('aria-pressed')!=='true',n=b.querySelector('span');b.setAttribute('aria-pressed',on);n.textContent=+n.textContent+(on?1:-1);b.firstChild.textContent=on?'\\u2665 ':'\\u2661 ';}
else if(b.classList.contains('tog')){var k=b.closest('.b').querySelector('.kids'),o=b.getAttribute('aria-expanded')!=='true';k.hidden=!o;b.setAttribute('aria-expanded',o);b.textContent=o?'Hide replies':'Show replies';}
else if(b.classList.contains('rep')){var body=b.closest('.b');if(body.querySelector('.rf'))return;var f=document.createElement('form');f.className='rf new';f.innerHTML='<input aria-label=\\'Write a reply\\' placeholder=\\'Write a reply\\u2026\\'><button type=\\'submit\\'>Reply</button>';body.appendChild(f);f.querySelector('input').focus();
f.addEventListener('submit',function(ev){ev.preventDefault();var v=f.querySelector('input').value.trim();if(!v)return;var kids=body.querySelector('.kids');if(!kids){kids=document.createElement('div');kids.className='kids';body.insertBefore(kids,f);}kids.appendChild(make('You',v,'#5EE7F5'));f.remove();});}});
s.querySelector('form.new').addEventListener('submit',function(e){e.preventDefault();var i=this.querySelector('input');if(!i.value.trim())return;s.insertBefore(make('You',i.value.trim(),'#5EE7F5'),this);i.value='';});
})();`});

R({c:'community', n:'Social Post Card', d:'A feed post with author, text, image, and like / comment / share / bookmark actions with counts and pressed states.', l:'Medium', s:'.clc-post', p:'center', tags:['feed','post','social'],
h:`<article class="clc-post" data-post>
  <header><span class="av">AK</span><div><b>Alex Kim</b><small>@alexdesigns · 3h</small></div><button type="button" aria-label="More options">&#8943;</button></header>
  <p>Shipped a full course launch page in 2 hours using bento blocks + the sticky add-to-cart bar. Conversions up 31% week one. &#128640;</p>
  <img src="{{IMG}}" alt="Screenshot of the course launch page">
  <footer>
    <button type="button" class="lk" aria-pressed="false" aria-label="Like"><span aria-hidden="true">&#9825;</span> <b>248</b></button>
    <button type="button" aria-label="Comments"><span aria-hidden="true">&#128172;</span> <b>32</b></button>
    <button type="button" class="sh" aria-label="Share"><span aria-hidden="true">&#8599;</span> <b>Share</b></button>
    <button type="button" class="bm" aria-pressed="false" aria-label="Bookmark"><span aria-hidden="true">&#9734;</span></button>
  </footer>
</article>`,
css:`.clc-post{box-sizing:border-box;width:min(480px,100%);padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font:14.5px/1.55 Inter,system-ui,sans-serif}
.clc-post header{display:flex;align-items:center;gap:12px}
.clc-post .av{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font-weight:800}
.clc-post header div{flex:1}.clc-post header b{display:block}.clc-post small{color:#7A828A}
.clc-post header button{width:34px;height:34px;border:0;border-radius:50%;background:none;color:#92999F;font-size:18px;cursor:pointer}
.clc-post p{margin:12px 0}
.clc-post img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:14px;background:#2B3136}
.clc-post footer{display:flex;gap:4px;margin-top:10px}
.clc-post footer button{display:flex;align-items:center;gap:6px;padding:8px 10px;border:0;border-radius:999px;background:none;color:#92999F;font:600 13px Inter,sans-serif;cursor:pointer;transition:background .2s,color .2s}
.clc-post footer button:hover{background:#2B3136;color:#F5F5F0}
.clc-post .bm{margin-left:auto}
.clc-post .lk[aria-pressed=true]{color:#FF7777}.clc-post .bm[aria-pressed=true]{color:#F5C76B}
.clc-post .lk.pop span{animation:clc-pop .4s cubic-bezier(.34,1.56,.64,1)}
.clc-post button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@keyframes clc-pop{50%{transform:scale(1.5)}}
@media (prefers-reduced-motion:reduce){.clc-post .lk.pop span{animation:none}}`,
js:`(function(){
var p=document.querySelector('[data-post]');if(!p)return;
var lk=p.querySelector('.lk'),bm=p.querySelector('.bm'),sh=p.querySelector('.sh');
lk.addEventListener('click',function(){var on=lk.getAttribute('aria-pressed')!=='true',n=lk.querySelector('b');lk.setAttribute('aria-pressed',on);lk.querySelector('span').innerHTML=on?'\\u2665':'\\u2661';n.textContent=+n.textContent+(on?1:-1);lk.classList.remove('pop');void lk.offsetWidth;if(on)lk.classList.add('pop');});
bm.addEventListener('click',function(){var on=bm.getAttribute('aria-pressed')!=='true';bm.setAttribute('aria-pressed',on);bm.querySelector('span').innerHTML=on?'\\u2605':'\\u2606';});
sh.addEventListener('click',function(){var b=sh.querySelector('b');if(navigator.clipboard)navigator.clipboard.writeText(location.href).catch(function(){});b.textContent='Link copied';setTimeout(function(){b.textContent='Share'},1500);});
})();`});

R({c:'community', n:'Story Circles Row', d:'Instagram-style story avatars with gradient rings for unseen stories, a grey ring once viewed, and an "Add story" bubble.', l:'Easy', s:'.clc-stories', p:'center', tags:['stories','avatars','social'],
h:`<ul class="clc-stories" data-stories aria-label="Stories">
  <li><button type="button" class="add"><span class="ring"><span class="av">+</span></span><small>Your story</small></button></li>
  <li><button type="button"><span class="ring"><img src="{{IMG}}" alt=""></span><small>maya.j</small></button></li>
  <li><button type="button"><span class="ring"><img src="{{IMG}}" alt=""></span><small>ravi_t</small></button></li>
  <li><button type="button"><span class="ring"><img src="{{IMG}}" alt=""></span><small>lena.design</small></button></li>
  <li><button type="button"><span class="ring"><img src="{{IMG}}" alt=""></span><small>ade.builds</small></button></li>
  <li><button type="button" class="seen"><span class="ring"><img src="{{IMG}}" alt=""></span><small>codely</small></button></li>
</ul>`,
css:`.clc-stories{display:flex;gap:14px;list-style:none;margin:0;padding:6px;overflow-x:auto;max-width:100%;font-family:Inter,system-ui,sans-serif;scrollbar-width:none}
.clc-stories button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:0;border:0;background:none;cursor:pointer;color:#C9CDD1}
.clc-stories .ring{display:block;padding:3px;border-radius:50%;background:conic-gradient(#B9F36B,#A78BFA,#5EE7F5,#B9F36B);transition:transform .2s}
.clc-stories .seen .ring{background:#343A3F}
.clc-stories .add .ring{background:#2B3136}
.clc-stories img,.clc-stories .av{display:grid;place-items:center;width:62px;height:62px;border-radius:50%;border:3px solid #151719;object-fit:cover;background:#2B3136;color:#B9F36B;font-size:26px;box-sizing:content-box}
.clc-stories small{max-width:72px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px}
.clc-stories button:hover .ring{transform:scale(1.06)}
.clc-stories button:focus-visible{outline:2px solid #B9F36B;outline-offset:3px;border-radius:12px}
@media (prefers-reduced-motion:reduce){.clc-stories .ring{transition:none}}`,
js:`(function(){
var s=document.querySelector('[data-stories]');if(!s)return;
s.querySelectorAll('button:not(.add)').forEach(function(b){b.setAttribute('aria-label','View story from '+b.querySelector('small').textContent+(b.classList.contains('seen')?' (seen)':''));b.addEventListener('click',function(){b.classList.add('seen');b.setAttribute('aria-label','View story from '+b.querySelector('small').textContent+' (seen)');})});
})();`});

R({c:'community', n:'Profile Header with Cover', d:'A social profile header with cover image, overlapping avatar, bio, follower stats and a Follow / Following toggle.', l:'Medium', s:'.clc-prof', p:'center', tags:['profile','cover','follow'],
h:`<section class="clc-prof" data-prof>
  <div class="cover"><img src="{{IMG}}" alt=""></div>
  <div class="row"><img class="av" src="{{IMG}}" alt="Lena Schmidt"><button type="button" aria-pressed="false">Follow</button></div>
  <h2>Lena Schmidt <span class="ver" title="Verified" aria-label="Verified">&#10003;</span></h2>
  <p class="handle">@lena.design · Berlin</p>
  <p>Brand + web designer. I build funnels that feel like magazines. Currently: Codely ambassador.</p>
  <ul><li><b>142</b> Posts</li><li><b data-f>12.4k</b> Followers</li><li><b>381</b> Following</li></ul>
</section>`,
css:`.clc-prof{box-sizing:border-box;width:min(480px,100%);padding:0 20px 20px;border-radius:20px;background:#22272B;border:1px solid #343A3F;overflow:hidden;color:#C9CDD1;font:14px/1.5 Inter,system-ui,sans-serif}
.clc-prof .cover{margin:0 -20px;height:130px;background:linear-gradient(120deg,#B9F36B,#A78BFA)}
.clc-prof .cover img{width:100%;height:100%;object-fit:cover;mix-blend-mode:multiply;opacity:.6}
.clc-prof .row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:-44px}
.clc-prof .av{width:88px;height:88px;border-radius:50%;border:4px solid #22272B;object-fit:cover;background:#2B3136}
.clc-prof button{padding:9px 20px;border-radius:999px;border:1px solid #B9F36B;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer;min-width:110px}
.clc-prof button[aria-pressed=true]{background:transparent;color:#F5F5F0;border-color:#343A3F}
.clc-prof button[aria-pressed=true]:hover{border-color:#FF7777;color:#FF7777}
.clc-prof button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
.clc-prof h2{margin:12px 0 0;color:#F5F5F0;font:700 22px "Space Grotesk",Inter,sans-serif}
.clc-prof .ver{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#A78BFA;color:#151719;font-size:12px;vertical-align:middle}
.clc-prof .handle{margin:0 0 10px;color:#7A828A}
.clc-prof p{margin:0 0 12px}
.clc-prof ul{display:flex;gap:20px;list-style:none;margin:0;padding:0}
.clc-prof ul b{color:#F5F5F0}`,
js:`(function(){
var p=document.querySelector('[data-prof]');if(!p)return;
var b=p.querySelector('button'),f=p.querySelector('[data-f]');
b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'Following':'Follow';f.textContent=on?'12.5k':'12.4k';});
b.addEventListener('mouseenter',function(){if(b.getAttribute('aria-pressed')==='true')b.textContent='Unfollow'});
b.addEventListener('mouseleave',function(){if(b.getAttribute('aria-pressed')==='true')b.textContent='Following'});
})();`});

R({c:'community', n:'Chat Message Thread', d:'A messenger-style conversation with incoming and outgoing bubbles, a typing indicator, read receipts and a send box.', l:'Medium', s:'.clc-chat', p:'center', tags:['chat','messages','bubbles'],
h:`<section class="clc-chat" data-chat aria-label="Chat with Maya">
  <header><span class="av">MJ</span><div><b>Maya J.</b><small>Online</small></div></header>
  <ol class="log" aria-live="polite">
    <li class="in">Hey! Did the new hero section go live?</li>
    <li class="out">Yes, just published it &#127881;<small>Read 9:41</small></li>
    <li class="in">Looks amazing. Can you share the code?</li>
  </ol>
  <form><label for="clc-chat-in" class="clc-sr">Message</label><input id="clc-chat-in" placeholder="Type a message…" autocomplete="off"><button type="submit" aria-label="Send">&#10148;</button></form>
</section>`,
css:`.clc-chat{box-sizing:border-box;display:flex;flex-direction:column;width:min(400px,100%);height:440px;border-radius:20px;background:#22272B;border:1px solid #343A3F;overflow:hidden;font:14px/1.45 Inter,system-ui,sans-serif;color:#F5F5F0}
.clc-chat header{display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid #343A3F}
.clc-chat .av{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#B9F36B;color:#151719;font-weight:700;font-size:12px}
.clc-chat header b{display:block}.clc-chat header small{color:#B9F36B;font-size:12px}
.clc-chat .log{flex:1;display:flex;flex-direction:column;gap:8px;margin:0;padding:16px;list-style:none;overflow-y:auto}
.clc-chat li{max-width:78%;padding:10px 14px;border-radius:18px;animation:clc-msg .25s ease}
.clc-chat .in{align-self:flex-start;background:#2B3136;border-bottom-left-radius:6px}
.clc-chat .out{align-self:flex-end;background:#B9F36B;color:#151719;border-bottom-right-radius:6px}
.clc-chat li small{display:block;margin-top:2px;font-size:11px;opacity:.65;text-align:right}
.clc-chat .typing{display:flex;gap:4px;padding:14px}
.clc-chat .typing i{width:7px;height:7px;border-radius:50%;background:#92999F;animation:clc-typ 1s infinite}
.clc-chat .typing i:nth-child(2){animation-delay:.15s}.clc-chat .typing i:nth-child(3){animation-delay:.3s}
.clc-chat form{display:flex;gap:8px;padding:12px;border-top:1px solid #343A3F}
.clc-chat input{flex:1;padding:11px 14px;border-radius:999px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:14px Inter,sans-serif}
.clc-chat input:focus{outline:none;border-color:#B9F36B}
.clc-chat form button{width:42px;height:42px;border:0;border-radius:50%;background:#B9F36B;color:#151719;font-size:16px;cursor:pointer}
.clc-chat form button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
.clc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@keyframes clc-msg{from{opacity:0;transform:translateY(8px)}}@keyframes clc-typ{50%{transform:translateY(-4px);opacity:.5}}
@media (prefers-reduced-motion:reduce){.clc-chat li,.clc-chat .typing i{animation:none}}`,
js:`(function(){
var c=document.querySelector('[data-chat]');if(!c)return;
var log=c.querySelector('.log'),inp=c.querySelector('input');
function add(cls,t){var li=document.createElement('li');li.className=cls;li.textContent=t;log.appendChild(li);log.scrollTop=log.scrollHeight;return li;}
c.querySelector('form').addEventListener('submit',function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;add('out',v);inp.value='';
var t=document.createElement('li');t.className='in typing';t.setAttribute('aria-label','Maya is typing');t.innerHTML='<i></i><i></i><i></i>';setTimeout(function(){log.appendChild(t);log.scrollTop=log.scrollHeight;},500);
setTimeout(function(){t.remove();add('in','Got it, thanks! \\ud83d\\ude4c');},1800);});
})();`});

R({c:'community', n:'Who to Follow Card', d:'Suggested accounts list with avatar, name, mutuals and individual Follow buttons that toggle state.', l:'Easy', s:'.clc-wtf', p:'center', tags:['suggestions','follow','sidebar'],
h:`<section class="clc-wtf" data-wtf aria-labelledby="clc-wtf-h">
  <h3 id="clc-wtf-h">Who to follow</h3>
  <ul>
    <li><span class="av" style="background:#A78BFA">PN</span><div><b>Priya Nair</b><small>Followed by Maya + 4</small></div><button type="button" aria-pressed="false">Follow</button></li>
    <li><span class="av" style="background:#5EE7F5">JL</span><div><b>Jordan Lee</b><small>Funnel strategist</small></div><button type="button" aria-pressed="false">Follow</button></li>
    <li><span class="av" style="background:#F5C76B">SO</span><div><b>Sam Ortiz</b><small>Followed by Ravi</small></div><button type="button" aria-pressed="false">Follow</button></li>
  </ul>
  <a href="#">Show more</a>
</section>`,
css:`.clc-wtf{box-sizing:border-box;width:min(360px,100%);padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font:14px Inter,system-ui,sans-serif}
.clc-wtf h3{margin:0 0 10px;font:700 17px "Space Grotesk",Inter,sans-serif}
.clc-wtf ul{list-style:none;margin:0;padding:0}
.clc-wtf li{display:flex;align-items:center;gap:12px;padding:10px 0}
.clc-wtf .av{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;color:#151719;font-weight:700;font-size:12px;flex:none}
.clc-wtf li div{flex:1;min-width:0}.clc-wtf b{display:block}.clc-wtf small{color:#7A828A;font-size:12.5px}
.clc-wtf button{padding:7px 14px;border-radius:999px;border:0;background:#F5F5F0;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer;min-width:92px}
.clc-wtf button[aria-pressed=true]{background:transparent;border:1px solid #343A3F;color:#F5F5F0}
.clc-wtf button:focus-visible,.clc-wtf a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clc-wtf a{color:#B9F36B;text-decoration:none;font-size:13.5px}`,
js:`(function(){
var w=document.querySelector('[data-wtf]');if(!w)return;
w.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);b.textContent=on?'Following':'Follow';})});
})();`});

R({c:'community', n:'Emoji Reaction Bar', d:'Slack-style reaction chips with counts; click to add or remove your reaction, plus an emoji picker popover.', l:'Medium', s:'.clc-react', p:'center', tags:['reactions','emoji','chips'],
h:`<div class="clc-react" data-react>
  <p>Big launch day! The new component batch is live. &#128640;</p>
  <div class="chips">
    <button type="button" aria-pressed="true" data-e="&#128293;">&#128293; <b>8</b></button>
    <button type="button" aria-pressed="false" data-e="&#127881;">&#127881; <b>5</b></button>
    <button type="button" aria-pressed="false" data-e="&#128079;">&#128079; <b>3</b></button>
    <button type="button" class="more" aria-expanded="false" aria-label="Add reaction">&#9786;+</button>
    <div class="pick" hidden role="group" aria-label="Pick a reaction"><button type="button">&#128525;</button><button type="button">&#128175;</button><button type="button">&#128064;</button><button type="button">&#129321;</button><button type="button">&#128588;</button></div>
  </div>
</div>`,
css:`.clc-react{box-sizing:border-box;width:min(440px,100%);padding:16px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font:14px Inter,system-ui,sans-serif}
.clc-react p{margin:0 0 12px}
.clc-react .chips{position:relative;display:flex;flex-wrap:wrap;gap:6px}
.clc-react .chips>button{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;border:1px solid #343A3F;background:#1E2226;color:#F5F5F0;font:14px Inter,sans-serif;cursor:pointer;transition:transform .15s}
.clc-react .chips>button b{font-size:12.5px;color:#C9CDD1}
.clc-react .chips>button[aria-pressed=true]{border-color:#B9F36B;background:rgba(185,243,107,.12)}
.clc-react .chips>button[aria-pressed=true] b{color:#B9F36B}
.clc-react .chips>button:active{transform:scale(.92)}
.clc-react .more{color:#92999F!important}
.clc-react .pick{position:absolute;top:calc(100% + 8px);left:0;display:flex;gap:2px;padding:6px;border-radius:12px;background:#2B3136;border:1px solid #343A3F;box-shadow:0 12px 30px rgba(0,0,0,.4)}
.clc-react .pick[hidden]{display:none}
.clc-react .pick button{width:36px;height:36px;border:0;border-radius:8px;background:none;font-size:20px;cursor:pointer}
.clc-react .pick button:hover{background:#343A3F}
.clc-react button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clc-react,.clc-react *,.clc-react::before,.clc-react::after,.clc-react *::before,.clc-react *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-react]');if(!w)return;
var chips=w.querySelector('.chips'),more=w.querySelector('.more'),pick=w.querySelector('.pick');
function label(b){b.setAttribute('aria-label',b.dataset.e+' '+b.querySelector('b').textContent+' reactions'+(b.getAttribute('aria-pressed')==='true'?', including you':''));}
function toggle(b){var on=b.getAttribute('aria-pressed')!=='true',n=b.querySelector('b'),v=+n.textContent+(on?1:-1);if(v<=0){b.remove();return;}n.textContent=v;b.setAttribute('aria-pressed',on);label(b);}
chips.querySelectorAll('[data-e]').forEach(label);
chips.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.e&&b.parentNode===chips)toggle(b);else if(b===more){var o=pick.hidden;pick.hidden=!o;more.setAttribute('aria-expanded',o);if(o)pick.querySelector('button').focus();}
else if(pick.contains(b)){var em=b.textContent,ex=[].filter.call(chips.querySelectorAll('[data-e]'),function(x){return x.dataset.e===em})[0];if(ex){if(ex.getAttribute('aria-pressed')!=='true')toggle(ex);}else{var nb=document.createElement('button');nb.type='button';nb.dataset.e=em;nb.setAttribute('aria-pressed','true');nb.innerHTML=em+' <b>1</b>';label(nb);chips.insertBefore(nb,more);}pick.hidden=true;more.setAttribute('aria-expanded','false');more.focus();}});
})();`});

R({c:'community', n:'Notification Center List', d:'A grouped notifications panel (Today / Earlier) with type icons, unread dots, filter tabs and mark-as-read on click.', l:'Medium', s:'.clc-notif', p:'center', tags:['notifications','inbox','list'],
h:`<section class="clc-notif" data-notif aria-labelledby="clc-notif-h">
  <header><h3 id="clc-notif-h">Notifications</h3><div class="f" role="group" aria-label="Filter"><button type="button" aria-pressed="true" data-f="all">All</button><button type="button" aria-pressed="false" data-f="unread">Unread</button></div></header>
  <h4>Today</h4>
  <ul>
    <li class="un" tabindex="0"><i class="lk" aria-hidden="true">&#9829;</i><p><b>Maya</b> liked your component <em>Bento Hero</em><small>12m</small></p></li>
    <li class="un" tabindex="0"><i class="cm" aria-hidden="true">&#128172;</i><p><b>Ravi</b> commented: "Can I use this in Wix?"<small>1h</small></p></li>
  </ul>
  <h4>Earlier</h4>
  <ul>
    <li tabindex="0"><i class="fo" aria-hidden="true">&#43;</i><p><b>Lena</b> started following you<small>Yesterday</small></p></li>
    <li tabindex="0"><i class="sy" aria-hidden="true">&#9881;</i><p>Your export <b>Spring Sale</b> is ready to download<small>2d</small></p></li>
  </ul>
</section>`,
css:`.clc-notif{box-sizing:border-box;width:min(420px,100%);padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#C9CDD1;font:14px/1.45 Inter,system-ui,sans-serif}
.clc-notif header{display:flex;justify-content:space-between;align-items:center}
.clc-notif h3{margin:0;color:#F5F5F0;font:700 17px "Space Grotesk",Inter,sans-serif}
.clc-notif .f{display:flex;padding:3px;border-radius:999px;background:#151719}
.clc-notif .f button{padding:5px 12px;border:0;border-radius:999px;background:none;color:#92999F;font:600 12.5px Inter,sans-serif;cursor:pointer}
.clc-notif .f button[aria-pressed=true]{background:#2B3136;color:#F5F5F0}
.clc-notif h4{margin:16px 0 6px;color:#7A828A;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.clc-notif ul{list-style:none;margin:0;padding:0}
.clc-notif li{position:relative;display:flex;gap:12px;padding:10px;border-radius:12px;cursor:pointer}
.clc-notif li:hover{background:#2B3136}
.clc-notif li:focus-visible{outline:2px solid #B9F36B}
.clc-notif li.un::after{content:"";position:absolute;right:10px;top:16px;width:8px;height:8px;border-radius:50%;background:#B9F36B}
.clc-notif i{flex:none;display:grid;place-items:center;width:34px;height:34px;border-radius:50%;font-style:normal;font-size:14px}
.clc-notif .lk{background:rgba(255,119,119,.15);color:#FF7777}.clc-notif .cm{background:rgba(167,139,250,.16);color:#A78BFA}.clc-notif .fo{background:rgba(185,243,107,.14);color:#B9F36B}.clc-notif .sy{background:#2B3136;color:#C9CDD1}
.clc-notif p{margin:0;padding-right:18px}.clc-notif b{color:#F5F5F0}.clc-notif em{color:#B9F36B;font-style:normal}
.clc-notif small{display:block;color:#7A828A;font-size:12px}
.clc-notif.only-un li:not(.un){display:none}`,
js:`(function(){
var w=document.querySelector('[data-notif]');if(!w)return;
w.querySelectorAll('.f button').forEach(function(b){b.addEventListener('click',function(){w.querySelectorAll('.f button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});w.classList.toggle('only-un',b.dataset.f==='unread');})});
w.querySelectorAll('li').forEach(function(li){function rd(){li.classList.remove('un')}li.addEventListener('click',rd);li.addEventListener('keydown',function(e){if(e.key==='Enter')rd()})});
})();`});

R({c:'community', n:'Live Poll Card', d:'A social poll: pick an option to vote, then animated result bars reveal percentages with your choice highlighted.', l:'Medium', s:'.clc-poll', p:'center', tags:['poll','vote','engagement'],
h:`<form class="clc-poll" data-poll>
  <fieldset><legend>Which builder do you use most?</legend>
    <label data-v="412"><input type="radio" name="clc-poll" value="WordPress"><span>WordPress</span></label>
    <label data-v="268"><input type="radio" name="clc-poll" value="Systeme.io"><span>Systeme.io</span></label>
    <label data-v="190"><input type="radio" name="clc-poll" value="Webflow"><span>Webflow</span></label>
    <label data-v="130"><input type="radio" name="clc-poll" value="Shopify"><span>Shopify</span></label>
  </fieldset>
  <p role="status"><span data-n>1,000</span> votes · 2 days left</p>
</form>`,
css:`.clc-poll{box-sizing:border-box;width:min(420px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font:14px Inter,system-ui,sans-serif}
.clc-poll fieldset{margin:0;padding:0;border:0;display:grid;gap:8px}
.clc-poll legend{margin-bottom:12px;font:700 17px "Space Grotesk",Inter,sans-serif}
.clc-poll label{position:relative;display:flex;justify-content:space-between;padding:12px 14px;border-radius:12px;border:1px solid #343A3F;cursor:pointer;overflow:hidden;transition:border-color .2s}
.clc-poll label:hover{border-color:#B9F36B}
.clc-poll input{position:absolute;opacity:0}
.clc-poll label:has(:focus-visible){outline:2px solid #B9F36B;outline-offset:2px}
.clc-poll label span{position:relative;z-index:1}
.clc-poll label::before{content:"";position:absolute;inset:0 auto 0 0;width:0;background:#2B3136;transition:width .8s cubic-bezier(.2,.7,.2,1)}
.clc-poll label::after{content:attr(data-pct);position:relative;z-index:1;color:#C9CDD1;font-weight:700;opacity:0;transition:opacity .4s .3s}
.clc-poll.voted label{cursor:default}
.clc-poll.voted label::before{width:var(--w)}
.clc-poll.voted label::after{opacity:1}
.clc-poll.voted label:has(:checked){border-color:#B9F36B}
.clc-poll.voted label:has(:checked)::before{background:rgba(185,243,107,.22)}
.clc-poll p{margin:12px 0 0;color:#7A828A;font-size:12.5px}
@media (prefers-reduced-motion:reduce){.clc-poll label::before,.clc-poll label::after{transition:none}}`,
js:`(function(){
var f=document.querySelector('[data-poll]');if(!f)return;
var ls=[].slice.call(f.querySelectorAll('label'));
f.addEventListener('change',function(e){if(f.classList.contains('voted'))return;var lab=e.target.closest('label');lab.dataset.v=+lab.dataset.v+1;var tot=ls.reduce(function(s,l){return s+ +l.dataset.v},0);
ls.forEach(function(l){var p=Math.round(l.dataset.v/tot*100);l.style.setProperty('--w',p+'%');l.dataset.pct=p+'%';l.querySelector('input').disabled=l!==lab;});
f.classList.add('voted');f.querySelector('[data-n]').textContent=tot.toLocaleString();f.querySelector('p').insertAdjacentText('afterbegin','You voted '+e.target.value+'. ');});
})();`});

R({c:'community', n:'Community Feed Layout', d:'A three-column community layout: left nav, centre feed with a composer, right sidebar with trending topics. Collapses on mobile.', l:'Advanced', s:'.clc-feed', p:'full', tags:['feed','layout','community'],
h:`<div class="clc-feed">
  <nav aria-label="Community"><a href="#" aria-current="page">&#8962; Home</a><a href="#"># Explore</a><a href="#">&#9993; Messages</a><a href="#">&#9733; Saved</a></nav>
  <main>
    <form class="compose"><span class="av">You</span><label for="clc-feed-in" class="clc-sr">Share something</label><textarea id="clc-feed-in" rows="2" placeholder="Share a win with the community…"></textarea><button type="submit">Post</button></form>
    <article><b>Maya J.</b> <small>· 2h</small><p>Just hit 1,000 subscribers with the two-step opt-in popup!</p></article>
    <article><b>Ravi T.</b> <small>· 5h</small><p>Anyone tried the new bento grids in Shopify? Looking for tips.</p></article>
  </main>
  <aside><h3>Trending</h3><ol><li><a href="#">#bentogrids</a><small>214 posts</small></li><li><a href="#">#systemeio</a><small>180 posts</small></li><li><a href="#">#darkmode</a><small>96 posts</small></li></ol></aside>
</div>`,
css:`.clc-feed{display:grid;grid-template-columns:180px minmax(0,1fr) 220px;gap:18px;padding:20px;background:#151719;color:#C9CDD1;font:14px/1.5 Inter,system-ui,sans-serif}
.clc-feed>*{min-width:0}
.clc-feed nav{display:flex;flex-direction:column;gap:2px;position:sticky;top:20px;align-self:start}
.clc-feed nav a{padding:10px 12px;border-radius:10px;color:#C9CDD1;text-decoration:none;font-weight:600}
.clc-feed nav a:hover{background:#22272B}
.clc-feed nav a[aria-current=page]{background:rgba(185,243,107,.12);color:#B9F36B}
.clc-feed main{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-content:start}
.clc-feed .compose{display:flex;gap:10px;align-items:flex-start;padding:14px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clc-feed .av{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#A78BFA;color:#151719;font-size:11px;font-weight:700}
.clc-feed textarea{flex:1;min-width:0;resize:vertical;padding:8px;border:0;background:none;color:#F5F5F0;font:14px Inter,sans-serif}
.clc-feed textarea:focus{outline:none}
.clc-feed .compose:focus-within{border-color:#B9F36B}
.clc-feed .compose button{padding:8px 16px;border:0;border-radius:999px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}
.clc-feed article{padding:16px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clc-feed article b{color:#F5F5F0}.clc-feed small{color:#7A828A}
.clc-feed article p{margin:6px 0 0}
.clc-feed aside{padding:16px;border-radius:16px;background:#22272B;border:1px solid #343A3F;align-self:start}
.clc-feed aside h3{margin:0 0 8px;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.clc-feed aside ol{margin:0;padding-left:18px}.clc-feed aside li{padding:6px 0}
.clc-feed aside a{display:block;color:#F5F5F0;font-weight:600;text-decoration:none}
.clc-feed a:focus-visible,.clc-feed button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (max-width:860px){.clc-feed{grid-template-columns:1fr}.clc-feed nav{position:static;flex-direction:row;overflow-x:auto}.clc-feed aside{order:3}}`,
js:`(function(){
var f=document.querySelector('.clc-feed .compose');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();var t=f.querySelector('textarea'),v=t.value.trim();if(!v)return;var a=document.createElement('article');a.innerHTML='<b>You</b> <small>\\u00b7 now</small><p></p>';a.querySelector('p').textContent=v;f.after(a);t.value='';});
})();`});

/* ================= HERO SECTIONS ================= */
R({c:'heroes', n:'Product Screenshot Hero', d:'Centered hero with headline, two CTAs and a large app screenshot in a browser frame that tilts flat as you scroll.', l:'Medium', s:'.clc-shot', p:'full', tags:['hero','saas','screenshot'],
h:`<section class="clc-shot" data-shot>
  <span class="pill">&#10024; New: AI Studio</span>
  <h1>The fastest way to build pages that convert</h1>
  <p>450+ ready-to-paste components for every major page builder.</p>
  <div class="cta"><a href="#" class="p">Start free</a><a href="#" class="s">Watch demo &#9654;</a></div>
  <div class="frame"><div class="bar" aria-hidden="true"><i></i><i></i><i></i></div><img src="{{IMG}}" alt="Codely dashboard screenshot"></div>
</section>`,
css:`.clc-shot{padding:64px 24px 40px;text-align:center;background:radial-gradient(ellipse at 50% 0,rgba(167,139,250,.25),transparent 60%),#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif;overflow:hidden;perspective:1200px}
.clc-shot .pill{display:inline-block;padding:6px 14px;border-radius:999px;border:1px solid #343A3F;background:#22272B;font-size:13px;color:#C9CDD1}
.clc-shot h1{max-width:760px;margin:18px auto 14px;font:700 clamp(32px,6vw,60px)/1.05 "Space Grotesk",Inter,sans-serif;letter-spacing:-.02em}
.clc-shot p{max-width:520px;margin:0 auto 26px;color:#92999F;font-size:17px}
.clc-shot .cta{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:48px}
.clc-shot .cta a{padding:13px 24px;border-radius:10px;font-weight:700;text-decoration:none}
.clc-shot .p{background:#B9F36B;color:#151719}.clc-shot .s{border:1px solid #343A3F;color:#F5F5F0}
.clc-shot a:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
.clc-shot .frame{max-width:960px;margin:0 auto;border-radius:16px;border:1px solid #343A3F;background:#22272B;overflow:hidden;box-shadow:0 40px 100px rgba(167,139,250,.2);transform:rotateX(calc(var(--t,1)*22deg));transform-origin:50% 0;transition:transform .1s linear}
.clc-shot .bar{display:flex;gap:6px;padding:10px 14px;border-bottom:1px solid #343A3F}
.clc-shot .bar i{width:10px;height:10px;border-radius:50%;background:#343A3F}
.clc-shot .frame img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#1E2226}
@media (prefers-reduced-motion:reduce){.clc-shot .frame{transform:none}}`,
js:`(function(){
var s=document.querySelector('[data-shot]');if(!s)return;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
var f=s.querySelector('.frame');
function u(){var r=f.getBoundingClientRect(),t=Math.min(1,Math.max(0,(r.top-innerHeight*.2)/(innerHeight*.6)));s.style.setProperty('--t',t.toFixed(3))}
addEventListener('scroll',u,{passive:true});u();
})();`});

R({c:'heroes', n:'Stats Strip Hero', d:'Left-aligned hero with a headline, sub copy and CTA, followed by a row of three proof stats with dividers.', l:'Easy', s:'.clc-sh', p:'full', tags:['hero','stats','social-proof'],
h:`<section class="clc-sh">
  <div class="in">
    <h1>Launch pages <span>10× faster</span> without touching code</h1>
    <p>Copy, paste and publish beautiful sections on Systeme.io, WordPress, Shopify and more.</p>
    <a href="#">Browse the library &#8594;</a>
    <dl><div><dt>Components</dt><dd>450+</dd></div><div><dt>Makers</dt><dd>12k</dd></div><div><dt>Avg. rating</dt><dd>4.9&#9733;</dd></div></dl>
  </div>
</section>`,
css:`.clc-sh{padding:72px 24px;background:linear-gradient(180deg,#151719,#1A1D20);color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.clc-sh .in{max-width:880px;margin:0 auto}
.clc-sh h1{margin:0 0 16px;font:700 clamp(34px,6vw,64px)/1.05 "Space Grotesk",Inter,sans-serif;letter-spacing:-.02em}
.clc-sh h1 span{background:linear-gradient(90deg,#B9F36B,#A78BFA);-webkit-background-clip:text;background-clip:text;color:transparent}
.clc-sh p{max-width:560px;margin:0 0 28px;color:#92999F;font-size:18px;line-height:1.6}
.clc-sh a{display:inline-block;padding:14px 24px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.clc-sh a:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
.clc-sh dl{display:flex;flex-wrap:wrap;gap:0;margin:48px 0 0}
.clc-sh dl div{padding:0 32px;border-left:1px solid #343A3F}.clc-sh dl div:first-child{padding-left:0;border:0}
.clc-sh dt{color:#7A828A;font-size:13px}
.clc-sh dd{margin:4px 0 0;font:700 36px "Space Grotesk",sans-serif}
@media (max-width:560px){.clc-sh dl{gap:16px}.clc-sh dl div{padding:0;border:0;flex:1 1 40%}}`, js:''});

R({c:'heroes', n:'Kinetic Marquee Hero', d:'A bold hero where two rows of giant words scroll in opposite directions behind a centred CTA card.', l:'Medium', s:'.clc-km', p:'full', tags:['hero','marquee','kinetic-type'],
h:`<section class="clc-km">
  <div class="rows" aria-hidden="true">
    <div class="r"><span>DESIGN · BUILD · LAUNCH · GROW · DESIGN · BUILD · LAUNCH · GROW ·&nbsp;</span><span>DESIGN · BUILD · LAUNCH · GROW · DESIGN · BUILD · LAUNCH · GROW ·&nbsp;</span></div>
    <div class="r rev"><span>CONVERT · SELL · SCALE · REPEAT · CONVERT · SELL · SCALE · REPEAT ·&nbsp;</span><span>CONVERT · SELL · SCALE · REPEAT · CONVERT · SELL · SCALE · REPEAT ·&nbsp;</span></div>
  </div>
  <div class="card"><h1>Your next launch starts here</h1><p>Components, templates and an AI assistant in one place.</p><a href="#">Get started free</a></div>
</section>`,
css:`.clc-km{position:relative;display:grid;place-items:center;min-height:460px;padding:40px 20px;background:#151719;overflow:hidden;font-family:Inter,system-ui,sans-serif}
.clc-km .rows{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:10px;transform:rotate(-6deg) scale(1.1)}
.clc-km .r{display:flex;width:max-content;animation:clc-km 30s linear infinite}
.clc-km .r.rev{animation-direction:reverse}
.clc-km .r span{font:800 clamp(56px,10vw,120px)/1 "Space Grotesk",sans-serif;color:transparent;-webkit-text-stroke:1.5px #343A3F;white-space:nowrap}
.clc-km .r.rev span{-webkit-text-stroke-color:rgba(185,243,107,.35)}
.clc-km .card{position:relative;max-width:480px;padding:32px;border-radius:20px;background:rgba(34,39,43,.88);border:1px solid #343A3F;backdrop-filter:blur(10px);text-align:center;color:#F5F5F0}
.clc-km h1{margin:0 0 10px;font:700 clamp(26px,4vw,38px)/1.1 "Space Grotesk",Inter,sans-serif}
.clc-km p{margin:0 0 20px;color:#92999F}
.clc-km a{display:inline-block;padding:13px 24px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.clc-km a:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
@keyframes clc-km{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.clc-km .r{animation:none}}`, js:''});

R({c:'heroes', n:'Minimal Serif Editorial Hero', d:'A calm, magazine-like hero with a large serif headline, small caps label, hairline rules and a single text link.', l:'Easy', s:'.clc-serif', p:'full', tags:['hero','editorial','serif','minimal'],
h:`<section class="clc-serif">
  <p class="lbl">Issue 12 · Winter 2026</p>
  <h1>Good design is <em>quiet</em> until it needs to be loud.</h1>
  <div class="foot"><p>A field guide to building pages with restraint, by the Codely studio.</p><a href="#">Read the guide &#8594;</a></div>
</section>`,
css:`.clc-serif{padding:80px 24px;background:#F5F5F0;color:#151719;font-family:Inter,system-ui,sans-serif}
.clc-serif>*{max-width:900px;margin-left:auto;margin-right:auto}
.clc-serif .lbl{margin-bottom:28px;padding-bottom:14px;border-bottom:1px solid #151719;font-size:12px;letter-spacing:.14em;text-transform:uppercase}
.clc-serif h1{margin-top:0;margin-bottom:40px;font:400 clamp(38px,7vw,84px)/1.02 Georgia,"Times New Roman",serif;letter-spacing:-.02em}
.clc-serif em{font-style:italic;color:#6B4FD8}
.clc-serif .foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:16px;padding-top:14px;border-top:1px solid #151719}
.clc-serif .foot p{max-width:420px;margin:0;color:#4A4F55}
.clc-serif a{color:#151719;font-weight:700;text-decoration:none;border-bottom:2px solid #B9F36B}
.clc-serif a:hover{background:#B9F36B}
.clc-serif a:focus-visible{outline:2px solid #151719;outline-offset:3px}`, js:''});

R({c:'heroes', n:'Bento Hero Grid', d:'A hero where the headline tile sits inside a bento grid with image, testimonial and stat tiles around it.', l:'Medium', s:'.clc-bh', p:'full', tags:['hero','bento','grid'],
h:`<section class="clc-bh">
  <div class="main"><span>Codely 2.0</span><h1>Build the page. Skip the grind.</h1><a href="#">Start building</a></div>
  <div class="img"><img src="{{IMG}}" alt="Designer using Codely on a laptop"></div>
  <blockquote>"Cut our launch time from two weeks to two days."<cite>Priya, founder of Loop</cite></blockquote>
  <div class="stat"><b>4.9&#9733;</b><small>from 2,300 reviews</small></div>
</section>`,
css:`.clc-bh{display:grid;grid-template-columns:1.4fr 1fr 1fr;grid-template-rows:auto auto;gap:12px;padding:24px;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.clc-bh>*{border-radius:22px;background:#22272B;border:1px solid #343A3F;overflow:hidden}
.clc-bh .main{grid-row:span 2;display:flex;flex-direction:column;justify-content:flex-end;padding:32px;background:radial-gradient(circle at 20% 10%,rgba(185,243,107,.25),#22272B 55%)}
.clc-bh .main span{color:#B9F36B;font-weight:700;font-size:13px}
.clc-bh h1{margin:10px 0 22px;font:700 clamp(32px,5vw,54px)/1.02 "Space Grotesk",Inter,sans-serif;letter-spacing:-.02em}
.clc-bh .main a{align-self:flex-start;padding:13px 22px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.clc-bh a:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
.clc-bh .img{grid-column:span 2;min-height:200px}
.clc-bh .img img{width:100%;height:100%;object-fit:cover;background:#2B3136}
.clc-bh blockquote{margin:0;padding:22px;font:600 16px/1.4 "Space Grotesk",Inter,sans-serif}
.clc-bh cite{display:block;margin-top:10px;color:#92999F;font:400 13px Inter,sans-serif;font-style:normal}
.clc-bh .stat{display:flex;flex-direction:column;justify-content:center;padding:22px;background:linear-gradient(160deg,rgba(167,139,250,.3),#22272B)}
.clc-bh .stat b{font:700 38px "Space Grotesk",sans-serif}.clc-bh .stat small{color:#C9CDD1}
@media (max-width:760px){.clc-bh{grid-template-columns:1fr 1fr}.clc-bh .main{grid-column:span 2;grid-row:auto}}`, js:''});

R({c:'heroes', n:'App Download Hero', d:'Mobile app hero with phone mockup, App Store / Google Play badges, rating and a floating notification card.', l:'Medium', s:'.clc-app', p:'full', tags:['hero','mobile-app','download'],
h:`<section class="clc-app">
  <div class="copy">
    <h1>Your habits, <span>finally on track</span></h1>
    <p>Daily nudges, streaks and insights that keep you going. Free on iOS and Android.</p>
    <div class="stores"><a href="#"><small>Download on the</small><b>App Store</b></a><a href="#"><small>Get it on</small><b>Google Play</b></a></div>
    <p class="rate">&#9733;&#9733;&#9733;&#9733;&#9733; <span>4.8 · 50k+ ratings</span></p>
  </div>
  <div class="phone" aria-hidden="true"><div class="screen"><i></i><i></i><i></i><i class="w"></i></div><div class="note">&#128293; 21-day streak!</div></div>
</section>`,
css:`.clc-app{display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:32px;padding:56px 32px;background:radial-gradient(circle at 80% 50%,rgba(185,243,107,.15),transparent 50%),#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif;overflow:hidden}
.clc-app h1{margin:0 0 14px;font:700 clamp(32px,5vw,56px)/1.05 "Space Grotesk",Inter,sans-serif}
.clc-app h1 span{color:#B9F36B}
.clc-app p{max-width:460px;margin:0 0 24px;color:#92999F;font-size:17px}
.clc-app .stores{display:flex;flex-wrap:wrap;gap:10px}
.clc-app .stores a{display:flex;flex-direction:column;padding:8px 18px;border-radius:12px;background:#F5F5F0;color:#151719;text-decoration:none;line-height:1.15}
.clc-app .stores small{font-size:11px}.clc-app .stores b{font-size:17px}
.clc-app .stores a:focus-visible{outline:2px solid #B9F36B;outline-offset:3px}
.clc-app .rate{margin:18px 0 0;color:#F5C76B}.clc-app .rate span{color:#92999F;font-size:14px}
.clc-app .phone{position:relative;justify-self:center;width:240px;height:480px;padding:12px;border-radius:40px;background:#0E1012;border:2px solid #343A3F;box-shadow:0 40px 80px rgba(0,0,0,.5);animation:clc-float 6s ease-in-out infinite}
.clc-app .screen{display:grid;gap:12px;align-content:start;height:100%;padding:40px 16px;border-radius:30px;background:linear-gradient(180deg,#22272B,#1A1D20)}
.clc-app .screen i{height:56px;border-radius:14px;background:#2B3136}
.clc-app .screen i:first-child{background:rgba(185,243,107,.25)}.clc-app .screen .w{height:120px;background:rgba(167,139,250,.22)}
.clc-app .note{position:absolute;left:-60px;top:120px;padding:12px 16px;border-radius:14px;background:#F5F5F0;color:#151719;font-weight:700;font-size:14px;box-shadow:0 20px 40px rgba(0,0,0,.4);animation:clc-float 5s ease-in-out -2s infinite}
@keyframes clc-float{50%{transform:translateY(-12px)}}
@media (prefers-reduced-motion:reduce){.clc-app .phone,.clc-app .note{animation:none}}
@media (max-width:760px){.clc-app{grid-template-columns:1fr;text-align:center}.clc-app p{margin-left:auto;margin-right:auto}.clc-app .stores{justify-content:center}.clc-app .note{left:-20px}}`, js:''});
