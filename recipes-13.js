/* Codely — batch 3 (Dec 9 2026), file 4 of 4: Alerts & toasts, Modals & drawers, Loading & skeletons, Theme toggles.
   Conventions: class prefix cld-*, accent #B9F36B, violet #A78BFA, ink #151719, JS in an IIFE, reduced-motion fallbacks. */

/* ================= ALERTS & TOASTS ================= */
R({c:'alerts', n:'Undo Toast', d:'A "Message deleted" toast with an Undo button and a shrinking timer bar; pauses on hover and focus.', l:'Medium', s:'.cld-undo', p:'center', tags:['toast','undo','timer'],
h:`<div class="cld-undo" data-undo>
  <ul class="list"><li>Invoice #2041 <button type="button">Delete</button></li><li>Invoice #2042 <button type="button">Delete</button></li><li>Invoice #2043 <button type="button">Delete</button></li></ul>
  <div class="toast" role="status" hidden><span></span><button type="button" class="u">Undo</button><i class="t"></i></div>
</div>`,
css:`.cld-undo{box-sizing:border-box;width:min(420px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cld-undo .list{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:8px}
.cld-undo .list li{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.cld-undo .list button{padding:6px 12px;border-radius:8px;border:1px solid #343A3F;background:none;color:#FF7777;font:600 13px Inter,sans-serif;cursor:pointer}
.cld-undo .toast{position:relative;display:flex;align-items:center;gap:14px;padding:14px 16px;border-radius:12px;background:#F5F5F0;color:#151719;overflow:hidden;box-shadow:0 16px 40px rgba(0,0,0,.4);animation:cld-in .3s cubic-bezier(.2,.7,.2,1)}
.cld-undo .toast[hidden]{display:none}
.cld-undo .toast span{flex:1;font-weight:600}
.cld-undo .u{padding:6px 12px;border:0;border-radius:8px;background:#151719;color:#B9F36B;font:700 13px Inter,sans-serif;cursor:pointer}
.cld-undo .t{position:absolute;left:0;bottom:0;height:3px;width:100%;background:#A78BFA;transform-origin:left;animation:cld-t 5s linear forwards}
.cld-undo .toast:hover .t,.cld-undo .toast:focus-within .t{animation-play-state:paused}
.cld-undo button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes cld-in{from{opacity:0;transform:translateY(12px)}}@keyframes cld-t{to{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.cld-undo .toast{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-undo]');if(!w)return;
var list=w.querySelector('.list'),toast=w.querySelector('.toast'),msg=toast.querySelector('span'),bar=toast.querySelector('.t'),last=null;
function hide(){toast.hidden=true;last=null;}
bar.addEventListener('animationend',hide);
list.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var li=b.parentNode;last={li:li,next:li.nextSibling};msg.textContent=li.firstChild.textContent.trim()+' deleted';li.remove();toast.hidden=false;bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';});
toast.querySelector('.u').addEventListener('click',function(){if(!last)return;list.insertBefore(last.li,last.next);last.li.querySelector('button').focus();hide();});
})();`});

R({c:'alerts', n:'Toast Position Playground', d:'Fire toasts into any of six screen corners. Shows how to stack, auto-dismiss and close toasts per position.', l:'Advanced', s:'.cld-tpos', p:'full', tags:['toast','positions','stack'],
h:`<div class="cld-tpos" data-tpos>
  <div class="ctl" role="group" aria-label="Show a toast"><button type="button" data-p="tl">Top left</button><button type="button" data-p="tc">Top center</button><button type="button" data-p="tr">Top right</button><button type="button" data-p="bl">Bottom left</button><button type="button" data-p="bc">Bottom center</button><button type="button" data-p="br">Bottom right</button></div>
  <div class="zone tl" aria-live="polite"></div><div class="zone tc" aria-live="polite"></div><div class="zone tr" aria-live="polite"></div>
  <div class="zone bl" aria-live="polite"></div><div class="zone bc" aria-live="polite"></div><div class="zone br" aria-live="polite"></div>
</div>`,
css:`.cld-tpos{position:relative;min-height:420px;padding:24px;background:#151719;font:14px Inter,system-ui,sans-serif;overflow:hidden}
.cld-tpos .ctl{display:grid;grid-template-columns:repeat(3,auto);gap:8px;justify-content:center;margin-top:150px}
.cld-tpos .ctl button{padding:10px 14px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.cld-tpos .ctl button:hover{border-color:#B9F36B}
.cld-tpos button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cld-tpos .zone{position:absolute;display:flex;flex-direction:column;gap:8px;width:280px;pointer-events:none}
.cld-tpos .tl{top:16px;left:16px}.cld-tpos .tr{top:16px;right:16px}.cld-tpos .tc{top:16px;left:50%;transform:translateX(-50%)}
.cld-tpos .bl{bottom:16px;left:16px;flex-direction:column-reverse}.cld-tpos .br{bottom:16px;right:16px;flex-direction:column-reverse}.cld-tpos .bc{bottom:16px;left:50%;transform:translateX(-50%);flex-direction:column-reverse}
.cld-tpos .ts{pointer-events:auto;display:flex;align-items:center;gap:10px;padding:12px 12px 12px 14px;border-radius:12px;background:#22272B;border:1px solid #343A3F;border-left:3px solid #B9F36B;color:#F5F5F0;box-shadow:0 12px 30px rgba(0,0,0,.4);animation:cld-ts .3s cubic-bezier(.2,.7,.2,1)}
.cld-tpos .ts span{flex:1}
.cld-tpos .ts button{width:24px;height:24px;border:0;border-radius:50%;background:#2B3136;color:#F5F5F0;cursor:pointer}
.cld-tpos .ts.out{animation:cld-ts-o .25s forwards}
@keyframes cld-ts{from{opacity:0;transform:scale(.9)}}@keyframes cld-ts-o{to{opacity:0;transform:scale(.9)}}
@media (prefers-reduced-motion:reduce){.cld-tpos .ts,.cld-tpos .ts.out{animation:none}}
@media (max-width:640px){.cld-tpos .zone{width:calc(100% - 32px)}.cld-tpos .ctl{grid-template-columns:1fr 1fr}}`,
js:`(function(){
var w=document.querySelector('[data-tpos]');if(!w)return;var n=0;
function close(t){if(t.classList.contains('out'))return;t.classList.add('out');setTimeout(function(){t.remove()},250);}
w.querySelectorAll('[data-p]').forEach(function(b){b.addEventListener('click',function(){var z=w.querySelector('.zone.'+b.dataset.p),t=document.createElement('div');t.className='ts';t.innerHTML='<span></span><button type="button" aria-label="Dismiss">\\u00d7</button>';t.querySelector('span').textContent='Saved draft #'+(++n)+' ('+b.textContent+')';z.appendChild(t);
if(z.children.length>3)close(z.children[0]);t.querySelector('button').addEventListener('click',function(){close(t)});setTimeout(function(){close(t)},4000);})});
})();`});

R({c:'alerts', n:'Inline Callout Set', d:'Documentation-style callouts for Note, Tip, Warning and Danger with icons, titles and a left accent bar.', l:'Easy', s:'.cld-call', p:'center', tags:['callout','docs','admonition'],
h:`<div class="cld-call">
  <aside class="note" role="note"><b>&#8505; Note</b><p>Paste CSS into the page head for the fastest load.</p></aside>
  <aside class="tip" role="note"><b>&#10003; Tip</b><p>Use your Brand Kit to change the accent colour everywhere at once.</p></aside>
  <aside class="warn" role="note"><b>&#9888; Warning</b><p>Some builders strip &lt;script&gt; tags from text blocks. Use a code element.</p></aside>
  <aside class="danger" role="note"><b>&#10005; Danger</b><p>Never paste API keys into client-side code.</p></aside>
</div>`,
css:`.cld-call{box-sizing:border-box;display:grid;gap:10px;width:min(560px,100%);font:14px/1.5 Inter,system-ui,sans-serif}
.cld-call aside{padding:12px 16px;border-radius:10px;border-left:4px solid var(--c);background:color-mix(in srgb,var(--c) 10%,#22272B);color:#C9CDD1}
.cld-call b{display:block;margin-bottom:2px;color:var(--c);font-size:13.5px}
.cld-call p{margin:0}
.cld-call .note{--c:#5EE7F5}.cld-call .tip{--c:#B9F36B}.cld-call .warn{--c:#F5C76B}.cld-call .danger{--c:#FF7777}`, js:''});

