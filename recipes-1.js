/* Codely UI Library — recipes part 1: Buttons, Images, Text & Headlines, Scroll Effects, Rows / Sections, Cards
   Recipe shape: R({c:category, n:name, d:description, l:'Easy'|'Medium'|'Advanced', s:main selector, h:html, css:css, js:js, p:'center'|'full'})
   Tokens: #B9F36B / rgba(185,243,107,x) = brand accent, #151719 = brand ink, {{IMG}} = image URL. */

/* ============ BUTTONS ============ */
R({c:'buttons',n:'Soft Bounce Button',d:'A gentle vertical bounce that gives a CTA subtle movement without distraction.',l:'Easy',s:'.cl-bounce',
h:`<a href="#" class="cl-bounce">Get Started &rarr;</a>`,
css:`.cl-bounce{display:inline-block;padding:14px 28px;background:#B9F36B;color:#151719;font-weight:700;border-radius:10px;text-decoration:none;animation:cl-bounce 2.2s ease-in-out infinite}
@keyframes cl-bounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
@media (prefers-reduced-motion:reduce){.cl-bounce{animation:none}}`});

R({c:'buttons',n:'Pulse Button',d:'A restrained scale pulse for time-sensitive calls to action.',l:'Easy',s:'.cl-pulse',
h:`<a href="#" class="cl-pulse">Claim My Spot &rarr;</a>`,
css:`.cl-pulse{display:inline-block;padding:14px 28px;background:#B9F36B;color:#151719;font-weight:700;border-radius:10px;text-decoration:none;animation:cl-pulse 1.8s ease-in-out infinite}
@keyframes cl-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
@media (prefers-reduced-motion:reduce){.cl-pulse{animation:none}}`});

R({c:'buttons',n:'Neon Glow Button',d:'A soft neon glow that intensifies on hover. Great on dark sections.',l:'Easy',s:'.cl-glow',
h:`<a href="#" class="cl-glow">Join Now</a>`,
css:`.cl-glow{display:inline-block;padding:14px 32px;background:#B9F36B;color:#151719;font-weight:700;border-radius:999px;text-decoration:none;box-shadow:0 0 12px rgba(185,243,107,.45);transition:box-shadow .3s,transform .3s}
.cl-glow:hover{box-shadow:0 0 28px rgba(185,243,107,.85),0 0 60px rgba(185,243,107,.35);transform:translateY(-2px)}
.cl-glow:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.cl-glow{transition:box-shadow .15s}.cl-glow:hover{transform:none}}`});

R({c:'buttons',n:'Shine Sweep Button',d:'A light streak sweeps across the button every few seconds to catch the eye.',l:'Easy',s:'.cl-shine',
h:`<a href="#" class="cl-shine">Buy Now &ndash; $47</a>`,
css:`.cl-shine{position:relative;overflow:hidden;display:inline-block;padding:15px 32px;background:#B9F36B;color:#151719;font-weight:700;border-radius:10px;text-decoration:none}
.cl-shine::after{content:"";position:absolute;top:0;left:-75%;width:50%;height:100%;background:linear-gradient(120deg,transparent,rgba(255,255,255,.7),transparent);transform:skewX(-20deg);animation:cl-shine 3s ease-in-out infinite}
@keyframes cl-shine{0%{left:-75%}40%,100%{left:130%}}`});

