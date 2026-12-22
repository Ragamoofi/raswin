// RasWin · Extras de bono (cola de tareas)
// 1) Giros extra por scatter de más: cada scatter sobre el mínimo da +2 giros gratis.
//    Para no regalar ventaja, los pagos de esos bonos se escalan con SC_FACTOR (giros base / giros esperados),
//    medido por simulación del tablero de cada máquina. Así el retorno total queda igual.
// 2) Multiplicador legendario: muy rara vez, lo ganado en un bono con multiplicadores termina ×100, ×500 o ×1000.
//    Se compensa con RARE_KEEP: lo normal se paga ×RARE_KEEP, de modo que el valor esperado del bono no cambia.
const SC_EXTRA=2
// g → factor medido con 300.000 tableros por máquina (cuánto rinden de más los giros extra, en promedio)
const SC_FACTOR={0:.974,4:.956,17:.965,37:.964,38:.964,39:.964,40:.964,41:.964,42:.964,43:.964,44:.964,45:.964,48:.964,49:.964,50:.964,51:.964,52:.964,55:.964,56:.964}
function scCount(id,b){const sc=typeof scInfo==='function'&&scInfo(id);if(!sc||!b)return 0;return b.filter(v=>v===sc[0]).length}
function scExtraSpins(id,b){const sc=typeof scInfo==='function'&&scInfo(id);if(!sc)return 0;return Math.max(0,scCount(id,b)-sc[1])*SC_EXTRA}
function scScale(id,r){const f=SC_FACTOR[id]||1;if(f===1||!r)return r;r.pay*=f;(r.groups||[]).forEach(x=>{if(typeof x.n==='number')x.n*=f});return r}

const RARE_GAMES=new Set([0,20,26,29,31,37,42,43,45,48,55,56])
const RARE_P=[[1000,1/100000],[500,1/25000],[100,1/5000]]
const RARE_KEEP=(1-RARE_P.reduce((a,[m,p])=>a+m*p,0))/(1-RARE_P.reduce((a,[,p])=>a+p,0))
const RARE_CAP=10000
let rareHit=0
async function rareAdj(gain){
 rareHit=0
 if(!RARE_GAMES.has(g)||!(gain>0))return gain
 let r=Math.random(),m=0
 if(typeof window!=='undefined'&&window.RARE_FORCE){m=window.RARE_FORCE;window.RARE_FORCE=0}
 else for(const [x,p] of RARE_P){if(r<p){m=x;break}r-=p}
 if(!m)return gain*RARE_KEEP
 rareHit=m
 const out=Math.min(RARE_CAP,gain*m)
 if(typeof document!=='undefined'){
  cue('bonus');sparks(60)
  announce('¡MULTIPLICADOR LEGENDARIO ×'+m+'! · '+(+gain.toFixed(2))+'× → '+(+out.toFixed(2))+'×')
  document.body.classList.add('rareFlash');setTimeout(()=>document.body.classList.remove('rareFlash'),2600)
  await splash('×'+m,'MULTIPLICADOR LEGENDARIO')
  sparks(60)
 }
 return out
}

