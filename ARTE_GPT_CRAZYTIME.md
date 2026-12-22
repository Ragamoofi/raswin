# Arte para Crazy Time (instrucciones para GPT / quien haga las imágenes)

## Qué hay que hacer
Generar las imágenes de la lista de abajo y guardarlas **con el nombre exacto** en la carpeta `arte/crazytime/` (la que ya existe junto a `index.html`).
No hay que tocar código: el juego busca esos archivos solo. Si un archivo falta, se ve el dibujo provisorio; si existe, lo reemplaza.
Después de poner archivos: ejecutar `node build.cjs` (genera `index.html` y `Rayo.html`) y revisar con `node arte-check.cjs` qué falta.

## Reglas generales
- Formato **PNG**. Con **fondo transparente** salvo `fondo.png`.
- Estilo: casino de TV en vivo, neón, colores saturados, brillos dorados, dibujo pulido tipo ilustración 3D/cartoon. Mismo estilo en todas las piezas.
- Sin texto ni números dentro de las imágenes (los números los dibuja el juego).
- Todo es **dinero ficticio**: no usar logos ni marcas reales (ni "Evolution" ni "Crazy Time" oficial).

## Archivos (nombre → qué es → tamaño)
| Archivo | Qué es | Tamaño |
|---|---|---|
| `fondo.png` | Fondo del estudio: escenario de programa de TV con luces de neón, morado/rosado, zona central más oscura para que se lea la mesa. Sin fondo transparente. | 1920×1080 |
| `presentadora.png` | Presentador/a de estudio, cara y hombros, sonriendo, mirando al frente, recortado en círculo (se muestra en un círculo de 52 px). | 512×512 |
| `ico_coinflip.png` | Ícono de una moneda dorada girando, brillante. Se usa en la rueda y en la mesa. | 256×256 |
| `ico_cashhunt.png` | Ícono de diana con flecha / mira de cañón. | 256×256 |
| `ico_pachinko.png` | Ícono de bola roja de pachinko con brillo, sobre clavijas doradas. | 256×256 |
| `ico_crazytime.png` | Ícono de payaso/jester loco sonriente, colorido. | 256×256 |
| `moneda_roja.png` | Cara ROJA de la moneda del Coin Flip, vista de frente, borde dorado, sin texto. | 512×512 |
| `moneda_azul.png` | Cara AZUL de la misma moneda, mismo estilo. | 512×512 |
| `ficha_500.png`, `ficha_1000.png`, `ficha_5000.png`, `ficha_10000.png`, `ficha_50000.png` | Cinco fichas de casino vistas desde arriba, cada una de un color distinto, sin números. | 256×256 |
| `bola.png` | Bola del Pachinko: esfera roja/rosada brillante, vista de frente. | 128×128 |

## SEGUNDA TANDA (ya conectada al código; mismas reglas de estilo)
Guardar en `arte/crazytime/`, PNG con fondo transparente salvo donde diga lo contrario. Sin texto ni números dentro.

| Archivo | Qué es | Tamaño |
|---|---|---|
| `ruleta_marco.png` | Marco de la ruleta: aro dorado grueso con las luces/bombillas incrustadas, tipo ruleta de programa de TV. **El centro del círculo debe quedar 100 % transparente** (el aro ocupa solo el 10 % exterior del radio) porque encima va la rueda con sus números. Perfectamente centrado y simétrico. | 1000×1000 |
| `hub_fondo.png` | Botón circular central de la ruleta: disco oscuro morado con borde dorado y brillo, **sin nada en el centro** (ahí va el reloj). | 600×600 |
| `bandera_roja.png`, `bandera_verde.png`, `bandera_azul.png` | Bandera/banderín tipo "flapper" de Crazy Time, apuntando hacia abajo, con brillo, una de cada color. | 128×192 |
| `escenario_bono.png` | Fondo para las pantallas de los 4 bonos: escenario de feria/casino loco con luces y confeti, **zona central oscura y despejada**, colores más oscuros que el fondo del estudio. Sin transparencia. | 1920×1080 |
| `pachinko_tablero.png` | Fondo del tablero de Pachinko (madera/laca oscura con luces de neón en los bordes), **sin clavijas ni bolas ni casilleros** (eso lo dibuja el juego), con una franja inferior de ~120 px más lisa. Sin transparencia. | 760×560 |
| `cashhunt_1.png` … `cashhunt_8.png` | 8 símbolos distintos para el muro de Cash Hunt (cereza, limón, uva, sandía, estrella, campana, trébol, diamante), estilo tragamonedas brillante. | 128×128 c/u |

### Portadas del lobby (carpeta aparte: `arte/rapidos/`)
Una portada por juego, ilustración llamativa (el objeto principal grande al centro, sin texto), fondo transparente:
`aviator.png` (avión rojo despegando con estela), `gallina.png` (gallina cartoon cruzando una calle), `minas.png` (diamante grande con una bomba al lado), `plinko.png` (bola brillante cayendo entre clavijas), `crazytime.png` (ruleta de colores con payaso). 512×512.

## Sonidos (opcional, aún sin conectar)
Tic de ruleta, campana de cierre de apuestas, fanfarria de premio, giro de moneda, rebote de bola, voz/efecto "no va más". Formato MP3/OGG corto, en `audio/crazytime/`.
