'use strict';
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const http=require('node:http');
const {execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const {pathToFileURL,fileURLToPath}=require('node:url');
const root=process.cwd();
const [expected, legacyRoot]=process.argv.splice(2,2);
if(execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim()!==expected) throw Error('unexpected revision');
const {chromium}=require(root+'/node_modules/playwright');
const scratch=fs.mkdtempSync(path.join(os.tmpdir(),'codely-frontend-qa-'));
process.env.CODELY_DATA_DIR=path.join(scratch,'data');
process.env.CODELY_DATA_ENVIRONMENT='synthetic';
process.env.CODELY_AI_PROVIDER='none';
process.env.CODELY_BETA='0';
const {server,auth}=require(root+'/serve.js');
const {createAccount}=require(root+'/server/auth.js');
const Creator=require(root+'/core/creator.js');
const Compiler=require(root+'/core/project-compiler.js');
const Pack=require(root+'/server/agent-pack.js');
const Zip=require(root+'/core/zip.js');
const OldCreator=require(legacyRoot+'/core/creator.js');
const privateNote='SYNTHETIC_PLANNING_ONLY_7931';
const legacyNote='SYNTHETIC_LEGACY_PUBLIC_7932';
const headline='Independent fixture heading';
const name='Independent synthetic project';
const avatarEmail='frontend@example.test';
const password='correct horse battery staple';
const sha=buf=>createHash('sha256').update(buf).digest('hex');
let fails=0;
function check(ok,text){console.log((ok?'PASS ':'FAIL ')+text);if(!ok)fails++;}
function note(text){console.log('OBS '+text);}
function inspect(zip,label){
  const names=execFileSync('unzip',['-Z1',zip],{encoding:'utf8'}).trim().split('\n');
  execFileSync('unzip',['-tq',zip]);
  check(new Set(names.map(n=>n.toLowerCase())).size===names.length,label+' ZIP CRCs and unique entries');
  check(names.filter(n=>n==='README.md').length===1,label+' has exactly one root README');
  const read=(name)=>execFileSync('unzip',['-p',zip,name]);
  note(label+' archive '+sha(fs.readFileSync(zip))+' entries '+names.join(','));
  return {names,read};
}
const listen=s=>new Promise(resolve=>s.listen(0,'127.0.0.1',resolve));
const close=s=>s.listening?new Promise(resolve=>s.close(resolve)):Promise.resolve();
(async()=>{
  const webRoot=path.join(scratch,'web');fs.mkdirSync(webRoot);
  let postCount=0;
  const standalone=http.createServer((req,res)=>{
    if(req.method==='POST')postCount++;
    const route=new URL(req.url,'http://localhost').pathname;
    const filename=path.resolve(webRoot,'.'+route+(route.endsWith('/')?'index.html':''));
    if(!filename.startsWith(webRoot+path.sep)||!fs.existsSync(filename)||!fs.statSync(filename).isFile()){res.writeHead(404).end();return;}
    const mime={'.html':'text/html','.css':'text/css','.js':'application/javascript'};
    res.writeHead(200,{'content-type':mime[path.extname(filename)]||'application/octet-stream'});
    fs.createReadStream(filename).pipe(res);
  });
  let browser;
  try{
    await createAccount(auth.store,avatarEmail,password,'user');
    await listen(server);await listen(standalone);
    const app='http://127.0.0.1:'+server.address().port+'/';
    const web='http://127.0.0.1:'+standalone.address().port+'/';
    browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
    const context=await browser.newContext({acceptDownloads:true,viewport:{width:1200,height:850},reducedMotion:'reduce'});
    await context.grantPermissions(['clipboard-read','clipboard-write'],{origin:app});
    await context.route('**/*',route=>{
      const url=route.request().url();
      return url.startsWith(app)||url.startsWith(web)||/^(file|about|data|blob):/.test(url)?route.continue():route.abort();
    });
    await context.addInitScript(()=>{if(window===top)localStorage.setItem('codely-intro-seen','true');});
    const page=await context.newPage();page.setDefaultTimeout(16000);
    page.on('pageerror',e=>note('application browser error '+e.message));
    const download=async click=>{const result=await Promise.all([page.waitForEvent('download'),click()]);return result[0].path();};
    await page.goto(app+'#home');
    await page.fill('#au-email',avatarEmail);await page.fill('#au-pass',password);await page.click('button[type=submit]');
    await page.waitForURL(/#home$/);
    await page.locator('#cx-acct').filter({hasNotText:'Sign in'}).waitFor();
    await page.waitForFunction(()=>window.CX?.auth?.user && window.CX?.reg && window.CL_LAB);
    const shell=await page.request.get(app+'platform/shell.js');
    if (!shell.ok() || sha(await shell.body())!==sha(fs.readFileSync(root+'/platform/shell.js'))) throw Error('served runtime does not match candidate checkout');
    await page.goto(app+'#component/neon-glow-button');
    const color=page.locator('input[data-k="accent"]');
    await color.fill('#e2318f');
    const stage=page.locator('[data-stage] iframe').first();
    const preview=stage.contentFrame().locator('.cl-glow');
    await preview.waitFor();
    const rgb='rgb(226, 49, 143)';
    await page.waitForFunction(async()=>!!document.querySelector('[data-stage] iframe'));
    await preview.evaluate(el=>new Promise((resolve,reject)=>{
      let attempts=0;
      function sample(){
        if(getComputedStyle(el).backgroundColor==='rgb(226, 49, 143)')resolve();
        else if(attempts++<90)requestAnimationFrame(sample);
        else reject(Error('preview color mismatch'));
      }
      sample();
    }));
    check(await preview.evaluate(el=>getComputedStyle(el).backgroundColor)===rgb,'Neon Glow customized preview color');
    const tabs=page.getByRole('tablist',{name:'Code format'}).getByRole('tab');
    await tabs.first().focus();
    await tabs.first().press('ArrowRight');
    check(await tabs.nth(1).getAttribute('aria-selected')==='true' && await tabs.nth(1).evaluate(el=>document.activeElement===el),'code tab keyboard selection moves focus');
    await tabs.first().click();
    const all=page.locator('[data-copyall]');
    if(await all.count())await all.click();
    else {
      await page.getByRole('tablist',{name:'Files'}).getByRole('tab',{name:'style.css'}).click();
      await page.locator('.cx-code [data-cp]').click();
    }
    await page.waitForFunction(async ()=>(await navigator.clipboard.readText()).toLowerCase().includes('#e2318f'));
    check(true,'HTML/CSS clipboard contains customized accent');
    const z=await download(()=>page.locator('[data-zip]').click());
    const names=execFileSync('unzip',['-Z1',z],{encoding:'utf8'}).trim().split('\n');
    execFileSync('unzip',['-tq',z]);
    check(new Set(names.map(n=>n.toLowerCase())).size===names.length && names.filter(n=>n.endsWith('/README.md')).length===1,'component ZIP CRCs, unique files and one README');
    const read=n=>execFileSync('unzip',['-p',z,n]);
    const css=names.find(n=>n.includes('/html/')&&n.endsWith('/style.css'));
    check(Boolean(css)&&read(css).toString().toLowerCase().includes('#e2318f'),'component ZIP HTML/CSS preserves customized accent');
    for(const n of names){
      const target=path.resolve(webRoot,n);
      if(!target.startsWith(webRoot+path.sep))throw Error('unexpected ZIP path');
      fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,read(n));
    }
    note('component ZIP SHA256 '+sha(fs.readFileSync(z))+' files '+JSON.stringify(names));
    const entry=names.find(n=>n.endsWith('/html/preview.html')) || names.find(n=>n.includes('/html/')&&n.endsWith('.html'));
    const exported=await context.newPage({viewport:{width:360,height:780}});
    const rendered=await exported.goto(web+entry);
    const button=exported.locator('.cl-glow');
    check(rendered.ok() && await button.isVisible() && await button.evaluate(el=>getComputedStyle(el).backgroundColor)===rgb,'downloaded component over HTTP retains visible customization at 360px');
    note('component direct-file best effort recorded in site probe environment policy');
    console.log('Summary failures '+fails);
  }finally{
    if(browser)await browser.close();
    await close(server);await close(standalone);
    fs.rmSync(scratch,{recursive:true,force:true});
  }
  process.exitCode=fails?1:0;
})().catch(error=>{console.error(error);process.exitCode=1;});
