# RasWin

## Vértice · 20 máquinas de RasWin

Cada tablero de entrada usa seis líneas. El giro de prueba y la compra garantizan tres SCATTER en columnas distintas. La prueba usa $1.000 ficticios sin modificar el saldo. El giro normal compara un entero de 0 a 9999 con el redondeo de 6050 dividido por el precio del bono. Son parámetros de diseño recreativo sin certificación de retorno.

El contador vRight usa triesShow para los tres intentos compartidos del tren y el banco, y spinHud para los giros restantes. La suma retenida se calcula con los depósitos activos. En pantalla angosta la caja pasa encima del tablero. El factor de líneas procede de vStep. Daño, niveles, valor de la cinta y nivel de la bola se etiquetan por separado porque no multiplican el premio total.

Los giros de bono esperan una pulsación. Las animaciones internas avanzan solas. El motor vStep recibe la elección y un generador aleatorio, produce fotogramas y solo se suma el último importe de cada turno. Los premios incluyen la apuesta. Los estados se conservan dentro del bono y se descartan al cerrar la ronda.

La vista vive en vertice.js, el sonido de eventos y los movimientos en vertice-fx.js, las reglas en vertice-engine.js y la geometría en vertice.css. Los PNG agrupan seis símbolos, WILD, SCATTER y personaje. Las portadas y los fondos se recortan desde JPG compartidos. Ver ARTE-VERTICE.md y ARTE-VERTICE-ACTOS.md. vOpening muestra un ejemplo animado y vDecision ofrece las opciones sobre el tablero. vResolve anima el resultado en las casillas y vBar muestra el avance. No se abre una ventana al resolver cada giro. Para probar sin cambiar el estado Pronto, ejecutar node vertice-preview.cjs tras la compilación local y abrir RasWin-Vertice.html.

Pruebas reproducibles con node vertice-test.cjs y node vertice-flow.cjs. La segunda sustituye el navegador por un entorno simulado. Para comprobar límites y decisiones ejecutar node vertice-cases.cjs. Para ejecutar las 20 prácticas en Chrome con Playwright instalado usar node vertice-browser.cjs. Genera una galería local con una captura y un fragmento de sonido por juego. Los casos de prueba que siguen son criterios de revisión. Para actualizar ambas entregas ejecutar node build.cjs y node build.cjs --web.

<a id="j57"></a>

### 57. Imperio del Inframundo · El rey de las almas

Rompe la armadura a 12 de daño y vence al rey a 24.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–2–3–2–1 y 4–3–2–3–4. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

7 giros gratis manuales. Ataca con lanzas y llamas o consume un turno para duplicar el daño del siguiente golpe. A 12 y 24 de daño rompes una armadura y vences al rey.

La barra roja mide la vida restante del rey. La carga modifica el próximo golpe.

**Controles** · Atacar / Cargar · Compra de bono por 34× en créditos virtuales.

**Prueba dirigida** · Acumular 12 de daño y cruzar 24. La segunda fase cierra la ronda y añade dos por turno sobrante.

**Recursos** · arte/vertice/57.png · arte/vertice/acto0.jpg · vertice-engine.js · vStep · 0 · Música 98 / triangle / 260

<a id="j58"></a>

### 58. El Tren del Último Oro · Atraco en marcha

Fija lingotes. Cada llegada restablece los tres intentos.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–1–2–3–3 y 4–4–3–2–2. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

3 intentos iniciales. Solo pagan los depósitos en el bono. Los lingotes se fijan. El bandido recauda los valores de su fila, la dinamita duplica los vecinos y el maquinista suma dos a toda la carga. Cada llegada repone tres intentos.

El lingote muestra el importe retenido. Los tres indicadores representan intentos disponibles.

**Controles** · Girar · Compra de bono por 145× en créditos virtuales.

**Prueba dirigida** · Comprobar la suma horizontal, la duplicación solo en cruz y el aumento de toda la carga. Sin cobro parcial.

