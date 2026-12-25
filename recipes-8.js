/* Codely UI Library — recipes part 8: Breadcrumbs & Pagination, Search & Filters, CSS Art & Decor,
   plus new recipes for existing categories (loading, scroll, backgrounds, navigation, buttons, text, hover, cards, modals) */

/* ================= BREADCRUMBS & PAGINATION ================= */
R({c:'pagination',n:'Chevron Breadcrumbs',d:'Accessible breadcrumb trail with chevron separators and current page.',l:'Easy',s:'.cl-bc',
h:`<nav class="cl-bc" aria-label="Breadcrumb"><ol><li><a href="#">Home</a></li><li><a href="#">Library</a></li><li><a href="#">Buttons</a></li><li aria-current="page">Neon Glow</li></ol></nav>`,
css:`.cl-bc ol{display:flex;flex-wrap:wrap;align-items:center;list-style:none;margin:0;padding:0;font-size:14px}
.cl-bc li{color:#F5F5F0}.cl-bc li+li::before{content:"›";margin:0 10px;color:#92999F}
.cl-bc a{color:#92999F;text-decoration:none}.cl-bc a:hover{color:#B9F36B}
.cl-bc [aria-current]{font-weight:600}`});

R({c:'pagination',n:'Pill Breadcrumbs',d:'Breadcrumbs as rounded pills with a home icon.',l:'Easy',s:'.cl-pbc',
h:`<nav class="cl-pbc" aria-label="Breadcrumb"><a href="#" aria-label="Home">⌂</a><a href="#">Shop</a><a href="#">Courses</a><span aria-current="page">Funnel Mastery</span></nav>`,
css:`.cl-pbc{display:inline-flex;flex-wrap:wrap;gap:4px;padding:4px;border-radius:999px;background:#22272B;border:1px solid #343A3F}
.cl-pbc a,.cl-pbc span{padding:7px 14px;border-radius:999px;font-size:14px;text-decoration:none;color:#92999F}
.cl-pbc a:hover{background:#2B3136;color:#F5F5F0}
.cl-pbc span{background:#B9F36B;color:#151719;font-weight:600}`});

R({c:'pagination',n:'Numbered Pagination',d:'Pagination with prev/next, page numbers and ellipsis. JS keeps state.',l:'Medium',s:'.cl-pag',
h:`<nav class="cl-pag" aria-label="Pagination" data-pages="12" data-cur="1"></nav>`,
css:`.cl-pag{display:flex;gap:6px;flex-wrap:wrap}
.cl-pag button,.cl-pag span{min-width:40px;height:40px;padding:0 10px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;font-weight:600;cursor:pointer}
.cl-pag span{border:0;background:none;color:#92999F;display:grid;place-items:center;cursor:default}
.cl-pag button[aria-current=page]{background:#B9F36B;border-color:#B9F36B;color:#151719}
.cl-pag button:disabled{opacity:.35;cursor:default}
.cl-pag button:not(:disabled):not([aria-current]):hover{border-color:#B9F36B}`,
js:`(function(){document.querySelectorAll('.cl-pag').forEach(function(n){var tot=+n.dataset.pages,cur=+n.dataset.cur;
function b(l,p,dis,lab){return'<button data-p="'+p+'"'+(dis?' disabled':'')+(p===cur&&!lab?' aria-current="page"':'')+(lab?' aria-label="'+lab+'"':'')+'>'+l+'</button>'}
function draw(){var h=b('‹',cur-1,cur===1,'Previous page'),s=[1];for(var i=cur-1;i<=cur+1;i++)if(i>1&&i<tot)s.push(i);s.push(tot);var last=0;
s.forEach(function(p){if(p-last>1)h+='<span>…</span>';h+=b(p,p);last=p});h+=b('›',cur+1,cur===tot,'Next page');n.innerHTML=h}
n.addEventListener('click',function(e){var t=e.target.closest('button');if(!t||t.disabled)return;cur=+t.dataset.p;draw()});draw()})})();`});

R({c:'pagination',n:'Dots Pagination',d:'Minimal dot indicators that stretch on the active page.',l:'Easy',s:'.cl-dpag',
h:`<div class="cl-dpag" role="tablist" aria-label="Pages"><button aria-label="Page 1" aria-selected="true"></button><button aria-label="Page 2" aria-selected="false"></button><button aria-label="Page 3" aria-selected="false"></button><button aria-label="Page 4" aria-selected="false"></button></div>`,
css:`.cl-dpag{display:flex;gap:8px}
.cl-dpag button{width:10px;height:10px;padding:0;border-radius:999px;border:0;background:#343A3F;cursor:pointer;transition:width .3s,background .3s}
.cl-dpag button[aria-selected=true]{width:30px;background:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-dpag,.cl-dpag *,.cl-dpag::before,.cl-dpag::after,.cl-dpag *::before,.cl-dpag *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-dpag').forEach(function(w){var bs=w.querySelectorAll('button');bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.setAttribute('aria-selected',x===b)})}})})})();`});

R({c:'pagination',n:'Load More Button',d:'“Load more” button that reveals extra items with a loading spinner.',l:'Medium',s:'.cl-lmore',
h:`<div class="cl-lmore"><ul><li>Item 1</li><li>Item 2</li><li>Item 3</li></ul><button>Load more</button></div>`,
css:`.cl-lmore{width:320px;max-width:100%;display:grid;gap:12px}
.cl-lmore ul{list-style:none;margin:0;padding:0;display:grid;gap:8px}
.cl-lmore li{padding:14px;border-radius:12px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;animation:cl-lm .4s}
@keyframes cl-lm{from{opacity:0;transform:translateY(8px)}}
.cl-lmore button{padding:12px;border-radius:10px;border:1px solid #343A3F;background:none;color:#F5F5F0;font:inherit;font-weight:600;cursor:pointer}
.cl-lmore button.busy::after{content:"";display:inline-block;width:14px;height:14px;margin-left:8px;border:2px solid #B9F36B;border-top-color:transparent;border-radius:50%;vertical-align:-2px;animation:cl-lms .7s linear infinite}
@keyframes cl-lms{to{transform:rotate(360deg)}}`,
js:`(function(){document.querySelectorAll('.cl-lmore').forEach(function(w){var u=w.querySelector('ul'),b=w.querySelector('button');b.onclick=function(){b.classList.add('busy');b.disabled=true;setTimeout(function(){var n=u.children.length;for(var i=1;i<=3;i++){var l=document.createElement('li');l.textContent='Item '+(n+i);u.appendChild(l)}b.classList.remove('busy');b.disabled=false;if(u.children.length>=12){b.textContent='No more items';b.disabled=true}},700)}})})();`});

