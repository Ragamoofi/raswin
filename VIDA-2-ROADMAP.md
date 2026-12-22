# RasWin · Vida 2.0, primera entrega (2026-12-22)

> Rama de trabajo, no publicada. Todo el dinero es ficticio. Sin depósitos, retiros ni compras reales.

## Qué cambia

- Lobby nuevo con accesos a Mi Vida, Tienda, Encargos y catálogo. Usa imágenes que ya existen en el repositorio. CSS adaptativo y foco visible.
- Seis encargos de planificación deterministas, sin apuesta ni penalización por fallar. El jugador arma una combinación dentro del presupuesto en puntos y calidad mínima. En modo local, cada encargo correcto otorga un pago fijado por el catálogo una sola vez. En modo online son práctica sin saldo, hasta disponer de un backend autoritativo.
- Objetivos de colección calculados con los modelos únicos y las categorías poseídas. Mantiene los 235 bienes y sus precios; no altera las tablas de pagos de los juegos de azar.
- Separación de caché local y caché por UID, protección de callbacks de cuentas antiguas, guardado serializado con indicador y botón de reintento. No se migra automáticamente la caché antigua compartida a una cuenta, ya que no se puede determinar su dueño. Los campos online existentes se cargan de Firebase.
- Las compras y los oficios no afectan las estadísticas de juego. Entrada/salida de Póker se reconocen; los históricos anteriores no se recalculan. Los datos de sesión siguen siendo locales.
- El valor de un bien se calcula a partir del catálogo, no de un precio enviado por el cliente. Se evita inyección de atributos al visitar perfiles y se aplica el límite de inventario ya indicado por las reglas de desarrollo.
- Se advierte si hay una partida pendiente o guardado online pendiente al abandonar la página. No se supone que el navegador sea capaz de garantizar un guardado al cerrarse.

## Seguridad: fase pendiente (importante)

La versión publicada y las reglas actuales siguen confiando en los valores del cliente. No se debe presentar el ranking como verificado. Esta rama **no** despliega reglas en Firebase ni pretende solucionar completamente las manipulaciones del saldo. Los premios de las máquinas y las rondas interrumpidas todavía requieren migración del motor al servidor.

`server/economy-core.cjs` es un prototipo puro y probado de la futura economía V2: saldo diario, encargos, compra/venta de bienes y cambio de vivienda. Valida el saldo, ignora precios y recompensas del cliente, conserva un identificador de instancia y devuelve resultados idempotentes. No tiene acceso a Firebase ni es una función desplegada.

Para conectar esta fase, configurar un backend de desarrollo aislado:

1. Crear esquema V2 privado: una cuenta por UID, libro mayor de operaciones, inventario con identificadores de instancia. Denegar escritura directa del cliente. Publicar una proyección de perfil que no incluya datos privados.
2. Adaptador autenticado: obtener UID únicamente de la autenticación, leer fecha confiable del servidor, ejecutar el motor dentro de una transacción. Nunca aceptar saldo, premios ni patrimonio calculados por el navegador. El ID de petición se usa para evitar dobles créditos; en producción separar y dimensionar histórico/idempotencia (el motor prototipo conserva todas las operaciones).
3. Migrar los datos existentes con copia de seguridad y revisión de anomalías. No reiniciar perfiles ni tratar el histórico como validado automáticamente.
4. Probar concurrencia, sesiones en dos dispositivos, caché offline, premios de juego, finalización de ronda y cierre de temporada en emulador. Ejecutar rondas del casino en servidor antes de desactivar las escrituras legacy. UI cliente únicamente anima un resultado ya confirmado.
5. Habilitar encargos online desde la nueva API, eliminar la escritura de saldo cliente y establecer trofeos congelados por temporada. Solo entonces publicar el ranking verificado.
6. Revisar el tamaño del inventario, rendimiento del muro, paginación de perfiles; no expone datos nuevos esta entrega.

## QA

`node life-test.cjs` prueba todas las combinaciones de los seis encargos (al menos una solución por proyecto), pagos únicos, colección, clasificación de operaciones, compra/venta a precio del catálogo, saldo insuficiente y reintento idempotente.

Con el repositorio completo: `node build.cjs --web` y servir `web/` en un servidor HTTP local. Verificar escritorio/móvil, todos los botones de navegación, modo local, repetir un encargo, comparar estadísticas antes y después de comprar, entrar en Google/invitado de prueba, salir/volver a entrar, errores de guardado, cambiar dispositivo, y modos de práctica de slots y mesas. No usar una cuenta real de jugador para ensayar la migración.

## Siguientes entregas

- QA visual y ajustes responsivos de lobby y salas.
- Balance simulado de fuentes y sumideros de CLP; conservar precios históricos hasta validar el efecto sobre las cuentas existentes.
- Wishlist, decoración funcional de propiedades, garaje, personalización y negocios gestionables; actividades sociales de habilidad independientes del azar.
- Auditoría por máquina y mesa: pagos, controles, reglas, errores, arte y accesibilidad.
- Backend seguro, rondas recuperables, temporadas consolidadas, salas compartidas y juego social.

No publicar en `main` hasta terminar QA de navegador y revisión de persistencia.
