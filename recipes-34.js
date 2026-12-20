/* Codely — batch 12 (final file to cross 1200): Navigation expanded, Footers expanded, More forms,
   Data tables expanded, Admin patterns, Dashboard extras, Miscellaneous UI patterns
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ NAVIGATION ============ */
R({c:'navigation',n:'Tab Navigation with Badge',d:'Tab nav items with notification count badges.',l:'Easy',s:'.cl-tabs-badge',
h:`<div class="cl-tabs-badge"><button type="button" class="active">Inbox <span class="badge">12</span></button><button type="button">Sent</button><button type="button">Drafts <span class="badge">3</span></button><button type="button">Spam</button></div>`,
css:`.cl-tabs-badge{display:flex;border-bottom:1px solid #222;font:500 14px Inter,sans-serif}
.cl-tabs-badge button{display:flex;align-items:center;gap:6px;padding:12px 18px;background:0;border:0;border-bottom:2px solid transparent;color:#888;cursor:pointer;transition:all .15s}
.cl-tabs-badge .active{color:#B9F36B;border-bottom-color:#B9F36B}
.cl-tabs-badge .badge{padding:1px 7px;background:rgba(239,68,68,.2);color:#ef4444;border-radius:999px;font-size:11px;font-weight:700}
@media (prefers-reduced-motion:reduce){.cl-tabs-badge,.cl-tabs-badge *,.cl-tabs-badge::before,.cl-tabs-badge::after,.cl-tabs-badge *::before,.cl-tabs-badge *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ FORMS EXPANDED ============ */
R({c:'forms',n:'Inline Edit Field',d:'Click-to-edit text field that toggles between display and input.',l:'Medium',s:'.cl-inline-edit',
h:`<div class="cl-inline-edit"><span class="value">Project Alpha</span><button type="button" class="edit">✏</button></div>`,
css:`.cl-inline-edit{display:inline-flex;align-items:center;gap:8px;font:500 16px Inter,sans-serif}
.cl-inline-edit .value{color:#F5F5F0;padding:4px 8px;border-radius:6px;border:1px solid transparent;transition:border-color .15s}
.cl-inline-edit:hover .value{border-color:#333}
.cl-inline-edit .edit{background:0;border:0;color:#666;font-size:14px;cursor:pointer;padding:4px;opacity:0;transition:opacity .15s}
.cl-inline-edit:hover .edit{opacity:1}
@media (prefers-reduced-motion:reduce){.cl-inline-edit,.cl-inline-edit *,.cl-inline-edit::before,.cl-inline-edit::after,.cl-inline-edit *::before,.cl-inline-edit *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Address Form',d:'Structured address form with city, state, zip fields.',l:'Medium',s:'.cl-form-address',
h:`<div class="cl-form-address"><label>Street Address<input type="text" placeholder="123 Main St"></label><div class="row"><label>City<input type="text" placeholder="City"></label><label>State<input type="text" placeholder="State"></label><label class="sm">Zip<input type="text" placeholder="12345"></label></div></div>`,
css:`.cl-form-address{max-width:460px;font:400 14px/1.5 Inter,sans-serif}
.cl-form-address label{display:block;color:#888;font-size:13px;font-weight:500;margin-bottom:14px}
.cl-form-address input{display:block;width:100%;margin-top:6px;padding:10px 14px;background:#1e2024;border:1px solid #333;border-radius:8px;color:#F5F5F0;font:inherit;box-sizing:border-box;transition:border-color .2s}
.cl-form-address input:focus{outline:0;border-color:#B9F36B}
.cl-form-address .row{display:grid;grid-template-columns:2fr 1fr 1fr;gap:12px}
.cl-form-address .sm input{max-width:100px}
@media (prefers-reduced-motion:reduce){.cl-form-address,.cl-form-address *,.cl-form-address::before,.cl-form-address::after,.cl-form-address *::before,.cl-form-address *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ DATA TABLES ============ */
R({c:'dashboards',n:'Admin Stats Bar',d:'Admin top bar with key metrics.',l:'Easy',s:'.cl-admin-stats',
h:`<div class="cl-admin-stats"><div class="stat"><span class="label">Users</span><strong>12,849</strong></div><div class="stat"><span class="label">Revenue</span><strong>$48.2k</strong></div><div class="stat"><span class="label">Orders</span><strong>1,284</strong></div><div class="stat"><span class="label">Tickets</span><strong>23</strong></div></div>`,
css:`.cl-admin-stats{display:flex;gap:1px;background:#222;border-radius:12px;overflow:hidden;font:400 12px Inter,sans-serif}
.cl-admin-stats .stat{flex:1;padding:14px 16px;background:#1e2024;text-align:center}
.cl-admin-stats .label{color:#888;font-size:11px;text-transform:uppercase;letter-spacing:.5px}
.cl-admin-stats strong{display:block;font:700 20px "Space Grotesk",sans-serif;color:#F5F5F0;margin-top:2px}`});

R({c:'dashboards',n:'Quick Action Grid',d:'Grid of quick action buttons for the dashboard.',l:'Easy',s:'.cl-quick-actions',
h:`<div class="cl-quick-actions"><button type="button"><span>📄</span>New Project</button><button type="button"><span>👤</span>Add User</button><button type="button"><span>📊</span>Reports</button><button type="button"><span>⚙</span>Settings</button></div>`,
css:`.cl-quick-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;font:500 12px Inter,sans-serif}
.cl-quick-actions button{display:flex;flex-direction:column;align-items:center;gap:8px;padding:16px 8px;background:#1e2024;border:1px solid #222;border-radius:12px;color:#ccc;cursor:pointer;transition:all .15s}
.cl-quick-actions button:hover{border-color:#333;background:#1a1c1e}
.cl-quick-actions span{font-size:24px}
@media (prefers-reduced-motion:reduce){.cl-quick-actions,.cl-quick-actions *,.cl-quick-actions::before,.cl-quick-actions::after,.cl-quick-actions *::before,.cl-quick-actions *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'dividers',n:'Accent Separator',d:'Section separator with accent dot decoration.',l:'Easy',s:'.cl-sep-dots',
h:`<div class="cl-sep-dots"><span></span><span></span><span></span></div>`,
css:`.cl-sep-dots{display:flex;gap:8px;justify-content:center;padding:24px 0}
.cl-sep-dots span{width:6px;height:6px;border-radius:50%;background:#333}
.cl-sep-dots span:nth-child(2){background:#B9F36B}`});

R({c:'features',n:'Feature Highlight',d:'Single feature highlight with icon, title, and description.',l:'Easy',s:'.cl-feature-hl',
h:`<div class="cl-feature-hl"><div class="icon-wrap"><span>🚀</span></div><h3>Ship in Minutes</h3><p>Copy-paste components and launch your product faster than ever before.</p></div>`,
css:`.cl-feature-hl{text-align:center;max-width:280px;font:400 14px/1.6 Inter,sans-serif}
.cl-feature-hl .icon-wrap{width:56px;height:56px;display:grid;place-items:center;background:rgba(185,243,107,.1);border-radius:14px;font-size:24px;margin:0 auto 12px}
.cl-feature-hl h3{margin:0 0 6px;color:#F5F5F0;font:700 16px "Space Grotesk",sans-serif}
.cl-feature-hl p{color:#888;margin:0;font-size:13px}`});

R({c:'stats',n:'Stats Counter',d:'Animated counter showing key numbers.',l:'Easy',s:'.cl-counter',
h:`<div class="cl-counter"><div class="item"><strong>50+</strong><span>Components</span></div><div class="item"><strong>1200+</strong><span>Recipes</span></div><div class="item"><strong>99%</strong><span>Satisfaction</span></div></div>`,
css:`.cl-counter{display:flex;flex-wrap:wrap;gap:clamp(12px,4vw,32px);max-width:100%;justify-content:center;font:400 12px Inter,sans-serif;text-transform:uppercase;letter-spacing:.5px}
.cl-counter .item{min-width:0;max-width:100%;text-align:center;overflow-wrap:anywhere}
.cl-counter strong{display:block;font:800 36px "Space Grotesk",sans-serif;color:#B9F36B;margin-bottom:4px}
.cl-counter span{color:#888}`});

R({c:'testimonials',n:'Testimonial Grid',d:'Grid of short testimonials with ratings.',l:'Medium',s:'.cl-testi-grid',
h:`<div class="cl-testi-grid"><div class="item"><div class="stars">★★★★★</div><p>"Best UI library I've ever used."</p><strong>Alice J.</strong></div><div class="item"><div class="stars">★★★★★</div><p>"Saved us weeks of development."</p><strong>Bob S.</strong></div><div class="item"><div class="stars">★★★★★</div><p>"Clean, well-documented, flexible."</p><strong>Carol L.</strong></div></div>`,
css:`.cl-testi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;font:400 14px/1.5 Inter,sans-serif}
.cl-testi-grid .item{padding:18px;background:#1e2024;border:1px solid #222;border-radius:12px}
.cl-testi-grid .stars{color:#B9F36B;font-size:14px;margin-bottom:8px;letter-spacing:2px}
.cl-testi-grid p{color:#ccc;margin:0 0 8px;font-size:13px;font-style:italic}
.cl-testi-grid strong{color:#888;font-size:12px}`});

R({c:'compare',n:'Feature Comparison',d:'Two-column feature comparison with before and after.',l:'Medium',s:'.cl-feature-compare',
h:`<div class="cl-feature-compare"><div class="col before"><h4>Without Codely</h4><ul><li>Build from scratch</li><li>Inconsistent styling</li><li>Weeks of development</li></ul></div><div class="col after"><h4>With Codely</h4><ul><li>Copy-paste components</li><li>Consistent design system</li><li>Ship in hours</li></ul></div></div>`,
css:`.cl-feature-compare{display:grid;grid-template-columns:1fr 1fr;gap:16px;font:400 14px/1.6 Inter,sans-serif;max-width:500px}
.cl-feature-compare .col{padding:20px;border-radius:12px}
.cl-feature-compare .before{background:#1a1c1e;border:1px solid #222}
.cl-feature-compare .after{background:rgba(185,243,107,.05);border:1px solid rgba(185,243,107,.15)}
.cl-feature-compare h4{margin:0 0 10px;font:700 14px "Space Grotesk",sans-serif}
.cl-feature-compare .before h4{color:#888}
.cl-feature-compare .after h4{color:#B9F36B}
.cl-feature-compare ul{margin:0;padding-left:16px;color:#888;font-size:13px}
.cl-feature-compare .after ul{color:#ccc}
.cl-feature-compare li{margin:4px 0}`});

R({c:'navigation',n:'Minimal Header',d:'Clean minimal page header with title and subtitle.',l:'Easy',s:'.cl-header-min',
h:`<header class="cl-header-min"><h1>Components</h1><p>Browse our collection of 1200+ ready-to-use UI components.</p></header>`,
css:`.cl-header-min{padding:32px 0;font:400 14px/1.5 Inter,sans-serif}
.cl-header-min h1{margin:0 0 6px;color:#F5F5F0;font:800 32px "Space Grotesk",sans-serif}
.cl-header-min p{color:#888;margin:0;font-size:16px}`});

R({c:'scroll',n:'Scroll Indicator Dots',d:'Vertical scroll indicator dots for sections.',l:'Easy',s:'.cl-scroll-dots',
h:`<div class="cl-scroll-dots"><span class="done"></span><span class="active"></span><span></span><span></span></div>`,
css:`.cl-scroll-dots{display:flex;flex-direction:column;gap:8px;padding:16px}
.cl-scroll-dots span{width:8px;height:8px;border-radius:50%;background:#333;transition:all .2s}
.cl-scroll-dots .active{background:#B9F36B;height:20px;border-radius:4px}
.cl-scroll-dots .done{background:#B9F36B;opacity:.4}
@media (prefers-reduced-motion:reduce){.cl-scroll-dots,.cl-scroll-dots *,.cl-scroll-dots::before,.cl-scroll-dots::after,.cl-scroll-dots *::before,.cl-scroll-dots *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});
