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
   assert.equal((await readBeta()).cash,3000000);
   await page.locator('[data-rw-studio]').click();
   assert.equal(await page.locator('.rwDecorGrid').evaluate(el=>getComputedStyle(el).display),'grid');
   await page.screenshot({path:'web/qa-vida-estudio-'+viewport.width+'.png',fullPage:true});
   await page.locator('.vTabs button').filter({hasText:'Tienda'}).click();
   await page.locator('.rwRentTab').click();
   assert.equal(await page.locator('.rwBizSprite').count(),9);
   const img=await page.evaluate(async()=>{const i=new Image();i.src='arte/tienda/negocios-nuevos.png';await i.decode();return {w:i.naturalWidth,h:i.naturalHeight}});assert(img.w>500&&img.h>500);
   await page.locator('#rwRentZone').selectOption('centro');
   assert.match(await page.locator('.rwBizCard').filter({hasText:'Kiosco'}).innerText(),/363\.000/);
   await page.locator('#rwRentZone').selectOption('barrio');
   page.once('dialog',d=>d.accept());
   await page.locator('[data-rw-enterprise="rent"][data-id="kiosco"]').click();
   assert.equal((await readBeta()).cash,760000);
   await page.locator('[data-rw-enterprise="hire"][data-id="kiosco"]').click();
   assert.equal((await readBeta()).cash,660000);
   await page.locator('[data-rw-enterprise="start"][data-id="kiosco"]').click();
   assert((await readBeta()).cash<660000);
   await page.locator('[data-rw-biz-sim="month"]').click();
   assert.match(await page.locator('.rwBizTag').innerText(),/vencido/);
   const before=(await readBeta()).cash;const collect=page.locator('[data-rw-enterprise="collect"]');
   if(await collect.isEnabled())await collect.click();
   const cash=(await readBeta()).cash;assert(cash>=before);
   await page.locator('[data-rw-enterprise="renew"][data-id="kiosco"]').click();
   assert.equal((await readBeta()).cash,cash-220000);
   assert.equal((await readBeta()).stats.bet,0);
   await page.screenshot({path:'web/qa-vida-beta-'+viewport.width+'.png',fullPage:true});
   assert.equal(await page.evaluate(()=>localStorage.getItem('rayo1')),normal);
   assert.deepEqual(betaRequests,[]);
   // Real browser: reproduce Windows/browser reduced motion, then explicitly override.
   await page.emulateMedia({reducedMotion:'reduce'});
   await page.reload();
   await page.evaluate(()=>play(0));
   assert.match(await page.locator('#reelMotion').innerText(),/sin movimiento.*sistema/);
   assert.equal(await page.evaluate(()=>reelReduced()),true);
   await page.locator('#reelMotion').click();
   assert.equal(await page.evaluate(()=>reelReduced()),false);
   await page.reload();
   await page.evaluate(()=>play(0));
   assert.match(await page.locator('#reelMotion').innerText(),/animados/);
   await page.locator('#go').click();
   await page.locator('.reelBox').first().waitFor({state:'visible',timeout:15000});
   const motion=await page.evaluate(()=>new Promise(resolve=>{
    const seen=new Map();let visible=false,moving=false,frames=0;const until=performance.now()+850;
    function tick(now){
     for(const el of document.querySelectorAll('.reelStrip')){
      const r=el.parentElement.getBoundingClientRect();const real=[...el.children].some(c=>{const q=c.getBoundingClientRect();return q.bottom>r.top&&q.top<r.bottom&&q.right>r.left&&q.left<r.right&&getComputedStyle(c).visibility==='visible'&&getComputedStyle(c).opacity!=='0'});
      if(r.width>10&&r.height>10&&real){visible=true;const t=getComputedStyle(el).transform;if(seen.has(el)&&seen.get(el)!==t)moving=true;seen.set(el,t)}
     }
     frames++;if((moving&&frames>3)||now>=until)resolve({visible,moving,frames});else requestAnimationFrame(tick)
    }requestAnimationFrame(tick)
   }));
   assert(motion.visible&&motion.moving,'Los rodillos visibles deben desplazarse realmente entre fotogramas: '+JSON.stringify(motion));
   await page.locator('#matrix').screenshot({path:'web/qa-vida-rodillos-'+viewport.width+'.png',animations:'allow'});
   await page.waitForFunction(()=>document.querySelectorAll('.reelBox').length===0,{},{timeout:20000});
   assert.deepEqual(errors,[]);
   await page.close();
  }
  console.log('OK: escritorio y móvil, negocios, cobro único, estudio restaurado y rodillos animados.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
