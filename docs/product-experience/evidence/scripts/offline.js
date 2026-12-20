const {chromium}=require('/home/user/rev/node_modules/playwright');const out='/home/user/ev/offline';require('fs').mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const ctx=await b.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();
await p.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');
// wrong password feedback
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','wrong password here');await p.click('button[type=submit]');await p.waitForTimeout(1500);
console.log('WRONG PW',await p.evaluate(()=>[...document.querySelectorAll('[role=alert]')].map(e=>e.textContent.trim()).join('|')));
await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');await p.waitForTimeout(2500);
await ctx.setOffline(true);
for(const r of ['components','component/glass-pricing-card','projects','ai']){await p.goto('http://127.0.0.1:8080/#'+r).catch(e=>{});await p.waitForTimeout(1500);}
await p.evaluate(()=>{location.hash='#component/glass-pricing-card'});await p.waitForTimeout(2000);await p.screenshot({path:out+'/offline-detail.png'});
console.log('OFFLINE INDICATORS',await p.evaluate(()=>[...document.querySelectorAll('[role=status],[role=alert],[class*=offline],[aria-live]')].map(e=>e.textContent.trim()).filter(Boolean).join(' | ').slice(0,400)));
await p.evaluate(()=>{location.hash='#ai'});await p.waitForTimeout(1500);
const ta=await p.$('textarea:visible');if(ta){await ta.fill('a pricing card');await p.click('form button[type=submit]');await p.waitForTimeout(2500);await p.screenshot({path:out+'/offline-ai.png'});console.log('AI OFFLINE',await p.evaluate(()=>[...document.querySelectorAll('[role=status],[role=alert],.cx-provider')].map(e=>e.textContent.trim()).filter(Boolean).join(' | ').slice(0,400)));}
await p.evaluate(()=>{location.hash='#account'});await p.waitForTimeout(1500);
const so=await p.$('button:has-text("Sign out")');if(so){await so.click();await p.waitForTimeout(3000);await p.screenshot({path:out+'/offline-signout.png'});console.log('SIGNOUT OFFLINE',await p.evaluate(()=>document.body.innerText.slice(0,300).replace(/\n+/g,' | ')));}
await b.close();})();
