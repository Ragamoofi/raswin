// RasWin · "Mi vida": tienda con marcas reales, perfil propio y de los amigos, top del mes y muro.
// Funciona solo (modo local) y, si online.js conecta Firebase, con todos los jugadores.
// Datos propios en state: items [{id,t,p}], home (id de propiedad de fondo), month {'AAAA-MM': ganancia neta}, feed local.
// Las imágenes de los productos van en arte/tienda/<id>.png; mientras no existan se dibuja una ilustración de su categoría.
state.items??=[];state.month??={};state.home??=null;state.name??='';state.best??=0
const VIDA={online:false,uid:'local',others:[],feed:[],push:null}
const vMonth=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')
const MESES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre']
const vMonthName=k=>{const [y,m]=k.split('-');return MESES[+m-1]+' '+y}
const vEsc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
function vShort(n){const a=Math.abs(n),s=n<0?'−':'',f=x=>(+x.toFixed(x<10?1:0)).toLocaleString('es-CL');if(a>=1e12)return s+'$'+f(a/1e12)+' billones';if(a>=1e9)return s+'$'+f(a/1e9)+' mil millones';if(a>=1e6)return s+'$'+f(a/1e6)+' millones';return s+money(Math.round(a))}

// ── Ilustraciones, colores y textos por categoría ──
const VCAT={
 tec:{c:'#7d8cff',d:'Celulares, consolas, computadores y pantallas de última generación.',i:'<rect x="20" y="7" width="24" height="50" rx="6"/><path d="M28 12h8M29 51h6"/><path d="M24 18h16v26H24z" opacity=".35"/>'},
 hogar:{c:'#7d8cff',d:'Lo mejor para la casa: café de barista, parrillas y spa.',i:'<path d="M13 26h31v11a13 13 0 0 1-13 13h-5a13 13 0 0 1-13-13z"/><path d="M44 30h4a6 6 0 0 1 0 12h-5"/><path d="M22 11c0 4 4 4 4 8M31 11c0 4 4 4 4 8"/><path d="M10 56h40"/>'},
 moda:{c:'#ff8ad8',d:'Zapatillas, carteras y ropa de las marcas que todos miran.',i:'<path d="M12 26h40l-4 28H16z"/><path d="M23 26v-5a9 9 0 0 1 18 0v5"/><path d="M12 34h40" opacity=".4"/>'},
 joyas:{c:'#ffd24a',d:'Diamantes, oro y las joyerías más famosas del mundo.',i:'<path d="M13 24l9-11h20l9 11-19 28z"/><path d="M13 24h38M22 13l10 39M42 13L32 52M25 24l7-11 7 11"/>'},
 relojes:{c:'#ffd24a',d:'Desde un G-Shock hasta las piezas que valen más que una casa.',i:'<circle cx="32" cy="32" r="14"/><circle cx="32" cy="32" r="10" opacity=".4"/><path d="M25 19l2-11h10l2 11M25 45l2 11h10l2-11M32 25v7l5 4M46 30h3"/>'},
 motos:{c:'#ff5d73',d:'Scooters para la ciudad y superbikes para la pista.',i:'<circle cx="15" cy="44" r="9"/><circle cx="49" cy="44" r="9"/><path d="M15 44l11-15h13l10 15M26 29l-4-7h-7M39 29l6-9h7M30 29l3 9h10"/>'},
 autos:{c:'#ff5d73',d:'Del primer auto 0 km a los hiperdeportivos de colección.',i:'<path d="M5 41c0-3 2-5 5-5.5l8-1.6 8-7.4c2-1.7 4.5-2.5 7.5-2.5h10c3 0 5.5 1.2 7.4 3.4l5 5.6 3.2 1c2 .7 3 2.3 3 4.5V45H5z"/><circle cx="18" cy="45" r="5.5"/><circle cx="47" cy="45" r="5.5"/><path d="M25 34l6-6h10l6 6z" opacity=".5"/>'},
 casas:{c:'#3ee0a1',d:'Departamentos, casas y mansiones. La que elijas será el fondo de tu vida.',i:'<path d="M7 31L32 12l25 19"/><path d="M14 26v28h36V26"/><path d="M27 54V40h10v14"/><path d="M19 32h6v6h-6zM39 32h6v6h-6z" opacity=".5"/>'},
 nautica:{c:'#5ab8ff',d:'Motos de agua, veleros y yates para el verano infinito.',i:'<path d="M6 41h52l-7 10H13z"/><path d="M14 41l4-12h23l8 12M22 29l3-8h11l5 8"/><path d="M4 57c4 0 4-2 8-2s4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2 4 2 8 2 4-2 8-2" opacity=".5"/>'},
 aire:{c:'#5ab8ff',d:'Avionetas, helicópteros y jets privados.',i:'<path d="M32 6c3 0 4 4 4 8v12l20 12v6l-20-6v10l6 5v4l-10-3-10 3v-4l6-5V38L8 44v-6l20-12V14c0-4 1-8 4-8z"/>'},
 arte:{c:'#c58cff',d:'Obras de artistas chilenos y de los grandes maestros.',i:'<rect x="9" y="11" width="46" height="42" rx="2"/><rect x="15" y="17" width="34" height="30" opacity=".4"/><path d="M15 43l11-12 8 8 6-6 9 10"/><circle cx="40" cy="25" r="3"/>'},
 mascotas:{c:'#ffb35a',d:'Compañeros de vida, de un golden a un tigre blanco.',i:'<path d="M32 33c-8 0-15 8-15 14 0 4 4 6 8 4 4-2 10-2 14 0 4 2 8 0 8-4 0-6-7-14-15-14z"/><circle cx="17" cy="27" r="4.5"/><circle cx="26" cy="17" r="4.5"/><circle cx="38" cy="17" r="4.5"/><circle cx="47" cy="27" r="4.5"/>'},
 exp:{c:'#c58cff',d:'Momentos que no se compran en ninguna otra parte.',i:'<path d="M7 20h50v8a4 4 0 0 0 0 8v8H7v-8a4 4 0 0 0 0-8z"/><path d="M41 21v22" stroke-dasharray="3 3"/><path d="M17 28h16M17 35h10" opacity=".5"/>'},
 negocios:{c:'#9be15d',d:'Que la plata trabaje: desde un carrito de completos a un club de fútbol.',i:'<path d="M10 26l4-13h36l4 13"/><path d="M10 26c0 4 3 6 6.5 6S23 30 23 26c0 4 3 6 6.5 6S36 30 36 26c0 4 3 6 6.5 6S54 30 54 26"/><path d="M14 32v21h36V32M28 53V41h8v12"/>'}
}
const vImgOf=(n,cls='')=>typeof VIDA_ART!=='undefined'&&VIDA_ART.has(n+'.png')?'<img class="vArtImg '+cls+'" alt="" src="arte/vida/'+n+'.png">':''
const vdIcon=(cat,cls='')=>vImgOf('cat-'+cat,'vIco '+cls)||'<svg class="vIco '+cls+'" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(VCAT[cat]?.i||'')+'</svg>'
const VUI={
 shop:'<path d="M5 9h14l-1.5 11h-11z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>',
 life:'<path d="M3 11l9-7 9 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
 top:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3"/>',
 cash:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
 gem:'<path d="M6 8l3-4h6l3 4-6 12z"/><path d="M6 8h12"/>',
 up:'<path d="M4 16l6-6 4 4 6-7"/><path d="M15 7h5v5"/>',
 crown:'<path d="M4 18h16l1-11-5 4-4-6-4 6-5-4z"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
}
const vUi=(k,cls='')=>'<svg class="vUi '+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+VUI[k]+'</svg>'

