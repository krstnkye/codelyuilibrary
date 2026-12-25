/* Codely UI Library — recipes part 2: Forms, Background Effects, Hover Effects, Navigation, Modals & Popups, Countdown Timers */

/* ============ FORMS ============ */
R({c:'forms',n:'Floating Label Input',d:'Label sits inside the field and floats up when focused or filled.',l:'Easy',s:'.cl-float-field',
h:`<label class="cl-float-field"><input type="email" placeholder=" " required><span>Email address</span></label>`,
css:`.cl-float-field{position:relative;display:block;width:300px;max-width:100%;font-family:system-ui}
.cl-float-field input{width:100%;box-sizing:border-box;padding:22px 14px 8px;border:1px solid #2a3446;border-radius:12px;background:#0f1622;color:#fff;font-size:16px;outline:none;transition:border-color .2s}
.cl-float-field span{position:absolute;left:14px;top:16px;color:#8b93a7;pointer-events:none;transition:all .2s}
.cl-float-field input:focus{border-color:#B9F36B}
.cl-float-field input:focus+span,.cl-float-field input:not(:placeholder-shown)+span{top:6px;font-size:12px;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-float-field,.cl-float-field *,.cl-float-field::before,.cl-float-field::after,.cl-float-field *::before,.cl-float-field *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Glow Focus Input',d:'Input field gets a soft accent glow ring on focus.',l:'Easy',s:'.cl-glowinput',
h:`<input aria-label="Your first name" class="cl-glowinput" type="text" placeholder="Your first name">`,
css:`.cl-glowinput{width:300px;max-width:100%;box-sizing:border-box;padding:14px 16px;border:1px solid #2a3446;border-radius:12px;background:#0f1622;color:#fff;font-size:16px;outline:none;transition:box-shadow .25s,border-color .25s}
.cl-glowinput:focus{border-color:#B9F36B;box-shadow:0 0 0 4px rgba(185,243,107,.18),0 0 20px rgba(185,243,107,.25)}
@media (prefers-reduced-motion:reduce){.cl-glowinput,.cl-glowinput *,.cl-glowinput::before,.cl-glowinput::after,.cl-glowinput *::before,.cl-glowinput *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Custom Checkbox',d:'On-brand checkbox with an animated tick, still a real accessible input.',l:'Easy',s:'.cl-check',
h:`<label class="cl-check"><input type="checkbox" checked><span></span>I agree to the terms</label>`,
css:`.cl-check{display:inline-flex;align-items:center;gap:10px;color:#e2e8f0;font:15px system-ui;cursor:pointer}
.cl-check input{position:absolute;opacity:0}
.cl-check span{width:22px;height:22px;border:2px solid #475569;border-radius:6px;display:grid;place-items:center;transition:all .2s}
.cl-check span::after{content:"";width:6px;height:11px;border:solid #151719;border-width:0 3px 3px 0;transform:rotate(45deg) scale(0);margin-top:-2px;transition:transform .2s}
.cl-check input:checked+span{background:#B9F36B;border-color:#B9F36B}
.cl-check input:checked+span::after{transform:rotate(45deg) scale(1)}
.cl-check input:focus-visible+span{outline:2px solid #B9F36B;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cl-check,.cl-check *,.cl-check::before,.cl-check::after,.cl-check *::before,.cl-check *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Toggle Switch',d:'iOS-style switch for yes/no options like "Bill yearly".',l:'Easy',s:'.cl-switch',
h:`<label class="cl-switch"><input type="checkbox"><span></span>Bill yearly (save 20%)</label>`,
css:`.cl-switch{display:inline-flex;align-items:center;gap:12px;color:#e2e8f0;font:15px system-ui;cursor:pointer}
.cl-switch input{position:absolute;opacity:0}
.cl-switch span{position:relative;width:48px;height:28px;background:#334155;border-radius:999px;transition:background .25s}
.cl-switch span::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;background:#fff;border-radius:50%;transition:transform .25s}
.cl-switch input:checked+span{background:#B9F36B}
.cl-switch input:checked+span::after{transform:translateX(20px);background:#151719}
@media (prefers-reduced-motion:reduce){.cl-switch,.cl-switch *,.cl-switch::before,.cl-switch::after,.cl-switch *::before,.cl-switch *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Pill Radio Selector',d:'Radio buttons styled as selectable pills, great for plan or size choice.',l:'Easy',s:'.cl-pills',
h:`<div class="cl-pills" role="radiogroup"><label><input type="radio" name="plan" checked><span>Monthly</span></label><label><input type="radio" name="plan"><span>Yearly</span></label><label><input type="radio" name="plan"><span>Lifetime</span></label></div>`,
css:`.cl-pills{display:inline-flex;gap:6px;padding:6px;background:#141b28;border:1px solid #232c3d;border-radius:999px;font-family:system-ui}
.cl-pills input{position:absolute;opacity:0}
.cl-pills span{display:block;padding:10px 18px;border-radius:999px;color:#cbd5e1;cursor:pointer;font-weight:600;transition:all .2s}
.cl-pills input:checked+span{background:#B9F36B;color:#151719}
.cl-pills input:focus-visible+span{outline:2px solid #B9F36B}
@media (prefers-reduced-motion:reduce){.cl-pills,.cl-pills *,.cl-pills::before,.cl-pills::after,.cl-pills *::before,.cl-pills *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media (max-width:319px){:where(body) .cl-pills{flex-wrap:wrap;justify-content:center;border-radius:20px}.cl-pills span{padding:9px 14px}}`});

R({c:'forms',n:'Submit with Success State',d:'Button shows a spinner, then a green "You\'re in!" confirmation.',l:'Medium',s:'.cl-successform',
h:`<form class="cl-successform"><input aria-label="Email address" type="email" placeholder="you@email.com" required><button type="submit">Get Access</button></form>`,
css:`.cl-successform{display:flex;gap:8px;width:420px;max-width:100%;font-family:system-ui}
.cl-successform input{flex:1;min-width:0;padding:14px;border:1px solid #2a3446;border-radius:10px;background:#0f1622;color:#fff;font-size:16px}
.cl-successform button{padding:14px 20px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:800;cursor:pointer;white-space:nowrap;transition:all .3s}
.cl-successform.is-done button{background:#22c55e;color:#fff}
@media (prefers-reduced-motion:reduce){.cl-successform,.cl-successform *,.cl-successform::before,.cl-successform::after,.cl-successform *::before,.cl-successform *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-successform').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var b=f.querySelector('button');b.textContent='Sending...';setTimeout(function(){f.classList.add('is-done');b.textContent='\\u2713 You\\'re in!'},900)})});`});

R({c:'forms',n:'Inline Opt-in Row',d:'Compact name + email + button row that stacks on mobile.',l:'Easy',s:'.cl-optrow',
h:`<form class="cl-optrow" onsubmit="return false"><input aria-label="First name" placeholder="First name"><input aria-label="Email address" type="email" placeholder="Email"><button>Send Me the Guide</button></form>`,
css:`.cl-optrow{display:flex;gap:10px;flex-wrap:wrap;max-width:640px;padding:16px;background:#141b28;border:1px solid #232c3d;border-radius:16px;font-family:system-ui}
.cl-optrow input{flex:1 1 160px;padding:13px;border:1px solid #2a3446;border-radius:10px;background:#151719;color:#fff;font-size:16px}
.cl-optrow button{flex:1 1 180px;padding:13px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:800;cursor:pointer}`});

R({c:'forms',n:'Error Shake Validation',d:'Field shakes and turns red when an invalid email is submitted.',l:'Medium',s:'.cl-validate',
h:`<form class="cl-validate" novalidate><input aria-label="Email address" type="email" placeholder="Enter a valid email"><button>Join</button><small></small></form>`,
css:`.cl-validate{display:flex;flex-wrap:wrap;gap:8px;width:380px;max-width:100%;font-family:system-ui}
.cl-validate input{flex:1;min-width:0;padding:13px;border:1px solid #2a3446;border-radius:10px;background:#0f1622;color:#fff;font-size:16px}
.cl-validate button{padding:13px 20px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:800;cursor:pointer}
.cl-validate small{flex-basis:100%;color:#f87171;min-height:1em}
.cl-validate input.is-bad{border-color:#f87171;animation:cl-vshake .4s}
@keyframes cl-vshake{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}`,
js:`document.querySelectorAll('.cl-validate').forEach(function(f){var i=f.querySelector('input'),m=f.querySelector('small');f.addEventListener('submit',function(e){e.preventDefault();var ok=/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(i.value);i.classList.remove('is-bad');void i.offsetWidth;if(!ok){i.classList.add('is-bad');m.textContent='Please enter a valid email.'}else{m.style.color='#B9F36B';m.textContent='Looks good!'}})});`});

R({c:'forms',n:'Password Show / Hide',d:'Eye toggle to reveal or hide the password.',l:'Easy',s:'.cl-pass',
h:`<div class="cl-pass"><input type="password" value="secret123" aria-label="Password"><button type="button">Show</button></div>`,
css:`.cl-pass{position:relative;width:300px;max-width:100%;font-family:system-ui}
.cl-pass input{width:100%;box-sizing:border-box;padding:14px 70px 14px 14px;border:1px solid #2a3446;border-radius:10px;background:#0f1622;color:#fff;font-size:16px}
.cl-pass button{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:none;border:0;color:#B9F36B;font-weight:700;cursor:pointer;padding:8px}`,
js:`document.querySelectorAll('.cl-pass').forEach(function(w){var i=w.querySelector('input'),b=w.querySelector('button');b.addEventListener('click',function(){var s=i.type==='password';i.type=s?'text':'password';b.textContent=s?'Hide':'Show'})});`});

R({c:'forms',n:'Styled Range Slider',d:'Brand-coloured range slider with live value readout.',l:'Medium',s:'.cl-range',
h:`<label class="cl-range">Budget: <b>$500</b><input type="range" min="100" max="2000" step="50" value="500"></label>`,
css:`.cl-range{display:block;width:300px;max-width:100%;color:#e2e8f0;font:15px system-ui}
.cl-range b{color:#B9F36B}
.cl-range input{width:100%;margin-top:12px;-webkit-appearance:none;appearance:none;height:6px;border-radius:999px;background:#334155;outline:none}
.cl-range input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;background:#B9F36B;cursor:pointer;box-shadow:0 0 0 5px rgba(185,243,107,.2)}
.cl-range input::-moz-range-thumb{width:22px;height:22px;border:0;border-radius:50%;background:#B9F36B;cursor:pointer}`,
js:`document.querySelectorAll('.cl-range').forEach(function(l){var i=l.querySelector('input'),b=l.querySelector('b');i.addEventListener('input',function(){b.textContent='$'+(+i.value).toLocaleString()})});`});

/* ============ BACKGROUND EFFECTS ============ */
R({c:'backgrounds',n:'Animated Gradient',d:'Slowly shifting multi-colour gradient background.',l:'Easy',s:'.cl-animgrad',p:'full',
h:`<section class="cl-animgrad"><h2>Fresh energy</h2></section>`,
css:`.cl-animgrad{min-height:260px;display:grid;place-items:center;color:#fff;font-family:system-ui;background:linear-gradient(120deg,#151719,#1d3a0a,#0e3b45,#151719);background-size:300% 300%;animation:cl-grad 12s ease infinite}
.cl-animgrad h2{margin:0;font-size:32px}
@keyframes cl-grad{0%,100%{background-position:0 50%}50%{background-position:100% 50%}}`});

R({c:'backgrounds',n:'Tech Grid Pattern',d:'Subtle blueprint-style grid lines with a fade.',l:'Easy',s:'.cl-gridbg',p:'full',
h:`<section class="cl-gridbg"><h2>Built on a solid grid</h2></section>`,
css:`.cl-gridbg{min-height:260px;display:grid;place-items:center;color:#fff;font-family:system-ui;background-color:#151719;background-image:linear-gradient(rgba(185,243,107,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(185,243,107,.08) 1px,transparent 1px);background-size:32px 32px;mask-image:radial-gradient(circle at center,#000 40%,transparent 85%);-webkit-mask-image:radial-gradient(circle at center,#000 40%,transparent 85%)}
.cl-gridbg h2{margin:0;font-size:30px}`});

R({c:'backgrounds',n:'Dot Matrix Pattern',d:'Clean repeating dot pattern for section backgrounds.',l:'Easy',s:'.cl-dotbg',p:'full',
h:`<section class="cl-dotbg"><h2>Quietly textured</h2></section>`,
css:`.cl-dotbg{min-height:260px;display:grid;place-items:center;color:#fff;font-family:system-ui;background:#151719 radial-gradient(rgba(185,243,107,.25) 1.2px,transparent 1.2px) 0 0/22px 22px}
.cl-dotbg h2{margin:0;font-size:30px}`});

R({c:'backgrounds',n:'Floating Blobs',d:'Soft blurred colour blobs drifting behind content.',l:'Medium',s:'.cl-blobs',p:'full',
h:`<section class="cl-blobs"><i></i><i></i><i></i><h2>Ambient depth</h2></section>`,
css:`.cl-blobs{position:relative;min-height:280px;display:grid;place-items:center;overflow:hidden;background:#151719;color:#fff;font-family:system-ui}
.cl-blobs h2{position:relative;margin:0;font-size:32px}
.cl-blobs i{position:absolute;width:240px;height:240px;border-radius:50%;filter:blur(60px);opacity:.55;animation:cl-blob 14s ease-in-out infinite alternate}
.cl-blobs i:nth-child(1){background:#B9F36B;left:5%;top:-10%}
.cl-blobs i:nth-child(2){background:#22d3ee;right:5%;bottom:-20%;animation-delay:-4s}
.cl-blobs i:nth-child(3){background:#8b5cf6;left:40%;top:30%;animation-delay:-8s}
@keyframes cl-blob{to{transform:translate(60px,-40px) scale(1.2)}}`});

R({c:'backgrounds',n:'Film Grain Overlay',d:'Adds a subtle grain texture for a premium editorial feel.',l:'Easy',s:'.cl-grain',p:'full',
h:`<section class="cl-grain"><h2>Editorial texture</h2></section>`,
css:`.cl-grain{position:relative;min-height:260px;display:grid;place-items:center;color:#fff;font-family:system-ui;background:linear-gradient(135deg,#132010,#151719)}
.cl-grain::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.18;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.cl-grain h2{margin:0;font-size:30px;position:relative}`});

R({c:'backgrounds',n:'Aurora Glow',d:'Northern-lights style moving radial glows.',l:'Medium',s:'.cl-aurora',p:'full',
h:`<section class="cl-aurora"><h2>Something magical</h2></section>`,
css:`.cl-aurora{position:relative;min-height:280px;display:grid;place-items:center;overflow:hidden;background:#05080e;color:#fff;font-family:system-ui}
.cl-aurora::before{content:"";position:absolute;inset:-40%;background:radial-gradient(ellipse at 30% 40%,rgba(185,243,107,.35),transparent 40%),radial-gradient(ellipse at 70% 50%,rgba(34,211,238,.3),transparent 40%),radial-gradient(ellipse at 50% 80%,rgba(139,92,246,.3),transparent 40%);animation:cl-aur 16s linear infinite}
.cl-aurora h2{position:relative;margin:0;font-size:32px}
@keyframes cl-aur{to{transform:rotate(360deg)}}`});

R({c:'backgrounds',n:'Cursor Spotlight Background',d:'A glow follows the mouse across the whole section.',l:'Medium',s:'.cl-cursorbg',p:'full',
h:`<section class="cl-cursorbg"><h2>Move your mouse</h2></section>`,
css:`.cl-cursorbg{min-height:300px;display:grid;place-items:center;color:#fff;font-family:system-ui;--x:50%;--y:50%;background:radial-gradient(400px circle at var(--x) var(--y),rgba(185,243,107,.18),transparent 60%),#151719}
.cl-cursorbg h2{margin:0;font-size:30px}`,
js:`document.querySelectorAll('.cl-cursorbg').forEach(function(s){s.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect();s.style.setProperty('--x',(e.clientX-r.left)+'px');s.style.setProperty('--y',(e.clientY-r.top)+'px')})});`});

R({c:'backgrounds',n:'Starfield Particles',d:'Lightweight canvas starfield drifting behind content.',l:'Advanced',s:'.cl-stars',p:'full',
h:`<section class="cl-stars"><canvas></canvas><h2>Reach for more</h2></section>`,
css:`.cl-stars{position:relative;min-height:300px;display:grid;place-items:center;background:#05080e;color:#fff;font-family:system-ui;overflow:hidden}
.cl-stars canvas{position:absolute;inset:0;width:100%;height:100%}
.cl-stars h2{position:relative;margin:0;font-size:32px}
@media (prefers-reduced-motion:reduce){.cl-stars,.cl-stars *,.cl-stars::before,.cl-stars::after,.cl-stars *::before,.cl-stars *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-stars').forEach(function(sec){var c=sec.querySelector('canvas'),x=c.getContext('2d'),st=[];function size(){c.width=sec.offsetWidth;c.height=sec.offsetHeight}size();window.addEventListener('resize',size);for(var i=0;i<120;i++)st.push({x:Math.random(),y:Math.random(),r:Math.random()*1.6+.3,v:Math.random()*.0006+.0002});(function loop(){x.clearRect(0,0,c.width,c.height);st.forEach(function(s){s.y-=s.v;if(s.y<0)s.y=1;x.beginPath();x.arc(s.x*c.width,s.y*c.height,s.r,0,6.283);x.fillStyle=s.r>1.4?'#B9F36B':'rgba(255,255,255,.8)';x.fill()});if(!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))requestAnimationFrame(loop)})()});`});

R({c:'backgrounds',n:'Diagonal Stripes',d:'Bold diagonal stripe pattern, nice for urgency or sale banners.',l:'Easy',s:'.cl-stripes',p:'full',
h:`<section class="cl-stripes"><h2>FLASH SALE</h2></section>`,
css:`.cl-stripes{min-height:200px;display:grid;place-items:center;color:#151719;font-family:system-ui;background:repeating-linear-gradient(45deg,#B9F36B 0 22px,#8ee000 22px 44px);animation:cl-strp 2s linear infinite;background-size:62px 62px}
.cl-stripes h2{margin:0;font-size:36px;font-weight:900;background:#151719;color:#B9F36B;padding:8px 20px;border-radius:10px}
@keyframes cl-strp{to{background-position:62px 0}}`});

R({c:'backgrounds',n:'Radial Vignette Glow',d:'Bright centre fading to deep edges for focused hero sections.',l:'Easy',s:'.cl-vignette',p:'full',
h:`<section class="cl-vignette"><h2>All eyes here</h2></section>`,
css:`.cl-vignette{min-height:280px;display:grid;place-items:center;color:#fff;font-family:system-ui;background:radial-gradient(ellipse at center,#1f3310 0%,#151719 60%,#000 100%)}
.cl-vignette h2{margin:0;font-size:32px}`});

/* ============ HOVER EFFECTS ============ */
R({c:'hover',n:'Lift and Shadow',d:'Element rises with a deeper shadow on hover. Works on any block.',l:'Easy',s:'.cl-hlift',
h:`<div class="cl-hlift">Hover me</div>`,
css:`.cl-hlift{padding:30px 40px;border-radius:16px;background:#141b28;color:#fff;font:600 18px system-ui;transition:transform .25s,box-shadow .25s}
.cl-hlift:hover{transform:translateY(-6px);box-shadow:0 18px 36px rgba(0,0,0,.45)}
@media (prefers-reduced-motion:reduce){.cl-hlift,.cl-hlift *,.cl-hlift::before,.cl-hlift::after,.cl-hlift *::before,.cl-hlift *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'hover',n:'Center-Out Underline',d:'Underline grows from the middle outwards on hover.',l:'Easy',s:'.cl-hcenter',
h:`<a href="#" class="cl-hcenter">Pricing</a>`,
css:`.cl-hcenter{position:relative;color:#fff;font:600 18px system-ui;text-decoration:none;padding-bottom:4px}
.cl-hcenter::after{content:"";position:absolute;left:50%;right:50%;bottom:0;height:2px;background:#B9F36B;transition:left .3s,right .3s}
.cl-hcenter:hover::after{left:0;right:0}
@media (prefers-reduced-motion:reduce){.cl-hcenter,.cl-hcenter *,.cl-hcenter::before,.cl-hcenter::after,.cl-hcenter *::before,.cl-hcenter *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'hover',n:'Border Draw',d:'A border traces itself around the element on hover.',l:'Medium',s:'.cl-hdraw',
h:`<a href="#" class="cl-hdraw">Explore</a>`,
css:`.cl-hdraw{position:relative;display:inline-block;padding:16px 34px;color:#fff;font:700 16px system-ui;text-decoration:none}
.cl-hdraw::before,.cl-hdraw::after{content:"";position:absolute;width:0;height:0;border:2px solid transparent;box-sizing:border-box}
.cl-hdraw::before{top:0;left:0}.cl-hdraw::after{bottom:0;right:0}
.cl-hdraw:hover::before{width:100%;height:100%;border-top-color:#B9F36B;border-right-color:#B9F36B;transition:width .2s,height .2s .2s}
.cl-hdraw:hover::after{width:100%;height:100%;border-bottom-color:#B9F36B;border-left-color:#B9F36B;transition:width .2s .4s,height .2s .6s}
@media (prefers-reduced-motion:reduce){.cl-hdraw,.cl-hdraw *,.cl-hdraw::before,.cl-hdraw::after,.cl-hdraw *::before,.cl-hdraw *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'hover',n:'Icon Spin',d:'Icon rotates a full turn when its parent is hovered.',l:'Easy',s:'.cl-hspin',
h:`<a href="#" class="cl-hspin"><span>&#9881;</span> Settings</a>`,
css:`.cl-hspin{display:inline-flex;align-items:center;gap:8px;color:#fff;font:600 17px system-ui;text-decoration:none}
.cl-hspin span{display:inline-block;color:#B9F36B;font-size:22px;transition:transform .6s}
.cl-hspin:hover span{transform:rotate(360deg)}
@media (prefers-reduced-motion:reduce){.cl-hspin,.cl-hspin *,.cl-hspin::before,.cl-hspin::after,.cl-hspin *::before,.cl-hspin *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'hover',n:'Fill From Bottom',d:'Colour rises from the bottom like liquid on hover.',l:'Easy',s:'.cl-hrise',
h:`<a href="#" class="cl-hrise">Subscribe</a>`,
css:`.cl-hrise{display:inline-block;padding:14px 30px;border:2px solid #B9F36B;border-radius:10px;color:#B9F36B;font:700 16px system-ui;text-decoration:none;background:linear-gradient(#B9F36B,#B9F36B) bottom/100% 0 no-repeat;transition:background-size .3s,color .3s}
.cl-hrise:hover{background-size:100% 100%;color:#151719}
@media (prefers-reduced-motion:reduce){.cl-hrise,.cl-hrise *,.cl-hrise::before,.cl-hrise::after,.cl-hrise *::before,.cl-hrise *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'hover',n:'Text Swap Slide',d:'Label slides up and is replaced by a second label on hover.',l:'Medium',s:'.cl-hswap',
h:`<a href="#" class="cl-hswap"><span data-alt="Let's go! &rarr;">Start Today</span></a>`,
css:`.cl-hswap{display:inline-block;overflow:hidden;padding:14px 28px;background:#B9F36B;border-radius:10px;color:#151719;font:800 16px system-ui;text-decoration:none;line-height:1.2}
.cl-hswap span{position:relative;display:inline-block;transition:transform .3s}
.cl-hswap span::after{content:attr(data-alt);position:absolute;left:0;top:100%;padding-top:14px;white-space:nowrap}
.cl-hswap:hover span{transform:translateY(calc(-100% - 14px))}
@media (prefers-reduced-motion:reduce){.cl-hswap,.cl-hswap *,.cl-hswap::before,.cl-hswap::after,.cl-hswap *::before,.cl-hswap *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'hover',n:'Focus Dim Siblings',d:'Hovering one item dims the others to draw attention.',l:'Easy',s:'.cl-hdim',
h:`<div class="cl-hdim"><div>Starter</div><div>Pro</div><div>Agency</div></div>`,
css:`.cl-hdim{display:flex;gap:12px;font:700 16px system-ui}
.cl-hdim>div{padding:24px 26px;border-radius:14px;background:#141b28;color:#fff;transition:opacity .3s,transform .3s}
.cl-hdim:hover>div{opacity:.4}
.cl-hdim>div:hover{opacity:1;transform:scale(1.05);outline:2px solid #B9F36B}
@media (prefers-reduced-motion:reduce){.cl-hdim,.cl-hdim *,.cl-hdim::before,.cl-hdim::after,.cl-hdim *::before,.cl-hdim *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media (max-width:319px){:where(body) .cl-hdim{flex-wrap:wrap;justify-content:center}.cl-hdim>div{padding:18px 16px}}`});

R({c:'hover',n:'Hover Tooltip',d:'Pure-CSS tooltip using a data attribute.',l:'Easy',s:'.cl-tip',
h:`<span class="cl-tip" data-tip="Billed once, yours forever">Lifetime deal &#9432;</span>`,
css:`.cl-tip{position:relative;color:#fff;font:600 16px system-ui;cursor:help;border-bottom:1px dashed #B9F36B}
.cl-tip::after{content:attr(data-tip);position:absolute;left:50%;bottom:calc(100% + 10px);transform:translateX(-50%) translateY(4px);background:#B9F36B;color:#151719;font-size:13px;padding:8px 12px;border-radius:8px;white-space:nowrap;opacity:0;pointer-events:none;transition:all .2s}
.cl-tip:hover::after,.cl-tip:focus::after{opacity:1;transform:translateX(-50%)}
@media (prefers-reduced-motion:reduce){.cl-tip,.cl-tip *,.cl-tip::before,.cl-tip::after,.cl-tip *::before,.cl-tip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'hover',n:'Image Tint Overlay',d:'Accent tint and "View" label fade over an image on hover.',l:'Easy',s:'.cl-htint',
h:`<a href="#" class="cl-htint"><img src="{{IMG}}" alt="Project"><span>View &rarr;</span></a>`,
css:`.cl-htint{position:relative;display:block;width:260px;max-width:100%;border-radius:14px;overflow:hidden}
.cl-htint img{width:100%;display:block}
.cl-htint span{position:absolute;inset:0;display:grid;place-items:center;background:rgba(185,243,107,.85);color:#151719;font:800 18px system-ui;opacity:0;transition:opacity .3s}
.cl-htint:hover span{opacity:1}
@media (prefers-reduced-motion:reduce){.cl-htint,.cl-htint *,.cl-htint::before,.cl-htint::after,.cl-htint *::before,.cl-htint *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ NAVIGATION ============ */
R({c:'navigation',n:'Sticky Blur Navbar',d:'Translucent sticky navbar with backdrop blur.',l:'Easy',s:'.cl-blurnav',p:'full',
h:`<nav class="cl-blurnav"><b>Brand</b><div><a href="#">Features</a><a href="#">Pricing</a><a href="#" class="cl-blurnav-cta">Join</a></div></nav><div style="height:120vh;background:linear-gradient(#1d3a0a,#151719)"></div>`,
css:`.cl-blurnav{position:sticky;top:0;z-index:100;display:flex;justify-content:space-between;align-items:center;padding:14px 24px;background:rgba(11,15,23,.7);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,.08);font-family:system-ui}
.cl-blurnav b{color:#B9F36B;font-size:18px}
.cl-blurnav a{color:#e2e8f0;text-decoration:none;margin-left:20px;font-size:15px}
.cl-blurnav .cl-blurnav-cta{background:#B9F36B;color:#151719;padding:8px 16px;border-radius:8px;font-weight:700}
@media (max-width:319px){:where(body) .cl-blurnav{flex-wrap:wrap;gap:6px 10px;padding:12px 14px}.cl-blurnav>div{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px}.cl-blurnav a{margin-left:0}}`});

R({c:'navigation',n:'Mobile Hamburger Menu',d:'Animated hamburger icon that toggles a slide-down menu.',l:'Medium',s:'.cl-burger',p:'full',
h:`<nav class="cl-burger"><b>Brand</b><button aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button><ul><li><a href="#">Home</a></li><li><a href="#">Course</a></li><li><a href="#">Contact</a></li></ul></nav>`,
css:`.cl-burger{position:relative;display:flex;justify-content:space-between;align-items:center;padding:16px 20px;background:#151719;font-family:system-ui}
.cl-burger b{color:#B9F36B}
.cl-burger button{background:none;border:0;cursor:pointer;padding:8px;display:grid;gap:5px}
.cl-burger button span{display:block;width:24px;height:2px;background:#fff;transition:transform .3s,opacity .3s}
.cl-burger.is-open button span:nth-child(1){transform:translateY(7px) rotate(45deg)}
.cl-burger.is-open button span:nth-child(2){opacity:0}
.cl-burger.is-open button span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}
.cl-burger ul{position:absolute;left:0;right:0;top:100%;margin:0;padding:0 20px;list-style:none;background:#141b28;max-height:0;overflow:hidden;transition:max-height .35s,padding .35s}
.cl-burger.is-open ul{max-height:240px;padding:10px 20px}
.cl-burger a{display:block;padding:12px 0;color:#fff;text-decoration:none;border-bottom:1px solid #232c3d}
@media (prefers-reduced-motion:reduce){.cl-burger,.cl-burger *,.cl-burger::before,.cl-burger::after,.cl-burger *::before,.cl-burger *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-burger').forEach(function(n){var b=n.querySelector('button');b.addEventListener('click',function(){var o=n.classList.toggle('is-open');b.setAttribute('aria-expanded',o)})});`});

R({c:'navigation',n:'Sliding Underline Nav',d:'An indicator slides under the hovered menu item.',l:'Medium',s:'.cl-slidenav',
h:`<nav class="cl-slidenav"><a href="#">Home</a><a href="#">About</a><a href="#">Programs</a><a href="#">Contact</a><i></i></nav>`,
css:`.cl-slidenav{position:relative;display:flex;gap:4px;font:600 15px system-ui}
.cl-slidenav a{padding:12px 16px;color:#cbd5e1;text-decoration:none}
.cl-slidenav a:hover{color:#fff}
.cl-slidenav i{position:absolute;bottom:0;height:3px;border-radius:3px;background:#B9F36B;transition:all .3s;width:0}
@media (prefers-reduced-motion:reduce){.cl-slidenav,.cl-slidenav *,.cl-slidenav::before,.cl-slidenav::after,.cl-slidenav *::before,.cl-slidenav *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media (max-width:319px){:where(body) .cl-slidenav{gap:0;font-size:12.5px}.cl-slidenav a{padding:12px 5px}}`,
js:`document.querySelectorAll('.cl-slidenav').forEach(function(n){var i=n.querySelector('i');function go(a){i.style.left=a.offsetLeft+'px';i.style.width=a.offsetWidth+'px'}var links=n.querySelectorAll('a');go(links[0]);links.forEach(function(a){a.addEventListener('mouseenter',function(){go(a)})});n.addEventListener('mouseleave',function(){go(links[0])})});`});

R({c:'navigation',n:'Pill Navigation',d:'Rounded pill menu with an active highlight.',l:'Easy',s:'.cl-pillnav',
h:`<nav class="cl-pillnav"><a href="#" class="is-active">Overview</a><a href="#">Curriculum</a><a href="#">Reviews</a><a href="#">FAQ</a></nav>`,
css:`.cl-pillnav{display:inline-flex;flex-wrap:wrap;gap:4px;padding:6px;border-radius:999px;background:#141b28;border:1px solid #232c3d;font:600 14px system-ui}
.cl-pillnav a{padding:10px 16px;border-radius:999px;color:#cbd5e1;text-decoration:none;transition:background .2s}
.cl-pillnav a:hover{background:#1e293b}
.cl-pillnav a.is-active{background:#B9F36B;color:#151719}
@media (prefers-reduced-motion:reduce){.cl-pillnav,.cl-pillnav *,.cl-pillnav::before,.cl-pillnav::after,.cl-pillnav *::before,.cl-pillnav *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'navigation',n:'Dismissible Announcement Bar',d:'Top bar for promos that remembers when the visitor closes it.',l:'Medium',s:'.cl-announce',p:'full',
h:`<div class="cl-announce"><span>&#127881; Early-bird pricing ends Friday &mdash; <a href="#">Grab it now</a></span><button aria-label="Close">&times;</button></div>`,
css:`.cl-announce{display:flex;align-items:center;justify-content:center;gap:12px;padding:10px 44px;position:relative;background:#B9F36B;color:#151719;font:600 14px system-ui;text-align:center}
.cl-announce a{color:#151719;font-weight:800}
.cl-announce button{position:absolute;right:10px;background:none;border:0;font-size:22px;cursor:pointer;color:#151719}
.cl-announce.is-hidden{display:none}`,
js:`var bar=document.querySelector('.cl-announce');try{if(localStorage.getItem('cl-announce-closed'))bar.classList.add('is-hidden')}catch(e){}bar.querySelector('button').addEventListener('click',function(){bar.classList.add('is-hidden');try{localStorage.setItem('cl-announce-closed','1')}catch(e){}});`});

R({c:'navigation',n:'Breadcrumb Trail',d:'Simple accessible breadcrumb with chevron separators.',l:'Easy',s:'.cl-crumbs',
h:`<nav class="cl-crumbs" aria-label="Breadcrumb"><a href="#">Home</a><a href="#">Courses</a><span>Funnel Mastery</span></nav>`,
css:`.cl-crumbs{display:flex;flex-wrap:wrap;align-items:center;font:14px system-ui;color:#94a3b8}
.cl-crumbs a{color:#cbd5e1;text-decoration:none}.cl-crumbs a:hover{color:#B9F36B}
.cl-crumbs a::after{content:"\\203A";margin:0 10px;color:#475569}
.cl-crumbs span{color:#B9F36B;font-weight:600}`});

R({c:'navigation',n:'Smooth Scroll Anchors',d:'Makes "#section" links glide smoothly, with offset for sticky headers.',l:'Easy',s:'.cl-smooth',p:'full',
h:`<nav class="cl-smooth" style="padding:14px;background:#141b28;font-family:system-ui"><a href="#cl-s1" style="color:#B9F36B;margin-right:16px">Go to pricing</a></nav><div style="height:110vh"></div><section id="cl-s1" style="padding:40px;color:#fff;font-family:system-ui;background:#1d3a0a">Pricing section</section><div style="height:40vh"></div>`,
css:`html{scroll-behavior:smooth;scroll-padding-top:80px}`,
js:`document.querySelectorAll('.cl-smooth a[href^="#"]').forEach(function(a){a.addEventListener('click',function(e){var t=document.querySelector(a.getAttribute('href'));if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'})}})});`});

R({c:'navigation',n:'Hover Dropdown Menu',d:'Menu item that reveals a dropdown on hover or keyboard focus.',l:'Medium',s:'.cl-dropnav',p:'full',
h:`<nav class="cl-dropnav"><a href="#">Home</a><div class="cl-drop"><button>Programs &#9662;</button><div><a href="#">Starter</a><a href="#">Accelerator</a><a href="#">Mastermind</a></div></div><a href="#">Contact</a></nav><div style="height:180px"></div>`,
css:`.cl-dropnav{display:flex;gap:6px;padding:12px 20px;background:#151719;font:600 15px system-ui}
.cl-dropnav a,.cl-drop>button{padding:10px 14px;color:#e2e8f0;text-decoration:none;background:none;border:0;font:inherit;cursor:pointer;border-radius:8px}
.cl-drop{position:relative}
.cl-drop>div{position:absolute;top:100%;left:0;min-width:180px;padding:8px;background:#141b28;border:1px solid #232c3d;border-radius:12px;display:grid;opacity:0;visibility:hidden;transform:translateY(6px);transition:all .2s}
.cl-drop:hover>div,.cl-drop:focus-within>div{opacity:1;visibility:visible;transform:none}
.cl-drop>div a:hover{background:#1e293b;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-dropnav,.cl-dropnav *,.cl-dropnav::before,.cl-dropnav::after,.cl-dropnav *::before,.cl-dropnav *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'navigation',n:'Content Tabs',d:'Tabbed content switcher with keyboard-friendly buttons.',l:'Medium',s:'.cl-tabs',
h:`<div class="cl-tabs"><div role="tablist"><button class="is-active" data-tab="0">Monthly</button><button data-tab="1">Yearly</button></div><div class="cl-tabs-panel">$29 per month, cancel anytime.</div><div class="cl-tabs-panel" hidden>$290 per year, two months free.</div></div>`,
css:`.cl-tabs{width:360px;max-width:100%;font-family:system-ui;color:#fff}
.cl-tabs [role=tablist]{display:flex;gap:6px;margin-bottom:12px}
.cl-tabs button{flex:1;padding:12px;border:1px solid #232c3d;background:#141b28;color:#cbd5e1;border-radius:10px;font-weight:700;cursor:pointer}
.cl-tabs button.is-active{background:#B9F36B;color:#151719;border-color:#B9F36B}
.cl-tabs-panel{padding:20px;border-radius:12px;background:#141b28;border:1px solid #232c3d}`,
js:`document.querySelectorAll('.cl-tabs').forEach(function(w){var bs=w.querySelectorAll('[data-tab]'),ps=w.querySelectorAll('.cl-tabs-panel');bs.forEach(function(b){b.addEventListener('click',function(){bs.forEach(function(x){x.classList.remove('is-active')});b.classList.add('is-active');ps.forEach(function(p,i){p.hidden=i!=+b.getAttribute('data-tab')})})})});`});

/* ============ MODALS & POPUPS ============ */
R({c:'modals',n:'Click-to-Open Modal',d:'Accessible modal that opens from a button, closes on X, overlay click or Escape.',l:'Medium',s:'.cl-modal',p:'full',
h:`<div style="padding:40px;text-align:center"><button class="cl-modal-open" style="padding:14px 26px;background:#B9F36B;border:0;border-radius:10px;font-weight:800;cursor:pointer">Open Offer</button></div><div class="cl-modal" role="dialog" aria-modal="true" hidden><div class="cl-modal-box"><button class="cl-modal-x" aria-label="Close">&times;</button><h3>Wait! Special bonus</h3><p>Get the template pack free when you join today.</p><a href="#">Claim Bonus</a></div></div>`,
css:`.cl-modal{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:20px;background:rgba(0,0,0,.65);backdrop-filter:blur(4px)}
.cl-modal-open{color:#151719}
.cl-modal[hidden]{display:none}
.cl-modal-box{position:relative;width:420px;max-width:100%;padding:32px;border-radius:20px;background:#141b28;border:1px solid #232c3d;color:#fff;font-family:system-ui;text-align:center;animation:cl-pop .3s ease}
.cl-modal-box h3{margin:0 0 8px;font-size:24px}.cl-modal-box p{color:#cbd5e1}
.cl-modal-box a{display:inline-block;margin-top:10px;background:#B9F36B;color:#151719;padding:13px 24px;border-radius:10px;font-weight:800;text-decoration:none}
.cl-modal-x{position:absolute;right:12px;top:8px;background:none;border:0;color:#94a3b8;font-size:28px;cursor:pointer}
@keyframes cl-pop{from{opacity:0;transform:scale(.92)}}`,
js:`var m=document.querySelector('.cl-modal');function close(){m.hidden=true}document.querySelectorAll('.cl-modal-open').forEach(function(b){b.addEventListener('click',function(){m.hidden=false})});m.querySelector('.cl-modal-x').addEventListener('click',close);m.addEventListener('click',function(e){if(e.target===m)close()});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()});`});

R({c:'modals',n:'Exit-Intent Popup',d:'Shows once when the cursor leaves toward the browser bar (desktop).',l:'Medium',s:'.cl-exit',p:'full',
h:`<div style="padding:40px;color:#94a3b8;font:15px system-ui;text-align:center">Move your mouse up out of this box to trigger the popup.</div><div class="cl-exit" hidden><div><button aria-label="Close">&times;</button><h3>Before you go...</h3><p>Grab the free checklist.</p><a href="#">Send it to me</a></div></div>`,
css:`.cl-exit{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:rgba(0,0,0,.65);padding:20px}
.cl-exit[hidden]{display:none}
.cl-exit>div{position:relative;width:380px;max-width:100%;padding:30px;border-radius:18px;background:#141b28;border:2px solid #B9F36B;text-align:center;color:#fff;font-family:system-ui}
.cl-exit h3{margin:0 0 6px;font-size:24px}.cl-exit p{color:#cbd5e1}
.cl-exit a{display:inline-block;background:#B9F36B;color:#151719;padding:12px 22px;border-radius:10px;font-weight:800;text-decoration:none}
.cl-exit button{position:absolute;right:12px;top:6px;background:none;border:0;color:#94a3b8;font-size:26px;cursor:pointer}`,
js:`var p=document.querySelector('.cl-exit'),shown=false;document.addEventListener('mouseout',function(e){if(!shown&&!e.relatedTarget&&e.clientY<10){p.hidden=false;shown=true}});p.querySelector('button').addEventListener('click',function(){p.hidden=true});p.addEventListener('click',function(e){if(e.target===p)p.hidden=true});`});

R({c:'modals',n:'Timed Popup',d:'Opens automatically after a delay (default 5 seconds).',l:'Easy',s:'.cl-timed',p:'full',
h:`<div style="padding:40px;color:#94a3b8;font:15px system-ui;text-align:center">A popup opens after 3 seconds...</div><div class="cl-timed" data-delay="3" hidden><div><button aria-label="Close">&times;</button><h3>Free Webinar Seat</h3><p>Seats are limited. Save yours now.</p><a href="#">Reserve My Seat</a></div></div>`,
css:`.cl-timed{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:rgba(0,0,0,.6);padding:20px}
.cl-timed[hidden]{display:none}
.cl-timed>div{position:relative;width:380px;max-width:100%;padding:30px;border-radius:18px;background:#141b28;text-align:center;color:#fff;font-family:system-ui;animation:cl-pop .35s}
.cl-timed h3{margin:0 0 6px}.cl-timed p{color:#cbd5e1}
.cl-timed a{display:inline-block;background:#B9F36B;color:#151719;padding:12px 22px;border-radius:10px;font-weight:800;text-decoration:none}
.cl-timed button{position:absolute;right:12px;top:6px;background:none;border:0;color:#94a3b8;font-size:26px;cursor:pointer}
@keyframes cl-pop{from{opacity:0;transform:translateY(20px)}}`,
js:`var p=document.querySelector('.cl-timed'),d=(+p.getAttribute('data-delay')||5)*1000;setTimeout(function(){p.hidden=false},d);p.querySelector('button').addEventListener('click',function(){p.hidden=true});`});

R({c:'modals',n:'Slide-In Corner Box',d:'Small offer box slides in from the bottom-right corner.',l:'Easy',s:'.cl-slidebox',p:'full',
h:`<div style="height:260px"></div><aside class="cl-slidebox"><button aria-label="Close">&times;</button><b>Need help choosing?</b><p>Book a free 15-minute call.</p><a href="#">Book now</a></aside>`,
css:`.cl-slidebox{position:fixed;right:20px;bottom:20px;width:280px;padding:20px;border-radius:16px;background:#141b28;border:1px solid #B9F36B;color:#fff;font-family:system-ui;box-shadow:0 20px 40px rgba(0,0,0,.5);transform:translateX(130%);animation:cl-slin .6s 1s forwards;z-index:999}
.cl-slidebox p{color:#cbd5e1;margin:6px 0 12px;font-size:14px}
.cl-slidebox a{color:#B9F36B;font-weight:800}
.cl-slidebox button{position:absolute;right:10px;top:4px;background:none;border:0;color:#94a3b8;font-size:22px;cursor:pointer}
@keyframes cl-slin{to{transform:none}}`,
js:`document.querySelectorAll('.cl-slidebox button').forEach(function(b){b.addEventListener('click',function(){b.parentNode.style.display='none'})});`});

R({c:'modals',n:'Cookie Consent Banner',d:'Bottom banner with Accept button, remembered in localStorage.',l:'Easy',s:'.cl-cookie',p:'full',
h:`<div style="height:220px"></div><div class="cl-cookie"><p>We use cookies to improve your experience.</p><button>Accept</button></div>`,
css:`.cl-cookie{position:fixed;left:16px;right:16px;bottom:16px;max-width:620px;margin:auto;display:flex;align-items:center;gap:14px;padding:14px 18px;border-radius:14px;background:#141b28;border:1px solid #232c3d;color:#e2e8f0;font:14px system-ui;z-index:999}
.cl-cookie p{margin:0;flex:1}
.cl-cookie button{padding:10px 18px;border:0;border-radius:8px;background:#B9F36B;color:#151719;font-weight:800;cursor:pointer}`,
js:`var c=document.querySelector('.cl-cookie');try{if(localStorage.getItem('cl-cookie-ok'))c.remove()}catch(e){}c.querySelector('button').addEventListener('click',function(){try{localStorage.setItem('cl-cookie-ok','1')}catch(e){}c.remove()});`});

R({c:'modals',n:'Mobile Bottom Sheet',d:'A sheet that slides up from the bottom, perfect for mobile CTAs.',l:'Medium',s:'.cl-sheet',p:'full',
h:`<div style="padding:40px;text-align:center"><button class="cl-sheet-open" style="padding:14px 24px;border:0;border-radius:10px;background:#B9F36B;font-weight:800;cursor:pointer">Show options</button></div><div class="cl-sheet"><div class="cl-sheet-panel"><i></i><h3>Choose your plan</h3><a href="#">Starter &ndash; $19</a><a href="#">Pro &ndash; $49</a></div></div>`,
css:`.cl-sheet{position:fixed;inset:0;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .3s;z-index:9999}
.cl-sheet.is-open{opacity:1;pointer-events:auto}
.cl-sheet-panel{position:absolute;left:0;right:0;bottom:0;padding:16px 22px 30px;border-radius:22px 22px 0 0;background:#141b28;color:#fff;font-family:system-ui;transform:translateY(100%);transition:transform .35s ease}
.cl-sheet.is-open .cl-sheet-panel{transform:none}
.cl-sheet-panel i{display:block;width:44px;height:5px;border-radius:5px;background:#475569;margin:0 auto 14px}
.cl-sheet-panel a{display:block;padding:14px;margin-top:10px;border-radius:12px;background:#151719;color:#B9F36B;font-weight:700;text-decoration:none}
@media (prefers-reduced-motion:reduce){.cl-sheet,.cl-sheet *,.cl-sheet::before,.cl-sheet::after,.cl-sheet *::before,.cl-sheet *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`var s=document.querySelector('.cl-sheet');document.querySelectorAll('.cl-sheet-open').forEach(function(b){b.addEventListener('click',function(){s.classList.add('is-open')})});s.addEventListener('click',function(e){if(e.target===s)s.classList.remove('is-open')});`});

R({c:'modals',n:'Image Lightbox',d:'Click any thumbnail to view it large in an overlay.',l:'Medium',s:'.cl-lightbox',
h:`<div class="cl-lightbox"><img src="{{IMG}}" alt="Shot 1"><img src="{{IMG}}" alt="Shot 2"><img src="{{IMG}}" alt="Shot 3"></div>`,
css:`.cl-lightbox{display:flex;gap:10px}
.cl-lightbox img{width:100px;height:75px;object-fit:cover;border-radius:10px;cursor:zoom-in;transition:transform .2s}
.cl-lightbox img:hover{transform:scale(1.05)}
.cl-lb-overlay{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:rgba(0,0,0,.85);cursor:zoom-out;padding:20px}
.cl-lb-overlay img{max-width:90vw;max-height:85vh;border-radius:14px;animation:cl-pop .25s}
@keyframes cl-pop{from{opacity:0;transform:scale(.9)}}
@media (max-width:319px){.cl-lightbox img{width:min(100px,calc((100vw - 76px)/3));height:auto;aspect-ratio:4/3}}`,
js:`document.querySelectorAll('.cl-lightbox img').forEach(function(img){img.addEventListener('click',function(){var o=document.createElement('div');o.className='cl-lb-overlay';var big=document.createElement('img');big.src=img.src;big.alt=img.alt;o.appendChild(big);o.addEventListener('click',function(){o.remove()});document.body.appendChild(o)})});`});

R({c:'modals',n:'Two-Step Opt-in Popup',d:'Yes/No question first, then the email form. Proven to lift opt-ins.',l:'Advanced',s:'.cl-twostep',p:'full',
h:`<div style="padding:40px;text-align:center"><button class="cl-twostep-open" style="padding:14px 24px;border:0;border-radius:10px;background:#B9F36B;font-weight:800;cursor:pointer">Get the Free Guide</button></div><div class="cl-twostep" hidden><div class="cl-twostep-box"><div data-step="1"><h3>Want more leads this month?</h3><button data-yes>Yes, show me how</button><button data-no class="is-ghost">No thanks</button></div><form data-step="2" hidden><h3>Where should we send it?</h3><input aria-label="Email address" type="email" placeholder="you@email.com" required><button>Send My Guide</button></form></div></div>`,
css:`.cl-twostep{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;background:rgba(0,0,0,.65);padding:20px}
.cl-twostep[hidden],.cl-twostep [hidden]{display:none}
.cl-twostep-box{width:400px;max-width:100%;padding:30px;border-radius:18px;background:#141b28;color:#fff;font-family:system-ui;text-align:center}
.cl-twostep-box h3{margin:0 0 16px}
.cl-twostep-box button,.cl-twostep-box input{display:block;width:100%;box-sizing:border-box;padding:13px;margin-top:10px;border-radius:10px;font-size:16px}
.cl-twostep-box button{border:0;background:#B9F36B;color:#151719;font-weight:800;cursor:pointer}
.cl-twostep-box .is-ghost{background:none;color:#94a3b8;font-weight:500}
.cl-twostep-box input{border:1px solid #2a3446;background:#151719;color:#fff}`,
js:`var w=document.querySelector('.cl-twostep'),s1=w.querySelector('[data-step="1"]'),s2=w.querySelector('[data-step="2"]');document.querySelectorAll('.cl-twostep-open').forEach(function(b){b.addEventListener('click',function(){w.hidden=false;s1.hidden=false;s2.hidden=true})});w.querySelector('[data-yes]').addEventListener('click',function(){s1.hidden=true;s2.hidden=false});w.querySelector('[data-no]').addEventListener('click',function(){w.hidden=true});s2.addEventListener('submit',function(e){e.preventDefault();s2.innerHTML='<h3>\\u2713 Check your inbox!</h3>';setTimeout(function(){w.hidden=true},1500)});w.addEventListener('click',function(e){if(e.target===w)w.hidden=true});`});

/* ============ COUNTDOWN TIMERS ============ */
var CL_CD_CORE=`function pad(n){return String(n).padStart(2,'0')}function parts(ms){ms=Math.max(0,ms);return{d:Math.floor(ms/864e5),h:Math.floor(ms/36e5)%24,m:Math.floor(ms/6e4)%60,s:Math.floor(ms/1e3)%60}}`;

R({c:'countdown',n:'Boxed Countdown to Date',d:'Days / Hours / Minutes / Seconds boxes counting down to a fixed date.',l:'Medium',s:'.cl-cdbox',
h:`<div class="cl-cdbox" data-end="2027-01-01T00:00:00"><div><b data-u="d">00</b><span>Days</span></div><div><b data-u="h">00</b><span>Hours</span></div><div><b data-u="m">00</b><span>Mins</span></div><div><b data-u="s">00</b><span>Secs</span></div></div>`,
css:`.cl-cdbox{display:flex;gap:10px;font-family:system-ui}
.cl-cdbox>div{min-width:74px;padding:14px 8px;border-radius:14px;background:#141b28;border:1px solid #232c3d;text-align:center}
.cl-cdbox b{display:block;font-size:34px;color:#B9F36B;font-variant-numeric:tabular-nums}
.cl-cdbox span{font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:.08em}
@media(max-width:480px){.cl-cdbox{max-width:100%;gap:6px;flex-wrap:wrap;justify-content:center}.cl-cdbox,.cl-cdbox *{box-sizing:border-box}.cl-cdbox>div{flex:1 1 64px;min-width:64px;max-width:74px;padding:12px 4px}.cl-cdbox b{font-size:26px}}
@media (prefers-reduced-motion:reduce){.cl-cdbox,.cl-cdbox *,.cl-cdbox::before,.cl-cdbox::after,.cl-cdbox *::before,.cl-cdbox *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:CL_CD_CORE+`document.querySelectorAll('.cl-cdbox').forEach(function(w){var end=new Date(w.getAttribute('data-end')).getTime();function t(){var p=parts(end-Date.now());w.querySelectorAll('[data-u]').forEach(function(b){b.textContent=pad(p[b.getAttribute('data-u')])})}t();setInterval(t,1000)});`});

R({c:'countdown',n:'Evergreen Visitor Countdown',d:'Each visitor gets their own deadline (e.g. 48 hours from first visit), stored on their device.',l:'Advanced',s:'.cl-evergreen',
h:`<div class="cl-evergreen" data-hours="48">Your discount expires in <b>--:--:--</b></div>`,
css:`.cl-evergreen{padding:14px 20px;border-radius:12px;background:#141b28;border:1px solid #B9F36B;color:#e2e8f0;font:600 16px system-ui}
.cl-evergreen b{color:#B9F36B;font-variant-numeric:tabular-nums;margin-left:6px}
@media (prefers-reduced-motion:reduce){.cl-evergreen,.cl-evergreen *,.cl-evergreen::before,.cl-evergreen::after,.cl-evergreen *::before,.cl-evergreen *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:CL_CD_CORE+`document.querySelectorAll('.cl-evergreen').forEach(function(w){var key='cl-evergreen-'+location.pathname,end;try{end=+localStorage.getItem(key)}catch(e){}if(!end){end=Date.now()+(+w.getAttribute('data-hours')||48)*36e5;try{localStorage.setItem(key,end)}catch(e){}}var b=w.querySelector('b');function t(){var ms=end-Date.now(),p=parts(ms);b.textContent=ms<=0?'Expired':pad(p.d*24+p.h)+':'+pad(p.m)+':'+pad(p.s)}t();setInterval(t,1000)});`});

R({c:'countdown',n:'Inline "Offer Ends In"',d:'Minimal single-line countdown for use inside copy.',l:'Easy',s:'.cl-inlinecd',
h:`<p class="cl-inlinecd" data-end="2027-01-01T00:00:00">Offer ends in <span>--</span></p>`,
css:`.cl-inlinecd{color:#e2e8f0;font:500 17px system-ui;margin:0}.cl-inlinecd span{color:#B9F36B;font-weight:800;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.cl-inlinecd,.cl-inlinecd *,.cl-inlinecd::before,.cl-inlinecd::after,.cl-inlinecd *::before,.cl-inlinecd *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:CL_CD_CORE+`document.querySelectorAll('.cl-inlinecd').forEach(function(w){var end=new Date(w.getAttribute('data-end')).getTime(),s=w.querySelector('span');function t(){var p=parts(end-Date.now());s.textContent=p.d+'d '+pad(p.h)+'h '+pad(p.m)+'m '+pad(p.s)+'s'}t();setInterval(t,1000)});`});

R({c:'countdown',n:'Circular Ring Countdown',d:'SVG ring that empties as the seconds tick away.',l:'Advanced',s:'.cl-ringcd',
h:`<div class="cl-ringcd" data-seconds="60"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="cl-ringcd-bar" cx="60" cy="60" r="52"/></svg><b>60</b></div>`,
css:`.cl-ringcd{position:relative;width:140px;height:140px;font-family:system-ui}
.cl-ringcd svg{width:100%;height:100%;transform:rotate(-90deg)}
.cl-ringcd circle{fill:none;stroke:#232c3d;stroke-width:8}
.cl-ringcd .cl-ringcd-bar{stroke:#B9F36B;stroke-linecap:round;stroke-dasharray:326.7;transition:stroke-dashoffset 1s linear}
.cl-ringcd b{position:absolute;inset:0;display:grid;place-items:center;font-size:36px;color:#fff}
@media (prefers-reduced-motion:reduce){.cl-ringcd,.cl-ringcd *,.cl-ringcd::before,.cl-ringcd::after,.cl-ringcd *::before,.cl-ringcd *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-ringcd').forEach(function(w){var total=+w.getAttribute('data-seconds')||60,left=total,bar=w.querySelector('.cl-ringcd-bar'),b=w.querySelector('b');function t(){b.textContent=left;bar.style.strokeDashoffset=326.7*(1-left/total);if(left>0)left--}t();setInterval(t,1000)});`});

R({c:'countdown',n:'Flip-Style Digits',d:'Dark tiles with a split line and flip animation on change.',l:'Medium',s:'.cl-flipcd',
h:`<div class="cl-flipcd" data-end="2027-01-01T00:00:00"><span data-u="h">00</span><i>:</i><span data-u="m">00</span><i>:</i><span data-u="s">00</span></div>`,
css:`.cl-flipcd{display:flex;align-items:center;gap:6px;font:800 40px system-ui;color:#fff}
.cl-flipcd span{position:relative;padding:10px 12px;border-radius:10px;background:linear-gradient(#1e293b 50%,#141b28 50%);font-variant-numeric:tabular-nums;box-shadow:0 8px 18px rgba(0,0,0,.4)}
.cl-flipcd span::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:#151719}
.cl-flipcd span.is-flip{animation:cl-flp .4s}
.cl-flipcd i{color:#B9F36B;font-style:normal}
@keyframes cl-flp{50%{transform:rotateX(70deg)}}
@media (max-width:319px){:where(body) .cl-flipcd{font-size:30px;gap:4px}.cl-flipcd span{padding:8px}}`,
js:CL_CD_CORE+`document.querySelectorAll('.cl-flipcd').forEach(function(w){var end=new Date(w.getAttribute('data-end')).getTime();function t(){var p=parts(end-Date.now());p.h+=p.d*24;w.querySelectorAll('[data-u]').forEach(function(s){var v=pad(p[s.getAttribute('data-u')]);if(s.textContent!==v){s.textContent=v;s.classList.remove('is-flip');void s.offsetWidth;s.classList.add('is-flip')}})}t();setInterval(t,1000)});`});

R({c:'countdown',n:'Sticky Countdown Bar',d:'Fixed top bar with countdown and CTA that stays visible while scrolling.',l:'Medium',s:'.cl-cdbar',p:'full',
h:`<div class="cl-cdbar" data-end="2027-01-01T00:00:00"><span>Sale ends in <b>--</b></span><a href="#">Get 50% Off</a></div><div style="height:120vh"></div>`,
css:`.cl-cdbar{position:sticky;top:0;z-index:999;display:flex;justify-content:center;align-items:center;gap:16px;flex-wrap:wrap;padding:10px 16px;background:#B9F36B;color:#151719;font:700 15px system-ui}
.cl-cdbar b{font-variant-numeric:tabular-nums}
.cl-cdbar a{background:#151719;color:#B9F36B;padding:8px 14px;border-radius:8px;text-decoration:none}
@media (prefers-reduced-motion:reduce){.cl-cdbar,.cl-cdbar *,.cl-cdbar::before,.cl-cdbar::after,.cl-cdbar *::before,.cl-cdbar *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:CL_CD_CORE+`document.querySelectorAll('.cl-cdbar').forEach(function(w){var end=new Date(w.getAttribute('data-end')).getTime(),b=w.querySelector('b');function t(){var p=parts(end-Date.now());b.textContent=p.d+'d '+pad(p.h)+':'+pad(p.m)+':'+pad(p.s)}t();setInterval(t,1000)});`});

R({c:'countdown',n:'Daily Midnight Countdown',d:'Always counts down to midnight in the visitor\'s time zone. Resets daily.',l:'Easy',s:'.cl-midnight',
h:`<div class="cl-midnight">Today's price ends in <b>--:--:--</b></div>`,
css:`.cl-midnight{padding:12px 18px;border-radius:999px;background:rgba(185,243,107,.1);border:1px solid rgba(185,243,107,.4);color:#e2e8f0;font:600 15px system-ui}
.cl-midnight b{color:#B9F36B;font-variant-numeric:tabular-nums}
@media (prefers-reduced-motion:reduce){.cl-midnight,.cl-midnight *,.cl-midnight::before,.cl-midnight::after,.cl-midnight *::before,.cl-midnight *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:CL_CD_CORE+`document.querySelectorAll('.cl-midnight').forEach(function(w){var b=w.querySelector('b');function t(){var n=new Date(),m=new Date(n);m.setHours(24,0,0,0);var p=parts(m-n);b.textContent=pad(p.h)+':'+pad(p.m)+':'+pad(p.s)}t();setInterval(t,1000)});`});

R({c:'countdown',n:'Countdown with Expiry Action',d:'When time runs out, hides the offer and shows an expired message (or redirects).',l:'Advanced',s:'.cl-expire',
h:`<div class="cl-expire" data-seconds="10" data-redirect=""><div class="cl-expire-live">Bonus disappears in <b>10</b>s <a href="#">Claim Now</a></div><div class="cl-expire-done" hidden>This bonus has expired.</div></div>`,
css:`.cl-expire{font:600 16px system-ui;color:#e2e8f0;padding:16px 20px;border-radius:14px;background:#141b28;border:1px solid #232c3d}
.cl-expire b{color:#B9F36B}
.cl-expire a{margin-left:10px;color:#151719;background:#B9F36B;padding:8px 14px;border-radius:8px;text-decoration:none}
.cl-expire-done{color:#f87171}
@media (prefers-reduced-motion:reduce){.cl-expire,.cl-expire *,.cl-expire::before,.cl-expire::after,.cl-expire *::before,.cl-expire *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`document.querySelectorAll('.cl-expire').forEach(function(w){var left=+w.getAttribute('data-seconds')||60,url=w.getAttribute('data-redirect'),b=w.querySelector('b');var iv=setInterval(function(){left--;b.textContent=left;if(left<=0){clearInterval(iv);if(url){location.href=url;return}w.querySelector('.cl-expire-live').hidden=true;w.querySelector('.cl-expire-done').hidden=false}},1000)});`});
