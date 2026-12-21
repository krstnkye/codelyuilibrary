/* Codely — batch 15 (expansion): buttons, cards, forms, navigation, layouts, badges,
   alerts, loading, search, empty, stats, tabs, avatars, toggles, calendar, social, countdown.
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0.
   No inline handlers, no class= inside JS strings. */

/* ============ BUTTONS ============ */
R({c:'buttons',n:'Shifting Gradient Border Button',d:'Button with an animated gradient border that shifts colors on hover.',l:'Medium',s:'.cl-gbtn',
h:'<button class="cl-gbtn">Subscribe</button>',
css:`.cl-gbtn{position:relative;padding:12px 32px;font:600 15px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:#151719;border:none;border-radius:12px;cursor:pointer;z-index:0}
.cl-gbtn::before{content:"";position:absolute;inset:-2px;border-radius:14px;background:linear-gradient(135deg,#B9F36B,#A78BFA,#B9F36B);background-size:200% 200%;z-index:-1;animation:cl-gbtn-shift 3s linear infinite}
.cl-gbtn:hover{transform:translateY(-1px)}
@keyframes cl-gbtn-shift{0%{background-position:0 50%}50%{background-position:100% 50%}100%{background-position:0 50%}}
@media(prefers-reduced-motion:reduce){.cl-gbtn::before{animation:none;background-size:100% 100%}.cl-gbtn:hover{transform:none}}
html[data-motion=reduce] .cl-gbtn::before{animation:none;background-size:100% 100%}`});

R({c:'buttons',n:'Split Dropdown Action Button',d:'Button with a primary action and a dropdown arrow for secondary actions.',l:'Medium',s:'.cl-split',
h:'<div class="cl-split"><button class="cl-split-main">Save</button><button class="cl-split-dd" aria-label="More options">&#9662;</button></div>',
css:`.cl-split{display:inline-flex;border-radius:10px;overflow:hidden}
.cl-split-main{padding:10px 24px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;cursor:pointer}
.cl-split-dd{padding:10px 12px;font:600 14px/1 inherit;color:#151719;background:#a3e050;border:none;border-left:1px solid rgba(21,23,25,.15);cursor:pointer}
.cl-split-main:hover{background:#c5f585}.cl-split-dd:hover{background:#b5ec60}`});

R({c:'buttons',n:'Pill Toggle Group',d:'A group of pill-shaped toggle buttons for switching between options.',l:'Easy',s:'.cl-pillgrp',
h:'<div class="cl-pillgrp" role="radiogroup" aria-label="View"><button class="cl-pill on" role="radio" aria-checked="true">Grid</button><button class="cl-pill" role="radio" aria-checked="false">List</button><button class="cl-pill" role="radio" aria-checked="false">Map</button></div>',
css:`.cl-pillgrp{display:inline-flex;gap:4px;padding:4px;background:#1A1D20;border-radius:999px}
.cl-pill{padding:8px 20px;font:500 13px/1 var(--font-ui,Inter,sans-serif);color:#A3AAB0;background:none;border:none;border-radius:999px;cursor:pointer;transition:all .15s}
.cl-pill.on,.cl-pill:hover{color:#151719;background:#B9F36B}
@media(prefers-reduced-motion:reduce){.cl-pill{transition:none}}
html[data-motion=reduce] .cl-pill{transition:none}`});

R({c:'buttons',n:'Icon Fab Button',d:'Floating action button with a plus icon that rotates on hover.',l:'Easy',s:'.cl-fab',
h:'<button class="cl-fab" aria-label="Create new"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg></button>',
css:`.cl-fab{width:56px;height:56px;border-radius:50%;background:#B9F36B;color:#151719;border:none;cursor:pointer;display:grid;place-items:center;box-shadow:0 4px 16px rgba(185,243,107,.3);transition:transform .2s}
.cl-fab:hover{transform:rotate(90deg)}
@media(prefers-reduced-motion:reduce){.cl-fab:hover{transform:none}}
html[data-motion=reduce] .cl-fab:hover{transform:none}`});

R({c:'buttons',n:'Outlined Danger Button',d:'A red outlined button for destructive actions with a confirm state.',l:'Easy',s:'.cl-dngbtn',
h:'<button class="cl-dngbtn">Delete project</button>',
css:`.cl-dngbtn{padding:10px 24px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#FF8A8A;background:none;border:2px solid #FF8A8A;border-radius:10px;cursor:pointer;transition:all .15s}
.cl-dngbtn:hover{background:#FF8A8A;color:#151719}
@media(prefers-reduced-motion:reduce){.cl-dngbtn{transition:none}}`});

/* ============ CARDS ============ */
R({c:'cards',n:'Metric Card with Sparkline',d:'A stats card showing a metric value with a small inline sparkline.',l:'Medium',s:'.cl-mcard',
h:'<div class="cl-mcard"><span class="cl-mcard-label">Revenue</span><span class="cl-mcard-val">$12,480</span><svg class="cl-mcard-spark" viewBox="0 0 80 24"><polyline points="0,20 10,16 20,18 30,10 40,12 50,6 60,8 70,4 80,2" fill="none" stroke="#B9F36B" stroke-width="2"/></svg><span class="cl-mcard-delta pos">+12.3%</span></div>',
css:`.cl-mcard{background:#22272B;border:1px solid #343A3F;border-radius:16px;padding:20px;display:flex;flex-direction:column;gap:4px;min-width:200px}
.cl-mcard-label{font:500 12px/1 var(--font-ui,Inter,sans-serif);color:#899198;text-transform:uppercase;letter-spacing:.06em}
.cl-mcard-val{font:700 28px/1 var(--font-display,Space Grotesk,sans-serif);color:#F5F5F0}
.cl-mcard-spark{width:80px;height:24px;margin:4px 0}
.cl-mcard-delta{font:600 13px/1 var(--font-ui,Inter,sans-serif)}
.cl-mcard-delta.pos{color:#86EFAC}.cl-mcard-delta.neg{color:#FF8A8A}`});

