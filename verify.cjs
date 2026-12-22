const fs=require('fs'),assert=require('node:assert/strict')
const read=f=>fs.readFileSync(f,'utf8')
const source=read('RasWin.html').split('<script>')[1].split('</script>')[0]
new Function(source)
assert.equal(read('RasWin.html'),read('index.html'))
const rnd=n=>Math.floor(Math.random()*n)
eval(read('slots.js')+'\n'+read('effects.js')+'\n'+read('expedition.js')+'\n'+read('modern.js')+'\n'+read('modern2.js')+'\n'+read('modern3.js')+'\n'+read('features.js')+'\n'+read('info.js')+'\n'+read('balance.js')+'\n'+read('paytable.js')+'\n'+read('scatter.js')+`
for(let id=0;id<29;id++){
 if(!games[id])continue
 let [w,h,k]=games[id]
 for(let i=0;i<1000;i++){
 let a=seq(w*h).map(()=>id===20?phoenixPiece():rnd(k))
 let r=id>=21?expeditionEval(id,a):id===20?phoenixEval(a):evaluateGrid(id,a)
 assert(r.pay>=0&&Number.isFinite(r.pay))
 assert.equal(r.groups.reduce((sum,x)=>sum+x.n,0),r.pay)
 assert(r.lit.every(j=>j>=0&&j<w*h))
 }
 console.log(games[id][3],'OK')
}
assert.equal(evaluateGrid(8,[0,0,0,1,4,2,3,3,5]).pay,7)
assert.equal(phoenixEval([0,0,0,0,0,0,0,...Array(23).fill(8)]).pay,.5)
assert.equal(phoenixEval([...Array(11).fill(6),...Array(19).fill(10)]).pay,4)
assert.equal(phoenixEval([...Array(7).fill(0),...Array(9).fill(6),...Array(14).fill(8)]).pay,2.5)
assert.equal(games.filter(Boolean).length,33)
for(let id=29;id<=36;id++){
 const s=msim(id,100000)
 assert(s.rtp>.8&&s.rtp<(id>=32?1.15:1.05),"RTP fuera de rango en juego "+id+": "+s.rtp)
 assert(s.bonus>.003&&s.bonus<.02,"frecuencia de bono fuera de rango en juego "+id)
 assert(s.max<=MAXWIN)
 console.log(games[id][3],"RTP",(s.rtp*100).toFixed(1)+"%","bono 1 de",Math.round(1/s.bonus),"OK")
}
`)
