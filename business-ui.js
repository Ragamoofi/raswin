/* Negocios: simulador local de inversión y administración. */
let rwBizNotice='';
const rwBizNow=()=>Date.now()+(RW_PREVIEW?Math.max(0,Number(state.rwBizOffset)||0):0);
function rwBusinessView(){rwStudio('business')}
function rwStudioBusiness(){
 const local=rwIsLocal(),{ledger,rate}=RWBusiness.settle(state.rwEnterprise,rwBizNow(),state.items,TIENDA);
 const btn=(type,id,title,disabled=false)=>'<button data-rw-enterprise="'+type+'" data-id="'+(id||'')+'" '+(!local||disabled?'disabled':'')+'>'+title+'</button>';
 const metric=(label,n)=>'<div><small>'+label+'</small><strong>'+money(n)+'</strong></div>';
 const ids=[...new Set([...Object.keys(RWBusiness.models),...rwOwn(['negocios'])])];
 return '<section class="rwBiz"><div class="rwBizTop"><h2>Mis negocios</h2><p>Arrienda un local o habilita uno propio. Contrata personal y abre para recibir ingresos netos con el tiempo.</p><div class="rwBizMetrics">'+metric('Saldo disponible',state.cash)+metric('Ganancia neta por día',rate)+metric('Disponible para cobrar',Math.floor(ledger.pending))+'</div><div class="rwBizActions">'+btn('collect','','Cobrar ingresos',ledger.pending<1)+(RW_PREVIEW&&local?'<button data-rw-biz-sim>Simular 24 horas (beta)</button>':'')+'</div><p class="rwBizFine">Hasta 3 locales, '+money(RWBusiness.CAP)+' netos por día en total. Se acumulan hasta 48 horas fuera del juego. Los locales en pausa no generan ingresos ni gastos.</p>'+(!local?'<p>La administración con saldo real de la cuenta está desactivada mientras validamos el sistema en beta.</p>':'')+'<p role="status">'+vEsc(rwBizNotice)+'</p></div><h3>Mis locales · '+Object.keys(ledger.businesses).length+' / 3</h3><div class="rwBizGrid">'+(Object.entries(ledger.businesses).map(([id,b])=>{
 const m=RWBusiness.model(id,TIENDA),net=RWBusiness.activeRate(b,m);
 return '<article class="rwBizCard">'+rwPhoto(id)+'<div class="rwBizBody"><div class="rwBizTag">'+(b.active?'Abierto':'Cerrado temporalmente')+' · '+(b.mode==='rent'?'Arriendo':'Propio')+'</div><h3>'+rwItemLabel(id)+'</h3><p>Personal: '+b.staff+' / 3</p><dl><dt>Ventas diarias</dt><dd>'+money(b.staff*m.sales)+'</dd><dt>Insumos y sueldos</dt><dd>−'+money(b.staff*(m.supplies+m.wage))+'</dd><dt>Arriendo diario</dt><dd>−'+money(b.mode==='rent'?m.rent:0)+'</dd><dt>Ganancia neta actual</dt><dd>'+money(net)+'</dd></dl><div class="rwBizActions">'+btn('hire',id,'Contratar · '+money(m.hire),b.staff>=3||state.cash<m.hire)+btn(b.active?'pause':'start',id,b.active?'Pausar':'Abrir local',!b.staff)+btn('close',id,'Cerrar definitivamente')+'</div></div></article>';
 }).join('')||'<p class="rwBizEmpty">Todavía no tienes locales habilitados. Elige una oportunidad para empezar.</p>')+'</div><h3>Oportunidades</h3><div class="rwBizGrid">'+ids.filter(id=>!ledger.businesses[id]).map(id=>{
 const m=RWBusiness.model(id,TIENDA),owned=RWBusiness.owns(id,state.items,TIENDA),rent=Object.hasOwn(RWBusiness.models,id),full=Object.keys(ledger.businesses).length>=3;
 return '<article class="rwBizCard">'+rwPhoto(id)+'<div class="rwBizBody"><h3>'+rwItemLabel(id)+'</h3><dl><dt>Habilitación y equipo</dt><dd>'+money(m.setup)+'</dd>'+(rent?'<dt>Entrada al arriendo</dt><dd>'+money(m.entry)+'</dd>':'')+'<dt>Primer trabajador</dt><dd>'+money(m.hire)+'</dd><dt>Ganancia neta diaria con 1 trabajador'+(owned?' (propio)':' (arriendo)')+'</dt><dd>'+money(Math.max(0,m.sales-m.supplies-m.wage-(owned?0:m.rent)))+'</dd></dl><div class="rwBizActions">'+(owned?btn('owned',id,'Habilitar propio · '+money(m.setup),full||state.cash<m.setup):'')+(rent?btn('rent',id,'Arrendar · '+money(m.setup+m.entry),full||state.cash<m.setup+m.entry):'')+'</div><small>Necesitas contratar al menos una persona antes de abrir.</small></div></article>';
 }).join('')+'</div></section>';
}
function rwBindBusiness(host){
 host.querySelectorAll('[data-rw-enterprise]').forEach(b=>b.onclick=()=>{
  if(!rwIsLocal())return;
  const type=b.dataset.rwEnterprise,id=b.dataset.id;
  if(type==='close'&&!confirm('Cerrar este local sin devolución de los costos iniciales? Los ingresos acumulados se conservan.'))return;
  const result=RWBusiness.act(state.rwEnterprise,{type,id},rwBizNow(),state.items,TIENDA,state.cash);
  if(!result){rwBizNotice='No se pudo realizar la operación.';return rwStudio('business',true)}
  state.rwEnterprise=result.ledger;if(result.delta)change(result.delta,result.label);else save();
  rwBizNotice=type==='collect'?'Cobraste '+money(result.delta)+'.':'Operación guardada.';rwStudio('business',true);
 });
 host.querySelector('[data-rw-biz-sim]')?.addEventListener('click',()=>{
  if(!RW_PREVIEW||!rwIsLocal())return;state.rwBizOffset=(Number(state.rwBizOffset)||0)+RWBusiness.DAY;state.rwEnterprise=RWBusiness.settle(state.rwEnterprise,rwBizNow(),state.items,TIENDA).ledger;save();rwBizNotice='Pasaron 24 horas de prueba.';rwStudio('business',true);
 });
}
