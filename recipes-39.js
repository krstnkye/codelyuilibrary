/* Codely — batch 17 (expansion): filling gaps across all 57 categories.
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0.
   No inline handlers, no class= inside JS strings. */

/* ============ BUTTONS ============ */
R({c:'buttons',n:'Magnetic Hover Button',d:'A button that subtly shifts toward the cursor on hover.',l:'Medium',s:'.cl-maghov',
h:'<button class="cl-maghov">Explore</button>',
css:`.cl-maghov{padding:14px 36px;font:600 15px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:12px;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease}
.cl-maghov:hover{transform:translateY(-2px);box-shadow:0 6px 24px rgba(185,243,107,.25)}
@media(prefers-reduced-motion:reduce){.cl-maghov{transition:none}.cl-maghov:hover{transform:none}}
html[data-motion=reduce] .cl-maghov{transition:none}
html[data-motion=reduce] .cl-maghov:hover{transform:none}`});

R({c:'buttons',n:'Loading Spinner Button',d:'A button that shows an inline spinner when in loading state.',l:'Easy',s:'.cl-ldbtn',
h:'<button class="cl-ldbtn cl-ldbtn-busy" disabled><span class="cl-ldbtn-spin"></span>Processing</button>',
css:`.cl-ldbtn{display:inline-flex;align-items:center;gap:8px;padding:12px 28px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:10px;cursor:pointer}
.cl-ldbtn-busy{opacity:.8;cursor:wait}
.cl-ldbtn-spin{width:16px;height:16px;border:2px solid rgba(21,23,25,.2);border-top-color:#151719;border-radius:50%;animation:cl-ldbtn-r .6s linear infinite}
@keyframes cl-ldbtn-r{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.cl-ldbtn-spin{animation:none;border-top-color:rgba(21,23,25,.5)}}
html[data-motion=reduce] .cl-ldbtn-spin{animation:none}`});

/* ============ CARDS ============ */
R({c:'cards',n:'Feature Highlight Card',d:'A card with an icon, title, and description for showcasing product features.',l:'Easy',s:'.cl-fhcard',
h:'<div class="cl-fhcard"><div class="cl-fhcard-icon">&#9889;</div><h3>Lightning Fast</h3><p>Render every component in under 50ms with our optimized engine.</p></div>',
css:`.cl-fhcard{padding:28px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:16px;max-width:320px}
.cl-fhcard-icon{font-size:28px;margin-bottom:14px}
.cl-fhcard h3{margin:0 0 8px;font:600 17px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-fhcard p{margin:0;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}`});

R({c:'cards',n:'Expandable Detail Card',d:'A card with a summary that expands to show more detail on click.',l:'Easy',s:'.cl-excard',
h:'<details class="cl-excard"><summary><span>How does Codely handle accessibility?</span><span class="cl-excard-chv">&#9660;</span></summary><div class="cl-excard-body"><p>Every component is tested against WCAG 2.1 AA guidelines with automated and manual review.</p></div></details>',
css:`.cl-excard{background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:12px;overflow:hidden;max-width:480px}
.cl-excard summary{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;font:600 15px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0;cursor:pointer;list-style:none}
.cl-excard summary::marker{display:none}
.cl-excard-chv{font-size:10px;color:rgba(245,245,240,.4);transition:transform .2s}
.cl-excard[open] .cl-excard-chv{transform:rotate(180deg)}
.cl-excard-body{padding:0 20px 16px;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.6)}
.cl-excard-body p{margin:0}
@media(prefers-reduced-motion:reduce){.cl-excard-chv{transition:none}}
html[data-motion=reduce] .cl-excard-chv{transition:none}`});

R({c:'cards',n:'Gradient Accent Card',d:'A card with a subtle gradient left border accent in brand colors.',l:'Easy',s:'.cl-gacard',
h:'<div class="cl-gacard"><h3>Pro Feature</h3><p>Unlock unlimited exports and AI-powered suggestions with the Pro plan.</p></div>',
css:`.cl-gacard{padding:24px 24px 24px 28px;background:#151719;border-left:3px solid transparent;border-image:linear-gradient(180deg,#B9F36B,#A78BFA) 1;border-radius:0 12px 12px 0;max-width:400px}
.cl-gacard h3{margin:0 0 8px;font:600 16px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-gacard p{margin:0;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}`});

