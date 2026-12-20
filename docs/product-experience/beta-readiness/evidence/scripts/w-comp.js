const L=require('./lib.js');const {execSync}=require('child_process');
(async()=>{const o='/home/user/ev/comp';const {b,p,errs,main,ctrls,shot}=await L.start(o);
const log=console.log;
// Search as beginner from home hero
await p.goto('http://127.0.0.1:8080/#home');await p.waitForTimeout(1200);
const hs=await p.$('main input[type=search], .cx-hero input');await hs.fill('dashboard for a SaaS app');await hs.press('Enter');await p.waitForTimeout(2000);
log('search hash',await p.evaluate(()=>location.hash));log((await main()).slice(0,900));await shot('01-search');
await p.goto('http://127.0.0.1:8080/#components?q=pricing');await p.waitForTimeout(1500);
await p.goto('http://127.0.0.1:8080/#component/highlighted-pricing-card');await p.waitForTimeout(2500);
await shot('02-detail');log('DETAIL CTRLS',JSON.stringify(await ctrls()).slice(0,2500));
// Customize accent
const col=await p.$('input[type=color]');if(col){await col.evaluate(e=>{e.value='#ff3366';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))});await p.waitForTimeout(800);}
const copy=await p.$('button:has-text("Copy")');await copy.click();await p.waitForTimeout(600);
const clip=await p.evaluate(()=>navigator.clipboard.readText());log('clip has ff3366?',/ff3366/i.test(clip),'clip head',clip.slice(0,80).replace(/\n/g,' '));
log('toasts',await p.evaluate(()=>[...document.querySelectorAll('[role=status]')].map(e=>e.innerText).join('|')));
// ZIP
const z=await p.$('button:has-text("ZIP"), button:has-text("Download all")');log('zip btn',z?await z.innerText():null);
if(z){const [d]=await Promise.all([p.waitForEvent('download',{timeout:10000}).catch(()=>null),z.click()]);if(d){await d.saveAs(o+'/c.zip');log(execSync('cd '+o+' && rm -rf z && mkdir z && cd z && unzip -q ../c.zip && find . -type f && grep -ril ff3366 . ; echo README:; head -30 $(find . -iname "readme*" | head -1)').toString());}}
// Implementation brief
const ib=await p.$('button:has-text("Implementation brief"), a:has-text("Implementation brief")');if(ib){await ib.click();await p.waitForTimeout(2000);log('brief hash',await p.evaluate(()=>location.hash));await shot('03-brief');log((await main()).slice(0,1500));}
log('ERRS',errs);await b.close();})();
