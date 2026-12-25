const assert=require('node:assert/strict');
const {chromium}=require('playwright');
require('node:fs').mkdirSync('home-review-screenshots',{recursive:true});
const host='http://127.0.0.1:4362';
(async()=>{
 const browser=await chromium.launch({args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
 for(const [locale,width,height] of [['de',1440,900],['de',390,844],['en',320,780]]){
  const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce',serviceWorkers:'block'});
  await page.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin!==host||r.request().method()!=='GET')return r.abort(); if(u.pathname==='/api/health')return r.fulfill({status:200,json:{ok:true}});return r.continue()});
  await page.addInitScript(()=>{localStorage.setItem('cookie_consent','essential');localStorage.setItem('analytics_enabled','false')});
  assert.equal((await page.goto(host+'/'+locale,{waitUntil:'domcontentloaded'})).status(),200);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  assert.ok(await page.locator('[data-world-art]').evaluate(async e=>{await e.decode();return e.naturalWidth>0}));
  const nav=page.locator('#system nav');
  assert.equal(await nav.getByRole('link').count(),2);
  for(const a of await nav.getByRole('link').all()){const b=await a.boundingBox(); assert.ok(b.height>=44);}
  assert.deepEqual(await nav.getByRole('link').evaluateAll(as=>as.map(a=>a.getAttribute('href'))),['/'+locale+'/os',locale==='de'?'/mora':'/en/mora']);
  assert.ok(!(await page.locator('#blick a').count()));
  await page.locator('#system').screenshot({path:'home-review-screenshots/system-'+locale+'-'+width+'.png'});
  const stages=page.locator('#atelier [role="group"]');
  const photo=page.locator('#atelier figure');
  const groupTop=(await stages.boundingBox()).y,photoTop=(await photo.boundingBox()).y;
  if(width<761) assert.ok(groupTop<photoTop);
  const files=['ink-yori-desk.webp','ink-dawn.webp','ink-yori-ledger.webp'];
  for(let stage=0; stage<files.length; stage++){
    await stages.getByRole('button').nth(stage).click();
    assert.equal(await stages.getByRole('button').nth(stage).getAttribute('aria-pressed'),'true');
    const art=photo.locator('img');
    await art.scrollIntoViewIfNeeded();
    await page.waitForFunction(({filename})=>{
      const img=document.querySelector('#atelier figure img');
      if(!img||!img.currentSrc.includes(filename)||!img.complete||img.naturalWidth<=0||img.naturalHeight<=0)return false;
      const rect=img.getBoundingClientRect();
      if(rect.width<=0||rect.height<=0)return false;
      for(let node=img;node;node=node.parentElement){
        const css=getComputedStyle(node);
        if(Number(css.opacity)<.95||css.visibility!=='visible'||css.display==='none')return false;
      }
      return true;
    },{filename:files[stage]});
    await art.evaluate(async img=>{await img.decode();await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
    const capture=await art.evaluate(img=>({src:img.currentSrc,width:img.naturalWidth,height:img.naturalHeight,opacity:getComputedStyle(img).opacity}));
    assert.ok(capture.src.includes(files[stage])&&capture.width>0&&capture.height>0&&Number(capture.opacity)>=.95);
    console.log('ART',locale,width,stage+1,capture);
    await page.locator('#atelier').screenshot({path:'home-review-screenshots/atelier-'+locale+'-'+width+'-stage-'+(stage+1)+'.png'});
  }
  assert.equal(await page.getByText('Nordlicht · Reel 04',{exact:true}).count(),1);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
  await page.locator('#atelier').screenshot({path:'home-review-screenshots/atelier-'+locale+'-'+width+'.png'});
  await page.locator('#studio').scrollIntoViewIfNeeded();
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await page.evaluate(()=>window.scrollTo(0,0));
  await page.screenshot({path:'home-review-screenshots/home-'+locale+'-'+width+'.png',fullPage:true});
  console.log('PASS',locale,width,height);
  await page.close();
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
