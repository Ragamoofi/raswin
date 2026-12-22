// RasWin Gold III · dos máquinas con bonos de otro estilo: bono que depende de cuántos scatters caen (35) y rueda de la fortuna con cofres y giros (36).
const MODERN3=[
 [5,3,8,'Duelo al Amanecer','Tres bonos en uno','10 líneas de izquierda a derecha, 3 o más iguales; 🃏 es comodín en los rodillos 2, 3 y 4. Los scatters ⭐ activan el bono según cuántos caigan: 3 = Cofres pegajosos (los comodines se quedan fijos), 4 = Carretes expandidos (cada comodín llena su rodillo con multiplicador ×2, ×3 o ×5), 5 = Duelo al amanecer (los comodines se acumulan y en el duelo final cada uno multiplica).','#e8a33d'],
 [5,3,8,'Rueda del Dragón','Rueda de la fortuna','10 líneas de izquierda a derecha, 3 o más iguales; es comodín en los rodillos 2, 3 y 4. Los símbolos 🎡 activan la rueda: 3 dan 1 giro de rueda, 4 dan 2 y 5 dan 3. La rueda paga multiplicadores, abre cofres para elegir o regala giros gratis con comodines ×2.','#e8453d']
]
MODERN3.forEach((d,i)=>games[35+i]=d)
mSym.push(['🌵','🐴','🥃','🔫','🤠','💰','🃏','⭐'],['🪭','🏮','🐟','🎋','🧧','🐉','🌟','🎡'])
COVER.push([0,2,0,3],[2,3,2,2])
mCost.push(100,100)
const MK3={k35:30,k36:31}
const P35=[[.15,.5,1.5],[.2,.7,2],[.3,1,3],[.45,1.8,5],[.7,3,10],[1,5,20]]
const W35=[22,20,17,14,10,7],K35={wild:1.5,scat:3.1,wildB:5},K36={wild:1.6,scat:3.4,wildF:3.5}
function grid35(ww,sw){return seq(15).map(i=>{const x=i%5;return pick([...W35,x>=1&&x<=3?ww:0,sw])})}
function placeScat(g,n){oneScatter(g,5,7,()=>rnd(6));const has=x=>[0,1,2].some(y=>g[y*5+x]===7);let c=g.filter(v=>v===7).length;const cols=seq(5).filter(x=>!has(x));while(c<n&&cols.length){const x=cols.splice(rnd(cols.length),1)[0];g[rnd(3)*5+x]=7;c++}}
const MODE35=['COFRES PEGAJOSOS','CARRETES EXPANDIDOS','DUELO AL AMANECER']
// ───────── 35 · Duelo al Amanecer ─────────
function spin35(force,K=MK3,preview=-1){
 const k={...K35,...K},pt=mScale(P35,k.k35)
 const g=grid35(k.wild,k.scat);if(preview>=0){for(let i=0;i<15;i++)if(g[i]===7)g[i]=rnd(6);placeScat(g,3+preview)}else if(force)placeScat(g,3+pick([60,32,8]))
 const lw=lineWins(g,pt,6),res={grid:g,wins:lw.wins,frames:[],feature:0}
 const sc=g.filter(v=>v===7).length
 if(sc>=3){
  const mode=sc>=5?2:sc===4?1:0,spins=mode===2?9:8,sticky=new Set();res.mode=mode;res.spinsAwarded=spins
  for(let n=0;n<spins;n++){
   const gg=grid35(k.wildB,0),wm=Array(15).fill(0);let phase=0
   if(mode===0||(mode===2&&n<6)){sticky.forEach(i=>gg[i]=6);gg.forEach((v,i)=>{if(v===6)sticky.add(i)});sticky.forEach(i=>wm[i]=1)}
   if(mode===1){for(let x=1;x<=3;x++){if([0,1,2].some(y=>gg[y*5+x]===6)){const m=[2,3,5][pick([60,30,10])];for(let y=0;y<3;y++){gg[y*5+x]=6;wm[y*5+x]=m}}}}
   if(mode===2&&n>=6){phase=1;sticky.forEach(i=>{gg[i]=6;wm[i]=[2,3,5][pick([60,30,10])]})}
   const w=lineWins(gg,pt,6,wm.map(v=>v||1))
   res.frames.push({grid:gg,vals:wm.slice(),wins:w.wins,pay:w.total,left:spins-n-1,phase,mode});res.feature+=w.total
  }
 }
 res.total=Math.min(MAXWIN,lw.total+res.feature)
 return res
}
// ───────── 36 · Rueda del Dragón ─────────
const WH36=[['×10',10,9],['×40',40,5],['×20',20,8],['COFRES','pick',4],['×10',10,9],['×100',100,2.5],['×20',20,8],['GIROS','fs',3.5],['×10',10,9],['×40',40,5],['×20',20,8],['COFRES','pick',4],['×10',10,9],['MAJOR ×500',500,.4],['×20',20,8],['GIROS','fs',3.5]]
const CHEST36=[4,6,10,16,25,40,80],CHEST_W=[30,25,18,12,8,5,2]
function spin36(force,K=MK3,preview=-1){
 const k={...K36,...K},pt=mScale(P35,k.k36)
 const g=grid35(k.wild,k.scat);if(force)placeScat(g,3+pick([65,28,7]))
 const lw=lineWins(g,pt,6),res={grid:g,wins:lw.wins,frames:[],feature:0}
 const sc=g.filter(v=>v===7).length
 if(sc>=3){
  let spins=sc-2,played=0;res.spinsAwarded=spins;res.wheelSpins=spins
  while(spins>0&&played<8){
   spins--;played++
   const seg=played===1&&preview>0?(preview===1?3:7):pick(WH36.map(x=>x[2])),[label,v]=WH36[seg],fr={seg,label,kind:typeof v==='number'?'x':v,pay:0}
   if(fr.kind==='x')fr.pay=v
   if(fr.kind==='pick'){fr.chests=seq(3).map(()=>CHEST36[pick(CHEST_W)]);fr.pay=fr.chests.reduce((a,b)=>a+b,0)}
   if(fr.kind==='fs'){
    fr.fs=[];let s=8
    for(let n=0;n<8;n++){const gg=grid35(k.wildF,0),wm=gg.map(v=>v===6?2:0),w=lineWins(gg,pt,6,wm.map(x=>x||1));fr.fs.push({grid:gg,vals:wm,wins:w.wins,pay:w.total,left:7-n});fr.pay+=w.total}
   }
   res.frames.push(fr);res.feature+=fr.pay
  }
 }
 res.total=Math.min(MAXWIN,lw.total+res.feature)
 return res
}
modernSpin.push(spin35,spin36)
// ───────── Interfaz ─────────
{
 const _glyph=mGlyph,_show=mShow,_mount=modernMount,_round=modernRound
 mGlyph=function(v,i,vals){
  if(g<35)return _glyph(v,i,vals)
  if(v<0)return ''
  const art=artSymbol(g,v),val=vals?.[i]
  return (art||mSym[g-29][v])+(v===6&&val>1?'<b class=mv>×'+val+'</b>':'')
 }
 mShow=function(grid,lit=[],motion='',vals=null){
  _show(grid,lit,motion,vals)
  if(g>=35)document.querySelectorAll('#matrix .cell').forEach((c,i)=>c.classList.toggle('marked',g===35&&!!vals&&vals[i]>0))
 }
 modernMount=function(){_mount();if(g>=35&&g<37){$('matrix').className='skin'+g;mShow(seq(15).map(()=>rnd(6)))}}
 const wheelEl=()=>{
  const s=$('stage'),o=document.createElement('div');o.className='wheelOv'
  const n=WH36.length,cols=['#e8453d','#f2b134'],seg=360/n
  o.innerHTML='<div class=wPtr></div><div class=wheel style="background:conic-gradient('+WH36.map((x,i)=>(typeof x[1]==='number'?cols[i%2]:x[1]==='pick'?'#7c4dff':'#19b36b')+' '+i*seg+'deg '+(i+1)*seg+'deg').join(',')+')">'
   +WH36.map((x,i)=>'<span style="transform:rotate('+((i+.5)*seg)+'deg) translateY(-118px)"><b style="transform:rotate(-'+((i+.5)*seg)+'deg)">'+x[0].replace('MAJOR ','')+'</b></span>').join('')+'</div><div class=wHub>'+sprite(36,5)+'</div><div class=wRes></div>'
  s.append(o);return o
 }
 modernRound=async function(demo,buy=false){
  if(g<35)return _round(demo,buy)
  const id=g,T=wait
  shown=0;cancelAnimationFrame(rollFrame);$('payout').textContent='$0';$('payLabel').textContent=(demo||sandboxPlay)?'Simulación':'Premio';$('feed').replaceChildren()
  cue('spin');announce(games[g][3])
  const preview=demo?await choose('Práctica · elige una variante',id===35?['WILD fijos','Expansión','Duelo final']:['Al azar','Cofres','Giros gratis']):-1
  const res=modernSpin[id-29](demo||buy,MK3,preview)
  let running=0
  const lines=async wins=>{
   if(!wins.length)return
   const r={pay:wins.reduce((a,x)=>a+x.pay,0),groups:wins.map(x=>({ids:x.ids,n:x.pay})),lit:[...new Set(wins.flatMap(x=>x.ids))]}
   await highlight(r,1,running);running+=r.pay
  }
  mShow(res.grid,[],'rain');cue('land',3);await T(820)
  await lines(res.wins)
  if(res.frames.length){
   mShow(res.grid,seq(15).filter(i=>res.grid[i]===7));await T(620)
   if(id===35){
    await splash(MODE35[res.mode],res.spinsAwarded+' GIROS')
    window.__spinTotal=res.frames.length;for(const [n,f] of res.frames.entries()){await manualSpin(n+1);
     rwBonusSet({'Modalidad':MODE35[f.mode],'Giros restantes':String(f.left)},'Giro '+(n+1));announce(MODE35[f.mode]+' · giro '+(n+1)+' · quedan '+f.left+(f.phase?' · ¡DUELO FINAL!':''))
     mShow(f.grid,[],'rain',f.vals);cue('land',n%7);await T(820)
     if(f.mode===1||f.phase)legacyAccent(seq(15).filter(i=>f.vals[i]>1));if(f.phase){fxFlash('#e8a33d');fxShake(5,300)}
     await lines(f.wins)
     if(!f.wins.length)await T(220)
    }
   }else{
    await splash(res.wheelSpins+(res.wheelSpins>1?' giros de rueda':' giro de rueda'),'RUEDA DEL DRAGÓN')
    const o=wheelEl();await T(500)
    let rot=0
    for(const [n,f] of res.frames.entries()){window.__spinTotal=res.frames.length;await manualSpin(n+1);
     const wh=o.querySelector('.wheel'),res$=o.querySelector('.wRes');res$.textContent='';o.classList.remove('hit')
     const center=(f.seg+.5)*360/WH36.length,target=rot+360*5-((rot%360)+center)+360
     cue('spin');rwBonusSet({'Giros de rueda':(n+1)+'/'+res.frames.length});announce('Giro de rueda '+(n+1)+' de '+res.frames.length)
     wheelClicks(3600,39);if(!calm()&&!window.H)await wh.animate([{transform:'rotate('+rot+'deg)'},{transform:'rotate('+target+'deg)'}],{duration:3600,easing:'cubic-bezier(.12,.7,.1,1)',fill:'forwards'}).finished
     wh.style.transform='rotate('+target+'deg)';rot=target
     o.classList.add('hit');res$.textContent=f.label==='GIROS'?'¡8 GIROS GRATIS!':f.label==='COFRES'?'¡COFRES!':'+'+f.label.replace('MAJOR ','')
     cue('win');fxFlash('#f2b134');fxShake(6,300);await T(900)
     if(f.kind==='x'){running+=f.pay;counter(running);announce('La rueda paga ×'+f.pay)}
     if(f.kind==='pick'){
      o.hidden=true
      for(let c=0;c<3;c++){
       const i=await openChest(c,f.chests[c])
       running+=f.chests[c];counter(running);announce('Cofre '+(i+1)+' · ×'+f.chests[c]);cue('win');sparks(18);await T(840)
      }
      $('matrix').replaceChildren();o.hidden=false
     }
     o.style.opacity=1
     if(f.kind==='fs'){
      o.style.opacity=.0;await T(300)
      window.__spinTotal=f.fs.length
      for(const [m,s] of f.fs.entries()){await manualSpin(m+1);
       announce('Giros del dragón · quedan '+s.left+' · comodines ×2')
       mShow(s.grid,[],'rain',s.vals);cue('land',m%7);await T(820)
       await lines(s.wins);if(!s.wins.length)await T(180)
      }
      o.style.opacity=1
     }
     await T(500)
    }
    o.remove()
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
