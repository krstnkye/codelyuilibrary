/* Codely — batch 9: Profile pages, Dashboards, Settings panels, Onboarding, Error pages,
   Pricing sections, Blog, Newsletter, FAQ, Features sections
   Conventions: class prefix cl-, accent #B9F36B, violet #A78BFA, ink #151719, off-white #F5F5F0 */

/* ============ PROFILE ============ */
R({c:'dashboards',n:'KPI Grid',d:'Four KPI metric cards in a responsive grid.',l:'Medium',s:'.cl-kpi-grid',
h:`<div class="cl-kpi-grid"><div class="kpi"><span class="label">Revenue</span><strong>$48.2k</strong><span class="change up">↑ 12%</span></div><div class="kpi"><span class="label">Users</span><strong>8,429</strong><span class="change up">↑ 8%</span></div><div class="kpi"><span class="label">Orders</span><strong>1,284</strong><span class="change down">↓ 3%</span></div><div class="kpi"><span class="label">Conversion</span><strong>4.2%</strong><span class="change up">↑ 0.5%</span></div></div>`,
css:`.cl-kpi-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:12px;font:400 13px Inter,sans-serif}
.cl-kpi-grid .kpi{padding:18px;background:#1e2024;border:1px solid #222;border-radius:12px}
.cl-kpi-grid .label{color:#888;font-size:12px}
.cl-kpi-grid strong{display:block;font:800 24px "Space Grotesk",sans-serif;color:#F5F5F0;margin:4px 0}
.cl-kpi-grid .change{font-size:12px;font-weight:600}
.cl-kpi-grid .up{color:#22c55e}.cl-kpi-grid .down{color:#ef4444}`});

R({c:'onboarding',n:'Welcome Screen',d:'Onboarding welcome screen with illustration area and get started button.',l:'Easy',s:'.cl-onboard-welcome',
h:`<div class="cl-onboard-welcome"><div class="illust">🚀</div><h2>Welcome to Codely</h2><p>Let's set up your workspace in just a few steps.</p><button type="button">Get Started</button><span class="skip">Skip for now</span></div>`,
css:`.cl-onboard-welcome{text-align:center;padding:48px 24px;max-width:400px;margin:auto;font:400 14px/1.5 Inter,sans-serif}
.cl-onboard-welcome .illust{font-size:56px;margin-bottom:16px}
.cl-onboard-welcome h2{margin:0 0 8px;color:#F5F5F0;font:700 24px "Space Grotesk",sans-serif}
.cl-onboard-welcome p{color:#888;margin:0 0 24px}
.cl-onboard-welcome button{padding:12px 32px;background:#B9F36B;color:#151719;border:0;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer}
.cl-onboard-welcome .skip{display:block;margin-top:12px;color:#666;font-size:13px;cursor:pointer}`});

R({c:'errors',n:'500 Error Page',d:'Server error page with retry button.',l:'Easy',s:'.cl-error-500',
h:`<div class="cl-error-500"><div class="icon">⚠</div><h2>Something went wrong</h2><p>We're experiencing a temporary issue. Please try again in a moment.</p><button type="button">Try Again</button></div>`,
css:`.cl-error-500{text-align:center;padding:64px 24px;font:400 14px/1.5 Inter,sans-serif}
.cl-error-500 .icon{font-size:48px;margin-bottom:12px;opacity:.6}
.cl-error-500 h2{margin:0 0 8px;color:#F5F5F0;font:700 24px "Space Grotesk",sans-serif}
.cl-error-500 p{color:#888;margin:0 0 24px;max-width:380px;margin-inline:auto}
.cl-error-500 button{padding:10px 24px;background:#ef4444;color:#fff;border:0;border-radius:8px;font:600 14px Inter,sans-serif;cursor:pointer}`});