// Niveles de precio y de estatus
const VTIER=[['Esencial','t0'],['Premium','t1'],['Lujo','t2'],['Ultra lujo','t3'],['Leyenda','t4']]
const VRANK={};for(const [,,rows] of TIENDA_CATS){const r=[...rows].sort((a,b)=>a[3]-b[3]);r.forEach((x,i)=>VRANK[x[0]]=i===r.length-1?4:Math.min(3,Math.floor(i/(r.length-1)*4)))}
const vTier=it=>VTIER[VRANK[it.id]??0]
const VSTATUS=[[0,'Recién llegado'],[5e6,'Trabajador'],[3e7,'Emprendedor'],[1.5e8,'Acomodado'],[1e9,'Millonario'],[1e10,'Magnate'],[1e11,'Multimillonario'],[1e12,'Leyenda viva']]
function vStatus(w){let i=0;while(i+1<VSTATUS.length&&w>=VSTATUS[i+1][0])i++;const nx=VSTATUS[i+1];return {i,label:VSTATUS[i][1],next:nx,pct:nx?Math.max(0,Math.min(1,(w-VSTATUS[i][0])/(nx[0]-VSTATUS[i][0]))):1}}

// ── Registro de la ganancia del mes: solo cuenta lo que se apuesta y se gana jugando ──
{const c0=change;change=function(n,label){
 if(!/^(Bono diario|Compra|Venta|Ajuste|Oficio|Negocio)/.test(label||'')){const k=vMonth();state.month[k]=(state.month[k]||0)+n}
 return c0.apply(this,arguments)}}
// Premios grandes al muro (×100 o más)
{const f0=finish;finish=function(n,desc){const cost=paidCost,game=names[g];const r=f0.apply(this,arguments)
 try{const x=cost?n/cost:0;if(!sandboxPlay&&cost&&x>=100){state.best=Math.max(state.best||0,Math.floor(n));save();vFeed('ganó '+money(Math.floor(n))+' (×'+Math.floor(x).toLocaleString('es-CL')+') en '+game,'win')}}catch(e){}
 return r}}

function vFeed(text,kind,extra={}){const e={uid:VIDA.uid,name:vMe().name,photo:state.photo||'',text,kind,ts:Date.now(),...extra}
 if(VIDA.push)VIDA.push(e);else{state.feed=[e,...(state.feed||[])].slice(0,40);save()}}
function vMe(){return {uid:VIDA.uid,name:state.name||'Tú',photo:state.photo||'',cash:state.cash,items:state.items,month:state.month,home:state.home,best:state.best||0,me:true}}
function vPlayers(){return [vMe(),...VIDA.others.filter(p=>p.uid!==VIDA.uid)]}
const vWorth=p=>RWLife.worth(p.items,TIENDA)
function vHomeOf(p){const own=(p.items||[]).filter(it=>TIENDA_HOME.has(it.id));if(!own.length)return null
 if(p.home&&own.some(it=>it.id===p.home))return p.home;return own.reduce((a,b)=>TIENDA[b.id].price>TIENDA[a.id].price?b:a).id}