R({c:'alerts', n:'Promo Banner with Action', d:'A full-width gradient banner with an icon, message, CTA button and a dismiss button that remembers the choice.', l:'Easy', s:'.cld-promo', p:'full', tags:['banner','promo','dismiss'],
h:`<div class="cld-promo" role="region" aria-label="Announcement" data-promo>
  <span class="ic" aria-hidden="true">&#127873;</span>
  <p><b>Holiday sale:</b> 40% off Pro until Dec 31.</p>
  <a href="#">Claim offer</a>
  <button type="button" aria-label="Dismiss announcement">&times;</button>
</div>`,
css:`.cld-promo{display:flex;align-items:center;gap:14px;padding:12px 16px 12px 20px;background:linear-gradient(90deg,#A78BFA,#B9F36B);color:#151719;font:14px Inter,system-ui,sans-serif}
.cld-promo .ic{font-size:20px}
.cld-promo p{flex:1;margin:0}
.cld-promo a{padding:8px 14px;border-radius:8px;background:#151719;color:#F5F5F0;font-weight:700;text-decoration:none;white-space:nowrap}
.cld-promo button{width:30px;height:30px;border:0;border-radius:50%;background:rgba(21,23,25,.15);color:#151719;font-size:18px;cursor:pointer}
.cld-promo a:focus-visible,.cld-promo button:focus-visible{outline:2px solid #151719;outline-offset:2px}
.cld-promo.out{animation:cld-promo .3s forwards}
@keyframes cld-promo{to{opacity:0;transform:translateY(-100%)}}
@media (prefers-reduced-motion:reduce){.cld-promo.out{animation:none;display:none}}
@media (max-width:560px){.cld-promo{flex-wrap:wrap}.cld-promo p{flex-basis:70%}}`,
js:`(function(){
var b=document.querySelector('[data-promo]');if(!b)return;
try{if(localStorage.getItem('cld-promo-x')){b.remove();return;}}catch(e){}
b.querySelector('button').addEventListener('click',function(){b.classList.add('out');try{localStorage.setItem('cld-promo-x','1')}catch(e){}setTimeout(function(){b.remove()},300);});
})();`});

R({c:'alerts', n:'Material Snackbar', d:'A compact bottom snackbar that slides up with a single action. Queues messages so they show one at a time.', l:'Medium', s:'.cld-snack', p:'full', tags:['snackbar','queue','toast'],
h:`<div class="cld-snack" data-snack>
  <div class="ctl"><button type="button" data-m="Photo archived">Archive</button><button type="button" data-m="Link copied to clipboard">Copy link</button><button type="button" data-m="Connection restored">Reconnect</button></div>
  <div class="bar" role="status" aria-live="polite"><span></span><button type="button">OK</button></div>
</div>`,
css:`.cld-snack{position:relative;min-height:240px;padding:24px;background:#151719;font:14px Inter,system-ui,sans-serif;overflow:hidden}
.cld-snack .ctl{display:flex;flex-wrap:wrap;gap:8px}
.cld-snack .ctl button{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 13.5px Inter,sans-serif;cursor:pointer}
.cld-snack .bar{position:absolute;left:50%;bottom:20px;display:flex;align-items:center;gap:20px;min-width:280px;max-width:calc(100% - 40px);padding:12px 12px 12px 18px;border-radius:10px;background:#F5F5F0;color:#151719;box-shadow:0 12px 30px rgba(0,0,0,.4);transform:translate(-50%,150%);transition:transform .3s cubic-bezier(.2,.7,.2,1)}
.cld-snack .bar.on{transform:translate(-50%,0)}
.cld-snack .bar span{flex:1}
.cld-snack .bar button{padding:6px 10px;border:0;border-radius:6px;background:none;color:#6B4FD8;font:700 13.5px Inter,sans-serif;cursor:pointer;text-transform:uppercase}
.cld-snack button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cld-snack .bar{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-snack]');if(!w)return;
var bar=w.querySelector('.bar'),sp=bar.querySelector('span'),q=[],busy=false,t;
function next(){if(!q.length){busy=false;return;}busy=true;sp.textContent=q.shift();bar.classList.add('on');t=setTimeout(done,3000);}
function done(){clearTimeout(t);bar.classList.remove('on');setTimeout(next,350);}
bar.querySelector('button').addEventListener('click',done);
w.querySelectorAll('[data-m]').forEach(function(b){b.addEventListener('click',function(){q.push(b.dataset.m);if(!busy)next();})});
})();`});

R({c:'alerts', n:'Session Timeout Warning', d:'An alert dialog that warns before a session expires with a live countdown, Stay signed in and Sign out buttons.', l:'Medium', s:'.cld-sess', p:'center', tags:['alertdialog','session','countdown'],
h:`<div class="cld-sess" data-sess>
  <button type="button" class="open">Simulate idle user</button>
  <div class="box" role="alertdialog" aria-modal="true" aria-labelledby="cld-sess-h" aria-describedby="cld-sess-d" hidden>
    <span class="ic" aria-hidden="true">&#9203;</span>
    <h2 id="cld-sess-h">Still there?</h2>
    <p id="cld-sess-d">For your security you will be signed out in <b>60</b> seconds.</p>
    <div class="act"><button type="button" class="stay">Stay signed in</button><button type="button" class="out">Sign out</button></div>
  </div>
  <p class="res" role="status"></p>
</div>`,
css:`.cld-sess{font:14px Inter,system-ui,sans-serif;color:#C9CDD1;text-align:center}
.cld-sess .open{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.cld-sess .box{box-sizing:border-box;width:min(380px,100%);margin-top:16px;padding:26px;border-radius:18px;background:#22272B;border:1px solid #F5C76B;box-shadow:0 0 0 6px rgba(245,199,107,.08);animation:cld-sess .3s ease}
.cld-sess .ic{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:50%;background:rgba(245,199,107,.14);font-size:24px}
.cld-sess h2{margin:12px 0 6px;color:#F5F5F0;font:700 20px "Space Grotesk",Inter,sans-serif}
.cld-sess p{margin:0}.cld-sess b{color:#F5C76B;font-variant-numeric:tabular-nums}
.cld-sess .act{display:flex;gap:8px;justify-content:center;margin-top:18px}
.cld-sess .act button{padding:10px 16px;border-radius:10px;font:700 14px Inter,sans-serif;cursor:pointer}
.cld-sess .stay{border:0;background:#B9F36B;color:#151719}.cld-sess .out{border:1px solid #343A3F;background:none;color:#F5F5F0}
.cld-sess button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
.cld-sess .res{min-height:20px;color:#B9F36B}
@keyframes cld-sess{from{opacity:0;transform:scale(.95)}}
@media (prefers-reduced-motion:reduce){.cld-sess .box{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-sess]');if(!w)return;
var open=w.querySelector('.open'),box=w.querySelector('.box'),b=box.querySelector('b'),res=w.querySelector('.res'),t,n;
function close(msg){clearInterval(t);box.hidden=true;res.textContent=msg;open.focus();}
open.addEventListener('click',function(){n=60;b.textContent=n;box.hidden=false;res.textContent='';box.querySelector('.stay').focus();clearInterval(t);t=setInterval(function(){b.textContent=--n;if(n<=0)close('You were signed out.');},1000);});
box.querySelector('.stay').addEventListener('click',function(){close('Session extended.')});
box.querySelector('.out').addEventListener('click',function(){close('Signed out.')});
box.addEventListener('keydown',function(e){if(e.key==='Escape')close('Session extended.')});
})();`});

