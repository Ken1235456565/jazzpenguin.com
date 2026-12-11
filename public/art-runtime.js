(() => {
  const root = document.querySelector('[data-kennie-prototype]');
  if (!root) return;
  const catalog = root.querySelector('[data-art-catalog]');
  const gallery = root.querySelector('[data-art-project]');
  const preview = root.querySelector('[data-art-preview]');
  if (!catalog && !gallery && !preview) return;
  const host = 'https://jazzpenguin-com.vercel.app';
  const text = (tag, value, className) => {
    const element = document.createElement(tag);
    element.textContent = value;
    if (className) element.className = className;
    return element;
  };
  const safe = value => {
    const url = new URL(value, location.origin);
    if (url.protocol !== 'https:') throw new Error('HTTPS required');
    return url.href;
  };
  function imageElement(image, lazy = true) {
    const element = document.createElement('img');
    element.src = safe(image.thumbnail || image.src);
    element.alt = image.alt || '';
    element.loading = lazy ? 'lazy' : 'eager';
    element.decoding = 'async';
    if (image.width && image.height) { element.width = image.width; element.height = image.height; }
    return element;
  }
  function projectCard(project) {
    const card = document.createElement('article');
    card.className = 'k-card';
    card.dataset.artItem = '';
    card.dataset.artProjectCard = project.slug;
    const link = document.createElement('a');
    link.className = 'k-art-project-link';
    link.href = safe(project.url);
    const media = document.createElement('span');
    media.className = 'k-art-media k-card-media';
    media.append(imageElement({src: project.cover, alt: project.title}));
    link.append(media, text('p', project.medium, 'k-meta'), text('h3', project.title), text('p', project.description || '', 'k-card-summary'));
    card.append(link);
    return card;
  }
  function setupCatalog(projects) {
    const medium = catalog.querySelector('[data-art-filter="medium"]');
    const search = catalog.querySelector('[data-art-search]');
    const sort = catalog.querySelector('[data-art-sort]');
    const grid = catalog.querySelector('[data-art-project-grid]');
    const empty = catalog.querySelector('[data-art-filter-empty]');
    const categories = [...new Set(['Painting', 'Music', 'Animation', 'Sculpture', 'Virtual Art', 'Photography', 'Mixed Media', ...projects.map(project => project.medium)])];
    medium.replaceChildren(new Option('All media', 'all'), ...categories.map(name => new Option(name, name)));
    function read() {
      const query = new URLSearchParams(location.search);
      medium.value = categories.includes(query.get('medium')) ? query.get('medium') : 'all';
      search.value = query.get('q') || '';
      sort.value = query.get('sort') === 'title' ? 'title' : 'featured';
    }
    function render(update = false) {
      const term = search.value.trim().toLocaleLowerCase();
      const result = projects.filter(project => (medium.value === 'all' || project.medium === medium.value || project.tags?.includes(medium.value)) &&
        (!term || [project.title, project.description, project.medium, ...(project.tags || [])].join(' ').toLocaleLowerCase().includes(term)));
      if (sort.value === 'title') result.sort((a,b) => a.title.localeCompare(b.title));
      grid.replaceChildren(...result.map(projectCard));
      catalog.querySelector('[data-art-result-count]').textContent = `${result.length} ${result.length === 1 ? 'project' : 'projects'}`;
      empty.hidden = result.length > 0;
      if (update) {
        const url = new URL(location.href);
        for (const [key, value, fallback] of [['medium', medium.value, 'all'], ['q', search.value.trim(), ''], ['sort', sort.value, 'featured']]) {
          if (value === fallback) url.searchParams.delete(key); else url.searchParams.set(key, value);
        }
        history.replaceState(null, '', url.pathname + url.search + url.hash);
      }
    }
    medium.addEventListener('change', () => render(true));
    search.addEventListener('input', () => render(true));
    sort.addEventListener('change', () => render(true));
    catalog.querySelectorAll('[data-art-clear]').forEach(button => button.addEventListener('click', () => { medium.value = 'all'; search.value = ''; sort.value = 'featured'; render(true); }));
    addEventListener('popstate', () => { read(); render(); });
    read(); render();
  }
  function setupGallery(project) {
    const figures = project.gallery.map(image => {
      const figure = document.createElement('figure');
      figure.id = image.id;
      figure.className = 'k-artwork-figure';
      figure.tabIndex = -1;
      const link = document.createElement('a');
      link.className = 'k-image-open';
      link.href = safe(image.src);
      link.dataset.lightbox = link.href;
      link.setAttribute('aria-label', 'Enlarge image: ' + image.alt);
      link.append(imageElement(image));
      figure.append(link, text('figcaption', image.caption || image.alt, 'k-meta'));
      return figure;
    });
    gallery.replaceChildren(...figures);
    const count = root.querySelector('[data-art-image-count]');
    if (count) count.textContent = project.gallery.length + ' images';
    setupViewer();
    function revealHash() {
      if (!location.hash.startsWith('#artwork-')) return;
      const target = document.getElementById(location.hash.slice(1));
      if (target && gallery.contains(target)) target.scrollIntoView({block: 'start'});
    }
    requestAnimationFrame(revealHash);
    addEventListener('hashchange', revealHash);
  }
  function setupViewer() {
    const dialog = root.querySelector('.k-lightbox');
    if (!dialog || dialog.dataset.ready) return;
    dialog.dataset.ready = 'true';
    const query = selector => dialog.querySelector(selector);
    const image = query('img'), zoom = query('[data-lb-zoom]'), view = query('.k-lightbox-view');
    let index = 0, opener, overflow, items = [];
    function reset() { dialog.classList.remove('k-zoomed'); zoom.textContent = 'Zoom in'; zoom.setAttribute('aria-pressed', 'false'); view.scrollTop = view.scrollLeft = 0; }
    function show(next) {
      index = (next + items.length) % items.length; reset();
      const item = items[index]; image.alt = item.alt; image.src = item.src;
      query('[data-lb-status]').textContent = 'Loading image…';
      query('.k-lightbox-caption').textContent = item.caption;
      query('[data-lb-count]').textContent = `${index + 1} / ${items.length}`;
      query('[data-lb-prev]').hidden = query('[data-lb-next]').hidden = items.length < 2;
    }
    gallery.addEventListener('click', event => {
      const link = event.target.closest('[data-lightbox]');
      if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
      event.preventDefault(); opener = link;
      const links = [...gallery.querySelectorAll('[data-lightbox]')];
      items = links.map(element => ({src: element.dataset.lightbox, alt: element.querySelector('img').alt, caption: element.closest('figure').querySelector('figcaption').textContent}));
      overflow = document.documentElement.style.overflow;
      show(links.indexOf(link)); dialog.showModal(); document.documentElement.style.overflow = 'hidden'; query('[data-lb-close]').focus();
    });
    query('[data-lb-close]').onclick = () => dialog.close();
    query('[data-lb-prev]').onclick = () => show(index - 1);
    query('[data-lb-next]').onclick = () => show(index + 1);
    zoom.onclick = () => { const on = dialog.classList.toggle('k-zoomed'); zoom.textContent = on ? 'Fit image' : 'Zoom in'; zoom.setAttribute('aria-pressed', String(on)); };
    image.onclick = () => zoom.click();
    image.onload = () => query('[data-lb-status]').textContent = '';
    image.onerror = () => query('[data-lb-status]').textContent = 'Image could not be loaded.';
    dialog.addEventListener('close', () => { document.documentElement.style.overflow = overflow || ''; reset(); opener?.focus({preventScroll: true}); });
    dialog.addEventListener('keydown', event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); show(index + (event.key === 'ArrowRight' ? 1 : -1)); } });
    dialog.addEventListener('click', event => { if (event.target === view || event.target === dialog) dialog.close(); });
  }
  function setupPreview(projects) {
    const queue = preview.querySelector('[data-art-queue]');
    const rail = preview.querySelector('[data-art-queue-rail]');
    const track = preview.querySelector('[data-art-queue-track]');
    const images = projects.filter(project => project.medium === 'Painting' || project.tags?.includes('Painting')).flatMap(project => project.gallery.filter(image => image.homepage !== false).map(image => ({...image, project})));
    if (!images.length) { preview.dataset.artState = 'empty'; return; }
    preview.querySelector('[data-art-preview-empty]')?.remove();
    const makeGroup = clone => {
      const group = document.createElement('div'); group.className = 'k-art-queue-group';
      if (clone) group.setAttribute('aria-hidden', 'true');
      images.forEach(image => {
        const link = document.createElement('a'); link.className = 'k-art-queue-item';
        const url = new URL(safe(image.project.url)); url.hash = image.id;
        link.href = url.href; link.title = image.project.title + ' — ' + image.alt;
        link.setAttribute('aria-label', image.project.title + ' — ' + image.alt);
        if (clone) link.tabIndex = -1;
        link.append(imageElement(image)); group.append(link);
      });
      return group;
    };
    const middle = makeGroup(false);
    track.replaceChildren(makeGroup(true), middle, makeGroup(true));
    let cycle = 0, hovered = false, focused = false, manualPause = false, previousTime = 0, accumulator = 0, visible = true;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    function size() { cycle = middle.getBoundingClientRect().width; rail.scrollLeft = cycle; accumulator = 0; }
    new ResizeObserver(size).observe(middle); size();
    rail.addEventListener('scroll', () => { if (!cycle) return; if (rail.scrollLeft >= cycle * 2) rail.scrollLeft -= cycle; else if (rail.scrollLeft < cycle * .35) rail.scrollLeft += cycle; }, {passive: true});
    queue.addEventListener('mouseenter', () => hovered = true);
    queue.addEventListener('mouseleave', () => hovered = false);
    queue.addEventListener('focusin', () => focused = true);
    queue.addEventListener('focusout', () => requestAnimationFrame(() => focused = queue.contains(document.activeElement)));
    function skip(direction) { const step = middle.querySelector('a').getBoundingClientRect().width + 20; rail.scrollBy({left: direction * step, behavior: reduced.matches ? 'instant' : 'smooth'}); }
    queue.querySelector('[data-art-queue-prev]').onclick = () => skip(-1);
    queue.querySelector('[data-art-queue-next]').onclick = () => skip(1);
    const toggle = queue.querySelector('[data-art-queue-toggle]');
    toggle.onclick = () => { manualPause = !manualPause; toggle.textContent = manualPause ? 'Play' : 'Pause'; toggle.setAttribute('aria-pressed', String(manualPause)); };
    rail.addEventListener('keydown', event => { if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') { event.preventDefault(); skip(event.key === 'ArrowRight' ? 1 : -1); } });
    new IntersectionObserver(entries => visible = entries[0].isIntersecting).observe(queue);
    function tick(time) {
      const elapsed = previousTime ? Math.min((time - previousTime) / 1000, .05) : 0; previousTime = time;
      if (visible && !document.hidden && !hovered && !focused && !manualPause && !reduced.matches && !queue.closest('[hidden]') && cycle > 0) {
        accumulator += elapsed * 70;
        if (accumulator >= 1) { const pixels = Math.floor(accumulator); rail.scrollLeft += pixels; accumulator -= pixels; }
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    preview.dataset.artState = 'ready';
  }
  if (preview) {
    const tabs = [...preview.querySelectorAll('[data-art-preview-tab]')];
    function select(name, focus = false) { tabs.forEach(tab => { const active = tab.dataset.artPreviewTab === name; tab.setAttribute('aria-selected', String(active)); tab.tabIndex = active ? 0 : -1; if (active && focus) tab.focus(); }); preview.querySelectorAll('[data-art-preview-panel]').forEach(panel => panel.hidden = panel.dataset.artPreviewPanel !== name); }
    tabs.forEach((tab, index) => { tab.onclick = () => select(tab.dataset.artPreviewTab); tab.onkeydown = event => { if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) { event.preventDefault(); const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (index + 1) % tabs.length; select(tabs[next].dataset.artPreviewTab, true); } }; });
    select('images');
  }
  fetch(host + '/art-index.json', {cache: 'no-cache'}).then(response => { if (!response.ok) throw new Error('Art index unavailable'); return response.json(); }).then(data => {
    if (data.version !== 1 || !Array.isArray(data.projects)) throw new Error('Invalid art index');
    if (catalog) setupCatalog(data.projects);
    if (gallery) { const project = data.projects.find(item => item.slug === gallery.dataset.artProject); if (project) setupGallery(project); }
    if (preview) setupPreview(data.projects);
    root.dataset.artRefresh = 'current';
  }).catch(() => { root.dataset.artRefresh = 'fallback'; if (gallery) setupViewer(); });
})();
