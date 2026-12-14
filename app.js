/* Codely UI Library — app.js */
(function(){
"use strict";

/* ===== DATA ===== */
var R=window.CL_R||[];
var IMG='data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#22272B"/><text x="300" y="208" text-anchor="middle" fill="#4a5058" font-family="sans-serif" font-size="18">Image Placeholder</text></svg>');

/* category meta */
var CATS=[
  {k:'buttons',n:'Buttons',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="6" width="16" height="8" rx="4"/><line x1="7" y1="10" x2="13" y2="10"/></svg>'},
  {k:'images',n:'Images',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="16" height="14" rx="2"/><circle cx="7" cy="8" r="1.5"/><path d="M2 14l4-4 3 3 3-4 6 5"/></svg>'},
  {k:'text',n:'Text & Headlines',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5h12M6 5v10M10 5v10M14 5v10"/></svg>'},
  {k:'scroll',n:'Scroll Effects',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="4" y="2" width="12" height="16" rx="2"/><line x1="10" y1="6" x2="10" y2="14"/><path d="M7 11l3 3 3-3"/></svg>'},
  {k:'rows',n:'Rows & Sections',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="3" width="16" height="5" rx="1"/><rect x="2" y="12" width="16" height="5" rx="1"/></svg>'},
  {k:'cards',n:'Cards',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="16" height="16" rx="3"/><line x1="2" y1="8" x2="18" y2="8"/></svg>'},
  {k:'forms',n:'Forms',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="14" height="14" rx="2"/><line x1="6" y1="7" x2="14" y2="7"/><line x1="6" y1="10" x2="14" y2="10"/><line x1="6" y1="13" x2="10" y2="13"/></svg>'},
  {k:'backgrounds',n:'Background Effects',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="16" height="16" rx="3"/><circle cx="10" cy="10" r="4" stroke-dasharray="3 2"/></svg>'},
  {k:'hover',n:'Hover Effects',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2l1 10 3-3 4 5"/><path d="M14 14l-3-5"/></svg>'},
  {k:'navigation',n:'Navigation',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="3" y1="5" x2="17" y2="5"/><line x1="3" y1="10" x2="17" y2="10"/><line x1="3" y1="15" x2="17" y2="15"/></svg>'},
  {k:'modals',n:'Modals & Popups',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="14" height="12" rx="2"/><line x1="14" y1="6" x2="14" y2="6.01" stroke-width="2"/></svg>'},
  {k:'countdown',n:'Countdown Timers',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="8"/><polyline points="10,5 10,10 13,12"/></svg>'},
  {k:'progress',n:'Progress & Steps',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="8" width="16" height="4" rx="2"/><rect x="2" y="8" width="10" height="4" rx="2" fill="currentColor" opacity=".3"/></svg>'},
  {k:'social',n:'Social Proof',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="10,2 12.4,7 18,7.6 13.8,11.4 15,17 10,14.2 5,17 6.2,11.4 2,7.6 7.6,7"/></svg>'},
  {k:'video',n:'Video',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="4" width="12" height="12" rx="2"/><path d="M14 8l4-2v8l-4-2"/></svg>'},
  {k:'footers',n:'Footers',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="12" width="16" height="6" rx="1"/><line x1="2" y1="12" x2="18" y2="12"/></svg>'},
  {k:'dividers',n:'Dividers',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><line x1="2" y1="10" x2="8" y2="10"/><circle cx="10" cy="10" r="1.2"/><line x1="12" y1="10" x2="18" y2="10"/></svg>'},
  {k:'loading',n:'Loading & Animations',ic:'<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10 2v3"/><path d="M10 15v3" opacity=".3"/><path d="M4.2 4.2l2.1 2.1"/><path d="M13.7 13.7l2.1 2.1" opacity=".3"/><path d="M2 10h3"/><path d="M15 10h3" opacity=".3"/><path d="M4.2 15.8l2.1-2.1" opacity=".5"/><path d="M13.7 6.3l2.1-2.1" opacity=".5"/></svg>'}
];
/* extra categories registered by recipe files via window.CL_CATS (see recipes-5.js) */
(window.CL_CATS||[]).forEach(function(c){if(!CATS.some(function(x){return x.k===c.k}))CATS.push(c)});
var CAT_MAP={};CATS.forEach(function(c){CAT_MAP[c.k]=c});

/* platforms */
var PFS=[
  {k:'systeme',n:'Systeme.io',bg:'#4f46e5',ab:'S'},
  {k:'highlevel',n:'HighLevel',bg:'#f59e0b',ab:'HL'},
  {k:'wordpress',n:'WordPress',bg:'#21759b',ab:'WP'},
  {k:'wix',n:'Wix',bg:'#000',ab:'Wx'},
  {k:'shopify',n:'Shopify',bg:'#96bf48',ab:'Sh'},
  {k:'webflow',n:'Webflow',bg:'#4353ff',ab:'Wf'},
  {k:'squarespace',n:'Squarespace',bg:'#111',ab:'Sq'},
  {k:'clickfunnels',n:'ClickFunnels',bg:'#1a73e8',ab:'CF'},
  {k:'kartra',n:'Kartra',bg:'#e74c3c',ab:'Ka'},
  {k:'generic',n:'Generic HTML',bg:'#8d9ab0',ab:'</>'}
];
var PF_MAP={};PFS.forEach(function(p){PF_MAP[p.k]=p});

/* platform paste instructions */
var PF_STEPS={
systeme:[
  {t:'HTML',s:'In the page editor, add a "Raw HTML" element (or "Custom Code" block). Paste the HTML code inside it.'},
  {t:'CSS',s:'Go to Page settings (gear icon) ▸ Tracking code ▸ Header code. Wrap the CSS in <code>&lt;style&gt;...&lt;/style&gt;</code> and paste it there.'},
  {t:'JS',s:'Go to Page settings ▸ Tracking code ▸ Footer code. Wrap the JS in <code>&lt;script&gt;...&lt;/script&gt;</code> and paste it there.'}
],
highlevel:[
  {t:'HTML',s:'In the funnel/website editor, add a "Custom JS/HTML (Code)" element. Paste the HTML code inside it.'},
  {t:'CSS',s:'Click the gear icon ▸ Custom CSS. Paste the CSS code there (no style tags needed).'},
  {t:'JS',s:'In Settings ▸ Tracking code ▸ Footer, wrap the JS in <code>&lt;script&gt;...&lt;/script&gt;</code> and paste it.'}
],
wordpress:[
  {t:'HTML',s:'In the block editor, add a "Custom HTML" block. Paste the HTML. In Elementor, use an HTML widget.'},
  {t:'CSS',s:'Go to Appearance ▸ Customize ▸ Additional CSS. Paste the CSS.'},
  {t:'JS',s:'Install the WPCode plugin (free). Add a new snippet with JS type, paste the code, and set it to load in the footer.'}
],
wix:[
  {t:'HTML',s:'Add an "Embed Code" ▸ "Embed HTML" element. Paste the full All-in-one code. Note: Wix embeds run in an iframe, so they can\'t style other page elements.'},
  {t:'CSS & JS',s:'For site-wide code, go to Settings ▸ Custom Code (requires a Premium plan). Add code to the header or body.'}
],
shopify:[
  {t:'HTML',s:'In the Theme Customizer, add a "Custom Liquid" section. Paste the HTML inside it.'},
  {t:'CSS & JS',s:'Edit your theme code (Online Store ▸ Themes ▸ Edit code). In <code>theme.liquid</code>, add CSS before <code>&lt;/head&gt;</code> in style tags, and JS before <code>&lt;/body&gt;</code> in script tags.'}
],
webflow:[
  {t:'HTML',s:'Add a "Code Embed" element (Embed component) wherever you want the HTML to appear.'},
  {t:'CSS',s:'Go to Project Settings ▸ Custom Code ▸ Head Code. Wrap CSS in <code>&lt;style&gt;</code> tags and paste it. Or use the page-level Head Code for page-specific styles.'},
  {t:'JS',s:'Go to Project Settings ▸ Custom Code ▸ Footer Code. Wrap JS in <code>&lt;script&gt;</code> tags. Note: Custom Code requires a paid Webflow plan.'}
],
squarespace:[
  {t:'HTML',s:'Add a "Code Block" in the page editor. Paste the HTML. Make sure "Display Source" is unchecked.'},
  {t:'CSS',s:'Go to Design ▸ Custom CSS. Paste the CSS code there (no style tags needed).'},
  {t:'JS',s:'Go to Settings ▸ Advanced ▸ Code Injection ▸ Footer. Wrap JS in <code>&lt;script&gt;</code> tags. Note: JavaScript injection requires the Business plan or higher.'}
],
clickfunnels:[
  {t:'HTML',s:'In the editor, add a "Custom Code / Custom JS-HTML" element. Paste the HTML inside it.'},
  {t:'CSS',s:'Open page settings ▸ Custom CSS. Paste the CSS code there.'},
  {t:'JS',s:'In page settings, add JS to the Header or Footer tracking code, wrapped in <code>&lt;script&gt;</code> tags.'}
],
kartra:[
  {t:'HTML',s:'In the page editor, add a "Custom HTML" or embed block. Paste the HTML code.'},
  {t:'CSS & JS',s:'Go to page Settings ▸ Tracking codes. Add CSS in <code>&lt;style&gt;</code> tags to the header, and JS in <code>&lt;script&gt;</code> tags to the footer.'}
],
generic:[
  {t:'HTML',s:'Place the HTML where you want the element to appear in your page.'},
  {t:'CSS',s:'Add the CSS inside a <code>&lt;style&gt;</code> tag in your page\'s <code>&lt;head&gt;</code>.'},
  {t:'JS',s:'Add the JS inside a <code>&lt;script&gt;</code> tag just before <code>&lt;/body&gt;</code>.'}
]
};

/* collections */
var COLS=[
  {k:'sales',n:'Sales Page Pack',desc:'13 high-converting elements for sales pages',color:'#e74c3c',
   items:['gradient-headline','typewriter-headline','eyebrow-pill-headline','rotating-words','two-column-hero','highlighted-pricing-card','comparison-card','boxed-countdown-to-date','testimonial-slider','trust-badge-row','faq-accordion','pulsing-play-button','final-cta-footer-band']},
  {k:'optin',n:'Opt-in Page Pack',desc:'9 essential elements for lead capture pages',color:'#3b82f6',
   items:['neon-glow-button','floating-label-input','inline-opt-in-row','glassmorphism-card','animated-gradient','fade-up-on-scroll','number-count-up','centered-simple-footer','gradient-fade-line']},
  {k:'webinar',n:'Webinar Page Pack',desc:'8 elements for webinar registration and replay pages',color:'#8b5cf6',
   items:['boxed-countdown-to-date','responsive-16-9-embed','video-thumbnail-overlay','pulsing-play-button','testimonial-card','trust-badge-row','sticky-countdown-bar','submit-with-success-state']},
  {k:'checkout',n:'Checkout Boost Pack',desc:'8 elements to boost conversions on checkout pages',color:'#f59e0b',
   items:['guarantee-seal','trust-badge-row','recent-activity-popup','star-rating-display','cookie-consent-banner','stock-spots-remaining-bar','evergreen-visitor-countdown','income-disclaimer-footer']},
  {k:'landing',n:'Landing Page Pack',desc:'10 versatile elements for any landing page',color:'#10b981',
   items:['soft-bounce-button','hover-zoom-frame','gradient-headline','wave-bottom-section','lift-feature-card','sticky-blur-navbar','fade-up-on-scroll','testimonial-slider','newsletter-footer','reading-progress-bar']},
  {k:'thankyou',n:'Thank You Page Pack',desc:'8 elements for post-conversion thank you pages',color:'#ec4899',
   items:['number-count-up','shimmer-text','delayed-cta-reveal','social-icon-row','avatar-stack','staggered-section-entrance','centered-simple-footer','gradient-fade-line']},
  {k:'course',n:'Course / Membership Pack',desc:'8 elements for course and membership sites',color:'#06b6d4',
   items:['content-tabs','step-indicator','animated-progress-bar','video-chapter-list','skill-bars-on-scroll','checkout-progress-breadcrumb','breadcrumb-trail','four-column-footer']},
  {k:'mobile',n:'Mobile-first Pack',desc:'8 elements optimised for mobile visitors',color:'#f97316',
   items:['mobile-hamburger-menu','mobile-bottom-sheet','slide-in-corner-box','back-to-top-button','toggle-switch','pill-radio-selector','dismissible-announcement-bar','hide-on-scroll-header']}
];

/* ===== HELPERS ===== */
function $(s,p){return(p||document).querySelector(s)}
function $$(s,p){return[].slice.call((p||document).querySelectorAll(s))}
function el(tag,cl,html){var e=document.createElement(tag);if(cl)e.className=cl;if(html!=null)e.innerHTML=html;return e}
function rid(r){return r.n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function hasCss(r){return r._hasCss!=null?r._hasCss:!!r.css}
function hasJs(r){return r._hasJs!=null?r._hasJs:!!r.js}
function ensureRecipe(id){
  var r=byId[id];
  if(!r)return Promise.reject(new Error('Component not found'));
  if(r._loaded!==false||!window.CL_STORE)return Promise.resolve(r);
  return window.CL_STORE.loadRecipe(id);
}

/* localStorage helpers */
function lsGet(k,fb){try{var v=localStorage.getItem(k);return v?JSON.parse(v):fb}catch(e){return fb}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}

/* state */
var favs=lsGet('codely-fav',[]);
var recent=lsGet('codely-recent',[]);
var brand=lsGet('codely-brand',{acc:'#B9F36B',ink:'#151719',pf:'generic'});
var currentPf=lsGet('codely-platform','generic');
var chatHistory=[];
var lastRecipe=null;
var currentTab='all';
var currentMode='new';
var targetSel='';
var drawerRecipe=null;

/* index recipes */
var byId={};
R.forEach(function(r){byId[rid(r)]=r});
function catRecipes(k){return R.filter(function(r){return r.c===k})}

/* ===== TOAST ===== */
var toastTimer;
function toast(msg){
  var t=$('#toast');t.textContent=msg;t.classList.add('on');
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){t.classList.remove('on')},2200);
}

/* ===== FORMATTERS ===== */
function fmtCSS(s){
  if(!s)return'';
  var out='',d=0,inStr=false,sc=0;
  for(var i=0;i<s.length;i++){
    var c=s[i];
    if(inStr){out+=c;if(c===inStr&&s[i-1]!=='\\')inStr=false;continue}
    if(c==='"'||c==="'"){inStr=c;out+=c;continue}
    if(c==='{'){out+=' {\n'+'  '.repeat(++d);continue}
    if(c==='}'){out+='\n'+'  '.repeat(--d)+'}\n'+'  '.repeat(d);continue}
    if(c===';'){out+=';\n'+'  '.repeat(d);continue}
    out+=c;
  }
  return out.replace(/\n{3,}/g,'\n\n').trim();
}
function fmtJS(s){
  if(!s)return'';
  var out='',d=0,inStr=false,parens=0;
  for(var i=0;i<s.length;i++){
    var c=s[i];
    if(inStr){out+=c;if(c===inStr&&s[i-1]!=='\\')inStr=false;continue}
    if(c==='"'||c==="'"||c==='`'){inStr=c;out+=c;continue}
    if(c==='('){parens++;out+=c;continue}
    if(c===')'){parens--;out+=c;continue}
    if(c==='{'){out+=' {\n'+'  '.repeat(++d);continue}
    if(c==='}'){
      d=Math.max(0,d-1);
      var nx=s[i+1]||'';
      if(nx===')'||nx===','||nx===';')out+='\n'+'  '.repeat(d)+'}';
      else if(nx==='e'&&s.substr(i+1,4)==='else')out+='\n'+'  '.repeat(d)+'} ';
      else out+='\n'+'  '.repeat(d)+'}\n'+'  '.repeat(d);
      continue;
    }
    if(c===';'&&parens===0){out+=';\n'+'  '.repeat(d);continue}
    out+=c;
  }
  return out.replace(/\n{3,}/g,'\n\n').trim();
}

/* syntax highlight (simple) */
function hl(code){
  return esc(code)
    .replace(/\b(var|let|const|function|return|if|else|for|while|new|this|true|false|null|undefined|typeof|class|import|export|from|default)\b/g,'<span class="hl-k">$1</span>')
    .replace(/(^|[^:])(\/\/[^\n]*)/gm,'$1<span class="hl-c">$2</span>')
    .replace(/(\/\*[\s\S]*?\*\/)/g,'<span class="hl-c">$1</span>')
    .replace(/(&quot;[^&]*?&quot;|&#x27;[^&]*?&#x27;|`[^`]*?`)/g,'<span class="hl-s">$1</span>')
    .replace(/(\.\w+)\s*(?=\{)/g,'<span class="hl-a">$1</span>')
    .replace(/(#[\w-]+)\s*(?=\{)/g,'<span class="hl-a">$1</span>')
    .replace(/(\d+\.?\d*)(px|em|rem|%|ms|s|vh|vw|deg)/g,'<span class="hl-p">$1$2</span>')
    /* skip HTML entities (&lt; &quot; ...) and markup added above, so their ';' and ':' stay intact */
    .replace(/(<[^>]*>)|(&#?\w+;)|([\{\}:;,\(\)])/g,function(m,tag,ent,p){return tag||ent||'<span class="hl-p">'+p+'</span>'});
}

/* ===== CODE GENERATION ===== */
function applyBrand(code,acc,ink){
  if(!code)return code;
  code=code.replace(/#a3ff12/gi,acc);
  code=code.replace(/#B9F36B/gi,acc);
  code=code.replace(/rgba\(163,255,18,([^)]+)\)/gi,function(_,a){
    var r=parseInt(acc.slice(1,3),16),g=parseInt(acc.slice(3,5),16),b=parseInt(acc.slice(5,7),16);
    return'rgba('+r+','+g+','+b+','+a+')';
  });
  code=code.replace(/rgba\(185,243,107,([^)]+)\)/gi,function(_,a){
    var r=parseInt(acc.slice(1,3),16),g=parseInt(acc.slice(3,5),16),b=parseInt(acc.slice(5,7),16);
    return'rgba('+r+','+g+','+b+','+a+')';
  });
  code=code.replace(/#0b0f17/gi,ink);
  code=code.replace(/#151719/gi,ink);
  return code;
}
function replaceImg(code){
  return code?code.replace(/\{\{IMG\}\}/g,'https://example.com/your-image.jpg'):'';
}
function replaceImgPreview(code){
  return code?code.replace(/\{\{IMG\}\}/g,IMG):'';
}
function genCode(r,mode,sel,acc,ink,tab){
  var h=r.h||'',css=r.css||'',js=r.js||'';
  h=applyBrand(h,acc,ink);css=applyBrand(css,acc,ink);js=applyBrand(js,acc,ink);
  h=replaceImg(h);css=replaceImg(css);js=replaceImg(js);
  if(mode==='target'&&sel){
    var orig=r.s||'';
    var re=new RegExp(orig.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\w-])','g');
    css=css.replace(re,sel);
    js=js.replace(re,sel);
    h='';
  }
  if(js){js='(function(){function init(){'+js+'}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();})();'}
  if(tab==='html')return h;
  if(tab==='css')return css;
  if(tab==='js')return js;
  var out='';
  if(h)out+=h+'\n\n';
  if(css)out+='<style>\n'+fmtCSS(css)+'\n</style>\n\n';
  if(js)out+='<script>\n'+fmtJS(js)+'\n</script>';
  return out.trim();
}

/* ===== PREVIEW IFRAME ===== */
function buildPreview(r,acc,ink){
  var h=applyBrand(r.h||'','#a3ff12','#0b0f17');
  var css=applyBrand(r.css||'','#a3ff12','#0b0f17');
  var js=r.js||'';
  h=replaceImgPreview(h);css=replaceImgPreview(css);
  var layout=r.p==='full'?'full':'center';
  /* same isolated document as the platform previews: CSP, storage shim, error bridge */
  if(window.CodelySandbox)return CodelySandbox.buildDoc({html:h,css:css,js:js,layout:layout}).doc;
  return'<!DOCTYPE html><html><head><meta charset="UTF-8"><style>*{box-sizing:border-box;margin:0}body{background:#22272B;color:#F5F5F0;font:15px/1.5 Inter,system-ui,sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;overflow:auto;padding:24px}body.full{display:block;padding:0}'+css+'</style></head><body class="'+layout+'">'+h+'<script>'+js+'<\/script></body></html>';
}

/* ===== PLATFORM LOGOS (official marks, used to show compatibility) ===== */
var PF_LOGO={"systeme":{"bg":"#ffffff","svg":"<svg viewBox=\"0 0 32 32\"><path fill=\"#02a1ff\" d=\"M16,0A16,16,0,1,0,32,16,16,16,0,0,0,16,0Zm4.731,23.767a9.5,9.5,0,0,1-5.407,1.308,15.64,15.64,0,0,1-3.812-.391,16.191,16.191,0,0,1-2.1-.651l.817-3.963a16,16,0,0,0,2.547.77,12.41,12.41,0,0,0,2.58.277,4.817,4.817,0,0,0,1.894-.26,1,1,0,0,0,.567-1.014,1.237,1.237,0,0,0-.714-1.025,13.739,13.739,0,0,0-2.19-1,19.82,19.82,0,0,1-2.076-.878,6.153,6.153,0,0,1-1.6-1.1,4.54,4.54,0,0,1-1.01-1.518A5.626,5.626,0,0,1,9.866,12.2,4.585,4.585,0,0,1,11.66,8.383a7.821,7.821,0,0,1,4.936-1.4,15.833,15.833,0,0,1,3.007.277,13.876,13.876,0,0,1,2.27.6l-.845,3.782a19.2,19.2,0,0,0-1.849-.521,10.04,10.04,0,0,0-2.236-.227q-2.269,0-2.27,1.274a1.252,1.252,0,0,0,.1.521,1.067,1.067,0,0,0,.391.441,5.736,5.736,0,0,0,.8.452c.335.164.767.346,1.287.566A19.559,19.559,0,0,1,19.9,15.284a6.187,6.187,0,0,1,1.65,1.239,3.82,3.82,0,0,1,.85,1.483,6.693,6.693,0,0,1,.244,1.89,4.347,4.347,0,0,1-1.914,3.872Z\"/></svg>"},"highlevel":{"bg":"#0a2540","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#FFBC00\" d=\"M3.8 8.4L7 5L10.2 8.4H8.1V19H5.9V8.4Z\"/><path fill=\"#188BF6\" d=\"M8.8 13.9L12 10.5L15.2 13.9H13.1V18H10.9V13.9Z\"/><path fill=\"#37CA37\" d=\"M13.8 7.4L17 4L20.2 7.4H18.1V20H15.9V7.4Z\"/></svg>"},"wordpress":{"bg":"#21759b","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#fff\" d=\"M21.469 6.825c.84 1.537 1.318 3.3 1.318 5.175 0 3.979-2.156 7.456-5.363 9.325l3.295-9.527c.615-1.54.82-2.771.82-3.864 0-.405-.026-.78-.07-1.11m-7.981.105c.647-.03 1.232-.105 1.232-.105.582-.075.514-.93-.067-.899 0 0-1.755.135-2.88.135-1.064 0-2.85-.15-2.85-.15-.585-.03-.661.855-.075.885 0 0 .54.061 1.125.09l1.68 4.605-2.37 7.08L5.354 6.9c.649-.03 1.234-.1 1.234-.1.585-.075.516-.93-.065-.896 0 0-1.746.138-2.874.138-.2 0-.438-.008-.69-.015C4.911 3.15 8.235 1.215 12 1.215c2.809 0 5.365 1.072 7.286 2.833-.046-.003-.091-.009-.141-.009-1.06 0-1.812.923-1.812 1.914 0 .89.513 1.643 1.06 2.531.411.72.89 1.643.89 2.977 0 .915-.354 1.994-.821 3.479l-1.075 3.585-3.9-11.61.001.014zM12 22.784c-1.059 0-2.081-.153-3.048-.437l3.237-9.406 3.315 9.087c.024.053.05.101.078.149-1.12.393-2.325.609-3.582.609M1.211 12c0-1.564.336-3.05.935-4.39L7.29 21.709C3.694 19.96 1.212 16.271 1.211 12M12 0C5.385 0 0 5.385 0 12s5.385 12 12 12 12-5.385 12-12S18.615 0 12 0\"/></svg>"},"wix":{"bg":"#ffffff","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#0C6EFC\" d=\"m0 7.354 2.113 9.292h.801a1.54 1.54 0 0 0 1.506-1.218l1.351-6.34a.171.171 0 0 1 .167-.137c.08 0 .15.058.167.137l1.352 6.34a1.54 1.54 0 0 0 1.506 1.218h.805l2.113-9.292h-.565c-.62 0-1.159.43-1.296 1.035l-1.26 5.545-1.106-5.176a1.76 1.76 0 0 0-2.19-1.324c-.639.176-1.113.716-1.251 1.365l-1.094 5.127-1.26-5.537A1.33 1.33 0 0 0 .563 7.354H0zm13.992 0a.951.951 0 0 0-.951.95v8.342h.635a.952.952 0 0 0 .951-.95V7.353h-.635zm1.778 0 3.158 4.66-3.14 4.632h1.325c.368 0 .712-.181.918-.486l1.756-2.59a.12.12 0 0 1 .197 0l1.754 2.59c.206.305.55.486.918.486h1.326l-3.14-4.632L24 7.354h-1.326c-.368 0-.712.181-.918.486l-1.772 2.617a.12.12 0 0 1-.197 0L18.014 7.84a1.108 1.108 0 0 0-.918-.486H15.77z\"/></svg>"},"shopify":{"bg":"#95bf47","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#fff\" d=\"M15.337 23.979l7.216-1.561s-2.604-17.613-2.625-17.73c-.018-.116-.114-.192-.211-.192s-1.929-.136-1.929-.136-1.275-1.274-1.439-1.411c-.045-.037-.075-.057-.121-.074l-.914 21.104h.023zM11.71 11.305s-.81-.424-1.774-.424c-1.447 0-1.504.906-1.504 1.141 0 1.232 3.24 1.715 3.24 4.629 0 2.295-1.44 3.76-3.406 3.76-2.354 0-3.54-1.465-3.54-1.465l.646-2.086s1.245 1.066 2.28 1.066c.675 0 .975-.545.975-.932 0-1.619-2.654-1.694-2.654-4.359-.034-2.237 1.571-4.416 4.827-4.416 1.257 0 1.875.361 1.875.361l-.945 2.715-.02.01zM11.17.83c.136 0 .271.038.405.135-.984.465-2.064 1.639-2.508 3.992-.656.213-1.293.405-1.889.578C7.697 3.75 8.951.84 11.17.84V.83zm1.235 2.949v.135c-.754.232-1.583.484-2.394.736.466-1.777 1.333-2.645 2.085-2.971.193.501.309 1.176.309 2.1zm.539-2.234c.694.074 1.141.867 1.429 1.755-.349.114-.735.231-1.158.366v-.252c0-.752-.096-1.371-.271-1.871v.002zm2.992 1.289c-.02 0-.06.021-.078.021s-.289.075-.714.21c-.423-1.233-1.176-2.37-2.508-2.37h-.115C12.135.209 11.669 0 11.265 0 8.159 0 6.675 3.877 6.21 5.846c-1.194.365-2.063.636-2.16.674-.675.213-.694.232-.772.87-.075.462-1.83 14.063-1.83 14.063L15.009 24l.927-21.166z\"/></svg>"},"webflow":{"bg":"#146ef5","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#fff\" d=\"m24 4.515-7.658 14.97H9.149l3.205-6.204h-.144C9.566 16.713 5.621 18.973 0 19.485v-6.118s3.596-.213 5.71-2.435H0V4.515h6.417v5.278l.144-.001 2.622-5.277h4.854v5.244h.144l2.72-5.244H24Z\"/></svg>"},"squarespace":{"bg":"#ffffff","svg":"<svg viewBox=\"0 0 24 24\"><path fill=\"#111\" d=\"M22.655 8.719c-1.802-1.801-4.726-1.801-6.564 0l-7.351 7.35c-.45.45-.45 1.2 0 1.65.45.449 1.2.449 1.65 0l7.351-7.351c.899-.899 2.362-.899 3.264 0 .9.9.9 2.364 0 3.264l-7.239 7.239c.9.899 2.362.899 3.263 0l5.589-5.589c1.836-1.838 1.836-4.763.037-6.563zm-2.475 2.437c-.451-.45-1.201-.45-1.65 0l-7.354 7.389c-.9.899-2.361.899-3.262 0-.45-.45-1.2-.45-1.65 0s-.45 1.2 0 1.649c1.801 1.801 4.726 1.801 6.564 0l7.351-7.35c.449-.487.449-1.239.001-1.688zm-2.439-7.35c-1.801-1.801-4.726-1.801-6.564 0l-7.351 7.351c-.45.449-.45 1.199 0 1.649s1.2.45 1.65 0l7.395-7.351c.9-.899 2.371-.899 3.27 0 .451.45 1.201.45 1.65 0 .421-.487.421-1.199-.029-1.649h-.021zm-2.475 2.437c-.45-.45-1.2-.45-1.65 0l-7.351 7.389c-.899.9-2.363.9-3.265 0-.9-.899-.9-2.363 0-3.264l7.239-7.239c-.9-.9-2.362-.9-3.263 0L1.35 8.719c-1.8 1.8-1.8 4.725 0 6.563 1.801 1.801 4.725 1.801 6.564 0l7.35-7.351c.451-.488.451-1.238 0-1.688h.002z\"/></svg>"},"clickfunnels":{"bg":"#0b0838","svg":"<svg viewBox=\"0 0 26 26\"><path fill=\"#98C1D9\" d=\"M9.33147 21.5011L5.75944 24.0006L4.27907 22.9263L5.81099 18.3571L5.45011 17.8701L0.559741 17.8343L0 16.1083L3.96237 13.2865V12.6849L0.036825 9.82732L0.618661 8.10132H5.00084L9.33147 21.5011Z\"/><path fill=\"#F71735\" d=\"M10.5913 4.11244L11.9907 0.0373535H13.8319L15.3196 4.61377L15.9088 4.79281L19.9007 1.9997L21.381 3.06681L19.8491 7.63606L20.21 8.11591L25.1077 8.15888L25.6601 9.88488L22.1102 12.413L10.5913 4.11244Z\"/><path fill=\"#F9F6F3\" d=\"M5.90696 1.96362L4.41187 3.02357L11.8358 25.9486H13.677L15.4226 20.9067L19.7679 24.0221L21.263 22.9621L19.6648 17.913L25.056 17.8844L25.6378 16.1655L5.90696 1.96362Z\"/></svg>"},"kartra":{"bg":"#ffffff","svg":"<svg viewBox=\"0 0 522 512\"><path fill=\"#2E88DC\" d=\"M210.366 225.046L290.211 131.836H391.586L301.581 224.943L432.77 421.538C474.056 378.702 499.456 320.436 499.456 256.24C499.456 124.659 392.797 18 261.215 18C243.76 18 226.765 19.8921 210.383 23.4548V225.063L210.366 225.046Z\"/><path fill=\"#2E88DC\" d=\"M249.768 277.054L210.391 318.307V378.497H134.176V54.6841C67.3718 96.8909 23 171.367 23 256.224C23 387.805 129.659 494.464 261.24 494.464C300.822 494.464 338.136 484.798 370.968 467.734L249.768 277.071V277.054Z\"/></svg>"},"generic":{"bg":"#A78BFA","svg":"<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#151719\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 7l-5 5 5 5M16 7l5 5-5 5\"/></svg>"}};
function pfIcon(p,cls,style){
  var lg=PF_LOGO[p.k];
  if(!lg)return '<span class="pf-ic'+(cls?' '+cls:'')+'" style="background:'+p.bg+(style?';'+style:'')+'">'+esc(p.ab)+'</span>';
  return '<span class="pf-ic pf-logo'+(cls?' '+cls:'')+'" style="background:'+lg.bg+(style?';'+style:'')+'" aria-hidden="true">'+lg.svg+'</span>';
}
window.CodelyPlatformIcon=pfIcon;
/* ===== DUOTONE NAV ICONS (lime + violet) ===== */
var NAV_IC={
  home:'<path class="a" d="M2.5 8L9 2.8 15.5 8v6.6a1.4 1.4 0 0 1-1.4 1.4H3.9a1.4 1.4 0 0 1-1.4-1.4z"/><path class="b" d="M7 16v-4.2h4V16"/><circle class="f" cx="13.6" cy="4.4" r="1.3"/>',
  lib:'<rect class="a" x="2.5" y="2.5" width="13" height="13" rx="3"/><path class="b" d="M7.2 7.2L5.4 9l1.8 1.8M10.8 7.2L12.6 9l-1.8 1.8"/>',
  col:'<path class="a" d="M9 2.5l6.5 3.3L9 9.1 2.5 5.8z"/><path class="b" d="M2.5 9.2L9 12.5l6.5-3.3M2.5 12.4L9 15.7l6.5-3.3"/>',
  comp:'<rect class="a" x="2.5" y="2.5" width="5.2" height="5.2" rx="1.4"/><rect class="a" x="10.3" y="10.3" width="5.2" height="5.2" rx="1.4"/><rect class="a" x="2.5" y="10.3" width="5.2" height="5.2" rx="1.4"/><circle class="b" cx="12.9" cy="5.1" r="2.7"/>',
  explore:'<circle class="a" cx="8" cy="8" r="5.2"/><path class="a" d="M12 12l3.8 3.8"/><path class="f" d="M8 5.2l.7 1.6 1.6.7-1.6.7L8 9.8l-.7-1.6-1.6-.7 1.6-.7z"/>',
  finder:'<circle class="b" cx="9" cy="9" r="6.5"/><circle class="b" cx="9" cy="9" r="3.4"/><circle class="g" cx="9" cy="9" r="1.4"/><path class="a" d="M9 .8v2.6M9 14.6v2.6M.8 9h2.6M14.6 9h2.6"/>',
  studio:'<rect class="a" x="3" y="5" width="12" height="9.5" rx="3"/><circle class="g2" cx="7" cy="9.6" r="1.2"/><circle class="g2" cx="11" cy="9.6" r="1.2"/><path class="b" d="M9 5V2.6M6.6 12.2c.7.6 1.5.8 2.4.8s1.7-.2 2.4-.8"/><circle class="f" cx="9" cy="2" r="1.1"/>',
  play:'<path class="b" d="M4.5 3.5L2 9l2.5 5.5M13.5 3.5L16 9l-2.5 5.5"/><path class="f" d="M7.2 6v6l4.8-3z"/>',
  check:'<path class="b" d="M9 1.8l5.8 2.3v4.4c0 3.6-2.5 6.6-5.8 7.7-3.3-1.1-5.8-4.1-5.8-7.7V4.1z"/><path class="a" d="M6.2 9l2 2 3.8-4"/>',
  doc:'<path class="b" d="M9 15.6S2.3 11.8 2.3 6.9A3.6 3.6 0 0 1 9 5a3.6 3.6 0 0 1 6.7 1.9c0 4.9-6.7 8.7-6.7 8.7z"/><path class="a" d="M4 9.2h2.6l1.2-2.2 1.8 4 1.2-1.8H14"/>',
  brand:'<path class="a" d="M9 2.3a6.7 6.7 0 0 0 0 13.4c1 0 1.5-.6 1.5-1.3 0-.9-.8-1.2-.8-2 0-.8.6-1.4 1.4-1.4h1.7a2.9 2.9 0 0 0 2.9-2.9C15.7 4.9 12.7 2.3 9 2.3z"/><circle class="g2" cx="5.6" cy="8.4" r="1.1"/><circle class="g" cx="7.6" cy="5.4" r="1.1"/><circle class="g2" cx="11.2" cy="5.6" r="1.1"/>',
  star:'<path class="a" d="M9 2.2l2 4.2 4.6.6-3.4 3.2.9 4.6L9 12.6l-4.1 2.2.9-4.6L2.4 7l4.6-.6z"/><path class="f" d="M15.2 1.6l.45 1 1 .45-1 .45-.45 1-.45-1-1-.45 1-.45z"/>',
  user:'<circle class="a" cx="9" cy="6.2" r="3.2"/><path class="b" d="M2.8 15.8c.8-3 3.3-4.8 6.2-4.8s5.4 1.8 6.2 4.8"/>',
  gear:'<circle class="a" cx="9" cy="9" r="2.4"/><path class="b" d="M9 1.8v2.1M9 14.1v2.1M1.8 9h2.1M14.1 9h2.1M3.9 3.9l1.5 1.5M12.6 12.6l1.5 1.5M3.9 14.1l1.5-1.5M12.6 5.4l1.5-1.5"/>',
  grid:'<rect class="a" x="2.5" y="2.5" width="13" height="4.5" rx="1.4"/><rect class="b" x="2.5" y="9.5" width="5.5" height="6" rx="1.4"/><rect class="b" x="10" y="9.5" width="5.5" height="6" rx="1.4"/>',
  chat:'<path class="a" d="M3 3.5h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H8l-3.5 3v-3H3a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1z"/><path class="b" d="M5.5 7h7M5.5 9.5h4.5"/>',
  book:'<path class="a" d="M2.5 3.5h4.2A2.3 2.3 0 0 1 9 5.8v10a1.8 1.8 0 0 0-1.8-1.8H2.5z"/><path class="b" d="M15.5 3.5h-4.2A2.3 2.3 0 0 0 9 5.8v10a1.8 1.8 0 0 1 1.8-1.8h4.7z"/>',
  wave:'<path class="a" d="M1.8 9c1.6-3.4 3.2-3.4 4.8 0s3.2 3.4 4.8 0 3.2-3.4 4.8 0"/><circle class="f" cx="15" cy="4" r="1.2"/>',
  clock:'<circle class="b" cx="9" cy="9" r="6.6"/><path class="a" d="M9 5.2V9l2.6 1.6"/><path class="a" d="M1.4 5.5A8 8 0 0 1 4 2.3"/>'
};
function navIcon(k,tone){
  return '<span class="ni'+(tone?' ni-'+tone:'')+'" aria-hidden="true"><svg viewBox="0 0 18 18">'+(NAV_IC[k]||'')+'</svg></span>';
}
/* ===== SIDEBAR NAV ===== */
function buildSidebar(){
  var nav=$('#sb-nav');
  function nl(v,icon,label,extra){return '<a href="#'+v+'" class="nl" data-v="'+v+'">'+icon+label+(extra||'')+'</a>'}
  /* Grouped by what the user is trying to do. Every route from the previous sidebar is still listed. */
  var h='<h6>DISCOVER</h6>';
  h+=nl('home',navIcon('home'),'Home');
  h+=nl('components',navIcon('comp','v'),'Components','<span class="ct">'+R.length+'</span>');
  h+=nl('sections',navIcon('grid'),'Sections');
  h+=nl('templates',navIcon('col','v'),'Templates');
  h+=nl('animations',navIcon('wave','v'),'Animations');
  h+=nl('prompts',navIcon('chat'),'Prompts');
  h+='<h6>CREATE</h6>';
  h+=nl('playground',navIcon('play','v'),'Playground');
  h+=nl('ai',navIcon('finder'),'AI Studio');
  h+=nl('brand-kits',navIcon('brand','v'),'Brand Kits');
  h+='<h6>CHECK &amp; FIX</h6>';
  h+=nl('a11y',navIcon('check','v'),'Accessibility Check');
  h+=nl('checkfix',navIcon('check'),'Code Check &amp; Fix');
  h+='<h6>WORKSPACE</h6>';
  h+=nl('dashboard',navIcon('grid','v'),'Dashboard');
  h+=nl('projects',navIcon('col'),'Projects');
  h+=nl('collections',navIcon('col','v'),'Collections');
  h+=nl('favorites',navIcon('star'),'Favorites','<span class="ct" id="fav-ct">'+favs.length+'</span>');
  h+=nl('recent',navIcon('clock'),'Recently Used');
  h+=nl('account',navIcon('user','v'),'My Account');
  h+=nl('settings',navIcon('gear'),'Settings');
  h+='<h6>LEARN</h6>';
  h+=nl('learn',navIcon('book','v'),'Learn');
  h+='<details class="sb-more" data-sb-group="guides"><summary>Platform guides</summary>';
  PFS.forEach(function(p){
    if(p.k==='generic')return;
    h+='<a href="#platform-'+p.k+'" class="nl" data-v="platform-'+p.k+'">'+pfIcon(p)+p.n+'</a>';
  });
  h+='</details>';
  h+='<details class="sb-more" data-sb-group="more"><summary>More tools</summary>';
  h+=nl('finder',navIcon('finder','v'),'Find My Component');
  h+=nl('library',navIcon('lib','v'),'Code Library');
  h+=nl('explore',navIcon('explore'),'Explorer');
  h+=nl('studio',navIcon('studio'),'Mascot Studio');
  h+='</details>';
  nav.innerHTML=h;
  /* keep a collapsed group open while one of its pages is active */
  function openActiveGroup(){setTimeout(function(){$$('#sb-nav details.sb-more').forEach(function(d){if(d.querySelector('a.nl.on'))d.open=true})},0)}
  window.addEventListener('hashchange',openActiveGroup);openActiveGroup();
}

function iconSvg(k){
  var m={
    home:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M2 7.5L9 2l7 5.5V15a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 2 15z"/><path d="M6.5 16.5V10h5v6.5"/></svg>',
    lib:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="2" width="14" height="14" rx="2"/><path d="M6 6h6M6 9h6M6 12h3"/></svg>',
    col:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="1" y="3" width="7" height="5" rx="1"/><rect x="10" y="3" width="7" height="5" rx="1"/><rect x="1" y="10" width="7" height="5" rx="1"/><rect x="10" y="10" width="7" height="5" rx="1"/></svg>',
    comp:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="2" y="2" width="6" height="6" rx="1"/><rect x="10" y="2" width="6" height="6" rx="1"/><rect x="2" y="10" width="6" height="6" rx="1"/><circle cx="13" cy="13" r="3"/></svg>',
    play:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 4l9 5-9 5z"/></svg>',
    check:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 9l3 3 5-6"/><circle cx="9" cy="9" r="7"/></svg>',
    doc:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M9 2a7 7 0 1 0 0 14A7 7 0 0 0 9 2z"/><path d="M6 10c0-2 1.5-3 3-3s2 .5 2 1.5c0 1.5-2 1.5-2 3"/><circle cx="9" cy="13" r=".5" fill="currentColor"/></svg>',
    brand:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="9" cy="9" r="7"/><circle cx="9" cy="9" r="3"/><line x1="9" y1="2" x2="9" y2="5"/><line x1="9" y1="13" x2="9" y2="16"/><line x1="2" y1="9" x2="5" y2="9"/><line x1="13" y1="9" x2="16" y2="9"/></svg>',
    star:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><polygon points="9,2 11,7 16,7.3 12.2,10.5 13.3,15.5 9,13 4.7,15.5 5.8,10.5 2,7.3 7,7"/></svg>',
    clock:'<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="9" cy="9" r="7"/><polyline points="9,5 9,9 12,11"/></svg>'
  };
  return m[k]||'';
}

/* ===== ROUTER ===== */
function route(){
  var h=location.hash.slice(1)||'home';
  /* Platform layer (platform/*.js) handles the new routes and the 404 page; legacy routes continue below. */
  if(window.CX&&window.CX.tryRoute&&window.CX.tryRoute(location.hash,$('#app')))return;
  var parts=h.split('/');
  var view=parts[0];
  var sub=parts.slice(1).join('/');
  /* compat: old dash-separated routes */
  if(!sub&&h.indexOf('-')>0){var dp=h.split('-');view=dp[0];sub=dp.slice(1).join('-')}
  var app=$('#app');
  app.innerHTML='';
  /* highlight sidebar */
  $$('.sb a.nl').forEach(function(a){var dv=a.getAttribute('data-v');var on=dv===h||dv===view||(dv==='checkfix'&&(view==='checker'||view==='doctor'));a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  /* legacy views: clear a stale top-nav highlight left by the previous page */
  $$('.cx-topnav a').forEach(function(a){if(a.getAttribute('data-nav')===view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  /* close mobile sidebar */
  $('#sb').classList.remove('on');

  /* LAB hook: beforeRoute */
  var LAB=window.CL_LAB;
  if(LAB&&LAB.beforeRoute)LAB.beforeRoute(h);

  /* LAB views take priority */
  var labHandled=false;
  if(LAB&&LAB.views){
    if(view==='home'&&LAB.views.home){LAB.views.home(app,CAPI);labHandled=true}
    else if(view==='explore'&&LAB.views.explore){LAB.views.explore(app,CAPI);labHandled=true}
    else if(view==='finder'&&LAB.views.finder){LAB.views.finder(app,CAPI);labHandled=true}
    else if(view==='studio'&&LAB.views.studio){LAB.views.studio(app);labHandled=true}
    else if(view==='playground'&&LAB.views.playground){
      labHandled=LAB.views.playground(app,CAPI,sub||null);
    }
    else if(view==='remix'&&sub&&LAB.views.playground){
      labHandled=LAB.views.playground(app,CAPI,sub,'remix');
    }
    else if(view==='component'&&sub&&LAB.views.explore){
      LAB.views.explore(app,CAPI);labHandled=true;
      history.replaceState(null,'',location.pathname+location.search+'#component/'+encodeURIComponent(sub));
      ensureRecipe(sub).then(openDrawer).catch(function(){toast('Component not found')});
    }
  }

  app.classList.toggle('lab-view',!!labHandled);
  if(!labHandled){
    if(view==='home')renderHome(app);
    else if(view==='library')renderLibrary(app);
    else if((view==='category'||view==='cat')&&sub)renderCategory(sub,app);
    else if(view==='search')renderSearch(app);
    else if(view==='platform'&&sub)renderPlatform(sub,app);
    else if(view==='collections')renderCollections(app);
    else if(view==='collection'&&sub)renderCollection(sub,app);
    else if(view==='components')renderComponents(app);
    else if(view==='playground')renderPlayground(app);
    else if(view==='checker')renderCheckFix(app,'check');
    else if(view==='doctor')renderCheckFix(app,'fix');
    else if(view==='checkfix')renderCheckFix(app,'check');
    else if(view==='brand')renderBrand(app);
    else if(view==='saved')renderSaved(app);
    else if(view==='recent')renderRecent(app);
    else renderHome(app);
  }
  if(view!=='home')addBackBar(app,view,sub);
  /* legacy views: keep the tab title in sync with the page heading */
  if(window.CX&&CX.setMeta){var h1=app.querySelector('h1');CX.setMeta(h1?h1.textContent.replace(/\s+/g,' ').trim():'','')}
  lazyPreviews();

  /* LAB hook: afterRoute */
  if(LAB&&LAB.afterRoute)LAB.afterRoute(h,app);
}

/* ===== BACK BAR (every inner page) ===== */
var navDepth=0;
window.addEventListener('hashchange',function(){navDepth++});
var PARENT={category:['library','Code Library'],cat:['library','Code Library'],collection:['collections','Collections'],component:['explore','Explorer'],playground:['explore','Explorer'],remix:['explore','Explorer']};
function addBackBar(app,view,sub){
  if(app.querySelector('.backbar'))return;
  var par=(sub&&PARENT[view])||['home','Home'];
  var titleEl=app.querySelector('h1');
  var title=titleEl?titleEl.textContent.replace(/\s+/g,' ').trim():'';
  var bar=document.createElement('div');
  bar.className='backbar';
  bar.innerHTML='<button type="button" class="btn sm back-btn" aria-label="Go back"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3L5 8l5 5"/></svg>Back</button>'
    +'<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a>'
    +(par[0]!=='home'?'<span>/</span><a href="#'+par[0]+'">'+esc(par[1])+'</a>':'')
    +(title?'<span>/</span><b>'+esc(title)+'</b>':'')+'</nav>';
  bar.querySelector('.back-btn').addEventListener('click',function(){
    if(navDepth>0){navDepth-=2;history.back()}
    else location.hash='#'+par[0];
  });
  app.insertBefore(bar,app.firstChild);
}

/* category type labels (like the reference: IMAGE, BUTTON, HEADING, etc.) */
var CAT_LABELS={buttons:'BUTTON OR LINK',images:'IMAGE',text:'HEADING',scroll:'SCROLL EFFECT',rows:'SECTION',cards:'CARD',forms:'FORM ELEMENT',backgrounds:'BACKGROUND',hover:'HOVER EFFECT',navigation:'NAVIGATION',modals:'POPUP',countdown:'COUNTDOWN',progress:'PROGRESS',social:'SOCIAL PROOF',video:'VIDEO',footers:'FOOTER',dividers:'DIVIDER',loading:'ANIMATION'};
(window.CL_CATS||[]).forEach(function(c){if(c.lbl)CAT_LABELS[c.k]=c.lbl});

/* ===== RECIPE CARD ===== */
function recipeCard(r){
  var id=rid(r);
  var isFav=favs.indexOf(id)!==-1;
  var cat=CAT_MAP[r.c];
  var typeLabel=CAT_LABELS[r.c]||r.c.toUpperCase();
  var tags=[];
  if(hasCss(r)&&hasJs(r))tags.push('<span class="tag js">CSS+JS</span>');
  else if(hasCss(r))tags.push('<span class="tag css">CSS</span>');
  if(hasJs(r)&&!hasCss(r))tags.push('<span class="tag js">JS</span>');
  tags.push('<span class="tag">'+esc(r.l||'Easy')+'</span>');
  tags.push('<span class="tag" style="color:var(--acc)">Responsive</span>');
  var d=el('div','rcard');
  d.setAttribute('data-id',id);
  d.innerHTML='<div class="rprev"><iframe data-src="'+esc(id)+'" sandbox="allow-scripts" title="'+esc(r.n)+'" loading="lazy"></iframe><button class="rl" title="Reload"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M1.5 7a5.5 5.5 0 0 1 9.4-3.9M12.5 1v4h-4"/><path d="M12.5 7a5.5 5.5 0 0 1-9.4 3.9M1.5 13V9h4"/></svg></button></div>'
    +'<div class="rbody"><div class="rmeta"><span class="tag type-label">'+typeLabel+'</span>'+tags.join('')+'</div>'
    +'<strong>'+esc(r.n)+'</strong>'
    +'<p style="font-size:13px;color:var(--mute);margin:4px 0 0">'+esc(r.d)+'</p>'
    +'<div class="rcompat"><svg viewBox="0 0 12 12" fill="none" stroke="var(--acc)" stroke-width="1.2"><circle cx="6" cy="6" r="5"/><path d="M4 6l1.5 1.5L8 5"/></svg><span>Portable HTML/CSS/JS</span></div></div>'
    +'<div class="rfoot"><button class="star'+(isFav?' on':'')+'" title="Save" data-fav="'+esc(id)+'"><svg viewBox="0 0 16 16" fill="'+(isFav?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.3"><polygon points="8,1.5 9.9,5.5 14.3,6 11.1,9 11.9,13.5 8,11.3 4.1,13.5 4.9,9 1.7,6 6.1,5.5"/></svg></button>'
    +'<button class="btn sm pri works" data-open="'+esc(id)+'"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 2h7v10H5"/><path d="M2 4h7v10H2z" fill="currentColor" opacity=".15"/></svg>Use This Code</button></div></div>';
  return d;
}

/* ===== VIEWS ===== */
function renderHome(app){
  var sec=el('div','page');
  /* hero */
  var hero=el('div','hero');
  hero.innerHTML='<div class="eyebrow">READY-TO-PASTE CODE LIBRARY</div>'
    +'<h1 style="font-size:clamp(32px,5vw,56px);line-height:1.1;font-weight:700">Design better.<br><span style="background:linear-gradient(135deg,var(--acc),var(--vio));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">Build faster.</span></h1>'
    +'<p style="max-width:540px;color:var(--mute);font-size:17px;margin-top:14px">Your creative library for beautiful interfaces and better code. '+R.length+'+ UI recipes for every major website builder.</p>'
    +'<div style="display:flex;gap:10px;margin-top:22px;flex-wrap:wrap"><a href="#library" class="btn pri">Explore Library</a><button class="btn vio" id="hero-ai"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M8 14a6 6 0 1 0-5.2-3L2 14l3-.8A6 6 0 0 0 8 14z"/></svg>Ask Codely AI</button></div>'
    +'<div class="hero-stats"><div><strong>'+R.length+'+</strong><span>Recipes</span></div><div><strong>'+PFS.length+'</strong><span>Platforms</span></div><div><strong>'+CATS.length+'</strong><span>Categories</span></div><div><strong>'+COLS.length+'</strong><span>Collections</span></div></div>';
  sec.appendChild(hero);

  /* category strips */
  var sh=el('div','sec-h','<h2>Code Library</h2><a href="#library" class="btn sm ghost">View All</a>');
  sec.appendChild(sh);
  CATS.slice(0,6).forEach(function(cat){
    var items=catRecipes(cat.k);
    var strip=el('div','strip');
    strip.innerHTML='<div class="si"><span>'+cat.ic+'</span><strong>'+cat.n+'</strong><span style="color:var(--dim);font-size:13px">'+items.length+' recipes</span></div><a href="#category-'+cat.k+'" class="go"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 3l5 5-5 5"/></svg></a>';
    var grid=el('div','rgrid');
    items.slice(0,4).forEach(function(r){grid.appendChild(recipeCard(r))});
    strip.appendChild(grid);
    sec.appendChild(strip);
  });

  /* collections preview */
  var ch=el('div','sec-h','<h2>Curated Collections</h2><a href="#collections" class="btn sm ghost">View All</a>');
  sec.appendChild(ch);
  var cg=el('div','colgrid');
  COLS.slice(0,4).forEach(function(c){
    cg.innerHTML+='<a href="#collection-'+c.k+'" class="colcard"><div class="cf" style="background:'+c.color+'"></div><strong>'+esc(c.n)+'</strong><p>'+esc(c.desc)+'</p><span style="font-size:12px;color:var(--dim)">'+c.items.length+' recipes</span></a>';
  });
  sec.appendChild(cg);
  app.appendChild(sec);
}

function renderLibrary(app){
  var sec=el('div','page');
  sec.innerHTML='<div class="page-h"><h1>Code Library</h1><p style="color:var(--mute)">'+R.length+'+ ready-to-paste UI recipes across '+CATS.length+' categories</p></div>';
  /* category grid */
  var g=el('div','cgrid');
  CATS.forEach(function(cat){
    var n=catRecipes(cat.k).length;
    g.innerHTML+='<a href="#category-'+cat.k+'" class="ccard"><div class="ci">'+cat.ic+'</div><strong>'+cat.n+'</strong><span class="oc">'+n+' recipes</span></a>';
  });
  sec.appendChild(g);
  app.appendChild(sec);
}

function renderCategory(catKey,app){
  var cat=CAT_MAP[catKey];
  if(!cat){app.innerHTML='<div class="page"><div class="empty">Category not found.</div></div>';return}
  var items=catRecipes(catKey);
  var sec=el('div','page');
  sec.innerHTML='<a href="#library" class="back"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3L5 8l5 5"/></svg>Library</a>'
    +'<div class="page-h"><h1>'+cat.ic+' '+cat.n+'</h1><p style="color:var(--mute)">'+items.length+' recipes</p></div>';
  /* filters */
  var fl=el('div','filters');
  fl.innerHTML='<button class="fchip on" data-f="all">All</button><button class="fchip" data-f="Easy">Easy</button><button class="fchip" data-f="Medium">Medium</button><button class="fchip" data-f="Advanced">Advanced</button>';
  sec.appendChild(fl);
  var grid=el('div','rgrid');grid.id='cat-grid';
  items.forEach(function(r){grid.appendChild(recipeCard(r))});
  sec.appendChild(grid);
  app.appendChild(sec);

  /* filter logic */
  $$('.fchip',fl).forEach(function(btn){
    btn.onclick=function(){
      $$('.fchip',fl).forEach(function(b){b.classList.remove('on')});
      btn.classList.add('on');
      var f=btn.getAttribute('data-f');
      $$('.rcard',grid).forEach(function(card){
        var r=byId[card.getAttribute('data-id')];
        card.style.display=(f==='all'||(r&&r.l===f))?'':'none';
      });
    };
  });
}

function renderSearch(app){
  var q=($('#q').value||'').toLowerCase().trim();
  var sec=el('div','page');
  if(!q){sec.innerHTML='<div class="empty">Type something to search...</div>';app.appendChild(sec);return}
  var results;
  if(window.CodelyRegistry&&window.CX&&CX.reg)results=CodelyRegistry.query(CX.reg,{q:q}).map(function(rec){return rec.raw});
  else results=R.filter(function(r){return r.n.toLowerCase().indexOf(q)!==-1||r.d.toLowerCase().indexOf(q)!==-1||r.c.indexOf(q)!==-1});
  sec.innerHTML='<div class="page-h"><h1>Search: "'+esc(q)+'"</h1><p style="color:var(--mute)">'+results.length+' result'+(results.length!==1?'s':'')+'</p></div>';
  if(!results.length){sec.innerHTML+='<div class="empty">No approved recipes match the full request. Try fewer words or <a href="#components?q='+encodeURIComponent(q)+'">review related alternatives</a>.</div>';app.appendChild(sec);return}
  var grid=el('div','rgrid');
  results.forEach(function(r){grid.appendChild(recipeCard(r))});
  sec.appendChild(grid);
  app.appendChild(sec);
}

function renderPlatform(pfk,app){
  var pf=PF_MAP[pfk];
  if(!pf){app.innerHTML='<div class="page"><div class="empty">Platform not found.</div></div>';return}
  var sec=el('div','page');
  sec.innerHTML='<div class="page-h"><div style="display:flex;align-items:center;gap:14px">'+pfIcon(pf,'pf-lg')+'<div><span class="badge">Manual implementation guide</span><h1>'+pf.n+'</h1><p style="color:var(--mute);margin-top:2px">Code export and platform-specific paste instructions</p></div></div></div>'
    +'<div class="note"><strong>No native connection.</strong> Codely does not connect to or publish directly to '+pf.n+'. Complete website and funnel publishing to this platform is unsupported. Verify plan requirements and platform policies before adding custom code.</div>';
  var steps=PF_STEPS[pfk]||PF_STEPS.generic;
  var box=el('div','box');
  box.innerHTML='<h3 style="margin-bottom:12px">Where to paste your code</h3>';
  var sl=el('div','steps');
  steps.forEach(function(s,i){sl.innerHTML+='<div class="step"><strong>'+s.t+'</strong><p>'+s.s+'</p></div>'});
  box.appendChild(sl);
  sec.appendChild(box);

  var tips=el('div','tips');
  tips.innerHTML='<div class="note g"><strong>Manual workflow:</strong> When selecting a recipe, choose "'+pf.n+'" as the export target to get code and paste instructions. This does not create a platform connection.</div>';
  sec.appendChild(tips);

  /* all recipes */
  sec.innerHTML+='<div class="sec-h"><h2>Available Recipes</h2><p style="color:var(--mute)">Review each recipe\'s source and requirements for compatibility with '+pf.n+'.</p></div>';
  var grid=el('div','rgrid');
  R.slice(0,12).forEach(function(r){grid.appendChild(recipeCard(r))});
  sec.appendChild(grid);
  if(R.length>12){
    var more=el('div','','<a href="#library" class="btn" style="margin:24px auto;display:block;width:max-content">Browse All '+R.length+' Recipes</a>');
    sec.appendChild(more);
  }
  app.appendChild(sec);
}

function renderCollections(app){
  var sec=el('div','page');
  sec.innerHTML='<div class="page-h"><h1>Curated Collections</h1><p style="color:var(--mute)">Pre-built recipe packs for common page types</p></div>';
  var g=el('div','colgrid');
  COLS.forEach(function(c){
    g.innerHTML+='<a href="#collection-'+c.k+'" class="colcard"><div class="cf" style="background:'+c.color+'"></div><strong>'+esc(c.n)+'</strong><p>'+esc(c.desc)+'</p><span style="font-size:12px;color:var(--dim)">'+c.items.length+' recipes</span></a>';
  });
  sec.appendChild(g);
  app.appendChild(sec);
}

function renderCollection(ck,app){
  var col=null;COLS.forEach(function(c){if(c.k===ck)col=c});
  if(!col){app.innerHTML='<div class="page"><div class="empty">Collection not found.</div></div>';return}
  var sec=el('div','page');
  sec.innerHTML='<a href="#collections" class="back"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M10 3L5 8l5 5"/></svg>Collections</a>'
    +'<div class="page-h"><div style="display:inline-block;width:8px;height:32px;border-radius:4px;background:'+col.color+';margin-right:14px;vertical-align:middle"></div><h1 style="display:inline;vertical-align:middle">'+esc(col.n)+'</h1><p style="color:var(--mute);margin-top:8px">'+esc(col.desc)+'</p></div>';
  var grid=el('div','rgrid');
  var found=0;
  col.items.forEach(function(id){var r=byId[id];if(r){grid.appendChild(recipeCard(r));found++}});
  if(!found)grid.innerHTML='<div class="empty">No recipes found for this collection.</div>';
  sec.appendChild(grid);
  app.appendChild(sec);
}

function renderComponents(app){
  var sec=el('div','page');
  sec.innerHTML='<div class="page-h"><h1>Full-width Components</h1><p style="color:var(--mute)">Recipes designed as full-width sections and layouts</p></div>';
  var items=R.filter(function(r){return r.p==='full'});
  if(!items.length){sec.innerHTML+='<div class="empty">No full-width components yet.</div>';app.appendChild(sec);return}
  var grid=el('div','rgrid');
  items.forEach(function(r){grid.appendChild(recipeCard(r))});
  sec.appendChild(grid);
  app.appendChild(sec);
}

function renderSaved(app){
  var sec=el('div','page');
  sec.innerHTML='<div class="page-h"><h1>Saved Recipes</h1><p style="color:var(--mute)">'+favs.length+' saved recipe'+(favs.length!==1?'s':'')+'</p></div>';
  if(!favs.length){sec.innerHTML+='<div class="empty">No saved recipes yet. Click the star on any recipe to save it here.</div>';app.appendChild(sec);return}
  var grid=el('div','rgrid');
  favs.forEach(function(id){var r=byId[id];if(r)grid.appendChild(recipeCard(r))});
  sec.appendChild(grid);
  app.appendChild(sec);
}

function renderRecent(app){
  recent=lsGet('codely-recent',[]);
  var sec=el('div','page');
  sec.innerHTML='<div class="page-h"><h1>Recently Used</h1><p style="color:var(--mute)">Recipes whose code you successfully copied on this device</p></div>';
  if(!recent.length){sec.innerHTML+='<div class="empty">No recently used recipes yet. Copy a recipe\'s code to see it here.</div>';app.appendChild(sec);return}
  var grid=el('div','rgrid');
  recent.forEach(function(id){var r=byId[id];if(r)grid.appendChild(recipeCard(r))});
  sec.appendChild(grid);
  app.appendChild(sec);
}

/* ===== PLAYGROUND ===== */
function renderPlayground(app){
  var sec=el('div','page');
  sec.innerHTML='<div class="tool-h"><div class="ti"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 3L5 7l3 4"/><path d="M16 3l3 4-3 4"/><line x1="14" y1="2" x2="10" y2="12"/></svg></div><div><h1>Code Playground</h1><p style="color:var(--mute)">Test HTML, CSS, and JavaScript live</p></div></div>';
  sec.innerHTML+='<div class="pg" id="pg-wrap"><div class="edit"><label>HTML</label><textarea class="code" id="pg-html" rows="6" placeholder="<div class=&quot;my-box&quot;>Hello!</div>"></textarea><label>CSS</label><textarea class="code" id="pg-css" rows="6" placeholder=".my-box { padding:20px; background:#a3ff12; color:#0b0f17; }"></textarea><label>JS</label><textarea class="code" id="pg-js" rows="4" placeholder="// Your JavaScript here"></textarea><button class="btn pri" id="pg-run"><svg viewBox="0 0 16 16" fill="currentColor"><path d="M4 2l10 6-10 6z"/></svg>Run</button></div><div class="prevbox" style="flex:1"><div class="prevbar"><span style="font-size:13px;color:var(--mute)">Preview</span></div><div class="prevstage"><iframe id="pg-iframe" sandbox="allow-scripts" title="Playground preview"></iframe></div></div></div>';
  app.appendChild(sec);
  $('#pg-run').onclick=function(){
    var h=$('#pg-html').value,c=$('#pg-css').value,j=$('#pg-js').value;
    var doc='<!DOCTYPE html><html><head><style>*{box-sizing:border-box;margin:0}body{background:#22272B;color:#F5F5F0;font:15px/1.5 Inter,system-ui,sans-serif;padding:24px}'+c+'</style></head><body>'+h+'<script>'+j+'<\/script></body></html>';
    $('#pg-iframe').srcdoc=doc;
  };
}

/* ===== CODE CHECKER ===== */
function renderCheckFix(app,tab){
  tab=tab||'check';
  var sec=el('div','page');
  sec.innerHTML='<div class="tool-h"><div class="ti"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-6"/></svg></div><div><h1>Code Check &amp; Fix</h1><p style="color:var(--mute)">Paste your code to check for issues or get automatic fixes</p></div></div>';
  var isCheck=tab==='check';
  sec.innerHTML+='<div class="cf-tabs" role="tablist" aria-label="Check or Fix">'
    +'<button role="tab" class="cf-tab'+(isCheck?' on':'')+'" id="cf-tab-check" aria-selected="'+(isCheck?'true':'false')+'" aria-controls="cf-panel-check" tabindex="'+(isCheck?'0':'-1')+'">Check</button>'
    +'<button role="tab" class="cf-tab'+(!isCheck?' on':'')+'" id="cf-tab-fix" aria-selected="'+(!isCheck?'true':'false')+'" aria-controls="cf-panel-fix" tabindex="'+(!isCheck?'0':'-1')+'">Fix</button>'
    +'</div>';
  /* Check panel */
  sec.innerHTML+='<div role="tabpanel" id="cf-panel-check" aria-labelledby="cf-tab-check"'+(isCheck?'':' hidden')+'>'
    +'<p class="tool-scope">Rule-based checks for common paste mistakes: smart quotes, unbalanced CSS braces, HTML inside CSS, JavaScript syntax errors, duplicate IDs, selectors that match nothing, insecure image links and platform notes. It is not a full validator or linter. Want an automatic repair attempt instead? Switch to the <b>Fix</b> tab.</p>'
    +'<div class="tool-work"><div class="tool-in">'
    +'<div class="form-grid"><div class="fld"><label for="ck-pf">Where will this code run?</label><select id="ck-pf">'+PFS.map(function(p){return'<option value="'+p.k+'">'+p.n+'</option>'}).join('')+'</select></div><div class="fld"><label for="ck-sel">Target selector (optional)</label><input class="inp" id="ck-sel" placeholder=".my-element"></div></div>'
    +'<div class="tool-ed"><label for="ck-html">HTML</label><textarea class="code" id="ck-html" rows="9" spellcheck="false" placeholder="Paste your HTML here..."></textarea></div>'
    +'<div class="tool-ed"><label for="ck-css">CSS</label><textarea class="code" id="ck-css" rows="9" spellcheck="false" placeholder="Paste your CSS here..."></textarea></div>'
    +'<div class="tool-ed"><label for="ck-js">JavaScript</label><textarea class="code" id="ck-js" rows="7" spellcheck="false" placeholder="Paste your JS here..."></textarea></div>'
    +'<button type="button" class="btn pri" id="ck-run" style="margin-top:12px"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="6"/><path d="M5.5 8l2 2 3-3.5"/></svg>Check Code</button>'
    +'</div><div class="tool-out" aria-live="polite"><h2 class="tool-out-h">Results</h2><div id="ck-results"><div class="tool-empty">Paste code on the left and choose <b>Check Code</b>. Errors, warnings and platform tips appear here, most serious first.</div></div></div></div>'
    +'</div>';
  /* Fix panel */
  sec.innerHTML+='<div role="tabpanel" id="cf-panel-fix" aria-labelledby="cf-tab-fix"'+(!isCheck?'':' hidden')+'>'
    +'<p class="tool-scope">Code Doctor runs rule-based repairs on pasted code. It applies safe automatic fixes (smart quotes, missing closing braces, http image links, Dropbox links) and gives tips for the issue you pick. It does not use AI and cannot see your live site. Only want a list of problems? Switch to the <b>Check</b> tab.</p>'
    +'<div class="tool-work"><div class="tool-in">'
    +'<div class="fld"><label for="dr-issue">What\'s the issue?</label><select id="dr-issue">'+(window.CodelyCodeDoctor?CodelyCodeDoctor.CATEGORIES:[]).map(function(item){return'<option value="'+item.id+'">'+esc(item.label)+'</option>'}).join('')+'</select></div>'
    +'<div class="fld" id="dr-other-wrap" hidden><label for="dr-other">Describe the other issue</label><textarea id="dr-other" rows="3" placeholder="What did you expect, what happened, and any error message?"></textarea></div>'
    +'<div class="tool-ed"><label for="dr-code">Your code</label><textarea class="code" id="dr-code" rows="18" spellcheck="false" placeholder="Paste your full code here (HTML, CSS, JS — all together is fine)..."></textarea></div>'
    +'<button type="button" class="btn pri" id="dr-run" style="margin-top:12px"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2z"/><path d="M5 10s1 1.5 3 1.5 3-1.5 3-1.5"/></svg>Fix My Code</button>'
    +'</div><div class="tool-out" aria-live="polite"><h2 class="tool-out-h">Report</h2><div id="dr-results"><div class="tool-empty">Pick the issue, paste your code and choose <b>Fix My Code</b>. Applied fixes and tips appear here, followed by the corrected code to copy.</div></div></div></div>'
    +'</div>';
  app.appendChild(sec);
  var drIssue=$('#dr-issue');if(drIssue)drIssue.onchange=function(){var show=this.value==='other';$('#dr-other-wrap').hidden=!show;$('#dr-other').required=show;if(show)$('#dr-other').focus()};
  /* Tab switching */
  var tabs=sec.querySelectorAll('.cf-tab');
  var panels=[sec.querySelector('#cf-panel-check'),sec.querySelector('#cf-panel-fix')];
  function switchTab(idx){
    tabs.forEach(function(t,i){var on=i===idx;t.classList.toggle('on',on);t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1});
    panels.forEach(function(p,i){if(i===idx)p.removeAttribute('hidden');else p.setAttribute('hidden','')});
    tabs[idx].focus();
  }
  tabs[0].onclick=function(){switchTab(0)};
  tabs[1].onclick=function(){switchTab(1)};
  sec.querySelector('.cf-tabs').onkeydown=function(e){
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      var cur=e.key==='ArrowRight'?1:0;
      switchTab(cur);
      e.preventDefault();
    }
  };
  $('#ck-run').onclick=function(){runChecker()};
  $('#dr-run').onclick=function(){runDoctor()};
}

function runChecker(){
  var html=$('#ck-html').value.trim();
  var css=$('#ck-css').value.trim();
  var js=$('#ck-js').value.trim();
  var pf=$('#ck-pf').value;
  var sel=$('#ck-sel').value.trim();
  var out=$('#ck-results');
  var issues=[];
  if(!html&&!css&&!js){out.innerHTML='<div class="res tip">Paste some code above to check it.</div>';return}
  /* smart quotes */
  var sq=/[“”‘’]/;
  if(sq.test(html)||sq.test(css)||sq.test(js))issues.push({t:'error',m:'Smart quotes detected (“ ” ‘ ’). Replace them with straight quotes (" or \').'});
  /* style in HTML box */
  if(/<style[\s>]/i.test(html))issues.push({t:'warn',m:'Your HTML contains a <code>&lt;style&gt;</code> block. Move CSS rules to the CSS box for cleaner code.'});
  if(/<script[\s>]/i.test(html))issues.push({t:'warn',m:'Your HTML contains a <code>&lt;script&gt;</code> block. Move JavaScript to the JS box.'});
  /* CSS issues */
  if(css){
    var opens=(css.match(/\{/g)||[]).length,closes=(css.match(/\}/g)||[]).length;
    if(opens!==closes)issues.push({t:'error',m:'CSS brace mismatch: '+opens+' opening { vs '+closes+' closing }.'});
    if(/<\/?div|<\/?span|<\/?p[\s>]/i.test(css))issues.push({t:'error',m:'HTML tags found inside CSS. Make sure you\'re pasting CSS only in the CSS box.'});
    if(css.indexOf('backdrop-filter')!==-1&&css.indexOf('-webkit-backdrop-filter')===-1)issues.push({t:'warn',m:'Using <code>backdrop-filter</code> without <code>-webkit-backdrop-filter</code>. Add the prefix for Safari support.'});
  }
  /* JS issues */
  if(js){
    var jsCheckBlocked=false;
    try{new Function(js)}catch(e){
      if(e instanceof EvalError||/unsafe-eval|Content Security Policy/i.test(e.message||''))jsCheckBlocked=true;
      else issues.push({t:'error',m:'JavaScript syntax error: '+esc(e.message)});
    }
    if(jsCheckBlocked){
      var jo=(js.match(/\{/g)||[]).length,jc=(js.match(/\}/g)||[]).length,po=(js.match(/\(/g)||[]).length,pc=(js.match(/\)/g)||[]).length;
      if(jo!==jc)issues.push({t:'error',m:'JavaScript brace mismatch: '+jo+' opening { vs '+jc+' closing }.'});
      if(po!==pc)issues.push({t:'error',m:'JavaScript parenthesis mismatch: '+po+' opening ( vs '+pc+' closing ).'});
      issues.push({t:'tip',m:'A full JavaScript syntax check is not available here, because Codely blocks running pasted code in the main page for your safety. Only brackets were counted. Paste the script into the Playground to see real errors in its console.'});
    }
    if(/\$\s*\(/.test(js))issues.push({t:'warn',m:'jQuery (<code>$</code>) detected. Make sure jQuery is loaded on your page, or use vanilla JS.'});
    if(js.indexOf('document.querySelector')!==-1&&html){
      var sels=js.match(/querySelector\(['"]([^'"]+)['"]\)/g)||[];
      sels.forEach(function(s){
        var sel2=s.match(/['"]([^'"]+)['"]/)[1];
        if(html.indexOf(sel2.replace(/^[.#]/,''))===-1)issues.push({t:'warn',m:'Selector <code>'+esc(sel2)+'</code> in JS may not match any element in your HTML.'});
      });
    }
  }
  /* target selector */
  if(sel&&css&&css.indexOf(sel)===-1)issues.push({t:'warn',m:'Target selector <code>'+esc(sel)+'</code> not found in your CSS.'});
  /* http images */
  if(/src=["']http:\/\//i.test(html))issues.push({t:'warn',m:'Using <code>http://</code> for images. Switch to <code>https://</code> to avoid mixed-content warnings.'});
  /* duplicate ids */
  var ids=(html.match(/id=["']([^"']+)["']/gi)||[]);
  var idMap={};ids.forEach(function(s){var v=s.match(/["']([^"']+)["']/)[1];idMap[v]=(idMap[v]||0)+1});
  Object.keys(idMap).forEach(function(k){if(idMap[k]>1)issues.push({t:'error',m:'Duplicate ID <code>'+esc(k)+'</code> found '+idMap[k]+' times. IDs must be unique.'})});
  /* platform tips */
  if(pf==='wix')issues.push({t:'tip',m:'Wix embeds run in an iframe. The code can\'t style elements outside the embed block.'});
  if(pf==='squarespace'&&js)issues.push({t:'tip',m:'Squarespace JS Code Injection requires the Business plan or higher.'});
  if(pf==='webflow')issues.push({t:'tip',m:'Webflow custom code requires a paid site plan.'});
  if(pf==='wordpress'&&js)issues.push({t:'tip',m:'For WordPress, consider using the WPCode plugin to safely add JavaScript.'});

  if(!issues.length)issues.push({t:'ok',m:'No issues found! Your code looks good.'});
  var RANK={error:0,warn:1,tip:2,ok:3};issues.sort(function(a,b){return RANK[a.t]-RANK[b.t]});
  /* score */
  var errs=issues.filter(function(i){return i.t==='error'}).length;
  var warns=issues.filter(function(i){return i.t==='warn'}).length;
  var score=errs?'Needs fixes':'Looks good';
  out.innerHTML='<div class="score '+(errs?'bad':'good')+'"><strong>'+score+'</strong> &mdash; '+errs+' error'+(errs!==1?'s':'')+', '+warns+' warning'+(warns!==1?'s':'')+'</div>'
    +issues.map(function(i){return'<div class="res '+i.t+'"><span>'+i.m+'</span></div>'}).join('');
}

/* ===== CODE DOCTOR ===== */
/* ===== CODE DOCTOR (fix engine, used by Check & Fix page) ===== */
function runDoctor(){
  var code=$('#dr-code').value;
  var issue=$('#dr-issue').value;
  var out=$('#dr-results');
  if(!code.trim()){out.innerHTML='<div class="res tip">Paste your code above first.</div>';return}
  var ENGINE_ISSUE={'':'all',nothing:'html',styles:'css',animation:'animation',js:'javascript',mobile:'responsive',image:'html'};
  if(window.CodelyCodeDoctor){
    try{
      var other=$('#dr-other');
      var result=CodelyCodeDoctor.analyze(code,ENGINE_ISSUE[issue]||issue,other?other.value:'');
      var efixed=result.fixed;
      out.innerHTML='<div class="res ok"><strong>Deterministic Code Doctor report</strong><br><small>No submitted code was executed. Framework and integration issues may require manual verification.</small></div>'
        +result.findings.map(function(f){return'<div class="res '+(f.kind==='fixed'?'fix':'tip')+'">'+esc(f.message)+'</div>'}).join('')
        +'<div class="tool-fixed-h"><label>'+(result.changed?'Corrected':'Reviewed')+' code</label><button type="button" class="btn sm" id="dr-copy">Copy</button></div><pre class="code" style="max-height:420px;overflow:auto">'+hl(efixed)+'</pre>';
      var ecp=$('#dr-copy');if(ecp)ecp.onclick=function(){if(window.CX&&CX.copy)CX.copy(efixed);else if(navigator.clipboard)navigator.clipboard.writeText(efixed)};
    }catch(error){out.innerHTML='<div class="res warn">'+esc(error.message)+'</div>'}
    return;
  }
  var fixes=[];var fixed=code;
  /* smart quotes */
  if(/[“”‘’]/.test(fixed)){
    fixed=fixed.replace(/[“”]/g,'"').replace(/[‘’]/g,"'");
    fixes.push('Replaced smart quotes with straight quotes.');
  }
  /* move style/script from wrong place */
  if(/<style[\s>][\s\S]*?<\/style>/i.test(code)){
    fixes.push('Found inline &lt;style&gt; block — keep CSS separate if your builder has a CSS field.');
  }
  /* brace balance */
  var ob=(fixed.match(/\{/g)||[]).length,cb=(fixed.match(/\}/g)||[]).length;
  if(ob>cb){if(/<[a-z!\/]/i.test(fixed))fixes.push('Tip: '+(ob-cb)+' closing brace(s) <code>}</code> look missing. Your code mixes HTML with CSS or JS, so Codely did not guess where they belong. Check the end of each CSS rule and function.');else{fixed+='\n'+('}'.repeat(ob-cb));fixes.push('Added '+(ob-cb)+' missing closing brace(s) at the end.');}}
  /* issue-specific */
  if(issue==='styles'||issue===''){
    if(fixed.indexOf('!important')===-1&&fixed.indexOf('{')!==-1){
      fixes.push('Tip: If styles aren\'t applying, the page builder\'s own CSS may be more specific. Make your selector more specific (for example <code>.my-section .my-button</code>) before reaching for <code>!important</code>.');
    }
  }
  if(issue==='mobile'){
    if(fixed.indexOf('max-width:100%')===-1&&fixed.indexOf('img')!==-1){
      fixes.push('Tip: Add <code>img{max-width:100%;height:auto}</code> to your CSS so images shrink on small screens. (Not changed automatically.)');
    }
    if(fixed.indexOf('box-sizing')===-1){
      fixes.push('Tip: Add <code>box-sizing:border-box</code> to prevent layout overflow on mobile.');
    }
  }
  if(issue==='image'){
    if(/src=["']http:\/\//i.test(fixed)){
      fixed=fixed.replace(/src=(["'])http:\/\//gi,'src=$1https://');
      fixes.push('Changed http:// to https:// for images.');
    }
    if(/drive\.google\.com\/file/.test(fixed)){
      fixes.push('Google Drive link detected. Use the format: <code>https://drive.google.com/uc?export=view&amp;id=YOUR_FILE_ID</code>');
    }
    if(/dropbox\.com.*dl=0/.test(fixed)){
      fixed=fixed.replace(/dl=0/g,'raw=1');
      fixes.push('Fixed Dropbox link: changed <code>dl=0</code> to <code>raw=1</code> for direct image access.');
    }
  }
  if(issue==='js'||issue===''){
    if(fixed.indexOf('document.querySelector')!==-1&&fixed.indexOf('DOMContentLoaded')===-1&&fixed.indexOf('readyState')===-1){
      fixes.push('Tip: Wrap your JS in a DOMContentLoaded listener so elements are ready when the script runs.');
    }
  }
  if(issue==='animation'){
    if(/@keyframes/.test(fixed)){
      var kf=fixed.match(/@keyframes\s+([\w-]+)/g)||[];
      var used=fixed.match(/animation[^:]*:\s*([\w-]+)/g)||[];
      fixes.push('Found '+kf.length+' @keyframes definition(s) and '+used.length+' animation usage(s). Make sure names match.');
    }else{
      fixes.push('No @keyframes found. CSS animations need both the animation property and a @keyframes rule.');
    }
  }

  if(!fixes.length)fixes.push('No auto-fixable issues found. The code looks structurally sound.');
  out.innerHTML='<div class="res ok"><strong>Doctor\'s Report</strong></div>'
    +fixes.map(function(f){return'<div class="res '+(/^Tip:/.test(f)?'tip':'fix')+'"><span>'+f+'</span></div>'}).join('')
    +'<div class="tool-fixed-h"><label>Corrected code</label><button type="button" class="btn sm" id="dr-copy">Copy</button></div><pre class="code" style="max-height:420px;overflow:auto">'+hl(fixed)+'</pre>';
  var cp=$('#dr-copy');if(cp)cp.onclick=function(){if(window.CX&&CX.copy)CX.copy(fixed);else if(navigator.clipboard)navigator.clipboard.writeText(fixed)};
}

/* ===== BRAND KIT ===== */
function renderBrand(app){
  var sec=el('div','page');
  sec.innerHTML='<div class="tool-h"><div class="ti"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/></svg></div><div><h1>Brand Kit</h1><p style="color:var(--mute)">Set your brand colours and default platform. Applied to all generated code.</p></div></div>';
  sec.innerHTML+='<div class="bk"><div class="form-grid"><div class="fld"><label>Accent Colour</label><div style="display:flex;gap:8px;align-items:center"><input type="color" class="colorin" id="bk-acc" value="'+brand.acc+'"><input class="inp" id="bk-acc-hex" value="'+brand.acc+'" style="width:100px"></div></div>'
    +'<div class="fld"><label>Ink Colour (text on accent)</label><div style="display:flex;gap:8px;align-items:center"><input type="color" class="colorin" id="bk-ink" value="'+brand.ink+'"><input class="inp" id="bk-ink-hex" value="'+brand.ink+'" style="width:100px"></div></div>'
    +'<div class="fld"><label>Default Platform</label><select id="bk-pf">'+PFS.map(function(p){return'<option value="'+p.k+'"'+(brand.pf===p.k?' selected':'')+'>'+p.n+'</option>'}).join('')+'</select></div></div>'
    +'<div style="margin-top:16px"><div class="swatch" style="background:'+brand.acc+';color:'+brand.ink+'">Preview: Accent on Ink</div></div>'
    +'<button class="btn pri" id="bk-save" style="margin-top:16px">Save Brand Kit</button></div>';
  app.appendChild(sec);
  var accIn=$('#bk-acc'),accHex=$('#bk-acc-hex'),inkIn=$('#bk-ink'),inkHex=$('#bk-ink-hex');
  accIn.oninput=function(){accHex.value=accIn.value};
  accHex.oninput=function(){if(/^#[0-9a-f]{6}$/i.test(accHex.value))accIn.value=accHex.value};
  inkIn.oninput=function(){inkHex.value=inkIn.value};
  inkHex.oninput=function(){if(/^#[0-9a-f]{6}$/i.test(inkHex.value))inkIn.value=inkHex.value};
  $('#bk-save').onclick=function(){
    brand.acc=accIn.value;brand.ink=inkIn.value;brand.pf=$('#bk-pf').value;
    lsSet('codely-brand',brand);
    toast('Brand kit saved!');
  };
}

/* ===== GENERATOR DRAWER ===== */
var drawerCloseTimer=null,chatCloseTimer=null,chatReturnFocus=null;
function showLegacyPanel(node,timer){
  clearTimeout(timer);
  node.hidden=false;
  node.removeAttribute('inert');
  node.setAttribute('aria-hidden','false');
}
function hideLegacyPanel(node,delay,onHidden){
  node.setAttribute('aria-hidden','true');
  node.setAttribute('inert','');
  return setTimeout(function(){
    if(!node.classList.contains('on'))node.hidden=true;
    if(onHidden)onHidden();
  },delay);
}
function openDrawer(r){
  if(r&&r._loaded===false&&window.CL_STORE){
    var loadingId=rid(r);
    toast('Loading component…');
    ensureRecipe(loadingId).then(openDrawer).catch(function(error){
      toast(error&&error.message?error.message:'Could not load component');
    });
    return;
  }
  drawerRecipe=r;lastRecipe=r;
  $('#d-title').textContent=r.n;
  $('#d-sub').textContent=(CAT_MAP[r.c]?CAT_MAP[r.c].n:r.c)+' · '+r.l;
  /* platform buttons */
  var pfg=$('#d-pf');pfg.innerHTML='';
  PFS.forEach(function(p){
    pfg.innerHTML+='<button class="pfb'+(currentPf===p.k?' on':'')+'" data-pf="'+p.k+'">'+pfIcon(p)+p.n+'</button>';
  });
  $$('.pfb',pfg).forEach(function(btn){
    btn.onclick=function(){
      $$('.pfb',pfg).forEach(function(b){b.classList.remove('on')});
      btn.classList.add('on');
      currentPf=btn.getAttribute('data-pf');
      lsSet('codely-platform',currentPf);
      updateDrawerCode();updateSteps();
    };
  });
  /* mode */
  currentMode='new';$('#d-target-row').style.display='none';
  $$('#d-modes .mode').forEach(function(b){b.classList.toggle('on',b.getAttribute('data-m')==='new')});
  /* color */
  $('#d-color').value=brand.acc;
  /* update everything */
  updateDrawerPreview();
  updateDrawerCode();
  updateSteps();
  updateDrawerFav();
  /* open */
  var scrim=$('#scrim'),drawer=$('#drawer');
  clearTimeout(drawerCloseTimer);
  scrim.hidden=false;scrim.setAttribute('aria-hidden','false');
  showLegacyPanel(drawer,drawerCloseTimer);
  scrim.classList.add('on');drawer.classList.add('on');
  document.body.style.overflow='hidden';
  if(window.CL_LAB&&CL_LAB.trapOpen)CL_LAB.trapOpen(drawer);
  else $('#d-close').focus();
}

function closeDrawer(){
  var scrim=$('#scrim'),drawer=$('#drawer');
  scrim.classList.remove('on');scrim.setAttribute('aria-hidden','true');
  drawer.classList.remove('on');
  drawerCloseTimer=hideLegacyPanel(drawer,340,function(){scrim.hidden=true});
  document.body.style.overflow='';
  if(window.CL_LAB&&CL_LAB.trapClose)CL_LAB.trapClose();
  drawerRecipe=null;
  if(location.hash.indexOf('#component/')===0){
    history.replaceState(null,'',location.pathname+location.search+'#explore');
  }
}

function updateDrawerPreview(){
  if(!drawerRecipe)return;
  var acc=$('#d-color').value||brand.acc;
  var html=buildPreview(drawerRecipe,acc,brand.ink);
  $('#d-iframe').srcdoc=html;
}

function updateDrawerCode(){
  if(!drawerRecipe)return;
  var acc=$('#d-color').value||brand.acc;
  var sel=(currentMode==='target')?$('#d-target').value.trim():'';
  var code=genCode(drawerRecipe,currentMode,sel,acc,brand.ink,currentTab);
  var pre=$('#d-code');
  if(currentTab==='css')pre.innerHTML=hl(fmtCSS(code));
  else if(currentTab==='js')pre.innerHTML=hl(fmtJS(code));
  else pre.innerHTML=hl(code);
  /* separate paste sections below code */
  var sep=$('#d-sep-sections');
  if(!sep){sep=el('div','');sep.id='d-sep-sections';$('#d-code').parentNode.after(sep)}
  if(currentTab==='all'){
    var r=drawerRecipe;
    var htmlCode=genCode(r,currentMode,sel,acc,brand.ink,'html');
    var cssCode=genCode(r,currentMode,sel,acc,brand.ink,'css');
    var jsCode=genCode(r,currentMode,sel,acc,brand.ink,'js');
    var parts='';
    if(htmlCode)parts+='<div class="sep-block"><div class="sep-head"><strong>PASTE THIS HTML IN</strong><button class="btn sm ghost sep-copy" data-sep="html">Copy HTML</button></div><pre class="code sep-code">'+hl(htmlCode)+'</pre></div>';
    if(cssCode)parts+='<div class="sep-block"><div class="sep-head"><strong>PASTE THIS CSS IN</strong><button class="btn sm ghost sep-copy" data-sep="css">Copy CSS</button></div><pre class="code sep-code">'+hl(fmtCSS(cssCode))+'</pre></div>';
    if(jsCode)parts+='<div class="sep-block"><div class="sep-head"><strong>PASTE THIS JS IN</strong><button class="btn sm ghost sep-copy" data-sep="js">Copy JS</button></div><pre class="code sep-code">'+hl(fmtJS(jsCode))+'</pre></div>';
    var recipeId=rid(drawerRecipe);
    sep.innerHTML=parts+'<div class="row" style="margin-top:8px"><a href="#remix/'+esc(recipeId)+'" class="btn sm ghost" onclick="closeDrawer()">Remix component</a><a href="#playground/'+esc(recipeId)+'" class="btn sm ghost" onclick="closeDrawer()"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 2l7 5-7 5z"/></svg>Open in Playground</a></div>';
    $$('.sep-copy',sep).forEach(function(btn){
      btn.onclick=function(){
        var t=btn.getAttribute('data-sep');
        var c=genCode(drawerRecipe,currentMode,sel,acc,brand.ink,t);
        copyText(t==='css'?fmtCSS(c):t==='js'?fmtJS(c):c,rid(drawerRecipe));
      };
    });
  }else{sep.innerHTML=''}
}

function updateSteps(){
  var steps=PF_STEPS[currentPf]||PF_STEPS.generic;
  var pf=PF_MAP[currentPf];
  var wrap=$('#d-steps');
  wrap.innerHTML='<label class="lab">MANUAL PASTE GUIDE — '+(pf?pf.n.toUpperCase():'YOUR TARGET')+'</label><p class="mini-note">Code export only. Codely does not connect to or publish directly to this platform.</p><div class="steps">'+steps.map(function(s){return'<div class="step"><strong>'+s.t+'</strong><p>'+s.s+'</p></div>'}).join('')+'</div>';
}

function updateDrawerFav(){
  if(!drawerRecipe)return;
  var id=rid(drawerRecipe);
  var isFav=favs.indexOf(id)!==-1;
  var btn=$('#d-fav');
  btn.innerHTML='<svg viewBox="0 0 16 16" fill="'+(isFav?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.3"><polygon points="8,1.5 9.9,5.5 14.3,6 11.1,9 11.9,13.5 8,11.3 4.1,13.5 4.9,9 1.7,6 6.1,5.5"/></svg>'+(isFav?'Saved':'Save');
}

/* ===== CHAT ===== */
function openChat(){var chat=$('#chat');chatReturnFocus=document.activeElement;clearTimeout(chatCloseTimer);showLegacyPanel(chat,chatCloseTimer);chat.classList.add('on');$('#fab').style.display='none';chatStatusLabel();if(!chatHistory.length)chatWelcome();setTimeout(function(){var i=$('#chin');if(i)i.focus()},60)}
function closeChat(){var chat=$('#chat');chat.classList.remove('on');chatCloseTimer=hideLegacyPanel(chat,280);$('#fab').style.display='';if(chatReturnFocus&&chatReturnFocus.isConnected)chatReturnFocus.focus();chatReturnFocus=null}

function chatWelcome(){
  var chb=$('#chb');
  chb.innerHTML='<div class="welcome"><div class="spark mascot-spark"><img src="mascot.webp" alt="Codely mascot" width="64" height="90"></div>'
    +'<strong>Hi! Codely here!</strong>'
    +'<p data-welcome-note>I can find components, explain setup, and guide you to Codely\'s local code tools.</p></div>'
    +'<div class="chips">'
    +'<button class="btn sm ghost" data-qa="fix">Fix my broken code</button>'
    +'<button class="btn sm ghost" data-qa="build">Find a component</button>'
    +'<button class="btn sm ghost" data-qa="customize">Customize my code</button>'
    +'<button class="btn sm ghost" data-qa="where">Where do I paste this?</button>'
    +'</div>';
  if(window.CodelyAgent)CodelyAgent.status().then(function(s){
    var n=chb.querySelector('[data-welcome-note]');if(!n)return;
    n.textContent=s.connected?'Ask me anything about UI code. I can find the right Codely component, fix or explain your code, write new code, and tell you exactly where to paste it.':'I can find components, explain setup, and guide you to Codely\'s local code tools. No AI model is connected on this server yet, so I answer with Codely\'s built-in rules.';
  });
}

/* Codely AI agent: when the local server has an AI provider connected, answers are streamed
   from the model (grounded on matching library components). Otherwise the local rule-based
   helper below answers, exactly as before. */
var agentCtrl=null;
function chatStatusLabel(){
  var lv=$('#chat .live');if(!lv||!window.CodelyAgent)return;
  CodelyAgent.status().then(function(s){
    lv.innerHTML='<i></i>'+(s.connected?'AI agent · '+esc(s.provider||'connected'):'Local helper · no AI connected');
    lv.title=s.connected?(s.model||''):(s.reason||'');
    lv.classList.toggle('ai-on',!!s.connected);
    /* modes and memory only matter when a model answers */
    var tools=$('#chat-tools');if(tools)tools.hidden=!s.connected;
    var sel=$('#chat-mode');
    if(sel&&s.modes&&s.modes.length&&sel.options.length<2)s.modes.forEach(function(m){var o=document.createElement('option');o.value=m.id;o.textContent=m.name.replace(/^Codely /,'')+' · '+m.short;sel.appendChild(o)});
    if(!s.connected){var mp=$('#chat-mem');if(mp)mp.hidden=true}
  });
}
/* Codely AI memory: notes the user saves on this device; sent only while switched on */
var agentMem=window.CodelyMemory?CodelyMemory.createMemory():null;
function memRender(){
  var p=$('#chat-mem');if(!p||!agentMem)return;
  var notes=agentMem.list();
  p.innerHTML='<div class="chat-mem-head"><strong>What Codely AI remembers</strong><label class="chat-mem-on"><input type="checkbox" data-mem-on'+(agentMem.enabled()?' checked':'')+'> Use in chats</label></div>'
    +'<p class="mini-note">Saved only in this browser. Notes are sent with your messages while "Use in chats" is on. Never save passwords or keys.</p>'
    +'<form class="chat-mem-add" data-mem-add><input type="text" maxlength="240" placeholder="e.g. I build my pages on Systeme.io" aria-label="New memory note"><button type="submit" class="btn sm">Remember</button></form>'
    +(notes.length?'<ul class="chat-mem-list">'+notes.map(function(n){return '<li data-mem-id="'+esc(n.id)+'"><input type="text" maxlength="240" value="'+esc(n.text)+'" aria-label="Memory note"><button type="button" class="btn sm ghost" data-mem-save>Save</button><button type="button" class="btn sm ghost" data-mem-del aria-label="Delete this note">Delete</button></li>'}).join('')+'</ul><button type="button" class="btn sm ghost" data-mem-clear>Forget everything</button>':'<p class="mini-note">Nothing saved yet.</p>');
}
function memTry(fn){try{fn();memRender();return true}catch(e){toast(e.message||'Could not save that');return false}}
$('#chat-mem-btn').onclick=function(){var p=$('#chat-mem'),open=p.hidden;p.hidden=!open;this.setAttribute('aria-expanded',String(open));if(open){memRender();var i=p.querySelector('.chat-mem-add input');if(i)i.focus()}};
$('#chat-mem').addEventListener('submit',function(e){var f=e.target.closest('[data-mem-add]');if(!f)return;e.preventDefault();var i=f.querySelector('input');if(memTry(function(){agentMem.add(i.value)}))toast('Codely AI will remember that')});
$('#chat-mem').addEventListener('change',function(e){if(e.target.matches('[data-mem-on]'))agentMem.setEnabled(e.target.checked)});
$('#chat-mem').addEventListener('click',function(e){
  var li=e.target.closest('[data-mem-id]'),id=li&&li.getAttribute('data-mem-id');
  if(e.target.closest('[data-mem-save]'))memTry(function(){agentMem.update(id,li.querySelector('input').value)});
  else if(e.target.closest('[data-mem-del]'))memTry(function(){agentMem.remove(id)});
  else if(e.target.closest('[data-mem-clear]')&&confirm('Forget every memory note on this device?'))memTry(function(){agentMem.clear()});
});
function agentHistory(){
  /* only real conversation turns; HTML from the local helper is reduced to text */
  return chatHistory.filter(function(m){return m.t&&(m.r==='u'||m.ai)}).slice(-12).map(function(m){
    return{role:m.r==='u'?'user':'assistant',content:m.r==='u'?m.t:(m.md||'')};
  });
}
var agentLastMsg='';
function agentSend(msg,chb){
  agentLastMsg=msg;
  var bubble=document.createElement('div');bubble.className='msg b agent';
  bubble.innerHTML='<div class="agent-status" aria-live="polite"><span class="typing"><span></span><span></span><span></span></span><span data-agent-st>Thinking…</span><button type="button" class="agent-stop" data-agent-stop>Stop</button></div><div class="agent-body"></div>';
  chb.appendChild(bubble);chb.scrollTop=chb.scrollHeight;
  var st=bubble.querySelector('[data-agent-st]'),body=bubble.querySelector('.agent-body'),statusBar=bubble.querySelector('.agent-status');
  if(agentCtrl)agentCtrl.abort();
  var ctrl=agentCtrl=typeof AbortController!=='undefined'?new AbortController():null;
  var ctx={page:(location.hash||'#home').split('?')[0],platform:currentPf&&currentPf!=='generic'&&PF_MAP[currentPf]?PF_MAP[currentPf].n:''};
  var onComp=/^#(component|playground|remix)\/([\w-]+)/.exec(location.hash||'');if(onComp)ctx.component=onComp[2];
  var modeName='';
  if(window.Codely&&window.Codely.emit)window.Codely.emit('ai-thinking',{});
  var stuck=true,raf=0,latest='';
  function paint(){raf=0;body.innerHTML=CodelyAgent.markdown(latest);st.textContent=/```[^`]*$/.test(latest)?'Writing code…':'Answering…';if(stuck)chb.scrollTop=chb.scrollHeight}
  function finish(text,out){
    if(raf)cancelAnimationFrame(raf);
    statusBar.remove();
    body.innerHTML=CodelyAgent.markdown(text)+(out&&out.sources?CodelyAgent.cards(out.sources):'');
    if(out&&!out.instant&&out.provider)body.insertAdjacentHTML('beforeend','<p class="mini-note">Codely AI · '+esc(out.provider)+(modeName?' · '+esc(modeName):'')+(out.sources&&out.sources.length?' · '+out.sources.length+' verified Codely component'+(out.sources.length>1?'s':''):'')+'</p>');
    chatHistory.push({r:'b',t:body.innerHTML,md:text,ai:true});
    if(stuck)chb.scrollTop=chb.scrollHeight;
  }
  var modeSel=$('#chat-mode');
  return CodelyAgent.stream(agentHistory(),ctx,{signal:ctrl&&ctrl.signal,mode:modeSel?modeSel.value:'auto',memory:agentMem?agentMem.forChat():[],
    onMode:function(ev){modeName=ev.name||'';st.textContent=modeName+(ev.auto?' (auto)':'')+' · thinking…'},
    onTool:function(ev){st.textContent=(ev.label||'Using a Codely tool')+'…';if(window.Codely&&window.Codely.emit)window.Codely.emit('ai-thinking',{})},
    onDelta:function(d,full){latest=full;stuck=chb.scrollHeight-chb.scrollTop-chb.clientHeight<80;if(!raf)raf=requestAnimationFrame(paint)}})
    .then(function(out){
      var text=out.text;
      if(out.refused&&!text)text='I can\'t help with that one. Try asking about a component, your code or where to paste something.';
      if(out.truncated)text+='\n\n*(The answer was cut off. Ask me to continue.)*';
      finish(text,out);
      if(window.Codely&&window.Codely.emit)window.Codely.emit('ai-done',{});
    },function(e){
      if(e&&e.name==='AbortError'){finish((latest||'')+'\n\n*(Stopped.)*',null);if(window.Codely&&window.Codely.emit)window.Codely.emit('ai-done',{});return}
      bubble.remove();throw e;
    });
}
function chatSend(msg,isRetry){
  if(!msg||!msg.trim())return;
  var chb=$('#chb');
  /* user msg */
  if(!isRetry){
    chb.insertAdjacentHTML('beforeend','<div class="msg u">'+esc(msg)+'</div>');
    chatHistory.push({r:'u',t:msg});
  }
  chb.scrollTop=chb.scrollHeight;
  var agentReady=window.CodelyAgent?CodelyAgent.status():Promise.resolve({connected:false});
  agentReady.then(function(s){
    /* the server answers registry questions (counts, categories) even without an AI provider */
    if(!s.connected&&(!s.server||!/categor|how many|ilan|number of|total|count/i.test(msg)))return localReply(msg,chb);
    agentSend(msg,chb).catch(function(e){
      if(!s.connected&&e&&e.status===503)return localReply(msg,chb);
      chb.insertAdjacentHTML('beforeend','<div class="msg b"><p>'+esc((e&&e.message)||'The AI did not answer.')+'</p><p><button type="button" class="btn sm ghost" data-agent-retry>Try again</button></p><p class="mini-note">Here is what the offline helper suggests meanwhile:</p></div>');
      if(window.Codely&&window.Codely.emit)window.Codely.emit('error',{});
      localReply(msg,chb);
    });
  });
}
function localReply(msg,chb){
  /* typing */
  chb.insertAdjacentHTML('beforeend','<div class="typing" id="typing"><span></span><span></span><span></span></div>');
  chb.scrollTop=chb.scrollHeight;
  setTimeout(function(){
    var el2=document.getElementById('typing');if(el2)el2.remove();
    var resp=chatRespond(msg);
    chb.insertAdjacentHTML('beforeend','<div class="msg b">'+resp+'</div>');
    chatHistory.push({r:'b',t:resp});
    chb.scrollTop=chb.scrollHeight;
  },600+Math.random()*600);
}

function chatRespond(msg){
  var m=msg.toLowerCase().trim();
  /* detect pasted code */
  if(/<[a-z][\s\S]*>/i.test(msg)&&msg.length>80){
    return'I see you\'ve pasted some code! Let me check it for common issues.\n\nTip: Try the <a href="#checker" onclick="closeChat()">Code Checker</a> for a full analysis, or the <a href="#doctor" onclick="closeChat()">Code Doctor</a> to auto-fix problems.';
  }
  /* where / saan / ilagay / paste */
  if(/where|saan|ilagay|paste|lagay/.test(m)){
    if(currentPf&&currentPf!=='generic'){
      var pf=PF_MAP[currentPf];
      var steps=PF_STEPS[currentPf]||[];
      return'For <strong>'+pf.n+'</strong>:\n\n'+steps.map(function(s,i){return'<strong>'+(i+1)+'. '+s.t+':</strong> '+s.s}).join('\n\n')+'\n\n<div class="mini">Want instructions for a different platform?</div>'
        +'<div class="chips">'+PFS.slice(0,5).map(function(p){return'<button class="btn sm ghost" data-pf-chat="'+p.k+'">'+p.n+'</button>'}).join('')+'</div>';
    }
    return'Which platform are you using? Pick one and I\'ll show you exactly where to paste:\n\n<div class="chips">'+PFS.map(function(p){return'<button class="btn sm ghost" data-pf-chat="'+p.k+'">'+p.n+'</button>'}).join('')+'</div>';
  }
  /* fix / ayaw / hindi gumagana */
  if(/fix|ayaw|hindi gumagana|broken|error|not working|di gumagana/.test(m)){
    if(msg.length<40)return'Sure, I can help fix that! Paste your code here and tell me what\'s happening (or what should be happening).\n\nOr try the <a href="#doctor" onclick="closeChat()">Code Doctor</a> for auto-fixes.';
    return'I see the issue. Try the <a href="#doctor" onclick="closeChat()">Code Doctor</a> — paste your code there and select the issue type for targeted fixes.';
  }
  /* build / make / gawa / create */
  if(/build|make|gawa|create|gumawa|만들/.test(m)){
    var keywords=m.replace(/build|make|gawa|create|me|a|an|the|please|po|naman|something|custom/g,'').trim().split(/\s+/).filter(function(w){return w.length>2});
    if(keywords.length){
      var matches=R.filter(function(r){
        var rn=r.n.toLowerCase()+' '+r.d.toLowerCase();
        return keywords.some(function(kw){return rn.indexOf(kw)!==-1});
      }).slice(0,3);
      if(matches.length){
        return'Here are some recipes that might work:\n\n'+matches.map(function(r){
          return'<strong>'+esc(r.n)+'</strong> — '+esc(r.d)+' <button class="btn sm pri" data-use="'+rid(r)+'" style="margin-left:8px">Use</button>';
        }).join('\n\n')+'\n\nClick "Use" to open the recipe with live preview and copy-paste code!';
      }
    }
    return'I\'d love to help build something! What do you need? For example:\n\n• A button with a hover glow effect\n• An animated countdown timer\n• A testimonial carousel\n\nOr browse the <a href="#library" onclick="closeChat()">Code Library</a> for '+R.length+'+ ready-made recipes.';
  }
  /* customize / palitan / change colour */
  if(/customiz|palitan|change.*colou?r|change.*font|edit|modify|baguhin/.test(m)){
    if(lastRecipe)return'I can help customize <strong>'+lastRecipe.n+'</strong>!\n\nUse the <strong>Brand Kit</strong> to set your brand colour, then every recipe will use it. Or change the accent colour in the recipe drawer.\n\n<a href="#brand" onclick="closeChat()">Open Brand Kit</a>';
    return'Open any recipe and use the colour picker in the drawer to customise it. Or set your brand colours once in the <a href="#brand" onclick="closeChat()">Brand Kit</a> and every recipe will use them!';
  }
  /* paano / how */
  if(/paano|how to|how do/.test(m)){
    return'Great question! Here\'s the quick guide:\n\n1. <strong>Browse</strong> the <a href="#library" onclick="closeChat()">Code Library</a> or search for what you need\n2. <strong>Click "Use"</strong> on any recipe to open it\n3. <strong>Choose your platform</strong> in the drawer\n4. <strong>Copy the code</strong> and follow the paste instructions\n\nNeed help with something specific?';
  }
  /* hello / hi */
  if(/^(hi|hello|hey|kumusta|musta|uy|yo)\b/.test(m)){
    return'Hey! 👋 How can I help? I can:\n\n• <strong>Find recipes</strong> — tell me what you need\n• <strong>Fix code</strong> — paste it and I\'ll check\n• <strong>Show paste instructions</strong> — name your platform\n• <strong>Customise</strong> — colours, layout, anything';
  }
  /* fallback */
  return'I can help with that! Here are some things I do well:\n\n• <strong>Find a recipe</strong>: "build me a countdown timer"\n• <strong>Fix code</strong>: paste your code and say what\'s wrong\n• <strong>Paste instructions</strong>: "where do I paste this on Systeme.io?"\n• <strong>Customise</strong>: "change the colour to blue"\n\nOr browse the <a href="#library" onclick="closeChat()">full library</a> of '+R.length+'+ recipes.';
}

/* ===== LAZY PREVIEWS ===== */
function lazyPreviews(){
  var iframes=$$('iframe[data-src]');
  if(!iframes.length)return;
  if(!('IntersectionObserver' in window)){
    iframes.forEach(function(f){loadPreviewIframe(f)});
    return;
  }
  var obs=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){loadPreviewIframe(e.target);obs.unobserve(e.target)}
    });
  },{rootMargin:'200px'});
  iframes.forEach(function(f){obs.observe(f)});
}

function loadPreviewIframe(iframe){
  var id=iframe.getAttribute('data-src');
  if(!id)return;
  var r=byId[id];
  if(!r)return;
  if(r._loaded===false&&window.CL_STORE){
    iframe.setAttribute('aria-busy','true');
    ensureRecipe(id).then(function(full){
      if(!iframe.isConnected)return;
      iframe.srcdoc=buildPreview(full,brand.acc,brand.ink);
      iframe.removeAttribute('data-src');
      iframe.removeAttribute('aria-busy');
    }).catch(function(){
      iframe.removeAttribute('aria-busy');
      iframe.title='Preview unavailable';
    });
    return;
  }
  iframe.srcdoc=buildPreview(r,brand.acc,brand.ink);
  iframe.removeAttribute('data-src');
}

/* ===== COPY ===== */
function recordRecentCopy(id,confirmed){
  if(!id||!window.CodelyActivity)return;
  recent=window.CodelyActivity.recordCopy(lsGet('codely-recent',[]),id,confirmed,20);
  if(confirmed)lsSet('codely-recent',recent);
}
function copyText(text,componentId){
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){
      return navigator.clipboard.writeText(text).then(function(){toast('Copied!');recordRecentCopy(componentId,true);return true}).catch(function(){var ok=fallbackCopy(text);recordRecentCopy(componentId,ok);return ok});
    }
    var ok=fallbackCopy(text);recordRecentCopy(componentId,ok);return Promise.resolve(ok);
  }catch(e){var fallbackOk=fallbackCopy(text);recordRecentCopy(componentId,fallbackOk);return Promise.resolve(fallbackOk)}
}
function fallbackCopy(text){
  var ta=document.createElement('textarea');
  ta.value=text;ta.style.cssText='position:fixed;left:-9999px';
  document.body.appendChild(ta);ta.select();
  var ok=false;
  try{ok=!!document.execCommand('copy');if(ok)toast('Copied!');else toast('Copy failed — select manually')}catch(e){toast('Copy failed — select manually')}
  document.body.removeChild(ta);
  return ok;
}

/* ===== EVENT DELEGATION ===== */
document.addEventListener('click',function(e){
  var t=e.target;
  /* recipe card Use button */
  var openBtn=t.closest('[data-open]');
  if(openBtn){var r=byId[openBtn.getAttribute('data-open')];if(r)openDrawer(r);return}
  /* lab recipe card (data-id) */
  var labCard=t.closest('[data-id]');
  if(labCard&&!t.closest('[data-fav]')){var lr=byId[labCard.getAttribute('data-id')];if(lr)openDrawer(lr);return}
  /* copy button (lab) */
  var copyBtn=t.closest('[data-copy]');
  if(copyBtn)return;
  /* fav star */
  var favBtn=t.closest('[data-fav]');
  if(favBtn){
    var fid=favBtn.getAttribute('data-fav');
    favs=lsGet('codely-fav',[]);
    var idx=favs.indexOf(fid);
    if(idx===-1){favs.push(fid);toast('Saved!')}else{favs.splice(idx,1);toast('Removed')}
    lsSet('codely-fav',favs);if(window.CX&&window.CX.store)window.CX.store.reloadFavorites();
    var svg=favBtn.querySelector('svg');
    if(svg)svg.setAttribute('fill',favs.indexOf(fid)!==-1?'currentColor':'none');
    favBtn.classList.toggle('on',favs.indexOf(fid)!==-1);
    favBtn.setAttribute('aria-label',(favs.indexOf(fid)!==-1?'Remove from':'Add to')+' favorites');
    if(!svg)favBtn.textContent=favs.indexOf(fid)!==-1?'★':'☆';
    var ct=$('#fav-ct');if(ct)ct.textContent=favs.length;
    return;
  }
  /* reload preview */
  var rl=t.closest('.rl');
  if(rl){var iframe=rl.parentElement.querySelector('iframe');if(iframe&&iframe.srcdoc)iframe.srcdoc=iframe.srcdoc;return}
  /* quick action chips in chat */
  var qa=t.closest('[data-qa]');
  if(qa){
    var qm={fix:'Fix my broken code',build:'Find a component',customize:'Customize my code',where:'Where do I paste this?'};
    chatSend(qm[qa.getAttribute('data-qa')]||'');return;
  }
  /* platform chip in chat */
  var pfc=t.closest('[data-pf-chat]');
  if(pfc){chatSend('Where do I paste on '+pfc.textContent+'?');return}
  /* use recipe from chat */
  var useBtn=t.closest('[data-use]');
  if(useBtn){var r2=byId[useBtn.getAttribute('data-use')];if(r2){closeChat();openDrawer(r2)}return}
});

/* drawer events */
$('#scrim').onclick=closeDrawer;
$('#d-close').onclick=closeDrawer;

/* drawer seg (desktop/tablet/mobile) */
$('#d-seg').addEventListener('click',function(e){
  var btn=e.target.closest('button');if(!btn)return;
  $$('button',this).forEach(function(b){b.classList.remove('on')});
  btn.classList.add('on');
  var w=btn.getAttribute('data-w');
  $('#d-iframe').style.maxWidth=w;
});

/* drawer code tabs */
$('#d-ctabs').addEventListener('click',function(e){
  var btn=e.target.closest('button');if(!btn)return;
  $$('button',this).forEach(function(b){b.classList.remove('on')});
  btn.classList.add('on');
  currentTab=btn.getAttribute('data-t');
  updateDrawerCode();
});

/* drawer mode */
$('#d-modes').addEventListener('click',function(e){
  var btn=e.target.closest('.mode');if(!btn)return;
  $$('.mode',this).forEach(function(b){b.classList.remove('on')});
  btn.classList.add('on');
  currentMode=btn.getAttribute('data-m');
  $('#d-target-row').style.display=currentMode==='target'?'':'none';
  updateDrawerCode();
});

$('#d-target').addEventListener('input',function(){updateDrawerCode()});
$('#d-color').addEventListener('input',function(){updateDrawerPreview();updateDrawerCode()});
$('#d-reload').addEventListener('click',function(){updateDrawerPreview()});

/* drawer copy */
$('#d-copy').addEventListener('click',function(){
  if(!drawerRecipe)return;
  var acc=$('#d-color').value||brand.acc;
  var sel=(currentMode==='target')?$('#d-target').value.trim():'';
  var code=genCode(drawerRecipe,currentMode,sel,acc,brand.ink,currentTab);
  copyText(code,rid(drawerRecipe)).then(function(done){if(done&&window.CL_LAB&&window.CL_LAB.onCopy)window.CL_LAB.onCopy($('#d-copy'))});
});

$('#d-remix').addEventListener('click',function(){
  if(!drawerRecipe)return;
  var id=rid(drawerRecipe);
  closeDrawer();
  location.hash='remix/'+id;
});

$('#d-share').addEventListener('click',function(){
  if(!drawerRecipe)return;
  copyText(location.href.split('#')[0]+'#component/'+rid(drawerRecipe));
});

/* drawer fav */
$('#d-fav').addEventListener('click',function(){
  if(!drawerRecipe)return;
  var id=rid(drawerRecipe);
  favs=lsGet('codely-fav',[]);
  var idx=favs.indexOf(id);
  if(idx===-1){favs.push(id);toast('Saved!')}else{favs.splice(idx,1);toast('Removed')}
  lsSet('codely-fav',favs);if(window.CX&&window.CX.store)window.CX.store.reloadFavorites();
  updateDrawerFav();
  var ct=$('#fav-ct');if(ct)ct.textContent=favs.length;
});

/* chat */
$('#ask-btn').onclick=openChat;
$('#fab').onclick=openChat;
/* small public hook so other pages (Prompts) can open the chat in a mode and send a message */
window.CodelyChat={open:openChat,ask:function(msg,mode){openChat();var sel=$('#chat-mode');if(mode&&sel)CodelyAgent.status().then(function(s){if(s.connected&&sel.querySelector('option[value="'+mode+'"]'))sel.value=mode;chatSend(msg)});else chatSend(msg)}};
$('#chat-close').onclick=closeChat;
$('#chat-new').onclick=function(){if(agentCtrl)agentCtrl.abort();chatHistory=[];lastRecipe=null;chatWelcome()};
/* links and copy buttons inside AI answers */
$('#chb').addEventListener('click',function(e){
  var cp=e.target.closest('[data-agent-copy]');
  if(cp){var pre=cp.closest('.agent-code').querySelector('code');copyText(pre?pre.textContent:'');return}
  if(e.target.closest('[data-agent-stop]')){if(agentCtrl)agentCtrl.abort();return}
  var rt=e.target.closest('[data-agent-retry]');
  if(rt){rt.disabled=true;chatSend(agentLastMsg,true);return}
  var cc=e.target.closest('[data-agent-copycomp]');
  if(cc){var rec=window.CX&&CX.reg&&CX.reg.byId[cc.getAttribute('data-agent-copycomp')];
    if(rec&&window.CodelyConvert)copyText(CodelyConvert.allInOne(rec.code),rec.id);else toast('Open the component to copy its code');return}
  var sm=e.target.closest('[data-agent-similar]');
  if(sm){chatSend('Show me components similar to '+sm.getAttribute('data-name')+' (id '+sm.getAttribute('data-agent-similar')+')');return}
  var a=e.target.closest('a[data-agent-link]');
  if(a)closeChat();
});
$('#ch-send').onclick=function(){var v=$('#chin').value;$('#chin').value='';chatSend(v)};
$('#chin').addEventListener('keydown',function(e){if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();$('#ch-send').click()}});

/* hero AI button */
document.addEventListener('click',function(e){if(e.target.id==='hero-ai'||e.target.closest('#hero-ai'))openChat()});

/* search */
var searchTimer;
$('#q').addEventListener('input',function(){
  clearTimeout(searchTimer);
  var v=this.value;
  searchTimer=setTimeout(function(){
    if(v.trim())location.hash='search';
    if(location.hash==='#search')route();
  },300);
});
$('#q').addEventListener('keydown',function(e){if(e.key==='Enter'){clearTimeout(searchTimer);if(this.value.trim())location.hash='search';route()}});

/* keyboard shortcut for search */
document.addEventListener('keydown',function(e){
  if(e.key==='/'&&!e.ctrlKey&&!e.metaKey){
    var tag=document.activeElement.tagName;
    if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT')return;
    e.preventDefault();$('#q').focus();
  }
  if(e.key==='Escape'){
    if($('#drawer').classList.contains('on'))closeDrawer();
    else if($('#chat').classList.contains('on'))closeChat();
  }
});

/* burger */
function setSidebar(collapsed){
  document.documentElement.classList.toggle('sb-collapsed',collapsed);
  try{localStorage.setItem('codely-sb-collapsed',collapsed?'1':'0')}catch(e){}
  var b=$('#burger');if(b){b.setAttribute('aria-expanded',String(!collapsed));b.setAttribute('aria-label',collapsed?'Show sidebar':'Hide sidebar');b.title=collapsed?'Show sidebar':'Hide sidebar'}
}
CX.resetSidebarAfterLogin=function(){
  setSidebar(true);
  var sidebar=$('#sb');if(sidebar)sidebar.classList.remove('on');
};
try{setSidebar(localStorage.getItem('codely-sb-collapsed')==='1')}catch(e){}
$('#burger').addEventListener('click',function(){
  if(window.matchMedia('(max-width:900px)').matches){$('#sb').classList.toggle('on')}
  else setSidebar(!document.documentElement.classList.contains('sb-collapsed'));
});
var sbHide=$('#sb-hide');if(sbHide)sbHide.addEventListener('click',function(){
  if(window.matchMedia('(max-width:900px)').matches)$('#sb').classList.remove('on');else setSidebar(true);
});

/* ===== CODELY API for LAB layer ===== */
var CATS_OBJ={};CATS.forEach(function(c){CATS_OBJ[c.k]=c.n});
var COLS_OBJ={};COLS.forEach(function(c){COLS_OBJ[c.k]=c.n});
var CAPI={
  CATS:CATS_OBJ,
  COLS:COLS_OBJ,
  byId:byId,
  rid:rid,
  esc:esc,
  route:route,
  openDrawer:openDrawer,
  closeDrawer:closeDrawer,
  lazyPreviews:lazyPreviews,
  copyText:copyText,
  toast:toast,
  isFav:function(id){return favs.indexOf(id)!==-1},
  brand:brand,
  CAT_MAP:CAT_MAP,
  buildPreview:buildPreview,
  ensureRecipe:ensureRecipe,
  getBrand:function(){return brand},
  COLS_FULL:COLS,
  fmtCSS:fmtCSS,
  fmtJS:fmtJS,
  reloadFavs:function(){favs=lsGet('codely-fav',[])}
};

/* ===== INIT ===== */
buildSidebar();
var rcount=$('#rcount');if(rcount)rcount.textContent=R.length;
var chipLive=$$('.chip-live');if(chipLive[0])chipLive[0].innerHTML='<i></i>'+R.length+'+ Recipes';
$('#q').placeholder='Search '+R.length+'+ recipes...';

/* init lab layer */
var LAB=window.CL_LAB;
if(LAB&&LAB.init){
  var mascotRef=LAB.init(CAPI);
  LAB.mascot=mascotRef;
}

/* init platform layer (design system shell, registry, workspace store) */
if(window.CX&&window.CX.init){try{window.CX.init(CAPI)}catch(e){console.error('Codely platform failed to start',e)}}

window.addEventListener('hashchange',route);
route();

/* ===== CUSTOM SELECT (replaces native dropdowns with the Codely-styled one) ===== */
var cselId=0;
function cselIcon(val){
  var p=PF_MAP[val];
  if(p)return pfIcon(p,'csel-ic');
  return '<span class="csel-ic csel-dot" aria-hidden="true"></span>';
}
function enhanceSelect(sel){
  if(sel.dataset.csel||sel.multiple||sel.closest('.csel'))return;
  sel.dataset.csel='1';
  var id='csel-'+(++cselId);
  var wrap=document.createElement('div');
  wrap.className='csel';
  sel.parentNode.insertBefore(wrap,sel);
  wrap.appendChild(sel);
  sel.classList.add('csel-native');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
  var lbl=sel.getAttribute('aria-label')||'';
  if(!lbl){var f=sel.closest('.fld,label');var l=f&&f.querySelector('label');if(l&&l!==sel)lbl=l.textContent.trim()}
  var btn=document.createElement('button');
  btn.type='button';btn.className='csel-btn';
  btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls',id);
  if(lbl)btn.setAttribute('aria-label',lbl);
  var list=document.createElement('div');
  list.className='csel-list';list.id=id;list.setAttribute('role','listbox');list.tabIndex=-1;
  if(lbl)list.setAttribute('aria-label',lbl);
  wrap.appendChild(btn);wrap.appendChild(list);
  var hasPf=[].some.call(sel.options,function(o){return !!PF_MAP[o.value]});
  if(hasPf)wrap.classList.add('csel-pf');
  var active=-1;

  function paintBtn(){
    var o=sel.options[sel.selectedIndex];
    btn.innerHTML=(hasPf?cselIcon(o?o.value:''):'')+'<span class="csel-val">'+esc(o?o.text:'')+'</span>'
      +'<span class="csel-chev" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l4 4 4-4"/></svg></span>';
  }
  function build(){
    list.innerHTML=[].map.call(sel.options,function(o,i){
      var on=i===sel.selectedIndex;
      return '<div class="csel-opt'+(on?' on':'')+'" role="option" id="'+id+'-'+i+'" data-i="'+i+'" aria-selected="'+on+'">'
        +(hasPf?cselIcon(o.value):'')+'<span class="csel-txt">'+esc(o.text)+'</span>'
        +'<span class="csel-tick" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 8.5l3 3 6-7"/></svg></span></div>';
    }).join('');
  }
  function setActive(i){
    var opts=list.querySelectorAll('.csel-opt');if(!opts.length)return;
    active=Math.max(0,Math.min(opts.length-1,i));
    opts.forEach(function(o,k){o.classList.toggle('act',k===active)});
    list.setAttribute('aria-activedescendant',id+'-'+active);
    var el=opts[active];if(el)el.scrollIntoView({block:'nearest'});
  }
  function open(){
    if(wrap.classList.contains('open'))return;
    document.querySelectorAll('.csel.open').forEach(function(w){if(w!==wrap&&w._close)w._close()});
    build();
    var r=btn.getBoundingClientRect();
    wrap.classList.toggle('up',window.innerHeight-r.bottom<300&&r.top>window.innerHeight-r.bottom);
    wrap.classList.add('open');btn.setAttribute('aria-expanded','true');
    setActive(sel.selectedIndex);list.focus({preventScroll:true});
  }
  function close(focusBtn){
    if(!wrap.classList.contains('open'))return;
    wrap.classList.remove('open');btn.setAttribute('aria-expanded','false');
    if(focusBtn)btn.focus();
  }
  wrap._close=close;
  function choose(i){
    if(i!==sel.selectedIndex){
      sel.selectedIndex=i;
      sel.dispatchEvent(new Event('input',{bubbles:true}));
      sel.dispatchEvent(new Event('change',{bubbles:true}));
    }
    paintBtn();close(true);
  }
  btn.addEventListener('click',function(){wrap.classList.contains('open')?close(true):open()});
  btn.addEventListener('keydown',function(e){
    if(e.key==='ArrowDown'||e.key==='ArrowUp'||e.key==='Enter'||e.key===' '){e.preventDefault();open()}
  });
  list.addEventListener('click',function(e){var o=e.target.closest('.csel-opt');if(o)choose(+o.getAttribute('data-i'))});
  list.addEventListener('mousemove',function(e){var o=e.target.closest('.csel-opt');if(o&&+o.getAttribute('data-i')!==active)setActive(+o.getAttribute('data-i'))});
  list.addEventListener('keydown',function(e){
    var n=sel.options.length;
    if(e.key==='ArrowDown'){e.preventDefault();setActive(active+1)}
    else if(e.key==='ArrowUp'){e.preventDefault();setActive(active-1)}
    else if(e.key==='Home'){e.preventDefault();setActive(0)}
    else if(e.key==='End'){e.preventDefault();setActive(n-1)}
    else if(e.key==='Enter'||e.key===' '){e.preventDefault();choose(active)}
    else if(e.key==='Escape'){e.preventDefault();close(true)}
    else if(e.key==='Tab'){close(false)}
    else if(e.key.length===1){
      var ch=e.key.toLowerCase();
      for(var k=1;k<=n;k++){var j=(active+k)%n;if(sel.options[j].text.toLowerCase().indexOf(ch)===0){setActive(j);break}}
    }
  });
  list.addEventListener('focusout',function(e){if(!wrap.contains(e.relatedTarget))close(false)});
  sel.addEventListener('change',paintBtn);
  paintBtn();
}
function enhanceSelects(root){(root||document).querySelectorAll('select').forEach(enhanceSelect)}
document.addEventListener('pointerdown',function(e){
  document.querySelectorAll('.csel.open').forEach(function(w){if(!w.contains(e.target)&&w._close)w._close(false)});
});
if('MutationObserver' in window){
  var cselQueued=false;
  new MutationObserver(function(){
    if(cselQueued)return;cselQueued=true;
    requestAnimationFrame(function(){cselQueued=false;enhanceSelects(document.body)});
  }).observe(document.body,{childList:true,subtree:true});
}
enhanceSelects(document.body);

/* expose for external use */
window.closeChat=closeChat;
window.closeDrawer=closeDrawer;
})();

/* Skip link: move focus to the main region without changing the hash (a hash change would trigger the router). */
(function(){
  var sk=document.querySelector('.skip-link');if(!sk)return;
  sk.addEventListener('click',function(e){
    var m=document.getElementById('app');if(!m)return;
    e.preventDefault();
    if(!m.hasAttribute('tabindex'))m.setAttribute('tabindex','-1');
    var h=m.querySelector('h1');
    if(h){if(!h.hasAttribute('tabindex'))h.setAttribute('tabindex','-1');h.focus()}else m.focus();
  });
})();
