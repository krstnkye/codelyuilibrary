/* Codely — batch 18 (expansion): push to 1,250 checkpoint.
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0.
   No inline handlers, no class= inside JS strings. */

/* ============ BUTTONS ============ */
R({c:'buttons',n:'Underline Text Button',d:'A minimal text button with an animated underline on hover.',l:'Easy',s:'.cl-ulbtn',
h:'<button class="cl-ulbtn">Learn more</button>',
css:`.cl-ulbtn{padding:4px 0;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B;background:transparent;border:none;cursor:pointer;position:relative}
.cl-ulbtn::after{content:"";position:absolute;bottom:0;left:0;width:0;height:2px;background:#B9F36B;transition:width .2s ease}
.cl-ulbtn:hover::after{width:100%}
@media(prefers-reduced-motion:reduce){.cl-ulbtn::after{transition:none;width:100%;opacity:.5}}
html[data-motion=reduce] .cl-ulbtn::after{transition:none}`});

R({c:'buttons',n:'Code Copy Button',d:'A button that shows a copied checkmark state after click.',l:'Easy',s:'.cl-cpybtn',
h:'<button class="cl-cpybtn"><span class="cl-cpybtn-icon">&#128203;</span>Copy code</button>',
css:`.cl-cpybtn{display:inline-flex;align-items:center;gap:6px;padding:8px 14px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.06);border:1px solid rgba(245,245,240,.08);border-radius:8px;cursor:pointer;transition:background .12s}
.cl-cpybtn:hover{background:rgba(245,245,240,.1)}
.cl-cpybtn-icon{font-size:14px}
.cl-cpybtn-done{color:#B9F36B;border-color:rgba(185,243,107,.2)}
@media(prefers-reduced-motion:reduce){.cl-cpybtn{transition:none}}
html[data-motion=reduce] .cl-cpybtn{transition:none}`});

/* ============ CARDS ============ */
R({c:'cards',n:'Changelog Entry Card',d:'A card for a changelog entry with version badge, date, and change list.',l:'Easy',s:'.cl-chlog',
h:'<div class="cl-chlog"><div class="cl-chlog-hd"><span class="cl-chlog-ver">v2.1.0</span><time>Dec 13, 2026</time></div><ul><li>Added 38 new components</li><li>Improved reduced-motion support</li><li>Fixed About page mascot consistency</li></ul></div>',
css:`.cl-chlog{max-width:480px;padding:20px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-chlog-hd{display:flex;align-items:center;gap:10px;margin-bottom:12px}
.cl-chlog-ver{padding:4px 10px;font:700 12px/1 var(--font-mono,JetBrains Mono,monospace);color:#B9F36B;background:rgba(185,243,107,.08);border-radius:6px}
.cl-chlog-hd time{font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35)}
.cl-chlog ul{margin:0;padding:0 0 0 18px;list-style:disc}
.cl-chlog li{padding:4px 0;font:14px/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.65)}
.cl-chlog li::marker{color:#B9F36B}`});

R({c:'cards',n:'User Activity Card',d:'A card showing a user action with avatar, description, and time.',l:'Easy',s:'.cl-uact',
h:'<div class="cl-uact"><div class="cl-uact-av" style="--cl-avltr-bg:#A78BFA">K</div><div class="cl-uact-info"><p><strong>Kristine</strong> published a new component batch</p><time>5 minutes ago</time></div></div>',
css:`.cl-uact{display:flex;gap:12px;padding:14px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:12px;max-width:400px}
.cl-uact-av{width:36px;height:36px;border-radius:50%;background:var(--cl-avltr-bg,#A78BFA);display:flex;align-items:center;justify-content:center;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#151719;flex-shrink:0}
.cl-uact-info p{margin:0;font:14px/1.4 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-uact-info strong{font-weight:600}
.cl-uact-info time{font:12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.3);margin-top:4px;display:block}
/* a11y: contrast and focus */.cl-uact .cl-uact-info > time{color:#828383}`});

/* ============ FORMS ============ */
R({c:'forms',n:'Search Filter Chips',d:'A set of toggleable filter chips for refining search results.',l:'Easy',s:'.cl-fchips',
h:'<div class="cl-fchips"><button class="cl-fchip cl-fchip-on">All</button><button class="cl-fchip">Buttons</button><button class="cl-fchip">Cards</button><button class="cl-fchip">Forms</button><button class="cl-fchip">Navigation</button></div>',
css:`.cl-fchips{display:flex;gap:6px;flex-wrap:wrap}
.cl-fchip{padding:7px 14px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55);background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.08);border-radius:8px;cursor:pointer;transition:all .12s}
.cl-fchip:hover{background:rgba(245,245,240,.08);color:#F5F5F0}
.cl-fchip-on{color:#151719;background:#B9F36B;border-color:#B9F36B}
@media(prefers-reduced-motion:reduce){.cl-fchip{transition:none}}
html[data-motion=reduce] .cl-fchip{transition:none}`});

R({c:'forms',n:'Date Picker Input',d:'A date input field styled with Codely brand colors.',l:'Easy',s:'.cl-datein',
h:'<div class="cl-datein"><label class="cl-datein-lbl">Start date</label><input aria-label="Date" type="date" class="cl-datein-in" value="2026-12-13"></div>',
css:`.cl-datein{max-width:220px}
.cl-datein-lbl{display:block;margin-bottom:6px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-datein-in{width:100%;padding:10px 14px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:8px;outline:none;box-sizing:border-box;color-scheme:dark}
.cl-datein-in:focus{border-color:#B9F36B}`});