/* ============ FORMS ============ */
R({c:'forms',n:'Password Strength Meter',d:'A password input with a visual strength indicator bar beneath it.',l:'Medium',s:'.cl-pwstr',
h:'<div class="cl-pwstr"><label class="cl-pwstr-lbl">Password</label><input aria-label="Password" type="password" class="cl-pwstr-in" placeholder="Enter password"><div class="cl-pwstr-bar"><div class="cl-pwstr-fill cl-pwstr-med" style="width:60%"></div></div><span class="cl-pwstr-txt">Medium strength</span></div>',
css:`.cl-pwstr{max-width:320px}
.cl-pwstr-lbl{display:block;margin-bottom:6px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-pwstr-in{width:100%;padding:10px 14px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:8px;outline:none;box-sizing:border-box}
.cl-pwstr-in:focus{border-color:#B9F36B}
.cl-pwstr-bar{margin-top:8px;height:4px;background:rgba(245,245,240,.06);border-radius:2px;overflow:hidden}
.cl-pwstr-fill{height:100%;border-radius:2px;transition:width .3s}
.cl-pwstr-weak{background:#ef4444}
.cl-pwstr-med{background:#f59e0b}
.cl-pwstr-strong{background:#B9F36B}
.cl-pwstr-txt{display:block;margin-top:4px;font:12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4)}
@media(prefers-reduced-motion:reduce){.cl-pwstr-fill{transition:none}}
html[data-motion=reduce] .cl-pwstr-fill{transition:none}
/* a11y: contrast and focus */.cl-pwstr .cl-pwstr-txt{color:#848585}`});

R({c:'forms',n:'Tag Input Field',d:'An input that displays entered values as removable tag chips.',l:'Medium',s:'.cl-tagin',
h:'<div class="cl-tagin"><span class="cl-tagin-tag">React <button aria-label="Remove">&times;</button></span><span class="cl-tagin-tag">Vue <button aria-label="Remove">&times;</button></span><input aria-label="Add a tag" type="text" class="cl-tagin-in" placeholder="Add a tag..."></div>',
css:`.cl-tagin{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:10px;max-width:400px;align-items:center}
.cl-tagin:focus-within{border-color:#B9F36B}
.cl-tagin-tag{display:inline-flex;align-items:center;gap:4px;padding:4px 8px;font:13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.08);border-radius:6px}
.cl-tagin-tag button{padding:0 2px;font-size:14px;color:rgba(245,245,240,.4);background:transparent;border:none;cursor:pointer;line-height:1}
.cl-tagin-tag button:hover{color:#F5F5F0}
.cl-tagin-in{flex:1;min-width:80px;padding:4px 0;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:none;outline:none}
/* a11y: contrast and focus */.cl-tagin .cl-tagin-tag > button{color:#9e9f9e}`});

/* ============ NAVIGATION ============ */
R({c:'navigation',n:'Mobile Bottom Tab Bar',d:'A mobile-style bottom navigation bar with icon and label for each item.',l:'Easy',s:'.cl-botnav',
h:'<nav class="cl-botnav"><a class="cl-botnav-item cl-botnav-on"><span>&#127968;</span>Home</a><a class="cl-botnav-item"><span>&#128269;</span>Search</a><a class="cl-botnav-item"><span>&#128230;</span>Library</a><a class="cl-botnav-item"><span>&#9881;</span>Settings</a></nav>',
css:`.cl-botnav{display:flex;justify-content:space-around;padding:8px 0 calc(8px + env(safe-area-inset-bottom,0px));background:#151719;border-top:1px solid rgba(245,245,240,.06);max-width:420px}
.cl-botnav-item{display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 12px;font:11px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4);text-decoration:none;cursor:pointer}
.cl-botnav-item span{font-size:20px}
.cl-botnav-on{color:#B9F36B;font-weight:600}`});

R({c:'navigation',n:'Sidebar Collapse Toggle',d:'A sidebar navigation item with a collapse/expand toggle for sub-items.',l:'Medium',s:'.cl-sidcol',
h:'<div class="cl-sidcol"><button class="cl-sidcol-hd"><span>&#128193; Components</span><span class="cl-sidcol-arr">&#9660;</span></button><div class="cl-sidcol-sub"><a class="cl-sidcol-link">Buttons</a><a class="cl-sidcol-link">Cards</a><a class="cl-sidcol-link">Forms</a></div></div>',
css:`.cl-sidcol{max-width:220px}
.cl-sidcol-hd{display:flex;align-items:center;justify-content:space-between;width:100%;padding:10px 14px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:none;border-radius:8px;cursor:pointer}
.cl-sidcol-hd:hover{background:rgba(245,245,240,.04)}
.cl-sidcol-arr{font-size:10px;color:rgba(245,245,240,.3);transition:transform .2s}
.cl-sidcol-sub{padding-left:20px;display:flex;flex-direction:column;gap:2px;margin-top:4px}
.cl-sidcol-link{padding:8px 12px;font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55);text-decoration:none;border-radius:6px;cursor:pointer}
.cl-sidcol-link:hover{color:#F5F5F0;background:rgba(245,245,240,.04)}
@media(prefers-reduced-motion:reduce){.cl-sidcol-arr{transition:none}}
html[data-motion=reduce] .cl-sidcol-arr{transition:none}
/* a11y: contrast and focus */.cl-sidcol .cl-sidcol-arr{color:#828383}`});

