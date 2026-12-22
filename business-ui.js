/* Vida — compra y arriendo de negocios, en CLP ficticios. */
let rwBizNotice='',rwRentZone='barrio';
const rwBizNow=()=>Date.now()+(RW_PREVIEW?Math.max(0,Number(state.rwBizOffset)||0):0);
const rwBizRead=()=>RWBusiness.settle(state.rwEnterprise,rwBizNow(),state.items,TIENDA);
const rwBizMoney=n=>(n<0?'−':'')+money(Math.abs(Math.round(n)));
const rwBizButton=(type,id,title,disabled=false)=>'<button data-rw-enterprise="'+type+'" data-id="'+(id||'')+'" '+(!rwIsLocal()||disabled?'disabled':'')+'>'+title+'</button>';
const rwBizMetric=(label,n)=>'<div><small>'+label+'</small><strong>'+rwBizMoney(n)+'</strong></div>';
const rwBizRows=rows=>'<dl>'+rows.map(([k,v])=>'<dt>'+vEsc(k)+'</dt><dd>'+rwBizMoney(v)+'</dd>').join('')+'</dl>';
function rwBusinessView(){rwStudio('business')}
function rwStudioBusiness(){
 const local=rwIsLocal(),now=rwBizNow(),{ledger,rate,net,available,treasury,arrears}=rwBizRead();
 // Persistir migraciones una vez. No modificar perfiles online.
 if(local){state.rwEnterprise=ledger;save()}
 const owned=rwOwn(['negocios']).filter(id=>RWBusiness.model(id,TIENDA)&&!ledger.businesses[id]);
 return '<section class="rwBiz"><div class="rwBizTop"><h2>Mis negocios</h2><p>Arrienda un negocio o compra el tuyo. Habilita, contrata personal y abre para generar ventas.</p><div class="rwBizMetrics">'+rwBizMetric('Saldo disponible',state.cash)+rwBizMetric('Utilidad estimada / día de juego',net*RWBusiness.MONTH/RWBusiness.DAY/30)+rwBizMetric('Disponible para retirar',available)+rwBizMetric('Caja de negocios',treasury)+rwBizMetric('Déficit acumulado',arrears)+'</div><div class="rwBizActions">'+rwBizButton('collect','','Retirar utilidades',available<1)+'<button data-rw-rent-shop>Explorar arriendos</button><button data-rw-buy-shop>Comprar negocios</button>'+(RW_PREVIEW&&local?'<button data-rw-biz-sim="day">Simular 1 día real</button><button data-rw-biz-sim="month">Simular 1 mes de juego</button>':'')+'</div><p class="rwBizFine">1 mes de juego = 14 días reales (30 días virtuales). Máximo '+RWBusiness.MAX_ACTIVE+' negocios. Cada mes cambia la demanda: puedes perder dinero. Los arriendos se pagan por adelantado; los sueldos y gastos continúan aunque pauses. Retiras solo excedentes de caja. Si cierras el mes con déficit, el negocio se suspende y tendrás que regularizarlo. Tras más de un mes sin entrar, se suspende la operación.</p>'+(!local?'<p>Administración de saldo online pendiente de validación del servidor; disponible en beta local.</p>':'')+'<p role="status">'+vEsc(rwBizNotice)+'</p></div><h3>Mis locales · '+Object.keys(ledger.businesses).length+' / '+RWBusiness.MAX_ACTIVE+'</h3><div class="rwBizGrid">'+(Object.entries(ledger.businesses).map(([id,b])=>{
 const m=RWBusiness.model(id,TIENDA),market=RWBusiness.marketAt(id,now),e=RWBusiness.estimate(b,m,market.factor),reserve=RWBusiness.reserve(b,m),expired=b.mode==='rent'&&b.paidUntil<=now;
 const due=b.mode==='rent'?Math.max(0,Math.ceil((b.paidUntil-now)/RWBusiness.DAY)):null;
 return '<article class="rwBizCard">'+rwPhoto(id)+'<div class="rwBizBody"><div class="rwBizTag">'+(expired?'Arriendo vencido':b.insolvent?'Suspendido por déficit':b.active?'Abierto':'En pausa')+' · '+(b.mode==='rent'?vEsc(RWBusiness.zones[b.zone].name):'Propio')+'</div><h3>'+rwItemLabel(id)+'</h3><p>Personal: '+b.staff+' / '+m.max+' · mínimo '+m.min+'</p><p><strong>'+market.name+'</strong> · '+Math.round(market.factor*100)+'% de demanda base</p>'+rwBizRows([['Ventas / mes',e.sales],['Insumos / mes',-e.supplies],['Sueldos / mes',-e.payroll],['Servicios y mantención / mes',-e.fixed],['Arriendo / mes',-e.rent],['Utilidad proyectada / mes',e.net],['Caja disponible',b.funds],['Reserva necesaria',reserve],['Punto de equilibrio en ventas',(e.payroll+e.fixed+e.rent)/(1-m.cost)],...(b.lastReport?[['Ventas del último cierre',b.lastReport.sales],['Resultado del último cierre',b.lastReport.sales-b.lastReport.supplies-b.lastReport.payroll-b.lastReport.fixed-b.lastReport.rent]]:[])])+(due!==null?'<p class="rwLeaseDue">'+(expired?'Contrato vencido. Renueva para reabrir.':'Próximo pago en '+due+' días reales')+' · '+money(e.rent)+'</p>':'')+'<div class="rwBizActions">'+(m.max?rwBizButton('hire',id,'Contratar · '+money(m.hire),b.insolvent||b.staff>=m.max||state.cash<m.hire||expired):'')+ (b.staff?rwBizButton('fire',id,'Desvincular · '+money(Math.round(m.wage*.2))):'')+rwBizButton('fund',id,'Aportar · '+money(RWBusiness.funding(b,m)),state.cash<RWBusiness.funding(b,m))+rwBizButton(b.active?'pause':'start',id,b.active?'Pausar':'Abrir · reserva '+money(Math.max(0,Math.ceil(reserve-b.funds))),!b.active&&(b.staff<m.min||expired||b.insolvent||state.cash<Math.max(0,Math.ceil(reserve-b.funds))))+(b.mode==='rent'?rwBizButton('renew',id,'Renovar · '+money(e.rent),b.paidUntil>now+3*RWBusiness.DAY||state.cash<e.rent):'')+rwBizButton('close',id,'Liquidar negocio')+'</div></div></article>';
 }).join('')||'<p class="rwBizEmpty">Todavía no tienes negocios habilitados. Explora la tienda para comprar o arrendar uno.</p>')+'</div><h3>Negocios propios sin habilitar</h3><div class="rwBizGrid">'+(owned.map(id=>{const m=RWBusiness.model(id,TIENDA);return '<article class="rwBizCard">'+rwPhoto(id)+'<div class="rwBizBody"><h3>'+rwItemLabel(id)+'</h3>'+rwBizRows([['Capital de trabajo inicial',m.capital],['Personal mínimo',m.min*m.hire],['Utilidad estimada / mes',RWBusiness.estimate({mode:'owned',staff:m.min},m).net]])+rwBizButton('owned',id,'Habilitar · '+money(m.capital),state.cash<m.capital||Object.keys(ledger.businesses).length>=RWBusiness.MAX_ACTIVE)+'</div></article>'}).join('')||'<p class="rwBizEmpty">Los negocios comprados disponibles para operar aparecerán aquí.</p>')+'</div></section>';
}
function rwShopRent(keep=false){
 const {ledger}=rwBizRead(),zone=RWBusiness.zones[rwRentZone],full=Object.keys(ledger.businesses).length>=RWBusiness.MAX_ACTIVE;
 const ids=Object.keys(RWBusiness.models).filter(id=>RWBusiness.model(id,TIENDA).rent>0).sort((a,b)=>RWBusiness.entry(RWBusiness.models[a],rwRentZone)-RWBusiness.entry(RWBusiness.models[b],rwRentZone));
 vOpen('Tienda · Arriendos',vTabs('tienda')+'<div class="rwStudio"><section class="rwBiz"><div class="rwBizTop"><div class="rwBizActions"><button data-rw-buy-shop>← Comprar negocios</button><button data-rw-rent-manage>Mis negocios</button></div><h2>Arriendos comerciales</h2><p>Explora locales y equipos según ubicación. Para entrar pagas habilitación, el primer mes y una garantía reembolsable. Contratar y formar una reserva operativa se paga aparte.</p><div class="rwBizMetrics">'+rwBizMetric('Saldo disponible',state.cash)+'</div><label>Ubicación <select id="rwRentZone">'+Object.entries(RWBusiness.zones).map(([id,z])=>'<option value="'+id+'" '+(rwRentZone===id?'selected':'')+'>'+vEsc(z.name)+'</option>').join('')+'</select></label><p class="rwBizFine">El contrato dura 30 días virtuales (14 reales). La ubicación modifica arriendo y ventas; las utilidades son estimaciones de juego, no ganancias garantizadas en la realidad.</p><p role="status">'+vEsc(rwBizNotice)+'</p></div><div class="rwBizGrid">'+ids.map(id=>{
 const m=RWBusiness.models[id],r=RWBusiness.rentFor(m,rwRentZone),entry=RWBusiness.entry(m,rwRentZone),e=RWBusiness.estimate({mode:'rent',zone:rwRentZone,staff:m.min},m);
 return '<article class="rwBizCard">'+rwPhoto(id)+'<div class="rwBizBody"><h3>'+rwItemLabel(id)+'</h3><strong class="rwRentPrice">'+money(r)+' / mes</strong>'+rwBizRows([['Habilitación y equipo',m.setup],['Garantía reembolsable',r],['Primer mes',r],['Total para firmar',entry],['Contrataciones mínimas',m.min*m.hire],['Reserva inicial',RWBusiness.reserve({staff:m.min},m)],['Resultado mes normal',e.net],['Resultado mes difícil',RWBusiness.estimate({mode:'rent',zone:rwRentZone,staff:m.min},m,.55).net],['Utilidad / día virtual',e.net/30]])+rwBizButton('rent',id,ledger.businesses[id]?'Ya administras este negocio':'Arrendar · '+money(entry),!!ledger.businesses[id]||full||state.cash<entry)+'</div></article>';
 }).join('')+'</div></section></div>',keep);
 $('rwRentZone').onchange=e=>{rwRentZone=e.target.value;rwShopRent(true)};rwBindBusiness($('body'),'rent');
}
function rwBindBusiness(host,view='manage'){
 host.querySelectorAll('[data-rw-rent-shop]').forEach(b=>b.onclick=()=>{rwBizNotice='';rwShopRent()});
 host.querySelectorAll('[data-rw-buy-shop]').forEach(b=>b.onclick=()=>{vQ='';vShop('negocios')});
 host.querySelectorAll('[data-rw-rent-manage]').forEach(b=>b.onclick=()=>rwStudio('business'));
 host.querySelectorAll('[data-rw-enterprise]').forEach(b=>b.onclick=()=>{
  if(!rwIsLocal())return;
  const type=b.dataset.rwEnterprise,id=b.dataset.id;
  if(type==='close'&&!confirm('¿Liquidar este negocio? Recuperas caja y garantía, menos las pérdidas y la desvinculación del personal. La inversión inicial y el arriendo pagado no se devuelven.'))return;
  if(type==='fire'&&!confirm('¿Desvincular a una persona? Se paga una indemnización ficticia del 20% de su sueldo mensual.'))return;
  if(type==='rent'&&!confirm('¿Firmar el contrato de arriendo por '+money(RWBusiness.entry(RWBusiness.models[id],rwRentZone))+'? Incluye primer mes, garantía y habilitación.'))return;
  const result=RWBusiness.act(state.rwEnterprise,{type,id,zone:rwRentZone},rwBizNow(),state.items,TIENDA,state.cash);
  if(!result){rwBizNotice='No se pudo realizar la operación.';return view==='rent'?rwShopRent(true):rwStudio('business',true)}
  state.rwEnterprise=result.ledger;if(result.delta)change(result.delta,result.label);else save();
  rwBizNotice=type==='collect'?'Cobraste '+money(result.delta)+'.':type==='rent'?'Contrato firmado. Ahora contrata personal y abre el negocio.':'Operación guardada.';
  rwStudio('business',true);
 });
 host.querySelectorAll('[data-rw-biz-sim]').forEach(b=>b.onclick=()=>{
  if(!RW_PREVIEW||!rwIsLocal())return;
  state.rwBizOffset=(Number(state.rwBizOffset)||0)+(b.dataset.rwBizSim==='month'?RWBusiness.MONTH:RWBusiness.DAY);
  state.rwEnterprise=rwBizRead().ledger;save();rwBizNotice='Avanzaste el tiempo de prueba.';rwStudio('business',true);
 });
}
