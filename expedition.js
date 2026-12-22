const expedition=[
 [5,5,8,'Cámara de jade','Cambio de piel','Los grupos de cuatro o más símbolos unidos por los lados pagan 0,5× por pieza y se reemplazan. Hasta cinco caídas. Al eliminar trece piezas, se sortea el veneno de la reina. Transforma un símbolo en cobras o elimina una cruz y recibe 0,5× por cobra en la cruz. Después se evalúa una última vez.','#7efab1'],
 [5,3,8,'Caza en llamas','Garra doble','Desde el primer rodillo, cuenta todas las formas de alinear el mismo símbolo en columnas consecutivas, sin importar la altura. Cada ruta de 3, 4 o 5 paga 0,25 / 0,5 / 1,5×. Dos marcas de garra te permiten duplicar los símbolos de una columna para contar más rutas.','#ffa543'],
 [5,4,8,'Taller magnético','Polaridad','Cada batería con un imán en su fila o columna paga 0,5×. Con tres imanes se sortea la polaridad para atraer baterías. Cada batería desplazada que toque un imán al final suma 0,5×.','#57ebff'],
 [5,5,8,'Vuelo nocturno','El cuervo errante','Tres plumas o más en una diagonal principal pagan 2× por diagonal. Tres cuervos hacen volar al primero sobre una ruta sorteada. Cada libro descubierto da 1× y cada luna duplica el valor de los libros siguientes.','#d3aaff'],
 [5,4,8,'A toda vela','Mareas','Cada faro con un barco en la misma columna paga 1×. Con tres brújulas, conduce el barco desde el borde izquierdo. En cada etapa se sortea una de las filas vecinas. Un ancla suma 1×, el faro 2× y la ola quita 1× del viaje sin dejarlo en negativo.','#69c9ff'],
 [4,4,8,'Metal al rojo','La fundición','Cada combinación de martillo y yunque contiguos por un lado paga 1×. Tres lingotes encienden la forja. Detén tres golpes cuando la barra esté en el centro. Cada acierto suma 1× y tres aciertos dan 3× adicionales.','#ffc260'],
 [4,4,8,'Ritmo disco','Mezcla perfecta','Cada fila con cuatro símbolos diferentes paga 0,25×. Con tres discos de vinilo, pulsa al cruzar el círculo central. Juega cinco compases, cada acierto da 0,5× y una serie perfecta suma 3×.','#ff82cc'],
 [5,5,8,'Jardín de miel','Polinización','Cada abeja que toca dos o más flores por los lados paga 1×. Cinco panales desbloquean tres vuelos. En cada turno se sortea una abeja. Cada flor vecina sin recoger da 0,5×. La misma abeja no puede volar dos veces.','#ffde60']
]
expedition.forEach((d,i)=>games[i+21]=d)
const bonusInfo=[
 [3,3,'Soles'],[1,4,'Pociones'],[6,3,'Llaves'],[7,6,'Chocolates'],[0,4,'Dragones'],[1,3,'Pirámides'],[-1,4,'Bloque'],[5,4,'Huellas'],[0,2,'Sietes'],[5,5,'Estrellas'],[2,5,'Bolsas'],[5,4,'Llamas'],
 null,null,null,null,[0,4,'Pulpos'],[5,4,'Runas'],[1,3,'Relojes'],[2,3,'Mandos'],[8,3,'Sellos'],[-1,13,'Piezas'],[2,2,'Garras'],[4,3,'Imanes'],[0,3,'Cuervos'],[4,3,'Brújulas'],[5,3,'Lingotes'],[2,3,'Vinilos'],[3,5,'Panales']
]
function around(i,w,n){return [i-1,i+1,i-w,i+w].filter(j=>j>=0&&j<n&&Math.abs(i%w-j%w)<=1)}
function rerollClaw(cells,column,generate){
 return cells.map((v,i)=>i%5===column?v:generate())
}
function expeditionEval(id,a,double=-1){
 const [w,h]=games[id],cells=seq(a.length),pos=v=>cells.filter(i=>a[i]===v),adj=i=>around(i,w,a.length)
 let groups=[],pay=0,lit=new Set()
 function score(n,ids){pay+=n;groups.push({n,ids});ids.forEach(i=>lit.add(i))}
 switch(id){
 case 21:{
 let seen=new Set()
 for(let i of cells)if(!seen.has(i)){let set=[i];seen.add(i)
 for(let j of set)for(let k of adj(j))if(a[k]===a[i]&&!seen.has(k)){seen.add(k);set.push(k)}
 if(set.length>=4)score(.5*set.length,set)}
 break}
 case 22:
 for(let v of new Set(a)){
 let route=[],ways=1,x=0
 for(;x<w;x++){let col=pos(v).filter(i=>i%w===x);if(!col.length)break
 ways*=col.length*(x===double?2:1);route.push(...col)}
 if(x>=3)score(ways*[0,0,0,.25,.5,1.5][x],route)}
 break
 case 23:for(let i of pos(2)){let j=pos(4).find(j=>j%w===i%w||Math.floor(i/w)===Math.floor(j/w));if(j!==undefined)score(.5,[i,j])}break
 case 24:for(let d of [[0,6,12,18,24],[4,8,12,16,20]]){let feathers=d.filter(i=>a[i]===1);if(feathers.length>=3)score(2,feathers)}break
 case 25:for(let i of pos(3)){let j=pos(0).find(j=>j%w===i%w);if(j!==undefined)score(1,[i,j])}break
 case 26:for(let i of pos(3))for(let j of adj(i))if(a[j]===2)score(1,[i,j]);break
 case 27:for(let y of seq(4)){let ids=seq(4).map(x=>x+4*y);if(new Set(ids.map(i=>a[i])).size===4)score(.25,ids)}break
 case 28:for(let i of pos(0)){let flowers=adj(i).filter(j=>[2,4].includes(a[j]));if(flowers.length>=2)score(1,[i,...flowers])}break
 }
 if(TIER[id])pay=applyTier(id,a,groups)
 let [v,t]=bonusInfo[id]
 return {groups,pay,lit:[...lit],trigger:id===21?lit.size>=13:pos(v).length>=t}
}
function journal(label,n){
 let feed=$('feed');if(!feed)return
 let p=document.createElement('div');p.textContent=label+'  +'+money(Math.floor(n));feed.prepend(p)
 while(feed.children.length>5)feed.lastChild.remove()
}
function arrangePreview(){
 // Igual que en las demás: tableros reales hasta que uno active el bono.
 if(g===21){let y=rnd(3),s=1+rnd(7);for(let i=y*5;i<y*5+13;i++)board[i]=s;return}
 for(let t=0;t<30000;t++){if(expeditionEval(g,board).trigger)return;board=fresh()}
}
async function expeditionRound(demo,buy=false){
 board=fresh();if(demo||buy)arrangePreview()
 let [w,h]=games[g],indices=seq(w*h),spots=v=>indices.filter(i=>board[i]===v)
 cue('spin');announce(games[g][3]);await animateBoard()
 let res=expeditionEval(g,board),bonus=res.trigger,total=0,extra=0,t0=0
 const present=async result=>{displayBoard(board,result.lit);await highlight(result,1,total);total+=result.pay}
 const reveal=async(ids,msg)=>{displayBoard(board,ids);trace(ids);announce(msg);legacyAccent(ids);await wait(760)}
 if(g===21){
 let charged=0
 for(let i=0;i<5;i++){
 if(!res.pay){displayBoard(board);break}
 await present(res);charged+=res.lit.length
 await collapse(res.lit,w,h,draw);res=expeditionEval(g,board)
 }
 bonus=charged>=13
 }else{
 
 if(g!==22||!bonus)await present(res);else displayBoard(board)
 }
if(bonus){t0=total}
 if(bonus){
 if(g!==21)await reveal(spots(bonusInfo[g][0]),games[g][4])
 await splash(games[g][4],demo?'PRÁCTICA':'BONO')
 switch(g){
 case 21:{
 let action=await choose('Elige tu poder',['Transmutar','Romper cruz'])
 if(action===0){
 let types=[...new Set(board)].filter(x=>x!==0)
 if(types.length){let v=types[await choose('Convierte en cobras',types.map(x=>['','Corona','Ojo','Huevo','Copa','Joya','Manzana','Colmillo'][x]))]
 board=board.map(x=>x===v?0:x);await reveal(spots(0),'Cambio de piel')}
 }else{
 let cross=indices.filter(i=>i%5===2||Math.floor(i/5)===2)
 extra=cross.filter(i=>board[i]===0).length*.5;await reveal(cross,'Cruz de jade');await collapse(cross,5,5,draw)
 }
 await present(expeditionEval(g,board));break}
 case 22:{
 let x=await choose('Duplica una columna',seq(5).map(i=>'×2 · '+(i+1)))
 let ids=[x,x+w,x+w*2];await reveal(ids,'Garra doble · columna '+(x+1))
 for(let i of ids){let c=$('matrix').children[i];c.classList.add('twin');c.innerHTML+=glyph(board[i])}
 await wait(850);res=expeditionEval(g,board,x)
 if(!res.pay){
  announce('Sin ruta · conserva el rodillo '+(x+1)+' y vuelve a girar')
  await manualSpin(1)
  board=rerollClaw(board,x,draw)
  const moved=indices.filter(i=>i%w!==x)
  displayBoard(board,ids,'rain',moved)
  for(const i of ids){const c=$('matrix').children[i];c.classList.add('twin');c.innerHTML+=glyph(board[i])}
  announce('Segunda caza · rodillo '+(x+1)+' fijo')
  legacyAccent(ids);await wait(860)
  res=expeditionEval(g,board,x)
 }
 await present(res);break}
 case 23:{
 let axis=await choose('Selecciona un campo magnético',['Horizontal','Vertical'])
 let moved=[],travel=[]
 for(let i of spots(2)){
 let magnets=spots(4).filter(j=>axis?i%w===j%w:Math.floor(i/w)===Math.floor(j/w)).sort((a,b)=>Math.abs(a-i)-Math.abs(b-i))
 if(!magnets.length)continue
 let target=magnets[0],step=Math.sign(target-i)*(axis?w:1),end=i
 while(end+step!==target&&board[end+step]!==2)end+=step
 if(end!==i){[board[end],board[i]]=[board[i],board[end]];moved.push(end);travel.push([i,end],[end,i])}
 }
 await slidePieces(travel);let hits=moved.filter(i=>around(i,w,board.length).some(j=>board[j]===4))
 extra=hits.length*.5;await reveal(hits,'Baterías conectadas · '+hits.length);break}
 case 24:{
 const birds=spots(0);displayBoard(board,birds);birds.forEach((v,i)=>$('matrix').children[v].insertAdjacentHTML('beforeend','<b class=numbered>'+(i+1)+'</b>'));let i=birds[await choose('Elige el cuervo de salida',birds.map((_,n)=>'Cuervo '+(n+1)))],mult=1,path=await choose('Traza el vuelo',['Fila','Columna','Diagonal'])
 for(let j=1;j<=4;j++){
 let y=(Math.floor(i/5)+(path===0?0:j))%5,x=(i%5+(path===1?0:j))%5,k=y*5+x,v=board[k]
 if(v===5)mult*=2;if(v===3)extra+=mult
 await reveal([k],'Vuelo '+j+'/4 · libro ×'+mult+' · premio '+money(Math.floor(extra*unit)))
 }break}
 case 25:{
 let row=1
 for(let x=1;x<5;x++){
 let rows=seq(4).filter(y=>Math.abs(y-row)<=1)
 displayBoard(board,rows.map(y=>y*5+x))
 row=rows[await choose('Columna '+(x+1)+' · elige una fila',rows.map(y=>'Fila '+(y+1)))]
 let k=row*5+x;extra=Math.max(0,extra+({2:1,3:2,6:-1}[board[k]]||0));board[k]=0
 await reveal([k],'Travesía · '+money(extra*unit))
 }break}
 case 26:extra=await skillBeat(false);break
 case 27:extra=await discoPhrase();break
 case 28:{
 let bees=spots(0)
 if(!bees.length){board[12]=0;bees=[12]}
 for(let n=0;n<3&&bees.length;n++){
 displayBoard(board,bees);bees.forEach((v,i)=>$('matrix').children[v].insertAdjacentHTML('beforeend','<b class=numbered>'+(i+1)+'</b>'))
 let i=bees.splice(await choose('Elige una abeja para volar',bees.map((_,i)=>'Abeja '+(i+1))),1)[0]
 let flowers=around(i,5,25).filter(j=>[2,4].includes(board[j]))
 extra+=flowers.length*.5;flowers.forEach(j=>board[j]=1);board[i]=3
 await reveal([i,...flowers],'Miel · '+money(Math.floor(extra*unit)))
 }break}
 }
 }
 if(bonus){let inc=total-t0+extra;lastBonusInc=inc;const bm=bmRoll(g);if(bm>1&&inc>0){total=t0;extra=inc*bm;announce('Multiplicador de bono ×'+bm+' · '+(+inc.toFixed(2))+'× → '+(+extra.toFixed(2))+'×');await splash('Bono ×'+bm,demo?'PRÁCTICA':(bm>BM[g]*2?'¡MULTIPLICADOR GIGANTE!':bm>BM[g]?'¡MULTIPLICADOR MAYOR!':'MULTIPLICADOR'))}{const i2=total-t0+extra;if(i2>0)extra+=await rareAdj(i2)-i2}}
 if(extra)journal('Bono',extra*unit)
 total+=extra;total=await maxCap(total);counter(total)
 announce((bonus?games[g][4]:games[g][3])+' · '+total+'×')
 if(total>=2)await splash('¡Premio!',(demo||sandboxPlay)?'SIMULACIÓN':'GANANCIA',Math.floor(total*unit))
 else if(total){cue('win');await wait(490)}
 $('preview').disabled=false
 if(demo){$('msg').textContent='Práctica terminada · saldo sin cambios';lock(false)}else finish(total*unit,'Fin de ronda')
 practice=false
}
function controls(){
 let s=$('stage')
 if(g>=21&&g<29){
 s.classList.add('expEdition')
 let j=g-21;s.style.setProperty('--pos',j%4*100/3+'% '+(j<4?100/3:100)+'%')
 s.style.setProperty('--portrait',j%4*100/3+'% '+(j<4?0:200/3)+'%')
 }
 s.insertAdjacentHTML('beforeend','<aside id=feed></aside>')
 $('chips')?.remove()
 $('panel').insertAdjacentHTML('afterbegin','<div id=chips>'+[100,500,1000,2500].map(n=>'<button onclick="setChip('+n+')">'+money(n)+'</button>').join('')+'</div>')
 $('feature').insertAdjacentHTML('afterbegin','<button aria-label="Ampliar tablero" id=expand>⛶</button>')
 $('expand').onclick=()=>$('modal').classList.toggle('wide')
 $('modal').classList.remove('wide')
 $('modal').addEventListener('close',()=>$('modal').classList.remove('wide'),{once:true})
 featureControls()
}
function setChip(n){if(!busy&&!freeBank()[g]){$('stake').value=n;hudBuyLabel()}}
