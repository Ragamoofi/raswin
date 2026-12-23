// RasWin · efectos de casino ("juice"): monedas, explosiones de símbolos, pantallas de gran premio, temblor,
// anticipación cuando falta un símbolo para el bono y recuentos de ganancia. Todo es visual y sonoro:
// no cambia ni un número del juego (los resultados siguen saliendo del motor y sus probabilidades).
const FX={parts:[],raf:0,canvas:null,last:0,installed:false}
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches
function fxCanvas(){
 const s=$('stage');if(!s)return null
 if(!FX.canvas||FX.canvas.parentNode!==s){FX.canvas=document.createElement('canvas');FX.canvas.id='fxc';s.append(FX.canvas)}
 const r=s.getBoundingClientRect(),w=Math.round(r.width),h=Math.round(r.height)
 if(FX.canvas.width!==w||FX.canvas.height!==h){FX.canvas.width=w;FX.canvas.height=h}
 return FX.canvas
}
function fxAdd(p){FX.parts.push(p);if(!FX.raf){FX.last=performance.now();FX.raf=requestAnimationFrame(fxLoop)}}
function fxLoop(t){
 const c=fxCanvas();if(!c){FX.parts=[];FX.raf=0;return}
 const ctx2=c.getContext('2d'),dt=Math.min(.05,(t-FX.last)/1000);FX.last=t
 ctx2.clearRect(0,0,c.width,c.height)
 FX.parts=FX.parts.filter(p=>{
  p.life-=dt;if(p.life<=0||p.y>c.height+40)return false
  if(p.delay>0){p.delay-=dt;return true}
  p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;p.vx*=p.drag
  if(p.bounce&&p.y>c.height-14&&p.vy>0){p.vy*=-.42;p.y=c.height-14}
  const a=Math.min(1,p.life*3)
  ctx2.save();ctx2.globalAlpha=a;ctx2.translate(p.x,p.y)
  if(p.type==='coin'){
   const sq=Math.abs(Math.cos(p.rot)),r=p.size
   ctx2.scale(1,.25+.75*sq)
   ctx2.beginPath();ctx2.arc(0,0,r,0,6.3);ctx2.fillStyle='#f5b21b';ctx2.fill()
   ctx2.lineWidth=Math.max(1.5,r*.22);ctx2.strokeStyle='#fff0a0';ctx2.stroke()
   ctx2.beginPath();ctx2.arc(0,0,r*.5,0,6.3);ctx2.strokeStyle='#b3730a';ctx2.lineWidth=1.4;ctx2.stroke()
  }else if(p.type==='star'){
   ctx2.rotate(p.rot);ctx2.fillStyle=p.color;ctx2.shadowColor=p.color;ctx2.shadowBlur=10
   ctx2.beginPath();for(let i=0;i<8;i++){const r=i%2?p.size*.35:p.size;ctx2.lineTo(Math.cos(i*Math.PI/4)*r,Math.sin(i*Math.PI/4)*r)}ctx2.fill()
  }else{
   ctx2.fillStyle=p.color;ctx2.shadowColor=p.color;ctx2.shadowBlur=8;ctx2.beginPath();ctx2.arc(0,0,p.size*Math.max(.2,p.life/p.max),0,6.3);ctx2.fill()
  }
  ctx2.restore();return true
 })
 FX.raf=FX.parts.length?requestAnimationFrame(fxLoop):0
 if(!FX.parts.length)ctx2.clearRect(0,0,c.width,c.height)
}
const accent=()=>getComputedStyle($('stage')||document.body).getPropertyValue('--accent').trim()||'#ffd54a'
function fxCoins(n,x,y,{power=420,spread=1,up=.55,size=9,delay=0,bounce=false}={}){
 if(calm())n=Math.ceil(n/4);const c=fxCanvas();if(!c)return
 for(let i=0;i<n;i++){const a=(-Math.PI/2)+(Math.random()-.5)*Math.PI*spread,v=power*(.45+Math.random()*.75)
  fxAdd({type:'coin',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*(1+up*Math.random()),g:1100,drag:.995,rot:Math.random()*6,vr:(Math.random()-.5)*26,size:size*(.7+Math.random()*.6),life:1.6+Math.random()*.8,max:2,delay:delay+Math.random()*.12,bounce})}
}
function fxSparks(n,x,y,color,power=260){
 if(calm())n=Math.ceil(n/3)
 for(let i=0;i<n;i++){const a=Math.random()*6.3,v=power*(.3+Math.random());
  fxAdd({type:Math.random()<.35?'star':'dot',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:380,drag:.985,rot:Math.random()*6,vr:(Math.random()-.5)*9,size:4+Math.random()*6,color,life:.5+Math.random()*.6,max:1.1,delay:0})}
}
function fxRain(sec=2.5,density=14){
 const c=fxCanvas();if(!c)return;if(calm())density=4
 const n=Math.round(sec*density)
 for(let i=0;i<n;i++)fxAdd({type:'coin',x:Math.random()*c.width,y:-20,vx:(Math.random()-.5)*60,vy:60+Math.random()*120,g:900,drag:1,rot:Math.random()*6,vr:(Math.random()-.5)*20,size:8+Math.random()*7,life:3,max:3,delay:i/density,bounce:true})
}
function fxCellCenters(ids){
 const s=$('stage'),m=$('matrix');if(!s||!m)return[];const sb=s.getBoundingClientRect(),cells=m.querySelectorAll('.cell')
 return ids.filter(i=>cells[i]).map(i=>{const r=cells[i].getBoundingClientRect();return[r.left+r.width/2-sb.left,r.top+r.height/2-sb.top,r.width]})
}
function fxExplode(ids,coins=1){
 const col=accent()
 for(const [x,y,w] of fxCellCenters(ids)){fxSparks(13,x,y,col,w*3.6);if(coins&&Math.random()<.7)fxCoins(coins,x,y,{power:w*3,size:Math.max(7,w*.14)})}
}
function fxShake(px=6,ms=420){
 if(calm())return;const el=$('matrix');if(!el)return
 el.animate([{transform:'translate(0,0)'},{transform:'translate('+px+'px,'+-px*.6+'px)'},{transform:'translate('+-px+'px,'+px*.5+'px)'},{transform:'translate('+px*.6+'px,'+px*.4+'px)'},{transform:'translate('+-px*.5+'px,'+-px*.4+'px)'},{transform:'translate(0,0)'}],{duration:ms,easing:'ease-out'})
}
function fxFlash(color='#ffe27a'){
 const s=$('stage');if(!s)return;const f=document.createElement('div');f.className='fxFlash';f.style.background='radial-gradient(circle,'+color+'cc,transparent 70%)';s.append(f)
 f.animate([{opacity:.95},{opacity:0}],{duration:620,easing:'ease-out'}).onfinish=()=>f.remove()
}
// ───────── sonido de monedas ─────────
function fxClink(i=0){note(1900+rnd(900)+i*8,.07,.022,'square',0,1400);note(3100+rnd(600),.05,.012,'triangle',.012,2400)}
function fxFanfare(level){
 const base=track[themeId()][0]*2,seq2=[0,4,7,12,16,19,24,28].slice(0,3+level*2)
 seq2.forEach((x,i)=>{note(base*2**(x/12),.5,.07,'triangle',i*.09);note(base*2**(x/12)*2,.4,.03,'sine',i*.09+.02)})
}
// ───────── pantalla de gran premio ─────────
const TIERS=[[100,'LEGENDARIO',4,'#ff4d6d'],[40,'PREMIO ÉPICO',3,'#c77dff'],[15,'MEGA PREMIO',2,'#ffb703'],[5,'GRAN PREMIO',1,'#ffd54a']]
function fxTier(ratio){return TIERS.find(t=>ratio>=t[0])||null}
async function fxBigWin(amount,ratio,bonusEnd=false){
 if(window.H)return false
 const s=$('stage'),T=fxTier(ratio)||(bonusEnd?[0,'BONO COMPLETADO',1,accent()]:null);if(!s||!T)return false
 let [,label,level,color]=T;if(bonusEnd&&fxTier(ratio))label=label+' EN EL BONO';if(bonusEnd&&!fxTier(ratio))label='BONO COMPLETADO'
 const sp=bonusEnd?1:turbo?.55:1,dur=(1.7+level*.75)*1000*sp
 const o=document.createElement('div');o.className='bigwin';o.style.setProperty('--tier',color)
 o.innerHTML='<div class=bwRays></div><small>'+(bonusEnd?'TOTAL DE LA RONDA (INCLUYE ENTRADA)':'¡FELICITACIONES!')+'</small><strong>'+label+'</strong><b>$0</b><em>×'+(+ratio.toFixed(ratio<100?1:0))+' tu apuesta</em>'
s.append(o);let done=false;o.onclick=()=>{done=true}
 fxFlash(color);fxShake(5+level*3,520);fxFanfare(level)
 const c=fxCanvas();if(c){fxCoins(30+level*22,c.width/2,c.height*.62,{power:620+level*80,spread:1.7,size:11});fxRain(1.4+level*.9,10+level*5)}
 const t0=performance.now(),val=o.querySelector('b');let k=0
 await new Promise(res=>{(function frame(t){
  const q=Math.max(0,Math.min(1,(t-t0)/dur));val.textContent=money(Math.floor(amount*(1-(1-q)**3)))
  if(Math.random()<.5)fxClink(k++)
  if(k%14===0&&c)fxCoins(5+level*2,c.width*(.2+Math.random()*.6),c.height*.5,{power:360})
  if(q>=1||done)res();else requestAnimationFrame(frame)})(t0)})
 val.textContent=money(Math.floor(amount));await new Promise(r=>setTimeout(r,done?160:bonusEnd?2100:650*sp))
 o.animate([{opacity:1},{opacity:0}],{duration:260}).onfinish=()=>o.remove()
 return true
}
// ───────── cinemática de bono ─────────
FX.bonus=false
async function fxBonusIntro(label,sub){
 if(window.H)return
 const s=$('stage');if(!s)return
 const introWait=ms=>new Promise(r=>setTimeout(r,ms))
 // 1) los símbolos que activan el bono estallan
 const lit=[...document.querySelectorAll('#matrix .cell.lit')].map(c=>[...c.parentNode.children].indexOf(c))
 if(!calm()){
  if(lit.length){fxExplode(lit,3);document.querySelectorAll('#matrix .cell.lit').forEach(c=>c.animate([{transform:'scale(1)'},{transform:'scale(1.12)',filter:'brightness(1.3)'},{transform:'scale(1)'}],{duration:520,iterations:2}))}
  fxShake(4,400)
 }
 if(legacyById[g])legacySound(g);else fxFanfare(3)
 await introWait(1050)
 // 2) tarjeta de bono
 const o=document.createElement('div');o.className='bigwin bonusIntro';o.style.setProperty('--tier',accent())
 o.innerHTML='<div class=bwRays></div><small>★ '+(/PRÁCTICA|SIMULACI/.test(sub)?'PRÁCTICA':'BONO ACTIVADO')+' ★</small><strong>'+label+'</strong><i class=tap>Entrar al bono</i>'
  if(legacyById[g]){
  const tip=document.createElement('em');tip.textContent=INFO[g]?.bonus||legacyById[g].goal;o.querySelector('.tap').before(tip)
  if(!calm())o.querySelector('strong').animate([{transform:legMotion[g],opacity:0},{transform:'none',opacity:1}],{duration:570,easing:'ease-out'})
 }
 if(!o.querySelector('em')&&typeof INFO!=='undefined'&&INFO[g]?.bonus){const tip=document.createElement('em');tip.textContent=INFO[g].bonus;o.querySelector('.tap').before(tip)}
 if(s.classList.contains('vStage')&&o.querySelector('em')){
  o.querySelector('em').textContent=vGoals[g-57]+' '+VERT[g-57][4]
  vOpening(o,g-57)
 }
 if(!s.classList.contains('vStage')){const hits=[...s.querySelectorAll('#matrix .cell.lit')].slice(0,5);if(hits.length){const symbols=document.createElement('div');symbols.className='rwIntroSymbols';symbols.setAttribute('aria-hidden','true');for(const [i,hit] of hits.entries()){const icon=hit.cloneNode(true);icon.removeAttribute('id');icon.style.setProperty('--i',i);symbols.append(icon)}o.querySelector('.tap').before(symbols)}}
 const hasTip=!!o.querySelector('em')
 if(INFO[g]?.trig){
  const trigger=document.createElement('span')
  trigger.className='bonusTrigger'
  trigger.textContent='Activación · '+INFO[g].trig
  o.querySelector('strong').after(trigger)
 }
 s.append(o);let done=false;o.onclick=()=>{done=true}
 const readingTime=Math.max(hasTip?6800:3000,o.innerText.trim().split(/\s+/).length*300)
 const t0=performance.now();while(performance.now()-t0<readingTime&&!done)await introWait(60)
 o.animate([{opacity:1},{opacity:0}],{duration:260}).onfinish=()=>o.remove()
 await introWait(260)
 // 3) modo bono
 FX.bonus=true;s.classList.add('inBonus');rwBonusBegin(label,{},'Bono activo')
 if(!s.querySelector('.bonusTag')){const t=document.createElement('div');t.className='bonusTag';t.textContent='★ '+label;$('feature').append(t)}
}
function fxBonusReset(){rwBonusClear();FX.bonus=false;const s=$('stage');if(s){s.classList.remove('inBonus');s.querySelector('.bonusTag')?.remove()}}
// ───────── anticipación: falta un símbolo de bono ─────────
// ───────── instalación sobre las funciones existentes ─────────
function fxInstall(){
 if(FX.installed)return;FX.installed=true
 const hl=highlight;highlight=async function(r,f=1,p=0){
  if(r&&r.pay){const gain=r.pay*f;if(FX.bonus&&g<37){rwBonusMoment('Combinación ganadora',(r.lit?.length||0)+' símbolos destacados · factor '+f+'×',gain,'pay');rwBonusStamp('Premio de combinación',gain,'pay')}const n=Math.min(16,Math.round(2+gain*1.6));setTimeout(()=>{fxExplode(r.lit,gain>=2?2:1);const c=fxCanvas();if(c&&gain>=1.5)fxCoins(n,c.width/2,c.height*.55,{power:340,spread:1.3})},60)}
  return hl(r,f,p)}
 const co=collapse;collapse=async function(ids,w,h,gen){if(FX.bonus&&g<37&&ids.length)rwBonusMoment('Cascada','Se eliminan '+ids.length+' símbolos; entran nuevas piezas',0,'effect');fxExplode(ids,0);if(ids.length>=9)fxShake(4,300);return co(ids,w,h,gen)}
 const sp=splash;splash=async function(label,sub,amount=0){
  if(amount>0){
   const ratio=amount/(unit||bet||1000),was=FX.bonus
   if(was&&!/GRAND/.test(label)){FX.summary=true;await fxBigWin(amount,ratio,true);fxBonusReset();return}
   if(fxTier(ratio)&&await fxBigWin(amount,ratio))return
  }else{
   if(!FX.bonus&&!/GRAND|NIVEL|\+10/.test(sub))return fxBonusIntro(label,sub)
   fxFlash(accent());const c=fxCanvas();if(c)fxCoins(18,c.width/2,c.height*.5,{power:480,spread:1.6})
  }
  return sp(label,sub,amount)}
 const rs=runSlot;runSlot=async function(a,b){FX.summary=false;fxBonusReset();try{return await rs(a,b)}finally{if(a&&FX.bonus&&!FX.summary)rwBonusMoment('Práctica terminada','Premio simulado · saldo sin cambios',0,'end')}}
 const fin=finish;finish=function(n,desc){
  fin(n,desc);if(!$('matrix'))return
  if(FX.bonus&&!FX.summary&&n>0){FX.summary=true;fxBigWin(n,n/(bet||1),true).then(fxBonusReset)}else if(FX.bonus&&!FX.summary&&n===0){rwBonusSet({},'Bono terminado · sin premio');rwBonusMoment('Bono terminado','Sin premio en esta ronda',0,'none');FX.bonus=false}else fxBonusReset()
  const ratio=n/(bet||1)
  if(n>0&&ratio<5){const c=fxCanvas();if(c){fxCoins(Math.round(3+Math.min(ratio,5)*3),c.width/2,c.height*.6,{power:300+ratio*30,spread:1.1});for(let i=0;i<Math.min(7,2+ratio*2);i++)setTimeout(()=>fxClink(i),i*70)}}
 }
}
