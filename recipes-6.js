/* Codely UI Library — recipes part 6: Testimonials & Team, Accordions & FAQ, Tabs & Carousels, Tooltips, Alerts & Toasts */

/* ================= TESTIMONIALS & TEAM ================= */
R({c:'testimonials',n:'Fading Quote Carousel',d:'Auto-rotating quotes with dots, arrows, and pause on hover or focus.',l:'Medium',s:'.cl-tsl',
h:`<section class="cl-tsl" aria-roledescription="carousel" aria-label="Testimonials">
 <div class="cl-tsl-track">
  <blockquote class="on"><p>“My sales page went live in one afternoon. Conversions are up 38%.”</p><cite>Maria L. &middot; Course creator</cite></blockquote>
  <blockquote><p>“The best money I've spent on my funnel this year. Everything just works.”</p><cite>Jay R. &middot; Coach</cite></blockquote>
  <blockquote><p>“I paste, tweak the colour, done. My clients think I hired a designer.”</p><cite>Aisha K. &middot; Freelancer</cite></blockquote>
 </div>
 <div class="cl-tsl-nav"><button class="prev" aria-label="Previous">&larr;</button><div class="dots"></div><button class="next" aria-label="Next">&rarr;</button></div>
</section>`,
css:`.cl-tsl{width:520px;max-width:100%;padding:30px;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;text-align:center}
.cl-tsl-track{display:grid}
.cl-tsl blockquote{grid-area:1/1;margin:0;opacity:0;transform:translateY(10px);transition:.45s;pointer-events:none}
.cl-tsl blockquote.on{opacity:1;transform:none;pointer-events:auto}
.cl-tsl p{font-size:20px;line-height:1.45;margin:0 0 14px}.cl-tsl cite{color:#B9F36B;font-style:normal;font-weight:600;font-size:14px}
.cl-tsl-nav{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:22px}
.cl-tsl-nav button{width:36px;height:36px;border-radius:50%;border:1px solid #343A3F;background:#151719;color:#F5F5F0;cursor:pointer}
.cl-tsl .dots{display:flex;gap:6px}.cl-tsl .dots i{width:8px;height:8px;border-radius:999px;background:#343A3F;transition:.3s;cursor:pointer}
.cl-tsl .dots i.on{width:22px;background:#B9F36B}
@media(max-width:480px){.cl-tsl{max-width:100%}.cl-tsl,.cl-tsl *{box-sizing:border-box}}
@media (prefers-reduced-motion:reduce){.cl-tsl,.cl-tsl *,.cl-tsl::before,.cl-tsl::after,.cl-tsl *::before,.cl-tsl *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-tsl').forEach(function(s){var q=s.querySelectorAll('blockquote'),d=s.querySelector('.dots'),i=0,t;
q.forEach(function(_,k){var b=document.createElement('i');b.onclick=function(){go(k)};d.appendChild(b)});
function go(k){i=(k+q.length)%q.length;q.forEach(function(x,j){x.classList.toggle('on',j===i)});d.querySelectorAll('i').forEach(function(x,j){x.classList.toggle('on',j===i)})}
function play(){stop();if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;t=setInterval(function(){go(i+1)},5000)}function stop(){clearInterval(t)}
s.querySelector('.prev').onclick=function(){go(i-1)};s.querySelector('.next').onclick=function(){go(i+1)};
s.addEventListener('mouseenter',stop);s.addEventListener('mouseleave',play);s.addEventListener('focusin',stop);s.addEventListener('focusout',play);go(0);play();});})();`});

R({c:'testimonials',n:'Testimonial Card with Stars',d:'Single review card: star rating, quote, avatar and verified badge.',l:'Easy',s:'.cl-trc',
h:`<figure class="cl-trc"><div class="cl-trc-st" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“Codely saved me 10+ hours on my last launch. Insanely good.”</blockquote>
<figcaption><img src="{{IMG}}" alt="Daniel P."><div><b>Daniel P.</b><span>✔ Verified buyer</span></div></figcaption></figure>`,
css:`.cl-trc{width:340px;max-width:100%;margin:0;padding:24px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.cl-trc-st{color:#F5C76B;letter-spacing:3px;font-size:18px}
.cl-trc blockquote{margin:12px 0 18px;font-size:17px;line-height:1.5}
.cl-trc figcaption{display:flex;gap:12px;align-items:center}
.cl-trc img{width:44px;height:44px;border-radius:50%;object-fit:cover}
.cl-trc b{display:block}.cl-trc span{font-size:12px;color:#B9F36B}
@media(max-width:480px){.cl-trc{max-width:100%}.cl-trc,.cl-trc *{box-sizing:border-box}}`});

R({c:'testimonials',n:'Masonry Wall of Love',d:'Pinterest-style wall of short testimonials in columns.',l:'Easy',s:'.cl-wol',p:'full',
h:`<section class="cl-wol"><div>“Absolute game changer for my funnels.” <b>— Kim</b></div><div>“I was skeptical, but the countdown timer alone paid for itself in the first week. Highly recommend to anyone running launches.” <b>— Omar</b></div><div>“Clean code, easy to paste.” <b>— Lena</b></div><div>“Support answered in 5 minutes!” <b>— Raj</b></div><div>“My Systeme.io pages finally look premium. The glass hero is my favourite.” <b>— Sofia</b></div><div>“10/10.” <b>— Ben</b></div><div>“Worth every cent. The AI assistant helped me fix my mobile layout.” <b>— Grace</b></div></section>`,
css:`.cl-wol{columns:3 220px;column-gap:14px;padding:30px 5%;background:#151719}
.cl-wol div{break-inside:avoid;margin-bottom:14px;padding:18px;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;line-height:1.5}
.cl-wol div:nth-child(3n+2){border-color:rgba(185,243,107,.4)}
.cl-wol b{display:block;margin-top:10px;color:#92999F;font-weight:600;font-size:14px}`});