R({c:'forms',n:'Character Count Textarea',d:'A textarea with a live character count indicator.',l:'Easy',s:'.cl-cctxt',
h:'<div class="cl-cctxt"><label class="cl-cctxt-lbl">Description</label><textarea aria-label="Describe your component" class="cl-cctxt-in" rows="3" maxlength="200" placeholder="Describe your component..."></textarea><span class="cl-cctxt-ct">0 / 200</span></div>',
css:`.cl-cctxt{max-width:400px}
.cl-cctxt-lbl{display:block;margin-bottom:6px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-cctxt-in{width:100%;padding:10px 14px;font:14px/1.5 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:10px;outline:none;resize:vertical;box-sizing:border-box}
.cl-cctxt-in:focus{border-color:#B9F36B}
.cl-cctxt-ct{display:block;text-align:right;margin-top:4px;font:12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.3)}
/* a11y: contrast and focus */.cl-cctxt .cl-cctxt-ct{color:#828383}`});

/* ============ NAVIGATION ============ */
R({c:'navigation',n:'Mega Menu Dropdown',d:'A wide dropdown menu with categorized link columns.',l:'Medium',s:'.cl-megamenu',
h:'<div class="cl-megamenu"><div class="cl-megamenu-col"><h4>Components</h4><a href="#">Buttons</a><a href="#">Cards</a><a href="#">Forms</a></div><div class="cl-megamenu-col"><h4>Tools</h4><a href="#">Playground</a><a href="#">AI Studio</a><a href="#">Brand Kits</a></div><div class="cl-megamenu-col"><h4>Resources</h4><a href="#">Documentation</a><a href="#">Changelog</a><a href="#">Support</a></div></div>',
css:`.cl-megamenu{display:grid;grid-template-columns:repeat(3,1fr);gap:32px;padding:28px;background:#151719;border:1px solid rgba(245,245,240,.08);border-radius:16px;box-shadow:0 12px 48px rgba(0,0,0,.4);max-width:640px}
.cl-megamenu-col h4{margin:0 0 10px;font:600 12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4);text-transform:uppercase;letter-spacing:.04em}
.cl-megamenu-col a{display:block;padding:6px 0;font:14px/1.3 var(--font-ui,Inter,sans-serif);color:#F5F5F0;text-decoration:none}
.cl-megamenu-col a:hover{color:#B9F36B}
@media(max-width:600px){.cl-megamenu{grid-template-columns:1fr}}`});

/* ============ LAYOUTS ============ */
R({c:'layouts',n:'Sidebar Content Layout',d:'A two-column layout with a fixed sidebar and scrollable content area.',l:'Easy',s:'.cl-sidlay',
h:'<div class="cl-sidlay"><aside class="cl-sidlay-side"><nav><a href="#">Home</a><a href="#">Components</a><a href="#">Settings</a></nav></aside><main class="cl-sidlay-main"><h2>Content area</h2><p>This is the main content alongside a sidebar.</p></main></div>',
css:`.cl-sidlay{display:grid;grid-template-columns:220px 1fr;min-height:300px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px;overflow:hidden}
.cl-sidlay-side{padding:20px;border-right:1px solid rgba(245,245,240,.06)}
.cl-sidlay-side a{display:block;padding:8px 12px;font:14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55);text-decoration:none;border-radius:6px}
.cl-sidlay-side a:hover{color:#F5F5F0;background:rgba(245,245,240,.04)}
.cl-sidlay-main{padding:24px}
.cl-sidlay-main h2{margin:0 0 8px;font:600 20px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-sidlay-main p{margin:0;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}
@media(max-width:700px){.cl-sidlay{grid-template-columns:1fr}.cl-sidlay-side{border-right:none;border-bottom:1px solid rgba(245,245,240,.06)}}`});

R({c:'layouts',n:'Centered Content Container',d:'A responsive max-width container with auto margins and padding.',l:'Easy',s:'.cl-ctnr',
h:'<div class="cl-ctnr"><h2>Centered container</h2><p>Content stays readable at any viewport width with controlled max-width and padding.</p></div>',
css:`.cl-ctnr{width:100%;max-width:720px;margin:0 auto;padding:0 clamp(16px,4vw,32px)}
.cl-ctnr h2{margin:0 0 8px;font:600 20px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-ctnr p{margin:0;font:14px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}
@media(max-width:480px){.cl-ctnr{max-width:100%}.cl-ctnr,.cl-ctnr *{box-sizing:border-box}}`});

/* ============ MODALS ============ */
R({c:'modals',n:'Lightbox Image Modal',d:'A modal overlay for viewing an image at full size with a close button.',l:'Easy',s:'.cl-lbmod',
h:'<div class="cl-lbmod"><button class="cl-lbmod-close" aria-label="Close">&times;</button><div class="cl-lbmod-img"></div></div>',
css:`.cl-lbmod{position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(21,23,25,.9);z-index:1000;animation:cl-lbmod-in .2s ease}
.cl-lbmod-close{position:absolute;top:16px;right:16px;padding:8px 12px;font-size:24px;color:#F5F5F0;background:rgba(245,245,240,.06);border:none;border-radius:8px;cursor:pointer;z-index:1}
.cl-lbmod-close:hover{background:rgba(245,245,240,.12)}
.cl-lbmod-img{width:min(90vw,800px);aspect-ratio:16/9;background:linear-gradient(135deg,#2a2d32,#151719);border-radius:12px}
@keyframes cl-lbmod-in{from{opacity:0}to{opacity:1}}
@media(prefers-reduced-motion:reduce){.cl-lbmod{animation:none}}
html[data-motion=reduce] .cl-lbmod{animation:none}`});

