// RasWin · Bonos de comodines (giros gratis automáticos, al estilo de las tragamonedas actuales).
//  0 Rey Solar ......... Soles pegajosos: cada comodín que cae en los rodillos 2-4 se queda hasta el final con ×2 o ×3; en una línea los multiplicadores se suman.
//  4 Dragón Imperial ... Columnas de jade: un dragón que cae en los rodillos 2-4 convierte su columna entera en comodín y se queda hasta el final.
// 11 Cerezas de Fuego .. Línea de fuego: una fila comodín baja un paso por giro y después una columna comodín cruza el tablero.
// 17 Furia del Fiordo .. Lobos errantes: los lobos comodín avanzan una columna a la izquierda en cada giro hasta salir del tablero.
// El núcleo (WB) es puro: lo usan la partida y el simulador que fija el multiplicador de bono (BM) para conservar el RTP.
const WB={
 0:{spins:8,name:'Soles pegajosos',
  init:()=>({held:{}}),
  step(st,i){const b=fresh(),neu=[]
   for(const idx in st.held)b[idx]=-1
   for(let y=0;y<3;y++)for(let x=1;x<=3;x++){const idx=y*5+x;if(st.held[idx]===undefined&&Math.random()<WB_P[0]){st.held[idx]=Math.random()<.7?2:3;b[idx]=-1;neu.push(idx)}}
   return{b,neu}},
  pay(st,a){let pay=0;const groups=[]
   for(const p of LINES0){const s=a[p[0]];let n=1;while(n<5&&(a[p[n]]===s||a[p[n]]===-1))n++
    if(n<3)continue;const ids=p.slice(0,n),m=ids.reduce((t,i)=>t+(a[i]===-1?st.held[i]:0),0)||1
    const v=PAY0[n]*(TIER[0]?.[s]??1)*m;groups.push({n:v,ids});pay+=v}
   return{pay,groups,lit:[...new Set(groups.flatMap(x=>x.ids))]}}},
 4:{spins:6,name:'Columnas de jade',
  init:()=>({reels:[]}),
  step(st,i){const b=fresh(),neu=[],col=x=>[0,1,2,3].map(y=>y*5+x)
   const add=x=>{st.reels.push(x);neu.push(...col(x))}
   if(i===1)add(1+rnd(3))
   else for(const x of [1,2,3])if(!st.reels.includes(x)&&Math.random()<WB_P[4])add(x)
   neu.forEach(j=>b[j]=-1);st.reels.forEach(x=>col(x).forEach(j=>b[j]=-1))
   return{b,neu,land:neu.length?neu.filter((_,k)=>k%4===0).map(j=>j+5*rnd(4)):[]}},
  pay:(st,a)=>evaluateGrid(4,a)},
 11:{spins:8,name:'Línea de fuego',
  init:()=>({}),
  step(st,i){const b=fresh().map(v=>v===5?rnd(5):v)
   // Cada giro cae una fila o una columna comodín al azar (a veces dos a la vez) y puede caer algún premio ×N flotante
   const mk=k=>k<4?[0,1,2,3].map(x=>k*4+x):[0,1,2,3].map(y=>y*4+k-4)
   let k=rnd(8);while(k===st.last)k=rnd(8)
   st.last=k;let line=mk(k),dir=k<4?'right':'down'
   if(Math.random()<.22){let k2=rnd(8);while(k2===k)k2=rnd(8);line=[...new Set([...line,...mk(k2)])]}
   line.forEach(j=>b[j]=-1);st.line=line
   const r=Math.random(),n=r<.68?0:r<.9?1:r<.98?2:3,free=seq(16).filter(j=>!line.includes(j)),mults=[]
   for(let q=0;q<n&&free.length;q++){let t=Math.random()*(WB11_W.reduce((a,x)=>a+x[1],0)),v=2;for(const [val,w] of WB11_W){t-=w;if(t<0){v=val;break}}mults.push({cell:free.splice(rnd(free.length),1)[0],v})}
   st.mults=mults;st.mm=mults.reduce((a,m)=>a+m.v,0)
   return{b,neu:[],moving:line,dir,mults}},
  pay(st,a){const R3={4:1,3:.6,2:.4,1:.3,0:.24},R4={4:4,3:2.4,2:1.6,1:1.2,0:1};let pay=0;const groups=[]
   const scan=L=>{let i=0;while(i<=L.length-3){let v=null,j=i
     while(j<L.length){const c=a[L[j]];if(c===-1){j++;continue}if(c===5)break;if(v===null)v=c;else if(c!==v)break;j++}
     const n=j-i;if(n>=3&&v!==null){const s=v,val=(n===4?R4:R3)[s]||.3;groups.push({n:val,ids:L.slice(i,j)});pay+=val;i=j}else i++}}
   for(let y=0;y<4;y++)scan([0,1,2,3].map(x=>y*4+x));for(let x=0;x<4;x++)scan([0,1,2,3].map(y=>y*4+x))
   const mm=pay>0&&st.mm>1?st.mm:1
   if(mm>1)for(const gr of groups)gr.n*=mm
   return{pay:pay*mm*WB11_K,groups,lit:[...new Set(groups.flatMap(x=>x.ids))]}}},
 17:{spins:8,name:'Lobos errantes',
  init:()=>({wolves:[]}),
  step(st,i){const b=fresh().map(v=>v===5?rnd(5):v),moved=st.wolves.map(j=>j-1).filter(j=>j%5!==4&&j>=0),neu=[]
   st.wolves=moved
   if(i===1){const j=rnd(4)*5+4;st.wolves.push(j);neu.push(j)}
   else for(let y=0;y<4;y++){const j=y*5+4;if(!st.wolves.includes(j)&&Math.random()<WB_P[17]){st.wolves.push(j);neu.push(j)}}
   st.wolves.forEach(j=>b[j]=-1);return{b,neu,moving:moved,dir:'left'}},
  pay(st,a){const V={7:1.6,0:1.3,6:1,3:.8,2:.7,4:.6,1:.5};let pay=0;const groups=[]
   for(const s in V){const ok=i=>a[i]===+s||a[i]===-1,seen=new Set()
    for(let i=0;i<20;i++)if(a[i]===+s&&!seen.has(i)){const comp=[i];seen.add(i)
     for(let q=0;q<comp.length;q++){const c=comp[q],x=c%5,y=(c-x)/5
      for(const [dx,dy] of [[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+dx,Y=y+dy;if(X<0||X>4||Y<0||Y>3)continue;const j=Y*5+X;if(ok(j)&&!seen.has(j)){seen.add(j);comp.push(j)}}}
     if(comp.length>=3){const v=V[s]*comp.length*.2;groups.push({n:v,ids:comp});pay+=v}}}
   return{pay,groups,lit:[...new Set(groups.flatMap(x=>x.ids))]}}}
}
// Probabilidad de que aparezca un comodín nuevo (por casilla, por rodillo o por fila, según el bono)
const WB11_W=[[2,40],[3,28],[5,16],[10,9],[20,5],[50,2]],WB11_K=.27
const WB_P={0:.028,4:.03,17:.06}
const WB_TOP={0:0,11:0,17:7}
let wbState=null
function wildTile(v){
 const top=WB_TOP[g];if(top===undefined||v!==-1)return null
 if(typeof WB_ART!=='undefined'&&WB_ART[g])return '<img class="artSym wildArt" src="'+WB_ART[g]+'" alt="WILD">'
 return '<span class="wildTile">'+wbGlyph(top)+'<b>WILD</b></span>'
}
const wbGlyph=glyph
{const gl=glyph;glyph=function(v){if(wbState||v===-1){const t=wildTile(v);if(t)return t}return gl.apply(this,arguments)}}
function wbDecorate(){
 if(!wbState)return
 try{
 const cells=[...$('matrix').querySelectorAll('.cell')].filter(c=>!c.closest('.reelBox'))
 cells.forEach((c,i)=>{
  const held=wbState.heldIds.has(i);c.classList.toggle('held',held)
  if(g===0&&wbState.st.held?.[i]&&!c.querySelector('.wMul'))c.insertAdjacentHTML('beforeend','<i class="wMul">×'+wbState.st.held[i]+'</i>')
 })
 }catch(e){}
}
function wbMults(){
 const m=wbState?.st?.mults;if(!m||!m.length)return
 const cells=$('matrix').querySelectorAll('.cell')
 m.forEach((x,q)=>{const c=cells[x.cell];if(!c||c.querySelector('.mulFloat'))return
  c.insertAdjacentHTML('beforeend','<i class="mulFloat" style="--d:'+(q*.35)+'s">'+mulImg(x.v)+'</i>')})
}
async function wildBonus(id){
 const B=WB[id],st=B.init(),N=B.spins+scExtraSpins(id,board);let total=0
 wbState={st,heldIds:new Set()}
 try{
  announce(B.name+' · '+N+' giros gratis'+(N>B.spins?' (+'+(N-B.spins)+' por scatter extra)':''));await wait(500)
  for(let i=1;i<=N;i++){
   window.__spinTotal=N;await manualSpin(i)
   const before=new Set(wbState.heldIds),r0=B.step(st,i)
   board=r0.b
   // las casillas que ya eran comodín se quedan quietas mientras el resto gira
   const keep=new Set([...before].filter(j=>board[j]===-1&&!(r0.moving||[]).length))
   if(id===0||id===4)wbState.heldIds=keep
   else wbState.heldIds=new Set()
   reelPrev=null;displayBoard(board,[],'spin');if(id===11)wbMults();await wait(60)
   const cells=$('matrix').querySelectorAll('.cell')
   if(r0.moving&&r0.moving.length){
    const d=r0.dir==='down'?'translateY(-105%)':r0.dir==='right'?'translateX(-105%)':'translateX(105%)'
    r0.moving.forEach(j=>cells[j]?.animate([{transform:d,opacity:.35},{transform:'none',opacity:1}],{duration:(typeof gameDelay==="function"?gameDelay(520):520),easing:'cubic-bezier(.3,.7,.4,1)'}))
    if(id===17&&r0.moving.length)announce('Los lobos avanzan una columna')
   }
   if(r0.neu.length){
    await wait(120)
    r0.neu.forEach(j=>cells[j]?.animate([{transform:'scale(1.25)',filter:'brightness(2)'},{transform:'scale(1)',filter:'none'}],{duration:520,easing:'ease-out'}))
    sparks(14);cue('bonus')
    announce(id===0?'¡Sol pegajoso! Se queda hasta el final':id===4?'¡Columna de jade! Se queda hasta el final':'¡Lobo errante! Avanzará cada giro')
    await wait(650)
   }
   if(id===0||id===4){wbState.heldIds=new Set(seq(board.length).filter(j=>board[j]===-1));wbDecorate()}
   const r=scScale(id,B.pay(st,board))
   if(id===11&&st.mults?.length){announce(r.pay>0?'¡Premios flotantes! ×'+st.mm+' al premio de este giro':'Premios flotantes ×'+st.mm+' · sin premio este giro, no suman');sparks(10);cue('bonus');await wait(700)}
   if(r.pay>0){displayBoard(board,r.lit);wbDecorate();if(id===11)wbMults();await highlight(r,1,total);total+=r.pay}
   announce(B.name+' · giro '+i+'/'+N+' · total '+(+total.toFixed(2))+'×')
   await wait(250)
  }
 }finally{wbState=null}
 return total
}
