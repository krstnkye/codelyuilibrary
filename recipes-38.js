/* Codely — batch 16 (expansion): targeting underrepresented categories.
   print, consent, video, maps, bento, glass, tabs, community, compare,
   social, footers, avatars, search, chat, calendar, team, dividers,
   onboarding, images, countdown.
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0.
   No inline handlers, no class= inside JS strings. */

/* ============ PRINT ============ */
R({c:'print',n:'Print-Ready Invoice',d:'A clean invoice layout optimized for print with page-break controls.',l:'Medium',s:'.cl-inv',
h:'<div class="cl-inv"><div class="cl-inv-head"><h2>Invoice #1042</h2><span>Dec 13, 2026</span></div><table class="cl-inv-tbl"><thead><tr><th>Item</th><th>Qty</th><th>Price</th></tr></thead><tbody><tr><td>UI Kit License</td><td>1</td><td>$49</td></tr><tr><td>Support Plan</td><td>1</td><td>$19</td></tr></tbody><tfoot><tr><td colspan="2">Total</td><td>$68</td></tr></tfoot></table></div>',
css:`.cl-inv{max-width:640px;padding:40px;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:#151719;background:#F5F5F0;border-radius:12px}
.cl-inv-head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:24px;border-bottom:2px solid #151719;padding-bottom:12px}
.cl-inv-head h2{margin:0;font-size:20px}
.cl-inv-tbl{width:100%;border-collapse:collapse}
.cl-inv-tbl th,.cl-inv-tbl td{padding:8px 12px;text-align:left;border-bottom:1px solid rgba(21,23,25,.12)}
.cl-inv-tbl th{font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:rgba(21,23,25,.5)}
.cl-inv-tbl tfoot td{font-weight:700;border-top:2px solid #151719;border-bottom:none}
@media print{.cl-inv{box-shadow:none;border-radius:0;padding:20px;page-break-inside:avoid}}`});

R({c:'print',n:'Collapsible Print Preview',d:'A section that collapses in screen view but expands for print.',l:'Easy',s:'.cl-pprev',
h:'<details class="cl-pprev"><summary>Print preview section</summary><div class="cl-pprev-body"><p>This content expands for print output.</p></div></details>',
css:`.cl-pprev{border:1px solid rgba(21,23,25,.1);border-radius:10px;overflow:hidden}
.cl-pprev summary{padding:12px 16px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:#151719;cursor:pointer;list-style:none}
.cl-pprev summary::marker{display:none}
.cl-pprev-body{padding:16px;color:#151719;background:#F5F5F0}
@media print{.cl-pprev{border:none}.cl-pprev summary{display:block;padding:0 0 8px;background:none;color:#151719;font-size:16px;break-after:avoid;page-break-after:avoid}.cl-pprev-body{display:block!important;padding:0}}`,
js:`(function(){var d=[].slice.call(document.querySelectorAll('.cl-pprev')),was=[];
window.addEventListener('beforeprint',function(){was=d.map(function(x){var o=x.open;x.open=true;return o;});});
window.addEventListener('afterprint',function(){d.forEach(function(x,i){x.open=!!was[i];});});})();`});

R({c:'print',n:'Print Page Header',d:'A header bar with logo placeholder and date that appears only in print.',l:'Easy',s:'.cl-phdr',
h:'<div class="cl-phdr"><span class="cl-phdr-logo">Codely</span><span class="cl-phdr-date">Dec 2026</span></div>',
css:`.cl-phdr{display:none;justify-content:space-between;align-items:center;padding:12px 0;border-bottom:1px solid #151719;margin-bottom:24px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#151719}
@media print{.cl-phdr{display:flex}}`});

/* ============ CONSENT ============ */
R({c:'consent',n:'Bottom Sheet Consent',d:'A privacy consent banner that slides up from the bottom of the viewport.',l:'Medium',s:'.cl-cbot',
h:'<div class="cl-cbot"><p>We use cookies to improve your experience.</p><div class="cl-cbot-actions"><button class="cl-cbot-rej">Reject</button><button class="cl-cbot-acc">Accept all</button></div></div>',
css:`.cl-cbot{position:fixed;bottom:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 24px;background:#151719;border-top:1px solid rgba(185,243,107,.2);z-index:900;animation:cl-cbot-up .3s ease-out}
.cl-cbot p{margin:0;font:14px/1.5 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-cbot-actions{display:flex;gap:8px;flex-shrink:0}
.cl-cbot-rej{padding:8px 16px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:1px solid rgba(245,245,240,.2);border-radius:8px;cursor:pointer}
.cl-cbot-acc{padding:8px 16px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:8px;cursor:pointer}
@keyframes cl-cbot-up{from{transform:translateY(100%)}to{transform:translateY(0)}}
@media(prefers-reduced-motion:reduce){.cl-cbot{animation:none}}
html[data-motion=reduce] .cl-cbot{animation:none}`});

