/* Codely — isolated preview documents.
   Every preview runs in <iframe sandbox="allow-scripts"> WITHOUT allow-same-origin, so code gets an
   opaque origin: no access to Codely's cookies, localStorage, IndexedDB, or the parent DOM.
   A Content-Security-Policy inside the document also blocks network requests from the code. */
(function (root, factory) {
  var m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m;
  else root.CodelySandbox = m;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var SANDBOX = 'allow-scripts';
  var CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com data:; img-src data: blob: https:; media-src data: blob: https:; frame-src https://www.youtube-nocookie.com https://www.youtube.com https://player.vimeo.com; connect-src 'none'; form-action 'none'; base-uri 'none'";
  var THEMES = {
    dark: { bg: '#22272B', fg: '#F5F5F0' },
    light: { bg: '#F7F7F2', fg: '#151719' },
    navy: { bg: '#0E1726', fg: '#F4F1EA' },
    transparent: { bg: 'transparent', fg: '#F5F5F0' }
  };
  var tokenN = 0;
  function newToken() { tokenN++; return 'cp' + Date.now().toString(36) + tokenN + Math.random().toString(36).slice(2, 8); }
  function safeScript(s) { return String(s || '').replace(/<\/script/gi, '<\\/script'); }
  function safeStyle(s) { return String(s || '').replace(/<\/style/gi, '<\\/style'); }

  /* Runs first inside the preview: reports errors to the parent and shims storage (opaque origins throw on it). */
  function bridge(token) {
    return '(function(){var T=' + JSON.stringify(token) + ';function send(k,d){try{parent.postMessage({codely:T,kind:k,data:d},"*")}catch(e){}}' +
      'window.__codelySend=send;' +
      'window.addEventListener("error",function(e){send("error",{message:String(e.message||"Script error"),line:e.lineno||0,col:e.colno||0})});' +
      'window.addEventListener("unhandledrejection",function(e){var r=e.reason;send("error",{message:"Unhandled promise rejection: "+(r&&r.message||r)})});' +
      '["error","warn"].forEach(function(l){var o=console[l];console[l]=function(){try{send("console",{level:l,message:[].map.call(arguments,function(a){try{return typeof a==="string"?a:JSON.stringify(a)}catch(x){return String(a)}}).join(" ")})}catch(x){}o.apply(console,arguments)}});' +
      'function mem(){var d={};return{getItem:function(k){return Object.prototype.hasOwnProperty.call(d,k)?d[k]:null},setItem:function(k,v){d[k]=String(v)},removeItem:function(k){delete d[k]},clear:function(){d={}},key:function(i){return Object.keys(d)[i]||null},get length(){return Object.keys(d).length}}}' +
      '["localStorage","sessionStorage"].forEach(function(n){try{window[n].length}catch(e){try{Object.defineProperty(window,n,{value:mem(),configurable:true})}catch(x){}}});' +
      'window.addEventListener("load",function(){send("ready",{height:document.documentElement.scrollHeight})});' +
      'document.addEventListener("keydown",function(e){if(e.key==="Escape")setTimeout(function(){if(!e.defaultPrevented)send("escape",{})},0)});' +
      'document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&!/^#/.test(a.getAttribute("href")))e.preventDefault()},true);' +
      '})();';
  }

  /* opts: {html, css, js, theme, layout ('center'|'full'), bg, extraScripts: [string], token} -> {doc, token, jsLine} */
  function buildDoc(opts) {
    opts = opts || {};
    var token = opts.token || newToken();
    var th = THEMES[opts.theme] || THEMES.dark;
    var bg = opts.bg || th.bg, fg = opts.fg || th.fg;
    var layout = opts.layout === 'full' ? 'full' : 'center';
    var head = '<!DOCTYPE html>\n<html lang="en"><head><meta charset="UTF-8">\n' +
      '<meta http-equiv="Content-Security-Policy" content="' + CSP + '">\n' +
      '<meta name="viewport" content="width=device-width,initial-scale=1">\n' +
      '<script>' + bridge(token) + '<\/script>\n' +
      '<style>*{box-sizing:border-box;margin:0}html{color-scheme:' + (opts.theme === 'light' ? 'light' : 'dark') + '}body{background:' + bg + ';color:' + fg + ';font:15px/1.5 Inter,system-ui,-apple-system,"Segoe UI",sans-serif;min-height:100vh;display:flex;align-items:center;justify-content:center;overflow:auto;padding:24px}body.full{display:block;padding:0}</style>\n' +
      '<style>' + safeStyle(opts.css) + '</style>\n</head>\n<body class="' + layout + '">\n' + (opts.html || '') + '\n';
    var jsLine = head.split('\n').length; /* user JS starts on the next line */
    var doc = head + '<script>\n' + safeScript(opts.js) + '\n<\/script>\n' +
      (opts.extraScripts || []).map(function (s) { return '<script>' + safeScript(s) + '<\/script>'; }).join('\n') + '\n</body></html>';
    return { doc: doc, token: token, jsLine: jsLine };
  }

  /* Browser helper: mount a doc into an iframe and route its messages to onMessage(kind, data). */
  function mount(iframe, opts, onMessage) {
    if (iframe.__codelyOff) iframe.__codelyOff();
    var built = buildDoc(opts);
    iframe.setAttribute('sandbox', SANDBOX);
    iframe.setAttribute('referrerpolicy', 'no-referrer');
    function handler(e) {
      if (e.source !== iframe.contentWindow) return;
      var d = e.data;
      if (!d || d.codely !== built.token) return;
      if (d.kind === 'error' && d.data && d.data.line) d.data.jsLine = d.data.line - built.jsLine;
      if (onMessage) onMessage(d.kind, d.data || {});
    }
    window.addEventListener('message', handler);
    iframe.__codelyOff = function () { window.removeEventListener('message', handler); };
    iframe.srcdoc = built.doc;
    return built;
  }
  return { buildDoc: buildDoc, mount: mount, bridge: bridge, newToken: newToken, SANDBOX: SANDBOX, CSP: CSP, THEMES: THEMES };
});