const vArt=id=>typeof TIENDA_ART!=='undefined'&&TIENDA_ART.has(id)?'arte/tienda/'+TIENDA_ART.get(id):''
const RW_NEW_BIZ_ART=['puesto_cafe','vending','minimarket','cafeteria','lavanderia','lavado_autos','panaderia','restaurante','hostal'];
function vPic(it,cls=''){const u=vArt(it.id),col=VCAT[it.cat]?.c||'#7d8cff',bi=RW_NEW_BIZ_ART.indexOf(it.id)
 if(bi>=0)return '<div class="vPic rwBizSprite '+cls+'" role="img" aria-label="'+vEsc(it.brand+' '+it.name)+' (ilustración generada)" style="--cc:'+col+';--bx:'+(bi%3*50)+'%;--by:'+Math.floor(bi/3)*50+'%"></div>'
 if(u)return '<div class="vPic has '+cls+'" style="--cc:'+col+'"><img src="'+u+'" alt="'+vEsc(it.brand+' '+it.name)+'" loading=lazy></div>'
 const b=it.brand.length>14?'sm':it.brand.length>9?'md':''
 return '<div class="vPic ph r'+(VRANK[it.id]??0)+' '+cls+'" style="--cc:'+col+'"><i class=vSpot></i><div class=vPh>'+vdIcon(it.cat)+'<span class="vMark '+b+'">'+vEsc(it.brand)+'</span><span class=vModel>'+vEsc(it.name)+'</span></div></div>'}
function vAvatar(p,size=44,ring=''){let h=0;for(const ch of String(p.uid||p.name||''))h=(h*31+ch.charCodeAt(0))%360
 const s='width:'+size+'px;height:'+size+'px;background:linear-gradient(135deg,hsl('+h+' 75% 62%),hsl('+(h+50)%360+' 70% 45%))'
 return '<span class="vAva '+ring+'" style="'+s+'">'+(p.photo?'<img src="'+vEsc(p.photo)+'" alt="" referrerpolicy=no-referrer>':'<b style="font-size:'+Math.round(size*.42)+'px">'+vEsc((p.name||'?').trim().charAt(0).toUpperCase())+'</b>')+'</span>'}
const vTrophySvg=pos=>vImgOf('copa-'+pos,'vCup c'+pos)||'<svg class="vCup c'+pos+'" viewBox="0 0 48 56" aria-hidden="true"><defs><linearGradient id="cg'+pos+'" x1="0" x2="1"><stop offset="0" stop-color="var(--c1)"/><stop offset=".5" stop-color="var(--c2)"/><stop offset="1" stop-color="var(--c1)"/></linearGradient></defs><path d="M12 4h24v12a12 12 0 0 1-24 0z" fill="url(#cg'+pos+')"/><path d="M12 8H5v4a8 8 0 0 0 8 8M36 8h7v4a8 8 0 0 1-8 8" fill="none" stroke="var(--c2)" stroke-width="3"/><path d="M21 28h6v9h-6z" fill="var(--c1)"/><path d="M13 44h22l2 8H11z" fill="url(#cg'+pos+')"/><path d="M16 38h16v6H16z" fill="var(--c1)"/><text x="24" y="20" text-anchor="middle" font-size="11" font-weight="900" fill="#2a1a00">'+pos+'</text></svg>'

function vOpen(title,html,keep){resetSessionView();stopMusic();$('title').textContent=title;const b=$('body'),top=keep?b.scrollTop:0;b.innerHTML=html;$('modal').classList.add('vida');if(!$('modal').open)$('modal').showModal();b.scrollTop=top}
$('modal').addEventListener('close',()=>{$('modal').classList.remove('vida');document.querySelector('.vWin')?.remove()})
{const p0=play;play=function(){$('modal').classList.remove('vida');return p0.apply(this,arguments)}}
{const w0=wallet;wallet=function(){$('modal').classList.remove('vida');return w0.apply(this,arguments)}}
function vTabs(active){return '<nav class=vTabs>'+[['tienda','Tienda','shop','vShop()'],['vida','Mi vida','life','vLife()'],['studio','Mi espacio','gem','rwStudio()'],['business','Negocios','shop',"rwStudio('business')"],['top','Top del mes','top','vTop()']].map(([k,l,ic,fn])=>'<button class="'+(k===active?'on':'')+'" onclick="'+fn+'">'+vUi(ic)+l+'</button>').join('')+'</nav>'}

