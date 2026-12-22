/* RasWin · estudio personal, garaje, mascotas, recuerdos, proyectos y lista de deseos.
   Preferencias por cuenta y dispositivo; nunca se envían al saldo ni al ranking. */
const rwStudioCache=new Map();
let rwStudioNotice='',rwStudioView='home';
const rwStudioKey=()=> 'raswin.studio.v1:'+rwStorageKey;
function rwStudioRead(){
 const key=rwStudioKey();let raw=rwStudioCache.get(key);
 if(raw===undefined){try{raw=JSON.parse(localStorage.getItem(key)||'{}')}catch{raw={}}}
 return RWStudio.normalize(raw,state.items,TIENDA);
}
function rwStudioWrite(next){
 const key=rwStudioKey();rwStudioCache.set(key,next);
 try{localStorage.setItem(key,JSON.stringify(next));return true}catch{return false}
}
function rwStudioDo(cmd,view=rwStudioView){
 const next=RWStudio.apply(rwStudioRead(),state.items,TIENDA,cmd);
 rwStudioNotice=rwStudioWrite(next)?'Guardado en este dispositivo.':'Guardado solo durante esta sesión.';
 rwStudio(view,true);
}
const rwOwn=cats=>RWStudio.own(state.items,TIENDA,cats);
const rwItemLabel=id=>{const it=TIENDA[id];return it?vEsc(it.brand+' · '+it.name):''};
const rwPhoto=(id,cls='')=>id&&Object.hasOwn(TIENDA,id)?vPic(TIENDA[id],cls):'<div class="rwStudioEmpty">Espacio disponible</div>';
const rwThemeStyle=t=>'--rw-theme-accent:'+t.accent+';--rw-theme-wall:'+t.wall+';--rw-theme-floor:'+t.floor;
function rwThemeButtons(value,type){
 return '<div class="rwThemeList">'+Object.entries(RWStudio.themes).map(([k,t])=>'<button type="button" data-rw-cmd="'+type+'" data-value="'+k+'" aria-pressed="'+(value===k)+'" style="--swatch:'+t.accent+'"><i></i>'+vEsc(t.name)+'</button>').join('')+'</div>';
}
function rwPickOptions(ids,value,empty='Sin asignar'){
 return '<option value="">'+vEsc(empty)+'</option>'+ids.map(id=>'<option value="'+id+'" '+(id===value?'selected':'')+'>'+rwItemLabel(id)+'</option>').join('');
}
function rwStudioJournal(p){
 const entries=p.journal;
 return '<section class="rwStudioJournal"><h3>Diario de Vida</h3>'+(entries.length?'<ul>'+entries.slice(0,8).map(e=>'<li><span>'+rwItemLabel(e.item)+'</span><b>'+vEsc(e.type==='drive'?RWStudio.routes[e.action].name:RWStudio.petActions[e.action])+'</b><small>'+vEsc(new Date(e.ts).toLocaleDateString('es-CL'))+'</small></li>').join('')+'</ul>':'<p>Tus paseos y momentos con mascotas quedarán aquí.</p>')+'</section>';
}
function rwStudioHome(p){
 const prop=p.home==='starter'?null:p.home,room=p.rooms[p.home],t=RWStudio.themes[room.theme],homes=rwOwn(['casas']);
 return '<section class="rwStudioHero" style="'+rwThemeStyle(t)+'"><div class="rwStudioHomePhoto">'+(prop?rwPhoto(prop,'rwHeroPic'):'<div class="rwStarterRoom"><div class="rwWindow"></div><div class="rwSofa"></div><div class="rwLamp"></div></div>')+'</div><div class="rwStudioIntro"><small>TU ESPACIO PERSONAL</small><h2>'+(prop?rwItemLabel(prop):'Mi estudio')+'</h2><p>'+(prop?'Exhibe tus objetos en una composición personalizada.':'Un espacio base gratuito para que tu colección tenga un hogar desde el primer día.')+'</p><label>Espacio <select data-rw-select="home"><option value="starter" '+(!prop?'selected':'')+'>Mi estudio (gratuito)</option>'+homes.map(id=>'<option value="'+id+'" '+(id===p.home?'selected':'')+'>'+rwItemLabel(id)+'</option>').join('')+'</select></label><h3>Ambiente</h3>'+rwThemeButtons(room.theme,'theme')+'</div></section>'
 +'<section class="rwDecor" style="'+rwThemeStyle(t)+'"><header><h3>Decora tu espacio</h3><p>Usa bienes que ya tienes. Cambiar la distribución no cuesta CLP.</p></header><div class="rwDecorGrid">'+Object.entries(RWStudio.slots).map(([key,slot])=>'<article class="rwDecorSlot"><h4>'+vEsc(slot.label)+'</h4>'+rwPhoto(room.slots[key])+'<label><span class="rwSr">Objeto para '+vEsc(slot.label)+'</span><select data-rw-select="slot" data-key="'+key+'">'+rwPickOptions(rwOwn(slot.cats),room.slots[key])+'</select></label></article>').join('')+'</div></section>';
}
function rwStudioGarage(p){
 const vehicles=rwOwn(['autos','motos']),t=RWStudio.themes[p.garageTheme];
 return '<section class="rwGarage" style="'+rwThemeStyle(t)+'"><div class="rwStudioSectionHead"><div><small>EXHIBICIÓN</small><h2>Mi garaje</h2><p>Elige hasta tres modelos para tu vitrina y personaliza la luz ambiental.</p></div>'+rwThemeButtons(p.garageTheme,'garageTheme')+'</div><div class="rwGarageBays">'+Array.from({length:3},(_,i)=>'<div class="rwBay"><small>Puesto '+(i+1)+'</small>'+rwPhoto(p.garage[i])+(p.garage[i]?'<b>'+rwItemLabel(p.garage[i])+'</b><button data-rw-cmd="garage" data-id="'+p.garage[i]+'">Quitar de la vitrina</button>':'<p>Sin vehículo en exhibición</p>')+'</div>').join('')+'</div></section>'
 +'<section class="rwStudioSection"><h3>Vehículos propios · '+vehicles.length+'</h3>'+(vehicles.length?'<div class="rwStudioCards">'+vehicles.map(id=>'<article>'+rwPhoto(id)+'<h4>'+rwItemLabel(id)+'</h4><button data-rw-cmd="garage" data-id="'+id+'" '+(!p.garage.includes(id)&&p.garage.length===3?'disabled':'')+'>'+(p.garage.includes(id)?'Quitar de exhibición':'Exhibir')+'</button><label>Salida virtual <select data-route-for="'+id+'">'+Object.entries(RWStudio.routes).map(([k,r])=>'<option value="'+k+'">'+vEsc(r.name)+'</option>').join('')+'</select></label><button data-rw-drive="'+id+'">Registrar paseo</button></article>').join('')+'</div>':'<p>Los autos y las motos que adquieras aparecerán aquí.</p><button class="rwQuiet" data-rw-shopcat="autos">Ver tienda de autos</button>')+'</section>'+rwStudioJournal(p);
}
function rwStudioPets(p){
 const pets=rwOwn(['mascotas']);
 return '<section class="rwStudioSection"><div class="rwStudioSectionHead"><div><h2>Mis mascotas</h2><p>Ponles nombre y registra momentos con ellas. No hay penalizaciones si dejas de jugar.</p></div></div>'+(pets.length?'<div class="rwStudioCards">'+pets.map(id=>'<article>'+rwPhoto(id)+'<h4>'+vEsc(p.petNames[id]||TIENDA[id].brand)+'</h4><small>'+rwItemLabel(id)+'</small><label>Nombre <input type="text" maxlength="30" data-pet-name="'+id+'" value="'+vEsc(p.petNames[id]||'')+'"></label><button data-rw-name="'+id+'">Guardar nombre</button><div class="rwPetActions">'+Object.entries(RWStudio.petActions).map(([k,v])=>'<button data-rw-cmd="pet" data-id="'+id+'" data-value="'+k+'">'+vEsc(v)+'</button>').join('')+'</div></article>').join('')+'</div>':'<p>No tienes mascotas aún. Puedes visitar su catálogo cuando quieras.</p><button class="rwQuiet" data-rw-shopcat="mascotas">Ver mascotas</button>')+'</section>'+rwStudioJournal(p);
}
function rwStudioAlbum(p){
 const exp=rwOwn(['exp']);
 return '<section class="rwStudioSection"><div class="rwStudioSectionHead"><div><h2>Álbum de experiencias</h2><p>Guarda una nota de tus experiencias virtuales. Cada una tiene su propia ficha.</p></div></div>'+(exp.length?'<div class="rwStudioCards">'+exp.map(id=>'<article>'+rwPhoto(id)+'<h4>'+rwItemLabel(id)+'</h4><label>Recuerdo <textarea maxlength="140" data-caption="'+id+'" placeholder="Escribe una nota…">'+vEsc(p.captions[id]||'')+'</textarea></label><button data-rw-caption="'+id+'">Guardar recuerdo</button></article>').join('')+'</div>':'<p>Tu álbum está vacío por ahora.</p><button class="rwQuiet" data-rw-shopcat="exp">Ver experiencias</button>')+'</section>';
}
function rwStudioBusiness(p){
 const biz=rwOwn(['negocios']);
 return '<section class="rwStudioSection"><div class="rwStudioSectionHead"><div><h2>Mis negocios</h2><p>Define la prioridad de diseño y gestión para cada negocio. Son planes personales; todavía no producen ingresos online.</p></div></div>'+(biz.length?'<div class="rwStudioCards">'+biz.map(id=>'<article>'+rwPhoto(id)+'<h4>'+rwItemLabel(id)+'</h4><label>Plan de gestión <select data-rw-select="plan" data-id="'+id+'"><option value="">Seleccionar</option>'+Object.entries(RWStudio.businessPlans).map(([k,b])=>'<option value="'+k+'" '+(p.plans[id]===k?'selected':'')+'>'+vEsc(b.name)+'</option>').join('')+'</select></label><p>'+vEsc(RWStudio.businessPlans[p.plans[id]]?.desc||'Elige una prioridad para tu negocio.')+'</p><button data-rw-business="'+id+'">Gestionar operaciones</button><button data-rw-career>Resolver proyectos de planificación</button></article>').join('')+'</div>':'<p>Los negocios que adquieras aparecen aquí. También puedes resolver encargos sin comprar ninguno.</p><button class="rwQuiet" data-rw-career>Ir a los encargos</button>')+'</section>';
}
function rwStudioWishlist(p){
 const owned=new Set(rwOwn(null));
 return '<section class="rwStudioSection"><div class="rwStudioSectionHead"><div><h2>Mi lista de deseos</h2><p>Guarda objetos para encontrarlos después. No cambia tu saldo.</p></div><button data-rw-shopcat="autos">Explorar tienda</button></div>'+(p.wishlist.length?'<div class="rwStudioCards">'+p.wishlist.map(id=>'<article>'+rwPhoto(id)+'<h4>'+rwItemLabel(id)+'</h4><b>'+money(TIENDA[id].price)+'</b><small>'+(owned.has(id)?'En tu colección':'Guardado')+'</small><button data-rw-shopitem="'+id+'">Ver producto</button><button data-rw-cmd="wishlist" data-id="'+id+'">Quitar de la lista</button></article>').join('')+'</div>':'<p>Usa el botón “Guardar” de cualquier producto en la tienda.</p>')+'</section>';
}
function rwStudio(view='home',keep=false){
 const views={home:['Espacios',rwStudioHome],garage:['Garaje',rwStudioGarage],pets:['Mascotas',rwStudioPets],album:['Recuerdos',rwStudioAlbum],business:['Negocios',rwStudioBusiness],wishlist:['Mi lista',rwStudioWishlist]};
 if(!Object.hasOwn(views,view))view='home';rwStudioView=view;
 if(!keep)rwStudioNotice='';
 const p=rwStudioRead();
 vOpen('Estudio personal',vTabs('studio')+'<section class="rwStudio"><div class="rwStudioBar"><nav aria-label="Estudio personal">'+Object.entries(views).map(([k,v])=>'<button data-rw-view="'+k+'" aria-pressed="'+(view===k)+'">'+v[0]+'</button>').join('')+'</nav><small>Personalización en este dispositivo · sin cambios en el saldo</small></div><div class="rwStudioNotice" role="status">'+vEsc(rwStudioNotice)+'</div>'+views[view][1](p)+'</section>',keep);
 const host=$('body');
 host.querySelectorAll('[data-rw-view]').forEach(b=>b.onclick=()=>rwStudio(b.dataset.rwView));
 host.querySelectorAll('[data-rw-cmd]').forEach(b=>b.onclick=()=>rwStudioDo({type:b.dataset.rwCmd,id:b.dataset.id,key:b.dataset.key,value:b.dataset.value}));
 host.querySelectorAll('[data-rw-select]').forEach(b=>b.onchange=()=>rwStudioDo({type:b.dataset.rwSelect,id:b.dataset.rwSelect==='home'?b.value:b.dataset.id,key:b.dataset.key,value:b.value}));
 host.querySelectorAll('[data-rw-drive]').forEach(b=>b.onclick=()=>rwStudioDo({type:'drive',id:b.dataset.rwDrive,value:host.querySelector('[data-route-for="'+b.dataset.rwDrive+'"]').value}));
 host.querySelectorAll('[data-rw-name]').forEach(b=>b.onclick=()=>rwStudioDo({type:'petName',id:b.dataset.rwName,value:host.querySelector('[data-pet-name="'+b.dataset.rwName+'"]').value}));
 host.querySelectorAll('[data-rw-caption]').forEach(b=>b.onclick=()=>rwStudioDo({type:'caption',id:b.dataset.rwCaption,value:host.querySelector('[data-caption="'+b.dataset.rwCaption+'"]').value}));
 host.querySelectorAll('[data-rw-shopcat]').forEach(b=>b.onclick=()=>{vQ='';vAfford=false;vShop(b.dataset.rwShopcat)});
 host.querySelectorAll('[data-rw-shopitem]').forEach(b=>b.onclick=()=>{const it=TIENDA[b.dataset.rwShopitem];vQ=it.brand+' '+it.name;vAfford=false;vShop(it.cat)});
 host.querySelectorAll('[data-rw-career]').forEach(b=>b.onclick=()=>rwCareer());
 host.querySelectorAll('[data-rw-business]').forEach(b=>b.onclick=()=>rwBusinessView(b.dataset.rwBusiness));
}
{const original=vShop;vShop=function(cat=vCat,keep){
 original(cat,keep);
 const host=$('body'),p=rwStudioRead();
 const tools=host.querySelector('.vTools');
 if(tools){const btn=document.createElement('button');btn.className='vPill';btn.textContent='Mi lista · '+p.wishlist.length;btn.onclick=()=>rwStudio('wishlist');tools.append(btn)}
 host.querySelectorAll('.vCard[id^="vc_"]').forEach(card=>{
  const id=card.id.slice(3),info=card.querySelector('.vInfo');if(!Object.hasOwn(TIENDA,id)||!info)return;
  const btn=document.createElement('button');btn.type='button';btn.className='rwWishlistBtn';
  const paint=()=>{const saved=rwStudioRead().wishlist.includes(id);btn.textContent=saved?'Guardado ✓':'Guardar en mi lista';btn.setAttribute('aria-pressed',String(saved))};
  paint();btn.onclick=()=>{rwStudioWrite(RWStudio.apply(rwStudioRead(),state.items,TIENDA,{type:'wishlist',id}));paint();const count=tools?.lastElementChild;if(count)count.textContent='Mi lista · '+rwStudioRead().wishlist.length};info.append(btn)
 });
}}
{const original=vLife;vLife=function(uid=VIDA.uid){
 original(uid);
 if(uid!==VIDA.uid)return;
 const target=$('body').querySelector('.rwGoals');if(!target)return;
 target.insertAdjacentHTML('afterend','<section class="rwStudioEntry"><div><h3>Tu espacio personal</h3><p>Decora, exhibe vehículos, nombra mascotas y guarda recuerdos.</p></div><button class="vYes" data-rw-studio>Editar mi espacio</button></section>');
 $('body').querySelector('[data-rw-studio]').onclick=()=>rwStudio();
}}
{const original=vSell;vSell=function(index){original(index);rwStudioWrite(rwStudioRead())}}

/* La beta se sirve bajo la misma web, pero con caché y preferencias separadas.
   No carga Firebase y el perfil demo solo se puede agregar una vez. */
if(RW_PREVIEW){
 const banner=$('rwBetaBanner'),button=$('rwBetaDemo');
 banner.hidden=false;rwSetSync('local','Beta · partida separada');
 const paintDemo=()=>{button.disabled=!!state.rwBetaSample;button.textContent=state.rwBetaSample?'Perfil demo cargado':'Cargar perfil de demostración'};
 paintDemo();
 button.onclick=()=>{
  if(state.rwBetaSample||rwStorageKey!==RW_LOCAL_KEY||VIDA.online)return;
  const ids=['mediagua','nespresso','kindle','rembrandt','gshock','morning','swift','golden','lolla','completos','foodtruck','peluqueria'];
  const owned=new Set(state.items.map(x=>x.id));
  for(const id of ids){const it=TIENDA[id];if(it&&!owned.has(id)&&state.items.length<301)state.items.push({id,t:Date.now(),p:it.price})}
  state.cash=Math.max(state.cash,500000);state.home=state.home||'mediagua';state.rwBetaSample=true;
  save();render();paintDemo();vLife();
 };
}
