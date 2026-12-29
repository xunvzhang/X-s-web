import fs from 'node:fs';
import path from 'node:path';
export function validate(d){
 const errors=[];const check=(ok,message)=>{if(!ok)errors.push(message)};
 const safe=p=>typeof p==='string'&&!p.startsWith('/')&&!p.split('/').includes('..')&&!/[?#\\]/.test(p);
 const pair=(v,label)=>check(v&&typeof v.de==='string'&&typeof v.en==='string',`${label}: requires de and en`);
 for(const [key,value] of Object.entries(d.site.projectLabels||{}))pair(value,'projectLabels.'+key);
 const seen=new Set();const ids=new Set(d.works.map(w=>w.id));
 for(const [kind,records] of [['work',d.works],['event',d.events]])for(const row of records){
  check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.id),`${kind}: invalid id`);check(!seen.has(kind+row.id),`${kind}: duplicate id ${row.id}`);seen.add(kind+row.id);
  check(['draft','published','archived'].includes(row.status),`${row.id}: invalid status`);
  for(const key of kind==='work'?['category','description']:['name','description','type'])pair(row[key],row.id+'.'+key);
  if(kind==='work'){
   check(typeof row.title==='string'&&row.title.trim().length>0,`${row.id}: title required`);
   check(Number.isInteger(row.year),`${row.id}: year must be integer`);check(Number.isFinite(row.order),`${row.id}: order required`);
   for(const key of ['cover','hover'])if(row[key])check(safe(row[key])&&fs.existsSync(row[key]),`${row.id}: missing/unsafe ${key}`);
   if(row.body?.file)check(safe(row.body.file)&&fs.existsSync(row.body.file),`${row.id}: missing body`);
  }else{
   for(const key of ['startDate','endDate'])if(row[key]){const value=row[key];check(/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value,`${row.id}: invalid ${key}`);}
   check(Boolean(row.startDate),`${row.id}: startDate required`);check(!row.endDate||row.endDate>=row.startDate,`${row.id}: end before start`);
   for(const key of ['time','endTime'])check(!row[key]||/^([01]\d|2[0-3]):[0-5]\d$/.test(row[key]),`${row.id}: invalid ${key}`);
   check(!(row.time&&row.endTime&&(row.endDate||row.startDate)===row.startDate&&row.endTime<row.time),`${row.id}: end time before start`);
   for(const id of row.works||[])check(ids.has(id),`${row.id}: unknown work ${id}`);
   check(!row.officialUrl||/^https?:\/\//.test(row.officialUrl),`${row.id}: invalid officialUrl`);
  }
 }
 const paths=new Map();for(const [id,route] of Object.entries(d.routes)){pair(route,id+'.route');for(const slug of Object.values(route)){check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug),`${id}: invalid route`);check(!paths.has(slug)||paths.get(slug)===id,`${id}: duplicate route ${slug}`);paths.set(slug,id);}}
 for(const w of d.works)check(Boolean(d.routes[w.id]),`${w.id}: missing route`);
 for(const lang of ['en','de'])check(Array.isArray(d.site.about[lang])&&d.site.about[lang].length>0&&d.site.about[lang].every(p=>typeof p==='string'),`about.${lang}: non-empty paragraph array required`);
 if(errors.length)throw new Error(errors.join('\n'));
}

export function validateMedia(d){
 const local=(file,module=false)=>{if(typeof file!=='string'||file.includes('..')||file.startsWith('/')||/[?#\\]/.test(file)||(!module&&!file.startsWith('assets/')))throw Error('Unsafe media path: '+file);if(!fs.existsSync(file))throw Error('Missing media: '+file);};
 for(const w of d.works){
  if(!['generic','independent'].includes(w.template))throw Error(w.id+': unsupported template');
  for(const file of w.media||[])local(file);
  for(const [source, sizes] of Object.entries(w.imageVariants || {})){
    if(!w.media?.includes(source))throw Error(w.id+': unknown image '+source);
    for(const [width, file] of Object.entries(sizes)){
      if(!/^[1-9]\d*$/.test(width))throw Error(w.id+': invalid image width');
      local(file);
    }
  }
  for(const file of [...(w.module?.css||[]),...(w.module?.js||[])]){if(!/^src\/projects\/[^?#]+\.(css|js)$/.test(file))throw Error('Project modules must be under src/projects: '+file);local(file,true);}
  for(const photo of w.photography||[])if(photo.file)local(photo.file);
  const videoIds=new Set();for(const video of w.video||[]){if(videoIds.has(video.id))throw Error(w.id+': duplicate video id');videoIds.add(video.id);if(!video.id||!video.url)throw Error(w.id+': video requires id and url');if(!/^https?:\/\//.test(video.url))local(video.url);}
  for(const paragraph of w.body?.paragraphs||[])if(typeof paragraph.de!=='string'||typeof paragraph.en!=='string')throw Error(w.id+': missing body translation');
  if(w.body?.format==='markdown'&&(!w.body.source||typeof w.body.source.de!=='string'||typeof w.body.source.en!=='string'))throw Error(w.id+': missing Markdown translation');
 }
 const pairs=(value,trail)=>{if(!value||typeof value!=='object')return;if('de' in value||'en' in value){if(typeof value.de!=='string'||typeof value.en!=='string'){if(!Array.isArray(value.de)||!Array.isArray(value.en))throw Error(trail+': missing bilingual value');}}else for(const [key,v] of Object.entries(value))pairs(v,trail+'.'+key);};
 pairs(d.site,'site');pairs(d.mooCopy,'mooCopy');
 for(const [id,value] of Object.entries(d.mooFamilies||{})){if(id==='trace')continue;if(!value.de||!value.en)throw Error('mooFamilies.'+id+': missing translation');for(const lang of ['de','en'])for(const field of ['name','tagline','intro','training','environment'])if(typeof value[lang][field]!=='string')throw Error('mooFamilies.'+id+'.'+lang+'.'+field+': missing text');}
}
