// Adresy starého webu → nové stránky. Build z nich vytvoří malé přesměrovací stránky
// (GitHub Pages neumí serverová přesměrování 301, proto meta refresh + canonical).
const litter = (L) => `litter-${L}`;
export const redirects = {
  'blog/': 'blog',
  'blog/index.html': 'blog',
  'kontakt/': 'about',
  'kontakt/index.html': 'about',
  'povaha/': 'breed',
  'povaha/index.html': 'breed',
  'vanessa/': 'article-vanessa-ruska-modra-kocka',
  'vanessa/index.html': 'article-vanessa-ruska-modra-kocka',
  'adele/': 'article-adele-vamiron-ruska-modra-kocka',
  'adele/index.html': 'article-adele-vamiron-ruska-modra-kocka',
  'v-domovech/': 'article-kotatka-vamiron-v-novych-domovech',
  'v-domovech/index.html': 'article-kotatka-vamiron-v-novych-domovech',
  'kontakt.html': 'about',
  'o-nas.html': 'about',
  'napsali-o-nas.html': 'article-napsali-o-nas-rozhovor-idnes',
  'obdobi-socializace-u-kotat.html': 'article-obdobi-socializace-u-kotat',
  'ruska-modra-kocka-prodej-bez-pp.html': 'article-ruska-modra-kocka-prodej-s-pp-nebo-bez-pp',
  'tapety-na-plochu-pc-a-mobilu.html': 'article-tapety-na-plochu-pc-a-mobilu',
  'ruska-modra-kotatka-s-pp.html': litter('A'),
  'kotatka-vrh-b-ruska-modra.html': litter('B'),
  'ruska-modra-kocka-kote.html': litter('C'),
  'vrh-d-ruska-modra-kocka-prodej.html': litter('D'),
  'ruska-modra-kotatka-vrh-e.html': litter('E'),
  'ruska-modra-kotatka-s-prukazem-puvodu-vrh-e.html': litter('F'),
  'russian-blue-kitten-cattery-breder-litter-g.html': litter('G'),
  'ruska-modra-kotatka.html': litter('H'),
};
// starý web měl články i ve složce blog/
for (const [k, v] of Object.entries(redirects)) if (k.endsWith('.html') && !k.includes('/') && !['kontakt.html', 'o-nas.html'].includes(k)) redirects[`blog/${k}`] = v;
