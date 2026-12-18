/* Codely — batch 8: Layouts, Grids, Sections, Footers expanded, Navbars expanded, Headers, Sidebars expanded
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ LAYOUTS ============ */
R({c:'layouts',n:'Dashboard Layout',d:'Classic dashboard layout with sidebar, header, and main content area.',l:'Medium',s:'.cl-layout-dash',
h:`<div class="cl-layout-dash"><aside><div class="logo">CL</div><nav><a href="#" class="active">🏠 Home</a><a href="#">📊 Analytics</a><a href="#">⚙ Settings</a></nav></aside><main><header><h2>Dashboard</h2><span class="user">👤 Alice</span></header><div class="content"><p style="color:#888">Main content area</p></div></main></div>`,
css:`.cl-layout-dash{display:grid;grid-template-columns:220px 1fr;min-height:300px;background:#151719;border-radius:12px;overflow:hidden;font:400 14px/1.5 Inter,sans-serif}
.cl-layout-dash aside{background:#1a1c1e;border-right:1px solid #222;padding:20px 0}
.cl-layout-dash .logo{padding:0 20px 20px;font:800 20px "Space Grotesk",sans-serif;color:#B9F36B}
.cl-layout-dash nav a{display:block;padding:10px 20px;color:#888;text-decoration:none;transition:all .15s}
.cl-layout-dash nav a:hover{color:#ccc;background:#1e2024}
.cl-layout-dash nav .active{color:#B9F36B;background:rgba(185,243,107,.05);border-right:2px solid #B9F36B}
.cl-layout-dash main{display:flex;flex-direction:column}
.cl-layout-dash header{display:flex;justify-content:space-between;align-items:center;padding:16px 24px;border-bottom:1px solid #222}
.cl-layout-dash h2{margin:0;color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif}
.cl-layout-dash .user{color:#888;font-size:13px}
.cl-layout-dash .content{flex:1;padding:24px}
@media (prefers-reduced-motion:reduce){.cl-layout-dash,.cl-layout-dash *,.cl-layout-dash::before,.cl-layout-dash::after,.cl-layout-dash *::before,.cl-layout-dash *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'layouts',n:'Holy Grail Layout',d:'Classic three-column layout with header and footer.',l:'Medium',s:'.cl-layout-holy',
h:`<div class="cl-layout-holy"><header>Header</header><div class="body"><aside class="left">Sidebar</aside><main>Main Content</main><aside class="right">Widgets</aside></div><footer>Footer</footer></div>`,
css:`.cl-layout-holy{min-height:300px;display:flex;flex-direction:column;background:#151719;border-radius:12px;overflow:hidden;font:500 13px Inter,sans-serif;color:#888}
.cl-layout-holy header,.cl-layout-holy footer{padding:12px 20px;background:#1a1c1e;border-bottom:1px solid #222;text-align:center}
.cl-layout-holy footer{border-top:1px solid #222;border-bottom:0;margin-top:auto}
.cl-layout-holy .body{display:flex;flex:1}
.cl-layout-holy main{flex:1;padding:20px}
.cl-layout-holy aside{width:160px;padding:20px;background:#1a1c1e}
.cl-layout-holy .left{border-right:1px solid #222}
.cl-layout-holy .right{border-left:1px solid #222}`});

R({c:'layouts',n:'Card Grid',d:'Responsive card grid that adapts from 1 to 3 columns.',l:'Easy',s:'.cl-grid-cards',
h:`<div class="cl-grid-cards"><div class="card"><h3>Card 1</h3><p>Description text here.</p></div><div class="card"><h3>Card 2</h3><p>Description text here.</p></div><div class="card"><h3>Card 3</h3><p>Description text here.</p></div><div class="card"><h3>Card 4</h3><p>Description text here.</p></div><div class="card"><h3>Card 5</h3><p>Description text here.</p></div><div class="card"><h3>Card 6</h3><p>Description text here.</p></div></div>`,
css:`.cl-grid-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px;font:400 14px/1.5 Inter,sans-serif}
.cl-grid-cards .card{padding:20px;background:#1e2024;border:1px solid #222;border-radius:12px;transition:border-color .2s}
.cl-grid-cards .card:hover{border-color:#333}
.cl-grid-cards h3{margin:0 0 6px;color:#F5F5F0;font:700 15px "Space Grotesk",sans-serif}
.cl-grid-cards p{color:#888;margin:0;font-size:13px}
@media (prefers-reduced-motion:reduce){.cl-grid-cards,.cl-grid-cards *,.cl-grid-cards::before,.cl-grid-cards::after,.cl-grid-cards *::before,.cl-grid-cards *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'layouts',n:'Masonry Grid',d:'CSS-only masonry-style grid layout with varying heights.',l:'Medium',s:'.cl-grid-masonry',
h:`<div class="cl-grid-masonry"><div class="item" style="height:120px">1</div><div class="item" style="height:180px">2</div><div class="item" style="height:100px">3</div><div class="item" style="height:160px">4</div><div class="item" style="height:140px">5</div><div class="item" style="height:200px">6</div></div>`,
css:`.cl-grid-masonry{columns:3;column-gap:12px;font:700 20px "Space Grotesk",sans-serif}
.cl-grid-masonry .item{break-inside:avoid;margin-bottom:12px;background:#1e2024;border:1px solid #222;border-radius:10px;display:grid;place-items:center;color:#444}`});

/* ============ NAVBARS (expanded) ============ */
R({c:'navigation',n:'Centered Navbar',d:'Navbar with logo centered and links on both sides.',l:'Medium',s:'.cl-nav-center',
h:`<nav class="cl-nav-center"><div class="left"><a href="#">Features</a><a href="#">Pricing</a></div><strong>CL</strong><div class="right"><a href="#">Blog</a><a href="#">Sign In</a></div></nav>`,
css:`.cl-nav-center{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:14px 24px;background:#1e2024;border-bottom:1px solid #222;font:500 14px Inter,sans-serif}
.cl-nav-center .left{display:flex;gap:20px}
.cl-nav-center .right{display:flex;gap:20px;justify-content:flex-end}
.cl-nav-center a{color:#888;text-decoration:none;transition:color .15s}.cl-nav-center a:hover{color:#F5F5F0}
.cl-nav-center strong{font:800 22px "Space Grotesk",sans-serif;color:#B9F36B;text-align:center}
@media (prefers-reduced-motion:reduce){.cl-nav-center,.cl-nav-center *,.cl-nav-center::before,.cl-nav-center::after,.cl-nav-center *::before,.cl-nav-center *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'heroes',n:'Minimal Hero',d:'Clean hero with large heading, subtext, and two CTAs.',l:'Easy',s:'.cl-hero-minimal',
h:`<section class="cl-hero-minimal"><h1>Build beautiful interfaces</h1><p>A complete UI library with 1000+ components for modern web development.</p><div class="ctas"><button type="button" class="pri">Get Started</button><button type="button" class="sec">View Docs →</button></div></section>`,
css:`.cl-hero-minimal{text-align:center;padding:80px 24px;max-width:640px;margin:0 auto;font:400 16px/1.6 Inter,sans-serif}
.cl-hero-minimal h1{font:800 48px/1.1 "Space Grotesk",sans-serif;color:#F5F5F0;margin:0 0 16px}
.cl-hero-minimal p{color:#888;margin:0 0 28px;font-size:18px}
.cl-hero-minimal .ctas{display:flex;gap:12px;justify-content:center}
.cl-hero-minimal .pri{padding:12px 28px;background:#B9F36B;color:#151719;border:0;border-radius:10px;font:700 15px Inter,sans-serif;cursor:pointer}
.cl-hero-minimal .sec{padding:12px 28px;background:0;color:#ccc;border:1px solid #444;border-radius:10px;font:600 15px Inter,sans-serif;cursor:pointer}
@media (max-width:319px){:where(body) .cl-hero-minimal{padding:48px 8px}.cl-hero-minimal h1{font-size:34px}.cl-hero-minimal .ctas{flex-wrap:wrap}}`});

R({c:'navigation',n:'Collapsible Sidebar',d:'Sidebar that collapses to icon-only mode.',l:'Medium',s:'.cl-sidebar-collapse',
h:`<aside class="cl-sidebar-collapse"><div class="logo">CL</div><nav><a href="#" class="active" title="Dashboard"><span class="ico">📊</span><span class="txt">Dashboard</span></a><a href="#" title="Projects"><span class="ico">📁</span><span class="txt">Projects</span></a><a href="#" title="Messages"><span class="ico">💬</span><span class="txt">Messages</span></a><a href="#" title="Settings"><span class="ico">⚙</span><span class="txt">Settings</span></a></nav></aside>`,
css:`.cl-sidebar-collapse{width:220px;min-height:350px;background:#1a1c1e;border-right:1px solid #222;padding:16px 0;transition:width .3s;font:400 14px Inter,sans-serif}
.cl-sidebar-collapse .logo{padding:0 16px 16px;font:800 18px "Space Grotesk",sans-serif;color:#B9F36B}
.cl-sidebar-collapse a{display:flex;align-items:center;gap:10px;padding:10px 16px;color:#888;text-decoration:none;transition:all .15s}
.cl-sidebar-collapse a:hover{color:#ccc;background:#1e2024}
.cl-sidebar-collapse .active{color:#B9F36B;background:rgba(185,243,107,.05)}
.cl-sidebar-collapse .ico{font-size:18px;flex-shrink:0}
@media (prefers-reduced-motion:reduce){.cl-sidebar-collapse,.cl-sidebar-collapse *,.cl-sidebar-collapse::before,.cl-sidebar-collapse::after,.cl-sidebar-collapse *::before,.cl-sidebar-collapse *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'scroll',n:'Infinite Scroll Trigger',d:'Bottom of list scroll trigger with loading indicator.',l:'Easy',s:'.cl-scroll-trigger',
h:`<div class="cl-scroll-trigger"><div class="item">Item 1</div><div class="item">Item 2</div><div class="item">Item 3</div><div class="loading"><span class="spin"></span> Loading more…</div></div>`,
css:`.cl-scroll-trigger{max-height:200px;overflow-y:auto;font:400 14px/1.5 Inter,sans-serif}
.cl-scroll-trigger .item{padding:12px 16px;border-bottom:1px solid #1e2024;color:#ccc}
.cl-scroll-trigger .loading{padding:16px;text-align:center;color:#8E8E8E;display:flex;align-items:center;justify-content:center;gap:8px}
.cl-scroll-trigger .spin{width:16px;height:16px;border:2px solid #333;border-top-color:#B9F36B;border-radius:50%;display:inline-block;animation:cl-sp .6s linear infinite}
@keyframes cl-sp{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cl-scroll-trigger,.cl-scroll-trigger *,.cl-scroll-trigger::before,.cl-scroll-trigger::after,.cl-scroll-trigger *::before,.cl-scroll-trigger *::after{animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}}`});

/* ============ ASPECT RATIOS ============ */
R({c:'entrance',n:'Fade In Up',d:'Element fades in and slides up on load.',l:'Easy',s:'.cl-fade-up',
h:`<div class="cl-fade-up"><h3>Fade In Up</h3><p>This content animates in from below.</p></div>`,
css:`.cl-fade-up{padding:20px;background:#1e2024;border-radius:12px;font:400 14px/1.5 Inter,sans-serif;animation:cl-fadeUp .6s ease both}
.cl-fade-up h3{margin:0 0 6px;color:#F5F5F0;font:700 16px "Space Grotesk",sans-serif}
.cl-fade-up p{color:#888;margin:0}
@keyframes cl-fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@media (prefers-reduced-motion:reduce){.cl-fade-up{animation:none}}`});

R({c:'entrance',n:'Scale In',d:'Element scales up from zero to full size.',l:'Easy',s:'.cl-scale-in',
h:`<div class="cl-scale-in" style="width:120px;height:120px;background:#1e2024;border-radius:16px;display:grid;place-items:center"><span style="font-size:40px">🎉</span></div>`,
css:`.cl-scale-in{animation:cl-scaleIn .4s cubic-bezier(.34,1.56,.64,1) both}
@keyframes cl-scaleIn{from{transform:scale(0);opacity:0}to{transform:scale(1);opacity:1}}
@media (prefers-reduced-motion:reduce){.cl-scale-in{animation:none}}`});

R({c:'entrance',n:'Typewriter Effect',d:'Text appears letter by letter like typing.',l:'Medium',s:'.cl-typewriter',
h:`<div class="cl-typewriter"><span>Build. Ship. Scale.</span></div>`,
css:`.cl-typewriter{font:700 24px "JetBrains Mono",monospace;color:#B9F36B;overflow:hidden;white-space:nowrap;width:fit-content}
.cl-typewriter span{display:inline-block;overflow:hidden;border-right:2px solid #B9F36B;white-space:nowrap;animation:cl-type 2s steps(18) 1s both,cl-blink .6s step-end infinite}
@keyframes cl-type{from{width:0}to{width:100%}}
@keyframes cl-blink{50%{border-color:transparent}}
@media (prefers-reduced-motion:reduce){.cl-typewriter span{animation:none;width:auto}}`});

R({c:'entrance',n:'Shimmer Effect',d:'Loading shimmer/skeleton animation effect.',l:'Easy',s:'.cl-shimmer',
h:`<div class="cl-shimmer" style="width:300px;height:16px;border-radius:8px"></div>`,
css:`.cl-shimmer{background:linear-gradient(90deg,#1e2024 25%,#2a2d31 50%,#1e2024 75%);background-size:200% 100%;animation:cl-shimmer 1.5s linear infinite}
@keyframes cl-shimmer{from{background-position:200% 0}to{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.cl-shimmer{animation:none;background:#1e2024}}`});

/* ============ MISC EXTRAS 2 ============ */
R({c:'badges',n:'Technology Tags',d:'Technology/framework tags with custom colors.',l:'Easy',s:'.cl-tech-tag',
h:`<span class="cl-tech-tag" style="--c:#61dafb">React</span>
<span class="cl-tech-tag" style="--c:#42b883">Vue</span>
<span class="cl-tech-tag" style="--c:#ff3e00">Svelte</span>
<span class="cl-tech-tag" style="--c:#3178c6">TypeScript</span>`,
css:`.cl-tech-tag{display:inline-block;padding:4px 12px;background:color-mix(in srgb,var(--c) 15%,transparent);color:var(--c);border-radius:6px;font:600 12px Inter,sans-serif;margin:2px}`});

R({c:'social',n:'Social Share Bar',d:'Horizontal social media share buttons.',l:'Easy',s:'.cl-social-share',
h:`<div class="cl-social-share"><button type="button" class="tw">𝕏 Tweet</button><button type="button" class="fb">f Share</button><button type="button" class="ln">in Share</button><button type="button" class="cp">🔗 Copy</button></div>`,
css:`.cl-social-share{display:flex;gap:8px;font:600 12px Inter,sans-serif}
.cl-social-share button{padding:8px 14px;border:0;border-radius:6px;cursor:pointer;transition:opacity .15s}
.cl-social-share button:hover{opacity:.85}
.cl-social-share .tw{background:#1a1a2e;color:#ccc}
.cl-social-share .fb{background:#1877f2;color:#fff}
.cl-social-share .ln{background:#0a66c2;color:#fff}
.cl-social-share .cp{background:#1e2024;color:#888;border:1px solid #333}
@media (prefers-reduced-motion:reduce){.cl-social-share,.cl-social-share *,.cl-social-share::before,.cl-social-share::after,.cl-social-share *::before,.cl-social-share *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'social',n:'Social Links',d:'Social media icon links with hover color effects.',l:'Easy',s:'.cl-social-links',
h:`<div class="cl-social-links"><a href="#" title="Twitter">𝕏</a><a href="#" title="GitHub">GH</a><a href="#" title="Discord">DC</a><a href="#" title="YouTube">YT</a></div>`,
css:`.cl-social-links{display:flex;gap:12px}
.cl-social-links a{width:36px;height:36px;display:grid;place-items:center;background:#1e2024;border:1px solid #333;border-radius:8px;color:#888;text-decoration:none;font:700 12px Inter,sans-serif;transition:all .15s}
.cl-social-links a:hover{border-color:#B9F36B;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-social-links,.cl-social-links *,.cl-social-links::before,.cl-social-links::after,.cl-social-links *::before,.cl-social-links *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});
