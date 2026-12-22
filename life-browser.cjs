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
   assert.deepEqual(errors,[]);
   await page.close();
  }
  console.log('OK: escritorio y móvil, proyecto y cobro único, compra y colección sin afectar apuestas.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
