const track=[
[146,'triangle',360],[196,'sine',470],[165,'triangle',300],[261,'sine',220],
[110,'triangle',240],[147,'sine',385],[131,'triangle',270],[185,'sine',520],
[220,'square',190],[123,'sine',430],[164,'triangle',280],[247,'triangle',210],
[165,'sine',480],[98,'triangle',370],[196,'triangle',250],[220,'square',165]]
function themeId(){return g>=37?(g-37)%16:g>=29?[8,6,0,2,6,9,5,10,3][g-29]:g>=21?[6,4,9,1,2,10,11,0][g-21]:g===20?4:g>=16?g-4:g}
let music,tick=0,audioBus
function note(freq,len=.3,vol=.05,type='sine',delay=0,end=freq){
 if(state.mute)return
 try{
 ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume()
 if(!audioBus){audioBus=ctx.createDynamicsCompressor();audioBus.connect(ctx.destination)}
 let o=ctx.createOscillator(),a=ctx.createGain(),t=ctx.currentTime+delay
 o.type=type;o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
 a.gain.setValueAtTime(.0001,t);a.gain.exponentialRampToValueAtTime(vol,t+.009);a.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(a);a.connect(audioBus);o.start(t);o.stop(t+len+.02)
 }catch{}
}
function cue(event,idx=0){
 const [root,timbre]=soundtrack(),n=root*2**(idx/12)
 if(event==='spin'){note(root*.6,.42,.09,timbre,0,root*2);for(let i=0;i<9;i++)note(480+i*62,.06,.022,'triangle',i*.057,125)}
 if(event==='land'){note(142,.14,.1,'sine',0,42);note(n*2,.26,.045,timbre)}
 if(event==='choice'){note(n*2,.32,.06,timbre);note(n*3,.32,.03,'sine',.05)}
 if(event==='bonus'||event==='win'){
 let mode=melodicModes[g%5],notes=event==='bonus'?[0,mode[2],7,12,12+mode[2],19]:[0,mode[2],7,12,mode[6]]
 notes.forEach((x,i)=>{note(n*2**(x/12),.56,.06,timbre,i*.09);note(n*2**(x/12)*1.5,.48,.022,'sine',i*.09+.025)})
 }
}
function stopMusic(){clearInterval(music);tick=0}
function musicOn(){
 stopMusic();let [root,timbre,speed]=soundtrack(),id=themeId()
 let riff=motif()
 music=setInterval(()=>{
 if(!$('modal').open||!$('matrix')){stopMusic();return}
 if(!state.mute&&!document.hidden){
 if(tick%4===0)note(root*.5*(tick%16===8?1.5:1),1.3,.034)
 if(tick%3!==1)note(root*2**(riff[tick%8]/12),speed*.002,.013,timbre)
 if(tick%4===2)note(100,.19,.035,'sine',0,45)
 }tick++},speed)
}
function sparks(n=20,x=50,y=50){
 let s=$('stage');if(!s)return
 for(let i=0;i<n;i++){
 let p=document.createElement('i'),a=Math.random()*tau,r=40+Math.random()*210
 p.className='spark';p.style.left=x+'%';p.style.top=y+'%';s.append(p)
 p.animate([{opacity:1,transform:'scale(1)'},{opacity:0,transform:'translate('+Math.cos(a)*r+'px,'+(Math.sin(a)*r+65)+'px) scale(.1)'}],{duration:540+rnd(650),easing:'ease-out'}).onfinish=()=>p.remove()
 }
}
function decorate(){
 let s=$('stage'),id=themeId()
 s.style.setProperty('--pos',id%4*100/3+'% '+Math.floor(id/4)*100/3+'%')
 s.insertAdjacentHTML('afterbegin','<div class=land></div><div class=dust></div>')
 let weather=['✦','✧','◌','♥','✦','✧','❧','❄','✦','⋆','✧','✦','◌','❄','⚙','+'][id]
 $('feature').insertAdjacentHTML('afterend','<div id=paid><span id=payLabel>Premio</span> · <b id=payout>$0</b></div>')
 s.querySelector('.dust').setAttribute('aria-hidden','true')
 s.querySelector('.dust').innerHTML=seq(18).map(i=>'<i style="left:'+rnd(100)+'%;animation-delay:-'+rnd(11)+'s;animation-duration:'+(6+rnd(8))+'s;font-size:'+(10+rnd(16))+'px">'+weather+'</i>').join('')
 $('feature').insertAdjacentHTML('beforeend','<button id=vol aria-label="Sonido del juego">'+icon(state.mute?6:5)+'</button>')
 $('vol').onclick=()=>{$('sound').click();$('vol').innerHTML=icon(state.mute?6:5)}
 $('rules').outerHTML='<details><summary>Cómo jugar y tabla de pagos</summary>'+$('rules').outerHTML+'</details>'
 $('modal').onclose=stopMusic;musicOn()
}
async function splash(label,sub,amount=0){
 let s=$('stage'),card=document.createElement('div')
 card.className='splash';card.innerHTML='<small>'+sub+'</small><strong>'+label+'</strong><b></b>';s.append(card)
 sparks(38);cue(amount?'win':'bonus')
 let start=performance.now(),value=card.lastChild
 if(amount)requestAnimationFrame(function count(t){let q=Math.min(1,(t-start)/820);value.textContent=money(Math.floor(amount*(1-(1-q)**3)));if(q<1)requestAnimationFrame(count)})
 await wait(amount?1360:1160);card.remove()
}
function trace(ids){
 if(!ids.length)return
 let m=$('matrix'),cells=m.querySelectorAll('.cell'),rect=m.getBoundingClientRect()
 if(!cells.length||!rect.width)return
 let points=ids.map(i=>{let r=cells[i].getBoundingClientRect();return [r.left+r.width/2-rect.left,r.top+r.height/2-rect.top]})
 let canvas=document.createElement('canvas');canvas.className='rays';canvas.width=rect.width*2;canvas.height=rect.height*2;m.append(canvas)
 let c=canvas.getContext('2d');c.scale(2,2);c.strokeStyle=games[g][6];c.lineWidth=3;c.shadowColor=c.strokeStyle;c.shadowBlur=10
 let start=performance.now()
 requestAnimationFrame(function paint(t){
 if(!canvas.isConnected)return
 let p=Math.min(1,(t-start)/480);c.clearRect(0,0,rect.width,rect.height)
 points.forEach(([x,y],i)=>{c.beginPath();c.arc(x,y,rect.width/games[g][0]*.43,0,p*tau);c.stroke()
 if(g===4||g===1||g===2||g===9||g===16||g===17||g===19)for(let j=0;j<i;j++){
 let [u,v]=points[j],dx=Math.abs(ids[i]%games[g][0]-ids[j]%games[g][0]),dy=Math.abs(Math.floor(ids[i]/games[g][0])-Math.floor(ids[j]/games[g][0]))
 if((g===4?dx===1&&dy<=1:g===9?dx<=1&&dy<=1:dx+dy===1)){c.beginPath();c.moveTo(x,y);c.lineTo(x+(u-x)*p,y+(v-y)*p);c.stroke()}
 }})
 if(p<1)requestAnimationFrame(paint);else canvas.animate([{opacity:1},{opacity:0}],700).onfinish=()=>canvas.remove()
 })
}
async function extraGame(){
 let win=0,m=$('matrix')
 const arena=html=>{m.innerHTML='<div class=arena>'+html+'</div>'}
 if(g===16){
 let air=3
 for(let depth=1;air&&depth<=5;depth++){
 let shells=seq(3).map(()=>rnd(4))
 arena('<h3>'+depth*40+' m · '+axImg('escenas/16_burbuja',prop(8),'axTiny').repeat(air)+'</h3><div class=duel>'+glyph(1)+glyph(1)+glyph(1)+'</div>')
 let j=await choose('Busca perlas · extra '+win+'×',['Izquierda','Centro','Derecha'])
 air--;let v=shells[j];if(v===0)air++
 let gain=[0,.5,1,2][v];win+=gain
 arena('<h3>'+(v?'Perla +'+gain+'×':'Burbuja · +1 aire')+'</h3><div class=duel>'+shells.map((z,i)=>'<span class="'+(j===i?'shine':'')+'">'+(z?axImg('escenas/16_perla','')+'<em>'+['','0,5','1','2'][z]+'×</em>':axImg('escenas/16_burbuja',prop(8)))+'</span>').join('')+'</div>')
 note(250-depth*18,.4,.08,'sine',0,1100-depth*95);sparks(14);await wait(930)
 }
 }
 if(g===17)win+=await wildBonus(17)
 if(g===18)win+=await luckDial(arena)
 if(g===19)win+=await luckPads(arena)
 return win
}
let shown=0,rollFrame,counterTarget=0
function counter(value){
 let target=$('payout');if(!target)return
 cancelAnimationFrame(rollFrame)
 let start=performance.now(),from=shown,to=Math.floor(unit*value)
 counterTarget=to;rwBonusValue(value)
 function frame(t){
 let q=Math.min(1,(t-start)/440);shown=Math.round(from+(to-from)*(1-(1-q)**3));target.textContent=money(shown)
 if(q<1)rollFrame=requestAnimationFrame(frame)
 }
 rollFrame=requestAnimationFrame(frame)
}
async function highlight(result,factor=1,prior=0){
 if(!result.pay)return
 const m=$('matrix'),cells=[...m.querySelectorAll('.cell')],bounds=m.getBoundingClientRect()
 let groups=result.groups.slice()
 if(groups.length>6){let rest=groups.splice(5);groups.push({ids:[...new Set(rest.flatMap(r=>r.ids))],n:rest.reduce((v,r)=>v+r.n,0)})}
 let running=prior
 for(let [k,{ids,n}] of groups.entries()){
 cells.forEach((c,i)=>c.classList.toggle('lit',ids.includes(i)))
 let pts=ids.map(i=>{let r=cells[i].getBoundingClientRect();return [r.left+r.width/2-bounds.left,r.top+r.height/2-bounds.top]})
 let layer=document.createElementNS('http://www.w3.org/2000/svg','svg');layer.setAttribute('class','rays')
 let line=(g>=57&&g<=76)||[0,2,4,5,7,8,9,16,17,18,19].includes(g)&&ids.length<=5||g>=37&&![38,46,47,52].includes(g)&&(g-37)%3!==1
 let shapes=line?'<polyline points="'+pts.map(p=>p.join(',')).join(' ')+'"/>':pts.map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="'+bounds.width/games[g][0]*.42+'"/>').join('')
 layer.innerHTML=shapes;m.append(layer)
 for(let path of layer.children){let len=path.getTotalLength();path.style.strokeDasharray=len;path.animate([{strokeDashoffset:len},{strokeDashoffset:0}],235)}
 let txt=document.createElement('strong');txt.className='gain'
 let mean=d=>pts.reduce((a,p)=>a+p[d],0)/pts.length
 txt.style.left=Math.max(23,Math.min(77,100*mean(0)/bounds.width))+'%';txt.style.top=Math.max(23,Math.min(87,100*mean(1)/bounds.height))+'%'
 let gain=n*factor;recordPrize(ids,Math.floor((running+gain)*unit)-Math.floor(running*unit));txt.textContent='+'+money(Math.floor((running+gain)*unit)-Math.floor(running*unit));running+=gain
 m.append(txt);counter(running);cue('choice',k*2+3);sparks(8)
 await wait(groups.length>3?460:640);layer.remove();txt.remove()
 }
 cells.forEach((c,i)=>c.classList.toggle('lit',result.lit.includes(i)))
}
function phoenixPiece(){
 let r=Math.random()
 if(r<.0125)return 8
 if(r<.0415)return [10,10,10,11,11,13,16][rnd(7)]
 return rnd(8)
}
function phoenixGlyph(v){
 if(v===8)return prop(2)
 if(v>=10)return prop(3)+'<b class=mv>+'+(v-9)+'×</b>'
 let [x,y]=[[2,0],[5,0],[6,0],[7,0],[0,1],[3,1],[5,1],[0,4]][v]
 return '<span class=gem style="background-position:'+x*100/7+'% '+y*100/7+'%"></span>'
}
function phoenixEval(a){
 let groups=[],lit=[],pay=0
 for(let v=0;v<8;v++){
 let ids=seq(30).filter(i=>a[i]===v)
 if(ids.length>=7){
 let n=(ids.length>=11?4:ids.length>=9?2:1)*(v<4?.5:1)
 groups.push({ids,n});lit.push(...ids);pay+=n
 }}
 return {groups,lit,pay}
}
async function collapse(ids,w,h,generate){
 let old=board.slice(),drops=[]
 for(let x=0;x<w;x++){
 let keep=seq(h).map(y=>y*w+x).filter(i=>!ids.includes(i)),missing=h-keep.length
 for(let y=0;y<h;y++){let i=y*w+x,src=keep[y-missing];board[i]=src===undefined?generate():old[src];drops[i]=src===undefined?missing:(i-src)/w}
 }
 displayBoard(board)
 $('matrix').querySelectorAll('.cell').forEach((el,i)=>{if(drops[i])el.animate([{transform:'translateY(-'+drops[i]*104+'%)',opacity:.25},{transform:'translateY(5%)',opacity:1,offset:.8},{transform:'translateY(0)'}],{duration:400,delay:i%w*32,fill:'backwards'})})
 cue('land',5);await wait(620)
}
function phoenixEmberSum(a){return a.reduce((n,v)=>n+(v>=10?v-9:0),0)}
function phoenixHud(free,charge,subtotal,stage,visible=0,applied='—'){
 if(!free)return
 const fields={'Energía acumulada':charge+'×','Brasas visibles':'+'+visible+'×','Base del giro':money(Math.floor(subtotal*unit)),'Aplicado':applied}
 if(rwBonusTitle!=='Renacimiento · Fénix')rwBonusBegin('Renacimiento · Fénix',fields,stage)
 else rwBonusSet(fields,stage)
}
async function phoenixRound(free,demo,index,prior,script=false,buy=false){
 board=seq(30).map(phoenixPiece)
 if(buy&&index===0)for(let i of [1,14,27])board[i]=8
 if(script&&index===0){board[1]=board[14]=board[27]=8;board[17]=11;for(let i of [0,3,7,10,13,20,24])board[i]=2}
 if(script&&index===1){for(let i of [2,4,7,12,16,19,21])board[i]=5;board[22]=10}
 let charge=free?.charge||0,subtotal=0
 const progress=free?'Giro gratis · quedan '+free.n+' después de este':''
 phoenixHud(free,charge,0,progress,0);if(free)rwBonusValue(prior)
 announce(free?'Renacimiento · '+(free.n+1)+' giros · energía '+charge+'×':'Reúne 7 símbolos iguales')
 cue('spin');displayBoard(board,[],'rain');await wait(860)
 for(let n=0;n<8;n++){
 const visible=phoenixEmberSum(board)
 phoenixHud(free,charge,subtotal,progress+' · caída '+(n+1),visible)
 let r=phoenixEval(board);if(!r.pay)break
 announce('Caída '+(n+1)+' · base '+money(Math.floor((subtotal+r.pay)*unit)))
 if(visible){const ids=seq(30).filter(i=>board[i]>=10);if(typeof legacyAccent==='function')legacyAccent(ids)}
 await highlight(r,1,prior+subtotal);subtotal+=r.pay
 phoenixHud(free,charge,subtotal,progress+' · caída '+(n+1),visible)
 if(n===7)break
 displayBoard(board,r.lit,'burst',r.lit);await wait(420);await collapse(r.lit,6,5,phoenixPiece)
 }
 const embers=seq(30).filter(i=>board[i]>=10),seals=seq(30).filter(i=>board[i]===8)
 if(subtotal&&embers.length){
 let pending=phoenixEmberSum(board)
 for(const i of embers){const gain=board[i]-9;charge+=gain;pending-=gain;displayBoard(board,[i]);legacyAccent([i]);phoenixHud(free,charge,subtotal,'Recogiendo brasas',pending,Math.max(1,charge)+'×');announce('Brasa +'+gain+'× · energía '+charge+'×');sparks(10);await wait(370)}
 if(free)free.charge=charge
 }else if(free&&embers.length&&!subtotal){
  phoenixHud(free,charge,0,'Sin premio · las brasas no se suman',phoenixEmberSum(board),'—');announce('Sin combinación ganadora. La energía anterior se conserva.');await wait(500)
 }
 let mult=Math.max(1,charge),pay=subtotal*mult
 phoenixHud(free,charge,subtotal,subtotal?'Giro liquidado · quedan '+free?.n:'Sin premio · quedan '+free?.n,0,subtotal?mult+'×':'—')
 if(subtotal&&mult>1){announce(money(Math.floor(subtotal*unit))+' × '+mult+' = '+money(Math.floor(pay*unit)));counter(prior+pay);cue('win');await wait(930)}
 if(!free&&seals.length>=3){
 displayBoard(board,seals);await splash('6 giros gratis','RENACIMIENTO')
 if(!demo)freeBank()[20]={n:6,bet,charge:0}
 }
 return pay
}
async function phoenix(demo,buy=false){
 const forced=demo||buy
 let free=forced?null:pendingPhoenix,total=await phoenixRound(free,forced,0,0,demo,buy)
 if(forced){
 let sim={n:6,charge:0};window.__spinTotal=6
 while(sim.n>0){await manualSpin(7-sim.n);sim.n--;total+=await phoenixRound(sim,true,6-sim.n,total,demo,false)}
 }
 if(!demo)save()
 total=await maxCap(await rareAdj(total))
 counter(total)
 let remaining=freeBank()[20]
 announce(demo?'Renacimiento · premio simulado '+money(Math.floor(total*unit)):remaining?'Giros disponibles '+remaining.n+' · energía '+remaining.charge+'×':'Total '+money(Math.floor(total*unit)))
 if(total)await splash('Fénix de Obsidiana',(demo||sandboxPlay)?'SIMULACIÓN':'PREMIO',Math.floor(total*unit))
 $('preview').disabled=false
 if(demo){$('msg').textContent='Práctica terminada · saldo sin cambios';lock(false)}
 else {finish(total*unit,'Fin del giro');if(remaining&&g===20){rwBonusBegin('Renacimiento · Fénix',{'Energía acumulada':(remaining.charge||0)+'×','Giros gratis disponibles':String(remaining.n)},'Energía guardada para el siguiente giro');rwBonusValue(total)}}
 practice=false
}
let pendingPhoenix