/* ================= MODALS & DRAWERS ================= */
R({c:'modals', n:'Native Confirm Dialog', d:'A destructive-action confirm built on the native <dialog> element: focus is managed for you, Escape cancels, and it returns the choice.', l:'Easy', s:'.cld-confirm', p:'center', tags:['dialog','confirm','native'],
h:`<div class="cld-confirm" data-confirm>
  <button type="button" class="open">Delete project</button>
  <dialog aria-labelledby="cld-cf-h" aria-describedby="cld-cf-d">
    <form method="dialog">
      <span class="ic" aria-hidden="true">&#128465;</span>
      <h2 id="cld-cf-h">Delete "Spring Launch"?</h2>
      <p id="cld-cf-d">This removes 14 pages and their history. You cannot undo this.</p>
      <div class="act"><button value="cancel" autofocus>Cancel</button><button value="delete" class="d">Delete project</button></div>
    </form>
  </dialog>
  <p class="res" role="status"></p>
</div>`,
css:`.cld-confirm{font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.cld-confirm .open{padding:10px 16px;border-radius:10px;border:1px solid rgba(255,119,119,.5);background:rgba(255,119,119,.1);color:#FF7777;font:600 14px Inter,sans-serif;cursor:pointer}
.cld-confirm dialog{box-sizing:border-box;width:min(400px,90vw);padding:26px;border:1px solid #343A3F;border-radius:18px;background:#22272B;color:#C9CDD1}
.cld-confirm dialog[open]{animation:cld-dlg .2s ease}
.cld-confirm dialog::backdrop{background:rgba(0,0,0,.6)}
.cld-confirm .ic{display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:rgba(255,119,119,.14);font-size:22px}
.cld-confirm h2{margin:14px 0 6px;color:#F5F5F0;font:700 19px "Space Grotesk",Inter,sans-serif}
.cld-confirm p{margin:0}
.cld-confirm .act{display:flex;justify-content:flex-end;gap:8px;margin-top:22px}
.cld-confirm .act button{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:700 14px Inter,sans-serif;cursor:pointer}
.cld-confirm .act .d{border:0;background:#FF7777;color:#151719}
.cld-confirm button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
.cld-confirm .res{min-height:20px}
@keyframes cld-dlg{from{opacity:0;transform:scale(.96)}}
@media (prefers-reduced-motion:reduce){.cld-confirm dialog[open]{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-confirm]');if(!w)return;
var d=w.querySelector('dialog'),res=w.querySelector('.res');
w.querySelector('.open').addEventListener('click',function(){d.returnValue='';d.showModal()});
d.addEventListener('close',function(){res.textContent=d.returnValue==='delete'?'Project deleted.':'Cancelled. Nothing was deleted.';});
})();`});

R({c:'modals', n:'Type-to-Confirm Delete Modal', d:'A high-stakes delete dialog that only enables the Delete button after the user types the exact project name.', l:'Medium', s:'.cld-typec', p:'center', tags:['dialog','destructive','confirm'],
h:`<div class="cld-typec" data-typec>
  <button type="button" class="open">Delete workspace</button>
  <dialog aria-labelledby="cld-tc-h">
    <form method="dialog">
      <h2 id="cld-tc-h">Delete workspace</h2>
      <p>This permanently deletes <b>acme-marketing</b>, all projects and all members' access.</p>
      <label for="cld-tc-in">Type <code>acme-marketing</code> to confirm</label>
      <input id="cld-tc-in" autocomplete="off" spellcheck="false">
      <div class="act"><button value="cancel" formnovalidate>Cancel</button><button value="delete" class="d" disabled>I understand, delete</button></div>
    </form>
  </dialog>
  <p class="res" role="status"></p>
</div>`,
css:`.cld-typec{font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.cld-typec .open{padding:10px 16px;border-radius:10px;border:0;background:#FF7777;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.cld-typec dialog{box-sizing:border-box;width:min(440px,90vw);padding:24px;border:1px solid #343A3F;border-top:4px solid #FF7777;border-radius:16px;background:#22272B;color:#C9CDD1}
.cld-typec dialog::backdrop{background:rgba(0,0,0,.6)}
.cld-typec h2{margin:0 0 8px;color:#F5F5F0;font:700 19px "Space Grotesk",Inter,sans-serif}
.cld-typec p{margin:0 0 16px}.cld-typec b{color:#F5F5F0}
.cld-typec label{display:block;margin-bottom:6px;font-size:13px}
.cld-typec code{padding:1px 6px;border-radius:5px;background:#151719;color:#FF7777;font:12.5px "JetBrains Mono",monospace}
.cld-typec input{width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:14px "JetBrains Mono",monospace}
.cld-typec input:focus{outline:none;border-color:#FF7777}
.cld-typec .act{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}
.cld-typec .act button{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:700 14px Inter,sans-serif;cursor:pointer}
.cld-typec .act .d{border:0;background:#FF7777;color:#151719}
.cld-typec .act .d:disabled{opacity:.35;cursor:not-allowed}
.cld-typec button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-typec]');if(!w)return;
var d=w.querySelector('dialog'),inp=d.querySelector('input'),del=d.querySelector('.d'),res=w.querySelector('.res');
w.querySelector('.open').addEventListener('click',function(){inp.value='';del.disabled=true;d.returnValue='';d.showModal();inp.focus();});
inp.addEventListener('input',function(){del.disabled=inp.value.trim()!=='acme-marketing'});
d.addEventListener('close',function(){res.textContent=d.returnValue==='delete'?'Workspace deleted (demo).':'Cancelled.';});
})();`});

