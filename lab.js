/* Codely Lab — immersive component laboratory layer
   Loaded before app.js. Sets window.CL_LAB for the app to call. */
(function(){
"use strict";

var A; // API from app.js, set in init()
var cleanups=[];
var revealObs,pauseObs;
var trapEl,trapPrev;
var mascotInstances=[];
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var audioCtx;
var mx=0,my=0;
var idleTimer;
var popEl; // mascot pop element

/* ===== EVENT BUS ===== */
var bus={};
var Codely={
  on:function(ev,fn){(bus[ev]=bus[ev]||[]).push(fn)},
  off:function(ev,fn){if(bus[ev])bus[ev]=bus[ev].filter(function(f){return f!==fn})},
  emit:function(ev,data){(bus[ev]||[]).forEach(function(fn){try{fn(data)}catch(e){}})}
};
window.Codely=Codely;

/* ===== PREFERENCES ===== */
function lsg(k,fb){try{var v=localStorage.getItem(k);return v===null?fb:JSON.parse(v)}catch(e){return fb}}
function lss(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}

function getMotion(){return lsg('codely-motion',null)}
function setMotion(v){
  lss('codely-motion',v);
  var h=document.documentElement;
  if(v==='reduce')h.setAttribute('data-motion','reduce');
  else if(v==='full')h.setAttribute('data-motion','full');
  else h.removeAttribute('data-motion');
  syncToggles();
}
function isReduced(){
  var m=getMotion();
  if(m==='reduce')return true;
  if(m==='full')return false;
  return window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
}

function getXray(){return lsg('codely-xray',false)}
function setXray(v){
  lss('codely-xray',v);
  document.documentElement.setAttribute('data-xray',v?'on':'off');
  syncToggles();
  refreshXrayIframes();
}

function getSound(){return lsg('codely-sound',false)}
function getSoundVolume(){var v=Number(lsg('codely-sound-volume',35));return isFinite(v)?Math.max(0,Math.min(100,v)):35}
function setSoundVolume(v){lss('codely-sound-volume',Math.max(0,Math.min(100,Number(v)||0)));syncToggles()}
function setSound(v){lss('codely-sound',!!v);syncToggles();if(v){var ctx=getAudioCtx();if(ctx&&ctx.state==='suspended'&&ctx.resume)ctx.resume().then(function(){playSound('on')}).catch(function(){})}}

function getIntroSeen(){return lsg('codely-intro-seen',false)}
function setIntroSeen(){lss('codely-intro-seen',true)}

// Apply prefs on load
(function(){
  var m=getMotion();
  if(m)document.documentElement.setAttribute('data-motion',m);
  if(getXray())document.documentElement.setAttribute('data-xray','on');
})();

/* ===== SOUND ===== */
function getAudioCtx(){
  if(!audioCtx){try{audioCtx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
  return audioCtx;
}
var SOUNDS={
  copy:{f:880,d:.08,t:'square'},
  tick:{f:1200,d:.04,t:'sine'},
  flip:{f:440,d:.12,t:'triangle'},
  on:{f:660,d:.06,t:'sine'},
  off:{f:330,d:.06,t:'sine'}
};
function playSound(type){
  if(!getSound())return;
  var ctx=getAudioCtx();if(!ctx)return;
  if(ctx.state==='suspended'&&ctx.resume){ctx.resume().then(function(){playSound(type)}).catch(function(){});return}
  try{
    var s=SOUNDS[type]||SOUNDS.tick;
    var osc=ctx.createOscillator();
    var gain=ctx.createGain();
    osc.type=s.t;osc.frequency.value=s.f;
    gain.gain.setValueAtTime(0.18*(getSoundVolume()/100),ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+s.d);
    osc.connect(gain);gain.connect(ctx.destination);
    osc.start();osc.stop(ctx.currentTime+s.d+0.01);
  }catch(e){}
}

/* ===== MASCOT IMAGE (3D brand mascot) ===== */
var MASCOT_SRC='mascot.webp';
var MASCOT_RATIO=312/440; /* width / height of the artwork */
function mascotSVG(w,h){
  /* kept the old name so every caller keeps working; now returns the 3D image */
  h=h||128;
  var wd=Math.round(h*MASCOT_RATIO);
  return '<span class="bot bot3d" style="--bh:'+h+'px">'
    +'<img class="bot-img" src="'+MASCOT_SRC+'" alt="" width="'+wd+'" height="'+h+'" draggable="false" decoding="async">'
    +'<span class="fx" aria-hidden="true"></span>'
    +'</span>';
}

/* ===== MASCOT ENGINE ===== */
var STATE_PRIORITY={sleeping:0,idle:1,waiting:2,explaining:3,'pointing-left':4,'pointing-right':4,'pointing-up':4,'pointing-down':4,thinking:5,coding:6,celebrating:7,confused:8,welcome:9,goodbye:10,startup:11,shutdown:11};
var ALL_STATES=Object.keys(STATE_PRIORITY);

function CodelyMascot(container,opts){
  if(!container||typeof container.querySelector!=='function'){
    opts=opts||container||{};
    container=document.createElement('div');
    container.className='codely-mascot';
    if(!opts.size&&opts.w)opts.size=opts.w<=70?'sm':opts.w>=150?'lg':'md';
  }
  opts=opts||{};
  this.el=container;
  this.size=opts.size||'md';
  this.direction=opts.direction||'right';
  this.interactive=opts.interactive!==false;
  this.loop=!!opts.loop;
  this.intensity=opts.intensity||1;
  this.speed=opts.speed||1;
  this.onComplete=opts.onAnimationComplete||null;
  this.state='idle';
  this.queue=[];
  this.playing=false;
  this.destroyed=false;
  this.blinkTimer=null;
  this.idleTimer=null;
  this._pauseObs=null;
  this._paused=false;

  var sizes={sm:70,md:128,lg:220};
  var sh=sizes[this.size]||128;
  this.el.innerHTML=mascotSVG(0,sh);
  this.svg=this.el.querySelector('.bot');
  if(this.direction==='left')this.svg.classList.add('flip');

  this._setupBlink();
  this._setupPause();

  if(opts.autoPlay!==false){
    this.setState(opts.state||'idle');
  }
  mascotInstances.push(this);
}
CodelyMascot.prototype={
  play:function(state,opts){
    opts=opts||{};
    var pri=STATE_PRIORITY[state]||0;
    var curPri=STATE_PRIORITY[this.state]||0;
    if(opts.queue){this.queue.push({state:state,opts:opts});return}
    if(pri<curPri&&this.playing&&!opts.force)return;
    this._applyState(state,opts.loop);
  },
  _applyState:function(state,loop){
    if(this.destroyed)return;
    var prev=this.state;
    this.state=state;
    this.playing=true;
    var svg=this.svg;if(!svg)return;
    ALL_STATES.forEach(function(s){svg.classList.remove('st-'+s)});
    svg.classList.add('st-'+state);
    // expression changes
    this._setExpression(state);
    // timed states auto-return to idle
    var self=this;
    clearTimeout(this._stateTimer);
    var dur=this._stateDuration(state);
    if(dur>0&&!loop){
      this._stateTimer=setTimeout(function(){
        self.playing=false;
        if(self.queue.length){
          var next=self.queue.shift();
          self.play(next.state,next.opts);
        }else{
          self._applyState('idle',false);
        }
        if(self.onComplete)self.onComplete(state);
      },dur/self.speed);
    }
  },
  _setExpression:function(){ /* 3D image: expressions are done with CSS state animations */ },
  _stateDuration:function(s){
    var d={welcome:2500,thinking:3000,coding:4000,explaining:3000,celebrating:2000,confused:2500,goodbye:2000,startup:1500,shutdown:1500,waiting:5000};
    return(d[s]||0)*this.intensity;
  },
  _setupBlink:function(){},
  _setupTracking:function(){},
  _setupPause:function(){
    if(!('IntersectionObserver' in window))return;
    var self=this;
    self._pauseObs=new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        self._paused=!e.isIntersecting;
        if(self._paused){
          self.svg.classList.add('paused');
        }else{
          self.svg.classList.remove('paused');
        }
      });
    });
    self._pauseObs.observe(self.el);
  },
  stop:function(){
    this.playing=false;this.queue=[];
    clearTimeout(this._stateTimer);
    this._applyState('idle',false);
  },
  setState:function(s){this._applyState(s,this.loop)},
  destroy:function(){
    this.destroyed=true;
    clearTimeout(this.blinkTimer);
    clearTimeout(this._stateTimer);
    clearTimeout(this.idleTimer);
    if(this._pauseObs)this._pauseObs.disconnect();
    var idx=mascotInstances.indexOf(this);
    if(idx>-1)mascotInstances.splice(idx,1);
  }
};

// Idle sleep behavior
function resetIdleTimer(){
  clearTimeout(idleTimer);
  mascotInstances.forEach(function(m){
    if(m.state==='sleeping')m.setState('idle');
  });
  idleTimer=setTimeout(function(){
    mascotInstances.forEach(function(m){
      if(m.state==='idle'&&!m._paused)m.setState('sleeping');
    });
  },60000);
}
document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;resetIdleTimer()});
document.addEventListener('keydown',function(){resetIdleTimer()});

/* ===== FOCUS TRAP ===== */
function trapOpen(el){
  trapEl=el;trapPrev=document.activeElement;
  var focusable=el.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
  if(focusable.length)focusable[0].focus();
}
function trapClose(){
  trapEl=null;
  if(trapPrev)try{trapPrev.focus()}catch(e){}
}
document.addEventListener('keydown',function(e){
  if(!trapEl||e.key!=='Tab')return;
  var foc=[].slice.call(trapEl.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])'));
  if(!foc.length)return;
  var first=foc[0],last=foc[foc.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
});