// 3) Dulce Explosión (id 3): bombas multiplicadoras en los giros gratis, al estilo "pagar en cualquier lugar".
//    Valor esperado del multiplicador del giro = 2,74, igual al del antiguo ×2…×9 por cascada (medido con 40.000 giros),
//    así el bono paga lo mismo en promedio.
const DE_BOMB_V=[[2,30],[3,22],[4,14],[5,10],[6,7],[8,6],[10,5],[12,2.5],[15,1.5],[20,1],[25,.5],[50,.3],[100,.2]]
const DE_BOMB_P=.2727
function bombRoll(){
 if(Math.random()>=DE_BOMB_P)return []
 const r=Math.random(),n=r<.6?1:r<.9?2:3,W=DE_BOMB_V.reduce((a,x)=>a+x[1],0)
 return Array.from({length:n},()=>{let x=Math.random()*W;for(const [v,w] of DE_BOMB_V){if((x-=w)<0)return v}return 2})
}
async function bombDrop(vals,hot,winning=[]){
 if(typeof document==='undefined'||typeof window!=='undefined'&&window.H)return
 const cells=[...$('matrix').querySelectorAll('.cell')],preferred=cells.map((_,i)=>i).filter(i=>!winning.includes(i)),pool=preferred.length>=vals.length?preferred:cells.map((_,i)=>i)
 const bu=typeof axUrl==='function'&&axUrl('escenas/3_bomba'),art=bu?'<img src="'+bu+'" alt="">':typeof artSymbol==='function'?artSymbol(3,7):''
 for(const v of vals){
  const c=cells[pool.splice(Math.floor(Math.random()*pool.length),1)[0]];if(!c)continue
  const b=document.createElement('div');b.className='mBomb'+(v>=20?' mBig':'');b.innerHTML=art+'<b>×'+v+'</b>';b.setAttribute('aria-label','Bomba '+v+' veces');c.append(b)
  if(typeof reelReduced!=='function'||!reelReduced())b.animate([{transform:'translateY(-180%) scale(.7)',opacity:0},{transform:'translateY(0) scale(1.08)',opacity:1,offset:.8},{transform:'none',opacity:1}],{duration:500,easing:'ease-out'})
 }
 cue('bonus');await wait(560)
}
// Lobo Boreal (Manada helada): cada huella trae su propio multiplicador, en veces la apuesta.
// Promedio 5× por huella y 200× extra por llenar las 20 (igual que antes: 0,5× por huella y 20× por llenar, con el ×10 del bono).
const WOLF_V=[1,2,3,5,10,20,50,100],WOLF_W=[30,24,16,13,10,4.5,1.6,.37],WOLF_FULL=200
function wolfRoll(){let r=Math.random()*WOLF_W.reduce((a,b)=>a+b,0);for(let i=0;i<WOLF_V.length;i++){r-=WOLF_W[i];if(r<0)return WOLF_V[i]}return 1}
function wolfVals(vals,fresh=[]){
 if(typeof document==='undefined')return
 const cells=[...$('matrix').querySelectorAll('.cell')]
 cells.forEach((c,i)=>{c.querySelector('.wVal')?.remove();const v=vals[i];if(!v)return
  const b=document.createElement('b');b.className='wVal'+(fresh.includes(i)?' wNew':'');b.innerHTML=mulImg(v);c.append(b)})
 window.__wolfSum=vals.reduce((x,y)=>x+(y||0),0);if(typeof triesSum==='function')triesSum()
}

// Multiplicador de bono variable: en los bonos de techo bajo, el multiplicador de bono se sortea
// alrededor de su valor normal (BM). Promedio igual al de antes (0,765·0,85+1,5·0,10+3·0,04+8·0,01 = 1,0).
const BM_BOOST=new Set([2,5,6,8,10,11,16,17,18,19,23,26,27]),BM_V=[.765,1.5,3,8],BM_P=[.85,.10,.04,.01]
function bmRoll(id){
 const b=BM[id]||1;if(!BM_BOOST.has(id)||b<=1)return b
 let r=Math.random();for(let i=0;i<BM_V.length;i++){r-=BM_P[i];if(r<0)return Math.round(b*BM_V[i]*10)/10}return b
}

// Tope de ganancia común (MAX WIN): ningún giro ni bono paga más de 10.000× la apuesta.
const MAX_WIN=10000
async function maxCap(t){
 if(!(t>MAX_WIN))return t
 // La pantalla de premio que viene a continuación se titula "MAX WIN" (ver fxTier en extras-late.js)
 if(typeof document!=='undefined'){window.__maxWin=true;document.body.classList.add('maxWin');setTimeout(()=>{window.__maxWin=false;document.body.classList.remove('maxWin')},15000)
  announce('MAX WIN · tope de '+MAX_WIN.toLocaleString('es-CL')+'× alcanzado')}
 return MAX_WIN
}
