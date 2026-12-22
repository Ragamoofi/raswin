const assert=require('node:assert/strict'),N=+process.argv[2]||300,ONLY=process.argv[3]?process.argv[3].split(',').map(Number):null
const {source,names,legacyCatalog}=require('./legacy-source.cjs')
const catalog=require('./catalogo-maquinas.json')
assert.equal(catalog.length,catalog.length)
assert.equal(new Set(catalog.map(r=>r.id)).size,catalog.length)
let g,seed=Date.now()>>>0,locked,clicks,variant,last,trial
const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32)
Math.random=random
const rnd=n=>Math.floor(n*random()),window={H:true},state={mute:true}
const noop=()=>{},wait=noop,fxFlash=noop,fxShake=noop,fxExplode=noop,beep=noop,manualSpin=async()=>{assert(++clicks<100)},holdSpin=async()=>{},triesShow=()=>{},spinHud=()=>{},maxCap=async t=>Math.min(t,10000),wolfRoll=()=>{const V=[1,2,3,5,10,20,50,100],W=[30,24,16,13,10,4.5,1.6,.37];let r=random()*99.47;for(let i=0;i<8;i++){r-=W[i];if(r<0)return V[i]}return 1},wolfVals=()=>{},WOLF_FULL=200,triesHide=()=>{},scExtraSpins=()=>0,scScale=(i,r)=>r,rareAdj=async x=>x,bombDrop=async()=>{},SC_FACTOR={},SC_EXTRA=2,rareHit=0,RARE_CAP=10000,money=String,specialSymbol=()=>'',openChest=async n=>n
const sandboxPlay=false,busy=false,wasFree=false,turbo=false,calm=()=>true,bonusTiming=()=>false,freeBank=()=>({}),cancelAnimationFrame=noop
const setTimeout=fn=>fn(),lock=v=>locked=v
const box={append:noop,style:{},replaceChildren:noop,remove:noop,insertAdjacentHTML:noop,focus:noop,classList:{add:noop,remove:noop,toggle:noop},animate:()=>({currentTime:600,finished:Promise.resolve(),pause:noop}),querySelector:()=>box,querySelectorAll:()=>box.children,getBoundingClientRect:()=>({left:0,top:0})}
box.firstChild=box.firstElementChild=box
box.children=Array(84).fill(box)
const document=box
document.createElement=()=>({...box})
const elements={feed:{...box,children:[],prepend:noop}},$=id=>id==='autoCfg'?null:(elements[id]??={...box})
eval(source+"\nconst BM_BOOST=new Set([2,5,6,8,10,11,16,17,18,19,23,26,27]),BM_V=[.765,1.5,3,8],BM_P=[.85,.10,.04,.01]\nfunction bmRoll(id){\n const b=BM[id]||1;if(!BM_BOOST.has(id)||b<=1)return b\n let r=Math.random();for(let i=0;i<BM_V.length;i++){r-=BM_P[i];if(r<0)return Math.round(b*BM_V[i]*10)/10}return b\n}\n"+"\nconst DE_BOMB_V=[[2,30],[3,22],[4,14],[5,10],[6,7],[8,6],[10,5],[12,2.5],[15,1.5],[20,1],[25,.5],[50,.3],[100,.2]]\nconst DE_BOMB_P=.2727\nfunction bombRoll(){\n if(Math.random()>=DE_BOMB_P)return []\n const r=Math.random(),n=r<.6?1:r<.9?2:3,W=DE_BOMB_V.reduce((a,x)=>a+x[1],0)\n return Array.from({length:n},()=>{let x=Math.random()*W;for(const [v,w] of DE_BOMB_V){if((x-=w)<0)return v}return 2})\n}\n"+`
;(async()=>{
 note=cue=trace=sparks=splash=animateBoard=metalHit=slidePieces=noop
 counter=n=>{assert(Number.isFinite(n)&&n>=0);last=n}
 highlight=r=>assert(Number.isFinite(r.pay)&&r.pay>=0)
 choose=async(title,labels)=>g>=35?variant:rnd(labels.length)
 const out=[]
 for(const row of legacyCatalog){
  g=row.id;if(ONLY&&!ONLY.includes(g))continue
  const v=[]
  for(trial=0;trial<N;trial++){clicks=0;variant=rnd(3);last=0;await runSlot(true);v.push(last)}
  v.sort((x,y)=>x-y);const m=v.reduce((x,y)=>x+y,0)/N,q=p=>v[Math.floor(p*(N-1))]
  out.push({id:g,name:names[g],buy:BUY[g],mean:+m.toFixed(1),ratio:+(m/BUY[g]).toFixed(2),p50:q(.5),p90:q(.9),p99:q(.99),max:v.at(-1),zero:v.filter(x=>x<=0).length/N})
  console.error(g,names[g])
 }
 console.log(JSON.stringify(out))
})().catch(e=>{console.error(g,e);process.exitCode=1})
`)



