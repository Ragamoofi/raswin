// Busca fotos en Bing Imágenes y baja la primera que sirva: node fotos-bing.cjs id[=búsqueda] ...
// Sin búsqueda usa "marca + nombre" del catálogo. Guarda arte/tienda/<id>.jpg y anota la fuente en fotos-creditos.json.
const fs=require('fs')
eval(fs.readFileSync('catalogo.js','utf8')+';global.T=TIENDA')
const CRED='fotos-creditos.json',cred=JSON.parse(fs.readFileSync(CRED,'utf8'))
const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
const skipHost=/pinterest|pinimg|instagram|facebook|fbcdn|tiktok|alamy|shutterstock|istockphoto|gettyimages|dreamstime|123rf|depositphotos/i
async function one(arg){const [id,q0]=arg.split('=');const it=T[id];if(!it){console.log('no existe',id);return}
 const q=q0||(it.brand+' '+it.name)
 const html=await (await fetch('https://www.bing.com/images/search?q='+encodeURIComponent(q)+'&qft=+filterui:imagesize-large&form=IRFLTR',{headers:{'User-Agent':UA,'Accept-Language':'es-CL,es;q=0.9'}})).text()
 const urls=[...html.matchAll(/murl&quot;:&quot;(.*?)&quot;/g)].map(m=>m[1].replace(/&amp;/g,'&')).filter(u=>!skipHost.test(u))
 for(const u of urls.slice(0,8)){try{const r=await fetch(u,{headers:{'User-Agent':UA},signal:AbortSignal.timeout(12000)});const ct=r.headers.get('content-type')||''
  if(!r.ok||!/jpe?g|png|webp/.test(ct))continue;const b=Buffer.from(await r.arrayBuffer());if(b.length<25000)continue
  fs.writeFileSync('arte/tienda/'+id+'.jpg',b);cred[id]={file:u.split('/').pop().split('?')[0].slice(0,80),page:u,author:new URL(u).hostname,license:'Foto de producto (fuente web)',q:'bing:'+q};console.log('ok',id,'←',new URL(u).hostname);return}catch{}}
 console.log('FALTA',id)}
;(async()=>{const args=process.argv.slice(2),queue=[...args];await Promise.all(Array.from({length:6},async()=>{let a;while((a=queue.shift()))await one(a)}))
 fs.writeFileSync(CRED,JSON.stringify(cred,null,1))})()