R({c:'buttons',n:'Arrow Slide Button',d:'The arrow glides forward on hover, hinting at the next step.',l:'Easy',s:'.cl-arrow',
h:`<a href="#" class="cl-arrow">Continue <span>&rarr;</span></a>`,
css:`.cl-arrow{display:inline-flex;align-items:center;gap:10px;padding:14px 26px;background:#B9F36B;color:#151719;font-weight:700;border-radius:10px;text-decoration:none}
.cl-arrow span{transition:transform .25s ease}
.cl-arrow:hover span{transform:translateX(6px)}
@media (prefers-reduced-motion:reduce){.cl-arrow,.cl-arrow *,.cl-arrow::before,.cl-arrow::after,.cl-arrow *::before,.cl-arrow *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'Gradient Border Button',d:'Transparent button with a crisp gradient outline that fills softly on hover.',l:'Easy',s:'.cl-gborder',
h:`<a href="#" class="cl-gborder">Watch the Demo</a>`,
css:`.cl-gborder{display:inline-block;padding:14px 30px;border-radius:12px;color:#fff;font-weight:600;text-decoration:none;border:2px solid transparent;background:linear-gradient(#151719,#151719) padding-box,linear-gradient(90deg,#B9F36B,#22d3ee) border-box;transition:background .3s}
.cl-gborder:hover{background:linear-gradient(#141b28,#141b28) padding-box,linear-gradient(90deg,#22d3ee,#B9F36B) border-box}
@media (prefers-reduced-motion:reduce){.cl-gborder,.cl-gborder *,.cl-gborder::before,.cl-gborder::after,.cl-gborder *::before,.cl-gborder *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'Ripple Click Button',d:'Material-style ripple spreads from where the visitor clicks.',l:'Medium',s:'.cl-ripple',
h:`<button class="cl-ripple">Click Me</button>`,
css:`.cl-ripple{position:relative;overflow:hidden;padding:14px 30px;background:#B9F36B;color:#151719;font-weight:700;border:0;border-radius:10px;cursor:pointer;font-size:16px}
.cl-ripple .cl-ripple-dot{position:absolute;border-radius:50%;background:rgba(255,255,255,.6);transform:scale(0);animation:cl-ripple .6s linear;pointer-events:none}
@keyframes cl-ripple{to{transform:scale(4);opacity:0}}`,
js:`document.querySelectorAll('.cl-ripple').forEach(function(b){b.addEventListener('click',function(e){var r=b.getBoundingClientRect(),d=Math.max(r.width,r.height),s=document.createElement('span');s.className='cl-ripple-dot';s.style.width=s.style.height=d+'px';s.style.left=(e.clientX-r.left-d/2)+'px';s.style.top=(e.clientY-r.top-d/2)+'px';b.appendChild(s);setTimeout(function(){s.remove()},600)})});`});

R({c:'buttons',n:'Attention Shake Button',d:'A short wiggle every few seconds nudges hesitant visitors.',l:'Easy',s:'.cl-shake',
h:`<a href="#" class="cl-shake">Yes, I Want This!</a>`,
css:`.cl-shake{display:inline-block;padding:14px 28px;background:#B9F36B;color:#151719;font-weight:700;border-radius:10px;text-decoration:none;animation:cl-shake 4s ease-in-out infinite}
@keyframes cl-shake{0%,86%,100%{transform:rotate(0)}88%{transform:rotate(-4deg)}90%{transform:rotate(4deg)}92%{transform:rotate(-3deg)}94%{transform:rotate(3deg)}96%{transform:rotate(0)}}
@media (prefers-reduced-motion:reduce){.cl-shake{animation:none}}`});

R({c:'buttons',n:'Outline Fill Button',d:'Outline button whose colour fills in from the left on hover.',l:'Easy',s:'.cl-fill',
h:`<a href="#" class="cl-fill">Learn More</a>`,
css:`.cl-fill{position:relative;display:inline-block;padding:14px 30px;border:2px solid #B9F36B;color:#B9F36B;font-weight:700;border-radius:10px;text-decoration:none;overflow:hidden;z-index:0;transition:color .3s}
.cl-fill::before{content:"";position:absolute;inset:0;background:#B9F36B;transform:scaleX(0);transform-origin:left;transition:transform .35s ease;z-index:-1}
.cl-fill:hover{color:#151719}.cl-fill:hover::before{transform:scaleX(1)}
@media (prefers-reduced-motion:reduce){.cl-fill,.cl-fill *,.cl-fill::before,.cl-fill::after,.cl-fill *::before,.cl-fill *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'3D Press Button',d:'Chunky tactile button that presses down when clicked.',l:'Easy',s:'.cl-press',
h:`<button class="cl-press">Add to Cart</button>`,
css:`.cl-press{padding:14px 30px;background:#B9F36B;color:#151719;font-weight:800;font-size:16px;border:0;border-radius:12px;cursor:pointer;box-shadow:0 6px 0 #5f9a00,0 10px 20px rgba(0,0,0,.35);transition:transform .1s,box-shadow .1s}
.cl-press:active{transform:translateY(5px);box-shadow:0 1px 0 #5f9a00,0 4px 10px rgba(0,0,0,.3)}
@media (prefers-reduced-motion:reduce){.cl-press,.cl-press *,.cl-press::before,.cl-press::after,.cl-press *::before,.cl-press *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'Radar Ring Button',d:'An expanding ring radiates outward like a radar ping.',l:'Medium',s:'.cl-radar',
h:`<a href="#" class="cl-radar">Register Free</a>`,
css:`.cl-radar{position:relative;display:inline-block;padding:14px 30px;background:#B9F36B;color:#151719;font-weight:700;border-radius:999px;text-decoration:none}
.cl-radar::before{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid #B9F36B;animation:cl-radar 1.8s ease-out infinite}
@keyframes cl-radar{from{transform:scale(1);opacity:.9}to{transform:scale(1.35,1.6);opacity:0}}`});

R({c:'buttons',n:'Magnetic Button',d:'The button leans toward the cursor as it approaches. Desktop only, safe on mobile.',l:'Advanced',s:'.cl-magnet',
h:`<a href="#" class="cl-magnet">Book a Call</a>`,
css:`.cl-magnet{display:inline-block;padding:16px 34px;background:#B9F36B;color:#151719;font-weight:700;border-radius:999px;text-decoration:none;transition:transform .2s ease-out,box-shadow .2s}
.cl-magnet:hover{box-shadow:0 0 0 3px rgba(185,243,107,.35)}
.cl-magnet:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.cl-magnet{transition:box-shadow .15s;transform:none!important}}`,
js:`var calm=window.matchMedia?matchMedia('(prefers-reduced-motion: reduce)'):null;
document.querySelectorAll('.cl-magnet').forEach(function(b){b.addEventListener('mousemove',function(e){if(calm&&calm.matches)return;var r=b.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;b.style.transform='translate('+x*.25+'px,'+y*.35+'px)'});b.addEventListener('mouseleave',function(){b.style.transform=''})});`});

R({c:'buttons',n:'Loading State Button',d:'Shows a spinner and "Processing..." on click so visitors do not double-submit.',l:'Medium',s:'.cl-loadbtn',
h:`<button class="cl-loadbtn"><span class="cl-loadbtn-label">Complete Order</span></button>`,
css:`.cl-loadbtn{display:inline-flex;align-items:center;gap:10px;padding:14px 30px;background:#B9F36B;color:#151719;font-weight:700;font-size:16px;border:0;border-radius:10px;cursor:pointer}
.cl-loadbtn.is-loading{opacity:.85;cursor:wait}
.cl-loadbtn.is-loading::before{content:"";width:16px;height:16px;border:2px solid #151719;border-right-color:transparent;border-radius:50%;animation:cl-spin .7s linear infinite}
@keyframes cl-spin{to{transform:rotate(360deg)}}`,
js:`document.querySelectorAll('.cl-loadbtn').forEach(function(b){b.addEventListener('click',function(){if(b.classList.contains('is-loading'))return;var l=b.querySelector('.cl-loadbtn-label'),t=l?l.textContent:'';b.classList.add('is-loading');if(l)l.textContent='Processing...';setTimeout(function(){b.classList.remove('is-loading');if(l)l.textContent=t},2500)})});`});

/* ============ IMAGES ============ */
R({c:'images',n:'Hover Zoom Frame',d:'Image zooms slightly inside a rounded frame on hover.',l:'Easy',s:'.cl-zoom',
h:`<div class="cl-zoom"><img src="{{IMG}}" alt="Product"></div>`,
css:`.cl-zoom{width:280px;max-width:100%;aspect-ratio:4/3;overflow:hidden;border-radius:16px}
.cl-zoom img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s ease}
.cl-zoom:hover img{transform:scale(1.08)}
@media (prefers-reduced-motion:reduce){.cl-zoom img{transition:filter .15s}.cl-zoom:hover img{transform:none;filter:brightness(1.08)}}`});

R({c:'images',n:'3D Tilt Image',d:'The image tilts toward the cursor for a premium product-showcase feel.',l:'Advanced',s:'.cl-tilt',
h:`<div class="cl-tilt"><img src="{{IMG}}" alt="Product"></div>`,
css:`.cl-tilt{width:280px;max-width:100%;perspective:800px}
.cl-tilt img{width:100%;display:block;border-radius:16px;transition:transform .15s ease-out;box-shadow:0 20px 40px rgba(0,0,0,.4)}
@media (prefers-reduced-motion:reduce){.cl-tilt,.cl-tilt *,.cl-tilt::before,.cl-tilt::after,.cl-tilt *::before,.cl-tilt *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-tilt').forEach(function(w){var i=w.querySelector('img');w.addEventListener('mousemove',function(e){var r=w.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;i.style.transform='rotateY('+x*16+'deg) rotateX('+(-y*16)+'deg)'});w.addEventListener('mouseleave',function(){i.style.transform=''})});`});

R({c:'images',n:'Clip Reveal on Scroll',d:'Image wipes into view from left to right when scrolled into the viewport.',l:'Medium',s:'.cl-clipreveal',
h:`<img class="cl-clipreveal" src="{{IMG}}" alt="Showcase">`,
css:`.cl-clipreveal{width:300px;max-width:100%;border-radius:14px;clip-path:inset(0 100% 0 0);transition:clip-path 1s cubic-bezier(.7,0,.2,1)}
.cl-clipreveal.is-visible{clip-path:inset(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.cl-clipreveal{clip-path:none;transition:none}}`,
js:`function show(){document.querySelectorAll('.cl-clipreveal').forEach(function(el){el.classList.add('is-visible')})}
if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)||!('IntersectionObserver' in window)){show()}else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})},{threshold:.2});document.querySelectorAll('.cl-clipreveal').forEach(function(el){io.observe(el)})}`});

R({c:'images',n:'Glow Frame Image',d:'Neon outline glow around a product photo or headshot.',l:'Easy',s:'.cl-glowframe',
h:`<img class="cl-glowframe" src="{{IMG}}" alt="Product">`,
css:`.cl-glowframe{width:260px;max-width:100%;border-radius:18px;border:2px solid #B9F36B;box-shadow:0 0 24px rgba(185,243,107,.45),inset 0 0 0 4px #151719}`});

R({c:'images',n:'Floating Product',d:'A slow, levitating float with a soft shadow for product mockups.',l:'Easy',s:'.cl-float',
h:`<div class="cl-float"><img src="{{IMG}}" alt="Product"></div>`,
css:`.cl-float{width:240px;max-width:100%;position:relative;padding-bottom:30px}
.cl-float img{width:100%;display:block;border-radius:14px;animation:cl-float 4s ease-in-out infinite}
.cl-float::after{content:"";position:absolute;left:15%;right:15%;bottom:0;height:14px;background:rgba(0,0,0,.45);border-radius:50%;filter:blur(8px);animation:cl-shadow 4s ease-in-out infinite}
@keyframes cl-float{50%{transform:translateY(-14px)}}
@keyframes cl-shadow{50%{transform:scale(.8);opacity:.6}}`});

R({c:'images',n:'Corner Ribbon Badge',d:'Diagonal "Best Seller" ribbon across the image corner.',l:'Easy',s:'.cl-ribbon',
h:`<div class="cl-ribbon"><img src="{{IMG}}" alt="Product"><span>BEST SELLER</span></div>`,
css:`.cl-ribbon{position:relative;width:280px;max-width:100%;overflow:hidden;border-radius:14px}
.cl-ribbon img{width:100%;display:block}
.cl-ribbon span{position:absolute;top:22px;right:-42px;transform:rotate(45deg);background:#B9F36B;color:#151719;font:800 12px/1 system-ui,sans-serif;letter-spacing:.08em;padding:8px 50px;box-shadow:0 4px 10px rgba(0,0,0,.3)}`});

R({c:'images',n:'Grayscale to Colour',d:'Image starts in black and white and blooms into colour on hover.',l:'Easy',s:'.cl-gray',
h:`<img class="cl-gray" src="{{IMG}}" alt="Photo">`,
css:`.cl-gray{width:280px;max-width:100%;border-radius:14px;filter:grayscale(1) brightness(.85);transition:filter .5s ease}
.cl-gray:hover{filter:grayscale(0) brightness(1)}
@media (prefers-reduced-motion:reduce){.cl-gray,.cl-gray *,.cl-gray::before,.cl-gray::after,.cl-gray *::before,.cl-gray *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'images',n:'Before / After Slider',d:'Drag the handle to compare two images. Uses a native range input, so it works on touch.',l:'Advanced',s:'.cl-ba',
h:`<div class="cl-ba"><img src="{{IMG}}" alt="After"><div class="cl-ba-before"><img src="{{IMG}}" alt="Before"></div><input type="range" min="0" max="100" value="50" aria-label="Compare"></div>`,
css:`.cl-ba{position:relative;width:320px;max-width:100%;aspect-ratio:4/3;border-radius:14px;overflow:hidden;--pos:50%}
.cl-ba img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.cl-ba-before{position:absolute;inset:0;clip-path:inset(0 calc(100% - var(--pos)) 0 0)}
.cl-ba-before img{filter:grayscale(1) contrast(.9)}
.cl-ba::after{content:"";position:absolute;top:0;bottom:0;left:var(--pos);width:3px;background:#B9F36B;transform:translateX(-50%);pointer-events:none}
.cl-ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;margin:0}`,
js:`document.querySelectorAll('.cl-ba').forEach(function(w){var r=w.querySelector('input');r.addEventListener('input',function(){w.style.setProperty('--pos',r.value+'%')})});`});

R({c:'images',n:'Polaroid Stack',d:'Slightly rotated polaroid frame that straightens on hover.',l:'Easy',s:'.cl-polaroid',
h:`<figure class="cl-polaroid"><img src="{{IMG}}" alt="Memory"><figcaption>Day 1 results</figcaption></figure>`,
css:`.cl-polaroid{margin:0;width:230px;background:#fff;padding:12px 12px 16px;border-radius:4px;box-shadow:0 14px 30px rgba(0,0,0,.4);transform:rotate(-4deg);transition:transform .35s}
.cl-polaroid:hover{transform:rotate(0) scale(1.04)}
.cl-polaroid img{width:100%;display:block}
.cl-polaroid figcaption{font:500 15px/1.2 'Comic Sans MS',cursive;color:#333;text-align:center;margin-top:10px}
@media (prefers-reduced-motion:reduce){.cl-polaroid,.cl-polaroid *,.cl-polaroid::before,.cl-polaroid::after,.cl-polaroid *::before,.cl-polaroid *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'images',n:'Caption Slide-Up Overlay',d:'A caption panel slides up over the image on hover.',l:'Easy',s:'.cl-caption',
h:`<div class="cl-caption"><img src="{{IMG}}" alt="Course"><div><strong>Module 1</strong><p>Foundations in 30 minutes</p></div></div>`,
css:`.cl-caption{position:relative;width:280px;max-width:100%;overflow:hidden;border-radius:14px;font-family:system-ui,sans-serif}
.cl-caption img{width:100%;display:block}
.cl-caption div{position:absolute;left:0;right:0;bottom:0;padding:16px;background:linear-gradient(transparent,rgba(11,15,23,.95));color:#fff;transform:translateY(100%);transition:transform .35s ease}
.cl-caption p{margin:4px 0 0;font-size:14px;opacity:.8}
.cl-caption:hover div{transform:none}
@media (prefers-reduced-motion:reduce){.cl-caption,.cl-caption *,.cl-caption::before,.cl-caption::after,.cl-caption *::before,.cl-caption *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'images',n:'Ken Burns Pan',d:'A slow cinematic zoom-and-pan for hero images.',l:'Easy',s:'.cl-kenburns',
h:`<div class="cl-kenburns"><img src="{{IMG}}" alt="Hero"></div>`,
css:`.cl-kenburns{width:320px;max-width:100%;aspect-ratio:16/9;overflow:hidden;border-radius:14px}
.cl-kenburns img{width:100%;height:100%;object-fit:cover;animation:cl-kb 14s ease-in-out infinite alternate}
@keyframes cl-kb{from{transform:scale(1) translate(0,0)}to{transform:scale(1.18) translate(-4%,-3%)}}`});

/* ============ TEXT & HEADLINES ============ */
R({c:'text',n:'Gradient Headline',d:'Bold headline filled with a two-tone gradient.',l:'Easy',s:'.cl-gradtext',
h:`<h2 class="cl-gradtext">Launch Your Offer Faster</h2>`,
css:`.cl-gradtext{font:800 clamp(28px,5vw,48px)/1.1 system-ui,sans-serif;background:linear-gradient(90deg,#B9F36B,#22d3ee);-webkit-background-clip:text;background-clip:text;color:transparent;margin:0}`});

R({c:'text',n:'Marker Highlight',d:'A highlighter swipe draws behind key words.',l:'Easy',s:'.cl-marker',
h:`<h2 class="cl-headline">Get results in <span class="cl-marker">7 days</span>, not 7 months</h2>`,
css:`.cl-headline{font:800 32px/1.25 system-ui,sans-serif;color:#fff;margin:0;text-align:center}
.cl-marker{background:linear-gradient(transparent 55%,rgba(185,243,107,.55) 55%) no-repeat;background-size:0 100%;animation:cl-marker 1.2s .3s ease forwards}
@keyframes cl-marker{to{background-size:100% 100%}}`});

R({c:'text',n:'Typewriter Headline',d:'Types out the headline one letter at a time with a blinking caret.',l:'Medium',s:'.cl-typewriter',
h:`<h2 class="cl-typewriter" data-text="Your funnel, finally finished." aria-label="Your funnel, finally finished.">Your funnel, finally finished.</h2>`,
css:`.cl-typewriter{font:800 32px/1.2 system-ui,sans-serif;color:#fff;margin:0;min-height:1.2em}
.cl-typewriter::after{content:"|";color:#B9F36B;animation:cl-caret 1s steps(1) infinite;margin-left:2px}
@keyframes cl-caret{50%{opacity:0}}`,
js:`document.querySelectorAll('.cl-typewriter').forEach(function(el){var t=el.getAttribute('data-text')||el.textContent,i=0;if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){el.textContent=t;return}el.textContent='';(function step(){if(i<=t.length){el.textContent=t.slice(0,i++);setTimeout(step,70)}})()});`});

R({c:'text',n:'Rotating Words',d:'Cycles through a list of words inside your headline.',l:'Medium',s:'.cl-rotate',
h:`<h2 class="cl-rotate-h">Built for <span class="cl-rotate" data-words="coaches,creators,agencies,course sellers">coaches</span></h2>`,
css:`.cl-rotate-h{font:800 32px/1.2 system-ui,sans-serif;color:#fff;margin:0}
.cl-rotate{color:#B9F36B;display:inline-block;transition:opacity .3s,transform .3s}
.cl-rotate.is-out{opacity:0;transform:translateY(-10px)}
@media (prefers-reduced-motion:reduce){.cl-rotate,.cl-rotate *,.cl-rotate::before,.cl-rotate::after,.cl-rotate *::before,.cl-rotate *::after,.cl-rotate-h,.cl-rotate-h *,.cl-rotate-h::before,.cl-rotate-h::after,.cl-rotate-h *::before,.cl-rotate-h *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-rotate').forEach(function(el){var w=(el.getAttribute('data-words')||'').split(','),i=0;if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;setInterval(function(){el.classList.add('is-out');setTimeout(function(){i=(i+1)%w.length;el.textContent=w[i];el.classList.remove('is-out')},300)},2200)});`});

R({c:'text',n:'Glitch Text',d:'A short techy glitch flicker on a headline.',l:'Medium',s:'.cl-glitch',
h:`<h2 class="cl-glitch" data-text="SYSTEM UPGRADE">SYSTEM UPGRADE</h2>`,
css:`.cl-glitch{position:relative;font:900 40px/1 system-ui,sans-serif;color:#fff;margin:0;letter-spacing:.04em}
.cl-glitch::before,.cl-glitch::after{content:attr(data-text);position:absolute;inset:0;overflow:hidden}
.cl-glitch::before{color:#B9F36B;animation:cl-gl1 2.5s infinite linear alternate-reverse;clip-path:inset(0 0 60% 0)}
.cl-glitch::after{color:#22d3ee;animation:cl-gl2 3s infinite linear alternate-reverse;clip-path:inset(55% 0 0 0)}
@keyframes cl-gl1{0%,90%{transform:none}92%{transform:translate(-3px,-1px)}96%{transform:translate(3px,1px)}}
@keyframes cl-gl2{0%,88%{transform:none}91%{transform:translate(3px,1px)}95%{transform:translate(-3px,0)}}`});

R({c:'text',n:'Letter Fade-Up',d:'Each letter fades and rises in sequence when the page loads.',l:'Medium',s:'.cl-letters',
h:`<h2 class="cl-letters">Welcome Aboard</h2>`,
css:`.cl-letters{font:800 38px/1.2 system-ui,sans-serif;color:#fff;margin:0}
.cl-letters span{display:inline-block;opacity:0;transform:translateY(14px);animation:cl-lt .5s ease forwards}
@keyframes cl-lt{to{opacity:1;transform:none}}`,
js:`document.querySelectorAll('.cl-letters').forEach(function(el){var t=el.textContent;el.textContent='';t.split('').forEach(function(ch,i){var s=document.createElement('span');s.textContent=ch===' '?'\\u00a0':ch;s.style.animationDelay=(i*0.04)+'s';el.appendChild(s)})});`});

R({c:'text',n:'Animated Link Underline',d:'Underline grows from left to right on hover.',l:'Easy',s:'.cl-uline',
h:`<a href="#" class="cl-uline">Read the full story</a>`,
css:`.cl-uline{color:#fff;font:600 18px system-ui,sans-serif;text-decoration:none;background:linear-gradient(#B9F36B,#B9F36B) left bottom/0 2px no-repeat;padding-bottom:3px;transition:background-size .3s}
.cl-uline:hover{background-size:100% 2px}
@media (prefers-reduced-motion:reduce){.cl-uline,.cl-uline *,.cl-uline::before,.cl-uline::after,.cl-uline *::before,.cl-uline *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'text',n:'Neon Flicker Text',d:'Retro neon sign glow with an occasional flicker.',l:'Easy',s:'.cl-neon',
h:`<h2 class="cl-neon">OPEN NOW</h2>`,
css:`.cl-neon{font:800 44px/1 system-ui,sans-serif;color:#eaffc7;margin:0;text-shadow:0 0 6px #B9F36B,0 0 18px #B9F36B,0 0 40px #B9F36B;animation:cl-flick 4s infinite}
@keyframes cl-flick{0%,19%,23%,60%,64%,100%{opacity:1}20%,22%,61%,63%{opacity:.35}}`});

R({c:'text',n:'Price Strikethrough',d:'Old price crossed out next to the new price for clear savings.',l:'Easy',s:'.cl-price',
h:`<p class="cl-price"><s>$197</s> <strong>$47</strong> <em>Save 76%</em></p>`,
css:`.cl-price{font:700 22px system-ui,sans-serif;color:#fff;display:flex;align-items:center;gap:12px;margin:0}
.cl-price s{color:#8b93a7;text-decoration-color:#ff4d6d;text-decoration-thickness:2px}
.cl-price strong{font-size:40px;color:#B9F36B}
.cl-price em{font-style:normal;font-size:13px;background:rgba(185,243,107,.15);color:#B9F36B;padding:5px 10px;border-radius:999px}`});

R({c:'text',n:'Outlined Stroke Text',d:'Large hollow outline lettering for modern section titles.',l:'Easy',s:'.cl-stroke',
h:`<h2 class="cl-stroke">BUILD <span>BOLD</span></h2>`,
css:`.cl-stroke{font:900 56px/1 system-ui,sans-serif;color:transparent;-webkit-text-stroke:2px #fff;margin:0}
.cl-stroke span{color:#B9F36B;-webkit-text-stroke:0}`});

R({c:'text',n:'Number Count-Up',d:'Animates a number counting up from zero. Great for stats.',l:'Medium',s:'.cl-count',
h:`<div class="cl-countwrap"><span class="cl-count" data-to="12500">0</span>+<small>happy students</small></div>`,
css:`.cl-countwrap{font:800 48px/1 system-ui,sans-serif;color:#B9F36B;text-align:center}
.cl-countwrap small{display:block;font-size:15px;font-weight:500;color:#cbd5e1;margin-top:8px}
@media (prefers-reduced-motion:reduce){.cl-count,.cl-count *,.cl-count::before,.cl-count::after,.cl-count *::before,.cl-count *::after,.cl-countwrap,.cl-countwrap *,.cl-countwrap::before,.cl-countwrap::after,.cl-countwrap *::before,.cl-countwrap *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-count').forEach(function(el){var to=+el.getAttribute('data-to')||0,start=null;if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){el.textContent=to.toLocaleString();return}function f(t){if(!start)start=t;var p=Math.min((t-start)/1800,1);el.textContent=Math.floor(to*(1-Math.pow(1-p,3))).toLocaleString();if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)});`});

R({c:'text',n:'Shimmer Text',d:'A light sheen moves across the headline.',l:'Easy',s:'.cl-shimmer',
h:`<h2 class="cl-shimmer">Limited Time Bonus</h2>`,
css:`.cl-shimmer{font:800 40px/1.1 system-ui,sans-serif;margin:0;background:linear-gradient(90deg,#B9F36B 0%,#fff 50%,#B9F36B 100%) 0 0/200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:cl-shim 3s linear infinite}
@keyframes cl-shim{to{background-position:-200% 0}}`});

R({c:'text',n:'Eyebrow Pill + Headline',d:'Small pill label above a headline to frame the offer.',l:'Easy',s:'.cl-eyebrow',
h:`<div class="cl-eyebrow"><span>New for 2026</span><h2>The 5-Day Funnel Sprint</h2></div>`,
css:`.cl-eyebrow{text-align:center;font-family:system-ui,sans-serif}
.cl-eyebrow span{display:inline-block;padding:6px 14px;border:1px solid rgba(185,243,107,.5);background:rgba(185,243,107,.1);color:#B9F36B;border-radius:999px;font-size:13px;font-weight:600}
.cl-eyebrow h2{color:#fff;font-size:36px;margin:14px 0 0;line-height:1.15}`});

/* ============ SCROLL EFFECTS ============ */
var CL_SPACER='<p class="cl-hint">Scroll down &darr;</p><div style="height:70vh"></div>';
var CL_SPACER_CSS='.cl-hint{color:#8b93a7;font:14px system-ui;text-align:center;margin:20px 0}';

R({c:'scroll',n:'Fade Up on Scroll',d:'Elements fade and rise in as they enter the viewport. Uses IntersectionObserver, no library.',l:'Easy',s:'.cl-reveal',p:'full',
h:CL_SPACER+`<div class="cl-reveal" style="margin:0 auto 60px;max-width:420px;padding:28px;border-radius:16px;background:#141b28;color:#fff;font-family:system-ui">I faded in as you scrolled.</div>`,
css:CL_SPACER_CSS+`
.cl-reveal{opacity:0;transform:translateY(30px);transition:opacity .7s ease,transform .7s ease}
.cl-reveal.is-visible{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.cl-reveal{opacity:1;transform:none}}`,
js:`var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})},{threshold:.15});document.querySelectorAll('.cl-reveal').forEach(function(el){io.observe(el)});`});

R({c:'scroll',n:'Slide In From Sides',d:'Alternating elements slide in from left and right.',l:'Easy',s:'.cl-slidein',p:'full',
h:CL_SPACER+`<div class="cl-slidein cl-left">Benefit one slides from the left</div><div class="cl-slidein cl-right">Benefit two slides from the right</div><div style="height:40px"></div>`,
css:CL_SPACER_CSS+`
.cl-slidein{max-width:420px;margin:16px auto;padding:22px;border-radius:14px;background:#141b28;color:#fff;font-family:system-ui;opacity:0;transition:all .8s ease}
.cl-left{transform:translateX(-60px)}.cl-right{transform:translateX(60px)}
.cl-slidein.is-visible{opacity:1;transform:none}
@media(max-width:480px){.cl-left,.cl-right{transform:translateY(24px)}.cl-slidein{max-width:100%;box-sizing:border-box}}
@media (prefers-reduced-motion:reduce){.cl-slidein,.cl-slidein *,.cl-slidein::before,.cl-slidein::after,.cl-slidein *::before,.cl-slidein *::after,.cl-hint,.cl-hint *,.cl-hint::before,.cl-hint::after,.cl-hint *::before,.cl-hint *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})},{threshold:.2});document.querySelectorAll('.cl-slidein').forEach(function(el){io.observe(el)});`});

R({c:'scroll',n:'Staggered List Reveal',d:'Child items appear one after another as the group scrolls in.',l:'Medium',s:'.cl-stagger',p:'full',
h:CL_SPACER+`<ul class="cl-stagger"><li>&check; Lifetime access</li><li>&check; Private community</li><li>&check; Weekly live calls</li><li>&check; 30-day guarantee</li></ul>`,
css:CL_SPACER_CSS+`
.cl-stagger{list-style:none;max-width:360px;margin:0 auto 60px;padding:0;font:600 17px system-ui;color:#fff}
.cl-stagger li{padding:14px 18px;margin:8px 0;background:#141b28;border-radius:10px;opacity:0;transform:translateY(16px);transition:all .5s ease}
.cl-stagger.is-visible li{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.cl-stagger,.cl-stagger *,.cl-stagger::before,.cl-stagger::after,.cl-stagger *::before,.cl-stagger *::after,.cl-hint,.cl-hint *,.cl-hint::before,.cl-hint::after,.cl-hint *::before,.cl-hint *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){[].forEach.call(e.target.children,function(li,i){li.style.transitionDelay=(i*0.12)+'s'});e.target.classList.add('is-visible');io.unobserve(e.target)}})},{threshold:.2});document.querySelectorAll('.cl-stagger').forEach(function(el){io.observe(el)});`});

R({c:'scroll',n:'Reading Progress Bar',d:'A thin bar at the top of the page fills as the visitor scrolls.',l:'Easy',s:'.cl-progress',p:'full',
h:`<div class="cl-progress"></div><div style="padding:30px;color:#cbd5e1;font:16px/1.7 system-ui">`+'<p>Scroll this long sales letter and watch the bar at the top fill up.</p>'.repeat(14)+`</div>`,
css:`.cl-progress{position:fixed;top:0;left:0;height:4px;width:0;background:#B9F36B;z-index:9999;box-shadow:0 0 10px rgba(185,243,107,.6)}`,
js:`var bar=document.querySelector('.cl-progress');function upd(){var h=document.documentElement,max=h.scrollHeight-h.clientHeight;bar.style.width=(max>0?h.scrollTop/max*100:0)+'%'}window.addEventListener('scroll',upd,{passive:true});upd();`});

R({c:'scroll',n:'Zoom In on Scroll',d:'Element scales up from 85% as it enters view.',l:'Easy',s:'.cl-zoomin',p:'full',
h:CL_SPACER+`<div class="cl-zoomin">Big reveal</div><div style="height:40px"></div>`,
css:CL_SPACER_CSS+`
.cl-zoomin{max-width:420px;margin:0 auto;padding:40px;text-align:center;border-radius:18px;background:#B9F36B;color:#151719;font:800 28px system-ui;opacity:0;transform:scale(.85);transition:all .8s cubic-bezier(.2,.8,.2,1)}
.cl-zoomin.is-visible{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.cl-zoomin,.cl-zoomin *,.cl-zoomin::before,.cl-zoomin::after,.cl-zoomin *::before,.cl-zoomin *::after,.cl-hint,.cl-hint *,.cl-hint::before,.cl-hint::after,.cl-hint *::before,.cl-hint *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}})},{threshold:.3});document.querySelectorAll('.cl-zoomin').forEach(function(el){io.observe(el)});`});

R({c:'scroll',n:'Back to Top Button',d:'Floating button appears after scrolling and smoothly returns to the top.',l:'Easy',s:'.cl-totop',p:'full',
h:`<div style="height:180vh;padding:30px;color:#cbd5e1;font:16px system-ui">Scroll down, the button appears bottom-right.</div><button class="cl-totop" aria-label="Back to top">&uarr;</button>`,
css:`.cl-totop{position:fixed;right:20px;bottom:20px;width:48px;height:48px;border-radius:50%;border:0;background:#B9F36B;color:#151719;font-size:22px;font-weight:800;cursor:pointer;opacity:0;pointer-events:none;transform:translateY(10px);transition:all .3s;box-shadow:0 8px 20px rgba(0,0,0,.35);z-index:999}
.cl-totop.is-shown{opacity:1;pointer-events:auto;transform:none}
@media (prefers-reduced-motion:reduce){.cl-totop,.cl-totop *,.cl-totop::before,.cl-totop::after,.cl-totop *::before,.cl-totop *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`var b=document.querySelector('.cl-totop');window.addEventListener('scroll',function(){b.classList.toggle('is-shown',window.scrollY>300)},{passive:true});b.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});`});

R({c:'scroll',n:'Parallax Layer',d:'Background layer moves slower than the page for depth.',l:'Medium',s:'.cl-parallax',p:'full',
h:`<div style="height:30vh"></div><section class="cl-parallax"><div class="cl-parallax-bg"></div><h2>Depth that feels premium</h2></section><div style="height:80vh"></div>`,
css:`.cl-parallax{position:relative;height:320px;overflow:hidden;display:grid;place-items:center;color:#fff;font-family:system-ui}
.cl-parallax h2{position:relative;font-size:30px;margin:0}
.cl-parallax-bg{position:absolute;inset:-30% 0;background:radial-gradient(circle at 30% 40%,rgba(185,243,107,.35),transparent 40%),radial-gradient(circle at 70% 60%,rgba(34,211,238,.3),transparent 45%),#151719;will-change:transform}`,
js:`var secs=document.querySelectorAll('.cl-parallax');function upd(){secs.forEach(function(s){var r=s.getBoundingClientRect(),bg=s.querySelector('.cl-parallax-bg');if(bg)bg.style.transform='translateY('+(r.top*-0.3)+'px)'})}window.addEventListener('scroll',upd,{passive:true});upd();`});

R({c:'scroll',n:'Hide-on-Scroll Header',d:'Header slides away when scrolling down and returns when scrolling up.',l:'Medium',s:'.cl-smarthead',p:'full',
h:`<header class="cl-smarthead">YourBrand</header><div style="height:200vh;padding:90px 30px;color:#cbd5e1;font:16px system-ui">Scroll down, then up a little.</div>`,
css:`.cl-smarthead{position:fixed;top:0;left:0;right:0;padding:18px 24px;background:rgba(11,15,23,.9);backdrop-filter:blur(8px);color:#B9F36B;font:800 18px system-ui;transition:transform .3s;z-index:999}
.cl-smarthead.is-hidden{transform:translateY(-100%)}
@media (prefers-reduced-motion:reduce){.cl-smarthead,.cl-smarthead *,.cl-smarthead::before,.cl-smarthead::after,.cl-smarthead *::before,.cl-smarthead *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`var h=document.querySelector('.cl-smarthead'),last=0;window.addEventListener('scroll',function(){var y=window.scrollY;h.classList.toggle('is-hidden',y>last&&y>80);last=y},{passive:true});`});

R({c:'scroll',n:'Count-Up When Visible',d:'Stats count up only when they scroll into view.',l:'Medium',s:'.cl-statcount',p:'full',
h:CL_SPACER+`<div class="cl-stats"><div><b class="cl-statcount" data-to="250">0</b><span>Templates</span></div><div><b class="cl-statcount" data-to="9800">0</b><span>Members</span></div><div><b class="cl-statcount" data-to="98">0</b><span>% satisfied</span></div></div>`,
css:CL_SPACER_CSS+`
.cl-stats{display:flex;justify-content:center;gap:36px;flex-wrap:wrap;font-family:system-ui;text-align:center;margin-bottom:60px}
.cl-stats b{display:block;font-size:40px;color:#B9F36B}.cl-stats span{color:#cbd5e1;font-size:14px}
@media (prefers-reduced-motion:reduce){.cl-statcount,.cl-statcount *,.cl-statcount::before,.cl-statcount::after,.cl-statcount *::before,.cl-statcount *::after,.cl-hint,.cl-hint *,.cl-hint::before,.cl-hint::after,.cl-hint *::before,.cl-hint *::after,.cl-stats,.cl-stats *,.cl-stats::before,.cl-stats::after,.cl-stats *::before,.cl-stats *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`function run(el){var to=+el.getAttribute('data-to'),s=null;if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){el.textContent=to.toLocaleString();return}function f(t){if(!s)s=t;var p=Math.min((t-s)/1500,1);el.textContent=Math.round(to*p).toLocaleString();if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){run(e.target);io.unobserve(e.target)}})},{threshold:.5});document.querySelectorAll('.cl-statcount').forEach(function(el){io.observe(el)});`});

/* ============ ROWS / SECTIONS ============ */
R({c:'rows',n:'Wave Bottom Section',d:'Section with a smooth SVG wave along the bottom edge.',l:'Easy',s:'.cl-wave',p:'full',
h:`<section class="cl-wave"><h2>Stop guessing. Start converting.</h2><svg viewBox="0 0 1440 120" preserveAspectRatio="none"><path d="M0,64 C240,120 480,0 720,48 C960,96 1200,20 1440,64 L1440,120 L0,120 Z"/></svg></section>`,
css:`.cl-wave{position:relative;padding:70px 24px 110px;background:#B9F36B;color:#151719;text-align:center;font-family:system-ui}
.cl-wave h2{margin:0;font-size:30px}
.cl-wave svg{position:absolute;left:0;bottom:-1px;width:100%;height:80px;fill:#151719}`});

R({c:'rows',n:'Angled Section',d:'Diagonal top and bottom edges for dynamic section transitions.',l:'Easy',s:'.cl-angle',p:'full',
h:`<div style="height:30px"></div><section class="cl-angle"><h2>What you get inside</h2><p>Everything you need to launch in one weekend.</p></section>`,
css:`.cl-angle{padding:90px 24px;background:linear-gradient(135deg,#141b28,#1d2a12);color:#fff;text-align:center;font-family:system-ui;clip-path:polygon(0 8%,100% 0,100% 92%,0 100%)}
.cl-angle h2{margin:0 0 8px;font-size:30px;color:#B9F36B}.cl-angle p{margin:0;color:#cbd5e1}`});

R({c:'rows',n:'Two-Column Hero',d:'Headline, sub-copy and CTA on the left, image on the right. Stacks on mobile.',l:'Medium',s:'.cl-hero',p:'full',
h:`<section class="cl-hero"><div><span class="cl-hero-tag">Free Training</span><h1>Build a funnel that sells while you sleep</h1><p>A step-by-step system to launch your first offer in 14 days.</p><a href="#">Watch Now &rarr;</a></div><img src="{{IMG}}" alt="Preview"></section>`,
css:`.cl-hero{display:grid;grid-template-columns:1.1fr 1fr;gap:40px;align-items:center;padding:50px 28px;max-width:1100px;margin:0 auto;font-family:system-ui;color:#fff}
.cl-hero-tag{color:#B9F36B;font-weight:700;font-size:14px}
.cl-hero h1{font-size:clamp(28px,4vw,46px);line-height:1.1;margin:10px 0 14px}
.cl-hero p{color:#cbd5e1;font-size:17px;margin:0 0 22px}
.cl-hero a{display:inline-block;background:#B9F36B;color:#151719;padding:14px 26px;border-radius:10px;font-weight:700;text-decoration:none}
.cl-hero img{width:100%;border-radius:18px}
@media (max-width:760px){.cl-hero{grid-template-columns:1fr;text-align:center}}`});

R({c:'rows',n:'Feature Grid',d:'Responsive three-column grid of features that collapses on mobile.',l:'Easy',s:'.cl-fgrid',p:'full',
h:`<section class="cl-fgrid"><div><b>&#9889;</b><h3>Fast setup</h3><p>Copy, paste, publish.</p></div><div><b>&#128241;</b><h3>Mobile ready</h3><p>Looks sharp on every screen.</p></div><div><b>&#128274;</b><h3>Safe code</h3><p>No external dependencies.</p></div></section>`,
css:`.cl-fgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:18px;padding:30px 24px;max-width:960px;margin:0 auto;font-family:system-ui}
.cl-fgrid>div{background:#141b28;border:1px solid #232c3d;border-radius:16px;padding:24px;color:#fff}
.cl-fgrid b{font-size:26px}.cl-fgrid h3{margin:10px 0 6px}.cl-fgrid p{margin:0;color:#94a3b8}`});

R({c:'rows',n:'FAQ Accordion',d:'Accessible FAQ built on native details/summary with a smooth chevron.',l:'Easy',s:'.cl-faq',p:'full',
h:`<div class="cl-faq"><details open><summary>How long do I have access?</summary><p>Forever. Pay once and get every future update.</p></details><details><summary>Is there a refund policy?</summary><p>Yes, a full 30-day money-back guarantee.</p></details><details><summary>Do I need coding skills?</summary><p>No. Every snippet is copy and paste.</p></details></div>`,
css:`.cl-faq{max-width:640px;margin:30px auto;padding:0 20px;font-family:system-ui}
.cl-faq details{background:#141b28;border:1px solid #232c3d;border-radius:12px;margin-bottom:10px;padding:0 18px}
.cl-faq summary{cursor:pointer;list-style:none;padding:18px 0;font-weight:700;color:#fff;display:flex;justify-content:space-between}
.cl-faq summary::-webkit-details-marker{display:none}
.cl-faq summary::after{content:"+";color:#B9F36B;font-size:22px;line-height:1;transition:transform .25s}
.cl-faq details[open] summary::after{transform:rotate(45deg)}
.cl-faq p{color:#94a3b8;margin:0 0 18px}
@media (prefers-reduced-motion:reduce){.cl-faq,.cl-faq *,.cl-faq::before,.cl-faq::after,.cl-faq *::before,.cl-faq *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'rows',n:'Logo Marquee Strip',d:'Infinite scrolling strip of client or "as seen on" logos.',l:'Medium',s:'.cl-marquee',p:'full',
h:`<div class="cl-marquee"><div class="cl-marquee-track"><span>ACME</span><span>NOVA</span><span>PIXEL</span><span>ORBIT</span><span>VERTEX</span><span>ACME</span><span>NOVA</span><span>PIXEL</span><span>ORBIT</span><span>VERTEX</span></div></div>`,
css:`.cl-marquee{overflow:hidden;padding:30px 0;mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 15%,#000 85%,transparent)}
.cl-marquee-track{display:flex;gap:60px;width:max-content;animation:cl-mq 18s linear infinite}
.cl-marquee span{font:800 24px system-ui;color:#64748b;letter-spacing:.1em}
@keyframes cl-mq{to{transform:translateX(-50%)}}`});

R({c:'rows',n:'Stats Band',d:'Full-width band showing three key numbers.',l:'Easy',s:'.cl-statband',p:'full',
h:`<section class="cl-statband"><div><b>12k+</b><span>Students</span></div><div><b>4.9/5</b><span>Avg. rating</span></div><div><b>150+</b><span>Lessons</span></div></section>`,
css:`.cl-statband{display:flex;justify-content:space-around;flex-wrap:wrap;gap:20px;padding:40px 20px;background:#B9F36B;color:#151719;font-family:system-ui;text-align:center}
.cl-statband b{display:block;font-size:36px;font-weight:900}.cl-statband span{font-weight:600;opacity:.75}`});

R({c:'rows',n:'Split Image + Text',d:'Image on one side, benefit list on the other, with a reverse option.',l:'Easy',s:'.cl-split',p:'full',
h:`<section class="cl-split"><img src="{{IMG}}" alt="Inside the program"><div><h2>Inside the program</h2><ul><li>Plug-and-play templates</li><li>Swipe files and scripts</li><li>Live Q&amp;A every week</li></ul></div></section>`,
css:`.cl-split{display:flex;gap:36px;align-items:center;padding:40px 24px;max-width:980px;margin:0 auto;font-family:system-ui;color:#fff}
.cl-split img{width:45%;border-radius:16px}.cl-split h2{margin:0 0 14px;font-size:30px}
.cl-split ul{padding:0;list-style:none;margin:0}.cl-split li{padding:8px 0 8px 28px;position:relative;color:#cbd5e1}
.cl-split li::before{content:"\\2713";position:absolute;left:0;color:#B9F36B;font-weight:800}
.cl-split.is-reverse{flex-direction:row-reverse}
@media (max-width:700px){.cl-split{flex-direction:column}.cl-split img{width:100%}}`});

R({c:'rows',n:'Glow Spotlight Section',d:'Dark section with a soft accent glow behind the headline.',l:'Easy',s:'.cl-glowsec',p:'full',
h:`<section class="cl-glowsec"><h2>Ready when you are</h2><p>Join hundreds of creators shipping faster.</p></section>`,
css:`.cl-glowsec{position:relative;padding:90px 24px;text-align:center;color:#fff;font-family:system-ui;background:#151719;overflow:hidden}
.cl-glowsec::before{content:"";position:absolute;left:50%;top:50%;width:520px;height:320px;transform:translate(-50%,-50%);background:radial-gradient(closest-side,rgba(185,243,107,.35),transparent);filter:blur(20px)}
.cl-glowsec h2,.cl-glowsec p{position:relative;margin:0}.cl-glowsec h2{font-size:34px;margin-bottom:8px}.cl-glowsec p{color:#cbd5e1}`});

/* ============ CARDS ============ */
R({c:'cards',n:'Lift Feature Card',d:'Card lifts with a deeper shadow and accent border on hover.',l:'Easy',s:'.cl-liftcard',
h:`<div class="cl-liftcard"><div class="cl-liftcard-ic">&#9733;</div><h3>Done-for-you templates</h3><p>Launch in hours, not weeks.</p></div>`,
css:`.cl-liftcard{width:280px;padding:26px;border-radius:18px;background:#141b28;border:1px solid #232c3d;color:#fff;font-family:system-ui;transition:transform .3s,box-shadow .3s,border-color .3s}
.cl-liftcard:hover{transform:translateY(-8px);border-color:#B9F36B;box-shadow:0 20px 40px rgba(0,0,0,.45)}
.cl-liftcard-ic{width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:rgba(185,243,107,.12);color:#B9F36B;font-size:20px}
.cl-liftcard h3{margin:16px 0 6px}.cl-liftcard p{margin:0;color:#94a3b8}
@media (prefers-reduced-motion:reduce){.cl-liftcard,.cl-liftcard *,.cl-liftcard::before,.cl-liftcard::after,.cl-liftcard *::before,.cl-liftcard *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'cards',n:'Highlighted Pricing Card',d:'Pricing card with a "Most Popular" tag, feature list and CTA.',l:'Medium',s:'.cl-pricecard',
h:`<div class="cl-pricecard"><span class="cl-pricecard-tag">Most Popular</span><h3>Pro</h3><p class="cl-pricecard-amt">$49<small>/mo</small></p><ul><li>Unlimited funnels</li><li>All templates</li><li>Priority support</li></ul><a href="#">Start Pro</a></div>`,
css:`.cl-pricecard{position:relative;width:280px;padding:30px 26px;border-radius:20px;background:#141b28;border:2px solid #B9F36B;color:#fff;font-family:system-ui;box-shadow:0 0 40px rgba(185,243,107,.15)}
.cl-pricecard-tag{position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:#B9F36B;color:#151719;font-size:12px;font-weight:800;padding:5px 12px;border-radius:999px}
.cl-pricecard h3{margin:0;color:#94a3b8;font-size:16px}
.cl-pricecard-amt{font-size:44px;font-weight:900;margin:8px 0 16px}.cl-pricecard-amt small{font-size:15px;color:#94a3b8}
.cl-pricecard ul{list-style:none;padding:0;margin:0 0 22px}.cl-pricecard li{padding:7px 0;border-bottom:1px solid #232c3d}
.cl-pricecard li::before{content:"\\2713  ";color:#B9F36B}
.cl-pricecard a{display:block;text-align:center;background:#B9F36B;color:#151719;padding:13px;border-radius:10px;font-weight:800;text-decoration:none}`});

R({c:'cards',n:'Testimonial Card',d:'Quote card with star rating, quote and author line. Replace with your real reviews.',l:'Easy',s:'.cl-testi',
h:`<figure class="cl-testi"><div class="cl-testi-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><blockquote>"Your customer's words go here. Keep it short and specific about the result."</blockquote><figcaption><span>AB</span><div><b>Customer Name</b><small>Role, Company</small></div></figcaption></figure>`,
css:`.cl-testi{margin:0;width:320px;padding:24px;border-radius:18px;background:#141b28;border:1px solid #232c3d;font-family:system-ui;color:#fff}
.cl-testi-stars{color:#facc15;letter-spacing:2px}
.cl-testi blockquote{margin:12px 0 18px;color:#cbd5e1;line-height:1.55}
.cl-testi figcaption{display:flex;gap:12px;align-items:center}
.cl-testi figcaption span{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;background:#B9F36B;color:#151719;font-weight:800}
.cl-testi small{display:block;color:#94a3b8}`});

R({c:'cards',n:'Glassmorphism Card',d:'Frosted glass card that sits beautifully on colourful backgrounds.',l:'Easy',s:'.cl-glass',
h:`<div class="cl-glassbg"><div class="cl-glass"><h3>Members Area</h3><p>Everything in one beautiful place.</p></div></div>`,
css:`.cl-glassbg{padding:40px;border-radius:20px;background:radial-gradient(circle at 20% 30%,#B9F36B,transparent 40%),radial-gradient(circle at 80% 70%,#22d3ee,transparent 40%),#151719}
.cl-glass{width:260px;padding:26px;border-radius:18px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);color:#fff;font-family:system-ui}
.cl-glass h3{margin:0 0 6px}.cl-glass p{margin:0;opacity:.85}`});

R({c:'cards',n:'Flip Card',d:'Card flips on hover (or tap on mobile) to reveal the back side.',l:'Medium',s:'.cl-flip',
h:`<div class="cl-flip" tabindex="0"><div class="cl-flip-in"><div class="cl-flip-front">Bonus #1<br><small>Hover to reveal</small></div><div class="cl-flip-back">Swipe File Vault<br><small>Worth $297</small></div></div></div>`,
css:`.cl-flip{width:260px;height:180px;perspective:1000px;font-family:system-ui;cursor:pointer}
.cl-flip-in{position:relative;width:100%;height:100%;transition:transform .7s;transform-style:preserve-3d}
.cl-flip:hover .cl-flip-in,.cl-flip:focus .cl-flip-in{transform:rotateY(180deg)}
.cl-flip-front,.cl-flip-back{position:absolute;inset:0;border-radius:18px;display:grid;place-items:center;text-align:center;font-weight:800;font-size:22px;backface-visibility:hidden;-webkit-backface-visibility:hidden}
.cl-flip small{font-size:13px;font-weight:500;opacity:.7}
.cl-flip-front{background:#141b28;color:#fff;border:1px solid #232c3d}
.cl-flip-back{background:#B9F36B;color:#151719;transform:rotateY(180deg)}
@media (prefers-reduced-motion:reduce){.cl-flip,.cl-flip *,.cl-flip::before,.cl-flip::after,.cl-flip *::before,.cl-flip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'cards',n:'Spotlight Hover Card',d:'A soft light follows the cursor across the card surface.',l:'Advanced',s:'.cl-spot',
h:`<div class="cl-spot"><h3>Analytics</h3><p>See every click, opt-in and sale in real time.</p></div>`,
css:`.cl-spot{position:relative;width:300px;padding:28px;border-radius:18px;background:#141b28;border:1px solid #232c3d;color:#fff;font-family:system-ui;overflow:hidden;--x:50%;--y:50%}
.cl-spot::before{content:"";position:absolute;inset:0;background:radial-gradient(240px circle at var(--x) var(--y),rgba(185,243,107,.18),transparent 60%);opacity:0;transition:opacity .3s}
.cl-spot:hover::before{opacity:1}
.cl-spot h3,.cl-spot p{position:relative;margin:0}.cl-spot p{color:#94a3b8;margin-top:6px}
@media (prefers-reduced-motion:reduce){.cl-spot,.cl-spot *,.cl-spot::before,.cl-spot::after,.cl-spot *::before,.cl-spot *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-spot').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();c.style.setProperty('--x',(e.clientX-r.left)+'px');c.style.setProperty('--y',(e.clientY-r.top)+'px')})});`});

R({c:'cards',n:'Animated Border Card',d:'A rotating gradient border runs around the card edge.',l:'Medium',s:'.cl-bordercard',
h:`<div class="cl-bordercard"><div><h3>VIP Access</h3><p>Limited seats this round.</p></div></div>`,
css:`.cl-bordercard{position:relative;width:280px;padding:2px;border-radius:18px;overflow:hidden;font-family:system-ui}
.cl-bordercard::before{content:"";position:absolute;inset:-50%;background:conic-gradient(#B9F36B,transparent 30%,#22d3ee,transparent 70%,#B9F36B);animation:cl-rot 4s linear infinite}
.cl-bordercard>div{position:relative;background:#141b28;border-radius:16px;padding:26px;color:#fff}
.cl-bordercard h3{margin:0 0 6px}.cl-bordercard p{margin:0;color:#94a3b8}
@keyframes cl-rot{to{transform:rotate(360deg)}}`});

R({c:'cards',n:'Team Profile Card',d:'Avatar, name, role and social link in a compact card.',l:'Easy',s:'.cl-profile',
h:`<div class="cl-profile"><img src="{{IMG}}" alt="Coach"><h3>Your Name</h3><p>Founder &amp; Lead Coach</p><a href="#">Follow &rarr;</a></div>`,
css:`.cl-profile{width:240px;padding:26px;border-radius:18px;background:#141b28;border:1px solid #232c3d;text-align:center;font-family:system-ui;color:#fff}
.cl-profile img{width:96px;height:96px;border-radius:50%;object-fit:cover;border:3px solid #B9F36B}
.cl-profile h3{margin:14px 0 2px}.cl-profile p{margin:0 0 14px;color:#94a3b8;font-size:14px}
.cl-profile a{color:#B9F36B;font-weight:700;text-decoration:none}`});

R({c:'cards',n:'Comparison Card',d:'Side-by-side "Without vs With" comparison card.',l:'Medium',s:'.cl-compare',
h:`<div class="cl-compare"><div><h4>Without us</h4><p>&#10007; Hours of tweaking</p><p>&#10007; Broken layouts</p></div><div class="is-good"><h4>With us</h4><p>&#10003; Paste and done</p><p>&#10003; Mobile ready</p></div></div>`,
css:`.cl-compare{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:440px;max-width:100%;font-family:system-ui}
.cl-compare>div{padding:20px;border-radius:16px;background:#141b28;border:1px solid #232c3d;color:#94a3b8}
.cl-compare h4{margin:0 0 10px;color:#fff}.cl-compare p{margin:6px 0}
.cl-compare .is-good{border-color:#B9F36B;background:rgba(185,243,107,.07)}.cl-compare .is-good p{color:#d9f99d}`});

R({c:'cards',n:'Numbered Step Card',d:'Step card with a big number, ideal for "How it works" sections.',l:'Easy',s:'.cl-stepcard',
h:`<div class="cl-stepcard"><span>01</span><h3>Pick a recipe</h3><p>Browse by category and choose an effect.</p></div>`,
css:`.cl-stepcard{position:relative;width:260px;padding:28px;border-radius:18px;background:#141b28;border:1px solid #232c3d;color:#fff;font-family:system-ui;overflow:hidden}
.cl-stepcard span{position:absolute;right:14px;top:4px;font-size:70px;font-weight:900;color:rgba(185,243,107,.12)}
.cl-stepcard h3{margin:0 0 6px;position:relative}.cl-stepcard p{margin:0;color:#94a3b8;position:relative}
/* a11y: contrast and focus */.cl-stepcard > span{color:#68726e}`});

R({c:'cards',n:'Product Card with Badge',d:'Ecommerce product card with sale badge, price and add-to-cart button.',l:'Easy',s:'.cl-prodcard',
h:`<div class="cl-prodcard"><span class="cl-prodcard-badge">-30%</span><img src="{{IMG}}" alt="Product"><h3>Starter Bundle</h3><p><s>$99</s> <b>$69</b></p><button>Add to Cart</button></div>`,
css:`.cl-prodcard{position:relative;width:250px;padding:14px;border-radius:18px;background:#141b28;border:1px solid #232c3d;font-family:system-ui;color:#fff}
.cl-prodcard img{width:100%;border-radius:12px;display:block}
.cl-prodcard-badge{position:absolute;top:22px;left:22px;background:#ff4d6d;color:#fff;font-weight:800;font-size:12px;padding:4px 9px;border-radius:999px}
.cl-prodcard h3{margin:12px 0 4px;font-size:17px}.cl-prodcard p{margin:0 0 12px}.cl-prodcard s{color:#64748b}.cl-prodcard b{color:#B9F36B;font-size:20px}
.cl-prodcard button{width:100%;padding:11px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:800;cursor:pointer}`});
