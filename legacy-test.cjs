const assert=require('node:assert/strict')
const {source,names,legacyCatalog}=require('./legacy-source.cjs')
const catalog=require('./catalogo-maquinas.json')
assert.equal(catalog.length,73)
assert.equal(new Set(catalog.map(r=>r.id)).size,73)
for(let id=57;id<=76;id++)assert(catalog.some(row=>row.id===id))
let completed=0
process.on('beforeExit',()=>assert.equal(completed,legacyCatalog.length,'Recorrido de bonos incompleto'))
let g,seed=12345,locked,clicks,variant,last,trial
const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32)
Math.random=random
const rnd=n=>Math.floor(n*random()),window={H:true},state={mute:true}
const noop=()=>{},wait=noop,fxFlash=noop,fxShake=noop,fxExplode=noop,beep=noop,manualSpin=async()=>{assert(++clicks<100)},holdSpin=async()=>{},triesShow=()=>{},spinHud=()=>{},maxCap=async t=>Math.min(t,10000),bmRoll=()=>1,wolfRoll=()=>2,wolfVals=()=>{},WOLF_FULL=200,triesHide=()=>{},scExtraSpins=()=>0,scScale=(i,r)=>r,rareAdj=async x=>x,bombRoll=()=>[],bombDrop=async()=>{},SC_FACTOR={},SC_EXTRA=2,rareHit=0,RARE_CAP=10000,money=String,specialSymbol=()=>'',openChest=async n=>n
const sandboxPlay=false,busy=false,wasFree=false,turbo=false,calm=()=>true,bonusTiming=()=>false,freeBank=()=>({}),cancelAnimationFrame=noop
const setTimeout=fn=>fn(),lock=v=>locked=v
const box={append:noop,style:{},replaceChildren:noop,remove:noop,insertAdjacentHTML:noop,focus:noop,classList:{add:noop,remove:noop,toggle:noop},animate:()=>({currentTime:600,finished:Promise.resolve(),pause:noop}),querySelector:()=>box,querySelectorAll:()=>box.children,getBoundingClientRect:()=>({left:0,top:0})}
box.firstChild=box.firstElementChild=box
box.children=Array(84).fill(box)
const cashTunnel={dataset:{i:3},set onclick(fn){queueMicrotask(fn)}}
const originalQuery=box.querySelectorAll
box.querySelectorAll=s=>s==='[data-i]'?[cashTunnel]:originalQuery(s)
const document=box
document.createElement=()=>({...box})
const elements={feed:{...box,children:[],prepend:noop}},$=id=>id==='autoCfg'?null:(elements[id]??={...box})
eval(source+`
;(async()=>{
 note=cue=trace=sparks=splash=animateBoard=metalHit=slidePieces=noop
 counter=n=>{assert(Number.isFinite(n)&&n>=0);last=n}
 highlight=r=>assert(Number.isFinite(r.pay)&&r.pay>=0)
 choose=async(title,labels)=>{
  assert(labels.length>0&&labels.every(Boolean),g+' '+title)
  if(g>=35)return variant
  return trial%labels.length
 }
 const board0=[...Array(8).fill(0),...Array.from({length:22},(_,i)=>1+i%7)];
 const plan=candyPlan(board0,a=>evaluateGrid(3,a),()=>1,[2,5,10],n=>n-1);
 assert(plan.length>1);assert.deepEqual(plan[0].board,board0);
 assert.equal(plan.flatMap(f=>f.bombs).reduce((a,b)=>a+b,0),17);
 assert(plan.filter(f=>f.bombs.length).every(f=>f.result.pay>0));
 assert.equal(plan[0].draws.length,plan[0].result.lit.length);
 const miss=Array.from({length:30},(_,i)=>i%8);
 const empty=candyPlan(miss,a=>evaluateGrid(3,a),()=>0,[5],()=>0);
 assert.equal(empty.length,1);assert.equal(empty[0].result.pay,0);assert.deepEqual(empty[0].bombs,[5]);
 assert.equal(phoenixEmberSum([0,8,10,11,13,16]),14);
 const claw=rerollClaw(seq(15),2,()=>55)
 assert.deepEqual(claw.filter(v=>v!==55),[2,7,12])
 assert.deepEqual(discoScore([1680,2240,2800,3360,3920]),[true,true,true,true,true])
 assert.equal(discoScore([100,200,1000,1600,1670]).filter(Boolean).length,1)
 for(const id of [29,30,32,35,36]){
  const t=goldTable(id)
  const p=[P29,P30,P31,P32,P33,P34,P35,P35][id-29]
  const factor=({...MK,...MK2,...MK3})['k'+id]
  for(const row of t.rows){
   const lines=lineWins(Array(15).fill(row.symbol),mScale(p,factor),-1)
   assert(Math.abs(lines.total-10*row.values[2])<1e-7)
  }
 }
 for(let v=0;v<3;v++){
  const result=spin35(true,MK3,v)
  assert.equal(result.mode,v);assert.equal(result.frames.length,v===2?9:8)
  if(v===2)assert.equal(result.frames.filter(f=>f.phase).length,3)
  if(v)assert.equal(spin36(true,MK3,v).frames[0].kind,v===1?'pick':'fs')
 }
 for(const row of legacyCatalog){
  g=row.id
  for(trial=0;trial<6;trial++){
   clicks=0;variant=trial%3;last=undefined
   await runSlot(true)
   assert.equal(locked,false);assert.equal(practice,false)
   assert.equal($('msg').textContent,'Práctica terminada · saldo sin cambios')
   assert(Number.isFinite(last))
   if(g===0)assert.equal(clicks,8);if(g===3)assert(clicks>=8&&clicks<=20)
   if(g===20)assert.equal(clicks,6)
   if(g===22)assert(clicks<=1)
   if(g===35)assert.equal(clicks,variant===2?9:8)
  }
  completed++
  console.log(names[g], 'OK')
 }
})().catch(e=>{console.error(g,e);process.exitCode=1})
`)