R({c:'cards',n:'Profile Card with Actions',d:'A user profile card with avatar, bio and action buttons.',l:'Medium',s:'.cl-pcard',
h:'<div class="cl-pcard"><div class="cl-pcard-av">JD</div><h3 class="cl-pcard-name">Jane Doe</h3><p class="cl-pcard-role">Product Designer</p><p class="cl-pcard-bio">Crafting intuitive experiences at the intersection of design and engineering.</p><div class="cl-pcard-acts"><button class="cl-pcard-btn pri">Follow</button><button class="cl-pcard-btn">Message</button></div></div>',
css:`.cl-pcard{background:#22272B;border:1px solid #343A3F;border-radius:20px;padding:32px;text-align:center;max-width:320px}
.cl-pcard-av{width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font:700 24px/72px var(--font-display,Space Grotesk,sans-serif);margin:0 auto 16px}
.cl-pcard-name{font:700 20px/1.2 var(--font-display,Space Grotesk,sans-serif);color:#F5F5F0;margin:0 0 4px}
.cl-pcard-role{font:500 13px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B;margin:0 0 12px}
.cl-pcard-bio{font:400 14px/1.5 var(--font-ui,Inter,sans-serif);color:#A3AAB0;margin:0 0 20px}
.cl-pcard-acts{display:flex;gap:8px;justify-content:center}
.cl-pcard-btn{padding:8px 20px;font:600 13px/1 var(--font-ui,Inter,sans-serif);border-radius:8px;border:1px solid #343A3F;background:none;color:#F5F5F0;cursor:pointer}
.cl-pcard-btn.pri{background:#B9F36B;color:#151719;border-color:#B9F36B}`});

R({c:'cards',n:'Notification Card',d:'A compact card for displaying notifications with an icon, message and timestamp.',l:'Easy',s:'.cl-notif',
h:'<div class="cl-notif"><div class="cl-notif-dot"></div><div class="cl-notif-body"><p class="cl-notif-msg">Your export is ready to download.</p><span class="cl-notif-time">2 min ago</span></div><button class="cl-notif-x" aria-label="Dismiss">&times;</button></div>',
css:`.cl-notif{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#22272B;border:1px solid #343A3F;border-radius:12px;max-width:400px}
.cl-notif-dot{width:8px;height:8px;border-radius:50%;background:#B9F36B;flex-shrink:0}
.cl-notif-body{flex:1;min-width:0}
.cl-notif-msg{font:400 14px/1.4 var(--font-ui,Inter,sans-serif);color:#F5F5F0;margin:0}
.cl-notif-time{font:400 12px/1 var(--font-ui,Inter,sans-serif);color:#899198}
.cl-notif-x{background:none;border:none;color:#899198;font-size:18px;cursor:pointer;padding:4px}
.cl-notif-x:hover{color:#F5F5F0}`});

R({c:'cards',n:'Pricing Feature Card',d:'A single pricing tier card with feature list and CTA.',l:'Medium',s:'.cl-prc',
h:'<div class="cl-prc"><span class="cl-prc-badge">Popular</span><h3 class="cl-prc-name">Pro</h3><div class="cl-prc-price"><span class="cl-prc-amt">$29</span><span class="cl-prc-per">/month</span></div><ul class="cl-prc-list"><li>Unlimited projects</li><li>Priority support</li><li>Custom exports</li><li>Team collaboration</li></ul><button class="cl-prc-cta">Get Started</button></div>',
css:`.cl-prc{background:#22272B;border:2px solid #B9F36B;border-radius:20px;padding:32px;max-width:300px;text-align:center;position:relative}
.cl-prc-badge{position:absolute;top:-12px;left:50%;transform:translateX(-50%);padding:4px 16px;background:#B9F36B;color:#151719;font:700 11px/1 var(--font-ui,Inter,sans-serif);border-radius:999px;text-transform:uppercase;letter-spacing:.06em}
.cl-prc-name{font:700 22px/1 var(--font-display,Space Grotesk,sans-serif);color:#F5F5F0;margin:16px 0 8px}
.cl-prc-price{margin:0 0 20px}
.cl-prc-amt{font:800 48px/1 var(--font-display,Space Grotesk,sans-serif);color:#F5F5F0}
.cl-prc-per{font:400 14px/1 var(--font-ui,Inter,sans-serif);color:#899198}
.cl-prc-list{list-style:none;padding:0;margin:0 0 24px;text-align:left}
.cl-prc-list li{padding:8px 0;font:400 14px/1.4 var(--font-ui,Inter,sans-serif);color:#A3AAB0;border-bottom:1px solid #343A3F}
.cl-prc-list li::before{content:"\\2713 ";color:#B9F36B}
.cl-prc-cta{width:100%;padding:12px;font:600 15px/1 var(--font-ui,Inter,sans-serif);background:#B9F36B;color:#151719;border:none;border-radius:10px;cursor:pointer}
.cl-prc-cta:hover{background:#c5f585}`});

R({c:'cards',n:'Quote Testimonial Card',d:'A quote card with attribution for displaying customer testimonials.',l:'Easy',s:'.cl-testi',
h:'<div class="cl-testi"><blockquote class="cl-testi-q">"The component library saved us weeks of frontend work. Quality is top-notch."</blockquote><div class="cl-testi-attr"><div class="cl-testi-av">SR</div><div><span class="cl-testi-name">Sarah Rodriguez</span><span class="cl-testi-role">CTO, Brightwave</span></div></div></div>',
css:`.cl-testi{background:#22272B;border:1px solid #343A3F;border-radius:16px;padding:28px;max-width:420px}
.cl-testi-q{font:400 16px/1.6 var(--font-ui,Inter,sans-serif);color:#F5F5F0;margin:0 0 20px;font-style:italic}
.cl-testi-attr{display:flex;align-items:center;gap:12px}
.cl-testi-av{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#A78BFA,#B9F36B);color:#151719;font:700 14px/40px var(--font-display,Space Grotesk,sans-serif);text-align:center;flex-shrink:0}
.cl-testi-name{display:block;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-testi-role{font:400 12px/1.4 var(--font-ui,Inter,sans-serif);color:#899198}`});

