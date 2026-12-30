/* Codely UI Library — recipes part 3: Progress & Steps, Social Proof, Video Elements, Footers, Dividers, Loading & Transitions */

/* ============ PROGRESS BARS & STEPS ============ */
R({c:'progress',n:'Animated Progress Bar',d:'Bar fills to its target percentage on load with a label.',l:'Easy',s:'.cl-pbar',
h:`<div class="cl-pbar" style="--p:72%"><div><span>Course progress</span><b>72%</b></div><i></i></div>`,
css:`.cl-pbar{width:360px;max-width:100%;font:600 14px system-ui;color:#e2e8f0}
.cl-pbar>div{display:flex;justify-content:space-between;margin-bottom:8px}.cl-pbar b{color:#B9F36B}
.cl-pbar i{display:block;height:10px;border-radius:999px;background:#232c3d;position:relative;overflow:hidden}
.cl-pbar i::after{content:"";position:absolute;inset:0;width:var(--p);background:linear-gradient(90deg,#6fbf00,#B9F36B);border-radius:inherit;animation:cl-pgrow 1.4s ease}
@keyframes cl-pgrow{from{width:0}}`});

R({c:'progress',n:'Step Indicator',d:'Numbered 1-2-3 step tracker with completed and current states.',l:'Easy',s:'.cl-steps',
h:`<ol class="cl-steps"><li class="is-done">Details</li><li class="is-current">Payment</li><li>Confirm</li></ol>`,
css:`.cl-steps{display:flex;list-style:none;padding:0;margin:0;width:420px;max-width:100%;counter-reset:s;font:600 13px system-ui}
.cl-steps li{flex:1;position:relative;text-align:center;color:#64748b;counter-increment:s}
.cl-steps li::before{content:counter(s);display:grid;place-items:center;width:34px;height:34px;margin:0 auto 8px;border-radius:50%;background:#232c3d;color:#94a3b8;position:relative;z-index:1}
.cl-steps li:not(:first-child)::after{content:"";position:absolute;top:17px;right:50%;width:100%;height:3px;background:#232c3d}
.cl-steps li.is-done::before{content:"\\2713";background:#B9F36B;color:#151719}
.cl-steps li.is-done,.cl-steps li.is-current{color:#fff}
.cl-steps li.is-done+li::after,.cl-steps li.is-done:not(:first-child)::after{background:#B9F36B}
.cl-steps li.is-current::before{background:#151719;border:2px solid #B9F36B;color:#B9F36B}`});

R({c:'progress',n:'Stock / Spots Remaining Bar',d:'Shows how many spots or units are left. Set the real numbers in the HTML.',l:'Easy',s:'.cl-stock',
h:`<div class="cl-stock" data-total="100" data-left="23"><p><b>23</b> of 100 spots left</p><i><span></span></i></div>`,
css:`.cl-stock{width:340px;max-width:100%;font:600 15px system-ui;color:#e2e8f0}
.cl-stock p{margin:0 0 8px}.cl-stock b{color:#f87171}
.cl-stock i{display:block;height:12px;border-radius:999px;background:#232c3d;overflow:hidden}
.cl-stock span{display:block;height:100%;width:0;background:repeating-linear-gradient(45deg,#f87171 0 10px,#ef4444 10px 20px);border-radius:inherit;transition:width 1.2s ease}
@media (prefers-reduced-motion:reduce){.cl-stock,.cl-stock *,.cl-stock::before,.cl-stock::after,.cl-stock *::before,.cl-stock *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-stock').forEach(function(w){var t=+w.getAttribute('data-total'),l=+w.getAttribute('data-left');setTimeout(function(){w.querySelector('span').style.width=((t-l)/t*100)+'%'},100)});`});

R({c:'progress',n:'Circular Percentage',d:'SVG circle that animates to a percentage.',l:'Medium',s:'.cl-circle',
h:`<div class="cl-circle" data-p="86"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><circle class="cl-circle-bar" cx="50" cy="50" r="44"/></svg><b>0%</b></div>`,
css:`.cl-circle{position:relative;width:130px;height:130px;font-family:system-ui}
.cl-circle svg{width:100%;height:100%;transform:rotate(-90deg)}
.cl-circle circle{fill:none;stroke:#232c3d;stroke-width:9}
.cl-circle .cl-circle-bar{stroke:#B9F36B;stroke-linecap:round;stroke-dasharray:276.5;stroke-dashoffset:276.5;transition:stroke-dashoffset 1.5s ease}
.cl-circle b{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:26px}
@media (prefers-reduced-motion:reduce){.cl-circle,.cl-circle *,.cl-circle::before,.cl-circle::after,.cl-circle *::before,.cl-circle *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-circle').forEach(function(w){var p=+w.getAttribute('data-p'),b=w.querySelector('b');setTimeout(function(){w.querySelector('.cl-circle-bar').style.strokeDashoffset=276.5*(1-p/100)},100);if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){b.textContent=p+'%';return}var n=0,iv=setInterval(function(){n++;b.textContent=n+'%';if(n>=p)clearInterval(iv)},1500/p)});`});

R({c:'progress',n:'Skill Bars on Scroll',d:'Multiple labelled bars that fill when they scroll into view.',l:'Medium',s:'.cl-skills',
h:`<div class="cl-skills"><div data-p="95"><span>Copywriting <b>95%</b></span><i role="progressbar" aria-label="Copywriting" aria-valuemin="0" aria-valuemax="100" aria-valuenow="95"></i></div><div data-p="80"><span>Design <b>80%</b></span><i role="progressbar" aria-label="Design" aria-valuemin="0" aria-valuemax="100" aria-valuenow="80"></i></div><div data-p="70"><span>Ads <b>70%</b></span><i role="progressbar" aria-label="Ads" aria-valuemin="0" aria-valuemax="100" aria-valuenow="70"></i></div></div>`,
css:`.cl-skills{width:340px;max-width:100%;font:600 14px system-ui;color:#e2e8f0}
.cl-skills>div{margin-bottom:14px}.cl-skills span{display:flex;justify-content:space-between;margin-bottom:6px}.cl-skills b{font-weight:600;color:#B9F36B}
.cl-skills i{display:block;height:8px;border-radius:8px;background:#232c3d;position:relative;overflow:hidden}
.cl-skills i::after{content:"";position:absolute;inset:0;width:var(--w,0);background:#B9F36B;border-radius:inherit;transition:width 1.2s ease}
@media (prefers-reduced-motion:reduce){.cl-skills,.cl-skills *,.cl-skills::before,.cl-skills::after,.cl-skills *::before,.cl-skills *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll('[data-p]').forEach(function(d){d.querySelector('i').style.setProperty('--w',d.getAttribute('data-p')+'%')});io.unobserve(e.target)}})},{threshold:.3});document.querySelectorAll('.cl-skills').forEach(function(el){io.observe(el)});`});

