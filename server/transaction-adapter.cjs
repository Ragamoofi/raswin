/* Adapter transactionnel V2. Isolated path; never reads/writes legacy users. */
'use strict';
const {apply,initial}=require('./economy-core.cjs');
const Studio=require('../studio-core.js');
const {TIENDA}=require('../catalogo.js');
const MAX_OPS=4096;
const validUid=x=>typeof x==='string'&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,127}$/.test(x);
const obj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const array=x=>Array.isArray(x)?x.filter(Boolean):Object.values(obj(x)).filter(Boolean);
const error=(code,message)=>Object.assign(new Error(message),{code});
function hydrate(raw){
 if(raw===null||raw===undefined)return initial();
 if(raw.version!==2)throw error('failed-precondition','Estado V2 incompatible');
 return {...initial(),...raw,items:array(raw.items),career:obj(raw.career),business:obj(raw.business),operations:obj(raw.operations),ledger:array(raw.ledger),studio:obj(raw.studio),studioRevision:Number.isSafeInteger(raw.studioRevision)?raw.studioRevision:0,lastDaily:raw.lastDaily??null,home:raw.home??null};
}
function createService(db,clock=Date.now){
 const reference=uid=>{if(!validUid(uid))throw error('unauthenticated','Autenticación requerida');return db.ref('economyV2/'+uid)};
 async function command(uid,cmd){
  const ref=reference(uid),now=clock();let failure;
  if(!cmd||typeof cmd!=='object'||Array.isArray(cmd)||typeof cmd.id!=='string')throw error('invalid-argument','Operación no válida');
  const tx=await ref.transaction(raw=>{
   try{
    const state=hydrate(raw);
    if(Object.hasOwn(state.operations,cmd.id)){
     if(state.operations[cmd.id].type!==cmd.type)throw error('already-exists','Identificador asociado a otra operación');
     return state;
    }
    if(Object.keys(state.operations).length>=MAX_OPS)throw error('resource-exhausted','Registro de operaciones completo en la beta del servidor');
    return apply(state,cmd,now).state;
   }catch(e){failure=e;return undefined}
  });
  if(!tx.committed)throw failure||error('aborted','Transacción no confirmada');
  const state=hydrate(tx.snapshot.val()),result=state.operations[cmd.id];
  if(!result)throw error('internal','Resultado no disponible');
  return {result,balance:state.cash};
 }
 async function studio(uid,input){
  const ref=reference(uid);let failure;
  if(!input||!Number.isSafeInteger(input.expectedRevision)||input.expectedRevision<0||!input.preferences||typeof input.preferences!=='object'||Array.isArray(input.preferences)||JSON.stringify(input.preferences).length>32768)throw error('invalid-argument','Personalización no válida');
  const tx=await ref.transaction(raw=>{
   try{
    const state=hydrate(raw);
    if((state.studioRevision||0)!==input.expectedRevision)throw error('aborted','La personalización cambió en otro dispositivo');
    const preferences=Studio.normalize(input.preferences,state.items,TIENDA);
    return {...state,studio:preferences,studioRevision:input.expectedRevision+1};
   }catch(e){failure=e;return undefined}
  });
  if(!tx.committed)throw failure||error('aborted','No se pudo guardar');
  const state=hydrate(tx.snapshot.val());return {preferences:Studio.normalize(state.studio,state.items,TIENDA),revision:state.studioRevision};
 }
 async function get(uid){
  const ref=reference(uid),snap=await ref.get(),state=hydrate(snap.val());
  return {cash:state.cash,lastDaily:state.lastDaily,items:state.items,home:state.home,career:state.career,business:state.business,studio:Studio.normalize(state.studio,state.items,TIENDA),studioRevision:state.studioRevision||0};
 }
 return {command,studio,get};
}
module.exports={createService,hydrate,MAX_OPS};
