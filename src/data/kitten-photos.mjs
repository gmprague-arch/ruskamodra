import { existsSync, readFileSync } from 'node:fs';

// Fotky koťat do galerie na stránce koťátka. Výřezy dělá `npm run fotky -- "<složka s fotkami>"`.
// Každá položka: [soubor, formát, x, y, šířka]. x, y a šířka výřezu jsou podíly původní fotky (0–1, po otočení
// podle EXIF), výška výřezu se dopočítá z formátu. Výřez je volený tak, aby kočce nic nechybělo.
// Formáty: '4x5' na výšku, '3x2' na šířku, '1x1' čtverec. 'cela' = celá fotka beze změny,
// když by se kočka do žádného z formátů nevešla celá.
export const kittenPhotos = {
  A: {
    Adele: {
      dir: 'Adele',
      photos: [
        ['20230609_093852.jpg', '1x1', 0.14, 0, 0.75],
        ['20230702_165658.jpg', '1x1', 0, 0, 1],
        ['20230802_111455.jpg', 'cela'],
        ['20230819_082632.jpg', 'cela'],
        ['20230825_094839.jpg', 'cela'],
        ['20240526_191459.jpg', 'cela'],
        ['61064ae916f8c814da864fb9bd127ab6_0.jpeg', 'cela'],
        ['20240816_131148.jpg', '4x5', 0, 0.225, 1],
        ['20241005_114119.jpg', '4x5', 0, 0.13, 1],
        ['20241103_201837.jpg', 'cela'],
        ['IMG_20250419_204225_465.webp', '1x1', 0, 0, 1],
        ['20250615_115943.jpg', 'cela'],
        ['20250621_140044.jpg', '3x2', 0.06, 0, 0.8445],
        ['20250712_114342.jpg', '4x5', 0, 0.17, 1],
        ['20250813_122151.jpg', 'cela'],
        ['20260201_124544.jpg', '4x5', 0, 0.1065, 1],
        ['20260311_134149.jpg', 'cela'],
      ],
    },
    Alexander: {
      dir: 'ALEXANDER',
      photos: [
        ['18837023_115114159075974_1786610425764209327_o.jpg', '3x2', 0.1, 0, 0.84375],
        ['19264696_125088371411886_5009091955667499111_o.jpg', '4x5', 0, 0.08, 1],
        ['19417549_127085001212223_3841946366849312236_o.jpg', '3x2', 0.1, 0, 0.84375],
        ['19693859_131439237443466_3921987999135935125_o.jpg', 'cela'],
        ['IMG_20170825_175311.jpg', 'cela'],
        ['FB_IMG_1512490911490.jpg', 'cela'],
        ['FB_IMG_1510680313545_01.jpg', '3x2', 0.17, 0, 0.7297],
        ['FB_IMG_1512490877821.jpg', '3x2', 0.1, 0, 0.7297],
        ['FB_IMG_1512490892636.jpg', '3x2', 0.05, 0, 0.7297],
        ['FB_IMG_1512503334187.jpg', '3x2', 0.05, 0, 0.729],
        ['20181005_153612.jpg', '3x2', 0, 0.015, 1],
        ['20181005_200918.jpg', '3x2', 0.02, 0, 0.963],
        ['20181007_110159.jpg', '3x2', 0.09, 0, 0.8993],
        ['alexander-vamiron-001.jpg', '1x1', 0, 0, 1],
        ['alexander-vamiron-002.jpg', '1x1', 0, 0, 1],
        ['alexander-vamiron-003.jpg', '1x1', 0, 0, 1],
        ['alexander-vamiron-004.jpg', '1x1', 0, 0, 1],
        ['alexander-vamiron-005.jpg', '1x1', 0, 0, 1],
      ],
    },
    Amos: {
      dir: 'AMOS',
      photos: [
        ['IMG_20170513_163152.jpg', '1x1', 0.12, 0.1, 0.8],
        ['IMG_20170513_181246_01.jpg', '1x1', 0.2, 0.035, 0.72],
        ['IMG_2412.jpg', '4x5', 0.1, 0.15, 0.8],
        ['IMG_2421.jpg', '4x5', 0, 0, 1],
        ['IMG_2456.jpg', '1x1', 0, 0.07, 1],
        ['IMG_2674.jpg', '1x1', 0, 0.13, 1],
        ['IMG_2681.jpg', '3x2', 0, 0.05, 0.9],
        ['IMG_2779.jpg', '1x1', 0.08, 0, 0.75],
        ['IMG_2824.jpg', '3x2', 0, 0.08, 0.95],
        ['IMG_2828.jpg', '4x5', 0.05, 0.1, 0.9],
        ['IMG_2853.jpg', '4x5', 0, 0.03, 1],
      ],
    },
  },
};

