/* Codely — batch 5, file 1: Breadcrumbs, Steppers, Sidebars, Drawers, Notifications, Chips/Tags
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ BREADCRUMBS ============ */
R({c:'pagination',n:'Slash Breadcrumb',d:'Minimal breadcrumb trail with forward-slash separators and hover underline.',l:'Easy',s:'.cl-bread-slash',
h:`<nav class="cl-bread-slash" aria-label="Breadcrumb"><ol><li><a href="#">Home</a></li><li><a href="#">Products</a></li><li aria-current="page">Headphones</li></ol></nav>`,
css:`.cl-bread-slash ol{display:flex;flex-wrap:wrap;gap:4px;list-style:none;margin:0;padding:0;font:500 14px/1.4 Inter,sans-serif;color:#999}
.cl-bread-slash li+li::before{content:"/";margin-right:4px;color:#666}
.cl-bread-slash a{color:#F5F5F0;text-decoration:none;transition:color .2s}.cl-bread-slash a:hover{color:#B9F36B;text-decoration:underline}
@media (prefers-reduced-motion:reduce){.cl-bread-slash,.cl-bread-slash *,.cl-bread-slash::before,.cl-bread-slash::after,.cl-bread-slash *::before,.cl-bread-slash *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'pagination',n:'Chevron Breadcrumb',d:'Breadcrumb with right-pointing chevron icons between items.',l:'Easy',s:'.cl-bread-chev',
h:`<nav class="cl-bread-chev" aria-label="Breadcrumb"><ol><li><a href="#">Dashboard</a></li><li><a href="#">Settings</a></li><li aria-current="page">Profile</li></ol></nav>`,
css:`.cl-bread-chev ol{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;font:500 14px/1.4 Inter,sans-serif;color:#888}
.cl-bread-chev li+li::before{content:"›";margin-right:6px;font-size:16px;color:#555}
.cl-bread-chev a{color:#F5F5F0;text-decoration:none;transition:color .2s}.cl-bread-chev a:hover{color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-bread-chev,.cl-bread-chev *,.cl-bread-chev::before,.cl-bread-chev::after,.cl-bread-chev *::before,.cl-bread-chev *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'pagination',n:'Pill Breadcrumb',d:'Each breadcrumb step sits inside a pill-shaped chip with active state highlighted.',l:'Easy',s:'.cl-bread-pill',
h:`<nav class="cl-bread-pill" aria-label="Breadcrumb"><ol><li><a href="#">Home</a></li><li><a href="#">Category</a></li><li aria-current="page"><span>Item</span></li></ol></nav>`,
css:`.cl-bread-pill ol{display:flex;flex-wrap:wrap;gap:6px;list-style:none;margin:0;padding:0;font:500 13px/1.4 Inter,sans-serif}
.cl-bread-pill a,.cl-bread-pill span{display:inline-block;padding:5px 14px;border-radius:999px;text-decoration:none;transition:all .2s}
.cl-bread-pill a{background:#1e2024;color:#ccc}.cl-bread-pill a:hover{background:#B9F36B;color:#151719}
.cl-bread-pill [aria-current] span{background:#B9F36B;color:#151719;font-weight:700}
@media (prefers-reduced-motion:reduce){.cl-bread-pill,.cl-bread-pill *,.cl-bread-pill::before,.cl-bread-pill::after,.cl-bread-pill *::before,.cl-bread-pill *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'pagination',n:'Arrow Breadcrumb',d:'Breadcrumb with arrow-shaped items using CSS clip-path, like a progress trail.',l:'Medium',s:'.cl-bread-arrow',
h:`<nav class="cl-bread-arrow" aria-label="Breadcrumb"><ol><li><a href="#">Shipping</a></li><li><a href="#">Payment</a></li><li aria-current="page"><span>Review</span></li></ol></nav>`,
css:`.cl-bread-arrow ol{display:flex;list-style:none;margin:0;padding:0;font:600 13px/1 Inter,sans-serif}
.cl-bread-arrow li{position:relative}
.cl-bread-arrow a,.cl-bread-arrow span{display:block;padding:10px 24px 10px 32px;background:#1e2024;color:#ccc;text-decoration:none;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,0 100%,12px 50%);transition:background .2s,color .2s}
.cl-bread-arrow li:first-child a{padding-left:16px;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,0 100%)}
.cl-bread-arrow a:hover{background:#333;color:#B9F36B}
.cl-bread-arrow [aria-current] span{background:#B9F36B;color:#151719}
@media (prefers-reduced-motion:reduce){.cl-bread-arrow,.cl-bread-arrow *,.cl-bread-arrow::before,.cl-bread-arrow::after,.cl-bread-arrow *::before,.cl-bread-arrow *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media (max-width:319px){.cl-bread-arrow ol{flex-wrap:wrap;font-size:12px}.cl-bread-arrow a,.cl-bread-arrow span{padding:9px 14px 9px 20px}.cl-bread-arrow li:first-child a{padding-left:12px}}`});

R({c:'timeline',n:'Dot Stepper',d:'Minimal dot stepper with active dot enlarged and filled.',l:'Easy',s:'.cl-stepper-dot',
h:`<nav class="cl-stepper-dot" aria-label="Step 2 of 4"><ol><li class="done"></li><li class="active"></li><li></li><li></li></ol></nav>`,
css:`.cl-stepper-dot ol{display:flex;justify-content:center;gap:12px;list-style:none;margin:0;padding:0}
.cl-stepper-dot li{width:10px;height:10px;border-radius:50%;background:#333;transition:all .3s}
.cl-stepper-dot .done{background:#B9F36B}
.cl-stepper-dot .active{width:14px;height:14px;background:#A78BFA;box-shadow:0 0 0 3px rgba(167,139,250,.3)}
@media (prefers-reduced-motion:reduce){.cl-stepper-dot,.cl-stepper-dot *,.cl-stepper-dot::before,.cl-stepper-dot::after,.cl-stepper-dot *::before,.cl-stepper-dot *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'timeline',n:'Bar Stepper',d:'Progress bar stepper showing completion percentage with labeled steps below.',l:'Medium',s:'.cl-stepper-bar',
h:`<div class="cl-stepper-bar" role="progressbar" aria-valuenow="66" aria-valuemin="0" aria-valuemax="100"><div class="track"><div class="fill" style="width:66%"></div></div><div class="labels"><span class="done">Account</span><span class="done">Details</span><span class="active">Review</span></div></div>`,
css:`.cl-stepper-bar{width:100%;max-width:480px;font:500 13px/1.4 Inter,sans-serif}
.cl-stepper-bar .track{height:6px;border-radius:3px;background:#1e2024;overflow:hidden}
.cl-stepper-bar .fill{height:100%;border-radius:3px;background:linear-gradient(90deg,#B9F36B,#A78BFA);transition:width .4s ease}
.cl-stepper-bar .labels{display:flex;justify-content:space-between;margin-top:10px;color:#666}
.cl-stepper-bar .done{color:#B9F36B}.cl-stepper-bar .active{color:#A78BFA;font-weight:700}
@media (prefers-reduced-motion:reduce){.cl-stepper-bar,.cl-stepper-bar *,.cl-stepper-bar::before,.cl-stepper-bar::after,.cl-stepper-bar *::before,.cl-stepper-bar *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'timeline',n:'Icon Stepper',d:'Stepper with icon circles for each step and label below.',l:'Medium',s:'.cl-stepper-icon',
h:`<nav class="cl-stepper-icon" aria-label="Progress"><ol><li class="done"><span>📦</span><small>Pack</small></li><li class="active"><span>🚚</span><small>Ship</small></li><li><span>🏠</span><small>Deliver</small></li></ol></nav>`,
css:`.cl-stepper-icon ol{display:flex;justify-content:center;gap:32px;list-style:none;margin:0;padding:0;font:500 12px/1.4 Inter,sans-serif;color:#888}
.cl-stepper-icon li{display:flex;flex-direction:column;align-items:center;gap:6px;position:relative}
.cl-stepper-icon li+li::before{content:"";position:absolute;top:20px;right:calc(50% + 24px);width:calc(100% - 16px);height:2px;background:#333}
.cl-stepper-icon span{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#1e2024;font-size:20px;position:relative;z-index:1}
.cl-stepper-icon .done span{background:rgba(185,243,107,.15);border:2px solid #B9F36B}
.cl-stepper-icon .active span{background:rgba(167,139,250,.15);border:2px solid #A78BFA;box-shadow:0 0 12px rgba(167,139,250,.3)}
.cl-stepper-icon .done small,.cl-stepper-icon .active small{color:#F5F5F0}
.cl-stepper-icon .done+li::before{background:#B9F36B}`});

/* ============ SIDEBARS ============ */
R({c:'navigation',n:'Icon Sidebar',d:'Narrow sidebar with icon buttons that expand labels on hover.',l:'Medium',s:'.cl-sidebar-icon',
h:`<aside class="cl-sidebar-icon"><nav><a href="#" class="active" aria-label="Home"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9M5 10v10h14V10"/></svg><span>Home</span></a><a href="#" aria-label="Search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><span>Search</span></a><a href="#" aria-label="Settings"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9"/></svg><span>Settings</span></a></nav></aside>`,
css:`.cl-sidebar-icon{width:56px;min-height:320px;background:#151719;border-right:1px solid #222;padding:12px 0;transition:width .25s ease;overflow:hidden}
.cl-sidebar-icon:hover{width:180px}
.cl-sidebar-icon nav{display:flex;flex-direction:column;gap:4px}
.cl-sidebar-icon a{display:flex;align-items:center;gap:12px;padding:10px 16px;color:#888;text-decoration:none;font:500 14px/1 Inter,sans-serif;white-space:nowrap;border-radius:0 8px 8px 0;transition:all .2s}
.cl-sidebar-icon a:hover{background:#1e2024;color:#F5F5F0}
.cl-sidebar-icon a.active{color:#B9F36B;background:rgba(185,243,107,.08)}
.cl-sidebar-icon span{opacity:0;transition:opacity .2s}.cl-sidebar-icon:hover span{opacity:1}
@media (prefers-reduced-motion:reduce){.cl-sidebar-icon,.cl-sidebar-icon *,.cl-sidebar-icon::before,.cl-sidebar-icon::after,.cl-sidebar-icon *::before,.cl-sidebar-icon *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'navigation',n:'Minimal Sidebar',d:'Clean sidebar with text links grouped by section headers.',l:'Easy',s:'.cl-sidebar-min',
h:`<aside class="cl-sidebar-min"><nav><h3>Main</h3><a href="#" class="active">Dashboard</a><a href="#">Projects</a><a href="#">Reports</a><h3>Account</h3><a href="#">Settings</a><a href="#">Billing</a></nav></aside>`,
css:`.cl-sidebar-min{width:220px;min-height:400px;background:#151719;border-right:1px solid #222;padding:20px 16px;font:400 14px/1.6 Inter,sans-serif}
.cl-sidebar-min h3{color:#666;font-size:11px;text-transform:uppercase;letter-spacing:1px;margin:20px 0 8px;padding:0}
.cl-sidebar-min h3:first-child{margin-top:0}
.cl-sidebar-min a{display:block;padding:6px 12px;color:#aaa;text-decoration:none;border-radius:6px;transition:all .2s}
.cl-sidebar-min a:hover{background:#1e2024;color:#F5F5F0}
.cl-sidebar-min a.active{background:rgba(185,243,107,.1);color:#B9F36B;font-weight:600}
@media (prefers-reduced-motion:reduce){.cl-sidebar-min,.cl-sidebar-min *,.cl-sidebar-min::before,.cl-sidebar-min::after,.cl-sidebar-min *::before,.cl-sidebar-min *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'modals',n:'Right Slide Drawer',d:'Off-canvas panel that slides in from the right with overlay backdrop.',l:'Medium',s:'.cl-drawer-right',
h:`<div class="cl-drawer-right"><button type="button" class="trigger">Open Drawer</button><div class="overlay" aria-hidden="true"></div><aside class="panel" role="dialog" aria-label="Drawer"><button type="button" class="close" aria-label="Close">&times;</button><h3>Drawer Title</h3><p>Your content here.</p></aside></div>`,
css:`.cl-drawer-right{position:relative;font:400 14px/1.5 Inter,sans-serif}
.cl-drawer-right .trigger{padding:10px 20px;background:#B9F36B;color:#151719;font-weight:700;border:0;border-radius:8px;cursor:pointer}
.cl-drawer-right .overlay{position:fixed;inset:0;background:rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .3s;z-index:900}
.cl-drawer-right .panel{position:fixed;top:0;right:0;bottom:0;width:min(360px,85vw);background:#1a1c1e;padding:24px;transform:translateX(100%);transition:transform .3s ease;z-index:901;overflow-y:auto}
.cl-drawer-right .close{position:absolute;top:12px;right:12px;background:none;border:0;color:#888;font-size:24px;cursor:pointer;padding:4px 8px}
.cl-drawer-right .close:hover{color:#F5F5F0}
.cl-drawer-right.open .overlay{opacity:1;pointer-events:auto}
.cl-drawer-right.open .panel{transform:translateX(0)}
.cl-drawer-right h3{margin:0 0 16px;color:#F5F5F0;font-size:18px}.cl-drawer-right p{color:#aaa}
@media (prefers-reduced-motion:reduce){.cl-drawer-right,.cl-drawer-right *,.cl-drawer-right::before,.cl-drawer-right::after,.cl-drawer-right *::before,.cl-drawer-right *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-drawer-right');if(!w)return;var t=w.querySelector('.trigger'),o=w.querySelector('.overlay'),c=w.querySelector('.close');function toggle(){w.classList.toggle('open')}t.addEventListener('click',toggle);o.addEventListener('click',toggle);c.addEventListener('click',toggle)})()`});

R({c:'alerts',n:'Toast Notification',d:'Sliding toast notification that appears at the bottom-right and auto-dismisses.',l:'Medium',s:'.cl-toast',
h:`<div class="cl-toast-wrap"><button type="button" class="cl-toast-trigger">Show Toast</button></div>`,
css:`.cl-toast-wrap{font:400 14px/1.5 Inter,sans-serif}
.cl-toast-trigger{padding:10px 20px;background:#B9F36B;color:#151719;font-weight:700;border:0;border-radius:8px;cursor:pointer}
.cl-toast{position:fixed;bottom:24px;right:24px;padding:14px 20px;background:#1e2024;color:#F5F5F0;border-radius:10px;border-left:4px solid #B9F36B;box-shadow:0 8px 32px rgba(0,0,0,.4);transform:translateX(120%);transition:transform .3s ease;z-index:999;font:500 14px Inter,sans-serif}
.cl-toast.show{transform:translateX(0)}
@media (prefers-reduced-motion:reduce){.cl-toast,.cl-toast *,.cl-toast::before,.cl-toast::after,.cl-toast *::before,.cl-toast *::after,.cl-toast-wrap,.cl-toast-wrap *,.cl-toast-wrap::before,.cl-toast-wrap::after,.cl-toast-wrap *::before,.cl-toast-wrap *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-toast-wrap');if(!w)return;var b=w.querySelector('.cl-toast-trigger');b.addEventListener('click',function(){var t=document.createElement('div');t.className='cl-toast';t.textContent='Changes saved successfully!';document.body.appendChild(t);requestAnimationFrame(function(){t.classList.add('show')});setTimeout(function(){t.classList.remove('show');setTimeout(function(){t.remove()},300)},3000)})})()`});

R({c:'alerts',n:'Banner Notification',d:'Full-width top banner for announcements with dismiss button.',l:'Easy',s:'.cl-banner-notify',
h:`<div class="cl-banner-notify" role="alert"><p>🎉 New feature available! <a href="#">Learn more</a></p><button type="button" aria-label="Dismiss">&times;</button></div>`,
css:`.cl-banner-notify{display:flex;align-items:center;justify-content:center;gap:16px;padding:12px 20px;background:linear-gradient(90deg,#B9F36B,#A78BFA);font:600 14px/1.4 Inter,sans-serif;color:#151719}
.cl-banner-notify a{color:#151719;text-underline-offset:3px}
.cl-banner-notify button{background:none;border:0;font-size:20px;cursor:pointer;color:#151719;padding:0 4px;opacity:.7;transition:opacity .2s}
.cl-banner-notify button:hover{opacity:1}
@media (prefers-reduced-motion:reduce){.cl-banner-notify,.cl-banner-notify *,.cl-banner-notify::before,.cl-banner-notify::after,.cl-banner-notify *::before,.cl-banner-notify *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var b=document.querySelector('.cl-banner-notify button');if(b)b.addEventListener('click',function(){b.closest('.cl-banner-notify').remove()})})()`});

R({c:'alerts',n:'Inline Alert Notification',d:'Colored inline notification boxes for success, error, warning, and info states.',l:'Easy',s:'.cl-notify-inline',
h:`<div class="cl-notify-list">\n<div class="cl-notify-inline success" role="alert">✅ Operation completed successfully.</div>
<div class="cl-notify-inline error" role="alert">❌ Something went wrong. Please try again.</div>
<div class="cl-notify-inline warning" role="alert">⚠️ Your session expires in 5 minutes.</div>
<div class="cl-notify-inline info" role="alert">ℹ️ A new update is available.</div>\n</div>`,
css:`.cl-notify-list{width:min(520px,100%)}\n.cl-notify-inline{overflow-wrap:anywhere;padding:12px 16px;border-radius:8px;font:500 14px/1.5 Inter,sans-serif;margin-bottom:8px}
.cl-notify-inline.success{background:rgba(185,243,107,.1);border:1px solid rgba(185,243,107,.3);color:#B9F36B}
.cl-notify-inline.error{background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);color:#ef4444}
.cl-notify-inline.warning{background:rgba(234,179,8,.1);border:1px solid rgba(234,179,8,.3);color:#eab308}
.cl-notify-inline.info{background:rgba(167,139,250,.1);border:1px solid rgba(167,139,250,.3);color:#A78BFA}`});

R({c:'badges',n:'Basic Chip',d:'Simple removable chip with close button.',l:'Easy',s:'.cl-chip',
h:`<span class="cl-chip">Design <button type="button" aria-label="Remove">&times;</button></span>
<span class="cl-chip">Frontend <button type="button" aria-label="Remove">&times;</button></span>
<span class="cl-chip">React <button type="button" aria-label="Remove">&times;</button></span>`,
css:`.cl-chip{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;background:#1e2024;color:#F5F5F0;border-radius:999px;font:500 13px/1 Inter,sans-serif}
.cl-chip button{background:none;border:0;color:#888;font-size:16px;cursor:pointer;padding:0;line-height:1;transition:color .2s}
.cl-chip button:hover{color:#ef4444}
@media (prefers-reduced-motion:reduce){.cl-chip,.cl-chip *,.cl-chip::before,.cl-chip::after,.cl-chip *::before,.cl-chip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'badges',n:'Colored Chip Set',d:'Multi-color chip set with predefined brand colors.',l:'Easy',s:'.cl-chip-color',
h:`<div class="cl-chip-set"><span class="cl-chip-color lime">Active</span><span class="cl-chip-color violet">Review</span><span class="cl-chip-color red">Urgent</span><span class="cl-chip-color gray">Draft</span></div>`,
css:`.cl-chip-set{display:flex;flex-wrap:wrap;gap:8px}
.cl-chip-color{display:inline-block;padding:5px 14px;border-radius:999px;font:600 12px/1 Inter,sans-serif;text-transform:uppercase;letter-spacing:.5px}
.cl-chip-color.lime{background:rgba(185,243,107,.15);color:#B9F36B}
.cl-chip-color.violet{background:rgba(167,139,250,.15);color:#A78BFA}
.cl-chip-color.red{background:rgba(239,68,68,.15);color:#ef4444}
.cl-chip-color.gray{background:rgba(255,255,255,.08);color:#888}`});

R({c:'badges',n:'Toggle Chip Group',d:'Chips that act as toggle buttons for filtering, with selected state.',l:'Medium',s:'.cl-chip-toggle',
h:`<div class="cl-chip-toggle" role="group" aria-label="Filters"><button type="button" class="active">All</button><button type="button">Design</button><button type="button">Code</button><button type="button">Motion</button></div>`,
css:`.cl-chip-toggle{display:flex;flex-wrap:wrap;gap:8px}
.cl-chip-toggle button{padding:7px 16px;background:#1e2024;color:#aaa;border:1px solid #333;border-radius:999px;font:500 13px/1 Inter,sans-serif;cursor:pointer;transition:all .2s}
.cl-chip-toggle button:hover{border-color:#666;color:#F5F5F0}
.cl-chip-toggle button.active{background:#B9F36B;color:#151719;border-color:#B9F36B;font-weight:700}
@media (prefers-reduced-motion:reduce){.cl-chip-toggle,.cl-chip-toggle *,.cl-chip-toggle::before,.cl-chip-toggle::after,.cl-chip-toggle *::before,.cl-chip-toggle *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var g=document.querySelector('.cl-chip-toggle');if(!g)return;g.addEventListener('click',function(e){if(e.target.tagName==='BUTTON'){g.querySelectorAll('button').forEach(function(b){b.classList.remove('active')});e.target.classList.add('active')}})})()`});

R({c:'badges',n:'Avatar Chip',d:'Chip with a small avatar circle before the label.',l:'Easy',s:'.cl-chip-avatar',
h:`<span class="cl-chip-avatar"><span class="av">JD</span>Jane Doe</span>
<span class="cl-chip-avatar"><span class="av" style="background:#A78BFA">AB</span>Alex Brown</span>`,
css:`.cl-chip-avatar{display:inline-flex;align-items:center;gap:8px;padding:4px 14px 4px 4px;background:#1e2024;border-radius:999px;font:500 13px/1 Inter,sans-serif;color:#F5F5F0}
.cl-chip-avatar .av{width:28px;height:28px;border-radius:50%;background:#B9F36B;color:#151719;display:grid;place-items:center;font:700 11px Inter,sans-serif}`});

R({c:'badges',n:'Input Chip',d:'Chip with an input field for adding new tags inline.',l:'Medium',s:'.cl-chip-input',
h:`<div class="cl-chip-input"><span class="tag">HTML <button type="button">&times;</button></span><span class="tag">CSS <button type="button">&times;</button></span><input type="text" placeholder="Add tag…" aria-label="Add tag"></div>`,
css:`.cl-chip-input{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px;background:#1e2024;border:1px solid #333;border-radius:8px;font:400 14px/1.4 Inter,sans-serif;min-height:42px;align-items:center}
.cl-chip-input .tag{display:inline-flex;align-items:center;gap:4px;padding:4px 10px;background:#333;color:#F5F5F0;border-radius:4px;font-size:13px}
.cl-chip-input .tag button{background:none;border:0;color:#888;cursor:pointer;font-size:14px;padding:0;line-height:1}
.cl-chip-input .tag button:hover{color:#ef4444}
.cl-chip-input input{border:0;background:none;color:#F5F5F0;outline:none;flex:1;min-width:80px;font:inherit}`,
js:`(function(){var w=document.querySelector('.cl-chip-input');if(!w)return;var inp=w.querySelector('input');inp.addEventListener('keydown',function(e){if(e.key==='Enter'&&inp.value.trim()){var t=document.createElement('span');t.className='tag';t.innerHTML=inp.value.trim()+' <button type="button">&times;</button>';w.insertBefore(t,inp);inp.value=''}});w.addEventListener('click',function(e){if(e.target.tagName==='BUTTON'&&e.target.closest('.tag'))e.target.closest('.tag').remove()})})()`});

/* ============ SKELETONS ============ */
R({c:'loading',n:'Card Skeleton',d:'Shimmer loading placeholder for a card with image, title, and text.',l:'Easy',s:'.cl-skel-card',
h:`<div class="cl-skel-card"><div class="img"></div><div class="line w80"></div><div class="line w60"></div><div class="line w90"></div></div>`,
css:`.cl-skel-card{width:280px;padding:16px;background:#1e2024;border-radius:12px}
.cl-skel-card .img{height:160px;border-radius:8px;background:#2a2d32;margin-bottom:16px}
.cl-skel-card .line{height:12px;border-radius:6px;background:#2a2d32;margin-bottom:10px}
.cl-skel-card .w80{width:80%}.cl-skel-card .w60{width:60%}.cl-skel-card .w90{width:90%}
.cl-skel-card .img,.cl-skel-card .line{background:linear-gradient(90deg,#2a2d32 25%,#333 50%,#2a2d32 75%);background-size:200% 100%;animation:cl-shimmer 1.5s infinite}
@keyframes cl-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.cl-skel-card,.cl-skel-card *,.cl-skel-card::before,.cl-skel-card::after,.cl-skel-card *::before,.cl-skel-card *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

R({c:'loading',n:'Text Skeleton',d:'Paragraph-shaped skeleton loader with varying line widths.',l:'Easy',s:'.cl-skel-text',
h:`<div class="cl-skel-text"><div class="line"></div><div class="line"></div><div class="line short"></div></div>`,
css:`.cl-skel-text{width:100%;box-sizing:border-box}
.cl-skel-text{max-width:400px}
.cl-skel-text .line{height:14px;border-radius:7px;background:linear-gradient(90deg,#2a2d32 25%,#333 50%,#2a2d32 75%);background-size:200% 100%;animation:cl-shimmer 1.5s infinite;margin-bottom:10px}
.cl-skel-text .short{width:65%}
@keyframes cl-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.cl-skel-text,.cl-skel-text *,.cl-skel-text::before,.cl-skel-text::after,.cl-skel-text *::before,.cl-skel-text *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

R({c:'loading',n:'Avatar Row Skeleton',d:'Skeleton for a user list row with avatar circle and text lines.',l:'Easy',s:'.cl-skel-row',
h:`<div class="cl-skel-row"><div class="av"></div><div class="meta"><div class="line w50"></div><div class="line w30"></div></div></div>`,
css:`.cl-skel-row{display:flex;align-items:center;gap:14px;padding:12px}
.cl-skel-row .av{width:40px;height:40px;border-radius:50%;flex-shrink:0}
.cl-skel-row .meta{flex:1}.cl-skel-row .line{height:12px;border-radius:6px;margin-bottom:8px}
.cl-skel-row .w50{width:50%}.cl-skel-row .w30{width:30%}
.cl-skel-row .av,.cl-skel-row .line{background:linear-gradient(90deg,#2a2d32 25%,#333 50%,#2a2d32 75%);background-size:200% 100%;animation:cl-shimmer 1.5s infinite}
@keyframes cl-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.cl-skel-row,.cl-skel-row *,.cl-skel-row::before,.cl-skel-row::after,.cl-skel-row *::before,.cl-skel-row *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

R({c:'loading',n:'Table Skeleton',d:'Skeleton loader mimicking a data table with rows and columns.',l:'Easy',s:'.cl-skel-table',
h:`<div class="cl-skel-table"><div class="row header"><div class="cell"></div><div class="cell"></div><div class="cell"></div></div><div class="row"><div class="cell"></div><div class="cell"></div><div class="cell"></div></div><div class="row"><div class="cell"></div><div class="cell"></div><div class="cell"></div></div><div class="row"><div class="cell"></div><div class="cell"></div><div class="cell"></div></div></div>`,
css:`.cl-skel-table{max-width:500px}
.cl-skel-table .row{display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px;padding:12px 0;border-bottom:1px solid #222}
.cl-skel-table .row.header{border-bottom:2px solid #333}
.cl-skel-table .cell{height:14px;border-radius:7px;background:linear-gradient(90deg,#2a2d32 25%,#333 50%,#2a2d32 75%);background-size:200% 100%;animation:cl-shimmer 1.5s infinite}
@keyframes cl-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.cl-skel-table,.cl-skel-table *,.cl-skel-table::before,.cl-skel-table::after,.cl-skel-table *::before,.cl-skel-table *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

R({c:'loading',n:'Image Grid Skeleton',d:'Grid of placeholder image boxes with shimmer for a gallery loader.',l:'Easy',s:'.cl-skel-grid',
h:`<div class="cl-skel-grid"><div class="item"></div><div class="item"></div><div class="item"></div><div class="item"></div><div class="item"></div><div class="item"></div></div>`,
css:`.cl-skel-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:400px}
.cl-skel-grid .item{aspect-ratio:1;border-radius:8px;background:linear-gradient(90deg,#2a2d32 25%,#333 50%,#2a2d32 75%);background-size:200% 100%;animation:cl-shimmer 1.5s infinite}
@keyframes cl-shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.cl-skel-grid,.cl-skel-grid *,.cl-skel-grid::before,.cl-skel-grid::after,.cl-skel-grid *::before,.cl-skel-grid *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

/* ============ RIBBONS ============ */
R({c:'badges',n:'Corner Ribbon',d:'Diagonal ribbon in the top-right corner of a card, good for "New" or "Sale" labels.',l:'Easy',s:'.cl-ribbon-corner',
h:`<div class="cl-ribbon-corner"><div class="ribbon">NEW</div><h3>Product Card</h3><p>Some description text here.</p></div>`,
css:`.cl-ribbon-corner{position:relative;padding:24px;background:#1e2024;border-radius:12px;overflow:hidden;max-width:280px;font:400 14px/1.5 Inter,sans-serif;color:#aaa}
.cl-ribbon-corner h3{margin:0 0 8px;color:#F5F5F0}
.cl-ribbon-corner .ribbon{position:absolute;top:16px;right:-32px;width:120px;text-align:center;padding:4px 0;background:#B9F36B;color:#151719;font:700 11px/1 Inter,sans-serif;text-transform:uppercase;letter-spacing:1px;transform:rotate(45deg)}`});

R({c:'scroll',n:'Infinite Scroll Marquee',d:'Continuously scrolling text banner, smooth and infinite.',l:'Easy',s:'.cl-marquee',
h:`<div class="cl-marquee"><div class="track"><span>Codely UI Library — 1200+ Components — Free & Open Source — Ship Faster — </span><span>Codely UI Library — 1200+ Components — Free & Open Source — Ship Faster — </span></div></div>`,
css:`.cl-marquee{overflow:hidden;white-space:nowrap;padding:12px 0;background:#151719;border-top:1px solid #222;border-bottom:1px solid #222}
.cl-marquee .track{display:inline-flex;animation:cl-marquee 20s linear infinite}
.cl-marquee span{display:inline-block;padding:0 24px;font:600 14px/1 "Space Grotesk",sans-serif;color:#888;text-transform:uppercase;letter-spacing:2px}
@keyframes cl-marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.cl-marquee .track{animation:none}}`});

R({c:'scroll',n:'Logo Marquee',d:'Scrolling logo strip for partner or tech stack showcases.',l:'Easy',s:'.cl-marquee-logo',
h:`<div class="cl-marquee-logo"><div class="track"><div class="logo">React</div><div class="logo">Vue</div><div class="logo">Svelte</div><div class="logo">Angular</div><div class="logo">Next.js</div><div class="logo">Nuxt</div><div class="logo">React</div><div class="logo">Vue</div><div class="logo">Svelte</div><div class="logo">Angular</div><div class="logo">Next.js</div><div class="logo">Nuxt</div></div></div>`,
css:`.cl-marquee-logo{overflow:hidden;padding:20px 0;-webkit-mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.cl-marquee-logo .track{display:flex;animation:cl-marquee-l 25s linear infinite;width:max-content}
.cl-marquee-logo .logo{flex-shrink:0;padding:12px 32px;font:700 16px/1 "Space Grotesk",sans-serif;color:#666}
@keyframes cl-marquee-l{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.cl-marquee-logo .track{animation:none}}`});

/* ============ RATINGS ============ */
R({c:'search',n:'Spotlight Search',d:'Cmd+K style command palette overlay with search input and result list.',l:'Advanced',s:'.cl-spotlight',
h:`<div class="cl-spotlight-wrap"><button type="button" class="trigger">⌘K Search</button></div>`,
css:`.cl-spotlight-wrap{font:400 14px/1.5 Inter,sans-serif}
.cl-spotlight-wrap .trigger{padding:8px 16px;background:#1e2024;color:#888;border:1px solid #333;border-radius:8px;font:500 13px Inter,sans-serif;cursor:pointer;transition:all .2s}
.cl-spotlight-wrap .trigger:hover{border-color:#B9F36B;color:#F5F5F0}
.cl-spotlight-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);display:grid;place-items:start center;padding-top:20vh;z-index:9999}
.cl-spotlight{width:min(560px,90vw);background:#1a1c1e;border:1px solid #333;border-radius:12px;overflow:hidden;box-shadow:0 24px 64px rgba(0,0,0,.6)}
.cl-spotlight input{width:100%;box-sizing:border-box;padding:16px 20px;background:none;border:0;border-bottom:1px solid #222;color:#F5F5F0;font:400 16px Inter,sans-serif;outline:none}
.cl-spotlight .results{max-height:300px;overflow-y:auto;padding:8px}
.cl-spotlight .item{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:8px;color:#ccc;cursor:pointer;transition:background .15s}
.cl-spotlight .item:hover,.cl-spotlight .item.active{background:#222;color:#F5F5F0}
.cl-spotlight .item .key{margin-left:auto;padding:2px 8px;background:#333;border-radius:4px;font:500 11px monospace;color:#888}
@media (prefers-reduced-motion:reduce){.cl-spotlight-wrap,.cl-spotlight-wrap *,.cl-spotlight,.cl-spotlight *,.cl-spotlight::before,.cl-spotlight::after,.cl-spotlight *::before,.cl-spotlight *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-spotlight-wrap');if(!w)return;var items=[{n:'Home',k:'H'},{n:'Settings',k:'S'},{n:'Profile',k:'P'},{n:'Components',k:'C'},{n:'Search',k:'/'}];
w.querySelector('.trigger').addEventListener('click',open);document.addEventListener('keydown',function(e){if((e.metaKey||e.ctrlKey)&&e.key==='k'){e.preventDefault();open()}});
function open(){var ov=document.createElement('div');ov.className='cl-spotlight-overlay';var box=document.createElement('div');box.className='cl-spotlight';var inp0=document.createElement('input');inp0.placeholder='Type a command…';inp0.setAttribute('aria-label','Search commands');box.appendChild(inp0);var r=document.createElement('div');r.className='results';render(r,'');box.appendChild(r);ov.appendChild(box);document.body.appendChild(ov);var inp=inp0;inp.focus();inp.addEventListener('input',function(){render(r,inp.value)});ov.addEventListener('click',function(e){if(e.target===ov)ov.remove()});inp.addEventListener('keydown',function(e){if(e.key==='Escape')ov.remove()})}
function render(r,q){r.innerHTML='';items.filter(function(i){return!q||i.n.toLowerCase().indexOf(q.toLowerCase())>-1}).forEach(function(i){var d=document.createElement('div');d.className='item';var a=document.createElement('span');a.textContent=i.n;var b=document.createElement('span');b.className='key';b.textContent=i.k;d.appendChild(a);d.appendChild(b);r.appendChild(d)})}})()`});

/* ============ KEYBOARDS ============ */
R({c:'badges',n:'Keyboard Shortcut Badge',d:'Inline keyboard shortcut display badges like ⌘+K.',l:'Easy',s:'.cl-kbd',
h:`<p style="color:#F5F5F0;font:400 14px Inter,sans-serif">Press <kbd class="cl-kbd">⌘</kbd> + <kbd class="cl-kbd">K</kbd> to open search</p>`,
css:`.cl-kbd{display:inline-block;padding:3px 8px;background:#1e2024;border:1px solid #333;border-bottom-width:2px;border-radius:4px;font:600 12px/1.2 "JetBrains Mono",monospace;color:#ccc;vertical-align:baseline}`});

/* ============ COLOR PICKERS ============ */
R({c:'forms',n:'Simple Color Swatch Picker',d:'Grid of color swatches that can be selected with a checkmark indicator.',l:'Medium',s:'.cl-color-pick',
h:`<div class="cl-color-pick" role="radiogroup" aria-label="Color"><button type="button" style="--c:#B9F36B" class="active" aria-label="Lime"></button><button type="button" style="--c:#A78BFA" aria-label="Violet"></button><button type="button" style="--c:#ef4444" aria-label="Red"></button><button type="button" style="--c:#3b82f6" aria-label="Blue"></button><button type="button" style="--c:#eab308" aria-label="Yellow"></button><button type="button" style="--c:#14b8a6" aria-label="Teal"></button></div>`,
css:`.cl-color-pick{display:flex;flex-wrap:wrap;gap:8px}
.cl-color-pick button{width:36px;height:36px;border-radius:50%;border:2px solid transparent;background:var(--c);cursor:pointer;position:relative;transition:all .2s}
.cl-color-pick button:hover{transform:scale(1.1)}
.cl-color-pick button.active{border-color:#F5F5F0;box-shadow:0 0 0 2px var(--c)}
.cl-color-pick button.active::after{content:"✓";position:absolute;inset:0;display:grid;place-items:center;font-size:14px;font-weight:900;color:#151719}
@media (prefers-reduced-motion:reduce){.cl-color-pick,.cl-color-pick *,.cl-color-pick::before,.cl-color-pick::after,.cl-color-pick *::before,.cl-color-pick *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-color-pick');if(!w)return;w.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;w.querySelectorAll('button').forEach(function(x){x.classList.remove('active')});b.classList.add('active')})})()`});

/* ============ FILE UPLOADERS ============ */
R({c:'forms',n:'Compact File Upload Button',d:'Styled file upload button with selected file name display.',l:'Easy',s:'.cl-upload-btn',
h:`<label class="cl-upload-btn"><input type="file" hidden><span class="btn">Choose File</span><span class="name">No file chosen</span></label>`,
css:`.cl-upload-btn{display:inline-flex;align-items:center;gap:12px;font:400 14px/1 Inter,sans-serif;cursor:pointer}
.cl-upload-btn .btn{padding:8px 16px;background:#B9F36B;color:#151719;font-weight:700;border-radius:8px;transition:background .2s}
.cl-upload-btn:hover .btn{background:#a8e250}
.cl-upload-btn .name{color:#888}
@media (prefers-reduced-motion:reduce){.cl-upload-btn,.cl-upload-btn *,.cl-upload-btn::before,.cl-upload-btn::after,.cl-upload-btn *::before,.cl-upload-btn *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var l=document.querySelector('.cl-upload-btn');if(!l)return;l.querySelector('input').addEventListener('change',function(e){var n=l.querySelector('.name');n.textContent=e.target.files.length?e.target.files[0].name:'No file chosen'})})()`});

/* ============ SLIDERS / RANGES ============ */
R({c:'buttons',n:'Click to Copy',d:'Button that copies text to clipboard and shows a checkmark confirmation.',l:'Easy',s:'.cl-copy-btn',
h:`<button type="button" class="cl-copy-btn" data-copy="npm install codely-ui">📋 Copy Command</button>`,
css:`.cl-copy-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;background:#1e2024;color:#F5F5F0;border:1px solid #333;border-radius:8px;font:500 14px/1 Inter,sans-serif;cursor:pointer;transition:all .2s}
.cl-copy-btn:hover{border-color:#B9F36B;color:#B9F36B}
.cl-copy-btn.copied{border-color:#B9F36B;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-copy-btn,.cl-copy-btn *,.cl-copy-btn::before,.cl-copy-btn::after,.cl-copy-btn *::before,.cl-copy-btn *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var b=document.querySelector('.cl-copy-btn');if(!b)return;b.addEventListener('click',function(){navigator.clipboard.writeText(b.dataset.copy).then(function(){b.textContent='✓ Copied!';b.classList.add('copied');setTimeout(function(){b.textContent='📋 Copy Command';b.classList.remove('copied')},2000)})})})()`});
