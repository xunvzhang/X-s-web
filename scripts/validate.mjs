import fs from 'node:fs';
import path from 'node:path';
export function validate(d){
 const errors=[];const check=(ok,message)=>{if(!ok)errors.push(message)};
 const safe=p=>typeof p==='string'&&!p.startsWith('/')&&!p.split('/').includes('..')&&!/[?#\\]/.test(p);
 const pair=(v,label)=>check(v&&typeof v.de==='string'&&typeof v.en==='string',`${label}: requires de and en`);
 const seen=new Set();const ids=new Set(d.works.map(w=>w.id));
 for(const [kind,records] of [['work',d.works],['event',d.events]])for(const row of records){
  check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(row.id),`${kind}: invalid id`);check(!seen.has(kind+row.id),`${kind}: duplicate id ${row.id}`);seen.add(kind+row.id);
  check(['draft','published','archived'].includes(row.status),`${row.id}: invalid status`);
  for(const key of kind==='work'?['category','description']:['name','description'])pair(row[key],row.id+'.'+key);
  if(kind==='work'){
   check(Number.isInteger(row.year),`${row.id}: year must be integer`);check(Number.isFinite(row.order),`${row.id}: order required`);
   for(const key of ['cover','hover'])if(row[key])check(safe(row[key])&&fs.existsSync(row[key]),`${row.id}: missing/unsafe ${key}`);
   if(row.body?.file)check(safe(row.body.file)&&fs.existsSync(row.body.file),`${row.id}: missing body`);
  }else{
   for(const key of ['startDate','endDate'])if(row[key]){const value=row[key];check(/^\d{4}-\d{2}-\d{2}$/.test(value)&&!Number.isNaN(Date.parse(value))&&new Date(value).toISOString().slice(0,10)===value,`${row.id}: invalid ${key}`);}
   check(Boolean(row.startDate),`${row.id}: startDate required`);check(!row.endDate||row.endDate>=row.startDate,`${row.id}: end before start`);
   for(const key of ['time','endTime'])check(!row[key]||/^([01]\d|2[0-3]):[0-5]\d$/.test(row[key]),`${row.id}: invalid ${key}`);
   for(const id of row.works||[])check(ids.has(id),`${row.id}: unknown work ${id}`);
   check(!row.officialUrl||/^https?:\/\//.test(row.officialUrl),`${row.id}: invalid officialUrl`);
  }
 }
 const paths=new Map();for(const [id,route] of Object.entries(d.routes)){pair(route,id+'.route');for(const slug of Object.values(route)){check(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug),`${id}: invalid route`);check(!paths.has(slug)||paths.get(slug)===id,`${id}: duplicate route ${slug}`);paths.set(slug,id);}}
 for(const w of d.works)check(Boolean(d.routes[w.id]),`${w.id}: missing route`);
 for(const lang of ['en','de'])check(Array.isArray(d.site.about[lang])&&d.site.about[lang].length===3,`about.${lang}: three current paragraphs required`);
 if(errors.length)throw new Error(errors.join('\n'));
}