/* ============ MODALS ============ */
R({c:'modals',n:'Confirmation Dialog',d:'A centered confirmation dialog with cancel and confirm buttons.',l:'Easy',s:'.cl-cfdlg',
h:'<div class="cl-cfdlg"><h3>Delete project?</h3><p>This action cannot be undone. All files will be permanently removed.</p><div class="cl-cfdlg-btns"><button class="cl-cfdlg-cancel">Cancel</button><button class="cl-cfdlg-confirm">Delete</button></div></div>',
css:`.cl-cfdlg{max-width:400px;padding:28px;background:#151719;border:1px solid rgba(245,245,240,.1);border-radius:16px;box-shadow:0 16px 64px rgba(0,0,0,.5)}
.cl-cfdlg h3{margin:0 0 8px;font:600 18px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-cfdlg p{margin:0 0 20px;font:14px/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}
.cl-cfdlg-btns{display:flex;gap:8px;justify-content:flex-end}
.cl-cfdlg-cancel{padding:10px 20px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:1px solid rgba(245,245,240,.15);border-radius:8px;cursor:pointer}
.cl-cfdlg-confirm{padding:10px 20px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:#ef4444;border:none;border-radius:8px;cursor:pointer}`});

R({c:'modals',n:'Slide-In Panel Modal',d:'A modal panel that slides in from the right edge of the viewport.',l:'Medium',s:'.cl-slpnl',
h:'<div class="cl-slpnl"><div class="cl-slpnl-hd"><h3>Settings</h3><button class="cl-slpnl-close" aria-label="Close">&times;</button></div><div class="cl-slpnl-body"><p>Panel content goes here.</p></div></div>',
css:`.cl-slpnl{position:fixed;top:0;right:0;bottom:0;width:min(400px,85vw);background:#151719;border-left:1px solid rgba(245,245,240,.08);box-shadow:-8px 0 40px rgba(0,0,0,.3);animation:cl-slpnl-in .25s ease-out;z-index:1000;display:flex;flex-direction:column}
.cl-slpnl-hd{display:flex;align-items:center;justify-content:space-between;padding:20px 24px;border-bottom:1px solid rgba(245,245,240,.06)}
.cl-slpnl-hd h3{margin:0;font:600 17px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-slpnl-close{padding:4px 8px;font-size:20px;color:rgba(245,245,240,.4);background:transparent;border:none;cursor:pointer;border-radius:6px}
.cl-slpnl-close:hover{background:rgba(245,245,240,.06)}
.cl-slpnl-body{flex:1;padding:24px;overflow-y:auto;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.6)}
@keyframes cl-slpnl-in{from{transform:translateX(100%)}to{transform:translateX(0)}}
@media(prefers-reduced-motion:reduce){.cl-slpnl{animation:none}}
html[data-motion=reduce] .cl-slpnl{animation:none}`});

/* ============ FEATURES ============ */
R({c:'features',n:'Icon Grid Feature Section',d:'A 3-column grid of features, each with an icon, heading, and short text.',l:'Easy',s:'.cl-icgrid',
h:'<div class="cl-icgrid"><div class="cl-icgrid-item"><span>&#127912;</span><h4>Design</h4><p>Beautiful components ready to use.</p></div><div class="cl-icgrid-item"><span>&#9889;</span><h4>Speed</h4><p>Lightweight, zero-dependency code.</p></div><div class="cl-icgrid-item"><span>&#128274;</span><h4>Security</h4><p>Built with OWASP best practices.</p></div></div>',
css:`.cl-icgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;max-width:720px}
.cl-icgrid-item{padding:24px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px;text-align:center}
.cl-icgrid-item span{font-size:28px;display:block;margin-bottom:12px}
.cl-icgrid-item h4{margin:0 0 6px;font:600 15px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-icgrid-item p{margin:0;font:13px/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5)}
@media(max-width:600px){.cl-icgrid{grid-template-columns:1fr}}`});

/* ============ HOVER ============ */
R({c:'hover',n:'Tilt Perspective Card',d:'A card that tilts slightly toward the cursor on hover for a 3D effect.',l:'Medium',s:'.cl-tiltc',
h:'<div class="cl-tiltc"><h3>Premium Component</h3><p>Hover to see the 3D tilt effect.</p></div>',
css:`.cl-tiltc{padding:32px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:16px;max-width:300px;transform-style:preserve-3d;transition:transform .3s ease}
.cl-tiltc:hover{transform:perspective(600px) rotateX(2deg) rotateY(-3deg);box-shadow:4px 8px 32px rgba(0,0,0,.3)}
.cl-tiltc h3{margin:0 0 8px;font:600 17px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-tiltc p{margin:0;font:14px/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5)}
@media(prefers-reduced-motion:reduce){.cl-tiltc{transition:none}.cl-tiltc:hover{transform:none}}
html[data-motion=reduce] .cl-tiltc{transition:none}
html[data-motion=reduce] .cl-tiltc:hover{transform:none}`});

