/* Codely — batch 5, file 5: Tables, Data displays, Stat cards, Charts, Tags, Badges expanded, Toasts, Tooltips expanded
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ TABLES ============ */
R({c:'tables',n:'Striped Table',d:'Dark striped data table with alternating row backgrounds.',l:'Easy',s:'.cl-table-stripe',
h:`<table class="cl-table-stripe"><thead><tr><th>Name</th><th>Role</th><th>Status</th></tr></thead><tbody><tr><td>Alice Johnson</td><td>Designer</td><td><span class="badge on">Active</span></td></tr><tr><td>Bob Smith</td><td>Developer</td><td><span class="badge on">Active</span></td></tr><tr><td>Carol Lee</td><td>Manager</td><td><span class="badge off">Inactive</span></td></tr></tbody></table>`,
css:`.cl-table-stripe{width:100%;border-collapse:collapse;font:400 14px/1.5 Inter,sans-serif;color:#ccc}
.cl-table-stripe th{text-align:left;padding:12px 16px;background:#151719;color:#888;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.5px;border-bottom:1px solid #333}
.cl-table-stripe td{padding:12px 16px;border-bottom:1px solid #1e2024}
.cl-table-stripe tbody tr:nth-child(even){background:#1a1c1e}
.cl-table-stripe tbody tr:hover{background:#1e2024}
.cl-table-stripe .badge{display:inline-block;padding:3px 10px;border-radius:999px;font:600 11px Inter,sans-serif}
.cl-table-stripe .badge.on{background:rgba(185,243,107,.15);color:#B9F36B}
.cl-table-stripe .badge.off{background:rgba(255,255,255,.06);color:#888}`});

