// Use the same public routes and approved copy as the visible portfolio.
export function searchPages(data, origin) {
  const pages = {};
  const name = 'Xinyun Zhang';
  for (const [id, route] of Object.entries(data.routes)) {
    const work = data.works.find(w => w.id === id);
    pages[id] = {};
    for (const lang of ['de','en']) {
      const label = work?.title || data.site.navigation[id]?.[lang] || (id==='imprint' ? data.site.contact.title[lang] : '');
      const title = id==='work' || id==='about' ? name : label+' — '+name;
      const path = id==='work' ? '/' : '/'+route[lang]+'/';
      const bio = data.site.about[lang][0];
      const description = work ? [work.title, name, work.category[lang]].join(' · ')
        : (id==='about' || id==='work') ? bio
        : name+' — '+label;
      pages[id][lang] = {title, description, canonical:origin+path};
    }
  }
  return pages;
}

export function renderEntry(html, data, id, lang, esc) {
  const meta = data.search[id][lang];
  const person = {'@type':'Person',name:'Xinyun Zhang',url:data.search.about[lang].canonical};
  const schema = id==='about' ? {'@context':'https://schema.org','@type':'ProfilePage',mainEntity:person}
    : id==='work' ? {'@context':'https://schema.org','@type':'WebSite',name:person.name,url:meta.canonical,author:person} : null;
  let page = html.replace('<html lang="en">','<html lang="'+lang+'">')
    .replace('<title>Xinyun Zhang</title>','<title>'+esc(meta.title)+'</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="'+esc(meta.description)+'">\n<link rel="canonical" href="'+esc(meta.canonical)+'">'+
      (schema ? '\n<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>' : ''))
    .replace(/href="#(work|about|activities|imprint)"/g,(_,key)=>'data-route="'+key+'" href="/'+data.routes[key][lang]+'/"')
    .replace(/href="\?lang=(de|en)"/g,(_,key)=>'href="/'+data.routes[id][key]+'/"')
    .replace(/data-work-id="([^"]+)"/g,(_,key)=>'data-work-id="'+key+'" href="/'+data.routes[key][lang]+'/"');
  if (id!=='work' && id!=='activities') {
    page = page.replace('<div id="work-view">','<div id="work-view" hidden>')
      .replace(/<section id="([^"]+)"[^>]*>/g,(tag,key)=>key===id ? tag.replace(' hidden','') : tag);
  }
  const works = new Map(data.works.map(work => [work.id, work]));
  page = page.replace(/(<p[^>]* data-body-work="([^"]+)" data-body-index="(\d+)">)[\s\S]*?<\/p>/g,
    (_, tag, key, index) => tag + works.get(key).body.paragraphs[index][lang] + '</p>');
  page = page.replace(/(data-project-(label|category)="([^"]+)">)[^<]*/g, (_, tag, kind, key) => {
    const pair = kind === 'label' ? data.site.projectLabels[key] : works.get(key).category;
    return tag + esc(pair[lang]);
  });
  const jerusalem = works.get('ein-traum');
  if (jerusalem) page = page.replace('data-jerusalem-description></div>', () =>
    'data-jerusalem-description>' + jerusalem.description[lang].split(/\n\s*\n/).map(text => '<p>'+esc(text)+'</p>').join('') + '</div>');
  if (lang==='de') page=page.replace(data.site.about.en.map(p=>'<p>'+esc(p)+'</p>').join('\n'),
    data.site.about.de.map(p=>'<p>'+esc(p)+'</p>').join('\n'));
  return page.replace(/<div class="about-copy">[\s\S]*?<\/div>/, block =>
    block.replace(/<p>(.*?)<\/p>/g, (tag, text, offset) =>
      offset === block.indexOf('<p>') ? tag : '<p><span data-nosnippet>'+text+'</span></p>'));
}
