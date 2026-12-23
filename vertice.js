// Vértice · adaptador del HUD. El saldo solo se liquida al cerrar la ronda.
function vScene(k){return 'var(--vland'+Math.floor(k/10)+') '+k%2*100+'% '+Math.floor(k%10/2)*25+'%/202% 504%'}
function vPortrait(k){return 'var(--vact'+Math.floor(k/4)+') '+(k%2?99:1)+'% '+(k%4>1?99:1)+'%/204% 204% no-repeat'}
function vCover(id){return 'background:'+vPortrait(id-57)}
function vIcon(id,v){
 if(v<0||v>8)return ''
 return '<span class="sprite vIcon" role="img" aria-label="'+(['WILD','SCATTER','Personaje'][v-6]||'Símbolo '+(v+1))+'" style="background:var(--v'+id+') '+v%3*50+'% '+Math.floor(v/3)*50+'%/300% 300%"></span>'
}
const vBases=[98,123,196,207,247,116,155,82,220,330,130,165,185,110,147,262,294,174,92,233]
VERT.forEach(([title,bonus,color,turns,detail],k)=>{
 const id=k+57,win='Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: '+vLayout(k).slice(4).map(p=>p.map(i=>1+Math.floor(i/5)).join('–')).join(' y ')+'. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER.'
 const trig='Tres SCATTER en rodillos distintos activan el bono.'
 const rule=turns+([1,10].includes(k)?' intentos iniciales. Solo pagan los depósitos en el bono. ':' giros gratis manuales. ')+(k===12?'Durante el bono se pagan grupos en lugar de líneas. ':'')+detail
 names[id]=title;games[id]=[5,4,8,title,bonus,win+' '+trig+' '+rule,'#'+color]
 INFO[id]={win,trig,bonus:rule};BUY[id]=vCosts[k]
 hMusic[id-37]=[vBases[k],['triangle','sine','triangle','sine','triangle'][k%5],260+k*11]
})
function vMotif(k,phase){
 const base=vBases[k],steps=[[0,3,7,12],[12,7,3,0],[0,7,14,19],[0,1,8,13],[0,4,9,16]][k%5]
 steps.forEach((n,j)=>{const hz=base*2**((n+phase*3)/12)
 note(hz,.12+k%4*.055,.032,['triangle','sine','square','triangle'][k%4],j*(.055+k*.004),hz*(k%2?1.03:.97))})
}
const vGoals=[
 'Rompe la armadura a 12 de daño y vence al rey a 24.',
 'Fija lingotes. Cada llegada restablece los tres intentos.',
 'Reúne cuatro de cada ingrediente para activar su poder.',
 'Fusiona cultivos vecinos para multiplicar sus líneas.',
 'Recoge llaves en el puerto y úsalas en el templo.',
 'Recupera parcelas. Las bases que conserves pagan al final.',
 'Tres máscaras o un billete abren el camerino.',
 'Cuatro martillos crean un WILD gigante. El segundo crece.',
 'Cada prisma crea un WILD al otro lado del portal.',
 'Fusiona dulces iguales y cobra los que salgan de la cinta.',
 'Acierta en la cerradura para abrir otra bóveda.',
 'Carga cada elemento hasta cuatro para conservar su poder.',
 'Junta cuatro iguales por los lados. La caída gira en cada cadena.',
 'Gana duelos para convertir columnas en WILD. Bronce gana empates.',
 'Expande los WILD. Los reactores contagian también a sus vecinos.',
 'Reúne siete reliquias por región para abrir la cámara.',
 'Los dos extremos de cada lado activan una segunda bola al doble.',
 'Usa dos de cada ingrediente para 4× o cinco para 15× y WILD.',
 'Adelantar paga 3×. Cruza la meta en cabeza para sumar 14×.',
 'Mejora tus WILD o el factor. El último piso paga el doble.'
]
function vMount(){
 const k=g-57,st=$('stage')
 st.classList.add('vStage')
 st.style.background='linear-gradient(#06041740,#0804198c),'+vScene(k)
 st.style.setProperty('--vbonus',vScene(k).replace('--vland','--vbonus'))
 st.style.setProperty('--vchar','var(--v'+g+')')
 st.style.setProperty('--portrait',vPortrait(k))
 st.dataset.act=k
 st.style.setProperty('--vTint','#'+VERT[k][2])
 st.insertAdjacentHTML('afterbegin','<aside class="vCast" aria-hidden="true"></aside>')
 vPaint({boards:[vBase(rnd,false,k)],tags:{},hot:[],rail:[]})
}
// Keep scene changes behind the last moving piece, including staggered flights.
const vMoving=new Set()
function vMotion(animation){
 const done=animation.finished.catch(()=>{})
 vMoving.add(done)
 done.then(()=>vMoving.delete(done))
 return animation
}
function vPaint(f,spin=false){
 const mx=$('matrix'),many=f.boards.length>1
 const previous=$('stage').classList.contains('vActive')&&!spin&&!calm()
  ?Array.from(mx.querySelectorAll('.cell')):[]
 const locked=i=>g===67&&i%20===19&&i===f.boards.length*20-1&&i<79&&f.boards.at(-1)[19]<0
 const hold=[58,67].includes(g)&&$('stage').classList.contains('vActive'),card=(v,i)=>{const tag=f.tags[i],value=hold&&tag?Number(tag.slice(1)):0;return '<div class="cell '+(v<0?'hEmpty ':'')+(hold?'rwHoldCell ':'')+(hold&&value?'rwHeld ':'')+(f.hot.includes(i)?'lit vHit':'')+'">'+(locked(i)?'<i class="vLock" title="Cerradura">'+vIcon(g,0)+'</i>':vIcon(g,v))+(tag?'<strong class="hValue">'+tag+'</strong>':'')+(value>0?'<span class="rwHoldCellMoney">'+money(Math.floor(value*unit))+'</span>':'')+'</div>'}
 mx.innerHTML=many?'<div class="hFleet vFleet">'+f.boards.map((b,j)=>'<section>'+b.map((v,i)=>card(v,i+20*j)).join('')+'</section>').join('')+'</div>':'<div class="hDeck" style="--cols:5">'+f.boards[0].map(card).join('')+'</div>'
 if(previous.length){
  const cells=mx.querySelectorAll('.cell')
  cells.forEach((cell,i)=>{
   const old=previous[i]
   if(!old)return
   old.querySelector('.vSymbolOut')?.remove()
   const oldIcon=old.querySelector('.vIcon'),newIcon=cell.querySelector('.vIcon')
   if(f.origins){
    const from=f.origins[i]
    const origin=from>=0?previous[from]?.querySelector('.vIcon')?.cloneNode(true):null
    if(origin&&newIcon)newIcon.replaceWith(origin)
    const icon=origin||newIcon
    const dx=from>=0?(from%5-i%5):[0,2,0,-2][f.gravity]
    const dy=from>=0?(Math.floor(from/5)-Math.floor(i/5)):[-2,0,2,0][f.gravity]
    if(icon&&(dx||dy))icon.animate([
     {transform:'translate('+dx*106+'%,'+dy*106+'%)',opacity:from<0?0:1},
     {transform:'none',opacity:1}
    ],{duration:550,easing:'cubic-bezier(.33,.06,.46,1)',fill:'backwards'})
    return
   }
   if(old.innerHTML===cell.innerHTML){
    old.className=cell.className
    cell.replaceWith(old)
    return
   }
   const sameSymbol=oldIcon?.getAttribute('style')===newIcon?.getAttribute('style')
   if(sameSymbol){
    if(oldIcon&&newIcon)newIcon.replaceWith(oldIcon)
    cell.querySelector('.hValue')?.animate([{scale:'.8',opacity:.45},{scale:'1',opacity:1}],{duration:330,easing:'ease-out'})
    return
   }
   const delay=Math.min(160,(i%20)*12)
   if(oldIcon){
    const ghost=oldIcon.cloneNode(true)
    ghost.classList.add('vSymbolOut')
    ghost.setAttribute('aria-hidden','true')
    cell.append(ghost)
    vMotion(ghost.animate([{transform:'translateY(0)'},{transform:'translateY(105%)',opacity:0}],{duration:340,delay,fill:'both',easing:'ease-in'})).finished.then(()=>ghost.remove(),()=>ghost.remove())
   }
   if(newIcon)vMotion(newIcon.animate([{transform:'translateY(-105%)',opacity:0},{opacity:1,offset:.3},{transform:'translateY(0)',opacity:1}],{duration:460,delay,fill:'backwards',easing:'cubic-bezier(.2,.65,.24,1)'}))
  })
 }
 if(many){
  const strip=document.createElement('div');strip.className='vWorlds'
  strip.innerHTML=f.boards.map((b,j)=>'<span>'+(g===65?['Mundo violeta','Mundo azul'][j]:'Bóveda '+(j+1)+' · '+vSum(b.map((_,i)=>parseInt(((f.displayTags||f.tags)[20*j+i]||'×0').slice(1))))+'×')+'</span>').join('')
  mx.append(strip)
  if(f.boards.length===2){
   const hint=document.createElement('div');hint.className='vHint'
   hint.textContent=g===65?'Los prismas viajan al mundo opuesto':'Una bolsa en la caja fuerte abre otra bóveda'
   mx.append(hint)
  }
 }
 if(spin&&[58,67].includes(g)&&$('stage').classList.contains('vActive')){
  // El rodillo por casilla se ejecuta de forma coordinada en vRun.
 }else if(spin){reelNew=true;reelAfterPaint('roll',many?null:f.boards[0])}
}
function vDrama(k,s,f){
 const stage=$('stage')
 if(![0,1,2,6,9,10,11,13,14,17,18,19].includes(k))vTheatre(k,s,f)
 vAccent(k,s,f)
 stage.dataset.act=k
}
async function vPinball(f){
 const field=document.createElement('div')
 field.className='vPin'
 field.innerHTML=vRange(8).map(y=>vRange(9).map(x=>'<i style="left:'+(6+x*11)+'%;top:'+(12+y*10)+'%"></i>').join('')).join('')+'<em>'+vIcon(g,2)+'</em>'
 const pockets=document.createElement('div')
 pockets.className='vPockets'
 pockets.innerHTML=[12,6,3,2,1,2,3,6,12].map(n=>'<b>'+n*f.level+'×</b>').join('')
 field.append(pockets)
 $('matrix').append(field)
 const ball=field.querySelector('em')
 for(const [j,x] of f.route.entries()){
  ball.style.left=6+x*11+'%';ball.style.top=6+j*10+'%';note(370+x*38,.1,.025,'sine',0);await wait(145)
 }
 pockets.children[f.route.at(-1)].classList.add('landed')
 note(660,.35,.04,'triangle',0,990);await wait(650);field.remove()
}
// Misma caja que en Lobo Boreal y Dulce Explosión. Los valores salen del motor.
function vBonusMetrics(s,f){
 const k=s.k,hold=k===1||k===10,m={[hold?'Intentos':'Giros restantes']:String(s.left)},n=s.n,z=s.m,c=s.counts,fixed=Object.values(s.fixed),add=(a,b)=>m[a]=String(b);
 switch(k){
 case 0:add('Armadura',Math.max(0,12-n)+'/12');add('Vida del rey',Math.min(12,Math.max(0,24-n))+'/12');add('Próximo ataque',s.power+'×');break;
 case 1:add('Lingotes',fixed.length+'/20');add('Carga guardada',vSum(fixed)+'×');break;
 case 2:['Setas · WILD','Varitas · ×2','Libros · extra'].forEach((x,i)=>add(x,c[i]>=4?'Activo':c[i]+'/4'));break;
 case 3:add('Cultivos fijos',fixed.length);add('Nivel total',vSum(fixed)+'×');break;
 case 4:add('Casilla',n);add('Llaves',z);add('Lugar',['Templo','Puerto','Isla','Oasis'][n%4]);break;
 case 5:add('Bases',s.zones.filter(x=>x===1).length+'/20');add('Invasión',s.zones.filter(x=>x<0).length+'/20');break;
 case 6:add('Acto',f?.title.startsWith('Truco')?'Mago':f?.title.startsWith('Salto')?'Trapecio':'Camerino');if(f?.rail.length)add('Premios revelados',f.rail.join(' · '));break;
 case 7:add('Martillos',n+'/4');add('Titán siguiente',z?'3×3':'2×2');break;
 case 8:add('Mundos','2');add('Cruces',f&&/portales/.test(f.title)?parseInt(f.title)||0:'—');break;
 case 9:add('Valor en cinta',vSum(s.belt)+'×');add('Dulces',s.belt.filter(Boolean).length+'/5');break;
 case 10:add('Bóvedas',s.worlds+'/4');add('Carga guardada',vSum(fixed)+'×');break;
 case 11:['Fuego · ×2','Agua · WILD','Tierra · oro','Viento · WILD'].forEach((x,i)=>add(x,c[i]>=4?'Activo':c[i]+'/4'));break;
 case 12:add('Gravedad',f?.gravity!==undefined?['↓','←','↑','→'][f.gravity]:f?.rail[0]||'—');add('Cadena',f?.title.startsWith('Reacción')?f.title.split('×')[1]:'—');break;
 case 13:add('Factor del giro',(f?.factor||1)+'×');if(f?.rail.length===2)add('Bronce / León',f.rail.join(' · '));break;
 case 14:add('Infección',fixed.length+'/20');break;
 case 15:add('Regiones',z+'/3');add('Reliquias',z===3?'Cámara abierta':n+'/7');break;
 case 16:add('Bola',f?.level||1);add('Casillero',f?.route?f.route.at(-1)+1:'—');break;
 case 17:['Frascos','Flores','Sales'].forEach((x,i)=>add(x,c[i]));break;
 case 18:add('Tú',n);add('Rival',z);add('Nitro',s.z);break;
 case 19:add('Piso',s.t+'/7');add('WILD',n+1);add('Factor',(f?.factor||s.power)+'×');break;
 }return m;
}
function vRight(s,f){const hold=s.k===1||s.k===10;if(hold)triesShow(s.left,3);else spinHud(s.t,s.left+s.t);rwBonusReplace(vBonusMetrics(s,f),hold?'Depósitos fijados':'Giro '+s.t+' · '+s.left+' restantes')}
function vPresent(s,f,prev,fi,last){
 const kind=fi===0?'spin':/sin |derrota|cerrada/i.test(f.title)?'none':'effect';
 const detail=fi===0?'Se revelan los símbolos':f.route?'La bola recorre los rebotes':f.wins?.length?f.wins.length+' líneas premiadas · factor '+(f.factor||1)+'×':f.rail.filter(Boolean).join(' · ');
 const pending=f.route?{...f,route:null}:f;rwBonusReplace(vBonusMetrics(fi===0?(f.state||s):(prev?.state||s),pending),'Giro '+s.t+' · '+(last?'Resultado':'Paso '+(fi+1)));rwBonusMoment(f.route?'Bola '+f.level+' · en juego':f.title,detail,0,kind);
}
async function vRun(demo,buy){
 const k=g-57,[,title]=VERT[k],a=vBase(rnd,demo||buy,k),result=vLines(a,{},k)
 const hits=vRange(20).filter(i=>a[i]===7),st=$('stage')
 let total=result.pay
 st.classList.remove('vActive')
 cue('spin');vPaint({boards:[a],hot:[],tags:{},rail:[]},true)
 await wait(950);await highlight(result);counter(total)
 if(hits.length>=3){
  autoLeft=0;st.classList.add('vActive')
  vPaint({boards:[a],hot:hits,tags:{},rail:[title]})
  vMotif(k,0);await splash(title,practice?'PRÁCTICA':'BONO')
  const s=vStart(k),hold=k===1||k===10
  vRight(s);rwBonusMoment('Cómo funciona',vGoals[k],0,'effect')
  await vBegin(s,hits)
  while(s.left){
   const remain=s.left+(hold?' intentos':' giros');vRight(s);if(hold)rwHoldSet(s.t?s.fixed:{0:2,6:1,12:3},s.worlds*20,s.left,'guardado');rwBonusMoment(s.t?'Siguiente giro':'Bono preparado',vGoals[k],0,'spin')
   announce(s.t?title+' · '+remain:vGoals[k])
   let opt=k===6?null:vChoices[k]
   if(k===19&&(!s.t||s.t%2))opt=null
   if(k===0&&s.left===1)opt=null
   const decision=opt?vDecision(s,opt,remain):null
   if(!decision&&s.t)announce(s.summary)
   let pick=decision?await decision:0
   if(opt){announce(opt[pick+1]+' · '+remain);rwBonusMoment(opt[pick+1],remain,0,'choice')}
   if(decision)cue('spin')
   else {
   const next=vManual(s.t+1)
   if($('go')?.classList?.contains?.('nextSpin'))$('msg').textContent=(s.summary||vGoals[k])+' · Girar gratis'
   await next
   }
   let opening
   if(k===6){
    opening=vRange(20).map(()=>rnd(25)?rnd(6):6)
    const hot=vRange(20).filter(i=>opening[i]===5||opening[i]===2)
    vPaint({boards:[opening],hot:[],tags:{},rail:['Carpa '+(s.t+1)]},true)
    await wait(940)
    if(opening.includes(5)||opening.filter(v=>v===2).length>=3){
     vPaint({boards:[opening],hot,tags:{},rail:['Camerino abierto']})
     vMotif(k,0);pick=await vDecision(s,vChoices[k],'Camerino abierto')
    }
   }
   const frames=vStep(s,pick,rnd,opening)
   for(const [i,f] of frames.entries()){
    if(!i&&opening)continue
    if(hold&&i===0){const next=frames[1]||f,prior=f.state.fixed,cap=f.boards.length*20,landed={...next,boards:next.boards.slice(0,f.boards.length),tags:Object.fromEntries(Object.entries(next.tags).filter(([n])=>+n<cap)),displayTags:f.tags,hot:[]};const values=Object.fromEntries(Object.entries(next.state.fixed).filter(([n])=>+n<cap));vPresent(s,f,null,0,false);vPaint(landed,true);rwBonusMoment('Rodillos libres','Las fichas guardadas no se mueven',0,'spin');await rwHoldAnimate(vRange(cap).filter(n=>!prior[n]),f.state.left===0,prior,values,cap,f.state.left+1);vPaint({...landed,displayTags:null},false);continue}
    vPaint(f,i===0);announce((f.route?'Bola '+f.level+' en juego':f.title)+' · '+(f.state?.left??s.left)+(hold?' intentos':' giros'));vPresent(s,f,frames[i-1],i,i===frames.length-1)
    if(i===0){await wait(940);continue}
    if(i===frames.length-1)s.lastFactor=f.factor
    vDrama(k,s,f)
    await vResolve(s,f,frames[i-1],i===frames.length-1)
    if(f.route)await vPinball(f)
    const linePay=vSum((f.wins||[]).map(w=>w.n))
    const featurePay=f.pay-(frames[i-1]?.pay||0)-linePay
    if(featurePay>0&&!hold&&k!==9){
     vFeaturePay(f,featurePay)
     await wait(740)
    }
    if(f.wins?.length){
     await highlight({pay:linePay,groups:f.wins,lit:f.hot},1,total+f.pay-linePay)
    }
    await Promise.all([...vMoving])
    rwBonusReplace(vBonusMetrics(f.state||s,f),'Giro '+s.t+' · etapa resuelta');if(hold)rwHoldSet(f.state.fixed,f.state.worlds*20,f.state.left,f.state.left?'guardado':'cobrado',rwHoldValue(f.state.fixed)-rwHoldValue(frames[i-1]?.state.fixed));counter(total+f.pay)
    const gain=f.pay-(frames[i-1]?.pay||0);if(gain>0){rwBonusMoment(f.title,'Premio de esta etapa',gain,'pay');rwBonusStamp(f.title,gain,'pay');await wait(700)}else if(i>0&&f.hot.length&&!f.wins?.length){rwBonusStamp(f.title,0,'effect');await wait(450)}
    if(i===frames.length-1){
     vRight(s,f)
     vSettled(s,f)
     await wait(760)
    }else await wait(420)
   }
   const outcome=frames.at(-1)
   total+=outcome.pay
   if(hold){const delta=rwHoldValue(s.fixed)-rwHoldValue(frames[0].state.fixed);rwHoldSet(s.fixed,s.worlds*20,s.left,s.left?'guardado':'cobrado',delta);rwBonusMoment(s.left?(delta>0?'Depósito guardado':'Sin nuevo depósito'):'Cierre del bono',outcome.title,s.left?0:outcome.pay,s.left?(delta>0?'collect':'none'):'end')}else{rwBonusSet({'Último giro':money(Math.floor(outcome.pay*unit))},outcome.title);rwBonusMoment(outcome.pay?'Giro liquidado':'Giro sin premio',outcome.title,outcome.pay,outcome.pay?'pay':'none')}await wait(hold?300:600)
   s.last=outcome.title+' · '+(outcome.pay?'+'+money(Math.floor(outcome.pay*unit)):'Sin premio')
   s.summary=hold?(s.left?'Guardado '+money(vSum(Object.values(s.fixed))*unit)+' · '+s.left+' intentos':'Cobras '+money(outcome.pay*unit)):outcome.title+(outcome.pay?' · +'+money(Math.floor(outcome.pay*unit)):'')
   if(s.left)$('msg').textContent=s.summary
  }
  rwBonusMoment('Bono terminado','Resultado de la ronda',total,'end');await wait(900);vEnd();triesHide();vMotif(k,2);if(total>0)await splash(title,practice?'SIMULACIÓN':'FIN DEL BONO',Math.floor(total*unit))
 }
 counter(total);fxBonusReset();st.classList.remove('vActive');announce('Fin de ronda · '+money(Math.floor(total*unit)))
 if(demo){$('msg').textContent='Práctica terminada · saldo sin cambios';lock(false)}
 else finish(total*unit,'Fin de ronda')
 practice=false
}