/* ============ PRICING ============ */
R({c:'pricing',n:'Pricing Table',d:'Three-tier pricing table with highlighted recommended plan.',l:'Advanced',s:'.cl-pricing-table',
h:`<div class="cl-pricing-table"><div class="plan"><h3>Starter</h3><div class="price"><strong>$0</strong>/mo</div><ul><li>✓ 10 components</li><li>✓ Community support</li><li>✕ Custom themes</li></ul><button type="button" class="sec">Get Started</button></div><div class="plan featured"><span class="badge">Popular</span><h3>Pro</h3><div class="price"><strong>$19</strong>/mo</div><ul><li>✓ All components</li><li>✓ Priority support</li><li>✓ Custom themes</li></ul><button type="button" class="pri">Get Started</button></div><div class="plan"><h3>Enterprise</h3><div class="price"><strong>$49</strong>/mo</div><ul><li>✓ Everything in Pro</li><li>✓ Dedicated support</li><li>✓ SLA guarantee</li></ul><button type="button" class="sec">Contact Sales</button></div></div>`,
css:`.cl-pricing-table{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;font:400 14px/1.5 Inter,sans-serif;max-width:800px;align-items:start}
.cl-pricing-table .plan{padding:28px;background:#1e2024;border:1px solid #222;border-radius:14px;text-align:center}
.cl-pricing-table .featured{border-color:#B9F36B;position:relative;padding-top:40px}
.cl-pricing-table .badge{position:absolute;top:-1px;left:50%;transform:translateX(-50%);padding:4px 14px;background:#B9F36B;color:#151719;font:700 11px Inter,sans-serif;border-radius:0 0 8px 8px;text-transform:uppercase}
.cl-pricing-table h3{margin:0 0 8px;color:#F5F5F0;font:700 18px "Space Grotesk",sans-serif}
.cl-pricing-table .price strong{font:800 32px "Space Grotesk",sans-serif;color:#F5F5F0}
.cl-pricing-table .price{color:#888;margin-bottom:16px}
.cl-pricing-table ul{list-style:none;padding:0;margin:0 0 20px;text-align:left}
.cl-pricing-table li{padding:8px 0;border-bottom:1px solid #222;color:#ccc;font-size:13px}
.cl-pricing-table .pri{width:100%;box-sizing:border-box;padding:10px;background:#B9F36B;color:#151719;border:0;border-radius:8px;font:700 13px Inter,sans-serif;cursor:pointer}
.cl-pricing-table .sec{width:100%;box-sizing:border-box;padding:10px;background:#2a2d31;color:#ccc;border:0;border-radius:8px;font:600 13px Inter,sans-serif;cursor:pointer}
@media(max-width:480px){.cl-pricing-table{max-width:100%}.cl-pricing-table,.cl-pricing-table *{box-sizing:border-box}.cl-pricing-table{grid-template-columns:1fr}.cl-pricing-table .plan{max-width:100%;min-width:0}}`});

/* ============ FAQ ============ */
R({c:'faq',n:'Accordion FAQ',d:'Expandable FAQ section with plus/minus toggle.',l:'Medium',s:'.cl-faq',
h:`<div class="cl-faq"><div class="item open"><button type="button" class="q">What is Codely? <span>−</span></button><div class="a">Codely is a comprehensive UI component library with 1000+ ready-to-use components for modern web development.</div></div><div class="item"><button type="button" class="q">Is it free? <span>+</span></button><div class="a">We offer a generous free tier with access to basic components. Premium components require a Pro subscription.</div></div><div class="item"><button type="button" class="q">Can I use it commercially? <span>+</span></button><div class="a">Yes, all components can be used in commercial projects with any license tier.</div></div></div>`,
css:`.cl-faq{max-width:600px;font:400 14px/1.6 Inter,sans-serif}
.cl-faq .item{border-bottom:1px solid #222}
.cl-faq .q{display:flex;justify-content:space-between;align-items:center;width:100%;padding:16px 0;background:0;border:0;color:#F5F5F0;font:600 15px Inter,sans-serif;cursor:pointer;text-align:left}
.cl-faq .q span{color:#888;font-size:20px;flex-shrink:0}
.cl-faq .a{padding:0 0 16px;color:#888;font-size:14px;display:none}
.cl-faq .open .a{display:block}`});

/* ============ NEWSLETTER ============ */
R({c:'blog',n:'Blog List',d:'Blog post list view with horizontal layout.',l:'Easy',s:'.cl-blog-list',
h:`<div class="cl-blog-list"><article class="item"><div class="thumb">📸</div><div class="body"><div class="meta"><span>Tutorial</span><time>Dec 8, 2026</time></div><h3>Getting Started with CSS Grid</h3><p>A comprehensive guide to modern CSS Grid layouts.</p></div></article><article class="item"><div class="thumb">📸</div><div class="body"><div class="meta"><span>Design</span><time>Dec 5, 2026</time></div><h3>Color Theory for Developers</h3><p>Understanding color harmony and contrast in UI design.</p></div></article></div>`,
css:`.cl-blog-list{font:400 14px/1.5 Inter,sans-serif;max-width:600px}
.cl-blog-list .item{display:flex;gap:16px;padding:16px 0;border-bottom:1px solid #222}
.cl-blog-list .thumb{width:80px;height:80px;background:#1e2024;border-radius:10px;display:grid;place-items:center;font-size:28px;flex-shrink:0}
.cl-blog-list .meta{display:flex;gap:12px;margin-bottom:4px;color:#666;font-size:12px}
.cl-blog-list .meta span{color:#B9F36B;font-weight:600}
.cl-blog-list h3{margin:0 0 2px;color:#F5F5F0;font:700 15px "Space Grotesk",sans-serif}
.cl-blog-list p{color:#888;margin:0;font-size:13px}`});

