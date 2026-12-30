// =============================================================
//  Obsah jednotlivých stránek
// =============================================================
import { site } from '../../site.config.mjs';
import { readFileSync } from 'node:fs';
import { catteries } from '../data/catteries.mjs';
import { videos, promo, litters, extraPlaylists } from '../data/videos.mjs';
import { ytImg, ytCropped } from '../data/yt-frames.mjs';
import { gallery, instagramFallback, facebookPhotos } from '../data/gallery.mjs';
import { litterPages } from '../data/litter-pages.mjs';
import { photosFor } from '../data/kitten-photos.mjs';
import { pedigrees, pedigreeOf, kittenPhoto, females, fatherName, motherName } from '../data/pedigrees.mjs';
import { articles, localArticle } from '../data/articles.mjs';
import { trText, trStory } from '../i18n/data-tr.mjs';
import {
  esc, ext, icon, picture, pagePath, catEyes, czMap, quickCatteries, recBar, catteryCard,
  breadcrumbs, emailLink, largestJpg, brand, lightboxDialog,
} from './components.mjs';

// ---------- sekce ----------
const sectionHead = (eyebrow, h2, lead, { center = false, id = '' } = {}) =>
  `<div class="section-head${center ? ' center' : ''}">${eyebrow ? `<p class="eyebrow">${esc(eyebrow)}</p>` : ''}<h2${id ? ` id="${id}"` : ''}>${esc(h2)}</h2>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</div>`;

const hero = (lang, t) => `
<section class="hero" aria-labelledby="hero-title">
  <div class="container">
    <div class="hero-grid">
      <div>
        <p class="eyebrow">${esc(t.hero.eyebrow)}</p>
        <h1 id="hero-title">${t.hero.h1}</h1>
        <p class="lead">${esc(t.hero.lead)}</p>
        <div class="hero-ctas">
          <a class="btn btn--primary" href="#stanice">${icon('paw')}${esc(t.hero.ctaPrimary)}</a>
          <a class="btn btn--ghost" href="#vrhy">${icon('play')}${esc(t.hero.ctaSecondary)}</a>
        </div>
      </div>
      <div class="hero-media">
        <div class="hero-frame hero-video glass">
          <a class="yt yt--promo" href="https://www.youtube.com/watch?v=${promo.id}" data-yt="${promo.id}" data-title="${esc(promo.title[lang] ?? promo.title.cs)}" target="_blank" rel="noopener noreferrer">
            <img src="${ytImg(promo.id, 'maxresdefault')}" data-fallback="${ytImg(promo.id, 'sddefault')}" alt="" width="1280" height="720" fetchpriority="high" decoding="async">
            <span class="yt-play yt-play--lg">${icon('play')}<span class="sr-only">${esc(t.ui.playVideo)}: ${esc(t.hero.videoTitle)}</span></span>
          </a>
          <p class="hero-video-cap">${brand('youtube', 'brand-logo--lg')}<span><strong>${esc(t.hero.videoTitle)}</strong><span>${esc(t.hero.videoSub)}</span></span></p>
        </div>
        ${catEyes(t.footer.eyesLabel, 'hero-eyes')}
      </div>
    </div>
    <div class="hero-rec">${recBar(t)}</div>
    <dl class="trust trust--${t.hero.trust.length}">${t.hero.trust.map((x) => { const url = x.brand && site.social[x.brand]?.url; return `<div><dt>${x.brand ? brand(x.brand) : ''}${countVal(x.value)}</dt><dd>${url ? ext(url, esc(x.label), { cls: 'trust-link' }) : esc(x.label)}</dd></div>`; }).join('')}</dl>
  </div>
</section>`;

// číslo s animací načítání: '22 300+' → <span data-count="22300">22 300</span>+
const countVal = (v) => { const m = /^([\d\s.,]+)(\+?)$/.exec(v); if (!m) return esc(v); const n = m[1].replace(/\D/g, ''); return `<span class="count" data-count="${n}">${esc(m[1].trim())}</span>${m[2] ? '<span class="count-plus">+</span>' : ''}`; };

const ytThumb = (id, size = 'hqdefault') => ytImg(id, size);

const promoSection = (lang, t) => {
  const title = promo.title[lang] ?? promo.title.cs;
  return `
<section class="section section--tight promo" id="promo" aria-labelledby="promo-title">
  <div class="container">
    <div class="promo-grid">
      <div class="promo-video glass">
        <a class="yt yt--promo" href="https://www.youtube.com/watch?v=${promo.id}" data-yt="${promo.id}" data-title="${esc(title)}" target="_blank" rel="noopener noreferrer">
          <img src="${ytThumb(promo.id, 'maxresdefault')}" data-fallback="${ytThumb(promo.id)}" alt="" width="1280" height="720" loading="lazy" decoding="async">
          <span class="yt-play yt-play--lg">${icon('play')}<span class="sr-only">${esc(t.ui.playVideo)}: ${esc(title)}</span></span>
          <span class="promo-views">${brand('youtube')}${esc(t.promo.views(new Intl.NumberFormat(lang).format(promo.views)))}</span>
        </a>
      </div>
      <div class="promo-text">
        <p class="eyebrow">${esc(t.promo.eyebrow)}</p>
        <h2 id="promo-title">${esc(t.promo.h2)}</h2>
        <p class="lead">${esc(t.promo.lead)}</p>
        <p class="promo-caption">${esc(title)}</p>
        <div class="hero-ctas">
          <a class="btn btn--primary" href="#stanice">${icon('paw')}${esc(t.promo.cta)}</a>
          ${ext(site.social.youtube.url, `${brand('youtube')}${esc(t.promo.ctaYt)}`, { cls: 'btn btn--ghost' })}
        </div>
      </div>
    </div>
  </div>
</section>`;
};

const littersSection = (lang, t) => `
<section class="section" id="vrhy" aria-labelledby="litters-title">
  <div class="container">
    ${sectionHead(t.litters.eyebrow, t.litters.h2, t.litters.lead, { id: 'litters-title' })}
    <ul class="lcards" role="list">${litterPages.map((lp) => litterCard(lp, lang, t, 'h3')).join('')}</ul>
    <div class="ig-actions">
      ${extraPlaylists.map((p) => ext(`https://www.youtube.com/playlist?list=${p.list}`, `${brand('youtube')}${esc(t.litters[p.key])}`, { cls: 'btn btn--ghost' })).join('')}
      ${ext(site.social.youtube.url + '/videos', `${brand('youtube')}${esc(t.litters.more)}`, { cls: 'btn btn--ghost' })}
    </div>
  </div>
</section>`;

const why = (t) => `
<section class="section section--tight" aria-labelledby="why-title">
  <div class="container">
    ${sectionHead(t.why.eyebrow, t.why.h2, '', { id: 'why-title' })}
    <div class="grid grid-4">
      ${t.why.items.map((it) => `<div class="feature glass reveal"><span class="icon-chip">${icon(it.icon)}</span><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></div>`).join('')}
    </div>
  </div>
</section>`;

const catteriesSection = (lang, t, { withLink = true, headingTag = 'h3' } = {}) => `
<section class="section" id="stanice" aria-labelledby="stanice-title">
  <div class="container">
    ${sectionHead(t.catteries.eyebrow, t.catteries.h2, t.catteries.lead, { id: 'stanice-title' })}
    <div class="catteries ${catteries.length > 1 ? 'grid grid-2 catteries--two' : 'catteries--one'}">${catteries.map((c) => catteryCard(c, t, headingTag)).join('')}</div>
    ${t.catteries.note ? `<p class="disclaimer">${icon('info')}<span>${esc(t.catteries.note)}</span></p>` : ''}
    ${withLink ? `<p class="more-link"><a class="link" href="${pagePath(lang, 'catteries')}">${esc(t.catteries.allLink)}</a></p>` : ''}
  </div>
</section>`;

const traits = (t) => `
<div class="traits glass" role="list">
  ${t.breedTeaser.traits.map((tr) => `<div class="trait" role="listitem"><span class="trait-label">${esc(tr.label)}</span><span class="trait-value">${tr.value} ${esc(t.breedTeaser.scale)}</span><div class="trait-bar" aria-hidden="true"><span class="w${tr.value}"></span></div></div>`).join('')}
