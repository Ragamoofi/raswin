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
   await page.locator('[data-rw-open="career"]').click();
   assert.equal(await page.locator('.rwJob').count(),6);
   await page.locator('[data-rw-job="barrio"]').click();
   for(const [i,n] of [0,0,1].entries())await page.locator('input[name="rw-opt-'+i+'"][value="'+n+'"]').check();
   await page.locator('[data-rw-submit]').click();
   assert.match(await page.locator('.rwResult').innerText(),/Recibiste/);
   const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('rayo1')));
   assert.equal((await read()).cash,90000);
   await page.locator('[data-rw-submit]').click();
   assert.equal((await read()).cash,90000);
   await page.locator('.vTabs button').filter({hasText:'Tienda'}).click();
   await page.locator('#vSearch').fill('G-Shock');
   await page.locator('#vc_gshock .vBuy').click();
   await page.locator('#vc_gshock .vYes').click();
   await page.locator('.vWin button').filter({hasText:'Ver en Mi vida'}).click();
   assert.match(await page.locator('.rwGoals').innerText(),/1 de 235/);
   const state=await read();assert.equal(state.cash,0);assert.equal(state.stats.bet,0);assert.equal(state.items[0].id,'gshock');
   await page.screenshot({path:'web/qa-vida-'+viewport.width+'.png',fullPage:true});
   // Estudio con el bien adquirido mediante el flujo real anterior.
   await page.locator('[data-rw-studio]').click();
   await page.locator('[data-rw-select="slot"][data-key="display"]').selectOption('gshock');
   await page.locator('[data-rw-cmd="theme"][data-value="calido"]').click();
   assert.match(await page.locator('.rwDecorSlot').filter({hasText:'Vitrina personal'}).locator('select').inputValue(),/^gshock$/);
   const readStudio=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('raswin.studio.v1:rayo1')));
   assert.equal((await readStudio()).rooms.starter.theme,'calido');
   await page.locator('.vTabs button').filter({hasText:'Tienda'}).click();
   await page.locator('#vSearch').fill('Kia Morning');
   await page.locator('#vc_morning .rwWishlistBtn').click();
   await page.locator('.vTools button').filter({hasText:'Mi lista'}).click();
   assert.match(await page.locator('.rwStudioCards').innerText(),/Morning/);
   // Fixture únicamente local y aislada: bienes de muestra para cubrir todos los espacios.
   await page.evaluate(()=>{
    const s=JSON.parse(localStorage.getItem('rayo1'));
    for(const id of ['mediagua','nespresso','kindle','rembrandt','morning','swift','golden','lolla','completos'])s.items.push({id,t:123,p:0});
    localStorage.setItem('rayo1',JSON.stringify(s));
   });
   await page.reload();
   await page.locator('#rwSync[data-mode="error"]').waitFor({timeout:15000});
   await page.locator('[data-rw-open="vida"]').click();
   await page.locator('[data-rw-studio]').click();
   assert.equal(await page.locator('[data-rw-select="slot"][data-key="display"]').inputValue(),'gshock');
   await page.locator('[data-rw-select="home"]').selectOption('mediagua');
   await page.locator('[data-rw-select="slot"][data-key="living"]').selectOption('nespresso');
   await page.screenshot({path:'web/qa-vida-estudio-'+viewport.width+'.png',fullPage:true});
   await page.locator('[data-rw-view="garage"]').click();
   await page.locator('.rwStudioCards [data-rw-cmd="garage"][data-id="morning"]').click();
   await page.locator('[data-route-for="morning"]').selectOption('montana');
   await page.locator('[data-rw-drive="morning"]').click();
   assert.match(await page.locator('.rwStudioJournal').innerText(),/Cordillera/);
   await page.screenshot({path:'web/qa-vida-garage-'+viewport.width+'.png',fullPage:true});
   await page.locator('[data-rw-view="pets"]').click();
   await page.locator('[data-pet-name="golden"]').fill('Luna');
   await page.locator('[data-rw-name="golden"]').click();
   await page.locator('[data-rw-cmd="pet"][data-id="golden"][data-value="juego"]').click();
   assert.match(await page.locator('.rwStudioCards').innerText(),/Luna/);
   await page.locator('[data-rw-view="album"]').click();
   await page.locator('[data-caption="lolla"]').fill('Recuerdo virtual');
   await page.locator('[data-rw-caption="lolla"]').click();
   assert.equal((await readStudio()).captions.lolla,'Recuerdo virtual');
   await page.locator('[data-rw-view="business"]').click();
   await page.locator('[data-rw-select="plan"][data-id="completos"]').selectOption('operacion');
   assert.equal((await readStudio()).plans.completos,'operacion');
   assert.equal((await read()).cash,0);
   assert.equal((await read()).stats.bet,0);
   // Beta pública: usa el mismo origen web, pero un almacenamiento aislado y cero llamadas a Firebase.
   const normal=await page.evaluate(()=>localStorage.getItem('rayo1'));
   const betaRequests=[];page.on('request',req=>{if(/firebasejs|firebaseio|firebaseapp/.test(req.url()))betaRequests.push(req.url())});
   await page.goto('http://127.0.0.1:'+server.address().port+'/vida-beta.html');
   await page.locator('#rwBetaBanner').waitFor();
   await page.locator('#rwBetaDemo').click();
   const readBeta=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('rayo1:vida-beta')));
   assert.equal((await readBeta()).cash,500000);
   await page.locator('[data-rw-studio]').click();
   await page.locator('[data-rw-view="business"]').click();
   await page.locator('[data-rw-business="completos"]').click();
   assert.equal(await page.locator('[data-rw-biz-stage="servicio"]').isDisabled(),true);
   await page.locator('[data-rw-biz-stage="apertura"]').click();
   for(const [i,n] of [0,1,1].entries())await page.locator('input[name="rw-biz-'+i+'"][value="'+n+'"]').check();
   await page.locator('[data-rw-biz-submit]').click();
   assert.match(await page.locator('.rwResult').innerText(),/Recibiste/);
   assert.equal((await readBeta()).cash,680000);
   await page.locator('[data-rw-biz-submit]').click();
   assert.equal((await readBeta()).cash,680000);
   assert.equal((await readBeta()).stats.bet,0);
   assert.equal(await page.evaluate(()=>localStorage.getItem('rayo1')),normal);
   assert.deepEqual(betaRequests,[]);
   await page.screenshot({path:'web/qa-vida-beta-'+viewport.width+'.png',fullPage:true});
   assert.deepEqual(errors,[]);
   await page.close();
  }
  console.log('OK: escritorio y móvil, proyecto y cobro único, compra, colección y estudio sin afectar saldo ni apuestas.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
