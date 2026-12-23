// =============================================================
//  BUILD  (npm run build)  →  složka dist/ = hotový statický web k nahrání
//  Bez závislostí (jen Node 20+). Generuje:
//   - HTML pro všechny zapnuté jazyky (výchozí v /, ostatní v /<kód>/)
//   - hreflang + canonical + Open Graph + Twitter + JSON-LD
//   - sitemap.xml (s xhtml:link pro jazykové mutace), robots.txt
//   - bezpečnostní hlavičky: _headers (Cloudflare Pages / Netlify), .htaccess (Apache), vercel.json
//   - CSS/JS s hashem v názvu (dlouhodobá cache)
// =============================================================
import { readFile, writeFile, mkdir, rm, cp, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { site, routes, pageOrder, litterKeys, articleKeys, pedigreeKeys } from '../site.config.mjs';
import { articles, localArticle } from '../src/data/articles.mjs';
import { litterPages } from '../src/data/litter-pages.mjs';
import { pedigrees, pedigreesIndexed, fatherName, motherName } from '../src/data/pedigrees.mjs';
import { privacy } from '../src/i18n/privacy.mjs';
import { esc, enabledLangs, pagePath, absUrl, header, footer } from '../src/templates/components.mjs';
import { pages, photosOfKitten } from '../src/templates/pages.mjs';
import { redirects } from '../src/data/redirects.mjs';
import { schemaFor } from '../src/templates/schema.mjs';

const DIST = 'dist';
const t0 = Date.now();

// ---------- příprava ----------
if (!existsSync('public/img') || !existsSync('data/images.json')) {
  console.error('✖ Chybí optimalizované fotky (public/img). Nejdřív spusťte: npm run images');
  process.exit(1);
}
await rm(DIST, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });
await cp('public', DIST, { recursive: true });
await cp('src/assets/fonts', join(DIST, 'fonts'), { recursive: true });