**Recursos** · arte/vertice/58.png · arte/vertice/acto0.jpg · vertice-engine.js · vStep · 1 · Música 123 / sine / 271

<a id="j59"></a>

### 59. Los Tres Calderos · Poción triple

Reúne cuatro de cada ingrediente para activar su poder.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 2–1–2–1–2 y 3–4–3–4–3. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

7 giros gratis manuales. Carga tres calderos con setas, varitas y libros. Al reunir cuatro ingredientes se activa su poder para el resto del bono. Combina comodines, duplicación y una repetición.

Los tres ingredientes muestran su carga y cada marca confirma un poder activo.

**Controles** · Girar · Compra de bono por 15× en créditos virtuales.

**Prueba dirigida** · Juntar cuatro de cada tipo y combinar los tres efectos en el mismo giro.

**Recursos** · arte/vertice/59.png · arte/vertice/acto0.jpg · vertice-engine.js · vStep · 2 · Música 196 / triangle / 282

<a id="j60"></a>

### 60. Laboratorio Mutante · Fusión celular

Fusiona cultivos vecinos para multiplicar sus líneas.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–2–2–2–1 y 4–3–3–3–4. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

7 giros gratis manuales. Cada muestra engendra un WILD fijo. Dos cultivos vecinos se fusionan en uno de nivel superior. Las líneas suman los niveles de sus WILD.

El cultivo central indica el nivel más alto. El tablero conserva la posición de las fusiones.

**Controles** · Girar · Compra de bono por 45× en créditos virtuales.

**Prueba dirigida** · Fusionar dos vecinos y verificar que solo el superviviente retiene el nivel acumulado.

**Recursos** · arte/vertice/60.png · arte/vertice/acto0.jpg · vertice-engine.js · vStep · 3 · Música 207 / sine / 293

<a id="j61"></a>

### 61. La Isla Perdida · Archipiélago

Recoge llaves en el puerto y úsalas en el templo.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–2–3–4–4 y 4–3–2–1–1. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

6 giros gratis manuales. Elige el dado corto o largo para avanzar por el mapa. Los puertos dan llaves, las islas pagan y los templos consumen llaves por tesoros.

Se ilumina el destino de la tirada junto al dado, la casilla y las llaves.

**Controles** · 1 – 3 / 1 – 6 · Compra de bono por 20× en créditos virtuales.

**Prueba dirigida** · Pisar puerto y templo. El templo debe consumir todas las llaves guardadas.

**Recursos** · arte/vertice/61.png · arte/vertice/acto1.jpg · vertice-engine.js · vStep · 4 · Música 247 / triangle / 304

<a id="j62"></a>

### 62. Invasión Alienígena · Última colonia

Recupera parcelas. Las bases que conserves pagan al final.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–1–1–2–2 y 4–4–4–3–3. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

7 giros gratis manuales. Defiende un flanco. Las naves conquistan parcelas y los astronautas las recuperan. Al final cada parcela humana paga y dominar el planeta da un extra.

Las dos insignias cuentan las parcelas en manos de astronautas y visitantes.

**Controles** · Oeste / Este · Compra de bono por 18× en créditos virtuales.

**Prueba dirigida** · Alternar defensa y comprobar que cada parcela conserva dueño entre turnos.

**Recursos** · arte/vertice/62.png · arte/vertice/acto1.jpg · vertice-engine.js · vStep · 5 · Música 116 / triangle / 315

<a id="j63"></a>

### 63. El Circo Maldito · La carpa prohibida

Tres máscaras o un billete abren el camerino.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–2–1–2–1 y 4–3–4–3–4. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

5 giros gratis manuales. Tres máscaras o un billete dorado abren un camerino dentro del giro. Elige el mago para revelar premios o la trapecista para encadenar saltos.

El billete o las máscaras abren la elección después del giro. Se revelan tres cartas con suma parcial o una cadena de saltos. El resultado permanece hasta volver a girar salvo en el cierre.

**Controles** · Mago · 3 premios / Trapecista · hasta 16× · Compra de bono por 36× en créditos virtuales.

