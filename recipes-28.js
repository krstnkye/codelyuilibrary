/* Codely — batch 6: Modals, Dialogs, Alerts, Banners, Pagination, Tabs expanded, Menus, Kbd shortcuts
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ MODALS ============ */
R({c:'modals',n:'Centered Modal',d:'Dark modal dialog with overlay backdrop and close button.',l:'Medium',s:'.cl-modal',
h:`<div class="cl-modal-overlay"><div class="cl-modal"><button type="button" class="close" aria-label="Close">✕</button><h2>Confirm Action</h2><p>Are you sure you want to proceed? This action cannot be undone.</p><div class="actions"><button type="button" class="btn sec">Cancel</button><button type="button" class="btn pri">Confirm</button></div></div></div>`,
css:`.cl-modal-overlay{position:relative;min-height:300px;display:grid;place-items:center;background:rgba(0,0,0,.6);border-radius:12px;font:400 14px/1.5 Inter,sans-serif}
.cl-modal{width:90%;max-width:420px;background:#1e2024;border:1px solid #333;border-radius:16px;padding:24px;position:relative}
.cl-modal .close{position:absolute;top:12px;right:12px;background:0;border:0;color:#888;font-size:18px;cursor:pointer;padding:4px}
.cl-modal h2{margin:0 0 8px;color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif}
.cl-modal p{color:#888;margin:0 0 20px}
.cl-modal .actions{display:flex;gap:8px;justify-content:flex-end}
.cl-modal .btn{padding:8px 20px;border-radius:8px;font:600 13px Inter,sans-serif;border:0;cursor:pointer}
.cl-modal .pri{background:#B9F36B;color:#151719}
.cl-modal .sec{background:#2a2d31;color:#ccc}`});

R({c:'modals',n:'Full-Screen Modal',d:'Full-screen takeover modal with header bar and scrollable content.',l:'Medium',s:'.cl-modal-full',
h:`<div class="cl-modal-full"><div class="head"><h2>Settings</h2><button type="button">✕</button></div><div class="body"><p>Full-screen modal content goes here. This is useful for complex forms, media galleries, or settings panels that need more space.</p></div></div>`,
css:`.cl-modal-full{min-height:300px;background:#151719;border-radius:12px;overflow:hidden;font:400 14px/1.5 Inter,sans-serif}
.cl-modal-full .head{display:flex;align-items:center;justify-content:space-between;padding:16px 24px;border-bottom:1px solid #222;background:#1a1c1e}
.cl-modal-full h2{margin:0;color:#F5F5F0;font:700 16px "Space Grotesk",sans-serif}
.cl-modal-full .head button{background:0;border:0;color:#888;font-size:18px;cursor:pointer}
.cl-modal-full .body{padding:24px;color:#888}`});

R({c:'modals',n:'Bottom Sheet Modal',d:'Mobile-style bottom sheet modal that slides up from the bottom.',l:'Medium',s:'.cl-modal-sheet',
h:`<div class="cl-modal-sheet-wrap"><div class="cl-modal-sheet"><div class="handle"></div><h3>Select Option</h3><ul><li>Option A</li><li>Option B</li><li>Option C</li></ul></div></div>`,
css:`.cl-modal-sheet-wrap{position:relative;min-height:300px;background:rgba(0,0,0,.4);border-radius:12px;display:flex;align-items:flex-end;font:400 14px/1.5 Inter,sans-serif}
.cl-modal-sheet{width:100%;background:#1e2024;border-radius:16px 16px 0 0;padding:16px 24px 24px;border-top:1px solid #333}
.cl-modal-sheet .handle{width:40px;height:4px;background:#444;border-radius:2px;margin:0 auto 16px}
.cl-modal-sheet h3{color:#F5F5F0;font:700 16px "Space Grotesk",sans-serif;margin:0 0 12px}
.cl-modal-sheet ul{list-style:none;padding:0;margin:0}
.cl-modal-sheet li{padding:14px 0;border-bottom:1px solid #222;color:#ccc;cursor:pointer}
.cl-modal-sheet li:hover{color:#B9F36B}`});