/* ============ FEATURES ============ */
R({c:'features',n:'Image-Text Feature Row',d:'A feature section alternating image and text in a horizontal row.',l:'Easy',s:'.cl-altfeat',
h:'<div class="cl-altfeat"><div class="cl-altfeat-ph"></div><div class="cl-altfeat-txt"><h3>Real-time previews</h3><p>See every change reflected instantly as you edit component code.</p></div></div>',
css:`.cl-altfeat{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;max-width:720px}
.cl-altfeat-ph{aspect-ratio:4/3;background:linear-gradient(135deg,rgba(185,243,107,.08),rgba(167,139,250,.08));border-radius:14px}
.cl-altfeat-txt h3{margin:0 0 10px;font:600 22px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-altfeat-txt p{margin:0;font:15px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}
@media(max-width:700px){.cl-altfeat{grid-template-columns:1fr}}`});

/* ============ HOVER ============ */
R({c:'hover',n:'Glow Border Hover Card',d:'A card with a glowing border effect that intensifies on hover.',l:'Easy',s:'.cl-glowc',
h:'<div class="cl-glowc"><h3>Hover to glow</h3><p>The border illuminates with the accent color on interaction.</p></div>',
css:`.cl-glowc{padding:28px;background:#151719;border:1px solid rgba(185,243,107,.1);border-radius:16px;max-width:300px;transition:border-color .2s,box-shadow .2s}
.cl-glowc:hover{border-color:rgba(185,243,107,.4);box-shadow:0 0 20px rgba(185,243,107,.08)}
.cl-glowc h3{margin:0 0 8px;font:600 17px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-glowc p{margin:0;font:14px/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5)}
@media(prefers-reduced-motion:reduce){.cl-glowc{transition:none}}
html[data-motion=reduce] .cl-glowc{transition:none}`});

/* ============ HEROES ============ */
R({c:'heroes',n:'Overlay Video Hero Section',d:'A hero section with a dark overlay for use over background video.',l:'Easy',s:'.cl-vidhero',
h:'<section class="cl-vidhero"><div class="cl-vidhero-overlay"></div><div class="cl-vidhero-content"><h1>Immersive experiences.</h1><p>Built with motion, designed for impact.</p><button class="cl-vidhero-btn">Watch demo</button></div></section>',
css:`.cl-vidhero{position:relative;padding:clamp(60px,12vw,120px) 24px;background:#151719;border-radius:20px;overflow:hidden}
.cl-vidhero-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,23,25,.7),rgba(21,23,25,.9))}
.cl-vidhero-content{position:relative;text-align:center;z-index:1}
.cl-vidhero h1{margin:0 0 10px;font:700 clamp(28px,5vw,48px)/1.1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-vidhero p{margin:0 0 24px;font:clamp(16px,2vw,20px)/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55)}
.cl-vidhero-btn{padding:14px 28px;font:600 15px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:10px;cursor:pointer}`});

/* ============ DASHBOARDS ============ */
R({c:'dashboards',n:'Quick Actions Panel',d:'A panel with shortcut buttons for common dashboard actions.',l:'Easy',s:'.cl-qapnl',
h:'<div class="cl-qapnl"><h4>Quick actions</h4><div class="cl-qapnl-grid"><button class="cl-qapnl-btn"><span>&#10010;</span>New component</button><button class="cl-qapnl-btn"><span>&#128194;</span>Import file</button><button class="cl-qapnl-btn"><span>&#128640;</span>Export all</button><button class="cl-qapnl-btn"><span>&#9881;</span>Settings</button></div></div>',
css:`.cl-qapnl{max-width:400px;padding:18px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-qapnl h4{margin:0 0 12px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-qapnl-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cl-qapnl-btn{display:flex;align-items:center;gap:8px;padding:12px;font:13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.06);border-radius:10px;cursor:pointer;transition:background .12s}
.cl-qapnl-btn:hover{background:rgba(245,245,240,.08)}
.cl-qapnl-btn span{font-size:16px}
@media(prefers-reduced-motion:reduce){.cl-qapnl-btn{transition:none}}
html[data-motion=reduce] .cl-qapnl-btn{transition:none}`});

/* ============ LOADING ============ */
R({c:'loading',n:'Circular Progress Spinner',d:'A circular loading spinner with branded accent color.',l:'Easy',s:'.cl-cspin',
h:'<div class="cl-cspin" role="status" aria-label="Loading"><div class="cl-cspin-ring"></div></div>',
css:`.cl-cspin{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px}
.cl-cspin-ring{width:32px;height:32px;border:3px solid rgba(245,245,240,.08);border-top-color:#B9F36B;border-radius:50%;animation:cl-cspin-r .8s linear infinite}
@keyframes cl-cspin-r{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){.cl-cspin-ring{animation:none;border-top-color:rgba(185,243,107,.5);border-right-color:rgba(185,243,107,.3)}}
html[data-motion=reduce] .cl-cspin-ring{animation:none}`});

