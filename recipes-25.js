/* Codely — batch 5, file 3: Inputs, Textareas, Selects, Checkboxes, Date Pickers, OTP inputs, Password fields
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ TEXT INPUTS ============ */
R({c:'forms',n:'Segmented Select',d:'Horizontal segmented control acting as a select, like iOS segments.',l:'Medium',s:'.cl-segment',
h:`<div class="cl-segment" role="radiogroup" aria-label="View"><button type="button" class="active">Grid</button><button type="button">List</button><button type="button">Board</button></div>`,
css:`.cl-segment{display:inline-flex;background:#1e2024;border-radius:8px;padding:3px;font:500 13px/1 Inter,sans-serif}
.cl-segment button{padding:7px 16px;background:none;border:0;color:#888;border-radius:6px;cursor:pointer;transition:all .2s}
.cl-segment button:hover{color:#F5F5F0}
.cl-segment button.active{background:#B9F36B;color:#151719;font-weight:700}
@media (prefers-reduced-motion:reduce){.cl-segment,.cl-segment *,.cl-segment::before,.cl-segment::after,.cl-segment *::before,.cl-segment *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-segment');if(!w)return;w.addEventListener('click',function(e){if(e.target.tagName==='BUTTON'){w.querySelectorAll('button').forEach(function(b){b.classList.remove('active')});e.target.classList.add('active')}})})()`});

