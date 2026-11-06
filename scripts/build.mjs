// Genera el sitio estático en docs/ (sin dependencias). Uso: npm run build
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, UP, esc, page, redirect, crumbs, formatDate, newsCard } from '../src/layout.mjs';
import { buildPages } from '../src/pages.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs');
const posts = JSON.parse(readFileSync(join(ROOT, 'src/data/posts.json'), 'utf8'));

// URLs antiguas que ahora viven en otra página
const REDIRECTS = [
  ['/guarderia-y-jardin/', '/casa-waldorf/', 'Casa Waldorf'], // En WordPress da error 404
  ['/basica-2/', '/nuestro-equipo/#basica', 'Tutores de Enseñanza Básica'],
  ['/transicion-y-media/', '/nuestro-equipo/#transicion-y-media', 'Tutores de Transición y Enseñanza Media'],
];

const write = (path, html) => {
  const dir = join(OUT, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, 'index.html'), html);
};

function postPage(post, i) {
  const newer = posts[i - 1];
  const older = posts[i + 1];
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  return page({
    path: `/${post.slug}/`,
    title: post.title,
    description: post.excerpt || post.title,
    image: post.image ?? undefined,
    type: 'article',
    ld: {
      '@context': 'https://schema.org',
      '@type': 'NewsArticle',
      headline: post.title,
      datePublished: post.date,
      dateModified: post.modified,
      image: post.image ?? undefined,
      publisher: { '@type': 'Organization', name: 'Fundación Michelangelo', logo: { '@type': 'ImageObject', url: `${UP}/2024/10/LOGO-MICHELANGELO-300x300.png` } },
    },
    body: `    <article class="post">
      <header class="post-head">
        <div class="container narrow">
          ${crumbs([['/comunidad/', 'Comunidad'], [null, 'Noticia']])}
          <time datetime="${post.date}">${formatDate(post.date)}</time>
          <h1>${esc(post.title)}</h1>
        </div>
      </header>
      <div class="container narrow prose">
        ${post.html}
      </div>
      <nav class="container narrow post-nav" aria-label="Otras noticias">
        ${newer ? `<a rel="next" href="/${newer.slug}/"><span>Noticia más reciente</span>${esc(newer.title)}</a>` : '<span></span>'}
        ${older ? `<a rel="prev" href="/${older.slug}/"><span>Noticia anterior</span>${esc(older.title)}</a>` : '<span></span>'}
      </nav>
    </article>

    <section class="section section-tint" aria-labelledby="mas-title">
      <div class="container">
        <header class="section-head section-head-row">
          <h2 id="mas-title">Últimas noticias</h2>
          <a class="link-arrow" href="/comunidad/">Ver todas</a>
        </header>
        <ul class="news-grid">
          ${related.map((p) => newsCard(p)).join('\n          ')}
        </ul>
      </div>
    </section>`,
  });
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'src/assets'), join(OUT, 'assets'), { recursive: true });
writeFileSync(join(OUT, '.nojekyll'), '');

const pages = buildPages(posts);
for (const p of pages) write(p.path, page(p));
posts.forEach((post, i) => write(`/${post.slug}/`, postPage(post, i)));
for (const [from, to, label] of REDIRECTS) write(from, redirect(from, to, label));

const urls = [...pages.map((p) => [p.path, null]), ...posts.map((p) => [`/${p.slug}/`, p.modified])];
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, m]) => `  <url><loc>${SITE}${encodeURI(u)}</loc>${m ? `<lastmod>${m}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);

console.log(`${pages.length} páginas, ${posts.length} noticias y ${REDIRECTS.length} redirecciones en docs/`);
