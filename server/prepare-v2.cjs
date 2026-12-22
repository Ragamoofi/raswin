// Prepare a standalone Firebase Functions source dir for a disposable emulator.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),out=path.join(root,'functions-v2');
fs.mkdirSync(path.join(out,'server'),{recursive:true});
for(const f of ['life-core.js','studio-core.js','business-core.js','catalogo.js','server/economy-core.cjs','server/transaction-adapter.cjs','server/firebase-v2.cjs'])fs.copyFileSync(path.join(root,f),path.join(out,f));
fs.writeFileSync(path.join(out,'package.json'),JSON.stringify({name:'raswin-v2-emulator',private:true,main:'server/firebase-v2.cjs',engines:{node:'22'},dependencies:{'firebase-admin':'^13.0.0','firebase-functions':'^6.0.0'}},null,2)+'\n');
console.log('Prepared functions-v2/ (not deployed).');