R({c:'consent',n:'Preference Toggle Consent',d:'A consent panel with individual toggle switches for each cookie category.',l:'Medium',s:'.cl-cpref',
h:'<div class="cl-cpref"><h3>Cookie preferences</h3><label class="cl-cpref-row"><span>Essential</span><input type="checkbox" checked disabled><span class="cl-cpref-sw"></span></label><label class="cl-cpref-row"><span>Analytics</span><input type="checkbox"><span class="cl-cpref-sw"></span></label><label class="cl-cpref-row"><span>Marketing</span><input type="checkbox"><span class="cl-cpref-sw"></span></label><button class="cl-cpref-save">Save preferences</button></div>',
css:`.cl-cpref{max-width:360px;padding:24px;background:#151719;border:1px solid rgba(245,245,240,.08);border-radius:14px}
.cl-cpref h3{margin:0 0 16px;font:600 16px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-cpref-row{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(245,245,240,.06);font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;cursor:pointer}
.cl-cpref-row input{position:absolute;opacity:0;width:0;height:0}
.cl-cpref-sw{width:36px;height:20px;background:rgba(245,245,240,.15);border-radius:10px;position:relative;transition:background .2s}
.cl-cpref-sw::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#F5F5F0;transition:transform .2s}
.cl-cpref-row input:checked~.cl-cpref-sw{background:#B9F36B}
.cl-cpref-row input:checked~.cl-cpref-sw::after{transform:translateX(16px)}
.cl-cpref-save{margin-top:16px;width:100%;padding:10px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:8px;cursor:pointer}
@media(prefers-reduced-motion:reduce){.cl-cpref-sw,.cl-cpref-sw::after{transition:none}}
html[data-motion=reduce] .cl-cpref-sw,html[data-motion=reduce] .cl-cpref-sw::after{transition:none}`});

/* ============ VIDEO ============ */
R({c:'video',n:'Video Thumbnail with Play Overlay',d:'A video thumbnail image with a centered play button overlay.',l:'Easy',s:'.cl-vthumb',
h:'<div class="cl-vthumb"><div class="cl-vthumb-ph"></div><button class="cl-vthumb-play" aria-label="Play video">&#9654;</button></div>',
css:`.cl-vthumb{position:relative;width:100%;max-width:480px;aspect-ratio:16/9;border-radius:12px;overflow:hidden;cursor:pointer}
.cl-vthumb-ph{width:100%;height:100%;background:linear-gradient(135deg,#151719 0%,#2a2d32 100%)}
.cl-vthumb-play{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:56px;height:56px;border-radius:50%;background:rgba(185,243,107,.9);border:none;font-size:20px;color:#151719;cursor:pointer;transition:transform .2s,background .2s}
.cl-vthumb:hover .cl-vthumb-play{transform:translate(-50%,-50%) scale(1.1);background:#B9F36B}
@media(prefers-reduced-motion:reduce){.cl-vthumb-play,.cl-vthumb:hover .cl-vthumb-play{transition:none;transform:translate(-50%,-50%)}}
html[data-motion=reduce] .cl-vthumb-play{transition:none}`});

R({c:'video',n:'Minimal Video Progress Bar',d:'A slim progress bar for video playback with buffered and played segments.',l:'Easy',s:'.cl-vprog',
h:'<div class="cl-vprog"><div class="cl-vprog-buf" style="width:65%"></div><div class="cl-vprog-cur" style="width:35%"></div><div class="cl-vprog-dot" style="left:35%"></div></div>',
css:`.cl-vprog{position:relative;width:100%;max-width:480px;height:4px;background:rgba(245,245,240,.1);border-radius:2px;cursor:pointer}
.cl-vprog-buf{position:absolute;top:0;left:0;height:100%;background:rgba(245,245,240,.15);border-radius:2px}
.cl-vprog-cur{position:absolute;top:0;left:0;height:100%;background:#B9F36B;border-radius:2px}
.cl-vprog-dot{position:absolute;top:50%;width:12px;height:12px;background:#B9F36B;border-radius:50%;transform:translate(-50%,-50%);opacity:0;transition:opacity .15s}
.cl-vprog:hover .cl-vprog-dot{opacity:1}
.cl-vprog:hover{height:6px}
@media(prefers-reduced-motion:reduce){.cl-vprog-dot{transition:none}}
html[data-motion=reduce] .cl-vprog-dot{transition:none}`});

/* ============ MAPS ============ */
R({c:'maps',n:'Location Pin Card',d:'A card with a map pin icon, address text, and directions link.',l:'Easy',s:'.cl-locpin',
h:'<div class="cl-locpin"><div class="cl-locpin-icon">&#128205;</div><div class="cl-locpin-info"><strong>Codely HQ</strong><p>123 Creative Ave, Design City</p><a href="#" class="cl-locpin-dir">Get directions &rarr;</a></div></div>',
css:`.cl-locpin{display:flex;gap:14px;padding:16px;background:#151719;border:1px solid rgba(245,245,240,.08);border-radius:12px;max-width:360px}
.cl-locpin-icon{font-size:28px;line-height:1;flex-shrink:0}
.cl-locpin-info strong{font:600 15px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-locpin-info p{margin:4px 0 8px;font:13px/1.4 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.6)}
.cl-locpin-dir{font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B;text-decoration:none}
.cl-locpin-dir:hover{text-decoration:underline}`});

R({c:'maps',n:'Map Legend Panel',d:'A legend panel for map overlays with colored swatches and labels.',l:'Easy',s:'.cl-mleg',
h:'<div class="cl-mleg"><h4>Legend</h4><div class="cl-mleg-row"><span class="cl-mleg-sw" style="background:#B9F36B"></span>Available</div><div class="cl-mleg-row"><span class="cl-mleg-sw" style="background:#A78BFA"></span>Booked</div><div class="cl-mleg-row"><span class="cl-mleg-sw" style="background:rgba(245,245,240,.3)"></span>Closed</div></div>',
css:`.cl-mleg{padding:14px;background:#151719;border:1px solid rgba(245,245,240,.08);border-radius:10px;max-width:200px}
.cl-mleg h4{margin:0 0 10px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;text-transform:uppercase;letter-spacing:.04em}
.cl-mleg-row{display:flex;align-items:center;gap:8px;padding:4px 0;font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.8)}
.cl-mleg-sw{width:12px;height:12px;border-radius:3px;flex-shrink:0}`});

