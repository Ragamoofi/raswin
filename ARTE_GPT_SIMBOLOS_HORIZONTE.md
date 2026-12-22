# Pedido para ChatGPT: símbolos propios para las máquinas de Horizonte (RasWin)

## Problema
18 de las 20 máquinas de Horizonte comparten solo 4 juegos de símbolos. Por ejemplo, Arena Roja, Esfinge de Ámbar, Capitana Coral y Neón Ronin muestran exactamente los mismos.
Cada máquina de esta lista necesita **6 símbolos propios + 1 WILD propio**, según su tema.
Las que no aparecen aquí (Distorsión, Cumbre Yeti, Águila del Alba, Órbita Cero) se quedan con los que tienen.

## Reglas (iguales a las tandas anteriores)
- PNG de **512×512** con **fondo transparente**. El objeto centrado, ocupando cerca del 85 % del cuadro.
- Estilo de tragamonedas moderna: brillante, con volumen, contorno marcado y legible en tamaño chico.
- **Sin texto, letras ni números**, salvo la palabra **WILD** en los comodines.
- Los 6 símbolos de una máquina deben distinguirse **al instante** entre sí: formas y colores distintos.
- Ninguna máquina puede repetir objetos de otra. Todo es original: nada de personajes, logos ni marcas de juegos existentes.
- Orden de valor: el símbolo `_0` es el más valioso y el `_5` el más común.
- Guardar en `arte/simbolos/` con el nombre exacto.

## Lista (16 máquinas)

| Máquina (id) | Tema | `_0` a `_5` (de más a menos valioso) | `_wild` |
|---|---|---|---|
| Arena Roja (41) | Caravana en un desierto rojo | camello con alforjas, farol de aceite, alfombra enrollada, cantimplora de cuero, brújula de bronce, dátiles | tormenta de arena dorada en remolino con la palabra WILD |
| Magma Vivo (42) | Volcán y lava | corazón de magma, roca volcánica con grietas de lava, gema de obsidiana, piedra pómez humeante, cristal de azufre amarillo, chispa de fuego | erupción de lava con la palabra WILD |
| Velo Lunar (43) | Noche mágica y espejos | espejo de mano plateado, luna creciente con velo, polilla blanca luminosa, flor nocturna azul, vela con llama azul, gota de rocío plateada | luna llena tras un velo de seda con la palabra WILD |
| Esfinge de Ámbar (44) | Egipto en ámbar y miel | cabeza de esfinge de ámbar, ojo tallado en ámbar, escarabajo de ámbar, ánfora dorada, flor de loto, pluma de ibis | pirámide de ámbar brillante con la palabra WILD |
| Capitana Coral (45) | Piratas bajo el mar | sombrero de capitana con coral, catalejo, timón cubierto de corales, ancla con algas, botella con mapa, estrella de mar | concha gigante abierta con perla y la palabra WILD |
| Charca Esmeralda (46) | Ranas y charca de la selva | rana verde dorada, nenúfar con flor rosada, libélula turquesa, caracol de concha espiral, junco con gotas, renacuajo | gota de agua esmeralda con la palabra WILD |
| Piña Eléctrica (47) | Fiesta tropical con neón | piña con rayos eléctricos, mango brillante, coco partido, sandía en cubos, maracas de neón, papaya | piña con lentes de sol y descarga de neón con la palabra WILD |
| Fosa Azul (48) | Abismo marino profundo | pez linterna, calamar gigante, cofre de perlas, medusa luminosa, caracola azul, burbujas | ojo brillante del abismo con la palabra WILD |
| Dino Brote (49) | Dinosaurios bebé y huevos | dinosaurio bebé verde saliendo del huevo, huevo moteado, huella de dinosaurio, hoja de helecho, hueso fósil, ámbar con mosquito | volcán bebé con huevo dorado y la palabra WILD |
| Búho Polar (50) | Mensajería nocturna en la nieve | búho blanco con bufanda, carta sellada, linterna de nieve, cascabel plateado, copo de nieve, pluma blanca | aurora boreal en forma de sobre con la palabra WILD |
| Neón Ronin (51) | Samurái en una ciudad de neón | máscara de oni neón, katana de luz, linterna de papel neón, abanico de guerra, shuriken luminoso, flor de cerezo rosada | sello circular de neón con la palabra WILD |
| Fortaleza Espectral (52) | Castillo fantasma | casco de caballero fantasma, escudo con grieta brillante, llave antigua, candelabro con llama verde, campana de torre, murciélago | puerta de castillo con niebla verde y la palabra WILD |
| Michi Grafiti (53) | Gato urbano y grafiti | gato callejero con gorra, lata de aerosol, zapatilla con pintura, patineta, corona de grafiti, mancha de pintura | huella de gato pintada con la palabra WILD |
| Motor del Tiempo (54) | Máquina del tiempo steampunk | reloj de bolsillo, engranaje dorado, reloj de arena, llave de cuerda, tubo de vapor con manómetro, tornillo de bronce | portal de engranajes girando con la palabra WILD |
| Cosmocan (55) | Perro astronauta en el espacio | perro astronauta con casco, cohete, hueso espacial, satélite, planeta con anillos, estrella fugaz | galaxia en espiral con la palabra WILD |
| Cóndor Austral (56) | Cordillera de los Andes | cóndor con alas abiertas, cumbre nevada, poncho tejido, flauta de caña, flor de copihue, piedra con cuarzo | sol andino de oro con la palabra WILD |

Archivos por máquina: `<id>_0.png` … `<id>_5.png` y `<id>_wild.png`. Por ejemplo, `41_0.png` … `41_5.png` y `41_wild.png`.
Total: 16 × 7 = **112 imágenes**.

## Extra: bomba multiplicadora de Dulce Explosión
- `arte/escenas/3_bomba.png`: 512×512 con fondo transparente. Bomba redonda de caramelo con envoltura rosada y mecha encendida con chispas, brillante y dulce, **sin texto**. Encima del juego se escribe el número (×2 a ×100), así que el centro de la bomba debe quedar despejado.

## Prompt para pegar en ChatGPT
> Lee el archivo `ARTE_GPT_SIMBOLOS_HORIZONTE.md` de la carpeta del proyecto y genera todas las imágenes que pide: 6 símbolos y 1 WILD para cada una de las 16 máquinas de la tabla (112 en total), más la bomba de Dulce Explosión. Guarda cada una en la carpeta y con el nombre exactos que indica el archivo. Respeta las reglas: PNG de 512×512 con fondo transparente, estilo de tragamonedas brillante, sin texto (salvo la palabra WILD en los comodines), los 6 símbolos de cada máquina bien distintos entre sí y nada repetido entre máquinas.
