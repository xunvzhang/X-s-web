import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {execFileSync} from 'node:child_process';
test('examples build as published; draft excluded; invalid build preserves previous output',()=>{
 const temp=fs.mkdtempSync(path.join(os.tmpdir(),'portfolio-test-'));
 try{
 for(const p of ['src','config','content','scripts'])fs.cpSync(p,path.join(temp,p),{recursive:true});
 for(const p of ['assets','style.css','jerusalem.css','nachtorchidee.css','CNAME','.nojekyll'])fs.symlinkSync(path.resolve(p),path.join(temp,p));
 const works=JSON.parse(fs.readFileSync('content/works.json'));const w=JSON.parse(fs.readFileSync('examples/work.json'));w.status='published';works.push(w);fs.writeFileSync(temp+'/content/works.json',JSON.stringify(works));
 const events=JSON.parse(fs.readFileSync('content/events.json'));events.push(JSON.parse(fs.readFileSync('examples/event.json')));fs.writeFileSync(temp+'/content/events.json',JSON.stringify(events));
 const build=()=>execFileSync(process.execPath,['scripts/build.mjs'],{cwd:temp,stdio:'pipe'});build();assert(fs.existsSync(temp+'/_site/example-work/index.html'));
 w.status='draft';fs.writeFileSync(temp+'/content/works.json',JSON.stringify(works));build();assert(!fs.existsSync(temp+'/_site/example-work'));assert(!fs.readFileSync(temp+'/_site/data.js','utf8').includes('EXAMPLE WORK'));
 for(const existing of works)existing.status='draft';fs.writeFileSync(temp+'/content/works.json',JSON.stringify(works));build();
 const hidden=fs.readFileSync(temp+'/_site/index.html','utf8');for(const file of ['moo.js','jerusalem.js','nachtorchidee.js']){assert(!fs.existsSync(temp+'/_site/'+file));assert(!hidden.includes('src="'+file));}
 assert(!fs.readFileSync(temp+'/_site/data.js','utf8').includes('ENLIGHTENMENT MILK'));
 // Exercise edits in the disposable site, independently of the live calendar.
 const publishCalendar=rows=>{
  fs.writeFileSync(temp+'/content/events.json',JSON.stringify(rows));
  build();
  const raw=fs.readFileSync(temp+'/_site/data.js','utf8');
  assert.deepEqual(JSON.parse(raw.slice(raw.indexOf('=')+1,-1)).events,rows);
 };
 const concert={...events.at(-1),status:'published',works:[]};
 publishCalendar([concert]);
 publishCalendar([{...concert,startDate:'2028-05-01',endDate:'2028-05-01'}]);
 publishCalendar([]);
 const good=fs.readFileSync(temp+'/_site/index.html','utf8');events[0].startDate='bad';fs.writeFileSync(temp+'/content/events.json',JSON.stringify(events));assert.throws(build);assert.equal(fs.readFileSync(temp+'/_site/index.html','utf8'),good);
 }finally{fs.rmSync(temp,{recursive:true,force:true});}
});
