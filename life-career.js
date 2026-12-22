/* Vida 2.0 · encargos de planificación y colección. No requieren jugar al azar. */
let rwJobId=null,rwSelection=[],rwJobNote='';
const rwJobLedger=()=>state.rwCareer&&typeof state.rwCareer==='object'?state.rwCareer:{};
const rwIsLocal=()=>!VIDA.online&&VIDA.uid==='local'&&rwStorageKey===RW_LOCAL_KEY&&rwSyncMode!=='connecting'&&rwSyncMode!=='loading';
function rwGoals(p){
 const {unique,categories,goals}=RWLife.collection(p.items,TIENDA);
 return '<section class="rwGoals"><div class="rwSectionHead"><div><h3>Mi colección</h3><p>'+unique+' de '+Object.keys(TIENDA).length+' modelos · '+categories+' de '+TIENDA_CATS.length+' categorías</p></div><button class="rwQuiet" data-rw-career>Encargos de Vida</button></div><div class="rwGoalGrid">'+goals.map(x=>'<div class="rwGoal"><b>'+vEsc(x.title)+'</b><small>'+Math.min(x.now,x.target)+' / '+x.target+(x.now>=x.target?' · Completado':'')+'</small><progress value="'+Math.min(x.now,x.target)+'" max="'+x.target+'"></progress></div>').join('')+'</div></section>';
}
function rwCareer(id=null,keep=false){
 rwJobId=id;
 const active=RWLife.getJob(id),done=RWLife.completed(rwJobLedger()),localMode=rwIsLocal(),earned=done.reduce((n,j)=>n+j.reward,0);
 const info=localMode?'Resuelve encargos sin costo y recibe CLP ficticios una sola vez por cada proyecto.':'Modo práctica: las recompensas de oficios en cuentas online están pendientes de validación del servidor.';
 let body='<section class="rwCareerHead"><div><span>PROYECTOS DE VIDA</span><h2>Oficios y encargos</h2><p>'+info+'</p></div><div class="rwCareerStat"><b>'+done.length+' / '+RWLife.jobs.length+'</b><small>Completados en este perfil local</small><strong>'+money(earned)+'</strong><small>Recompensas obtenidas</small></div></section>';
 if(active){
  if(!keep){rwSelection=active.choices.map(()=>-1);rwJobNote=''}
  const result=RWLife.evaluate(id,rwSelection);
  body+='<button class="rwQuiet" data-rw-back>← Todos los encargos</button><section class="rwProject"><h3>'+vEsc(active.title)+'</h3><p>'+vEsc(active.desc)+'</p><div class="rwProjectStats"><div><small>Presupuesto</small><b>'+active.budget.toLocaleString('es-CL')+' pts</b></div><div><small>Calidad objetivo</small><b>'+active.quality+' pts</b></div><div><small>Pago local</small><b>'+money(active.reward)+'</b></div></div>';
  body+=active.choices.map(([title,opts],i)=>'<fieldset class="rwOptions"><legend>'+vEsc(title)+'</legend>'+opts.map(([label,cost,q],n)=>'<label class="rwOption"><input type="radio" name="rw-opt-'+i+'" value="'+n+'" '+(rwSelection[i]===n?'checked':'')+'><span><b>'+vEsc(label)+'</b><small>'+cost+' costo · '+q+' calidad</small></span></label>').join('')+'</fieldset>').join('');
  body+='<div class="rwResult" role="status">'+(result?'Costo: '+result.cost+' / '+active.budget+' · Calidad: '+result.quality+' / '+active.quality:'Selecciona una opción de cada categoría.')+(rwJobNote?'<p>'+vEsc(rwJobNote)+'</p>':'')+'</div><button class="vYes" data-rw-submit '+(!result?'disabled':'')+'>'+(localMode&&!rwJobLedger()[id]?'Entregar proyecto':'Comprobar proyecto')+'</button></section>';
 }else{
  body+='<div class="rwJobGrid">'+RWLife.jobs.map(j=>'<article class="rwJob"><small>'+ (rwJobLedger()[j.id]===true?'Completado':'Proyecto disponible')+'</small><h3>'+vEsc(j.title)+'</h3><p>'+vEsc(j.desc)+'</p><strong>'+money(j.reward)+'</strong><button class="rwQuiet" data-rw-job="'+j.id+'">'+(rwJobLedger()[j.id]===true?'Revisar':'Abrir proyecto')+'</button></article>').join('')+'</div>';
 }
 vOpen('Encargos',vTabs('')+body,keep);
 const host=$('body');
 host.querySelectorAll('[data-rw-job]').forEach(b=>b.onclick=()=>rwCareer(b.dataset.rwJob));
 host.querySelector('[data-rw-back]')?.addEventListener('click',()=>rwCareer());
 host.querySelectorAll('.rwOptions input').forEach((el)=>el.addEventListener('change',()=>{
  rwSelection[Number(el.name.split('-').pop())]=Number(el.value);rwJobNote='';
  const r=RWLife.evaluate(id,rwSelection),out=host.querySelector('.rwResult'),go=host.querySelector('[data-rw-submit]');
  out.textContent=r?'Costo: '+r.cost+' / '+active.budget+' · Calidad: '+r.quality+' / '+active.quality:'Selecciona una opción de cada categoría.';go.disabled=!r;
 }));
 host.querySelector('[data-rw-submit]')?.addEventListener('click',()=>{
  const r=RWLife.evaluate(id,rwSelection);
  if(!r?.ok){rwJobNote='Revisa el presupuesto y la calidad. Puedes intentarlo de nuevo sin costo.';rwCareer(id,true);return}
  const award=rwIsLocal()?RWLife.claim(id,rwSelection,rwJobLedger()):null;
  if(award){const before=state.rwCareer;state.rwCareer=award.ledger;try{change(award.reward,'Oficio · '+active.title)}catch(e){state.rwCareer=before;throw e}rwJobNote='Proyecto completado. Recibiste '+money(award.reward)+'.'}
  else rwJobNote='Proyecto correcto. '+(rwIsLocal()?'Ya recibiste su recompensa.':'Práctica completada sin modificar tu saldo online.');
  rwCareer(id,true);
 });
}
{const original=vLife;vLife=function(uid=VIDA.uid){
 original(uid);
 const p=vPlayers().find(x=>x.uid===uid)||vMe();
 const shelf=$('body').querySelector('.vHero');if(!shelf)return;
 shelf.insertAdjacentHTML('afterend',rwGoals(p));
 $('body').querySelector('[data-rw-career]')?.addEventListener('click',()=>rwCareer());
}}
document.querySelectorAll('[data-rw-open]').forEach(b=>b.addEventListener('click',()=>{
 switch(b.dataset.rwOpen){case 'vida':vLife();break;case 'shop':vShop();break;case 'career':rwCareer();break;case 'catalog':$('nav').scrollIntoView({block:'start'});break}
}));
