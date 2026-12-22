const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
const source=['slots','effects','expedition','modern','modern2','modern3','features','info','balance','paytable','rhythm','legacy','luck','wilds','scatter'].map(f=>read(f+'.js')).join('\n')
const names=read('shell.html').match(/const names='([^']+)'/)[1].split('|')
module.exports={source,names,legacyCatalog:require('./legacy-audit.json')}
