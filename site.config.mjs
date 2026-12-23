// =============================================================
//  HLAVNÍ KONFIGURACE WEBU
//  Vše, co se mění často (doména, jazyky, kontakty), je tady.
// =============================================================

export const site = {
  // Produkční doména BEZ lomítka na konci. Používá se pro canonical,
  // hreflang, sitemap, Open Graph a JSON-LD.
  // Nová doména (2026). Stará ruskamodra.com bude přesměrována sem (301).
  url: 'https://www.ruskamodra.cz',

  brand: 'VAMIRON, CZ',
  brandLong: 'VAMIRON, CZ – ruská modrá kočka',
  founded: 2016,
  city: 'Praha',
  owner: 'Miroslav Čech',

  // Výchozí jazyk = kořen webu (/). Ostatní jazyky jsou v podsložkách (/en/, /de/ …).
  defaultLang: 'cs',

  // 9 jazyků stejně jako YouTube kanál a navíc maďarština. Všech 10 je přeložených a zapnutých.
  // enabled: true  -> jazyk se generuje, je v hreflang, sitemapě a přepínači.
  // enabled: false -> zatím se negeneruje; v přepínači se ukáže jako „připravujeme“.
  // Pro zapnutí jazyka: vytvořte src/i18n/<kód>.mjs (zkopírujte cs.mjs, přeložte)
  // a přepněte enabled na true.
  languages: [
    { code: 'cs', hreflang: 'cs', ogLocale: 'cs_CZ', label: 'Čeština', short: 'CS', enabled: true },
    { code: 'en', hreflang: 'en', ogLocale: 'en_US', label: 'English', short: 'EN', enabled: true },
    { code: 'de', hreflang: 'de', ogLocale: 'de_DE', label: 'Deutsch', short: 'DE', enabled: true },
    { code: 'sk', hreflang: 'sk', ogLocale: 'sk_SK', label: 'Slovenčina', short: 'SK', enabled: true },
    { code: 'pl', hreflang: 'pl', ogLocale: 'pl_PL', label: 'Polski', short: 'PL', enabled: true },
    { code: 'hu', hreflang: 'hu', ogLocale: 'hu_HU', label: 'Magyar', short: 'HU', enabled: true },
    { code: 'ru', hreflang: 'ru', ogLocale: 'ru_RU', label: 'Русский', short: 'RU', enabled: true },
    { code: 'es', hreflang: 'es', ogLocale: 'es_ES', label: 'Español', short: 'ES', enabled: true },
    { code: 'pt', hreflang: 'pt', ogLocale: 'pt_PT', label: 'Português', short: 'PT', enabled: true },
    { code: 'ja', hreflang: 'ja', ogLocale: 'ja_JP', label: '日本語', short: 'JA', enabled: true },
  ],
  showUpcomingLanguages: true,

  social: {
    instagram: { handle: 'vanesska_cat', url: 'https://www.instagram.com/vanesska_cat/' },
    youtube: { handle: '@RussianBlueKitten', url: 'https://www.youtube.com/@RussianBlueKitten' },
    facebook: { url: 'https://www.facebook.com/RuskaModraKotatka/' },
  },

  // E-mail se do HTML nevypisuje v čitelné podobě – skládá se až v prohlížeči (ochrana před boty).
  email: { user: 'info', domain: 'ruskamodra.cz' },

  // Čísla pro sekce „social proof“ a Spolupráce. Jen ověřená data! (stav k 13. 12. 2026)
  // Aktualizujte občas: YouTube → stránka kanálu „O kanálu“, Instagram → profil.
  youtubeStats: { totalViews: 284098, subscribers: 799, videos: 289, litters: 8, languages: 9 },
  instagramStats: { followers: 22000, posts: 1565 },
  facebookStats: { followers: 3100 },
  // Google Analytics 4 (ID převzato ze starého webu). Načte se AŽ po souhlasu v cookie liště. Prázdné = vypnuto.
  gaId: 'G-XL86HTX97J',
  // Počet odchovaných koťat (vrhy A–H): 3+4+3+3+3+5+4+3 = 28
  kittensRaised: '28',
  // Dřívější partneři (sekce Spolupráce)
  partners: [
    { name: 'JUKO petfood', url: 'https://www.juko-krmiva.cz/cz/hledate-velkoobchodniho-dodavatele-pro-vasi-prodejnu-krmiv-a-chovatelskych-potreb' },
    { name: 'Vitakraft', url: 'https://www.vitakraft.com/cz/cs/' },
  ],
  // Nejsledovanější video kanálu (promo na úvodní stránce) – viz src/data/videos.mjs → promo

  // Obrázek pro sdílení (Open Graph / Twitter), generuje optimize-images.mjs
  ogImage: '/img/og-ruska-modra-kotatka.jpg',
  themeColor: '#0B0F17',
};