/* ============ FORMS ============ */
R({c:'forms',n:'Animated Floating Label Input',d:'Text input with a label that floats above on focus or when filled.',l:'Medium',s:'.cl-fli',
h:'<div class="cl-fli"><input class="cl-fli-inp" id="cl-fli-1" placeholder=" " type="text"><label class="cl-fli-lbl" for="cl-fli-1">Email address</label></div>',
css:`.cl-fli{position:relative;margin-top:8px}
.cl-fli-inp{width:100%;padding:16px 14px 6px;font:400 15px/1.4 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:#1A1D20;border:1px solid #343A3F;border-radius:10px;outline:none;transition:border-color .15s;box-sizing:border-box}
.cl-fli-inp:focus{border-color:#B9F36B}
.cl-fli-lbl{position:absolute;left:14px;top:12px;font:400 15px/1 var(--font-ui,Inter,sans-serif);color:#899198;pointer-events:none;transition:all .15s}
.cl-fli-inp:focus+.cl-fli-lbl,.cl-fli-inp:not(:placeholder-shown)+.cl-fli-lbl{top:4px;font-size:11px;color:#B9F36B}
@media(prefers-reduced-motion:reduce){.cl-fli-lbl,.cl-fli-inp{transition:none}}`});

R({c:'forms',n:'Multi-Step Form Progress',d:'A step indicator bar showing form completion progress.',l:'Easy',s:'.cl-steps',
h:'<div class="cl-steps"><div class="cl-step done"><span>1</span><label>Details</label></div><div class="cl-step active"><span>2</span><label>Payment</label></div><div class="cl-step"><span>3</span><label>Confirm</label></div></div>',
css:`.cl-steps{display:flex;gap:0;counter-reset:step}
.cl-step{flex:1;text-align:center;position:relative;padding-top:32px}
.cl-step::before{content:"";position:absolute;top:14px;left:0;right:0;height:2px;background:#343A3F}
.cl-step:first-child::before{left:50%}.cl-step:last-child::before{right:50%}
.cl-step span{position:relative;z-index:1;display:inline-flex;width:28px;height:28px;align-items:center;justify-content:center;border-radius:50%;background:#343A3F;color:#899198;font:600 12px/1 var(--font-ui,Inter,sans-serif)}
.cl-step.done span{background:#B9F36B;color:#151719}
.cl-step.active span{background:#A78BFA;color:#151719}
.cl-step.done::before,.cl-step.active::before{background:#B9F36B}
.cl-step label{display:block;margin-top:6px;font:500 12px/1 var(--font-ui,Inter,sans-serif);color:#899198}
.cl-step.active label{color:#F5F5F0}`});

R({c:'forms',n:'Inline Editable Field',d:'A text field that looks like plain text until clicked, then becomes editable.',l:'Medium',s:'.cl-ief',
h:'<div class="cl-ief"><span class="cl-ief-val" contenteditable="true" role="textbox" aria-label="Project name">My Project</span><svg class="cl-ief-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3l4 4L7 21H3v-4L17 3z"/></svg></div>',
css:`.cl-ief{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:8px;border:1px solid transparent;transition:border-color .15s}
.cl-ief:hover,.cl-ief:focus-within{border-color:#343A3F;background:#1A1D20}
.cl-ief-val{font:500 15px/1.4 var(--font-ui,Inter,sans-serif);color:#F5F5F0;outline:none;min-width:60px}
.cl-ief-icon{color:#899198;flex-shrink:0;opacity:.5}
.cl-ief:hover .cl-ief-icon{opacity:1}
@media(prefers-reduced-motion:reduce){.cl-ief{transition:none}}`});

R({c:'forms',n:'Rating Stars Input',d:'An interactive 5-star rating input using radio buttons for accessibility.',l:'Medium',s:'.cl-rstar',
h:'<fieldset class="cl-rstar"><legend class="cl-rstar-legend">Rate this component</legend><label><input type="radio" name="rating" value="5"><span>&#9733;</span></label><label><input type="radio" name="rating" value="4"><span>&#9733;</span></label><label><input type="radio" name="rating" value="3" checked><span>&#9733;</span></label><label><input type="radio" name="rating" value="2"><span>&#9733;</span></label><label><input type="radio" name="rating" value="1"><span>&#9733;</span></label></fieldset>',
css:`.cl-rstar{border:0;padding:0;display:flex;flex-direction:row-reverse;gap:4px;justify-content:flex-end}
.cl-rstar-legend{font:500 13px/1 var(--font-ui,Inter,sans-serif);color:#899198;margin-bottom:8px;display:block;width:100%}
.cl-rstar input{position:absolute;opacity:0;width:0;height:0}
.cl-rstar label span{font-size:28px;color:#343A3F;cursor:pointer;transition:color .1s}
.cl-rstar label:hover span,.cl-rstar label:hover~label span,.cl-rstar input:checked~span,.cl-rstar input:checked+span{color:#F5C76B}
.cl-rstar input:checked~span{color:#F5C76B}
.cl-rstar label:has(input:checked) span,.cl-rstar label:has(input:checked)~label span{color:#F5C76B}
@media(prefers-reduced-motion:reduce){.cl-rstar label span{transition:none}}`});

/* ============ NAVIGATION ============ */
R({c:'navigation',n:'Chevron Breadcrumb Trail',d:'A breadcrumb navigation showing the current page hierarchy.',l:'Easy',s:'.cl-bread',
h:'<nav class="cl-bread" aria-label="Breadcrumb"><ol><li><a href="#">Home</a></li><li><a href="#">Products</a></li><li aria-current="page">Component Library</li></ol></nav>',
css:`.cl-bread ol{display:flex;flex-wrap:wrap;align-items:center;gap:0;list-style:none;padding:0;margin:0}
.cl-bread li{font:400 14px/1 var(--font-ui,Inter,sans-serif);color:#899198}
.cl-bread li+li::before{content:"/";margin:0 10px;color:#454C53}
.cl-bread a{color:#A3AAB0;text-decoration:none}
.cl-bread a:hover{color:#B9F36B}
.cl-bread [aria-current]{color:#F5F5F0;font-weight:500}`});