/* ============ CTA SECTIONS ============ */
R({c:'rows',n:'CTA Banner',d:'Full-width call-to-action banner with gradient background.',l:'Easy',s:'.cl-cta-banner',
h:`<div class="cl-cta-banner"><div class="content"><h2>Ready to build something great?</h2><p>Start for free and upgrade when you need more.</p></div><button type="button">Get Started Free →</button></div>`,
css:`.cl-cta-banner{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;width:100%;min-width:0;box-sizing:border-box;padding:clamp(16px,4vw,32px);background:linear-gradient(135deg,rgba(185,243,107,.08),rgba(167,139,250,.08));border:1px solid rgba(185,243,107,.15);border-radius:16px;font:400 14px/1.5 Inter,sans-serif}
.cl-cta-banner .content{flex:1 1 14rem;min-width:0;overflow-wrap:anywhere}
.cl-cta-banner h2{margin:0 0 4px;color:#F5F5F0;font:700 22px "Space Grotesk",sans-serif}
.cl-cta-banner p{color:#888;margin:0}
.cl-cta-banner button{max-width:100%;padding:12px clamp(16px,4vw,28px);overflow-wrap:anywhere;background:#B9F36B;color:#151719;border:0;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer}`});

R({c:'rows',n:'CTA with Stats',d:'CTA section backed by impressive statistics.',l:'Medium',s:'.cl-cta-stats',
h:`<div class="cl-cta-stats"><div class="stats"><div><strong>10k+</strong><span>Developers</span></div><div><strong>1M+</strong><span>Downloads</span></div><div><strong>4.9</strong><span>Rating</span></div></div><h2>Join thousands of developers</h2><p>Build beautiful interfaces faster with our component library.</p><button type="button">Start Building →</button></div>`,
css:`.cl-cta-stats{text-align:center;padding:48px 24px;background:#1e2024;border-radius:16px;font:400 14px/1.5 Inter,sans-serif}
.cl-cta-stats .stats{display:flex;gap:32px;justify-content:center;margin-bottom:24px}
.cl-cta-stats strong{display:block;font:800 28px "Space Grotesk",sans-serif;color:#B9F36B}
.cl-cta-stats .stats span{color:#888;font-size:12px;text-transform:uppercase;letter-spacing:.5px}
.cl-cta-stats h2{margin:0 0 8px;color:#F5F5F0;font:700 24px "Space Grotesk",sans-serif}
.cl-cta-stats p{color:#888;margin:0 0 20px;max-width:400px;margin-inline:auto}
.cl-cta-stats button{padding:12px 28px;background:#B9F36B;color:#151719;border:0;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer}`});

/* ============ MISC ============ */
R({c:'buttons',n:'Copy to Clipboard',d:'Click-to-copy button with visual feedback.',l:'Medium',s:'.cl-copy-btn',
h:`<div class="cl-copy-btn-wrap"><code class="cl-copy-code">npm install codely-ui</code><button type="button" class="cl-copy-btn">📋 Copy</button></div>`,
css:`.cl-copy-btn-wrap{display:inline-flex;align-items:center;gap:0;background:#1e2024;border:1px solid #333;border-radius:8px;overflow:hidden;font:400 13px "JetBrains Mono",monospace}
.cl-copy-code{padding:8px 14px;color:#ccc;margin:0}
.cl-copy-btn{padding:8px 14px;background:#151719;border:0;border-left:1px solid #333;color:#888;cursor:pointer;font:500 12px Inter,sans-serif;transition:color .15s}
.cl-copy-btn:hover{color:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-copy-btn,.cl-copy-btn *,.cl-copy-btn::before,.cl-copy-btn::after,.cl-copy-btn *::before,.cl-copy-btn *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'alerts',n:'Notification Badge',d:'Icon with notification count badge.',l:'Easy',s:'.cl-notif-badge',
h:`<div class="cl-notif-badge"><span class="icon">🔔</span><span class="count">5</span></div>`,
css:`.cl-notif-badge{position:relative;display:inline-block;font-size:24px;cursor:pointer}
.cl-notif-badge .count{position:absolute;top:-6px;right:-8px;min-width:18px;height:18px;display:grid;place-items:center;background:#ef4444;color:#fff;border-radius:9px;font:700 10px Inter,sans-serif;padding:0 4px;border:2px solid #151719}`});

R({c:'tooltips',n:'Icon Tooltip',d:'Icon with tooltip that appears on hover showing a label.',l:'Easy',s:'.cl-icon-tip',
h:`<button type="button" class="cl-icon-tip" data-tip="Settings">⚙</button>`,
css:`.cl-icon-tip{position:relative;width:36px;height:36px;display:grid;place-items:center;background:#1e2024;border:1px solid #333;border-radius:8px;color:#888;font-size:18px;cursor:pointer;transition:color .15s}
.cl-icon-tip:hover{color:#F5F5F0}
.cl-icon-tip::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 6px);left:50%;transform:translateX(-50%);padding:4px 10px;background:#F5F5F0;color:#151719;font:600 11px Inter,sans-serif;border-radius:5px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .15s}
.cl-icon-tip:hover::after{opacity:1}
@media (prefers-reduced-motion:reduce){.cl-icon-tip,.cl-icon-tip *,.cl-icon-tip::before,.cl-icon-tip::after,.cl-icon-tip *::before,.cl-icon-tip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});