R({c:'modals', n:'Right Drawer with Form', d:'A slide-in panel for editing a record without leaving the page: form fields, sticky footer with Save / Cancel, Esc to close.', l:'Medium', s:'.cld-rdraw', p:'full', tags:['drawer','form','panel'],
h:`<div class="cld-rdraw" data-rdraw>
  <button type="button" class="open" aria-controls="cld-rd" aria-expanded="false">Edit customer</button>
  <div class="dim" hidden></div>
  <form id="cld-rd" class="panel" role="dialog" aria-modal="true" aria-labelledby="cld-rd-h" hidden>
    <header><h2 id="cld-rd-h">Edit customer</h2><button type="button" class="x" aria-label="Close">&times;</button></header>
    <div class="body">
      <label>Full name<input value="Maya Johnson" autocomplete="name"></label>
      <label>Email<input type="email" value="maya@example.com" autocomplete="email"></label>
      <label>Plan<select><option>Free</option><option selected>Pro</option><option>Team</option></select></label>
      <label>Notes<textarea rows="4">Prefers email over calls.</textarea></label>
    </div>
    <footer><button type="button" class="x2">Cancel</button><button type="submit" class="save">Save changes</button></footer>
  </form>
  <p class="res" role="status"></p>
</div>`,
css:`.cld-rdraw{position:relative;min-height:520px;padding:20px;background:#151719;overflow:hidden;font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.cld-rdraw .open{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.cld-rdraw .dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.cld-rdraw .panel{position:absolute;top:0;right:0;bottom:0;width:min(400px,92%);display:flex;flex-direction:column;background:#22272B;border-left:1px solid #343A3F;animation:cld-rd .3s cubic-bezier(.2,.7,.2,1)}
.cld-rdraw [hidden]{display:none!important}
.cld-rdraw header{display:flex;justify-content:space-between;align-items:center;padding:18px 20px;border-bottom:1px solid #343A3F}
.cld-rdraw h2{margin:0;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cld-rdraw .x{width:32px;height:32px;border:0;border-radius:50%;background:#2B3136;color:#F5F5F0;font-size:18px;cursor:pointer}
.cld-rdraw .body{flex:1;overflow:auto;padding:20px;display:grid;gap:14px;align-content:start}
.cld-rdraw label{display:grid;gap:6px;font-size:13px;font-weight:600}
.cld-rdraw input,.cld-rdraw select,.cld-rdraw textarea{padding:10px 12px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:14px Inter,sans-serif}
.cld-rdraw input:focus,.cld-rdraw select:focus,.cld-rdraw textarea:focus{outline:none;border-color:#B9F36B}
.cld-rdraw footer{display:flex;justify-content:flex-end;gap:8px;padding:14px 20px;border-top:1px solid #343A3F}
.cld-rdraw footer button{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:700 14px Inter,sans-serif;cursor:pointer}
.cld-rdraw .save{border:0;background:#B9F36B;color:#151719}
.cld-rdraw button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cld-rdraw .res{color:#B9F36B;min-height:20px}
@keyframes cld-rd{from{transform:translateX(100%)}}
@media (prefers-reduced-motion:reduce){.cld-rdraw .panel{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-rdraw]');if(!w)return;
var open=w.querySelector('.open'),p=w.querySelector('.panel'),dim=w.querySelector('.dim'),res=w.querySelector('.res');
function set(o){p.hidden=dim.hidden=!o;open.setAttribute('aria-expanded',o);if(o)p.querySelector('input').focus();else open.focus();}
open.addEventListener('click',function(){set(true)});
[p.querySelector('.x'),p.querySelector('.x2'),dim].forEach(function(el){el.addEventListener('click',function(){set(false)})});
p.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
p.addEventListener('submit',function(e){e.preventDefault();set(false);res.textContent='Changes saved.';});
})();`});

R({c:'modals', n:'Full-Screen Takeover Modal', d:'A full-viewport modal for focused tasks (like search or video) that scales in from the trigger, with a big close button.', l:'Medium', s:'.cld-full', p:'center', tags:['modal','fullscreen','focus'],
h:`<div class="cld-full" data-full>
  <button type="button" class="open">Open search</button>
  <dialog aria-label="Search">
    <button type="button" class="x" aria-label="Close search">&times;</button>
    <div class="in">
      <label for="cld-full-in">What are you looking for?</label>
      <input id="cld-full-in" type="search" placeholder="Try &quot;pricing table&quot;">
      <p>Popular: <a href="#">Hero sections</a> · <a href="#">Pricing</a> · <a href="#">Checkout</a></p>
    </div>
  </dialog>
</div>`,
css:`.cld-full{font-family:Inter,system-ui,sans-serif}
.cld-full .open{padding:12px 20px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.cld-full dialog{width:100vw;height:100vh;max-width:none;max-height:none;margin:0;padding:0;border:0;background:rgba(21,23,25,.97);color:#F5F5F0}
.cld-full dialog[open]{display:grid;place-items:center;animation:cld-full .35s cubic-bezier(.2,.7,.2,1)}
.cld-full .in{box-sizing:border-box;width:min(720px,90%)}
.cld-full label{display:block;margin-bottom:16px;color:#92999F;font-size:15px}
.cld-full input{width:100%;box-sizing:border-box;padding:10px 0;border:0;border-bottom:2px solid #343A3F;background:none;color:#F5F5F0;font:700 clamp(28px,5vw,52px) "Space Grotesk",Inter,sans-serif;outline:none}
.cld-full input:focus{border-color:#B9F36B}
.cld-full p{margin-top:20px;color:#92999F}.cld-full a{color:#B9F36B}
.cld-full .x{position:absolute;top:20px;right:20px;width:52px;height:52px;border-radius:50%;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font-size:26px;cursor:pointer;transition:transform .2s}
.cld-full .x:hover{transform:rotate(90deg)}
.cld-full button:focus-visible,.cld-full a:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@keyframes cld-full{from{opacity:0;transform:scale(1.04)}}
@media (prefers-reduced-motion:reduce){.cld-full dialog[open]{animation:none}.cld-full .x:hover{transform:none}}`,
js:`(function(){
var w=document.querySelector('[data-full]');if(!w)return;
var d=w.querySelector('dialog');
w.querySelector('.open').addEventListener('click',function(){d.showModal();d.querySelector('input').focus();});
d.querySelector('.x').addEventListener('click',function(){d.close()});
})();`});

R({c:'modals', n:'Onboarding Steps Modal', d:'A welcome modal with 3 illustrated steps, dot indicators, Back / Next / Get started buttons and arrow-key support.', l:'Medium', s:'.cld-onb', p:'center', tags:['onboarding','wizard','modal'],
h:`<div class="cld-onb" data-onb>
  <button type="button" class="open">Show welcome tour</button>
  <dialog aria-labelledby="cld-onb-h">
    <div class="art" aria-hidden="true"><span></span></div>
    <div class="steps">
      <section><h2 id="cld-onb-h">Welcome to Codely &#128075;</h2><p>Browse 450+ components built for every page builder.</p></section>
      <section hidden><h2>Customize in seconds</h2><p>Change colours, text and spacing in the live playground.</p></section>
      <section hidden><h2>Paste and publish</h2><p>Copy clean code into Systeme.io, WordPress, Shopify and more.</p></section>
    </div>
    <div class="dots" aria-hidden="true"><i class="on"></i><i></i><i></i></div>
    <p class="clc-pos" aria-live="polite">Step 1 of 3</p>
    <div class="act"><button type="button" class="back" disabled>Back</button><button type="button" class="next">Next</button></div>
  </dialog>
</div>`,
css:`.cld-onb{font:14px Inter,system-ui,sans-serif}
.cld-onb .open{padding:12px 20px;border-radius:10px;border:0;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.cld-onb dialog{box-sizing:border-box;width:min(420px,90vw);padding:0;border:1px solid #343A3F;border-radius:20px;background:#22272B;color:#C9CDD1;overflow:hidden}
.cld-onb dialog::backdrop{background:rgba(0,0,0,.6)}
.cld-onb .art{display:grid;place-items:center;height:150px;background:linear-gradient(135deg,rgba(185,243,107,.3),rgba(167,139,250,.3))}
.cld-onb .art span{width:70px;height:70px;border-radius:20px;background:#151719;box-shadow:0 0 0 10px rgba(21,23,25,.25);transition:transform .4s cubic-bezier(.34,1.56,.64,1),border-radius .4s}
.cld-onb[data-s="1"] .art span{transform:rotate(45deg);border-radius:50%}.cld-onb[data-s="2"] .art span{transform:rotate(90deg) scale(1.1);border-radius:8px}
.cld-onb .steps{padding:22px 24px 0;text-align:center}
.cld-onb h2{margin:0 0 6px;color:#F5F5F0;font:700 20px "Space Grotesk",Inter,sans-serif}
.cld-onb .steps p{margin:0}
.cld-onb .dots{display:flex;justify-content:center;gap:6px;margin:18px 0 0}
.cld-onb .dots i{width:8px;height:8px;border-radius:999px;background:#343A3F;transition:width .3s,background .3s}
.cld-onb .dots i.on{width:22px;background:#B9F36B}
.cld-onb .clc-pos{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cld-onb .act{display:flex;justify-content:space-between;padding:18px 24px 22px}
.cld-onb .act button{padding:10px 18px;border-radius:10px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:700 14px Inter,sans-serif;cursor:pointer}
.cld-onb .act .next{border:0;background:#B9F36B;color:#151719}
.cld-onb .act button:disabled{visibility:hidden}
.cld-onb button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cld-onb .art span,.cld-onb .dots i{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-onb]');if(!w)return;
var d=w.querySelector('dialog'),ss=d.querySelectorAll('.steps section'),dots=d.querySelectorAll('.dots i'),back=d.querySelector('.back'),next=d.querySelector('.next'),pos=d.querySelector('.clc-pos'),i=0;
function go(n){i=Math.max(0,Math.min(ss.length-1,n));ss.forEach(function(s,k){s.hidden=k!==i});dots.forEach(function(x,k){x.classList.toggle('on',k===i)});w.dataset.s=i;back.disabled=i===0;next.textContent=i===ss.length-1?'Get started':'Next';pos.textContent='Step '+(i+1)+' of '+ss.length;}
w.querySelector('.open').addEventListener('click',function(){go(0);d.showModal();next.focus();});
next.addEventListener('click',function(){if(i===ss.length-1)d.close();else go(i+1);});
back.addEventListener('click',function(){go(i-1);if(back.disabled)next.focus();});
d.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(i+1);if(e.key==='ArrowLeft')go(i-1);});
})();`});

