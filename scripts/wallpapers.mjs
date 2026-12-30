// =============================================================
//  TAPETY KE STAŽENÍ  (npm run tapety -- "C:\cesta\tapety-bez-vodoznaku")
//  Vstup:  složka s originály 16 : 9 bez vodoznaku (*.jpg), bez parametru src/tapety/pc
//          src/assets/vodoznak.png – nápis WWW.RUSKAMODRA.CZ, patří do pravého dolního rohu (pro šířku 1920 px)
//  Výstup: public/tapety/pc/ruska-modra-tapeta-NNN.jpg          – tapeta 1920 × 1080 s vodoznakem
//          public/tapety/pc/nahled/ruska-modra-tapeta-NNN.webp  – malý náhled do galerie
//          data/wallpapers.json                                 – seznam pro build
//  Po změně počtu tapet upravte číslo v textech článku (src/data/articles*.mjs).
// =============================================================
import sharp from 'sharp';
import { readdir, mkdir, writeFile, rm } from 'node:fs/promises';
import { join } from 'node:path';

const SRC = process.argv[2] ?? 'src/tapety/pc';
const OUT = 'public/tapety/pc';
const WATERMARK = 'src/assets/vodoznak.png';

const files = (await readdir(SRC)).filter((f) => /\.jpe?g$/i.test(f)).sort();
if (!files.length) throw new Error(`Ve složce ${SRC} nejsou žádné fotky .jpg`);
await rm(OUT, { recursive: true, force: true });
await mkdir(join(OUT, 'nahled'), { recursive: true });
const items = [];
for (const [i, f] of files.entries()) {
  const name = `ruska-modra-tapeta-${String(i + 1).padStart(3, '0')}`;
  const full = await sharp(join(SRC, f)).rotate().resize(1920, 1080, { fit: 'cover' })
    .composite([{ input: WATERMARK, gravity: 'southeast' }])
    .jpeg({ quality: 95, chromaSubsampling: '4:4:4' }).toFile(join(OUT, `${name}.jpg`));
  const t = await sharp(join(OUT, `${name}.jpg`)).resize({ width: 480 }).webp({ quality: 72 }).toFile(join(OUT, 'nahled', `${name}.webp`));
  items.push({ file: `${name}.jpg`, w: full.width, h: full.height, bytes: full.size, thumb: `${name}.webp`, tw: t.width, th: t.height });
}
await writeFile('data/wallpapers.json', JSON.stringify({ pc: { items } }, null, 1));
console.log(`✔ ${items.length} tapet → ${OUT}/`);
