// RasWin · Símbolos de Horizonte propios.
// (Las hojas de símbolos ya vienen limpias: cada dibujo está entero dentro de su casilla, ver hojas-limpias/ y hojas-originales/.)

// Horizonte: el tablero dibuja con hSymbol(k,v). Si la máquina tiene sus símbolos propios (arte/simbolos/<id>_<v>.png
// y <id>_wild.png), se usan esas imágenes en vez de la hoja compartida.
if(typeof hSymbol==='function'){const h0=hSymbol;hSymbol=function(k,v){
 const id=37+k,p=v===6?(typeof WB_ART!=='undefined'&&WB_ART[id]):(v>=0&&v<=5&&ART.symbols[id]?.[v])
 if(p&&/^(data:|arte\/)/.test(String(p)))return '<img class=artSym src="'+p+'" alt="'+(v===6?'WILD':'')+'">'
 return h0.apply(this,arguments)}}
