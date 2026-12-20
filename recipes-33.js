/* Codely — batch 11 (final push to 1200+): Gradients, Borders, Shadows, Typography, Containers,
   Responsive helpers, Utility patterns, E-commerce, Auth, Admin, Settings panels, Misc patterns
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ GRADIENTS ============ */
R({c:'backgrounds',n:'Gradient Text',d:'Text with gradient fill effect using background-clip.',l:'Easy',s:'.cl-grad-text',
h:`<h2 class="cl-grad-text">Build the Future</h2>`,
css:`.cl-grad-text{font:800 48px/1.1 "Space Grotesk",sans-serif;background:linear-gradient(135deg,#B9F36B,#A78BFA);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;width:fit-content}`});

R({c:'backgrounds',n:'Gradient Border',d:'Card with gradient border using background-origin trick.',l:'Medium',s:'.cl-grad-border',
h:`<div class="cl-grad-border"><div class="inner"><h3>Gradient Border</h3><p>A card with a smooth gradient border effect.</p></div></div>`,
css:`.cl-grad-border{padding:2px;background:linear-gradient(135deg,#B9F36B,#A78BFA);border-radius:14px}
.cl-grad-border .inner{padding:20px;background:#1e2024;border-radius:12px;font:400 14px/1.5 Inter,sans-serif}
.cl-grad-border h3{margin:0 0 6px;color:#F5F5F0;font:700 16px "Space Grotesk",sans-serif}
.cl-grad-border p{color:#888;margin:0}`});

R({c:'backgrounds',n:'Gradient Icon Background',d:'Icon with gradient circular background.',l:'Easy',s:'.cl-grad-icon',
h:`<div class="cl-grad-icon"><span>⚡</span></div>`,
css:`.cl-grad-icon{width:56px;height:56px;display:grid;place-items:center;background:linear-gradient(135deg,#B9F36B,#A78BFA);border-radius:14px;font-size:24px}`});

/* ============ TYPOGRAPHY ============ */
R({c:'text',n:'Display Heading',d:'Large display heading with tight line height.',l:'Easy',s:'.cl-display',
h:`<h1 class="cl-display">Design.<br>Develop.<br>Deliver.</h1>`,
css:`.cl-display{font:900 64px/.95 "Space Grotesk",sans-serif;color:#F5F5F0;letter-spacing:-2px;margin:0}
@media (max-width:319px){:where(body) .cl-display{font-size:clamp(40px,18vw,64px);letter-spacing:-1px}}`});

R({c:'text',n:'Paragraph Styles',d:'Body text with proper line height and max-width for readability.',l:'Easy',s:'.cl-prose',
h:`<div class="cl-prose"><p class="lead">Codely makes building beautiful interfaces fast and enjoyable.</p><p>Our component library includes everything you need for modern web development. From simple buttons to complex data tables, each component is carefully crafted with attention to detail.</p><p>Start building today and ship with confidence.</p></div>`,
css:`.cl-prose{max-width:620px;font:400 16px/1.7 Inter,sans-serif;color:#aaa}
.cl-prose .lead{font-size:20px;color:#ccc;line-height:1.5;margin-bottom:16px}
.cl-prose p{margin:0 0 12px}`});

R({c:'text',n:'Text Truncation',d:'Single and multi-line text truncation with ellipsis.',l:'Easy',s:'.cl-truncate',
h:`<div style="max-width:280px"><p class="cl-truncate-1">This is a very long text that will be truncated to a single line with an ellipsis at the end.</p><p class="cl-truncate-3">This is a longer paragraph that will be truncated after three lines. It demonstrates multi-line truncation which is useful for card descriptions, previews, and feed items where space is limited.</p></div>`,
css:`.cl-truncate-1{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font:400 14px Inter,sans-serif;color:#ccc;margin:0 0 12px}
.cl-truncate-3{display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;font:400 14px/1.5 Inter,sans-serif;color:#888;margin:0}`});

