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
    const title=page.locator('[data-content="title"]');
    for(const [label, value] of [
      ['stored objective in public copy',privateNote],
      ['synthetic password assignment','password: QAOnlyNeverReal7420']
    ]){
      await title.fill(value); await title.blur();
      await page.click('[data-export]');
      check(await page.locator('[data-export-privacy]').isVisible() && await page.locator('[data-export-all],[data-agent-pack]').count()===0, label+' blocks offered export actions');
      await page.keyboard.press('Escape');
      check(await title.inputValue()===value,label+' guard preserves entered copy');
    }
    const unclassified='Private rehearsal notes for Synthetic North';
    await title.fill(unclassified); await title.blur();
    await page.click('[data-export]');
    const missedArchive=await download(()=>page.click('[data-export-all]'));
    let missedPublic=execFileSync('unzip',['-p',missedArchive,'index.html'],{encoding:'utf8'});
    note('arbitrary synthetic private note in public HTML '+missedPublic.includes(unclassified));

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
    const readme=compiled.read('README.md').toString();
    note('README server command '+JSON.stringify(readme.split('\n').filter(l=>/http.server|127.0.0.1/.test(l))));
    check(/http.server/.test(readme) && /private/i.test(readme),'README specifies static HTTP and private project files');
    check(['index.html','method/index.html','contact/index.html','assets/style.css','assets/script.js','design-tokens.json','blueprint.json','project.json'].every(n=>compiled.names.includes(n)),'ZIP contains declared pages, runtime, design and project files');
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
    let localErrors=[];
    exported.on('pageerror',e=>localErrors.push(e.message));
    exported.on('response',r=>{if(r.url().startsWith(web)&&r.status()>=400)localErrors.push(r.status()+': '+new URL(r.url()).pathname);});
    for(const width of [320,360,768,1440]){
      await exported.setViewportSize({width,height:900});
      for(const step of [
        {label:'Method',path:'/method/'},
        {label:'Pricing',path:'/',anchor:true},
        {label:'Join the beta',path:'/contact/'}
      ]){
        await exported.goto(web);
        check(await exported.getByRole('heading',{name:headline}).isVisible(),width+'px shows customized heading');
        const link=exported.getByRole('link',{name:step.label,exact:true}).first();
        if(!await link.isVisible()){check(false,width+'px offers visible '+step.label+' navigation');continue;}
        await link.focus();
        const focus=await link.evaluate(el=>{const s=getComputedStyle(el); const box=el.getBoundingClientRect();return {focused:document.activeElement===el,outline:s.outlineStyle,width:box.width,height:box.height};});
        check(focus.focused&&focus.outline!=='none',width+'px '+step.label+' keyboard focus visible');
        await link.press('Enter');
        await exported.waitForURL(url=>url.pathname===step.path&&(!step.anchor||Boolean(url.hash)));
        const anchor=new URL(exported.url()).hash.slice(1);
        if(step.anchor) check(await exported.evaluate(id=>!!document.getElementById(id),anchor),width+'px Pricing lands on a real section');
        const layout=await exported.evaluate(()=>({ viewport:document.documentElement.clientWidth,document:document.documentElement.scrollWidth,navWidth:document.querySelector('nav')?.scrollWidth}));
        check(layout.document<=layout.viewport,width+'px '+step.label+' fits document width '+JSON.stringify(layout));
        if(step.path==='/method/'){
          const cross=exported.getByRole('link',{name:'Pricing',exact:true});
          if(await cross.count()){
            await cross.first().click(); await exported.waitForURL(url=>url.pathname==='/'&&Boolean(url.hash));
            check(await exported.evaluate(()=>!!document.getElementById(location.hash.slice(1))),width+'px cross-page Pricing targets a real section');
          }
        }
        if(step.path==='/contact/'){
          check(await exported.locator('form input:enabled,form button:enabled').count()===0,'contact form remains display-only');
          const home=exported.getByRole('link',{name:'Home',exact:true}).first();
          if(await home.isVisible()){await home.press('Enter');await exported.waitForURL(web);check(true,width+'px Contact to Home works');}
          else check(false,width+'px offers visible Home from Contact');
        }
      }
    }
    check(localErrors.length===0,'exported HTTP page and asset error count '+JSON.stringify(localErrors));
    await exported.goto(web);
    const method=await exported.getByRole('link',{name:'Method',exact:true}).first().getAttribute('href');
    const file=pathToFileURL(path.join(webRoot,'index.html')).href;
    note('disk URL resolution '+new URL(method,file).pathname+' is outside extracted archive '+!fileURLToPath(new URL(method,file)).startsWith(webRoot+path.sep));
    try{
      await exported.goto(file);
      check(await exported.getByRole('heading',{name:headline}).isVisible(),'direct-file Home renders the customized heading');
      check(await exported.locator('link[rel=stylesheet]').evaluateAll(items=>items.some(item=>item.sheet!==null)),'direct-file Home loads its packaged stylesheet');
      const resolved = await exported.getByRole('link',{name:'Method',exact:true}).first().evaluate(link=>link.href);
      note('actual direct-file Method link resolves to '+resolved+' and is outside the extracted archive');
      check(!fileURLToPath(resolved).startsWith(webRoot+path.sep),'direct-file nested navigation remains unsupported');
    }catch(error){
      if(!error.message.includes('ERR_BLOCKED_BY_ADMINISTRATOR'))throw error;
      note('direct-file execution NOT TESTED: managed Chromium policy blocked navigation');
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
