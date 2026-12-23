
function hPaint(k,f){
 const matrix=$('matrix'),cols=k===10?7:k===9?6:5
 const card=(v,i)=>'<div class="cell '+(f.lit.includes(i)?'lit ':'')+(v<0?'hEmpty ':'')+(f.motion==='score'?'':f.motion)+'" style="--delay:'+((i%cols)*32)+'ms">'+(v<0?'':hSymbol(k,v))+(f.tags[i]?'<strong class="hValue">'+f.tags[i]+'</strong>':'')+'</div>'
 if(f.boards&&f.boards.length>1){
  matrix.innerHTML='<div class="hFleet">'+f.boards.map((a,n)=>'<section><b>ÓRBITA '+(n+1)+'</b>'+a.map((v,i)=>card(v,n*20+i)).join('')+'</section>').join('')+'</div>'
 }else{
  matrix.innerHTML='<div class="hDeck" style="--cols:'+cols+'">'+(f.boards?.[0]||f.a).map(card).join('')+'</div>'
 }
 const cells=matrix.querySelectorAll('.cell')
 if(f.lit.length||f.pay)hReveal(k,cells,f.lit,1,f.pay)
}
function hPlayChoice(k,t){return hPick[k]&&(k!==9||t===0)}
function hRemain(k,s){return s.left+(k===16||k===17?' vida':' giro')+(s.left===1?'':'s')}
function hBonusMetrics(k,s,f){
 const m={[k===16||k===17?'Intentos':'Giros restantes']:String(s.left)},num=o=>Object.keys(o).length,add=(key,v)=>m[key]=String(v);
 switch(k){
 case 0:add('Amplificador',s.sum);add('Nivel',s.level+'/5');break;
 case 1:add('Nivel del alud',s.level+'/4');break;
 case 2:add('Plumas fijas',num(s.locks));break;
 case 3:add('Escudos',s.keep.length+'/3');add('Combustible',s.sum+'/6');break;
 case 4:add('Cofres',s.sum);break;
 case 5:add('Cristales',s.sum+'/3');add('Galerías',s.level+'/3');break;
 case 6:add('Prensa lunar',s.level+'×');break;
 case 7:s.bank.forEach((v,i)=>add('Col. '+(i+1),v+'×'));break;
 case 8:add('Duelo',f?.msg||'Por lanzar');break;
 case 9:add('Modo',s.mode?'Tormenta':'Laguna');if(f?.msg.startsWith('Bandada'))add('Cadena',f.msg.split(' · ')[0]);break;
 case 10:add('Amplificadores',num(s.beats));add('Potencia total',Object.values(s.beats).reduce((a,b)=>a+b,0)+'×');break;
 case 11:add('Conchas fijas',s.keep.length);add('Resaca',s.level+'×');break;
 case 12:add('Miel',s.sum);add('Nido',Math.min(3,1+Math.floor(s.sum/6))+'×'+Math.min(3,1+Math.floor(s.sum/6)));break;
 case 13:add('Hielo',s.sum);add('Tamaño',s.level+'/4');break;
 case 14:add('Cadena',s.sum+'/3');break;
 case 15:add('Rejas abiertas',s.keep.length+'/5');break;
 case 16:case 17:add('Piezas fijadas',num(s.tokens)+'/20');add('Reserva',Object.values(s.tokens).reduce((a,b)=>a+b,0)+'×');break;
 case 18:add('Órbitas',s.worlds.length+'/4');add('Planetas',s.sum+'/5');break;
 case 19:add('Cristales de ruta',s.sum);add('Altitud',s.level+'×');break;
 }return m
}
async function horizonRun(demo,buy){
 const k=g-37,base=hBase(k)
 if(demo||buy){const pool=hList(base.length);for(let i=0;i<3;i++)base[pool.splice(rnd(pool.length),1)[0]]=7}
 const ids=hList(base.length).filter(i=>base[i]===7),baseResult=hBaseScore(k,base)
 let total=baseResult.pay
 cue('spin');hPaint(k,{a:base,lit:[],tags:{},motion:['rain','wave','flip','orbit','pop'][k%5]});await wait(850);await highlight(baseResult)
 if(ids.length>=3){
  hPaint(k,{a:base,lit:ids,tags:{},motion:'score'});await splash(horizons[k][1],practice?'PRÁCTICA':'BONO')
  const s=hStart(k);if(k===16||k===17)rwHoldSet({},k===16?20:10,s.left);rwBonusReplace(hBonusMetrics(k,s),'Bono preparado');rwBonusMoment('Cómo funciona',INFO[g]?.bonus||horizons[k][1],0,'effect')
  if(k!==16&&k!==17){const ex=Math.max(0,ids.length-3)*SC_EXTRA;if(ex){s.left+=ex;announce('¡'+ids.length+' SCATTER! +'+ex+' giros gratis');await splash('+'+ex+' giros','SCATTER EXTRA')}}
  announce(horizons[k][1]+' · '+hRemain(k,s))
  if(k===16||k===17)triesShow(s.left)
  while(s.left){
   rwBonusMoment('Siguiente giro',hRemain(k,s),0,'spin');window.__spinTotal=s.t+s.left;await manualSpin(s.t+1)
   const before=total,a=hInput(k,s)
   const tags=k===10?s.beats:k===16||k===17?s.tokens:k===18?s.worlds[0]:{}
   const paths=k===4||k===19?[...hPaths[4],...hPaths[5]]:k===14?[0,6,12,18,15,11,7,3]:[]
   const hold=k===16||k===17,last=s.left===1,priorTokens=hold?{...s.tokens}:{},priorLife=s.left,capacity=k===16?20:Math.min(20,10+5*Math.floor(Object.keys(s.tokens).length/4)),spin=hold?hList(k===16?20:Math.min(20,10+5*Math.floor(Object.keys(s.tokens).length/4))).filter(i=>!s.tokens[i]):[]
   // Elecciones a ciegas: el jugador elige ANTES de ver el tablero del giro, así la decisión es de verdad (suerte, no habilidad)
   const blind=[1,3,4,6,13,14,19].includes(k)&&hPlayChoice(k,s.t)
   let pick0=0;if(blind){announce('Elige antes de ver el giro · '+hAsk[k]);pick0=await choose(hAsk[k],hPick[k])}
   if(k!==18||!s.t)hPaint(k,{a,lit:paths,motion:hold?'':['rain','wave','flip','orbit','pop'][k%5],tags:Object.fromEntries(Object.entries(tags).map(([i,v])=>[i,'×'+v]))})
   announce(horizons[k][1]+' · '+hRemain(k,s));await wait(760)
   const pick=blind?pick0:hPlayChoice(k,s.t)?await choose(hAsk[k],hPick[k]):0
   const scenes=hStep(k,a,s,pick)
   for(const [fi,f] of scenes.entries()){
    if(hold&&fi===0){hPaint(k,{...f,lit:[],motion:''});await rwHoldAnimate(spin,last,priorTokens,f.state.tokens,capacity,priorLife,SC_FACTOR[g]||1);if(f.lit.length)hPaint(k,{...f,motion:''})}
    else hPaint(k,f)
    if(hold)rwHoldSet(f.state.tokens,capacity,f.state.left,f.state.left?'guardado':'cobrado',rwHoldValue(f.state.tokens)-rwHoldValue(priorTokens),SC_FACTOR[g]||1);announce(f.msg+(f.pay?' · +'+f.pay+'×':''));rwBonusReplace(hBonusMetrics(k,f.state||s,f),'Giro '+s.t+' · etapa '+(fi+1));rwBonusMoment(f.msg,f.lit.length?f.lit.length+' casillas implicadas':'',0,/sin |retirada/i.test(f.msg)?'none':f.motion==='rain'?'spin':'effect')
    if(f.pay){
     f.pay*=SC_FACTOR[g]||1;total+=f.pay;counter(total);rwBonusMoment(f.msg,'Premio de esta etapa',f.pay,'pay');rwBonusStamp(f.msg,f.pay,'pay')
     if(typeof document!=='undefined'){
      const label=document.createElement('strong');label.className='hGain';label.textContent='+'+money(Math.floor(f.pay*unit))
      $('matrix').append(label);cue('win',Math.min(7,s.t));sparks(9)
     }
    }
    if(!f.pay&&f.lit.length&&f.motion!=='score')rwBonusStamp(f.msg,0,'effect');await wait(f.pay?1250:f.motion==='rain'?750:920)
    if(f.pay&&typeof document!=='undefined')$('matrix').querySelector('.hGain')?.remove()
   }
   const gain=total-before
   if(k===16||k===17)triesShow(s.left)
   if(hold){const delta=rwHoldValue(s.tokens)-rwHoldValue(priorTokens);rwHoldSet(s.tokens,capacity,s.left,s.left?'guardado':'cobrado',delta,SC_FACTOR[g]||1);rwBonusReplace(hBonusMetrics(k,s,scenes.at(-1)),'Intento '+s.t);rwBonusMoment(s.left?(delta>0?'Depósito guardado':'Sin nuevo depósito'):'Cierre del bono',scenes.at(-1).msg,s.left?0:gain,s.left?(delta>0?'collect':'none'):'end')}else{rwBonusReplace({...hBonusMetrics(k,s,scenes.at(-1)),'Último giro':money(Math.floor(gain*unit))},'Giro '+s.t+' · '+hRemain(k,s));rwBonusMoment(gain?'Giro liquidado':'Giro sin premio',scenes.at(-1).msg,gain,gain?'pay':'none')}await wait(hold?300:600);
   announce(([16,17].includes(k)&&s.left?scenes.at(-1).msg:(gain?'+'+gain+'×':'Sin premio')+' · '+hRemain(k,s)))
   if(!s.left){rwBonusMoment('Bono terminado','Premio total de la ronda',total,'end');await wait(1050)}
  }
 }
 triesHide()
 total=await maxCap(await rareAdj(total))
 announce(total?'Total '+(+total.toFixed(2))+'×':'Ronda sin premio');counter(total)
 if(total)await splash(horizons[k][0],practice?'SIMULACIÓN':'PREMIO',Math.floor(total*unit))
 fxBonusReset()
 if(demo){$('msg').textContent='Práctica terminada · saldo sin cambios';lock(false)}else finish(total*unit,'Fin de ronda')
 practice=false
}
const hAsk={1:'¿Desde dónde cae el alud?',3:'Elige una defensa · con 6 de combustible abre otro sector',4:'Busca brújulas en V (norte) o Λ (sur)',6:'¿Qué mitad quieres duplicar?',8:'¿Quién gana el duelo de dados?',9:'Laguna · 6 giros o Tormenta · 4 con multiplicador',13:'Elige la columna con hielo o diamantes',14:'Elige el corte que cruce más espadas',19:'Busca cristales en V (alto) o Λ (bajo)'}

