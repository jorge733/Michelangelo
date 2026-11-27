// Plantilla común: <head>, menú, pie de página y componentes reutilizables.

// Dirección pública donde se publica este sitio (para canonical, Open Graph y sitemap).
export const SITE = (process.env.SITE_URL ?? 'https://colegiomichelangelo.vercel.app').replace(/\/$/, '');
// Modo demostración: aviso visible y noindex, para no confundirse con el sitio oficial. DEMO=0 lo desactiva.
export const DEMO = process.env.DEMO !== '0';
// Las fuentes de contenido usan las URL originales de WordPress; localize() las cambia por copias en /archivos/
export const UP = 'https://michelangelo.cl/wp-content/uploads';
const MEDIA_DIR = '/archivos';
export const PHONE = '+56 2 2222 9397';
export const PHONE_HREF = 'tel:+56222229397';
export const EMAIL = 'contacto@michelangelo.cl';
export const ADMISSIONS = 'admisiones@michelangelo.cl';
export const ADDRESS = 'Eliodoro Yáñez 2740, Providencia';
export const MAPS = 'https://www.google.com/maps/search/?api=1&amp;query=Eliodoro+Y%C3%A1%C3%B1ez+2740+Providencia';
export const INSTAGRAM = 'https://www.instagram.com/fundacionmichelangelo/';
export const FACEBOOK = 'https://web.facebook.com/colegiowaldorfmichelangelo';
export const FICHA_BASICA = 'https://drive.google.com/file/d/1OnQcq-cr_K2c1JU0xewpIF7wtKVilAf-/view?usp=drive_link';
export const FICHA_MEDIA = 'https://docs.google.com/document/d/1sbafniiLfSAMHbbu8RYPmQBayHc6oWGr/edit?usp=drive_link&amp;ouid=103667324847291284060&amp;rtpof=true&amp;sd=true';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const NAV = [
  { label: 'Somos', items: [
    ['/quienes-somos/', 'Quiénes somos'],
    ['/pedagogia-waldorf/', 'Pedagogía Waldorf'],
    ['/historia/', 'Historia y enfoque'],
    ['/niveles-educativos/', 'Septenios'],
    ['/nuestro-equipo/', 'Tutores'],
    ['/politicas-y-reglamentos/', 'Políticas y reglamentos'],
  ] },
  { label: 'Ciclos', items: [
    ['/casa-waldorf/', 'Casa Waldorf'],
    ['/basica/', 'Enseñanza Básica'],
    ['/media/', 'Enseñanza Media'],
  ] },
  { label: 'Admisión 2027', items: [
    ['/admision/', 'Proceso de admisión'],
    ['/matricula-2026/', 'Matrícula 2027'],
  ] },
  { label: 'Comunidad', items: [
    ['/comunidad/', 'Noticias del colegio'],
    ['/noticias/', 'Michelangelo en prensa'],
    ['/podcast/', 'Podcast'],
  ] },
  { href: '/contacto/', label: 'Contacto' },
];

const current = (href, path) => (href === path ? ' aria-current="page"' : '');

function header(path) {
  const entries = NAV.map((entry) => {
    if (entry.href) return `<li><a href="${entry.href}"${current(entry.href, path)}>${entry.label}</a></li>`;
    const active = entry.items.some(([href]) => href === path);
    const links = entry.items.map(([href, label]) => `<li><a href="${href}"${current(href, path)}>${label}</a></li>`).join('');
    return `<li class="has-sub"><button class="sub-toggle${active ? ' is-active' : ''}" aria-expanded="false">${entry.label}</button><ul class="sub-menu">${links}</ul></li>`;
  }).join('\n          ');
  return `<header class="site-header" id="top">
    <div class="container header-inner">
      <a class="brand" href="/">
        <img src="${UP}/2024/10/LOGO-MICHELANGELO-150x150.png" alt="" width="48" height="48">
        <span class="brand-text">Michelangelo<small>Pedagogía Waldorf</small></span>
      </a>
      <button class="nav-toggle" aria-expanded="false" aria-controls="menu-principal">
        <span class="nav-toggle-bar" aria-hidden="true"></span>
        <span class="visually-hidden">Abrir menú</span>
      </button>
      <nav class="main-nav" id="menu-principal" aria-label="Principal">
        <ul class="nav-list">
          ${entries}
          <li><a class="btn btn-primary btn-sm" href="/admision/">Postula</a></li>
        </ul>
      </nav>
    </div>
  </header>`;
}

