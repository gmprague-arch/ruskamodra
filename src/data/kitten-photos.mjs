import { existsSync, readFileSync } from 'node:fs';

// Fotky koťat do galerie na stránce koťátka. Výřezy dělá `npm run fotky -- "<složka s fotkami>"`.
// 'dir' je složka koťátka ve VRHY FOTO, soubor s cestou 'src/…' je v repozitáři.
// Každá položka: [soubor, formát, x, y, šířka, otočení]. Otočení (90, 180, 270) jen u fotek uložených na bok. x, y a šířka výřezu jsou podíly původní fotky (0–1, po otočení
// podle EXIF), výška výřezu se dopočítá z formátu. Výřez je volený tak, aby kočce nic nechybělo.
// Formáty: '4x5' na výšku, '3x2' na šířku, '1x1' čtverec. 'cela' = celá fotka beze změny,
// když by se kočka do žádného z formátů nevešla celá.
export const kittenPhotos = {
  A: {
    Adele: {
      dir: 'A/Adele',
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
      dir: 'A/ALEXANDER',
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
      dir: 'A/AMOS',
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
  B: {
    'Bella Mia': {
      dir: 'Bell Mia',
      photos: [
        ['P3300010.JPG', '3x2', 0, 0.1, 0.85],
        ['P9250189.JPG', '1x1', 0.105, 0, 0.75],
        ['P9250195.JPG', '3x2', 0, 0.11, 1],
        ['P9250196.JPG', '3x2', 0, 0.03, 1],
      ],
    },
    // vynecháno: IMG_20181125_210026_259 a _260 jsou výřezy z a.jpg a b.jpg, na FB_IMG_1528142314025 je člověk
    'Beloved Enki': {
      dir: 'Beloved Enki',
      photos: [
        ['a.jpg', '3x2', 0, 0.1, 1],
        ['b.jpg', '3x2', 0, 0.08, 1],
        ['f.jpg', '4x5', 0.4, 0.05, 0.5],
        ['h.jpg', '1x1', 0.18, 0, 0.75],
        ['image1.jpeg', '4x5', 0, 0.04, 1],
        ['image2.jpeg', '4x5', 0, 0.0625, 1],
        ['image5.png', '4x5', 0, 0.2, 1],
      ],
    },
  },
  C: {
    // vynecháno: IMG_20181212_111754_140 je výřez z IMG-20181211-WA0007, na IMG-20221009-WA0001 je člověk.
    // Dřívější domov-cathleen-1, 2 a 4 jsou stejné snímky jako tři z těchto originálů, proto tu nejsou podruhé.
    Cathleen: {
      dir: 'Cathleen',
      photos: [
        ['IMG_20181103_105608_733.jpg', '1x1', 0, 0, 1],
        ['IMG-20181112-WA0021.jpg', '4x5', 0, 0, 1],
        ['IMG-20181211-WA0007.jpg', '4x5', 0, 0.0625, 1],
        ['IMG_20181216_110625.jpg', '4x5', 0.4, 0.11, 0.4],
        ['IMG_20181216_112903_Bokeh.jpg', '4x5', 0, 0.03, 1],
        ['IMG_20181216_112922_Bokeh.jpg', '1x1', 0, 0.25, 1],
        ['src/images-src/domov-cathleen-3.jpg', '1x1', 0, 0, 1],
        ['IMG_20181216_113026_Bokeh.jpg', '4x5', 0, 0.0625, 1],
        ['2019-01-11 10.03.16.jpg', '4x5', 0, 0.05, 1],
        ['src/images-src/domov-cathleen-5.jpg', '1x1', 0, 0, 1],
        ['IMG-20190714-WA0014.jpg', '4x5', 0, 0.03, 1],
        ['IMG_20210720_071755_184.jpg', '1x1', 0, 0, 1],
        ['IMG-20210725-WA0004.jpg', '3x2', 0, 0.05, 1],
        ['IMG-20210725-WA0006.jpg', '4x5', 0, 0.04, 1],
        ['IMG-20210725-WA0014.jpg', '4x5', 0, 0.04, 1],
        ['IMG-20210725-WA0017.jpg', '4x5', 0, 0.05, 1],
        ['IMG-20210725-WA0018.jpg', '3x2', 0.05, 0.15, 0.8],
        ['IMG-20210831-WA0003.jpg', '4x5', 0, 0.0625, 1],
        ['IMG-20210831-WA0007.jpg', '1x1', 0, 0.17, 1],
        ['IMG-20210831-WA0008.jpg', '3x2', 0.05, 0.2, 0.8],
        ['IMG-20210831-WA0012.jpg', '3x2', 0, 0.11, 1],
        ['IMG-20210831-WA0014.jpg', '4x5', 0.1, 0.2, 0.8],
        ['IMG-20210831-WA0016.jpg', '3x2', 0, 0.05, 1],
        ['IMG-20210831-WA0018.jpg', '1x1', 0, 0.25, 1],
        ['IMG-20221009-WA0006.jpg', '4x5', 0, 0.0625, 1],
      ],
    },
    // Cliff: obě fotky ve složce Clif už na webu jsou (domov-cliff-4 a 5), galerie zůstává z domov-cliff-1 až 5
  },
  D: {
    Debbie: {
      dir: 'Debie',
      photos: [
        ['IMG_20190714_211230_084.jpg', '1x1', 0, 0, 1],
        ['D_01.jpg', 'cela'],
        ['D_02.jpg', '3x2', 0, 0.08, 1],
        ['D_03.jpg', '4x5', 0, 0.05, 1],
        ['83914444_2519080801695963_5521938860038160384_n.jpg', '4x5', 0, 0.01, 1],
        ['83198113_468564697362367_3574104572064432128_n.jpg', '1x1', 0, 0.04, 1],
        ['83288272_125993935242036_5475056629122596864_n.jpg', 'cela'],
      ],
    },
  },
  E: {
    Eddard: { dir: 'EDDARD', photos: [['eddard_vamiron.jpg', 'cela']] },
  },
  F: {
    // vynecháno: 1658862400276 a 1658862428951 jsou výřezy z 1658862428982
    Fabiana: {
      dir: 'Fabiana',
      photos: [
        ['1658862428982.jpg', '3x2', 0, 0.08, 1],
        ['1659338626563.jpg', '3x2', 0, 0.11, 1],
        ['54503.jpg', 'cela'],
        ['54514.jpg', 'cela'],
        ['54530.jpg', '4x5', 0, 0.04, 1],
        ['54508.jpg', 'cela'],
        ['54511.jpg', 'cela'],
        ['54510.jpg', '4x5', 0, 0.15, 1],
        ['54525.jpg', '4x5', 0, 0.05, 1],
        ['54527.jpg', 'cela'],
        ['54529.jpg', 'cela'],
        ['54544.jpg', '4x5', 0, 0.2, 1],
        ['54547.jpg', 'cela'],
        // nahoře vlevo jsou nohy člověka, výřez je bez nich
        ['54550.jpg', '4x5', 0, 0.25, 1],
        ['54553.jpg', '4x5', 0, 0.08, 1],
        ['54559.jpg', '4x5', 0, 0.17, 1],
      ],
    },
    // vynecháno: na IMG_20210203_200532_551 je člověk (hlava kočky z ní je v kolečku)
    Fiona: {
      dir: 'FIONA',
      photos: [
        ['IMG_20210405_192559_345.jpg', '3x2', 0, 0.05, 1],
        ['received_842316763202428.jpeg', '4x5', 0, 0.03, 1],
      ],
    },
    Frederick: {
      dir: 'Frederick',
      photos: [
        ['IMG-20210303-WA0000.jpg', '4x5', 0, 0.05, 1],
        ['IMG-20210830-WA0002.jpg', '4x5', 0, 0.03, 1],
      ],
    },
    // na druhé fotce visí punčochy se jmény lidí, výřez je bez nich
    Florence: {
      dir: 'FLORENCE',
      photos: [
        ['received_354910312503875.jpeg', '4x5', 0, 0.04, 1],
        ['received_403562597765371.jpeg', '3x2', 0, 0.55, 0.49],
      ],
    },
  },
  G: {
    // ze snímku obrazovky se bere jen fotka, bez horní lišty se jménem
    Gelja: {
      dir: 'GELJA',
      photos: [
        ['IMG-20210708-WA0001.jpg', '1x1', 0.07, 0.2, 0.9],
        ['Screenshot_20210708-083619.jpg', '1x1', 0.005, 0.2925, 0.99],
        ['IMG-20210818-WA0006.jpg', '4x5', 0, 0.03, 1],
        ['IMG-20211007-WA0003.jpg', '4x5', 0, 0, 1],
        ['IMG-20211007-WA0005.jpg', 'cela'],
        ['IMG-20211007-WA0011.jpg', 'cela'],
        ['IMG-20211007-WA0014.jpg', '3x2', 0, 0.05, 1],
      ],
    },
    // Gina a Grace mají jen společné fotky, proto jsou na stránkách obou
    Gina: { dir: 'Gina a Grace společné fotky', photos: [['IMG-20210708-WA0003.jpg', 'cela'], ['IMG-20211007-WA0000.jpg', '4x5', 0, 0.03, 1]] },
    // vynecháno: IMG_20221222_132419_663 a _705 jsou výřezy z WA0004 a WA0007
    Gepetto: {
      dir: 'Gepetto',
      photos: [
        ['IMG-20210626-WA0023.jpg', '4x5', 0, 0.03, 1],
        ['IMG_20221222_132419_689.jpg', '1x1', 0, 0, 1],
        ['IMG-20221222-WA0004.jpg', '4x5', 0.1, 0.15, 0.85],
        ['IMG-20221222-WA0006.jpg', '3x2', 0, 0.05, 1, 270],
        ['IMG-20221222-WA0007.jpg', '3x2', 0.22, 0.1, 0.75],
      ],
    },
    Grace: { dir: 'Gina a Grace společné fotky', photos: [['IMG-20210708-WA0003.jpg', 'cela'], ['IMG-20211007-WA0000.jpg', '4x5', 0, 0.03, 1]] },
  },
  H: {
    Hugo: {
      dir: 'Hugo',
      photos: [
        ['1648909555521_resized.jpg', '4x5', 0, 0.14, 1],
        ['1648909555551_resized.jpg', '4x5', 0, 0.07, 1],
        ['1648909555577_resized.jpg', '4x5', 0, 0.1, 1],
        ['1648909555603_resized.jpg', 'cela'],
        ['1648909429639.jpg', '1x1', 0, 0, 1],
        ['1648909429654.jpg', '1x1', 0, 0, 1],
        ['1648909429669.jpg', '1x1', 0, 0, 1],
      ],
    },
    // vynecháno: na 1653239567138 a 1659899249545 jsou ruce a nohy lidí; ostatní výřezy jsou bez ruky, textu a lišty
    'Hobbit Bilbo': {
      dir: 'Hobit Bilbo',
      photos: [
        ['1658862059784.jpg', '1x1', 0.17, 0.533, 0.83],
        ['1658862138876.jpg', '3x2', 0, 0.11, 1],
        ['1659899249551.jpg', '1x1', 0, 0.15, 1],
      ],
    },
  },
};

// Kolečka na kartách, na stránkách koťat a v rodokmenu. Vzor je Vanessa: velká hlava, kolem uší jen úzký okraj.
// Pravidlo pro další kočky: špičky uší jsou asi v 93 % poloměru od středu, brada asi v 60–75 %, pod ní kousek těla.
// Soubor public/img/rodokmen-<klíč>.jpg vznikne z [soubor, střed x, střed y, poloměr, okraj, pole, natočení], v pixelech fotky.
// Cesta 'src/…' je v repozitáři, ostatní ve složce VRHY FOTO. Když kruh přesáhne okraj fotky, pozadí se tam
// dokreslí: 'copy' protáhne krajní řadu (jednobarevná zeď), 'mirror' ji zrcadlí (vzorované pozadí).
export const circles = {
  adele: ['A/Adele/20250621_140044.jpg', 2370, 930, 930],
  alexander: ['A/ALEXANDER/19693859_131439237443466_3921987999135935125_o.jpg', 378, 300, 322, 'mirror'],
  amos: ['A/AMOS/IMG_20170513_181246_01.jpg', 1445, 560, 415],
  cathleen: ['src/images-src/domov-cathleen-3.jpg', 350, 205, 205],
  cliff: ['src/images-src/domov-cliff-3.jpg', 400, 230, 260, 'mirror'],
  'bella-mia': ['Bell Mia/P9250195.JPG', 576, 334, 252],
  'beloved-enki': ['Beloved Enki/f.jpg', 1132, 376, 291],
  debbie: ['Debie/D_01.jpg', 1624, 959, 891],
  eddard: ['EDDARD/eddard_vamiron.jpg', 778, 228, 294, 'copy'],
  fabiana: ['Fabiana/1658862400276.jpg', 336, 285, 289, 'mirror'],
  fiona: ['FIONA/IMG_20210203_200532_551.jpg', 673, 207, 212, 'mirror'],
  florence: ['FLORENCE/received_354910312503875.jpeg', 1004, 792, 153],
  frederick: ['Frederick/IMG-20210303-WA0000.jpg', 462, 598, 499, 'mirror'],
  gelja: ['GELJA/IMG-20211007-WA0014.jpg', 931, 457, 499, 'mirror'],
  // společná fotka na krabicích: Gina je nahoře vlevo, Grace dole vpravo (určil Mirek)
  gina: ['Gina a Grace společné fotky/IMG-20211007-WA0000.jpg', 498, 591, 134],
  grace: ['Gina a Grace společné fotky/IMG-20211007-WA0000.jpg', 1069, 1135, 119],
  gepetto: ['Gepetto/IMG_20221222_132419_689.jpg', 415, 170, 149],
  hugo: ['Hugo/1648909555577_resized.jpg', 203, 215, 140],
  // spí s hlavou na bok, kolečko je natočené o 32°, aby byly uši nahoře
  'hobbit-bilbo': ['Hobit Bilbo/1658862138876.jpg', 386, 690, 245, null, null, 32],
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
const FULL = [['9x16', 9 / 16], ['2x3', 2 / 3], ['16x9', 16 / 9], ['2x1', 1111 / 540], ['3x4', 3 / 4], ['4x3', 4 / 3], ['6x5', 1.2]];
const shapeOf = (p) => (p.format !== 'cela' ? p.format : FULL.toSorted((a, b) => Math.abs(a[1] - p.w / p.h) - Math.abs(b[1] - p.w / p.h))[0][0]);
export const photosFor = (letter, name) => (manifest[letter]?.[name] ?? []).map((p) => {
  const base = `/foto/vrh-${letter.toLowerCase()}/`;
  return { url: base + p.file, name: p.file, w: p.w, h: p.h, shape: shapeOf(p), thumbs: p.thumbs.map((x) => ({ url: base + x.file, w: x.w, h: x.h })) };
});
