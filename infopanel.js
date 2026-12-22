// RasWin · Ventana "Reglas y pagos" en dos columnas.
// Izquierda: cómo se juega y datos. Derecha: símbolos especiales (WILD / SCATTER con su imagen) y tabla de pagos
// de mayor a menor con el mismo arte que se ve en el tablero. Queda por encima del tablero, sin mover nada de la pantalla.
const PAY_NAMES={
 22:{0:'tigre',1:'huella dorada',3:'llama',4:'topacio',5:'bambú',6:'farol rojo',7:'moneda del dragón'},
 23:{0:'robot',1:'rayo',2:'batería',3:'engranaje',5:'llave inglesa',6:'chip',7:'estrella'},
 27:{0:'bola disco',1:'audífonos',3:'micrófono',4:'nota musical',5:'lentes',6:'corazón',7:'estrella'},
 8:{1:'diamante de neón',2:'barra triple',3:'herradura',4:'trébol',5:'corona de neón'},
 20:{0:'obsidiana',1:'pluma de fénix',2:'rubí de lava',3:'amatista'},
 25:{0:'velero',2:'farol de barco',3:'faro',6:'ola gigante'},
 29:{0:'gata Bastet',1:'ovillo dorado',2:'collar de turquesa',3:'sistro',4:'gata egipcia',5:'moneda de Horus'},
 31:{0:'corona de hielo',1:'cetro de cristal',2:'trono de hielo',3:'copo de zafiro',4:'espejo de escarcha',5:'búho blanco',6:'reina de las nieves',7:'gema celeste'},
 35:{0:'cartel de se busca',1:'bota con espuela',2:'diligencia',3:'revólveres',4:'forajida',5:'caja fuerte'},
 36:{0:'tambor rojo',1:'petardos',2:'gato de la suerte',3:'mandarinas',4:'lingote de oro',5:'león de danza'}
}
function infoSym(v){
 if(g>=57)return vIcon(g,v)
 if(g>=37)return v>=0&&v<=7?hSymbol(g-37,v):''
 try{return String((g>=29?mGlyph:glyph)(v))}catch(e){return ''}
}
function infoName(v,fb){const n=PAY_NAMES[g]?.[v]||fb||'Símbolo '+(v+1);return n.charAt(0).toUpperCase()+n.slice(1)}
function infoSpecials(){
 if(g>=37){
  const specials={scat:[7,infoSym(7)]}
  if(g!==46&&g!==47)specials.wild=[6,infoSym(6)]
  return specials
 }
 const found={}
 for(let v=-2;v<=12;v++){const h=infoSym(v);if(!h)continue
  if(!found.wild&&(/aria-label="WILD"|alt="WILD"|wildArt/.test(h)))found.wild=[v,h]
  if(!found.scat&&/aria-label="SCATTER"/.test(h))found.scat=[v,h]}
 const sc=typeof scInfo==='function'&&scInfo(g)
 if(sc){const h=infoSym(sc[0]);if(h)found.scat=[sc[0],h]}
 if(typeof WB_ART!=='undefined'&&WB_ART[g]&&!found.wild)found.wild=[-1,'<img class=artSym src="'+WB_ART[g]+'" alt="WILD">']
 return found
}
function infoPayRows(skip){
 const fmt=v=>v.toLocaleString('es-CL',{maximumFractionDigits:v<1?3:2})
 if(g>=29&&g<=36&&typeof goldTable==='function'){
  const {levels,rows}=goldTable(g),top=Math.max(...rows.map(r=>Math.max(...r.values)),.01)
  return {head:levels,html:rows.filter(r=>!skip.has(r.symbol)).map((r,i)=>{const mx=Math.max(...r.values)
   return '<div class="pr'+(i===0?' top':'')+'"><span class=pi>'+infoSym(r.symbol)+'</span><div class=pn><b>'+infoName(r.symbol,PAYT[g]?.find(x=>x[0]===r.symbol)?.[1])+'</b><span class=bar><u style="width:'+Math.max(5,Math.round(mx/top*100))+'%"></u></span><small>'+r.values.map(v=>'×'+fmt(v)).join(' · ')+'</small></div><em>×'+fmt(mx)+'</em></div>'}).join('')}
 }
 const t=typeof PAYT!=='undefined'&&PAYT[g];if(!t)return null
 const rows=t.filter(x=>!skip.has(x[0])&&x[3]>0),top=Math.max(...rows.map(x=>x[3]),.01)
 if(rows.length<2)return null
 return {head:'pago típico de un grupo',html:rows.map((x,i)=>'<div class="pr'+(i===0?' top':'')+'"><span class=pi>'+infoSym(x[0])+'</span><div class=pn><b>'+infoName(x[0],x[1])+'</b><span class=bar><u style="width:'+Math.max(5,Math.round(x[3]/top*100))+'%"></u></span></div><em>×'+fmt(x[3])+'</em></div>').join('')}
}
showInfo=function(){
 const s=$('stage');if(s.querySelector('.info'))return
 const d=INFO[g]||{},st=STAT[g]||{},[,,,label,bonus]=games[g]
 const row=(a,b)=>b?'<div><b>'+a+'</b><span>'+b+'</span></div>':''
 const sp=infoSpecials(),skip=new Set([sp.wild?.[0],sp.scat?.[0]].filter(v=>v!==undefined))
 const pay=infoPayRows(skip)
 const card=(h,t,txt)=>'<div class=spc><span class=pi>'+h+'</span><div><b>'+t+'</b><p>'+txt+'</p></div></div>'
 const p=document.createElement('div');p.className='info info2';p.setAttribute('role','dialog')
 p.innerHTML='<header><div><h3>'+(names[g]||label)+'</h3><small>'+label+' · '+bonus+'</small></div><button class=infoX aria-label="Cerrar información">✕</button></header>'
  +'<div class=infoCols><section class=infoText>'
  +'<h4>Cómo se gana</h4><p>'+(d.win||'')+'</p>'
  +'<h4>Cómo se activa el bono</h4><p>'+(d.trig||'')+'</p>'
  +'<h4>Qué pasa en el bono</h4><p>'+(d.bonus||'')+'</p>'
  +(d.tip?'<h4>Detalle</h4><p>'+d.tip+'</p>':'')
  +'<h4>Datos del juego</h4><div class=stats>'
  +row('Retorno estimado',st.rtp?st.rtp+' %':'')
  +row('Bono natural',st.one?'1 de cada ~'+st.one+' giros':'')
  +row('Giros con premio',st.hit?'~'+st.hit+' %':'')
  +row('Multiplicador de bono',(typeof BM!=='undefined'&&g in BM?BM[g]:st.bm)>1?(typeof BM_BOOST!=='undefined'&&BM_BOOST.has(g)?'se sortea al final del bono: normalmente ×'+ +(BM[g]*.765).toFixed(1)+', a veces ×'+ +(BM[g]*1.5).toFixed(1)+' o ×'+ +(BM[g]*3).toFixed(1)+' y muy rara vez ×'+ +(BM[g]*8).toFixed(1):'×'+(g in BM?BM[g]:st.bm)+' sobre lo ganado en el bono'):'')
  +row('Scatter extra',typeof SC_FACTOR!=='undefined'&&SC_FACTOR[g]?'+2 giros gratis por cada SCATTER sobre el mínimo':'')
  +row('Multiplicador legendario',typeof RARE_GAMES!=='undefined'&&RARE_GAMES.has(g)?'muy rara vez el bono termina ×100, ×500 o ×1000':'')
  +row('Mayor premio simulado',st.max?'hasta '+st.max+'× tu apuesta':'')
  +row('Comprar bono',BUY[g]?BUY[g]+'× tu apuesta':'')
  +row('Tope de ganancia',typeof MAX_WIN!=='undefined'?'MAX WIN de '+MAX_WIN.toLocaleString('es-CL')+'× tu apuesta':'')
  +'</div><p class=fine>Los pagos se expresan en múltiplos de la apuesta total. Las estadísticas son referencias de simulación, no garantías. Es dinero ficticio.</p>'
  +'</section><aside class=infoPay>'
  +(sp.wild||sp.scat?'<h4>Símbolos especiales</h4>'
   +(sp.wild?card(sp.wild[1],'WILD','Reemplaza a cualquier símbolo para completar premios, salvo al SCATTER.'):'')
   +(sp.scat?card(sp.scat[1],'SCATTER',d.trig||'Activa el bono.'):''):'')
  +(pay?'<h4>Pagos <small>de mayor a menor · '+pay.head+'</small></h4><div class=prs>'+pay.html+'</div>':'')
  +(!pay?'<h4>Símbolos <small>'+(g>=37?'todos pagan igual':'del tablero')+'</small></h4><div class=pgrid>'+(g>=37?[0,1,2,3,4,5]:(PAYT[g]||[]).map(x=>x[0])).filter(v=>!skip.has(v)).map(v=>'<span class=pi>'+infoSym(v)+'</span>').join('')+'</div><p class=fine>'+(d.win||'').split('. ')[0]+'.</p>':'')
  +'</aside></div>'
 const opener=document.activeElement
 p.setAttribute('aria-label','Reglas y pagos de '+names[g])
 s.append(p)
 const close=p.querySelector('.infoX')
 close.onclick=()=>{p.remove();if(opener?.isConnected)opener.focus()}
 close.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();close.click()}}
 close.focus({preventScroll:true})
}
