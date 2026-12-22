// Acciones en coordenadas del tablero. Las animaciones no alteran el sorteo.
function vTheatre(k,s,f){
 const m=$('matrix'),box=m.getBoundingClientRect(),cells=m.querySelectorAll('.cell')
 const xy=i=>{const b=cells[i].getBoundingClientRect();return [(b.left+b.width/2-box.left)*100/box.width,(b.top+b.height/2-box.top)*100/box.height]}
 const tone=(from,to,d=.25,wave='sine',delay=0)=>note(from,d,.036,wave,delay,to)
 const flight=(v,points,size=19,ms=680,delay=0)=>{
  if(calm())return
  const el=document.createElement('div')
  el.className='vFlight';el.style.width=size+'%';el.style.left='0';el.style.top='0';el.innerHTML=vIcon(g,v);m.append(el)
  const frames=points.map(([x,y,r=0,scale=1],j)=>({transform:'translate3d('+x*box.width/100+'px,'+y*box.height/100+'px,0) translate(-50%,-50%) rotate('+r+'deg) scale('+scale+')',opacity:j===0?0:1}))
  const anim=vMotion(el.animate([...frames,{...frames.at(-1),opacity:0}],{duration:ms,delay,fill:'both',easing:'ease-in-out'}))
  anim.onfinish=()=>el.remove()
 }
 const fire=(v,from,to,delay=0)=>flight(v,[from,[(from[0]+to[0])/2,Math.min(from[1],to[1])-6,20],to],16,580,delay)
 const burst=(v,n=4)=>vRange(n).forEach(j=>fire(v,[50,50],[12+j*76/(n-1),j%2?81:22],j*38))
 const cross=(a,b)=>{flight(a,[[0,40,-45],[42,50,12],[32,60,-14]],29);flight(b,[[100,40,35],[58,50,-14],[68,60,30]],29)}
 switch(k){
 case 0:
  if(s.power===2){burst(4);tone(90,550)}else{f.hot.slice(0,4).forEach((i,j)=>fire(f.boards[0][i],xy(i),[93,35],j*63));tone(190,38,.38,'triangle')}
  break
 case 1:
  if(f.hot.length){const target=xy(f.hot[0]);f.hot.slice(1).forEach(i=>fire(4,xy(i),target));tone(390,660);tone(550,780,.2,'triangle',.16)}
  break
 case 11:{
  const v=f.choice,src=[12+25*v,0]
  for(const i of vRange(20).filter(i=>f.boards[0][i]===v||f.boards[0][i]===6).slice(0,5))fire(v,src,xy(i))
  tone(110+65*v,520+130*v,.4,'triangle');break}
 case 2:case 17:
  for(const j of [0,1,2]){let v=k===17?[1,3,4][j]:j,i=f.boards[0].indexOf(v);if(i>=0)fire(v,xy(i),[8,25+j*25],j*80)}
  tone(k===2?330:k===11?150:610,k===11?60:870,.3,'sine');break
 case 3:
  if(f.hot.length){const p=xy(f.hot[0]);f.hot.slice(1).forEach(i=>fire(3,xy(i),p));flight(6,[[...p,0,.3],[...p,360,1.6],[...p,360,1]],20);tone(150,920)}
  break
 case 19:
  for(const i of f.hot.filter(i=>f.boards[0][i]===6))flight(6,[[xy(i)[0],100,0,.1],xy(i)],16,490)
  tone(190+s.t*45,350+s.t*60);break
 case 4:case 15:{
  const n=k===4?s.n%5:k===15?s.m:s.t
  const x=k===19?50:12+17*n,y=k===19?90-n*10:40+20*(n%2)
  flight(k===4?0:k===15?2:4,[[x-10,y+22,0,.4],[x,y-10,-10],[x,y,0,1.2]],25)
  tone(210+n*35,440+n*60,.36,'triangle');break}
 case 5:cross(0,1);tone(1180,120,.24,'sawtooth');break
 case 6:if(f.title.startsWith('Truco')){const x=20+30*(f.rail.length-1);flight(5,[[50,100,0,.2],[x,40,360,1.4],[x,55]],25);tone(430+f.rail.length*155,920);break}
  flight(f.title.includes('Salto')?8:0,[[50,88,0,.4],[50,22,180],[50,45,360]],29);tone(330,1200,.21);break
 case 7:{
  const j=f.boards[0].findIndex((v,i)=>v===6&&f.hot.includes(i))
  if(j>=0&&f.title.startsWith('Titán')){
   const size=f.title.includes('3')?3:2,pts=f.hot.slice(0,size*size).map(xy)
   const x=vSum(pts.map(a=>a[0]))/pts.length,y=vSum(pts.map(a=>a[1]))/pts.length
   flight(0,[[x,0,0,.45],[x,y,0,1.08],[x,y]],size*20,950);tone(190,32,.55,'triangle')
  }break}
 case 8:
  for(let j=0;j<2*parseInt(f.title);j+=2)fire(3,xy(f.hot[j]),xy(f.hot[j+1]),j*26)
  tone(830,220);tone(220,830,.23,'triangle',.18);break
 case 9:
  s.belt.forEach((v,j)=>{if(v)flight(Math.log2(v),[[10+j*20+(f.choice?-20:20),86],[10+j*20,80,180],[10+j*20,80,360]],16,540,j*41)})
  tone(290,610,.11);break
 case 10:
  if(f.hot.length){fire(2,[50,0],xy(f.hot[0]));tone(240,105,.18,'square')}
  if(f.title.includes('abierta'))burst(3);break
 case 12:
  if(f.gravity!=null){
   tone(530,125,.25,'triangle')
  }else if(f.title.includes('Reacción')){for(const i of f.hot.slice(0,6))fire(f.boards[0][i],xy(i),[50,50]);tone(630,50,.4)}break
 case 13:if(f.title.startsWith('Columna')){cross(0,1);tone(700,200,.16,'triangle');tone(1450,900,.23,'sine',.17)}break
 case 14:for(const i of f.hot.slice(0,6))fire(4,[50,60],xy(i));tone(480,450,.14,'square');break
 case 16:tone(800,1150,.13);break
 case 18:{
  const scale=75/Math.max(s.n,s.m,8)
  for(let j=0;j<2;j++){let x=10+(j?s.m:s.n)*scale,y=35+30*j;flight(j?8:0,[[s.lastX?.[j]??10,y],[(x+(s.lastX?.[j]??10))/2,y-4],[x,y]],22,850)}
  s.lastX=[10+s.n*scale,10+s.m*scale];tone(70,f.choice?460:185,.48,'triangle');break}
 }
}

