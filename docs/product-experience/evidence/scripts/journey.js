const {chromium}=require('/home/user/rev/node_modules/playwright');const fs=require('fs');
const out='/home/user/ev/journey';fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const ctx=await b.newContext({viewport:{width:1440,height:900},acceptDownloads:true});const p=await ctx.newPage();
await ctx.grantPermissions(['clipboard-read','clipboard-write'],{origin:'http://127.0.0.1:8080'});
const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});
const log=(...a)=>console.log(...a);const t0=Date.now();
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');
await p.waitForTimeout(6000); // intro plays for first-time user
await p.screenshot({path:out+'/01-after-signin.png'});log('after signin hash',await p.evaluate(()=>location.hash), 'intro visible?',await p.evaluate(()=>!!document.querySelector('[class*=intro]')&&getComputedStyle(document.querySelector('[class*=intro]')).display!=='none'));
const bg=await p.$('#boot-go');log('boot gate present',!!bg);if(bg){await p.screenshot({path:out+'/01b-boot-done.png'});await bg.click();await p.waitForTimeout(800);}
// hero search
const hs=await p.$('main input[type=search], .cx-hero input');log('hero search found',!!hs);
if(hs){await hs.fill('pricing section for a SaaS website');await hs.press('Enter');await p.waitForTimeout(2000);}
log('after search hash',await p.evaluate(()=>location.hash));await p.screenshot({path:out+'/02-search-results.png'});
const cards=await p.evaluate(()=>[...document.querySelectorAll('a[href*="#c/"], a[href*="#component"], [data-id] h3, article h3')].slice(0,8).map(e=>(e.getAttribute&&e.getAttribute('href')||'')+' '+e.textContent.trim().slice(0,50)));log('top results',JSON.stringify(cards));
// open first card
const first=await p.$('a[href^="#c/"], a[href^="#component/"], .cx-card a[href^="#"]');
if(first){log('opening',await first.getAttribute('href'));await first.click();await p.waitForTimeout(2500);}
log('detail hash',await p.evaluate(()=>location.hash));await p.screenshot({path:out+'/03-detail.png',fullPage:false});
await p.screenshot({path:out+'/03b-detail-full.png',fullPage:true});
const ui=await p.evaluate(()=>{const q=s=>[...document.querySelectorAll(s)].filter(e=>e.offsetParent!==null);
return {buttons:q('button').map(b=>(b.getAttribute('aria-label')||b.textContent).trim().replace(/\s+/g,' ').slice(0,30)).filter(Boolean),
labels:q('label').map(l=>l.textContent.trim().replace(/\s+/g,' ').slice(0,30)),tabs:q('[role=tab]').map(t=>t.textContent.trim().slice(0,20)),
inputs:q('input,select').map(i=>i.type+':'+(i.getAttribute('aria-label')||i.id||i.name)).slice(0,60)}});
log('DETAIL UI',JSON.stringify(ui));
log('time ms',Date.now()-t0,'errs',errs);fs.writeFileSync(out+'/ui.json',JSON.stringify(ui,null,1));
await b.close();})();
