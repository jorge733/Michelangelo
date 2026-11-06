// Revisa docs/: enlaces internos rotos, páginas sin título, descripción o <h1>, imágenes sin alt
// e imágenes de michelangelo.cl que no responden. Uso: npm run check
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, posix, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f === 'index.html') files.push(p); } };
walk(OUT);

const problems = [];
const remote = new Map();
for (const file of files) {
  const rel = relative(OUT, file).split(sep).join('/');
  const html = readFileSync(file, 'utf8');
  if (html.includes('http-equiv="refresh"')) continue;
  if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${rel}: sin <title>`);
  if (!/name="description" content="[^"]+"/.test(html)) problems.push(`${rel}: sin descripción`);
  const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1 !== 1) problems.push(`${rel}: ${h1} <h1>`);
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(img)) problems.push(`${rel}: imagen sin alt ${img.slice(0, 80)}`);

  const base = posix.dirname(rel);
  for (const [, attr, url] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
    const clean = url.split('#')[0].split('?')[0];
    if (/^https:\/\/michelangelo\.cl\/wp-content/.test(url)) {
      if (attr === 'src') remote.set(url, rel);
      continue;
    }
    if (!clean || /^[a-z]+:/i.test(clean) || clean.startsWith('//')) continue;
    if (clean.startsWith('/')) { problems.push(`${rel}: ruta absoluta ${url}`); continue; }
    const target = posix.normalize(posix.join(base, decodeURI(clean)));
    const path = join(OUT, target);
    if (!existsSync(path) || (statSync(path).isDirectory() && !existsSync(join(path, 'index.html')))) problems.push(`${rel}: enlace roto ${url}`);
  }
}

// Con --remote también consulta cada imagen en michelangelo.cl. Son cientos de consultas al sitio real:
// se hacen de a pocas, con pausas, y conviene no repetirlas seguido.
if (process.argv.includes('--remote')) {
  const urls = [...remote.keys()];
  let unanswered = 0;
  for (let i = 0; i < urls.length; i += 3) {
    await Promise.all(urls.slice(i, i + 3).map(async (u) => {
      try {
        const res = await fetch(u.replace(/&amp;/g, '&'), { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) });
        if (!res.ok) problems.push(`${remote.get(u)}: imagen ${res.status} ${u}`);
      } catch { unanswered++; }
    }));
    await new Promise((r) => setTimeout(r, 400));
  }
  console.log(`${urls.length} imágenes remotas consultadas, ${unanswered} sin respuesta (no se cuentan como error)`);
}

console.log(`${files.length} páginas revisadas, ${problems.length} problemas`);
for (const p of problems) console.log(`  ${p}`);
process.exit(problems.length ? 1 : 0);
