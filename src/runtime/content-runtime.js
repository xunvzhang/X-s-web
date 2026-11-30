(() => {
 const data=window.PORTFOLIO_DATA;
 const lang=new URLSearchParams(location.search).get('lang')==='en'?'en':'de';
 const tr=value=>typeof value==='string'?value:value[lang];
 const put=(selector,value)=>document.querySelectorAll(selector).forEach(e=>e.textContent=tr(value));
 document.documentElement.lang=lang;
 const education=document.querySelector('.education');if(education){education.textContent=data.site.education||'';education.hidden=!data.site.education;}
 document.querySelectorAll('.generic-project').forEach(el=>{const w=data.works.find(w=>w.id===el.id);el.querySelector('.post-copy').replaceChildren(...w.description[lang].split('\n\n').map(text=>{const p=document.createElement('p');p.textContent=text;return p;}));});
 for(const [id,label] of Object.entries(data.site.navigation))put(`.desktop-nav a[href="#${id}"],#site-menu a[href="#${id}"]`,label);
 document.querySelectorAll('.about-copy p').forEach((p,i)=>p.textContent=data.site.about[lang][i]);
 put('.imprint-trigger',data.site.contact.link);put('#imprint-title',data.site.contact.title);
 document.querySelectorAll('.imprint-page-content section').forEach((section,i)=>{
  const row=data.site.contact.sections[i];section.querySelector('h2').textContent=tr(row.heading);
  const p=section.querySelector('p');p.textContent=tr(row.text);
  if(i===0){const a=document.createElement('a');a.href='mailto:'+data.site.contact.email;a.textContent=data.site.contact.email;p.prepend(a,document.createElement('br'));}
 });
 document.querySelectorAll('.project-preview').forEach(card=>{const w=data.works.find(w=>w.id===card.dataset.workId);if(w){put.call(null,`[data-work-id="${w.id}"] .project-category`,w.category);}});
 document.querySelectorAll('.language-switch [data-lang]').forEach(link=>{
  link.setAttribute('aria-current',String(link.dataset.lang===lang));
  const destination=()=>{const u=new URL(location.href);u.searchParams.set('lang',link.dataset.lang);const id=routeFromPath();u.pathname='/'+data.routes[id][link.dataset.lang]+'/';return u;};
  link.href=destination().href;
  link.addEventListener('click',e=>{e.preventDefault();sessionStorage.setItem('language-scroll',JSON.stringify({route:routeFromPath(),y:scrollY}));location.assign(destination());});
 });
 addEventListener('load',()=>{try{const raw=sessionStorage.getItem('language-scroll');sessionStorage.removeItem('language-scroll');const saved=JSON.parse(raw);if(saved?.route===routeFromPath())requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo({top:saved.y,behavior:'instant'})));}catch{}});
})();