// Lokalizované URL slugy pro každou stránku ve všech 10 jazycích.
// Díky tomu přepínač jazyků vždy vede na stejnou podstránku v jiném jazyce
// a hreflang matice je kompletní. Slugy jsou volené podle reálného hledání.
export const routes = {
  home: { cs: '', en: '', de: '', sk: '', pl: '', hu: '', ru: '', es: '', pt: '', ja: '' },
  catteries: {
    cs: 'doporucene-chovatelske-stanice',
    en: 'recommended-russian-blue-catteries',
    de: 'russisch-blau-zuechter',
    sk: 'odporucane-chovatelske-stanice',
    pl: 'polecane-hodowle-kota-rosyjskiego-niebieskiego',
    hu: 'ajanlott-orosz-kek-macska-tenyesztok',
    ru: 'pitomniki-russkoy-goluboy',
    es: 'criaderos-azul-ruso-recomendados',
    pt: 'gatis-azul-russo-recomendados',
    ja: 'russian-blue-catteries',
  },
  guide: {
    cs: 'jak-koupit-kote-ruske-modre',
    en: 'how-to-buy-a-russian-blue-kitten',
    de: 'russisch-blau-kitten-kaufen-ratgeber',
    sk: 'ako-kupit-macatko-ruskej-modrej',
    pl: 'jak-kupic-kociaka-rosyjskiego-niebieskiego',
    hu: 'hogyan-vegyunk-orosz-kek-kiscicat',
    ru: 'kak-kupit-kotenka-russkoy-goluboy',
    es: 'como-comprar-gatito-azul-ruso',
    pt: 'como-comprar-gatinho-azul-russo',
    ja: 'how-to-buy-russian-blue-kitten',
  },
  breed: {
    cs: 'povaha-ruske-modre-kocky',
    en: 'russian-blue-cat-temperament',
    de: 'russisch-blau-charakter',
    sk: 'povaha-ruskej-modrej-macky',
    pl: 'kot-rosyjski-niebieski-charakter',
    hu: 'orosz-kek-macska-jelleme',
    ru: 'harakter-russkoy-goluboy-koshki',
    es: 'azul-ruso-caracter',
    pt: 'azul-russo-temperamento',
    ja: 'russian-blue-temperament',
  },
  about: {
    cs: 'o-nas',
    en: 'about-us',
    de: 'ueber-uns',
    sk: 'o-nas',
    pl: 'o-nas',
    hu: 'rolunk',
    ru: 'o-nas',
    es: 'sobre-nosotros',
    pt: 'sobre-nos',
    ja: 'about',
  },
  // Zásady ochrany osobních údajů (potřeba i pro ověření aplikace Google / YouTube API)
  privacy: {
    cs: 'ochrana-osobnich-udaju',
    en: 'privacy-policy',
    de: 'datenschutz',
    sk: 'ochrana-osobnych-udajov',
    pl: 'polityka-prywatnosci',
    hu: 'adatvedelem',
    ru: 'politika-konfidencialnosti',
    es: 'politica-de-privacidad',
    pt: 'politica-de-privacidade',
    ja: 'privacy-policy',
  },
};

// Stránky vrhů A–H: rozcestník + jedna stránka pro každý vrh (slugy ve všech 10 jazycích)
const litterBase = { cs: ['vrhy-kotatek', 'vrh'], en: ['litters', 'litter'], de: ['wuerfe', 'wurf'], sk: ['vrhy-macatiek', 'vrh'], pl: ['mioty', 'miot'], hu: ['almok', 'alom'], ru: ['pomety', 'pomet'], es: ['camadas', 'camada'], pt: ['ninhadas', 'ninhada'], ja: ['litters', 'litter'] };
export const litterLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
routes.litters = Object.fromEntries(Object.entries(litterBase).map(([l, [base]]) => [l, base]));
for (const L of litterLetters) {
  routes[`litter-${L}`] = Object.fromEntries(Object.entries(litterBase).map(([l, [base, one]]) => [l, `${base}/${one}-${L.toLowerCase()}`]));
}
export const litterKeys = litterLetters.map((L) => `litter-${L}`);

// Stránky koťat (fotky a rodokmen): podstránka vrhu, např. /vrhy-kotatek/vrh-a/adele-vamiron/
import { pedigrees } from './src/data/pedigrees.mjs';
for (const p of pedigrees) routes[p.key] = Object.fromEntries(Object.entries(routes[`litter-${p.letter}`]).map(([l, path]) => [l, `${path}/${p.slug}-vamiron`]));
export const pedigreeKeys = pedigrees.map((p) => p.key);

// Články (blog) převzaté ze starého webu: rozcestník + jedna stránka na článek
import { articles } from './src/data/articles.mjs';
const blogBase = { cs: 'clanky', en: 'articles', de: 'artikel', sk: 'clanky', pl: 'artykuly', hu: 'cikkek', ru: 'stati', es: 'articulos', pt: 'artigos', ja: 'articles' };
routes.blog = { ...blogBase };
for (const a of articles) routes[`article-${a.slug}`] = Object.fromEntries(Object.entries(blogBase).map(([l, base]) => [l, `${base}/${a.slug}`]));
export const articleKeys = articles.map((a) => `article-${a.slug}`);
// nadřazená stránka (drobečková navigace)
export const parentKey = (key) => (key.startsWith('pedigree-') ? `litter-${pedigrees.find((p) => p.key === key).letter}` : key.startsWith('litter-') ? 'litters' : key.startsWith('article-') || key === 'guide' || key === 'breed' ? 'blog' : null);
// všechny nadřazené stránky od nejvyšší (bez úvodu)
export const parentKeys = (key) => { const list = []; for (let k = parentKey(key); k; k = parentKey(k)) list.unshift(k); return list; };
// stránky, které nejsou v horním menu (jsou mezi články)
export const navHidden = ['home', 'catteries', 'guide', 'breed', 'privacy'];

// Pořadí stránek v navigaci a sitemapě (priority pro sitemap.xml)
export const pageOrder = [
  { key: 'home', priority: '1.0', changefreq: 'weekly' },
  { key: 'catteries', priority: '0.9', changefreq: 'monthly' },
  { key: 'litters', priority: '0.8', changefreq: 'yearly' },
  { key: 'guide', priority: '0.8', changefreq: 'monthly' },
  { key: 'breed', priority: '0.7', changefreq: 'yearly' },
  { key: 'blog', priority: '0.6', changefreq: 'yearly' },
  { key: 'about', priority: '0.6', changefreq: 'yearly' },
  { key: 'privacy', priority: '0.2', changefreq: 'yearly' },
];
