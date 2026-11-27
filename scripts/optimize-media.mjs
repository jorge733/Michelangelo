// Achica con ffmpeg (videos) y Pillow (fotos) los archivos pesados de docs/archivos/ (GitHub rechaza archivos de más de 100 MB
// y las fotos sin comprimir hacen lenta la página). Uso: npm run optimize, y luego npm run build.
//  - Videos de más de 20 MB: H.264 a 720 px de alto como máximo.
//  - JPG de más de 500 KB: máximo 1600 px de ancho, calidad alta.
//  - PNG de más de 500 KB sin transparencia (fotos guardadas como PNG): se convierten a JPG y se anota en src/data/media-map.json.
// Las fotos se giran según su orientación EXIF antes de recomprimirlas, porque la recompresión la descarta.
import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs');
const MEDIA = join(OUT, 'archivos');
const MAP_FILE = join(ROOT, 'src/data/media-map.json');
const map = existsSync(MAP_FILE) ? JSON.parse(readFileSync(MAP_FILE, 'utf8')) : {};

const MB = 1024 * 1024;
const files = [];
const walk = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (!/\.tmp\.\w+$/.test(f)) files.push(p); } };
walk(MEDIA);

const ffmpeg = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
// Pillow: gira según EXIF, limita el ancho a 1600 px y guarda JPG. Imprime "skip" si el PNG tiene transparencia.
const PY = `
import sys
from PIL import Image, ImageOps
src, dst, png = sys.argv[1], sys.argv[2], sys.argv[3] == '1'
im = Image.open(src)
if png and (im.mode in ('RGBA', 'LA', 'P') and im.convert('RGBA').getextrema()[3][0] < 255):
    print('skip'); sys.exit()
im = ImageOps.exif_transpose(im).convert('RGB')
if im.width > 1600: im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
im.save(dst, 'JPEG', quality=82, optimize=True, progressive=True)
`;
const pillow = (src, dst, png) => execFileSync('python', ['-I', '-c', PY, src, dst, png ? '1' : '0'], { encoding: 'utf8' }).trim();
// OneDrive y los antivirus pueden bloquear un archivo un momento: reintenta y, si sigue bloqueado, copia encima.
const replace = (from, to) => {
  for (let i = 0; i < 5; i++) {
    try { renameSync(from, to); return; } catch { Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 500 * (i + 1)); }
  }
  copyFileSync(from, to); rmSync(from);
};
// media-optimized.json anota lo ya procesado, para no recomprimir dos veces la misma foto.
const DONE_FILE = join(ROOT, 'src/data/media-optimized.json');
const done = new Set(existsSync(DONE_FILE) ? JSON.parse(readFileSync(DONE_FILE, 'utf8')) : []);
const saveMap = () => {
  writeFileSync(MAP_FILE, `${JSON.stringify(map, null, 1)}
`);
  writeFileSync(DONE_FILE, `${JSON.stringify([...done].sort(), null, 1)}
`);
};
const webPath = (p) => `/${relative(OUT, p).split(sep).join('/')}`;
let saved = 0;

for (const file of files) {
  const size = statSync(file).size;
  const ext = file.split('.').pop().toLowerCase();
  if (done.has(webPath(file))) continue;
  const tmp = `${file}.tmp.${ext === 'png' ? 'jpg' : ext}`;
  if (ext === 'mp4' && size > 20 * MB) {
    ffmpeg(['-i', file, '-vf', "scale=-2:'min(720,ih)'", '-c:v', 'libx264', '-preset', 'slow', '-crf', '27', '-c:a', 'aac', '-b:a', '96k', '-movflags', '+faststart', tmp]);
  } else if ((ext === 'jpg' || ext === 'jpeg') && size > 500 * 1024) {
    pillow(file, tmp, false);
  } else if (ext === 'png' && size > 500 * 1024) {
    if (pillow(file, tmp, true) === 'skip') continue;
  } else continue;

  const after = statSync(tmp).size;
  if (after >= size) { rmSync(tmp); done.add(webPath(file)); saveMap(); continue; }
  saved += size - after;
  if (ext === 'png') {
    const jpg = file.replace(/\.png$/i, '.jpg');
    replace(tmp, jpg);
    rmSync(file);
    map[webPath(file)] = webPath(jpg);
    done.add(webPath(jpg));
  } else {
    replace(tmp, file);
    done.add(webPath(file));
  }
  saveMap();
  console.log(`${webPath(file)}: ${(size / MB).toFixed(1)} MB → ${(after / MB).toFixed(1)} MB`);
}

writeFileSync(MAP_FILE, `${JSON.stringify(map, null, 1)}\n`);
console.log(`Ahorro total: ${(saved / MB).toFixed(1)} MB`);
