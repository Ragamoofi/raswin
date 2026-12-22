# Cómo poner tus sonidos

Edita `snd.js` (arriba del archivo) y apunta cada evento a un archivo de audio:

```js
SND.events.spin    = 'audio/giro.mp3'      // al girar
SND.events.land    = 'audio/caer.mp3'      // al aterrizar cada columna/símbolo
SND.events.win     = 'audio/premio.mp3'    // premio normal
SND.events.bonus   = 'audio/bono.mp3'      // al activar un bono
SND.events.coin    = 'audio/moneda.mp3'    // lluvia de monedas
SND.events.fanfare1 = 'audio/gran.mp3'     // GRAN PREMIO  (fanfare2 = MEGA, 3 = ÉPICO, 4 = LEGENDARIO)
SND.music[3]       = 'audio/dulce.mp3'     // música de fondo del juego 3 (id de SYMBOLS.md), en bucle
```

- Cualquier evento sin archivo sigue usando el sonido sintetizado de hoy.
- Después de editar corre `node build.cjs`.
- Los botones de silencio del casino también silencian estos archivos.
