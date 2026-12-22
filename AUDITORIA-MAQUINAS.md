# RAYO · Auditoría de las 73 tragamonedas

Las 33 máquinas originales, las 20 de Horizonte y las 20 de Vértice están incluidas. La numeración interna reserva 12 a 15 para juegos de mesa. Los juegos rápidos y la rueda independiente quedan fuera del catálogo de tragamonedas.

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

- [Rey Solar](#j0) · Soles pegajosos
- [Hechizo Violeta](#j1) · Poción de transmutación
- [Pirata del Caribe](#j2) · Llaves del capitán
- [Dulce Explosión](#j3) · Bomba de chocolate
- [Dragón Imperial](#j4) · Columnas de jade
- [Oro de Anubis](#j5) · Despertar de Anubis
- [Selva Sagrada](#j6) · Terremoto
- [Lobo Boreal](#j7) · Huellas persistentes
- [Siete Neón](#j8) · Último empujón
- [Órbita Lunar](#j9) · Alineación lunar
- [Fiebre del Oeste](#j10) · Galería secreta
- [Cerezas de Fuego](#j11) · Línea de fuego
- [Abismo de Perlas](#j16) · El arrecife
- [Furia del Fiordo](#j17) · Lobos errantes
- [La Hora Dorada](#j18) · La hora exacta
- [Pulso Arcade](#j19) · Circuito de neón
- [Fénix de Obsidiana](#j20) · Renacimiento
- [Reina de Jade](#j21) · Cambio de piel
- [Garras de Bengala](#j22) · Garra doble
- [Magnetrón](#j23) · Polaridad
- [Cuervo Astral](#j24) · El cuervo errante
- [Faro de Tormentas](#j25) · Mareas
- [Toro de Acero](#j26) · La fundición
- [Disco Rosa](#j27) · Mezcla perfecta
- [Reino de Miel](#j28) · Polinización
- [Gata Faraona](#j29) · Hold & Win
- [Panda Rojo](#j30) · Bambú encantado
- [Rey de Cristal](#j31) · Bombas de hielo
- [Pato Pescador](#j32) · Pesca de monedas
- [Megatemplo](#j33) · Cascadas del templo
- [Luna Golosa](#j34) · Frascos de luna
- [Duelo al Amanecer](#j35) · Tres bonos en uno
- [Rueda del Dragón](#j36) · Rueda de la fortuna
- [Distorsión](#j37) · Bis eléctrico
- [Cumbre Yeti](#j38) · Alud
- [Águila del Alba](#j39) · Corriente térmica
- [Órbita Cero](#j40) · Defensa orbital
- [Arena Roja](#j41) · Caravana
- [Magma Vivo](#j42) · Fractura
- [Velo Lunar](#j43) · Espejo
- [Esfinge de Ámbar](#j44) · Sello real
- [Capitana Coral](#j45) · Abordaje
- [Charca Esmeralda](#j46) · Salto largo
- [Piña Eléctrica](#j47) · Pista de baile
- [Fosa Azul](#j48) · Perlas ocultas
- [Dino Brote](#j49) · Estirón
- [Búho Polar](#j50) · Entrega nocturna
- [Neón Ronin](#j51) · Corte doble
- [Fortaleza Espectral](#j52) · Muralla
- [Michi Grafiti](#j53) · Pintura fresca
- [Motor del Tiempo](#j54) · Generador
- [Cosmocan](#j55) · Satélites
- [Cóndor Austral](#j56) · Ruta de los Andes
- [Imperio del Inframundo](#j57) · El rey de las almas
- [El Tren del Último Oro](#j58) · Atraco en marcha
- [Los Tres Calderos](#j59) · Poción triple
- [Laboratorio Mutante](#j60) · Fusión celular
- [La Isla Perdida](#j61) · Archipiélago
- [Invasión Alienígena](#j62) · Última colonia
- [El Circo Maldito](#j63) · La carpa prohibida
- [Reino de los Titanes](#j64) · Impacto colosal
- [Dimensión Paralela](#j65) · Cruce de mundos
- [La Fábrica de Dulces](#j66) · Cadena de montaje
- [Asalto al Banco](#j67) · Cuatro bóvedas
- [Dragones Elementales](#j68) · Pacto ancestral
- [Gravedad Cero](#j69) · Órbita inversa
- [El Coliseo](#j70) · Arena de campeones
- [Ciudad Radiactiva](#j71) · Zona de contagio
- [Expedición al Dorado](#j72) · La ruta del jaguar
- [Carnaval Cósmico](#j73) · Lluvia de estrellas
- [El Alquimista](#j74) · La gran transmutación
- [Carrera Infernal](#j75) · A toda máquina
- [La Torre del Destino](#j76) · Piso celestial

## Primeras 33 máquinas

<a id="j0"></a>
### Rey Solar · Soles pegajosos

**ID 0 · 5×3 · slots.js · runSlot**

**Objetivo** — Junta soles pegajosos con multiplicador.

**Juego base** — Tablero de 5×3 con 10 líneas fijas (las tres filas, las dos V y cinco zigzag). Se paga con 3, 4 o 5 símbolos iguales seguidos desde el primer rodillo: 0,9×, 2,4× o 5,4× tu apuesta, ajustado según el símbolo. El WILD sustituye a cualquier símbolo. Los valores base se ajustan según el símbolo ganador.

**Entrada** — 3 o más soles ☀ en cualquier lugar del tablero. Compra a 40×.

**Bono y cierre** — Soles pegajosos: 8 giros gratis automáticos. En los rodillos 2, 3 y 4 caen comodines WILD con ×2 o ×3 que se quedan fijos hasta el final del bono. Si varios WILD están en la misma línea, sus multiplicadores se suman. Al terminar, lo ganado se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×1. 

**Factores por índice** — 0 → ×2.4, 1 → ×1.9, 2 → ×1.5, 3 → ×1.2, 4 → ×0.95, 5 → ×0.75, 6 → ×0.6, 7 → ×0.5.

**Identidad** — amanecer · translateY(42%) scale(.6) · 146 / triangle / 360.

**Prueba dirigida** — Comprobar que los comodines se quedan o se mueven como dice el bono y que los giros corren solos.

<a id="j1"></a>
### Hechizo Violeta · Poción de transmutación

**ID 1 · 5×5 · slots.js · runSlot**

**Objetivo** — Combina ingredientes y provoca una reacción.

**Juego base** — Tablero de 5×5. Los grupos de 4 o más símbolos iguales unidos por sus lados pagan 0,25× por cada pieza del grupo. Los valores base se ajustan según el símbolo ganador.

**Entrada** — 4 o más pociones en cualquier lugar. Compra a 30×.

**Bono y cierre** — Elige un ingrediente. Sus copias se convierten en pociones. Conservas el premio inicial y se suma solo la mejora. Si se forma un grupo de al menos seis pociones se vacían los grupos premiados y se evalúa una segunda caída una sola vez.

**Factor sobre el extra** — ×83. 

**Factores por índice** — 0 → ×1.2, 1 → ×0.6, 2 → ×0.75, 3 → ×0.95, 4 → ×1.5, 5 → ×1.9, 6 → ×2.4.

**Identidad** — vórtice · rotate(145deg) scale(.25) · 196 / sine / 470.

**Prueba dirigida** — Crear un grupo de seis y verificar que la segunda caída no se repite.

<a id="j2"></a>
### Pirata del Caribe · Llaves del capitán

**ID 2 · 4×4 · slots.js · runSlot**

**Objetivo** — Dos llaves y una calavera oculta.

**Juego base** — Tablero de 4×4 con 6 líneas (las 4 filas y las 2 diagonales) que pagan desde ambos lados: 3 o 4 símbolos iguales seguidos, empezando por la izquierda o por la derecha. La calavera es comodín (no sustituye a la llave). El cofre es el símbolo que más paga.

**Entrada** — 3 o más llaves en cualquier lugar. Compra a 45×.

**Bono y cierre** — Abre hasta dos de cinco cofres con valores 0, 1, 2, 3 y 5 sin reemplazo. La calavera termina la búsqueda y conserva el botín previo. Los valores ya están colocados al elegir.

**Factor sobre el extra** — ×11. 

**Identidad** — oleaje · perspective(300px) rotateX(-75deg) · 165 / triangle / 300.

**Prueba dirigida** — Abrir una calavera en la segunda elección y conservar el primer cofre.

<a id="j3"></a>
### Dulce Explosión · Bomba de chocolate

**ID 3 · 6×5 · slots.js · runSlot**

**Objetivo** — Encadena explosiones de chocolate.

**Juego base** — Tablero de 6×5. 8 o más símbolos iguales en cualquier posición pagan 1× más 0,5× por cada pieza extra. Las piezas ganadoras desaparecen y caen nuevas, hasta 8 tandas por giro. Los valores base se ajustan según el símbolo ganador.

**Entrada** — 6 o más bombas de chocolate al inicio del giro. Compra a 45×.

**Bono y cierre** — Primero se liquida la cascada de entrada sin multiplicador. Después hay ocho giros manuales. Las tandas de cada giro pagan desde ×2 hasta ×9 y vuelven a ×2 al iniciar otro giro. Máximo ocho tandas por giro.

**Factor sobre el extra** — ×3.4. 

**Factores por índice** — 0 → ×0.5, 1 → ×0.75, 2 → ×1.5, 3 → ×0.95, 4 → ×1.2, 5 → ×1.9, 6 → ×0.6, 7 → ×2.4.

**Identidad** — estallido · scale(1.35) · 261 / sine / 220.

**Prueba dirigida** — Contar ocho pulsaciones después de la cascada de entrada.

<a id="j4"></a>
### Dragón Imperial · Columnas de jade

**ID 4 · 5×4 · slots.js · runSlot**

**Objetivo** — Despierta columnas de jade que se quedan.

**Juego base** — Tablero de 5×4. Se unen símbolos iguales avanzando una columna por vez, en recto o en diagonal, empezando en la primera columna. Una ruta de 4 columnas paga 1× y una de 5 columnas paga 3×. Los valores base se ajustan según el símbolo ganador.

**Entrada** — 4 o más dragones en cualquier lugar. Compra a 45×.

**Bono y cierre** — Columnas de jade: 6 giros gratis automáticos. El primer giro trae una columna entera de comodín en los rodillos 2, 3 o 4, y en cada giro otro dragón puede despertar y convertir su columna en comodín. Las columnas de jade se quedan hasta el final. Lo ganado se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×1.2. 

**Factores por índice** — 0 → ×2.4, 1 → ×1.2, 2 → ×1.9, 3 → ×1.5, 4 → ×0.75, 5 → ×0.6, 6 → ×0.95, 7 → ×0.5.

**Identidad** — llamarada · skewY(-25deg) translateX(-65%) · 110 / triangle / 240.

**Prueba dirigida** — Comprobar que los comodines se quedan o se mueven como dice el bono y que los giros corren solos.

<a id="j5"></a>
### Oro de Anubis · Despertar de Anubis

**ID 5 · 5×3 · slots.js · runSlot**

**Objetivo** — Selecciona una reliquia del templo.

**Juego base** — Tablero de 5×3. Tres símbolos iguales apilados en una misma columna pagan 5×. Los valores base se ajustan según el símbolo ganador.

**Entrada** — 3 o más pirámides en cualquier lugar. Compra a 45×.

**Bono y cierre** — Elige una reliquia. Cada columna donde aparece se rellena de ese símbolo. Cada columna completa paga 5× antes del ajuste por símbolo. Solo se bonifica la diferencia positiva frente al tablero inicial.

**Factor sobre el extra** — ×3.6. 

**Factores por índice** — 0 → ×1.9, 1 → ×0.6, 2 → ×1.2, 3 → ×1.5, 4 → ×0.75, 5 → ×0.95, 6 → ×2.4, 7 → ×0.5.

**Identidad** — obelisco · scaleY(.08) · 147 / sine / 385.

**Prueba dirigida** — Elegir una reliquia presente en varias columnas y comprobar cada expansión.

<a id="j6"></a>
### Selva Sagrada · Terremoto

**ID 6 · 6×6 · slots.js · runSlot**

**Objetivo** — Cruza dos fallas para encontrar oro.

**Juego base** — Tablero de 6×6. Cada bloque de 2×2 con al menos tres símbolos iguales paga 0,35×. Los valores base se ajustan según el símbolo ganador.

**Entrada** — Un bloque de 2×2 completo de tótems. Compra a 30×.

**Bono y cierre** — Elige una fila y una columna. Se excava primero la fila y luego las otras cinco posiciones de la columna. Cada una de las once casillas tiene una posibilidad entre tres de añadir 1×.

**Factor sobre el extra** — ×7.4. 

**Factores por índice** — 0 → ×1.9, 1 → ×0.6, 2 → ×1.5, 3 → ×0.75, 4 → ×1.2, 5 → ×0.95, 6 → ×2.4.

**Identidad** — fractura · translateY(-28%) rotate(-9deg) · 131 / triangle / 270.

**Prueba dirigida** — Comprobar que la intersección se abre una sola vez.

<a id="j7"></a>
### Lobo Boreal · Huellas persistentes

**ID 7 · 5×4 · slots.js · runSlot**

**Objetivo** — Completa la manada antes de perder el hielo.

**Juego base** — Tablero de 5×4 con 1.024 formas de ganar: se paga con 3, 4 o 5 símbolos iguales en rodillos contiguos desde el rodillo izquierdo, en cualquier fila. Se multiplican las formas (cada copia del símbolo en un rodillo cuenta). El lobo es comodín; la huella no paga, activa el bono.

**Entrada** — 4 o más huellas en cualquier lugar. Compra a 40×.

**Bono y cierre** — Las huellas quedan fijas. Cada hueco tiene probabilidad 1/26 de sumar otra por intento manual. Una aparición reinicia tres intentos. Se paga al final 0,5× por huella y 20× adicionales si se llenan las veinte posiciones.

**Factor sobre el extra** — ×1. 

**Identidad** — escarcha · scale(.42) rotate(45deg) · 185 / sine / 520.

**Prueba dirigida** — Comprobar que solo los huecos cambian y que tres fallos consecutivos cierran el bono.

<a id="j8"></a>
### Siete Neón · Último empujón

**ID 8 · 3×3 · slots.js · runSlot**

**Objetivo** — Baja un rodillo o conserva la combinación.

**Juego base** — Máquina clásica de 3×3 con 5 líneas: las 3 filas y las 2 diagonales. Tres símbolos iguales pagan 2× y tres sietes pagan 7×.

**Entrada** — 2 o más sietes 7 en cualquier lugar. Compra a 25×.

**Bono y cierre** — Elige uno de los tres rodillos y desplázalo una posición hacia abajo con retorno circular, o conserva el tablero. Se protege la ganancia inicial y se premia la mejora de líneas.

**Factor sobre el extra** — ×47. 

**Identidad** — neón · translateY(-75%) · 220 / square / 190.

**Prueba dirigida** — Desplazar una columna ganadora y comprobar que el resultado no disminuye.

<a id="j9"></a>
### Órbita Lunar · Alineación lunar

**ID 9 · 5×5 · slots.js · runSlot**

**Objetivo** — Alinea las lunas en ocho direcciones.

**Juego base** — Tablero de 5×5. Desde el centro salen 8 rayos (4 rectos y 4 diagonales). Cada rayo de tres lunas desde el centro hacia el borde paga 4×.

**Entrada** — 5 o más estrellas en cualquier lugar. Compra a 25×.

**Bono y cierre** — El centro se convierte en luna. Rota el anillo interior 45° o 90° en ambos sentidos o mantenlo. Cada nuevo rayo válido aporta 4× al cálculo. Solo se premia la mejora neta.

**Factor sobre el extra** — ×18. 

**Identidad** — órbita · rotate(-90deg) · 123 / sine / 430.

**Prueba dirigida** — Rotar 90° y comprobar el desplazamiento de dos casillas del anillo.

<a id="j10"></a>
### Fiebre del Oeste · Galería secreta

**ID 10 · 5×4 · slots.js · runSlot**

**Objetivo** — Elige un túnel o retira el oro.

**Juego base** — Tablero de 5×4 donde los pagos son por cantidad, sin importar la posición: 7 o más símbolos iguales en cualquier parte del tablero pagan, y cada símbolo extra suma más. La bolsa de oro no paga, activa la galería.

**Entrada** — 5 o más bolsas de oro 💰 en cualquier lugar. Compra a 45×.

**Bono y cierre** — Comienzas con 1×. En cada nivel hay una roca entre tres túneles. Retirarte conserva el extra. Un acierto lo duplica hasta 8× en tres niveles. Una roca borra solo el extra.

**Factor sobre el extra** — ×17. 

**Identidad** — derrumbre · translateY(45%) rotate(12deg) · 164 / triangle / 280.

**Prueba dirigida** — Retirarse en el primer nivel y comprobar que se cobra 1× adicional antes del factor.

<a id="j11"></a>
### Cerezas de Fuego · Línea de fuego

**ID 11 · 4×4 · slots.js · runSlot**

**Objetivo** — Sigue la línea de fuego por el tablero.

**Juego base** — Tablero de 4×4. Pagan las rachas de 3 o 4 frutas iguales seguidas, en horizontal o en vertical. Una misma fila o columna puede tener más de una racha. La llama no paga, activa la línea de fuego.

**Entrada** — 4 llamas, una en cada rodillo. Compra a 45×.

**Bono y cierre** — Línea de fuego: 8 giros gratis automáticos. Una fila completa de comodín baja un paso en cada giro, de arriba hacia abajo, y después una columna completa de comodín cruza el tablero de izquierda a derecha. Lo ganado se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×2.8. 

**Identidad** — brasa · rotate(90deg) scale(.35) · 247 / triangle / 210.

**Prueba dirigida** — Comprobar que los comodines se quedan o se mueven como dice el bono y que los giros corren solos.

<a id="j16"></a>
### Abismo de Perlas · El arrecife

**ID 16 · 5×5 · effects.js · extraGame**

**Objetivo** — Administra el aire durante la inmersión.

**Juego base** — Tablero de 5×5 con dos anillos: el exterior (16 casillas) paga con 4 o más símbolos iguales seguidos, y el interior (8 casillas) con 3 o más. Los tramos pueden dar la vuelta al anillo. El pulpo no paga, activa la inmersión.

**Entrada** — 4 o más pulpos en cualquier lugar. Compra a 45×.

**Bono y cierre** — Inmersión de hasta 5 profundidades con 3 burbujas de aire. Cada inmersión consume una y eliges entre 3 conchas: pueden dar 0,5×, 1×, 2× o una burbuja que repone aire. Se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×12. 

**Identidad** — burbuja · translateY(55%) scale(.5) · 165 / sine / 480.

**Prueba dirigida** — Agotar tres burbujas o llegar a cinco niveles. Revisar que el aire recuperado solo compensa la inmersión actual.

<a id="j17"></a>
### Furia del Fiordo · Lobos errantes

**ID 17 · 5×4 · effects.js · extraGame**

**Objetivo** — Sigue a los lobos errantes.

**Juego base** — Tablero de 5×4. Pagan los grupos de 3 o más símbolos iguales que se tocan solo por las esquinas (en diagonal). Cuanto más grande el grupo, más paga. La runa no paga, activa los lobos errantes.

**Entrada** — 4 o más runas en cualquier lugar. Compra a 45×.

**Bono y cierre** — Lobos errantes: 8 giros gratis automáticos. Los lobos WILD entran por la última columna y avanzan una columna a la izquierda en cada giro hasta salir del tablero. El primer giro trae un lobo seguro. Lo ganado se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×4.2. 

**Identidad** — acero · translateX(-40%) rotate(-25deg) · 98 / triangle / 370.

**Prueba dirigida** — Comprobar que los comodines se quedan o se mueven como dice el bono y que los giros corren solos.

<a id="j18"></a>
### La Hora Dorada · La hora exacta

**ID 18 · 4×4 · effects.js · extraGame**

**Objetivo** — La aguja gira y frena sola al azar.

**Juego base** — Tablero de 4×4. Cada pareja de símbolos iguales en posiciones opuestas respecto al centro paga 0,5×. Los valores base se ajustan según el símbolo ganador.

**Entrada** — 3 o más relojes en cualquier lugar. Compra a 35×.

**Bono y cierre** — La aguja gira 3 veces y frena sola al azar. La zona dorada paga 2× y la turquesa 1×. Se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×10. Es un bono de pura suerte: corre solo y no depende de tu habilidad.

**Factores por índice** — 0 → ×0.6, 1 → ×0.5, 2 → ×0.95, 3 → ×2.4, 4 → ×1.9, 5 → ×0.75, 6 → ×1.2, 7 → ×1.5.

**Identidad** — péndulo · rotate(-60deg) · 196 / triangle / 250.

**Prueba dirigida** — Verificar los límites de la zona dorada de 55° a menos de 105° y turquesa de 25° a menos de 135° fuera del dorado.

<a id="j19"></a>
### Pulso Arcade · Circuito de neón

**ID 19 · 4×4 · effects.js · extraGame**

**Objetivo** — La luz recorre cuatro paneles y frena al azar.

**Juego base** — Tablero de 4×4. Paga una cadena del mismo símbolo, unida por los lados, que conecte la columna izquierda con la derecha. El rayo es comodín. Cuanto más larga la cadena, más paga. El mando no paga, activa el circuito.

**Entrada** — 3 o más mandos en cualquier lugar. Compra a 40×.

**Bono y cierre** — Circuito de neón: en cada ronda la luz recorre los cuatro paneles y se detiene al azar. Si no cae en CORTE, las rondas pagan 1×, 2× y 4×; si cae en CORTE, conservas lo ganado. Se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×7.1. Es un bono de pura suerte: corre solo y no depende de tu habilidad.

**Identidad** — pulso · scale(.6) · 220 / square / 165.

**Prueba dirigida** — Ganar las tres rondas suma 7×. Fallar durante la segunda conserva 1×.

<a id="j20"></a>
### Fénix de Obsidiana · Renacimiento

**ID 20 · 6×5 · effects.js · phoenixRound**

**Objetivo** — Acumula brasas entre renacimientos.

**Juego base** — Tablero de 6×5. 7, 9 u 11 o más símbolos iguales en cualquier posición pagan: gemas 0,5× / 1× / 2× y el resto 1× / 2× / 4×. Las piezas ganadoras desaparecen y caen nuevas, hasta 8 caídas.

**Entrada** — 3 o más sellos solares ✺ al final del giro base. Compra a 60×.

**Bono y cierre** — Seis giros manuales. Solo se recogen las brasas del tablero final si hubo premio. Se suman a la energía y multiplican el subtotal desde ese mismo giro. La energía se conserva durante el bono. En la partida natural los giros restantes se guardan en la cartera local.

**Factor sobre el extra** — ×1. 

**Identidad** — ceniza · translateY(40%) skewX(17deg) · 174 / sine / 420.

**Prueba dirigida** — Obtener brasas en una caída sin pago y verificar que la energía no cambia.

<a id="j21"></a>
### Reina de Jade · Cambio de piel

**ID 21 · 5×5 · expedition.js · expeditionRound**

**Objetivo** — Elige veneno o ruptura.

**Juego base** — Tablero de 5×5. Los grupos de 4 o más símbolos unidos por los lados pagan 0,5× por pieza y se reemplazan por piezas nuevas, hasta 5 caídas. Los valores base se ajustan según el símbolo ganador.

**Entrada** — Eliminar 13 o más piezas entre todas las caídas del giro. Compra a 35×.

**Bono y cierre** — La máquina sortea el veneno de la reina: transformar un símbolo en cobras o romper una cruz del tablero (0,5× por cobra en la cruz). Después el tablero se evalúa una última vez. Se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×25. 

**Factores por índice** — 0 → ×1.5, 1 → ×2.4, 2 → ×0.95, 3 → ×0.75, 4 → ×1.2, 5 → ×1.9, 6 → ×0.5, 7 → ×0.6.

**Identidad** — veneno · perspective(260px) rotateY(105deg) · 207 / triangle / 335.

**Prueba dirigida** — Probar los dos poderes tras retirar trece piezas. La cruz incluye su centro una sola vez.

<a id="j22"></a>
### Garras de Bengala · Garra doble

**ID 22 · 5×3 · expedition.js · expeditionRound**

**Objetivo** — Duplica las vías de un rodillo.

**Juego base** — Tablero de 5×3 con rutas. Desde el primer rodillo se cuentan todas las formas de unir el mismo símbolo en rodillos consecutivos, sin importar la altura. Cada ruta de 3, 4 o 5 rodillos paga 0,25× / 0,5× / 1,5×. Los valores base se ajustan según el símbolo ganador.

**Entrada** — 2 o más garras en cualquier lugar. Compra a 17×.

**Bono y cierre** — La máquina sortea un rodillo y sus símbolos se duplican, lo que suma más rutas posibles. Lo que paga el tablero duplicado se multiplica por el multiplicador de bono. Si no hay rutas ganadoras se bloquea el rodillo elegido. Pulsa Girar para volver a sortear los otros cuatro una sola vez, sin costo.

**Factor sobre el extra** — ×33. 

**Factores por índice** — 0 → ×2.4, 1 → ×1.9, 2 → ×0.5, 3 → ×1.5, 4 → ×1.2, 5 → ×0.95, 6 → ×0.75, 7 → ×0.6.

**Identidad** — garra · skewX(-35deg) · 146 / triangle / 255.

**Prueba dirigida** — Elegir una columna cruzada por una ruta. Si ninguna paga, verificar que el segundo giro conserva las tres piezas duplicadas sin permitir otro intento.

<a id="j23"></a>
### Magnetrón · Polaridad

**ID 23 · 5×4 · expedition.js · expeditionRound**

**Objetivo** — Cambia la polaridad del campo.

**Juego base** — Tablero de 5×4. Cada batería con un imán en su misma fila o columna paga 0,5×.

**Entrada** — 3 o más imanes en cualquier lugar. Compra a 14×.

**Bono y cierre** — La máquina sortea la polaridad (horizontal o vertical) y las baterías se acercan a los imanes. Cada batería desplazada que quede tocando un imán suma 0,5×. Se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×36. 

**Identidad** — inducción · translateX(35%) scale(.65) · 246 / sine / 390.

**Prueba dirigida** — Probar dos baterías alineadas. Solo cuentan las que se movieron y quedaron junto a un imán.

<a id="j24"></a>
### Cuervo Astral · El cuervo errante

**ID 24 · 5×5 · expedition.js · expeditionRound**

**Objetivo** — Traza un vuelo entre libros y lunas.

**Juego base** — Tablero de 5×5. Tres plumas o más sobre una diagonal principal pagan 2× por diagonal.

**Entrada** — 3 o más cuervos en cualquier lugar. Compra a 30×.

**Bono y cierre** — El cuervo que elijas vuela 4 pasos por una ruta sorteada (fila, columna o diagonal). Cada libro que descubre suma 1× y cada luna duplica el valor de los libros siguientes. Se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×35. 

**Identidad** — pluma · translate(-55%,40%) rotate(-15deg) · 164 / triangle / 290.

**Prueba dirigida** — Cruzar el borde y comprobar que una luna duplica únicamente los libros posteriores.

<a id="j25"></a>
### Faro de Tormentas · Mareas

**ID 25 · 5×4 · expedition.js · expeditionRound**

**Objetivo** — Navega entre olas y faros.

**Juego base** — Tablero de 5×4. Cada faro con un barco en su misma columna paga 1×.

**Entrada** — 3 o más brújulas en cualquier lugar. Compra a 40×.

**Bono y cierre** — Conduces un barco desde el borde izquierdo y en cada etapa se sortea una de las filas vecinas. Un ancla suma 1×, el faro 2× y la ola resta 1× (sin dejar el viaje en negativo). Se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×52. 

**Identidad** — marea · rotate(-20deg) translateY(35%) · 110 / triangle / 310.

**Prueba dirigida** — Comprobar que el barco no salta filas y que una ola no deja el acumulado en negativo.

<a id="j26"></a>
### Toro de Acero · La fundición

**ID 26 · 4×4 · expedition.js · expeditionRound**

**Objetivo** — Tres golpes de forja decididos por el azar.

**Juego base** — Cada pareja de martillo y yunque que se toca por un lado suma 1×.

**Entrada** — 3 o más lingotes en cualquier lugar. Compra a 40×.

**Bono y cierre** — Tres golpes de forja: el martillo cae solo y el azar decide si acierta el centro. Cada acierto suma 1× y tres aciertos dan 3× extra. Se multiplica por el multiplicador de bono.

**Factor sobre el extra** — ×13. Es un bono de pura suerte: corre solo y no depende de tu habilidad.

**Identidad** — forja · scaleY(.4) · 220 / sine / 245.

**Prueba dirigida** — Acertar tres golpes paga 6× y dos pagan 2× antes del factor.

<a id="j27"></a>
### Disco Rosa · Mezcla perfecta

**ID 27 · 4×4 · expedition.js · expeditionRound**

**Objetivo** — Cinco compases decididos por el azar.

**Juego base** — Tablero de 4×4. Cada fila con cuatro símbolos distintos paga 0,25×.

**Entrada** — 3 o más discos de vinilo en cualquier lugar. Compra a 55×.

**Bono y cierre** — Cinco compases: el anillo se ajusta solo y el azar decide si coincide. Cada acierto da 0,5× y acertar los cinco suma 3×.

**Factor sobre el extra** — ×24. Es un bono de pura suerte: corre solo y no depende de tu habilidad.

**Identidad** — vinilo · scale(.35) rotate(180deg) · 196 / triangle / 445.

**Prueba dirigida** — Cinco pulsaciones con error máximo del 14 % del ciclo desde el punto medio pagan 5,5× antes del factor.

<a id="j28"></a>
### Reino de Miel · Polinización

**ID 28 · 5×5 · expedition.js · expeditionRound**

**Objetivo** — Busca flores que aún tengan néctar.

**Juego base** — Tablero de 5×5. Cada abeja que toca dos o más flores por los lados paga 1×.

**Entrada** — 5 o más panales en cualquier lugar. Compra a 35×.

**Bono y cierre** — Hasta tres vuelos. Si no hay abejas aparece una en el centro. Elige una distinta en cada turno. Cada flor vecina ortogonal sin recoger añade 0,5×, se consume y no se vuelve a contar. Termina al agotar abejas o vuelos.

**Factor sobre el extra** — ×46. 

**Identidad** — polen · translateY(-30%) rotate(30deg) · 164 / triangle / 345.

**Prueba dirigida** — Elegir dos abejas junto a una misma flor y verificar un solo cobro.

<a id="j29"></a>
### Gata Faraona · Hold & Win

**ID 29 · 5×3 · modern.js · spin29**

**Objetivo** — Fija monedas y reúne el tesoro.

**Juego base** — Tablero de 5×3 con 10 líneas fijas que se pagan de izquierda a derecha con 3, 4 o 5 símbolos iguales seguidos. No hay comodines.

**Entrada** — 6 o más monedas 🪙 en cualquier lugar del tablero. Compra a 95×.

**Pago base por símbolo** — 3 / 4 / 5 piezas por línea antes de multiplicadores.

- Índice 4 → 2.5× / 7.5× / 30×
- Índice 3 → 1.5× / 3.75× / 12.5×
- Índice 2 → 1× / 2.5× / 7.5×
- Índice 1 → 0.75× / 2× / 5×
- Índice 0 → 0.5× / 1.25× / 3×

**Bono y cierre** — Las monedas iniciales se revelan sin gastar un intento. Cada hueco tiene un 8,8 % de probabilidad de recibir otra moneda por giro. Una moneda nueva restablece tres intentos. Al final se cobra la suma. Valores posibles de 1,25× a 250×, con Mini 25×, Minor 62,5× y Major 250×. Llenar las 15 posiciones suma 500×.

**Factor sobre el extra** — ×1.  Tope de la ronda completa de 5.000×.

**Identidad** — moneda · rotateY(115deg) · 123 / sine / 280.

**Prueba dirigida** — Comprobar que cada moneda nueva reinicia los intentos y que llenar el tablero paga el premio adicional una vez.

<a id="j30"></a>
### Panda Rojo · Bambú encantado

**ID 30 · 5×3 · modern.js · spin30**

**Objetivo** — Haz crecer el multiplicador de bambú.

**Juego base** — Tablero de 5×3 con 10 líneas fijas, de izquierda a derecha. El comodín aparece en los rodillos 2, 3 y 4, sustituye a todo menos a las pagodas y multiplica la línea en la que participa por su valor.

**Entrada** — 3 o más pagodas en cualquier lugar. Compra a 29×.

**Pago base por símbolo** — 3 / 4 / 5 piezas por línea antes de multiplicadores.

- Índice 4 → 1.4× / 4.375× / 17.5×
- Índice 3 → 0.875× / 2.1× / 7×
- Índice 2 → 0.525× / 1.4× / 3.5×
- Índice 1 → 0.35× / 0.875× / 2.1×
- Índice 0 → 0.175× / 0.525× / 1.4×

**Bono y cierre** — 8 giros gratis (12 con 4 pagodas y 16 con 5). Cada comodín que aparece suma +1 a un multiplicador que se mantiene hasta el final y multiplica todas las ganancias. 3 pagodas durante el bono suman 5 giros más.

**Factor sobre el extra** — ×1.  Hasta 60 giros del bono. Tope de la ronda completa de 5.000×.

**Identidad** — bambú · scaleY(.2) · 185 / sine / 372.

**Prueba dirigida** — Comprobar que cada WILD eleva el multiplicador y las pagodas conceden cinco giros extra.

<a id="j31"></a>
### Rey de Cristal · Bombas de hielo

**ID 31 · 6×5 · modern.js · spin31**

**Objetivo** — Combina bombas después de la cascada.

**Juego base** — Tablero de 6×5. 8 o más símbolos iguales en cualquier posición pagan. Desaparecen, caen símbolos nuevos y se repite hasta agotar los premios o completar 15 caídas.

**Entrada** — 4 o más rayos ⚡ en el giro inicial. Compra a 30×.

**Pago base por símbolo** — 8 / 10 / 12 o más piezas antes de multiplicadores.

- Índice 7 → 1.65× / 6.6× / 33×
- Índice 6 → 0.99× / 3.96× / 13.2×
- Índice 5 → 0.66× / 2.64× / 7.92×
- Índice 4 → 0.528× / 1.65× / 5.28×
- Índice 3 → 0.33× / 0.99× / 2.64×
- Índice 2 → 0.264× / 0.66× / 1.98×
- Índice 1 → 0.198× / 0.594× / 1.65×
- Índice 0 → 0.165× / 0.495× / 1.32×

**Bono y cierre** — 10 giros gratis (12 con 5 rayos, 15 con 6). Las bombas 💣 que quedan al terminar una cadena ganadora se suman a un multiplicador permanente que multiplica el giro actual y los siguientes. 3 rayos durante el bono suman 5 giros.

**Factor sobre el extra** — ×1.  Hasta 40 giros del bono. Tope de la ronda completa de 5.000×.

**Identidad** — cristal · rotate(-30deg) scale(1.25) · 138 / triangle / 270.

**Prueba dirigida** — Terminar una cadena con bombas y comprobar el multiplicador en el siguiente giro.

<a id="j32"></a>
### Pato Pescador · Pesca de monedas

**ID 32 · 5×3 · modern2.js · spin32**

**Objetivo** — Lanza la red cuando aparezca el pescador.

**Juego base** — Tablero de 5×3 con 10 líneas fijas, de izquierda a derecha, con 3, 4 o 5 símbolos iguales seguidos. El pescador 🧑‍🌾 es comodín y solo cae en el último rodillo. Los peces 🐟 no forman líneas: cada uno lleva un premio en dinero (de 3,45× a 345× la apuesta) que cobra el pescador.

**Entrada** — Con 3 botes 🛶 (en cualquier lugar) se ganan 10 giros gratis; 4 botes dan 15 y 5 botes dan 20. Compra a 45×.

**Pago base por símbolo** — 3 / 4 / 5 piezas por línea antes de multiplicadores.

- Índice 4 → 0.69× / 3.45× / 13.8×
- Índice 3 → 0.414× / 1.725× / 5.52×
- Índice 2 → 0.276× / 1.035× / 3.45×
- Índice 1 → 0.207× / 0.69× / 2.07×
- Índice 0 → 0.138× / 0.552× / 1.38×

**Bono y cierre** — En los giros gratis caen muchos más peces y el pescador aparece más seguido. Cada pescador recoge el valor de todos los peces a la vista. Cada 4 pescadores recogidos en el bono suben el multiplicador de los peces (×2, ×3 y finalmente ×10) y regalan +10 giros. Otros 3 botes en un giro gratis suman +5 giros. El nivel nuevo se aplica desde el giro siguiente.

**Factor sobre el extra** — ×1. También en el juego normal: si el pescador cae junto a peces, los recoge al instante. Hasta 80 giros del bono. Tope de la ronda completa de 5.000×.

**Identidad** — red · translate(-45%,35%) · 233 / triangle / 240.

**Prueba dirigida** — Al cuarto pescador verificar el aumento de nivel y diez giros nuevos. Sin pescador los peces no se cobran.

<a id="j33"></a>
### Megatemplo · Cascadas del templo

**ID 33 · 6×7 · modern2.js · spin33**

**Objetivo** — Conecta rodillos de altura variable.

**Juego base** — Tablero de 6 rodillos donde cada rodillo muestra entre 2 y 7 símbolos distintos en cada giro: hasta 117.649 formas de ganar. Pagan 3 o más rodillos seguidos desde el izquierdo con el mismo símbolo; el número de formas se multiplica por cada copia en cada rodillo. El 🧨 es comodín (rodillos 2 a 6).

**Entrada** — 4 máscaras 🗿 en cualquier lugar dan 8 giros gratis (+2 por cada máscara extra). Compra a 70×.

**Pago base por símbolo** — 3 / 4 / 5 / 6 columnas por vía antes de multiplicadores.

- Índice 5 → 0.007× / 0.028× / 0.112× / 0.336×
- Índice 4 → 0.00392× / 0.014× / 0.056× / 0.168×
- Índice 3 → 0.00252× / 0.0084× / 0.028× / 0.084×
- Índice 2 → 0.00168× / 0.0056× / 0.0196× / 0.0504×
- Índice 1 → 0.0014× / 0.0042× / 0.014× / 0.0364×
- Índice 0 → 0.00112× / 0.00336× / 0.0112× / 0.028×

**Bono y cierre** — Los símbolos que pagan desaparecen y caen otros (cascada). En los giros gratis cada cascada sube un multiplicador (×1, ×2, ×3…) que NO se reinicia entre giros y llega hasta ×20. Con 3 máscaras en un giro gratis ganas +4 giros. Límite de 14 caídas por giro.

**Factor sobre el extra** — ×1. En el juego normal las cascadas pagan sin multiplicador. Hasta 40 giros del bono. Tope de la ronda completa de 5.000×.

**Identidad** — templo · scale(.75) translateY(-35%) · 130 / sine / 455.

**Prueba dirigida** — Verificar alturas de dos a siete y que el multiplicador de cascada no supera ×20.

<a id="j34"></a>
### Luna Golosa · Frascos de luna

**ID 34 · 6×6 · modern2.js · spin34**

**Objetivo** — Vuelve a ganar sobre casillas marcadas.

**Juego base** — Tablero de 6×6. Pagan los racimos de 5 o más frutas iguales unidas por los lados (el 🌙 es comodín). Cada casilla que paga queda marcada; cuando una casilla marcada vuelve a pagar, su marca se duplica (×2, ×4, ×8… hasta ×128) y el racimo se multiplica por la suma de las marcas que toca.

**Entrada** — 3 estrellas 🌠 en el primer tablero dan 8 giros gratis (4 dan 10 y 5 dan 12). Compra a 45×.

**Pago base por símbolo** — 5 / 7 / 10 / 15 o más piezas por grupo antes de multiplicadores.

- Índice 5 → 1.04× / 3.25× / 9.1× / 32.5×
- Índice 4 → 0.65× / 1.95× / 5.2× / 15.6×
- Índice 3 → 0.455× / 1.3× / 3.25× / 10.4×
- Índice 2 → 0.325× / 0.91× / 2.21× / 6.5×
- Índice 1 → 0.26× / 0.65× / 1.69× / 5.2×
- Índice 0 → 0.195× / 0.52× / 1.3× / 3.9×

**Bono y cierre** — En los giros gratis las marcas NO se borran entre giros, así que los multiplicadores se acumulan en todo el bono. Más comodines caen en los giros gratis y 3 estrellas más dan +4 giros. Límite de 20 caídas por giro.

**Factor sobre el extra** — ×1. En el juego normal las marcas duran solo ese giro. Hasta 40 giros del bono. Tope de la ronda completa de 5.000×.

**Identidad** — luna · scale(.32) · 155 / triangle / 320.

**Prueba dirigida** — Ganar dos veces en una posición y comprobar que su marca se duplica y persiste.

<a id="j35"></a>
### Duelo al Amanecer · Tres bonos en uno

**ID 35 · 5×3 · modern3.js · spin35**

**Objetivo** — Elige qué duelo ensayar en práctica.

**Juego base** — Tablero de 5×3 con 10 líneas fijas, de izquierda a derecha, con 3, 4 o 5 símbolos iguales seguidos. El WILD es comodín y sustituye a todos menos al scatter, pero solo cae en los rodillos 2, 3 y 4.

**Entrada** — 3, 4 o 5 o más estrellas ⭐ en cualquier lugar. Cuántas caigan decide qué bono juegas: 3 = Cofres pegajosos, 4 = Carretes expandidos, 5 = Duelo al amanecer. Compra a 60×.

**Pago base por símbolo** — 3 / 4 / 5 piezas por línea antes de multiplicadores.

- Índice 5 → 3× / 15× / 60×
- Índice 4 → 2.1× / 9× / 30×
- Índice 3 → 1.35× / 5.4× / 15×
- Índice 2 → 0.9× / 3× / 9×
- Índice 1 → 0.6× / 2.1× / 6×
- Índice 0 → 0.45× / 1.5× / 4.5×

**Bono y cierre** — 3 estrellas · COFRES PEGAJOSOS: 8 giros donde cada comodín que cae se queda fijo hasta el final y sigue pagando. 4 estrellas · CARRETES EXPANDIDOS: 8 giros donde cada comodín llena todo su rodillo y le pone un multiplicador ×2, ×3 o ×5; si una línea usa varios, se multiplican entre sí. 5 estrellas · DUELO AL AMANECER: 6 giros en los que los comodines se acumulan y 3 giros de duelo final en los que cada comodín fijo lanza su propio multiplicador ×2, ×3 o ×5.

**Factor sobre el extra** — ×1. Al comprar el bono el número de estrellas se sortea: lo más común es 3, pero puede salir 4 o 5. En Probar bono puedes elegir una variante sin afectar el sorteo normal. Tope de la ronda completa de 5.000×.

**Identidad** — duelo · scaleX(.05) · 116 / triangle / 400.

**Prueba dirigida** — Probar los tres modos. En el tercero revisar seis giros de acumulación y tres de duelo final.

<a id="j36"></a>
### Rueda del Dragón · Rueda de la fortuna

**ID 36 · 5×3 · modern3.js · spin36**

**Objetivo** — Prueba la rueda, los cofres o los giros.

**Juego base** — Tablero de 5×3 con 10 líneas fijas, de izquierda a derecha, con 3, 4 o 5 símbolos iguales seguidos. El WILD es comodín y sustituye a todos menos a la rueda, pero solo cae en los rodillos 2, 3 y 4.

**Entrada** — Tres o más ruedas dan un giro de rueda por cada símbolo a partir del tercero, hasta ocho. Compra a 35×.

**Pago base por símbolo** — 3 / 4 / 5 piezas por línea antes de multiplicadores.

- Índice 5 → 3.1× / 15.5× / 62×
- Índice 4 → 2.17× / 9.3× / 31×
- Índice 3 → 1.395× / 5.58× / 15.5×
- Índice 2 → 0.93× / 3.1× / 9.3×
- Índice 1 → 0.62× / 2.17× / 6.2×
- Índice 0 → 0.465× / 1.55× / 4.65×

**Bono y cierre** — Cada giro de rueda cae en una casilla: multiplicadores ×10, ×20, ×40 y ×100 sobre tu apuesta, el premio mayor ×500, COFRES (abres 3 cofres y cobras lo que contienen) o GIROS (8 giros gratis donde todos los comodines valen ×2).

**Factor sobre el extra** — ×1. En los cofres tú eliges cuáles abrir; el resultado de la ronda ya está decidido, igual que en los casinos reales. En Probar bono puedes elegir una variante sin afectar el sorteo normal. Tope de la ronda completa de 5.000×.

**Identidad** — rueda · rotate(-65deg) scale(.6) · 207 / sine / 260.

**Prueba dirigida** — Comprobar los tres desenlaces. Las tres elecciones de cofre revelan los importes ya sorteados.

## Horizonte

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

<a id="j37"></a>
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

<a id="j38"></a>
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

<a id="j39"></a>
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

<a id="j40"></a>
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

<a id="j41"></a>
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

<a id="j42"></a>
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

<a id="j43"></a>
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

<a id="j44"></a>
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

<a id="j45"></a>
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

<a id="j46"></a>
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

<a id="j47"></a>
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

<a id="j48"></a>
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

<a id="j49"></a>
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

<a id="j50"></a>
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

<a id="j51"></a>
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

<a id="j52"></a>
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

<a id="j53"></a>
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

<a id="j54"></a>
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

<a id="j55"></a>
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

<a id="j56"></a>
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