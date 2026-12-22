// Gestos del bono, en el mismo orden que los identificadores del catálogo.
const legMotion=[
 'translateY(42%) scale(.6)','rotate(145deg) scale(.25)','perspective(300px) rotateX(-75deg)','scale(1.35)',
 'skewY(-25deg) translateX(-65%)','scaleY(.08)','translateY(-28%) rotate(-9deg)','scale(.42) rotate(45deg)',
 'translateY(-75%)','rotate(-90deg)','translateY(45%) rotate(12deg)','rotate(90deg) scale(.35)',
 null,null,null,null,
 'translateY(55%) scale(.5)','translateX(-40%) rotate(-25deg)','rotate(-60deg)','scale(.6)',
 'translateY(40%) skewX(17deg)','perspective(260px) rotateY(105deg)','skewX(-35deg)','translateX(35%) scale(.65)',
 'translate(-55%,40%) rotate(-15deg)','rotate(-20deg) translateY(35%)','scaleY(.4)','scale(.35) rotate(180deg)',
 'translateY(-30%) rotate(30deg)','rotateY(115deg)','scaleY(.2)','rotate(-30deg) scale(1.25)',
 'translate(-45%,35%)','scale(.75) translateY(-35%)','scale(.32)','scaleX(.05)','rotate(-65deg) scale(.6)'
]
const legacyById=Object.fromEntries(legacyCatalog.map(row=>[row.id,row]))
for(const row of legacyCatalog){
 const id=row.id,d=INFO[id]
 if(row.bonus)d.bonus=row.bonus
 if(id===22)d.bonus+=' Si no hay rutas ganadoras se bloquea el rodillo elegido. Pulsa Girar para volver a sortear los otros cuatro una sola vez, sin costo.'
 if(id===24)d.bonus=d.bonus.replace('El primer cuervo','El cuervo que elijas')
 if(id===27)d.bonus='Cinco compases: el anillo se ajusta solo y el azar decide si coincide. Cada acierto da 0,5× y acertar los cinco suma 3×.'
 if(id===36)d.win=d.win.replace('El es comodín','El WILD es comodín')
 if(id===36)d.trig='Tres o más ruedas dan un giro de rueda por cada símbolo a partir del tercero, hasta ocho.'
 if(id===35||id===36)d.tip+=' En Probar bono puedes elegir una variante sin afectar el sorteo normal.'
 if(TIER[id])d.win+=' Los valores base se ajustan según el símbolo ganador.'
 if(id===35)d.win=d.win.replace('El 🃏','El WILD')
 if(id===29)d.bonus='Las monedas iniciales se revelan sin gastar un intento. Cada hueco tiene un 8,8 % de probabilidad de recibir otra moneda por giro. Una moneda nueva restablece tres intentos. Al final se cobra la suma. Valores posibles de 1,25× a 250×, con Mini 25×, Minor 62,5× y Major 250×. Llenar las 15 posiciones suma 500×.'
 if(id===32){d.win=d.win.replace('0,5× a 50×','3,45× a 345×');d.bonus+=' El nivel nuevo se aplica desde el giro siguiente.'}
 if(id===31){d.win=d.win.replace('hasta que no haya más premios','hasta agotar los premios o completar 15 caídas');d.bonus=d.bonus.replace('todos los premios siguientes','el giro actual y los siguientes')}
 if(id===27)d.tip='Es un bono de pura suerte: corre solo y no depende de tu habilidad.'
 if(id===33)d.bonus+=' Límite de 14 caídas por giro.'
 if(id===34)d.bonus+=' Límite de 20 caídas por giro.'
 if(id===26)d.win='Cada pareja de martillo y yunque que se toca por un lado suma 1×.'
 if(id===35)d.trig=d.trig.replace('5 estrellas','5 o más estrellas')
 if(id>=29){
  const limit=({30:60,31:40,32:80,33:40,34:40})[id]
  d.tip=(d.tip||'')+(limit?' Hasta '+limit+' giros del bono.':'')+' Tope de la ronda completa de 5.000×.'
 }
 if([0,1,3,4,5,8,9,22,24,27].includes(id))STAT[id]={bm:BM[id],one:STAT[id].one}
 games[id][5]=d.win+' '+d.trig+' '+d.bonus
}
function legacySound(id,index=0){
 if(!legacyById[id]||typeof window==='undefined'||window.H||state.mute)return
 const [hz,wave]=soundtrack(),root=hz*2**((index%5)/12)
 const metallic=[2,6,8,10,17,18,22,26,29,33,35].includes(id)
 const glide=[1,4,7,9,16,20,23,24,25,28,32].includes(id)
 const steps=motif()
 if(metallic){
  note(root,.17,.064,'triangle',0,root*.36)
  ;[2,3.13,4.75].forEach((p,i)=>note(root*p,.28+i*.105,.035/(i+1),'sine',i*.012))
 }else if(glide){
  note(root*.8,.34,.046,wave,0,root*2.5)
  note(root*1.5,.47,.034,'sine',.075,root*(id%2?1:3))
 }else for(let i=0;i<4;i++)note(root*2**(steps[i]/12),.24,.035,wave,.067*i)
}
function legacyAccent(ids){
 if(!ids.length)return
 legacySound(g,ids.length)
 if(typeof window==='undefined'||window.H||calm())return
 const cells=$('matrix').querySelectorAll('.cell')
 ids.forEach((i,n)=>{
  const el=cells[i]?.firstElementChild
  if(el)el.animate([{transform:legMotion[g],filter:'brightness(1.8)'},{transform:'scale(1.12)',offset:.72},{transform:'none',filter:'brightness(1)'}],{duration:405,delay:Math.min(n*39,236),easing:'ease-out'})
 })
}
function wheelClicks(ms,n){
 if(typeof window==='undefined'||window.H||calm())return
 const id=g
 for(let j=0;j<n;j++)setTimeout(()=>{
  if(g===id&&busy&&$('modal').open)note(670-j*7,.066,.037,'triangle',0,170)
 },ms*(1-Math.sqrt(1-(j+1)/n)))
}
function discoScore(taps,period=560){
 return Array.from({length:5},(_,i)=>taps.some(t=>Math.abs(t-(i+3)*period)<=112))
}
async function discoPhrase(){
 const m=$('matrix'),period=560
 m.innerHTML='<div class="arena beat liveDisco"><strong>Cuenta de entrada</strong><div class="platter"><i></i><b></b></div><div class="beatLights">'+seq(5).map(()=>'<i></i>').join('')+'</div></div>'
 await choose('Tres pulsos de entrada y cinco golpes al ritmo',['Comenzar'])
 const pane=$('decide'),b=document.createElement('button')
 b.textContent='Marcar ritmo';pane.replaceChildren(b)
 const dial=m.querySelector('.platter'),indicator=dial.querySelector('i'),label=m.querySelector('strong'),lights=m.querySelectorAll('.beatLights i')
 const taps=[],start=performance.now()
 function tap(){
  const elapsed=performance.now()-start
  if(taps.length&&elapsed-taps.at(-1)<period*.6)return
  taps.push(elapsed)
  const hit=discoScore(taps)
  lights.forEach((light,i)=>{if(hit[i])light.className='caught'})
  if(!calm())dial.animate([{filter:'brightness(1.85)'},{filter:'brightness(1)'}],140)
 }
 b.onclick=dial.onclick=tap;b.focus({preventScroll:true})
 for(let n=0;n<8;n++){
  await new Promise(done=>setTimeout(done,Math.max(0,start+n*period-performance.now())))
  label.textContent=n<3?'Entrada · '+(3-n):'Pulso '+(n-2)+' / 5'
  if(!calm())indicator.animate([{transform:'scale(.55)'},{transform:'scale(1)',offset:.5},{transform:'scale(.55)'}],period)
  note(n<3?660:125,.17,.075,'sine',0,n<3?510:42)
  if(n>=3)note([330,392,494,392,660][n-3],.32,.048,'triangle')
 }
 await new Promise(done=>setTimeout(done,period))
 pane.replaceChildren();dial.onclick=null
 const hits=discoScore(taps).filter(Boolean).length
 label.textContent=hits===5?'¡Racha perfecta!':hits+' de 5 pulsos'
 if(hits)legacySound(27,hits)
 await wait(950);return hits*.5+(hits===5?3:0)
}

async function haulFish(grid){
 const cells=$('matrix').querySelectorAll('.cell'),target=cells[grid.indexOf(6)]
 if(!target||calm()||window.H)return
 const dest=target.getBoundingClientRect()
 let n=0
 grid.forEach((v,i)=>{
  if(v!==5)return
  const c=cells[i],src=c.getBoundingClientRect(),delay=55*n++
  c.animate([{transform:'translate(0)',zIndex:4},{transform:'translate('+(dest.left-src.left)+'px,'+(dest.top-src.top)+'px) scale(.32)',opacity:.24,zIndex:4}],{duration:510,delay,easing:'ease-in'})
  note(286+i*16,.25,.032,'sine',delay/1000,840)
 })
 if(n)await wait(510+55*n)
}
