const pokerRanks='23456789TJQKA',pokerSuits='♠♥♦♣'
const pokerHands=['Carta alta','Pareja','Doble pareja','Trío','Escalera','Color','Full','Póker','Escalera de color']
function pokerScore(cards){
 const counts=Array(15).fill(0),suits=[[],[],[],[]]
 for(const c of cards){const rank=c%13+2;counts[rank]++;suits[Math.floor(c/13)].push(rank)}
 const ranks=Array.from({length:13},(_,i)=>14-i).filter(r=>counts[r])
 const straight=rs=>{const set=new Set(rs);if(set.has(14))set.add(1);for(let hi=14;hi>=5;hi--)if([0,1,2,3,4].every(n=>set.has(hi-n)))return hi;return 0}
 const flush=suits.find(s=>s.length>=5),sf=flush&&straight(flush)
 const four=ranks.find(r=>counts[r]===4),trip=ranks.find(r=>counts[r]>=3),pairs=ranks.filter(r=>counts[r]>=2)
 const other=pairs.find(r=>r!==trip),kickers=(exclude,n)=>ranks.filter(r=>!exclude.includes(r)).slice(0,n)
 if(sf)return [8,sf]
 if(four)return [7,four,...kickers([four],1)]
 if(trip&&other)return [6,trip,other]
 if(flush)return [5,...flush.sort((a,b)=>b-a).slice(0,5)]
 if(straight(ranks))return [4,straight(ranks)]
 if(trip)return [3,trip,...kickers([trip],2)]
 if(pairs.length>=2)return [2,...pairs.slice(0,2),...kickers(pairs.slice(0,2),1)]
 if(pairs.length)return [1,pairs[0],...kickers(pairs,3)]
 return [0,...ranks.slice(0,5)]
}
function pokerCompare(a,b){for(let i=0;i<a.length;i++)if(a[i]!==b[i])return a[i]-b[i];return 0}
function pokerSummary(cards){
 const [kind,...values]=pokerScore(cards),r=values.map(v=>pokerRanks[v-2].replace('T','10'))
 return pokerHands[kind]+' ('+r.join(' · ')+')'
}
function pokerCard(c,hidden=false){
 if(hidden)return '<span class="pkCard pkBack" aria-label="Carta oculta">♠</span>'
 const r=pokerRanks[c%13].replace('T','10'),s=Math.floor(c/13)
 return '<span class="pkCard '+([1,2].includes(s)?'pkRed':'')+'" aria-label="'+r+' de '+['picas','corazones','diamantes','tréboles'][s]+'"><b>'+r+'</b><i>'+pokerSuits[s]+'</i></span>'
}
names[77]="Texas Hold’em"
function pokerOpen(host){
 let stack=[0,0],button=1,round=0,pot=0,street=0,betting=[0,0],acted=[],lastRaise=20,turn=0,deck=[],holes=[[],[]],board=[],active=false,reveal=false,log='',timer
 let limit=state.stakes[77]||5000,blind=100,reserve=false
 function checkpoint(){
  state.pokerHand={stack,button,round,pot,street,betting,acted,lastRaise,turn,deck,holes,board,reveal,log,limit,blind}
  if(reserve){reserve=false;change(-limit,'Póker · entrada a la mesa')}else save()
 }
 const phase=['Preflop','Flop','Turn','River']
 host.innerHTML='<div class="pkHead"><b>Texas Hold’em</b><small>Uno contra uno · Ciegas 10 / 20</small></div><div class="pkFelt"><div id=pkOpponent></div><div id=pkPot></div><div id=pkBoard></div><div id=pkPlayer></div></div><p id=pkMsg role=status></p><div id=pkActions></div><details><summary>Cómo jugar</summary><p>La entrada se reserva de tu cartera de CLP ficticios. Al cerrar la mano recibes tus fichas restantes y cualquier premio. Si recargas la página, vuelve a la mesa para continuar. El botón pone la ciega pequeña y habla primero antes del flop. Después habla primero la ciega grande. Puedes pasar, igualar, subir o retirarte. Las subidas están limitadas por las fichas que ambos pueden cubrir. Si alguien va con todo y el rival iguala, se completa la mesa. Gana la mejor combinación de cinco cartas entre tus dos y las cinco comunes. Un empate reparte el bote.</p></details>'
 function seat(i){return '<small>'+(i?'Banca':'Tú')+' · '+money(stack[i])+(round&&i===button?' · Botón':'')+'</small><div>'+holes[i].map(c=>pokerCard(c,i===1&&!reveal)).join('')+'</div>'}
 function draw(){
  host.querySelector('.pkHead small').textContent=active?'Ciegas '+money(blind/2)+' / '+money(blind):'Cartera '+money(state.cash)+' CLP'
  $('pkOpponent').innerHTML=seat(1);$('pkPlayer').innerHTML=seat(0)
  $('pkPot').textContent=round?phase[street]+' · Bote '+money(pot):'Mesa de CLP ficticios'
  const area=$('pkBoard')
  for(let i=0;i<5;i++){let key=board[i]??'empty';if(area.children[i]?.dataset.key===String(key))continue
   let node=document.createElement('div');node.dataset.key=key;node.innerHTML=key==='empty'?'<span class=pkEmpty></span>':pokerCard(key);if(key!=='empty')node.className='pkDeal';if(area.children[i])area.children[i].replaceWith(node);else area.append(node)}
  $('pkMsg').textContent=log||'Elige el máximo que quieres arriesgar en esta mano.'
  const a=$('pkActions');a.replaceChildren()
  const action=(text,fn)=>{let b=document.createElement('button');b.textContent=text;b.onclick=fn;a.append(b)}
  if(!active){
   const max=Math.min(50000,Math.floor(state.cash))
   if(max<1000){a.textContent='Necesitas $1.000 para entrar. Saldo disponible: '+money(state.cash)+'.';return}
   const label=document.createElement('label'),entry=document.createElement('input'),hint=document.createElement('small')
   label.textContent='Entrada (CLP) ';entry.id='pkEntry';entry.type='number';entry.required=true;entry.min=1000;entry.max=max;entry.value=Math.min(max,limit)
   label.append(entry);a.append(label);action('Repartir',()=>start(Number(entry.value)))
   const deal=a.lastElementChild
   function quote(){const n=Number(entry.value),bb=2*Math.floor(n/100)
    deal.disabled=!entry.validity.valid;hint.textContent='Entrada de $1.000 a '+money(max)+(deal.disabled?'':' · Ciegas '+money(bb/2)+' / '+money(bb)+' · Saldo fuera de la mesa '+money(state.cash-n))}
   hint.className='pkQuote';a.append(hint);entry.oninput=quote;quote();return
  }
  if(turn!==0)return
  const cost=betting[1]-betting[0],max=Math.min(stack[0]+betting[0],stack[1]+betting[1]),min=Math.min(max,betting[1]+lastRaise)
  action(cost?'Igualar '+money(cost):'Pasar',()=>move(0,betting[1]))
  if(max>betting[1]){const input=document.createElement('input');input.type='number';input.min=min;input.max=max;input.value=min;input.setAttribute('aria-label','Apuesta total de esta ronda');a.append(input);action((betting[1]?'Subir a':'Apostar')+' (CLP)',()=>{if(input.reportValidity()&&input.value)move(0,+input.value)});action('Todo dentro · '+money(stack[0]),()=>move(0,max))}
  action('Retirarme',()=>end(1,false))
 }
 function put(i,n){stack[i]-=n;betting[i]+=n;pot+=n}
 function start(n){
  if(active||!Number.isSafeInteger(n)||n<1000||n>Math.min(50000,state.cash))return
  limit=n;state.stakes[77]=n;blind=2*Math.floor(n/100);stack=[n,n];reserve=true
  round++;button=1-button;active=true;arcBusy(true);street=pot=0;board=[];betting=[0,0];acted=[false,false];lastRaise=20;reveal=false
  deck=Array.from({length:52},(_,i)=>i);for(let i=51;i>0;i--){const j=arcInt(i+1);[deck[i],deck[j]]=[deck[j],deck[i]]}
  holes=[[deck.pop(),deck.pop()],[deck.pop(),deck.pop()]]
  lastRaise=blind;put(button,blind/2);put(1-button,blind);log='Ciegas colocadas. '+(button?'Habla la banca.':'Te toca.')
  if(stack.includes(0)&&betting[0]===betting[1])advance();else next(button)
 }
 function next(i){turn=i;checkpoint();draw();if(i===1)timer=setTimeout(ai,620)}
 function ai(){
  const cost=betting[0]-betting[1],max=Math.min(stack[0]+betting[0],stack[1]+betting[1]),score=pokerScore([...holes[1],...board])[0]
  const strength=score+(Math.max(...holes[1].map(c=>c%13))/12),r=arcRnd()
  if(cost&&cost>pot*.23&&strength<1.6&&r<.42){end(0,false);return}
  const raise=max>betting[0]&&r<(strength>=2?.28:.09)
  move(1,raise?Math.min(max,betting[0]+Math.max(lastRaise,Math.ceil(pot/3))):betting[0])
 }
 function move(i,total){
  if(!active||turn!==i)return
  const prev=betting[1-i],n=total-betting[i]
  if(total>prev){lastRaise=total-prev;acted[1-i]=false}
  put(i,n);acted[i]=true
  log=(i?'La banca':'Tu asiento')+(total>prev?' apuesta hasta '+total:n?' iguala '+n:' pasa')+'.'
  if(betting[0]===betting[1]&&(acted.every(Boolean)||stack.includes(0)))advance();else next(1-i)
 }
 function advance(){
  turn=-1
  if(street===3){const result=pokerCompare(pokerScore([...holes[0],...board]),pokerScore([...holes[1],...board]));end(result===0?-1:result>0?0:1,true);return}
  street++;deck.pop();board.push(...deck.splice(- (street===1?3:1)));betting=[0,0];acted=[false,false];lastRaise=20
  lastRaise=blind
  if(stack.includes(0)){reveal=true;log='Todo dentro. Se revela el '+phase[street]+'.';checkpoint();draw();timer=setTimeout(advance,760)}else next(1-button)
 }
 function end(w,show){if(!active)return;active=false;arcBusy(false);turn=-1;reveal=show
  const wager=limit-stack[0],amount=pot;if(w<0){stack[0]+=amount/2;stack[1]+=amount/2}else stack[w]+=amount
  log=(w<0?'Empate · '+amount/2+' fichas para cada asiento':(w?'La banca gana ':'Ganas ')+amount+' fichas')+(show?' · '+pokerHands[pokerScore([...holes[Math.max(0,w)],...board])[0]]:w?' · Te retiraste.':' · La banca se retiró.')
  if(show)log+=' · Tú: '+pokerSummary([...holes[0],...board])+' / Banca: '+pokerSummary([...holes[1],...board])+'.'
  const net=stack[0]-limit
  log+=' Neto '+(net>0?'+':net<0?'−':'')+money(Math.abs(net))+' · Vuelven a tu cartera '+money(stack[0])+'.'
  const payout=stack[0]-(limit-wager)
  for(const stats of [sess,state.stats]){stats.rounds++;stats.bet+=wager;stats.won+=payout;stats.best=Math.max(stats.best,payout)}
  delete state.pokerHand;change(stack[0],'Póker · cierre de mano');pot=0;draw()
 }
 arcStop=()=>clearTimeout(timer)
 if(state.pokerHand){
  ;({stack,button,round,pot,street,betting,acted,lastRaise,turn,deck,holes,board,reveal,log,limit,blind}=state.pokerHand)
  active=true;arcBusy(true);log='Mano reanudada. '+log
  if(turn===-1){draw();timer=setTimeout(advance,760)}else next(turn)
 }else draw()
}
{const original=render;render=function(){
 original()
 let resume=$('pkResume')
 if(!state.pokerHand){resume?.remove();return}
 if(!resume){resume=document.createElement('button');resume.id='pkResume';resume.onclick=()=>play(77);$('grid').before(resume)}
 resume.textContent='Continuar mano de póker · entrada '+money(state.pokerHand.limit)
}}
ARC_UI[77]=pokerOpen
{const previous=play;play=function(i){if(i!==77)return previous.apply(this,arguments);state.recent=[77,...state.recent.filter(x=>x!==77)].slice(0,8);save();arcOpen(77)}}
render()
