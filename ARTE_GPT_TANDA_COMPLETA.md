# Tanda completa de arte para ChatGPT

Todo lo que falta en Rayo, en un solo pedido. Salió de revisar en pantalla:
- las 62 portadas del lobby;
- las 53 máquinas, con su tablero, su fondo y sus bonos;
- las 4 mesas;
- Crazy Time y los juegos rápidos.

**Orden de prioridad:** de la parte 1 a la 6. Si se acaba la cuota, lo primero es lo que más se nota.

## Reglas para todas las imágenes

- **Estilo:** ilustración de tragamonedas moderna, brillante, con volumen y borde de luz, al nivel de Pragmatic Play o Hacksaw.
- **Sin texto ni números dentro**, salvo la palabra **WILD** donde se pida.
- **Fondo transparente** en todo, salvo en los fondos de mesa, que llevan imagen completa.
- **Nombres de archivo:** exactos, como en cada tabla. El número después del guion bajo es el orden del símbolo en la máquina y cada número tiene su valor en el juego.
- **Coherencia:** dentro de una misma máquina, mismo estilo y misma luz en todo.

---

## 1. Comodines y monedas que hoy se ven mal (prioridad máxima)

Carpeta `arte/simbolos/`, PNG de 256×256 con fondo transparente.

| Archivo | Máquina | Qué dibujar | Por qué |
|---|---|---|---|
| `0_wild.png` | Rey Solar | Sol dorado con cara de león y rayos de fuego, cinta dorada con **WILD** | Hoy es un león normal con una cinta encima |
| `11_wild.png` | Cerezas de Fuego | Par de cerezas envueltas en llamas, cinta roja con **WILD** | Hoy es una cereza normal con cinta |
| `17_wild.png` | Furia del Fiordo | Cabeza de lobo vikingo aullando, con casco y runas brillantes, cinta azul hielo con **WILD** | Hoy es un lobo normal con cinta |
| `29_5.png` | Gata Faraona | Moneda de oro egipcia grande con el ojo de Horus grabado, brillo dorado; el centro despejado, porque encima va el valor | Hoy el Hold & Win muestra el dibujo de **SCATTER** como moneda |

---

## 2. Símbolos que se repiten entre máquinas

Carpeta `arte/simbolos/`, PNG de 256×256 con fondo transparente. Sobre las otras máquinas de cada grupo no hay que hacer nada.

### Rey de Cristal (id 31). Se repite con Lobo Boreal
Tiene el mismo set: pino, huella, montaña, copo, luna, águila, lobo y cristal. Cambiar a **palacio de hielo**:

| Archivo | Símbolo |
|---|---|
| `31_0.png` | Corona de hielo |
| `31_1.png` | Cetro de cristal |
| `31_2.png` | Trono de hielo |
| `31_3.png` | Copo de nieve tallado en zafiro |
| `31_4.png` | Espejo mágico con marco de escarcha |
| `31_5.png` | Búho blanco |
| `31_6.png` | Reina de las nieves (busto) |
| `31_7.png` | Gema celeste |

### Gata Faraona (id 29). Se repite con Oro de Anubis
Tiene pirámide, anj, escarabajo, faraón y Anubis, igual que Oro de Anubis. Cambiar a **gatos sagrados de Bastet**:

| Archivo | Símbolo |
|---|---|
| `29_0.png` | Estatua de gata Bastet negra con collar de oro |
| `29_1.png` | Ovillo de lino dorado |
| `29_2.png` | Collar ancho de turquesa y oro |
| `29_3.png` | Sistro (instrumento sagrado) |
| `29_4.png` | Gata egipcia viva con aretes de oro |

### Rueda del Dragón (id 36). Se repite con Panda Rojo y Dragón Imperial
Abanico, farol, bambú y sobre rojo están en las tres. Cambiar a **Año Nuevo lunar**:

| Archivo | Símbolo |
|---|---|
| `36_0.png` | Tambor rojo de festival |
| `36_1.png` | Petardos encendidos |
| `36_2.png` | Gato de la suerte dorado (maneki-neko) |
| `36_3.png` | Mandarinas con hojas |
| `36_4.png` | Lingote de oro con cinta roja |
| `36_5.png` | Cabeza de león de danza |

### Siete Neón (id 8). Se repite con Cerezas de Fuego y Luna Golosa
Las tres tienen cereza, limón, uvas y campana. Cambiar a **casino retro de neón** (el siete se queda):