// Kolečka na kartách, na stránkách koťat a v rodokmenu. Vzor je Vanessa: velká hlava, kolem uší jen úzký okraj.
// Pravidlo pro další kočky: špičky uší jsou asi v 93 % poloměru od středu, brada asi v 60–75 %, pod ní kousek těla.
// Soubor public/img/rodokmen-<klíč>.jpg vznikne z [soubor, střed x, střed y, poloměr, okraj], v pixelech fotky.
// Cesta 'src/…' je v repozitáři, ostatní ve složce VRHY FOTO. Když kruh přesáhne okraj fotky, pozadí se tam
// dokreslí: 'copy' protáhne krajní řadu (jednobarevná zeď), 'mirror' ji zrcadlí (vzorované pozadí).
export const circles = {
  adele: ['A/Adele/20250621_140044.jpg', 2370, 930, 930],
  alexander: ['A/ALEXANDER/19693859_131439237443466_3921987999135935125_o.jpg', 378, 300, 322, 'mirror'],
  amos: ['A/AMOS/IMG_20170513_181246_01.jpg', 1445, 560, 415],
  cathleen: ['src/images-src/domov-cathleen-3.jpg', 350, 205, 205],
  cliff: ['src/images-src/domov-cliff-3.jpg', 400, 230, 260, 'mirror'],
  vanessa: ['src/images-src/ruska-modra-portret.jpg', 830, 310, 385, 'copy'],
  'ch-czar-pyotr-von-rhiannon-de': ['CH Pyotr.jpg', 1065, 165, 172, 'mirror'],
  'ic-benjamin-cz': ['IC Benjamin JeryjeCZ.jpg', 296, 168, 214, 'mirror'],
  'cid-cz': ['cid.jpg', 425, 248, 304, 'mirror'],
  // koláž: vlevo Adele, vpravo Warek, bere se jen pravé pole [vlevo, nahoře, šířka, výška]
  'warek-cz': ['adele_warek-2048x2048.jpg', 1527, 450, 545, 'mirror', [1037, 27, 983, 1500]],
};

// Hotové fotky koťátka pro jeho stránku (seznam vytváří scripts/kitten-photos.mjs)
const manifestUrl = new URL('../../data/kitten-photos.json', import.meta.url);
const manifest = existsSync(manifestUrl) ? JSON.parse(readFileSync(manifestUrl, 'utf8')) : {};
// třída pro CSS: celé fotky dostanou nejbližší z běžných poměrů mobilů a fotoaparátů
const FULL = [['9x16', 9 / 16], ['2x3', 2 / 3], ['16x9', 16 / 9], ['2x1', 1111 / 540]];
const shapeOf = (p) => (p.format !== 'cela' ? p.format : FULL.toSorted((a, b) => Math.abs(a[1] - p.w / p.h) - Math.abs(b[1] - p.w / p.h))[0][0]);
export const photosFor = (letter, name) => (manifest[letter]?.[name] ?? []).map((p) => {
  const base = `/foto/vrh-${letter.toLowerCase()}/`;
  return { url: base + p.file, name: p.file, w: p.w, h: p.h, shape: shapeOf(p), thumbs: p.thumbs.map((x) => ({ url: base + x.file, w: x.w, h: x.h })) };
});