/* ============ ECOMMERCE ============ */
R({c:'ecommerce',n:'Quantity Selector',d:'A compact plus/minus quantity selector with an input field.',l:'Easy',s:'.cl-qtysel',
h:'<div class="cl-qtysel"><button class="cl-qtysel-btn" aria-label="Decrease">&#8722;</button><input aria-label="Quantity" type="number" class="cl-qtysel-in" value="1" min="1" max="99"><button class="cl-qtysel-btn" aria-label="Increase">&#43;</button></div>',
css:`.cl-qtysel{display:inline-flex;align-items:center;border:1px solid rgba(245,245,240,.1);border-radius:10px;overflow:hidden}
.cl-qtysel-btn{width:36px;height:36px;font:600 18px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.04);border:none;cursor:pointer}
.cl-qtysel-btn:hover{background:rgba(245,245,240,.08)}
.cl-qtysel-in{width:48px;height:36px;text-align:center;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:none;border-left:1px solid rgba(245,245,240,.1);border-right:1px solid rgba(245,245,240,.1);outline:none;-moz-appearance:textfield}
.cl-qtysel-in::-webkit-inner-spin-button,.cl-qtysel-in::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}`});

/* ============ TEXT ============ */
R({c:'text',n:'Gradient Heading Text',d:'A heading with a gradient fill from lime to violet.',l:'Easy',s:'.cl-gradtxt',
h:'<h2 class="cl-gradtxt">The creative development platform.</h2>',
css:`.cl-gradtxt{font:700 clamp(28px,5vw,48px)/1.1 var(--font-ui,Inter,sans-serif);background:linear-gradient(135deg,#B9F36B,#A78BFA);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}`});

R({c:'text',n:'Keyboard Shortcut Label',d:'A styled keyboard shortcut display with individual key caps.',l:'Easy',s:'.cl-kblbl',
h:'<span class="cl-kblbl"><kbd>Ctrl</kbd><span>+</span><kbd>K</kbd></span>',
css:`.cl-kblbl{display:inline-flex;align-items:center;gap:3px}
.cl-kblbl kbd{padding:3px 7px;font:11px/1 var(--font-mono,JetBrains Mono,monospace);color:rgba(245,245,240,.6);background:rgba(245,245,240,.06);border:1px solid rgba(245,245,240,.1);border-radius:4px;box-shadow:0 1px 0 rgba(245,245,240,.06)}
.cl-kblbl span{font:11px/1 var(--font-mono,JetBrains Mono,monospace);color:rgba(245,245,240,.3)}
/* a11y: contrast and focus */.cl-kblbl > span{color:#828383}`});

/* ============ TESTIMONIALS ============ */
R({c:'testimonials',n:'Logo Wall Testimonial',d:'A testimonial quote with the company logo placeholder above.',l:'Easy',s:'.cl-logotesti',
h:'<div class="cl-logotesti"><div class="cl-logotesti-logo">Company</div><p>"The best component library we have used for rapid prototyping."</p><strong>Product Team Lead</strong></div>',
css:`.cl-logotesti{max-width:360px;padding:28px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px;text-align:center}
.cl-logotesti-logo{margin-bottom:16px;font:700 16px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.25);letter-spacing:.1em;text-transform:uppercase}
.cl-logotesti p{margin:0 0 12px;font:15px/1.6 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.7);font-style:italic}
.cl-logotesti strong{font:600 13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4)}
/* a11y: contrast and focus */.cl-logotesti .cl-logotesti-logo{color:#828384}.cl-logotesti > strong{color:#848585}`});

/* ============ FAQ ============ */
R({c:'faq',n:'Search FAQ Section',d:'A FAQ section with a search input to filter questions.',l:'Easy',s:'.cl-faqsrch',
h:'<div class="cl-faqsrch"><input aria-label="Search frequently asked questions" type="text" class="cl-faqsrch-in" placeholder="Search frequently asked questions..."><p class="cl-faqsrch-ct">Showing 24 questions</p></div>',
css:`.cl-faqsrch{max-width:480px}
.cl-faqsrch-in{width:100%;padding:12px 16px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:10px;outline:none;box-sizing:border-box}
.cl-faqsrch-in:focus{border-color:#B9F36B}
.cl-faqsrch-ct{margin:8px 0 0;font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35)}
/* a11y: contrast and focus */.cl-faqsrch .cl-faqsrch-ct{color:#838483}`});

/* ============ AUTH ============ */
R({c:'auth',n:'Password Reset Form',d:'A password reset form with email input and submit button.',l:'Easy',s:'.cl-pwreset',
h:'<div class="cl-pwreset"><h3>Reset password</h3><p>Enter your email to receive a reset link.</p><input aria-label="Email address" type="email" class="cl-pwreset-in" placeholder="you@example.com"><button class="cl-pwreset-btn">Send reset link</button></div>',
css:`.cl-pwreset{max-width:360px;padding:28px;background:#151719;border:1px solid rgba(245,245,240,.08);border-radius:16px}
.cl-pwreset h3{margin:0 0 6px;font:600 18px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-pwreset p{margin:0 0 16px;font:14px/1.4 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5)}
.cl-pwreset-in{width:100%;padding:10px 14px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:8px;outline:none;box-sizing:border-box;margin-bottom:10px}
.cl-pwreset-in:focus{border-color:#B9F36B}
.cl-pwreset-btn{width:100%;padding:12px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border:none;border-radius:8px;cursor:pointer}`});

