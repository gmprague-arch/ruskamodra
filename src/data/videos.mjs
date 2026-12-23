// =============================================================
//  VYBRANÁ YOUTUBE VIDEA (Facade – přehrávač se načte až po kliknutí)
//  Data ověřena z kanálu @RussianBlueKitten (13. 12. 2026).
//  Titulky jsou lokalizované přímo na YouTube, proto je tu titulek pro každý jazyk;
//  chybějící jazyk spadne na češtinu.
//  uploadDate + duration (ISO 8601) jsou povinné pro JSON-LD VideoObject.
// =============================================================
// ---------- PROMO: nejsledovanější video kanálu (velký blok na úvodní stránce) ----------
export const promo = {
  id: 'zm9ViY3pP2U',
  uploadDate: '2018-10-28T06:14:43-07:00',
  duration: 'PT4M52S',
  views: 114523, // stav k 13. 12. 2026 – aktualizujte občas podle YouTube
  title: {
    cs: '14 týdnů života: ruská modrá koťátka rostou | vrh C',
    en: '14 Weeks of Life: Russian Blue Kittens Growing Up | Litter C',
      de: '14 Wochen Leben: Russisch-Blau-Kitten wachsen auf | Wurf C',
  },
  desc: {
    cs: 'První vrh Adele jako maminky, narozen 30. 6. 2018 – mimo jiné Cliff a Cathleen. Od prvních vratkých krůčků až po odchod do nového domova.', en: 'Adele’s first litter as a mother, born on 30 June 2018 – including Cliff and Cathleen. From the first wobbly steps to leaving for a new home.', de: 'Adeles erster Wurf als Mutter, geboren am 30. 6. 2018 – darunter Cliff und Cathleen. Von den ersten wackeligen Schritten bis zum Umzug ins neue Zuhause.' },
};

export const videos = [
  // nejsledovanější videa kanálu (bez promo videa výše; video z výstavy Kočky Praha 2023 vyřazeno – netýká se VAMIRON), seřazeno podle zhlédnutí k 13. 12. 2026
  {
    id: 'bOjUa0DRxV4',
    uploadDate: '2018-08-21T11:56:23-07:00',
    duration: 'PT3M11S',
    views: 10279,
    title: {
      cs: 'Ruská modrá koťátka – 7. týden: malí průzkumníci | vrh C',
      en: 'Russian Blue Kittens at 7 Weeks – Little Explorers | Litter C',
      de: 'Russisch-Blau-Kitten mit 7 Wochen – kleine Entdecker | Wurf C',
    },
    desc: { cs: 'Sedmitýdenní koťátka vrhu C objevují svět. Zvědavost a hravost typická pro ruskou modrou.', en: 'The seven-week-old kittens of litter C discover the world. Curiosity and playfulness typical of the Russian Blue.', de: 'Die sieben Wochen alten Kitten des Wurfs C entdecken die Welt. Neugier und Verspieltheit, typisch für Russisch Blau.' },
  },
  {
    id: 'YasxYO3U2-M',
    uploadDate: '2020-09-07T13:03:40-07:00',
    duration: 'PT2M59S',
    views: 9779,
    title: {
      cs: 'Ruská modrá koťátka od narození do 14. týdne | vrh F',
      en: 'Russian Blue Kittens Growing Up: Birth to 14 Weeks | Litter F',
      de: 'Russisch-Blau-Kitten von der Geburt bis zur 14. Woche | Wurf F',
    },
    desc: { cs: 'Pět koťátek vrhu F (4 holčičky a 1 kluk) a celé jejich dětství ve třech minutách.', en: 'The five kittens of litter F (4 girls and 1 boy) and their whole kittenhood in three minutes.', de: 'Die fünf Kitten des Wurfs F (4 Mädchen und 1 Junge) und ihre ganze Kindheit in drei Minuten.' },
  },

  {
    id: '645idyadCqo',
    uploadDate: '2017-08-18T10:33:37-07:00',
    duration: 'PT1M42S',
    views: 3233,
    title: {
      cs: 'Ruská modrá kočka: klidná, chytrá a mazlivá',
      en: 'Russian Blue Cat: Calm, Clever and Affectionate',
      de: 'Russisch Blau: ruhig, klug und verschmust',
    },
    desc: { cs: 'Jaká je ruská modrá doma? Klidná, chytrá a velmi přítulná, jak ukazují Vanessa a Adele.', en: 'What is a Russian Blue like at home? Calm, clever and very affectionate, as Vanessa and Adele show.', de: 'Wie ist eine Russisch Blau zu Hause? Ruhig, klug und sehr anhänglich, wie Vanessa und Adele zeigen.' },
  },
  {
    id: '7OAN4oU7AU8',
    uploadDate: '2017-06-25T08:24:43-07:00',
    duration: 'PT55S',
    views: 2445,
    title: {
      cs: 'Ruská modrá kočka: stříbřitě modrá srst a zelené oči',
      en: 'Russian Blue Cat: Silver-Blue Coat and Green Eyes',
      de: 'Russisch Blau: silberblaues Fell und grüne Augen',
    },
    desc: { cs: 'Sametová stříbřitě modrá srst a smaragdové oči, typické znaky plemene zblízka.', en: 'A velvety silver-blue coat and emerald eyes, the typical breed features up close.', de: 'Samtiges silberblaues Fell und smaragdgrüne Augen, die typischen Rassemerkmale aus der Nähe.' },
  },
  {
    id: '7rSz0aKGxio',
    uploadDate: '2018-08-28T11:54:30-07:00',
    duration: 'PT1M37S',
    views: 2387,
    title: {
      cs: 'Ruská modrá koťátka – 8. týden: hraní a krmení | vrh C',
      en: 'Russian Blue Kittens at 8 Weeks – Play and Food | Litter C',
      de: 'Russisch-Blau-Kitten mit 8 Wochen – Spielen und Fressen | Wurf C',
    },
    desc: { cs: 'Osmitýdenní koťátka si hrají a učí se jíst. Takhle vypadá zdravé a čilé kotě.', en: 'Eight-week-old kittens play and learn to eat. This is what a healthy, lively kitten looks like.', de: 'Acht Wochen alte Kitten spielen und lernen fressen. So sieht ein gesundes, munteres Kitten aus.' },
  },
];

