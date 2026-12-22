// RasWin · Contador de "Intentos" para los bonos tipo hold and win
// (Lobo Boreal, Gata Faraona, Michi Grafiti y el Generador de Motor del Tiempo).
// Se dibuja a la derecha del tablero, dentro del escenario y sobre el fondo, fuera de las casillas.
// triesShow(n,max) lo crea o actualiza; triesHide() lo quita. Se ubica solo según dónde quedó el tablero.
let triesLast=null
function triesPlace(){
 const box=$('triesBox'),st=$('stage'),mx=$('matrix');if(!box||!st||!mx)return
 const s=st.getBoundingClientRect(),m=mx.getBoundingClientRect()
 box.classList.toggle('compact',s.right-m.right<120)
 const w=box.offsetWidth,h=box.offsetHeight,room=s.right-m.right
 let x=m.right-s.left+Math.max(10,(room-w)/2),y=m.top-s.top+(m.height-h)/2
 if(box.classList.contains('compact')){x=m.right-s.left-w;y=m.top-s.top-h-6}
 box.style.left=Math.round(x)+'px';box.style.top=Math.round(Math.max(4,y))+'px'
}
function triesSum(){
 const box=document.getElementById('triesBox');if(!box||window.__wolfSum===undefined)return
 rwBonusSet({'Valor de huellas':window.__wolfSum+'×'})
 let s=box.querySelector('.tSum');if(!s){s=document.createElement('div');s.className='tSum';s.innerHTML='<small>Suma</small><strong></strong>';box.append(s)}
 const el=s.querySelector('strong'),txt='×'+window.__wolfSum
 if(el.textContent!==txt){el.textContent=txt;s.classList.remove('bump');void s.offsetWidth;s.classList.add('bump')}
}
function triesShow(n,max=3){
 if(typeof document==='undefined')return
 const st=$('stage');if(!st)return
 let box=$('triesBox')
 if(!box){box=document.createElement('div');box.id='triesBox';box.setAttribute('aria-live','polite')
  box.innerHTML='<small>Intentos</small><b></b><div class=tPips></div>';st.append(box);triesLast=null;setTimeout(()=>box.classList.add('seen'),400)
  addEventListener('resize',triesPlace);box._t=setInterval(triesPlace,400)}
 box.querySelector('b').textContent=n
 box.querySelector('.tPips').innerHTML=Array.from({length:max},(_,i)=>'<i class="'+(i<n?'on':'')+'"></i>').join('')
 box.classList.toggle('last',n===1);box.classList.toggle('out',n===0)
 if(triesLast!==null&&n!==triesLast){const up=n>triesLast;box.classList.remove('up','down');void box.offsetWidth;box.classList.add(up?'up':'down')}
 triesLast=n;triesSum();triesPlace();rwBonusSet({'Intentos restantes':String(n)},n?'Conserva las piezas fijadas':'Fin de intentos')
}
function triesHide(){window.__wolfSum=undefined;const b=typeof document!=='undefined'&&$('triesBox');if(b){clearInterval(b._t);b.remove();removeEventListener('resize',triesPlace)}triesLast=null}
if(typeof play==='function'){const p0=play;play=function(){triesHide();return p0.apply(this,arguments)}}
