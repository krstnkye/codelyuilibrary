/* Codely — batch 2 (Dec 2026): original components for Bento grids, Authentication, Dashboards,
   Empty states, Accordions, Loaders and Buttons. Several ship a Tailwind version (tw field).
   Conventions: class prefix cl9-*, accent #B9F36B, ink #151719, JS hooks use data-* attributes,
   every animation has a prefers-reduced-motion fallback. */
(window.CL_CATS = window.CL_CATS || []).push(
  { k: 'bento', n: 'Bento Grids', lbl: 'BENTO GRID', kind: 'layout', a11y: 'Keep a logical reading order in the HTML: the grid only changes the visual placement.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="9" height="7" rx="1.5"/><rect x="13" y="2" width="5" height="7" rx="1.5"/><rect x="2" y="11" width="5" height="7" rx="1.5"/><rect x="9" y="11" width="9" height="7" rx="1.5"/></svg>' },
  { k: 'auth', n: 'Authentication', lbl: 'SIGN-IN FORM', kind: 'capture', a11y: 'Use real <label>s, autocomplete attributes (email, current-password, one-time-code) and announce errors with role="alert".', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="9" width="12" height="9" rx="2"/><path d="M7 9V6a3 3 0 0 1 6 0v3"/></svg>' },
  { k: 'dashboards', n: 'Dashboards', lbl: 'DASHBOARD', kind: 'content', a11y: 'Charts need a text alternative: give each SVG a title or put the key numbers in text next to it.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="16" height="16" rx="2"/><path d="M5 14l3-4 3 2 4-6"/></svg>' },
  { k: 'empty', n: 'Empty States', lbl: 'EMPTY STATE', kind: 'content', a11y: 'Say what happened and what to do next, and give the main action a clear button label.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 11l2.5-6h9L17 11v5H3z"/><path d="M3 11h4l1 2h4l1-2h4"/></svg>' }
);

/* ================= BENTO GRIDS ================= */
R({c:'bento', n:'Bento Feature Grid', d:'Six-tile bento layout with a large hero tile, mixed sizes and a quiet hover lift. Collapses to one column on phones.', l:'Medium', s:'.cl9-bento', p:'full', tags:['grid','features'],
h:`<section class="cl9-bento" aria-labelledby="cl9-bento-h">
  <h2 id="cl9-bento-h" class="cl9-bento-title">Everything your launch needs</h2>
  <div class="cl9-bento-grid">
    <article class="cl9-tile cl9-tile-hero"><span class="cl9-kicker">Builder</span><h3>Drag, drop, publish</h3><p>Assemble pages from blocks that already look good together.</p><div class="cl9-mock" aria-hidden="true"><i></i><i></i><i></i></div></article>
    <article class="cl9-tile"><span class="cl9-kicker">Speed</span><h3>0.8s loads</h3><p>Lean pages that pass Core Web Vitals.</p></article>
    <article class="cl9-tile"><span class="cl9-kicker">Forms</span><h3>Capture leads</h3><p>Accessible forms with inline validation.</p></article>
    <article class="cl9-tile cl9-tile-wide"><span class="cl9-kicker">Analytics</span><h3>See what converts</h3><p>Clicks, scroll depth and sign-ups in one view.</p></article>
    <article class="cl9-tile cl9-tile-accent"><h3>Free to start</h3><p>No card needed.</p><a href="#" class="cl9-tile-cta">Get started</a></article>
  </div>
</section>`,
css:`.cl9-bento{padding:56px 20px;max-width:1080px;margin:0 auto;font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.cl9-bento-title{font:700 clamp(26px,4vw,38px)/1.15 "Space Grotesk",Inter,sans-serif;margin:0 0 28px;letter-spacing:-.02em}
.cl9-bento-grid{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:minmax(170px,auto);gap:14px}
.cl9-tile{position:relative;display:flex;flex-direction:column;gap:6px;padding:22px;border-radius:20px;background:#22272B;border:1px solid #343A3F;transition:transform .25s ease,border-color .25s ease}
.cl9-tile:hover{transform:translateY(-3px);border-color:rgba(185,243,107,.45)}
.cl9-tile h3{margin:0;font:600 20px/1.2 "Space Grotesk",Inter,sans-serif}
.cl9-tile p{margin:0;color:#A3AAB0;font-size:14.5px;line-height:1.5}
.cl9-kicker{font:600 11px/1 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em;color:#B9F36B}
.cl9-tile-hero{grid-column:span 2;grid-row:span 2}
.cl9-tile-wide{grid-column:span 2}
.cl9-tile-accent{background:#B9F36B;color:#151719;border-color:#B9F36B}
.cl9-tile-accent p{color:#2b3a14}
.cl9-tile-cta{margin-top:auto;align-self:flex-start;padding:9px 14px;border-radius:10px;background:#151719;color:#B9F36B;font-weight:600;font-size:14px;text-decoration:none}
.cl9-tile-cta:focus-visible{outline:2px solid #151719;outline-offset:3px}
.cl9-mock{margin-top:auto;display:grid;gap:8px}
.cl9-mock i{display:block;height:14px;border-radius:7px;background:linear-gradient(90deg,rgba(185,243,107,.35),rgba(167,139,250,.25))}
.cl9-mock i:nth-child(2){width:70%}.cl9-mock i:nth-child(3){width:45%}
@media (max-width:820px){.cl9-bento-grid{grid-template-columns:repeat(2,1fr)}}
@media (max-width:520px){.cl9-bento-grid{grid-template-columns:1fr}.cl9-tile-hero,.cl9-tile-wide{grid-column:auto;grid-row:auto}}
@media (prefers-reduced-motion:reduce){.cl9-tile{transition:none}.cl9-tile:hover{transform:none}}`,
js:``,
tw:`<section class="mx-auto max-w-5xl px-5 py-14 font-sans text-[#F5F5F0]" aria-labelledby="bento-h">
  <h2 id="bento-h" class="mb-7 text-3xl font-bold tracking-tight md:text-4xl">Everything your launch needs</h2>
  <div class="grid auto-rows-[minmax(170px,auto)] grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
    <article class="flex flex-col gap-1.5 rounded-[20px] border border-[#343A3F] bg-[#22272B] p-5 transition hover:-translate-y-1 hover:border-[#B9F36B]/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:col-span-2 lg:row-span-2"><span class="font-mono text-[11px] uppercase tracking-widest text-[#B9F36B]">Builder</span><h3 class="text-xl font-semibold">Drag, drop, publish</h3><p class="text-sm text-[#A3AAB0]">Assemble pages from blocks that already look good together.</p></article>
    <article class="flex flex-col gap-1.5 rounded-[20px] border border-[#343A3F] bg-[#22272B] p-5 transition hover:-translate-y-1 hover:border-[#B9F36B]/50 motion-reduce:transition-none"><span class="font-mono text-[11px] uppercase tracking-widest text-[#B9F36B]">Speed</span><h3 class="text-xl font-semibold">0.8s loads</h3><p class="text-sm text-[#A3AAB0]">Lean pages that pass Core Web Vitals.</p></article>
    <article class="flex flex-col gap-1.5 rounded-[20px] border border-[#343A3F] bg-[#22272B] p-5 transition hover:-translate-y-1 hover:border-[#B9F36B]/50 motion-reduce:transition-none"><span class="font-mono text-[11px] uppercase tracking-widest text-[#B9F36B]">Forms</span><h3 class="text-xl font-semibold">Capture leads</h3><p class="text-sm text-[#A3AAB0]">Accessible forms with inline validation.</p></article>
    <article class="flex flex-col gap-1.5 rounded-[20px] border border-[#343A3F] bg-[#22272B] p-5 sm:col-span-2"><span class="font-mono text-[11px] uppercase tracking-widest text-[#B9F36B]">Analytics</span><h3 class="text-xl font-semibold">See what converts</h3><p class="text-sm text-[#A3AAB0]">Clicks, scroll depth and sign-ups in one view.</p></article>
    <article class="flex flex-col gap-1.5 rounded-[20px] bg-[#B9F36B] p-5 text-[#151719]"><h3 class="text-xl font-semibold">Free to start</h3><p class="text-sm">No card needed.</p><a href="#" class="mt-auto self-start rounded-[10px] bg-[#151719] px-3.5 py-2 text-sm font-semibold text-[#B9F36B]">Get started</a></article>
  </div>
</section>`});

R({c:'bento', n:'Bento Stats Mosaic', d:'Metric tiles of different weights for an about or results section, with a progress ring drawn in SVG.', l:'Easy', s:'.cl9-mosaic', p:'full',
h:`<section class="cl9-mosaic" aria-label="Results in numbers">
  <div class="cl9-m cl9-m-big"><b>94%</b><span>of customers renew after year one</span>
    <svg class="cl9-ring" viewBox="0 0 120 120" role="img" aria-label="94 percent"><circle cx="60" cy="60" r="50"/><circle class="cl9-ring-v" cx="60" cy="60" r="50" pathLength="100" stroke-dasharray="94 100"/></svg></div>
  <div class="cl9-m"><b>3.2&times;</b><span>faster page builds</span></div>
  <div class="cl9-m"><b>48k</b><span>pages published</span></div>
  <div class="cl9-m cl9-m-wide"><b>24/7</b><span>human support, real people, every time zone</span></div>
</section>`,
css:`.cl9-mosaic{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:900px;margin:0 auto;padding:48px 20px;font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.cl9-m{display:flex;flex-direction:column;justify-content:flex-end;gap:6px;min-height:140px;padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F}
.cl9-m b{font:700 clamp(30px,5vw,44px)/1 "Space Grotesk",Inter,sans-serif;letter-spacing:-.03em}
.cl9-m span{color:#A3AAB0;font-size:14px}
.cl9-m-big{grid-row:span 2;position:relative;background:linear-gradient(160deg,rgba(185,243,107,.16),#22272B 60%)}
.cl9-m-big b{color:#B9F36B;font-size:clamp(44px,7vw,64px)}
.cl9-m-wide{grid-column:span 2}
.cl9-ring{position:absolute;top:18px;right:18px;width:72px;height:72px;transform:rotate(-90deg)}
.cl9-ring circle{fill:none;stroke:#343A3F;stroke-width:10}
.cl9-ring .cl9-ring-v{stroke:#B9F36B;stroke-linecap:round}
@media (max-width:640px){.cl9-mosaic{grid-template-columns:1fr 1fr}.cl9-m-big{grid-column:span 2;grid-row:auto}}`,
js:``});

R({c:'bento', n:'Bento Integrations Grid', d:'Integration logos as monogram tiles in a bento layout, with a highlighted "connect" tile and keyboard-friendly links.', l:'Easy', s:'.cl9-integ', p:'full',
h:`<section class="cl9-integ" aria-labelledby="cl9-integ-h">
  <div class="cl9-integ-copy"><h2 id="cl9-integ-h">Works with your stack</h2><p>Connect the tools you already pay for in a couple of clicks.</p><a class="cl9-integ-btn" href="#">See all integrations</a></div>
  <ul class="cl9-integ-grid">
    <li><a href="#"><span style="background:#3D8BFF">St</span>Payments</a></li>
    <li><a href="#"><span style="background:#A78BFA">Ma</span>Email</a></li>
    <li><a href="#"><span style="background:#F5C76B">Ca</span>Calendar</a></li>
    <li><a href="#"><span style="background:#FF8A8A">An</span>Analytics</a></li>
    <li><a href="#"><span style="background:#5EE7F5">Cr</span>CRM</a></li>
    <li><a href="#"><span style="background:#B9F36B">Zp</span>Automation</a></li>
  </ul>
</section>`,
css:`.cl9-integ{display:grid;grid-template-columns:1fr 1.3fr;gap:32px;align-items:center;max-width:1000px;margin:0 auto;padding:56px 20px;font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.cl9-integ h2{font:700 clamp(26px,3.6vw,36px)/1.15 "Space Grotesk",Inter,sans-serif;margin:0 0 10px}
.cl9-integ p{color:#A3AAB0;margin:0 0 20px;line-height:1.6}
.cl9-integ-btn{display:inline-block;padding:11px 16px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:600;text-decoration:none}
.cl9-integ-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.cl9-integ-grid a{display:flex;flex-direction:column;align-items:flex-start;gap:12px;padding:16px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;font-weight:600;font-size:14px;transition:border-color .2s,transform .2s}
.cl9-integ-grid a:hover,.cl9-integ-grid a:focus-visible{border-color:#B9F36B;transform:translateY(-2px)}
.cl9-integ-grid a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cl9-integ-grid span{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;color:#151719;font:700 14px/1 "Space Grotesk",sans-serif}
@media (max-width:760px){.cl9-integ{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.cl9-integ-grid a{transition:none}.cl9-integ-grid a:hover{transform:none}}`,
js:``});

/* ================= AUTHENTICATION ================= */
R({c:'auth', n:'Sign-In Card', d:'Email and password sign-in with show/hide password, inline validation messages announced to screen readers, and a remember-me option.', l:'Medium', s:'.cl9-signin', p:'center',
h:`<form class="cl9-signin" novalidate data-signin>
  <h2>Welcome back</h2>
  <p class="cl9-signin-sub">Sign in to continue to your workspace.</p>
  <div class="cl9-field"><label for="cl9-email">Email</label><input id="cl9-email" name="email" type="email" autocomplete="email" required aria-describedby="cl9-email-err"><span class="cl9-err" id="cl9-email-err" role="alert"></span></div>
  <div class="cl9-field"><div class="cl9-row"><label for="cl9-pass">Password</label><a href="#" class="cl9-link">Forgot password?</a></div>
    <div class="cl9-pass"><input id="cl9-pass" name="password" type="password" autocomplete="current-password" required minlength="8" aria-describedby="cl9-pass-err"><button type="button" class="cl9-eye" data-toggle-pass aria-pressed="false">Show</button></div>
    <span class="cl9-err" id="cl9-pass-err" role="alert"></span></div>
  <label class="cl9-check"><input type="checkbox" name="remember"> Remember me for 30 days</label>
  <button type="submit" class="cl9-submit">Sign in</button>
  <p class="cl9-alt">New here? <a href="#" class="cl9-link">Create an account</a></p>
  <p class="cl9-ok" role="status" data-status></p>
</form>`,
css:`.cl9-signin{width:min(380px,100%);padding:28px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font-family:Inter,system-ui,sans-serif;color:#F5F5F0;display:flex;flex-direction:column;gap:14px}
.cl9-signin h2{margin:0;font:700 24px/1.2 "Space Grotesk",Inter,sans-serif}
.cl9-signin-sub{margin:-8px 0 4px;color:#A3AAB0;font-size:14px}
.cl9-field{display:flex;flex-direction:column;gap:6px}
.cl9-field label{font-size:13px;font-weight:600}
.cl9-row{display:flex;justify-content:space-between;align-items:center}
.cl9-field input{height:44px;padding:0 12px;border-radius:10px;border:1px solid #454C53;background:#151719;color:#F5F5F0;font:inherit;font-size:15px;width:100%;box-sizing:border-box}
.cl9-field input:focus{outline:none;border-color:#B9F36B;box-shadow:0 0 0 3px rgba(185,243,107,.25)}
.cl9-field input[aria-invalid=true]{border-color:#FF8A8A}
.cl9-pass{position:relative}
.cl9-pass input{padding-right:70px}
.cl9-eye{position:absolute;right:6px;top:6px;height:32px;padding:0 10px;border:0;border-radius:7px;background:#2B3136;color:#F5F5F0;font:600 12px Inter,sans-serif;cursor:pointer}
.cl9-eye:focus-visible{outline:2px solid #B9F36B}
.cl9-err{min-height:16px;font-size:12.5px;color:#FF8A8A}
.cl9-check{display:flex;align-items:center;gap:8px;font-size:14px;color:#A3AAB0}
.cl9-check input{width:16px;height:16px;accent-color:#B9F36B}
.cl9-submit{height:46px;border:0;border-radius:11px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer;transition:filter .2s}
.cl9-submit:hover{filter:brightness(1.05)}
.cl9-submit:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
.cl9-link{color:#B9F36B;font-size:13px;text-decoration:none}
.cl9-link:hover,.cl9-link:focus-visible{text-decoration:underline}
.cl9-alt{margin:0;text-align:center;color:#A3AAB0;font-size:14px}
.cl9-ok{margin:0;min-height:18px;text-align:center;color:#B9F36B;font-size:14px}
@media (prefers-reduced-motion:reduce){.cl9-signin,.cl9-signin *,.cl9-signin::before,.cl9-signin::after,.cl9-signin *::before,.cl9-signin *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media(max-width:480px){.cl9-signin{max-width:100%}.cl9-signin,.cl9-signin *{box-sizing:border-box}}`,
js:`(function(){
var form=document.querySelector('[data-signin]');if(!form)return;
var email=form.querySelector('#cl9-email'),pass=form.querySelector('#cl9-pass'),toggle=form.querySelector('[data-toggle-pass]'),status=form.querySelector('[data-status]');
toggle.addEventListener('click',function(){var show=pass.type==='password';pass.type=show?'text':'password';toggle.textContent=show?'Hide':'Show';toggle.setAttribute('aria-pressed',String(show));});
function check(input,msg){var err=document.getElementById(input.getAttribute('aria-describedby'));var bad=!input.checkValidity();input.setAttribute('aria-invalid',String(bad));err.textContent=bad?msg:'';return !bad;}
form.addEventListener('submit',function(e){e.preventDefault();var ok=check(email,'Enter a valid email address.');ok=check(pass,'Password must be at least 8 characters.')&&ok;
if(!ok){(form.querySelector('[aria-invalid=true]')||email).focus();status.textContent='';return;}
status.textContent='Signed in (demo). Connect this form to your auth provider.';});
})();`,
tw:`<form class="flex w-full max-w-sm flex-col gap-3.5 rounded-[20px] border border-[#343A3F] bg-[#22272B] p-7 font-sans text-[#F5F5F0]" novalidate data-signin>
  <h2 class="text-2xl font-bold">Welcome back</h2>
  <p class="-mt-2 mb-1 text-sm text-[#A3AAB0]">Sign in to continue to your workspace.</p>
  <div class="flex flex-col gap-1.5"><label for="cl9-email" class="text-[13px] font-semibold">Email</label><input id="cl9-email" type="email" autocomplete="email" required aria-describedby="cl9-email-err" class="h-11 rounded-[10px] border border-[#454C53] bg-[#151719] px-3 outline-none focus:border-[#B9F36B] focus:ring-4 focus:ring-[#B9F36B]/25 aria-[invalid=true]:border-[#FF8A8A]"><span id="cl9-email-err" role="alert" class="min-h-4 text-xs text-[#FF8A8A]"></span></div>
  <div class="flex flex-col gap-1.5"><div class="flex items-center justify-between"><label for="cl9-pass" class="text-[13px] font-semibold">Password</label><a href="#" class="text-[13px] text-[#B9F36B] hover:underline">Forgot password?</a></div>
    <div class="relative"><input id="cl9-pass" type="password" autocomplete="current-password" required minlength="8" aria-describedby="cl9-pass-err" class="h-11 w-full rounded-[10px] border border-[#454C53] bg-[#151719] pl-3 pr-16 outline-none focus:border-[#B9F36B] focus:ring-4 focus:ring-[#B9F36B]/25"><button type="button" data-toggle-pass aria-pressed="false" class="absolute right-1.5 top-1.5 h-8 rounded-md bg-[#2B3136] px-2.5 text-xs font-semibold">Show</button></div>
    <span id="cl9-pass-err" role="alert" class="min-h-4 text-xs text-[#FF8A8A]"></span></div>
  <label class="flex items-center gap-2 text-sm text-[#A3AAB0]"><input type="checkbox" class="h-4 w-4 accent-[#B9F36B]"> Remember me for 30 days</label>
  <button type="submit" class="h-[46px] rounded-[11px] bg-[#B9F36B] font-bold text-[#151719] hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">Sign in</button>
  <p class="text-center text-sm text-[#A3AAB0]">New here? <a href="#" class="text-[#B9F36B] hover:underline">Create an account</a></p>
  <p role="status" data-status class="min-h-[18px] text-center text-sm text-[#B9F36B]"></p>
</form>`});

R({c:'auth', n:'Sign-Up with Password Strength', d:'Registration form with a live password-strength meter that explains what is missing, using text and colour together.', l:'Medium', s:'.cl9-signup', p:'center',
h:`<form class="cl9-signup" novalidate data-signup>
  <h2>Create your account</h2>
  <div class="cl9-su-field"><label for="cl9-su-name">Full name</label><input id="cl9-su-name" autocomplete="name" required></div>
  <div class="cl9-su-field"><label for="cl9-su-email">Work email</label><input id="cl9-su-email" type="email" autocomplete="email" required></div>
  <div class="cl9-su-field"><label for="cl9-su-pass">Password</label><input id="cl9-su-pass" type="password" autocomplete="new-password" required aria-describedby="cl9-su-meter-t cl9-su-tips">
    <div class="cl9-meter" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <p class="cl9-meter-t" id="cl9-su-meter-t" aria-live="polite">Strength: not set</p>
    <ul class="cl9-tips" id="cl9-su-tips"><li data-rule="len">At least 10 characters</li><li data-rule="case">Upper and lower case letters</li><li data-rule="num">A number</li><li data-rule="sym">A symbol</li></ul></div>
  <button type="submit" class="cl9-su-btn">Create account</button>
  <p class="cl9-su-legal">By continuing you agree to the Terms and Privacy Policy.</p>
</form>`,
css:`.cl9-signup{width:min(400px,100%);display:flex;flex-direction:column;gap:14px;padding:28px;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cl9-signup h2{margin:0 0 4px;font:700 24px/1.2 "Space Grotesk",Inter,sans-serif}
.cl9-su-field{display:flex;flex-direction:column;gap:6px}
.cl9-su-field label{font-size:13px;font-weight:600}
.cl9-su-field input{height:44px;padding:0 12px;border-radius:10px;border:1px solid #454C53;background:#151719;color:#F5F5F0;font:inherit;font-size:15px}
.cl9-su-field input:focus{outline:none;border-color:#B9F36B;box-shadow:0 0 0 3px rgba(185,243,107,.25)}
.cl9-meter{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:4px}
.cl9-meter i{height:5px;border-radius:3px;background:#343A3F;transition:background .25s}
.cl9-signup[data-score="1"] .cl9-meter i:nth-child(-n+1){background:#FF8A8A}
.cl9-signup[data-score="2"] .cl9-meter i:nth-child(-n+2){background:#F5C76B}
.cl9-signup[data-score="3"] .cl9-meter i:nth-child(-n+3){background:#7DD3FC}
.cl9-signup[data-score="4"] .cl9-meter i{background:#B9F36B}
.cl9-meter-t{margin:2px 0 0;font-size:12.5px;color:#A3AAB0}
.cl9-tips{margin:0;padding:0;list-style:none;display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:12.5px;color:#A3AAB0}
.cl9-tips li::before{content:"\\25CB  "}
.cl9-tips li.ok{color:#B9F36B}
.cl9-tips li.ok::before{content:"\\2713  "}
.cl9-su-btn{height:46px;border:0;border-radius:11px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}
.cl9-su-btn:focus-visible{outline:2px solid #F5F5F0;outline-offset:3px}
.cl9-su-legal{margin:0;font-size:12px;color:#7A828A;text-align:center}
@media (prefers-reduced-motion:reduce){.cl9-meter i{transition:none}}
@media(max-width:480px){.cl9-signup{max-width:100%}.cl9-signup,.cl9-signup *{box-sizing:border-box}}`,
js:`(function(){
var f=document.querySelector('[data-signup]');if(!f)return;var p=f.querySelector('#cl9-su-pass'),t=f.querySelector('#cl9-su-meter-t');
var rules={len:function(v){return v.length>=10},case:function(v){return /[a-z]/.test(v)&&/[A-Z]/.test(v)},num:function(v){return /\\d/.test(v)},sym:function(v){return /[^A-Za-z0-9]/.test(v)}};
var names=['not set','weak','fair','good','strong'];
p.addEventListener('input',function(){var v=p.value,score=0;f.querySelectorAll('[data-rule]').forEach(function(li){var ok=rules[li.getAttribute('data-rule')](v);li.classList.toggle('ok',ok);if(ok)score++;});
if(!v)score=0;f.setAttribute('data-score',String(score));t.textContent='Strength: '+names[score];});
f.addEventListener('submit',function(e){e.preventDefault();if(+(f.getAttribute('data-score')||0)<3){p.focus();t.textContent='Strength: '+names[+(f.getAttribute('data-score')||0)]+'. Please meet at least three rules.';return;}t.textContent='Account created (demo).';});
})();`});

R({c:'auth', n:'Magic Link Login', d:'Passwordless sign-in: enter an email, get a calm "check your inbox" confirmation with a resend timer.', l:'Easy', s:'.cl9-magic', p:'center',
h:`<div class="cl9-magic" data-magic>
  <form class="cl9-magic-form" data-step="form">
    <h2>Sign in with a link</h2>
    <p>We will email you a one-time sign-in link. No password needed.</p>
    <label for="cl9-mg-email">Email address</label>
    <div class="cl9-mg-row"><input id="cl9-mg-email" type="email" autocomplete="email" required placeholder="you@company.com"><button type="submit">Send link</button></div>
    <p class="cl9-mg-err" role="alert"></p>
  </form>
  <div class="cl9-magic-sent" data-step="sent" hidden tabindex="-1">
    <div class="cl9-mg-icon" aria-hidden="true">&#9993;</div>
    <h2>Check your inbox</h2>
    <p>We sent a link to <b data-email></b>. It expires in 15 minutes.</p>
    <button type="button" data-resend disabled>Resend in <span data-left>30</span>s</button>
  </div>
</div>`,
css:`.cl9-magic{width:min(420px,100%);padding:28px;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cl9-magic h2{margin:0 0 6px;font:700 22px/1.2 "Space Grotesk",Inter,sans-serif}
.cl9-magic p{margin:0 0 16px;color:#A3AAB0;font-size:14.5px;line-height:1.55}
.cl9-magic label{display:block;font-size:13px;font-weight:600;margin-bottom:6px}
.cl9-mg-row{display:flex;gap:8px}
.cl9-mg-row input{flex:1;min-width:0;height:44px;padding:0 12px;border-radius:10px;border:1px solid #454C53;background:#151719;color:#F5F5F0;font:inherit}
.cl9-mg-row input:focus{outline:none;border-color:#B9F36B;box-shadow:0 0 0 3px rgba(185,243,107,.25)}
.cl9-magic button{height:44px;padding:0 16px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.cl9-magic button:disabled{background:#2B3136;color:#7A828A;cursor:not-allowed}
.cl9-magic button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
.cl9-mg-err{min-height:18px;margin:8px 0 0!important;color:#FF8A8A!important;font-size:13px!important}
.cl9-magic-sent{text-align:center;outline:none}
.cl9-mg-icon{width:56px;height:56px;margin:0 auto 12px;border-radius:16px;display:grid;place-items:center;font-size:26px;background:rgba(185,243,107,.12);color:#B9F36B}
@media(max-width:480px){.cl9-magic{max-width:100%}.cl9-magic,.cl9-magic *{box-sizing:border-box}}
@media (prefers-reduced-motion:reduce){.cl9-magic,.cl9-magic *,.cl9-magic::before,.cl9-magic::after,.cl9-magic *::before,.cl9-magic *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-magic]');if(!w)return;var form=w.querySelector('[data-step=form]'),sent=w.querySelector('[data-step=sent]'),input=w.querySelector('input'),err=w.querySelector('.cl9-mg-err'),resend=w.querySelector('[data-resend]'),left=w.querySelector('[data-left]'),timer;
function countdown(){var n=30;resend.disabled=true;left.textContent=n;resend.innerHTML='Resend in <span data-left>'+n+'</span>s';left=resend.querySelector('[data-left]');clearInterval(timer);timer=setInterval(function(){n--;if(n<=0){clearInterval(timer);resend.disabled=false;resend.textContent='Resend link';}else left.textContent=n;},1000);}
form.addEventListener('submit',function(e){e.preventDefault();if(!input.checkValidity()){err.textContent='Enter a valid email address.';input.setAttribute('aria-invalid','true');input.focus();return;}
input.removeAttribute('aria-invalid');err.textContent='';w.querySelector('[data-email]').textContent=input.value;form.hidden=true;sent.hidden=false;sent.focus();countdown();});
resend.addEventListener('click',function(){countdown();});
})();`,
tw:`<div class="w-full max-w-md rounded-[20px] border border-[#343A3F] bg-[#22272B] p-7 font-sans text-[#F5F5F0]" data-magic>
  <form data-step="form">
    <h2 class="mb-1.5 text-[22px] font-bold">Sign in with a link</h2>
    <p class="mb-4 text-sm text-[#A3AAB0]">We will email you a one-time sign-in link. No password needed.</p>
    <label for="cl9-mg-email" class="mb-1.5 block text-[13px] font-semibold">Email address</label>
    <div class="flex gap-2"><input id="cl9-mg-email" type="email" autocomplete="email" required placeholder="you@company.com" class="h-11 min-w-0 flex-1 rounded-[10px] border border-[#454C53] bg-[#151719] px-3 outline-none focus:border-[#B9F36B] focus:ring-4 focus:ring-[#B9F36B]/25"><button type="submit" class="h-11 rounded-[10px] bg-[#B9F36B] px-4 text-sm font-bold text-[#151719]">Send link</button></div>
    <p class="cl9-mg-err mt-2 min-h-[18px] text-[13px] text-[#FF8A8A]" role="alert"></p>
  </form>
  <div data-step="sent" hidden tabindex="-1" class="text-center outline-none">
    <div aria-hidden="true" class="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-[#B9F36B]/10 text-2xl text-[#B9F36B]">&#9993;</div>
    <h2 class="mb-1.5 text-[22px] font-bold">Check your inbox</h2>
    <p class="mb-4 text-sm text-[#A3AAB0]">We sent a link to <b data-email></b>. It expires in 15 minutes.</p>
    <button type="button" data-resend disabled class="h-11 rounded-[10px] bg-[#B9F36B] px-4 text-sm font-bold text-[#151719] disabled:bg-[#2B3136] disabled:text-[#7A828A]">Resend in <span data-left>30</span>s</button>
  </div>
</div>`});

R({c:'auth', n:'Two-Factor Code Input', d:'Six-digit verification code boxes with auto-advance, backspace, arrow keys and paste support. Uses one-time-code autocomplete.', l:'Advanced', s:'.cl9-otp', p:'center',
h:`<form class="cl9-otp" data-otp novalidate>
  <h2 id="cl9-otp-h">Enter the 6-digit code</h2>
  <p id="cl9-otp-d">We sent it to the authenticator app on your phone.</p>
  <fieldset aria-labelledby="cl9-otp-h" aria-describedby="cl9-otp-d"><legend class="cl9-sr">Verification code</legend>
    <div class="cl9-otp-boxes">
      <input inputmode="numeric" maxlength="1" autocomplete="one-time-code" aria-label="Digit 1">
      <input inputmode="numeric" maxlength="1" aria-label="Digit 2">
      <input inputmode="numeric" maxlength="1" aria-label="Digit 3">
      <span aria-hidden="true">&ndash;</span>
      <input inputmode="numeric" maxlength="1" aria-label="Digit 4">
      <input inputmode="numeric" maxlength="1" aria-label="Digit 5">
      <input inputmode="numeric" maxlength="1" aria-label="Digit 6">
    </div></fieldset>
  <button type="submit" disabled>Verify</button>
  <p class="cl9-otp-msg" role="status"></p>
</form>`,
css:`.cl9-otp{width:min(420px,100%);padding:28px;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif;text-align:center}
.cl9-otp h2{margin:0 0 6px;font:700 22px/1.2 "Space Grotesk",Inter,sans-serif}
.cl9-otp p{margin:0 0 18px;color:#A3AAB0;font-size:14px}
.cl9-otp fieldset{border:0;margin:0;padding:0}
.cl9-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cl9-otp-boxes{display:flex;justify-content:center;align-items:center;gap:8px}
.cl9-otp-boxes span{color:#7A828A}
.cl9-otp-boxes input{width:46px;height:56px;border-radius:12px;border:1px solid #454C53;background:#151719;color:#F5F5F0;text-align:center;font:700 22px/1 "JetBrains Mono",ui-monospace,monospace}
.cl9-otp-boxes input:focus{outline:none;border-color:#B9F36B;box-shadow:0 0 0 3px rgba(185,243,107,.25)}
.cl9-otp button{margin-top:20px;width:100%;height:46px;border:0;border-radius:11px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}
.cl9-otp button:disabled{background:#2B3136;color:#7A828A;cursor:not-allowed}
.cl9-otp-msg{min-height:18px;margin:12px 0 0!important;color:#B9F36B!important}
@media (max-width:380px){.cl9-otp-boxes input{width:38px;height:48px}}
@media(max-width:480px){.cl9-otp{max-width:100%}.cl9-otp,.cl9-otp *{box-sizing:border-box}}`,
js:`(function(){
var f=document.querySelector('[data-otp]');if(!f)return;var boxes=[].slice.call(f.querySelectorAll('input')),btn=f.querySelector('button'),msg=f.querySelector('.cl9-otp-msg');
function sync(){var code=boxes.map(function(b){return b.value}).join('');btn.disabled=code.length!==6;return code;}
boxes.forEach(function(b,i){
  b.addEventListener('input',function(){b.value=b.value.replace(/\\D/g,'').slice(-1);if(b.value&&boxes[i+1])boxes[i+1].focus();sync();});
  b.addEventListener('keydown',function(e){if(e.key==='Backspace'&&!b.value&&boxes[i-1]){boxes[i-1].focus();boxes[i-1].value='';sync();e.preventDefault();}
    if(e.key==='ArrowLeft'&&boxes[i-1]){boxes[i-1].focus();e.preventDefault();}if(e.key==='ArrowRight'&&boxes[i+1]){boxes[i+1].focus();e.preventDefault();}});
  b.addEventListener('paste',function(e){var t=(e.clipboardData||window.clipboardData).getData('text').replace(/\\D/g,'').slice(0,6);if(!t)return;e.preventDefault();
    t.split('').forEach(function(ch,j){if(boxes[j])boxes[j].value=ch;});(boxes[Math.min(t.length,5)]).focus();sync();});
});
f.addEventListener('submit',function(e){e.preventDefault();msg.textContent='Code '+sync()+' accepted (demo).';});
})();`});

/* ================= DASHBOARDS ================= */
R({c:'dashboards', n:'Analytics Stat Dashboard', d:'Four KPI cards with trend badges and an SVG bar chart that has a text summary for screen readers.', l:'Medium', s:'.cl9-dash', p:'full',
h:`<section class="cl9-dash" aria-labelledby="cl9-dash-h">
  <header class="cl9-dash-top"><h2 id="cl9-dash-h">Overview</h2><span class="cl9-dash-range">Last 30 days</span></header>
  <ul class="cl9-kpis">
    <li><span>Visitors</span><b>18,240</b><em class="up">+12.4%</em></li>
    <li><span>Sign-ups</span><b>1,312</b><em class="up">+8.1%</em></li>
    <li><span>Conversion</span><b>7.2%</b><em class="down">&minus;0.4 pts</em></li>
    <li><span>Revenue</span><b>$24.9k</b><em class="up">+18.0%</em></li>
  </ul>
  <figure class="cl9-chart">
    <figcaption>Weekly sign-ups</figcaption>
    <svg viewBox="0 0 320 120" role="img" aria-labelledby="cl9-chart-t"><title id="cl9-chart-t">Sign-ups per week: 210, 260, 240, 310, 290</title>
      <g class="cl9-bars"><rect x="12" y="50" width="40" height="60" rx="6"/><rect x="76" y="36" width="40" height="74" rx="6"/><rect x="140" y="42" width="40" height="68" rx="6"/><rect x="204" y="22" width="40" height="88" rx="6"/><rect class="cl9-hi" x="268" y="28" width="40" height="82" rx="6"/></g>
    </svg>
  </figure>
</section>`,
css:`.cl9-dash{max-width:960px;margin:0 auto;padding:32px 20px;font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.cl9-dash-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}
.cl9-dash-top h2{margin:0;font:700 22px/1.2 "Space Grotesk",Inter,sans-serif}
.cl9-dash-range{font:500 12px ui-monospace,monospace;color:#A3AAB0;padding:6px 10px;border:1px solid #343A3F;border-radius:8px}
.cl9-kpis{list-style:none;margin:0 0 14px;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.cl9-kpis li{display:flex;flex-direction:column;gap:4px;padding:16px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.cl9-kpis span{font-size:13px;color:#A3AAB0}
.cl9-kpis b{font:700 26px/1.1 "Space Grotesk",Inter,sans-serif}
.cl9-kpis em{font-style:normal;font:600 12px ui-monospace,monospace;width:max-content;padding:3px 7px;border-radius:6px}
.cl9-kpis .up{color:#B9F36B;background:rgba(185,243,107,.12)}
.cl9-kpis .down{color:#FF8A8A;background:rgba(255,138,138,.12)}
.cl9-chart{margin:0;padding:16px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.cl9-chart figcaption{font-size:13px;color:#A3AAB0;margin-bottom:8px}
.cl9-chart svg{width:100%;height:auto;display:block}
.cl9-bars rect{fill:#343A3F}
.cl9-bars .cl9-hi{fill:#B9F36B}
@media (max-width:720px){.cl9-kpis{grid-template-columns:1fr 1fr}}`,
js:``,
tw:`<section class="mx-auto max-w-4xl px-5 py-8 font-sans text-[#F5F5F0]" aria-labelledby="dash-h">
  <header class="mb-4 flex items-center justify-between"><h2 id="dash-h" class="text-[22px] font-bold">Overview</h2><span class="rounded-lg border border-[#343A3F] px-2.5 py-1.5 font-mono text-xs text-[#A3AAB0]">Last 30 days</span></header>
  <ul class="mb-3.5 grid grid-cols-2 gap-3 md:grid-cols-4">
    <li class="flex flex-col gap-1 rounded-2xl border border-[#343A3F] bg-[#22272B] p-4"><span class="text-[13px] text-[#A3AAB0]">Visitors</span><b class="text-[26px] font-bold">18,240</b><em class="w-max rounded-md bg-[#B9F36B]/10 px-1.5 py-0.5 font-mono text-xs not-italic text-[#B9F36B]">+12.4%</em></li>
    <li class="flex flex-col gap-1 rounded-2xl border border-[#343A3F] bg-[#22272B] p-4"><span class="text-[13px] text-[#A3AAB0]">Sign-ups</span><b class="text-[26px] font-bold">1,312</b><em class="w-max rounded-md bg-[#B9F36B]/10 px-1.5 py-0.5 font-mono text-xs not-italic text-[#B9F36B]">+8.1%</em></li>
    <li class="flex flex-col gap-1 rounded-2xl border border-[#343A3F] bg-[#22272B] p-4"><span class="text-[13px] text-[#A3AAB0]">Conversion</span><b class="text-[26px] font-bold">7.2%</b><em class="w-max rounded-md bg-[#FF8A8A]/10 px-1.5 py-0.5 font-mono text-xs not-italic text-[#FF8A8A]">&minus;0.4 pts</em></li>
    <li class="flex flex-col gap-1 rounded-2xl border border-[#343A3F] bg-[#22272B] p-4"><span class="text-[13px] text-[#A3AAB0]">Revenue</span><b class="text-[26px] font-bold">$24.9k</b><em class="w-max rounded-md bg-[#B9F36B]/10 px-1.5 py-0.5 font-mono text-xs not-italic text-[#B9F36B]">+18.0%</em></li>
  </ul>
  <figure class="rounded-2xl border border-[#343A3F] bg-[#22272B] p-4"><figcaption class="mb-2 text-[13px] text-[#A3AAB0]">Weekly sign-ups</figcaption>
    <svg viewBox="0 0 320 120" role="img" aria-labelledby="tw-chart-t" class="block h-auto w-full"><title id="tw-chart-t">Sign-ups per week: 210, 260, 240, 310, 290</title><g class="fill-[#343A3F]"><rect x="12" y="50" width="40" height="60" rx="6"/><rect x="76" y="36" width="40" height="74" rx="6"/><rect x="140" y="42" width="40" height="68" rx="6"/><rect x="204" y="22" width="40" height="88" rx="6"/><rect x="268" y="28" width="40" height="82" rx="6" class="fill-[#B9F36B]"/></g></svg>
  </figure>
</section>`});

R({c:'dashboards', n:'Revenue Sparkline Card', d:'Compact metric card with an SVG sparkline that draws in once, a period switcher and an accessible text summary.', l:'Medium', s:'.cl9-spark', p:'center',
h:`<article class="cl9-spark" data-spark>
  <header><span>Monthly revenue</span><div class="cl9-spark-seg" role="group" aria-label="Period"><button type="button" aria-pressed="true" data-p="6">6M</button><button type="button" aria-pressed="false" data-p="12">12M</button></div></header>
  <b class="cl9-spark-v" data-v>$42,180</b>
  <p class="cl9-spark-d"><em>+9.6%</em> vs previous period</p>
  <svg viewBox="0 0 240 64" preserveAspectRatio="none" role="img" aria-label="Revenue trend"><path class="cl9-spark-fill" data-fill d=""/><path class="cl9-spark-line" data-line d=""/></svg>
</article>`,
css:`.cl9-spark{width:min(340px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cl9-spark header{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:#A3AAB0}
.cl9-spark-seg{display:flex;gap:2px;padding:2px;border-radius:8px;background:#151719}
.cl9-spark-seg button{border:0;background:none;color:#A3AAB0;font:600 12px Inter,sans-serif;padding:4px 8px;border-radius:6px;cursor:pointer}
.cl9-spark-seg button[aria-pressed=true]{background:#2B3136;color:#F5F5F0}
.cl9-spark-seg button:focus-visible{outline:2px solid #B9F36B}
.cl9-spark-v{display:block;margin-top:10px;font:700 30px/1 "Space Grotesk",Inter,sans-serif}
.cl9-spark-d{margin:6px 0 12px;font-size:13px;color:#A3AAB0}
.cl9-spark-d em{font-style:normal;color:#B9F36B;font-weight:600}
.cl9-spark svg{width:100%;height:64px;display:block;overflow:visible}
.cl9-spark-line{fill:none;stroke:#B9F36B;stroke-width:2.5;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:600;stroke-dashoffset:600;animation:cl9-draw 1.2s ease forwards}
.cl9-spark-fill{fill:rgba(185,243,107,.12)}
@keyframes cl9-draw{to{stroke-dashoffset:0}}
@media (prefers-reduced-motion:reduce){.cl9-spark-line{animation:none;stroke-dashoffset:0}}
@media(max-width:480px){.cl9-spark{max-width:100%}.cl9-spark,.cl9-spark *{box-sizing:border-box}}`,
js:`(function(){
var card=document.querySelector('[data-spark]');if(!card)return;
var data={6:[28,31,30,35,38,42],12:[18,20,22,21,24,26,28,31,30,35,38,42]},totals={6:'$42,180',12:'$73,920'},svg=card.querySelector('svg');
function draw(p){var d=data[p],max=Math.max.apply(null,d),min=Math.min.apply(null,d),w=240,h=60;
var pts=d.map(function(v,i){return [i*(w/(d.length-1)),h-((v-min)/(max-min||1))*(h-8)-2]});
var line='M'+pts.map(function(pt){return pt[0].toFixed(1)+' '+pt[1].toFixed(1)}).join(' L');
var l=card.querySelector('[data-line]');l.setAttribute('d',line);card.querySelector('[data-fill]').setAttribute('d',line+' L240 64 L0 64 Z');
l.style.animation='none';l.getBoundingClientRect();l.style.animation='';
card.querySelector('[data-v]').textContent=totals[p];svg.setAttribute('aria-label','Revenue trend over '+p+' months, rising from '+d[0]+'k to '+d[d.length-1]+'k');}
card.querySelectorAll('[data-p]').forEach(function(b){b.addEventListener('click',function(){card.querySelectorAll('[data-p]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});draw(b.getAttribute('data-p'));});});
draw('6');
})();`});

R({c:'dashboards', n:'Activity Feed Panel', d:'Timeline-style activity feed with avatars, relative times, unread markers and a "mark all read" action.', l:'Easy', s:'.cl9-feed', p:'center',
h:`<section class="cl9-feed" aria-labelledby="cl9-feed-h" data-feed>
  <header><h2 id="cl9-feed-h">Activity</h2><button type="button" data-readall>Mark all read</button></header>
  <ol>
    <li class="unread"><span class="cl9-av" style="background:#A78BFA">MJ</span><p><b>Maya J.</b> published <a href="#">Spring Launch page</a><time datetime="PT5M">5 min ago</time></p></li>
    <li class="unread"><span class="cl9-av" style="background:#3D8BFF">RT</span><p><b>Ravi T.</b> commented on <a href="#">Pricing v3</a><time datetime="PT1H">1 h ago</time></p></li>
    <li><span class="cl9-av" style="background:#F5C76B">LS</span><p><b>Lena S.</b> invited 2 teammates<time datetime="PT3H">3 h ago</time></p></li>
    <li><span class="cl9-av" style="background:#5EE7F5">AO</span><p><b>Ade O.</b> exported <a href="#">Brand tokens</a><time datetime="P1D">Yesterday</time></p></li>
  </ol>
  <p class="cl9-feed-s" role="status"></p>
</section>`,
css:`.cl9-feed{width:min(420px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cl9-feed header{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}
.cl9-feed h2{margin:0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cl9-feed header button{border:0;background:none;color:#B9F36B;font:600 13px Inter,sans-serif;cursor:pointer;padding:6px;border-radius:6px}
.cl9-feed header button:focus-visible{outline:2px solid #B9F36B}
.cl9-feed ol{list-style:none;margin:0;padding:0}
.cl9-feed li{position:relative;display:flex;gap:12px;padding:12px 8px 12px 14px;border-radius:12px}
.cl9-feed li+li{border-top:1px solid #2B3136}
.cl9-feed li.unread::before{content:"";position:absolute;left:2px;top:24px;width:6px;height:6px;border-radius:50%;background:#B9F36B}
.cl9-av{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;color:#151719;font:700 12px Inter,sans-serif}
.cl9-feed p{margin:0;font-size:14px;line-height:1.45;color:#C9CDD1}
.cl9-feed p b{color:#F5F5F0}
.cl9-feed a{color:#B9F36B;text-decoration:none}
.cl9-feed a:hover,.cl9-feed a:focus-visible{text-decoration:underline}
.cl9-feed time{display:block;font-size:12px;color:#7A828A;margin-top:2px}
.cl9-feed-s{margin:0;font-size:12.5px;color:#A3AAB0;min-height:16px}
@media(max-width:480px){.cl9-feed{max-width:100%}.cl9-feed,.cl9-feed *{box-sizing:border-box}}`,
js:`(function(){
var f=document.querySelector('[data-feed]');if(!f)return;
f.querySelector('[data-readall]').addEventListener('click',function(){var n=f.querySelectorAll('li.unread').length;f.querySelectorAll('li.unread').forEach(function(li){li.classList.remove('unread')});f.querySelector('.cl9-feed-s').textContent=n?n+' item'+(n>1?'s':'')+' marked as read.':'Nothing new.';});
})();`});

R({c:'dashboards', n:'Dashboard Sidebar Layout', d:'App shell with a collapsible sidebar (remembers state), current-page highlighting and a responsive content area.', l:'Advanced', s:'.cl9-shell', p:'full',
h:`<div class="cl9-shell" data-shell>
  <aside class="cl9-side" id="cl9-side" aria-label="Main">
    <div class="cl9-logo"><span>c</span><b>Acme</b></div>
    <nav><a href="#" aria-current="page"><i>&#9632;</i><b>Overview</b></a><a href="#"><i>&#9650;</i><b>Reports</b></a><a href="#"><i>&#9679;</i><b>Customers</b></a><a href="#"><i>&#9670;</i><b>Settings</b></a></nav>
  </aside>
  <div class="cl9-main">
    <header class="cl9-bar"><button type="button" class="cl9-burger" aria-controls="cl9-side" aria-expanded="true" data-collapse>&#9776;<span class="cl9-sr">Toggle sidebar</span></button><h1>Overview</h1></header>
    <div class="cl9-content"><div></div><div></div><div></div><div class="wide"></div></div>
  </div>
</div>`,
css:`.cl9-shell{display:flex;min-height:420px;background:#151719;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cl9-side{width:220px;flex:none;padding:16px 10px;border-right:1px solid #2B3136;background:#1A1D20;transition:width .25s ease;overflow:hidden}
.cl9-logo{display:flex;align-items:center;gap:10px;padding:4px 8px 18px}
.cl9-logo span{display:grid;place-items:center;width:30px;height:30px;flex:none;border-radius:9px;background:#B9F36B;color:#151719;font:800 16px "Space Grotesk",sans-serif}
.cl9-side nav{display:flex;flex-direction:column;gap:2px}
.cl9-side a{display:flex;align-items:center;gap:12px;padding:10px;border-radius:10px;color:#A3AAB0;text-decoration:none;white-space:nowrap;font-size:14px}
.cl9-side a i{font-style:normal;width:16px;text-align:center;flex:none;font-size:11px}
.cl9-side a:hover{background:#22272B;color:#F5F5F0}
.cl9-side a[aria-current=page]{background:rgba(185,243,107,.12);color:#F5F5F0;box-shadow:inset 2px 0 0 #B9F36B}
.cl9-side a:focus-visible,.cl9-burger:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cl9-shell.collapsed .cl9-side{width:62px}
.cl9-shell.collapsed .cl9-side b{opacity:0}
.cl9-main{flex:1;min-width:0}
.cl9-bar{display:flex;align-items:center;gap:12px;padding:14px 20px;border-bottom:1px solid #2B3136}
.cl9-bar h1{margin:0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cl9-burger{width:36px;height:36px;border:1px solid #343A3F;border-radius:9px;background:#22272B;color:#F5F5F0;cursor:pointer;font-size:16px}
.cl9-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cl9-content{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:20px}
.cl9-content div{height:110px;border-radius:14px;background:#22272B;border:1px solid #2B3136}
.cl9-content .wide{grid-column:1/-1;height:180px}
@media (max-width:640px){.cl9-side{width:62px}.cl9-side b{opacity:0}.cl9-content{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.cl9-side{transition:none}}`,
js:`(function(){
var s=document.querySelector('[data-shell]');if(!s)return;var b=s.querySelector('[data-collapse]'),KEY='cl9-shell-collapsed';
function set(c){s.classList.toggle('collapsed',c);b.setAttribute('aria-expanded',String(!c));try{localStorage.setItem(KEY,c?'1':'0')}catch(e){}}
try{set(localStorage.getItem(KEY)==='1')}catch(e){}
b.addEventListener('click',function(){set(!s.classList.contains('collapsed'))});
s.querySelectorAll('.cl9-side a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();s.querySelectorAll('.cl9-side a').forEach(function(x){x.removeAttribute('aria-current')});a.setAttribute('aria-current','page');s.querySelector('.cl9-bar h1').textContent=a.textContent.replace(/^\\W+/,'');});});
})();`});

/* ================= EMPTY STATES ================= */
R({c:'empty', n:'Empty Inbox State', d:'Friendly zero-messages state with an original line illustration, one clear next step and a secondary link.', l:'Easy', s:'.cl9-empty', p:'center',
h:`<section class="cl9-empty" aria-labelledby="cl9-empty-h">
  <svg class="cl9-empty-art" viewBox="0 0 160 120" aria-hidden="true"><rect x="22" y="34" width="116" height="70" rx="12"/><path d="M22 70h34l8 12h32l8-12h34"/><path class="cl9-spark1" d="M120 16l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><circle class="cl9-spark2" cx="40" cy="20" r="4"/></svg>
  <h2 id="cl9-empty-h">You're all caught up</h2>
  <p>New messages from customers will land here. Turn on notifications so you don't miss one.</p>
  <div class="cl9-empty-acts"><a href="#" class="cl9-btn-pri">Turn on notifications</a><a href="#" class="cl9-btn-link">View archive</a></div>
</section>`,
css:`.cl9-empty{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;width:min(440px,100%);padding:36px 28px;border-radius:20px;border:1px dashed #454C53;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cl9-empty-art{width:150px;height:auto;margin-bottom:6px}
.cl9-empty-art rect,.cl9-empty-art path{fill:none;stroke:#7A828A;stroke-width:3;stroke-linejoin:round}
.cl9-empty-art .cl9-spark1{fill:#B9F36B;stroke:none;transform-origin:120px 27px;animation:cl9-twinkle 2.4s ease-in-out infinite}
.cl9-empty-art .cl9-spark2{fill:#A78BFA}
@keyframes cl9-twinkle{50%{transform:scale(.7);opacity:.6}}
.cl9-empty h2{margin:0;font:700 22px/1.2 "Space Grotesk",Inter,sans-serif}
.cl9-empty p{margin:0;color:#A3AAB0;font-size:15px;line-height:1.55}
.cl9-empty-acts{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px}
.cl9-btn-pri{padding:11px 16px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:600;text-decoration:none;font-size:14px}
.cl9-btn-link{padding:11px 10px;color:#A3AAB0;text-decoration:underline;font-size:14px}
.cl9-btn-pri:focus-visible,.cl9-btn-link:focus-visible{outline:2px solid #B9F36B;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.cl9-empty-art .cl9-spark1{animation:none}}
@media(max-width:480px){.cl9-empty{max-width:100%}.cl9-empty,.cl9-empty *{box-sizing:border-box}}`,
js:``,
tw:`<section class="flex w-full max-w-md flex-col items-center gap-2.5 rounded-[20px] border border-dashed border-[#454C53] px-7 py-9 text-center font-sans text-[#F5F5F0]" aria-labelledby="empty-h">
  <svg class="mb-1.5 h-auto w-[150px]" viewBox="0 0 160 120" aria-hidden="true" fill="none" stroke="#7A828A" stroke-width="3" stroke-linejoin="round"><rect x="22" y="34" width="116" height="70" rx="12"/><path d="M22 70h34l8 12h32l8-12h34"/><path d="M120 16l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#B9F36B" stroke="none" class="origin-center motion-safe:animate-pulse"/><circle cx="40" cy="20" r="4" fill="#A78BFA" stroke="none"/></svg>
  <h2 id="empty-h" class="text-[22px] font-bold">You're all caught up</h2>
  <p class="text-[15px] leading-relaxed text-[#A3AAB0]">New messages from customers will land here. Turn on notifications so you don't miss one.</p>
  <div class="mt-2 flex flex-wrap justify-center gap-2.5"><a href="#" class="rounded-[10px] bg-[#B9F36B] px-4 py-2.5 text-sm font-semibold text-[#151719]">Turn on notifications</a><a href="#" class="px-2.5 py-2.5 text-sm text-[#A3AAB0] underline">View archive</a></div>
</section>`});

R({c:'empty', n:'No Search Results State', d:'Search empty state that repeats the query, suggests spelling fixes and offers one-click alternative searches.', l:'Easy', s:'.cl9-nores', p:'center',
h:`<section class="cl9-nores" data-nores aria-live="polite">
  <div class="cl9-nores-ic" aria-hidden="true">?</div>
  <h2>No results for "<span data-q>dashbord</span>"</h2>
  <p>Check the spelling or try a broader word.</p>
  <p class="cl9-nores-try">Try: <button type="button" data-s="dashboard">dashboard</button><button type="button" data-s="analytics">analytics</button><button type="button" data-s="reports">reports</button></p>
</section>`,
css:`.cl9-nores{width:min(460px,100%);text-align:center;padding:32px 24px;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cl9-nores-ic{width:56px;height:56px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;border:2px dashed #454C53;color:#A3AAB0;font:700 22px "Space Grotesk",sans-serif}
.cl9-nores h2{margin:0 0 6px;font:700 20px/1.3 "Space Grotesk",Inter,sans-serif;word-break:break-word}
.cl9-nores p{margin:0 0 12px;color:#A3AAB0;font-size:14.5px}
.cl9-nores-try{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center}
.cl9-nores button{padding:7px 12px;border-radius:999px;border:1px solid #454C53;background:#22272B;color:#F5F5F0;font:500 13px Inter,sans-serif;cursor:pointer}
.cl9-nores button:hover{border-color:#B9F36B;color:#B9F36B}
.cl9-nores button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media(max-width:480px){.cl9-nores{max-width:100%}.cl9-nores,.cl9-nores *{box-sizing:border-box}}`,
js:`(function(){
var w=document.querySelector('[data-nores]');if(!w)return;
w.querySelectorAll('[data-s]').forEach(function(b){b.addEventListener('click',function(){w.querySelector('[data-q]').textContent=b.getAttribute('data-s');w.querySelector('h2').firstChild.textContent='Searching for "';setTimeout(function(){w.querySelector('h2').firstChild.textContent='Showing results for "';},500);});});
})();`,
tw:`<section class="w-full max-w-md px-6 py-8 text-center font-sans text-[#F5F5F0]" data-nores aria-live="polite">
  <div class="mx-auto mb-3.5 grid h-14 w-14 place-items-center rounded-full border-2 border-dashed border-[#454C53] text-[22px] font-bold text-[#A3AAB0]" aria-hidden="true">?</div>
  <h2 class="mb-1.5 break-words text-xl font-bold">No results for "<span data-q>dashbord</span>"</h2>
  <p class="mb-3 text-sm text-[#A3AAB0]">Check the spelling or try a broader word.</p>
  <p class="flex flex-wrap items-center justify-center gap-2 text-sm text-[#A3AAB0]">Try: <button type="button" data-s="dashboard" class="rounded-full border border-[#454C53] bg-[#22272B] px-3 py-1.5 text-[13px] text-[#F5F5F0] hover:border-[#B9F36B] hover:text-[#B9F36B]">dashboard</button><button type="button" data-s="analytics" class="rounded-full border border-[#454C53] bg-[#22272B] px-3 py-1.5 text-[13px] text-[#F5F5F0] hover:border-[#B9F36B] hover:text-[#B9F36B]">analytics</button></p>
</section>`});

R({c:'empty', n:'First Project Empty State', d:'Onboarding empty state with three starting options as large, keyboard-friendly choice cards.', l:'Medium', s:'.cl9-first', p:'center',
h:`<section class="cl9-first" aria-labelledby="cl9-first-h">
  <h2 id="cl9-first-h">Create your first project</h2>
  <p>Pick a starting point. You can change everything later.</p>
  <div class="cl9-first-opts">
    <a href="#" class="cl9-opt"><span class="cl9-opt-ic" aria-hidden="true">+</span><b>Blank page</b><small>Start from an empty canvas</small></a>
    <a href="#" class="cl9-opt"><span class="cl9-opt-ic" aria-hidden="true">&#9638;</span><b>From a template</b><small>12 layouts ready to edit</small></a>
    <a href="#" class="cl9-opt"><span class="cl9-opt-ic" aria-hidden="true">&#8593;</span><b>Import</b><small>Bring an existing HTML page</small></a>
  </div>
</section>`,
css:`.cl9-first{width:min(640px,100%);text-align:center;padding:32px 20px;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cl9-first h2{margin:0 0 6px;font:700 24px/1.2 "Space Grotesk",Inter,sans-serif}
.cl9-first>p{margin:0 0 22px;color:#A3AAB0}
.cl9-first-opts{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.cl9-opt{display:flex;flex-direction:column;align-items:center;gap:6px;padding:22px 14px;border-radius:16px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;text-decoration:none;transition:border-color .2s,transform .2s}
.cl9-opt:hover,.cl9-opt:focus-visible{border-color:#B9F36B;transform:translateY(-2px)}
.cl9-opt:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cl9-opt-ic{display:grid;place-items:center;width:44px;height:44px;border-radius:12px;background:rgba(185,243,107,.12);color:#B9F36B;font-size:20px;font-weight:700;margin-bottom:4px}
.cl9-opt small{color:#A3AAB0;font-size:13px}
@media (max-width:560px){.cl9-first-opts{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.cl9-opt{transition:none}.cl9-opt:hover{transform:none}}
@media(max-width:480px){.cl9-first{max-width:100%}.cl9-first,.cl9-first *{box-sizing:border-box}}`,
js:``});

R({c:'empty', n:'Offline Error State', d:'Connection-lost state that detects when the browser comes back online and retries, with an honest status message.', l:'Medium', s:'.cl9-off', p:'center',
h:`<section class="cl9-off" data-offline role="status">
  <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 26a34 34 0 0 1 48 0M16 34a22 22 0 0 1 32 0M24 42a10 10 0 0 1 16 0"/><circle cx="32" cy="50" r="3"/><path class="cl9-off-x" d="M12 12l40 40"/></svg>
  <h2 data-title>You're offline</h2>
  <p data-msg>We'll keep your changes and sync when the connection is back.</p>
  <button type="button" data-retry>Try again</button>
</section>`,
css:`.cl9-off{width:min(400px,100%);text-align:center;padding:30px 24px;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;font-family:Inter,system-ui,sans-serif}
.cl9-off svg{width:64px;height:64px;margin-bottom:10px}
.cl9-off svg path,.cl9-off svg circle{fill:none;stroke:#A3AAB0;stroke-width:3.5;stroke-linecap:round}
.cl9-off svg circle{fill:#A3AAB0;stroke:none}
.cl9-off .cl9-off-x{stroke:#FF8A8A}
.cl9-off.online .cl9-off-x{display:none}
.cl9-off.online svg path{stroke:#B9F36B}
.cl9-off h2{margin:0 0 6px;font:700 20px "Space Grotesk",Inter,sans-serif}
.cl9-off p{margin:0 0 16px;color:#A3AAB0;font-size:14.5px}
.cl9-off button{height:42px;padding:0 18px;border-radius:10px;border:1px solid #454C53;background:#151719;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.cl9-off button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media(max-width:480px){.cl9-off{max-width:100%}.cl9-off,.cl9-off *{box-sizing:border-box}}`,
js:`(function(){
var w=document.querySelector('[data-offline]');if(!w)return;var t=w.querySelector('[data-title]'),m=w.querySelector('[data-msg]'),b=w.querySelector('[data-retry]');
function state(on){w.classList.toggle('online',on);t.textContent=on?'Back online':'You\\'re offline';m.textContent=on?'Everything is synced again.':'We\\'ll keep your changes and sync when the connection is back.';b.hidden=on;}
window.addEventListener('online',function(){state(true)});window.addEventListener('offline',function(){state(false)});
b.addEventListener('click',function(){b.textContent='Checking…';setTimeout(function(){b.textContent='Try again';state(navigator.onLine);if(navigator.onLine)return;m.textContent='Still offline. Check your Wi-Fi or mobile data.';},700);});
})();`});

/* ================= ACCORDIONS ================= */
R({c:'faq', n:'Plus-Minus Accordion', d:'Single-open accordion built on real buttons with aria-expanded and aria-controls, a rotating plus icon and smooth height.', l:'Medium', s:'.cl9-acc', p:'center',
h:`<div class="cl9-acc" data-acc>
  <h3><button type="button" aria-expanded="true" aria-controls="cl9-acc-1" id="cl9-acc-b1">How does the free plan work?<i aria-hidden="true"></i></button></h3>
  <div class="cl9-acc-p" id="cl9-acc-1" role="region" aria-labelledby="cl9-acc-b1"><div><p>Use every component and the playground for free, forever. Pro adds cloud sync and team features.</p></div></div>
  <h3><button type="button" aria-expanded="false" aria-controls="cl9-acc-2" id="cl9-acc-b2">Can I use components in client work?<i aria-hidden="true"></i></button></h3>
  <div class="cl9-acc-p" id="cl9-acc-2" role="region" aria-labelledby="cl9-acc-b2"><div><p>Yes. Paste them into any project, personal or commercial.</p></div></div>
  <h3><button type="button" aria-expanded="false" aria-controls="cl9-acc-3" id="cl9-acc-b3">Which builders are supported?<i aria-hidden="true"></i></button></h3>
  <div class="cl9-acc-p" id="cl9-acc-3" role="region" aria-labelledby="cl9-acc-b3"><div><p>Anything that accepts custom HTML: Systeme.io, WordPress, Webflow, Shopify, Wix and more.</p></div></div>
</div>`,
css:`.cl9-acc{width:min(560px,100%);font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.cl9-acc h3{margin:0}
.cl9-acc button{display:flex;justify-content:space-between;align-items:center;gap:16px;width:100%;padding:18px 4px;border:0;border-bottom:1px solid #343A3F;background:none;color:#F5F5F0;font:600 16px/1.4 Inter,sans-serif;text-align:left;cursor:pointer}
.cl9-acc button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px;border-radius:6px}
.cl9-acc i{position:relative;flex:none;width:22px;height:22px;border-radius:50%;background:rgba(185,243,107,.12)}
.cl9-acc i::before,.cl9-acc i::after{content:"";position:absolute;left:6px;right:6px;top:10px;height:2px;border-radius:1px;background:#B9F36B;transition:transform .25s ease}
.cl9-acc i::after{transform:rotate(90deg)}
.cl9-acc button[aria-expanded=true] i::after{transform:rotate(0)}
.cl9-acc-p{display:grid;grid-template-rows:0fr;transition:grid-template-rows .3s ease}
.cl9-acc-p>div{overflow:hidden}
.cl9-acc-p p{margin:0;padding:12px 4px 18px;color:#A3AAB0;line-height:1.6}
.cl9-acc button[aria-expanded=true]+.cl9-acc-p,.cl9-acc h3:has(button[aria-expanded=true])+.cl9-acc-p,.cl9-acc-p.open{grid-template-rows:1fr}
@media (prefers-reduced-motion:reduce){.cl9-acc-p,.cl9-acc i::before,.cl9-acc i::after{transition:none}}`,
js:`(function(){
var acc=document.querySelector('[data-acc]');if(!acc)return;var btns=[].slice.call(acc.querySelectorAll('button[aria-controls]'));
function set(b,open){b.setAttribute('aria-expanded',String(open));document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open',open);}
btns.forEach(function(b,i){set(b,b.getAttribute('aria-expanded')==='true');
  b.addEventListener('click',function(){var open=b.getAttribute('aria-expanded')!=='true';btns.forEach(function(x){set(x,false)});set(b,open);});
  b.addEventListener('keydown',function(e){var n=null;if(e.key==='ArrowDown')n=btns[(i+1)%btns.length];if(e.key==='ArrowUp')n=btns[(i-1+btns.length)%btns.length];if(e.key==='Home')n=btns[0];if(e.key==='End')n=btns[btns.length-1];if(n){e.preventDefault();n.focus();}});
});
})();`});

R({c:'faq', n:'Searchable FAQ Accordion', d:'FAQ list built on native details/summary with a live filter box and a result count for screen readers.', l:'Medium', s:'.cl9-sfaq', p:'center',
h:`<section class="cl9-sfaq" data-sfaq aria-labelledby="cl9-sfaq-h">
  <h2 id="cl9-sfaq-h">Questions</h2>
  <label for="cl9-sfaq-q" class="cl9-sr">Search questions</label>
  <input id="cl9-sfaq-q" type="search" placeholder="Search questions…" autocomplete="off">
  <p class="cl9-sfaq-c" aria-live="polite"></p>
  <details><summary>How do refunds work?</summary><p>Ask within 30 days for a full refund, no questions asked.</p></details>
  <details><summary>Do you offer team pricing?</summary><p>Yes, teams of five or more get volume pricing.</p></details>
  <details><summary>Is my data exported if I leave?</summary><p>You can export everything as JSON or ZIP at any time.</p></details>
  <details><summary>Can I change plans later?</summary><p>Upgrade or downgrade whenever you like; billing is prorated.</p></details>
</section>`,
css:`.cl9-sfaq{width:min(560px,100%);font-family:Inter,system-ui,sans-serif;color:#F5F5F0}
.cl9-sfaq h2{margin:0 0 12px;font:700 22px "Space Grotesk",Inter,sans-serif}
.cl9-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cl9-sfaq input{width:100%;height:44px;padding:0 14px;border-radius:12px;border:1px solid #454C53;background:#151719;color:#F5F5F0;font:inherit;box-sizing:border-box}
.cl9-sfaq input:focus{outline:none;border-color:#B9F36B;box-shadow:0 0 0 3px rgba(185,243,107,.25)}
.cl9-sfaq-c{margin:8px 0;min-height:18px;font-size:13px;color:#A3AAB0}
.cl9-sfaq details{border-bottom:1px solid #343A3F}
.cl9-sfaq summary{cursor:pointer;padding:16px 28px 16px 2px;font-weight:600;list-style:none;position:relative}
.cl9-sfaq summary::-webkit-details-marker{display:none}
.cl9-sfaq summary::after{content:"+";position:absolute;right:4px;top:12px;font-size:20px;color:#B9F36B}
.cl9-sfaq details[open] summary::after{content:"\\2212"}
.cl9-sfaq summary:focus-visible{outline:2px solid #B9F36B;outline-offset:2px;border-radius:6px}
.cl9-sfaq details p{margin:0 0 16px;color:#A3AAB0;line-height:1.6}
.cl9-sfaq mark{background:rgba(185,243,107,.25);color:inherit;border-radius:3px}`,
js:`(function(){
var w=document.querySelector('[data-sfaq]');if(!w)return;var q=w.querySelector('input'),c=w.querySelector('.cl9-sfaq-c'),items=[].slice.call(w.querySelectorAll('details'));
q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),n=0;items.forEach(function(d){var hit=!v||d.textContent.toLowerCase().indexOf(v)!==-1;d.hidden=!hit;if(hit)n++;if(v&&hit)d.open=true;});
c.textContent=v?(n?n+' question'+(n>1?'s':'')+' match':'No questions match. Try another word.'):'';});
})();`});

/* ================= LOADERS + BUTTONS ================= */
R({c:'loading', n:'Orbit Dots Loader', d:'Three dots orbiting a centre, with a visually hidden "Loading" label and a static fallback for reduced motion.', l:'Easy', s:'.cl9-orbit', p:'center',
h:`<div class="cl9-orbit" role="status"><span class="cl9-orbit-ring" aria-hidden="true"><i></i><i></i><i></i></span><span class="cl9-sr">Loading…</span></div>`,
css:`.cl9-orbit{display:inline-grid;place-items:center;width:64px;height:64px}
.cl9-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cl9-orbit-ring{position:relative;width:56px;height:56px;animation:cl9-orbit 1.4s cubic-bezier(.5,.1,.5,.9) infinite}
.cl9-orbit-ring i{position:absolute;width:12px;height:12px;border-radius:50%;background:#B9F36B;left:22px;top:0}
.cl9-orbit-ring i:nth-child(2){background:#A78BFA;left:4px;top:32px}
.cl9-orbit-ring i:nth-child(3){background:#5EE7F5;left:40px;top:32px}
@keyframes cl9-orbit{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cl9-orbit-ring{animation:none}.cl9-orbit-ring i{animation:cl9-fade 1.6s ease-in-out infinite}.cl9-orbit-ring i:nth-child(2){animation-delay:.3s}.cl9-orbit-ring i:nth-child(3){animation-delay:.6s}}
@keyframes cl9-fade{50%{opacity:.35}}`,
js:``});

R({c:'buttons', n:'Electric Blue Button', d:'Solid primary button with a crisp focus ring, pressed state and loading state. A good default call to action.', l:'Easy', s:'.cl9-eb', p:'center',
h:`<button type="button" class="cl9-eb" data-eb><span class="cl9-eb-t">Start free trial</span><span class="cl9-eb-spin" aria-hidden="true"></span></button>`,
css:`.cl9-eb{position:relative;display:inline-flex;align-items:center;gap:10px;height:48px;padding:0 22px;border:0;border-radius:12px;background:#3D8BFF;color:#fff;font:600 16px Inter,system-ui,sans-serif;cursor:pointer;box-shadow:0 1px 0 rgba(255,255,255,.25) inset,0 8px 20px rgba(61,139,255,.28);transition:background .2s,transform .1s,box-shadow .2s}
.cl9-eb:hover{background:#2F7BF0;box-shadow:0 1px 0 rgba(255,255,255,.25) inset,0 10px 26px rgba(61,139,255,.38)}
.cl9-eb:active{transform:translateY(1px)}
.cl9-eb:focus-visible{outline:3px solid #5EE7F5;outline-offset:3px}
.cl9-eb[aria-busy=true]{cursor:progress;opacity:.85}
.cl9-eb-spin{display:none;width:16px;height:16px;border-radius:50%;border:2px solid rgba(255,255,255,.4);border-top-color:#fff;animation:cl9-eb-r .7s linear infinite}
.cl9-eb[aria-busy=true] .cl9-eb-spin{display:inline-block}
@keyframes cl9-eb-r{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.cl9-eb{transition:none}.cl9-eb-spin{animation-duration:2s}}`,
js:`(function(){
var b=document.querySelector('[data-eb]');if(!b)return;b.addEventListener('click',function(){if(b.getAttribute('aria-busy')==='true')return;var t=b.querySelector('.cl9-eb-t');b.setAttribute('aria-busy','true');t.textContent='Starting…';setTimeout(function(){b.removeAttribute('aria-busy');t.textContent='Trial started';},1400);});
})();`,
tw:`<button type="button" data-eb class="relative inline-flex h-12 items-center gap-2.5 rounded-xl bg-[#3D8BFF] px-[22px] font-sans text-base font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_8px_20px_rgba(61,139,255,.28)] transition hover:bg-[#2F7BF0] active:translate-y-px focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-[#5EE7F5] aria-busy:cursor-progress aria-busy:opacity-85 motion-reduce:transition-none"><span class="cl9-eb-t">Start free trial</span></button>`});

R({c:'buttons', n:'Split Action Button', d:'Primary action with an attached menu of related actions. Menu supports arrow keys, Escape and returns focus.', l:'Advanced', s:'.cl9-split', p:'center',
h:`<div class="cl9-split" data-split>
  <button type="button" class="cl9-split-main">Publish</button>
  <button type="button" class="cl9-split-more" aria-haspopup="menu" aria-expanded="false" aria-controls="cl9-split-m" aria-label="More publish options"><span aria-hidden="true">&#9662;</span></button>
  <ul class="cl9-split-menu" id="cl9-split-m" role="menu" hidden>
    <li role="none"><button type="button" role="menuitem">Schedule…</button></li>
    <li role="none"><button type="button" role="menuitem">Publish as draft link</button></li>
    <li role="none"><button type="button" role="menuitem">Export HTML</button></li>
  </ul>
  <p class="cl9-split-s" role="status"></p>
</div>`,
css:`.cl9-split{position:relative;display:inline-flex;font-family:Inter,system-ui,sans-serif}
.cl9-split>button{height:44px;border:0;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}
.cl9-split-main{padding:0 18px;border-radius:11px 0 0 11px}
.cl9-split-more{width:40px;border-left:1px solid rgba(21,23,25,.25)!important;border-radius:0 11px 11px 0}
.cl9-split>button:hover{filter:brightness(1.05)}
.cl9-split>button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px;position:relative;z-index:1}
.cl9-split-menu{position:absolute;top:50px;right:0;min-width:210px;margin:0;padding:6px;list-style:none;border-radius:12px;background:#2B3136;border:1px solid #454C53;box-shadow:0 18px 40px rgba(0,0,0,.4);z-index:5}
.cl9-split-menu button{width:100%;padding:10px 12px;border:0;border-radius:8px;background:none;color:#F5F5F0;font:500 14px Inter,sans-serif;text-align:left;cursor:pointer}
.cl9-split-menu button:hover,.cl9-split-menu button:focus{background:#343A3F;outline:none}
.cl9-split-s{position:absolute;top:52px;left:0;margin:0;font-size:13px;color:#B9F36B;white-space:nowrap}`,
js:`(function(){
var w=document.querySelector('[data-split]');if(!w)return;var more=w.querySelector('.cl9-split-more'),menu=w.querySelector('[role=menu]'),items=[].slice.call(menu.querySelectorAll('[role=menuitem]')),s=w.querySelector('.cl9-split-s');
function open(){menu.hidden=false;more.setAttribute('aria-expanded','true');s.textContent='';items[0].focus();}
function close(f){menu.hidden=true;more.setAttribute('aria-expanded','false');if(f)more.focus();}
more.addEventListener('click',function(){menu.hidden?open():close(true)});
menu.addEventListener('keydown',function(e){var i=items.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();items[(i+1)%items.length].focus()}if(e.key==='ArrowUp'){e.preventDefault();items[(i-1+items.length)%items.length].focus()}if(e.key==='Escape'||e.key==='Tab'){e.preventDefault();close(true)}});
items.forEach(function(it){it.addEventListener('click',function(){close(true);s.textContent=it.textContent.replace('…','')+' (demo)';})});
w.querySelector('.cl9-split-main').addEventListener('click',function(){s.textContent='Published (demo)';});
document.addEventListener('click',function(e){if(!w.contains(e.target))close(false)});
})();`});
