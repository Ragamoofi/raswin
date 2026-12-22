const fs=require('fs'),{source,names,legacyCatalog}=require('./legacy-source.cjs')
const list=eval(source+`
legacyCatalog.map(({id,goal,test,theme})=>{
 const [w,h,,label,bonus]=games[id],d=INFO[id]
 return {id,name:names[id],label,bonus,grid:w+'×'+h,goal,paytable:id>=29?goldTable(id):undefined,win:d.win,trigger:d.trig,procedure:d.bonus,notes:d.tip||'',cost:BUY[id],factor:BM[id]||1,theme,movement:legMotion[id],audio:id<20?track[id<12?id:id-4]:scoreTracks[id-20],symbols:PAYT[id].filter(r=>r[1]).map(r=>r[1]),tier:TIER[id]||null,test,
 engine:id<12?'slots.js · runSlot':id<20?'effects.js · extraGame':id===20?'effects.js · phoenixRound':id<29?'expedition.js · expeditionRound':(id<32?'modern':id<35?'modern2':'modern3')+'.js · spin'+id}
})
`)
if(list.length!==33||list.some(x=>!x.name||!x.procedure||!x.test||!x.audio))throw Error('Ficha incompleta')
const other=require('./horizon-audit.json')
const h=eval(require('./horizon-pack.cjs').replace('const horizons=', 'const games=[],BUY={},INFO={},names=[],horizons=')+`
horizons.map(([name,bonus],k)=>({id:k+37,name,bonus,grid:k===10?'7×6':k===9?'6×5':'5×4',goal:bonus,win:INFO[k+37].win,trigger:INFO[k+37].trig,procedure:INFO[k+37].bonus,cost:BUY[k+37],controls:hPick[k]||[],audio:hMusic[k].slice(0,3),movement:hMusic[k][4],engine:'horizon-engine.js · hStep · case '+k,test:other[k].test,difference:other[k].difference}))
`)
const vertex=require("./vertice-doc.cjs")
if(vertex.cards.length!==20||h.length!==20||new Set([...list,...h,...vertex.cards].map(o=>o.id)).size!==73)throw Error('Catálogo incompleto')
const intro=`# RAYO · Auditoría de las 73 tragamonedas

Las 33 máquinas originales, las 20 de Horizonte y las 20 de V\u00e9rtice están incluidas. La numeración interna reserva 12 a 15 para juegos de mesa. Los juegos rápidos y la rueda independiente quedan fuera del catálogo de tragamonedas.

## Guía para continuar el proyecto

- Abrir RasWin.html y usar Probar bono. La práctica emplea $1.000 de referencia, sin modificar la cartera. Es diferente de Jugar en práctica, que hace giros aleatorios. Un giro de bono espera Girar, pero una cascada, revelación o reacción dentro de ese giro sigue sola. Una elección, una prueba de ritmo o una rueda usan su propio control.
- En 0–11 y 16–19, slots.js evalúa la entrada. El extra positivo se multiplica por BM una sola vez y se suma a la base. En 21–28, expedition.js conserva la base y aplica BM al extra. La excepción es Garras de Bengala, que en bono evalúa solo el tablero duplicado. En 20 se conserva la energía. En 29–36 se sortean las escenas en spin29 a spin36 y se reproducen una por una. El límite de 5.000× de ese grupo ya existía. No se aplica globalmente.
- Las cantidades son múltiplos de apuesta. Una tabla de factores por símbolo usa índices desde cero y multiplica el valor base de cada grupo según su primera pieza. La compra usa un precio en créditos ficticios. Los precios no certifican retorno. Se retiraron cifras de rendimiento desactualizadas para los bonos recalculados.
- Las reglas base proceden de info.js. legacy-audit.json y legacy.js aplican las descripciones y controles nuevos. Las fichas de Horizonte se mantienen en horizon-audit.json. Para editar un juego revisar también su evaluador y el código del bono. El audio combina frecuencia en Hz, forma de onda y pulso en ms. El movimiento indicado es el gesto de entrada, no toda la secuencia.
- Ejecutar node build.cjs para regenerar el HTML, este manual y catalogo-maquinas.json. Pruebas en verify.cjs, memory-test.cjs, legacy-test.cjs, horizon-test.cjs y horizon-flow.cjs. Los apartados de prueba dirigida son criterios de aceptación, no registros de partidas.
- Persisten elementos compartidos como la cartera, el HUD, las alertas de premio, familias de ilustraciones y parte de los efectos. Los minijuegos de elección y reflejos no se evalúan solo por sus premios medios. Comparar decisiones, límites, estados conservados y cierre de la ronda.

## Registro de verificación de las primeras 33 máquinas

Se completó en el navegador una práctica de cada una de las 33 anteriores. En Duelo al Amanecer se jugaron también los tres modos y en Rueda del Dragón se comprobaron cofres y giros gratuitos. En las prácticas de Rey Solar y Dulce Explosión se contaron ocho pulsaciones de giro por bono. El recorrido de Lobo Boreal requirió 22 intentos con reinicios. Se detectó una elección sin efecto en Garras de Bengala y se incorporó una segunda caza cuando no hay pago. Las pruebas con tiempo real no certifican precisión en todos los dispositivos ni calidad de mezcla de sonido.

## Índice

`
const index=[...list,...h,...vertex.cards].map(x=>'- ['+x.name+'](#j'+x.id+') · '+x.bonus).join('\n')
const cards=list.map(x=>[
 '<a id="j'+x.id+'"></a>\n### '+x.name+' · '+x.bonus,
 '**ID '+x.id+' · '+x.grid+' · '+x.engine+'**',
 '**Objetivo** — '+x.goal+'.',
 '**Juego base** — '+x.win,
 '**Entrada** — '+x.trigger+' Compra a '+x.cost+'×.',
 x.paytable?'**Pago base por símbolo** — '+x.paytable.levels+' antes de multiplicadores.\n\n'+x.paytable.rows.map(row=>'- Índice '+row.symbol+' → '+row.values.join('× / ')+'×').join('\n'):'',
 '**Bono y cierre** — '+x.procedure,
 '**Factor sobre el extra** — ×'+x.factor+'. '+x.notes,
 x.tier?'**Factores por índice** — '+Object.entries(x.tier).map(([i,v])=>i+' → ×'+v).join(', ')+'.':'',
 '**Identidad** — '+x.theme+' · '+x.movement+' · '+x.audio.join(' / ')+'.',
 '**Prueba dirigida** — '+x.test
].filter(Boolean).join('\n\n')).join('\n\n')
let horizon=fs.readFileSync('AUDITORIA-HORIZONTE.md','utf8').replace(/^# RAYO .+$/m,'## Horizonte').replace(/^### (\d+)\. /gm,(_,n)=>'<a id="j'+(36+Number(n))+'"></a>\n### '+n+'. ')
fs.writeFileSync('AUDITORIA-MAQUINAS.md',intro+index+'\n\n## Primeras 33 máquinas\n\n'+cards+'\n\n'+horizon+'\n\n'+vertex.doc)
fs.writeFileSync('catalogo-maquinas.json',JSON.stringify([...list,...h,...vertex.cards],null,2)+'\n')