R({c:'alerts',n:'Info Alert',d:'Informational alert banner with icon and dismiss button.',l:'Easy',s:'.cl-alert-info',
h:`<div class="cl-alert-info"><span class="icon">ℹ</span><p>Your account verification is pending. Please check your email.</p><button type="button" class="dismiss">✕</button></div>`,
css:`.cl-alert-info{display:flex;align-items:center;gap:12px;padding:14px 16px;background:rgba(59,130,246,.1);border:1px solid rgba(59,130,246,.2);border-radius:10px;font:400 14px/1.5 Inter,sans-serif;color:#93c5fd}
.cl-alert-info .icon{font-size:18px;flex-shrink:0}
.cl-alert-info p{margin:0;flex:1}
.cl-alert-info .dismiss{background:0;border:0;color:#93c5fd;font-size:16px;cursor:pointer;padding:0;opacity:.6}
.cl-alert-info .dismiss:hover{opacity:1}`});

R({c:'alerts',n:'Success Alert',d:'Success alert with green accent and check icon.',l:'Easy',s:'.cl-alert-success',
h:`<div class="cl-alert-success"><span class="icon">✓</span><p>Changes saved successfully!</p></div>`,
css:`.cl-alert-success{display:flex;align-items:center;gap:12px;padding:14px 16px;background:rgba(34,197,94,.1);border:1px solid rgba(34,197,94,.2);border-radius:10px;font:400 14px/1.5 Inter,sans-serif;color:#86efac}
.cl-alert-success .icon{width:24px;height:24px;display:grid;place-items:center;background:rgba(34,197,94,.2);border-radius:50%;font-size:12px;flex-shrink:0}`});

R({c:'alerts',n:'Warning Alert',d:'Warning alert with amber accent and exclamation icon.',l:'Easy',s:'.cl-alert-warn',
h:`<div class="cl-alert-warn"><span class="icon">⚠</span><div><p class="title">Storage Almost Full</p><p class="desc">You have used 90% of your storage quota.</p></div></div>`,
css:`.cl-alert-warn{display:flex;align-items:flex-start;gap:12px;padding:14px 16px;background:rgba(234,179,8,.08);border:1px solid rgba(234,179,8,.2);border-radius:10px;font:400 14px/1.5 Inter,sans-serif}
.cl-alert-warn .icon{font-size:18px;color:#fbbf24;flex-shrink:0;margin-top:2px}
.cl-alert-warn .title{color:#fde68a;font-weight:600;margin:0}
.cl-alert-warn .desc{color:#d4a017;margin:4px 0 0;font-size:13px}`});

R({c:'alerts',n:'Error Alert',d:'Error alert with red accent and retry action.',l:'Easy',s:'.cl-alert-error',
h:`<div class="cl-alert-error"><span class="icon">✕</span><div class="body"><p>Failed to save changes. Please try again.</p><button type="button">Retry</button></div></div>`,
css:`.cl-alert-error{display:flex;align-items:flex-start;gap:12px;padding:14px 16px;background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.2);border-radius:10px;font:400 14px/1.5 Inter,sans-serif}
.cl-alert-error .icon{width:24px;height:24px;display:grid;place-items:center;background:rgba(239,68,68,.2);border-radius:50%;color:#fca5a5;font-size:12px;flex-shrink:0}
.cl-alert-error .body p{margin:0;color:#fca5a5}
.cl-alert-error .body button{margin-top:8px;padding:5px 14px;background:rgba(239,68,68,.2);border:1px solid rgba(239,68,68,.3);border-radius:6px;color:#fca5a5;font:600 12px Inter,sans-serif;cursor:pointer}`});

R({c:'alerts',n:'Top Banner',d:'Sticky top banner for announcements with gradient background.',l:'Easy',s:'.cl-banner-top',
h:`<div class="cl-banner-top"><p>🎉 New feature: Dark mode is now available! <a href="#">Learn more →</a></p></div>`,
css:`.cl-banner-top{padding:10px 24px;background:linear-gradient(90deg,#B9F36B,#A78BFA);text-align:center;font:600 13px/1.5 Inter,sans-serif;color:#151719}
.cl-banner-top a{color:#151719;margin-left:4px;text-decoration:underline}`});

