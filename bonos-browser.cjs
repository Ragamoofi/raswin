const fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{chromium}=require('playwright')
const catalog=require('./catalogo-maquinas.json'),url=pathToFileURL(path.resolve('web/index.html')).href
const html=require('./vertice-preview.cjs').preview(fs.readFileSync('web/index.html','utf8'))
async function main(){
 const browser=await chromium.launch({channel:'chrome',args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']})
 const pending=catalog.filter(r=>!process.argv[2]||process.argv.slice(2).includes(String(r.id))),results=[]
 try{await Promise.all(Array.from({length:5},async()=>{
 while(pending.length){
 const {id,name}=pending.shift()
 const page=await browser.newPage({viewport:{width:id%2?390:1366,height:900}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 try{
 await page.route(url,r=>r.fulfill({contentType:'text/html',body:html}))
 await page.goto(url)
 await page.evaluate(id=>{
 play(id);state.mute=true;turbo=true
 const timeout=window.setTimeout
 window.setTimeout=(f,ms,...args)=>timeout(f,Math.min(ms,Math.max(1,ms*.008)),...args)
 },id)
 let paths=1
 for(let variant=0;variant<paths;variant++){
 const balance=await page.evaluate(()=>state.cash)
 await page.evaluate(v=>{
 window.qa={width:1,labels:[]}
 if(window.qaAuto===undefined){
  window.qaAuto=autoPick
  autoPick=(title,labels)=>{
   qa.width=Math.max(qa.width,labels.length)
   const original=Math.random
   try{Math.random=()=>((qa.variant%labels.length)+.5)/labels.length;return qaAuto(title,labels)}finally{Math.random=original}
  }
 }
 qa.variant=v
 if(g===18){qa.width=3;LUCK.dial=[[1,0],[0,1],[0,0]][v%3]}
 if([19,26,27].includes(g)){qa.width=2;LUCK[{19:'pads',26:'forge',27:'disco'}[g]]=v%2}
 if(g===36){
  qa.width=9
  const sectors=[0,3,7,1,2,5,13,3,7]
  const basePick=window.qaPick||(window.qaPick=pick)
  pick=weights=>weights.length===WH36.length&&weights.every((w,i)=>w===WH36[i][2])?sectors[v]:basePick(weights)
 }
 const timer=setInterval(()=>{
 const opening=document.querySelector('.bonusTrigger');if(opening)qa.opening=opening.textContent;document.querySelector('.bigwin')?.click()
 let buttons=[...document.querySelectorAll('#decide button:enabled,.vAsk button:enabled,.vCandyExit:enabled,#matrix [data-i]:enabled,.vault button:enabled')]
 if(buttons.length){qa.width=Math.max(qa.width,buttons.length);const select=g===36&&buttons[0]?.textContent==='Al azar'&&v>2?0:v;const target=buttons[select%buttons.length];qa.labels.push(target.textContent.trim());target.click()}
 else document.querySelector('#go.nextSpin:enabled')?.click()
 },20)
 qa.timer=timer;qa.trigger=INFO[g].trig;qa.rules=INFO[g].bonus;$('preview').click()
 },variant)
 await page.waitForFunction(()=>!busy&&$('msg').textContent.includes('saldo sin cambios'),null,{timeout:35000,polling:75})
 const row=await page.evaluate(()=>{clearInterval(qa.timer);return {opening:qa.opening,trigger:qa.trigger,rules:qa.rules,message:document.getElementById("msg").textContent,options:qa.width,choices:qa.labels,prize:$('payout').textContent,balance:state.cash}})
 if(!row.message.includes(row.prize)||!row.trigger||!row.rules)throw Error(JSON.stringify(row));if(row.balance!==balance||errors.length)throw Error(errors.join(';')||'saldo modificado')
 paths=Math.max(paths,row.options)
 results.push({id,name,variant,...row})
 }
 console.log(id,name,paths,'OK')
 }catch(e){console.log('ERROR',id,e.message,errors.join(','));results.push({id,name,error:e.message,errors});process.exitCode=1}finally{await page.close()}
 }
 }))}
 finally{await browser.close();fs.writeFileSync('bonos-verificados'+(process.argv[2]?'-'+process.argv.slice(2).join('-'):'')+'.json',JSON.stringify(results,null,2))}
}
main().catch(console.error)