</div>`;

const breedTeaser = (lang, t) => `
<section class="section" aria-labelledby="breed-title">
  <div class="container split">
    <div>
      ${sectionHead(t.breedTeaser.eyebrow, t.breedTeaser.h2, t.breedTeaser.lead, { id: 'breed-title' })}
      <a class="btn btn--ghost" href="${pagePath(lang, 'breed')}">${esc(t.breedTeaser.cta)}${icon('arrow')}</a>
    </div>
    ${traits(t)}
  </div>
</section>`;

const gallerySection = (t) => `
<section class="section" aria-labelledby="gallery-title">
  <div class="container">
    ${sectionHead(t.gallery.eyebrow, t.gallery.h2, t.gallery.lead, { id: 'gallery-title' })}
    <ul class="gallery" role="list">
      ${gallery.map((name, i) => {
        const full = largestJpg(name);
        const alt = t.images[name] ?? '';
        return `<li><button type="button" data-lightbox data-full="${full.src}" data-w="${full.w}" data-h="${full.h}" data-alt="${esc(alt)}" aria-label="${esc(t.ui.openPhoto)}: ${esc(alt)}">${picture(name, { alt, sizes: '(max-width: 560px) 46vw, (max-width: 1180px) 19vw, 220px', cover: 1 })}</button></li>`;
      }).join('')}
    </ul>
  </div>
</section>
<dialog class="lightbox" id="lightbox" aria-label="${esc(t.gallery.h2)}">
  <figure><img src="data:," alt="" width="1200" height="1200"><figcaption></figcaption></figure>
  <button class="lb-btn lb-close" type="button">${icon('close')}<span class="sr-only">${esc(t.ui.close)}</span></button>
  <button class="lb-btn lb-prev" type="button">${icon('left')}<span class="sr-only">${esc(t.ui.prev)}</span></button>
  <button class="lb-btn lb-next" type="button">${icon('right')}<span class="sr-only">${esc(t.ui.next)}</span></button>
</dialog>`;

const videoCard = (v, lang, t) => {
  const title = v.title[lang] ?? v.title.cs;
  const desc = v.desc[lang] ?? v.desc.cs;
  return `<article class="video-card glass reveal">
  <a class="yt" href="https://www.youtube.com/watch?v=${v.id}" data-yt="${v.id}" data-title="${esc(title)}" target="_blank" rel="noopener noreferrer">
    <img src="${ytImg(v.id, 'hqdefault')}" alt="" width="480" height="360" loading="lazy" decoding="async">
    <span class="yt-play">${icon('play')}<span class="sr-only">${esc(t.ui.playVideo)}: ${esc(title)}</span></span>
    ${v.views ? `<span class="promo-views promo-views--sm">${brand('youtube')}${esc(t.youtube.views(new Intl.NumberFormat(lang).format(v.views)))}</span>` : ''}
  </a>
  <div class="video-body"><h3>${esc(title)}</h3><p>${esc(desc)}</p></div>
</article>`;
};

const statsList = (stats) =>
  `<ul class="social-stats" role="list">${stats.map((x) => `<li><strong>${countVal(x.value)}</strong><span>${esc(x.label)}</span></li>`).join('')}</ul>`;

// společný rámeček pro YouTube / Instagram / Facebook (stejný vzhled)
const socialPanel = ({ kind, url, label, eyebrow, h2, id, lead, stats, cta, body = '', compact = false }) => `
<div class="social-panel social-panel--${kind}${compact ? ' social-panel--compact' : ''} glass reveal">
  <div class="social-head">
    ${ext(url, brand(kind, 'brand-logo--xxl'), { cls: 'social-logo', label })}
    <div class="social-head-text">
      <p class="eyebrow">${eyebrow}</p>
      <h2${id ? ` id="${id}"` : ''}>${esc(h2)}</h2>
      ${lead ? `<p class="lead">${esc(lead)}</p>` : ''}
    </div>
    <div class="social-side">${statsList(stats)}${ext(url.includes('youtube') ? url + '?sub_confirmation=1' : url, `${brand(kind)}${esc(cta)}`, { cls: 'btn btn--primary' })}</div>
  </div>
  ${body}
</div>`;

const youtubeSection = (lang, t) => `
<section class="section" id="videa" aria-labelledby="yt-title">
  <div class="container">
    ${socialPanel({
      kind: 'youtube', url: site.social.youtube.url, label: `YouTube ${site.social.youtube.handle}`,
      eyebrow: `${esc(t.youtube.eyebrow)} · ${esc(site.social.youtube.handle)}`, h2: t.youtube.h2, id: 'yt-title', lead: t.youtube.lead,
      stats: t.youtube.stats, cta: t.youtube.cta,
      body: `<div class="grid grid-3 social-videos">${[promo, ...videos].slice(0, 6).map((v) => videoCard(v, lang, t)).join('')}</div>
    <p class="note">${esc(t.youtube.privacy)}</p>`,
    })}
  </div>
</section>`;

const instagramSection = (t, igData) => {
  const posts = igData?.posts?.length
    ? igData.posts.slice(0, 6).map((p) => `<li>${ext(p.permalink, `<img src="${esc(p.image)}" alt="${esc(p.alt || t.instagram.fallbackAlt)}" width="${p.width || 640}" height="${p.height || 640}" loading="lazy" decoding="async">`)}</li>`)
    : instagramFallback.map((name) => `<li>${ext(site.social.instagram.url, picture(name, { alt: t.images[name] ?? t.instagram.fallbackAlt, sizes: '(max-width: 860px) 31vw, 190px', cover: 1 }))}</li>`);
  return `
<section class="section" id="instagram" aria-labelledby="ig-title">
  <div class="container stack-social">
    ${socialPanel({
      kind: 'instagram', url: site.social.instagram.url, label: `Instagram @${site.social.instagram.handle}`,
      eyebrow: `${esc(t.instagram.eyebrow)} · @${esc(site.social.instagram.handle)}`, h2: t.instagram.h2, id: 'ig-title', lead: t.instagram.lead,
      stats: t.instagram.stats, cta: t.instagram.cta,
      body: `<ul class="ig-grid" role="list">${posts.join('')}</ul>`,
    })}
    ${socialPanel({
      kind: 'facebook', url: site.social.facebook.url, label: 'Facebook Russian Blue Cattery Vamiron, CZ', compact: true,
      eyebrow: esc(t.facebook.eyebrow), h2: t.facebook.h2, lead: t.facebook.lead, stats: t.facebook.stats, cta: t.facebook.cta,
      body: `<ul class="ig-grid" role="list">${facebookPhotos.map((name, i) => `<li>${ext(site.social.facebook.url, picture(name, { alt: `${t.facebook.photoAlt} (${i + 1})`, sizes: '(max-width: 860px) 31vw, 190px', cover: 1 }))}</li>`).join('')}</ul>`,
    })}
  </div>
</section>`;
};

const coopSection = (lang, t) => `
<section class="section" id="spoluprace" aria-labelledby="coop-title">
  <div class="container">
    <div class="coop glass reveal">
      <div class="coop-main">
        <p class="eyebrow">${esc(t.coop.eyebrow)}</p>
        <h2 id="coop-title">${esc(t.coop.h2)}</h2>
        <p class="lead">${esc(t.coop.lead)}</p>
        <h3>${esc(t.coop.offerTitle)}</h3>
        <ul class="bullets" role="list">${t.coop.offer.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul>
        <p class="coop-partners"><span>${esc(t.coop.partnersTitle)}:</span>${site.partners.map((p) => ext(p.url, esc(p.name), { cls: 'partner-link' })).join('')}</p>
        <div class="hero-ctas">
          ${emailLink(t, 'btn btn--primary', { subject: t.coop.mailSubject, text: t.coop.cta })}
        </div>
        <p class="note">${esc(t.coop.note)}</p>
      </div>
      <div class="coop-side">
        <h3>${esc(t.coop.statsTitle)}</h3>
        <ul class="coop-stats" role="list">${t.coop.stats.map((s) => { const url = s.brand && site.social[s.brand]?.url; const inner = `${s.brand ? brand(s.brand, 'brand-logo--lg') : `<span class="icon-chip">${icon('globe')}</span>`}<span><strong>${countVal(s.value)}</strong><span>${esc(s.label)}</span>${url ? `<span class="coop-url">${esc(url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, ''))}</span>` : ''}</span>`; return `<li>${url ? ext(url, inner, { cls: 'coop-stat-link' }) : inner}</li>`; }).join('')}</ul>
      </div>
    </div>
  </div>
