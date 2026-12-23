// =============================================================
//  Sdílené komponenty a pomocné funkce pro šablony
// =============================================================
import { site, routes, pageOrder, litterLetters, parentKey, parentKeys, navHidden } from '../../site.config.mjs';
import { CZ_OUTLINE, MAP_W, MAP_H, MAP_CITIES, project } from '../data/cz-map.mjs';
import { litterPages } from '../data/litter-pages.mjs';
import { catteries } from '../data/catteries.mjs';
import { readFileSync } from 'node:fs';
import { irisDataUri } from '../data/iris.mjs';
import { flag } from './flags.mjs';

const images = JSON.parse(readFileSync(new URL('../../data/images.json', import.meta.url), 'utf8'));

// ---------- escaping ----------
export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
export const stripTags = (s = '') => String(s).replace(/<[^>]+>/g, '');

// ---------- URL ----------
export const enabledLangs = site.languages.filter((l) => l.enabled);
export const langPrefix = (lang) => (lang === site.defaultLang ? '/' : `/${lang}/`);
export const pagePath = (lang, key) => {
  const slug = routes[key]?.[lang] ?? '';
  return langPrefix(lang) + (slug ? `${slug}/` : '');
};
export const absUrl = (path) => site.url + path;

// ---------- externí odkaz (vždy noopener noreferrer) ----------
export const ext = (href, inner, { cls = '', label = '' } = {}) =>
  `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer"${cls ? ` class="${cls}"` : ''}${label ? ` aria-label="${esc(label)}"` : ''}>${inner}</a>`;

