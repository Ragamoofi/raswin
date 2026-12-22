// RasWin Gold II · tres máquinas de otro estilo (dinero que se recoge, reels variables con cascadas y racimos con casillas que multiplican).
// Igual que modern.js: la matemática (spin32/33/34) es pura y simulable; la interfaz solo reproduce lo que devuelve.
const MODERN2=[
 [5,3,8,'Pato Pescador','Pesca de monedas','10 líneas de izquierda a derecha, 3 o más iguales. Los peces 🐟 llevan un premio en dinero; cuando cae el pescador 🧑‍🌾 recoge los valores de todos los peces a la vista. 3 botes 🛶 dan giros gratis: en ellos caen más peces, y cada 4 pescadores recogidos suben el multiplicador de los peces (×2, ×3 y ×10) y regalan +10 giros.','#4fd8c4'],
 [6,7,8,'Megatemplo','Cascadas del templo','6 rodillos con entre 2 y 7 símbolos cada uno en cada giro: hasta 117.649 formas de ganar, de izquierda a derecha. Los símbolos que pagan desaparecen y caen otros. 4 máscaras 🗿 dan giros gratis donde cada cascada sube un multiplicador que no se reinicia.','#57d36a'],
 [6,6,8,'Luna Golosa','Frascos de luna','Racimos de 5 o más frutas iguales unidas por los lados. Cada casilla que paga queda marcada y al volver a pagar duplica su multiplicador (×2, ×4, ×8…). El racimo se multiplica por la suma de sus marcas. En los giros gratis (3 estrellas) las marcas no se borran.','#b69cff']
]
MODERN2.forEach((d,i)=>games[32+i]=d)
mSym.push(['🪝','🥾','🎣','🧰','🐠','🐟','🧑‍🌾','🛶'],['🪨','🔦','⛏️','🪙','👑','💎','🧨','🗿'],['🍓','🍇','🍑','🍒','🍉','🥝','🌙','🌠'])
COVER.push([1,2,1,3],[2,2,2,3],[3,2,3,3])
mCost.push(100,100,100)
const MK2={k32:6.9,k33:.028,k34:1.3}
const mlog=(a,b)=>a
// ───────── 32 · Pato Pescador (dinero que se recoge) ─────────
const FISH_V=[.5,1,2,3,5,10,25,50],FISH_W=[30,26,18,11,7,4,2,.5]
const P32=[[.2,.8,2],[.3,1,3],[.4,1.5,5],[.6,2.5,8],[1,5,20]]
function grid32(free,k){
 const g=[],v=[]
 for(let i=0;i<15;i++){
  const x=i%5,s=pick([20,18,16,13,9,free?k.fishF:k.fishB,x===4?(free?k.fisherF:k.fisherB):0,k.scat])
  g.push(s);v.push(s===5?FISH_V[pick(FISH_W)]*k.k32:0)
 }
 return {g,v}
}
const FISH_K={fishB:7,fishF:15,fisherB:.7,fisherF:3,scat:2.3}
function collect32(f,mult){const w=f.g.filter(s=>s===6).length;if(!w)return{w:0,pay:0,sum:0};const sum=f.v.reduce((a,b)=>a+b,0);return{w,sum,mult,pay:sum*w*mult}}
function spin32(force,K=MK2){
 const k={...FISH_K,...K,k32:K.k32}
 let f=grid32(false,k)
 if(force){let free=seq(15).filter(i=>f.g[i]!==7),c=15-free.length;while(c<3){const i=free.splice(rnd(free.length),1)[0];f.g[i]=7;f.v[i]=0;c++}}
 oneScatter(f.g,5,7,()=>rnd(5),[f.v])
 const lw=lineWins(f.g,mScale(P32,k.k32),6),col=collect32(f,1)
 const res={grid:f.g,vals:f.v,wins:lw.wins,coll:col,base:lw.total+col.pay,frames:[],feature:0}
 const sc=f.g.filter(s=>s===7).length
 if(sc>=3){
  let spins=sc>=5?20:sc===4?15:10,level=0,fishers=0,played=0;const MULT=[1,2,3,10]
  res.spinsAwarded=spins
  while(spins>0&&played<80){
   spins--;played++
   const ff=grid32(true,k),w=lineWins(ff.g,mScale(P32,k.k32),6),c=collect32(ff,MULT[level])
   fishers+=c.w;let up=false
   while(level<3&&fishers>=4*(level+1)){level++;spins+=10;up=true}
   if(ff.g.filter(s=>s===7).length>=3)spins+=5
   const pay=w.total+c.pay
   res.frames.push({grid:ff.g,vals:ff.v,wins:w.wins,coll:c,pay,left:spins,level,mult:MULT[level],up,fishers})
   res.feature+=pay
  }
 }
 res.total=Math.min(MAXWIN,res.base+res.feature)
 return res
}
// ───────── 33 · Megatemplo (reels variables, formas de ganar y cascadas) ─────────
const P33=[[.04,.12,.4,1],[.05,.15,.5,1.3],[.06,.2,.7,1.8],[.09,.3,1,3],[.14,.5,2,6],[.25,1,4,12]]
const W33=[22,20,18,14,11,8]
function sym33(free,x,k){return pick([...W33,x>=1?(free?k.wildF:k.wildB):0,free?k.scatF:k.scatB])}
const K33={wildB:.8,wildF:1.6,scatB:2.6,scatF:3}
function cols33(free,k){const rows=Array.from({length:6},()=>2+rnd(6));return rows.map((r,x)=>Array.from({length:r},()=>sym33(free,x,k)))}
function toGrid33(cols){const g=Array(42).fill(-1);cols.forEach((c,x)=>{const off=Math.floor((7-c.length)/2);c.forEach((v,y)=>g[(y+off)*6+x]=v)});return g}
function eval33(cols,k){
 let pay=0,wins=[];const idsAll=new Set()
 for(let s=0;s<6;s++){
  let ways=1,len=0,ids=[]
  for(let x=0;x<6;x++){
   const off=Math.floor((7-cols[x].length)/2),hits=cols[x].map((v,y)=>v===s||v===6?(y+off)*6+x:-1).filter(i=>i>=0)
   if(!hits.length)break;ways*=hits.length;len++;ids.push(...hits)
  }
  if(len>=3){const p=ways*P33[s][Math.min(3,len-3)]*k.k33;pay+=p;wins.push({ids,pay:p,sym:s});ids.forEach(i=>idsAll.add(i))}
 }
 return {pay,wins,ids:[...idsAll]}
}
function cascade33(cols,free,mult0,k){
 let mult=mult0,steps=[],sub=0
 for(let n=0;n<14;n++){
  const e=eval33(cols,k);if(!e.pay)break
  const before=toGrid33(cols),m=free?mult:1,p=e.pay*m
  sub+=p
  // quitar y rellenar
  cols=cols.map((c,x)=>{const off=Math.floor((7-c.length)/2),keep=c.filter((v,y)=>!e.ids.includes((y+off)*6+x));return [...Array.from({length:c.length-keep.length},()=>sym33(free,x,k)),...keep]})
  steps.push({before,wins:e.wins,ids:e.ids,pay:p,mult:m,after:toGrid33(cols)})
  if(free)mult=Math.min(20,mult+1)
 }
 return {cols,steps,sub,mult}
}
function spin33(force,K=MK2){
 const k={...K33,...K,k33:K.k33}
 let cols=cols33(false,k)
 if(force){const cells=[];cols.forEach((c,x)=>c.forEach((v,y)=>cells.push([x,y])));let n=cols.flat().filter(v=>v===7).length;while(n<4){const [x,y]=cells.splice(rnd(cells.length),1)[0];if(cols[x][y]!==7){cols[x][y]=7;n++}}}
 scCols(cols,7,x=>rnd(6))
 const first=toGrid33(cols),scat=cols.flat().filter(v=>v===7).length
 const base=cascade33(cols,false,1,k),res={first,scat,base:{steps:base.steps,total:base.sub},frames:[],feature:0}
 if(scat>=4){
  let spins=8+(scat-4)*2,mult=1,played=0;res.spinsAwarded=spins
  while(spins>0&&played<40){
   spins--;played++
   const c0=scCols(cols33(true,k),7,x=>rnd(6)),g0=toGrid33(c0),sc=c0.flat().filter(v=>v===7).length
   const r=cascade33(c0,true,mult,k);mult=r.mult
   if(sc>=3)spins+=4
   res.frames.push({first:g0,steps:r.steps,total:r.sub,mult,left:spins,scat:sc});res.feature+=r.sub
  }
 }
 res.total=Math.min(MAXWIN,res.base.total+res.feature)
 return res
}
// ───────── 34 · Luna Golosa (racimos con casillas que multiplican) ─────────
const P34=[[.15,.4,1,3],[.2,.5,1.3,4],[.25,.7,1.7,5],[.35,1,2.5,8],[.5,1.5,4,12],[.8,2.5,7,25]]
const W34=[19,18,17,15,12,10],K34={wildB:1.7,wildF:3.4,scatB:1.15,scatF:1.4}
function sym34(free,k){return pick([...W34,free?k.wildF:k.wildB,free?k.scatF:k.scatB])}
function eval34(g,marks,k){
 const wins=[];let pay=0
 for(let s=0;s<6;s++){
  const seen=new Set()
  for(let i=0;i<36;i++){
   if(g[i]!==s||seen.has(i))continue
   const comp=[i],set=new Set([i]);seen.add(i)
   for(let q=0;q<comp.length;q++){const c=comp[q],x=c%6
    for(const j of [c-6,c+6,x>0?c-1:-1,x<5?c+1:-1])if(j>=0&&j<36&&!set.has(j)&&(g[j]===s||g[j]===6)){set.add(j);comp.push(j);if(g[j]===s)seen.add(j)}}
   if(comp.length>=5){
    const sz=comp.length,tier=sz>=15?3:sz>=10?2:sz>=7?1:0,mk=comp.reduce((a,c)=>a+(marks[c]||0),0),m=mk||1
    const p=P34[s][tier]*k.k34*m;wins.push({ids:comp,pay:p,sym:s,mult:m,size:sz});pay+=p
   }
  }
 }
 return {wins,pay}
}
function round34(g,marks,free,k){
 const steps=[],lit0=g.slice();let sub=0
 for(let n=0;n<20;n++){
  const e=eval34(g,marks,k);if(!e.pay)break
  const before=g.slice(),mBefore=marks.slice(),ids=[...new Set(e.wins.flatMap(w=>w.ids))]
  sub+=e.pay
  for(const i of ids)marks[i]=marks[i]?Math.min(128,marks[i]*2):2
  for(let x=0;x<6;x++){
   const keep=[];for(let y=0;y<6;y++){const i=y*6+x;if(!ids.includes(i))keep.push(g[i])}
   const miss=6-keep.length
   for(let y=0;y<6;y++)g[y*6+x]=y<miss?sym34(free,k):keep[y-miss]
  }
  steps.push({before,marksBefore:mBefore,wins:e.wins,ids,pay:e.pay,after:g.slice(),marksAfter:marks.slice()})
 }
 return {steps,sub}
}
function spin34(force,K=MK2){
 const k={...K34,...K,k34:K.k34}
 const g=Array.from({length:36},()=>sym34(false,k))
 if(force){let free=seq(36).filter(i=>g[i]!==7),c=36-free.length;while(c<3){g[free.splice(rnd(free.length),1)[0]]=7;c++}}
 oneScatter(g,6,7,()=>rnd(6))
 const first=g.slice(),scat=g.filter(v=>v===7).length,marks=Array(36).fill(0)
 const base=round34(g,marks,false,k),res={first,scat,base,frames:[],feature:0}
 if(scat>=3){
  let spins=scat>=5?12:scat===4?10:8,played=0;res.spinsAwarded=spins
  const fm=Array(36).fill(0)
  while(spins>0&&played<40){
   spins--;played++
   const g2=oneScatter(Array.from({length:36},()=>sym34(true,k)),6,7,()=>rnd(6)),f0=g2.slice(),sc=g2.filter(v=>v===7).length
   const r=round34(g2,fm,true,k)
   if(sc>=3)spins+=4
   res.frames.push({first:f0,steps:r.steps,total:r.sub,marks:fm.slice(),left:spins,scat:sc});res.feature+=r.sub
  }
 }
 res.total=Math.min(MAXWIN,base.sub+res.feature)
 return res
}
modernSpin.push(spin32,spin33,spin34)
// ───────── Interfaz ─────────
{
 const _glyph=mGlyph,_show=mShow,_mount=modernMount,_round=modernRound
 mGlyph=function(v,i,vals){
  if(g<32)return _glyph(v,i,vals)
  if(v<0)return ''
  const art=artSymbol(g,v),val=vals?.[i]
  const badge=g===32?(v===5&&val?'<b class=mv>×'+(+val.toFixed(2))+'</b>':''):g===34?(val?'<b class=mv>×'+val+'</b>':''):''
  return (art||mSym[g-29][v])+badge
 }
 mShow=function(grid,lit=[],motion='',vals=null){
  _show(grid,lit,motion,vals)
  if(g>=32)document.querySelectorAll('#matrix .cell').forEach((c,i)=>{if(grid[i]<0)c.classList.add('void')})
  if(g===34&&vals)document.querySelectorAll('#matrix .cell').forEach((c,i)=>c.classList.toggle('marked',!!vals[i]))
 }
 modernMount=function(){
  _mount()
  if(g<32)return
  const [w,h]=games[g]
  $('matrix').className='skin'+g
  if(g===32)mShow(seq(15).map(()=>rnd(5)))
  if(g===33)mShow(toGrid33(cols33(false,{...K33,...MK2})))
  if(g===34)mShow(seq(36).map(()=>rnd(6)))
 }
 modernRound=async function(demo,buy=false){
  if(g<32)return _round(demo,buy)
  const id=g,T=wait
  shown=0;cancelAnimationFrame(rollFrame);$('payout').textContent='$0';$('payLabel').textContent=(demo||sandboxPlay)?'Simulación':'Premio';$('feed').replaceChildren()
  cue('spin');announce(games[g][3])
  const res=modernSpin[id-29](demo||buy)
  let running=0
  const pay=async(ids,amount,txt)=>{
   const r={pay:amount,groups:[{ids,n:amount}],lit:ids};await highlight(r,1,running);running+=amount
  }
  const lines=async wins=>{
   if(!wins.length)return
   const r={pay:wins.reduce((a,x)=>a+x.pay,0),groups:wins.map(x=>({ids:x.ids,n:x.pay})),lit:[...new Set(wins.flatMap(x=>x.ids))]}
   await highlight(r,1,running);running+=r.pay
  }
  const cascadeShow=async(r,label,vals)=>{
   for(const [n,s] of r.steps.entries()){
    const lit=s.ids||[...new Set(s.wins.flatMap(x=>x.ids))]
    mShow(s.before,lit,'',vals?s.marksBefore:null);legacyAccent(lit)
    announce(label+'Cascada '+(n+1)+' · +'+(+s.pay.toFixed(2))+'×'+(s.mult>1?' (multiplicador ×'+s.mult+')':'')+(g===34&&s.wins.some(x=>x.mult>1)?' · marcas ×'+Math.max(...s.wins.map(x=>x.mult)):''))
    cue('choice',n*2+2);fxExplode(lit,2);if(s.pay>=2)fxShake(4,260)
    if(rwBonusTitle)rwBonusSet({'Cascada':String(n+1),'Multiplicador de caída':(s.mult||Math.max(1,...(s.wins||[]).map(x=>x.mult||1)))+'×'});running+=s.pay;counter(running);await T(760)
    mShow(s.after,[],'cascade',vals?s.marksAfter:null);cue('land',n+3);await T(520)
   }
  }
  if(id===32){
   mShow(res.grid,[],'rain',res.vals);cue('land',3);await T(820)
   await lines(res.wins)
   if(res.coll.w){
    const ids=seq(15).filter(i=>res.grid[i]===5||res.grid[i]===6)
    await haulFish(res.grid);announce('¡El pescador recoge '+(+res.coll.pay.toFixed(2))+'×'+(res.coll.w>1?' ('+res.coll.w+' pescadores)':'')+'!')
    await pay(ids,res.coll.pay)
   }
   if(res.frames.length){
    mShow(res.grid,seq(15).filter(i=>res.grid[i]===7));await T(620)
    await splash(res.spinsAwarded+' giros gratis','BOTE DE PESCA')
    window.__spinTotal=res.spinsAwarded||res.frames.length;for(const [n,f] of res.frames.entries()){await manualSpin(n+1);
     rwBonusSet({},'Giro '+(n+1)+' · rodillos en movimiento');
     mShow(f.grid,[],'rain',f.vals);cue('land',n%7);await T(820)
     rwBonusSet({'Multiplicador de peces':(f.coll.mult||f.mult)+'×','Pescadores':String(f.fishers),'Giros restantes':String(f.left)},'Giro '+(n+1));announce('Giro gratis '+(n+1)+' · quedan '+f.left+' · peces ×'+(f.coll.mult||f.mult)+' · pescadores '+f.fishers)
     await lines(f.wins)
     if(f.coll.w){const ids=seq(15).filter(i=>f.grid[i]===5||f.grid[i]===6);await haulFish(f.grid);announce('Pesca · '+f.coll.w+' × '+(+f.coll.sum.toFixed(2))+' × '+f.coll.mult+' = '+(+f.coll.pay.toFixed(2))+'×');await pay(ids,f.coll.pay)}
     else await T(200)
     if(f.up){await splash('Peces ×'+f.mult,'¡+10 GIROS!')}window.__spinTotal=n+1+f.left;spinHud(n+1,window.__spinTotal)
    }
   }
  }
  if(id===33){
   mShow(res.first,[],'rain');cue('land',3);await T(820)
   await cascadeShow(res.base,'',false)
   if(res.frames.length){
    mShow(res.first,[],'');await T(200)
    await splash(res.spinsAwarded+' giros gratis','MÁSCARAS DEL TEMPLO')
    window.__spinTotal=res.spinsAwarded||res.frames.length;for(const [n,f] of res.frames.entries()){await manualSpin(n+1);
     announce('Giro '+(n+1)+' · quedan '+f.left)
     mShow(f.first,[],'rain');cue('land',n%7);await T(820)
     await cascadeShow(f,'Giro '+(n+1)+' · quedan '+f.left+' · ',false);window.__spinTotal=n+1+f.left;spinHud(n+1,window.__spinTotal)
    }
   }
  }
  if(id===34){
   mShow(res.first,[],'rain',Array(36).fill(0));cue('land',3);await T(820)
   await cascadeShow(res.base,'',true)
   if(res.frames.length){
    mShow(res.first,seq(36).filter(i=>res.first[i]===7));await T(500)
    await splash(res.spinsAwarded+' giros gratis','FRASCOS DE LUNA')
    window.__spinTotal=res.spinsAwarded||res.frames.length;for(const [n,f] of res.frames.entries()){await manualSpin(n+1);
     announce('Giro '+(n+1)+' · quedan '+f.left)
     mShow(f.first,[],'rain',n?res.frames[n-1].marks:Array(36).fill(0));cue('land',n%7);await T(820)
     await cascadeShow(f,'Giro '+(n+1)+' · quedan '+f.left+' · ',true);window.__spinTotal=n+1+f.left;spinHud(n+1,window.__spinTotal)
    }
   }
  }
  if(res.feature>0){const nf=await rareAdj(res.feature);res.total+=nf-res.feature}
  const total=await maxCap(Math.min(rareHit?RARE_CAP:MAXWIN,res.total))
  running=total;counter(total)
  announce(games[g][3]+' · '+(+total.toFixed(2))+'×')
  if(total>=2)await splash(total>=20?'¡Gran premio!':'¡Premio!',(demo||sandboxPlay)?'SIMULACIÓN':'GANANCIA',Math.floor(total*unit))
  else if(total){cue('win');await T(480)}
  $('preview').disabled=false
  if(demo){$('msg').textContent='Práctica terminada · saldo sin cambios';lock(false)}
  else finish(total*unit,buy?'Bono comprado':total?'Premio':'Fin de ronda')
  practice=false
 }
}