R({c:'tables',n:'Sortable Table Header',d:'Table with clickable column headers showing sort direction arrows.',l:'Medium',s:'.cl-table-sort',
h:`<table class="cl-table-sort"><thead><tr><th data-col="name" class="asc">Name ↑</th><th data-col="email">Email</th><th data-col="plan">Plan</th></tr></thead><tbody><tr><td>Alice</td><td>alice@example.com</td><td>Pro</td></tr><tr><td>Bob</td><td>bob@example.com</td><td>Free</td></tr><tr><td>Carol</td><td>carol@example.com</td><td>Enterprise</td></tr></tbody></table>`,
css:`.cl-table-sort{width:100%;border-collapse:collapse;font:400 14px/1.5 Inter,sans-serif;color:#ccc}
.cl-table-sort th{text-align:left;padding:12px 16px;background:#151719;color:#888;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.5px;border-bottom:1px solid #333;cursor:pointer;user-select:none;transition:color .2s}
.cl-table-sort th:hover{color:#F5F5F0}\n@media (max-width:480px){.cl-table-sort th,.cl-table-sort td{padding:10px 8px}}
.cl-table-sort th.asc,.cl-table-sort th.desc{color:#B9F36B}
.cl-table-sort td{overflow-wrap:anywhere;padding:12px 16px;border-bottom:1px solid #1e2024}
.cl-table-sort tbody tr:hover{background:#1e2024}
@media (prefers-reduced-motion:reduce){.cl-table-sort,.cl-table-sort *,.cl-table-sort::before,.cl-table-sort::after,.cl-table-sort *::before,.cl-table-sort *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'tables',n:'Action Table',d:'Data table with action buttons in each row for edit/delete operations.',l:'Medium',s:'.cl-table-action',
h:`<table class="cl-table-action"><thead><tr><th>Project</th><th>Status</th><th>Updated</th><th></th></tr></thead><tbody><tr><td>Landing Page</td><td><span class="dot green"></span> Live</td><td>2 hours ago</td><td class="actions"><button type="button">Edit</button><button type="button" class="del">Delete</button></td></tr><tr><td>Dashboard</td><td><span class="dot yellow"></span> Draft</td><td>Yesterday</td><td class="actions"><button type="button">Edit</button><button type="button" class="del">Delete</button></td></tr></tbody></table>`,
css:`.cl-table-action{width:100%;border-collapse:collapse;font:400 14px/1.5 Inter,sans-serif;color:#ccc}
.cl-table-action th{text-align:left;padding:12px 16px;background:#151719;color:#888;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.5px;border-bottom:1px solid #333}
.cl-table-action td{padding:12px 16px;border-bottom:1px solid #1e2024}
.cl-table-action .dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px}
.cl-table-action .dot.green{background:#22c55e}.cl-table-action .dot.yellow{background:#eab308}
.cl-table-action .actions{display:flex;gap:8px;justify-content:flex-end}
.cl-table-action .actions button{padding:5px 12px;background:#1e2024;border:1px solid #333;border-radius:6px;color:#ccc;font:500 12px Inter,sans-serif;cursor:pointer;transition:all .2s}
.cl-table-action .actions button:hover{border-color:#666}
.cl-table-action .actions .del:hover{border-color:#ef4444;color:#ef4444}
@media (prefers-reduced-motion:reduce){.cl-table-action,.cl-table-action *,.cl-table-action::before,.cl-table-action::after,.cl-table-action *::before,.cl-table-action *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media(max-width:480px){.cl-table-action{display:block;overflow-x:auto;max-width:100%}}`});

R({c:'tables',n:'Responsive Card Table',d:'Table that transforms into cards on mobile screens.',l:'Medium',s:'.cl-table-resp',
h:`<table class="cl-table-resp"><thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead><tbody><tr><td data-label="Name">Alice Johnson</td><td data-label="Email">alice@example.com</td><td data-label="Role">Designer</td></tr><tr><td data-label="Name">Bob Smith</td><td data-label="Email">bob@example.com</td><td data-label="Role">Developer</td></tr></tbody></table>`,
css:`.cl-table-resp{width:100%;border-collapse:collapse;font:400 14px/1.5 Inter,sans-serif;color:#ccc}
.cl-table-resp th{text-align:left;padding:12px 16px;background:#151719;color:#888;font-weight:600;font-size:12px;text-transform:uppercase;letter-spacing:.5px;border-bottom:1px solid #333}
.cl-table-resp td{padding:12px 16px;border-bottom:1px solid #1e2024}
@media (max-width:640px){.cl-table-resp thead{display:none}.cl-table-resp tr{display:block;margin-bottom:12px;background:#1e2024;border-radius:8px;padding:4px 0}.cl-table-resp td{display:flex;justify-content:space-between;padding:8px 16px;border:0}.cl-table-resp td::before{content:attr(data-label);color:#888;font-weight:600;font-size:12px}}`});

/* ============ STAT CARDS ============ */
R({c:'stats',n:'Metric Card',d:'Single metric card with value, label, and trend indicator.',l:'Easy',s:'.cl-stat-card',
h:`<div class="cl-stat-card"><div class="label">Total Revenue</div><div class="value">$48,250</div><div class="trend up">↑ 12.5% from last month</div></div>`,
css:`.cl-stat-card{padding:20px;background:#1e2024;border-radius:12px;border:1px solid #222;font:400 14px/1.5 Inter,sans-serif;min-width:200px}
.cl-stat-card .label{color:#888;font-size:13px;margin-bottom:4px}
.cl-stat-card .value{font:800 28px "Space Grotesk",sans-serif;color:#F5F5F0;margin-bottom:6px}
.cl-stat-card .trend{font-size:13px}.cl-stat-card .trend.up{color:#22c55e}.cl-stat-card .trend.down{color:#ef4444}`});

R({c:'stats',n:'Stat Row',d:'Horizontal row of stats with separating dividers.',l:'Easy',s:'.cl-stat-row',
h:`<div class="cl-stat-row"><div class="stat"><strong>12.5k</strong><span>Users</span></div><div class="stat"><strong>98.6%</strong><span>Uptime</span></div><div class="stat"><strong>45ms</strong><span>Response</span></div><div class="stat"><strong>4.9</strong><span>Rating</span></div></div>`,
css:`.cl-stat-row{display:flex;gap:1px;background:#222;border-radius:12px;overflow:hidden;font:400 14px/1.5 Inter,sans-serif}
.cl-stat-row .stat{flex:1;padding:20px;background:#1e2024;text-align:center}
.cl-stat-row strong{display:block;font:800 24px "Space Grotesk",sans-serif;color:#B9F36B;margin-bottom:4px}
.cl-stat-row span{color:#888;font-size:12px;text-transform:uppercase;letter-spacing:.5px}`});

R({c:'stats',n:'Mini Sparkline Stat',d:'Stat card with an inline SVG sparkline chart.',l:'Medium',s:'.cl-stat-spark',
h:`<div class="cl-stat-spark"><div class="head"><span class="label">Page Views</span><span class="value">24,891</span></div><svg viewBox="0 0 120 30" class="spark"><polyline points="0,25 15,20 30,22 45,15 60,18 75,8 90,12 105,5 120,10" fill="none" stroke="#B9F36B" stroke-width="2"/><polyline points="0,25 15,20 30,22 45,15 60,18 75,8 90,12 105,5 120,10 120,30 0,30" fill="url(#spark-fill)" stroke="none"/><defs><linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="rgba(185,243,107,.2)"/><stop offset="100%" stop-color="rgba(185,243,107,0)"/></linearGradient></defs></svg></div>`,
css:`.cl-stat-spark{padding:16px;background:#1e2024;border-radius:12px;border:1px solid #222;max-width:240px;font:400 14px/1.5 Inter,sans-serif}
.cl-stat-spark .head{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:8px}
.cl-stat-spark .label{color:#888;font-size:13px}
.cl-stat-spark .value{font:700 18px "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-stat-spark .spark{width:100%;height:30px;display:block}`});

R({c:'stats',n:'Comparison Stat',d:'Two values side by side with a visual comparison bar.',l:'Medium',s:'.cl-stat-compare',
h:`<div class="cl-stat-compare"><div class="labels"><span>This Month: <strong>$32,400</strong></span><span>Last Month: <strong>$28,100</strong></span></div><div class="bar"><div class="fill current" style="width:76%"></div><div class="fill prev" style="width:66%"></div></div></div>`,
css:`.cl-stat-compare{padding:16px;background:#1e2024;border-radius:12px;border:1px solid #222;max-width:360px;font:400 13px/1.5 Inter,sans-serif;color:#888}
.cl-stat-compare strong{color:#F5F5F0}
.cl-stat-compare .labels{display:flex;justify-content:space-between;margin-bottom:10px}
.cl-stat-compare .bar{position:relative;height:20px;background:#151719;border-radius:4px;overflow:hidden}
.cl-stat-compare .fill{position:absolute;top:0;left:0;height:100%;border-radius:4px;transition:width .5s ease}
.cl-stat-compare .fill.current{background:rgba(185,243,107,.5);z-index:1}
.cl-stat-compare .fill.prev{background:rgba(167,139,250,.3)}
@media (prefers-reduced-motion:reduce){.cl-stat-compare,.cl-stat-compare *,.cl-stat-compare::before,.cl-stat-compare::after,.cl-stat-compare *::before,.cl-stat-compare *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ CHARTS (CSS-only) ============ */
R({c:'charts',n:'Horizontal Bar Chart',d:'CSS-only horizontal bar chart with labels and values.',l:'Easy',s:'.cl-chart-hbar',
h:`<div class="cl-chart-hbar"><div class="row"><span class="label">React</span><div class="bar" style="--w:85%"><span class="val">85%</span></div></div><div class="row"><span class="label">Vue</span><div class="bar" style="--w:62%"><span class="val">62%</span></div></div><div class="row"><span class="label">Svelte</span><div class="bar" style="--w:45%"><span class="val">45%</span></div></div><div class="row"><span class="label">Angular</span><div class="bar" style="--w:38%"><span class="val">38%</span></div></div></div>`,
css:`.cl-chart-hbar{max-width:400px;font:400 13px/1.5 Inter,sans-serif}
.cl-chart-hbar .row{display:flex;align-items:center;gap:12px;margin-bottom:10px}
.cl-chart-hbar .label{min-width:60px;color:#888;text-align:right}
.cl-chart-hbar .bar{flex:1;height:28px;background:#151719;border-radius:6px;position:relative;overflow:hidden}
.cl-chart-hbar .bar::after{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--w);background:linear-gradient(90deg,#B9F36B,#A78BFA);border-radius:6px;transition:width .6s ease}
.cl-chart-hbar .val{position:absolute;right:8px;top:50%;transform:translateY(-50%);z-index:1;color:#F5F5F0;font-weight:600;font-size:12px}
@media (prefers-reduced-motion:reduce){.cl-chart-hbar,.cl-chart-hbar *,.cl-chart-hbar::before,.cl-chart-hbar::after,.cl-chart-hbar *::before,.cl-chart-hbar *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'charts',n:'Vertical Bar Chart',d:'CSS-only vertical bar chart with labeled columns.',l:'Easy',s:'.cl-chart-vbar',
h:`<div class="cl-chart-vbar"><div class="col"><div class="bar" style="--h:70%"></div><span>Mon</span></div><div class="col"><div class="bar" style="--h:45%"></div><span>Tue</span></div><div class="col"><div class="bar" style="--h:85%"></div><span>Wed</span></div><div class="col"><div class="bar" style="--h:60%"></div><span>Thu</span></div><div class="col"><div class="bar" style="--h:92%"></div><span>Fri</span></div><div class="col"><div class="bar" style="--h:30%"></div><span>Sat</span></div><div class="col"><div class="bar" style="--h:50%"></div><span>Sun</span></div></div>`,
css:`.cl-chart-vbar{display:flex;align-items:end;gap:8px;height:200px;padding:0 16px;font:400 12px/1 Inter,sans-serif}
.cl-chart-vbar .col{flex:1;display:flex;flex-direction:column;align-items:center;gap:8px;height:100%}
.cl-chart-vbar .bar{width:100%;margin-top:auto;background:linear-gradient(to top,#B9F36B,#A78BFA);border-radius:4px 4px 0 0;height:var(--h);transition:height .6s ease;min-height:4px}
.cl-chart-vbar span{color:#888}
@media (prefers-reduced-motion:reduce){.cl-chart-vbar,.cl-chart-vbar *,.cl-chart-vbar::before,.cl-chart-vbar::after,.cl-chart-vbar *::before,.cl-chart-vbar *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'charts',n:'Donut Chart',d:'CSS-only donut/ring chart with centered percentage label.',l:'Medium',s:'.cl-chart-donut',
h:`<div class="cl-chart-donut" style="--pct:72;--clr:#B9F36B"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" class="bg"/><circle cx="18" cy="18" r="15.9" class="fg"/></svg><span class="label">72%</span></div>`,
css:`.cl-chart-donut{position:relative;width:120px;height:120px}
.cl-chart-donut svg{width:100%;height:100%;transform:rotate(-90deg)}
.cl-chart-donut .bg{fill:none;stroke:#1e2024;stroke-width:3}
.cl-chart-donut .fg{fill:none;stroke:var(--clr);stroke-width:3;stroke-dasharray:calc(var(--pct) * 1),100;stroke-linecap:round;transition:stroke-dasharray .6s ease}
.cl-chart-donut .label{position:absolute;inset:0;display:grid;place-items:center;font:800 24px "Space Grotesk",sans-serif;color:#F5F5F0}
@media (prefers-reduced-motion:reduce){.cl-chart-donut,.cl-chart-donut *,.cl-chart-donut::before,.cl-chart-donut::after,.cl-chart-donut *::before,.cl-chart-donut *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ TAGS ============ */
R({c:'badges',n:'Outline Badge',d:'Badge with colored outline border and transparent background.',l:'Easy',s:'.cl-badge-outline',
h:`<span class="cl-badge-outline lime">Active</span>
<span class="cl-badge-outline violet">Beta</span>
<span class="cl-badge-outline red">Deprecated</span>`,
css:`.cl-badge-outline{display:inline-block;padding:4px 12px;border-radius:999px;font:600 12px/1 Inter,sans-serif;text-transform:uppercase;letter-spacing:.5px;border:1px solid}
.cl-badge-outline.lime{border-color:#B9F36B;color:#B9F36B}
.cl-badge-outline.violet{border-color:#A78BFA;color:#A78BFA}
.cl-badge-outline.red{border-color:#ef4444;color:#ef4444}`});

R({c:'badges',n:'Dot Badge',d:'Tiny dot badge for notification count on icons.',l:'Easy',s:'.cl-badge-dot',
h:`<span class="cl-badge-dot-wrap"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#F5F5F0" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg><span class="cl-badge-dot">3</span></span>`,
css:`.cl-badge-dot-wrap{position:relative;display:inline-block}
.cl-badge-dot{position:absolute;top:-4px;right:-6px;min-width:18px;height:18px;display:grid;place-items:center;background:#ef4444;color:#fff;border-radius:9px;font:700 10px/1 Inter,sans-serif;padding:0 4px;border:2px solid #151719}`});

R({c:'badges',n:'Version Badge',d:'Software version badge like semantic version tags.',l:'Easy',s:'.cl-badge-ver',
h:`<span class="cl-badge-ver"><span class="pre">v</span>2.4.1</span>`,
css:`.cl-badge-ver{display:inline-block;padding:4px 10px;background:#1e2024;border:1px solid #333;border-radius:6px;font:600 13px/1 "JetBrains Mono",monospace;color:#F5F5F0}
.cl-badge-ver .pre{color:#B9F36B}`});

/* ============ TIMELINE ============ */
R({c:'timeline',n:'Horizontal Timeline',d:'Horizontal timeline with connected nodes and labels below.',l:'Medium',s:'.cl-timeline-h',
h:`<div class="cl-timeline-h"><div class="node done"><span>Jan</span>Planning</div><div class="node done"><span>Mar</span>Design</div><div class="node active"><span>Jun</span>Development</div><div class="node"><span>Sep</span>Testing</div><div class="node"><span>Dec</span>Launch</div></div>`,
css:`.cl-timeline-h{display:flex;align-items:flex-start;gap:0;font:400 12px/1.5 Inter,sans-serif;overflow-x:auto;padding:16px 0}
.cl-timeline-h .node{flex:1;text-align:center;position:relative;min-width:80px;color:#8E8E8E;padding-top:28px}
.cl-timeline-h .node span{display:block;font-weight:700;color:#9A9A9A;margin-bottom:4px}
.cl-timeline-h .node::before{content:"";position:absolute;top:8px;left:0;right:0;height:2px;background:#333}
.cl-timeline-h .node::after{content:"";position:absolute;top:2px;left:50%;transform:translateX(-50%);width:14px;height:14px;border-radius:50%;background:#333;border:2px solid #151719;z-index:1}
.cl-timeline-h .done::before{background:#B9F36B}.cl-timeline-h .done::after{background:#B9F36B}
.cl-timeline-h .active::after{background:#A78BFA;box-shadow:0 0 0 4px rgba(167,139,250,.25)}
.cl-timeline-h .done,.cl-timeline-h .active{color:#F5F5F0}
.cl-timeline-h .done span,.cl-timeline-h .active span{color:#B9F36B}`});

/* ============ PROGRESS INDICATORS ============ */
R({c:'tooltips',n:'CSS Tooltip Top',d:'Pure CSS tooltip that appears above the element on hover.',l:'Easy',s:'.cl-tip-top',
h:`<button type="button" class="cl-tip-top" data-tip="Save changes">Save</button>`,
css:`.cl-tip-top{position:relative;padding:8px 16px;background:#1e2024;color:#F5F5F0;border:1px solid #333;border-radius:6px;font:500 14px Inter,sans-serif;cursor:pointer}
.cl-tip-top::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 8px);left:50%;transform:translateX(-50%);padding:6px 12px;background:#F5F5F0;color:#151719;font-size:12px;font-weight:600;border-radius:6px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s}
.cl-tip-top:hover::after{opacity:1}
@media (prefers-reduced-motion:reduce){.cl-tip-top,.cl-tip-top *,.cl-tip-top::before,.cl-tip-top::after,.cl-tip-top *::before,.cl-tip-top *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'tooltips',n:'CSS Tooltip Bottom',d:'Pure CSS tooltip that appears below the element.',l:'Easy',s:'.cl-tip-bottom',
h:`<button type="button" class="cl-tip-bottom" data-tip="Delete item">Delete</button>`,
css:`.cl-tip-bottom{position:relative;padding:8px 16px;background:#ef4444;color:#fff;border:0;border-radius:6px;font:500 14px Inter,sans-serif;cursor:pointer}
.cl-tip-bottom::after{content:attr(data-tip);position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);padding:6px 12px;background:#F5F5F0;color:#151719;font-size:12px;font-weight:600;border-radius:6px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s}
.cl-tip-bottom:hover::after{opacity:1}
@media (prefers-reduced-motion:reduce){.cl-tip-bottom,.cl-tip-bottom *,.cl-tip-bottom::before,.cl-tip-bottom::after,.cl-tip-bottom *::before,.cl-tip-bottom *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'tooltips',n:'Rich Tooltip',d:'Tooltip with title, description, and shortcut hint.',l:'Medium',s:'.cl-tip-rich',
h:`<div class="cl-tip-rich-wrap"><button type="button" class="trigger">Hover me</button><div class="cl-tip-rich"><strong>Quick Save</strong><p>Save all open files at once.</p><kbd>⌘S</kbd></div></div>`,
css:`.cl-tip-rich-wrap{position:relative;display:inline-block;font:400 14px/1.5 Inter,sans-serif}
.cl-tip-rich-wrap .trigger{padding:8px 16px;background:#1e2024;color:#F5F5F0;border:1px solid #333;border-radius:6px;cursor:pointer}
.cl-tip-rich{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%);width:200px;padding:12px;background:#1a1c1e;border:1px solid #333;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,.5);opacity:0;pointer-events:none;transition:opacity .2s;z-index:100}
.cl-tip-rich-wrap:hover .cl-tip-rich{opacity:1;pointer-events:auto}
.cl-tip-rich strong{display:block;color:#F5F5F0;font-size:13px;margin-bottom:4px}
.cl-tip-rich p{color:#888;margin:0 0 8px;font-size:12px}
.cl-tip-rich kbd{display:inline-block;padding:2px 6px;background:#151719;border:1px solid #333;border-radius:4px;font:600 11px "JetBrains Mono",monospace;color:#888}
@media (prefers-reduced-motion:reduce){.cl-tip-rich,.cl-tip-rich *,.cl-tip-rich::before,.cl-tip-rich::after,.cl-tip-rich *::before,.cl-tip-rich *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ LOADING SCREENS ============ */
R({c:'loading',n:'Full Page Loader',d:'Full-page loading overlay with centered spinner and text.',l:'Medium',s:'.cl-loader-page',
h:`<div class="cl-loader-page"><div class="spinner"></div><p>Loading…</p></div>`,
css:`.cl-loader-page{display:grid;place-items:center;min-height:300px;background:#151719;font:500 14px Inter,sans-serif;color:#888}
.cl-loader-page .spinner{width:40px;height:40px;border:3px solid #333;border-top-color:#B9F36B;border-radius:50%;animation:cl-spin .8s linear infinite;margin-bottom:12px}
@keyframes cl-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cl-loader-page .spinner{animation:none;border-color:#B9F36B}}`});

R({c:'loading',n:'Logo Pulse Loader',d:'Loading screen with pulsing brand logo animation.',l:'Easy',s:'.cl-loader-logo',
h:`<div class="cl-loader-logo"><div class="logo">CL</div><p>Loading your workspace…</p></div>`,
css:`.cl-loader-logo{display:grid;place-items:center;min-height:300px;background:#151719;font:500 14px Inter,sans-serif;color:#888}
.cl-loader-logo .logo{width:56px;height:56px;display:grid;place-items:center;background:#B9F36B;color:#151719;font:800 20px "Space Grotesk",sans-serif;border-radius:12px;margin-bottom:16px;animation:cl-pulse-logo 1.5s ease-in-out infinite}
@keyframes cl-pulse-logo{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(.92)}}
@media (prefers-reduced-motion:reduce){.cl-loader-logo .logo{animation:none}}`});

/* ============ SCROLL INDICATORS ============ */
R({c:'scroll',n:'Scroll Down Indicator',d:'Animated bouncing arrow at the bottom of a hero section indicating more content below.',l:'Easy',s:'.cl-scroll-down',
h:`<div class="cl-scroll-down"><span>↓</span></div>`,
css:`.cl-scroll-down{display:grid;place-items:center;padding:16px}
.cl-scroll-down span{display:grid;place-items:center;width:36px;height:36px;border:2px solid #333;border-radius:50%;color:#888;font-size:18px;animation:cl-bounce-down 1.5s ease-in-out infinite}
@keyframes cl-bounce-down{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){.cl-scroll-down span{animation:none}}`});

/* ============ MISCELLANEOUS ============ */
R({c:'hover',n:'Card Tilt Hover',d:'Card that tilts toward the cursor on hover with perspective transform.',l:'Advanced',s:'.cl-tilt-card',
h:`<div class="cl-tilt-card"><h3>Hover Me</h3><p>This card tilts toward your cursor.</p></div>`,
css:`.cl-tilt-card{width:260px;padding:32px;background:#1e2024;border:1px solid #222;border-radius:16px;font:400 14px/1.5 Inter,sans-serif;cursor:default;transition:transform .15s ease,box-shadow .15s;transform-style:preserve-3d;perspective:800px}
.cl-tilt-card:hover{box-shadow:0 20px 40px rgba(0,0,0,.3)}
.cl-tilt-card h3{margin:0 0 8px;color:#F5F5F0}.cl-tilt-card p{color:#888;margin:0}
@media (prefers-reduced-motion:reduce){.cl-tilt-card,.cl-tilt-card *,.cl-tilt-card::before,.cl-tilt-card::after,.cl-tilt-card *::before,.cl-tilt-card *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var c=document.querySelector('.cl-tilt-card');if(!c)return;c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();var x=((e.clientX-r.left)/r.width-.5)*12;var y=((e.clientY-r.top)/r.height-.5)*-12;c.style.transform='rotateY('+x+'deg) rotateX('+y+'deg)'});c.addEventListener('mouseleave',function(){c.style.transform=''})})()`});

R({c:'decor',n:'Gradient Mesh Background',d:'Abstract gradient mesh background using radial gradients.',l:'Easy',s:'.cl-mesh-bg',
h:`<div class="cl-mesh-bg"><h2 style="margin:0;color:#F5F5F0;font:700 24px 'Space Grotesk',sans-serif;text-align:center">Beautiful Gradient Mesh</h2></div>`,
css:`.cl-mesh-bg{padding:80px 24px;background:#151719;background-image:radial-gradient(at 30% 20%,rgba(185,243,107,.15) 0,transparent 50%),radial-gradient(at 80% 60%,rgba(167,139,250,.15) 0,transparent 50%),radial-gradient(at 50% 90%,rgba(59,130,246,.1) 0,transparent 50%);border-radius:16px}`});

R({c:'decor',n:'Dot Grid Pattern',d:'Subtle repeating dot grid pattern background.',l:'Easy',s:'.cl-dot-grid',
h:`<div class="cl-dot-grid" style="min-height:200px;border-radius:12px;display:grid;place-items:center"><p style="color:#888;font:400 14px Inter,sans-serif">Dot grid pattern background</p></div>`,
css:`.cl-dot-grid{background-color:#151719;background-image:radial-gradient(circle,#333 1px,transparent 1px);background-size:20px 20px}`});

R({c:'decor',n:'Noise Texture Overlay',d:'Subtle noise texture overlay for adding grain to sections.',l:'Easy',s:'.cl-noise',
h:`<div class="cl-noise" style="min-height:200px;border-radius:12px;display:grid;place-items:center;background:#1e2024"><h3 style="color:#F5F5F0;font:700 18px 'Space Grotesk',sans-serif;margin:0">Noise Texture</h3></div>`,
css:`.cl-noise{position:relative;overflow:hidden}
.cl-noise::after{content:"";position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E");pointer-events:none}`});
