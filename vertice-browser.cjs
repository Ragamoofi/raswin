// Prácticas en navegador aislado. Instalar playwright o definir NODE_PATH.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),assert=require('assert/strict')
const dir=fs.mkdtempSync(path.join(require('os').tmpdir(),'vertice-qa-')),results=[]
const html=require('./vertice-preview.cjs').preview(fs.readFileSync('web/index.html','utf8'))
assert(html.includes('VERT.forEach'),'Ejecuta node build.cjs --web con Vértice incluido')
console.log(dir)
async function run(browser,id){
 const p=await browser.newPage({viewport:id%2?{width:1440,height:900}:{width:390,height:844}})
 try{
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);console.error(id,e.message)})
 await p.addInitScript(fast=>window.fastQA=fast,process.env.FAST==='1')
 await p.route('**/web/index.html',route=>route.fulfill({contentType:'text/html',body:html}))
 await p.goto(require('url').pathToFileURL(path.resolve('web/index.html')).href)
 await p.evaluate(id=>{
  state.mute=false;play(id)
  window.testRun={turns:0,choices:[],balance:state.cash,clicks:0,frames:0,sounds:[],end:false}
  document.addEventListener('click',e=>{if(e.target.matches('#go.nextSpin'))testRun.clicks++},true)
  const t=testRun,old=vDrama,start=vStep,timeout=setTimeout
  t.hud=0
  const right=vRight
  vRight=(s,f)=>{
   right(s,f)
   const box=$('triesBox')
   if(!box||Number(box.querySelector('b').textContent)!==s.left)throw Error('Contador incorrecto')
   if((s.k===1||s.k===10)&&s.t&&box.querySelector('strong').textContent!=='×'+vSum(Object.values(s.fixed)))throw Error('Suma incorrecta')
   if(f?.wins&&[2,11,13,19].includes(s.k)&&box.querySelector('strong').textContent!=='×'+f.factor)throw Error('Factor incorrecto')
   if(document.querySelector('.vMoment,.vPrompt')||$('vTrack'))throw Error('Marcador izquierdo')
   t.hud++
  }
  if(window.fastQA)window.setTimeout=(fn,ms,...args)=>timeout(fn,ms*.32,...args)
  vStep=(...args)=>{const out=start(...args);t.total=(t.total||0)+out.at(-1).pay;t.turns++;t.end=args[0].left===0;return out}
  vDrama=(...args)=>{
   old(...args);t.frames++
   if(!t.tap&&audioBus){
    t.tap=ctx.createScriptProcessor(4096,2,1)
    t.tap.onaudioprocess=e=>{if(t.sounds.length<ctx.sampleRate*1.15)t.sounds.push(...e.inputBuffer.getChannelData(0))}
    audioBus.connect(t.tap);t.tap.connect(ctx.destination);t.rate=ctx.sampleRate
   }
  }
 },id)
 await p.locator('#preview').evaluate(el=>el.click())
 await p.locator('.vOpening .vExample').waitFor({state:'visible',timeout:20000})
 await p.waitForFunction(()=>{const b=document.querySelector('.vAsk button:enabled,.vCandyExit:enabled');if(b&&!testRun.frames){testRun.choices.push(b.querySelector('b').textContent);b.click()}if(!testRun.frames)document.querySelector('#go.nextSpin')?.click();return testRun.frames>0},null,{timeout:30000})
 await p.waitForFunction(()=>document.querySelector('#matrix')?.dataset.turn==='1',null,{polling:25,timeout:20000})
 await p.waitForTimeout(345)
 await p.screenshot({path:path.join(dir,id+'.jpg'),quality:82})
 await p.waitForFunction(()=>{
   const t=testRun,b=document.querySelectorAll('.vAsk button:enabled,.vCandyExit:enabled')
   if(b.length){let x=b[t.choices.length%b.length];t.choices.push(x.querySelector('b').textContent);x.click()}
   else document.querySelector('#go.nextSpin')?.click()
   return t.end&&$('msg').textContent.includes('saldo sin cambios')
 },null,{timeout:360000,polling:85})
 const data=await p.evaluate(()=>{const {tap,sounds,rate,...rest}=testRun;return {...rest,finalBalance:state.cash,name:names[g],pcm:sounds.filter((_,i)=>i%Math.round(rate/16000)===0).map(x=>Math.round(Math.max(-1,Math.min(1,x))*32767))}})
 assert(!errors.length,errors.join(','))
 const {pcm,...result}=data;assert(pcm.some(x=>Math.abs(x)>15),'silencio')
 fs.writeFileSync(path.join(dir,id+'.raw'),Buffer.from(new Int16Array(pcm).buffer))
 assert.equal(result.balance,result.finalBalance)
 assert.equal(result.turns,result.clicks+(id===63?0:result.choices.length));assert(result.hud>result.turns);assert.equal(await p.locator('#triesBox').count(),0)
 results.push({...result,id})
 console.log(id,JSON.stringify(result))
 }finally{await p.close()}
}
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--autoplay-policy=no-user-gesture-required']})
 try{
 const ids=process.argv.slice(2).map(Number);if(!ids.length)for(let i=57;i<=76;i++)ids.push(i)
 await Promise.all(Array.from({length:6},async()=>{while(ids.length){const id=ids.shift();try{await run(browser,id)}catch(e){console.error(id,e.message.slice(0,250));process.exitCode=1}}}))
 if(results.length===20)require('./vertice-report.cjs')(dir,results,process.env.FAST==='1')
 }finally{await browser.close()}
})()

