import fs from 'node:fs';
const html=fs.readFileSync('_site/index.html','utf8');const urls=[...new Set([...html.matchAll(/href="(https?:[^"\s]+)"/g)].map(m=>m[1].replaceAll('&amp;','&')))];
const results=[];for(const url of urls){try{const r=await fetch(url,{method:'GET',signal:AbortSignal.timeout(15000)});results.push({url,status:r.status,ok:r.ok});await r.body?.cancel();}catch(e){results.push({url,ok:false,error:e.message});}}
fs.writeFileSync('reports/external-links.json',JSON.stringify(results,null,2));console.log(results);if(results.some(r=>!r.ok))process.exitCode=1;