// Texturas filtradas independientes del generador de premios.
let vNoise
function vTexture(k,f){
 if(typeof audioBus==='undefined'||!audioBus||state.mute||!ctx)return
 if(!vNoise||vNoise.sampleRate!==ctx.sampleRate){
  vNoise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
  const samples=vNoise.getChannelData(0)
  let seed=127
  for(let i=0;i<samples.length;i++){seed=(Math.imul(1664525,seed)+1013904223)>>>0;samples[i]=seed/2147483648-1}
 }
 function sweep(from,to,duration,amp,delay=0,q=1){
  const src=ctx.createBufferSource(),eq=ctx.createBiquadFilter(),gain=ctx.createGain(),t=ctx.currentTime+delay
  src.buffer=vNoise;eq.type='bandpass';eq.Q.value=q
  eq.frequency.setValueAtTime(from,t);eq.frequency.exponentialRampToValueAtTime(to,t+duration)
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(amp,t+Math.min(.055,duration*.12));gain.gain.exponentialRampToValueAtTime(.0001,t+duration)
  src.connect(eq);eq.connect(gain);gain.connect(audioBus);src.start(t);src.stop(t+duration+.01)
 }
 function metal(p,t){
  sweep(4300,850,.12,.09,t)
  ;[1,2.71,4.13].forEach((ratio,j)=>note(p*ratio,.44-j*.08,.025/(j+1),'sine',t))
 }
 switch(k){
 case 0:sweep(820,65,.62,.3);note(126,.48,.075,'sine',.03,36);break
 case 1:metal(363,0);metal(270,.19);sweep(2700,420,.55,.09,.23);break
 case 2:case 3:case 17:
  for(let i=0;i<3;i++){const p=(k===2?290:k===3?120:460)*(1+.35*i);note(p,.13,.038,'sine',i*.115,p*2.5)}
  if(k===17&&f.pay)metal(870,.32);break
 case 4:sweep(320,1800,.7,.11);sweep(2300,440,.41,.065,.36);break
 case 5:sweep(4100,145,.3,.11,0,5);break
 case 6:sweep(850,4100,.4,.05);if(f.title.includes('Truco'))metal(721,.21);break
 case 7:if(f.title.startsWith('Titán')){sweep(620,60,.66,.34,.22);note(170,.41,.1,'sine',.28,39)}break
 case 8:sweep(190,4500,.54,.12,0,4);sweep(3900,170,.4,.12,.24,4);break
 case 9:for(let i=0;i<4;i++)sweep(2800,640,.073,.14,i*.11);break
 case 10:metal(f.hot.length?610:208,0);if(f.hot.length)metal(814,.13);break
 case 11:sweep([420,1570,180,3600][f.choice],110,.68,.22);break
 case 12:sweep(f.gravity==null?1380:150,f.gravity==null?135:2400,.48,.13);break
 case 13:if(f.title.startsWith('Columna')){metal(381,.05);metal(492,.14)}break
 case 14:for(let i=0;i<Math.min(9,f.hot.length);i++)sweep(5600,200,.035,.15,.056*i);break
 case 15:sweep(2100,490,.5,.09);note(930,.19,.025,'sine',.15,1250);break
 case 16:if(f.route)f.route.forEach((x,i)=>sweep(2300+x*160,900,.06,.075,i*.145));break
 case 18:sweep(110,f.choice?1100:390,.82,.29);note(48,.69,.035,'sawtooth',0,f.choice?148:87);break
 case 19:metal(320,.03);metal(480,.26);break
 }
}
function vAccent(k,s,f){
 const [hz,wave,gap,seq]=[
 [82,'triangle',.13,[0,-5,-12]],[185,'triangle',.095,[0,12,0,7]],
 [523,'sine',.115,[0,7,12,16]],[247,'sine',.052,[0,1,8,9,16]],
 [392,'triangle',.1,[0,4,7]],[116,'sine',.18,[12,1,12]],
 [311,'triangle',.103,[0,3,6,9]],[98,'triangle',.12,[7,0,-7]],
 [415,'sine',.095,[0,12,7,19]],[660,'sine',.075,[0,4,12]],
 [147,'triangle',.085,[0,7,0]],[165,'triangle',.17,[0,7,12]],
 [330,'sine',.092,[19,12,7,0]],[196,'triangle',.108,[0,0,7,12]],
 [220,'sine',.064,[0,1,0,-6]],[294,'triangle',.143,[0,5,9]],
 [784,'sine',.084,[0,7]],[440,'sine',.14,[0,3,10,14]],
 [92,'triangle',.068,[0,4,7,11,14]],[233,'sine',.13,[0,7,14,19]]
 ][k]
 vTexture(k,f)
 const power=f.pay>0||f.hot.length>0
 const motif=power?seq:seq.slice(0,1)
 motif.forEach((n,j)=>{
  const pitch=hz*2**((n+(k===19?s.t:k===11?2*f.choice:0))/12)
  note(pitch,gap*2.3,power?.026:.013,wave,j*gap,pitch*(k===3?1.4:k===14?.78:1))
 })
 if(calm())return
 const m=$('matrix'),cells=m.querySelectorAll('.cell')
 function pulse(i,delay=0){
  cells[i]?.animate([{boxShadow:'inset 0 0 0 transparent'},{boxShadow:'inset 0 0 26px var(--accent),inset 0 0 0 2px white'},{boxShadow:'inset 0 0 0 transparent'}],{duration:480,delay})
 }
 if(k===5) vRange(20).filter(i=>(i%5>=3)===!!f.choice).forEach(i=>pulse(i,Math.floor(i/5)*65))
 if(k===13&&f.title.startsWith('Columna'))f.hot.forEach((i,j)=>pulse(i,j*62))
 if(k===14)f.hot.forEach(i=>pulse(i,48*(Math.abs(2-i%5)+Math.abs(2-Math.floor(i/5)))))
 if(k===7&&f.title.startsWith('Titán'))m.animate([{translate:'0 -5px'},{translate:'0 8px'},{translate:'0 -3px'},{translate:'0 0'}],{duration:270,delay:310})
 if(k===10&&f.title.includes('abierta'))m.querySelector('section:last-child')?.animate([{transform:'perspective(600px) rotateY(-85deg)',opacity:.2},{transform:'none',opacity:1}],{duration:610})
 if(k===1&&f.hot.length)f.hot.forEach((i,j)=>pulse(i,Math.min(j*36,280)))
}