R({c:'modals', n:'Draggable Bottom Drawer', d:'A mobile bottom drawer with a grab handle that can be dragged up to expand or down to dismiss, plus button and Esc support.', l:'Advanced', s:'.cld-bdraw', p:'full', tags:['drawer','bottom-sheet','drag','mobile'],
h:`<div class="cld-bdraw" data-bdraw>
  <button type="button" class="open">Share</button>
  <div class="dim" hidden></div>
  <section class="sheet" role="dialog" aria-modal="true" aria-label="Share" hidden>
    <button type="button" class="grab" aria-label="Drag or press to close"></button>
    <h2>Share this page</h2>
    <div class="grid"><button type="button">&#128279;<span>Copy link</span></button><button type="button">&#9993;<span>Email</span></button><button type="button">&#120143;<span>Post</span></button><button type="button">&#128241;<span>Message</span></button></div>
    <p>Drag the handle down to close, or up to see more.</p>
  </section>
</div>`,
css:`.cld-bdraw{position:relative;min-height:480px;padding:20px;background:#151719;overflow:hidden;font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.cld-bdraw .open{padding:10px 18px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.cld-bdraw .dim{position:absolute;inset:0;background:rgba(0,0,0,.55)}
.cld-bdraw .sheet{position:absolute;left:0;right:0;bottom:0;height:70%;padding:10px 20px 20px;border-radius:22px 22px 0 0;background:#22272B;border-top:1px solid #343A3F;transform:translateY(var(--y,40%));transition:transform .3s cubic-bezier(.2,.7,.2,1);touch-action:none}
.cld-bdraw .sheet.drag{transition:none}
.cld-bdraw [hidden]{display:none!important}
.cld-bdraw .grab{display:block;width:48px;height:20px;margin:0 auto 8px;border:0;background:none;cursor:grab;position:relative}
.cld-bdraw .grab::before{content:"";position:absolute;left:4px;right:4px;top:8px;height:5px;border-radius:999px;background:#4A5157}
.cld-bdraw h2{margin:0 0 16px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif;text-align:center}
.cld-bdraw .grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.cld-bdraw .grid button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:14px 4px;border:0;border-radius:14px;background:#2B3136;color:#F5F5F0;font-size:22px;cursor:pointer}
.cld-bdraw .grid span{font-size:12px;color:#C9CDD1}
.cld-bdraw p{text-align:center;color:#7A828A;font-size:12.5px;margin-top:18px}
.cld-bdraw button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cld-bdraw .sheet{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-bdraw]');if(!w)return;
var open=w.querySelector('.open'),s=w.querySelector('.sheet'),dim=w.querySelector('.dim'),g=s.querySelector('.grab'),y0,start,cur=40;
function setY(p){cur=p;s.style.setProperty('--y',p+'%');}
function show(){s.hidden=dim.hidden=false;setY(100);requestAnimationFrame(function(){requestAnimationFrame(function(){setY(40)})});g.focus();}
function hide(){setY(100);setTimeout(function(){s.hidden=dim.hidden=true;open.focus();},250);}
open.addEventListener('click',show);dim.addEventListener('click',hide);g.addEventListener('click',function(){if(!s.classList.contains('moved'))hide();s.classList.remove('moved');});
s.addEventListener('keydown',function(e){if(e.key==='Escape')hide()});
g.addEventListener('pointerdown',function(e){y0=e.clientY;start=cur;s.classList.add('drag');g.setPointerCapture(e.pointerId);});
g.addEventListener('pointermove',function(e){if(y0==null)return;var dy=(e.clientY-y0)/s.offsetHeight*100;if(Math.abs(dy)>2)s.classList.add('moved');setY(Math.max(0,Math.min(100,start+dy)));});
g.addEventListener('pointerup',function(){if(y0==null)return;y0=null;s.classList.remove('drag');if(cur>65)hide();else setY(cur<20?0:40);});
})();`});

/* ================= LOADING & SKELETONS ================= */
R({c:'loading', n:'Skeleton Data Table', d:'A table-shaped skeleton with shimmer that swaps to real rows when data arrives (simulated), with aria-busy.', l:'Medium', s:'.cld-sktab', p:'center', tags:['skeleton','table','shimmer'],
h:`<div class="cld-sktab" data-sktab aria-busy="true" aria-live="polite">
  <table>
    <thead><tr><th scope="col">Customer</th><th scope="col">Plan</th><th scope="col">MRR</th></tr></thead>
    <tbody>
      <tr class="sk"><td><i style="width:70%"></i></td><td><i style="width:40%"></i></td><td><i style="width:50%"></i></td></tr>
      <tr class="sk"><td><i style="width:55%"></i></td><td><i style="width:50%"></i></td><td><i style="width:35%"></i></td></tr>
      <tr class="sk"><td><i style="width:80%"></i></td><td><i style="width:30%"></i></td><td><i style="width:45%"></i></td></tr>
      <tr class="sk"><td><i style="width:60%"></i></td><td><i style="width:45%"></i></td><td><i style="width:40%"></i></td></tr>
    </tbody>
  </table>
  <button type="button">Reload</button>
</div>`,
css:`.cld-sktab{box-sizing:border-box;width:min(520px,100%);font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.cld-sktab table{width:100%;border-collapse:collapse;border-radius:14px;overflow:hidden;background:#22272B;border:1px solid #343A3F}
.cld-sktab th,.cld-sktab td{padding:14px 16px;text-align:left;border-bottom:1px solid #2B3136;height:20px}
.cld-sktab th{background:#1E2226;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.05em}
.cld-sktab td:first-child{color:#F5F5F0;font-weight:600}
.cld-sktab .sk i{display:block;height:12px;border-radius:6px;background:linear-gradient(90deg,#2B3136 25%,#3A4146 50%,#2B3136 75%) 0 0/200% 100%;animation:cld-shim 1.3s linear infinite}
.cld-sktab tr.new{animation:cld-fadein .4s ease both}
.cld-sktab button{margin-top:12px;padding:8px 14px;border-radius:8px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.cld-sktab button:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
@keyframes cld-shim{to{background-position:-200% 0}}@keyframes cld-fadein{from{opacity:0}}
@media (prefers-reduced-motion:reduce){.cld-sktab .sk i,.cld-sktab tr.new{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-sktab]');if(!w)return;
var tb=w.querySelector('tbody'),sk=tb.innerHTML,data=[['Maya Johnson','Pro','$19'],['Ravi Tan','Team','$49'],['Lena Schmidt','Pro','$19'],['Ade Okafor','Free','$0']];
function load(){w.setAttribute('aria-busy','true');tb.innerHTML=sk;setTimeout(function(){tb.innerHTML='';data.forEach(function(r,i){var tr=document.createElement('tr');tr.className='new';tr.style.animationDelay=i*60+'ms';r.forEach(function(c){var td=document.createElement('td');td.textContent=c;tr.appendChild(td)});tb.appendChild(tr)});w.setAttribute('aria-busy','false');},1600);}
w.querySelector('button').addEventListener('click',load);load();
})();`});

