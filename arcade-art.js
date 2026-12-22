// Recursos compartidos solo por los cuatro tableros rápidos.
const arcAtlas=new Image()
function arcLoadArt(){
 if(!arcAtlas.src)arcAtlas.src=getComputedStyle(document.documentElement).getPropertyValue('--arcPieces').trim().slice(4,-1).replace(/["']/g,'')
}
function arcPlane(c,x,y,width,angle,now){
 if(!arcAtlas.naturalWidth)return
 c.save();c.translate(x,y);c.rotate(angle)
 c.drawImage(arcAtlas,16,69,402,292,-width*.5,-width*.36,width,width*.726)
 c.fillStyle='rgba(255,253,232,.28)'
 c.beginPath();c.ellipse(.40*width,-.03*width,.035*width,width*(.26+.04*Math.sin(now*.055)),0,0,Math.PI*2);c.fill()
 c.restore()
}
function arcNight(c,w,h,now){
 c.save()
 c.fillStyle='rgba(6,9,41,.38)';c.fillRect(0,0,w,h)
 for(let n=0;n<65;n++){
  const a=(n*83+21)%w,b=(n*n*41+49)%h
  c.fillStyle='rgba(210,235,255,'+(.34+.24*Math.sin(n+now*.001))+')'
  c.fillRect(a,b,1.7,1.7)
 }
 c.restore()
}
function arcPeg(c,x,y,contact){
 c.beginPath();c.arc(x,y,contact?6:4.3,0,7);c.fillStyle=contact?'#ffcb63':'#6273c0';c.fill()
 c.beginPath();c.arc(x-.7,y-1,contact?4.9:3.4,0,7);c.fillStyle=contact?'#fffdd4':'#defbff';c.fill()
 if(contact){c.beginPath();c.arc(x,y,11,0,7);c.strokeStyle='#ffea7d99';c.lineWidth=1.5;c.stroke()}
}
function arcOrb(c,p,b){
 c.save()
 b.tail??=[];b.tail.push(p);if(b.tail.length>10)b.tail.shift()
 b.tail.forEach(({x,y},i)=>{c.globalAlpha=.048*i;c.beginPath();c.arc(x,y,i*.8+.1,0,7);c.fillStyle='#ff52bc';c.fill()})
 c.globalAlpha=1
 const glass=c.createRadialGradient(p.x-3,p.y-4,0,p.x,p.y,10)
 ;['#fff','#ffaed9','#ff3196','#a6146d'].forEach((color,i)=>glass.addColorStop([0,.25,.63,1][i],color))
 c.beginPath();c.arc(p.x,p.y,9,0,7);c.fillStyle=glass;c.shadowColor='#ff3d9f';c.shadowBlur=16;c.fill()
 c.shadowBlur=0;c.strokeStyle='#ffcf6c';c.lineWidth=1.4;c.stroke();c.restore()
}
function arcFrame(i,root){
 if(i<100||i>103)return
 const tag=['Vuelo en directo','Cruce de carretera','Expedición de cristales','Circuito de neón'][i-100]
 const panel=document.createElement('header')
 panel.className='arcIdentity'
 panel.innerHTML='<i class="arcCover cover'+i+'"></i><div><small>'+tag+'</small><strong>'+names[i]+'</strong></div><button type="button" aria-label="Sonido del juego"></button>'
 const b=panel.querySelector('button')
 const sync=()=>{b.innerHTML=icon(state.mute?6:5);b.setAttribute('aria-pressed',String(!state.mute))}
 b.onclick=()=>{$('sound').click();sync()};sync()
 root.prepend(panel)
}
