'use strict';
const assert=require('node:assert/strict');
const B=require('./business-core.js'),{TIENDA}=require('./catalogo.js');
const {initial,apply}=require('./server/economy-core.cjs');
const {createService,hydrate}=require('./server/transaction-adapter.cjs');
const own=[{id:'completos',t:1}];let ledger={};const solutions=[[0,1,1],[0,1,2],[0,1,2]];
for(const [i,s] of B.stages.entries()){
 assert(B.evaluate(s.id,solutions[i]).ok);
 assert.equal(B.claim({business:'completos',id:s.id,selection:solutions[i],items:[],ledger,catalog:TIENDA}),null);
 if(i)assert.equal(B.claim({business:'completos',id:s.id,selection:solutions[i],items:own,ledger:{},catalog:TIENDA}),null);
 const award=B.claim({business:'completos',id:s.id,selection:solutions[i],items:own,ledger,catalog:TIENDA});
 assert.equal(award.reward,s.reward);ledger=award.ledger;
 assert.equal(B.claim({business:'completos',id:s.id,selection:solutions[i],items:own,ledger,catalog:TIENDA}),null)
}
const state={...initial(),cash:3000000};const bought=apply(state,{id:'biz_buy_0001',type:'buy',item:'completos'},100).state;
const cmd={id:'biz_job_0001',type:'business',business:'completos',stage:'apertura',selection:solutions[0],reward:1e14};
const paid=apply(bought,cmd,101);assert.equal(paid.result.delta,180000);assert.equal(apply(paid.state,cmd,102).replayed,true);
assert.throws(()=>apply(paid.state,{...cmd,id:'biz_job_0002'},102));
assert.equal(hydrate({version:2,cash:15}).items.length,0);
const entries=new Map(),locks=new Map();
const db={ref:path=>({get:async()=>({val:()=>entries.get(path)??null}),transaction:fn=>{
 const prev=locks.get(path)||Promise.resolve();const p=prev.then(()=>{
  const old=entries.get(path)??null,next=fn(old===null?null:JSON.parse(JSON.stringify(old)));
  if(next===undefined)return {committed:false,snapshot:{val:()=>old}};
  entries.set(path,JSON.parse(JSON.stringify(next)));return {committed:true,snapshot:{val:()=>entries.get(path)}};
 });locks.set(path,p.catch(()=>{}));return p;
}})};
(async()=>{
 const service=createService(db,()=>123456789);
 await assert.rejects(()=>service.command('',{id:'daily_0001',type:'daily'}));
 const results=await Promise.allSettled([service.command('alice',{id:'daily_0001',type:'daily'}),service.command('alice',{id:'daily_0002',type:'daily'})]);
 assert.equal(results.filter(x=>x.status==='fulfilled').length,1);assert.equal((await service.get('alice')).cash,50000);assert.equal((await service.get('bob')).cash,0);
 const accepted=results.find(x=>x.status==='fulfilled').value.result.id;
 assert.equal((await service.command('alice',{id:accepted,type:'daily'})).balance,50000);
 const a=await service.studio('alice',{expectedRevision:0,preferences:{wishlist:['morning'],garage:['morning'],cash:1e14}});
 assert.equal(a.revision,1);assert.deepEqual(a.preferences.wishlist,['morning']);assert.deepEqual(a.preferences.garage,[]);
 await assert.rejects(()=>service.studio('alice',{expectedRevision:0,preferences:{wishlist:['swift']}}));
 assert.equal((await service.get('alice')).cash,50000);assert.equal((await service.get('bob')).studioRevision,0);
 console.log('OK: operaciones de negocio, idempotencia, cuentas aisladas, concurrencia y revisión de estudio V2.');
})().catch(e=>{console.error(e);process.exitCode=1});