R({c:'navigation',n:'Bottom Navigation Bar',d:'A mobile-friendly bottom navigation bar with icons and labels.',l:'Medium',s:'.cl-bnav',
h:'<nav class="cl-bnav" aria-label="Main"><a href="#" class="cl-bnav-item on" aria-current="page"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg><span>Home</span></a><a href="#" class="cl-bnav-item"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span>Search</span></a><a href="#" class="cl-bnav-item"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 000-7.78z"/></svg><span>Saved</span></a><a href="#" class="cl-bnav-item"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg><span>Profile</span></a></nav>',
css:`.cl-bnav{display:flex;justify-content:space-around;padding:8px 0 calc(8px + env(safe-area-inset-bottom));background:#1A1D20;border-top:1px solid #343A3F}
.cl-bnav-item{display:flex;flex-direction:column;align-items:center;gap:4px;text-decoration:none;color:#899198;font:500 11px/1 var(--font-ui,Inter,sans-serif);padding:6px 16px}
.cl-bnav-item.on{color:#B9F36B}
.cl-bnav-item:hover{color:#F5F5F0}`,p:'full'});

R({c:'navigation',n:'Sidebar Accordion Menu',d:'A collapsible sidebar menu with nested sections.',l:'Medium',s:'.cl-acmenu',
h:'<nav class="cl-acmenu"><details open><summary>Getting Started</summary><a href="#" class="on">Introduction</a><a href="#">Installation</a><a href="#">Quick Start</a></details><details><summary>Components</summary><a href="#">Buttons</a><a href="#">Cards</a><a href="#">Forms</a></details><details><summary>Guides</summary><a href="#">Theming</a><a href="#">Accessibility</a></details></nav>',
css:`.cl-acmenu{width:240px;padding:12px;background:#1A1D20;border-radius:12px}
.cl-acmenu details{margin-bottom:2px}
.cl-acmenu summary{padding:10px 12px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;cursor:pointer;border-radius:8px;list-style:none}
.cl-acmenu summary:hover{background:#22272B}
.cl-acmenu summary::after{content:"\\25B8";float:right;transition:transform .15s}
.cl-acmenu details[open]>summary::after{transform:rotate(90deg)}
.cl-acmenu a{display:block;padding:8px 12px 8px 28px;font:400 13px/1.3 var(--font-ui,Inter,sans-serif);color:#A3AAB0;text-decoration:none;border-radius:6px}
.cl-acmenu a:hover{background:#22272B;color:#F5F5F0}
.cl-acmenu a.on{color:#B9F36B;background:rgba(185,243,107,.08)}
@media(prefers-reduced-motion:reduce){.cl-acmenu summary::after{transition:none}}`});

R({c:'navigation',n:'Compact Icon Sidebar',d:'A narrow sidebar with icon-only navigation that expands labels on hover.',l:'Advanced',s:'.cl-isb',
h:'<nav class="cl-isb"><a href="#" class="cl-isb-item on" aria-label="Home"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/></svg><span>Home</span></a><a href="#" class="cl-isb-item" aria-label="Analytics"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 20V10M12 20V4M6 20v-6"/></svg><span>Analytics</span></a><a href="#" class="cl-isb-item" aria-label="Settings"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg><span>Settings</span></a></nav>',
css:`.cl-isb{width:60px;padding:12px 8px;background:#1A1D20;border-radius:14px;display:flex;flex-direction:column;gap:4px;transition:width .2s;overflow:hidden}
.cl-isb:hover{width:180px}
.cl-isb-item{display:flex;align-items:center;gap:10px;padding:10px;color:#899198;text-decoration:none;border-radius:8px;font:500 13px/1 var(--font-ui,Inter,sans-serif);overflow:hidden;white-space:nowrap}
.cl-isb-item span{opacity:0;transition:opacity .15s}
.cl-isb:hover .cl-isb-item span{opacity:1}
.cl-isb-item:hover{background:#22272B;color:#F5F5F0}
.cl-isb-item.on{color:#B9F36B}
@media(prefers-reduced-motion:reduce){.cl-isb,.cl-isb-item span{transition:none}}
html[data-motion=reduce] .cl-isb,html[data-motion=reduce] .cl-isb-item span{transition:none}`});

/* ============ LAYOUTS ============ */
R({c:'layouts',n:'Sidebar Page Layout',d:'A responsive page layout with a fixed sidebar and scrollable content area.',l:'Medium',s:'.cl-sblayout',
h:'<div class="cl-sblayout"><aside class="cl-sblayout-sb"><div class="cl-sblayout-logo">Logo</div><nav><a href="#">Dashboard</a><a href="#" class="on">Projects</a><a href="#">Settings</a></nav></aside><main class="cl-sblayout-main"><h2>Projects</h2><p>Your project content goes here.</p></main></div>',
css:`.cl-sblayout{display:grid;grid-template-columns:240px 1fr;min-height:400px;border:1px solid #343A3F;border-radius:16px;overflow:hidden}
.cl-sblayout-sb{background:#1A1D20;padding:20px;border-right:1px solid #343A3F}
.cl-sblayout-logo{font:700 16px/1 var(--font-display,Space Grotesk,sans-serif);color:#B9F36B;margin-bottom:24px}
.cl-sblayout-sb nav a{display:block;padding:10px 12px;font:400 14px/1 var(--font-ui,Inter,sans-serif);color:#A3AAB0;text-decoration:none;border-radius:8px;margin-bottom:2px}
.cl-sblayout-sb nav a:hover{background:#22272B}
.cl-sblayout-sb nav a.on{color:#B9F36B;background:rgba(185,243,107,.08)}
.cl-sblayout-main{padding:32px;background:#151719}
@media(max-width:600px){.cl-sblayout{grid-template-columns:1fr}.cl-sblayout-sb{border-right:none;border-bottom:1px solid #343A3F}}`});