const footer = `<footer class="site-footer">
    <div class="container footer-grid">
      <div>
        <p class="footer-brand">Colegio Michelangelo<br><span>Pedagogía Waldorf</span></p>
        <address class="footer-contact">
          <a href="${PHONE_HREF}">${PHONE}</a><br>
          <a href="mailto:${EMAIL}">${EMAIL}</a><br>
          <a href="${MAPS}" target="_blank" rel="noopener">${ADDRESS}</a>
        </address>
        <ul class="social">
          <li><a href="${INSTAGRAM}" target="_blank" rel="noopener">Instagram</a></li>
          <li><a href="${FACEBOOK}" target="_blank" rel="noopener">Facebook</a></li>
        </ul>
      </div>
      <nav class="footer-nav" aria-label="Pie de página">
        ${NAV.filter((e) => e.items).map((e) => `<div><p class="footer-title">${e.label}</p><ul>${e.items.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ul></div>`).join('\n        ')}
      </nav>
      <p class="copyright">${DEMO ? 'Sitio de demostración de un rediseño; no es el sitio oficial del colegio. ' : ''}Textos e imágenes © <span id="year">${new Date().getFullYear()}</span> Fundación Michelangelo. Colegio Waldorf en Providencia, Santiago de Chile.</p>
    </div>
  </footer>`;

const schoolLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'School',
  name: 'Colegio Michelangelo Pedagogía Waldorf',
  url: `${SITE}/`,
  logo: absoluteMedia(`${UP}/2024/10/LOGO-MICHELANGELO-300x300.png`),
  image: absoluteMedia(DEFAULT_IMAGE),
  telephone: '+56222229397',
  email: EMAIL,
  foundingDate: '2017',
  address: { '@type': 'PostalAddress', streetAddress: 'Eliodoro Yáñez 2740', addressLocality: 'Providencia', addressRegion: 'Región Metropolitana', addressCountry: 'CL' },
  sameAs: [INSTAGRAM, FACEBOOK],
});

/* ---------- Archivos locales ---------- */

// Ruta del archivo local (sin dominio ni parámetros) para una URL de WordPress
export const mediaPath = (url) => `${MEDIA_DIR}/${url.slice(UP.length + 1).split(/[?#]/)[0]}`;
// Archivos convertidos al optimizar (p. ej. PNG fotográficos a JPG): ruta original → ruta final
let mediaMap = {};
export const setMediaMap = (map) => { mediaMap = map; };
const finalPath = (p) => mediaMap[p] ?? p;
// Todo lo que el sitio usa de /archivos/; scripts/fetch-media.mjs descarga lo que falte
export const usedMedia = new Set();

const UP_RE = /https?:\/\/(?:www\.)?michelangelo\.cl\/wp-content\/uploads\/[^"'\s,)<>\\]+/g;

// De un srcset de WordPress se queda con una sola versión, la más cercana a 1024 px de ancho
const pickFromSrcset = (srcset, fallback) => {
  const options = srcset.split(',').map((s) => s.trim().split(/\s+/)).filter(([u, w]) => u && /^\d+w$/.test(w)).map(([u, w]) => [u, parseInt(w, 10)]);
  if (!options.length) return fallback;
  const big = options.filter(([, w]) => w >= 1024).sort((a, b) => a[1] - b[1]);
  return (big[0] ?? options.sort((a, b) => b[1] - a[1])[0])[0];
};

export function localize(html) {
  return html
    .replace(/<img\b([^>]*?)\ssrc="([^"]+)"([^>]*?)\ssrcset="([^"]+)"(?:\s+sizes="[^"]*")?/g, (all, pre, src, mid, srcset) => {
      const chosen = pickFromSrcset(srcset.replace(/&amp;/g, '&'), src);
      const clean = `${pre} src="${chosen}"${mid}`.replace(/\s(width|height)="\d+"/g, '');
      return `<img${clean}`;
    })
    .replace(UP_RE, (url) => {
      const p = finalPath(decodeURI(mediaPath(url.replace(/&amp;/g, '&'))));
      usedMedia.add(p);
      return encodeURI(p);
    })
    // Búsquedas del WordPress (/?s=...) pasan al buscador de noticias
    .replace(/href="\/\?s=([^"]*)"/g, (all, q) => `href="/comunidad/?q=${q.replace(/\+/g, '%20')}"`);
}

