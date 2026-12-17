/* Codely — batch 5, file 2: Menus, Dropdowns, Popovers, Accordions (expanded), Carousels, Spinners
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ DROPDOWN MENUS ============ */
R({c:'navigation',n:'Searchable Dropdown',d:'Dropdown with built-in search filter for long lists.',l:'Advanced',s:'.cl-dropdown-search',
h:`<div class="cl-dropdown-search"><button type="button" class="trigger">Select Country ▾</button><div class="panel"><input type="text" placeholder="Search…" aria-label="Filter"><ul class="list" role="listbox" aria-label="Countries"></ul></div></div>`,
css:`.cl-dropdown-search{position:relative;display:inline-block;font:400 14px/1.5 Inter,sans-serif}
.cl-dropdown-search .trigger{padding:8px 16px;background:#1e2024;color:#F5F5F0;border:1px solid #333;border-radius:8px;cursor:pointer;font:500 14px Inter,sans-serif}
.cl-dropdown-search .panel{position:absolute;top:calc(100% + 6px);left:0;width:240px;max-width:calc(100vw - 32px);box-sizing:border-box;background:#1a1c1e;border:1px solid #333;border-radius:10px;overflow:hidden;box-shadow:0 12px 32px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:all .2s;z-index:100}
.cl-dropdown-search.open .panel{opacity:1;pointer-events:auto}\n@media (max-width:480px){.cl-dropdown-search .panel{left:50%;translate:-50% 0}}
.cl-dropdown-search input{width:100%;box-sizing:border-box;padding:10px 12px;background:none;border:0;border-bottom:1px solid #222;color:#F5F5F0;font:inherit;outline:none}
.cl-dropdown-search .list{max-height:200px;overflow-y:auto;list-style:none;margin:0;padding:4px}
.cl-dropdown-search .list li{padding:8px 12px;color:#ccc;border-radius:6px;cursor:pointer;transition:background .15s}
.cl-dropdown-search .list li:hover{background:#222;color:#F5F5F0}
@media (prefers-reduced-motion:reduce){.cl-dropdown-search,.cl-dropdown-search *,.cl-dropdown-search::before,.cl-dropdown-search::after,.cl-dropdown-search *::before,.cl-dropdown-search *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-dropdown-search');if(!w)return;var t=w.querySelector('.trigger'),inp=w.querySelector('input'),list=w.querySelector('.list');var items=['Japan','Germany','Brazil','Canada','Australia','France','India','Mexico','Italy','Spain','Sweden','Norway'];items.forEach(function(i){var li=document.createElement('li');li.textContent=i;li.setAttribute('role','option');list.appendChild(li)});t.addEventListener('click',function(e){e.stopPropagation();w.classList.toggle('open');if(w.classList.contains('open'))inp.focus()});inp.addEventListener('input',function(){var q=inp.value.toLowerCase();list.querySelectorAll('li').forEach(function(li){li.style.display=li.textContent.toLowerCase().indexOf(q)>-1?'':'none'})});list.addEventListener('click',function(e){if(e.target.tagName==='LI'){t.textContent=e.target.textContent+' ▾';w.classList.remove('open')}});document.addEventListener('click',function(){w.classList.remove('open')});w.addEventListener('click',function(e){e.stopPropagation()})})()`});

