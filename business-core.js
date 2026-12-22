/* RasWin — economía ficticia inspirada en CLP chilenos. Valores mensuales
   estimados de diseño, no predicciones comerciales. Mes virtual = 14 días reales. */
const RWBusiness=(()=>{
 const DAY=86400000,MONTH=14*DAY,MAX_ACTIVE=6,VERSION=2;
 // arriendo mensual, habilitación arrendada, puesta en marcha propia, contratación,
 // ventas al personal mínimo, costo variable %, sueldo por persona, gastos fijos,
 // personal mínimo y máximo. 0 personal = máquina automática con servicio incluido.
 const row=(rent,setup,capital,hire,sales,cost,wage,fixed,min,max)=>({rent,setup,capital,hire,sales,cost,wage,fixed,min,max});
 const models={
  puesto_cafe:row(100000,650000,180000,85000,2100000,.47,660000,120000,1,2),
  completos:row(180000,1350000,350000,100000,3100000,.49,690000,180000,1,2),
  vending:row(160000,300000,300000,0,1050000,.58,0,105000,0,0),
  kiosco:row(220000,1800000,500000,100000,3500000,.57,670000,135000,1,2),
  foodtruck:row(650000,2500000,900000,140000,5700000,.44,720000,480000,2,3),
  peluqueria:row(500000,4500000,900000,150000,2600000,.18,860000,260000,1,3),
  lavado_autos:row(650000,4200000,1200000,130000,4700000,.18,710000,800000,2,4),
  cafeteria:row(950000,7500000,1800000,140000,8100000,.36,780000,760000,3,5),
  minimarket:row(850000,9000000,3500000,130000,12500000,.68,690000,580000,2,4),
  lavanderia:row(850000,12500000,1600000,110000,6100000,.18,710000,1200000,2,3),
  panaderia:row(1300000,18000000,2800000,180000,12500000,.44,800000,1250000,4,6),
  botilleria:row(1600000,20000000,6000000,130000,21000000,.72,720000,750000,3,5),
  restaurante:row(2600000,32000000,5000000,190000,23500000,.41,840000,1850000,6,9),
  hostal:row(3800000,45000000,8500000,160000,16500000,.22,800000,1900000,6,9),
  mcdonalds:row(0,0,55000000,200000,120000000,.49,800000,28000000,20,26),
  hotel_boutique:row(0,0,70000000,210000,80000000,.26,910000,19000000,18,23),
  vina_colchagua:row(0,0,120000000,240000,130000000,.51,900000,25000000,20,28)
 };
 const zones={barrio:{name:'Barrio / periferia',rent:1,sales:1},centro:{name:'Centro comercial / urbano',rent:1.65,sales:1.17},premium:{name:'Sector de alta demanda',rent:2.6,sales:1.34}};
 const model=(id,catalog)=>Object.hasOwn(catalog,id)&&catalog[id].cat==='negocios'&&Object.hasOwn(models,id)?models[id]:null;
 const owns=(id,items,catalog)=>Object.hasOwn(catalog,id)&&catalog[id].cat==='negocios'&&Array.isArray(items)&&items.some(x=>x?.id===id);
 const zone=id=>Object.hasOwn(zones,id)?zones[id]:zones.barrio;
 const rentFor=(m,z)=>Math.round(m.rent*zone(z).rent/1000)*1000;
 const entry=(m,z)=>m.setup+rentFor(m,z)*2;
 function estimate(b,m){
  const staff=b.staff,extra=Math.max(0,staff-m.min),factor=1+extra*.19/(1+extra*.07);
  const sales=staff<m.min?0:Math.round(m.sales*factor*(b.mode==='rent'?zone(b.zone).sales:1));
  const supplies=Math.round(sales*m.cost),payroll=staff*m.wage,rent=b.mode==='rent'?rentFor(m,b.zone):0;
  const operating=sales-supplies-payroll-m.fixed;
  return {sales,supplies,payroll,fixed:m.fixed,rent,operating,net:operating-rent};
 }
 function normalize(raw,now,items,catalog){
  const legacy=raw?.version!==VERSION;
  const ledger={version:VERSION,lastAt:!legacy&&Number.isSafeInteger(raw?.lastAt)&&raw.lastAt>=0?Math.min(now,raw.lastAt):now,pending:Math.max(0,Math.min(1e12,Number.isFinite(raw?.pending)?raw.pending:0)),businesses:{}};
  for(const [id,b] of Object.entries(raw?.businesses||{})){
   const m=model(id,catalog);if(Object.keys(ledger.businesses).length>=MAX_ACTIVE||!m||!b||!(b.mode==='rent'&&m.rent>0||b.mode==='owned'&&owns(id,items,catalog)))continue;
   const z=Object.hasOwn(zones,b.zone)?b.zone:'barrio';
   const paidUntil=b.mode==='rent'?(legacy?now+MONTH:(Number.isSafeInteger(b.paidUntil)&&b.paidUntil>0?b.paidUntil:0)):0;
   const staff=Math.max(0,Math.min(m.max,Math.floor(Number(b.staff)||0)));
   ledger.businesses[id]={mode:b.mode,zone:z,staff,active:b.active===true&&staff>=m.min,paidUntil,deposit:b.mode==='rent'&&!legacy?Math.max(0,Math.min(rentFor(m,z),Number(b.deposit)||0)):0};
  }
  return ledger;
 }
 function settle(raw,now,items,catalog){
  const ledger=normalize(raw,now,items,catalog);let rate=0,net=0;
  const from=Math.max(ledger.lastAt,now-MONTH); // máximo un mes virtual de cobros offline
  for(const [id,b] of Object.entries(ledger.businesses)){
   const m=model(id,catalog),e=estimate(b,m);
   if(b.active&&b.staff>=m.min){
    const end=b.mode==='rent'?Math.min(now,b.paidUntil):now;
    ledger.pending+=Math.max(0,e.operating)*Math.max(0,end-from)/MONTH;
    if(b.mode==='rent'&&b.paidUntil<=now)b.active=false;
    else{rate+=Math.max(0,e.operating)*DAY/MONTH;net+=e.net*DAY/MONTH}
   }
  }
  ledger.lastAt=now;ledger.pending=Math.min(1e12,ledger.pending);return {ledger,rate,net};
 }
 function act(raw,cmd,now,items,catalog,cash){
  const {ledger}=settle(raw,now,items,catalog),id=cmd.id,m=model(id,catalog),b=ledger.businesses[id];let delta=0,label='';
  if(cmd.type==='collect'){delta=Math.floor(ledger.pending);if(!delta)return null;ledger.pending-=delta;label='Ingresos cobrados'}
  else if(cmd.type==='rent'||cmd.type==='owned'){
   if(!m||b||Object.keys(ledger.businesses).length>=MAX_ACTIVE||!(cmd.type==='owned'?owns(id,items,catalog):m.rent>0&&Object.hasOwn(zones,cmd.zone)))return null;
   const z=cmd.type==='rent'?cmd.zone:'barrio',rent=rentFor(m,z);
   delta=-(cmd.type==='rent'?entry(m,z):m.capital);
   ledger.businesses[id]={mode:cmd.type,zone:z,staff:0,active:false,paidUntil:cmd.type==='rent'?now+MONTH:0,deposit:cmd.type==='rent'?rent:0};label='Habilitación · '+catalog[id].brand;
  }else{
   if(!b||!m)return null;
   if(cmd.type==='hire'){if(b.staff>=m.max||b.mode==='rent'&&b.paidUntil<=now)return null;const next={...b,staff:b.staff+1};if(b.active&&estimate(next,m).operating<=0)return null;delta=-m.hire;b.staff++;label='Contratación · '+catalog[id].brand}
   else if(cmd.type==='start'){if(b.active||b.staff<m.min||estimate(b,m).operating<=0||b.mode==='rent'&&b.paidUntil<=now)return null;b.active=true;label='Apertura'}
   else if(cmd.type==='pause'){if(!b.active)return null;b.active=false;label='Pausa'}
   else if(cmd.type==='renew'){if(b.mode!=='rent'||b.paidUntil>now+3*DAY)return null;delta=-rentFor(m,b.zone);b.paidUntil=Math.max(now,b.paidUntil)+MONTH;label='Arriendo mensual · '+catalog[id].brand}
   else if(cmd.type==='close'){delta=b.deposit;delete ledger.businesses[id];label='Cierre · devolución de garantía'}
   else return null;
  }
  if(!Number.isSafeInteger(cash)||!Number.isSafeInteger(delta)||cash+delta<0)return null;
  return {ledger,delta,label:'Negocio · '+label};
 }
 return {DAY,MONTH,MAX_ACTIVE,VERSION,models,zones,model,owns,rentFor,entry,estimate,settle,act};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=RWBusiness;