/* ===== BOOT INTRO ===== */
function showBoot(onDone){
  if(getIntroSeen()&&location.hash){onDone();return}
  document.body.classList.add('booting');
  var reduced=isReduced();
  var div=document.createElement('div');
  div.className='boot'+(reduced?' static':' run');
  div.setAttribute('role','dialog');
  div.setAttribute('aria-modal','true');
  div.setAttribute('aria-label','Codely boot sequence');
  div.innerHTML='<div class="boot-in">'
    +'<div class="boot-term"><div class="boot-bar"><i></i><i></i><i></i><span>terminal</span></div>'
    +'<div class="boot-body">'
    +'<p class="bl b0"><span class="pr">$</span> codely init <span class="dim">--lab</span></p>'
    +'<p class="bl b1"><span class="ok">✓</span> Loading '+((window.CL_R&&window.CL_R.length)||178)+' components…</p>'
    +'<p class="bl b2"><span class="ok">✓</span> Design system ready</p>'
    +'<p class="bl b3"><span class="ok">✓</span> Lab environment online <span class="cur"></span></p>'
    +'<div class="boot-prog"><i></i></div>'
    +'</div></div>'
    +'<div class="boot-hello">'+mascotSVG(84,98)+'<div><strong style="font-size:20px">Welcome to Codely</strong><p style="color:var(--mute);margin:4px 0 0">Your component laboratory is ready.</p></div></div>'
    +'<button class="btn pri boot-enter" id="boot-go">Enter the Lab</button>'
    +'</div>'
    +'<div class="boot-opts">'
    +'<button class="btn sm ghost" id="boot-skip">Skip intro</button>'
    +'<button class="btn sm ghost" id="boot-simple">Simple mode</button>'
    +'</div>';
  document.body.appendChild(div);
  trapOpen(div);

  function finish(){
    setIntroSeen();
    div.setAttribute('aria-hidden','true');
    div.setAttribute('inert','');
    div.classList.add('out');
    document.body.classList.remove('booting');
    trapClose();
    setTimeout(function(){div.remove();onDone()},600);
  }
  div.querySelector('#boot-go').onclick=finish;
  div.querySelector('#boot-skip').onclick=finish;
  var simpleBtn=div.querySelector('#boot-simple');
  simpleBtn.onclick=function(){
    var active=simpleBtn.classList.toggle('active');
    if(active){
      setMotion('reduce');
      div.className='boot static';
      simpleBtn.setAttribute('aria-pressed','true');
    }else{
      setMotion('full');
      div.className='boot run';
      simpleBtn.setAttribute('aria-pressed','false');
    }
  };
  div.addEventListener('keydown',function(e){if(e.key==='Escape')finish()});
  if(reduced){
    // static mode — enter button is immediately usable
  }
}
function replayBoot(){
  lss('codely-intro-seen',false);
  showBoot(function(){});
}

/* ===== REVEAL HELPER ===== */
function setupReveals(root){
  if(!('IntersectionObserver' in window))return;
  var els=(root||document).querySelectorAll('[data-fade],.ln,[data-draw]');
  if(!els.length)return;
  if(revealObs)revealObs.disconnect();
  revealObs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){
        e.target.classList.add('in');
        revealObs.unobserve(e.target);
      }
    });
  },{threshold:0.15});
  els.forEach(function(el){revealObs.observe(el)});
  cleanups.push(function(){if(revealObs)revealObs.disconnect()});
}

function wrapHeadings(root){
  var hd=(root||document).querySelectorAll('.page-h h1,.sec-h h2,.eh h2,.hsec-h h2,.lhero h1,.xhead h1,.fcta h2');
  hd.forEach(function(h){
    if(h.querySelector('.ln'))return;
    var lines=h.innerHTML.split(/<br\s*\/?>/i);
    h.innerHTML=lines.map(function(l){return '<span class="ln"><span>'+l+'</span></span>'}).join('');
  });
}

/* ===== PARALLAX ===== */
function setupParallax(root){
  if(isReduced())return;
  if(window.matchMedia&&window.matchMedia('(pointer:coarse)').matches)return;
  var items=(root||document).querySelectorAll('[data-depth]');
  if(!items.length)return;
  var cx=window.innerWidth/2,cy=window.innerHeight/2;
  var running=true;
  function tick(){
    if(!running)return;
    items.forEach(function(el){
      var d=parseFloat(el.getAttribute('data-depth'))||0;
      var tx=(mx-cx)*d/100;
      var ty=(my-cy)*d/100;
      el.style.transform='translate('+tx.toFixed(1)+'px,'+ty.toFixed(1)+'px)';
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  cleanups.push(function(){running=false;items.forEach(function(el){el.style.transform=''})});
}

/* ===== OFFSCREEN PAUSE ===== */
function setupOffscreenPause(root){
  if(!('IntersectionObserver' in window))return;
  var els=(root||document).querySelectorAll('.lhero,.marq,.editor,.fscroll,.show,.fcta');
  if(!els.length)return;
  if(pauseObs)pauseObs.disconnect();
  pauseObs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      e.target.classList.toggle('paused',!e.isIntersecting);
    });
  });
  els.forEach(function(el){pauseObs.observe(el)});
  cleanups.push(function(){if(pauseObs)pauseObs.disconnect()});
}

/* ===== X-RAY ===== */
var XR_MAP={
  '.rcard':{name:'Recipe Card',states:'default, hover, focus',a11y:'Keyboard navigable, labeled',responsive:'Stack on mobile'},
  '.btn':{name:'Button',states:'default, hover, focus, active, disabled',a11y:'Focusable, labeled',responsive:'Min 44px touch target'},
  '.sb':{name:'Sidebar',states:'open, closed',a11y:'Navigation landmark',responsive:'Slides off-screen on mobile'},
  '.drawer':{name:'Generator Drawer',states:'open, closed',a11y:'Dialog role, focus trapped',responsive:'Full width on mobile'},
  '.top':{name:'Top Bar',states:'default',a11y:'Contains search and nav',responsive:'Burger menu on mobile'},
  '.chat':{name:'Chat Panel',states:'open, closed',a11y:'Dialog role',responsive:'Full width on mobile'},
  'iframe':{name:'Preview Frame',states:'loading, loaded',a11y:'Titled, sandboxed',responsive:'Responsive width'}
};

function xrayRefresh(){
  var layer=document.getElementById('xr-layer');
  if(!layer)return;
  layer.innerHTML='';
  if(!getXray())return;
  // 12-column grid
  var cols=document.createElement('div');
  cols.className='xr-cols';
  for(var i=0;i<12;i++)cols.appendChild(document.createElement('i'));
  layer.appendChild(cols);
}

var xrHoverTarget=null;
function xrayHover(e){
  if(!getXray())return;
  var panel=document.getElementById('xr-panel');
  if(!panel)return;
  var t=e.target.closest('.rcard,.btn.pri,.sb,.drawer,.top,.chat,iframe');
  if(t===xrHoverTarget)return;
  xrHoverTarget=t;
  if(!t){panel.querySelector('.xr-content').innerHTML='<p style="color:var(--dim)">Hover over an element to inspect it.</p>';return}
  var sel=Object.keys(XR_MAP).find(function(s){return t.matches(s)});
  var info=XR_MAP[sel]||{name:t.tagName.toLowerCase(),states:'default',a11y:'—',responsive:'—'};
  var rect=t.getBoundingClientRect();
  var cs=getComputedStyle(t);
  panel.querySelector('.xr-content').innerHTML='<h5>'+info.name+'</h5>'
    +'<dl><dt>Size</dt><dd>'+Math.round(rect.width)+'×'+Math.round(rect.height)+'px</dd>'
    +'<dt>Padding</dt><dd>'+cs.padding+'</dd>'
    +'<dt>Margin</dt><dd>'+cs.margin+'</dd>'
    +'<dt>Radius</dt><dd>'+cs.borderRadius+'</dd>'
    +'<dt>Font</dt><dd>'+cs.fontSize+' '+cs.fontFamily.split(',')[0]+'</dd>'
    +'<dt>States</dt><dd>'+info.states+'</dd>'
    +'<dt>A11y</dt><dd>'+info.a11y+'</dd>'
    +'<dt>Responsive</dt><dd>'+info.responsive+'</dd></dl>';
}

function refreshXrayIframes(){
  // refresh loaded preview iframes when xray toggles
  if(!A)return;
  var iframes=document.querySelectorAll('.rprev iframe[srcdoc],.prevstage iframe[srcdoc]');
  iframes.forEach(function(f){
    if(f.srcdoc)f.srcdoc=f.srcdoc; // force reload
  });
}

function previewExtras(){
  if(!getXray())return '';
  return '<style>.xr-outline *{outline:1px dashed rgba(167,139,250,.4)!important}.xr-outline *:hover{outline-color:rgba(185,243,107,.7)!important;position:relative}.xr-outline *:hover::after{content:attr(class);position:absolute;top:-18px;left:0;padding:1px 5px;background:#A78BFA;color:#151719;font:600 9px/1.4 monospace;border-radius:3px;white-space:nowrap;pointer-events:none;z-index:9999}</style>'
    +'<script>document.body.classList.add("xr-outline")<\/script>';
}

/* ===== SETTINGS POPOVER ===== */
function buildSettingsPopover(){
  var pop=document.createElement('div');
  pop.className='pop';
  pop.id='lab-pop';
  pop.innerHTML='<h3>SETTINGS</h3>'
    +'<button class="sw" role="switch" aria-checked="'+isReduced()+'" id="sw-motion"><div><span>Reduce motion</span><small>Simplify animations</small></div><i></i></button>'
    +'<button class="sw" role="switch" aria-checked="'+getXray()+'" id="sw-xray"><div><span>Design X-Ray</span><small>Inspect layout and tokens</small></div><i></i></button>'
    +'<button class="sw" role="switch" aria-checked="'+getSound()+'" id="sw-sound"><div><span>UI Sounds</span><small>Off by default; starts only after you opt in</small></div><i></i></button>'
    +'<label class="sound-volume" for="sound-volume">Sound volume <output id="sound-volume-out">'+getSoundVolume()+'%</output><input id="sound-volume" type="range" min="0" max="100" step="5" value="'+getSoundVolume()+'"></label>'
    +'<button class="btn sm ghost" id="sw-replay" style="margin-top:8px">Replay intro</button>';
  document.body.appendChild(pop);

  pop.querySelector('#sw-motion').onclick=function(){
    var now=isReduced();
    setMotion(now?'full':'reduce');
    this.setAttribute('aria-checked',String(!now));
  };
  pop.querySelector('#sw-xray').onclick=function(){
    var now=getXray();
    setXray(!now);
    this.setAttribute('aria-checked',String(!now));
  };
  pop.querySelector('#sw-sound').onclick=function(){
    var now=getSound();
    if(now)playSound('off');
    setSound(!now);
    this.setAttribute('aria-checked',String(!now));
  };
  pop.querySelector('#sound-volume').oninput=function(){setSoundVolume(this.value);pop.querySelector('#sound-volume-out').textContent=getSoundVolume()+'%';if(getSound())playSound('tick')};
  pop.querySelector('#sw-replay').onclick=function(){
    pop.classList.remove('on');
    replayBoot();
  };
  return pop;
}

