// RasWin · Modo online con Firebase (Realtime Database): inicio con Google o invitado, saldo y bienes en la nube,
// perfiles de los amigos y muro en vivo. Si FB_CONFIG es null la página funciona en modo local.
const FB_CONFIG={apiKey:'AIzaSyBLtp_vrVvnX0pByi-az61eSb_8e0aNip0',authDomain:'raswin-1a8a2.firebaseapp.com',databaseURL:'https://raswin-1a8a2-default-rtdb.firebaseio.com',projectId:'raswin-1a8a2',storageBucket:'raswin-1a8a2.firebasestorage.app',messagingSenderId:'982742226545',appId:'1:982742226545:web:d767c08221ec982aac2dd0'}
const FB_V='11.0.2'
if(!RW_PREVIEW&&FB_CONFIG&&typeof document!=='undefined'){
rwSetSync('connecting','Conectando cuenta…');
(async()=>{
 const base='https://www.gstatic.com/firebasejs/'+FB_V+'/'
 const [{initializeApp},A,D]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-database.js')])
 const app=initializeApp(FB_CONFIG),auth=A.getAuth(app),db=D.getDatabase(app)
 const KEEP=['cash','last','items','month','home','name','photo','best','feat','sold']
 const DEF={cash:0,last:0,items:[],month:{},home:null,best:0,photo:'',feat:{},sold:0}
 let me=null,timer=null,unsubs=[],ready=false,generation=0,dirty=false,writing=Promise.resolve(),lastWrite=0,guestName=''
 const localSave=save
 const validUid=uid=>typeof uid==='string'&&/^[A-Za-z0-9_-]{1,128}$/.test(uid)
 function clearSubs(){unsubs.forEach(f=>f());unsubs=[];VIDA.others=[];VIDA.feed=[];VIDA.push=null;VIDA.rename=null}
 function normalItems(rows){return (Array.isArray(rows)?rows:Object.values(rows||{})).filter(x=>x&&typeof x.id==='string'&&Object.hasOwn(TIENDA,x.id)&&Number.isFinite(x.t)).slice(0,301).map(x=>({id:x.id,t:x.t,p:Number.isSafeInteger(x.p)&&x.p>=0?x.p:TIENDA[x.id].price}))}
 function normalNumber(n){return Number.isSafeInteger(n)&&n>=0?n:0}
 function normalProfile(p={}){return {...p,cash:normalNumber(p.cash),items:normalItems(p.items),month:p.month&&typeof p.month==='object'?p.month:{},name:typeof p.name==='string'?p.name.slice(0,24):'',photo:typeof p.photo==='string'&&p.photo.startsWith('https://')?p.photo:''}}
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

 const markLocal=(label='Modo local')=>{VIDA.online=false;VIDA.uid='local';rwUseStorage('rayo1');rwSetSync('local',label);localSave();paint();render()}
 window.fbGoogle=()=>A.signInWithPopup(auth,new A.GoogleAuthProvider()).then(()=>$('modal').close()).catch(err)
 window.fbGuest=()=>{const n=($('vGuest')?.value||'').trim();if(!n){err({message:'escribe tu nombre'});return}guestName=n.slice(0,24);A.signInAnonymously(auth).then(()=>$('modal').close()).catch(err)}
 window.fbLink=()=>A.linkWithPopup(me,new A.GoogleAuthProvider()).then(()=>$('modal').close()).catch(err)
 const snap=()=>{const d={updated:Date.now()};for(const k of KEEP)d[k]=state[k]===undefined?null:state[k];return JSON.parse(JSON.stringify(d,(k,v)=>v===undefined?null:v))}
 function flush(){
  clearTimeout(timer);timer=null
  if(!me||!ready||pendingRound||!dirty)return Promise.resolve(!dirty)
  const u=me.uid,epoch=generation,data=snap();dirty=false
  writing=writing.catch(()=>false).then(async()=>{
   if(epoch!==generation||me?.uid!==u||!ready)return false
   try{
    const delay=Math.max(0,800-(Date.now()-lastWrite));if(delay)await new Promise(r=>setTimeout(r,delay))
    if(epoch!==generation||me?.uid!==u||!ready)return false
    data.updated=Date.now();await D.update(D.ref(db,'users/'+u),data);lastWrite=data.updated
    if(epoch===generation&&!dirty)rwSetSync('online','Guardado en la nube')
    return true
   }catch(e){if(epoch===generation){dirty=true;rwSetSync('error','No guardado · reintentar');console.warn('RasWin sync',e)}return false}
  })
  return writing
 }
 function push(){if(!me||!ready||pendingRound)return;dirty=true;rwSetSync('pending','Guardando…');clearTimeout(timer);timer=setTimeout(flush,1200)}
 save=function(){const r=localSave.apply(this,arguments);push();return r}
 window.fbOut=async()=>{if(pendingRound||busy||hand){err({message:'termina la partida antes de cerrar sesión'});return}
  await writing;const ok=await flush();if(!ok){err({message:'no se pudo sincronizar; inténtalo de nuevo antes de salir'});return}
  return A.signOut(auth).then(()=>location.reload()).catch(err)
 }
 // Best effort only: a browser may cancel asynchronous writes during navigation.
 addEventListener('pagehide',()=>{if(dirty&&ready&&me&&!pendingRound){clearTimeout(timer);timer=null;D.update(D.ref(db,'users/'+me.uid),snap()).catch(()=>{})}})
 addEventListener('beforeunload',e=>{if(pendingRound||hand||(ready&&(dirty||rwSyncMode==='pending'||rwSyncMode==='error'))){e.preventDefault();e.returnValue=''}})
 $('rwRetry')?.addEventListener('click',()=>{if(ready&&dirty)flush()})
 A.onAuthStateChanged(auth,async u=>{
  const epoch=++generation;clearTimeout(timer);timer=null;clearSubs();me=u;ready=false;dirty=false;lastWrite=0
  if(!u){markLocal();return}
  rwSetSync('loading','Cargando perfil…')
  try{
   if(!validUid(u.uid))throw Error('Identificador no válido')
   const ref=D.ref(db,'users/'+u.uid),s=await D.get(ref)
   if(epoch!==generation)return
   rwUseStorage('rayo1:'+u.uid)
   if(s.exists()){
    const d=normalProfile(s.val());
    for(const k of KEEP)state[k]=d[k]!==undefined?d[k]:(DEF[k]!==undefined?JSON.parse(JSON.stringify(DEF[k])):undefined)
    lastWrite=Number(d.updated)||0
   }else{
    Object.assign(state,JSON.parse(JSON.stringify(DEF)),{log:[],free:{},rwCareer:{}})
    delete state.pokerHand
    state.name=(guestName||u.displayName||'Jugador').slice(0,24);state.photo=u.photoURL||''
    const d={...snap(),created:Date.now()};await D.set(ref,d);lastWrite=d.updated
    if(epoch!==generation)return
   }
   if(!state.photo&&u.photoURL)state.photo=u.photoURL
   guestName='';VIDA.online=true;VIDA.uid=u.uid;ready=true;localSave();rwSetSync('online','Perfil online');paint();render()
   VIDA.push=e=>{if(ready&&generation===epoch&&me?.uid===u.uid)D.push(D.ref(db,'feed'),JSON.parse(JSON.stringify(e))).catch(()=>{})}
   VIDA.rename=()=>push()
   unsubs.push(D.onValue(D.ref(db,'users'),qs=>{if(epoch!==generation)return;const o=qs.val()||{};VIDA.others=Object.entries(o).filter(([id,p])=>id!==u.uid&&validUid(id)&&p&&typeof p==='object').map(([id,p])=>({...normalProfile(p),uid:id}))}))
   unsubs.push(D.onValue(D.query(D.ref(db,'feed'),D.orderByChild('ts'),D.limitToLast(40)),qs=>{if(epoch!==generation)return;const a=[];qs.forEach(c=>{const e=c.val();if(e&&typeof e.text==='string')a.push(e)});VIDA.feed=a.reverse()}))
  }catch(e){if(epoch!==generation)return;console.warn('RasWin online',e);markLocal('Cuenta no disponible · local');rwSetSync('error','Cuenta no disponible · local')}
 })
})().catch(e=>{console.warn('RasWin online no disponible',e);rwSetSync('error','Sin conexión · modo local')})
}
