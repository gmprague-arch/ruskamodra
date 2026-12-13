// =============================================================
//  TAPETY KE STAŽENÍ  (npm run tapety)
//  Vstup:  src/tapety/pc/*.jpg a src/tapety/mobil/*.jpg  (originály, kopírují se beze změny)
//  Výstup: public/tapety/<sada>/<soubor>.jpg          – originál ke stažení
//          public/tapety/<sada>/nahled/<soubor>.webp  – malý náhled do galerie
//          public/tapety/vamiron-tapety-<sada>[-cast-N].zip – „Stáhnout vše“
//          data/wallpapers.json                        – seznam pro build
//  Cloudflare Pages povolí soubor max. 25 MiB, proto se ZIP dělí na části do ~23 MB.
// =============================================================
import sharp from 'sharp';
import { readdir, mkdir, readFile, writeFile, copyFile, rm, stat } from 'node:fs/promises';
import { join } from 'node:path';

const SETS = { pc: { thumbW: 480 }, mobil: { thumbW: 300 } };
const OUT = 'public/tapety';
const PART_LIMIT = 23 * 1024 * 1024;

// --- minimalistický ZIP (bez komprese – JPEG už komprimovaný je) ---
const CRC = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
const crc32 = (buf) => { let c = 0xffffffff; for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(entries) {
  const parts = [], central = []; let offset = 0;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, 'utf8'), crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6); local.writeUInt16LE(0, 8);
    local.writeUInt16LE(0, 10); local.writeUInt16LE(0x5021, 12); local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(data.length, 18); local.writeUInt32LE(data.length, 22); local.writeUInt16LE(nameBuf.length, 26); local.writeUInt16LE(0, 28);
    parts.push(local, nameBuf, data);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(0x0800, 8); cen.writeUInt16LE(0, 10);
    cen.writeUInt16LE(0, 12); cen.writeUInt16LE(0x5021, 14); cen.writeUInt32LE(crc, 16); cen.writeUInt32LE(data.length, 20); cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28); cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);
    offset += 30 + nameBuf.length + data.length;
  }
  const cenSize = central.reduce((s, b) => s + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cenSize, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...parts, ...central, end]);
}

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
  // ZIP po částech do PART_LIMIT
  const chunks = [[]]; let size = 0;
  for (const it of items) {
    if (size + it.bytes > PART_LIMIT && chunks.at(-1).length) { chunks.push([]); size = 0; }
    chunks.at(-1).push(it); size += it.bytes;
  }
  const zips = [];
  for (const [i, chunk] of chunks.entries()) {
    const name = chunks.length > 1 ? `vamiron-tapety-${set}-cast-${i + 1}.zip` : `vamiron-tapety-${set}.zip`;
    const buf = zip(await Promise.all(chunk.map(async (it) => ({ name: it.file, data: await readFile(join(src, it.file)) }))));
    await writeFile(join(OUT, name), buf);
    zips.push({ file: name, bytes: buf.length, count: chunk.length, from: items.indexOf(chunk[0]) + 1, to: items.indexOf(chunk.at(-1)) + 1 });
  }
  manifest[set] = { items, zips };
  console.log(`✔ ${set}: ${items.length} tapet, ${zips.length} ZIP (${zips.map((z) => (z.bytes / 1048576).toFixed(1) + ' MB').join(', ')})`);
}
await writeFile('data/wallpapers.json', JSON.stringify(manifest, null, 1));
