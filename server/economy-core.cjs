/* Motor autoritativo propuesto. Se ejecuta en un servidor confiable, nunca en el cliente.
   Devuelve una copia; el adaptador debe realizar la lectura/escritura en una transacción por UID. */
'use strict';
const {jobs,getJob,evaluate}=require('../life-core.js');
const RWBusiness=require('../business-core.js');
const {TIENDA,TIENDA_HOME}=require('../catalogo.js');
const MAX=100_000_000_000_000, MAX_ITEMS=301, DAY=86_400_000;
const initial=()=>({version:2,cash:0,lastDaily:null,items:[],home:null,career:{},business:{},operations:{},ledger:[]});
const copy=x=>JSON.parse(JSON.stringify(x));
const validId=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_-]{7,79}$/.test(x);
function fail(message){const e=new Error(message);e.code='INVALID_COMMAND';throw e}
function apply(current,cmd,now){
 if(!cmd||!validId(cmd.id)||!Number.isSafeInteger(now)||now<0)fail('Operación inválida');
 const st=copy(current||initial());
 if(st.version!==2||!Number.isSafeInteger(st.cash)||st.cash<0||st.cash>MAX)fail('Estado incompatible');
 if(Object.hasOwn(st.operations,cmd.id))return {state:st,result:st.operations[cmd.id],replayed:true};
 let delta=0,label='',extra={};
 switch(cmd.type){
  case 'daily':
   if(st.lastDaily!==null&&now-st.lastDaily<DAY)fail('Saldo diario todavía no disponible');
   st.lastDaily=now;delta=50000;label='Bono diario';break;
  case 'career': {
   const j=getJob(cmd.job);
   if(!j||!evaluate(j.id,cmd.selection)?.ok||Object.hasOwn(st.career,j.id))fail('Proyecto no válido o ya completado');
   st.career[j.id]=true;delta=j.reward;label='Oficio · '+j.title;break;
  }
  case 'business': {
   const award=RWBusiness.claim({business:cmd.business,id:cmd.stage,selection:cmd.selection,items:st.items,ledger:st.business,catalog:TIENDA});
   if(!award)fail('Operación de negocio no válida o ya completada');
   st.business=award.ledger;delta=award.reward;label='Oficio · '+TIENDA[cmd.business].brand+' · '+RWBusiness.stage(cmd.stage).title;break;
  }
  case 'buy': {
   if(typeof cmd.item!=='string'||!Object.hasOwn(TIENDA,cmd.item)||st.items.length>=MAX_ITEMS)fail('Producto inválido o inventario lleno');
   const item=TIENDA[cmd.item];
   delta=-item.price;label='Compra · '+item.name;
   st.items.push({instance:cmd.id,id:item.id,t:now,price:item.price});
   extra.instance=cmd.id;if(TIENDA_HOME.has(item.id))st.home=cmd.id;break;
  }
  case 'sell': {
   const idx=st.items.findIndex(x=>x.instance===cmd.instance);
   if(idx<0)fail('Artículo no existe');
   const item=st.items[idx],cat=TIENDA[item.id];if(!cat)fail('Artículo desconocido');
   delta=Math.floor(cat.price*.7);label='Venta · '+cat.name;st.items.splice(idx,1);
   if(st.home===item.instance)st.home=null;break;
  }
  case 'home': {
   const item=st.items.find(x=>x.instance===cmd.instance);if(!item||!TIENDA_HOME.has(item.id))fail('Propiedad no disponible');
   st.home=item.instance;label='Cambiar vivienda';break;
  }
  default:fail('Operación desconocida');
 }
 const balance=st.cash+delta;if(!Number.isSafeInteger(balance)||balance<0||balance>MAX)fail('Saldo insuficiente o fuera de rango');
 st.cash=balance;const result={id:cmd.id,type:cmd.type,delta,balance,label,ts:now,...extra};
 st.operations[cmd.id]=result;st.ledger.push(result);
 return {state:st,result,replayed:false};
}
module.exports={initial,apply,MAX,MAX_ITEMS,DAY};
