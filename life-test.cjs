'use strict';
const assert=require('node:assert/strict');
const core=require('./life-core.js');
const {TIENDA,TIENDA_CATS,TIENDA_HOME}=require('./catalogo.js');
const server=require('./server/economy-core.cjs');
assert.equal(Object.keys(TIENDA).length,235);assert.equal(TIENDA_CATS.length,14);
const answers={};
for(const j of core.jobs){
 const variants=[];
 for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++){const plan=[a,b,c];if(core.evaluate(j.id,plan).ok)variants.push(plan)}
 assert(variants.length>0,j.id+' no se puede completar');answers[j.id]=variants[0];
 assert.equal(core.evaluate(j.id,[-1,0,0]),null);assert.equal(core.evaluate(j.id,[0,0,8]),null);
 const claim=core.claim(j.id,answers[j.id],{});assert.equal(claim.reward,j.reward);assert.equal(core.claim(j.id,answers[j.id],claim.ledger),null);
}
assert.equal(core.claim('no-existe',[0,1,2],{}),null);
assert.equal(core.collection([{id:'gshock'},{id:'gshock'},{id:'unknown'}],TIENDA).unique,1);
assert.equal(core.worth([{id:'unknown',p:1e14},{id:'gshock',p:1}],TIENDA),TIENDA.gshock.price);
assert.equal(core.classify(-100,'Compra · Reloj'),'other');assert.equal(core.classify(-100,'Póker · entrada a la mesa'),'stake');assert.equal(core.classify(100,'Póker · cierre de mano'),'return');assert.equal(core.classify(100,'Oficio · Cafetería'),'other');assert.equal(core.classify(100,'Bono diario'),'other');
let now=1_000_000,st=server.initial();let seq=0;
const cmd=(type,extra={})=>({id:'operacion_'+String(++seq).padStart(4,'0'),type,...extra});
const transaction=(c)=>{const r=server.apply(st,c,now);st=r.state;return r};
const daily=cmd('daily');assert.equal(transaction(daily).result.delta,50000);assert.equal(transaction(daily).replayed,true);assert.equal(st.cash,50000);
assert.throws(()=>transaction(cmd('daily')));now+=server.DAY;assert.equal(transaction(cmd('daily')).result.delta,50000);
for(const j of core.jobs){assert.equal(transaction(cmd('career',{job:j.id,selection:answers[j.id],reward:1e14})).result.delta,j.reward);assert.throws(()=>transaction(cmd('career',{job:j.id,selection:answers[j.id]})))}
let pre=st.cash;const buy=cmd('buy',{item:'gshock',price:1});const bought=transaction(buy);assert.equal(st.cash,pre-TIENDA.gshock.price);assert.equal(transaction(buy).replayed,true);assert.equal(st.items.length,1);
const sale=cmd('sell',{instance:bought.result.instance,price:1e14});assert.equal(transaction(sale).result.delta,Math.floor(TIENDA.gshock.price*.7));assert.throws(()=>transaction(cmd('sell',{instance:bought.result.instance})));
assert.throws(()=>transaction(cmd('buy',{item:'salvator'})));assert.throws(()=>transaction(cmd('buy',{item:'__proto__'})));assert.throws(()=>transaction(cmd('career',{job:'nope',selection:[0,0,0]})));
assert.equal(st.items.length,0);assert(st.cash>=0);assert.equal(st.ledger.reduce((s,e)=>s+e.delta,0),st.cash);
const immutable=server.initial();assert.throws(()=>server.apply(immutable,{id:'invalid_123',type:'buy',item:'gshock'},now));assert.equal(immutable.cash,0);assert.equal(immutable.items.length,0);
console.log('OK: 6 encargos, colección, estadísticas, diario, idempotencia, compra, venta, validación de precios y saldo.'); 

require('./studio-test.cjs');

require('./business-test.cjs');
