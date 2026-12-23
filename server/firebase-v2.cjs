/* Callable Firebase Functions V2. Prepared for emulator only until a separate migration is approved. */
'use strict';
const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {initializeApp}=require('firebase-admin/app');
const {getDatabase}=require('firebase-admin/database');
const {createService}=require('./transaction-adapter.cjs');
initializeApp();
const service=createService(getDatabase());
const codes=new Set(['invalid-argument','unauthenticated','failed-precondition','aborted','already-exists','resource-exhausted','internal']);
const wrap=fn=>onCall(async request=>{
 if(!request.auth?.uid)throw new HttpsError('unauthenticated','Inicia sesión.');
 try{return await fn(request.auth.uid,request.data)}
 catch(e){if(e.code==='INVALID_COMMAND')throw new HttpsError('failed-precondition',e.message);if(codes.has(e.code))throw new HttpsError(e.code,e.message);console.error('RasWin V2',e);throw new HttpsError('internal','No se pudo completar la operación.')}
});
exports.vidaV2Get=wrap(uid=>service.get(uid));
exports.vidaV2Command=wrap((uid,data)=>service.command(uid,data));
exports.vidaV2Studio=wrap((uid,data)=>service.studio(uid,data));
