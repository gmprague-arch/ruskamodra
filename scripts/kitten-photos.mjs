// =============================================================
//  FOTKY KOŤAT  (npm run fotky -- "C:\...\VRHY FOTO")
//  Vstup:  složka <kam ukážete>/<vrh>/<koťátko>/ s původními fotkami (nemění se) + výřezy v src/data/kitten-photos.mjs
//  Výstup: public/foto/vrh-<x>/<koťátko>-vamiron-<NN>.jpg          – velká fotka, nejvýš Full HD (1920 px delší strana)
//          public/foto/vrh-<x>/nahled/<koťátko>-vamiron-<NN>-<výška>.webp – malé náhledy do galerie
//          public/img/rodokmen-<kočka>.jpg                         – kolečko 480×480 (koťata i rodiče)
//          data/kitten-photos.json                                 – seznam pro build
//  Fotky se nikdy nezvětšují a EXIF (datum, GPS) se odstraňuje.
// =============================================================
import sharp from 'sharp';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { kittenPhotos, circles } from '../src/data/kitten-photos.mjs';

const SRC = process.argv[2];
if (!SRC) { console.error('Použití: npm run fotky -- "<složka VRHY FOTO>"'); process.exit(1); }
const MAX = 1920, THUMBS = [320, 640], AVATAR = 480;
const RATIO = { '4x5': 4 / 5, '3x2': 3 / 2, '1x1': 1 };
const MANIFEST = 'data/kitten-photos.json';
const slugOf = (name) => name.toLowerCase().replace(/[^a-z]+/g, '-');

// výřez v pixelech; když by přečníval přes okraj fotky, skončí chybou, ať se kočka neořízne omylem
async function region(file, ratio, x, y, w) {
  const m = await sharp(file).metadata();
  const W = m.autoOrient.width, H = m.autoOrient.height;
  if (!ratio) return { left: 0, top: 0, width: W, height: H };
  const width = Math.round(w * W), height = Math.round(width / ratio);
  const left = Math.round(x * W), top = Math.round(y * H);
  if (left + width > W + 3 || top + height > H + 3) throw new Error(`${file}: výřez ${width}×${height} od ${left},${top} se nevejde do ${W}×${H}`);
  return { left, top, width: Math.min(width, W - left), height: Math.min(height, H - top) };
}

const manifest = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
for (const [letter, kittens] of Object.entries(kittenPhotos)) {
  if (!existsSync(join(SRC, letter))) { console.log(`– vrh ${letter}: složka není k dispozici, beze změny`); continue; }
  const out = `public/foto/vrh-${letter.toLowerCase()}`;
  await rm(out, { recursive: true, force: true });
  await mkdir(join(out, 'nahled'), { recursive: true });
  manifest[letter] = {};
  for (const [name, { dir, photos }] of Object.entries(kittens)) {
    const slug = slugOf(name);
    manifest[letter][name] = await Promise.all(photos.map(async ([file, format, x, y, w], i) => {
      const src = join(SRC, letter, dir, file);
      const cut = await region(src, RATIO[format], x, y, w);
      const base = `${slug}-vamiron-${String(i + 1).padStart(2, '0')}`;
      const crop = () => sharp(src).autoOrient().extract(cut);
      const big = await crop().resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 82, mozjpeg: true, progressive: true }).toFile(join(out, `${base}.jpg`));
      const thumbs = await Promise.all(THUMBS.map(async (h) => {
        const t = await crop().resize({ height: h, withoutEnlargement: true }).webp({ quality: 74 }).toFile(join(out, 'nahled', `${base}-${h}.webp`));
        return { file: `nahled/${base}-${h}.webp`, w: t.width, h: t.height };
      }));
      return { file: `${base}.jpg`, w: big.width, h: big.height, format, thumbs };
    }));
    console.log(`✔ vrh ${letter} · ${name}: ${photos.length} fotek`);
  }
}
for (const [key, [file, cx, cy, r, edge, field]] of Object.entries(circles)) {
  const src = file.startsWith('src/') ? file : join(SRC, file);
  if (!existsSync(src)) { console.log(`– kolečko ${key}: fotka není k dispozici, beze změny`); continue; }
  const m = (await sharp(src).metadata()).autoOrient;
  const [fx, fy, fw, fh] = field ?? [0, 0, m.width, m.height];  // u koláže jen pole s touto kočkou
  const x = cx - r - fx, y = cy - r - fy, size = 2 * r;
  const over = { top: Math.max(0, -y), left: Math.max(0, -x), right: Math.max(0, x + size - fw), bottom: Math.max(0, y + size - fh) };
  if (over.bottom || ((over.top || over.left || over.right) && !edge)) throw new Error(`kolečko ${key}: kruh přesahuje okraj fotky`);
  const whole = await sharp(src).autoOrient().extract({ left: fx, top: fy, width: fw, height: fh }).toBuffer();
  const extended = await sharp(whole).extend({ ...over, extendWith: edge ?? 'copy' }).toBuffer();
  await sharp(extended).extract({ left: x + over.left, top: y + over.top, width: size, height: size })
    .resize(AVATAR, AVATAR).jpeg({ quality: 82, mozjpeg: true }).toFile(`public/img/rodokmen-${key}.jpg`);
}
console.log(`✔ koleček: ${Object.keys(circles).length}`);
await writeFile(MANIFEST, `${JSON.stringify(manifest, null, 1)}\n`);
