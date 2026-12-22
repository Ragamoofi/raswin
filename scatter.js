// RasWin · Scatters como en las máquinas reales: nunca dos en el mismo rodillo.
// Si un tablero trae dos o más en una columna, el sobrante cambia de lugar con un símbolo de otra columna
// que no tenga scatter. Así la cantidad total no cambia (el bono sale con la misma frecuencia y el RTP se mantiene).
// Solo si ya hay uno en cada columna, el sobrante se cambia por otro símbolo.
// SC[g] = [símbolo scatter, cuántos pide el bono, columnas]. La anticipación de fuego (reels.js) usa esta tabla.
function scInfo(id){
 if(id>=37){const k=id-37;return k===9||k===10?null:[7,3,5]}
 if(id>=29)return({30:[6,3,5],31:[9,4,6],32:[7,3,5],34:[7,3,6],35:[7,3,5],36:[7,3,5]})[id]||null
 const b=bonusInfo[id];if(!b||b[0]<0)return null
 return [b[0],b[1],games[id][0]]
}
function oneScatter(a,w,s,redraw,par=[]){
 const h=a.length/w,col=x=>Array.from({length:h},(_,y)=>y*w+x),has=x=>col(x).some(i=>a[i]===s)
 for(let x=0;x<w;x++){
  const mine=col(x).filter(i=>a[i]===s)
  while(mine.length>1){
   const i=mine.splice(Math.floor(Math.random()*mine.length),1)[0]
   const free=Array.from({length:w},(_,c)=>c).filter(c=>c!==x&&!has(c))
   if(free.length){const c=free[Math.floor(Math.random()*free.length)],cells=col(c),j=cells[Math.floor(Math.random()*cells.length)];[a[i],a[j]]=[a[j],a[i]];par.forEach(p=>{[p[i],p[j]]=[p[j],p[i]]})}
   else{let v=s,n=0;while(v===s&&n++<50)v=redraw();a[i]=v===s?(s+1)%8:v;par.forEach(p=>p[i]=0)}
  }
 }
 return a
}
{const f0=fresh;fresh=function(){const a=f0.apply(this,arguments),sc=scInfo(g);return sc?oneScatter(a,sc[2],sc[0],draw):a}}
if(typeof hBase==='function'){const h0=hBase;hBase=function(k){const a=h0.apply(this,arguments);if(a.length!==20)return a;return oneScatter(a,5,7,()=>rnd(6))}}

// Columnas de alto variable (Megatemplo): un scatter por columna; el sobrante cambia con un símbolo de otra columna
function scCols(cols,s,redraw){
 for(let x=0;x<cols.length;x++){
  let mine=cols[x].map((v,y)=>v===s?y:-1).filter(y=>y>=0)
  while(mine.length>1){
   const y=mine.splice(Math.floor(Math.random()*mine.length),1)[0],free=cols.map((c,i)=>i).filter(i=>i!==x&&!cols[i].includes(s))
   if(free.length){const c=free[Math.floor(Math.random()*free.length)],j=Math.floor(Math.random()*cols[c].length);[cols[x][y],cols[c][j]]=[cols[c][j],cols[x][y]]}
   else cols[x][y]=redraw(x)
  }
 }
 return cols
}
// Tableros modernos sin opción "forzar": se corrigen al generarse
{const a=grid30;grid30=function(free){const r=a.apply(this,arguments);oneScatter(r.grid,5,6,()=>pick([24,21,18,14,10]),[r.wm]);return r}}
{const a=grid32;grid32=function(){const r=a.apply(this,arguments);oneScatter(r.g,5,7,()=>rnd(5),[r.v]);return r}}
{const a=grid35;grid35=function(){return oneScatter(a.apply(this,arguments),5,7,()=>rnd(6))}}

// Si llega un símbolo nuevo desde arte/simbolos, manda sobre el arte especial antiguo
{const a0=artSymbol;artSymbol=function(id,v){const p=id>=37&&v===6&&typeof WB_ART!=='undefined'&&WB_ART[id]||ART.symbols[id]?.[v];if(p&&/^(data:|arte\/)/.test(String(p)))return '<img class=artSym src="'+p+'" alt="">';return a0.apply(this,arguments)}}
