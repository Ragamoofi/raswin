// Horizonte. Las reglas visibles y el manual se generan desde horizon-audit.json.
const hList=n=>Array.from({length:n},(_,i)=>i)
const hRow=y=>hList(5).map(x=>y*5+x),hCol=x=>hList(4).map(y=>y*5+x)
const hPaths=[...hList(4).map(hRow),[0,6,12,8,4],[15,11,7,13,19]]
function hScore(a,mode){
 const groups=[],add=(ids,n)=>groups.push({ids,n})
 if(mode===0){
 for(const path of hPaths){
 const v=path.map(i=>a[i]).find(v=>v!==6)
 const ids=[];for(const i of path){if(a[i]<0||a[i]===7||a[i]!==6&&a[i]!==v)break;ids.push(i)}
 if(ids.length>=3)add(ids,[0,0,0,2,5,12][ids.length])
 }
 }else if(mode===1){
 for(let v=0;v<6;v++){
 const ids=hList(20).filter(i=>a[i]===v||a[i]===6)
 if(ids.length>=7)add(ids,1+(ids.length-7)*.5)
 }
 }else{
 for(let x=0;x<5;x++){
 const ids=hCol(x),v=ids.map(i=>a[i]).find(v=>v!==6)
 if(v!==7&&ids.every(i=>a[i]===6||a[i]===v))add(ids,12)
 else for(let y=0;y<2;y++){
 const t=ids.slice(y,y+3),s=t.map(i=>a[i]).find(v=>v!==6)
 if(s!==7&&t.every(i=>a[i]===6||a[i]===s))add(t,2)
 }
 }
 }
 return {groups,pay:groups.reduce((s,r)=>s+r.n,0),lit:[...new Set(groups.flatMap(r=>r.ids))]}
}
function hDraw(base=false){return hList(20).map(()=>base&&rnd(40)===0?7:rnd(60)===0?6:rnd(6))}
const hRules=['Seis líneas, cuatro rectas y dos en V. Desde la izquierda, 3, 4 o 5 iguales pagan 2×, 5× o 12× por línea.','En cualquier lugar, 7 iguales pagan 1× y cada pieza adicional suma 0,5×. El comodín cuenta para cada tipo.','En cada columna, tres iguales consecutivos pagan 2×. Cuatro pagan 12× en lugar de los tríos.']
const hColors=['#ffac45','#74e6ff','#ffd664','#ff7496','#5eebc5','#d39cff']
const hArt=[0,5,3,1,2,1,5,2,2,3,3,4,3,5,2,5,5,5,1,5]
function hSymbol(k,v){
 if(k>=20&&k<40)return vIcon(37+k,v)
 if(v<0)return ''
 if(v===7)return specialSymbol([19,18,0,31,25,11,9,5,2,28,27,16,3,17,24,6,22,26,29,20][k],[2,1,3,9,4,5,5,1,6,3,2,0,7,5,0,0,2,5,5,8][k])
 if(v===6)return '<span class="sprite specialArt sheet2" role="img" aria-label="WILD" style="background-position:'+((k%16)%4)*100/3+'% '+Math.floor(k%16/4)*100/3+'%"></span>'
 return '<span class="sprite hIcon" style="background-position:'+v*20+'% '+hArt[k]*20+'%"></span>'
}
function hCover(k){return 'background-image:var(--hArt);background-size:500% 400%;background-position:'+k%5*25+'% '+Math.floor(k/5)*100/3+'%'}
horizons.forEach(([title,bonus,theme,detail],k)=>{
 const id=37+k
 const rule=k===9?'Tablero 6×5. Ocho o más iguales en cualquier lugar pagan su cantidad menos seis en múltiplos de apuesta.':k===10?'Tablero 7×6. Cada grupo conectado por lados de al menos cinco piezas iguales paga su tamaño menos cuatro en múltiplos de apuesta.':[1,15].includes(k)?'Vías desde la izquierda. El producto de coincidencias por columna en 3, 4 o 5 columnas paga 0,25×, 0,5× o 1× por vía. Se requiere un símbolo natural. Los WILD sustituyen piezas normales.':hRules[k%3]+' WILD sustituye cualquier símbolo salvo SCATTER.'
 const start=(k===16||k===17?'Tres vidas. ':k===9?'':hTurns[k]+' giros iniciales. ');names[id]=title;games[id]=[5,4,8,title,bonus,rule+' Tres o más SCATTER abren la ronda especial. '+start+detail,hColors[theme]]
 INFO[id]={win:rule,trig:'Tres o más símbolos de bono en cualquier posición.',bonus:start+detail}
 BUY[id]=[37,40,74,59,31,37,80,21,18,98,18,99,150,40,28,34,28,47,233,25][k]
})
// raíz, instrumento, pulso, intervalos del efecto y movimiento de la revelación
const hMusic=[
 [110,'sawtooth',282,[0,7,12,19],'skewX(-26deg) scaleY(.3)'],
 [247,'sine',465,[19,16,12,7,0],'translateY(-85%) rotate(22deg)'],
 [196,'triangle',380,[0,4,7,14],'translateY(80%) scale(.6)'],
 [82,'square',213,[12,0,19,7],'scaleX(.03)'],
 [147,'triangle',342,[0,3,7,3,12],'translateX(-80%) rotate(-35deg)'],
 [98,'triangle',258,[7,3,0,-12],'translateY(45%) scaleY(.1)'],
 [294,'sine',515,[0,7,12,7,0],'perspective(300px) rotateY(100deg)'],
 [165,'triangle',410,[0,1,5,8,12],'rotate(90deg) scale(.1)'],
 [123,'square',308,[0,0,7,12],'translateX(70%) rotate(175deg)'],
 [330,'sine',360,[0,12,4,16],'translateY(-55%) scale(.4,1.4)'],
 [220,'triangle',195,[0,7,10,14,17],'rotate(-38deg) scale(.35)'],
 [262,'sine',488,[0,3,10,15],'perspective(300px) rotateX(-95deg)'],
 [131,'triangle',335,[0,4,12],'scale(.05)'],
 [392,'sine',425,[12,7,9,4,0],'translateY(-60%) rotate(-80deg)'],
 [185,'sawtooth',225,[19,7,0],'skew(-55deg) translateX(50%)'],
 [87,'square',440,[0,-5,0,7],'translateY(-95%) scaleY(1.3)'],
 [233,'triangle',208,[0,3,10,7,15],'rotate(130deg) scale(.04)'],
 [156,'square',300,[0,12,0,12,19],'rotate(-240deg) scale(.65)'],
 [277,'sine',395,[0,7,14,21],'translate(45%,-50%) rotate(135deg)'],
 [175,'triangle',454,[0,5,7,12,17],'translate(-60%,70%) rotate(-15deg)']
]
function hReveal(k,cells,ids,factor,extra){
 const [root,wave,beat,steps,from]=hMusic[k]
 steps.forEach((n,i)=>{
  const hz=root*2**(n/12)
  note(hz,beat/1250,/square|saw/.test(wave)?.018:.055,wave,i*beat/4700,hz*(k===5?.48:k===9?1.6:1))
 })
 if(extra||factor>1)note(root*4,.48,.035,'sine',.34)
 if(calm())return
 ids.forEach((i,j)=>cells[i].animate([
  {transform:from,filter:'brightness(2.3)',opacity:.45},
  {transform:'scale(1.09)',filter:'brightness(1.4)',offset:.72},
  {transform:'none',filter:'none',opacity:1}
 ],{duration:390,delay:Math.min(260,j*13),fill:'backwards',easing:'ease-out'}))
}
