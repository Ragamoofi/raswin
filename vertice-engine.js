// Vértice. La simulación no accede al DOM ni a la cartera.
const VERT=[
 ['Imperio del Inframundo','El rey de las almas','976cff',7,'Ataca con lanzas y llamas o consume un turno para duplicar el daño del siguiente golpe. A 12 y 24 de daño rompes una armadura y vences al rey.'],
 ['El Tren del Último Oro','Atraco en marcha','ffae40',3,'Los lingotes se fijan. El bandido recauda los valores de su fila, la dinamita duplica los vecinos y el maquinista suma dos a toda la carga. Cada llegada repone tres intentos.'],
 ['Los Tres Calderos','Poción triple','baff59',7,'Carga tres calderos con setas, varitas y libros. Al reunir cuatro ingredientes se activa su poder para el resto del bono. Combina comodines, duplicación y una repetición.'],
 ['Laboratorio Mutante','Fusión celular','48ff98',7,'Cada muestra engendra un WILD fijo. Dos cultivos vecinos se fusionan en uno de nivel superior. Las líneas suman los niveles de sus WILD.'],
 ['La Isla Perdida','Archipiélago','40e4d5',6,'Elige el dado corto o largo para avanzar por el mapa. Los puertos dan llaves, las islas pagan y los templos consumen llaves por tesoros.'],
 ['Invasión Alienígena','Última colonia','a0ff41',7,'Defiende un flanco. Las naves conquistan parcelas y los astronautas las recuperan. Al final cada parcela humana paga y dominar el planeta da un extra.'],
 ['El Circo Maldito','La carpa prohibida','ff547c',5,'Tres máscaras o un billete dorado abren un camerino dentro del giro. Elige el mago para revelar premios o la trapecista para encadenar saltos.'],
 ['Reino de los Titanes','Impacto colosal','ffda8c',6,'Los martillos cargan el puño. Con cuatro cargas aparece un titán de 2×2. El siguiente impacto es de 3×3 y transforma las casillas en WILD.'],
 ['Dimensión Paralela','Cruce de mundos','68edff',5,'Dos tableros pagan por separado. Elige el sentido del portal. Cada prisma de origen crea un WILD en la posición reflejada del otro mundo.'],
 ['La Fábrica de Dulces','Cadena de montaje','ff87cb',8,'Elige el sentido de la cinta. Los dulces viajan al depósito. Dos del mismo nivel se funden en uno mayor. Cobra los que salen y la carga restante.'],
 ['Asalto al Banco','Cuatro bóvedas','ff7061',3,'Cuatro cajas independientes. Una bolsa en la cerradura de cada caja abre la siguiente. Cada depósito reinicia los tres intentos compartidos. Se suman todos los valores al cerrar.'],
 ['Dragones Elementales','Pacto ancestral','ffbc55',6,'Elige el elemento activo. Los dragones de su color cargan el pacto. Cada cuatro activan un poder permanente. Combina fuego, agua, tierra y viento.'],
 ['Gravedad Cero','Órbita inversa','9e8aff',6,'Elige la gravedad. Los grupos de cuatro iguales conectados por lados explotan. Las piezas caen en esa dirección y la gravedad rota tras cada reacción, hasta seis.'],
 ['El Coliseo','Arena de campeones','ff8656',6,'Elige al campeón de bronce o por el león. Los escudos abren duelos en cada columna. Empates para bronce. El vencedor aliado transforma el rodillo y aumenta el factor.'],
 ['Ciudad Radiactiva','Zona de contagio','cbff30',6,'Elige contagio horizontal o vertical. La infección deja WILD fijos en casillas vecinas. Cada reactor adyacente desata un segundo contagio.'],
 ['Expedición al Dorado','La ruta del jaguar','ffd463',7,'Elige selva o río. Reúne las reliquias de tu ruta y cruza tres regiones. Al completar la expedición se abre la cámara de oro.'],
 ['Carnaval Cósmico','Lluvia de estrellas','ff80ef',5,'Elige un carril para la bola. La bola sale de uno de los tres puntos del carril. Ocho rebotes deciden el casillero. Los premios extremos abren un segundo tablero con valores dobles.'],
 ['El Alquimista','La gran transmutación','6dfcd0',7,'Guarda frascos, lavanda y sales. La poción cuesta dos de cada ingrediente y paga 4×. La piedra cuesta cinco de cada uno, paga 15× y convierte las piedras del giro en WILD. Los sobrantes también pagan.'],
 ['Carrera Infernal','A toda máquina','ff5935',7,'Acelera o guarda nitro. Las ruedas impulsan tu coche, las banderas al rival. La gasolina carga el depósito. Cada adelantamiento y ganar la carrera dan premios.'],
 ['La Torre del Destino','Piso celestial','89baff',7,'Escoge una mejora al ascender cada dos plantas. Suma WILD o multiplicador. En la azotea usa todas tus mejoras en un último giro doble.']
]
const vRange=n=>Array.from({length:n},(_,i)=>i),vSum=a=>a.reduce((x,y)=>x+y,0)
const vPaths=[...vRange(4).map(y=>vRange(5).map(x=>5*y+x)),[0,6,12,8,4],[15,11,7,13,19]]
const vCosts=[34,145,15,45,20,18,36,64,16,22,32,28,8,112,242,40,44,51,22,19]
function vBase(r,force=false,k=0){
 const a=vRange(20).map(()=>r(30)?r(6):6)
 const cols=vRange(5)
 const count=force||r(10000)<Math.round(6050/vCosts[k])?3:r(3)
 for(let j=0;j<count;j++)a[cols.splice(r(cols.length),1)[0]+5*r(4)]=7
 return a
}
// Cuatro filas y dos rutas reflejadas. La dirección también se aplica al bono.
const vRoutes=['01210','00122','10101','01110','01233','00011','01010','11011','01232','00100','01122','10121','01230','10001','00123','12101','21012','12221','11100','32210']
function vLayout(k){
 const path=[...vRoutes[k]].map((n,x)=>x+5*Number(n))
 return [...vPaths.slice(0,4),path,path.map(i=>15-5*Math.floor(i/5)+i%5)]
}
function vLines(a,levels={},k=0){
 const groups=[]
 for(const path of vLayout(k)){
  const sym=path.map(i=>a[i]).find(v=>v!==6),ids=[]
  for(const i of path){if(a[i]===7||a[i]!==6&&a[i]!==sym)break;ids.push(i)}
  if(ids.length>=3)groups.push({ids,n:[0,0,0,1,3,8][ids.length]*Math.max(1,vSum(ids.map(i=>levels[i]||0)))})
 }
 return {groups,lit:[...new Set(groups.flatMap(group=>group.ids))],pay:vSum(groups.map(g=>g.n))}
}
const vChoices=[
 ['Táctica','Atacar','Cargar'],null,null,null,['Escoge un dado','1 – 3','1 – 6'],['Refuerzos','Oeste','Este'],['Camerino','Mago · 3 premios','Trapecista · hasta 16×'],null,['Portal de salida','Violeta → Azul','Azul → Violeta'],['Cinta','Izquierda','Derecha'],null,['Invocar','Fuego','Agua','Tierra','Viento'],['Gravedad','Abajo','Izquierda','Arriba','Derecha'],['Campeón','Bronce','León'],['Propagación','Horizontal','Vertical'],['Ruta','Selva','Río'],['Soltar bola','Izquierda','Centro','Derecha'],['Receta','Guardar','Poción','Piedra'],['Motor','Reservar','Usar nitro'],['Mejora','WILD','Factor']
]
function vStart(k){
 return {k,t:0,left:VERT[k][3],power:1,n:0,m:0,z:0,counts:[0,0,0,0],fixed:{},belt:[1,0,2,0,1],zones:Array(20).fill(0),worlds:1}
}
function vAdjacent(i){return [i-5,i+5,...(i%5?[i-1]:[]),...(i%5<4?[i+1]:[])].filter(j=>j>=0&&j<20)}
function vVisualState(s){return {k:s.k,t:s.t,left:s.left,power:s.power,n:s.n,m:s.m,z:s.z,counts:s.counts.slice(),fixed:{...s.fixed},belt:s.belt.slice(),zones:s.zones.slice(),worlds:s.worlds}}
function vStep(s,c,r,opening){
 const k=s.k,frames=[],all=vRange(20),pick=a=>a[r(a.length)],roll=()=>all.map(()=>r(25)?r(6):6)
 let a=opening||roll(),boards=[a],pay=0,lit=[],tags={},msg='',track=[],factor=1,lines=true,levels={}
 s.t++;s.left--
 const ids=v=>all.filter(i=>a[i]===v),count=v=>ids(v).length,add=n=>pay+=n
 const frame=(title,hot=[],rail=track,art=boards,labels=tags)=>frames.push({title,hot:[...hot],rail:[...rail],boards:art.map(b=>b.slice()),tags:{...labels},pay,state:vVisualState(s)})
 const wild=i=>{a[i]=6;lit.push(i)}
 const randomWild=()=>{const free=all.filter(i=>a[i]!==6);if(free.length)wild(pick(free))}
 const fixed=()=>Object.keys(s.fixed).forEach(i=>{a[i]=6;tags[i]='×'+s.fixed[i]})
 if(k===8)boards.push(roll())
 if(k===1||k===10){
  lines=false;boards=vRange(s.worlds).map(()=>Array(20).fill(-1));a=boards[0]
  if(s.t===1){s.fixed[0]=2;s.fixed[6]=1;s.fixed[12]=3}
  const sync=()=>{for(const [i,v] of Object.entries(s.fixed)){boards[Math.floor(i/20)][i%20]=k===1?4:2;tags[i]='×'+v}}
  sync();frame('Intentos · '+(s.left+1))
  const empty=vRange(20*s.worlds).filter(i=>!s.fixed[i])
  let event='Sin depósito'
  if(empty.length&&(s.t===1||r(100)<49)){
   const i=k===10&&s.worlds<4&&!s.fixed[s.worlds*20-1]&&r(2)===0?s.worlds*20-1:pick(empty)
   s.fixed[i]=1+r(5);s.left=3;lit.push(i);event='Depósito +'+s.fixed[i]+'×'
   if(k===10&&i%20===19&&s.worlds<4){sync();frame('La bolsa abre la cerradura',[i]);s.worlds++;boards.push(Array(20).fill(-1));event='Bóveda '+s.worlds+' abierta'}
   if(k===1){
    const job=r(3),near=job===0?all.filter(j=>Math.floor(j/5)===Math.floor(i/5)&&j!==i):job===1?vAdjacent(i):all
    const hits=near.filter(j=>s.fixed[j]);lit.push(...hits)
    event=job===0?(hits.length?'El bandido recoge una copia de cada lingote de su fila':'El bandido llegó a una fila vacía'):job===1?(hits.length?'La dinamita duplica los lingotes vecinos':'No hay lingotes al lado de la dinamita'):'El maquinista añade 2× a cada lingote'
    sync();a[i]=[1,2,0][job];frame(event,lit)
    if(!job)s.fixed[i]+=vSum(hits.map(j=>s.fixed[j]))
    else hits.forEach(j=>s.fixed[j]=job===1?s.fixed[j]*2:s.fixed[j]+2)
   }
  }
  sync()
  if(Object.keys(s.fixed).length===20*s.worlds)s.left=0
  const bank=vSum(Object.values(s.fixed));if(!s.left)add(bank)
  track=[k===1?'Tren':s.worlds+' bóvedas',bank+'×',s.left+' intentos'];msg=event
 }else{
  if(k===3||k===14){if(!Object.keys(s.fixed).length)s.fixed[12]=1;fixed()}
  frame('Giro '+s.t+' · '+s.left+' restantes')
  switch(k){
   case 0:{
    const hit=c&&s.left?0:(count(1)+count(4)+1)*s.power
    s.power=hit?1:2;lit=ids(1).concat(ids(4));s.n+=hit
    if(s.n>=12&&!s.m){s.m=1;add(5)}
    if(s.n>=24){add(20+s.left*2);s.left=0}
    msg=s.n>=24?'Rey vencido':hit?'Golpe −'+hit:'Ataque doble preparado'
    track=['Armadura '+Math.max(0,12-s.n),'Vida '+Math.min(12,Math.max(0,24-s.n)),'Daño ×'+s.power];break}
   case 2:{
    for(let j=0;j<3;j++)s.counts[j]+=count(j)
    const on=s.counts.slice(0,3).map(n=>n>=4);track=['Setas','Varitas','Libros'].map((v,j)=>v+(on[j]?' ✓':' '+s.counts[j]+'/4'))
    if(on[0])randomWild();if(on[1])factor=2
    if(on[2]){let b=roll(),x=vLines(b,{},k);add(x.pay);frame('Hechizo extra · '+x.pay+'×',x.groups.flatMap(g=>g.ids),track,[b])}
    msg=on.filter(Boolean).length+' poderes activos';break}
   case 3:{
    let i=pick(ids(3).length?ids(3):all.filter(j=>!s.fixed[j]));s.fixed[i]=1;wild(i)
    for(const j of vAdjacent(i))if(s.fixed[j]){s.fixed[i]+=s.fixed[j];delete s.fixed[j];delete tags[j];a[j]=r(6);lit.push(j)}
    levels=s.fixed;fixed();msg='Mutación de nivel '+s.fixed[i];track=['Cultivos '+Object.keys(s.fixed).length,'Potencia '+vSum(Object.values(s.fixed))];break}
   case 4:{
    let die=1+r(c?6:3);s.n+=die;let place=s.n%4
    if(place===1)s.m++
    const prize=place===0?3+s.m*4:place===1?0:place
    if(!place)s.m=0;add(prize);track=['Dado '+die,'Casilla '+s.n,'Llaves '+s.m];msg=['Templo','Puerto','Isla','Oasis'][place]+' · '+prize+'×';break}
   case 5:{
    all.forEach(i=>{if(a[i]===0&&((i%5<2.5?0:1)!==c))s.zones[i]=-1;if(a[i]===1||a[i]===6)s.zones[i]=1;tags[i]=['OVNI','','Base'][s.zones[i]+1]})
    lit=all.filter(i=>s.zones[i]===1);if(!s.left)add(lit.length+(lit.length===20?20:0))
    track=['Colonia '+lit.length,'Invasión '+s.zones.filter(x=>x<0).length];msg=s.left?'Sector '+(c?'este':'oeste')+' protegido':'Colonia · '+pay+'×';break}
   case 6:{
    if(count(2)>=3||count(5)){let prize=0
     if(!c){for(let j=0;j<3;j++){const v=r(5);prize+=v;track.push(v+'×');frame('Truco '+(j+1),ids(5))}}
     else{while(prize<16&&r(4)){prize=prize?prize*2:1;frame('Salto · '+prize+'×',ids(2),['Trapecio',prize+'×'])}}
     add(prize);msg=(c?'Trapecio':'Mago')+' · '+prize+'×'
    }else msg='Carpa cerrada';break}
   case 7:{
    s.n+=count(1);if(s.n>=4){s.n-=4;let size=s.m?3:2;s.m=1;let start=r(6-size)+5*r(5-size)
    for(let y=0;y<size;y++)for(let x=0;x<size;x++)wild(start+x+y*5);msg='Titán '+size+'×'+size}else msg='Carga del puño'
    track=['Martillos '+s.n+'/4',s.m?'Coloso':'Titán'];break}
   case 8:{
    let n=0;boards[c].forEach((v,i)=>{if(v===3){boards[1-c][19-i]=6;lit.push(20*c+i,20*(1-c)+19-i);n++}})
    frames[0].source=c;track=['Violeta',c?'←':'→','Azul'];msg=n+' portales cruzados';break}
   case 9:{
    const before=s.belt.slice(),merges=[]
    const exit=c?s.belt.pop():s.belt.shift();add(exit);const v=1+r(2);if(c)s.belt.unshift(v);else s.belt.push(v)
    for(let j=0;j<4;j++)if(s.belt[j]&&s.belt[j]===s.belt[j+1]){merges.push({at:j+c,value:s.belt[j]});s.belt[j+c]*=2;s.belt[j+1-c]=0}
    s.delivery={before,merges,exit,added:v,remaining:s.left?0:vSum(s.belt)}
    if(!s.left)add(vSum(s.belt));track=s.belt.map(n=>n?n+'×':'·');msg=s.left?'Salida '+exit+'×':'Cierre de cinta · '+pay+'×';break}
   case 11:{
    s.counts[c]+=count(c)+1
    if(s.counts[0]>=4)factor=2
    if(s.counts[1]>=4)randomWild()
    if(s.counts[2]>=4)add(count(4))
    if(s.counts[3]>=4)ids(5).forEach(wild)
    track=['Fuego','Agua','Tierra','Viento'].map((n,j)=>n+(s.counts[j]>=4?' ✓':' '+s.counts[j]+'/4'))
    msg=['Fuego ×2','Agua · WILD extra','Tierra · huevos de oro','Viento · escamas WILD'][c]+(s.counts[c]>=4?' activo':' · '+s.counts[c]+'/4');break}
   case 12:{
    lines=false;let dir=c
    for(let turn=1;turn<=6;turn++){
     const seen=new Set(),hits=[]
     for(const i of all)if(!seen.has(i)){
      let cluster=[i];seen.add(i)
      for(const j of cluster)for(const z of vAdjacent(j))if(!seen.has(z)&&a[z]===a[i]){cluster.push(z);seen.add(z)}
      if(cluster.length>=4)hits.push(...cluster)
     }
     if(!hits.length)break
     add((hits.length-3)*turn);frame('Reacción ×'+turn,hits,[['↓','←','↑','→'][dir]])
     const origins=[]
     for(let j=0;j<(dir%2?4:5);j++){
      const lane=dir%2?vRange(5).map(x=>j*5+x):vRange(4).map(y=>y*5+j)
      if(dir===0||dir===3)lane.reverse()
      const survivors=lane.filter(i=>!hits.includes(i))
      const rest=survivors.map(i=>a[i])
      lane.forEach((i,x)=>{origins[i]=survivors[x]??-1})
      lane.forEach((i,x)=>a[i]=rest[x]??r(6))
     }
     frame('Caída '+['↓','←','↑','→'][dir],hits)
     Object.assign(frames.at(-1),{gravity:dir,origins})
     dir=(dir+1)%4
    }
    msg=pay?'Cadena · '+pay+'×':'Sin grupo de cuatro';break}
   case 13:{
    let wins=0;for(const col of new Set(ids(3).map(i=>i%5))){
     const left=1+r(6),right=1+r(6),ok=c?right>left:left>=right
     const lane=vRange(4).map(i=>col+5*i)
     if(ok){lane.forEach(wild);wins++}
     frame('Columna '+(col+1)+' · '+(ok?'Victoria':'Derrota'),lane,['Bronce '+left,'León '+right])
    }factor=1+wins;msg=wins+' duelos ganados';track=['×'+factor];break}
   case 14:{
    const origin=Object.keys(s.fixed).map(Number),spread=i=>{s.fixed[i]=1;wild(i)}
    for(const i of origin)for(const j of vAdjacent(i)){
     const reactor=a[j]===4
     if(!s.fixed[j]&&((Math.abs(j-i)===1)!==!!c||reactor)){spread(j);if(reactor)vAdjacent(j).forEach(spread)}
    }
    fixed();tags={};track=[Object.keys(s.fixed).length+' / 20'];msg='Contagio · +'+(Object.keys(s.fixed).length-origin.length)+' WILD';break}
   case 15:{
    lit=ids(c?4:1);s.n+=lit.length+(c?0:1)
    if(s.n>=7&&s.m<3){s.n-=7;s.m++;add(s.m*3)}
    if(s.m===3&&!s.z){s.z=1;add(15);all.filter(i=>i%5===2).forEach(wild)}
    track=['Región '+s.m+'/3',s.m===3?'Cámara abierta':s.n+' / 7'];msg=c?'Río · guacamayos':'Selva · jaguares +1';break}
   case 16:{
    let lane=1+c*2+r(3)
    for(let level=1;level<=2;level++){
     const route=[lane]
     for(let j=0;j<8;j++){lane=lane===0?1:lane===8?7:lane+(r(2)?1:-1);route.push(lane)}
     const prize=[12,6,3,2,1,2,3,6,12][lane]*level
     add(prize);frame('Nivel '+level+' · '+prize+'×',[],[0,1,2,3,4,5,6,7,8].map(i=>i===lane?'●':'·'))
     frames.at(-1).route=route;frames.at(-1).level=level
     if(lane>1&&lane<7)break
    }msg='Aterrizaje · '+pay+'×';break}
   case 17:{
    ;[1,3,4].forEach((v,j)=>s.counts[j]+=count(v))
    const cost=[0,2,5][c]
    if(c&&s.counts.slice(0,3).every(n=>n>=cost)){
     for(let i=0;i<3;i++)s.counts[i]-=cost
     add(c===1?4:15);if(c===2)ids(0).forEach(wild);msg=c===1?'Poción +4×':'Piedra +15×'
    }else msg=c?'Faltan ingredientes · se guardan':'Reserva de ingredientes'
    if(!s.left)add(vSum(s.counts)*.25)
    track=['Frascos','Flores','Sales'].map((n,i)=>n+' '+s.counts[i]);break}
   case 18:{
    const behind=s.n<=s.m;s.z+=count(4);s.n+=count(3)+1+(c?s.z:0);if(c)s.z=0;s.m+=count(2)+1+r(3)
    if(behind&&s.n>s.m)add(3)
    if(!s.left&&s.n>s.m)add(14)
    track=['Tú '+s.n,'Rival '+s.m,'Nitro '+s.z];msg=!s.left?(s.n>s.m?'Meta · victoria +14×':'Meta · sin extra'):s.n>s.m?(behind?'Adelantamiento +3×':'En cabeza'):'A la caza';break}
   case 19:{
    if(s.t%2===1&&s.t>1)c?s.power++:s.n++
    const pool=all.slice();for(let i=0;i<s.n+1;i++)wild(pool.splice(r(pool.length),1)[0])
    factor=s.power*(s.left?1:2);track=['Piso '+s.t,'WILD '+(s.n+1),'×'+factor];msg=s.left?'Ascenso':'Azotea doble';break}
  }
 }
 const wins=[]
 if(lines)for(let j=0;j<boards.length;j++){
  const score=vLines(boards[j],levels,k);add(score.pay*factor);wins.push(...score.groups.map(x=>({ids:x.ids.map(i=>i+j*20),n:x.n*factor})));lit.push(...score.groups.flatMap(x=>x.ids.map(i=>i+j*20)))
 }
 frame(msg,[...new Set(lit)])
 frames.at(-1).factor=factor;frames.at(-1).wins=wins;frames.at(-1).choice=c
 return frames
}