R({c:'loading', n:'Skeleton Profile Card', d:'A profile-shaped skeleton (avatar, name, bio, stats, button) with a soft pulse, then the real card fades in.', l:'Easy', s:'.cld-skprof', p:'center', tags:['skeleton','profile','pulse'],
h:`<div class="cld-skprof" data-skprof aria-busy="true">
  <div class="sk" aria-hidden="true"><i class="av"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><div class="st"><i></i><i></i><i></i></div><i class="btn"></i></div>
  <article class="real" hidden><span class="av">LS</span><h3>Lena Schmidt</h3><p>Brand + web designer in Berlin. Makes funnels feel like magazines.</p><ul><li><b>142</b> posts</li><li><b>12.4k</b> followers</li><li><b>381</b> following</li></ul><button type="button">Follow</button></article>
</div>`,
css:`.cld-skprof{width:300px;padding:24px;border-radius:18px;background:#22272B;border:1px solid #343A3F;text-align:center;font:14px Inter,system-ui,sans-serif;color:#C9CDD1}
.cld-skprof .sk i{display:block;margin:0 auto 10px;border-radius:8px;background:#2B3136;animation:cld-pulse 1.4s ease-in-out infinite}
.cld-skprof .sk .av{width:72px;height:72px;border-radius:50%;margin-bottom:16px}
.cld-skprof .sk .l1{width:55%;height:16px}.cld-skprof .sk .l2{width:85%;height:10px}.cld-skprof .sk .l3{width:65%;height:10px}
.cld-skprof .st{display:flex;gap:10px;justify-content:center;margin:16px 0}.cld-skprof .st i{width:56px;height:28px;margin:0}
.cld-skprof .sk .btn{width:100%;height:40px;border-radius:10px;margin:0}
.cld-skprof .real{animation:cld-fade .4s ease}
.cld-skprof .real .av{display:inline-grid;place-items:center;width:72px;height:72px;border-radius:50%;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font:800 22px "Space Grotesk",sans-serif}
.cld-skprof h3{margin:12px 0 4px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.cld-skprof p{margin:0}
.cld-skprof ul{display:flex;justify-content:center;gap:14px;list-style:none;margin:16px 0;padding:0;font-size:12.5px}.cld-skprof ul b{display:block;color:#F5F5F0;font-size:15px}
.cld-skprof button{width:100%;padding:11px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.cld-skprof button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
@keyframes cld-pulse{50%{opacity:.45}}@keyframes cld-fade{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){.cld-skprof .sk i,.cld-skprof .real{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-skprof]');if(!w)return;
setTimeout(function(){w.querySelector('.sk').remove();w.querySelector('.real').hidden=false;w.setAttribute('aria-busy','false');},1800);
})();`});

R({c:'loading', n:'Skeleton Article Page', d:'A blog article skeleton with cover image, title lines, author row and paragraph lines using a single shared shimmer.', l:'Easy', s:'.cld-skart', p:'center', tags:['skeleton','article','blog'],
h:`<div class="cld-skart" role="status" aria-label="Loading article">
  <i class="cover"></i>
  <i class="t" style="width:90%"></i><i class="t" style="width:60%"></i>
  <div class="au"><i class="av"></i><div><i style="width:120px"></i><i style="width:80px"></i></div></div>
  <i class="p"></i><i class="p"></i><i class="p" style="width:92%"></i><i class="p" style="width:70%"></i>
</div>`,
css:`.cld-skart{box-sizing:border-box;width:min(560px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;--sh:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.06) 50%,transparent 70%) 0 0/300% 100% fixed}
.cld-skart i{display:block;height:12px;margin-bottom:10px;border-radius:6px;background:var(--sh),#2B3136;animation:cld-skart 1.6s linear infinite}
.cld-skart .cover{height:200px;border-radius:12px;margin-bottom:20px}
.cld-skart .t{height:24px;margin-bottom:12px}
.cld-skart .au{display:flex;gap:12px;align-items:center;margin:18px 0 22px}
.cld-skart .au i{margin-bottom:8px}
.cld-skart .av{width:40px;height:40px;border-radius:50%;margin:0!important}
.cld-skart .p{width:100%}
@keyframes cld-skart{to{background-position:-300% 0,0 0}}
@media (prefers-reduced-motion:reduce){.cld-skart i{animation:none}}`, js:''});

R({c:'loading', n:'Blur-Up Image Loader', d:'Images start as a blurred tiny placeholder colour and sharpen with a fade once the full image has loaded.', l:'Medium', s:'.cld-blurup', p:'center', tags:['lazy-load','images','blur'],
h:`<div class="cld-blurup" data-blurup>
  <figure style="--ph:#6B7B4B"><img data-src="{{IMG}}" alt="Mountain landscape" width="600" height="400"></figure>
  <figure style="--ph:#4B5A7B"><img data-src="{{IMG}}" alt="City at night" width="600" height="400"></figure>
</div>`,
css:`.cld-blurup{box-sizing:border-box;display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;width:min(640px,100%)}
.cld-blurup figure{position:relative;margin:0;aspect-ratio:3/2;border-radius:14px;overflow:hidden;background:var(--ph)}
.cld-blurup figure::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.25),transparent 60%);filter:blur(20px);transition:opacity .6s}
.cld-blurup img{width:100%;height:100%;object-fit:cover;display:block;opacity:0;filter:blur(20px);transform:scale(1.08);transition:opacity .6s,filter .8s,transform .8s}
.cld-blurup figure.ok img{opacity:1;filter:none;transform:none}
.cld-blurup figure.ok::before{opacity:0}
@media (prefers-reduced-motion:reduce){.cld-blurup img,.cld-blurup figure::before{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-blurup]');if(!w)return;
function load(img){var f=img.parentNode;img.addEventListener('load',function(){setTimeout(function(){f.classList.add('ok')},300)},{once:true});img.addEventListener('error',function(){f.classList.add('ok')},{once:true});img.src=img.dataset.src;}
var imgs=w.querySelectorAll('img[data-src]');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load(e.target);io.unobserve(e.target)}})},{rootMargin:'200px'});imgs.forEach(function(i){io.observe(i)});}else imgs.forEach(load);
})();`});

R({c:'loading', n:'Dashboard Skeleton Layout', d:'A whole-dashboard loading state: sidebar, KPI tiles, chart block and list, all as shimmering placeholders.', l:'Easy', s:'.cld-skdash', p:'full', tags:['skeleton','dashboard','layout'],
h:`<div class="cld-skdash" role="status" aria-label="Loading dashboard">
  <aside><i class="logo"></i><i></i><i></i><i></i><i></i></aside>
  <main>
    <div class="kpis"><i></i><i></i><i></i><i></i></div>
    <i class="chart"></i>
    <div class="list"><i></i><i></i><i></i></div>
  </main>
</div>`,
css:`.cld-skdash{display:grid;grid-template-columns:200px 1fr;gap:16px;min-height:420px;padding:16px;background:#151719}
.cld-skdash i{display:block;border-radius:10px;background:linear-gradient(90deg,#22272B 25%,#2B3136 50%,#22272B 75%) 0 0/200% 100%;animation:cld-skd 1.4s linear infinite}
.cld-skdash aside{display:grid;gap:10px;align-content:start;padding:14px;border-radius:14px;border:1px solid #2B3136}
.cld-skdash aside i{height:30px}.cld-skdash aside .logo{height:36px;width:60%;margin-bottom:14px}
.cld-skdash main{display:grid;gap:16px;align-content:start}
.cld-skdash .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.cld-skdash .kpis i{height:92px;border-radius:14px}
.cld-skdash .chart{height:200px;border-radius:14px}
.cld-skdash .list{display:grid;gap:8px}.cld-skdash .list i{height:44px}
@keyframes cld-skd{to{background-position:-200% 0}}
@media (prefers-reduced-motion:reduce){.cld-skdash i{animation:none}}
@media (max-width:700px){.cld-skdash{grid-template-columns:1fr}.cld-skdash aside{display:none}.cld-skdash .kpis{grid-template-columns:1fr 1fr}}`, js:''});

