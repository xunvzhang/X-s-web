if(mooPage){
const mooGrid=$('.moo-grid'),mooDetail=$('#moo-detail');const moods=['SWEET RESISTANCE','POROUS MEMORY','SLOW EUPHORIA','MUTED FEVER','TENDER STATIC','SALT IMAGINATION','SOFT PANIC','DORMANT JOY','GLASS APPETITE','WARM ERROR','SILENT RUSH','AFTERTASTE','PRIVATE WEATHER','ELECTRIC BLUSH','HEAVY AIR','NIGHT MILK','ELASTIC TIME'];
const bottleSizes=[['SMALL','7.5%'],['MEDIUM','46.9%'],['LARGE','88.3%']];
const mooNames=['ENLIGHTENMENT','PEACE','JOY','LOVE','REASON','ACCEPTANCE','WILLINGNESS','NEUTRALITY','COURAGE','PRIDE','ANGER','DESIRE','FEAR','GRIEF','APATHY','GUILT','SHAME'];
function mooSrc(i){return `assets/moo/family-${String(i+1).padStart(2,'0')}.jpeg`}
const bottlePreviewCache=[];
const bottlePreloadObserver=new IntersectionObserver(entries=>{
 if(!entries.some(e=>e.isIntersecting))return;
 bottlePreloadObserver.disconnect();
 mooNames.forEach(name=>{const img=new Image();img.src=`assets/moo/${name.toLowerCase()}/product-hero-preview.jpg`;bottlePreviewCache.push(img);img.decode().catch(()=>{});});
},{rootMargin:'800px'});
bottlePreloadObserver.observe(mooGrid);
function setBottleFocus(family,size){
  mooGrid.querySelectorAll('.moo-bottle').forEach(bottle=>{
    const delta=Math.abs(Number(bottle.dataset.family)-family);
    bottle.dataset.relation=Number(bottle.dataset.family)===family?(Number(bottle.dataset.size)===size?'active':'sibling'):(delta===1?'near':'');
  });
}
function clearBottleFocus(){mooGrid.querySelectorAll('.moo-bottle').forEach(bottle=>delete bottle.dataset.relation)}
function openMooFamily(i){
  resetCourageTrace();
  const mood=moods[i],isEnlightenment=i===0;
  mooDetail.dataset.family=String(i);
  mooDetail.scrollTop=0;
  mooDetail.querySelector('.moo-detail-index').textContent=`FAMILY ${String(i+1).padStart(2,'0')} / 17`;
  if(i===16){openShameFamily();setMooTraceEntry();return}
  if(i===15){openGuiltFamily();setMooTraceEntry();return}
  if(i===14){openApathyFamily();setMooTraceEntry();return}
  if(i===13){openGriefFamily();setMooTraceEntry();return}
  if(i===12){openFearFamily();setMooTraceEntry();return}
  if(i===11){openDesireFamily();setMooTraceEntry();return}
  if(i===10){openAngerFamily();setMooTraceEntry();return}
  if(i===9){openPrideFamily();setMooTraceEntry();return}
  if(i===8){openCourageFamily();return}
  if(i===7){openNeutralityFamily();setMooTraceEntry();return}
  if(i===6){openWillingnessFamily();setMooTraceEntry();return}
  if(i===5){openAcceptanceFamily();setMooTraceEntry();return}
  if(i===4){openReasonFamily();setMooTraceEntry();return}
  if(i===3){openLoveFamily();setMooTraceEntry();return}
  if(i===2){openJoyFamily();setMooTraceEntry();return}
  if(i===1){openPeaceFamily();return}
  const productName=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info');
  info.className=`moo-info${isEnlightenment?' moo-info--enlightenment':''}`;
  productName.innerHTML=isEnlightenment?window.PORTFOLIO_DATA.mooCopy["openMooFamily_1"][currentLang]:`<span>${mood}</span><small>OPEN COMPOSITION</small>`;
  productName.setAttribute('aria-expanded','false');info.hidden=true;
  info.innerHTML=isEnlightenment?window.PORTFOLIO_DATA.mooCopy["staticTemplate_1"][currentLang]:`<p class="moo-emotion">Fictional emotional composition: ${mood.toLowerCase()}. Three calibrated volumes preserve the same form at different intensities.</p><dl><div><dt>SMALL</dt><dd>CONCENTRATE / 150 ML</dd></div><div><dt>MEDIUM</dt><dd>RESPONSE / 300 ML</dd></div><div><dt>LARGE</dt><dd>ENVIRONMENT / 500 ML</dd></div></dl>`;
  if(isEnlightenment){const notes=info.querySelector('.moo-notes'),media=info.querySelector('.moo-field-images'),meditation=notes.children[0],remaining=[...notes.children].slice(1),source=document.createElement('section');source.className='moo-source-card';source.setAttribute('aria-label','Milk source cultivation');remaining.forEach(section=>section.className='moo-milk-change');source.append(media,meditation);notes.replaceWith(source,...remaining)}
  const sizes=mooDetail.querySelector('.moo-detail-sizes');
  sizes.classList.toggle('is-enlightenment',isEnlightenment);
  sizes.innerHTML=isEnlightenment?window.PORTFOLIO_DATA.mooCopy["staticTemplate_2"][currentLang]:bottleSizes.map(([label,position])=>`<div class="moo-detail-bottle" style="--family-image:url('${mooSrc(i)}');--crop:${position}"><span>${label}</span></div>`).join('');
  if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';
}
function openPeaceFamily(){
  const productName=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');
  info.className='moo-info moo-info--peace';
  productName.innerHTML=window.PORTFOLIO_DATA.mooCopy["openPeaceFamily_2"][currentLang];productName.setAttribute('aria-expanded','false');
  info.hidden=true;info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openPeaceFamily_3"][currentLang];
  sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openPeaceFamily_4"][currentLang];if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';
}
for(let size=0;size<3;size++){
  for(let family=0;family<17;family++){
    const bottle=document.createElement('button');
    bottle.className='moo-bottle';bottle.type='button';bottle.dataset.family=family;bottle.dataset.size=size;
    if(family<17){bottle.classList.add('moo-bottle--enlightenment')}else{bottle.style.setProperty('--family-image',`url('${mooSrc(family)}')`);bottle.style.setProperty('--crop',bottleSizes[size][1])}
    bottle.setAttribute('aria-label',`Open family ${String(family+1).padStart(2,'0')}: ${mooNames[family]} Milk`);
    bottle.innerHTML=`${family<17?`<img src="assets/moo/${family===0?'enlightenment':family===1?'peace':family===2?'joy':family===3?'love':family===4?'reason':family===5?'acceptance':family===6?'willingness':family===7?'neutrality':family===8?'courage':family===9?'pride':family===10?'anger':family===11?'desire':family===12?'fear':family===13?'grief':family===14?'apathy':family===15?'guilt':'shame'}/${['small','medium','large'][size]}.png" alt="">`:''}<span class="moo-bottle-number">${String(family+1).padStart(2,'0')}</span><span class="moo-bottle-size">${String(family+1).padStart(2,'0')} ${mooNames[family]} MILK</span>`;
    bottle.addEventListener('pointerenter',()=>setBottleFocus(family,size));
    bottle.addEventListener('focus',()=>setBottleFocus(family,size));
    bottle.addEventListener('click',()=>openMooFamily(family));
    mooGrid.append(bottle);
  }
}
const patternExhibit=document.querySelector('.pattern-exhibit');
const patternRecords=[
  {number:'01',name:'ENLIGHTENMENT',image:'assets/moo/enlightenment/pattern-record.png'},
  {number:'02',name:'PEACE',image:'assets/moo/peace/pattern-record.png'},
  {number:'03',name:'JOY',image:'assets/moo/joy/pattern-record.png'},
  {number:'04',name:'LOVE',image:'assets/moo/love/pattern-record.png'},
  {number:'05',name:'REASON',image:'assets/moo/reason/pattern-record.png'},
  {number:'06',name:'ACCEPTANCE',image:'assets/moo/acceptance/pattern-record.png'},
  {number:'07',name:'WILLINGNESS',image:'assets/moo/willingness/pattern-record.png'},
  {number:'08',name:'NEUTRALITY',image:'assets/moo/neutrality/pattern-record.png'},
  {number:'09',name:'COURAGE',image:'assets/moo/courage/pattern-record.png'},
  {number:'10',name:'PRIDE',image:'assets/moo/pride/pattern-record.png'},
  {number:'11',name:'ANGER',image:'assets/moo/anger/pattern-record.png'},
  {number:'12',name:'DESIRE',image:'assets/moo/desire/pattern-record.png'},
  {number:'13',name:'FEAR',image:'assets/moo/fear/pattern-record.png'},
  {number:'14',name:'GRIEF',image:'assets/moo/grief/pattern-record.png'},
  {number:'15',name:'APATHY',image:'assets/moo/apathy/pattern-record.png'},
  {number:'16',name:'GUILT',image:'assets/moo/guilt/pattern-record.png'},
  {number:'17',name:'SHAME',image:'assets/moo/shame/pattern-record.png'}
];
// Small 2x previews; originals remain available for archival use.
patternRecords.forEach(record=>record.image=record.image.replace('.png','-preview.jpg'));
const patternImageCache=new Map();
function warmPattern(index){
  if(patternImageCache.has(index))return patternImageCache.get(index);
  const image=new Image();image.decoding='async';image.src=patternRecords[index].image;
  const ready=image.decode().then(()=>image).catch(()=>{patternImageCache.delete(index);return null});
  patternImageCache.set(index,ready);return ready;
}
const patternPreloadObserver=new IntersectionObserver(entries=>{
  if(!entries.some(entry=>entry.isIntersecting))return;
  patternPreloadObserver.disconnect();
  let next=0;
  async function preloadQueue(){while(next<patternRecords.length)await warmPattern(next++);}
  preloadQueue();preloadQueue();
},{rootMargin:'1400px'});
patternPreloadObserver.observe(patternExhibit);
let patternRequest=0;
function drawPatternLeader(){
  const selected=patternExhibit.dataset.selected;
  if(selected===undefined)return;
  const root=patternExhibit.getBoundingClientRect(),source=patternExhibit.querySelector(`[data-pattern="${selected}"]`).getBoundingClientRect(),record=patternExhibit.querySelector('.pattern-record').getBoundingClientRect();
  const x=source.left-root.left+source.width/2,y=source.bottom-root.top-5,endX=record.left-root.left+record.width/2,endY=record.top-root.top;
  patternExhibit.querySelector('polyline').setAttribute('points',`${x},${y} ${x},${endY-24} ${endX},${endY}`);
  const dot=patternExhibit.querySelector('circle');dot.setAttribute('cx',x);dot.setAttribute('cy',y);
}
function positionPatternRecord(index){
  const root=patternExhibit.getBoundingClientRect(),source=patternExhibit.querySelector(`[data-pattern="${index}"]`).getBoundingClientRect(),panel=patternExhibit.querySelector('.pattern-record');
  const width=Math.min(280,root.width*.88),gutter=root.width*.025;
  const left=Math.max(gutter,Math.min(root.width-width-gutter,source.left-root.left+source.width/2-width/2));
  panel.style.setProperty('--record-left',`${left}px`);
}
function showPatternRecord(index){
  const request=++patternRequest;
  const record=patternRecords[index],panel=patternExhibit.querySelector('.pattern-record');
  patternExhibit.dataset.selected=String(index);
  positionPatternRecord(index);
  panel.setAttribute('aria-hidden','false');
  panel.querySelector('.pattern-record-number').textContent=record.number;
  panel.querySelector('.pattern-record-name').textContent=record.name;
  const displayed=panel.querySelector('img');
  displayed.style.visibility='hidden';
  warmPattern(index).then(image=>{
    if(!image||request!==patternRequest)return;
    displayed.src=image.src;
    displayed.alt=`${record.name.toLowerCase()} cow coat pattern record`;
    displayed.style.visibility='';
    requestAnimationFrame(drawPatternLeader);
  });
  patternExhibit.querySelectorAll('.pattern-hotspot').forEach(button=>button.setAttribute('aria-expanded',String(Number(button.dataset.pattern)===index)));
  requestAnimationFrame(drawPatternLeader);
}
function hidePatternRecord(){
  patternRequest++;
  delete patternExhibit.dataset.selected;
  patternExhibit.querySelector('.pattern-record').setAttribute('aria-hidden','true');
  patternExhibit.querySelectorAll('.pattern-hotspot').forEach(button=>button.setAttribute('aria-expanded','false'));
}
patternExhibit.querySelectorAll('.pattern-hotspot').forEach(button=>{
  button.addEventListener('pointerenter',event=>{if(event.pointerType!=='touch')showPatternRecord(Number(button.dataset.pattern))});
  button.addEventListener('focus',()=>showPatternRecord(Number(button.dataset.pattern)));
  button.addEventListener('click',()=>showPatternRecord(Number(button.dataset.pattern)));
});
patternExhibit.addEventListener('pointerleave',hidePatternRecord);
patternExhibit.addEventListener('focusout',event=>{if(!patternExhibit.contains(event.relatedTarget))hidePatternRecord()});
patternExhibit.addEventListener('keydown',event=>{if(event.key==='Escape')hidePatternRecord()});
new ResizeObserver(()=>{const selected=patternExhibit.dataset.selected;if(selected!==undefined){positionPatternRecord(Number(selected));requestAnimationFrame(drawPatternLeader)}}).observe(patternExhibit);
const mooDescent=document.querySelector('.moo-descent-gradient');
let mooDescentFrame=0;
function updateMooDescent(){
  mooDescentFrame=0;
  if(pageMode!=='moo'||!mooDescent||reduced.matches)return;
  const rect=mooDescent.getBoundingClientRect();
  const p=Math.max(0,Math.min(1,(innerHeight-rect.top)/(innerHeight+rect.height)));
  const ease=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
  const reveal=ease(.28,.46,p)*(1-ease(.52,.70,p));
  const questionReveal=ease(.32,.43,p)*(1-ease(.60,.74,p));
  mooDescent.style.setProperty('--moo-reveal',String(reveal*.23));
  mooDescent.style.setProperty('--moo-question-reveal',String(questionReveal*.82));
  mooDescent.style.setProperty('--moo-question-y',`${(.43-p)*500}px`);
  mooDescent.style.setProperty('--moo-title-y',`${(p-.5)*100}px`);
  mooDescent.style.setProperty('--moo-title-scale',String(.96+p*.08));
  mooDescent.style.setProperty('--moo-drift',`${(p-.5)*150}px`);
  mooDescent.style.setProperty('--moo-glow',String(Math.sin(p*Math.PI)*.32));
}
function requestMooDescent(){if(!mooDescentFrame)mooDescentFrame=requestAnimationFrame(updateMooDescent)}
addEventListener('scroll',requestMooDescent,{passive:true});
addEventListener('resize',requestMooDescent);
addEventListener('popstate',requestMooDescent);
document.addEventListener('click',requestMooDescent);
reduced.addEventListener('change',requestMooDescent);
requestMooDescent();
const mooPhysical=document.querySelector('.moo-physical');
let physicalFrame=0;
function updatePhysicalPhoto(){
  physicalFrame=0;
  if(pageMode!=='moo'||!mooPhysical)return;
  const rect=mooPhysical.getBoundingClientRect(),vh=innerHeight;
  const p=Math.max(0,Math.min(1,-rect.top/(rect.height-vh)));
  const t=Math.max(0,Math.min(1,(p-.12)/.76)),e=t*t*(3-2*t);
  const fullWidth=Math.min(innerWidth*.92,vh*.82*6224/4672),fullHeight=fullWidth*4672/6224;
  const startHeight=Math.min(vh*.65,innerWidth*.82/.65),startWidth=startHeight*.65;
  const zoom=startHeight/(fullHeight*.54),scale=zoom+(1-zoom)*e;
  const set=(key,value)=>mooPhysical.style.setProperty(key,value);
  set('--physical-width',`${startWidth+(fullWidth-startWidth)*e}px`);
  set('--physical-height',`${startHeight+(fullHeight-startHeight)*e}px`);
  set('--physical-image-width',`${fullWidth}px`);
  set('--physical-scale',String(scale));
  set('--physical-pan',`${fullWidth*.07*scale*(1-e)}px`);
  set('--physical-opacity',String(Math.max(0,Math.min(1,(vh-rect.top)/(vh*.55)))));
  const gray=reduced.matches?170:Math.round(170*e);
  set('--physical-gray',String(gray));
  document.body.style.setProperty('--physical-gray',String(gray));
}
function requestPhysicalPhoto(){if(!physicalFrame)physicalFrame=requestAnimationFrame(updatePhysicalPhoto)}
addEventListener('scroll',requestPhysicalPhoto,{passive:true});
addEventListener('resize',requestPhysicalPhoto);
document.addEventListener('click',requestPhysicalPhoto);
reduced.addEventListener('change',requestPhysicalPhoto);
requestPhysicalPhoto();
const mooGridWrap=mooGrid.closest('.moo-grid-wrap');let mooBrowseLocked=false;mooGridWrap.addEventListener('wheel',e=>{
  if(!e.deltaY||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
  const rect=mooGridWrap.getBoundingClientRect();
  if(rect.top<=170)mooBrowseLocked=true;
  if(!mooBrowseLocked)return;
  const max=mooGridWrap.scrollWidth-mooGridWrap.clientWidth;
  const current=mooGridWrap.scrollLeft,next=Math.max(0,Math.min(max,current+e.deltaY*.9));
  if(Math.abs(next-current)>.5){e.preventDefault();mooGridWrap.scrollLeft=next}
},{passive:false});
mooGrid.addEventListener('pointermove',e=>{
  if(reduced.matches)return;
  mooGrid.querySelectorAll('.moo-bottle').forEach(bottle=>{
    const r=bottle.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),d=Math.hypot(dx,dy),influence=Math.max(0,1-d/270);
    bottle.style.setProperty('--moo-x',(-dx/r.width*influence*5)+'px');
    bottle.style.setProperty('--moo-y',(-dy/r.height*influence*7)+'px');
    bottle.style.setProperty('--moo-scale',String(1+influence*.025));
  });
});
mooGrid.addEventListener('pointerleave',()=>{clearBottleFocus();mooGrid.querySelectorAll('.moo-bottle').forEach(bottle=>{bottle.style.removeProperty('--moo-x');bottle.style.removeProperty('--moo-y');bottle.style.removeProperty('--moo-scale')})});
mooDetail.querySelector('.moo-product-name').onclick=()=>{const info=mooDetail.querySelector('.moo-info'),button=mooDetail.querySelector('.moo-product-name');info.hidden=!info.hidden;button.setAttribute('aria-expanded',String(!info.hidden))};mooDetail.querySelector('.moo-previous').onclick=()=>openMooFamily((Number(mooDetail.dataset.family||0)+16)%17);mooDetail.querySelector('.moo-next').onclick=()=>openMooFamily((Number(mooDetail.dataset.family||0)+1)%17);mooDetail.querySelector('.moo-close').onclick=()=>mooDetail.close();mooDetail.addEventListener('click',e=>{const r=mooDetail.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)mooDetail.close()});mooDetail.addEventListener('close',()=>{document.body.style.overflow=''});

