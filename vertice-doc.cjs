const fs=require('node:fs')
const checks=[
 'Acumular 12 de daño y cruzar 24. La segunda fase cierra la ronda y añade dos por turno sobrante.',
 'Comprobar la suma horizontal, la duplicación solo en cruz y el aumento de toda la carga. Sin cobro parcial.',
 'Juntar cuatro de cada tipo y combinar los tres efectos en el mismo giro.',
 'Fusionar dos vecinos y verificar que solo el superviviente retiene el nivel acumulado.',
 'Pisar puerto y templo. El templo debe consumir todas las llaves guardadas.',
 'Alternar defensa y comprobar que cada parcela conserva dueño entre turnos.',
 'Probar ambos camerinos. Los saltos se detienen al fallar o llegar a 16.',
 'Generar dos impactos. El primer cuadrado ocupa cuatro posiciones y el siguiente nueve.',
 'Enviar un prisma desde la posición i al índice 19 menos i del otro mundo. Cobrar ambos por separado.',
 'Cambiar de sentido, verificar fusiones y liquidar lo restante al cerrar.',
 'Llegar a las cuatro bóvedas. El índice 19 de la última abre otra si hay menos de cuatro. Las tres vidas se comparten.',
 'Activar cada dragón y comprobar que el efecto persiste al invocar otro.',
 'Verificar grupos ortogonales, rotación y un máximo de seis reacciones por giro.',
 'Forzar empate y comprobar que favorece al bronce. Cada victoria añade un punto al multiplicador del giro.',
 'Activar un reactor y comprobar propagación adicional en cruz y persistencia.',
 'Cruzar tres regiones con siete reliquias cada una. La cámara se paga una sola vez.',
 'Llegar a un extremo del primer tablero y comprobar que el segundo duplica el valor de llegada.',
 'Comprobar que una receta incompleta no consume ingredientes. Cada sobrante vale 0,25 veces la apuesta.',
 'Guardar y gastar nitro, adelantar y comparar distancias finales.',
 'Elegir mejoras en los pisos tres, cinco y siete. El último duplica el factor ya mejorado.'
]
const load=f=>fs.readFileSync(f,'utf8')
const {VERT,INFO,BUY,hMusic,vChoices,vScores,vGoals}=Function('const INFO={},names=[],games=[],BUY={},hMusic=[];'+load('vertice-engine.js')+'\n'+load('vertice.js')+'\nreturn {VERT,INFO,BUY,hMusic,vChoices,vScores,vGoals}')()
const visible=[
 'La barra roja mide la vida restante del rey. La carga modifica el próximo golpe.',
 'El lingote muestra el importe retenido. Los tres indicadores representan intentos disponibles.',
 'Los tres ingredientes muestran su carga y cada marca confirma un poder activo.',
 'El cultivo central indica el nivel más alto. El tablero conserva la posición de las fusiones.',
 'Se ilumina el destino de la tirada junto al dado, la casilla y las llaves.',
 'Las dos insignias cuentan las parcelas en manos de astronautas y visitantes.',
 'El billete o las máscaras abren la elección después del giro. Se revelan tres cartas con suma parcial o una cadena de saltos. El resultado permanece hasta volver a girar salvo en el cierre.',
 'Cada marca representa un martillo pendiente. El impacto convierte el área en comodines.',
 'Una flecha muestra el sentido del cruce. Los prismas viajan a sus destinos en el otro tablero.',
 'Los cinco valores se desplazan según la dirección elegida y el premio incluye la salida.',
 'Los números romanos indican las bóvedas abiertas. Los depósitos permanecen hasta la liquidación.',
 'Cada dragón muestra su carga. El panel de elección identifica los poderes activos.',
 'Las piezas caen en la dirección de la reacción. Las flechas del resumen marcan la dirección inicial.',
 'En cada duelo se comparan los dos valores y el resultado señala el factor obtenido.',
 'El mapa de veinte celdas reproduce el área infectada tras la propagación.',
 'La ruta muestra regiones superadas y la carga hacia la siguiente.',
 'La bola recorre ocho desvíos. Se ilumina la casilla de pago de cada nivel.',
 'El inventario muestra los tres ingredientes después de aplicar la receta.',
 'Dos carriles muestran el avance desde la posición anterior. Las distancias del turno y el nitro aparecen debajo.',
 'La escalera indica las plantas superadas. Los controles de mejora aparecen antes de los pisos impares desde el tercero.'
]
const cards=VERT.map(([name,bonus,theme],k)=>{
 const id=57+k,d=INFO[id]
 return {id,name,bonus,grid:'5×4',goal:vGoals[k],presentation:visible[k],portrait:'arte/vertice/acto'+Math.floor(k/4)+'.jpg',win:d.win,trigger:d.trig,procedure:d.bonus,cost:BUY[id],controls:vChoices[k]?.slice(1)||[],test:checks[k],engine:'vertice-engine.js · vStep · '+k,audio:hMusic[id-37],melody:vScores[k],theme,art:'arte/vertice/'+id+'.png'}
})
const doc=['## Vértice · 20 máquinas de RasWin',
'Cada tablero de entrada usa seis líneas. El giro de prueba y la compra garantizan tres SCATTER en columnas distintas. La prueba usa $1.000 ficticios sin modificar el saldo. El giro normal compara un entero de 0 a 9999 con el redondeo de 6050 dividido por el precio del bono. Son parámetros de diseño recreativo sin certificación de retorno.',
'El contador vRight usa triesShow para los tres intentos compartidos del tren y el banco, y spinHud para los giros restantes. La suma retenida se calcula con los depósitos activos. En pantalla angosta la caja pasa encima del tablero. El factor de líneas procede de vStep. Daño, niveles, valor de la cinta y nivel de la bola se etiquetan por separado porque no multiplican el premio total.',
'Los giros de bono esperan una pulsación. Las animaciones internas avanzan solas. El motor vStep recibe la elección y un generador aleatorio, produce fotogramas y solo se suma el último importe de cada turno. Los premios incluyen la apuesta. Los estados se conservan dentro del bono y se descartan al cerrar la ronda.',
'La vista vive en vertice.js, el sonido de eventos y los movimientos en vertice-fx.js, las reglas en vertice-engine.js y la geometría en vertice.css. Los PNG agrupan seis símbolos, WILD, SCATTER y personaje. Las portadas y los fondos se recortan desde JPG compartidos. Ver ARTE-VERTICE.md y ARTE-VERTICE-ACTOS.md. vOpening muestra un ejemplo animado y vDecision ofrece las opciones sobre el tablero. vResolve anima el resultado en las casillas y vBar muestra el avance. No se abre una ventana al resolver cada giro. Para probar sin cambiar el estado Pronto, ejecutar node vertice-preview.cjs tras la compilación local y abrir RasWin-Vertice.html.',
'Pruebas reproducibles con node vertice-test.cjs y node vertice-flow.cjs. La segunda sustituye el navegador por un entorno simulado. Para comprobar límites y decisiones ejecutar node vertice-cases.cjs. Para ejecutar las 20 prácticas en Chrome con Playwright instalado usar node vertice-browser.cjs. Genera una galería local con una captura y un fragmento de sonido por juego. Los casos de prueba que siguen son criterios de revisión. Para actualizar ambas entregas ejecutar node build.cjs y node build.cjs --web.',
...cards.map(x=>['<a id="j'+x.id+'"></a>','### '+x.id+'. '+x.name+' · '+x.bonus,x.goal,x.win+' '+x.trigger,x.procedure,x.presentation,'**Controles** · '+(x.controls.join(' / ')||'Girar')+' · Compra de bono por '+x.cost+'× en créditos virtuales.','**Prueba dirigida** · '+x.test,'**Recursos** · '+x.art+' · '+x.portrait+' · '+x.engine+' · Música '+x.audio.join(' / ')].join('\n\n'))].join('\n\n')
fs.writeFileSync('AUDITORIA-VERTICE.md','# RasWin\n\n'+doc+'\n')
module.exports={cards,doc}
