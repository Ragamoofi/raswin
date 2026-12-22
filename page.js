// RasWin · mejoras de la página: estadísticas de sesión, giro automático con paradas y lobby con etiqueta de compra de bono.
state.stats??={bet:0,won:0,rounds:0,best:0};state.auto??={n:25,win:0,loss:0}
const sess={t0:Date.now(),bet:0,won:0,rounds:0,best:0,remindAt:Date.now()}
const netS=()=>sess.won-sess.bet
function rwResetSessionStats(){Object.assign(sess,{t0:Date.now(),bet:0,won:0,rounds:0,best:0,remindAt:Date.now()})}
{const c=change
 change=function(n,label){
  const type=RWLife.classify(n,label);
  if(type==='stake'){sess.bet-=n;sess.rounds++;state.stats.bet-=n;state.stats.rounds++}
  else if(type==='return'){sess.won+=n;state.stats.won+=n;if(n>sess.best)sess.best=n;if(n>state.stats.best)state.stats.best=n}
  c(n,label)}
}
// ───── billetera: estadísticas y juego responsable ─────
{const w=wallet
 wallet=function(){
  w();const body=$('body'),s=state.stats,min=Math.floor((Date.now()-sess.t0)/60000)
  const rtp=a=>a.bet?(a.won/a.bet*100).toFixed(1)+' %':'—',net=n=>(n>=0?'+':'−')+money(Math.abs(n))
  const d=document.createElement('div');d.className='pgStats'
  d.innerHTML='<h3>Esta sesión · '+min+' min</h3><div class=pgGrid><div><small>Apostado</small><b>'+money(sess.bet)+'</b></div><div><small>Ganado</small><b>'+money(sess.won)+'</b></div><div><small>Resultado</small><b class="'+(netS()>=0?'up':'dn')+'">'+net(netS())+'</b></div><div><small>Retorno real</small><b>'+rtp(sess)+'</b></div><div><small>Rondas</small><b>'+sess.rounds+'</b></div><div><small>Mejor premio</small><b>'+money(sess.best)+'</b></div></div>'
   +'<h3>Historial local</h3><div class=pgGrid><div><small>Apostado</small><b>'+money(s.bet)+'</b></div><div><small>Ganado</small><b>'+money(s.won)+'</b></div><div><small>Retorno real</small><b>'+rtp(s)+'</b></div></div>'
   +'<p class=fine>El retorno compara tus premios con lo apostado. Cada juego tiene reglas distintas y los resultados de una sesión pueden variar.</p>'
   +'<p class=fine>⏱ Llevas '+min+' min jugando en esta sesión. RasWin usa dinero ficticio: juega solo el tiempo que quieras.</p>'
  const h=body.querySelector('h3');h?body.insertBefore(d,h):body.append(d)
 }
 $('wallet').onclick=wallet
}
// ───── giro automático con condiciones de parada ─────
autoplay=async function(){
 const me=g
 if(autoLeft){autoLeft=0;return}if(busy||sandboxPlay||document.querySelector('.info'))return
 if($('autoCfg')){$('autoCfg').remove();return}
 const a=state.auto,opt=(arr,v)=>arr.map(([x,l])=>'<option value='+x+(v===x?' selected':'')+'>'+l+'</option>').join('')
 const p=document.createElement('div');p.id='autoCfg';p.className='pgBox autoCfg'
 p.innerHTML='<b>Giro automático</b><label>Giros <select id=acN>'+opt([[10,'10'],[25,'25'],[50,'50'],[100,'100']],a.n)+'</select></label><label>Parar si un premio ≥ <select id=acW>'+opt([[0,'Nunca'],[10,'10× apuesta'],[25,'25× apuesta'],[100,'100× apuesta']],a.win)+'</select></label><label>Parar si pierdo <select id=acL>'+opt([[0,'Nunca'],[20,'20× apuesta'],[50,'50× apuesta'],[100,'100× apuesta']],a.loss)+'</select></label><div class=pgBtns><button class=lime id=acGo>Iniciar</button><button id=acNo>Cancelar</button></div>'
 ;($('stage')?.parentNode||$('body')).append(p)
 $('acNo').onclick=()=>p.remove()
 $('acGo').onclick=async()=>{
  a.n=+$('acN').value;a.win=+$('acW').value;a.loss=+$('acL').value;save();p.remove()
  const stake0=+$('stake').value,cash0=state.cash;if(!Number.isSafeInteger(stake0)||stake0<1){$('msg').textContent='Apuesta inválida';return}autoLeft=a.n;let why=''
  while(autoLeft>0&&$('modal').open&&g===me){
   if(busy||hand){await wait(200);continue}
   if(!state.free[g]&&state.cash<+$('stake').value){why='Saldo insuficiente';break}
   if(a.loss&&cash0-state.cash>=a.loss*stake0){why='Pérdida máxima alcanzada';break}
   $('auto').textContent='■ Detener · '+autoLeft
   lastGross=0;await start();autoLeft=Math.max(0,autoLeft-1)
   const gain=lastGross
   if(a.win&&gain>=a.win*stake0){why='Premio grande';break}
   await wait(turbo?120:380)
  }
  autoLeft=0;if(!busy&&$('matrix'))lock(false);if($('auto'))$('auto').textContent='⟳ Auto ×'+a.n
  if(why&&$('msg'))$('msg').textContent='Giro automático detenido · '+why
 }
}
// ───── lobby: etiqueta de compra de bono, orden ─────
{const r=render
 render=function(){
  r()
  const sort=$('sortSel')?.value||'0'
  const cards=[...document.querySelectorAll('#grid article')]
  cards.forEach(c=>{
   const i=+c.querySelector('.art')?.dataset.g,st=STAT[i];if(isNaN(i)||c.querySelector('.tags'))return
   const t=document.createElement('div');t.className='tags'
   if(st&&BUY[i])t.innerHTML='<i class=bb>Compra de bono</i>';else if(i>=37&&i<=76)t.innerHTML='<i class=bb>Bono manual</i>'
   c.append(t);c.dataset.max=st?.max||0;c.dataset.hit=st?.hit||0;c.dataset.i=i
  })
  if(sort!=='0'){
   const key={az:c=>c.querySelector('.tile').lastChild.textContent,max:c=>-c.dataset.max,hit:c=>-c.dataset.hit,one:c=>(STAT[c.dataset.i]?.one||9e9)}[sort]
   cards.sort((a,b)=>{const x=key(a),y=key(b);return typeof x==='string'?x.localeCompare(y):x-y}).forEach(c=>$('grid').append(c))
  }
 }
 if(!$('sortSel')){const s=document.createElement('select');s.id='sortSel';s.setAttribute('aria-label','Ordenar');s.innerHTML='<option value=0>Orden: destacados</option><option value=az>A–Z</option><option value=max>Mayor premio</option><option value=hit>Más aciertos</option><option value=one>Bono más frecuente</option>';s.onchange=render;$('nav').append(s)}
}
render()
