// RasWin · bonos: números multiplicadores como imágenes sueltas y contador de giros restantes a la derecha.
const MUL_COL=[['#ffffff','#9fe8ff','#2a8fd0'],['#f4ffe0','#8dff6a','#1a9a30'],['#fff7c4','#ffd23c','#e07a00'],['#ffe9d0','#ff8a3c','#d01a1a'],['#ffe6ff','#f06cff','#8a14c8']]
const mulCache={}
function mulTier(v){return v>=50?4:v>=20?3:v>=10?2:v>=5?1:0}
function mulArt(v){
 if(mulCache[v])return mulCache[v]
 const t=mulTier(v),c=MUL_COL[t],txt='×'+v,w=Math.round(46+txt.length*40),f=t>=3?'Impact,Arial Black,sans-serif':t===2?'Georgia,serif':'Arial Black,Impact,sans-serif'
 const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="84" viewBox="0 0 '+w+' 84"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c[0]+'"/><stop offset=".5" stop-color="'+c[1]+'"/><stop offset="1" stop-color="'+c[2]+'"/></linearGradient><filter id="s" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="4" stdDeviation="2.5" flood-color="#000" flood-opacity=".75"/><feDropShadow dx="0" dy="0" stdDeviation="5" flood-color="'+c[1]+'" flood-opacity=".9"/></filter></defs><text x="50%" y="62" text-anchor="middle" font-family="'+f+'" font-weight="900" font-size="'+(t>=3?66:60)+'" fill="url(#g)" stroke="#120826" stroke-width="7" paint-order="stroke" stroke-linejoin="round" filter="url(#s)">'+txt+'</text></svg>'
 return mulCache[v]='data:image/svg+xml;utf8,'+encodeURIComponent(svg)
}
function mulImg(v,cls=''){return '<img class="mulNum '+cls+'" alt="×'+v+'" src="'+mulArt(v)+'">'}
function spinHud(cur,total,flash){
 if(typeof document==='undefined')return
 const st=$('stage');if(!st)return
 let box=$('triesBox')
 if(box&&!box.classList.contains('spinMode'))return
 if(!box){box=document.createElement('div');box.id='triesBox';box.className='spinMode seen';box.innerHTML='<small>Giros</small><b></b><em></em>';st.append(box);triesLast=null;addEventListener('resize',triesPlace);box._t=setInterval(triesPlace,400)}
 total=total||box._total||0;box._total=total
 const left=Math.max(0,total-cur)
 box.querySelector('b').textContent=left
 box.querySelector('em').innerHTML='giro '+cur+(total?' de '+total:'')+(flash?'<i class=spinPlus>'+flash+'</i>':'')
 box.classList.toggle('last',left===1&&!!total)
 if(box._last!==left||flash){box.classList.remove('up','down');void box.offsetWidth;box.classList.add(flash?'up':'down')}
 box._last=left;triesPlace();rwBonusSet({'Giros restantes':String(left)},'Giro '+cur+(total?' de '+total:''))
}
{const m0=manualSpin;manualSpin=function(i){if(!window.H&&window.__spinTotal)spinHud(i,window.__spinTotal);return m0.apply(this,arguments)}}
{const r0=runSlot;runSlot=function(){window.__spinTotal=0;return r0.apply(this,arguments)}}
{const f0=fxBonusReset;fxBonusReset=function(){triesHide();return f0.apply(this,arguments)}}
// Blackjack: los botones Pedir / Plantarse quedaban con el atributo "hidden" y nunca se veían
{const l0=lock;lock=function(){const r=l0.apply(this,arguments);const a=document.getElementById('actions');if(a)a.hidden=a.style.display==='none';return r}}