R({c:'testimonials',n:'Team Member Grid',d:'Team cards with photo, name, role and social links that slide up on hover.',l:'Medium',s:'.cl-team',p:'full',
h:`<section class="cl-team">
<article><img src="{{IMG}}" alt="Alex Kim"><div class="i"><h4>Alex Kim</h4><span>Founder</span><nav><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="X">𝕏</a></nav></div></article>
<article><img src="{{IMG}}" alt="Rina Cruz"><div class="i"><h4>Rina Cruz</h4><span>Design Lead</span><nav><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="X">𝕏</a></nav></div></article>
<article><img src="{{IMG}}" alt="Leo Tan"><div class="i"><h4>Leo Tan</h4><span>Engineer</span><nav><a href="#" aria-label="LinkedIn">in</a><a href="#" aria-label="X">𝕏</a></nav></div></article></section>`,
css:`.cl-team{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:16px;padding:30px 5%;background:#151719}
.cl-team article{position:relative;border-radius:18px;overflow:hidden;aspect-ratio:3/4;background:#22272B}
.cl-team img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.cl-team .i{position:absolute;left:0;right:0;bottom:0;padding:16px;background:linear-gradient(transparent,rgba(21,23,25,.95));color:#F5F5F0}
.cl-team h4{margin:0}.cl-team span{font-size:13px;color:#B9F36B}
.cl-team nav{display:flex;gap:8px;max-height:0;overflow:hidden;transition:max-height .3s,margin .3s}
.cl-team nav a{display:grid;place-items:center;width:32px;height:32px;border-radius:8px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none;font-size:13px}
.cl-team article:hover img{transform:scale(1.06)}
.cl-team article:hover nav,.cl-team article:focus-within nav{max-height:40px;margin-top:10px}
@media (prefers-reduced-motion:reduce){.cl-team,.cl-team *,.cl-team::before,.cl-team::after,.cl-team *::before,.cl-team *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'testimonials',n:'Video Testimonial Card',d:'Thumbnail with a play button that swaps in the video on click.',l:'Medium',s:'.cl-vtc',
h:`<div class="cl-vtc"><button class="cl-vtc-th" aria-label="Play testimonial from Nina"><img src="{{IMG}}" alt=""><span>▶</span></button><div class="cl-vtc-i"><b>Nina, Shopify store owner</b><p>“Revenue doubled after I rebuilt my product page.”</p></div></div>`,
css:`.cl-vtc{width:340px;max-width:100%;border-radius:18px;overflow:hidden;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.cl-vtc-th{position:relative;display:block;width:100%;aspect-ratio:16/9;border:0;padding:0;cursor:pointer;background:#151719}
.cl-vtc-th img,.cl-vtc-th video{width:100%;height:100%;object-fit:cover;display:block}
.cl-vtc-th span{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:#B9F36B;color:#151719;display:grid;place-items:center;font-size:20px;box-shadow:0 0 0 10px rgba(185,243,107,.25);transition:.2s}
.cl-vtc-th:hover span{transform:translate(-50%,-50%) scale(1.1)}
.cl-vtc-i{padding:16px 18px}.cl-vtc-i p{margin:6px 0 0;color:#92999F}
@media (prefers-reduced-motion:reduce){.cl-vtc,.cl-vtc *,.cl-vtc::before,.cl-vtc::after,.cl-vtc *::before,.cl-vtc *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-vtc-th').forEach(function(b){b.addEventListener('click',function(){
b.innerHTML='<video src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" controls autoplay playsinline></video>'},{once:true})});})();`});

R({c:'testimonials',n:'Infinite Testimonial Marquee',d:'Two rows of review cards scrolling nonstop in opposite directions.',l:'Medium',s:'.cl-tmq',p:'full',
h:`<section class="cl-tmq">
<div class="row"><div class="track"><span>“Love it!” — Ana</span><span>“So easy to use” — Ken</span><span>“Pure gold” — Mia</span><span>“10x faster” — Sam</span><span>“Love it!” — Ana</span><span>“So easy to use” — Ken</span><span>“Pure gold” — Mia</span><span>“10x faster” — Sam</span></div></div>
<div class="row rev"><div class="track"><span>“Beautiful” — Tom</span><span>“Must have” — Ivy</span><span>“Huge time saver” — Lu</span><span>“Wow” — Eli</span><span>“Beautiful” — Tom</span><span>“Must have” — Ivy</span><span>“Huge time saver” — Lu</span><span>“Wow” — Eli</span></div></div></section>`,
css:`.cl-tmq{display:grid;gap:14px;padding:30px 0;background:#151719;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.cl-tmq .track{display:flex;gap:14px;width:max-content;animation:cl-tmq 26s linear infinite}
.cl-tmq .rev .track{animation-direction:reverse}
.cl-tmq span{padding:16px 22px;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;white-space:nowrap}
.cl-tmq:hover .track{animation-play-state:paused}
@keyframes cl-tmq{to{transform:translateX(calc(-50% - 7px))}}
@media (prefers-reduced-motion:reduce){.cl-tmq .track{animation:none}}`});

R({c:'testimonials',n:'Quote Highlight Block',d:'Large pull-quote with a giant quote mark and author line.',l:'Easy',s:'.cl-pq',
h:`<figure class="cl-pq"><blockquote>The difference between a good page and a great page is in the details. Codely nails the details.</blockquote><figcaption>— Jordan Hayes, <span>Growth Marketer</span></figcaption></figure>`,
css:`.cl-pq{position:relative;max-width:560px;margin:0;padding:30px 30px 30px 40px;border-left:4px solid #B9F36B;color:#F5F5F0}
.cl-pq::before{content:"“";position:absolute;top:-30px;left:14px;font-size:120px;line-height:1;color:rgba(185,243,107,.2);font-family:Georgia,serif}
.cl-pq blockquote{margin:0 0 14px;font-size:22px;line-height:1.45;font-weight:500}
.cl-pq figcaption{color:#92999F}.cl-pq span{color:#A78BFA}`});

/* ================= ACCORDIONS & FAQ ================= */
R({c:'faq',n:'Plus Icon FAQ',d:'Native details/summary FAQ with smooth plus-to-minus icon. No JS needed.',l:'Easy',s:'.cl-faq',
h:`<div class="cl-faq">
<details open><summary>Does it work with my website builder?</summary><p>Yes. Any builder that accepts custom HTML, CSS or JS works: Systeme.io, HighLevel, WordPress, Wix, Shopify and more.</p></details>
<details><summary>Do I need to know how to code?</summary><p>No. Copy the code, paste it into a custom-code block, and you are done.</p></details>
<details><summary>Can I change the colours?</summary><p>Yes. Pick your brand colour and the code updates automatically.</p></details></div>`,
css:`.cl-faq{width:560px;max-width:100%;display:grid;gap:10px;color:#F5F5F0}
.cl-faq details{border-radius:14px;background:#22272B;border:1px solid #343A3F;padding:0 20px;transition:border-color .2s}
.cl-faq details[open]{border-color:rgba(185,243,107,.5)}
.cl-faq summary{list-style:none;cursor:pointer;padding:18px 0;font-weight:600;display:flex;justify-content:space-between;gap:12px}
.cl-faq summary::-webkit-details-marker{display:none}
.cl-faq summary::after{content:"+";font-size:22px;line-height:1;color:#B9F36B;transition:transform .25s}
.cl-faq details[open] summary::after{transform:rotate(45deg)}
.cl-faq p{margin:0 0 18px;color:#92999F;line-height:1.6}
@media (prefers-reduced-motion:reduce){.cl-faq,.cl-faq *,.cl-faq::before,.cl-faq::after,.cl-faq *::before,.cl-faq *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'faq',n:'Single-Open Accordion',d:'Accordion where opening one item closes the others, with animated height.',l:'Medium',s:'.cl-acc1',
h:`<div class="cl-acc1">
<div class="it"><button aria-expanded="true">What is included?</button><div class="pn"><div><p>All components, updates, and access to the AI assistant.</p></div></div></div>
<div class="it"><button aria-expanded="false">Is there a refund policy?</button><div class="pn"><div><p>Yes, 30 days, no questions asked.</p></div></div></div>
<div class="it"><button aria-expanded="false">How do I get support?</button><div class="pn"><div><p>Email us or ask Codely AI inside the app.</p></div></div></div></div>`,
css:`.cl-acc1{width:520px;max-width:100%;border-radius:16px;overflow:hidden;border:1px solid #343A3F;color:#F5F5F0}
.cl-acc1 .it+.it{border-top:1px solid #343A3F}
.cl-acc1 button{width:100%;text-align:left;padding:18px 20px;border:0;background:#22272B;color:inherit;font:inherit;font-weight:600;cursor:pointer;display:flex;justify-content:space-between}
.cl-acc1 button::after{content:"⌄";transition:transform .3s;color:#B9F36B}
.cl-acc1 button[aria-expanded=true]::after{transform:rotate(180deg)}
.cl-acc1 .pn{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease;background:#1b1f22}
.cl-acc1 button[aria-expanded=true]+.pn{grid-template-rows:1fr}
.cl-acc1 .pn>div{overflow:hidden}.cl-acc1 p{margin:0;padding:16px 20px;color:#92999F}
@media (prefers-reduced-motion:reduce){.cl-acc1,.cl-acc1 *,.cl-acc1::before,.cl-acc1::after,.cl-acc1 *::before,.cl-acc1 *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-acc1').forEach(function(a){var bs=a.querySelectorAll('button');bs.forEach(function(b){b.addEventListener('click',function(){var o=b.getAttribute('aria-expanded')==='true';bs.forEach(function(x){x.setAttribute('aria-expanded','false')});b.setAttribute('aria-expanded',String(!o))})})});})();`});

R({c:'faq',n:'Two-Column FAQ Section',d:'Heading and contact prompt on the left, questions on the right.',l:'Easy',s:'.cl-faq2',p:'full',
h:`<section class="cl-faq2"><div class="l"><h2>Frequently asked questions</h2><p>Can't find the answer? <a href="#">Chat with us</a>.</p></div>
<div class="r"><details><summary>How long do I have access?</summary><p>Forever. Pay once, use it for life.</p></details><details><summary>Can I use it for clients?</summary><p>Yes, the commercial license covers client work.</p></details><details><summary>Do you offer updates?</summary><p>New recipes are added every month for free.</p></details></div></section>`,
css:`.cl-faq2{display:grid;grid-template-columns:1fr 1.4fr;gap:40px;padding:40px 6%;background:#151719;color:#F5F5F0}
.cl-faq2 h2{font-size:32px;margin:0 0 10px}.cl-faq2 .l p{color:#92999F}.cl-faq2 a{color:#B9F36B}
.cl-faq2 details{border-bottom:1px solid #343A3F;padding:16px 0}
.cl-faq2 summary{cursor:pointer;font-weight:600;list-style:none}.cl-faq2 summary::-webkit-details-marker{display:none}
.cl-faq2 summary::before{content:"→ ";color:#B9F36B}
.cl-faq2 details p{color:#92999F;margin:10px 0 0}
@media(max-width:700px){.cl-faq2{grid-template-columns:1fr}}`});

R({c:'faq',n:'Searchable FAQ',d:'FAQ list with a live search box that filters questions as you type.',l:'Medium',s:'.cl-sfaq',
h:`<div class="cl-sfaq"><input type="search" placeholder="Search questions..." aria-label="Search FAQ">
<details><summary>How do I install a recipe?</summary><p>Copy the code and paste it into a custom HTML block.</p></details>
<details><summary>Which platforms are supported?</summary><p>All major website and funnel builders.</p></details>
<details><summary>How do I change fonts?</summary><p>Edit the font-family line in the CSS.</p></details>
<details><summary>Can I get a refund?</summary><p>Yes, within 30 days.</p></details><p class="none" hidden>No matching questions.</p></div>`,
css:`.cl-sfaq{width:480px;max-width:100%;display:grid;gap:8px;color:#F5F5F0}
.cl-sfaq input{padding:13px 16px;border-radius:12px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:inherit;margin-bottom:6px}
.cl-sfaq input:focus{outline:none;border-color:#B9F36B}
.cl-sfaq details{padding:14px 16px;border-radius:12px;background:#22272B}
.cl-sfaq summary{cursor:pointer;font-weight:600}.cl-sfaq details p{color:#92999F;margin:8px 0 0}
.cl-sfaq .none{color:#92999F;text-align:center}`,
js:`(function(){document.querySelectorAll('.cl-sfaq').forEach(function(w){var i=w.querySelector('input'),n=w.querySelector('.none');i.addEventListener('input',function(){var q=i.value.toLowerCase(),c=0;
w.querySelectorAll('details').forEach(function(d){var m=d.textContent.toLowerCase().indexOf(q)>-1;d.hidden=!m;if(m)c++});n.hidden=c>0})});})();`});

R({c:'faq',n:'Numbered Accordion',d:'Accordion with big step numbers, great for “How it works” sections.',l:'Easy',s:'.cl-nacc',
h:`<div class="cl-nacc"><details open><summary><b>01</b>Choose a recipe</summary><p>Browse 18+ categories and pick the effect you like.</p></details><details><summary><b>02</b>Copy the code</summary><p>One click copies the full HTML, CSS and JS.</p></details><details><summary><b>03</b>Paste &amp; publish</summary><p>Drop it into your builder's custom code block.</p></details></div>`,
css:`.cl-nacc{width:500px;max-width:100%;color:#F5F5F0}
.cl-nacc details{border-top:1px solid #343A3F;padding:18px 0}.cl-nacc details:last-child{border-bottom:1px solid #343A3F}
.cl-nacc summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:16px;font-size:18px;font-weight:600}
.cl-nacc summary::-webkit-details-marker{display:none}
.cl-nacc b{font-size:14px;color:#92999F;transition:color .2s}.cl-nacc details[open] b{color:#B9F36B}
.cl-nacc p{margin:10px 0 0 36px;color:#92999F}
@media (prefers-reduced-motion:reduce){.cl-nacc,.cl-nacc *,.cl-nacc::before,.cl-nacc::after,.cl-nacc *::before,.cl-nacc *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'faq',n:'Glass FAQ Cards',d:'FAQ items as frosted cards in a grid, each with an expandable answer.',l:'Easy',s:'.cl-gfaq',
h:`<div class="cl-gfaq"><details><summary>Is it beginner friendly?</summary><p>Yes, every recipe includes paste instructions.</p></details><details><summary>Mobile responsive?</summary><p>All recipes are tested on phone, tablet and desktop.</p></details></div>`,
css:`.cl-gfaq{display:grid;grid-template-columns:repeat(2,240px);gap:12px;padding:30px;border-radius:20px;background:radial-gradient(circle at 0 0,rgba(167,139,250,.5),transparent 50%),radial-gradient(circle at 100% 100%,rgba(185,243,107,.4),transparent 50%),#151719;color:#fff}
.cl-gfaq details{padding:18px;border-radius:16px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);align-self:start}
.cl-gfaq summary{cursor:pointer;font-weight:600}.cl-gfaq p{margin:10px 0 0;opacity:.8}
@media(max-width:560px){.cl-gfaq{grid-template-columns:1fr}}`});

/* ================= TABS & CAROUSELS ================= */
R({c:'tabs',n:'Underline Tabs',d:'Accessible tabs with a sliding underline indicator and arrow-key support.',l:'Medium',s:'.cl-utab',
h:`<div class="cl-utab"><div role="tablist" aria-label="Plans"><button role="tab" aria-selected="true">Overview</button><button role="tab" aria-selected="false" tabindex="-1">Features</button><button role="tab" aria-selected="false" tabindex="-1">Reviews</button><i class="bar"></i></div>
<div role="tabpanel">Overview: a quick summary of the product.</div><div role="tabpanel" hidden>Features: everything that is included.</div><div role="tabpanel" hidden>Reviews: what customers are saying.</div></div>`,
css:`.cl-utab{width:460px;max-width:100%;color:#F5F5F0}
.cl-utab [role=tablist]{position:relative;display:flex;gap:4px;border-bottom:1px solid #343A3F}
.cl-utab [role=tab]{padding:12px 16px;border:0;background:none;color:#92999F;font:inherit;font-weight:600;cursor:pointer}
.cl-utab [role=tab][aria-selected=true]{color:#F5F5F0}
.cl-utab .bar{position:absolute;bottom:-1px;height:2px;background:#B9F36B;transition:left .3s,width .3s}
.cl-utab [role=tabpanel]{padding:18px 4px;color:#92999F}
@media (prefers-reduced-motion:reduce){.cl-utab,.cl-utab *,.cl-utab::before,.cl-utab::after,.cl-utab *::before,.cl-utab *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media (max-width:319px){.cl-utab [role=tab]{padding:12px 6px;font-size:14px}}`,
js:`(function(){document.querySelectorAll('.cl-utab').forEach(function(w){var ts=[].slice.call(w.querySelectorAll('[role=tab]')),ps=w.querySelectorAll('[role=tabpanel]'),bar=w.querySelector('.bar');
function sel(i,f){ts.forEach(function(t,j){t.setAttribute('aria-selected',j===i);t.tabIndex=j===i?0:-1;ps[j].hidden=j!==i});bar.style.left=ts[i].offsetLeft+'px';bar.style.width=ts[i].offsetWidth+'px';if(f)ts[i].focus()}
ts.forEach(function(t,i){t.onclick=function(){sel(i)};t.onkeydown=function(e){if(e.key==='ArrowRight')sel((i+1)%ts.length,1);if(e.key==='ArrowLeft')sel((i-1+ts.length)%ts.length,1)}});sel(0)});})();`});

R({c:'tabs',n:'Pill Segmented Tabs',d:'iOS-style segmented control with a sliding pill background.',l:'Medium',s:'.cl-ptab',
h:`<div class="cl-ptab" role="tablist"><span class="pill"></span><button role="tab" aria-selected="true">Day</button><button role="tab" aria-selected="false">Week</button><button role="tab" aria-selected="false">Month</button></div>`,
css:`.cl-ptab{position:relative;display:inline-grid;grid-auto-flow:column;grid-auto-columns:1fr;padding:4px;border-radius:999px;background:#22272B;border:1px solid #343A3F}
.cl-ptab button{position:relative;z-index:1;padding:10px 22px;border:0;background:none;color:#92999F;font:inherit;font-weight:600;cursor:pointer;transition:color .25s}
.cl-ptab button[aria-selected=true]{color:#151719}
.cl-ptab .pill{position:absolute;top:4px;bottom:4px;left:4px;border-radius:999px;background:#B9F36B;transition:transform .3s cubic-bezier(.4,1.3,.6,1)}
@media (prefers-reduced-motion:reduce){.cl-ptab,.cl-ptab *,.cl-ptab::before,.cl-ptab::after,.cl-ptab *::before,.cl-ptab *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
/* a11y: contrast and focus */.cl-ptab > button:nth-of-type(1){color:#969798}`,
js:`(function(){document.querySelectorAll('.cl-ptab').forEach(function(w){var bs=w.querySelectorAll('button'),p=w.querySelector('.pill');p.style.width=bs[0].offsetWidth+'px';
bs.forEach(function(b,i){b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-selected',x===b)});p.style.transform='translateX('+(i*b.offsetWidth)+'px)'}})});})();`});

R({c:'tabs',n:'Vertical Tabs',d:'Side tabs with content panel, collapses to a horizontal row on mobile.',l:'Easy',s:'.cl-vtab',
h:`<div class="cl-vtab"><div role="tablist" aria-orientation="vertical"><button role="tab" aria-selected="true" data-i="0">Account</button><button role="tab" aria-selected="false" data-i="1">Billing</button><button role="tab" aria-selected="false" data-i="2">Security</button></div>
<div class="pns"><div role="tabpanel"><h4>Account</h4><p>Update your name and email.</p></div><div role="tabpanel" hidden><h4>Billing</h4><p>Manage your plan and invoices.</p></div><div role="tabpanel" hidden><h4>Security</h4><p>Password and two-factor login.</p></div></div></div>`,
css:`.cl-vtab{display:grid;grid-template-columns:160px 1fr;width:520px;max-width:100%;border-radius:16px;overflow:hidden;border:1px solid #343A3F;background:#22272B;color:#F5F5F0}
.cl-vtab [role=tablist]{display:grid;align-content:start;background:#151719;padding:8px;gap:4px}
.cl-vtab [role=tab]{text-align:left;padding:11px 14px;border:0;border-radius:10px;background:none;color:#92999F;font:inherit;cursor:pointer}
.cl-vtab [role=tab][aria-selected=true]{background:#22272B;color:#B9F36B}
.cl-vtab .pns{padding:22px}.cl-vtab h4{margin:0 0 6px}.cl-vtab p{margin:0;color:#92999F}
@media(max-width:520px){.cl-vtab{grid-template-columns:1fr}.cl-vtab [role=tablist]{grid-auto-flow:column}}`,
js:`(function(){document.querySelectorAll('.cl-vtab').forEach(function(w){var ts=w.querySelectorAll('[role=tab]'),ps=w.querySelectorAll('[role=tabpanel]');ts.forEach(function(t){t.onclick=function(){ts.forEach(function(x){x.setAttribute('aria-selected',x===t)});ps.forEach(function(p,i){p.hidden=i!=t.dataset.i})}})});})();`});

R({c:'tabs',n:'Image Carousel',d:'Swipeable image carousel with arrows, dots and CSS scroll-snap.',l:'Medium',s:'.cl-car',
h:`<div class="cl-car"><div class="cl-car-tr"><img src="{{IMG}}" alt="Slide 1"><img src="{{IMG}}" alt="Slide 2"><img src="{{IMG}}" alt="Slide 3"><img src="{{IMG}}" alt="Slide 4"></div>
<button class="pv" aria-label="Previous slide">&#8249;</button><button class="nx" aria-label="Next slide">&#8250;</button><div class="dots"></div></div>`,
css:`.cl-car{position:relative;width:520px;max-width:100%}
.cl-car-tr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;border-radius:16px;scrollbar-width:none}
.cl-car-tr::-webkit-scrollbar{display:none}
.cl-car-tr img{flex:0 0 100%;width:100%;aspect-ratio:16/9;object-fit:cover;scroll-snap-align:start}
.cl-car button{position:absolute;top:50%;transform:translateY(-50%);width:40px;height:40px;border-radius:50%;border:0;background:rgba(21,23,25,.7);color:#fff;font-size:24px;cursor:pointer}
.cl-car .pv{left:10px}.cl-car .nx{right:10px}
.cl-car .dots{display:flex;gap:6px;justify-content:center;margin-top:12px}
.cl-car .dots i{width:8px;height:8px;border-radius:999px;background:#343A3F;transition:.3s}.cl-car .dots i.on{background:#B9F36B;width:20px}
@media (prefers-reduced-motion:reduce){.cl-car,.cl-car *,.cl-car::before,.cl-car::after,.cl-car *::before,.cl-car *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-car').forEach(function(c){var t=c.querySelector('.cl-car-tr'),n=t.children.length,d=c.querySelector('.dots');for(var k=0;k<n;k++)d.appendChild(document.createElement('i'));
function cur(){return Math.round(t.scrollLeft/t.clientWidth)}function upd(){[].forEach.call(d.children,function(x,j){x.classList.toggle('on',j===cur())})}
function go(i){t.scrollLeft=((i+n)%n)*t.clientWidth}c.querySelector('.pv').onclick=function(){go(cur()-1)};c.querySelector('.nx').onclick=function(){go(cur()+1)};t.addEventListener('scroll',upd);upd()});})();`});

R({c:'tabs',n:'Card Carousel Multi-Item',d:'Shows three cards at a time on desktop, one on mobile. Scroll-snap based.',l:'Medium',s:'.cl-ccar',p:'full',
h:`<section class="cl-ccar"><div class="hd"><h3>Popular recipes</h3><div><button class="pv" aria-label="Previous">&larr;</button><button class="nx" aria-label="Next">&rarr;</button></div></div>
<div class="tr"><article>Glass Hero</article><article>Pricing Toggle</article><article>FAQ Accordion</article><article>Countdown Timer</article><article>Testimonial Slider</article><article>Bento Grid</article></div></section>`,
css:`.cl-ccar{padding:30px 5%;background:#151719;color:#F5F5F0}
.cl-ccar .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}.cl-ccar h3{margin:0}
.cl-ccar .hd button{width:38px;height:38px;border-radius:50%;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;cursor:pointer;margin-left:6px}
.cl-ccar .tr{display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 28px)/3);gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none}
.cl-ccar article{scroll-snap-align:start;height:170px;border-radius:16px;background:linear-gradient(135deg,#22272B,#2B3136);border:1px solid #343A3F;display:grid;place-items:center;font-weight:700}
@media(max-width:640px){.cl-ccar .tr{grid-auto-columns:85%}}`,
js:`(function(){document.querySelectorAll('.cl-ccar').forEach(function(s){var t=s.querySelector('.tr');s.querySelector('.pv').onclick=function(){t.scrollBy({left:-t.clientWidth})};s.querySelector('.nx').onclick=function(){t.scrollBy({left:t.clientWidth})}});})();`});

R({c:'tabs',n:'Fade Slideshow',d:'Auto-playing crossfade slideshow with captions and pause button.',l:'Easy',s:'.cl-fss',
h:`<div class="cl-fss"><figure class="on"><img src="{{IMG}}" alt=""><figcaption>Slide one caption</figcaption></figure><figure><img src="{{IMG}}" alt=""><figcaption>Slide two caption</figcaption></figure><figure><img src="{{IMG}}" alt=""><figcaption>Slide three caption</figcaption></figure><button aria-label="Pause slideshow">❚❚</button></div>`,
css:`.cl-fss{position:relative;width:500px;max-width:100%;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#22272B}
.cl-fss figure{position:absolute;inset:0;margin:0;opacity:0;transition:opacity 1s}.cl-fss figure.on{opacity:1}
.cl-fss img{width:100%;height:100%;object-fit:cover}
.cl-fss figcaption{position:absolute;left:16px;bottom:14px;color:#fff;font-weight:600;text-shadow:0 2px 8px rgba(0,0,0,.6)}
.cl-fss button{position:absolute;right:12px;bottom:12px;width:34px;height:34px;border-radius:50%;border:0;background:rgba(0,0,0,.5);color:#fff;cursor:pointer}
@media (prefers-reduced-motion:reduce){.cl-fss,.cl-fss *,.cl-fss::before,.cl-fss::after,.cl-fss *::before,.cl-fss *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-fss').forEach(function(s){var f=s.querySelectorAll('figure'),i=0,b=s.querySelector('button'),on=true,t;
function nx(){f[i].classList.remove('on');i=(i+1)%f.length;f[i].classList.add('on')}if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){on=false;b.textContent='▶';b.setAttribute('aria-label','Play slideshow')}else t=setInterval(nx,3500);
b.onclick=function(){on=!on;if(on){t=setInterval(nx,3500);b.textContent='❚❚';b.setAttribute('aria-label','Pause slideshow')}else{clearInterval(t);b.textContent='▶';b.setAttribute('aria-label','Play slideshow')}}});})();`});

R({c:'tabs',n:'3D Coverflow Carousel',d:'Cards rotate in 3D around a centre card. Click a side card to bring it forward.',l:'Advanced',s:'.cl-cov',
h:`<div class="cl-cov"><div class="c">1</div><div class="c">2</div><div class="c">3</div><div class="c">4</div><div class="c">5</div></div>`,
css:`.cl-cov{position:relative;width:480px;max-width:100%;height:220px;perspective:900px}
.cl-cov .c{position:absolute;left:50%;top:10px;width:160px;height:200px;margin-left:-80px;border-radius:16px;display:grid;place-items:center;font-size:40px;font-weight:800;color:#151719;background:linear-gradient(135deg,#B9F36B,#A78BFA);transition:transform .5s,opacity .5s,filter .5s;cursor:pointer;box-shadow:0 20px 40px rgba(0,0,0,.4)}
@media (prefers-reduced-motion:reduce){.cl-cov,.cl-cov *,.cl-cov::before,.cl-cov::after,.cl-cov *::before,.cl-cov *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media(max-width:480px){.cl-cov{max-width:100%}.cl-cov,.cl-cov *{box-sizing:border-box}.cl-cov .c{max-width:100%;min-width:0}.cl-cov .c{width:auto}}`,
js:`(function(){document.querySelectorAll('.cl-cov').forEach(function(w){var cs=[].slice.call(w.querySelectorAll('.c')),a=2;
function lay(){cs.forEach(function(c,i){var o=i-a;c.style.transform='translateX('+(o*110)+'px) translateZ('+(-Math.abs(o)*120)+'px) rotateY('+(-o*35)+'deg)';c.style.zIndex=10-Math.abs(o);c.style.filter=o?'brightness(.6)':'none'})}
cs.forEach(function(c,i){c.onclick=function(){a=i;lay()}});lay()});})();`});

/* ================= TOOLTIPS & POPOVERS ================= */
R({c:'tooltips',n:'CSS Tooltip',d:'Pure-CSS tooltip using a data attribute. Shows on hover and keyboard focus.',l:'Easy',s:'.cl-tip',
h:`<button class="cl-tip" data-tip="Copies the code to your clipboard">Copy code</button>`,
css:`.cl-tip{position:relative;padding:12px 20px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;cursor:pointer}
.cl-tip::after,.cl-tip::before{position:absolute;left:50%;opacity:0;pointer-events:none;transition:.2s;transform:translate(-50%,4px)}
.cl-tip::after{content:attr(data-tip);bottom:calc(100% + 10px);white-space:nowrap;padding:8px 12px;border-radius:8px;background:#B9F36B;color:#151719;font-size:13px;font-weight:600}
.cl-tip::before{content:"";bottom:calc(100% + 4px);border:6px solid transparent;border-top-color:#B9F36B;border-bottom:0}
.cl-tip:hover::after,.cl-tip:hover::before,.cl-tip:focus-visible::after,.cl-tip:focus-visible::before{opacity:1;transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){.cl-tip,.cl-tip *,.cl-tip::before,.cl-tip::after,.cl-tip *::before,.cl-tip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'tooltips',n:'Four-Direction Tooltips',d:'Tooltip variants for top, right, bottom and left placement.',l:'Easy',s:'.cl-tip4',
h:`<div class="cl-tip4-w"><span class="cl-tip4 t" tabindex="0" data-tip="Top">Top</span><span class="cl-tip4 r" tabindex="0" data-tip="Right">Right</span><span class="cl-tip4 b" tabindex="0" data-tip="Bottom">Bottom</span><span class="cl-tip4 l" tabindex="0" data-tip="Left">Left</span></div>`,
css:`.cl-tip4-w{display:flex;gap:30px;padding:50px 60px}
.cl-tip4{position:relative;padding:10px 16px;border-radius:10px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;cursor:default}
.cl-tip4::after{content:attr(data-tip);position:absolute;padding:6px 10px;border-radius:6px;background:#A78BFA;color:#151719;font-size:12px;font-weight:700;white-space:nowrap;opacity:0;pointer-events:none;transition:.2s}
.cl-tip4:hover::after,.cl-tip4:focus::after{opacity:1}
.cl-tip4.t::after{bottom:calc(100% + 8px);left:50%;transform:translateX(-50%)}
.cl-tip4.b::after{top:calc(100% + 8px);left:50%;transform:translateX(-50%)}
.cl-tip4.r::after{left:calc(100% + 8px);top:50%;transform:translateY(-50%)}
.cl-tip4.l::after{right:calc(100% + 8px);top:50%;transform:translateY(-50%)}
@media (prefers-reduced-motion:reduce){.cl-tip4,.cl-tip4 *,.cl-tip4::before,.cl-tip4::after,.cl-tip4 *::before,.cl-tip4 *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media(max-width:480px){.cl-tip4{max-width:100%}.cl-tip4,.cl-tip4 *{box-sizing:border-box}.cl-tip4-w{flex-wrap:wrap}.cl-tip4{max-width:100%;min-width:0}}`});

R({c:'tooltips',n:'Info Icon Popover',d:'Small “i” icon that opens a rich popover on click, closes on outside click or Escape.',l:'Medium',s:'.cl-pop',
h:`<p class="cl-pop-p">Annual billing <span class="cl-pop"><button aria-expanded="false" aria-label="More info">i</button><span class="cl-pop-b" role="dialog"><b>Save 20%</b>Pay yearly and get two months free. Cancel anytime from your dashboard.</span></span></p>`,
css:`.cl-pop-p{color:#F5F5F0;font-size:17px;display:flex;align-items:center;gap:8px}
.cl-pop{position:relative}
.cl-pop button{width:22px;height:22px;border-radius:50%;border:1px solid #92999F;background:none;color:#92999F;font:italic 700 12px Georgia,serif;cursor:pointer}
.cl-pop button[aria-expanded=true]{border-color:#B9F36B;color:#B9F36B}
.cl-pop-b{position:absolute;left:50%;top:calc(100% + 10px);transform:translateX(-50%);width:240px;padding:14px;border-radius:12px;background:#2B3136;border:1px solid #343A3F;font-size:14px;color:#92999F;box-shadow:0 14px 30px rgba(0,0,0,.4);display:none;z-index:5}
.cl-pop-b b{display:block;color:#F5F5F0;margin-bottom:4px}
.cl-pop button[aria-expanded=true]+.cl-pop-b{display:block}`,
js:`(function(){document.querySelectorAll('.cl-pop').forEach(function(p){var b=p.querySelector('button');function set(v){b.setAttribute('aria-expanded',v)}
b.onclick=function(e){e.stopPropagation();set(b.getAttribute('aria-expanded')!=='true')};document.addEventListener('click',function(e){if(!p.contains(e.target))set(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)})});})();`});

R({c:'tooltips',n:'Hover Card Preview',d:'Hovering a username shows a mini profile card, like social apps.',l:'Medium',s:'.cl-hcard',
h:`<p class="cl-hcard-p">Designed by <span class="cl-hcard" tabindex="0">@codely<span class="cl-hcard-b"><img src="{{IMG}}" alt=""><b>Codely Team</b><small>UI recipes for every builder</small><em>12.4k followers</em></span></span></p>`,
css:`.cl-hcard-p{color:#92999F}
.cl-hcard{position:relative;color:#B9F36B;font-weight:600;cursor:pointer}
.cl-hcard-b{position:absolute;left:0;bottom:calc(100% + 10px);width:220px;padding:16px;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;display:grid;gap:3px;opacity:0;visibility:hidden;transform:translateY(6px);transition:.2s;box-shadow:0 14px 30px rgba(0,0,0,.4);font-weight:400}
.cl-hcard-b img{width:44px;height:44px;border-radius:50%;object-fit:cover;margin-bottom:6px}
.cl-hcard-b small{color:#92999F}.cl-hcard-b em{font-style:normal;font-size:13px;color:#A78BFA}
.cl-hcard:hover .cl-hcard-b,.cl-hcard:focus .cl-hcard-b{opacity:1;visibility:visible;transform:none}
@media (prefers-reduced-motion:reduce){.cl-hcard,.cl-hcard *,.cl-hcard::before,.cl-hcard::after,.cl-hcard *::before,.cl-hcard *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media (max-width:479px){.cl-hcard-p{position:relative}:where(body) .cl-hcard{position:static}.cl-hcard-b{left:50%;width:min(220px,calc(100vw - 32px));transform:translate(-50%,6px)}.cl-hcard:hover .cl-hcard-b,.cl-hcard:focus .cl-hcard-b{transform:translate(-50%,0)}}`});

R({c:'tooltips',n:'Animated Bounce Tooltip',d:'Tooltip that pops in with a springy bounce. Fun for CTAs.',l:'Easy',s:'.cl-btip',
h:`<a href="#" class="cl-btip">Claim bonus<span>Only 7 left!</span></a>`,
css:`.cl-btip{position:relative;display:inline-block;padding:14px 26px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.cl-btip span{position:absolute;bottom:calc(100% + 12px);left:50%;padding:6px 12px;border-radius:8px;background:#FF7777;color:#fff;font-size:12px;white-space:nowrap;transform:translateX(-50%) scale(0);transform-origin:bottom center;transition:transform .35s cubic-bezier(.3,1.8,.5,1)}
.cl-btip span::after{content:"";position:absolute;top:100%;left:50%;margin-left:-5px;border:5px solid transparent;border-top-color:#FF7777}
.cl-btip:hover span,.cl-btip:focus-visible span{transform:translateX(-50%) scale(1)}
@media (prefers-reduced-motion:reduce){.cl-btip,.cl-btip *,.cl-btip::before,.cl-btip::after,.cl-btip *::before,.cl-btip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ================= ALERTS & TOASTS ================= */
R({c:'alerts',n:'Alert Banners Set',d:'Success, info, warning and error alert boxes with icons and close buttons.',l:'Easy',s:'.cl-alr',
h:`<div class="cl-alr-w">
<div class="cl-alr ok" role="status"><b>✓</b><p><strong>Saved!</strong> Your changes are live.</p><button aria-label="Dismiss">×</button></div>
<div class="cl-alr in" role="status"><b>i</b><p><strong>Heads up.</strong> A new version is available.</p><button aria-label="Dismiss">×</button></div>
<div class="cl-alr wa" role="status"><b>!</b><p><strong>Almost full.</strong> 90% of storage used.</p><button aria-label="Dismiss">×</button></div>
<div class="cl-alr er" role="alert"><b>✕</b><p><strong>Payment failed.</strong> Please update your card.</p><button aria-label="Dismiss">×</button></div></div>`,
css:`.cl-alr-w{display:grid;gap:10px;width:460px;max-width:100%}
.cl-alr{--c:#B9F36B;display:flex;gap:12px;align-items:center;padding:14px 16px;border-radius:12px;background:#22272B;border:1px solid #343A3F;border-left:4px solid var(--c);color:#F5F5F0;transition:opacity .3s,transform .3s}
.cl-alr.in{--c:#A78BFA}.cl-alr.wa{--c:#F5C76B}.cl-alr.er{--c:#FF7777}
.cl-alr b{flex:none;display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--c);color:#151719;font-size:13px}
.cl-alr p{flex:1;margin:0;font-size:14px;color:#92999F}.cl-alr strong{color:#F5F5F0}
.cl-alr button{border:0;background:none;color:#92999F;font-size:20px;cursor:pointer}
.cl-alr.gone{opacity:0;transform:translateX(20px)}
@media (prefers-reduced-motion:reduce){.cl-alr,.cl-alr *,.cl-alr::before,.cl-alr::after,.cl-alr *::before,.cl-alr *::after,.cl-alr-w,.cl-alr-w *,.cl-alr-w::before,.cl-alr-w::after,.cl-alr-w *::before,.cl-alr-w *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-alr button').forEach(function(b){b.onclick=function(){var a=b.parentElement;a.classList.add('gone');setTimeout(function(){a.remove()},300)}});})();`});

R({c:'alerts',n:'Toast Notification Stack',d:'Click to fire toasts that stack in the corner and auto-dismiss with a progress bar.',l:'Medium',s:'.cl-toast',
h:`<div class="cl-toast-demo"><button data-t="ok">Success toast</button><button data-t="er">Error toast</button></div><div class="cl-toast" aria-live="polite"></div>`,
css:`.cl-toast-demo{display:flex;gap:10px}
.cl-toast-demo button{padding:11px 18px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;cursor:pointer}
.cl-toast{position:fixed;right:16px;bottom:16px;display:grid;gap:8px;z-index:9999}
.cl-toast div{position:relative;overflow:hidden;min-width:240px;padding:14px 16px;border-radius:12px;background:#2B3136;border:1px solid #343A3F;color:#F5F5F0;box-shadow:0 10px 30px rgba(0,0,0,.4);animation:cl-toast-in .35s cubic-bezier(.2,1.2,.4,1)}
.cl-toast div::after{content:"";position:absolute;left:0;bottom:0;height:3px;background:var(--c,#B9F36B);animation:cl-toast-bar 4s linear forwards}
.cl-toast .er{--c:#FF7777}
@keyframes cl-toast-in{from{opacity:0;transform:translateX(40px)}}
@keyframes cl-toast-bar{from{width:100%}to{width:0}}`,
js:`(function(){var box=document.querySelector('.cl-toast');window.clToast=function(msg,type){var t=document.createElement('div');t.className=type||'ok';t.textContent=msg;box.appendChild(t);setTimeout(function(){t.style.transition='.3s';t.style.opacity=0;setTimeout(function(){t.remove()},300)},4000)};
document.querySelectorAll('.cl-toast-demo button').forEach(function(b){b.onclick=function(){clToast(b.dataset.t==='er'?'✕ Something went wrong':'✓ Saved successfully',b.dataset.t)}});})();`});

R({c:'alerts',n:'Announcement Top Bar',d:'Dismissible full-width promo bar for the top of the page. Remembers when closed.',l:'Easy',s:'.cl-abar',p:'full',
h:`<div class="cl-abar" role="region" aria-label="Announcement"><p>🎉 Black Friday: <b>50% off</b> all plans, ends Sunday. <a href="#">Grab the deal &rarr;</a></p><button aria-label="Close announcement">×</button></div>`,
css:`.cl-abar{display:flex;align-items:center;justify-content:center;gap:12px;padding:10px 44px;position:relative;background:linear-gradient(90deg,#B9F36B,#A78BFA);color:#151719;font-size:14px;text-align:center}
.cl-abar p{margin:0}.cl-abar a{color:#151719;font-weight:700}
.cl-abar button{position:absolute;right:12px;top:50%;transform:translateY(-50%);border:0;background:none;font-size:22px;cursor:pointer;color:#151719}`,
js:`(function(){var b=document.querySelector('.cl-abar');if(!b)return;try{if(localStorage.getItem('cl-abar-closed'))b.remove()}catch(e){}
b.querySelector('button').onclick=function(){b.remove();try{localStorage.setItem('cl-abar-closed','1')}catch(e){}}})();`});

R({c:'alerts',n:'Recent Sale Popup',d:'“Someone just bought” social-proof popup that cycles through names.',l:'Medium',s:'.cl-sale',
h:`<div class="cl-sale" role="status" aria-live="polite"><span class="ic">🛒</span><div><b class="n">Jessica from Austin</b><p>just purchased <em>The Complete Bundle</em></p><small class="t">2 minutes ago</small></div></div>`,
css:`.cl-sale{position:fixed;left:16px;bottom:16px;display:flex;gap:12px;align-items:center;width:300px;padding:14px;border-radius:14px;background:#F5F5F0;color:#151719;box-shadow:0 14px 34px rgba(0,0,0,.35);transform:translateY(140%);transition:transform .5s cubic-bezier(.2,1.2,.4,1);z-index:9999}
.cl-sale.on{transform:none}
.cl-sale .ic{display:grid;place-items:center;flex:none;width:44px;height:44px;border-radius:10px;background:#B9F36B;font-size:20px}
.cl-sale p{margin:2px 0;font-size:13px}.cl-sale em{font-style:normal;font-weight:700}.cl-sale small{color:#6b7177;font-size:12px}
@media (prefers-reduced-motion:reduce){.cl-sale,.cl-sale *,.cl-sale::before,.cl-sale::after,.cl-sale *::before,.cl-sale *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var p=document.querySelector('.cl-sale');if(!p)return;var d=[['Jessica','Austin',2],['Mark','London',5],['Priya','Manila',9],['Lucas','Toronto',14]],i=0;
function show(){var x=d[i++%d.length];p.querySelector('.n').textContent=x[0]+' from '+x[1];p.querySelector('.t').textContent=x[2]+' minutes ago';p.classList.add('on');setTimeout(function(){p.classList.remove('on')},4500)}
setTimeout(show,800);setInterval(show,8000);})();`});

R({c:'alerts',n:'Floating Cookie Bar',d:'GDPR-friendly cookie bar with Accept and Decline. Remembers the choice.',l:'Easy',s:'.cl-cookie',
h:`<div class="cl-cookie" role="dialog" aria-label="Cookie consent"><p>🍪 We use cookies to improve your experience. <a href="#">Learn more</a></p><div><button class="no">Decline</button><button class="yes">Accept</button></div></div>`,
css:`.cl-cookie{position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:auto;display:flex;align-items:center;gap:16px;padding:16px 18px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;box-shadow:0 14px 40px rgba(0,0,0,.4);z-index:9999;flex-wrap:wrap}
.cl-cookie p{flex:1;margin:0;font-size:14px;min-width:200px}.cl-cookie a{color:#B9F36B}
.cl-cookie div{display:flex;gap:8px}
.cl-cookie button{padding:9px 16px;border-radius:10px;font:inherit;font-weight:600;cursor:pointer;border:1px solid #343A3F;background:none;color:#F5F5F0}
.cl-cookie .yes{background:#B9F36B;color:#151719;border-color:#B9F36B}`,
js:`(function(){var c=document.querySelector('.cl-cookie');if(!c)return;try{if(localStorage.getItem('cl-cookie'))return c.remove()}catch(e){}
c.querySelectorAll('button').forEach(function(b){b.onclick=function(){try{localStorage.setItem('cl-cookie',b.className)}catch(e){}c.remove()}})})();`});

R({c:'alerts',n:'Inline Form Error',d:'Field validation message with shake animation and accessible error link.',l:'Easy',s:'.cl-ferr',
h:`<form class="cl-ferr" novalidate onsubmit="event.preventDefault()"><label for="cl-ferr-e">Email</label><input id="cl-ferr-e" type="email" aria-describedby="cl-ferr-m" placeholder="you@email.com"><p id="cl-ferr-m" class="m" role="alert"></p><button>Subscribe</button></form>`,
css:`.cl-ferr{display:grid;gap:6px;width:320px;max-width:100%;color:#F5F5F0}
.cl-ferr label{font-size:14px;color:#92999F}
.cl-ferr input{padding:12px 14px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:inherit}
.cl-ferr input.bad{border-color:#FF7777;animation:cl-ferr .35s}
.cl-ferr .m{margin:0;min-height:18px;font-size:13px;color:#FF7777}
.cl-ferr button{padding:12px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:inherit;font-weight:700;cursor:pointer}
@keyframes cl-ferr{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}`,
js:`(function(){document.querySelectorAll('.cl-ferr').forEach(function(f){var i=f.querySelector('input'),m=f.querySelector('.m');f.addEventListener('submit',function(){var ok=/^[^@\\s]+@[^@\\s]+\\.[^@\\s]+$/.test(i.value);i.classList.remove('bad');void i.offsetWidth;
if(!ok){i.classList.add('bad');i.setAttribute('aria-invalid','true');m.textContent='Please enter a valid email address.'}else{i.removeAttribute('aria-invalid');m.style.color='#B9F36B';m.textContent='✓ You are subscribed!'}})});})();`});

R({c:'alerts',n:'Notification Bell Dropdown',d:'Bell icon with unread badge that opens a notifications panel.',l:'Medium',s:'.cl-bell',
h:`<div class="cl-bell"><button aria-expanded="false" aria-label="Notifications, 3 unread">🔔<i>3</i></button>
<div class="cl-bell-p"><h5>Notifications <a href="#">Mark all read</a></h5><ul><li class="u"><b>New sale</b> $97 from Maria<small>2m</small></li><li class="u"><b>New comment</b> on your page<small>1h</small></li><li class="u"><b>Weekly report</b> is ready<small>1d</small></li></ul></div></div>`,
css:`.cl-bell{position:relative;color:#F5F5F0;margin-bottom:220px}
.cl-bell>button{position:relative;width:46px;height:46px;border-radius:12px;border:1px solid #343A3F;background:#22272B;font-size:20px;cursor:pointer}
.cl-bell>button i{position:absolute;top:-5px;right:-5px;min-width:20px;height:20px;border-radius:999px;background:#FF7777;color:#fff;font:700 11px/20px Inter,sans-serif;font-style:normal}
.cl-bell-p{position:absolute;top:56px;left:0;width:280px;border-radius:14px;background:#22272B;border:1px solid #343A3F;box-shadow:0 18px 40px rgba(0,0,0,.4);display:none;overflow:hidden}
.cl-bell>button[aria-expanded=true]+.cl-bell-p{display:block}
.cl-bell h5{display:flex;justify-content:space-between;margin:0;padding:12px 14px;font-size:14px;border-bottom:1px solid #343A3F}.cl-bell h5 a{color:#B9F36B;font-weight:500;font-size:12px}
.cl-bell ul{list-style:none;margin:0;padding:0}.cl-bell li{position:relative;padding:12px 14px 12px 28px;font-size:13px;color:#92999F;border-bottom:1px solid #343A3F}
.cl-bell li b{color:#F5F5F0}.cl-bell li small{float:right}
.cl-bell li.u::before{content:"";position:absolute;left:12px;top:18px;width:7px;height:7px;border-radius:50%;background:#B9F36B}
/* a11y: contrast and focus */.cl-bell > button{color:#999999}.cl-bell > button > i{color:#ffffff}
/* a11y: contrast and focus */.cl-bell > button > i{color:#151719}`,
js:`(function(){document.querySelectorAll('.cl-bell').forEach(function(w){var b=w.querySelector('button');b.onclick=function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')};
w.querySelector('h5 a').onclick=function(e){e.preventDefault();w.querySelectorAll('li.u').forEach(function(l){l.classList.remove('u')});var i=b.querySelector('i');if(i)i.remove();b.setAttribute('aria-label','Notifications')}});})();`});