// ── Tienda ──
let vCat='autos',vQ='',vSort='asc',vAfford=false
function vShop(cat=vCat,keep){vCat=cat
 const q=vQ.trim().toLowerCase(),all=Object.values(TIENDA)
 let list=all.filter(it=>q?(it.brand+' '+it.name+' '+it.catLabel).toLowerCase().includes(q):it.cat===vCat)
 if(vAfford)list=list.filter(it=>it.price<=state.cash)
 list.sort((a,b)=>vSort==='asc'?a.price-b.price:b.price-a.price)
 const own=id=>state.items.filter(x=>x.id===id).length
 const catRows=all.filter(it=>it.cat===vCat),lbl=TIENDA_CATS.find(c=>c[0]===vCat)[1],col=VCAT[vCat].c
 const banner=q?'<section class="vBanner" style="--cc:#7d8cff"><div><small>Búsqueda</small><h2>“'+vEsc(vQ.trim())+'”</h2><p>'+list.length+' resultado'+(list.length===1?'':'s')+' en toda la tienda</p></div></section>'
  :'<section class="vBanner" style="--cc:'+col+'">'+vdIcon(vCat,'big')+'<div><small>Categoría</small><h2>'+lbl+'</h2><p>'+VCAT[vCat].d+'</p><span class=vRange>'+catRows.length+' productos · desde '+vShort(Math.min(...catRows.map(r=>r.price)))+' hasta '+vShort(Math.max(...catRows.map(r=>r.price)))+'</span></div></section>'
 vOpen('Tienda',vTabs('tienda')
  +'<div class=vShopTop><div class=vCash>'+vUi('cash')+'<span>Tu saldo</span><b>'+money(state.cash)+'</b></div>'
  +'<label class=vSearchBox><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input id=vSearch type=search placeholder="Busca una marca o modelo: Rolex, Porsche, iPhone…" value="'+vEsc(vQ)+'"></label>'
  +'<div class=vTools><button class="vPill'+(vAfford?' on':'')+'" onclick="vAfford=!vAfford;vShop(vCat,1)">Me alcanza</button><button class=vPill onclick="vSort=vSort===\'asc\'?\'desc\':\'asc\';vShop(vCat,1)">Precio '+(vSort==='asc'?'↑':'↓')+'</button></div></div>'
  +'<div class=vCats>'+TIENDA_CATS.map(([k,l,rows])=>'<button class="'+(k===vCat&&!q?'on':'')+'" style="--cc:'+VCAT[k].c+'" onclick="vQ=\'\';vShop(\''+k+'\')">'+vdIcon(k)+'<span>'+l+'</span></button>').join('')+'<button class="rwRentTab" style="--cc:#c6fa70" onclick="rwShopRent()">'+vdIcon('negocios')+'<span>Arriendos</span></button></div>'
  +banner
  +'<div class=vGrid>'+list.map(it=>{const n=own(it.id),can=state.cash>=it.price&&state.items.length<301,t=vTier(it),pct=Math.min(99,Math.floor(state.cash/it.price*100))
   return '<article class="vCard'+(can?' can':'')+'" id="vc_'+it.id+'" style="--cc:'+(VCAT[it.cat]?.c)+'">'+vPic(it)+'<span class="vTier '+t[1]+'">'+t[0]+'</span>'+(n?'<span class=vOwn>'+vUi('gem')+(n>1?n+' ':'')+'Tuyo</span>':'')
    +'<div class=vInfo><small>'+vEsc(it.brand)+'</small><b>'+vEsc(it.name)+'</b><em>'+money(it.price)+'</em>'
    +(can?'<button class=vBuy onclick="vAsk(\''+it.id+'\')">Comprar</button>'
     :state.items.length>=301?'<div class=vNeed><span>Inventario lleno (301 bienes)</span></div>':'<div class=vNeed><span>Te faltan <b>'+vShort(it.price-state.cash)+'</b></span><div class=vBar title="Llevas el '+pct+' %"><i style="width:'+Math.max(pct,1)+'%"></i></div></div>')
    +'</div></article>'}).join('')+'</div>'
  +'<p class=vCredit>Fotos de Wikimedia Commons e ilustraciones generadas para los nuevos negocios · <a href="creditos.html" target=_blank rel=noopener>autores y licencias</a></p>'
  +(list.length?'':'<div class=vEmpty>'+vdIcon(q?'tec':vCat,'big')+'<p>'+(vAfford?'Con tu saldo actual no hay productos disponibles en esta categoría.':'Sin resultados para esa búsqueda.')+'</p></div>'),keep)
 {const on=document.querySelector('.vCats .on'),bar=on?.parentElement;if(on&&bar.scrollWidth>bar.clientWidth)bar.scrollLeft=on.offsetLeft-bar.clientWidth/2+on.clientWidth/2}
 const s=$('vSearch');s.oninput=()=>{vQ=s.value;const pos=s.selectionStart;vShop(vCat,1);const t=$('vSearch');t.focus();t.setSelectionRange(pos,pos)}
}
function vAsk(id){const it=TIENDA[id],card=$('vc_'+id);if(!card||state.cash<it.price)return
 card.querySelector('.vBuy').outerHTML='<div class=vConfirm><span>¿Lo compras por <b>'+money(it.price)+'</b>?</span><div><button class=vYes onclick="vBuy(\''+id+'\')">Sí, es mío</button><button onclick="vShop(vCat,1)">Cancelar</button></div></div>'}
function vBuy(id){const it=TIENDA[id];if(!it||!Object.hasOwn(TIENDA,id)||state.cash<it.price||state.items.length>=301)return vShop(vCat,1)
 state.items.push({id,t:Date.now(),p:it.price});const isHome=TIENDA_HOME.has(id);if(isHome)state.home=id
 change(-it.price,'Compra · '+it.brand+' '+it.name);vFeed('se compró '+it.brand+' '+it.name,'buy',{item:id,price:it.price})
 vShop(vCat,1);vCelebrate(it,isHome)}
