// Salida de pruebas aislada. No se copia a web/ ni cambia el catálogo normal.
const fs=require('node:fs')
function preview(html){
 const gate='const VERT_SOON=i=>(i>=57&&i<=76)||i===15'
 if(!html.includes('function vRun('))throw Error('Falta compilar Vértice')
 if(html.includes('const VERT_SOON')&&!html.includes(gate))throw Error('Revisar la condición Pronto antes de crear la vista previa')
 const focusStudio='<script>addEventListener("load",()=>{const menu=document.getElementById("studio");if(!menu)return;const option=[...menu.options].find(o=>o.textContent.trim()==="Vértice");if(option){menu.value=option.value;menu.dispatchEvent(new Event("change",{bubbles:true}))}})</script>'
 return html.replace(gate,'const VERT_SOON=i=>i===15').replace('<title>','<title>PRUEBA LOCAL · ')+focusStudio
}
module.exports={preview}
if(require.main===module){
 const source=fs.readFileSync('RasWin.html','utf8')
 fs.writeFileSync('RasWin-Vertice.html',preview(source))
 console.log('Vista previa local de Vértice generada')
}
