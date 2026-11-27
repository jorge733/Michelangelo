(() => {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('menu-principal');
  const navToggle = document.querySelector('.nav-toggle');
  const subToggles = document.querySelectorAll('.sub-toggle');

  // Sombra del header al hacer scroll
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Menú móvil
  const setNavOpen = (open) => {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.querySelector('.visually-hidden').textContent = open ? 'Cerrar menú' : 'Abrir menú';
    nav.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };
  navToggle.addEventListener('click', () => setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true'));

  // Submenús (clic / teclado, sin depender de hover)
  const closeSubs = (except) => subToggles.forEach((t) => {
    if (t !== except) t.setAttribute('aria-expanded', 'false');
  });
  subToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      closeSubs(toggle);
      toggle.setAttribute('aria-expanded', String(!open));
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-sub')) closeSubs();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    closeSubs();
    if (nav.classList.contains('is-open')) { setNavOpen(false); navToggle.focus(); }
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setNavOpen(false)));

  // Año del footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // Aparición suave de secciones
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const items = document.querySelectorAll('.section-head, .card, .pillar, .quote, .cta, .septenios li, .steps > li');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -60px 0px' });
    items.forEach((el) => { el.classList.add('reveal'); io.observe(el); });
  }

  // Noticias: búsqueda, filtro por año y "ver más"
  const news = document.querySelector('[data-news]');
  if (news) {
    const PAGE = 12;
    const cards = [...news.querySelectorAll('.news-card')];
    const form = news.querySelector('.news-filters');
    const search = news.querySelector('[data-news-search]');
    const year = news.querySelector('[data-news-year]');
    const count = news.querySelector('[data-news-count]');
    const empty = news.querySelector('[data-news-empty]');
    const more = news.querySelector('[data-news-more]');
    let limit = PAGE;

    const normalize = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    const texts = new Map(cards.map((c) => [c, normalize(c.dataset.text)]));

    const render = () => {
      const q = normalize(search.value.trim());
      const matches = cards.filter((c) => (!year.value || c.dataset.year === year.value) && (!q || texts.get(c).includes(q)));
      cards.forEach((c) => { c.hidden = true; });
      matches.slice(0, limit).forEach((c) => { c.hidden = false; });
      count.textContent = `${matches.length} ${matches.length === 1 ? 'noticia' : 'noticias'}`;
      empty.hidden = matches.length > 0;
      more.hidden = matches.length <= limit;
    };

    // Permite enlazar una búsqueda: /comunidad/?q=texto
    const initial = new URLSearchParams(location.search).get('q');
    if (initial) search.value = initial;

    form.hidden = false;
    form.addEventListener('submit', (e) => e.preventDefault());
    search.addEventListener('input', () => { limit = PAGE; render(); });
    year.addEventListener('change', () => { limit = PAGE; render(); });
    more.addEventListener('click', () => { limit += PAGE; render(); });
    render();
  }
})();