R({c:'navigation',n:'Multi-Select Dropdown',d:'Dropdown with checkboxes for selecting multiple items.',l:'Advanced',s:'.cl-dropdown-multi',
h:`<div class="cl-dropdown-multi"><button type="button" class="trigger">Tags (0 selected) ▾</button><div class="panel"><label><input type="checkbox" value="design"> Design</label><label><input type="checkbox" value="code"> Code</label><label><input type="checkbox" value="motion"> Motion</label><label><input type="checkbox" value="ai"> AI</label><label><input type="checkbox" value="a11y"> Accessibility</label></div></div>`,
css:`.cl-dropdown-multi{position:relative;display:inline-block;font:400 14px/1.5 Inter,sans-serif}
.cl-dropdown-multi .trigger{padding:8px 16px;background:#1e2024;color:#F5F5F0;border:1px solid #333;border-radius:8px;cursor:pointer;font:500 14px Inter,sans-serif}
.cl-dropdown-multi .panel{position:absolute;top:calc(100% + 6px);left:0;min-width:200px;background:#1a1c1e;border:1px solid #333;border-radius:10px;padding:8px;box-shadow:0 12px 32px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:all .2s;z-index:100}
.cl-dropdown-multi.open .panel{opacity:1;pointer-events:auto}
.cl-dropdown-multi label{display:flex;align-items:center;gap:8px;padding:8px 10px;color:#ccc;border-radius:6px;cursor:pointer;transition:background .15s}
.cl-dropdown-multi label:hover{background:#222}
.cl-dropdown-multi input[type="checkbox"]{accent-color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-dropdown-multi,.cl-dropdown-multi *,.cl-dropdown-multi::before,.cl-dropdown-multi::after,.cl-dropdown-multi *::before,.cl-dropdown-multi *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-dropdown-multi');if(!w)return;var t=w.querySelector('.trigger'),p=w.querySelector('.panel');t.addEventListener('click',function(e){e.stopPropagation();w.classList.toggle('open')});p.addEventListener('change',function(){var n=p.querySelectorAll('input:checked').length;t.textContent='Tags ('+n+' selected) ▾'});document.addEventListener('click',function(){w.classList.remove('open')});w.addEventListener('click',function(e){e.stopPropagation()})})()`});