| Archivo | Símbolo |
|---|---|
| `8_1.png` | Diamante de neón azul |
| `8_2.png` | Barra triple de neón (tres barras doradas apiladas, sin letras) |
| `8_3.png` | Herradura de neón dorada |
| `8_4.png` | Trébol de neón verde |
| `8_5.png` | Corona de neón morada |

### Duelo al Amanecer (id 35). Se repite con Fiebre del Oeste
Las dos tienen cactus, caballo y saco de oro. Cambiar a **forajidos**:

| Archivo | Símbolo |
|---|---|
| `35_0.png` | Cartel de "Se busca" (sin letras legibles, solo la silueta del cartel) |
| `35_1.png` | Bota con espuela |
| `35_2.png` | Diligencia |
| `35_3.png` | Par de revólveres cruzados |
| `35_4.png` | Forajida con pañuelo rojo (busto) |
| `35_5.png` | Caja fuerte abierta con oro |

### Fénix de Obsidiana (id 20). Se repite con Rey Solar
Las dos usan diamante y gemas verde, roja y morada. Cambiar a **volcán y fuego**:

| Archivo | Símbolo |
|---|---|
| `20_0.png` | Obsidiana negra con vetas de lava |
| `20_1.png` | Pluma de fénix en llamas |
| `20_2.png` | Rubí de lava |
| `20_3.png` | Amatista ardiendo |

### Faro de Tormentas (id 25). Se repite con Pirata del Caribe y Abismo de Perlas
Ancla, brújula y cofre están en las tres. Cambiar a **tormenta en el mar** (la brújula, que activa el bono, se queda):

| Archivo | Símbolo |
|---|---|
| `25_0.png` | Velero en la tormenta |
| `25_2.png` | Farol de barco encendido |
| `25_3.png` | Faro con haz de luz |
| `25_6.png` | Ola gigante |

---

## 3. Piezas de las escenas de bono que hoy están hechas con código

Carpeta `arte/escenas/`, PNG con fondo transparente.

| Archivo | Máquina | Qué dibujar | Tamaño | Qué reemplaza |
|---|---|---|---|---|
| `6_oro.png` | Selva Sagrada | Ídolo de oro maya brillando entre tierra | 256 | Hoy aparece una estrellita "✦" |
| `6_tierra.png` | Selva Sagrada | Hoyo de tierra excavada con raíces, vacío | 256 | Hoy es una casilla vacía |
| `10_tunel.png` | Fiebre del Oeste | Entrada de túnel de mina con vigas de madera y farol | 256 | Hoy se muestran **cactus** como túneles |
| `10_roca.png` | Fiebre del Oeste | Túnel derrumbado, bloqueado con rocas | 256 | Resultado "roca" |
| `10_oro.png` | Fiebre del Oeste | Vagoneta llena de pepitas de oro | 256 | Resultado "oro" |
| `18_esfera.png` | La Hora Dorada | Esfera de reloj de bronce steampunk, **sin aguja**. Zona dorada entre las 2 y las 3:30 del reloj, zonas turquesa a cada lado (de 1 a 2 y de 3:30 a 4:30) y el resto oscuro | 512 | Hoy es un círculo de colores hecho con código |
| `18_aguja.png` | La Hora Dorada | Aguja de reloj ornamentada, vertical, con el eje abajo al centro | 64×256 | Hoy es una línea blanca |
| `19_panel_rosa.png` / `19_panel_azul.png` / `19_panel_verde.png` / `19_panel_oro.png` | Pulso Arcade | Botón arcade de neón cuadrado, uno por color | 256 | Hoy son cuadros con texto |
| `19_corte.png` | Pulso Arcade | Botón arcade roto con chispas y un rayo cortado | 256 | Panel "CORTE" |
| `26_yunque.png` | Toro de Acero | Yunque con martillo encima y chispas | 512×320 | Hoy son dos símbolos pegados |
| `26_barra.png` | Toro de Acero | Barra de metal al rojo, horizontal, con el centro más brillante | 512×64 | Hoy es una barra de color plano |
| `27_vinilo.png` | Disco Rosa | Disco de vinilo visto desde arriba, etiqueta rosa neón | 512 | Hoy es un círculo hecho con código |
| `29_casilla.png` | Gata Faraona | Nicho de piedra egipcia vacío, iluminado tenue | 256 | Casillas vacías del Hold & Win |
| `2_cofre_abierto.png` | Pirata del Caribe | Cofre abierto rebosando oro | 256 | Cofre premiado |
| `2_cofre_calavera.png` | Pirata del Caribe | Cofre abierto con una calavera adentro | 256 | Cofre que termina la búsqueda |
| `16_burbuja.png` | Abismo de Perlas | Burbuja de aire brillante | 128 | Contador de aire |
| `16_perla.png` | Abismo de Perlas | Almeja abierta con perla grande | 256 | Premio de la inmersión |

