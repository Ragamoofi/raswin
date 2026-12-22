/* RasWin · reglas puras de la carrera y economía de Vida. Sin acceso al DOM ni azar. */
const RWLife = (() => {
 const jobs = [
  {id:'barrio',title:'Feria de barrio',desc:'Prepara un puesto con un presupuesto pequeño.',budget:900,quality:7,reward:90000,choices:[['Puesto',[['Mesa usada',200,2],['Mesa reforzada',350,4],['Módulo premium',600,5]]],['Materiales',[['Básicos',180,2],['Durables',300,4],['Importados',520,5]]],['Presentación',[['Cartel manual',100,1],['Cartel impreso',220,3],['Letrero LED',400,4]]]]},
  {id:'atelier',title:'Taller de diseño',desc:'Equipa un espacio de trabajo funcional.',budget:1400,quality:10,reward:130000,choices:[['Herramientas',[['Kit básico',250,2],['Kit profesional',500,5],['Kit especializado',800,6]]],['Espacio',[['Compartido',350,3],['Privado',550,5],['Estudio premium',900,6]]],['Entrega',[['Manual',180,2],['Digital',300,4],['Express',520,5]]]]},
  {id:'expo',title:'Exposición privada',desc:'Organiza una muestra para visitantes con calidad suficiente.',budget:1800,quality:12,reward:180000,choices:[['Sala',[['Comunitaria',350,3],['Galería',650,5],['Palacio',1100,7]]],['Montaje',[['Reciclado',250,2],['Profesional',550,5],['Especializado',800,6]]],['Difusión',[['Vecinos',150,2],['Diseño propio',350,4],['Agencia',700,6]]]]},
  {id:'cafe',title:'Cafetería conceptual',desc:'Diseña un servicio equilibrado con el presupuesto disponible.',budget:2200,quality:14,reward:220000,choices:[['Equipo',[['Prensa francesa',350,3],['Máquina compacta',700,6],['Máquina industrial',1200,8]]],['Mobiliario',[['Reutilizado',300,3],['Diseño modular',650,6],['A medida',1000,8]]],['Carta',[['Clásica',220,2],['De temporada',440,4],['Especialidad',700,6]]]]},
  {id:'garage',title:'Garaje de colección',desc:'Organiza una vitrina funcional para una exposición de vehículos.',budget:3000,quality:17,reward:280000,choices:[['Iluminación',[['Básica',400,3],['Direccional',800,6],['Arquitectónica',1300,8]]],['Piso',[['Hormigón',500,4],['Resina',900,7],['Piedra pulida',1500,9]]],['Seguridad',[['Cerradura',350,3],['Sensores',650,5],['Control integral',1250,8]]]]},
  {id:'hotel',title:'Hotel boutique',desc:'Planifica una experiencia de hospedaje coherente.',budget:3800,quality:20,reward:350000,choices:[['Habitaciones',[['Sencillas',650,5],['Confort',1200,8],['Suite',1900,10]]],['Servicios',[['Esenciales',650,4],['Completos',1100,7],['Personalizados',1800,10]]],['Decoración',[['Local',500,4],['De autor',900,6],['Exclusiva',1600,8]]]]}
 ];
 const getJob=id=>jobs.find(j=>j.id===id);
 const evaluate=(id,selection)=>{
  const j=getJob(id);
  if(!j||!Array.isArray(selection)||selection.length!==j.choices.length||selection.some((n,i)=>!Number.isInteger(n)||!j.choices[i][1][n]))return null;
  const rows=selection.map((n,i)=>j.choices[i][1][n]);
  const cost=rows.reduce((s,r)=>s+r[1],0),quality=rows.reduce((s,r)=>s+r[2],0);
  return {cost,quality,ok:cost<=j.budget&&quality>=j.quality};
 };
 const completed=ledger=>jobs.filter(j=>ledger?.[j.id]===true);
 const claim=(id,selection,ledger)=>{
  const j=getJob(id),result=evaluate(id,selection);
  if(!result?.ok||ledger?.[id]===true)return null;
  return {reward:j.reward,ledger:{...Object.fromEntries(completed(ledger).map(x=>[x.id,true])),[id]:true}};
 };
 const collection=(items,catalog)=>{
  const ids=new Set((Array.isArray(items)?items:[]).filter(x=>x&&Object.hasOwn(catalog,x.id)).map(x=>x.id));
  const owned=[...ids].map(id=>catalog[id]),cats=new Set(owned.map(x=>x.cat));
  return {unique:ids.size,categories:cats.size,goals:[
   {title:'Primer objeto',now:ids.size,target:1},
   {title:'Coleccionista',now:ids.size,target:10},
   {title:'Mundo de posibilidades',now:cats.size,target:5},
   {title:'Mi propio hogar',now:owned.filter(x=>x.cat==='casas').length,target:1},
   {title:'Garaje personal',now:owned.filter(x=>x.cat==='autos'||x.cat==='motos').length,target:3},
   {title:'Vitrina de autor',now:owned.filter(x=>['arte','joyas','relojes'].includes(x.cat)).length,target:5}
  ]};
 };
 const worth=(items,catalog)=>(Array.isArray(items)?items:[]).reduce((sum,x)=>sum+(x&&Object.hasOwn(catalog,x.id)?catalog[x.id].price:0),0);
 const classify=(n,label)=>{
  label=String(label||'');
  if(/^(Compra ·|Venta ·|Bono diario|Ajuste|Oficio ·)/.test(label))return 'other';
  if(n<0)return 'stake';
  if(n>0&&/^(Premio|Devoluci|Póker · cierre de mano)/.test(label))return 'return';
  return 'other';
 };
 return {jobs,getJob,evaluate,claim,completed,collection,worth,classify};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=RWLife;
