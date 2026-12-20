const {chromium}=require('/home/user/rev/node_modules/playwright');const fs=require('fs');const out='/home/user/ev/custom';
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const ctx=await b.newContext({viewport:{width:1440,height:900},acceptDownloads:true});const p=await ctx.newPage();
await p.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');await p.waitForTimeout(2500);
await p.goto('http://127.0.0.1:8080/#component/highlighted-pricing-card');await p.waitForTimeout(2500);await p.fill('#cx-c-accent','#ff3366');await p.waitForTimeout(1000);
const [d]=await Promise.all([p.waitForEvent('download'),p.click('button:has-text("Download ZIP")')]);await d.saveAs(out+'/custom.zip');
for(const fw of ['React']){await p.click('[role=tab]:has-text("'+fw+'")');await p.waitForTimeout(600);console.log(fw,'files',await p.evaluate(()=>[...document.querySelectorAll('[role=tab]')].map(t=>t.textContent.trim()).join('|')),'has ff3366',await p.evaluate(()=>/ff3366/i.test([...document.querySelectorAll('pre')].map(x=>x.textContent).join(''))));}
await b.close();})();
