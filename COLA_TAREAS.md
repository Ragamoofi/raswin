# Cola de tareas (pedidas por el usuario)

## Hechas (2026-12-20)
1. **Multiplicadores rarísimos**: en 13 máquinas con multiplicadores en el bono (Rey Solar, Dulce Explosión, Fénix de Obsidiana, Toro de Acero, Gata Faraona, Rey de Cristal, Distorsión, Magma Vivo, Velo Lunar, Capitana Coral, Fosa Azul, Cosmocan y Cóndor Austral), el bono puede terminar ×100 (1 en 5.000), ×500 (1 en 25.000) o ×1000 (1 en 100.000). Lo normal paga ×0,950 para mantener el retorno. Código en `extras.js`.
2. **Máquina "paga en cualquier lugar" con bombas**: ya existía como Dulce Explosión (id 3). Se cambió su multiplicador ×2…×9 por bombas multiplicadoras de ×2 a ×100, con el mismo valor esperado (×2,74 por giro). Arte de la bomba pedido en `ARTE_GPT_SIMBOLOS_HORIZONTE.md`.
3. **Más giros por scatter extra**: +2 giros por cada scatter sobre el mínimo, en los bonos WILD (Rey Solar, Dragón Imperial, Lobo Boreal) y en 16 máquinas de Horizonte. Los pagos de esos bonos se escalan con el factor medido (0,956 a 0,974). Las máquinas Gold ya lo tenían.

## Pendiente
- **Online:** pegar la config de Firebase en online.js (FB_CONFIG) cuando el usuario cree el proyecto (ver FIREBASE.md), compilar y publicar.
- **Imágenes de la tienda:** integrar las 168 de arte/tienda/ cuando ChatGPT las entregue (ARTE_GPT_TIENDA.md); la build las detecta sola.
- Botón de desarrollador para agregar dinero (para más adelante).
