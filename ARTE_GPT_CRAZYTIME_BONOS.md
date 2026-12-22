# Pedido corto para ChatGPT: segmentos y tarjetas de bono de Crazy Time (RasWin)

Los 4 bonos de la ruleta (Coin Flip, Pachinko, Cash Hunt y Crazy Time) hoy son solo un color con un ícono.
Cada bono necesita **dos imágenes propias**: una para su segmento de la ruleta y otra para su tarjeta de apuesta.
Guardar todo en `arte/crazytime/` con el nombre exacto. Ya está conectado al juego: entra solo al reconstruir.

## Reglas
- Estilo de show de casino: brillante, con volumen y mucha luz, igual que el resto del arte de Crazy Time.
- **Sin texto, letras ni números.**
- PNG **sin transparencia**: el fondo lleno, porque el juego recorta la imagen a la forma que necesita.

## 1. Segmentos de la ruleta (4 imágenes, 128×640, vertical)

El segmento es una tajada muy delgada y larga. Arriba queda el borde exterior de la ruleta; abajo, el centro.
Lo importante tiene que ir en una **columna angosta al centro**: los costados se recortan.
Fondo del color del bono, con un degradado más claro hacia arriba.

| Archivo | Bono | Qué dibujar |
|---|---|---|
| `segmento_cf.png` | Coin Flip | Fondo verde esmeralda. Arriba, una moneda dorada girando de canto, con destellos. Debajo, chispas doradas que bajan hacia el centro. |
| `segmento_pa.png` | Pachinko | Fondo naranjo. Una torre de pachinko vertical con clavijas doradas en zigzag y una bola plateada cayendo. |
| `segmento_ch.png` | Cash Hunt | Fondo turquesa. Arriba, una diana roja con una flecha clavada. Debajo, una fila vertical de pequeños símbolos de premio brillantes. |
| `segmento_ct.png` | Crazy Time | Fondo rojo intenso. Arriba, un sombrero de copa morado con estrellas. Debajo, confeti y una espiral de luces. |

## 2. Tarjetas de apuesta (4 imágenes, 600×160, horizontal)

A la izquierda de la tarjeta va el texto del juego (nombre del bono), así que **el 40 % izquierdo debe ser oscuro y simple**.
El dibujo va en el 60 % derecho.

| Archivo | Bono | Qué dibujar |
|---|---|---|
| `tarjeta_cf.png` | Coin Flip | Dos monedas grandes, una roja y una azul, girando en el aire con destellos, sobre fondo verde oscuro. |
| `tarjeta_pa.png` | Pachinko | Un tablero de pachinko visto de frente, con clavijas doradas y bolas plateadas cayendo, sobre fondo naranjo oscuro. |
| `tarjeta_ch.png` | Cash Hunt | Una pared de símbolos de premio tapados y una diana roja apuntando, sobre fondo turquesa oscuro. |
| `tarjeta_ct.png` | Crazy Time | Una puerta de escenario mágica abierta, con luces, confeti y un sombrero de copa, sobre fondo rojo oscuro. |

## Prompt para pegar en ChatGPT

> Lee el archivo `ARTE_GPT_CRAZYTIME_BONOS.md` de la carpeta del proyecto y genera las 8 imágenes que pide: 4 segmentos de ruleta de 128×640 y 4 tarjetas de 600×160. Guárdalas en `arte/crazytime/` con el nombre exacto de cada tabla. Respeta las reglas: estilo de show de casino brillante, sin texto ni números, fondo lleno sin transparencia, lo importante del segmento en una columna angosta al centro y el 40 % izquierdo de cada tarjeta oscuro y simple.
