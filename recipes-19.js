/* Codely — batch 4 (Dec 9 2026), file 2 of 4: forms, toggles, search, navigation, tabs, pagination, tooltips, alerts, modals, badges, avatars, progress.
   Conventions: class prefix clj-*, accent #B9F36B, violet #A78BFA, ink #151719, JS hooks use data-* attributes,
   JS wrapped in an IIFE, every animation has a prefers-reduced-motion fallback. */

/* ---------- FORMS ---------- */
R({c:'forms', n:'Inline Sentence Form', d:'A "Mad Libs" style form where inputs sit inside a natural sentence — friendly and high-converting for lead capture.', l:'Medium', s:'.clj-sent', p:'center', tags:['lead','sentence','conversational'],
h:`<form class="clj-sent">
  <p>Hi, my name is <label class="sr" for="clj-s-n">Your name</label><input id="clj-s-n" placeholder="your name" autocomplete="name" required size="9">
  and I run a <label class="sr" for="clj-s-b">Business type</label><select id="clj-s-b"><option>coaching</option><option>e-commerce</option><option>agency</option><option>SaaS</option></select> business.
  Send ideas to <label class="sr" for="clj-s-e">Email</label><input id="clj-s-e" type="email" placeholder="you@email.com" autocomplete="email" required size="14">.</p>
  <button type="submit">Send me ideas →</button>
</form>`,
css:`.clj-sent{max-width:720px;padding:20px;font:600 clamp(20px,3.2vw,30px)/1.8 "Space Grotesk",Inter,sans-serif;color:#F5F5F0}
.clj-sent p{margin:0 0 22px}
.clj-sent input,.clj-sent select{font:inherit;color:#B9F36B;background:transparent;border:0;border-bottom:2px dashed #92999F;padding:0 4px;max-width:100%;transition:border-color .2s}
.clj-sent select{cursor:pointer}.clj-sent select option{background:#22272B;color:#F5F5F0}
.clj-sent input::placeholder{color:#5c636a}
.clj-sent input:focus,.clj-sent select:focus{outline:none;border-bottom:2px solid #B9F36B}
.clj-sent button{padding:14px 26px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 16px Inter,system-ui,sans-serif;cursor:pointer}
.clj-sent button:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
.clj-sent .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
@media (prefers-reduced-motion:reduce){.clj-sent,.clj-sent *,.clj-sent::before,.clj-sent::after,.clj-sent *::before,.clj-sent *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var f=document.querySelector('.clj-sent');if(f)f.addEventListener('submit',function(e){e.preventDefault();});})();`});

R({c:'forms', n:'Emoji Feedback Form', d:'A quick satisfaction widget: five emoji faces as a radio group, then an optional comment box that slides open.', l:'Easy', s:'.clj-emo', p:'center', tags:['feedback','emoji','rating'],
h:`<form class="clj-emo">
  <fieldset><legend>How was your experience?</legend>
    <div class="row">
      <label><input type="radio" name="clj-emo" value="1"><span aria-hidden="true">😡</span><b>Terrible</b></label>
      <label><input type="radio" name="clj-emo" value="2"><span aria-hidden="true">😕</span><b>Bad</b></label>
      <label><input type="radio" name="clj-emo" value="3"><span aria-hidden="true">😐</span><b>Okay</b></label>
      <label><input type="radio" name="clj-emo" value="4"><span aria-hidden="true">🙂</span><b>Good</b></label>
      <label><input type="radio" name="clj-emo" value="5"><span aria-hidden="true">🤩</span><b>Amazing</b></label>
    </div>
  </fieldset>
  <div class="more"><label for="clj-emo-c">Anything we could do better?</label><textarea id="clj-emo-c" rows="3"></textarea><button type="submit">Send feedback</button></div>
</form>`,
css:`.clj-emo{width:min(420px,100%);box-sizing:border-box;padding:22px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clj-emo fieldset{border:0;margin:0;padding:0}.clj-emo legend{padding:0;margin-bottom:14px;font:700 17px "Space Grotesk",Inter,sans-serif}
.clj-emo .row{display:flex;justify-content:space-between;gap:6px}
.clj-emo .row label{position:relative;display:grid;justify-items:center;gap:4px;cursor:pointer}
.clj-emo .row input{position:absolute;opacity:0}
.clj-emo .row span{font-size:32px;filter:grayscale(1);opacity:.6;transition:transform .2s,filter .2s,opacity .2s}
.clj-emo .row b{font-weight:500;font-size:11px;color:#92999F}
.clj-emo .row label:hover span{transform:scale(1.15);opacity:.9}
.clj-emo .row input:checked+span{filter:none;opacity:1;transform:scale(1.3)}
.clj-emo .row input:checked~b{color:#B9F36B}
.clj-emo .row input:focus-visible+span{outline:2px solid #B9F36B;outline-offset:4px;border-radius:50%}
.clj-emo [hidden]{display:none!important}.clj-emo .more{display:grid;gap:8px;max-height:0;overflow:hidden;opacity:0;transition:max-height .4s,opacity .3s,margin .3s}
.clj-emo:has(input:checked) .more{max-height:240px;opacity:1;margin-top:18px}
.clj-emo textarea{padding:10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:inherit;resize:vertical}
.clj-emo textarea:focus{outline:2px solid #B9F36B;border-color:transparent}
.clj-emo button{justify-self:start;padding:10px 18px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;cursor:pointer}
@media (prefers-reduced-motion:reduce){.clj-emo,.clj-emo *,.clj-emo::before,.clj-emo::after,.clj-emo *::before,.clj-emo *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var f=document.querySelector('.clj-emo');if(f)f.addEventListener('submit',function(e){e.preventDefault();});})();`});

R({c:'forms', n:'Credit Card Live Preview Form', d:'A payment form with a card mockup that updates live as you type the number, name and expiry. Detects Visa/Mastercard/Amex from the first digits.', l:'Advanced', s:'.clj-cc', p:'center', tags:['payment','card','checkout'],
h:`<form class="clj-cc">
  <div class="card" aria-hidden="true"><span class="brand">CARD</span><span class="num">•••• •••• •••• ••••</span><span class="nm">YOUR NAME</span><span class="ex">MM/YY</span></div>
  <label>Card number<input data-cc="num" inputmode="numeric" autocomplete="cc-number" placeholder="1234 5678 9012 3456" maxlength="19"></label>
  <label>Name on card<input data-cc="nm" autocomplete="cc-name" placeholder="Alex Rivera"></label>
  <div class="two"><label>Expiry<input data-cc="ex" inputmode="numeric" autocomplete="cc-exp" placeholder="MM/YY" maxlength="5"></label><label>CVC<input inputmode="numeric" autocomplete="cc-csc" placeholder="123" maxlength="4"></label></div>
  <button type="submit">Pay $49.00</button>
</form>`,
css:`.clj-cc{display:grid;gap:12px;width:min(380px,100%);box-sizing:border-box;font:13px Inter,system-ui,sans-serif;color:#92999F}
.clj-cc .card{position:relative;height:200px;padding:22px;border-radius:18px;background:linear-gradient(135deg,#2B3136,#151719 60%),#22272B;border:1px solid #343A3F;color:#F5F5F0;box-shadow:0 20px 40px rgba(0,0,0,.4);overflow:hidden;margin-bottom:8px;box-sizing:border-box}
.clj-cc .card::before{content:"";position:absolute;right:-40px;top:-40px;width:180px;height:180px;border-radius:50%;background:radial-gradient(#B9F36B,transparent 70%);opacity:.35}
.clj-cc .brand{position:absolute;right:22px;top:20px;font:800 16px "Space Grotesk",sans-serif;color:#B9F36B}
.clj-cc .num{position:absolute;left:22px;top:90px;font:500 21px "JetBrains Mono",monospace;letter-spacing:1px}
.clj-cc .nm,.clj-cc .ex{position:absolute;bottom:22px;font:600 13px "JetBrains Mono",monospace;text-transform:uppercase}.clj-cc .nm{left:22px}.clj-cc .ex{right:22px}
.clj-cc label{display:grid;gap:6px}
.clj-cc input{min-width:0;width:100%;box-sizing:border-box;padding:12px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:15px Inter,system-ui,sans-serif}
.clj-cc input:focus{outline:2px solid #B9F36B;border-color:transparent}
.clj-cc .two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.clj-cc button{padding:14px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}`,
js:`(function(){
  var _f=document.querySelector('.clj-cc');if(_f)_f.addEventListener('submit',function(e){e.preventDefault();});
  var f=document.querySelector('.clj-cc');if(!f)return;var card=f.querySelector('.card');
  function q(s){return f.querySelector(s);}
  q('[data-cc=num]').addEventListener('input',function(e){var v=e.target.value.replace(/\\D/g,'').slice(0,16);e.target.value=v.replace(/(.{4})/g,'$1 ').trim();
    var shown=(v+'################').slice(0,16).replace(/#/g,'•').replace(/(.{4})/g,'$1 ').trim();card.querySelector('.num').textContent=shown;
    card.querySelector('.brand').textContent=/^4/.test(v)?'VISA':/^5[1-5]/.test(v)?'MASTERCARD':/^3[47]/.test(v)?'AMEX':'CARD';});
  q('[data-cc=nm]').addEventListener('input',function(e){card.querySelector('.nm').textContent=e.target.value||'YOUR NAME';});
  q('[data-cc=ex]').addEventListener('input',function(e){var v=e.target.value.replace(/\\D/g,'').slice(0,4);if(v.length>2)v=v.slice(0,2)+'/'+v.slice(2);e.target.value=v;card.querySelector('.ex').textContent=v||'MM/YY';});
})();`});

R({c:'forms', n:'Character Counter Textarea', d:'A textarea with a live character counter ring that turns amber near the limit and red when over.', l:'Easy', s:'.clj-cnt', p:'center', tags:['textarea','counter','limit'],
h:`<div class="clj-cnt">
  <label for="clj-cnt-t">Write your bio</label>
  <textarea id="clj-cnt-t" rows="4" data-max="160" aria-describedby="clj-cnt-n"></textarea>
  <div class="ft"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15"/><circle class="p" cx="18" cy="18" r="15"/></svg><span id="clj-cnt-n" aria-live="polite">160 characters left</span></div>
</div>`,
css:`.clj-cnt{display:grid;gap:8px;width:min(420px,100%);box-sizing:border-box;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clj-cnt label{font-weight:600}
.clj-cnt textarea{padding:12px;border-radius:12px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;resize:vertical}
.clj-cnt textarea:focus{outline:2px solid #B9F36B;border-color:transparent}
.clj-cnt.over textarea{outline-color:#FF7777}
.clj-cnt .ft{display:flex;align-items:center;justify-content:flex-end;gap:8px;color:#92999F;font-size:12px}
.clj-cnt svg{width:24px;height:24px;transform:rotate(-90deg)}
.clj-cnt circle{fill:none;stroke:#343A3F;stroke-width:4}.clj-cnt .p{stroke:#B9F36B;stroke-dasharray:94.25;stroke-dashoffset:94.25;transition:stroke-dashoffset .15s,stroke .2s}
.clj-cnt.warn .p{stroke:#F5C76B}.clj-cnt.warn .ft span{color:#F5C76B}
.clj-cnt.over .p{stroke:#FF7777}.clj-cnt.over .ft span{color:#FF7777}
@media (prefers-reduced-motion:reduce){.clj-cnt,.clj-cnt *,.clj-cnt::before,.clj-cnt::after,.clj-cnt *::before,.clj-cnt *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var w=document.querySelector('.clj-cnt');if(!w)return;var t=w.querySelector('textarea'),p=w.querySelector('.p'),n=w.querySelector('#clj-cnt-n'),max=+t.getAttribute('data-max');
  function upd(){var len=t.value.length,left=max-len;p.style.strokeDashoffset=94.25*(1-Math.min(1,len/max));
    w.classList.toggle('warn',left<=20&&left>=0);w.classList.toggle('over',left<0);
    n.textContent=left>=0?left+' characters left':(-left)+' characters over the limit';}
  t.addEventListener('input',upd);upd();
})();`});