/* ============ HEROES ============ */
R({c:'heroes',n:'Gradient Mesh Hero',d:'A hero section with a mesh gradient background and centered headline.',l:'Easy',s:'.cl-gmhero',
h:'<section class="cl-gmhero"><h1>Build the unbelievable.</h1><p>The creative development platform for the AI era.</p></section>',
css:`.cl-gmhero{padding:clamp(60px,12vw,140px) 24px;text-align:center;background:#151719;background-image:radial-gradient(ellipse at 20% 50%,rgba(185,243,107,.08),transparent 50%),radial-gradient(ellipse at 80% 50%,rgba(167,139,250,.08),transparent 50%);border-radius:20px}
.cl-gmhero h1{margin:0 0 12px;font:700 clamp(32px,6vw,56px)/1.1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-gmhero p{margin:0;font:clamp(16px,2vw,20px)/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5);max-width:50ch;margin-inline:auto}`});

/* ============ DASHBOARDS ============ */
R({c:'dashboards',n:'Activity Feed Widget',d:'A compact activity feed showing recent actions with timestamps.',l:'Easy',s:'.cl-actfeed',
h:'<div class="cl-actfeed"><h4>Recent activity</h4><div class="cl-actfeed-row"><span class="cl-actfeed-dot"></span><div><strong>New component added</strong><p>Button Group &middot; 5m ago</p></div></div><div class="cl-actfeed-row"><span class="cl-actfeed-dot cl-actfeed-vi"></span><div><strong>Export completed</strong><p>Design system &middot; 1h ago</p></div></div></div>',
css:`.cl-actfeed{max-width:360px;padding:18px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-actfeed h4{margin:0 0 14px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-actfeed-row{display:flex;gap:10px;padding:10px 0;border-bottom:1px solid rgba(245,245,240,.04)}
.cl-actfeed-row:last-child{border-bottom:none}
.cl-actfeed-dot{width:8px;height:8px;border-radius:50%;background:#B9F36B;margin-top:5px;flex-shrink:0}
.cl-actfeed-vi{background:#A78BFA}
.cl-actfeed-row strong{font:600 13px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0;display:block}
.cl-actfeed-row p{margin:2px 0 0;font:12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35)}`});

/* ============ BADGES ============ */
R({c:'badges',n:'Overlay Count Badge Dot',d:'A small circular count badge for overlaying on icons or avatars.',l:'Easy',s:'.cl-nbadge',
h:'<div style="position:relative;display:inline-flex"><span style="font-size:24px">&#128276;</span><span class="cl-nbadge">3</span></div>',
css:`.cl-nbadge{position:absolute;top:-4px;right:-6px;min-width:18px;height:18px;padding:0 5px;font:700 11px/18px var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:#ef4444;border-radius:9px;text-align:center;border:2px solid #151719}`});

R({c:'badges',n:'Version Tag Badge',d:'A badge showing a version number with a colored dot indicator.',l:'Easy',s:'.cl-verbdg',
h:'<span class="cl-verbdg"><span class="cl-verbdg-dot"></span>v2.0.0</span>',
css:`.cl-verbdg{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;font:600 12px/1 var(--font-mono,JetBrains Mono,monospace);color:#F5F5F0;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.08);border-radius:6px}
.cl-verbdg-dot{width:6px;height:6px;border-radius:50%;background:#B9F36B}`});

/* ============ ALERTS ============ */
R({c:'alerts',n:'Inline Warning Alert',d:'A compact inline warning message with an icon and dismiss button.',l:'Easy',s:'.cl-inwarn',
h:'<div class="cl-inwarn" role="alert"><span class="cl-inwarn-icon">&#9888;</span><span>This action requires admin permissions.</span><button class="cl-inwarn-x" aria-label="Dismiss">&times;</button></div>',
css:`.cl-inwarn{display:flex;align-items:center;gap:10px;padding:10px 14px;background:rgba(245,158,11,.08);border:1px solid rgba(245,158,11,.2);border-radius:10px;max-width:480px}
.cl-inwarn-icon{font-size:16px;flex-shrink:0}
.cl-inwarn span:nth-child(2){flex:1;font:14px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-inwarn-x{padding:2px 6px;font-size:16px;color:rgba(245,245,240,.4);background:transparent;border:none;cursor:pointer;border-radius:4px}
.cl-inwarn-x:hover{background:rgba(245,245,240,.06)}`});

R({c:'alerts',n:'Success Banner with Link',d:'A success alert banner with a checkmark icon and an action link.',l:'Easy',s:'.cl-sucban',
h:'<div class="cl-sucban" role="status"><span class="cl-sucban-icon">&#10003;</span><span>Component exported successfully.</span><a href="#" class="cl-sucban-link">View export &rarr;</a></div>',
css:`.cl-sucban{display:flex;align-items:center;gap:10px;padding:12px 16px;background:rgba(185,243,107,.06);border:1px solid rgba(185,243,107,.15);border-radius:10px;max-width:480px}
.cl-sucban-icon{width:22px;height:22px;display:flex;align-items:center;justify-content:center;font-size:12px;color:#151719;background:#B9F36B;border-radius:50%;flex-shrink:0;font-weight:700}
.cl-sucban span:nth-child(2){flex:1;font:14px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-sucban-link{font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B;text-decoration:none;white-space:nowrap}
.cl-sucban-link:hover{text-decoration:underline}`});

