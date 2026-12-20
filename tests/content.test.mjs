import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
import {validate} from '../scripts/validate.mjs';import {berlinClock,partitionEvents} from '../src/runtime/event-time.mjs';
const read=p=>JSON.parse(fs.readFileSync(p));const data=()=>({site:read('content/site.json'),works:read('content/works.json'),events:read('content/events.json'),routes:{...read('config/routes.json'),...Object.fromEntries(read('content/works.json').map(w=>[w.id,w.url]))}});
// Calendar tests must also pass after the last published event is removed.
const sampleEvent=()=>({...read('examples/event.json'),status:'published',works:[],endTime:''});
const testData=()=>({...data(),events:[sampleEvent()]});
test('empty calendar is valid',()=>{
 validate({...data(),events:[]});
 assert.deepEqual(partitionEvents([]),{upcoming:[],past:[]});
});
test('real content is valid',()=>validate(data()));
for(const [name,change] of Object.entries({duplicate:d=>d.works.push(d.works[0]),status:d=>d.events[0].status='invalid',date:d=>d.events[0].startDate='2026-02-30',relationship:d=>d.events[0].works=['missing'],translation:d=>delete d.works[0].category.de,asset:d=>d.works[0].cover='assets/missing.jpg',path:d=>d.routes.work.de='../outside'}))test('reject '+name,()=>{const d=testData();change(d);assert.throws(()=>validate(d));});
test('Germany winter and summer offset',()=>{assert.equal(berlinClock(new Date('2026-12-19T18:00Z')),'2026-12-19T19:00');assert.equal(berlinClock(new Date('2026-07-01T18:00Z')),'2026-07-01T20:00');});
test('event stays upcoming until German local day ends',()=>{const e=[{...sampleEvent(),startDate:'2026-12-19',endDate:'2026-12-19'}];assert.equal(partitionEvents(e,new Date('2026-12-19T22:58Z')).upcoming.length,1);assert.equal(partitionEvents(e,new Date('2026-12-19T23:00Z')).upcoming.length,0);});
test('draft excluded and multi-day event retained',()=>{const e={...sampleEvent(),startDate:'2026-03-28',endDate:'2026-03-30'};assert.equal(partitionEvents([e],new Date('2026-03-29T12:00Z')).upcoming.length,1);assert.equal(partitionEvents([{...e,status:'draft'}]).upcoming.length,0);});
test('public entry points expose their own metadata, content and crawlable links',()=>{
 const home=fs.readFileSync('_site/index.html','utf8');
 const sitemap=fs.readFileSync('_site/sitemap.xml','utf8');
 assert.equal(fs.readFileSync('_site/CNAME','utf8').trim(),'xinyunzhang.de');
 const d=data();
 const routes={...d.routes,...Object.fromEntries(d.works.filter(w=>w.status!=='draft').map(w=>[w.id,w.url]))};
 for(const [id,route] of Object.entries(routes)){
  for(const slug of new Set(Object.values(route))){
   const html=fs.readFileSync('_site/'+slug+'/index.html','utf8');
   const url='https://xinyunzhang.de/'+(id==='work'?'':slug+'/');
   assert(html.includes('<link rel="canonical" href="'+url+'">'));
   assert(sitemap.includes('<loc>'+url+'</loc>'));
   assert.match(html,/index, follow/);
   assert(!html.includes('{{')&&!html.includes('undefined —'));
   if(id==='about'||d.works.some(w=>w.id===id&&w.status==='published')){
    assert(home.includes('href="/'+slug+'/"')||slug!==route.de);
    assert(!html.split('<section id="'+id+'"')[1].split('>')[0].includes('hidden'));
   }
  }
 }
 assert(!sitemap.includes('/portfolio/'));
 assert.match(fs.readFileSync('_site/xinyun-zhang/index.html','utf8'),/ProfilePage/);
});
test('source media remain byte-identical',()=>{for(const p of read('config/public-assets.json'))assert(fs.readFileSync(p).equals(fs.readFileSync('_site/'+p)),p);});
import {renderGeneric,renderMarkdown} from '../scripts/render.mjs';
test('Markdown extension escapes HTML and supports paragraphs, headings and lists',()=>{assert.match(renderMarkdown('## Test\n\n- One\n- Two'),/<h3>Test<\/h3>/);assert.match(renderMarkdown('<script>bad</script>'),/&lt;script&gt;/);});
test('generic supports video and credits without automatic playback',()=>{const w={id:'example',title:'Example',cover:'assets/example.jpg',description:{de:'Text',en:'Text'},video:[{url:'https://youtu.be/njBh38roZPc'}],collaborators:['A'],photography:[{credit:'© B'}]};const html=renderGeneric(w);assert.match(html,/autoplay=0/);assert.match(html,/© B/);assert.match(html,/Collaborators/);});
import {validateMedia} from '../scripts/validate.mjs';
for(const [name,change] of Object.entries({time:d=>{d.events[0].time='22:00';d.events[0].endTime='18:00'},type:d=>delete d.events[0].type.de,routeCollision:d=>d.routes.overlap.de=d.routes.work.de}))test('reject '+name,()=>{const d=testData();change(d);assert.throws(()=>validate(d));});
test('private filesystem paths cannot become published media',()=>{const d=data();d.works[0].media=['package.json'];assert.throws(()=>validateMedia(d));});
test('standby reuses original visual class',()=>assert.match(fs.readFileSync('src/runtime/events.mjs','utf8'),/class="upcoming-standby"/));
import {losslessPng} from '../scripts/media.mjs';import {inflateSync} from 'node:zlib';
test('PNG optimization preserves decompressed image data and source bytes',()=>{
 const paths=read('config/public-assets.json').filter(p=>p.endsWith('.png'));
 const chunks=input=>{const values=[];for(let p=8;p<input.length;){const n=input.readUInt32BE(p);if(input.toString('ascii',p+4,p+8)==='IDAT')values.push(input.subarray(p+8,p+8+n));p+=n+12;}return inflateSync(Buffer.concat(values));};
 for(const path of paths.slice(0,4)){const source=fs.readFileSync(path),before=Buffer.from(source),output=losslessPng(source);assert(source.equals(before));assert(chunks(source).equals(chunks(output)));assert(output.length<=source.length);}
});
