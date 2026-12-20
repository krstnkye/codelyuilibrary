'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {randomBytes} = require('node:crypto');
const [repo, dep, out] = process.argv.slice(2).map(x=>path.resolve(x));
const {chromium}=require(path.join(dep,'node_modules/playwright'));
const data=fs.mkdtempSync(path.join(path.dirname(out),'synthetic-'));
Object.assign(process.env,{CODELY_DATA_DIR:data,CODELY_DATA_ENVIRONMENT:'synthetic',CODELY_AI_PROVIDER:'none',CODELY_ALLOW_SIGNUP:'1',CODELY_BETA:'0',HOST:'127.0.0.1'});
const sha=execFileSync('git',['rev-parse','HEAD'],{cwd:repo,encoding:'utf8'}).trim();
const {server,auth}=require(path.join(repo,'serve.js'));
const password=randomBytes(18).toString('base64url');
const report={sha, routes:{}, profiles:[], errors:[]};
function ratio(fg,bg) {
  const lum = c => c.match(/[\d.]+/g).slice(0,3).map(Number).map(x=>x/255).map(x=>x<=0.04045?x/12.92:((x+.055)/1.055)**2.4).reduce((a,x,i)=>a+x*[.2126,.7152,.0722][i],0);
  const a=lum(fg), b=lum(bg); return +( (Math.max(a,b)+.05)/(Math.min(a,b)+.05) ).toFixed(2);
}
async function measure(name, fn) {try {report[name]=await fn();} catch(e) {report[name]={probeError:e.message.split('\n')[0]};}}
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port; report.url=url;
 const {createAccount}=require(path.join(repo,'server/auth.js'));
 for(const role of ['admin','user']) await createAccount(auth.store,role+'@synthetic.example',password,role,'QA '+role);
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium'});
 try {
 const ctx=await browser.newContext({viewport:{width:1440,height:900},acceptDownloads:true});
 await ctx.grantPermissions(['clipboard-read','clipboard-write'],{origin:url});
 await ctx.route('**/*',r=>r.request().url().startsWith(url)||/^(data:|blob:|about:)/.test(r.request().url())?r.continue():r.abort());
 const p=await ctx.newPage(); p.setDefaultTimeout(6500); p.on('pageerror',e=>report.errors.push(e.message));
 const go=async route=>{await p.evaluate(r=>{location.hash=r},route);await p.waitForTimeout(125);};
 const login=async role=>{await p.goto(url+'/#'+(role==='admin'?'admin':'home'),{waitUntil:'domcontentloaded'});await p.locator('#au-email').fill(role+'@synthetic.example');await p.locator('#au-pass').fill(password);await p.locator('button[type=submit]').click();await p.locator('#fab').waitFor();};
 await login('user');
 await measure('firstUse',async()=>{const t=Date.now();await p.waitForTimeout(2200);return {bootVisible:await p.locator('#boot-go').isVisible(),elapsedSinceShellMs:Date.now()-t,hash:await p.evaluate(()=>location.hash)}});
 if(await p.locator('#boot-go').isVisible()) await p.locator('#boot-go').click();
 await p.addInitScript(()=>{if (top === self) localStorage.setItem('codely-intro-seen','true');});
 if(!process.env.CODELY_QA_FOCUSED) {
 await measure('warmLoginLoad',async()=>{const nums=[]; for(let i=0;i<2;i++){const st=Date.now(); await p.reload({waitUntil:'domcontentloaded'});await p.locator('.cx-hero').waitFor();nums.push(await p.evaluate(ms=>({readyMs:ms,domContentLoadedMs:+performance.getEntriesByType('navigation')[0].domContentLoadedEventEnd.toFixed(1),resources:performance.getEntriesByType('resource').length,jsBytes:performance.getEntriesByType('resource').filter(x=>/\.js(?:$|\?)/.test(x.name)).reduce((s,x)=>s+x.decodedBodySize,0),heapBytes:performance.memory?.usedJSHeapSize??null}),Date.now()-st));}return nums;});
 if(process.env.CODELY_QA_PERF_ONLY){
  await measure('runtimeInventory',()=>p.evaluate(()=>({
   recipeIds:CL_R.map(r=>CodelyRegistry.rid(r)),appIds:CX.reg.list.map(r=>r.id), categories:CL_CATS.map?.(c=>c.k)||Object.keys(CL_CATS),
   assetEntries:performance.getEntriesByType('resource').filter(x=>/\.js(?:$|\?)/.test(x.name)).map(x=>({path:new URL(x.name).pathname,decoded:x.decodedBodySize,body:x.encodedBodySize})),
   lazyHomeFrames:[...document.querySelectorAll('iframe')].map(f=>({lazy:f.loading==='lazy',hasSource:!!f.getAttribute('srcdoc')}))
  })));
  await measure('userTiming',async()=>{const rows=[];
   for(const width of [390,1440]){
    await p.setViewportSize({width,height:900});
    for(let i=0;i<2;i++){
     await go('home');
     const wait=async (hash,selector)=>{const start=performance.now();await p.evaluate(r=>{location.hash=r},hash);await p.locator(selector).first().waitFor();return +(performance.now()-start).toFixed(1);};
     const gridMs=await wait('components','[data-results] article');
     const searchMs=await wait('components?q=pricing','[data-count]:has-text("matching")');
     const previewMs=await wait('component/highlighted-pricing-card','[data-stage] iframe[srcdoc]');
     await go('ai');
     await p.locator('#ai-prompt').fill('Sign-in form with show password');
     const start=performance.now();await p.locator('[data-go]').click();await p.locator('[data-res] [data-pg]').first().waitFor();const demoAIMs=+(performance.now()-start).toFixed(1);
     rows.push({width,gridMs,searchMs,previewMs,demoAIMs});
    }
   }
   return rows;
  });
  return;
 }
 await measure('inventory',()=>p.evaluate(()=>({count:CL_R.length,categories:CX.reg.groups.length,scripts:[...document.scripts].filter(x=>/recipes/.test(x.src)).length})));
 for(const name of ['home','pricing','account','create/motion','create/director','create/2050','create/atlas','create/reference','dashboard','brand','playground','projects','ai','collections','favorites','prompts','checker','doctor','a11y','studio','learn','templates','animations','admin']){
   await go(name); report.routes[name]=await p.evaluate(()=>({hash:location.hash,title:document.title,head:[...document.querySelectorAll('h1')].filter(x=>x.getClientRects().length).map(x=>x.innerText),live:[...document.querySelectorAll('[aria-live]')].map(x=>x.textContent.trim()).filter(Boolean).slice(0,10),text:document.body.innerText.slice(0,4500)}));
 }
 for(const theme of ['light','dark','midnight']){
  await go('home'); await p.evaluate(t=>{localStorage.setItem('codely-theme',t)},theme);await p.reload({waitUntil:'domcontentloaded'}); await p.locator('.cx-hero').waitFor();
  for(const width of [320,360,390,768,1024,1440,1920]){
   await p.setViewportSize({width,height:width<600?844:900});await go('home');
   const row=await p.evaluate(()=>{const f=document.querySelector('#fab'), b=f.getBoundingClientRect(),s=f.querySelector('span');return {theme:document.documentElement.dataset.theme,fw:b.width,fh:b.height,labelVisible:s?getComputedStyle(s).display!=='none':f.innerText.trim().length>0,name:f.getAttribute('aria-label'),fg:getComputedStyle(f).color,bg:getComputedStyle(f).backgroundColor,primary:getComputedStyle(document.documentElement).getPropertyValue('--c-primary').trim(),eyebrowY:Math.round(document.querySelector('.cx-hero .cx-eyebrow')?.getBoundingClientRect().top??-1),headerY:document.querySelector('.top')?.getBoundingClientRect().top??null};});
   row.width=width;row.requestedTheme=theme;row.contrast=ratio(row.fg,row.bg);
   if(width<=390){await p.locator('#fab').focus();await p.keyboard.press('Enter');await p.locator('#chat.on').waitFor(); row.welcomeScroll=await p.evaluate(()=>{const e=document.querySelector('#chb');return e?e.scrollTop:null});await p.locator('#chat-close').click();row.focusReturned=await p.locator('#fab').evaluate(e=>e===document.activeElement);}
   await go('ai');row.aiIcon=await p.locator('.cx-mode svg').first().evaluate(e=>e.getBoundingClientRect().width);row.aiFormY=await p.locator('textarea:visible').first().evaluate(e=>Math.round(e.getBoundingClientRect().top));
   await go('dashboard');row.dashboardIcon=await p.locator('a.cx-card.hoverable svg').first().evaluate(e=>e.getBoundingClientRect().width);report.profiles.push(row);
  }
 }
 await p.setViewportSize({width:1440,height:900});
 await measure('search',async()=>{const rows=[];for(const q of ['button','navbar','testimonial carousel','pricing section for a SaaS website','modern contact form','appointment booking interface','qxzjv917mkw']){const start=Date.now();await go('components?q='+encodeURIComponent(q));rows.push({q,elapsedWith125msWait:Date.now()-start,count:await p.locator('[data-count]').textContent(),sort:await p.locator('#cx-sort').evaluate(e=>e.selectedOptions[0].text),top:await p.locator('[data-results] article h3').allTextContents().then(x=>x.slice(0,5))});}return rows;});
 await measure('sidebar',async()=>{await go('home');return p.evaluate(()=>[...document.querySelectorAll('aside a,.cx-side a')].map(e=>e.innerText.trim()).filter(Boolean));});
 }
 await measure('additionalUX',async()=>{await go('home');await p.locator('#q').fill('modern contact form');await p.locator('#q').press('Enter');await p.waitForURL(/#(?:components|search)/);const initial=await p.locator('#q').inputValue();await go('account');return {initial,afterAccount:await p.locator('#q').inputValue()};});
 await measure('detail',async()=>{await go('component/highlighted-pricing-card');await p.locator('#cx-c-accent').fill('#ff3366');await p.waitForTimeout(200);const copy=()=>p.getByRole('button',{name:'Copy',exact:true}).first().click();await copy();const htmlCopyColor=/ff3366/i.test(await p.evaluate(()=>navigator.clipboard.readText()));await p.getByRole('tab',{name:'style.css',exact:true}).click();await copy();const cssCopyColor=/ff3366/i.test(await p.evaluate(()=>navigator.clipboard.readText()));const preview=await p.locator('[data-stage] iframe').first().getAttribute('sandbox');const labels=await p.locator('label').allTextContents();await p.setViewportSize({width:390,height:844});const archive=path.join(data,'custom.zip');const [download]=await Promise.all([p.waitForEvent('download'),p.locator('[data-zip]').click()]);await download.saveAs(archive);
 const entries=execFileSync('unzip',['-Z1',archive],{encoding:'utf8'}).trim().split(/\r?\n/);const zip=entries.map(f=>({file:f,customized:/ff3366/i.test(execFileSync('unzip',['-p',archive,f],{encoding:'utf8'}))}));
 const previewTop=await p.locator('[data-stage] iframe').first().evaluate(e=>Math.round(e.getBoundingClientRect().top+scrollY));return {htmlCopyColor,cssCopyColor,preview,labels,previewTop,zip};});
 await measure('localAI',async()=>{await go('component/highlighted-pricing-card');await p.locator('#fab').click();await p.locator('#chin').fill('Make this pricing card use a blue accent and explain how to add it to WordPress');await p.locator('#ch-send').click();await p.locator('#chb .msg.b').waitFor();const chat=await p.locator('#chat').innerText();await p.locator('#chat-close').click();return chat;});
 await measure('offline',async()=>{await ctx.setOffline(true);await go('components');await p.waitForTimeout(1100);const offline=await p.evaluate(()=>({browserOffline:!navigator.onLine,banners:[...document.querySelectorAll('[role=status],[role=alert],[aria-live]')].filter(e=>e.getClientRects().length).map(e=>e.innerText).filter(Boolean)}));await ctx.setOffline(false);return offline;});
 await measure('legacyCSP',async()=>{await go('cat/buttons');const items=p.locator('.rprev iframe');const state=()=>items.evaluateAll(es=>es.slice(0,4).map(e=>({sandbox:e.getAttribute('sandbox'),hasSrcdoc:!!e.getAttribute('srcdoc'),csp:/Content-Security-Policy/.test(e.getAttribute('srcdoc')||''),y:e.getBoundingClientRect().top})));const before=await state();if(await items.count()){await items.first().scrollIntoViewIfNeeded();await p.waitForTimeout(700);}return {before,after:await state(),hash:await p.evaluate(()=>location.hash)};});
 await measure('adminWidths',async()=>{await ctx.clearCookies();await p.setViewportSize({width:1440,height:900});await login('admin');await go('admin');await p.locator('section[aria-labelledby=ad-h] .cx-auth-tablewrap').waitFor();const rows=[];for(const width of [320,360,390,768,1024,1440]) {await p.setViewportSize({width,height:900});rows.push(await p.evaluate(()=>({width:innerWidth,document:document.documentElement.scrollWidth,table:document.querySelector('section[aria-labelledby=ad-h] .cx-auth-tablewrap').scrollWidth,wrapper:document.querySelector('section[aria-labelledby=ad-h] .cx-auth-tablewrap').clientWidth})));}return rows;});
 } finally {await browser.close();}
})().catch(e=>{report.fatal=e.stack; process.exitCode=1;}).finally(async()=>{await new Promise(r=>server.close(r));fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');fs.rmSync(data,{recursive:true,force:true});});
