// RasWin · Modo online con Firebase (Realtime Database): inicio con Google o invitado, saldo y bienes en la nube,
// perfiles de los amigos y muro en vivo. Si FB_CONFIG es null la página funciona en modo local.
const FB_CONFIG={apiKey:'AIzaSyBLtp_vrVvnX0pByi-az61eSb_8e0aNip0',authDomain:'raswin-1a8a2.firebaseapp.com',databaseURL:'https://raswin-1a8a2-default-rtdb.firebaseio.com',projectId:'raswin-1a8a2',storageBucket:'raswin-1a8a2.firebasestorage.app',messagingSenderId:'982742226545',appId:'1:982742226545:web:d767c08221ec982aac2dd0'}
const FB_V='11.0.2'
if(FB_CONFIG&&typeof document!=='undefined')(async()=>{
 const base='https://www.gstatic.com/firebasejs/'+FB_V+'/'
 const [{initializeApp},A,D]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-database.js')])
 const app=initializeApp(FB_CONFIG),auth=A.getAuth(app),db=D.getDatabase(app)
 const KEEP=['cash','last','items','month','home','name','photo','best','feat','sold']
 const DEF={cash:0,last:0,items:[],month:{},home:null,best:0,photo:'',feat:{},sold:0}
 let me=null,timer=null,unsubs=[],ready=false
 const bar=document.querySelector('header .bar'),btn=document.createElement('button');btn.id='vLogin';btn.className='vNavBtn';document.querySelector('.vNav').append(btn)
 const paint=()=>{btn.innerHTML=vUi('user')+'<span>'+vEsc(me?(state.name||'Mi cuenta'):'Entrar')+'</span>';btn.classList.toggle('in',!!me)}
 btn.onclick=()=>me?account():login();paint()
 function login(){vOpen('Entrar a RasWin','<div class=vLoginBox><p>Entra para guardar tu plata y tus cosas en el servidor, y competir con tus amigos en el top del mes.</p>'
  +'<button class=vGoogle onclick="fbGoogle()">Entrar con Google</button><div class=vOr>o</div>'
  +'<input id=vGuest maxlength=24 placeholder="Tu nombre"><button class=vGuestBtn onclick="fbGuest()">Entrar como invitado</button>'
  +'<small>Como invitado tu cuenta queda solo en este navegador; con Google la recuperas en cualquier lado. Las cuentas nuevas parten de cero, con el bono diario disponible.</small><p id=vErr class=down></p></div>')}
 function account(){vOpen('Mi cuenta','<div class=vLoginBox>'+vAvatar(vMe(),72)+'<h2>'+vEsc(state.name||'Jugador')+'</h2><p>'+(me.isAnonymous?'Cuenta de invitado (solo en este navegador).':'Cuenta de Google · '+vEsc(me.email||''))+'</p>'
  +(me.isAnonymous?'<button class=vGoogle onclick="fbLink()">Pasar mi cuenta a Google</button>':'')
  +'<button class=vGuestBtn onclick="vLife()">Ver mi vida</button><button class="vGuestBtn out" onclick="fbOut()">Cerrar sesión</button><p id=vErr class=down></p></div>')}
 const err=e=>{const p=$('vErr');if(p)p.textContent='No se pudo: '+(e.code||e.message||e)}
 window.fbGoogle=()=>A.signInWithPopup(auth,new A.GoogleAuthProvider()).then(()=>$('modal').close()).catch(err)
 window.fbGuest=()=>{const n=($('vGuest')?.value||'').trim();if(!n){err({message:'escribe tu nombre'});return}state.name=n.slice(0,24);A.signInAnonymously(auth).then(()=>$('modal').close()).catch(err)}
 window.fbLink=()=>A.linkWithPopup(me,new A.GoogleAuthProvider()).then(()=>$('modal').close()).catch(err)
 window.fbOut=()=>A.signOut(auth).then(()=>location.reload())
 const snap=()=>{const d={updated:Date.now()};for(const k of KEEP)d[k]=state[k]===undefined?null:state[k];return JSON.parse(JSON.stringify(d,(k,v)=>v===undefined?null:v))}
 function push(){if(!me||!ready||pendingRound)return;clearTimeout(timer);timer=setTimeout(()=>{timer=null;D.update(D.ref(db,'users/'+me.uid),snap()).catch(e=>console.warn('RasWin sync',e))},1200)}
 {const s0=save;save=function(){const r=s0.apply(this,arguments);push();return r}}
 addEventListener('pagehide',()=>{if(timer&&ready&&me&&!pendingRound){clearTimeout(timer);timer=null;D.update(D.ref(db,'users/'+me.uid),snap())}})
 VIDA.push=e=>D.push(D.ref(db,'feed'),JSON.parse(JSON.stringify(e))).catch(()=>{})
 VIDA.rename=()=>push()
 A.onAuthStateChanged(auth,async u=>{unsubs.forEach(f=>f());unsubs=[];me=u;ready=false
  if(!u){VIDA.online=false;VIDA.uid='local';paint();return}
  try{
   const ref=D.ref(db,'users/'+u.uid),s=await D.get(ref)
   if(s.exists()){const d=s.val();for(const k of KEEP)state[k]=d[k]!==undefined?d[k]:(DEF[k]!==undefined?JSON.parse(JSON.stringify(DEF[k])):state[k])}
   else{Object.assign(state,JSON.parse(JSON.stringify(DEF)),{log:[]});state.name=state.name||u.displayName||'Jugador';state.photo=u.photoURL||'';await D.set(ref,{...snap(),created:Date.now()})}
   if(!state.photo&&u.photoURL)state.photo=u.photoURL
   VIDA.online=true;VIDA.uid=u.uid;ready=true;save();paint();render()
   unsubs.push(D.onValue(D.ref(db,'users'),qs=>{const o=qs.val()||{};VIDA.others=Object.entries(o).filter(([id])=>id!==u.uid).map(([id,p])=>({...p,uid:id,cash:p.cash||0,items:p.items||[],month:p.month||{}}))}))
   unsubs.push(D.onValue(D.query(D.ref(db,'feed'),D.orderByChild('ts'),D.limitToLast(40)),qs=>{const a=[];qs.forEach(c=>{a.push(c.val())});VIDA.feed=a.reverse()}))
  }catch(e){console.warn('RasWin online',e);VIDA.online=false}
 })
})().catch(e=>console.warn('RasWin online no disponible',e))