/* ============ LOADING ============ */
R({c:'loading',n:'Content Placeholder Skeleton',d:'A skeleton loading placeholder for text content with animated shimmer.',l:'Easy',s:'.cl-skel',
h:'<div class="cl-skel"><div class="cl-skel-line cl-skel-w80"></div><div class="cl-skel-line cl-skel-w100"></div><div class="cl-skel-line cl-skel-w60"></div></div>',
css:`.cl-skel{width:100%;box-sizing:border-box}\n.cl-skel{max-width:360px;display:flex;flex-direction:column;gap:10px}
.cl-skel-line{height:12px;background:rgba(245,245,240,.06);border-radius:6px;position:relative;overflow:hidden}
.cl-skel-line::after{content:"";position:absolute;top:0;left:0;right:0;bottom:0;background:linear-gradient(90deg,transparent,rgba(245,245,240,.04),transparent);animation:cl-skel-shim 1.5s ease infinite}
.cl-skel-w100{width:100%}.cl-skel-w80{width:80%}.cl-skel-w60{width:60%}
@keyframes cl-skel-shim{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
@media(prefers-reduced-motion:reduce){.cl-skel-line::after{animation:none;background:rgba(245,245,240,.03)}}
html[data-motion=reduce] .cl-skel-line::after{animation:none}`});

R({c:'loading',n:'Progress Steps Bar',d:'A stepped progress bar showing completed, current, and upcoming steps.',l:'Easy',s:'.cl-psteps',
h:'<div class="cl-psteps"><div class="cl-psteps-step cl-psteps-done"><span>1</span>Details</div><div class="cl-psteps-step cl-psteps-cur"><span>2</span>Review</div><div class="cl-psteps-step"><span>3</span>Confirm</div></div>',
css:`.cl-psteps{display:flex;gap:4px;max-width:480px}
.cl-psteps-step{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 8px;font:12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35)}
.cl-psteps-step span{width:28px;height:28px;display:flex;align-items:center;justify-content:center;font:600 13px/1 var(--font-ui,Inter,sans-serif);border-radius:50%;border:2px solid rgba(245,245,240,.1);color:rgba(245,245,240,.35)}
.cl-psteps-done span{background:#B9F36B;border-color:#B9F36B;color:#151719}
.cl-psteps-done{color:#B9F36B}
.cl-psteps-cur span{border-color:#B9F36B;color:#B9F36B}
.cl-psteps-cur{color:#F5F5F0;font-weight:600}`});

/* ============ TEXT ============ */
R({c:'text',n:'Pull Quote Block',d:'A large pull quote with a vertical accent line and attribution.',l:'Easy',s:'.cl-pquote',
h:'<blockquote class="cl-pquote"><p>Design is not just what it looks like. Design is how it works.</p><cite>Steve Jobs</cite></blockquote>',
css:`.cl-pquote{margin:0;padding:0 0 0 24px;border-left:3px solid #B9F36B;max-width:480px}
.cl-pquote p{margin:0 0 8px;font:400 clamp(20px,3vw,28px)/1.4 var(--font-ui,Inter,sans-serif);color:#F5F5F0;font-style:italic}
.cl-pquote cite{font:600 14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4);font-style:normal}`});

R({c:'text',n:'Inline Code Snippet',d:'A styled inline code element with monospace font and subtle background.',l:'Easy',s:'.cl-incode',
h:'<p style="font:14px/1.6 var(--font-ui,Inter,sans-serif);color:#F5F5F0">Use the <code class="cl-incode">R()</code> function to register a component recipe.</p>',
css:`.cl-incode{padding:2px 7px;font:85%/1 var(--font-mono,JetBrains Mono,monospace);color:#B9F36B;background:rgba(185,243,107,.08);border-radius:4px}`});

/* ============ ECOMMERCE ============ */
R({c:'ecommerce',n:'Cart Summary Card',d:'A compact shopping cart summary with item count, subtotal, and checkout button.',l:'Easy',s:'.cl-cartsum',
h:'<div class="cl-cartsum"><div class="cl-cartsum-row"><span>2 items</span><strong>$68.00</strong></div><div class="cl-cartsum-row"><span>Shipping</span><strong>Free</strong></div><hr class="cl-cartsum-hr"><div class="cl-cartsum-row"><span>Total</span><strong class="cl-cartsum-total">$68.00</strong></div><button class="cl-cartsum-btn">Checkout</button></div>',
css:`.cl-cartsum{max-width:300px;padding:20px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-cartsum-row{display:flex;justify-content:space-between;padding:6px 0;font:14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}
.cl-cartsum-row strong{color:#F5F5F0}
.cl-cartsum-hr{border:none;height:1px;background:rgba(245,245,240,.08);margin:8px 0}
.cl-cartsum-total{font-size:18px;color:#B9F36B}
.cl-cartsum-btn{margin-top:14px;width:100%;padding:12px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:10px;cursor:pointer}`});