R({c:'alerts',n:'Cookie Banner',d:'Bottom cookie consent banner with accept and settings buttons.',l:'Easy',s:'.cl-banner-cookie',
h:`<div class="cl-banner-cookie"><p>We use cookies to enhance your experience. By continuing, you agree to our cookie policy.</p><div class="actions"><button type="button" class="sec">Settings</button><button type="button" class="pri">Accept All</button></div></div>`,
css:`.cl-banner-cookie{display:flex;align-items:center;gap:16px;padding:16px 24px;background:#1e2024;border-top:1px solid #333;font:400 13px/1.5 Inter,sans-serif;color:#888}
.cl-banner-cookie p{margin:0;flex:1}
.cl-banner-cookie .actions{display:flex;gap:8px;flex-shrink:0}
.cl-banner-cookie .pri{padding:8px 18px;background:#B9F36B;color:#151719;border:0;border-radius:8px;font:600 13px Inter,sans-serif;cursor:pointer}
.cl-banner-cookie .sec{padding:8px 18px;background:0;color:#ccc;border:1px solid #444;border-radius:8px;font:600 13px Inter,sans-serif;cursor:pointer}
@media (max-width:319px){:where(body) .cl-banner-cookie{flex-wrap:wrap;padding:14px 16px;gap:12px}.cl-banner-cookie p{flex-basis:100%}.cl-banner-cookie .pri,.cl-banner-cookie .sec{padding:8px 14px}}`});

