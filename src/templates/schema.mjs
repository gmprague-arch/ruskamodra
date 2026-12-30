// =============================================================
//  JSON-LD (Schema.org) – generuje se jako jeden @graph na stránku
// =============================================================
import { site, parentKeys } from '../../site.config.mjs';
import { articles, localArticle } from '../data/articles.mjs';
import { catteries } from '../data/catteries.mjs';
import { videos, promo } from '../data/videos.mjs';
import { ytImg } from '../data/yt-frames.mjs';
import { absUrl, pagePath, stripTags } from './components.mjs';

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

const organization = (t) => ({
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.brand,
  alternateName: t.brandLong,
  url: `${site.url}/`,
  logo: { '@type': 'ImageObject', url: absUrl('/apple-touch-icon.png'), width: 180, height: 180 },
  image: absUrl(site.ogImage),
  description: t.schema.orgDescription,
  foundingDate: String(site.founded),
  founder: { '@type': 'Person', name: site.owner },
  address: { '@type': 'PostalAddress', addressLocality: site.city, addressCountry: 'CZ' },
  sameAs: [site.social.instagram.url, site.social.youtube.url, site.social.facebook.url],
  // e-mail záměrně neuvádíme (ochrana proti scrapování)
});

const website = (lang, t) => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: `${site.url}/`,
  name: t.brandLong,
  publisher: { '@id': ORG_ID },
  inLanguage: site.languages.filter((l) => l.enabled).map((l) => l.hreflang),
});

const webPage = (lang, key, t, type = 'WebPage') => ({
  '@type': type,
  '@id': `${absUrl(pagePath(lang, key))}#webpage`,
  url: absUrl(pagePath(lang, key)),
  name: t.pages[key].title,
  description: t.pages[key].description,
  inLanguage: lang,
  isPartOf: { '@id': SITE_ID },
  about: { '@id': ORG_ID },
  primaryImageOfPage: absUrl(site.ogImage),
  ...(key !== 'home' ? { breadcrumb: { '@id': `${absUrl(pagePath(lang, key))}#breadcrumb` } } : {}),
});

const breadcrumbList = (lang, key, t) => ({
  '@type': 'BreadcrumbList',
  '@id': `${absUrl(pagePath(lang, key))}#breadcrumb`,
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: t.pages.home.crumb, item: absUrl(pagePath(lang, 'home')) },
    ...parentKeys(key).map((pk, i) => ({ '@type': 'ListItem', position: i + 2, name: t.pages[pk].crumb, item: absUrl(pagePath(lang, pk)) })),
    { '@type': 'ListItem', position: parentKeys(key).length + 2, name: t.pages[key].crumb, item: absUrl(pagePath(lang, key)) },
  ],
});

const catteryList = (lang, t) => ({
  '@type': 'ItemList',
  '@id': `${absUrl(pagePath(lang, 'catteries'))}#catteries`,
  name: t.schema.itemListName,
  numberOfItems: catteries.length,
  itemListOrder: 'https://schema.org/ItemListUnordered',
  itemListElement: catteries.map((c, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      '@type': 'Organization',
      name: c.name,
      url: c.url,
      description: t.catteries.items[c.id]?.tagline,
      address: { '@type': 'PostalAddress', addressCountry: c.country, ...(c.region ? { addressRegion: c.region } : {}) },
      ...(c.instagram || c.facebook ? { sameAs: [c.instagram, c.facebook].filter(Boolean) } : {}),
    },
  })),
});

const videoObjects = (lang) =>
  [promo, ...videos].map((v) => ({
    '@type': 'VideoObject',
    '@id': `${site.url}/#video-${v.id}`,
    name: v.title[lang] ?? v.title.cs,
    description: v.desc[lang] ?? v.desc.cs,
    thumbnailUrl: [ytImg(v.id, 'hqdefault'), ytImg(v.id, 'maxresdefault')],
    uploadDate: v.uploadDate,
    duration: v.duration,
    contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`,
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
    ...(v.views ? { interactionStatistic: { '@type': 'InteractionCounter', interactionType: { '@type': 'WatchAction' }, userInteractionCount: v.views } } : {}),
  }));

// video vložené do článku (blok { video, h2, title, text, uploadDate, duration })
const articleVideos = (lang, key) => {
  const a = articles.find((x) => `article-${x.slug}` === key);
  return (a ? localArticle(a, lang).blocks : []).filter((b) => b.video).map((b) => ({
    '@type': 'VideoObject',
    '@id': `${absUrl(pagePath(lang, key))}#video-${b.video}`,
    name: b.title,
    description: b.text,
    thumbnailUrl: [`https://i.ytimg.com/vi/${b.video}/hqdefault.jpg`, `https://i.ytimg.com/vi/${b.video}/maxresdefault.jpg`],
    uploadDate: b.uploadDate,
    duration: b.duration,
    contentUrl: `https://www.youtube.com/watch?v=${b.video}`,
    embedUrl: `https://www.youtube-nocookie.com/embed/${b.video}`,
    inLanguage: lang,
    publisher: { '@id': ORG_ID },
  }));
};

const faqPage = (lang, key, t) => ({
  '@type': 'FAQPage',
  '@id': `${absUrl(pagePath(lang, key))}#faq`,
  inLanguage: lang,
  mainEntity: t.faq.items.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
  })),
});

export function schemaFor(lang, key, t) {
  const graph = [organization(t), website(lang, t)];
  switch (key) {
    case 'home':
      graph.push(webPage(lang, key, t), catteryList(lang, t), ...videoObjects(lang), faqPage(lang, key, t));
      break;
    case 'catteries':
      graph.push(webPage(lang, key, t, 'CollectionPage'), breadcrumbList(lang, key, t), catteryList(lang, t));
      break;
    case 'guide':
      // FAQ je i na této stránce, ale FAQPage schéma jen na úvodní (Google nechce duplicitu)
      graph.push(webPage(lang, key, t), breadcrumbList(lang, key, t));
      break;
    case 'about':
      graph.push(webPage(lang, key, t, 'AboutPage'), breadcrumbList(lang, key, t));
      break;
    default:
      graph.push(webPage(lang, key, t), breadcrumbList(lang, key, t), ...articleVideos(lang, key));
  }
  // "</" escapujeme, aby JSON nikdy nemohl ukončit <script> blok
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/<\//g, '<\\/');
}
