/* Operaciones de negocios. Online: práctica hasta activar el backend autoritativo. */
let rwBusinessSelection=[],rwBusinessNote='';
const rwBusinessLedger=()=>state.rwBusiness&&typeof state.rwBusiness==='object'?state.rwBusiness:{};
function rwBusinessView(business,id=null,keep=false){
 if(!RWBusiness.owns(business,state.items,TIENDA))return rwStudio('business');
 const item=TIENDA[business],ledger=rwBusinessLedger(),local=rwIsLocal(),stage=RWBusiness.stage(id);
 if(!keep){rwBusinessNote='';rwBusinessSelection=stage?stage.choices.map(()=>-1):[]}
 const done=RWBusiness.stages.filter(s=>RWBusiness.complete(ledger,business,s.id)).length;
 let html='<section class="rwBusinessHero"><div class="rwBusinessPhoto">'+vPic(item)+'</div><div><small>OPERACIONES DE VIDA</small><h2>'+vEsc(item.brand+' · '+item.name)+'</h2><p>'+(local?'Resuelve tres operaciones consecutivas. Cada etapa tiene una recompensa fija por modelo, una sola vez. Los puntos de presupuesto no son CLP.':'Modo práctica. Las operaciones todavía no modifican saldos online.')+'</p><b>Etapas completadas · '+done+' / '+RWBusiness.stages.length+'</b></div></section><button class="rwQuiet" data-rw-biz-back>← Mis negocios</button>';
 if(!stage){
  html+='<div class="rwBusinessGrid">'+RWBusiness.stages.map(s=>{const complete=RWBusiness.complete(ledger,business,s.id),open=!local||RWBusiness.available(ledger,business,s.id);return '<article><h3>'+vEsc(s.title)+'</h3><p>'+vEsc(s.desc)+'</p><strong>'+money(s.reward)+'</strong><button data-rw-biz-stage="'+s.id+'" '+(!open?'disabled':'')+'>'+(complete?'Revisar':open?'Abrir operación':'Completa la anterior')+'</button></article>'}).join('')+'</div>';
 }else{
  if(local&&!RWBusiness.available(ledger,business,id))return rwBusinessView(business);
  const result=RWBusiness.evaluate(id,rwBusinessSelection);
  html+='<button class="rwQuiet" data-rw-biz-all>← Todas las operaciones</button><section class="rwProject"><h3>'+vEsc(stage.title)+'</h3><p>'+vEsc(stage.desc)+'</p><div class="rwProjectStats"><div><small>Presupuesto</small><b>'+stage.budget+' pts</b></div><div><small>Calidad mínima</small><b>'+stage.quality+' pts</b></div><div><small>Pago local</small><b>'+money(stage.reward)+'</b></div></div>'+stage.choices.map(([title,opts],i)=>'<fieldset class="rwOptions"><legend>'+vEsc(title)+'</legend>'+opts.map(([label,cost,q],n)=>'<label class="rwOption"><input type="radio" name="rw-biz-'+i+'" value="'+n+'" '+(rwBusinessSelection[i]===n?'checked':'')+'><span><b>'+vEsc(label)+'</b><small>'+cost+' pts · calidad '+q+'</small></span></label>').join('')+'</fieldset>').join('')+'<div class="rwResult" role="status">'+(result?'Costo: '+result.cost+' / '+stage.budget+' · Calidad: '+result.quality+' / '+stage.quality:'Selecciona una alternativa de cada área.')+(rwBusinessNote?'<p>'+vEsc(rwBusinessNote)+'</p>':'')+'</div><button class="vYes" data-rw-biz-submit '+(!result?'disabled':'')+'>'+(local&&!RWBusiness.complete(ledger,business,id)?'Entregar operación':'Comprobar operación')+'</button></section>';
 }
 vOpen('Gestión de negocio',vTabs('studio')+'<section class="rwStudio">'+html+'</section>',keep);
 const host=$('body');
 host.querySelector('[data-rw-biz-back]').onclick=()=>rwStudio('business');
 host.querySelector('[data-rw-biz-all]')?.addEventListener('click',()=>rwBusinessView(business));
 host.querySelectorAll('[data-rw-biz-stage]').forEach(b=>b.onclick=()=>rwBusinessView(business,b.dataset.rwBizStage));
 host.querySelectorAll('.rwOptions input').forEach(el=>el.onchange=()=>{
  rwBusinessSelection[Number(el.name.split('-').pop())]=Number(el.value);rwBusinessNote='';
  const r=RWBusiness.evaluate(id,rwBusinessSelection),out=host.querySelector('.rwResult'),go=host.querySelector('[data-rw-biz-submit]');
  out.textContent=r?'Costo: '+r.cost+' / '+stage.budget+' · Calidad: '+r.quality+' / '+stage.quality:'Selecciona una alternativa de cada área.';go.disabled=!r;
 });
 host.querySelector('[data-rw-biz-submit]')?.addEventListener('click',()=>{
  const result=RWBusiness.evaluate(id,rwBusinessSelection);
  if(!result?.ok){rwBusinessNote='Revisa presupuesto y calidad; no pierdes saldo.';return rwBusinessView(business,id,true)}
  const award=rwIsLocal()?RWBusiness.claim({business,id,selection:rwBusinessSelection,items:state.items,ledger:rwBusinessLedger(),catalog:TIENDA}):null;
  if(award){state.rwBusiness=award.ledger;change(award.reward,'Oficio · '+item.brand+' · '+stage.title);rwBusinessNote='Operación completada. Recibiste '+money(award.reward)+'.'}
  else rwBusinessNote=rwIsLocal()?'Operación correcta; la recompensa ya fue registrada.':'Operación correcta en práctica, sin cambios en el saldo online.';
  rwBusinessView(business,id,true);
 });
}
