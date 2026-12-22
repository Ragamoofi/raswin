const fs=require('fs'),assert=require('node:assert/strict')
const games=[],names=[],INFO={},BUY={},unit=1000
let seed=123,g,practice,turns,paid,locked,last,choices
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
function manualSpin(i){assert.equal(i,++turns)}
function choose(t,labels){choices++;return rnd(labels.length)}
function lock(v){locked=v}
function finish(v){assert.equal(paid,null);paid=v;lock(false)}
function counter(n){assert(Number.isFinite(n)&&n>=0);last=n}
function highlight(r){assert.equal(r.pay,r.groups.reduce((n,x)=>n+x.n,0))}
function mShow(a){assert.equal(a.length,20)}
const $=()=>({querySelectorAll:()=>Array.from({length:80},()=>({animate(){}}))})
const specialSymbol=()=>'<span></span>',calm=()=>false,note=hz=>assert(hz>0),cue=()=>{},wait=cue,announce=cue,splash=cue,fxBonusReset=cue
const window={},triesShow=cue,triesHide=cue,holdSpin=cue
eval(fs.readFileSync('extras.js','utf8')+'\n'+require('./horizon-pack.cjs')+`
;(async()=>{
for(g=37;g<=56;g++)for(let i=0;i<60;i++){
 const demo=i%3===0,buy=i%3===1
 practice=demo;turns=last=choices=0;paid=null;locked=true
 await horizonRun(demo,buy)
 assert(!locked&&!practice)
 assert.equal(paid,demo?null:last*unit)
 assert.equal(choices,g===46&&turns?1:hPick[g-37]?turns:0)
 if(demo||buy||turns)assert(turns>=4&&turns<=64)
}
console.log('OK 1200 rondas, 20 juegos, práctica, compra y giro normal')
})()
`)
