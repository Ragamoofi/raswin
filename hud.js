// RasWin · HUD de casino para todas las tragamonedas.
// Disposición igual a la de los sitios reales a pantalla completa:
//   izquierda: panel lateral (Comprar bono con su precio, reglas/pagos, datos del juego, últimos premios)
//   centro:    el juego
//   abajo:     barra con SALDO · APUESTA · botón de giro · TURBO/AUTO · GANANCIA
let hudWrapped=false,hudBalObs=null,hudWins=[]
function hudWrap(){
 if(hudWrapped)return;hudWrapped=true
 const f=finish;finish=function(n,desc){f(n,desc);if($('hudWin'))hudWin(Math.floor(n+1e-7))}
 const l=lock;lock=function(v){l(v);const b=$('buy');if(b)b.disabled=v||hand||!!state.free[g]||sandboxPlay||!!autoLeft;syncPractice(v);for(const id of ['turbo','auto'])if($(id))$(id).disabled=id==='auto'&&(sandboxPlay||(v&&!autoLeft));if($('hud'))$('hud').classList.toggle('busy',!!v)}
}
function hudWin(n){
 const w=$('hudWin');if(!w)return
 const x=n/bet
 w.textContent=n?money(n):'$0';w.classList.toggle('on',n>paidCost);showNet(n)
 if(n&&!sandboxPlay){hudWins.unshift([n,x]);hudWins.length=Math.min(hudWins.length,6)}
 hudWinList()
}
function hudWinList(){
 const l=$('hudLast');if(!l)return
 l.innerHTML=hudWins.length?hudWins.map(([n,x])=>'<div><b>+'+money(n)+'</b><i>×'+(+x.toFixed(x<10?2:1))+'</i></div>').join(''):'<em>Aún sin premios</em>'
}
function hudBuyLabel(){
 const b=$('buy');if(!b||!BUY[g])return
 const st=+$('stake').value||0
 b.innerHTML='<small>COMPRAR BONO</small><b>'+money(st*BUY[g])+'</b><em>'+BUY[g]+'× tu apuesta</em>'
}
function hudMount(){
 hudWrap();fxInstall();hudWins=[];reelMountPreference();rwBonusClear()
 const body=$('body'),panel=$('panel'),stage=$('stage')
 body.classList.add('hud');$('modal').classList.remove('wide')
 const [w,h,k,label,bonus]=games[g],st=STAT[g]||{},d=INFO[g]||{}
 // geometría: el tablero ocupa todo el alto disponible
 stage.style.setProperty('--ratio',w/h);stage.style.setProperty('--side','min(100%, calc('+(w/h).toFixed(3)+' * (100dvh - 330px)))')
 // ───────── panel lateral ─────────
 const rail=document.createElement('aside');rail.id='rail'
 const vol=!st.max?"Sin estimar":st.max>=400?'Muy alta':st.max>=200?'Alta':st.max>=100?'Media-alta':'Media'
 rail.innerHTML=
  '<div class=railTitle><small>'+label+'</small><b>'+bonus+'</b></div>'
  +'<div id=buyHolder></div>'
  +'<div class=railBtns><button id=railInfo>ⓘ Reglas y pagos</button></div>'
  +'<div class=facts>'
   +(st.rtp?'<div><span>RTP est.</span><b>'+st.rtp+' %</b></div>':'')
   +'<div><span>Volatilidad</span><b>'+vol+'</b></div>'
   +(st.one?'<div><span>Bono</span><b>1 de ~'+st.one+'</b></div>':'')
   +(st.max?'<div><span>Récord sim.</span><b>×'+st.max+'</b></div>':'')
  +'</div>'
  +'<h5>Últimos premios</h5><div id=hudLast></div>'
  +'<div id=previewHolder></div>'
 // contenedor general: [rail | (stage + barra)]
 const main=document.createElement('div');main.id='hudMain'
 const hud=document.createElement('div');hud.id='hud'
 body.insertBefore(hud,stage);hud.append(rail,main);main.append(stage)
 if($('buy')){$('buyHolder').append($('buy'));hudBuyLabel()}
 else $('buyHolder').innerHTML='<div class=nobuy>Este juego no tiene compra de bono</div>'
 if($('preview'))$('previewHolder').append($('preview'))
 $('railInfo').onclick=showInfo
 const det=body.querySelector('details');if(det){rail.insertBefore(det,$('hudLast').previousElementSibling)}
 // ───────── barra inferior ─────────
 const stake=$('stake'),lab=stake.closest('label')
 const bar=panel;bar.classList.add('bar2');main.append(bar)
 const go=$('go'),half=[...bar.querySelectorAll('button')].find(b=>/½/.test(b.textContent)),dbl=[...bar.querySelectorAll('button')].find(b=>/×2/.test(b.textContent))
 const chips=$('chips'),turboB=$('turbo'),autoB=$('auto')
 const kb=(cls,inner)=>{const e=document.createElement('div');e.className='bk '+cls;e.innerHTML=inner;return e}
 const balK=kb('bal','<small>SALDO</small><b id=hudBal></b>')
 const betK=kb('bet','<small>APUESTA</small><div class=stepper></div>')
 const st2=betK.querySelector('.stepper');half.textContent='−';half.title='Mitad de la apuesta';dbl.textContent='+';dbl.title='Doble de la apuesta'
 lab.firstChild.textContent='';st2.append(half,lab,dbl);if(chips)betK.append(chips)
 const tools=kb('tools','');if(turboB)tools.append(turboB);if(autoB)tools.append(autoB)
 const winK=kb('win','<small>PREMIO</small><b id=hudWin>$0</b><span id=netWin>Sin jugadas</span>')
 bar.replaceChildren(balK,betK,go,tools,winK)
 const msg=$('msg');main.insertBefore(msg,bar)
 // saldo siempre actualizado
 const bal=$('balance'),sync=()=>{if($('hudBal'))$('hudBal').textContent=bal.textContent.replace(' virtual','')}
 hudBalObs?.disconnect();hudBalObs=new MutationObserver(sync);hudBalObs.observe(bal,{childList:true,characterData:true,subtree:true});sync()
 stake.setAttribute('aria-label','Apuesta en CLP ficticios');stake.addEventListener('input',hudBuyLabel);installPractice()
 for(const b of [half,dbl])b.addEventListener('click',()=>setTimeout(hudBuyLabel,0))
 chips?.addEventListener('click',()=>setTimeout(hudBuyLabel,0))
 hudWinList()
 if(g===20&&freeBank()[20]){const f=freeBank()[20];rwBonusBegin('Renacimiento · Fénix',{'Energía acumulada':(f.charge||0)+'×','Giros gratis disponibles':String(f.n)},'Energía guardada para el siguiente giro');rwBonusValue(0)}
 // barra de herramientas del juego: sonido y ampliar quedan arriba a la derecha
 $('expand')?.setAttribute('title','Ocultar/mostrar panel lateral')
 $('expand')?.addEventListener('click',()=>{hud.classList.toggle('noRail')},{once:false})
 $('modal').classList.remove('wide')
 // al terminar el bono natural o comprado, el recuadro de ganancia ya se actualizó en finish()
}
