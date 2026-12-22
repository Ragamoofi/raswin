const fs=require('fs')
module.exports=web=>{
 const covers=Array.from({length:4},(_,i)=>['cover'+i,'portada'+i+'.jpg'])
 const files=Array.from({length:20},(_,k)=>[k+57,(k+57)+'.png']).concat(covers,Array.from({length:5},(_,i)=>['act'+i,'acto'+i+'.jpg']),[['bonus0','bono0.jpg'],['bonus1','bono1.jpg'],['land0','escena0.jpg'],['land1','escena1.jpg']])
 return ':root{'+files.map(([key,file])=>{
  const path='arte/vertice/'+file
  return '--v'+key+':url('+(web?path:'data:image/'+(file.endsWith('.jpg')?'jpeg':'png')+';base64,'+fs.readFileSync(path).toString('base64'))+')'
 }).join(';')+'}'
}
