// =============================================================
//  NÁHLED DO POČÍTAČE (npm run nahled)
//  Z hotového dist/ složí malý náhled, který se otevírá dvojklikem (file://):
//    index.html = čeština, en.html, de.html, sk.html … = další jazyky,
//    main.css, main.js, pedigree.css, pedigree.js, favicon.svg = společné soubory.
//  V každém HTML jsou zabalené všechny stránky daného jazyka; adresa vybrané
//  stránky je za otazníkem, např. sk.html?p=vrhy-macatiek/vrh-a.
//  Fotky a tapety se načítají z ostrého webu. Fotka, která na něm ještě není,
//  se v náhledu neukáže: takovou cestu předejte jako parametr a vloží se přímo do HTML
//    (npm run nahled -- /foto/vrh-a/nova.jpg).
//  Více nových souborů zkopíruje vedle náhledu začátek cesty s hvězdičkou
//    (npm run nahled -- "/tapety/pc/*" "/img/clanek-tapety-pc-*").
// =============================================================
import { readFile, writeFile, readdir, mkdir, rm, cp } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import { join } from 'node:path';
import { site as config } from '../site.config.mjs';

const DIST = 'dist';
const OUT = 'nahled-pc';
const LIVE = 'https://www.ruskamodra.cz';
const args = process.argv.slice(2);
const inline = new Set(args.filter((a) => !a.endsWith('*')));
const beside = args.filter((a) => a.endsWith('*')).map((a) => a.slice(0, -1));
const langs = config.languages.filter((l) => l.enabled).map((l) => l.code);
const fileOf = (lang) => (lang === config.defaultLang ? 'index.html' : `${lang}.html`);

const walk = async (dir) => (await Promise.all((await readdir(dir, { withFileTypes: true })).map((e) =>
  (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)])))).flat();

// /sk/vrhy-macatiek/ → { lang: 'sk', page: 'vrhy-macatiek' }
const split = (path) => {
  const parts = path.split('/').filter(Boolean);
  const lang = langs.includes(parts[0]) && parts[0] !== config.defaultLang ? parts.shift() : config.defaultLang;
  return { lang, page: parts.join('/') };
};

const pages = Object.fromEntries(langs.map((l) => [l, {}]));
for (const f of (await walk(DIST)).map((p) => p.replace(/\\/g, '/')).filter((p) => p.endsWith('/index.html'))) {
  const { lang, page } = split(f.slice(DIST.length, -'index.html'.length));
  pages[lang][page] = await readFile(f, 'utf8');
}

const MIME = { jpg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', png: 'image/png', svg: 'image/svg+xml' };
const inlined = {};
for (const p of inline) inlined[p] = `data:${MIME[p.split('.').pop()]};base64,${(await readFile(DIST + p)).toString('base64')}`;

const toPreview = (url) => {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  const [path, hash] = url.split('#');
  const { lang, page } = split(path);
  if (pages[lang][page] !== undefined) return fileOf(lang) + (page ? `?p=${page}` : '') + (hash ? `#${hash}` : '');
  const asset = /^\/assets\/(\w+)\.\w+\.(css|js)$/.exec(path);
  if (asset) return `${asset[1]}.${asset[2]}`;
  if (path === '/favicon.svg') return 'favicon.svg';
  if (beside.some((d) => path.startsWith(d))) return path.slice(1); // leží vedle náhledu
  return inlined[path] ?? LIVE + url;
};

const convert = (h) => h
  .replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\n?/, '')
  .replace(/<link rel="(?:preload|manifest)"[^>]*>\n?/g, '')
  .replace(/(href|src|data-full|data-photo|data-src)="(\/[^"]*)"/g, (m, attr, url) => `${attr}="${toPreview(url)}"`)
  .replace(/srcset="([^"]+)"/g, (m, set) => `srcset="${set.split(', ').map((s) => { const [u, w] = s.split(' '); return `${toPreview(u)} ${w}`; }).join(', ')}"`);

const loader = (lang, data) => `<!DOCTYPE html>
<html lang="${lang}"><head><meta charset="utf-8"><title>Náhled webu ruskamodra.cz</title>
<style>body{background:#0b0f17;color:#e9eff7;font:16px system-ui,sans-serif;padding:2rem}</style></head>
<body><p id="stav">Náhled se načítá…</p>
<script type="application/json" id="stranky">${JSON.stringify(data)}</script>
<script>
(async () => {
  const pages = JSON.parse(document.getElementById('stranky').textContent);
  const p = (new URLSearchParams(location.search).get('p') || '').replace(/^\\/+|\\/+$/g, '');
  try {
    const bin = Uint8Array.from(atob(pages[p] || pages['']), (c) => c.charCodeAt(0));
    const html = await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
    document.open(); document.write(html); document.close();
    // prohlížeč na #kotvu v dopsané stránce neskočí sám
    const id = decodeURIComponent(location.hash.slice(1));
    if (id) addEventListener('load', () => document.getElementById(id)?.scrollIntoView());
  } catch (e) {
    document.getElementById('stav').textContent = 'Náhled se nepodařilo načíst. Otevřete ho prosím v aktuálním Chromu, Edgi nebo Firefoxu.';
  }
})();
</script></body></html>
`;

await rm(OUT, { recursive: true, force: true });
await mkdir(OUT);
for (const f of (await walk(DIST)).map((p) => p.replace(/\\/g, '/').slice(DIST.length))) if (beside.some((d) => f.startsWith(d))) await cp(DIST + f, OUT + f);
for (const lang of langs) {
  const data = Object.fromEntries(Object.entries(pages[lang]).map(([k, h]) => [k, gzipSync(convert(h), { level: 9 }).toString('base64')]));
  await writeFile(join(OUT, fileOf(lang)), loader(lang, data));
}
for (const f of await readdir(join(DIST, 'assets'))) {
  let c = await readFile(join(DIST, 'assets', f), 'utf8');
  // file:// neumí načíst písma ze souboru → vložíme je přímo do CSS
  for (const m of [...c.matchAll(/url\('?\/fonts\/([^')]+)'?\)/g)]) {
    c = c.replace(m[0], `url('data:font/woff2;base64,${(await readFile(join(DIST, 'fonts', m[1]))).toString('base64')}')`);
  }
  await writeFile(join(OUT, f.replace(/\.\w+(\.\w+)$/, '$1')), c);
}
await writeFile(join(OUT, 'favicon.svg'), await readFile(join(DIST, 'favicon.svg')));
console.log(`✔ Náhled do počítače: ${langs.length} jazyků → ${OUT}/`);
