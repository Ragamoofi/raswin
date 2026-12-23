
// Cada paso es una pulsación. Sus escenas son instantáneas, nunca vuelven a sortear premios.
const hTurns=[6,6,7,6,5,7,5,6,5,6,6,6,7,6,5,7,3,3,7,6]
const hPick={1:['Izquierda','Derecha'],3:['Sector 1','Sector 3','Sector 5'],4:['Ruta norte','Ruta sur'],6:['Reflejar izquierda','Reflejar derecha'],8:['Babor','Estribor'],9:['Laguna','Tormenta'],13:['Columna 1','Columna 2','Columna 3','Columna 4','Columna 5'],14:['Descendente','Ascendente'],19:['Paso alto','Paso bajo']}
function hStart(k){
 return {left:hTurns[k],t:0,sum:0,level:1,keep:[],bank:[0,0,0,0,0],locks:{},worlds:[{}],beats:{14:2,27:2},tokens:{},mode:0}
}
function hNear(i,w,n){return [i-w,i+w,i-1,i+1].filter(j=>j>=0&&j<n&&Math.abs(j%w-i%w)<=1)}
function hGroups(a,w,min){
 const seen=new Set(),out=[]
 for(let i=0;i<a.length;i++){
  if(seen.has(i)||a[i]>=6||a[i]<0)continue
  const group=[i];seen.add(i)
  for(const v of group)for(const j of hNear(v,w,a.length))if(!seen.has(j)&&a[j]===a[i]){group.push(j);seen.add(j)}
  if(group.length>=min)out.push(group)
 }
 return out
}
function hFall(a,w,holes,fixed,types){
 for(let x=0;x<w;x++){
  const col=hList(a.length/w).map(y=>y*w+x).filter(i=>!fixed.includes(i)).reverse()
  const vals=col.filter(i=>!holes.includes(i)).map(i=>a[i])
  col.forEach((i,j)=>a[i]=vals[j]??rnd(types))
 }
}
function hWays(a){
 let pay=0,lit=[]
 for(let v=0;v<6;v++){
  let n=1,run=[]
  for(let x=0;x<5;x++){
   const col=hCol(x).filter(i=>a[i]===v||a[i]===6)
   if(!col.length)break
   n*=col.length;run.push(col)
  }
  if(run.length>=3&&run.flat().some(i=>a[i]===v)){pay+=n*[0,0,0,.25,.5,1][run.length];lit.push(...run.flat())}
 }
 return {pay,lit:[...new Set(lit)]}
}
function hBase(k,preview=false){
 const n=k===9?30:k===10?42:20
 if(n===20&&!preview)return hDraw(true)
 return hList(n).map(()=>!preview&&rnd(n*2)===0?7:rnd(6))
}
function hBaseScore(k,a){
 let groups
 if(k===9)groups=hList(6).map(v=>a.flatMap((x,i)=>x===v?[i]:[])).filter(ids=>ids.length>=8).map(ids=>({ids,n:ids.length-6}))
 else if(k===10)groups=hGroups(a,7,5).map(ids=>({ids,n:ids.length-4}))
 else if(k===1||k===15){
  const r=hWays(a)
  groups=r.pay?[{ids:r.lit,n:r.pay}]:[]
 }else return hScore(a,k%3)
 return {groups,pay:groups.reduce((n,r)=>n+r.n,0),lit:groups.flatMap(r=>r.ids)}
}
function hInput(k,s){
 if(k===10)return hList(42).map(i=>s.beats[i]?6:rnd(5))
 if(k===9)return hList(30).map(()=>rnd(6))
 if(k===16||k===17)return hList(20).map(i=>s.tokens[i]?(k===16?1:0):-1)
 const a=hDraw()
 if(k===5||k===15)for(let i=0;i<20;i++)if(k===5?i<15-5*s.level:i<5&&!s.keep.includes(i))a[i]=-1
 if(k===11)for(const i of s.keep)a[i]=1
 if(k===18&&!s.t)a[7]=6
 if(k===18)for(const i in s.worlds[0])a[i]=6
 return a
}
function hVisualState(s){return {left:s.left,t:s.t,sum:s.sum,level:s.level,keep:s.keep.slice(),bank:s.bank.slice(),locks:{...s.locks},worlds:s.worlds.map(w=>({...w})),beats:{...s.beats},tokens:{...s.tokens},mode:s.mode}}
function hStep(k,a,s,pick=0){
 const t=s.t++,frames=[],pos=v=>a.flatMap((x,i)=>x===v?[i]:[]),fill=(ids,v=6)=>ids.forEach(i=>a[i]=v)
 s.left--
 const scene=(msg,lit=[],pay=0,tags={},motion='pop',boards=null)=>{
  frames.push({a:a.slice(),msg,lit:[...new Set(lit)],pay,tags:{...tags},motion,boards,state:hVisualState(s)})
 }
 function score(label,mode=k%3,m=1,extra=0,tags={}){
  const r=mode===3?hWays(a):hScore(a,mode)
  scene(label+(m>1?' · ×'+m:''),r.lit,r.pay*m+extra,tags,'score')
  return r
 }
 const badges=(ids,text)=>Object.fromEntries(ids.map(i=>[i,text]))
 const nums=obj=>Object.keys(obj).map(Number)
 const amounts=obj=>Object.fromEntries(Object.entries(obj).map(([i,v])=>[i,'×'+v]))
 switch(k){
 case 0:{
  const hits=pos(0);s.sum+=hits.length
  const tier=Math.min(5,1+Math.floor(s.sum/4)),solo=tier>s.level
  s.level=tier
  const wild=solo?hits.slice(0,2):[]
  fill(wild);scene('Amplificador '+s.sum+' · nivel '+tier,hits,0,badges(wild,'SOLO'),'wave')
  const r=score('Acorde',0,tier)
  if(solo&&r.pay){const remix=r.lit.filter(i=>!wild.includes(i));for(const i of remix)a[i]=rnd(6);score('Bis con WILD fijos',0)}
  break
 }
 case 1:{
  const row=hRow(rnd(4)),ids=(pick?row.reverse():row).slice(0,s.level+1)
  fill(ids,2);scene('Alud · nivel '+s.level,ids,0,{},'rain')
  const r=score('Rutas desde la izquierda',3)
  if(r.pay||pos(2).length>=5)s.level=Math.min(4,s.level+1)
  break
 }
 case 2:{
  const anchors=nums(s.locks);fill(anchors)
  if(!anchors.length)a[12]=6
  const r=score('Vuelo · '+anchors.length+' plumas fijas',1,1,0,Object.fromEntries(nums(s.locks).map(i=>[i,'N'+s.locks[i]])))
  const winners=r.lit.filter(i=>a[i]===6)
  let grow=false
  for(const i of winners){
   s.locks[i]=(s.locks[i]||0)+1
   if(s.locks[i]===2&&i>=5&&!s.locks[i-5]){s.locks[i-5]=1;grow=true}
  }
  if(grow&&s.t+s.left<10)s.left++
  if(winners.length){fill(nums(s.locks));scene(grow?'El ala crece · '+s.left+' giros restantes':'Plumas fijadas',nums(s.locks),0,Object.fromEntries(nums(s.locks).map(i=>[i,'N'+s.locks[i]])),'wave')}
  break
 }
 case 3:{
  if(!t)s.keep=[pick*2]
  const rockets=pos(4).filter(i=>!s.keep.includes(i%5));s.sum+=rockets.length
  if(s.sum>=6&&s.keep.length<3&&!s.keep.includes(pick*2)){s.keep.push(pick*2);s.sum-=6}
  const shield=s.keep.flatMap(hCol);fill(shield)
  scene('Escudos '+s.keep.length+' · combustible '+s.sum,shield,rockets.length*.5,{},'flip')
  score('Órbita',0);break
 }
 case 4:{
  const ids=hPaths[pick+4].filter(i=>a[i]===2);fill(ids)
  const r=score('Ruta '+(pick?'sur':'norte'),1,1,ids.length)
  s.sum+=ids.length+r.groups.length
  scene('Caravana · '+s.sum+' cofres',ids,0,{},'wave')
  if(!s.left){const loot=hList(Math.min(20,s.sum)).map(()=>1+rnd(4));scene('Apertura de cofres',hList(loot.length),loot.reduce((u,v)=>u+v,0),amounts(loot),'flip')}
  break
 }
 case 5:{
  const vein=pos(0);s.sum+=vein.length
  scene('Mena · '+s.sum+' cristales',vein,0,badges(pos(-1),'ROCA'),'rain')
  if(s.sum>=3&&s.level<3){
   s.sum-=3;s.level++;const opened=hRow(3-s.level)
   for(const i of opened)a[i]=rnd(6)
   scene('Galería abierta',opened,0,badges(pos(-1),'ROCA'),'flip')
  }
  const split=pos(0).slice(0,2);fill(split)
  score('Fractura',0,split.length+1,0,badges(pos(-1),'ROCA'));break
 }
 case 6:{
  const mirrored=hList(20).filter(i=>pick?i%5<2:i%5>2)
  for(const i of mirrored)a[i]=a[i+4-2*(i%5)]
  scene(pick?'Reflejo derecho':'Reflejo izquierdo',mirrored,0,{},'flip')
  const block=hRow(t%4),crush=block.filter(i=>a[i]===a[block[2]])
  if(crush.length>=3){s.level=Math.min(4,s.level+1);fill(crush)}
  scene('Prensa lunar · ×'+s.level,crush,0,badges(crush,'×'+s.level),'rain')
  score('Eclipse',0,s.level);break
 }
 case 7:{
  const orbs=pos(0);for(const i of orbs)s.bank[i%5]++
  const tags=()=>Object.fromEntries(s.bank.map((v,i)=>[i,'+'+v]))
  scene('Orbes por columna',orbs,0,tags(),'orbit')
  for(const x of hList(5))if(s.bank[x]&&hCol(x).some(i=>a[i]===3)){
   const charge=s.bank[x];s.bank[x]=0
   scene('Sello '+(x+1)+' · descarga',hCol(x),charge,tags(),'rain')
  }
  score('Templo',1,1,0,tags());break
 }
 case 8:{
  const roll=()=>1+rnd(6),dice=[roll(),roll(),roll(),roll()],d=[dice[0]+dice[1],dice[2]+dice[3]],win=d[pick]>d[1-pick]
  const ids=[5,6,8,9];scene('Babor '+d[0]+' · Estribor '+d[1],ids,0,Object.fromEntries(ids.map((i,j)=>[i,'D'+dice[j]])),'orbit')
  if(win){const col=hCol(4*pick);fill(col);scene('¡Abordaje! · columna WILD',col,0,{},'wave')}
  score(win?'Victoria':d[0]===d[1]?'Empate':'Retirada',0,win?2+rnd(3):1,d[0]===d[1]?1:0);break
 }

 case 9:{
  if(!t){s.mode=pick;if(pick)s.left=3}
  for(let wave=1;wave<=6;wave++){
   const groups=hList(6).map(pos).filter(ids=>ids.length>=8),ids=groups.flat()
   if(!ids.length){if(wave===1)scene('Sin bandada de ocho');break}
   scene('Bandada '+wave+' · '+ids.length+' piezas',ids,groups.reduce((n,g)=>n+g.length-6,0)*(s.mode?wave+1:1),{},'pop')
   hFall(a,6,ids,[],6);scene('Nueva caída',ids,0,{},'rain')
  }
  break
 }
 case 10:{
  for(let wave=1;wave<=8;wave++){
   const clusters=hGroups(a,7,5)
   if(!clusters.length){if(wave===1)scene('Sin grupo de cinco',[],0,amounts(s.beats));break}
   const used=new Set(),holes=clusters.flat()
   let prize=0
   for(const group of clusters){
    const nearby=nums(s.beats).filter(i=>hNear(i,7,42).some(j=>group.includes(j)))
    nearby.forEach(i=>used.add(i))
    prize+=(group.length-4)*Math.max(1,nearby.reduce((v,i)=>v+s.beats[i],0))
   }
   scene('Pulso '+wave+' · '+clusters.length+' grupos',holes,prize,amounts(s.beats),'pop')
   for(const i of used){
    const dest=hNear(i,7,42).find(j=>holes.includes(j)&&!s.beats[j])
    if(dest===undefined)continue
    s.beats[dest]=Math.min(9,s.beats[i]+1);delete s.beats[i];holes.push(i);a[dest]=6
   }
   hFall(a,7,holes,nums(s.beats),5)
   scene('Rebote · '+used.size+' amplificadores',nums(s.beats),0,amounts(s.beats),'rain')
  }
  break
 }
 case 11:{
  const shells=pos(1),symbol=[0,2,3,4,5][rnd(5)]
  const drift=s.keep.length>0
  s.keep=shells.filter(i=>i<15).map(i=>i+5)
  s.level=drift?Math.min(4,s.level+1):1
  scene('Marea · '+shells.length+' conchas',shells,0,badges(shells,'?'),'wave')
  fill(shells,symbol);scene('Revelación',shells,0,{},'flip')
  score('Resaca',2,s.level,symbol===2?shells.length*2:0);break
 }
 case 12:{
  const honey=pos(5);s.sum+=honey.length
  const size=Math.min(3,1+Math.floor(s.sum/6)),nest=hList(size).flatMap(y=>hList(size).map(x=>16+x-5*y))
  scene('Miel '+s.sum,honey,0,{},'wave')
  fill(nest);scene('Nido '+size+' × '+size,nest,0,{},'pop')
  score('Brote',0);break
 }
 case 13:{
  const ice=hCol(pick).filter(i=>[2,5].includes(a[i]));s.sum+=ice.length
  s.level=Math.min(4,1+Math.floor(s.sum/3))
  const wing=hCol(pick).slice(-s.level);fill(wing)
  score('Vuelo · tamaño '+s.level,1,1,ice.length)
  if(s.level>s.keep.length+1||!s.left){
   const prize=s.level*(1+rnd(3));s.keep.push(prize)
   scene('Regalo de invierno',wing,prize,badges([wing[0]],'+'+prize+'×'),'flip')
  }
  break
 }
 case 14:{
  const slash=(pick?[15,11,7,3]:[0,6,12,18]).filter(i=>a[i]===4)
  for(const i of slash){const row=hRow(Math.floor(i/5));fill(row,4);scene('Corte '+(pick?'ascendente':'descendente'),row,1,{},'wave')}
  s.sum+=slash.length
  if(s.sum>=3){s.sum-=3;const j=1+rnd(3);fill(hCol(j));scene('Contraataque',hCol(j),0,{},'flip')}
  score('Cadena '+s.sum+'/3',2,slash.length>=2?2:1);break
 }
 case 15:{
  const unlock=pos(4).map(i=>i%5).filter(x=>!s.keep.includes(x))
  for(const x of new Set(unlock)){s.keep.push(x);a[x]=6}
  scene('Rejas abiertas '+s.keep.length+'/5',unlock,0,badges(pos(-1),'REJA'),'flip')
  score('Fuga',3,s.keep.length===5?2:1,0,badges(pos(-1),'REJA'));break
 }
 case 16:case 17:{
  const paint=k===16
  const slots=paint?20:Math.min(20,10+5*Math.floor(nums(s.tokens).length/4))
  const empty=hList(slots).filter(i=>!s.tokens[i])
  const count=!t?(paint?5:3):rnd(100)<(paint?40:48)?1+rnd(2):0
  const added=[]
  while(added.length<count&&empty.length){
   const i=empty.splice(rnd(empty.length),1)[0]
   added.push(i);a[i]=paint?1:0;s.tokens[i]=1+rnd(4)
  }
  if(added.length)s.left=3
  if(nums(s.tokens).length===20)s.left=0
  const tags=()=>({...amounts(s.tokens),...badges(hList(20).slice(slots),'CERRADO')})
  const lives=s.left+(s.left===1?' vida':' vidas')
  scene((paint?'Pintura':'Engranajes')+' · '+lives,added,0,tags(),paint?'pop':'flip')
  if(!paint&&t&&added.length){
   const i=added[0],near=nums(s.tokens).filter(j=>j!==i&&j%5===i%5)
   if(t%2===0){for(const j of near)s.tokens[j]+=2}
   else s.tokens[i]+=near.reduce((v,j)=>v+s.tokens[j],0)
   scene(t%2===0?'Mejora +2 por vecino vertical':'Recolector vertical',[i,...near],0,tags(),'orbit')
  }
  const values=hList(5).map(x=>hCol(x).reduce((n,i)=>n+(s.tokens[i]||0),0))
  const sum=values.reduce((n,v)=>n+v,0)
  scene((paint?'Columnas '+values.join(' · '):'Reserva '+sum+'×')+' · '+lives,nums(s.tokens),s.left?0:sum,tags(),'score')
  break
 }
 case 18:{
  const grids=[],hit=[],labels={}
  let pay=0,keys=0
  s.worlds.forEach((locks,b)=>{
   const grid=b?hDraw():a.slice()
   for(const i in locks)grid[i]=6
   for(let i=0;i<20;i++){
    if(grid[i]===6&&!locks[i])locks[i]=2+rnd(2)
    if(grid[i]===2)keys++
    if(locks[i])labels[b*20+i]='×'+locks[i]
   }
   grids.push(grid)
   for(const group of hScore(grid,0).groups){
    const multiplier=group.ids.reduce((v,i)=>v+(locks[i]||0),0)
    pay+=group.n*Math.max(1,multiplier);hit.push(...group.ids.map(i=>20*b+i))
   }
  })
  s.sum+=keys
  const unlock=s.sum>=5&&s.worlds.length<4&&s.left>0
  if(unlock){s.sum-=5;s.worlds.push({...s.worlds[0]})}
  scene(grids.length+(grids.length===1?' órbita · ':' órbitas · ')+(unlock?'nueva órbita en el próximo giro':s.worlds.length<4?s.sum+'/5 planetas':'flota completa'),hit,pay,labels,'orbit',grids);break
 }
 case 19:{
  const route=hPaths[4+pick],ice=route.filter(i=>a[i]===2)
  s.sum+=ice.length
  const x=route[(s.sum+t)%5]%5
  const rise=hCol(x).slice(-(1+s.sum%4))
  for(const i of rise.slice().reverse()){a[i]=6;scene('Ascenso · columna '+(x+1),[i],0,{},'wave')}
  if(rise.length===4){s.level=Math.min(4,s.level+1);s.sum=0}
  score('Altitud',1,s.level);break
 }
 default:throw Error('Bono desconocido')
 }
 return frames
}

