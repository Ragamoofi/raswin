const scoreTracks=[
 [174,'sine',420],[207,'triangle',335],[146,'triangle',255],[246,'sine',390],
 [164,'triangle',290],[110,'triangle',310],[220,'sine',245],[196,'triangle',445],
 [164,'triangle',345],[123,'sine',280],[185,'sine',372],[138,'triangle',270],
 [233,'triangle',240],[130,'sine',455],[155,'triangle',320],[116,'triangle',400],[207,'sine',260]]
function soundtrack(){return g>=37?hMusic[g-37]:g>=20?scoreTracks[g-20]:track[themeId()]}
const melodicModes=[[0,2,4,7,9,12,14,16],[0,1,5,7,8,12,13,17],[0,3,5,7,10,12,15,17],[0,4,6,7,11,12,16,18],[0,2,3,7,8,12,14,15]]
function motif(){
 if(g>=57&&g<=76)return vScores[g-57]
 const mode=melodicModes[g%5],step=1+Math.floor(g/5)
 return [0,2,4,1,3,5,4,2].map((v,i)=>mode[i===0?0:(v+step*(i%3))%8])
}
function metalHit(ok){
 note(152,.26,.15,'triangle',0,43)
 if(ok)[732,1187,1810,2940].forEach((hz,i)=>note(hz,.86-i*.12,.055/(i+1),'sine',.018))
}
function connectTargets(pane){
 const m=$('matrix'),buttons=[...pane.children]
 if([1,5,6,8,22].includes(g)){
  const values=[...new Set(board)].filter(v=>g!==1||v!==1)
  m.querySelectorAll('.cell').forEach((el,i)=>{
   const col=i%games[g][0],index=g===6&&buttons[0].textContent.includes('↔')?Math.floor(i/6):g===1||g===5?values.indexOf(board[i]):col
   const button=buttons[index]
   if(!button)return
   el.title=button.textContent;el.classList.add('tapTarget')
   el.onclick=()=>{if(button.isConnected)button.click()}
  })
  return
 }
 let nodes=m.querySelectorAll('.chestroom div,.pads b,.duel>*,.dial,.rail,.platter')
 if(g===28||g===24&&buttons[0]?.textContent.startsWith('Cuervo'))nodes=m.querySelectorAll('.cell:has(.numbered)')
 if(g===25)nodes=m.querySelectorAll('.cell.lit')
 if(![2,10,16,18,19,24,25,26,27,28].includes(g))return
 nodes.forEach((node,i)=>{
  const b=buttons[i];if(!b)return
  node.classList.add('tapTarget');node.title=b.textContent
  node.onclick=()=>{if(b.isConnected)b.click()}
 })
}
async function skillBeat(disco){
 let hits=0,count=disco?5:3,m=$('matrix')
 for(let i=0;i<count;i++){
  let duration=disco?1760-i*135:2000-i*110
  const art=disco?'<div class=platter><i></i><b></b></div>':'<div class=smith>'+glyph(3)+glyph(2)+'</div><div class=rail><i></i></div>'
  m.innerHTML='<div class="arena beat"><strong>'+(disco?'Compás ':'Golpe ')+(i+1)+' / '+count+'</strong>'+art+'<b>Aciertos '+hits+'</b></div>'
  let marker=m.querySelector(disco?'.platter i':'.rail i')
  let a=marker.animate(disco?[{transform:'scale(1)'},{transform:'scale(.1)'}]:[{left:'0%'},{left:'100%'}],{duration,direction:disco?'normal':'alternate',iterations:Infinity})
  if(disco){
   note(120,.23,.09,'sine',0,42)
   note(220*2**(i/12),.28,.06,'triangle',duration/2000)
  }
  await choose(disco?'Haz coincidir los dos anillos':'Pulsa dentro de la zona iluminada',[disco?'Marcar ritmo':'Forjar'])
  a.pause()
  const ok=Math.abs((a.currentTime%duration)/duration-.5)<=.14
  marker.style.backgroundColor=ok?'#63ffc7':'#ff506c'
  if(disco)note(ok?440*2**(i/12):104,.52,.09,'sine',0,ok?880:65)
  else{
   metalHit(ok)
   m.querySelector('.smith').firstElementChild.animate([{transform:'rotate(-55deg)'},{transform:'translate(55%,28%) rotate(40deg)',offset:.33},{transform:'rotate(-15deg)'}],440)
  }
  if(ok){hits++;sparks(20)}
  announce((ok?'¡Perfecto!':'Fuera de zona')+' · '+hits+' / '+count)
  await new Promise(r=>setTimeout(r,560))
 }
 return hits*(disco?.5:1)+(hits===count?3:0)
}
async function slidePieces(moves){
 const cells=$('matrix').querySelectorAll('.cell')
 if(!moves.length)return
 note(g===23?110:270,.38,.048,'triangle',0,g===23?740:94)
 await Promise.all(moves.map(([from,to])=>{
  let el=cells[from],a=el.getBoundingClientRect(),b=cells[to].getBoundingClientRect()
  return el.animate([{transform:'translate(0)',zIndex:3},{transform:'translate('+(b.left-a.left)+'px,'+(b.top-a.top)+'px)',zIndex:3}],{duration:bonusTiming()?530:turbo?240:530,easing:'cubic-bezier(.35,0,.25,1)',fill:'forwards'}).finished
 }))
}