// Motivos de ocho notas, intervalos en semitonos sobre vBases.
const vScores=[
 [0,7,3,1,0,-5,1,3],[0,4,7,9,12,7,4,2],[0,3,10,7,15,10,7,5],[0,1,6,7,13,6,1,-5],
 [0,5,9,7,12,9,5,2],[0,6,1,8,12,6,1,7],[0,3,6,9,12,9,6,3],[0,0,7,3,12,7,5,3],
 [0,12,2,14,5,17,2,14],[0,4,12,9,7,16,14,7],[0,3,5,6,7,3,10,7],[0,2,7,9,14,12,7,2],
 [0,7,14,9,4,-3,4,9],[0,5,7,12,12,7,5,0],[0,1,0,-6,3,1,0,6],[0,3,5,7,10,12,10,5],
 [0,7,11,14,19,14,11,7],[0,3,7,8,3,12,8,7],[0,0,3,5,0,7,10,12],[0,4,7,12,16,19,14,12]
]

// Las decisiones se superponen al escenario y nunca participan en su altura.
function vCandyRow(values,marked=[]){
 return '<div class="vConveyor">'+values.map((v,i)=>'<div style="--slot:'+i+'" class="'+(v?'loaded ':'')+(marked.includes(i)?'combined':'')+'">'+(v?vIcon(g,Math.min(5,Math.log2(v)))+'<b>'+v+'×</b>':'<b>—</b>')+'</div>').join('')+'</div>'
}
function vDecision(s,opt,remain){
 const k=s.k
 if(k===9){rwBonusMoment('Elige el extremo','Cobras el dulce que sale y los iguales se fusionan',0,'choice');return vCandyChoice(s)}
 const descriptions={
  0:['Lanzas y llamas causan daño ahora.','Usas este turno para duplicar el próximo golpe.'],
  4:['Avanza de una a tres casillas.','Avanza de una a seis casillas.'],
  5:['Protege las tres columnas de la izquierda.','Protege las dos columnas de la derecha.'],
  6:['Revela tres cartas de 0× a 4×. Se suman las tres.','Cada salto dobla el premio. Si caes conservas lo ganado.'],
  8:['Los prismas violetas crean WILD azules.','Los prismas azules crean WILD violetas.'],
  9:[0,4].map(i=>(s.belt[i]?'Cobras '+s.belt[i]+'× ahora.':'Salida vacía · 0×.')+' Entra otro dulce por '+(i?'la izquierda.':'la derecha.')),
  11:['Duplica las líneas.','Añade un WILD por giro.','Cada huevo paga 1×.','Convierte escamas en WILD.'],
  12:['↓ Caen al fondo.','← Van a la izquierda.','↑ Suben al techo.','→ Van a la derecha.'],
  13:['Vences con empate o un valor mayor.','Vences con un valor mayor. El empate favorece a Bronce.'],
  14:['Expande a izquierda y derecha.','Expande hacia arriba y abajo.'],
  15:['Cada jaguar suma uno. Recibes un paso extra.','Cada guacamayo suma uno.'],
  16:['Sale desde la zona izquierda.','Sale desde el centro.','Sale desde la zona derecha.'],
  17:['Acumula los ingredientes de la tirada.','Gasta 2 de cada tipo y recibe 4×.','Gasta 5 de cada tipo y recibe 15× y WILD.'],
  18:['Guarda toda la gasolina para más tarde.','Gasta el depósito y lo que salga en este giro para avanzar.'],
  19:['Un comodín extra por giro hasta el final.','Sube el multiplicador en uno hasta el final.']
 }
 const stats={
  0:'Vida del rey '+Math.max(0,24-s.n)+' · Golpe ×'+s.power,
  4:'Casilla '+s.n+' · '+s.m+' llaves · Templo cada 4 pasos',
  5:'Bases '+s.zones.filter(x=>x===1).length+' de 20',
  6:'Elige un acto. El resultado se añade a tus líneas.',
  9:'Elige por dónde sale el dulce. Dos iguales juntos se fusionan.'+vCandyRow(s.belt)+(s.left===1?'Último giro · también cobras lo que quede.':''),
  11:'Cada elección suma una carga más los dragones de su color.',
  12:'Elige la primera caída. Después cambia de dirección.',
  13:'Cada victoria convierte una columna en WILD.',
  14:Object.keys(s.fixed).length+' casillas infectadas · Los reactores propagan en cruz',
  15:'Regiones '+s.m+'/3 · Reliquias '+s.n+'/7',
  16:'Los extremos dan otra bola con premios dobles.',
  17:'Frascos '+s.counts[0]+' · Flores '+s.counts[1]+' · Sales '+s.counts[2],
  18:'Tú '+s.n+' · Rival '+s.m+' · Nitro '+s.z,
  19:'Piso '+(s.t+1)+' · '+(s.n+1)+' WILD · Factor ×'+s.power
 }

 const host=$('event'),root=document.createElement('nav')
 root.className='vAsk';root.setAttribute('aria-label',opt[0])
 const hints=descriptions[k],icons={0:[1,4],4:[0,2],5:[1,0],6:[5,2],8:[3,3],11:[0,1,2,3],13:[0,1],15:[1,4],17:[1,3,4],18:[4,0],19:[6,4]}
 const names={0:['Atacar','Cargar ×2'],4:['⚀–⚂','⚀–⚅'],5:['🛡 Izquierda','Derecha 🛡'],6:['3 cartas','Trapecio'],8:['Violeta → Azul','Azul → Violeta'],12:['↓','←','↑','→'],14:['↔','↕'],16:['↙','↓','↘'],17:['Guardar','Poción · 2','Piedra · 5'],18:['Guardar nitro','Acelerar'],19:['+1 WILD','Factor +1']}
 const hint=document.createElement('small');hint.className='vChoiceHint'
 hint.textContent=k===9?'Cinta de arriba · cobras el dulce del extremo que elijas. Los demás avanzan un espacio.':k===6?'Mago suma tres cartas. Trapecio dobla cada salto.':opt[0]+' · '+(stats[k]||vGoals[k])
 host.replaceChildren(root,hint);rwBonusMoment(opt[0],stats[k]||vGoals[k],0,'choice')
 $('msg').textContent=(s.t&&k!==6?s.summary+' · ':'')+'Elige una opción en el tablero'
 return new Promise(resolve=>{
  opt.slice(1).forEach((label,j)=>{
   const b=document.createElement('button')
   const face=k===9?(j?'Cobrar derecha':'Cobrar izquierda')+' · '+s.belt[j?4:0]+'×':names[k]?.[j]||label
   b.type='button';b.title=hints[j];b.setAttribute('aria-label',face+'. '+hints[j])
   b.innerHTML=(icons[k]?vIcon(g,icons[k][j]):'')+'<span><b>'+face+'</b><small>'+hints[j]+'</small></span>'
   const preview=()=>{
    hint.textContent=hints[j]
    vChoicePreview(k,j)
   }
   b.onpointerenter=b.onfocus=preview
   b.onclick=()=>{
    if(b.disabled)return
    for(const x of root.children)x.disabled=true
    b.classList.add('picked');cue('choice',j);hint.textContent=hints[j]
    preview()
    setTimeout(()=>{
     $('matrix').querySelectorAll('.vChoiceTarget').forEach(el=>el.classList.remove('vChoiceTarget'))
     root.remove();hint.remove();resolve(j)
    },0)
   }
   root.append(b)
  })
 })
}