/* ============ POPOVERS ============ */
R({c:'tooltips',n:'Info Popover',d:'Hover-triggered popover with arrow for contextual information.',l:'Medium',s:'.cl-popover',
h:`<span class="cl-popover-wrap">Hover for <button type="button" class="cl-popover-trigger">info ⓘ</button><div class="cl-popover" role="tooltip"><div class="arrow"></div><p><strong>What is this?</strong></p><p>This is a contextual popover with additional information.</p></div></span>`,
css:`.cl-popover-wrap{position:relative;display:inline-block;font:400 14px/1.5 Inter,sans-serif;color:#F5F5F0}
.cl-popover-trigger{background:none;border:0;color:#B9F36B;cursor:pointer;font:inherit;padding:0}
.cl-popover{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);width:240px;padding:14px 16px;background:#1a1c1e;border:1px solid #333;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .2s;z-index:100}
.cl-popover .arrow{position:absolute;bottom:-5px;left:50%;transform:translateX(-50%) rotate(45deg);width:10px;height:10px;background:#1a1c1e;border-right:1px solid #333;border-bottom:1px solid #333}
.cl-popover p{margin:0 0 4px;color:#ccc;font-size:13px}.cl-popover strong{color:#F5F5F0}
.cl-popover-wrap:hover .cl-popover{opacity:1;pointer-events:auto}
@media (prefers-reduced-motion:reduce){.cl-popover,.cl-popover *,.cl-popover::before,.cl-popover::after,.cl-popover *::before,.cl-popover *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'tooltips',n:'Click Popover',d:'Popover that opens on click with close button and richer content.',l:'Medium',s:'.cl-popover-click',
h:`<div class="cl-popover-click"><button type="button" class="trigger">Show Details</button><div class="pop" role="dialog"><button type="button" class="close" aria-label="Close">&times;</button><h4>Details</h4><p>Extended content goes here with more information.</p><a href="#">Learn more →</a></div></div>`,
css:`.cl-popover-click{position:relative;display:inline-block;font:400 14px/1.5 Inter,sans-serif}
.cl-popover-click .trigger{padding:8px 16px;background:#1e2024;color:#F5F5F0;border:1px solid #333;border-radius:8px;cursor:pointer;font:500 14px Inter,sans-serif}
.cl-popover-click .pop{position:absolute;bottom:calc(100% + 10px);left:0;width:260px;padding:16px;background:#1a1c1e;border:1px solid #333;border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:all .2s;z-index:100}
.cl-popover-click.open .pop{opacity:1;pointer-events:auto}\n@media (max-width:480px){.cl-popover-click .pop{left:50%;transform:translateX(-50%);box-sizing:border-box;width:min(260px,calc(100vw - 32px))}}
.cl-popover-click .close{position:absolute;top:8px;right:8px;background:none;border:0;color:#888;font-size:18px;cursor:pointer}
.cl-popover-click h4{margin:0 0 8px;color:#F5F5F0}.cl-popover-click p{color:#aaa;margin:0 0 10px;font-size:13px}
.cl-popover-click a{color:#B9F36B;font-size:13px;text-decoration:none}
@media (prefers-reduced-motion:reduce){.cl-popover-click,.cl-popover-click *,.cl-popover-click::before,.cl-popover-click::after,.cl-popover-click *::before,.cl-popover-click *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-popover-click');if(!w)return;var t=w.querySelector('.trigger'),c=w.querySelector('.close');t.addEventListener('click',function(e){e.stopPropagation();w.classList.toggle('open')});c.addEventListener('click',function(){w.classList.remove('open')});document.addEventListener('click',function(){w.classList.remove('open')});w.addEventListener('click',function(e){e.stopPropagation()})})()`});

/* ============ CAROUSELS ============ */
R({c:'tabs',n:'Card Carousel',d:'Horizontal scrolling card carousel with snap points and navigation arrows.',l:'Medium',s:'.cl-carousel',
h:`<div class="cl-carousel"><button type="button" class="prev" aria-label="Previous">‹</button><div class="track"><div class="card"><h3>Card One</h3><p>First item in the carousel.</p></div><div class="card"><h3>Card Two</h3><p>Second item in the carousel.</p></div><div class="card"><h3>Card Three</h3><p>Third item in the carousel.</p></div><div class="card"><h3>Card Four</h3><p>Fourth item in the carousel.</p></div><div class="card"><h3>Card Five</h3><p>Fifth item in the carousel.</p></div></div><button type="button" class="next" aria-label="Next">›</button></div>`,
css:`.cl-carousel{position:relative;font:400 14px/1.5 Inter,sans-serif;width:100%;max-width:600px}
.cl-carousel .track{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scroll-behavior:smooth;padding:4px;-ms-overflow-style:none;scrollbar-width:none}
.cl-carousel .track::-webkit-scrollbar{display:none}
.cl-carousel .card{flex:0 0 min(220px,80%);box-sizing:border-box;scroll-snap-align:start;padding:20px;background:#1e2024;border-radius:12px;border:1px solid #222}
.cl-carousel .card h3{margin:0 0 8px;color:#F5F5F0;font-size:16px}.cl-carousel .card p{color:#aaa;margin:0;font-size:13px}
.cl-carousel .prev,.cl-carousel .next{position:absolute;top:50%;transform:translateY(-50%);width:36px;height:36px;display:grid;place-items:center;background:#151719;border:1px solid #333;border-radius:50%;color:#F5F5F0;font-size:20px;cursor:pointer;z-index:2;transition:all .2s}
.cl-carousel .prev{left:-18px}.cl-carousel .next{right:-18px}
.cl-carousel .prev:hover,.cl-carousel .next:hover{background:#B9F36B;color:#151719;border-color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-carousel,.cl-carousel *,.cl-carousel::before,.cl-carousel::after,.cl-carousel *::before,.cl-carousel *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media(max-width:480px){.cl-carousel .prev{left:4px}.cl-carousel .next{right:4px}.cl-carousel .card{flex-basis:78%}}`,
js:`(function(){var w=document.querySelector('.cl-carousel');if(!w)return;var t=w.querySelector('.track');w.querySelector('.prev').addEventListener('click',function(){t.scrollBy({left:-240,behavior:'smooth'})});w.querySelector('.next').addEventListener('click',function(){t.scrollBy({left:240,behavior:'smooth'})})})()`});

R({c:'loading',n:'Dots Spinner',d:'Three bouncing dots loading animation.',l:'Easy',s:'.cl-spin-dots',
h:`<div class="cl-spin-dots" role="status" aria-label="Loading"><span></span><span></span><span></span></div>`,
css:`.cl-spin-dots{display:flex;gap:6px}
.cl-spin-dots span{width:10px;height:10px;border-radius:50%;background:#B9F36B;animation:cl-bounce-dot .6s ease-in-out infinite alternate}
.cl-spin-dots span:nth-child(2){animation-delay:.2s}.cl-spin-dots span:nth-child(3){animation-delay:.4s}
@keyframes cl-bounce-dot{0%{transform:translateY(0);opacity:.4}100%{transform:translateY(-10px);opacity:1}}
@media (prefers-reduced-motion:reduce){.cl-spin-dots span{animation:none;opacity:1}}`});

R({c:'loading',n:'Pulse Spinner',d:'Expanding pulsing circle that fades out repeatedly.',l:'Easy',s:'.cl-spin-pulse',
h:`<div class="cl-spin-pulse" role="status" aria-label="Loading"></div>`,
css:`.cl-spin-pulse{width:40px;height:40px;border-radius:50%;background:#B9F36B;animation:cl-pulse-s 1.2s ease-in-out infinite}
@keyframes cl-pulse-s{0%{transform:scale(0);opacity:1}100%{transform:scale(1);opacity:0}}
@media (prefers-reduced-motion:reduce){.cl-spin-pulse{animation:none;opacity:.5}}`});

R({c:'loading',n:'Bar Spinner',d:'Horizontal loading bar that animates back and forth.',l:'Easy',s:'.cl-spin-bar',
h:`<div class="cl-spin-bar" role="status" aria-label="Loading"><div class="fill"></div></div>`,
css:`.cl-spin-bar{width:200px;height:4px;background:#1e2024;border-radius:2px;overflow:hidden}
.cl-spin-bar .fill{width:40%;height:100%;background:#B9F36B;border-radius:2px;animation:cl-bar-slide 1.4s ease-in-out infinite}
@keyframes cl-bar-slide{0%{transform:translateX(-100%)}50%{transform:translateX(250%)}100%{transform:translateX(-100%)}}
@media (prefers-reduced-motion:reduce){.cl-spin-bar,.cl-spin-bar *,.cl-spin-bar::before,.cl-spin-bar::after,.cl-spin-bar *::before,.cl-spin-bar *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

/* ============ SWITCHES ============ */
R({c:'toggles',n:'iOS-Style Toggle',d:'Rounded toggle switch mimicking iOS style with smooth transition.',l:'Easy',s:'.cl-switch-ios',
h:`<label class="cl-switch-ios"><input type="checkbox" checked><span class="track"><span class="thumb"></span></span>Dark Mode</label>`,
css:`.cl-switch-ios{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:500 14px/1 Inter,sans-serif;color:#F5F5F0;user-select:none}
.cl-switch-ios input{display:none}
.cl-switch-ios .track{position:relative;width:44px;height:24px;background:#333;border-radius:12px;transition:background .2s}
.cl-switch-ios .thumb{position:absolute;top:2px;left:2px;width:20px;height:20px;background:#fff;border-radius:50%;transition:transform .2s}
.cl-switch-ios input:checked+.track{background:#B9F36B}
.cl-switch-ios input:checked+.track .thumb{transform:translateX(20px)}
@media (prefers-reduced-motion:reduce){.cl-switch-ios,.cl-switch-ios *,.cl-switch-ios::before,.cl-switch-ios::after,.cl-switch-ios *::before,.cl-switch-ios *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'toggles',n:'Labeled Toggle',d:'Toggle switch with on/off labels inside the track.',l:'Easy',s:'.cl-switch-label',
h:`<label class="cl-switch-label"><input type="checkbox"><span class="track"><span class="on">ON</span><span class="off">OFF</span><span class="thumb"></span></span></label>`,
css:`.cl-switch-label{display:inline-block;cursor:pointer}
.cl-switch-label input{display:none}
.cl-switch-label .track{position:relative;display:flex;align-items:center;width:60px;height:28px;background:#333;border-radius:14px;padding:0 8px;font:700 10px/1 Inter,sans-serif;transition:background .2s}
.cl-switch-label .on{color:#151719;opacity:0;transition:opacity .2s;position:absolute;left:8px}
.cl-switch-label .off{color:#888;position:absolute;right:8px;transition:opacity .2s}
.cl-switch-label .thumb{position:absolute;top:2px;left:2px;width:24px;height:24px;background:#fff;border-radius:50%;transition:transform .2s}
.cl-switch-label input:checked+.track{background:#B9F36B}
.cl-switch-label input:checked+.track .thumb{transform:translateX(32px)}
.cl-switch-label input:checked+.track .on{opacity:1}
.cl-switch-label input:checked+.track .off{opacity:0}
@media (prefers-reduced-motion:reduce){.cl-switch-label,.cl-switch-label *,.cl-switch-label::before,.cl-switch-label::after,.cl-switch-label *::before,.cl-switch-label *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'toggles',n:'Icon Toggle',d:'Toggle switch that swaps between sun and moon icons for theme switching.',l:'Medium',s:'.cl-switch-theme',
h:`<label class="cl-switch-theme"><input type="checkbox"><span class="track"><span class="icon sun">☀️</span><span class="icon moon">🌙</span><span class="thumb"></span></span></label>`,
css:`.cl-switch-theme{display:inline-block;cursor:pointer}
.cl-switch-theme input{display:none}
.cl-switch-theme .track{position:relative;display:flex;align-items:center;justify-content:space-between;width:52px;height:28px;background:#1e2024;border:1px solid #333;border-radius:14px;padding:0 4px;transition:all .2s}
.cl-switch-theme .icon{font-size:14px;line-height:1;z-index:1}
.cl-switch-theme .thumb{position:absolute;top:2px;left:2px;width:22px;height:22px;background:#333;border-radius:50%;transition:transform .3s,background .2s}
.cl-switch-theme input:checked+.track{background:#0f172a;border-color:#334155}
.cl-switch-theme input:checked+.track .thumb{transform:translateX(24px);background:#A78BFA}
@media (prefers-reduced-motion:reduce){.cl-switch-theme,.cl-switch-theme *,.cl-switch-theme::before,.cl-switch-theme::after,.cl-switch-theme *::before,.cl-switch-theme *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ ACCORDIONS (expanded) ============ */
R({c:'faq',n:'Simple Accordion',d:'Clean expandable accordion with plus/minus toggle icons.',l:'Medium',s:'.cl-accordion',
h:`<div class="cl-accordion"><details><summary>What is Codely?<span class="icon"></span></summary><div class="content"><p>Codely is a comprehensive UI component library with 1200+ recipes.</p></div></details><details><summary>Is it free?<span class="icon"></span></summary><div class="content"><p>Yes, Codely is free for personal and commercial use.</p></div></details><details><summary>What frameworks?<span class="icon"></span></summary><div class="content"><p>HTML/CSS, React, Vue, Svelte, and more.</p></div></details></div>`,
css:`.cl-accordion{max-width:500px;font:400 14px/1.6 Inter,sans-serif}
.cl-accordion details{border-bottom:1px solid #222}
.cl-accordion summary{display:flex;justify-content:space-between;align-items:center;padding:16px 0;color:#F5F5F0;font-weight:600;cursor:pointer;list-style:none}
.cl-accordion summary::-webkit-details-marker{display:none}
.cl-accordion .icon{width:20px;height:20px;position:relative;flex-shrink:0}
.cl-accordion .icon::before,.cl-accordion .icon::after{content:"";position:absolute;background:#888;transition:transform .2s}
.cl-accordion .icon::before{width:12px;height:2px;top:9px;left:4px}
.cl-accordion .icon::after{width:2px;height:12px;top:4px;left:9px}
.cl-accordion details[open] .icon::after{transform:rotate(90deg)}
.cl-accordion .content{padding:0 0 16px;color:#aaa}
@media (prefers-reduced-motion:reduce){.cl-accordion,.cl-accordion *,.cl-accordion::before,.cl-accordion::after,.cl-accordion *::before,.cl-accordion *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'faq',n:'Bordered Accordion',d:'Accordion with bordered cards for each item and smooth height animation.',l:'Medium',s:'.cl-accordion-border',
h:`<div class="cl-accordion-border"><div class="item open"><button type="button" class="head">Getting Started <span>−</span></button><div class="body"><p>Install the package and import the components you need.</p></div></div><div class="item"><button type="button" class="head">Configuration <span>+</span></button><div class="body"><p>Customize tokens, themes, and breakpoints.</p></div></div><div class="item"><button type="button" class="head">Deployment <span>+</span></button><div class="body"><p>Deploy to any static host or CDN.</p></div></div></div>`,
css:`.cl-accordion-border{max-width:500px;display:flex;flex-direction:column;gap:8px;font:400 14px/1.6 Inter,sans-serif}
.cl-accordion-border .item{border:1px solid #222;border-radius:10px;overflow:hidden}
.cl-accordion-border .head{display:flex;justify-content:space-between;width:100%;padding:14px 16px;background:none;border:0;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer;text-align:left}
.cl-accordion-border .head:hover{background:#1e2024}
.cl-accordion-border .head span{color:#888}
.cl-accordion-border .body{max-height:0;overflow:hidden;transition:max-height .3s ease,padding .3s;padding:0 16px}
.cl-accordion-border .item.open .body{max-height:200px;padding:0 16px 14px}
.cl-accordion-border .body p{margin:0;color:#aaa}
@media (prefers-reduced-motion:reduce){.cl-accordion-border,.cl-accordion-border *,.cl-accordion-border::before,.cl-accordion-border::after,.cl-accordion-border *::before,.cl-accordion-border *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-accordion-border');if(!w)return;w.addEventListener('click',function(e){var b=e.target.closest('.head');if(!b)return;var item=b.closest('.item');var wasOpen=item.classList.contains('open');w.querySelectorAll('.item').forEach(function(i){i.classList.remove('open');i.querySelector('span').textContent='+'});if(!wasOpen){item.classList.add('open');item.querySelector('span').textContent='−'}})})()`});

/* ============ SPLIT VIEWS ============ */
R({c:'layouts',n:'Resizable Split Pane',d:'Two-pane layout with draggable divider for resizing.',l:'Advanced',s:'.cl-split',
h:`<div class="cl-split"><div class="pane left"><h3>Editor</h3><p>Left pane content.</p></div><div class="divider"></div><div class="pane right"><h3>Preview</h3><p>Right pane content.</p></div></div>`,
css:`.cl-split{display:flex;height:300px;border:1px solid #222;border-radius:12px;overflow:hidden;font:400 14px/1.5 Inter,sans-serif}
.cl-split .pane{padding:16px;overflow:auto}
.cl-split .left{flex:1;background:#151719;min-width:100px}
.cl-split .right{flex:1;background:#1a1c1e;min-width:100px}
.cl-split h3{margin:0 0 8px;color:#F5F5F0;font-size:16px}.cl-split p{color:#aaa;margin:0}
.cl-split .divider{width:6px;background:#222;cursor:col-resize;flex-shrink:0;transition:background .2s}
.cl-split .divider:hover{background:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-split,.cl-split *,.cl-split::before,.cl-split::after,.cl-split *::before,.cl-split *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-split');if(!w)return;var d=w.querySelector('.divider'),l=w.querySelector('.left'),dragging=false;d.addEventListener('mousedown',function(){dragging=true;document.body.style.cursor='col-resize';document.body.style.userSelect='none'});document.addEventListener('mousemove',function(e){if(!dragging)return;var rect=w.getBoundingClientRect();var x=e.clientX-rect.left;var pct=Math.max(15,Math.min(85,(x/rect.width)*100));l.style.flex='0 0 '+pct+'%'});document.addEventListener('mouseup',function(){dragging=false;document.body.style.cursor='';document.body.style.userSelect=''})})()`});

R({c:'layouts',n:'Before/After Image Compare',d:'Slider-based before/after image comparison with draggable handle.',l:'Advanced',s:'.cl-compare-slider',
h:`<div class="cl-compare-slider"><div class="before" style="background:#2a1e3a"></div><div class="after" style="background:#1e3a2a"></div><div class="handle"><div class="line"></div><div class="grip">↔</div><div class="line"></div></div><div class="labels"><span class="label-b">Before</span><span class="label-a">After</span></div></div>`,
css:`.cl-compare-slider{position:relative;width:100%;max-width:500px;aspect-ratio:16/9;overflow:hidden;border-radius:12px;cursor:ew-resize;font:600 12px Inter,sans-serif}
.cl-compare-slider .before,.cl-compare-slider .after{position:absolute;inset:0}
.cl-compare-slider .before{clip-path:inset(0 50% 0 0);z-index:1}
.cl-compare-slider .handle{position:absolute;top:0;bottom:0;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:2}
.cl-compare-slider .line{width:2px;flex:1;background:#F5F5F0}
.cl-compare-slider .grip{width:36px;height:36px;border-radius:50%;background:#F5F5F0;color:#151719;display:grid;place-items:center;font-size:16px;flex-shrink:0}
.cl-compare-slider .labels{position:absolute;bottom:12px;left:12px;right:12px;display:flex;justify-content:space-between;z-index:3;color:#F5F5F0;text-transform:uppercase;letter-spacing:1px}`,
js:`(function(){var w=document.querySelector('.cl-compare-slider');if(!w)return;var b=w.querySelector('.before'),h=w.querySelector('.handle'),dragging=false;w.addEventListener('mousedown',function(){dragging=true});document.addEventListener('mousemove',function(e){if(!dragging)return;var rect=w.getBoundingClientRect();var x=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));b.style.clipPath='inset(0 '+(100-x*100)+'% 0 0)';h.style.left=(x*100)+'%'});document.addEventListener('mouseup',function(){dragging=false})})()`});

/* ============ CODE BLOCKS ============ */
R({c:'text',n:'Terminal Block',d:'Terminal-style code block with prompt symbol and green text.',l:'Easy',s:'.cl-terminal',
h:`<div class="cl-terminal"><div class="header"><span class="dot red"></span><span class="dot yellow"></span><span class="dot green"></span><span class="title">Terminal</span></div><pre><code><span class="prompt">$</span> npm install codely-ui
<span class="prompt">$</span> npm start
<span class="out">Server running at http://localhost:3000</span></code></pre></div>`,
css:`.cl-terminal{background:#0d0f11;border:1px solid #222;border-radius:10px;overflow:hidden;font:400 14px/1.7 "JetBrains Mono",monospace}
.cl-terminal .header{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#151719}
.cl-terminal .dot{width:10px;height:10px;border-radius:50%}.cl-terminal .dot.red{background:#ef4444}.cl-terminal .dot.yellow{background:#eab308}.cl-terminal .dot.green{background:#22c55e}
.cl-terminal .title{margin-left:auto;font:500 11px Inter,sans-serif;color:#666}
.cl-terminal pre{margin:0;padding:16px;color:#B9F36B}
.cl-terminal .prompt{color:#888;user-select:none}.cl-terminal .out{color:#666}`});

/* ============ ASPECT RATIO BOXES ============ */
R({c:'layouts',n:'Aspect Ratio Container',d:'Responsive container maintaining specific aspect ratios using CSS aspect-ratio.',l:'Easy',s:'.cl-ratio',
h:`<div style="display:flex;gap:12px;flex-wrap:wrap"><div class="cl-ratio r16-9"><span>16:9</span></div><div class="cl-ratio r4-3"><span>4:3</span></div><div class="cl-ratio r1-1"><span>1:1</span></div></div>`,
css:`.cl-ratio{display:grid;place-items:center;background:#1e2024;border:1px solid #333;border-radius:8px;width:160px;font:600 14px/1 Inter,sans-serif;color:#888}
.cl-ratio.r16-9{aspect-ratio:16/9}.cl-ratio.r4-3{aspect-ratio:4/3}.cl-ratio.r1-1{aspect-ratio:1}`});

/* ============ SCROLL-TO-TOP ============ */
R({c:'buttons',n:'Scroll To Top Button',d:'Floating button that appears on scroll and smoothly returns to top.',l:'Medium',s:'.cl-scroll-top',
h:`<div class="cl-scroll-top-demo" style="height:200px;overflow:auto;background:#151719;border-radius:12px;padding:20px;position:relative"><p style="color:#888;font:400 14px Inter,sans-serif">Scroll down to see the button…</p><div style="height:600px"></div><button type="button" class="cl-scroll-top" aria-label="Scroll to top">↑</button></div>`,
css:`.cl-scroll-top{position:sticky;bottom:16px;float:right;width:40px;height:40px;display:grid;place-items:center;background:#B9F36B;color:#151719;border:0;border-radius:50%;font-size:18px;font-weight:700;cursor:pointer;opacity:0;transition:opacity .3s,transform .3s;transform:translateY(10px);box-shadow:0 4px 16px rgba(0,0,0,.3)}
.cl-scroll-top.show{opacity:1;transform:translateY(0)}
.cl-scroll-top:hover{background:#a8e250;transform:scale(1.1)}
@media (prefers-reduced-motion:reduce){.cl-scroll-top,.cl-scroll-top *,.cl-scroll-top::before,.cl-scroll-top::after,.cl-scroll-top *::before,.cl-scroll-top *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var demo=document.querySelector('.cl-scroll-top-demo');if(!demo)return;var btn=demo.querySelector('.cl-scroll-top');demo.addEventListener('scroll',function(){btn.classList.toggle('show',demo.scrollTop>100)});btn.addEventListener('click',function(){demo.scrollTo({top:0,behavior:'smooth'})})})()`});

/* ============ QUANTITY SELECTORS ============ */
R({c:'ecommerce',n:'Plus/Minus Counter',d:'Numeric stepper with plus and minus buttons and constrained range.',l:'Medium',s:'.cl-qty',
h:`<div class="cl-qty"><button type="button" class="minus" aria-label="Decrease">−</button><input type="number" value="1" min="1" max="99" aria-label="Quantity"><button type="button" class="plus" aria-label="Increase">+</button></div>`,
css:`.cl-qty{display:inline-flex;align-items:center;border:1px solid #333;border-radius:8px;overflow:hidden;font:500 14px/1 Inter,sans-serif}
.cl-qty button{width:36px;height:36px;display:grid;place-items:center;background:none;border:0;color:#F5F5F0;font-size:18px;cursor:pointer;transition:background .2s}
.cl-qty button:hover{background:#1e2024}
.cl-qty input{width:40px;text-align:center;background:none;border:0;border-left:1px solid #333;border-right:1px solid #333;color:#F5F5F0;font:inherit;outline:none;-moz-appearance:textfield}
.cl-qty input::-webkit-outer-spin-button,.cl-qty input::-webkit-inner-spin-button{-webkit-appearance:none}
@media (prefers-reduced-motion:reduce){.cl-qty,.cl-qty *,.cl-qty::before,.cl-qty::after,.cl-qty *::before,.cl-qty *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-qty');if(!w)return;var inp=w.querySelector('input'),mn=+inp.min||1,mx=+inp.max||99;w.querySelector('.minus').addEventListener('click',function(){var v=Math.max(mn,(+inp.value||1)-1);inp.value=v});w.querySelector('.plus').addEventListener('click',function(){var v=Math.min(mx,(+inp.value||1)+1);inp.value=v})})()`});

/* ============ RADIO CARDS ============ */
R({c:'forms',n:'Plan Selection Card',d:'Card-style radio buttons for plan or option selection with highlight on select.',l:'Medium',s:'.cl-radio-card',
h:`<div class="cl-radio-card-group"><label class="cl-radio-card"><input type="radio" name="plan" value="free" checked><div class="card"><strong>Free</strong><p>5 projects, basic features</p><span class="price">$0/mo</span></div></label><label class="cl-radio-card"><input type="radio" name="plan" value="pro"><div class="card"><strong>Pro</strong><p>Unlimited projects, priority support</p><span class="price">$19/mo</span></div></label><label class="cl-radio-card"><input type="radio" name="plan" value="team"><div class="card"><strong>Team</strong><p>Everything in Pro + team features</p><span class="price">$49/mo</span></div></label></div>`,
css:`.cl-radio-card-group{display:flex;gap:12px;flex-wrap:wrap;font:400 14px/1.5 Inter,sans-serif}
.cl-radio-card{cursor:pointer}
.cl-radio-card input{display:none}
.cl-radio-card .card{padding:20px;background:#1e2024;border:2px solid #333;border-radius:12px;min-width:160px;transition:all .2s}
.cl-radio-card:hover .card{border-color:#666}
.cl-radio-card input:checked+.card{border-color:#B9F36B;background:rgba(185,243,107,.05)}
.cl-radio-card strong{display:block;color:#F5F5F0;font-size:16px;margin-bottom:4px}
.cl-radio-card p{color:#888;margin:0 0 10px;font-size:13px}
.cl-radio-card .price{color:#B9F36B;font:700 18px "Space Grotesk",sans-serif}
@media (prefers-reduced-motion:reduce){.cl-radio-card,.cl-radio-card *,.cl-radio-card::before,.cl-radio-card::after,.cl-radio-card *::before,.cl-radio-card *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});
