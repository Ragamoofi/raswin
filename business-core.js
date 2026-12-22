/* Operaciones de negocios: proyectos deterministas, sin apuesta ni coste de CLP.
   Un premio fijo por etapa y modelo adquirido; el servidor recalcula la solución. */
const RWBusiness=(()=>{
 const stages=[
 {id:'apertura',title:'Preparar operación',desc:'Equilibra recursos, organización y servicio.',budget:13,quality:11,reward:180000,choices:[
 ['Herramientas',[['Equipo básico',2,2],['Equipo equilibrado',4,5],['Equipamiento premium',7,6]]],
 ['Organización',[['Plan simple',2,2],['Proceso definido',4,5],['Plan exhaustivo',7,7]]],
 ['Atención',[['Esencial',2,2],['Personalizada',4,4],['Completa',6,6]]]]},
 {id:'servicio',title:'Mejorar experiencia',desc:'Diseña un servicio de calidad dentro de los recursos disponibles.',budget:15,quality:15,reward:270000,choices:[
 ['Logística',[['Revisión básica',2,3],['Flujo optimizado',5,6],['Sistema avanzado',8,8]]],
 ['Equipo',[['Una sesión',3,3],['Formación interna',5,6],['Formación completa',8,8]]],
 ['Presentación',[['Ajustes mínimos',2,2],['Rediseño claro',4,5],['Producción integral',7,8]]]]},
 {id:'consolidacion',title:'Consolidar el negocio',desc:'Completa un plan de operación sostenible y bien coordinado.',budget:17,quality:18,reward:400000,choices:[
 ['Control',[['Manual básico',3,3],['Registro completo',5,6],['Sistema avanzado',8,8]]],
 ['Recursos',[['Suministro mínimo',3,3],['Plan equilibrado',6,7],['Plan intensivo',9,9]]],
 ['Servicio',[['Formato estándar',3,3],['Mejoras selectivas',5,6],['Atención completa',8,9]]]]}
 ];
 const validBusiness=(id,catalog)=>typeof id==='string'&&Object.hasOwn(catalog,id)&&catalog[id].cat==='negocios';
 const owns=(id,items,catalog)=>validBusiness(id,catalog)&&Array.isArray(items)&&items.some(x=>x&&x.id===id);
 const stage=id=>stages.find(s=>s.id===id);
 const key=(business,id)=>business+':'+id;
 const complete=(ledger,business,id)=>ledger?.[key(business,id)]===true;
 const available=(ledger,business,id)=>{const i=stages.findIndex(s=>s.id===id);return i>=0&&stages.slice(0,i).every(s=>complete(ledger,business,s.id))};
 function evaluate(id,selection){
  const s=stage(id);if(!s||!Array.isArray(selection)||selection.length!==s.choices.length||selection.some((v,i)=>!Number.isInteger(v)||!s.choices[i][1][v]))return null;
  const chosen=selection.map((v,i)=>s.choices[i][1][v]);const cost=chosen.reduce((n,r)=>n+r[1],0),quality=chosen.reduce((n,r)=>n+r[2],0);
  return {cost,quality,ok:cost<=s.budget&&quality>=s.quality};
 }
 function claim({business,id,selection,items,ledger,catalog}){
  if(!owns(business,items,catalog)||!available(ledger,business,id)||complete(ledger,business,id)||!evaluate(id,selection)?.ok)return null;
  const clean={};for(const b of Object.keys(catalog).filter(x=>validBusiness(x,catalog)))for(const s of stages)if(complete(ledger,b,s.id))clean[key(b,s.id)]=true;
  clean[key(business,id)]=true;return {ledger:clean,reward:stage(id).reward};
 }
 return {stages,stage,key,complete,available,evaluate,claim,owns};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=RWBusiness;
