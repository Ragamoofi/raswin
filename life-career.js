/* Vida 2.0 · encargos de planificación y colección. No requieren jugar al azar. */
let rwJobId=null,rwSelection=[],rwJobNote='';
const rwJobLedger=()=>state.rwCareer&&typeof state.rwCareer==='object'?state.rwCareer:{};
const rwIsLocal=()=>!VIDA.online&&VIDA.uid==='local'&&rwStorageKey===RW_LOCAL_KEY&&rwSyncMode!=='connecting'&&rwSyncMode!=='loading';
function rwGoals(p){
 const {unique,categories,goals}=RWLife.collection(p.items,TIENDA);
 return '<section class="rwGoals"><div class="rwSectionHead"><div><h3>Mi colección</h3><p>'+unique+' de '+Object.keys(TIENDA).length+' modelos · '+categories+' de '+TIENDA_CATS.length+' categorías</p></div><button class="rwQuiet" data-rw-career>Mis negocios</button></div><div class="rwGoalGrid">'+goals.map(x=>'<div class="rwGoal"><b>'+vEsc(x.title)+'</b><small>'+Math.min(x.now,x.target)+' / '+x.target+(x.now>=x.target?' · Completado':'')+'</small><progress value="'+Math.min(x.now,x.target)+'" max="'+x.target+'"></progress></div>').join('')+'</div></section>';
}
function rwCareer(){rwBizNotice='';rwStudio('business')}
{const original=vLife;vLife=function(uid=VIDA.uid){
 original(uid);
 const p=vPlayers().find(x=>x.uid===uid)||vMe();
 const shelf=$('body').querySelector('.vHero');if(!shelf)return;
 shelf.insertAdjacentHTML('afterend',rwGoals(p));
 $('body').querySelector('[data-rw-career]')?.addEventListener('click',()=>rwCareer());
}}
document.querySelectorAll('[data-rw-open]').forEach(b=>b.addEventListener('click',()=>{
 switch(b.dataset.rwOpen){case 'vida':vLife();break;case 'shop':vShop();break;case 'career':rwCareer();break;case 'catalog':$('nav').scrollIntoView({block:'start'});break}
}));