</section>`;

const faqSection = (t) => `
<section class="section" id="faq" aria-labelledby="faq-title">
  <div class="container">
    ${sectionHead(t.faq.eyebrow, t.faq.h2, '', { id: 'faq-title' })}
    <div class="faq">
      ${t.faq.items.map((f, i) => `<details class="glass"${i === 0 ? ' open' : ''}><summary>${esc(f.q)}${icon('plus')}</summary><div class="answer"><p>${f.a}</p></div></details>`).join('')}
    </div>
  </div>
</section>`;

// Seznam varovných signálů; na prvním místě je vždy chybějící evropský pas (t.euPassport)
const warningList = (t, items, cls = 'flags glass') => {
  const row = (html) => `<li>${icon('alert')}<span>${html}</span></li>`;
  return `<ul class="${cls}" role="list">${row(`<strong>${esc(t.euPassport.t)}</strong> ${esc(t.euPassport.d)}`)}${items.map((x) => row(esc(x))).join('')}</ul>`;
};

const guideTeaser = (lang, t) => `
<section class="section section--tight" aria-labelledby="flags-title">
  <div class="container split">
    <div>
      <h2 id="flags-title" class="section-head">${esc(t.guideTeaser.h2)}</h2>
      <a class="btn btn--ghost" href="${pagePath(lang, 'guide')}">${esc(t.guideTeaser.cta)}${icon('arrow')}</a>
    </div>
    ${warningList(t, t.guideTeaser.items, 'flags glass reveal')}
  </div>
</section>`;

const aboutTeaser = (lang, t) => `
<section class="section" aria-labelledby="about-title">
  <div class="container split">
    <div class="cats-duo">
      <a class="cat-card-link" href="${pagePath(lang, 'article-vanessa-ruska-modra-kocka')}"><figure class="cat-card glass">${picture('vanessa-ruska-modra', { alt: t.images['vanessa-ruska-modra'], sizes: '(max-width: 860px) 45vw, 280px', cover: 0.8 })}<figcaption><strong>${esc(t.aboutTeaser.vanessa.name)}</strong><span>${esc(t.aboutTeaser.vanessa.meta)}</span><span class="cat-card-litters">${esc(t.aboutTeaser.vanessa.litters)}</span><span class="cat-card-more">${esc(t.aboutTeaser.profile)}${icon('arrow')}</span></figcaption></figure></a>
      <a class="cat-card-link" href="${pagePath(lang, 'article-adele-vamiron-ruska-modra-kocka')}"><figure class="cat-card glass">${picture('adele-ruska-modra', { alt: t.images['adele-ruska-modra'], sizes: '(max-width: 860px) 45vw, 280px', cover: 0.8 })}<figcaption><strong>${esc(t.aboutTeaser.adele.name)}</strong><span>${esc(t.aboutTeaser.adele.meta)}</span><span class="cat-card-litters">${esc(t.aboutTeaser.adele.litters)}</span><span class="cat-card-more">${esc(t.aboutTeaser.profile)}${icon('arrow')}</span></figcaption></figure></a>
    </div>
    <div>
      ${sectionHead(t.aboutTeaser.eyebrow, t.aboutTeaser.h2, t.aboutTeaser.text, { id: 'about-title' })}
      <a class="btn btn--ghost" href="${pagePath(lang, 'about')}">${esc(t.aboutTeaser.cta)}${icon('arrow')}</a>
    </div>
  </div>
</section>`;

const pageHero = (lang, key, t) => `
<section class="page-hero">
  <div class="container">
    ${breadcrumbs(lang, key, t)}
    <h1>${esc(t.pages[key].h1)}</h1>
    <p class="lead">${esc(t.pages[key].lead)}</p>
  </div>