/* ============ BENTO ============ */
R({c:'bento',n:'Four-Tile Bento',d:'A 2x2 bento grid with accent-bordered tiles of varying emphasis.',l:'Easy',s:'.cl-b4',
h:'<div class="cl-b4"><div class="cl-b4-tile cl-b4-accent"><h3>Speed</h3><p>Sub-50ms renders</p></div><div class="cl-b4-tile"><h3>Scale</h3><p>2,000+ components</p></div><div class="cl-b4-tile"><h3>Quality</h3><p>Zero lint errors</p></div><div class="cl-b4-tile cl-b4-accent"><h3>Access</h3><p>WCAG 2.1 AA</p></div></div>',
css:`.cl-b4{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:520px}
.cl-b4-tile{padding:24px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-b4-tile h3{margin:0 0 6px;font:600 16px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-b4-tile p{margin:0;font:14px/1.4 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}
.cl-b4-accent{border-color:rgba(185,243,107,.25);background:linear-gradient(135deg,rgba(185,243,107,.04),transparent)}`});

R({c:'bento',n:'Wide Feature Bento Tile',d:'A wide bento tile spanning two columns with an icon and description.',l:'Easy',s:'.cl-bwide',
h:'<div class="cl-bwide"><span class="cl-bwide-icon">&#9889;</span><div><h3>Lightning-fast previews</h3><p>Every component renders in real time with live code editing.</p></div></div>',
css:`.cl-bwide{display:flex;align-items:center;gap:20px;padding:28px 32px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:16px;max-width:560px}
.cl-bwide-icon{font-size:32px;flex-shrink:0}
.cl-bwide h3{margin:0 0 4px;font:600 17px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-bwide p{margin:0;font:14px/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}`});

/* ============ GLASS ============ */
R({c:'glass',n:'Frosted Stat Chip',d:'A small glassmorphism chip showing a metric value with a subtle backdrop blur.',l:'Easy',s:'.cl-gchip',
h:'<span class="cl-gchip">1,127 components</span>',
css:`.cl-gchip{display:inline-flex;padding:8px 16px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.06);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(245,245,240,.1);border-radius:20px}`});

R({c:'glass',n:'Glass Notification Popover',d:'A glassmorphism notification popover with blur background.',l:'Medium',s:'.cl-gnot',
h:'<div class="cl-gnot"><div class="cl-gnot-row"><span class="cl-gnot-dot"></span><p><strong>New component</strong> added to library</p><time>2m ago</time></div><div class="cl-gnot-row"><span class="cl-gnot-dot cl-gnot-read"></span><p><strong>Export</strong> completed</p><time>1h ago</time></div></div>',
css:`.cl-gnot{max-width:320px;padding:8px;background:rgba(21,23,25,.7);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(245,245,240,.08);border-radius:14px}
.cl-gnot-row{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:8px}
.cl-gnot-row:hover{background:rgba(245,245,240,.04)}
.cl-gnot-dot{width:8px;height:8px;border-radius:50%;background:#B9F36B;flex-shrink:0}
.cl-gnot-read{opacity:.3}
.cl-gnot-row p{flex:1;margin:0;font:13px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-gnot-row strong{font-weight:600}
.cl-gnot-row time{font:11px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4);flex-shrink:0}`});

/* ============ TABS ============ */
R({c:'tabs',n:'Pill Segment Tabs',d:'Rounded pill-shaped tab buttons inside a track, with active highlight.',l:'Easy',s:'.cl-piltab',
h:'<div class="cl-piltab"><button class="cl-piltab-btn cl-piltab-on">All</button><button class="cl-piltab-btn">Components</button><button class="cl-piltab-btn">Templates</button></div>',
css:`.cl-piltab{display:inline-flex;padding:3px;background:rgba(245,245,240,.06);border-radius:10px;gap:2px}
.cl-piltab-btn{padding:8px 18px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55);background:transparent;border:none;border-radius:8px;cursor:pointer;transition:color .15s,background .15s}
.cl-piltab-btn:hover{color:#F5F5F0}
.cl-piltab-on{color:#151719;background:#B9F36B}
@media(prefers-reduced-motion:reduce){.cl-piltab-btn{transition:none}}
html[data-motion=reduce] .cl-piltab-btn{transition:none}`});

R({c:'tabs',n:'Vertical Side Tabs',d:'Vertical tab navigation stacked on the left side with an active indicator line.',l:'Easy',s:'.cl-vtabs',
h:'<div class="cl-vtabs"><button class="cl-vtabs-btn cl-vtabs-on">General</button><button class="cl-vtabs-btn">Appearance</button><button class="cl-vtabs-btn">Notifications</button><button class="cl-vtabs-btn">Security</button></div>',
css:`.cl-vtabs{display:flex;flex-direction:column;gap:2px;max-width:200px;border-right:1px solid rgba(245,245,240,.08);padding-right:12px}
.cl-vtabs-btn{padding:10px 14px;font:14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55);background:transparent;border:none;border-left:2px solid transparent;border-radius:0 6px 6px 0;text-align:left;cursor:pointer;transition:color .15s,background .15s}
.cl-vtabs-btn:hover{color:#F5F5F0;background:rgba(245,245,240,.04)}
.cl-vtabs-on{color:#B9F36B;border-left-color:#B9F36B;background:rgba(185,243,107,.06);font-weight:600}
@media(prefers-reduced-motion:reduce){.cl-vtabs-btn{transition:none}}
html[data-motion=reduce] .cl-vtabs-btn{transition:none}`});

