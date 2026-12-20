const {chromium}=require('/home/user/rev/node_modules/playwright');const fs=require('fs');const out='/home/user/ev/custom';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const ctx=await b.newContext({viewport:{width:1440,height:900},acceptDownloads:true});const p=await ctx.newPage();
await ctx.grantPermissions(['clipboard-read','clipboard-write'],{origin:'http://127.0.0.1:8080'});
await p.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');await p.waitForTimeout(2500);
const L=(...a)=>console.log(...a);
await p.goto('http://127.0.0.1:8080/#components?q=modern%20contact%20form');await p.waitForTimeout(1500);
L('sort selected with query',await p.evaluate(()=>[...document.querySelectorAll('select')].map(s=>s.options[s.selectedIndex]&&s.options[s.selectedIndex].text).join(',')));
await p.goto('http://127.0.0.1:8080/#component/highlighted-pricing-card');await p.waitForTimeout(2500);
await p.click('[role=tab]:has-text("style.css")');await p.waitForTimeout(500);
const css0=await p.evaluate(()=>[...document.querySelectorAll('pre')].map(x=>x.textContent).join('\n'));
const acc0=await p.$eval('#cx-c-accent',e=>e.value);L('accent default',acc0);
await p.fill('#cx-c-accent','#ff3366');await p.waitForTimeout(1500);
const css1=await p.evaluate(()=>[...document.querySelectorAll('pre')].map(x=>x.textContent).join('\n'));
L('css changed',css0!==css1,'has ff3366',/ff3366/i.test(css1),'old accent still',css1.toLowerCase().includes(acc0.toLowerCase()));
const fr=await p.evaluate(()=>{const f=document.querySelector('iframe');try{return f.contentDocument.documentElement.outerHTML.match(/ff3366/i)?'preview has':'preview lacks'}catch(e){return 'xorigin '+e.message.slice(0,40)}});L('preview',fr);
await p.click('button:has-text("Copy")');await p.waitForTimeout(600);const clip=await p.evaluate(()=>navigator.clipboard.readText());L('clip css ff3366',/ff3366/i.test(clip));
await p.screenshot({path:out+'/after-accent-css.png'});
// help text near customize
L('CUSTOMIZE PANEL',await p.evaluate(()=>{const h=[...document.querySelectorAll('h2,h3')].find(x=>/Customi[sz]e/.test(x.textContent));const s=h&&h.closest('section,aside,div.cx-card');return s?s.innerText.replace(/\n+/g,' | ').slice(0,900):'none'}));
// expanded preview
await p.click('button[aria-label="Open larger preview"]');await p.waitForTimeout(1200);await p.screenshot({path:out+'/enlarged.png'});
L('enlarged dialog',await p.evaluate(()=>{const d=document.querySelector('[role=dialog][aria-modal=true]');return d?d.getAttribute('aria-label')+' :: '+d.innerText.slice(0,200):'none'}));
await p.keyboard.press('Escape');await p.waitForTimeout(400);
// Ask Codely to modify
await p.click('button:has-text("Ask Codely to modify"), a:has-text("Ask Codely to modify")');await p.waitForTimeout(2000);await p.screenshot({path:out+'/ask-modify.png'});
L('ask modify hash',await p.evaluate(()=>location.hash),await p.evaluate(()=>{const d=document.querySelector('[role=dialog]:not([hidden])');return d?d.innerText.slice(0,500):''}));
// Implementation brief page
await p.goto('http://127.0.0.1:8080/#prompts/ui-component-from-brief?component=highlighted-pricing-card');await p.waitForTimeout(2000);await p.screenshot({path:out+'/impl-brief.png'});
await b.close();})();
