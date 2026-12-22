// RasWin · Arte de la tanda completa (ARTE_GPT_TANDA_COMPLETA.md): escenas de bono, mesas y portadas.
// build.cjs define ARTX = { 'escenas/6_oro': url, 'mesas/carta_reverso': url, … } con lo que exista en arte/.
// Todo tiene respaldo: si una imagen falta, se sigue viendo lo de antes.
// axUrl y axImg están en features.js (las usan también slots.js y effects.js)

// Selva Sagrada: oro escondido e hoyos excavados del Terremoto
{const g0=glyph;glyph=function(v){if(g===6&&(v===-1||v===-2)){const s=axImg('escenas/6_'+(v===-1?'oro':'tierra'),'');if(s)return s}return g0.apply(this,arguments)}}

// Cara o sello: la otra cara de la moneda
{const p0=prop;prop=function(i){if(g===15&&i===2){const s=axImg('mesas/moneda_sello','');if(s)return s}return p0.apply(this,arguments)}}

// Blackjack: cartas ilustradas (frente, figuras J/Q/K y reverso)
{const c0=cards;cards=function(p,d,h){
 if(!axUrl('mesas/carta_frente'))return c0.apply(this,arguments)
 const face=(x,hide)=>{
  if(hide)return '<span class="card cardArt back" style="background-image:url('+axUrl('mesas/carta_reverso')+')"></span>'
  const r='A23456789TJQK'[x%13].replace('T','10'),s='♠♣♥♦'[Math.floor(x/13)],fig={J:'carta_j',Q:'carta_q',K:'carta_k'}[r]
  const front=axUrl('mesas/carta_frente'),bg=fig&&axUrl('mesas/'+fig)?'url('+axUrl('mesas/'+fig)+'),url('+front+')':'url('+front+')'
  return '<span class="card cardArt'+(x>=26?' red':'')+(fig?' fig':'')+'" style="background-image:'+bg+'"><b>'+r+'<br>'+s+'</b>'+(fig?'':'<i>'+s+'</i>')+'</span>'
 }
 const show=(a,hide)=>a.map((x,i)=>face(x,hide&&i===1)).join('')
 $('dealer').innerHTML='Banca · '+score(h?d.slice(0,1):d)+'<p>'+show(d,h)+'</p>'
 $('player').innerHTML='Tú · '+score(p)+'<p>'+show(p)+'</p>';beep(370)
}}

// Ruleta: aro de madera y torreta central ilustrados sobre la rueda de siempre
const AX_IMG={}
function axPic(k){if(AX_IMG[k])return AX_IMG[k].complete&&AX_IMG[k].naturalWidth?AX_IMG[k]:null;const u=axUrl(k);if(!u)return null;const im=new Image();im.onload=()=>{if(g===13&&$('wheel'))wheel(0,0)};im.src=u;AX_IMG[k]=im;return null}
{const w0=wheel;wheel=function(rot,ball,r=244){
 const aro=axPic('mesas/ruleta_aro'),cen=axPic('mesas/ruleta_centro')
 if(!aro)return w0.apply(this,arguments)
 const cv=$('wheel'),c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height)
 const k=.84;c.setTransform(k,0,0,k,350,350)
 const disc=(x,y,size,color)=>{c.beginPath();c.arc(x,y,size,0,tau);c.fillStyle=color;c.fill()}
 let gold=c.createLinearGradient(-250,-250,250,250);['#a25115','#ffed9a','#a55818','#ffce64','#77340d'].forEach((s,i)=>gold.addColorStop(i/4,s))
 disc(0,0,330,'#352021');c.save();c.rotate(rot);c.textAlign='center';c.font='bold 31px Arial'
 ring.forEach((n,i)=>{c.beginPath();c.moveTo(0,0);c.arc(0,0,310,-Math.PI/2-step/2,-Math.PI/2+step/2);c.closePath();c.fillStyle=i?i%2?'#cf2339':'#161623':'#06955e';c.fill();c.strokeStyle='#ffc866';c.stroke();c.fillStyle='white';c.fillText(n,0,-268);c.rotate(step)})
 disc(0,0,218,gold);disc(0,0,205,'#451c14');disc(0,0,181,gold);disc(0,0,171,'#21141a')
 if(cen)c.drawImage(cen,-150,-150,300,300);else{for(let i=0;i<4;i++){c.fillStyle=gold;c.fillRect(-10,-130,20,130);disc(0,-130,22,gold);c.rotate(tau/4)}disc(0,0,52,gold)}
 c.restore()
 c.drawImage(aro,-410,-410,820,820)
 c.save();c.rotate(ball);disc(2,-r+3,17,'#0008');disc(0,-r,15,'white');c.restore()
}}

// Fondos de mesa (Blackjack, Ruleta, Dados) y portada nueva de Fénix de Obsidiana
{const pl=play;play=function(i){const v=pl.apply(this,arguments);const t={12:'blackjack_mesa',13:'ruleta_mesa',14:'dados_mesa'}[i],u=t&&axUrl('mesas/'+t);if(u&&$('stage'))$('stage').style.background='linear-gradient(#0006,#0008),url('+u+') center/cover';if(i===13)axPic('mesas/ruleta_aro'),axPic('mesas/ruleta_centro');return v}}
if(axUrl('portadas/fenix')){ART.covers[20]=axUrl('portadas/fenix');try{applyCovers()}catch(e){}}

// Gata Faraona: casillas vacías del Hold & Win como nichos de piedra
if(axUrl('escenas/29_casilla')&&typeof document!=='undefined'){const st=document.createElement('style');st.textContent='#matrix.skin29 .cell:empty{background:url('+axUrl('escenas/29_casilla')+') center/cover}';document.head.append(st)}
