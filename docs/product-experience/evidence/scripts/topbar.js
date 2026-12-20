const {chromium}=require('/home/user/rev/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
for(const w of [320,360,390,768,1024,1280,1440,1920]){const ctx=await b.newContext({viewport:{width:w,height:w<700?844:(w>1500?1080:900)}});const p=await ctx.newPage();
await p.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');await p.waitForTimeout(2500);
const m=await p.evaluate(()=>{const t=document.querySelector('.top');const r=t.getBoundingClientRect();const cs=getComputedStyle(t);
const above=[...document.body.children].filter(e=>{const q=e.getBoundingClientRect();return q.height>0&&q.bottom<=r.top+1&&getComputedStyle(e).display!=='none'}).map(e=>e.tagName+'.'+e.className);
const h1=document.querySelector('h1');const hr=h1?h1.getBoundingClientRect():{};const eb=h1&&h1.previousElementSibling?h1.previousElementSibling.getBoundingClientRect().top:null;
return {top:r.top,height:Math.round(r.height),pos:cs.position,bodyMT:getComputedStyle(document.body).marginTop,htmlPT:getComputedStyle(document.documentElement).paddingTop,above,eyebrowTop:eb&&Math.round(eb),h1Top:Math.round(hr.top),docW:document.documentElement.scrollWidth}});
console.log(w,JSON.stringify(m));await p.screenshot({path:'/home/user/ev/home-member-'+w+'.png'});await ctx.close();}
await b.close();})();
