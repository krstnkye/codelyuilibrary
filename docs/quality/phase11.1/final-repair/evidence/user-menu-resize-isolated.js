// Resize-timing experiment for user-menu-dropdown: menu open, frame resized in one step, overflow sampled over time.
const fs=require('fs');const {chromium}=require(process.cwd()+'/node_modules/playwright');
const doc=fs.readFileSync(process.argv[2],'utf8');
const M=()=>{const vw=document.documentElement.clientWidth,ul=document.querySelector('.cl-umenu ul'),r=ul.getBoundingClientRect();return {vw,sw:Math.max(document.documentElement.scrollWidth,document.body.scrollWidth)-vw,ulRight:Math.round(r.right),ulW:Math.round(r.width),minW:getComputedStyle(ul).minWidth,tp:getComputedStyle(ul).transitionProperty}};
(async()=>{const b=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});const out={};
for(const variant of ['as-shipped','transition-limited-to-opacity-transform-visibility']){
 for(const [from,to] of [[390,320],[320,270],[375,228],[320,228],[270,228],[300,240]]){
  const p=await b.newPage({viewport:{width:from,height:700}});
  let d=doc; if(variant!=='as-shipped') d=d.replace('</head>','<style>.cl-umenu ul{transition:opacity .2s,transform .2s,visibility .2s}</style></head>');
  await p.setContent(d,{waitUntil:'load'}).catch(()=>{});await p.waitForTimeout(300);
  await p.click('.cl-umenu>button');await p.waitForTimeout(400);
  const rows=[{t:'settled@'+from,...await p.evaluate(M)}];
  await p.setViewportSize({width:to,height:700});const t0=Date.now();
  for(const t of [0,30,60,100,150,200,260,400,800]){const w=t-(Date.now()-t0);if(w>0)await p.waitForTimeout(w);rows.push({t:Date.now()-t0,...await p.evaluate(M)});}
  out[variant+' '+from+'->'+to]=rows;await p.close();}}
fs.writeFileSync(process.argv[3],JSON.stringify(out,null,1));
for(const [k,rows] of Object.entries(out))console.log(k.padEnd(62),rows.map(r=>(typeof r.t==='number'?r.t+'ms':r.t)+':'+r.sw).join(' '));
await b.close();})();
