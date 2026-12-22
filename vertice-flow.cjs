// Contrato de liquidación, simulación sin DOM. La vista se prueba aparte en navegador.
const fs=require('node:fs'),assert=require('node:assert/strict')
let seed=733,sum=0
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
const games=[],names=[],INFO={},BUY={},hMusic=[],unit=1000
const node={classList:{add(){},remove(){}},replaceChildren(){},querySelector(){return null},append(){}}
const document={createElement:()=>({})},$=()=>node
let g,autoLeft,practice,settled,last,unlocked,turn
const skip=()=>{},triesHide=skip,cue=skip,splash=skip,fxBonusReset=skip,wait=skip,note=skip,announce=skip,money=String
function vManual(n){assert(n>turn);turn=n}
function choose(t,labels){return rnd(labels.length)}
function lock(active){unlocked=!active}
function finish(amount){assert.equal(settled,null);settled=amount;lock(false)}
function counter(x){assert(x>=last);last=x}
function highlight(x){assert(x.lit&&x.groups);assert.equal(x.pay,x.groups.reduce((v,t)=>v+t.n,0))}
eval(['vertice-engine.js','vertice.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
vPaint=f=>{assert(f.boards.every(b=>b.length===20));assert(f.hot.every(i=>i<f.boards.length*20))}
vRight=skip;vDrama=skip;vPinball=skip;vDecision=(s,opt)=>choose(opt[0],opt.slice(1));vBegin=vEnd=vSettled=vResolve=vFeaturePay=skip
;(async()=>{
for(g=57;g<=76;g++){
 assert(INFO[g].bonus&&BUY[g]&&hMusic[g-37])
 for(let j=0;j<120;j++){
  const demo=j%3===0,buy=j%3===1
  practice=demo;settled=null;last=0;turn=0;unlocked=false
  await vRun(demo,buy)
  assert(unlocked&&!practice)
  assert.equal(settled,demo?null:last*unit)
  if(demo||buy)assert(last>=0)
  sum++
 }
}
console.log(sum,'rondas de interfaz simuladas OK')
})().catch(e=>{console.error(e);process.exitCode=1})`)