**Prueba dirigida** · Probar ambos camerinos. Los saltos se detienen al fallar o llegar a 16.

**Recursos** · arte/vertice/63.png · arte/vertice/acto1.jpg · vertice-engine.js · vStep · 6 · Música 155 / sine / 326

<a id="j64"></a>

### 64. Reino de los Titanes · Impacto colosal

Cuatro martillos crean un WILD gigante. El segundo crece.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 2–2–1–2–2 y 3–3–4–3–3. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

6 giros gratis manuales. Los martillos cargan el puño. Con cuatro cargas aparece un titán de 2×2. El siguiente impacto es de 3×3 y transforma las casillas en WILD.

Cada marca representa un martillo pendiente. El impacto convierte el área en comodines.

**Controles** · Girar · Compra de bono por 64× en créditos virtuales.

**Prueba dirigida** · Generar dos impactos. El primer cuadrado ocupa cuatro posiciones y el siguiente nueve.

**Recursos** · arte/vertice/64.png · arte/vertice/acto1.jpg · vertice-engine.js · vStep · 7 · Música 82 / triangle / 337

<a id="j65"></a>

### 65. Dimensión Paralela · Cruce de mundos

Cada prisma crea un WILD al otro lado del portal.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–2–3–4–3 y 4–3–2–1–2. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

5 giros gratis manuales. Dos tableros pagan por separado. Elige el sentido del portal. Cada prisma de origen crea un WILD en la posición reflejada del otro mundo.

Una flecha muestra el sentido del cruce. Los prismas viajan a sus destinos en el otro tablero.

**Controles** · Violeta → Azul / Azul → Violeta · Compra de bono por 16× en créditos virtuales.

**Prueba dirigida** · Enviar un prisma desde la posición i al índice 19 menos i del otro mundo. Cobrar ambos por separado.

**Recursos** · arte/vertice/65.png · arte/vertice/acto2.jpg · vertice-engine.js · vStep · 8 · Música 220 / sine / 348

<a id="j66"></a>

### 66. La Fábrica de Dulces · Cadena de montaje

Fusiona dulces iguales y cobra los que salgan de la cinta.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–1–2–1–1 y 4–4–3–4–4. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

8 giros gratis manuales. Elige el sentido de la cinta. Los dulces viajan al depósito. Dos del mismo nivel se funden en uno mayor. Cobra los que salen y la carga restante.

Los cinco valores se desplazan según la dirección elegida y el premio incluye la salida.

**Controles** · Izquierda / Derecha · Compra de bono por 22× en créditos virtuales.

**Prueba dirigida** · Cambiar de sentido, verificar fusiones y liquidar lo restante al cerrar.

**Recursos** · arte/vertice/66.png · arte/vertice/acto2.jpg · vertice-engine.js · vStep · 9 · Música 330 / triangle / 359

<a id="j67"></a>

### 67. Asalto al Banco · Cuatro bóvedas

Acierta en la cerradura para abrir otra bóveda.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–2–2–3–3 y 4–3–3–2–2. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

3 intentos iniciales. Solo pagan los depósitos en el bono. Cuatro cajas independientes. Una bolsa en la cerradura de cada caja abre la siguiente. Cada depósito reinicia los tres intentos compartidos. Se suman todos los valores al cerrar.

Los números romanos indican las bóvedas abiertas. Los depósitos permanecen hasta la liquidación.

**Controles** · Girar · Compra de bono por 32× en créditos virtuales.

**Prueba dirigida** · Llegar a las cuatro bóvedas. El índice 19 de la última abre otra si hay menos de cuatro. Las tres vidas se comparten.

**Recursos** · arte/vertice/67.png · arte/vertice/acto2.jpg · vertice-engine.js · vStep · 10 · Música 130 / triangle / 370

<a id="j68"></a>

### 68. Dragones Elementales · Pacto ancestral

Carga cada elemento hasta cuatro para conservar su poder.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 2–1–2–3–2 y 3–4–3–2–3. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

