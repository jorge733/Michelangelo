// Descarga las noticias desde el WordPress actual y las guarda limpias en src/data/posts.json.
// Quita el marcado de Elementor y deja solo una lista cerrada de etiquetas y atributos.
import { mkdirSync, writeFileSync } from 'node:fs';

const API = 'https://michelangelo.cl/wp-json/wp/v2/posts';
const SITE = 'https://michelangelo.cl';
const EXCLUDED = new Set(['hello-world']); // Entrada de ejemplo de WordPress
// Títulos cortados en WordPress; el texto completo está en el encabezado de la propia noticia
const TITLE_FIXES = {
  'estrenamos-nuevo-escenario-un-esfuerzo-comunitario-para-enriquecer-la-exper': 'Nuevo Escenario: Un esfuerzo comunitario para enriquecer la experiencia educativa Waldorf',
};

const KEEP = new Set(['h2', 'h3', 'h4', 'p', 'ul', 'ol', 'li', 'a', 'strong', 'b', 'em', 'i', 'br', 'blockquote', 'figure', 'figcaption', 'img', 'video', 'audio', 'source', 'iframe']);
const RENAME = { h1: 'h2', h5: 'h4', h6: 'h4' };
const INLINE = new Set(['a', 'strong', 'b', 'em', 'i', 'br']);
const VOID = new Set(['img', 'br', 'source']);
const BOUNDARY = new Set(['div', 'section', 'article', 'header', 'footer', 'main', 'aside', 'table', 'tr', 'td']);
const IFRAME_HOSTS = /^https:\/\/(www\.youtube(-nocookie)?\.com|drive\.google\.com|maps\.google\.com|open\.spotify\.com)\//;