R({c:'layouts',n:'CSS Column Masonry Grid',d:'A CSS-only masonry layout for cards of varying heights.',l:'Easy',s:'.cl-masonry',
h:'<div class="cl-masonry"><div class="cl-mas-item" style="--h:120px">Card 1</div><div class="cl-mas-item" style="--h:180px">Card 2</div><div class="cl-mas-item" style="--h:140px">Card 3</div><div class="cl-mas-item" style="--h:200px">Card 4</div><div class="cl-mas-item" style="--h:160px">Card 5</div><div class="cl-mas-item" style="--h:130px">Card 6</div></div>',
css:`.cl-masonry{columns:3;column-gap:16px}
.cl-mas-item{break-inside:avoid;margin-bottom:16px;padding:20px;height:var(--h,150px);background:#22272B;border:1px solid #343A3F;border-radius:14px;font:500 14px/1.4 var(--font-ui,Inter,sans-serif);color:#F5F5F0;display:flex;align-items:center;justify-content:center}
@media(max-width:768px){.cl-masonry{columns:2}}
@media(max-width:480px){.cl-masonry{columns:1}}`});

R({c:'layouts',n:'Dashboard Header Bar',d:'A top bar with page title, search, and action buttons for dashboard pages.',l:'Easy',s:'.cl-dashbar',
h:'<header class="cl-dashbar"><div><h2 class="cl-dashbar-title">Dashboard</h2><span class="cl-dashbar-sub">Welcome back, Jane</span></div><div class="cl-dashbar-acts"><input class="cl-dashbar-search" type="search" placeholder="Search..." aria-label="Search"><button class="cl-dashbar-btn">+ New Project</button></div></header>',
css:`.cl-dashbar{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;padding:20px 0;border-bottom:1px solid #343A3F}
.cl-dashbar-title{font:700 24px/1 var(--font-display,Space Grotesk,sans-serif);color:#F5F5F0;margin:0}
.cl-dashbar-sub{font:400 13px/1 var(--font-ui,Inter,sans-serif);color:#899198}
.cl-dashbar-acts{display:flex;gap:10px;align-items:center}
.cl-dashbar-search{padding:8px 14px;font:400 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:#1A1D20;border:1px solid #343A3F;border-radius:8px;outline:none;width:200px}
.cl-dashbar-search:focus{border-color:#B9F36B}
.cl-dashbar-btn{padding:8px 18px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:8px;cursor:pointer}
@media (max-width:319px){.cl-dashbar-acts{flex-wrap:wrap;width:100%}.cl-dashbar-search{flex:1 1 120px;width:auto;min-width:0}}`});

/* ============ BADGES ============ */
R({c:'badges',n:'Tag Input with Remove',d:'A tag/chip input that shows selected tags with remove buttons.',l:'Medium',s:'.cl-tags',
h:'<div class="cl-tags"><span class="cl-tag">Design <button aria-label="Remove Design">&times;</button></span><span class="cl-tag">Frontend <button aria-label="Remove Frontend">&times;</button></span><span class="cl-tag">React <button aria-label="Remove React">&times;</button></span><input class="cl-tags-inp" placeholder="Add tag..." aria-label="Add tag"></div>',
css:`.cl-tags{display:flex;flex-wrap:wrap;gap:6px;padding:8px;background:#1A1D20;border:1px solid #343A3F;border-radius:10px;align-items:center}
.cl-tag{display:inline-flex;align-items:center;gap:4px;padding:4px 8px 4px 12px;font:500 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:#22272B;border-radius:6px}
.cl-tag button{background:none;border:none;color:#899198;font-size:14px;cursor:pointer;padding:0 2px;line-height:1}
.cl-tag button:hover{color:#FF8A8A}
.cl-tags-inp{flex:1;min-width:80px;border:none;background:none;color:#F5F5F0;font:400 14px/1 var(--font-ui,Inter,sans-serif);outline:none}`});

R({c:'badges',n:'Semantic Status Badge Set',d:'A collection of status badges with semantic colors.',l:'Easy',s:'.cl-statbg',
h:'<div style="display:flex;gap:8px;flex-wrap:wrap"><span class="cl-statbg success">Active</span><span class="cl-statbg warning">Pending</span><span class="cl-statbg danger">Failed</span><span class="cl-statbg info">Draft</span><span class="cl-statbg neutral">Archived</span></div>',
css:`.cl-statbg{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;font:600 12px/1 var(--font-ui,Inter,sans-serif);border-radius:999px;text-transform:uppercase;letter-spacing:.04em}
.cl-statbg::before{content:"";width:6px;height:6px;border-radius:50%}
.cl-statbg.success{color:#86EFAC;background:rgba(134,239,172,.1)}.cl-statbg.success::before{background:#86EFAC}
.cl-statbg.warning{color:#F5C76B;background:rgba(245,199,107,.1)}.cl-statbg.warning::before{background:#F5C76B}
.cl-statbg.danger{color:#FF8A8A;background:rgba(255,138,138,.1)}.cl-statbg.danger::before{background:#FF8A8A}
.cl-statbg.info{color:#A78BFA;background:rgba(167,139,250,.1)}.cl-statbg.info::before{background:#A78BFA}
.cl-statbg.neutral{color:#899198;background:rgba(137,145,152,.1)}.cl-statbg.neutral::before{background:#899198}`});

/* ============ ALERTS ============ */
R({c:'alerts',n:'Auto-dismiss Toast Stack',d:'Stacked toast notifications with auto-dismiss styling.',l:'Medium',s:'.cl-toasts',
h:'<div class="cl-toasts"><div class="cl-toast success"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>File saved successfully!</span><button class="cl-toast-x" aria-label="Dismiss">&times;</button></div><div class="cl-toast error"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg><span>Upload failed. Please try again.</span><button class="cl-toast-x" aria-label="Dismiss">&times;</button></div></div>',
css:`.cl-toasts{display:flex;flex-direction:column;gap:8px;max-width:380px}
.cl-toast{display:flex;align-items:center;gap:10px;padding:12px 16px;border-radius:10px;background:#22272B;border:1px solid #343A3F}
.cl-toast span{flex:1;font:400 14px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-toast.success svg{color:#86EFAC}
.cl-toast.error svg{color:#FF8A8A}
.cl-toast.warning svg{color:#F5C76B}
.cl-toast-x{background:none;border:none;color:#899198;font-size:18px;cursor:pointer;padding:0 2px}
.cl-toast-x:hover{color:#F5F5F0}`});