/* ================= SEARCH & FILTERS ================= */
R({c:'search',n:'Expanding Search Bar',d:'Search icon that expands into a full input on click or focus.',l:'Easy',s:'.cl-xsrch',
h:`<form class="cl-xsrch" role="search" onsubmit="event.preventDefault()"><input type="search" placeholder="Search…" aria-label="Search"><button aria-label="Search">⌕</button></form>`,
css:`.cl-xsrch{position:relative;display:flex;align-items:center}
.cl-xsrch input{width:46px;height:46px;padding:0 46px 0 16px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;transition:width .35s cubic-bezier(.4,1.2,.6,1);cursor:pointer}
.cl-xsrch input:focus,.cl-xsrch input:not(:placeholder-shown){width:280px;outline:none;border-color:#B9F36B;cursor:text}
.cl-xsrch button{position:absolute;right:0;width:46px;height:46px;border:0;background:none;color:#B9F36B;font-size:22px;pointer-events:none}
@media (prefers-reduced-motion:reduce){.cl-xsrch,.cl-xsrch *,.cl-xsrch::before,.cl-xsrch::after,.cl-xsrch *::before,.cl-xsrch *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'search',n:'Command Palette',d:'⌘K / Ctrl+K command palette with fuzzy filter and keyboard navigation.',l:'Advanced',s:'.cl-cmdk',
h:`<button class="cl-cmdk-open">Open palette <kbd>Ctrl K</kbd></button>
<div class="cl-cmdk" role="dialog" aria-modal="true" aria-label="Command palette" hidden><div class="bx"><input placeholder="Type a command…" aria-label="Command"><ul role="listbox"><li role="option">🏠 Go to Home</li><li role="option">📚 Open Library</li><li role="option">⭐ Saved recipes</li><li role="option">🎨 Change theme</li><li role="option">🤖 Ask Codely AI</li><li role="option">⚙️ Settings</li></ul></div></div>`,
css:`.cl-cmdk-open{padding:12px 18px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;cursor:pointer}
.cl-cmdk-open kbd{margin-left:8px;padding:2px 6px;border-radius:6px;background:#151719;font-size:12px;color:#92999F}
.cl-cmdk{position:fixed;inset:0;background:rgba(0,0,0,.55);display:grid;justify-items:center;align-items:start;padding-top:12vh;z-index:9999}
.cl-cmdk[hidden]{display:none}
.cl-cmdk .bx{width:460px;max-width:92vw;border-radius:16px;background:#22272B;border:1px solid #343A3F;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.5);animation:cl-cmdk .2s}
@keyframes cl-cmdk{from{opacity:0;transform:scale(.97)}}
.cl-cmdk input{width:100%;padding:18px;border:0;border-bottom:1px solid #343A3F;background:none;color:#F5F5F0;font:inherit;font-size:16px;outline:none}
.cl-cmdk ul{list-style:none;margin:0;padding:6px;max-height:280px;overflow:auto}
.cl-cmdk li{padding:11px 12px;border-radius:10px;color:#F5F5F0;cursor:pointer}
.cl-cmdk li.on{background:rgba(185,243,107,.12);color:#B9F36B}`,
js:`(function(){var p=document.querySelector('.cl-cmdk');if(!p)return;var i=p.querySelector('input'),ls=[].slice.call(p.querySelectorAll('li')),k=0;
function vis(){return ls.filter(function(l){return!l.hidden})}function hl(){var v=vis();ls.forEach(function(l){l.classList.remove('on')});if(v[k])v[k].classList.add('on')}
function open(){p.hidden=false;i.value='';ls.forEach(function(l){l.hidden=false});k=0;hl();i.focus()}function close(){p.hidden=true}
document.querySelector('.cl-cmdk-open').onclick=open;
document.addEventListener('keydown',function(e){if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();p.hidden?open():close()}if(p.hidden)return;var v=vis();
if(e.key==='Escape')close();if(e.key==='ArrowDown'){k=Math.min(k+1,v.length-1);hl();e.preventDefault()}if(e.key==='ArrowUp'){k=Math.max(k-1,0);hl();e.preventDefault()}if(e.key==='Enter'&&v[k]){alertish(v[k].textContent)}});
function alertish(t){i.value='→ '+t.trim();setTimeout(close,500)}
i.addEventListener('input',function(){var q=i.value.toLowerCase();ls.forEach(function(l){l.hidden=l.textContent.toLowerCase().indexOf(q)<0});k=0;hl()});
ls.forEach(function(l){l.onclick=function(){alertish(l.textContent)}});p.addEventListener('click',function(e){if(e.target===p)close()})})();`});

R({c:'search',n:'Live Filter Grid',d:'Category filter buttons that animate cards in and out of a grid.',l:'Medium',s:'.cl-lfg',
h:`<div class="cl-lfg"><div class="f" role="group" aria-label="Filter"><button class="on" data-f="all">All</button><button data-f="design">Design</button><button data-f="code">Code</button><button data-f="video">Video</button></div>
<div class="g"><div data-c="design">Logo kit</div><div data-c="code">CSS buttons</div><div data-c="video">Intro reel</div><div data-c="design">UI mockup</div><div data-c="code">JS slider</div><div data-c="video">Promo clip</div></div></div>`,
css:`.cl-lfg{width:480px;max-width:100%;color:#F5F5F0}
.cl-lfg .f{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
.cl-lfg .f button{padding:8px 14px;border-radius:999px;border:1px solid #343A3F;background:#22272B;color:#92999F;font:inherit;cursor:pointer}
.cl-lfg .f button.on{background:#B9F36B;color:#151719;border-color:#B9F36B}
.cl-lfg .g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.cl-lfg .g div{padding:26px 10px;border-radius:12px;background:#22272B;border:1px solid #343A3F;text-align:center;font-size:14px;transition:opacity .3s,transform .3s}
.cl-lfg .g div.out{opacity:0;transform:scale(.85);position:absolute;pointer-events:none}
@media (prefers-reduced-motion:reduce){.cl-lfg,.cl-lfg *,.cl-lfg::before,.cl-lfg::after,.cl-lfg *::before,.cl-lfg *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-lfg').forEach(function(w){var bs=w.querySelectorAll('.f button');bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.toggle('on',x===b)});var f=b.dataset.f;w.querySelectorAll('.g div').forEach(function(c){c.classList.toggle('out',f!=='all'&&c.dataset.c!==f)})}})})})();`});

R({c:'search',n:'Search with Suggestions',d:'Autocomplete search box with a dropdown of matching suggestions and highlighted text.',l:'Medium',s:'.cl-sugg',
h:`<div class="cl-sugg" role="search"><input type="search" placeholder="Try “button”…" aria-label="Search recipes" autocomplete="off"><ul hidden></ul></div>`,
css:`.cl-sugg{position:relative;width:340px;max-width:100%;margin-bottom:180px}
.cl-sugg input{width:100%;padding:13px 16px;border-radius:12px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit}
.cl-sugg input:focus{outline:none;border-color:#B9F36B}
.cl-sugg ul{position:absolute;left:0;right:0;top:calc(100% + 6px);list-style:none;margin:0;padding:6px;border-radius:12px;background:#22272B;border:1px solid #343A3F;box-shadow:0 14px 30px rgba(0,0,0,.4)}
.cl-sugg li{padding:9px 10px;border-radius:8px;color:#92999F;cursor:pointer}.cl-sugg li:hover{background:#2B3136}
.cl-sugg mark{background:none;color:#B9F36B;font-weight:700}`,
js:`(function(){var data=['Neon Glow Button','Shine Sweep Button','Glass Hero','Glass Navbar','Pricing Toggle','FAQ Accordion','Countdown Timer','Testimonial Slider','Bento Grid','Button Ripple'];
document.querySelectorAll('.cl-sugg').forEach(function(w){var i=w.querySelector('input'),u=w.querySelector('ul');i.addEventListener('input',function(){var q=i.value.trim().toLowerCase();if(!q){u.hidden=true;return}
var m=data.filter(function(d){return d.toLowerCase().indexOf(q)>-1}).slice(0,6);u.innerHTML=m.length?m.map(function(d){var s=d.toLowerCase().indexOf(q);return'<li>'+d.slice(0,s)+'<mark>'+d.slice(s,s+q.length)+'</mark>'+d.slice(s+q.length)+'</li>'}).join(''):'<li>No results</li>';u.hidden=false});
u.addEventListener('click',function(e){if(e.target.closest('li')){i.value=e.target.closest('li').textContent;u.hidden=true}});i.addEventListener('blur',function(){setTimeout(function(){u.hidden=true},150)})})})();`});

R({c:'search',n:'Price Range Filter',d:'Dual-handle price range slider with min and max labels.',l:'Advanced',s:'.cl-range',
h:`<div class="cl-range"><div class="lbl">Price: <b class="lo">$20</b> – <b class="hi">$80</b></div><div class="tr"><i></i><input type="range" min="0" max="100" value="20" aria-label="Minimum price"><input type="range" min="0" max="100" value="80" aria-label="Maximum price"></div></div>`,
css:`.cl-range{width:320px;max-width:100%;color:#92999F}.cl-range b{color:#F5F5F0}
.cl-range .tr{position:relative;height:30px;margin-top:12px}
.cl-range .tr::before{content:"";position:absolute;left:0;right:0;top:13px;height:4px;border-radius:999px;background:#343A3F}
.cl-range .tr i{position:absolute;top:13px;height:4px;border-radius:999px;background:#B9F36B}
.cl-range input{position:absolute;left:0;width:100%;top:6px;-webkit-appearance:none;appearance:none;background:none;pointer-events:none;margin:0}
.cl-range input::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:18px;height:18px;border-radius:50%;background:#B9F36B;border:3px solid #151719;cursor:pointer}
.cl-range input::-moz-range-thumb{pointer-events:auto;width:14px;height:14px;border-radius:50%;background:#B9F36B;border:3px solid #151719;cursor:pointer}`,
js:`(function(){document.querySelectorAll('.cl-range').forEach(function(w){var r=w.querySelectorAll('input'),f=w.querySelector('i');function up(e){var a=+r[0].value,b=+r[1].value;if(a>b-5){if(e&&e.target===r[0])r[0].value=a=b-5;else r[1].value=b=a+5}
f.style.left=a+'%';f.style.width=(b-a)+'%';w.querySelector('.lo').textContent='$'+a;w.querySelector('.hi').textContent='$'+b}r.forEach(function(x){x.addEventListener('input',up)});up()})})();`});

R({c:'search',n:'Sort Dropdown',d:'Styled select-style sort menu (Newest, Popular, Price) with a check on the active option.',l:'Medium',s:'.cl-sort',
h:`<div class="cl-sort"><button aria-expanded="false" aria-haspopup="listbox">Sort: <b>Newest</b> ▾</button><ul role="listbox"><li role="option" aria-selected="true">Newest</li><li role="option" aria-selected="false">Most popular</li><li role="option" aria-selected="false">Price: low to high</li><li role="option" aria-selected="false">Price: high to low</li></ul></div>`,
css:`.cl-sort{position:relative;color:#F5F5F0;margin-bottom:180px}
.cl-sort>button{padding:10px 16px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#92999F;font:inherit;cursor:pointer}.cl-sort b{color:#F5F5F0}
.cl-sort ul{position:absolute;top:calc(100% + 6px);left:0;min-width:210px;list-style:none;margin:0;padding:6px;border-radius:12px;background:#22272B;border:1px solid #343A3F;box-shadow:0 14px 30px rgba(0,0,0,.4);display:none}
.cl-sort>button[aria-expanded=true]+ul{display:block}
.cl-sort li{padding:9px 10px 9px 30px;border-radius:8px;cursor:pointer;position:relative;font-size:14px}.cl-sort li:hover{background:#2B3136}
.cl-sort li[aria-selected=true]::before{content:"✓";position:absolute;left:10px;color:#B9F36B}`,
js:`(function(){document.querySelectorAll('.cl-sort').forEach(function(w){var b=w.querySelector('button');b.onclick=function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')};
w.querySelectorAll('li').forEach(function(l){l.onclick=function(){w.querySelectorAll('li').forEach(function(x){x.setAttribute('aria-selected',x===l)});b.querySelector('b').textContent=l.textContent;b.setAttribute('aria-expanded','false')}})})})();`});

/* ================= CSS ART & DECOR ================= */
R({c:'decor',n:'Morphing Blob Duo',d:'Soft morphing blobs for decorating empty corners of sections.',l:'Easy',s:'.cl-blobs',
h:`<div class="cl-blobs" aria-hidden="true"><i></i><i></i></div>`,
css:`.cl-blobs{position:relative;width:300px;max-width:100%;height:240px}
.cl-blobs i{position:absolute;width:180px;height:180px;background:#B9F36B;opacity:.8;animation:cl-blob 8s ease-in-out infinite}
.cl-blobs i+i{left:100px;top:50px;background:#A78BFA;animation-delay:-4s;mix-blend-mode:screen}
@media(max-width:360px){.cl-blobs{width:240px;height:200px}.cl-blobs i{width:140px;height:140px}.cl-blobs i+i{left:80px;top:40px}}
@keyframes cl-blob{0%,100%{border-radius:42% 58% 63% 37%/45% 38% 62% 55%;transform:rotate(0)}50%{border-radius:63% 37% 38% 62%/58% 63% 37% 42%;transform:rotate(30deg)}}
@media (prefers-reduced-motion:reduce){.cl-blobs i{animation:none;border-radius:50%}}`});

R({c:'decor',n:'Orbiting Planets',d:'CSS-only solar system with planets orbiting a glowing core.',l:'Medium',s:'.cl-orbit',
h:`<div class="cl-orbit" aria-hidden="true"><b></b><i><s></s></i><i><s></s></i><i><s></s></i></div>`,
css:`.cl-orbit{position:relative;width:240px;height:240px}
.cl-orbit b{position:absolute;inset:100px;border-radius:50%;background:#B9F36B;box-shadow:0 0 30px #B9F36B}
.cl-orbit i{position:absolute;border:1px dashed #343A3F;border-radius:50%;animation:cl-orb 6s linear infinite}
.cl-orbit i:nth-of-type(1){inset:70px}.cl-orbit i:nth-of-type(2){inset:35px;animation-duration:10s}.cl-orbit i:nth-of-type(3){inset:0;animation-duration:16s}
.cl-orbit s{position:absolute;top:-6px;left:50%;width:12px;height:12px;margin-left:-6px;border-radius:50%;background:#A78BFA}
.cl-orbit i:nth-of-type(2) s{background:#F5C76B;width:16px;height:16px;top:-8px}.cl-orbit i:nth-of-type(3) s{background:#7dd3fc}
@keyframes cl-orb{to{transform:rotate(360deg)}}
@media (max-width:319px){:where(body) .cl-orbit{transform:scale(.75);margin:-30px}}`});

R({c:'decor',n:'CSS Robot Mascot',d:'A tiny blinking robot drawn entirely in CSS. Fun for 404 pages or empty states.',l:'Medium',s:'.cl-robo',
h:`<div class="cl-robo" aria-hidden="true"><div class="ant"></div><div class="head"><i></i><i></i><span></span></div><div class="body"></div></div>`,
css:`.cl-robo{display:grid;justify-items:center;animation:cl-robo-f 3s ease-in-out infinite}
.cl-robo .ant{width:4px;height:20px;background:#92999F;position:relative}.cl-robo .ant::before{content:"";position:absolute;top:-8px;left:-5px;width:14px;height:14px;border-radius:50%;background:#B9F36B;box-shadow:0 0 12px #B9F36B}
.cl-robo .head{position:relative;width:110px;height:80px;border-radius:24px;background:#2B3136;border:3px solid #343A3F;display:flex;justify-content:center;gap:22px;padding-top:24px}
.cl-robo .head i{width:18px;height:18px;border-radius:50%;background:#B9F36B;animation:cl-robo-b 4s infinite}
.cl-robo .head span{position:absolute;bottom:14px;left:50%;width:30px;height:6px;margin-left:-15px;border-radius:999px;background:#A78BFA}
.cl-robo .body{width:80px;height:50px;margin-top:6px;border-radius:16px 16px 24px 24px;background:#22272B;border:3px solid #343A3F}
@keyframes cl-robo-b{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@keyframes cl-robo-f{50%{transform:translateY(-8px)}}`});

R({c:'decor',n:'Wavy Section Divider Animated',d:'Layered SVG waves that slowly drift, for section bottoms.',l:'Easy',s:'.cl-waves',p:'full',
h:`<div class="cl-waves"><svg viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path class="w1" d="M0 60 Q150 10 300 60 T600 60 T900 60 T1200 60 T1500 60 T1800 60 V120 H0z"/><path class="w2" d="M0 80 Q150 40 300 80 T600 80 T900 80 T1200 80 T1500 80 T1800 80 V120 H0z"/></svg></div>`,
css:`.cl-waves{height:220px;background:#151719;display:flex;align-items:flex-end;overflow:hidden}
.cl-waves svg{width:150%;height:120px;display:block}
.cl-waves .w1{fill:rgba(167,139,250,.5);animation:cl-wv 9s linear infinite}
.cl-waves .w2{fill:#B9F36B;animation:cl-wv 6s linear infinite reverse}
@keyframes cl-wv{to{transform:translateX(-600px)}}
@media (prefers-reduced-motion:reduce){.cl-waves path{animation:none}}`});

R({c:'decor',n:'Starfield Twinkle',d:'Twinkling star background generated with JS. Lightweight and decorative.',l:'Easy',s:'.cl-stars',p:'full',
h:`<div class="cl-stars" aria-hidden="true"></div>`,
css:`.cl-stars{position:relative;height:300px;background:radial-gradient(ellipse at bottom,#1f2530,#0b0d10);overflow:hidden}
.cl-stars i{position:absolute;width:2px;height:2px;border-radius:50%;background:#fff;animation:cl-tw 3s ease-in-out infinite}
@keyframes cl-tw{50%{opacity:.15}}`,
js:`(function(){document.querySelectorAll('.cl-stars').forEach(function(s){for(var i=0;i<90;i++){var t=document.createElement('i'),z=Math.random()*2+1;t.style.left=Math.random()*100+'%';t.style.top=Math.random()*100+'%';t.style.width=t.style.height=z+'px';t.style.animationDelay=(-Math.random()*3)+'s';if(Math.random()<.1)t.style.background='#B9F36B';s.appendChild(t)}})})();`});

R({c:'decor',n:'Animated Gradient Ring',d:'Spinning conic-gradient ring, good as a loader or decorative accent.',l:'Easy',s:'.cl-gring',
h:`<div class="cl-gring" aria-hidden="true"></div>`,
css:`.cl-gring{width:160px;height:160px;border-radius:50%;background:conic-gradient(from 0deg,#B9F36B,#A78BFA,#151719 70%,#B9F36B);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 14px),#000 calc(100% - 13px));mask:radial-gradient(farthest-side,transparent calc(100% - 14px),#000 calc(100% - 13px));animation:cl-gring 2.4s linear infinite;filter:drop-shadow(0 0 16px rgba(185,243,107,.5))}
@keyframes cl-gring{to{transform:rotate(360deg)}}`});

R({c:'decor',n:'Retro Grid Floor',d:'Synthwave-style perspective grid moving toward the viewer.',l:'Medium',s:'.cl-retro',p:'full',
h:`<div class="cl-retro" aria-hidden="true"><div class="sun"></div><div class="floor"></div></div>`,
css:`.cl-retro{position:relative;height:320px;overflow:hidden;background:linear-gradient(#0e0b1a 55%,#1a1030);perspective:300px}
.cl-retro .sun{position:absolute;left:50%;top:40px;width:160px;height:160px;margin-left:-80px;border-radius:50%;background:linear-gradient(#B9F36B,#A78BFA);-webkit-mask:repeating-linear-gradient(#000 0 14px,transparent 14px 18px);mask:repeating-linear-gradient(#000 0 14px,transparent 14px 18px)}
.cl-retro .floor{position:absolute;left:-50%;right:-50%;bottom:-40%;height:100%;background-image:linear-gradient(#A78BFA 2px,transparent 2px),linear-gradient(90deg,#A78BFA 2px,transparent 2px);background-size:50px 50px;transform:rotateX(70deg);animation:cl-retro 1.2s linear infinite;-webkit-mask:linear-gradient(transparent,#000 40%);mask:linear-gradient(transparent,#000 40%)}
@keyframes cl-retro{to{background-position:0 50px}}`});

/* ================= LOADING (new) ================= */
R({c:'loading',n:'Skeleton Card Loader',d:'Grey placeholder card with a shimmer sweep while content loads.',l:'Easy',s:'.cl-skel',
h:`<div class="cl-skel" aria-busy="true" aria-label="Loading"><div class="img"></div><div class="ln w80"></div><div class="ln w60"></div><div class="row"><div class="av"></div><div class="ln w40"></div></div></div>`,
css:`.cl-skel{width:300px;padding:16px;border-radius:16px;background:#22272B;border:1px solid #343A3F;display:grid;gap:12px}
.cl-skel .img,.cl-skel .ln,.cl-skel .av{background:linear-gradient(90deg,#2B3136 25%,#3a4147 37%,#2B3136 63%);background-size:400% 100%;animation:cl-skel 1.4s ease infinite;border-radius:8px}
.cl-skel .img{height:150px;border-radius:12px}.cl-skel .ln{height:12px}.cl-skel .w80{width:80%}.cl-skel .w60{width:60%}.cl-skel .w40{width:40%}
.cl-skel .row{display:flex;align-items:center;gap:10px}.cl-skel .av{width:32px;height:32px;border-radius:50%}
@keyframes cl-skel{0%{background-position:100% 50%}100%{background-position:0 50%}}`});

R({c:'loading',n:'Skeleton List Rows',d:'Skeleton rows for tables or feeds that swap to real content after loading.',l:'Medium',s:'.cl-skl',
h:`<ul class="cl-skl" aria-busy="true"><li><i></i><span></span></li><li><i></i><span></span></li><li><i></i><span></span></li></ul>`,
css:`.cl-skl{width:340px;list-style:none;margin:0;padding:0;display:grid;gap:10px}
.cl-skl li{display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;background:#22272B;color:#F5F5F0}
.cl-skl[aria-busy=true] i,.cl-skl[aria-busy=true] span{background:linear-gradient(90deg,#2B3136 25%,#3a4147 37%,#2B3136 63%);background-size:400% 100%;animation:cl-skl 1.4s ease infinite}
.cl-skl i{flex:none;width:38px;height:38px;border-radius:10px;font-style:normal;display:grid;place-items:center}
.cl-skl span{flex:1;height:12px;border-radius:6px}
.cl-skl[aria-busy=false] span{height:auto}
@keyframes cl-skl{0%{background-position:100% 50%}100%{background-position:0 50%}}`,
js:`(function(){document.querySelectorAll('.cl-skl').forEach(function(u){setTimeout(function(){var d=[['🎨','Design system ready'],['⚡','12 pages published'],['💬','3 new comments']];u.querySelectorAll('li').forEach(function(l,i){l.querySelector('i').textContent=d[i][0];l.querySelector('span').textContent=d[i][1]});u.setAttribute('aria-busy','false')},2200)})})();`});

R({c:'loading',n:'Shimmer Text Loader',d:'“Loading…” text with a light sweep moving through the letters.',l:'Easy',s:'.cl-shtx',
h:`<p class="cl-shtx">Generating your page…</p>`,
css:`.cl-shtx{font-size:22px;font-weight:700;background:linear-gradient(90deg,#92999F 0%,#92999F 40%,#B9F36B 50%,#92999F 60%,#92999F 100%);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:cl-shtx 1.8s linear infinite}
@keyframes cl-shtx{from{background-position:100% 0}to{background-position:-100% 0}}`});

R({c:'loading',n:'Bouncing Dots Loader',d:'Three dots bounce in sequence. Classic typing or loading indicator.',l:'Easy',s:'.cl-bdots',
h:`<div class="cl-bdots" role="status" aria-label="Loading"><i></i><i></i><i></i></div>`,
css:`.cl-bdots{display:flex;gap:8px}
.cl-bdots i{width:14px;height:14px;border-radius:50%;background:#B9F36B;animation:cl-bd .9s ease-in-out infinite}
.cl-bdots i:nth-child(2){animation-delay:.15s;background:#d0f59d}.cl-bdots i:nth-child(3){animation-delay:.3s;background:#A78BFA}
@keyframes cl-bd{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-14px)}}`});

R({c:'loading',n:'Page Load Progress Bar',d:'Thin top-of-page loading bar like YouTube, that completes on window load.',l:'Easy',s:'.cl-tlbar',p:'full',
h:`<div class="cl-tlbar" role="progressbar" aria-label="Page loading"></div><div class="cl-tlbar-demo"><button>Replay</button></div>`,
css:`.cl-tlbar{position:fixed;top:0;left:0;height:3px;width:0;background:linear-gradient(90deg,#B9F36B,#A78BFA);box-shadow:0 0 10px #B9F36B;z-index:9999;transition:width .4s ease,opacity .4s}
.cl-tlbar-demo{min-height:200px;display:grid;place-items:center;background:#151719}
.cl-tlbar-demo button{padding:10px 18px;border-radius:10px;border:1px solid #343A3F;background:#22272B;color:#F5F5F0;font:inherit;cursor:pointer}
@media (prefers-reduced-motion:reduce){.cl-tlbar,.cl-tlbar *,.cl-tlbar::before,.cl-tlbar::after,.cl-tlbar *::before,.cl-tlbar *::after,.cl-tlbar-demo,.cl-tlbar-demo *,.cl-tlbar-demo::before,.cl-tlbar-demo::after,.cl-tlbar-demo *::before,.cl-tlbar-demo *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var b=document.querySelector('.cl-tlbar');if(!b)return;function run(){b.style.transition='none';b.style.width='0';b.style.opacity=1;void b.offsetWidth;b.style.transition='';var w=0,t=setInterval(function(){w+=(90-w)*.1;b.style.width=w+'%'},120);
setTimeout(function(){clearInterval(t);b.style.width='100%';setTimeout(function(){b.style.opacity=0},400)},1500)}run();var r=document.querySelector('.cl-tlbar-demo button');if(r)r.onclick=run})();`});

/* ================= SCROLL (new) ================= */
R({c:'scroll',n:'Infinite Logo Marquee',d:'Nonstop horizontal scrolling logos with faded edges. Pauses on hover.',l:'Easy',s:'.cl-imq',p:'full',
h:`<div class="cl-imq" aria-label="Our partners"><div class="tr"><span>ACME</span><span>GLOBEX</span><span>INITECH</span><span>HOOLI</span><span>UMBRELLA</span><span>STARK</span><span aria-hidden="true">ACME</span><span aria-hidden="true">GLOBEX</span><span aria-hidden="true">INITECH</span><span aria-hidden="true">HOOLI</span><span aria-hidden="true">UMBRELLA</span><span aria-hidden="true">STARK</span></div></div>`,
css:`.cl-imq{overflow:hidden;padding:30px 0;background:#151719;-webkit-mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.cl-imq .tr{display:flex;width:max-content;animation:cl-imq 22s linear infinite}
.cl-imq span{padding:0 40px;font-size:26px;font-weight:800;letter-spacing:.08em;color:#92999F;opacity:.7}
.cl-imq:hover .tr{animation-play-state:paused}
@keyframes cl-imq{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.cl-imq .tr{animation:none}}`});

R({c:'scroll',n:'Big Text Ticker',d:'Huge outlined words scrolling across the screen nonstop. Bold section break.',l:'Easy',s:'.cl-btt',p:'full',
h:`<div class="cl-btt" aria-hidden="true"><div class="tr">DESIGN ✦ BUILD ✦ LAUNCH ✦ GROW ✦ DESIGN ✦ BUILD ✦ LAUNCH ✦ GROW ✦ </div></div>`,
css:`.cl-btt{overflow:hidden;padding:24px 0;background:#B9F36B;transform:rotate(-2deg);margin:30px 0}
.cl-btt .tr{white-space:nowrap;width:max-content;font-size:64px;font-weight:900;color:#151719;animation:cl-btt 18s linear infinite}
@keyframes cl-btt{to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.cl-btt .tr{animation:none}}`});

R({c:'scroll',n:'Scroll Progress Bar',d:'Bar at the top fills as the visitor scrolls the page.',l:'Easy',s:'.cl-sprog',p:'full',
h:`<div class="cl-sprog"></div><div class="cl-sprog-c"><h2>Scroll down</h2><p>The bar at the top shows how far you have read.</p></div>`,
css:`.cl-sprog{position:fixed;top:0;left:0;height:4px;width:100%;background:linear-gradient(90deg,#B9F36B,#A78BFA);transform-origin:left;transform:scaleX(0);z-index:9999}
.cl-sprog-c{min-height:1600px;padding:40px 24px;background:#151719;color:#F5F5F0}.cl-sprog-c p{color:#92999F}`,
js:`(function(){var b=document.querySelector('.cl-sprog');if(!b)return;function u(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;b.style.transform='scaleX('+(m>0?h.scrollTop/m:0)+')'}addEventListener('scroll',u,{passive:true});u()})();`});

R({c:'scroll',n:'Staggered Reveal on Scroll',d:'List items slide in one after another as they enter the viewport.',l:'Medium',s:'.cl-stag',p:'full',
h:`<div class="cl-stag"><p>Scroll down ↓</p><ul><li>Fast setup</li><li>Brand colours</li><li>Mobile ready</li><li>AI assistant</li><li>Lifetime updates</li></ul></div>`,
css:`.cl-stag{min-height:900px;padding:40px 24px;background:#151719;color:#92999F}
.cl-stag ul{list-style:none;padding:0;margin:420px 0 0;display:grid;gap:10px;max-width:360px}
.cl-stag li{padding:16px;border-radius:12px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;opacity:0;transform:translateX(-30px);transition:opacity .5s,transform .5s}
.cl-stag li.in{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.cl-stag,.cl-stag *,.cl-stag::before,.cl-stag::after,.cl-stag *::before,.cl-stag *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.querySelectorAll('li').forEach(function(l,i){setTimeout(function(){l.classList.add('in')},i*120)});io.unobserve(e.target)}})},{threshold:.2});document.querySelectorAll('.cl-stag ul').forEach(function(u){io.observe(u)})})();`});

R({c:'scroll',n:'Horizontal Scroll Section',d:'Vertical scrolling moves a row of panels sideways (sticky scroll-jacking lite).',l:'Advanced',s:'.cl-hscr',p:'full',
h:`<section class="cl-hscr"><div class="stk"><div class="tr"><div>01 Plan</div><div>02 Design</div><div>03 Build</div><div>04 Launch</div></div></div></section>`,
css:`.cl-hscr{height:300vh;background:#151719}
.cl-hscr .stk{position:sticky;top:0;height:100vh;overflow:hidden;display:flex;align-items:center}
.cl-hscr .tr{display:flex;gap:24px;padding:0 6vw;will-change:transform}
.cl-hscr .tr div{flex:none;width:70vw;max-width:520px;height:60vh;border-radius:24px;display:grid;place-items:center;font-size:40px;font-weight:800;color:#151719;background:linear-gradient(135deg,#B9F36B,#A78BFA)}`,
js:`(function(){document.querySelectorAll('.cl-hscr').forEach(function(s){var t=s.querySelector('.tr');function u(){var r=s.getBoundingClientRect(),m=s.offsetHeight-innerHeight,p=Math.min(Math.max(-r.top/m,0),1);t.style.transform='translateX('+(-p*(t.scrollWidth-innerWidth))+'px)'}addEventListener('scroll',u,{passive:true});u()})})();`});

/* ================= BACKGROUNDS (new) ================= */
R({c:'backgrounds',n:'Mesh Gradient Background',d:'Soft multi-colour mesh gradient made from layered radial gradients.',l:'Easy',s:'.cl-mesh',p:'full',
h:`<section class="cl-mesh"><h2>Mesh gradients</h2></section>`,
css:`.cl-mesh{min-height:340px;display:grid;place-items:center;color:#151719;background-color:#B9F36B;background-image:radial-gradient(at 10% 20%,#A78BFA 0,transparent 50%),radial-gradient(at 80% 10%,#7dd3fc 0,transparent 45%),radial-gradient(at 70% 90%,#F5C76B 0,transparent 50%),radial-gradient(at 20% 85%,#B9F36B 0,transparent 55%)}
.cl-mesh h2{font-size:40px;margin:0}`});

R({c:'backgrounds',n:'Animated Mesh Gradient',d:'Mesh gradient where colour spots drift slowly for a living background.',l:'Medium',s:'.cl-amesh',p:'full',
h:`<section class="cl-amesh"><i></i><i></i><i></i><i></i><h2>Alive and moving</h2></section>`,
css:`.cl-amesh{position:relative;min-height:360px;display:grid;place-items:center;overflow:hidden;background:#151719;color:#fff}
.cl-amesh i{position:absolute;width:55%;aspect-ratio:1;border-radius:50%;filter:blur(70px);opacity:.75;animation:cl-amesh 14s ease-in-out infinite alternate}
.cl-amesh i:nth-child(1){background:#B9F36B;top:-20%;left:-10%}
.cl-amesh i:nth-child(2){background:#A78BFA;top:-10%;right:-15%;animation-delay:-4s}
.cl-amesh i:nth-child(3){background:#7dd3fc;bottom:-30%;left:20%;animation-delay:-8s}
.cl-amesh i:nth-child(4){background:#f0abfc;bottom:-20%;right:-10%;animation-delay:-2s}
.cl-amesh h2{position:relative;font-size:42px;margin:0}
@keyframes cl-amesh{to{transform:translate(18%,14%) scale(1.15)}}
@media (prefers-reduced-motion:reduce){.cl-amesh i{animation:none}}`});

R({c:'backgrounds',n:'Noise Grain Overlay',d:'Subtle film-grain texture over a gradient for a premium, tactile look.',l:'Easy',s:'.cl-grain',p:'full',
h:`<section class="cl-grain"><h2>Grainy gradients</h2></section>`,
css:`.cl-grain{position:relative;min-height:320px;display:grid;place-items:center;background:linear-gradient(135deg,#A78BFA,#151719 60%,#B9F36B);color:#fff;overflow:hidden}
.cl-grain::after{content:"";position:absolute;inset:0;opacity:.35;mix-blend-mode:overlay;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.cl-grain h2{position:relative;font-size:40px;margin:0}`});

R({c:'backgrounds',n:'Grid Lines Background',d:'Fine square grid fading out toward the edges. Techy and clean.',l:'Easy',s:'.cl-gridbg',p:'full',
h:`<section class="cl-gridbg"><h2>Built for builders</h2></section>`,
css:`.cl-gridbg{min-height:320px;display:grid;place-items:center;color:#F5F5F0;background-color:#151719;background-image:linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px);background-size:40px 40px;-webkit-mask:radial-gradient(ellipse at center,#000 40%,transparent 80%);mask:radial-gradient(ellipse at center,#000 40%,transparent 80%)}
.cl-gridbg h2{font-size:40px;margin:0}`});

/* ================= NAVIGATION (new) ================= */
R({c:'navigation',n:'Mega Menu',d:'Wide dropdown menu with columns, icons and a featured promo card.',l:'Advanced',s:'.cl-mega',p:'full',
h:`<nav class="cl-mega"><b>codely<span>_</span></b><ul><li class="has"><button aria-expanded="false">Products ▾</button>
<div class="pn"><div class="col"><h6>Build</h6><a href="#">🧱 Page builder</a><a href="#">🧩 Components</a><a href="#">🎨 Themes</a></div><div class="col"><h6>Grow</h6><a href="#">📈 Analytics</a><a href="#">✉️ Email</a><a href="#">🤝 Affiliates</a></div><a href="#" class="promo"><small>NEW</small><b>AI Page Builder</b><span>Describe it, get a page.</span></a></div></li>
<li><a href="#">Pricing</a></li><li><a href="#">Docs</a></li></ul></nav><div class="cl-mega-sp"></div>`,
css:`.cl-mega{position:relative;display:flex;align-items:center;gap:30px;padding:14px 24px;background:#22272B;border-bottom:1px solid #343A3F;color:#F5F5F0}
.cl-mega b span{color:#B9F36B}
.cl-mega ul{display:flex;gap:6px;list-style:none;margin:0;padding:0}
.cl-mega ul>li>a,.cl-mega ul>li>button{display:block;padding:8px 12px;border-radius:8px;border:0;background:none;color:#F5F5F0;font:inherit;text-decoration:none;cursor:pointer}
.cl-mega ul>li>a:hover,.cl-mega ul>li>button:hover{background:#2B3136}
.cl-mega .pn{position:absolute;left:24px;right:24px;top:calc(100% + 8px);display:grid;grid-template-columns:1fr 1fr 1.2fr;gap:20px;padding:22px;border-radius:16px;background:#22272B;border:1px solid #343A3F;box-shadow:0 24px 60px rgba(0,0,0,.45);opacity:0;visibility:hidden;transform:translateY(-8px);transition:.2s;z-index:10}
.cl-mega .has:hover .pn,.cl-mega button[aria-expanded=true]+.pn{opacity:1;visibility:visible;transform:none}
.cl-mega h6{margin:0 0 8px;color:#92999F;font-size:12px;text-transform:uppercase;letter-spacing:.08em}
.cl-mega .col a{display:block;padding:8px;border-radius:8px;color:#F5F5F0;text-decoration:none;font-size:14px}.cl-mega .col a:hover{background:#2B3136}
.cl-mega .promo{display:grid;align-content:end;gap:2px;padding:18px;border-radius:12px;background:linear-gradient(135deg,rgba(185,243,107,.25),rgba(167,139,250,.25));color:#F5F5F0;text-decoration:none}
.cl-mega .promo small{color:#B9F36B;font-weight:700}.cl-mega .promo span{color:#92999F;font-size:13px}
.cl-mega-sp{height:260px;background:#151719}
@media(max-width:640px){.cl-mega .pn{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.cl-mega,.cl-mega *,.cl-mega::before,.cl-mega::after,.cl-mega *::before,.cl-mega *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-mega .has>button').forEach(function(b){b.onclick=function(){b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')};document.addEventListener('keydown',function(e){if(e.key==='Escape')b.setAttribute('aria-expanded','false')})})})();`});

R({c:'navigation',n:'Collapsible Sidebar Layout',d:'App sidebar with icons and labels that collapses to icons only.',l:'Medium',s:'.cl-csb',p:'full',
h:`<div class="cl-csb"><aside><button class="tg" aria-label="Collapse sidebar" aria-expanded="true">⇤</button><a href="#" class="on"><i>🏠</i><span>Dashboard</span></a><a href="#"><i>📄</i><span>Pages</span></a><a href="#"><i>📊</i><span>Analytics</span></a><a href="#"><i>⚙️</i><span>Settings</span></a></aside><main><h3>Dashboard</h3><p>Main content area.</p></main></div>`,
css:`.cl-csb{display:flex;min-height:340px;background:#151719;color:#F5F5F0}
.cl-csb aside{width:210px;padding:12px;background:#22272B;border-right:1px solid #343A3F;display:flex;flex-direction:column;gap:4px;transition:width .3s;overflow:hidden}
.cl-csb.mini aside{width:64px}
.cl-csb .tg{align-self:flex-end;width:32px;height:32px;border-radius:8px;border:1px solid #343A3F;background:none;color:#92999F;cursor:pointer;margin-bottom:8px;transition:transform .3s}
.cl-csb.mini .tg{transform:rotate(180deg);align-self:center}
.cl-csb aside a{display:flex;align-items:center;gap:12px;padding:10px;border-radius:10px;color:#92999F;text-decoration:none;white-space:nowrap}
.cl-csb aside a i{font-style:normal;flex:none;width:20px;text-align:center}
.cl-csb aside a.on,.cl-csb aside a:hover{background:#2B3136;color:#F5F5F0}.cl-csb aside a.on{box-shadow:inset 3px 0 #B9F36B}
.cl-csb span{transition:opacity .2s}.cl-csb.mini span{opacity:0}
.cl-csb main{flex:1;padding:24px}.cl-csb main p{color:#92999F}
@media (prefers-reduced-motion:reduce){.cl-csb,.cl-csb *,.cl-csb::before,.cl-csb::after,.cl-csb *::before,.cl-csb *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){document.querySelectorAll('.cl-csb').forEach(function(w){var b=w.querySelector('.tg');b.onclick=function(){var m=w.classList.toggle('mini');b.setAttribute('aria-expanded',!m);b.setAttribute('aria-label',m?'Expand sidebar':'Collapse sidebar')}})})();`});

R({c:'navigation',n:'Bottom Mobile Tab Bar',d:'App-style bottom navigation for mobile with an active indicator.',l:'Easy',s:'.cl-btab',
h:`<nav class="cl-btab" aria-label="Main"><a href="#" class="on" aria-current="page"><i>🏠</i>Home</a><a href="#"><i>🔍</i>Search</a><a href="#"><i>➕</i>Create</a><a href="#"><i>❤️</i>Saved</a><a href="#"><i>👤</i>Profile</a></nav>`,
css:`.cl-btab{display:flex;width:360px;max-width:100%;padding:8px;border-radius:20px;background:#22272B;border:1px solid #343A3F}
.cl-btab a{flex:1;display:grid;justify-items:center;gap:2px;padding:6px 0;color:#92999F;font-size:11px;text-decoration:none;position:relative}
.cl-btab i{font-style:normal;font-size:20px;filter:grayscale(1);transition:.2s}
.cl-btab a.on{color:#B9F36B}.cl-btab a.on i{filter:none;transform:translateY(-2px)}
.cl-btab a.on::after{content:"";position:absolute;bottom:-4px;width:5px;height:5px;border-radius:50%;background:#B9F36B}
@media (prefers-reduced-motion:reduce){.cl-btab,.cl-btab *,.cl-btab::before,.cl-btab::after,.cl-btab *::before,.cl-btab *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
@media(max-width:480px){.cl-btab{max-width:100%}.cl-btab,.cl-btab *{box-sizing:border-box}}`,
js:`(function(){document.querySelectorAll('.cl-btab').forEach(function(n){n.querySelectorAll('a').forEach(function(a){a.onclick=function(e){e.preventDefault();n.querySelectorAll('a').forEach(function(x){x.classList.toggle('on',x===a);x.toggleAttribute('aria-current',x===a)})}})})})();`});

/* ================= BUTTONS / TEXT / HOVER / CARDS / MODALS (new) ================= */
R({c:'buttons',n:'Glass Button',d:'Frosted translucent button that looks great over images and gradients.',l:'Easy',s:'.cl-gbtn',
h:`<div class="cl-gbtn-bg"><a href="#" class="cl-gbtn">Explore Collection</a></div>`,
css:`.cl-gbtn-bg{padding:40px;border-radius:20px;background:linear-gradient(135deg,#A78BFA,#B9F36B)}
.cl-gbtn{display:inline-block;padding:14px 28px;border-radius:12px;background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#fff;font-weight:700;text-decoration:none;transition:background .2s,transform .2s;text-shadow:0 1px 2px rgba(0,0,0,.2)}
.cl-gbtn:hover{background:rgba(255,255,255,.3);transform:translateY(-2px)}
@media (prefers-reduced-motion:reduce){.cl-gbtn,.cl-gbtn *,.cl-gbtn::before,.cl-gbtn::after,.cl-gbtn *::before,.cl-gbtn *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'buttons',n:'Animated Gradient Border Button',d:'Button with a rotating conic-gradient border.',l:'Medium',s:'.cl-rgb',
h:`<a href="#" class="cl-rgb"><span>Start building</span></a>`,
css:`@property --cl-rgb-a{syntax:"<angle>";initial-value:0deg;inherits:false}
.cl-rgb{display:inline-block;padding:2px;border-radius:12px;background:conic-gradient(from var(--cl-rgb-a),#B9F36B,#A78BFA,#151719,#B9F36B);animation:cl-rgb 3s linear infinite;text-decoration:none}
.cl-rgb span{display:block;padding:13px 26px;border-radius:10px;background:#151719;color:#F5F5F0;font-weight:700}
@keyframes cl-rgb{to{--cl-rgb-a:360deg}}`});

R({c:'buttons',n:'Spinner to Success Button',d:'Submit button that shows a spinner, then a success tick.',l:'Medium',s:'.cl-lbtn',
h:`<button class="cl-lbtn"><span class="t">Save changes</span></button>`,
css:`.cl-lbtn{position:relative;min-width:170px;padding:14px 24px;border:0;border-radius:10px;background:#B9F36B;color:#151719;font:inherit;font-weight:700;cursor:pointer;transition:background .3s}
.cl-lbtn.busy .t{visibility:hidden}
.cl-lbtn.busy::after{content:"";position:absolute;top:50%;left:50%;width:18px;height:18px;margin:-9px 0 0 -9px;border:2.5px solid #151719;border-top-color:transparent;border-radius:50%;animation:cl-lbtn .7s linear infinite}
.cl-lbtn.done{background:#A78BFA}
@keyframes cl-lbtn{to{transform:rotate(360deg)}}`,
js:`(function(){document.querySelectorAll('.cl-lbtn').forEach(function(b){var t=b.querySelector('.t'),o=t.textContent;b.onclick=function(){if(b.classList.contains('busy'))return;b.classList.add('busy');b.setAttribute('aria-busy','true');
setTimeout(function(){b.classList.remove('busy');b.removeAttribute('aria-busy');b.classList.add('done');t.textContent='✓ Saved';setTimeout(function(){b.classList.remove('done');t.textContent=o},1800)},1400)}})})();`});

R({c:'text',n:'Gradient Animated Headline',d:'Headline with a flowing lime-to-violet gradient fill.',l:'Easy',s:'.cl-gah',
h:`<h2 class="cl-gah">Make your pages unforgettable</h2>`,
css:`.cl-gah{font-size:clamp(28px,5vw,48px);font-weight:800;line-height:1.1;background:linear-gradient(90deg,#B9F36B,#A78BFA,#7dd3fc,#B9F36B);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:cl-gah 6s linear infinite;margin:0}
@keyframes cl-gah{to{background-position:300% 0}}`});

R({c:'text',n:'Scramble Text Reveal',d:'Letters scramble through random characters before settling on the real text.',l:'Medium',s:'.cl-scr',
h:`<h2 class="cl-scr" data-text="ACCESS GRANTED">ACCESS GRANTED</h2>`,
css:`.cl-scr{font:800 clamp(26px,5vw,44px) 'JetBrains Mono',monospace;color:#B9F36B;letter-spacing:.05em;margin:0;cursor:pointer}
@media (prefers-reduced-motion:reduce){.cl-scr,.cl-scr *,.cl-scr::before,.cl-scr::after,.cl-scr *::before,.cl-scr *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var ch='!<>-_\\\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ';document.querySelectorAll('.cl-scr').forEach(function(el){var tx=el.dataset.text;function run(){if((window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)){el.textContent=tx;return}var f=0;var t=setInterval(function(){el.textContent=tx.split('').map(function(c,i){return i<f/3||c===' '?c:ch[Math.random()*ch.length|0]}).join('');if(f/3>=tx.length)clearInterval(t);f++},30)}run();el.addEventListener('mouseenter',run)})})();`});

R({c:'text',n:'Outline Fill on Hover Text',d:'Big outlined text that fills with colour from left to right on hover.',l:'Easy',s:'.cl-ofh',
h:`<a href="#" class="cl-ofh" data-text="CONTACT">CONTACT</a>`,
css:`.cl-ofh{position:relative;font-size:clamp(40px,9vw,90px);font-weight:900;color:transparent;-webkit-text-stroke:1.5px #92999F;text-decoration:none;line-height:1}
.cl-ofh::before{content:attr(data-text);position:absolute;inset:0;color:#B9F36B;-webkit-text-stroke:0;width:0;overflow:hidden;white-space:nowrap;transition:width .5s ease}
.cl-ofh:hover::before,.cl-ofh:focus-visible::before{width:100%}
@media (prefers-reduced-motion:reduce){.cl-ofh,.cl-ofh *,.cl-ofh::before,.cl-ofh::after,.cl-ofh *::before,.cl-ofh *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'hover',n:'Image Zoom with Caption Slide',d:'Image zooms gently while a caption panel slides up from the bottom.',l:'Easy',s:'.cl-izc',
h:`<figure class="cl-izc"><img src="{{IMG}}" alt="Workspace"><figcaption><b>Workspace Pack</b><span>12 templates</span></figcaption></figure>`,
css:`.cl-izc{position:relative;width:320px;margin:0;border-radius:16px;overflow:hidden}
.cl-izc img{width:100%;display:block;aspect-ratio:4/3;object-fit:cover;transition:transform .6s}
.cl-izc figcaption{position:absolute;left:0;right:0;bottom:0;padding:16px;background:linear-gradient(transparent,rgba(21,23,25,.95));color:#F5F5F0;transform:translateY(100%);transition:transform .4s}
.cl-izc b{display:block}.cl-izc span{color:#B9F36B;font-size:13px}
.cl-izc:hover img{transform:scale(1.08)}.cl-izc:hover figcaption{transform:none}
@media (prefers-reduced-motion:reduce){.cl-izc,.cl-izc *,.cl-izc::before,.cl-izc::after,.cl-izc *::before,.cl-izc *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'hover',n:'Border Draw on Hover',d:'Border lines draw themselves around the box on hover.',l:'Medium',s:'.cl-bdraw',
h:`<a href="#" class="cl-bdraw">Hover to draw</a>`,
css:`.cl-bdraw{position:relative;display:inline-block;padding:18px 34px;color:#F5F5F0;text-decoration:none;font-weight:700;background:linear-gradient(#B9F36B,#B9F36B) top left/0 2px no-repeat,linear-gradient(#B9F36B,#B9F36B) top right/2px 0 no-repeat,linear-gradient(#B9F36B,#B9F36B) bottom right/0 2px no-repeat,linear-gradient(#B9F36B,#B9F36B) bottom left/2px 0 no-repeat;transition:background-size .2s linear}
.cl-bdraw:hover,.cl-bdraw:focus-visible{background-size:100% 2px,2px 100%,100% 2px,2px 100%;transition-duration:.25s}
@media (prefers-reduced-motion:reduce){.cl-bdraw,.cl-bdraw *,.cl-bdraw::before,.cl-bdraw::after,.cl-bdraw *::before,.cl-bdraw *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'cards',n:'Flip Card 3D',d:'Card flips over in 3D on hover to reveal details on the back.',l:'Medium',s:'.cl-flip',
h:`<div class="cl-flip" tabindex="0"><div class="in"><div class="f"><b>🚀</b><h4>Launch Pack</h4></div><div class="b"><p>Everything you need for launch day: countdowns, banners, and urgency.</p><a href="#">View pack</a></div></div></div>`,
css:`.cl-flip{width:240px;height:280px;perspective:1000px}
.cl-flip .in{position:relative;width:100%;height:100%;transition:transform .7s;transform-style:preserve-3d}
.cl-flip:hover .in,.cl-flip:focus .in{transform:rotateY(180deg)}
.cl-flip .f,.cl-flip .b{position:absolute;inset:0;border-radius:18px;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:grid;place-content:center;text-align:center;padding:22px}
.cl-flip .f{background:#22272B;border:1px solid #343A3F;color:#F5F5F0}.cl-flip .f b{font-size:48px}
.cl-flip .b{background:#B9F36B;color:#151719;transform:rotateY(180deg)}
.cl-flip .b a{margin-top:12px;color:#151719;font-weight:700}
@media (prefers-reduced-motion:reduce){.cl-flip,.cl-flip *,.cl-flip::before,.cl-flip::after,.cl-flip *::before,.cl-flip *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`});

R({c:'cards',n:'Glow Border Product Card',d:'Product card with an animated glowing gradient edge on hover.',l:'Medium',s:'.cl-gbc',
h:`<article class="cl-gbc"><img src="{{IMG}}" alt=""><div><h4>Pro UI Kit</h4><p>250+ components</p><b>$49</b></div></article>`,
css:`.cl-gbc{position:relative;width:260px;border-radius:18px;background:#22272B;color:#F5F5F0;isolation:isolate}
.cl-gbc::before{content:"";position:absolute;inset:-2px;border-radius:20px;background:linear-gradient(135deg,#B9F36B,#A78BFA,#B9F36B);background-size:200% 200%;z-index:-1;opacity:0;transition:opacity .3s;animation:cl-gbc 3s linear infinite}
.cl-gbc::after{content:"";position:absolute;inset:0;border-radius:18px;background:#22272B;z-index:-1}
.cl-gbc:hover::before{opacity:1;filter:blur(1px)}
.cl-gbc img{width:100%;aspect-ratio:16/10;object-fit:cover;border-radius:18px 18px 0 0;display:block}
.cl-gbc div{padding:16px}.cl-gbc h4{margin:0}.cl-gbc p{margin:4px 0 8px;color:#92999F}.cl-gbc b{color:#B9F36B;font-size:20px}
@keyframes cl-gbc{to{background-position:200% 200%}}`});

R({c:'modals',n:'Slide-in Side Drawer',d:'Off-canvas drawer that slides in from the right with a backdrop. Escape closes.',l:'Medium',s:'.cl-sdr',
h:`<button class="cl-sdr-open">Open cart</button><div class="cl-sdr" aria-hidden="true" inert><div class="bk"></div><aside role="dialog" aria-modal="true" aria-label="Your cart"><header><h4>Your cart</h4><button class="x" aria-label="Close">×</button></header><p>2 items &middot; $96</p><a href="#">Checkout</a></aside></div>`,
css:`.cl-sdr-open{padding:12px 20px;border-radius:10px;border:0;background:#B9F36B;color:#151719;font:inherit;font-weight:700;cursor:pointer}
.cl-sdr{position:fixed;inset:0;z-index:9999;pointer-events:none}
.cl-sdr .bk{position:absolute;inset:0;background:rgba(0,0,0,.5);opacity:0;transition:opacity .3s}
.cl-sdr aside{position:absolute;top:0;right:0;bottom:0;width:320px;max-width:88vw;padding:22px;background:#22272B;border-left:1px solid #343A3F;color:#F5F5F0;transform:translateX(100%);transition:transform .35s cubic-bezier(.2,.9,.3,1)}
.cl-sdr.on{pointer-events:auto}.cl-sdr.on .bk{opacity:1}.cl-sdr.on aside{transform:none}
.cl-sdr header{display:flex;justify-content:space-between;align-items:center}.cl-sdr h4{margin:0;font-size:18px}
.cl-sdr .x{border:0;background:none;color:#92999F;font-size:26px;cursor:pointer}
.cl-sdr p{color:#92999F}.cl-sdr a{display:block;text-align:center;padding:13px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
@media (prefers-reduced-motion:reduce){.cl-sdr,.cl-sdr *,.cl-sdr::before,.cl-sdr::after,.cl-sdr *::before,.cl-sdr *::after{transition-duration:.01ms!important;transition-delay:0ms!important;animation-duration:.01ms!important;animation-delay:0ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`,
js:`(function(){var d=document.querySelector('.cl-sdr'),o=document.querySelector('.cl-sdr-open');if(!d)return;function set(v){d.classList.toggle('on',v);d.setAttribute('aria-hidden',!v);if(v)d.removeAttribute('inert');else d.setAttribute('inert','');if(v)d.querySelector('.x').focus();else o.focus()}
o.onclick=function(){set(true)};d.querySelector('.x').onclick=function(){set(false)};d.querySelector('.bk').onclick=function(){set(false)};document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.classList.contains('on'))set(false)})})();`});

R({c:'modals',n:'Exit Intent Discount Popup',d:'Popup that appears when the mouse leaves toward the top of the window, once per visit.',l:'Medium',s:'.cl-exit',
h:`<div class="cl-exit" role="dialog" aria-modal="true" aria-labelledby="cl-exit-h" hidden><div class="bx"><button class="x" aria-label="Close">×</button><h3 id="cl-exit-h">Wait! Don't leave empty-handed</h3><p>Take 15% off your first order.</p><b>CODELY15</b><a href="#">Claim discount</a></div></div><p class="cl-exit-hint">Move your mouse out the top of the preview ↑</p>`,
css:`.cl-exit{position:fixed;inset:0;background:rgba(0,0,0,.6);display:grid;place-items:center;z-index:9999;padding:16px}
.cl-exit[hidden]{display:none}
.cl-exit .bx{position:relative;width:360px;max-width:100%;padding:30px;border-radius:20px;background:#22272B;border:1px solid #343A3F;color:#F5F5F0;text-align:center;animation:cl-exit .35s cubic-bezier(.2,1.3,.4,1)}
@keyframes cl-exit{from{opacity:0;transform:scale(.9)}}
.cl-exit .x{position:absolute;top:10px;right:14px;border:0;background:none;color:#92999F;font-size:24px;cursor:pointer}
.cl-exit h3{margin:0 0 8px}.cl-exit p{color:#92999F;margin:0 0 14px}
.cl-exit b{display:inline-block;padding:8px 16px;border:2px dashed #B9F36B;border-radius:10px;color:#B9F36B;letter-spacing:.1em;margin-bottom:16px}
.cl-exit a{display:block;padding:13px;border-radius:10px;background:#B9F36B;color:#151719;font-weight:700;text-decoration:none}
.cl-exit-hint{color:#92999F}`,
js:`(function(){var p=document.querySelector('.cl-exit');if(!p)return;var shown=false;function close(){p.hidden=true}
document.addEventListener('mouseout',function(e){if(!shown&&!e.relatedTarget&&e.clientY<10){shown=true;p.hidden=false;p.querySelector('.x').focus()}});
p.querySelector('.x').onclick=close;p.addEventListener('click',function(e){if(e.target===p)close()});document.addEventListener('keydown',function(e){if(e.key==='Escape')close()})})();`});
