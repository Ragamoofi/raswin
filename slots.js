const games=[
[5,3,8,'Corona solar','Soles pegajosos','10 líneas: 3, 4 o 5 iguales seguidos desde el primer rodillo pagan 0,9, 2,4 o 5,4× (según el símbolo). Tres o más soles dan 8 giros gratis con soles WILD pegajosos de ×2 o ×3 en los rodillos 2 a 4.','#ffb53c'],
[5,5,7,'Alquimia','Poción de transmutación','Grupos de 4 o más unidos por sus lados pagan 0,25× por pieza. Al reunir 4 pociones, la máquina sortea un ingrediente para convertir todas sus copias en pociones y volver a evaluar.','#ce8dff'],
[4,4,8,'Isla del botín','Llaves del capitán','Las 4 filas y las 2 diagonales pagan desde ambos lados con 3 o 4 símbolos iguales seguidos; la calavera es comodín. Con 3 llaves abre dos de cinco cofres. Si sale la calavera, termina la búsqueda y conservas lo acumulado.','#51d9eb'],
[6,5,8,'Lluvia de azúcar','Bomba de chocolate','8 iguales en cualquier lugar pagan 1× más 0,5× por cada pieza extra. Desaparecen y caen más, hasta 8 tandas. Con 6 chocolates al inicio juegas 8 giros de bono: las bombas visibles se suman y multiplican el premio de ese giro.','#ff85ce'],
[5,4,8,'Ruta de jade','Columnas de jade','Une símbolos iguales avanzando una columna por vez, recto o en diagonal. Cada ruta de 4 o 5 columnas desde la primera paga 1× o 3×. Con 4 dragones juegas 6 giros gratis: las columnas comodín se expanden y se quedan hasta el final.','#ff6647'],
[5,3,8,'Templo expansivo','Despertar de Anubis','Tres iguales en una columna pagan 5×. Con 3 pirámides se sortea una reliquia. Se expande por toda cada columna donde aparezca, y cada columna completa paga 5×.','#f6ce61'],
[6,6,7,'Ruinas ocultas','Terremoto','Cada bloque 2 por 2 con al menos tres iguales paga 0,35×. Un bloque 2 por 2 completo de tótems activa un terremoto. Elige una fila y una columna para revelar oro bajo sus 11 piezas. Cada estrella paga 1×.','#67f6a0'],
[5,4,8,'Manada helada','Huellas persistentes','1.024 formas de ganar: símbolos iguales en rodillos contiguos desde la izquierda, con el lobo como comodín. Con 4 huellas, se congelan. Cada nueva huella reinicia tres intentos, hasta llenar el tablero. Cobras 0,5× por huella y 20× extra si lo completas.','#9ee6ff'],
[3,3,6,'Palanca neón','Último empujón','Tres iguales en una fila o diagonal pagan 2×, o 7× si son sietes. Si salen dos o más sietes, se sortea un rodillo que baja una posición hacia abajo antes de cobrar.','#ff537d'],
[5,5,6,'Anillos orbitales','Alineación lunar','Cada línea de tres lunas desde el centro hacia el borde paga 4× en ocho direcciones. Con 5 estrellas, el centro se vuelve luna: las 8 casillas del anillo se ocultan, tú eliges a ciegas cuánto gira y si salen tres lunas en línea con el centro, pagan.','#9e9bff'],
[5,4,6,'Mina del oeste','Galería secreta','7 o más símbolos iguales en cualquier lugar del tablero pagan (veta); la bolsa de oro no paga, activa el bono. Con 5 bolsas de oro, explora hasta tres niveles. Puedes parar y cobrar o arriesgar el extra. Una roca termina la exploración y borra solo el extra.','#ff9c53'],
[4,4,6,'Fruta encendida','Línea de fuego','Rachas de 3 o 4 frutas iguales seguidas en una fila o columna. Con 4 llamas, una en cada rodillo, juegas 8 giros gratis con una fila y luego una columna de comodín que recorren el tablero.','#ff5562']
]
games[16]=[5,5,8,'Inmersión','El arrecife','Los símbolos iguales seguidos sobre el anillo exterior (4 o más) o el anillo interior (3 o más) pagan; el pulpo activa el bono. Con cuatro pulpos, explora tres profundidades. Tienes tres burbujas de aire. Cada inmersión consume una. Las burbujas azules recuperan aire, hasta cinco inmersiones.','#40efff']
games[17]=[5,4,8,'Batalla nórdica','Lobos errantes','Grupos de 3 o más símbolos iguales unidos solo por las esquinas (en diagonal) pagan; la runa activa el bono. Cuatro runas dan 8 giros gratis con lobos comodín que caminan una columna a la izquierda en cada giro.','#70ffc5']
games[18]=[4,4,8,'Reloj de precisión','La hora exacta','Cada pareja de símbolos iguales en posiciones opuestas respecto al centro paga 0,5×. Tres relojes activan la esfera. La aguja gira tres veces y frena sola al azar. Dorado paga 2×, turquesa 1×.','#ffce75']
games[19]=[4,4,8,'Circuito eléctrico','Circuito de neón','Una cadena del mismo símbolo (el rayo es comodín) que une el borde izquierdo con el derecho paga; el mando activa el circuito. Con tres mandos la luz recorre cuatro paneles y frena al azar: si no cae en CORTE, las rondas pagan 1×, 2× y 4×; si cae, conservas lo ganado.','#ed80ff']
games[20]=[6,5,8,'Fénix de Obsidiana','Renacimiento','7, 9 u 11 símbolos iguales en cualquier posición pagan 0,5 / 1 / 2× para gemas y 1 / 2 / 4× para los demás. Hasta 8 caídas por giro. Las brasas del tablero final se suman si hay premio y multiplican el total. Tres sellos solares al final del giro base dan 6 giros gratis. En ellos la energía acumulada se conserva y multiplica todas las ganancias. La práctica incluye la secuencia completa.','#ffbc48']
const seq=n=>Array.from({length:n},(_,i)=>i)
let lastBonusInc=0,board,practice=false,unit
function glyph(v){
 if(v>=0||g===4&&v===-1){const a=artSymbol(g,v);if(a)return a}
 if(g>=21)return '<span class="gem expGem" style="background-position:'+v*100/7+'% '+(g-21)*100/7+'%"></span>'
 if(g===20)return phoenixGlyph(v)
 if(v===-1)return '✦'
 if(v===-2)return ''
 let row=g>=16?g-12:g%8
 return '<span class="gem '+(g>=8?'alt':'')+'" style="background-position:'+((v+.02)/7.04*100)+'% '+((row+.02)/7.04*100)+'%"></span>'
}
// Pesos por símbolo (WT) y multiplicador de bono (BM) calibrados con el simulador (ver calibrate).
const WT={"0":[2.78,0.97,1.26,0.38,0.91,1.76,0.91,3.01],"1":[2.59,0.63,3.59,3.12,2.64,2.63,2.12],"2":[0.84,10,1.84,2.03,1.57,3.88,0.64,2.5],"3":[2.12,1.52,1.43,1.46,1.47,1.45,1.69,0.73],"4":[0.52,1.49,1.55,1.33,1.06,0.87,2.44,2.92],"5":[1.83,0.47,1.52,2.24,1.86,2.12,1.75,3.49],"6":[1,1.42,0.85,1.3,1,1.08,0.69],"7":[0.33,1.36,2.35,1.87,1.82,0.47,1.71,1.26],"8":[0.39,1.32,4.87,2.81,1.97,3.25],"9":[0.86,4.21,2.99,1.7,0.72,0.69],"10":[1.08,1.04,0.4,1.25,1.58,1.06],"11":[0.63,1.8,1.65,2.51,2.48,0.5],"16":[0.47,1.53,4.61,0.84,0.13,1,2.26,2.58],"17":[2.49,1.74,0.71,2.91,1.05,0.49,0.77,1.15],"18":[3.4,0.42,2.72,0.95,1.18,3.32,1.87,1.63],"19":[1.62,1.35,0.53,0.55,5.74,0.53,3.91,4.47],"21":[1,0.7,1.26,1.27,1.06,0.85,1.24,1.24],"22":[2.98,3.14,0.26,2.71,2.28,1.28,2.8,2.52],"23":[2.49,6,4.11,0.89,0.7,2.4,1.23,0.76],"24":[0.29,4.11,0.96,2.66,1.8,2.23,1.06,1.41],"25":[2.73,3.81,1.73,1.15,0.41,1.35,1.54,4.12],"26":[2.18,1.15,1.38,1.28,1,0.36,1.74,3.02],"27":[3.3,3.22,0.68,1.44,2.47,4.17,3.17,3.98],"28":[1,3.14,1.31,0.63,2.32,1.11,1,0.97]},BM={"0":1,"1":83,"2":11,"3":3.4,"4":1.2,"5":3.6,"6":7.4,"7":1,"8":47,"9":18,"10":17,"11":2.8,"16":12,"17":4.2,"18":10,"19":7.1,"21":25,"22":33,"23":36,"24":35,"25":52,"26":13,"27":24,"28":46}
function drawFor(id){let w=WT[id];if(!w)return rnd(games[id][2]);let t=0;for(const x of w)t+=x;let r=Math.random()*t;for(let i=0;i<w.length;i++){r-=w[i];if(r<0)return i}return w.length-1}
const draw=()=>drawFor(g)
function fresh(){let [w,h,k]=games[g];return seq(w*h).map(draw)}
function displayBoard(a,lit=[],motion='',changed=null){
 let [w,h]=games[g],b=$('matrix')
 b.innerHTML=a.map((x,i)=>'<div class="cell '+(lit.includes(i)?'lit ':'')+(changed&&!changed.includes(i)?'':motion)+'" style="--delay:'+((i%w)*55+Math.floor(i/w)*23)+'ms">'+glyph(x)+'</div>').join('')
}
function mount(){
 if(g>=29)return modernMount()
 let [w,h,k,label,bonus,rule,color]=games[g],s=$('stage')
 s.innerHTML='<div id=feature></div><div id=matrix></div><div id=event></div><div id=decide></div>'
 s.style.setProperty('--accent',color)
 s.style.setProperty('--glow',color+'65')
 s.style.setProperty('--cols',w)
 s.style.setProperty('--side','min(95%, '+Math.round(w/h*46)+'vh, 570px)')
 $('feature').textContent=label+'  •  '+bonus
 $('matrix').className='skin'+g
 $('event').textContent='Bono · '+bonus
 $('rules').textContent=rule+' Los pagos incluyen la apuesta y se redondean hacia abajo al final.'
 board=fresh();displayBoard(board)
 $('rules').insertAdjacentHTML('afterend','<button id=preview>▷ Probar bono sin saldo</button>')
 $('preview').onclick=()=>runSlot(true);decorate()
}
// Jerarquía de símbolos: de mayor a menor valor (índices de símbolo). Multiplica lo que paga cada grupo.
const LADDER=[2.4,1.9,1.5,1.2,.95,.75,.6,.5]
const RANK={0:[0,1,2,3,4,5,6,7],1:[6,5,4,0,3,2,1],3:[7,5,2,4,3,1,6,0],4:[0,2,3,1,6,4,5,7],5:[6,0,3,2,5,4,1,7],6:[6,0,2,4,5,3,1],18:[3,4,7,6,2,5,0,1],21:[1,5,0,4,2,3,7,6],22:[0,1,3,4,5,6,7,2]}
const TIER={};for(const id in RANK){TIER[id]={};RANK[id].forEach((sym,i)=>TIER[id][sym]=LADDER[i])}
function applyTier(id,a,groups){if(!TIER[id])return 0;let pay=0;for(const gr of groups){gr.n*=TIER[id][a[gr.ids[0]]]??1;pay+=gr.n}return pay}
const LINES0=[[5,6,7,8,9],[0,1,2,3,4],[10,11,12,13,14],[0,6,12,8,4],[10,6,2,8,14],[0,1,7,3,4],[10,11,7,13,14],[5,11,12,13,9],[5,1,2,3,9],[0,6,7,8,4]],PAY0=[0,0,0,.9,2.4,5.4]
function evaluateGrid(id,a){
 const [w,h,k]=games[id],all=seq(a.length),at=v=>all.filter(i=>a[i]===v),count=v=>at(v).length
 let pay=0,lit=new Set(),groups=[]
 function add(n,ids){groups.push({n,ids});pay+=n;ids.forEach(i=>lit.add(i))}
 let trigger=[count(3)>=3,count(1)>=4,count(6)>=3,count(7)>=6,count(0)>=4,count(1)>=3,false,count(5)>=4,count(0)>=2,count(5)>=5,count(2)>=5,count(5)>=4][id]
 switch(id){
 case 16:{trigger=count(0)>=4 // anillos: tramos de símbolos iguales sobre el anillo exterior (4+) y el interior (3+); el pulpo activa el bono y no paga
 const V={7:1.2,6:1,1:.7,2:.8,5:.6,3:.5,4:.4}
 const ringPay=(o,min,k)=>{const n=o.length;let st=0;while(st<n&&a[o[st]]===a[o[(st+n-1)%n]])st++
  if(st===n){const v=a[o[0]];if(V[v])add(V[v]*k*(1+(n-min)*.5),o.slice());return}
  let i=st,c=0;while(c<n){let j=0,v=a[o[i%n]];while(c+j<n&&a[o[(i+j)%n]]===v)j++
   if(j>=min&&V[v])add(V[v]*k*(1+(j-min)*.5),seq(j).map(x=>o[(i+x)%n]));i+=j;c+=j}}
 ringPay([0,1,2,3,4,9,14,19,24,23,22,21,20,15,10,5],4,1);ringPay([6,7,8,13,18,17,16,11],3,1.2);break}
 case 17:{trigger=count(5)>=4 // formaciones en diagonal: grupos de 3+ del mismo símbolo unidos solo por las esquinas
 const V={7:1.6,0:1.3,6:1,3:.8,2:.7,4:.6,1:.5},seen=new Set()
 for(const i of all)if(a[i]!==5&&!seen.has(i)){const g2=[i];seen.add(i)
  for(let q=0;q<g2.length;q++){const c=g2[q],x=c%w,y=(c-x)/w
   for(const [dx,dy] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+dx,Y=y+dy;if(X<0||X>=w||Y<0||Y>=h)continue;const j=Y*w+X;if(a[j]===a[i]&&!seen.has(j)){seen.add(j);g2.push(j)}}}
  if(g2.length>=3)add(V[a[i]]*g2.length*.2,g2)}
 break}
 case 17:trigger=count(5)>=4;for(let i of at(2)){let axe=[i-1,i+1].find(j=>a[j]===1&&Math.floor(i/w)===Math.floor(j/w));if(axe!==undefined)add(1,[i,axe])}break
 case 18:trigger=count(1)>=3;for(let i=0;i<8;i++)if(a[i]===a[15-i])add(.5,[i,15-i]);break
 case 19:{trigger=count(2)>=3 // circuito: una cadena del mismo símbolo (el rayo es comodín) que une el borde izquierdo con el derecho
 const V={6:1.6,7:1.2,4:.9,5:.7,3:.5,1:.4}
 for(const sy in V){const ok=i=>a[i]===+sy||a[i]===0,seen=new Set()
  for(let x0=0;x0<h;x0++){const st=x0*w;if(!ok(st)||seen.has(st))continue
   const comp=[st];seen.add(st)
   for(let q=0;q<comp.length;q++){const c=comp[q],x=c%w
    for(const j of [c-w,c+w,x>0?c-1:-1,x<w-1?c+1:-1])if(j>=0&&j<a.length&&ok(j)&&!seen.has(j)){seen.add(j);comp.push(j)}}
   if(comp.some(i=>i%w===w-1)&&comp.some(i=>a[i]===+sy))add(V[sy]*(1+(comp.length-4)*.3),comp)}}
 break}
 case 0:
 for(let path of LINES0){
 let n=path.findIndex(i=>a[i]!==a[path[0]]);if(n<0)n=5;if(n>=3)add(PAY0[n],path.slice(0,n))}
 break
 case 1:{
 let seen=new Set()
 for(let i of all)if(!seen.has(i)){let ids=[i];seen.add(i)
 for(let j of ids)for(let l of [j-w,j+w,j-1,j+1])if(a[l]===a[i]&&!seen.has(l)&&Math.abs(j%w-l%w)<=1){ids.push(l);seen.add(l)}
 if(ids.length>=4)add(ids.length*.25,ids)}
 break}
 case 2:{ // líneas que pagan desde ambos lados · la calavera (0) es comodín y no sustituye la llave (6)
 const V3={0:1.2,2:.7,4:.45,1:.32,3:.26,5:.2,7:.16},V4={0:4,2:2.4,4:1.5,1:1.1,3:.9,5:.7,7:.55}
 const lines=[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15],[0,5,10,15],[3,6,9,12]]
 const run=(L)=>{const first=L.map(i=>a[i]).find(v=>v!==0),s0=first===undefined?0:first
  if(s0===6)return null;let n=0;while(n<4&&(a[L[n]]===s0||a[L[n]]===0))n++;return n>=3?{s:s0,n,ids:L.slice(0,n)}:null}
 for(const L of lines){const A=run(L),B=run([...L].reverse())
  if(A&&A.n===4)add(V4[A.s]||.5,A.ids)
  else{if(A)add(V3[A.s]||.2,A.ids);if(B)add(V3[B.s]||.2,B.ids)}}
 break}
 case 3:for(let v of seq(k))if(count(v)>=8)add(1+(count(v)-8)*.5,at(v));break
 case 4:{
 function route(ids){let i=ids.at(-1),next=i%w===w-1?[]:[i+1-w,i+1,i+1+w].filter(j=>a[j]===a[ids[0]]||a[j]===-1)
 if(!next.length&&ids.length>=4)add(ids.length===5?3:1,ids)
 for(let j of next)route([...ids,j])}
 for(let y of seq(h))route([y*w]);break}
 case 5:for(let i of seq(w))if(a[i]===a[i+w]&&a[i]===a[i+2*w])add(5,[i,i+w,i+2*w]);break
 case 6:for(let i of all)if(i%w<w-1&&i<a.length-w){let ids=[i,i+1,i+w,i+w+1]
 for(let j of new Set(ids.map(l=>a[l]))){let same=ids.filter(l=>a[l]===j);if(same.length>=3)add(.35,same);if(same.length===4&&j===0)trigger=true}}break
 case 7:{ // formas de ganar: símbolos iguales en rodillos contiguos desde la izquierda · el lobo (0) es comodín, la huella (5) activa el bono
 const T={0:1,6:.6,7:.4,4:.3,3:.24,2:.18,1:.14},U=[0,0,0,1,3,9]
 for(const sy of [0,6,7,4,3,2,1]){let ways=1,len=0,ids=[]
  for(let x=0;x<w;x++){const col=seq(h).map(y=>y*w+x).filter(i=>a[i]===sy||(sy!==0&&a[i]===0));if(!col.length)break;ways*=col.length;len++;ids.push(...col)}
  if(len>=3)add(ways*T[sy]*U[len]/9,ids)}
 break}
 case 8:for(let line of [[0,1,2],[3,4,5],[6,7,8],[0,4,8],[2,4,6]])if(line.every(i=>a[i]===a[line[0]]))add(a[line[0]]===0?7:2,line);break
 case 9:for(let d of [-6,-5,-4,-1,1,4,5,6]){let ray=[12,12+d,12+2*d];if(ray.every(i=>a[i]===2))add(4,ray)}break
 case 10:{ // veta: 7 o más iguales en cualquier lugar (la bolsa de oro activa el bono y no paga)
 const V={4:1.4,0:1,5:.8,3:.6,1:.45}
 for(const v in V){const c=count(+v);if(c>=7)add(V[v]*(1+(c-7)*.6),at(+v))}
 break}
 case 11:{ // rachas: 3 o 4 frutas iguales seguidas en una fila o columna · la llama (5) activa la rueda
 const R3={4:1,3:.6,2:.4,1:.3,0:.24},R4={4:4,3:2.4,2:1.6,1:1.2,0:1}
 const scan=(L)=>{let i=0;while(i<L.length){let j=i;while(j+1<L.length&&a[L[j+1]]===a[L[i]])j++
  const n=j-i+1,v=a[L[i]];if(n>=3&&v!==5)add((n===4?R4:R3)[v]||.3,L.slice(i,j+1));i=j+1}}
 for(let y=0;y<h;y++)scan(seq(w).map(x=>y*w+x));for(let x=0;x<w;x++)scan(seq(h).map(y=>y*w+x));break}
 }
 if(TIER[id])pay=applyTier(id,a,groups)
 return {pay,groups,lit:[...lit],trigger}
}
/* Panel de seguimiento compartido por los bonos. No calcula premios; muestra
   los datos que entregan los motores. Se inserta en el flujo, no sobre el tablero. */