// Las rutas internas se escriben como "/ruta/" y aquí pasan a relativas,
// para que el sitio funcione tanto en un dominio propio como en una subcarpeta de GitHub Pages.
const prefixFor = (path) => {
  const depth = path.split('/').filter(Boolean).length;
  return depth ? '../'.repeat(depth) : './';
};
export const relativize = (html, path) => html.replace(/(href|src)="\/(?!\/)/g, `$1="${prefixFor(path)}`);

// Para metadatos que exigen una URL absoluta (og:image, datos estructurados)
const absoluteMedia = (url) => {
  if (!url?.startsWith(UP)) return url;
  const p = finalPath(decodeURI(mediaPath(url)));
  usedMedia.add(p);
  return `${SITE}${encodeURI(p)}`;
};
const DEFAULT_IMAGE = `${UP}/2024/11/frontis-michealngelo-e1730746760133-768x621.jpg`;

export function page({ path, title, description, image, body, type = 'website', ld, home = false }) {
  const fullTitle = home ? title : `${title} · Colegio Michelangelo`;
  const ogImage = absoluteMedia(image ?? DEFAULT_IMAGE);
  if (ld?.image) ld.image = absoluteMedia(ld.image);
  if (ld?.publisher?.logo?.url) ld.publisher.logo.url = absoluteMedia(ld.publisher.logo.url);
  const data = ld ? [schoolLd(), ld] : [schoolLd()];
  const html = `<!doctype html>
<html lang="es-CL">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(fullTitle)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${SITE}${path}">
  <meta name="theme-color" content="#1C244B">${DEMO ? '\n  <meta name="robots" content="noindex, nofollow">' : ''}
  <meta property="og:locale" content="es_CL">
  <meta property="og:type" content="${type}">
  <meta property="og:site_name" content="Colegio Michelangelo">
  <meta property="og:title" content="${esc(fullTitle)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE}${path}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${UP}/2024/10/LOGO-MICHELANGELO-150x150.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&amp;family=Nunito+Sans:wght@400;600;700&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/styles.css">
  <link rel="stylesheet" href="/assets/pages.css">
  <script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
</head>
<body>
  <a class="skip-link" href="#contenido">Saltar al contenido</a>
  ${DEMO ? '<p class="demo-bar"><span class="container"><strong>Sitio de demostración.</strong> Propuesta de rediseño; no es el sitio oficial del Colegio Michelangelo.</span></p>' : ''}
  ${header(path)}
  <main id="contenido">
${body}
  </main>
  ${footer}
  <script src="/assets/main.js" defer></script>
</body>
</html>
`;
  return relativize(localize(html), path);
}

// Página de reemplazo para una URL antigua
export function redirect(path, to, label) {
  return relativize(`<!doctype html>
<html lang="es-CL">
<head>
  <meta charset="utf-8">
  <title>${esc(label)} · Colegio Michelangelo</title>
  <link rel="canonical" href="${SITE}${to}">
  <meta http-equiv="refresh" content="0; url=${prefixFor(path)}${to.slice(1)}">
  <meta name="robots" content="noindex">
</head>
<body><p>Esta página se trasladó a <a href="${to}">${esc(label)}</a>.</p></body>
</html>
`, path);
}

/* Componentes */
export const crumbs = (items) => `<nav class="crumbs" aria-label="Ruta de navegación"><ol><li><a href="/">Inicio</a></li>${items.map(([href, label]) => (href ? `<li><a href="${href}">${label}</a></li>` : `<li aria-current="page">${label}</li>`)).join('')}</ol></nav>`;

export const pageHero = ({ trail, eyebrow, title, lead, image, alt = '', actions = '', poster = false }) => `    <section class="page-hero${image ? ' has-media' : ''}${poster ? ' has-poster' : ''}">
      <div class="container">
        ${crumbs(trail)}
        <div class="page-hero-grid">
          <div>
            ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
            <h1>${title}</h1>
            ${lead ? `<p class="lead">${lead}</p>` : ''}
            ${actions ? `<div class="hero-actions">${actions}</div>` : ''}
          </div>
          ${image ? `<figure class="page-hero-media"><img src="${image}" alt="${esc(alt)}" fetchpriority="high"></figure>` : ''}
        </div>
      </div>
    </section>`;

export const admissionCta = (title = 'Ven a conocernos', text = 'El proceso de Admisión 2027 está abierto. Escríbenos y resolvemos tus dudas sobre el proceso y los cupos de cada curso.', { poster = false } = {}) => `    <section class="section" aria-labelledby="cta-title">
      <div class="container cta${poster ? ' cta-poster' : ''}">
        ${poster ? `<img src="${UP}/2026/10/Admision_2027-1024x1024.jpeg" alt="Afiche: Proceso Admisión 2027 abierto" loading="lazy">
        ` : ''}<div>
          <p class="eyebrow">Admisión 2027</p>
          <h2 id="cta-title">${title}</h2>
          <p>${text}</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="/admision/">Ver proceso de admisión</a>
            <a class="btn btn-ghost" href="mailto:${ADMISSIONS}">Escríbenos</a>
          </div>
        </div>
        <address class="contact-list">
          <a href="${PHONE_HREF}"><span class="contact-label">Teléfono</span>${PHONE}</a>
          <a href="mailto:${ADMISSIONS}"><span class="contact-label">Admisiones</span>${ADMISSIONS}</a>
          <a href="${MAPS}" target="_blank" rel="noopener"><span class="contact-label">Dirección</span>${ADDRESS}</a>
        </address>
      </div>
    </section>`;

const DATE_FMT = new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
export const formatDate = (iso) => DATE_FMT.format(new Date(`${iso}T00:00:00Z`));

export const newsCard = (post, { headingLevel = 3 } = {}) => {
  const h = `h${headingLevel}`;
  const thumb = post.thumb
    ? `<img src="${esc(post.thumb)}" alt="" loading="lazy" decoding="async">`
    : '<div class="news-card-placeholder" aria-hidden="true"></div>';
  return `<li class="news-card" data-year="${post.date.slice(0, 4)}" data-text="${esc(`${post.title} ${post.excerpt}`.toLowerCase())}">
            ${thumb}
            <div class="news-card-body">
              <time datetime="${post.date}">${formatDate(post.date)}</time>
              <${h}><a class="stretched" href="/${post.slug}/">${esc(post.title)}</a></${h}>
              <p>${esc(post.excerpt)}</p>
            </div>
          </li>`;
};
