// node build.cjs        → index.html y RasWin.html con las imágenes incrustadas (un solo archivo, funciona sin internet)
// node build.cjs --web  → carpeta web/ para GitHub Pages: la página liviana y cada imagen como archivo aparte
const WEB=process.argv.includes('--web')
const NOV=process.argv.includes('--sin-vertice') // publicar sin las máquinas Vértice mientras no estén terminadas
// Arte de Crazy Time: las imágenes livianas se incrustan en la página; las pesadas (más de 250 KB, como el fondo o el escenario del bono) se cargan desde arte/crazytime/
function ctArt(){const fsx=require('fs'),o={};if(!WEB&&fsx.existsSync('arte/crazytime'))for(const f of fsx.readdirSync('arte/crazytime')){if(!f.endsWith('.png')||f==='fondo.png'||fsx.statSync('arte/crazytime/'+f).size>250000)continue;o[f.slice(0,-4)]='data:image/png;base64,'+fsx.readFileSync('arte/crazytime/'+f).toString('base64')}if(fsx.existsSync('arte/rapidos'))for(const f of fsx.readdirSync('arte/rapidos')){if(f.endsWith('.png'))o['rapidos_'+f.slice(0,-4)]=WEB?'arte/rapidos/'+f:'data:image/png;base64,'+fsx.readFileSync('arte/rapidos/'+f).toString('base64')}return 'window.CT_ARTDATA='+JSON.stringify(o)+'\n'}
// Imágenes de la tienda (arte/tienda/<id>.png): solo la lista; se cargan como archivo
function vidaArt(){const fsx=require('fs'),d='arte/vida';const l=fsx.existsSync(d)?fsx.readdirSync(d).filter(f=>/\.(png|jpg)$/.test(f)).sort():[];return 'const VIDA_ART=new Set('+JSON.stringify(l)+');\n'}
function tiendaArt(){const fsx=require('fs'),d='arte/tienda';const m={};if(fsx.existsSync(d))for(const f of fsx.readdirSync(d).sort()){const x=f.match(/^(.+)\.(jpg|png|webp)$/);if(x&&(!m[x[1]]||x[2]==='png'))m[x[1]]=f}return 'const TIENDA_ART=new Map('+JSON.stringify(Object.entries(m))+');\n'}
// Símbolos nuevos de arte/simbolos/<id>_<n>.png y comodines <id>_wild.png (se incrustan si existen)
function symArt(){const fsx=require('fs'),d='arte/simbolos',S={},W={};if(fsx.existsSync(d))for(const f of fsx.readdirSync(d)){const m=f.match(/^(\d+)_(\d+|wild)\.png$/);if(!m)continue;const u=WEB||fsx.statSync(d+'/'+f).size>250000?d+'/'+f:'data:image/png;base64,'+fsx.readFileSync(d+'/'+f).toString('base64');if(m[2]==='wild')W[m[1]]=u;else(S[m[1]]??=[])[+m[2]]=u}return 'const WB_ART='+JSON.stringify(W)+';'+Object.entries(S).map(([k,v])=>'ART.symbols['+k+']=Object.assign(ART.symbols['+k+']||[],'+JSON.stringify(v)+');').join('')+'\n'}
function newArt(){const fsx=require('fs'),o={};for(const d of ['escenas','mesas','portadas']){const p='arte/'+d;if(!fsx.existsSync(p))continue;for(const f of fsx.readdirSync(p)){if(!f.endsWith('.png'))continue;const full=p+'/'+f;o[d+'/'+f.slice(0,-4)]=WEB||fsx.statSync(full).size>250000?full:'data:image/png;base64,'+fsx.readFileSync(full).toString('base64')}}return 'const ARTX='+JSON.stringify(o)+';\n'}
const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8').replace(/^\uFEFF/,'')
let html=read('shell.html')
function block(name,content){
 let start='/*'+name+'*/',end=name==='slotcss'?'/*endcss*/':'/*endjs*/'
 html=html.slice(0,html.indexOf(start)+start.length)+'\n'+content+'\n'+html.slice(html.indexOf(end))
}
block('slotcss',read('slots.css')+'\n'+read('hud.css')+'\n'+read('polish.css')+'\n'+read('horizon.css')+'\n'+read('arcade.css')+'\n'+read('arcade-art.css')+'\n'+(NOV?'':read('vertice.css'))+'\n'+read('vida.css')+'\n'+read('bonos.css')+'\n'+read('poker.css')+'\n'+read('life-career.css')+'\n'+read('studio.css'))
block('slotjs',read('life-core.js')+'\n'+read('extras.js')+'\n'+read('slots.js')+'\n'+read('effects.js')+'\n'+read('expedition.js')+'\n'+read('modern.js')+'\n'+read('modern2.js')+'\n'+read('modern3.js')+'\n'+read('features.js')+'\n'+read('info.js')+'\n'+read('balance.js')+'\n'+require('./horizon-pack.cjs')+'\n'+read('paytable.js')+'\n'+read('fx.js')+'\n'+read('snd.js')+'\n'+read('page.js')+'\n'+read('hud.js')+'\n'+read('polish.js')+'\n'+read('rhythm.js')+'\nconst legacyCatalog='+read('legacy-audit.json')+';\n'+read('legacy.js')+'\n'+read('arcade-art.js')+'\n'+read('arcade.js')+'\n'+ctArt()+read('crazytime.js')+'\n'+'const vManual=manualSpin;\n'+read('reels.js')+'\n'+read('luck.js')+'\n'+symArt()+read('wilds.js')+'\n'+read('scatter.js')+'\n'+newArt()+read('artx.js')+'\n'+read('extras-late.js')+'\n'+read('infopanel.js')+'\n'+read('spritefix.js')+'\n'+read('tries.js')+'\n'+(NOV?'':read('vertice-engine.js')+'\n'+read('vertice.js')+'\n'+read('vertice-fx.js'))+'\n'+tiendaArt()+vidaArt()+read('catalogo.js')+'\n'+read('vida.js')+'\n'+read('bonos.js')+'\n'+read('online.js')+'\n'+read('poker.js')+'\n'+read('life-career.js')+'\n'+read('studio-core.js')+'\n'+read('studio-ui.js')+'\n'+read('business-core.js')+'\n'+read('business-ui.js'))
if(NOV)html=html.replace('<option>Vértice</option>','');else html=html.replace('/*endcss*/',()=>require('./vertice-pack.cjs')(WEB)+'/*endcss*/')
new Function(html.split('<script>')[1].split('</script>')[0])
if(!WEB){for(let name of ['series0','series1','special0','special1','special2','gold','prizes','wild','tokens','phoenix','scenes','icons','symbols','art','hero','arcade-covers','arcade-scenes']){
 let file=name+'.jpg'
 html=html.replaceAll('url('+file+')','url(data:image/jpeg;base64,'+fs.readFileSync(file).toString('base64')+')')
}
html=html.replaceAll('url(covers.webp)','url(data:image/webp;base64,'+fs.readFileSync('covers.webp').toString('base64')+')')
html=html.replaceAll('url(arcade-sprites.png)','url(data:image/png;base64,'+fs.readFileSync('arcade-sprites.png').toString('base64')+')')}
if(WEB){
 // Carpeta web/: la página y, aparte, solo las imágenes que usa
 const cp=(a,z)=>{fs.mkdirSync(require('path').dirname(z),{recursive:true});fs.copyFileSync(a,z)}
 fs.mkdirSync('web',{recursive:true});fs.writeFileSync('web/index.html',html)
 const beta=html.replace('<html lang=es>','<html lang=es data-rw-preview=1>').replace('<title>RasWin · Vida y entretenimiento virtual</title>','<title>RasWin · Vida 2.3.1 beta</title>');fs.writeFileSync('web/vida-beta.html',beta)
 if(fs.existsSync('fotos-creditos.json')){const cr=JSON.parse(fs.readFileSync('fotos-creditos.json','utf8')),e=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));fs.writeFileSync('web/creditos.html','<!DOCTYPE html><meta charset=utf-8><meta name=viewport content="width=device-width"><title>RasWin · Créditos de fotos</title><body style="background:#0c0e16;color:#e8ecff;font:14px Arial;max-width:900px;margin:30px auto;padding:0 16px"><h1>Créditos de las fotos de la tienda</h1><p>Fotos de Wikimedia Commons, usadas según su licencia. RasWin es un juego con dinero ficticio sin relación con las marcas.</p><ul>'+Object.entries(cr).sort().map(([id,c])=>'<li><a style="color:#bdff46" href="'+e(c.page)+'">'+e(c.file.replace(/^File:/,''))+'</a> · '+e(c.author||'autor desconocido')+' · '+e(c.license||'')+'</li>').join('')+'</ul>')}
 for(const f of ['series0','series1','special0','special1','special2','gold','prizes','wild','tokens','phoenix','scenes','icons','symbols','art','hero','arcade-covers','arcade-scenes'])cp(f+'.jpg','web/'+f+'.jpg')
 cp('covers.webp','web/covers.webp');cp('arcade-sprites.png','web/arcade-sprites.png')
 for(const d of fs.readdirSync('arte'))if(fs.statSync('arte/'+d).isDirectory()&&!(NOV&&d==='vertice'))for(const f of fs.readdirSync('arte/'+d))if(f.endsWith('.png')||((['tienda','vida'].concat(NOV?[]:['vertice'])).includes(d)&&f.endsWith('.jpg')))cp('arte/'+d+'/'+f,'web/arte/'+d+'/'+f)
 if(!fs.existsSync('web/.nojekyll'))fs.writeFileSync('web/.nojekyll','')
}else{
fs.writeFileSync('index.html',html)
fs.writeFileSync('RasWin.html',html)
}
if(!NOV)require('./vertice-check.cjs')(html,WEB)
console.log(html.length,html.includes('newArt'),html.includes('games[19]'))
require('./horizon-doc.cjs')
require('./legacy-doc.cjs')
