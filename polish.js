function freeBank(){return sandboxPlay?practiceFree:state.free}
function resetSessionView(){
 sandboxPlay=false;practiceFree={};autoLeft=0;paidCost=0
 $('body').classList.remove('hud')
 $('modal').classList.remove('wide','isPractice')
 boardObserver?.disconnect();hudBalObs?.disconnect()
}
function showNet(n){
 const net=$('netWin');if(!net)return
 let delta=n-paidCost
 net.className=delta>0?'plus':delta<0?'minus':''
 net.textContent=sandboxPlay?'Sin cargo':'Neto '+(delta<0?'−':delta>0?'+':'')+money(Math.abs(delta))
}
function syncPractice(v){
 if(!$('practiceMode'))return
 $('practiceMode').disabled=v||!!autoLeft
 $('railInfo').disabled=v
 $('preview').disabled=v||!!autoLeft
 $('practiceMode').setAttribute('aria-pressed',sandboxPlay)
 $('practiceMode').textContent=sandboxPlay?'Volver al saldo':'Jugar en práctica'
 if(v){
  $('hudWin').textContent='$0';$('hudWin').classList.remove('on')
  $('netWin').textContent='En juego'
 }else if(practice&&$('msg').textContent.includes('Práctica terminada')){
  cancelAnimationFrame(rollFrame)
  shown=counterTarget
  const prize=money(shown)
  $('payout').textContent=prize
  $('hudWin').textContent=prize
  $('netWin').textContent='Bono de prueba'
  $('msg').textContent='Práctica terminada · premio simulado '+prize+' · saldo sin cambios'
 }
}
function installPractice(){
 $('stage').dataset.game=g
 fitBoard()
 $('previewHolder').insertAdjacentHTML('afterbegin','<button id=practiceMode>Jugar en práctica</button>')
 $('preview').textContent='Probar bono'
 $('preview').title='Bono preparado con una apuesta simulada de $1.000'
 $('practiceMode').onclick=()=>{
 if(busy||autoLeft||$('autoCfg'))return
 sandboxPlay=!sandboxPlay
 $('modal').classList.toggle('isPractice',sandboxPlay)
 $('msg').textContent=sandboxPlay?'Giros aleatorios sin descontar ni abonar saldo':'Juegas con CLP ficticios'
 $('event').textContent=sandboxPlay?'PRÁCTICA · '+games[g][4]:games[g][4]
 $('hudWin').textContent='$0';$('netWin').textContent=sandboxPlay?'Sin cargo':'Sin jugadas'
 $('payout').textContent='$0';$('feed').replaceChildren();lock(false)
 }
 $('hud').style.setProperty('--accent',games[g][6])
 $('hud').classList.toggle('goldGame',g>=29)
 $('stake').onchange=hudBuyLabel
 $('preview').onclick=()=>{if(!busy&&!autoLeft&&!$('autoCfg'))runSlot(true)}
 $('hudMain').append($('previewHolder'))
 $('stage').querySelector('#feature').setAttribute('title',games[g][4])
 if(g>=29){
 let face=document.createElement('div');face.className='portrait'
 face.style.cssText=coverStyle(g,false)
 $('stage').prepend(face)
 }
}
function recordPrize(ids,n){
 const feed=$('feed');if(!feed)return
 const el=document.createElement('div'),cell=$('matrix').querySelectorAll('.cell')[ids[0]]
 const pic=cell?.querySelector('.sprite,.gem,.artSym')?.cloneNode(true)
 if(pic)el.append(pic)
 let label=document.createElement('span');label.textContent=ids.length+' piezas'
 let price=document.createElement('b');price.textContent='+'+money(n)
 el.append(label,price);feed.prepend(el)
 while(feed.children.length>3)feed.lastChild.remove()
}
function openChest(turn,prize){
 const m=$('matrix')
 if(turn===0)m.innerHTML='<div class=vault>'+seq(9).map(i=>'<button aria-label="Cofre '+(i+1)+'">'+prop(4)+'<b>'+(i+1)+'</b></button>').join('')+'</div>'
 announce('Elige un cofre · '+(turn+1)+' de 3')
 return new Promise(resolve=>{
 const boxes=[...m.querySelectorAll('.vault button')]
 boxes.forEach((button,i)=>{
 if(button.dataset.used)return
 button.disabled=false
 button.onclick=()=>{
 boxes.forEach(b=>b.disabled=true)
 button.dataset.used='yes'
 button.innerHTML=prop(5)+'<b>×'+prize+'</b>'
 button.animate([{transform:'scale(.65)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],320)
 resolve(i)
 }
 })
 })
}
function dicePair(a,b){
 return [a,b].map(x=>'<span class=die aria-label="'+(x+1)+'">'+seq(9).map(i=>'<i class="'+(['4','08','048','0268','02468','023568'][x].includes(String(i))?'pip':'')+'"></i>').join('')+'</span>').join('')
}
document.addEventListener('keydown',event=>{
 if(!$('modal').open||!$('hud')||event.repeat)return
 if(event.key==='Escape'&&document.querySelector('.info')){event.preventDefault();document.querySelector('.info').remove();return}
 if(event.code!=='Space'||event.target.closest('input,button,select,summary')||document.querySelector('.info,.pgOv,#autoCfg'))return
 event.preventDefault()
 if($('go').classList.contains('nextSpin')||(!busy&&!autoLeft&&!hand))$('go').click()
})
let boardObserver
function fitBoard(){
 const stage=$('stage'),matrix=$('matrix'),[cols,rows]=games[g]
 boardObserver?.disconnect()
 boardObserver=new ResizeObserver(()=>{
  if(!stage.clientHeight)return
  const css=getComputedStyle(stage),gap=parseFloat(css.rowGap)||0
  let space=stage.clientHeight-parseFloat(css.paddingTop)-parseFloat(css.paddingBottom)-8
  for(const el of stage.children){
   const s=getComputedStyle(el)
   if(el===matrix||s.display==='none'||['absolute','fixed'].includes(s.position))continue
   space-=el.offsetHeight+(parseFloat(s.marginTop)||0)+(parseFloat(s.marginBottom)||0)+gap
  }
  const width=(space-16-(rows-1)*3)*cols/rows+16+(cols-1)*3
  matrix.style.setProperty('--fit',Math.max(100,Math.min(width,stage.clientWidth>920?stage.clientWidth*.64:stage.clientWidth-20))+'px')
  matrix.style.setProperty('--room',Math.max(90,space-18)+'px')
 })
 boardObserver.observe(stage)
 for(const el of stage.children)if(el!==matrix)boardObserver.observe(el)
}
function bonusTiming(){return !!$('matrix')&&busy&&(FX.bonus||(g===20&&pendingPhoenix))}
function gameDelay(ms){return turbo&&!bonusTiming()?ms*.35:ms}

// The art already contains lettering. Map symbols by their actual reel values.
function specialSymbol(id,v){
 const wild=[2,4,7,19,30,32,33,34,35,36].indexOf(id)
 const isWild=wild>=0&&v===[0,-1,0,0,5,6,6,6,6,6][wild]
 const slot=id<12?id:id<=20?id-4:id-5
 const scatter=id<29?bonusInfo[id]?.[0]:[5,6,9,7,7,7,7,7][id-29]
 const block=id===6&&v===0
 if(!isWild&&!block&&!(v>=0&&v===scatter))return null
 const sheet=isWild?2:Math.floor(slot/16),index=isWild?wild:slot%16
 const label=isWild?'WILD · Comodín':block?'BONO':'SCATTER'
 return '<span role="img" aria-label="'+label+'" class="sprite specialArt sheet'+sheet+'" style="background-position:'+index%4*100/3+'% '+Math.floor(index/4)*100/3+'%"></span>'
}
function manualSpin(index){
 if(window.H)return Promise.resolve()
 autoLeft=0
 const go=$('go'),msg=$('msg'),previous=go.textContent,prior=msg.textContent
 msg.textContent='Bono · Pulsa Girar para iniciar la tirada '+index+' sin costo'
 go.disabled=false;go.textContent='Girar';go.classList.add('nextSpin')
 return new Promise(resolve=>{
  function advance(ev){
   ev.preventDefault();ev.stopImmediatePropagation()
   go.removeEventListener('click',advance,true)
   go.disabled=true;go.classList.remove('nextSpin');go.textContent=previous
   msg.textContent=prior
   cue('spin');resolve()
  }
  go.addEventListener('click',advance,true)
 })
}
