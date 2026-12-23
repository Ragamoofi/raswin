// Browser QA for original RasWin bonus presentation. Uses only isolated practice, never account data.
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve('web'),mime={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
const server=http.createServer((req,res)=>{
 const target=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]==='/'?'/vida-beta.html':req.url.split('?')[0]));
 if(!target.startsWith(root+path.sep)||!fs.existsSync(target)){res.writeHead(404);res.end();return}
 res.setHeader('Content-Type',mime[path.extname(target)]||'application/octet-stream');fs.createReadStream(target).pipe(res)
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({headless:true});
 try{
 for(const viewport of [{width:1920,height:921},{width:390,height:844}]){
  const page=await browser.newPage({viewport}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:'+server.address().port+'/vida-beta.html');
  const setup=()=>{state.mute=true;reelPref='off';gameDelay=ms=>Math.min(ms,80);window.qaAuto=setInterval(()=>{document.querySelector('.bonusIntro,.bigwin')?.click()},50)};
  await page.evaluate(setup);
  await page.evaluate(()=>{
   play(3);let calls=0;fresh=()=>{calls++;return calls===1?[...Array(8).fill(0),...Array(6).fill(7),...Array.from({length:16},(_,i)=>1+i%6)]:[...Array(8).fill(0),...Array.from({length:22},(_,i)=>1+i%6)]};
   bombRoll=()=>[2,3];
   const original=bombDrop;window.qaFirstBomb=false;window.qaBonusErrors=[];
   bombDrop=async function(vals,hot,winning){await original(vals,hot,winning);if(!window.qaFirstBomb){window.qaFirstBomb=true;await new Promise(r=>setTimeout(r,700))}};
   const hl=highlight;highlight=async function(r,f,p){if(r.pay&&document.querySelector('.mBomb'))window.qaBombBeforeWin=true;return hl(r,f,p)};
   window.qaDone=false;runSlot(true).then(()=>window.qaDone=true).catch(e=>window.qaBonusErrors.push(String(e)));
  });
  await page.waitForFunction(()=>window.qaFirstBomb,{},{timeout:30000});
  const hud=page.locator('#rwBonusHud');assert.match(await hud.innerText(),/Dulce Explosión/);
  assert.match(await hud.locator('[data-key="Bombas del giro"]').innerText(),/[235]×/);
  assert(await page.locator('.mBomb').count()>0);
  // Geometry and visibility — capture the actual bonus panel with a revealed token.
  let box=await hud.boundingBox(),mx=await page.locator('#matrix').boundingBox();assert(box&&mx&&box.width>100&&box.y+box.height<=mx.y+3);
  await page.screenshot({path:'web/qa-vida-dulce-'+viewport.width+'.png'});
  await page.waitForFunction(()=>window.qaDone||window.qaBonusErrors.length,{},{timeout:60000});assert.deepEqual(await page.evaluate(()=>window.qaBonusErrors),[]);
  assert.equal(await page.evaluate(()=>window.qaBombBeforeWin),true);
  assert.equal(await page.evaluate(()=>state.cash),0);
  await page.reload();await page.evaluate(setup);
  await page.evaluate(()=>{
   play(20);window.qaDone=false;window.qaBonusErrors=[];window.qaEnergy=[];
   const fn=phoenixHud;phoenixHud=function(f,c,s,p,v,a){fn(f,c,s,p,v,a);if(f)window.qaEnergy.push({c,v,s,p,a})};
   runSlot(true).then(()=>window.qaDone=true).catch(e=>window.qaBonusErrors.push(String(e)));
  });
  await page.waitForFunction(()=>window.qaEnergy.some(e=>e.c>0)&&document.querySelector('#rwBonusHud'),{},{timeout:30000});
  assert.match(await page.locator('#rwBonusHud').innerText(),/Energía acumulada/);
  await page.screenshot({path:'web/qa-vida-fenix-'+viewport.width+'.png'});
  await page.waitForFunction(()=>window.qaDone||window.qaBonusErrors.length,{},{timeout:60000});
  const energy=await page.evaluate(()=>window.qaEnergy);assert(energy.some(x=>x.c>0));assert(energy.every((x,i)=>!i||x.c>=energy[i-1].c));
  assert.deepEqual(await page.evaluate(()=>window.qaBonusErrors),[]);assert.equal(await page.evaluate(()=>state.cash),0);

  // A dedicated geometry regression: the train must not shrink under the HUD.
  await page.reload();await page.evaluate(setup);
  await page.evaluate(()=>{
   play(58);window.qaDone=false;window.qaBonusErrors=[];window.qaHoldReady=false;
   const old=holdSpin;holdSpin=async function(){if(!window.qaHoldReady){window.qaHoldReady=true;await new Promise(r=>setTimeout(r,1200))}return old.apply(this,arguments)};
   window.qaManual=setInterval(()=>document.querySelector('#go.nextSpin')?.click(),60);
   runSlot(true).then(()=>window.qaDone=true).catch(e=>window.qaBonusErrors.push(String(e)));
  });
  await page.waitForFunction(()=>window.qaHoldReady&&document.querySelector('#rwBonusHud.rwHoldActive .rwHoldAmount strong')?.textContent,{},{timeout:30000});
  await page.waitForTimeout(200);
  const geo=await page.evaluate(()=>{const rect=id=>{const r=document.getElementById(id).getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,bottom:r.bottom}};return {hud:rect('rwBonusHud'),matrix:rect('matrix'),stage:rect('stage')}});
  console.log('LAYOUT TREN',viewport.width,JSON.stringify(geo));
  assert(geo.hud.bottom<=geo.matrix.y+3,'HUD superpuesto al tablero');
  assert(geo.hud.height<=90,'HUD volvió a ocupar demasiado espacio');
  assert(geo.matrix.width>=Math.min(geo.stage.width*.65,440),'Tablero del tren demasiado pequeño');
  assert(geo.matrix.height>geo.hud.height*2.3,'El tablero debe dominar visualmente');
  await page.screenshot({path:'web/qa-vida-tren-'+viewport.width+'.png'});
  await page.waitForFunction(()=>window.qaDone||window.qaBonusErrors.length,{},{timeout:60000});
  assert.deepEqual(await page.evaluate(()=>window.qaBonusErrors),[]);assert.equal(await page.evaluate(()=>state.cash),0);
  assert.deepEqual(errors,[]);await page.close()
 }
 console.log('OK: las bombas aparecen antes del premio, energía del Fénix no se reinicia, HUD visible y saldo intacto en escritorio/móvil.');
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
