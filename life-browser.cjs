// Prueba integral aislada. Requiere Playwright y un build web previo.
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve('web'),mime={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
const server=http.createServer((req,res)=>{
 const target=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]==='/'?'/index.html':req.url.split('?')[0]));
 if(!target.startsWith(root+path.sep)||!fs.existsSync(target)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',mime[path.extname(target)]||'application/octet-stream');fs.createReadStream(target).pipe(res);
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({headless:true});
 try{
  for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
   const page=await browser.newPage({viewport});
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.route('https://www.gstatic.com/firebasejs/**',route=>route.abort());
   await page.goto('http://127.0.0.1:'+server.address().port);
   await page.locator('#rwSync[data-mode="error"]').waitFor({timeout:15000});
   assert.equal(await page.locator('.rwHero h1').innerText(),'Tu vida, tus decisiones.');
   const normal=await page.evaluate(()=>localStorage.getItem('rayo1'));
   const betaRequests=[];page.on('request',req=>{if(/firebasejs|firebaseio|firebaseapp/.test(req.url()))betaRequests.push(req.url())});
   await page.goto('http://127.0.0.1:'+server.address().port+'/vida-beta.html');
   await page.locator('#rwBetaBanner').waitFor();
   await page.locator('#rwBetaDemo').click();
   const readBeta=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('rayo1:vida-beta')));
   assert.equal((await readBeta()).cash,500000);
   await page.locator('[data-rw-studio]').click();
   assert.equal(await page.locator('.rwDecorGrid').evaluate(el=>getComputedStyle(el).display),'grid');
   await page.screenshot({path:'web/qa-vida-estudio-'+viewport.width+'.png',fullPage:true});
   await page.locator('[data-rw-view="business"]').click();
   await page.locator('[data-rw-enterprise="rent"][data-id="kiosco"]').click();
   assert.equal((await readBeta()).cash,180000);
   await page.locator('[data-rw-enterprise="hire"][data-id="kiosco"]').click();
   await page.locator('[data-rw-enterprise="start"][data-id="kiosco"]').click();
   assert.equal((await readBeta()).cash,80000);
   await page.locator('[data-rw-biz-sim]').click();
   await page.locator('[data-rw-enterprise="collect"]').click();
   assert.equal((await readBeta()).cash,85000);
   assert.equal(await page.locator('[data-rw-enterprise="collect"]').isDisabled(),true);
   assert.equal((await readBeta()).stats.bet,0);
   await page.screenshot({path:'web/qa-vida-beta-'+viewport.width+'.png',fullPage:true});
   assert.equal(await page.evaluate(()=>localStorage.getItem('rayo1')),normal);
   assert.deepEqual(betaRequests,[]);
   // Verify that the real reel renderer creates moving strips, not just symbols.
   await page.reload();
   await page.evaluate(()=>{const original=Element.prototype.animate;window.qaReels=[];Element.prototype.animate=function(...args){const a=original.apply(this,args);if(this.classList.contains('reelStrip'))window.qaReels.push({keyframes:args[0],duration:args[1].duration});return a};play(0)});
   await page.locator('#go').click();
   await page.waitForFunction(()=>window.qaReels.length>0,{},{timeout:15000});
   assert(await page.evaluate(()=>window.qaReels.some(a=>a.duration>0&&a.keyframes[0].transform!==a.keyframes[1].transform)));
   await page.waitForFunction(()=>document.querySelectorAll('.reelBox').length===0,{},{timeout:20000});
   assert.deepEqual(errors,[]);
   await page.close();
  }
  console.log('OK: escritorio y móvil, negocios, cobro único, estudio restaurado y rodillos animados.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
