const fs=require('fs'),games=[],INFO={},names=[],BUY={}
const data=require('./horizon-audit.json')
const refs=fs.readFileSync('REFERENCIAS.md','utf8').split(/\r?\n/).filter(l=>/^\| \d+\./.test(l)).map(l=>l.split('|').map(s=>s.trim()))
if(refs.length!==20)throw Error('Faltan referencias')
const header=`# RAYO · Auditoría funcional de Horizonte

## Alcance y diagnóstico

Las 20 tragamonedas de Horizonte tienen los identificadores 37 a 56. La primera versión usaba siempre 5×4, cinco giros iniciales y tres evaluadores. La música y el movimiento de entrada cambiaban, pero no bastaba para distinguir las rondas. Esta revisión cambia los bonos. Parte del giro base, la interfaz y parte del arte siguen compartidos. No se afirma equivalencia matemática, visual ni de catálogo de bonos con los títulos externos.

## Cómo reproducir

Abrir RasWin.html → Estudios → Horizonte → máquina → Probar bono. Cada pulsación de Girar inicia un paso. Las caídas, descargas y aperturas del mismo paso se resuelven solas. La simulación usa una unidad ficticia de $1.000 y no cambia la cartera. En compra se descuenta el precio una vez. El cierre suma el giro de entrada y cada escena premiada una vez.

## Convenciones para mantenimiento

- Fuente de reglas y nombres en horizon-audit.json. El campo was documenta la versión retirada. now alimenta la información dentro del juego. difference indica los límites de la adaptación. test propone una verificación dirigida.
- En horizon-engine.js, hStart crea el estado por bono. hInput prepara posiciones. hStep modifica el estado y devuelve escenas con símbolos, celdas destacadas, premios en múltiplos de apuesta y etiquetas. Cada case se identifica por ID menos 37. No se debe sumar otra vez un acumulador al cobrar la escena final.
- En horizon-view.js, hPaint dibuja las escenas. horizonRun controla Girar, las decisiones, la animación, el contador y el cierre. En horizon.js se registran precios y música. horizon.css define las cuadrículas. horizon-pack.cjs ensambla el código.
- En el giro base hay 20 casillas, excepto Charca con 30 y Piña con 42. Cada una sortea SCATTER con probabilidad 1 dividida por el doble del tamaño. En los tableros de 20 hay WILD con probabilidad condicional 1/60. El resto son seis símbolos equiprobables. En Charca y Piña las cascadas son exclusivas del bono. Tres o más SCATTER activan el bono. Probar o comprar fuerza tres posiciones distintas. Los premios base se conservan.
- Tablero de bono por defecto 5×4. Posiciones desde cero de izquierda a derecha y de arriba abajo. Símbolos 0 a 5, WILD 6, SCATTER 7 y bloqueado o vacío −1. No hay nuevos SCATTER en el bono. Los multiplicadores afectan solo al premio descrito. Las reservas se reinician en cada bono.
- Líneas, grupos sin adyacencia y columnas usan las tres reglas de base detalladas en las fichas. Las vías de Cumbre y Fortaleza cuentan, para cada símbolo, el producto de sus apariciones o WILD por columna consecutiva desde la izquierda. Se exige al menos una pieza natural. Tres, cuatro y cinco columnas pagan 0,25×, 0,5× y 1× por vía. En grupos conectados cuentan solo lados, nunca diagonales.
- Ejecutar node horizon-test.cjs, node horizon-flow.cjs y node build.cjs. El primer programa prueba escenarios y simula 1.200 bonos por juego con semilla fija. El segundo ejecuta 1.200 partidas con controles simulados. No certifican RTP ni reemplazan una prueba visual. El último reconstruye ambos HTML y este documento. No editar directamente los archivos generados.

## Registro de práctica en el navegador

La pasada de revisión completó 135 giros manuales en 20 bonos. El saldo virtual observado al final de cada juego fue $0, igual al inicial. El resultado observado incluye el giro de activación. Son ejemplos aleatorios, no resultados esperados. Se verificaron las dos cuadrículas grandes, el crecimiento hasta diez giros y las cuatro órbitas simultáneas. No se comprobaron todas las ramas en pantalla, todos los tamaños de móvil ni la mezcla de audio en dispositivos distintos.

| Máquina | Giros | Premio en unidades |
|---|---:|---:|
| Distorsión | 6 | 46 |
| Cumbre Yeti | 6 | 20,25 |
| Águila del Alba | 10 | 44,5 |
| Órbita Cero | 6 | 35,5 |
| Arena Roja | 5 | 27,5 |
| Magma Vivo | 7 | 0 |
| Velo Lunar | 5 | 182 |
| Esfinge de Ámbar | 6 | 21 |
| Capitana Coral | 5 | 10 |
| Charca Esmeralda | 4 | 12 |
| Piña Eléctrica | 6 | 7 |
| Fosa Azul | 6 | 40 |
| Dino Brote | 7 | 136 |
| Búho Polar | 6 | 28,5 |
| Neón Ronin | 5 | 29 |
| Fortaleza Espectral | 7 | 23 |
| Michi Grafiti | 13 | 31 |
| Motor del Tiempo | 12 | 32 |
| Cosmocan | 7 | 933 |
| Cóndor Austral | 6 | 23 |

## Fichas por máquina

`
const config=eval(require('./horizon-pack.cjs')+';({hPick,hMusic})')
const md=data.map(({id,name,bonus,was,now,difference,test},k)=>{
 const [,ref,seen,mechanic]=refs[k], [hz,wave,tempo,notes,motion]=config.hMusic[k]
 return [
 '### '+(k+1)+'. '+name+' · '+bonus,
 '**Referencia** — '+ref.replace(/^\d+\. /,'')+'  \n**Prueba externa anterior** — '+seen+'. '+mechanic,
 '**Diagnóstico previo** — '+was,
 '**Entrada** — ID '+id+', case '+k+'. Compra ficticia '+BUY[id]+'×. '+INFO[id].win,
 '**Control** — '+(config.hPick[k]?(k===9?'Una vez al comienzo':'En cada giro')+' · '+config.hPick[k].join(' / '):'Giro manual sin menú de decisión.'),
 '**Bono vigente** — '+INFO[id].bonus,
 '**Diferencia pendiente o decisión propia** — '+difference,
 '**Presentación** — '+hz+' Hz, '+wave+', pulso '+tempo+' ms. Intervalos '+notes.join(', ')+'. Transformación de las celdas destacadas `'+motion+'`.',
 '**Prueba dirigida** — '+test
 ].join('\n\n')
}).join('\n\n')
fs.writeFileSync('AUDITORIA-HORIZONTE.md',header+md+'\n')
