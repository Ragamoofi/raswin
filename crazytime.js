// RasWin · Crazy Time: ruleta en vivo de 54 casillas con Top Slot y cuatro bonos (Coin Flip, Cash Hunt, Pachinko y Crazy Time).
// Es una simulación: la "presentadora" es un personaje y las rondas se repiten solas, como en la mesa real. Dinero ficticio.
// Reglas basadas en la mesa de Evolution: pagan 1:1, 2:1, 5:1 y 10:1 (más tu apuesta); los bonos pagan su multiplicador (más tu apuesta).
const CT_SPOTS=[
 {k:'1',label:'1',n:1,color:'#4cc9f0',ico:'1'},{k:'2',label:'2',n:2,color:'#ffcf4a',ico:'2'},{k:'5',label:'5',n:5,color:'#ff7bd1',ico:'5'},{k:'10',label:'10',n:10,color:'#9d6bff',ico:'10'},
 {k:'cf',label:'Coin Flip',color:'#34d399',ico:'🪙'},{k:'pa',label:'Pachinko',color:'#fb923c',ico:'🔴'},{k:'ch',label:'Cash Hunt',color:'#22d3ee',ico:'🎯'},{k:'ct',label:'Crazy Time',color:'#ef4444',ico:'🤪'}
]
const CT_BY=Object.fromEntries(CT_SPOTS.map(s=>[s.k,s]))
const CT_COUNT={'1':21,'2':13,'5':7,'10':4,cf:4,ch:2,pa:2,ct:1}
// Orden de la rueda: 9 bonos repartidos y números intercalados sin repetirse seguidos
const CT_WHEEL=(()=>{
 // 9 bonos a distancia pareja y los números repartidos por cuotas (10, 5, 2 y el resto 1) para que no se apelmacen
 const out=Array(54).fill(null),bonus=['cf','pa','cf','ch','cf','ct','cf','pa','ch']
 bonus.forEach((b,i)=>{out[i*6+3]=b})
 const free=()=>out.map((v,i)=>v?-1:i).filter(i=>i>=0)
 for(const [k,n] of [['10',4],['5',7],['2',13]]){
  const f=free();for(let j=0;j<n;j++){const want=Math.floor((j+.5)*f.length/n);let p=want,tries=0
   const bad=q=>{const a=out[(f[q]+53)%54],b=out[(f[q]+1)%54];return out[f[q]]||a===k||b===k}
   while(bad(p%f.length)&&tries<f.length){p++;tries++}
   out[f[p%f.length]]=k}
 }
 free().forEach(i=>{out[i]='1'})
 return out
})()
// ───────── Matemática (pura) ─────────
const wpick=t=>{let s=0;for(const x of t)s+=x[1];let r=arcRnd()*s;for(const x of t){r-=x[1];if(r<0)return x[0]}return t[t.length-1][0]}
const CF_T=[[2,.22],[3,.17],[4,.12],[5,.10],[7,.09],[10,.09],[15,.06],[20,.05],[25,.04],[50,.04],[100,.02]]
const CH_T=[[5,18],[6,14],[7,11],[8,10],[10,10],[12,8],[15,7],[20,7],[25,6],[30,5],[50,4],[75,3],[100,3],[200,2]]
const PA={W:760,H:560,N:16,rows:11,pegTop:100,pegBot:410,PR:4.5,BR:9,slotTop:435}
PA.SX=PA.W/PA.N;PA.pegs=[]
for(let r=0;r<PA.rows;r++){const y=PA.pegTop+(PA.pegBot-PA.pegTop)*r/(PA.rows-1),off=r%2?PA.SX/2:0;for(let x=0;x<=PA.N;x++){const px=x*PA.SX+off;if(px<12||px>PA.W-12)continue;PA.pegs.push([px,y])}}
// Valores calibrados con 120.000 caídas simuladas con esta misma física: valor esperado del bono ≈ 21×
const PA_LAYOUT=[120,60,25,12,'D',6,4,2,2,3,5,'D',8,18,45,90]
const CTW_T=[[2,6],[3,5],[5,6],[7,5],[10,6],[15,7],[20,6],[25,5],[50,5],[100,4],[200,2],[500,1],['D',4],['T',2]]
const TOP_Q={'1':.094,'2':.099,'5':.056,'10':.039,cf:.035,pa:.032,ch:.035,ct:.036}
const TOP_M=[[2,.38],[3,.24],[5,.16],[10,.11],[15,.05],[25,.04],[50,.02]]
function ctTopSlot(){let r=arcRnd();for(const k in TOP_Q){r-=TOP_Q[k];if(r<0)return{spot:k,m:wpick(TOP_M)}}return null}
function ctSpin(){return arcInt(54)}
function cfRound(){return{red:wpick(CF_T),blue:wpick(CF_T),win:arcRnd()<.5?'red':'blue'}}
function chBoard(){const a=[];for(const [v,c] of CH_T)for(let i=0;i<c;i++)a.push(v);for(let i=a.length-1;i>0;i--){const j=arcInt(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function paSim(x0){
 let x=x0,y=30,vx=(arcRnd()-.5)*40,vy=0,t=0;const dt=1/120,G=1100,E=.42,frames=[],hits={},{PR,BR,pegs,W,SX,slotTop,N}=PA
 while(y<slotTop&&t<30){vy+=G*dt;x+=vx*dt;y+=vy*dt;t+=dt
  for(let i=0;i<pegs.length;i++){const dx=x-pegs[i][0],dy=y-pegs[i][1],m=PR+BR;if(Math.abs(dx)>m||Math.abs(dy)>m)continue;const d=Math.hypot(dx,dy);if(d<m&&d>0){const nx=dx/d,ny=dy/d;x=pegs[i][0]+nx*m;y=pegs[i][1]+ny*m;const vn=vx*nx+vy*ny;if(vn<0){vx-=(1+E)*vn*nx;vy-=(1+E)*vn*ny;vx+=(arcRnd()-.5)*30;vx*=.985;hits[frames.length]=i}}}
  if(x<BR){x=BR;vx=Math.abs(vx)*E}if(x>W-BR){x=W-BR;vx=-Math.abs(vx)*E}
  frames.push([x,y])}
 return{frames,hits,slot:Math.min(N-1,Math.max(0,Math.floor(x/SX)))}
}
function paRound(){
 const drops=[];let mult=1
 for(let i=0;i<8;i++){const zone=4+arcInt(9),s=paSim((zone+.5)*PA.SX+(arcRnd()-.5)*10),v=PA_LAYOUT[s.slot];drops.push({...s,zone,mult});if(v==='D'){mult*=2;continue}return{drops,value:Math.min(10000,v*mult)}}
 return{drops,value:10000}
}
function ctwLayout(){const a=[];for(const [v,c] of CTW_T)for(let i=0;i<c;i++)a.push(v);for(let i=a.length-1;i>0;i--){const j=arcInt(i+1);[a[i],a[j]]=[a[j],a[i]]}
 // separar DOUBLE/TRIPLE seguidos
 for(let i=1;i<a.length;i++)if(typeof a[i]==='string'&&typeof a[i-1]==='string'){const j=(i+7)%a.length;[a[i],a[j]]=[a[j],a[i]]}
 return a}
// ───────── Presentación ─────────
const CT_LINES={bet:['¡Hagan sus apuestas!','¡La mesa está abierta, elijan sus casillas!','Apuesten con calma, la ruleta espera.'],close:['¡No va más!','Apuestas cerradas. ¡Que gire!'],spin:['¡Y la rueda gira!','¡Vamos, vamos, vamos!'],num:['¡Cae el {n}!','Es un {n}. ¡Seguimos!'],bonus:{cf:'¡COIN FLIP! ¡Una moneda decide!',pa:'¡PACHINKO! ¡Que caiga la bola!',ch:'¡CASH HUNT! ¡Apunten con cuidado!',ct:'¡¡CRAZY TIME!! ¡La ruleta loca!'}}
const ctPick=a=>a[arcInt(a.length)]
// ── Arte opcional: si existe arte/crazytime/<nombre>.png se usa; si no, queda el dibujo provisorio
const CT_ART={},CT_ART_LIST=['segmento_cf','segmento_pa','segmento_ch','segmento_ct','tarjeta_cf','tarjeta_pa','tarjeta_ch','tarjeta_ct','fondo','presentadora','ico_coinflip','ico_cashhunt','ico_pachinko','ico_crazytime','moneda_roja','moneda_azul','ficha_500','ficha_1000','ficha_5000','ficha_10000','ficha_50000','bola','ruleta_marco','hub_fondo','bandera_roja','bandera_verde','bandera_azul','escenario_bono','pachinko_tablero','cashhunt_1','cashhunt_2','cashhunt_3','cashhunt_4','cashhunt_5','cashhunt_6','cashhunt_7','cashhunt_8']
// Las imágenes se piden recién al entrar a Crazy Time (en la versión web no se descargan con el lobby)
// Imagen de fondo de cada bono, en la ruleta y en su tarjeta de apuesta
// Tarjetas de bono: arte a medida (tarjeta_<bono>.png) o, mientras no exista, una composición con el arte que ya hay
const CT_BONUS_CARD={cf:['moneda_roja','moneda_azul'],pa:['pachinko_tablero'],ch:['cashhunt_1','cashhunt_4','cashhunt_7'],ct:['escenario_bono']}
function ctLoadArt(){if(ctLoadArt.done)return;ctLoadArt.done=1;CT_ART_LIST.forEach(n=>{const im=new Image();im.onload=()=>{CT_ART[n]=im;window.ctArtHook?.()};im.src=(window.CT_ARTDATA&&CT_ARTDATA[n])||'arte/crazytime/'+n+'.png'})}
const CT_ICON={cf:'ico_coinflip',ch:'ico_cashhunt',pa:'ico_pachinko',ct:'ico_crazytime'}
const icoHTML=(k,px)=>CT_ART[CT_ICON[k]]?'<img class=icoI src="'+CT_ART[CT_ICON[k]].src+'" style="width:'+(px||22)+'px;height:'+(px||22)+'px" alt="">':'<span class=icoI>'+CT_BY[k].label.charAt(0)+'</span>'
function arcCrazy(root){ctLoadArt();
 root.innerHTML='<div class="ct" id=ct><div class=ctHead><div class=ctHost><div class=ctAvatar>🎤</div><div class=ctSay id=ctSay>Bienvenidos a Crazy Time</div></div><div class=ctHist id=ctHist></div><div class=ctClock><b id=ctTime>15</b><small id=ctPhase>APUESTAS</small><i id=ctBar></i></div></div>'
  +'<div class=ctMain><div class=ctSide><div class=ctTop id=ctTop><div class=ctTopTitle>TOP SLOT</div><div class=ctReels><div class=ctReel id=ctReelA>?</div><div class=ctReel id=ctReelB>×?</div></div><div class=ctTopCap id=ctTopCap></div></div><div class=ctStats id=ctStats></div><div class=ctFeed><div class=ctPlayers>👥 <b id=ctPl>1.248</b> jugando</div><div id=ctFeed><div class=ctEmpty>Esperando el primer resultado…</div></div></div></div>'
  +'<div class=ctWheelBox><div class=ctLed></div><div class=ctPtr id=ctPtr></div><div class=ctWheel id=ctWheel><canvas id=ctC width=1000 height=1000></canvas></div><div class="ctHub ok" id=ctHub><svg class=ctRing viewBox="0 0 100 100"><circle class=rbg cx=50 cy=50 r=45 /><circle class=rfg id=ctRingFg cx=50 cy=50 r=45 pathLength=100 /></svg><b id=ctHubT>15</b><small id=ctHubL>HAGAN SUS APUESTAS</small></div><div class=ctRes id=ctRes></div></div>'
  +'<div class=ctSide2><div class=ctBox><small>Apuesta total</small><b id=ctTotal>$0</b></div><div class=ctBox><small>Ganancia de la ronda</small><b id=ctWinBox>$0</b></div><div class=ctBox><small>Rondas</small><b id=ctRounds>0</b></div></div></div>'
  +'<div class=ctTable id=ctTable></div><div class=ctChips><div class=ctChipRow id=ctChips></div><div class=ctAct><button id=ctUndo>↶ Deshacer</button><button id=ctClear>Quitar todo</button><button id=ctDouble>2× apuestas</button><button id=ctRepeat>Repetir última</button></div></div>'
  +'<div class=ctBonus id=ctBonus hidden></div>'
  +arcInfo(95,'<p>Es la ruleta gigante de Crazy Time, con 54 casillas: 21 de «1», 13 de «2», 7 de «5», 4 de «10» y 9 de bonos (4 Coin Flip, 2 Cash Hunt, 2 Pachinko y 1 Crazy Time). Apuestas a las casillas que quieras antes de que cierre el tiempo. Si la rueda cae en un número, ese número paga su valor a 1 (más tu apuesta). Si cae en un bono y apostaste a él, juegas ese bono y cobras el multiplicador que salga. El <b>Top Slot</b> sorteó antes de cada giro una casilla con multiplicador (de ×2 a ×50): si la rueda cae justo ahí, el pago se multiplica.</p><p><b>Coin Flip:</b> dos multiplicadores (rojo y azul) y una moneda; paga el del lado que cae. <b>Cash Hunt:</b> 108 objetivos ocultos con multiplicadores; eliges uno y disparas. <b>Pachinko:</b> una bola cae por un tablero y cobras el multiplicador de la casilla; si cae en DOUBLE todos los premios se duplican y vuelve a caer. <b>Crazy Time:</b> eliges una de tres banderas (roja, verde o azul) en una rueda de 64 casillas; si te toca DOUBLE o TRIPLE los premios se multiplican y la rueda gira otra vez.</p>')
 const S={over:false,phase:'bet',t:0,bets:{},hist:[],rounds:0,chip:1000,last:{},stats:{},angle:0,roundBets:0,top:null,timers:[]}
 CT_SPOTS.forEach(s=>{S.bets[s.k]=0;S.stats[s.k]=0})
 const $c=id=>$(id),say=t=>{$('ctSay').textContent=t;const a=document.querySelector('.ctAvatar');if(a){a.classList.remove('talk');void a.offsetWidth;a.classList.add('talk')}}
 const sleep=ms=>new Promise(r=>{S.timers.push(setTimeout(r,ms))})
 const alive=()=>!S.over
 // ── rueda
 const C=$('ctC'),cx=C.getContext('2d'),W=C.width,R=W/2,STEP=Math.PI*2/54
 function drawWheel(){
  const WH={'1':['#2a86d8','#123f73'],'2':['#f6b800','#9a6400'],'5':['#ea4a9c','#8f1659'],'10':['#8d52ff','#45188c'],cf:['#1fbf77','#08653c'],pa:['#f58220','#8f4306'],ch:['#16b9d1','#075c6c'],ct:['#e8303a','#7a0c14']}
  const FONT="'Arial Black','Segoe UI Black',Impact,sans-serif",IN=R*.27,OUT=R*.89
  cx.clearRect(0,0,W,W);cx.save();cx.translate(R,R)
  let g=cx.createRadialGradient(0,0,R*.1,0,0,R);g.addColorStop(0,'#2a1650');g.addColorStop(1,'#0b0616');cx.fillStyle=g;cx.beginPath();cx.arc(0,0,R-2,0,7);cx.fill()
  // anillo dorado exterior
  g=cx.createLinearGradient(-R,-R,R,R);g.addColorStop(0,'#fff0a8');g.addColorStop(.3,'#e0a21a');g.addColorStop(.55,'#8a5a06');g.addColorStop(.8,'#f6c84a');g.addColorStop(1,'#a86a0a')
  cx.lineWidth=R*.085;cx.strokeStyle=g;cx.beginPath();cx.arc(0,0,R*.945,0,7);cx.stroke()
  // segmentos en corona
  CT_WHEEL.forEach((k,i)=>{
   const a0=i*STEP-STEP/2-Math.PI/2,a1=a0+STEP,c=WH[k]
   const gg=cx.createRadialGradient(0,0,IN,0,0,OUT);gg.addColorStop(0,c[1]);gg.addColorStop(.55,c[0]);gg.addColorStop(1,c[0])
   cx.beginPath();cx.arc(0,0,OUT,a0,a1);cx.arc(0,0,IN,a1,a0,true);cx.closePath();cx.fillStyle=gg;cx.fill()
   // Segmentos de bono: si existe su arte a medida (arte/crazytime/segmento_<bono>.png), se dibuja recortado a la forma del segmento
   const bim=CT_ART['segmento_'+k]
   if(bim){cx.save();cx.clip();cx.rotate(a0+STEP/2);cx.translate((IN+OUT)/2,0);cx.rotate(Math.PI/2)
    const top=OUT*.84,h=top-IN,w=2*top*Math.sin(STEP/2)*1.15;cx.drawImage(bim,-w/2,-(top-(IN+OUT)/2),w,h);cx.restore()}
   cx.lineWidth=3;cx.strokeStyle='#12091f';cx.stroke()
   cx.lineWidth=2;cx.strokeStyle='#ffffff40';cx.beginPath();cx.arc(0,0,OUT-3,a0+.01,a1-.01);cx.stroke()
  })
  // textos (radiales, de adentro hacia afuera)
  CT_WHEEL.forEach((k,i)=>{
   const a0=i*STEP-STEP/2-Math.PI/2,s=CT_BY[k]
   cx.save();cx.rotate(a0+STEP/2);cx.textAlign='center';cx.textBaseline='middle';cx.lineJoin='round'
   if(s.n){
    cx.save();cx.translate(R*.72,0);cx.rotate(Math.PI/2)
    cx.font='900 '+(k==='10'?31:40)+'px '+FONT;cx.lineWidth=6;cx.strokeStyle='#0b0616cc';cx.fillStyle='#fff'
    cx.strokeText(k,0,2);cx.fillText(k,0,2);cx.restore()
    cx.fillStyle='#ffffffcc';cx.beginPath();cx.arc(R*.84,0,6,0,7);cx.fill()
   }else{
    cx.save();cx.translate(R*.72,0);cx.rotate(Math.PI/2);const ai=CT_ART[{cf:'ico_coinflip',ch:'ico_cashhunt',pa:'ico_pachinko',ct:'ico_crazytime'}[k]];if(ai){cx.shadowColor='#000';cx.shadowBlur=10;cx.drawImage(ai,-32,-32,64,64);cx.shadowBlur=0;if(!CT_ART['segmento_'+k]){cx.globalAlpha=.85;cx.drawImage(ai,-26,R*.2-26,52,52);cx.globalAlpha=1}}else{cx.font='46px serif';cx.fillText(s.ico,0,2)};cx.restore()
    cx.fillStyle='#ffffffcc';cx.beginPath();cx.arc(R*.84,0,6,0,7);cx.fill()
   }
   cx.restore()
  })
  // aro interior y luces
  cx.lineWidth=R*.018;cx.strokeStyle='#e0a21a';cx.beginPath();cx.arc(0,0,IN,0,7);cx.stroke()
  for(let i=0;i<54;i++){const a=i*STEP-STEP/2-Math.PI/2,x=Math.cos(a)*R*.945,y=Math.sin(a)*R*.945
   if(CT_ART.ruleta_marco)continue
   const bg=cx.createRadialGradient(x-2,y-2,1,x,y,9);bg.addColorStop(0,'#fff');bg.addColorStop(.5,'#ffe27a');bg.addColorStop(1,'#c78a10');cx.fillStyle=bg;cx.beginPath();cx.arc(x,y,8,0,7);cx.fill()}
  if(CT_ART.ruleta_marco)cx.drawImage(CT_ART.ruleta_marco,-R,-R,W,W)
  cx.restore()
 }
 function shade(h,f){const n=parseInt(h.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255,t=f<0?0:255,p=Math.abs(f);return'rgb('+Math.round((t-r)*p+r)+','+Math.round((t-g)*p+g)+','+Math.round((t-b)*p+b)+')'}
 drawWheel()
 const wheelEl=$('ctWheel'),ptr=$('ctPtr');let ptrKick=0
 const setAngle=a=>{S.angle=a;wheelEl.style.transform='rotate('+a+'deg)'}
 function spinTo(seg,dur=8200){
  return new Promise(res=>{
   const deg=360/54,jitter=(arcRnd()-.5)*deg*.7,target=S.angle-(S.angle%360)+360*(7+arcInt(3))-seg*deg+jitter-360*0,a0=S.angle,t0=performance.now()
   const end=a0+((((-seg*deg+jitter)-a0)%360)+360)%360+360*(7+arcInt(3))
   let lastTick=Math.floor((a0+deg/2)/deg)
   const f=now=>{
    if(S.over)return res()
    const q=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-q,4),a=a0+(end-a0)*e
    setAngle(a);const tk=Math.floor((-a+deg/2)/deg);if(tk!==lastTick){lastTick=tk;ptr.style.transform='translateX(-50%) rotate('+(-18-arcRnd()*6)+'deg)';ptrKick=now;if(q<.97)arcTone(900+arcRnd()*200,.03,.015,'square')}
    else if(now-ptrKick>70)ptr.style.transform='translateX(-50%) rotate(0deg)'
    if(q<1)requestAnimationFrame(f);else{ptr.style.transform='translateX(-50%)';res()}
   }
   requestAnimationFrame(f)
  })
 }
 // ── mesa
 const table=$('ctTable')
 table.innerHTML=CT_SPOTS.map(s=>'<button class="ctSpot" data-k='+s.k+' style="--c:'+s.color+'"><span class=ctIco>'+s.ico+'</span><b>'+(s.n?'Paga '+s.n+' a 1':s.label)+'</b><small>'+(s.n?'Número':'BONO')+'</small><i class=ctMy></i><u class=ctTopBadge></u></button>').join('')
 const spotEl=k=>table.querySelector('[data-k="'+k+'"]')
 function refresh(){
  let tot=0;for(const s of CT_SPOTS){const v=S.bets[s.k];tot+=v;const e=spotEl(s.k);e.querySelector('.ctMy').textContent=v?money(v):'';e.classList.toggle('has',v>0)}
  $('ctTotal').textContent=money(tot);$('ctRounds').textContent=S.rounds
  S.roundBets=tot;arcBusy(tot>0&&S.phase!=='bet'||tot>0)
  $('ctHist').innerHTML=S.hist.map(k=>'<i style="background:'+CT_BY[k].color+'">'+(CT_BY[k].n?k:icoHTML(k,24))+'</i>').join('')
  $('ctStats').innerHTML='<b>Últimos '+S.hist.length+'</b>'+CT_SPOTS.map(s=>'<div><i style="background:'+s.color+'"></i>'+s.label+'<em>'+S.stats[s.k]+'</em></div>').join('')
 }
 const chips=[500,1000,5000,10000,50000]
 $('ctChips').innerHTML=chips.map(v=>'<button class="ctChip'+(v===S.chip?' on':'')+'" data-v='+v+'>'+(v>=1000?v/1000+'K':v)+'</button>').join('')
 $('ctChips').onclick=e=>{const b=e.target.closest('.ctChip');if(!b)return;S.chip=+b.dataset.v;$('ctChips').querySelectorAll('.ctChip').forEach(x=>x.classList.toggle('on',x===b));arcTone(600,.04,.03)}
 const hist=[]
 table.onclick=e=>{
  const b=e.target.closest('.ctSpot');if(!b||S.phase!=='bet'||S.over)return
  const v=S.chip;if(v>state.cash){arcBanner(root,'Saldo insuficiente','Elige una ficha menor','lose');return}
  change(-v,'Crazy Time');S.bets[b.dataset.k]+=v;hist.push([b.dataset.k,v]);arcTone(520,.05,.03,'triangle');refresh()
 }
 function removeBet(k,v){S.bets[k]-=v;change(v,'Devolución · Crazy Time')}
 $('ctUndo').onclick=()=>{if(S.phase!=='bet')return;const h=hist.pop();if(h){removeBet(...h);refresh()}}
 $('ctClear').onclick=()=>{if(S.phase!=='bet')return;while(hist.length)removeBet(...hist.pop());refresh()}
 $('ctRepeat').onclick=()=>{if(S.phase!=='bet')return;const tot=Object.values(S.last).reduce((a,b)=>a+b,0);if(!tot||tot>state.cash)return;for(const k in S.last){change(-S.last[k],'Crazy Time');S.bets[k]+=S.last[k];hist.push([k,S.last[k]])}refresh()}
 $('ctDouble').onclick=()=>{if(S.phase!=='bet')return;const add=Object.entries(S.bets).filter(([k,v])=>v>0),tot=add.reduce((a,x)=>a+x[1],0);if(!tot||tot>state.cash)return;for(const [k,v] of add){change(-v,'Crazy Time');S.bets[k]+=v;hist.push([k,v])}refresh()}
 // ── Top Slot
 const spotTxt=s=>s.n?s.label:icoHTML(s.k,26)+' '+s.label,reelA=CT_SPOTS.map(spotTxt),reelB=[2,3,5,10,15,25,50].map(m=>'×'+m)
 function reel(el,items,final,n){el.innerHTML='<div class=ctStrip>'+Array.from({length:n},(_,i)=>'<div>'+(i===n-1?final:items[arcInt(items.length)])+'</div>').join('')+'</div>';const st=el.firstChild;st.getBoundingClientRect();st.style.transition='transform '+(1.6+n*.04)+'s cubic-bezier(.15,.7,.15,1)';st.style.transform='translateY(-'+(n-1)*46+'px)'}
 async function runTop(top){
  const box=$('ctTop');box.classList.remove('hit','miss');$('ctTopCap').textContent=''
  reel($('ctReelA'),reelA,top?spotTxt(CT_BY[top.spot]):reelA[arcInt(8)],26);reel($('ctReelB'),reelB,top?'×'+top.m:reelB[arcInt(7)],34)
  for(let i=0;i<20&&alive();i++){arcTone(300+i*25,.03,.012,'square');await sleep(140)}
  await sleep(500)
  if(top){box.classList.add('hit');$('ctTopCap').textContent='¡'+CT_BY[top.spot].label+' ×'+top.m+'!';const e=spotEl(top.spot);e.querySelector('.ctTopBadge').textContent='×'+top.m;e.classList.add('top');arcTone(880,.15,.05,'triangle');say('¡Top Slot! '+CT_BY[top.spot].label+' con multiplicador ×'+top.m)}
  else{box.classList.add('miss');$('ctTopCap').textContent='Sin coincidencia';say('Esta vez el Top Slot no se ilumina…')}
 }
 const clearTop=()=>{table.querySelectorAll('.ctSpot').forEach(e=>{e.classList.remove('top','win','lose');e.querySelector('.ctTopBadge').textContent=''});$('ctTop').classList.remove('hit');$('ctReelA').textContent='?';$('ctReelB').textContent='×?'}
 // ── reloj
 const setHub=(t,l,cls,pct)=>{const h=$('ctHub');if(!h)return;h.className='ctHub '+cls;$('ctHubT').textContent=t;$('ctHubL').textContent=l;if(pct!==undefined)$('ctRingFg').style.strokeDasharray=pct+' 100'}
 async function countdown(sec){
  S.phase='bet';$('ctPhase').textContent='APUESTAS';table.classList.remove('closed');say(ctPick(CT_LINES.bet));const t0=performance.now()
  while(alive()){const left=sec-(performance.now()-t0)/1000;if(left<=0)break;$('ctTime').textContent=Math.ceil(left);$('ctBar').style.width=(left/sec*100)+'%';setHub(Math.ceil(left),left>5?'HAGAN SUS APUESTAS':'¡ÚLTIMOS SEGUNDOS!',left>5?'ok':'warn',left/sec*100);if(left<5&&Math.ceil(left)!==S.lastSec){S.lastSec=Math.ceil(left);arcTone(700,.06,.03)}if(Math.abs(left-6)<.06)say('Faltan pocos segundos…');await sleep(100)}
  $('ctTime').textContent='0';$('ctBar').style.width='0';setHub('0','NO VA MÁS','closed',0)
 }
 // ── ronda completa
 async function round(){
  S.rounds++;clearTop();hist.length=0;$('ctWinBox').textContent='$0';$('ctRes').className='ctRes';$('ctRes').textContent=''
  await countdown(arcCrazy.wait||15);if(!alive())return
  S.phase='closed';table.classList.add('closed');$('ctPhase').textContent='NO VA MÁS';say(ctPick(CT_LINES.close));S.last={...S.bets};arcTone(220,.3,.05,'sawtooth',0,120)
  refresh();await sleep(900)
  const top=arcCrazy.topForce!==undefined?arcCrazy.topForce:ctTopSlot(),seg=arcCrazy.force?CT_WHEEL.indexOf(arcCrazy.force):ctSpin();arcCrazy.force=null;arcCrazy.topForce=undefined
  // el Top Slot y la rueda giran a la vez, como en la mesa real
  $('ctPhase').textContent='GIRA';say(ctPick(CT_LINES.spin));const tp=runTop(top);await spinTo(seg);await tp;if(!alive())return
  const k=CT_WHEEL[seg],spot=CT_BY[k];S.hist.unshift(k);S.hist.length=Math.min(S.hist.length,18);S.stats[k]++
  $('ctRes').className='ctRes on';$('ctRes').style.setProperty('--c',spot.color);$('ctRes').innerHTML=spot.n?'<b>'+k+'</b>':'<em>'+icoHTML(k,64)+'</em><b>'+spot.label+'</b>'
  arcTone(660,.2,.05,'triangle');arcTone(990,.25,.05,'triangle',.12)
  const mine=S.bets[k]||0,tm=top&&top.spot===k?top.m:1
  let paid=0
  if(spot.n){
   say(ctPick(CT_LINES.num).replace('{n}',k)+(mine?' ¡Ganas!':''));feedWins(k,spot.n*tm);await sleep(1200)
   if(mine)paid=mine*(spot.n*tm+1)
  }else{
   say(CT_LINES.bonus[k]);spotEl(k).classList.add('win');await sleep(1600)
   const m=await playBonus(k,tm,mine>0)
   if(!alive())return
   feedWins(spot.label,m)
   if(mine)paid=Math.floor(mine*(m+1))
  }
  for(const s of CT_SPOTS){const e=spotEl(s.k);if(S.bets[s.k]>0)e.classList.add(s.k===k?'win':'lose')}
  S.phase='pay';$('ctPhase').textContent='PAGOS';refresh()
  if(paid>0){change(paid,'Premio · Crazy Time');$('ctWinBox').textContent=money(paid);const total=S.roundBets,mult=total?paid/total:0;arcBanner(root,'¡Ganaste '+money(paid)+'!','Casilla '+spot.label+(tm>1?' · Top Slot ×'+tm:''),'win');arcTone(660,.12,.05,'triangle');arcTone(880,.14,.05,'triangle',.1);arcTone(1320,.2,.05,'triangle',.2);if(paid>=(S.roundBets||1)*10)party()}
  else if(S.roundBets>0)say('Esta vez no hubo premio. ¡Vamos de nuevo!')
  await sleep(3200);if(!alive())return
  for(const s of CT_SPOTS)S.bets[s.k]=0;hist.length=0;refresh()
 }
 // ───────── Bonos ─────────
 const stage=$('ctBonus')
 const open=(html,cls)=>{stage.hidden=false;stage.className='ctBonus '+cls;stage.innerHTML=html;stage.style.background=CT_ART.escenario_bono?'linear-gradient(rgba(8,3,20,.45),rgba(8,3,20,.6)),url('+CT_ART.escenario_bono.src+') center/cover':''}
 const close=()=>{stage.hidden=true;stage.innerHTML=''}
 const topTxt=tm=>tm>1?'<div class=bnTop>TOP SLOT ×'+tm+'</div>':''
 async function playBonus(k,tm,bet){
  const SPL={cf:['cf','COIN FLIP'],ch:['ch','CASH HUNT'],pa:['pa','PACHINKO'],ct:['ct','CRAZY TIME']}
  open('<div class=bnSplash><em>'+icoHTML(SPL[k][0],200)+'</em><b>'+SPL[k][1]+'</b></div>','sp');[392,523,659,784,1046].forEach((f,i)=>arcTone(f,.25,.05,'triangle',i*.12));await sleep(1700)
  let m=0
  if(k==='cf')m=await bonusCoin(tm,bet)
  if(k==='ch')m=await bonusCash(tm,bet)
  if(k==='pa')m=await bonusPachinko(tm,bet)
  if(k==='ct')m=await bonusCrazy(tm,bet)
  await sleep(2600);close();return m
 }
 const head=(t,sub)=>'<div class=bnHead><h2>'+t+'</h2><span>'+sub+'</span></div>'
 // Coin Flip
 async function bonusCoin(tm,bet){
  const r=cfRound(),rm=r.red*tm,bm=r.blue*tm
  open(head('COIN FLIP',bet?'Tu apuesta está en juego':'Mirando la ronda')+topTxt(tm)+'<div class=cfArena><div class="cfSide red"><small>ROJO</small><b id=cfR>?</b></div><div class=cfCoinWrap><div class=cfCoin id=cfCoin><div class=cfFace><span>ROJO</span></div><div class="cfFace back"><span>AZUL</span></div></div></div><div class="cfSide blue"><small>AZUL</small><b id=cfB>?</b></div></div><div class=bnMsg id=bnMsg>Se sortean los multiplicadores…</div>','cf')
  if(CT_ART.moneda_roja)stage.querySelector('.cfFace:not(.back)').style.cssText+=';background:url('+CT_ART.moneda_roja.src+') center/cover;border:0;color:transparent'
  if(CT_ART.moneda_azul)stage.querySelector('.cfFace.back').style.cssText+=';background:url('+CT_ART.moneda_azul.src+') center/cover;border:0;color:transparent'
  await sleep(900)
  for(let i=0;i<14&&alive();i++){$('cfR').textContent='×'+arcInt(100);$('cfB').textContent='×'+arcInt(100);await sleep(70+i*14)}
  $('cfR').textContent='×'+rm;$('cfB').textContent='×'+bm;arcTone(700,.2,.05,'triangle');say('Rojo ×'+rm+' · Azul ×'+bm+'. ¡Gira la moneda!');await sleep(1300)
  $('bnMsg').textContent='¡La moneda gira!';const coin=$('cfCoin'),turns=7+arcInt(3),end=turns*360+(r.win==='red'?0:180)
  coin.animate([{transform:'translateY(0) rotateY(0deg)'},{transform:'translateY(-170px) rotateY('+end/2+'deg)',offset:.5},{transform:'translateY(0) rotateY('+end+'deg)'}],{duration:3400,easing:'ease-in-out',fill:'forwards'})
  for(let i=0;i<14&&alive();i++){arcTone(500+i*40,.05,.02,'triangle');await sleep(240)}
  const win=r.win==='red'?rm:bm;stage.querySelector('.cfSide.'+r.win).classList.add('won');$('bnMsg').innerHTML='¡Sale <b>'+(r.win==='red'?'ROJO':'AZUL')+'</b>! Multiplicador <b>×'+win+'</b>';say('¡Multiplicador ×'+win+'!');arcTone(880,.3,.06,'triangle');if(win>=20)party();await sleep(800);return win
 }
 // Cash Hunt
 async function bonusCash(tm,bet){
  const board=chBoard(),cells=board.map((v,i)=>({v,e:(i*7+arcInt(3))%8}))
  open(head('CASH HUNT',bet?'¡Elige tu objetivo!':'Mirando la ronda')+topTxt(tm)+'<div class=chWall id=chWall>'+cells.map((c,i)=>'<button class=chT data-i='+i+'><span>'+(CT_ART['cashhunt_'+(c.e+1)]?'<img src="'+CT_ART['cashhunt_'+(c.e+1)].src+'" alt="">':'<i class=chGem style="--h:'+c.e*45+'"></i>')+'</span><b></b></button>').join('')+'</div><div class=bnMsg id=bnMsg>Apunta a un objetivo · <b id=chCd>9</b> s</div>','ch')
  const wall=$('chWall');let pick=-1
  const hover=setInterval(()=>{if(pick>=0)return;wall.querySelectorAll('.chT').forEach(b=>b.classList.remove('aim'));wall.children[arcInt(108)].classList.add('aim')},260)
  if(bet||true){wall.onclick=e=>{const b=e.target.closest('.chT');if(!b||pick>=0)return;pick=+b.dataset.i;wall.querySelectorAll('.chT').forEach(x=>x.classList.remove('aim'));b.classList.add('mine');arcTone(760,.1,.05,'triangle');wall.classList.add('picked')}}
  for(let s=9;s>0&&alive();s--){$('chCd').textContent=s;if(pick>=0&&s<8)break;if(!bet&&s<6&&pick<0){pick=arcInt(108);wall.children[pick].classList.add('mine')}await sleep(900)}
  clearInterval(hover);if(!alive())return 0
  if(pick<0){pick=arcInt(108);wall.children[pick].classList.add('mine');$('bnMsg').textContent='Tiempo agotado: se elige un objetivo al azar'}
  await sleep(700);$('bnMsg').textContent='¡Fuego!';arcTone(180,.5,.07,'sawtooth',0,60);wall.children[pick].classList.add('shot');await sleep(1000)
  const order=[...Array(108).keys()].sort((a,b)=>Math.abs(a-pick)-Math.abs(b-pick))
  order.forEach((i,j)=>setTimeout(()=>{if(S.over)return;const c=wall.children[i];c.classList.add('rev');c.querySelector('b').textContent='×'+(i===pick?board[i]*tm:board[i]);c.querySelector('span').style.opacity=.15},j*18))
  await sleep(2300);const win=board[pick]*tm;wall.children[pick].classList.add('won');$('bnMsg').innerHTML='¡Objetivo con <b>×'+win+'</b>!';say('¡Multiplicador ×'+win+'!');arcTone(880,.3,.06,'triangle');if(win>=50)party();await sleep(700);return win
 }
 // Pachinko con física real: la bola rebota en cada clavija (se simula antes y se reproduce, así siempre termina)
 async function bonusPachinko(tm,bet){
  const res=paRound()
  open(head('PACHINKO',bet?'Tu apuesta está en juego':'Mirando la ronda')+topTxt(tm)+'<canvas id=paC width=760 height=560></canvas><div class=bnMsg id=bnMsg>La garra elige la zona de salida…</div>','pa')
  const c=$('paC'),g2=c.getContext('2d'),{W:W2,H:H2,SX}=PA
  let mult=1,hitT={},trail=[]
  const label=v=>v==='D'?'DOUBLE':'×'+Math.min(10000,v*mult*tm)
  function board(ball,hi,zone){
   g2.clearRect(0,0,W2,H2);if(CT_ART.pachinko_tablero)g2.drawImage(CT_ART.pachinko_tablero,0,0,W2,H2);else{const bg=g2.createLinearGradient(0,0,0,H2);bg.addColorStop(0,'#1a0b2e');bg.addColorStop(1,'#2a0f1a');g2.fillStyle=bg;g2.fillRect(0,0,W2,H2)}
   // zonas de salida
   for(let z=0;z<PA.N;z++){const on=z===zone;g2.fillStyle=on?'#ffe27a':(z>=4&&z<=12?'#ffffff22':'#ffffff0c');g2.fillRect(z*SX+3,4,SX-6,12)}
   if(zone>=0){g2.fillStyle='#ffe27a';g2.beginPath();g2.moveTo((zone+.5)*SX-9,20);g2.lineTo((zone+.5)*SX+9,20);g2.lineTo((zone+.5)*SX,34);g2.fill()}
   const now=performance.now()
   PA.pegs.forEach((p,i)=>{const h=hitT[i],f=h?Math.max(0,1-(now-h)/260):0;g2.fillStyle=f?'#ffe27a':'#e9e6ff';g2.shadowColor='#ffe27a';g2.shadowBlur=f*16;g2.beginPath();g2.arc(p[0],p[1],PA.PR+f*2.5,0,7);g2.fill()});g2.shadowBlur=0
   PA_LAYOUT.forEach((v,i)=>{const x=i*SX,hot=hi===i,d=v==='D';
    const gr=g2.createLinearGradient(0,PA.slotTop,0,H2-10);gr.addColorStop(0,d?'#ff6b8e':hot?'#fff':'#ffd25a');gr.addColorStop(1,d?'#b3123f':hot?'#ddd':'#c98a10')
    g2.fillStyle=gr;g2.beginPath();g2.roundRect(x+3,PA.slotTop,SX-6,H2-PA.slotTop-8,9);g2.fill()
    g2.save();g2.translate(x+SX/2,PA.slotTop+(H2-PA.slotTop-8)/2);g2.rotate(-Math.PI/2);g2.fillStyle='#1b0b2a';g2.textAlign='center';g2.font='900 '+(d?15:17)+'px "Arial Black",Impact,sans-serif';g2.fillText(label(v),0,6);g2.restore()})
   if(trail.length>1){g2.lineCap='round';for(let i=1;i<trail.length;i++){g2.strokeStyle='rgba(255,61,110,'+(i/trail.length*.5)+')';g2.lineWidth=PA.BR*1.6*(i/trail.length);g2.beginPath();g2.moveTo(trail[i-1][0],trail[i-1][1]);g2.lineTo(trail[i][0],trail[i][1]);g2.stroke()}}
   if(ball&&CT_ART.bola){g2.drawImage(CT_ART.bola,ball[0]-PA.BR*1.4,ball[1]-PA.BR*1.4,PA.BR*2.8,PA.BR*2.8)}else if(ball){const gb=g2.createRadialGradient(ball[0]-3,ball[1]-3,1,ball[0],ball[1],PA.BR+2);gb.addColorStop(0,'#fff');gb.addColorStop(.4,'#ff6b8e');gb.addColorStop(1,'#c4103f');g2.fillStyle=gb;g2.shadowColor='#ff3d6e';g2.shadowBlur=18;g2.beginPath();g2.arc(ball[0],ball[1],PA.BR,0,7);g2.fill();g2.shadowBlur=0}
  }
  board(null,-1,-1);await sleep(700)
  for(let i=0;i<res.drops.length&&alive();i++){
   const d=res.drops[i]
   if(i>0){mult=d.mult;say('¡DOUBLE! Todos los premios se duplican y la bola cae otra vez');$('bnMsg').innerHTML='¡DOUBLE! Premios ×'+mult;arcTone(990,.25,.06,'triangle');board(null,-1,-1);await sleep(1500);hitT={};trail=[]}
   // la garra recorre las zonas y se detiene en la elegida
   $('bnMsg').textContent='Zona de salida…';let z0=0
   for(let s=0;s<14&&alive();s++){const z=s<10?4+((s*3+i)%9):d.zone;board(null,-1,s<13?z:d.zone);arcTone(500+s*40,.04,.02,'square');await sleep(80+s*10)}
   board(null,-1,d.zone);await sleep(350)
   $('bnMsg').textContent='¡Cae la bola!'
   const t0=performance.now();let lastF=-1
   await new Promise(res2=>{const f=now=>{if(S.over)return res2();const fi=Math.min(d.frames.length-1,Math.floor((now-t0)/1000*120));
     for(let j=lastF+1;j<=fi;j++){const h=d.hits[j];if(h!==undefined){hitT[h]=now;arcTone(380+(PA.pegs[h][1]-PA.pegTop)*1.6+arcRnd()*60,.05,.03,'triangle')}}
     lastF=fi;trail.push(d.frames[fi]);if(trail.length>16)trail.shift()
     board(d.frames[fi],fi>=d.frames.length-1?d.slot:-1,d.zone);if(fi<d.frames.length-1)requestAnimationFrame(f);else res2()};requestAnimationFrame(f)})
   arcTone(500,.3,.05,'triangle');trail=[];board(d.frames[d.frames.length-1],d.slot,d.zone);await sleep(1000)
  }
  const win=res.value*tm;$('bnMsg').innerHTML='¡La bola cae en <b>×'+win+'</b>!';say('¡Multiplicador ×'+win+'!');arcTone(880,.3,.06,'triangle');if(win>=50)party();await sleep(700);return win
 }
 // Crazy Time (bono): tres banderas fijas arriba, cada una apunta a una casilla distinta. Tú eliges una; la rueda gira y se ven las tres.
 async function bonusCrazy(tm,bet){
  const lay=ctwLayout(),colors=['#ef4444','#22c55e','#3b82f6'],names=['ROJA','VERDE','AZUL'],N=64,deg=360/N,off=[0,21,43]
  open(head('CRAZY TIME',bet?'Elige tu bandera':'Mirando la ronda')+topTxt(tm)
   +'<div class=cwFlags id=cwFlags>'+colors.map((c,i)=>'<div class=cwCard data-i='+i+' style="--c:'+c+'"><i class=cwPen></i><b>BANDERA '+names[i]+'</b><span class=cwVal>?</span></div>').join('')+'</div>'
   +'<div class=cwBox><div class=cwWheel id=cwWheel><canvas id=cwC width=900 height=900></canvas></div><div class=cwFlap id=cwFlap></div><div class=cwHub>'+icoHTML('ct',70)+'</div></div>'
   +'<div class=cwPick id=cwPick>'+colors.map((c,i)=>'<button data-i='+i+' style="--c:'+c+'">Elegir bandera '+names[i]+'</button>').join('')+'</div><div class=bnMsg id=bnMsg>Elige una bandera · <b id=cwCd>8</b> s</div>','cw')
  const c=$('cwC'),g2=c.getContext('2d'),W2=c.width,R2=W2/2,ST=Math.PI*2/N;let factor=1,rot=0
  const FONT="'Arial Black',Impact,sans-serif"
  const col=v=>v==='D'?['#ff4d7d','#8f1237']:v==='T'?['#c04dff','#5a1590']:v>=100?['#ff8a3d','#8f3a06']:v>=20?['#f6b800','#8a5a00']:v>=7?['#22c58b','#0a6a4a']:['#3aa7e8','#125082']
  function draw(){g2.clearRect(0,0,W2,W2);g2.save();g2.translate(R2,R2)
   let g=g2.createRadialGradient(0,0,R2*.2,0,0,R2);g.addColorStop(0,'#2a1650');g.addColorStop(1,'#0b0616');g2.fillStyle=g;g2.beginPath();g2.arc(0,0,R2-2,0,7);g2.fill()
   lay.forEach((v,i)=>{const a0=i*ST-ST/2-Math.PI/2,cc=col(v),gg=g2.createRadialGradient(0,0,R2*.25,0,0,R2*.93);gg.addColorStop(0,cc[1]);gg.addColorStop(1,cc[0])
    g2.beginPath();g2.arc(0,0,R2*.93,a0,a0+ST);g2.arc(0,0,R2*.25,a0+ST,a0,true);g2.closePath();g2.fillStyle=gg;g2.fill();g2.lineWidth=2;g2.strokeStyle='#12091f';g2.stroke()
    g2.save();g2.rotate(a0+ST/2);g2.textAlign='center';g2.textBaseline='middle';g2.lineJoin='round';g2.fillStyle='#fff';g2.strokeStyle='#0b0616cc';g2.lineWidth=4
    const t=v==='D'?'2×':v==='T'?'3×':'×'+(v*factor);g2.font='900 '+(typeof v==='string'?22:t.length>=5?12:t.length===4?14:17)+'px '+FONT;g2.translate(R2*.78,0);g2.rotate(Math.PI/2);g2.strokeText(t,0,2);g2.fillText(t,0,2);g2.restore()})
   g=g2.createLinearGradient(-R2,-R2,R2,R2);g.addColorStop(0,'#fff0a8');g.addColorStop(.5,'#b8780a');g.addColorStop(1,'#f6c84a');g2.lineWidth=R2*.06;g2.strokeStyle=g;g2.beginPath();g2.arc(0,0,R2*.965,0,7);g2.stroke()
   for(let i=0;i<N;i++){const a=i*ST-ST/2-Math.PI/2;g2.fillStyle='#fff3b0';g2.beginPath();g2.arc(Math.cos(a)*R2*.965,Math.sin(a)*R2*.965,4.5,0,7);g2.fill()}
   g2.restore()}
  draw()
  // las tres banderas, fijas alrededor de la rueda, cada una a su ángulo
  const flaps=$('cwFlap');const flagImg=['bandera_roja','bandera_verde','bandera_azul'];flaps.innerHTML=[0,1,2].map(i=>'<i style="--a:'+off[i]*deg+'deg;--c:'+colors[i]+'"><u></u></i>').join('')
  flaps.querySelectorAll('u').forEach((u,i)=>{const im=CT_ART[flagImg[i]];if(im)u.style.cssText+=';clip-path:none;background:url('+im.src+') center/contain no-repeat;width:46px;height:68px;left:-23px'})
  document.querySelectorAll('.cwPen').forEach((p,i)=>{const im=CT_ART[flagImg[i]];if(im)p.style.cssText+=';clip-path:none;background:url('+im.src+') center/contain no-repeat;width:26px;height:30px'})
  const cards=[...$('cwFlags').children],setVals=(vals,state)=>cards.forEach((cd,i)=>{const v=vals?vals[i]:null;cd.querySelector('.cwVal').textContent=v===null||v===undefined?'?':(v==='D'?'DOUBLE':v==='T'?'TRIPLE':'×'+v*factor*tm);cd.classList.toggle('sp',state==='spin');cd.classList.toggle('dt',v==='D'||v==='T')})
  let my=-1;const pickBox=$('cwPick');const mark=()=>{cards.forEach((cd,i)=>cd.classList.toggle('mine',i===my));pickBox.querySelectorAll('button').forEach((x,i)=>x.classList.toggle('on',i===my))}
  $('cwFlags').onclick=e=>{const cd=e.target.closest('.cwCard');if(!cd||my>=0)return;my=+cd.dataset.i;mark();arcTone(760,.1,.05,'triangle')}
  pickBox.onclick=e=>{const b=e.target.closest('button');if(!b||my>=0)return;my=+b.dataset.i;mark();arcTone(760,.1,.05,'triangle')}
  for(let s=8;s>0&&alive();s--){$('cwCd').textContent=s;if(my>=0&&s<7)break;if(!bet&&s<6&&my<0)my=arcInt(3);await sleep(900)}
  if(!alive())return 0
  if(my<0){my=arcInt(3);$('bnMsg').textContent='Se asigna la bandera '+names[my]}
  mark();pickBox.querySelectorAll('button').forEach(x=>x.disabled=true)
  let total=0,spinN=0
  while(alive()){
   spinN++;const idx=arcInt(N),cw=$('cwWheel');$('bnMsg').textContent=spinN>1?'¡Vuelve a girar!':'¡La rueda loca gira!';setVals(null,'spin')
   const a0=rot,jit=(arcRnd()-.5)*deg*.6,end=a0+((((-idx*deg+jit)-a0)%360)+360)%360+360*(5+arcInt(2)),t0=performance.now(),dur=7200
   await new Promise(res=>{const f=now=>{if(S.over)return res();const q=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-q,4);rot=a0+(end-a0)*e;cw.style.transform='rotate('+rot+'deg)';const tk=Math.floor((-rot+deg/2)/deg);if(tk!==f.l){f.l=tk;if(q<.96)arcTone(800+arcRnd()*200,.03,.012,'square')}if(q<1)requestAnimationFrame(f);else res()};requestAnimationFrame(f)})
   const vals=[0,1,2].map(i=>lay[(idx+off[i])%N]);setVals(vals);flaps.querySelectorAll('i').forEach((l,i)=>{l.classList.remove('flip');void l.offsetWidth;l.classList.add('flip');l.classList.toggle('on',i===my)})
   arcTone(660,.15,.05,'triangle');await sleep(1100)
   const v=vals[my]
   if(v==='D'||v==='T'){const f2=v==='D'?2:3;factor*=f2;$('bnMsg').innerHTML='¡Tu bandera cae en <b>'+(v==='D'?'DOUBLE':'TRIPLE')+'</b>! Todos los valores ×'+f2+' (acumulado ×'+factor+')';say('¡'+(v==='D'?'DOUBLE':'TRIPLE')+'! La rueda vuelve a girar');arcTone(990,.3,.06,'triangle');draw();await sleep(2400);if(factor>=2000)break;continue}
   total=Math.min(20000,v*factor)*tm;cards[my].classList.add('won');$('bnMsg').innerHTML='Tu bandera '+names[my]+' cae en <b>×'+total+'</b>';say('¡Multiplicador ×'+total+'!');arcTone(880,.3,.06,'triangle');if(total>=100)party();await sleep(900);return total
  }
  return 20000*tm
 }
 // ── arte
 const artIco={cf:'ico_coinflip',ch:'ico_cashhunt',pa:'ico_pachinko',ct:'ico_crazytime'}
 function applyArt(){const A=n=>CT_ART[n]&&CT_ART[n].src
  if(A('fondo'))$('ct').style.background='linear-gradient(rgba(9,3,24,.18),rgba(9,3,24,.38)),url('+A('fondo')+') center/cover'
  if(A('presentadora'))document.querySelector('.ctAvatar').innerHTML='<img src="'+A('presentadora')+'" alt="">'
  for(const k in artIco)if(A(artIco[k]))spotEl(k).querySelector('.ctIco').innerHTML='<img src="'+A(artIco[k])+'" alt="">'
  chips.forEach(v=>{const n='ficha_'+v;if(A(n)){const b=document.querySelector('.ctChip[data-v="'+v+'"]');if(b){b.style.background='url('+A(n)+') center/cover';b.style.border='0'}}})
  for(const k in CT_BONUS_CARD){const e=spotEl(k);if(!e)continue;const shade='linear-gradient(90deg,rgba(14,6,30,.95) 0 34%,rgba(14,6,30,.55) 58%,rgba(14,6,30,.1))'
   if(A('tarjeta_'+k)){e.style.setProperty('background',shade+',url('+A('tarjeta_'+k)+') right center/cover','important');continue}
   const L=CT_BONUS_CARD[k].filter(A);if(!L.length)continue
   const pos={cf:['72% 50%/auto 92%','96% 50%/auto 92%'],pa:['100% 38%/62% auto'],ch:['62% 50%/auto 96%','80% 50%/auto 96%','98% 50%/auto 96%'],ct:['right 40%/cover']}[k]
   e.style.setProperty('background',shade+','+L.map((n,i)=>'url('+A(n)+') '+pos[i]+' no-repeat').join(',')+',#12081f','important')}
  if(A('hub_fondo'))$('ctHub').style.setProperty('background','url('+A('hub_fondo')+') center/cover','important')
  drawWheel()}
 window.ctArtHook=applyArt;applyArt()
 // ── bucle
 const FN=['Maca','Nico','Pancho','Cata','Seba','Fran','Javi','Dani','Vale','Tomi','Cote','Rodri'],FB=['1','2','5','10','Coin Flip','Pachinko','Cash Hunt','Crazy Time']
 let pl=1200+arcInt(300);S.feed=setInterval(()=>{pl=Math.max(900,pl+arcInt(41)-20);$('ctPl').textContent=pl.toLocaleString('es-CL')},2600)
 // Los demás jugadores solo "ganan" cuando la ruleta ya cayó, y siempre en la casilla que salió
 const feedWins=(label,mult)=>{const f=$('ctFeed'),n=3+arcInt(4),bets=[1000,2000,5000,10000,20000,50000,100000]
  for(let j=0;j<n;j++)S.timers.push(setTimeout(()=>{if(S.over)return;const v=bets[arcInt(7)]*(mult+1),d=document.createElement('div');d.innerHTML='<b>'+FN[arcInt(12)]+arcInt(90)+'</b> ganó '+money(v)+' <small>en '+label+(mult>1&&label.length>2?' ×'+mult:'')+'</small>';f.prepend(d);while(f.children.length>12)f.lastChild.remove();f.querySelector('.ctEmpty')?.remove()},500+j*450))}
 S.loop=(async()=>{while(alive()){try{await round()}catch(e){console.error(e);await sleep(1500)}}})()
 refresh()
 new MutationObserver(()=>{const p=$('ctPhase')?.textContent;if(p==='GIRA')setHub('','GIRANDO','spin',28);else if(p==='PAGOS')setHub('✓','PAGOS','pay',100)}).observe($('ctPhase'),{childList:true,characterData:true,subtree:true})
 arcStop=()=>{window.ctArtHook=null;S.over=true;clearInterval(S.feed);S.timers.forEach(clearTimeout)}
}
ARCADE[104]={name:'Crazy Time',tag:'Ruleta en vivo',ico:'🎡',bg:'linear-gradient(135deg,#3a0a5a,#ff3d6e 55%,#f2b134)',rtp:95}
names[104]='Crazy Time';ARC_UI[104]=arcCrazy
render()

// Portadas de los juegos rápidos (arte/rapidos/*.png), si existen
{const m={100:'aviator',101:'gallina',102:'minas',103:'plinko',104:'crazytime'};for(const i in m){const d=window.CT_ARTDATA&&CT_ARTDATA['rapidos_'+m[i]];if(d)ARCADE[i].img=d}}
render()