function vChoicePreview(k,option){
 const board=$('matrix'),cells=Array.from(board.querySelectorAll('.cell'))
 const bar=$('vSceneBar')
 const arrows={8:['→','←'],12:['↓','←','↑','→'],14:['↔','↕'],16:['↙','↓','↘']}
 board.querySelector('.vChoiceArrow')?.remove()
 cells.forEach((cell,i)=>{
  const selected=(k===5&&(option?i%5>=3:i%5<3))||
   (k===8&&Math.floor(i/20)===option)||
   (k===16&&i%5===[0,2,4][option])
  cell.classList.toggle('vChoiceTarget',selected)
 })
 if(arrows[k]){
  const arrow=document.createElement('span')
  arrow.className='vChoiceArrow';arrow.textContent=arrows[k][option];arrow.setAttribute('aria-hidden','true')
  board.append(arrow)
  setTimeout(()=>arrow.remove(),620)
 }
 if(!calm()&&bar){
  const targets=bar.querySelectorAll(':scope > span')
  const target=targets[option]||bar
  target.animate([{filter:'brightness(1)'},{filter:'brightness(1.8)'},{filter:'brightness(1)'}],{duration:580})
 }
}

function vCandyChoice(s){
 const bar=$('vSceneBar'),row=bar.querySelector('.vConveyor')
 const cells=[row.firstElementChild,row.lastElementChild]
 const buttons=[]
 announce('Toca un dulce del extremo para cobrar y girar')
 row.classList.add('vCandyChoosing')
 return new Promise(resolve=>{
  cells.forEach((cell,side)=>{
   const button=document.createElement('button')
   const value=s.belt[side?4:0]
   button.type='button'
   button.className='vCandyExit'
   button.setAttribute('aria-label',(side?'Derecha':'Izquierda')+' · '+value+'×')
   button.innerHTML='<span aria-hidden="true">'+(side?'→':'←')+'</span><b>'+value+'×</b>'
   button.onclick=()=>{
    buttons.forEach(b=>b.remove())
    row.classList.remove('vCandyChoosing')
    cue('choice',side)
    resolve(side)
   }
   cell.append(button);buttons.push(button)
  })
 })
}