6 giros gratis manuales. Elige el elemento activo. Los dragones de su color cargan el pacto. Cada cuatro activan un poder permanente. Combina fuego, agua, tierra y viento.

Cada dragón muestra su carga. El panel de elección identifica los poderes activos.

**Controles** · Fuego / Agua / Tierra / Viento · Compra de bono por 28× en créditos virtuales.

**Prueba dirigida** · Activar cada dragón y comprobar que el efecto persiste al invocar otro.

**Recursos** · arte/vertice/68.png · arte/vertice/acto2.jpg · vertice-engine.js · vStep · 11 · Música 165 / sine / 381

<a id="j69"></a>

### 69. Gravedad Cero · Órbita inversa

Junta cuatro iguales por los lados. La caída gira en cada cadena.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–2–3–4–1 y 4–3–2–1–4. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

6 giros gratis manuales. Durante el bono se pagan grupos en lugar de líneas. Elige la gravedad. Los grupos de cuatro iguales conectados por lados explotan. Las piezas caen en esa dirección y la gravedad rota tras cada reacción, hasta seis.

Las piezas caen en la dirección de la reacción. Las flechas del resumen marcan la dirección inicial.

**Controles** · Abajo / Izquierda / Arriba / Derecha · Compra de bono por 8× en créditos virtuales.

**Prueba dirigida** · Verificar grupos ortogonales, rotación y un máximo de seis reacciones por giro.

**Recursos** · arte/vertice/69.png · arte/vertice/acto3.jpg · vertice-engine.js · vStep · 12 · Música 185 / triangle / 392

<a id="j70"></a>

### 70. El Coliseo · Arena de campeones

Gana duelos para convertir columnas en WILD. Bronce gana empates.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 2–1–1–1–2 y 3–4–4–4–3. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

6 giros gratis manuales. Elige al campeón de bronce o por el león. Los escudos abren duelos en cada columna. Empates para bronce. El vencedor aliado transforma el rodillo y aumenta el factor.

En cada duelo se comparan los dos valores y el resultado señala el factor obtenido.

**Controles** · Bronce / León · Compra de bono por 112× en créditos virtuales.

**Prueba dirigida** · Forzar empate y comprobar que favorece al bronce. Cada victoria añade un punto al multiplicador del giro.

**Recursos** · arte/vertice/70.png · arte/vertice/acto3.jpg · vertice-engine.js · vStep · 13 · Música 110 / sine / 403

<a id="j71"></a>

### 71. Ciudad Radiactiva · Zona de contagio

Expande los WILD. Los reactores contagian también a sus vecinos.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 1–1–2–3–4 y 4–4–3–2–1. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

6 giros gratis manuales. Elige contagio horizontal o vertical. La infección deja WILD fijos en casillas vecinas. Cada reactor adyacente desata un segundo contagio.

El mapa de veinte celdas reproduce el área infectada tras la propagación.

**Controles** · Horizontal / Vertical · Compra de bono por 242× en créditos virtuales.

**Prueba dirigida** · Activar un reactor y comprobar propagación adicional en cruz y persistencia.

**Recursos** · arte/vertice/71.png · arte/vertice/acto3.jpg · vertice-engine.js · vStep · 14 · Música 147 / triangle / 414

<a id="j72"></a>

### 72. Expedición al Dorado · La ruta del jaguar

Reúne siete reliquias por región para abrir la cámara.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 2–3–2–1–2 y 3–2–3–4–3. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

7 giros gratis manuales. Elige selva o río. Reúne las reliquias de tu ruta y cruza tres regiones. Al completar la expedición se abre la cámara de oro.

La ruta muestra regiones superadas y la carga hacia la siguiente.

**Controles** · Selva / Río · Compra de bono por 40× en créditos virtuales.

**Prueba dirigida** · Cruzar tres regiones con siete reliquias cada una. La cámara se paga una sola vez.

