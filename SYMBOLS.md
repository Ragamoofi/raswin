# Cómo poner tus imágenes

Todo el arte se enchufa desde `features.js` (bloque `ART`). No hay que tocar mecánicas.

```js
ART.covers[29]  = 'img/gata-faraona.jpg'            // portada de la tarjeta (cuadrada)
ART.scenes[29]  = 'img/gata-fondo.jpg'              // fondo de la mesa de juego
ART.symbols[29] = ['img/g29-0.png','img/g29-1.png'] // un archivo por símbolo, en el orden de abajo
```

- `id` es el número del juego (columna **id** de la tabla).
- Los símbolos van en PNG con fondo transparente, cuadrados (por ejemplo 256×256).
- Si un símbolo no tiene ruta, se usa el arte actual. Puedes reemplazar solo algunos.
- Después de editar `features.js` corre `node build.cjs` para regenerar `index.html`.
- Las rutas son relativas a la carpeta del proyecto (por ejemplo, una carpeta `img/`).

## Orden de símbolos (índice 0, 1, 2…)

| id | Juego | Símbolos en orden |
|---|---|---|
| 0 | Corona solar | 0 león, 1 corona, 2 diamante, **3 sol (activa bono)**, 4 cáliz, 5 gema verde, 6 gema roja, 7 gema morada |
| 1 | Alquimia | 0 orbe, **1 poción (activa bono)**, 2 vara, 3 luna, 4 rayo, 5 libro, 6 sombrero |
| 2 | Isla del botín | 0 calavera pirata (comodín), 1 ancla, 2 cofre/tesoro, 3 concha con perla, 4 barco, 5 brújula, **6 llave (activa bono)**, 7 pez |
| 3 | Lluvia de azúcar | 0 caramelo rojo, 1 paleta, 2 dona, 3 uvas, 4 fresa, 5 cupcake, 6 caramelo verde, **7 chocolate (activa bono)** |
| 4 | Ruta de jade | **0 dragón (activa bono; comodín en el bono)**, 1 farol, 2 lingote, 3 jade, 4 loto, 5 bambú, 6 yin-yang, 7 abanico |
| 5 | Templo expansivo | 0 Anubis, **1 pirámide (activa bono)**, 2 ojo, 3 anj, 4 escarabajo, 5 cobra, 6 faraón, 7 moneda |
| 6 | Ruinas ocultas | **0 tótem (el bloque 2×2 activa bono)**, 1 palmera, 2 tucán, 3 bananas, 4 loro, 5 orquídea, 6 tigre |
| 7 | Manada helada | 0 lobo (comodín), 1 copo de nieve, 2 luna, 3 pino, 4 cristal, **5 huella (activa bono)**, 6 águila, 7 montaña |
| 8 | Palanca neón | **0 siete (activa bono)**, 1 diamante, 2 limón, 3 campana, 4 cereza, 5 uvas |
| 9 | Anillos orbitales | 0 cohete, 1 planeta, 2 luna (paga en los rayos), 3 alien, 4 tierra, **5 estrella (activa bono)** |
| 10 | Mina del oeste | 0 sombrero, 1 cactus, **2 bolsa de oro (activa bono)**, 3 caballo, 4 diamante, 5 moneda |
| 11 | Fruta encendida | 0 cereza, 1 naranja, 2 limón, 3 uvas, 4 campana, **5 llama (activa bono, no paga)** |
| 16 | Inmersión | **0 pulpo (activa bono)**, 1 perla/concha, 2 tiburón, 3 cangrejo, 4 pez, 5 tortuga, 6 cofre, 7 tridente |
| 17 | Batalla nórdica | 0 casco, 1 hacha, 2 escudo, 3 barco vikingo, 4 cuervo, **5 runa (activa bono)**, 6 cuerno, 7 lobo |
| 18 | Reloj de precisión | 0 engranaje, **1 reloj (activa bono)**, 2 llave, 3 rubí, 4 cristal, 5 gafas, 6 sombrero de copa, 7 tren |
| 19 | Circuito eléctrico | 0 rayo, 1 audífonos, **2 mando (activa bono)**, 3 batería, 4 corazón, 5 chip, 6 robot, 7 estrella |
| 20 | Fénix de Obsidiana | 0 diamante, 1 gema verde, 2 gema roja, 3 gema morada, 4 orbe, 5 luna, 6 libro, 7 dragón; el sello solar (activa bono) y las brasas se dibujan por código |
| 21 | Cámara de jade | **0 cobra (poder del bono)**, 1 corona, 2 ojo, 3 huevo, 4 copa, 5 joya, 6 manzana, 7 colmillo |
| 22 | Caza en llamas | **2 garra (activa bono)**; el resto son símbolos de caza del tigre (0–7) |
| 23 | Taller magnético | **4 imán (activa bono)**, 2 batería; el resto son piezas de taller (0–7) |
| 24 | Vuelo nocturno | **0 cuervo (activa bono)**, 1 pluma, 3 libro, 5 luna; el resto son símbolos nocturnos (0–7) |
| 25 | A toda vela | **4 brújula (activa bono)**, 0 barco, 3 faro, 2 ancla, 6 ola; el resto son símbolos de mar (0–7) |
| 26 | Metal al rojo | **5 lingote (activa bono)**, 3 martillo, 2 yunque; el resto son piezas de forja (0–7) |
| 27 | Ritmo disco | **2 vinilo (activa bono)**; los 8 símbolos deben ser todos distintos en una fila para pagar |
| 28 | Jardín de miel | **3 panal (activa bono)**, 0 abeja, 2 y 4 flores; el resto son símbolos del jardín (0–7) |
| 29 | Gata Faraona | 0 pirámide, 1 anj, 2 escarabajo, 3 faraón, 4 Anubis, **5 moneda (Hold & Win)** |
| 30 | Panda Rojo | 0 bambú, 1 farol, 2 panda, 3 té, 4 sobre rojo, **5 comodín**, **6 scatter (activa bono)** |
| 31 | Rey de Cristal | 0 pino, 1 huella, 2 montaña, 3 copo, 4 luna, 5 águila, 6 lobo, 7 cristal, **8 bomba (con multiplicador)**, **9 rayo (scatter)** |
| 32 | Pato Pescador | 0 anzuelo, 1 botas, 2 caña, 3 caja de pesca, 4 pez de colores, **5 pez con premio (lleva su valor encima)**, **6 pescador (comodín que recoge peces)**, **7 bote (activa bono)** |
| 33 | Megatemplo | 0 piedra, 1 linterna, 2 pico, 3 moneda, 4 corona, 5 diamante, **6 dinamita (comodín)**, **7 máscara (activa bono)** |
| 34 | Luna Golosa | 0 fresa, 1 uva, 2 durazno, 3 cereza, 4 sandía, 5 kiwi, **6 luna (comodín)**, **7 estrella fugaz (activa bono)** |

En los juegos 22 al 28 no todos los símbolos tienen nombre fijo en el código, por eso aparecen como "el resto": mantén el mismo orden 0–7 de la hoja actual de `wild.jpg` y reemplázalos uno a uno.
| 35 | Duelo al Amanecer | 0 cactus, 1 caballo, 2 whisky, 3 revólver, 4 sheriff, 5 saco de oro, **6 comodín (rodillos 2-4)**, **7 estrella (activa bono)** |
| 36 | Rueda del Dragón | 0 abanico, 1 farol, 2 pez koi, 3 bambú, 4 sobre rojo, 5 dragón, **6 comodín (rodillos 2-4)**, **7 rueda (activa bono)** |