</section>`;

// ---------- stránky vrhů ----------
// angličtina má měsíc slovem (10 Feb 2017), číslem by si ho Američané a Evropané spletli se dnem
const fmtDate = (iso, lang) => new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: lang === 'en' ? 'short' : 'numeric', year: 'numeric' }).format(new Date(`${iso}T12:00:00`));
const gram = (lang) => (lang === 'ru' ? 'г' : 'g');
const daysBetween = (a, b) => Math.round((new Date(`${b}T12:00:00`) - new Date(`${a}T12:00:00`)) / 864e5);
// barvy koťátek podle pohlaví: kluci zeleno-modré, holky růžovo-oranžové
const KCOL = { m: ['#34D399', '#60A5FA', '#818CF8', '#8FA8C8'], f: ['#F08FB0', '#FB923C', '#F87171', '#E879F9', '#F4B860'] };
const kittenColors = (lp) => { const n = { m: 0, f: 0 }; return lp.kittens.map((k) => { const s = females.has(k.name) ? 'f' : 'm'; const i = n[s]++; return { sex: s, cls: `dot dot-${s}${i}`, hex: KCOL[s][i % KCOL[s].length] }; }); };

// Graf vah: každé koťátko má vlastní řádek, všechny řádky mají stejné měřítko i osu dnů.
// Rozměry jsou v procentech přímo v SVG (CSP nepovoluje vložené styly), text tak zůstane čitelný i na mobilu.
// only = pořadí jednoho koťátka: jeho samostatný vyšší graf na stránce koťátka, v barvě podle pohlaví.
const weightChart = (lp, t, only = null) => {
  const single = only != null;
  const [H, TOP, BASE] = single ? [230, 34, 214] : [124, 26, 112];
  const kittens = single ? [lp.kittens[only]] : lp.kittens;
  const pts = lp.weights.map((r) => ({ d: r.date ? daysBetween(lp.born, r.date) : 0, w: single ? [r.w[only]] : r.w })).filter((p) => p.d >= 0 && p.w.some((x) => x != null));
  const maxD = Math.max(...pts.map((p) => p.d));
  const maxW = Math.max(...pts.flatMap((p) => p.w.filter((x) => x != null)));
  const x = (d) => +((d / maxD) * 100).toFixed(2);
  const y = (g) => +(BASE - (g / maxW) * (BASE - TOP)).toFixed(1);
  const kc = kittenColors(lp);
  const color = (i) => (single ? KCOL[kc[only].sex][kc[only].sex === 'm' ? 1 : 0] : kc[i].hex);
  const days = [];
  for (let d = 0; d <= maxD; d += 14) days.push(d);
  const grid = days.map((d) => `<line class="ch-grid" x1="${x(d)}%" x2="${x(d)}%" y1="${TOP - 8}" y2="${BASE}"/>`).join('');
  const series = kittens.map((k, i) => pts.filter((p) => p.w[i] != null).map((p) => [p.d, p.w[i]]));
  const lanes = kittens.map((k, i) => {
    const p = series[i], last = p.at(-1);
    const near = (d) => p.reduce((a, b) => (Math.abs(b[0] - d) < Math.abs(a[0] - d) ? b : a));
    // popsaná měření: narození, asi 4. a 8. týden a poslední vážení
    const marks = [...new Set([p[0], ...(single ? [14, 28, 42, 56, 70, 84] : [28, 56]).filter((d) => d < last[0] - (single ? 6 : 14)).map(near), last])];
    // na mobilu se popisky mezi nimi schovají, aby na sobě neležely
    const minor = (m, j) => (single && j && m !== last && (Math.round(m[0] / 14) % 2 || last[0] - m[0] < 14) ? ' class="ch-minor"' : '');
    const gain = `<strong>${esc(t.litterPage.gain(last[1] - p[0][1], Math.round(last[0] / 7)))}</strong>`;
    const line = p.map(([d, w]) => `${x(d) * 10},${y(w)}`).join(' ');
    return `<li class="wlane${single ? ' wlane--one' : ''}"><p class="wlane-name">${single ? gain : `<span class="${kc[i].cls}" aria-hidden="true"></span><strong>${esc(k.name)}</strong>`}<span class="wlane-now" aria-hidden="true"></span></p>
    <svg class="wlane-plot" width="100%" height="${H}" aria-hidden="true" focusable="false">${grid}<line class="ch-base" x1="0" x2="100%" y1="${BASE}" y2="${BASE}"/><svg width="100%" height="${H}" viewBox="0 0 1000 ${H}" preserveAspectRatio="none"><polygon points="0,${BASE} ${line} ${x(last[0]) * 10},${BASE}" fill="${color(i)}" fill-opacity=".13"/><polyline points="${line}" fill="none" stroke="${color(i)}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
    <g class="ch-marks">${marks.map((m, j) => `<g${minor(m, j)}><circle class="ch-dot" cx="${x(m[0])}%" cy="${y(m[1])}" r="4.5" fill="${color(i)}"/><text class="ch-val" x="${x(m[0])}%" y="${y(m[1]) - (single && !j ? 14 : 11)}" text-anchor="${j ? 'end' : 'start'}">${m[1]} ${gram(t.lang)}</text></g>`).join('')}</g><g class="ch-now" visibility="hidden"><line class="ch-cursor" y1="${TOP - 8}" y2="${BASE}"/><circle class="ch-dot" r="5.5" fill="${color(i)}"/></g></svg></li>`;
  }).join('');
  const axis = days.map((d) => `<text class="ch-lbl" x="${x(d)}%" y="16" text-anchor="${d === 0 ? 'start' : x(d) > 97 ? 'end' : 'middle'}">${d}</text>`).join('');
  const data = { maxD, maxW, top: TOP, base: BASE, s: series };
  return `<figure class="chart glass${single ? ' chart--one' : ''}" data-chart="${esc(JSON.stringify(data))}" data-now="${esc(t.litterPage.chartNow('{w}', '{d}'))}"><figcaption><p class="chart-hint">${esc(single ? t.litterPage.chartHintOne : t.litterPage.chartHint)}</p></figcaption>
  <ul class="wlanes" role="list" aria-label="${esc(single ? t.litterPage.chartLabelOne(kittens[0].name) : t.litterPage.chartLabel(lp.letter))}">${lanes}</ul>
  <div class="waxis"><svg width="100%" height="22" aria-hidden="true" focusable="false">${axis}</svg><p>${esc(t.litterPage.axisDays)}</p></div></figure>`;
};

const weightTable = (lp, t, lang, only = null) => {
  const kc = kittenColors(lp);
  const cols = lp.kittens.map((k, j) => j).filter((j) => only == null || j === only);
  const rows = lp.weights.filter((r) => only == null || r.w[only] != null);
  return `<details class="wtable glass"><summary>${esc(t.litterPage.tableToggle(rows.length))}${icon('plus')}</summary>
  <div class="table-scroll"><table><thead><tr><th scope="col">${esc(t.litterPage.tableDate)}</th>${cols.map((j) => `<th scope="col"><span class="${only == null ? kc[j].cls : `dot dot-${kc[j].sex === 'm' ? 'm1' : 'f0'}`}" aria-hidden="true"></span>${esc(lp.kittens[j].name)}</th>`).join('')}</tr></thead>
  <tbody>${rows.map((r) => `<tr><th scope="row">${esc(r.date ? fmtDate(r.date, lang) : trText(lang, r.label))}</th>${cols.map((j) => `<td>${r.w[j] ?? '–'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`;
};

const ytFacade = (id, title, t, cls = '', big = false) => `<a class="yt${cls}" href="https://www.youtube.com/watch?v=${id}" data-yt="${id}" data-title="${esc(title)}" target="_blank" rel="noopener noreferrer">
    <img${ytCropped.has(id) ? ' class="yt-crop"' : ''} src="${ytImg(id, big ? 'maxresdefault' : 'mqdefault')}"${big ? ` data-fallback="${ytImg(id, 'sddefault')}"` : ''} alt="" width="${big ? 1280 : 320}" height="${big ? 720 : 180}"${big ? '' : ' loading="lazy"'} decoding="async">
    <span class="yt-play yt-play--sm">${icon('play')}<span class="sr-only">${esc(t.ui.playVideo)}: ${esc(title)}</span></span></a>`;

// kolečko koťátka: fotka, nebo silueta kočky, když fotku nemáme
const catSilhouette = '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><path d="M17 9c5 2.500 8.500 6 10.500 9.200a22 22 0 0 1 9 0C38.500 15 42 11.500 47 9c1.800 6 2 11.500 1 16.500 1.300 2.500 2 5 2 7.500 0 5.500-3.200 9.800-7.500 12.300C50 49 55 56 56 66H8c1-10 6-17 13.500-20.700C17.200 42.800 14 38.500 14 33c0-2.500.700-5 2-7.500-1-5-.800-10.500 1-16.500Z"/></svg>';
const avatar = (name, alt, sex, extra = '') => {
  const photo = kittenPhoto(name);
  return `<span class="kitten-avatar kitten-avatar--${sex}"><span class="kitten-pic">${photo ? `<img src="${photo}" alt="${esc(alt)}" width="240" height="240" loading="lazy" decoding="async">` : catSilhouette}</span>${extra}</span>`;
};
const kittenAvatar = (k, c) => avatar(k.name, `${k.name} Vamiron, CZ`, c.sex, `<span class="${c.cls}" aria-hidden="true"></span>`);

const motherArticle = { Vanessa: 'vanessa-ruska-modra-kocka', Adele: 'adele-vamiron-ruska-modra-kocka' };

// Data narození rodičů: z rodokmenů, Warek podle Mirka
const parentBorn = {
  Vanessa: '2015-09-24', Adele: '2017-02-10',
  'CH Czar Pyotr von Rhiannon, DE': '2011-07-10', 'IC Benjamin, CZ': '2011-07-15', 'Cid, CZ': '2015-12-14', 'Warek, CZ': '2019-10-29',
};

// Karty rodičů na stránce vrhu i koťátka: matka růžová, otec modrý, stejný vzhled jako v rodokmenu
const parentCards = (lp, lang, T) => {
  const art = motherArticle[lp.mother];
  const card = (name, full, role, sex) => `${avatar(name, full, sex)}<div><strong>${esc(full)}</strong><span>${esc(role)}</span>${parentBorn[name] ? `<span class="parent-born">${esc(T.parentBorn(fmtDate(parentBorn[name], lang), sex))}</span>` : ''}</div>`;
  const mom = card(lp.mother, motherName(lp), T.mother, 'f');
  return `<ul class="family-grid family-grid--parents" role="list">
      <li class="parent parent--f">${art ? `<a class="parent-link" href="${pagePath(lang, `article-${art}`)}">${mom}${icon('arrow')}</a>` : `<div class="parent-link">${mom}</div>`}</li>
      <li class="parent parent--m"><div class="parent-link">${card(lp.father, fatherName(lp), T.father, 'm')}</div></li>
    </ul>`;
};

const litterPage = (L) => (lang, t) => {
  const i = litterPages.findIndex((x) => x.letter === L);
  const lp = litterPages[i];
  const info = litters.find((x) => x.letter === L);
  const T = t.litterPage;
  const prev = litterPages[i - 1], next = litterPages[i + 1];
  const kc = kittenColors(lp);
  return `
<section class="page-hero page-hero--litter">
  <div class="container">
    ${breadcrumbs(lang, `litter-${L}`, t)}
    <h1><span class="litter-badge" aria-hidden="true">${L}</span>${esc(T.h1Fn(L))} <span class="muted-h">· ${new Date(lp.born).getFullYear()}</span></h1>
    <div class="litter-intro">
      <div class="glass video-main video-main--hero">${ytFacade(lp.main.id, trText(lang, lp.main.title), t, ' yt--promo', true)}<p>${brand('youtube')}${esc(lp.main.bonus ? T.bonusVideoTitle(L) : T.mainVideoTitle)}</p></div>
      <div class="litter-story">${trStory(lang, lp).map((p) => `<p>${esc(p)}</p>`).join('')}</div>
      <dl class="litter-facts">
        <div><dt>${esc(T.factBorn)}</dt><dd>${esc(fmtDate(lp.born, lang))}</dd></div>
        <div><dt>${esc(T.kittensTitle)}</dt><dd>${esc(T.sexes(kc.filter((k) => k.sex === 'm').length, kc.filter((k) => k.sex === 'f').length))}</dd></div>
        <div><dt>${esc(T.birthWeight)}</dt><dd>${Math.min(...lp.kittens.map((k) => k.birth))}–${Math.max(...lp.kittens.map((k) => k.birth))} ${gram(lang)}</dd></div>
        <div><dt>${esc(T.factVideos)}</dt><dd>${esc(T.videosCount(lp.videos.length + 1))}</dd></div>
      </dl>
    </div>
  </div>
</section>
<section class="section section--tight litter-feature" aria-labelledby="fam-title"><div class="container">
  <div class="glass family-band">
    <h2 id="fam-title">${esc(T.parentsTitle)}</h2>
    ${parentCards(lp, lang, T)}
    <h2 class="family-sub">${esc(T.kittensTitle)}</h2>
    <ul class="family-grid family-grid--kittens family-grid--n${lp.kittens.length}" role="list">
      ${lp.kittens.map((k, j) => {
        const weeks = k.lastDate ? Math.round(daysBetween(lp.born, k.lastDate) / 7) : null;
        const ped = pedigreeOf(L, k.name);
        return `<li${ped ? ' class="has-pedigree"' : ''}>${kittenAvatar(k, kc[j])}<div><strong>${ped ? `<a class="kitten-link" href="${pagePath(lang, ped.key)}">${esc(k.name)} Vamiron,&nbsp;CZ</a>` : `${esc(k.name)} Vamiron,&nbsp;CZ`}</strong>
        ${k.time ? `<span>${esc(fmtDate(lp.born, lang))}, ${esc(k.time)}</span>` : ''}<span>${esc(T.birthWeight)} ${k.birth} ${gram(lang)}</span>${weeks ? `<span>${esc(T.lastWeight(k.last, weeks))}</span>` : ''}${ped ? `<span class="kitten-more">${esc(photosOfKitten(L, k.name).length ? t.pedigree.morePhotos : t.pedigree.more)}${icon('arrow')}</span>` : ''}</div></li>`;
      }).join('')}
    </ul>
  </div>
</div></section>
<section class="section section--tight" aria-labelledby="w-title"><div class="container">
  ${sectionHead('', T.weightsTitle, T.weightsLead, { id: 'w-title' })}
  ${weightChart(lp, t)}
  ${weightTable(lp, t, lang)}
</div></section>
<div class="container litter-rec">${recBar(t)}</div>
<section class="section section--tight" aria-labelledby="v-title"><div class="container">
  ${sectionHead('', T.videosTitle, T.videosLead(lp.videos.length + (lp.main ? 1 : 0)), { id: 'v-title' })}
  <ul class="week-videos" role="list">${lp.videos.map((v) => `<li class="glass">${ytFacade(v.id, `${T.h1Fn(L)} – ${trText(lang, v.title)}`, t)}<span>${esc(trText(lang, v.title))}</span></li>`).join('')}</ul>
  <div class="ig-actions">${info ? ext(`https://www.youtube.com/playlist?list=${info.list}`, `${brand('youtube')}${esc(T.playlist)}`, { cls: 'btn btn--ghost' }) : ''}</div>
  <p class="note">${esc(t.youtube.privacy)}</p>
</div></section>
<section class="section section--tight"><div class="container">
  <div class="glass card-pad care-card"><h2>${esc(T.careTitle)}</h2><ul class="bullets care-list" role="list">${T.care.map((c) => `<li>${icon('check')}<span>${esc(c)}</span></li>`).join('')}</ul></div>
</div></section>
<nav class="section section--tight litter-nav" aria-label="${esc(T.all)}"><div class="container litter-nav-inner">
  ${prev ? `<a class="btn btn--ghost" href="${pagePath(lang, `litter-${prev.letter}`)}">${icon('left')}${esc(T.prev)}: ${prev.letter}</a>` : '<span></span>'}
  <a class="btn btn--ghost" href="${pagePath(lang, 'litters')}">${esc(T.all)}</a>
  ${next ? `<a class="btn btn--ghost" href="${pagePath(lang, `litter-${next.letter}`)}">${esc(T.next)}: ${next.letter}${icon('right')}</a>` : '<span></span>'}
</div></nav>`;
};

// ---------- rodokmen koťátka ----------
//  Build vypíše klasickou tabulku (čitelnou i bez JavaScriptu), pedigree.js z ní udělá interaktivní strom.
const pedigreeTable = (p, lang, t) => {
  const { cats, tree, generations } = p.data;
  const size = 2 ** generations;
  const cell = (n) => {
    const c = cats[tree[n - 2]], span = size / 2 ** Math.floor(Math.log2(n));
    if (!c) return `<td class="unk" rowspan="${span}">—</td>`;
    const [name, titles, year, country] = c;
    const meta = [year, country].filter(Boolean).join(' · ');
    return `<td class="${n % 2 ? 'f' : 'm'}" rowspan="${span}"${p.photos[n] ? ` data-photo="${p.photos[n]}"` : ''}>${titles.length ? `<span class="t">${esc(titles.join(', '))}</span> ` : ''}${esc(name)}${meta ? ` <span class="meta">${meta}</span>` : ''}</td>`;
  };
  // řádek i začíná ty předky, jejichž pole buněk začíná právě na něm
  const rows = Array.from({ length: size }, (_, i) => {
    let tds = '';
    for (let g = 1; g <= generations; g++) { const span = size / 2 ** g; if (i % span === 0) tds += cell(2 ** g + i / span); }
    return `<tr>${tds}</tr>`;
  });
  return `<div class="pedigree-wrap" tabindex="0" role="region" aria-label="${esc(`${t.pedigree.title}: ${p.fullName}, CZ`)}"><table class="pedigree" data-name="${esc(p.fullName)}" data-sex="${p.sex}" data-photo="${p.photo}" data-meta="${esc(`${fmtDate(p.born, lang)} · CZ`)}"><caption>${esc(p.fullName)}</caption><tbody>
${rows.join('\n')}
</tbody></table></div>`;
};

// fotky koťátka: nová galerie, případně starší fotky z nového domova
export const photosOfKitten = (letter, name) => {
  const photos = photosFor(letter, name);
  if (photos.length) return photos;
  const slug = litterPages.find((x) => x.letter === letter).homes?.[name];
  return slug ? [1, 2, 3, 4, 5].map((n) => {
    const img = `domov-${slug}-${n}`, full = largestJpg(img);
    const file = { url: full.src, w: full.w, h: full.h };
    return { ...file, shape: '1x1', name: `${slug}-vamiron-${n}.jpg`, thumbs: [file] };
  }) : [];
};

// fotky v řádku mají stejnou výšku (poměr stran drží třída foto--…), klik otevře velkou verzi
const kittenGallery = (name, photos, t) => `<ul class="foto-grid" role="list">${photos.map((p, i) => {
  const alt = t.pedigree.photosAlt(name, i + 1), big = p.thumbs.at(-1), width = (h) => Math.round(h * p.w / p.h);
  return `<li class="foto--${p.shape}"><button type="button" data-lightbox data-full="${p.url}" data-w="${p.w}" data-h="${p.h}" data-alt="${esc(alt)}" data-download="${p.name}" aria-label="${esc(t.ui.openPhoto)}: ${esc(alt)}"><img src="${big.url}" srcset="${p.thumbs.map((x) => `${x.url} ${x.w}w`).join(', ')}" sizes="(max-width: 760px) ${width(150)}px, ${width(280)}px" alt="${esc(alt)}" width="${big.w}" height="${big.h}" loading="lazy" decoding="async"></button></li>`;
}).join('')}</ul>`;

// ---------- stránka koťátka: základní údaje, fotky, rodokmen ----------
const kittenPage = (p) => (lang, t) => {
  const P = t.pedigree, T = t.litterPage;
  const siblings = pedigrees.filter((x) => x.letter === p.letter);
  const lp = litterPages.find((x) => x.letter === p.letter);
  const ki = lp.kittens.findIndex((x) => x.name === p.name);
  const k = lp.kittens[ki];
  const weeks = k.lastDate ? Math.round(daysBetween(lp.born, k.lastDate) / 7) : null;
  const photos = photosOfKitten(p.letter, p.name);
  const facts = [
    [T.factBorn, `${fmtDate(lp.born, lang)}${k.time ? `, ${k.time}` : ''}`],
    [P.sexLabel, P.sex[p.sex]],
    [T.birthWeight, `${k.birth} ${gram(lang)}`],
    weeks && [P.lastWeightLabel(weeks), `${k.last} ${gram(lang)}`],
  ].filter(Boolean);
  return `
<section class="page-hero page-hero--kitten"><div class="container container--wide">
  ${breadcrumbs(lang, p.key, t)}
  <div class="kitten-hero">
    ${avatar(p.name, `${p.fullName}, CZ`, p.sex)}
    <div>
      <h1>${esc(t.pages[p.key].h1)}</h1>
      <p class="kitten-jump">${photos.length ? `<a class="btn btn--ghost btn--sm" href="#fotky">${icon('camera')}${esc(P.photosTitle)} (${photos.length})</a>` : ''}<a class="btn btn--ghost btn--sm" href="#vaha">${icon('scale')}${esc(T.gainTitle)}</a><a class="btn btn--ghost btn--sm" href="#rodokmen">${icon('tree')}${esc(P.title)}</a>${motherArticle[p.name] ? `<a class="btn btn--ghost btn--sm" href="${pagePath(lang, `article-${motherArticle[p.name]}`)}">${esc(T.motherLink)}${icon('arrow')}</a>` : ''}</p>
    </div>
    ${parentCards(lp, lang, T)}
    <dl class="kitten-facts">${facts.map(([dt, dd]) => `<div><dt>${esc(dt)}</dt><dd>${esc(dd)}</dd></div>`).join('')}</dl>
  </div>
</div></section>
${photos.length ? `<section class="section section--kitten" id="fotky" aria-labelledby="f-title"><div class="container container--wide">
  ${sectionHead('', P.photosTitle, P.photosLead, { id: 'f-title' })}
  ${kittenGallery(p.name, photos, t)}
</div></section>${lightboxDialog(t, `${P.photosTitle}: ${p.fullName}, CZ`)}` : ''}
<section class="section section--kitten" id="vaha" aria-labelledby="g-title"><div class="container container--wide">
  ${sectionHead('', T.gainTitle, '', { id: 'g-title' })}
  ${weightChart(lp, t, ki)}
  ${weightTable(lp, t, lang, ki)}
</div></section>
<section class="section section--kitten pedigree-section" id="rodokmen" aria-labelledby="r-title"><div class="container container--wide">
  ${sectionHead('', P.title, P.lead, { id: 'r-title' })}
  ${pedigreeTable(p, lang, t)}
  <p class="note">${esc(P.titles)}</p>
  <p class="note">${esc(P.source)}</p>
</div></section>
<nav class="section section--tight litter-nav" aria-label="${esc(P.siblings)}"><div class="container litter-nav-inner litter-nav-inner--center">
  <a class="btn btn--ghost" href="${pagePath(lang, `litter-${p.letter}`)}">${icon('left')}${esc(t.pages[`litter-${p.letter}`].crumb)}</a>
  ${siblings.filter((x) => x !== p).map((x) => `<a class="btn btn--ghost" href="${pagePath(lang, x.key)}">${esc(x.fullName)}, CZ</a>`).join('')}
</div></nav>`;
};

const littersHub = (lang, t) => {
  const T = t.litterPage;
  return `
<section class="page-hero"><div class="container">
  ${breadcrumbs(lang, 'litters', t)}
  <h1>${esc(t.pages.litters.h1)}</h1>
  <p class="lead">${esc(t.pages.litters.lead)}</p>
</div></section>
<section class="section section--tight"><div class="container">
  <ul class="lcards" role="list">${litterPages.map((lp) => litterCard(lp, lang, t)).join('')}</ul>
</div></section>` + catteriesSection(lang, t);
};

// Karta vrhu: rodiče a koťátka v kolečkách (kočky růžové, kocouři modří, bez fotky silueta).
// Celá karta vede na vrh, kolečka koťátek na jejich vlastní stránky.
const litterCard = (lp, lang, t, tag = 'h2') => {
  const T = t.litterPage, info = litters.find((x) => x.letter === lp.letter);
  const parent = (name, full, role, sex) => `<li class="lcard-parent lcard-parent--${sex}">${avatar(name, '', sex)}<span><strong>${esc(full)}</strong><span>${esc(role)}</span></span></li>`;
  return `<li class="lcard glass">
      <div class="lcard-head"><span class="litter-thumb"><img src="${ytImg(info.thumb, 'mqdefault')}" alt="" width="320" height="180" loading="lazy" decoding="async"></span>
        <div><${tag}><a class="lcard-link" href="${pagePath(lang, `litter-${lp.letter}`)}">${esc(T.h1Fn(lp.letter))}</a></${tag}>
        <p>${esc(fmtDate(lp.born, lang))}<br>${esc(T.kittensNum(lp.kittens.length))} · ${esc(T.videosCount(lp.videos.length + (lp.main ? 1 : 0)))}</p></div></div>
      <ul class="lcard-parents" role="list">${parent(lp.mother, motherName(lp), T.mother, 'f')}${parent(lp.father, fatherName(lp), T.father, 'm')}</ul>
      <ul class="lcard-kids" role="list">${lp.kittens.map((k) => `<li><a href="${pagePath(lang, pedigreeOf(lp.letter, k.name).key)}">${avatar(k.name, '', females.has(k.name) ? 'f' : 'm')}<span>${esc(k.name)}</span></a></li>`).join('')}</ul>
    </li>`;
};

// ---------- stránky ----------
// ---------- Články (blog) ----------
const fmtArticleDate = (d, lang) => new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${d}T12:00:00`));
const fillLinks = (html, lang) => html.replace(/\{\{(page|article):([^|}]+)\|([^}]+)\}\}/g, (_, kind, k, text) => `<a href="${pagePath(lang, kind === 'article' ? `article-${k}` : k)}">${text}</a>`);
const wallpapers = (() => { try { return JSON.parse(readFileSync(new URL('../../data/wallpapers.json', import.meta.url), 'utf8')); } catch { return {}; } })();
const mb = (b, lang = 'cs') => `${(b / 1048576).toFixed(1).replace('.', lang === 'en' || lang === 'ja' ? '.' : ',')} MB`;
const wallpaperGallery = (set, t) => {
  const W = t.blogPage.wp, data = wallpapers[set];
  if (!data) return '';
  const base = `/tapety/${set}/`;
  return `<section class="wp-set" aria-labelledby="wp-${set}">
  <div class="wp-head"><div><h2 id="wp-${set}">${esc(W[set].title)}</h2><p class="article-meta">${esc(W[set].meta(data.items.length))}</p></div></div>
  <ul class="wp-grid wp-grid--${set}" role="list">${data.items.map((it, i) => {
    const alt = W.alt(i + 1);
    return `<li class="wp-item"><button type="button" class="wp-thumb" data-lightbox data-full="${base}${it.file}" data-w="${it.w}" data-h="${it.h}" data-alt="${esc(alt)}" data-download="${it.file}" aria-label="${esc(W.preview)}: ${esc(alt)}"><img src="${base}nahled/${it.thumb}" alt="" width="${it.tw}" height="${it.th}" loading="lazy" decoding="async"></button>
      <a class="wp-dl" href="${base}${it.file}" download>${icon('download')}${esc(W.download)} <small>${mb(it.bytes, t.lang)}</small></a></li>`;
  }).join('')}</ul>
</section>`;
};
const articleBlock = (b, lang, t) => {
  if (b.wallpapers) return wallpaperGallery(b.wallpapers, t);
  if (b.video) return `<section class="wp-video" aria-labelledby="v-${b.video}">
  ${ytFacade(b.video, b.title, t, '', true).replace('decoding="async"', 'loading="lazy" decoding="async"')}
  <div><h2 id="v-${b.video}">${esc(b.h2)}</h2><p>${esc(b.text)}</p><p>${ext(`${site.social.youtube.url}?sub_confirmation=1`, `${brand('youtube')}${esc(t.youtube.cta)}`, { cls: 'btn btn--ghost btn--sm' })}</p><p class="note">${esc(t.youtube.privacy)}</p></div>
</section>`;
  if (b.h2) return `<h2>${esc(b.h2)}</h2>`;
  if (b.h3) return `<h3>${esc(b.h3)}</h3>`;
  if (b.p) return `<p>${fillLinks(b.p, lang)}</p>`;
  if (b.quote) return `<blockquote>${fillLinks(b.quote, lang)}</blockquote>`;
  if (b.note) return `<p class="article-note">${icon('alert')}<span>${fillLinks(b.note, lang)}</span></p>`;
  if (b.ul) return `<ul class="article-list">${b.ul.map((x) => `<li>${fillLinks(x, lang)}</li>`).join('')}</ul>`;
  if (b.ol) return `<ol class="article-list">${b.ol.map((x) => `<li>${fillLinks(x, lang)}</li>`).join('')}</ol>`;
  return '';
};
const articleCard = (a0, lang, t) => { const a = localArticle(a0, lang); return `<li><a class="article-card glass" href="${pagePath(lang, `article-${a.slug}`)}">
  <span class="article-thumb">${picture(a.img, { alt: '', sizes: '(max-width: 760px) 92vw, 380px', cover: 16 / 9 })}</span>
  <span class="article-card-body"><span class="article-meta"><span class="tag">${esc(a.tag)}</span>${a.date ? `<time datetime="${a.date}">${esc(fmtArticleDate(a.date, lang))}</time>` : ''}</span>
  <strong>${esc(a.title)}</strong><span class="article-perex">${esc(a.perex)}</span><span class="article-more">${esc(t.blogPage.read)}${icon('arrow')}</span></span></a></li>`; };