R({c:'text',n:'Monospace Code Header',d:'Large monospace text for code-focused headers.',l:'Easy',s:'.cl-mono-head',
h:`<h2 class="cl-mono-head">npm install <span>codely-ui</span></h2>`,
css:`.cl-mono-head{font:700 28px "JetBrains Mono",monospace;color:#ccc;margin:0}
.cl-mono-head span{color:#B9F36B}`});

/* ============ CONTAINERS ============ */
R({c:'layouts',n:'Bordered Section',d:'Content section with border and optional header.',l:'Easy',s:'.cl-section-border',
h:`<section class="cl-section-border"><h3>Section Title</h3><p>Section content goes here. This provides a clear visual boundary for grouped content.</p></section>`,
css:`.cl-section-border{padding:20px;border:1px solid #222;border-radius:14px;font:400 14px/1.6 Inter,sans-serif}
.cl-section-border h3{margin:0 0 10px;color:#F5F5F0;font:700 16px "Space Grotesk",sans-serif}
.cl-section-border p{color:#888;margin:0}`});

R({c:'layouts',n:'Collapsible Section',d:'Section with expand/collapse toggle.',l:'Medium',s:'.cl-collapsible',
h:`<div class="cl-collapsible"><button type="button" class="head open"><span>Advanced Settings</span><span class="arrow">▾</span></button><div class="body"><p>Advanced configuration options would go here.</p></div></div>`,
css:`.cl-collapsible{border:1px solid #222;border-radius:12px;overflow:hidden;font:400 14px/1.5 Inter,sans-serif}
.cl-collapsible .head{display:flex;justify-content:space-between;align-items:center;width:100%;padding:14px 16px;background:#1e2024;border:0;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.cl-collapsible .arrow{color:#888;transition:transform .2s}
.cl-collapsible .head.open .arrow{transform:rotate(180deg)}
.cl-collapsible .body{padding:16px;color:#888}
@media (prefers-reduced-motion:reduce){.cl-collapsible,.cl-collapsible *,.cl-collapsible::before,.cl-collapsible::after,.cl-collapsible *::before,.cl-collapsible *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'layouts',n:'Callout Box',d:'Highlighted callout box for important information.',l:'Easy',s:'.cl-callout',
h:`<div class="cl-callout"><span class="icon">💡</span><div><strong>Pro Tip</strong><p>Use CSS custom properties for easy theme switching.</p></div></div>`,
css:`.cl-callout{display:flex;gap:12px;padding:16px;background:rgba(185,243,107,.05);border:1px solid rgba(185,243,107,.15);border-radius:12px;font:400 14px/1.5 Inter,sans-serif}
.cl-callout .icon{font-size:20px;flex-shrink:0}
.cl-callout strong{display:block;color:#B9F36B;font-size:13px;margin-bottom:2px}
.cl-callout p{color:#888;margin:0;font-size:13px}`});

R({c:'layouts',n:'Warning Callout',d:'Warning callout for destructive or important notices.',l:'Easy',s:'.cl-callout-warn',
h:`<div class="cl-callout-warn"><span class="icon">⚠</span><div><strong>Warning</strong><p>This action is permanent and cannot be undone.</p></div></div>`,
css:`.cl-callout-warn{display:flex;gap:12px;padding:16px;background:rgba(239,68,68,.05);border:1px solid rgba(239,68,68,.15);border-radius:12px;font:400 14px/1.5 Inter,sans-serif}
.cl-callout-warn .icon{font-size:20px;flex-shrink:0}
.cl-callout-warn strong{display:block;color:#fca5a5;font-size:13px;margin-bottom:2px}
.cl-callout-warn p{color:#888;margin:0;font-size:13px}`});

/* ============ E-COMMERCE ============ */
R({c:'ecommerce',n:'Cart Item',d:'Shopping cart line item with quantity controls.',l:'Medium',s:'.cl-cart-item',
h:`<div class="cl-cart-item"><div class="thumb">📦</div><div class="info"><h4>Pro License</h4><span class="price">$49.00</span></div><div class="qty"><button type="button">−</button><span>1</span><button type="button">+</button></div><button type="button" class="rm">🗑</button></div>`,
css:`.cl-cart-item{display:flex;align-items:center;gap:14px;padding:14px 0;border-bottom:1px solid #222;font:400 14px Inter,sans-serif}
.cl-cart-item .thumb{width:48px;height:48px;background:#1e2024;border-radius:10px;display:grid;place-items:center;font-size:24px;flex-shrink:0}
.cl-cart-item .info{flex:1}
.cl-cart-item h4{margin:0;color:#F5F5F0;font:600 14px Inter,sans-serif}
.cl-cart-item .price{color:#B9F36B;font-weight:700;font-size:13px}
.cl-cart-item .qty{display:flex;align-items:center;gap:0;border:1px solid #333;border-radius:6px;overflow:hidden}
.cl-cart-item .qty button{width:28px;height:28px;background:#1e2024;border:0;color:#ccc;font-size:14px;cursor:pointer}
.cl-cart-item .qty span{padding:0 10px;color:#F5F5F0;font:600 13px Inter,sans-serif}
.cl-cart-item .rm{background:0;border:0;color:#666;font-size:16px;cursor:pointer;padding:4px}`});

R({c:'ecommerce',n:'Order Summary',d:'Checkout order summary with line items and total.',l:'Medium',s:'.cl-order-summary',
h:`<div class="cl-order-summary"><h3>Order Summary</h3><div class="line"><span>Pro License</span><span>$49.00</span></div><div class="line"><span>Theme Pack</span><span>$19.00</span></div><div class="line sub"><span>Subtotal</span><span>$68.00</span></div><div class="line sub"><span>Tax</span><span>$6.80</span></div><div class="line total"><span>Total</span><strong>$74.80</strong></div><button type="button">Place Order</button></div>`,
css:`.cl-order-summary{max-width:320px;padding:24px;background:#1e2024;border:1px solid #222;border-radius:14px;font:400 14px/1.5 Inter,sans-serif}
.cl-order-summary h3{margin:0 0 16px;color:#F5F5F0;font:700 16px "Space Grotesk",sans-serif}
.cl-order-summary .line{display:flex;justify-content:space-between;padding:8px 0;color:#ccc;border-bottom:1px solid #222}
.cl-order-summary .sub{color:#888;font-size:13px}
.cl-order-summary .total{border-top:1px solid #444;border-bottom:0;padding-top:12px;margin-top:4px}
.cl-order-summary .total strong{font:800 20px "Space Grotesk",sans-serif;color:#B9F36B}
.cl-order-summary .total span{color:#F5F5F0;font-weight:600}
.cl-order-summary button{width:100%;margin-top:16px;padding:12px;background:#B9F36B;color:#151719;border:0;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer}`});

R({c:'auth',n:'Password Reset',d:'Forgot password form with email input.',l:'Easy',s:'.cl-form-reset',
h:`<form class="cl-form-reset" onsubmit="return false"><h2>Reset Password</h2><p>Enter your email and we'll send you a reset link.</p><label>Email<input type="email" placeholder="you@example.com"></label><button type="submit">Send Reset Link</button><a href="#" class="back">← Back to Sign In</a></form>`,
css:`.cl-form-reset{max-width:360px;padding:32px;background:#1e2024;border-radius:16px;font:400 14px/1.5 Inter,sans-serif;text-align:center}
.cl-form-reset h2{margin:0 0 6px;color:#F5F5F0;font:700 22px "Space Grotesk",sans-serif}
.cl-form-reset>p{color:#888;margin:0 0 20px;font-size:13px}
.cl-form-reset label{display:block;text-align:left;color:#888;font-size:13px;font-weight:500;margin-bottom:16px}
.cl-form-reset input{display:block;width:100%;margin-top:6px;padding:10px 14px;background:#151719;border:1px solid #333;border-radius:8px;color:#F5F5F0;font:400 14px Inter,sans-serif;box-sizing:border-box}
.cl-form-reset input:focus{outline:0;border-color:#B9F36B}
.cl-form-reset button{width:100%;box-sizing:border-box;padding:12px;background:#B9F36B;color:#151719;border:0;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer}
.cl-form-reset .back{display:block;margin-top:14px;color:#A78BFA;text-decoration:none;font-size:13px}`});

/* ============ SETTINGS ============ */
R({c:'forms',n:'Theme Switcher',d:'Dark/light theme toggle with preview.',l:'Easy',s:'.cl-theme-switch',
h:`<div class="cl-theme-switch"><button type="button" class="active">🌙 Dark</button><button type="button">☀ Light</button><button type="button">💻 System</button></div>`,
css:`.cl-theme-switch{display:flex;gap:6px;padding:4px;background:#151719;border-radius:10px;font:500 13px Inter,sans-serif;width:fit-content}
.cl-theme-switch button{padding:8px 16px;background:0;border:0;border-radius:7px;color:#888;cursor:pointer;transition:all .15s}
.cl-theme-switch .active{background:#1e2024;color:#F5F5F0;box-shadow:0 2px 4px rgba(0,0,0,.2)}
@media (prefers-reduced-motion:reduce){.cl-theme-switch,.cl-theme-switch *,.cl-theme-switch::before,.cl-theme-switch::after,.cl-theme-switch *::before,.cl-theme-switch *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Danger Zone',d:'Settings danger zone with destructive action buttons.',l:'Easy',s:'.cl-danger-zone',
h:`<div class="cl-danger-zone"><h4>Danger Zone</h4><div class="item"><div><strong>Delete Account</strong><span>Permanently delete your account and all data.</span></div><button type="button">Delete Account</button></div><div class="item"><div><strong>Transfer Ownership</strong><span>Transfer this project to another user.</span></div><button type="button">Transfer</button></div></div>`,
css:`.cl-danger-zone{padding:20px;border:1px solid rgba(239,68,68,.2);border-radius:14px;font:400 14px/1.5 Inter,sans-serif}
.cl-danger-zone h4{margin:0 0 14px;color:#ef4444;font:700 14px Inter,sans-serif;text-transform:uppercase;letter-spacing:.5px}
.cl-danger-zone .item{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-top:1px solid rgba(239,68,68,.1)}
.cl-danger-zone strong{display:block;color:#ccc;font-size:14px}
.cl-danger-zone span{color:#666;font-size:12px}
.cl-danger-zone button{padding:8px 16px;background:rgba(239,68,68,.1);border:1px solid rgba(239,68,68,.3);border-radius:8px;color:#ef4444;font:600 12px Inter,sans-serif;cursor:pointer;flex-shrink:0}`});

/* ============ PATTERNS ============ */
R({c:'backgrounds',n:'Sticky Header',d:'Header that sticks to top on scroll with blur background.',l:'Medium',s:'.cl-sticky-head',
h:`<div style="height:200px;overflow-y:auto;background:#151719;border-radius:12px"><header class="cl-sticky-head"><strong>Codely</strong><nav><a href="#">Docs</a><a href="#">Components</a></nav></header><div style="padding:20px;height:600px"><p style="color:#888;font:400 14px Inter,sans-serif">Scroll to see sticky header…</p></div></div>`,
css:`.cl-sticky-head{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;padding:12px 20px;background:rgba(21,23,25,.85);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid #222;z-index:10;font:500 14px Inter,sans-serif}
.cl-sticky-head strong{color:#B9F36B;font:700 18px "Space Grotesk",sans-serif}
.cl-sticky-head nav{display:flex;gap:16px}
.cl-sticky-head a{color:#888;text-decoration:none;transition:color .15s}.cl-sticky-head a:hover{color:#F5F5F0}
@media (prefers-reduced-motion:reduce){.cl-sticky-head,.cl-sticky-head *,.cl-sticky-head::before,.cl-sticky-head::after,.cl-sticky-head *::before,.cl-sticky-head *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'backgrounds',n:'Scroll Reveal',d:'Element that fades in when scrolled into viewport.',l:'Medium',s:'.cl-reveal',
h:`<div style="height:200px;overflow-y:auto;background:#151719;border-radius:12px;padding:20px"><div style="height:300px"><p style="color:#888;font:400 14px Inter,sans-serif">Scroll down…</p></div><div class="cl-reveal"><h3>I appear on scroll!</h3></div></div>`,
css:`.cl-reveal{opacity:0;transform:translateY(30px);transition:opacity .6s ease,transform .6s ease;font:400 14px Inter,sans-serif}
.cl-reveal.visible{opacity:1;transform:translateY(0)}
.cl-reveal h3{color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif;margin:0}
@media (prefers-reduced-motion:reduce){.cl-reveal,.cl-reveal *,.cl-reveal::before,.cl-reveal::after,.cl-reveal *::before,.cl-reveal *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var els=document.querySelectorAll('.cl-reveal');if(!els.length)return;var obs=new IntersectionObserver(function(entries){entries.forEach(function(e){if(e.isIntersecting)e.target.classList.add('visible')})},{threshold:.2});els.forEach(function(el){obs.observe(el)})})()`});

R({c:'backgrounds',n:'Back to Top',d:'Fixed back-to-top button that appears on scroll.',l:'Easy',s:'.cl-back-top',
h:`<button type="button" class="cl-back-top" title="Back to top">↑</button>`,
css:`.cl-back-top{width:40px;height:40px;display:grid;place-items:center;background:#1e2024;border:1px solid #333;border-radius:50%;color:#888;font-size:18px;cursor:pointer;transition:all .2s}
.cl-back-top:hover{background:#B9F36B;color:#151719;border-color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-back-top,.cl-back-top *,.cl-back-top::before,.cl-back-top::after,.cl-back-top *::before,.cl-back-top *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'backgrounds',n:'Responsive Hide/Show',d:'Utility classes to show/hide elements at breakpoints.',l:'Easy',s:'.cl-show-mobile',
h:`<div><span class="cl-show-mobile" style="color:#B9F36B;font:600 14px Inter,sans-serif">📱 Visible on mobile only</span><span class="cl-show-desktop" style="color:#A78BFA;font:600 14px Inter,sans-serif">🖥 Visible on desktop only</span></div>`,
css:`.cl-show-mobile{display:none}
.cl-show-desktop{display:inline}
@media (max-width:768px){.cl-show-mobile{display:inline}.cl-show-desktop{display:none}}`});

R({c:'backgrounds',n:'Focus Ring',d:'Custom accessible focus ring styling for interactive elements.',l:'Easy',s:'.cl-focus-ring',
h:`<button type="button" class="cl-focus-ring">Tab to me</button>`,
css:`.cl-focus-ring{padding:10px 24px;background:#1e2024;color:#F5F5F0;border:1px solid #333;border-radius:8px;font:600 14px Inter,sans-serif;cursor:pointer;outline:none;transition:box-shadow .15s}
.cl-focus-ring:focus-visible{box-shadow:0 0 0 3px rgba(185,243,107,.4);border-color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-focus-ring,.cl-focus-ring *,.cl-focus-ring::before,.cl-focus-ring::after,.cl-focus-ring *::before,.cl-focus-ring *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'backgrounds',n:'Skeleton Card',d:'Loading skeleton placeholder for card content.',l:'Easy',s:'.cl-skeleton-card',
h:`<div class="cl-skeleton-card"><div class="img sk"></div><div class="line sk w80"></div><div class="line sk w60"></div><div class="line sk w40"></div></div>`,
css:`.cl-skeleton-card{max-width:260px;padding:16px;background:#1e2024;border-radius:14px}
.cl-skeleton-card .sk{background:linear-gradient(90deg,#222 25%,#2a2d31 50%,#222 75%);background-size:200% 100%;animation:cl-sk 1.5s linear infinite;border-radius:6px}
.cl-skeleton-card .img{height:120px;margin-bottom:12px;border-radius:10px}
.cl-skeleton-card .line{height:12px;margin-bottom:8px}
.cl-skeleton-card .w80{width:80%}.cl-skeleton-card .w60{width:60%}.cl-skeleton-card .w40{width:40%}
@keyframes cl-sk{from{background-position:200% 0}to{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.cl-skeleton-card .sk{animation:none}}`});

R({c:'backgrounds',n:'Empty Dashboard',d:'Empty dashboard state with illustration and quick actions.',l:'Easy',s:'.cl-empty-dash',
h:`<div class="cl-empty-dash"><div class="icon">📊</div><h3>No data yet</h3><p>Start by creating your first project to see analytics here.</p><div class="actions"><button type="button" class="pri">Create Project</button><button type="button" class="sec">View Tutorial</button></div></div>`,
css:`.cl-empty-dash{text-align:center;padding:48px 24px;font:400 14px/1.5 Inter,sans-serif;max-width:380px;margin:auto}
.cl-empty-dash .icon{font-size:48px;margin-bottom:12px;opacity:.5}
.cl-empty-dash h3{margin:0 0 6px;color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif}
.cl-empty-dash p{color:#888;margin:0 0 20px}
.cl-empty-dash .actions{display:flex;gap:8px;justify-content:center}
.cl-empty-dash .pri{padding:10px 20px;background:#B9F36B;color:#151719;border:0;border-radius:8px;font:600 13px Inter,sans-serif;cursor:pointer}
.cl-empty-dash .sec{padding:10px 20px;background:#2a2d31;color:#ccc;border:0;border-radius:8px;font:600 13px Inter,sans-serif;cursor:pointer}`});

/* ============ MORE BADGES ============ */
R({c:'badges',n:'Ribbon Badge',d:'Corner ribbon badge for featured or sale items.',l:'Medium',s:'.cl-ribbon',
h:`<div class="cl-ribbon-wrap" style="width:200px;height:200px;background:#1e2024;border-radius:12px;position:relative;overflow:hidden"><div class="cl-ribbon">SALE</div></div>`,
css:`.cl-ribbon-wrap{position:relative;overflow:hidden}
.cl-ribbon{position:absolute;top:20px;right:-32px;width:120px;text-align:center;padding:4px 0;background:#B9F36B;color:#151719;font:800 11px Inter,sans-serif;text-transform:uppercase;letter-spacing:1px;transform:rotate(45deg);box-shadow:0 2px 4px rgba(0,0,0,.2)}`});

R({c:'badges',n:'Keyboard Key',d:'Styled keyboard key with 3D press effect.',l:'Easy',s:'.cl-key',
h:`<kbd class="cl-key">⌘</kbd> <kbd class="cl-key">K</kbd>`,
css:`.cl-key{display:inline-block;min-width:28px;padding:4px 10px;background:#1e2024;border:1px solid #333;border-bottom:3px solid #222;border-radius:6px;font:600 14px "JetBrains Mono",monospace;color:#ccc;text-align:center;box-shadow:0 1px 0 #111}`});

R({c:'decor',n:'Color Swatch',d:'Named color swatch for design system documentation.',l:'Easy',s:'.cl-swatch',
h:`<div class="cl-swatch-row"><div class="cl-swatch" style="--bg:#B9F36B"><span class="name">Lime</span><span class="hex">#B9F36B</span></div><div class="cl-swatch" style="--bg:#A78BFA"><span class="name">Violet</span><span class="hex">#A78BFA</span></div><div class="cl-swatch" style="--bg:#151719"><span class="name">Ink</span><span class="hex">#151719</span></div><div class="cl-swatch" style="--bg:#F5F5F0"><span class="name">Off-White</span><span class="hex">#F5F5F0</span></div></div>`,
css:`.cl-swatch-row{display:flex;flex-wrap:wrap;gap:8px;max-width:100%}
.cl-swatch{width:80px;max-width:100%;overflow-wrap:anywhere;border-radius:10px;overflow:hidden;font:400 12px Inter,sans-serif}
.cl-swatch::before{content:"";display:block;height:60px;background:var(--bg);border-radius:10px 10px 0 0}
.cl-swatch .name{display:block;padding:6px 8px 0;color:#ccc;font-weight:600}
.cl-swatch .hex{display:block;padding:0 8px 8px;color:#888;font:400 11px "JetBrains Mono",monospace}`});
