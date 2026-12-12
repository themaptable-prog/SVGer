const fs=require('node:fs');const path=require('node:path');
const base=__dirname;
const read=p=>fs.readFileSync(path.join(base,p),'utf8');
let html=read('src/shell.html').replace('/*__CSS__*/',()=>read('src/style.css')).replace('/*__VENDOR__*/',()=>('/*! '+read('licenses/Paper.js-MIT.txt')+' */\n'+read('node_modules/paper/dist/paper-full.min.js')).replace(/<\/script/gi,'<\\/script')).replace('/*__GEOMETRY__*/',()=>read('src/geometry.js')).replace('/*__CATALOGUE__*/',()=>read('src/catalogue.js')).replace('/*__APP__*/',()=>read('src/app.js').replace('/*__LINKED_CODE__*/',()=>read('src/linked-code.js')).replace('/*__STANDARDS_UI__*/',()=>read('src/standards-ui.js')));
fs.mkdirSync(path.join(base,'dist'),{recursive:true});fs.writeFileSync(path.join(base,'dist/index.html'),html);fs.writeFileSync(path.join(base,'SVGer.html'),html);fs.writeFileSync(path.join(base,'index.html'),html);console.log('Built standalone SVGer: '+Buffer.byteLength(html)+' bytes');
