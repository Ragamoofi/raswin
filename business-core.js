/* Gestión de negocios ficticios: se paga por abrir y contratar, no por acertar opciones. */
const RWBusiness=(()=>{
 const DAY=86400000, CAP=40000, MAX_PENDING=80000;
 // montos en CLP ficticios: habilitación, entrada al arriendo, contratación, ventas,
 // insumos, jornada y arriendo diario (prorrateado).
 const models={
  completos:{setup:160000,entry:100000,hire:90000,sales:39000,supplies:15000,wage:15000,rent:4000},
  kiosco:{setup:200000,entry:120000,hire:100000,sales:45000,supplies:18000,wage:17000,rent:5000},
  peluqueria:{setup:720000,entry:300000,hire:180000,sales:71000,supplies:14000,wage:28000,rent:13000},
  foodtruck:{setup:950000,entry:400000,hire:220000,sales:100000,supplies:41000,wage:30000,rent:9000}
 };
 const owns=(id,items,catalog)=>Object.hasOwn(catalog,id)&&catalog[id].cat==='negocios'&&Array.isArray(items)&&items.some(x=>x?.id===id);
 const model=(id,catalog)=>Object.hasOwn(catalog,id)&&catalog[id].cat==='negocios'?(Object.hasOwn(models,id)?models[id]:{setup:Math.min(8000000,Math.max(1500000,Math.round(catalog[id].price*.025))),entry:0,hire:350000,sales:130000,supplies:65000,wage:40000,rent:0}):null;
 const activeRate=(b,m)=>b.active&&b.staff?Math.max(0,b.staff*(m.sales-m.supplies-m.wage)-(b.mode==='rent'?m.rent:0)):0;
 function normalize(raw,now,items,catalog){
  const ledger={lastAt:Number.isSafeInteger(raw?.lastAt)&&raw.lastAt>=0?Math.min(now,raw.lastAt):now,pending:Math.max(0,Math.min(MAX_PENDING,Number.isFinite(raw?.pending)?raw.pending:0)),businesses:{}};
  for(const [id,b] of Object.entries(raw?.businesses||{})){
   if(Object.keys(ledger.businesses).length>=3||!model(id,catalog)||!b||!(b.mode==='rent'&&Object.hasOwn(models,id)||b.mode==='owned'&&owns(id,items,catalog)))continue;
   ledger.businesses[id]={mode:b.mode,staff:Math.max(0,Math.min(3,Math.floor(Number(b.staff)||0))),active:b.active===true};
  }
  return ledger;
 }
 function settle(raw,now,items,catalog){
  const ledger=normalize(raw,now,items,catalog),rate=Math.min(CAP,Object.entries(ledger.businesses).reduce((sum,[id,b])=>sum+activeRate(b,model(id,catalog)),0));
  ledger.pending=Math.min(MAX_PENDING,ledger.pending+rate*Math.min(2*DAY,Math.max(0,now-ledger.lastAt))/DAY);
  ledger.lastAt=now;return {ledger,rate};
 }
 function act(raw,cmd,now,items,catalog,cash){
  const {ledger}=settle(raw,now,items,catalog),id=cmd.id,m=model(id,catalog),b=ledger.businesses[id];let delta=0,label='';
  if(cmd.type==='collect'){delta=Math.floor(ledger.pending);if(!delta)return null;ledger.pending-=delta;label='Ingresos cobrados'}
  else if(cmd.type==='rent'||cmd.type==='owned'){
   if(!m||b||Object.keys(ledger.businesses).length>=3||!(cmd.type==='owned'?owns(id,items,catalog):Object.hasOwn(models,id)))return null;
   delta=-(m.setup+(cmd.type==='rent'?m.entry:0));ledger.businesses[id]={mode:cmd.type,staff:0,active:false};label='Habilitación · '+catalog[id].brand;
  }else{
   if(!b||!m)return null;
   if(cmd.type==='hire'){if(b.staff>=3)return null;delta=-m.hire;b.staff++;label='Contratación · '+catalog[id].brand}
   else if(cmd.type==='start'){if(b.active||!b.staff)return null;b.active=true;label='Apertura'}
   else if(cmd.type==='pause'){if(!b.active)return null;b.active=false;label='Pausa'}
   else if(cmd.type==='close'){delete ledger.businesses[id];label='Cierre'}
   else return null;
  }
  if(!Number.isSafeInteger(cash)||cash+delta<0)return null;
  return {ledger,delta,label:'Negocio · '+label};
 }
 return {DAY,CAP,MAX_PENDING,models,model,owns,activeRate,settle,act};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=RWBusiness;
