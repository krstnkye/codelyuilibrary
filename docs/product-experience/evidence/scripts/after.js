const {chromium}=require('/home/user/rev/node_modules/playwright');const out='/home/user/ev/after';require('fs').mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
for(const [th,w] of [['light',1440],['dark',390],['dark',1440]]){const ctx=await b.newContext({viewport:{width:w,height:w<700?844:900}});const p=await ctx.newPage();
await p.addInitScript(t=>{try{localStorage.setItem('codely-intro-seen','true');localStorage.setItem('codely-theme',t)}catch(e){}},th);
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');await p.waitForTimeout(2500);
for(const r of ['home','ai','dashboard']){await p.goto('http://127.0.0.1:8080/#'+r);await p.waitForTimeout(1500);await p.screenshot({path:`${out}/${th}-${r}-${w}.png`});}
const fab=await p.evaluate(()=>{const f=document.getElementById('fab');const r=f.getBoundingClientRect();const s=f.querySelector('span');return {w:Math.round(r.width),h:Math.round(r.height),spanVisible:s&&getComputedStyle(s).display!=='none',color:getComputedStyle(f).color,name:f.getAttribute('aria-label')}});
const ic=await p.evaluate(()=>{const s=document.querySelector('.cx-mode svg');return s?Math.round(s.getBoundingClientRect().width):null});
console.log(th,w,JSON.stringify(fab),'dash/ai icon',ic);await ctx.close();}
await b.close();})();
