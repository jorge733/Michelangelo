// Revisa docs/: que el sitio sea autónomo (ninguna referencia a michelangelo.cl salvo los correos de contacto),
// enlaces y archivos locales rotos, páginas sin título, descripción o <h1>, e imágenes sin alt. Uso: npm run check
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, posix, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) { if (f !== 'archivos') walk(p); } else if (/\.(html|css|js|xml|txt)$/.test(f)) files.push(p); } };
walk(OUT);

const problems = [];
let pages = 0;
for (const file of files) {
  const rel = relative(OUT, file).split(sep).join('/');
  const text = readFileSync(file, 'utf8');

  // Autonomía: michelangelo.cl solo puede aparecer en direcciones de correo
  for (const m of text.matchAll(/(?<![@\w.-])(?:https?:)?(?:\/\/)?(?:www\.)?michelangelo\.cl\b[^\s"'<>]*/gi)) {
    problems.push(`${rel}: referencia al sitio oficial ${m[0].slice(0, 90)}`);
  }
  if (!rel.endsWith('.html')) continue;

  const html = text;
  const isRedirect = html.includes('http-equiv="refresh"');
  if (!isRedirect) {
    pages++;
    if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${rel}: sin <title>`);
    if (!/name="description" content="[^"]+"/.test(html)) problems.push(`${rel}: sin descripción`);
    const h1 = (html.match(/<h1[\s>]/g) ?? []).length;
    if (h1 !== 1) problems.push(`${rel}: ${h1} <h1>`);
    for (const [img] of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(img)) problems.push(`${rel}: imagen sin alt ${img.slice(0, 80)}`);
  }

  const base = posix.dirname(rel);
  const refs = [...html.matchAll(/\b(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
  const refresh = html.match(/http-equiv="refresh" content="\d+; url=([^"]+)"/);
  if (refresh) refs.push(refresh[1]);
  for (const url of refs) {
    const clean = url.split('#')[0].split('?')[0];
    if (!clean || /^[a-z]+:/i.test(clean) || clean.startsWith('//')) continue;
    if (clean.startsWith('/')) { problems.push(`${rel}: ruta absoluta ${url}`); continue; }
    const target = posix.normalize(posix.join(base, decodeURI(clean)));
    const path = join(OUT, target);
    if (!existsSync(path) || (statSync(path).isDirectory() && !existsSync(join(path, 'index.html')))) problems.push(`${rel}: enlace o archivo roto ${url}`);
  }
}

console.log(`${pages} páginas y ${files.length - pages} archivos revisados, ${problems.length} problemas`);
for (const p of problems.slice(0, 200)) console.log(`  ${p}`);
if (problems.length > 200) console.log(`  … y ${problems.length - 200} más`);
process.exit(problems.length ? 1 : 0);