/* ============ COMMUNITY ============ */
R({c:'community',n:'Discussion Thread Preview',d:'A compact preview of a community discussion thread with replies count.',l:'Easy',s:'.cl-dthread',
h:'<div class="cl-dthread"><div class="cl-dthread-head"><strong>Best practices for responsive layouts?</strong><span class="cl-dthread-tag">Question</span></div><p>What patterns do you recommend for handling complex grid layouts on mobile?</p><div class="cl-dthread-meta"><span>12 replies</span><span>&#183;</span><span>3h ago</span></div></div>',
css:`.cl-dthread{padding:16px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:12px;max-width:480px;cursor:pointer;transition:border-color .15s}
.cl-dthread:hover{border-color:rgba(185,243,107,.2)}
.cl-dthread-head{display:flex;align-items:center;gap:10px;margin-bottom:8px}
.cl-dthread-head strong{font:600 15px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0;flex:1}
.cl-dthread-tag{padding:3px 8px;font:600 11px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B;background:rgba(185,243,107,.1);border-radius:4px;text-transform:uppercase}
.cl-dthread p{margin:0 0 10px;font:13px/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.6)}
.cl-dthread-meta{display:flex;gap:6px;font:12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35)}
@media(prefers-reduced-motion:reduce){.cl-dthread{transition:none}}
html[data-motion=reduce] .cl-dthread{transition:none}`});

R({c:'community',n:'Upvote Reaction Row',d:'A row of reaction buttons with upvote counts for community posts.',l:'Easy',s:'.cl-upvrow',
h:'<div class="cl-upvrow"><button class="cl-upv cl-upv-on">&#9650; 24</button><button class="cl-upv">&#128293; 8</button><button class="cl-upv">&#128079; 15</button></div>',
css:`.cl-upvrow{display:flex;gap:6px}
.cl-upv{padding:6px 12px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55);background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.08);border-radius:8px;cursor:pointer;transition:background .15s}
.cl-upv:hover{background:rgba(245,245,240,.08)}
.cl-upv-on{color:#B9F36B;border-color:rgba(185,243,107,.25);background:rgba(185,243,107,.08)}
@media(prefers-reduced-motion:reduce){.cl-upv{transition:none}}
html[data-motion=reduce] .cl-upv{transition:none}`});

/* ============ COMPARE ============ */
R({c:'compare',n:'Side-by-Side Feature Compare',d:'A two-column comparison layout highlighting differences between plans or products.',l:'Medium',s:'.cl-sbs',
h:'<div class="cl-sbs"><div class="cl-sbs-col"><h3>Free</h3><ul><li>100 components</li><li>Basic export</li><li class="cl-sbs-no">No AI features</li></ul></div><div class="cl-sbs-col cl-sbs-hl"><h3>Pro</h3><ul><li>2,000+ components</li><li>Advanced export</li><li>Full AI Studio</li></ul></div></div>',
css:`.cl-sbs{display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:520px}
.cl-sbs-col{padding:24px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-sbs-col h3{margin:0 0 14px;font:600 18px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-sbs-col ul{list-style:none;padding:0;margin:0}
.cl-sbs-col li{padding:8px 0;font:14px/1.4 var(--font-ui,Inter,sans-serif);color:#F5F5F0;border-bottom:1px solid rgba(245,245,240,.04)}
.cl-sbs-col li::before{content:"\\2713 ";color:#B9F36B;font-weight:700;margin-right:6px}
.cl-sbs-no{opacity:.4}
.cl-sbs-no::before{content:"\\2717 "!important;color:rgba(245,245,240,.3)!important}
.cl-sbs-hl{border-color:rgba(185,243,107,.3);background:linear-gradient(180deg,rgba(185,243,107,.04),#151719)}`});

/* ============ SOCIAL ============ */
R({c:'social',n:'Social Link Icons Row',d:'A horizontal row of social media icon links with hover color transitions.',l:'Easy',s:'.cl-socrow',
h:'<div class="cl-socrow"><a href="#" class="cl-socrow-link" aria-label="Twitter">&#120143;</a><a href="#" class="cl-socrow-link" aria-label="GitHub">&#128187;</a><a href="#" class="cl-socrow-link" aria-label="LinkedIn">&#127380;</a><a href="#" class="cl-socrow-link" aria-label="Instagram">&#128247;</a></div>',
css:`.cl-socrow{display:flex;gap:12px}
.cl-socrow-link{display:flex;align-items:center;justify-content:center;width:40px;height:40px;font-size:18px;color:rgba(245,245,240,.5);background:rgba(245,245,240,.04);border-radius:10px;text-decoration:none;transition:color .15s,background .15s}
.cl-socrow-link:hover{color:#B9F36B;background:rgba(185,243,107,.08)}
@media(prefers-reduced-motion:reduce){.cl-socrow-link{transition:none}}
html[data-motion=reduce] .cl-socrow-link{transition:none}`});

R({c:'social',n:'Share Popover Menu',d:'A compact share menu popover with copy link, email, and social options.',l:'Easy',s:'.cl-shpop',
h:'<div class="cl-shpop"><button class="cl-shpop-btn">&#128279; Copy link</button><button class="cl-shpop-btn">&#9993; Email</button><button class="cl-shpop-btn">&#120143; Twitter</button></div>',
css:`.cl-shpop{display:flex;flex-direction:column;gap:2px;padding:6px;background:#151719;border:1px solid rgba(245,245,240,.1);border-radius:12px;max-width:200px;box-shadow:0 8px 32px rgba(0,0,0,.3)}
.cl-shpop-btn{padding:10px 14px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:none;border-radius:8px;text-align:left;cursor:pointer;transition:background .12s}
.cl-shpop-btn:hover{background:rgba(245,245,240,.06)}
@media(prefers-reduced-motion:reduce){.cl-shpop-btn{transition:none}}
html[data-motion=reduce] .cl-shpop-btn{transition:none}`});

