const {chromium}=require('/home/user/rev/node_modules/playwright');const fs=require('fs');
const routes=process.argv[2].split(',');const widths=process.argv[3].split(',').map(Number);const role=process.argv[4]||'member';const out=process.argv[5]||'/home/user/ev/sweep';
fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const res=[];
for(const w of widths){const ctx=await b.newContext({viewport:{width:w,height:w<700?844:900}});const p=await ctx.newPage();
await p.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
let errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,200))});p.on('pageerror',e=>errs.push('PAGEERR '+e.message.slice(0,200)));
await p.goto('http://127.0.0.1:8080/'+(role==='admin'?'#admin/login':'#home'));await p.waitForSelector('#au-email');
await p.fill('#au-email',role+'-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');
await p.waitForTimeout(3000);
const landed=await p.evaluate(()=>location.hash);
for(const r of routes){errs=[];await p.goto('http://127.0.0.1:8080/#'+r);await p.waitForTimeout(1800);
const m=await p.evaluate(()=>{const d=document.documentElement;const main=document.querySelector('main')||document.body;
const h1=[...document.querySelectorAll('main h1, main h2')].slice(0,3).map(x=>x.textContent.trim().slice(0,80));
const small=[...document.querySelectorAll('main button, main a, main input, main select')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&(r.height<24||r.width<24)}).length;
const off=[...document.querySelectorAll('main *')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.right>innerWidth+1&&!e.closest('[class*=marquee],iframe,pre,code,[style*=overflow]')}).slice(0,3).map(e=>(e.tagName+'.'+String(e.className).slice(0,40)));
return {hash:location.hash,title:document.title,h:h1,docW:d.scrollWidth,vw:innerWidth,overflowX:d.scrollWidth>innerWidth,small,off,text:(main.innerText||'').replace(/\s+/g,' ').slice(0,600)}});
const f=out+'/'+role+'-'+r.replace(/\//g,'_')+'-'+w+'.png';await p.screenshot({path:f});
res.push({role,w,route:r,landed,...m,errs:errs.slice(0,5)});}
await ctx.close();}
fs.writeFileSync(out+'/'+role+'-'+widths.join('_')+'.json',JSON.stringify(res,null,1));
for(const x of res)console.log(x.w,x.route,'->',x.hash,'|',x.h.join(' / '),'| ovf',x.overflowX,x.docW,'| small',x.small,x.off.join(','),'| errs',x.errs.length);
await b.close();})();