function syncToggles(){
  var xrBtn=document.getElementById('xr-toggle');
  if(xrBtn)xrBtn.setAttribute('aria-pressed',String(getXray()));
  var sm=document.getElementById('sw-motion');
  if(sm)sm.setAttribute('aria-checked',String(isReduced()));
  var sx=document.getElementById('sw-xray');
  if(sx)sx.setAttribute('aria-checked',String(getXray()));
  var ss=document.getElementById('sw-sound');
  if(ss)ss.setAttribute('aria-checked',String(getSound()));
  // footer toggles
  var fm=document.getElementById('ft-motion');
  if(fm)fm.setAttribute('aria-checked',String(isReduced()));
  var fs=document.getElementById('ft-sound');
  if(fs)fs.setAttribute('aria-checked',String(getSound()));
}

/* ===== TOP BAR CONTROLS ===== */
function buildTopBarControls(){
  var top=document.querySelector('.top');
  if(!top||top.querySelector('.lab-ctl'))return;
  var ctl=document.createElement('div');
  ctl.className='lab-ctl';
  ctl.innerHTML='<button class="xr-btn" id="xr-toggle" aria-pressed="'+getXray()+'" title="Design X-Ray"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="8" cy="8" r="6"/><line x1="8" y1="2" x2="8" y2="14"/><line x1="2" y1="8" x2="14" y2="8"/><circle cx="8" cy="8" r="2.5"/></svg><span>X-Ray</span></button>'
    +'<button class="gear" id="lab-gear" aria-expanded="false" aria-label="Quick preferences: motion, X-Ray and sound" title="Quick preferences"><svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3 5h7M14 5h1M3 13h1M8 13h7"/><circle cx="12" cy="5" r="2"/><circle cx="6" cy="13" r="2"/></svg></button>';

  // insert before the ask button
  var ask=top.querySelector('#ask-btn');
  if(ask)top.insertBefore(ctl,ask);
  else top.appendChild(ctl);

  ctl.querySelector('#xr-toggle').onclick=function(){setXray(!getXray())};
  var pop=buildSettingsPopover();
  ctl.querySelector('#lab-gear').onclick=function(){
    var open=pop.classList.toggle('on');
    this.setAttribute('aria-expanded',String(open));
  };
  document.addEventListener('click',function(e){
    if(!e.target.closest('#lab-gear')&&!e.target.closest('#lab-pop')){
      pop.classList.remove('on');
      var g=document.getElementById('lab-gear');
      if(g)g.setAttribute('aria-expanded','false');
    }
  });
}

/* ===== XRAY LAYER + PANEL ===== */
function buildXrayOverlay(){
  if(document.getElementById('xr-layer'))return;
  var layer=document.createElement('div');
  layer.className='xr-layer';layer.id='xr-layer';
  document.body.appendChild(layer);

  var panel=document.createElement('div');
  panel.className='xr-panel';panel.id='xr-panel';
  panel.innerHTML='<header><b>X-Ray Inspector</b></header><div class="xr-content"><p style="color:var(--dim)">Hover over an element to inspect it.</p></div>';
  document.body.appendChild(panel);

  document.addEventListener('mousemove',xrayHover);
  xrayRefresh();
}

/* ===== MASCOT POP ===== */
function showMascotPop(msg,dur){
  if(!popEl){
    popEl=document.createElement('div');
    popEl.className='bot-pop';
    popEl.innerHTML='<div class="bubble"></div>'+mascotSVG(60,70);
    document.body.appendChild(popEl);
  }
  var state=arguments.length>2&&arguments[2]?arguments[2]:'idle';
  var bot=popEl.querySelector('.bot');
  if(bot){ALL_STATES.forEach(function(s){bot.classList.remove('st-'+s)});bot.classList.add('st-'+state)}
  popEl.querySelector('.bubble').textContent=msg;
  popEl.classList.add('on');
  clearTimeout(popEl._t);
  popEl._t=setTimeout(function(){popEl.classList.remove('on')},dur||2500);
}

/* ===== ON COPY ===== */
function onCopy(btn){
  if(btn){
    var orig=btn.textContent;
    btn.classList.add('copied');
    btn.textContent='Copied ✓';
    setTimeout(function(){btn.classList.remove('copied');btn.textContent=orig},1800);
  }
  playSound('copy');
  showMascotPop('Copied! Paste away.',2500);
  Codely.emit('copy');
}

/* ===== PORTAL TRANSITION ===== */
function portalTo(hash,e){
  var portal=document.createElement('div');
  portal.className='portal';
  var r=e.currentTarget.getBoundingClientRect();
  portal.style.setProperty('--px',(r.left+r.width/2)+'px');
  portal.style.setProperty('--py',(r.top+r.height/2)+'px');
  document.body.appendChild(portal);
  requestAnimationFrame(function(){
    portal.classList.add('open');
    setTimeout(function(){
      location.hash=hash;
      portal.classList.add('fade');
      setTimeout(function(){portal.remove()},500);
    },600);
  });
}

/* ===== FLIP ID CARD ===== */
var A11Y_NOTES={
  buttons:'Interactive, keyboard focusable, needs visible focus state and aria-label for icon-only buttons.',
  images:'Requires alt text. Decorative images use alt="".',
  text:'Use semantic headings (h1-h6). Check color contrast ratio ≥ 4.5:1.',
  scroll:'Provide non-animated fallback. Respect prefers-reduced-motion.',
  rows:'Use semantic landmarks (section, article). Ensure logical reading order.',
  cards:'Card should be keyboard navigable. Interactive cards need role and label.',
  forms:'Labels required for all inputs. Error messages linked with aria-describedby.',
  backgrounds:'Decorative only. Ensure text contrast over backgrounds.',
  hover:'Provide keyboard equivalent. Never hide content behind hover-only.',
  navigation:'Use nav landmark. Indicate current page with aria-current.',
  modals:'Focus trap, Escape to close, aria-modal, return focus on close.',
  countdown:'Use aria-live for updates. Provide static fallback.',
  progress:'Use role=progressbar with aria-valuenow/min/max.',
  social:'Decorative ratings need aria-label for the value.',
  video:'Provide captions and transcript. Keyboard-accessible controls.',
  footers:'Use contentinfo landmark. Links should be descriptive.',
  dividers:'Decorative, use role=separator or aria-hidden.',
  loading:'Use aria-busy on container. Announce completion.'
};
(window.CL_CATS||[]).forEach(function(c){if(c.a11y)A11Y_NOTES[c.k]=c.a11y});

function buildIDCard(container,r){
  if(!A)return;
  var id=A.rid(r);
  if(r._loaded===false&&A.ensureRecipe){
    container.innerHTML='<div class="idc"><div class="face front" style="display:grid;place-items:center;min-height:320px"><span class="kick">Loading component…</span></div></div>';
    A.ensureRecipe(id).then(function(full){
      if(container.isConnected)buildIDCard(container,full);
    }).catch(function(error){
      container.innerHTML='<div class="xempty"><p>'+esc(error&&error.message?error.message:'Could not load component source.')+'</p></div>';
    });
    return;
  }
  var cat=A.CAT_MAP[r.c];
  var reduced=isReduced();
  container.innerHTML='<div class="idc'+(reduced?' rm':'')+'"><div class="idc-in">'
    +'<div class="face front">'
    +'<div class="idc-top"><span>COMPONENT ID</span><b>'+A.esc(cat?cat.n:r.c)+'</b></div>'
    +'<div class="idc-prev"><iframe sandbox="allow-scripts" title="'+A.esc(r.n)+' preview"></iframe></div>'
    +'<h3>'+A.esc(r.n)+'</h3>'
    +'<dl><dt>Category</dt><dd>'+A.esc(cat?cat.n:r.c)+'</dd>'
    +'<dt>Level</dt><dd>'+(r.l||'Easy')+'</dd>'
    +'<dt>Status</dt><dd style="color:var(--acc)">Stable</dd>'
    +'<dt>Version</dt><dd>v1.0</dd></dl>'
    +'<div class="row"><button class="btn pri" data-open="'+id+'">Preview</button>'
    +'<button class="btn" aria-pressed="false" id="idc-flip">Flip</button></div>'
    +'</div>'
    +'<div class="face back">'
    +'<div class="idc-top"><span>INSTALLATION</span><b>'+A.esc(r.n)+'</b></div>'
    +'<h4>Install</h4><pre>'+A.esc('1. Copy the code from the generator\n2. Paste HTML into your page\n3. Add CSS to your stylesheet\n'+(r.js?'4. Add JS before </body>':''))+'</pre>'
    +'<h4>Config</h4>'
    +'<dl><dt>Selector</dt><dd><code>'+(r.s||'.'+id)+'</code></dd>'
    +'<dt>Accent</dt><dd><code>--acc / #B9F36B</code></dd>'
    +'<dt>Level</dt><dd>'+(r.l||'Easy')+'</dd>'
    +'<dt>Layout</dt><dd>'+(r.p==='full'?'Full width':'Centered')+'</dd></dl>'
    +'<h4>Dependencies</h4><p>'+(recipeHasJs(r)?'Vanilla JavaScript':'None — CSS only')+'</p>'
    +'<h4>Accessibility</h4><p>'+(A11Y_NOTES[r.c]||'Follow WCAG guidelines.')+'</p>'
    +'<div class="row"><button class="btn pri" id="idc-copy-install">Copy Installation</button>'
    +'<button class="btn" aria-pressed="true" id="idc-flip-back">Flip back</button></div>'
    +'</div></div></div>';

  // load preview
  var iframe=container.querySelector('.face.front iframe');
  if(iframe)iframe.srcdoc=A.buildPreview(r,A.getBrand().acc,A.getBrand().ink);

  // flip
  var idc=container.querySelector('.idc');
  container.querySelector('#idc-flip').onclick=function(){
    idc.classList.add('flipped');
    this.setAttribute('aria-pressed','true');
    playSound('flip');
  };
  container.querySelector('#idc-flip-back').onclick=function(){
    idc.classList.remove('flipped');
    container.querySelector('#idc-flip').setAttribute('aria-pressed','false');
    playSound('flip');
  };
  // copy install
  container.querySelector('#idc-copy-install').onclick=function(){
    var text='/* '+r.n+' — Codely UI Library */\n'
      +'/* Selector: '+(r.s||'.'+id)+' */\n'
      +'/* Level: '+(r.l||'Easy')+' */\n\n'
      +'/* 1. Paste HTML into your page */\n'
      +'/* 2. Add CSS to your stylesheet */\n'
      +(r.js?'/* 3. Add JS before </body> */\n':'');
    var btn=this;
    A.copyText(text,id).then(function(done){if(done)onCopy(btn)});
  };

  // drag to flip (mouse)
  if(!reduced){
    var startX,dragging=false;
    var inner=container.querySelector('.idc-in');
    inner.addEventListener('mousedown',function(e){
      if(e.target.closest('button,a,iframe'))return;
      startX=e.clientX;dragging=true;idc.classList.add('dragging');
    });
    document.addEventListener('mousemove',function(e){
      if(!dragging)return;
      var dx=e.clientX-startX;
      var deg=Math.max(-180,Math.min(180,dx*0.5));
      inner.style.transform='rotateY('+deg+'deg)';
    });
    document.addEventListener('mouseup',function(){
      if(!dragging)return;
      dragging=false;idc.classList.remove('dragging');
      var cur=inner.style.transform;
      var match=cur.match(/rotateY\(([^)]+)deg\)/);
      var deg=match?parseFloat(match[1]):0;
      inner.style.transform='';
      if(Math.abs(deg)>60){
        idc.classList.toggle('flipped');
        playSound('flip');
      }
    });
  }
}

