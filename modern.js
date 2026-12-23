// RasWin Gold · motor de máquinas modernas. La matemática (spin29/30/31) es pura y simulable;
// la interfaz solo reproduce el resultado que devuelve el motor.
const MODERN=[
 [5,3,7,'Gata Faraona','Hold & Win','10 líneas, de izquierda a derecha, 3 o más iguales. 6 monedas o más activan Hold & Win: las monedas quedan fijas, tienes 3 respins y cada moneda nueva los reinicia. Cada moneda paga su valor, con Mini 10×, Minor 25× y Major 100×. Llenar las 15 casillas suma un Grand de 500×.','#ffcf4a'],
 [5,3,7,'Panda Rojo','Bambú encantado','10 líneas, de izquierda a derecha. El comodín aparece en los rodillos 2, 3 y 4, sustituye todo menos pagodas y multiplica la línea por su valor. 3 pagodas o más dan giros gratis: cada comodín suma +1 a un multiplicador que se mantiene y multiplica todas las ganancias.','#ff9f5a'],
 [6,5,10,'Rey de Cristal','Bombas de hielo','8 o más símbolos iguales en cualquier lugar pagan. Desaparecen y caen nuevos hasta que no haya premio. Las bombas 💣 multiplican el total de la tanda. 4 rayos ⚡ dan 10 giros gratis en los que las bombas se acumulan en un multiplicador permanente.','#8f7dff']
]
MODERN.forEach((d,i)=>games[29+i]=d)
const mSym=[['🏺','🔔','🪲','💎','👑','🪙','🌟'],['🎋','🏮','🐼','🍵','🧧','🌟','🎍'],['🧊','❄️','💧','🔷','💎','👑','🔮','🏆','💣','⚡']]
// Carátulas y fondos: cuadrícula 4×4 en covers.webp (fila 1 = retratos, fila 2 = escenarios).
const COVER=[[1,0,1,1],[0,0,0,1],[2,0,2,1]]
function coverStyle(i,scene){if(i===77)return '';if(i>=57&&i<=76)return vCover(i);if(i>=37)return hCover(i-37);const [px,py,sx,sy]=COVER[i-29],x=(scene?sx:px)*100/3,y=(scene?sy:py)*100/3;return 'background-image:var(--covers);background-size:400% 400%;background-position:'+x+'% '+y+'%'}
const mCost=[95,29,30],MAXWIN=10000
// Factores de calibración (los fija el simulador para acercarse a un RTP de ~95 %).
const MK={k29:2.5,c29:2.5,k30:1.75,k31:.66}
const M_LINES=[[1,1,1,1,1],[0,0,0,0,0],[2,2,2,2,2],[0,1,2,1,0],[2,1,0,1,2],[0,0,1,2,2],[2,2,1,0,0],[1,0,0,0,1],[1,2,2,2,1],[1,0,1,2,1]]
function pick(ws){let t=0;for(const x of ws)t+=x;let r=Math.random()*t;for(let i=0;i<ws.length;i++){r-=ws[i];if(r<0)return i}return ws.length-1}
function lineWins(grid,pay,wild,wm){
 let wins=[],total=0
 for(const line of M_LINES){
  const ids=line.map((y,x)=>y*5+x),syms=ids.map(i=>grid[i])
  let s=syms.find(v=>v!==wild);if(s===undefined)s=4
  if(!pay[s])continue
  let n=0;while(n<5&&(syms[n]===s||syms[n]===wild))n++
  if(n<3)continue
  let m=1;if(wm)for(let j=0;j<n;j++)if(syms[j]===wild)m*=wm[ids[j]]||1
  const p=pay[s][n-3]/M_LINES.length*m
  wins.push({ids:ids.slice(0,n),pay:p});total+=p
 }
 return {wins,total}
}
const mScale=(t,k)=>t.map(r=>r.map(x=>x*k))
// ───────── 29 · Tesoro Dorado (Hold & Win) ─────────
const COIN_V=[.5,1,2,3,5,10,25,100],COIN_W=[30,28,18,10,6,4,2.2,.5]
const coinTier=v=>v>=25?((v>=250?'MAJOR':v>=62.5?'MINOR':'MINI')+' ×'+v):''
const P29=[[2,5,12],[3,8,20],[4,10,30],[6,15,50],[10,30,120]]
function spin29(force,k=MK){
 const P=mScale(P29,k.k29)
 let grid=Array.from({length:15},()=>Math.random()<.12?5:pick([26,22,18,12,7]))
 if(force){let free=seq(15).filter(i=>grid[i]!==5),c=15-free.length;while(c<6){grid[free.splice(rnd(free.length),1)[0]]=5;c++}}
 const lw=lineWins(grid,P,-1),res={grid,wins:lw.wins,base:lw.total,frames:[],feature:0}
 const coins=seq(15).filter(i=>grid[i]===5)
 if(coins.length>=6){
  const vals=Array(15).fill(0),draw=()=>COIN_V[pick(COIN_W)]*k.c29
  coins.forEach(i=>vals[i]=draw())
  let respins=3,filled=coins.length
  res.frames.push({vals:vals.slice(),fresh:coins,respins})
  while(respins>0&&filled<15){
   const fresh=seq(15).filter(i=>!vals[i]&&Math.random()<.088)
   fresh.forEach(i=>vals[i]=draw());filled+=fresh.length
   respins=fresh.length?3:respins-1
   res.frames.push({vals:vals.slice(),fresh,respins})
  }
  res.feature=vals.reduce((a,b)=>a+b,0)
  if(filled===15){res.grand=500;res.feature+=500}
 }
 res.total=Math.min(MAXWIN,res.base+res.feature)
 return res
}
// ───────── 30 · Búfalo Salvaje (comodines y multiplicador persistente) ─────────
const P30=[[1,3,8],[2,5,12],[3,8,20],[5,12,40],[8,25,100]]
function grid30(free){
 const grid=[],wm=[]
 for(let i=0;i<15;i++){
  const x=i%5,wildW=x>=1&&x<=3?(free?9:3.4):0
  const s=pick([24,21,18,14,10,wildW,free?.9:2.5])
  grid.push(s);wm.push(s===5?[2,2,2,3,3,5][rnd(6)]:1)
 }
 return {grid,wm}
}
function spin30(force,k=MK){
 const P=mScale(P30,k.k30)
 let {grid,wm}=grid30(false)
 if(force){let free=seq(15).filter(i=>grid[i]!==6),c=15-free.length;while(c<3){grid[free.splice(rnd(free.length),1)[0]]=6;c++}}
 oneScatter(grid,5,6,()=>pick([24,21,18,14,10]),[wm])
 const lw=lineWins(grid,P,5,wm),res={grid,wm,wins:lw.wins,base:lw.total,frames:[],feature:0}
 const scat=grid.filter(v=>v===6).length
 if(scat>=3){
  let spins=scat>=5?16:scat===4?12:8,gm=1,played=0
  res.spinsAwarded=spins
  while(spins>0&&played<60){
   spins--;played++
   const f=grid30(true),w=lineWins(f.grid,P,5,null),wilds=f.grid.filter(v=>v===5).length
   gm+=wilds
   const pay=w.total*gm,retrig=f.grid.filter(v=>v===6).length>=3
   if(retrig)spins+=5
   res.frames.push({grid:f.grid,wins:w.wins,pay,gm,left:spins,retrig,wilds})
   res.feature+=pay
  }
 }
 res.total=Math.min(MAXWIN,res.base+res.feature)
 return res
}
// ───────── 31 · Gemas en Tormenta (racimos, cascadas y bombas) ─────────
const W31=[18,17,16,15,11,9,7,5],BOMB_V=[2,3,4,5,6,8,10,12,15,20,25,50,100],BOMB_W=[30,24,18,14,10,8,6,5,3,2,1.4,.5,.2]
const P31=[[.25,.75,2],[.3,.9,2.5],[.4,1,3],[.5,1.5,4],[.8,2.5,8],[1,4,12],[1.5,6,20],[2.5,10,50]]
function gen31(free,initial){
 const s=pick([...W31,free?1.05:.9,initial?(free?2:2.4):0])
 return [s,s===8?BOMB_V[pick(BOMB_W)]:0]
}
function seq31(free,gm,force,k=MK){
 const g=[],bv=[]
 for(let i=0;i<30;i++){const c=gen31(free,true);g.push(c[0]);bv.push(c[1])}
 if(force){let free2=seq(30).filter(i=>g[i]!==9),c=30-free2.length;while(c<4){const i=free2.splice(rnd(free2.length),1)[0];g[i]=9;bv[i]=0;c++}}
 oneScatter(g,6,9,()=>rnd(8),[bv])
 const scat=g.filter(v=>v===9).length,steps=[]
 let sub=0
 for(let n=0;n<15;n++){
  const wins=[],ids=[];let pay=0
  for(let s=0;s<8;s++){const at=seq(30).filter(i=>g[i]===s);if(at.length>=8){const p=P31[s][at.length>=12?2:at.length>=10?1:0]*k.k31;wins.push({ids:at,pay:p,sym:s});pay+=p;ids.push(...at)}}
  if(!pay)break
  const before={grid:g.slice(),bv:bv.slice()}
  sub+=pay
  for(let x=0;x<6;x++){
   const keep=[];for(let y=0;y<5;y++){const i=y*6+x;if(!ids.includes(i))keep.push([g[i],bv[i]])}
   const miss=5-keep.length
   for(let y=0;y<5;y++){const i=y*6+x,src=keep[y-miss];if(src){g[i]=src[0];bv[i]=src[1]}else{const c=gen31(free,false);g[i]=c[0];bv[i]=c[1]}}
  }
  steps.push({before,wins,pay,after:{grid:g.slice(),bv:bv.slice()}})
 }
 const bombSum=seq(30).reduce((a,i)=>a+(g[i]===8?bv[i]:0),0)
 let mult=1
 if(sub>0){if(free){gm+=bombSum;mult=Math.max(1,gm)}else mult=Math.max(1,bombSum)}
 return {first:{grid:steps.length?steps[0].before.grid:g.slice(),bv:steps.length?steps[0].before.bv:bv.slice()},final:{grid:g.slice(),bv:bv.slice()},steps,sub,bombSum,mult,gm,scat,total:sub*mult}
}
function spin31(force,k=MK){
 const base=seq31(false,0,force,k),res={base,frames:[],feature:0}
 if(base.scat>=4){
  let spins=base.scat>=6?15:base.scat===5?12:10,gm=0,played=0
  res.spinsAwarded=spins
  while(spins>0&&played<40){
   spins--;played++
   const r=seq31(true,gm,false,k);gm=r.gm
   if(r.scat>=3)spins+=5
   res.frames.push({...r,left:spins});res.feature+=r.total
  }
 }
 res.total=Math.min(MAXWIN,base.total+res.feature)
 return res
}
const modernSpin=[spin29,spin30,spin31]
// Simulador: devuelve RTP, frecuencia de aciertos y de bono para el juego `id`.
function msim(id,n=200000,k=id>=35?MK3:id>=32?MK2:MK){
 let tot=0,hits=0,bonus=0,max=0,sq=0,feat=0
 for(let i=0;i<n;i++){
  const r=modernSpin[id-29](false,k),t=r.total
  feat+=r.feature;tot+=t;sq+=t*t;if(t>0)hits++;if(t>max)max=t
  if(id===29?r.frames.length:id===30?r.frames.length:r.frames.length)bonus++
 }
 const mean=tot/n
 return {rtp:mean,feat:feat/n,hit:hits/n,bonus:bonus/n,max,sd:Math.sqrt(sq/n-mean*mean)}
}
// ───────── Interfaz ─────────
function mGlyph(v,i,vals){
 const art=artSymbol(g,v)
 if(art)return art+(vals?.[i]&&((g===29&&v===5)||(g===31&&v===8)||(g===30&&v===5&&vals[i]>1))?'<b class=mv>'+(g===29?(coinTier(vals[i])||'×'+(+vals[i].toFixed(2))):'×'+vals[i])+'</b>':'')
 if(g===29){
  if(v===-1)return ''
  if(v===5){const x=vals?.[i];return '🪙'+(x?'<b class=mv>'+(coinTier(x)||'×'+(+x.toFixed(2)))+'</b>':'')}
  return mSym[0][v]
 }
 if(g===30){return mSym[1][v]+(v===5&&vals?.[i]>1?'<b class=mv>×'+vals[i]+'</b>':'')}
 return mSym[2][v]+(v===8&&vals?.[i]?'<b class=mv>×'+vals[i]+'</b>':'')
}
function mShow(grid,lit=[],motion='',vals=null){
 const [w]=games[g]
 $('matrix').innerHTML=grid.map((v,i)=>'<div class="cell '+(lit.includes(i)?'lit ':'')+motion+'" style="--delay:'+((i%w)*55+Math.floor(i/w)*23)+'ms">'+mGlyph(v,i,vals)+'</div>').join('')
}
function modernMount(){
 const [w,h,k,label,bonus,rule,color]=games[g],s=$('stage')
 s.innerHTML='<div id=feature></div><div id=paid><span id=payLabel>Premio</span> · <b id=payout>$0</b></div><div id=matrix></div><div id=event></div><div id=decide></div>'
 s.style.setProperty('--accent',color);s.style.setProperty('--glow',color+'65');s.style.setProperty('--cols',w)
 s.style.background=g>=37?'linear-gradient(#080921ad,#080921f5),var(--hArt) '+(g-37)%5*25+'% '+Math.floor((g-37)/5)*100/3+'%/500% 400%':'linear-gradient(#0b0816cc,#0b0816f2),var(--covers) '+COVER[g-29][2]*100/3+'% '+COVER[g-29][3]*100/3+'%/400% 400%'
 s.style.setProperty('--side','min(95%, '+Math.round(w/h*46)+'vh, 570px)')
 $('feature').textContent=label+'  •  '+bonus
 $('matrix').className='skin'+g
 $('event').textContent='Bono · '+bonus+''
 $('rules').textContent=rule+' Los pagos incluyen la apuesta y se redondean hacia abajo al final.'
 if(g>=57&&g<=76)vMount();else if(g>=37)hPaint(g-37,{a:hBase(g-37,true),lit:[],tags:{},motion:'score'})
 else mShow(seq(w*h).map(()=>rnd(g===31?8:5)))
 $('rules').insertAdjacentHTML('afterend','<button id=preview>▷ Probar bono sin saldo</button>')
 $('preview').onclick=()=>runSlot(true)
 $('rules').outerHTML='<details><summary>Cómo jugar y tabla de pagos</summary>'+$('rules').outerHTML+'</details>'
 $('feature').insertAdjacentHTML('beforeend','<button id=vol aria-label="Sonido del juego">'+icon(state.mute?6:5)+'</button>')
 $('vol').onclick=()=>{$('sound').click();$('vol').innerHTML=icon(state.mute?6:5)}
 $('modal').onclose=()=>{stopMusic();autoLeft=0};musicOn()
}
async function modernRound(demo,buy=false){
 const id=g,T=wait,[w,h]=games[g]
 shown=0;cancelAnimationFrame(rollFrame);$('payout').textContent='$0';$('payLabel').textContent=(demo||sandboxPlay)?'Simulación':'Premio';$('feed').replaceChildren()
 cue('spin');announce(games[g][3])
 const res=modernSpin[id-29](demo||buy)
 let running=0
 const lines=async(wins,factor=1)=>{
  if(!wins.length)return
  const r={pay:wins.reduce((a,x)=>a+x.pay,0)*factor,groups:wins.map(x=>({ids:x.ids,n:x.pay*factor})),lit:[...new Set(wins.flatMap(x=>x.ids))]}
  await highlight(r,1,running);running+=r.pay
 }
 if(id===29){
  mShow(res.grid,[],'rain');cue('land',3);await T(820)
  await lines(res.wins)
  if(res.frames.length){
   const coins=seq(15).filter(i=>res.grid[i]===5);mShow(res.grid,coins);await T(600)
   await splash('Hold & Win',demo||buy?'BONO':'BONO ACTIVADO')
   window.__spinTotal=res.frames.length;for(const [n,f] of res.frames.entries()){if(n)await manualSpin(n);
    const grid=f.vals.map(v=>v?5:-1)
    const prior=n?res.frames[n-1].vals:[];if(n){mShow(grid,[],'',f.vals);await rwHoldAnimate(seq(15).filter(i=>!prior[i]),res.frames[n-1].respins===1,prior,f.vals,15,res.frames[n-1].respins)}
    mShow(grid,f.fresh,'',f.vals);legacyAccent(f.fresh);triesShow(f.respins)
    const sum=f.vals.reduce((a,b)=>a+b,0);rwHoldSet(f.vals,15,f.respins,f.respins?'guardado':'cobrado',sum-rwHoldValue(prior));rwBonusMoment(f.fresh.length?'Monedas fijadas':'Sin monedas nuevas',f.fresh.length+' nuevas · '+f.respins+' intentos',0,f.fresh.length?'collect':'none')
    cue('choice',Math.min(11,f.fresh.length*2));if(f.fresh.length)sparks(10)
    announce('Respins '+f.respins+' · monedas '+f.vals.filter(Boolean).length+'/15 · suma '+(+sum.toFixed(2))+'×')
    counter(running);await T(f.fresh.length?420:300)
   }
   await T(400);triesHide()
   if(res.grand){rwHoldSet(res.frames.at(-1).vals,15,0,'cobrado',0,1,500);await splash('¡GRAND!','TABLERO COMPLETO',Math.floor(500*unit))}
   running+=res.feature
  }
 }
 if(id===30){
  mShow(res.grid,[],'rain',res.wm);cue('land',3);await T(820)
  await lines(res.wins)
  if(res.frames.length){
   mShow(res.grid,seq(15).filter(i=>res.grid[i]===6));await T(620)
   await splash(res.spinsAwarded+' giros gratis','BAMBÚ ENCANTADO')
   window.__spinTotal=res.spinsAwarded||res.frames.length;for(const [n,f] of res.frames.entries()){await manualSpin(n+1);
    rwBonusSet({},'Giro '+(n+1)+' · rodillos en movimiento');
    mShow(f.grid,[],'wave');cue('land',n%7);await T(820);if(f.wilds){legacyAccent(seq(15).filter(i=>f.grid[i]===5));await T(490)}
    rwBonusSet({'Multiplicador del giro':f.gm+'×','Giros restantes':String(f.left)},'Giro '+(n+1));announce('Giro gratis '+(n+1)+' · quedan '+f.left+' · multiplicador ×'+f.gm+(f.wilds?' (+'+f.wilds+')':'')+(f.retrig?' · ¡+5 giros!':''))
    if(f.wins.length){await lines(f.wins,f.gm)}else await T(220);window.__spinTotal=n+1+f.left;spinHud(n+1,window.__spinTotal)
   }
  }
 }
 if(id===31){
  const play=async(r,label)=>{
   const oldEnergy=Math.max(0,r.gm-(r.sub>0?r.bombSum:0));let visible=0;
   const update=(grid,base)=>{if(label){visible=grid.grid.reduce((n,v,i)=>n+(v===8?grid.bv[i]:0),0);rwBonusSet({'Energía acumulada':oldEnergy+'×','Bombas visibles':visible+'×','Base del giro':money(Math.floor(base*unit))})}};
   if(label)announce(label.slice(0,-3))
   if(!r.steps.length){mShow(r.final.grid,[],'rain',r.final.bv);await T(820);update(r.final,0);if(label){rwBonusSet({'Multiplicador aplicado':'—'},'Sin combinación · bombas no cobradas');await T(800)}return}
   mShow(r.first.grid,[],'rain',r.first.bv);cue('land',2);await T(760);update(r.first,0)
   let sub=0
   for(const [n,s] of r.steps.entries()){
    mShow(s.before.grid,[...new Set(s.wins.flatMap(x=>x.ids))],'',s.before.bv)
    announce(label+'Cascada '+(n+1)+' · +'+(+s.pay.toFixed(2))+'×')
    cue('choice',n*2+2);sparks(8);sub+=s.pay;update(s.before,sub);counter(running+sub);await T(720)
    mShow(s.after.grid,[],'cascade',s.after.bv);cue('land',n+3);await T(520);update(s.after,sub)
   }
   update(r.final,r.sub);
   if(r.bombSum){legacyAccent(seq(30).filter(i=>r.final.grid[i]===8));announce(label+'Bombas ×'+r.bombSum+(r.mult>r.bombSum?' · multiplicador total ×'+r.mult:''));sparks(20);cue('win');await T(760)}
   if(label)rwBonusSet({'Energía acumulada':r.gm+'×','Bombas visibles':'0×','Multiplicador aplicado':r.mult+'×','Base del giro':money(Math.floor(r.sub*unit))},'Giro liquidado · '+money(Math.floor(r.sub*unit))+' × '+r.mult+' = '+money(Math.floor(r.total*unit)));running+=r.total;counter(running)
  }
  await play(res.base,'')
  if(res.frames.length){
   await splash(res.spinsAwarded+' giros gratis','TORMENTA DE HIELO')
   window.__spinTotal=res.frames.length;for(const [n,f] of res.frames.entries()){await manualSpin(n+1);await play(f,'Giro '+(n+1)+' · ');window.__spinTotal=n+1+f.left;spinHud(n+1,window.__spinTotal)}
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
