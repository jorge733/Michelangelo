// Descarga a docs/archivos/ los archivos que usa el sitio y que aún no están (lista en src/data/media-used.json,
// que genera npm run build). Va de a dos descargas con pausas, para no sobrecargar el servidor de WordPress.
import { createWriteStream, existsSync, mkdirSync, readFileSync, renameSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs');
const SOURCE = 'https://michelangelo.cl/wp-content/uploads';
const CONCURRENCY = 2;
const PAUSE_MS = 300;

const used = JSON.parse(readFileSync(join(ROOT, 'src/data/media-used.json'), 'utf8'));
const pending = used.filter((p) => !existsSync(join(OUT, p)));
console.log(`${used.length} archivos en uso, ${pending.length} por descargar`);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const failed = [];
let done = 0;

async function download(path) {
  const url = `${SOURCE}/${encodeURI(path.replace(/^\/archivos\//, ''))}`;
  const dest = join(OUT, path);
  const tmp = `${dest}.part`;
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(300000) });
      if (res.status === 404) { failed.push(`${path} (404)`); return; }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      mkdirSync(dirname(dest), { recursive: true });
      await pipeline(Readable.fromWeb(res.body), createWriteStream(tmp));
      renameSync(tmp, dest);
      return;
    } catch (e) {
      rmSync(tmp, { force: true });
      if (attempt === 3) { failed.push(`${path} (${e.message})`); return; }
      await sleep(5000 * attempt);
    }
  }
}

const queue = [...pending];
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (queue.length) {
    await download(queue.shift());
    done++;
    if (done % 50 === 0) console.log(`${done}/${pending.length}`);
    await sleep(PAUSE_MS);
  }
}));

console.log(`Listo: ${pending.length - failed.length} descargados, ${failed.length} con error`);
for (const f of failed) console.log(`  ${f}`);
process.exit(failed.length ? 1 : 0);
