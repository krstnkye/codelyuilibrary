/* Codely — batch 10: Calendars, Date pickers, Timelines expanded, Kanban, Chat, Comments expanded,
   Notifications expanded, Popups, Steppers expanded, Media, Embeds, Thumbnails, Carousels expanded
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ CALENDARS ============ */
R({c:'chat',n:'Chat Bubble',d:'Chat message bubbles with sent and received styles.',l:'Medium',s:'.cl-chat-bubbles',
h:`<div class="cl-chat-bubbles"><div class="msg received"><div class="bubble">Hey! How's the project going?</div><time>2:30 PM</time></div><div class="msg sent"><div class="bubble">Going great! Just finished the UI components.</div><time>2:31 PM</time></div><div class="msg received"><div class="bubble">Awesome, can you send me a preview?</div><time>2:32 PM</time></div></div>`,
css:`.cl-chat-bubbles{display:flex;flex-direction:column;gap:8px;padding:16px;font:400 14px/1.5 Inter,sans-serif;max-width:400px}
.cl-chat-bubbles .msg{display:flex;flex-direction:column;max-width:80%}
.cl-chat-bubbles .received{align-self:flex-start}
.cl-chat-bubbles .sent{align-self:flex-end}
.cl-chat-bubbles .bubble{padding:10px 14px;border-radius:14px}
.cl-chat-bubbles .received .bubble{background:#1e2024;color:#ccc;border-bottom-left-radius:4px}
.cl-chat-bubbles .sent .bubble{background:#B9F36B;color:#151719;border-bottom-right-radius:4px}
.cl-chat-bubbles time{font-size:11px;color:#8E8E8E;margin-top:2px;padding:0 4px}
.cl-chat-bubbles .sent time{text-align:right}`});

