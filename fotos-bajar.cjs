// Descarga fotos reales (Wikimedia Commons, licencias libres) para la tienda: node fotos-bajar.cjs [ids...]
// Guarda arte/tienda/<id>.jpg y anota autor y licencia en fotos-creditos.json. Salta las que ya existen.
const fs=require('fs'),path=require('path')
const SRC=require('./fotos-fuentes.cjs'),DIR='arte/tienda',CRED='fotos-creditos.json'
const UA='RasWinTienda/1.0 (proyecto personal sin fines de lucro)'
fs.mkdirSync(DIR,{recursive:true})
const cred=fs.existsSync(CRED)?JSON.parse(fs.readFileSync(CRED,'utf8')):{}
const skip=fs.existsSync('fotos-descartadas.json')?JSON.parse(fs.readFileSync('fotos-descartadas.json','utf8')):{}
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
let last=0
async function get(url,json=true){for(let t=0;t<5;t++){const w=Math.max(0,last+700-Date.now());if(w)await sleep(w);last=Date.now()
 try{const r=await fetch(url,{headers:{'User-Agent':UA,'Api-User-Agent':UA}});if(r.status===429||r.status>=500){await sleep(5000*(t+1));continue}
  if(!r.ok)return null;return json?await r.json():Buffer.from(await r.arrayBuffer())}catch(e){await sleep(3000*(t+1))}}return null}
const api=(host,p)=>get('https://'+host+'/w/api.php?format=json&origin=*&'+new URLSearchParams(p))
const strip=s=>String(s||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()
async function info(file,bad){const j=await api('commons.wikimedia.org',{action:'query',titles:'File:'+file.replace(/^File:/,''),prop:'imageinfo',iiprop:'url|size|mime|extmetadata',iiurlwidth:1000})
 const p=j&&Object.values(j.query?.pages||{})[0],ii=p?.imageinfo?.[0];if(!ii)return null
 if(!/jpeg|png|webp/.test(ii.mime)||ii.width<500||ii.height<350)return null
 if(bad.includes(p.title)||/homage|packag|box|logo|store|shop|tienda|advert|poster|screenshot|toy|lego|model kit|miniature|replica|fake|interior of|engine|dashboard|wheel|badge|emblem|\.svg/i.test(p.title))return null
 const m=ii.extmetadata||{};return {file:p.title,url:ii.thumburl||ii.url,page:ii.descriptionurl,author:strip(m.Artist?.value).slice(0,120),license:strip(m.LicenseShortName?.value)}}
async function find(id){const bad=skip[id]||[]
 const qs=[...(SRC[id]||[])].sort((a,b)=>/^(w|es):/.test(b)-/^(w|es):/.test(a))
 for(const q of qs){let m=q.match(/^(w|es):(.*)$/)
  if(m){const j=await api((m[1]==='w'?'en':'es')+'.wikipedia.org',{action:'query',titles:m[2],prop:'pageimages',piprop:'name',redirects:1})
   const name=j&&Object.values(j.query?.pages||{})[0]?.pageimage;if(name){const r=await info(name,bad);if(r)return {...r,q}}continue}
  const j=await api('commons.wikimedia.org',{action:'query',list:'search',srnamespace:6,srsearch:q+' filetype:bitmap',srlimit:8})
  for(const h of j?.query?.search||[]){const r=await info(h.title,bad);if(r)return {...r,q}}}
 return null}
;(async()=>{const ids=process.argv.slice(2).length?process.argv.slice(2):Object.keys(SRC);let ok=0,fail=[]
 const queue=[...ids];await Promise.all(Array.from({length:1},async()=>{let id;while((id=queue.shift())){if(fs.existsSync(path.join(DIR,id+'.jpg'))||fs.existsSync(path.join(DIR,id+'.png'))){ok++;continue}
  const r=await find(id);if(!r){fail.push(id);console.log('FALTA',id);continue}
  const buf=await get(r.url,false);if(!buf||buf.length<5000){fail.push(id);console.log('FALLO',id);continue}
  fs.writeFileSync(path.join(DIR,id+'.jpg'),buf);cred[id]={file:r.file,page:r.page,author:r.author,license:r.license,q:r.q};fs.writeFileSync(CRED,JSON.stringify(cred,null,1))
  ok++;console.log('ok',id,'←',r.file)}}))
 console.log('LISTO',ok,'de',ids.length,'faltan:',fail.join(' '))})()