/* ============ CHECKBOXES ============ */
R({c:'forms',n:'Switch Checkbox',d:'Checkbox styled as a mini toggle switch.',l:'Easy',s:'.cl-check-switch',
h:`<label class="cl-check-switch"><input type="checkbox" checked><span class="sw"></span>Notifications</label>`,
css:`.cl-check-switch{display:inline-flex;align-items:center;gap:10px;cursor:pointer;font:400 14px/1 Inter,sans-serif;color:#F5F5F0;user-select:none}
.cl-check-switch input{display:none}
.cl-check-switch .sw{width:36px;height:20px;background:#333;border-radius:10px;position:relative;transition:background .2s}
.cl-check-switch .sw::after{content:"";position:absolute;top:2px;left:2px;width:16px;height:16px;background:#fff;border-radius:50%;transition:transform .2s}
.cl-check-switch input:checked+.sw{background:#B9F36B}
.cl-check-switch input:checked+.sw::after{transform:translateX(16px)}
@media (prefers-reduced-motion:reduce){.cl-check-switch,.cl-check-switch *,.cl-check-switch::before,.cl-check-switch::after,.cl-check-switch *::before,.cl-check-switch *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'forms',n:'Checkbox Card',d:'Full-card checkbox with icon and description, selectable by clicking anywhere.',l:'Medium',s:'.cl-check-card',
h:`<div class="cl-check-cards"><label class="cl-check-card"><input type="checkbox" checked><div class="inner"><span class="ico">🎨</span><strong>Design</strong><p>UI/UX and visual design</p></div></label><label class="cl-check-card"><input type="checkbox"><div class="inner"><span class="ico">💻</span><strong>Code</strong><p>Frontend and backend</p></div></label></div>`,
css:`.cl-check-cards{display:flex;gap:12px;flex-wrap:wrap;font:400 14px/1.5 Inter,sans-serif}
.cl-check-card{cursor:pointer}
.cl-check-card input{display:none}
.cl-check-card .inner{padding:16px;background:#1e2024;border:2px solid #333;border-radius:12px;min-width:140px;transition:all .2s}
.cl-check-card:hover .inner{border-color:#666}
.cl-check-card input:checked+.inner{border-color:#B9F36B;background:rgba(185,243,107,.05)}
.cl-check-card .ico{font-size:24px;display:block;margin-bottom:8px}
.cl-check-card strong{display:block;color:#F5F5F0;margin-bottom:4px}
.cl-check-card p{margin:0;color:#888;font-size:13px}
@media (prefers-reduced-motion:reduce){.cl-check-card,.cl-check-card *,.cl-check-card::before,.cl-check-card::after,.cl-check-card *::before,.cl-check-card *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ OTP INPUTS ============ */
R({c:'forms',n:'OTP Input Boxes',d:'Four separate digit boxes for OTP verification with auto-advance focus.',l:'Medium',s:'.cl-otp',
h:`<div class="cl-otp"><input type="text" maxlength="1" inputmode="numeric" aria-label="Digit 1"><input type="text" maxlength="1" inputmode="numeric" aria-label="Digit 2"><input type="text" maxlength="1" inputmode="numeric" aria-label="Digit 3"><input type="text" maxlength="1" inputmode="numeric" aria-label="Digit 4"></div>`,
css:`.cl-otp{display:flex;gap:10px;font:600 24px/1 "Space Grotesk",sans-serif}
.cl-otp input{width:52px;height:60px;text-align:center;background:#1e2024;border:2px solid #333;border-radius:10px;color:#F5F5F0;font:inherit;outline:none;transition:border-color .2s}
.cl-otp input:focus{border-color:#B9F36B;box-shadow:0 0 0 3px rgba(185,243,107,.15)}
@media (prefers-reduced-motion:reduce){.cl-otp,.cl-otp *,.cl-otp::before,.cl-otp::after,.cl-otp *::before,.cl-otp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-otp');if(!w)return;var inputs=w.querySelectorAll('input');inputs.forEach(function(inp,i){inp.addEventListener('input',function(){if(inp.value&&i<inputs.length-1)inputs[i+1].focus()});inp.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!inp.value&&i>0)inputs[i-1].focus()})})})()`});

R({c:'calendar',n:'Date Input Styled',d:'Custom-styled date input with consistent cross-browser appearance.',l:'Easy',s:'.cl-date',
h:`<div class="cl-date-wrap"><label for="cl-date1">Start Date</label><input type="date" id="cl-date1" class="cl-date"></div>`,
css:`.cl-date-wrap{font:400 14px/1.5 Inter,sans-serif}
.cl-date-wrap label{display:block;color:#888;font-size:13px;margin-bottom:6px}
.cl-date{padding:10px 14px;background:#1e2024;border:1px solid #333;border-radius:8px;color:#F5F5F0;font:400 14px Inter,sans-serif;outline:none;transition:border-color .2s}
.cl-date:focus{border-color:#B9F36B}
.cl-date::-webkit-calendar-picker-indicator{filter:invert(.6)}
@media (prefers-reduced-motion:reduce){.cl-date,.cl-date *,.cl-date::before,.cl-date::after,.cl-date *::before,.cl-date *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'avatars',n:'User Profile Card',d:'Compact user profile card with avatar, name, role, and stats.',l:'Easy',s:'.cl-profile',
h:`<div class="cl-profile"><div class="av">JD</div><h3>Jane Doe</h3><p class="role">Senior Designer</p><div class="stats"><div><strong>124</strong><small>Projects</small></div><div><strong>8.5k</strong><small>Followers</small></div><div><strong>52</strong><small>Awards</small></div></div><button type="button">Follow</button></div>`,
css:`.cl-profile{max-width:260px;padding:24px;background:#1e2024;border-radius:16px;text-align:center;font:400 14px/1.5 Inter,sans-serif}
.cl-profile .av{width:64px;height:64px;border-radius:50%;background:#A78BFA;color:#fff;display:grid;place-items:center;font:700 22px "Space Grotesk",sans-serif;margin:0 auto 12px}
.cl-profile h3{margin:0;color:#F5F5F0;font-size:18px}.cl-profile .role{color:#888;margin:4px 0 16px;font-size:13px}
.cl-profile .stats{display:flex;justify-content:center;gap:20px;padding:12px 0;border-top:1px solid #333;border-bottom:1px solid #333;margin-bottom:16px}
.cl-profile .stats strong{display:block;color:#F5F5F0;font-size:16px}.cl-profile .stats small{color:#888;font-size:11px}
.cl-profile button{width:100%;box-sizing:border-box;padding:10px;background:#B9F36B;color:#151719;font-weight:700;border:0;border-radius:8px;cursor:pointer;transition:background .2s}
.cl-profile button:hover{background:#a8e250}
@media (prefers-reduced-motion:reduce){.cl-profile,.cl-profile *,.cl-profile::before,.cl-profile::after,.cl-profile *::before,.cl-profile *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'avatars',n:'Horizontal Profile Card',d:'Wide profile card with avatar on the left and bio text on the right.',l:'Easy',s:'.cl-profile-h',
h:`<div class="cl-profile-h"><div class="av">AB</div><div class="info"><h3>Alex Brown</h3><p class="role">Full-Stack Developer</p><p class="bio">Building tools for creative developers. Open source enthusiast.</p></div></div>`,
css:`.cl-profile-h{display:flex;gap:16px;align-items:center;padding:20px;background:#1e2024;border-radius:12px;max-width:400px;font:400 14px/1.5 Inter,sans-serif}
.cl-profile-h .av{width:56px;height:56px;border-radius:50%;background:#B9F36B;color:#151719;display:grid;place-items:center;font:700 20px "Space Grotesk",sans-serif;flex-shrink:0}
.cl-profile-h h3{margin:0;color:#F5F5F0;font-size:16px}.cl-profile-h .role{color:#A78BFA;font-size:13px;margin:2px 0}
.cl-profile-h .bio{color:#888;font-size:13px;margin:4px 0 0}`});

/* ============ COMMENT BOXES ============ */
R({c:'empty',n:'No Results Empty State',d:'Illustration-free empty state for search results with action button.',l:'Easy',s:'.cl-empty-search',
h:`<div class="cl-empty-search"><div class="icon">🔍</div><h3>No results found</h3><p>Try different keywords or remove filters.</p><button type="button">Clear Filters</button></div>`,
css:`.cl-empty-search{text-align:center;padding:48px 24px;font:400 14px/1.5 Inter,sans-serif}
.cl-empty-search .icon{font-size:48px;margin-bottom:16px}
.cl-empty-search h3{margin:0 0 8px;color:#F5F5F0;font-size:18px}
.cl-empty-search p{color:#888;margin:0 0 20px}
.cl-empty-search button{padding:10px 20px;background:#1e2024;color:#F5F5F0;border:1px solid #333;border-radius:8px;font:500 14px Inter,sans-serif;cursor:pointer;transition:all .2s}
.cl-empty-search button:hover{border-color:#B9F36B;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-empty-search,.cl-empty-search *,.cl-empty-search::before,.cl-empty-search::after,.cl-empty-search *::before,.cl-empty-search *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'empty',n:'Empty Inbox',d:'Empty state for messaging or inbox views.',l:'Easy',s:'.cl-empty-inbox',
h:`<div class="cl-empty-inbox"><div class="icon">📬</div><h3>Your inbox is empty</h3><p>When you receive messages, they will appear here.</p></div>`,
css:`.cl-empty-inbox{text-align:center;padding:48px 24px;font:400 14px/1.5 Inter,sans-serif}
.cl-empty-inbox .icon{font-size:48px;margin-bottom:16px}
.cl-empty-inbox h3{margin:0 0 8px;color:#F5F5F0;font-size:18px}
.cl-empty-inbox p{color:#888;margin:0;max-width:280px;margin-inline:auto}`});

/* ============ ERROR PAGES ============ */
R({c:'errors',n:'404 Page',d:'Styled 404 error page with large number and return home button.',l:'Easy',s:'.cl-404',
h:`<div class="cl-404"><div class="num">404</div><h2>Page Not Found</h2><p>The page you are looking for does not exist or has been moved.</p><a href="#" class="btn">Go Home</a></div>`,
css:`.cl-404{text-align:center;padding:64px 24px;font:400 14px/1.5 Inter,sans-serif}
.cl-404 .num{font:900 100px/1 "Space Grotesk",sans-serif;background:linear-gradient(135deg,#B9F36B,#A78BFA);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
.cl-404 h2{margin:16px 0 8px;color:#F5F5F0;font-size:24px}
.cl-404 p{color:#888;margin:0 0 24px;max-width:360px;margin-inline:auto}
.cl-404 .btn{display:inline-block;padding:12px 24px;background:#B9F36B;color:#151719;font-weight:700;border-radius:8px;text-decoration:none;transition:background .2s}
.cl-404 .btn:hover{background:#a8e250}
@media (prefers-reduced-motion:reduce){.cl-404,.cl-404 *,.cl-404::before,.cl-404::after,.cl-404 *::before,.cl-404 *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'errors',n:'500 Server Error',d:'Server error page with warning icon and retry button.',l:'Easy',s:'.cl-500',
h:`<div class="cl-500"><div class="icon">⚠️</div><h2>Something went wrong</h2><p>We are having trouble loading this page. Please try again.</p><button type="button" class="btn">Retry</button></div>`,
css:`.cl-500{text-align:center;padding:64px 24px;font:400 14px/1.5 Inter,sans-serif}
.cl-500 .icon{font-size:56px;margin-bottom:16px}
.cl-500 h2{margin:0 0 8px;color:#F5F5F0;font-size:24px}
.cl-500 p{color:#888;margin:0 0 24px;max-width:360px;margin-inline:auto}
.cl-500 .btn{padding:12px 24px;background:#1e2024;color:#F5F5F0;font:600 14px Inter,sans-serif;border:1px solid #333;border-radius:8px;cursor:pointer;transition:all .2s}
.cl-500 .btn:hover{border-color:#B9F36B;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-500,.cl-500 *,.cl-500::before,.cl-500::after,.cl-500 *::before,.cl-500 *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ COOKIE BANNERS ============ */
R({c:'consent',n:'Bottom Cookie Banner',d:'GDPR-style cookie consent banner fixed at the bottom of the viewport.',l:'Medium',s:'.cl-cookie-bar',
h:`<div class="cl-cookie-bar"><p>We use cookies to improve your experience. <a href="#">Learn more</a></p><div class="actions"><button type="button" class="decline">Decline</button><button type="button" class="accept">Accept All</button></div></div>`,
css:`.cl-cookie-bar{position:fixed;bottom:0;left:0;right:0;display:flex;align-items:center;justify-content:space-between;gap:16px;padding:16px 24px;background:#1a1c1e;border-top:1px solid #222;font:400 14px/1.5 Inter,sans-serif;z-index:1000;flex-wrap:wrap}
.cl-cookie-bar p{color:#ccc;margin:0}.cl-cookie-bar a{color:#B9F36B}
.cl-cookie-bar .actions{display:flex;gap:8px}
.cl-cookie-bar .decline{padding:8px 16px;background:none;border:1px solid #333;border-radius:8px;color:#888;font:500 13px Inter,sans-serif;cursor:pointer}
.cl-cookie-bar .accept{padding:8px 16px;background:#B9F36B;border:0;border-radius:8px;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}`,
js:`(function(){var w=document.querySelector('.cl-cookie-bar');if(!w)return;w.querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){w.style.transform='translateY(100%)';setTimeout(function(){w.remove()},300)})})})()`});

/* ============ BACK-TO-TOP LINKS ============ */
R({c:'navigation',n:'Sticky Bottom Nav',d:'Mobile sticky bottom navigation bar with icons and active state.',l:'Medium',s:'.cl-nav-bottom',
h:`<nav class="cl-nav-bottom"><a href="#" class="active" aria-label="Home"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l9-9 9 9M5 10v10h14V10"/></svg><span>Home</span></a><a href="#" aria-label="Search"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg><span>Search</span></a><a href="#" aria-label="Add"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg><span>Add</span></a><a href="#" aria-label="Profile"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg><span>Profile</span></a></nav>`,
css:`.cl-nav-bottom{position:fixed;bottom:0;left:0;right:0;display:flex;justify-content:space-around;padding:8px 0 calc(8px + env(safe-area-inset-bottom));background:#151719;border-top:1px solid #222;font:500 10px/1 Inter,sans-serif;z-index:100}
.cl-nav-bottom a{display:flex;flex-direction:column;align-items:center;gap:4px;color:#666;text-decoration:none;padding:4px 12px;transition:color .2s}
.cl-nav-bottom a:hover,.cl-nav-bottom a.active{color:#B9F36B}
.cl-nav-bottom a.active svg{stroke:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-nav-bottom,.cl-nav-bottom *,.cl-nav-bottom::before,.cl-nav-bottom::after,.cl-nav-bottom *::before,.cl-nav-bottom *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'navigation',n:'Tab Bar',d:'Horizontal tab navigation with underline indicator on active tab.',l:'Easy',s:'.cl-tab-bar',
h:`<nav class="cl-tab-bar"><a href="#" class="active">Overview</a><a href="#">Features</a><a href="#">Pricing</a><a href="#">FAQ</a></nav>`,
css:`.cl-tab-bar{display:flex;flex-wrap:wrap;max-width:100%;min-width:0;border-bottom:1px solid #222;font:500 14px/1 Inter,sans-serif}
.cl-tab-bar a{padding:12px clamp(7px,3vw,20px);color:#888;text-decoration:none;border-bottom:2px solid transparent;margin-bottom:-1px;transition:all .2s}
.cl-tab-bar a:hover{color:#F5F5F0}
.cl-tab-bar a.active{color:#B9F36B;border-bottom-color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-tab-bar,.cl-tab-bar *,.cl-tab-bar::before,.cl-tab-bar::after,.cl-tab-bar *::before,.cl-tab-bar *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});