/* ============ TABLES ============ */
R({c:'tables',n:'Striped Data Table',d:'A table with alternating row backgrounds for better readability.',l:'Easy',s:'.cl-strtbl',
h:'<table class="cl-strtbl"><thead><tr><th>Component</th><th>Category</th><th>Level</th></tr></thead><tbody><tr><td>Gradient Button</td><td>Buttons</td><td>Medium</td></tr><tr><td>Profile Card</td><td>Cards</td><td>Easy</td></tr><tr><td>Tag Input</td><td>Forms</td><td>Medium</td></tr></tbody></table>',
css:`.cl-strtbl{width:100%;max-width:560px;border-collapse:collapse;border:1px solid rgba(245,245,240,.06);border-radius:10px;overflow:hidden}
.cl-strtbl th{padding:10px 16px;font:600 12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5);text-align:left;text-transform:uppercase;letter-spacing:.04em;background:rgba(245,245,240,.03);border-bottom:1px solid rgba(245,245,240,.06)}
.cl-strtbl td{padding:10px 16px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-strtbl tbody tr:nth-child(even){background:rgba(245,245,240,.02)}
.cl-strtbl tbody tr:hover{background:rgba(245,245,240,.04)}
@media (max-width:319px){.cl-strtbl th,.cl-strtbl td{padding:8px}.cl-strtbl th{font-size:10px;letter-spacing:0}}`});

/* ============ BLOG ============ */
R({c:'blog',n:'Author Byline with Avatar',d:'A blog author byline with avatar, name, and bio snippet.',l:'Easy',s:'.cl-byline',
h:'<div class="cl-byline"><div class="cl-byline-av" style="--cl-avltr-bg:#B9F36B">K</div><div><strong>Kristine Danan</strong><p>Founder of Codely. Creator, designer, builder.</p></div></div>',
css:`.cl-byline{display:flex;gap:12px;align-items:center;padding:14px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:12px;max-width:400px}
.cl-byline-av{width:40px;height:40px;border-radius:50%;background:var(--cl-avltr-bg,#B9F36B);display:flex;align-items:center;justify-content:center;font:600 16px/1 var(--font-ui,Inter,sans-serif);color:#151719;flex-shrink:0}
.cl-byline strong{font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;display:block}
.cl-byline p{margin:3px 0 0;font:13px/1.3 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.45)}`});

/* ============ SCROLL ============ */
R({c:'scroll',n:'Floating Scroll-to-Top Button',d:'A floating button that appears when scrolled down to return to the top.',l:'Easy',s:'.cl-btt',
h:'<button class="cl-btt" aria-label="Back to top">&#8593;</button>',
css:`.cl-btt{position:fixed;bottom:24px;right:24px;width:44px;height:44px;display:flex;align-items:center;justify-content:center;font-size:18px;color:#151719;background:#B9F36B;border:none;border-radius:50%;cursor:pointer;box-shadow:0 4px 16px rgba(0,0,0,.2);z-index:900;transition:opacity .2s,transform .2s}
.cl-btt:hover{transform:translateY(-2px)}
@media(prefers-reduced-motion:reduce){.cl-btt{transition:none}.cl-btt:hover{transform:none}}
html[data-motion=reduce] .cl-btt{transition:none}
html[data-motion=reduce] .cl-btt:hover{transform:none}`});

/* ============ ENTRANCE ============ */
R({c:'entrance',n:'Scale-In Card Animation',d:'A card that scales up from zero to full size on entrance.',l:'Easy',s:'.cl-scalein',
h:'<div class="cl-scalein"><h3>Welcome</h3><p>This card scales in on load.</p></div>',
css:`.cl-scalein{padding:28px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:16px;max-width:300px;animation:cl-scalein-in .4s ease forwards;opacity:0;transform:scale(.9)}
@keyframes cl-scalein-in{to{opacity:1;transform:scale(1)}}
@media(prefers-reduced-motion:reduce){.cl-scalein{animation:none;opacity:1;transform:none}}
html[data-motion=reduce] .cl-scalein{animation:none;opacity:1;transform:none}
.cl-scalein h3{margin:0 0 8px;font:600 17px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-scalein p{margin:0;font:14px/1.5 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5)}`});

/* ============ GLASS ============ */
R({c:'glass',n:'Glass Navigation Bar',d:'A glassmorphism navigation bar with backdrop blur.',l:'Easy',s:'.cl-glassnav',
h:'<nav class="cl-glassnav"><strong>Codely</strong><div class="cl-glassnav-links"><a href="#">Home</a><a href="#">Components</a><a href="#">About</a></div></nav>',
css:`.cl-glassnav{display:flex;align-items:center;justify-content:space-between;padding:12px 24px;background:rgba(21,23,25,.6);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-glassnav strong{font:700 16px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-glassnav-links{display:flex;gap:16px}
.cl-glassnav-links a{font:14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.6);text-decoration:none}
.cl-glassnav-links a:hover{color:#B9F36B}
@media (max-width:319px){:where(body) .cl-glassnav{flex-wrap:wrap;justify-content:center;gap:8px 12px;padding:12px 14px}.cl-glassnav-links{gap:12px}.cl-glassnav-links a{font-size:13px}}`});