// ---------- responzivní obrázek ----------
export function picture(name, { alt = '', sizes = '100vw', eager = false, cls = '', imgCls = '', cover = 0 } = {}) {
  const m = images[name];
  if (!m) throw new Error(`Obrázek "${name}" chybí v data/images.json – spusťte npm run images`);
  // object-fit: cover v rámečku s poměrem `cover` (šířka/výška): široká fotka se ořízne,
  // takže prohlížeč potřebuje větší zdroj – jinak by byl náhled rozmazaný.
  if (cover && m.ratio > cover) {
    const f = m.ratio / cover;
    sizes = sizes.split(',').map((part) => part.replace(/(\d+(?:\.\d+)?)(px|vw)\s*$/, (_, n, u) => `${Math.ceil(n * f)}${u}`)).join(',');
  }
  const set = (ext) => m.widths.map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(', ');
  const fallbackW = m.widths.find((w) => w >= 800) ?? m.widths.at(-1);
  const h = Math.round(fallbackW / m.ratio);
  return `<picture${cls ? ` class="${cls}"` : ''}>` +
    `<source type="image/avif" srcset="${set('avif')}" sizes="${sizes}">` +
    `<source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">` +
    `<img src="/img/${name}-${fallbackW}.jpg" srcset="${set('jpg')}" sizes="${sizes}" width="${fallbackW}" height="${h}" alt="${esc(alt)}"` +
    (eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"') +
    (imgCls ? ` class="${imgCls}"` : '') + `></picture>`;
}
export const imageMeta = (name) => images[name];
export const largestJpg = (name) => {
  const m = images[name];
  const w = m.widths.at(-1);
  return { src: `/img/${name}-${w}.jpg`, w, h: Math.round(w / m.ratio) };
};

// ---------- ikony (inline SVG, bez externích požadavků) ----------
const P = {
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>',
  youtube: '<path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8Z"/><path d="m10 15 5.2-3L10 9z" fill="currentColor"/>',
  facebook: '<path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.6c0-.4.2-.6.5-.6Z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  scale: '<path d="M4 4v16h16"/><path d="M8 15l4-4 3 2 5-6"/>',
  camera: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="M8 7l1.500-3h5L16 7"/><circle cx="12" cy="13.500" r="3.500"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  alert: '<path d="M12 3 2 20h20L12 3Z"/><path d="M12 10v4M12 17h.01"/>',
  play: '<path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none"/>',
  pedigree: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
  tree: '<rect x="2.5" y="9" width="6" height="6" rx="1.5"/><rect x="15.5" y="3" width="6" height="6" rx="1.5"/><rect x="15.5" y="15" width="6" height="6" rx="1.5"/><path d="M8.5 12H12M15.5 6H12v12h3.5"/>',
  health: '<path d="M12 21s-8-4.6-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 6.4-8 11-8 11Z"/><path d="M9 12h2l1-2 1.5 4 1-2H17"/>',
  social: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
  vet: '<path d="m14 4 6 6M17 7l-9.5 9.5-3 .5.5-3L14.5 4.5"/><path d="m11 8 5 5M4 20l3-3"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8.4 8 9 4.6-.6 8-4.5 8-9V6l-8-3Z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  paw: '<circle cx="7" cy="10" r="1.8"/><circle cx="11" cy="6.5" r="1.8"/><circle cx="15.5" cy="7" r="1.8"/><circle cx="18" cy="11" r="1.8"/><path d="M8.5 17.5c0-2.5 2-5 4-5s4 2.5 4 5c0 1.5-1.3 2.2-2.6 1.8-1-.3-1.8-.3-2.8 0-1.3.4-2.6-.3-2.6-1.8Z"/>',
};
export const icon = (name, cls = '') =>
  `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name]}</svg>`;

// ---------- ruská modrá koťátko (SVG) – mrká a sleduje kurzor ----------
//  Duhovka je skutečný výřez oka z naší fotky (src/data/iris.mjs), zornice se hýbe podle myši.
let kittenId = 0;
const EYES = [
  { cx: 68, clip: 'M45 93 C49 72 80 70 91 97 C86 113 55 116 45 93Z' },
  { cx: 132, clip: 'M155 93 C151 72 120 70 109 97 C114 113 145 116 155 93Z' },
];
export const kitten = ({ label = '', cls = '', track = true } = {}) => {
  const k = ++kittenId;
  const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"';
  const eyes = EYES.map((e, i) => {
    const flip = i === 1 ? ` transform="translate(${e.cx * 2} 0) scale(-1 1)"` : '';
    return `<g clip-path="url(#kc${k}${i})"><rect x="${e.cx - 26}" y="64" width="52" height="56" fill="#1d3b33"/>` +
      `<g class="${track ? 'pupil ' : ''}look"><g${flip}><image href="${irisDataUri}" x="${e.cx - 31}" y="66" width="62" height="56" preserveAspectRatio="none"/></g>` +
      `<ellipse cx="${e.cx}" cy="94" rx="22" ry="19" fill="url(#ki${k})"/>` +
      `<ellipse cx="${e.cx}" cy="94" rx="4.6" ry="14" fill="#06090d"/></g>` +
      `<circle cx="${e.cx + 6}" cy="86" r="3.6" fill="#fff" opacity=".92"/><circle cx="${e.cx - 7}" cy="101" r="1.6" fill="#fff" opacity=".55"/>` +
      `<path class="lid" d="M${e.cx - 26} 66H${e.cx + 26}V118H${e.cx - 26}Z" fill="#8d9db1"/></g>` +
      `<path d="${e.clip}" fill="none" stroke="#26313d" stroke-width="2.6" stroke-linejoin="round"/>`;
  }).join('');
  return `<svg class="kitten cat-eyes ${cls}" viewBox="0 0 200 172" ${a11y}><defs>` +
    `<linearGradient id="kf${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b8ca"/><stop offset=".5" stop-color="#8697ad"/><stop offset="1" stop-color="#65778f"/></linearGradient>` +
    `<radialGradient id="kh${k}" cx="50%" cy="30%" r="55%"><stop offset="0" stop-color="#dfe8f2" stop-opacity=".55"/><stop offset="1" stop-color="#dfe8f2" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="ki${k}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#34d399" stop-opacity=".05"/><stop offset=".75" stop-color="#10b981" stop-opacity=".18"/><stop offset="1" stop-color="#064e3b" stop-opacity=".55"/></radialGradient>` +
    `<linearGradient id="ke${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7b3bd"/><stop offset="1" stop-color="#b9838f"/></linearGradient>` +
    `<linearGradient id="kt${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3540"/><stop offset=".18" stop-color="#9c5a69"/><stop offset=".42" stop-color="#ec95a7"/><stop offset="1" stop-color="#f0a1b1"/></linearGradient>` +
    EYES.map((e, i) => `<clipPath id="kc${k}${i}"><path d="${e.clip}"/></clipPath>`).join('') +
    `</defs>` +
    // uši
    `<path d="M30 74 L36 6 Q40 2 45 6 L92 42Z" fill="url(#kf${k})"/><path d="M170 74 L164 6 Q160 2 155 6 L108 42Z" fill="url(#kf${k})"/>` +
    `<path d="M42 62 L44 20 L80 44Z" fill="url(#ke${k})" opacity=".75"/><path d="M158 62 L156 20 L120 44Z" fill="url(#ke${k})" opacity=".75"/>` +
    // hlava
    `<path class="head" d="M100 38 C140 38 174 56 181 94 C185 118 176 134 166 146 C152 162 128 168 100 168 C72 168 48 162 34 146 C24 134 15 118 19 94 C26 56 60 38 100 38Z" fill="url(#kf${k})"/>` +
    `<path d="M100 38 C140 38 174 56 181 94 C185 118 176 134 166 146 C152 162 128 168 100 168 C72 168 48 162 34 146 C24 134 15 118 19 94 C26 56 60 38 100 38Z" fill="url(#kh${k})"/>` +
    // čumáček a tlamička
    `<ellipse cx="87" cy="139" rx="15" ry="11" fill="#c4d1df" opacity=".5"/><ellipse cx="113" cy="139" rx="15" ry="11" fill="#c4d1df" opacity=".5"/>` +
    `<ellipse class="mouth-gap" cx="100" cy="140.5" rx="6.5" ry="3.6" fill="#4a3540"/>` +
    `<g class="tongue"><path d="M96.4 138.5 C95.8 142.5 94.8 146.5 96.4 148.6 Q100 151.2 103.6 148.6 C105.2 146.5 104.2 142.5 103.6 138.5Z" fill="url(#kt${k})"/>` +
    `<path d="M95.6 144.5 C95.2 146.5 95.3 147.8 96.4 148.6 Q100 151.2 103.6 148.6 C104.7 147.8 104.8 146.5 104.4 144.5" fill="none" stroke="#c06a7b" stroke-width=".8" stroke-linecap="round"/><path d="M100 143.5 V147.5" stroke="#c96f80" stroke-width=".8" stroke-linecap="round"/></g>` +
    `<path d="M94 122 Q100 118 106 122 Q103 129 100 130 Q97 129 94 122Z" fill="#6a5f6e"/>` +
    `<path d="M100 130 V136 M100 136 Q95 142 89 139 M100 136 Q105 142 111 139" fill="none" stroke="#4d5868" stroke-width="1.8" stroke-linecap="round"/>` +
    `<path class="whisker" d="M76 133 32 126M76 139 30 141M77 145 36 156M124 133 168 126M124 139 170 141M123 145 164 156"/>` +
    eyes + `</svg>`;
};
// ---------- mapka ČR s doporučenými stanicemi ----------
export const czMap = (t, list) => {
  const m = t.catteries.map;
  const cities = MAP_CITIES.map((c) => {
    const [x, y] = project(c.lon, c.lat);
    const pos = { left: [x - 9, y + 5, 'end'], below: [x, y + 21, 'middle'], above: [x, y - 11, 'middle'] }[c.label] || [x + 9, y + 5, ''];
    return `<g class="map-city"><circle cx="${x}" cy="${y}" r="4"/><text x="${pos[0]}" y="${pos[1]}"${pos[2] ? ` text-anchor="${pos[2]}"` : ''}>${esc(m.cities[c.id])}</text></g>`;
  }).join('');
  // kočička nad tečkou, název stanice vpravo na střed kočičky, obec vpravo u tečky; celý pin je odkaz
  const pins = list.filter((c) => c.geo).map((c) => {
    const [x, y] = project(c.geo.lon, c.geo.lat);
    const left = c.geo.label === 'left';
    const end = left ? ' text-anchor="end"' : '';
    const cat = kitten({ cls: 'map-kitten', track: false }).replace('<svg ', `<svg x="${x - 21}" y="${y - 44}" width="42" height="36" `);
    return `<a class="map-pin" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(`${c.name} – ${c.region || ''}`)}">` +
      `<circle class="map-pulse" cx="${x}" cy="${y}" r="5"/><circle class="map-dot" cx="${x}" cy="${y}" r="5"/>${cat}` +
      `<text class="map-name" x="${left ? x - 26 : x + 26}" y="${y - 21}"${end}>${esc(c.name)}</text>` +
      `<text class="map-town" ${c.geo.town === 'below' ? `x="${x}" y="${y + 21}" text-anchor="middle"` : `x="${left ? x - 11 : x + 11}" y="${y + 9}"${end}`}>${esc(c.region || '')}</text></a>`;
  }).join('');
  return `<figure class="cz-map glass"><svg viewBox="0 0 ${MAP_W} ${MAP_H}" role="group" aria-label="${esc(m.aria)}">` +
    `<path class="map-land" d="${CZ_OUTLINE}"/>${cities}${pins}</svg>` +
    `<figcaption>${esc(m.caption)}</figcaption></figure>`;
};
// zpětná kompatibilita
export const catEyes = (label, cls = '') => kitten({ label, cls });
export const logoSvg = () => kitten({ cls: 'logo-kitten' });

// ---------- značková loga sociálních sítí ----------
let brandId = 0;
export const brand = (name, cls = '') => {
  const c = cls ? ` class="brand-logo ${cls}"` : ' class="brand-logo"';
  if (name === 'youtube')
    return `<svg${c} viewBox="0 0 28 20" aria-hidden="true" focusable="false"><rect width="28" height="20" rx="5.6" fill="#FF0000"/><path d="M11.2 5.7v8.6l7.4-4.3z" fill="#fff"/></svg>`;
  if (name === 'instagram') {
    const id = `igg${++brandId}`;
    return `<svg${c} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><defs><radialGradient id="${id}" cx="30%" cy="107%" r="150%"><stop offset="0" stop-color="#fdf497"/><stop offset=".05" stop-color="#fdf497"/><stop offset=".45" stop-color="#fd5949"/><stop offset=".6" stop-color="#d6249f"/><stop offset=".9" stop-color="#285AEB"/></radialGradient></defs><rect width="24" height="24" rx="6" fill="url(#${id})"/><rect x="5" y="5" width="14" height="14" rx="4.2" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="12" cy="12" r="3.4" fill="none" stroke="#fff" stroke-width="1.8"/><circle cx="16.4" cy="7.6" r="1.05" fill="#fff"/></svg>`;
  }
  if (name === 'facebook')
    return `<svg${c} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="12" fill="#1877F2"/><path d="M13.4 24v-8.4h2.8l.4-3.3h-3.2v-2.1c0-.95.27-1.6 1.63-1.6h1.7V5.6a23 23 0 0 0-2.5-.13c-2.46 0-4.15 1.5-4.15 4.27v2.5H7.3v3.3h2.8V24z" fill="#fff"/></svg>`;
  if (name === 'mail')
    return `<svg${c} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="24" height="24" rx="6" fill="#10B981"/><rect x="5" y="7" width="14" height="10" rx="2" fill="none" stroke="#03140d" stroke-width="1.7"/><path d="m5.6 8 6.4 4.8L18.4 8" fill="none" stroke="#03140d" stroke-width="1.7" stroke-linejoin="round"/></svg>`;
  return '';
};

// ---------- e-mail chráněný proti botům ----------
export const emailLink = (t, cls = '', { subject = '', text = '', iconHtml = '' } = {}) =>
  `<a href="#" class="${cls}" data-mail-u="${esc(site.email.user)}" data-mail-d="${esc(site.email.domain)}"${subject ? ` data-mail-s="${esc(subject)}"` : ''}>${iconHtml || icon('mail')}${text ? `<span>${esc(text)}</span>` : `<span data-mail-label>${esc(t.ui.emailNoJs)}</span>`}</a>`;

const kittenMono = () => `<span class="mono mono-cat" aria-hidden="true">${kitten({ cls: 'mono-kitten' })}</span>`;

// ---------- seznam stanic jako "quick" odkazy ----------
export const quickCatteries = () =>
  `<ul class="quick-list" role="list">${catteries
    .map((c) => `<li>${ext(c.url, `${kittenMono()}${esc(c.name)}`)}</li>`)
    .join('')}</ul>`;

// ---------- kontextová doporučovací lišta ----------
export const recBar = (t) =>
  `<aside class="recbar glass reveal" aria-label="${esc(t.recBar.title)}"><span class="icon-chip recbar-icon">${icon('paw')}</span>` +
  `<div class="recbar-text"><strong>${esc(t.recBar.title)}</strong><span>${esc(t.recBar.text)}</span></div>${quickCatteries()}</aside>`;

// ---------- karta stanice ----------
export const catteryCard = (c, t, headingTag = 'h3') => {
  const tx = t.catteries.items[c.id] ?? {};
  const region = c.region ? `${c.region}, ${t.catteries.region}` : t.catteries.region;
  const ctaLabel = t.catteries.cta[c.ctaType] ?? t.catteries.cta.web;
  const ctaIcon = c.ctaType === 'instagram' ? 'instagram' : c.ctaType === 'facebook' ? 'facebook' : 'external';
  return `<article class="cattery glass reveal" id="stanice-${c.id}">
  <span class="cattery-rank" aria-hidden="true"></span>
  <div class="cattery-head">${kittenMono()}<div><${headingTag}>${esc(c.name)}</${headingTag}><span class="cattery-region">${icon('pin')}${esc(region)}</span></div></div>
  <p class="cattery-tag">${esc(tx.tagline ?? '')}</p>
  <ul class="badges" role="list" aria-label="${esc(t.ui.verified)}">${c.badges.map((b) => `<li>${icon('check')}${esc(t.catteries.badges[b])}</li>`).join('')}</ul>
  <p>${esc(tx.text ?? '')}</p>
  ${ext(c.url, `${icon(ctaIcon)}${esc(ctaLabel)}<span class="sr-only"> – ${esc(c.name)} ${esc(t.ui.externalNote)}</span>`, { cls: 'btn btn--primary btn--block' })}
  ${c.instagram && c.ctaType !== 'instagram' ? ext(c.instagram, `${icon('instagram')}Instagram`, { cls: 'btn btn--ghost btn--sm btn--block' }) : ''}
</article>`;
};

// ---------- drobečky ----------
export const breadcrumbs = (lang, key, t) => {
  if (key === 'home') return '';
  const parent = parentKeys(key).map((pk) => `<li><a href="${pagePath(lang, pk)}">${esc(t.pages[pk].crumb)}</a></li>`).join('');
  return `<nav class="crumbs" aria-label="${esc(t.ui.breadcrumbs)}"><ol role="list"><li><a href="${pagePath(lang, 'home')}">${esc(t.pages.home.crumb)}</a></li>${parent}<li aria-current="page">${esc(t.pages[key].crumb)}</li></ol></nav>`;
};

// ---------- rozbalovací menu „Vrhy koťátek“ (jako přepínač jazyků – <details>) ----------
const littersDrop = (lang, key, t) => {
  const inLitters = key === 'litters' || parentKeys(key).includes('litters');
  const items = [...litterLetters].reverse().map((L) => {
    const lp = litterPages.find((x) => x.letter === L);
    const k = `litter-${L}`;
    return `<li><a href="${pagePath(lang, k)}"${k === key ? ' aria-current="page"' : ''}><span class="drop-badge" aria-hidden="true">${L}</span>${esc(t.pages[k].navLabel)}<small>${lp ? lp.born.slice(0, 4) : ''}</small></a></li>`;
  }).join('');
  return `<li class="nav-drop"><details class="drop"><summary${inLitters ? ' aria-current="page"' : ''}>${esc(t.pages.litters.navLabel)}${icon('chevron', 'drop-chev')}</summary>` +
    `<ul class="drop-menu" role="list"><li class="drop-all"><a href="${pagePath(lang, 'litters')}"${key === 'litters' ? ' aria-current="page"' : ''}>${esc(t.ui.allLitters)}${icon('arrow')}</a></li>${items}</ul></details></li>`;
};

// ---------- hlavička ----------
export const header = (lang, key, t) => {
  const navKeys = pageOrder.map((p) => p.key).filter((k) => !navHidden.includes(k));
  const navItems = navKeys
    .map((k) => (k === 'litters' ? littersDrop(lang, key, t) : `<li><a href="${pagePath(lang, k)}"${k === key || parentKey(key) === k ? ' aria-current="page"' : ''}>${esc(t.pages[k].navLabel)}</a></li>`))
    .join('');
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="${pagePath(lang, 'home')}">${logoSvg()}<span class="brand-text"><span class="brand-name">${esc(site.brand).replace(',', '<span class="brand-comma">,</span>')}</span><span class="brand-sub">${esc(t.schema.breed)}</span></span></a>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${icon('menu')}<span class="sr-only">${esc(t.ui.menu)}</span></button>
    <nav class="nav" id="site-nav" aria-label="${esc(t.ui.mainNav)}" data-open="false">
      <ul class="nav-list" role="list">${navItems}<li><a href="${pagePath(lang, 'home')}#spoluprace">${esc(t.ui.coopNav)}</a></li></ul>
      ${langSwitcher(lang, key, t)}
      <a class="btn btn--primary btn--sm header-cta" href="${pagePath(lang, 'catteries')}"${key === 'catteries' ? ' aria-current="page"' : ''}>${esc(t.ui.headerCta)}</a>
    </nav>
  </div>
</header>`;
};

export const langSwitcher = (lang, key, t) => {
  const cur = site.languages.find((l) => l.code === lang);
  const items = site.languages
    .filter((l) => l.enabled || site.showUpcomingLanguages)
    .map((l) =>
      l.enabled
        ? `<li><a href="${pagePath(l.code, key)}" hreflang="${l.hreflang}" lang="${l.hreflang}"${l.code === lang ? ' aria-current="true"' : ''}>${flag(l.code)}<span class="lang-name">${esc(l.label)}</span> <small>${l.short}</small></a></li>`
        : `<li><span aria-disabled="true" lang="${l.hreflang}">${flag(l.code)}<span class="lang-name">${esc(l.label)}</span> <small>${esc(t.ui.upcoming)}</small></span></li>`
    )
    .join('');
  return `<details class="lang"><summary aria-label="${esc(t.ui.language)}: ${esc(cur.label)}">${flag(cur.code)}${cur.short}</summary><ul class="lang-menu" role="list">${items}</ul></details>`;
};

// ---------- patička ----------
export const footer = (lang, t) => {
  const year = new Date().getFullYear();
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      ${catEyes(t.footer.eyesLabel, 'footer-eyes')}
      <p>${esc(t.footer.about)}</p>
    </div>
    <div>
      <h2>${esc(t.footer.catteriesTitle)}</h2>
      <ul class="footer-links" role="list">${catteries.map((c) => `<li>${ext(c.url, `${icon('arrow')}${esc(c.name)}`)}</li>`).join('')}</ul>
    </div>
    <div>
      <h2>${esc(t.footer.linksTitle)}</h2>
      <ul class="footer-links" role="list">${pageOrder.filter((p) => p.key !== 'privacy').map((p) => `<li><a href="${pagePath(lang, p.key)}">${esc(t.pages[p.key].navLabel)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h2>${esc(t.footer.followTitle)}</h2>
      <ul class="footer-links footer-social" role="list">
        <li>${ext(site.social.instagram.url, `${brand('instagram')}<span>Instagram <small>@${esc(site.social.instagram.handle)}</small></span>`)}</li>
        <li>${ext(site.social.youtube.url, `${brand('youtube')}<span>YouTube <small>${esc(site.social.youtube.handle)}</small></span>`)}</li>
        <li>${ext(site.social.facebook.url, `${brand('facebook')}<span>Facebook</span>`)}</li>
        <li>${emailLink(t, '', { iconHtml: brand('mail') })}</li>
      </ul>
      <p class="footer-coop"><a class="link" href="${pagePath(lang, 'home')}#spoluprace">${esc(t.footer.coopLink)}</a></p>
    </div>
  </div>
  <div class="container footer-bottom"><span>© ${site.founded}–${year} ${esc(t.brandLong)}. ${esc(t.footer.rights)}</span><span>${esc(t.footer.privacy)} <a class="link" href="${pagePath(lang, 'privacy')}">${esc(t.pages.privacy.navLabel)}</a> · <button type="button" class="link-btn" data-consent-open>${esc(t.footer.cookieSettings)}</button></span></div>
</footer>
${site.gaId ? `<div class="consent glass" id="consent" role="region" aria-labelledby="consent-title" data-ga="${esc(site.gaId)}" hidden>
  <div><p class="consent-title" id="consent-title">${esc(t.consent.title)}</p><p>${esc(t.consent.text)}</p></div>
  <div class="consent-actions"><button type="button" class="btn btn--ghost btn--sm" data-consent="denied">${esc(t.consent.reject)}</button><button type="button" class="btn btn--primary btn--sm" data-consent="granted">${esc(t.consent.accept)}</button></div>
</div>` : ''}
<div class="sticky-cta glass" role="complementary" aria-label="${esc(t.ctaBar.text)}"><span>${esc(t.ctaBar.text)}</span><a class="btn btn--primary btn--sm" href="${pagePath(lang, 'catteries')}">${esc(t.ctaBar.button)}</a></div>`;
};

// ---------- lightbox (jeden na stránku) ----------
export const lightboxDialog = (t, label) => `<dialog class="lightbox" id="lightbox" aria-label="${esc(label)}">
  <figure><img src="data:," alt="" width="1200" height="1200"><figcaption></figcaption></figure>
  <button class="lb-btn lb-close" type="button">${icon('close')}<span class="sr-only">${esc(t.ui.close)}</span></button>
  <a class="btn btn--primary btn--sm lb-dl" href="#" download hidden>${icon('download')}${esc(t.ui.download)}</a>
  <button class="lb-btn lb-prev" type="button">${icon('left')}<span class="sr-only">${esc(t.ui.prev)}</span></button>
  <button class="lb-btn lb-next" type="button">${icon('right')}<span class="sr-only">${esc(t.ui.next)}</span></button>
</dialog>`;
