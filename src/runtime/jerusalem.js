(() => {
  // Project content is maintained in content/works.json.
  const work=window.PORTFOLIO_DATA.works.find(w=>w.id==='ein-traum');
  if(!work)return;
  const project={...work.settings,title:work.title.toUpperCase(),description:work.description[currentLang],visualVideo:work.video.find(v=>v.id==='visual-loop').url,youtubeUrl:work.video.find(v=>v.id==='full-performance').url};
  const page = document.getElementById('ein-traum');
  if(!page)return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  page.querySelectorAll('[data-jerusalem-field]').forEach(el => {
    el.textContent = project[el.dataset.jerusalemField];
  });
  const description = page.querySelector('[data-jerusalem-description]');
  description.replaceChildren(...(project.description || 'PROJECT DESCRIPTION — COMING SOON').split(/\n\s*\n/).map(text => {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    return paragraph;
  }));
  description.classList.toggle('is-placeholder', !project.description);
  page.querySelectorAll('[data-photo]').forEach(figure => {
    const img = figure.querySelector('img');
    const placeholder = figure.querySelector('.jerusalem-placeholder');
    const src = project.photographs[figure.dataset.photo];
    const showPlaceholder = () => { img.hidden = true; placeholder.hidden = false; };
    img.addEventListener('error', showPlaceholder);
    if (src) img.src = src;
    else { img.removeAttribute('src'); showPlaceholder(); }
  });
  let heroVideo;
  if (project.visualVideo) {
    heroVideo = document.createElement('video');
    heroVideo.muted = true;
    heroVideo.loop = true;
    heroVideo.playsInline = true;
    heroVideo.preload = 'metadata';
    heroVideo.setAttribute('aria-label', 'TouchDesigner visual recording');
    heroVideo.src = project.visualVideo;
    const seekToOpening = () => {
      if (heroVideo.readyState >= 1 && heroVideo.duration > 5) heroVideo.currentTime = 5;
    };
    heroVideo.addEventListener('loadedmetadata', seekToOpening);
    const container = page.querySelector('[data-jerusalem-visual]');
    heroVideo.addEventListener('loadeddata', () => { container.querySelector('.jerusalem-placeholder').hidden = true; });
    heroVideo.addEventListener('error', () => { container.querySelector('.jerusalem-placeholder').hidden = false; });
    container.append(heroVideo);
  }
  // The empty URL leaves the placeholder intact. A supplied URL uses native click-to-play controls.
  let youtube;
  if (project.youtubeUrl) {
    try {
      const url = new URL(project.youtubeUrl);
      const host = url.hostname.replace(/^www\./, '');
      const id = host === 'youtu.be' ? url.pathname.slice(1) :
        ['youtube.com', 'youtube-nocookie.com'].includes(host) ?
        (url.searchParams.get('v') || url.pathname.match(/^\/embed\/([^/]+)/)?.[1]) : '';
      if (/^[\w-]{11}$/.test(id || '')) {
        youtube = document.createElement('iframe');
        youtube.title = 'Ein Traum von Jerusalem — full performance';
        youtube.dataset.source = `https://www.youtube-nocookie.com/embed/${id}?autoplay=0`;
        youtube.allow = 'encrypted-media; fullscreen; picture-in-picture';
        youtube.allowFullscreen = true;
        youtube.loading = 'lazy';
        page.querySelector('[data-jerusalem-youtube]').replaceChildren(youtube);
      }
    } catch { /* Keep the placeholder if the URL is not ready. */ }
  }
  const photography = page.querySelector('.jerusalem-photography');
  const photos = [...photography.querySelectorAll('.jerusalem-photo')];
  const entered = photos.map(() => 0);
  photography.classList.add('is-animated');
  const clamp = n => Math.max(0, Math.min(1, n));
  let queued = false;
  function update() {
    queued = false;
    if (page.hidden) return;
    const mobile = matchMedia('(max-width:650px)').matches;
    const sectionTop = photography.getBoundingClientRect().top;
    const progress = (innerHeight * .85 - sectionTop) / Math.min(innerHeight * .9, 700);
    photos.forEach((photo, i) => {
      // Mobile figures retain reading order and enter when each reaches the viewport.
      const naturalTop = photo.getBoundingClientRect().top - (80 * (1 - entered[i]));
      const raw = motion.matches ? 1 : mobile ?
        clamp((innerHeight * .9 - naturalTop) / Math.min(240, innerHeight * .35)) :
        clamp((progress - i * .2) / .3);
      const eased = raw * raw * (3 - 2 * raw);
      // Follow only the entrance range. Scrolling above it restores the entrance;
      // below it every image remains at its final, static position.
      entered[i] = eased;
      photo.style.setProperty('--photo-opacity', entered[i]);
      photo.style.setProperty('--photo-offset', `${80 * (1 - entered[i])}px`);
    });
  }
  function requestUpdate() {
    if (!queued && !page.hidden) { queued = true; requestAnimationFrame(update); }
  }
  let wasHidden = page.hidden;
  function syncPage() {
    const entering = wasHidden && !page.hidden;
    if (wasHidden && !page.hidden) {
      entered.fill(0);
      photos.forEach(photo => {
        photo.style.setProperty('--photo-opacity', 0);
        photo.style.setProperty('--photo-offset', '80px');
      });
    }
    wasHidden = page.hidden;
    if (heroVideo) {
      if (entering && heroVideo.readyState >= 1 && heroVideo.duration > 5) heroVideo.currentTime = 5;
      heroVideo.autoplay = !motion.matches && !page.hidden;
      if (heroVideo.autoplay) heroVideo.play().catch(() => {});
      else heroVideo.pause();
    }
    if (youtube) {
      if (page.hidden) youtube.removeAttribute('src');
      else if (!youtube.getAttribute('src')) youtube.src = youtube.dataset.source;
    }
    requestUpdate();
  }
  new MutationObserver(syncPage).observe(page, { attributes: true, attributeFilter: ['hidden'] });
  addEventListener('scroll', requestUpdate, { passive: true });
  addEventListener('resize', requestUpdate);
  motion.addEventListener('change', syncPage);
  syncPage();
})();
