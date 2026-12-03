import fs from 'node:fs';
import assert from 'node:assert/strict';
const routes=JSON.parse(fs.readFileSync('architecture/routes-baseline.json','utf8'));
const html=fs.readFileSync('_site/index.html','utf8');
assert(html.includes('<base href="/">'));
assert(html.includes('index, follow'), 'Approved public indexing policy must be present');
for(const [id,slugs] of Object.entries(routes)){
 assert(html.includes(`id="${id}"`), `Missing page ${id}`);
 for(const slug of new Set(Object.values(slugs))){
  assert.equal(fs.readFileSync(`_site/${slug}/index.html`,'utf8'),html,`Entry differs: ${slug}`);
 }
}
assert.equal(fs.readFileSync('CNAME','utf8').trim(),'xinyunzhang.de');
console.log('Built output: baseline route entries, page IDs, domain and indexing verified.');
