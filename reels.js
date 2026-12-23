// RasWin · Rodillos reales para todas las tragamonedas.
// Antes cada máquina dibujaba el tablero completo de golpe y cada símbolo "entraba" con un efecto (voltearse, deslizarse, aparecer).
// Ahora, en cada giro nuevo, cada columna es un rodillo que baja con símbolos borrosos, frena con un pequeño rebote
// y se detiene de izquierda a derecha, con su "tic". En las avalanchas (cascadas) no se gira todo de nuevo:
// solo caen los símbolos que cambiaron. Funciona sobre el tablero ya dibujado, así que vale para las 53 máquinas.
const REEL_IN=['roll','pop','flip','rain','wave','orbit','spin']
// Preferencia visual local: por defecto respeta la accesibilidad del sistema.
// El jugador puede elegir animaciones explícitamente, incluso con movimiento reducido.
const reelSystemReduced=()=>typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches
const reelPrefKey='raswin.reels.motion.v1'
let reelPref='auto'
try{const saved=localStorage.getItem(reelPrefKey);if(['auto','on','off'].includes(saved))reelPref=saved}catch{}
const reelReduced=()=>reelPref==='off'||(reelPref==='auto'&&reelSystemReduced())
function reelMountPreference(){
 const button=$('reelMotion');if(!button)return
 const paint=()=>{button.textContent=reelPref==='auto'?(reelSystemReduced()?'Rodillos: sin movimiento (sistema)':'Rodillos: automático'):reelPref==='on'?'Rodillos: animados':'Rodillos: sin movimiento';button.title='Cambiar animación de rodillos; automático respeta los ajustes del sistema';button.setAttribute('aria-label',button.textContent+'. Cambiar modo')}
 button.onclick=()=>{if(busy)return;reelPref=reelPref==='auto'?'on':reelPref==='on'?'off':'auto';try{localStorage.setItem(reelPrefKey,reelPref)}catch{}paint()}
 paint()
}
// Un solo timeline sin filtros ni temporizadores para cambiar el tramo de giro.
// Esto evita cuadros congelados en dispositivos con composición gráfica lenta.
function reelAnimate(strip,A,Lp,pitch,D,LAND,per){
 const loop=D-LAND, frames=[],pos=y=>'translateY('+y+'px)'
 for(let i=0;i<per;i++){
  frames.push({transform:pos(-A-Lp),offset:i*loop/per/D})
  frames.push({transform:pos(-A),offset:(i+1)*loop/per/D,easing:'linear'})
 }
 frames.push({transform:pos(pitch*.10),offset:(loop+LAND*.76)/D,easing:'ease-out'})
 frames.push({transform:pos(0),offset:1})
 strip.style.transform=pos(-A-Lp)
 return strip.animate(frames,{duration:D,easing:'linear',fill:'forwards'})
}
let reelEnd=0,reelPrev=null,reelOwn=false,reelNew=false
function reelHosts(){
 const m=$('matrix');if(!m)return[]
 const hosts=new Set();m.querySelectorAll('.cell').forEach(c=>{if(!c.closest('.reelBox'))hosts.add(c.parentElement)})
 return[...hosts]
}
const reelCells=h=>[...h.children].filter(c=>c.classList.contains('cell'))
function reelSpin(host,cells,tz){
 if(getComputedStyle(host).position==='static')host.style.position='relative'
 const hr=host.getBoundingClientRect()
 const bounds=new Map(cells.map(c=>[c,c.getBoundingClientRect()]))
 const R=c=>bounds.get(c)
 const xs=[...new Set(cells.map(c=>Math.round(R(c).left)))].sort((a,b)=>a-b)
 if(tz&&tz.add.length!==xs.length)tz=null
 const pool=cells.filter(c=>!c.classList.contains('hEmpty')&&c.innerHTML.trim()).map(c=>({h:c.innerHTML,cls:c.className}))
 if(!pool.length||!xs.length)return
 const fast=typeof turbo!=='undefined'&&turbo&&!(typeof bonusTiming==='function'&&bonusTiming())
 const inBonus=typeof bonusTiming==='function'&&bonusTiming(),t=fast?.62:inBonus?.85:1,n=xs.length,step=Math.max(100,Math.min(175,880/Math.max(1,n-1)))*t,base=950*t
 const clean=c=>c.replace(/\b(lit|roll|pop|flip|rain|wave|orbit|spin|held|scHit)\b/g,'')
 xs.forEach((x,ci)=>{
  const col=cells.filter(c=>Math.round(R(c).left)===x).sort((a,b)=>R(a).top-R(b).top)
  if(!col.length||col.every(c=>c.classList.contains('held')))return
  const r0=R(col[0]),rL=R(col[col.length-1]),pitch=col.length>1?(rL.top-r0.top)/(col.length-1):r0.height+3,gap=Math.max(0,pitch-r0.height)
  const box=document.createElement('div');box.className='reelBox'
  box.style.cssText='left:'+(r0.left-hr.left-host.clientLeft)+'px;top:'+(r0.top-hr.top-host.clientTop)+'px;width:'+r0.width+'px;height:'+(rL.bottom-r0.top)+'px'
  const D=base+ci*step+(tz?tz.add[ci]:0),T0=base+ci*step
  // Cinta corta y repetida: el tramo de giro rápido se repite en bucle (sin cintas gigantes que el navegador no alcanza a pintar)
  // y el frenado dura siempre lo mismo, así el símbolo final nunca se asoma antes de que el rodillo pare.
  const h=col.length,P=8,B=Array.from({length:P},()=>pool[Math.floor(Math.random()*pool.length)])
  const items=[...col.map(c=>({h:c.innerHTML,cls:c.className})),...Array.from({length:h+2+P},(_,i)=>B[i%P])]
  const strip=document.createElement('div');strip.className='reelStrip'
  strip.innerHTML=items.map(it=>'<div class="'+clean(it.cls)+'" style="width:'+r0.width+'px;height:'+r0.height+'px;margin:0 0 '+gap+'px 0">'+it.h+'</div>').join('')
  const LAND=Math.min(D*.42,fast?260:390),loop=Math.max(1,D-LAND),A=(h+2)*pitch,Lp=P*pitch
  const per=Math.max(1,Math.round(loop/(P*(fast?55:72))))
  strip.style.transform='translateY('+(-A-Lp)+'px)'
  box.append(strip);host.append(box)
  if(tz&&tz.tease.includes(ci)){
   const from=ci?base+(ci-1)*step+tz.add[ci-1]:0
   setTimeout(()=>{box.classList.add('tease');reelTeaseSound(D-from)},from)
  }
  col.forEach(c=>{if(!c.classList.contains('held'))c.style.visibility='hidden'})
  reelAnimate(strip,A,Lp,pitch,D,LAND,per)
  setTimeout(()=>{col.forEach(c=>c.style.visibility='');box.remove();reelOwn=true;try{cue('land',ci*2)}finally{reelOwn=false}
   if(tz&&tz.hit[ci]){const k=tz.hit[ci];col.forEach((c,j)=>{if(tz.sc.has(cells.indexOf(c)))c.classList.add('scHit')});reelScatterSound(k,k>=tz.need)}},D)
 })
 reelEnd=Math.max(reelEnd,performance.now()+base+(n-1)*step+(tz?tz.add[n-1]:0)+80)
}
// Anticipación: cuando falta un solo scatter para el bono, los rodillos que quedan se encienden en fuego,
// giran más tiempo y suenan distinto. Si cae el scatter, suena el aviso de bono.
function reelTease(arr,cells){
 const sc=typeof scInfo==='function'&&arr?scInfo(g):null
 if(!sc||arr.length!==cells.length)return null
 const [s,need,w]=sc,ids=new Set(arr.map((v,i)=>v===s?i:-1).filter(i=>i>=0)),fast=typeof turbo!=='undefined'&&turbo
 const per=Array.from({length:w},(_,x)=>[...ids].filter(i=>i%w===x).length)
 const tease=[],add=[],hit=[];let before=0,extra=0
 for(let x=0;x<w;x++){
  if(need>=3&&before>=need-1&&before<need){tease.push(x);extra+=fast?650:1500}
  add.push(extra);before+=per[x];hit.push(per[x]?before:0)
 }
 return{tease,add,hit,need,sc:ids}
}
function reelTeaseSound(ms){
 if(typeof note!=='function')return
 const n=Math.max(4,Math.floor(ms/130))
 for(let i=0;i<n;i++)note(180+i*22,.12,.03,'sawtooth',i*.13,240+i*26)
 note(90,ms/1000,.05,'triangle',0,130)
}
function reelScatterSound(k,bonus){
 if(typeof note!=='function')return
 const r=523*2**((k-1)*2/12);note(r,.45,.08,'triangle');note(r*1.5,.5,.05,'sine',.06);note(r*2,.6,.035,'sine',.12)
 if(bonus){[0,4,7,12,16,19,24].forEach((x,i)=>note(392*2**(x/12),.7,.06,'triangle',.25+i*.07));note(98,1.2,.08,'sine',.25,49)}
}
function reelAfterPaint(motion,arr){
 const hosts=reelHosts();if(!hosts.length)return
 const snaps=hosts.map(h=>reelCells(h).map(c=>c.innerHTML)),prev=reelPrev
 reelPrev={g,snaps}
 if(reelReduced()){reelNew=false;hosts.forEach(h=>reelCells(h).forEach(c=>c.classList.remove(...REEL_IN,'cascade')));return}
 // Cascada: solo caen los símbolos nuevos (los que cambiaron); el resto del tablero queda quieto
 if(motion==='cascade'){hosts.forEach((h,n)=>{const ps=prev&&prev.g===g&&prev.snaps[n];reelCells(h).forEach((c,i)=>{if(!ps||c.innerHTML!==ps[i])c.classList.add('rain')})});return}
 const fresh=reelNew;if(motion)reelNew=false
 if(!motion||!REEL_IN.includes(motion))return
 hosts.forEach((h,n)=>{
  const cells=reelCells(h),ps=prev&&prev.g===g&&prev.snaps[n]&&prev.snaps[n].length===cells.length?prev.snaps[n]:null
  const same=ps?cells.filter((c,i)=>c.innerHTML===ps[i]).length/cells.length:0
  // Giro nuevo de bono con muchas piezas fijas (cofres pegajosos, columnas que se quedan…): lo fijo se queda quieto
  // por encima y todo lo demás gira detrás, en vez de aparecer de golpe.
  if(same>=.45&&fresh&&typeof bonusTiming==='function'&&bonusTiming()){cells.forEach((c,i)=>{REEL_IN.forEach(x=>c.classList.remove(x));if(c.innerHTML===ps[i])c.classList.add('held')});reelSpin(h,cells,null);return}
  if(same>=.45&&!fresh){cells.forEach((c,i)=>{if(c.innerHTML===ps[i])REEL_IN.forEach(x=>c.classList.remove(x))});return}
  cells.forEach(c=>REEL_IN.forEach(x=>c.classList.remove(x)))
  reelSpin(h,cells,hosts.length===1?reelTease(arr,cells):null)
 })
}
// Nada avanza (premios, marcas, bonos) hasta que el último rodillo se detiene
{const gd=gameDelay;gameDelay=function(ms){const v=gd(ms),left=reelEnd-performance.now();return left>0?Math.max(v,left):v}}
// El "tic" de parada lo pone cada rodillo; se callan los que llegaban de golpe al dibujar el tablero
{const c0=cue;cue=function(e,i){if(e==='land'&&!reelOwn&&performance.now()<reelEnd)return;return c0.apply(this,arguments)}}
{const d=displayBoard;displayBoard=function(a,lit,motion){d.apply(this,arguments);if(typeof wbDecorate==='function')wbDecorate();reelAfterPaint(motion||'',a)}}
{const s=mShow;mShow=function(grid,lit,motion){s.apply(this,arguments);reelAfterPaint(motion||'',Array.isArray(grid)&&!Array.isArray(grid[0])?grid:null)}}
{const p=hPaint;hPaint=function(k,f){p.apply(this,arguments);reelAfterPaint(f&&f.motion||'',f&&!f.boards?f.a:null)}}
animateBoard=async function(){reelPrev=null;displayBoard(board,[],'spin');await wait(60)}
// Giros gratis automáticos: uno tras otro, con una pausa corta para que se entienda, sin tener que pulsar Girar
manualSpin=function(index){reelNew=true;
 if(window.H)return Promise.resolve()
 const msg=$('msg'),prior=msg?msg.textContent:'';if(msg)msg.textContent='Bono · Giro '+index
 return new Promise(r=>setTimeout(()=>{cue('spin');r()},gameDelay(650)))
}
// Hold & Win (Gata Faraona, Michi Grafiti, Engranajes): las fichas ganadas quedan fijas y cada casilla vacía es
// su propio rodillo que gira y se detiene una por una (columna por columna). En la última vida, las dos últimas
// casillas se encienden en fuego y tardan más, para que se vea si entra o no la ficha que te salva.
function stripPreview(html){const tmp=document.createElement('template');tmp.innerHTML=html;tmp.content.querySelectorAll('.hValue,.mVal,.wolfVal,.wValue,.rwHoldCellMoney,b,strong,em').forEach(x=>x.remove());return tmp.innerHTML}
function holdSpin(spin,lastLife,options={}){
 if(reelReduced())return Promise.resolve()
 const hosts=reelHosts();if(!hosts.length||!spin.length)return Promise.resolve()
 const cells=hosts.flatMap(reelCells),R=c=>c.getBoundingClientRect()
 for(const host of hosts)if(getComputedStyle(host).position==='static')host.style.position='relative'
 const fill=cells.filter((c,i)=>!spin.includes(i)&&!c.classList.contains('hEmpty')&&c.innerHTML.trim()).map(c=>c.innerHTML)
 spin.forEach(i=>{const c=cells[i];if(c&&!c.classList.contains('hEmpty')&&c.innerHTML.trim())fill.push(c.innerHTML)})
 const order=spin.filter(i=>cells[i]).sort((a,b)=>{const A=R(cells[a]),B=R(cells[b]);return Math.round(A.left-B.left)||A.top-B.top})
 const fast=typeof turbo!=='undefined'&&turbo,t=fast?.5:1,n=order.length
 const base=520*t,step=Math.max(15,Math.min(95,1150/Math.max(1,n)))*t,teaseAdd=fast?180:340
 const blank=order.map(i=>cells[i]).find(c=>c.classList.contains('hEmpty')||!c.innerHTML.trim())||cells.find(c=>c.classList.contains('hEmpty'))
 const blankCls=(blank?blank.className:'cell hEmpty').replace(/\b(lit|roll|pop|flip|rain|wave|orbit|spin|scHit)\b/g,'')
 let end=0
 order.forEach((i,o)=>{
  const c=cells[i],host=c.parentElement,hr=host.getBoundingClientRect(),r=R(c),tz=lastLife&&o>=n-2?o-(n-3):0
  const D=base+o*step+(lastLife?Math.max(0,o-(n-3))*teaseAdd:0)
  end=Math.max(end,D)
  const box=document.createElement('div');box.className='reelBox'
  box.style.cssText='left:'+(r.left-hr.left-host.clientLeft)+'px;top:'+(r.top-hr.top-host.clientTop)+'px;width:'+r.width+'px;height:'+r.height+'px'
  const P=6,item=(cls,h)=>'<div class="'+cls+'" style="width:'+r.width+'px;height:'+r.height+'px">'+h+'</div>'
  const rand=j=>fill.length&&(i+j)%4===0?item('cell rwReelPreview',stripPreview(fill[(i+j)%fill.length])):item(blankCls,'')
  const B=Array.from({length:P},(_,j)=>rand(j))
  const strip=document.createElement('div');strip.className='reelStrip'
  strip.innerHTML=item(c.className.replace(/\b(lit|roll|pop|flip|rain|wave|orbit|spin|scHit)\b/g,''),c.innerHTML)+B[0]+B[1]+B.join('')
  box.append(strip);host.append(box);c.style.visibility='hidden'
  const LAND=Math.min(D*.5,fast?240:380),loop=Math.max(1,D-LAND),A=3*r.height,Lp=P*r.height
  const per=Math.max(1,Math.round(loop/(P*(fast?40:52)))),cyc=loop/per
  strip.style.transform='translateY('+(-A-Lp)+'px)'
  reelAnimate(strip,A,Lp,r.height,D,LAND,per)
  if(tz>0){const from=o?base+(o-1)*step+Math.max(0,o-1-(n-3))*teaseAdd:0;setTimeout(()=>{box.classList.add('tease');reelTeaseSound(D-from)},from)}
  setTimeout(()=>{c.style.visibility='';box.remove();options.onLand?.(i)
   const hit=!c.classList.contains('hEmpty')&&c.innerHTML.trim()
   if(hit){c.classList.add('scHit');reelScatterSound(2,false)}else{reelOwn=true;try{cue('land',o%8)}finally{reelOwn=false}}
  },D)
 })
 reelEnd=Math.max(reelEnd,performance.now()+end+80)
 return new Promise(res=>setTimeout(res,end+120))
}