R({c:'progress',n:'Checkout Progress Breadcrumb',d:'Arrow-shaped checkout steps: Cart, Info, Payment.',l:'Easy',s:'.cl-chevsteps',
h:`<div class="cl-chevsteps"><span class="is-on">Cart</span><span class="is-on">Info</span><span>Payment</span></div>`,
css:`.cl-chevsteps{display:flex;font:700 13px system-ui}
.cl-chevsteps span{padding:12px 22px 12px 30px;background:#232c3d;color:#94a3b8;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,0 100%,14px 50%);margin-left:-8px}
.cl-chevsteps span:first-child{margin-left:0;padding-left:20px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,0 100%)}
.cl-chevsteps .is-on{background:#B9F36B;color:#151719}`});

R({c:'progress',n:'Striped Animated Bar',d:'Candy-stripe bar with moving stripes, useful for "almost there" messages.',l:'Easy',s:'.cl-stripebar',
h:`<div class="cl-stripebar"><span style="width:65%">65% claimed</span></div>`,
css:`.cl-stripebar{width:360px;max-width:100%;height:26px;border-radius:999px;background:#232c3d;overflow:hidden;font:700 12px system-ui}
.cl-stripebar span{display:flex;align-items:center;justify-content:center;height:100%;color:#151719;background:repeating-linear-gradient(45deg,#B9F36B 0 12px,#8ee000 12px 24px);background-size:34px 34px;animation:cl-stb 1s linear infinite;border-radius:inherit}
@keyframes cl-stb{to{background-position:34px 0}}`});

R({c:'progress',n:'Multi-Step Form',d:'Form split into steps with Next/Back buttons and a progress bar.',l:'Advanced',s:'.cl-msform',
h:`<form class="cl-msform"><i><span></span></i><fieldset><legend>Step 1: Your name</legend><input aria-label="Full name" placeholder="Full name" required></fieldset><fieldset hidden><legend>Step 2: Your email</legend><input aria-label="Email address" type="email" placeholder="you@email.com" required></fieldset><fieldset hidden><legend>Step 3: Your goal</legend><select aria-label="Your goal"><option>Get more leads</option><option>Launch a course</option></select></fieldset><div><button type="button" data-back>Back</button><button type="button" data-next>Next</button></div></form>`,
css:`.cl-msform{width:360px;max-width:100%;padding:24px;border-radius:18px;background:#141b28;border:1px solid #232c3d;font-family:system-ui;color:#fff}
.cl-msform>i{display:block;height:6px;border-radius:6px;background:#232c3d;margin-bottom:18px}
.cl-msform>i span{display:block;height:100%;width:33%;background:#B9F36B;border-radius:inherit;transition:width .4s}
.cl-msform fieldset{border:0;padding:0;margin:0}.cl-msform legend{font-weight:700;margin-bottom:12px}
.cl-msform input,.cl-msform select{width:100%;box-sizing:border-box;padding:13px;border-radius:10px;border:1px solid #2a3446;background:#151719;color:#fff;font-size:16px}
.cl-msform>div{display:flex;justify-content:space-between;margin-top:16px}
.cl-msform button{padding:11px 20px;border-radius:10px;border:0;font-weight:800;cursor:pointer;background:#B9F36B;color:#151719}
.cl-msform [data-back]{background:#232c3d;color:#cbd5e1}
@media (prefers-reduced-motion:reduce){.cl-msform,.cl-msform *,.cl-msform::before,.cl-msform::after,.cl-msform *::before,.cl-msform *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media(max-width:480px){.cl-msform{max-width:100%}.cl-msform,.cl-msform *{box-sizing:border-box}}`,
js:`document.querySelectorAll('.cl-msform').forEach(function(f){var fs=f.querySelectorAll('fieldset'),i=0,bar=f.querySelector('i span'),nx=f.querySelector('[data-next]'),bk=f.querySelector('[data-back]');function show(){fs.forEach(function(x,k){x.hidden=k!==i});bar.style.width=((i+1)/fs.length*100)+'%';bk.style.visibility=i?'visible':'hidden';nx.textContent=i===fs.length-1?'Submit':'Next'}nx.addEventListener('click',function(){var inp=fs[i].querySelector('input');if(inp&&!inp.reportValidity())return;if(i<fs.length-1){i++;show()}else{f.innerHTML='<h3 style="margin:0">\\u2713 Thanks! We will be in touch.</h3>'}});bk.addEventListener('click',function(){if(i>0){i--;show()}});show()});`});

/* ============ SOCIAL PROOF ============ */
R({c:'social',n:'Recent Activity Popup',d:'Rotating bottom-left notifications. Fill the list with your real, recent sign-ups only.',l:'Medium',s:'.cl-recent',p:'full',
h:`<div style="height:240px"></div><div class="cl-recent" hidden><span class="cl-recent-ic">&#10003;</span><div><b></b><small></small></div></div>`,
css:`.cl-recent{position:fixed;left:16px;bottom:16px;display:flex;gap:12px;align-items:center;padding:12px 16px;border-radius:14px;background:#141b28;border:1px solid #232c3d;color:#fff;font:14px system-ui;box-shadow:0 14px 30px rgba(0,0,0,.45);animation:cl-rin .5s;z-index:999;max-width:320px}
.cl-recent[hidden]{display:none}
.cl-recent-ic{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#B9F36B;color:#151719;font-weight:900;flex:none}
.cl-recent small{display:block;color:#94a3b8}
@keyframes cl-rin{from{opacity:0;transform:translateY(20px)}}`,
js:`var items=[['Someone in Manila','joined the Starter plan'],['Someone in Austin','grabbed the bundle'],['Someone in London','registered for the webinar']];var el=document.querySelector('.cl-recent'),i=0;function show(){el.querySelector('b').textContent=items[i][0];el.querySelector('small').textContent=items[i][1];el.hidden=false;setTimeout(function(){el.hidden=true},4000);i=(i+1)%items.length}setTimeout(show,1500);setInterval(show,8000);`});

