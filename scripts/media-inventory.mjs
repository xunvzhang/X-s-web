import fs from 'node:fs';import crypto from 'node:crypto';
const assets=JSON.parse(fs.readFileSync('config/public-assets.json'));
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(d+'/'+e.name):[d+'/'+e.name]);
const sources=[...walk('src'),...walk('content'),'style.css','jerusalem.css','nachtorchidee.css'].filter(p=>/\.(html|js|json|mjs|css)$/.test(p)).map(p=>[p,fs.readFileSync(p,'utf8')]);
const rows=assets.map(p=>({path:p,bytes:fs.statSync(p).size,sha256:crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex'),references:sources.filter(([s,t])=>t.includes(p)||t.includes(p.replace(/^assets\//,''))).map(([s])=>s)}));
fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/media-inventory.json',JSON.stringify(rows,null,2)+'\n');console.log(`${rows.length} assets inventoried; dynamic references require manual audit; no files deleted or recompressed.`);
