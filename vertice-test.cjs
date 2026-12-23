const fs=require('fs'),assert=require('assert/strict')
let seed=53847
function r(n){assert(n>0);seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*n/4294967296)}
const {VERT,vBase,vStart,vStep,vLines,vChoices}=new Function(fs.readFileSync('vertice-engine.js','utf8')+';return {VERT,vBase,vStart,vStep,vLines,vChoices}')()
assert.equal(VERT.length,20)
assert.equal(vLines(Array(20).fill(6)).lit.length,20)
assert.equal(vLines(Array(20).fill(7)).pay,0)
assert.equal(vLines(Array(20).fill(6)).pay,48)
for(let k=0;k<VERT.length;k++){
 let total=0,max=0,long=0,triggers=0,base=0
 for(let j=0;j<1000;j++){
  let b=vBase(r,true,k);assert(b.filter(x=>x===7).length>=3)
  const s=vStart(k);let prize=0
  while(s.left){
   let f=vStep(s,vChoices[k]?r(vChoices[k].length-1):0,r)
   const maxTurns=k===10?(4*20-3)*3+3:100
   assert(s.t<=maxTurns&&s.left>=0)
   for(let x of f){
    assert(Number.isFinite(x.pay)&&x.pay>=0);assert(x.state&&x.state.t===s.t&&x.state.fixed!==s.fixed&&x.state.counts!==s.counts)
    assert(x.boards.every(b=>b.length===20&&b.every(v=>Number.isInteger(v)&&v>=-1&&v<=7)))
    assert(x.hot.every(i=>i>=0&&i<x.boards.length*20))
   }
   prize+=f.at(-1).pay
   if([1,10].includes(k)&&s.left)assert.equal(prize,0)
  }
  total+=prize;long=Math.max(long,s.t);max=Math.max(max,prize)
  for(let z=0;z<10;z++){b=vBase(r,false,k);base+=vLines(b,{},k).pay;if(b.filter(x=>x===7).length>=3)triggers++}
 }
 console.log(k+57,VERT[k][0],total/1000,max,long,triggers,base/10000)
}