/* ============ BENTO ============ */
R({c:'bento',n:'Asymmetric Three-Tile Bento',d:'A bento layout with one large tile and two smaller stacked tiles.',l:'Easy',s:'.cl-b3asym',
h:'<div class="cl-b3asym"><div class="cl-b3asym-big"><h3>2,000+ components</h3><p>The largest verified UI library.</p></div><div class="cl-b3asym-sm"><h4>AI-powered</h4><p>Smart suggestions</p></div><div class="cl-b3asym-sm"><h4>WCAG AA</h4><p>Fully accessible</p></div></div>',
css:`.cl-b3asym{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr;gap:12px;max-width:560px}
.cl-b3asym-big{grid-row:1/3;padding:32px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:16px;display:flex;flex-direction:column;justify-content:center}
.cl-b3asym-big h3{margin:0 0 8px;font:600 22px/1.2 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-b3asym-big p{margin:0;font:14px/1.4 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5)}
.cl-b3asym-sm{padding:20px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px}
.cl-b3asym-sm h4{margin:0 0 4px;font:600 15px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-b3asym-sm p{margin:0;font:13px/1.3 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.45)}
@media(max-width:600px){.cl-b3asym{grid-template-columns:1fr;grid-template-rows:auto}.cl-b3asym-big{grid-row:auto}}`});

/* ============ COMPARE ============ */
R({c:'compare',n:'Toggle Plan Comparison',d:'A pricing comparison with a monthly/yearly toggle switch.',l:'Medium',s:'.cl-plncmp',
h:'<div class="cl-plncmp"><div class="cl-plncmp-tog"><span class="cl-plncmp-on">Monthly</span><span>Yearly</span></div><div class="cl-plncmp-cards"><div class="cl-plncmp-card"><h4>Free</h4><p class="cl-plncmp-price">$0<span>/mo</span></p></div><div class="cl-plncmp-card cl-plncmp-hl"><h4>Pro</h4><p class="cl-plncmp-price">$12<span>/mo</span></p></div></div></div>',
css:`.cl-plncmp{max-width:480px}
.cl-plncmp-tog{display:flex;gap:16px;justify-content:center;margin-bottom:20px;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4)}
.cl-plncmp-on{color:#B9F36B}
.cl-plncmp-cards{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.cl-plncmp-card{padding:24px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:14px;text-align:center}
.cl-plncmp-card h4{margin:0 0 8px;font:600 16px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-plncmp-price{margin:0;font:700 32px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-plncmp-price span{font:400 14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35)}
.cl-plncmp-hl{border-color:rgba(185,243,107,.3);background:linear-gradient(180deg,rgba(185,243,107,.04),#151719)}`});

/* ============ COMMUNITY ============ */
R({c:'community',n:'Leaderboard Rank Row',d:'A leaderboard row showing rank, user, and score.',l:'Easy',s:'.cl-lbrow',
h:'<div class="cl-lbrow"><span class="cl-lbrow-rank">1</span><div class="cl-lbrow-av" style="--cl-avltr-bg:#B9F36B">K</div><span class="cl-lbrow-name">Kristine D.</span><span class="cl-lbrow-score">1,204 pts</span></div>',
css:`.cl-lbrow{display:flex;align-items:center;gap:12px;padding:10px 16px;background:#151719;border:1px solid rgba(245,245,240,.06);border-radius:10px;max-width:400px}
.cl-lbrow-rank{width:24px;font:700 16px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B;text-align:center}
.cl-lbrow-av{width:32px;height:32px;border-radius:50%;background:var(--cl-avltr-bg,#B9F36B);display:flex;align-items:center;justify-content:center;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#151719;flex-shrink:0}
.cl-lbrow-name{flex:1;font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-lbrow-score{font:600 13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.4)}`});

/* ============ ONBOARDING ============ */
R({c:'onboarding',n:'Progress Dots Stepper',d:'A horizontal dot stepper for multi-step onboarding flows.',l:'Easy',s:'.cl-pdots',
h:'<div class="cl-pdots"><div class="cl-pdots-dot cl-pdots-done"></div><div class="cl-pdots-line cl-pdots-ldone"></div><div class="cl-pdots-dot cl-pdots-cur"></div><div class="cl-pdots-line"></div><div class="cl-pdots-dot"></div></div>',
css:`.cl-pdots{display:flex;align-items:center;gap:0;max-width:200px}
.cl-pdots-dot{width:14px;height:14px;border-radius:50%;background:rgba(245,245,240,.1);flex-shrink:0}
.cl-pdots-done{background:#B9F36B}
.cl-pdots-cur{border:2px solid #B9F36B;background:transparent;box-sizing:border-box}
.cl-pdots-line{flex:1;height:2px;background:rgba(245,245,240,.08)}
.cl-pdots-ldone{background:#B9F36B}`});

/* ============ IMAGES ============ */
R({c:'images',n:'Rounded Image Grid',d:'A grid of rounded images with consistent spacing.',l:'Easy',s:'.cl-rimgrid',
h:'<div class="cl-rimgrid"><div class="cl-rimgrid-ph"></div><div class="cl-rimgrid-ph"></div><div class="cl-rimgrid-ph"></div><div class="cl-rimgrid-ph"></div></div>',
css:`.cl-rimgrid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;max-width:400px}
.cl-rimgrid-ph{aspect-ratio:1;background:linear-gradient(135deg,rgba(185,243,107,.06),rgba(167,139,250,.06));border-radius:14px}`});