let rwBonusMetrics={},rwBonusTitle='',rwBonusStep='',rwBonusRound=0,rwBonusEvent=null,rwHoldState=null
const rwHoldValue=(values)=>Object.values(values||{}).reduce((n,x)=>n+(Number.isFinite(x)&&x>0?x:0),0)
function rwHoldSet(values,capacity,left,phase='guardado',delta=0,factor=1,extra=0){
 if(typeof window!=='undefined'&&window.H||!rwBonusTitle)return;
 rwHoldState={sum:rwHoldValue(values)*factor+extra,count:Object.values(values||{}).filter(x=>x>0).length,capacity,left,phase,delta:delta*factor};rwBonusRender();if(typeof document!=='undefined'&&typeof reelHosts==='function'&&![58,67].includes(g)){const cells=reelHosts().flatMap(reelCells);cells.forEach((cell,i)=>{const val=Number(values?.[i])||0;cell.classList.add('rwHoldCell');cell.classList.toggle('rwHeld',val>0);let label=cell.querySelector('.rwHoldCellMoney');if(val>0){if(!label){label=document.createElement('span');label.className='rwHoldCellMoney';cell.append(label)}label.textContent=money(Math.floor(val*factor*(unit||1)))}else label?.remove()})}
}
async function rwHoldAnimate(spin,last,previous,next,capacity,left,factor=1,extra=0){
 const visible={...previous};rwHoldSet(visible,capacity,left,'girando',0,factor);
 const before=rwHoldValue(previous);let lives=left;
 await holdSpin(spin,last,{onLand:i=>{if(next[i]>0&&!visible[i]){visible[i]=next[i];lives=3;rwHoldSet(visible,capacity,lives,'nuevo depósito',rwHoldValue(visible)-before,factor)}}});
 rwHoldSet(next,capacity,lives,'guardado',rwHoldValue(next)-before,factor,extra)
}
function rwBonusRender(){
 if(typeof document==='undefined'||typeof window!=='undefined'&&window.H)return
 const stage=$('stage');if(!stage||!$('matrix')||!rwBonusTitle)return
 let el=$('rwBonusHud')
 if(!el){
  el=document.createElement('section');el.id='rwBonusHud';el.setAttribute('aria-label','Seguimiento de bono')
  el.innerHTML='<div class="rwBonusHdr"><b></b><span></span></div><div class="rwHoldPanel" hidden><div class="rwHoldAmount"><small>Por cobrar al cierre</small><strong></strong><span></span></div><div class="rwHoldDetails"><div><small>Intentos</small><b></b><div class="rwHoldPips"></div></div><div><small>Fijadas</small><b></b><progress max="1" value="0"></progress></div></div></div><div class="rwBonusStats"></div><div class="rwBonusMoment" hidden><i aria-hidden="true"></i><div><b></b><small></small></div><strong></strong></div>'
  const anchor=$('paid')||$('feature');if(anchor)anchor.after(el);else stage.prepend(el)
  if(typeof fitBoard==='function')requestAnimationFrame(()=>{if($('rwBonusHud')===el&&$('matrix'))fitBoard()})
 }
 el.querySelector('.rwBonusHdr b').textContent=rwBonusTitle
 el.querySelector('.rwBonusHdr span').textContent=rwBonusStep||'Ronda en curso'
 const event=el.querySelector('.rwBonusMoment');if(rwBonusEvent){event.hidden=false;const {title,detail,amount,kind}=rwBonusEvent,key=JSON.stringify(rwBonusEvent);if(event.dataset.event!==key){event.dataset.event=key;event.dataset.kind=kind;event.querySelector('i').textContent=({choice:'?',spin:'↻',effect:'✦',pay:'+',collect:'↓',end:'✓',none:'–'})[kind]||'✦';event.querySelector('b').textContent=title;event.querySelector('small').textContent=detail;event.title=title+(detail?' · '+detail:'');event.querySelector('strong').textContent=amount>0?'+'+money(Math.floor(amount*(unit||1))):'';event.classList.remove('rwMomentNew');void event.offsetWidth;event.classList.add('rwMomentNew')}}else event.hidden=true;
 const hold=el.querySelector('.rwHoldPanel');el.classList.toggle('rwHoldActive',!!rwHoldState);hold.hidden=!rwHoldState;if(rwHoldState){const h=rwHoldState,amount=hold.querySelector('.rwHoldAmount strong'),txt=money(Math.floor(h.sum*(unit||1)));if(amount.textContent!==txt){amount.textContent=txt;amount.classList.remove('rwHoldPulse');void amount.offsetWidth;amount.classList.add('rwHoldPulse')}hold.querySelector('.rwHoldAmount small').textContent=h.phase==='cobrado'?'Acumulación final':'Por cobrar al cierre';hold.querySelector('.rwHoldAmount span').textContent=(+h.sum.toFixed(2))+'×'+(h.delta>0?' · +'+money(Math.floor(h.delta*(unit||1)))+' incorporados':'');const details=hold.querySelectorAll('.rwHoldDetails b');details[0].textContent=h.left+'/3';details[1].textContent=h.count+'/'+h.capacity;hold.querySelector('.rwHoldPips').innerHTML=Array.from({length:3},(_,i)=>'<i class="'+(i<h.left?'on':'')+'"></i>').join('');const p=hold.querySelector('progress');p.max=Math.max(1,h.capacity);p.value=Math.min(h.count,h.capacity);hold.dataset.phase=h.phase}
 const stats=el.querySelector('.rwBonusStats'),data={'Premio de ronda':money(Math.floor(Math.max(0,rwBonusRound)*(unit||1))),...rwBonusMetrics};if(rwHoldState)for(const k of ['Intentos','Intentos restantes','Monedas fijadas','Valor guardado','Lingotes','Carga guardada','Piezas fijadas','Reserva','Valor de huellas'])delete data[k]
 // Actualiza los campos sin reiniciar la animación si el valor no cambia.
 for(const child of [...stats.children])if(!Object.hasOwn(data,child.dataset.key))child.remove()
 for(const [key,value] of Object.entries(data)){
  let child=[...stats.children].find(c=>c.dataset.key===key)
  if(!child){child=document.createElement('div');child.dataset.key=key;child.innerHTML='<small></small><strong></strong>';stats.append(child);child.firstChild.textContent=key}
  const out=child.lastChild,txt=String(value)
  if(out.textContent!==txt){out.textContent=txt;child.classList.remove('rwMetricChanged');void child.offsetWidth;child.classList.add('rwMetricChanged')}
 }
}
function rwBonusBegin(title,metrics={},step=''){
 if(typeof window!=='undefined'&&window.H)return
 rwHoldState=null;rwBonusEvent=null;rwBonusTitle=title;rwBonusMetrics={...metrics};rwBonusStep=step;rwBonusRound=typeof counterTarget==='number'?counterTarget/(unit||1):0;rwBonusRender()
}
function rwBonusSet(metrics={},step){
 if(typeof window!=='undefined'&&window.H)return
 if(!rwBonusTitle)return
 Object.assign(rwBonusMetrics,metrics);if(step!==undefined)rwBonusStep=step;rwBonusRender()
}
function rwBonusMoment(title,detail='',amount=0,kind='effect'){
 if(!rwBonusTitle||typeof window!=='undefined'&&window.H)return;rwBonusEvent={title:String(title),detail:String(detail),amount:Number.isFinite(amount)?amount:0,kind};rwBonusRender()
}
function rwBonusReplace(metrics,step){if(!rwBonusTitle)return;rwBonusMetrics={...metrics};if(step!==undefined)rwBonusStep=step;rwBonusRender()}
function rwBonusStamp(title,amount=0,kind='effect'){
 if(typeof document==='undefined'||typeof window!=='undefined'&&window.H||!rwBonusTitle||calm())return;const mx=$('matrix');if(!mx)return;mx.querySelector('.rwSceneStamp')?.remove();const el=document.createElement('div');el.className='rwSceneStamp';el.dataset.kind=kind;el.setAttribute('aria-hidden','true');const b=document.createElement('b');b.textContent=title;el.append(b);if(amount>0){const n=document.createElement('strong');n.textContent='+'+money(Math.floor(amount*(unit||1)));el.append(n)}mx.append(el);setTimeout(()=>el.remove(),850)
}
function rwBonusValue(value){
 if(typeof window!=='undefined'&&window.H)return
 if(!rwBonusTitle||!Number.isFinite(value))return
 rwBonusRound=value;rwBonusRender()
}
function rwBonusClear(){
 if(typeof window!=='undefined'&&window.H)return
 const el=typeof document!=='undefined'&&$('rwBonusHud');el?.remove();rwBonusMetrics={};rwBonusTitle='';rwBonusStep='';rwBonusRound=0;rwBonusEvent=null;rwHoldState=null
}
/* Plan visual de una tirada: piénsalo como un guion de tableros.
   Las extracciones se hacen una sola vez y collapse recibe exactamente sus piezas.
   Las bombas conservan su distribución y la misma fórmula de pago anterior. */
