// RasWin · textos de Dulce Explosión con bombas multiplicadoras (después de que todo el catálogo cargó)
{const t='Primero se liquida la cascada de entrada sin multiplicador. Después hay ocho giros gratis. Si en un giro del bono salen cinco o más chocolates, ganas 2 giros extra (3 con seis o más), hasta 20 giros en total. Al terminar las cascadas de cada giro pueden caer bombas multiplicadoras de ×2 a ×100: si el giro tuvo premio, sus valores se suman y multiplican lo ganado en ese giro. Máximo ocho tandas por giro.'
 if(typeof INFO!=='undefined'&&INFO[3])INFO[3].bonus=t
 if(games[3])games[3][5]=games[3][5].replace(/Primero se liquida[\s\S]*$/,t)
 RARE_GAMES.add(3)}

// Lobo Boreal: texto del bono con huellas de valor propio
if(typeof INFO!=='undefined'&&INFO[7])INFO[7].bonus='Las huellas se congelan y tienes 3 intentos. Cada huella nueva reinicia los intentos y cae con su propio multiplicador: casi siempre ×1, ×2 o ×3, a veces ×5 o ×10, y muy rara vez ×20, ×50 o ×100. Al final se suman todas las huellas, y si llenas las 20 casillas ganas 200× extra.'

// Balance de bonos (diciembre 2026): precio de compra ≈ pago promedio del bono / 0,94,
// medido con bonus-sim.cjs (5.000–8.000 bonos por máquina). Así comprar el bono tiene la misma
// ventaja de la casa que jugar normal, ni regalado ni abusivo.
Object.assign(BUY,{3:50,0:37,5:43,7:44,8:11,9:28,10:31,11:36,17:41,18:22,19:26,20:67,22:44,23:17,25:43,26:26,27:40,28:37,31:28,35:85})

// MAX WIN: la pantalla de gran premio se titula "MAX WIN" cuando se alcanzó el tope
if(typeof fxTier==='function'){const ft=fxTier;fxTier=function(r){return window.__maxWin?[0,'MAX WIN',4,'#ffd24a']:ft(r)}}
if(typeof finish==='function'){const f0=finish;finish=function(){const r=f0.apply(this,arguments);window.__maxWin=false;document.body.classList.remove('maxWin');return r}}
// Textos del cartel de inicio de bono (se muestran al empezar cada bono)
if(typeof INFO!=='undefined'){
 if(INFO[11])INFO[11].bonus='8 giros gratis. En cada giro cae una fila o una columna comodín al azar (a veces dos). A veces caen premios ×2 a ×50: si el giro paga, se multiplica por la suma de los premios que cayeron.'
 if(INFO[9])INFO[9].bonus='El anillo de 8 casillas se oculta. Elige a ciegas cuánto gira; si quedan tres lunas en línea con el centro, pagan 4× cada línea.'
 if(INFO[8])INFO[8].bonus='El tablero se oculta. Elige un rodillo para bajarlo un puesto o conserva la jugada, y luego se cobra.'
 if(INFO[10])INFO[10].bonus='Tres galerías. En cada una elige uno de tres túneles: oro duplica tu extra, roca lo pierde. Puedes cobrar cuando quieras.'
 if(INFO[7])INFO[7].bonus='Las huellas se congelan y tienes 3 intentos. Cada huella nueva reinicia los intentos y trae su multiplicador (arriba a la derecha de cada una). La suma total se ve a la derecha.'
}
