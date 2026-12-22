// RasWin · funciones comunes a todas las tragamonedas: compra de bono, turbo, giro automático,
// panel de información (como el ⓘ de los sitios reales) y ganchos para tus imágenes.

// ───────── Imágenes propias ─────────
// Para usar tu arte, completa estas rutas (relativas a esta carpeta) y recarga. Nada más hay que tocar.
//   ART.covers[id]  = 'img/portada-29.jpg'                 → portada de la tarjeta en el lobby
//   ART.scenes[id]  = 'img/fondo-29.jpg'                    → fondo de la mesa de juego
//   ART.symbols[id] = ['img/29-0.png','img/29-1.png', …]    → un archivo por símbolo, en el orden de SYMBOLS.md
// Cualquier juego sin entrada sigue usando el arte actual.
const ART={covers:{},scenes:{},symbols:{}}
function sprite(id,v){
 const set=id===-1?'prize':'goldGem',n=id===-1?4:8
 const x=v%n,y=id===-1?Math.floor(v/4):id-29
 return '<span class="sprite '+set+'" aria-hidden="true" style="background-position:'+x*100/(n-1)+'% '+y*100/(n-1)+'%"></span>'
}
function prop(i){return sprite(-1,i)}
function artSymbol(id,v){
 if(id>=37)return hSymbol(id-37,v)
 const special=specialSymbol(id,v);if(special)return special
 const p=ART.symbols[id]?.[v]
 if(p)return '<img class=artSym src="'+p+'" alt="">'
 if(id===31&&v>=8)return prop(v-8)
 return id>=29&&v>=0&&v<8?sprite(id,v):null
}
function applyCovers(){
 document.querySelectorAll('.art[data-g]').forEach(el=>{const p=ART.covers[+el.dataset.g];if(!p)return
  el.style.backgroundImage='url("'+p+'")';el.style.backgroundSize='cover';el.style.backgroundPosition='center';el.querySelector('i')?.remove()})
}
function applyScene(){const p=ART.scenes[g],land=document.querySelector('#stage .land');if(p&&land){land.style.backgroundImage='url("'+p+'")';land.style.backgroundSize='cover';land.style.backgroundPosition='center'}}

// ───────── Compra de bono ─────────
// Precio en múltiplos de la apuesta = valor medio del bono ÷ 0,95 (así funcionan los sitios reales: el bono
// comprado devuelve ~95 % de lo que cuesta). Los valores salen del simulador, no de un número a ojo.
const BUY={}
let autoLeft=0
function featureControls(){
 if(!BUY[g])return
 $('panel').insertAdjacentHTML('beforeend','<button id=buy>Comprar bono · '+BUY[g]+'×</button>')
 $('buy').onclick=buyBonus
 $('feature').insertAdjacentHTML('beforeend','<button id=infoBtn aria-label="Información del juego">ⓘ Info</button><button id=turbo aria-pressed=false>⚡ Turbo</button><button id=auto>⟳ Auto ×25</button>')
 $('infoBtn').onclick=showInfo
 $('turbo').classList.toggle('on',turbo)
 $('turbo').onclick=()=>{turbo=!turbo;$('turbo').setAttribute('aria-pressed',turbo);$('turbo').classList.toggle('on',turbo)}
 $('auto').onclick=autoplay
 $('modal').addEventListener('close',()=>{autoLeft=0},{once:true})
 applyScene()
}
async function buyBonus(){
 if(busy||hand||state.free[g]||autoLeft||sandboxPlay)return
 const stake=+$('stake').value,mult=BUY[g],cost=stake*mult
 if(!Number.isSafeInteger(stake)||stake<1){$('msg').textContent='Ingresa una apuesta válida para ver el precio del bono';return}
 if(cost>state.cash){$('msg').textContent='Necesitas '+money(cost)+' para comprar el bono ('+mult+'× tu apuesta)';return}
 lock(true);$('preview').disabled=true;const ok=await choose('Comprar bono por '+money(cost)+' · '+mult+'× tu apuesta de '+money(stake),['Confirmar compra','Cancelar'])
 lock(false);$('preview').disabled=false;if(ok!==0){announce('Compra cancelada');return}
 if(busy||hand)return
 if(cost>state.cash)return;paidCost=cost;bet=stake;wasFree=false;pendingRound=true;state.stakes[g]=stake;lock(true);beep()
 change(-cost,'Compra de bono · '+names[g])
 return runSlot(false,true)
}
async function autoplay(){
 const me=g
 if(autoLeft){autoLeft=0;return}
 autoLeft=25
 while(autoLeft>0&&$('modal').open&&g===me){
  if(busy||hand){await wait(200);continue}
  if(!state.free[g]&&state.cash<+$('stake').value)break
  $('auto').textContent='■ Detener · '+autoLeft
  await start();autoLeft--;await wait(turbo?120:380)
 }
 autoLeft=0;if($('auto'))$('auto').textContent='⟳ Auto ×25'
}