function vEnd(){
 $('vSceneBar')?.remove()
 $('stage').removeAttribute('data-playing')
}
function vTravel(a,b,markup,ms=520,delay=0){
 if(!a||!b||calm())return
 const st=$('stage'),r=st.getBoundingClientRect()
 if(st.querySelectorAll('.vTravel').length>=6)return
 const point=el=>{const t=el.getBoundingClientRect();return [t.left+t.width/2-r.left,t.top+t.height/2-r.top]}
 const [x,y]=point(a),[u,v]=point(b)
 const el=document.createElement('span');el.className='vTravel';el.innerHTML=markup
 st.append(el)
 const pose=(x,y,z)=>({transform:'translate('+x+'px,'+y+'px) translate(-50%,-50%) scale('+z+')'})
 vMotion(el.animate([pose(x,y,.72),pose((x+u)/2,Math.max(25,(v+y)/2-40),1.14),pose(u,v,.48)],{duration:ms,delay,easing:'ease-in-out',fill:'backwards'})).onfinish=()=>el.remove()
}
function vPop(el,txt,delay=0){
 if(!el)return
 const mark=document.createElement('span')
 mark.className='vDelta';mark.textContent=txt;el.append(mark)
 if(calm()){setTimeout(()=>mark.remove(),800);return}
 mark.animate([{opacity:0,transform:'translate(-50%,20%) scale(.6)'},{opacity:1,transform:'translate(-50%,-30%) scale(1.1)',offset:.23},{opacity:1,transform:'translate(-50%,-70%)',offset:.78},{opacity:0,transform:'translate(-50%,-100%)'}],{duration:1050,delay,fill:'both'}).onfinish=()=>mark.remove()
}
function vBar(s,f){
 const bar=$('vSceneBar'),k=s.k
 if(!bar)return
 const items=(ids,labels)=>ids.map((id,i)=>'<span data-token="'+id+'">'+vIcon(g,id)+'<b>'+labels[i]+'</b></span>').join('')
 const meter=(name,n,max,icon)=>items([icon],[name])+'<progress max="'+max+'" value="'+n+'"></progress><b>'+n+'/'+max+'</b>'
 const n=s.n,m=s.m
 let html=''
 switch(k){
 case 0:html=meter(n<12?'Armadura':'Vida',Math.max(0,n<12?12-n:24-n),12,8);break
 case 1:html=items([1,2,0],['Copia fila','Duplica','+2× a todos']);break
 case 2:case 11:case 17:{
  const ids=k===17?[1,3,4]:k===2?[0,1,2]:[0,1,2,3]
  html=items(ids,ids.map((_,i)=>k===17?s.counts[i]:s.counts[i]>=4?['WILD','×2','Extra'][i]&&k===2?['WILD','×2','Extra'][i]:['×2','WILD','Oro','Aire'][i]:s.counts[i]+'/4'));break}
 case 3:html=items([3,6],['Cultivos '+Math.max(1,Object.keys(s.fixed).length),'Nivel '+Math.max(1,...Object.values(s.fixed))]);break
 case 4:html=['Templo','Puerto','Isla','Oasis'].map((v,i)=>'<span class="'+(i===s.n%4?'current':'')+'">'+v+'</span>').join('')+'<b>'+m+' llaves</b>';break
 case 5:html=items([1,0],['Bases '+s.zones.filter(x=>x===1).length,'Invasores '+s.zones.filter(x=>x<0).length]);break
 case 6:html=items([2,5],['3 máscaras','1 billete']);break
 case 7:html=meter(m?'Titán 3×3':'Titán 2×2',n,4,1);break
 case 8:html=items([3,6],['Prisma','WILD al otro lado']);break
 case 9:
  if(bar.querySelector('.vConveyor'))return
  html=vCandyRow(s.belt)
  break
 case 10:html=items([2,0],['Bóvedas '+s.worlds+'/4',s.worlds<4?'Abre otra':'Todas abiertas']);break
 case 12:html='<b>'+(f?.title.startsWith('Reacción')?f.title:'Junta 4 iguales')+'</b> <span>↓　←　↑　→</span>';break
 case 13:html=items([0,1],f?.title.startsWith('Columna')?f.rail:['Bronce','León']);break
 case 14:html=meter('Infección',Math.max(1,Object.keys(s.fixed).length),20,4);break
 case 15:html=meter('Zona '+m+'/3',m===3?7:n,7,2);break
 case 16:html=items([2],[f?.level===2?'Segunda bola · premios dobles':'Los extremos dan otra bola']);break
 case 18:{
  const d=Math.max(14,n,m)
  html='<div class="vTrackRoad">'+[n,m].map((x,j)=>'<div><b>'+(j?'Rival ':'Tú ')+x+'</b><i><span style="--start:'+((s.oldRace?.[j]||0)*100/d)+'%;--finish:'+x*100/d+'%">'+vIcon(g,j?8:0)+'</span></i></div>').join('')+'</div><b>Nitro '+s.z+'</b>'
  s.oldRace=[n,m];break}
 case 19:html=items([4,6],['Piso '+s.t+'/7',(n+1)+' WILD']);break
 }
 if(bar.innerHTML!==html)bar.innerHTML=html
}
async function vBegin(s,hits){
 const bar=document.createElement('div')
 delete $('matrix').dataset.turn
 bar.id='vSceneBar';$('stage').dataset.playing='1';$('feature').append(bar)
 vBar(s)
 const k=s.k
 if(k===1||k===10){
  rwBonusReplace(vBonusMetrics({...vVisualState(s),fixed:{0:2,6:1,12:3}}),'Depósitos iniciales');rwHoldSet({0:2,6:1,12:3},20,3,'guardado');rwBonusMoment('Tres depósitos iniciales','2× + 1× + 3× = 6× guardados',0,'collect');
  const cells=$('matrix').querySelectorAll('.cell'),ids=[0,6,12]
  announce('Los tres símbolos se convierten en premios')
  hits.forEach((h,j)=>vTravel(cells[h],cells[ids[j]],vIcon(g,k===1?4:2),540,j*115))
  await wait(810)
  const a=Array(20).fill(-1);ids.forEach(i=>a[i]=k===1?4:2)
  vPaint({boards:[a],tags:{0:'×2',6:'×1',12:'×3'},hot:ids,rail:[]})
  ids.forEach((i,j)=>{vPop($('matrix').querySelectorAll('.cell')[i],['+2×','+1×','+3×'][j],j*160);note(330+j*110,.26,.035,'triangle',j*.16)})
  await wait(1000)
 }
}
function vFeaturePay(frame,multiplier){
 const source=$('matrix').querySelectorAll('.cell')[frame.hot[0]]||$('vSceneBar')
 const amount='+'+money(Math.floor(multiplier*unit))
 vPop(source,amount)
 vTravel(source,document.querySelector('#rwBonusHud [data-key="Premio de ronda"] strong')||$('paid'),amount,540,180)
}
function vSettled(s,f){
 const mx=$('matrix')
 mx.dataset.turn=s.t
 if(f.pay>0)announce(f.title+' · +'+money(Math.floor(f.pay*unit)))
}