R({c:'ecommerce',n:'Product Rating Stars Display',d:'A read-only star rating display with numeric score.',l:'Easy',s:'.cl-prodrate',
h:'<div class="cl-prodrate"><span class="cl-prodrate-stars">&#9733;&#9733;&#9733;&#9733;&#9734;</span><span class="cl-prodrate-score">4.0</span><span class="cl-prodrate-count">(128 reviews)</span></div>',
css:`.cl-prodrate{display:flex;align-items:center;gap:6px}
.cl-prodrate-stars{font-size:16px;color:#f59e0b;letter-spacing:2px}
.cl-prodrate-score{font:700 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-prodrate-count{font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35)}`});

/* ============ TESTIMONIALS ============ */
R({c:'testimonials',n:'Five-Star Review Testimonial',d:'A testimonial card with star rating above the quote text.',l:'Easy',s:'.cl-startesti',
h:'<div class="cl-startesti"><div class="cl-startesti-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p>"Codely changed how I build websites. The component quality is exceptional."</p><div class="cl-startesti-author"><strong>Alex M.</strong><span>Web Developer</span></div></div>',
css:`.cl-startesti{max-width:360px;padding:24px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-startesti-stars{font-size:16px;color:#f59e0b;letter-spacing:2px;margin-bottom:12px}
.cl-startesti p{margin:0 0 14px;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.7);font-style:italic}
.cl-startesti-author strong{font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;display:block}
.cl-startesti-author span{font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4)}`});

/* ============ FAQ ============ */
R({c:'faq',n:'Expandable FAQ Accordion',d:'An accordion-style FAQ section with expand/collapse for each question.',l:'Easy',s:'.cl-faqacc',
h:'<div class="cl-faqacc"><details class="cl-faqacc-item"><summary>What is Codely?</summary><p>Codely is a creative development platform that brings together UI components, design tools, and AI-assisted workflows.</p></details><details class="cl-faqacc-item"><summary>Is it free?</summary><p>Codely offers a free tier with 100 components and a Pro plan with 2,000+ components.</p></details></div>',
css:`.cl-faqacc{max-width:560px;display:flex;flex-direction:column;gap:4px}
.cl-faqacc-item{background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:10px;overflow:hidden}
.cl-faqacc-item summary{padding:14px 18px;font:600 15px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0;cursor:pointer;list-style:none}
.cl-faqacc-item summary::marker{display:none}
.cl-faqacc-item[open]{border-color:rgba(185,243,107,.15)}
.cl-faqacc-item p{margin:0;padding:0 18px 14px;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}`});

/* ============ AUTH ============ */
R({c:'auth',n:'OAuth Provider Login Buttons',d:'A set of social login buttons for OAuth providers.',l:'Easy',s:'.cl-soclog',
h:'<div class="cl-soclog"><button class="cl-soclog-btn"><span>G</span>Continue with Google</button><button class="cl-soclog-btn"><span>&#128187;</span>Continue with GitHub</button></div>',
css:`.cl-soclog{display:flex;flex-direction:column;gap:8px;max-width:320px}
.cl-soclog-btn{display:flex;align-items:center;gap:10px;width:100%;padding:12px 16px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:10px;cursor:pointer;transition:background .12s}
.cl-soclog-btn:hover{background:rgba(245,245,240,.08)}
.cl-soclog-btn span{font-size:18px;width:24px;text-align:center}
@media(prefers-reduced-motion:reduce){.cl-soclog-btn{transition:none}}
html[data-motion=reduce] .cl-soclog-btn{transition:none}`});

/* ============ TABLES ============ */
R({c:'tables',n:'Sortable Column Header',d:'A table header cell with sort direction indicator.',l:'Easy',s:'.cl-sorthd',
h:'<table style="border-collapse:collapse;width:100%;max-width:480px"><thead><tr><th class="cl-sorthd cl-sorthd-asc">Name</th><th class="cl-sorthd">Category</th><th class="cl-sorthd">Date</th></tr></thead><tbody><tr><td class="cl-sorttd">Button Group</td><td class="cl-sorttd">Buttons</td><td class="cl-sorttd">Dec 13</td></tr></tbody></table>',
css:`.cl-sorthd{padding:10px 14px;font:600 12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5);text-align:left;text-transform:uppercase;letter-spacing:.04em;border-bottom:1px solid rgba(245,245,240,.08);cursor:pointer;position:relative;white-space:nowrap;user-select:none}
.cl-sorthd:hover{color:#F5F5F0}
.cl-sorthd::after{content:"\\2195";margin-left:4px;font-size:10px;opacity:.4}
.cl-sorthd-asc::after{content:"\\2191";opacity:1;color:#B9F36B}
.cl-sorthd-desc::after{content:"\\2193";opacity:1;color:#B9F36B}
.cl-sorttd{padding:10px 14px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;border-bottom:1px solid rgba(245,245,240,.04)}`});