/* ============ FOOTERS ============ */
R({c:'footers',n:'Stacked Column Footer',d:'A multi-column footer with links grouped under headings, plus a copyright bar.',l:'Medium',s:'.cl-ftstk',
h:'<footer class="cl-ftstk"><div class="cl-ftstk-cols"><div class="cl-ftstk-col"><h4>Product</h4><a href="#">Components</a><a href="#">Templates</a><a href="#">Pricing</a></div><div class="cl-ftstk-col"><h4>Resources</h4><a href="#">Docs</a><a href="#">Blog</a><a href="#">Changelog</a></div><div class="cl-ftstk-col"><h4>Company</h4><a href="#">About</a><a href="#">Contact</a><a href="#">Careers</a></div></div><div class="cl-ftstk-bar">&copy; 2026 Codely. All rights reserved.</div></footer>',
css:`.cl-ftstk{padding:48px 24px 0;background:#151719;border-top:1px solid rgba(245,245,240,.06)}
.cl-ftstk-cols{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;max-width:720px;margin:0 auto}
.cl-ftstk-col h4{margin:0 0 12px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;text-transform:uppercase;letter-spacing:.04em}
.cl-ftstk-col a{display:block;padding:4px 0;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5);text-decoration:none}
.cl-ftstk-col a:hover{color:#B9F36B}
.cl-ftstk-bar{margin-top:40px;padding:16px 0;border-top:1px solid rgba(245,245,240,.06);font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.3);text-align:center}
@media(max-width:600px){.cl-ftstk-cols{grid-template-columns:1fr}}
/* a11y: contrast and focus */.cl-ftstk .cl-ftstk-bar{color:#828383}`});

R({c:'footers',n:'Logo and Newsletter Footer',d:'A footer with the brand logo on the left and a newsletter signup on the right.',l:'Medium',s:'.cl-ftnews',
h:'<footer class="cl-ftnews"><div class="cl-ftnews-brand"><strong>Codely</strong><p>The creative development platform.</p></div><div class="cl-ftnews-sub"><label for="cl-ftnews-em">Stay updated</label><div class="cl-ftnews-row"><input type="email" id="cl-ftnews-em" placeholder="you@example.com" class="cl-ftnews-in"><button class="cl-ftnews-btn">Subscribe</button></div></div></footer>',
css:`.cl-ftnews{display:flex;justify-content:space-between;align-items:flex-end;gap:40px;padding:40px 24px;background:#151719;border-top:1px solid rgba(245,245,240,.06)}
.cl-ftnews-brand strong{font:700 20px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-ftnews-brand p{margin:6px 0 0;font:14px/1.4 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4)}
.cl-ftnews-sub label{display:block;margin-bottom:8px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-ftnews-row{display:flex;flex-wrap:wrap;gap:6px}
.cl-ftnews-in{padding:10px 14px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:8px;outline:none;box-sizing:border-box;flex:1 1 200px;min-width:0;max-width:100%}
.cl-ftnews-in:focus{border-color:#B9F36B}
.cl-ftnews-btn{padding:10px 18px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:8px;cursor:pointer}
@media(max-width:600px){.cl-ftnews{flex-direction:column;align-items:flex-start}}
@media(max-width:480px){.cl-ftnews{max-width:100%}.cl-ftnews,.cl-ftnews *{box-sizing:border-box}.cl-ftnews{flex-wrap:wrap}.cl-ftnews-sub{max-width:100%;min-width:0}}`});

/* ============ AVATARS ============ */
R({c:'avatars',n:'Avatar with Online Status Ring',d:'A circular avatar image with an online/offline status indicator dot.',l:'Easy',s:'.cl-avstat',
h:'<div class="cl-avstat"><div class="cl-avstat-img"></div><span class="cl-avstat-dot cl-avstat-online"></span></div>',
css:`.cl-avstat{position:relative;display:inline-flex;width:44px;height:44px}
.cl-avstat-img{width:100%;height:100%;border-radius:50%;background:linear-gradient(135deg,#A78BFA,#B9F36B)}
.cl-avstat-dot{position:absolute;bottom:1px;right:1px;width:12px;height:12px;border-radius:50%;border:2px solid #151719}
.cl-avstat-online{background:#B9F36B}
.cl-avstat-offline{background:rgba(245,245,240,.3)}`});

R({c:'avatars',n:'Initial Letter Avatar',d:'A circle avatar showing the first letter of a name with a generated background color.',l:'Easy',s:'.cl-avltr',
h:'<div class="cl-avltr" style="--cl-avltr-bg:#A78BFA">K</div>',
css:`.cl-avltr{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:var(--cl-avltr-bg,#B9F36B);font:600 18px/1 var(--font-ui,Inter,sans-serif);color:#151719}`});

