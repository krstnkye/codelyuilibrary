/* Codely — batch 3 (Dec 9 2026), file 4 of 4: Testimonials, Team & About, FAQ patterns, Comparison tables, Feature highlights.
   Conventions: class prefix clh-*, accent #B9F36B, violet #A78BFA, ink #151719, JS in an IIFE, reduced-motion fallbacks. */

/* ================= TESTIMONIALS ================= */
R({c:'testimonials', n:'Social Post Style Testimonials', d:'Testimonials styled like social media posts: avatar, name, handle, verified tick, post text with highlighted mentions and a date.', l:'Easy', s:'.clh-tweets', p:'full', tags:['social-proof','posts','masonry'],
h:`<section class="clh-tweets">
  <h2>Loved by builders</h2>
  <div class="cols">
    <article><header><span class="av" style="--c:#B9F36B">DL</span><div><b>Dana Lee <i aria-label="verified">✓</i></b><small>@danabuilds</small></div></header><p>Rebuilt our entire funnel with <em>@codely</em> components in one weekend. Conversion is up 22%. Not even joking.</p><time>Dec 2, 2026</time></article>
    <article><header><span class="av" style="--c:#A78BFA">RK</span><div><b>Raj Kumar</b><small>@rajdesigns</small></div></header><p>Finally a library that respects accessibility out of the box. Focus states, ARIA, reduced motion. Chef's kiss.</p><time>Nov 28, 2026</time></article>
    <article><header><span class="av" style="--c:#5EE7F5">SO</span><div><b>Sofia Ortiz <i aria-label="verified">✓</i></b><small>@sofiaships</small></div></header><p>Pasted the pricing table into Systeme.io and it just worked. That never happens.</p><time>Nov 20, 2026</time></article>
    <article><header><span class="av" style="--c:#F5C76B">TB</span><div><b>Tom Becker</b><small>@tombecker</small></div></header><p>The AI assistant wrote a hero section better than my last agency did. Slightly scared, mostly thrilled.</p><time>Nov 14, 2026</time></article>
  </div>
</section>`,
css:`.clh-tweets{max-width:1000px;margin:0 auto;padding:44px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-tweets h2{margin:0 0 22px;text-align:center;font:700 32px "Space Grotesk",sans-serif}
.clh-tweets .cols{columns:2 300px;column-gap:16px}
.clh-tweets article{break-inside:avoid;margin-bottom:16px;padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;transition:border-color .2s}
.clh-tweets article:hover{border-color:#4A5257}
.clh-tweets header{display:flex;gap:10px;align-items:center;margin-bottom:10px}
.clh-tweets .av{display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--c);color:#151719;font-weight:800;font-size:13px}
.clh-tweets b{display:flex;align-items:center;gap:4px}.clh-tweets b i{display:inline-grid;place-items:center;width:16px;height:16px;border-radius:50%;background:#A78BFA;color:#151719;font-style:normal;font-size:10px}
.clh-tweets small{color:#92999F}.clh-tweets p{margin:0 0 10px;line-height:1.55}.clh-tweets em{font-style:normal;color:#B9F36B}.clh-tweets time{color:#92999F;font-size:13px}
@media (prefers-reduced-motion:reduce){.clh-tweets,.clh-tweets *,.clh-tweets::before,.clh-tweets::after,.clh-tweets *::before,.clh-tweets *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

R({c:'testimonials', n:'Case Study Metric Testimonial', d:'A big results-led testimonial: client logo, headline metric, quote, person and a "Read the case study" link, split in two columns.', l:'Easy', s:'.clh-case', p:'full', tags:['case-study','metrics','b2b'],
h:`<section class="clh-case">
  <div class="m"><span class="logo">◼ Brightloop</span><b>+212%</b><p>trial sign-ups in 90 days</p><ul><li><b>3.1×</b> faster page builds</li><li><b>-40%</b> bounce rate</li></ul></div>
  <figure><blockquote>"We replaced a six-week agency sprint with two days of copy-paste. The results speak for themselves, and our designers finally have time for real work."</blockquote>
    <figcaption><span class="av" aria-hidden="true">DL</span><span><b>Dana Lee</b>Head of Growth, Brightloop</span></figcaption>
    <a href="#">Read the case study →</a></figure>
</section>`,
css:`.clh-case{display:grid;grid-template-columns:1fr 1.4fr;gap:0;max-width:980px;margin:40px auto;border-radius:24px;overflow:hidden;border:1px solid #343A3F;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-case .m{padding:36px;background:linear-gradient(160deg,#B9F36B,#7EE0B5);color:#151719}
.clh-case .logo{font:800 16px "Space Grotesk",sans-serif}.clh-case .m>b{display:block;margin-top:40px;font:700 clamp(54px,8vw,80px)/1 "Space Grotesk",sans-serif;letter-spacing:-.03em}
.clh-case .m>p{margin:4px 0 24px;font-weight:600}.clh-case ul{list-style:none;margin:0;padding:16px 0 0;border-top:1px solid rgba(21,23,25,.2);display:grid;gap:6px}
.clh-case figure{margin:0;padding:36px;background:#22272B;display:flex;flex-direction:column;justify-content:center}
.clh-case blockquote{margin:0 0 22px;font:500 clamp(18px,2.4vw,22px)/1.5 "Space Grotesk",sans-serif}
.clh-case figcaption{display:flex;gap:12px;align-items:center;margin-bottom:18px}.clh-case figcaption span:last-child{display:grid;color:#92999F;font-size:14px}.clh-case figcaption b{color:#F5F5F0}
.clh-case .av{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#A78BFA;color:#151719;font-weight:800}
.clh-case a{align-self:flex-start;color:#B9F36B;font-weight:700}.clh-case a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:720px){.clh-case{grid-template-columns:1fr;margin:20px}}`,
js:``});

R({c:'testimonials', n:'Filterable Testimonial Grid', d:'Testimonials with role filter chips (Designers, Developers, Marketers) that fade cards in and out, plus a live count.', l:'Medium', s:'.clh-tfilt', p:'full', tags:['filter','grid','reviews'],
h:`<section class="clh-tfilt" data-tfilt>
  <div class="chips" role="group" aria-label="Filter by role"><button type="button" aria-pressed="true" data-f="all">Everyone</button><button type="button" aria-pressed="false" data-f="design">Designers</button><button type="button" aria-pressed="false" data-f="dev">Developers</button><button type="button" aria-pressed="false" data-f="mkt">Marketers</button></div>
  <p class="ct" role="status"></p>
  <div class="grid">
    <figure data-r="design"><blockquote>"The design tokens just make sense. I changed one colour and the whole site followed."</blockquote><figcaption><b>Ana O.</b> · Product Designer</figcaption></figure>
    <figure data-r="dev"><blockquote>"Clean, framework-free code I can actually read. Dropped it into Next.js in minutes."</blockquote><figcaption><b>Leo K.</b> · Frontend Dev</figcaption></figure>
    <figure data-r="mkt"><blockquote>"Our webinar page went from idea to live in an afternoon. Registrations doubled."</blockquote><figcaption><b>Priya N.</b> · Growth Marketer</figcaption></figure>
    <figure data-r="design"><blockquote>"Every component has a proper focus state. I didn't have to fix a single one."</blockquote><figcaption><b>Sam T.</b> · UI Designer</figcaption></figure>
    <figure data-r="mkt"><blockquote>"The countdown and sticky bars are pure conversion gold."</blockquote><figcaption><b>Jordan R.</b> · Funnel Builder</figcaption></figure>
    <figure data-r="dev"><blockquote>"No dependencies, no build step. Exactly what I needed for client sites."</blockquote><figcaption><b>Mei L.</b> · Freelance Dev</figcaption></figure>
  </div>
</section>`,
css:`.clh-tfilt{max-width:1000px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-tfilt .chips{display:flex;justify-content:center;flex-wrap:wrap;gap:8px}
.clh-tfilt .chips button{padding:8px 16px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.clh-tfilt .chips [aria-pressed=true]{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clh-tfilt .ct{text-align:center;color:#92999F;font-size:13px;margin:10px 0 18px}
.clh-tfilt .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}
.clh-tfilt figure{margin:0;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;animation:clh-in .35s ease}
.clh-tfilt blockquote{margin:0 0 14px;line-height:1.55}.clh-tfilt figcaption{color:#92999F;font-size:13px}.clh-tfilt figcaption b{color:#B9F36B}
.clh-tfilt button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clh-in{from{opacity:0;transform:scale(.97)}}
@media (prefers-reduced-motion:reduce){.clh-tfilt figure{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-tfilt]');if(!w)return;var figs=w.querySelectorAll('figure'),ct=w.querySelector('.ct');
function run(f){var n=0;figs.forEach(function(x){var on=f==='all'||x.dataset.r===f;x.hidden=!on;if(on)n++;});ct.textContent='Showing '+n+' review'+(n===1?'':'s');w.querySelectorAll('[data-f]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f)});}
w.querySelectorAll('[data-f]').forEach(function(b){b.addEventListener('click',function(){run(b.dataset.f)})});run('all');
})();`});

R({c:'testimonials', n:'Review Card Carousel with Arrows', d:'A horizontally scrolling row of star-rated review cards with prev/next arrow buttons that disable at the ends.', l:'Medium', s:'.clh-rcar', p:'full', tags:['carousel','reviews','scroll-snap'],
h:`<section class="clh-rcar" data-rcar aria-roledescription="carousel" aria-label="Customer reviews">
  <header><h2>What customers say</h2><div><button type="button" class="pv" aria-label="Previous reviews">←</button><button type="button" class="nx" aria-label="Next reviews">→</button></div></header>
  <ul class="track">
    <li><span class="st" aria-label="5 out of 5 stars">★★★★★</span><p>"Best purchase for my agency this year. Saves hours every week."</p><b>Chris P.</b><small>Agency owner</small></li>
    <li><span class="st" aria-label="5 out of 5 stars">★★★★★</span><p>"Gorgeous out of the box and easy to tweak. The docs are great too."</p><b>Hana S.</b><small>Designer</small></li>
    <li><span class="st" aria-label="4 out of 5 stars">★★★★☆</span><p>"Huge library and it keeps growing. Wish there were even more forms!"</p><b>Marco D.</b><small>Developer</small></li>
    <li><span class="st" aria-label="5 out of 5 stars">★★★★★</span><p>"My clients think I'm a wizard. I'm just really good at copy-paste."</p><b>Jo W.</b><small>Freelancer</small></li>
    <li><span class="st" aria-label="5 out of 5 stars">★★★★★</span><p>"Works perfectly in Webflow and WordPress. No conflicts at all."</p><b>Ravi M.</b><small>Web consultant</small></li>
  </ul>
</section>`,
css:`.clh-rcar{max-width:1000px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-rcar header{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.clh-rcar h2{margin:0;font:700 28px "Space Grotesk",sans-serif}
.clh-rcar header div{display:flex;gap:8px}
.clh-rcar header button{width:44px;height:44px;border-radius:50%;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font-size:18px;cursor:pointer;transition:background .2s}
.clh-rcar header button:hover:not(:disabled){background:#B9F36B;color:#151719}.clh-rcar header button:disabled{opacity:.3;cursor:default}
.clh-rcar .track{list-style:none;margin:0;padding:0 0 8px;display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 32px)/3);gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;scrollbar-width:none}
.clh-rcar .track::-webkit-scrollbar{display:none}
.clh-rcar li{scroll-snap-align:start;padding:22px;border-radius:18px;background:#22272B;border:1px solid #343A3F}
.clh-rcar .st{color:#F5C76B;letter-spacing:2px}.clh-rcar p{margin:10px 0 14px;line-height:1.55}.clh-rcar small{display:block;color:#92999F}
.clh-rcar button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:820px){.clh-rcar .track{grid-auto-columns:80%}}
@media (prefers-reduced-motion:reduce){.clh-rcar .track{scroll-behavior:auto}}`,
js:`(function(){
var w=document.querySelector('[data-rcar]');if(!w)return;var tr=w.querySelector('.track'),pv=w.querySelector('.pv'),nx=w.querySelector('.nx');
function step(){var li=tr.querySelector('li');return li.offsetWidth+16;}
function upd(){pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4;}
pv.addEventListener('click',function(){tr.scrollLeft-=step()});nx.addEventListener('click',function(){tr.scrollLeft+=step()});
tr.addEventListener('scroll',upd,{passive:true});window.addEventListener('resize',upd);upd();
})();`});

R({c:'testimonials', n:'Avatar Switcher Testimonial', d:'One large quote with a row of avatars below; clicking an avatar crossfades to that person\'s quote. Auto-advances, pauses on hover.', l:'Medium', s:'.clh-avsw', p:'center', tags:['testimonial','avatars','switcher'],
h:`<section class="clh-avsw" data-avsw aria-label="Testimonials">
  <blockquote aria-live="polite"><p class="q"></p><footer><b class="n"></b><span class="r"></span></footer></blockquote>
  <div class="avs" role="tablist" aria-label="Choose a testimonial">
    <button type="button" role="tab" style="--c:#B9F36B" data-q="It's the first UI kit I've used where I didn't need to fix anything. Everything just fits together." data-n="Maya Singh" data-r="Head of Design, Codely">MS</button>
    <button type="button" role="tab" style="--c:#A78BFA" data-q="Our checkout page conversion went up 18% after swapping in the new order summary and trust badges." data-n="Leo Kim" data-r="Founder, Pagewise">LK</button>
    <button type="button" role="tab" style="--c:#5EE7F5" data-q="I teach web design and now recommend Codely to every student. The code is clean enough to learn from." data-n="Ana Ortiz" data-r="Instructor, BuildSchool">AO</button>
    <button type="button" role="tab" style="--c:#F5C76B" data-q="We launched three client sites in a week. That used to take a month." data-n="Jordan Reyes" data-r="Partner, North Studio">JR</button>
  </div>
</section>`,
css:`.clh-avsw{box-sizing:border-box;width:min(640px,100%);padding:36px 28px;text-align:center;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-avsw blockquote{margin:0 0 24px;min-height:170px}
.clh-avsw .q{margin:0 0 18px;font:500 clamp(20px,3vw,26px)/1.45 "Space Grotesk",sans-serif;transition:opacity .3s}
.clh-avsw .q::before{content:"“";display:block;font:700 56px/0.8 Georgia,serif;color:#B9F36B}
.clh-avsw footer{transition:opacity .3s}.clh-avsw .n{display:block}.clh-avsw .r{color:#92999F;font-size:14px}
.clh-avsw.fade .q,.clh-avsw.fade footer{opacity:0}
.clh-avsw .avs{display:flex;justify-content:center;gap:12px}
.clh-avsw .avs button{width:52px;height:52px;border:3px solid transparent;border-radius:50%;background:var(--c);background-clip:padding-box;color:#151719;font:800 14px Inter,sans-serif;cursor:pointer;opacity:.45;transition:opacity .2s,transform .2s,border-color .2s}
.clh-avsw .avs button:hover{opacity:.8}.clh-avsw .avs [aria-selected=true]{opacity:1;transform:scale(1.12);border-color:#F5F5F0}
.clh-avsw button:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.clh-avsw .q,.clh-avsw footer,.clh-avsw .avs button{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-avsw]');if(!w)return;var bs=w.querySelectorAll('.avs button'),i=0,t,paused=false;
function show(k){i=k;var b=bs[k];w.classList.add('fade');setTimeout(function(){w.querySelector('.q').textContent=b.dataset.q;w.querySelector('.n').textContent=b.dataset.n;w.querySelector('.r').textContent=b.dataset.r;w.classList.remove('fade');},matchMedia('(prefers-reduced-motion:reduce)').matches?0:250);
bs.forEach(function(x,j){x.setAttribute('aria-selected',j===k);x.setAttribute('aria-label',x.dataset.n)});}
bs.forEach(function(b,k){b.addEventListener('click',function(){show(k)})});
w.addEventListener('mouseenter',function(){paused=true});w.addEventListener('mouseleave',function(){paused=false});w.addEventListener('focusin',function(){paused=true});w.addEventListener('focusout',function(){paused=false});
t=setInterval(function(){if(!paused)show((i+1)%bs.length)},6000);show(0);
})();`});

R({c:'testimonials', n:'Stacked Card Deck Testimonials', d:'Testimonials stacked like a deck of cards; click "Next" and the top card flies away to reveal the next one, then loops.', l:'Medium', s:'.clh-deck', p:'center', tags:['stack','cards','animation'],
h:`<section class="clh-deck" data-deck>
  <div class="stack">
    <figure style="--c:#B9F36B"><blockquote>"Absolutely the fastest way to ship a beautiful page."</blockquote><figcaption>Dana Lee · Brightloop</figcaption></figure>
    <figure style="--c:#A78BFA"><blockquote>"The accessibility details alone are worth the price."</blockquote><figcaption>Raj Kumar · Designer</figcaption></figure>
    <figure style="--c:#5EE7F5"><blockquote>"I use it on every client project now. Zero regrets."</blockquote><figcaption>Sofia Ortiz · Freelancer</figcaption></figure>
    <figure style="--c:#F5C76B"><blockquote>"Our team finally speaks the same design language."</blockquote><figcaption>Tom Becker · Studio lead</figcaption></figure>
  </div>
  <button type="button">Next testimonial →</button>
</section>`,
css:`.clh-deck{display:grid;justify-items:center;gap:28px;width:min(420px,100%);font:15px Inter,system-ui,sans-serif;color:#151719}
.clh-deck .stack{position:relative;width:100%;height:230px}
.clh-deck figure{position:absolute;inset:0;margin:0;display:flex;flex-direction:column;justify-content:space-between;padding:26px;box-sizing:border-box;border-radius:22px;background:var(--c);box-shadow:0 18px 40px rgba(0,0,0,.35);transition:transform .5s cubic-bezier(.2,.7,.2,1),opacity .5s}
.clh-deck figure:nth-child(1){z-index:4}.clh-deck figure:nth-child(2){z-index:3;transform:translateY(14px) scale(.95) rotate(2deg)}.clh-deck figure:nth-child(3){z-index:2;transform:translateY(28px) scale(.9) rotate(-2deg)}.clh-deck figure:nth-child(n+4){z-index:1;transform:translateY(40px) scale(.86);opacity:0}
.clh-deck figure.fly{transform:translateX(120%) rotate(18deg)!important;opacity:0}
.clh-deck blockquote{margin:0;font:600 22px/1.35 "Space Grotesk",sans-serif}.clh-deck figcaption{font-weight:700;opacity:.75}
.clh-deck button{padding:12px 20px;border-radius:12px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:700 14px Inter,sans-serif;cursor:pointer}
.clh-deck button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clh-deck figure{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-deck]');if(!w)return;var st=w.querySelector('.stack'),busy=false,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
st.setAttribute('aria-live','polite');
w.querySelector('button').addEventListener('click',function(){if(busy)return;busy=true;var top=st.firstElementChild;top.classList.add('fly');
setTimeout(function(){top.classList.remove('fly');st.appendChild(top);busy=false;},reduce?0:450);});
})();`});

R({c:'testimonials', n:'Review Platform Ratings Strip', d:'A trust strip showing scores from review platforms (G2, Capterra, Trustpilot, Product Hunt style) with stars and review counts.', l:'Easy', s:'.clh-plat', p:'full', tags:['ratings','trust','badges'],
h:`<section class="clh-plat" aria-label="Ratings on review sites">
  <div><span class="lg" style="--c:#FF7777">G2</span><span class="sc"><b>4.8</b><i aria-hidden="true">★★★★★</i></span><small>1,240 reviews</small></div>
  <div><span class="lg" style="--c:#5EE7F5">Capterra</span><span class="sc"><b>4.9</b><i aria-hidden="true">★★★★★</i></span><small>860 reviews</small></div>
  <div><span class="lg" style="--c:#B9F36B">Trustpilot</span><span class="sc"><b>4.7</b><i aria-hidden="true">★★★★★</i></span><small>2,105 reviews</small></div>
  <div><span class="lg" style="--c:#F5C76B">Product Hunt</span><span class="sc"><b>#1</b><i aria-hidden="true">🏆</i></span><small>Product of the Day</small></div>
</section>`,
css:`.clh-plat{display:grid;grid-template-columns:repeat(4,1fr);max-width:980px;margin:0 auto;padding:24px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-plat div{display:grid;justify-items:center;gap:4px;padding:14px;text-align:center}
.clh-plat div+div{border-left:1px solid #343A3F}
.clh-plat .lg{font:800 15px "Space Grotesk",sans-serif;color:var(--c)}
.clh-plat .sc{display:flex;align-items:center;gap:8px}.clh-plat .sc b{font:700 26px "Space Grotesk",sans-serif}.clh-plat .sc i{font-style:normal;color:#F5C76B;letter-spacing:1px}
.clh-plat small{color:#92999F}
@media (max-width:720px){.clh-plat{grid-template-columns:1fr 1fr}.clh-plat div:nth-child(3){border-left:0}.clh-plat div:nth-child(n+3){border-top:1px solid #343A3F}}`,
js:``});

R({c:'testimonials', n:'Featured Quote with Signature', d:'A single elegant testimonial with a portrait ring, big serif quote, and an animated handwritten-style SVG signature.', l:'Easy', s:'.clh-sig', p:'center', tags:['quote','signature','founder'],
h:`<figure class="clh-sig">
  <div class="pic" aria-hidden="true">MS</div>
  <blockquote>"We built Codely because we were tired of rebuilding the same components for every client. I hope it gives you back the hours it gave us."</blockquote>
  <svg viewBox="0 0 220 60" aria-hidden="true"><path d="M8 40c10-22 22-30 26-20s-8 26-2 26 14-28 22-26-2 22 6 22 10-18 18-18 0 16 8 16 12-24 20-20-6 20 4 20 16-12 26-14 20 2 30-4"/></svg>
  <figcaption><b>Maya Singh</b>Co-founder, Codely</figcaption>
</figure>`,
css:`.clh-sig{box-sizing:border-box;width:min(600px,100%);margin:0;padding:36px 28px;border-radius:24px;background:#22272B;border:1px solid #343A3F;text-align:center;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-sig .pic{display:grid;place-items:center;width:80px;height:80px;margin:0 auto 18px;border-radius:50%;background:#2B3136;font:800 24px "Space Grotesk",sans-serif;box-shadow:0 0 0 4px #22272B,0 0 0 6px #B9F36B}
.clh-sig blockquote{margin:0 0 10px;font:italic 400 clamp(19px,2.8vw,24px)/1.5 Georgia,serif}
.clh-sig svg{width:200px;height:56px;fill:none;stroke:#B9F36B;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round}
.clh-sig path{stroke-dasharray:600;stroke-dashoffset:600;animation:clh-sign 2.5s .3s ease forwards}
.clh-sig figcaption{display:grid;color:#92999F;font-size:14px}.clh-sig figcaption b{color:#F5F5F0;font-size:16px}
@keyframes clh-sign{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.clh-sig path{animation:none;stroke-dashoffset:0}}`,
js:``});

/* ================= TEAM & ABOUT ================= */
R({c:'team', n:'Team Grid with Hover Socials', d:'Team member cards with gradient portraits; on hover or focus, social links slide up over the photo.', l:'Easy', s:'.clh-team', p:'full', tags:['team','about','hover'],
h:`<section class="clh-team">
  <h2>Meet the team</h2><p class="sub">Small team, big output. We're spread across four time zones.</p>
  <ul>
    <li><div class="ph" style="--g:linear-gradient(160deg,#B9F36B,#5EE7F5)"><span aria-hidden="true">MS</span><nav aria-label="Maya Singh on social"><a href="#" aria-label="Maya Singh on LinkedIn">in</a><a href="#" aria-label="Maya Singh on X">𝕏</a></nav></div><b>Maya Singh</b><small>Co-founder · Design</small></li>
    <li><div class="ph" style="--g:linear-gradient(160deg,#A78BFA,#FF9FD2)"><span aria-hidden="true">LK</span><nav aria-label="Leo Kim on social"><a href="#" aria-label="Leo Kim on LinkedIn">in</a><a href="#" aria-label="Leo Kim on GitHub">gh</a></nav></div><b>Leo Kim</b><small>Co-founder · Engineering</small></li>
    <li><div class="ph" style="--g:linear-gradient(160deg,#F5C76B,#FF7777)"><span aria-hidden="true">AO</span><nav aria-label="Ana Ortiz on social"><a href="#" aria-label="Ana Ortiz on LinkedIn">in</a><a href="#" aria-label="Ana Ortiz on Dribbble">◎</a></nav></div><b>Ana Ortiz</b><small>Product Designer</small></li>
    <li><div class="ph" style="--g:linear-gradient(160deg,#5EE7F5,#A78BFA)"><span aria-hidden="true">JR</span><nav aria-label="Jordan Reyes on social"><a href="#" aria-label="Jordan Reyes on LinkedIn">in</a><a href="#" aria-label="Jordan Reyes on X">𝕏</a></nav></div><b>Jordan Reyes</b><small>Customer Success</small></li>
  </ul>
</section>`,
css:`.clh-team{max-width:1040px;margin:0 auto;padding:48px 20px;text-align:center;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-team h2{margin:0;font:700 34px "Space Grotesk",sans-serif}.clh-team .sub{margin:8px 0 28px;color:#92999F}
.clh-team ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:20px}
.clh-team .ph{position:relative;aspect-ratio:4/5;border-radius:20px;background:var(--g);overflow:hidden;margin-bottom:12px}
.clh-team .ph span{position:absolute;inset:0;display:grid;place-items:center;font:800 54px "Space Grotesk",sans-serif;color:rgba(21,23,25,.55)}
.clh-team nav{position:absolute;left:12px;right:12px;bottom:12px;display:flex;justify-content:center;gap:8px;padding:8px;border-radius:14px;background:rgba(21,23,25,.75);backdrop-filter:blur(8px);transform:translateY(130%);transition:transform .3s cubic-bezier(.2,.7,.2,1)}
.clh-team li:hover nav,.clh-team nav:focus-within{transform:none}
.clh-team nav a{display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:#2B3136;color:#F5F5F0;font-weight:800;font-size:13px;text-decoration:none}.clh-team nav a:hover{background:#B9F36B;color:#151719}
.clh-team nav a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clh-team b{display:block;font-size:17px}.clh-team small{color:#92999F}
@media (hover:none){.clh-team nav{transform:none}}
@media (prefers-reduced-motion:reduce){.clh-team nav{transition:none}}`,
js:``});

R({c:'team', n:'Founder Story Split Section', d:'An About section with a founder portrait card on one side and a story with a timeline of key moments on the other.', l:'Easy', s:'.clh-story', p:'full', tags:['about','founder','story'],
h:`<section class="clh-story">
  <div class="pic"><div class="ph" aria-hidden="true">MS</div><p><b>Maya Singh</b>Founder &amp; CEO</p></div>
  <div class="tx">
    <span class="eyebrow">Our story</span>
    <h2>Built by a designer who was tired of starting from scratch</h2>
    <p>In 2023 I was building my 40th landing page for a client and realised I had rebuilt the same pricing table a dozen times. So I started a folder of reusable snippets. Friends asked for it. Then their friends did.</p>
    <ol><li><b>2023</b>A folder of 30 snippets shared with friends</li><li><b>2024</b>Launched publicly, 5,000 users in month one</li><li><b>2026</b>600+ components and a team of eight</li></ol>
  </div>
</section>`,
css:`.clh-story{display:grid;grid-template-columns:.8fr 1.2fr;gap:40px;align-items:center;max-width:1000px;margin:0 auto;padding:56px 20px;font:16px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-story .pic{position:relative}
.clh-story .ph{display:grid;place-items:center;aspect-ratio:4/5;border-radius:24px;background:linear-gradient(160deg,#A78BFA,#B9F36B);font:800 80px "Space Grotesk",sans-serif;color:rgba(21,23,25,.45);transform:rotate(-2deg)}
.clh-story .pic p{position:absolute;right:-12px;bottom:24px;margin:0;display:grid;padding:12px 16px;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:#92999F;font-size:13px;box-shadow:0 14px 30px rgba(0,0,0,.4)}.clh-story .pic b{color:#F5F5F0;font-size:15px}
.clh-story .eyebrow{color:#B9F36B;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.1em}
.clh-story h2{margin:8px 0 14px;font:700 clamp(26px,3.6vw,36px)/1.2 "Space Grotesk",sans-serif}
.clh-story .tx>p{margin:0 0 22px;color:#C9CED2;line-height:1.7}
.clh-story ol{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.clh-story li{display:flex;gap:16px;align-items:baseline;padding-left:14px;border-left:2px solid #343A3F;color:#C9CED2}.clh-story li b{color:#B9F36B;font:700 15px "JetBrains Mono",monospace}
@media (max-width:760px){.clh-story{grid-template-columns:1fr}.clh-story .pic{max-width:320px}}`,
js:``});

R({c:'team', n:'Company Values Grid', d:'A grid of company values with big emoji icons, short titles and one-line explanations; cards tilt slightly on hover.', l:'Easy', s:'.clh-values', p:'full', tags:['values','culture','about'],
h:`<section class="clh-values">
  <h2>What we believe</h2>
  <ul>
    <li><i aria-hidden="true">🎯</i><b>Clarity over cleverness</b><p>If it needs explaining, it needs redesigning.</p></li>
    <li><i aria-hidden="true">♿</i><b>Accessible by default</b><p>Everyone deserves a great experience, not just most people.</p></li>
    <li><i aria-hidden="true">🚢</i><b>Ship, then polish</b><p>Real feedback beats perfect plans.</p></li>
    <li><i aria-hidden="true">🤝</i><b>Kind and candid</b><p>We say the hard thing, and we say it with care.</p></li>
    <li><i aria-hidden="true">🌱</i><b>Leave it better</b><p>Every file, page and process, a bit better than we found it.</p></li>
    <li><i aria-hidden="true">🏡</i><b>Remote, not distant</b><p>Async by default, together when it matters.</p></li>
  </ul>
</section>`,
css:`.clh-values{max-width:1000px;margin:0 auto;padding:48px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-values h2{margin:0 0 24px;text-align:center;font:700 32px "Space Grotesk",sans-serif}
.clh-values ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.clh-values li{padding:24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;transition:transform .25s,border-color .25s}
.clh-values li:hover{transform:rotate(-1deg) translateY(-3px);border-color:#B9F36B}
.clh-values li:nth-child(even):hover{transform:rotate(1deg) translateY(-3px)}
.clh-values i{display:block;font-style:normal;font-size:34px;margin-bottom:12px}
.clh-values b{display:block;margin-bottom:6px;font:700 18px "Space Grotesk",sans-serif}.clh-values p{margin:0;color:#92999F;line-height:1.5}
@media (max-width:760px){.clh-values ul{grid-template-columns:1fr 1fr}}@media (max-width:480px){.clh-values ul{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clh-values li{transition:none}.clh-values li:hover{transform:none}}`,
js:``});

R({c:'team', n:'Company Milestones Counter Strip', d:'An About-page strip of big numbers (founded, team size, customers, countries) that count up when they scroll into view.', l:'Medium', s:'.clh-miles', p:'full', tags:['stats','about','count-up'],
h:`<section class="clh-miles" data-miles>
  <div><b data-to="2023">0</b><span>Founded</span></div>
  <div><b data-to="8">0</b><span>Team members</span></div>
  <div><b data-to="48000" data-suf="+">0</b><span>Customers</span></div>
  <div><b data-to="112">0</b><span>Countries</span></div>
</section>`,
css:`.clh-miles{display:grid;grid-template-columns:repeat(4,1fr);max-width:1000px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0;text-align:center}
.clh-miles div{padding:16px}.clh-miles div+div{border-left:1px solid #343A3F}
.clh-miles b{display:block;font:700 clamp(32px,5vw,52px)/1 "Space Grotesk",sans-serif;background:linear-gradient(135deg,#B9F36B,#A78BFA);-webkit-background-clip:text;background-clip:text;color:transparent;font-variant-numeric:tabular-nums}
.clh-miles span{display:block;margin-top:8px;color:#92999F}
@media (max-width:680px){.clh-miles{grid-template-columns:1fr 1fr}.clh-miles div:nth-child(3){border-left:0}.clh-miles div:nth-child(n+3){border-top:1px solid #343A3F}}
@media (prefers-reduced-motion:reduce){.clh-miles,.clh-miles *,.clh-miles::before,.clh-miles::after,.clh-miles *::before,.clh-miles *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-miles]');if(!w)return;var bs=w.querySelectorAll('[data-to]'),reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
function fmt(b,v){return (b.dataset.to>9999?Math.round(v).toLocaleString():Math.round(v))+(v>=+b.dataset.to?(b.dataset.suf||''):'');}
function run(){bs.forEach(function(b){var to=+b.dataset.to,from=to>1900&&to<2100?to-30:0,t0=null;if(reduce){b.textContent=fmt(b,to);return;}
function step(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-p,3);b.textContent=fmt(b,from+(to-from)*e);if(p<1)requestAnimationFrame(step);}requestAnimationFrame(step);});}
if(!('IntersectionObserver' in window))return run();
var io=new IntersectionObserver(function(es){if(es[0].isIntersecting){run();io.disconnect();}},{threshold:.4});io.observe(w);
})();`});

R({c:'team', n:'Team Member Bio Dialog', d:'Compact team cards that open a native dialog with a longer bio, fun facts and links. Focus returns to the card on close.', l:'Medium', s:'.clh-bio', p:'center', tags:['team','dialog','bio'],
h:`<section class="clh-bio" data-bio>
  <ul>
    <li><button type="button" data-n="Leo Kim" data-r="Co-founder · Engineering" data-b="Leo writes the code that makes Codely fast and framework-free. Before Codely he built payment systems at a fintech startup." data-f="Has a 400-day Duolingo streak in Korean." style="--c:#A78BFA"><span>LK</span><b>Leo Kim</b><small>Engineering</small></button></li>
    <li><button type="button" data-n="Ana Ortiz" data-r="Product Designer" data-b="Ana designs most of the components you copy every day and obsesses over focus states and spacing." data-f="Bakes sourdough every Sunday." style="--c:#F5C76B"><span>AO</span><b>Ana Ortiz</b><small>Design</small></button></li>
    <li><button type="button" data-n="Jordan Reyes" data-r="Customer Success" data-b="Jordan answers your emails, runs onboarding calls and turns your feedback into our roadmap." data-f="Ran a marathon in every continent except Antarctica (so far)." style="--c:#5EE7F5"><span>JR</span><b>Jordan Reyes</b><small>Support</small></button></li>
  </ul>
  <dialog aria-labelledby="clh-bio-n"><button type="button" class="x" aria-label="Close">×</button><span class="av" aria-hidden="true"></span><h3 id="clh-bio-n">Team member</h3><p class="r"></p><p class="b"></p><p class="f"></p><a href="#">Connect on LinkedIn →</a></dialog>
</section>`,
css:`.clh-bio{font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-bio ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,150px);gap:14px}
.clh-bio li button{display:grid;justify-items:center;gap:4px;width:100%;padding:18px 10px;border-radius:18px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit;cursor:pointer;transition:border-color .2s,transform .2s}
.clh-bio li button:hover{border-color:var(--c);transform:translateY(-3px)}
.clh-bio li span{display:grid;place-items:center;width:64px;height:64px;margin-bottom:6px;border-radius:50%;background:var(--c);color:#151719;font-weight:800}
.clh-bio small{color:#92999F;font-size:12px}
.clh-bio dialog{width:min(420px,90vw);padding:28px;border-radius:22px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;text-align:center}
.clh-bio dialog::backdrop{background:rgba(0,0,0,.6);backdrop-filter:blur(3px)}
.clh-bio .x{position:absolute;top:12px;right:12px;width:32px;height:32px;border:0;border-radius:8px;background:#2B3136;color:#F5F5F0;font-size:18px;cursor:pointer}
.clh-bio .av{display:grid;place-items:center;width:84px;height:84px;margin:0 auto 10px;border-radius:50%;color:#151719;font:800 24px "Space Grotesk",sans-serif}
.clh-bio h3{margin:0;font:700 22px "Space Grotesk",sans-serif}.clh-bio .r{margin:2px 0 14px;color:#B9F36B}.clh-bio .b{margin:0 0 12px;color:#C9CED2;line-height:1.6}
.clh-bio .f{margin:0 0 16px;padding:10px;border-radius:10px;background:#151719;color:#92999F;font-size:14px}.clh-bio .f::before{content:"Fun fact: ";color:#F5F5F0;font-weight:700}
.clh-bio dialog a{color:#B9F36B;font-weight:700}
.clh-bio :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:520px){.clh-bio ul{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.clh-bio li button{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-bio]');if(!w)return;var d=w.querySelector('dialog'),last=null;
w.querySelectorAll('li button').forEach(function(b){b.addEventListener('click',function(){last=b;var s=b.dataset,av=d.querySelector('.av');av.textContent=b.querySelector('span').textContent;av.style.background=b.style.getPropertyValue('--c');
d.querySelector('h3').textContent=s.n;d.querySelector('.r').textContent=s.r;d.querySelector('.b').textContent=s.b;d.querySelector('.f').textContent=s.f;d.showModal();});});
d.querySelector('.x').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('close',function(){if(last)last.focus()});
})();`});

R({c:'team', n:'Org Chart Tree', d:'A pure-CSS organisation chart with connector lines between a CEO, department leads and team members. Scrolls sideways on small screens.', l:'Medium', s:'.clh-org', p:'full', tags:['org-chart','tree','css-only'],
h:`<section class="clh-org" aria-label="Organisation chart">
  <ul><li><div class="n top"><b>Maya Singh</b><small>CEO</small></div>
    <ul>
      <li><div class="n"><b>Leo Kim</b><small>CTO</small></div><ul><li><div class="n s"><b>Mei L.</b><small>Frontend</small></div></li><li><div class="n s"><b>Raj K.</b><small>Platform</small></div></li></ul></li>
      <li><div class="n"><b>Ana Ortiz</b><small>Head of Design</small></div><ul><li><div class="n s"><b>Sam T.</b><small>UI</small></div></li></ul></li>
      <li><div class="n"><b>Jordan Reyes</b><small>Head of Success</small></div><ul><li><div class="n s"><b>Priya N.</b><small>Support</small></div></li><li><div class="n s"><b>Tom B.</b><small>Onboarding</small></div></li></ul></li>
    </ul></li></ul>
</section>`,
css:`.clh-org{overflow-x:auto;padding:36px 20px;font:13px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-org ul{display:flex;justify-content:center;margin:0;padding:22px 0 0;list-style:none;position:relative}
.clh-org>ul{padding-top:0;min-width:640px}
.clh-org li{position:relative;padding:22px 8px 0;text-align:center}
.clh-org>ul>li{padding-top:0}
.clh-org li::before,.clh-org li::after{content:"";position:absolute;top:0;right:50%;width:50%;height:22px;border-top:2px solid #343A3F}
.clh-org li::after{right:auto;left:50%;border-left:2px solid #343A3F}
.clh-org li:only-child::before,.clh-org li:only-child::after{display:none}.clh-org li:only-child{padding-top:22px}.clh-org>ul>li:only-child{padding-top:0}
.clh-org li:first-child::before,.clh-org li:last-child::after{border:0}
.clh-org li:last-child::before{border-right:2px solid #343A3F;border-radius:0 8px 0 0}.clh-org li:first-child::after{border-radius:8px 0 0 0}
.clh-org ul ul::before{content:"";position:absolute;top:0;left:50%;height:22px;border-left:2px solid #343A3F}
.clh-org .n{display:inline-grid;min-width:110px;padding:10px 12px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.clh-org .top{background:#B9F36B;border-color:#B9F36B;color:#151719}.clh-org .top small{color:#151719;opacity:.7}
.clh-org .s{min-width:90px;background:#1B1E21}
.clh-org small{color:#92999F}`,
js:``});

R({c:'team', n:'Careers Job Listings', d:'A "We\'re hiring" section with department filter, location/remote badges, salary ranges and apply links; shows a count per filter.', l:'Medium', s:'.clh-jobs', p:'full', tags:['careers','jobs','filter'],
h:`<section class="clh-jobs" data-jobs>
  <header><h2>Open roles</h2><label>Department <select><option value="all">All departments</option><option value="eng">Engineering</option><option value="design">Design</option><option value="growth">Growth</option></select></label></header>
  <p class="ct" role="status"></p>
  <ul>
    <li data-d="eng"><div><b>Senior Frontend Engineer</b><span class="tags"><i>Remote</i><i>Full-time</i><i>$140–170k</i></span></div><a href="#">Apply →</a></li>
    <li data-d="eng"><div><b>Developer Advocate</b><span class="tags"><i>Remote (EU)</i><i>Full-time</i></span></div><a href="#">Apply →</a></li>
    <li data-d="design"><div><b>Product Designer, Components</b><span class="tags"><i>Remote</i><i>Full-time</i><i>$110–135k</i></span></div><a href="#">Apply →</a></li>
    <li data-d="growth"><div><b>Content Marketer</b><span class="tags"><i>Manila or Remote</i><i>Contract</i></span></div><a href="#">Apply →</a></li>
  </ul>
  <p class="none" hidden>No open roles here right now. <a href="#">Send us your CV anyway</a>.</p>
</section>`,
css:`.clh-jobs{max-width:820px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-jobs header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px}.clh-jobs h2{margin:0;font:700 30px "Space Grotesk",sans-serif}
.clh-jobs label{color:#92999F;font-size:14px}.clh-jobs select{margin-left:6px;padding:9px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit}
.clh-jobs .ct{margin:8px 0 14px;color:#92999F;font-size:13px}
.clh-jobs ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.clh-jobs li{display:flex;justify-content:space-between;align-items:center;gap:14px;padding:18px 20px;border-radius:16px;background:#22272B;border:1px solid #343A3F;transition:border-color .2s}
.clh-jobs li:hover{border-color:#B9F36B}.clh-jobs b{display:block;font-size:17px;margin-bottom:6px}
.clh-jobs .tags{display:flex;flex-wrap:wrap;gap:6px}.clh-jobs .tags i{padding:3px 10px;border-radius:999px;background:#2B3136;color:#C9CED2;font-style:normal;font-size:12px}
.clh-jobs li a{flex:none;padding:10px 16px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.clh-jobs .none{color:#92999F}.clh-jobs .none a{color:#B9F36B}
.clh-jobs :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:560px){.clh-jobs li{flex-direction:column;align-items:flex-start}}
@media (prefers-reduced-motion:reduce){.clh-jobs,.clh-jobs *,.clh-jobs::before,.clh-jobs::after,.clh-jobs *::before,.clh-jobs *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-jobs]');if(!w)return;var sel=w.querySelector('select'),items=w.querySelectorAll('li');
function run(){var v=sel.value,n=0;items.forEach(function(li){var on=v==='all'||li.dataset.d===v;li.hidden=!on;if(on)n++;});w.querySelector('.ct').textContent=n+' open role'+(n===1?'':'s');w.querySelector('.none').hidden=n>0;}
sel.addEventListener('change',run);run();
})();`});

R({c:'team', n:'Office Culture Photo Mosaic', d:'An asymmetric photo mosaic for About pages with captions that reveal on hover, mixing tall, wide and square tiles.', l:'Easy', s:'.clh-mosaic', p:'full', tags:['culture','gallery','about'],
h:`<section class="clh-mosaic">
  <h2>Life at Codely</h2>
  <div class="grid">
    <figure class="t" style="--g:linear-gradient(160deg,#B9F36B,#5EE7F5)"><figcaption>Team retreat, Lisbon</figcaption></figure>
    <figure class="w" style="--g:linear-gradient(120deg,#A78BFA,#FF9FD2)"><figcaption>Friday demo day</figcaption></figure>
    <figure style="--g:linear-gradient(135deg,#F5C76B,#FF7777)"><figcaption>Design crit</figcaption></figure>
    <figure style="--g:linear-gradient(135deg,#5EE7F5,#A78BFA)"><figcaption>Remote coffee chat</figcaption></figure>
    <figure class="w" style="--g:linear-gradient(120deg,#7EE0B5,#B9F36B)"><figcaption>Hack week winners</figcaption></figure>
  </div>
</section>`,
css:`.clh-mosaic{max-width:1000px;margin:0 auto;padding:44px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-mosaic h2{margin:0 0 20px;font:700 30px "Space Grotesk",sans-serif}
.clh-mosaic .grid{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:160px;gap:12px}
.clh-mosaic figure{position:relative;margin:0;border-radius:18px;background:var(--g);overflow:hidden}
.clh-mosaic .t{grid-row:span 2}.clh-mosaic .w{grid-column:span 2}
.clh-mosaic figcaption{position:absolute;left:12px;bottom:12px;padding:6px 12px;border-radius:999px;background:rgba(21,23,25,.8);font-size:13px;font-weight:600;opacity:0;transform:translateY(8px);transition:.25s}
.clh-mosaic figure:hover figcaption{opacity:1;transform:none}
@media (hover:none){.clh-mosaic figcaption{opacity:1;transform:none}}
@media (max-width:640px){.clh-mosaic .grid{grid-template-columns:1fr 1fr;grid-auto-rows:130px}}
@media (prefers-reduced-motion:reduce){.clh-mosaic figcaption{transition:none}}`,
js:``});

/* ================= FAQ PATTERNS ================= */
R({c:'faq', n:'FAQ Category Tabs', d:'FAQ grouped into tabs (General, Billing, Technical); each tab holds native details/summary questions. Tabs follow the ARIA pattern.', l:'Medium', s:'.clh-faqtabs', p:'full', tags:['faq','tabs','details'],
h:`<section class="clh-faqtabs" data-faqtabs>
  <h2>Frequently asked questions</h2>
  <div class="tl" role="tablist" aria-label="FAQ topics"><button type="button" role="tab" aria-selected="true" aria-controls="clh-ft-1" id="clh-ftt-1">General</button><button type="button" role="tab" aria-selected="false" aria-controls="clh-ft-2" id="clh-ftt-2" tabindex="-1">Billing</button><button type="button" role="tab" aria-selected="false" aria-controls="clh-ft-3" id="clh-ftt-3" tabindex="-1">Technical</button></div>
  <div role="tabpanel" id="clh-ft-1" aria-labelledby="clh-ftt-1"><details><summary>What is Codely?</summary><p>A library of ready-to-paste components for any website builder.</p></details><details><summary>Do I need to know how to code?</summary><p>No. Copy, paste, and change the text. That's it.</p></details></div>
  <div role="tabpanel" id="clh-ft-2" aria-labelledby="clh-ftt-2" hidden><details><summary>Can I cancel anytime?</summary><p>Yes, cancel from your account in two clicks. No questions asked.</p></details><details><summary>Do you offer refunds?</summary><p>Full refund within 30 days if you're not happy.</p></details></div>
  <div role="tabpanel" id="clh-ft-3" aria-labelledby="clh-ftt-3" hidden><details><summary>Which builders are supported?</summary><p>WordPress, Webflow, Shopify, Wix, Systeme.io, HighLevel and more.</p></details><details><summary>Are components accessible?</summary><p>Yes, with keyboard support, ARIA and reduced-motion fallbacks.</p></details></div>
</section>`,
css:`.clh-faqtabs{max-width:720px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-faqtabs h2{margin:0 0 18px;text-align:center;font:700 30px "Space Grotesk",sans-serif}
.clh-faqtabs .tl{display:flex;justify-content:center;gap:4px;margin:0 auto 18px;padding:4px;width:fit-content;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.clh-faqtabs [role=tab]{padding:9px 18px;border:0;border-radius:10px;background:none;color:#92999F;font:700 14px Inter,sans-serif;cursor:pointer}
.clh-faqtabs [aria-selected=true]{background:#B9F36B;color:#151719}
.clh-faqtabs details{border-bottom:1px solid #343A3F}
.clh-faqtabs summary{display:flex;justify-content:space-between;padding:18px 4px;font-weight:600;cursor:pointer;list-style:none}.clh-faqtabs summary::-webkit-details-marker{display:none}
.clh-faqtabs summary::after{content:"+";color:#B9F36B;font-size:20px;transition:transform .2s}.clh-faqtabs details[open] summary::after{transform:rotate(45deg)}
.clh-faqtabs details p{margin:0 4px 18px;color:#C9CED2;line-height:1.6}
.clh-faqtabs :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clh-faqtabs,.clh-faqtabs *,.clh-faqtabs::before,.clh-faqtabs::after,.clh-faqtabs *::before,.clh-faqtabs *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-faqtabs]');if(!w)return;var tabs=w.querySelectorAll('[role=tab]');
function sel(i,f){tabs.forEach(function(t,k){var on=k===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on;});if(f)tabs[i].focus();}
tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(i)});t.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();sel((i+n+tabs.length)%tabs.length,true);}});});
})();`});

R({c:'faq', n:'Chat-Style FAQ', d:'Questions appear as chat buttons; tapping one adds it as a sent bubble, shows typing dots, then the answer as a reply.', l:'Medium', s:'.clh-faqchat', p:'center', tags:['faq','chat','conversational'],
h:`<section class="clh-faqchat" data-faqchat>
  <div class="log" role="log" aria-live="polite"><p class="a">Hi! 👋 Pick a question and I'll answer it.</p></div>
  <div class="qs">
    <button type="button" data-a="Yes! There's a free plan with 50 components, no card needed.">Is there a free plan?</button>
    <button type="button" data-a="Copy the snippet, paste it into an HTML or code block in your builder, and publish.">How do I install a component?</button>
    <button type="button" data-a="Absolutely. Use them on unlimited client sites with any paid plan.">Can I use it for client work?</button>
  </div>
</section>`,
css:`.clh-faqchat{box-sizing:border-box;width:min(400px,100%);padding:16px;border-radius:22px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-faqchat .log{display:flex;flex-direction:column;gap:6px;min-height:200px;max-height:300px;overflow:auto;padding:4px}
.clh-faqchat .log p{margin:0;max-width:82%;padding:10px 14px;border-radius:16px;line-height:1.45;animation:clh-pop .25s ease}
.clh-faqchat .a{align-self:flex-start;background:#2B3136;border-bottom-left-radius:5px}
.clh-faqchat .q{align-self:flex-end;background:#B9F36B;color:#151719;border-bottom-right-radius:5px}
.clh-faqchat .typing{display:flex;gap:4px;width:fit-content}.clh-faqchat .typing i{width:7px;height:7px;border-radius:50%;background:#92999F;animation:clh-dot 1s infinite}.clh-faqchat .typing i:nth-child(2){animation-delay:.15s}.clh-faqchat .typing i:nth-child(3){animation-delay:.3s}
.clh-faqchat .qs{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;padding-top:12px;border-top:1px solid #343A3F}
.clh-faqchat .qs button{padding:8px 12px;border-radius:999px;border:1px solid #A78BFA;background:none;color:#A78BFA;font:600 13px Inter,sans-serif;cursor:pointer}
.clh-faqchat .qs button:disabled{opacity:.35;cursor:default}.clh-faqchat button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@keyframes clh-pop{from{opacity:0;transform:translateY(6px)}}@keyframes clh-dot{50%{transform:translateY(-4px);opacity:.5}}
@media (prefers-reduced-motion:reduce){.clh-faqchat .log p,.clh-faqchat .typing i{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-faqchat]');if(!w)return;var log=w.querySelector('.log'),busy=false;
function add(t,c){var p=document.createElement('p');p.className=c;p.textContent=t;log.appendChild(p);log.scrollTop=log.scrollHeight;return p;}
w.querySelectorAll('.qs button').forEach(function(b){b.addEventListener('click',function(){if(busy)return;busy=true;b.disabled=true;add(b.textContent,'q');
var ty=add('','a typing');ty.innerHTML='<i></i><i></i><i></i>';ty.setAttribute('aria-label','Typing');
setTimeout(function(){ty.remove();add(b.dataset.a,'a');busy=false;},900);});});
})();`});

R({c:'faq', n:'FAQ with Sidebar Navigation', d:'A help-center style FAQ: sticky topic list on the left, grouped Q&A on the right, with the active topic highlighted while scrolling.', l:'Advanced', s:'.clh-faqside', p:'full', tags:['faq','help-center','scrollspy'],
h:`<section class="clh-faqside" data-faqside>
  <nav aria-label="FAQ topics"><a href="#clh-fs-a">Getting started</a><a href="#clh-fs-b">Account</a><a href="#clh-fs-c">Billing</a></nav>
  <div class="body">
    <h3 id="clh-fs-a">Getting started</h3>
    <dl><dt>How do I add my first component?</dt><dd>Open any component, click Copy, then paste it into an HTML block in your builder.</dd><dt>Can I change the colours?</dt><dd>Yes. Set your brand colour in the Brand Kit and every component updates.</dd></dl>
    <h3 id="clh-fs-b">Account</h3>
    <dl><dt>How do I change my email?</dt><dd>Go to Settings → Profile and update your email. We'll send a confirmation link.</dd><dt>Can I have multiple workspaces?</dt><dd>Yes, on the Team plan you can create unlimited workspaces.</dd></dl>
    <h3 id="clh-fs-c">Billing</h3>
    <dl><dt>When am I charged?</dt><dd>On the same day each month or year, depending on your plan.</dd><dt>Do you offer student discounts?</dt><dd>Yes, 50% off with a valid student email.</dd></dl>
  </div>
</section>`,
css:`.clh-faqside{display:grid;grid-template-columns:200px 1fr;gap:32px;max-width:900px;max-height:480px;overflow:auto;margin:0 auto;padding:32px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-faqside nav{position:sticky;top:0;align-self:start;display:grid;gap:4px}
.clh-faqside nav a{padding:10px 12px;border-radius:10px;color:#92999F;font-weight:600;text-decoration:none;transition:background .2s,color .2s}
.clh-faqside nav a[aria-current=true]{background:#22272B;color:#B9F36B}
.clh-faqside h3{margin:0 0 12px;padding-top:8px;font:700 22px "Space Grotesk",sans-serif;scroll-margin-top:10px}
.clh-faqside dl{margin:0 0 30px}.clh-faqside dt{margin-top:14px;font-weight:700}.clh-faqside dd{margin:6px 0 0;padding-bottom:14px;border-bottom:1px solid #343A3F;color:#C9CED2;line-height:1.6}
.clh-faqside a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:680px){.clh-faqside{grid-template-columns:1fr}.clh-faqside nav{display:flex;overflow:auto;background:#151719;z-index:1}}
@media (prefers-reduced-motion:reduce){.clh-faqside,.clh-faqside *,.clh-faqside::before,.clh-faqside::after,.clh-faqside *::before,.clh-faqside *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-faqside]');if(!w)return;var links=w.querySelectorAll('nav a'),hs=w.querySelectorAll('h3');
function upd(){var cur=hs[0];hs.forEach(function(h){if(h.offsetTop-w.scrollTop-w.offsetTop<140)cur=h;});links.forEach(function(a){a.setAttribute('aria-current',a.getAttribute('href')==='#'+cur.id)});}
links.forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();var h=w.querySelector(a.getAttribute('href'));w.scrollTo({top:h.offsetTop-w.offsetTop-20,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});});});
w.addEventListener('scroll',upd,{passive:true});upd();
})();`});

R({c:'faq', n:'FAQ Card Grid with Answer Dialog', d:'Questions shown as a grid of cards with icons; clicking a card opens the full answer in an accessible dialog.', l:'Medium', s:'.clh-faqgrid', p:'full', tags:['faq','cards','dialog'],
h:`<section class="clh-faqgrid" data-faqgrid>
  <h2>Got questions?</h2>
  <div class="grid">
    <button type="button" data-a="Every plan includes all components, the Brand Kit, and lifetime updates. Team plans add shared workspaces and roles."><i aria-hidden="true">📦</i><b>What's included?</b></button>
    <button type="button" data-a="We support WordPress, Webflow, Shopify, Wix, Squarespace, Systeme.io, HighLevel, ClickFunnels, Kartra and any site that accepts custom HTML."><i aria-hidden="true">🧩</i><b>Which builders work?</b></button>
    <button type="button" data-a="Yes. Use components on unlimited personal and client projects. You just can't resell the library itself."><i aria-hidden="true">📜</i><b>What's the license?</b></button>
    <button type="button" data-a="Email support replies within one business day. Team plans get a shared Slack channel."><i aria-hidden="true">💬</i><b>How does support work?</b></button>
  </div>
  <dialog aria-labelledby="clh-fg-h"><h3 id="clh-fg-h">Answer</h3><p></p><button type="button">Close</button></dialog>
</section>`,
css:`.clh-faqgrid{max-width:900px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-faqgrid h2{margin:0 0 20px;text-align:center;font:700 30px "Space Grotesk",sans-serif}
.clh-faqgrid .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:14px}
.clh-faqgrid .grid button{display:grid;justify-items:start;gap:10px;padding:22px;border-radius:18px;border:1px solid #343A3F;background:#22272B;color:inherit;font:inherit;text-align:left;cursor:pointer;transition:border-color .2s,transform .2s}
.clh-faqgrid .grid button:hover{border-color:#B9F36B;transform:translateY(-3px)}
.clh-faqgrid i{font-style:normal;font-size:28px}.clh-faqgrid b{font:700 17px "Space Grotesk",sans-serif}
.clh-faqgrid dialog{width:min(440px,90vw);padding:26px;border-radius:20px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0}
.clh-faqgrid dialog::backdrop{background:rgba(0,0,0,.6);backdrop-filter:blur(3px)}
.clh-faqgrid dialog h3{margin:0 0 10px;font:700 22px "Space Grotesk",sans-serif}.clh-faqgrid dialog p{margin:0 0 18px;color:#C9CED2;line-height:1.6}
.clh-faqgrid dialog button{padding:10px 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.clh-faqgrid :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clh-faqgrid .grid button{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-faqgrid]');if(!w)return;var d=w.querySelector('dialog'),last=null;
w.querySelectorAll('.grid button').forEach(function(b){b.addEventListener('click',function(){last=b;d.querySelector('h3').textContent=b.querySelector('b').textContent;d.querySelector('p').textContent=b.dataset.a;d.showModal();});});
d.querySelector('button').addEventListener('click',function(){d.close()});d.addEventListener('click',function(e){if(e.target===d)d.close()});d.addEventListener('close',function(){if(last)last.focus()});
})();`});

R({c:'faq', n:'FAQ with Helpful Feedback', d:'Accordion answers that end with "Was this helpful? Yes / No"; No reveals a short follow-up box, Yes shows a thank-you.', l:'Medium', s:'.clh-faqfb', p:'center', tags:['faq','feedback','help'],
h:`<section class="clh-faqfb" data-faqfb>
  <details><summary>How do I reset my password?</summary><div class="ans"><p>Click "Forgot password" on the login page and follow the link we email you. Links expire after 30 minutes.</p><div class="fb"><span>Was this helpful?</span><button type="button" data-v="y">👍 Yes</button><button type="button" data-v="n">👎 No</button></div><form hidden><label>What were you looking for?<textarea rows="2"></textarea></label><button type="submit">Send</button></form><p class="ty" role="status"></p></div></details>
  <details><summary>Can I export my components?</summary><div class="ans"><p>Yes. Each component has a Download button, and you can export a whole collection as a ZIP.</p><div class="fb"><span>Was this helpful?</span><button type="button" data-v="y">👍 Yes</button><button type="button" data-v="n">👎 No</button></div><form hidden><label>What were you looking for?<textarea rows="2"></textarea></label><button type="submit">Send</button></form><p class="ty" role="status"></p></div></details>
</section>`,
css:`.clh-faqfb{box-sizing:border-box;width:min(560px,100%);font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-faqfb details{margin-bottom:10px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.clh-faqfb summary{padding:18px 20px;font-weight:700;cursor:pointer}.clh-faqfb summary:focus-visible{outline:2px solid #A78BFA;outline-offset:2px;border-radius:16px}
.clh-faqfb .ans{padding:0 20px 18px}.clh-faqfb .ans>p{margin:0 0 14px;color:#C9CED2;line-height:1.6}
.clh-faqfb .fb{display:flex;align-items:center;gap:8px;padding-top:12px;border-top:1px solid #343A3F;color:#92999F;font-size:13px}
.clh-faqfb .fb button{padding:6px 12px;border-radius:999px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.clh-faqfb .fb [aria-pressed=true]{border-color:#B9F36B;color:#B9F36B}
.clh-faqfb form{display:grid;gap:8px;margin-top:10px}.clh-faqfb label{display:grid;gap:6px;color:#92999F;font-size:13px}
.clh-faqfb textarea{padding:10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:inherit}
.clh-faqfb form button{justify-self:start;padding:8px 14px;border:0;border-radius:9px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}
.clh-faqfb .ty{margin:8px 0 0;color:#B9F36B;font-size:13px}
.clh-faqfb button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-faqfb]');if(!w)return;
w.querySelectorAll('.ans').forEach(function(a){var f=a.querySelector('form'),ty=a.querySelector('.ty');
a.querySelectorAll('[data-v]').forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){a.querySelectorAll('[data-v]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
if(b.dataset.v==='y'){f.hidden=true;ty.textContent='Thanks for the feedback!';}else{f.hidden=false;ty.textContent='';f.querySelector('textarea').focus();}});});
f.addEventListener('submit',function(e){e.preventDefault();f.hidden=true;ty.textContent='Thanks! We will use this to improve the answer.';});});
})();`});

R({c:'faq', n:'Still Have Questions CTA', d:'An end-of-FAQ contact block with three support options (chat, email, book a call) and response-time hints.', l:'Easy', s:'.clh-stillq', p:'full', tags:['faq','contact','support'],
h:`<section class="clh-stillq">
  <h2>Still have questions?</h2>
  <p>Can't find what you're looking for? Our team is happy to help.</p>
  <div class="opts">
    <a href="#"><i aria-hidden="true">💬</i><b>Live chat</b><span>Replies in ~2 min</span></a>
    <a href="mailto:hello@example.com"><i aria-hidden="true">✉️</i><b>Email us</b><span>Replies within a day</span></a>
    <a href="#"><i aria-hidden="true">📅</i><b>Book a call</b><span>15-min demo</span></a>
  </div>
</section>`,
css:`.clh-stillq{max-width:820px;margin:0 auto;padding:40px 24px;border-radius:26px;background:radial-gradient(circle at 50% 0,rgba(185,243,107,.14),transparent 60%),#22272B;border:1px solid #343A3F;text-align:center;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-stillq h2{margin:0;font:700 28px "Space Grotesk",sans-serif}.clh-stillq>p{margin:8px 0 24px;color:#92999F}
.clh-stillq .opts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.clh-stillq a{display:grid;justify-items:center;gap:4px;padding:20px 12px;border-radius:18px;background:#151719;border:1px solid #343A3F;color:inherit;text-decoration:none;transition:border-color .2s,transform .2s}
.clh-stillq a:hover{border-color:#B9F36B;transform:translateY(-3px)}
.clh-stillq i{font-style:normal;font-size:26px}.clh-stillq span{color:#92999F;font-size:13px}
.clh-stillq a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:600px){.clh-stillq .opts{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clh-stillq a{transition:none}}`,
js:``});

R({c:'faq', n:'Definition List Q&A', d:'A no-JS, two-column Q&A layout using a semantic <dl>: questions on the left in bold, answers on the right. Great for dense info.', l:'Easy', s:'.clh-dlqa', p:'full', tags:['faq','definition-list','no-js'],
h:`<section class="clh-dlqa">
  <h2>Quick answers</h2>
  <dl>
    <div><dt>Is there a free trial?</dt><dd>Yes, 14 days on any plan. No card required.</dd></div>
    <div><dt>Can I switch plans later?</dt><dd>Anytime. Upgrades are instant and we prorate the difference.</dd></div>
    <div><dt>Do you charge VAT?</dt><dd>Prices exclude VAT. We add it at checkout based on your country.</dd></div>
    <div><dt>Where is my data stored?</dt><dd>In EU data centres, encrypted at rest and in transit.</dd></div>
  </dl>
</section>`,
css:`.clh-dlqa{max-width:860px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-dlqa h2{margin:0 0 18px;font:700 28px "Space Grotesk",sans-serif}
.clh-dlqa dl{margin:0}
.clh-dlqa dl div{display:grid;grid-template-columns:1fr 1.6fr;gap:24px;padding:18px 0;border-top:1px solid #343A3F}
.clh-dlqa dt{font:700 16px "Space Grotesk",sans-serif}.clh-dlqa dd{margin:0;color:#C9CED2;line-height:1.6}
@media (max-width:600px){.clh-dlqa dl div{grid-template-columns:1fr;gap:6px}}`,
js:``});

/* ================= COMPARISON TABLES ================= */
R({c:'compare', n:'Feature Comparison Matrix', d:'A three-plan feature table with sticky header row, grouped feature sections, accessible check/cross icons and a highlighted column.', l:'Medium', s:'.clh-matrix', p:'full', tags:['pricing','table','compare'],
h:`<section class="clh-matrix">
  <div class="wrap"><table>
    <caption>Compare plans</caption>
    <thead><tr><th scope="col">Features</th><th scope="col">Free</th><th scope="col" class="hl">Pro<small>Most popular</small></th><th scope="col">Team</th></tr></thead>
    <tbody>
      <tr class="grp"><th scope="rowgroup" colspan="4">Library</th></tr>
      <tr><th scope="row">Components</th><td>50</td><td class="hl">All 600+</td><td>All 600+</td></tr>
      <tr><th scope="row">Brand Kit</th><td><span class="no">Not included</span></td><td class="hl"><span class="yes">Included</span></td><td><span class="yes">Included</span></td></tr>
      <tr><th scope="row">AI assistant</th><td>10 / mo</td><td class="hl">Unlimited</td><td>Unlimited</td></tr>
      <tr class="grp"><th scope="rowgroup" colspan="4">Collaboration</th></tr>
      <tr><th scope="row">Shared workspaces</th><td><span class="no">Not included</span></td><td class="hl"><span class="no">Not included</span></td><td><span class="yes">Included</span></td></tr>
      <tr><th scope="row">Roles &amp; permissions</th><td><span class="no">Not included</span></td><td class="hl"><span class="no">Not included</span></td><td><span class="yes">Included</span></td></tr>
      <tr><th scope="row">Priority support</th><td><span class="no">Not included</span></td><td class="hl"><span class="yes">Included</span></td><td><span class="yes">Included</span></td></tr>
    </tbody>
    <tfoot><tr><td></td><td><a href="#">Start free</a></td><td class="hl"><a href="#" class="p">Get Pro</a></td><td><a href="#">Contact sales</a></td></tr></tfoot>
  </table></div>
</section>`,
css:`.clh-matrix{max-width:900px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-matrix .wrap{overflow:auto;max-height:520px;border-radius:18px;border:1px solid #343A3F}
.clh-matrix table{width:100%;min-width:560px;border-collapse:separate;border-spacing:0}
.clh-matrix caption{padding:18px;text-align:left;font:700 22px "Space Grotesk",sans-serif;background:#22272B}
.clh-matrix th,.clh-matrix td{padding:14px 16px;text-align:center;border-bottom:1px solid #2B3136}
.clh-matrix th[scope=row]{text-align:left;font-weight:500;color:#C9CED2}
.clh-matrix thead th{position:sticky;top:0;z-index:1;background:#22272B;font:700 16px "Space Grotesk",sans-serif}
.clh-matrix thead th:first-child{text-align:left;color:#92999F;font:600 13px Inter,sans-serif}
.clh-matrix thead small{display:block;color:#B9F36B;font:600 11px Inter,sans-serif}
.clh-matrix .hl{background:rgba(185,243,107,.06)}.clh-matrix thead .hl{background:#2B3136;box-shadow:inset 0 3px #B9F36B}
.clh-matrix .grp th{padding:10px 16px;text-align:left;background:#1B1E21;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.clh-matrix .yes,.clh-matrix .no{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;font-size:0}
.clh-matrix .yes{background:rgba(185,243,107,.15)}.clh-matrix .yes::before{content:"✓";font-size:14px;color:#B9F36B;font-weight:800}
.clh-matrix .no::before{content:"—";font-size:14px;color:#4A5257}
.clh-matrix tfoot td{border:0;padding:16px}
.clh-matrix tfoot a{display:inline-block;padding:10px 14px;border-radius:10px;border:1px solid #343A3F;color:#F5F5F0;font-weight:700;font-size:13px;text-decoration:none}.clh-matrix tfoot .p{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clh-matrix a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:``});

R({c:'compare', n:'Us vs Them Comparison', d:'A two-column "Codely vs the old way" comparison with green checks on your side and muted crosses on theirs, plus a verdict row.', l:'Easy', s:'.clh-vs', p:'full', tags:['compare','competitor','persuasion'],
h:`<section class="clh-vs">
  <h2>Why teams switch</h2>
  <div class="cols">
    <div class="them"><h3>Building from scratch</h3><ul><li>Weeks of design and dev time</li><li>Inconsistent spacing and colours</li><li>Accessibility as an afterthought</li><li>Breaks when you change builders</li><li>Paying an agency for every update</li></ul></div>
    <div class="vs" aria-hidden="true">VS</div>
    <div class="us"><h3>With Codely</h3><ul><li>Live in an afternoon</li><li>One Brand Kit, every block on-brand</li><li>WCAG-minded by default</li><li>Works in any builder that takes HTML</li><li>Update it yourself in minutes</li></ul></div>
  </div>
</section>`,
css:`.clh-vs{max-width:920px;margin:0 auto;padding:44px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-vs h2{margin:0 0 24px;text-align:center;font:700 32px "Space Grotesk",sans-serif}
.clh-vs .cols{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px}
.clh-vs .cols>div:not(.vs){padding:26px;border-radius:22px;border:1px solid #343A3F}
.clh-vs .them{background:#1B1E21;color:#92999F}.clh-vs .us{background:linear-gradient(160deg,rgba(185,243,107,.12),#22272B 60%);border-color:#B9F36B!important}
.clh-vs h3{margin:0 0 14px;font:700 20px "Space Grotesk",sans-serif}.clh-vs .us h3{color:#B9F36B}
.clh-vs ul{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.clh-vs li{display:flex;gap:10px;line-height:1.45}
.clh-vs .them li::before{content:"✕";flex:none;color:#FF7777;font-weight:800;opacity:.7}
.clh-vs .us li::before{content:"✓";flex:none;display:grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#B9F36B;color:#151719;font-size:12px;font-weight:900}
.clh-vs .vs{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;background:#2B3136;border:1px solid #343A3F;font:800 14px "Space Grotesk",sans-serif;color:#A78BFA}
@media (max-width:720px){.clh-vs .cols{grid-template-columns:1fr}.clh-vs .vs{justify-self:center}}`,
js:``});

R({c:'compare', n:'Show Differences Only Toggle', d:'A spec comparison table with a "Show differences only" switch that hides rows where every column has the same value.', l:'Medium', s:'.clh-diff', p:'full', tags:['compare','toggle','specs'],
h:`<section class="clh-diff" data-diff>
  <header><h2>Compare models</h2><label><input type="checkbox" role="switch"> Show differences only</label></header>
  <table>
    <thead><tr><th scope="col">Spec</th><th scope="col">Air</th><th scope="col">Pro</th><th scope="col">Max</th></tr></thead>
    <tbody>
      <tr><th scope="row">Screen</th><td>13"</td><td>14"</td><td>16"</td></tr>
      <tr><th scope="row">Battery</th><td>18 h</td><td>18 h</td><td>22 h</td></tr>
      <tr><th scope="row">Weight</th><td>1.2 kg</td><td>1.5 kg</td><td>2.1 kg</td></tr>
      <tr><th scope="row">Wi-Fi</th><td>Wi-Fi 7</td><td>Wi-Fi 7</td><td>Wi-Fi 7</td></tr>
      <tr><th scope="row">Ports</th><td>2</td><td>4</td><td>4</td></tr>
      <tr><th scope="row">Warranty</th><td>1 year</td><td>1 year</td><td>1 year</td></tr>
      <tr><th scope="row">Price</th><td>$999</td><td>$1,599</td><td>$2,499</td></tr>
    </tbody>
  </table>
  <p class="st" role="status"></p>
</section>`,
css:`.clh-diff{max-width:760px;margin:0 auto;padding:36px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-diff header{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px}.clh-diff h2{margin:0;font:700 26px "Space Grotesk",sans-serif}
.clh-diff label{display:flex;align-items:center;gap:10px;color:#C9CED2;font-weight:600;cursor:pointer}
.clh-diff input{appearance:none;width:44px;height:24px;border-radius:999px;background:#343A3F;position:relative;cursor:pointer;transition:background .2s}
.clh-diff input::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#F5F5F0;transition:transform .2s}
.clh-diff input:checked{background:#B9F36B}.clh-diff input:checked::after{transform:translateX(20px);background:#151719}
.clh-diff input:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clh-diff table{width:100%;border-collapse:collapse;border-radius:16px;overflow:hidden;background:#22272B}
.clh-diff th,.clh-diff td{padding:13px 16px;text-align:center;border-bottom:1px solid #343A3F}
.clh-diff thead th{background:#2B3136;font:700 15px "Space Grotesk",sans-serif}.clh-diff th[scope=row]{text-align:left;color:#92999F;font-weight:600}
.clh-diff tr.diff td{color:#F5F5F0}.clh-diff tr.diff th[scope=row]::after{content:" •";color:#B9F36B}
.clh-diff tr.same td{color:#92999F}
.clh-diff .st{margin:10px 0 0;color:#92999F;font-size:13px}
@media (prefers-reduced-motion:reduce){.clh-diff,.clh-diff *,.clh-diff::before,.clh-diff::after,.clh-diff *::before,.clh-diff *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-diff]');if(!w)return;var rows=w.querySelectorAll('tbody tr'),sw=w.querySelector('input'),same=0;
rows.forEach(function(r){var v=Array.prototype.map.call(r.querySelectorAll('td'),function(t){return t.textContent});var s=v.every(function(x){return x===v[0]});r.classList.add(s?'same':'diff');if(s)same++;});
sw.addEventListener('change',function(){w.querySelectorAll('tr.same').forEach(function(r){r.hidden=sw.checked});w.querySelector('.st').textContent=sw.checked?same+' identical rows hidden':'';});
})();`});

R({c:'compare', n:'Product Spec Compare Cards', d:'Three product cards side by side with aligned spec rows, a "Best value" ribbon and a per-card select button.', l:'Easy', s:'.clh-pcards', p:'full', tags:['compare','products','cards'],
h:`<section class="clh-pcards" data-pcards>
  <article><div class="im" style="--g:#5EE7F5"></div><h3>Lite</h3><p class="pr">$49</p><dl><dt>Storage</dt><dd>64 GB</dd><dt>Battery</dt><dd>10 h</dd><dt>Camera</dt><dd>12 MP</dd><dt>Warranty</dt><dd>1 yr</dd></dl><button type="button" aria-pressed="false">Select Lite</button></article>
  <article class="best"><span class="rib">Best value</span><div class="im" style="--g:#B9F36B"></div><h3>Plus</h3><p class="pr">$79</p><dl><dt>Storage</dt><dd>128 GB</dd><dt>Battery</dt><dd>16 h</dd><dt>Camera</dt><dd>48 MP</dd><dt>Warranty</dt><dd>2 yrs</dd></dl><button type="button" aria-pressed="false">Select Plus</button></article>
  <article><div class="im" style="--g:#A78BFA"></div><h3>Ultra</h3><p class="pr">$129</p><dl><dt>Storage</dt><dd>512 GB</dd><dt>Battery</dt><dd>20 h</dd><dt>Camera</dt><dd>200 MP</dd><dt>Warranty</dt><dd>3 yrs</dd></dl><button type="button" aria-pressed="false">Select Ultra</button></article>
</section>`,
css:`.clh-pcards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;align-items:stretch;max-width:900px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-pcards article{position:relative;display:flex;flex-direction:column;padding:20px;border-radius:20px;background:#22272B;border:1px solid #343A3F;text-align:center;transition:border-color .2s}
.clh-pcards .best{border-color:#B9F36B;box-shadow:0 0 0 1px #B9F36B,0 20px 50px rgba(185,243,107,.12)}
.clh-pcards article.on{border-color:#A78BFA}
.clh-pcards .rib{position:absolute;top:14px;right:-6px;padding:4px 12px;border-radius:6px 0 0 6px;background:#B9F36B;color:#151719;font-size:12px;font-weight:800}
.clh-pcards .im{aspect-ratio:1.3;margin-bottom:12px;border-radius:14px;background:radial-gradient(circle,var(--g) 0 26%,#2B3136 27%)}
.clh-pcards h3{margin:0;font:700 22px "Space Grotesk",sans-serif}.clh-pcards .pr{margin:2px 0 14px;font:700 26px "Space Grotesk",sans-serif;color:#B9F36B}
.clh-pcards dl{flex:1;display:grid;grid-template-columns:1fr 1fr;margin:0 0 16px;text-align:left}
.clh-pcards dt,.clh-pcards dd{padding:9px 0;border-top:1px solid #343A3F}.clh-pcards dt{color:#92999F}.clh-pcards dd{margin:0;text-align:right;font-weight:600}
.clh-pcards button{padding:12px;border-radius:12px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:700 14px Inter,sans-serif;cursor:pointer}
.clh-pcards .best button{background:#B9F36B;border-color:#B9F36B;color:#151719}
.clh-pcards button[aria-pressed=true]{background:#A78BFA!important;border-color:#A78BFA!important;color:#151719!important}
.clh-pcards button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:760px){.clh-pcards{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clh-pcards,.clh-pcards *,.clh-pcards::before,.clh-pcards::after,.clh-pcards *::before,.clh-pcards *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-pcards]');if(!w)return;
w.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){w.querySelectorAll('article').forEach(function(a){var x=a.querySelector('button'),on=x===b;a.classList.toggle('on',on);x.setAttribute('aria-pressed',on);x.textContent=on?'✓ Selected':'Select '+a.querySelector('h3').textContent;});});});
})();`});

R({c:'compare', n:'Old Way vs New Way Cards', d:'Before/after workflow cards: a grey, crossed-out "old way" step list beside a bright "new way" list with time saved badges.', l:'Easy', s:'.clh-oldnew', p:'full', tags:['before-after','workflow','compare'],
h:`<section class="clh-oldnew">
  <article class="old"><h3>The old way <span>~3 weeks</span></h3><ol><li>Brief a designer</li><li>Wait for mockups</li><li>Hand off to a developer</li><li>Fix broken mobile layout</li><li>Re-do it when branding changes</li></ol></article>
  <div class="arrow" aria-hidden="true">→</div>
  <article class="new"><h3>The Codely way <span>~1 afternoon</span></h3><ol><li>Pick a component</li><li>Apply your Brand Kit</li><li>Copy and paste into your builder</li><li>Publish 🎉</li></ol></article>
</section>`,
css:`.clh-oldnew{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:18px;max-width:900px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-oldnew article{padding:24px;border-radius:22px;border:1px solid #343A3F}
.clh-oldnew .old{background:#1B1E21;color:#92999F}.clh-oldnew .new{background:#22272B;border-color:#B9F36B}
.clh-oldnew h3{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:0 0 14px;font:700 19px "Space Grotesk",sans-serif}
.clh-oldnew h3 span{padding:4px 10px;border-radius:999px;font:700 12px Inter,sans-serif}
.clh-oldnew .old h3 span{background:rgba(255,119,119,.12);color:#FF7777}.clh-oldnew .new h3 span{background:#B9F36B;color:#151719}
.clh-oldnew ol{margin:0;padding-left:20px;display:grid;gap:10px}.clh-oldnew .old li{text-decoration:line-through;text-decoration-color:rgba(255,119,119,.5)}
.clh-oldnew .new li::marker{color:#B9F36B;font-weight:800}
.clh-oldnew .arrow{display:grid;place-items:center;width:48px;height:48px;border-radius:50%;background:#B9F36B;color:#151719;font-size:22px;font-weight:800;animation:clh-nudge 1.6s ease-in-out infinite}
@keyframes clh-nudge{50%{transform:translateX(5px)}}
@media (max-width:720px){.clh-oldnew{grid-template-columns:1fr}.clh-oldnew .arrow{justify-self:center;transform:rotate(90deg);animation:none}}
@media (prefers-reduced-motion:reduce){.clh-oldnew .arrow{animation:none}}`,
js:``});

R({c:'compare', n:'Competitor Scorecard Bars', d:'Horizontal score bars comparing your product to two competitors across criteria; bars animate in and your row is highlighted.', l:'Medium', s:'.clh-score', p:'center', tags:['scorecard','bars','compare'],
h:`<section class="clh-score" data-score>
  <h3>How we compare</h3>
  <div class="legend"><span style="--c:#B9F36B">Codely</span><span style="--c:#A78BFA">Brand X</span><span style="--c:#4A5257">Brand Y</span></div>
  <div class="row"><b>Ease of use</b><i style="--v:95;--c:#B9F36B"></i><i style="--v:70;--c:#A78BFA"></i><i style="--v:55;--c:#4A5257"></i></div>
  <div class="row"><b>Accessibility</b><i style="--v:92;--c:#B9F36B"></i><i style="--v:48;--c:#A78BFA"></i><i style="--v:60;--c:#4A5257"></i></div>
  <div class="row"><b>Builder support</b><i style="--v:98;--c:#B9F36B"></i><i style="--v:62;--c:#A78BFA"></i><i style="--v:40;--c:#4A5257"></i></div>
  <div class="row"><b>Value for money</b><i style="--v:90;--c:#B9F36B"></i><i style="--v:58;--c:#A78BFA"></i><i style="--v:75;--c:#4A5257"></i></div>
  <p class="src">Scores out of 100, based on 2026 user survey (n=1,200).</p>
</section>`,
css:`.clh-score{box-sizing:border-box;width:min(520px,100%);padding:22px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-score h3{margin:0 0 10px;font:700 20px "Space Grotesk",sans-serif}
.clh-score .legend{display:flex;gap:14px;margin-bottom:14px;color:#92999F;font-size:12px}.clh-score .legend span{display:flex;align-items:center;gap:6px}.clh-score .legend span::before{content:"";width:10px;height:10px;border-radius:3px;background:var(--c)}
.clh-score .row{display:grid;gap:4px;margin-bottom:14px}.clh-score .row b{font-weight:600;margin-bottom:2px}
.clh-score i{display:block;height:9px;width:calc(var(--v)*1%);border-radius:999px;background:var(--c);transform-origin:left;transform:scaleX(0);transition:transform 1s cubic-bezier(.2,.7,.2,1)}
.clh-score i:nth-of-type(2){transition-delay:.1s}.clh-score i:nth-of-type(3){transition-delay:.2s}
.clh-score.in i{transform:none}

.clh-score .src{margin:4px 0 0;color:#92999F;font-size:12px}
@media (prefers-reduced-motion:reduce){.clh-score i{transform:none;transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-score]');if(!w)return;
w.querySelectorAll('.row').forEach(function(r){var names=['Codely','Brand X','Brand Y'];r.querySelectorAll('i').forEach(function(i,k){i.setAttribute('role','img');i.setAttribute('aria-label',names[k]+': '+i.style.getPropertyValue('--v')+' out of 100');});});
if(!('IntersectionObserver' in window))return w.classList.add('in');
var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){w.classList.add('in');io.disconnect();}},{threshold:.3});io.observe(w);
})();`});

R({c:'compare', n:'Mobile Plan Comparison Switcher', d:'On small screens, a segmented control picks which plan column to show next to the feature names; on desktop all columns show.', l:'Medium', s:'.clh-mcomp', p:'full', tags:['responsive','compare','mobile'],
h:`<section class="clh-mcomp" data-mcomp data-show="1">
  <div class="seg" role="group" aria-label="Plan to compare"><button type="button" data-i="0" aria-pressed="false">Starter</button><button type="button" data-i="1" aria-pressed="true">Pro</button><button type="button" data-i="2" aria-pressed="false">Business</button></div>
  <table>
    <thead><tr><th scope="col">Feature</th><th scope="col">Starter</th><th scope="col">Pro</th><th scope="col">Business</th></tr></thead>
    <tbody>
      <tr><th scope="row">Projects</th><td>3</td><td>Unlimited</td><td>Unlimited</td></tr>
      <tr><th scope="row">Team seats</th><td>1</td><td>3</td><td>25</td></tr>
      <tr><th scope="row">Custom domain</th><td>—</td><td>✓</td><td>✓</td></tr>
      <tr><th scope="row">SSO</th><td>—</td><td>—</td><td>✓</td></tr>
      <tr><th scope="row">Price / mo</th><td>$0</td><td>$12</td><td>$49</td></tr>
    </tbody>
  </table>
</section>`,
css:`.clh-mcomp{max-width:760px;margin:0 auto;padding:32px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-mcomp .seg{display:none;margin-bottom:14px;padding:4px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.clh-mcomp .seg button{flex:1;padding:9px;border:0;border-radius:9px;background:none;color:#92999F;font:700 13px Inter,sans-serif;cursor:pointer}
.clh-mcomp .seg [aria-pressed=true]{background:#B9F36B;color:#151719}
.clh-mcomp table{width:100%;border-collapse:collapse;border-radius:16px;overflow:hidden;background:#22272B}
.clh-mcomp th,.clh-mcomp td{padding:14px 16px;text-align:center;border-bottom:1px solid #343A3F}
.clh-mcomp thead th{background:#2B3136;font:700 15px "Space Grotesk",sans-serif}.clh-mcomp th[scope=row]{text-align:left;color:#92999F;font-weight:600}
.clh-mcomp td:nth-child(3),.clh-mcomp thead th:nth-child(3){background:rgba(185,243,107,.06)}
.clh-mcomp button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:600px){.clh-mcomp .seg{display:flex}
.clh-mcomp th:not(:first-child),.clh-mcomp td{display:none}
.clh-mcomp[data-show="0"] :is(th,td):nth-child(2),.clh-mcomp[data-show="1"] :is(th,td):nth-child(3),.clh-mcomp[data-show="2"] :is(th,td):nth-child(4){display:table-cell}}`,
js:`(function(){
var w=document.querySelector('[data-mcomp]');if(!w)return;
w.querySelectorAll('.seg button').forEach(function(b){b.addEventListener('click',function(){w.dataset.show=b.dataset.i;w.querySelectorAll('.seg button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});});});
})();`});

/* ================= FEATURE HIGHLIGHTS ================= */
R({c:'features', n:'Sticky Scroll Feature Showcase', d:'Feature text blocks scroll on the left while a sticky visual on the right swaps to match the feature currently in view.', l:'Advanced', s:'.clh-sticky', p:'full', tags:['scrollytelling','sticky','features'],
h:`<section class="clh-sticky" data-sticky>
  <div class="steps">
    <article data-i="0"><span>01</span><h3>Pick a component</h3><p>Browse 600+ blocks by category, platform or vibe. Preview on desktop, tablet and phone.</p></article>
    <article data-i="1"><span>02</span><h3>Make it yours</h3><p>Apply your Brand Kit once. Colours, radius and fonts update across every block.</p></article>
    <article data-i="2"><span>03</span><h3>Paste and publish</h3><p>Copy clean HTML, CSS and JS into any builder. No plugins or build tools needed.</p></article>
  </div>
  <div class="vis" aria-hidden="true"><div class="screen"><div class="s s0">🧩</div><div class="s s1">🎨</div><div class="s s2">🚀</div></div></div>
</section>`,
css:`.clh-sticky{display:grid;grid-template-columns:1fr 1fr;gap:40px;max-width:1000px;max-height:520px;overflow:auto;margin:0 auto;padding:0 20px;font:16px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-sticky .steps article{min-height:440px;display:flex;flex-direction:column;justify-content:center;opacity:.35;transition:opacity .4s}
.clh-sticky .steps article.on{opacity:1}
.clh-sticky .steps span{color:#B9F36B;font:700 14px "JetBrains Mono",monospace}
.clh-sticky h3{margin:8px 0;font:700 clamp(24px,3.4vw,34px) "Space Grotesk",sans-serif}.clh-sticky p{margin:0;color:#C9CED2;line-height:1.65}
.clh-sticky .vis{position:sticky;top:0;height:520px;display:grid;place-items:center}
.clh-sticky .screen{position:relative;width:100%;aspect-ratio:1;max-width:380px;border-radius:28px;background:#22272B;border:1px solid #343A3F;overflow:hidden}
.clh-sticky .s{position:absolute;inset:0;display:grid;place-items:center;font-size:110px;opacity:0;transform:scale(.85);transition:opacity .45s,transform .45s}
.clh-sticky .s0{background:radial-gradient(circle,rgba(185,243,107,.25),transparent 70%)}.clh-sticky .s1{background:radial-gradient(circle,rgba(167,139,250,.3),transparent 70%)}.clh-sticky .s2{background:radial-gradient(circle,rgba(94,231,245,.25),transparent 70%)}
.clh-sticky[data-on="0"] .s0,.clh-sticky[data-on="1"] .s1,.clh-sticky[data-on="2"] .s2{opacity:1;transform:none}
@media (max-width:720px){.clh-sticky{grid-template-columns:1fr;max-height:none;overflow:visible}.clh-sticky .vis{display:none}.clh-sticky .steps article{min-height:0;padding:20px 0;opacity:1}}
@media (prefers-reduced-motion:reduce){.clh-sticky .s,.clh-sticky .steps article{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-sticky]');if(!w)return;var arts=w.querySelectorAll('.steps article');
function set(i){w.dataset.on=i;arts.forEach(function(a){a.classList.toggle('on',a.dataset.i==i)});}
if(!('IntersectionObserver' in window)){set(0);return;}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)set(e.target.dataset.i)});},{root:w,threshold:.6});
arts.forEach(function(a){io.observe(a)});set(0);
})();`});

R({c:'features', n:'Animated Icon Feature Cards', d:'Feature cards whose SVG line icons draw themselves on hover/focus, with a soft glow and short benefit copy.', l:'Easy', s:'.clh-aicons', p:'full', tags:['icons','svg','hover'],
h:`<section class="clh-aicons">
  <a href="#"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M17 3L6 18h9l-2 11 11-15h-9z"/></svg><b>Lightning fast</b><p>Under 5 KB per block. No frameworks, no bloat.</p></a>
  <a href="#"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3l11 4v8c0 7-5 12-11 14C10 27 5 22 5 15V7z"/><path d="M11 16l4 4 7-8"/></svg><b>Accessible</b><p>Keyboard, screen reader and reduced-motion ready.</p></a>
  <a href="#"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12"/><path d="M16 4c4 4 4 20 0 24M16 4c-4 4-4 20 0 24M4 16h24"/></svg><b>Works anywhere</b><p>Any builder that accepts HTML. Even plain old FTP.</p></a>
  <a href="#"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 22c4 0 5-4 9-4s5 4 9 4 4-3 4-3"/><circle cx="10" cy="10" r="3"/><circle cx="22" cy="10" r="3"/></svg><b>On brand</b><p>One Brand Kit restyles every component instantly.</p></a>
</section>`,
css:`.clh-aicons{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;max-width:1040px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-aicons a{display:grid;gap:8px;padding:24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:inherit;text-decoration:none;transition:border-color .25s,box-shadow .25s}
.clh-aicons a:hover,.clh-aicons a:focus-visible{border-color:#B9F36B;box-shadow:0 0 40px rgba(185,243,107,.12);outline:none}
.clh-aicons svg{width:44px;height:44px;fill:none;stroke:#B9F36B;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.clh-aicons svg *{stroke-dasharray:120;stroke-dashoffset:0}
.clh-aicons a:hover svg *,.clh-aicons a:focus-visible svg *{animation:clh-draw 1s ease forwards}
.clh-aicons b{font:700 18px "Space Grotesk",sans-serif}.clh-aicons p{margin:0;color:#92999F;line-height:1.5}
@keyframes clh-draw{from{stroke-dashoffset:120}to{stroke-dashoffset:0}}
@media (max-width:860px){.clh-aicons{grid-template-columns:1fr 1fr}}@media (max-width:480px){.clh-aicons{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clh-aicons a:hover svg *,.clh-aicons a:focus-visible svg *{animation:none}}`,
js:``});

R({c:'features', n:'Integrations Orbit', d:'Integration logos orbiting around your product icon on two rings, with a headline beside it. Pure CSS rotation that pauses on hover.', l:'Medium', s:'.clh-orbit', p:'full', tags:['integrations','orbit','animation'],
h:`<section class="clh-orbit">
  <div class="tx"><span>Integrations</span><h2>Plays nicely with your whole stack</h2><p>Connect Codely to the tools you already use. No extra setup.</p><a href="#">See all 40+ integrations →</a></div>
  <div class="sys" aria-hidden="true">
    <div class="core">◆</div>
    <div class="ring r1"><i style="--a:0deg;--c:#5EE7F5">St</i><i style="--a:120deg;--c:#F5C76B">Ma</i><i style="--a:240deg;--c:#FF9FD2">Fi</i></div>
    <div class="ring r2"><i style="--a:30deg;--c:#A78BFA">No</i><i style="--a:120deg;--c:#FF7777">Hb</i><i style="--a:210deg;--c:#7EE0B5">Sh</i><i style="--a:300deg;--c:#F5F5F0">Gh</i></div>
  </div>
</section>`,
css:`.clh-orbit{display:grid;grid-template-columns:1fr 1fr;gap:30px;align-items:center;max-width:1000px;margin:0 auto;padding:48px 20px;font:16px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-orbit .tx span{color:#B9F36B;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.1em}
.clh-orbit h2{margin:8px 0 12px;font:700 clamp(28px,4vw,40px)/1.15 "Space Grotesk",sans-serif}.clh-orbit p{margin:0 0 18px;color:#C9CED2}.clh-orbit a{color:#B9F36B;font-weight:700}
.clh-orbit .sys{position:relative;justify-self:center;width:min(380px,90vw);aspect-ratio:1}
.clh-orbit .core{position:absolute;left:50%;top:50%;width:80px;height:80px;margin:-40px;display:grid;place-items:center;border-radius:24px;background:#B9F36B;color:#151719;font-size:34px;box-shadow:0 0 60px rgba(185,243,107,.4);z-index:2}
.clh-orbit .ring{position:absolute;inset:var(--in);border-radius:50%;border:1px dashed #343A3F;animation:clh-spin var(--t) linear infinite}
.clh-orbit .r1{--in:22%;--t:24s}.clh-orbit .r2{--in:0%;--t:40s;animation-direction:reverse}
.clh-orbit .ring i{position:absolute;left:50%;top:50%;width:48px;height:48px;margin:-24px;display:grid;place-items:center;border-radius:14px;background:#22272B;border:1px solid #343A3F;color:var(--c);font:800 13px "Space Grotesk",sans-serif;font-style:normal;transform:rotate(var(--a)) translate(calc(var(--r,1)*50%*0 + var(--rad))) rotate(calc(-1*var(--a)))}
.clh-orbit .r1 i{--rad:min(106px,25vw)}.clh-orbit .r2 i{--rad:min(190px,45vw)}
.clh-orbit .sys:hover .ring{animation-play-state:paused}
@keyframes clh-spin{to{transform:rotate(360deg)}}
@media (max-width:760px){.clh-orbit{grid-template-columns:1fr;text-align:center}}
@media (prefers-reduced-motion:reduce){.clh-orbit .ring{animation:none}}
@media(max-width:480px){.clh-orbit{grid-template-columns:1fr}.clh-orbit .sys{width:min(320px,78vw)}.clh-orbit .r2 i{--rad:min(150px,36vw)}.clh-orbit .r1 i{--rad:min(86px,21vw)}}`,
js:``});

R({c:'features', n:'Three-Step How It Works', d:'Three numbered steps connected by a dashed line that draws in when scrolled into view, each with icon, title and description.', l:'Easy', s:'.clh-how', p:'full', tags:['steps','process','how-it-works'],
h:`<section class="clh-how" data-how>
  <h2>How it works</h2>
  <ol>
    <li><span class="n">1</span><b>Browse</b><p>Find the perfect block in seconds with search and filters.</p></li>
    <li><span class="n">2</span><b>Customise</b><p>Tweak text, colours and spacing in the live playground.</p></li>
    <li><span class="n">3</span><b>Paste</b><p>Copy the code into your builder and hit publish.</p></li>
  </ol>
</section>`,
css:`.clh-how{max-width:960px;margin:0 auto;padding:48px 20px;text-align:center;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-how h2{margin:0 0 36px;font:700 32px "Space Grotesk",sans-serif}
.clh-how ol{position:relative;list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.clh-how ol::before{content:"";position:absolute;top:28px;left:16%;right:16%;height:2px;background:repeating-linear-gradient(90deg,#B9F36B 0 10px,transparent 10px 18px);transform:scaleX(0);transform-origin:left;transition:transform 1.2s cubic-bezier(.2,.7,.2,1)}
.clh-how.in ol::before{transform:none}
.clh-how li{position:relative;display:grid;justify-items:center;gap:8px}
.clh-how .n{display:grid;place-items:center;width:56px;height:56px;border-radius:50%;background:#151719;border:2px solid #B9F36B;color:#B9F36B;font:700 22px "Space Grotesk",sans-serif;box-shadow:0 0 0 8px #151719}
.clh-how b{margin-top:6px;font:700 20px "Space Grotesk",sans-serif}.clh-how p{margin:0;color:#92999F;line-height:1.55;max-width:240px}
@media (max-width:680px){.clh-how ol{grid-template-columns:1fr}.clh-how ol::before{display:none}}
@media (prefers-reduced-motion:reduce){.clh-how ol::before{transform:none;transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-how]');if(!w)return;
if(!('IntersectionObserver' in window))return w.classList.add('in');
var io=new IntersectionObserver(function(e){if(e[0].isIntersecting){w.classList.add('in');io.disconnect();}},{threshold:.4});io.observe(w);
})();`});

R({c:'features', n:'Feature Grid with Glow Borders', d:'Six feature tiles whose borders light up with a gradient that follows the mouse across the whole grid.', l:'Medium', s:'.clh-glow', p:'full', tags:['glow','mouse','grid'],
h:`<section class="clh-glow" data-glow>
  <article><b>⚡ Instant preview</b><p>See every change live across devices.</p></article>
  <article><b>🎨 Brand Kit</b><p>Your colours, fonts and radius everywhere.</p></article>
  <article><b>✦ AI assistant</b><p>Describe it, get code. Edit with words.</p></article>
  <article><b>♿ A11y checks</b><p>Contrast, labels and focus, audited.</p></article>
  <article><b>📦 Export</b><p>HTML, React, Tailwind or a ZIP.</p></article>
  <article><b>🔁 Lifetime updates</b><p>New components every month.</p></article>
</section>`,
css:`.clh-glow{--x:-999px;--y:-999px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:960px;margin:0 auto;padding:40px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-glow article{position:relative;padding:24px;border-radius:18px;background:#22272B;isolation:isolate}
.clh-glow article::before{content:"";position:absolute;inset:0;z-index:-1;padding:1px;border-radius:inherit;background:radial-gradient(300px circle at var(--lx) var(--ly),#B9F36B,#A78BFA 40%,#343A3F 70%);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.clh-glow article::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:radial-gradient(240px circle at var(--lx) var(--ly),rgba(185,243,107,.08),transparent 60%)}
.clh-glow b{display:block;margin-bottom:6px;font:700 17px "Space Grotesk",sans-serif}.clh-glow p{margin:0;color:#92999F}
@media (max-width:760px){.clh-glow{grid-template-columns:1fr 1fr}}@media (max-width:480px){.clh-glow{grid-template-columns:1fr}}`,
js:`(function(){
var w=document.querySelector('[data-glow]');if(!w)return;var arts=w.querySelectorAll('article');
function off(){arts.forEach(function(a){a.style.setProperty('--lx','-999px');a.style.setProperty('--ly','-999px')});}
w.addEventListener('pointermove',function(e){arts.forEach(function(a){var r=a.getBoundingClientRect();a.style.setProperty('--lx',(e.clientX-r.left)+'px');a.style.setProperty('--ly',(e.clientY-r.top)+'px');});});
w.addEventListener('pointerleave',off);off();
})();`});

R({c:'features', n:'Use Case Switcher', d:'"Built for…" tabs (Agencies, Freelancers, Startups, Creators) that swap the headline, benefit bullets and a coloured visual.', l:'Medium', s:'.clh-usecase', p:'full', tags:['use-cases','tabs','personas'],
h:`<section class="clh-usecase" data-usecase>
  <div class="tl" role="tablist" aria-label="Who it's for"></div>
  <div class="panel" role="tabpanel" aria-live="polite">
    <div class="tx"><h3></h3><ul></ul><a href="#">Get started →</a></div>
    <div class="vis" aria-hidden="true"><span></span></div>
  </div>
</section>`,
css:`.clh-usecase{max-width:980px;margin:0 auto;padding:40px 20px;font:16px Inter,system-ui,sans-serif;color:#F5F5F0;--c:#B9F36B}
.clh-usecase .tl{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;margin-bottom:24px}
.clh-usecase [role=tab]{padding:10px 18px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:#92999F;font:700 14px Inter,sans-serif;cursor:pointer}
.clh-usecase [aria-selected=true]{background:var(--c);border-color:var(--c);color:#151719}
.clh-usecase .panel{display:grid;grid-template-columns:1.1fr 1fr;gap:30px;align-items:center;padding:30px;border-radius:24px;background:#22272B;border:1px solid #343A3F}
.clh-usecase h3{margin:0 0 16px;font:700 clamp(24px,3.2vw,32px)/1.2 "Space Grotesk",sans-serif}
.clh-usecase ul{list-style:none;margin:0 0 20px;padding:0;display:grid;gap:10px}.clh-usecase li{display:flex;gap:10px;color:#C9CED2}.clh-usecase li::before{content:"✓";color:var(--c);font-weight:900}
.clh-usecase a{color:var(--c);font-weight:700}
.clh-usecase .vis{display:grid;place-items:center;aspect-ratio:4/3;border-radius:18px;background:radial-gradient(circle at 30% 30%,color-mix(in srgb,var(--c) 40%,transparent),transparent 60%),#151719;transition:background .4s}
.clh-usecase .vis span{font-size:90px;animation:clh-fadein .4s ease}
.clh-usecase .tx{animation:clh-fadein .4s ease}
.clh-usecase :focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes clh-fadein{from{opacity:0;transform:translateY(6px)}}
@media (max-width:720px){.clh-usecase .panel{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.clh-usecase .tx,.clh-usecase .vis span{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-usecase]');if(!w)return;
var D=[['Agencies','#B9F36B','🏢','Ship client sites twice as fast',['Reusable blocks across every client','White-label friendly code','Team workspaces and roles']],['Freelancers','#A78BFA','💻','Look like a bigger team',['Premium designs without a designer','Works in whatever builder the client uses','Unlimited client projects']],['Startups','#5EE7F5','🚀','Launch this week, not next quarter',['Landing, pricing and signup pages ready','Accessible by default','Grows with your design system']],['Creators','#F5C76B','🎥','Sell more with better pages',['Course, webinar and checkout blocks','Countdowns and social proof that convert','No code required']]];
var tl=w.querySelector('.tl'),tx=w.querySelector('.tx'),vis=w.querySelector('.vis span');
D.forEach(function(d,i){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=d[0];b.addEventListener('click',function(){show(i)});b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(n){e.preventDefault();show((i+n+D.length)%D.length,true);}});tl.appendChild(b);});
function show(i,f){var d=D[i];w.style.setProperty('--c',d[1]);tl.querySelectorAll('button').forEach(function(b,k){b.setAttribute('aria-selected',k===i);b.tabIndex=k===i?0:-1;if(k===i&&f)b.focus();});
tx.style.animation='none';void tx.offsetWidth;tx.style.animation='';vis.style.animation='none';void vis.offsetWidth;vis.style.animation='';
tx.querySelector('h3').textContent=d[3];var ul=tx.querySelector('ul');ul.innerHTML='';d[4].forEach(function(t){var li=document.createElement('li');li.textContent=t;ul.appendChild(li);});vis.textContent=d[2];}
show(0);
})();`});

R({c:'features', n:'Feature Stats Highlight Row', d:'A feature band pairing each benefit with a large stat and icon, separated by thin dividers. Responsive to a 2×2 grid.', l:'Easy', s:'.clh-fstats', p:'full', tags:['stats','benefits','band'],
h:`<section class="clh-fstats">
  <div><i aria-hidden="true">⚡</i><b>4.2 KB</b><span>Average component size</span></div>
  <div><i aria-hidden="true">♿</i><b>AA</b><span>WCAG contrast on every block</span></div>
  <div><i aria-hidden="true">🧩</i><b>10+</b><span>Supported page builders</span></div>
  <div><i aria-hidden="true">⏱</i><b>&lt; 60s</b><span>From copy to published</span></div>
</section>`,
css:`.clh-fstats{display:grid;grid-template-columns:repeat(4,1fr);max-width:1000px;margin:0 auto;padding:12px;border-radius:24px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-fstats div{display:grid;justify-items:start;gap:4px;padding:22px}
.clh-fstats div+div{border-left:1px solid #343A3F}
.clh-fstats i{font-style:normal;font-size:22px;display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:#2B3136;margin-bottom:8px}
.clh-fstats b{font:700 32px/1 "Space Grotesk",sans-serif;color:#B9F36B}.clh-fstats span{color:#92999F}
@media (max-width:760px){.clh-fstats{grid-template-columns:1fr 1fr}.clh-fstats div:nth-child(3){border-left:0}.clh-fstats div:nth-child(n+3){border-top:1px solid #343A3F}}`,
js:``});

R({c:'features', n:'Feature Checklist Split Hero', d:'A split section with a headline and long checklist of features in two columns on one side, and a stacked UI mock on the other.', l:'Easy', s:'.clh-fcheck', p:'full', tags:['checklist','features','split'],
h:`<section class="clh-fcheck">
  <div class="tx">
    <h2>Everything you need, nothing you don't</h2>
    <ul>
      <li>600+ copy-paste components</li><li>Brand Kit theming</li><li>Live device preview</li><li>AI code assistant</li><li>React &amp; Tailwind export</li><li>Accessibility audits</li><li>Collections &amp; favourites</li><li>Lifetime updates</li>
    </ul>
    <a href="#">Start building free</a>
  </div>
  <div class="mock" aria-hidden="true"><div class="w w1"><i></i><i></i><i class="b"></i></div><div class="w w2"><i></i><i></i></div><div class="w w3"><i class="b"></i><i></i></div></div>
</section>`,
css:`.clh-fcheck{display:grid;grid-template-columns:1.1fr 1fr;gap:40px;align-items:center;max-width:1040px;margin:0 auto;padding:56px 20px;font:15px Inter,system-ui,sans-serif;color:#F5F5F0}
.clh-fcheck h2{margin:0 0 20px;font:700 clamp(28px,4vw,40px)/1.15 "Space Grotesk",sans-serif}
.clh-fcheck ul{list-style:none;margin:0 0 26px;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:12px 20px}
.clh-fcheck li{display:flex;align-items:center;gap:10px}.clh-fcheck li::before{content:"✓";flex:none;display:grid;place-items:center;width:22px;height:22px;border-radius:7px;background:rgba(185,243,107,.15);color:#B9F36B;font-weight:900;font-size:12px}
.clh-fcheck a{display:inline-block;padding:13px 22px;border-radius:12px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}.clh-fcheck a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clh-fcheck .mock{position:relative;height:340px}
.clh-fcheck .w{position:absolute;display:grid;gap:10px;align-content:start;padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.clh-fcheck .w i{height:12px;border-radius:6px;background:#343A3F}.clh-fcheck .w i:first-child{width:60%}.clh-fcheck .w .b{height:32px;width:50%;background:#B9F36B}
.clh-fcheck .w1{left:0;top:0;width:65%;height:180px;animation:clh-fl 6s ease-in-out infinite}
.clh-fcheck .w2{right:0;top:90px;width:55%;height:120px;background:#2B3136;animation:clh-fl 7s ease-in-out -2s infinite}
.clh-fcheck .w3{left:15%;bottom:0;width:60%;height:110px;border-color:#A78BFA;animation:clh-fl 8s ease-in-out -4s infinite}.clh-fcheck .w3 .b{background:#A78BFA}
@keyframes clh-fl{50%{transform:translateY(-10px)}}
@media (max-width:760px){.clh-fcheck{grid-template-columns:1fr}.clh-fcheck ul{grid-template-columns:1fr}.clh-fcheck .mock{height:280px}}
@media (prefers-reduced-motion:reduce){.clh-fcheck .w{animation:none}}`,
js:``});