async function vResolve(s,f,prev,end){
 const k=s.k,mx=$('matrix'),cells=mx.querySelectorAll('.cell'),bar=$('vSceneBar')
 const value=(frame,i)=>Number((frame.tags[i]||'×0').slice(1))
 const light=(node,ms=560,delay=0)=>{
  if(!node||calm())return
  node.animate([{filter:'brightness(1)'},{filter:'brightness(1.9)',boxShadow:'inset 0 0 24px var(--vTint)'},{filter:'brightness(1)'}],{duration:ms,delay})
 }
 const fly=(i,dest,v,delay=0)=>vTravel(cells[i],dest,vIcon(g,v),510,delay)
 const home=()=>document.querySelector('#rwBonusHud .rwHoldAmount strong')||bar
 if(k===1||k===10){
  const src=f.hot[0],origin=cells[src]
  if(!end&&k===10){
   const door=document.createElement('div');door.className='vDoor';door.innerHTML=vIcon(g,0);origin.append(door)
   note(125,.52,.08,'triangle',0,44);await wait(900);return
  }
  if(!end){
   const job=f.boards[0][src]
   light(origin);vPop(origin,'+'+value(f,src)+'×')
   await wait(450)
   const touched=[...new Set(f.hot.slice(1))]
   touched.forEach((i,j)=>{
    const delay=Math.min(450,j*85)
    light(cells[i],620,delay)
    if(job===1)fly(i,origin,4,delay)
    else vTravel(origin,cells[i],job===2?'×2':'+2×',520,delay)
   })
   if(!touched.length)announce('Se guarda el lingote · sin vecinos para combinar')
   await wait(touched.length?880:360);return
  }
  const added=[]
  cells.forEach((cell,i)=>{
   const amount=value(f,i),delta=amount-value(prev,i)
   if(delta<=0)return
   const delay=Math.min(420,added.length*90)
   added.push(i);light(cell,850,delay)
   vPop(cell,'+'+delta+'×',delay)
   note(350+added.length*45,.28,.032,'triangle',delay/1000)
  })
  if(f.boards.length>prev.boards.length){
   const newBoard=mx.querySelector('section:last-child')
   if(newBoard&&!calm())newBoard.animate([{opacity:0,transform:'perspective(500px) rotateY(-88deg)'},{opacity:1,transform:'none'}],{duration:880,easing:'ease-out'})
   announce('Una nueva bóveda entra en juego')
   cue('bonus');await wait(730)
  }
  if(origin){
   await wait(460)
   for(const [j,i] of (added.length?added:[src]).entries())fly(i,home(),k===1?4:2,Math.min(300,j*52))
   await wait(420);light(home())
   announce('Nuevo depósito · recuperas los tres intentos')
  }else announce(s.left?'Sin depósito · queda'+(s.left===1?' un intento':'n '+s.left+' intentos'):'Fin de los intentos')
  if(!s.left){
   const all=Array.from(cells).map((_,i)=>i).filter(i=>value(f,i))
   announce('Cobras todos los '+(k===1?'lingotes':'depósitos'))
   all.forEach((i,j)=>{const t=j*1000/all.length;light(cells[i],430,t);fly(i,document.querySelector('#rwBonusHud [data-key="Premio de ronda"] strong')||$('paid')||home(),k===1?4:2,t)})
   await wait(1000)
  }
  vBar(s,f);return
 }
 const sources=prev.boards[0]
 if([0,2,7,11,15,17,18].includes(k)&&end){
  const targets={0:[1,4],2:[0,1,2],7:[1],11:[f.choice],15:[f.choice?4:1],17:[1,3,4],18:[2,3,4]}[k]
  let j=0
  sources.forEach((v,i)=>{
   if(!targets.includes(v))return
   const dest=bar.querySelector('[data-token="'+v+'"]')||(k===18?bar.querySelectorAll('.vTrackRoad i')[v===2?1:0]:null)||bar
   fly(i,dest,v,j*32);light(cells[i],430,j*32);j++
  })
  if(j)await wait(490+32*j)
 }
 if(k===6&&!end){
  const magic=f.title.startsWith('Truco')
  if(magic){
   const idx=f.rail.length-1
   if(!idx)bar.innerHTML='<div class="vMagic"><b>?</b><b>?</b><b>?</b></div>'
   const card=bar.querySelectorAll('b')[idx]
   card.textContent=f.rail[idx];card.classList.add('turned');note(410+idx*130,.27,.04)
   announce('Carta '+(idx+1)+' de 3 · sumas '+vSum(f.rail.map(x=>parseInt(x)))+'×')
  }else{
   bar.innerHTML='<div class="vAcrobat">'+vIcon(g,8)+'</div><strong>'+f.rail[1]+'</strong>'
   note(320,.5,.04,'sine',0,960)
  }
  await wait(750);return
 }
 if(k===9){
  const {exit,added,merges}=s.delivery,items=bar.querySelectorAll('.vConveyor>div')
  const out=items[f.choice?4:0]
  announce((f.choice?'Sale por la derecha':'Sale por la izquierda')+' · '+(exit?'Cobras '+money(exit*unit):'Ese espacio estaba vacío'))
  if(exit){vTravel(out,document.querySelector('#rwBonusHud [data-key="Premio de ronda"] strong')||$('paid'),exit+'×');note(510,.36,.035,'sine',0,950)}
  const moved=s.delivery.before.slice()
  if(f.choice){moved.pop();moved.unshift(added)}else{moved.shift();moved.push(added)}
  const row=out.parentElement
  const direction=f.choice?1:-1
  const template=document.createElement('template')
  template.innerHTML=vCandyRow([added])
  const incoming=template.content.firstElementChild.firstElementChild
  const entrySlot=f.choice?-1:5
  incoming.style.setProperty('--slot',entrySlot)
  if(f.choice)row.prepend(incoming)
  else row.append(incoming)
  const pieces=Array.from(row.children)
  {
   // El desplazamiento indica qué extremo se cobra. Debe verse también en modo de movimiento reducido.
   const timing={duration:calm()?450:1250,easing:'linear',fill:'forwards'}
   row.classList.add('vCandyRolling')
   const animations=pieces.map(piece=>piece.animate([
    {transform:'translateX(0)'},
    {transform:'translateX('+direction*100+'%)'}
   ],timing))
   const stripe=calm()?null:row.animate([
    {backgroundPosition:'0 100%, 0 0'},
    {backgroundPosition:direction*row.clientWidth/5+'px 100%, 0 0'}
   ],timing)
   await Promise.allSettled([...animations,...(stripe?[stripe]:[])].map(animation=>animation.finished))
   out.remove()
   pieces.forEach(piece=>piece.style.setProperty('--slot',Number(piece.style.getPropertyValue('--slot'))+direction))
   animations.forEach(animation=>animation.cancel())
   stripe?.cancel()
   row.classList.remove('vCandyRolling')
  }
  announce('Entra un dulce de '+added+'× por '+(f.choice?'la izquierda':'la derecha'))
  vPop(incoming,'+'+added+'×')
  await wait(650)
  for(const {at,value} of merges){
   const from=at+(f.choice?-1:1)
   const now=bar.querySelectorAll('.vConveyor>div')
   announce(value+'× + '+value+'× = '+(value*2)+'×')
   if(!calm()){
    const dx=now[at].getBoundingClientRect().left-now[from].getBoundingClientRect().left
    const piece=now[from].querySelector('.vIcon')
    if(piece)await piece.animate([{transform:'none'},{transform:'translateX('+dx+'px) scale(.7)',opacity:0}],{duration:560,easing:'ease-in',fill:'forwards'}).finished
   }
   moved[at]=value*2;moved[from]=0
   template.innerHTML=vCandyRow(moved,[at])
   const updated=template.content.firstElementChild.children
   now[from].replaceWith(updated[from].cloneNode(true))
   now[at].replaceWith(updated[at].cloneNode(true))
   light(row.children[at],540)
   await wait(480)
  }
 }
 if(k===13&&!end){
  const lane=f.hot[0]%5
  const left=cells[lane+5],right=cells[lane+10]
  vPop(left,f.rail[0]);vPop(right,f.rail[1])
  f.hot.forEach(i=>light(cells[i]));await wait(800)
 }
 if(k===14||k===19||k===11||k===2||k===5){
  let n=0
  cells.forEach((cell,i)=>{
   if(k===5?!f.tags[i]:f.boards[0][i]!==6||sources[i]===6)return
   const delay=Math.min(510,n++*65)
   light(cell,580,delay)
   if(!calm())cell.animate([{transform:'rotateY(95deg) scale(.55)'},{transform:'rotateY(0) scale(1)'}],{delay,duration:490,fill:'backwards'})
  })
  if(n)await wait(620)
 }
 if(k===12&&f.title.startsWith('Reacción'))f.hot.forEach(i=>light(cells[i]))
 if(k!==6||f.title==='Carpa cerrada'){
  const before=Array.from(bar.children,el=>el.textContent)
  vBar(end?s:(f.state||s),f)
  Array.from(bar.children).forEach((el,i)=>{
   if(before[i]!==el.textContent)light(el,620,i*60)
  })
 }
 if(k===18)await wait(990)
 if(k===0&&s.n>=24){cue('win');light(bar);await wait(630)}
 if(k===4||k===15||k===19)light(bar)
 if(!end&&!f.route)await wait(470)
}


