const fs=require('fs'),assert=require('node:assert/strict')
const games=[],names=[],INFO={},BUY={}
let seed=7123
function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
eval(require('./horizon-pack.cjs')+`
const blank=()=>hList(20).map(i=>i%6)
const sum=f=>f.reduce((n,r)=>n+r.pay,0)
const play=(k,a,patch={},pick=0)=>{const s=Object.assign(hStart(k),patch),frames=hStep(k,a,s,pick);return {s,frames,pay:sum(frames)}}
assert.equal(play(0,Array(20).fill(0)).frames.length,3)
assert.equal(play(1,Array(20).fill(2)).s.level,2)
assert.equal(play(2,Array(20).fill(2),{locks:{12:1}}).s.left,7)
assert.deepEqual(play(3,Array(20).fill(4),{t:1,keep:[0]},1).s.keep,[0,2])
assert(play(4,Array(20).fill(2),{left:1}).frames.at(-1).msg.includes('Apertura'))
assert.equal(play(5,Array(20).fill(0)).s.level,2)
assert.equal(play(6,Array(20).fill(0)).s.level,2)
assert.equal(play(7,Array(20).fill(3),{bank:[2,0,0,0,0]}).frames[1].pay,2)
for(let i=0;i<60;i++){let f=play(8,blank()).frames;assert.equal(f[0].lit.length,4);if(f.length===3)assert.equal(f[1].lit.length,4)}
assert.equal(play(9,Array(30).fill(0),{},1).frames[0].pay,48)
let a=Array(42).fill(6);for(const i of [0,8,16,24,32])a[i]=1
assert.equal(hGroups(a,7,5).length,0)
a=Array(42).fill(6);for(const i of [15,16,17,18,19,20])a[i]=0
let beat=play(10,a);assert.equal(beat.frames[0].pay,8);assert.equal(Object.values(beat.s.beats).join(), '3,3')
assert.deepEqual(play(11,Array(20).fill(1)).s.keep,hList(15).map(i=>i+5))
assert.equal(play(12,Array(20).fill(5)).frames[1].lit.length,9)
assert.equal(play(13,Array(20).fill(5)).s.level,2)
assert.equal(play(14,Array(20).fill(4)).s.sum,1)
assert.equal(play(15,Array(20).fill(4)).s.keep.length,5)
for(const k of [16,17]){let r=play(k,Array(20).fill(-1));assert.equal(r.pay,0);assert.equal(r.s.left,3)}
let orbit=play(18,[6,...Array(19).fill(2)])
assert.equal(orbit.frames[0].boards.length,1);assert.equal(orbit.s.worlds.length,2);assert.deepEqual(orbit.s.worlds[0],orbit.s.worlds[1]);assert.notEqual(orbit.s.worlds[0],orbit.s.worlds[1])
assert.equal(play(19,Array(20).fill(0),{sum:3}).s.level,2)
let spins=0
for(let k=0;k<20;k++){
 let money=0,max=0
 const preview=hBase(k,true)
 assert.equal(preview.length,k===9?30:k===10?42:20)
 assert.equal(hBaseScore(k,preview.map(()=>7)).pay,0)
 for(let b=0;b<1200;b++){
  const s=hStart(k)
  while(s.left){
   const a=hInput(k,s),frames=hStep(k,a,s,rnd(hPick[k]?.length||1))
   spins++
   assert(s.t<=64&&s.left>=0)
   assert(frames.length)
   for(const f of frames){
    const n=f.boards?20*f.boards.length:f.a.length
    assert(f.lit.every(i=>i>=0&&i<n))
    assert(Number.isFinite(f.pay)&&f.pay>=0);assert(f.state&&f.state.t===s.t&&f.state.tokens!==s.tokens&&f.state.bank!==s.bank)
    if([16,17].includes(k)&&s.left)assert.equal(f.pay,0)
    money+=f.pay
   }
  }
  max=Math.max(max,s.t)
 }
 console.log(k,names[37+k],(money/1200).toFixed(2),max)
}
console.log(spins,'giros')
`)

