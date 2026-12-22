// RasWin · Juegos rápidos (no son tragamonedas): Aviator, Gallina, Minas y Plinko. Dinero ficticio.
// Cada juego decide su resultado con números aleatorios del navegador (crypto) y calcula sus multiplicadores con la fórmula
// publicada de estos juegos: pago = ventaja_de_la_casa / probabilidad_de_llegar_hasta_ahí. Las imágenes son provisorias (emojis y CSS).
const ARCADE={
 100:{name:'Aviator',tag:'Crash',cover:'cover100',rtp:97},
 101:{name:'Gallina',tag:'Cruzar la calle',cover:'cover101',rtp:97},
 102:{name:'Minas',tag:'Diamantes y bombas',cover:'cover102',rtp:97},
 103:{name:'Plinko',tag:'Bolas que caen',cover:'cover103',rtp:99}
}
for(const i in ARCADE)names[i]=ARCADE[i].name
const arcRnd=()=>{const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0]/4294967296}
const arcInt=n=>Math.floor(arcRnd()*n)
const arcFmt=x=>(+x).toLocaleString('es-CL',{minimumFractionDigits:2,maximumFractionDigits:2})
const arcTone=(f,l=.1,v=.03,t='sine',d=0,e=f)=>{try{note(f,l,v,t,d,e)}catch{}}
let arcStop=null,arcId=0
function arcBusy(v){busy=v;const c=$('closeBtn');if(c)c.disabled=v}
// ───────── Matemática pura (se puede probar sin pantalla) ─────────
function crashPoint(r=arcRnd()){const x=Math.floor(100*.97/(1-r))/100;return Math.min(1000,x<1?1:x)}
const CHICKEN=[{k:'Fácil',d:.05,n:22},{k:'Medio',d:.15,n:18},{k:'Difícil',d:.25,n:15},{k:'Extremo',d:.4,n:12}]
const chickenMult=(d,n)=>Math.floor(100*.97/Math.pow(1-d,n))/100
function minesMult(m,k){let p=1;for(let i=0;i<k;i++)p*=(25-i)/(25-m-i);return Math.floor(100*.97*p)/100}
const PLINKO={Bajo:[16,9,2,1.4,1.4,1.2,1.1,1,.5,1,1.1,1.2,1.4,1.4,2,9,16],Medio:[110,41,10,5,3,1.5,1,.5,.3,.5,1,1.5,3,5,10,41,110],Alto:[1000,130,26,9,4,2,.2,.2,.2,.2,.2,2,4,9,26,130,1000]}
// ───────── Piezas comunes ─────────
function arcStake(host,def){
 const id='arcS'+Math.random().toString(36).slice(2,6)
 host.innerHTML='<label class=arcLbl>Apuesta<input id='+id+' type=number min=1 step=1 value='+Math.max(1,Math.min(def||1000,state.cash||1000))+'></label><div class=arcChips><button data-f=.5>½</button><button data-f=2>2×</button><button data-v=1000>1.000</button><button data-v=5000>5.000</button><button data-v=max>Máx</button></div>'
 const inp=$(id)
 host.querySelectorAll('.arcChips button').forEach(b=>b.onclick=()=>{if(inp.disabled)return;const f=b.dataset.f,v=b.dataset.v;inp.value=f?Math.max(1,Math.min(state.cash,Math.floor(+inp.value*f))):v==='max'?Math.max(1,state.cash):Math.min(state.cash,+v)})
 return {inp,get(){const v=Math.floor(+inp.value);return Number.isSafeInteger(v)&&v>=1?v:0},lock(v){inp.disabled=v;host.querySelectorAll('button').forEach(b=>b.disabled=v)}}
}
function arcBanner(root,title,sub,cls=''){
 root.querySelector('.arcBanner')?.remove()
 const b=document.createElement('div');b.className='arcBanner '+cls;b.innerHTML='<b>'+title+'</b><span>'+sub+'</span>';root.append(b)
 setTimeout(()=>b.classList.add('out'),2200);setTimeout(()=>b.remove(),2700)
}
function arcWin(root,amount,mult,label){
 if(amount>0)change(amount,'Premio · '+names[g])
 arcBanner(root,label||'¡Premio!','+'+money(amount)+' · ×'+arcFmt(mult),'win')
 arcTone(660,.12,.05,'triangle');arcTone(880,.14,.05,'triangle',.1);arcTone(1320,.2,.05,'triangle',.2)
 if(mult>=10)party()
}
const arcInfo=(rtp,html)=>'<details class=arcInfo><summary>Cómo se juega · retorno ~'+rtp+' %</summary>'+html+'<p class=fine>Dinero ficticio. El resultado de cada ronda lo decide el azar antes de que decidas; no hay estrategia que cambie el retorno a largo plazo.</p></details>'
// ───────── 100 · Aviator ─────────
function arcAviator(root){
 arcLoadArt()
 root.innerHTML='<div class=avWrap><div class=avHist id=avHist></div><div class=avStage><canvas id=avC width=900 height=420></canvas><div id=avBig class=avBig>1.00×</div><div id=avSub class=avSub></div></div><div class=avBets><div class=avBet id=avB0></div><div class=avBet id=avB1></div></div>'
  +arcInfo(97,'<p>Un avión despega y el multiplicador sube cada instante. Apuesta antes de que despegue y pulsa <b>Retirar</b> cuando quieras: cobras tu apuesta × el multiplicador de ese momento. Si el avión se va volando antes de que retires, pierdes la apuesta. Puedes poner un retiro automático (por ejemplo ×2). Hay dos apuestas independientes. Si apuestas con el avión ya en vuelo, entras en la ronda siguiente.</p>')+'</div>'
 const C=$('avC'),ctx2=C.getContext('2d'),W=C.width,H=C.height
 const S={phase:'wait',m:1,cr:1,t0:0,wait0:performance.now(),hist:[],raf:0,away:0,over:false}
 const slots=[0,1].map(i=>{
  const host=$('avB'+i);host.innerHTML='<div class=avTitle>Apuesta '+(i+1)+'</div><div class=avStk></div><label class=arcLbl>Retiro automático ×<input class=avAuto type=number min=1.01 step=.01 placeholder="sin auto"></label><button class="arcMain avBtn"></button>'
  const o={i,st:'idle',stake:0,mult:0,ctl:arcStake(host.querySelector('.avStk'),state.stakes[100]),auto:host.querySelector('.avAuto'),btn:host.querySelector('.avBtn'),host}
  o.btn.onclick=()=>act(o);return o})
 const busyNow=()=>slots.some(o=>o.st==='ready'||o.st==='flying')
 function label(o){
  const m=S.m,b=o.btn;b.className='arcMain avBtn';b.disabled=false
  if(S.phase==='fly'&&o.st==='flying'){b.textContent='Retirar '+money(Math.floor(o.stake*m));b.classList.add('go')}
  else if(o.st==='ready'){b.textContent=S.phase==='wait'?'Cancelar apuesta ('+money(o.stake)+')':'En cola · cancelar';b.classList.add('cancel')}
  else if(o.st==='cashed'){b.textContent='Retirado ×'+arcFmt(o.mult)+' · +'+money(Math.floor(o.stake*o.mult));b.disabled=true;b.classList.add('ok')}
  else if(o.st==='lost'){b.textContent='Perdida';b.disabled=true;b.classList.add('lost')}
  else b.textContent=S.phase==='wait'?'Apostar':'Apostar en la próxima ronda'
  o.ctl.lock(o.st==='ready'||o.st==='flying');o.auto.disabled=o.st==='ready'||o.st==='flying'
 }
 function act(o){
  if(o.st==='flying'&&S.phase==='fly'){cash(o);return}
  if(o.st==='ready'){change(o.stake,'Devolución · Aviator');o.st='idle';arcBusy(busyNow());label(o);return}
  if(o.st==='idle'||o.st==='cashed'||o.st==='lost'){
   const v=o.ctl.get();if(!v||v>state.cash){arcBanner(root,'Saldo insuficiente','Elige una apuesta menor','lose');return}
   state.stakes[100]=v;change(-v,'Aviator');o.stake=v;o.st='ready';arcBusy(true);arcTone(440,.08,.04,'square');label(o)
  }
 }
 function cash(o){
  const m=Math.floor(S.m*100)/100;o.mult=m;o.st='cashed';const amt=Math.floor(o.stake*m);arcWin(root,amt,m,'¡Retirado a tiempo!');arcBusy(busyNow());label(o)
 }
 function addHist(x){S.hist.unshift(x);S.hist.length=Math.min(S.hist.length,24);$('avHist').innerHTML=S.hist.map(v=>'<i class="'+(v<2?'lo':v<10?'mid':'hi')+'">'+arcFmt(v)+'×</i>').join('')}
 function startWait(){
  S.phase='wait';S.m=1;S.away=0;S.wait0=performance.now()
  slots.forEach(o=>{if(o.st==='cashed'||o.st==='lost')o.st='idle'});slots.forEach(label)
  $('avBig').className='avBig wait';$('avBig').textContent='Próxima ronda';draw()
 }
 function startFly(){
  S.phase='fly';S.cr=crashPoint();S.t0=performance.now();S.m=1
  slots.forEach(o=>{if(o.st==='ready')o.st='flying'});slots.forEach(label);$('avBig').className='avBig fly';$('avSub').textContent=''
 }
 function crash(){
  S.phase='crash';S.m=S.cr;S.crashAt=performance.now();addHist(S.cr)
  let lost=0;slots.forEach(o=>{if(o.st==='flying'){o.st='lost';lost+=o.stake}});arcBusy(busyNow())
  $('avBig').className='avBig crash';$('avBig').textContent=arcFmt(S.cr)+'×';$('avSub').textContent='¡SE FUE VOLANDO!'
  arcTone(220,.7,.06,'sawtooth',0,45);slots.forEach(label)
 }
 let lastTick=0
 function loop(now){
  if(S.over)return;S.raf=requestAnimationFrame(loop)
  if(S.phase==='wait'){
   const left=Math.max(0,6-(now-S.wait0)/1000);$('avSub').textContent='Despegue en '+left.toFixed(1)+' s · haz tus apuestas'
   if(left<=0)startFly()
  }else if(S.phase==='fly'){
   const t=(now-S.t0)/1000;let m=Math.exp(.07*t)
   if(m>=S.cr){crash()}else{
    S.m=m;$('avBig').textContent=arcFmt(Math.floor(m*100)/100)+'×'
    slots.forEach(o=>{if(o.st==='flying'){const a=+o.auto.value;if(a>=1.01&&m>=a){S.m=a;cash(o);S.m=m}else label(o)}})
    if(now-lastTick>450){lastTick=now;arcTone(180+Math.min(m,30)*25,.07,.012,'triangle')}
   }
  }else if(S.phase==='crash'){
   S.away=Math.min(1,(now-S.crashAt)/900);if(now-S.crashAt>3200)startWait()
  }
  draw(now)
 }
 function draw(now=performance.now()){
  ctx2.clearRect(0,0,W,H)
  ctx2.fillStyle='#fff3';for(let k=0;k<12;k++)ctx2.fillRect(W-((now*.18+k*173)%(W+90)),(k*97+23)%H,25+k*4,1)
  if(S.phase==='wait'){arcPlane(ctx2,W/2,H*.51+Math.sin(now/325)*6,Math.min(242,W*.28),-.09,now);return}

  const tNow=Math.log(S.m)/.07,tMax=Math.max(9,tNow*1.12),yMax=Math.max(2.2,S.m*1.2)
  const px=t=>68+t/tMax*(W-152),py=m=>H-60-(m-1)/(yMax-1)*(H-134)
  ctx2.beginPath();ctx2.moveTo(px(0),H-60)
  const steps=70;for(let i=0;i<=steps;i++){const t=tNow*i/steps;ctx2.lineTo(px(t),py(Math.exp(.07*t)))}
  const ex=px(tNow),ey=py(S.m);ctx2.strokeStyle='#ff2d55';ctx2.lineWidth=5;ctx2.lineJoin='round';ctx2.stroke();ctx2.shadowBlur=10;ctx2.shadowColor='#ff9045';ctx2.strokeStyle='#fff6c8';ctx2.lineWidth=3;ctx2.stroke();ctx2.shadowBlur=0
  ctx2.lineTo(ex,H-60);ctx2.closePath();const g2=ctx2.createLinearGradient(0,ey,0,H);g2.addColorStop(0,'#ff2d5566');g2.addColorStop(1,'#ff2d5500');ctx2.fillStyle=g2;ctx2.fill()
  const ang=Math.atan2(py(Math.exp(.07*tNow))-py(Math.exp(.07*Math.max(0,tNow-.4))),px(tNow)-px(Math.max(0,tNow-.4)))
  ctx2.save();ctx2.globalAlpha=1-S.away*.6;arcPlane(ctx2,ex+S.away*(W-ex+100),ey-S.away*180,132,ang,now);ctx2.restore()
 }
 arcStop=()=>{S.over=true;cancelAnimationFrame(S.raf)}
 slots.forEach(label);startWait();S.raf=requestAnimationFrame(loop)
}
// ───────── 101 · Gallina ─────────
function arcChicken(root){
 const LW=78
 root.innerHTML='<div class=chWrap><div class=chTop><div class=chDiff id=chDiff></div><div class=chBox><small>Multiplicador</small><b id=chMult>×1.00</b></div><div class=chBox><small>Si cobras</small><b id=chPot></b></div></div><div class=chRoad id=chRoad><div class=chStartZone></div><div id=chLanes class=chLanes></div><div class=chEnd></div><div class=chHen id=chHen></div></div><div class=chCtl><div id=chStk class=chStk></div><div class=chBtns><button class="arcMain" id=chGo></button><button class="arcMain ghost" id=chCash disabled>Cobrar</button></div></div>'
  +arcInfo(97,'<p>Ayuda a la gallina a cruzar la calle carril por carril. Cada carril que cruzas sube tu multiplicador, pero en cada uno puede aparecer un auto. Si llegas a cobrar antes de que te atropellen, te llevas apuesta × multiplicador. Elige la dificultad: en <b>Fácil</b> el peligro por carril es del 5 %, en <b>Medio</b> 15 %, en <b>Difícil</b> 25 % y en <b>Extremo</b> 40 %; mientras más difícil, más sube el multiplicador. Cruzar todos los carriles cobra solo.</p>')+'</div>'
 const stk=arcStake($('chStk'),state.stakes[101]);let diff=1
 const S={on:false,lane:0,die:Infinity,bet:0,d:CHICKEN[1]}
 const dbtns=CHICKEN.map((c,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=c.k;b.onclick=()=>{if(S.on)return;diff=i;build()};$('chDiff').append(b);return b})
 function mAt(n){return n?chickenMult(S.d.d,n):1}
 function build(){
  S.d=CHICKEN[diff];S.lane=0;S.die=Infinity;dbtns.forEach((b,i)=>b.classList.toggle('on',i===diff))
  $('chLanes').innerHTML=Array.from({length:S.d.n},(_,i)=>'<div class=chLane style="--dur:'+(2.2+arcRnd()*2.8).toFixed(2)+'s;--dl:-'+(arcRnd()*4).toFixed(2)+'s;--dir:'+(i%2?'reverse':'normal')+'"><i class="chCar car'+arcInt(3)+'"></i><div class=chMan>×'+arcFmt(mAt(i+1))+'</div></div>').join('')
$('chHen').className='chHen';hen(0);$('chRoad').scrollLeft=0;ui()
 }
 function hen(l){const x=l?70+(l-.5)*LW:35;$('chHen').style.left=(x-34)+'px';const r=$('chRoad');r.scrollTo({left:Math.max(0,x-r.clientWidth/2),behavior:'smooth'})}
 function ui(){
  $('chMult').textContent='×'+arcFmt(mAt(S.lane));$('chPot').textContent=money(Math.floor(S.bet*mAt(S.lane)))
  const next=S.lane<S.d.n?'Avanzar ▶ ×'+arcFmt(mAt(S.lane+1)):'';$('chGo').textContent=S.on?next:'Empezar';$('chCash').disabled=!(S.on&&S.lane>0)
  $('chCash').textContent=S.on&&S.lane>0?'Cobrar '+money(Math.floor(S.bet*mAt(S.lane))):'Cobrar'
  stk.lock(S.on);dbtns.forEach(b=>b.disabled=S.on)
  root.querySelectorAll('.chLane').forEach((e,i)=>{e.classList.toggle('done',i<S.lane);e.classList.toggle('upNext',S.on&&i===S.lane)})
 }
 async function go(){
  if(!S.on){
   const v=stk.get();if(!v||v>state.cash){arcBanner(root,'Saldo insuficiente','Elige una apuesta menor','lose');return}
   build();   state.stakes[101]=v;change(-v,'Gallina');S.bet=v;S.on=true;S.lane=0
   S.die=Infinity;for(let i=1;i<=S.d.n;i++)if(arcRnd()<S.d.d){S.die=i;break}
   arcBusy(true);ui();return
  }
  if(S.busyStep||S.lane>=S.d.n)return
  S.busyStep=true;const L=S.lane+1;$('chGo').disabled=true;$('chCash').disabled=true;$('chLanes').children[L-1].classList.add('crossing')
  if(L===S.die){
   hen(L-1+.55);arcTone(300,.12,.04,'square');
   const lane=$('chLanes').children[L-1],car=document.createElement('i');car.className='chHit';lane.append(car)
   await new Promise(r=>setTimeout(r,520));$('chHen').classList.add('dead');lane.classList.add('boom');arcTone(130,.5,.07,'sawtooth',0,40)
   S.on=false;arcBusy(false);arcBanner(root,'¡Atropellada!','Perdiste '+money(S.bet),'lose');S.busyStep=false;$('chGo').disabled=false;
   S.bet=0;ui();$('chGo').textContent='Intentar de nuevo';return
  }
  S.lane=L;hen(L);$('chHen').classList.add('hop');arcTone(500+L*30,.08,.04,'triangle');await new Promise(r=>setTimeout(r,330));$('chHen').classList.remove('hop');S.busyStep=false;$('chGo').disabled=false
  if(L>=S.d.n){cashOut(true);return}
  ui()
 }
 function cashOut(full){
  if(!S.on||S.busyStep&&!full)return
  const m=mAt(S.lane),amt=Math.floor(S.bet*m);S.on=false;arcBusy(false);arcWin(root,amt,m,full?'¡Cruzaste toda la calle!':'¡Cobrado a tiempo!');ui();$('chGo').textContent='Jugar otra vez'
 }
 $('chGo').onclick=go;$('chCash').onclick=()=>cashOut(false)
 build();arcStop=()=>{}
}
// ───────── 102 · Minas ─────────
function arcMines(root){
 root.innerHTML='<div class=mnWrap><div class=mnSide><div id=mnStk></div><label class=arcLbl>Minas: <b id=mnCnt>3</b><input id=mnRange type=range min=1 max=24 value=3></label><div class=arcChips id=mnQuick><button data-v=1>1</button><button data-v=3>3</button><button data-v=5>5</button><button data-v=10>10</button><button data-v=24>24</button></div><button class="arcMain" id=mnGo>Empezar</button><button class="arcMain ghost" id=mnRand disabled>Casilla al azar</button><button class="arcMain ghost" id=mnCash disabled>Cobrar</button><div class=mnStat><div><small>Gemas</small><b id=mnGems>0</b></div><div><small>Multiplicador</small><b id=mnMult>×1.00</b></div><div><small>Siguiente</small><b id=mnNext>—</b></div></div></div><div class=mnBoard id=mnBoard></div></div>'
  +arcInfo(97,'<p>Tablero de 25 casillas con minas escondidas (tú eliges cuántas, de 1 a 24). Cada casilla segura que destapas es un diamante y sube tu multiplicador; mientras más minas, más rápido sube. Puedes cobrar cuando quieras. Si destapas una mina, pierdes la apuesta. Con 1 mina cada diamante sube poco; con 24 minas un solo acierto paga ×24,25.</p>')+'</div>'
 const stk=arcStake($('mnStk'),state.stakes[102]);const S={on:false,m:3,mines:new Set(),open:new Set(),bet:0}
 const board=$('mnBoard');board.innerHTML=Array.from({length:25},(_,i)=>'<button class=mnTile disabled aria-label="Casilla '+(i+1)+'" data-i='+i+'><span></span></button>').join('')
 const tiles=[...board.children]
 const setM=v=>{S.m=Math.max(1,Math.min(24,v));$('mnCnt').textContent=S.m;$('mnRange').value=S.m;ui()}
 $('mnRange').oninput=e=>{if(!S.on)setM(+e.target.value)}
 $('mnQuick').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(!S.on)setM(+b.dataset.v)})
 function ui(){
  $('mnQuick').querySelectorAll('button').forEach(b=>b.classList.toggle('on',+b.dataset.v===S.m))
  const k=S.open.size;$('mnGems').textContent=k+' / '+(25-S.m);$('mnMult').textContent='×'+arcFmt(k?minesMult(S.m,k):1)
  $('mnNext').textContent=k<25-S.m?'×'+arcFmt(minesMult(S.m,k+1)):'—'
  $('mnGo').disabled=S.on;$('mnRand').disabled=!S.on;$('mnCash').disabled=!(S.on&&k>0);$('mnCash').textContent=S.on&&k>0?'Cobrar '+money(Math.floor(S.bet*minesMult(S.m,k))):'Cobrar'
  stk.lock(S.on);$('mnRange').disabled=S.on;$('mnQuick').querySelectorAll('button').forEach(b=>b.disabled=S.on)
 }
 function start(){
  const v=stk.get();if(!v||v>state.cash){arcBanner(root,'Saldo insuficiente','Elige una apuesta menor','lose');return}
  state.stakes[102]=v;change(-v,'Minas');S.bet=v;S.on=true;S.open=new Set();S.mines=new Set()
  const pool=Array.from({length:25},(_,i)=>i);for(let i=0;i<S.m;i++)S.mines.add(pool.splice(arcInt(pool.length),1)[0])
  tiles.forEach(t=>{t.className='mnTile';t.setAttribute('aria-label','Casilla '+(+t.dataset.i+1));t.disabled=false});arcBusy(true);ui()
 }
 function end(win,hit){
  S.on=false;arcBusy(false)
  tiles.forEach((t,i)=>{t.disabled=true;if(!S.open.has(i)){t.classList.add('rev');t.setAttribute('aria-label',(S.mines.has(i)?'Bomba ':'Gema ')+(i+1));if(S.mines.has(i))t.classList.add('mine')}})
  if(hit!=null)tiles[hit].classList.add('boom')
  ui()
 }
 function pick(i){
  if(!S.on||S.open.has(i))return
  if(S.mines.has(i)){arcTone(120,.5,.07,'sawtooth',0,40);end(false,i);arcBanner(root,'¡BOOM!','Perdiste '+money(S.bet),'lose');board.classList.add('shake');setTimeout(()=>board.classList.remove('shake'),500);return}
  S.open.add(i);const t=tiles[i];t.classList.add('found');t.setAttribute('aria-label','Gema '+(i+1));t.disabled=true;arcTone(700+S.open.size*45,.1,.04,'triangle')
  if(S.open.size>=25-S.m){const m=minesMult(S.m,S.open.size);end(true);arcWin(root,Math.floor(S.bet*m),m,'¡Tablero limpio!');return}
  ui()
 }
 tiles.forEach((t,i)=>t.onclick=()=>pick(i))
 $('mnGo').onclick=start
 $('mnRand').onclick=()=>{const left=tiles.map((_,i)=>i).filter(i=>!S.open.has(i));pick(left[arcInt(left.length)])}
 $('mnCash').onclick=()=>{if(!S.on||!S.open.size)return;const m=minesMult(S.m,S.open.size);end(true);arcWin(root,Math.floor(S.bet*m),m,'¡Cobrado!')}
 setM(3);arcStop=()=>{}
}
// ───────── 103 · Plinko ─────────
function arcPlinko(root){
 root.innerHTML='<div class=plWrap><div class=plSide><div id=plStk></div><label class=arcLbl>Riesgo</label><div class=arcChips id=plRisk><button data-v=Bajo class=on>Bajo</button><button data-v=Medio>Medio</button><button data-v=Alto>Alto</button></div><button class="arcMain" id=plDrop>Soltar bola</button><button class="arcMain ghost" id=plAuto>Auto: apagado</button><div class=plHist id=plHist></div></div><canvas id=plC width=640 height=600 class=plC></canvas></div>'
  +arcInfo(99,'<p>Suelta una bola desde arriba: rebota en las clavijas y cae en una de las 17 casillas de abajo. Cada casilla trae un multiplicador y cobras apuesta × multiplicador. Las casillas de los bordes pagan más pero son muy raras; las del centro pagan poco o menos de lo apostado. El riesgo cambia los multiplicadores: <b>Bajo</b> reparte parejo, <b>Alto</b> paga hasta ×1000 en los bordes y casi nada en el centro. Puedes soltar varias bolas a la vez.</p>')+'</div>'
 const stk=arcStake($('plStk'),state.stakes[103]);const C=$('plC'),cx=C.getContext('2d'),W=C.width,H=C.height
 const ROWS=16,DX=34,DY=30,X0=W/2,Y0=50;let risk='Bajo',balls=[],auto=false,autoT=0,over=false,hist=[],raf=0
 const pegX=(r,j)=>X0+(j-(r+2)/2)*DX,rowY=r=>Y0+r*DY
 const slotY=Y0+ROWS*DY+8
 const slotCol=m=>m>=100?'#ff2d55':m>=10?'#ff7a2d':m>=2?'#f2b134':m>=1?'#d9d94a':'#7be07b'
 $('plRisk').querySelectorAll('button').forEach(b=>b.onclick=()=>{risk=b.dataset.v;$('plRisk').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))})
 function drop(){
  const v=stk.get();if(!v||v>state.cash){arcBanner(root,'Saldo insuficiente','Elige una apuesta menor','lose');auto=false;$('plAuto').textContent='Auto: apagado';return}
  state.stakes[103]=v;change(-v,'Plinko');const bits=Array.from({length:ROWS},()=>arcRnd()<.5?1:0)
  balls.push({bits,pts:pts(bits),t:0,v,risk,slot:bits.reduce((a,b)=>a+b,0)});arcBusy(true);arcTone(520,.05,.03,'square')
 }
 function pts(bits){const q=[{x:X0,y:Y0-30}];let kk=0;for(let r=0;r<ROWS;r++){q.push({x:X0+(kk-r/2)*DX,y:rowY(r)});kk+=bits[r]}q.push({x:X0+(kk-ROWS/2)*DX,y:slotY+14});return q}
 function pos(b){const i=Math.min(b.pts.length-2,Math.floor(b.t)),e=Math.min(1,b.t-i),A=b.pts[i],B=b.pts[i+1];return{x:A.x+(B.x-A.x)*e,y:A.y+(B.y-A.y)*e-Math.sin(Math.PI*e)*(i===0?4:10)}}
 function land(b){
  const mult=PLINKO[b.risk][b.slot],amt=Math.floor(b.v*mult);if(amt>0)change(amt,'Premio · Plinko')
  hist.unshift({m:mult});hist.length=Math.min(8,hist.length);$('plHist').innerHTML=hist.map(h=>'<i style="background:'+slotCol(h.m)+'">'+h.m+'×</i>').join('')
  flashes.push({s:b.slot,t:performance.now(),m:mult});arcTone(300+mult*20,.14,.04,'triangle')
  if(mult>=10){arcBanner(root,'¡×'+mult+'!','+'+money(amt),'win');party()}else if(mult>=2)arcBanner(root,'×'+mult,'+'+money(amt),'win')
 }
 const flashes=[]
 function draw(now){
  if(over)return;raf=requestAnimationFrame(draw)
  cx.clearRect(0,0,W,H);arcNight(cx,W,H,now);while(flashes.length&&now-flashes[0].t>500)flashes.shift()
  for(let r=0;r<ROWS;r++)for(let j=0;j<r+3;j++)arcPeg(cx,pegX(r,j),rowY(r),balls.some(b=>Math.floor(b.t)===r+1&&b.pts[r+1].x===pegX(r,j)&&b.t%1<.65))
  const tb=PLINKO[risk]
  tb.forEach((m,i)=>{
   const x=X0+(i-8)*DX,f=flashes.find(f=>f.s===i&&now-f.t<400),pulse=f?1-(now-f.t)/400:0
   cx.fillStyle=slotCol(m);cx.globalAlpha=.9;cx.beginPath();cx.roundRect(x-DX/2+2,slotY+(pulse?4:0),DX-4,30,6);cx.fill();cx.globalAlpha=1;cx.fillStyle='#fff6';cx.fillRect(x-DX/2+6,slotY+(pulse?4:0)+2,DX-12,2)
   cx.fillStyle='#111';cx.font='bold 13px Arial';cx.textAlign='center';cx.fillText(m>=1000?'1K':m,x,slotY+(pulse?4:0)+19)
  })
  const dt=Math.min(.2,(now-(draw.last||now))/1000);draw.last=now
  for(const b of balls){b.t+=dt*(b.t<1?5:8);if(b.t>=17){b.gone=true;land(b);continue}arcOrb(cx,pos(b),b)}
  balls=balls.filter(b=>!b.gone);arcBusy(balls.length>0)
  if(auto&&now-autoT>650){autoT=now;if(balls.length<6)drop()}
 }
 $('plDrop').onclick=drop
 $('plAuto').onclick=()=>{auto=!auto;$('plAuto').textContent='Auto: '+(auto?'encendido':'apagado')}
 arcStop=()=>{over=true;cancelAnimationFrame(raf)}
 raf=requestAnimationFrame(draw)
}
// ───────── Menú del lobby y arranque ─────────
const ARC_UI={100:arcAviator,101:arcChicken,102:arcMines,103:arcPlinko}
function arcOpen(i){
 arcStop?.();arcStop=null;try{resetSessionView?.()}catch{}
 stopMusic();g=i;busy=false;hand=false;arcBusy(false)
 $('title').textContent=i>=100&&i<=103?'Juegos r\u00e1pidos':names[i];$('body').innerHTML='<div id=arc class="arc a'+i+'"></div>'
 ARC_UI[i]($('arc'));if(i>=100&&i<=103)arcFrame(+i,$('arc'));$('modal').showModal()
}
{const p=play;play=function(i){if(!ARCADE[i])return p(i);arcOpen(i)}}
$('modal').addEventListener('close',()=>{if($('modal').open)return;if(arcStop){arcStop();arcStop=null}if(ARCADE[g]){busy=false;arcBusy(false)}})
function arcCards(q){
 const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
 return Object.entries(ARCADE).filter(([i,a])=>norm(a.name+' '+a.tag+' juegos rapidos').includes(q)).map(([i,a])=>'<article><button class=tile onclick="play('+i+')">' + (a.cover?'<span class="art arcCover '+a.cover+'">':'<span class="art arcArt" style="background:'+a.bg+'">'+(a.img?'<img class=arcImg src="'+a.img+'" alt="">':'<em>'+a.ico+'</em>'))+'</span>'+a.name+'</button><small>Juegos rápidos · '+a.tag+'</small></article>').join('')
}
{const r=render
 render=function(){
  r()
  const q=($('search').value||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()
  if(cat===6){$('heading').innerHTML=icon(4)+' Juegos rápidos';$('grid').innerHTML=arcCards(q)||'<p>Sin juegos aquí todavía.</p>'}
  else if(cat===0&&!$('studio').selectedIndex&&$('sortSel')?.value!=='az'){$('grid').insertAdjacentHTML('afterbegin',arcCards(q))}
  document.querySelectorAll('#nav > button').forEach((b,i)=>b.classList.toggle('active',i===cat))
 }
 if(!$('arcNav')){const b=document.createElement('button');b.id='arcNav';b.innerHTML='⚡ Rápidos';b.onclick=()=>{cat=6;render()};$('nav').insertBefore(b,$('studio'))}
}
render()