// =============================================================
//  VRHY A–H = playlisty na YouTube (každý vrh natočený týden po týdnu)
//  thumb = video, jehož náhled se zobrazí na kartě
// =============================================================
export const litters = [
  { letter: 'H', year: 2022, born: '4. 2. 2022', mother: 'Adele', kittens: 3, videos: 42, list: 'PLBr0vR-ivW8Qcj0XYeYHwM3AeCjlQKTle', thumb: 'aceGFNWnyE0' },
  { letter: 'G', year: 2021, born: '6. 3. 2021', mother: 'Adele', kittens: 4, videos: 29, list: 'PLBr0vR-ivW8Sl1OnK_8r0DC0Fw1WIWFmW', thumb: 'qq3AmrnrwqY' },
  { letter: 'F', year: 2020, born: '6. 5. 2020', mother: 'Adele', kittens: 5, videos: 25, list: 'PLBr0vR-ivW8QnxzvF8GmbXQWtbM8TLxIm', thumb: 'YasxYO3U2-M' },
  { letter: 'E', year: 2019, born: '11. 5. 2019', mother: 'Adele', kittens: 3, videos: 17, list: 'PLBr0vR-ivW8TepW55ngIW-8TkElzar-OW', thumb: 'UsljK7b0vYs' },
  { letter: 'D', year: 2019, born: '10. 2. 2019', mother: 'Vanessa', kittens: 3, videos: 28, list: 'PLBr0vR-ivW8RvwESVKuzHe_N-t3fvTcOq', thumb: 'wYAF4Nv5onQ' },
  { letter: 'C', year: 2018, born: '30. 6. 2018', mother: 'Adele', kittens: 3, videos: 24, list: 'PLBr0vR-ivW8RUoNouZiGO4gkwbk_uOUyG', thumb: 'zm9ViY3pP2U' },
  { letter: 'B', year: 2018, born: '3. 1. 2018', mother: 'Vanessa', kittens: 4, videos: 29, list: 'PLBr0vR-ivW8Qf33u4ZdU2pUgY1icLJSg5', thumb: '24V2VryUmSk' },
  { letter: 'A', year: 2017, born: '9. 2. 2017', mother: 'Vanessa', kittens: 3, videos: 46, list: 'PLBr0vR-ivW8SPaok99neVw-gMlsiLEhvo', thumb: '4XLAUju8rf8' },
];

// Další playlisty (odkazy pod vrhy)
export const extraPlaylists = [
  { key: 'catsPlaylist', list: 'PLBr0vR-ivW8T4CS73HZXAS1cdBtLeWKRr' }, // VANESSA & ADELE (21 videí)
];

// ---------- Překlady videí pro další jazyky (SK, PL, HU, RU, ES, PT, JA) ----------
import { videosTr } from '../i18n/videos-tr.mjs';
for (const v of [promo, ...videos]) {
  Object.assign(v.title, videosTr[v.id]?.title);
  Object.assign(v.desc, videosTr[v.id]?.desc);
}
