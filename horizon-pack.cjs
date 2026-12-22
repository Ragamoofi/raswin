const fs=require('fs')
const rows=require('./horizon-audit.json').map(o=>[o.name,o.bonus,o.theme,o.now])
module.exports='const horizons='+JSON.stringify(rows)+';\n'+['horizon-engine.js','horizon.js','horizon-view.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')