**Recursos** · arte/vertice/72.png · arte/vertice/acto3.jpg · vertice-engine.js · vStep · 15 · Música 262 / triangle / 425

<a id="j73"></a>

### 73. Carnaval Cósmico · Lluvia de estrellas

Los dos extremos de cada lado activan una segunda bola al doble.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 3–2–1–2–3 y 2–3–4–3–2. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

5 giros gratis manuales. Elige un carril para la bola. La bola sale de uno de los tres puntos del carril. Ocho rebotes deciden el casillero. Los premios extremos abren un segundo tablero con valores dobles.

La bola recorre ocho desvíos. Se ilumina la casilla de pago de cada nivel.

**Controles** · Izquierda / Centro / Derecha · Compra de bono por 44× en créditos virtuales.

**Prueba dirigida** · Llegar a un extremo del primer tablero y comprobar que el segundo duplica el valor de llegada.

**Recursos** · arte/vertice/73.png · arte/vertice/acto4.jpg · vertice-engine.js · vStep · 16 · Música 294 / sine / 436

<a id="j74"></a>

### 74. El Alquimista · La gran transmutación

Usa dos de cada ingrediente para 4× o cinco para 15× y WILD.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 2–3–3–3–2 y 3–2–2–2–3. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

7 giros gratis manuales. Guarda frascos, lavanda y sales. La poción cuesta dos de cada ingrediente y paga 4×. La piedra cuesta cinco de cada uno, paga 15× y convierte las piedras del giro en WILD. Los sobrantes también pagan.

El inventario muestra los tres ingredientes después de aplicar la receta.

**Controles** · Guardar / Poción / Piedra · Compra de bono por 51× en créditos virtuales.

**Prueba dirigida** · Comprobar que una receta incompleta no consume ingredientes. Cada sobrante vale 0,25 veces la apuesta.

**Recursos** · arte/vertice/74.png · arte/vertice/acto4.jpg · vertice-engine.js · vStep · 17 · Música 174 / triangle / 447

<a id="j75"></a>

### 75. Carrera Infernal · A toda máquina

Adelantar paga 3×. Cruza la meta en cabeza para sumar 14×.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 2–2–2–1–1 y 3–3–3–4–4. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

7 giros gratis manuales. Acelera o guarda nitro. Las ruedas impulsan tu coche, las banderas al rival. La gasolina carga el depósito. Cada adelantamiento y ganar la carrera dan premios.

Dos carriles muestran el avance desde la posición anterior. Las distancias del turno y el nitro aparecen debajo.

**Controles** · Reservar / Usar nitro · Compra de bono por 22× en créditos virtuales.

**Prueba dirigida** · Guardar y gastar nitro, adelantar y comparar distancias finales.

**Recursos** · arte/vertice/75.png · arte/vertice/acto4.jpg · vertice-engine.js · vStep · 18 · Música 92 / sine / 458

<a id="j76"></a>

### 76. La Torre del Destino · Piso celestial

Mejora tus WILD o el factor. El último piso paga el doble.

Seis líneas de izquierda a derecha (cuatro filas y dos recorridos en espejo). Filas de cada recorrido, desde arriba: 4–3–3–2–1 y 1–2–2–3–4. Tres, cuatro o cinco iguales pagan 1×, 3× u 8×. WILD sustituye todo salvo SCATTER. Tres SCATTER en rodillos distintos activan el bono.

7 giros gratis manuales. Escoge una mejora al ascender cada dos plantas. Suma WILD o multiplicador. En la azotea usa todas tus mejoras en un último giro doble.

La escalera indica las plantas superadas. Los controles de mejora aparecen antes de los pisos impares desde el tercero.

**Controles** · WILD / Factor · Compra de bono por 19× en créditos virtuales.

**Prueba dirigida** · Elegir mejoras en los pisos tres, cinco y siete. El último duplica el factor ya mejorado.

**Recursos** · arte/vertice/76.png · arte/vertice/acto4.jpg · vertice-engine.js · vStep · 19 · Música 233 / triangle / 469
