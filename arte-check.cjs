// Muestra qué imágenes de la tanda completa (ARTE_GPT_TANDA_COMPLETA.md) ya están y cuáles faltan
const fs=require('fs')
const G={
 'arte/crazytime':['fondo','presentadora','ico_coinflip','ico_cashhunt','ico_pachinko','ico_crazytime','moneda_roja','moneda_azul','ficha_500','ficha_1000','ficha_5000','ficha_10000','ficha_50000','bola','ruleta_marco','hub_fondo','bandera_roja','bandera_verde','bandera_azul','escenario_bono','pachinko_tablero',...[1,2,3,4,5,6,7,8].map(n=>'cashhunt_'+n)],
 'arte/rapidos':['aviator','gallina','minas','plinko','crazytime'],
 'arte/simbolos':['0_wild','11_wild','17_wild','29_5',...[0,1,2,3,4,5,6,7].map(n=>'31_'+n),...[0,1,2,3,4].map(n=>'29_'+n),...[0,1,2,3,4,5].map(n=>'36_'+n),...[1,2,3,4,5].map(n=>'8_'+n),...[0,1,2,3,4,5].map(n=>'35_'+n),...[0,1,2,3].map(n=>'20_'+n),'25_0','25_2','25_3','25_6'],
 'arte/escenas':['6_oro','6_tierra','10_tunel','10_roca','10_oro','18_esfera','18_aguja','19_panel_rosa','19_panel_azul','19_panel_verde','19_panel_oro','19_corte','26_yunque','26_barra','27_vinilo','29_casilla','2_cofre_abierto','2_cofre_calavera','16_burbuja','16_perla'],
 'arte/mesas':['blackjack_mesa','carta_reverso','carta_frente','carta_j','carta_q','carta_k','ruleta_mesa','ruleta_aro','ruleta_centro','dados_mesa','moneda_sello'],
 'arte/portadas':['fenix']
}
let ok=0,all=0
for(const [d,L] of Object.entries(G)){console.log('\n'+d)
 for(const n of L){all++;const e=fs.existsSync(d+'/'+n+'.png');if(e)ok++;console.log((e?'  listo  ':'  FALTA  ')+n+'.png')}}
console.log('\n'+ok+' de '+all+' listos')