/* ============ MAPS ============ */
R({c:'maps',n:'Map Pin Search Input',d:'A search input styled for location lookups with a pin icon.',l:'Easy',s:'.cl-locsrch',
h:'<div class="cl-locsrch"><span class="cl-locsrch-pin">&#128205;</span><input aria-label="Search for a location" type="text" class="cl-locsrch-in" placeholder="Search for a location..."></div>',
css:`.cl-locsrch{display:flex;align-items:center;gap:8px;padding:10px 14px;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:10px;max-width:360px}
.cl-locsrch:focus-within{border-color:#B9F36B}
.cl-locsrch-pin{font-size:18px;flex-shrink:0}
.cl-locsrch-in{flex:1;padding:0;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:none;outline:none}`});

/* ============ MEDIA ============ */
R({c:'media',n:'Image Carousel Slide',d:'A single carousel slide card with navigation arrows.',l:'Easy',s:'.cl-carslide',
h:'<div class="cl-carslide"><button class="cl-carslide-prev" aria-label="Previous">&#8249;</button><div class="cl-carslide-ph"></div><button class="cl-carslide-next" aria-label="Next">&#8250;</button></div>',
css:`.cl-carslide{position:relative;max-width:480px;aspect-ratio:16/9;border-radius:14px;overflow:hidden}
.cl-carslide-ph{width:100%;height:100%;background:linear-gradient(135deg,#2a2d32,#151719)}
.cl-carslide-prev,.cl-carslide-next{position:absolute;top:50%;transform:translateY(-50%);width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:20px;color:#F5F5F0;background:rgba(21,23,25,.6);backdrop-filter:blur(4px);border:none;border-radius:50%;cursor:pointer}
.cl-carslide-prev{left:12px}
.cl-carslide-next{right:12px}
.cl-carslide-prev:hover,.cl-carslide-next:hover{background:rgba(21,23,25,.8)}`});

/* ============ CHARTS ============ */
R({c:'charts',n:'Mini Sparkline Chart',d:'A tiny inline sparkline chart using an SVG polyline.',l:'Easy',s:'.cl-spark',
h:'<div class="cl-spark"><svg viewBox="0 0 80 24" class="cl-spark-svg"><polyline points="0,20 10,16 20,18 30,8 40,12 50,4 60,10 70,6 80,2" class="cl-spark-line"/></svg><span class="cl-spark-val">+24%</span></div>',
css:`.cl-spark{display:inline-flex;align-items:center;gap:8px}
.cl-spark-svg{width:80px;height:24px}
.cl-spark-line{fill:none;stroke:#B9F36B;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}
.cl-spark-val{font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B}`});

/* ============ VIDEO ============ */
R({c:'video',n:'Timestamped Video Chapters',d:'A list of video chapters with timestamps and active indicator.',l:'Easy',s:'.cl-vchap',
h:'<div class="cl-vchap"><div class="cl-vchap-row cl-vchap-on"><span class="cl-vchap-time">0:00</span>Introduction</div><div class="cl-vchap-row"><span class="cl-vchap-time">2:15</span>Getting started</div><div class="cl-vchap-row"><span class="cl-vchap-time">5:30</span>Advanced features</div></div>',
css:`.cl-vchap{max-width:300px;display:flex;flex-direction:column;gap:2px}
.cl-vchap-row{display:flex;align-items:center;gap:10px;padding:10px 12px;font:14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55);border-radius:8px;cursor:pointer}
.cl-vchap-row:hover{background:rgba(245,245,240,.04);color:#F5F5F0}
.cl-vchap-on{color:#B9F36B;font-weight:600;background:rgba(185,243,107,.06)}
.cl-vchap-time{font:12px/1 var(--font-mono,JetBrains Mono,monospace);color:rgba(245,245,240,.3);min-width:36px}
/* a11y: contrast and focus */.cl-vchap .cl-vchap-time{color:#8f928e}`});

/* ============ EXTRA 10 TO HIT 1,250 ============ */
R({c:'badges',n:'Pro Tier Badge',d:'A small badge indicating a pro-tier feature or resource.',l:'Easy',s:'.cl-probdg',
h:'<span class="cl-probdg">PRO</span>',
css:`.cl-probdg{display:inline-flex;padding:3px 8px;font:700 10px/1 var(--font-ui,Inter,sans-serif);color:#151719;background:#B9F36B;border-radius:4px;text-transform:uppercase;letter-spacing:.06em}`});

R({c:'dividers',n:'Star Accent Divider',d:'A horizontal divider with a centered icon.',l:'Easy',s:'.cl-icdiv',
h:'<div class="cl-icdiv"><span>&#9733;</span></div>',
css:`.cl-icdiv{display:flex;align-items:center;gap:12px;margin:24px 0}
.cl-icdiv::before,.cl-icdiv::after{content:"";flex:1;height:1px;background:rgba(245,245,240,.08)}
.cl-icdiv span{font-size:14px;color:rgba(245,245,240,.25)}
/* a11y: contrast and focus */.cl-icdiv > span{color:#828384}`});

R({c:'stats',n:'Stat with Delta Arrow',d:'A metric display with an up or down delta change indicator.',l:'Easy',s:'.cl-statdelta',
h:'<div class="cl-statdelta"><span class="cl-statdelta-val">1,250</span><span class="cl-statdelta-up">&#9650; 12%</span></div>',
css:`.cl-statdelta{display:flex;align-items:baseline;gap:8px}
.cl-statdelta-val{font:700 28px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-statdelta-up{font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B}
.cl-statdelta-down{font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#ef4444}`});

