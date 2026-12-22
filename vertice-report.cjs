const fs=require('fs'),path=require('path')
module.exports=(dir,results,fast)=>{
 const get=name=>fs.readFileSync(path.join(dir,name))
 function wav(id){
  const a=get(id+'.raw'),h=Buffer.alloc(44)
  h.write('RIFF');h.writeUInt32LE(a.length+36,4);h.write('WAVEfmt ',8);h.writeUInt32LE(16,16)
  h.writeUInt16LE(1,20);h.writeUInt16LE(1,22);h.writeUInt32LE(16000,24);h.writeUInt32LE(32000,28)
  h.writeUInt16LE(2,32);h.writeUInt16LE(16,34);h.write('data',36);h.writeUInt32LE(a.length,40)
  return Buffer.concat([h,a]).toString('base64')
 }
 const cards=require('./catalogo-maquinas.json')
 const items=results.sort((a,b)=>a.id-b.id).map(({id,name,turns,total,choices})=>{
  const card=cards.find(x=>x.id===id)
  return `<article style="--light:#${card.theme}"><img src="data:image/jpeg;base64,${get(id+'.jpg').toString('base64')}" alt="Captura de ${name}"><section>
   <b>${id} · ${card.bonus}</b><h2>${name}</h2><p>${card.goal}</p>
   <strong>${turns} giros · ${total}× en el bono</strong>
   <details><summary>Decisiones de la partida</summary><p>${choices.join(' → ')||'Giros manuales sin elecciones adicionales.'}</p></details>
   <audio controls preload="none" aria-label="Sonido de ${name}" src="data:audio/wav;base64,${wav(id)}"></audio>
   </section></article>`
 }).join('')
 fs.writeFileSync('PRUEBAS-VERTICE.html',`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vértice · Pruebas en Chrome</title>
 <style>body{background:#0b0b18;color:white;font:16px/1.45 system-ui;margin:4vw}header{max-width:780px}h1{font-size:clamp(36px,6vw,76px);margin:0}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,410px),1fr));gap:22px}article{display:flex;flex-direction:column;background:#151529;border:1px solid #363651;border-radius:18px;overflow:hidden}img{width:100%;height:340px;object-fit:contain;background:#050511}section{padding:22px;display:flex;flex-direction:column;flex:1}b,strong{color:var(--light)}b{font-size:13px;letter-spacing:.08em;text-transform:uppercase}p{color:#c2c3df}h2{margin:5px 0 0}details{margin:16px 0}summary{cursor:pointer}audio{width:100%;margin-top:auto}</style>
 <header><b>RasWin / Vértice</b><h1>20 bonos en Chrome</h1><p>${results.reduce((n,r)=>n+r.turns,0)} giros de bono en prácticas automatizadas ${fast?'con esperas reducidas':'a velocidad normal'}. Cada giro recibió una pulsación y el saldo se mantuvo intacto. Las capturas y los audios breves corresponden a la primera acción de cada partida. Los premios son resultados individuales en créditos ficticios.</p></header><main>${items}</main></html>`)
}
