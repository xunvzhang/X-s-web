export function berlinClock(now=new Date()){
 const parts=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(now);
 const p=Object.fromEntries(parts.map(x=>[x.type,x.value]));return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
}
export function partitionEvents(events,now=new Date()){
 const clock=berlinClock(now);const visible=events.filter(e=>e.status==='published');
 const past=e=>`${e.endDate||e.startDate}T${e.endTime||'23:59'}`<clock;
 const key=e=>e.startDate+'T'+(e.time||'00:00');
 return {upcoming:visible.filter(e=>!past(e)).sort((a,b)=>key(a).localeCompare(key(b))),past:visible.filter(past).sort((a,b)=>key(b).localeCompare(key(a)))};
}