// ───────── Panel de información ─────────
// INFO[id] = {win: cómo se gana, trig: cómo se activa el bono, bonus: qué ocurre en el bono, tip: opcional}
const INFO={},STAT={}
function goldTable(id){
 const matrix=[P29,P30,P31,P32,P33,P34,P35,P35][id-29]
 const k=({...MK,...MK2,...MK3})['k'+id]
 const byLine=[29,30,32,35,36].includes(id)
 const scale=k/(byLine?M_LINES.length:1)
 const levels=byLine?'3 / 4 / 5 piezas por línea':id===31?'8 / 10 / 12 o más piezas':id===33?'3 / 4 / 5 / 6 columnas por vía':'5 / 7 / 10 / 15 o más piezas por grupo'
 return {levels,rows:matrix.map((row,i)=>({symbol:i,values:row.map(v=>+(v*scale).toFixed(6))})).reverse()}
}
function paytableHTML(){
 if(g>=29&&g<=36){
  const {levels,rows}=goldTable(g)
  return '<h4>Pago base · '+levels+'</h4><div class=paytab>'+rows.map(({symbol,values})=>'<div class=ps><span class=pg>'+mGlyph(symbol)+'</span><div><b>'+(PAYT[g].find(x=>x[0]===symbol)?.[1]||'Pieza '+(symbol+1))+'</b><br>'+values.map(v=>v.toLocaleString('es-CL',{maximumFractionDigits:6})+'×').join(' / ')+'</div></div>').join('')+'</div><p class=fine>Valores por combinación antes de aplicar multiplicadores y premios especiales.</p>'
 }
 const t=typeof PAYT!=='undefined'&&PAYT[g];if(!t)return ''
 const top=Math.max(...t.map(x=>x[3]),.01),modern=g>=29&&g<=36
 const tag=x=>/bono|scatter/i.test(x[2])?'<i class="tg b">'+(/activa/i.test(x[2])?x[2]:'Bono')+'</i>':/comod/i.test(x[1]+x[2])?'<i class="tg w">Comodín</i>':x[2]?'<i class="tg">'+x[2]+'</i>':''
 return '<h4>Símbolos y pagos <small>de mayor a menor</small></h4><div class=paytab>'+t.map((x,i)=>{
  const v=x[3]>0?(modern?'hasta ×'+x[3]:'≈ ×'+(+x[3].toFixed(x[3]<10?2:1))):'—'
  return '<div class="ps'+(i===0&&x[3]>0?' top':'')+'"><span class=pg>'+(g>=29?mGlyph(x[0]):glyph(x[0]))+'</span><div><b>'+(x[1]||'Símbolo '+(x[0]+1))+'</b>'+tag(x)+'<span class=bar><u style="width:'+Math.max(4,Math.round(Math.max(x[3],0)/top*100))+'%"></u></span></div><em>'+v+'</em></div>'}).join('')
  +'</div><p class=fine>El valor es lo que paga un grupo típico de ese símbolo (en múltiplos de la apuesta); los símbolos de bono o comodín pueden pagar distinto o no pagar.</p>'
}
function showInfo(){
 const s=$('stage');if(s.querySelector('.info'))return
 const d=INFO[g]||{},st=STAT[g]||{},[w,h,k,label,bonus]=games[g]
 const row=(a,b)=>b?'<div><b>'+a+'</b><span>'+b+'</span></div>':''
 const p=document.createElement('div');p.className='info';p.setAttribute('role','dialog')
 p.innerHTML='<button class=infoX aria-label="Cerrar información">✕</button><h3>'+label+' · '+bonus+'</h3>'
  +'<h4>Cómo se gana</h4><p>'+(d.win||'')+'</p>'
  +'<h4>Cómo se activa el bono</h4><p>'+(d.trig||'')+'</p>'
  +'<h4>Qué pasa en el bono</h4><p>'+(d.bonus||'')+'</p>'
  +(d.tip?'<h4>Detalle</h4><p>'+d.tip+'</p>':'')
  +paytableHTML()
  +'<h4>Datos del juego</h4><div class=stats>'
  +row('Retorno estimado',st.rtp?st.rtp+' %':'')
  +row('Bono natural',st.one?'1 de cada ~'+st.one+' giros':'')
  +row('Giros con premio',st.hit?'~'+st.hit+' %':'')
  +row('Multiplicador de bono',st.bm>1?'×'+st.bm+' sobre lo ganado en el bono':'')
  +row('Scatter extra',typeof SC_FACTOR!=='undefined'&&SC_FACTOR[g]?'+2 giros gratis por cada SCATTER sobre el mínimo':'')
  +row('Multiplicador legendario',typeof RARE_GAMES!=='undefined'&&RARE_GAMES.has(g)?'muy rara vez el bono termina ×100, ×500 o ×1000':'')
  +row('Mayor premio simulado',st.max?'hasta '+st.max+'× tu apuesta':'')
  +row('Comprar bono',BUY[g]?BUY[g]+'× tu apuesta (se descuenta al instante y el bono arranca garantizado)':'')
  +'</div><p class=fine>Los pagos se expresan en múltiplos de la apuesta total e incluyen la apuesta. Las estadísticas son referencias de simulación, no garantías. Es dinero ficticio.</p>'
 s.append(p);p.querySelector('.infoX').onclick=()=>p.remove()
}

// Arte de la tanda completa: ARTX lo define build.cjs (ver artx.js). Sin imagen, se usa el respaldo fb.
function axUrl(k){return typeof ARTX!=='undefined'&&ARTX[k]||''}
function axImg(k,fb,cls){const u=axUrl(k);return u?'<img class="artSym axImg'+(cls?' '+cls:'')+'" src="'+u+'" alt="">':fb}
