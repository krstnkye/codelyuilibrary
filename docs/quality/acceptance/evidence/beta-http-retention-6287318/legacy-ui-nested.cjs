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

    const marker='QA_LEGACY_PLANNING_6287';
    const nestedNote='Call the fictional review panel privately before launch.';
    const old=OldCreator.createFromKit('signal-saas',{name:'Synthetic legacy project',businessName:'QA Fiction',objective:marker});
    const home=old.pages[0].blocks.find(b=>JSON.stringify(b.content).includes(marker));
    if(!home)throw Error('legacy generator did not reproduce historical materialization');
    const nested=old.pages.find(p=>p.slug.startsWith('/method')).blocks.find(b=>b.content?.title);
    nested.content.body=marker;
    const cases=[
      {id:'matched',project:structuredClone(old),blocked:true},
      {id:'changed',project:structuredClone(old),blocked:false},
      {id:'note',project:Creator.createFromKit('signal-saas',{name:'Synthetic current project',businessName:'QA Fiction',objective:'New metadata only marker'}),blocked:false},
      {id:'credential',project:Creator.createFromKit('signal-saas',{name:'Synthetic credential case',businessName:'QA Fiction',objective:'Keep in metadata'}),blocked:true}
    ];
    cases[1].project.settings.creator.objective='Updated plan kept in private metadata';
    for(const entry of cases.slice(2)){
      const block=entry.project.pages.find(p=>p.slug.startsWith('/method')).blocks.find(b=>b.content?.title);
      block.content.body=entry.id==='note'?nestedNote:'password: SYNTHETIC_DEMO_ONLY_6287';
    }
    const records=cases.map(c=>({id:'qa-'+c.id,project:c.project,revisions:[],createdAt:'2030-01-01T00:00:00Z',updatedAt:'2030-01-01T00:00:00Z'}));
    await page.evaluate(records=>CX.store.setting('creativeProjects',records),records);
    const snapshot=await page.evaluate(()=>JSON.stringify(CX.store.setting('creativeProjects')));
    for(const sample of cases){
      await page.goto(app+'#creator/qa-'+sample.id);
      await page.locator('[data-creative-editor]').waitFor();
      await page.click('[data-export]');
      if(sample.blocked){
        const review=await page.locator('[role=dialog]').last().innerText();
        check(await page.locator('[data-export-privacy]').isVisible() && await page.locator('[data-export-all],[data-agent-pack]').count()===0,sample.id+' refuses UI download');
        check(review.includes('method/index.html'),sample.id+' identifies nested HTML in UI warning');
        if(sample.id==='matched')check(/appears in index\.html, method\/index\.html/.test(review), 'matched objective warning identifies both public pages');
        await page.keyboard.press('Escape');
      } else {
        const archive=await download(()=>page.click('[data-export-all]'));
        const entries=inspect(archive,sample.id+' actual UI archive');
        const publicFiles=entries.names.filter(f=>/\.(html|css|js)$/.test(f));
        const leaked=publicFiles.filter(f=>entries.read(f).includes(sample.id==='changed'?marker:nestedNote));
        note(sample.id+' sensitive marker appears in '+JSON.stringify(leaked));
        check(sample.id==='changed'?leaked.includes('index.html')&&leaked.includes('method/index.html'):leaked.length===1&&leaked[0]==='method/index.html',sample.id+' reproduces the documented scanner limitation');
        check(JSON.parse(entries.read('project.json')).settings.creator.objective===sample.project.settings.creator.objective,sample.id+' preserves current private metadata');
        if(await page.locator('[data-export-all]').isVisible())await page.keyboard.press('Escape');
      }
      check(await page.evaluate(()=>JSON.stringify(CX.store.setting('creativeProjects')))===snapshot,sample.id+' export review leaves saved originals intact');
    }
    console.log('Summary failures '+fails);
  }finally{
    if(browser)await browser.close();
    await close(server);await close(standalone);
    fs.rmSync(scratch,{recursive:true,force:true});
  }
  process.exitCode=fails?1:0;
})().catch(error=>{console.error(error);process.exitCode=1;});