/* ============ SEARCH ============ */
R({c:'search',n:'Command Palette Search',d:'A spotlight-style command palette with keyboard shortcut hint and grouped results.',l:'Medium',s:'.cl-cmdpal',
h:'<div class="cl-cmdpal"><div class="cl-cmdpal-bar"><span class="cl-cmdpal-icon">&#128269;</span><input aria-label="Search components, tools, docs" type="text" class="cl-cmdpal-in" placeholder="Search components, tools, docs..." value="button"><kbd class="cl-cmdpal-kbd">Esc</kbd></div><div class="cl-cmdpal-grp"><span class="cl-cmdpal-lbl">Components</span><div class="cl-cmdpal-item cl-cmdpal-sel">Gradient Border Button</div><div class="cl-cmdpal-item">Icon FAB Button</div></div></div>',
css:`.cl-cmdpal{max-width:520px;background:#151719;border:1px solid rgba(245,245,240,.1);border-radius:16px;box-shadow:0 16px 64px rgba(0,0,0,.5);overflow:hidden}
.cl-cmdpal-bar{display:flex;align-items:center;gap:10px;padding:14px 18px;border-bottom:1px solid rgba(245,245,240,.08)}
.cl-cmdpal-icon{font-size:16px;color:rgba(245,245,240,.4)}
.cl-cmdpal-in{flex:1;padding:0;font:15px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:none;outline:none}
.cl-cmdpal-kbd{padding:3px 7px;font:11px/1 var(--font-mono,monospace);color:rgba(245,245,240,.4);background:rgba(245,245,240,.06);border:1px solid rgba(245,245,240,.1);border-radius:4px}
.cl-cmdpal-grp{padding:8px}
.cl-cmdpal-lbl{display:block;padding:6px 10px;font:600 11px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35);text-transform:uppercase;letter-spacing:.04em}
.cl-cmdpal-item{padding:10px 12px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;border-radius:8px;cursor:pointer}
.cl-cmdpal-item:hover{background:rgba(245,245,240,.04)}
.cl-cmdpal-sel{background:rgba(185,243,107,.08);color:#B9F36B}
/* a11y: contrast and focus */.cl-cmdpal .cl-cmdpal-icon{color:#848585}.cl-cmdpal .cl-cmdpal-kbd{color:#929392}.cl-cmdpal .cl-cmdpal-lbl{color:#838483}`});

/* ============ CHAT ============ */
R({c:'chat',n:'Chat Message with Timestamp',d:'A single chat message bubble with sender name and timestamp.',l:'Easy',s:'.cl-chatts',
h:'<div class="cl-chatts"><div class="cl-chatts-head"><strong>Kristine</strong><time>2:34 PM</time></div><div class="cl-chatts-body">Have you checked the new component batch?</div></div>',
css:`.cl-chatts{max-width:360px}
.cl-chatts-head{display:flex;align-items:baseline;gap:8px;margin-bottom:4px}
.cl-chatts-head strong{font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-chatts-head time{font:11px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.3)}
.cl-chatts-body{padding:12px 16px;font:14px/1.5 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.06);border-radius:4px 14px 14px 14px}
/* a11y: contrast and focus */.cl-chatts .cl-chatts-head > time{color:#828383}`});

R({c:'chat',n:'Chat Input with Attachments',d:'A chat input bar with attachment button, text field, and send button.',l:'Easy',s:'.cl-chatin',
h:'<div class="cl-chatin"><button class="cl-chatin-att" aria-label="Attach file">&#128206;</button><input aria-label="Type a message" type="text" class="cl-chatin-in" placeholder="Type a message..."><button class="cl-chatin-send" aria-label="Send">&#10148;</button></div>',
css:`.cl-chatin{display:flex;align-items:center;gap:8px;padding:8px 12px;background:#151719;border:1px solid rgba(245,245,240,.1);border-radius:14px;max-width:480px}
.cl-chatin-att,.cl-chatin-send{padding:8px;font-size:16px;background:transparent;border:none;cursor:pointer}
.cl-chatin-att{color:rgba(245,245,240,.4)}
.cl-chatin-send{color:#B9F36B}
.cl-chatin-in{flex:1;padding:6px 0;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:none;outline:none}
.cl-chatin-in::placeholder{color:rgba(245,245,240,.3)}
/* a11y: contrast and focus */.cl-chatin .cl-chatin-att{color:#848585}
@media (max-width:319px){.cl-chatin-in{min-width:0;width:100%}}`});

/* ============ CALENDAR ============ */
R({c:'calendar',n:'Compact Month Calendar Widget',d:'A compact calendar widget showing the current month with today highlighted.',l:'Medium',s:'.cl-mincal',
h:'<div class="cl-mincal"><div class="cl-mincal-hd"><button class="cl-mincal-nav" aria-label="Previous month">&#8249;</button><span>December 2026</span><button class="cl-mincal-nav" aria-label="Next month">&#8250;</button></div><div class="cl-mincal-grid"><span class="cl-mincal-dow">Su</span><span class="cl-mincal-dow">Mo</span><span class="cl-mincal-dow">Tu</span><span class="cl-mincal-dow">We</span><span class="cl-mincal-dow">Th</span><span class="cl-mincal-dow">Fr</span><span class="cl-mincal-dow">Sa</span><span></span><span></span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span class="cl-mincal-today">13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span><span>22</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span><span>28</span><span>29</span><span>30</span><span>31</span></div></div>',
css:`.cl-mincal{max-width:280px;padding:16px;background:#151719;border:1px solid rgba(245,245,240,.08);border-radius:14px}
.cl-mincal-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-mincal-nav{padding:4px 8px;font-size:18px;color:rgba(245,245,240,.5);background:transparent;border:none;cursor:pointer;border-radius:6px}
.cl-mincal-nav:hover{background:rgba(245,245,240,.06)}
.cl-mincal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}
.cl-mincal-grid span{padding:6px 0;font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.7);border-radius:6px}
.cl-mincal-dow{font-weight:600;font-size:11px;color:rgba(245,245,240,.3);text-transform:uppercase}
.cl-mincal-today{background:#B9F36B;color:#151719;font-weight:700}
/* a11y: contrast and focus */.cl-mincal .cl-mincal-today{color:#5b6250}`});

