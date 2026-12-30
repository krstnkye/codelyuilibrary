const {chromium}=require(process.cwd()+'/node_modules/playwright');
const {buildDoc}=require(process.cwd()+'/core/sandbox');
const registry=require(process.cwd()+'/data/component-registry.json');
const ids=['stock-spots-remaining-bar','skill-bars-on-scroll','circular-stat-rings','scrollspy-table-of-contents','delivery-radius-selector','faq-with-sidebar-navigation','table-of-contents-progress-nav'];
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH});
  try {
    const page=await browser.newPage({viewport:{width:390,height:850}});
    await page.route('**/*', route=>route.request().url()==='http://127.0.0.1/'
      ?route.fulfill({contentType:'text/html',body:'<iframe sandbox="allow-scripts" width="380" height="800"></iframe>'})
      :route.abort());
    await page.goto('http://127.0.0.1/');
    const frame=page.locator('iframe');
    for(const id of ids) {
      const c=registry.components.find(item=>item.id===id);
      for(const reducedMotion of ['no-preference','reduce']) {
        await page.emulateMedia({reducedMotion});
        await frame.evaluate((el,height)=>el.height=height,id==='scrollspy-table-of-contents'?320:800);
        const doc=buildDoc({html:c.source.html,css:c.source.css,js:c.source.javascript}).doc;
        await frame.evaluate((el,html)=>new Promise(resolve=>{el.onload=resolve;el.srcdoc=html;}),doc);
        const body=frame.contentFrame().locator('body');
        const info=await body.evaluate(async (root,id)=>{
          const events=new Map();
          function effects(){
            for(const a of document.getAnimations()){
              const property=a.transitionProperty||a.animationName||'';
              const t=a.effect.getComputedTiming();
              events.set(property,{duration:t.duration,iterations:String(t.iterations)});
            }
          }
          // Sample load, then real component state changes through its listeners.
          for(let i=0;i<16;i++){effects();await new Promise(requestAnimationFrame);}
          if(id==='delivery-radius-selector'){
            const r=root.querySelector('input[type=range]');r.value='12';r.dispatchEvent(new Event('input',{bubbles:true}));
          }
          const links=[...root.querySelectorAll('nav a')];
          if(id==='scrollspy-table-of-contents'){
            document.getElementById('cla-s3').scrollIntoView({block:'center',behavior:'instant'});
          }
          if(links.length>1){links[1].addEventListener('click',event=>event.preventDefault(),{once:true});links[1].click();}
          if(id!=='scrollspy-table-of-contents')for(const el of [document.scrollingElement,...root.querySelectorAll('*')].filter(el=>el.scrollHeight>el.clientHeight+100).slice(0,12)) el.scrollTop=Math.min(360,el.scrollHeight);
          for(let i=0;i<16;i++){effects();await new Promise(requestAnimationFrame);}
          const declared=[...new Set([...root.querySelectorAll('*')].map(el=>{
            const style=getComputedStyle(el);return style.transitionDuration==='0s'?'':style.transitionProperty+' '+style.transitionDuration;
          }).filter(Boolean))];
          return {reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,active:[...events.entries()],declared,visible:root.innerText.trim().length>0,text:root.innerText.trim().slice(0,350),statusGeometry:[...root.querySelectorAll(".cl-stock span,[data-p] i,.cl-rings .v")].map(el=>({width:getComputedStyle(el).width,after:getComputedStyle(el,"::after").width,stroke:getComputedStyle(el).strokeDashoffset}))};
        },id);
        console.log(JSON.stringify({id,reducedMotion,...info}));
      }
    }
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