R({c:'social',n:'Star Rating Display',d:'Accessible star rating with partial-star support (e.g. 4.7).',l:'Easy',s:'.cl-stars-rate',
h:`<div class="cl-stars-rate" style="--r:4.7" aria-label="Rated 4.7 out of 5"><span></span><b>4.7</b> <small>(your review count)</small></div>`,
css:`.cl-stars-rate{display:inline-flex;align-items:center;gap:8px;font:600 15px system-ui;color:#fff}
.cl-stars-rate span{font-size:22px;letter-spacing:2px;background:linear-gradient(90deg,#facc15 calc(var(--r)/5*100%),#334155 0);-webkit-background-clip:text;background-clip:text;color:transparent}
.cl-stars-rate span::before{content:"\\2605\\2605\\2605\\2605\\2605"}
.cl-stars-rate small{color:#94a3b8;font-weight:400}`});

R({c:'social',n:'Review Wall Grid',d:'Masonry-style wall of short reviews. Replace with genuine customer quotes.',l:'Easy',s:'.cl-wall',p:'full',
h:`<div class="cl-wall"><blockquote>"Paste a real customer quote here."<cite>&mdash; Customer 1</cite></blockquote><blockquote>"A longer review fits nicely too. Mention the specific result they got and how quickly."<cite>&mdash; Customer 2</cite></blockquote><blockquote>"Short and sweet."<cite>&mdash; Customer 3</cite></blockquote><blockquote>"Another genuine testimonial from your inbox or comments."<cite>&mdash; Customer 4</cite></blockquote></div>`,
css:`.cl-wall{columns:240px;column-gap:14px;padding:24px;max-width:900px;margin:0 auto;font-family:system-ui}
.cl-wall blockquote{break-inside:avoid;margin:0 0 14px;padding:18px;border-radius:14px;background:#141b28;border:1px solid #232c3d;color:#e2e8f0;line-height:1.5}
.cl-wall cite{display:block;margin-top:10px;color:#B9F36B;font-style:normal;font-weight:700;font-size:14px}`});

R({c:'social',n:'Trust Badge Row',d:'Secure checkout, guarantee and support badges in one row.',l:'Easy',s:'.cl-trust',
h:`<div class="cl-trust"><span>&#128274; Secure checkout</span><span>&#8617; 30-day guarantee</span><span>&#9993; Real human support</span></div>`,
css:`.cl-trust{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;font:600 13px system-ui}
.cl-trust span{padding:10px 14px;border-radius:999px;background:#141b28;border:1px solid #232c3d;color:#cbd5e1}`});

R({c:'social',n:'Testimonial Slider',d:'Auto-rotating testimonial carousel with dots.',l:'Medium',s:'.cl-tslider',
h:`<div class="cl-tslider"><div class="cl-tslider-track"><blockquote>"First real testimonial goes here."<cite>Name, Title</cite></blockquote><blockquote>"Second testimonial goes here."<cite>Name, Title</cite></blockquote><blockquote>"Third testimonial goes here."<cite>Name, Title</cite></blockquote></div><div class="cl-tslider-dots"></div></div>`,
css:`.cl-tslider{width:420px;max-width:100%;overflow:hidden;font-family:system-ui}
.cl-tslider-track{display:flex;transition:transform .5s ease}
.cl-tslider blockquote{flex:0 0 100%;box-sizing:border-box;margin:0;padding:26px;border-radius:16px;background:#141b28;color:#e2e8f0;font-size:17px;line-height:1.5}
.cl-tslider cite{display:block;margin-top:12px;color:#B9F36B;font-style:normal;font-weight:700;font-size:14px}
.cl-tslider-dots{display:flex;justify-content:center;gap:8px;margin-top:12px}
.cl-tslider-dots button{width:9px;height:9px;padding:0;border:0;border-radius:50%;background:#334155;cursor:pointer}
.cl-tslider-dots button.is-on{background:#B9F36B;width:22px;border-radius:9px}
@media (prefers-reduced-motion:reduce){.cl-tslider,.cl-tslider *,.cl-tslider::before,.cl-tslider::after,.cl-tslider *::before,.cl-tslider *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-tslider').forEach(function(w){var tr=w.querySelector('.cl-tslider-track'),n=tr.children.length,i=0,dots=w.querySelector('.cl-tslider-dots');for(var k=0;k<n;k++){var b=document.createElement('button');b.setAttribute('aria-label','Slide '+(k+1));(function(k){b.addEventListener('click',function(){go(k)})})(k);dots.appendChild(b)}function go(k){i=k;tr.style.transform='translateX('+(-100*i)+'%)';[].forEach.call(dots.children,function(d,j){d.classList.toggle('is-on',j===i)})}go(0);if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))setInterval(function(){go((i+1)%n)},5000)});`});

R({c:'social',n:'Rating Summary Bars',d:'Average score plus 5-to-1 star distribution bars.',l:'Medium',s:'.cl-ratesum',
h:`<div class="cl-ratesum"><div class="cl-ratesum-big"><b>4.8</b><span>&#9733;&#9733;&#9733;&#9733;&#9733;</span><small>Your total reviews</small></div><ul><li style="--w:82%">5</li><li style="--w:12%">4</li><li style="--w:4%">3</li><li style="--w:1%">2</li><li style="--w:1%">1</li></ul></div>`,
css:`.cl-ratesum{display:flex;gap:24px;align-items:center;width:420px;max-width:100%;padding:22px;border-radius:16px;background:#141b28;font-family:system-ui;color:#fff}
.cl-ratesum-big{text-align:center}.cl-ratesum-big b{font-size:44px}.cl-ratesum-big span{display:block;color:#facc15}.cl-ratesum-big small{color:#94a3b8}
.cl-ratesum ul{flex:1;list-style:none;margin:0;padding:0}
.cl-ratesum li{display:flex;align-items:center;gap:8px;font-size:13px;color:#94a3b8;margin:5px 0}
.cl-ratesum li::after{content:"";flex:1;height:8px;border-radius:8px;background:linear-gradient(90deg,#B9F36B var(--w),#232c3d 0)}
@media(max-width:480px){.cl-ratesum{max-width:100%}.cl-ratesum,.cl-ratesum *{box-sizing:border-box}}`});