/* ================= THEME TOGGLES ================= */
R({c:'toggles', n:'Sun Moon Morph Toggle', d:'A round theme button where the sun morphs into a crescent moon using an SVG mask. Saves the choice and respects system preference.', l:'Medium', s:'.cld-sunmoon', p:'center', tags:['theme','dark-mode','svg'],
h:`<div class="cld-sunmoon" data-sunmoon data-theme="dark">
  <button type="button" aria-label="Switch to light theme" aria-pressed="true">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <mask id="cld-sm-m"><rect width="24" height="24" fill="#fff"/><circle class="cut" cx="24" cy="4" r="9" fill="#000"/></mask>
      <circle class="core" cx="12" cy="12" r="5" mask="url(#cld-sm-m)"/>
      <g class="rays"><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.2" y1="4.2" x2="5.6" y2="5.6"/><line x1="18.4" y1="18.4" x2="19.8" y2="19.8"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.2" y1="19.8" x2="5.6" y2="18.4"/><line x1="18.4" y1="5.6" x2="19.8" y2="4.2"/></g>
    </svg>
  </button>
  <p>Theme: <b>Dark</b></p>
</div>`,
css:`.cld-sunmoon{display:flex;flex-direction:column;align-items:center;gap:14px;padding:32px 48px;border-radius:20px;background:var(--bg);color:var(--fg);font:14px Inter,system-ui,sans-serif;transition:background .4s,color .4s;--bg:#151719;--fg:#F5F5F0;--ic:#B9F36B}
.cld-sunmoon[data-theme=light]{--bg:#F5F5F0;--fg:#151719;--ic:#E0A800}
.cld-sunmoon p{margin:0}
.cld-sunmoon button{width:60px;height:60px;border-radius:50%;border:1px solid color-mix(in srgb,var(--fg) 20%,transparent);background:color-mix(in srgb,var(--fg) 6%,transparent);cursor:pointer;display:grid;place-items:center}
.cld-sunmoon button:focus-visible{outline:2px solid var(--ic);outline-offset:3px}
.cld-sunmoon svg{width:30px;height:30px;overflow:visible}
.cld-sunmoon .core{fill:var(--ic);transition:r .5s cubic-bezier(.5,1.5,.5,1)}
.cld-sunmoon .cut{transition:cx .5s,cy .5s}
.cld-sunmoon .rays{stroke:var(--ic);stroke-width:2;stroke-linecap:round;transform-origin:center;transition:transform .5s,opacity .3s}
.cld-sunmoon[data-theme=dark] .core{r:9}
.cld-sunmoon[data-theme=dark] .cut{cx:17;cy:7}
.cld-sunmoon[data-theme=dark] .rays{opacity:0;transform:rotate(-45deg) scale(.5)}
@media (prefers-reduced-motion:reduce){.cld-sunmoon,.cld-sunmoon *{transition:none!important}}`,
js:`(function(){
var w=document.querySelector('[data-sunmoon]');if(!w)return;
var b=w.querySelector('button'),out=w.querySelector('b'),KEY='cld-theme';
function set(t){w.dataset.theme=t;var d=t==='dark';b.setAttribute('aria-pressed',d);b.setAttribute('aria-label','Switch to '+(d?'light':'dark')+' theme');out.textContent=d?'Dark':'Light';try{localStorage.setItem(KEY,t)}catch(e){}}
var saved=null;try{saved=localStorage.getItem(KEY)}catch(e){}
set(saved||(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
b.addEventListener('click',function(){set(w.dataset.theme==='dark'?'light':'dark')});
})();`});

R({c:'toggles', n:'Three-Way Theme Switch', d:'A segmented Light / System / Dark switch built on radio buttons, with a sliding thumb and a live preview card.', l:'Medium', s:'.cld-tri', p:'center', tags:['theme','segmented','system'],
h:`<div class="cld-tri" data-tri>
  <fieldset><legend class="cld-sr">Theme</legend>
    <span class="thumb" aria-hidden="true"></span>
    <label><input type="radio" name="cld-tri" value="light"><span>&#9728; Light</span></label>
    <label><input type="radio" name="cld-tri" value="system" checked><span>&#128187; System</span></label>
    <label><input type="radio" name="cld-tri" value="dark"><span>&#9790; Dark</span></label>
  </fieldset>
  <div class="prev"><b>Preview</b><p>Using <span>system</span> theme (<em>dark</em> right now).</p></div>
</div>`,
css:`.cld-tri{box-sizing:border-box;--bg:#151719;--card:#22272B;--fg:#F5F5F0;--mut:#92999F;width:min(400px,100%);padding:20px;border-radius:20px;background:var(--bg);color:var(--fg);font:14px Inter,system-ui,sans-serif;transition:background .3s,color .3s}
.cld-tri.light{--bg:#F5F5F0;--card:#FFFFFF;--fg:#151719;--mut:#5A6168}
.cld-tri fieldset{position:relative;display:grid;grid-template-columns:repeat(3,1fr);margin:0;padding:4px;border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);border-radius:999px;background:var(--card)}
.cld-tri .thumb{position:absolute;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/3);border-radius:999px;background:#B9F36B;transform:translateX(calc(var(--i,1)*100%));transition:transform .3s cubic-bezier(.3,1.3,.6,1)}
.cld-tri label{position:relative;z-index:1;cursor:pointer}
.cld-tri input{position:absolute;opacity:0}
.cld-tri label span{display:block;padding:9px 6px;text-align:center;font-weight:600;font-size:13px;color:var(--mut);transition:color .2s;white-space:nowrap}
.cld-tri input:checked+span{color:#151719}
.cld-tri label:has(:focus-visible){outline:2px solid #A78BFA;outline-offset:2px;border-radius:999px}
.cld-tri .prev{margin-top:14px;padding:16px;border-radius:14px;background:var(--card)}
.cld-tri .prev p{margin:4px 0 0;color:var(--mut)}.cld-tri em{font-style:normal;color:#A78BFA;font-weight:700}
.cld-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.cld-tri,.cld-tri .thumb{transition:none}}
/* a11y: contrast and focus */.cld-tri .prev > p > em{color:#7561af}`,
js:`(function(){
var w=document.querySelector('[data-tri]');if(!w)return;
var mq=window.matchMedia('(prefers-color-scheme: dark)'),ins=[].slice.call(w.querySelectorAll('input'));
function apply(){var v=w.querySelector('input:checked').value,eff=v==='system'?(mq.matches?'dark':'light'):v;w.classList.toggle('light',eff==='light');w.style.setProperty('--i',ins.map(function(i){return i.value}).indexOf(v));w.querySelector('.prev span').textContent=v;w.querySelector('.prev em').textContent=eff;}
w.addEventListener('change',apply);if(mq.addEventListener)mq.addEventListener('change',apply);apply();
})();`});