function vCelebrate(it,isHome){document.querySelector('.vWin')?.remove();const t=vTier(it)
 const o=document.createElement('div');o.className='vWin';o.style.setProperty('--cc',VCAT[it.cat]?.c)
 o.innerHTML='<div class=vWinRays></div><div class=vWinBox><small>'+(isHome?'¡Bienvenido a tu nuevo hogar!':'¡Felicitaciones!')+'</small><h2>¡Es tuyo!</h2>'+vPic(it,'win')
  +'<p class=vWinName><span>'+vEsc(it.brand)+'</span>'+vEsc(it.name)+'</p><p class=vWinPrice>'+money(it.price)+' <i class="vTier '+t[1]+'">'+t[0]+'</i></p>'
  +'<div class=vWinBtns><button class=vYes onclick="this.closest(\'.vWin\').remove();vLife()">Ver en Mi vida</button><button onclick="this.closest(\'.vWin\').remove()">Seguir comprando</button></div></div>'
 const cf=o.querySelector('.vWinRays');for(let k=0;k<36;k++){const c=document.createElement('i');c.style.cssText='--x:'+(Math.random()*100).toFixed(1)+'%;--d:'+(Math.random()*.6).toFixed(2)+'s;--r:'+Math.floor(Math.random()*360)+'deg;--h:'+[48,90,200,320,0][k%5];cf.append(c)}
 $('modal').append(o);[523,659,784,1047,1319].forEach((f,i)=>{note(f,.5,.05,'triangle',i*.08);note(f*1.5,.4,.015,'sine',i*.08+.02)})}

