'use strict';
const assert=require('node:assert/strict');
const B=require('./business-core.js'),{TIENDA}=require('./catalogo.js');
const {initial,apply}=require('./server/economy-core.cjs');
const {createService,hydrate}=require('./server/transaction-adapter.cjs');
const own=[{id:'completos',t:1,p:3000000}];const id='kiosco',m=B.models[id];
const find=f=>{for(let i=10;i<200;i++){const t=i*B.MONTH;if(f(B.marketAt(id,t).factor))return t}throw Error('market')};
const now=find(x=>x===1);let wallet=3000000,l={};
function act(type,id,t=now,zone='barrio'){const r=B.act(l,{type,id,zone},t,own,TIENDA,wallet);assert(r,type);l=r.ledger;wallet+=r.delta;return r}
assert.equal(B.act(l,{type:'collect'},now,own,TIENDA,wallet),null);
assert.equal(B.MONTH,14*B.DAY);assert.equal(B.rentFor(m,'centro'),363000);
assert.equal(act('rent',id).delta,-2240000);
assert.equal(B.act(l,{type:'start',id},now,own,TIENDA,wallet),null);
act('hire',id);const r=B.reserve(l.businesses[id],m);assert.equal(act('start',id).delta,-r);
assert.equal(wallet,660000-r);
assert.equal(B.estimate(l.businesses[id],m).operating,700000);
assert.equal(act('collect',null,now+B.DAY).delta,50000);
assert.equal(B.act(l,{type:'collect'},now+B.DAY,own,TIENDA,wallet),null);
const finish=B.settle(l,now+B.MONTH,own,TIENDA);assert.equal(finish.available,650000);assert.equal(finish.ledger.businesses[id].active,false);
const paused=B.act(l,{type:'pause',id},now+B.DAY,own,TIENDA,wallet).ledger;
assert(B.settle(paused,now+2*B.DAY,own,TIENDA).ledger.businesses[id].funds<paused.businesses[id].funds);
const bad=find(x=>x===.25);let poor={...l,lastAt:bad,businesses:{[id]:{...l.businesses[id],paidUntil:bad+B.MONTH,funds:0,report:null}}};
const end=B.settle(poor,bad+B.MONTH,own,TIENDA);assert(end.arrears>0);assert.equal(end.available,0);assert(end.ledger.businesses[id].insolvent);
const step=B.settle(B.settle(poor,bad+B.DAY,own,TIENDA).ledger,bad+B.MONTH,own,TIENDA);
assert(Math.abs(step.arrears-end.arrears)<.01);
assert.equal(B.settle(end.ledger,bad+B.DAY,own,TIENDA).ledger.lastAt,bad+B.MONTH);
assert.equal(B.act({}, {type:'owned',id:'peluqueria'},now,own,TIENDA,1e9),null);
assert.equal(B.act({}, {type:'rent',id,zone:'invalid'},now,own,TIENDA,1e9),null);
const legacy=B.settle({version:2,lastAt:now,pending:123,businesses:{kiosco:{mode:'rent',staff:1,active:true,paidUntil:now+B.MONTH,deposit:220000}}},now,own,TIENDA);
assert.equal(legacy.ledger.pending,123);assert.equal(legacy.ledger.businesses[id].deposit,220000);
for(const [id,m] of Object.entries(B.models)){
 assert(TIENDA[id]);assert(m.wage>=553553||m.max===0);
 const b={mode:'owned',staff:m.min};let sum=0,loss=0;
 for(let i=0;i<120;i++){const net=B.estimate(b,m,B.marketAt(id,i*B.MONTH).factor).net;sum+=net;if(net<0)loss++}
 console.log(id,'compra',TIENDA[id].price||TIENDA[id].p,'resultado medio',Math.round(sum/120),'meses con pérdida',loss+'/120');
}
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