R({c:'forms', n:'Tag Input with Suggestions', d:'Type to add tags as chips; press Enter or comma to add, Backspace to remove, and pick from a suggestion list.', l:'Advanced', s:'.clj-tags', p:'center', tags:['tags','chips','autocomplete'],
h:`<div class="clj-tags">
  <label for="clj-tags-i">Skills</label>
  <div class="box"><ul class="chips" aria-label="Selected skills"></ul><input id="clj-tags-i" role="combobox" aria-expanded="false" aria-controls="clj-tags-l" aria-autocomplete="list" placeholder="Add a skill…" autocomplete="off"></div>
  <ul id="clj-tags-l" class="sug" role="listbox" hidden></ul>
</div>`,
css:`.clj-tags{position:relative;width:min(440px,100%);box-sizing:border-box;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clj-tags label{display:block;margin-bottom:6px;font-weight:600}
.clj-tags .box{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-radius:12px;border:1px solid #343A3F;background:#22272B}
.clj-tags .box:focus-within{outline:2px solid #B9F36B;border-color:transparent}
.clj-tags .chips{display:contents;list-style:none}
.clj-tags .chips li{display:inline-flex;align-items:center;gap:4px;padding:5px 6px 5px 11px;border-radius:999px;background:rgba(185,243,107,.15);color:#B9F36B;font-weight:600;font-size:13px}
.clj-tags .chips button{width:20px;height:20px;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;font-size:14px;line-height:1}
.clj-tags .chips button:hover,.clj-tags .chips button:focus-visible{background:#B9F36B;color:#151719;outline:none}
.clj-tags input{flex:1;min-width:120px;border:0;background:none;color:#F5F5F0;font:inherit;padding:5px}
.clj-tags input:focus{outline:none}
.clj-tags .sug{position:absolute;left:0;right:0;top:100%;margin:6px 0 0;padding:6px;list-style:none;border-radius:12px;background:#2B3136;border:1px solid #343A3F;box-shadow:0 14px 30px rgba(0,0,0,.4);z-index:5}
.clj-tags .sug li{padding:8px 10px;border-radius:8px;cursor:pointer}
.clj-tags .sug li[aria-selected=true],.clj-tags .sug li:hover{background:#343A3F;color:#B9F36B}`,
js:`(function(){
  var w=document.querySelector('.clj-tags');if(!w)return;
  var inp=w.querySelector('input'),chips=w.querySelector('.chips'),sug=w.querySelector('.sug'),all=['HTML','CSS','JavaScript','TypeScript','React','Vue','Figma','Webflow','Shopify','WordPress','Copywriting','SEO'],tags=[],act=-1;
  function render(){chips.innerHTML='';tags.forEach(function(t,i){var li=document.createElement('li');li.textContent=t;var b=document.createElement('button');b.type='button';b.textContent='×';b.setAttribute('aria-label','Remove '+t);b.addEventListener('click',function(){tags.splice(i,1);render();inp.focus();});li.appendChild(b);chips.appendChild(li);});}
  function add(v){v=v.trim().replace(/,$/,'');if(v&&tags.indexOf(v)<0)tags.push(v);inp.value='';render();list();}
  function list(){var q=inp.value.trim().toLowerCase(),m=all.filter(function(a){return q&&a.toLowerCase().indexOf(q)===0&&tags.indexOf(a)<0;});sug.innerHTML='';act=-1;
    m.forEach(function(a,i){var li=document.createElement('li');li.id='clj-tg-'+i;li.setAttribute('role','option');li.textContent=a;li.addEventListener('mousedown',function(e){e.preventDefault();add(a);});sug.appendChild(li);});
    sug.hidden=!m.length;inp.setAttribute('aria-expanded',m.length?'true':'false');}
  function mark(){var o=sug.querySelectorAll('li');o.forEach(function(l,i){l.setAttribute('aria-selected',i===act?'true':'false');});if(o[act])inp.setAttribute('aria-activedescendant',o[act].id);else inp.removeAttribute('aria-activedescendant');}
  inp.addEventListener('input',function(){if(/,$/.test(inp.value))add(inp.value);else list();});
  inp.addEventListener('keydown',function(e){var o=sug.querySelectorAll('li');
    if(e.key==='ArrowDown'&&o.length){e.preventDefault();act=(act+1)%o.length;mark();}
    else if(e.key==='ArrowUp'&&o.length){e.preventDefault();act=(act-1+o.length)%o.length;mark();}
    else if(e.key==='Enter'){e.preventDefault();add(act>=0&&o[act]?o[act].textContent:inp.value);}
    else if(e.key==='Escape'){sug.hidden=true;inp.setAttribute('aria-expanded','false');}
    else if(e.key==='Backspace'&&!inp.value&&tags.length){tags.pop();render();}});
  inp.addEventListener('blur',function(){setTimeout(function(){sug.hidden=true;inp.setAttribute('aria-expanded','false');},100);});
  tags=['Figma','CSS'];render();
})();`});

R({c:'forms', n:'Address Form with Country Select', d:'A clean, properly autocompleted shipping address form that adapts the postcode label to the chosen country.', l:'Medium', s:'.clj-addr', p:'center', tags:['address','shipping','autocomplete'],
h:`<form class="clj-addr">
  <h3>Shipping address</h3>
  <label class="full">Country<select data-country autocomplete="country"><option value="US">United States</option><option value="GB">United Kingdom</option><option value="CA">Canada</option><option value="AU">Australia</option><option value="PH">Philippines</option></select></label>
  <label class="full">Street address<input autocomplete="address-line1" required></label>
  <label class="full">Apartment, suite (optional)<input autocomplete="address-line2"></label>
  <label>City<input autocomplete="address-level2" required></label>
  <label><span data-region>State</span><input autocomplete="address-level1"></label>
  <label><span data-post>ZIP code</span><input autocomplete="postal-code" required></label>
  <button type="submit" class="full">Continue to payment</button>
</form>`,
css:`.clj-addr{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:min(560px,100%);box-sizing:border-box;padding:24px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font:13px Inter,system-ui,sans-serif;color:#92999F}
.clj-addr h3{grid-column:1/-1;margin:0 0 4px;color:#F5F5F0;font:700 20px "Space Grotesk",Inter,sans-serif}
.clj-addr label{display:grid;gap:6px}.clj-addr .full{grid-column:1/-1}
.clj-addr input,.clj-addr select{min-width:0;width:100%;box-sizing:border-box;padding:11px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:15px Inter,system-ui,sans-serif}
.clj-addr input:focus,.clj-addr select:focus{outline:2px solid #B9F36B;border-color:transparent}
.clj-addr button{margin-top:6px;padding:14px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 15px Inter,sans-serif;cursor:pointer}
@media (max-width:520px){.clj-addr{grid-template-columns:1fr}}`,
js:`(function(){
  var _f=document.querySelector('.clj-addr');if(_f)_f.addEventListener('submit',function(e){e.preventDefault();});
  var f=document.querySelector('.clj-addr');if(!f)return;var map={US:['State','ZIP code'],GB:['County','Postcode'],CA:['Province','Postal code'],AU:['State','Postcode'],PH:['Province','ZIP code']};
  f.querySelector('[data-country]').addEventListener('change',function(e){var m=map[e.target.value]||['Region','Postal code'];f.querySelector('[data-region]').textContent=m[0];f.querySelector('[data-post]').textContent=m[1];});
})();`});

R({c:'forms', n:'Segmented Budget Picker', d:'A form question with budget ranges as large selectable tiles (radio group) and a custom amount fallback.', l:'Easy', s:'.clj-budget', p:'center', tags:['budget','radio','tiles'],
h:`<fieldset class="clj-budget"><legend>What's your project budget?</legend>
  <label><input type="radio" name="clj-bud"><span>Under $1k</span></label>
  <label><input type="radio" name="clj-bud" checked><span>$1k – $5k</span></label>
  <label><input type="radio" name="clj-bud"><span>$5k – $15k</span></label>
  <label><input type="radio" name="clj-bud"><span>$15k+</span></label>
</fieldset>`,
css:`.clj-budget{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;width:min(440px,100%);box-sizing:border-box;margin:0;padding:0;border:0;font:15px Inter,system-ui,sans-serif}
.clj-budget legend{grid-column:1/-1;margin-bottom:12px;color:#F5F5F0;font:700 18px "Space Grotesk",Inter,sans-serif}
.clj-budget label{position:relative;cursor:pointer}
.clj-budget input{position:absolute;opacity:0}
.clj-budget span{display:block;padding:18px;border-radius:12px;border:1.5px solid #343A3F;background:#22272B;color:#F5F5F0;font-weight:600;text-align:center;transition:border-color .2s,background .2s}
.clj-budget label:hover span{border-color:#92999F}
.clj-budget input:checked+span{border-color:#B9F36B;background:rgba(185,243,107,.1);color:#B9F36B}
.clj-budget input:focus-visible+span{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clj-budget,.clj-budget *,.clj-budget::before,.clj-budget::after,.clj-budget *::before,.clj-budget *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

/* ---------- TOGGLES ---------- */
R({c:'toggles', n:'Lock Unlock Toggle', d:'A switch whose knob holds a padlock icon that opens and closes as it slides.', l:'Easy', s:'.clj-lock', p:'center', tags:['switch','lock','privacy'],
h:`<button type="button" class="clj-lock" role="switch" aria-checked="false" aria-label="Private profile"><span class="k" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path class="sh" d="M8 11V7a4 4 0 0 1 8 0v4"/></svg></span></button>`,
css:`.clj-lock{position:relative;width:76px;height:40px;border:0;border-radius:999px;background:#343A3F;cursor:pointer;transition:background .3s}
.clj-lock .k{position:absolute;left:4px;top:4px;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#F5F5F0;transition:transform .3s cubic-bezier(.3,1.4,.6,1)}
.clj-lock svg{width:16px;height:16px;fill:none;stroke:#151719;stroke-width:2.2;stroke-linecap:round}
.clj-lock .sh{transform-origin:16px 11px;transform:rotate(30deg) translate(2px,-2px);transition:transform .3s}
.clj-lock[aria-checked=true]{background:#B9F36B}
.clj-lock[aria-checked=true] .k{transform:translateX(36px)}
.clj-lock[aria-checked=true] .sh{transform:none}
.clj-lock:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.clj-lock,.clj-lock *,.clj-lock::before,.clj-lock::after,.clj-lock *::before,.clj-lock *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.clj-lock').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-checked',b.getAttribute('aria-checked')==='true'?'false':'true');});});})();`});

R({c:'toggles', n:'Mute Speaker Toggle', d:'A round toggle for sound that animates sound waves in and out.', l:'Easy', s:'.clj-mute', p:'center', tags:['sound','audio','icon toggle'],
h:`<button type="button" class="clj-mute" aria-pressed="true" aria-label="Sound"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="sp" d="M4 9h4l5-4v14l-5-4H4z"/><path class="w1" d="M16 9a4 4 0 0 1 0 6"/><path class="w2" d="M18.5 6.5a8 8 0 0 1 0 11"/><path class="x" d="M16 9l5 6M21 9l-5 6"/></svg></button>`,
css:`.clj-mute{display:grid;place-items:center;width:58px;height:58px;border:1px solid #343A3F;border-radius:50%;background:#22272B;color:#F5F5F0;cursor:pointer}
.clj-mute svg{width:26px;height:26px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.clj-mute .sp{fill:currentColor}
.clj-mute .w1,.clj-mute .w2,.clj-mute .x{transition:opacity .25s,transform .25s;transform-origin:12px 12px}
.clj-mute .x{opacity:0;stroke:#FF7777;transform:scale(.4)}
.clj-mute[aria-pressed=true]{color:#B9F36B;border-color:#B9F36B}
.clj-mute[aria-pressed=false] .w1,.clj-mute[aria-pressed=false] .w2{opacity:0;transform:scale(.6)}
.clj-mute[aria-pressed=false] .x{opacity:1;transform:none}
.clj-mute:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (prefers-reduced-motion:reduce){.clj-mute,.clj-mute *,.clj-mute::before,.clj-mute::after,.clj-mute *::before,.clj-mute *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.clj-mute').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');});});})();`});

R({c:'toggles', n:'Plan Feature Toggle Cards', d:'Add-on cards that act as toggles — each shows price and flips to "Added" with a check when switched on, updating a total.', l:'Medium', s:'.clj-addon', p:'center', tags:['add-ons','upsell','total'],
h:`<div class="clj-addon">
  <button type="button" aria-pressed="false" data-price="9"><b>Priority support</b><small>Replies within 2 hours</small><span>+$9/mo</span></button>
  <button type="button" aria-pressed="true" data-price="12"><b>Extra storage</b><small>100 GB more space</small><span>+$12/mo</span></button>
  <button type="button" aria-pressed="false" data-price="19"><b>Custom domain</b><small>Use your own URL</small><span>+$19/mo</span></button>
  <p>Add-ons total: <strong aria-live="polite">$12/mo</strong></p>
