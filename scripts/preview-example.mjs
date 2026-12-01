// Isolated acceptance fixture. Never modifies production content or output.
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {execFileSync} from 'node:child_process';
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'portfolio-example-'));
for(const p of ['src','config','content','scripts'])fs.cpSync(p,path.join(dir,p),{recursive:true});
for(const p of ['assets','style.css','jerusalem.css','nachtorchidee.css','CNAME','.nojekyll'])fs.symlinkSync(path.resolve(p),path.join(dir,p));
const works=JSON.parse(fs.readFileSync('content/works.json')),example=JSON.parse(fs.readFileSync('examples/work.json'));example.status='published';example.body={format:'markdown',source:{de:'## Beispiel\n\n**Deutsch** als Vorschau.',en:'## Example\n\n**English** preview.'}};works.push(example);fs.writeFileSync(dir+'/content/works.json',JSON.stringify(works));
execFileSync(process.execPath,['scripts/build.mjs'],{cwd:dir});console.log('Temporary preview directory: '+dir);process.env.SITE_DIR=dir+'/_site';process.env.PORT=process.env.PORT||'8897';await import('./serve.mjs');
