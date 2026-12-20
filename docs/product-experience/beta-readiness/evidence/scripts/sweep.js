const {chromium}=require('/home/user/cand/node_modules/playwright');const fs=require('fs');
const out='/home/user/ev/sweep';fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const ctx=await b.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();
let errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,160))});p.on('pageerror',e=>errs.push('PE '+e.message.slice(0,160)));
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');
const pub=await p.evaluate(()=>(document.querySelector('main')||document.querySelector('#app')||document.body)?.innerText||document.body.innerText);fs.writeFileSync(out+'/public.txt',pub);
await p.screenshot({path:out+'/00-public.png'});
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');
await p.waitForTimeout(2500);await p.screenshot({path:out+'/01-intro.png'});
const intro=await p.evaluate(()=>{const g=document.querySelector('#boot-go');return g?g.closest('[role=dialog],div').parentElement.innerText.slice(0,600):null});fs.writeFileSync(out+'/intro.txt',String(intro));
const t0=Date.now();const g=await p.$('#boot-go');if(g){await p.waitForTimeout(4000);await g.click().catch(()=>{});}
await p.waitForTimeout(1500);
const home=await p.evaluate(()=>(document.querySelector('main')||document.querySelector('#app')||document.body).innerText);fs.writeFileSync(out+'/home.txt',home);
await p.screenshot({path:out+'/02-home.png',fullPage:true});
const nav=await p.evaluate(()=>[...document.querySelectorAll('#sb a, aside a, nav a')].map(a=>({t:a.innerText.trim().replace(/\s+/g,' '),h:a.getAttribute('href')})).filter(x=>x.h&&x.h.startsWith('#')));
const top=await p.evaluate(()=>[...document.querySelectorAll('header a, header button')].filter(e=>e.offsetParent).map(e=>(e.getAttribute('aria-label')||e.innerText).trim().replace(/\s+/g,' ')));
fs.writeFileSync(out+'/nav.json',JSON.stringify({nav,top},null,1));
const seen=new Set();const res=[];
for(const n of nav){if(seen.has(n.h))continue;seen.add(n.h);errs=[];
 await p.goto('http://127.0.0.1:8080/'+n.h);await p.waitForTimeout(1300);
 const r=await p.evaluate(()=>{const m=(document.querySelector('main')||document.querySelector('#app')||document.body);const h=m.querySelector('h1');
  return {h1:h?h.innerText.trim():'',lead:(m.querySelector('h1+p, .cx-head p, header p, p')||{}).innerText?.slice(0,220)||'',
  len:m.innerText.length,btns:[...m.querySelectorAll('button,a.btn')].filter(e=>e.offsetParent).length,
  hgt:document.documentElement.scrollHeight,
  empty:[...m.querySelectorAll('[class*=empty]')].filter(e=>e.offsetParent).map(e=>e.innerText.trim().replace(/\s+/g,' ').slice(0,200)),
  live:(document.querySelector('[aria-live]')||{}).innerText||'' ,title:document.title}});
 r.t=n.t;r.h=n.h;r.errs=errs.slice(0,4);res.push(r);
 await p.screenshot({path:out+'/r-'+n.h.replace(/[^a-z0-9]/gi,'_')+'.png'});
 fs.writeFileSync(out+'/txt-'+n.h.replace(/[^a-z0-9]/gi,'_')+'.txt',await p.evaluate(()=>(document.querySelector('main')||document.querySelector('#app')||document.body).innerText));}
fs.writeFileSync(out+'/routes.json',JSON.stringify(res,null,1));console.log(res.length,'routes');await b.close();})();
