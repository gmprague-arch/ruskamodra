// =============================================================
//  TAPETY KE STAŽENÍ  (npm run tapety)
//  Vstup:  src/tapety/pc/*.jpg a src/tapety/mobil/*.jpg  (originály, kopírují se beze změny)
//  Výstup: public/tapety/<sada>/<soubor>.jpg          – originál ke stažení
//          public/tapety/<sada>/nahled/<soubor>.webp  – malý náhled do galerie
//          data/wallpapers.json                        – seznam pro build
// =============================================================
import sharp from 'sharp';
import { readdir, mkdir, writeFile, copyFile, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';

const SETS = { pc: { thumbW: 480 }, mobil: { thumbW: 300 } };
const OUT = 'public/tapety';

const manifest = {};
await rm(OUT, { recursive: true, force: true });
for (const [set, { thumbW }] of Object.entries(SETS)) {
  const src = join('src/tapety', set);
  const files = (await readdir(src)).filter((f) => /\.jpe?g$/i.test(f)).sort();
  await mkdir(join(OUT, set, 'nahled'), { recursive: true });
  const items = [];
  for (const f of files) {
    const p = join(src, f);
    const meta = await sharp(p).metadata();
    const thumb = f.replace(/\.jpe?g$/i, '.webp');
    const t = await sharp(p).rotate().resize({ width: thumbW }).webp({ quality: 72 }).toFile(join(OUT, set, 'nahled', thumb));
    await copyFile(p, join(OUT, set, f));
    items.push({ file: f, w: meta.width, h: meta.height, bytes: (await stat(p)).size, thumb, tw: t.width, th: t.height });
  }
  manifest[set] = { items };
  console.log(`✔ ${set}: ${items.length} tapet`);
}
await writeFile('data/wallpapers.json', JSON.stringify(manifest, null, 1));
