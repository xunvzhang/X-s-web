import fs from 'node:fs';
const html=fs.readFileSync('_site/index.html','utf8');const events=JSON.parse(fs.readFileSync('content/events.json'));const works=JSON.parse(fs.readFileSync('content/works.json'));
const urls=[...new Set([...html.matchAll(/href="(https?:[^"\s]+)"/g)].map(m=>m[1].replaceAll('&amp;','&')).concat(events.filter(e=>e.status==='published').map(e=>e.officialUrl),works.filter(w=>w.status!=='draft').flatMap(w=>(w.video||[]).map(v=>v.url))).filter(u=>/^https?:/.test(u)))];
const results=[];for(const url of urls){try{const r=await fetch(url,{method:'GET',signal:AbortSignal.timeout(15000)});results.push({url,status:r.status,ok:r.ok,note:'HTTP availability does not prove video playback availability'});await r.body?.cancel();}catch(e){results.push({url,ok:false,error:e.message});}}
fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/external-links.json',JSON.stringify(results,null,2)+'\n');console.log(results);if(results.some(r=>!r.ok))process.exitCode=1;
