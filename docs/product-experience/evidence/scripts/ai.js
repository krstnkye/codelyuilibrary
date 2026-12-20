const {chromium}=require('/home/user/rev/node_modules/playwright');const fs=require('fs');const out='/home/user/ev/ai';fs.mkdirSync(out,{recursive:true});
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});
const ctx=await b.newContext({viewport:{width:1440,height:900}});const p=await ctx.newPage();
await p.addInitScript(()=>{try{localStorage.setItem('codely-intro-seen','true')}catch(e){}});
const errs=[];p.on('console',m=>{if(m.type()==='error')errs.push(m.text().slice(0,150))});
await p.goto('http://127.0.0.1:8080/#home');await p.waitForSelector('#au-email');
await p.fill('#au-email','member-ux@example.com');await p.fill('#au-pass','correct horse battery staple');await p.click('button[type=submit]');await p.waitForTimeout(2500);
const L=(...a)=>console.log(...a);
await p.goto('http://127.0.0.1:8080/#component/highlighted-pricing-card');await p.waitForTimeout(2000);
await p.click('#fab');await p.waitForTimeout(1200);await p.screenshot({path:out+'/askai-open.png'});
L('ASK PANEL',await p.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog],aside,[class*=ask]')].filter(e=>e.offsetParent!==null&&e.innerText.length>20).pop();return d?d.className+' :: '+d.innerText.replace(/\n+/g,' | ').slice(0,700):'none'}));
const ta=await p.$('textarea:visible, input[type=text]:visible');
if(ta){await ta.fill('Make this pricing card use a blue accent and explain how to add it to WordPress');await ta.press('Enter');await p.waitForTimeout(500);await p.screenshot({path:out+'/askai-loading.png'});await p.waitForTimeout(5000);await p.screenshot({path:out+'/askai-answer.png'});
L('ASK ANSWER',await p.evaluate(()=>{const d=[...document.querySelectorAll('[role=dialog],aside,[class*=ask]')].filter(e=>e.offsetParent!==null&&e.innerText.length>20).pop();return d?d.innerText.replace(/\n+/g,' | ').slice(0,1500):'none'}));}
else L('no ask input');
await p.keyboard.press('Escape');
// AI studio generate
await p.goto('http://127.0.0.1:8080/#ai');await p.waitForTimeout(1500);
await p.click('text=Generate');await p.waitForTimeout(600);
const g=await p.$('main textarea, textarea');if(g){await g.fill('A pricing section for a SaaS website with three plans');}
const run=await p.$('button:has-text("Generate"):not([aria-pressed]), button[type=submit]');
const btns=await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.textContent.trim().replace(/\s+/g,' ')).filter(t=>t.length<40));L('AI BTNS',JSON.stringify(btns.slice(-25)));
const sub=await p.$('form button[type=submit]');if(sub){await sub.click();await p.waitForTimeout(500);await p.screenshot({path:out+'/studio-running.png'});await p.waitForTimeout(6000);await p.screenshot({path:out+'/studio-result.png',fullPage:true});
L('RESULT',await p.evaluate(()=>document.body.innerText.match(/(Result[\s\S]{0,600})/)?.[1].replace(/\n+/g,' | ')));}
// empty submit validation
await p.goto('http://127.0.0.1:8080/#ai');await p.waitForTimeout(1200);await p.click('text=Generate');const s2=await p.$('form button[type=submit]');if(s2){await s2.click();await p.waitForTimeout(800);L('EMPTY VALIDATION',await p.evaluate(()=>[...document.querySelectorAll('[role=alert],.err,[class*=error]')].map(e=>e.textContent.trim()).filter(Boolean).join(' | ')));}
L('errs',errs);await b.close();})();
