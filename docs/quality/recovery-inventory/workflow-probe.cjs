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
 await measure('canonicalRoutes',async()=>{
  const rows=[];
  for(const id of ['as-featured-in-strip','sound-on-vsl-banner','or-text-divider']){
   const route=async slug=>{await go('component/'+slug);return {heading:await p.locator('main h1').first().textContent().catch(()=>null),preview:await p.locator('[data-stage] iframe').count()};};
   rows.push({id,canonical:await route(id),legacy:await route('-'+id)});
  }return rows;
 });
 if(process.env.CODELY_QA_ROUTES_ONLY)return;
 await measure('creator',async()=>{
  const project='Independent Northstar sample', objective='Measure ten event registrations';
  await go('create');await p.getByRole('button',{name:'Use this kit',exact:true}).first().click();
  await p.locator('#cr-project-name').fill(project);
  await p.locator('#cr-business').fill('Synthetic Northstar');
  await p.locator('#cr-objective').fill(objective);
  await p.getByText('Open editable preview',{exact:true}).click();
  await p.locator('[data-persistence-status]').waitFor();
  const createdHash=await p.evaluate(()=>location.hash);
  const persistence=(await p.locator('[data-persistence-status]').innerText()).trim();
  const professional=p.getByRole('button',{name:'Professional',exact:true});
  if(await professional.count())await professional.first().click();
  const recoveredBanner=await p.getByText('Unsaved work recovered from this browser',{exact:false}).first().isVisible();
  const archive=path.join(data,'site.zip');
  await p.getByRole('button',{name:'Export',exact:true}).first().click();
  const [download]=await Promise.all([p.waitForEvent('download'),p.getByText('Download compiled package',{exact:false}).first().click()]);
  await download.saveAs(archive);
  const members=execFileSync('unzip',['-Z1',archive],{encoding:'utf8'}).trim().split(/\r?\n/);
  const home=members.find(x=>x==='index.html')||members.find(x=>x.endsWith('/index.html'));
  const index=execFileSync('unzip',['-p',archive,home],{encoding:'utf8'});
  await go('projects');const projectsListed=await p.getByText(project,{exact:true}).count();
  await go('dashboard');const dashboardListed=await p.getByText(project,{exact:true}).count();
  await go(createdHash.slice(1));await p.locator('[data-persistence-status]').waitFor();
  const reopen=await p.locator('[data-persistence-status]').innerText();
  const standalone=await new Promise(resolve=>{
   const http=require('node:http');
   const local=http.createServer((req,res)=>{
    const requested=decodeURIComponent(new URL(req.url,'http://localhost').pathname.slice(1))||home;
    const prefix=home.slice(0,-'index.html'.length);
    const file=members.includes(requested)?requested:prefix+requested;
    if(!members.includes(file)||file.endsWith('/')){res.writeHead(404).end();return;}
    const types={'.html':'text/html','.js':'text/javascript','.css':'text/css'};
    res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');
    res.end(execFileSync('unzip',['-p',archive,file]));
   });
   local.listen(0,'127.0.0.1',async()=>{const endpoint='http://127.0.0.1:'+local.address().port;const independent=await browser.newContext();
    try{const own=await independent.newPage();await independent.route('**/*',r=>r.request().url().startsWith(endpoint)?r.continue():r.abort());const response=await own.goto(endpoint,{waitUntil:'domcontentloaded'});resolve({url:endpoint,status:response.status(),heading:await own.locator('h1').first().textContent(),objectiveRendered:(await own.locator('body').innerText()).includes(objective)});}
    catch(error){resolve({error:error.message.split('\n')[0]});}finally{await independent.close();local.close();}
   });
  });
  return {project,persistence,createdHash,reopen,recoveredBanner,projectsListed,dashboardListed,download:download.suggestedFilename(),members,readme:members.filter(x=>/readme/i.test(x)),objectiveInHome:index.includes(objective),standalone};
 });
 await measure('wordpress',async()=>{await go('component/highlighted-pricing-card');await p.locator('#fab').click();await p.locator('#chin').fill('How do I put this pricing card on my WordPress site?');await p.locator('#ch-send').click();return p.locator('#chb .msg.b').first().innerText();});
 } finally {await browser.close();}
})().catch(e=>{report.fatal=e.stack; process.exitCode=1;}).finally(async()=>{await new Promise(r=>server.close(r));fs.writeFileSync(out,JSON.stringify(report,null,2)+'\n');fs.rmSync(data,{recursive:true,force:true});});
