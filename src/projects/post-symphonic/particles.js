(() => {
  const page = document.querySelector('#post-symphonic');
  if (!page) return;
  const stage = page.querySelector('.poem-stage');
  const title = page.querySelector('#post-title');
  const buttons = [...stage.querySelectorAll('button')];
  const {media: files, imageVariants = {}} = window.PORTFOLIO_DATA.works.find(w => w.id === page.id);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active, frame, last, flight;
  const clamp = t => Math.max(0, Math.min(1, t));

  function reset() {
    cancelAnimationFrame(frame);
    frame = 0;
    stage.classList.remove('dissolving');
    for (const b of buttons) b.classList.remove('sampled');
    if (active) {
      active.layer.remove();
      active.layer.width = active.source.width = 0;
    }
    active = flight = null;
  }

  function prepareImages() {
    buttons.forEach((button, i) => {
      const img = button.querySelector('img');
      if (img.hasAttribute('src')) return;
      const original = files[i];
      const variants = Object.entries(imageVariants[original] || {});
      // Reserve the layout, but never paint partially decoded scan rows.
      img.style.visibility = 'hidden';
      img.onload = async () => {
        try { await img.decode(); } catch { /* A resize may change currentSrc. */ }
        if (img.complete && img.naturalWidth) img.style.visibility = '';
      };
      img.onerror = () => {
        img.onerror = null;
        img.removeAttribute('srcset');
        img.src = original;
      };
      if (variants.length) {
        img.sizes = '(max-aspect-ratio: 4/5) 33vw, 30vw';
        img.srcset = variants.map(([width, url]) => url + ' ' + width + 'w').join(', ');
      }
      img.src = original;
    });
  }

  const card = document.querySelector('[data-work-id="post-symphonic"]');
  for (const event of ['pointerenter', 'focusin', 'pointerdown']) {
    card?.addEventListener(event, prepareImages, {once:true, passive:true});
  }
  function sync() {
    if (page.hidden) return reset();
    prepareImages();
  }

  // The unperturbed surface is the full image. Only moving cells are
  // cut out and redrawn using samples from this image's RGBA buffer.
  function sample(button) {
    if (active?.button === button) return true;
    const img = button.querySelector('img');
    if (!img.naturalWidth || reduced.matches) return false;
    reset();
    const box = img.getBoundingClientRect();
    const source = document.createElement('canvas');
    const cols = source.width = Math.min(innerWidth < 700 ? 108 : 176, Math.ceil(box.width));
    const rows = source.height = Math.round(cols * img.naturalHeight / img.naturalWidth);
    const sampler = source.getContext('2d', {willReadFrequently:true});
    sampler.drawImage(img, 0, 0, cols, rows);
    const rgba = sampler.getImageData(0, 0, cols, rows).data;
    const points = [];
    for (let i=0; i<cols*rows; i++) {
      if (!rgba[4*i+3]) continue;
      const x=i%cols, y=Math.floor(i/cols);
      points.push({x,y, dx:0,dy:0,vx:0,vy:0, seed:Math.random(), free:false});
    }
    const layer = document.createElement('canvas');
    layer.className = 'poem-dust';
    layer.setAttribute('aria-hidden','true');
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(3200000/(innerWidth*innerHeight)));
    layer.width = Math.round(innerWidth*ratio);
    layer.height = Math.round(innerHeight*ratio);
    const ctx = layer.getContext('2d');
    ctx.scale(ratio,ratio);
    document.body.append(layer);
    active = {button,img,source,layer,ctx,points,cols,rows};
    last = performance.now();
    return true;
  }

  function arrive() {
    reset();
    if (page.hidden) return;
    title.scrollIntoView({block:'start',behavior:'instant'});
    title.focus({preventScroll:true});
  }

  function launch(button, event) {
    if (flight) return;
    if (!sample(button)) return arrive();
    const box = active.img.getBoundingClientRect();
    const x = event.detail ? event.clientX-box.left : box.width/2;
    const y = event.detail ? event.clientY-box.top : box.height/2;
    const reach = Math.hypot(Math.max(x,box.width-x),Math.max(y,box.height-y));
    for (const p of active.points) {
      const u = (p.x+.5)*box.width/active.cols-x;
      const v = (p.y+.5)*box.height/active.rows-y;
      const wave = Math.sin(u*.039+v*.028)+Math.cos(v*.061-u*.013);
      p.delay = Math.max(0, .62*Math.hypot(u,v)/reach + .034*wave + .095*p.seed);
      const angle = Math.atan2(v,u) + wave*.83 + (Math.random()-.5)*3.2;
      const speed = (.13 + Math.random()**2*1.35)*Math.max(innerWidth,innerHeight);
      p.kickX = Math.cos(angle)*speed;
      p.kickY = Math.sin(angle)*speed - speed*.12;
    }
    flight = {box, start:performance.now(), from:scrollY,
      to:scrollY+title.getBoundingClientRect().top-117};
    stage.classList.add('dissolving');
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function draw(now) {
    frame = 0;
    if (page.hidden || !active) return reset();
    const {button,img,ctx,source,points,cols,rows} = active;
    const box = flight.box;
    const dt = Math.min(.035, (now-last)/1000);
    last = now;
    const t = (now-flight.start)/1000;
    if (t >= 1.95) return arrive();
    if (t > .38) {
      const k = clamp((t-.38)/1.32);
      scrollTo({top:flight.from+(flight.to-flight.from)*k*k*(3-2*k),behavior:'instant'});
    }
    const w=box.width/cols, h=box.height/rows;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    ctx.imageSmoothingEnabled=true;
    ctx.globalAlpha=1;
    if (t < .85) ctx.drawImage(img,box.left,box.top,box.width,box.height);
    button.classList.add('sampled');
    const moving=[];
    for (const p of points) {
      const x=box.left+p.x*w, y=box.top+p.y*h;
      if (t<p.delay) continue;

      if (!p.free) {
        p.free=true;
        p.vx+=p.kickX;
        p.vy+=p.kickY;
      }
      // Spatially correlated currents with individual drag and drift.
      const drag=Math.exp(-dt*(.85+p.seed*1.25));
      p.vx=p.vx*drag+dt*320*Math.sin((y+p.dy)*.019+t*3+p.seed);
      p.vy=p.vy*drag+dt*290*Math.cos((x+p.dx)*.017-t*2+p.seed);
      p.dx+=p.vx*dt;
      p.dy+=p.vy*dt;
      if (t<.85) ctx.clearRect(x,y,w+.1,h+.1);
      moving.push(p);
    }
    ctx.imageSmoothingEnabled=false;
    for (const p of moving) {
      const age=t-p.delay;
      const x=box.left+p.x*w+p.dx, y=box.top+p.y*h+p.dy;
      if (x < -w || x>innerWidth || y < -h || y>innerHeight) continue;
      ctx.globalAlpha=1-clamp((age-.32)/(.55+.35*p.seed));
      const size=1-.56*clamp(age*2);
      ctx.drawImage(source,p.x,p.y,1,1,x,y,w*size,h*size);
    }
    frame=requestAnimationFrame(draw);
  }

  for (const button of buttons) {
    button.addEventListener('click',event=>launch(button,event));
  }
  new MutationObserver(sync).observe(page,{attributes:true,attributeFilter:['hidden']});
  reduced.addEventListener('change',()=>flight ? arrive() : reset());
  window.addEventListener('resize',()=>{if (active) flight ? arrive() : reset()});
  window.addEventListener('pagehide',reset);
  window.addEventListener('wheel',()=>{if (flight) reset()},{passive:true});
  window.addEventListener('touchstart',()=>{if (flight) reset()},{passive:true});
  document.addEventListener('visibilitychange',()=>{if (document.hidden) reset()});
  sync();
})();