R({c:'social',n:'Avatar Stack',d:'Overlapping avatars with a "join" line. Swap in your real member count.',l:'Easy',s:'.cl-avatars',
h:`<div class="cl-avatars"><div><span>JD</span><span>AM</span><span>KL</span><span>RS</span><span>+</span></div><p>Join <b>your member count</b> creators</p></div>`,
css:`.cl-avatars{display:flex;align-items:center;gap:12px;font:15px system-ui;color:#cbd5e1}
.cl-avatars div{display:flex}
.cl-avatars span{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;margin-left:-10px;border:3px solid #151719;font-size:12px;font-weight:800;color:#151719;background:#B9F36B}
.cl-avatars span:nth-child(2){background:#22d3ee}.cl-avatars span:nth-child(3){background:#f472b6}.cl-avatars span:nth-child(4){background:#facc15}
.cl-avatars span:first-child{margin-left:0}.cl-avatars span:last-child{background:#232c3d;color:#fff}
.cl-avatars p{margin:0}.cl-avatars b{color:#fff}`});

R({c:'social',n:'Guarantee Seal',d:'Circular money-back guarantee seal with rotating text.',l:'Medium',s:'.cl-seal',
h:`<div class="cl-seal"><svg viewBox="0 0 200 200"><defs><path id="cl-sealp" d="M100,100 m-75,0 a75,75 0 1,1 150,0 a75,75 0 1,1 -150,0"/></defs><text><textPath href="#cl-sealp">MONEY-BACK GUARANTEE &#8226; RISK FREE &#8226; </textPath></text></svg><b>30<small>DAY</small></b></div>`,
css:`.cl-seal{position:relative;width:170px;height:170px;font-family:system-ui}
.cl-seal svg{width:100%;height:100%;animation:cl-sealr 18s linear infinite}
.cl-seal text{fill:#B9F36B;font-size:15px;font-weight:800;letter-spacing:3px}
.cl-seal b{position:absolute;inset:32px;border-radius:50%;background:#B9F36B;color:#151719;display:grid;place-content:center;text-align:center;font-size:40px;line-height:1}
.cl-seal small{display:block;font-size:13px;letter-spacing:.2em}
@keyframes cl-sealr{to{transform:rotate(360deg)}}`});

