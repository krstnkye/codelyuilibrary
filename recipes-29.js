/* Codely — batch 7: Buttons expanded, Inputs expanded, Toggles, Chips expanded, Badges expanded,
   Spinners expanded, Toasts, Snackbars, Popovers expanded, Drawers expanded
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ BUTTONS ============ */
R({c:'buttons',n:'Icon Button',d:'Circular icon-only button with hover background.',l:'Easy',s:'.cl-btn-icon',
h:`<button type="button" class="cl-btn-icon" aria-label="Settings">⚙</button>`,
css:`.cl-btn-icon{width:40px;height:40px;display:grid;place-items:center;background:0;border:1px solid #333;border-radius:50%;color:#888;font-size:18px;cursor:pointer;transition:all .15s}
.cl-btn-icon:hover{background:#1e2024;border-color:#666;color:#F5F5F0}
@media (prefers-reduced-motion:reduce){.cl-btn-icon,.cl-btn-icon *,.cl-btn-icon::before,.cl-btn-icon::after,.cl-btn-icon *::before,.cl-btn-icon *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'Loading Button',d:'Button with inline spinner indicating loading state.',l:'Medium',s:'.cl-btn-loading',
h:`<button type="button" class="cl-btn-loading" disabled><span class="spin"></span>Processing…</button>`,
css:`.cl-btn-loading{display:inline-flex;align-items:center;gap:8px;padding:10px 24px;background:#B9F36B;color:#151719;border:0;border-radius:8px;font:600 14px Inter,sans-serif;cursor:not-allowed;opacity:.85}
.cl-btn-loading .spin{width:16px;height:16px;border:2px solid rgba(21,23,25,.2);border-top-color:#151719;border-radius:50%;animation:cl-spin2 .6s linear infinite}
@keyframes cl-spin2{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cl-btn-loading,.cl-btn-loading *,.cl-btn-loading::before,.cl-btn-loading::after,.cl-btn-loading *::before,.cl-btn-loading *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'Split Button',d:'Button with separate dropdown trigger for additional actions.',l:'Medium',s:'.cl-btn-split',
h:`<div class="cl-btn-split"><button type="button" class="main">Save</button><button type="button" class="drop">▾</button></div>`,
css:`.cl-btn-split{display:inline-flex;border-radius:8px;overflow:hidden;font:600 14px Inter,sans-serif}
.cl-btn-split .main{padding:10px 20px;background:#B9F36B;color:#151719;border:0;cursor:pointer}
.cl-btn-split .drop{padding:10px 12px;background:#a8e35e;color:#151719;border:0;border-left:1px solid rgba(21,23,25,.15);cursor:pointer}
.cl-btn-split .drop:hover{background:#97d24d}`});

R({c:'buttons',n:'Gradient Button',d:'Button with animated gradient background on hover.',l:'Easy',s:'.cl-btn-gradient',
h:`<button type="button" class="cl-btn-gradient">Explore Now</button>`,
css:`.cl-btn-gradient{padding:12px 28px;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;border:0;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer;background-size:200% 200%;transition:background-position .4s}
.cl-btn-gradient:hover{background-position:100% 100%}
@media (prefers-reduced-motion:reduce){.cl-btn-gradient,.cl-btn-gradient *,.cl-btn-gradient::before,.cl-btn-gradient::after,.cl-btn-gradient *::before,.cl-btn-gradient *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'Outline Button',d:'Ghost button with colored border and transparent fill.',l:'Easy',s:'.cl-btn-outline',
h:`<button type="button" class="cl-btn-outline">Learn More</button>`,
css:`.cl-btn-outline{padding:10px 24px;background:0;border:2px solid #B9F36B;border-radius:8px;color:#B9F36B;font:600 14px Inter,sans-serif;cursor:pointer;transition:all .2s}
.cl-btn-outline:hover{background:#B9F36B;color:#151719}
@media (prefers-reduced-motion:reduce){.cl-btn-outline,.cl-btn-outline *,.cl-btn-outline::before,.cl-btn-outline::after,.cl-btn-outline *::before,.cl-btn-outline *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'Soft Button',d:'Button with subtle tinted background and matching text color.',l:'Easy',s:'.cl-btn-soft',
h:`<button type="button" class="cl-btn-soft lime">Approve</button>
<button type="button" class="cl-btn-soft violet">Review</button>
<button type="button" class="cl-btn-soft red">Reject</button>`,
css:`.cl-btn-soft{padding:8px 18px;border:0;border-radius:8px;font:600 13px Inter,sans-serif;cursor:pointer;transition:opacity .2s}
.cl-btn-soft:hover{opacity:.85}
.cl-btn-soft.lime{background:rgba(185,243,107,.15);color:#B9F36B}
.cl-btn-soft.violet{background:rgba(167,139,250,.15);color:#A78BFA}
.cl-btn-soft.red{background:rgba(239,68,68,.15);color:#ef4444}
@media (prefers-reduced-motion:reduce){.cl-btn-soft,.cl-btn-soft *,.cl-btn-soft::before,.cl-btn-soft::after,.cl-btn-soft *::before,.cl-btn-soft *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'Button Group',d:'Connected group of buttons sharing borders.',l:'Easy',s:'.cl-btn-group',
h:`<div class="cl-btn-group"><button type="button" class="active">Day</button><button type="button">Week</button><button type="button">Month</button><button type="button">Year</button></div>`,
css:`.cl-btn-group{display:inline-flex;border:1px solid #333;border-radius:8px;overflow:hidden;font:500 13px Inter,sans-serif}
.cl-btn-group button{padding:8px 16px;background:#1e2024;border:0;border-right:1px solid #333;color:#888;cursor:pointer;transition:all .15s}
.cl-btn-group button:last-child{border-right:0}
.cl-btn-group button:hover{background:#2a2d31;color:#ccc}
.cl-btn-group .active{background:#B9F36B;color:#151719}
@media (prefers-reduced-motion:reduce){.cl-btn-group,.cl-btn-group *,.cl-btn-group::before,.cl-btn-group::after,.cl-btn-group *::before,.cl-btn-group *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'FAB Button',d:'Floating action button with shadow and scale hover.',l:'Easy',s:'.cl-fab',
h:`<button type="button" class="cl-fab">+</button>`,
css:`.cl-fab{width:56px;height:56px;display:grid;place-items:center;background:#B9F36B;color:#151719;border:0;border-radius:50%;font:700 24px "Space Grotesk",sans-serif;cursor:pointer;box-shadow:0 4px 16px rgba(185,243,107,.3);transition:transform .2s,box-shadow .2s}
.cl-fab:hover{transform:scale(1.08);box-shadow:0 6px 24px rgba(185,243,107,.4)}
@media (prefers-reduced-motion:reduce){.cl-fab,.cl-fab *,.cl-fab::before,.cl-fab::after,.cl-fab *::before,.cl-fab *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ INPUTS (expanded) ============ */
R({c:'alerts',n:'Error Toast',d:'Error toast notification with retry option.',l:'Easy',s:'.cl-toast-error',
h:`<div class="cl-toast-error"><span class="icon">✕</span><div><p>Upload failed</p><button type="button" class="retry">Retry</button></div></div>`,
css:`.cl-toast-error{display:flex;align-items:flex-start;gap:10px;padding:12px 16px;background:#1e2024;border:1px solid rgba(239,68,68,.3);border-left:3px solid #ef4444;border-radius:8px;font:400 14px Inter,sans-serif;max-width:360px;box-shadow:0 8px 24px rgba(0,0,0,.3)}
.cl-toast-error .icon{color:#ef4444;font-size:16px;margin-top:2px}
.cl-toast-error p{margin:0;color:#ccc}
.cl-toast-error .retry{margin-top:6px;padding:4px 12px;background:rgba(239,68,68,.15);border:1px solid rgba(239,68,68,.3);border-radius:5px;color:#ef4444;font:600 12px Inter,sans-serif;cursor:pointer}`});

R({c:'alerts',n:'Info Toast',d:'Information toast with neutral styling.',l:'Easy',s:'.cl-toast-info',
h:`<div class="cl-toast-info"><span class="icon">ℹ</span><p>New version available. Refresh to update.</p></div>`,
css:`.cl-toast-info{display:flex;align-items:center;gap:10px;padding:12px 16px;background:#1e2024;border:1px solid rgba(59,130,246,.3);border-left:3px solid #3b82f6;border-radius:8px;font:400 14px Inter,sans-serif;max-width:360px;box-shadow:0 8px 24px rgba(0,0,0,.3)}
.cl-toast-info .icon{color:#60a5fa;font-size:16px}
.cl-toast-info p{margin:0;color:#ccc}`});

R({c:'alerts',n:'Stacked Toasts',d:'Multiple toasts stacked vertically with offset.',l:'Medium',s:'.cl-toast-stack',
h:`<div class="cl-toast-stack"><div class="toast">✓ Changes saved</div><div class="toast">📧 Email sent to alice@example.com</div><div class="toast fade">🔔 Reminder set for tomorrow</div></div>`,
css:`.cl-toast-stack{display:flex;flex-direction:column;gap:8px;align-items:flex-end;font:500 13px Inter,sans-serif}
.cl-toast-stack .toast{padding:10px 16px;background:#1e2024;border:1px solid #333;border-radius:8px;color:#ccc;box-shadow:0 4px 12px rgba(0,0,0,.3)}
.cl-toast-stack .fade{opacity:.5}`});

/* ============ SPINNERS (expanded) ============ */
R({c:'toggles',n:'Switch with Label',d:'Toggle switch with on/off label text.',l:'Easy',s:'.cl-switch-label',
h:`<div class="cl-switch-label"><span class="off">Off</span><label class="cl-sw"><input type="checkbox"><span class="track"><span class="thumb"></span></span></label><span class="on">On</span></div>`,
css:`.cl-switch-label{display:inline-flex;align-items:center;gap:8px;font:500 13px Inter,sans-serif}
.cl-switch-label .off{color:#9A9A9A}.cl-switch-label .on{color:#8E8E8E}
.cl-sw{display:inline-block;cursor:pointer}.cl-sw input{display:none}
.cl-sw .track{display:block;width:40px;height:22px;background:#333;border-radius:11px;position:relative;transition:background .2s}
.cl-sw .thumb{position:absolute;top:2px;left:2px;width:18px;height:18px;background:#fff;border-radius:50%;transition:left .2s}
.cl-sw input:checked+.track{background:#B9F36B}
.cl-sw input:checked+.track .thumb{left:20px}
@media (prefers-reduced-motion:reduce){.cl-switch-label,.cl-switch-label *,.cl-switch-label::before,.cl-switch-label::after,.cl-switch-label *::before,.cl-switch-label *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ CHIPS (expanded) ============ */
R({c:'badges',n:'Filter Chip',d:'Selectable chip for filtering with active state.',l:'Easy',s:'.cl-chip-filter',
h:`<div class="cl-chip-filters"><button type="button" class="cl-chip-filter active">All</button><button type="button" class="cl-chip-filter">Design</button><button type="button" class="cl-chip-filter">Code</button><button type="button" class="cl-chip-filter">Docs</button></div>`,
css:`.cl-chip-filters{display:flex;gap:6px;font:500 13px Inter,sans-serif}
.cl-chip-filter{padding:6px 16px;background:#1e2024;border:1px solid #333;border-radius:999px;color:#888;cursor:pointer;transition:all .15s}
.cl-chip-filter:hover{border-color:#666;color:#ccc}
.cl-chip-filter.active{background:rgba(185,243,107,.15);border-color:#B9F36B;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-chip-filter,.cl-chip-filter *,.cl-chip-filter::before,.cl-chip-filter::after,.cl-chip-filter *::before,.cl-chip-filter *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'badges',n:'Removable Chip',d:'Chip with close button for selected items.',l:'Easy',s:'.cl-chip-remove',
h:`<span class="cl-chip-remove">React <button type="button">✕</button></span>
<span class="cl-chip-remove">TypeScript <button type="button">✕</button></span>`,
css:`.cl-chip-remove{display:inline-flex;align-items:center;gap:6px;padding:5px 10px;background:#1e2024;border:1px solid #333;border-radius:999px;color:#ccc;font:500 12px Inter,sans-serif}
.cl-chip-remove button{background:0;border:0;color:#888;font-size:12px;cursor:pointer;padding:0;line-height:1}
.cl-chip-remove button:hover{color:#ef4444}`});

R({c:'badges',n:'Status Chip',d:'Color-coded status chips for different states.',l:'Easy',s:'.cl-chip-status',
h:`<span class="cl-chip-status green"><span class="dot"></span>Active</span>
<span class="cl-chip-status yellow"><span class="dot"></span>Pending</span>
<span class="cl-chip-status red"><span class="dot"></span>Offline</span>`,
css:`.cl-chip-status{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;font:600 12px Inter,sans-serif}
.cl-chip-status .dot{width:6px;height:6px;border-radius:50%}
.cl-chip-status.green{background:rgba(34,197,94,.1);color:#22c55e}.cl-chip-status.green .dot{background:#22c55e}
.cl-chip-status.yellow{background:rgba(234,179,8,.1);color:#eab308}.cl-chip-status.yellow .dot{background:#eab308}
.cl-chip-status.red{background:rgba(239,68,68,.1);color:#ef4444}.cl-chip-status.red .dot{background:#ef4444}`});

/* ============ DRAWERS (expanded) ============ */
R({c:'countdown',n:'Countdown Timer',d:'Countdown timer with days, hours, minutes, seconds boxes.',l:'Easy',s:'.cl-countdown',
h:`<div class="cl-countdown"><div class="unit"><strong>12</strong><span>Days</span></div><div class="sep">:</div><div class="unit"><strong>08</strong><span>Hours</span></div><div class="sep">:</div><div class="unit"><strong>45</strong><span>Min</span></div><div class="sep">:</div><div class="unit"><strong>30</strong><span>Sec</span></div></div>`,
css:`.cl-countdown{display:flex;align-items:center;gap:4px;font:400 12px Inter,sans-serif}
.cl-countdown .unit{padding:12px 16px;background:#1e2024;border:1px solid #222;border-radius:10px;text-align:center;min-width:60px}
.cl-countdown strong{display:block;font:800 28px "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-countdown span{color:#888;text-transform:uppercase;font-size:10px;letter-spacing:.5px}
.cl-countdown .sep{color:#666;font:800 24px "Space Grotesk",sans-serif}
@media(max-width:480px){.cl-countdown{max-width:100%}.cl-countdown,.cl-countdown *{box-sizing:border-box}}
@media (max-width:319px){.cl-countdown .unit{min-width:0;padding:10px 6px}.cl-countdown strong{font-size:22px}.cl-countdown .sep{font-size:18px}}`});

R({c:'cards',n:'Weather Card',d:'Current weather display with temperature and conditions.',l:'Easy',s:'.cl-weather',
h:`<div class="cl-weather"><div class="main"><span class="icon">☀️</span><div><strong>28°C</strong><span>Sunny</span></div></div><div class="details"><div><span>💧</span> 45%</div><div><span>💨</span> 12 km/h</div><div><span>👁</span> 10 km</div></div></div>`,
css:`.cl-weather{max-width:280px;padding:20px;background:#1e2024;border:1px solid #222;border-radius:14px;font:400 14px/1.5 Inter,sans-serif}
.cl-weather .main{display:flex;align-items:center;gap:14px;margin-bottom:16px}
.cl-weather .icon{font-size:40px}
.cl-weather strong{display:block;font:800 32px "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-weather .main span{color:#888;font-size:13px}
.cl-weather .details{display:flex;gap:16px;padding-top:12px;border-top:1px solid #222;color:#888;font-size:13px}`});

R({c:'navigation',n:'Language Selector',d:'Dropdown language picker with flag indicators.',l:'Easy',s:'.cl-lang-sel',
h:`<div class="cl-lang-sel"><button type="button" class="trigger">🌐 English ▾</button><div class="dropdown"><div class="opt active">🇺🇸 English</div><div class="opt">🇪🇸 Español</div><div class="opt">🇫🇷 Français</div><div class="opt">🇩🇪 Deutsch</div><div class="opt">🇯🇵 日本語</div></div></div>`,
css:`.cl-lang-sel{position:relative;display:inline-block;font:500 13px Inter,sans-serif}
.cl-lang-sel .trigger{padding:8px 14px;background:#1e2024;border:1px solid #333;border-radius:8px;color:#ccc;cursor:pointer}
.cl-lang-sel .dropdown{position:absolute;top:calc(100% + 4px);left:0;width:180px;background:#1e2024;border:1px solid #333;border-radius:10px;padding:4px;box-shadow:0 8px 24px rgba(0,0,0,.4);z-index:10}
.cl-lang-sel .opt{padding:8px 12px;border-radius:6px;color:#ccc;cursor:pointer;transition:background .1s}
.cl-lang-sel .opt:hover{background:#2a2d31}
.cl-lang-sel .opt.active{color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-lang-sel,.cl-lang-sel *,.cl-lang-sel::before,.cl-lang-sel::after,.cl-lang-sel *::before,.cl-lang-sel *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'pricing',n:'Pricing Toggle',d:'Monthly/yearly toggle for pricing pages.',l:'Easy',s:'.cl-price-toggle',
h:`<div class="cl-price-toggle"><span class="active">Monthly</span><label class="sw"><input type="checkbox"><span class="track"><span class="thumb"></span></span></label><span>Yearly <em>Save 20%</em></span></div>`,
css:`.cl-price-toggle{display:flex;align-items:center;gap:10px;font:500 14px Inter,sans-serif;color:#888}
.cl-price-toggle .active{color:#F5F5F0}
.cl-price-toggle em{color:#B9F36B;font-style:normal;font-size:12px;font-weight:600}
.cl-price-toggle .sw{cursor:pointer}.cl-price-toggle .sw input{display:none}
.cl-price-toggle .track{display:block;width:44px;height:24px;background:#333;border-radius:12px;position:relative;transition:background .2s}
.cl-price-toggle .thumb{position:absolute;top:2px;left:2px;width:20px;height:20px;background:#fff;border-radius:50%;transition:left .2s}
.cl-price-toggle .sw input:checked+.track{background:#B9F36B}
.cl-price-toggle .sw input:checked+.track .thumb{left:22px}
@media (prefers-reduced-motion:reduce){.cl-price-toggle,.cl-price-toggle *,.cl-price-toggle::before,.cl-price-toggle::after,.cl-price-toggle *::before,.cl-price-toggle *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});