/* ============ LOADING ============ */
R({c:'loading',n:'Content Skeleton',d:'A skeleton loading placeholder for content cards.',l:'Easy',s:'.cl-skel',
h:'<div class="cl-skel"><div class="cl-skel-av"></div><div class="cl-skel-lines"><div class="cl-skel-line w80"></div><div class="cl-skel-line w60"></div><div class="cl-skel-line w90"></div></div></div>',
css:`.cl-skel{display:flex;gap:14px;padding:20px;background:#22272B;border-radius:14px;max-width:400px}
.cl-skel-av{width:48px;height:48px;border-radius:50%;background:#2B3136;flex-shrink:0}
.cl-skel-lines{flex:1;display:flex;flex-direction:column;gap:10px}
.cl-skel-line{height:12px;background:#2B3136;border-radius:6px;animation:cl-skel-pulse 1.5s ease-in-out infinite}
.cl-skel-line.w80{width:80%}.cl-skel-line.w60{width:60%}.cl-skel-line.w90{width:90%}
.cl-skel-line:nth-child(2){animation-delay:.15s}
.cl-skel-line:nth-child(3){animation-delay:.3s}
@keyframes cl-skel-pulse{0%,100%{opacity:.4}50%{opacity:1}}
@media(prefers-reduced-motion:reduce){.cl-skel-line{animation:none;opacity:.6}}
html[data-motion=reduce] .cl-skel-line{animation:none;opacity:.6}`});

R({c:'loading',n:'Progress Bar with Label',d:'A determinate progress bar showing percentage completion.',l:'Easy',s:'.cl-pbar',
h:'<div class="cl-pbar"><div class="cl-pbar-head"><span>Uploading...</span><span>73%</span></div><div class="cl-pbar-track"><div class="cl-pbar-fill" style="width:73%" role="progressbar" aria-valuenow="73" aria-valuemin="0" aria-valuemax="100"></div></div></div>',
css:`.cl-pbar{max-width:400px}
.cl-pbar-head{display:flex;justify-content:space-between;margin-bottom:6px;font:500 13px/1 var(--font-ui,Inter,sans-serif);color:#A3AAB0}
.cl-pbar-track{height:8px;background:#2B3136;border-radius:4px;overflow:hidden}
.cl-pbar-fill{height:100%;background:linear-gradient(90deg,#B9F36B,#A78BFA);border-radius:4px;transition:width .3s}
@media(prefers-reduced-motion:reduce){.cl-pbar-fill{transition:none}}`});

/* ============ SEARCH ============ */
R({c:'search',n:'Typeahead Search with Suggestions',d:'A search input that shows suggested results below.',l:'Medium',s:'.cl-srch',
h:'<div class="cl-srch"><div class="cl-srch-bar"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><input type="search" placeholder="Search components..." aria-label="Search"><kbd>Ctrl+K</kbd></div><ul class="cl-srch-list"><li class="cl-srch-item"><span>Glassmorphism Card</span><span class="cl-srch-cat">Cards</span></li><li class="cl-srch-item"><span>Gradient Button</span><span class="cl-srch-cat">Buttons</span></li><li class="cl-srch-item"><span>Glass Pricing Table</span><span class="cl-srch-cat">Pricing</span></li></ul></div>',
css:`.cl-srch{max-width:480px}
.cl-srch-bar{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#1A1D20;border:1px solid #343A3F;border-radius:12px}
.cl-srch-bar svg{color:#899198;flex-shrink:0}
.cl-srch-bar input{flex:1;border:none;background:none;color:#F5F5F0;font:400 14px/1 var(--font-ui,Inter,sans-serif);outline:none}
.cl-srch-bar kbd{font:500 11px/1 var(--font-code,JetBrains Mono,monospace);color:#899198;background:#22272B;padding:2px 6px;border-radius:4px;border:1px solid #343A3F}
.cl-srch-list{list-style:none;padding:4px;margin:4px 0 0;background:#22272B;border:1px solid #343A3F;border-radius:12px}
.cl-srch-item{display:flex;justify-content:space-between;padding:10px 12px;border-radius:8px;cursor:pointer;font:400 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-srch-item:hover{background:#2B3136}
.cl-srch-cat{font-size:12px;color:#899198}
@media (max-width:319px){.cl-srch-bar input{min-width:0;width:100%}}`});

/* ============ EMPTY STATES ============ */
R({c:'empty',n:'Empty Search Results State',d:'An empty state for search results with an illustration and suggestion.',l:'Easy',s:'.cl-nores',
h:'<div class="cl-nores"><svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#454C53" stroke-width="1.5"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/></svg><h3>No results found</h3><p>Try different keywords or check your spelling.</p><button class="cl-nores-btn">Clear search</button></div>',
css:`.cl-nores{text-align:center;padding:48px 24px;max-width:360px;margin:0 auto}
.cl-nores svg{margin-bottom:16px}
.cl-nores h3{font:600 18px/1 var(--font-display,Space Grotesk,sans-serif);color:#F5F5F0;margin:0 0 8px}
.cl-nores p{font:400 14px/1.4 var(--font-ui,Inter,sans-serif);color:#899198;margin:0 0 20px}
.cl-nores-btn{padding:8px 20px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:8px;cursor:pointer}`});

