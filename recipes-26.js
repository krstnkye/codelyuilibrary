/* Codely — batch 5, file 4: Navbars, Headers, CTAs, Banners, Pricing cards, Team cards, Blog cards
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ NAVBARS ============ */
R({c:'navigation',n:'Transparent Navbar',d:'Transparent top navbar with logo, links, and CTA button.',l:'Medium',s:'.cl-nav-glass',
h:`<nav class="cl-nav-glass"><a href="#" class="logo">Codely</a><div class="links"><a href="#">Features</a><a href="#">Pricing</a><a href="#">Docs</a></div><a href="#" class="cta">Get Started</a></nav>`,
css:`.cl-nav-glass{display:flex;align-items:center;justify-content:space-between;padding:14px 24px;background:rgba(21,23,25,.8);backdrop-filter:blur(12px);border-bottom:1px solid rgba(255,255,255,.06);font:500 14px/1 Inter,sans-serif}
.cl-nav-glass .logo{color:#B9F36B;font:700 18px "Space Grotesk",sans-serif;text-decoration:none}
.cl-nav-glass .links{display:flex;gap:24px}
.cl-nav-glass .links a{color:#aaa;text-decoration:none;transition:color .2s}.cl-nav-glass .links a:hover{color:#F5F5F0}
.cl-nav-glass .cta{padding:8px 18px;background:#B9F36B;color:#151719;font-weight:700;border-radius:8px;text-decoration:none;transition:background .2s}
.cl-nav-glass .cta:hover{background:#a8e250}
@media (max-width:640px){.cl-nav-glass .links{display:none}}
@media (prefers-reduced-motion:reduce){.cl-nav-glass,.cl-nav-glass *,.cl-nav-glass::before,.cl-nav-glass::after,.cl-nav-glass *::before,.cl-nav-glass *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'navigation',n:'Centered Logo Navbar',d:'Navbar with centered logo and links split on both sides.',l:'Easy',s:'.cl-nav-center',
h:`<nav class="cl-nav-center"><div class="left"><a href="#">Products</a><a href="#">Resources</a></div><a href="#" class="logo">CL</a><div class="right"><a href="#">Blog</a><a href="#">Contact</a></div></nav>`,
css:`.cl-nav-center{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;width:min(100%,440px);min-width:0;gap:clamp(8px,4vw,32px);padding:14px clamp(8px,4vw,24px);box-sizing:border-box;background:#151719;border-bottom:1px solid #222;font:500 14px/1 Inter,sans-serif}
.cl-nav-center .left,.cl-nav-center .right{display:flex;flex-wrap:wrap;align-items:center;gap:clamp(6px,3vw,20px)}
.cl-nav-center .left{justify-content:flex-end}
.cl-nav-center .right{justify-content:flex-start}
.cl-nav-center a{overflow-wrap:anywhere;color:#888;text-decoration:none;transition:color .2s}.cl-nav-center a:hover{color:#F5F5F0}
.cl-nav-center .logo{width:40px;height:40px;display:grid;place-items:center;background:#B9F36B;color:#151719;font:800 16px "Space Grotesk",sans-serif;border-radius:10px;text-decoration:none}
@media (prefers-reduced-motion:reduce){.cl-nav-center,.cl-nav-center *,.cl-nav-center::before,.cl-nav-center::after,.cl-nav-center *::before,.cl-nav-center *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'navigation',n:'Hamburger Menu Navbar',d:'Responsive navbar that collapses to a hamburger menu on mobile.',l:'Medium',s:'.cl-nav-burger',
h:`<nav class="cl-nav-burger"><a href="#" class="logo">Codely</a><button type="button" class="burger" aria-label="Menu"><span></span><span></span><span></span></button><div class="menu"><a href="#">Home</a><a href="#">About</a><a href="#">Services</a><a href="#">Contact</a></div></nav>`,
css:`.cl-nav-burger{display:flex;align-items:center;justify-content:space-between;padding:14px 20px;background:#151719;border-bottom:1px solid #222;font:500 14px/1 Inter,sans-serif;position:relative}
.cl-nav-burger .logo{color:#B9F36B;font:700 18px "Space Grotesk",sans-serif;text-decoration:none}
.cl-nav-burger .burger{display:none;flex-direction:column;gap:4px;background:none;border:0;cursor:pointer;padding:4px}
.cl-nav-burger .burger span{display:block;width:22px;height:2px;background:#F5F5F0;transition:all .2s}
.cl-nav-burger .menu{display:flex;gap:20px}
.cl-nav-burger .menu a{color:#888;text-decoration:none;transition:color .2s}.cl-nav-burger .menu a:hover{color:#F5F5F0}
@media (max-width:640px){.cl-nav-burger .burger{display:flex}.cl-nav-burger .menu{display:none;position:absolute;top:100%;left:0;right:0;flex-direction:column;background:#151719;padding:12px 20px;border-bottom:1px solid #222}.cl-nav-burger.open .menu{display:flex}}
@media (prefers-reduced-motion:reduce){.cl-nav-burger,.cl-nav-burger *,.cl-nav-burger::before,.cl-nav-burger::after,.cl-nav-burger *::before,.cl-nav-burger *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var n=document.querySelector('.cl-nav-burger');if(!n)return;n.querySelector('.burger').addEventListener('click',function(){n.classList.toggle('open')})})()`});

/* ============ HERO CTA SECTIONS ============ */
R({c:'heroes',n:'Gradient Hero',d:'Full-width hero section with gradient background, headline, subtext, and dual CTA buttons.',l:'Medium',s:'.cl-hero-gradient',
h:`<section class="cl-hero-gradient"><h1>Build Faster,<br>Ship Smarter</h1><p>1200+ hand-crafted UI components for modern web apps.</p><div class="ctas"><a href="#" class="primary">Get Started Free</a><a href="#" class="secondary">View Components</a></div></section>`,
css:`.cl-hero-gradient{padding:80px 24px;text-align:center;background:linear-gradient(160deg,#151719 0%,#1a2a1f 50%,#151719 100%);font:400 16px/1.6 Inter,sans-serif}
.cl-hero-gradient h1{margin:0;font:800 clamp(32px,6vw,56px)/1.1 "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-hero-gradient p{max-width:480px;margin:16px auto 32px;color:#888;font-size:18px}
.cl-hero-gradient .ctas{display:flex;justify-content:center;gap:12px;flex-wrap:wrap}
.cl-hero-gradient .primary{padding:14px 28px;background:#B9F36B;color:#151719;font-weight:700;border-radius:10px;text-decoration:none;transition:background .2s}
.cl-hero-gradient .primary:hover{background:#a8e250}
.cl-hero-gradient .secondary{padding:14px 28px;background:none;border:1px solid #333;color:#F5F5F0;font-weight:600;border-radius:10px;text-decoration:none;transition:all .2s}
.cl-hero-gradient .secondary:hover{border-color:#B9F36B;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-hero-gradient,.cl-hero-gradient *,.cl-hero-gradient::before,.cl-hero-gradient::after,.cl-hero-gradient *::before,.cl-hero-gradient *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'heroes',n:'Split Hero',d:'Hero with text on one side and decorative element on the other.',l:'Medium',s:'.cl-hero-split',
h:`<section class="cl-hero-split"><div class="text"><span class="badge">NEW</span><h1>The Future of UI Development</h1><p>Beautifully designed, production-ready components.</p><a href="#" class="cta">Start Building →</a></div><div class="visual"><div class="box"></div></div></section>`,
css:`.cl-hero-split{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center;padding:60px 32px;min-height:400px;font:400 16px/1.6 Inter,sans-serif}
.cl-hero-split .badge{display:inline-block;padding:5px 12px;background:rgba(185,243,107,.15);color:#B9F36B;border-radius:999px;font:700 11px Inter,sans-serif;text-transform:uppercase;letter-spacing:1px;margin-bottom:16px}
.cl-hero-split h1{margin:0;font:800 clamp(28px,4vw,44px)/1.15 "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-hero-split p{color:#888;margin:16px 0 24px;max-width:420px}
.cl-hero-split .cta{display:inline-block;padding:14px 28px;background:#B9F36B;color:#151719;font-weight:700;border-radius:10px;text-decoration:none}
.cl-hero-split .visual{display:grid;place-items:center}
.cl-hero-split .box{width:100%;max-width:360px;aspect-ratio:4/3;background:linear-gradient(135deg,rgba(185,243,107,.1),rgba(167,139,250,.1));border:1px solid #222;border-radius:16px}
@media (max-width:768px){.cl-hero-split{grid-template-columns:1fr;text-align:center}.cl-hero-split .visual{order:-1}}`});

R({c:'features',n:'Alternating Feature Row',d:'Feature section with image and text alternating sides.',l:'Medium',s:'.cl-feat-alt',
h:`<section class="cl-feat-alt"><div class="row"><div class="visual"></div><div class="text"><h3>Built for Developers</h3><p>Copy-paste ready components that work in any project. No dependencies, no build step.</p></div></div><div class="row reverse"><div class="visual"></div><div class="text"><h3>Design System Ready</h3><p>Every component follows a consistent design token system for seamless integration.</p></div></div></section>`,
css:`.cl-feat-alt{padding:24px;font:400 14px/1.6 Inter,sans-serif}
.cl-feat-alt .row{display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:center;margin-bottom:32px}
.cl-feat-alt .row.reverse .visual{order:1}
.cl-feat-alt .visual{aspect-ratio:16/9;background:#1e2024;border:1px solid #222;border-radius:12px}
.cl-feat-alt h3{margin:0 0 8px;color:#F5F5F0;font-size:20px}
.cl-feat-alt p{color:#888;margin:0;max-width:400px}
@media (max-width:640px){.cl-feat-alt .row{grid-template-columns:1fr}.cl-feat-alt .row.reverse .visual{order:0}}`});

R({c:'features',n:'Stats Feature Bar',d:'Horizontal stats bar showing key metrics in a row.',l:'Easy',s:'.cl-feat-stats',
h:`<section class="cl-feat-stats"><div class="stat"><strong>1200+</strong><span>Components</span></div><div class="stat"><strong>36</strong><span>Categories</span></div><div class="stat"><strong>5</strong><span>Frameworks</span></div><div class="stat"><strong>100%</strong><span>Free</span></div></section>`,
css:`.cl-feat-stats{display:flex;justify-content:center;gap:48px;padding:32px 24px;border-top:1px solid #222;border-bottom:1px solid #222;flex-wrap:wrap;font:400 14px/1.5 Inter,sans-serif}
.cl-feat-stats .stat{text-align:center}
.cl-feat-stats strong{display:block;font:800 32px "Space Grotesk",sans-serif;color:#B9F36B}
.cl-feat-stats span{color:#888;font-size:14px}`});

/* ============ PRICING CARDS ============ */
R({c:'pricing',n:'Three-Tier Pricing',d:'Classic three-column pricing cards with highlighted recommended plan.',l:'Medium',s:'.cl-pricing-3',
h:`<section class="cl-pricing-3"><div class="plan"><h3>Starter</h3><div class="price">$0<span>/mo</span></div><ul><li>5 Projects</li><li>Basic Components</li><li>Community Support</li></ul><button type="button">Get Started</button></div><div class="plan featured"><div class="badge">Most Popular</div><h3>Pro</h3><div class="price">$19<span>/mo</span></div><ul><li>Unlimited Projects</li><li>All Components</li><li>Priority Support</li><li>Custom Themes</li></ul><button type="button">Start Free Trial</button></div><div class="plan"><h3>Enterprise</h3><div class="price">$99<span>/mo</span></div><ul><li>Everything in Pro</li><li>SSO & SAML</li><li>Dedicated Support</li><li>SLA Guarantee</li></ul><button type="button">Contact Sales</button></div></section>`,
css:`.cl-pricing-3{display:flex;justify-content:center;gap:16px;padding:24px;flex-wrap:wrap;font:400 14px/1.6 Inter,sans-serif}
.cl-pricing-3 .plan{width:240px;padding:24px;background:#1e2024;border:1px solid #222;border-radius:16px;display:flex;flex-direction:column}
.cl-pricing-3 .plan.featured{border-color:#B9F36B;position:relative;transform:scale(1.05)}
.cl-pricing-3 .badge{position:absolute;top:-12px;left:50%;transform:translateX(-50%);padding:4px 14px;background:#B9F36B;color:#151719;font:700 11px Inter,sans-serif;border-radius:999px;text-transform:uppercase}
.cl-pricing-3 h3{margin:0 0 8px;color:#F5F5F0;font-size:18px}
.cl-pricing-3 .price{font:800 36px "Space Grotesk",sans-serif;color:#F5F5F0;margin-bottom:16px}
.cl-pricing-3 .price span{font-size:14px;font-weight:400;color:#888}
.cl-pricing-3 ul{list-style:none;padding:0;margin:0 0 20px;flex:1}
.cl-pricing-3 li{padding:6px 0;color:#aaa;border-bottom:1px solid #1a1c1e}
.cl-pricing-3 li::before{content:"✓ ";color:#B9F36B}
.cl-pricing-3 button{padding:12px;background:none;border:1px solid #333;border-radius:8px;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer;transition:all .2s}
.cl-pricing-3 button:hover{border-color:#B9F36B;color:#B9F36B}
.cl-pricing-3 .featured button{background:#B9F36B;border-color:#B9F36B;color:#151719}
.cl-pricing-3 .featured button:hover{background:#a8e250}
@media (prefers-reduced-motion:reduce){.cl-pricing-3,.cl-pricing-3 *,.cl-pricing-3::before,.cl-pricing-3::after,.cl-pricing-3 *::before,.cl-pricing-3 *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media (max-width:319px){:where(body) .cl-pricing-3{padding:16px 0}.cl-pricing-3 .plan{width:100%;max-width:240px}.cl-pricing-3 .plan.featured{transform:none}}`});

R({c:'pricing',n:'Toggle Pricing',d:'Pricing cards with monthly/annual toggle showing savings.',l:'Medium',s:'.cl-pricing-toggle',
h:`<div class="cl-pricing-toggle"><div class="toggle"><span>Monthly</span><label class="sw"><input type="checkbox" checked><span class="track"><span class="thumb"></span></span></label><span>Annual <small>Save 20%</small></span></div><div class="plans"><div class="plan"><h3>Basic</h3><div class="price annual">$9<span>/mo</span></div><div class="price monthly" style="display:none">$12<span>/mo</span></div><button type="button">Choose Basic</button></div><div class="plan"><h3>Premium</h3><div class="price annual">$29<span>/mo</span></div><div class="price monthly" style="display:none">$39<span>/mo</span></div><button type="button">Choose Premium</button></div></div></div>`,
css:`.cl-pricing-toggle{padding:24px;font:400 14px/1.5 Inter,sans-serif;text-align:center}
.cl-pricing-toggle .toggle{display:flex;align-items:center;justify-content:center;gap:12px;margin-bottom:24px;color:#F5F5F0}
.cl-pricing-toggle small{color:#B9F36B;font-size:12px;font-weight:600}
.cl-pricing-toggle .sw{display:inline-block;cursor:pointer}.cl-pricing-toggle .sw input{display:none}
.cl-pricing-toggle .track{display:block;width:44px;height:24px;background:#333;border-radius:12px;position:relative;transition:background .2s}
.cl-pricing-toggle .thumb{position:absolute;top:2px;left:2px;width:20px;height:20px;background:#fff;border-radius:50%;transition:transform .2s}
.cl-pricing-toggle .sw input:checked+.track{background:#B9F36B}
.cl-pricing-toggle .sw input:checked+.track .thumb{transform:translateX(20px)}
.cl-pricing-toggle .plans{display:flex;justify-content:center;gap:16px;flex-wrap:wrap}
.cl-pricing-toggle .plan{width:220px;padding:24px;background:#1e2024;border:1px solid #222;border-radius:12px}
.cl-pricing-toggle h3{margin:0 0 12px;color:#F5F5F0}
.cl-pricing-toggle .price{font:800 32px "Space Grotesk",sans-serif;color:#F5F5F0;margin-bottom:16px}
.cl-pricing-toggle .price span{font-size:14px;font-weight:400;color:#888}
.cl-pricing-toggle button{width:100%;box-sizing:border-box;padding:10px;background:none;border:1px solid #333;border-radius:8px;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer;transition:all .2s}
.cl-pricing-toggle button:hover{border-color:#B9F36B;color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-pricing-toggle,.cl-pricing-toggle *,.cl-pricing-toggle::before,.cl-pricing-toggle::after,.cl-pricing-toggle *::before,.cl-pricing-toggle *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var w=document.querySelector('.cl-pricing-toggle');if(!w)return;w.querySelector('input').addEventListener('change',function(e){var annual=e.target.checked;w.querySelectorAll('.annual').forEach(function(el){el.style.display=annual?'':'none'});w.querySelectorAll('.monthly').forEach(function(el){el.style.display=annual?'none':''})})})()`});

/* ============ TEAM CARDS ============ */
R({c:'team',n:'Team List',d:'Compact team list with horizontal rows, good for about pages.',l:'Easy',s:'.cl-team-list',
h:`<div class="cl-team-list"><div class="row"><div class="av">PL</div><div><strong>Priya Lee</strong><span>Product Manager</span></div></div><div class="row"><div class="av" style="background:#A78BFA">DC</div><div><strong>David Chen</strong><span>Backend Engineer</span></div></div><div class="row"><div class="av" style="background:#f97316">KM</div><div><strong>Kate Morgan</strong><span>UX Researcher</span></div></div></div>`,
css:`.cl-team-list{max-width:400px;font:400 14px/1.5 Inter,sans-serif}
.cl-team-list .row{display:flex;align-items:center;gap:14px;padding:12px 16px;border-bottom:1px solid #222;transition:background .2s}
.cl-team-list .row:hover{background:#1e2024}
.cl-team-list .av{width:40px;height:40px;border-radius:50%;background:#B9F36B;color:#151719;display:grid;place-items:center;font:700 14px Inter,sans-serif;flex-shrink:0}
.cl-team-list strong{display:block;color:#F5F5F0}.cl-team-list span{color:#888;font-size:13px}
@media (prefers-reduced-motion:reduce){.cl-team-list,.cl-team-list *,.cl-team-list::before,.cl-team-list::after,.cl-team-list *::before,.cl-team-list *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ BLOG CARDS ============ */
R({c:'blog',n:'Blog List Row',d:'Compact horizontal blog post row for list views.',l:'Easy',s:'.cl-blog-row',
h:`<article class="cl-blog-row"><time>Dec 9</time><div><h4><a href="#">Understanding CSS Container Queries</a></h4><p>A deep dive into the new container query specification.</p></div><span class="cat">CSS</span></article>`,
css:`.cl-blog-row{display:flex;align-items:center;gap:16px;padding:14px 0;border-bottom:1px solid #222;font:400 14px/1.5 Inter,sans-serif}
.cl-blog-row time{color:#666;font:500 13px Inter,sans-serif;white-space:nowrap;min-width:48px}
.cl-blog-row h4{margin:0;font-size:14px}.cl-blog-row h4 a{color:#F5F5F0;text-decoration:none;transition:color .2s}.cl-blog-row h4 a:hover{color:#B9F36B}
.cl-blog-row p{color:#888;margin:2px 0 0;font-size:13px}
.cl-blog-row .cat{margin-left:auto;padding:3px 10px;background:#1e2024;color:#888;border-radius:4px;font:600 11px Inter,sans-serif;text-transform:uppercase;white-space:nowrap}
@media (prefers-reduced-motion:reduce){.cl-blog-row,.cl-blog-row *,.cl-blog-row::before,.cl-blog-row::after,.cl-blog-row *::before,.cl-blog-row *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'blog',n:'Featured Blog Hero',d:'Large featured blog post card with overlay text on a full-width image.',l:'Medium',s:'.cl-blog-hero',
h:`<article class="cl-blog-hero"><div class="overlay"></div><div class="content"><span class="cat">Featured</span><h2>The State of Web Design in 2027</h2><p>Trends, tools, and techniques shaping the next generation of web experiences.</p><div class="meta"><span>Jane Doe</span><time>Dec 9, 2026</time><span>8 min read</span></div></div></article>`,
css:`.cl-blog-hero{position:relative;min-height:360px;display:flex;align-items:end;padding:32px;background:#1e2024;border-radius:16px;overflow:hidden;font:400 14px/1.6 Inter,sans-serif}
.cl-blog-hero .overlay{position:absolute;inset:0;background:linear-gradient(to top,#151719 0%,transparent 60%)}
.cl-blog-hero .content{position:relative;z-index:1;max-width:600px}
.cl-blog-hero .cat{display:inline-block;padding:4px 12px;background:#B9F36B;color:#151719;border-radius:4px;font:700 11px Inter,sans-serif;text-transform:uppercase;margin-bottom:12px}
.cl-blog-hero h2{margin:0 0 8px;font:800 28px/1.2 "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-blog-hero p{color:#ccc;margin:0 0 12px;font-size:15px}
.cl-blog-hero .meta{display:flex;gap:16px;color:#888;font-size:13px}`});

/* ============ TESTIMONIAL CARDS ============ */
R({c:'testimonials',n:'Star Rating Testimonial',d:'Testimonial with star rating above the quote text.',l:'Easy',s:'.cl-test-stars',
h:`<div class="cl-test-stars"><div class="stars">★★★★★</div><blockquote>"The best component library I've used. Period."</blockquote><cite>— Mike Thompson, Developer</cite></div>`,
css:`.cl-test-stars{max-width:380px;padding:24px;background:#1e2024;border-radius:12px;border:1px solid #222;font:400 14px/1.6 Inter,sans-serif;text-align:center}
.cl-test-stars .stars{font-size:20px;color:#eab308;margin-bottom:12px;letter-spacing:2px}
.cl-test-stars blockquote{margin:0 0 12px;color:#F5F5F0;font-size:16px}
.cl-test-stars cite{color:#888;font-style:normal;font-size:13px}`});

/* ============ CTA SECTIONS ============ */
R({c:'rows',n:'Full-Width Banner CTA',d:'Bold full-width CTA banner with gradient background.',l:'Easy',s:'.cl-cta-banner',
h:`<section class="cl-cta-banner"><h2>Ready to Build Something Amazing?</h2><p>Join thousands of developers shipping faster with Codely.</p><a href="#" class="btn">Get Started — It's Free</a></section>`,
css:`.cl-cta-banner{padding:56px 24px;text-align:center;background:linear-gradient(135deg,#1a2a1f,#1a1c2e);border-radius:16px;font:400 16px/1.6 Inter,sans-serif}
.cl-cta-banner h2{margin:0 0 8px;font:800 28px "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-cta-banner p{color:#888;margin:0 0 24px}
.cl-cta-banner .btn{display:inline-block;padding:14px 32px;background:#B9F36B;color:#151719;font-weight:700;border-radius:10px;text-decoration:none;font-size:16px;transition:background .2s}
.cl-cta-banner .btn:hover{background:#a8e250}
@media (prefers-reduced-motion:reduce){.cl-cta-banner,.cl-cta-banner *,.cl-cta-banner::before,.cl-cta-banner::after,.cl-cta-banner *::before,.cl-cta-banner *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'rows',n:'Minimal CTA with Arrow',d:'Simple one-line CTA link with animated arrow.',l:'Easy',s:'.cl-cta-arrow',
h:`<a href="#" class="cl-cta-arrow">Start your free trial <span>→</span></a>`,
css:`.cl-cta-arrow{display:inline-flex;align-items:center;gap:8px;color:#B9F36B;font:600 16px/1 Inter,sans-serif;text-decoration:none;transition:gap .2s}
.cl-cta-arrow:hover{gap:14px}
.cl-cta-arrow span{transition:transform .2s}.cl-cta-arrow:hover span{transform:translateX(4px)}
@media (prefers-reduced-motion:reduce){.cl-cta-arrow,.cl-cta-arrow *,.cl-cta-arrow::before,.cl-cta-arrow::after,.cl-cta-arrow *::before,.cl-cta-arrow *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ FOOTER SECTIONS ============ */
R({c:'footers',n:'Multi-Column Footer',d:'Full-width footer with logo, link columns, and bottom bar.',l:'Medium',s:'.cl-footer-cols',
h:`<footer class="cl-footer-cols"><div class="top"><div class="brand"><strong>Codely</strong><p>Beautiful components for modern web apps.</p></div><div class="col"><h4>Product</h4><a href="#">Components</a><a href="#">Templates</a><a href="#">Pricing</a></div><div class="col"><h4>Resources</h4><a href="#">Documentation</a><a href="#">Blog</a><a href="#">Changelog</a></div><div class="col"><h4>Company</h4><a href="#">About</a><a href="#">Careers</a><a href="#">Contact</a></div></div><div class="bottom"><p>© 2026 Codely. All rights reserved.</p></div></footer>`,
css:`.cl-footer-cols{padding:0;background:#0d0f11;border-top:1px solid #222;font:400 14px/1.6 Inter,sans-serif}
.cl-footer-cols .top{display:grid;grid-template-columns:2fr repeat(3,1fr);gap:32px;padding:40px 24px}
.cl-footer-cols .brand strong{display:block;font:700 18px "Space Grotesk",sans-serif;color:#B9F36B;margin-bottom:8px}
.cl-footer-cols .brand p{color:#888;margin:0;max-width:240px;font-size:13px}
.cl-footer-cols h4{color:#F5F5F0;font-size:13px;text-transform:uppercase;letter-spacing:.5px;margin:0 0 12px}
.cl-footer-cols .col{display:flex;flex-direction:column;gap:6px}
.cl-footer-cols .col a{color:#888;text-decoration:none;font-size:13px;transition:color .2s}
.cl-footer-cols .col a:hover{color:#F5F5F0}
.cl-footer-cols .bottom{padding:16px 24px;border-top:1px solid #222;text-align:center}
.cl-footer-cols .bottom p{margin:0;color:#666;font-size:12px}
@media (max-width:640px){.cl-footer-cols .top{grid-template-columns:1fr 1fr}}
@media (prefers-reduced-motion:reduce){.cl-footer-cols,.cl-footer-cols *,.cl-footer-cols::before,.cl-footer-cols::after,.cl-footer-cols *::before,.cl-footer-cols *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'footers',n:'Minimal Footer',d:'Simple centered footer with links and copyright.',l:'Easy',s:'.cl-footer-min',
h:`<footer class="cl-footer-min"><div class="links"><a href="#">Terms</a><a href="#">Privacy</a><a href="#">Support</a></div><p>© 2026 Codely. All rights reserved.</p></footer>`,
css:`.cl-footer-min{padding:24px;text-align:center;border-top:1px solid #222;font:400 13px/1.5 Inter,sans-serif}
.cl-footer-min .links{display:flex;justify-content:center;gap:20px;margin-bottom:12px}
.cl-footer-min a{color:#888;text-decoration:none;transition:color .2s}.cl-footer-min a:hover{color:#F5F5F0}
.cl-footer-min p{color:#666;margin:0}
@media (prefers-reduced-motion:reduce){.cl-footer-min,.cl-footer-min *,.cl-footer-min::before,.cl-footer-min::after,.cl-footer-min *::before,.cl-footer-min *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

/* ============ SOCIAL PROOF ============ */
R({c:'social',n:'Review Score Badge',d:'Compact review score badge with star and rating number.',l:'Easy',s:'.cl-review-badge',
h:`<div class="cl-review-badge"><span class="star">★</span><strong>4.9</strong><span class="count">Based on 2,847 reviews</span></div>`,
css:`.cl-review-badge{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;background:#1e2024;border:1px solid #222;border-radius:999px;font:400 14px/1 Inter,sans-serif}
.cl-review-badge .star{color:#eab308;font-size:18px}
.cl-review-badge strong{color:#F5F5F0;font-size:16px}
.cl-review-badge .count{color:#888;font-size:12px}`});

/* ============ MISC UTILITY ============ */
R({c:'dividers',n:'Gradient Divider',d:'Horizontal rule with a gradient fade from transparent to accent and back.',l:'Easy',s:'.cl-divider-grad',
h:`<hr class="cl-divider-grad">`,
css:`.cl-divider-grad{width:100%;box-sizing:border-box}\n.cl-divider-grad{border:0;height:1px;background:linear-gradient(90deg,transparent,#B9F36B,transparent);margin:24px 0}`});

R({c:'dividers',n:'Text Divider',d:'Divider with centered text label like "OR" between lines.',l:'Easy',s:'.cl-divider-text',
h:`<div class="cl-divider-text"><span>OR</span></div>`,
css:`.cl-divider-text{display:flex;align-items:center;gap:16px;color:#666;font:600 12px/1 Inter,sans-serif;text-transform:uppercase;letter-spacing:1px}
.cl-divider-text::before,.cl-divider-text::after{content:"";flex:1;height:1px;background:#222}`});

R({c:'avatars',n:'Status Avatar',d:'Avatar with online/offline status dot indicator.',l:'Easy',s:'.cl-avatar-status',
h:`<div class="cl-avatar-status"><div class="av">JD</div><span class="dot online"></span></div>
<div class="cl-avatar-status"><div class="av" style="background:#A78BFA">MK</div><span class="dot offline"></span></div>`,
css:`.cl-avatar-status{position:relative;display:inline-block}
.cl-avatar-status .av{width:44px;height:44px;border-radius:50%;background:#B9F36B;color:#151719;display:grid;place-items:center;font:700 15px Inter,sans-serif}
.cl-avatar-status .dot{position:absolute;bottom:1px;right:1px;width:12px;height:12px;border-radius:50%;border:2px solid #151719}
.cl-avatar-status .dot.online{background:#22c55e}.cl-avatar-status .dot.offline{background:#666}`});