R({c:'media',n:'Image Gallery Grid',d:'Responsive image gallery in a grid with hover overlay.',l:'Medium',s:'.cl-gallery',
h:`<div class="cl-gallery"><div class="item"><div class="img">🖼</div><div class="overlay"><span>View</span></div></div><div class="item"><div class="img">🖼</div><div class="overlay"><span>View</span></div></div><div class="item"><div class="img">🖼</div><div class="overlay"><span>View</span></div></div><div class="item"><div class="img">🖼</div><div class="overlay"><span>View</span></div></div><div class="item"><div class="img">🖼</div><div class="overlay"><span>View</span></div></div><div class="item"><div class="img">🖼</div><div class="overlay"><span>View</span></div></div></div>`,
css:`.cl-gallery{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;font:500 13px Inter,sans-serif}
.cl-gallery .item{position:relative;aspect-ratio:1;background:#1e2024;border-radius:10px;overflow:hidden;cursor:pointer}
.cl-gallery .img{width:100%;height:100%;display:grid;place-items:center;font-size:32px;background:#151719}
.cl-gallery .overlay{position:absolute;inset:0;display:grid;place-items:center;background:rgba(0,0,0,.6);opacity:0;transition:opacity .2s}
.cl-gallery .item:hover .overlay{opacity:1}
.cl-gallery .overlay span{color:#F5F5F0;font-weight:600}
@media (prefers-reduced-motion:reduce){.cl-gallery,.cl-gallery *,.cl-gallery::before,.cl-gallery::after,.cl-gallery *::before,.cl-gallery *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'images',n:'Image Thumbnail Grid',d:'Small thumbnail images with rounded corners in a grid.',l:'Easy',s:'.cl-thumb-grid',
h:`<div class="cl-thumb-grid"><div class="thumb">🖼</div><div class="thumb">🖼</div><div class="thumb">🖼</div><div class="thumb">🖼</div><div class="thumb add">+</div></div>`,
css:`.cl-thumb-grid{display:flex;gap:8px;flex-wrap:wrap}
.cl-thumb-grid .thumb{width:64px;height:64px;background:#1e2024;border:1px solid #222;border-radius:10px;display:grid;place-items:center;font-size:24px;cursor:pointer;transition:border-color .15s}
.cl-thumb-grid .thumb:hover{border-color:#333}
.cl-thumb-grid .add{border-style:dashed;color:#666;font-size:20px;font-weight:700}
@media (prefers-reduced-motion:reduce){.cl-thumb-grid,.cl-thumb-grid *,.cl-thumb-grid::before,.cl-thumb-grid::after,.cl-thumb-grid *::before,.cl-thumb-grid *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ CAROUSELS (expanded) ============ */
R({c:'tables',n:'Key-Value Pairs',d:'Horizontal key-value display for data details.',l:'Easy',s:'.cl-kv',
h:`<dl class="cl-kv"><div><dt>Status</dt><dd><span class="dot green"></span> Active</dd></div><div><dt>Created</dt><dd>Dec 10, 2026</dd></div><div><dt>Owner</dt><dd>Alice Johnson</dd></div><div><dt>Plan</dt><dd>Pro</dd></div></dl>`,
css:`.cl-kv{margin:0;font:400 14px/1.5 Inter,sans-serif;max-width:360px}
.cl-kv div{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid #1e2024}
.cl-kv dt{color:#888}
.cl-kv dd{color:#F5F5F0;margin:0;font-weight:500}
.cl-kv .dot{display:inline-block;width:6px;height:6px;border-radius:50%;margin-right:4px}
.cl-kv .dot.green{background:#22c55e}`});

R({c:'tables',n:'Definition List',d:'Stacked definition list for glossary or feature descriptions.',l:'Easy',s:'.cl-dl',
h:`<dl class="cl-dl"><dt>API Rate Limit</dt><dd>Maximum 100 requests per minute for the free tier. Pro users get 1000 requests per minute.</dd><dt>Webhook URL</dt><dd>The endpoint that receives event notifications from the platform.</dd></dl>`,
css:`.cl-dl{margin:0;font:400 14px/1.6 Inter,sans-serif;max-width:480px}
.cl-dl dt{color:#B9F36B;font-weight:700;padding:12px 0 2px}
.cl-dl dd{color:#888;margin:0;padding-bottom:12px;border-bottom:1px solid #1e2024}`});

R({c:'tables',n:'Metric Dashboard Row',d:'Horizontal metrics with icons and percentage change.',l:'Easy',s:'.cl-metrics-row',
h:`<div class="cl-metrics-row"><div class="m"><span class="icon">💰</span><div><span class="label">Revenue</span><strong>$12.4k</strong></div><span class="ch up">+12%</span></div><div class="m"><span class="icon">👥</span><div><span class="label">Users</span><strong>2,841</strong></div><span class="ch up">+8%</span></div><div class="m"><span class="icon">📊</span><div><span class="label">Bounce</span><strong>24%</strong></div><span class="ch down">-3%</span></div></div>`,
css:`.cl-metrics-row{display:flex;flex-wrap:wrap;gap:12px;font:400 13px Inter,sans-serif}
.cl-metrics-row .m{flex:1 1 150px;min-width:0;display:flex;align-items:center;gap:10px;padding:14px;background:#1e2024;border:1px solid #222;border-radius:12px}
.cl-metrics-row .icon{font-size:20px}
.cl-metrics-row .label{color:#888;font-size:11px}
.cl-metrics-row strong{display:block;font:700 18px "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-metrics-row .ch{font-size:12px;font-weight:600;margin-left:auto}
.cl-metrics-row .up{color:#22c55e}.cl-metrics-row .down{color:#ef4444}
@media(max-width:480px){.cl-metrics-row{max-width:100%}.cl-metrics-row,.cl-metrics-row *{box-sizing:border-box}.cl-metrics-row{flex-wrap:wrap}.cl-metrics-row .m{max-width:100%;min-width:0}}`});

/* ============ DROPDOWN EXTRAS ============ */
R({c:'navigation',n:'Select Dropdown',d:'Custom styled select dropdown menu.',l:'Medium',s:'.cl-select-drop',
h:`<div class="cl-select-drop"><button type="button" class="trigger">Select framework ▾</button><div class="options"><div class="opt">React</div><div class="opt active">Vue</div><div class="opt">Svelte</div><div class="opt">Angular</div><div class="opt">SolidJS</div></div></div>`,
css:`.cl-select-drop{position:relative;display:inline-block;font:500 13px Inter,sans-serif}
.cl-select-drop .trigger{padding:10px 16px;background:#1e2024;border:1px solid #333;border-radius:8px;color:#ccc;cursor:pointer;min-width:180px;text-align:left}
.cl-select-drop .options{position:absolute;top:calc(100% + 4px);left:0;width:100%;background:#1e2024;border:1px solid #333;border-radius:10px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.4);z-index:10}
.cl-select-drop .opt{padding:8px 12px;border-radius:6px;color:#ccc;cursor:pointer;transition:background .1s}
.cl-select-drop .opt:hover{background:#2a2d31}
.cl-select-drop .opt.active{color:#B9F36B;background:rgba(185,243,107,.05)}
@media (prefers-reduced-motion:reduce){.cl-select-drop,.cl-select-drop *,.cl-select-drop::before,.cl-select-drop::after,.cl-select-drop *::before,.cl-select-drop *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ MISC EXTRAS ============ */
R({c:'blog',n:'Changelog Entry',d:'Version changelog entry with date, badge, and description.',l:'Easy',s:'.cl-changelog',
h:`<div class="cl-changelog"><div class="entry"><div class="meta"><span class="badge feat">Feature</span><time>Dec 10, 2026</time></div><h4>v2.5.0 — Creative Studio</h4><ul><li>Added Background Maker with 22 presets</li><li>Added Gradient Maker with 14 presets</li><li>Added Color Palette Generator</li></ul></div><div class="entry"><div class="meta"><span class="badge fix">Fix</span><time>Dec 8, 2026</time></div><h4>v2.4.2 — Bug fixes</h4><ul><li>Fixed sidebar scroll on mobile</li><li>Fixed auth redirect loop</li></ul></div></div>`,
css:`.cl-changelog{max-width:520px;font:400 14px/1.6 Inter,sans-serif}
.cl-changelog .entry{padding:16px 0;border-bottom:1px solid #222}
.cl-changelog .meta{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.cl-changelog .badge{padding:2px 8px;border-radius:4px;font:600 11px Inter,sans-serif;text-transform:uppercase}
.cl-changelog .feat{background:rgba(185,243,107,.15);color:#B9F36B}
.cl-changelog .fix{background:rgba(239,68,68,.15);color:#ef4444}
.cl-changelog time{color:#8E8E8E;font-size:12px}
.cl-changelog h4{margin:0 0 6px;color:#F5F5F0;font:700 15px "Space Grotesk",sans-serif}
.cl-changelog ul{margin:0;padding-left:18px;color:#9A9A9A;font-size:13px}
.cl-changelog li{margin:2px 0}`});

R({c:'badges',n:'Tag Cloud',d:'Weighted tag cloud with varying sizes.',l:'Easy',s:'.cl-tag-cloud',
h:`<div class="cl-tag-cloud"><span style="font-size:20px">React</span><span style="font-size:14px">Angular</span><span style="font-size:18px">Vue</span><span style="font-size:12px">Ember</span><span style="font-size:22px">CSS</span><span style="font-size:16px">Svelte</span><span style="font-size:11px">jQuery</span><span style="font-size:19px">TypeScript</span><span style="font-size:13px">Tailwind</span><span style="font-size:15px">Next.js</span></div>`,
css:`.cl-tag-cloud{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;padding:16px}
.cl-tag-cloud span{color:#888;font-weight:600;font-family:"Space Grotesk",sans-serif;cursor:pointer;transition:color .15s}
.cl-tag-cloud span:hover{color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-tag-cloud,.cl-tag-cloud *,.cl-tag-cloud::before,.cl-tag-cloud::after,.cl-tag-cloud *::before,.cl-tag-cloud *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'compare',n:'Comparison Table',d:'Feature comparison table with check marks and crosses.',l:'Medium',s:'.cl-compare-table',
h:`<table class="cl-compare-table"><thead><tr><th>Feature</th><th>Free</th><th>Pro</th><th>Enterprise</th></tr></thead><tbody><tr><td>Components</td><td>100</td><td>All</td><td>All</td></tr><tr><td>Themes</td><td>✕</td><td class="yes">✓</td><td class="yes">✓</td></tr><tr><td>Priority Support</td><td>✕</td><td class="yes">✓</td><td class="yes">✓</td></tr><tr><td>Custom Branding</td><td>✕</td><td>✕</td><td class="yes">✓</td></tr></tbody></table>`,
css:`.cl-compare-table{width:100%;max-width:600px;border-collapse:collapse;font:400 13px Inter,sans-serif}
.cl-compare-table th{text-align:center;padding:12px;background:#151719;color:#888;font:600 12px Inter,sans-serif;text-transform:uppercase;letter-spacing:.5px;border-bottom:1px solid #333}
.cl-compare-table th:first-child{text-align:left}
.cl-compare-table td{text-align:center;padding:12px;border-bottom:1px solid #1e2024;color:#888}
.cl-compare-table td:first-child{text-align:left;color:#ccc;font-weight:500}
.cl-compare-table .yes{color:#B9F36B;font-weight:700}
@media (max-width:319px){.cl-compare-table th,.cl-compare-table td{padding:8px 5px}.cl-compare-table th{font-size:10px;letter-spacing:0}}`});