/* ============ STATS ============ */
R({c:'stats',n:'Stat Row with Icons',d:'A horizontal row of stats with icons, values and labels.',l:'Easy',s:'.cl-statrow',
h:'<div class="cl-statrow"><div class="cl-stat"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#B9F36B" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg><span class="cl-stat-val">2,847</span><span class="cl-stat-lbl">Users</span></div><div class="cl-stat"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg><span class="cl-stat-val">12.4k</span><span class="cl-stat-lbl">Views</span></div><div class="cl-stat"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#86EFAC" stroke-width="2"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/></svg><span class="cl-stat-val">+28%</span><span class="cl-stat-lbl">Growth</span></div></div>',
css:`.cl-statrow{display:flex;gap:24px;flex-wrap:wrap}
.cl-stat{display:flex;flex-direction:column;align-items:center;gap:6px;padding:20px 32px;background:#22272B;border:1px solid #343A3F;border-radius:14px;min-width:120px}
.cl-stat-val{font:700 24px/1 var(--font-display,Space Grotesk,sans-serif);color:#F5F5F0}
.cl-stat-lbl{font:500 12px/1 var(--font-ui,Inter,sans-serif);color:#899198;text-transform:uppercase;letter-spacing:.06em}`});

/* ============ TABS ============ */
R({c:'tabs',n:'Rounded Segment Tabs',d:'Rounded segmented tab control with smooth sliding indicator.',l:'Medium',s:'.cl-segtabs',
h:'<div class="cl-segtabs" role="tablist"><button class="cl-segtab on" role="tab" aria-selected="true">Overview</button><button class="cl-segtab" role="tab" aria-selected="false">Features</button><button class="cl-segtab" role="tab" aria-selected="false">Pricing</button></div>',
css:`.cl-segtabs{display:inline-flex;padding:4px;background:#1A1D20;border-radius:12px;gap:2px}
.cl-segtab{padding:10px 24px;font:500 14px/1 var(--font-ui,Inter,sans-serif);color:#899198;background:none;border:none;border-radius:10px;cursor:pointer;transition:all .15s}
.cl-segtab.on{color:#151719;background:#B9F36B}
.cl-segtab:hover:not(.on){color:#F5F5F0;background:#22272B}
@media(prefers-reduced-motion:reduce){.cl-segtab{transition:none}}
@media (max-width:319px){:where(body) .cl-segtabs{flex-wrap:wrap;max-width:100%}.cl-segtab{padding:9px 9px;font-size:13px}}`});

/* ============ AVATARS ============ */
R({c:'avatars',n:'Avatar with Online Badge',d:'A circular avatar image with an online/offline status indicator.',l:'Easy',s:'.cl-avb',
h:'<div style="display:flex;gap:16px"><div class="cl-avb"><div class="cl-avb-img">JD</div><span class="cl-avb-status online" aria-label="Online"></span></div><div class="cl-avb"><div class="cl-avb-img">KL</div><span class="cl-avb-status offline" aria-label="Offline"></span></div><div class="cl-avb"><div class="cl-avb-img">MN</div><span class="cl-avb-status busy" aria-label="Busy"></span></div></div>',
css:`.cl-avb{position:relative;display:inline-block}
.cl-avb-img{width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font:700 18px/48px var(--font-display,Space Grotesk,sans-serif);text-align:center}
.cl-avb-status{position:absolute;bottom:2px;right:2px;width:12px;height:12px;border-radius:50%;border:2px solid #151719}
.cl-avb-status.online{background:#86EFAC}
.cl-avb-status.offline{background:#899198}
.cl-avb-status.busy{background:#FF8A8A}`});

R({c:'avatars',n:'Overlapping Avatar Stack',d:'Overlapping avatar circles for showing team members.',l:'Easy',s:'.cl-avstack',
h:'<div class="cl-avstack"><span class="cl-avs" style="--bg:#B9F36B">AB</span><span class="cl-avs" style="--bg:#A78BFA">CD</span><span class="cl-avs" style="--bg:#86EFAC">EF</span><span class="cl-avs" style="--bg:#F5C76B">GH</span><span class="cl-avs more">+3</span></div>',
css:`.cl-avstack{display:flex}
.cl-avs{width:36px;height:36px;border-radius:50%;background:var(--bg,#343A3F);color:#151719;font:700 13px/36px var(--font-display,Space Grotesk,sans-serif);text-align:center;border:2px solid #151719;margin-left:-8px}
.cl-avs:first-child{margin-left:0}
.cl-avs.more{background:#22272B;color:#899198;font-size:11px}`});

/* ============ TOGGLES ============ */
R({c:'toggles',n:'Labeled Toggle Switch',d:'A toggle switch with on/off label that changes with state.',l:'Easy',s:'.cl-ltog',
h:'<label class="cl-ltog"><input type="checkbox" checked><span class="cl-ltog-track"></span><span class="cl-ltog-label">Notifications</span></label>',
css:`.cl-ltog{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:500 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-ltog input{position:absolute;opacity:0;width:0;height:0}
.cl-ltog-track{position:relative;width:44px;height:24px;background:#343A3F;border-radius:12px;transition:background .15s}
.cl-ltog-track::after{content:"";position:absolute;top:2px;left:2px;width:20px;height:20px;border-radius:50%;background:#F5F5F0;transition:transform .15s}
.cl-ltog input:checked+.cl-ltog-track{background:#B9F36B}
.cl-ltog input:checked+.cl-ltog-track::after{transform:translateX(20px)}
.cl-ltog input:focus-visible+.cl-ltog-track{outline:2px solid #B9F36B;outline-offset:2px}
@media(prefers-reduced-motion:reduce){.cl-ltog-track,.cl-ltog-track::after{transition:none}}`});

/* ============ TOOLTIPS ============ */
R({c:'tooltips',n:'Tooltip on Hover',d:'A pure CSS tooltip that appears on hover with an arrow.',l:'Easy',s:'.cl-tt',
h:'<div style="padding:40px;text-align:center"><button class="cl-tt" data-tip="Copy to clipboard" aria-label="Copy to clipboard">Hover me</button></div>',
css:`.cl-tt{position:relative;padding:8px 20px;font:500 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:#22272B;border:1px solid #343A3F;border-radius:8px;cursor:pointer}
.cl-tt::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);padding:6px 12px;font:400 12px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:#151719;border:1px solid #343A3F;border-radius:6px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .15s}
.cl-tt::before{content:"";position:absolute;bottom:calc(100% + 2px);left:50%;transform:translateX(-50%);border:5px solid transparent;border-top-color:#343A3F;opacity:0;transition:opacity .15s}
.cl-tt:hover::after,.cl-tt:focus-visible::after,.cl-tt:hover::before,.cl-tt:focus-visible::before{opacity:1}
@media(prefers-reduced-motion:reduce){.cl-tt::after,.cl-tt::before{transition:none}}`});