/* ===== FEATURED CAROUSEL DRAG ===== */
function setupCarouselDrag(scroll){
  var isDown=false,startX,sl;
  scroll.addEventListener('mousedown',function(e){
    if(e.target.closest('button,a'))return;
    isDown=true;scroll.classList.add('drag');
    startX=e.pageX-scroll.offsetLeft;sl=scroll.scrollLeft;
  });
  scroll.addEventListener('mouseleave',function(){isDown=false;scroll.classList.remove('drag')});
  scroll.addEventListener('mouseup',function(){isDown=false;scroll.classList.remove('drag')});
  scroll.addEventListener('mousemove',function(e){
    if(!isDown)return;e.preventDefault();
    scroll.scrollLeft=sl-(e.pageX-scroll.offsetLeft-startX);
  });
}


/* ================================================================
   PART 2 — VIEWS
   ================================================================ */

/* ---------- helpers used across views ---------- */
var R=window.CL_R||{};
var CATS=null,COLS=null; // filled from API in init

function getAllRecipes(){
  var arr=[];for(var k in R){
    var r=R[k];
    if(r&&typeof r==='object'){
      if(r.id==null)r.id=r.n?String(r.n).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,''):String(k);
      if(r.title==null)r.title=r.n||String(k);
      if(r.cat==null)r.cat=r.c;
      if(r.desc==null)r.desc=r.d;
      if(r.html==null)r.html=r.h;
    }
    arr.push(r);
  }return arr;
}
function recipesForCat(cat){
  return getAllRecipes().filter(function(r){return r.cat===cat});
}
function recipeHasJs(r){return r._hasJs!=null?r._hasJs:!!r.js}
function recipeHasMotion(r){return r._motion!=null?r._motion:Boolean(r.js||(r.css||'').indexOf('@keyframes')>-1)}

/* complexity score */
function cx(r){
  var l=(r.l||'Easy').toLowerCase();
  return l==='advanced'?'Advanced':l==='medium'?'Medium':'Simple';
}
function cxClass(r){var c=cx(r);return c==='Simple'?'g':c==='Medium'?'y':'r'}

/* tag extraction */
function tagsFor(r){
  var t=[];
  if(r.cat)t.push(r.cat);
  if(r.pf)r.pf.forEach(function(p){t.push(p)});
  t.push(cx(r));
  return t;
}

/* skeleton cards */
function skeletonCards(n){
  var h='';for(var i=0;i<n;i++)h+='<div class="card skel"><div class="rprev"></div><div class="rfoot"><div style="height:1em;width:60%;background:var(--s2);border-radius:4px"></div></div></div>';
  return h;
}

/* pagination helper */
function paginate(arr,page,per){
  var total=Math.ceil(arr.length/per);
  page=Math.max(1,Math.min(page,total));
  return {items:arr.slice((page-1)*per,page*per),page:page,total:total,count:arr.length};
}