</div>`,
css:`.clj-addon{display:grid;gap:10px;width:min(420px,100%);box-sizing:border-box;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clj-addon button{position:relative;display:grid;grid-template-columns:1fr auto;gap:2px 10px;padding:16px 16px 16px 50px;border:1.5px solid #343A3F;border-radius:14px;background:#22272B;color:inherit;text-align:left;font:inherit;cursor:pointer;transition:border-color .2s,background .2s}
.clj-addon button::before{content:"";position:absolute;left:16px;top:50%;width:20px;height:20px;margin-top:-10px;border-radius:6px;border:2px solid #92999F;box-sizing:border-box;transition:all .2s}
.clj-addon b{font-weight:700}.clj-addon small{grid-column:1;color:#92999F}.clj-addon span{grid-row:1/3;grid-column:2;align-self:center;color:#92999F;font-weight:600}
.clj-addon button[aria-pressed=true]{border-color:#B9F36B;background:rgba(185,243,107,.07)}
.clj-addon button[aria-pressed=true]::before{content:"✓";display:grid;place-items:center;border-color:#B9F36B;background:#B9F36B;color:#151719;font:900 12px Inter,sans-serif}
.clj-addon button[aria-pressed=true] span{color:#B9F36B}
.clj-addon button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clj-addon p{margin:6px 0 0;text-align:right;color:#92999F}.clj-addon strong{color:#F5F5F0;font-size:18px}
@media (prefers-reduced-motion:reduce){.clj-addon,.clj-addon *,.clj-addon::before,.clj-addon::after,.clj-addon *::before,.clj-addon *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var w=document.querySelector('.clj-addon');if(!w)return;var bs=w.querySelectorAll('button'),out=w.querySelector('strong');
  function tot(){var t=0;bs.forEach(function(b){if(b.getAttribute('aria-pressed')==='true')t+=+b.getAttribute('data-price');});out.textContent='$'+t+'/mo';}
  bs.forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')==='true'?'false':'true');tot();});});tot();
})();`});

R({c:'toggles', n:'Rocker Switch', d:'A tactile, physical-looking rocker switch with ON/OFF labels and a 3D tilt.', l:'Medium', s:'.clj-rock', p:'center', tags:['rocker','3d','skeuomorphic'],
h:`<button type="button" class="clj-rock" role="switch" aria-checked="false" aria-label="Power"><span class="on">ON</span><span class="off">OFF</span></button>`,
css:`.clj-rock{display:grid;grid-template-columns:1fr 1fr;width:120px;height:56px;padding:0;border:4px solid #151719;border-radius:10px;background:#151719;cursor:pointer;perspective:300px;box-shadow:0 6px 0 #0c0d0e}
.clj-rock span{display:grid;place-items:center;font:800 13px "Space Grotesk",Inter,sans-serif;letter-spacing:.08em;transition:transform .2s,background .2s,color .2s}
.clj-rock .on{border-radius:6px 0 0 6px;background:#2B3136;color:#92999F;transform:rotateY(-18deg);transform-origin:right}
.clj-rock .off{border-radius:0 6px 6px 0;background:#343A3F;color:#F5F5F0;transform:rotateY(0)}
.clj-rock[aria-checked=true] .on{background:#B9F36B;color:#151719;transform:rotateY(0)}
.clj-rock[aria-checked=true] .off{background:#2B3136;color:#92999F;transform:rotateY(18deg);transform-origin:left}
.clj-rock:focus-visible{outline:2px solid #A78BFA;outline-offset:4px}
@media (prefers-reduced-motion:reduce){.clj-rock,.clj-rock *,.clj-rock::before,.clj-rock::after,.clj-rock *::before,.clj-rock *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.clj-rock').forEach(function(b){b.addEventListener('click',function(){b.setAttribute('aria-checked',b.getAttribute('aria-checked')==='true'?'false':'true');});});})();`});

/* ---------- SEARCH ---------- */
R({c:'search', n:'Search with Recent Searches', d:'A search field that shows recent searches (saved in localStorage) and lets you clear them.', l:'Medium', s:'.clj-recent', p:'center', tags:['recent','history','search'],
h:`<form class="clj-recent" role="search">
  <label class="sr" for="clj-rc-i">Search</label>
  <div class="f"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id="clj-rc-i" type="search" placeholder="Search components…" autocomplete="off"></div>
  <div class="pop" hidden><div class="hd"><span>Recent</span><button type="button" data-clear>Clear</button></div><ul></ul></div>
</form>`,
css:`.clj-recent{position:relative;width:min(440px,100%);box-sizing:border-box;font:14px Inter,system-ui,sans-serif}
.clj-recent .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clj-recent .f{display:flex;align-items:center;gap:10px;padding:0 14px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.clj-recent .f:focus-within{border-color:#B9F36B}
.clj-recent svg{width:18px;height:18px;fill:none;stroke:#92999F;stroke-width:2;stroke-linecap:round}
.clj-recent input{flex:1;padding:14px 0;border:0;background:none;color:#F5F5F0;font:inherit}.clj-recent input:focus{outline:none}
.clj-recent .pop{position:absolute;left:0;right:0;top:calc(100% + 6px);padding:8px;border-radius:12px;background:#2B3136;border:1px solid #343A3F;box-shadow:0 14px 30px rgba(0,0,0,.4);z-index:5}
.clj-recent .hd{display:flex;justify-content:space-between;padding:4px 8px 8px;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.clj-recent .hd button{border:0;background:none;color:#B9F36B;font:inherit;cursor:pointer}
.clj-recent ul{list-style:none;margin:0;padding:0}
.clj-recent li button{display:flex;align-items:center;gap:10px;width:100%;padding:9px 8px;border:0;border-radius:8px;background:none;color:#F5F5F0;font:inherit;text-align:left;cursor:pointer}
.clj-recent li button::before{content:"↺";color:#92999F}
.clj-recent li button:hover,.clj-recent li button:focus-visible{background:#343A3F;outline:none}
/* a11y: contrast and focus */.clj-recent :focus-visible{outline:2px solid #B9F36B;outline-offset:2px}`,
js:`(function(){
  var _f=document.querySelector('.clj-recent');if(_f)_f.addEventListener('submit',function(e){e.preventDefault();});
  var f=document.querySelector('.clj-recent');if(!f)return;var inp=f.querySelector('input'),pop=f.querySelector('.pop'),ul=f.querySelector('ul'),K='clj-recent-searches',list;
  function load(){try{list=JSON.parse(localStorage.getItem(K))||['pricing table','navbar','glass card'];}catch(e){list=['pricing table','navbar','glass card'];}}
  function save(){try{localStorage.setItem(K,JSON.stringify(list));}catch(e){}}
  function render(){ul.innerHTML='';list.forEach(function(q){var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=q;b.addEventListener('click',function(){inp.value=q;pop.hidden=true;});li.appendChild(b);ul.appendChild(li);});pop.hidden=!list.length;}
  load();
  inp.addEventListener('focus',render);
  f.addEventListener('submit',function(){var q=inp.value.trim();if(!q)return;list=[q].concat(list.filter(function(x){return x!==q;})).slice(0,5);save();pop.hidden=true;});
  f.querySelector('[data-clear]').addEventListener('click',function(){list=[];save();render();inp.focus();});
  document.addEventListener('click',function(e){if(!f.contains(e.target))pop.hidden=true;});
  f.addEventListener('keydown',function(e){if(e.key==='Escape')pop.hidden=true;});
})();`});

R({c:'search', n:'Faceted Search Sidebar', d:'A filter sidebar with checkbox facets and result counts, a "clear all" link and a live results count.', l:'Medium', s:'.clj-facet', p:'center', tags:['filters','facets','sidebar'],
h:`<aside class="clj-facet" aria-label="Filters">
  <div class="hd"><h3>Filters</h3><button type="button" data-reset>Clear all</button></div>
  <fieldset><legend>Category</legend>
    <label><input type="checkbox" data-n="42" checked> Buttons <span>42</span></label>
    <label><input type="checkbox" data-n="38"> Cards <span>38</span></label>
    <label><input type="checkbox" data-n="24"> Forms <span>24</span></label>
  </fieldset>
  <fieldset><legend>Difficulty</legend>
    <label><input type="checkbox" data-n="61"> Easy <span>61</span></label>
    <label><input type="checkbox" data-n="33"> Medium <span>33</span></label>
    <label><input type="checkbox" data-n="10"> Advanced <span>10</span></label>
  </fieldset>
  <p aria-live="polite"><strong>42</strong> results</p>
</aside>`,
css:`.clj-facet{width:min(260px,100%);box-sizing:border-box;padding:18px;border-radius:16px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clj-facet .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}
.clj-facet h3{margin:0;font:700 17px "Space Grotesk",Inter,sans-serif}
.clj-facet .hd button{border:0;background:none;color:#B9F36B;font:600 13px Inter,sans-serif;cursor:pointer}
.clj-facet fieldset{margin:0;padding:12px 0;border:0;border-top:1px solid #343A3F;display:grid;gap:8px}
.clj-facet legend{padding:12px 0 4px;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.clj-facet label{display:flex;align-items:center;gap:10px;cursor:pointer}
.clj-facet input{width:17px;height:17px;accent-color:#B9F36B}
.clj-facet label span{margin-left:auto;padding:1px 8px;border-radius:999px;background:#2B3136;color:#92999F;font-size:12px}
.clj-facet p{margin:8px 0 0;padding-top:12px;border-top:1px solid #343A3F;color:#92999F}.clj-facet p strong{color:#B9F36B}`,
js:`(function(){
  var a=document.querySelector('.clj-facet');if(!a)return;var bs=a.querySelectorAll('input'),o=a.querySelector('p strong');
  function upd(){var t=0,any=false;bs.forEach(function(b){if(b.checked){t+=+b.getAttribute('data-n');any=true;}});o.textContent=any?t:104;}
  bs.forEach(function(b){b.addEventListener('change',upd);});
  a.querySelector('[data-reset]').addEventListener('click',function(){bs.forEach(function(b){b.checked=false;});upd();});upd();
})();`});

R({c:'search', n:'Voice Search Field', d:'A search input with a microphone button that uses the Web Speech API when available, with a pulsing listening state.', l:'Advanced', s:'.clj-voice', p:'center', tags:['voice','speech','microphone'],
h:`<form class="clj-voice" role="search">
  <label class="sr" for="clj-v-i">Search</label>
  <input id="clj-v-i" type="search" placeholder="Search or speak…">
  <button type="button" data-mic aria-pressed="false" aria-label="Search by voice"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg></button>
  <p class="st" role="status" aria-live="polite"></p>
</form>`,
css:`.clj-voice{position:relative;display:flex;align-items:center;width:min(440px,100%);box-sizing:border-box;padding:6px 6px 6px 18px;border-radius:999px;background:#22272B;border:1px solid #343A3F;font:15px Inter,system-ui,sans-serif}
.clj-voice:focus-within{border-color:#B9F36B}
.clj-voice .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.clj-voice input{flex:1;border:0;background:none;color:#F5F5F0;font:inherit;padding:10px 0}.clj-voice input:focus{outline:none}
.clj-voice button{position:relative;display:grid;place-items:center;width:44px;height:44px;border:0;border-radius:50%;background:#2B3136;color:#F5F5F0;cursor:pointer}
.clj-voice svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round}
.clj-voice button[aria-pressed=true]{background:#B9F36B;color:#151719}
.clj-voice button[aria-pressed=true]::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid #B9F36B;animation:clj-mic 1.2s ease-out infinite}
.clj-voice button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clj-voice .st{position:absolute;left:18px;top:100%;margin:8px 0 0;color:#92999F;font-size:13px}
@keyframes clj-mic{to{transform:scale(1.4);opacity:0}}
@media (prefers-reduced-motion:reduce){.clj-voice button::after{animation:none}}`,
js:`(function(){
  var _f=document.querySelector('.clj-voice');if(_f)_f.addEventListener('submit',function(e){e.preventDefault();});
  var f=document.querySelector('.clj-voice');if(!f)return;var b=f.querySelector('[data-mic]'),inp=f.querySelector('input'),st=f.querySelector('.st'),SR=window.SpeechRecognition||window.webkitSpeechRecognition,rec;
  b.addEventListener('click',function(){
    if(!SR){st.textContent='Voice search is not supported in this browser.';return;}
    if(b.getAttribute('aria-pressed')==='true'){rec&&rec.stop();return;}
    rec=new SR();rec.lang='en-US';rec.interimResults=true;
    rec.onresult=function(e){inp.value=Array.prototype.map.call(e.results,function(r){return r[0].transcript;}).join('');};
    rec.onend=function(){b.setAttribute('aria-pressed','false');st.textContent='';};
    rec.onerror=function(){st.textContent='Microphone not available.';};
    try{rec.start();b.setAttribute('aria-pressed','true');st.textContent='Listening…';}catch(err){st.textContent='Microphone not available.';}
  });
})();`});

/* ---------- NAVIGATION ---------- */
R({c:'navigation', n:'Morphing Hamburger Fullscreen Nav', d:'A hamburger that morphs into an X and opens a full-screen overlay menu with staggered large links. Traps focus and closes on Escape.', l:'Advanced', s:'.clj-fsnav', p:'full', tags:['fullscreen','overlay','mobile'],
h:`<header class="clj-fsnav">
  <a href="#" class="logo">codely</a>
  <button type="button" class="burger" aria-expanded="false" aria-controls="clj-fs-menu" aria-label="Menu"><i></i><i></i><i></i></button>
  <nav id="clj-fs-menu" class="ov" aria-label="Main" hidden>
    <a href="#">Home</a><a href="#">Components</a><a href="#">Templates</a><a href="#">Pricing</a><a href="#">Contact</a>
  </nav>
</header>`,
css:`.clj-fsnav{position:relative;display:flex;justify-content:space-between;align-items:center;min-height:440px;align-content:start;padding:18px 24px;background:#151719;font-family:"Space Grotesk",Inter,sans-serif;overflow:hidden;flex-wrap:wrap;align-items:flex-start}
.clj-fsnav .logo{position:relative;z-index:3;color:#F5F5F0;font-weight:800;font-size:22px;text-decoration:none}
.clj-fsnav .burger{position:relative;z-index:3;width:46px;height:46px;border:0;border-radius:12px;background:#22272B;cursor:pointer}
.clj-fsnav .burger i{position:absolute;left:12px;width:22px;height:2px;border-radius:2px;background:#F5F5F0;transition:transform .35s,opacity .2s,top .35s}
.clj-fsnav .burger i:nth-child(1){top:16px}.clj-fsnav .burger i:nth-child(2){top:22px}.clj-fsnav .burger i:nth-child(3){top:28px}
.clj-fsnav .burger[aria-expanded=true] i:nth-child(1){top:22px;transform:rotate(45deg)}
.clj-fsnav .burger[aria-expanded=true] i:nth-child(2){opacity:0}
.clj-fsnav .burger[aria-expanded=true] i:nth-child(3){top:22px;transform:rotate(-45deg)}
.clj-fsnav .burger:focus-visible{outline:2px solid #B9F36B;outline-offset:2px}
.clj-fsnav .ov{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;justify-content:center;padding:80px 32px 30px;background:#B9F36B;clip-path:circle(0 at calc(100% - 47px) 41px);transition:clip-path .6s cubic-bezier(.7,0,.2,1)}
.clj-fsnav .ov[hidden]{display:flex;visibility:hidden}
.clj-fsnav.open .ov{clip-path:circle(150% at calc(100% - 47px) 41px);visibility:visible}
.clj-fsnav.open .burger{background:#151719}
.clj-fsnav .ov a{color:#151719;font-weight:800;font-size:clamp(30px,6vw,52px);line-height:1.2;text-decoration:none;opacity:0;transform:translateY(20px);transition:opacity .4s,transform .4s}
.clj-fsnav.open .ov a{opacity:1;transform:none}
.clj-fsnav.open .ov a:nth-child(1){transition-delay:.25s}.clj-fsnav.open .ov a:nth-child(2){transition-delay:.3s}.clj-fsnav.open .ov a:nth-child(3){transition-delay:.35s}.clj-fsnav.open .ov a:nth-child(4){transition-delay:.4s}.clj-fsnav.open .ov a:nth-child(5){transition-delay:.45s}
.clj-fsnav .ov a:hover,.clj-fsnav .ov a:focus-visible{color:#A78BFA;outline:none;text-decoration:underline}
@media (prefers-reduced-motion:reduce){.clj-fsnav .ov,.clj-fsnav .ov a,.clj-fsnav .burger i{transition:none}}`,
js:`(function(){
  var h=document.querySelector('.clj-fsnav');if(!h)return;var b=h.querySelector('.burger'),nav=h.querySelector('.ov'),links=nav.querySelectorAll('a');
  function set(o){h.classList.toggle('open',o);b.setAttribute('aria-expanded',o?'true':'false');if(o){nav.hidden=false;setTimeout(function(){links[0].focus();},300);}else{setTimeout(function(){if(!h.classList.contains('open'))nav.hidden=true;},600);b.focus();}}
  b.addEventListener('click',function(){set(!h.classList.contains('open'));});
  h.addEventListener('keydown',function(e){if(!h.classList.contains('open'))return;if(e.key==='Escape')set(false);
    if(e.key==='Tab'){var items=[b].concat(Array.prototype.slice.call(links)),i=items.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();items[items.length-1].focus();}else if(!e.shiftKey&&i===items.length-1){e.preventDefault();items[0].focus();}}});
})();`});

R({c:'navigation', n:'Navbar with Active Pill Indicator', d:'A top navbar where a soft pill slides behind the link you hover, then returns to the current page.', l:'Medium', s:'.clj-pillnav', p:'center', tags:['navbar','indicator','hover'],
h:`<nav class="clj-pillnav" aria-label="Main"><span class="pill" aria-hidden="true"></span><a href="#" aria-current="page">Overview</a><a href="#">Components</a><a href="#">Docs</a><a href="#">Changelog</a></nav>`,
css:`.clj-pillnav{position:relative;display:inline-flex;max-width:100%;overflow-x:auto;box-sizing:border-box;gap:2px;padding:6px;border-radius:999px;background:#22272B;border:1px solid #343A3F;font:600 14px Inter,system-ui,sans-serif}
.clj-pillnav .pill{position:absolute;top:6px;height:calc(100% - 12px);border-radius:999px;background:#343A3F;transition:left .3s cubic-bezier(.2,.8,.2,1),width .3s cubic-bezier(.2,.8,.2,1)}
.clj-pillnav a{position:relative;padding:9px 16px;border-radius:999px;color:#92999F;text-decoration:none;transition:color .2s}
.clj-pillnav a:hover,.clj-pillnav a:focus-visible{color:#F5F5F0;outline:none}
.clj-pillnav a[aria-current]{color:#B9F36B}
.clj-pillnav a:focus-visible{box-shadow:0 0 0 2px #A78BFA}
@media (prefers-reduced-motion:reduce){.clj-pillnav .pill{transition:none}}`,
js:`(function(){
  var n=document.querySelector('.clj-pillnav');if(!n)return;var p=n.querySelector('.pill'),links=n.querySelectorAll('a');
  function to(a){p.style.left=a.offsetLeft+'px';p.style.width=a.offsetWidth+'px';}
  function cur(){return n.querySelector('[aria-current]')||links[0];}
  links.forEach(function(a){a.addEventListener('mouseenter',function(){to(a);});a.addEventListener('focus',function(){to(a);});
    a.addEventListener('click',function(e){e.preventDefault();links.forEach(function(x){x.removeAttribute('aria-current');});a.setAttribute('aria-current','page');});});
  n.addEventListener('mouseleave',function(){to(cur());});
  to(cur());addEventListener('resize',function(){to(cur());});
})();`});

R({c:'navigation', n:'Table of Contents Progress Nav', d:'A floating "On this page" nav where a progress line fills as you read and the current section is highlighted.', l:'Advanced', s:'.clj-tocp', p:'full', tags:['toc','scrollspy','docs'],
h:`<div class="clj-tocp">
  <nav aria-label="On this page"><p>On this page</p><ol><li><a href="#clj-t1">Install</a></li><li><a href="#clj-t2">Configure</a></li><li><a href="#clj-t3">Customize</a></li><li><a href="#clj-t4">Deploy</a></li></ol><span class="trk" aria-hidden="true"><i></i></span></nav>
  <article>
    <section id="clj-t1"><h2>Install</h2><p>Copy the snippet into your page builder's custom code block. Nothing else to install.</p></section>
    <section id="clj-t2"><h2>Configure</h2><p>Every component exposes a few CSS variables at the top of its stylesheet so you can tweak colour, radius and spacing.</p></section>
    <section id="clj-t3"><h2>Customize</h2><p>Use the Brand Kit to swap the accent colour across every component at once, then export.</p></section>
    <section id="clj-t4"><h2>Deploy</h2><p>Publish your page. Components are plain HTML, CSS and JavaScript, so they work anywhere.</p></section>
  </article>
</div>`,
css:`.clj-tocp{display:grid;grid-template-columns:200px 1fr;gap:40px;max-width:900px;margin:0 auto;padding:30px 20px;font:15px/1.7 Inter,system-ui,sans-serif;color:#92999F}
.clj-tocp nav{position:sticky;top:20px;align-self:start;padding-left:16px}
.clj-tocp nav p{margin:0 0 8px;color:#F5F5F0;font-weight:700;font-size:13px;text-transform:uppercase;letter-spacing:.08em}
.clj-tocp ol{list-style:none;margin:0;padding:0;display:grid;gap:4px}
.clj-tocp nav a{color:#92999F;text-decoration:none;font-size:14px;transition:color .2s}
.clj-tocp nav a:hover,.clj-tocp nav a[aria-current]{color:#B9F36B}
.clj-tocp .trk{position:absolute;left:0;top:30px;bottom:0;width:2px;background:#343A3F;border-radius:2px}
.clj-tocp .trk i{display:block;height:0;background:#B9F36B;border-radius:2px}
.clj-tocp section{min-height:260px}
.clj-tocp h2{margin:0 0 8px;color:#F5F5F0;font:700 26px "Space Grotesk",Inter,sans-serif}
@media (max-width:640px){.clj-tocp{grid-template-columns:1fr}.clj-tocp nav{position:static}}
@media (prefers-reduced-motion:reduce){.clj-tocp,.clj-tocp *,.clj-tocp::before,.clj-tocp::after,.clj-tocp *::before,.clj-tocp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var w=document.querySelector('.clj-tocp');if(!w)return;var art=w.querySelector('article'),bar=w.querySelector('.trk i'),links=w.querySelectorAll('nav a');
  function upd(){var r=art.getBoundingClientRect(),vh=innerHeight,p=Math.max(0,Math.min(1,(vh*.3-r.top)/(r.height-vh*.4)));bar.style.height=(p*100)+'%';
    var cur=null;links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s&&s.getBoundingClientRect().top<vh*.4)cur=a;});
    links.forEach(function(a){if(a===cur)a.setAttribute('aria-current','true');else a.removeAttribute('aria-current');});}
  addEventListener('scroll',upd,{passive:true});upd();
})();`});

R({c:'navigation', n:'Split Navbar Centered Logo', d:'A balanced navbar with links on the left, logo in the centre and actions on the right — collapses neatly on mobile.', l:'Easy', s:'.clj-splitnav', p:'full', tags:['navbar','centered','logo'],
h:`<header class="clj-splitnav">
  <nav aria-label="Primary"><a href="#">Shop</a><a href="#">Journal</a><a href="#">About</a></nav>
  <a href="#" class="logo" aria-label="Codely home">CODELY</a>
  <div class="act"><a href="#">Sign in</a><a href="#" class="cta">Cart (2)</a></div>
</header>`,
css:`.clj-splitnav{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;padding:18px 28px;background:#151719;border-bottom:1px solid #343A3F;font:500 14px Inter,system-ui,sans-serif}
.clj-splitnav nav,.clj-splitnav .act{display:flex;gap:22px;align-items:center}.clj-splitnav .act{justify-content:flex-end}
.clj-splitnav a{color:#92999F;text-decoration:none;transition:color .2s}.clj-splitnav a:hover,.clj-splitnav a:focus-visible{color:#F5F5F0;outline:none;text-decoration:underline;text-underline-offset:5px}
.clj-splitnav .logo{color:#F5F5F0;font:800 22px "Space Grotesk",Inter,sans-serif;letter-spacing:.25em}
.clj-splitnav .cta{padding:9px 16px;border-radius:999px;background:#B9F36B;color:#151719;font-weight:700}.clj-splitnav .cta:hover{color:#151719}
@media (max-width:640px){.clj-splitnav{grid-template-columns:auto 1fr;gap:10px}.clj-splitnav nav{display:none}.clj-splitnav .logo{grid-column:1}}
@media (prefers-reduced-motion:reduce){.clj-splitnav,.clj-splitnav *,.clj-splitnav::before,.clj-splitnav::after,.clj-splitnav *::before,.clj-splitnav *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
/* a11y: contrast and focus */.clj-splitnav :focus-visible{outline:2px solid #B9F36B;outline-offset:2px}`,
js:``});

/* ---------- TABS ---------- */
R({c:'tabs', n:'Code Language Tabs', d:'Tabs for switching between code samples (HTML / React / Vue) with a copy button that copies the visible snippet.', l:'Medium', s:'.clj-ctabs', p:'center', tags:['code','tabs','docs'],
h:`<div class="clj-ctabs">
  <div class="bar"><div role="tablist" aria-label="Language"><button type="button" role="tab" aria-selected="true" aria-controls="clj-ct1" id="clj-ctb1">HTML</button><button type="button" role="tab" aria-selected="false" aria-controls="clj-ct2" id="clj-ctb2" tabindex="-1">React</button><button type="button" role="tab" aria-selected="false" aria-controls="clj-ct3" id="clj-ctb3" tabindex="-1">Vue</button></div><button type="button" class="cp">Copy</button></div>
  <pre role="tabpanel" id="clj-ct1" aria-labelledby="clj-ctb1">&lt;button class='btn'&gt;Click me&lt;/button&gt;</pre>
  <pre role="tabpanel" id="clj-ct2" aria-labelledby="clj-ctb2" hidden>&lt;Button variant="primary"&gt;Click me&lt;/Button&gt;</pre>
  <pre role="tabpanel" id="clj-ct3" aria-labelledby="clj-ctb3" hidden>&lt;CButton type="primary"&gt;Click me&lt;/CButton&gt;</pre>
</div>`,
css:`.clj-ctabs{width:min(520px,100%);box-sizing:border-box;border-radius:14px;overflow:hidden;background:#0f1113;border:1px solid #343A3F;font:13px Inter,system-ui,sans-serif}
.clj-ctabs .bar{display:flex;justify-content:space-between;align-items:center;padding:6px 8px;background:#22272B;border-bottom:1px solid #343A3F}
.clj-ctabs [role=tablist]{display:flex;gap:2px}
.clj-ctabs [role=tab]{padding:7px 12px;border:0;border-radius:8px;background:none;color:#92999F;font:600 13px Inter,sans-serif;cursor:pointer}
.clj-ctabs [role=tab][aria-selected=true]{background:#343A3F;color:#B9F36B}
.clj-ctabs button:focus-visible{outline:2px solid #A78BFA;outline-offset:1px}
.clj-ctabs .cp{padding:6px 12px;border:1px solid #343A3F;border-radius:8px;background:none;color:#F5F5F0;font:600 12px Inter,sans-serif;cursor:pointer}
.clj-ctabs pre{margin:0;padding:20px;color:#F5F5F0;font:14px/1.6 "JetBrains Mono",monospace;overflow:auto}`,
js:`(function(){
  var w=document.querySelector('.clj-ctabs');if(!w)return;var tabs=w.querySelectorAll('[role=tab]'),cp=w.querySelector('.cp');
  function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});t.focus();}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t);});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight')sel(tabs[(i+1)%tabs.length]);if(e.key==='ArrowLeft')sel(tabs[(i-1+tabs.length)%tabs.length]);});});
  cp.addEventListener('click',function(){var p=w.querySelector('pre:not([hidden])');function ok(){cp.textContent='Copied ✓';setTimeout(function(){cp.textContent='Copy';},1600);}
    if(navigator.clipboard)navigator.clipboard.writeText(p.textContent).then(ok,ok);else ok();});
})();`});

R({c:'tabs', n:'Icon Tabs with Animated Panel', d:'Big icon tabs on top, with the panel content sliding and fading in when switched.', l:'Medium', s:'.clj-itabs', p:'center', tags:['icons','tabs','animated'],
h:`<div class="clj-itabs">
  <div role="tablist" aria-label="Features">
    <button type="button" role="tab" id="clj-it1" aria-controls="clj-ip1" aria-selected="true"><span aria-hidden="true">⚡</span>Speed</button>
    <button type="button" role="tab" id="clj-it2" aria-controls="clj-ip2" aria-selected="false" tabindex="-1"><span aria-hidden="true">🎨</span>Design</button>
    <button type="button" role="tab" id="clj-it3" aria-controls="clj-ip3" aria-selected="false" tabindex="-1"><span aria-hidden="true">🔒</span>Security</button>
  </div>
  <div role="tabpanel" id="clj-ip1" aria-labelledby="clj-it1"><h3>Loads in a blink</h3><p>Zero dependencies and tiny CSS. Your pages stay fast on any connection.</p></div>
  <div role="tabpanel" id="clj-ip2" aria-labelledby="clj-it2" hidden><h3>Looks great by default</h3><p>A consistent dark theme with tasteful motion, ready to re-brand in one click.</p></div>
  <div role="tabpanel" id="clj-ip3" aria-labelledby="clj-it3" hidden><h3>Safe to paste</h3><p>No external scripts or trackers. Everything runs from your own page.</p></div>
</div>`,
css:`.clj-itabs{width:min(520px,100%);box-sizing:border-box;font:15px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clj-itabs [role=tablist]{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:16px}
.clj-itabs [role=tab]{display:grid;justify-items:center;gap:6px;padding:16px 8px;border:1.5px solid #343A3F;border-radius:14px;background:#22272B;color:#92999F;font:600 14px Inter,sans-serif;cursor:pointer;transition:border-color .2s,color .2s,transform .2s}
.clj-itabs [role=tab] span{font-size:24px}
.clj-itabs [role=tab][aria-selected=true]{border-color:#B9F36B;color:#F5F5F0;transform:translateY(-3px)}
.clj-itabs [role=tab]:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clj-itabs [role=tabpanel]{padding:22px;border-radius:14px;background:#22272B;animation:clj-ip .4s ease}
.clj-itabs h3{margin:0 0 6px;color:#F5F5F0;font:700 20px "Space Grotesk",Inter,sans-serif}.clj-itabs p{margin:0}
@keyframes clj-ip{from{opacity:0;transform:translateY(8px)}}
@media (prefers-reduced-motion:reduce){.clj-itabs [role=tabpanel]{animation:none}}`,
js:`(function(){
  var w=document.querySelector('.clj-itabs');if(!w)return;var tabs=w.querySelectorAll('[role=tab]');
  function sel(t){tabs.forEach(function(x){var on=x===t;x.setAttribute('aria-selected',on?'true':'false');x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});t.focus();}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){sel(t);});t.addEventListener('keydown',function(e){if(e.key==='ArrowRight')sel(tabs[(i+1)%tabs.length]);if(e.key==='ArrowLeft')sel(tabs[(i-1+tabs.length)%tabs.length]);if(e.key==='Home')sel(tabs[0]);if(e.key==='End')sel(tabs[tabs.length-1]);});});
})();`});

/* ---------- PAGINATION ---------- */
R({c:'pagination', n:'Jump to Page Pagination', d:'Compact prev/next pagination with a "Page [ 3 ] of 24" input to jump directly to any page.', l:'Easy', s:'.clj-jump', p:'center', tags:['pagination','input','jump'],
h:`<nav class="clj-jump" aria-label="Pagination">
  <button type="button" data-d="-1" aria-label="Previous page">‹</button>
  <label>Page <input type="number" min="1" max="24" value="3" aria-label="Current page"> of 24</label>
  <button type="button" data-d="1" aria-label="Next page">›</button>
</nav>`,
css:`.clj-jump{display:inline-flex;align-items:center;gap:10px;padding:6px;border-radius:12px;background:#22272B;border:1px solid #343A3F;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clj-jump button{width:38px;height:38px;border:0;border-radius:9px;background:#2B3136;color:#F5F5F0;font-size:20px;cursor:pointer}
.clj-jump button:hover:not(:disabled){background:#B9F36B;color:#151719}.clj-jump button:disabled{opacity:.35;cursor:not-allowed}
.clj-jump button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clj-jump input{width:52px;padding:8px;border:1px solid #343A3F;border-radius:8px;background:#151719;color:#F5F5F0;font:600 14px Inter,sans-serif;text-align:center;-moz-appearance:textfield}
.clj-jump input::-webkit-inner-spin-button{-webkit-appearance:none}
.clj-jump input:focus{outline:2px solid #B9F36B;border-color:transparent}`,
js:`(function(){
  var n=document.querySelector('.clj-jump');if(!n)return;var inp=n.querySelector('input'),max=+inp.max,bs=n.querySelectorAll('button');
  function set(v){v=Math.max(1,Math.min(max,v|0||1));inp.value=v;bs[0].disabled=v===1;bs[1].disabled=v===max;}
  bs.forEach(function(b){b.addEventListener('click',function(){set(+inp.value+ +b.getAttribute('data-d'));});});
  inp.addEventListener('change',function(){set(+inp.value);});set(+inp.value);
})();`});

R({c:'pagination', n:'Progress Bar Pagination', d:'A "Showing 24 of 120" summary with a thin progress bar and a Load more button — friendlier than page numbers for feeds.', l:'Easy', s:'.clj-pbp', p:'center', tags:['load more','progress','feed'],
h:`<div class="clj-pbp"><p aria-live="polite">Showing <b>24</b> of 120 components</p><div class="bar" aria-hidden="true"><i></i></div><button type="button">Load more</button></div>`,
css:`.clj-pbp{display:grid;justify-items:center;gap:12px;width:min(300px,100%);font:14px Inter,system-ui,sans-serif;color:#92999F}
.clj-pbp p{margin:0}.clj-pbp b{color:#F5F5F0}
.clj-pbp .bar{width:100%;height:4px;border-radius:4px;background:#343A3F;overflow:hidden}
.clj-pbp .bar i{display:block;height:100%;width:20%;background:#B9F36B;transition:width .4s}
.clj-pbp button{padding:11px 22px;border:1px solid #343A3F;border-radius:999px;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clj-pbp button:hover{border-color:#B9F36B}.clj-pbp button:disabled{opacity:.4;cursor:default}
.clj-pbp button:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.clj-pbp,.clj-pbp *,.clj-pbp::before,.clj-pbp::after,.clj-pbp *::before,.clj-pbp *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var w=document.querySelector('.clj-pbp');if(!w)return;var n=24,T=120,b=w.querySelector('button'),o=w.querySelector('b'),bar=w.querySelector('.bar i');
  b.addEventListener('click',function(){n=Math.min(T,n+24);o.textContent=n;bar.style.width=(n/T*100)+'%';if(n>=T){b.disabled=true;b.textContent='All loaded';}});
})();`});

/* ---------- TOOLTIPS ---------- */
R({c:'tooltips', n:'Keyboard Shortcut Tooltip', d:'Icon buttons with tooltips that show the action name plus a styled keyboard shortcut (kbd).', l:'Easy', s:'.clj-kbdtip', p:'center', tags:['shortcut','kbd','toolbar'],
h:`<div class="clj-kbdtip" role="toolbar" aria-label="Formatting">
  <button type="button" aria-describedby="clj-kt1"><b>B</b><span role="tooltip" id="clj-kt1">Bold <kbd>Ctrl</kbd><kbd>B</kbd></span></button>
  <button type="button" aria-describedby="clj-kt2"><i>I</i><span role="tooltip" id="clj-kt2">Italic <kbd>Ctrl</kbd><kbd>I</kbd></span></button>
  <button type="button" aria-describedby="clj-kt3"><u>U</u><span role="tooltip" id="clj-kt3">Underline <kbd>Ctrl</kbd><kbd>U</kbd></span></button>
</div>`,
css:`.clj-kbdtip{display:inline-flex;gap:4px;padding:5px;margin-top:50px;border-radius:12px;background:#22272B;border:1px solid #343A3F}
.clj-kbdtip button{position:relative;width:40px;height:40px;border:0;border-radius:8px;background:none;color:#F5F5F0;font:17px Georgia,serif;cursor:pointer}
.clj-kbdtip button:hover,.clj-kbdtip button:focus-visible{background:#343A3F;outline:none}
.clj-kbdtip [role=tooltip]{position:absolute;left:50%;bottom:calc(100% + 10px);display:flex;align-items:center;gap:4px;padding:6px 9px;border-radius:8px;background:#F5F5F0;color:#151719;font:600 12px Inter,sans-serif;white-space:nowrap;transform:translate(-50%,4px);opacity:0;pointer-events:none;transition:opacity .15s,transform .15s}
.clj-kbdtip [role=tooltip]::after{content:"";position:absolute;left:50%;top:100%;margin-left:-5px;border:5px solid transparent;border-top-color:#F5F5F0}
.clj-kbdtip kbd{padding:1px 5px;border-radius:4px;background:#151719;color:#B9F36B;font:600 11px "JetBrains Mono",monospace}
.clj-kbdtip button:hover [role=tooltip],.clj-kbdtip button:focus-visible [role=tooltip]{opacity:1;transform:translate(-50%,0)}
@media (prefers-reduced-motion:reduce){.clj-kbdtip,.clj-kbdtip *,.clj-kbdtip::before,.clj-kbdtip::after,.clj-kbdtip *::before,.clj-kbdtip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

R({c:'tooltips', n:'Rich Profile Hover Card', d:'Hover or focus a @mention to reveal a rich profile card with avatar, bio, stats and a follow button.', l:'Medium', s:'.clj-hcard', p:'center', tags:['mention','profile','popover'],
h:`<p class="clj-hcard">Designed by <span class="wrap"><a href="#" aria-describedby="clj-hc">@mara.designs</a><span class="card" id="clj-hc" role="tooltip"><span class="av" aria-hidden="true">MR</span><strong>Mara Reyes</strong><small>Product designer · Manila</small><em>Building calm interfaces for busy teams.</em><span class="st"><b>128</b> components · <b>4.2k</b> followers</span></span></span> for the community.</p>`,
css:`.clj-hcard{margin:120px 0 0;font:16px Inter,system-ui,sans-serif;color:#92999F}
.clj-hcard .wrap{position:relative}
.clj-hcard a{color:#B9F36B;font-weight:600;text-decoration:none}.clj-hcard a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px;border-radius:4px}
.clj-hcard .card{position:absolute;left:50%;bottom:calc(100% + 10px);display:grid;gap:4px;width:250px;padding:16px;border-radius:14px;background:#2B3136;border:1px solid #343A3F;box-shadow:0 18px 40px rgba(0,0,0,.5);transform:translate(-50%,6px);opacity:0;visibility:hidden;transition:opacity .2s,transform .2s,visibility .2s;z-index:5}
.clj-hcard .wrap:hover .card,.clj-hcard a:focus-visible+.card{opacity:1;visibility:visible;transform:translate(-50%,0)}
.clj-hcard .av{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#B9F36B,#A78BFA);color:#151719;font-weight:800;margin-bottom:4px}
.clj-hcard strong{color:#F5F5F0}.clj-hcard small{font-size:12px}.clj-hcard em{font-style:normal;color:#F5F5F0;font-size:13px;margin:4px 0}
.clj-hcard .st{font-size:12px}.clj-hcard .st b{color:#F5F5F0}
@media (prefers-reduced-motion:reduce){.clj-hcard,.clj-hcard *,.clj-hcard::before,.clj-hcard::after,.clj-hcard *::before,.clj-hcard *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

R({c:'tooltips', n:'Onboarding Hint Beacon', d:'A pulsing beacon dot that opens a small hint popover with "Got it" — for pointing out new features.', l:'Easy', s:'.clj-beacon', p:'center', tags:['beacon','hint','new feature'],
h:`<div class="clj-beacon">
  <button type="button" class="tool">Export</button>
  <button type="button" class="dot" aria-expanded="false" aria-controls="clj-bc" aria-label="What's new: export"><i></i></button>
  <div class="pop" id="clj-bc" role="dialog" aria-label="New feature" hidden><strong>New: export to React</strong><p>Turn any component into a React file in one click.</p><button type="button" data-ok>Got it</button></div>
</div>`,
css:`.clj-beacon{position:relative;display:inline-block;margin-bottom:140px;font:14px Inter,system-ui,sans-serif}
.clj-beacon .tool{padding:11px 20px;border:1px solid #343A3F;border-radius:10px;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif}
.clj-beacon .dot{position:absolute;right:-8px;top:-8px;width:20px;height:20px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer}
.clj-beacon .dot i{position:absolute;inset:4px;border-radius:50%;background:#B9F36B}
.clj-beacon .dot::before{content:"";position:absolute;inset:0;border-radius:50%;background:#B9F36B;animation:clj-bc 1.6s ease-out infinite}
.clj-beacon .dot:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}
.clj-beacon .pop{position:absolute;left:0;top:calc(100% + 12px);width:240px;padding:14px;border-radius:12px;background:#B9F36B;color:#151719;box-shadow:0 14px 30px rgba(0,0,0,.4);z-index:5}
.clj-beacon .pop::before{content:"";position:absolute;left:24px;bottom:100%;border:7px solid transparent;border-bottom-color:#B9F36B}
.clj-beacon .pop p{margin:4px 0 10px;font-size:13px}
.clj-beacon .pop button{padding:7px 14px;border:0;border-radius:8px;background:#151719;color:#F5F5F0;font:600 13px Inter,sans-serif;cursor:pointer}
@keyframes clj-bc{to{transform:scale(2.4);opacity:0}}
@media (prefers-reduced-motion:reduce){.clj-beacon .dot::before{animation:none;opacity:.3}}`,
js:`(function(){
  var w=document.querySelector('.clj-beacon');if(!w)return;var d=w.querySelector('.dot'),p=w.querySelector('.pop');
  function set(o){p.hidden=!o;d.setAttribute('aria-expanded',o?'true':'false');if(o)p.querySelector('[data-ok]').focus();}
  d.addEventListener('click',function(){set(p.hidden);});
  p.querySelector('[data-ok]').addEventListener('click',function(){set(false);d.style.display='none';w.querySelector('.tool').focus();});
  w.addEventListener('keydown',function(e){if(e.key==='Escape'&&!p.hidden){set(false);d.focus();}});
})();`});

/* ---------- ALERTS ---------- */
R({c:'alerts', n:'Progress Toast with Undo', d:'A toast with a countdown bar showing how long you have to undo an action. Pauses on hover.', l:'Medium', s:'.clj-ptoast', p:'center', tags:['toast','undo','countdown'],
h:`<div class="clj-ptoast-demo"><button type="button" data-archive>Archive 3 emails</button><div class="clj-ptoast" role="status" aria-live="polite" hidden><span class="msg">3 emails archived</span><button type="button" data-undo>Undo</button><i class="bar" aria-hidden="true"></i></div></div>`,
css:`.clj-ptoast-demo{display:grid;justify-items:center;gap:20px;min-height:140px;font:14px Inter,system-ui,sans-serif}
.clj-ptoast-demo>button{padding:11px 20px;border:1px solid #343A3F;border-radius:10px;background:#22272B;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clj-ptoast[hidden]{display:none}.clj-ptoast{position:relative;display:flex;align-items:center;gap:20px;padding:14px 18px;border-radius:12px;background:#F5F5F0;color:#151719;box-shadow:0 14px 30px rgba(0,0,0,.4);overflow:hidden;animation:clj-pt-in .3s ease}
.clj-ptoast button{border:0;background:none;color:#6d54b8;font:800 14px Inter,sans-serif;cursor:pointer;text-transform:uppercase;letter-spacing:.04em}
.clj-ptoast button:focus-visible{outline:2px solid #6d54b8;outline-offset:2px;border-radius:4px}
.clj-ptoast .bar{position:absolute;left:0;bottom:0;height:3px;width:100%;background:#A78BFA;transform-origin:left}
.clj-ptoast.run .bar{animation:clj-pt-bar 5s linear forwards}
.clj-ptoast:hover .bar{animation-play-state:paused}
@keyframes clj-pt-bar{to{transform:scaleX(0)}}
@keyframes clj-pt-in{from{transform:translateY(14px);opacity:0}}
@media (prefers-reduced-motion:reduce){.clj-ptoast{animation:none}}`,
js:`(function(){
  var w=document.querySelector('.clj-ptoast-demo');if(!w)return;var t=w.querySelector('.clj-ptoast'),bar=t.querySelector('.bar'),msg=t.querySelector('.msg');
  function show(m){msg.textContent=m;t.hidden=false;t.classList.remove('run');void t.offsetWidth;t.classList.add('run');}
  w.querySelector('[data-archive]').addEventListener('click',function(){show('3 emails archived');});
  w.querySelector('[data-undo]').addEventListener('click',function(){show('Restored 3 emails');t.classList.remove('run');setTimeout(function(){t.hidden=true;},1500);});
  bar.addEventListener('animationend',function(){t.hidden=true;});
})();`});

R({c:'alerts', n:'Inline Banner with Steps', d:'An info banner that walks the user through a short fix with numbered steps and a primary action.', l:'Easy', s:'.clj-stepban', p:'center', tags:['banner','steps','info'],
h:`<div class="clj-stepban" role="region" aria-labelledby="clj-sb-h">
  <span class="ic" aria-hidden="true">i</span>
  <div><h4 id="clj-sb-h">Connect your domain in 3 steps</h4><ol><li>Copy the CNAME record below</li><li>Add it in your domain provider's DNS settings</li><li>Come back and click Verify</li></ol><code>cname.codely.app</code></div>
  <button type="button">Verify domain</button>
</div>`,
css:`.clj-stepban{display:grid;grid-template-columns:auto 1fr auto;gap:16px;align-items:start;width:min(640px,100%);box-sizing:border-box;padding:18px;border-radius:14px;background:rgba(167,139,250,.08);border:1px solid rgba(167,139,250,.4);font:14px/1.6 Inter,system-ui,sans-serif;color:#92999F}
.clj-stepban .ic{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#A78BFA;color:#151719;font:800 15px Georgia,serif}
.clj-stepban h4{margin:0 0 6px;color:#F5F5F0;font:700 16px "Space Grotesk",Inter,sans-serif}
.clj-stepban ol{margin:0 0 10px;padding-left:18px}
.clj-stepban code{display:inline-block;padding:4px 10px;border-radius:6px;background:#151719;color:#B9F36B;font:13px "JetBrains Mono",monospace}
.clj-stepban button{padding:10px 16px;border:0;border-radius:10px;background:#A78BFA;color:#151719;font:700 13px Inter,sans-serif;cursor:pointer;white-space:nowrap}
.clj-stepban button:focus-visible{outline:2px solid #F5F5F0;outline-offset:2px}
@media (max-width:560px){.clj-stepban{grid-template-columns:auto 1fr}.clj-stepban button{grid-column:2;justify-self:start}}`,
js:``});

R({c:'alerts', n:'Network Status Toast', d:'A small toast that appears when the browser goes offline and turns green "Back online" when the connection returns.', l:'Easy', s:'.clj-net', p:'center', tags:['offline','online','network'],
h:`<div class="clj-net" role="status" aria-live="polite"><span class="dot" aria-hidden="true"></span><span class="t">You're online</span><button type="button" data-sim>Simulate</button></div>`,
css:`.clj-net{display:inline-flex;align-items:center;gap:10px;padding:12px 16px;border-radius:999px;background:#22272B;border:1px solid #343A3F;font:600 14px Inter,system-ui,sans-serif;color:#F5F5F0;transition:background .3s,border-color .3s}
.clj-net .dot{width:10px;height:10px;border-radius:50%;background:#B9F36B;box-shadow:0 0 0 4px rgba(185,243,107,.2)}
.clj-net.off{background:rgba(255,119,119,.1);border-color:#FF7777}.clj-net.off .dot{background:#FF7777;box-shadow:0 0 0 4px rgba(255,119,119,.2)}
.clj-net button{margin-left:6px;padding:5px 10px;border:1px solid #343A3F;border-radius:999px;background:none;color:#92999F;font:500 12px Inter,sans-serif;cursor:pointer}
@media (prefers-reduced-motion:reduce){.clj-net,.clj-net *,.clj-net::before,.clj-net::after,.clj-net *::before,.clj-net *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var w=document.querySelector('.clj-net');if(!w)return;var t=w.querySelector('.t'),sim=false;
  function set(on){w.classList.toggle('off',!on);t.textContent=on?'Back online':'You\\'re offline. Changes will sync later.';}
  addEventListener('offline',function(){set(false);});addEventListener('online',function(){set(true);});
  w.querySelector('[data-sim]').addEventListener('click',function(){sim=!sim;set(!sim);});
})();`});

/* ---------- MODALS ---------- */
R({c:'modals', n:'Share Dialog with QR Code', d:'A native <dialog> share sheet with a copyable link, social buttons and a decorative QR-style code.', l:'Medium', s:'.clj-share', p:'center', tags:['share','dialog','link'],
h:`<button type="button" class="clj-share-open">Share page</button>
<dialog class="clj-share" aria-labelledby="clj-sh-h">
  <div class="hd"><h3 id="clj-sh-h">Share this page</h3><button type="button" data-close aria-label="Close">×</button></div>
  <div class="qr" aria-hidden="true"></div>
  <label for="clj-sh-l">Page link</label>
  <div class="row"><input id="clj-sh-l" readonly value="https://codely.app/c/neon-button"><button type="button" data-copy>Copy</button></div>
  <div class="soc"><a href="#">X</a><a href="#">LinkedIn</a><a href="#">Email</a></div>
</dialog>`,
css:`.clj-share-open{padding:12px 22px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:700 15px Inter,system-ui,sans-serif;cursor:pointer}
.clj-share{width:min(380px,92vw);box-sizing:border-box;padding:22px;border:1px solid #343A3F;border-radius:18px;background:#22272B;color:#F5F5F0;font:14px Inter,system-ui,sans-serif}
.clj-share::backdrop{background:rgba(10,12,13,.7);backdrop-filter:blur(4px)}
.clj-share .hd{display:flex;justify-content:space-between;align-items:center}
.clj-share h3{margin:0;font:700 19px "Space Grotesk",Inter,sans-serif}
.clj-share [data-close]{width:34px;height:34px;border:0;border-radius:50%;background:#2B3136;color:#F5F5F0;font-size:20px;cursor:pointer}
.clj-share .qr{width:140px;height:140px;margin:18px auto;border-radius:12px;background:#F5F5F0;background-image:linear-gradient(90deg,#151719 50%,transparent 50%),linear-gradient(#151719 50%,transparent 50%);background-size:14px 14px,22px 22px;box-shadow:inset 0 0 0 10px #F5F5F0}
.clj-share label{display:block;margin-bottom:6px;color:#92999F;font-size:12px}
.clj-share .row{display:flex;gap:6px}
.clj-share input{flex:1;min-width:0;padding:10px;border-radius:10px;border:1px solid #343A3F;background:#151719;color:#F5F5F0;font:13px "JetBrains Mono",monospace}
.clj-share .row button{padding:0 14px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;cursor:pointer}
.clj-share .soc{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:14px}
.clj-share .soc a{padding:10px;border-radius:10px;background:#2B3136;color:#F5F5F0;text-align:center;text-decoration:none;font-weight:600}
.clj-share .soc a:hover{background:#343A3F}
.clj-share button:focus-visible,.clj-share a:focus-visible{outline:2px solid #A78BFA;outline-offset:2px}`,
js:`(function(){
  var o=document.querySelector('.clj-share-open'),d=document.querySelector('.clj-share');if(!o||!d||!d.showModal)return;
  o.addEventListener('click',function(){d.showModal();});
  d.querySelector('[data-close]').addEventListener('click',function(){d.close();});
  d.addEventListener('click',function(e){if(e.target===d)d.close();});
  var c=d.querySelector('[data-copy]');c.addEventListener('click',function(){var v=d.querySelector('input').value;function ok(){c.textContent='Copied';setTimeout(function(){c.textContent='Copy';},1500);}
    if(navigator.clipboard)navigator.clipboard.writeText(v).then(ok,ok);else ok();});
})();`});

R({c:'modals', n:'Image Crop Modal', d:'A modal with a draggable, zoomable crop circle preview for profile pictures, built on a native <dialog>.', l:'Advanced', s:'.clj-crop', p:'center', tags:['crop','avatar','dialog'],
h:`<button type="button" class="clj-crop-open">Edit profile photo</button>
<dialog class="clj-crop" aria-labelledby="clj-cr-h">
  <h3 id="clj-cr-h">Adjust your photo</h3>
  <div class="stage" tabindex="0" aria-label="Photo position. Drag or use arrow keys to move."><img src="{{IMG}}" alt="" draggable="false"><span class="ring" aria-hidden="true"></span></div>
  <label>Zoom <input type="range" min="1" max="3" step="0.01" value="1.2"></label>
  <div class="ft"><button type="button" data-close>Cancel</button><button type="button" data-close class="pri">Save photo</button></div>
</dialog>`,
css:`.clj-crop-open{padding:12px 22px;border:1px solid #343A3F;border-radius:10px;background:#22272B;color:#F5F5F0;font:600 15px Inter,system-ui,sans-serif;cursor:pointer}
.clj-crop{width:min(380px,92vw);box-sizing:border-box;padding:22px;border:1px solid #343A3F;border-radius:18px;background:#22272B;color:#F5F5F0;font:14px Inter,system-ui,sans-serif}
.clj-crop::backdrop{background:rgba(10,12,13,.75)}
.clj-crop h3{margin:0 0 14px;font:700 19px "Space Grotesk",Inter,sans-serif}
.clj-crop .stage{position:relative;height:260px;overflow:hidden;border-radius:12px;background:#151719;cursor:grab;touch-action:none}
.clj-crop .stage:focus-visible{outline:2px solid #B9F36B}
.clj-crop img{position:absolute;left:50%;top:50%;width:100%;height:100%;object-fit:cover;user-select:none}
.clj-crop .ring{position:absolute;left:50%;top:50%;width:200px;height:200px;margin:-100px 0 0 -100px;border-radius:50%;box-shadow:0 0 0 999px rgba(21,23,25,.65);border:2px solid #B9F36B;pointer-events:none}
.clj-crop label{display:flex;align-items:center;gap:12px;margin:16px 0;color:#92999F}
.clj-crop input{flex:1;accent-color:#B9F36B}
.clj-crop .ft{display:flex;justify-content:flex-end;gap:8px}
.clj-crop .ft button{padding:10px 18px;border:1px solid #343A3F;border-radius:10px;background:none;color:#F5F5F0;font:600 14px Inter,sans-serif;cursor:pointer}
.clj-crop .ft .pri{border:0;background:#B9F36B;color:#151719}`,
js:`(function(){
  var o=document.querySelector('.clj-crop-open'),d=document.querySelector('.clj-crop');if(!o||!d||!d.showModal)return;
  var st=d.querySelector('.stage'),img=d.querySelector('img'),z=d.querySelector('input'),x=0,y=0,drag=null;
  function draw(){img.style.transform='translate(calc(-50% + '+x+'px),calc(-50% + '+y+'px)) scale('+z.value+')';}
  st.addEventListener('pointerdown',function(e){drag={sx:e.clientX-x,sy:e.clientY-y};st.setPointerCapture(e.pointerId);});
  st.addEventListener('pointermove',function(e){if(!drag)return;x=e.clientX-drag.sx;y=e.clientY-drag.sy;draw();});
  st.addEventListener('pointerup',function(){drag=null;});
  st.addEventListener('keydown',function(e){var m={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(m){e.preventDefault();x+=m[0];y+=m[1];draw();}});
  z.addEventListener('input',draw);
  o.addEventListener('click',function(){d.showModal();draw();});
  d.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',function(){d.close();});});
})();`});

R({c:'modals', n:'Keyboard Shortcuts Sheet', d:'A help dialog listing keyboard shortcuts in groups, opened with the "?" key or a button.', l:'Medium', s:'.clj-keys', p:'center', tags:['shortcuts','help','dialog'],
h:`<button type="button" class="clj-keys-open">Keyboard shortcuts <kbd>?</kbd></button>
<dialog class="clj-keys" aria-labelledby="clj-ks-h">
  <div class="hd"><h3 id="clj-ks-h">Keyboard shortcuts</h3><button type="button" data-close aria-label="Close">×</button></div>
  <div class="cols">
    <section><h4>General</h4><dl><div><dt>Search</dt><dd><kbd>/</kbd></dd></div><div><dt>Command menu</dt><dd><kbd>Ctrl</kbd><kbd>K</kbd></dd></div><div><dt>Show shortcuts</dt><dd><kbd>?</kbd></dd></div></dl></section>
    <section><h4>Editor</h4><dl><div><dt>Copy code</dt><dd><kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>C</kbd></dd></div><div><dt>Toggle preview</dt><dd><kbd>P</kbd></dd></div><div><dt>Save to favorites</dt><dd><kbd>F</kbd></dd></div></dl></section>
  </div>
</dialog>`,
css:`.clj-keys-open{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border:1px solid #343A3F;border-radius:10px;background:#22272B;color:#F5F5F0;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}
.clj-keys-open kbd,.clj-keys kbd{display:inline-block;min-width:22px;padding:2px 6px;border-radius:6px;border:1px solid #343A3F;border-bottom-width:3px;background:#2B3136;color:#F5F5F0;font:600 12px "JetBrains Mono",monospace;text-align:center;box-sizing:border-box}
.clj-keys{width:min(560px,92vw);box-sizing:border-box;padding:22px;border:1px solid #343A3F;border-radius:18px;background:#22272B;color:#F5F5F0;font:14px Inter,system-ui,sans-serif}
.clj-keys::backdrop{background:rgba(10,12,13,.7)}
.clj-keys .hd{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
.clj-keys h3{margin:0;font:700 19px "Space Grotesk",Inter,sans-serif}
.clj-keys [data-close]{width:34px;height:34px;border:0;border-radius:50%;background:#2B3136;color:#F5F5F0;font-size:20px;cursor:pointer}
.clj-keys .cols{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.clj-keys h4{margin:0 0 8px;color:#B9F36B;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.clj-keys dl{margin:0;display:grid;gap:8px}.clj-keys dl div{display:flex;justify-content:space-between;align-items:center;gap:10px}
.clj-keys dt{color:#92999F}.clj-keys dd{margin:0;display:flex;gap:4px}
@media (max-width:520px){.clj-keys .cols{grid-template-columns:1fr}}`,
js:`(function(){
  var o=document.querySelector('.clj-keys-open'),d=document.querySelector('.clj-keys');if(!o||!d||!d.showModal)return;
  o.addEventListener('click',function(){d.showModal();});
  d.querySelector('[data-close]').addEventListener('click',function(){d.close();});
  document.addEventListener('keydown',function(e){var t=e.target.tagName;if(e.key==='?'&&!/INPUT|TEXTAREA|SELECT/.test(t)&&!d.open){e.preventDefault();d.showModal();}});
})();`});

/* ---------- BADGES ---------- */
R({c:'badges', n:'Animated Status Pills', d:'Status pills for Live, Syncing, Paused and Failed — each with its own tiny animated indicator.', l:'Easy', s:'.clj-stpills', p:'center', tags:['status','pill','indicator'],
h:`<div class="clj-stpills"><span class="live"><i></i>Live</span><span class="sync"><i></i>Syncing</span><span class="pause"><i></i>Paused</span><span class="fail"><i></i>Failed</span></div>`,
css:`.clj-stpills{display:flex;flex-wrap:wrap;gap:10px;font:600 13px Inter,system-ui,sans-serif}
.clj-stpills span{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border-radius:999px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0}
.clj-stpills i{position:relative;width:8px;height:8px;border-radius:50%}
.clj-stpills .live i{background:#B9F36B}.clj-stpills .live i::after{content:"";position:absolute;inset:0;border-radius:50%;background:#B9F36B;animation:clj-lp 1.4s ease-out infinite}
.clj-stpills .sync i{width:10px;height:10px;border:2px solid #A78BFA;border-right-color:transparent;box-sizing:border-box;animation:clj-sp .8s linear infinite}
.clj-stpills .pause i{width:8px;border-radius:1px;background:linear-gradient(90deg,#F5C76B 0 3px,transparent 3px 5px,#F5C76B 5px)}
.clj-stpills .fail i{background:#FF7777;animation:clj-fb 1s steps(2) infinite}
@keyframes clj-lp{to{transform:scale(2.6);opacity:0}}@keyframes clj-sp{to{transform:rotate(360deg)}}@keyframes clj-fb{50%{opacity:.3}}
@media (prefers-reduced-motion:reduce){.clj-stpills i,.clj-stpills i::after{animation:none!important}}`,
js:``});

R({c:'badges', n:'Version Tag Badges', d:'Developer-style badges in two-part shield format (label | value) for versions, build status and license.', l:'Easy', s:'.clj-shield', p:'center', tags:['shield','version','developer'],
h:`<div class="clj-shield"><span><b>version</b><i>v2.4.0</i></span><span><b>build</b><i class="ok">passing</i></span><span><b>license</b><i class="vi">MIT</i></span><span><b>a11y</b><i class="ok">AA</i></span></div>`,
css:`.clj-shield{display:flex;flex-wrap:wrap;gap:8px;font:600 12px "JetBrains Mono",ui-monospace,monospace}
.clj-shield span{display:inline-flex;border-radius:6px;overflow:hidden;border:1px solid #343A3F}
.clj-shield b{padding:4px 8px;background:#2B3136;color:#92999F;font-weight:600}
.clj-shield i{padding:4px 8px;background:#343A3F;color:#F5F5F0;font-style:normal}
.clj-shield .ok{background:#B9F36B;color:#151719}.clj-shield .vi{background:#A78BFA;color:#151719}`,
js:``});

/* ---------- AVATARS ---------- */
R({c:'avatars', n:'Avatar Group with Tooltip Names', d:'An overlapping avatar group where each avatar lifts and shows the person\'s name on hover or focus.', l:'Easy', s:'.clj-avg', p:'center', tags:['avatar group','tooltip','team'],
h:`<ul class="clj-avg" aria-label="Project members">
  <li tabindex="0" data-n="Ana Cruz" style="--c:#B9F36B">AC</li><li tabindex="0" data-n="Ben Ito" style="--c:#A78BFA">BI</li><li tabindex="0" data-n="Cleo Park" style="--c:#F5C76B">CP</li><li tabindex="0" data-n="Dev Shah" style="--c:#7DD3FC">DS</li><li class="more" tabindex="0" data-n="and 5 more">+5</li>
</ul>`,
css:`.clj-avg{display:flex;list-style:none;margin:40px 0 0;padding:0}
.clj-avg li{position:relative;display:grid;place-items:center;width:46px;height:46px;margin-left:-12px;border-radius:50%;border:3px solid #151719;background:var(--c);color:#151719;font:800 14px Inter,system-ui,sans-serif;cursor:default;transition:transform .2s}
.clj-avg li:first-child{margin-left:0}
.clj-avg .more{background:#343A3F;color:#F5F5F0}
.clj-avg li::after{content:attr(data-n);position:absolute;bottom:calc(100% + 8px);left:50%;padding:4px 8px;border-radius:6px;background:#F5F5F0;color:#151719;font:600 12px Inter,sans-serif;white-space:nowrap;transform:translateX(-50%);opacity:0;pointer-events:none;transition:opacity .15s}
.clj-avg li:hover,.clj-avg li:focus-visible{transform:translateY(-5px);z-index:2;outline:none}
.clj-avg li:focus-visible{box-shadow:0 0 0 2px #A78BFA}
.clj-avg li:hover::after,.clj-avg li:focus-visible::after{opacity:1}
@media (prefers-reduced-motion:reduce){.clj-avg,.clj-avg *,.clj-avg::before,.clj-avg::after,.clj-avg *::before,.clj-avg *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:``});

R({c:'avatars', n:'Animated Avatar Ring Story', d:'A story-style avatar with a rotating gradient ring that turns grey once it has been viewed.', l:'Easy', s:'.clj-story', p:'center', tags:['story','ring','avatar'],
h:`<button type="button" class="clj-story" aria-label="View Mara's story"><span class="ring" aria-hidden="true"></span><img src="{{IMG}}" alt=""><span class="nm">mara</span></button>`,
css:`.clj-story{position:relative;display:grid;justify-items:center;gap:6px;padding:0;border:0;background:none;cursor:pointer;font:500 13px Inter,system-ui,sans-serif;color:#F5F5F0}
.clj-story .ring{position:absolute;top:0;width:84px;height:84px;border-radius:50%;background:conic-gradient(#B9F36B,#A78BFA,#F5C76B,#B9F36B);animation:clj-ring 3s linear infinite}
.clj-story img{position:relative;width:76px;height:76px;margin:4px;border-radius:50%;border:3px solid #151719;object-fit:cover;box-sizing:border-box}
.clj-story.seen .ring{background:#343A3F;animation:none}
.clj-story:focus-visible{outline:2px solid #F5F5F0;outline-offset:4px;border-radius:12px}
@keyframes clj-ring{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.clj-story .ring{animation:none}}`,
js:`(function(){document.querySelectorAll('.clj-story').forEach(function(b){b.addEventListener('click',function(){b.classList.add('seen');});});})();`});

/* ---------- PROGRESS ---------- */
R({c:'progress', n:'Battery Level Meter', d:'A battery-shaped meter for quotas or health scores that changes colour as it drains.', l:'Easy', s:'.clj-batt', p:'center', tags:['battery','meter','quota'],
h:`<div class="clj-batt"><div class="b" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="72" aria-label="Credits remaining"><i style="width:72%"></i></div><span>72% credits left</span><input type="range" min="0" max="100" value="72" aria-label="Demo level"></div>`,
css:`.clj-batt{display:grid;justify-items:center;gap:12px;font:600 14px Inter,system-ui,sans-serif;color:#F5F5F0}
.clj-batt .b{position:relative;width:140px;height:60px;padding:5px;border:3px solid #F5F5F0;border-radius:12px;box-sizing:border-box}
.clj-batt .b::after{content:"";position:absolute;right:-11px;top:16px;width:6px;height:22px;border-radius:0 4px 4px 0;background:#F5F5F0}
.clj-batt i{display:block;height:100%;border-radius:6px;background:#B9F36B;transition:width .3s,background .3s}
.clj-batt.mid i{background:#F5C76B}.clj-batt.low i{background:#FF7777}
.clj-batt input{width:140px;accent-color:#B9F36B}
@media (prefers-reduced-motion:reduce){.clj-batt,.clj-batt *,.clj-batt::before,.clj-batt::after,.clj-batt *::before,.clj-batt *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){
  var w=document.querySelector('.clj-batt');if(!w)return;var m=w.querySelector('.b'),i=m.querySelector('i'),s=w.querySelector('span'),r=w.querySelector('input');
  function set(v){i.style.width=v+'%';m.setAttribute('aria-valuenow',v);s.textContent=v+'% credits left';w.classList.toggle('mid',v<=50&&v>20);w.classList.toggle('low',v<=20);}
  r.addEventListener('input',function(){set(+r.value);});set(+r.value);
})();`});

R({c:'progress', n:'Milestone Progress Track', d:'A horizontal progress track with milestone markers that light up as the value passes them (great for reward tiers).', l:'Medium', s:'.clj-mile', p:'center', tags:['milestones','rewards','tiers'],
h:`<div class="clj-mile">
  <p>You've earned <b>1,350</b> points</p>
  <div class="trk" role="progressbar" aria-valuemin="0" aria-valuemax="3000" aria-valuenow="1350" aria-label="Reward points"><i style="width:45%"></i>
    <span class="m on" style="left:16.6%"><em>500</em><small>Sticker pack</small></span>
    <span class="m on" style="left:33.3%"><em>1k</em><small>Free month</small></span>
    <span class="m" style="left:66.6%"><em>2k</em><small>T-shirt</small></span>
    <span class="m" style="left:100%"><em>3k</em><small>Lifetime</small></span>
  </div>
</div>`,
css:`.clj-mile{width:min(560px,100%);box-sizing:border-box;padding:20px 30px 50px;font:14px Inter,system-ui,sans-serif;color:#92999F}
.clj-mile p{margin:0 0 30px}.clj-mile b{color:#B9F36B}
.clj-mile .trk{position:relative;height:8px;border-radius:8px;background:#343A3F}
.clj-mile .trk>i{display:block;height:100%;border-radius:8px;background:linear-gradient(90deg,#A78BFA,#B9F36B)}
.clj-mile .m{position:absolute;top:50%;display:grid;place-items:center;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:#22272B;border:2px solid #343A3F;box-sizing:border-box}
.clj-mile .m.on{background:#B9F36B;border-color:#B9F36B}
.clj-mile em{font:700 10px Inter,sans-serif;font-style:normal;color:#F5F5F0}.clj-mile .m.on em{color:#151719}
.clj-mile small{position:absolute;top:34px;white-space:nowrap;font-size:12px}.clj-mile .m.on small{color:#F5F5F0}
/* a11y: contrast and focus */.clj-mile .m > small{color:#626260}`,
js:``});
