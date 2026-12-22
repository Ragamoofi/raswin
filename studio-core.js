/* RasWin · preferencias cosméticas de Vida. No modifican ni calculan CLP. */
const RWStudio=(()=>{
 const themes={nocturno:{name:'Nocturno',accent:'#c6fa70',wall:'#27312d',floor:'#111916'},calido:{name:'Madera cálida',accent:'#e8b778',wall:'#493b30',floor:'#26211e'},costero:{name:'Costero',accent:'#89dbe1',wall:'#26434b',floor:'#142b35'},galeria:{name:'Galería',accent:'#d6c8fa',wall:'#40394e',floor:'#1e1a27'}};
 const slots={living:{label:'Sala de estar',cats:['hogar']},tech:{label:'Rincón tecnológico',cats:['tec']},art:{label:'Arte y decoración',cats:['arte']},display:{label:'Vitrina personal',cats:['relojes','joyas','moda']}};
 const routes={ciudad:{name:'Paseo urbano',desc:'Una vuelta por la ciudad, entre arquitectura y luces.'},costa:{name:'Ruta costera',desc:'Un recorrido tranquilo junto al océano.'},montana:{name:'Cordillera',desc:'Una ruta panorámica entre montañas.'}};
 const petActions={juego:'Jugar',paseo:'Pasear',descanso:'Descansar'};
 const businessPlans={
  experiencia:{name:'Experiencia del cliente',desc:'Diseña un servicio coherente y cómodo.'},operacion:{name:'Organización',desc:'Ordena tareas y recursos para mejorar el servicio.'},identidad:{name:'Identidad visual',desc:'Trabaja la presentación y el diseño del negocio.'}
 };
 const own=(items,catalog,cats=null)=>[...new Set((Array.isArray(items)?items:[]).filter(x=>x&&typeof x.id==='string'&&Object.hasOwn(catalog,x.id)).map(x=>x.id))].filter(id=>!cats||cats.includes(catalog[id].cat));
 const valid=(id,list)=>typeof id==='string'&&list.includes(id);
 const has=(obj,x)=>typeof x==='string'&&Object.hasOwn(obj,x);
 const plain=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
 const trim=(x,max)=>typeof x==='string'?x.trim().slice(0,max):'';
 const list=(x)=>Array.isArray(x)?x:[];
 function normalize(raw,items,catalog){
  raw=plain(raw);
  const homes=own(items,catalog,['casas']),vehicles=own(items,catalog,['autos','motos']),pets=own(items,catalog,['mascotas']),exp=own(items,catalog,['exp']),biz=own(items,catalog,['negocios']);
  const allHomes=['starter',...homes],rooms={};
  for(const id of allHomes){const r=plain(plain(raw.rooms)[id]);const room={theme:has(themes,r.theme)?r.theme:'nocturno',slots:{}};
   for(const [key,slot] of Object.entries(slots)){const value=plain(r.slots)[key];if(valid(value,own(items,catalog,slot.cats)))room.slots[key]=value}
   rooms[id]=room;
  }
  const petNames={},captions={},plans={};
  for(const id of pets){const n=trim(plain(raw.petNames)[id],30);if(n)petNames[id]=n}
  for(const id of exp){const n=trim(plain(raw.captions)[id],140);if(n)captions[id]=n}
  for(const id of biz){const p=plain(raw.plans)[id];if(has(businessPlans,p))plans[id]=p}
  const garage=[...new Set(list(raw.garage).filter(id=>valid(id,vehicles)))].slice(0,3);
  const wishlist=[...new Set(list(raw.wishlist).filter(id=>typeof id==='string'&&Object.hasOwn(catalog,id)))].slice(0,235);
  const journal=list(raw.journal).filter(e=>e&&Number.isFinite(e.ts)&&((e.type==='drive'&&typeof e.item==='string'&&Object.hasOwn(catalog,e.item)&&['autos','motos'].includes(catalog[e.item].cat)&&has(routes,e.action))||(e.type==='pet'&&typeof e.item==='string'&&Object.hasOwn(catalog,e.item)&&catalog[e.item].cat==='mascotas'&&has(petActions,e.action)))).slice(0,24).map(e=>({type:e.type,item:e.item,action:e.action,ts:e.ts}));
  return {version:1,home:valid(raw.home,allHomes)?raw.home:'starter',rooms,garage,garageTheme:has(themes,raw.garageTheme)?raw.garageTheme:'nocturno',petNames,captions,plans,wishlist,journal};
 }
 function apply(raw,items,catalog,cmd,now=Date.now()){
  const s=normalize(raw,items,catalog);if(!cmd||typeof cmd.type!=='string')return s;
  const {type,id,key,value}=cmd;
  switch(type){
   case 'home':if(has(s.rooms,id))s.home=id;break;
   case 'theme':if(has(s.rooms,s.home)&&has(themes,value))s.rooms[s.home].theme=value;break;
   case 'slot':if(has(slots,key)){if(value==='')delete s.rooms[s.home].slots[key];else if(valid(value,own(items,catalog,slots[key].cats)))s.rooms[s.home].slots[key]=value}break;
   case 'garage':if(valid(id,own(items,catalog,['autos','motos']))){if(s.garage.includes(id))s.garage=s.garage.filter(i=>i!==id);else if(s.garage.length<3)s.garage.push(id)}break;
   case 'garageTheme':if(has(themes,value))s.garageTheme=value;break;
   case 'wishlist':if(typeof id==='string'&&Object.hasOwn(catalog,id)){if(s.wishlist.includes(id))s.wishlist=s.wishlist.filter(i=>i!==id);else if(s.wishlist.length<235)s.wishlist.push(id)}break;
   case 'petName':if(valid(id,own(items,catalog,['mascotas'])))s.petNames[id]=trim(value,30);break;
   case 'caption':if(valid(id,own(items,catalog,['exp'])))s.captions[id]=trim(value,140);break;
   case 'plan':if(valid(id,own(items,catalog,['negocios']))){if(value==='')delete s.plans[id];else if(has(businessPlans,value))s.plans[id]=value}break;
   case 'drive':if(valid(id,own(items,catalog,['autos','motos']))&&has(routes,value)&&Number.isFinite(now))s.journal.unshift({type:'drive',item:id,action:value,ts:now});break;
   case 'pet':if(valid(id,own(items,catalog,['mascotas']))&&has(petActions,value)&&Number.isFinite(now))s.journal.unshift({type:'pet',item:id,action:value,ts:now});break;
  }
  return normalize(s,items,catalog);
 }
 return {themes,slots,routes,petActions,businessPlans,own,normalize,apply};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=RWStudio;
