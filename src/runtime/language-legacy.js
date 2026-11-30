window.setPortfolioLanguage=()=>{const de=new URLSearchParams(location.search).get('lang')!=='en',nav=de?['Arbeiten','Veranstaltungen']:['Work','Events'],eventTitle=de?'VERANSTALTUNGEN':'EVENTS',bio=[window.SITE_COPY["copy_001"],window.SITE_COPY["copy_002"],window.SITE_COPY["copy_003"]];document.querySelectorAll('.desktop-nav a,#site-menu nav a').forEach((a,i)=>a.textContent=nav[i%2]);const heading=document.querySelector('.activities .section-top h2');if(heading)heading.textContent=eventTitle;const date=document.querySelector('.event-date');if(date)date.innerHTML='SAT, 10 OCT 2026<br>12–19 UHR';const eventNames=[de?window.SITE_COPY["copy_004"]:'Klang und Realität Open Day','MKULTRA Sound','CAFA Graduation Exhibition','Group Graduation Exhibition','Fifth Box Theatre Performance','CAFA Graduation Gala','Midsummer Yeah Dream Concert'],eventYears=['2026','2026','2025','2024','2024','2023','2023'];document.querySelectorAll('.event-item').forEach((item,i)=>{const name=item.querySelector('summary span:first-child'),year=item.querySelector('summary span:last-child');if(name&&eventNames[i])name.textContent=eventNames[i];if(year&&eventYears[i])year.textContent=eventYears[i]});document.querySelectorAll('.about-copy p').forEach((p,i)=>p.textContent=bio[i]);document.querySelectorAll('.language-switch [data-lang]').forEach(b=>b.setAttribute('aria-current',String((b.dataset.lang==='de')===de)));document.documentElement.lang=de?'de':'en'};window.setPortfolioLanguage();

const originalLanguage=window.setPortfolioLanguage;
window.setPortfolioLanguage=()=>{originalLanguage();if(document.documentElement.lang!=='de')return;
const set=(s,t)=>{const e=document.querySelector(s);if(e)e.textContent=t};
[window.SITE_COPY["copy_005"], window.SITE_COPY["copy_006"], window.SITE_COPY["copy_007"]].forEach((t,i)=>set('.about-copy p:nth-child('+(i+1)+')',t));
set('.imprint-trigger','Kontakt');set('#imprint-title','KONTAKT');
const headings=['Kontakt','Urheberrecht & Medien','Externe Inhalte','Typografie'];
const paragraphs=['',window.SITE_COPY["copy_008"],window.SITE_COPY["copy_009"],window.SITE_COPY["copy_010"]];
document.querySelectorAll('.imprint-page-content section').forEach((e,i)=>{e.querySelector('h2').textContent=headings[i];if(i)e.querySelector('p').textContent=paragraphs[i];else{const p=e.querySelector('p'),a=p.querySelector('a');p.replaceChildren(a,document.createElement('br'),document.createTextNode(window.SITE_COPY["copy_011"]));}});
document.querySelectorAll(window.SITE_COPY["copy_012"]).forEach(e=>e.textContent='Termine');
set('.activities h2','Termine');set('.upcoming-events .event-label','Kommende Termine');set('.past-events .event-label','Vergangene Termine');set('.standby-note','Derzeit keine Termine.');set('.concert-date','19 DEZ 2026 · 19:00');set('.concert-type','Abschlusskonzert');
const names=[window.SITE_COPY["copy_013"],'MKULTRA Sound','CAFA-Abschlussausstellung','Ausstellung der Gruppenprojekte','Performance im Fifth Box Theatre','CAFA-Abschlussgala','Midsummer Yeah Dream – Konzert'];
const details=['',window.SITE_COPY["copy_014"],'Ausstellung „Post-Symphonic Poem“','Gruppenprojekt: Moo(?)','Musicalaufführung: Mozart!',window.SITE_COPY["copy_015"],'Intro – „Return“'];
document.querySelectorAll('.event-item').forEach((e,i)=>{e.querySelector('summary span').textContent=names[i];const p=e.querySelector('.event-detail p');if(p)p.textContent=details[i]});
document.querySelectorAll('.event-detail .detail-link').forEach(e=>e.textContent='Details');
};window.setPortfolioLanguage();

document.querySelectorAll('.language-switch [data-lang]').forEach(link=>{
 const target=new URL(location.href);target.searchParams.set('lang',link.dataset.lang);link.href=target.href;
 link.addEventListener('click',event=>{event.preventDefault();const url=new URL(location.href);url.searchParams.set('lang',link.dataset.lang);const en=link.dataset.lang==='en';if(['/termine/','/events/'].includes(url.pathname))url.pathname=en?'/events/':'/termine/';if(['/kontakt/','/contact/'].includes(url.pathname))url.pathname=en?'/contact/':'/kontakt/';sessionStorage.setItem('language-scroll',JSON.stringify({hash:location.hash,y:scrollY}));location.assign(url.href)});
});
addEventListener('load',()=>{const raw=sessionStorage.getItem('language-scroll');if(!raw)return;sessionStorage.removeItem('language-scroll');try{const saved=JSON.parse(raw);if(saved.hash===location.hash)requestAnimationFrame(()=>requestAnimationFrame(()=>scrollTo({top:saved.y,behavior:'instant'})))}catch{}});
