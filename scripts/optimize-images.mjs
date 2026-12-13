// =============================================================
//  OPTIMALIZACE OBRÁZKŮ  (npm run images)
//  Vstup:  src/images-src/*.jpg|png   (originály, mohou být velké)
//  Výstup: public/img/<název>-<šířka>.avif|webp|jpg  + data/images.json (rozměry pro width/height)
//
//  - responzivní šířky 400/800/1200/1600 (nikdy větší než originál)
//  - AVIF (nejmenší), WebP (fallback), JPEG (pro staré prohlížeče)
//  - metadata (EXIF, GPS) se odstraňují
//  - generuje i Open Graph obrázek 1200×630 a apple-touch-icon
//  Skript je idempotentní – přeskočí soubory, které už existují a jsou novější než originál.
// =============================================================
import sharp from 'sharp';
import { readdir, mkdir, stat, writeFile } from 'node:fs/promises';
import { join, parse } from 'node:path';

const SRC = 'src/images-src';
const OUT = 'public/img';
const MANIFEST = 'data/images.json';
const WIDTHS = [400, 800, 1200, 1600];
const Q = { avif: 50, webp: 74, jpg: 78 };

await mkdir(OUT, { recursive: true });

const isNewer = async (out, srcMtime) => {
  try { return (await stat(out)).mtimeMs >= srcMtime; } catch { return false; }
};

const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f));
const manifest = {};
let written = 0;

for (const file of files) {
  const { name } = parse(file);
  const srcPath = join(SRC, file);
  const srcMtime = (await stat(srcPath)).mtimeMs;
  const base = sharp(srcPath).rotate(); // rotate() = respektuj EXIF orientaci
  const meta = await base.metadata();
  const w0 = meta.autoOrient?.width ?? meta.width;
  const h0 = meta.autoOrient?.height ?? meta.height;

  const widths = [...new Set(WIDTHS.filter((w) => w < w0).concat(Math.min(w0, 1600)))].sort((a, b) => a - b);
  manifest[name] = { width: w0, height: h0, ratio: +(w0 / h0).toFixed(4), widths };

  for (const w of widths) {
    const pipeline = sharp(srcPath).rotate().resize({ width: w, withoutEnlargement: true });
    const targets = [
      [`${name}-${w}.avif`, (p) => p.avif({ quality: Q.avif, effort: 4 })],
      [`${name}-${w}.webp`, (p) => p.webp({ quality: Q.webp, effort: 4 })],
      [`${name}-${w}.jpg`, (p) => p.jpeg({ quality: Q.jpg, mozjpeg: true, progressive: true })],
    ];
    for (const [out, enc] of targets) {
      const outPath = join(OUT, out);
      if (await isNewer(outPath, srcMtime)) continue;
      await enc(pipeline.clone()).toFile(outPath);
      written++;
    }
  }
}

// Open Graph 1200×630 (sdílení na sociálních sítích)
const ogSrc = join(SRC, 'kotatka-ruska-modra-hero.jpg');
await sharp(ogSrc).rotate().resize(1200, 630, { fit: 'cover', position: 'attention' })
  .jpeg({ quality: 82, mozjpeg: true }).toFile(join(OUT, 'og-ruska-modra-kotatka.jpg'));

// Apple touch icon 180×180 + PNG favicon 32 (SVG favicon je ručně v public/)
const iconSrc = join(SRC, 'ruska-modra-zelene-oci.jpg');
await sharp(iconSrc).rotate().resize(180, 180, { fit: 'cover', position: 'attention' })
  .png({ compressionLevel: 9 }).toFile('public/apple-touch-icon.png');

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2));
console.log(`✔ Obrázky: ${files.length} originálů, ${written} nových souborů → ${OUT}`);