// ── Mi vida (propia o de otro jugador) ──
const VSECT=[['Propiedades',['casas'],'casas'],['Garage',['autos','motos'],'autos'],['Puerto y hangar',['nautica','aire'],'nautica'],['Vitrina',['relojes','joyas','moda'],'joyas'],['Colección de arte',['arte'],'arte'],['Mascotas',['mascotas'],'mascotas'],['Negocios',['negocios'],'negocios'],['Experiencias vividas',['exp'],'exp'],['Tecnología y hogar',['tec','hogar'],'tec']]
function vSkyline(){let s='',x=0,seed=7;const r=()=>(seed=(seed*9301+49297)%233280)/233280
 while(x<1200){const w=30+r()*70,h=60+r()*180;s+='<rect x="'+x.toFixed(0)+'" y="'+(300-h).toFixed(0)+'" width="'+w.toFixed(0)+'" height="'+h.toFixed(0)+'"/>';for(let k=0;k<4;k++)if(r()>.55)s+='<rect class=w x="'+(x+6+r()*(w-14)).toFixed(0)+'" y="'+(300-h+10+r()*(h-30)).toFixed(0)+'" width="4" height="6"/>';x+=w+2}
 return '<svg class=vSky viewBox="0 0 1200 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+s+'</svg>'}
function vLife(uid=VIDA.uid){const p=vPlayers().find(x=>x.uid===uid)||vMe(),mine=p.uid===VIDA.uid
 const home=vHomeOf(p),worth=vWorth(p),total=p.cash+worth,k=vMonth(),net=(p.month||{})[k]||0,st=vStatus(total)
 const items=(p.items||[]).map((x,i)=>({...TIENDA[x.id],t:x.t,i})).filter(x=>x.id)
 const trophies=vTrophies().filter(t=>t.uid===p.uid),homeArt=(home&&vArt(home))||(typeof VIDA_ART!=='undefined'&&VIDA_ART.has('fondo-vida.jpg')?'arte/vida/fondo-vida.jpg':'')
 const sect=VSECT.map(([l,cats,ic])=>[l,ic,items.filter(x=>cats.includes(x.cat)).sort((a,b)=>b.price-a.price)]).filter(s=>s[2].length)
 vOpen(mine?'Mi vida':'La vida de '+(p.name||'jugador'),vTabs(mine?'vida':'')
  +'<section class="vHero'+(homeArt?' art':'')+'"'+(homeArt?' style="--bg:url('+homeArt+')"':'')+'>'+(homeArt?'':vSkyline())
  +'<div class=vHeroTop>'+(mine?'':'<button class=vBack onclick="vTop()">← Volver al top</button>')+'<span class=vWhere>'+vUi('life')+(home?vEsc(TIENDA[home].brand)+' · '+vEsc(TIENDA[home].name):'Sin casa propia todavía')+'</span></div>'
  +'<div class=vWho>'+vAvatar(p,84,'s'+st.i)+'<div class=vWhoTxt><span class="vStatus s'+st.i+'">'+vUi('crown')+st.label+'</span><h2>'+vEsc(p.name||'Jugador')+'</h2>'
  +(st.next?'<div class=vLvl><div class=vBar><i style="width:'+(st.pct*100).toFixed(1)+'%"></i></div><small>'+(mine?'Te faltan ':'Le faltan ')+vShort(st.next[0]-total)+' para <b>'+st.next[1]+'</b></small></div>':'<small class=vTopLvl>Nivel máximo alcanzado</small>')
  +(mine?'<button class=vLink onclick="vRename()">Cambiar nombre</button>':'')+'</div></div>'
  +'<div class=vStats><div class=hl>'+vUi('crown')+'<small>Patrimonio</small><b>'+vShort(total)+'</b></div><div>'+vUi('cash')+'<small>Saldo</small><b>'+vShort(p.cash)+'</b></div><div>'+vUi('gem')+'<small>En bienes · '+items.length+'</small><b>'+vShort(worth)+'</b></div><div>'+vUi('up')+'<small>Ganancia de '+MESES[new Date().getMonth()]+'</small><b class="'+(net>0?'up':net<0?'down':'')+'">'+(net>0?'+':'')+vShort(net)+'</b></div></div>'
  +'</section>'
  +'<section class=vShelf><h3 class=vH>'+vUi('top')+'Vitrina de trofeos <small>'+trophies.length+'</small></h3>'+(trophies.length?'<div class=vCups>'+trophies.map(t=>'<div class="vCupBox p'+t.pos+'">'+vTrophySvg(t.pos)+'<b>'+t.pos+'° lugar</b><small>'+vMonthName(t.month)+'</small><em>+'+vShort(t.net)+'</em></div>').join('')+'</div>'
   :'<p class=vShelfEmpty>'+(mine?'Termina un mes entre los tres que más ganaron y tu primer trofeo aparecerá aquí.':'Todavía no gana ninguna temporada.')+'</p>')+'</section>'
  +(sect.length?sect.map(([l,ic,list])=>'<section class=vSect><h3 class=vH style="--cc:'+VCAT[ic].c+'">'+vdIcon(ic)+l+' <small>'+list.length+' · '+vShort(list.reduce((a,b)=>a+b.price,0))+'</small></h3><div class="vGrid own">'+list.map(it=>'<article class="vCard mine'+(home===it.id?' home':'')+'" style="--cc:'+VCAT[it.cat].c+'">'+vPic(it)+(home===it.id?'<span class=vOwn>'+vUi('life')+'Vive aquí</span>':'')+'<div class=vInfo><small>'+vEsc(it.brand)+'</small><b>'+vEsc(it.name)+'</b><em>'+money(it.price)+'</em>'
    +(mine?'<div class=vOwnBtns id="vo_'+it.i+'">'+(TIENDA_HOME.has(it.id)&&home!==it.id?'<button onclick="vSetHome(\''+it.id+'\')">Vivir aquí</button>':'')+'<button class=vSell onclick="vSellAsk('+it.i+')">Vender</button></div>':'')+'</div></article>').join('')+'</div></section>').join('')
   :'<div class="vEmpty big">'+vdIcon('casas','big')+'<h3>'+(mine?'Tu vida está por empezar':'Todavía no tiene nada')+'</h3><p>'+(mine?'Explora encargos, organiza tu estudio y descubre bienes que quieras coleccionar.':'Cuando compre algo, aparecerá aquí.')+'</p>'+(mine?'<button class=vYes onclick="vShop()">Ir a la tienda</button>':'')+'</div>'));vRoomsEnhance(p,mine,items,home,sect)
}
// ── Salas de la casa: pestañas (Garage, Puerto y hangar, Vitrina…) con el objeto protagonista a lo grande ──
let vRoom='todo'
const vRoomKey=s=>s[1]
function vRoomsEnhance(p,mine,items,home,sect){
 const shelf=document.querySelector('#body .vShelf');if(!shelf)return
 const rooms=VSECT.map(([l,cats,ic])=>({label:l,key:ic,cats,list:items.filter(x=>cats.includes(x.cat)).sort((a,b)=>(b.t||0)-(a.t||0)),c:VCAT[ic].c}))
 const bar=document.createElement('nav');bar.className='vRoomsBar'
 bar.innerHTML='<button data-r=todo class="'+(vRoom==='todo'?'on':'')+'">'+vUi('life')+'Todo</button>'+rooms.map(r=>'<button data-r="'+r.key+'" style="--cc:'+r.c+'" class="'+(vRoom===r.key?'on ':'')+(r.list.length?'':'lock')+'">'+vdIcon(r.key)+r.label+(r.list.length?'<b>'+r.list.length+'</b>':'')+'</button>').join('')
 const stage=document.createElement('section');stage.className='vRoomStage'
 shelf.after(bar);bar.after(stage)
 const sects=[...document.querySelectorAll('#body .vSect')],byKey={};sect.forEach((s,i)=>{if(sects[i])byKey[s[1]]=sects[i]})
 const paint=()=>{
  bar.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.r===vRoom))
  sects.forEach(s=>s.style.display=vRoom==='todo'?'':'none')
  const e=document.querySelector('#body .vEmpty.big');if(e)e.style.display=vRoom==='todo'?'':'none'
  if(vRoom==='todo'){stage.style.display='none';return}
  stage.style.display='';const r=rooms.find(x=>x.key===vRoom)
  const bg=typeof VIDA_ART!=='undefined'&&(VIDA_ART.has('sala-'+r.key+'.jpg')?'sala-'+r.key+'.jpg':VIDA_ART.has('sala-'+r.key+'.png')?'sala-'+r.key+'.png':'')
  const style='--cc:'+r.c+(bg?';--bg:url(arte/vida/'+bg+')':'')
  if(!r.list.length){stage.innerHTML='<div class="vRoom empty'+(bg?' art':'')+'" style="'+style+'"><div class=vRoomIco>'+vdIcon(r.key)+'</div><h3>'+(mine?'Tu sala está vacía':'Aún no tiene nada aquí')+'</h3><p>'+(mine?'Aquí se verá lo que compres en '+r.label.toLowerCase()+'. Lo más nuevo siempre queda al frente.':'')+'</p>'+(mine?'<button class=vYes onclick="vShop(\''+r.cats[0]+'\')">Ir a comprar</button>':'')+'</div>';return}
  const fid=mine&&state.feat&&state.feat[r.key],pick=r.list.find(x=>x.i===fid)||(r.key==='casas'&&r.list.find(x=>x.id===home))||r.list[0]
  stage.innerHTML='<div class="vRoom'+(bg?' art':'')+'" style="'+style+'"><div class=vFeat>'+vPic(pick,'big')+'<div class=vFeatInfo><small>'+vEsc(pick.brand)+'</small><h3>'+vEsc(pick.name)+'</h3><em>'+money(pick.price)+'</em>'
   +(home===pick.id?'<span class=vOwn>'+vUi('life')+'Vive aquí</span>':'')
   +(mine?'<div class=vOwnBtns id="vo_'+pick.i+'">'+(TIENDA_HOME.has(pick.id)&&home!==pick.id?'<button onclick="vSetHome(\''+pick.id+'\')">Vivir aquí</button>':'')+'<button class=vSell onclick="vSellAsk('+pick.i+')">Vender</button></div>':'')+'</div></div>'
   +(r.list.length>1?'<div class=vThumbs><small>'+(mine?'Toca uno para ponerlo al frente':'Más de su colección')+'</small><div>'+r.list.map(x=>'<button class="'+(x.i===pick.i?'on':'')+'" data-i="'+x.i+'" title="'+vEsc(x.brand+' '+x.name)+'">'+vPic(x)+'</button>').join('')+'</div></div>':'')+'</div>'
  stage.querySelectorAll('.vThumbs button').forEach(b=>b.onclick=()=>{if(mine){state.feat=state.feat||{};state.feat[r.key]=+b.dataset.i;save()}else{const it=r.list.find(x=>x.i===+b.dataset.i);r.list.splice(r.list.indexOf(it),1);r.list.unshift(it)}paint()})
 }
 bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;vRoom=b.dataset.r;paint()}
 paint()
}
function vSetHome(id){state.home=id;save();vLife()}
function vRename(){const b=document.querySelector('.vWho .vLink');if(!b)return;b.outerHTML='<span class=vRen><input id=vName maxlength=24 value="'+vEsc(state.name||'')+'" placeholder="Tu nombre"><button class=vYes onclick="vSaveName()">Guardar</button></span>';const i=$('vName');i.focus();i.select();i.onkeydown=e=>{if(e.key==='Enter')vSaveName()}}
function vSaveName(){const n=($('vName')?.value||'').trim().slice(0,24);if(n){state.name=n;save();VIDA.rename?.(n)}vLife()}
function rwSaleValue(x){const it=TIENDA[x.id],p=it.cat==='negocios'&&Number.isSafeInteger(x.p)&&x.p>0?Math.min(it.price,x.p):it.price;return Math.floor(p*.7)}
function rwBusinessSaleBlocked(x){return x&&state.rwEnterprise?.businesses?.[x.id]?.mode==='owned'}
function vSellAsk(i){const x=state.items[i],box=$('vo_'+i);if(!x||!box||!Object.hasOwn(TIENDA,x.id))return;if(rwBusinessSaleBlocked(x)){alert('Cierra primero el negocio en Mis negocios.');return}const v=rwSaleValue(x)
 box.outerHTML='<div class=vConfirm><span>¿Venderlo por <b>'+money(v)+'</b>? (70 % del valor de reventa)</span><div><button class="vYes red" onclick="vSell('+i+')">Sí, vender</button><button onclick="vLife()">Cancelar</button></div></div>'}
