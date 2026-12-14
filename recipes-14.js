/* Codely — batch 3 (Dec 9 2026), file 1 of 4: new categories + Files & Media, Chat & Messaging, Calendar & Dates, Maps & Location.
   Conventions: class prefix cle-*, accent #B9F36B, violet #A78BFA, ink #151719, JS hooks use data-* attributes,
   JS wrapped in an IIFE, every animation has a prefers-reduced-motion fallback. */
(window.CL_CATS = window.CL_CATS || []).push(
  { k: 'media', n: 'Files & Media', lbl: 'MEDIA', kind: 'content', a11y: 'File inputs must stay real <input type="file"> with a label; dropzones need a keyboard path. Players need labelled buttons, a labelled seek slider and visible time text.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 2h7l4 4v12H5z"/><path d="M12 2v4h4"/><path d="M8.5 10v5l4-2.5z"/></svg>' },
  { k: 'chat', n: 'Chat & Messaging', lbl: 'CHAT', kind: 'content', a11y: 'Put new messages in a role="log" region so screen readers hear them. Label the composer, and make Enter-to-send discoverable.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 4h14v9H8l-4 3v-3H3z"/><path d="M7 8.5h.01M10 8.5h.01M13 8.5h.01" stroke-linecap="round" stroke-width="2"/></svg>' },
  { k: 'calendar', n: 'Calendar & Dates', lbl: 'CALENDAR', kind: 'capture', a11y: 'Date grids should be a role="grid" or a table with arrow-key movement; every day button needs a full date label, and the selected day aria-pressed or aria-selected.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2.5" y="4" width="15" height="13" rx="2"/><path d="M2.5 8h15M6.5 2v4M13.5 2v4"/></svg>' },
  { k: 'maps', n: 'Maps & Location', lbl: 'MAP', kind: 'content', a11y: 'A map is never the only way to get an address: always show the address as text with a link to open it in a maps app.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 18s-5.5-5-5.5-9a5.5 5.5 0 0 1 11 0c0 4-5.5 9-5.5 9z"/><circle cx="10" cy="9" r="2"/></svg>' },
  { k: 'onboarding', n: 'Onboarding', lbl: 'ONBOARDING', kind: 'layout', a11y: 'Tours must be skippable, keep focus inside the current step, and return focus to the page when closed.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 17V3l11 5-11 5"/></svg>' },
  { k: 'errors', n: 'Error Pages', lbl: 'ERROR PAGE', kind: 'layout', a11y: 'Say what went wrong in plain words in the <h1>, and always give a way forward: a home link, search, or retry button.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 2l8.5 15h-17z"/><path d="M10 8v4M10 14.5h.01" stroke-linecap="round"/></svg>' },
  { k: 'consent', n: 'Cookie Consent', lbl: 'CONSENT', kind: 'capture', a11y: 'Reject must be as easy to reach as Accept. Use real switches with labels, and let people reopen their choices later.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 10.5A7 7 0 1 1 9.5 3a3 3 0 0 0 4 3.5 3 3 0 0 0 3.5 4z"/><path d="M7 9h.01M10 13h.01M7 13h.01" stroke-linecap="round" stroke-width="2"/></svg>' },
  { k: 'print', n: 'Print Layouts', lbl: 'PRINT', kind: 'content', a11y: 'Print styles should hide navigation, keep contrast black on white, print link URLs, and avoid breaking tables and figures across pages.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 7V2h10v5"/><rect x="2" y="7" width="16" height="7" rx="1.5"/><path d="M5 12h10v6H5z"/></svg>' },
  { k: 'blog', n: 'Blog & Articles', lbl: 'BLOG', kind: 'content', a11y: 'Use <article>, one <h1>, real heading levels, <time datetime>, and alt text that describes what the image adds.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="2.5" width="14" height="15" rx="2"/><path d="M6 6.5h8M6 10h8M6 13.5h5"/></svg>' },
  { k: 'team', n: 'Team & About', lbl: 'ABOUT', kind: 'trust', a11y: 'Photos of people need alt text with their name. Social icon links need an aria-label like "Maya on LinkedIn".', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="7" cy="7" r="3"/><circle cx="14" cy="8" r="2.3"/><path d="M1.5 17c.5-3 2.7-5 5.5-5s5 2 5.5 5M12.5 12.3c2.6-.4 5 1.2 5.5 4.7"/></svg>' },
  { k: 'compare', n: 'Comparison Tables', lbl: 'COMPARE', kind: 'trust', a11y: 'Check and cross icons need text ("Included", "Not included"). Use a real table with <th scope> so each cell is announced with its plan and feature.', ic: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="16" height="14" rx="2"/><path d="M10 3v14"/><path d="M4.5 9.5l1.5 1.5 2.5-3M12.5 8l3 3M15.5 8l-3 3"/></svg>' }
);

/* ================= FILES & MEDIA ================= */
R({c:'media', n:'Drag-and-Drop File Uploader', d:'A dropzone that accepts dragged files or a click/keyboard browse, then lists each file with type, size and a remove button.', l:'Medium', s:'.cle-drop', p:'center', tags:['upload','dropzone','files'],
h:`<div class="cle-drop" data-drop>
  <label class="zone">
    <input type="file" multiple>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>
    <b>Drop files here or <u>browse</u></b>
    <small>PNG, JPG, PDF or ZIP up to 20 MB</small>
  </label>
  <ul class="files" aria-live="polite"></ul>
</div>`,
css:`.cle-drop{box-sizing:border-box;width:min(460px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-drop .zone{position:relative;display:flex;flex-direction:column;align-items:center;gap:8px;padding:36px 20px;border:2px dashed #343A3F;border-radius:16px;background:#22272B;text-align:center;cursor:pointer;transition:border-color .2s,background .2s}
.cle-drop .zone:hover,.cle-drop .zone.over{border-color:#B9F36B;background:rgba(185,243,107,.06)}
.cle-drop .zone:focus-within{outline:2px solid #A78BFA;outline-offset:3px}
.cle-drop input{position:absolute;inset:0;opacity:0;cursor:pointer}
.cle-drop svg{width:36px;height:36px;fill:none;stroke:#B9F36B;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.cle-drop u{color:#B9F36B;text-underline-offset:3px}
.cle-drop small{color:#92999F}
.cle-drop .files{list-style:none;margin:14px 0 0;padding:0;display:grid;gap:8px}
.cle-drop .files li{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;background:#22272B;border:1px solid #343A3F;animation:cle-up .25s ease}
.cle-drop .ext{display:grid;place-items:center;width:38px;height:38px;border-radius:9px;background:#2B3136;color:#B9F36B;font:700 10px "JetBrains Mono",monospace;text-transform:uppercase}
.cle-drop .meta{flex:1;min-width:0}.cle-drop .meta b{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:600}.cle-drop .meta span{color:#92999F;font-size:12px}
.cle-drop .rm{width:28px;height:28px;border:0;border-radius:8px;background:#2B3136;color:#F5F5F0;cursor:pointer}.cle-drop .rm:hover{background:#FF7777;color:#151719}
.cle-drop .rm:focus-visible{outline:2px solid #A78BFA}
@keyframes cle-up{from{opacity:0;transform:translateY(6px)}}
@media (prefers-reduced-motion:reduce){.cle-drop .files li{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-drop]');if(!w)return;
var zone=w.querySelector('.zone'),input=w.querySelector('input'),list=w.querySelector('.files');
function size(b){return b<1024?b+' B':b<1048576?(b/1024).toFixed(1)+' KB':(b/1048576).toFixed(1)+' MB';}
function add(files){Array.prototype.forEach.call(files,function(f){var li=document.createElement('li'),ext=(f.name.split('.').pop()||'file').slice(0,4);
li.innerHTML="<span class='ext'></span><span class='meta'><b></b><span></span></span><button type='button' class='rm'>×</button>";
li.querySelector('.ext').textContent=ext;li.querySelector('b').textContent=f.name;li.querySelector('.meta span').textContent=size(f.size);
var rm=li.querySelector('.rm');rm.setAttribute('aria-label','Remove '+f.name);rm.addEventListener('click',function(){li.remove();input.focus();});list.appendChild(li);});}
input.addEventListener('change',function(){add(input.files);input.value='';});
['dragenter','dragover'].forEach(function(t){zone.addEventListener(t,function(e){e.preventDefault();zone.classList.add('over');});});
['dragleave','drop'].forEach(function(t){zone.addEventListener(t,function(e){e.preventDefault();zone.classList.remove('over');});});
zone.addEventListener('drop',function(e){if(e.dataTransfer)add(e.dataTransfer.files);});
})();`});

R({c:'media', n:'Image Upload with Previews', d:'Pick several images and see instant thumbnail previews (no upload needed), with a cover-image star and remove buttons.', l:'Medium', s:'.cle-imgup', p:'center', tags:['upload','preview','images'],
h:`<div class="cle-imgup" data-imgup>
  <div class="grid">
    <label class="add"><input type="file" accept="image/*" multiple><span aria-hidden="true">+</span><small>Add photos</small></label>
  </div>
  <p class="hint">The starred photo is your cover image.</p>
</div>`,
css:`.cle-imgup{box-sizing:border-box;width:min(480px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-imgup .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(100px,1fr));gap:10px}
.cle-imgup .add,.cle-imgup figure{position:relative;aspect-ratio:1;margin:0;border-radius:14px;overflow:hidden}
.cle-imgup .add{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;border:2px dashed #343A3F;background:#22272B;cursor:pointer;transition:border-color .2s}
.cle-imgup .add:hover,.cle-imgup .add:focus-within{border-color:#B9F36B}
.cle-imgup .add input{position:absolute;inset:0;opacity:0;cursor:pointer}
.cle-imgup .add span{font:300 34px/1 Inter,sans-serif;color:#B9F36B}.cle-imgup .add small{color:#92999F}
.cle-imgup figure img{width:100%;height:100%;object-fit:cover;display:block}
.cle-imgup figure button{position:absolute;top:6px;width:26px;height:26px;border:0;border-radius:50%;background:rgba(21,23,25,.75);color:#F5F5F0;cursor:pointer;backdrop-filter:blur(6px)}
.cle-imgup .star{left:6px}.cle-imgup .star[aria-pressed=true]{background:#B9F36B;color:#151719}
.cle-imgup .x{right:6px}.cle-imgup figure button:focus-visible{outline:2px solid #A78BFA}
.cle-imgup figure[data-cover]{outline:2px solid #B9F36B;outline-offset:-2px}
.cle-imgup .hint{color:#92999F;font-size:13px;margin:12px 0 0}
@media (prefers-reduced-motion:reduce){.cle-imgup,.cle-imgup *,.cle-imgup::before,.cle-imgup::after,.cle-imgup *::before,.cle-imgup *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-imgup]');if(!w)return;var grid=w.querySelector('.grid'),add=w.querySelector('.add'),input=add.querySelector('input');
function cover(fig){grid.querySelectorAll('figure').forEach(function(f){f.removeAttribute('data-cover');f.querySelector('.star').setAttribute('aria-pressed','false');});if(fig){fig.setAttribute('data-cover','');fig.querySelector('.star').setAttribute('aria-pressed','true');}}
input.addEventListener('change',function(){Array.prototype.forEach.call(input.files,function(f){if(!/^image/.test(f.type))return;var url=URL.createObjectURL(f),fig=document.createElement('figure');
fig.innerHTML="<img alt=''><button type='button' class='star' aria-pressed='false'>★</button><button type='button' class='x'>×</button>";
fig.querySelector('img').src=url;fig.querySelector('img').alt=f.name;fig.querySelector('.star').setAttribute('aria-label','Use '+f.name+' as cover');fig.querySelector('.x').setAttribute('aria-label','Remove '+f.name);
fig.querySelector('.star').addEventListener('click',function(){cover(fig);});
fig.querySelector('.x').addEventListener('click',function(){var was=fig.hasAttribute('data-cover');URL.revokeObjectURL(url);fig.remove();if(was)cover(grid.querySelector('figure'));input.focus();});
grid.insertBefore(fig,add);if(!grid.querySelector('[data-cover]'))cover(fig);});input.value='';});
})();`});

R({c:'media', n:'Avatar Upload with Zoom', d:'Choose a profile photo, preview it in a circle and zoom or nudge it into place with a slider before saving.', l:'Medium', s:'.cle-avup', p:'center', tags:['avatar','upload','crop'],
h:`<div class="cle-avup" data-avup>
  <div class="circle"><img alt="Profile photo preview" src="{{IMG}}"></div>
  <div class="ctl">
    <label class="btn">Change photo<input type="file" accept="image/*"></label>
    <label class="zoom"><span>Zoom</span><input type="range" min="1" max="3" step="0.05" value="1"></label>
    <label class="zoom"><span>Position</span><input type="range" min="-50" max="50" value="0" data-pos></label>
    <button type="button" class="save">Save avatar</button>
    <p role="status"></p>
  </div>
</div>`,
css:`.cle-avup{box-sizing:border-box;display:flex;gap:24px;align-items:center;flex-wrap:wrap;justify-content:center;width:min(480px,100%);padding:24px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-avup .circle{width:140px;height:140px;border-radius:50%;overflow:hidden;border:3px solid #B9F36B;box-shadow:0 0 0 6px rgba(185,243,107,.12);background:#2B3136}
.cle-avup img{width:100%;height:100%;object-fit:cover;transition:transform .1s}
.cle-avup .ctl{display:grid;gap:12px;flex:1;min-width:200px}
.cle-avup .btn{position:relative;display:inline-block;padding:9px 14px;border-radius:10px;border:1px solid #343A3F;background:#2B3136;font-weight:600;cursor:pointer;text-align:center}
.cle-avup .btn:focus-within{outline:2px solid #A78BFA}.cle-avup .btn input{position:absolute;inset:0;opacity:0;cursor:pointer}
.cle-avup .zoom{display:grid;gap:4px;color:#92999F;font-size:12px}
.cle-avup input[type=range]{accent-color:#B9F36B;width:100%}
.cle-avup .save{padding:10px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 14px Inter,sans-serif;cursor:pointer}
.cle-avup .save:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cle-avup p{margin:0;min-height:1em;color:#B9F36B;font-size:13px}
@media (prefers-reduced-motion:reduce){.cle-avup,.cle-avup *,.cle-avup::before,.cle-avup::after,.cle-avup *::before,.cle-avup *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-avup]');if(!w)return;var img=w.querySelector('img'),z=w.querySelector('.zoom input'),pos=w.querySelector('[data-pos]'),st=w.querySelector('[role=status]');
function upd(){img.style.transform='scale('+z.value+') translateY('+pos.value/z.value+'%)';}
z.addEventListener('input',upd);pos.addEventListener('input',upd);
w.querySelector('input[type=file]').addEventListener('change',function(e){var f=e.target.files[0];if(f){img.src=URL.createObjectURL(f);z.value=1;pos.value=0;upd();st.textContent='';}});
w.querySelector('.save').addEventListener('click',function(){st.textContent='Avatar saved.';});
})();`});

R({c:'media', n:'Filterable Photo Gallery', d:'A responsive gallery with category filter pills; tiles fade out and back in when you switch filters.', l:'Easy', s:'.cle-gal', p:'full', tags:['gallery','filter','portfolio'],
h:`<section class="cle-gal" data-gal>
  <div class="pills" role="group" aria-label="Filter photos">
    <button type="button" aria-pressed="true" data-f="all">All</button><button type="button" aria-pressed="false" data-f="travel">Travel</button><button type="button" aria-pressed="false" data-f="food">Food</button><button type="button" aria-pressed="false" data-f="city">City</button>
  </div>
  <ul class="tiles">
    <li data-c="travel" style="--g:linear-gradient(135deg,#5EE7F5,#A78BFA)"><span>Lagoon morning</span></li>
    <li data-c="food" style="--g:linear-gradient(135deg,#F5C76B,#FF7777)"><span>Street tacos</span></li>
    <li data-c="city" style="--g:linear-gradient(135deg,#343A3F,#A78BFA)"><span>Night tram</span></li>
    <li data-c="travel" style="--g:linear-gradient(135deg,#B9F36B,#5EE7F5)"><span>Ridge trail</span></li>
    <li data-c="city" style="--g:linear-gradient(135deg,#F5C76B,#A78BFA)"><span>Rooftops</span></li>
    <li data-c="food" style="--g:linear-gradient(135deg,#B9F36B,#F5C76B)"><span>Market greens</span></li>
  </ul>
  <p class="sr" role="status"></p>
</section>`,
css:`.cle-gal{max-width:960px;margin:0 auto;padding:40px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-gal .pills{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:20px}
.cle-gal .pills button{padding:8px 16px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.cle-gal .pills button[aria-pressed=true]{background:#B9F36B;border-color:#B9F36B;color:#151719}
.cle-gal button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cle-gal .tiles{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:12px}
.cle-gal li{position:relative;aspect-ratio:4/3;border-radius:16px;background:var(--g);overflow:hidden;transition:opacity .3s,transform .3s}
.cle-gal li span{position:absolute;left:12px;bottom:12px;padding:4px 10px;border-radius:999px;background:rgba(21,23,25,.7);font-weight:600;font-size:12px}
.cle-gal li.out{opacity:0;transform:scale(.94)}.cle-gal li[hidden]{display:none}
.cle-gal .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.cle-gal li{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-gal]');if(!w)return;var items=w.querySelectorAll('.tiles li'),st=w.querySelector('[role=status]');
w.querySelectorAll('[data-f]').forEach(function(b){b.addEventListener('click',function(){var f=b.dataset.f,n=0;
w.querySelectorAll('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x===b);});
items.forEach(function(li){var show=f==='all'||li.dataset.c===f;if(show)n++;li.classList.add('out');setTimeout(function(){li.hidden=!show;requestAnimationFrame(function(){if(show)li.classList.remove('out');});},200);});
st.textContent=n+' photos shown';});});
})();`});

R({c:'media', n:'Custom Video Player Controls', d:'A branded video player skin with play, seek, time, mute, speed and fullscreen. Works with any <video> source; shows a demo clock if none is set.', l:'Advanced', s:'.cle-vp', p:'center', tags:['video','player','controls'],
h:`<div class="cle-vp" data-vp>
  <div class="screen"><video playsinline preload="metadata"></video><div class="poster" aria-hidden="true">▶</div></div>
  <div class="bar">
    <button type="button" class="play" aria-label="Play">▶</button>
    <input type="range" class="seek" min="0" max="100" step="0.1" value="0" aria-label="Seek">
    <span class="time">0:00 / 1:30</span>
    <button type="button" class="mute" aria-label="Mute">🔊</button>
    <button type="button" class="speed" aria-label="Playback speed">1×</button>
    <button type="button" class="fs" aria-label="Full screen">⛶</button>
  </div>
</div>`,
css:`.cle-vp{box-sizing:border-box;width:min(640px,100%);border-radius:16px;overflow:hidden;background:#000;border:1px solid #343A3F;font:13px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-vp .screen{position:relative;aspect-ratio:16/9;background:radial-gradient(circle at 30% 30%,rgba(167,139,250,.35),transparent 60%),radial-gradient(circle at 70% 70%,rgba(185,243,107,.25),transparent 60%),#151719}
.cle-vp video{width:100%;height:100%;display:block}
.cle-vp .poster{position:absolute;inset:0;display:grid;place-items:center;font-size:42px;color:#B9F36B;pointer-events:none;transition:opacity .2s}
.cle-vp.playing .poster{opacity:0}
.cle-vp .bar{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#22272B}
.cle-vp button{min-width:32px;height:32px;border:0;border-radius:8px;background:#2B3136;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.cle-vp button:hover{background:#343A3F}.cle-vp button:focus-visible,.cle-vp .seek:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cle-vp .play{background:#B9F36B;color:#151719}
.cle-vp .seek{flex:1;accent-color:#B9F36B;min-width:60px}
.cle-vp .time{font-family:"JetBrains Mono",monospace;color:#92999F;white-space:nowrap}
@media (max-width:480px){.cle-vp .speed,.cle-vp .time{display:none}}
@media (prefers-reduced-motion:reduce){.cle-vp,.cle-vp *,.cle-vp::before,.cle-vp::after,.cle-vp *::before,.cle-vp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-vp]');if(!w)return;
var v=w.querySelector('video'),play=w.querySelector('.play'),seek=w.querySelector('.seek'),time=w.querySelector('.time'),mute=w.querySelector('.mute'),sp=w.querySelector('.speed'),rates=[1,1.25,1.5,2,.75];
/* Demo clock when the video has no source: swap in v.src = 'your.mp4' and it drives the real video. */
var demo=!v.getAttribute('src'),t=0,dur=90,rate=1,timer=null,muted=false;
function fmt(s){s=Math.floor(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function cur(){return demo?t:v.currentTime;}function len(){return demo?dur:(v.duration||0);}
function paint(){seek.value=len()?cur()/len()*100:0;time.textContent=fmt(cur())+' / '+fmt(len());}
function setPlaying(p){w.classList.toggle('playing',p);play.textContent=p?'❚❚':'▶';play.setAttribute('aria-label',p?'Pause':'Play');}
play.addEventListener('click',function(){if(demo){if(timer){clearInterval(timer);timer=null;setPlaying(false);}else{timer=setInterval(function(){t=Math.min(dur,t+.25*rate);paint();if(t>=dur){clearInterval(timer);timer=null;setPlaying(false);}},250);setPlaying(true);}}else{v.paused?v.play():v.pause();}});
v.addEventListener('play',function(){setPlaying(true)});v.addEventListener('pause',function(){setPlaying(false)});v.addEventListener('timeupdate',paint);v.addEventListener('loadedmetadata',paint);
seek.addEventListener('input',function(){var s=seek.value/100*len();if(demo)t=s;else v.currentTime=s;paint();});
mute.addEventListener('click',function(){muted=!muted;v.muted=muted;mute.textContent=muted?'🔇':'🔊';mute.setAttribute('aria-label',muted?'Unmute':'Mute');});
sp.addEventListener('click',function(){rate=rates[(rates.indexOf(rate)+1)%rates.length];v.playbackRate=rate;sp.textContent=rate+'×';});
w.querySelector('.fs').addEventListener('click',function(){var s=w.querySelector('.screen');if(document.fullscreenElement)document.exitFullscreen();else if(s.requestFullscreen)s.requestFullscreen();});
paint();
})();`});

R({c:'media', n:'Podcast Player Card', d:'An episode card with cover art, play/pause, skip back 15 / forward 30, a seek slider and playback speed. Demo clock included.', l:'Medium', s:'.cle-pod', p:'center', tags:['audio','podcast','player'],
h:`<div class="cle-pod" data-pod>
  <div class="art" aria-hidden="true">EP<b>42</b></div>
  <div class="body">
    <small>The Build Show · Episode 42</small>
    <h3>Shipping fast without breaking trust</h3>
    <input type="range" min="0" max="2460" value="0" aria-label="Seek">
    <div class="times"><span class="cur">0:00</span><span>41:00</span></div>
    <div class="ctl">
      <button type="button" class="sp" aria-label="Playback speed">1×</button>
      <button type="button" data-skip="-15" aria-label="Back 15 seconds">↺15</button>
      <button type="button" class="pp" aria-label="Play">▶</button>
      <button type="button" data-skip="30" aria-label="Forward 30 seconds">30↻</button>
    </div>
  </div>
</div>`,
css:`.cle-pod{box-sizing:border-box;display:flex;gap:18px;width:min(520px,100%);padding:18px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-pod .art{flex:none;display:flex;flex-direction:column;justify-content:flex-end;width:120px;aspect-ratio:1;padding:12px;border-radius:14px;background:linear-gradient(135deg,#A78BFA,#B9F36B);color:#151719;font:700 13px "Space Grotesk",sans-serif;box-sizing:border-box}
.cle-pod .art b{font-size:44px;line-height:1}
.cle-pod .body{flex:1;min-width:0;display:grid;gap:8px}
.cle-pod small{color:#92999F}.cle-pod h3{margin:0;font:700 17px/1.3 "Space Grotesk",sans-serif}
.cle-pod input{width:100%;accent-color:#B9F36B}
.cle-pod .times{display:flex;justify-content:space-between;color:#92999F;font:12px "JetBrains Mono",monospace}
.cle-pod .ctl{display:flex;align-items:center;justify-content:center;gap:10px}
.cle-pod button{height:36px;min-width:40px;padding:0 8px;border:0;border-radius:10px;background:#2B3136;color:#F5F5F0;font:600 12px Inter,sans-serif;cursor:pointer}
.cle-pod .pp{width:48px;height:48px;border-radius:50%;background:#B9F36B;color:#151719;font-size:16px}
.cle-pod button:focus-visible,.cle-pod input:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:460px){.cle-pod{flex-direction:column}.cle-pod .art{width:100%;aspect-ratio:3/1}}
@media (prefers-reduced-motion:reduce){.cle-pod,.cle-pod *,.cle-pod::before,.cle-pod::after,.cle-pod *::before,.cle-pod *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-pod]');if(!w)return;var r=w.querySelector('input'),cur=w.querySelector('.cur'),pp=w.querySelector('.pp'),sp=w.querySelector('.sp'),rate=1,timer=null;
function fmt(s){s=Math.floor(s);return Math.floor(s/60)+':'+('0'+s%60).slice(-2);}
function paint(){cur.textContent=fmt(r.value);}
pp.addEventListener('click',function(){if(timer){clearInterval(timer);timer=null;pp.textContent='▶';pp.setAttribute('aria-label','Play');}else{timer=setInterval(function(){r.value=+r.value+rate;paint();},1000);pp.textContent='❚❚';pp.setAttribute('aria-label','Pause');}});
w.querySelectorAll('[data-skip]').forEach(function(b){b.addEventListener('click',function(){r.value=+r.value+(+b.dataset.skip);paint();});});
sp.addEventListener('click',function(){rate=rate>=2?1:rate+.5;sp.textContent=rate+'×';});
r.addEventListener('input',paint);
})();`});

R({c:'media', n:'Waveform Audio Player', d:'A voice-note style player: tap the waveform to seek, bars fill with the accent colour as it plays.', l:'Medium', s:'.cle-wave', p:'center', tags:['audio','waveform','player'],
h:`<div class="cle-wave" data-wave>
  <button type="button" class="pp" aria-label="Play">▶</button>
  <div class="bars" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="48" aria-valuenow="0" aria-valuetext="0:00"></div>
  <span class="t">0:48</span>
</div>`,
css:`.cle-wave{box-sizing:border-box;display:flex;align-items:center;gap:14px;width:min(440px,100%);padding:14px 18px;border-radius:999px;background:#22272B;border:1px solid #343A3F;font:13px "JetBrains Mono",monospace;color:#92999F}
.cle-wave .pp{flex:none;width:42px;height:42px;border:0;border-radius:50%;background:#B9F36B;color:#151719;font-size:14px;cursor:pointer}
.cle-wave .bars{flex:1;display:flex;align-items:center;gap:2px;height:40px;cursor:pointer}
.cle-wave .bars i{flex:1;border-radius:2px;background:#343A3F;transition:background .15s}
.cle-wave .bars i.on{background:#B9F36B}
.cle-wave .pp:focus-visible,.cle-wave .bars:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.cle-wave,.cle-wave *,.cle-wave::before,.cle-wave::after,.cle-wave *::before,.cle-wave *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-wave]');if(!w)return;var bars=w.querySelector('.bars'),pp=w.querySelector('.pp'),t=w.querySelector('.t'),N=48,dur=48,pos=0,timer=null;
for(var i=0;i<N;i++){var b=document.createElement('i');b.style.height=(20+Math.abs(Math.sin(i*1.7)*60)+Math.abs(Math.cos(i*.6))*20)+'%';bars.appendChild(b);}
var all=bars.querySelectorAll('i');
function fmt(s){return Math.floor(s/60)+':'+('0'+Math.floor(s%60)).slice(-2);}
function paint(){var k=Math.round(pos/dur*N);all.forEach(function(b,i){b.classList.toggle('on',i<k)});t.textContent=fmt(timer||pos?pos:dur);bars.setAttribute('aria-valuenow',Math.round(pos));bars.setAttribute('aria-valuetext',fmt(pos));}
function stop(){clearInterval(timer);timer=null;pp.textContent='▶';pp.setAttribute('aria-label','Play');}
pp.addEventListener('click',function(){if(timer)return stop();if(pos>=dur)pos=0;timer=setInterval(function(){pos=Math.min(dur,pos+.2);paint();if(pos>=dur)stop();},200);pp.textContent='❚❚';pp.setAttribute('aria-label','Pause');});
bars.addEventListener('click',function(e){var r=bars.getBoundingClientRect();pos=(e.clientX-r.left)/r.width*dur;paint();});
bars.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){pos=Math.min(dur,pos+2);paint();}if(e.key==='ArrowLeft'){pos=Math.max(0,pos-2);paint();}});
paint();
})();`});

R({c:'media', n:'Music Playlist Player', d:'A now-playing panel with a track list: click a track to play it, prev/next buttons, and an animated equalizer on the active row.', l:'Medium', s:'.cle-pl', p:'center', tags:['music','playlist','audio'],
h:`<div class="cle-pl" data-pl>
  <div class="now"><div class="cover" aria-hidden="true"></div><div><small>Now playing</small><b class="title">Neon Rain</b><span class="artist">Lumen Drift</span></div></div>
  <div class="ctl"><button type="button" class="prev" aria-label="Previous track">⏮</button><button type="button" class="pp" aria-label="Pause">❚❚</button><button type="button" class="next" aria-label="Next track">⏭</button></div>
  <ol class="list">
    <li><button type="button" aria-current="true"><span class="n">1</span><span class="nm">Neon Rain<em>Lumen Drift</em></span><span class="d">3:42</span></button></li>
    <li><button type="button"><span class="n">2</span><span class="nm">Glass Hours<em>Sola Park</em></span><span class="d">4:05</span></button></li>
    <li><button type="button"><span class="n">3</span><span class="nm">Low Orbit<em>Kite &amp; Wire</em></span><span class="d">2:58</span></button></li>
    <li><button type="button"><span class="n">4</span><span class="nm">Paper Moons<em>Lumen Drift</em></span><span class="d">3:21</span></button></li>
  </ol>
</div>`,
css:`.cle-pl{box-sizing:border-box;width:min(400px,100%);padding:18px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-pl .now{display:flex;gap:14px;align-items:center}
.cle-pl .cover{width:64px;height:64px;border-radius:12px;background:conic-gradient(from 45deg,#B9F36B,#A78BFA,#5EE7F5,#B9F36B)}
.cle-pl small{display:block;color:#92999F;font-size:11px;text-transform:uppercase;letter-spacing:.08em}.cle-pl .title{display:block;font:700 18px "Space Grotesk",sans-serif}.cle-pl .artist{color:#92999F}
.cle-pl .ctl{display:flex;justify-content:center;gap:12px;margin:16px 0}
.cle-pl .ctl button{width:42px;height:42px;border:0;border-radius:50%;background:#2B3136;color:#F5F5F0;cursor:pointer}
.cle-pl .ctl .pp{background:#B9F36B;color:#151719}
.cle-pl .list{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.cle-pl .list button{display:flex;align-items:center;gap:12px;width:100%;padding:10px;border:0;border-radius:10px;background:none;color:inherit;text-align:left;font:inherit;cursor:pointer}
.cle-pl .list button:hover{background:#2B3136}
.cle-pl .list button[aria-current=true]{background:rgba(185,243,107,.1);color:#B9F36B}
.cle-pl .n{width:18px;color:#92999F;text-align:center}.cle-pl .nm{flex:1}.cle-pl em{display:block;font-style:normal;color:#92999F;font-size:12px}.cle-pl .d{color:#92999F;font:12px "JetBrains Mono",monospace}
.cle-pl [aria-current=true] .n{font-size:0;display:flex;gap:2px;align-items:flex-end;height:14px}
.cle-pl [aria-current=true] .n::before,.cle-pl [aria-current=true] .n::after{content:"";width:4px;background:#B9F36B;animation:cle-eq .8s ease-in-out infinite alternate}
.cle-pl [aria-current=true] .n::after{animation-delay:-.4s}
.cle-pl.paused [aria-current=true] .n::before,.cle-pl.paused [aria-current=true] .n::after{animation-play-state:paused}
.cle-pl button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes cle-eq{from{height:3px}to{height:14px}}
@media (prefers-reduced-motion:reduce){.cle-pl [aria-current=true] .n::before,.cle-pl [aria-current=true] .n::after{animation:none;height:10px}}`,
js:`(function(){
var w=document.querySelector('[data-pl]');if(!w)return;var items=w.querySelectorAll('.list button'),i=0,pp=w.querySelector('.pp');
function go(n){i=(n+items.length)%items.length;items.forEach(function(b,k){if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
var b=items[i];w.querySelector('.title').textContent=b.querySelector('.nm').firstChild.textContent;w.querySelector('.artist').textContent=b.querySelector('em').textContent;w.classList.remove('paused');pp.textContent='❚❚';pp.setAttribute('aria-label','Pause');}
items.forEach(function(b,k){b.addEventListener('click',function(){go(k)})});
w.querySelector('.prev').addEventListener('click',function(){go(i-1)});w.querySelector('.next').addEventListener('click',function(){go(i+1)});
pp.addEventListener('click',function(){var p=w.classList.toggle('paused');pp.textContent=p?'▶':'❚❚';pp.setAttribute('aria-label',p?'Play':'Pause');});
})();`});

R({c:'media', n:'File Manager Grid and List', d:'A file browser with a grid/list view toggle, file-type icons, sizes and a selected state.', l:'Medium', s:'.cle-fm', p:'full', tags:['files','drive','toggle'],
h:`<section class="cle-fm grid" data-fm>
  <header><h3>My files</h3><div role="group" aria-label="View"><button type="button" data-v="grid" aria-pressed="true">Grid</button><button type="button" data-v="list" aria-pressed="false">List</button></div></header>
  <ul>
    <li><button type="button"><i style="--c:#FF7777">PDF</i><b>Brand guidelines.pdf</b><span>2.4 MB · Today</span></button></li>
    <li><button type="button"><i style="--c:#5EE7F5">DOC</i><b>Launch copy.docx</b><span>88 KB · Yesterday</span></button></li>
    <li><button type="button"><i style="--c:#B9F36B">XLS</i><b>Q4 budget.xlsx</b><span>140 KB · Dec 2</span></button></li>
    <li><button type="button"><i style="--c:#A78BFA">FIG</i><b>Homepage v3.fig</b><span>12 MB · Nov 28</span></button></li>
    <li><button type="button"><i style="--c:#F5C76B">ZIP</i><b>Assets export.zip</b><span>64 MB · Nov 20</span></button></li>
    <li><button type="button"><i style="--c:#92999F">MP4</i><b>Demo walkthrough.mp4</b><span>210 MB · Nov 12</span></button></li>
  </ul>
</section>`,
css:`.cle-fm{max-width:900px;margin:0 auto;padding:32px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-fm header{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}.cle-fm h3{margin:0;font:700 20px "Space Grotesk",sans-serif}
.cle-fm [role=group]{display:flex;padding:3px;border-radius:10px;background:#22272B;border:1px solid #343A3F}
.cle-fm [role=group] button{padding:6px 12px;border:0;border-radius:7px;background:none;color:#92999F;font:600 13px Inter,sans-serif;cursor:pointer}
.cle-fm [role=group] [aria-pressed=true]{background:#2B3136;color:#F5F5F0}
.cle-fm ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.cle-fm.grid ul{grid-template-columns:repeat(auto-fill,minmax(160px,1fr))}
.cle-fm li button{width:100%;display:grid;gap:4px;padding:14px;border-radius:14px;border:1px solid #343A3F;background:#22272B;color:inherit;text-align:left;font:inherit;cursor:pointer;transition:border-color .2s}
.cle-fm li button:hover{border-color:#92999F}.cle-fm li button[aria-pressed=true]{border-color:#B9F36B;background:rgba(185,243,107,.06)}
.cle-fm i{display:grid;place-items:center;width:44px;height:52px;margin-bottom:6px;border-radius:6px 14px 6px 6px;background:#2B3136;border-top:3px solid var(--c);color:var(--c);font:700 11px "JetBrains Mono",monospace;font-style:normal}
.cle-fm b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cle-fm span{color:#92999F;font-size:12px}
.cle-fm.list li button{grid-template-columns:auto 1fr auto;align-items:center;gap:14px;padding:10px 14px}
.cle-fm.list i{width:34px;height:40px;margin:0}
.cle-fm button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cle-fm,.cle-fm *,.cle-fm::before,.cle-fm::after,.cle-fm *::before,.cle-fm *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-fm]');if(!w)return;
w.querySelectorAll('[data-v]').forEach(function(b){b.addEventListener('click',function(){w.classList.remove('grid','list');w.classList.add(b.dataset.v);w.querySelectorAll('[data-v]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});});});
w.querySelectorAll('li button').forEach(function(b){b.setAttribute('aria-pressed','false');b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true');});});
})();`});

R({c:'media', n:'Sortable Drag-and-Drop List', d:'Reorder items by dragging the handle, or with the keyboard using the up/down buttons. Announces the new position.', l:'Advanced', s:'.cle-sort', p:'center', tags:['drag','sortable','reorder'],
h:`<div class="cle-sort" data-sort>
  <h3 id="cle-sort-h">Homepage sections</h3>
  <ol aria-labelledby="cle-sort-h">
    <li draggable="true"><span class="h" aria-hidden="true">⋮⋮</span><b>Hero</b><button type="button" data-m="-1" aria-label="Move Hero up">↑</button><button type="button" data-m="1" aria-label="Move Hero down">↓</button></li>
    <li draggable="true"><span class="h" aria-hidden="true">⋮⋮</span><b>Logo strip</b><button type="button" data-m="-1" aria-label="Move Logo strip up">↑</button><button type="button" data-m="1" aria-label="Move Logo strip down">↓</button></li>
    <li draggable="true"><span class="h" aria-hidden="true">⋮⋮</span><b>Features</b><button type="button" data-m="-1" aria-label="Move Features up">↑</button><button type="button" data-m="1" aria-label="Move Features down">↓</button></li>
    <li draggable="true"><span class="h" aria-hidden="true">⋮⋮</span><b>Testimonials</b><button type="button" data-m="-1" aria-label="Move Testimonials up">↑</button><button type="button" data-m="1" aria-label="Move Testimonials down">↓</button></li>
    <li draggable="true"><span class="h" aria-hidden="true">⋮⋮</span><b>Pricing</b><button type="button" data-m="-1" aria-label="Move Pricing up">↑</button><button type="button" data-m="1" aria-label="Move Pricing down">↓</button></li>
  </ol>
  <p class="sr" role="status"></p>
</div>`,
css:`.cle-sort{box-sizing:border-box;width:min(400px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-sort h3{margin:0 0 12px;font:700 18px "Space Grotesk",sans-serif}
.cle-sort ol{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.cle-sort li{display:flex;align-items:center;gap:10px;padding:12px;border-radius:12px;background:#22272B;border:1px solid #343A3F;transition:transform .15s,border-color .15s}
.cle-sort li.drag{opacity:.4}.cle-sort li.over{border-color:#B9F36B;transform:scale(1.01)}
.cle-sort .h{cursor:grab;color:#92999F;letter-spacing:-3px}
.cle-sort b{flex:1;font-weight:600}
.cle-sort button{width:28px;height:28px;border:0;border-radius:8px;background:#2B3136;color:#F5F5F0;cursor:pointer}
.cle-sort button:hover{background:#B9F36B;color:#151719}.cle-sort button:focus-visible{outline:2px solid #A78BFA}
.cle-sort .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.cle-sort,.cle-sort *,.cle-sort::before,.cle-sort::after,.cle-sort *::before,.cle-sort *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-sort]');if(!w)return;var ol=w.querySelector('ol'),st=w.querySelector('[role=status]'),drag=null;
function say(li){var i=Array.prototype.indexOf.call(ol.children,li)+1;st.textContent=li.querySelector('b').textContent+' moved to position '+i+' of '+ol.children.length;}
ol.addEventListener('click',function(e){var b=e.target.closest('[data-m]');if(!b)return;var li=b.parentNode,m=+b.dataset.m;
if(m<0&&li.previousElementSibling)ol.insertBefore(li,li.previousElementSibling);else if(m>0&&li.nextElementSibling)ol.insertBefore(li.nextElementSibling,li);b.focus();say(li);});
ol.addEventListener('dragstart',function(e){drag=e.target.closest('li');drag.classList.add('drag');e.dataTransfer.effectAllowed='move';});
ol.addEventListener('dragover',function(e){e.preventDefault();var li=e.target.closest('li');ol.querySelectorAll('.over').forEach(function(x){x.classList.remove('over')});if(li&&li!==drag)li.classList.add('over');});
ol.addEventListener('drop',function(e){e.preventDefault();var li=e.target.closest('li');if(li&&drag&&li!==drag){var r=li.getBoundingClientRect();ol.insertBefore(drag,e.clientY>r.top+r.height/2?li.nextSibling:li);say(drag);}});
ol.addEventListener('dragend',function(){if(drag)drag.classList.remove('drag');ol.querySelectorAll('.over').forEach(function(x){x.classList.remove('over')});drag=null;});
})();`});

R({c:'media', n:'Kanban Drag-and-Drop Board', d:'Three-column task board: drag cards between columns, or focus a card and press the arrow keys to move it. Column counts update live.', l:'Advanced', s:'.cle-kb', p:'full', tags:['kanban','drag','board'],
h:`<section class="cle-kb" data-kb>
  <div class="col" data-col="To do"><h3>To do <span>0</span></h3><ul><li draggable="true" tabindex="0">Write launch email<em>Marketing</em></li><li draggable="true" tabindex="0">Fix pricing typo<em>Web</em></li><li draggable="true" tabindex="0">Record demo video<em>Product</em></li></ul></div>
  <div class="col" data-col="Doing"><h3>Doing <span>0</span></h3><ul><li draggable="true" tabindex="0">New onboarding flow<em>Product</em></li></ul></div>
  <div class="col" data-col="Done"><h3>Done <span>0</span></h3><ul><li draggable="true" tabindex="0">Set up analytics<em>Web</em></li></ul></div>
  <p class="sr" role="status"></p>
</section>`,
css:`.cle-kb{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:960px;margin:0 auto;padding:32px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-kb .col{padding:14px;border-radius:16px;background:#22272B;border:1px solid #343A3F;transition:border-color .2s}
.cle-kb .col.over{border-color:#B9F36B}
.cle-kb h3{display:flex;justify-content:space-between;margin:0 0 12px;font:700 15px "Space Grotesk",sans-serif}
.cle-kb h3 span{padding:2px 9px;border-radius:999px;background:#2B3136;color:#92999F;font:600 12px Inter,sans-serif}
.cle-kb ul{list-style:none;margin:0;padding:0;display:grid;gap:8px;min-height:80px}
.cle-kb li{padding:12px;border-radius:12px;background:#2B3136;border:1px solid #343A3F;cursor:grab;font-weight:600}
.cle-kb li em{display:block;margin-top:6px;font:500 11px Inter,sans-serif;font-style:normal;color:#A78BFA}
.cle-kb li:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.cle-kb li.drag{opacity:.4}
.cle-kb .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (max-width:700px){.cle-kb{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.cle-kb,.cle-kb *,.cle-kb::before,.cle-kb::after,.cle-kb *::before,.cle-kb *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-kb]');if(!w)return;var cols=w.querySelectorAll('.col'),st=w.querySelector('[role=status]'),drag=null;
function count(){cols.forEach(function(c){c.querySelector('h3 span').textContent=c.querySelectorAll('li').length;});}
function moved(li){st.textContent=li.firstChild.textContent+' moved to '+li.closest('.col').dataset.col;count();}
w.addEventListener('dragstart',function(e){drag=e.target.closest('li');if(drag)drag.classList.add('drag');});
w.addEventListener('dragend',function(){if(drag)drag.classList.remove('drag');cols.forEach(function(c){c.classList.remove('over')});drag=null;});
cols.forEach(function(c){c.addEventListener('dragover',function(e){e.preventDefault();c.classList.add('over');});c.addEventListener('dragleave',function(){c.classList.remove('over');});
c.addEventListener('drop',function(e){e.preventDefault();c.classList.remove('over');if(drag){c.querySelector('ul').appendChild(drag);moved(drag);}});});
w.addEventListener('keydown',function(e){var li=e.target.closest('li');if(!li)return;var ci=Array.prototype.indexOf.call(cols,li.closest('.col'));
if(e.key==='ArrowRight'&&ci<2){cols[ci+1].querySelector('ul').appendChild(li);}else if(e.key==='ArrowLeft'&&ci>0){cols[ci-1].querySelector('ul').appendChild(li);}else return;e.preventDefault();li.focus();moved(li);});
count();
})();`});

R({c:'media', n:'File Type Icon Set', d:'Pure CSS document icons with a folded corner and colour-coded type label: PDF, DOC, XLS, PPT, ZIP, IMG, MP3, CODE.', l:'Easy', s:'.cle-fti', p:'center', tags:['icons','files','css-only'],
h:`<ul class="cle-fti" aria-label="File types">
  <li style="--c:#FF7777"><i>PDF</i>Report</li>
  <li style="--c:#5EE7F5"><i>DOC</i>Contract</li>
  <li style="--c:#B9F36B"><i>XLS</i>Budget</li>
  <li style="--c:#F5C76B"><i>PPT</i>Pitch</li>
  <li style="--c:#A78BFA"><i>ZIP</i>Assets</li>
  <li style="--c:#FF9FD2"><i>IMG</i>Photo</li>
  <li style="--c:#7EE0B5"><i>MP3</i>Podcast</li>
  <li style="--c:#F5F5F0"><i>&lt;/&gt;</i>Script</li>
</ul>`,
css:`.cle-fti{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,88px);gap:20px;font:13px Inter,system-ui,sans-serif;color:#92999F;text-align:center}
.cle-fti li{display:grid;justify-items:center;gap:8px}
.cle-fti i{position:relative;display:flex;align-items:flex-end;justify-content:center;width:56px;height:70px;padding-bottom:10px;box-sizing:border-box;border-radius:8px;background:#22272B;border:1px solid #343A3F;clip-path:polygon(0 0,68% 0,100% 26%,100% 100%,0 100%);font:700 11px "JetBrains Mono",monospace;font-style:normal;color:#151719;transition:transform .2s}
.cle-fti i::before{content:"";position:absolute;top:0;right:0;width:32%;height:26%;background:var(--c);opacity:.5;border-bottom-left-radius:6px}
.cle-fti i::after{content:"";position:absolute;left:6px;right:6px;bottom:8px;height:16px;border-radius:4px;background:var(--c)}
.cle-fti i{isolation:isolate}.cle-fti i::after{z-index:-1}.cle-fti li:hover i{transform:translateY(-4px)}
@media (max-width:420px){.cle-fti{grid-template-columns:repeat(2,88px)}}
@media (prefers-reduced-motion:reduce){.cle-fti i{transition:none}}
/* a11y: contrast and focus */.cle-fti > li:nth-of-type(1) > i{color:#969798}.cle-fti > li:nth-of-type(2) > i{color:#969798}.cle-fti > li:nth-of-type(3) > i{color:#969798}.cle-fti > li:nth-of-type(4) > i{color:#969798}.cle-fti > li:nth-of-type(5) > i{color:#969798}.cle-fti > li:nth-of-type(6) > i{color:#969798}.cle-fti > li:nth-of-type(7) > i{color:#969798}.cle-fti > li:nth-of-type(8) > i{color:#969798}`,
js:``});

R({c:'media', n:'Storage Usage Meter', d:'A segmented storage bar broken down by file type with a legend, total used and an upgrade nudge when nearly full.', l:'Easy', s:'.cle-store', p:'center', tags:['storage','meter','usage'],
h:`<div class="cle-store">
  <div class="top"><b>Storage</b><span><strong>17.8 GB</strong> of 20 GB used</span></div>
  <div class="bar" role="img" aria-label="Storage: photos 8.2 GB, videos 6.1 GB, documents 2.3 GB, other 1.2 GB, 2.2 GB free">
    <i style="--w:41%;--c:#B9F36B"></i><i style="--w:30.5%;--c:#A78BFA"></i><i style="--w:11.5%;--c:#5EE7F5"></i><i style="--w:6%;--c:#F5C76B"></i>
  </div>
  <ul><li style="--c:#B9F36B">Photos <b>8.2 GB</b></li><li style="--c:#A78BFA">Videos <b>6.1 GB</b></li><li style="--c:#5EE7F5">Docs <b>2.3 GB</b></li><li style="--c:#F5C76B">Other <b>1.2 GB</b></li></ul>
  <p class="warn">You're almost out of space. <a href="#">Upgrade to 200 GB</a></p>
</div>`,
css:`.cle-store{box-sizing:border-box;width:min(440px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-store .top{display:flex;justify-content:space-between;margin-bottom:12px}.cle-store .top span{color:#92999F}.cle-store strong{color:#F5F5F0}
.cle-store .bar{display:flex;gap:3px;height:12px;border-radius:999px;overflow:hidden;background:#2B3136}
.cle-store .bar i{width:var(--w);background:var(--c);animation:cle-grow 1s cubic-bezier(.2,.7,.2,1) both}
.cle-store ul{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}
.cle-store li{display:flex;align-items:center;gap:8px;color:#92999F;font-size:13px}.cle-store li::before{content:"";width:10px;height:10px;border-radius:3px;background:var(--c)}
.cle-store li b{margin-left:auto;color:#F5F5F0;font-weight:600}
.cle-store .warn{margin:16px 0 0;padding:10px 12px;border-radius:10px;background:rgba(245,199,107,.1);color:#F5C76B;font-size:13px}
.cle-store a{color:#F5F5F0;font-weight:700}
@keyframes cle-grow{from{width:0}}
@media (prefers-reduced-motion:reduce){.cle-store .bar i{animation:none}}`,
js:``});

/* ================= CHAT & MESSAGING ================= */
R({c:'chat', n:'Chat Bubbles Set', d:'Sent and received message bubbles with grouped tails, timestamps and read receipts, in a scrollable log.', l:'Easy', s:'.cle-bub', p:'center', tags:['chat','bubbles','messages'],
h:`<div class="cle-bub" role="log" aria-label="Conversation with Maya">
  <div class="msg in"><p>Hey! Did the new landing page go live?</p></div>
  <div class="msg in"><p>The client wants to see it before lunch 🙏</p><time>10:02</time></div>
  <div class="msg out"><p>Yes, just published it.</p></div>
  <div class="msg out"><p>Here's the preview link: codely.page/launch</p><time>10:04 · <span class="read">Read</span></time></div>
  <div class="msg in"><p>Amazing, sending it over now.</p><time>10:05</time></div>
</div>`,
css:`.cle-bub{box-sizing:border-box;display:flex;flex-direction:column;gap:3px;width:min(400px,100%);padding:18px;border-radius:20px;background:#151719;border:1px solid #343A3F;font:14px/1.45 Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-bub .msg{display:flex;flex-direction:column;max-width:78%}
.cle-bub .in{align-self:flex-start}.cle-bub .out{align-self:flex-end;align-items:flex-end}
.cle-bub p{margin:0;padding:9px 14px;border-radius:18px}
.cle-bub .in p{background:#2B3136;border-bottom-left-radius:6px}
.cle-bub .out p{background:#B9F36B;color:#151719;border-bottom-right-radius:6px}
.cle-bub .in+.in p{border-top-left-radius:6px}.cle-bub .out+.out p{border-top-right-radius:6px}
.cle-bub time{margin:4px 6px 10px;color:#92999F;font-size:11px}
.cle-bub .read{color:#A78BFA}`,
js:``});

R({c:'chat', n:'Typing Indicator Bubble', d:'The classic three bouncing dots inside a chat bubble, plus a "Maya is typing…" label variant. Pure CSS.', l:'Easy', s:'.cle-typing', p:'center', tags:['typing','dots','chat'],
h:`<div class="cle-typing">
  <div class="row"><span class="av" aria-hidden="true">M</span><div class="dots" role="status" aria-label="Maya is typing"><i></i><i></i><i></i></div></div>
  <p class="lbl"><span class="mini" aria-hidden="true"><i></i><i></i><i></i></span> Maya and Leo are typing…</p>
</div>`,
css:`.cle-typing{display:grid;gap:20px;font:13px Inter,system-ui,sans-serif;color:#92999F}
.cle-typing .row{display:flex;align-items:flex-end;gap:10px}
.cle-typing .av{display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#A78BFA;color:#151719;font-weight:700}
.cle-typing .dots{display:flex;gap:5px;padding:14px 16px;border-radius:18px 18px 18px 6px;background:#2B3136}
.cle-typing .dots i,.cle-typing .mini i{width:8px;height:8px;border-radius:50%;background:#92999F;animation:cle-dot 1.2s infinite ease-in-out}
.cle-typing i:nth-child(2){animation-delay:.15s}.cle-typing i:nth-child(3){animation-delay:.3s}
.cle-typing .lbl{display:flex;align-items:center;gap:8px;margin:0}
.cle-typing .mini{display:flex;gap:3px}.cle-typing .mini i{width:5px;height:5px;background:#B9F36B}
@keyframes cle-dot{0%,60%,100%{transform:translateY(0);opacity:.5}30%{transform:translateY(-6px);opacity:1}}
@media (prefers-reduced-motion:reduce){.cle-typing i{animation:none!important;opacity:.8}}`,
js:``});

R({c:'chat', n:'Emoji Picker Popover', d:'A button opens an emoji panel with category tabs and search; picking an emoji inserts it at the cursor in the message box.', l:'Advanced', s:'.cle-emoji', p:'center', tags:['emoji','picker','popover'],
h:`<div class="cle-emoji" data-emoji>
  <div class="field"><label for="cle-emoji-in" class="sr">Message</label><input id="cle-emoji-in" placeholder="Write a message…"><button type="button" class="open" aria-expanded="false" aria-controls="cle-emoji-pop" aria-label="Insert emoji">😊</button></div>
  <div class="pop" id="cle-emoji-pop" hidden>
    <input type="search" class="q" placeholder="Search emoji" aria-label="Search emoji">
    <div class="tabs" role="tablist"></div>
    <div class="grid" role="listbox" aria-label="Emoji"></div>
  </div>
</div>`,
css:`.cle-emoji{position:relative;box-sizing:border-box;width:min(360px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-emoji .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cle-emoji .field{display:flex;gap:6px;padding:6px;border-radius:14px;background:#22272B;border:1px solid #343A3F}
.cle-emoji .field input{flex:1;min-width:0;padding:8px 10px;border:0;background:none;color:inherit;font:inherit;outline:none}
.cle-emoji .open{width:38px;border:0;border-radius:10px;background:#2B3136;font-size:18px;cursor:pointer}
.cle-emoji .pop{position:absolute;bottom:calc(100% + 8px);right:0;width:300px;max-width:100%;padding:10px;border-radius:16px;background:#22272B;border:1px solid #343A3F;box-shadow:0 20px 50px rgba(0,0,0,.5);animation:cle-pop .18s ease}
.cle-emoji .q{box-sizing:border-box;width:100%;padding:8px 10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.cle-emoji .tabs{display:flex;gap:2px;margin:8px 0}
.cle-emoji .tabs button{flex:1;padding:6px 0;border:0;border-radius:8px;background:none;font-size:16px;cursor:pointer}
.cle-emoji .tabs [aria-selected=true]{background:#2B3136;box-shadow:inset 0 -2px #B9F36B}
.cle-emoji .grid{display:grid;grid-template-columns:repeat(8,1fr);gap:2px;max-height:150px;overflow:auto}
.cle-emoji .grid button{aspect-ratio:1;border:0;border-radius:8px;background:none;font-size:20px;cursor:pointer}
.cle-emoji .grid button:hover{background:#2B3136}
.cle-emoji button:focus-visible,.cle-emoji .q:focus-visible{outline:2px solid #B9F36B;outline-offset:1px}
@keyframes cle-pop{from{opacity:0;transform:translateY(6px) scale(.97)}}
@media (prefers-reduced-motion:reduce){.cle-emoji .pop{animation:none}}
/* a11y: contrast and focus */.cle-emoji .open{color:#a6a6a6}`,
js:`(function(){
var w=document.querySelector('[data-emoji]');if(!w)return;
var SETS={'😀':['😀','😁','😂','🤣','😊','😍','🥰','😎','🤩','😅','😉','🙃','😴','🤔','😬','😭'],'👋':['👋','👍','👎','👏','🙌','🙏','💪','🤝','✌️','🤞','👀','🫶','✍️','👌','🤙','☝️'],'🎉':['🎉','🔥','✨','💯','❤️','💚','💜','⭐','🚀','🎯','💡','✅','❌','⚡','🏆','🎁'],'🍕':['🍕','🍔','🌮','🍣','🍩','☕','🍵','🍺','🥑','🍓','🍎','🥐','🍪','🍿','🧁','🥗']};
var NAMES={'😂':'laugh joy','😍':'love heart eyes','👍':'thumbs up yes','🔥':'fire hot','🎉':'party tada','❤️':'heart love','🚀':'rocket launch','✅':'check done','☕':'coffee','🙏':'thanks please','💡':'idea','👀':'eyes look'};
var input=w.querySelector('#cle-emoji-in'),open=w.querySelector('.open'),pop=w.querySelector('.pop'),tabs=w.querySelector('.tabs'),grid=w.querySelector('.grid'),q=w.querySelector('.q'),cur=Object.keys(SETS)[0];
Object.keys(SETS).forEach(function(k){var b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.textContent=k;b.addEventListener('click',function(){cur=k;q.value='';draw();});tabs.appendChild(b);});
function draw(){var term=q.value.trim().toLowerCase(),list=term?[].concat.apply([],Object.keys(SETS).map(function(k){return SETS[k]})).filter(function(e){return (NAMES[e]||'').indexOf(term)>-1}):SETS[cur];
tabs.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-selected',!term&&b.textContent===cur)});grid.innerHTML='';
list.forEach(function(e){var b=document.createElement('button');b.type='button';b.setAttribute('role','option');b.textContent=e;b.setAttribute('aria-label',NAMES[e]||e);b.addEventListener('click',function(){var s=input.selectionStart||input.value.length;input.value=input.value.slice(0,s)+e+input.value.slice(input.selectionEnd||s);toggle(false);input.focus();input.setSelectionRange(s+e.length,s+e.length);});grid.appendChild(b);});}
function toggle(on){pop.hidden=!on;open.setAttribute('aria-expanded',on);if(on){draw();q.focus();}}
open.addEventListener('click',function(){toggle(pop.hidden)});q.addEventListener('input',draw);
w.addEventListener('keydown',function(e){if(e.key==='Escape'&&!pop.hidden){toggle(false);open.focus();}});
document.addEventListener('click',function(e){if(!w.contains(e.target))toggle(false)});
})();`});

R({c:'chat', n:'Live Chat Widget Launcher', d:'A floating chat button that opens a support panel with a greeting, quick replies and a working composer with an auto-reply.', l:'Advanced', s:'.cle-lc', p:'full', tags:['support','widget','chat'],
h:`<div class="cle-lc" data-lc>
  <section class="panel" id="cle-lc-p" role="dialog" aria-label="Chat with support" hidden>
    <header><span class="av" aria-hidden="true">C</span><div><b>Codely Support</b><small><i></i> Usually replies in 2 min</small></div><button type="button" class="x" aria-label="Close chat">×</button></header>
    <div class="log" role="log" aria-live="polite"><p class="in">Hi there 👋 How can we help today?</p></div>
    <div class="quick"><button type="button">Pricing question</button><button type="button">Report a bug</button></div>
    <form><label for="cle-lc-in" class="sr">Message</label><input id="cle-lc-in" placeholder="Type your message…" autocomplete="off"><button type="submit" aria-label="Send">➤</button></form>
  </section>
  <button type="button" class="fab" aria-expanded="false" aria-controls="cle-lc-p" aria-label="Open chat">💬<span class="badge">1</span></button>
</div>`,
css:`.cle-lc{position:relative;min-height:520px;background:#151719;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-lc .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cle-lc .fab{position:absolute;right:20px;bottom:20px;width:58px;height:58px;border:0;border-radius:50%;background:#B9F36B;font-size:24px;cursor:pointer;box-shadow:0 10px 30px rgba(185,243,107,.3);transition:transform .2s}
.cle-lc .fab:hover{transform:scale(1.06)}
.cle-lc .badge{position:absolute;top:-2px;right:-2px;width:20px;height:20px;border-radius:50%;background:#FF7777;color:#151719;font:700 11px/20px Inter,sans-serif}
.cle-lc .panel{position:absolute;right:20px;bottom:92px;display:flex;flex-direction:column;width:min(340px,calc(100% - 40px));height:400px;border-radius:20px;background:#22272B;border:1px solid #343A3F;overflow:hidden;box-shadow:0 30px 60px rgba(0,0,0,.5);transform-origin:bottom right;animation:cle-lc .25s cubic-bezier(.2,.7,.2,1)}
.cle-lc .panel[hidden]{display:none}
.cle-lc header{display:flex;align-items:center;gap:10px;padding:14px;background:linear-gradient(135deg,rgba(185,243,107,.18),rgba(167,139,250,.18))}
.cle-lc .av{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#151719;color:#B9F36B;font-weight:800}
.cle-lc header div{flex:1}.cle-lc header small{display:flex;align-items:center;gap:6px;color:#92999F;font-size:12px}.cle-lc header small i{width:7px;height:7px;border-radius:50%;background:#B9F36B}
.cle-lc .x{width:30px;height:30px;border:0;border-radius:8px;background:rgba(21,23,25,.4);color:#F5F5F0;font-size:18px;cursor:pointer}
.cle-lc .log{flex:1;overflow:auto;display:flex;flex-direction:column;gap:6px;padding:14px}
.cle-lc .log p{margin:0;max-width:80%;padding:8px 12px;border-radius:14px}
.cle-lc .log .in{align-self:flex-start;background:#2B3136;border-bottom-left-radius:4px}.cle-lc .log .out{align-self:flex-end;background:#B9F36B;color:#151719;border-bottom-right-radius:4px}
.cle-lc .quick{display:flex;gap:6px;padding:0 14px 10px;flex-wrap:wrap}
.cle-lc .quick button{padding:6px 10px;border-radius:999px;border:1px solid #A78BFA;background:none;color:#A78BFA;font:600 12px Inter,sans-serif;cursor:pointer}
.cle-lc form{display:flex;gap:6px;padding:10px;border-top:1px solid #343A3F}
.cle-lc form input{flex:1;min-width:0;padding:10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit}
.cle-lc form button{width:42px;border:0;border-radius:10px;background:#B9F36B;color:#151719;cursor:pointer}
.cle-lc button:focus-visible,.cle-lc input:focus-visible{outline:2px solid #A78BFA;outline-offset:1px}
@keyframes cle-lc{from{opacity:0;transform:scale(.9) translateY(10px)}}
@media (prefers-reduced-motion:reduce){.cle-lc .panel{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-lc]');if(!w)return;var fab=w.querySelector('.fab'),p=w.querySelector('.panel'),log=w.querySelector('.log'),f=w.querySelector('form'),inp=f.querySelector('input');
function set(on){p.hidden=!on;fab.setAttribute('aria-expanded',on);if(on){var b=fab.querySelector('.badge');if(b)b.remove();inp.focus();}else fab.focus();}
function say(t,cls){var m=document.createElement('p');m.className=cls;m.textContent=t;log.appendChild(m);log.scrollTop=log.scrollHeight;}
function send(t){if(!t.trim())return;say(t,'out');setTimeout(function(){say('Thanks! A teammate will jump in shortly. Meanwhile, check our help docs.','in');},900);}
fab.addEventListener('click',function(){set(p.hidden)});w.querySelector('.x').addEventListener('click',function(){set(false)});
f.addEventListener('submit',function(e){e.preventDefault();send(inp.value);inp.value='';});
w.querySelectorAll('.quick button').forEach(function(b){b.addEventListener('click',function(){send(b.textContent);b.parentNode.remove();});});
p.addEventListener('keydown',function(e){if(e.key==='Escape')set(false);});
})();`});

R({c:'chat', n:'AI Chat Interface', d:'An assistant chat with suggestion chips, a streaming word-by-word reply, a stop button and copy-to-clipboard on answers.', l:'Advanced', s:'.cle-ai', p:'full', tags:['ai','assistant','streaming'],
h:`<section class="cle-ai" data-ai>
  <div class="log" role="log" aria-live="polite">
    <div class="hello"><span class="spark" aria-hidden="true">✦</span><h3>What can I help you build?</h3>
      <div class="chips"><button type="button">Write a hero headline</button><button type="button">Explain CSS grid</button><button type="button">Name my product</button></div></div>
  </div>
  <form><label for="cle-ai-in" class="sr">Ask anything</label><textarea id="cle-ai-in" rows="1" placeholder="Ask anything…"></textarea><button type="submit" class="go" aria-label="Send">↑</button></form>
</section>`,
css:`.cle-ai{display:flex;flex-direction:column;max-width:720px;height:480px;margin:0 auto;padding:20px;box-sizing:border-box;font:15px/1.55 Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-ai .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cle-ai .log{flex:1;overflow:auto;display:flex;flex-direction:column;gap:14px;padding:4px}
.cle-ai .hello{margin:auto;text-align:center}
.cle-ai .spark{display:inline-grid;place-items:center;width:52px;height:52px;border-radius:16px;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font-size:24px}
.cle-ai h3{margin:14px 0;font:700 24px "Space Grotesk",sans-serif}
.cle-ai .chips{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}
.cle-ai .chips button{padding:8px 14px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:500 13px Inter,sans-serif;cursor:pointer}
.cle-ai .chips button:hover{border-color:#B9F36B}
.cle-ai .u{align-self:flex-end;max-width:80%;padding:10px 14px;border-radius:16px 16px 4px 16px;background:#2B3136}
.cle-ai .a{position:relative;display:flex;gap:12px;max-width:90%}
.cle-ai .a::before{content:"✦";flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:8px;background:#B9F36B;color:#151719;font-size:13px}
.cle-ai .a p{margin:3px 0 0}.cle-ai .a.live p::after{content:"▍";color:#B9F36B;animation:cle-blink 1s steps(1) infinite}
.cle-ai .copy{align-self:flex-start;margin-top:4px;padding:3px 8px;border:0;border-radius:6px;background:#22272B;color:#92999F;font:12px Inter,sans-serif;cursor:pointer}
.cle-ai form{display:flex;gap:8px;align-items:flex-end;padding:8px;border-radius:18px;background:#22272B;border:1px solid #343A3F}
.cle-ai textarea{flex:1;resize:none;max-height:120px;padding:8px;border:0;background:none;color:inherit;font:inherit;outline:none}
.cle-ai .go{width:38px;height:38px;border:0;border-radius:12px;background:#B9F36B;color:#151719;font:700 18px Inter,sans-serif;cursor:pointer}
.cle-ai .go.stop{background:#F5F5F0}
.cle-ai button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}.cle-ai form:focus-within{border-color:#92999F}
@keyframes cle-blink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.cle-ai .a.live p::after{animation:none}}`,
js:`(function(){
var w=document.querySelector('[data-ai]');if(!w)return;var log=w.querySelector('.log'),f=w.querySelector('form'),ta=f.querySelector('textarea'),go=f.querySelector('.go'),timer=null;
var A={'Write a hero headline':'Try: "Launch pages that look designed, in minutes." It names the outcome, the quality and the speed in eight words.','Explain CSS grid':'CSS grid lays out items in rows and columns at once. Set display:grid on the parent, define columns with grid-template-columns, and let children flow into the cells.','Name my product':'A few ideas: Brightloop, Pagewise, Shipkit and Northstar. Pick one that is easy to say out loud and has a free .com or .io.'};
function stop(){clearInterval(timer);timer=null;go.classList.remove('stop');go.textContent='↑';go.setAttribute('aria-label','Send');var l=log.querySelector('.a.live');if(l){l.classList.remove('live');addCopy(l);}}
function addCopy(a){var c=document.createElement('button');c.type='button';c.className='copy';c.textContent='Copy';c.addEventListener('click',function(){if(navigator.clipboard)navigator.clipboard.writeText(a.querySelector('p').textContent);c.textContent='Copied';});a.after(c);}
function ask(q){if(!q.trim()||timer)return;var h=log.querySelector('.hello');if(h)h.remove();var u=document.createElement('div');u.className='u';u.textContent=q;log.appendChild(u);
var a=document.createElement('div');a.className='a live';a.innerHTML='<p></p>';log.appendChild(a);var words=(A[q]||'Good question. Here is a quick answer you can build on: start small, ship something real, then improve it with feedback.').split(' '),i=0,p=a.querySelector('p');
go.classList.add('stop');go.textContent='■';go.setAttribute('aria-label','Stop generating');
timer=setInterval(function(){p.textContent+=(i?' ':'')+words[i++];log.scrollTop=log.scrollHeight;if(i>=words.length)stop();},60);}
f.addEventListener('submit',function(e){e.preventDefault();if(timer)return stop();ask(ta.value);ta.value='';ta.style.height='';});
ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit'));}});
ta.addEventListener('input',function(){ta.style.height='auto';ta.style.height=ta.scrollHeight+'px';});
w.querySelectorAll('.chips button').forEach(function(b){b.addEventListener('click',function(){ask(b.textContent)})});
})();`});

R({c:'chat', n:'Conversation List Sidebar', d:'An inbox-style list of chats with avatars, last message preview, time, unread badges, online dots and a live search filter.', l:'Medium', s:'.cle-conv', p:'center', tags:['inbox','contacts','search'],
h:`<aside class="cle-conv" data-conv>
  <header><h3>Messages</h3><input type="search" placeholder="Search" aria-label="Search conversations"></header>
  <ul>
    <li><button type="button" aria-current="true"><span class="av on" style="--c:#A78BFA">MS</span><span class="t"><b>Maya Singh</b><em>Sending it over now.</em></span><span class="m"><time>10:05</time></span></button></li>
    <li><button type="button"><span class="av on" style="--c:#B9F36B">LK</span><span class="t"><b>Leo Kim</b><em>Can we move the call to 3?</em></span><span class="m"><time>9:41</time><i>2</i></span></button></li>
    <li><button type="button"><span class="av" style="--c:#5EE7F5">DT</span><span class="t"><b>Design Team</b><em>Ana: new icons are in Figma</em></span><span class="m"><time>Mon</time><i>5</i></span></button></li>
    <li><button type="button"><span class="av" style="--c:#F5C76B">JR</span><span class="t"><b>Jordan Reyes</b><em>Thanks, invoice paid ✅</em></span><span class="m"><time>Sun</time></span></button></li>
  </ul>
  <p class="none" hidden>No conversations match.</p>
</aside>`,
css:`.cle-conv{box-sizing:border-box;width:min(360px,100%);padding:14px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-conv h3{margin:0 0 10px;font:700 18px "Space Grotesk",sans-serif}
.cle-conv input{box-sizing:border-box;width:100%;padding:9px 12px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:inherit;font:inherit;margin-bottom:10px}
.cle-conv ul{list-style:none;margin:0;padding:0}
.cle-conv li button{display:flex;align-items:center;gap:12px;width:100%;padding:10px;border:0;border-radius:12px;background:none;color:inherit;text-align:left;font:inherit;cursor:pointer}
.cle-conv li button:hover{background:#2B3136}.cle-conv [aria-current=true]{background:rgba(185,243,107,.08)!important}
.cle-conv .av{position:relative;flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:var(--c);color:#151719;font-weight:700;font-size:13px}
.cle-conv .av.on::after{content:"";position:absolute;right:0;bottom:0;width:11px;height:11px;border-radius:50%;background:#B9F36B;border:2px solid #22272B}
.cle-conv .t{flex:1;min-width:0}.cle-conv .t b{display:block}.cle-conv em{display:block;font-style:normal;color:#92999F;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cle-conv .m{display:grid;justify-items:end;gap:4px}.cle-conv time{color:#92999F;font-size:12px}
.cle-conv .m i{min-width:20px;height:20px;padding:0 6px;box-sizing:border-box;border-radius:999px;background:#B9F36B;color:#151719;font:700 11px/20px Inter,sans-serif;font-style:normal;text-align:center}
.cle-conv .none{color:#92999F;text-align:center}
.cle-conv button:focus-visible,.cle-conv input:focus-visible{outline:2px solid #A78BFA;outline-offset:1px}`,
js:`(function(){
var w=document.querySelector('[data-conv]');if(!w)return;var items=w.querySelectorAll('li'),none=w.querySelector('.none');
w.querySelector('input').addEventListener('input',function(e){var q=e.target.value.toLowerCase(),n=0;items.forEach(function(li){var m=li.textContent.toLowerCase().indexOf(q)>-1;li.hidden=!m;if(m)n++;});none.hidden=n>0;});
items.forEach(function(li){var b=li.querySelector('button');b.addEventListener('click',function(){items.forEach(function(x){x.querySelector('button').removeAttribute('aria-current')});b.setAttribute('aria-current','true');var u=li.querySelector('.m i');if(u)u.remove();});});
})();`});

R({c:'chat', n:'Message Composer with Attachments', d:'A chat composer with an auto-growing textarea, attachment chips, Enter to send and Shift+Enter for a new line.', l:'Medium', s:'.cle-comp', p:'center', tags:['composer','textarea','attachments'],
h:`<div class="cle-comp" data-comp>
  <div class="log" role="log" aria-live="polite"></div>
  <div class="box">
    <div class="chips"></div>
    <label for="cle-comp-ta" class="sr">Message</label>
    <textarea id="cle-comp-ta" rows="1" placeholder="Message #general" aria-describedby="cle-comp-hint"></textarea>
    <div class="row">
      <label class="att" aria-label="Attach files">📎<input type="file" multiple></label>
      <small id="cle-comp-hint">Enter to send · Shift + Enter for new line</small>
      <button type="button" class="send" disabled>Send</button>
    </div>
  </div>
</div>`,
css:`.cle-comp{box-sizing:border-box;width:min(480px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-comp .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.cle-comp .log{display:grid;gap:8px;margin-bottom:10px}
.cle-comp .log div{padding:10px 14px;border-radius:12px;background:#22272B;white-space:pre-wrap}
.cle-comp .log small{display:block;color:#A78BFA;margin-top:4px}
.cle-comp .box{padding:10px;border-radius:16px;background:#22272B;border:1px solid #343A3F}
.cle-comp .box:focus-within{border-color:#B9F36B}
.cle-comp .chips{display:flex;gap:6px;flex-wrap:wrap}
.cle-comp .chips span{display:flex;align-items:center;gap:6px;padding:4px 6px 4px 10px;border-radius:8px;background:#2B3136;font-size:12px;margin-bottom:6px}
.cle-comp .chips button{border:0;background:none;color:#92999F;cursor:pointer}
.cle-comp textarea{box-sizing:border-box;width:100%;max-height:140px;resize:none;padding:6px;border:0;background:none;color:inherit;font:inherit;outline:none}
.cle-comp .row{display:flex;align-items:center;gap:10px}
.cle-comp .att{position:relative;display:grid;place-items:center;width:34px;height:34px;border-radius:8px;cursor:pointer}.cle-comp .att:hover{background:#2B3136}
.cle-comp .att input{position:absolute;inset:0;opacity:0;cursor:pointer}.cle-comp .att:focus-within{outline:2px solid #A78BFA}
.cle-comp small{flex:1;color:#92999F;font-size:11px}
.cle-comp .send{padding:8px 16px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}
.cle-comp .send:disabled{opacity:.4;cursor:not-allowed}.cle-comp .send:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-comp]');if(!w)return;var ta=w.querySelector('textarea'),send=w.querySelector('.send'),chips=w.querySelector('.chips'),file=w.querySelector('input[type=file]'),log=w.querySelector('.log'),files=[];
function upd(){send.disabled=!ta.value.trim()&&!files.length;ta.style.height='auto';ta.style.height=ta.scrollHeight+'px';}
function chip(){chips.innerHTML='';files.forEach(function(f,i){var s=document.createElement('span');s.textContent=f.name;var x=document.createElement('button');x.type='button';x.textContent='×';x.setAttribute('aria-label','Remove '+f.name);x.addEventListener('click',function(){files.splice(i,1);chip();upd();ta.focus();});s.appendChild(x);chips.appendChild(s);});}
function go(){if(send.disabled)return;var d=document.createElement('div');d.textContent=ta.value.trim();if(files.length){var s=document.createElement('small');s.textContent='📎 '+files.map(function(f){return f.name}).join(', ');d.appendChild(s);}log.appendChild(d);ta.value='';files=[];chip();upd();ta.focus();}
ta.addEventListener('input',upd);ta.addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();go();}});
send.addEventListener('click',go);file.addEventListener('change',function(){files=files.concat(Array.prototype.slice.call(file.files));file.value='';chip();upd();});
})();`});

R({c:'chat', n:'Voice Message Bubble', d:'A sent voice note bubble with play/pause, a mini waveform that fills as it plays and a duration counter.', l:'Easy', s:'.cle-voice', p:'center', tags:['voice','audio','chat'],
h:`<div class="cle-voice" data-voice>
  <button type="button" aria-label="Play voice message, 14 seconds">▶</button>
  <div class="wf" aria-hidden="true"></div>
  <span class="d">0:14</span>
</div>`,
css:`.cle-voice{display:inline-flex;align-items:center;gap:12px;padding:10px 14px 10px 10px;border-radius:22px 22px 6px 22px;background:#B9F36B;color:#151719;font:600 12px "JetBrains Mono",monospace}
.cle-voice button{width:36px;height:36px;border:0;border-radius:50%;background:#151719;color:#B9F36B;cursor:pointer}
.cle-voice button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cle-voice .wf{display:flex;align-items:center;gap:2px;height:28px;width:150px}
.cle-voice .wf i{flex:1;border-radius:2px;background:rgba(21,23,25,.3)}.cle-voice .wf i.on{background:#151719}
@media (prefers-reduced-motion:reduce){.cle-voice,.cle-voice *,.cle-voice::before,.cle-voice::after,.cle-voice *::before,.cle-voice *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-voice]');if(!w)return;var wf=w.querySelector('.wf'),b=w.querySelector('button'),d=w.querySelector('.d'),N=30,dur=14,t=0,tm=null;
for(var i=0;i<N;i++){var x=document.createElement('i');x.style.height=(25+Math.abs(Math.sin(i*2.3))*75)+'%';wf.appendChild(x);}var bars=wf.children;
function paint(){var k=Math.round(t/dur*N);for(var i=0;i<N;i++)bars[i].classList.toggle('on',i<k);d.textContent='0:'+('0'+Math.ceil(tm?dur-t:dur)).slice(-2);}
b.addEventListener('click',function(){if(tm){clearInterval(tm);tm=null;b.textContent='▶';return;}if(t>=dur)t=0;b.textContent='❚❚';tm=setInterval(function(){t+=.1;if(t>=dur){t=dur;clearInterval(tm);tm=null;b.textContent='▶';}paint();},100);});
})();`});

R({c:'chat', n:'Message Hover Reactions', d:'Hover or focus a message to reveal a quick reaction bar; picking one adds a counted reaction chip you can toggle off.', l:'Medium', s:'.cle-mr', p:'center', tags:['reactions','hover','chat'],
h:`<div class="cle-mr" data-mr>
  <article tabindex="0"><span class="av" aria-hidden="true">AN</span><div class="c"><b>Ana <time>11:20</time></b><p>Shipped the new pricing page! Feedback welcome 🚀</p><div class="rx"></div></div>
    <div class="bar" role="toolbar" aria-label="React"><button type="button">👍</button><button type="button">❤️</button><button type="button">🎉</button><button type="button">😂</button><button type="button">👀</button></div></article>
  <article tabindex="0"><span class="av" aria-hidden="true" style="background:#A78BFA">LK</span><div class="c"><b>Leo <time>11:22</time></b><p>Looks great. The toggle is super smooth.</p><div class="rx"></div></div>
    <div class="bar" role="toolbar" aria-label="React"><button type="button">👍</button><button type="button">❤️</button><button type="button">🎉</button><button type="button">😂</button><button type="button">👀</button></div></article>
</div>`,
css:`.cle-mr{box-sizing:border-box;width:min(460px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-mr article{position:relative;display:flex;gap:12px;padding:12px;border-radius:12px;outline:none}
.cle-mr article:hover,.cle-mr article:focus-within{background:#22272B}
.cle-mr .av{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;font-size:12px}
.cle-mr time{margin-left:6px;color:#92999F;font-weight:400;font-size:12px}
.cle-mr p{margin:2px 0 0}
.cle-mr .bar{position:absolute;top:-14px;right:10px;display:flex;gap:2px;padding:3px;border-radius:10px;background:#2B3136;border:1px solid #343A3F;opacity:0;transform:translateY(4px);pointer-events:none;transition:.15s}
.cle-mr article:hover .bar,.cle-mr article:focus-within .bar{opacity:1;transform:none;pointer-events:auto}
.cle-mr .bar button{width:30px;height:30px;border:0;border-radius:8px;background:none;font-size:16px;cursor:pointer;transition:transform .15s}
.cle-mr .bar button:hover{transform:scale(1.25);background:#343A3F}
.cle-mr .rx{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}
.cle-mr .rx button{padding:2px 8px;border-radius:999px;border:1px solid #343A3F;background:#2B3136;color:#F5F5F0;font:600 12px Inter,sans-serif;cursor:pointer}
.cle-mr .rx button[aria-pressed=true]{border-color:#B9F36B;background:rgba(185,243,107,.12)}
.cle-mr button:focus-visible{outline:2px solid #A78BFA}
@media (prefers-reduced-motion:reduce){.cle-mr,.cle-mr *,.cle-mr::before,.cle-mr::after,.cle-mr *::before,.cle-mr *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
/* a11y: contrast and focus */.cle-mr .bar > button:nth-of-type(1){color:#a6a6a6}.cle-mr .bar > button:nth-of-type(2){color:#a6a6a6}.cle-mr .bar > button:nth-of-type(3){color:#a6a6a6}.cle-mr .bar > button:nth-of-type(4){color:#a6a6a6}.cle-mr .bar > button:nth-of-type(5){color:#a6a6a6}`,
js:`(function(){
var w=document.querySelector('[data-mr]');if(!w)return;
w.querySelectorAll('article').forEach(function(a){var rx=a.querySelector('.rx');
a.querySelectorAll('.bar button').forEach(function(b){b.setAttribute('aria-label','React with '+b.textContent);b.addEventListener('click',function(){var e=b.textContent,chip=rx.querySelector('[data-e="'+e+'"]');
if(!chip){chip=document.createElement('button');chip.type='button';chip.dataset.e=e;chip.dataset.n=0;chip.setAttribute('aria-pressed','false');rx.appendChild(chip);
chip.addEventListener('click',function(){var on=chip.getAttribute('aria-pressed')==='true';chip.dataset.n=+chip.dataset.n+(on?-1:1);chip.setAttribute('aria-pressed',!on);if(+chip.dataset.n<=0)chip.remove();else chip.textContent=e+' '+chip.dataset.n;});}
if(chip.getAttribute('aria-pressed')!=='true')chip.click();});});});
})();`});

R({c:'chat', n:'Chat Date Separators and System Messages', d:'Sticky "Today" date dividers, centred system events like "Leo joined", and an unread-messages marker line.', l:'Easy', s:'.cle-sys', p:'center', tags:['divider','system','chat'],
h:`<div class="cle-sys" role="log" aria-label="Team chat">
  <div class="date"><span>Yesterday</span></div>
  <p class="m">Final copy for the launch email is in the doc.</p>
  <p class="ev">🎉 <b>Leo Kim</b> joined the channel</p>
  <div class="date"><span>Today</span></div>
  <p class="m">Morning! Anyone free to review the hero section?</p>
  <div class="unread" role="separator" aria-label="New messages"><span>New messages</span></div>
  <p class="m">I can take a look in 10 min.</p>
  <p class="ev">📌 <b>Ana</b> pinned a message</p>
</div>`,
css:`.cle-sys{box-sizing:border-box;width:min(440px,100%);height:340px;overflow:auto;padding:0 16px 16px;border-radius:18px;background:#151719;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-sys .date{position:sticky;top:0;z-index:1;display:flex;justify-content:center;padding:12px 0 8px;background:linear-gradient(#151719 70%,transparent)}
.cle-sys .date span{padding:4px 12px;border-radius:999px;background:#22272B;border:1px solid #343A3F;color:#92999F;font:600 12px Inter,sans-serif}
.cle-sys .m{margin:6px 0;padding:9px 13px;border-radius:14px;background:#2B3136;width:fit-content;max-width:80%}
.cle-sys .ev{margin:10px 0;text-align:center;color:#92999F;font-size:12px}.cle-sys .ev b{color:#F5F5F0}
.cle-sys .unread{display:flex;align-items:center;gap:10px;margin:12px 0;color:#FF7777;font:700 11px Inter,sans-serif;text-transform:uppercase;letter-spacing:.06em}
.cle-sys .unread::before,.cle-sys .unread::after{content:"";flex:1;height:1px;background:#FF7777}`,
js:``});

/* ================= CALENDAR & DATES ================= */
R({c:'calendar', n:'Inline Date Picker', d:'A month calendar with prev/next, today ring, disabled past days and full arrow-key navigation. Shows the picked date below.', l:'Advanced', s:'.cle-dp', p:'center', tags:['datepicker','calendar','keyboard'],
h:`<div class="cle-dp" data-dp>
  <div class="hd"><button type="button" class="prev" aria-label="Previous month">‹</button><h3 aria-live="polite"></h3><button type="button" class="next" aria-label="Next month">›</button></div>
  <div class="dow" aria-hidden="true"><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span><span>Su</span></div>
  <div class="days" role="grid"></div>
  <p class="out" role="status">No date selected</p>
</div>`,
css:`.cle-dp{box-sizing:border-box;width:min(320px,100%);padding:16px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-dp .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.cle-dp h3{margin:0;font:700 16px "Space Grotesk",sans-serif}
.cle-dp .hd button{width:32px;height:32px;border:0;border-radius:8px;background:#2B3136;color:#F5F5F0;font-size:18px;cursor:pointer}
.cle-dp .dow,.cle-dp .days{display:grid;grid-template-columns:repeat(7,1fr);gap:2px;text-align:center}
.cle-dp .dow span{color:#92999F;font-size:11px;font-weight:600;padding:4px 0}
.cle-dp .days button{aspect-ratio:1;border:0;border-radius:10px;background:none;color:#F5F5F0;font:500 13px Inter,sans-serif;cursor:pointer}
.cle-dp .days button:hover:not(:disabled){background:#2B3136}
.cle-dp .days button:disabled{color:#4A5257;cursor:not-allowed}
.cle-dp .days .today{box-shadow:inset 0 0 0 1.5px #A78BFA}
.cle-dp .days [aria-pressed=true]{background:#B9F36B!important;color:#151719;font-weight:700}
.cle-dp button:focus-visible{outline:2px solid #B9F36B;outline-offset:1px}
.cle-dp .out{margin:12px 0 0;color:#92999F;font-size:13px;text-align:center}
/* a11y: contrast and focus */.cle-dp .days > button:nth-of-type(1){color:#92979a}.cle-dp .days > button:nth-of-type(2){color:#92979a}.cle-dp .days > button:nth-of-type(3){color:#92979a}.cle-dp .days > button:nth-of-type(4){color:#92979a}.cle-dp .days > button:nth-of-type(5){color:#92979a}.cle-dp .days > button:nth-of-type(6){color:#92979a}.cle-dp .days > button:nth-of-type(7){color:#92979a}.cle-dp .days > button:nth-of-type(8){color:#92979a}.cle-dp .days > button:nth-of-type(9){color:#92979a}.cle-dp .days > button:nth-of-type(10){color:#92979a}.cle-dp .days > button:nth-of-type(11){color:#92979a}.cle-dp .days > button:nth-of-type(12){color:#92979a}.cle-dp .days > button:nth-of-type(13){color:#92979a}`,
js:`(function(){
var w=document.querySelector('[data-dp]');if(!w)return;var days=w.querySelector('.days'),h=w.querySelector('h3'),out=w.querySelector('.out');
var today=new Date();today.setHours(0,0,0,0);var view=new Date(today.getFullYear(),today.getMonth(),1),sel=null,focus=new Date(today);
function same(a,b){return a&&b&&a.getTime()===b.getTime();}
function draw(){h.textContent=view.toLocaleDateString(undefined,{month:'long',year:'numeric'});days.innerHTML='';var off=(view.getDay()+6)%7,n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
for(var i=0;i<off;i++)days.appendChild(document.createElement('span'));
for(var d=1;d<=n;d++){(function(dt){var b=document.createElement('button');b.type='button';b.textContent=dt.getDate();b.setAttribute('aria-label',dt.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'}));
b.disabled=dt<today;if(same(dt,today))b.classList.add('today');b.setAttribute('aria-pressed',same(dt,sel));b.tabIndex=same(dt,focus)?0:-1;
b.addEventListener('click',function(){sel=dt;focus=dt;out.textContent='Selected: '+dt.toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'});draw();days.querySelector('[tabindex="0"]').focus();});days.appendChild(b);})(new Date(view.getFullYear(),view.getMonth(),d));}
if(!days.querySelector('[tabindex="0"]')){var f=days.querySelector('button');if(f)f.tabIndex=0;}}
function move(n){var f=new Date(focus);f.setDate(f.getDate()+n);focus=f;if(f.getMonth()!==view.getMonth()||f.getFullYear()!==view.getFullYear())view=new Date(f.getFullYear(),f.getMonth(),1);draw();days.querySelector('[tabindex="0"]').focus();}
days.addEventListener('keydown',function(e){var m={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(m){e.preventDefault();move(m);}});
w.querySelector('.prev').addEventListener('click',function(){view.setMonth(view.getMonth()-1);focus=new Date(view);draw();});
w.querySelector('.next').addEventListener('click',function(){view.setMonth(view.getMonth()+1);focus=new Date(view);draw();});
draw();
})();`});

R({c:'calendar', n:'Date Range Picker', d:'Pick a check-in and check-out date on a two-click calendar; the range highlights on hover and the night count updates.', l:'Advanced', s:'.cle-drp', p:'center', tags:['range','booking','calendar'],
h:`<div class="cle-drp" data-drp>
  <div class="sum"><div><small>Check-in</small><b class="a">Add date</b></div><div><small>Check-out</small><b class="b">Add date</b></div></div>
  <div class="hd"><button type="button" class="prev" aria-label="Previous month">‹</button><h3></h3><button type="button" class="next" aria-label="Next month">›</button></div>
  <div class="days"></div>
  <div class="ft"><span role="status" class="n">Select your check-in date</span><button type="button" class="clr">Clear</button></div>
</div>`,
css:`.cle-drp{box-sizing:border-box;width:min(340px,100%);padding:16px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-drp .sum{display:grid;grid-template-columns:1fr 1fr;border:1px solid #343A3F;border-radius:12px;margin-bottom:14px}
.cle-drp .sum div{padding:8px 12px}.cle-drp .sum div+div{border-left:1px solid #343A3F}
.cle-drp small{display:block;color:#92999F;font-size:10px;text-transform:uppercase;letter-spacing:.08em;font-weight:700}
.cle-drp .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px}.cle-drp h3{margin:0;font:700 15px "Space Grotesk",sans-serif}
.cle-drp .hd button{width:30px;height:30px;border:0;border-radius:8px;background:#2B3136;color:#F5F5F0;cursor:pointer}
.cle-drp .days{display:grid;grid-template-columns:repeat(7,1fr);row-gap:2px}
.cle-drp .days button{aspect-ratio:1;border:0;background:none;color:#F5F5F0;font:500 13px Inter,sans-serif;cursor:pointer}
.cle-drp .days button:disabled{color:#4A5257;cursor:default}
.cle-drp .days .in{background:rgba(185,243,107,.14)}
.cle-drp .days .s,.cle-drp .days .e{background:#B9F36B;color:#151719;font-weight:700}.cle-drp .days .s{border-radius:10px 0 0 10px}.cle-drp .days .e{border-radius:0 10px 10px 0}.cle-drp .days .s.e{border-radius:10px}
.cle-drp .ft{display:flex;justify-content:space-between;align-items:center;margin-top:12px;color:#92999F;font-size:13px}
.cle-drp .clr{border:0;background:none;color:#F5F5F0;text-decoration:underline;cursor:pointer;font:inherit}
.cle-drp button:focus-visible{outline:2px solid #A78BFA;outline-offset:1px}
/* a11y: contrast and focus */.cle-drp .days > button:nth-of-type(1){color:#92979a}.cle-drp .days > button:nth-of-type(2){color:#92979a}.cle-drp .days > button:nth-of-type(3){color:#92979a}.cle-drp .days > button:nth-of-type(4){color:#92979a}.cle-drp .days > button:nth-of-type(5){color:#92979a}.cle-drp .days > button:nth-of-type(6){color:#92979a}.cle-drp .days > button:nth-of-type(7){color:#92979a}.cle-drp .days > button:nth-of-type(8){color:#92979a}.cle-drp .days > button:nth-of-type(9){color:#92979a}.cle-drp .days > button:nth-of-type(10){color:#92979a}.cle-drp .days > button:nth-of-type(11){color:#92979a}.cle-drp .days > button:nth-of-type(12){color:#92979a}.cle-drp .days > button:nth-of-type(13){color:#92979a}`,
js:`(function(){
var w=document.querySelector('[data-drp]');if(!w)return;var days=w.querySelector('.days'),t=new Date();t.setHours(0,0,0,0);var view=new Date(t.getFullYear(),t.getMonth(),1),a=null,b=null,hov=null;
function fmt(d){return d.toLocaleDateString(undefined,{month:'short',day:'numeric'});}
function draw(){w.querySelector('h3').textContent=view.toLocaleDateString(undefined,{month:'long',year:'numeric'});days.innerHTML='';var off=(view.getDay()+6)%7,n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate(),end=b||(a&&hov&&hov>a?hov:null);
for(var i=0;i<off;i++)days.appendChild(document.createElement('span'));
for(var d=1;d<=n;d++){(function(dt){var x=document.createElement('button');x.type='button';x.textContent=dt.getDate();x.disabled=dt<t;x.setAttribute('aria-label',dt.toDateString());
var v=dt.getTime();if(a&&v===a.getTime())x.classList.add('s');if(end&&v===end.getTime())x.classList.add('e');if(a&&end&&dt>a&&dt<end)x.classList.add('in');
x.addEventListener('click',function(){if(!a||b||dt<=a){a=dt;b=null;}else b=dt;upd();draw();});x.addEventListener('mouseenter',function(){if(a&&!b){hov=dt;draw();}});days.appendChild(x);})(new Date(view.getFullYear(),view.getMonth(),d));}}
function upd(){w.querySelector('.a').textContent=a?fmt(a):'Add date';w.querySelector('.b').textContent=b?fmt(b):'Add date';var n=w.querySelector('.n');n.textContent=!a?'Select your check-in date':!b?'Now pick check-out':Math.round((b-a)/864e5)+' nights selected';}
w.querySelector('.prev').addEventListener('click',function(){view.setMonth(view.getMonth()-1);draw();});w.querySelector('.next').addEventListener('click',function(){view.setMonth(view.getMonth()+1);draw();});
w.querySelector('.clr').addEventListener('click',function(){a=b=hov=null;upd();draw();});
draw();
})();`});

R({c:'calendar', n:'Month Event Calendar', d:'A full month grid with coloured event pills, a "+2 more" overflow, today highlight and click-to-view event details.', l:'Advanced', s:'.cle-mcal', p:'full', tags:['events','month','calendar'],
h:`<section class="cle-mcal" data-mcal>
  <header><h3></h3><div><button type="button" class="prev" aria-label="Previous month">‹</button><button type="button" class="tod">Today</button><button type="button" class="next" aria-label="Next month">›</button></div></header>
  <div class="dow" aria-hidden="true"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
  <div class="grid"></div>
  <p class="detail" role="status">Select an event to see details.</p>
</section>`,
css:`.cle-mcal{max-width:960px;margin:0 auto;padding:28px 20px;font:13px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-mcal header{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.cle-mcal h3{margin:0;font:700 22px "Space Grotesk",sans-serif}
.cle-mcal header div{display:flex;gap:6px}.cle-mcal header button{height:34px;min-width:34px;padding:0 12px;border:1px solid #343A3F;border-radius:10px;background:#22272B;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.cle-mcal .dow,.cle-mcal .grid{display:grid;grid-template-columns:repeat(7,1fr)}
.cle-mcal .dow span{padding:6px;color:#92999F;font-weight:600;font-size:12px}
.cle-mcal .grid{border-top:1px solid #343A3F;border-left:1px solid #343A3F;border-radius:12px;overflow:hidden}
.cle-mcal .cell{min-height:96px;padding:6px;border-right:1px solid #343A3F;border-bottom:1px solid #343A3F;background:#1B1E21;display:flex;flex-direction:column;gap:3px}
.cle-mcal .cell.dim{background:#151719;color:#4A5257}
.cle-mcal .num{font-weight:600;font-size:12px;width:24px;height:24px;display:grid;place-items:center;border-radius:50%}
.cle-mcal .cell.today .num{background:#B9F36B;color:#151719}
.cle-mcal .ev{display:block;width:100%;padding:3px 6px;border:0;border-radius:6px;background:var(--c);color:#151719;font:600 11px Inter,sans-serif;text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:pointer}
.cle-mcal .more{border:0;background:none;color:#92999F;font:600 11px Inter,sans-serif;text-align:left;padding:0 4px;cursor:pointer}
.cle-mcal button:focus-visible{outline:2px solid #A78BFA;outline-offset:1px}
.cle-mcal .detail{margin:14px 0 0;padding:12px 14px;border-radius:12px;background:#22272B;color:#92999F}
@media (max-width:640px){.cle-mcal .cell{min-height:64px}.cle-mcal .ev{font-size:0;height:6px;padding:0}.cle-mcal .dow span{font-size:10px}}
/* a11y: contrast and focus */.cle-mcal .num{color:#808689}`,
js:`(function(){
var w=document.querySelector('[data-mcal]');if(!w)return;var grid=w.querySelector('.grid'),det=w.querySelector('.detail'),t=new Date();t.setHours(0,0,0,0);var view=new Date(t.getFullYear(),t.getMonth(),1);
var EV={3:[['Team standup','#B9F36B','9:00']],8:[['Launch webinar','#A78BFA','14:00'],['Client call','#5EE7F5','16:30']],12:[['Design review','#F5C76B','11:00']],15:[['Payday 💸','#B9F36B','All day'],['Sprint planning','#A78BFA','10:00'],['1:1 with Leo','#5EE7F5','15:00'],['Gym','#FF9FD2','18:00']],22:[['Newsletter send','#FF7777','8:00']],27:[['Quarterly review','#A78BFA','13:00'],['Team dinner','#F5C76B','19:00']]};
function draw(){w.querySelector('h3').textContent=view.toLocaleDateString(undefined,{month:'long',year:'numeric'});grid.innerHTML='';var off=(view.getDay()+6)%7,start=new Date(view);start.setDate(1-off);
for(var i=0;i<42;i++){var d=new Date(start);d.setDate(start.getDate()+i);var c=document.createElement('div');c.className='cell'+(d.getMonth()!==view.getMonth()?' dim':'')+(d.getTime()===t.getTime()?' today':'');
c.innerHTML="<span class='num'></span>";c.firstChild.textContent=d.getDate();var list=d.getMonth()===view.getMonth()?(EV[d.getDate()]||[]):[];
list.slice(0,2).forEach(function(e){var b=document.createElement('button');b.type='button';b.className='ev';b.style.setProperty('--c',e[1]);b.textContent=e[0];b.addEventListener('click',(function(dd){return function(){det.textContent=e[0]+' · '+dd.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'})+' · '+e[2];};})(d));c.appendChild(b);});
if(list.length>2){var m=document.createElement('button');m.type='button';m.className='more';m.textContent='+'+(list.length-2)+' more';m.addEventListener('click',(function(l){return function(){det.textContent=l.map(function(e){return e[2]+' '+e[0]}).join(' · ');};})(list));c.appendChild(m);}
grid.appendChild(c);if(i>=34&&d.getMonth()!==view.getMonth()&&(i+1)%7===0)break;}}
w.querySelector('.prev').addEventListener('click',function(){view.setMonth(view.getMonth()-1);draw();});w.querySelector('.next').addEventListener('click',function(){view.setMonth(view.getMonth()+1);draw();});
w.querySelector('.tod').addEventListener('click',function(){view=new Date(t.getFullYear(),t.getMonth(),1);draw();});
draw();
})();`});

R({c:'calendar', n:'Weekly Schedule View', d:'A 5-day timetable with hour rows and absolutely-positioned event blocks sized by duration, plus a live "now" line.', l:'Advanced', s:'.cle-week', p:'full', tags:['schedule','week','timetable'],
h:`<section class="cle-week" data-week>
  <div class="head"><span></span><b>Mon</b><b>Tue</b><b>Wed</b><b>Thu</b><b>Fri</b></div>
  <div class="body">
    <div class="hours"></div>
    <div class="cols">
      <div class="col"><div class="ev" style="--s:9;--d:1;--c:#B9F36B"><b>Standup</b>9:00–10:00</div><div class="ev" style="--s:13;--d:1.5;--c:#A78BFA"><b>Design review</b>13:00–14:30</div></div>
      <div class="col"><div class="ev" style="--s:10;--d:2;--c:#5EE7F5"><b>Workshop</b>10:00–12:00</div></div>
      <div class="col"><div class="ev" style="--s:9;--d:1;--c:#B9F36B"><b>Standup</b>9:00–10:00</div><div class="ev" style="--s:15;--d:1;--c:#F5C76B"><b>Client call</b>15:00–16:00</div></div>
      <div class="col"><div class="ev" style="--s:11;--d:3;--c:#FF9FD2"><b>Focus time</b>11:00–14:00</div></div>
      <div class="col"><div class="ev" style="--s:9;--d:1;--c:#B9F36B"><b>Standup</b>9:00–10:00</div><div class="ev" style="--s:16;--d:1;--c:#A78BFA"><b>Demo day</b>16:00–17:00</div></div>
      <i class="now" aria-hidden="true"></i>
    </div>
  </div>
</section>`,
css:`.cle-week{--h:44px;--from:8;max-width:900px;margin:0 auto;padding:28px 20px;font:12px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-week .head,.cle-week .body{display:grid;grid-template-columns:52px 1fr}
.cle-week .head{grid-template-columns:52px repeat(5,1fr);margin-bottom:6px}.cle-week .head b{text-align:center;font:700 13px "Space Grotesk",sans-serif}
.cle-week .hours{display:grid}.cle-week .hours span{height:var(--h);color:#92999F;transform:translateY(-7px)}
.cle-week .cols{position:relative;display:grid;grid-template-columns:repeat(5,1fr);background:repeating-linear-gradient(#343A3F 0 1px,transparent 1px var(--h));border-radius:10px;border:1px solid #343A3F}
.cle-week .col{position:relative;border-left:1px solid #343A3F}.cle-week .col:first-child{border-left:0}
.cle-week .ev{position:absolute;left:4px;right:4px;top:calc((var(--s) - var(--from))*var(--h) + 2px);height:calc(var(--d)*var(--h) - 4px);box-sizing:border-box;padding:6px 8px;border-radius:8px;background:color-mix(in srgb,var(--c) 22%,#22272B);border-left:3px solid var(--c);color:#92999F;overflow:hidden}
.cle-week .ev b{display:block;color:#F5F5F0;font-size:12px}
.cle-week .now{position:absolute;left:0;right:0;height:2px;background:#FF7777;display:none}.cle-week .now::before{content:"";position:absolute;left:-5px;top:-4px;width:10px;height:10px;border-radius:50%;background:#FF7777}
@media (prefers-reduced-motion:reduce){.cle-week,.cle-week *,.cle-week::before,.cle-week::after,.cle-week *::before,.cle-week *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-week]');if(!w)return;var hs=w.querySelector('.hours'),from=8,to=18,H=44;
for(var i=from;i<to;i++){var s=document.createElement('span');s.textContent=(i>12?i-12:i)+(i<12?' am':' pm');hs.appendChild(s);}
w.querySelector('.cols').style.height=(to-from)*H+'px';
var now=w.querySelector('.now');function tick(){var d=new Date(),h=d.getHours()+d.getMinutes()/60;if(h>=from&&h<to){now.style.display='block';now.style.top=(h-from)*H+'px';}else now.style.display='none';}
tick();setInterval(tick,60000);
})();`});

R({c:'calendar', n:'Appointment Time Slot Picker', d:'Pick a day from a scrollable strip, then a time slot; booked slots are disabled and a confirm bar summarises the choice.', l:'Medium', s:'.cle-slot', p:'center', tags:['booking','slots','appointments'],
h:`<div class="cle-slot" data-slot>
  <h3>Book a 30-min call</h3>
  <div class="days" role="radiogroup" aria-label="Day"></div>
  <div class="times" role="radiogroup" aria-label="Time"></div>
  <div class="bar"><span role="status">Pick a day and time</span><button type="button" disabled>Confirm</button></div>
</div>`,
css:`.cle-slot{box-sizing:border-box;width:min(420px,100%);padding:20px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-slot h3{margin:0 0 14px;font:700 18px "Space Grotesk",sans-serif}
.cle-slot .days{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;scroll-snap-type:x mandatory}
.cle-slot .days button{flex:none;width:58px;padding:8px 0;border-radius:12px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:600 12px Inter,sans-serif;cursor:pointer;scroll-snap-align:start}
.cle-slot .days button b{display:block;font:700 18px "Space Grotesk",sans-serif}
.cle-slot .times{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}
.cle-slot .times button{padding:10px 0;border-radius:10px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
.cle-slot .times button:disabled{color:#4A5257;text-decoration:line-through;cursor:not-allowed}
.cle-slot [aria-checked=true]{background:#B9F36B!important;border-color:#B9F36B!important;color:#151719!important}
.cle-slot button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.cle-slot .bar{display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:14px;border-top:1px solid #343A3F;color:#92999F;font-size:13px}
.cle-slot .bar button{padding:10px 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer}
.cle-slot .bar button:disabled{opacity:.35;cursor:not-allowed}
/* a11y: contrast and focus */.cle-slot .times > button:nth-of-type(2){color:#92979a}.cle-slot .times > button:nth-of-type(6){color:#92979a}`,
js:`(function(){
var w=document.querySelector('[data-slot]');if(!w)return;var dEl=w.querySelector('.days'),tEl=w.querySelector('.times'),st=w.querySelector('[role=status]'),btn=w.querySelector('.bar button'),day=null,time=null;
var T=['9:00','9:30','10:00','11:00','13:30','14:00','15:00','16:30','17:00'];
function pick(group,b){group.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-checked',x===b)});}
function sum(){btn.disabled=!(day&&time);st.textContent=day&&time?day.toLocaleDateString(undefined,{weekday:'long',month:'short',day:'numeric'})+' at '+time:day?'Now pick a time':'Pick a day and time';}
for(var i=1;i<=10;i++){(function(d){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');b.innerHTML=d.toLocaleDateString(undefined,{weekday:'short'})+'<b></b>';b.querySelector('b').textContent=d.getDate();b.setAttribute('aria-label',d.toDateString());
b.addEventListener('click',function(){day=d;time=null;pick(dEl,b);times(d.getDate());sum();});dEl.appendChild(b);})(new Date(Date.now()+i*864e5));}
function times(seed){tEl.innerHTML='';T.forEach(function(t,k){var b=document.createElement('button');b.type='button';b.setAttribute('role','radio');b.setAttribute('aria-checked','false');b.textContent=t;b.disabled=(k*7+seed)%4===0;b.addEventListener('click',function(){time=t;pick(tEl,b);sum();});tEl.appendChild(b);});}
btn.addEventListener('click',function(){st.textContent='✓ Booked! Invite sent for '+st.textContent;btn.disabled=true;});
times(1);
})();`});

R({c:'calendar', n:'Agenda List View', d:'Upcoming events grouped by day with a sticky date column, colour-coded categories and join buttons for online events.', l:'Easy', s:'.cle-agenda', p:'center', tags:['agenda','events','list'],
h:`<section class="cle-agenda" aria-label="Upcoming agenda">
  <div class="day"><h4><b>09</b><span>Tue · Today</span></h4><ul>
    <li style="--c:#B9F36B"><time>09:00</time><div><b>Team standup</b><small>Google Meet</small></div><a href="#">Join</a></li>
    <li style="--c:#A78BFA"><time>14:00</time><div><b>Launch webinar rehearsal</b><small>Studio B</small></div></li></ul></div>
  <div class="day"><h4><b>10</b><span>Wed</span></h4><ul>
    <li style="--c:#5EE7F5"><time>11:30</time><div><b>Client onboarding · Acme</b><small>Zoom</small></div><a href="#">Join</a></li></ul></div>
  <div class="day"><h4><b>12</b><span>Fri</span></h4><ul>
    <li style="--c:#F5C76B"><time>All day</time><div><b>Design offsite</b><small>Lisbon</small></div></li>
    <li style="--c:#FF9FD2"><time>18:30</time><div><b>Team dinner</b><small>Taberna do Mar</small></div></li></ul></div>
</section>`,
css:`.cle-agenda{box-sizing:border-box;width:min(460px,100%);padding:8px 18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-agenda .day{display:grid;grid-template-columns:64px 1fr;gap:12px;padding:14px 0}.cle-agenda .day+.day{border-top:1px solid #343A3F}
.cle-agenda h4{margin:0;display:grid;align-content:start}.cle-agenda h4 b{font:700 28px/1 "Space Grotesk",sans-serif}.cle-agenda h4 span{color:#92999F;font-size:11px;font-weight:600}
.cle-agenda .day:first-child h4 b{color:#B9F36B}
.cle-agenda ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.cle-agenda li{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:12px;background:#2B3136;border-left:3px solid var(--c)}
.cle-agenda time{width:52px;color:#92999F;font:12px "JetBrains Mono",monospace}
.cle-agenda li div{flex:1}.cle-agenda small{display:block;color:#92999F;font-size:12px}
.cle-agenda a{padding:6px 12px;border-radius:8px;background:#B9F36B;color:#151719;font-weight:700;font-size:12px;text-decoration:none}
.cle-agenda a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:``});

R({c:'calendar', n:'Event Card with Add to Calendar', d:'An event card with a tear-off date block and an "Add to calendar" menu that downloads a real .ics file or opens Google Calendar.', l:'Medium', s:'.cle-ics', p:'center', tags:['event','ics','calendar'],
h:`<article class="cle-ics" data-ics data-title="Codely Live: Build a Landing Page" data-start="20270115T170000Z" data-end="20270115T180000Z" data-loc="Online">
  <div class="date" aria-hidden="true"><small>JAN</small><b>15</b><span>THU</span></div>
  <div class="info"><span class="tag">Live workshop</span><h3>Codely Live: Build a Landing Page</h3><p>Thu, Jan 15 · 5:00 PM UTC · Online</p>
    <div class="menu"><button type="button" aria-expanded="false" aria-controls="cle-ics-m">+ Add to calendar</button>
      <ul id="cle-ics-m" hidden><li><a href="#" data-k="google">Google Calendar</a></li><li><a href="#" data-k="ics">Apple / Outlook (.ics)</a></li></ul></div></div>
</article>`,
css:`.cle-ics{box-sizing:border-box;display:flex;gap:18px;width:min(460px,100%);padding:18px;border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-ics .date{flex:none;width:72px;border-radius:12px;overflow:hidden;text-align:center;background:#F5F5F0;color:#151719;align-self:flex-start}
.cle-ics .date small{display:block;padding:4px 0;background:#B9F36B;font:800 11px Inter,sans-serif;letter-spacing:.1em}
.cle-ics .date b{display:block;font:700 30px/1.2 "Space Grotesk",sans-serif}.cle-ics .date span{display:block;padding-bottom:6px;font-size:10px;font-weight:700;color:#6b7177}
.cle-ics .tag{color:#A78BFA;font-size:12px;font-weight:700}.cle-ics h3{margin:4px 0;font:700 17px/1.3 "Space Grotesk",sans-serif}.cle-ics p{margin:0 0 12px;color:#92999F}
.cle-ics .menu{position:relative}
.cle-ics button{padding:9px 14px;border-radius:10px;border:1px solid #B9F36B;background:none;color:#B9F36B;font:700 13px Inter,sans-serif;cursor:pointer}
.cle-ics ul{position:absolute;z-index:2;top:calc(100% + 6px);left:0;list-style:none;margin:0;padding:6px;border-radius:12px;background:#2B3136;border:1px solid #343A3F;min-width:210px;box-shadow:0 14px 30px rgba(0,0,0,.4)}
.cle-ics ul a{display:block;padding:9px 10px;border-radius:8px;color:#F5F5F0;text-decoration:none}.cle-ics ul a:hover,.cle-ics ul a:focus-visible{background:#343A3F;outline:none}
.cle-ics button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
var w=document.querySelector('[data-ics]');if(!w)return;var b=w.querySelector('button'),m=w.querySelector('ul'),d=w.dataset;
function set(on){m.hidden=!on;b.setAttribute('aria-expanded',on);if(on)m.querySelector('a').focus();}
b.addEventListener('click',function(){set(m.hidden)});
w.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);b.focus();}});
m.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;e.preventDefault();
if(a.dataset.k==='google'){window.open('https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(d.title)+'&dates='+d.start+'/'+d.end+'&location='+encodeURIComponent(d.loc),'_blank','noopener');}
else{var ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Codely//EN','BEGIN:VEVENT','UID:'+Date.now()+'@codely','DTSTAMP:'+d.start,'DTSTART:'+d.start,'DTEND:'+d.end,'SUMMARY:'+d.title,'LOCATION:'+d.loc,'END:VEVENT','END:VCALENDAR'].join(String.fromCharCode(13,10));
var url=URL.createObjectURL(new Blob([ics],{type:'text/calendar'})),l=document.createElement('a');l.href=url;l.download='event.ics';document.body.appendChild(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(url)},1000);}
set(false);b.focus();});
})();`});

R({c:'calendar', n:'Mini Calendar Widget', d:'A compact sidebar calendar for the current month with today highlighted and dots on days that have events.', l:'Easy', s:'.cle-mini', p:'center', tags:['widget','calendar','sidebar'],
h:`<div class="cle-mini" data-mini>
  <b class="m"></b>
  <div class="g"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div>
  <div class="g d"></div>
</div>`,
css:`.cle-mini{display:inline-block;padding:14px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font:12px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-mini .m{display:block;margin:0 0 8px 4px;font:700 14px "Space Grotesk",sans-serif}
.cle-mini .g{display:grid;grid-template-columns:repeat(7,30px);text-align:center}
.cle-mini .g span{display:grid;place-items:center;height:30px;position:relative;color:#92999F;font-weight:600}
.cle-mini .d span{color:#F5F5F0;font-weight:500}
.cle-mini .d .t{background:#B9F36B;color:#151719;border-radius:50%;font-weight:700}
.cle-mini .d .e::after{content:"";position:absolute;bottom:2px;width:4px;height:4px;border-radius:50%;background:#A78BFA}`,
js:`(function(){
var w=document.querySelector('[data-mini]');if(!w)return;var n=new Date(),y=n.getFullYear(),mo=n.getMonth(),g=w.querySelector('.d'),ev=[3,8,12,15,22,27];
w.querySelector('.m').textContent=n.toLocaleDateString(undefined,{month:'long',year:'numeric'});
var off=(new Date(y,mo,1).getDay()+6)%7,days=new Date(y,mo+1,0).getDate();
for(var i=0;i<off;i++)g.appendChild(document.createElement('span'));
for(var d=1;d<=days;d++){var s=document.createElement('span');s.textContent=d;if(d===n.getDate())s.className='t';else if(ev.indexOf(d)>-1)s.className='e';g.appendChild(s);}
})();`});

R({c:'calendar', n:'World Clock Time Zones', d:'Live clocks for several cities using the browser Intl API, with day/night icons and the offset from your own time.', l:'Medium', s:'.cle-wclk', p:'center', tags:['timezone','clock','intl'],
h:`<ul class="cle-wclk" data-wclk>
  <li data-tz="America/Los_Angeles"><b>San Francisco</b></li>
  <li data-tz="America/New_York"><b>New York</b></li>
  <li data-tz="Europe/London"><b>London</b></li>
  <li data-tz="Asia/Manila"><b>Manila</b></li>
  <li data-tz="Asia/Tokyo"><b>Tokyo</b></li>
</ul>`,
css:`.cle-wclk{box-sizing:border-box;list-style:none;margin:0;padding:8px;width:min(400px,100%);border-radius:18px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-wclk li{display:grid;grid-template-columns:28px 1fr auto;align-items:center;gap:4px 10px;padding:10px 12px;border-radius:12px}
.cle-wclk li+li{border-top:1px solid #2B3136}
.cle-wclk .ic{grid-row:span 2;font-size:20px}
.cle-wclk small{color:#92999F;font-size:12px}
.cle-wclk time{grid-row:1/3;grid-column:3;font:700 22px "JetBrains Mono",monospace;color:#B9F36B}
.cle-wclk li.night time{color:#A78BFA}
@media (prefers-reduced-motion:reduce){.cle-wclk,.cle-wclk *,.cle-wclk::before,.cle-wclk::after,.cle-wclk *::before,.cle-wclk *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-wclk]');if(!w)return;var items=w.querySelectorAll('li');
items.forEach(function(li){var ic=document.createElement('span');ic.className='ic';ic.setAttribute('aria-hidden','true');li.insertBefore(ic,li.firstChild);var s=document.createElement('small');li.appendChild(s);var t=document.createElement('time');li.appendChild(t);});
function hourIn(tz,d){return +new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',hourCycle:'h23'}).format(d);}
function tick(){var d=new Date(),mine=d.getHours();items.forEach(function(li){var tz=li.dataset.tz,h=hourIn(tz,d),diff=h-mine;if(diff>12)diff-=24;if(diff<-12)diff+=24;
li.querySelector('time').textContent=new Intl.DateTimeFormat(undefined,{timeZone:tz,hour:'2-digit',minute:'2-digit'}).format(d);
li.querySelector('small').textContent=new Intl.DateTimeFormat(undefined,{timeZone:tz,weekday:'short'}).format(d)+' · '+(diff===0?'Same as you':(diff>0?'+':'')+diff+' h');
var night=h<6||h>=19;li.classList.toggle('night',night);li.querySelector('.ic').textContent=night?'🌙':'☀️';});}
tick();setInterval(tick,30000);
})();`});

/* ================= MAPS & LOCATION ================= */
R({c:'maps', n:'Store Locator with Map Pins', d:'A list of locations beside a stylised map; selecting a store highlights its pin and vice versa. Each row links to directions.', l:'Advanced', s:'.cle-loc', p:'full', tags:['locator','stores','pins'],
h:`<section class="cle-loc" data-loc>
  <div class="side"><h3>Find a studio</h3><ul>
    <li><button type="button" data-i="0"><b>Downtown</b><span>120 Market St · Open till 9 PM</span></button><a href="https://maps.google.com/?q=120+Market+St" target="_blank" rel="noopener">Directions</a></li>
    <li><button type="button" data-i="1"><b>Riverside</b><span>8 Quay Road · Open till 7 PM</span></button><a href="https://maps.google.com/?q=8+Quay+Road" target="_blank" rel="noopener">Directions</a></li>
    <li><button type="button" data-i="2"><b>Northgate</b><span>45 Hill Ave · Open till 8 PM</span></button><a href="https://maps.google.com/?q=45+Hill+Ave" target="_blank" rel="noopener">Directions</a></li>
  </ul></div>
  <div class="map" aria-hidden="true">
    <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice"><path d="M0 210 C80 180 140 250 220 215 S360 160 400 185 V300 H0Z" fill="#1E3A4A"/><path d="M40 0V300M140 0V300M260 0V300M360 0V300M0 60H400M0 140H400" stroke="#2B3136" stroke-width="6"/><path d="M0 0L400 300" stroke="#343A3F" stroke-width="10"/></svg>
    <button type="button" class="pin" data-i="0" style="left:38%;top:42%" tabindex="-1">1</button>
    <button type="button" class="pin" data-i="1" style="left:66%;top:66%" tabindex="-1">2</button>
    <button type="button" class="pin" data-i="2" style="left:22%;top:16%" tabindex="-1">3</button>
  </div>
</section>`,
css:`.cle-loc{display:grid;grid-template-columns:320px 1fr;gap:16px;max-width:960px;margin:0 auto;padding:28px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-loc h3{margin:0 0 12px;font:700 20px "Space Grotesk",sans-serif}
.cle-loc ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.cle-loc li{border-radius:14px;background:#22272B;border:1px solid #343A3F;overflow:hidden;transition:border-color .2s}
.cle-loc li.on{border-color:#B9F36B}
.cle-loc li button{display:block;width:100%;padding:12px 14px 4px;border:0;background:none;color:inherit;text-align:left;font:inherit;cursor:pointer}
.cle-loc li b{display:block}.cle-loc li span{color:#92999F;font-size:13px}
.cle-loc li a{display:inline-block;margin:4px 14px 12px;color:#B9F36B;font-weight:600;font-size:13px}
.cle-loc .map{position:relative;min-height:320px;border-radius:18px;overflow:hidden;background:#1B1E21;border:1px solid #343A3F}
.cle-loc svg{position:absolute;inset:0;width:100%;height:100%}
.cle-loc .pin{position:absolute;width:34px;height:34px;margin:-34px 0 0 -17px;border:0;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#A78BFA;color:#151719;font:800 13px Inter,sans-serif;cursor:pointer;transition:background .2s,transform .2s}
.cle-loc .pin.on{background:#B9F36B;transform:rotate(-45deg) scale(1.25);box-shadow:0 0 0 8px rgba(185,243,107,.2)}
.cle-loc button:focus-visible,.cle-loc a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (max-width:720px){.cle-loc{grid-template-columns:1fr}.cle-loc .map{order:-1;min-height:220px}}
@media (prefers-reduced-motion:reduce){.cle-loc,.cle-loc *,.cle-loc::before,.cle-loc::after,.cle-loc *::before,.cle-loc *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-loc]');if(!w)return;
function sel(i){w.querySelectorAll('li').forEach(function(li,k){li.classList.toggle('on',k==i)});w.querySelectorAll('.pin').forEach(function(p){p.classList.toggle('on',p.dataset.i==i)});}
w.querySelectorAll('[data-i]').forEach(function(b){b.addEventListener('click',function(){sel(b.dataset.i)})});sel(0);
})();`});

R({c:'maps', n:'Contact Map with Address Card', d:'A full-width stylised map with a floating address card, opening hours, phone, and buttons to open Google or Apple Maps.', l:'Easy', s:'.cle-cmap', p:'full', tags:['contact','address','map'],
h:`<section class="cle-cmap">
  <div class="bg" aria-hidden="true"><span class="ping"></span></div>
  <address class="card">
    <h3>Visit our studio</h3>
    <p>221 Harbour Street<br>Suite 4, Brighton BN1 2AB</p>
    <dl><dt>Hours</dt><dd>Mon–Fri · 9 am–6 pm</dd><dt>Phone</dt><dd><a href="tel:+441234567890">+44 1234 567 890</a></dd></dl>
    <div class="btns"><a href="https://maps.google.com/?q=221+Harbour+Street+Brighton" target="_blank" rel="noopener">Google Maps</a><a href="https://maps.apple.com/?q=221+Harbour+Street+Brighton" target="_blank" rel="noopener" class="ghost">Apple Maps</a></div>
  </address>
</section>`,
css:`.cle-cmap{position:relative;min-height:420px;display:flex;align-items:center;padding:24px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0;overflow:hidden}
.cle-cmap .bg{position:absolute;inset:0;background:radial-gradient(circle at 70% 50%,rgba(185,243,107,.08),transparent 40%),repeating-linear-gradient(90deg,transparent 0 78px,#22272B 78px 84px),repeating-linear-gradient(0deg,transparent 0 58px,#22272B 58px 64px),linear-gradient(160deg,#1B1E21 55%,#1E3A4A 55%)}
.cle-cmap .ping{position:absolute;left:70%;top:50%;width:18px;height:18px;margin:-9px;border-radius:50%;background:#B9F36B;box-shadow:0 0 0 0 rgba(185,243,107,.6);animation:cle-ping 2s infinite}
.cle-cmap .card{position:relative;font-style:normal;width:min(340px,100%);padding:24px;border-radius:20px;background:rgba(34,39,43,.88);border:1px solid #343A3F;backdrop-filter:blur(10px)}
.cle-cmap h3{margin:0 0 8px;font:700 22px "Space Grotesk",sans-serif}.cle-cmap p{margin:0 0 14px;color:#C9CED2;line-height:1.5}
.cle-cmap dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:0 0 18px}.cle-cmap dt{color:#92999F}.cle-cmap dd{margin:0}
.cle-cmap dd a{color:#B9F36B}
.cle-cmap .btns{display:flex;gap:8px;flex-wrap:wrap}.cle-cmap .btns a{padding:10px 14px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.cle-cmap .btns .ghost{background:none;border:1px solid #343A3F;color:#F5F5F0}
.cle-cmap a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@keyframes cle-ping{70%{box-shadow:0 0 0 22px rgba(185,243,107,0)}100%{box-shadow:0 0 0 0 rgba(185,243,107,0)}}
@media (prefers-reduced-motion:reduce){.cle-cmap .ping{animation:none}}`,
js:``});

R({c:'maps', n:'Animated Map Pin Drop', d:'Location pins drop onto a map one after another with a bounce and a soft shadow, then pulse. Pure CSS.', l:'Easy', s:'.cle-drop-pin', p:'center', tags:['pins','animation','css-only'],
h:`<div class="cle-drop-pin" role="img" aria-label="Map with three highlighted locations">
  <span class="p" style="--x:24%;--y:38%;--d:.1s"></span>
  <span class="p" style="--x:58%;--y:28%;--d:.45s"></span>
  <span class="p" style="--x:72%;--y:66%;--d:.8s"></span>
</div>`,
css:`.cle-drop-pin{position:relative;width:min(440px,100%);aspect-ratio:16/10;border-radius:20px;overflow:hidden;background:linear-gradient(115deg,transparent 46%,#2B3136 46% 50%,transparent 50%),linear-gradient(20deg,transparent 60%,#2B3136 60% 63%,transparent 63%),radial-gradient(ellipse at 15% 90%,#1E3A4A 0 30%,transparent 31%),#1B1E21;border:1px solid #343A3F}
.cle-drop-pin .p{position:absolute;left:var(--x);top:var(--y);width:26px;height:26px;margin:-26px 0 0 -13px;animation:cle-pd .7s cubic-bezier(.3,1.6,.5,1) var(--d) both}
.cle-drop-pin .p::before{content:"";position:absolute;inset:0;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#B9F36B;box-shadow:inset 0 0 0 7px #B9F36B,inset 0 0 0 13px #151719}
.cle-drop-pin .p::after{content:"";position:absolute;left:50%;bottom:-10px;width:16px;height:6px;margin-left:-8px;border-radius:50%;background:rgba(185,243,107,.35);animation:cle-pp 2s ease-out calc(var(--d) + .7s) infinite}
@keyframes cle-pd{0%{transform:translateY(-140px);opacity:0}60%{opacity:1}}
@keyframes cle-pp{0%{transform:scale(1);opacity:.8}100%{transform:scale(3);opacity:0}}
@media (prefers-reduced-motion:reduce){.cle-drop-pin .p,.cle-drop-pin .p::after{animation:none}}`,
js:``});

R({c:'maps', n:'Delivery Route Tracker', d:'An order-tracking map with an SVG route, a courier dot that moves along it, ETA countdown and status steps.', l:'Advanced', s:'.cle-route', p:'center', tags:['delivery','tracking','svg'],
h:`<section class="cle-route" data-route>
  <svg viewBox="0 0 360 200" role="img" aria-label="Courier route from store to your address">
    <path d="M0 50H360M0 130H360M90 0V200M250 0V200" stroke="#2B3136" stroke-width="10"/>
    <path class="r" d="M30 170 C90 170 90 130 150 130 S240 60 250 50 S310 30 330 30" fill="none" stroke="#343A3F" stroke-width="5" stroke-linecap="round"/>
    <path class="done" d="M30 170 C90 170 90 130 150 130 S240 60 250 50 S310 30 330 30" fill="none" stroke="#B9F36B" stroke-width="5" stroke-linecap="round"/>
    <circle cx="30" cy="170" r="8" fill="#A78BFA"/><circle cx="330" cy="30" r="9" fill="#F5F5F0"/><circle class="car" r="10" fill="#B9F36B" stroke="#151719" stroke-width="4"/>
  </svg>
  <div class="info"><div><small>Arriving in</small><b class="eta" role="timer">12 min</b></div><div class="who"><span aria-hidden="true">🛵</span> Sam · Blue scooter</div></div>
  <ol class="st"><li class="ok">Confirmed</li><li class="ok">Picked up</li><li class="now">On the way</li><li>Delivered</li></ol>
</section>`,
css:`.cle-route{box-sizing:border-box;width:min(420px,100%);padding:16px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-route svg{display:block;width:100%;border-radius:14px;background:#1B1E21}
.cle-route .info{display:flex;justify-content:space-between;align-items:center;margin:14px 0}
.cle-route small{display:block;color:#92999F;font-size:12px}.cle-route .eta{font:700 26px "Space Grotesk",sans-serif;color:#B9F36B}
.cle-route .who{padding:8px 12px;border-radius:10px;background:#2B3136;font-size:13px}
.cle-route .st{display:flex;list-style:none;margin:0;padding:0;gap:4px}
.cle-route .st li{flex:1;padding-top:10px;border-top:3px solid #343A3F;color:#92999F;font-size:11px;font-weight:600}
.cle-route .st .ok{border-color:#B9F36B;color:#F5F5F0}.cle-route .st .now{border-color:#A78BFA;color:#A78BFA}
@media (prefers-reduced-motion:reduce){.cle-route,.cle-route *,.cle-route::before,.cle-route::after,.cle-route *::before,.cle-route *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-route]');if(!w)return;var path=w.querySelector('.done'),car=w.querySelector('.car'),eta=w.querySelector('.eta'),L=path.getTotalLength(),p=.35,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
path.style.strokeDasharray=L;
function paint(){var pt=path.getPointAtLength(L*p);car.setAttribute('cx',pt.x);car.setAttribute('cy',pt.y);path.style.strokeDashoffset=L*(1-p);var m=Math.max(0,Math.round((1-p)*18));eta.textContent=m?m+' min':'Arrived 🎉';
if(p>=1){var s=w.querySelectorAll('.st li');s[2].className='ok';s[3].className='ok';}}
paint();if(reduce)return;var t=setInterval(function(){p=Math.min(1,p+.01);paint();if(p>=1)clearInterval(t);},400);
})();`});

R({c:'maps', n:'Location Search Autocomplete', d:'A city search with keyboard-navigable suggestions, matched text highlighting and a "Use my current location" option via geolocation.', l:'Advanced', s:'.cle-lsearch', p:'center', tags:['autocomplete','geolocation','combobox'],
h:`<div class="cle-lsearch" data-ls>
  <label for="cle-ls-in">Delivery location</label>
  <div class="box"><span aria-hidden="true">📍</span><input id="cle-ls-in" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="cle-ls-list" placeholder="Search city or area" autocomplete="off"></div>
  <ul id="cle-ls-list" role="listbox" hidden></ul>
  <p class="out" role="status"></p>
</div>`,
css:`.cle-lsearch{position:relative;box-sizing:border-box;width:min(380px,100%);font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-lsearch label{display:block;margin-bottom:6px;font-weight:600}
.cle-lsearch .box{display:flex;align-items:center;gap:8px;padding:0 12px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.cle-lsearch .box:focus-within{border-color:#B9F36B}
.cle-lsearch input{flex:1;padding:12px 0;border:0;background:none;color:inherit;font:inherit;outline:none}
.cle-lsearch ul{position:absolute;left:0;right:0;z-index:3;list-style:none;margin:6px 0 0;padding:6px;border-radius:12px;background:#22272B;border:1px solid #343A3F;box-shadow:0 16px 40px rgba(0,0,0,.45)}
.cle-lsearch li{padding:10px;border-radius:8px;cursor:pointer}.cle-lsearch li small{display:block;color:#92999F;font-size:12px}
.cle-lsearch li[aria-selected=true]{background:#2B3136}
.cle-lsearch li mark{background:none;color:#B9F36B;font-weight:700}
.cle-lsearch .geo{color:#A78BFA;font-weight:600}
.cle-lsearch .out{margin:10px 0 0;color:#92999F;font-size:13px}`,
js:`(function(){
var w=document.querySelector('[data-ls]');if(!w)return;var inp=w.querySelector('input'),ul=w.querySelector('ul'),out=w.querySelector('.out'),act=-1,items=[];
var C=[['Manila','Philippines'],['Makati','Philippines'],['Madrid','Spain'],['Manchester','United Kingdom'],['Melbourne','Australia'],['Mexico City','Mexico'],['Lisbon','Portugal'],['London','United Kingdom'],['Los Angeles','United States'],['Berlin','Germany'],['Toronto','Canada'],['Tokyo','Japan'],['Cebu City','Philippines']];
function close(){ul.hidden=true;inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant');act=-1;}
function choose(i){var it=items[i];if(!it)return;if(it.geo){out.textContent='Finding you…';if(!navigator.geolocation){out.textContent='Location is not available in this browser.';}else navigator.geolocation.getCurrentPosition(function(p){out.textContent='Using your location ('+p.coords.latitude.toFixed(2)+', '+p.coords.longitude.toFixed(2)+')';},function(){out.textContent='Location permission was denied. Type a city instead.';});}
else{inp.value=it.c[0];out.textContent='Delivering to '+it.c[0]+', '+it.c[1];}close();}
function render(){var q=inp.value.trim().toLowerCase();items=[{geo:1}].concat(C.filter(function(c){return q&&c[0].toLowerCase().indexOf(q)===0}).slice(0,6).map(function(c){return {c:c}}));ul.innerHTML='';
items.forEach(function(it,i){var li=document.createElement('li');li.id='cle-ls-o'+i;li.setAttribute('role','option');li.setAttribute('aria-selected','false');
if(it.geo){li.className='geo';li.textContent='◎ Use my current location';}else{var m=document.createElement('mark');m.textContent=it.c[0].slice(0,q.length);li.appendChild(m);li.appendChild(document.createTextNode(it.c[0].slice(q.length)));var s=document.createElement('small');s.textContent=it.c[1];li.appendChild(s);}
li.addEventListener('mousedown',function(e){e.preventDefault();choose(i);});ul.appendChild(li);});ul.hidden=false;inp.setAttribute('aria-expanded','true');act=-1;}
function hi(i){act=(i+items.length)%items.length;ul.querySelectorAll('li').forEach(function(li,k){li.setAttribute('aria-selected',k===act)});inp.setAttribute('aria-activedescendant','cle-ls-o'+act);}
inp.addEventListener('input',render);inp.addEventListener('focus',render);inp.addEventListener('blur',function(){setTimeout(close,100)});
inp.addEventListener('keydown',function(e){if(ul.hidden)return;if(e.key==='ArrowDown'){e.preventDefault();hi(act+1);}else if(e.key==='ArrowUp'){e.preventDefault();hi(act-1);}else if(e.key==='Enter'&&act>-1){e.preventDefault();choose(act);}else if(e.key==='Escape')close();});
})();`});

R({c:'maps', n:'Office Locations Grid', d:'Cards for each office with city art, address, live local time and a "Get directions" link. Great for About and Contact pages.', l:'Easy', s:'.cle-offices', p:'full', tags:['offices','locations','about'],
h:`<section class="cle-offices" data-offices>
  <h2>Our offices</h2>
  <div class="grid">
    <article data-tz="America/New_York" style="--g:linear-gradient(135deg,#A78BFA,#5EE7F5)"><div class="art" aria-hidden="true">NYC</div><h3>New York</h3><p>450 Broome St, Floor 3<br>New York, NY 10013</p><p class="t"></p><a href="https://maps.google.com/?q=450+Broome+St+New+York" target="_blank" rel="noopener">Get directions →</a></article>
    <article data-tz="Europe/Lisbon" style="--g:linear-gradient(135deg,#F5C76B,#FF7777)"><div class="art" aria-hidden="true">LIS</div><h3>Lisbon</h3><p>Rua da Prata 80<br>1100-420 Lisboa</p><p class="t"></p><a href="https://maps.google.com/?q=Rua+da+Prata+80+Lisboa" target="_blank" rel="noopener">Get directions →</a></article>
    <article data-tz="Asia/Manila" style="--g:linear-gradient(135deg,#B9F36B,#5EE7F5)"><div class="art" aria-hidden="true">MNL</div><h3>Manila</h3><p>32nd St, BGC<br>Taguig 1634</p><p class="t"></p><a href="https://maps.google.com/?q=32nd+St+BGC+Taguig" target="_blank" rel="noopener">Get directions →</a></article>
  </div>
</section>`,
css:`.cle-offices{max-width:1000px;margin:0 auto;padding:48px 20px;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-offices h2{margin:0 0 20px;font:700 30px "Space Grotesk",sans-serif}
.cle-offices .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px}
.cle-offices article{padding:14px 14px 18px;border-radius:20px;background:#22272B;border:1px solid #343A3F;transition:transform .2s,border-color .2s}
.cle-offices article:hover{transform:translateY(-4px);border-color:#B9F36B}
.cle-offices .art{display:flex;align-items:flex-end;height:110px;padding:12px;box-sizing:border-box;border-radius:14px;background:var(--g);color:rgba(21,23,25,.75);font:800 34px "Space Grotesk",sans-serif}
.cle-offices h3{margin:14px 4px 4px;font:700 18px "Space Grotesk",sans-serif}.cle-offices p{margin:0 4px 8px;color:#92999F;line-height:1.5}
.cle-offices .t{color:#B9F36B;font:600 13px "JetBrains Mono",monospace}
.cle-offices a{margin-left:4px;color:#F5F5F0;font-weight:600}.cle-offices a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.cle-offices article{transition:none}}`,
js:`(function(){
var w=document.querySelector('[data-offices]');if(!w)return;
function tick(){w.querySelectorAll('article').forEach(function(a){a.querySelector('.t').textContent='🕒 '+new Intl.DateTimeFormat(undefined,{timeZone:a.dataset.tz,hour:'2-digit',minute:'2-digit',weekday:'short'}).format(new Date())+' local time';});}
tick();setInterval(tick,30000);
})();`});

R({c:'maps', n:'Delivery Radius Selector', d:'Drag a slider to change the delivery radius; a circle grows on the map and the price and number of covered areas update.', l:'Medium', s:'.cle-radius', p:'center', tags:['radius','slider','delivery'],
h:`<div class="cle-radius" data-radius>
  <div class="map" aria-hidden="true"><span class="c"></span><span class="me"></span>
    <i style="left:30%;top:30%"></i><i style="left:66%;top:40%"></i><i style="left:44%;top:72%"></i><i style="left:84%;top:20%"></i><i style="left:14%;top:80%"></i><i style="left:58%;top:56%"></i></div>
  <label for="cle-rad">Delivery radius: <b class="v">5 km</b></label>
  <input id="cle-rad" type="range" min="1" max="15" value="5">
  <p role="status"><span class="n">3</span> neighbourhoods covered · Delivery fee <b class="fee">$3.50</b></p>
</div>`,
css:`.cle-radius{box-sizing:border-box;width:min(380px,100%);padding:16px;border-radius:20px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.cle-radius .map{position:relative;aspect-ratio:1.4;border-radius:14px;overflow:hidden;margin-bottom:14px;background:repeating-linear-gradient(90deg,transparent 0 46px,#2B3136 46px 50px),repeating-linear-gradient(0deg,transparent 0 46px,#2B3136 46px 50px),#1B1E21}
.cle-radius .c{position:absolute;left:50%;top:50%;width:var(--r,40%);aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:rgba(185,243,107,.14);border:2px dashed #B9F36B;transition:width .2s}
.cle-radius .me{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;border-radius:50%;background:#B9F36B;box-shadow:0 0 0 5px rgba(185,243,107,.3)}
.cle-radius i{position:absolute;width:10px;height:10px;margin:-5px;border-radius:50%;background:#4A5257;transition:background .2s}
.cle-radius i.in{background:#A78BFA}
.cle-radius label{display:block;font-weight:600}.cle-radius .v{color:#B9F36B}
.cle-radius input{width:100%;accent-color:#B9F36B;margin:8px 0}
.cle-radius p{margin:0;color:#92999F}.cle-radius p b,.cle-radius .n{color:#F5F5F0}
@media (prefers-reduced-motion:reduce){.cle-radius,.cle-radius *,.cle-radius::before,.cle-radius::after,.cle-radius *::before,.cle-radius *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
var w=document.querySelector('[data-radius]');if(!w)return;var r=w.querySelector('input'),c=w.querySelector('.c'),map=w.querySelector('.map'),dots=w.querySelectorAll('i');
function upd(){var km=+r.value,pct=km/15*130;c.style.setProperty('--r',pct+'%');w.querySelector('.v').textContent=km+' km';var mr=map.getBoundingClientRect(),R=mr.width*pct/200,n=0;
dots.forEach(function(d){var x=parseFloat(d.style.left)/100*mr.width-mr.width/2,y=parseFloat(d.style.top)/100*mr.height-mr.height/2,on=Math.sqrt(x*x+y*y)<=R;d.classList.toggle('in',on);if(on)n++;});
w.querySelector('.n').textContent=n;w.querySelector('.fee').textContent='$'+(1.5+km*.4).toFixed(2);}
r.addEventListener('input',upd);window.addEventListener('resize',upd);upd();
})();`});