R({c:'toggles', n:'Day Night Scene Switch', d:'A wide pill toggle that animates between a sunny sky with clouds and a starry night with a moon. Real checkbox with role="switch".', l:'Advanced', s:'.cld-scene', p:'center', tags:['theme','switch','illustration'],
h:`<label class="cld-scene">
  <input type="checkbox" role="switch" aria-label="Dark mode">
  <span class="track" aria-hidden="true"><span class="stars"><i></i><i></i><i></i><i></i></span><span class="clouds"><i></i><i></i></span><span class="knob"></span></span>
</label>`,
css:`.cld-scene{display:inline-block;cursor:pointer}
.cld-scene input{position:absolute;opacity:0}
.cld-scene .track{position:relative;display:block;width:120px;height:52px;border-radius:999px;background:linear-gradient(180deg,#6EC6FF,#A8E0FF);overflow:hidden;box-shadow:inset 0 3px 8px rgba(0,0,0,.25);transition:background .5s}
.cld-scene .knob{position:absolute;top:6px;left:6px;width:40px;height:40px;border-radius:50%;background:#FFD54A;box-shadow:0 0 0 6px rgba(255,213,74,.25),inset -3px -3px 0 rgba(0,0,0,.08);transition:transform .5s cubic-bezier(.5,1.4,.5,1),background .5s,box-shadow .5s}
.cld-scene .clouds i{position:absolute;bottom:-8px;width:44px;height:30px;border-radius:50%;background:#fff;transition:transform .5s}
.cld-scene .clouds i:first-child{right:6px}.cld-scene .clouds i:last-child{right:38px;bottom:-14px;width:36px}
.cld-scene .stars i{position:absolute;width:3px;height:3px;border-radius:50%;background:#fff;opacity:0;transform:translateY(-20px);transition:opacity .5s,transform .5s}
.cld-scene .stars i:nth-child(1){left:20px;top:12px}.cld-scene .stars i:nth-child(2){left:36px;top:30px}.cld-scene .stars i:nth-child(3){left:52px;top:14px}.cld-scene .stars i:nth-child(4){left:28px;top:40px;width:2px;height:2px}
.cld-scene input:checked+.track{background:linear-gradient(180deg,#151719,#2E2A4A)}
.cld-scene input:checked+.track .knob{transform:translateX(68px);background:#E8E6F0;box-shadow:0 0 0 6px rgba(167,139,250,.25),inset -8px -4px 0 #C9C4DA}
.cld-scene input:checked+.track .clouds i{transform:translateY(50px)}
.cld-scene input:checked+.track .stars i{opacity:1;transform:none}
.cld-scene input:focus-visible+.track{outline:2px solid #B9F36B;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.cld-scene *{transition:none!important}}`, js:''});

R({c:'toggles', n:'Accent Theme Picker', d:'Pick an accent colour and dark/light mode from a popover; the choice updates CSS variables live and is saved to localStorage.', l:'Medium', s:'.cld-accent', p:'center', tags:['theme','accent','customization'],
h:`<div class="cld-accent" data-accent>
  <button type="button" class="open" aria-expanded="false" aria-controls="cld-ac-p"><span class="sw" aria-hidden="true"></span> Appearance</button>
  <div id="cld-ac-p" class="pop" hidden>
    <fieldset><legend>Accent</legend>
      <label style="--c:#B9F36B"><input type="radio" name="cld-ac" value="#B9F36B" checked><span class="cld-sr">Lime</span></label>
      <label style="--c:#A78BFA"><input type="radio" name="cld-ac" value="#A78BFA"><span class="cld-sr">Violet</span></label>
      <label style="--c:#5EE7F5"><input type="radio" name="cld-ac" value="#5EE7F5"><span class="cld-sr">Cyan</span></label>
      <label style="--c:#FF8FB1"><input type="radio" name="cld-ac" value="#FF8FB1"><span class="cld-sr">Pink</span></label>
      <label style="--c:#F5C76B"><input type="radio" name="cld-ac" value="#F5C76B"><span class="cld-sr">Amber</span></label>
    </fieldset>
    <label class="mode"><span>Light mode</span><input type="checkbox" role="switch"></label>
  </div>
  <div class="demo"><b>Sample card</b><p>Buttons and links follow your accent.</p><a href="#">Primary action</a></div>
</div>`,
css:`.cld-accent{box-sizing:border-box;--a:#B9F36B;--bg:#151719;--card:#22272B;--fg:#F5F5F0;--mut:#92999F;position:relative;width:min(380px,100%);padding:20px;border-radius:20px;background:var(--bg);color:var(--fg);font:14px Inter,system-ui,sans-serif;transition:background .3s,color .3s}
.cld-accent.light{--bg:#F5F5F0;--card:#FFFFFF;--fg:#151719;--mut:#5A6168}
.cld-accent .open{display:flex;align-items:center;gap:8px;padding:9px 14px;border-radius:10px;border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);background:var(--card);color:var(--fg);font:600 14px Inter,sans-serif;cursor:pointer}
.cld-accent .sw{width:14px;height:14px;border-radius:50%;background:var(--a)}
.cld-accent .pop{position:absolute;z-index:2;top:64px;left:20px;width:240px;padding:14px;border-radius:14px;background:var(--card);border:1px solid color-mix(in srgb,var(--fg) 15%,transparent);box-shadow:0 20px 40px rgba(0,0,0,.35)}
.cld-accent .pop[hidden]{display:none}
.cld-accent fieldset{display:flex;gap:8px;margin:0 0 12px;padding:0;border:0}
.cld-accent legend{margin-bottom:8px;color:var(--mut);font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.cld-accent fieldset label{position:relative;width:28px;height:28px;border-radius:50%;background:var(--c);cursor:pointer;box-shadow:0 0 0 2px var(--card),0 0 0 3px transparent}
.cld-accent fieldset label:has(:checked){box-shadow:0 0 0 2px var(--card),0 0 0 4px var(--c)}
.cld-accent fieldset label:has(:focus-visible){outline:2px solid var(--fg);outline-offset:4px}
.cld-accent fieldset input{position:absolute;opacity:0}
.cld-accent .mode{display:flex;justify-content:space-between;align-items:center}
.cld-accent .mode input{width:18px;height:18px;accent-color:var(--a)}
.cld-accent .demo{margin-top:14px;padding:16px;border-radius:14px;background:var(--card);border-top:3px solid var(--a)}
.cld-accent .demo p{margin:4px 0 12px;color:var(--mut)}
.cld-accent .demo a{display:inline-block;padding:9px 14px;border-radius:10px;background:var(--a);color:#151719;font-weight:700;text-decoration:none}
.cld-accent button:focus-visible,.cld-accent a:focus-visible{outline:2px solid var(--a);outline-offset:2px}
.cld-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.cld-accent{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-accent]');if(!w)return;
var open=w.querySelector('.open'),pop=w.querySelector('.pop'),mode=w.querySelector('.mode input'),K='cld-accent';
function apply(){var a=w.querySelector('[name=cld-ac]:checked').value;w.style.setProperty('--a',a);w.classList.toggle('light',mode.checked);try{localStorage.setItem(K,JSON.stringify({a:a,l:mode.checked}))}catch(e){}}
try{var s=JSON.parse(localStorage.getItem(K)||'null');if(s){var r=w.querySelector('[name=cld-ac][value="'+s.a+'"]');if(r)r.checked=true;mode.checked=!!s.l;}}catch(e){}
apply();pop.addEventListener('change',apply);
open.addEventListener('click',function(){var o=pop.hidden;pop.hidden=!o;open.setAttribute('aria-expanded',o);if(o)pop.querySelector('input:checked').focus();});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden){pop.hidden=true;open.setAttribute('aria-expanded','false');open.focus();}});
document.addEventListener('click',function(e){if(!w.contains(e.target)){pop.hidden=true;open.setAttribute('aria-expanded','false');}});
})();`});
