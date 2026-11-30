import fs from 'node:fs';
import path from 'node:path';
import {validate} from './validate.mjs';
const read=p=>fs.readFileSync(p,'utf8');const json=p=>JSON.parse(read(p));
const d={jerusalem:json('content/jerusalem.json'),site:json('content/site.json'),works:json('content/works.json'),events:json('content/events.json'),routes:json('config/routes.json')};
for(const w of d.works)if(w.url)d.routes[w.id]=w.url;
validate(d);
const publicWorks=d.works.filter(w=>w.status!=='draft');
const published={...d,works:publicWorks,events:d.events.filter(e=>e.status==='published'),routes:Object.fromEntries(Object.entries(d.routes).filter(([id])=>!d.works.some(w=>w.id===id&&w.status==='draft')))};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const card=w=>{
 const template=`src/templates/card-${w.id}.html`;
 let s=fs.existsSync(template)?read(template):`<article class="project"><button class="project-preview" data-index="${w.legacyIndex??100+w.order}"><span class="project-frame"><img class="cover" src="{{cover}}" alt="{{title}}" loading="lazy"><img class="alternate" src="{{hover}}" alt="" loading="lazy"></span><span class="project-meta"><span class="project-name">{{title}}</span><span class="project-category">{{category}}</span></span></button></article>`;
 s=s.replace(/aria-label="[^"]*"/,`aria-label="View ${esc(w.title)}"`);
 s=s.replace('class="project-preview"',`class="project-preview" data-work-id="${w.id}"`);
 for(const key of ['title','category','cover','hover'])s=s.replaceAll('{{'+key+'}}',esc(key==='category'?w.category.en:w[key]));
 return s;
};
let html=read('src/templates/index.html').replace('{{WORK_CARDS}}',publicWorks.filter(w=>w.status==='published').sort((a,b)=>a.order-b.order).map(card).join('\n'));
for(const w of d.works){let section='';if(w.status!=='draft')section=w.template==='independent'?read(w.body.file).replace(/\{\{BODY:(\d+)\}\}/g,(_,i)=>w.body.paragraphs[i].en):`<section id="${w.id}" class="post-page generic-project" hidden><h1>${esc(w.title)}</h1><img src="${esc(w.cover)}" alt="${esc(w.title)}" style="max-width:100%"><div class="post-copy">${w.description.en.split('\n\n').map(p=>'<p>'+esc(p)+'</p>').join('')}</div></section>`;html=html.replace('{{PROJECT:'+w.id+'}}',section);if(section&&!read('src/templates/index.html').includes('{{PROJECT:'+w.id+'}}'))html=html.replace('</main>',section+'\n</main>');}
html=html.replace('<script src="script.js', '<script src="data.js"></script>\n<script src="script.js');
html=html.replace('</body>','<script src="content-runtime.js"></script>\n<script type="module" src="events.mjs"></script>\n</body>');
if(/\{\{/.test(html))throw Error('Unresolved template token');
const staging='_site-next';fs.rmSync(staging,{recursive:true,force:true});fs.mkdirSync(staging);
for(const file of ['style.css','jerusalem.css','nachtorchidee.css','CNAME','.nojekyll'])fs.copyFileSync(file,path.join(staging,file));
for(const file of fs.readdirSync('src/runtime').filter(f=>f!=='language-legacy.js'))fs.copyFileSync('src/runtime/'+file,path.join(staging,file));
fs.writeFileSync(staging+'/data.js','window.PORTFOLIO_DATA='+JSON.stringify(published).replaceAll('<','\\u003c')+';');
fs.writeFileSync(staging+'/index.html',html);
for(const route of Object.values(published.routes))for(const slug of new Set(Object.values(route))){fs.mkdirSync(staging+'/'+slug,{recursive:true});fs.writeFileSync(staging+'/'+slug+'/index.html',html);}
// Preserve only the previously public asset inventory plus explicitly registered published media.
const assets=new Set(json('config/public-assets.json'));
for(const w of publicWorks)for(const p of [w.cover,w.hover,...(w.media||[])])if(p)assets.add(p);
for(const p of assets){if(!fs.existsSync(p))throw Error('Missing public asset: '+p);fs.mkdirSync(path.dirname(staging+'/'+p),{recursive:true});fs.copyFileSync(p,staging+'/'+p);}
fs.rmSync('_site',{recursive:true,force:true});fs.renameSync(staging,'_site');
console.log(`Built ${publicWorks.length} works, ${published.events.length} events; source assets copied byte-for-byte.`);
