/* End-to-end browser test. Needs Playwright and a Chromium/Chrome install:
     npm install && npx playwright install chromium
     npm run e2e
   Set CHROME_PATH to use an installed Chrome instead. Starts its own server on a free port. */
'use strict';
let chromium;
try { chromium = require('playwright').chromium; } catch (e) { console.error('Playwright is not installed. Run: npm install && npx playwright install chromium'); process.exit(1); }
const path = require('path');
delete process.env.ANTHROPIC_API_KEY;
/* The app is only served to signed-in members: use a throwaway account store with one member. */
const fs = require('fs'), os = require('os'), http = require('http');
const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'codely-e2e-'));
const reviewDir = process.env.CODELY_CAPTURE_REVIEW ? path.join(__dirname, '..', '.impeccable', 'review') : null;
if (reviewDir) fs.mkdirSync(reviewDir, { recursive: true });
process.env.CODELY_DATA_DIR = dataDir;
const { server } = require(path.join(__dirname, '..', 'serve.js'));
const { createStore, createAccount } = require(path.join(__dirname, '..', 'server', 'auth.js'));
const EngineExample = require(path.join(__dirname, '..', 'examples', 'platform-engine-example.js'));
const ProjectCompiler = require(path.join(__dirname, '..', 'core', 'project-compiler.js'));
(async()=>{
  await new Promise(r=>server.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+server.address().port+'/';
  const b=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{});
  const p=await b.newPage({viewport:{width:1366,height:900}});
  const errs=[];
  p.on('pageerror',e=>{ if(!/nope is not defined/.test(e.message)) errs.push('PAGEERR '+e.message); });
  p.on('console',m=>{const location=m.location().url||'',expectedRevisionConflict=/\/api\/projects\/[0-9a-f-]+\/save$/i.test(location)&&/status of 409/.test(m.text());if(m.type()==='error'&&!expectedRevisionConflict&&!/status of 503|a\.png/.test(m.text())) errs.push('CONSOLE '+m.text()+(location?' ['+location+']':'')); });
  await p.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
  let failed=0;
  const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)failed++;};
  const accountStore=createStore(path.join(dataDir,'accounts.json'));
  await createAccount(accountStore,'e2e@example.com','correct horse battery staple','user');
  await createAccount(accountStore,'admin-e2e@example.com','correct horse battery staple','admin','E2E Admin');
  for(let i=1;i<=21;i++)await createAccount(accountStore,'paged-'+String(i).padStart(2,'0')+'@example.com','correct horse battery staple','user','Paged Member '+String(i).padStart(2,'0'));
  await p.goto(base+'#components');await p.waitForTimeout(600);
  ok(await p.isVisible('text=Welcome') && !(await p.locator('script[src="recipes-1.js"]').count()),'signed out: only the sign-in page');
  await p.evaluate(()=>localStorage.setItem('codely-sb-collapsed','0'));
  await p.fill('#au-email','e2e@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');
  await p.waitForURL(/#home$/,{timeout:15000});await p.locator('#cx-acct').filter({hasNotText:'Sign in'}).waitFor({timeout:15000});await p.waitForTimeout(100);
  ok(await p.locator('script[src="recipes-1.js"]').count()===1,'signed in: the app loads');
  ok(new URL(p.url()).hash==='#home','successful member login opens the homepage');
  ok(await p.evaluate(()=>document.documentElement.classList.contains('sb-collapsed')&&!document.querySelector('#sb').classList.contains('on')&&parseFloat(getComputedStyle(document.querySelector('.main')).marginLeft)===0),'successful login closes the sidebar and gives the homepage the full viewport width');
  const homeLayout=await p.evaluate(()=>{const top=document.querySelector('.top').getBoundingClientRect(),eyebrow=document.querySelector('.cx-hero .cx-eyebrow').getBoundingClientRect();return{top:top.top,headerBottom:top.bottom,eyebrow:eyebrow.top,gap:eyebrow.top-top.bottom,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth}});
  ok(homeLayout.top===0&&homeLayout.gap<=110&&homeLayout.overflow===0,'homepage topbar and first fold use the viewport without excess space '+JSON.stringify(homeLayout));
  await p.click('#burger');ok(await p.evaluate(()=>!document.documentElement.classList.contains('sb-collapsed')&&document.querySelector('#burger').getAttribute('aria-expanded')==='true'),'hamburger opens the sidebar with an accurate expanded state');
  await p.click('#burger');ok(await p.evaluate(()=>document.documentElement.classList.contains('sb-collapsed')&&document.querySelector('#burger').getAttribute('aria-expanded')==='false'),'hamburger closes the sidebar with an accurate expanded state');
  // Command results keep an active descendant only while that option exists.
  await p.setViewportSize({width:390,height:844});await p.locator('#burger').focus();await p.keyboard.press('Control+K');
  const commandInput=p.getByRole('combobox'),commandStatus=p.locator('#cx-pal-status');
  await p.fill('.cx-palette input','no-such-command-zzzz');await p.waitForTimeout(120);
  ok(await commandInput.getAttribute('aria-activedescendant')===null&&/No command results/.test(await commandStatus.textContent()),'empty command results clear stale active-option references and announce the state');
  await p.keyboard.press('ArrowDown');
  ok(await commandInput.getAttribute('aria-activedescendant')===null,'command-menu arrows cannot reference a missing option');
  await p.fill('.cx-palette input','pricing');await p.waitForTimeout(120);
  const commandActive=await commandInput.getAttribute('aria-activedescendant');
  ok(!!commandActive&&await p.locator('#'+commandActive+'[role="option"][aria-selected="true"]').count()===1,'updated command results expose a valid active option');
  await p.keyboard.press('Escape');
  ok(await p.locator('.cx-palette').count()===0&&await p.locator('#burger').evaluate(el=>document.activeElement===el),'Escape closes the mobile command menu and restores its opener');
  await p.setViewportSize({width:1366,height:900});
  // Account menus retain a high-contrast focus ring and restore their trigger in every theme.
  for(const theme of ['dark','midnight','light']){
    await p.evaluate(t=>document.documentElement.setAttribute('data-theme',t),theme);await p.click('#cx-acct');
    const accountItem=p.locator('.cx-menu [role="menuitem"]').first();
    const focusContrast=await accountItem.evaluate(el=>{const parse=v=>(v.match(/[\d.]+/g)||[]).slice(0,3).map(Number),lum=rgb=>{const c=rgb.map(v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]},s=getComputedStyle(el),bg=getComputedStyle(el.closest('.cx-menu'));const a=lum(parse(s.outlineColor)),b=lum(parse(bg.backgroundColor));return{ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05),width:parseFloat(s.outlineWidth)}});
    ok(focusContrast.width>=3&&focusContrast.ratio>=3,'account-menu focus is clearly visible in '+theme+' theme '+JSON.stringify(focusContrast));
    await p.keyboard.press('Escape');ok(await p.locator('#cx-acct').evaluate(el=>document.activeElement===el),'account-menu Escape restores its trigger in '+theme+' theme');
  }
  await p.evaluate(()=>document.documentElement.setAttribute('data-theme','dark'));
  await p.context().grantPermissions(['clipboard-read','clipboard-write'],{origin:new URL(base).origin});
  await p.goto(base+'#account');await p.waitForTimeout(500);
  ok(await p.locator('input[type="email"]:visible').count()===0&&await p.isVisible('text=Your sign-in email cannot be changed.'),'account email is read-only');
  await p.fill('#ac-name','E2E Profile');await p.click('[data-name-form] button[type="submit"]');await p.waitForSelector('text=Your name was set once and is now locked.');
  ok(await p.locator('#ac-name').count()===0&&await p.isVisible('text=E2E Profile'),'profile name can be set only once');
  await p.goto(base+'#settings');await p.waitForSelector('[data-settings-account]');
  ok(await p.locator('[data-settings-account]').getByText('e2e@example.com',{exact:true}).isVisible()&&await p.getByRole('link',{name:'Manage account',exact:true}).isVisible(),'settings shows the current authenticated account and a supported account action');
  ok(await p.locator('[data-settings-account]').getByRole('button',{name:'Sign out',exact:true}).isVisible()&&await p.locator('[data-settings-account]').getByText('Full workspace sync and team sharing are unavailable',{exact:false}).isVisible(),'settings accurately separates authentication from unavailable workspace sync');
  ok(await p.isVisible('text=On this device')&&await p.isVisible('text=Creator account copies are saved only when you explicitly choose that action'),'settings distinguishes browser-local workspace data from explicit account copies');
  ok(await p.locator('#drawer[hidden][inert][aria-hidden="true"]').count()===1&&await p.locator('#chat[hidden][inert][aria-hidden="true"]').count()===1,'closed legacy dialogs are hidden from focus and the accessibility tree');
  await p.goto(base+'#components');await p.waitForTimeout(300);await p.click('#fab');await p.waitForFunction(()=>document.activeElement&&document.activeElement.id==='chin');
  ok(await p.locator('#chat[aria-hidden="false"]:not([inert])').count()===1&&await p.evaluate(()=>document.activeElement&&document.activeElement.id==='chin'),'Ask Codely opens with dialog semantics and moves focus to its input');
  await p.keyboard.press('Escape');await p.waitForFunction(()=>document.querySelector('#chat').hidden);
  ok(await p.evaluate(()=>document.activeElement&&document.activeElement.id==='fab'),'closing Ask Codely restores focus to its trigger');
  await p.goto(base+'#cat-buttons');await p.waitForSelector('[data-open]');const legacyTrigger=p.locator('[data-open]').first();await legacyTrigger.focus();await legacyTrigger.click();await p.waitForSelector('#drawer:not([hidden])');
  ok(await p.locator('#drawer[role="dialog"][aria-modal="true"][aria-hidden="false"]:not([inert])').count()===1&&await p.evaluate(()=>document.activeElement&&document.querySelector('#drawer').contains(document.activeElement)),'component drawer opens as a named modal and moves focus inside');
  await p.keyboard.press('Escape');await p.waitForFunction(()=>document.querySelector('#drawer').hidden);
  ok(await legacyTrigger.evaluate(el=>document.activeElement===el),'closing the component drawer restores focus to its trigger');
  // Recently Used means a confirmed recipe-code copy, not a view or preview.
  await p.evaluate(()=>localStorage.removeItem('codely-recent'));
  await p.goto(base+'#component/neon-glow-button');await p.waitForTimeout(700);
  ok((await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-recent')||'[]'))).length===0,'viewing a component does not add Recently Used');
  await p.click('.cx-code [data-cp]');await p.waitForTimeout(150);
  ok((await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-recent')||'[]')))[0]==='neon-glow-button','successful recipe copy adds Recently Used');
  await p.goto(base+'#recent');await p.waitForTimeout(300);
  ok(await p.isVisible('text=Recipes whose code you successfully copied'),'Recently Used explains its clipboard-based meaning');
  // Code Doctor exposes real issue categories and requires context for Other.
  await p.goto(base+'#doctor');await p.waitForTimeout(250);await p.selectOption('#dr-issue','other');
  ok(await p.isVisible('#dr-other')&&await p.locator('#dr-issue option').count()===11,'Code Doctor has complete issue categories and Other details');
  await p.fill('#dr-code','<p>Hello</p>');await p.click('#dr-run');ok(/describe/i.test(await p.textContent('#dr-results')),'Code Doctor validates missing Other description');
  await p.fill('#dr-other','The card flashes when opened');await p.click('#dr-run');ok(/Manual review requested/.test(await p.textContent('#dr-results')),'Code Doctor preserves the reported Other context');
  // Mascot Studio state, description and popup stay synchronized.
  await p.goto(base+'#studio');await p.waitForTimeout(300);await p.click('[data-st="pointing-left"]');
  ok(/left/.test(await p.textContent('#studio-description'))&&await p.locator('#studio-stage .st-pointing-left').count()===1,'Mascot Studio selection updates pose and description');
  await p.click('#studio-pop');ok(await p.locator('.bot-pop.on .st-pointing-left').count()===1,'mascot popup uses the currently selected state');
  await p.goto(base+'#account');await p.waitForSelector('#ac-photo',{state:'attached'});
  const avatar=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=','base64');
  await p.setInputFiles('#ac-photo',{name:'avatar.png',mimeType:'image/png',buffer:avatar});await p.waitForSelector('.cx-acct-av img',{timeout:5000});
  ok(await p.locator('.cx-acct-av img').count()>0,'profile photo appears across account surfaces');
  const adminContext=await b.newContext({viewport:{width:1366,height:900}}),ap=await adminContext.newPage();
  await ap.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
  await ap.goto(base+'#admin');await ap.fill('#au-email','admin-e2e@example.com');await ap.fill('#au-pass','correct horse battery staple');await ap.click('button[type=submit]');
  /* F31: every role lands on #home after sign-in; open the admin console explicitly. */
  await ap.waitForSelector('#cx-acct',{timeout:15000});
  ok(/#home/.test(ap.url()),'successful admin login opens the homepage before explicit console navigation');
  await ap.goto(base+'#admin');
  await ap.waitForSelector('[data-create-form]',{timeout:15000});
  ok(await ap.locator('[data-create-form] button[type=submit]').evaluate(el=>el.scrollWidth<=el.clientWidth),'admin create button label fits with the sidebar open');
  ok(await ap.locator('#ad-months option').count()===12,'admin can choose 1 to 12 months of access');
  await ap.fill('#ad-name','New Paid Member');await ap.fill('#ad-email','new-paid@example.com');await ap.selectOption('#ad-months','6');await ap.click('[data-create-form] button[type=submit]');
  await ap.waitForSelector('[data-temp]');
  ok(await ap.isVisible('text=Temporary password for new-paid@example.com'),'admin can create a paid member with a chosen access period');
  await ap.click('.cx-dialog-f .btn.pri');await ap.waitForTimeout(300);
  ok(await ap.isVisible('text=new-paid@example.com')&&await ap.isVisible('text=Waiting for first sign-in'),'created member appears in the account list');
  ok(await ap.locator('[data-rows] .cx-auth-actionset').first().evaluate(el=>el.scrollWidth<=el.clientWidth),'admin account actions fit without overlap');
  ok(await ap.locator('[data-rows] .cx-auth-actionset .btn').evaluateAll(btns=>btns.every(el=>el.scrollWidth<=el.clientWidth)),'admin account action labels stay inside their buttons');
  ok(await ap.locator('[data-renew-months]').first().evaluate(el=>!el.closest('.csel')&&getComputedStyle(el).display!=='none'),'admin access-period dropdown stays native inside the scrolling table');
  ok(await ap.locator('[data-rows] .cx-auth-renew').first().evaluate(el=>{const a=el.children[0].getBoundingClientRect(),b=el.children[1].getBoundingClientRect();return a.right<=b.left;}),'renewal selector and button do not overlap');
  ok(await ap.locator('[data-rows] tr').count()===20&&await ap.getByText('Page 1 of 2',{exact:true}).isVisible(),'admin accounts are limited to 20 per page');
  await ap.fill('#ad-account-q','new-paid@example.com');await ap.click('[data-account-search] button[type=submit]');
  ok(await ap.locator('[data-rows] tr').count()===1&&await ap.isVisible('text=new-paid@example.com'),'admin account search finds a member');
  await ap.click('[data-account-clear]');await ap.click('[data-account-next]');
  ok(await ap.getByText('Page 2 of 2',{exact:true}).isVisible()&&await ap.locator('[data-rows] tr').count()===4,'admin can open the remaining account page');
  await ap.click('[data-account-prev]');
  for(const theme of ['dark','midnight','light']){
    await ap.evaluate(t=>document.documentElement.setAttribute('data-theme',t),theme);
    ok(await ap.locator('[data-rows] .cx-auth-actionset').first().isVisible(),'admin account actions remain visible in '+theme+' theme');
  }
  await ap.setViewportSize({width:360,height:800});
  await ap.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector('.main')).marginLeft)<1,{timeout:1500});
  ok(await ap.locator('[data-rows] .cx-auth-actionset').first().evaluate(el=>el.scrollWidth<=el.clientWidth),'admin account actions stay grouped at 360px');
  const adminMobileFit=await ap.evaluate(()=>{const search=document.querySelector('[data-account-search]'),pager=document.querySelector('[data-account-pager]');return{searchClient:search.clientWidth,searchScroll:search.scrollWidth,pagerClient:pager.clientWidth,pagerScroll:pager.scrollWidth}});
  ok(adminMobileFit.searchScroll<=adminMobileFit.searchClient&&adminMobileFit.pagerScroll<=adminMobileFit.pagerClient,'admin account search and paging fit at 360px '+JSON.stringify(adminMobileFit));
  await ap.setViewportSize({width:1366,height:900});
  await adminContext.close();
  const expired=await createAccount(accountStore,'expired-e2e@example.com','correct horse battery staple','user','Expired E2E');
  accountStore.update(expired.id,{accessExpiresAt:new Date(Date.now()-1000).toISOString()});
  const expiredContext=await b.newContext({viewport:{width:900,height:700}}),ep=await expiredContext.newPage();
  await ep.goto(base+'#login');await ep.fill('#au-email','expired-e2e@example.com');await ep.fill('#au-pass','correct horse battery staple');await ep.click('button[type=submit]');
  await ep.waitForSelector('text=Your subscription access has ended');
  ok(await ep.isVisible('text=ask an admin to confirm your renewal'),'expired member sees a clear renewal message and cannot enter the app');
  await expiredContext.close();
  // A reduced-motion sign-in keeps its visible status without a rotating spinner.
  const reducedContext=await b.newContext({viewport:{width:900,height:700},reducedMotion:'reduce'}),rp=await reducedContext.newPage();
  await rp.route('**/api/auth/login',async route=>{await new Promise(resolve=>setTimeout(resolve,350));await route.continue()});
  await rp.goto(base+'#login');await rp.fill('#au-email','e2e@example.com');await rp.fill('#au-pass','correct horse battery staple');await rp.click('button[type=submit]');await rp.waitForSelector('.cx-auth-spin');
  const reducedSignIn=await rp.locator('.cx-auth-submit').evaluate(el=>({animation:getComputedStyle(el.querySelector('.cx-auth-spin')).animationName,text:el.textContent.trim(),media:matchMedia('(prefers-reduced-motion: reduce)').matches,visible:!!(el.offsetWidth||el.offsetHeight||el.getClientRects().length)}));
  ok(reducedSignIn.animation==='none'&&reducedSignIn.visible&&/Signing in/.test(reducedSignIn.text),'reduced-motion sign-in uses a static indicator while preserving its loading status '+JSON.stringify(reducedSignIn));
  await reducedContext.close();
  for (const r of ['#home','#components','#component/neon-glow-button','#templates','#learn','#about','#nope-404','#library','#explore']) {
    await p.goto(base+r); await p.waitForTimeout(700);
    ok(await p.locator('h1').count()>0, 'renders '+r);
  }
  // Enlarged preview is a contained modal at desktop and mobile widths, including iframe Escape.
  for(const width of [390,1440]){
    await p.setViewportSize({width:width,height:850});await p.goto(base+'#component/neon-glow-button');await p.waitForTimeout(450);
    const expand=p.locator('[data-expand]').first();await expand.focus();await expand.click();const previewDialog=p.locator('.cx-dialog.full');await previewDialog.waitFor();
    ok(await previewDialog.getAttribute('aria-labelledby')!==null&&await previewDialog.getByRole('heading',{name:/Preview of Neon Glow Button/i}).count()===1,'enlarged preview has an accessible name at '+width+'px');
    const modalState=await p.evaluate(()=>{const d=document.querySelector('.cx-dialog.full');return{inside:!!(d&&d.contains(document.activeElement)),active:(document.activeElement.id||document.activeElement.className||document.activeElement.tagName),nonInert:[...document.body.children].filter(x=>!x.classList.contains('cx-scrim')&&!x.inert).map(x=>x.id||x.className||x.tagName)}});
    ok(modalState.inside&&modalState.nonInert.length===0,'enlarged preview moves focus inside and prevents background focus at '+width+'px '+JSON.stringify(modalState));
    const focusState=await p.evaluate(()=>{document.querySelector('#burger').focus();const d=document.querySelector('.cx-dialog.full');return{inside:d.contains(document.activeElement),active:(document.activeElement.id||document.activeElement.className||document.activeElement.tagName)}});ok(focusState.inside,'background controls cannot take focus behind enlarged preview at '+width+'px '+JSON.stringify(focusState));
    await previewDialog.getByRole('button',{name:'Close'}).click();ok(await expand.evaluate(el=>document.activeElement===el),'closing enlarged preview restores its opener at '+width+'px');
    await expand.click();const bigFrame=p.locator('.cx-dialog.full iframe');await bigFrame.contentFrame().locator('body').evaluate(el=>{el.tabIndex=-1;el.focus()});await p.keyboard.press('Escape');
    const frameEscapeClosed=await p.locator('.cx-dialog.full').waitFor({state:'detached',timeout:1200}).then(()=>true).catch(()=>false);ok(frameEscapeClosed,'Escape inside the isolated preview closes the enlarged dialog at '+width+'px');
    if(!frameEscapeClosed)await p.locator('.cx-dialog.full').getByRole('button',{name:'Close'}).click();
    ok(await expand.evaluate(el=>document.activeElement===el),'iframe Escape restores focus to the preview opener at '+width+'px');
  }
  await p.setViewportSize({width:1366,height:900});
  await p.goto(base+'#components?q='+encodeURIComponent('Animated hero for a luxury brand'));await p.waitForTimeout(450);
  ok(await p.locator('[data-results] .cx-comp').count()>0&&/hero/i.test(await p.locator('[data-results] .cx-comp h3').first().textContent()),'natural-language component search ranks the requested family');
  await p.goto(base+'#components?q='+encodeURIComponent('quantum teleportation widget'));await p.waitForTimeout(450);
  ok(await p.isVisible('text=No components match')&&await p.isVisible('text=Related alternatives')&&await p.locator('[data-results] .cx-comp').count()===0,'no-match search stays honest and labels partial alternatives separately');
  await p.goto(base+'#finder');await p.waitForTimeout(350);
  ok(await p.locator('.fsteps .fstep').count()===5,'Find My Component includes target implementation compatibility');
  await p.goto(base+'#platform-systeme');await p.waitForTimeout(250);
  ok(await p.isVisible('text=Manual implementation guide')&&await p.isVisible('text=Codely does not connect to or publish directly to Systeme.io'),'platform pages label manual guidance without implying a native connection');
  ok(await p.isVisible('text=Complete website and funnel publishing to this platform is unsupported'),'platform pages disclose unsupported project publishing');
  const searchMetadata=await p.locator('meta[name="claude:search"]').getAttribute('content');
  ok(/809 component recipes/.test(searchMetadata||'')&&!/809 original components/.test(searchMetadata||''),'public metadata distinguishes recipe inventory from independent verification');
  await p.goto(base+'#about');await p.waitForTimeout(250);
  ok(await p.isVisible('text=Kristine Danan')&&await p.isVisible('text=Socials by Tine')&&await p.isVisible('text=Built by a creator, for creators.'),'about page presents the approved founder story');
  const aboutCopy=await p.locator('.cx-about').textContent();
  ok(aboutCopy.includes('Codely — The Creative Development Platform for the AI Era'),'about page uses the approved AI Era positioning');
  ok(aboutCopy.includes('Freelancer, Social Media Manager, Creative Designer, Web Designer and Builder, and Funnel Designer and Builder'),'about page preserves the approved founder role');
  ok(aboutCopy.includes('fellow creator')&&aboutCopy.includes('vibe coders')&&aboutCopy.includes('AI-assisted application developers'),'about page connects the founder story to original and AI-assisted audiences');
  ok(await p.getByRole('heading',{name:"Founder’s Letter",exact:true}).isVisible()&&await p.getByRole('heading',{name:'Development timeline',exact:true}).isVisible()&&await p.getByRole('heading',{name:'Community and feedback',exact:true}).isVisible(),'about page includes the approved founder letter, timeline and feedback status');
  ok(await p.locator('[data-about-community] a,[data-about-community] button,[data-about-community] input,[data-about-community] textarea,[data-about-community] select').count()===0,'about page does not offer a feedback action before the workflow exists');
  ok(await p.locator('[data-about-product]').count()>=6&&aboutCopy.includes('Available now')&&aboutCopy.includes('In development'),'about page distinguishes the working ecosystem from future plans');
  const aboutLinks=await p.locator('[data-about-link]').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')));
  for(const href of aboutLinks){await p.goto(base+href);await p.waitForTimeout(120);ok(!(await p.isVisible('h1:has-text("Page not found")')),'about ecosystem link resolves: '+href);}
  await p.goto(base+'#about');for(const theme of ['dark','midnight','light']){await p.evaluate(t=>document.documentElement.setAttribute('data-theme',t),theme);ok(await p.locator('.cx-about-ecosystem').first().isVisible(),'about ecosystem remains visible in '+theme+' theme');}
  await p.setViewportSize({width:360,height:800});await p.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector('.main')).marginLeft)<1);const aboutOverflow=await p.evaluate(()=>[...document.querySelectorAll('.cx-about *')].filter(el=>{const r=el.getBoundingClientRect();return r.left<-1||r.right>window.innerWidth+1;}).slice(0,8).map(el=>({tag:el.tagName,cls:el.className,text:(el.textContent||'').trim().slice(0,50),left:Math.round(el.getBoundingClientRect().left),right:Math.round(el.getBoundingClientRect().right)})));ok(aboutOverflow.length===0,'about page fits at 360px without horizontal overflow'+(aboutOverflow.length?' '+JSON.stringify(aboutOverflow):''));await p.setViewportSize({width:1200,height:800});
  await p.goto(base+'#create');await p.waitForTimeout(500);
  const failedZip=await p.evaluate(()=>{
    const build=CodelyZip.create;
    try { CodelyZip.create=()=>{ throw new Error('Archive failed'); }; return CX.downloadZip('test.zip',[]); }
    finally { CodelyZip.create=build; }
  });
  ok(failedZip===false&&await p.getByText('Could not prepare the ZIP.',{exact:false}).isVisible(),'failed archive preparation reports an error without claiming success');
  ok(await p.isVisible('h1:has-text("What are you creating?")')&&await p.locator('[data-creative-kit]').count()===5,'creator opens with five complete kits');
  await p.click('[data-creative-kit="signal-saas"] [data-choose-kit]');
  await p.fill('#cr-project-name','Northstar launch');await p.fill('#cr-business','Northstar');await p.fill('#cr-objective','Invite product teams to join the private beta');
  await p.click('[data-create-project]');await p.waitForSelector('[data-creative-editor]');
  ok((await p.textContent('[data-persistence-status]'))==='Saved on this device','new Creator project reports its confirmed device-local state');
  ok(await p.locator('[data-page]').count()===3&&await p.locator('[data-section]').count()>=5,'website kit opens as an editable multi-page project');
  ok(await p.isVisible('text=Gradient controls are available below')&&await p.locator('.cr-inline-tools a[href="#studio"]').count()===0,'creator guidance points to real inline gradient controls');
  await p.fill('[data-content="title"]','Northstar makes product decisions visible');await p.locator('[data-content="title"]').blur();await p.waitForTimeout(200);
  ok((await p.textContent('[data-persistence-status]'))==='Unsaved changes','Creator exposes unsaved changes without implying account synchronization');
  await p.reload();await p.waitForSelector('[data-recovery-banner]');await p.click('[data-section]:has-text("hero")');
  ok((await p.inputValue('[data-content="title"]'))==='Northstar makes product decisions visible','unsaved creator work recovers after refresh');
  ok((await p.locator('[data-recovery-banner]').evaluate(el=>getComputedStyle(el).backgroundColor))!=='rgba(0, 0, 0, 0)','recovery notice remains visually distinct');
  await p.click('[data-discard-recovery]');await p.click('[data-section]:has-text("hero")');
  ok((await p.inputValue('[data-content="title"]')).includes('turns scattered product work'),'recovered work can be discarded without changing the saved project');
  await p.fill('[data-content="title"]','Northstar makes product decisions visible');await p.locator('[data-content="title"]').blur();
  await p.selectOption('#cr-direction','futurist');await p.selectOption('#cr-insert-kind','faq');await p.click('[data-insert]');
  await p.fill('#cr-gradient-angle','118');await p.locator('#cr-gradient-angle').blur();await p.selectOption('#cr-motion','reveal');
  await p.click('[data-dev="mobile"]');await p.click('[data-creator-save]');await p.waitForTimeout(200);
  let creative=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')).settings.creativeProjects);
  ok(creative.length===1&&creative[0].project.pages[0].blocks.some(b=>b.kind==='faq'),'website edits save to the canonical local project');
  const creativeUrl=p.url();await p.goto(base+'#home');await p.goto(creativeUrl);await p.waitForSelector('[data-creative-editor]');
  await p.click('[data-section]:has-text("hero")');
  ok((await p.inputValue('[data-content="title"]'))==='Northstar makes product decisions visible','saved website reopens with edited content');
  ok(await p.locator('script[src="core/project-sync.js"]').count()===1,'creator loads the verified account-sync transport');
  ok(await p.getByRole('button',{name:'Create account copy',exact:true}).isVisible(),'local Creator project offers explicit account sync');
  await p.click('[data-account-sync]');await p.waitForTimeout(120);
  const createAccountDialog=await p.locator('.cx-dialog:has-text("Create account copy")').count()>0;
  ok(createAccountDialog&&await p.isVisible('text=Your local project stays on this device'),'account sync requires explicit opt-in and explains local preservation');
  if(createAccountDialog){await p.click('.cx-dialog-f .btn.pri');await p.waitForFunction(()=>{const r=JSON.parse(localStorage.getItem('codely-ws-v1')).settings.creativeProjects[0];return r.sync&&r.sync.serverId&&r.sync.revision===1});creative=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')).settings.creativeProjects);ok(await p.getByRole('button',{name:'Save account copy',exact:true}).isVisible()&&creative[0].sync.revision===1&&(await p.textContent('[data-persistence-status]'))==='Saved to account · revision 1','confirmed account creation stores and displays only the server revision');}
  await p.fill('[data-content="title"]','Account save confirmed');await p.locator('[data-content="title"]').blur();await p.click('[data-account-sync]');await p.waitForFunction(()=>JSON.parse(localStorage.getItem('codely-ws-v1')).settings.creativeProjects[0].sync.revision===2);creative=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')).settings.creativeProjects);ok((await p.textContent('[data-persistence-status]'))==='Saved to account · revision 2','linked account copy displays the explicit confirmed revision');
  const syncContext=await b.newContext({viewport:{width:1000,height:760}}),syncPage=await syncContext.newPage();
  await syncPage.goto(base+'#login');await syncPage.fill('#au-email','e2e@example.com');await syncPage.fill('#au-pass','correct horse battery staple');await syncPage.click('button[type=submit]');await syncPage.waitForSelector('#cx-acct',{timeout:15000});
  const remoteSave=async(link,title)=>syncPage.evaluate(async input=>{const session=await fetch('/api/auth/session').then(r=>r.json());const current=await fetch('/api/projects/'+input.serverId).then(r=>r.json());current.project.project.pages[0].blocks[0].content.title=input.title;const response=await fetch('/api/projects/'+input.serverId+'/save',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-CSRF-Token':session.csrfToken},body:JSON.stringify({baseRevision:input.revision,project:current.project.project,label:'Second browser save'})});return response.status;},{serverId:link.serverId,revision:link.revision,title:title});
  ok(await remoteSave(creative[0].sync,'Remote account heading')===200,'a second signed-in browser can create a real account revision');
  await p.fill('[data-content="title"]','Local conflict heading');await p.locator('[data-content="title"]').blur();await p.click('[data-account-sync]');await p.locator('.cx-dialog:has-text("Newer account copy found")').waitFor({timeout:5000}).catch(()=>{});
  const reloadConflict=await p.locator('.cx-dialog:has-text("Newer account copy found")').count()>0;
  creative=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')).settings.creativeProjects);
  const projectHasTitle=(record,title)=>record.project.pages.some(page=>page.blocks.some(block=>block.content&&block.content.title===title));
  ok(reloadConflict&&creative[0].sync.revision===2&&projectHasTitle(creative[0],'Account save confirmed')&&(await p.textContent('[data-persistence-status]'))==='Newer account revision found · draft preserved','revision conflict never advances the confirmed link or overwrites the saved local project');
  if(reloadConflict){await p.getByRole('button',{name:'Reload account copy',exact:true}).click();const reloaded=await p.waitForFunction(()=>{const records=JSON.parse(localStorage.getItem('codely-ws-v1')).settings.creativeProjects,has=(record,title)=>record.project.pages.some(page=>page.blocks.some(block=>block.content&&block.content.title===title));return records[0].sync.revision===3&&has(records[0],'Remote account heading')&&records.some(r=>!r.sync&&has(r,'Local conflict heading'))},{timeout:5000}).then(()=>true).catch(()=>false);ok(reloaded,'reload keeps the complete local draft as a separate local backup');ok((await p.textContent('[data-persistence-status]'))==='Saved to account · revision 3','reloaded account copy remains confirmed instead of becoming an unsaved local change');}
  creative=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')).settings.creativeProjects);
  ok(await remoteSave(creative[0].sync,'Second remote heading')===200,'the account copy can advance again independently');
  await p.fill('[data-content="title"]','Duplicate this local draft');await p.locator('[data-content="title"]').blur();await p.click('[data-account-sync]');await p.locator('.cx-dialog:has-text("Newer account copy found")').waitFor({timeout:5000});await p.getByRole('button',{name:'Duplicate my local draft',exact:true}).click();
  await p.waitForFunction(()=>{const records=JSON.parse(localStorage.getItem('codely-ws-v1')).settings.creativeProjects,has=(record,title)=>record.project.pages.some(page=>page.blocks.some(block=>block.content&&block.content.title===title));return records.some(r=>r.sync&&r.sync.revision===1&&has(r,'Duplicate this local draft'))});
  ok(true,'a conflicting local draft can become a separate private account project');
  await p.goto(creativeUrl);await p.waitForSelector('[data-creative-editor]');await syncContext.close();
  await p.click('[data-export]');ok(await p.isVisible('text=Quality review')&&await p.isVisible('text=0 errors'),'export dialog shows the canonical measured Quality review');const downloadPromise=p.waitForEvent('download');await p.click('[data-export-all]');const download=await downloadPromise;
  const creatorZip=fs.readFileSync(await download.path());ok((await download.suggestedFilename()).endsWith('.zip')&&creatorZip.includes(Buffer.from('index.html'))&&creatorZip.includes(Buffer.from('blueprint.json')),'compiled project package downloads as a real ZIP with source and Blueprint');
  await p.click('[data-export]');
  await p.click('[data-agent-pack]', {timeout:5000});
  await p.waitForSelector('[data-pack-download]', {timeout:10000});
  const listed = await p.locator('[data-pack-file]').allTextContents();
  const [packDownload] = await Promise.all([p.waitForEvent('download'), p.click('[data-pack-download]')]);
  const packFiles = require('../tools/quality/lib/zip-read').readZip(fs.readFileSync(await packDownload.path()));
  ok(packFiles.every(file => file.crcOk) && JSON.stringify(listed) === JSON.stringify(packFiles.map(file => file.path)), 'Agent Pack download matches the reviewed files');
  ok(listed.includes('index.html') && listed.includes('PROJECT_SETUP.md') && listed.includes('agent-pack.json'), 'Agent Pack contains implementation, setup and manifest');
  await p.click('[data-history]');ok(await p.locator('[data-revision]').count()>=1,'creative project history lists saved revisions');
  await p.click('[data-revision] [data-restore-revision]');await p.waitForTimeout(200);await p.click('[data-section]:has-text("hero")');
  ok((await p.inputValue('[data-content="title"]')).includes('Account save confirmed'),'a saved creative revision can be restored');
  await p.goto(base+'#create');await p.click('[data-creative-kit="field-notes-lead"] [data-choose-kit]');await p.fill('#cr-business','Field Notes Studio');await p.click('[data-create-project]');await p.waitForSelector('[data-funnel-map]');
  ok(await p.locator('[data-funnel-step]').count()===3&&await p.isVisible('text=Form integration not connected'),'funnel kit opens with a transparent connected flow');
  ok((await p.locator('.cr-canvas iframe').getAttribute('sandbox'))==='allow-scripts','creative previews keep the opaque-origin sandbox boundary');
  for(const theme of ['dark','midnight','light']){await p.evaluate(t=>document.documentElement.setAttribute('data-theme',t),theme);ok(await p.locator('[data-creative-editor]').isVisible(),'creative editor remains usable in '+theme+' theme');}
  await p.evaluate(()=>document.documentElement.setAttribute('data-theme','dark'));if(reviewDir)await p.screenshot({path:path.join(reviewDir,'desktop.png'),fullPage:true});
  await p.setViewportSize({width:360,height:800});await p.waitForTimeout(200);
  ok(await p.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),'creative editor fits at 360px without page overflow');
  if(reviewDir){await p.locator('.cr-canvas').scrollIntoViewIfNeeded();await p.waitForTimeout(600);await p.evaluate(()=>{if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();const skip=document.querySelector('.skip-link');if(skip)skip.style.setProperty('display','none','important');const s=document.createElement('style');s.id='review-static';s.textContent='.top,.cr-editor-top{position:static!important}.sb{position:absolute!important}.skip-link{display:none!important}';document.head.appendChild(s)});await p.screenshot({path:path.join(reviewDir,'mobile.png'),fullPage:true});await p.evaluate(()=>document.querySelector('#review-static').remove());}
  await p.setViewportSize({width:1200,height:800});
  await p.goto(base+'#home');await p.waitForTimeout(300);
  ok(await p.locator('.cx-fw-card').count()===10,'framework support renders 10 visual cards');
  ok(await p.locator('.cx-fw-visual,.cx-fw-logo').count()===10,'every framework support card has a visual mark');
  for(const theme of ['dark','midnight','light']){
    await p.evaluate(t=>document.documentElement.setAttribute('data-theme',t),theme);
    ok(await p.locator('.cx-fw-card').first().isVisible(),'framework support remains visible in '+theme+' theme');
  }
  await p.setViewportSize({width:360,height:800});
  await p.waitForFunction(()=>parseFloat(getComputedStyle(document.querySelector('.main')).marginLeft)<1);
  ok(await p.locator('.cx-fw').evaluate(el=>{const p=el.getBoundingClientRect();return [...el.children].every(c=>{const r=c.getBoundingClientRect();return r.left>=p.left-1&&r.right<=p.right+1;});}),'framework support cards fit at 360px');
  await p.setViewportSize({width:1200,height:800});
  await p.goto(base+'#prompts');await p.waitForTimeout(400);
  ok(await p.locator('[data-list] .cx-card').count()===49,'49 reviewed prompts render (42 + 7 creative Phase 8 profiles)');
  await p.fill('#cx-pr-q','Shopify');await p.waitForTimeout(150);
  ok(await p.locator('[data-list] .cx-card').count()===1&&await p.isVisible('text=Plan a Shopify theme section'),'prompt search finds the new platform option');
  await p.goto(base+'#prompts/focused-website-change');await p.waitForTimeout(250);
  ok(await p.locator('[data-project-context] option').count()===5,'prompt composer lists the four real saved creative projects plus no-context');
  await p.selectOption('[data-project-context]',{index:1});
  ok((await p.textContent('[data-out]')).includes('Project context'),'portable instruction includes selected project context');
  await p.click('[data-mode="comprehensive"]');
  ok((await p.textContent('[data-out]')).includes(': hero'),'comprehensive output includes the selected project page structure');
  const promptDownloadPromise=p.waitForEvent('download');await p.click('[data-download]');const promptDownload=await promptDownloadPromise;
  const promptDownloadPath=await promptDownload.path();const promptMarkdown=fs.readFileSync(promptDownloadPath,'utf8');
  ok(promptDownload.suggestedFilename()==='focused-website-change-codely-instruction.md'&&promptMarkdown.includes('## Acceptance checks'),'portable Markdown downloads with complete implementation guidance');
  await p.goto(base+'#prompts/continue-unfinished-project');await p.waitForTimeout(200);
  ok(await p.isVisible('h1:has-text("Continue an unfinished development project")'),'continuation brief works without hosted AI');
  await p.goto(base+'#component/sign-in-card');await p.waitForTimeout(1200);
  ok(await p.isVisible('a:has-text("Implementation brief")'),'component detail links to a contextual implementation brief');
  // add to new project through menu
  await p.click('[data-proj]');await p.click('.cx-menu button:has-text("New project")');
  await p.fill('#cx-prompt-in','Launch site');await p.click('.cx-dialog-f .btn.pri');await p.waitForTimeout(300);
  let ws=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')));
  ok(ws.projects.length===1&&ws.projects[0].items.length===1,'project created with item via menu');
  // collection
  await p.click('[data-col]');await p.click('.cx-menu button:has-text("New collection")');await p.fill('#cx-prompt-in','Auth ideas');await p.click('.cx-dialog-f .btn.pri');await p.waitForTimeout(200);
  await p.click('[data-col]');await p.click('.cx-menu button:has-text("Auth ideas")');await p.waitForTimeout(200);
  ws=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')));
  ok(ws.collections[0].items.length===0,'toggle collection removes (no duplicates)');
  await p.click('[data-col]');await p.click('.cx-menu button:has-text("Auth ideas")');
  ws=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')));
  ok(ws.collections[0].items.length===1,'collection add');
  // fav
  await p.click('[data-fav]');ok((await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-fav')))).includes('sign-in-card'),'favorite saved');
  // project page -> playground edit -> save version
  const pid=ws.projects[0].id, iid=ws.projects[0].items[0].id;
  await p.goto(base+'#projects/'+pid);await p.waitForTimeout(500);
  ok(await p.isVisible('text=Sign-In Card'),'project detail lists item');
  await p.goto(base+'#playground?project='+pid+'&item='+iid);await p.waitForTimeout(1200);
  await p.click('#cx-pgt-css');await p.click('#cx-pg-ta');await p.keyboard.press('Control+End');await p.keyboard.type('\n.cl9-auth{outline:2px solid red}');await p.waitForTimeout(900);
  await p.click('[data-undo]');let v=await p.inputValue('#cx-pg-ta');ok(!v.includes('outline:2px solid red'),'undo works');
  await p.click('[data-redo]');v=await p.inputValue('#cx-pg-ta');ok(v.includes('outline:2px solid red'),'redo works');
  await p.click('[data-save]');await p.fill('#cx-prompt-in','Red outline');await p.click('.cx-dialog-f .btn.pri');await p.waitForTimeout(200);
  ws=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')));
  ok(ws.projects[0].items[0].versions.length===2&&ws.projects[0].items[0].code.css.includes('red'),'version saved');
  await p.click('[data-versions]');await p.click('[data-rs]');await p.waitForTimeout(300);
  ws=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')));
  ok(ws.projects[0].items[0].versions.length===3&&!ws.projects[0].items[0].code.css.includes('solid red'),'restore creates new version');
  await p.keyboard.press('Escape');
  // controls exist
  ok(await p.locator('[data-ctrls] [data-k]').count()>0,'visual controls render ('+await p.locator('[data-ctrls] [data-k]').count()+')');
  // console shows error
  await p.click('#cx-pgt-js');await p.fill('#cx-pg-ta','nope();');await p.waitForTimeout(1500);
  ok(await p.locator('[data-console] .err').count()>0,'console shows runtime error');
  // brand kit
  await p.goto(base+'#brand-kits?new=1');await p.waitForTimeout(500);
  await p.click('summary:has-text("Browse font catalog")');await p.fill('[data-kit-font-search]','Playfair Display');await p.waitForTimeout(200);await p.selectOption('[data-kit-font-result]','Playfair Display');await p.selectOption('[data-kit-font-target]','heading');await p.click('[data-kit-font-apply]');
  ok(await p.inputValue('[data-font="heading"]')==='Playfair Display','Brand Kit applies a font from the shared catalog to live configuration');
  await p.click('[data-save]');ok(await p.textContent('#bk-err')!=='','validation message on empty name');
  await p.fill('#bk-name','Acme');await p.fill('#bk-primary','#3B82F6');await p.click('[data-save]');await p.waitForTimeout(400);
  ws=await p.evaluate(()=>JSON.parse(localStorage.getItem('codely-ws-v1')));ok(ws.brandKits.length===1&&ws.activeKit===ws.brandKits[0].id,'brand kit saved and active');
  await p.goto(base+'#component/neon-glow-button');await p.waitForTimeout(600);ok(await p.isVisible('text=Brand: Acme'),'kit variant on detail page');
  // Shared font catalog updates actual Playground CSS and isolated preview/export source.
  await p.goto(base+'#playground/neon-glow-button');await p.waitForTimeout(900);await p.fill('[data-font-search]','Space Grotesk');await p.waitForTimeout(200);await p.selectOption('[data-font-family]','Space Grotesk');await p.fill('[data-font-target]','.cl-glow');await p.click('[data-font-apply]');await p.waitForTimeout(500);
  await p.click('#cx-pgt-css');
  ok(/codely-font:start/.test(await p.inputValue('#cx-pg-ta'))&&/Space Grotesk/.test(await p.inputValue('#cx-pg-ta')),'Playground font choice updates generated CSS');
  ok(/Space\+Grotesk/.test(await p.locator('[data-stage] iframe').getAttribute('srcdoc')),'Playground preview uses the same selected font source');
  ok(/Space Grotesk/.test(await p.locator('[data-stage] iframe').contentFrame().locator('.cl-glow').evaluate(el=>getComputedStyle(el).fontFamily)),'Playground preview applies the selected font to the target');
  // The shared enhanced font selector remains named and keyboard-operable at mobile width.
  await p.setViewportSize({width:390,height:844});
  await p.fill('[data-font-search]','');await p.waitForTimeout(200);
  const fontWrap=p.locator('[data-font-family]').locator('xpath=..'),fontTrigger=fontWrap.getByRole('button');
  ok(await fontTrigger.getAttribute('aria-label')==='Family','font selector trigger exposes its field name, not only the selected value');
  await fontTrigger.focus();await p.keyboard.press('Enter');
  ok(await fontWrap.getByRole('listbox',{name:'Family'}).count()===1,'font listbox has an accessible name');
  const beforeFont=await p.inputValue('[data-font-family]');await p.keyboard.press('ArrowDown');await p.keyboard.press('Enter');
  ok((await p.inputValue('[data-font-family]'))!==beforeFont,'font selector supports keyboard selection at 390px');
  await fontTrigger.focus();await p.keyboard.press('Enter');await p.keyboard.press('Escape');
  ok(await fontTrigger.getAttribute('aria-expanded')==='false'&&await fontTrigger.evaluate(el=>document.activeElement===el),'Escape dismisses the mobile font list and restores trigger focus');
  await p.setViewportSize({width:1366,height:900});
  // Accessibility findings provide remediation and a copyable fix prompt.
  await p.click('#cx-pgt-html');await p.fill('#cx-pg-ta','<img src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==">');await p.click('[data-a11y] [data-run]');await p.waitForSelector('[data-fix-prompt]',{timeout:8000});
  ok(await p.isVisible('text=Why it matters:')&&await p.isVisible('text=Recommended correction:'),'accessibility findings explain impact and remediation');
  await p.click('[data-fix-prompt]');ok((await p.evaluate(()=>navigator.clipboard.readText())).includes('Fix the accessibility issue'),'Copy fix prompt writes actionable guidance');
  // share
  await p.goto(base+'#projects/'+pid);await p.waitForTimeout(300);await p.click('[data-vis="link"]');await p.waitForTimeout(200);
  await p.goto(base+'#dashboard');await p.waitForTimeout(400);ok(await p.isVisible('text=Launch site'),'dashboard shows project');
  await p.goto(base+'#settings');await p.waitForTimeout(800);ok(await p.isVisible('text=Demo mode'),'settings shows demo mode');
  ok(await p.getByText('Sound is off by default',{exact:false}).isVisible(),'sound settings explain opt-in browser behavior');
  await p.click('[data-sound]');await p.locator('#st-sound-volume').evaluate(el=>{el.value='55';el.dispatchEvent(new Event('input',{bubbles:true}))});
  ok(await p.evaluate(()=>localStorage.getItem('codely-sound')==='true'&&JSON.parse(localStorage.getItem('codely-sound-volume'))===55),'sound preference and volume persist only after opt-in');
  await p.goto(base+'#collections');await p.waitForTimeout(300);ok(await p.isVisible('text=Auth ideas'),'collections page shows mine');
  await p.goto(base+'#ai');await p.waitForTimeout(800);
  ok(await p.isVisible('text=Demo mode'),'demo mode shown');
  await p.click('[data-go]');ok(await p.textContent('#ai-perr')!=='','empty prompt validation');
  await p.fill('#ai-prompt','A pricing card with a highlighted plan in #3B82F6');await p.click('[data-go]');
  await p.waitForSelector('[data-res] [data-pg]',{timeout:5000});ok(true,'generate result with actions');
  await p.screenshot({path:'/tmp/shot-ai.png'});
  ok(await p.locator('[data-hist] [data-h]').count()===1,'history entry');
  for(const m of ['remix','repair','explain','convert','brand','page']){
    await p.click(`[data-mode="${m}"]`);
    if(m==='remix'||m==='brand'){await p.selectOption('#ai-comp','neon-glow-button');}
    if(m==='brand'){ if(await p.$('#ai-kit option[value=""]')){ok(true,'brand: no kits path');continue;} }
    if(['repair','explain','convert'].includes(m)) await p.fill('#ai-src','<div class="x"><img src="a.png"><button>Go</button>\n<style>.x{color:red\n padding: 4 px}</style>');
    if(m==='page') await p.fill('#ai-prompt','Landing page for a yoga studio with pricing and FAQ');
    await p.click('[data-go]');await p.waitForTimeout(1300);
    const t=await p.textContent('#cx-res-h');ok(t&&!/working|did not work/i.test(t),m+' -> '+t);
  }
  // cancel
  await p.click('[data-mode="generate"]');await p.fill('#ai-prompt','Animated FAQ accordion');await p.click('[data-go]');await p.click('[data-cancel]');await p.waitForTimeout(200);
  ok((await p.textContent('#cx-res-h'))==='Cancelled','cancel works');
  // open in playground handoff
  await p.click('[data-mode="generate"]');await p.fill('#ai-prompt','Sign-in form with show password');await p.click('[data-go]');await p.waitForSelector('[data-res] [data-pg]');await p.click('[data-res] [data-pg]');await p.waitForTimeout(800);
  ok(p.url().includes('#playground')&&(await p.inputValue('#cx-pg-ta')).length>20,'AI result opens in playground');
  await p.goto(base+'#home');await p.waitForTimeout(600);await p.fill('#cx-home-q','a glowing blue pricing table with three plans');await p.press('#cx-home-q','Enter');await p.waitForTimeout(1800);
  ok(p.url().includes('#components?q=')&&await p.locator('[data-results] .cx-comp').count()>0&&await p.getByRole('heading',{name:'Three-Tier Pricing Table',exact:true}).isVisible(),'home search uses ranked approved resources before offering AI generation');
  await p.goto(base+'#learn');await p.waitForTimeout(400);ok(await p.locator('[data-list] a').count()===11,'11 lessons');
  await p.goto(base+'#learn/accessible-forms');await p.waitForTimeout(600);ok(await p.isVisible('text=Try it in the Playground'),'lesson renders with try-it');
  await p.goto(base+'#pricing');await p.waitForURL(/#account$/);ok(await p.locator('[href="#pricing"]').count()===0,'legacy pricing route redirects to account and pricing links are removed');
  await p.goto(base+'#about');await p.waitForTimeout(300);ok(await p.isVisible('h1:has-text("Built by a creator, for creators.")'),'about');
  // Dec 9 additions: Tailwind tab, editor colouring, skip link, legacy previews sandboxed
  await p.goto(base+'#component/plus-icon-faq');await p.waitForTimeout(800);
  ok(await p.locator('[data-f="tailwind"]').count()===1,'Tailwind tab on a component with a Tailwind version');
  const formatTabs=p.locator('[data-fmts] [role="tab"]'),formatPanel=p.locator('#cx-format-panel');
  ok(await formatPanel.getAttribute('role')==='tabpanel'&&await formatTabs.first().getAttribute('aria-controls')==='cx-format-panel','code format tabs identify their shared tab panel');
  await formatTabs.first().focus();await p.keyboard.press('End');
  let activeFormat=p.locator('[data-fmts] [role="tab"][aria-selected="true"]');
  ok(await activeFormat.evaluate(el=>document.activeElement===el)&&await formatPanel.getAttribute('aria-labelledby')===await activeFormat.getAttribute('id'),'End activates and focuses the last code format');
  await p.keyboard.press('Home');activeFormat=p.locator('[data-fmts] [role="tab"][aria-selected="true"]');
  ok(await activeFormat.evaluate(el=>document.activeElement===el)&&await activeFormat.getAttribute('tabindex')==='0','Home activates the first code format with roving tab focus');
  const fileTabs=p.locator('[data-code] [role="tablist"][aria-label="Files"] [role="tab"]');
  ok(await fileTabs.count()>=2,'the HTML format exposes its real implementation files');
  const firstFile=fileTabs.first();await firstFile.focus();await p.keyboard.press('ArrowRight');
  const activeFile=p.locator('[data-code] [role="tab"][aria-selected="true"]'),filePanel=p.locator('[data-code] [role="tabpanel"]');
  ok(await activeFile.evaluate(el=>document.activeElement===el)&&await activeFile.getAttribute('aria-controls')===await filePanel.getAttribute('id')&&await filePanel.getAttribute('aria-labelledby')===await activeFile.getAttribute('id'),'file tabs switch the labelled code panel with arrow keys');
  await p.click('[data-code] [data-cp]');
  const copiedSelectedFile=await p.waitForFunction(expected=>navigator.clipboard.readText().then(value=>value.trim()===expected.trim()),await filePanel.textContent(),{timeout:3000}).then(()=>true).catch(()=>false);
  ok(copiedSelectedFile,'Copy writes the source displayed in the selected file panel');
  const fileDownloadPromise=p.waitForEvent('download');await p.click('[data-code] [data-dl]');const fileDownload=await fileDownloadPromise;
  ok(fs.readFileSync(await fileDownload.path(),'utf8').trim()===(await filePanel.textContent()).trim(),'File download matches the selected code panel');
  await p.click('[data-f="tailwind"]');await p.waitForTimeout(200);ok(/group-open:after:rotate-45/.test(await p.textContent('[data-code] pre')),'Tailwind code shown');
  ok(await p.getByText('Selector-scoped typography, spacing, shape and motion overrides are not converted',{exact:false}).isVisible(),'Tailwind tab discloses which customizations cannot be converted to utility classes');
  await p.goto(base+'#playground/neon-glow-button');await p.waitForTimeout(900);
  ok(await p.locator('.cx-hl [data-hl] span').count()>0,'playground editor has syntax colouring');
  await p.goto(base+'#remix/neon-glow-button');
  await p.locator('#pg-copy').waitFor({timeout:10000});
  const remixFrame=p.locator('#pg-iframe');
  await p.click('#app [data-tab="code"]');
  await p.fill('#pg-html','<button>Remix fixture</button>');
  await p.click('#pg-apply');
  await p.waitForFunction(()=>document.querySelector('#pg-iframe')?.srcdoc.includes('Remix fixture'),null,{timeout:10000});
  await remixFrame.contentFrame().locator('button').filter({hasText:'Remix fixture'}).waitFor({timeout:10000});
  ok(await remixFrame.getAttribute('sandbox')==='allow-scripts','Remix deep link renders the edited component in an opaque sandbox');
  const remixCsp=await remixFrame.contentFrame().locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content',{timeout:10000});
  ok(remixCsp.includes("connect-src 'none'")&&remixCsp.includes("form-action 'none'"),'Remix blocks network requests and form submissions');
  await p.click('#pg-copy');
  await p.waitForFunction(async()=> (await navigator.clipboard.readText()).includes('Remix fixture'),null,{timeout:10000});
  ok((await p.evaluate(()=>navigator.clipboard.readText())).includes('Remix fixture'),'Remix copies the edited implementation');
  await p.goto(base+'#remix/no-such-component');
  await p.getByText('That component could not be found.').waitFor({timeout:10000});
  ok(await p.locator('#pg-copy').count()===0,'invalid Remix IDs cannot reuse the previous editor');
  await p.goto(base+'#components');await p.waitForTimeout(500);
  await p.keyboard.press('Tab');await p.keyboard.press('Enter');await p.waitForTimeout(400);
  ok(!/#app$/.test(p.url())&&!(await p.isVisible('text=This page does not exist')),'skip link moves focus without a 404');
  await p.goto(base+'#cat/buttons');
  const legacyPreview=p.locator('.rprev iframe').first();
  await legacyPreview.scrollIntoViewIfNeeded();
  await p.waitForFunction(()=>Boolean(document.querySelector('.rprev iframe')?.srcdoc),null,{timeout:10000});
  ok(/Content-Security-Policy/.test(await p.evaluate(()=>{var f=document.querySelector('.rprev iframe');return f?f.srcdoc:''})),'legacy previews use the sandbox document (CSP)');
  const legacyCsp=await legacyPreview.contentFrame().locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content',{timeout:10000});
  ok(await legacyPreview.getAttribute('sandbox')==='allow-scripts'&&["default-src 'none'","connect-src 'none'","form-action 'none'","base-uri 'none'"].every(rule=>legacyCsp.split(';').map(s=>s.trim()).includes(rule)),'loaded legacy preview retains an opaque sandbox and restrictive CSP');
  ok(/Buttons/.test(await p.title()),'legacy page title follows its heading');
  // Milestone 2: compiled website runs independently from the Codely editor/server.
  const exported=ProjectCompiler.compile(EngineExample.websiteProject(),EngineExample.registry());
  const exportDir=fs.mkdtempSync(path.join(os.tmpdir(),'codely-export-e2e-'));
  exported.files.forEach(item=>{const target=path.join(exportDir,item.path);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,item.content)});
  let exportPosts=0;
  const exportServer=http.createServer((req,res)=>{if(req.method==='POST')exportPosts++;const rel=req.url==='/'?'index.html':req.url.replace(/^\//,'');let target=path.resolve(exportDir,rel);if(!target.startsWith(exportDir+path.sep)){res.writeHead(403);return res.end()}fs.stat(target,(err,stat)=>{if(!err&&stat.isDirectory())target=path.join(target,'index.html');fs.readFile(target,(readErr,data)=>{if(readErr){res.writeHead(404);return res.end()}res.writeHead(200);res.end(data)})})});
  await new Promise(resolve=>exportServer.listen(0,'127.0.0.1',resolve));
  const exportBase='http://127.0.0.1:'+exportServer.address().port;
  await p.goto(exportBase+'/');await p.waitForTimeout(500);
  ok(await p.isVisible('h1:has-text("Build the unbelievable")'),'standalone compiled home page renders');
  ok((await p.locator('.sb-home-home-hero').evaluate(el=>getComputedStyle(el).backgroundImage)).includes('linear-gradient'),'standalone gradient is applied');
  await p.click('a[href="/contact/"]');await p.waitForTimeout(300);
  await p.fill('input[name="name"]','Test User');await p.fill('input[name="email"]','test@example.com');await p.fill('textarea[name="message"]','Hello');await p.click('button[type="submit"]');
  ok(/not configured/i.test(await p.textContent('.sb-form-status'))&&exportPosts===0,'standalone form does not simulate or send a submission');
  await new Promise(resolve=>exportServer.close(resolve));fs.rmSync(exportDir,{recursive:true,force:true});
  ok(errs.length===0,'no console errors'+(errs.length?':\n  '+errs.join('\n  '):''));
  await b.close(); server.close();
  console.log(failed?failed+' failed':'All browser checks passed');
  process.exit(failed?1:0);
})().catch(e=>{console.error(e);process.exit(1);});
