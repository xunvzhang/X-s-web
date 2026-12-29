import {searchPages,renderEntry} from './search.mjs';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import {validate,validateMedia} from './validate.mjs';
import {renderGeneric} from './render.mjs';
import {losslessPng} from './media.mjs';
const read=p=>fs.readFileSync(p,'utf8');const json=p=>JSON.parse(read(p));
const d={mooFamilies:json('content/moo-families.json'),mooCopy:json('content/moo-copy.json'),site:json('content/site.json'),works:json('content/works.json'),events:json('content/events.json'),routes:json('config/routes.json')};
for(const w of d.works)if(w.url)d.routes[w.id]=w.url;
validate(d);validateMedia(d);
const publicWorks=d.works.filter(w=>w.status!=='draft');
for(const w of publicWorks)if(w.template==='generic')w.rendered={de:renderGeneric(w,'de'),en:renderGeneric(w,'en')};
const published={...d,mooFamilies:publicWorks.some(w=>w.id==='moo')?d.mooFamilies:{},mooCopy:publicWorks.some(w=>w.id==='moo')?d.mooCopy:{},works:publicWorks,events:d.events.filter(e=>e.status==='published'),routes:Object.fromEntries(Object.entries(d.routes).filter(([id])=>!d.works.some(w=>w.id===id&&w.status==='draft')))};
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Only use thumbnails matching the current source, even after an in-place replacement.
const cardImages=json('config/card-images.json');
function cardImage(tag,kind,file){
 const image=cardImages[file];
 if(!image || createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==image.sha256)return tag;
 const priority=kind==='alternate'?' fetchpriority="low"':'';
 const candidates=Object.entries(image.sizes).map(([width,url])=>url+' '+width+'w').join(', ');
 return tag.replace('src="'+file+'"', 'src="'+image.sizes[960]+'" srcset="'+candidates+'" sizes="(max-width: 650px) 70vw, clamp(250px, 28vw, 420px)" decoding="async"'+priority);
}
const card=w=>{
 const template=`src/templates/card-${w.id}.html`;
 let s=fs.existsSync(template)?read(template):`<article class="project"><button class="project-preview" data-index="${w.legacyIndex??100+w.order}"><span class="project-frame"><img class="cover" src="{{cover}}" alt="{{title}}" loading="lazy"><img class="alternate" src="{{hover}}" alt="" loading="lazy"></span><span class="project-meta"><span class="project-name">{{title}}</span><span class="project-category">{{category}}</span></span></button></article>`;
 s=s.replace(/aria-label="[^"]*"/,`aria-label="View ${esc(w.title)}"`);
 s=s.replace('class="project-preview"',`class="project-preview" data-work-id="${w.id}"`);
 for(const key of ['title','category','cover','hover'])s=s.replaceAll('{{'+key+'}}',esc(key==='category'?w.category.en:w[key]));
 s=s.replace('class="project-category"', 'class="project-category" data-project-category="'+w.id+'"');
 s=s.replace(/<img class="(cover|alternate)" src="([^"]+)"/g,cardImage);
 return s.replace('<button class="project-preview"', '<a class="project-preview"').replace('</button>','</a>');
};
let html=read('src/templates/index.html').replace('{{WORK_CARDS}}',publicWorks.filter(w=>w.status==='published').sort((a,b)=>a.order-b.order).map(card).join('\n'));
html=html.replace('{{ABOUT_PARAGRAPHS}}',d.site.about.en.map(p=>'<p>'+esc(p)+'</p>').join('\n'));
html=html.replace('{{CONTACT_SECTIONS}}',d.site.contact.sections.map((row,i)=>'<section><h2>'+esc(row.heading.en)+'</h2><p>'+(i===0?'<a href="mailto:'+esc(d.site.contact.email)+'">'+esc(d.site.contact.email)+'</a><br>':'')+esc(row.text.en)+'</p></section>').join('\n'));
for(const w of d.works){let section='';if(w.status!=='draft')section=w.template==='independent'?read(w.body.file).replaceAll('{{TITLE}}',esc(w.title.toUpperCase())).replace(/\{\{VIDEO:([^}]+)\}\}/g,(_,id)=>esc(w.video.find(v=>v.id===id).url)).replace(/\{\{PHOTO:(\d+):(file|credit)\}\}/g,(_,i,key)=>esc(w.photography[i][key])).replace(/\{\{BODY:(\d+)\}\}/g,(_,i)=>w.body.paragraphs[i].en).replace(/<p(?=\s|>)([^>]*)>([\s\S]*?)<\/p>/g,(()=>{let i=0;return (_,attrs,body)=>'<p'+attrs+' data-body-work="'+w.id+'" data-body-index="'+(i++)+'">'+body+'</p>';})()):renderGeneric(w);html=html.replace('{{PROJECT:'+w.id+'}}',section);if(section&&!read('src/templates/index.html').includes('{{PROJECT:'+w.id+'}}'))html=html.replace('</main>',section+'\n</main>');}
html=html.replace('<script src="script.js', '<script src="data.js?v=__DATA_VERSION__"></script>\n<script src="script.js');
for(const w of publicWorks){for(const css of w.module?.css||[])html=html.replace('</head>',`<link rel="stylesheet" href="${esc(css)}"></head>`);for(const js of w.module?.js||[])html=html.replace('</body>',`<script src="${esc(js)}?v=20261213poem"></script></body>`);}
html=html.replace('</body>','<script src="content-runtime.js?v=projectlabels1"></script>\n<script type="module" src="events.mjs"></script>\n</body>');
if(/\{\{/.test(html))throw Error('Unresolved template token');
const projectModules={'moo.js':'moo','jerusalem.js':'ein-traum','nachtorchidee.js':'nachtorchidee'};
for(const [file,id] of Object.entries(projectModules))if(!publicWorks.some(w=>w.id===id))html=html.replace(new RegExp('<script src="'+file+'[^"]*">[\\s\\S]*?<\/script>','g'),'');
const staging='_site-next';fs.rmSync(staging,{recursive:true,force:true});fs.mkdirSync(staging);
for(const file of ['style.css','jerusalem.css','nachtorchidee.css','CNAME','.nojekyll'])fs.copyFileSync(file,path.join(staging,file));
for(const file of fs.readdirSync('src/runtime').filter(f=>!projectModules[f]||publicWorks.some(w=>w.id===projectModules[f])))fs.copyFileSync('src/runtime/'+file,path.join(staging,file));
for(const w of publicWorks)for(const file of [...(w.module?.css||[]),...(w.module?.js||[])]){fs.mkdirSync(path.dirname(staging+'/'+file),{recursive:true});fs.copyFileSync(file,staging+'/'+file);}
published.search=searchPages(published,'https://'+read('CNAME').trim());
fs.writeFileSync(staging+'/data.js','window.PORTFOLIO_DATA='+JSON.stringify(published).replaceAll('<','\\u003c')+';');
html=html.replace('__DATA_VERSION__',createHash('sha256').update(fs.readFileSync(staging+'/data.js')).digest('hex').slice(0,12));
const entry=(id,lang)=>renderEntry(html,published,id,lang,esc);
fs.writeFileSync(staging+'/index.html',entry('work','de'));
const sitemapPaths=new Set(['']);
for(const [id,route] of Object.entries(published.routes)){
 for(const slug of new Set(Object.values(route))){
  fs.mkdirSync(staging+'/'+slug,{recursive:true});
  fs.writeFileSync(staging+'/'+slug+'/index.html',entry(id,slug===route.de?'de':'en'));
  if(id!=='work')sitemapPaths.add(slug);
 }
}
fs.writeFileSync(staging+'/robots.txt','User-agent: *\nAllow: /\nSitemap: https://xinyunzhang.de/sitemap.xml\n');
fs.writeFileSync(staging+'/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+[...sitemapPaths].map(slug=>'<url><loc>https://xinyunzhang.de/'+(slug?slug+'/':'')+'</loc></url>').join('')+'</urlset>');
// Preserve only the previously public asset inventory plus explicitly registered published media.
const originals=new Set(json('config/public-assets.json'));const assets=new Set(originals);
const referenceText=[html,JSON.stringify(published),...fs.readdirSync('src/runtime').map(f=>read('src/runtime/'+f)),...publicWorks.flatMap(w=>[...(w.module?.css||[]),...(w.module?.js||[])].map(read))].join('\n');
for(const match of referenceText.matchAll(/assets\/[A-Za-z0-9_./% ()-]+\.(?:png|jpe?g|webp|svg|gif|mov|mp4|mp3|ogg|woff2?|ttf|otf)/g))assets.add(match[0]);
const mediaReport=[];
for(const w of publicWorks)for(const p of [w.cover,w.hover,...(w.media||[])])if(p)assets.add(p);
for(const p of assets){if(!fs.existsSync(p))throw Error('Missing public asset: '+p);fs.mkdirSync(path.dirname(staging+'/'+p),{recursive:true});const input=fs.readFileSync(p),output=!originals.has(p)&&p.toLowerCase().endsWith('.png')?losslessPng(input):input;fs.writeFileSync(staging+'/'+p,output);mediaReport.push({path:p,sourceBytes:input.length,outputBytes:output.length,policy:originals.has(p)?'original-preserved':'lossless-only'});}
fs.mkdirSync('reports',{recursive:true});fs.writeFileSync('reports/build-media.json',JSON.stringify(mediaReport,null,2)+'\n');
fs.rmSync('_site',{recursive:true,force:true});fs.renameSync(staging,'_site');
console.log(`Built ${publicWorks.length} works, ${published.events.length} events; source assets copied byte-for-byte.`);
