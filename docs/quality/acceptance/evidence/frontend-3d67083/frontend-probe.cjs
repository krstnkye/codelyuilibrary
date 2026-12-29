'use strict';
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const http=require('node:http');
const {execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
const {pathToFileURL,fileURLToPath}=require('node:url');
const root=process.cwd();
const legacyRoot=process.argv.splice(2,1)[0];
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
    await page.goto(app+'#remix/neon-glow-button');
    note('route after sign-in '+new URL(page.url()).hash);
    try {
      await page.locator('#pg-copy').waitFor({timeout:5000});
      note('cold Remix opens');
    } catch {
      note('cold Remix diagnostic '+JSON.stringify(await page.locator('#app').textContent()).slice(0,300));
      await page.goto(app+'#playground/neon-glow-button');
      await page.locator('.cx-hl').first().waitFor();
      await page.goto(app+'#remix/neon-glow-button');
    }
    try {
    await page.locator('#pg-copy').waitFor();
    await page.click('#app [data-tab="code"]');
    await page.fill('#pg-html','<button>Independent remix marker</button>');
    await page.click('#pg-apply');
    const preview=page.locator('#pg-iframe');
    await preview.contentFrame().getByRole('button',{name:'Independent remix marker'}).waitFor();
    check(await preview.getAttribute('sandbox')==='allow-scripts','Remix deep link editable preview has opaque sandbox');
    const policy=await preview.contentFrame().locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    check(["default-src 'none'","connect-src 'none'","form-action 'none'","base-uri 'none'"].every(v=>policy.includes(v)),'loaded Remix preview retains shared restrictive CSP');
    await page.click('#pg-copy');
    await page.waitForFunction(async()=> (await navigator.clipboard.readText()).includes('Independent remix marker'));
    check((await page.evaluate(()=>navigator.clipboard.readText())).includes('Independent remix marker'),'copied Remix matches edited preview');
    await page.goto(app+'#remix/nonexistent-qa-recipe');
    await page.getByText('That component could not be found.').waitFor();
    check(await page.locator('#pg-copy').count()===0,'invalid Remix route clears prior editor');

    } catch(error){check(false,'Remix probe could not finish: '+error.message.split('\n')[0]);}
    await page.goto(app+'#create');
    await page.click('[data-creative-kit="signal-saas"] [data-choose-kit]');
    await page.fill('#cr-project-name',name);await page.fill('#cr-business','Synthetic North');await page.fill('#cr-objective',privateNote);
    await page.click('[data-create-project]');await page.locator('[data-creative-editor]').waitFor();
    const creatorURL=page.url();
    await page.fill('[data-content="title"]',headline);
    await page.locator('[data-content="title"]').blur();
    await page.click('[data-creator-save]');
    await page.reload();await page.locator('[data-creative-editor]').waitFor();
    check(await page.inputValue('[data-content="title"]')===headline,'synthetic project reopens with edited public heading');
    await page.click('[data-export]');
    const archive=await download(()=>page.click('[data-export-all]'));
    const compiled=inspect(archive,'UI Creator');
    check(compiled.names.filter(n=>n.endsWith('.html')).length===3,'Creator download retains three declared HTML pages');
    check(compiled.names.filter(n=>n.endsWith('.html')).every(n=>!compiled.read(n).includes(privateNote)),'current UI download keeps planning text out of every public HTML page');
    const config=JSON.parse(compiled.read('project.json'));
    check(config.name===name && config.settings.creator.objective===privateNote && compiled.read('index.html').includes(headline),'archive retains intended project name, private metadata and edited public heading');
    check(/http.server/.test(compiled.read('README.md').toString()),'compiled README includes local serving instructions');
    await page.keyboard.press('Escape');
    if(await page.locator('#app [data-export]').count()){
      await page.click('[data-export]');
      if(await page.locator('[data-agent-pack]').count()){
        await page.click('[data-agent-pack]');
        await page.locator('[data-pack-download]').waitFor();
        const uiPack=await download(()=>page.click('[data-pack-download]'));
        const entries=inspect(uiPack,'UI Agent Pack');
        check(entries.names.includes('PROJECT_SETUP.md')&&entries.names.includes('agent-pack.json'),'UI Agent Pack contains setup and manifest');
        await page.keyboard.press('Escape');
      }else note('Agent Pack endpoint/UI absent on this beta baseline; pack builder exercised independently');
    }
    const pack=Pack.build(config,Creator.registry(),{when:new Date('2030-01-01T00:00:00Z')});
    const packPath=path.join(scratch,'agent.zip');fs.writeFileSync(packPath,pack.zip);
    const packFiles=inspect(packPath,'Agent Pack builder');
    const manifest=JSON.parse(packFiles.read('agent-pack.json'));
    check(manifest.framework==='html' && manifest.fullStack===false && manifest.files.length===packFiles.names.length-1 &&
      manifest.files.every(f=>sha(packFiles.read(f.path))===f.sha256 && packFiles.read(f.path).length===f.bytes),'pack manifest matches every payload entry with hash and size');
    check(/http.server/.test(packFiles.read('PROJECT_SETUP.md').toString()) && !packFiles.read('index.html').includes(privateNote),'pack keeps setup separate and planning out of public HTML');
    const old=OldCreator.createFromKit('signal-saas',{name:'Existing synthetic fixture',businessName:'Synthetic Old',objective:legacyNote});
    const oldFiles=Compiler.compile(Creator.compilerProject(old),Creator.registry()).files;
    const exposed=oldFiles.filter(f=>f.path.endsWith('.html')&&f.content.includes(legacyNote)).map(f=>f.path);
    note('legacy objective already materialized in saved public copy; re-export HTML carrying marker '+JSON.stringify(exposed));
    check(oldFiles.filter(f=>f.path==='README.md').length===1 && JSON.parse(oldFiles.find(f=>f.path==='project.json').content).settings.creator.objective===legacyNote,'existing beta-era project retains metadata and gains one README');

    for(const item of compiled.names){
      const target=path.resolve(webRoot,item);
      if(!target.startsWith(webRoot+path.sep))throw Error('unexpected path');
      fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,compiled.read(item));
    }
    const exported=await context.newPage();
    await exported.goto(web);
    check(await exported.getByRole('heading',{name:headline}).isVisible(),'actual UI download renders edited heading over HTTP');
    const links=await exported.locator('a[href]').evaluateAll(a=>a.map(el=>el.getAttribute('href')));
    note('UI homepage link targets '+JSON.stringify([...new Set(links)]));
    const declared=JSON.parse(compiled.read('blueprint.json')).pages;
    const route=declared.find(p=>p.slug!=='/');
    const target=route.slug.endsWith('/')?route.slug:route.slug+'/';
    check((await exported.goto(web.replace(/\/$/,'')+target)).status()===200,'nested exported page serves by its explicit HTTP route');
    note('homepage link to nested declared route '+links.includes(target));
    try{
      await exported.goto(pathToFileURL(path.join(webRoot,'index.html')).href);
      note('file entry loaded; no multipage support inferred');
    }catch(error){
      if(!error.message.includes('ERR_BLOCKED_BY_ADMINISTRATOR'))throw error;
      note('direct file browser verification BLOCKED by managed Chromium policy');
    }
    check(postCount===0,'no external or local form submission was made by export inspection');
    await page.goto(creatorURL);
    console.log('Summary failures '+fails);
  }finally{
    if(browser)await browser.close();
    await close(server);await close(standalone);
    fs.rmSync(scratch,{recursive:true,force:true});
  }
  process.exitCode=fails?1:0;
})().catch(error=>{console.error(error);process.exitCode=1;});
