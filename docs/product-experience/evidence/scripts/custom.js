const {chromium}=require('/home/user/rev/node_modules/playwright');const fs=require('fs');
const out='/home/user/ev/custom';fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const ctx=await b.newContext({viewport:{width:1440,height:900},acceptDownloads:true});const p=await ctx.newPage();
await ctx.grantPermissions(['clipboard-read','clipboard-write'],{origin:'http://127.0.0.1:8080'});
await p.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
const toasts=[];await p.exposeFunction('__t',x=>toasts.push(x));
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');await p.waitForTimeout(2500);
const L=(...a)=>console.log(...a);
// search queries
const qs=['pricing section for a SaaS website','accessible mobile navigation','animated hero section','modern contact form','appointment booking interface','minimal portfolio layout','button','login','navbar','dark mode toggle','testimonial carousel','countdown timer','newsletter signup','hamburger menu'];
const sres={};
for(const q of qs){await p.goto('http://127.0.0.1:8080/#components?q='+encodeURIComponent(q));await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{const cnt=(document.body.innerText.match(/(\d+) components? matching/)||[])[1]||(document.body.innerText.match(/No components/i)?'0':'?');
const names=[...document.querySelectorAll('a[href^="#component/"]')].map(a=>a.textContent.trim().replace(/\s+/g,' ').slice(0,40)).filter(Boolean);return {cnt,top:[...new Set(names)].slice(0,5)}});sres[q]=r;L('Q',q,'=>',r.cnt,JSON.stringify(r.top));}
// sort options
L('SORT',await p.evaluate(()=>[...document.querySelectorAll('select option')].map(o=>o.textContent).join('|')));
// empty search
await p.goto('http://127.0.0.1:8080/#components?q=zzqxwv');await p.waitForTimeout(1500);await p.screenshot({path:out+'/search-empty.png'});
L('EMPTY',await p.evaluate(()=>document.querySelector('main')?.innerText.slice(0,0)||document.body.innerText.match(/No [^\n]*/)?.[0]));
// customize
await p.goto('http://127.0.0.1:8080/#component/highlighted-pricing-card');await p.waitForTimeout(2500);
const codeBefore=await p.evaluate(()=>(document.querySelector('pre code, pre')||{}).textContent||'');
await p.$eval('#cx-c-accent',e=>{e.value='#ff3366';e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}))});
await p.waitForTimeout(1200);
const codeAfter=await p.evaluate(()=>(document.querySelector('pre code, pre')||{}).textContent||'');
L('code changed after accent', codeBefore!==codeAfter, 'contains ff3366', /ff3366/i.test(codeAfter));
const notes=await p.evaluate(()=>[...document.querySelectorAll('.cx-cust p, [class*=custom] p, [class*=note], [role=status]')].map(e=>e.textContent.trim()).filter(Boolean).slice(0,10));L('NOTES',JSON.stringify(notes));
await p.screenshot({path:out+'/after-accent.png'});
// copy
const copyBtn=await p.$('button:has-text("Copy")');if(copyBtn){await copyBtn.click();await p.waitForTimeout(700);const clip=await p.evaluate(()=>navigator.clipboard.readText());L('clipboard has ff3366',/ff3366/i.test(clip),'len',clip.length);
L('after copy status',await p.evaluate(()=>[...document.querySelectorAll('[role=status],[aria-live]')].map(e=>e.textContent.trim()).filter(Boolean).join(' | ').slice(0,300)));}
// file download
const fileBtn=await p.$('button:has-text("File")');if(fileBtn){const [d]=await Promise.all([p.waitForEvent('download',{timeout:8000}).catch(()=>null),fileBtn.click()]);if(d){const f=out+'/'+d.suggestedFilename();await d.saveAs(f);L('download',d.suggestedFilename(),fs.statSync(f).size,'has ff3366',/ff3366/i.test(fs.readFileSync(f,'utf8')));}else L('no download from File');}
const zipBtn=await p.$('button:has-text("Download ZIP")');if(zipBtn){const [d]=await Promise.all([p.waitForEvent('download',{timeout:8000}).catch(()=>null),zipBtn.click()]);if(d){const f=out+'/'+d.suggestedFilename();await d.saveAs(f);L('zip',d.suggestedFilename(),fs.statSync(f).size);}else L('no zip');}
// reset
await p.click('button:has-text("Reset")');await p.waitForTimeout(800);const codeReset=await p.evaluate(()=>(document.querySelector('pre code, pre')||{}).textContent||'');L('reset restores code',codeReset===codeBefore);
await p.screenshot({path:out+'/detail-full.png',fullPage:true});
// implementation brief
const ib=await p.$('button:has-text("Implementation brief"), a:has-text("Implementation brief")');if(ib){await ib.click();await p.waitForTimeout(1500);await p.screenshot({path:out+'/impl-brief.png'});L('BRIEF',await p.evaluate(()=>{const d=document.querySelector('[role=dialog]:not([hidden])');return d?d.innerText.slice(0,700):'no dialog; hash '+location.hash}));await p.keyboard.press('Escape');}
// platform paste guide
const pg=await p.$('button:has-text("Platform paste guide")');if(pg){await pg.click();await p.waitForTimeout(1000);L('PASTE GUIDE',await p.evaluate(()=>{const d=document.querySelector('[role=dialog]:not([hidden])');return d?d.innerText.slice(0,500):'none'}));await p.keyboard.press('Escape');}
fs.writeFileSync(out+'/search.json',JSON.stringify(sres,null,1));await b.close();})();