const pageCard = (key, img, tag, lang, t) => `<li><a class="article-card glass" href="${pagePath(lang, key)}">
  <span class="article-thumb">${picture(img, { alt: '', sizes: '(max-width: 760px) 92vw, 380px', cover: 16 / 9 })}</span>
  <span class="article-card-body"><span class="article-meta"><span class="tag">${esc(tag)}</span></span>
  <strong>${esc(t.pages[key].h1)}</strong><span class="article-perex">${esc(t.pages[key].lead)}</span><span class="article-more">${esc(t.blogPage.read)}${icon('arrow')}</span></span></a></li>`;
const blogHub = (lang, t) => `
<section class="page-hero"><div class="container">
  ${breadcrumbs(lang, 'blog', t)}
  <h1>${esc(t.pages.blog.h1)}</h1>
  <p class="lead">${esc(t.pages.blog.lead)}</p>
</div></section>
<section class="section section--tight"><div class="container">
  <ul class="article-grid" role="list">${pageCard('guide', 'kotatka-v-kosiku', t.blogPage.guideTag, lang, t)}${pageCard('breed', 'ruska-modra-zelene-oci', t.blogPage.breedTag, lang, t)}${articles.map((a) => articleCard(a, lang, t)).join('')}</ul>
</div></section>
<section class="section section--tight"><div class="container">${recBar(t)}</div></section>`;
const articlePage = (a0) => (lang, t) => {
  const a = localArticle(a0, lang);
  const others = articles.filter((x) => x.slug !== a.slug).slice(0, 3);
  const B = t.blogPage;
  const wide = a.blocks.some((b) => b.wallpapers);
  const pr = a.profile;
  const figure = `<figure class="article-figure glass${pr ? ' article-figure--cat' : ''}">${picture(a.img, { alt: a.title, sizes: wide ? '(max-width: 1180px) 92vw, 1100px' : '(max-width: 999px) 92vw, 460px', imgCls: 'rounded' })}</figure>`;
  const facts = pr ? `<div class="glass card-pad profile-card"><h2>${esc(B.profileTitle)}</h2><dl class="profile-facts">${pr.facts.map((f) => { const k = f.indexOf(':'); return `<div><dt>${esc(f.slice(0, k))}</dt><dd>${f.slice(k + 1).trim()}</dd></div>`; }).join('')}</dl></div>` : '';
  const igCta = pr?.ig ? `<p class="article-ig">${ext(pr.ig.url, `${brand('instagram', 'brand-logo--lg')}<span>${esc(pr.ig.text)}</span>`, { cls: 'btn btn--ghost' })}</p>` : '';
  const litterList = pr?.litters?.length ? `<section class="section section--tight" aria-labelledby="cat-litters"><div class="container">
  ${sectionHead('', B.littersTitle, B.littersLead(pr.name), { id: 'cat-litters' })}
  <ul class="lcards" role="list">${litterPages.filter((lp) => pr.litters.includes(lp.letter)).map((lp) => litterCard(lp, lang, t, 'h3')).join('')}</ul>
</div></section>` : '';
  const body = `<div class="prose article-body">${a.blocks.map((b) => articleBlock(b, lang, t)).join('\n')}</div>`;
  return `
<section class="page-hero page-hero--article"><div class="container">
  ${breadcrumbs(lang, `article-${a.slug}`, t)}
  <p class="article-meta"><span class="tag">${esc(a.tag)}</span>${a.date ? `<time datetime="${a.date}">${esc(fmtArticleDate(a.date, lang))}</time>` : ''}</p>
  <h1>${esc(a.title)}</h1>
  <p class="lead">${esc(a.perex)}</p>
</div></section>
<article class="section section--tight"><div class="container">
  ${wide
    ? `${figure}<div class="glass card-pad article-main">${body}</div>`
    : `<div class="article-layout">
    <div class="glass card-pad article-main">${body}${igCta}</div>
    <aside class="article-aside">${figure}${facts}</aside>
  </div>`}
</div></article>
${litterList}
<div class="container litter-rec">${recBar(t)}</div>
<section class="section section--tight" aria-labelledby="rel-title"><div class="container">
  ${sectionHead('', B.related, '', { id: 'rel-title' })}
  <ul class="article-grid" role="list">${others.map((x) => articleCard(x, lang, t)).join('')}</ul>
</div></section>
<nav class="section section--tight litter-nav" aria-label="${esc(B.back)}"><div class="container litter-nav-inner litter-nav-inner--center">
  <a class="btn btn--ghost" href="${pagePath(lang, 'blog')}">${icon('left')}${esc(B.back)}</a>
</div></nav>${wide ? lightboxDialog(t, a.title) : ''}`;
};