/* ============ PAGINATION ============ */
R({c:'pagination',n:'Dot Pagination',d:'Minimal dot-style pagination for carousels and sliders.',l:'Easy',s:'.cl-pagination-dots',
h:`<div class="cl-pagination-dots"><span></span><span class="active"></span><span></span><span></span><span></span></div>`,
css:`.cl-pagination-dots{display:flex;gap:8px;justify-content:center;padding:16px}
.cl-pagination-dots span{width:8px;height:8px;border-radius:50%;background:#333;cursor:pointer;transition:all .2s}
.cl-pagination-dots .active{width:24px;border-radius:4px;background:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-pagination-dots,.cl-pagination-dots *,.cl-pagination-dots::before,.cl-pagination-dots::after,.cl-pagination-dots *::before,.cl-pagination-dots *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'pagination',n:'Cursor Pagination',d:'API-style cursor pagination with prev/next and page info.',l:'Easy',s:'.cl-pagination-cursor',
h:`<div class="cl-pagination-cursor"><button type="button">← Previous</button><span>Page 3 of 12</span><button type="button">Next →</button></div>`,
css:`.cl-pagination-cursor{display:flex;align-items:center;justify-content:space-between;padding:12px 0;font:500 13px/1 Inter,sans-serif}
.cl-pagination-cursor button{padding:8px 16px;background:#1e2024;border:1px solid #333;border-radius:8px;color:#ccc;cursor:pointer;transition:border-color .2s}
.cl-pagination-cursor button:hover{border-color:#B9F36B;color:#F5F5F0}
.cl-pagination-cursor span{color:#8E8E8E}
@media (prefers-reduced-motion:reduce){.cl-pagination-cursor,.cl-pagination-cursor *,.cl-pagination-cursor::before,.cl-pagination-cursor::after,.cl-pagination-cursor *::before,.cl-pagination-cursor *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ TABS (expanded) ============ */
R({c:'tabs',n:'Pill Tabs',d:'Rounded pill-shaped tabs with filled active state.',l:'Easy',s:'.cl-tabs-pill',
h:`<div class="cl-tabs-pill"><button type="button" class="active">All</button><button type="button">Design</button><button type="button">Code</button><button type="button">Docs</button></div>`,
css:`.cl-tabs-pill{display:flex;gap:6px;padding:4px;background:#1e2024;border-radius:12px;font:500 13px/1 Inter,sans-serif;width:fit-content}
.cl-tabs-pill button{padding:8px 18px;background:0;border:0;border-radius:8px;color:#888;cursor:pointer;transition:all .2s}
.cl-tabs-pill .active{background:#B9F36B;color:#151719;font-weight:600}
@media (prefers-reduced-motion:reduce){.cl-tabs-pill,.cl-tabs-pill *,.cl-tabs-pill::before,.cl-tabs-pill::after,.cl-tabs-pill *::before,.cl-tabs-pill *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media (max-width:319px){:where(body) .cl-tabs-pill{flex-wrap:wrap;max-width:100%;gap:4px}.cl-tabs-pill button{padding:8px 10px}}`});

R({c:'navigation',n:'Context Menu',d:'Right-click context menu with nested submenus indicated by arrows.',l:'Medium',s:'.cl-menu-ctx',
h:`<div class="cl-menu-ctx"><div class="item">Cut</div><div class="item">Copy</div><div class="item">Paste</div><div class="sep"></div><div class="item sub">Share →</div><div class="sep"></div><div class="item">Select All</div></div>`,
css:`.cl-menu-ctx{width:180px;background:#1a1c1e;border:1px solid #333;border-radius:8px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.5);font:400 13px/1 Inter,sans-serif}
.cl-menu-ctx .item{padding:8px 12px;border-radius:5px;color:#ccc;cursor:pointer;transition:background .1s}
.cl-menu-ctx .item:hover{background:#2a2d31}
.cl-menu-ctx .sub{display:flex;justify-content:space-between}
.cl-menu-ctx .sep{height:1px;background:#222;margin:4px 0}
@media (prefers-reduced-motion:reduce){.cl-menu-ctx,.cl-menu-ctx *,.cl-menu-ctx::before,.cl-menu-ctx::after,.cl-menu-ctx *::before,.cl-menu-ctx *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'badges',n:'Keyboard Shortcut List',d:'List of keyboard shortcuts with key badges.',l:'Easy',s:'.cl-kbd-list',
h:`<div class="cl-kbd-list"><div class="row"><span>Search</span><div class="keys"><kbd>⌘</kbd><kbd>K</kbd></div></div><div class="row"><span>New File</span><div class="keys"><kbd>⌘</kbd><kbd>N</kbd></div></div><div class="row"><span>Save</span><div class="keys"><kbd>⌘</kbd><kbd>S</kbd></div></div><div class="row"><span>Toggle Sidebar</span><div class="keys"><kbd>⌘</kbd><kbd>B</kbd></div></div></div>`,
css:`.cl-kbd-list{max-width:360px;font:400 14px/1.5 Inter,sans-serif}
.cl-kbd-list .row{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #1e2024}
.cl-kbd-list .row span{color:#ccc}
.cl-kbd-list .keys{display:flex;gap:4px}
.cl-kbd-list kbd{display:inline-block;min-width:24px;padding:3px 8px;background:#1e2024;border:1px solid #333;border-radius:5px;font:600 12px "JetBrains Mono",monospace;color:#888;text-align:center;box-shadow:0 1px 0 #111}`});

/* ============ FILE TREES ============ */
R({c:'navigation',n:'File Explorer',d:'Nested file tree with folder and file icons.',l:'Medium',s:'.cl-file-tree',
h:`<div class="cl-file-tree"><div class="folder open"><span>📁 src</span><div class="children"><div class="folder"><span>📁 components</span></div><div class="file"><span>📄 App.js</span></div><div class="file"><span>📄 index.js</span></div></div></div><div class="folder"><span>📁 public</span></div><div class="file"><span>📄 package.json</span></div><div class="file"><span>📄 README.md</span></div></div>`,
css:`.cl-file-tree{font:400 13px/2 "JetBrains Mono",monospace;color:#ccc;padding:12px}
.cl-file-tree .folder>span{cursor:pointer;color:#B9F36B}
.cl-file-tree .folder>span:hover,.cl-file-tree .file>span:hover{color:#F5F5F0}
.cl-file-tree .children{padding-left:20px;border-left:1px solid #222}
.cl-file-tree .file>span{color:#888}`});

R({c:'empty',n:'Empty State Illustration',d:'Illustrated empty state with icon, message, and action button.',l:'Easy',s:'.cl-empty-illust',
h:`<div class="cl-empty-illust"><div class="icon">📭</div><h3>No messages yet</h3><p>Start a conversation or invite your team.</p><button type="button">Get Started</button></div>`,
css:`.cl-empty-illust{text-align:center;padding:48px 24px;font:400 14px/1.5 Inter,sans-serif}
.cl-empty-illust .icon{font-size:48px;margin-bottom:12px;opacity:.6}
.cl-empty-illust h3{color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif;margin:0 0 6px}
.cl-empty-illust p{color:#888;margin:0 0 20px}
.cl-empty-illust button{padding:10px 24px;background:#B9F36B;color:#151719;border:0;border-radius:8px;font:600 14px Inter,sans-serif;cursor:pointer}`});

R({c:'empty',n:'No Results Found',d:'Search no-results state with retry suggestion.',l:'Easy',s:'.cl-empty-search',
h:`<div class="cl-empty-search"><div class="icon">🔍</div><h3>No results found</h3><p>Try adjusting your search or filter to find what you're looking for.</p></div>`,
css:`.cl-empty-search{text-align:center;padding:48px 24px;font:400 14px/1.5 Inter,sans-serif}
.cl-empty-search .icon{font-size:40px;margin-bottom:12px;opacity:.4}
.cl-empty-search h3{color:#ccc;font:600 16px "Space Grotesk",sans-serif;margin:0 0 6px}
.cl-empty-search p{color:#8E8E8E;margin:0;max-width:300px;margin-inline:auto}`});

/* ============ CARDS (expanded) ============ */
R({c:'cards',n:'Feature Card',d:'Card with icon, title, description, and hover elevation effect.',l:'Easy',s:'.cl-card-feat',
h:`<div class="cl-card-feat"><div class="icon">⚡</div><h3>Lightning Fast</h3><p>Optimized for performance with lazy loading and code splitting.</p></div>`,
css:`.cl-card-feat{max-width:280px;padding:24px;background:#1e2024;border:1px solid #222;border-radius:14px;font:400 14px/1.6 Inter,sans-serif;transition:transform .2s,box-shadow .2s;cursor:default}
.cl-card-feat:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(0,0,0,.3)}
.cl-card-feat .icon{font-size:28px;margin-bottom:12px}
.cl-card-feat h3{margin:0 0 6px;color:#F5F5F0;font:700 16px "Space Grotesk",sans-serif}
.cl-card-feat p{color:#888;margin:0}
@media (prefers-reduced-motion:reduce){.cl-card-feat,.cl-card-feat *,.cl-card-feat::before,.cl-card-feat::after,.cl-card-feat *::before,.cl-card-feat *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'cards',n:'Pricing Card',d:'Pricing tier card with price, features list, and CTA button.',l:'Medium',s:'.cl-card-price',
h:`<div class="cl-card-price"><span class="tier">Pro</span><div class="price"><strong>$19</strong><span>/month</span></div><ul><li>✓ Unlimited projects</li><li>✓ Priority support</li><li>✓ Custom themes</li><li>✓ API access</li></ul><button type="button">Get Started</button></div>`,
css:`.cl-card-price{max-width:280px;padding:28px;background:#1e2024;border:2px solid #B9F36B;border-radius:16px;font:400 14px/1.5 Inter,sans-serif;text-align:center}
.cl-card-price .tier{display:inline-block;padding:4px 14px;background:rgba(185,243,107,.1);color:#B9F36B;border-radius:999px;font:700 12px Inter,sans-serif;text-transform:uppercase;letter-spacing:.5px}
.cl-card-price .price{margin:16px 0}
.cl-card-price .price strong{font:800 36px "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-card-price .price span{color:#888;font-size:14px}
.cl-card-price ul{list-style:none;padding:0;margin:0 0 20px;text-align:left}
.cl-card-price li{padding:8px 0;border-bottom:1px solid #222;color:#ccc;font-size:13px}
.cl-card-price button{width:100%;box-sizing:border-box;padding:12px;background:#B9F36B;color:#151719;border:0;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer}`});

R({c:'cards',n:'Settings List',d:'Settings list with toggle descriptions and dividers.',l:'Easy',s:'.cl-list-settings',
h:`<div class="cl-list-settings"><div class="row"><div><h4>Dark Mode</h4><p>Use dark theme across the application</p></div><div class="toggle on"><div class="thumb"></div></div></div><div class="row"><div><h4>Notifications</h4><p>Receive push notifications for updates</p></div><div class="toggle"><div class="thumb"></div></div></div><div class="row"><div><h4>Auto-save</h4><p>Automatically save changes every 30 seconds</p></div><div class="toggle on"><div class="thumb"></div></div></div></div>`,
css:`.cl-list-settings{max-width:400px;font:400 14px/1.4 Inter,sans-serif}
.cl-list-settings .row{display:flex;align-items:center;justify-content:space-between;padding:16px 0;border-bottom:1px solid #1e2024}
.cl-list-settings h4{margin:0;color:#F5F5F0;font-size:14px;font-weight:600}
.cl-list-settings p{margin:4px 0 0;color:#888;font-size:12px}
.cl-list-settings .toggle{width:44px;height:24px;background:#333;border-radius:12px;position:relative;cursor:pointer;flex-shrink:0;transition:background .2s}
.cl-list-settings .toggle.on{background:#B9F36B}
.cl-list-settings .thumb{width:20px;height:20px;background:#fff;border-radius:50%;position:absolute;top:2px;left:2px;transition:left .2s}
.cl-list-settings .toggle.on .thumb{left:22px}
@media (prefers-reduced-motion:reduce){.cl-list-settings,.cl-list-settings *,.cl-list-settings::before,.cl-list-settings::after,.cl-list-settings *::before,.cl-list-settings *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Login Form',d:'Complete login form with email, password, remember me, and forgot password.',l:'Medium',s:'.cl-form-login',
h:`<form class="cl-form-login" onsubmit="return false"><h2>Sign In</h2><label>Email<input type="email" placeholder="you@example.com"></label><label>Password<input type="password" placeholder="••••••••"></label><div class="row"><label class="check"><input type="checkbox"> Remember me</label><a href="#">Forgot password?</a></div><button type="submit">Sign In</button></form>`,
css:`.cl-form-login{max-width:360px;padding:32px;background:#1e2024;border-radius:16px;font:400 14px/1.5 Inter,sans-serif}
.cl-form-login h2{margin:0 0 20px;color:#F5F5F0;font:700 22px "Space Grotesk",sans-serif;text-align:center}
.cl-form-login label{display:block;color:#888;font-size:13px;font-weight:500;margin-bottom:16px}
.cl-form-login input[type="email"],.cl-form-login input[type="password"]{display:block;width:100%;margin-top:6px;padding:10px 14px;background:#151719;border:1px solid #333;border-radius:8px;color:#F5F5F0;font:400 14px Inter,sans-serif;box-sizing:border-box;transition:border-color .2s}
.cl-form-login input:focus{outline:0;border-color:#B9F36B}
.cl-form-login .row{display:flex;justify-content:space-between;align-items:center;margin-bottom:20px;font-size:13px}
.cl-form-login .check{display:flex;align-items:center;gap:6px;color:#888;margin:0}
.cl-form-login .check input{accent-color:#B9F36B}
.cl-form-login a{color:#A78BFA;text-decoration:none;font-size:13px}
.cl-form-login button{width:100%;box-sizing:border-box;padding:12px;background:#B9F36B;color:#151719;border:0;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer}
@media (prefers-reduced-motion:reduce){.cl-form-login,.cl-form-login *,.cl-form-login::before,.cl-form-login::after,.cl-form-login *::before,.cl-form-login *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Contact Form',d:'Contact form with name, email, message, and submit button.',l:'Medium',s:'.cl-form-contact',
h:`<form class="cl-form-contact" onsubmit="return false"><h3>Get in Touch</h3><div class="grid"><label>Name<input type="text" placeholder="Your name"></label><label>Email<input type="email" placeholder="you@example.com"></label></div><label>Message<textarea rows="4" placeholder="Your message…"></textarea></label><button type="submit">Send Message</button></form>`,
css:`.cl-form-contact{max-width:480px;padding:28px;background:#1e2024;border-radius:16px;font:400 14px/1.5 Inter,sans-serif}
.cl-form-contact h3{margin:0 0 20px;color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif}
.cl-form-contact .grid{display:grid;grid-template-columns:1fr 1fr;gap:16px}
.cl-form-contact label{display:block;color:#888;font-size:13px;font-weight:500;margin-bottom:16px}
.cl-form-contact input,.cl-form-contact textarea{display:block;width:100%;margin-top:6px;padding:10px 14px;background:#151719;border:1px solid #333;border-radius:8px;color:#F5F5F0;font:400 14px Inter,sans-serif;box-sizing:border-box;resize:vertical;transition:border-color .2s}
.cl-form-contact input:focus,.cl-form-contact textarea:focus{outline:0;border-color:#B9F36B}
.cl-form-contact button{padding:12px 28px;background:#B9F36B;color:#151719;border:0;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer}
@media (prefers-reduced-motion:reduce){.cl-form-contact,.cl-form-contact *,.cl-form-contact::before,.cl-form-contact::after,.cl-form-contact *::before,.cl-form-contact *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ MISC EXTRAS ============ */
R({c:'text',n:'Inline Code',d:'Styled inline code element for documentation.',l:'Easy',s:'.cl-code-inline',
h:`<p style="color:#ccc;font:400 14px/1.6 Inter,sans-serif">Use the <code class="cl-code-inline">useState</code> hook for local state management.</p>`,
css:`.cl-code-inline{padding:2px 8px;background:#1e2024;border:1px solid #333;border-radius:5px;font:400 13px "JetBrains Mono",monospace;color:#B9F36B}`});

R({c:'text',n:'Code Snippet',d:'Multi-line code block with syntax-highlighting-ready styling.',l:'Easy',s:'.cl-code-block',
h:`<pre class="cl-code-block"><code>const greeting = (name) => {
  return \`Hello, \${name}!\`;
};

console.log(greeting('World'));</code></pre>`,
css:`.cl-code-block{padding:16px 20px;background:#0d0f11;border:1px solid #222;border-radius:12px;overflow-x:auto;font:400 13px/1.7 "JetBrains Mono",monospace;color:#ccc;tab-size:2}`});
