// Rendering adapters: new Markdown or CMS sources can feed these same records.
export const escapeHtml=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function renderMarkdown(text){
 return text.trim().split(/\n\s*\n/).map(block=>{
  const heading=/^(#{1,3})\s+([^\n]+)$/.exec(block);
  if(heading)return `<h${heading[1].length+1}>${escapeHtml(heading[2])}</h${heading[1].length+1}>`;
  if(block.split('\n').every(line=>line.startsWith('- ')))return '<ul>'+block.split('\n').map(line=>'<li>'+escapeHtml(line.slice(2))+'</li>').join('')+'</ul>';
  return '<p>'+escapeHtml(block).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/\*([^*]+)\*/g,'<em>$1</em>')+'</p>';
 }).join('\n');
}
export function renderVideo(video){
 const url=video.url;const match=/(?:youtu\.be\/|[?&]v=|\/embed\/)([\w-]{11})/.exec(url);
 if(match)return `<div class="post-video"><iframe title="${escapeHtml(video.title||'Project video')}" data-src="https://www.youtube-nocookie.com/embed/${match[1]}?autoplay=0" allow="encrypted-media; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`;
 return `<video controls playsinline preload="metadata" src="${escapeHtml(url)}" style="max-width:100%"></video>`;
}
export function renderGeneric(work,lang='en'){
 const credits=(title,values)=>values?.length?`<section><h2>${escapeHtml(title)}</h2><p>${values.map(v=>escapeHtml(typeof v==='string'?v:v.name||v.credit||'')).join('<br>')}</p></section>`:'';
 const body=work.body?.format==='markdown'?renderMarkdown(work.body.source[lang]):work.description[lang].split('\n\n').map(p=>'<p>'+escapeHtml(p)+'</p>').join('');
 return `<section id="${work.id}" class="post-page generic-project" hidden><h1>${escapeHtml(work.title)}</h1><img src="${escapeHtml(work.cover)}" alt="${escapeHtml(work.title)}" style="max-width:100%">${(work.video||[]).map(renderVideo).join('')}<div class="post-copy"><div class="generic-body">${body}</div>${credits(lang==='de'?'Zusammenarbeit':'Collaborators',work.collaborators)}${credits(lang==='de'?'Technische Unterstützung':'Technical support',work.technicalSupport)}${credits(lang==='de'?'Fotografie':'Photography',work.photography)}${credits(lang==='de'?'Aufführungen':'Performances',work.performances)}</div></section>`;
}