/* ============ DIVIDERS ============ */
R({c:'dividers',n:'Labeled Section Divider',d:'A horizontal divider with a centered label.',l:'Easy',s:'.cl-ldiv',
h:'<div class="cl-ldiv"><span>Or continue with</span></div>',
css:`.cl-ldiv{display:flex;align-items:center;gap:16px;margin:24px 0}
.cl-ldiv::before,.cl-ldiv::after{content:"";flex:1;height:1px;background:#343A3F}
.cl-ldiv span{font:500 13px/1 var(--font-ui,Inter,sans-serif);color:#899198;white-space:nowrap}`});

/* ============ SOCIAL ============ */
R({c:'social',n:'Share Button Row',d:'A row of social sharing buttons with brand colors.',l:'Easy',s:'.cl-share',
h:'<div class="cl-share"><button class="cl-share-btn" aria-label="Share on X" style="--sc:#F5F5F0"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></button><button class="cl-share-btn" aria-label="Share on LinkedIn" style="--sc:#0A66C2"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></button><button class="cl-share-btn" aria-label="Copy link" style="--sc:#B9F36B"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/></svg></button></div>',
css:`.cl-share{display:flex;gap:8px}
.cl-share-btn{width:40px;height:40px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:var(--sc,#F5F5F0);cursor:pointer;display:grid;place-items:center;transition:background .15s}
.cl-share-btn:hover{background:#2B3136;border-color:var(--sc)}
@media(prefers-reduced-motion:reduce){.cl-share-btn{transition:none}}`});

/* ============ COUNTDOWN ============ */
R({c:'countdown',n:'Sale Countdown Timer',d:'A countdown timer showing days, hours, minutes and seconds until a sale ends.',l:'Medium',s:'.cl-cdown',
h:'<div class="cl-cdown"><span class="cl-cdown-label">Sale ends in</span><div class="cl-cdown-digits"><div class="cl-cdown-unit"><span class="cl-cdown-num">02</span><span class="cl-cdown-txt">Days</span></div><span class="cl-cdown-sep">:</span><div class="cl-cdown-unit"><span class="cl-cdown-num">14</span><span class="cl-cdown-txt">Hours</span></div><span class="cl-cdown-sep">:</span><div class="cl-cdown-unit"><span class="cl-cdown-num">37</span><span class="cl-cdown-txt">Min</span></div><span class="cl-cdown-sep">:</span><div class="cl-cdown-unit"><span class="cl-cdown-num">52</span><span class="cl-cdown-txt">Sec</span></div></div></div>',
css:`.cl-cdown{text-align:center;padding:24px}
.cl-cdown-label{font:500 13px/1 var(--font-ui,Inter,sans-serif);color:#899198;text-transform:uppercase;letter-spacing:.08em;display:block;margin-bottom:12px}
.cl-cdown-digits{display:inline-flex;align-items:center;gap:8px}
.cl-cdown-unit{display:flex;flex-direction:column;align-items:center;gap:4px}
.cl-cdown-num{font:800 36px/1 var(--font-display,Space Grotesk,sans-serif);color:#F5F5F0;background:#22272B;border:1px solid #343A3F;border-radius:12px;padding:12px 16px;min-width:60px}
.cl-cdown-txt{font:500 10px/1 var(--font-ui,Inter,sans-serif);color:#899198;text-transform:uppercase;letter-spacing:.06em}
.cl-cdown-sep{font:300 28px/1 var(--font-display,Space Grotesk,sans-serif);color:#454C53}
@media(max-width:480px){.cl-cdown{max-width:100%}.cl-cdown,.cl-cdown *{box-sizing:border-box}.cl-cdown-digits{max-width:100%;min-width:0}.cl-cdown-digits{flex-wrap:wrap}.cl-cdown-unit{max-width:100%;min-width:0}.cl-cdown-unit{width:auto}}`});

/* ============ CALENDAR ============ */
R({c:'calendar',n:'Mini Date Picker',d:'A compact date picker widget showing a month grid.',l:'Advanced',s:'.cl-dpick',
h:'<div class="cl-dpick"><div class="cl-dpick-head"><button class="cl-dpick-nav" aria-label="Previous month">&lsaquo;</button><span>December 2026</span><button class="cl-dpick-nav" aria-label="Next month">&rsaquo;</button></div><div class="cl-dpick-days"><span class="cl-dpick-dow">Su</span><span class="cl-dpick-dow">Mo</span><span class="cl-dpick-dow">Tu</span><span class="cl-dpick-dow">We</span><span class="cl-dpick-dow">Th</span><span class="cl-dpick-dow">Fr</span><span class="cl-dpick-dow">Sa</span><span class="cl-dpick-pad"></span><span class="cl-dpick-pad"></span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span class="cl-dpick-today">13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span><span>22</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span><span>28</span><span>29</span><span>30</span><span>31</span></div></div>',
css:`.cl-dpick{width:280px;padding:16px;background:#22272B;border:1px solid #343A3F;border-radius:14px}
.cl-dpick-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-dpick-nav{background:none;border:none;color:#A3AAB0;font-size:18px;cursor:pointer;padding:4px 8px;border-radius:6px}
.cl-dpick-nav:hover{background:#2B3136}
.cl-dpick-days{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}
.cl-dpick-dow{font:600 11px/1 var(--font-ui,Inter,sans-serif);color:#899198;padding:6px 0}
.cl-dpick-days>span:not(.cl-dpick-dow):not(.cl-dpick-pad){font:400 13px/1 var(--font-ui,Inter,sans-serif);color:#A3AAB0;padding:8px 0;border-radius:8px;cursor:pointer}
.cl-dpick-days>span:not(.cl-dpick-dow):not(.cl-dpick-pad):hover{background:#2B3136;color:#F5F5F0}
.cl-dpick-today{background:#B9F36B !important;color:#151719 !important;font-weight:700 !important}`});