/* ============ BLOG ============ */
R({c:'blog',n:'Blog Post Metadata Bar',d:'A metadata bar showing author, date, read time, and category for a blog post.',l:'Easy',s:'.cl-blogmeta',
h:'<div class="cl-blogmeta"><span class="cl-blogmeta-cat">Tutorial</span><span>&#183;</span><span>Kristine Danan</span><span>&#183;</span><time>Dec 13, 2026</time><span>&#183;</span><span>5 min read</span></div>',
css:`.cl-blogmeta{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4)}
.cl-blogmeta-cat{padding:3px 8px;font:600 11px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B;background:rgba(185,243,107,.08);border-radius:4px;text-transform:uppercase}`});

/* ============ SCROLL ============ */
R({c:'scroll',n:'Scroll Progress Indicator',d:'A thin progress bar at the top of the page that fills as the user scrolls.',l:'Easy',s:'.cl-scrprog',
h:'<div class="cl-scrprog"><div class="cl-scrprog-fill" style="width:40%"></div></div>',
css:`.cl-scrprog{position:fixed;top:0;left:0;right:0;height:3px;background:transparent;z-index:999}
.cl-scrprog-fill{height:100%;background:linear-gradient(90deg,#B9F36B,#A78BFA);border-radius:0 2px 2px 0;transition:width .1s linear}
@media(prefers-reduced-motion:reduce){.cl-scrprog-fill{transition:none}}
html[data-motion=reduce] .cl-scrprog-fill{transition:none}`});

/* ============ ENTRANCE ============ */
R({c:'entrance',n:'Stagger Fade-In List',d:'A list where each item fades in with a staggered delay.',l:'Easy',s:'.cl-stagfade',
h:'<ul class="cl-stagfade"><li style="--d:0">First item</li><li style="--d:1">Second item</li><li style="--d:2">Third item</li><li style="--d:3">Fourth item</li></ul>',
css:`.cl-stagfade{list-style:none;padding:0;margin:0;max-width:300px}
.cl-stagfade li{padding:12px 0;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;border-bottom:1px solid rgba(245,245,240,.04);opacity:0;animation:cl-stagfade-in .4s ease forwards;animation-delay:calc(var(--d,0) * .08s)}
@keyframes cl-stagfade-in{to{opacity:1}}
@media(prefers-reduced-motion:reduce){.cl-stagfade li{animation:none;opacity:1}}
html[data-motion=reduce] .cl-stagfade li{animation:none;opacity:1}`});

/* ============ BACKGROUNDS ============ */
R({c:'backgrounds',n:'Dot Grid Pattern Background',d:'A subtle dot grid pattern background using CSS radial gradients.',l:'Easy',s:'.cl-dotbg',
h:'<div class="cl-dotbg" style="height:200px;border-radius:14px"></div>',
css:`.cl-dotbg{width:100%;box-sizing:border-box}\n.cl-dotbg{background-color:#151719;background-image:radial-gradient(circle,rgba(245,245,240,.06) 1px,transparent 1px);background-size:24px 24px}`});

/* ============ CHARTS ============ */
R({c:'charts',n:'Labeled Horizontal Bar Chart',d:'A simple horizontal bar chart with labeled values.',l:'Easy',s:'.cl-hbar',
h:'<div class="cl-hbar"><div class="cl-hbar-row"><span class="cl-hbar-lbl">Buttons</span><div class="cl-hbar-track"><div class="cl-hbar-fill" style="width:85%"></div></div><span class="cl-hbar-val">46</span></div><div class="cl-hbar-row"><span class="cl-hbar-lbl">Cards</span><div class="cl-hbar-track"><div class="cl-hbar-fill cl-hbar-vi" style="width:46%"></div></div><span class="cl-hbar-val">25</span></div><div class="cl-hbar-row"><span class="cl-hbar-lbl">Forms</span><div class="cl-hbar-track"><div class="cl-hbar-fill" style="width:68%"></div></div><span class="cl-hbar-val">37</span></div></div>',
css:`.cl-hbar{max-width:400px;display:flex;flex-direction:column;gap:10px}
.cl-hbar-row{display:flex;align-items:center;gap:10px}
.cl-hbar-lbl{width:70px;font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55);text-align:right}
.cl-hbar-track{flex:1;height:8px;background:rgba(245,245,240,.06);border-radius:4px;overflow:hidden}
.cl-hbar-fill{height:100%;background:#B9F36B;border-radius:4px}
.cl-hbar-vi{background:#A78BFA}
.cl-hbar-val{width:30px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}`});

