const {chromium}=require('/home/user/rev/node_modules/playwright');const fs=require('fs');const out='/home/user/ev/themes';fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
for(const th of ['light','midnight','dark']){const ctx=await b.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();
await p.addInitScript(t=>{try{localStorage.setItem('codely-intro-seen','true');localStorage.setItem('codely-theme',t)}catch(e){}},th);
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');await p.screenshot({path:out+'/signin-'+th+'.png'});
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');await p.waitForTimeout(2500);
for(const r of ['home','component/highlighted-pricing-card','ai','projects']){await p.goto('http://127.0.0.1:8080/#'+r);await p.waitForTimeout(1500);await p.screenshot({path:out+'/'+th+'-'+r.replace(/\//g,'_')+'.png'});}
console.log(th,await p.evaluate(()=>document.documentElement.getAttribute('data-theme')));
// reduced motion mascot check on home
await ctx.close();}
const ctx=await b.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'});const p=await ctx.newPage();
await p.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');
const anim=await p.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>{const s=getComputedStyle(e);return s.animationName!=='none'&&s.animationPlayState==='running'&&parseFloat(s.animationDuration)>0.05&&s.animationIterationCount==='infinite'}).map(e=>e.tagName+'.'+String(e.className).slice(0,30)+' '+getComputedStyle(e).animationName).slice(0,10));
console.log('RM signin infinite anims',JSON.stringify(anim));
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');await p.waitForTimeout(2500);
const anim2=await p.evaluate(()=>[...document.querySelectorAll('*')].filter(e=>{const s=getComputedStyle(e);return s.animationName!=='none'&&parseFloat(s.animationDuration)>0.05&&s.animationIterationCount==='infinite'&&!e.closest('iframe')}).map(e=>e.tagName+'.'+String(e.className).slice(0,30)+' '+getComputedStyle(e).animationName).slice(0,10));
console.log('RM home infinite anims',JSON.stringify(anim2));
const masc=await p.evaluate(()=>[...document.querySelectorAll('img,svg,video,[class*=mascot]')].filter(e=>/mascot/i.test((e.className&&e.className.baseVal!==undefined?e.className.baseVal:e.className)+' '+(e.getAttribute('src')||'')+' '+(e.getAttribute('alt')||''))).map(e=>{const r=e.getBoundingClientRect();return e.tagName+' '+(e.getAttribute('src')||'').slice(-30)+' alt='+e.getAttribute('alt')+' '+Math.round(r.x)+','+Math.round(r.y)+' '+Math.round(r.width)+'x'+Math.round(r.height)}).slice(0,8));
console.log('MASCOT home',JSON.stringify(masc));
await b.close();})();
