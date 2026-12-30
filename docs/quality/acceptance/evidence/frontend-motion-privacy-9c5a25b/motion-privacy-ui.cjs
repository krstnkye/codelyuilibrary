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


    const marker='Internal atlas & "QA" planning / 9641';
    const spaced='Internal   atlas\t&\n"QA"   planning / 9641';
    const nestedSpace='Internal\u00a0atlas\n&   "QA" planning / 9641';
    const nestedNote='Privately confirm the fictional review plan before launch.';
    const old=OldCreator.createFromKit('signal-saas',{name:'Synthetic legacy project',businessName:'QA Fiction',objective:marker});
    const pageBlock=(project,page)=>project.pages.find(p=>page==='home'?p.slug==='/':p.slug.startsWith('/method')).blocks.find(b=>b.content?.title);
    const original=old.pages[0].blocks.find(b=>Object.values(b.content).some(v=>typeof v==='string'&&v.includes(marker)));
    if(!original)throw Error('legacy generator did not restore the originally persisted objective');
    original.content.body=spaced;
    pageBlock(old,'method').content.body=nestedSpace;
    const newProject=(objective)=>Creator.createFromKit('signal-saas',{name:'Synthetic project',businessName:'QA Fiction',objective});
    const variation=structuredClone(old);
    const changed=structuredClone(old);
    changed.settings.creator.objective='Replacement planning metadata 9642';
    const caseChange=newProject(marker);
    pageBlock(caseChange,'method').content.body=marker.toUpperCase();
    const noteProject=newProject('Planning metadata not present in public copy');
    pageBlock(noteProject,'method').content.body=nestedNote;
    const passwordProject=newProject('Planning metadata not present in public copy');
    pageBlock(passwordProject,'method').content.body='password: SYNTHETIC_DEMO_ONLY_9643';
    const exact=structuredClone(old);
    pageBlock(exact,'method').content.body=marker;
    const actions=[
      {id:'whitespace',project:variation,blocked:true,files:['index.html','method/index.html']},
      {id:'exact',project:exact,blocked:true,files:['method/index.html']},
      {id:'changed',project:changed,contains:'9641',exposed:['index.html','method/index.html']},
      {id:'capitalization',project:caseChange,contains:'9641',exposed:['method/index.html']},
      {id:'arbitrary',project:noteProject,contains:nestedNote,exposed:['method/index.html']},
      {id:'credential',project:passwordProject,blocked:true,files:['method/index.html']},
      {id:'benign-home',project:newProject('Home'),blocked:true,files:['method/index.html','contact/index.html']},
      {id:'metadata-only',project:newProject('SYNTHETIC_METADATA_ONLY_9644'),contains:'SYNTHETIC_METADATA_ONLY_9644',exposed:[]}
    ];
    console.log('OBS browser '+browser.version());
    const records=actions.map(c=>({id:'qa-'+c.id,project:c.project,revisions:[],createdAt:'2030-01-01T00:00:00Z',updatedAt:'2030-01-01T00:00:00Z'}));
    await page.evaluate(records=>CX.store.setting('creativeProjects',records),records);
    const snapshot=await page.evaluate(()=>JSON.stringify(CX.store.setting('creativeProjects')));
    for(const sample of actions){
      await page.goto(app+'#creator/qa-'+sample.id);
      await page.locator('[data-creative-editor]').waitFor();
      await page.click('[data-export]');
      if(sample.blocked){
        const review=await page.locator('[role=dialog]').last().innerText();
        check(await page.locator('[data-export-privacy]').isVisible() && await page.locator('[data-export-all],[data-agent-pack]').count()===0,sample.id+' refuses both UI download paths');
        const warning=review.split('appears in ')[1]?.split('. Edit')[0]||'';
        check(sample.files.every(f=>warning.includes(f)),sample.id+' identifies expected public filenames in the warning');
        if(sample.id==='benign-home')note('ordinary Home label blocks an otherwise public-safe fixture');
        await page.keyboard.press('Escape');
      } else {
        const archive=await download(()=>page.click('[data-export-all]'));
        const entries=inspect(archive,sample.id+' actual UI archive');
        const publicFiles=entries.names.filter(f=>/\.(html|css|js)$/i.test(f));
        const observed=publicFiles.filter(f=>entries.read(f).includes(sample.contains));
        note(sample.id+' public marker locations '+JSON.stringify(observed));
        check(JSON.stringify(observed)===JSON.stringify(sample.exposed),sample.id+' has expected public-content observation');
        check(JSON.parse(entries.read('project.json')).settings.creator.objective===sample.project.settings.creator.objective,sample.id+' preserves current private metadata');
        if(await page.locator('[data-export-all]').isVisible())await page.keyboard.press('Escape');
      }
      check(await page.evaluate(()=>JSON.stringify(CX.store.setting('creativeProjects')))===snapshot,sample.id+' leaves saved originals intact');
    }
    console.log('Summary failures '+fails);
  }finally{
    if(browser)await browser.close();
    await close(server);await close(standalone);
    fs.rmSync(scratch,{recursive:true,force:true});
  }
  process.exitCode=fails?1:0;
})().catch(error=>{console.error(error);process.exitCode=1;});
