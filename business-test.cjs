'use strict';
const assert=require('node:assert/strict');
const B=require('./business-core.js'),{TIENDA}=require('./catalogo.js');
const {initial,apply}=require('./server/economy-core.cjs');
const {createService,hydrate}=require('./server/transaction-adapter.cjs');
const own=[{id:'completos',t:1}],now=100000000;let wallet=500000,l={};
function act(type,id,t=now){const r=B.act(l,{type,id},t,own,TIENDA,wallet);assert(r);l=r.ledger;wallet+=r.delta;return r}
assert.equal(B.act(l,{type:'collect'},now,own,TIENDA,wallet),null);
assert.equal(act('rent','kiosco').delta,-320000);
assert.equal(B.act(l,{type:'start',id:'kiosco'},now,own,TIENDA,wallet),null);
assert.equal(act('hire','kiosco').delta,-100000);act('start','kiosco');
assert.equal(wallet,80000);assert.equal(B.settle(l,now+B.DAY,own,TIENDA).rate,5000);
assert.equal(act('collect',null,now+B.DAY).delta,5000);assert.equal(wallet,85000);
assert.equal(B.act(l,{type:'collect'},now+B.DAY,own,TIENDA,wallet),null);
assert.equal(B.settle(l,now+10*B.DAY,own,TIENDA).ledger.pending,10000);
act('pause','kiosco',now+B.DAY);assert.equal(B.settle(l,now+2*B.DAY,own,TIENDA).rate,0);
assert.equal(B.act({}, {type:'owned',id:'peluqueria'},now,own,TIENDA,1e9),null);
assert.equal(B.act({}, {type:'rent',id:'kiosco'},now,own,TIENDA,10),null);
assert.throws(()=>apply(initial(),{id:'biz_job_0001',type:'business',business:'completos',stage:'apertura'},now));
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