/* build a recipe card (lab version) — same markup as the library cards so previews load */
function labCard(r,API){
  var id=r.id;
  var isFav=API.isFav&&API.isFav(id);
  var catName=(CATS&&CATS[r.cat])||r.cat||'';
  return '<div class="rcard lcard" data-id="'+esc(id)+'" tabindex="0" role="button" aria-label="Open '+esc(r.title)+'">'
    +'<div class="rprev"><iframe data-src="'+esc(id)+'" sandbox="allow-scripts" title="'+esc(r.title)+' preview" loading="lazy" tabindex="-1"></iframe></div>'
    +'<div class="rbody">'
    +'<div class="lc-meta"><span class="lc-cat">'+esc(catName)+'</span><span class="cx '+cxClass(r)+'">'+cx(r)+'</span></div>'
    +'<strong class="lc-title">'+esc(r.title)+'</strong>'
    +'<p>'+esc(r.desc||'')+'</p>'
    +'</div>'
    +'<div class="rfoot"><span class="lc-open">Open recipe &rarr;</span>'
    +'<button class="star'+(isFav?' on':'')+'" data-fav="'+esc(id)+'" aria-label="'+(isFav?'Remove from':'Add to')+' favorites"><svg viewBox="0 0 16 16" fill="'+(isFav?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.3"><polygon points="8,1.5 9.9,5.5 14.3,6 11.1,9 11.9,13.5 8,11.3 4.1,13.5 4.9,9 1.7,6 6.1,5.5"/></svg></button>'
    +'</div></div>';
}

/* ===== HOME VIEW ===== */
function viewHome(app,API){
  var all=getAllRecipes();
  var featured=all.filter(function(r){return r.p!=='full'}).slice(0,12);
  var catKeys=CATS?Object.keys(CATS):[];

  /* hero */
  var hero='<section class="lhero" aria-label="Hero">'
    +'<div class="scan"></div><div class="orb"></div><div class="orb2"></div>'
    +'<div class="hero-text">'
    +'<div class="status" data-fade><i></i><span>'+all.length+'+ components</span></div>'
    +'<h1 data-fade>A modern UI library<br>for <span class="grad">builders</span>.</h1>'
    +'<p class="lede" data-fade>Production-ready components, a fun developer experience, and Codely AI to help you design, code, and ship faster.</p>'
    +'<div class="ctas" data-fade>'
    +'<a class="btn pri hero-cta" href="#explore">Build with Codely <span aria-hidden="true">&rarr;</span></a>'
    +'<a class="btn hero-cta sec" href="#finder">Find My Component</a>'
    +'</div>'
    +'<div class="badges" data-fade>'
    +'<span class="badge"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1l1.8 3.6L14 5.8l-3 3 .7 4.2L8 11l-3.7 2 .7-4.2-3-3 4.2-1.2z"/></svg>Ask Codely AI</span>'
    +'<span class="badge"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="12" height="7" rx="1.5"/><rect x="4" y="2" width="8" height="6" rx="1.5"/></svg>'+catKeys.length+' Categories</span>'
    +'<span class="badge"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M5 12l-3-4 3-4"/><path d="M11 4l3 4-3 4"/></svg>Copy Code</span>'
    +'<span class="badge"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3l-7 7-3-3"/><path d="M3 13h10"/></svg>Ready to Paste</span>'
    +'</div>'
    +'</div>'
    +'<div class="stage">'
    +'<div class="grid" aria-hidden="true"></div>'
    +'<div class="editor" aria-hidden="true"><div class="ed-bar"><i></i><i></i><i></i><b>component.css</b></div>'
    +'<pre class="ed-code"><span class="k">import</span> { <span class="s">Button</span> } <span class="k">from</span> <span class="s">"codely-ui"</span>\n\n<span class="p">&lt;</span><span class="s">Button</span> <span class="k">variant</span>=<span class="s">"primary"</span><span class="p">&gt;</span>\n  Build faster\n<span class="p">&lt;/</span><span class="s">Button</span><span class="p">&gt;</span></pre>'
    +'<div class="ed-out"><div class="demo-btn">Build with Codely &rarr;</div><div class="demo-btn outline">Secondary</div></div>'
    +'</div>'
    +'<div class="fl f1" aria-hidden="true"><span class="swt"></span><small>Toggle</small></div>'
    +'<div class="fl f2" aria-hidden="true"><span class="stars">★★★★★</span><small>4.9</small></div>'
    +'<div class="fl f3" aria-hidden="true"><span class="mbar"><i></i></span><small>72%</small></div>'
    +'<div class="fl f4" aria-hidden="true"><span class="tgl"></span><small>Active</small></div>'
    +'<div class="hero-bot"><div id="hero-mascot"></div></div>'
    +'</div></section>';

  /* marquee */
  var mItems='';
  catKeys.forEach(function(c){mItems+='<li><a href="#cat/'+esc(c)+'">'+esc(CATS[c]||c)+'</a></li>'});
  var marq='<div class="marq" aria-label="Categories"><div class="marq-track"><ul>'+mItems+'</ul><ul aria-hidden="true">'+mItems.replace(/<a /g,'<a tabindex="-1" ')+'</ul></div></div>';

  /* featured carousel */
  var fCards='';
  featured.forEach(function(r){fCards+=labCard(r,API)});
  var feat='<section class="hsec"><div class="hsec-h"><div><span class="hk">Hand-picked</span><h2>Featured Components</h2><p>Live, ready-to-paste components our builders reach for first.</p></div>'
    +'<div class="hsec-acts"><div class="fnav"><button class="btn" data-fnav="-1" aria-label="Previous">&larr;</button><button class="btn" data-fnav="1" aria-label="Next">&rarr;</button></div><a class="btn" href="#explore">View all &rarr;</a></div></div>'
    +'<div class="fwrap"><div class="fscroll">'+fCards+'</div></div></section>';

  /* category grid */
  var cGrid='<section class="hsec"><div class="hsec-h"><div><span class="hk">'+catKeys.length+' categories</span><h2>Browse by Category</h2><p>Everything you need to build a high-converting page, grouped by job.</p></div><div class="hsec-acts"><a class="btn" href="#library">Code Library &rarr;</a></div></div><div class="cgrid hcats">';
  catKeys.forEach(function(c){
    var cnt=recipesForCat(c).length;
    cGrid+='<a class="ccard" href="#cat/'+esc(c)+'">'
      +'<span class="cc-ic">'+((API.CAT_MAP&&API.CAT_MAP[c]&&API.CAT_MAP[c].ic)||'')+'</span>'
      +'<span class="cc-txt"><span class="cc-name">'+esc(CATS[c]||c)+'</span>'
      +'<span class="cc-cnt">'+cnt+' recipes</span></span>'
      +'<span class="cc-go" aria-hidden="true">&rarr;</span></a>';
  });
  cGrid+='</div></section>';

  /* spotlight — random recipe ID card */
  var pool=all.filter(function(r){return r.p!=='full'});
  var spotR=pool[Math.floor(Math.random()*pool.length)]||all[0];
  var spotCat=(CATS&&CATS[spotR.cat])||spotR.cat;
  var spot='<section class="hsec"><div class="hsec-h"><div><span class="hk">Random pick</span><h2>Spotlight</h2><p>A different component every visit. Flip the card for install notes.</p></div></div>'
    +'<div class="spot"><div id="spot-card"></div>'
    +'<div class="spot-info"><span class="kick">'+esc(spotCat)+' &middot; '+esc(spotR.l||'Easy')+'</span>'
    +'<h3>'+esc(spotR.title)+'</h3>'
    +'<p>'+esc(spotR.desc||'A production-ready UI component.')+'</p>'
    +'<p class="spot-tip">Flip the card to see install steps, selector and accessibility notes. Every recipe works on Systeme.io, HighLevel, WordPress, Wix, Shopify, Webflow and more.</p>'
    +'<div class="spot-acts"><button class="btn pri" data-open-spot>Open recipe</button><a class="btn" href="#explore">Explore all &rarr;</a></div>'
    +'</div></div></section>';

  /* editorial showcase */
  var showItems=[
    {cls:'term',title:'Copy, Paste, Build',body:'Every component ships with copy-pasteable CSS and HTML. No build tools, no dependencies.'},
    {cls:'note',title:'Clean Developer-first UI',body:'Standards-first design. Framework-agnostic. Just paste and ship.'},
    {cls:'blue',title:'Accessibility Guidance',body:'Each recipe includes practical guidance while formal responsive and accessibility review continues.'},
    {cls:'stat',title:all.length+'+',body:'Components across '+catKeys.length+' categories, with an AI-enhanced workflow.'}
  ];
  var show='<section class="hsec"><div class="hsec-h"><div><span class="hk">Why Codely</span><h2>Built for builders</h2></div></div><div class="show">';
  showItems.forEach(function(s){
    show+='<div class="sc '+s.cls+'"><h3>'+s.title+'</h3><p>'+s.body+'</p></div>';
  });
  show+='</div></section>';

  /* CTA */
  var cta='<section class="fcta">'
    +'<div class="fcta-bot" aria-hidden="true">'+mascotSVG(96,112)+'</div>'
    +'<h2>Copy, paste, build.</h2>'
    +'<p>'+all.length+'+ production-ready components. Your friendly UI co-pilot is ready.</p>'
    +'<a class="door" href="#explore" data-portal="#explore">Build with Codely &rarr;</a></section>';

  /* footer */
  var foot='<footer class="lfoot">'
    +'<div><strong>codely<span style="color:#A78BFA">_</span></strong><p>UI Library &middot; '+all.length+'+ components</p></div>'
    +'<div><h4>Brand Notes</h4>'
    +'<div class="brand-notes">'
    +'<span class="bnote">Fun but credible</span>'
    +'<span class="bnote">Clean developer-first UI</span>'
    +'<span class="bnote">Copy, paste, build</span>'
    +'<span class="bnote">AI-enhanced workflow</span>'
    +'</div></div>'
    +'<div><h4>Quick Links</h4><div class="lbtns">'
    +'<a class="btn" href="#explore">Components</a>'
    +'<a class="btn" href="#playground">Playground</a>'
    +'<a class="btn" href="#finder">Find My Component</a>'
    +'</div></div></footer>';

  app.innerHTML=hero+marq+feat+cGrid+spot+show+cta+foot;

  /* post-render */
  var heroBot=document.getElementById('hero-mascot');
  if(heroBot){heroBot.innerHTML=mascotSVG(96,112);var hb=heroBot.querySelector('.bot');if(hb)hb.classList.add('float')}

  var spotEl=document.getElementById('spot-card');
  if(spotEl)buildIDCard(spotEl,spotR);
  var spotOpen=app.querySelector('[data-open-spot]');
  if(spotOpen)spotOpen.addEventListener('click',function(){if(API.openDrawer&&API.byId[spotR.id])API.openDrawer(API.byId[spotR.id])});

  var fscroll=app.querySelector('.fscroll');
  if(fscroll)setupCarouselDrag(fscroll);
  app.querySelectorAll('[data-fnav]').forEach(function(b){
    b.addEventListener('click',function(){
      if(!fscroll)return;
      var card=fscroll.querySelector('.lcard');
      var step=card?card.getBoundingClientRect().width+20:320;
      fscroll.scrollBy({left:step*parseInt(b.getAttribute('data-fnav'),10)*2,behavior:isReduced()?'auto':'smooth'});
    });
  });

  /* portal links */
  app.querySelectorAll('[data-portal]').forEach(function(a){
    a.addEventListener('click',function(e){
      e.preventDefault();portalTo(a.getAttribute('data-portal'),e);
    });
  });

  if(API.lazyPreviews)API.lazyPreviews();
  wrapHeadings(app);
  setupReveals(app);
  setupParallax(app);
  setupOffscreenPause(app);
  if(mascotInst)mascotInst.play('welcome');
}

/* ===== EXPLORE VIEW (Component Explorer) ===== */
function fuzzyScore(value,query){
  value=String(value||'').toLowerCase();query=String(query||'').toLowerCase().trim();
  if(!query)return 1;
  var exact=value.indexOf(query);
  if(exact>-1)return 100-exact;
  var words=value.split(/[^a-z0-9]+/).filter(Boolean);
  var tokens=query.split(/\s+/).filter(Boolean),score=0;
  function withinOneEdit(a,b){
    if(Math.abs(a.length-b.length)>1)return false;
    var i=0,j=0,edits=0;
    while(i<a.length&&j<b.length){
      if(a[i]===b[j]){i++;j++;continue}
      if(++edits>1)return false;
      if(a.length>b.length)i++;else if(b.length>a.length)j++;else{i++;j++}
    }
    if(i<a.length||j<b.length)edits++;
    return edits<=1;
  }
  for(var t=0;t<tokens.length;t++){
    var token=tokens[t],matched=false;
    for(var w=0;w<words.length;w++){
      if(words[w].indexOf(token)===0||(token.length>=4&&withinOneEdit(words[w],token))){matched=true;break}
    }
    if(!matched)return 0;
    score+=20;
  }
  return score;
}
function recipeSearchScore(r,query){
  if(!query)return 1;
  var cat=(CATS&&CATS[r.cat])||r.cat||'';
  var styles=(r._styles||[]).join(' '),tags=(r._tags||[]).join(' ');
  return fuzzyScore(r.title,query)*3+fuzzyScore(r.desc,query)*1.5+fuzzyScore(cat+' '+styles+' '+tags,query);
}
function viewExplore(app,API){
  var PER=24,page=1;
  var filterCat='all',filterCx='all',filterStyle='all',filterMotion='all',filterTech='all',search='';
  try{
    var ss=JSON.parse(sessionStorage.getItem('cl_xf')||'{}');
    if(ss.cat)filterCat=ss.cat;if(ss.cx)filterCx=ss.cx;
    if(ss.style)filterStyle=ss.style;if(ss.motion)filterMotion=ss.motion;if(ss.tech)filterTech=ss.tech;
    if(ss.q)search=ss.q;if(ss.p)page=ss.p;
    var qp=new URLSearchParams(location.search);
    if(qp.has('cat'))filterCat=qp.get('cat')||'all';
    if(qp.has('level'))filterCx=qp.get('level')||'all';
    if(qp.has('style'))filterStyle=qp.get('style')||'all';
    if(qp.has('motion'))filterMotion=qp.get('motion')||'all';
    if(qp.has('tech'))filterTech=qp.get('tech')||'all';
    if(qp.has('q'))search=qp.get('q')||'';
    if(qp.has('page'))page=Math.max(1,parseInt(qp.get('page'),10)||1);
  }catch(e){}

  function saveFilter(){
    try{
      sessionStorage.setItem('cl_xf',JSON.stringify({cat:filterCat,cx:filterCx,style:filterStyle,motion:filterMotion,tech:filterTech,q:search,p:page}));
      var params=new URLSearchParams();
      if(search)params.set('q',search);
      if(filterCat!=='all')params.set('cat',filterCat);
      if(filterCx!=='all')params.set('level',filterCx);
      if(filterStyle!=='all')params.set('style',filterStyle);
      if(filterMotion!=='all')params.set('motion',filterMotion);
      if(filterTech!=='all')params.set('tech',filterTech);
      if(page>1)params.set('page',String(page));
      var destination=location.hash.indexOf('#component/')===0?location.hash:'#explore';
      history.replaceState(null,'',location.pathname+(params.toString()?'?'+params.toString():'')+destination);
    }catch(e){}
  }

  function filtered(){
    var all=getAllRecipes();
    if(filterCat!=='all')all=all.filter(function(r){return r.cat===filterCat});
    if(filterCx!=='all')all=all.filter(function(r){return cx(r)===filterCx});
    if(filterStyle!=='all')all=all.filter(function(r){return(r._styles||[]).indexOf(filterStyle)>-1});
    if(filterMotion!=='all')all=all.filter(function(r){return filterMotion==='animated'?recipeHasMotion(r):!recipeHasMotion(r)});
    if(filterTech!=='all')all=all.filter(function(r){return filterTech==='javascript'?recipeHasJs(r):!recipeHasJs(r)});
    return all.map(function(r){return{r:r,score:recipeSearchScore(r,search)}})
      .filter(function(item){return item.score>0})
      .sort(function(a,b){return b.score-a.score||a.r.title.localeCompare(b.r.title)})
      .map(function(item){return item.r});
  }

  /* static shell: built once so the search box keeps focus while typing */
  var catKeys=CATS?Object.keys(CATS):[];
  var chips='<button class="chip" data-xc="all">All</button>';
  catKeys.forEach(function(c){
    chips+='<button class="chip" data-xc="'+esc(c)+'">'+esc(CATS[c]||c)+'</button>';
  });
  var styleSet={};
  getAllRecipes().forEach(function(r){(r._styles||[]).forEach(function(style){if(style!=='unclassified')styleSet[style]=true})});
  var styleOptions='<option value="all">All styles</option>'+Object.keys(styleSet).sort().map(function(style){
    return '<option value="'+esc(style)+'">'+esc(style.charAt(0).toUpperCase()+style.slice(1))+'</option>';
  }).join('');
  app.innerHTML='<div class="xhead"><div><span class="kick">Lab</span><h1>Component Explorer</h1></div></div>'
    +'<div class="xbar">'
    +'<div class="xrow">'
    +'<label class="xsearch"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="8.5" cy="8.5" r="6"/><line x1="13" y1="13" x2="18" y2="18"/></svg>'
    +'<input type="search" placeholder="Search components…" value="'+esc(search)+'" aria-label="Search components"></label>'
    +'<label class="xsel">Level <select aria-label="Complexity" data-xfilter="level">'
    +'<option value="all">All levels</option><option value="Simple">Simple</option><option value="Medium">Medium</option><option value="Advanced">Advanced</option>'
    +'</select></label>'
    +'<label class="xsel">Style <select aria-label="Design style" data-xfilter="style">'+styleOptions+'</select></label>'
    +'<label class="xsel">Motion <select aria-label="Motion" data-xfilter="motion"><option value="all">Any motion</option><option value="animated">Animated</option><option value="static">Static</option></select></label>'
    +'<label class="xsel">Code <select aria-label="Code type" data-xfilter="tech"><option value="all">Any code</option><option value="css">CSS only</option><option value="javascript">JavaScript</option></select></label>'
    +'</div>'
    +'<div class="chips-x" role="group" aria-label="Category">'+chips+'</div>'
    +'</div>'
    +'<div class="xmeta" id="x-meta"></div>'
    +'<div class="rgrid" id="x-grid"></div><div id="x-pager"></div>';

  var si=app.querySelector('.xsearch input');
  var sel=app.querySelector('[data-xfilter=level]');
  var styleSel=app.querySelector('[data-xfilter=style]');
  var motionSel=app.querySelector('[data-xfilter=motion]');
  var techSel=app.querySelector('[data-xfilter=tech]');
  sel.value=filterCx;
  styleSel.value=filterStyle;
  motionSel.value=filterMotion;
  techSel.value=filterTech;

  function render(){
    var list=filtered();
    var pg=paginate(list,page,PER);
    page=pg.page;saveFilter();

    app.querySelectorAll('[data-xc]').forEach(function(b){
      b.setAttribute('aria-pressed',b.getAttribute('data-xc')===filterCat?'true':'false');
    });
    document.getElementById('x-meta').innerHTML='<span><strong>'+pg.count+'</strong> components'+(filterCat!=='all'?' in '+esc(CATS[filterCat]||filterCat):'')+'</span>'
      +(pg.total>1?'<span>Page '+pg.page+' of '+pg.total+'</span>':'');

    var cards='';
    if(pg.items.length===0){
      cards='<div class="xempty"><p>No components match your filters.</p><button class="btn pri" id="x-clear">Clear filters</button></div>';
    } else {
      pg.items.forEach(function(r){cards+=labCard(r,API)});
    }
    document.getElementById('x-grid').innerHTML=cards;

    var pager='';
    if(pg.total>1){
      pager='<div class="pager">';
      if(pg.page>1)pager+='<button class="btn" data-xp="'+(pg.page-1)+'">&larr; Prev</button>';
      for(var i=1;i<=pg.total;i++)pager+='<button class="btn" data-xp="'+i+'"'+(i===pg.page?' aria-current="page"':'')+'>'+i+'</button>';
      if(pg.page<pg.total)pager+='<button class="btn" data-xp="'+(pg.page+1)+'">Next &rarr;</button>';
      pager+='</div>';
    }
    var pgEl=document.getElementById('x-pager');pgEl.innerHTML=pager;
    pgEl.querySelectorAll('[data-xp]').forEach(function(b){
      b.addEventListener('click',function(){page=parseInt(b.getAttribute('data-xp'),10);render();app.scrollIntoView({block:'start'})});
    });
    var clr=document.getElementById('x-clear');
    if(clr)clr.addEventListener('click',function(){
      filterCat='all';filterCx='all';filterStyle='all';filterMotion='all';filterTech='all';search='';
      si.value='';sel.value='all';styleSel.value='all';motionSel.value='all';techSel.value='all';page=1;render();
    });

    if(API.lazyPreviews)API.lazyPreviews();
  }

  var debounce;
  si.addEventListener('input',function(){
    clearTimeout(debounce);
    debounce=setTimeout(function(){search=si.value.trim();page=1;render()},200);
  });
  sel.addEventListener('change',function(){filterCx=sel.value;page=1;render()});
  styleSel.addEventListener('change',function(){filterStyle=styleSel.value;page=1;render()});
  motionSel.addEventListener('change',function(){filterMotion=motionSel.value;page=1;render()});
  techSel.addEventListener('change',function(){filterTech=techSel.value;page=1;render()});
  app.querySelectorAll('[data-xc]').forEach(function(b){
    b.addEventListener('click',function(){filterCat=b.getAttribute('data-xc');page=1;render()});
  });

  render();
  wrapHeadings(app);
  setupReveals(app);
  if(mascotInst)mascotInst.play('explaining');
}

/* ===== FINDER VIEW (Find My Component wizard) ===== */
function viewFinder(app,API){
  var questions=[
    {q:'What are you building?',key:'kind',opts:[
      {v:'cta',l:'Calls to action',d:'Buttons, countdowns, popups'},
      {v:'layout',l:'Page layout',d:'Rows, sections, footers, dividers'},
      {v:'content',l:'Content blocks',d:'Text, cards, images, video'},
      {v:'capture',l:'Lead capture',d:'Forms and opt-ins'},
      {v:'trust',l:'Trust & proof',d:'Testimonials, progress, social'},
      {v:'motion',l:'Motion & effects',d:'Scroll, hover, backgrounds, loaders'}
    ]},
    {q:'Which page is it for?',key:'page',opts:[
      {v:'sales',l:'Sales page',d:'Convert visitors'},
      {v:'optin',l:'Opt-in page',d:'Collect emails'},
      {v:'webinar',l:'Webinar page',d:'Registrations'},
      {v:'any',l:'Any page',d:'General website'}
    ]},
    {q:'Where will you use it?',key:'framework',opts:[
      {v:'any',l:'Not sure yet',d:'Show portable options'},
      {v:'html',l:'HTML / CSS / JS',d:'Standalone source'},
      {v:'react',l:'React or Next.js',d:'Codely conversion available'},
      {v:'tailwind',l:'Tailwind CSS',d:'Only recipes with reviewed Tailwind source'},
      {v:'systeme',l:'Systeme.io',d:'Portable source and manual installation guide'}
    ]},
    {q:'How complex can it be?',key:'complexity',opts:[
      {v:'any',l:'Any level',d:'Show everything'},
      {v:'Simple',l:'Simple',d:'CSS only, quick paste'},
      {v:'Medium',l:'Medium',d:'A few moving parts'},
      {v:'Advanced',l:'Advanced',d:'Uses JavaScript'}
    ]},
    {q:'What matters most?',key:'priority',opts:[
      {v:'quick',l:'Quick to implement',d:'Fewest lines'},
      {v:'visual',l:'Visual impact',d:'Eye-catching motion'},
      {v:'accessible',l:'Accessibility',d:'Plain, robust markup'},
      {v:'any',l:'No preference',d:'Balanced'}
    ]}
  ];

  var KIND_MAP={
    cta:['buttons','countdown','modals'],
    layout:['rows','footers','dividers','navigation'],
    content:['text','cards','images','video'],
    capture:['forms','modals'],
    trust:['social','progress','cards'],
    motion:['scroll','hover','backgrounds','loading']
  };
  (window.CL_CATS||[]).forEach(function(c){if(c.kind&&KIND_MAP[c.kind])KIND_MAP[c.kind].push(c.k)});
  var PAGE_MAP={
    sales:['buttons','countdown','social','cards','progress'],
    optin:['forms','modals','buttons','progress'],
    webinar:['countdown','video','forms','social']
  };

  var step=0,answers={};

  function score(r){
    var s=0,a=answers,why=[];
    if(a.framework==='tailwind'&&!r.tw)return{s:0,why:[]};
    if(a.framework&&a.framework!=='any'){
      s+=1;
      why.push(a.framework==='tailwind'?'Reviewed Tailwind source':a.framework==='systeme'?'Portable manual install':a.framework==='react'?'React conversion available':'Standalone source');
    }
    if(a.kind&&KIND_MAP[a.kind]&&KIND_MAP[a.kind].indexOf(r.cat)>-1){s+=4;why.push(CATS[r.cat]||r.cat)}
    if(a.page&&PAGE_MAP[a.page]&&PAGE_MAP[a.page].indexOf(r.cat)>-1){s+=2;why.push('Fits '+a.page+' page')}
    if(a.complexity&&a.complexity!=='any'&&cx(r)===a.complexity){s+=2;why.push(a.complexity)}
    if(a.priority==='quick'&&!recipeHasJs(r)){s+=1;why.push('CSS only')}
    if(a.priority==='visual'&&recipeHasMotion(r)){s+=1;why.push('Animated')}
    if(a.priority==='accessible'&&!recipeHasJs(r)){s+=1;why.push('No JS needed')}
    return {s:s,why:why};
  }

  function shell(main,side){
    app.innerHTML='<div class="xhead"><div><span class="kick">Lab</span><h1>Find My Component</h1></div></div>'
      +'<div class="fdr"><div>'+main+'</div><aside class="fres">'+side+'</aside></div>';
  }

  function sideGuide(text){
    return '<div class="guide">'+mascotSVG(70,90)+'<p>'+text+'</p></div>'
      +'<div class="fsteps">'+questions.map(function(q,i){
        var ans=answers[q.key];var lbl='';
        if(ans)q.opts.forEach(function(o){if(o.v===ans)lbl=o.l});
        return '<div class="fstep'+(i===step?' now':'')+(ans?' done':'')+'"><b>'+(i+1)+'</b><span>'+esc(q.q)+'</span>'+(lbl?'<em>'+esc(lbl)+'</em>':'')+'</div>';
      }).join('')+'</div>';
  }

  function renderStep(){
    if(step>=questions.length){renderResults();return}
    var q=questions[step];
    var h='<div class="fprog" aria-hidden="true"><i style="width:'+(step/questions.length*100)+'%"></i></div>'
      +'<fieldset class="fq"><legend><b>'+(step+1)+'/'+questions.length+'</b>'+esc(q.q)+'</legend><div class="rc">';
    q.opts.forEach(function(o){
      h+='<label><input type="radio" name="'+q.key+'" value="'+o.v+'"'+(answers[q.key]===o.v?' checked':'')+'>'
        +'<span>'+esc(o.l)+'<small>'+esc(o.d)+'</small></span></label>';
    });
    h+='</div></fieldset>';
    if(step>0)h+='<button class="btn" id="f-back">&larr; Back</button>';
    shell(h,sideGuide('Answer five quick questions and I will rank compatible recipes for your page.'));

    app.querySelectorAll('input[type=radio]').forEach(function(inp){
      inp.addEventListener('change',function(){
        answers[q.key]=inp.value;
        step++;
        renderStep();
        if(mascotInst)mascotInst.play('thinking');
      });
    });
    var back=document.getElementById('f-back');
    if(back)back.addEventListener('click',function(){step--;renderStep()});
    wrapHeadings(app);setupReveals(app);
  }

  function renderResults(){
    var all=getAllRecipes();
    var scored=all.map(function(r){var x=score(r);return{r:r,s:x.s,why:x.why}}).filter(function(x){return x.s>0});
    scored.sort(function(a,b){return b.s-a.s});
    var top=scored.slice(0,12);
    var max=top.length?top[0].s:1;

    var h='<div class="fprog" aria-hidden="true"><i style="width:100%"></i></div>'
      +'<div class="fq"><h2 class="fres-h">Your matches</h2><p class="fsub">Found '+scored.length+' components that fit. Here are the top '+top.length+'.</p>';
    if(top.length===0){
      h+='<p>No strong matches. <a href="#explore">Browse all components</a>.</p>';
    } else {
      top.forEach(function(x){
        var r=x.r;
        h+='<div class="fitem" data-id="'+esc(r.id)+'" tabindex="0" role="button">'
          +'<div><strong>'+esc(r.title)+'</strong><small>'+esc(r.desc||'')+'</small>'
          +'<div class="why">'+x.why.map(function(w){return '<i>'+esc(w)+'</i>'}).join('')+'</div></div>'
          +'<span class="fsc">'+Math.round(x.s/max*100)+'%</span></div>';
      });
    }
    h+='</div><div class="facts"><button class="btn" id="f-restart">Start over</button><a class="btn pri" href="#explore">Open Explorer</a></div>';
    shell(h,sideGuide('Nice! Click any match to open its live preview and code.'));

    app.querySelectorAll('.fitem').forEach(function(el){
      function open(){var r=API.byId&&API.byId[el.getAttribute('data-id')];if(r&&API.openDrawer)API.openDrawer(r)}
      el.addEventListener('click',open);
      el.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
    });
    var rst=document.getElementById('f-restart');
    if(rst)rst.addEventListener('click',function(){step=0;answers={};renderStep()});
    wrapHeadings(app);setupReveals(app);
    if(mascotInst)mascotInst.play('celebrating');
  }

  renderStep();
}

/* ===== PLAYGROUND OVERRIDE ===== */
function viewPlayground(app,API,recipeId,workspace){
  /* no recipe given: let the original Free Code playground render */
  if(!recipeId)return false;
  var isRemix=workspace==='remix';
  var r=API.byId&&API.byId[recipeId];
  if(!r){
    app.innerHTML='<div class="xempty"><p>That component could not be found.</p><a class="btn pri" href="#explore">Back to Explorer</a></div>';
    return true;
  }
  if(r._loaded===false&&API.ensureRecipe){
    app.innerHTML='<div class="xempty"><p>Loading component source…</p></div>';
    API.ensureRecipe(recipeId).then(function(full){
      var activeRoute=isRemix?'remix':'playground';
      if(location.hash.indexOf(activeRoute)===1)viewPlayground(app,API,full._id||recipeId,workspace);
    }).catch(function(error){
      app.innerHTML='<div class="xempty"><p>'+esc(error&&error.message?error.message:'Could not load component source.')+'</p><a class="btn pri" href="#explore">Back to Explorer</a></div>';
    });
    return true;
  }
  getAllRecipes();
  var brand=(API.brand)||{acc:'#B9F36B',ink:'#151719'};
  var state={acc:brand.acc||'#B9F36B',bg:'#22272B',w:'100%'};
  var SW=['#B9F36B','#A78BFA','#38bdf8','#F5C76B','#FF7777'];

  var tabs='<div class="tabs" role="tablist">'
    +'<button class="tab" data-tab="config" role="tab" aria-selected="true">Configurator</button>'
    +'<button class="tab" data-tab="code" role="tab" aria-selected="false">Free Code</button>'
    +'</div>';

  var sw='';SW.forEach(function(c){sw+='<button type="button" style="background:'+c+'" data-acc="'+c+'" aria-label="Accent '+c+'" aria-pressed="'+(c.toLowerCase()===state.acc.toLowerCase())+'"></button>'});
  var cfg='<div class="cfg-ctl" id="pg-config">'
    +'<div><span class="l">Accent colour</span><div class="colrow">'+sw+'<input type="color" id="pg-acc" value="'+esc(state.acc)+'" aria-label="Custom accent"></div></div>'
    +'<fieldset><legend>Preview background</legend><div class="opts">'
    +'<label><input type="radio" name="pgbg" value="#22272B" checked><span>Dark</span></label>'
    +'<label><input type="radio" name="pgbg" value="#ffffff"><span>Light</span></label>'
    +'<label><input type="radio" name="pgbg" value="#151719"><span>Charcoal</span></label>'
    +'</div></fieldset>'
    +'<fieldset><legend>Viewport</legend><div class="opts">'
    +'<label><input type="radio" name="pgw" value="100%" checked><span>Desktop</span></label>'
    +'<label><input type="radio" name="pgw" value="768px"><span>Tablet</span></label>'
    +'<label><input type="radio" name="pgw" value="375px"><span>Mobile</span></label>'
    +'</div></fieldset>'
    +'</div>';

  var code='<div class="cfg-ctl" id="pg-code" hidden>'
    +'<label class="l" for="pg-html">HTML</label><textarea id="pg-html" class="pg-ta" rows="6" spellcheck="false">'+esc(r.h||'')+'</textarea>'
    +'<label class="l" for="pg-css">CSS</label><textarea id="pg-css" class="pg-ta" rows="10" spellcheck="false">'+esc(r.css||'')+'</textarea>'
    +'<label class="l" for="pg-js">JS</label><textarea id="pg-js" class="pg-ta" rows="5" spellcheck="false">'+esc(r.js||'')+'</textarea>'
    +'<button class="btn pri" id="pg-apply">Apply changes</button></div>';

  var pv='<div class="cfg-out"><div class="pv" id="pg-pv"><div class="prevstage"><iframe id="pg-iframe" title="Preview" sandbox="allow-scripts"></iframe></div></div>'
    +'<div class="cfg-acts">'
    +'<button class="btn pri" id="pg-copy">Copy code</button>'
    +(isRemix?'<button class="btn" id="pg-save">Save remix</button><a class="btn" href="#playground/'+esc(recipeId)+'">Open in Playground</a>':'<a class="btn" href="#remix/'+esc(recipeId)+'">Remix component</a>')
    +'<button class="btn" id="pg-open">Open in generator</button>'
    +'<button class="btn" id="pg-fs">Fullscreen</button>'
    +'</div></div>';

  app.innerHTML='<div class="xhead"><div><span class="kick">'+(isRemix?'Codely Remix':'Playground')+'</span><h1>'+esc(r.title)+'</h1>'
    +(isRemix?'<p>Shape a local variation, preview the real output, then continue in Playground or copy the generated code.</p>':'')+'</div>'
    +'</div>'
    +tabs+'<div class="cfg"><div>'+cfg+code+'</div>'+pv+'</div>';

  function swap(code,acc){
    if(!code)return code;
    return code.replace(/#a3ff12/gi,acc).replace(/#B9F36B/gi,acc);
  }
  function current(){
    var free=!document.getElementById('pg-code').hidden;
    var h=free?document.getElementById('pg-html').value:(r.h||'');
    var css=free?document.getElementById('pg-css').value:(r.css||'');
    var js=free?document.getElementById('pg-js').value:(r.js||'');
    return {h:swap(h,state.acc),css:swap(css,state.acc),js:js};
  }
  function updatePreview(){
    var c=current();
    var full=r.p==='full';
    var doc='<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{box-sizing:border-box;margin:0}body{background:'+state.bg+';color:'+(state.bg==='#ffffff'?'#151719':'#F5F5F0')+';font:15px/1.5 Inter,system-ui,sans-serif;min-height:100vh;'+(full?'':'display:flex;align-items:center;justify-content:center;padding:24px')+'}'+c.css+'</style></head><body>'
      +c.h+(c.js?'<script>'+c.js+'<\/script>':'')+previewExtras()+'</body></html>';
    var iframe=document.getElementById('pg-iframe');
    if(iframe){iframe.style.width=state.w;iframe.style.margin='0 auto';iframe.style.display='block';iframe.srcdoc=doc}
  }

  app.querySelectorAll('.tab').forEach(function(t){
    t.addEventListener('click',function(){
      app.querySelectorAll('.tab').forEach(function(x){x.setAttribute('aria-selected','false')});
      t.setAttribute('aria-selected','true');
      var which=t.getAttribute('data-tab');
      document.getElementById('pg-config').hidden=which!=='config';
      document.getElementById('pg-code').hidden=which!=='code';
      updatePreview();
    });
  });
  app.querySelectorAll('[data-acc]').forEach(function(b){
    b.addEventListener('click',function(){
      state.acc=b.getAttribute('data-acc');document.getElementById('pg-acc').value=state.acc;
      app.querySelectorAll('[data-acc]').forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
      updatePreview();
    });
  });
  document.getElementById('pg-acc').addEventListener('input',function(){
    state.acc=this.value;app.querySelectorAll('[data-acc]').forEach(function(x){x.setAttribute('aria-pressed','false')});updatePreview();
  });
  app.querySelectorAll('input[name=pgbg]').forEach(function(i){i.addEventListener('change',function(){state.bg=i.value;updatePreview()})});
  app.querySelectorAll('input[name=pgw]').forEach(function(i){i.addEventListener('change',function(){state.w=i.value;updatePreview()})});
  document.getElementById('pg-apply').addEventListener('click',updatePreview);

  document.getElementById('pg-copy').addEventListener('click',function(){
    var c=current();
    var out=(c.css?'<style>\n'+c.css+'\n</style>\n':'')+c.h+(c.js?'\n<script>\n'+c.js+'\n<\/script>':'');
    var btn=this;
    if(API.copyText)API.copyText(out,rid(labRecipe)).then(function(done){if(done)onCopy(btn)});
  });
  if(isRemix){
    document.getElementById('pg-save').addEventListener('click',function(){
      var c=current();
      var saved=lsg('cl_remixes',[]);
      saved=saved.filter(function(item){return item.id!==recipeId});
      saved.unshift({id:recipeId,name:r.title,accent:state.acc,background:state.bg,html:c.h,css:c.css,javascript:c.js,updatedAt:new Date().toISOString()});
      if(lss('cl_remixes',saved.slice(0,50))){
        this.textContent='Remix saved';
        if(mascotInst)mascotInst.play('celebrating');
      }else{
        this.textContent='Could not save';
      }
    });
  }
  document.getElementById('pg-open').addEventListener('click',function(){if(API.openDrawer)API.openDrawer(r)});
  document.getElementById('pg-fs').addEventListener('click',function(){
    var pv=document.getElementById('pg-pv');
    if(pv.requestFullscreen)pv.requestFullscreen().catch(function(){pv.classList.toggle('fs-fallback')});
    else pv.classList.toggle('fs-fallback');
  });

  updatePreview();
  wrapHeadings(app);setupReveals(app);
  if(mascotInst)mascotInst.play('coding');
  return true;
}

/* ===== STUDIO VIEW (Mascot Studio) ===== */
function viewStudio(app){
  var states=['welcome','thinking','coding','explaining','pointing-left','pointing-right','pointing-up','pointing-down','celebrating','confused','sleeping','waiting','goodbye'];
  var descriptions={welcome:'Friendly arrival for onboarding and returning creators.',thinking:'A reflective state for analysis and generation.',coding:'Active implementation and technical work.',explaining:'Guidance, documentation, and contextual help.','pointing-left':'Direct attention to a control on the left.','pointing-right':'Direct attention to a control on the right.','pointing-up':'Direct attention to navigation or content above.','pointing-down':'Direct attention to the next step below.',celebrating:'Acknowledge a real completed action.',confused:'Support an error or blocked state without blame.',sleeping:'Quiet idle state for long inactivity.',waiting:'Communicate a bounded in-progress operation.',goodbye:'A calm sign-off state.'};
  var current='welcome';
  var studioBot=null;

  /* Every state, named the same way everywhere, with the real product moment that uses it (founder item 18). */
  var USES={
    welcome:'About page and the immersive Showcase home greet you with it.',
    thinking:'AI Studio while a result is being generated; Find My Component while it searches.',
    coding:'The component configurator while you adjust a recipe.',
    explaining:'The Explore view while it walks you through categories.',
    pointing:'Empty states point at the button that gets you started.',
    celebrating:'After you copy code or save to a project (at most once every 15 seconds).',
    confused:'Error and not-found pages, and when an accessibility check finds serious issues.',
    sleeping:'When a component search finds nothing.',
    waiting:'Empty states that have no single next step, and Accessibility Check when results need a manual review.',
    goodbye:'Not used in the product yet.'
  };
  ['left','right','up','down'].forEach(function(d){USES['pointing-'+d]=USES.pointing});
  function title(s){s=s.replace('-',' ');return s.charAt(0).toUpperCase()+s.slice(1)}
  var h='<div class="xhead"><div><span class="kick">Lab</span><h1>Mascot Studio</h1><p class="studio-sub">Preview every state of the Codely mascot and see where each one appears in the product. With reduced motion turned on, each state shows a still pose.</p></div></div>'
    +'<div class="studio">'
    +'<div class="studio-stage-w">'
    +'<div id="studio-stage" class="studio-stage"></div>'
    +'<p id="studio-label" class="studio-label" aria-live="polite">State: <b>'+title(current)+'</b></p>'
    +'<p id="studio-description" class="studio-label">'+descriptions[current]+'</p>'
    +'<p id="studio-use" class="studio-use">'+USES[current]+'</p>'
    +'</div>'
    +'<div class="studio-side">'
    +'<h3 id="studio-states-h">States</h3>'
    +'<div class="opts studio-states" role="group" aria-labelledby="studio-states-h">';
  states.forEach(function(s){
    h+='<button type="button" class="btn sm'+(USES[s].indexOf('Not used')===0?' studio-unused':'')+'" data-st="'+s+'" aria-pressed="'+(s===current)+'">'+title(s)+'</button>';
  });
  h+='</div>'
    +'<p class="studio-key"><span class="studio-dot"></span>Dashed outline: state not used in the product yet.</p>'
    +'<h3>How it behaves</h3><ul class="studio-feats">'
    +'<li>One motion per state, plus effects: thinking dots, code tags, sparkles, sleepy Zzz</li>'
    +'<li>Falls asleep after 60 seconds without input</li>'
    +'<li>A priority queue stops two animations fighting</li>'
    +'<li>Pauses when scrolled off screen</li>'
    +'<li>Reduced motion: still pose, no animation</li>'
    +'</ul>'
    +'<button type="button" class="btn pri" id="studio-pop">Show popup</button>'
    +'</div></div>';

  app.innerHTML=h;

  var stage=document.getElementById('studio-stage');
  if(stage){
    studioBot=new CodelyMascot({w:180,h:220});
    stage.appendChild(studioBot.el);
    studioBot.play('welcome');
  }

  app.querySelectorAll('[data-st]').forEach(function(btn){
    btn.addEventListener('click',function(){
      current=btn.getAttribute('data-st');
      app.querySelectorAll('[data-st]').forEach(function(b){b.setAttribute('aria-pressed','false')});
      btn.setAttribute('aria-pressed','true');
      if(studioBot)studioBot.play(current,{force:true});
      var lbl=document.getElementById('studio-label');
      if(lbl)lbl.innerHTML='State: <b>'+title(current)+'</b>';
      var desc=document.getElementById('studio-description');
      if(desc)desc.textContent=descriptions[current];
      var use=document.getElementById('studio-use');if(use)use.textContent=USES[current];
    });
  });

  var popBtn=document.getElementById('studio-pop');
  if(popBtn)popBtn.addEventListener('click',function(){
    showMascotPop(descriptions[current],3000,current);
  });
  wrapHeadings(app);setupReveals(app);
}

/* ================================================================
   CL_LAB — PUBLIC API EXPOSED TO APP.JS
   ================================================================ */
var mascotInst=null;
var API_REF=null;

var LAB={
  views:{
    home:viewHome,
    explore:viewExplore,
    finder:viewFinder,
    studio:viewStudio,
    playground:viewPlayground
  },

  init:function(API){
    API_REF=API;A=API;
    CATS=API.CATS||{};
    COLS=API.COLS||{};

    /* inject top bar controls */
    buildTopBarControls();

    /* inject settings popover */
    buildSettingsPopover();

    /* create global mascot instance */
    mascotInst=new CodelyMascot({w:48,h:56});

    /* sync motion preference to HTML */
    var m=getMotion();
    if(m)document.documentElement.setAttribute('data-motion',m);

    /* X-Ray overlay */
    buildXrayOverlay();
    syncToggles();

    /* idle timer for mascot */
    resetIdleTimer();

    /* boot intro on first visit */
    if(!getIntroSeen()){
      showBoot(function(){
        setIntroSeen(true);
        if(API.route)API.route();
      });
    }

    /* keyboard shortcut: Escape closes X-ray */
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'){
        if(getXray()){setXray(false);syncToggles()}
      }
    });

    return mascotInst;
  },

  beforeRoute:function(hash){
    /* close x-ray on nav */
    if(getXray()){setXray(false);syncToggles()}
  },

  afterRoute:function(hash,app){
    setupReveals(app);
    if(getXray())xrayRefresh();
    var live=document.getElementById('sr-live');
    if(live){
      var title=app.querySelector('h1');
      live.textContent=(title?title.textContent:'Page')+ ' loaded';
    }
  },

  onCopy:onCopy,
  previewExtras:previewExtras,
  trapOpen:trapOpen,
  trapClose:trapClose,
  replayBoot:replayBoot,
  mascot:null, /* set after init */

  xrayRefresh:xrayRefresh,
  showMascotPop:showMascotPop,
  portalTo:portalTo,
  buildIDCard:buildIDCard
};

LAB.setMotion=setMotion;LAB.getMotion=getMotion;LAB.setSound=setSound;LAB.getSound=getSound;LAB.setSoundVolume=setSoundVolume;LAB.getSoundVolume=getSoundVolume;LAB.setXray=setXray;LAB.getXray=getXray;
window.CL_LAB=LAB;

})();
