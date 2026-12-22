# RAYO · Auditoría funcional de Horizonte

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

### 1. Distorsión · Bis eléctrico

**Referencia** — [Guitar Quest Relax Gaming](https://www.relax-gaming.com/products/casino/guitarquest)  
**Prueba externa anterior** — Carga detenida. Comodines aleatorios, división y colección de monedas.

**Diagnóstico previo** — Cada guitarra carga el amplificador. Cada tres guitarras sube el multiplicador hasta ×5. Al subir de nivel una guitarra se vuelve WILD.

**Entrada** — ID 37, case 0. Compra ficticia 37×. Seis líneas, cuatro rectas y dos en V. Desde la izquierda, 3, 4 o 5 iguales pagan 2×, 5× o 12× por línea. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — 6 giros iniciales. Cada cuatro guitarras elevan el amplificador hasta ×5. Al subir, hasta dos guitarras son WILD. Si hay premio de líneas, las piezas ganadoras salvo esos WILD vuelven a sortearse una vez a ×1.

**Diferencia pendiente o decisión propia** — Se sustituye la división de símbolos y las monedas por una repetición de acordes.

**Presentación** — 110 Hz, sawtooth, pulso 282 ms. Intervalos 0, 7, 12, 19. Transformación de las celdas destacadas `skewX(-26deg) scaleY(.3)`.

**Prueba dirigida** — Cruzar cuatro guitarras y comprobar que solo hay bis si el acorde paga.

### 2. Cumbre Yeti · Alud

**Referencia** — [Monster Quest Big Time Gaming](https://www.bigtimegaming.com/games/monster-quest/)  
**Prueba externa anterior** — Exige inicio de sesión. El caballero evoluciona durante los giros gratis.

**Diagnóstico previo** — Elige el lado del alud. La nieve convierte una fila cada vez más larga en símbolos iguales.

**Entrada** — ID 38, case 1. Compra ficticia 40×. Vías desde la izquierda. El producto de coincidencias por columna en 3, 4 o 5 columnas paga 0,25×, 0,5× o 1× por vía. Se requiere un símbolo natural. Los WILD sustituyen piezas normales.

**Control** — En cada giro · Izquierda / Derecha

**Bono vigente** — 6 giros iniciales. Elige un borde. Una fila al azar recibe de dos a cinco símbolos de hielo desde ese lado. Se pagan vías. Una victoria o cinco hielos en el tablero aumentan un nivel para el giro siguiente, hasta nivel 4.

**Diferencia pendiente o decisión propia** — Evolución con vías, sin héroe ni rodillos de altura variable.

**Presentación** — 247 Hz, sine, pulso 465 ms. Intervalos 19, 16, 12, 7, 0. Transformación de las celdas destacadas `translateY(-85%) rotate(22deg)`.

**Prueba dirigida** — Elegir ambos lados y verificar que un ascenso ensancha la siguiente fila.

### 3. Águila del Alba · Corriente térmica

**Referencia** — [Circle of Life Hacksaw Gaming](https://www.hacksawgaming.com/games/circle-of-life)  
**Prueba externa anterior** — Bono completo. Origin dio 18 giros. Los árboles ganadores quedan fijados y pueden crecer. Resumen de 12,60 créditos.

**Diagnóstico previo** — Un comodín asciende por una columna. Las posiciones que atraviesa permanecen activas. En el último giro abre las alas y suma dos comodines.

**Entrada** — ID 39, case 2. Compra ficticia 74×. En cada columna, tres iguales consecutivos pagan 2×. Cuatro pagan 12× en lugar de los tríos. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — 7 giros iniciales. Siete o más iguales en cualquier posición. Sin anclas se coloca un WILD central. Solo los WILD ganadores se fijan. En su segunda victoria se extienden una casilla hacia arriba si está libre. Un crecimiento añade un giro por ronda de crecimiento, hasta diez giros totales.

**Diferencia pendiente o decisión propia** — Crecimiento por victorias, sin selección inicial de columnas de giros.

**Presentación** — 196 Hz, triangle, pulso 380 ms. Intervalos 0, 4, 7, 14. Transformación de las celdas destacadas `translateY(80%) scale(.6)`.

**Prueba dirigida** — Verificar que una pluma perdedora nueva no queda fijada y una ganadora sí.

### 4. Órbita Cero · Defensa orbital

**Referencia** — [Brute Force Alien Onslaught Nolimit City](https://nolimitcity.com/games/brute-force-alien-onslaught)  
**Prueba externa anterior** — Bono completo. Stellar Punishment dio 10 giros con expansión persistente. Resumen de 5928,50 créditos.

**Diagnóstico previo** — Elige un escudo. Cada cohete fuera del escudo suma 0,5× y la columna protegida se llena de comodines.

**Entrada** — ID 40, case 3. Compra ficticia 59×. Seis líneas, cuatro rectas y dos en V. Desde la izquierda, 3, 4 o 5 iguales pagan 2×, 5× o 12× por línea. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — En cada giro · Sector 1 / Sector 3 / Sector 5

**Bono vigente** — 6 giros iniciales. La primera elección fija una columna WILD. Los cohetes externos pagan 0,5× y dan combustible. Con seis unidades, elegir un sector nuevo lo fija hasta el final. Máximo tres columnas. Se pagan líneas.

**Diferencia pendiente o decisión propia** — Escudos persistentes en lugar de personajes y paquetes de ataque.

**Presentación** — 82 Hz, square, pulso 213 ms. Intervalos 12, 0, 19, 7. Transformación de las celdas destacadas `scaleX(.03)`.

**Prueba dirigida** — Acumular seis y escoger un sector distinto. La primera defensa debe seguir activa.

### 5. Arena Roja · Caravana

**Referencia** — [Le Cowboy Hacksaw Gaming](https://www.hacksawgaming.com/games/le-cowboy)  
**Prueba externa anterior** — Selección de bono. Trail of Trickery ofreció diez giros y un recolector ligado a los premios. No confirmé el cierre.

**Diagnóstico previo** — Elige una ruta. Las brújulas del camino se vuelven comodines y cada una paga 2×. Cada tres brújulas la caravana entrega 3× extra.

**Entrada** — ID 41, case 4. Compra ficticia 31×. En cualquier lugar, 7 iguales pagan 1× y cada pieza adicional suma 0,5×. El comodín cuenta para cada tipo. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — En cada giro · Ruta norte / Ruta sur

**Bono vigente** — 5 giros iniciales. Elige la V o la V invertida. Sus brújulas pagan 1× y se vuelven WILD. Cada brújula acertada y cada grupo premiado de siete o más añaden un cofre. Al cerrar se abren hasta veinte de 1× a 4× cada uno.

**Diferencia pendiente o decisión propia** — Colección y apertura final, sin apuesta de continuación.

**Presentación** — 147 Hz, triangle, pulso 342 ms. Intervalos 0, 3, 7, 3, 12. Transformación de las celdas destacadas `translateX(-80%) rotate(-35deg)`.

**Prueba dirigida** — Reunir cofres y comprobar que la apertura solo paga en el último giro.

### 6. Magma Vivo · Fractura

**Referencia** — [Fire in the Hole 3 Nolimit City](https://nolimitcity.com/games/fire-in-the-hole-3)  
**Prueba externa anterior** — Bono iniciado. Lucky Wagon Spins. Filas bloqueadas por hielo y símbolos divididos. La pantalla perdió el foco.

**Diagnóstico previo** — Una grieta avanza una columna por giro. Siempre surge al menos un cristal rojo. Cada cristal rojo de esa columna se extiende a sus vecinos.

**Entrada** — ID 42, case 5. Compra ficticia 37×. En cada columna, tres iguales consecutivos pagan 2×. Cuatro pagan 12× en lugar de los tríos. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — 7 giros iniciales. Empiezas con dos filas abiertas. Cada tres cristales rojos descubren una fila adicional, máximo una por giro. Hasta dos cristales se vuelven WILD y cada uno añade un nivel al multiplicador de líneas de ese giro, hasta ×3.

**Diferencia pendiente o decisión propia** — Excavación y fractura, sin mitades de símbolo ni carreta.

**Presentación** — 98 Hz, triangle, pulso 258 ms. Intervalos 7, 3, 0, -12. Transformación de las celdas destacadas `translateY(45%) scaleY(.1)`.

**Prueba dirigida** — Las rocas no deben pagar. Abrir las dos galerías y comprobar que permanecen abiertas.

### 7. Velo Lunar · Espejo

**Referencia** — [Mental 2 Nolimit City](https://www.olbg.com/slots/games/mental-2)  
**Prueba externa anterior** — Demo abierta. Bloques multiplicadores y modos de bono. Sin tirada verificada.

**Diagnóstico previo** — Elige una mitad del tablero para reflejarla en la otra. El centro queda intacto.

**Entrada** — ID 43, case 6. Compra ficticia 80×. Seis líneas, cuatro rectas y dos en V. Desde la izquierda, 3, 4 o 5 iguales pagan 2×, 5× o 12× por línea. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — En cada giro · Reflejar izquierda / Reflejar derecha

**Bono vigente** — 5 giros iniciales. Refleja la mitad elegida. La prensa recorre una fila por giro desde arriba. Si tres o más casillas de esa fila coinciden con su centro se vuelven WILD y el multiplicador de líneas sube un nivel hasta ×4 durante el bono.

**Diferencia pendiente o decisión propia** — Una prensa y espejo, sin los tres modos de la referencia.

**Presentación** — 294 Hz, sine, pulso 515 ms. Intervalos 0, 7, 12, 7, 0. Transformación de las celdas destacadas `perspective(300px) rotateY(100deg)`.

**Prueba dirigida** — Probar los dos reflejos y comprobar que el multiplicador sobrevive al cambio de fila.

### 8. Esfinge de Ámbar · Sello real

**Referencia** — [Hand of Anubis Hacksaw Gaming](https://www.olbg.com/slots/games/hand-anubis)  
**Prueba externa anterior** — Tutorial. Orbes por columna y bloques que se aplastan. Sin ronda completa.

**Diagnóstico previo** — Cada escarabajo guarda una carga en su columna. Las coronas liberan las cargas de su columna a 1× cada una.

**Entrada** — ID 44, case 7. Compra ficticia 21×. En cualquier lugar, 7 iguales pagan 1× y cada pieza adicional suma 0,5×. El comodín cuenta para cada tipo. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — 6 giros iniciales. Cada escarabajo guarda una unidad en su columna. Tras cargarlas todas, las coronas descargan una vez cada columna afectada y pagan 1× por unidad. Luego se pagan grupos de siete iguales en cualquier posición. Las cargas sobrantes expiran.

**Diferencia pendiente o decisión propia** — Bancos por columna. Sin un segundo modo independiente de bloques.

**Presentación** — 165 Hz, triangle, pulso 410 ms. Intervalos 0, 1, 5, 8, 12. Transformación de las celdas destacadas `rotate(90deg) scale(.1)`.

**Prueba dirigida** — Dos coronas en una columna no deben cobrar dos veces.

### 9. Capitana Coral · Abordaje

**Referencia** — [Wanted Dead or a Wild Hacksaw Gaming](https://www.hacksawgaming.com/games/wanted-dead-or-a-wild)  
**Prueba externa anterior** — Bono activado. Duel at Dawn concedió diez giros. El duelo puede convertir una columna en comodín multiplicador.

**Diagnóstico previo** — Dos tripulaciones se enfrentan. Acierta cuál sacará más puntos con dos dados para triplicar el giro y convertir las dos casillas centrales de tu lado en WILD. Empate paga 1× extra.

**Entrada** — ID 45, case 8. Compra ficticia 18×. En cada columna, tres iguales consecutivos pagan 2×. Cuatro pagan 12× en lugar de los tríos. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — En cada giro · Babor / Estribor

**Bono vigente** — 5 giros iniciales. Elige babor o estribor antes de lanzar dos dados por lado. Si ganas se expande la columna exterior de tu lado en WILD y las líneas pagan entre ×2 y ×4. Empate añade 1×. Si pierdes se evalúan las líneas normales.

**Diferencia pendiente o decisión propia** — Un duelo de tripulaciones, sin los otros modos de Wanted.

**Presentación** — 123 Hz, square, pulso 308 ms. Intervalos 0, 0, 7, 12. Transformación de las celdas destacadas `translateX(70%) rotate(175deg)`.

**Prueba dirigida** — Probar victoria, empate y derrota. Solo la victoria expande una columna.

### 10. Charca Esmeralda · Salto largo

**Referencia** — [Duck Hunters Nolimit City](https://nolimitcity.com/games/duck-hunters)  
**Prueba externa anterior** — Bono iniciado. Elegí Big Game de diez giros entre tres opciones. Ocho iguales en cualquier posición provocan caídas.

**Diagnóstico previo** — Elige dónde saltar. Una rana paga 4× y una fruta roja paga 2×. La casilla elegida se vuelve comodín.

**Entrada** — ID 46, case 9. Compra ficticia 98×. Tablero 6×5. Ocho o más iguales en cualquier lugar pagan su cantidad menos seis en múltiplos de apuesta.

**Control** — Una vez al comienzo · Laguna / Tormenta

**Bono vigente** — Tablero 6×5. Elige Laguna con seis giros o Tormenta con cuatro. Ocho iguales en cualquier posición desaparecen y pagan su cantidad menos seis en múltiplos de apuesta. En Tormenta se multiplica por el número de caída más uno. Máximo seis oleadas por giro.

**Diferencia pendiente o decisión propia** — Dos rutas de cascada propias, sin las tres cacerías.

**Presentación** — 330 Hz, sine, pulso 360 ms. Intervalos 0, 12, 4, 16. Transformación de las celdas destacadas `translateY(-55%) scale(.4,1.4)`.

**Prueba dirigida** — Hacer caer dos colores a la vez y verificar que se rellenan sus columnas.

### 11. Piña Eléctrica · Pista de baile

**Referencia** — [Jammin' Jars 2 Push Gaming](https://www.pushgaming.com/games/jammin-jars-2.html)  
**Prueba externa anterior** — Bloqueo regional. Grupos y multiplicadores móviles.

**Diagnóstico previo** — Un comodín baila en zigzag. Si participa en un premio sube un nivel para el próximo giro, hasta ×5.

**Entrada** — ID 47, case 10. Compra ficticia 18×. Tablero 7×6. Cada grupo conectado por lados de al menos cinco piezas iguales paga su tamaño menos cuatro en múltiplos de apuesta.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — 6 giros iniciales. Tablero 7×6. Grupos de cinco o más del mismo color conectados por lados pagan tamaño menos cuatro. Dos amplificadores empiezan en ×2. Se suman los adyacentes y multiplican el grupo. Al ganar saltan a huecos vecinos y crecen hasta ×9. Persisten entre giros. Hasta ocho caídas por giro.

**Diferencia pendiente o decisión propia** — No incluye discos, premios instantáneos ni personaje gigante. Los amplificadores son vecinos y no sustituyen colores.

**Presentación** — 220 Hz, triangle, pulso 195 ms. Intervalos 0, 7, 10, 14, 17. Transformación de las celdas destacadas `rotate(-38deg) scale(.35)`.

**Prueba dirigida** — Una diagonal sola no paga. Un grupo junto a ambos amplificadores usa la suma y cada uno se mueve como máximo una vez por caída.

### 12. Fosa Azul · Perlas ocultas

**Referencia** — [Razor Shark Push Gaming](https://www.pushgaming.com/games/razor-shark.html)  
**Prueba externa anterior** — Bloqueo regional. Símbolos ocultos que se desplazan y revelan premios.

**Diagnóstico previo** — Las conchas se abren juntas y revelan un mismo símbolo. Cada perla revelada suma 2×.

**Entrada** — ID 48, case 11. Compra ficticia 99×. En cada columna, tres iguales consecutivos pagan 2×. Cuatro pagan 12× en lugar de los tríos. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — 6 giros iniciales. Cada concha revela el mismo símbolo sorteado entre cinco y deja otra concha una fila más abajo para el giro siguiente. Las heredadas elevan el multiplicador de columnas hasta ×4. Sin herencia vuelve a ×1. Cada perla revelada añade 2× sin multiplicar.

**Diferencia pendiente o decisión propia** — Desplazamiento y revelación conjunta, sin rodada de monedas.

**Presentación** — 262 Hz, sine, pulso 488 ms. Intervalos 0, 3, 10, 15. Transformación de las celdas destacadas `perspective(300px) rotateX(-95deg)`.

**Prueba dirigida** — Seguir una concha hasta la última fila y comprobar que sale del tablero.

### 13. Dino Brote · Estirón

**Referencia** — [Fat Rabbit Push Gaming](https://www.pushgaming.com/games/fat-rabbit.html)  
**Prueba externa anterior** — Bloqueo regional. El conejo crece al recoger zanahorias.

**Diagnóstico previo** — Cada dos tarros de miel aumenta el tamaño del nido. Las casillas del nido se vuelven comodines hasta un máximo de cuatro.

**Entrada** — ID 49, case 12. Compra ficticia 150×. Seis líneas, cuatro rectas y dos en V. Desde la izquierda, 3, 4 o 5 iguales pagan 2×, 5× o 12× por línea. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — 7 giros iniciales. Cada seis mieles agrandan el nido de 1×1 a 2×2 y luego a 3×3. Cubre el centro inferior con WILD persistentes. Se pagan líneas.

**Diferencia pendiente o decisión propia** — Crecimiento cuadrado propio, sin mecánica de caza.

**Presentación** — 131 Hz, triangle, pulso 335 ms. Intervalos 0, 4, 12. Transformación de las celdas destacadas `scale(.05)`.

**Prueba dirigida** — Comprobar tamaños al sumar seis y doce mieles.

### 14. Búho Polar · Entrega nocturna

**Referencia** — [Fat Santa Push Gaming](https://www.pushgaming.com/games/fat-santa.html)  
**Prueba externa anterior** — Bloqueo regional. El personaje crece con pasteles y entrega regalos.

**Diagnóstico previo** — Elige una columna. Sus cristales de hielo se convierten en diamantes y cada diamante de esa columna suma 1×. Por cada cinco diamantes se abre un regalo de 2× a 5×.

**Entrada** — ID 50, case 13. Compra ficticia 40×. En cualquier lugar, 7 iguales pagan 1× y cada pieza adicional suma 0,5×. El comodín cuenta para cada tipo. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — En cada giro · Columna 1 / Columna 2 / Columna 3 / Columna 4 / Columna 5

**Bono vigente** — 6 giros iniciales. Elige una columna. Cada cristal de hielo o diamante paga 1×. Cada tres recogidos aumenta la altura del ala WILD de uno a cuatro. Se pagan grupos de siete o más. Al crecer o en el giro final se entrega un regalo de una a tres veces la altura.

**Diferencia pendiente o decisión propia** — Crecimiento por columna y regalos, sin reparto por chimeneas.

**Presentación** — 392 Hz, sine, pulso 425 ms. Intervalos 12, 7, 9, 4, 0. Transformación de las celdas destacadas `translateY(-60%) rotate(-80deg)`.

**Prueba dirigida** — Cambiar de columna y verificar que la altura se conserva y el regalo final aparece una vez.

### 15. Neón Ronin · Corte doble

**Referencia** — [Deadwood R.I.P. Nolimit City](https://nolimitcity.com/games/deadwood-rip)  
**Prueba externa anterior** — Bono iniciado. Activé Redemption por 64 créditos de prueba. No pude confirmar el desenlace.

**Diagnóstico previo** — Elige una diagonal. Las espadas de la diagonal cortan su fila y la vuelven de espadas. Cada corte paga 1×. Dos o más duplican los premios de columna.

**Entrada** — ID 51, case 14. Compra ficticia 28×. En cada columna, tres iguales consecutivos pagan 2×. Cuatro pagan 12× en lugar de los tríos. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — En cada giro · Descendente / Ascendente

**Bono vigente** — 5 giros iniciales. Elige una diagonal. Cada espada cruzada transforma su fila y paga 1×. Cada tres cortes acumulados se lanza un contraataque en una columna interior WILD, máximo uno por giro. Dos cortes en el mismo giro duplican los premios verticales.

**Diferencia pendiente o decisión propia** — Adaptación libre de combate. El bono externo no se verificó completo.

**Presentación** — 185 Hz, sawtooth, pulso 225 ms. Intervalos 19, 7, 0. Transformación de las celdas destacadas `skew(-55deg) translateX(50%)`.

**Prueba dirigida** — Comprobar que el tercer corte activa el contraataque y conserva el excedente.

### 16. Fortaleza Espectral · Muralla

**Referencia** — [San Quentin 2 Death Row Nolimit City](https://nolimitcity.com/games/san-quentin-2-death-row)  
**Prueba externa anterior** — Giro base. Vi el tablero de 1024 formas con rejas. No confirmé el bono.

**Diagnóstico previo** — Cada escudo de la fila inferior bloquea su casilla como comodín para el resto de la ronda.

**Entrada** — ID 52, case 15. Compra ficticia 34×. Vías desde la izquierda. El producto de coincidencias por columna en 3, 4 o 5 columnas paga 0,25×, 0,5× o 1× por vía. Se requiere un símbolo natural. Los WILD sustituyen piezas normales.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — 7 giros iniciales. Arranca con la fila superior bloqueada. Cada columna con escudo abre permanentemente su reja y recibe un WILD al abrirse. Se evalúan vías y abrir las cinco duplica su valor desde ese giro.

**Diferencia pendiente o decisión propia** — Vías y rejas, sin reproducir la estructura de la prisión.

**Presentación** — 87 Hz, square, pulso 440 ms. Intervalos 0, -5, 0, 7. Transformación de las celdas destacadas `translateY(-95%) scaleY(1.3)`.

**Prueba dirigida** — Verificar que no se cuentan casillas cerradas ni se regala otro WILD por reabrir.

### 17. Michi Grafiti · Pintura fresca

**Referencia** — [Chaos Crew 2 Hacksaw Gaming](https://www.hacksawgaming.com/games/chaos-crew-2/)  
**Prueba externa anterior** — Bono activado. Super Bonus con multiplicadores por columna y tres vidas que se recuperan al añadir símbolos.

**Diagnóstico previo** — Cada aerosol pinta sus vecinos de un tono elegido al azar por giro. Cuatro o más aerosoles añaden un giro, hasta tres giros extra.

**Entrada** — ID 53, case 16. Compra ficticia 28×. En cualquier lugar, 7 iguales pagan 1× y cada pieza adicional suma 0,5×. El comodín cuenta para cada tipo. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — Tres vidas. Arranca con cinco aerosoles de 1× a 4×. Cada intento posterior tiene 40 % de añadir uno o dos. Si entra pintura vuelves a tres vidas. Si no, pierdes una. Al agotarlas o llenar el mural se paga la suma de las cinco columnas una sola vez.

**Diferencia pendiente o decisión propia** — Acumulación por columnas con vidas, sin personajes ni funciones especiales externas.

**Presentación** — 233 Hz, triangle, pulso 208 ms. Intervalos 0, 3, 10, 7, 15. Transformación de las celdas destacadas `rotate(130deg) scale(.04)`.

**Prueba dirigida** — Comprobar que los valores visibles no se abonan antes del final.

### 18. Motor del Tiempo · Generador

**Referencia** — [Money Train 4 Relax Gaming](https://www.relax-gaming.com/products/casino/moneytrain4)  
**Prueba externa anterior** — Pantalla inicial. Respin y Money Cart. El juego incrustado no respondió al control.

**Diagnóstico previo** — Los engranajes cargan la reserva. Elige si duplicar y cobrar la reserva o guardarla con un 50 % de probabilidad de triplicarla y un 50 % de perderla antes del próximo giro. Al final se cobra lo guardado a valor simple.

**Entrada** — ID 54, case 17. Compra ficticia 47×. En cada columna, tres iguales consecutivos pagan 2×. Cuatro pagan 12× en lugar de los tríos. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — Tres vidas. Empiezas con diez espacios y tres fichas de 1× a 4×. Cada cuatro fichas se habilita otra fila al próximo giro, hasta veinte espacios. Probabilidad de entrada 48 % para una o dos fichas. En giros pares la primera nueva copia la suma de su columna excluyéndose y la añade a su valor. En impares posteriores aumenta en dos las demás de su columna. Una entrada reinicia tres vidas. Al llenarse o agotar vidas se cobra una vez.

**Diferencia pendiente o decisión propia** — Recolección, mejoras y apertura de filas. Sin el catálogo completo de modificadores externos.

**Presentación** — 156 Hz, square, pulso 300 ms. Intervalos 0, 12, 0, 12, 19. Transformación de las celdas destacadas `rotate(-240deg) scale(.65)`.

**Prueba dirigida** — Comprobar apertura en cuatro y ocho fichas y alternancia de recolector y mejora.

### 19. Cosmocan · Satélites

**Referencia** — [The Dog House Multihold Pragmatic Play](https://www.pragmaticplay.com/en/games/the-dog-house-multihold/)  
**Prueba externa anterior** — Pantalla inicial. La ficha describe siete giros y hasta cuatro tableros con comodines compartidos. No pude avanzar.

**Diagnóstico previo** — Cada planeta crea un satélite en su posición. El siguiente giro recibe esos comodines. Con cuatro planetas se abre una segunda órbita que paga cada giro con los mismos comodines heredados.

**Entrada** — ID 55, case 18. Compra ficticia 233×. Seis líneas, cuatro rectas y dos en V. Desde la izquierda, 3, 4 o 5 iguales pagan 2×, 5× o 12× por línea. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — Giro manual sin menú de decisión.

**Bono vigente** — 7 giros iniciales. Empiezas con un WILD central garantizado. Cada cinco planetas sumados entre las órbitas desbloquean otro tablero para el siguiente giro, hasta cuatro. Máximo una apertura por giro. Copia los WILD de la primera órbita. Cada tablero gira y paga líneas por separado. Los WILD quedan fijos con ×2 o ×3 y sus valores se suman en cada línea ganadora.

**Diferencia pendiente o decisión propia** — Se usan planetas y seis líneas en tableros 5×4. Las órbitas tienen sus propios sorteos.

**Presentación** — 277 Hz, sine, pulso 395 ms. Intervalos 0, 7, 14, 21. Transformación de las celdas destacadas `translate(45%,-50%) rotate(135deg)`.

**Prueba dirigida** — Comprobar que la nueva órbita hereda las posiciones y no paga antes de abrirse.

### 20. Cóndor Austral · Ruta de los Andes

**Referencia** — [Home of the Brave Nolimit City](https://nolimitcity.com/games/home-of-the-brave)  
**Prueba externa anterior** — Bono iniciado. Probé la opción de 999 créditos ficticios. Expansión de comodines por desplazamiento. Sin resumen final.

**Diagnóstico previo** — Elige un paso entre dos alturas. Cada cristal del camino eleva el multiplicador. Si encuentras tres o más, conservas un nivel adicional para el resto del vuelo.

**Entrada** — ID 56, case 19. Compra ficticia 25×. En cualquier lugar, 7 iguales pagan 1× y cada pieza adicional suma 0,5×. El comodín cuenta para cada tipo. WILD sustituye cualquier símbolo salvo SCATTER.

**Control** — En cada giro · Paso alto / Paso bajo

**Bono vigente** — 6 giros iniciales. Elige un paso en V o V invertida. Los cristales de la ruta se acumulan. La suma más el índice del giro determina la columna. El ascenso cubre de una a cuatro casillas WILD desde abajo según el resto de dividir la suma por cuatro, más uno. Al cubrir cuatro, la suma vuelve a cero y sube el multiplicador permanente hasta ×4. Se pagan grupos de siete o más.

**Diferencia pendiente o decisión propia** — Ascenso gradual en lugar de los modos políticos del original.

**Presentación** — 175 Hz, triangle, pulso 454 ms. Intervalos 0, 5, 7, 12, 17. Transformación de las celdas destacadas `translate(-60%,70%) rotate(-15deg)`.

**Prueba dirigida** — Seguir el avance casilla por casilla y comprobar el reinicio al ocupar cuatro.