export const pages = {
  blog: blogHub,
  ...Object.fromEntries(articles.map((a) => [`article-${a.slug}`, articlePage(a)])),
  litters: littersHub,
  ...Object.fromEntries(litterPages.map((lp) => [`litter-${lp.letter}`, litterPage(lp.letter)])),
  ...Object.fromEntries(pedigrees.map((p) => [p.key, kittenPage(p)])),
  home: (lang, t, ctx) =>
    hero(lang, t) + catteriesSection(lang, t) + littersSection(lang, t) + gallerySection(t) +
    youtubeSection(lang, t) + instagramSection(t, ctx.instagram) + coopSection(lang, t) +
    why(t) + breedTeaser(lang, t) + guideTeaser(lang, t) + faqSection(t) + aboutTeaser(lang, t),

  catteries: (lang, t) =>
    `<section class="page-hero page-hero--map"><div class="container hero-map-grid"><div>
    ${breadcrumbs(lang, 'catteries', t)}
    <h1>${esc(t.pages.catteries.h1)}</h1>
    <p class="lead">${esc(t.pages.catteries.lead)}</p>
    <p class="map-hint">${icon('pin')}<span>${esc(t.catteries.map.hint)}</span></p>
  </div>${czMap(t, catteries)}</div></section>` +
    `<section class="section section--tight" id="stanice" aria-label="${esc(t.catteries.h2)}"><div class="container">
      <div class="catteries ${catteries.length > 1 ? 'grid grid-2 catteries--two' : 'catteries--one'}">${catteries.map((c) => catteryCard(c, t, 'h2')).join('')}</div>
      ${t.catteries.note ? `<p class="disclaimer">${icon('info')}<span>${esc(t.catteries.note)}</span></p>` : ''}
    </div></section>` +
    why(t) +
    `<section class="section section--tight"><div class="container split">
      <div><h2 class="section-head">${esc(t.guideTeaser.h2)}</h2><a class="btn btn--ghost" href="${pagePath(lang, 'guide')}">${esc(t.guideTeaser.cta)}${icon('arrow')}</a></div>
      ${warningList(t, t.guideTeaser.items)}
    </div></section>`,

  guide: (lang, t) =>
    pageHero(lang, 'guide', t) +
    `<section class="section section--tight" aria-labelledby="check-title"><div class="container">
      <h2 id="check-title" class="section-head">${esc(t.guide.checklistTitle)}</h2>
      <ol class="checklist grid grid-2" role="list">${t.guide.checklist.map((c, i) => `<li class="glass reveal"><span class="step-num" aria-hidden="true">${i + 1}</span><strong>${esc(c.t)}</strong><span>${esc(c.d)}</span></li>`).join('')}</ol>
    </div></section>
    <section class="section section--tight" aria-labelledby="red-title"><div class="container split">
      <div><h2 id="red-title">${esc(t.guide.redFlagsTitle)}</h2></div>
      ${warningList(t, t.guide.redFlags)}
    </div></section>
    <section class="section section--tight"><div class="container grid grid-2">
      <div class="glass card-pad stack"><h2>${esc(t.guide.svsTitle)}</h2><p>${esc(t.guide.svsText)}</p><ul class="bullets" role="list">${t.guide.svsLinks.map((l) => `<li>${icon('external')}${ext(l.url, esc(l.label), { cls: 'link' })}</li>`).join('')}</ul></div>
      <div class="glass card-pad stack"><h2>${esc(t.guide.nutritionTitle)}</h2><p>${esc(t.guide.nutritionText)}</p><ul class="bullets" role="list">${t.guide.nutrition.map((x) => `<li>${icon('check')}<span>${esc(x)}</span></li>`).join('')}</ul></div>
    </div></section>` +
    catteriesSection(lang, t) + faqSection(t),

  breed: (lang, t) =>
    pageHero(lang, 'breed', t) +
    `<section class="section section--tight"><div class="container split">
      <div class="stack-lg prose">${t.breed.sections.slice(0, 3).map((s) => `<div><h2>${esc(s.h2)}</h2>${s.p.map((p) => `<p>${p}</p>`).join('')}</div>`).join('')}</div>
      <div class="stack">${traits(t)}${picture('ruska-modra-zelene-oci', { alt: t.images['ruska-modra-zelene-oci'], sizes: '(max-width: 860px) 92vw, 560px', cls: 'glass hero-frame' })}</div>
    </div></section>
    <section class="section section--tight"><div class="container split">
      <div class="stack-lg prose">${t.breed.sections.slice(3).map((s) => `<div><h2>${esc(s.h2)}</h2>${s.p.map((p) => `<p>${p}</p>`).join('')}</div>`).join('')}</div>
      <figure class="glass card-pad stack"><figcaption><h2>${esc(t.breed.statsTitle)}</h2></figcaption>
        <ul class="bars" role="list">${(() => { const max = Math.max(...t.breed.stats.map((s) => s[1])); return t.breed.stats.map(([y, n]) => `<li><span>${y}</span><span class="bar bar-${Math.round((n / max) * 20)}" aria-hidden="true"></span><b>${n}</b></li>`).join(''); })()}</ul>
        <p class="note">${esc(t.breed.statsNote)}</p></figure>
    </div></section>` +
    gallerySection(t) + catteriesSection(lang, t),

  about: (lang, t) =>
    pageHero(lang, 'about', t) +
    `<section class="section section--tight about-contact" aria-labelledby="contact-title"><div class="container">
      <div class="glass contact-bar"><h2 id="contact-title">${esc(t.about.contactTitle)}</h2>
        <ul class="contact-links" role="list">
          <li>${emailLink(t, '', { iconHtml: brand('mail') })}</li>
          <li>${ext(site.social.instagram.url, `${brand('instagram')}<span>Instagram <small>@${esc(site.social.instagram.handle)}</small></span>`)}</li>
          <li>${ext(site.social.facebook.url, `${brand('facebook')}<span>Facebook</span>`)}</li>
          <li>${ext(site.social.youtube.url, `${brand('youtube')}<span>YouTube <small>${esc(site.social.youtube.handle)}</small></span>`)}</li>
        </ul></div>
    </div></section>
    <section class="section section--tight"><div class="container grid grid-2">
      ${t.about.cats.map((c) => `<article class="glass card-pad stack reveal about-cat">${picture(c.img, { alt: t.images[c.img], sizes: '(max-width: 640px) 92vw, 560px', imgCls: 'rounded' })}<h2>${esc(c.name)}</h2><ul class="pills" role="list">${c.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul><p>${esc(c.text)}</p>${c.article ? `<p><a class="link" href="${pagePath(lang, `article-${c.article}`)}">${esc(t.about.profileLink)}</a></p>` : ''}</article>`).join('')}
    </div></section>
    <section class="section section--tight"><div class="container split">
      <div class="stack-lg prose">${t.about.sections.map((s) => `<div><h2>${esc(s.h2)}</h2>${s.p.map((p) => `<p>${p}</p>`).join('')}</div>`).join('')}</div>
      <div class="stack">
        <div class="glass card-pad stack"><h2>${esc(t.about.healthTitle)}</h2><ul class="pills" role="list">${t.about.health.map((h) => `<li>${esc(h)}</li>`).join('')}</ul></div>
        <div class="glass card-pad stack"><h2>${esc(t.about.mediaTitle)}</h2><p>${esc(t.about.mediaText)}</p><p>${ext(t.about.mediaUrl, `${icon('external')}${esc(t.about.mediaLink)}`, { cls: 'link icon-link' })}</p></div>
        <div class="glass card-pad stack"><h2>${esc(t.about.articlesTitle)}</h2><p>${esc(t.about.articlesText)}</p><p><a class="btn btn--ghost btn--sm" href="${pagePath(lang, 'blog')}">${esc(t.blogPage.all)}${icon('arrow')}</a></p></div>
      </div>
    </div></section>` +
    catteriesSection(lang, t),

  privacy: (lang, t) =>
    pageHero(lang, 'privacy', t) +
    `<section class="section section--tight"><div class="container container--narrow">
      <div class="glass card-pad stack-lg prose privacy">
        <p class="note">${esc(t.privacy.updated)}</p>
        ${t.privacy.sections.map((s) => `<div><h2>${esc(s.h2)}</h2>${s.p.map((p) => `<p>${p.replaceAll('{email}', emailLink(t, 'link', { iconHtml: ' ' }))}</p>`).join('')}</div>`).join('')}
      </div>
    </div></section>`,

  notFound: (lang, t) => `
<section class="section notfound"><div class="container stack">
  ${catEyes(t.footer.eyesLabel, 'footer-eyes center')}
  <h1>${esc(t.pages.notFound.h1)}</h1>
  <p class="lead center">${esc(t.pages.notFound.lead)}</p>
  <div class="hero-ctas"><a class="btn btn--ghost" href="${pagePath(lang, 'home')}">${esc(t.pages.notFound.cta)}</a><a class="btn btn--primary" href="${pagePath(lang, 'catteries')}">${esc(t.ctaBar.button)}</a></div>
</div></section>`,
};
