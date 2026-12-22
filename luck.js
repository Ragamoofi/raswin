// RasWin · Bonos de suerte. Antes 4 bonos dependían de la habilidad del jugador (detener una aguja, memorizar luces,
// forjar en el punto exacto y marcar el ritmo); quien tuviera buenos reflejos los ganaba siempre.
// Ahora cada resultado lo decide el azar, con probabilidades fijas que mantienen la ventaja de la casa,
// y la animación solo muestra ese resultado. Todo corre solo, sin botones.
const LUCK={dial:[.18,.32],pads:.75,forge:.5,disco:.55}
const luckD=ms=>typeof gameDelay==='function'?gameDelay(ms):ms,luckPause=ms=>new Promise(r=>setTimeout(r,luckD(ms)))
// Reloj de precisión (18): la aguja gira y frena sola. Dorado 2×, turquesa 1×.
async function luckDial(arena){
 const m=$('matrix');let win=0
 for(let i=0;i<3;i++){
  const esf=typeof axUrl==='function'&&axUrl('escenas/18_esfera'),agu=esf&&axUrl('escenas/18_aguja')
  arena(esf?'<div class="dial dialArt" style="background-image:url('+esf+')"><i'+(agu?' style="background-image:url('+agu+')"':'')+'></i></div>':'<div class=dial><i></i></div>')
  const pointer=m.querySelector('.dial i'),r=Math.random()
  const gain=r<LUCK.dial[0]?2:r<LUCK.dial[0]+LUCK.dial[1]?1:0
  const pick=(a,b)=>a+4+Math.random()*(b-a-8)
  const angle=gain===2?pick(61,104):gain===1?(Math.random()<.5?pick(30,61):pick(104,130)):(Math.random()<.4?pick(-30,30):pick(130,330))
  announce('Giro '+(i+1)+' de 3 · la aguja busca el dorado')
  const turns=1080+(angle+360)%360,dur=luckD(2300)
  pointer.animate([{transform:'rotate(0deg)'},{transform:'rotate('+turns+'deg)'}],{duration:dur,easing:'cubic-bezier(.12,.62,.2,1)',fill:'forwards'})
  for(let t=0;t<9;t++)setTimeout(()=>note(900-t*40,.04,.02,'triangle'),dur*(1-(1-t/9)**.5)*.95)
  await new Promise(r=>setTimeout(r,dur))
  pointer.style.filter='drop-shadow(0 0 7px '+(gain===2?'gold':gain?'cyan':'tomato')+')'
  win+=gain;announce((gain?'+'+gain+'×':'Sin premio')+' · total '+win+'×');cue('land',gain*4);if(gain)sparks(gain*10)
  await luckPause(900)
 }
 return win
}
// Circuito eléctrico (19): la luz recorre los cuatro paneles y se detiene en uno; tres siguen, uno corta el circuito.
async function luckPads(arena){
 const m=$('matrix'),keys=['Rosa','Azul','Verde','Oro'];let win=0
 for(let level=0;level<3;level++){
  const cut=rnd(4),ok=Math.random()<LUCK.pads,stop=ok?(cut+1+rnd(3))%4:cut
  const padArt=typeof axUrl==='function'&&axUrl('escenas/19_corte')
  arena('<div class="pads'+(padArt?' padArt':'')+'">'+keys.map((k,i)=>'<b'+(padArt?' style="background-image:url('+axUrl(i===cut?'escenas/19_corte':'escenas/19_panel_'+['rosa','azul','verde','oro'][i])+')"':'')+'>'+(i===cut?'CORTE':k)+'</b>').join('')+'</div>')
  const pads=m.querySelectorAll('.pads b')
  announce('Ronda '+(level+1)+' de 3 · paga '+2**level+'× si no cae en CORTE')
  await luckPause(500)
  const steps=10+level*2+((stop-(10+level*2))%4+4)%4
  for(let s=0;s<=steps;s++){
   const p=pads[s%4],last=s===steps
   p.animate(padArt?[{filter:'brightness(2.4) drop-shadow(0 0 14px #fff)',transform:'scale(.92)'},{filter:'none',transform:'scale(1)'}]:[{background:'#fff',color:'#111',transform:'scale(.9)'},{transform:'scale(1)'}],last?600:180)
   note([329,440,554,659][s%4],last?.4:.12,last?.08:.04,'triangle')
   await new Promise(r=>setTimeout(r,luckD(last?0:90+s*s*2.2)))
  }
  await luckPause(450)
  if(!ok){if(padArt)pads[stop].classList.add('padCut');else pads[stop].style.cssText='background:#ff3d5a;color:#fff';announce('Circuito cortado · total '+win+'×');await luckPause(950);return win}
  win+=2**level;if(padArt)pads[stop].classList.add('padOk');else pads[stop].style.cssText='background:#5bffa8;color:#111';sparks();announce('¡Sigue la corriente! · '+win+'×');await luckPause(800)
 }
 return win
}
// Forja (26) y Disco (27): misma escena, pero cada golpe o compás lo decide el azar.
async function luckBeat(disco){
 let hits=0
 const count=disco?5:3,m=$('matrix'),p=disco?LUCK.disco:LUCK.forge
 for(let i=0;i<count;i++){
  const ax=k=>typeof axUrl==='function'&&axUrl(k),vin=ax('escenas/27_vinilo'),yun=ax('escenas/26_yunque'),bar=ax('escenas/26_barra')
  const art=disco?(vin?'<div class="platter platArt" style="background-image:url('+vin+')"><i></i></div>':'<div class=platter><i></i><b></b></div>'):(yun?'<div class="smith smithArt"><img src="'+yun+'" alt=""></div>':'<div class=smith>'+glyph(3)+glyph(2)+'</div>')+'<div class=rail'+(bar?' style="background:url('+bar+') center/100% 100%"':'')+'><i></i></div>'
  m.innerHTML='<div class="arena beat"><strong>'+(disco?'Compás ':'Golpe ')+(i+1)+' / '+count+'</strong>'+art+'<b>Aciertos '+hits+'</b></div>'
  const ok=Math.random()<p,marker=m.querySelector(disco?'.platter i':'.rail i'),dur=luckD(disco?1100:1500)
  if(disco){
   const end=ok?.97+Math.random()*.06:(Math.random()<.5?.62+Math.random()*.15:1.2+Math.random()*.15)
   note(120,.23,.09,'sine',0,42)
   marker.animate([{transform:'scale(1.9)'},{transform:'scale('+end+')'}],{duration:dur,easing:'cubic-bezier(.2,.6,.3,1)',fill:'forwards'})
  }else{
   const end=ok?.4+Math.random()*.2:(Math.random()<.5?.06+Math.random()*.24:.7+Math.random()*.24)
   marker.animate([{left:'0%'},{left:'100%',offset:.45},{left:(end*100)+'%'}],{duration:dur,easing:'cubic-bezier(.25,.5,.35,1)',fill:'forwards'})
  }
  announce(disco?'El anillo busca el compás':'El martillo busca el punto justo')
  await new Promise(r=>setTimeout(r,dur))
  marker.style.backgroundColor=ok?'#63ffc7':'#ff506c'
  if(disco){marker.style.borderColor=ok?'#63ffc7':'#ff506c';note(ok?440*2**(i/12):104,.52,.09,'sine',0,ok?880:65)}
  else{metalHit(ok);const sm=m.querySelector('.smith').firstElementChild;sm.animate(yun?[{transform:'translateY(0)'},{transform:'translateY(6%) scale(1.04,.96)',filter:'brightness(1.8)',offset:.25},{transform:'translateY(0)'}]:[{transform:'rotate(-55deg)'},{transform:'translate(55%,28%) rotate(40deg)',offset:.33},{transform:'rotate(-15deg)'}],440)}
  if(ok){hits++;sparks(20)}
  announce((ok?'¡Perfecto!':'Fuera de zona')+' · '+hits+' / '+count)
  await luckPause(650)
 }
 return hits*(disco?.5:1)+(hits===count?3:0)
}
skillBeat=disco=>luckBeat(disco)
discoPhrase=()=>luckBeat(true)
// Elecciones que dependían de mirar el tablero (habilidad) ahora las sortea la máquina: una luz recorre las opciones,
// frena y se detiene en una al azar. Las elecciones a ciegas (cofres, túneles, perlas, tipo de bono) siguen siendo del jugador.
const AUTO_PICK=/^(Convierte un ingrediente|Elige una reliquia|Elige tu poder|Convierte en cobras|Duplica una columna|Selecciona un campo magnético|Elige el cuervo|Columna \d+ · elige una fila|Elige una abeja|Traza el vuelo)/
const AUTO_H=[] // las elecciones de Horizonte ahora las hace el jugador a ciegas (ver horizon-view.js)
function autoPick(t,labels){
 announce('Elección al azar · '+t.replace(/ · .*$/,'').replace(/[¿?]/g,'')+' · una luz recorre las opciones y frena en una')
 return new Promise(resolve=>{
  const pane=$('decide');pane.replaceChildren()
  const bs=labels.map(l=>{const b=document.createElement('button');b.textContent=l;b.disabled=true;b.className='pickBtn';pane.append(b);return b})
  const n=bs.length,win=rnd(n),fast=typeof turbo!=='undefined'&&turbo,steps=n*(fast?2:3)+((win-(n*(fast?2:3))%n)+n)%n
  let i=0
  const tick=()=>{
   bs.forEach(b=>b.classList.remove('pickRun'));bs[i%n].classList.add('pickRun')
   if(typeof note==='function')note(520+(i%n)*60,.06,.03,'square')
   if(i>=steps){bs[win].classList.add('pickWin');cue('choice',win);announce('Salió «'+labels[win].replace(/^[^\wÁÉÍÓÚÑáéíóúñ¿¡]+/,'')+'» · se aplica ahora');setTimeout(()=>{pane.replaceChildren();resolve(win)},fast?250:600);return}
   i++;setTimeout(tick,(fast?45:70)+Math.pow(i/steps,3)*(fast?160:320))
  }
  // Espera a que se vaya el cartel de presentación del bono, para que el sorteo se vea completo
  const go=()=>document.querySelector('#stage .bonusIntro,#stage .splash')?setTimeout(go,120):setTimeout(tick,250)
  go()
 })
}
{const c0=choose;choose=function(t,labels){
 const hz=typeof g!=='undefined'&&g>=37&&typeof hAsk!=='undefined'&&AUTO_H.includes(g-37)&&t===hAsk[g-37]
 if(!(AUTO_PICK.test(t)||hz))return c0.apply(this,arguments)
 return autoPick(t,labels)
}}