/* ============ MEDIA ============ */
R({c:'media',n:'Audio Waveform Player',d:'A compact audio player bar with a waveform visualization placeholder.',l:'Easy',s:'.cl-wavpl',
h:'<div class="cl-wavpl"><button class="cl-wavpl-play" aria-label="Play">&#9654;</button><div class="cl-wavpl-wave"><div class="cl-wavpl-prog" style="width:40%"></div></div><span class="cl-wavpl-time">1:23 / 3:45</span></div>',
css:`.cl-wavpl{display:flex;align-items:center;gap:10px;padding:10px 14px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:10px;max-width:400px}
.cl-wavpl-play{width:32px;height:32px;display:flex;align-items:center;justify-content:center;font-size:14px;color:#151719;background:#B9F36B;border:none;border-radius:50%;cursor:pointer;flex-shrink:0}
.cl-wavpl-wave{flex:1;height:24px;background:rgba(245,245,240,.04);border-radius:4px;position:relative;overflow:hidden}
.cl-wavpl-prog{position:absolute;top:0;left:0;bottom:0;background:rgba(185,243,107,.15);border-radius:4px}
.cl-wavpl-time{font:12px/1 var(--font-mono,JetBrains Mono,monospace);color:rgba(245,245,240,.4);white-space:nowrap}`});

/* ============ PAGINATION ============ */
R({c:'pagination',n:'Compact Dot Pagination',d:'Dot-style pagination indicators for carousels and slideshows.',l:'Easy',s:'.cl-dotpag',
h:'<div class="cl-dotpag"><button class="cl-dotpag-dot cl-dotpag-on" aria-label="Slide 1"></button><button class="cl-dotpag-dot" aria-label="Slide 2"></button><button class="cl-dotpag-dot" aria-label="Slide 3"></button><button class="cl-dotpag-dot" aria-label="Slide 4"></button></div>',
css:`.cl-dotpag{display:flex;gap:6px;justify-content:center;padding:8px}
.cl-dotpag-dot{width:8px;height:8px;border-radius:50%;background:rgba(245,245,240,.15);border:none;cursor:pointer;padding:0;transition:background .15s,transform .15s}
.cl-dotpag-dot:hover{background:rgba(245,245,240,.3)}
.cl-dotpag-on{background:#B9F36B;transform:scale(1.25)}
@media(prefers-reduced-motion:reduce){.cl-dotpag-dot{transition:none}}
html[data-motion=reduce] .cl-dotpag-dot{transition:none}`});

/* ============ TOGGLES ============ */
R({c:'toggles',n:'Dark Mode Toggle Switch',d:'A sun/moon toggle switch for dark and light mode selection.',l:'Easy',s:'.cl-dmtog',
h:'<button class="cl-dmtog" aria-label="Toggle dark mode"><span class="cl-dmtog-sun">&#9728;</span><span class="cl-dmtog-moon">&#9790;</span><span class="cl-dmtog-thumb"></span></button>',
css:`.cl-dmtog{position:relative;display:inline-flex;align-items:center;width:56px;height:28px;padding:0 6px;background:rgba(245,245,240,.08);border:1px solid rgba(245,245,240,.1);border-radius:14px;cursor:pointer;justify-content:space-between;font-size:14px}
.cl-dmtog-sun{color:#f59e0b}
.cl-dmtog-moon{color:rgba(245,245,240,.4)}
.cl-dmtog-thumb{position:absolute;top:3px;left:3px;width:22px;height:22px;background:#B9F36B;border-radius:50%;transition:transform .2s}
.cl-dmtog[aria-pressed=true] .cl-dmtog-thumb{transform:translateX(28px)}
@media(prefers-reduced-motion:reduce){.cl-dmtog-thumb{transition:none}}
html[data-motion=reduce] .cl-dmtog-thumb{transition:none}`});

/* ============ TOOLTIPS ============ */
R({c:'tooltips',n:'Rich Tooltip with Arrow',d:'A tooltip with a title, description text, and a pointer arrow.',l:'Easy',s:'.cl-rtip',
h:'<div class="cl-rtip"><strong>Export</strong><p>Download this component as HTML, CSS, and JS.</p><div class="cl-rtip-arrow"></div></div>',
css:`.cl-rtip{position:relative;max-width:240px;padding:12px 16px;background:#151719;border:1px solid rgba(245,245,240,.12);border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,.3)}
.cl-rtip strong{font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;display:block;margin-bottom:4px}
.cl-rtip p{margin:0;font:12px/1.4 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}
.cl-rtip-arrow{position:absolute;bottom:-5px;left:50%;transform:translateX(-50%) rotate(45deg);width:10px;height:10px;background:#151719;border-right:1px solid rgba(245,245,240,.12);border-bottom:1px solid rgba(245,245,240,.12)}`});