// ---------- překlady ----------
const i18n = {};
for (const l of enabledLangs) {
  const file = `../src/i18n/${l.code}.mjs`;
  if (!existsSync(new URL(file, import.meta.url))) throw new Error(`Jazyk ${l.code} je zapnutý, ale chybí src/i18n/${l.code}.mjs`);
  i18n[l.code] = (await import(file)).default;
  // stránky jednotlivých vrhů (A–H) – texty z t.litterPage, data z src/data/litter-pages.mjs
  const t = i18n[l.code], T = t.litterPage;
  // zásady ochrany osobních údajů (texty v src/i18n/privacy.mjs, záloha: angličtina)
  t.privacy = privacy[l.code] ?? privacy.en;
  t.pages.privacy = t.privacy.meta;
  for (const lp of litterPages) {
    const year = lp.born.slice(0, 4);
    const date = new Intl.DateTimeFormat(l.code, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${lp.born}T12:00:00`));
    const names = lp.kittens.map((k) => k.name).join(', ');
    const n = T.kittensNum(lp.kittens.length);
    t.pages[`litter-${lp.letter}`] = {
      title: T.titleFn(lp.letter, year, names),
      description: T.descFn(lp.letter, date, n, motherName(lp), fatherName(lp), names),
      navLabel: T.crumbFn(lp.letter), crumb: T.crumbFn(lp.letter),
      h1: T.h1Fn(lp.letter), lead: T.leadFn(date, n, lp.mother),
    };
  }
}
for (const l of enabledLangs) {
  const t = i18n[l.code], P = t.pedigree;
  for (const p of pedigrees) {
    const name = `${p.fullName}, CZ`, photos = photosOfKitten(p.letter, p.name).length > 0;
    const [sire, dam] = [0, 1].map((i) => { const [name, titles] = p.data.cats[p.data.tree[i]]; return [...titles, name].join(' '); });
    t.pages[p.key] = { title: P.titleFn(p.fullName, p.letter, photos), description: P.descFn(p.fullName, sire, dam, photos), navLabel: name, crumb: name, h1: name, lead: P.lead };
  }
}
for (const l of enabledLangs) {
  const t = i18n[l.code];
  for (const a0 of articles) {
    const a = localArticle(a0, l.code);
    t.pages[`article-${a.slug}`] = { title: `${a.title} | VAMIRON, CZ`, description: a.description, navLabel: a.title, crumb: a.title, h1: a.title, lead: a.perex };
  }
}
const allPages = [...pageOrder, ...litterKeys.map((key) => ({ key, priority: '0.6', changefreq: 'yearly' })), ...pedigreeKeys.map((key) => ({ key, priority: '0.4', changefreq: 'yearly', noindex: !pedigreesIndexed })), ...articleKeys.map((key) => ({ key, priority: '0.5', changefreq: 'yearly' }))];

// ---------- assety s hashem ----------
const hash = (buf) => createHash('sha256').update(buf).digest('hex').slice(0, 10);
const minifyCss = (css) =>
  css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/\s*([{}:;,>])\s*/g, '$1').replace(/;}/g, '}').trim();
const css = minifyCss(await readFile('src/assets/css/main.css', 'utf8'));
const js = (await readFile('src/assets/js/main.js', 'utf8'));
const cssFile = `/assets/main.${hash(css)}.css`;
const jsFile = `/assets/main.${hash(js)}.js`;
await mkdir(join(DIST, 'assets'), { recursive: true });
await writeFile(join(DIST, cssFile), css);
await writeFile(join(DIST, jsFile), js);
// rodokmen má vlastní CSS a JS, načítá se jen na stránkách rodokmenů
const pedCss = minifyCss(await readFile('src/assets/css/pedigree.css', 'utf8'));
const pedJs = await readFile('src/assets/js/pedigree.js', 'utf8');
const pedCssFile = `/assets/pedigree.${hash(pedCss)}.css`;
const pedJsFile = `/assets/pedigree.${hash(pedJs)}.js`;
await writeFile(join(DIST, pedCssFile), pedCss);
await writeFile(join(DIST, pedJsFile), pedJs);

// ---------- Instagram data (z build-time fetch skriptu) ----------
let instagram = { posts: [] };
try { instagram = JSON.parse(await readFile('data/instagram.json', 'utf8')); } catch { /* fallback */ }

// ---------- <head> ----------
function head(lang, key, t, { noindex = false } = {}) {
  const meta = t.pages[key];
  const l = site.languages.find((x) => x.code === lang);
  const canonical = absUrl(pagePath(lang, key));
  const alternates = key === 'notFound' ? '' : [
    ...enabledLangs.map((x) => `<link rel="alternate" hreflang="${x.hreflang}" href="${absUrl(pagePath(x.code, key))}">`),
    `<link rel="alternate" hreflang="x-default" href="${absUrl(pagePath(site.defaultLang, key))}">`,
  ].join('\n');
  const ogLocaleAlt = enabledLangs.filter((x) => x.code !== lang).map((x) => `<meta property="og:locale:alternate" content="${x.ogLocale}">`).join('\n');
  const ogImg = absUrl(site.ogImage);
  return `<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${cspString().split('; ').filter((d) => !d.startsWith('frame-ancestors')).join('; ')}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(meta.title)}</title>
<meta name="description" content="${esc(meta.description)}">
<meta name="robots" content="${noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'}">
${noindex ? '' : `<link rel="canonical" href="${canonical}">`}
${alternates}
<meta name="theme-color" content="${site.themeColor}">
<meta name="color-scheme" content="dark">
<meta name="author" content="${esc(site.owner)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(t.brandLong)}">
<meta property="og:title" content="${esc(meta.title)}">
<meta property="og:description" content="${esc(meta.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.images['kotatka-ruska-modra-hero'])}">
<meta property="og:locale" content="${l.ogLocale}">
${ogLocaleAlt}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(meta.title)}">
<meta name="twitter:description" content="${esc(meta.description)}">
<meta name="twitter:image" content="${ogImg}">
<meta name="twitter:image:alt" content="${esc(t.images['kotatka-ruska-modra-hero'])}">
<link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${lang === 'ja' ? '' : `<link rel="preload" href="/fonts/${lang === 'ru' ? 'inter-cyrillic' : 'fraunces-latin'}-wght-normal.woff2" as="font" type="font/woff2" crossorigin>`}
<link rel="stylesheet" href="${cssFile}">
<script src="${jsFile}" defer></script>
${key.startsWith('pedigree-') ? `<link rel="stylesheet" href="${pedCssFile}">\n<script src="${pedJsFile}" defer></script>` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/manifest.webmanifest">
${key === 'notFound' ? '' : `<script type="application/ld+json">${schemaFor(lang, key, t)}</script>`}`;
}

function render(lang, key, t, ctx, opts = {}) {
  const body = pages[key](lang, t, ctx);
  // Stránky s náhledy YouTube: spojení na i.ytimg.com navázat hned, ať se náhledy načítají s předstihem
  const ytPreconnect = body.includes('https://i.ytimg.com/') ? '\n<link rel="preconnect" href="https://i.ytimg.com">' : '';
  return `<!doctype html>
<html lang="${t.lang}" dir="${t.dir}" class="no-js">
<head>
${head(lang, key, t, opts).split('\n').filter(Boolean).join('\n')}${ytPreconnect}
</head>
<body>
<div class="read-progress" aria-hidden="true"><span></span></div>
<a class="skip-link" href="#main">${esc(t.ui.skip)}</a>
${header(lang, key, t)}
<main id="main">
${body}
</main>
${footer(lang, t)}
</body>
</html>
`;
}

// ---------- generování stránek ----------
let count = 0;
for (const l of enabledLangs) {
  const t = i18n[l.code];
  for (const { key, noindex } of allPages) {
    const path = pagePath(l.code, key);
    const out = join(DIST, path, 'index.html');
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, render(l.code, key, t, { instagram }, { noindex }));
    count++;
  }
}
// 404 (ve výchozím jazyce)
await writeFile(join(DIST, '404.html'), render(site.defaultLang, 'notFound', i18n[site.defaultLang], {}, { noindex: true }));

// ---------- sitemap.xml ----------
const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const l of enabledLangs) {
  for (const p of allPages.filter((x) => !x.noindex)) {
    const links = enabledLangs
      .map((x) => `    <xhtml:link rel="alternate" hreflang="${x.hreflang}" href="${absUrl(pagePath(x.code, p.key))}"/>`)
      .concat(`    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(pagePath(site.defaultLang, p.key))}"/>`)
      .join('\n');
    urls.push(`  <url>\n    <loc>${absUrl(pagePath(l.code, p.key))}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n${links}\n  </url>`);
  }
}
await writeFile(join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`);

// ---------- robots.txt ----------
await writeFile(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /404.html\n\nSitemap: ${site.url}/sitemap.xml\n`);