R({c:'avatars',n:'Square Avatar Badge',d:'A square avatar with rounded corners and an optional initial.',l:'Easy',s:'.cl-sqav',
h:'<div class="cl-sqav" style="--cl-sqav-bg:#A78BFA">K</div>',
css:`.cl-sqav{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:10px;background:var(--cl-sqav-bg,#A78BFA);font:600 16px/1 var(--font-ui,Inter,sans-serif);color:#151719}`});

R({c:'social',n:'Follow Button',d:'A compact follow button with hover state.',l:'Easy',s:'.cl-folbtn',
h:'<button class="cl-folbtn">Follow</button>',
css:`.cl-folbtn{padding:8px 20px;font:600 13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;background:transparent;border:1px solid rgba(245,245,240,.2);border-radius:8px;cursor:pointer;transition:all .12s}
.cl-folbtn:hover{background:#B9F36B;color:#151719;border-color:#B9F36B}
@media(prefers-reduced-motion:reduce){.cl-folbtn{transition:none}}
html[data-motion=reduce] .cl-folbtn{transition:none}`});

R({c:'countdown',n:'Minimal Text Countdown',d:'A simple text-based countdown showing days and hours remaining.',l:'Easy',s:'.cl-txtcd',
h:'<div class="cl-txtcd"><span class="cl-txtcd-num">4</span> days <span class="cl-txtcd-num">12</span> hours left</div>',
css:`.cl-txtcd{font:14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.5)}
.cl-txtcd-num{font:700 20px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B}`});

R({c:'calendar',n:'Date Range Picker Display',d:'A display showing selected start and end dates with an arrow between.',l:'Easy',s:'.cl-dtrng',
h:'<div class="cl-dtrng"><span class="cl-dtrng-dt">Dec 10</span><span class="cl-dtrng-arr">&rarr;</span><span class="cl-dtrng-dt">Dec 20</span></div>',
css:`.cl-dtrng{display:inline-flex;align-items:center;gap:10px;padding:8px 14px;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.1);border-radius:8px}
.cl-dtrng-dt{font:600 14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-dtrng-arr{font:14px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.3)}
/* a11y: contrast and focus */.cl-dtrng .cl-dtrng-arr{color:#8f908f}`});

R({c:'team',n:'Contributor Activity Chip',d:'A chip showing a contributor name and their recent contribution count.',l:'Easy',s:'.cl-contchip',
h:'<span class="cl-contchip"><span class="cl-contchip-av" style="--cl-avltr-bg:#A78BFA">K</span>Kristine &middot; 38 contributions</span>',
css:`.cl-contchip{display:inline-flex;align-items:center;gap:8px;padding:5px 12px 5px 5px;background:rgba(245,245,240,.04);border:1px solid rgba(245,245,240,.06);border-radius:20px;font:13px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0}
.cl-contchip-av{width:24px;height:24px;border-radius:50%;background:var(--cl-avltr-bg,#A78BFA);display:flex;align-items:center;justify-content:center;font:600 10px/1 var(--font-ui,Inter,sans-serif);color:#151719}`});

R({c:'search',n:'Recent Searches List',d:'A dropdown showing recent search queries with clear option.',l:'Easy',s:'.cl-recsrch',
h:'<div class="cl-recsrch"><div class="cl-recsrch-hd"><span>Recent</span><button class="cl-recsrch-clr">Clear</button></div><a class="cl-recsrch-item">gradient button</a><a class="cl-recsrch-item">card layout</a><a class="cl-recsrch-item">modal dialog</a></div>',
css:`.cl-recsrch{max-width:320px;padding:8px;background:#151719;border:1px solid rgba(245,245,240,.08);border-radius:12px}
.cl-recsrch-hd{display:flex;justify-content:space-between;padding:6px 10px;font:12px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.35)}
.cl-recsrch-clr{font:12px/1 var(--font-ui,Inter,sans-serif);color:#B9F36B;background:transparent;border:none;cursor:pointer}
.cl-recsrch-item{display:block;padding:8px 10px;font:14px/1 var(--font-ui,Inter,sans-serif);color:#F5F5F0;border-radius:6px;text-decoration:none;cursor:pointer}
.cl-recsrch-item:hover{background:rgba(245,245,240,.04)}`});

R({c:'tooltips',n:'Keycap Shortcut Tooltip',d:'A tooltip showing a keyboard shortcut in a styled key cap.',l:'Easy',s:'.cl-kbtip',
h:'<div class="cl-kbtip">Search <kbd>Ctrl+K</kbd></div>',
css:`.cl-kbtip{display:inline-flex;align-items:center;gap:8px;padding:8px 12px;background:#151719;border:1px solid rgba(245,245,240,.12);border-radius:8px;font:13px/1 var(--font-ui,Inter,sans-serif);color:rgba(245,245,240,.55);box-shadow:0 4px 16px rgba(0,0,0,.3)}
.cl-kbtip kbd{padding:2px 6px;font:11px/1 var(--font-mono,JetBrains Mono,monospace);color:rgba(245,245,240,.5);background:rgba(245,245,240,.06);border:1px solid rgba(245,245,240,.1);border-radius:3px}`});