R({c:'calendar',n:'Event Chip for Calendar',d:'A colored chip showing a calendar event with time and title.',l:'Easy',s:'.cl-evchip',
h:'<div class="cl-evchip cl-evchip-lime"><span class="cl-evchip-time">10:00</span><span class="cl-evchip-title">Design review</span></div>',
css:`.cl-evchip{display:flex;align-items:center;gap:8px;padding:6px 12px;border-radius:6px;font:13px/1 var(--font-ui,Inter,sans-serif)}
.cl-evchip-lime{background:rgba(185,243,107,.12);color:#B9F36B;border-left:3px solid #B9F36B}
.cl-evchip-violet{background:rgba(167,139,250,.12);color:#A78BFA;border-left:3px solid #A78BFA}
.cl-evchip-time{font-weight:600;flex-shrink:0}
.cl-evchip-title{color:#F5F5F0}`});

/* ============ TEAM ============ */
R({c:'team',n:'Team Role Badge Card',d:'A team member card with avatar, name, role, and a colored role badge.',l:'Easy',s:'.cl-tmrole',
h:'<div class="cl-tmrole"><div class="cl-tmrole-av" style="--cl-avltr-bg:#A78BFA">K</div><div class="cl-tmrole-info"><strong>Kristine Danan</strong><span class="cl-tmrole-badge">Founder</span></div></div>',
css:`.cl-tmrole{display:flex;align-items:center;gap:12px;padding:14px 16px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:12px;max-width:300px}
.cl-tmrole-av{display:flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;background:var(--cl-avltr-bg,#A78BFA);font:600 16px/1 var(--font-ui,Inter,sans-serif);color:#151719;flex-shrink:0}
.cl-tmrole-info{display:flex;flex-direction:column;gap:4px}
.cl-tmrole-info strong{font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-tmrole-badge{display:inline-flex;padding:3px 8px;font:600 11px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B;background:rgba(185,243,107,.1);border-radius:4px;text-transform:uppercase;width:fit-content}`});

/* ============ DIVIDERS ============ */
R({c:'dividers',n:'Gradient Fade Divider',d:'A horizontal divider that fades from transparent to the accent color and back.',l:'Easy',s:'.cl-gdiv',
h:'<hr class="cl-gdiv">',
css:`.cl-gdiv{width:100%;box-sizing:border-box}\n.cl-gdiv{border:none;height:1px;background:linear-gradient(90deg,transparent,#B9F36B,transparent);margin:32px 0}`});


/* ============ ONBOARDING ============ */
R({c:'onboarding',n:'Welcome Hero Banner',d:'A full-width onboarding hero banner with greeting, subtitle, and a get-started button.',l:'Easy',s:'.cl-welhero',
h:'<div class="cl-welhero"><h1>Welcome to Codely</h1><p>Your creative development journey starts here.</p><button class="cl-welhero-btn">Get started</button></div>',
css:`.cl-welhero{text-align:center;padding:clamp(40px,8vw,80px) 24px;background:linear-gradient(180deg,rgba(185,243,107,.06),transparent);border-radius:20px}
.cl-welhero h1{margin:0 0 10px;font:700 clamp(28px,5vw,48px)/1.1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-welhero p{margin:0 0 24px;font:clamp(16px,2vw,20px)/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}
.cl-welhero-btn{padding:14px 32px;font:600 15px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:10px;cursor:pointer}`});

R({c:'onboarding',n:'Feature Checklist Onboarding',d:'A checklist for onboarding steps with completed and pending states.',l:'Easy',s:'.cl-onbchk',
h:'<div class="cl-onbchk"><h3>Quick setup</h3><label class="cl-onbchk-row cl-onbchk-done"><span class="cl-onbchk-box">&#10003;</span>Create your account</label><label class="cl-onbchk-row cl-onbchk-done"><span class="cl-onbchk-box">&#10003;</span>Choose your plan</label><label class="cl-onbchk-row"><span class="cl-onbchk-box"></span>Import your first project</label></div>',
css:`.cl-onbchk{max-width:360px;padding:20px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-onbchk h3{margin:0 0 14px;font:600 16px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-onbchk-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(245,245,240,.04);font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;cursor:pointer}
.cl-onbchk-box{display:flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:6px;border:1px solid rgba(245,245,240,.15);font-size:12px;color:transparent;flex-shrink:0}
.cl-onbchk-done .cl-onbchk-box{background:#B9F36B;border-color:#B9F36B;color:#151719}
.cl-onbchk-done{color:rgba(245,245,240,.4)}`});

/* ============ IMAGES ============ */
R({c:'images',n:'Image with Caption Overlay',d:'An image card with a text caption overlaid at the bottom using a gradient scrim.',l:'Easy',s:'.cl-imgcap',
h:'<div class="cl-imgcap"><div class="cl-imgcap-ph"></div><div class="cl-imgcap-scrim"><p>Mountain landscape at sunset</p></div></div>',
css:`.cl-imgcap{position:relative;width:100%;max-width:400px;aspect-ratio:3/2;border-radius:14px;overflow:hidden}
.cl-imgcap-ph{width:100%;height:100%;background:linear-gradient(135deg,#2a2d32,#151719)}
.cl-imgcap-scrim{position:absolute;bottom:0;left:0;right:0;padding:24px 16px 14px;background:linear-gradient(to top,rgba(21,23,25,.85),transparent)}
.cl-imgcap-scrim p{margin:0;font:14px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0}`});

