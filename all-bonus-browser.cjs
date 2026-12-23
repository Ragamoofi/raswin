// Recorre las 73 máquinas originales en práctica, sin tocar la cartera.
// Acelera exclusivamente los tiempos de espera y las transiciones en QA.
const assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright');
const root=path.resolve('web'),list=require('./catalogo-maquinas.json'),mime={'.html':'text/html; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
const server=http.createServer((req,res)=>{const p=path.resolve(root,'.'+decodeURIComponent(req.url.split('?')[0]));if(!p.startsWith(root+path.sep)||!fs.existsSync(p)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',mime[path.extname(p)]||'application/octet-stream');fs.createReadStream(p).pipe(res)});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));const b=await chromium.launch({headless:true});const url='http://127.0.0.1:'+server.address().port+'/vida-beta.html',out=[];
 try{
  const workers=Array.from({length:4},(_,worker)=> (async()=>{
   const page=await b.newPage({viewport:worker%2?{width:390,height:844}:{width:1280,height:900}});
   for(const row of list.filter((_,i)=>i%4===worker)){
    const errors=[],onError=e=>errors.push(e.message);page.on('pageerror',onError);
    try{
     await page.goto(url);await page.evaluate(id=>{
      state.mute=true;gameDelay=ms=>Math.min(ms,22);reelPref='off';
      const anim=Element.prototype.animate;Element.prototype.animate=function(frames,opts){return anim.call(this,frames,typeof opts==='number'?Math.min(opts,60):{...opts,duration:Math.min(60,opts?.duration||60),delay:0})};
      play(id);window.qaDone=false;window.qaError='';window.qaSeen=0;window.qaMetrics=0;window.qaPin=0;window.qaHold=0;window.qaHoldReels=0;if([7,29,53,54,58,67].includes(id)){const set=rwHoldSet;rwHoldSet=function(values,cap,left,phase,delta,factor=1,extra=0){set.apply(this,arguments);if(!rwHoldState)return;const expected=money(Math.floor((rwHoldValue(values)*factor+extra)*(unit||1)));if(document.querySelector('.rwHoldAmount strong')?.textContent!==expected)throw Error('Acumulado mostrado distinto del motor');if(rwHoldState.count>cap||left<0||left>3)throw Error('Estado hold inválido');window.qaHold++};const spin=holdSpin;holdSpin=async function(ids,last,opts){if(!ids.length||window.qaHoldReels)return spin(ids,last,opts);const pref=reelPref,fastAnim=Element.prototype.animate;reelPref='on';Element.prototype.animate=anim;try{const task=spin(ids,last,opts),boxes=[...document.querySelectorAll('#matrix .reelBox')];if(boxes.length!==ids.length)throw Error('Las casillas libres no giran: '+boxes.length+'/'+ids.length);const strip=boxes.at(-1)?.querySelector('.reelStrip'),before=getComputedStyle(strip).transform;let moved=false;for(let k=0;k<12&&!moved;k++){await new Promise(r=>setTimeout(r,40));moved=strip.isConnected&&getComputedStyle(strip).transform!==before}if(!moved)throw Error('No se ve desplazamiento del rodillo hold');window.qaHoldReels=boxes.length;await task}finally{reelPref=pref;Element.prototype.animate=fastAnim}}}if(id===73){const pin=vPinball;vPinball=async function(f){const title=document.querySelector('.rwBonusMoment b')?.textContent,slot=document.querySelector('[data-key="Casillero"] strong')?.textContent;if(!title?.includes('en juego')||slot!=='—')throw Error('La bola reveló su resultado antes de caer');window.qaPin++;return pin(f)}}
      window.qaAuto=setInterval(()=>{
       if(document.querySelector('#rwBonusHud')){window.qaSeen++;window.qaMetrics=Math.max(window.qaMetrics,document.querySelectorAll('#rwBonusHud .rwBonusStats>div').length)}
       const sels=['.bonusIntro','.bigwin','#go.nextSpin','.vCandyExit','.vAsk button:not([disabled])','#decide button:not([disabled])','#matrix button:not([disabled])'];
       for(const sel of sels){const el=document.querySelector(sel);if(el&&el.getClientRects().length&&!el.disabled){el.click();break}}
      },35);
      runSlot(true).then(()=>{window.qaDone=true}).catch(e=>{window.qaError=String(e?.stack||e)});
     },row.id);
     await page.waitForFunction(()=>window.qaDone||window.qaError,{},{timeout:70000});
     const result=await page.evaluate(()=>({error:window.qaError,seen:window.qaSeen,metrics:window.qaMetrics,cash:state.cash,pin:window.qaPin,hold:window.qaHold,holdReels:window.qaHoldReels}));
     assert.equal(result.error,'');assert.deepEqual(errors,[]);assert.equal(result.cash,0);
     if(row.id===73)assert(result.pin>0,'No se probó el rebote');if([7,29,53,54,58,67].includes(row.id)){assert(result.hold>0,'Falta panel de acumulación');assert(result.holdReels>0,'No se comprobó movimiento hold')}else if(row.id>=37){assert(result.seen>0,'HUD no apareció');assert(result.metrics>=2,'Faltan contadores')}
     out.push({id:row.id,ok:true,...result});console.log('OK bono',row.id,row.name,result.metrics);
    }catch(e){out.push({id:row.id,ok:false,error:String(e),pageErrors:errors});console.log('FALLO bono',row.id,row.name,String(e),errors)}
    finally{page.off('pageerror',onError)}
   }
   await page.close()
  })());await Promise.all(workers);
  console.log('Resultado de bonos:',JSON.stringify(out.sort((a,b)=>a.id-b.id)));assert.equal(out.length,list.length);assert.equal(out.filter(x=>!x.ok).length,0,'Hay bonos pendientes');
 }finally{await b.close();server.close()}
})().catch(e=>{console.error(e);server.close();process.exitCode=1});