// ---------- manifest ----------
await writeFile(join(DIST, 'manifest.webmanifest'), JSON.stringify({
  name: site.brandLong, short_name: site.brand, start_url: '/', display: 'browser',
  background_color: site.themeColor, theme_color: site.themeColor,
  icons: [{ src: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }, { src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
}, null, 2));

// ---------- bezpečnostní hlavičky ----------
function cspString() {
  return [
  "default-src 'none'",
  `script-src 'self'${site.gaId ? ' https://*.googletagmanager.com' : ''}`,
  "style-src 'self'",
  `img-src 'self' data: https://i.ytimg.com${site.gaId ? ' https://*.google-analytics.com https://*.googletagmanager.com' : ''}`,
  "font-src 'self'",
  `connect-src 'self'${site.gaId ? ' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com' : ''}`,
  "manifest-src 'self'",
  'frame-src https://www.youtube-nocookie.com',
  "media-src 'none'",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');
}
const CSP = cspString();
const YT = '"https://www.youtube-nocookie.com"';
const PERMISSIONS = [
  'accelerometer=()', `autoplay=(self ${YT})`, 'browsing-topics=()',
  'camera=()', 'display-capture=()', `encrypted-media=(self ${YT})`, `fullscreen=(self ${YT})`,
  'geolocation=()', 'gyroscope=()', 'hid=()', 'idle-detection=()', 'magnetometer=()', 'microphone=()',
  'midi=()', 'payment=()', `picture-in-picture=(self ${YT})`, 'publickey-credentials-get=()', 'screen-wake-lock=()',
  'serial=()', 'usb=()', 'xr-spatial-tracking=()',
].join(', ');
const SEC = {
  'Content-Security-Policy': CSP,
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': PERMISSIONS,
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Permitted-Cross-Domain-Policies': 'none',
};
const CACHE_LONG = 'public, max-age=31536000, immutable';
const CACHE_HTML = 'public, max-age=0, must-revalidate';

// Cloudflare Pages / Netlify
await writeFile(join(DIST, '_headers'),
  `/*\n${Object.entries(SEC).map(([k, v]) => `  ${k}: ${v}`).join('\n')}\n  Cache-Control: ${CACHE_HTML}\n\n` +
  ['/assets/*', '/img/*', '/fonts/*', '/ig/*'].map((p) => `${p}\n  Cache-Control: ${CACHE_LONG}\n`).join('\n') +
  `\n/fonts/*\n  Access-Control-Allow-Origin: *\n`);

// Apache (.htaccess) – běžné české hostingy (Wedos, Forpsi, Active24 …)
await writeFile(join(DIST, '.htaccess'), `# Vygenerováno build skriptem – needitovat ručně (upravte scripts/build.mjs)
Options -Indexes
ErrorDocument 404 /404.html
AddDefaultCharset UTF-8
AddType image/avif .avif
AddType image/webp .webp
AddType font/woff2 .woff2
AddType application/manifest+json .webmanifest

<IfModule mod_rewrite.c>
  RewriteEngine On
  # vynutit HTTPS
  RewriteCond %{HTTPS} !=on
  RewriteCond %{HTTP:X-Forwarded-Proto} !=https
  RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  # sjednotit na doménu ze site.config.mjs
  RewriteCond %{HTTP_HOST} !^${site.url.replace(/^https?:\/\//, '').replace(/\./g, '\\.')}$ [NC]
  RewriteRule ^ ${site.url}%{REQUEST_URI} [L,R=301]
</IfModule>

<IfModule mod_headers.c>
${Object.entries(SEC).map(([k, v]) => `  Header always set ${k} "${v.replace(/"/g, '\\"')}"`).join('\n')}
  Header unset X-Powered-By
  <FilesMatch "\\.(html)$">
    Header set Cache-Control "${CACHE_HTML}"
  </FilesMatch>
  <FilesMatch "\\.(css|js|avif|webp|jpg|png|svg|woff2)$">
    Header set Cache-Control "${CACHE_LONG}"
  </FilesMatch>
</IfModule>

<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/css application/javascript application/json image/svg+xml application/xml text/plain application/manifest+json
</IfModule>
`);

// Vercel
await writeFile(join(DIST, 'vercel.json'), JSON.stringify({
  cleanUrls: false,
  trailingSlash: true,
  headers: [
    { source: '/(.*)', headers: Object.entries(SEC).map(([key, value]) => ({ key, value })) },
    ...['/assets/(.*)', '/img/(.*)', '/fonts/(.*)', '/ig/(.*)'].map((source) => ({ source, headers: [{ key: 'Cache-Control', value: CACHE_LONG }] })),
  ],
}, null, 2));

// ---------- PŘESMĚROVÁNÍ STARÝCH ADRES ----------
for (const [from, key] of Object.entries(redirects)) {
  const to = pagePath('cs', key);
  const file = join(DIST, from.endsWith('/') ? `${from}index.html` : from);
  if (existsSync(file)) continue; // nikdy nepřepsat skutečnou stránku
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, `<!doctype html><html lang="cs"><head><meta charset="utf-8"><title>Stránka se přesunula</title><meta name="robots" content="noindex"><link rel="canonical" href="${absUrl(to)}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>Stránka se přesunula: <a href="${to}">${absUrl(to)}</a></p></body></html>\n`);
}

// ---------- NÁHLED BEZ SERVERU (složka nahled/ – otevřít dvojklikem nahled/index.html) ----------
// Produkční dist/ používá absolutní cesty (/img/…), které při otevření souboru z disku (file://)
// nefungují. Proto vzniká kopie s relativními cestami a odkazy na index.html.
const PREVIEW = 'nahled';
await rm(PREVIEW, { recursive: true, force: true });
// tapety (≈190 MB) se do náhledu nekopírují – náhled je bere přímo ze sousední složky dist/
await cp(DIST, PREVIEW, { recursive: true, filter: (src) => !src.replace(/\\/g, '/').startsWith(`${DIST}/tapety`) });
const toRel = (url, prefix) => {
  if (!url.startsWith('/') || url.startsWith('//')) return url;
  let [path, hash = ''] = url.split('#');
  path = path.slice(1);
  if (path === '' || path.endsWith('/')) path += 'index.html';
  if (path.startsWith('tapety/')) path = `../${DIST}/${path}`;
  return prefix + path + (hash ? `#${hash}` : '');
};
const walkFiles = async (dir) => (await Promise.all((await readdir(dir, { withFileTypes: true })).map((e) =>
  e.isDirectory() ? walkFiles(join(dir, e.name)) : [join(dir, e.name)]))).flat();
for (const f of await walkFiles(PREVIEW)) {
  if (f.endsWith('.html')) {
    const depth = f.split(/[\\/]/).length - 2;
    const prefix = depth > 0 ? '../'.repeat(depth) : './';
    let h = await readFile(f, 'utf8');
    h = h.replace(/(href|src|data-full|data-photo)="(\/[^"]*)"/g, (m, attr, url) => `${attr}="${toRel(url, prefix)}"`);
    h = h.replace(/<link rel="preload"[^>]*as="font"[^>]*>\n?/g, '');
    h = h.replace(/<meta http-equiv="Content-Security-Policy"[^>]*>\n?/, ''); // file:// náhled: CSP 'self' by blokoval místní soubory
    h = h.replace(/srcset="([^"]+)"/g, (m, set) => `srcset="${set.split(', ').map((s) => toRel(s.split(' ')[0], prefix) + ' ' + s.split(' ')[1]).join(', ')}"`);
    await writeFile(f, h);
  } else if (f.endsWith('.css')) {
    // file:// neumí načíst fonty (CORS) → v náhledu je vložíme přímo do CSS jako data: URI
    let c = await readFile(f, 'utf8');
    for (const m of [...c.matchAll(/url\('\/fonts\/([^']+)'\)/g)]) {
      const b64 = (await readFile(join('src/assets/fonts', m[1]))).toString('base64');
      c = c.replace(m[0], `url('data:font/woff2;base64,${b64}')`);
    }
    await writeFile(f, c);
  }
}

// ---------- report ----------
const walk = async (dir) => (await Promise.all((await readdir(dir, { withFileTypes: true })).map((e) =>
  e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]))).flat();
const files = await walk(DIST);
console.log(`✔ Build hotový za ${Date.now() - t0} ms: ${count} stránek (${enabledLangs.map((l) => l.code).join(', ')}), ${files.length} souborů → ${DIST}/`);