function candyPlan(initial,evaluate,generate,bombs,chooseStage){
 const frames=[],a=initial.slice(),w=6,h=5
 for(let n=0;n<8;n++){
  const result=evaluate(a),frame={board:a.slice(),result,draws:[],bombs:[]};frames.push(frame)
  if(!result.pay||n===7)break
  const old=a.slice()
  for(let x=0;x<w;x++){
   const keep=Array.from({length:h},(_,y)=>y*w+x).filter(i=>!result.lit.includes(i)),missing=h-keep.length
   for(let y=0;y<h;y++){const i=y*w+x,src=keep[y-missing];if(src===undefined){const next=generate();frame.draws.push(next);a[i]=next}else a[i]=old[src]}
  }
 }
 const eligible=frames.filter(f=>f.result.pay)
 if(!eligible.length)eligible.push(frames[0])
 // Todos los tokens se ven antes de que explote su combinación; nunca después.
 bombs.forEach((v,i)=>eligible[i===0?0:Math.max(0,Math.min(eligible.length-1,chooseStage(eligible.length)))].bombs.push(v))
 return frames
}
function announce(t){$('event').textContent=(practice?'PRÁCTICA · ':'')+t;if(rwBonusTitle&&g<37&&t!==rwBonusEvent?.title)rwBonusMoment(t,'',0,/sin premio|sin combinación|sin grupo/i.test(t)?'none':/giro|tirada/i.test(t)?'spin':'effect')}
function choose(t,labels){
 announce(t);rwBonusSet({},t);rwBonusMoment('Elige una opción',t,0,'choice');return new Promise(resolve=>{
 let pane=$('decide');pane.replaceChildren()
 labels.forEach((label,i)=>{let b=document.createElement('button');b.textContent=label;if(/^Cofre /.test(label))b.insertAdjacentHTML('afterbegin',prop(4));if(/^Túnel /.test(label))b.insertAdjacentHTML('afterbegin',prop(12))
 b.onclick=()=>{pane.replaceChildren();rwBonusSet({},'Elección: '+label);rwBonusMoment(label,'Opción seleccionada',0,'choice');if(g!==19)cue('choice',i);resolve(i)};pane.append(b)})
 connectTargets(pane);pane.scrollIntoView({block:'nearest'})
 })
}
function sample(){
 // Bono garantizado: se sortean tableros reales hasta que uno active el bono, así lo que compras
 // equivale exactamente a un bono ganado de forma natural.
 for(let t=0;t<30000;t++){if(evaluateGrid(g,board).trigger)return;board=fresh()}
}
async function animateBoard(){
 let [w,h,k]=games[g],motion=['roll','pop','flip','rain','wave','roll','pop','flip','roll','orbit','flip','rain'][g]||(g>=21?['pop','roll','flip','orbit','wave','rain','flip','pop'][g-21]:['rain','wave','orbit','flip'][g-16])
 if(motion==='roll'){
 let m=$('matrix');m.innerHTML=''
 for(let x=0;x<w;x++){
 let strip=document.createElement('div');strip.className='drum'
 strip.innerHTML=seq(h+10+x).map((_,j)=>'<div class=cell>'+glyph(j<h?board[j*w+x]:rnd(k))+'</div>').join('');m.append(strip)
 let shift=-(10+x)*100/(h+10+x)
 strip.animate([{transform:'translateY('+shift+'%)'},{transform:'translateY(0)'}],{duration:840+x*190,easing:'cubic-bezier(.2,.1,.2,1)'})
 setTimeout(()=>cue('land',x*2),840+x*190)
 }
 await wait(900+(w-1)*190)
 }else{displayBoard(board,[],motion);for(let i=0;i<w;i++)setTimeout(()=>cue('land',i*2),230+95*i);await wait(890)}
}
async function runSlot(demo=false,buy=false){
 if(demo){if(busy||autoLeft||$('autoCfg'))return;lock(true);beep()}
 practice=demo||sandboxPlay;unit=demo?1000:bet;const forced=demo||buy
 $('preview').disabled=true;$('panel').style.display='flex'
 $('msg').textContent=demo?'Demostración · sin movimientos en tu saldo':buy?'Bono comprado':'Apuesta '+money(bet)
 shown=0;counterTarget=0;cancelAnimationFrame(rollFrame);$('payout').textContent='$0';$('payLabel').textContent=(demo||sandboxPlay)?'Simulación':'Premio';$('feed').replaceChildren();if(g>=57&&g<=76)return vRun(demo,buy);if(g>=37)return horizonRun(demo,buy);if(g>=29)return modernRound(demo,buy);if(g>=21)return expeditionRound(demo,buy);if(g===20)return phoenix(demo,buy);cue('spin');board=fresh();if(forced)sample()
 announce(games[g][3]);await animateBoard()
 const calc=()=>evaluateGrid(g,board),base=calc()
 let total=base.pay,bonus=base.trigger,detail=games[g][3],marks=base.lit
 displayBoard(board,marks)
 if(g!==3&&!(bonus&&[4,8,9].includes(g)))await highlight(base,g===0&&!demo&&wasFree?2:1)
 if(bonus){detail=games[g][4];announce('✦ '+detail);let symbol=[3,1,6,7,0,1,-1,5,0,5,2,5,0,5,1,2][themeId()]
 let ids=g===6?marks:seq(board.length).filter(i=>board[i]===symbol)
 displayBoard(board,ids);trace(ids);await wait(620);await splash(detail,demo?'PRÁCTICA':'BONO ACTIVADO')}
 const show=async(ids,txt,motion='pop')=>{displayBoard(board,ids,motion,ids);announce(txt);legacyAccent(ids);if(ids.length)sparks(12);await wait(770)}
 switch(g){
 case 16:case 17:case 18:case 19:if(bonus)total+=await extraGame();break
 case 0:
 if(!forced&&wasFree)total*=2
 if(bonus)total+=await wildBonus(0)
 break
 case 1:if(bonus){
 let items=[...new Set(board)].filter(v=>v!==1)
 if(items.length){let v=items[await choose('Convierte un ingrediente en pociones',items.map(v=>['Orbe','','Vara','Luna','Rayo','Libro','Sombrero'][v]))]
 const changed=seq(25).filter(i=>board[i]===v)
 board=board.map(x=>x===v?1:x);let r=calc()
 await show(changed,'Transmutación · '+changed.length+' ingredientes','flip')
 total=Math.max(base.pay,r.pay);await highlight(r,1,0)
 if(r.groups.some(z=>z.ids.length>=6&&board[z.ids[0]]===1)){
  await show(r.lit,'Reacción en cadena','burst');await collapse(r.lit,5,5,draw)
  const echo=calc();displayBoard(board,echo.lit);await highlight(echo,1,total);total+=echo.pay
 }}
 }break
 case 2:if(bonus){
 let loot=[0,1,2,3,5],boxes=['I','II','III','IV','V']
 for(let n=loot.length-1;n>0;n--){let j=rnd(n+1);[loot[n],loot[j]]=[loot[j],loot[n]]}
 let chests=()=>{$('matrix').innerHTML='<div class="arena chestroom">'+boxes.map(x=>'<div>'+glyph(2)+'<b>'+x+'</b></div>').join('')+'</div>'}
 chests()
 for(let i=0;i<2;i++){let j=await choose('Elige un cofre · '+(2-i)+' llaves',boxes.map(x=>'Cofre '+x));let el=$('matrix').querySelectorAll('.chestroom div')[j];el.animate([{transform:'translateY(-24%) scale(1.35)'},{transform:'scale(1)'}],650);boxes.splice(j,1);let gain=loot.splice(j,1)[0];total+=gain;el.innerHTML=axImg('escenas/2_cofre_'+(gain?'abierto':'calavera'),glyph(gain?6:0))+'<b>+'+gain+'×</b>';sparks();announce(gain?'Tesoro +'+gain+'×':'☠ Fin del viaje');await wait(1150);if(!gain)break;chests()}
 }break
 case 3:{
 total=0
 let spins=bonus?8:0
 if(spins)rwBonusBegin('Dulce Explosión',{'Base del giro':'$0','Bombas del giro':'0×','Multiplicador aplicado':'1×'},'Cascada de entrada')
 for(let spin=0;spin<=spins;spin++){
 if(spin){
  spinHud(spin,spins);await manualSpin(spin);board=fresh();displayBoard(board,[],'rain');announce('Giro de bono '+spin+' de '+spins);rwBonusSet({'Base del giro':'$0','Bombas del giro':'0×','Multiplicador aplicado':'1×'},'Giro '+spin+' de '+spins);await wait(700)
  const choc=board.filter(x=>x===7).length
  if(choc>=5&&spins<20){const before=spins;spins=Math.min(20,spins+(choc>=6?3:2));spinHud(spin,spins,'+'+(spins-before));rwBonusSet({},'Giro '+spin+' de '+spins+' · +'+(spins-before)+' giros');announce('¡'+choc+' chocolates! +'+(spins-before)+' giros extra');await wait(850)}
 }
 let spinWin=0,spinBombs=0
 const vals=spin?bombRoll():[],frames=candyPlan(board,a=>evaluateGrid(3,a),draw,vals,n=>rnd(n))
 for(const [i,frame] of frames.entries()){
  const r=frame.result
  if(frame.bombs.length){
   spinBombs+=frame.bombs.reduce((x,y)=>x+y,0)
   rwBonusSet({'Bombas del giro':spinBombs+'×','Multiplicador aplicado':Math.max(1,spinBombs)+'×'})
   await bombDrop(frame.bombs,r.pay>0,r.lit)
   announce('Bombas reveladas · '+spinBombs+'×'+(r.pay?' · antes de cobrar la combinación':' · sin combinación ganadora'))
   await wait(300)
  }
  if(!r.pay)break
  await highlight(r,1,total);total+=r.pay;spinWin+=r.pay
  rwBonusSet({'Base del giro':money(Math.floor(spinWin*unit))},(spin?'Giro '+spin+' de '+spins+' · ':'')+'Cascada '+(i+1))
  await show(r.lit,(spin?'Giro '+spin+' de '+spins+' · ':'')+'Cascada '+(i+1)+' · +'+money(Math.floor(r.pay*unit)),'burst')
  if(!frame.draws.length)break
  let q=0;await collapse(r.lit,6,5,()=>frame.draws[q++])
 }
 if(spin){
  const mult=Math.max(1,spinBombs)
  if(spinWin&&mult>1){total+=spinWin*(mult-1);counter(total);announce(money(Math.floor(spinWin*unit))+' × '+mult+' = '+money(Math.floor(spinWin*mult*unit)));rwBonusSet({'Multiplicador aplicado':mult+'×'},'Giro liquidado');await wait(900)}
  else if(!spinWin&&spinBombs){announce('Sin combinación ganadora: las bombas no se cobran.');rwBonusSet({'Multiplicador aplicado':'—'},'Giro sin premio');await wait(480)}
  else rwBonusSet({},'Giro liquidado')
 }
 if(spin===0)base.pay=total
 }
 displayBoard(board,calc().lit)
 }break
 case 4:if(bonus)total+=await wildBonus(4);break
 case 5:if(bonus){
 let relics=[...new Set(board)],v=relics[await choose('Elige una reliquia para expandir',relics.map(x=>['Anubis','Pirámide','Ojo','Anj','Escarabajo','Cobra','Faraón','Moneda'][x]))]
 let cols=[...new Set(seq(15).filter(i=>board[i]===v).map(i=>i%5))]
 for(let x of cols){let ids=[x,x+5,x+10];ids.forEach(i=>board[i]=v);await show(ids,'Expansión · columna '+(x+1),'rain')}
 let r=calc();total=r.pay;displayBoard(board,r.lit);await highlight(r)
 }break
 case 6:if(bonus){
 let y=await choose('Selecciona una fila',seq(6).map(x=>'↔ '+(x+1)));displayBoard(board,seq(6).map(x=>6*y+x))
 let x=await choose('Selecciona una columna',seq(6).map(x=>'↕ '+(x+1))),gold=[]
 for(const line of [seq(6).map(j=>6*y+j),seq(6).filter(j=>j!==y).map(j=>6*j+x)]){
  for(const i of line){board[i]=rnd(3)?-2:-1;if(board[i]===-1)gold.push(i)}
  await show(line,'Excavando · '+gold.length+' estrellas','flip')
 }
 total+=gold.length;await show(gold,'Oro encontrado · +'+gold.length+'×','flip')
 }break
 case 7:if(bonus){
 board=board.map(x=>x===5?5:-2)
 let turns=3,held=()=>seq(20).filter(i=>board[i]===5),hv=board.map(x=>x===5?wolfRoll():0)
 const hsum=()=>hv.reduce((a,b)=>a+b,0),hpaint=(f=[])=>wolfVals(hv,f)
 hpaint(held());rwHoldSet(hv,20,turns,'guardado');await wait(500)
 let turn=0;triesShow(turns);while(turns&&held().length<20){await manualSpin(++turn);
 displayBoard(board,held());hpaint();announce('Huellas '+held().length+'/20 · suma '+hsum()+'×');await wait(620)
 const prior=hv.slice();let empty=seq(20).filter(i=>board[i]!==5),freshIds=empty.filter(()=>rnd(26)===0);freshIds.forEach(i=>{board[i]=5;hv[i]=wolfRoll()})
 displayBoard(board,[]);hpaint();await rwHoldAnimate(empty,turns===1,prior,hv,20,turns);turns=freshIds.length?3:turns-1;triesShow(turns);rwHoldSet(hv,20,turns,'guardado',hsum()-rwHoldValue(prior))
 if(freshIds.length){displayBoard(board,freshIds);hpaint(freshIds);await show(freshIds,'¡Congelada! · '+freshIds.map(i=>'×'+hv[i]).join(' · '));hpaint(freshIds)}else{announce('Sin huellas nuevas · suma '+hsum()+'×');await wait(420)}
 }
 await wait(500);triesHide();displayBoard(board,held());hpaint();const full=held().length===20
 announce('Suma de huellas '+hsum()+'×');await wait(900)
 if(full){if(typeof splash==='function')await splash('¡MANADA COMPLETA!','PREMIO EXTRA',0);announce('Manada completa · +'+WOLF_FULL+'×');await wait(900)}
 rwHoldSet(hv,20,0,'cobrado',0,1,full?WOLF_FULL:0);total+=hsum()+(full?WOLF_FULL:0);detail+=' · '+held().length+' huellas · '+hsum()+'×'
 }break
 case 8:if(bonus){
 displayBoard(board,[]);{const cs=$('matrix').querySelectorAll('.cell');cs.forEach(c=>{c.classList.add('veiled');c.innerHTML='<span class=vq>7</span>'})}
 announce('Dos o más sietes · el tablero se oculta: elige un rodillo para bajarlo un puesto, o conserva')
 let x=await choose('Último empujón · elige a ciegas',['Rodillo 1','Rodillo 2','Rodillo 3','Conservar'])
 displayBoard(board,[]);announce(x<3?'El rodillo '+(x+1)+' baja un puesto':'Conservas la jugada tal como salió');await wait(500)
 if(x<3){await slidePieces([[x,x+3],[x+3,x+6],[x+6,x]]);let ids=[x,x+3,x+6];[board[x],board[x+3],board[x+6]]=[board[x+6],board[x],board[x+3]];await show(ids,'Desplazamiento','rain')}
 let r=calc();total=r.pay;displayBoard(board,r.lit);await highlight(r)
 }break
 case 9:if(bonus){
 board[12]=2;let ringIds=[6,7,8,13,18,17,16,11];displayBoard(board,ringIds)
 {const cs=$('matrix').querySelectorAll('.cell');ringIds.forEach(i=>{cs[i].classList.add('veiled');cs[i].innerHTML='<span class=vq>?</span>'})}
 announce('Las 8 casillas del anillo están ocultas · elige cuánto gira: si salen tres lunas en línea con el centro, pagan')
 let offset=await choose('¿Cuánto gira el anillo? (a ciegas)',['↶ 90°','↶ 45°','Mantener','↷ 45°','↷ 90°'])-2,old=board.slice()
 ringIds.forEach((i,j)=>board[i]=old[ringIds[(j-offset+8)%8]])
 let cells=$('matrix').querySelectorAll('.cell')
 await Promise.all(ringIds.map((i,j)=>{let a=cells[i].getBoundingClientRect(),b=cells[ringIds[(j+offset+8)%8]].getBoundingClientRect();return cells[i].animate([{transform:'translate(0)'},{transform:'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px)'}],{duration:680,easing:'ease-in-out',fill:'forwards'}).finished}))
 cue('land',6);let r=calc();total=r.pay;displayBoard(board,r.lit);await highlight(r)
 }break
 case 10:if(bonus){
 let extra=1
 for(let i=1;i<=3;i++){
 const rock=rnd(3)
 $('matrix').innerHTML='<div class="arena westGal"><h3>Galería '+i+' de 3 · extra <b>'+extra+'×</b></h3><p class=wHint>Una roca se esconde en uno de los tres túneles. Oro: el extra se duplica. Roca: lo pierdes. O cobra ahora.</p><div class=duel>'+seq(3).map(x=>'<button class=wTun data-i='+x+'>'+axImg('escenas/10_tunel',glyph(1))+'<em>Túnel '+'ABC'[x]+'</em></button>').join('')+'</div><button class=wCash data-i=3>Cobrar '+extra+'×</button></div>'
 announce('Galería '+i+' · toca un túnel o cobra tu extra')
 const path=await new Promise(res=>{$('matrix').querySelectorAll('[data-i]').forEach(el=>el.onclick=()=>{$('matrix').querySelectorAll('[data-i]').forEach(x=>x.disabled=true);res(+el.dataset.i)})})
 if(path===3){announce('Cobraste el extra · '+extra+'×');break}
 const tun=[...$('matrix').querySelectorAll('.wTun')];tun[path].classList.add('wPick');announce('Entras al túnel '+'ABC'[path]+'…');note(220,.5,.06,'triangle',0,330);await wait(900)
 tun.forEach((el,x)=>{el.classList.add(x===rock?'wRock':'wGold');el.innerHTML=(x===rock?axImg('escenas/10_roca',prop(7)):axImg('escenas/10_oro',prop(6)))+'<em>'+(x===rock?'Roca':'Oro')+'</em>'})
 extra=path===rock?0:extra*2;note(extra?390:120,.54,.09,'triangle',0,extra?870:35)
 $('matrix').querySelector('.westGal').insertAdjacentHTML('beforeend','<div class="wRes '+(extra?'ok':'bad')+'">'+(extra?'¡ORO! extra ×'+extra:'¡ROCA! extra perdido')+'</div>')
 announce(extra?'¡Oro! El extra sube a '+extra+'×':'Roca · el extra se pierde')
 await wait(1500);if(!extra)break
 }
 total+=extra;detail+=' · +'+extra+'×'
 }break
 case 11:if(bonus)total+=await wildBonus(11);break
 }
 if(bonus){total=Math.max(total,base.pay);let inc=total-base.pay;lastBonusInc=inc;const bm=bmRoll(g);if(bm>1&&inc>0){total=base.pay+inc*bm;announce('Multiplicador de bono ×'+bm+' · '+(+inc.toFixed(2))+'× → '+(+(inc*bm).toFixed(2))+'×');await splash('Bono ×'+bm,demo?'PRÁCTICA':(bm>BM[g]*2?'¡MULTIPLICADOR GIGANTE!':bm>BM[g]?'¡MULTIPLICADOR MAYOR!':'MULTIPLICADOR'))}if(total>base.pay)total=base.pay+await rareAdj(total-base.pay)}
 total=await maxCap(total)
 announce(detail+' · '+(+total.toFixed(2))+'×')
 counter(total);if(total>0){if(total>=2)await splash(total>=8?'¡Gran premio!':'¡Premio!',(demo||sandboxPlay)?'SIMULACIÓN':'GANANCIA',Math.floor(total*unit));else {cue('win');await wait(480)}}
 $('preview').disabled=false
 if(demo){$('msg').textContent='Práctica terminada · saldo sin cambios';lock(false)}
 else finish(total*unit,total?'Premio':bonus?'Bono activado':'Fin de ronda')
 practice=false
}