function openJoyFamily(){const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');n.innerHTML=window.PORTFOLIO_DATA.mooCopy["openJoyFamily_5"][currentLang];n.setAttribute('aria-expanded','false');info.className='moo-info moo-info--joy';info.hidden=true;info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openJoyFamily_6"][currentLang];sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openJoyFamily_7"][currentLang];mooDetail.showModal();document.body.style.overflow='hidden'}

function openLoveFamily(){
  const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');
  n.innerHTML=window.PORTFOLIO_DATA.mooCopy["openLoveFamily_8"][currentLang];n.setAttribute('aria-expanded','false');
  info.className='moo-info moo-info--love';info.hidden=true;
  info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openLoveFamily_9"][currentLang];
  sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openLoveFamily_10"][currentLang];if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';
}

function openReasonFamily(){
 const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');
 n.innerHTML=window.PORTFOLIO_DATA.mooCopy["openReasonFamily_11"][currentLang];n.setAttribute('aria-expanded','false');
 info.className='moo-info moo-info--reason';info.hidden=true;
 info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openReasonFamily_12"][currentLang];
 sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openReasonFamily_13"][currentLang];if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';
}

function openAcceptanceFamily(){
 const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');
 n.innerHTML=window.PORTFOLIO_DATA.mooCopy["openAcceptanceFamily_14"][currentLang];n.setAttribute('aria-expanded','false');
 info.className='moo-info moo-info--acceptance';info.hidden=true;
 info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openAcceptanceFamily_15"][currentLang];
 sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openAcceptanceFamily_16"][currentLang];if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';
}

function openWillingnessFamily(){
 const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');
 n.innerHTML=window.PORTFOLIO_DATA.mooCopy["openWillingnessFamily_17"][currentLang];n.setAttribute('aria-expanded','false');
 info.className='moo-info moo-info--willingness';info.hidden=true;
 info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openWillingnessFamily_18"][currentLang];
 sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openWillingnessFamily_19"][currentLang];if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';
}

function openNeutralityFamily(){
 const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');
 n.innerHTML=window.PORTFOLIO_DATA.mooCopy["openNeutralityFamily_20"][currentLang];n.setAttribute('aria-expanded','false');
 info.className='moo-info moo-info--neutrality';info.hidden=true;
 info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openNeutralityFamily_21"][currentLang];
 sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openNeutralityFamily_22"][currentLang];if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';
}

// All seventeen families share the approved product-to-subject trace flow.
const mooTraceFamilies=window.PORTFOLIO_DATA.mooFamilies.trace;
function setMooTraceEntry(){
  const label=mooDetail.querySelector('.moo-product-name small');
  label.className='courage-trace-label';
  label.textContent='TRACE YOUR MILK';
}
function resetCourageTrace(){
  mooDetail.removeAttribute('data-trace');
  mooDetail.querySelector('.courage-trace')?.remove();
}
function showCourageTrace(view='photos'){
  const family=Number(mooDetail.dataset.family),config=mooTraceFamilies[family];
  if(!config)return;
  const subject=String(family+1).padStart(2,'0'),info=mooDetail.querySelector('.moo-info');
  const photos=info.querySelectorAll('.moo-field-images img');
  const sourceLabel=info.querySelector('.moo-field-images figcaption').textContent;
  const conditioning=info.querySelector('.moo-source-card>section>p:not(.moo-kicker)').textContent;
  const modification=info.querySelector('.moo-milk-change>p:not(.moo-kicker)').textContent;
  resetCourageTrace();
  mooDetail.dataset.trace=view;
  const panel=document.createElement('section');
  panel.className='courage-trace';
  panel.addEventListener('click',event=>event.stopPropagation());
  if(view==='photos'){
    panel.innerHTML=`<header class="trace-toolbar"><button type="button" data-trace-back>← PRODUCT</button></header><div class="trace-contact"><button class="trace-photo" type="button" aria-label="Open Subject ${subject} archive"><img src="${photos[0].getAttribute('src')}" alt="${photos[0].alt}"></button></div><button type="button" class="trace-tagline">${config.tagline}</button>`;
    panel.querySelector('.trace-photo').onclick=()=>showCourageTrace('archive');
    panel.querySelector('.trace-tagline').onclick=()=>showCourageTrace('archive');
    panel.querySelector('[data-trace-back]').onclick=()=>{resetCourageTrace();mooDetail.querySelector('.moo-product-name').focus()};
  }else{
    const stages=[
      ['CONDITIONING','','',conditioning],
      ['MODIFICATION',photos[1].getAttribute('src'),photos[1].alt,modification],
      ['COMMODIFICATION','','',`The lived state of Subject ${subject} is encoded as ${config.name} MILK. What the animal endures becomes a promise on the label.`]
    ];
    panel.innerHTML=`<header class="trace-toolbar"><button type="button" data-trace-back>← ${sourceLabel}</button></header><div class="trace-file-heading"><p>SUBJECT</p><h2>${subject}</h2></div><div class="trace-stages">${stages.map(([title,img,alt,copy],i)=>`<section class="trace-stage"><h3>0${i+1} / ${title}</h3>${img?`<figure><img src="${img}" alt="${alt}" loading="lazy"></figure>`:''}<p>${copy}</p></section>`).join('')}</div><p class="trace-end">END OF FILE / SUBJECT ${subject}</p>`;
    const facts=info.querySelector('.moo-supplement').cloneNode(true);
    panel.querySelector('.trace-stage:last-child').append(facts);
    panel.querySelector('[data-trace-back]').onclick=()=>showCourageTrace('photos');
  }
  mooDetail.append(panel);
  mooDetail.scrollTop=0;
  panel.querySelector('button').focus({preventScroll:true});
}
mooDetail.querySelector('.moo-product-name').addEventListener('click',event=>{
  if(!mooTraceFamilies[mooDetail.dataset.family])return;
  event.stopImmediatePropagation();
  showCourageTrace();
},true);
mooDetail.addEventListener('click',event=>{
 if(!mooDetail.dataset.trace&&event.target.closest('.moo-product-hero')){
  event.stopPropagation();mooDetail.querySelector('.moo-product-name').click();
 }
});
mooDetail.addEventListener('keydown',event=>{
 if(!mooDetail.dataset.trace&&event.target.closest('.moo-product-hero')&&['Enter',' '].includes(event.key)){
  event.preventDefault();mooDetail.querySelector('.moo-product-name').click();
 }
});
mooDetail.addEventListener('close',resetCourageTrace);
mooDetail.addEventListener('keydown',event=>{
  if(mooDetail.dataset.trace!=='photos'||event.key!=='ArrowRight')return;
  event.preventDefault();showCourageTrace('archive');
});

function openCourageFamily(){
 const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');
 n.innerHTML=window.PORTFOLIO_DATA.mooCopy["openCourageFamily_23"][currentLang];n.setAttribute('aria-expanded','false');
 info.className='moo-info moo-info--courage';info.hidden=true;
 info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openCourageFamily_24"][currentLang];
 sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openCourageFamily_25"][currentLang];if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';
}
function openPrideFamily(){const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');n.innerHTML=window.PORTFOLIO_DATA.mooCopy["openPrideFamily_26"][currentLang];n.setAttribute('aria-expanded','false');info.className='moo-info moo-info--pride';info.hidden=true;info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openPrideFamily_27"][currentLang];sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openPrideFamily_28"][currentLang];if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';}
function openAngerFamily(){const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');n.innerHTML=window.PORTFOLIO_DATA.mooCopy["openAngerFamily_29"][currentLang];n.setAttribute('aria-expanded','false');info.className='moo-info moo-info--anger';info.hidden=true;info.innerHTML=window.PORTFOLIO_DATA.mooCopy["openAngerFamily_30"][currentLang];sizes.classList.add('is-enlightenment');sizes.innerHTML=window.PORTFOLIO_DATA.mooCopy["openAngerFamily_31"][currentLang];if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';}

function mooProductFamily(config){const n=mooDetail.querySelector('.moo-product-name'),info=mooDetail.querySelector('.moo-info'),sizes=mooDetail.querySelector('.moo-detail-sizes');n.innerHTML=`<span>${config.name} MILK</span><small>${config.tagline} · OPEN PRODUCT NOTES</small>`;n.setAttribute('aria-expanded','false');info.className=`moo-info moo-info--${config.slug}`;info.hidden=true;info.innerHTML=`<div class="moo-product-intro"><p>${config.intro}</p></div><section class="moo-source-card"><div class="moo-field-images"><figure><img src="assets/moo/${config.slug}/${config.photos[0]}" alt="Cattle training"><figcaption>${config.captions[0]}</figcaption></figure><figure><img src="assets/moo/${config.slug}/${config.photos[1]}" alt="Cattle environment"><figcaption>${config.captions[1]}</figcaption></figure></div><section><p class="moo-kicker">01 / ${config.trainingLabel}</p><p>${config.training}</p></section></section><section class="moo-milk-change"><p class="moo-kicker">02 / ENVIRONMENT CHANGE</p><p>${config.environment}</p></section><section class="moo-milk-change"><p class="moo-kicker">03 / MILK CHANGE</p><p>Positive energy, emotional factors, pleiotropic genes, stripe regulation, and health recovery are based on biological and psychological principles, assuming that environment and emotions can affect gene expression and physiological states.</p></section><section class="moo-supplement"><div class="moo-supplement-title"><span>SUPPLEMENT FACTS</span><small>${config.name} MILK</small></div><div class="moo-facts-group"><p>COMPOSITION</p><dl><div><dt>PROTEIN</dt><dd>${config.facts[0]}</dd></div><div><dt>FAT</dt><dd>${config.facts[1]}</dd></div><div><dt>LACTOSE</dt><dd>${config.facts[2]}</dd></div><div><dt>NEUROTRANSMITTER INDEX</dt><dd>${config.facts[3]}</dd></div><div><dt>ANTI-INFLAMMATORY FACTOR</dt><dd>${config.facts[4]}</dd></div></dl></div><div class="moo-facts-group"><p>ENERGY</p><dl><div><dt>NEGATIVE ENERGY</dt><dd>${config.facts[5]}</dd></div><div><dt>EMOTIONAL FACTORS</dt><dd>${config.facts[6]}</dd></div><div><dt>PLEIOTROPIC GENES</dt><dd>${config.facts[7]}</dd></div><div><dt>STRIPE REGULATION</dt><dd>${config.facts[8]}</dd></div><div><dt>HEALTH RECOVERY</dt><dd>${config.facts[9]}</dd></div></dl></div><div class="moo-volumes"><span>SMALL <b>150 ML</b></span><span>MEDIUM <b>300 ML</b></span><span>LARGE <b>500 ML</b></span></div></section>`;sizes.classList.add('is-enlightenment');sizes.innerHTML=`<figure class="moo-product-hero" role="button" tabindex="0" aria-label="Trace your milk"><img src="assets/moo/${config.slug}/product-hero-preview.jpg" alt="${config.name} Milk in three sizes"><figcaption><span>SMALL / 150 ML</span><span>MEDIUM / 300 ML</span><span>LARGE / 500 ML</span></figcaption></figure>`;if(!mooDetail.open)mooDetail.showModal();document.body.style.overflow='hidden';}
function openDesireFamily(){mooProductFamily(window.PORTFOLIO_DATA.mooFamilies['desire'][currentLang])}
function openFearFamily(){mooProductFamily(window.PORTFOLIO_DATA.mooFamilies['fear'][currentLang])}

function openGriefFamily(){mooProductFamily(window.PORTFOLIO_DATA.mooFamilies['grief'][currentLang])}
function openApathyFamily(){mooProductFamily(window.PORTFOLIO_DATA.mooFamilies['apathy'][currentLang])}

function openGuiltFamily(){mooProductFamily(window.PORTFOLIO_DATA.mooFamilies['guilt'][currentLang])}
function openShameFamily(){mooProductFamily(window.PORTFOLIO_DATA.mooFamilies['shame'][currentLang])}


}
