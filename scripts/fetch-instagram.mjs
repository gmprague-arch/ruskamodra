// =============================================================
//  INSTAGRAM – nejnovější příspěvky při buildu  (npm run instagram)
//
//  Bezpečné řešení pro statický web:
//   - token NIKDY není v prohlížeči – skript běží jen při buildu (lokálně nebo v GitHub Actions)
//   - náhledy se stáhnou a uloží lokálně do public/ig/ (WebP) → žádné požadavky na Instagram CDN,
//     CSP zůstává přísná a web je rychlý i GDPR-friendly
//   - když API neodpoví nebo token chybí, ponechá se poslední úspěšný stav (data/instagram.json)
//     a pokud žádný není, web ukáže záložní galerii z vlastních fotek. Web tak nikdy nespadne.
//
//  Potřebuje: proměnnou prostředí IG_ACCESS_TOKEN
//  (Instagram API with Instagram Login – long-lived token, profesionální/creator účet).
//  Návod v README.md. Token obnovujte (platí 60 dní) – workflow to dělá automaticky.
// =============================================================
import sharp from 'sharp';
import { writeFile, mkdir, readFile, rm } from 'node:fs/promises';
import { join } from 'node:path';

const TOKEN = process.env.IG_ACCESS_TOKEN;
const OUT_JSON = 'data/instagram.json';
const OUT_DIR = 'public/ig';
const LIMIT = 6;
const API = 'https://graph.instagram.com';

const keepOld = async (reason) => {
  let old = { posts: [] };
  try { old = JSON.parse(await readFile(OUT_JSON, 'utf8')); } catch {}
  console.warn(`⚠ Instagram: ${reason} – ponechávám ${old.posts?.length ?? 0} uložených příspěvků (nebo záložní galerii).`);
  process.exit(0); // nikdy neshodit build
};

if (!TOKEN) await keepOld('chybí IG_ACCESS_TOKEN');

const get = async (url) => {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
};

try {
  const fields = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';
  const res = await get(`${API}/me/media?fields=${fields}&limit=${LIMIT * 2}&access_token=${encodeURIComponent(TOKEN)}`);
  const { data = [] } = await res.json();
  const items = data.filter((m) => ['IMAGE', 'CAROUSEL_ALBUM', 'VIDEO'].includes(m.media_type)).slice(0, LIMIT);
  if (!items.length) await keepOld('API nevrátilo žádné příspěvky');

  await rm(OUT_DIR, { recursive: true, force: true });
  await mkdir(OUT_DIR, { recursive: true });
  const posts = [];
  for (const m of items) {
    const src = m.media_type === 'VIDEO' ? m.thumbnail_url : m.media_url;
    if (!src || !/^https:\/\/[^/]*(cdninstagram\.com|fbcdn\.net)\//.test(src)) continue; // jen oficiální CDN
    if (!/^https:\/\/www\.instagram\.com\//.test(m.permalink)) continue;
    const buf = Buffer.from(await (await get(src)).arrayBuffer());
    const file = `${m.id.replace(/\D/g, '')}.webp`;
    await sharp(buf).resize(640, 640, { fit: 'cover' }).webp({ quality: 72 }).toFile(join(OUT_DIR, file));
    const caption = (m.caption || '').replace(/\s+/g, ' ').replace(/#\S+/g, '').trim().slice(0, 120);
    posts.push({ permalink: m.permalink, image: `/ig/${file}`, width: 640, height: 640, alt: caption, date: m.timestamp });
  }
  if (!posts.length) await keepOld('žádný použitelný obrázek');
  await writeFile(OUT_JSON, JSON.stringify({ fetchedAt: new Date().toISOString(), posts }, null, 2));
  console.log(`✔ Instagram: ${posts.length} příspěvků uloženo do ${OUT_DIR}`);
} catch (e) {
  await keepOld(`chyba API (${e.message})`);
}