// La presentación es una demostración visual. No consume azar ni añade premios.
function vOpening(o,k){
 const stage=document.createElement('div')
 stage.className='vExample';stage.setAttribute('aria-hidden','true')
 o.classList.add('vOpening')
 o.querySelector('em').before(stage)
 const tap=o.querySelector('.tap')
 tap.textContent='Entrar al bono'
 o.querySelector('small').textContent+=(k===1||k===10?' · 3 intentos':' · '+VERT[k][3]+' giros gratis')
 const add=(icon,x,y,size=21,txt='')=>{
  const el=document.createElement('div');el.className='vPiece'
  el.style.cssText='left:'+x+'%;top:'+y+'%;width:'+size+'%'
  el.innerHTML=(icon>=0?vIcon(k+57,icon):'')+(txt?'<b>'+txt+'</b>':'')
  stage.append(el);return el
 }
 const anim=(el,frames,delay=0,duration=1100)=>{
  if(calm()){Object.assign(el.style,frames.at(-1));return}
  el.animate(frames,{duration,delay,easing:'cubic-bezier(.25,.75,.25,1)',fill:'both'})
 }
 const move=(el,x,y,delay=350,ms=950)=>anim(el,[{left:el.style.left,top:el.style.top},{left:x+'%',top:y+'%'}],delay,ms)
 const show=(el,t)=>anim(el,[{opacity:0,scale:'.15'},{opacity:1,scale:'1.23',offset:.68},{opacity:1,scale:'1'}],t,550)
 const hit=(el,t)=>anim(el,[{filter:'brightness(1)'},{filter:'brightness(2.1)',scale:'1.2'},{filter:'brightness(1)'}],t,570)
 const vanish=(el,t)=>anim(el,[{opacity:1},{opacity:0,scale:'.2'}],t,320)
 const collect=(symbols,result,label)=>{
  symbols.forEach((id,j)=>{const el=add(id,15+j*70/(symbols.length-1),49,18);move(el,50,52,650+j*125,700);vanish(el,1350+j*125)})
  show(add(result,50,49,27,label),1660)
 }
 switch(k){
  case 0:{const boss=add(8,76,50,30);[1,4].forEach((v,j)=>{const a=add(v,17,30+j*40,17);move(a,72,51,300+j*920,680);vanish(a,980+j*920);hit(boss,980+j*920)});break}
  case 1:{const dynamite=add(2,50,50,19);hit(dynamite,520);vanish(dynamite,1120)
   for(const x of [23,77]){vanish(add(4,x,50,22,'2×'),1160);show(add(4,x,50,22,'4×'),1380)}break}
  case 2:collect([0,1,2],8,'3 poderes');break
  case 3:collect([3,3],6,'2×');break
  case 4:{const boat=add(0,16,60);add(8,84,46,26);move(boat,65,49,480,1900);show(add(-1,51,29,15,'+3×'),2150);break}
  case 5:for(let j=0;j<4;j++){const x=16+23*j;vanish(add(0,x,50,18),500+330*j);show(add(1,x,50,18),730+330*j)}break
  case 6:{const ticket=add(5,50,50,24);vanish(ticket,740);[1,2,3].forEach((v,j)=>show(add(-1,27+23*j,50,16,v+'×'),850+j*510));break}
  case 7:{const hammer=add(1,50,24,20);move(hammer,50,62,450,400);vanish(hammer,850);for(const x of [41,59])for(const y of [29,71])show(add(6,x,y,16),970);break}
  case 8:{const prism=add(3,20,28,19);move(prism,80,72,510,1260);vanish(prism,1750);show(add(6,80,67,21),1840);break}
  case 9:collect([0,0],1,'2×');break
  case 10:{const sack=add(2,18,47,19),door=add(0,61,47,26);move(sack,60,47,370,860);vanish(sack,1200);vanish(door,1340);[1,2,3].forEach((v,i)=>show(add(2,30+20*i,50,16),1570+i*180));break}
  case 11:for(let j=0;j<4;j++)show(add(j,17+j*22,50,20,['×2','WILD','Oro','Aire'][j]),280+j*520);break
  case 12:for(let j=0;j<4;j++){const x=20+20*j;vanish(add(1,x,55,17),900+j*80);const a=add(j+2,x,-25,17);move(a,x,55,1250+j*100,660)}break
  case 13:{const a=add(0,22,50,24),b=add(1,78,50,24);move(a,41,50);move(b,59,50);vanish(a,1300);vanish(b,1300);show(add(6,50,50,28),1540);break}
  case 14:for(const [x,y,t] of [[50,50,0],[32,50,550],[68,50,550],[50,18,1120],[50,82,1120],[14,50,1640],[86,50,1640]])show(add(6,x,y,14),t);break
  case 15:for(let j=0;j<3;j++)show(add([1,4,8][j],23+j*27,50,22,['I','II','III'][j]),j*670);break
  case 16:{const ball=add(2,50,15,12);anim(ball,[{left:'50%',top:'15%'},{left:'40%',top:'34%'},{left:'53%',top:'48%'},{left:'67%',top:'60%'},{left:'80%',top:'78%'}],240,1560);show(add(-1,79,39,16,'×2'),1810);break}
  case 17:collect([1,3,4],0,'Poción');break
  case 18:{const rival=add(8,35,27,17),car=add(0,15,70,19);move(rival,68,27,260,2450);move(car,84,70,980,1320);show(add(-1,83,34,17,'+3×'),2220);break}
  case 19:for(let i=0;i<3;i++)show(add(6,20+30*i,72-22*i,17,i===2?'×2':''),i*680);break
 }
}