---

## 4. Mesas (Blackjack, Ruleta, Dados, Cara o sello)

Hoy tienen un paño verde plano y cartas dibujadas con letras. Carpeta `arte/mesas/`.

| Archivo | Qué dibujar | Tamaño | Fondo |
|---|---|---|---|
| `blackjack_mesa.png` | Paño de blackjack verde profundo, vista cenital, borde de cuero, iluminación de casino | 1600×900 | Imagen completa |
| `carta_reverso.png` | Reverso de carta: dibujo dorado sobre morado oscuro con un rayo al centro | 250×350 | Transparente |
| `carta_frente.png` | Carta en blanco marfil con esquinas redondeadas y borde fino (el número y el palo los pone el juego) | 250×350 | Transparente |
| `carta_j.png` / `carta_q.png` / `carta_k.png` | Figuras ilustradas para la J, la Q y la K (sin letras), estilo naipe elegante | 250×350 | Transparente |
| `ruleta_mesa.png` | Paño de ruleta verde, vista cenital, iluminación cálida | 1600×900 | Imagen completa |
| `ruleta_aro.png` | Aro exterior de madera y oro de una ruleta, **sin números**, centro transparente | 800 | Transparente |
| `ruleta_centro.png` | Torreta central de la ruleta, cromada y dorada | 300 | Transparente |
| `dados_mesa.png` | Paño de craps rojo oscuro, vista cenital | 1600×900 | Imagen completa |
| `moneda_sello.png` | Reverso de la moneda dorada de "Cara o sello": un rayo en relieve con laureles, en el mismo estilo que la cara actual con estrella | 512 | Transparente |

---

## 5. Portadas del lobby

| Archivo | Qué dibujar | Tamaño |
|---|---|---|
| `arte/portadas/fenix.png` | Fénix de Obsidiana: un fénix negro y dorado que renace de lava, con alas abiertas. Hoy la portada es oscura y casi no se ve | 512 |

La portada de Crazy Time (`arte/rapidos/crazytime.png`) está en la parte 6.

---

## 6. Tanda anterior de Crazy Time (TERMINADA: no volver a hacerla)

ChatGPT ya la terminó. Aquí queda solo como registro. El detalle de cada una está en `ARTE_GPT_CRAZYTIME.md`, sección **SEGUNDA TANDA**.

- **Crazy Time** (`arte/crazytime/`):
  - `ruleta_marco`, `hub_fondo`;
  - `bandera_roja`, `bandera_verde`, `bandera_azul`;
  - `escenario_bono`, `pachinko_tablero`;
  - `cashhunt_1` a `cashhunt_8`.
- **Portadas de juegos rápidos** (`arte/rapidos/`):
  - `aviator`, `gallina`, `minas`, `plinko`, `crazytime`.

Para ver qué falta en cualquier momento: `node arte-check.cjs`.

---

## Prompt para pegar en ChatGPT

> Lee el archivo `ARTE_GPT_TANDA_COMPLETA.md` de la carpeta del proyecto Rayo y genera las imágenes de las partes 1 a 5, en ese orden. No hagas la parte 6, porque ya está terminada. Respeta exactamente el nombre, la carpeta, el tamaño y si el fondo es transparente o no, según cada tabla. Estilo: ilustración de tragamonedas moderna, brillante y con volumen, sin texto ni números (salvo la palabra WILD donde se pide). Dentro de una misma máquina, mantén el mismo estilo y la misma luz.

## Qué pasa cuando lleguen las imágenes

- **Partes 1 y 2 (símbolos y WILD):** entran solas al reconstruir (`node build.cjs`).
- **Partes 3, 4 y 5:** Claude las conecta a cada escena, mesa y portada, reconstruye y revisa todo en pantalla.