function vSell(i){const x=state.items[i];if(!x||!Object.hasOwn(TIENDA,x.id))return;if(rwBusinessSaleBlocked(x)){alert('Cierra primero el negocio en Mis negocios.');return}const it=TIENDA[x.id],v=rwSaleValue(x)
 state.items.splice(i,1);state.sold=(state.sold||0)+v;if(state.home===x.id)state.home=null;change(v,'Venta · '+it.brand+' '+it.name);vFeed('vendió su '+it.brand+' '+it.name,'sell',{item:x.id});vLife()}

// ── Top del mes, trofeos y muro ──
function vTrophies(){const now=vMonth(),months=new Set(),out=[]
 for(const p of vPlayers())for(const m in p.month||{})if(m<now)months.add(m)
 for(const m of [...months].sort().reverse()){const rank=vPlayers().filter(p=>(p.month||{})[m]>0).sort((a,b)=>b.month[m]-a.month[m]).slice(0,3)
  rank.forEach((p,i)=>out.push({month:m,pos:i+1,uid:p.uid,name:p.name,photo:p.photo,net:p.month[m]}))}
 return out}
function vTop(){const k=vMonth(),ps=vPlayers(),netOf=p=>(p.month||{})[k]||0,rank=[...ps].sort((a,b)=>netOf(b)-netOf(a))
 const rich=[...ps].sort((a,b)=>(b.cash+vWorth(b))-(a.cash+vWorth(a))),maxRich=Math.max(1,...rich.map(p=>p.cash+vWorth(p))),tro=vTrophies(),past=[...new Set(tro.map(t=>t.month))]
 const now=new Date(),days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),left=days-now.getDate(),pct=(now.getDate()-1+now.getHours()/24)/days*100
 const feed=(VIDA.online?VIDA.feed:state.feed||[]).slice(0,30)
 const ago=t=>{const s=(Date.now()-t)/1000;return s<60?'recién':s<3600?'hace '+Math.floor(s/60)+' min':s<86400?'hace '+Math.floor(s/3600)+' h':'hace '+Math.floor(s/86400)+' d'}
 const fmt=v=>(v>0?'+':'')+vShort(v),go=p=>'data-rw-profile="'+vEsc(p.uid)+'"'
 const pod=[rank[1],rank[0],rank[2]].map((p,j)=>{const pos=[2,1,3][j];return p?'<button class="vPod p'+pos+(p.uid===VIDA.uid?' me':'')+'" '+go(p)+'>'+(pos===1?'<span class=vCrown>'+(vImgOf('corona','vUi')||vUi('crown'))+'</span>':'')+vAvatar(p,pos===1?78:62,'pod')+'<b>'+vEsc(p.name||'Jugador')+'</b><em class="'+(netOf(p)>0?'up':netOf(p)<0?'down':'')+'">'+fmt(netOf(p))+'</em><div class=vStep><span>'+pos+'</span></div></button>':'<div class="vPod p'+pos+' empty"><span class="vAva pod" style="width:62px;height:62px"><b>?</b></span><b>Libre</b><em>—</em><div class=vStep><span>'+pos+'</span></div></div>'}).join('')
 vOpen('Top del mes',vTabs('top')+'<div class=vTopGrid><div>'
  +'<section class=vSeason><div><small>Temporada en curso</small><h2>'+vMonthName(k)+'</h2></div><div class=vSeasonEnd><b>'+(left?left+' día'+(left===1?'':'s'):'Último día')+'</b><small>'+(left?'para el cierre':'¡se cierra hoy!')+'</small></div><div class=vBar><i style="width:'+pct.toFixed(1)+'%"></i></div><p>Clasificación provisional según los resultados del mes. Los bonos, compras y oficios no cuentan. Los trofeos se calculan con los datos disponibles; todavía no son resultados verificados.</p></section>'
  +'<div class=vPodium>'+pod+'</div>'
  +(rank.length>3?'<div class=vRank>'+rank.slice(3).map((p,i)=>'<button class="vRow'+(p.uid===VIDA.uid?' me':'')+'" '+go(p)+'><i>'+(i+4)+'</i>'+vAvatar(p,34)+'<span class=vRn>'+vEsc(p.name||'Jugador')+'</span><b class="'+(netOf(p)>0?'up':netOf(p)<0?'down':'')+'">'+fmt(netOf(p))+'</b></button>').join('')+'</div>':'')
  +'<h3 class=vH>'+vUi('crown')+'Los más ricos <small>saldo + bienes</small></h3><div class=vRank>'+rich.map((p,i)=>{const w=p.cash+vWorth(p);return '<button class="vRow rich'+(p.uid===VIDA.uid?' me':'')+'" '+go(p)+'><i>'+(i+1)+'</i>'+vAvatar(p,34)+'<span class=vRn>'+vEsc(p.name||'Jugador')+'<small>'+vStatus(w).label+'</small></span><b>'+vShort(w)+'</b><div class=vRichBar><i style="width:'+(w/maxRich*100).toFixed(1)+'%"></i></div></button>'}).join('')+'</div>'
  +(past.length?'<h3 class=vH>'+vUi('top')+'Temporadas anteriores</h3>'+past.map(m=>'<div class=vPast><b>'+vMonthName(m)+'</b><div>'+tro.filter(t=>t.month===m).map(t=>'<span class=p'+t.pos+'>'+vTrophySvg(t.pos)+vEsc(t.name||'Jugador')+' <em>+'+vShort(t.net)+'</em></span>').join('')+'</div></div>').join(''):'')
  +(VIDA.online?'':'<p class=vNote>Modo local: por ahora solo apareces tú. Cuando la página se conecte al servidor, aquí verás a todos tus amigos.</p>')
  +'</div><aside class=vWall><h3 class=vH>'+vUi('up')+'Muro <small>actividad compartida</small></h3><div class=vFeed>'+(feed.length?feed.map(e=>{const it=e.item&&TIENDA[e.item];return '<div class="vPost '+(['buy','sell','win'].includes(e.kind)?e.kind:'')+'">'+vAvatar(e,34)+'<div><p><b>'+vEsc(e.name||'Alguien')+'</b> '+vEsc(e.text)+'</p><small>'+ago(e.ts)+(e.price?' · '+vShort(e.price):'')+'</small></div>'+(it?'<div class=vPostPic>'+vPic(it,'mini')+'</div>':'')+'</div>'}).join('')
   :'<div class=vEmpty>'+vdIcon('exp','big')+'<p>Todavía no pasa nada. Las compras y los premios de ×100 o más aparecen aquí.</p></div>')+'</div></aside></div>')
 $('body').querySelectorAll('[data-rw-profile]').forEach(b=>b.onclick=()=>vLife(b.dataset.rwProfile));
}

// ── Botones en la cabecera ──
{const bar=document.querySelector('header .bar'),w=$('wallet'),nav=document.createElement('nav');nav.className='vNav';nav.setAttribute('aria-label','Mi vida');bar.insertBefore(nav,w)
 const mk=(id,label,ic,fn)=>{const b=document.createElement('button');b.id=id;b.className='vNavBtn';b.title=label;b.innerHTML=vUi(ic)+'<span>'+label+'</span>';b.onclick=fn;nav.append(b);return b}
 mk('vShopBtn','Tienda','shop',()=>vShop());mk('vLifeBtn','Mi vida','life',()=>vLife());mk('vTopBtn','Top','top',()=>vTop())}
