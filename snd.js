// Ganchos de sonido: pon aquí tus archivos de audio (mp3/ogg/wav). Si un evento no tiene archivo, suena la síntesis actual.
// Rutas relativas a la carpeta del proyecto, por ejemplo 'audio/giro.mp3'. Ver SONIDOS.md.
const SND={
 events:{spin:'',land:'',win:'',bonus:'',choice:'',coin:'',fanfare1:'',fanfare2:'',fanfare3:'',fanfare4:''},
 music:{},            // música de fondo por juego: SND.music[3]='audio/dulce.mp3'
 volume:.7,musicVolume:.35
}
const sndCache={};let sndMusicEl=null
function sndPlay(name){
 const f=SND.events[name];if(!f||state.mute)return false
 try{const a=(sndCache[f]??=new Audio(f));const c=a.paused?a:a.cloneNode();c.volume=SND.volume;c.currentTime=0;c.play().catch(()=>{});return true}catch{return false}
}
{const c=cue;cue=function(event,idx){if(sndPlay(event))return;return c(event,idx)}}
{const c=fxClink;fxClink=function(i){if(sndPlay('coin'))return;return c(i)}}
{const c=fxFanfare;fxFanfare=function(level){if(sndPlay('fanfare'+Math.min(4,Math.max(1,level|0))))return;return c(level)}}
{const on=musicOn,off=stopMusic
 musicOn=function(){const f=SND.music[g];if(f&&!state.mute){off();if(!sndMusicEl||sndMusicEl.dataset.f!==f){sndMusicEl?.pause();sndMusicEl=new Audio(f);sndMusicEl.dataset.f=f;sndMusicEl.loop=true}sndMusicEl.volume=SND.musicVolume;sndMusicEl.play().catch(()=>{});return}return on()}
 stopMusic=function(){sndMusicEl?.pause();return off()}}
