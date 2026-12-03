import {partitionEvents} from './event-time.mjs';
const data=window.PORTFOLIO_DATA;
const lang=document.documentElement.lang;
const tr=x=>typeof x==='string'?x:x?.[lang]||'';
const esc=x=>String(x||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let last='';
function render(){
 const groups=partitionEvents(data.events);const signature=JSON.stringify(groups);if(signature===last)return;last=signature;
 const labels=data.site.events;
 document.querySelector('.activities h2').textContent=tr(labels.title);
 const meta=e=>{const unchanged=!e.displaySnapshot||Object.entries(e.displaySnapshot).every(([key,value])=>e[key]===value);return unchanged&&tr(e.display)?tr(e.display):[e.startDate+(e.endDate&&e.endDate!==e.startDate?'–'+e.endDate:''),e.time+(e.endTime?'–'+e.endTime:''),e.venue,e.city].filter(Boolean).join(' · ');};
 const link=e=>e.officialUrl?`<a class="detail-link" href="${esc(e.officialUrl)}" target="_blank" rel="noreferrer">${esc(tr(labels.details))}</a>`:'';
 document.querySelector('.upcoming-events').innerHTML=`<span class="event-label">${esc(tr(labels.upcoming))}</span>`+(groups.upcoming.length?groups.upcoming.map(e=>`<div class="upcoming-concert"><p class="concert-date">${esc(meta(e))}</p><h3>${esc(tr(e.name))}</h3><p class="concert-type">${esc(tr(e.type))}</p><p>${esc([e.venue,e.city].filter(Boolean).join(' '))}</p>${tr(e.description)?'<p>'+esc(tr(e.description))+'</p>':''}${link(e)}</div>`).join(''):`<div class="upcoming-standby"><svg viewBox="0 0 300 20" aria-hidden="true"><path d="M0 10H137l7-6 7 12 7-6H300" fill="none" stroke="currentColor"/></svg><p>STANDBY</p><p class="standby-note">${esc(tr(labels.standby))}</p></div>`);
 const open=new Set([...document.querySelectorAll('.event-item[open]')].map(e=>e.dataset.event));
 document.querySelector('.past-events').innerHTML=`<span class="event-label">${esc(tr(labels.past))}</span>`+groups.past.map(e=>`<details name="past-events" class="event-item ${esc(e.legacyClass||'')}" data-event="${esc(e.id)}" ${open.has(e.id)?'open':''}><summary><span>${esc(tr(e.name))}</span><span>${e.startDate.slice(0,4)}</span></summary><div class="event-detail"><span>${esc(meta(e))}</span>${tr(e.description)?'<p>'+esc(tr(e.description))+'</p>':''}${link(e)}</div></details>`).join('');
 dispatchEvent(new Event('resize'));
}
render();setInterval(render,30000);addEventListener('pageshow',render);document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
