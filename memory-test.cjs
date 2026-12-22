// Los bonos 18, 19, 26 y 27 ahora son de pura suerte (luck.js). Comprueba que pagan dentro de su rango
// y que el valor medio queda fijo, sin depender del jugador.
const assert=require('node:assert/strict'),fs=require('fs')
const src=fs.readFileSync('luck.js','utf8').replace(/^skillBeat=.*$/m,'').replace(/^discoPhrase=.*$/m,'')
const el=()=>({animate(){return{}},style:{},querySelector:()=>el(),querySelectorAll:()=>[el(),el(),el(),el()],firstElementChild:{animate(){}},set innerHTML(v){}})
const m=el()
const api=new Function('$','rnd','note','announce','sparks','cue','metalHit','glyph','gameDelay','setTimeout','choose',src+';return{luckDial,luckPads,luckBeat,LUCK}')(
 ()=>m,n=>Math.floor(Math.random()*n),()=>{},()=>{},()=>{},()=>{},()=>{},()=>'',x=>x,fn=>fn())
;(async()=>{
 const N=20000,avg=async f=>{let s=0;for(let i=0;i<N;i++){const v=await f();assert(Number.isFinite(v)&&v>=0);s+=v}return s/N}
 const dial=await avg(()=>api.luckDial(()=>{})),pads=await avg(()=>api.luckPads(()=>{}))
 const forge=await avg(()=>api.luckBeat(false)),disco=await avg(()=>api.luckBeat(true))
 const near=(v,e,n)=>{assert(Math.abs(v-e)<e*.04,n+' '+v+' vs '+e);console.log(n,v.toFixed(3),'OK')}
 near(dial,3*(2*.18+.32),'Reloj');near(pads,.75+2*.75**2+4*.75**3,'Circuito')
 near(forge,1.5+3*.5**3,'Forja');near(disco,5*.55*.5+3*.55**5,'Disco')
})()
