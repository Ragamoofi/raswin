# RasWin — proyecto editable

La rama desarrollo contiene las fuentes y el arte. Ejecuta **node build.cjs** para generar RasWin.html e index.html en la raíz, o **node build.cjs --web** para generar el sitio estático en web/. La rama main sirve esa versión en GitHub Pages. El catálogo incluye 73 tragamonedas y una mesa de Texas Hold’em con cartera virtual.

Todo el dinero es ficticio. El saldo y el estado de juego se guardan en el navegador. Usa siempre el mismo archivo y perfil para conservar la partida. Abrir una copia desde otra ruta o desde localhost puede mostrar otro saldo.

## Auditoría de todas las tragamonedas

El [manual de las máquinas](AUDITORIA-MAQUINAS.md) incluye un índice por título, reglas, activación, controles, cálculos y pruebas dirigidas. Para otro asistente, consultar [catalogo-maquinas.json](catalogo-maquinas.json). Ambos se regeneran al compilar. Las fichas fuente son legacy-audit.json y horizon-audit.json.

## Probar

- Jugar en práctica permite giros aleatorios sin modificar la cartera.
- Probar bono activa una demostración con $1.000 simulados. Los resultados varían y una sola demostración puede no recorrer todos los minijuegos.
- Volver al saldo permite usar los CLP ficticios acumulados.

## Continuar el desarrollo

Abre la carpeta completa en el editor. Con Node.js, ejecuta desde esta carpeta después de editar los archivos fuente

    node build.cjs
    node verify.cjs

El primer comando sobrescribe ambos HTML de distribución. El segundo comprueba que coincidan, valida el código y prueba 25.000 tableros y 800.000 giros simulados. Las estimaciones de retorno varían entre ejecuciones. Prueba también la interfaz en navegador, especialmente los bonos interactivos y el regreso al catálogo.

## Archivos

- shell.html y page.js contienen la estructura, el catálogo, los controles y la cartera.
- slots.js, effects.js y expedition.js contienen las primeras 25 máquinas. modern.js, modern2.js y modern3.js contienen las ocho siguientes.
- features.js, info.js, paytable.js y balance.js gestionan símbolos, reglas, pagos y simulación. Revisa conjuntamente estos módulos al cambiar mecánicas.
- hud.js y hud.css construyen los controles. polish.js y polish.css ajustan el tablero, los cofres, los dados, la práctica y el premio neto.
- gold.jpg contiene los símbolos de las últimas ocho máquinas. prizes.jpg contiene ilustraciones para los bonos y otros juegos. build.cjs integra los recursos en el HTML.
- fx.js y snd.js contienen efectos y audio.

La copia Rayo-previo-20261219-141114.zip conserva los archivos anteriores a esta revisión. No hay historial Git para atribuir cambios individuales.

## Revisión de bonos

Se completó una demostración por máquina en navegador con turbo y saldo ficticio sin cambios. No cubre todas las variantes aleatorias. Los grupos siguientes indican lo observado en el recorrido.

| Máquinas | Prueba |
| --- | --- |
| Disco Rosa, Toro de Acero | Cinco pulsos y tres golpes |
| Abismo de Perlas, Furia del Fiordo, La Hora Dorada | Inmersión, duelo y aguja |
| Pulso Arcade | Error en la primera ronda en navegador. Ejecutar node memory-test.cjs para probar la secuencia completa y errores por ronda con entradas simuladas |
| Reina de Jade, Garras de Bengala, Magnetrón, Cuervo Astral | Poder, duplicación, campo y vuelo |
| Faro de Tormentas, Reino de Miel | Cuatro decisiones de ruta y tres abejas |
| Hechizo Violeta, Pirata del Caribe | Transmutación y dos cofres |
| Dragón Imperial, Oro de Anubis, Selva Sagrada, Lobo Boreal | Ruta, expansión, fila y columna, huellas |
| Siete Neón, Órbita Lunar, Fiebre del Oeste, Cerezas de Fuego | Rodillo, rotación, túneles y rueda |
| Rey Solar, Dulce Explosión, Fénix de Obsidiana | Giros y cascadas |
| Duelo al Amanecer, Rueda del Dragón, Pato Pescador, Megatemplo | Demostración automática hasta el resultado. La rueda no pasó por la variante de cofres |
| Luna Golosa, Gata Faraona, Panda Rojo, Rey de Cristal | Demostración automática hasta el resultado |

rhythm.js contiene las melodías, los controles táctiles y las animaciones de desplazamiento, forja y vinilo. El sonido se sintetiza localmente con Web Audio. La prueba de memoria usa entradas fijas y omite sonido, tiempos y renderizado.

## Horizonte

Ver [Auditoría de las 20 máquinas](AUDITORIA-HORIZONTE.md) para las reglas, referencias, limitaciones y pruebas por máquina. El archivo horizon-audit.json contiene las descripciones que se integran en el HTML al ejecutar node build.cjs.

## Juegos rápidos (ids 100–104)
`arcade.js` + `crazytime.js` + `arcade.css`: Aviator (100), Gallina (101), Minas (102), Plinko (103) y **Crazy Time** (104, ruleta en vivo de 54 casillas con Top Slot y bonos Coin Flip, Cash Hunt, Pachinko y Crazy Time). Arte provisorio (emoji/CSS). Tablas de multiplicadores de Crazy Time: `CF_T`, `CH_T`, `PA_T`, `CTW_T` en `crazytime.js`.

## Vida 2.0 (rama de trabajo)
Ver [primera entrega, QA y migración](VIDA-2-ROADMAP.md). Ejecuta `node life-test.cjs` para las pruebas nuevas. La economía de servidor es un prototipo **sin desplegar**; los encargos online todavía son solo de práctica. No publicar sin pruebas de navegador y persistencia.