const NAMED = { amp: '&', quot: '"', lt: '<', gt: '>', nbsp: ' ', hellip: '…', ndash: '–', mdash: '—', laquo: '«', raquo: '»' };
const decode = (s) => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&([a-z]+);/gi, (m, n) => NAMED[n] ?? m);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const norm = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/[\s​]+/g, ' ').trim();
const attr = (raw, name) => {
  const m = raw.match(new RegExp(`(?:^|\\s)${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i'));
  return m ? decode(m[2] ?? m[3] ?? '') : '';
};
const safeUrl = (u) => (/^(https?:\/\/|mailto:|tel:)/i.test(u) ? u : u.startsWith('//') ? `https:${u}` : '');
const isFilenameAlt = (a) => !a || /^(whatsapp|img[_-]?\d|dsc|screenshot|captura|dise[nñ]o sin|sin t[ií]tulo|\d{6,})/i.test(a) || /\.(jpe?g|png)$/i.test(a);
const baseName = (src) => src.replace(/-\d+x\d+(?=\.\w+$)/, '').replace(/-e\d{10,}(?=\.\w+$)/, '');
const words = (x) => x.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();

function clean(html, title) {
  const s = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|noscript|svg|form|button)\b[\s\S]*?<\/\1>/gi, '');

  const fallbackAlt = `Fotografía de la noticia: ${title}`;
  const seen = new Set();
  const out = [];
  const stack = [];
  let implicitP = false;
  const closeImplicit = () => { if (implicitP) { out.push('</p>'); implicitP = false; } };
  const inBlock = () => stack.some((t) => !INLINE.has(t));
  const openImplicit = () => { if (!inBlock() && !implicitP) { out.push('<p>'); implicitP = true; } };

  for (const m of s.matchAll(/<\/?([a-zA-Z0-9]+)\b([^>]*)>|([^<]+)/g)) {
    if (m[3] !== undefined) {
      if (/^(&nbsp;|\s|​)*$/.test(m[3])) { if (out.length) out.push(' '); continue; }
      openImplicit();
      out.push(m[3]);
      continue;
    }
    const closing = m[0][1] === '/';
    const tag = RENAME[m[1].toLowerCase()] ?? m[1].toLowerCase();
    if (!KEEP.has(tag)) {
      if (BOUNDARY.has(tag)) closeImplicit();
      continue;
    }
    if (!INLINE.has(tag)) closeImplicit();
    if (closing) {
      if (VOID.has(tag)) continue;
      const i = stack.lastIndexOf(tag);
      if (i === -1) continue;
      stack.splice(i, 1);
      out.push(`</${tag}>`);
      continue;
    }
    if (INLINE.has(tag) && tag !== 'br') openImplicit();

    const raw = m[2];
    if (tag === 'img') {
      let src = safeUrl(attr(raw, 'data-src') || attr(raw, 'src'));
      if (!src || src.includes('s.w.org/images/core/emoji')) {
        const a = attr(raw, 'alt');
        if (a) { openImplicit(); out.push(a); }
        continue;
      }
      const key = baseName(src);
      if (seen.has(key)) continue; // Elementor repite cada foto en los carruseles
      seen.add(key);
      const dim = src.match(/-(\d+)x(\d+)\.\w+$/);
      const srcset = attr(raw, 'srcset');
      let extra = '';
      if (dim && +dim[1] < 300 && !srcset) {
        extra += ` data-thumb="${esc(src)}"`; // Se comprueba después; ver upgradeThumbs
        src = src.replace(/-\d+x\d+(?=\.\w+$)/, ''); // Miniatura de carrusel: usar la foto completa
      } else {
        const w = attr(raw, 'width');
        const h = attr(raw, 'height');
        if (/^\d+$/.test(w) && /^\d+$/.test(h)) extra += ` width="${w}" height="${h}"`;
        if (srcset) extra += ` srcset="${esc(srcset)}" sizes="(max-width: 780px) 100vw, 760px"`;
      }
      const a = attr(raw, 'alt');
      closeImplicit();
      out.push(`<img src="${esc(src)}" alt="${esc(isFilenameAlt(a) ? fallbackAlt : a)}"${extra} loading="lazy" decoding="async">`);
      continue;
    }
    if (tag === 'a') {
      let href = safeUrl(attr(raw, 'href'));
      if (/\/wp-content\/uploads\/.*\.(jpe?g|png|webp|gif)$/i.test(href)) href = ''; // Enlace de lightbox
      stack.push('a');
      if (!href) { out.push('<a>'); continue; }
      if (href.startsWith(SITE) && !href.includes('/wp-content/')) href = href.slice(SITE.length) || '/';
      const external = /^https?:/.test(href);
      out.push(`<a href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ''}>`);
      continue;
    }
    if (tag === 'iframe') {
      const src = safeUrl(attr(raw, 'src') || attr(raw, 'data-src'));
      if (IFRAME_HOSTS.test(src)) {
        out.push(`<div class="embed"><iframe src="${esc(src)}" title="${esc(`Contenido incrustado: ${title}`)}" loading="lazy" allowfullscreen></iframe></div>`);
      }
      continue;
    }
    if (tag === 'video' || tag === 'audio') {
      const src = safeUrl(attr(raw, 'src'));
      out.push(`<${tag}${src ? ` src="${esc(src)}"` : ''} controls preload="metadata"${tag === 'video' ? ' playsinline' : ''}>`);
      stack.push(tag);
      continue;
    }
    if (tag === 'source') {
      const src = safeUrl(attr(raw, 'src'));
      if (src) out.push(`<source src="${esc(src)}">`);
      continue;
    }
    if (tag === 'br') { out.push('<br>'); continue; }
    out.push(`<${tag}>`);
    stack.push(tag);
  }
  closeImplicit();

  let r = out.join('')
    .replace(/<a>([\s\S]*?)<\/a>/g, '$1')
    .replace(/​/g, '')
    .replace(/&nbsp;/g, ' ');

  // Quita elementos vacíos (varias pasadas, porque pueden estar anidados)
  for (let i = 0; i < 4; i++) {
    r = r.replace(/<(p|h2|h3|h4|li|ul|ol|strong|b|em|i|a|figure|figcaption|blockquote)(\s[^>]*)?>(\s|<br>)*<\/\1>/g, '');
  }

  // Toda imagen suelta va en su propia figura
  r = r.replace(/<figure>[\s\S]*?<\/figure>|<img[^>]*>/g, (all) => (all.startsWith('<img') ? `<figure>${all}</figure>` : all));

  // Las figuras consecutivas forman una galería
  r = r.replace(/(?:<figure>(?:(?!<\/figure>)[\s\S])*<\/figure>\s*){2,}/g, (g) => `<div class="gallery">${g.trim()}</div>`);

  // El primer título suele repetir el título de la noticia
  let fullTitle = title;
  const first = r.match(/^\s*<h[234]>([\s\S]*?)<\/h[234]>/);
  if (first) {
    const h = norm(first[1]);
    if (words(h) === words(title) || words(h).startsWith(words(title))) {
      r = r.slice(first[0].length);
      if (h.length > title.length) fullTitle = h;
    }
  }
  return { html: r.replace(/\s{2,}/g, ' ').trim(), fullTitle };
}

// La foto completa de una miniatura no siempre existe: si no responde, se conserva la miniatura
async function upgradeThumbs(html) {
  const found = [...html.matchAll(/<img src="([^"]+)"([^>]*?) data-thumb="([^"]+)"/g)];
  let result = html;
  for (let i = 0; i < found.length; i += 3) {
    const checks = found.slice(i, i + 3).map(async ([all, src, rest, thumb]) => {
      const res = await fetch(decode(src), { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } }).catch(() => null);
      result = result.replace(all, `<img src="${res?.ok ? src : thumb}"${rest}`);
    });
    await Promise.all(checks);
  }
  return result;
}

// Algunas noticias enlazan imágenes que ya no existen en el servidor: se quitan
async function dropDeadImages(html) {
  const found = [...html.matchAll(/<figure><img src="([^"]+)"[^>]*><\/figure>/g)];
  let result = html;
  for (let i = 0; i < found.length; i += 3) {
    await Promise.all(found.slice(i, i + 3).map(async ([all, src]) => {
      const res = await fetch(decode(src), { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } }).catch(() => null);
      if (res?.status === 404) {
        console.warn(`Imagen inexistente quitada: ${src}`);
        result = result.replace(all, '');
      }
    }));
  }
  return result;
}

async function main() {
  const res = await fetch(`${API}?per_page=100&_embed=wp:featuredmedia&_fields=id,slug,title,date,modified,excerpt,content,_links,_embedded`, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) throw new Error(`API ${res.status}`);
  const total = res.headers.get('x-wp-total');
  if (+total > 100) console.warn(`Hay ${total} noticias: solo se descargan las primeras 100`);
  const raw = await res.json();

  const posts = raw.filter((p) => !EXCLUDED.has(p.slug)).map((p) => {
    const rawTitle = TITLE_FIXES[p.slug] ?? norm(p.title.rendered);
    const { html, fullTitle } = clean(p.content.rendered, rawTitle);
    const media = p._embedded?.['wp:featuredmedia']?.[0];
    const sizes = media?.media_details?.sizes ?? {};
    const firstImg = html.match(/<img src="([^"]+)"/)?.[1];
    let excerpt = norm(p.excerpt.rendered).replace(/\s*(\[…\]|\[\.\.\.\]|…)\s*$/, '');
    if (excerpt.toLowerCase().startsWith(rawTitle.toLowerCase())) excerpt = excerpt.slice(rawTitle.length).trim();
    if (excerpt.length > 155) excerpt = `${excerpt.slice(0, 155).replace(/\s+\S*$/, '')}…`;
    return {
      slug: p.slug,
      title: fullTitle,
      date: p.date.slice(0, 10),
      modified: p.modified.slice(0, 10),
      excerpt,
      image: media?.source_url ?? firstImg ?? null,
      thumb: sizes.medium_large?.source_url ?? sizes.medium?.source_url ?? media?.source_url ?? firstImg ?? null,
      html,
    };
  }).sort((a, b) => b.date.localeCompare(a.date));

  for (const post of posts) post.html = await dropDeadImages(await upgradeThumbs(post.html));

  mkdirSync(new URL('../src/data/', import.meta.url), { recursive: true });
  writeFileSync(new URL('../src/data/posts.json', import.meta.url), `${JSON.stringify(posts, null, 1)}\n`);
  console.log(`${posts.length} noticias guardadas`);
}

main().catch((e) => { console.error(e); process.exit(1); });
