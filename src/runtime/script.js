// Accept old shared links, then keep language preference outside the address.
function preferredLanguage(){const u=new URL(location.href);const old=u.searchParams.get('lang');let saved='';try{saved=localStorage.getItem('portfolio-language')||'';}catch{}const slug=u.pathname.replace(/^\/|\/$/g,'');const route=Object.values(window.PORTFOLIO_DATA.routes).find(r=>r.de!==r.en&&(r.de===slug||r.en===slug));const selected=['de','en'].includes(old)?old:route?(route.en===slug?'en':'de'):saved==='en'?'en':'de';try{localStorage.setItem('portfolio-language',selected);}catch{}if(u.searchParams.has('lang')){u.searchParams.delete('lang');history.replaceState(null,'',u.pathname+u.search+u.hash);}return selected;}
const selectedLanguage=preferredLanguage();
const pagePaths=Object.fromEntries(Object.entries(window.PORTFOLIO_DATA.routes).map(([id,r])=>[id,r.de]));
function routeFromPath(){const slug=location.pathname.replace(/^\/|\/$/g,'');return Object.keys(window.PORTFOLIO_DATA.routes).find(id=>Object.values(window.PORTFOLIO_DATA.routes[id]).includes(slug))||'work'}
function routeUrl(id){const lang=selectedLanguage;return '/'+window.PORTFOLIO_DATA.routes[id][lang]+'/'+location.search}
const $=s=>document.querySelector(s),reduced=matchMedia('(prefers-reduced-motion: reduce)');
const loader=$('.site-loader'),loaderStarted=performance.now();let loaderHidden=false;
function hideLoader(){if(loaderHidden)return;loaderHidden=true;const wait=Math.max(0,620-(performance.now()-loaderStarted));setTimeout(()=>{loader?.classList.add('is-ready');setTimeout(()=>loader?.remove(),480)},wait)}
if(document.readyState==='complete')hideLoader();else addEventListener('load',hideLoader,{once:true});setTimeout(hideLoader,1300);
let currentLang=selectedLanguage;
const workView=$('#work-view'),about=$('#about'),imprint=$('#imprint'),overlapPage=$('#overlap'),mooPage=$('#moo'),signature=$('.signature'),menu=$('#site-menu'),menuButton=$('.menu-toggle'),progress=$('.reading-progress'),seek=$('#page-progress');let aboutMode=false,pageMode='work',pendingTarget=null;
function updateState(){
  let current=pageMode;
  if(pageMode==='work'||pageMode==='activities')current=$('#activities').getBoundingClientRect().top<innerHeight*.35?'activities':'work';
  document.querySelectorAll('.desktop-nav a,#site-menu nav a').forEach(a=>{if(a.dataset.route===current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
function syncSearch(id){
  const meta=window.PORTFOLIO_DATA.search[id][selectedLanguage];
  for(const link of document.querySelectorAll('.language-switch [data-lang]')){
    link.href='/'+window.PORTFOLIO_DATA.routes[id][link.dataset.lang]+'/'+location.search;
  }
  document.title=meta.title;
  document.querySelector('link[rel="canonical"]').href=meta.canonical;
  document.querySelector('meta[name="description"]').content=meta.description;
  if(id!==routeFromPath())document.querySelector('script[type="application/ld+json"]')?.remove();
}
function navigate(hash,{push=true,focus=true}={}){const id=hash.slice(1)||'work';if(!pagePaths[id])return;document.querySelectorAll('.generic-project').forEach(p=>p.hidden=p.id!==id);aboutMode=id==='about';pageMode=id;signature.dataset.route=id==='about'?'work':'about';signature.href=routeUrl(signature.dataset.route);syncSearch(id);signature.setAttribute('aria-label',id==='about'?'Back to work':'Xinyun Zhang — introduction');if(document.getElementById('post-symphonic'))document.getElementById('post-symphonic').hidden=id!=='post-symphonic';document.body.classList.toggle('post-view',id==='post-symphonic');const postVideo=document.querySelector('.post-video iframe');if(postVideo&&id==='post-symphonic'){if(!postVideo.src)postVideo.src=postVideo.dataset.src}else if(postVideo)postVideo.removeAttribute('src');workView.hidden=id==='post-symphonic'||id==='nachtorchidee'||id==='ein-traum'||id==='about'||id==='imprint'||id==='overlap'||id==='moo';about.hidden=id!=='about';imprint.hidden=id!=='imprint';if(overlapPage)overlapPage.hidden=id!=='overlap';if(mooPage)mooPage.hidden=id!=='moo';if(document.getElementById('nachtorchidee'))document.getElementById('nachtorchidee').hidden=id!=='nachtorchidee';document.body.classList.toggle('nacht-view',id==='nachtorchidee');if(document.getElementById('ein-traum'))document.getElementById('ein-traum').hidden=id!=='ein-traum';document.body.classList.toggle('jerusalem-view',id==='ein-traum');document.body.classList.toggle('about-view',id==='about');document.body.classList.toggle('imprint-view',id==='imprint');document.body.classList.toggle('overlap-view',id==='overlap');document.body.classList.toggle('moo-view',id==='moo');if(push)history.pushState(null,'',routeUrl(id));else if(location.pathname!=='/preview' && !(id==='work' && location.pathname==='/' && !location.hash))history.replaceState(null,'',routeUrl(id));if(document.getElementById(id)?.classList.contains('generic-project')){workView.hidden=true;document.body.classList.add('post-view');}const target=document.getElementById(id);if(focus){target.setAttribute('tabindex','-1');target.focus({preventScroll:true})}if(id==='post-symphonic'||id==='nachtorchidee'||id==='ein-traum'||id==='work'||id==='about'||id==='imprint'||id==='overlap'||id==='moo')scrollTo({top:0,behavior:'instant'});else target.scrollIntoView({behavior:reduced.matches?'instant':'smooth',block:'start'});updateState()}
for(const a of document.querySelectorAll('a[data-route]')){
  a.href=routeUrl(a.dataset.route);
  a.addEventListener('click',e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const hash='#'+a.dataset.route;
    if(menu.open){pendingTarget=hash;menu.close()}else navigate(hash);
  });
}
menuButton.onclick=()=>{pendingTarget=null;menu.showModal();menuButton.setAttribute('aria-expanded','true');document.body.style.overflow='hidden'};$('.menu-close').onclick=()=>menu.close();menu.addEventListener('close',()=>{menuButton.setAttribute('aria-expanded','false');document.body.style.overflow='';if(pendingTarget){const hash=pendingTarget;pendingTarget=null;navigate(hash)}else menuButton.focus({preventScroll:true})});menu.addEventListener('click',e=>{const r=menu.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right)menu.close()});
addEventListener('popstate',()=>navigate(location.hash||'#'+routeFromPath(),{push:false}));let frame=false;addEventListener('scroll',()=>{if(!frame){frame=true;requestAnimationFrame(()=>{updateState();frame=false})}},{passive:true});addEventListener('resize',updateState);
const eventItems=[...document.querySelectorAll('.event-item')];
eventItems.forEach(item=>item.setAttribute('name','past-events'));
const projects=[...document.querySelectorAll('.project-preview')].sort((a,b)=>Number(a.dataset.index)-Number(b.dataset.index)),viewer=$('#viewer'),projectColors=['#cfe8ed','#b9dde4','#d8eef1','#9fcdd7','#6fc8d8'];let currentProject=0,opener;
const deCategories=['AUSGEWÄHLTE VISUALS','INTERAKTIVE MEDIENINSTALLATION · 2025','LIVE-AUDIOVISUELLE PERFORMANCE · 2026','SPEKULATIVES DESIGN · 2024','INTERAKTIVE LICHTINSTALLATION · 2023'];
const deDescriptions=['','Post-Symphonic Poem ist eine interaktive audiovisuelle Installation, inspiriert von Friedrich Nietzsches „Also sprach Zarathustra“ und Richard Strauss’ gleichnamiger Tondichtung. Die Arbeit übersetzt die drei Entwicklungsstufen des Geistes – Kamel, Löwe und Kind – in begehbare Klang- und Bildräume. Über einen MIDI-Controller steuern die Teilnehmenden Klang, visuelle Partikelsysteme und räumliche Zustände.','OVERLAP ist eine kollaborative audiovisuelle Live-Performance von Yunfei Zhang und Xinyun Zhang. Elektronische Schaltkreise erzeugen gleichzeitig Klang und VGA-Bildsignale; zwei Performer steuern das System in Echtzeit.','',''];
function showProject(i){currentProject=(i+projects.length)%projects.length;const card=projects[currentProject],data=window.portfolioContent?.projects?.[currentProject],image=viewer.querySelector('img'),video=viewer.querySelector('.viewer-video'),signal=viewer.querySelector('.overlap-signal'),hasOverlap=currentProject===2;viewer.style.setProperty('--project-color',projectColors[currentProject]);viewer.classList.toggle('viewer--overlap',hasOverlap);image.src=card.querySelector('.cover').src;image.alt=card.querySelector('.cover').alt;image.hidden=hasOverlap;video.hidden=true;signal.hidden=!hasOverlap;viewer.querySelector('h2').textContent=data?.title||card.querySelector('.project-name').textContent;viewer.querySelector('.project-description').textContent=currentLang==='de'?(deDescriptions[currentProject]||data?.description||''):(data?.description||'');$('#count').textContent=String(currentProject+1).padStart(2,'0')+' / 05'}
projects.forEach((card,i)=>{const cover=card.querySelector('.cover'),hoverSrc=cover?.dataset.hoverSrc,baseSrc=cover?.getAttribute('src');if(card.dataset.workId)card.href=routeUrl(card.dataset.workId);card.onclick=e=>{if(card.dataset.workId){if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();navigate('#'+card.dataset.workId);return}opener=card;showProject(i);viewer.showModal();document.body.style.overflow='hidden'};card.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--pull-x',8+x*18+'px');card.style.setProperty('--pull-y',10+y*14+'px')});card.addEventListener('pointerenter',()=>{if(hoverSrc)cover.src=hoverSrc});card.addEventListener('pointerleave',()=>{card.style.removeProperty('--pull-x');card.style.removeProperty('--pull-y');if(hoverSrc)cover.src=baseSrc})});viewer.querySelector('.close').onclick=()=>viewer.close();viewer.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus({preventScroll:true})});$('#prev').onclick=()=>showProject(currentProject-1);$('#next').onclick=()=>showProject(currentProject+1);viewer.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showProject(currentProject-1);if(e.key==='ArrowRight')showProject(currentProject+1)});
function applyLanguage(){document.documentElement.lang=currentLang;if(viewer.open)showProject(currentProject)}
document.querySelectorAll('.language-switch button').forEach(button=>button.onclick=()=>{currentLang=button.dataset.lang;applyLanguage()});window.applyLanguage=applyLanguage;applyLanguage();navigate(location.hash||'#'+routeFromPath(),{push:false,focus:false});
// Vertical scrolling drives the horizontal reel while the white field drifts through project tints.
function collectionAtmosphere(){const work=$('#work'),intro=$('.work-intro'),track=$('.project-grid');if(pageMode==='about'||pageMode==='imprint'||pageMode==='overlap'||pageMode==='moo'){document.body.style.setProperty('--background',pageMode==='overlap'?'#030307':pageMode==='imprint'?'#dceff3':pageMode==='moo'?'#f6f5f1':'#fafaf7');document.body.style.setProperty('--ink',pageMode==='overlap'?'#e9f8ff':'#111310');document.documentElement.style.setProperty('--scanline',pageMode==='overlap'?'#71dfff0c':'#68705a12');return}const distance=Math.max(innerWidth*1.15,track.scrollWidth-innerWidth+innerWidth*.22);work.style.setProperty('--track-distance',distance+'px');const stageTop=work.offsetTop+parseFloat(getComputedStyle(work).paddingTop)+intro.offsetHeight;const p=Math.max(0,Math.min(1,(scrollY-stageTop)/Math.max(1,distance)));track.style.setProperty('--track-x',(-distance*p)+'px');const tones=[[250,250,247],[246,249,249],[237,246,247],[225,240,243],[211,233,238],[224,242,245]],scaled=p*(tones.length-1),i=Math.min(tones.length-2,Math.floor(scaled));let t=scaled-i;t=t*t*(3-2*t);const bg=tones[i].map((v,j)=>Math.round(v+(tones[i+1][j]-v)*t));document.body.style.setProperty('--background',`rgb(${bg})`);document.body.style.setProperty('--ink','#111310');document.documentElement.style.setProperty('--scanline',p>.56?'#ffffff80':'#68705a12')}
let atmosphereFrame=false;function requestAtmosphere(){if(atmosphereFrame)return;atmosphereFrame=true;requestAnimationFrame(()=>{collectionAtmosphere();atmosphereFrame=false})}addEventListener('scroll',requestAtmosphere,{passive:true});addEventListener('resize',requestAtmosphere);addEventListener('popstate',requestAtmosphere);document.addEventListener('click',requestAtmosphere);document.fonts.ready.then(requestAtmosphere);requestAtmosphere();
// Background-only scanlines. Share the pointer field across the home and project backgrounds.
(() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const fine = matchMedia('(pointer: fine)');
  const sections = ['work', 'activities'].map(id => {
    const section = document.getElementById(id);
    const canvas = document.createElement('canvas');
    canvas.className = 'interactive-scanlines';
    canvas.setAttribute('aria-hidden', 'true');
    section.prepend(canvas);
    return {section, canvas, ctx: canvas.getContext('2d')};
  });
  if (sections.some(item => !item.ctx)) return;
  document.body.classList.add('interactive-lines-ready');
  // Keep the original fixed gradients at rest. Only visible dark surfaces
  // need a drawing buffer while the field is moving.
  const surfaces = document.querySelectorAll(
    '.post-page,.overlap-page,.jerusalem-page,.nacht-page,.moo-subject-pattern,' +
    '.moo-physical,.moo-physical-stage,.moo-collage,.moo-detail,body>footer'
  );
  const layers = new Map();
  function projectLayers(moving) {
    const visible = [];
    for (const section of surfaces) {
      const rect = moving && section.getBoundingClientRect();
      let layer = layers.get(section);
      if (!rect || !rect.width || rect.bottom <= 0 || rect.top >= innerHeight ||
          !getComputedStyle(section).getPropertyValue('--project-lines').trim()) {
        if (layer) {
          section.classList.remove('moving-lines');
          layer.canvas.remove();
          layer.canvas.width = 0;
          layers.delete(section);
        }
        continue;
      }
      if (!layer) {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) continue;
        canvas.className = 'interactive-scanlines';
        canvas.setAttribute('aria-hidden', 'true');
        section.append(canvas);
        section.classList.add('moving-lines');
        layer = {section, canvas, ctx, dark:true};
        layers.set(section, layer);
      }
      visible.push(layer);
    }
    return visible;
  }
  let frame = 0, lastTime = 0, lastPointer = null, lastScroll = scrollY;
  let field = {x: innerWidth / 2, y: innerHeight / 2, strength: 0, phase: 0};
  function requestDraw() { if (!frame) frame = requestAnimationFrame(draw); }
  function draw(now) {
    frame = 0;
    const dt = Math.min(64, now - (lastTime || now));
    lastTime = now;
    field.strength *= Math.exp(-dt / 260);
    if (motion.matches || !fine.matches || document.hidden) field.strength = 0;
    field.phase += dt * .002;
    const active = !document.getElementById('work-view').hidden;
    const projects = projectLayers(!active && field.strength > .015);
    for (const {section, canvas, ctx, dark} of active ? sections : projects) {
      const rect = section.getBoundingClientRect();
      const top = Math.max(0, rect.top), bottom = Math.min(innerHeight, rect.bottom);
      if (bottom <= top) continue;
      const width = dark ? section.clientWidth : Math.ceil(rect.width), height = Math.ceil(bottom - top);
      const dpr = Math.min(devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(width*dpr) || canvas.height !== Math.round(height*dpr)) {
        canvas.width = Math.round(width*dpr); canvas.height = Math.round(height*dpr);
      }
      canvas.style.top = `${top - rect.top + section.scrollTop - section.clientTop}px`;
      canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      // Match the former 7px gradient spacing and its .28 opacity.
      const color = getComputedStyle(document.documentElement).getPropertyValue('--scanline').trim() || '#68705a12';
      ctx.strokeStyle = dark ? '#fff' : color;
      ctx.globalAlpha = dark ? .035 : section.id === 'work' ? .28 * .93 + (1 - .28 * .93) * .14 : .28; ctx.lineWidth = 1;
      ctx.beginPath();
      for (let y = -7; y < height + 7; y += 7) {
        const screenY = y + top;
        const base = y + ((innerHeight - top) % 7) + (dark ? -.5 : .5);
        const row = Math.round((base + top) / 7);
        const wavelength = 48 + 14 * Math.sin(row * .73);
        const rowPhase = row * 1.37;
        for (let x = 0; x <= width + 12; x += 12) {
          const dx = x + rect.left - field.x, dy = screenY - field.y;
          const falloff = Math.exp(-(dx*dx / 19000 + dy*dy / 13000));
          // Different vertical phases let neighboring lines compress and spread,
          // rather than bending together like one parallel sheet.
          const wave = .65 * Math.sin(dx / wavelength + rowPhase - field.phase)
            + .35 * Math.sin(dx / 83 - row * 1.91 + field.phase * .7);
          const offset = field.strength * falloff * wave;
          if (!x) ctx.moveTo(x, base + offset); else ctx.lineTo(x, base + offset);
        }
      }
      ctx.stroke();
    }
    if ((active || projects.length) && field.strength > .015) requestDraw();
    else {field.strength = 0; lastTime = 0;}
  }
  addEventListener('pointermove', event => {
    if (!fine.matches || motion.matches || event.pointerType === 'touch') return;
    const now = performance.now();
    if (lastPointer) {
      const speed = Math.hypot(event.clientX-lastPointer.x, event.clientY-lastPointer.y) / Math.max(8, now-lastPointer.time);
      field.strength = Math.min(4.2, field.strength + speed * .5);
    }
    field.x = event.clientX; field.y = event.clientY;
    lastPointer = {x: event.clientX, y: event.clientY, time: now};
    requestDraw();
  }, {passive: true});
  addEventListener('scroll', () => {
    if (!motion.matches && fine.matches) field.strength = Math.min(1.5, field.strength + Math.abs(scrollY-lastScroll)*.01);
    lastScroll = scrollY; requestDraw();
  }, {passive: true});
  addEventListener('resize', requestDraw);
  const detail = document.querySelector('.moo-detail');
  if (detail) {
    detail.addEventListener('scroll', requestDraw, {passive:true});
    new MutationObserver(requestDraw).observe(detail, {attributes:true, attributeFilter:['open','data-trace']});
  }
  new MutationObserver(requestDraw).observe(document.body, {attributes:true, attributeFilter:['class']});
  document.addEventListener('visibilitychange', () => {lastPointer = null; field.strength = 0; requestDraw();});
  motion.addEventListener('change', requestDraw);
  new MutationObserver(requestDraw).observe(document.getElementById('work-view'), {attributes:true, attributeFilter:['hidden']});
  requestDraw();
})();
