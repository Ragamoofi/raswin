const fs=require('node:fs'),assert=require('node:assert/strict')
module.exports=function checkV(html,web){
 const list=Function(fs.readFileSync('vertice-engine.js','utf8')+';return VERT')()
 assert.equal(list.length,20)
 assert(html.includes('<option>Vértice</option>')&&html.includes('function vRun('),'Falta el estudio Vértice')
 for(const [title] of list)assert(html.includes(title),title)
 const paths=Array.from(require('./vertice-pack.cjs')(true).matchAll(/url\(([^)]+)\)/g),m=>m[1])
 assert.equal(paths.length,33)
 if(web)for(const p of paths){
  assert(html.includes('url('+p+')'),p)
  assert(fs.readFileSync(p).equals(fs.readFileSync('web/'+p)),p)
 }else assert(html.includes('--v57:url(data:image/')&&html.includes('--vbonus1:url(data:image/'))
 console.log('Vértice · 20 máquinas y 33 archivos · '+(web?'web':'local'))
}
