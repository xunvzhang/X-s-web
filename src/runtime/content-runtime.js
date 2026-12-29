(() => {
 const data=window.PORTFOLIO_DATA;
 const lang=selectedLanguage;
 const tr=value=>typeof value==='string'?value:value[lang];
 const put=(selector,value)=>document.querySelectorAll(selector).forEach(e=>e.textContent=tr(value));
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-body-work]').forEach(el=>{const work=data.works.find(w=>w.id===el.dataset.bodyWork);const body=work?.body?.paragraphs?.[Number(el.dataset.bodyIndex)];if(body)el.innerHTML=body[lang];});
 const education=document.querySelector('.education');if(education){education.textContent=data.site.education||'';education.hidden=!data.site.education;}
 document.querySelectorAll('.generic-project').forEach(el=>{const w=data.works.find(w=>w.id===el.id);const template=document.createElement('template');template.innerHTML=w.rendered[lang];el.replaceChildren(...template.content.firstElementChild.childNodes);});
 function syncGenericVideos(){document.querySelectorAll('.generic-project').forEach(page=>page.querySelectorAll('iframe[data-src]').forEach(frame=>{if(page.hidden)frame.removeAttribute('src');else if(!frame.getAttribute('src'))frame.src=frame.dataset.src;}));}document.querySelectorAll('.generic-project').forEach(page=>new MutationObserver(syncGenericVideos).observe(page,{attributes:true,attributeFilter:['hidden']}));syncGenericVideos();
 for(const [id,label] of Object.entries(data.site.navigation))put(`.desktop-nav a[data-route="${id}"],#site-menu a[data-route="${id}"]`,label);
 document.querySelector('.about-copy').replaceChildren(...data.site.about[lang].map((text,index)=>{
   const p=document.createElement('p');
   const target=index ? p.appendChild(document.createElement('span')) : p;
   if(index) target.setAttribute('data-nosnippet','');
   target.textContent=text;
   return p;
 }));
 put('.imprint-trigger',data.site.contact.link);put('#imprint-title',data.site.contact.title);
 document.querySelectorAll('.imprint-page-content section').forEach((section,i)=>{
  const row=data.site.contact.sections[i];section.querySelector('h2').textContent=tr(row.heading);
  const p=section.querySelector('p');p.textContent=tr(row.text);
  if(i===0){const a=document.createElement('a');a.href='mailto:'+data.site.contact.email;a.textContent=data.site.contact.email;p.prepend(a,document.createElement('br'));}
 });
 document.querySelectorAll('[data-project-category]').forEach(el=>{
   const work=data.works.find(w=>w.id===el.dataset.projectCategory);
   if(work) el.textContent=tr(work.category);
 });
 document.querySelectorAll('[data-project-label]').forEach(el=>{
   // The live photo caption has venue and credit spans after the label.
   el.firstChild.textContent=tr(data.site.projectLabels[el.dataset.projectLabel]);
 });
 document.querySelectorAll('.language-switch [data-lang]').forEach(link=>{
  link.setAttribute('aria-current',String(link.dataset.lang===lang));
  const destination=()=>{const u=new URL(location.href);u.searchParams.delete('lang');const id=routeFromPath();u.pathname='/'+data.routes[id][link.dataset.lang]+'/';return u;};
  link.href=destination().href;
  link.addEventListener('click',e=>{e.preventDefault();try{localStorage.setItem('portfolio-language',link.dataset.lang);}catch{}sessionStorage.setItem('language-scroll',JSON.stringify({route:routeFromPath(),y:scrollY}));location.assign(destination());});
 });
 addEventListener('load',()=>{try{const raw=sessionStorage.getItem('language-scroll');sessionStorage.removeItem('language-scroll');const saved=JSON.parse(raw);if(saved?.route===routeFromPath())requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo({top:saved.y,behavior:'instant'})));}catch{}});
})();