R({c:'images',n:'Before-After Image Slider',d:'A before/after comparison with a draggable divider line.',l:'Medium',s:'.cl-imba',
h:'<div class="cl-imba"><div class="cl-imba-before"><div class="cl-imba-ph" style="background:linear-gradient(135deg,#2a2d32,#151719)"></div><span class="cl-imba-lbl">Before</span></div><div class="cl-imba-after"><div class="cl-imba-ph" style="background:linear-gradient(135deg,#B9F36B,#A78BFA)"></div><span class="cl-imba-lbl">After</span></div><div class="cl-imba-line"></div></div>',
css:`.cl-imba{position:relative;width:100%;max-width:480px;aspect-ratio:16/9;border-radius:14px;overflow:hidden}
.cl-imba-before,.cl-imba-after{position:absolute;top:0;bottom:0;overflow:hidden}
.cl-imba-before{left:0;right:50%;z-index:1}
.cl-imba-after{left:0;right:0}
.cl-imba-ph{width:480px;height:100%}
.cl-imba-lbl{position:absolute;bottom:12px;padding:4px 10px;font:600 12px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(21,23,25,.6);border-radius:4px}
.cl-imba-before .cl-imba-lbl{left:12px}
.cl-imba-after .cl-imba-lbl{right:12px}
.cl-imba-line{position:absolute;top:0;bottom:0;left:50%;width:3px;background:#F5F5F0;z-index:2;cursor:ew-resize}
.cl-imba-line::after{content:"";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:28px;height:28px;border-radius:50%;background:#F5F5F0;border:2px solid #151719}`});

/* ============ COUNTDOWN ============ */
R({c:'countdown',n:'Flip Card Countdown',d:'A countdown display with flip-card style digit boxes.',l:'Easy',s:'.cl-flipcd',
h:'<div class="cl-flipcd"><div class="cl-flipcd-unit"><div class="cl-flipcd-num">04</div><span>Days</span></div><div class="cl-flipcd-sep">:</div><div class="cl-flipcd-unit"><div class="cl-flipcd-num">12</div><span>Hours</span></div><div class="cl-flipcd-sep">:</div><div class="cl-flipcd-unit"><div class="cl-flipcd-num">38</div><span>Min</span></div></div>',
css:`.cl-flipcd{display:flex;align-items:center;gap:8px}
.cl-flipcd-unit{display:flex;flex-direction:column;align-items:center;gap:6px}
.cl-flipcd-num{padding:14px 18px;font:700 32px/1 var(--font-mono,JetBrains Mono,monospace);color:#F5F5F0;background:#151719;border:1px solid rgba(245,245,240,.08);border-radius:10px;min-width:64px;text-align:center;position:relative;overflow:hidden}
.cl-flipcd-num::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(245,245,240,.06)}
.cl-flipcd-unit span{font:600 11px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35);text-transform:uppercase;letter-spacing:.04em}
.cl-flipcd-sep{font:700 28px/1 var(--font-mono,JetBrains Mono,monospace);color:rgba(245,245,240,.2);padding-bottom:20px}
@media (max-width:319px){:where(body) .cl-flipcd{gap:4px}.cl-flipcd-num{min-width:0;padding:10px 8px;font-size:24px}.cl-flipcd-sep{font-size:20px}}`});

/* ============ STATS ============ */
R({c:'stats',n:'Comparison Stat Bar',d:'A horizontal bar comparing two values with labeled ends.',l:'Easy',s:'.cl-cmpbar',
h:'<div class="cl-cmpbar"><div class="cl-cmpbar-labels"><span>Free tier</span><span>Pro tier</span></div><div class="cl-cmpbar-track"><div class="cl-cmpbar-fill" style="width:35%"></div></div><div class="cl-cmpbar-vals"><span>100</span><span>2,000+</span></div></div>',
css:`.cl-cmpbar{max-width:400px}
.cl-cmpbar-labels{display:flex;justify-content:space-between;margin-bottom:6px;font:600 12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5)}
.cl-cmpbar-track{width:100%;height:8px;background:rgba(245,245,240,.06);border-radius:4px;overflow:hidden}
.cl-cmpbar-fill{height:100%;background:linear-gradient(90deg,#B9F36B,#A78BFA);border-radius:4px}
.cl-cmpbar-vals{display:flex;justify-content:space-between;margin-top:6px;font:700 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}`});

R({c:'stats',n:'Metric Ring Gauge',d:'A circular gauge showing a percentage with a colored ring.',l:'Medium',s:'.cl-mring',
h:'<div class="cl-mring"><svg viewBox="0 0 100 100" class="cl-mring-svg"><circle cx="50" cy="50" r="42" class="cl-mring-bg"/><circle cx="50" cy="50" r="42" class="cl-mring-fill" stroke-dasharray="264" stroke-dashoffset="66"/></svg><div class="cl-mring-val">75%</div></div>',
css:`.cl-mring{position:relative;width:100px;height:100px;display:inline-flex;align-items:center;justify-content:center}
.cl-mring-svg{width:100%;height:100%;transform:rotate(-90deg)}
.cl-mring-bg{fill:none;stroke:rgba(245,245,240,.06);stroke-width:6}
.cl-mring-fill{fill:none;stroke:#B9F36B;stroke-width:6;stroke-linecap:round;transition:stroke-dashoffset .6s ease}
.cl-mring-val{position:absolute;font:700 22px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
@media(prefers-reduced-motion:reduce){.cl-mring-fill{transition:none}}
html[data-motion=reduce] .cl-mring-fill{transition:none}`});