R({c:'social',n:'"As Featured In" Strip',d:'Muted logo row (text placeholders) for press or partner mentions you really have.',l:'Easy',s:'.cl-featured',
h:`<div class="cl-featured"><small>As featured in</small><div><span>Outlet One</span><span>Outlet Two</span><span>Outlet Three</span><span>Outlet Four</span></div></div>`,
css:`.cl-featured{text-align:center;font-family:system-ui}
.cl-featured small{color:#64748b;text-transform:uppercase;letter-spacing:.15em;font-size:11px}
.cl-featured div{display:flex;flex-wrap:wrap;justify-content:center;gap:28px;margin-top:12px}
.cl-featured span{color:#94a3b8;font-weight:800;font-size:18px;filter:grayscale(1);opacity:.7;transition:opacity .2s}
.cl-featured span:hover{opacity:1;color:#fff}
@media (prefers-reduced-motion:reduce){.cl-featured,.cl-featured *,.cl-featured::before,.cl-featured::after,.cl-featured *::before,.cl-featured *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ VIDEO ELEMENTS ============ */
R({c:'video',n:'Pulsing Play Button',d:'Round play button with radiating pulse rings.',l:'Easy',s:'.cl-play',
h:`<button class="cl-play" aria-label="Play video"><span></span></button>`,
css:`.cl-play{position:relative;width:84px;height:84px;border-radius:50%;border:0;background:#B9F36B;cursor:pointer;display:grid;place-items:center}
.cl-play span{width:0;height:0;border-left:24px solid #151719;border-top:15px solid transparent;border-bottom:15px solid transparent;margin-left:6px}
.cl-play::before,.cl-play::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #B9F36B;animation:cl-pring 2s ease-out infinite}
.cl-play::after{animation-delay:1s}
@keyframes cl-pring{to{transform:scale(1.8);opacity:0}}`});

R({c:'video',n:'Video Thumbnail Overlay',d:'Clickable thumbnail with dark overlay, play icon and duration chip.',l:'Easy',s:'.cl-vthumb',
h:`<a href="#" class="cl-vthumb"><img src="{{IMG}}" alt="Video"><span class="cl-vthumb-play">&#9658;</span><small>12:48</small></a>`,
css:`.cl-vthumb{position:relative;display:block;width:340px;max-width:100%;aspect-ratio:16/9;border-radius:16px;overflow:hidden}
.cl-vthumb img{width:100%;height:100%;object-fit:cover;transition:transform .4s}
.cl-vthumb::after{content:"";position:absolute;inset:0;background:rgba(0,0,0,.35);transition:background .3s}
.cl-vthumb:hover img{transform:scale(1.05)}.cl-vthumb:hover::after{background:rgba(0,0,0,.15)}
.cl-vthumb-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:1;width:64px;height:64px;border-radius:50%;background:#B9F36B;color:#151719;display:grid;place-items:center;font-size:24px;padding-left:4px;box-sizing:border-box}
.cl-vthumb small{position:absolute;right:10px;bottom:10px;z-index:1;background:rgba(0,0,0,.75);color:#fff;font:600 12px system-ui;padding:3px 7px;border-radius:6px}
@media (prefers-reduced-motion:reduce){.cl-vthumb,.cl-vthumb *,.cl-vthumb::before,.cl-vthumb::after,.cl-vthumb *::before,.cl-vthumb *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'video',n:'Responsive 16:9 Embed',d:'Keeps YouTube / Vimeo / Wistia embeds perfectly 16:9 on every screen.',l:'Easy',s:'.cl-embed',
h:`<div class="cl-embed"><iframe src="https://www.youtube.com/embed/VIDEO_ID" title="Video" allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`,
css:`.cl-embed{position:relative;width:480px;max-width:100%;aspect-ratio:16/9;border-radius:16px;overflow:hidden;background:#000;box-shadow:0 20px 40px rgba(0,0,0,.4)}
.cl-embed iframe{position:absolute;inset:0;width:100%;height:100%;border:0}`});

R({c:'video',n:'Video Lightbox',d:'Thumbnail opens the video in a full-screen overlay; the video stops when closed.',l:'Medium',s:'.cl-vlight',
h:`<button class="cl-vlight" data-src="https://www.youtube.com/embed/VIDEO_ID?autoplay=1"><img src="{{IMG}}" alt="Watch"><span>&#9658; Watch the story</span></button>`,
css:`.cl-vlight{position:relative;padding:0;border:0;width:320px;max-width:100%;border-radius:16px;overflow:hidden;cursor:pointer;background:none}
.cl-vlight img{width:100%;display:block;aspect-ratio:16/9;object-fit:cover}
.cl-vlight span{position:absolute;left:12px;bottom:12px;background:#B9F36B;color:#151719;font:800 14px system-ui;padding:8px 14px;border-radius:999px}
.cl-vl-overlay{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.88)}
.cl-vl-overlay div{position:relative;width:900px;max-width:100%;aspect-ratio:16/9}
.cl-vl-overlay iframe{width:100%;height:100%;border:0;border-radius:12px}
.cl-vl-overlay button{position:absolute;top:-44px;right:0;background:none;border:0;color:#fff;font-size:34px;cursor:pointer}`,
js:`document.querySelectorAll('.cl-vlight').forEach(function(b){b.addEventListener('click',function(){var o=document.createElement('div');o.className='cl-vl-overlay';o.innerHTML='<div><button aria-label="Close">&times;</button><iframe allow="autoplay; fullscreen" allowfullscreen></iframe></div>';o.querySelector('iframe').src=b.getAttribute('data-src');function close(){o.remove()}o.addEventListener('click',function(e){if(e.target===o||e.target.tagName==='BUTTON')close()});document.body.appendChild(o)})});`});

R({c:'video',n:'Device Frame Video',d:'Wraps your video or screenshot in a glowing laptop-style frame.',l:'Easy',s:'.cl-device',
h:`<div class="cl-device"><div class="cl-device-screen"><img src="{{IMG}}" alt="Screen"></div><div class="cl-device-base"></div></div>`,
css:`.cl-device{width:380px;max-width:100%}
.cl-device-screen{padding:10px;border-radius:16px 16px 0 0;background:#1e293b;border:1px solid #334155;box-shadow:0 0 40px rgba(185,243,107,.2)}
.cl-device-screen img,.cl-device-screen iframe,.cl-device-screen video{display:block;width:100%;aspect-ratio:16/10;object-fit:cover;border:0;border-radius:6px}
.cl-device-base{height:14px;margin:0 -18px;border-radius:0 0 14px 14px;background:linear-gradient(#475569,#1e293b)}
@media(max-width:480px){.cl-device{max-width:100%}.cl-device,.cl-device *{box-sizing:border-box}.cl-device-base{max-width:100%;min-width:0}}`});

R({c:'video',n:'"Sound On" VSL Banner',d:'Banner above a sales video reminding visitors to unmute.',l:'Easy',s:'.cl-soundon',
h:`<div class="cl-soundon">&#128266; Make sure your sound is ON &mdash; the video starts in a moment</div>`,
css:`.cl-soundon{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:10px;background:#facc15;color:#151719;font:800 15px system-ui;animation:cl-sbl 1.6s ease-in-out infinite}
@keyframes cl-sbl{50%{opacity:.75}}`});

R({c:'video',n:'Video Chapter List',d:'Clickable chapter list with timestamps alongside a video.',l:'Medium',s:'.cl-chapters',
h:`<ol class="cl-chapters"><li data-t="0"><b>00:00</b> Introduction</li><li data-t="95"><b>01:35</b> The 3-step framework</li><li data-t="410"><b>06:50</b> Live example</li><li data-t="780"><b>13:00</b> Next steps</li></ol>`,
css:`.cl-chapters{width:320px;max-width:100%;list-style:none;margin:0;padding:8px;border-radius:14px;background:#141b28;font:15px system-ui;color:#e2e8f0}
.cl-chapters li{padding:12px;border-radius:10px;cursor:pointer;transition:background .2s}
.cl-chapters li:hover,.cl-chapters li.is-active{background:#1e293b}
.cl-chapters b{color:#B9F36B;margin-right:10px;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.cl-chapters,.cl-chapters *,.cl-chapters::before,.cl-chapters::after,.cl-chapters *::before,.cl-chapters *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-chapters li').forEach(function(li){li.addEventListener('click',function(){li.parentNode.querySelectorAll('li').forEach(function(x){x.classList.remove('is-active')});li.classList.add('is-active');var v=document.querySelector('video');if(v){v.currentTime=+li.getAttribute('data-t');v.play()}})});`});

R({c:'video',n:'Delayed CTA Reveal',d:'Hides the buy button until a set time into your VSL (default 30s).',l:'Medium',s:'.cl-delaycta',
h:`<div class="cl-delaycta" data-delay="5"><a href="#">Yes! I'm Ready to Join &rarr;</a></div><p style="color:#64748b;font:13px system-ui;text-align:center">Button appears after 5 seconds (demo)</p>`,
css:`.cl-delaycta{display:none;text-align:center}
.cl-delaycta.is-shown{display:block;animation:cl-dcin .6s ease}
.cl-delaycta a{display:inline-block;padding:16px 30px;border-radius:12px;background:#B9F36B;color:#151719;font:800 18px system-ui;text-decoration:none}
@keyframes cl-dcin{from{opacity:0;transform:translateY(16px)}}`,
js:`document.querySelectorAll('.cl-delaycta').forEach(function(el){var d=(+el.getAttribute('data-delay')||30)*1000;setTimeout(function(){el.classList.add('is-shown')},d)});`});

/* ============ FOOTERS ============ */
R({c:'footers',n:'Centered Simple Footer',d:'Logo, links and copyright, centred.',l:'Easy',s:'.cl-foot1',p:'full',
h:`<footer class="cl-foot1"><b>YourBrand</b><nav><a href="#">Privacy</a><a href="#">Terms</a><a href="#">Contact</a></nav><small>&copy; 2026 YourBrand. All rights reserved.</small></footer>`,
css:`.cl-foot1{padding:40px 20px;text-align:center;background:#151719;border-top:1px solid #1e293b;font-family:system-ui}
.cl-foot1 b{color:#B9F36B;font-size:20px}
.cl-foot1 nav{margin:14px 0}.cl-foot1 a{color:#94a3b8;margin:0 12px;text-decoration:none;font-size:14px}.cl-foot1 a:hover{color:#fff}
.cl-foot1 small{color:#475569}
/* a11y: contrast and focus */.cl-foot1 > small{color:#7e8896}`});

R({c:'footers',n:'Four-Column Footer',d:'Brand blurb plus three link columns, responsive.',l:'Medium',s:'.cl-foot4',p:'full',
h:`<footer class="cl-foot4"><div><b>YourBrand</b><p>Helping creators launch faster since 2020.</p></div><div><h4>Product</h4><a href="#">Features</a><a href="#">Pricing</a><a href="#">Templates</a></div><div><h4>Company</h4><a href="#">About</a><a href="#">Blog</a><a href="#">Careers</a></div><div><h4>Support</h4><a href="#">Help center</a><a href="#">Contact</a><a href="#">Status</a></div></footer>`,
css:`.cl-foot4{display:grid;grid-template-columns:2fr repeat(3,1fr);gap:30px;padding:48px 28px;background:#151719;border-top:1px solid #1e293b;font-family:system-ui;color:#94a3b8}
.cl-foot4 b{color:#B9F36B;font-size:20px}.cl-foot4 p{font-size:14px}
.cl-foot4 h4{color:#fff;margin:0 0 12px;font-size:14px}
.cl-foot4 a{display:block;color:#94a3b8;text-decoration:none;font-size:14px;margin-bottom:8px}.cl-foot4 a:hover{color:#B9F36B}
@media (max-width:700px){.cl-foot4{grid-template-columns:1fr 1fr}.cl-foot4>div:first-child{grid-column:1/-1}}`});

R({c:'footers',n:'Legal Footer Bar',d:'Slim bar with copyright on the left and legal links on the right.',l:'Easy',s:'.cl-footlegal',p:'full',
h:`<footer class="cl-footlegal"><small>&copy; 2026 YourBrand</small><nav><a href="#">Privacy Policy</a><a href="#">Terms of Service</a><a href="#">Refunds</a></nav></footer>`,
css:`.cl-footlegal{display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;padding:18px 24px;background:#05080e;font:13px system-ui;color:#64748b}
.cl-footlegal a{color:#94a3b8;text-decoration:none;margin-left:16px}.cl-footlegal a:hover{color:#B9F36B}`});

R({c:'footers',n:'Newsletter Footer',d:'Footer with an email signup and social links.',l:'Medium',s:'.cl-footnews',p:'full',
h:`<footer class="cl-footnews"><div><h3>Get weekly funnel tips</h3><p>One email. No fluff.</p></div><form onsubmit="return false"><input aria-label="Email address" type="email" placeholder="you@email.com"><button>Subscribe</button></form></footer>`,
css:`.cl-footnews{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:20px;padding:40px 28px;background:#141b28;font-family:system-ui;color:#fff}
.cl-footnews h3{margin:0}.cl-footnews p{margin:4px 0 0;color:#94a3b8}
.cl-footnews form{display:flex;gap:8px;flex:1 1 320px;max-width:420px}
.cl-footnews input{flex:1;min-width:0;padding:13px;border-radius:10px;border:1px solid #2a3446;background:#151719;color:#fff;font-size:16px}
.cl-footnews button{padding:13px 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:800;cursor:pointer}`});

R({c:'footers',n:'Social Icon Row',d:'Round social icons (inline SVG, no icon library needed) with hover glow.',l:'Easy',s:'.cl-social',
h:`<div class="cl-social"><a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8z"/></svg></a><a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm5 5a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm5.5-1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg></a><a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M22 8s-.2-1.6-.9-2.3c-.8-.9-1.8-.9-2.2-1C16 4.5 12 4.5 12 4.5s-4 0-6.9.2c-.4.1-1.4.1-2.2 1C2.2 6.4 2 8 2 8s-.2 1.9-.2 3.8v1.7c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.8.9 1.9.9 2.4 1 1.7.2 6.7.2 6.7.2s4 0 6.9-.2c.4-.1 1.4-.1 2.2-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.7C22.2 9.9 22 8 22 8zM10 15V9l5 3-5 3z"/></svg></a><a href="#" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M16 3c.3 2.3 1.7 3.8 4 4v3c-1.5 0-2.9-.5-4-1.3V15a6 6 0 1 1-6-6v3.2a2.8 2.8 0 1 0 2.8 2.8V3H16z"/></svg></a></div>`,
css:`.cl-social{display:flex;gap:12px}
.cl-social a{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#141b28;border:1px solid #232c3d;transition:all .25s}
.cl-social svg{width:20px;height:20px;fill:#cbd5e1;transition:fill .25s}
.cl-social a:hover{background:#B9F36B;box-shadow:0 0 18px rgba(185,243,107,.5);transform:translateY(-3px)}
.cl-social a:hover svg{fill:#151719}
@media (prefers-reduced-motion:reduce){.cl-social,.cl-social *,.cl-social::before,.cl-social::after,.cl-social *::before,.cl-social *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'footers',n:'Income Disclaimer Footer',d:'Small-print disclaimer block common on sales funnels. Edit the wording with your legal advisor.',l:'Easy',s:'.cl-disclaim',p:'full',
h:`<footer class="cl-disclaim"><p><b>Disclaimer:</b> Results vary and depend on many factors including effort and experience. We make no guarantee of earnings. This site is not part of or endorsed by any social media platform.</p><small>&copy; 2026 YourBrand &middot; <a href="#">Privacy</a> &middot; <a href="#">Terms</a></small></footer>`,
css:`.cl-disclaim{padding:30px 24px;background:#05080e;font:12px/1.6 system-ui;color:#64748b;text-align:center}
.cl-disclaim p{max-width:760px;margin:0 auto 12px}.cl-disclaim a{color:#94a3b8}`});

R({c:'footers',n:'Footer with Back-to-Top',d:'Footer row with a circular back-to-top button.',l:'Easy',s:'.cl-foottop',p:'full',
h:`<div style="height:60vh"></div><footer class="cl-foottop"><small>&copy; 2026 YourBrand</small><button aria-label="Back to top">&uarr;</button></footer>`,
css:`.cl-foottop{display:flex;justify-content:space-between;align-items:center;padding:20px 24px;background:#151719;border-top:1px solid #1e293b;font:14px system-ui;color:#64748b}
.cl-foottop button{width:42px;height:42px;border-radius:50%;border:1px solid #B9F36B;background:none;color:#B9F36B;font-size:18px;cursor:pointer;transition:all .2s}
.cl-foottop button:hover{background:#B9F36B;color:#151719}
@media (prefers-reduced-motion:reduce){.cl-foottop,.cl-foottop *,.cl-foottop::before,.cl-foottop::after,.cl-foottop *::before,.cl-foottop *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-foottop button').forEach(function(b){b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})})});`});

R({c:'footers',n:'Final CTA Footer Band',d:'Last-chance CTA band that sits right above the footer.',l:'Easy',s:'.cl-footcta',p:'full',
h:`<section class="cl-footcta"><h2>Still on the fence?</h2><p>Try it risk-free for 30 days.</p><a href="#">Get Instant Access</a></section>`,
css:`.cl-footcta{padding:56px 24px;text-align:center;background:linear-gradient(135deg,#B9F36B,#6fdc00);color:#151719;font-family:system-ui}
.cl-footcta h2{margin:0;font-size:32px}.cl-footcta p{margin:8px 0 22px;font-weight:500}
.cl-footcta a{display:inline-block;padding:15px 30px;border-radius:12px;background:#151719;color:#B9F36B;font-weight:800;text-decoration:none}`});

/* ============ DIVIDERS & SEPARATORS ============ */
R({c:'dividers',n:'Gradient Fade Line',d:'Thin line that fades out at both ends.',l:'Easy',s:'.cl-hrfade',p:'full',
h:`<div style="padding:40px"><hr class="cl-hrfade"></div>`,
css:`.cl-hrfade{border:0;height:1px;background:linear-gradient(90deg,transparent,#B9F36B,transparent);margin:30px 0}`});

R({c:'dividers',n:'Icon Center Divider',d:'Lines on each side of a small centred icon.',l:'Easy',s:'.cl-hricon',p:'full',
h:`<div style="padding:40px"><div class="cl-hricon"><span>&#10022;</span></div></div>`,
css:`.cl-hricon{display:flex;align-items:center;gap:14px;color:#B9F36B;margin:30px 0}
.cl-hricon::before,.cl-hricon::after{content:"";flex:1;height:1px;background:#334155}`});

R({c:'dividers',n:'"OR" Text Divider',d:'Divider with text in the middle, handy between two options.',l:'Easy',s:'.cl-hror',p:'full',
h:`<div style="padding:40px"><div class="cl-hror">OR</div></div>`,
css:`.cl-hror{display:flex;align-items:center;gap:14px;color:#64748b;font:700 13px system-ui;letter-spacing:.1em}
.cl-hror::before,.cl-hror::after{content:"";flex:1;border-top:1px dashed #334155}`});

R({c:'dividers',n:'Layered Wave Divider',d:'Two overlapping SVG waves between sections.',l:'Easy',s:'.cl-hrwave',p:'full',
h:`<div style="height:60px;background:#141b28"></div><div class="cl-hrwave"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path fill="rgba(185,243,107,.35)" d="M0,40 C360,100 720,0 1080,50 C1260,75 1380,60 1440,50 L1440,0 L0,0Z"/><path fill="#141b28" d="M0,20 C400,80 800,-10 1440,30 L1440,0 L0,0Z"/></svg></div><div style="height:60px"></div>`,
css:`.cl-hrwave{line-height:0}.cl-hrwave svg{width:100%;height:80px;display:block}`});

R({c:'dividers',n:'Zigzag Edge',d:'Pure-CSS zigzag edge for playful section breaks.',l:'Easy',s:'.cl-zigzag',p:'full',
h:`<div style="height:60px;background:#B9F36B"></div><div class="cl-zigzag"></div><div style="height:60px"></div>`,
css:`.cl-zigzag{height:20px;background:linear-gradient(135deg,#B9F36B 25%,transparent 25%) -10px 0/20px 20px,linear-gradient(225deg,#B9F36B 25%,transparent 25%) -10px 0/20px 20px}`});

R({c:'dividers',n:'Glowing Scan Line',d:'A light pulse travels along the divider line.',l:'Medium',s:'.cl-hrscan',p:'full',
h:`<div style="padding:40px"><div class="cl-hrscan"></div></div>`,
css:`.cl-hrscan{position:relative;height:2px;background:#1e293b;overflow:hidden;border-radius:2px}
.cl-hrscan::after{content:"";position:absolute;top:0;left:-30%;width:30%;height:100%;background:linear-gradient(90deg,transparent,#B9F36B,transparent);box-shadow:0 0 12px #B9F36B;animation:cl-scan 2.5s ease-in-out infinite}
@keyframes cl-scan{to{left:100%}}`});

R({c:'dividers',n:'Curved Section Divider',d:'Single smooth curve between two coloured sections.',l:'Easy',s:'.cl-hrcurve',p:'full',
h:`<div style="height:50px;background:#B9F36B"></div><div class="cl-hrcurve"><svg viewBox="0 0 1440 80" preserveAspectRatio="none"><path d="M0,0 Q720,80 1440,0 L1440,0 L0,0Z" fill="#B9F36B"/></svg></div><div style="height:50px"></div>`,
css:`.cl-hrcurve{line-height:0}.cl-hrcurve svg{width:100%;height:70px;display:block}`});

R({c:'dividers',n:'Arrow Notch Divider',d:'Section ends with a downward arrow notch pointing to the next section.',l:'Easy',s:'.cl-notch',p:'full',
h:`<section class="cl-notch">Keep scrolling</section><div style="height:50px"></div>`,
css:`.cl-notch{position:relative;padding:40px 20px;text-align:center;background:#141b28;color:#fff;font:700 18px system-ui}
.cl-notch::after{content:"";position:absolute;left:50%;bottom:-20px;transform:translateX(-50%);border-left:24px solid transparent;border-right:24px solid transparent;border-top:20px solid #141b28}`});

/* ============ LOADING & TRANSITIONS ============ */
R({c:'loading',n:'Ring Spinner',d:'Classic spinning ring loader in brand colour.',l:'Easy',s:'.cl-spinner',
h:`<div class="cl-spinner" role="status" aria-label="Loading"></div>`,
css:`.cl-spinner{width:48px;height:48px;border:4px solid #232c3d;border-top-color:#B9F36B;border-radius:50%;animation:cl-spin .8s linear infinite}
@keyframes cl-spin{to{transform:rotate(360deg)}}`});

R({c:'loading',n:'Bouncing Dots',d:'Three dots bouncing in sequence, like a typing indicator.',l:'Easy',s:'.cl-dots',
h:`<div class="cl-dots" role="status" aria-label="Loading"><span></span><span></span><span></span></div>`,
css:`.cl-dots{display:flex;gap:8px}
.cl-dots span{width:12px;height:12px;border-radius:50%;background:#B9F36B;animation:cl-dot 1s ease-in-out infinite}
.cl-dots span:nth-child(2){animation-delay:.15s}.cl-dots span:nth-child(3){animation-delay:.3s}
@keyframes cl-dot{0%,80%,100%{transform:translateY(0);opacity:.5}40%{transform:translateY(-12px);opacity:1}}`});

R({c:'loading',n:'Skeleton Shimmer',d:'Placeholder skeleton card with a moving shimmer while content loads.',l:'Easy',s:'.cl-skeleton',
h:`<div class="cl-skeleton"><i class="cl-sk-img"></i><i></i><i style="width:60%"></i></div>`,
css:`.cl-skeleton{width:280px;padding:16px;border-radius:16px;background:#141b28}
.cl-skeleton i{display:block;height:14px;margin-top:12px;border-radius:6px;background:linear-gradient(90deg,#1e293b 25%,#2b3a52 50%,#1e293b 75%) 0 0/200% 100%;animation:cl-sk 1.3s linear infinite}
.cl-skeleton .cl-sk-img{height:140px;margin:0}
@keyframes cl-sk{to{background-position:-200% 0}}`});

R({c:'loading',n:'Page Fade-In',d:'Fades the whole page in smoothly on load, hiding layout jumps.',l:'Easy',s:'body',p:'full',
h:`<div style="padding:60px;text-align:center;color:#fff;font:700 24px system-ui">This page faded in.</div>`,
css:`body{animation:cl-pagein .8s ease both}
@keyframes cl-pagein{from{opacity:0}}`});

R({c:'loading',n:'Top Loading Bar',d:'Slim progress bar at the top that fills as the page loads.',l:'Medium',s:'.cl-toploader',p:'full',
h:`<div class="cl-toploader"></div><div style="padding:60px;text-align:center;color:#94a3b8;font:15px system-ui">Watch the top edge.</div>`,
css:`.cl-toploader{position:fixed;top:0;left:0;height:3px;width:0;background:#B9F36B;box-shadow:0 0 10px #B9F36B;z-index:99999;transition:width .4s ease,opacity .4s .3s}
@media (prefers-reduced-motion:reduce){.cl-toploader,.cl-toploader *,.cl-toploader::before,.cl-toploader::after,.cl-toploader *::before,.cl-toploader *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`var b=document.querySelector('.cl-toploader'),w=10;b.style.width=w+'%';var iv=setInterval(function(){w=Math.min(w+Math.random()*12,90);b.style.width=w+'%'},250);function done(){clearInterval(iv);b.style.width='100%';setTimeout(function(){b.style.opacity=0},400)}if(document.readyState==='complete')setTimeout(done,1200);else window.addEventListener('load',function(){setTimeout(done,600)});`});

R({c:'loading',n:'Pulse Logo Loader',d:'Your logo or initial pulsing with a glow while loading.',l:'Easy',s:'.cl-logoload',
h:`<div class="cl-logoload">C</div>`,
css:`.cl-logoload{width:70px;height:70px;border-radius:18px;display:grid;place-items:center;background:#B9F36B;color:#151719;font:900 34px system-ui;animation:cl-lp 1.4s ease-in-out infinite}
@keyframes cl-lp{0%,100%{transform:scale(1);box-shadow:0 0 0 0 rgba(185,243,107,.6)}50%{transform:scale(.92);box-shadow:0 0 0 18px rgba(185,243,107,0)}}`});

R({c:'loading',n:'Preloader Overlay',d:'Full-screen loader that fades away once the page has loaded.',l:'Medium',s:'.cl-preloader',p:'full',
h:`<div class="cl-preloader"><div></div></div><div style="padding:60px;text-align:center;color:#fff;font:700 22px system-ui">Page content</div>`,
css:`.cl-preloader{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;background:#151719;transition:opacity .5s,visibility .5s}
.cl-preloader div{width:46px;height:46px;border:4px solid #232c3d;border-top-color:#B9F36B;border-radius:50%;animation:cl-spin .8s linear infinite}
.cl-preloader.is-done{opacity:0;visibility:hidden}
@keyframes cl-spin{to{transform:rotate(360deg)}}`,
js:`var p=document.querySelector('.cl-preloader');function hide(){setTimeout(function(){p.classList.add('is-done')},800)}if(document.readyState==='complete')hide();else window.addEventListener('load',hide);`});

R({c:'loading',n:'Indeterminate Bar Loader',d:'Bar with a segment sliding back and forth for unknown wait times.',l:'Easy',s:'.cl-barload',
h:`<div class="cl-barload" role="status" aria-label="Loading"></div>`,
css:`.cl-barload{position:relative;width:240px;height:6px;border-radius:6px;background:#232c3d;overflow:hidden}
.cl-barload::after{content:"";position:absolute;top:0;left:0;width:40%;height:100%;border-radius:inherit;background:#B9F36B;animation:cl-bl 1.2s ease-in-out infinite}
@keyframes cl-bl{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}`});

R({c:'loading',n:'Staggered Section Entrance',d:'Hero elements enter one after another on page load.',l:'Easy',s:'.cl-entrance',p:'full',
h:`<section class="cl-entrance"><small>Welcome</small><h2>Everything starts here</h2><p>A clean, confident entrance for your hero.</p><a href="#">Get Started</a></section>`,
css:`.cl-entrance{padding:60px 24px;text-align:center;font-family:system-ui;color:#fff}
.cl-entrance>*{opacity:0;transform:translateY(18px);animation:cl-ent .7s ease forwards}
.cl-entrance>*:nth-child(1){animation-delay:.1s;color:#B9F36B}.cl-entrance>*:nth-child(2){animation-delay:.25s}.cl-entrance>*:nth-child(3){animation-delay:.4s;color:#94a3b8}.cl-entrance>*:nth-child(4){animation-delay:.55s}
.cl-entrance h2{font-size:34px;margin:8px 0}
.cl-entrance a{display:inline-block;margin-top:8px;padding:13px 24px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:800;text-decoration:none}
@keyframes cl-ent{to{opacity:1;transform:none}}`});
