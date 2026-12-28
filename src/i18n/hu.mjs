// =============================================================
//  MAGYAR (/hu/…)
//  Lokalizovaný překlad cs.mjs – klíčová slova podle toho, jak se hledá maďarsky
//  („orosz kék macska“, „orosz kék kiscica eladó“, „orosz kék macska tenyészet“).
// =============================================================
import { breedStats, healthTests, idnesUrl, svsAdvice, svsNine } from './shared.mjs';

// určitý člen před písmenem vrhu: az A, a B, a C, a D, az E, az F, a G, a H
const az = (L) => ('AEF'.includes(L) ? 'az' : 'a');

export default {
  brandLong: 'VAMIRON, CZ – orosz kék macska',
  lang: 'hu',
  dir: 'ltr',

  pages: {
    home: {
      title: 'Orosz kék kiscicák – ajánlott, törzskönyvezett tenyészet | VAMIRON, CZ',
      description:
        'Törzskönyvezett orosz kék kiscicát keres? A megbízható cseh TASHIDELE, CZ tenyészetet ajánljuk: egészségügyileg szűrt szülők, családi szocializáció, teljes körű állatorvosi ellátás. Tenyésztői tanácsok és videók.',
      navLabel: 'Kezdőlap',
      crumb: 'Kezdőlap',
    },
    catteries: {
      title: 'Orosz kék macska tenyészet – ellenőrzött és ajánlott | VAMIRON, CZ',
      description:
        'Ellenőrzött orosz kék macska tenyészet FIFe törzskönyvvel. Hol vehet kockázat nélkül egészséges orosz kék kiscicát – TASHIDELE, CZ.',
      navLabel: 'Ajánlott tenyészet',
      crumb: 'Ajánlott tenyészet',
      h1: 'Ellenőrzött és ajánlott orosz kék macska tenyészet',
      lead:
        'Mi magunk már nem tenyésztünk: cicáink, Vanessa és Adele megérdemelt nyugdíjukat élvezik. Ezért kiválasztottuk a TASHIDELE, CZ tenyészetet, amelyre habozás nélkül rábíznánk a saját kiscicánkat is.',
    },
    guide: {
      title: 'Hogyan vegyünk orosz kék kiscicát – tenyésztői útmutató lépésről lépésre',
      description:
        'Mire figyeljen orosz kék macska vásárlásakor: törzskönyv, a szülők egészségügyi szűrése, oltások, EU-s állatútlevél, átadási életkor és a csaló hirdetések figyelmeztető jelei.',
      navLabel: 'Kiscica vásárlása',
      crumb: 'Kiscica vásárlása',
      h1: 'Hogyan vegyünk egészséges orosz kék kiscicát',
      lead:
        '6 évnyi tenyésztés és 8 alom alatt láttuk, mi működik – és azt is, min szoktak az új gazdik leggyakrabban pórul járni. Íme a gyakorlati ellenőrzőlistánk.',
    },
    breed: {
      title: 'Orosz kék macska – jellem, megjelenés, gondozás és a fajta története',
      description:
        'Milyen az orosz kék macska? Hűséges, csendes, okos és szinte gondozásmentes. Jellem, együttélés gyerekekkel és kutyákkal, gondozás, táplálás és a fajta története egy tenyésztőtől.',
      navLabel: 'A fajta jelleme',
      crumb: 'Az orosz kék jelleme',
      h1: 'Az orosz kék macska: jellem, megjelenés és gondozás',
      lead:
        'Smaragdzöld szem, ezüstöskék bunda és sok tekintetben kutyára emlékeztető természet. Miért fog beleszeretni az orosz kékbe – és kinek való.',
    },
    litters: {
      title: 'Orosz kék almok A–H – nevek, súlyok és videók | VAMIRON, CZ',
      description:
        'A VAMIRON, CZ tenyészet mind a 8 orosz kék alma (2017–2022): 28 kiscica, a nevük, a szüleik, súlytáblázatok a születéstől és videók hétről hétre.',
      navLabel: 'Almaink',
      crumb: 'Almok',
      h1: 'Almaink A-tól H-ig',
      lead:
        '2017 és 2022 között 8 alomban 28 orosz kék kiscica született nálunk. Minden alomnál megtalálja a születés történetét, a kiscicák nevét, a szülőket, a napi súlytáblázatot és a hétről hétre készült videókat.',
    },
    about: {
      title: 'Rólunk – VAMIRON, CZ, orosz kék macska tenyészet Prágában',
      description:
        'VAMIRON, CZ – FIFe-regisztrált orosz kék macska tenyészet, Prága 2016–2022. Vanessa és Adele története, 8 alom és több száz videó a YouTube-on.',
      navLabel: 'Rólunk',
      crumb: 'Rólunk',
      h1: 'VAMIRON, CZ – Vanessa és Adele története',
      lead:
        'FIFe-regisztrált orosz kék macska tenyészet. 2016 és 2022 között 8 almot neveltünk fel – és minden kiscicát hétről hétre filmre vettünk.',
    },
    blog: {
      title: 'Cikkek az orosz kék macskáról – jellem, gondozás, vásárlás | VAMIRON, CZ',
      description:
        'A VAMIRON, CZ tenyészet cikkei: hogyan vegyünk törzskönyvezett orosz kék kiscicát, a kiscicák szocializációja, a fajta jelleme és története, Vanessa és Adele, valamint interjú az iDNES.cz oldalnak.',
      navLabel: 'Cikkek',
      crumb: 'Cikkek',
      h1: 'Cikkek az orosz kék macskáról',
      lead: 'Tanácsok kiscica vásárlásához, gondozás és szocializáció, a fajta jelleme és története, valamint cicáink történetei.',
    },
    notFound: {
      title: 'Az oldal nem található | VAMIRON, CZ',
      description: 'Ez az oldal nem létezik.',
      h1: 'Ez az oldal elkóborolt',
      lead: 'Mint egy kiscica, aki a világot fedezi fel. Térjen vissza a kezdőlapra, vagy menjen egyenesen az ajánlott tenyészethez.',
      cta: 'Vissza a kezdőlapra',
    },
  },

  ui: {
    skip: 'Ugrás a tartalomra',
    menu: 'Menü',
    mainNav: 'Fő navigáció',
    verified: 'Ellenőrizve',
    close: 'Bezárás',
    language: 'Nyelv',
    upcoming: 'hamarosan',
    breadcrumbs: 'Morzsamenü',
    externalNote: '(új ablakban nyílik meg)',
    playVideo: 'Videó lejátszása',
    prev: 'Előző fotó',
    next: 'Következő fotó',
    openPhoto: 'Fotó nagyítása',
    headerCta: 'Ellenőrzött, ajánlott tenyészet',
    emailLabel: 'E-mail írása',
    emailNoJs: 'info [kukac] ruskamodra [pont] cz',
    readMore: 'Tovább olvasom',
    backToTop: 'Vissza a tetejére',
    coopNav: 'Együttműködés',
    allLitters: 'Az összes alom',
    download: 'Letöltés',
  },

  ctaBar: {
    text: 'Orosz kék kiscicát keres?',
    button: 'Ajánlott tenyészet',
  },

  hero: {
    eyebrow: 'Orosz kék macska · tanácsok és ajánlás',
    h1: 'Orosz kék kiscicák <span class="grad">egészségesen, bújósan és törzskönyvvel</span>',
    lead:
      'Mi magunk már nem tenyésztünk. Törzskönyvezett kiscicákat az általunk ajánlott TASHIDELE, CZ tenyészet értékesít. Nálunk azt láthatja, hogyan nőnek hétről hétre a smaragdzöld szemű, ezüstös bundájú kiscicák.',
    ctaPrimary: 'Hol vegyek kiscicát?',
    ctaSecondary: 'Kiscicák hétről hétre',
    videoTitle: 'Így nőnek az orosz kék kiscicák',
    videoSub: '14 hét 5 percben',
    quickTitle: 'Az ajánlott tenyészet gyors elérhetősége:',
    imageAlt: 'Négy zöld szemű orosz kék kiscica egymás mellett',
    trust: [
      { value: '22 100+', label: 'követő az Instagramon', brand: 'instagram' },
      { value: '284 000+', label: 'megtekintés a YouTube-on', brand: 'youtube' },
      { value: '3100+', label: 'követő a Facebookon', brand: 'facebook' },
    ],
    badgeViews: 'megtekintés',
    badgeLabel: 'a legnépszerűbb kiscicás videónk',
  },

  promo: {
    eyebrow: 'A legnépszerűbb videó',
    h2: 'Így nőnek az orosz kék kiscicák: 14 hét 5 percben',
    lead: 'Egy videó, amelyet már több mint 114 000-en láttak. Az első bizonytalan lépésektől egészen addig a napig, amikor a kiscicák új otthonukba költöznek.',
    views: (n) => `${n} megtekintés`,
    cta: 'Ilyen kiscicát szeretnék',
    ctaYt: 'Feliratkozás a csatornára',
  },

  litters: {
    eyebrow: 'Kiscicák hétről hétre',
    h2: '8 alom, hétről hétre filmre véve',
    lead: 'Minden almot a születéstől az új otthonba költözésig filmeztünk. Válasszon egy almot, és nézze meg, hogyan nőnek, játszanak és fedezik fel a világot a kiscicák.',
    litter: 'Alom',
    mother: 'anyuka',
    kittens: (n) => `${n} kiscica`,
    watch: 'Az alom megtekintése a YouTube-on',
    open: 'Lejátszási lista indítása',
    catsPlaylist: 'Videók Vanessáról és Adele-ről',
    more: 'Az összes videó a YouTube-on',
  },

  why: {
    eyebrow: 'Miért rajtunk keresztül',
    h2: 'Az ajánlott tenyészetet 4 szabály szerint ellenőriztük',
    items: [
      { icon: 'pedigree', title: 'FIFe törzskönyv', text: 'A törzskönyvezett kiscica ősei ismertek, szülei egészségügyileg ellenőrzöttek. Törzskönyv nélkül bizonytalanságot vesz.' },
      { icon: 'health', title: 'Állatorvos által szűrt szülők', text: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis – pecséttel és aláírással igazolva.' },
      { icon: 'social', title: 'Családi szocializáció', text: 'A kiscicák otthon nőnek fel, nem ketrecben. Megszokták a gyerekeket, a porszívót és az autózást.' },
      { icon: 'vet', title: 'Teljes körű állatorvosi ellátás', text: 'Mikrochip, EU-s állatútlevél, 2 oltás, többszöri féreghajtás. Átadás legkorábban 12–13 hetesen.' },
    ],
  },

  catteries: {
    map: {
      h: 'Hol található a tenyészet',
      aria: 'Csehország térképe az ajánlott tenyészettel. A tenyészetre kattintva megnyílik a honlapja.',
      caption: 'A TASHIDELE, CZ tenyészet Chleny településen, a Hradec Králové-i kerületben található. A nagyvárosok csak tájékozódásra szolgálnak.',
      hint: 'Kattintson a cicára a térképen, és egyenesen a tenyészet honlapjára jut.',
      cities: { praha: 'Prága', brno: 'Brno', ostrava: 'Ostrava', plzen: 'Plzeň', liberec: 'Liberec', pardubice: 'Pardubice', kv: 'Karlovy Vary', cb: 'České Budějovice' },
    },
    eyebrow: 'Ajánljuk',
    h2: 'Ellenőrzött és ajánlott tenyészet',
    lead: 'Egy tenyészet, amelyre a saját kiscicánkat is rábíznánk. Írjon neki közvetlenül: a tenyésztő válaszol, nem közvetítő.',
    region: 'Csehország',
    cta: { web: 'Kapcsolat a tenyészettel', facebook: 'Üzenet a Facebookon', instagram: 'Üzenet az Instagramon' },
    badges: {
      pedigree: 'FIFe törzskönyv',
      health: 'Egészségügyileg szűrt szülők',
      social: 'Családi szocializáció',
      vet: 'Oltás, chip, EU-s útlevél',
    },
    items: {
      tashidele: {
        tagline: 'Regisztrált orosz kék macska tenyészet',
        text: 'A tenyésztő szívesen megmutatja személyesen a kiscicákat, és végigvezeti mindenen, ami a foglaláshoz kell. Ha éppen nincs szabad kiscica, a következő alomból is foglalhat.',
      },
    },
    note: '',
    allLink: 'Minden információ a tenyészetről',
  },

  recBar: {
    title: 'Szeretne otthonra egy ilyen kiscicát?',
    text: 'Keresse közvetlenül az általunk ajánlott tenyészetet. A tenyésztő szívesen megmutatja a kiscicákat, és mindenben segít.',
  },

  breedTeaser: {
    eyebrow: 'A jellem dióhéjban',
    h2: 'Miért fog beleszeretni az orosz kékbe',
    lead: 'Hűséges, mint egy kutya, csendes, mint az árnyék, és felnőttként is játékos. Lakásba és gyerekek mellé is való.',
    traits: [
      { label: 'Ragaszkodás a családhoz', value: 5 },
      { label: 'Játékosság', value: 4 },
      { label: 'Gyerekek mellé', value: 4 },
      { label: 'Együttélés kutyával', value: 4 },
      { label: 'Szőrápolási igény', value: 1 },
      { label: 'Hangosság', value: 1 },
    ],
    scale: '/ 5',
    cta: 'A fajta teljes leírása',
  },

  gallery: {
    eyebrow: 'Galéria',
    h2: 'Kiscicák, akikbe beleszeret',
    lead: 'Apró ezüst gombócok zöld szemmel – és anyukáik, Vanessa és Adele. Kattintással nagyíthat, a nyilakkal lapozhat.',
  },

  youtube: {
    eyebrow: 'YouTube',
    h2: 'Csatornánk legnézettebb videói',
    lead: 'Hat videó, amelyet a legtöbben néznek a YouTube-on. Megmutatják, milyen egy egészséges, jól szocializált kiscica és egy felnőtt orosz kék macska.',
    viewsBanner: (n) => `Videóink megtekintései: ${n}`,
    views: (n) => `${n} megtekintés`,
    stats: [
      { value: '284 000+', label: 'megtekintés' },
      { value: '800+', label: 'feliratkozó' },
      { value: '8', label: 'alom A–H' },
    ],
    cta: 'Feliratkozás a YouTube-on',
    privacy: 'A videó csak kattintás után töltődik be a youtube-nocookie.com oldalról.',
  },

  instagram: {
    eyebrow: 'Instagram',
    h2: 'Kövesse Vanessát és Adele-t az Instagramon',
    lead: 'A @vanesska_cat profilt több mint 22 100-an követik. Mindennapi fotók, reels videók és macskás pillanatok.',
    stats: [
      { value: '22 100+', label: 'követő' },
      { value: '1565+', label: 'bejegyzés' },
    ],
    cta: 'Követés az Instagramon',
    fallbackAlt: 'Fotó egy orosz kék macskáról – a @vanesska_cat Instagram-profil megnyitása',
  },

  facebook: {
    eyebrow: 'Facebook',
    h2: 'Kövessen minket a Facebookon is',
    lead: 'A tenyészet hírei, valamint Vanessa és Adele fotói a Russian Blue Cattery Vamiron, CZ oldalon is megtalálhatók.',
    stats: [{ value: '3100+', label: 'követő' }],
    cta: 'Követés a Facebookon',
    photoAlt: 'Fiatal orosz kék macska a VAMIRON, CZ tenyészetből',
  },

  consent: {
    title: 'Sütik',
    text: 'A Google Analytics segítségével névtelenül szeretnénk mérni a látogatottságot, hogy tudjuk, mi érdekli Önt az oldalon. Analitikai sütiket csak az Ön hozzájárulásával tárolunk. Döntését bármikor módosíthatja az oldal láblécében.',
    accept: 'Analitika engedélyezése',
    reject: 'Elutasítás',
  },

  blogPage: {
    read: 'Cikk elolvasása',
    all: 'Az összes cikk',
    back: 'Vissza az összes cikkhez',
    published: 'Megjelent',
    guideTag: 'Útmutató',
    breedTag: 'Fajta',
    related: 'További cikkek',
    profileTitle: 'Profil',
    littersTitle: 'Almok',
    littersLead: (name) => `Az összes alom, amelyet ${name} hozott világra. Mindegyiknek saját oldala van videókkal és súlytáblázattal.`,
    wp: {
      pc: { title: 'Háttérképek számítógépre', meta: (n) => `${n} háttérkép · 1920 × 1080 px (Full HD, 16:9)` },
      mobil: { title: 'Háttérképek telefonra', meta: (n) => `${n} háttérkép · 1080 × 1920 px (álló)` },
      download: 'Letöltés',
      downloadAll: 'Összes letöltése',
      part: (i, n, from, to) => (n > 1 ? `${i}/${n}. rész, ${from}–${to}. háttérkép` : 'az összes háttérkép'),
      preview: 'Előnézet megnyitása',
      alt: (kind, n) => `VAMIRON, CZ orosz kék macska háttérkép ${kind === 'pc' ? 'számítógépre' : 'telefonra'}, ${n}. kép`,
    },
  },

  pedigree: {
    more: 'Családfa', morePhotos: 'Fotók és családfa',
    title: 'Családfa',
    lead: 'Tíz generációnyi ős. Kattintson egy macskára, hogy az ő őseihez lépjen tovább.',
    titleFn: (name, L, photos) => `${name}, CZ – orosz kék macska, ${photos ? 'fotók és ' : ''}családfa, ${L} alom | VAMIRON, CZ`,
    descFn: (name, sire, dam, photos) => `${name}, CZ, orosz kék macska: ${photos ? 'fotógaléria és ' : ''}interaktív, 10 generációs családfa. Apa: ${sire}, anya: ${dam}.`,
    sexLabel: 'Nem', sex: { m: 'Kandúr', f: 'Nőstény' },
    lastWeightLabel: (weeks) => `Súly ${weeks} hetesen`,
    photosTitle: 'Fotók',
    photosLead: 'Kattintson egy fotóra a nagyításhoz és a mentéshez.',
    photosAlt: (name, n) => `${name} Vamiron, CZ – orosz kék macska, ${n}. fotó`,
    siblings: 'További kiscicák ebből az alomból',
    titles: 'A címek rövidítései: CH champion, IC nemzetközi champion, GIC nemzetközi grand champion, EC Európa-champion, SC supreme champion, GC grand champion, NW országos győztes, RW regionális győztes, DM Distinguished Merit (tenyésztési elismerés).',
    source: 'Forrás: PawPeds',
  },
  litterPage: {
    titleFn: (L, year, names) => `${L} alom (${year}) – orosz kék kiscicák: ${names} | VAMIRON, CZ`,
    descFn: (L, date, n, mother, father, names) =>
      `A VAMIRON, CZ tenyészet orosz kék ${L} alma, születési dátum: ${date}; ${n} (${names}). Anya: ${mother}, apa: ${father}. Súlytáblázat és videók hétről hétre.`,
    h1Fn: (L) => `${L} alom`,
    leadFn: (date, n, mother) => `Az alom születési dátuma: ${date}; ${n}, anyuka: ${mother}. A teljes történet a születéstől az új otthonig.`,
    crumbFn: (L) => `${L} alom`,
    kittensNum: (n) => `${n} kiscica`,
    storyTitle: 'Az alom története',
    born: 'Született',
    birthWeight: 'születési súly',
    lastWeight: (g, weeks) => `${weeks} hetesen ${g} g`,
    familyTitle: 'Szülők és kiscicák',
    parentsTitle: 'Szülők',
    kittensTitle: 'Kiscicák',
    mother: 'Anya',
    father: 'Apa',
    motherLink: 'Bővebben a cicánkról',
    mainVideoTitle: 'Az egész alom egy videóban',
    bonusVideoTitle: (L) => `${az(L) === 'az' ? 'Az' : 'A'} ${L} alom kiscicái`,
    factVideos: 'Videók',
    parentBorn: (d) => `szül. ${d}`,
    factBorn: 'Születés',
    sexes: (m, f) => [m && `${m} fiú`, f && `${f} lány`].filter(Boolean).join(', '),
    weightsTitle: 'Így gyarapodtak a kiscicák',
    weightsLead: 'A kiscicákat minden nap megmértük, később néhány naponta. A grafikon a súlyt mutatja grammban, a kiscica kora szerint.',
    chartHint: 'Minden kiscicának saját sora van, és minden sor azonos léptékű. Vigye az egeret a grafikon fölé, vagy érintse meg, és láthatja az összes kiscica aznapi súlyát.',
    gainTitle: 'Súlygyarapodás',
    gain: (g, w) => `+${g} g ${w} hét alatt`,
    chartHintOne: 'Súly grammban a születéstől. Vigye az egeret a grafikon fölé, vagy érintse meg, és láthatja az aznapi súlyt.',
    chartLabelOne: (name) => `${name} súlygrafikonja`,
    chartNow: (w, d) => `${w} g · ${d}. nap`,
    chartLabel: (L) => `${az(L) === 'az' ? 'Az' : 'A'} ${L} alom kiscicáinak súlygyarapodása`,
    axisDays: 'a születéstől eltelt napok',
    tableToggle: (n) => `Teljes súlytáblázat (${n} mérés)`,
    tableDate: 'Dátum',
    videosTitle: 'Videók hétről hétre',
    videosLead: (n) => `${n} videó a születéstől az új otthonba költözésig.`,
    videosCount: (n) => `${n} videó`,
    playlist: 'A teljes lejátszási lista a YouTube-on',
    careTitle: 'Így neveltük a kiscicákat',
    care: [
      'A kiscicák a 13. hét után költöztek el (külföldre 3–4 héttel később), kétszer oltva, féregtelenítve, szocializálva, alomtálcához és kaparófához szoktatva, és mindenekelőtt alaposan megszeretgetve.',
      'Otthon, a háztartás mindennapi nyüzsgésében nőttek fel, nagy hangsúlyt fektetve a tisztaságra és a higiéniára. Ketrecünk vagy kifutónk soha nem volt.',
      'Minőségi, mindig gabonamentes (grain free) száraztáppal, magas hústartalmú konzervekkel és tasakos eledellel, 100% húskeverékekkel etettünk, jutalomfalatként pedig szárított húst adtunk.',
      'Minden kiscica kis kezdőcsomagot kapott az új otthonába: a megszokott száraztápot, konzerveket és tasakokat, valamint tanácsokat az első napokra. Az új gazdikkal kapcsolatban maradtunk.',
    ],
    prev: 'Előző alom',
    next: 'Következő alom',
    all: 'Az összes alom',
    open: 'Alom megtekintése',
    soldNote: 'Ebből az alomból már minden kiscicának van otthona. Most keres orosz kék kiscicát? Ezt az ellenőrzött tenyészetet ajánljuk:',
  },

  coop: {
    eyebrow: 'Együttműködés',
    h2: 'Bemutatjuk márkáját a követőinknek',
    lead: 'A tenyésztést már befejeztük, de Vanessa és Adele továbbra is az Instagram és a YouTube sztárjai. Szívesen elhelyezzük promóciós videóját vagy a honlapjára mutató linket, ajánló cikket írunk a termékéről, és összekapcsoljuk a YouTube-bal, vagy rövid reels videót forgatunk az Instagramra.',
    statsTitle: 'Elérésünk',
    stats: [
      { value: '22 100+', label: 'követő az Instagramon', brand: 'instagram' },
      { value: '284 000+', label: 'megtekintés a YouTube-on', brand: 'youtube' },
      { value: '3100+', label: 'követő a Facebookon', brand: 'facebook' },
    ],
    offerTitle: 'Mit kínálunk',
    offer: [
      'Promóciós videójának elhelyezése a honlapunkon',
      'Link a webáruházára vagy honlapjára',
      'Ajánló cikk a honlapon, a YouTube-bal összekapcsolva',
      'Rövid Instagram reels videó a termékével',
    ],
    partnersTitle: 'Eddigi partnereink',
    cta: 'Írjon nekünk e-mailt',
    note: 'Jelentkezzen e-mailben. Általában néhány napon belül válaszolunk.',
    mailSubject: 'Együttműködés – ruskamodra.cz',
  },

  faq: {
    eyebrow: 'Gyakori kérdések',
    h2: 'Amit orosz kék kiscica vásárlása előtt tudni kell',
    items: [
      {
        q: 'Önök maguk is árulnak orosz kék kiscicákat?',
        a: 'Nem. A VAMIRON, CZ 2016 és 2022 között tenyésztett, cicáink, Vanessa és Adele már ivartalanítva vannak. Az érdeklődőket az ellenőrzött TASHIDELE, CZ tenyészethez irányítjuk, amely ugyanazokat a szabályokat követi, amelyek szerint mi is tenyésztettünk.',
      },
      {
        q: 'Miért érdemes törzskönyvezett orosz kék kiscicát venni?',
        a: 'A FIFe törzskönyv garantálja, hogy a kiscica valóban orosz kék, a szülei pedig nyilvántartottak és szűrtek. A „törzskönyv nélküli” kiscica csak első ránézésre olcsóbb: például egy chlamydiafertőzés kezelése több mint 1600 euróba (kb. 40 000 cseh koronába) kerülhet.',
      },
      {
        q: 'Mennyibe kerül egy orosz kék kiscica?',
        a: 'Az árat minden tenyészet maga határozza meg az alom, a szülők és a kiscica rendeltetése (tenyésztésre / kedvencnek) szerint. Az aktuális árakat közvetlenül az ajánlott tenyészet közli. A gyanúsan alacsony ár inkább figyelmeztető jel, mint előny.',
      },
      {
        q: 'Mikor vihetem haza a kiscicát Csehországból Magyarországra?',
        a: 'Legkorábban 4 hónapos korában. A külföldre költöző kiscicának a két alapoltás mellett veszettség elleni oltással és EU-s állatútlevéllel is rendelkeznie kell. Csehországon belül a kiscicák legkorábban 12, ideális esetben 13 hetesen költöznek.',
      },
      {
        q: 'Mi járjon a kiscicához az átadáskor?',
        a: 'Mikrochip, EU-s állatútlevél, két oltás (külföldre veszettség elleni oltás is) és többszöri féreghajtás – mindez állatorvos által igazolva (pecsét és aláírás). Ezenkívül FIFe törzskönyv és adásvételi szerződés.',
      },
      {
        q: 'Milyen egészségügyi szűrésekkel rendelkezzenek a szülők?',
        a: 'Javasoljuk, hogy kérje a FIV-, FeLV-, Chlamydophila-, Mycoplasma- és Streptococcus canis-teszteket, ideális esetben a Colorpoint C/C genotípust is. Az eredményeket állatorvosnak kell igazolnia, a tenyésztő dátumbélyegzője nem elég.',
      },
      {
        q: 'Meglátogathatom a kiscicát foglalás előtt?',
        a: 'Igen, és érdemes is. A komoly tenyésztő lehetővé teszi a látogatást, ideális esetben az első oltás után (nagyjából a 9. héten). Soha ne vegyen át kiscicát parkolóban vagy benzinkútnál – ha a tenyésztő elutasítja a látogatást, keressen máshol.',
      },
      {
        q: 'Való az orosz kék gyerekek és kutya mellé?',
        a: 'Igen. Az orosz kék barátságos, türelmes, és a kutyákkal is nagyon jól kijön. Csak az állandóan zajos háztartást nem szereti: szüksége van egy nyugodt pihenőhelyre.',
      },
      {
        q: 'Sok gondozást igényel az orosz kék?',
        a: 'Nem, az egyik legegészségesebb, szinte gondozásmentes fajta. Elég vedléskor időnként kifésülni, és minőségi, gabonamentes (grain free), magas hústartalmú eledelt adni neki.',
      },
    ],
  },

  aboutTeaser: {
    eyebrow: 'Kik állnak az oldal mögött',
    h2: 'VAMIRON, CZ – Vanessa & Adele',
    text: 'FIFe-regisztrált orosz kék macska tenyészet, a Praha 4 macskatenyésztő klub tagja. 2016 óta 8 almot neveltünk fel, és minden kiscicát hétről hétre filmre vettünk. Ma abban segítünk, hogy az érdeklődők olyan tenyésztőnél találjanak kiscicát, akiben megbízunk.',
    cta: 'A történetünk',
    profile: 'Teljes profil',
    vanessa: { name: 'Vanessa', meta: 'szül. 2015. 09. 24. · a tenyészet alapítója', litters: 'Az A, B és D alom anyja' },
    adele: { name: 'Adele', meta: 'szül. 2017. 02. 10. · Vanessa első almából', litters: 'A C, E, F, G és H alom anyja' },
  },

  // první varovný signál na úvodu, u doporučených stanic i v průvodci koupí
  euPassport: {
    t: 'A kiscicának nincs EU-s állatútlevele.',
    d: 'Nyomatékosan ajánljuk: a tenyésztőnek nagyjából annyiba kerül, mint egy hagyományos oltási könyv, megkönnyíti a Csehországon kívüli utazást, és sokkal megbízhatóbb, mert a mikrochip számát tartalmazó oldalt az állatorvosnak átlátszó védőfóliával kell leragasztania, a veszettség elleni oltás matricája pedig eltávolítás ellen védett, így ezeket az adatokat nem lehet észrevétlenül átírni.',
  },

  guideTeaser: {
    h2: 'Mielőtt kiscicát foglal: 6 figyelmeztető jel',
    items: [
      'A tenyésztő nem engedi a személyes látogatást',
      'Átadás parkolóban, bevásárlóközpontnál vagy benzinkútnál',
      'Váladékozó szemű kiscica, „ami cseppekkel elmúlik”',
      'Oltás állatorvosi pecsét és aláírás nélkül',
      '12 hetesnél fiatalabb vagy csak egyszer oltott kiscica',
    ],
    cta: 'A teljes vásárlási útmutató',
  },

  guide: {
    checklistTitle: 'Ellenőrzőlista: minek kell megfelelnie a kiscicának és a tenyésztőnek',
    checklist: [
      { t: 'FIFe törzskönyv', d: 'Törzskönyvezett kiscica regisztrált tenyészetből. A törzskönyvet a tenyésztői szövetségnél ellenőrizheti.' },
      { t: 'Személyes látogatás', d: 'Látogassa meg a kiscicát a tenyésztő otthonában, ideális esetben az 1. oltás után (a 9. hét körül). Figyelje meg, mennyire tiszta az otthon, és milyen a szaga.' },
      { t: 'A szülők szűrése', d: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis, Colorpoint C/C – állatorvos által igazolva az EU-s útlevélben vagy külön dokumentumban.' },
      { t: '2 oltás', d: 'A kiscicát kétszer kell beoltani. Ne fogadja el az „egyszer én oltom be, másodszor önök” ígéretet.' },
      { t: 'Chip, EU-s útlevél, féreghajtás', d: 'Minden beavatkozást állatorvosi pecsét és aláírás igazoljon.' },
      { t: '12–13 hetes kor', d: 'Soha ne vegye át korábban a kiscicát, és ne is kérje erre a tenyésztőt. Külföldre csak 4 hónaposan, a veszettség elleni oltás után.' },
      { t: 'Átlátható tenyésztői honlap', d: 'A komoly tenyészet minden almát közzéteszi. A szép fotók a közösségi oldalakon nem elegendők.' },
      { t: 'Találkozás a szülőkkel', d: 'Kérje, hogy megismerhesse az anyát és a kandúrt is, ha a tenyészetben él. A kandúrnak méltó körülmények között kell élnie.' },
    ],
    redFlagsTitle: 'Figyelmeztető jelek – innen inkább jöjjön el',
    redFlags: [
      'Váladékozó szem, „cseppekkel elmúlik”. A chlamydia kezelése több mint 1600 euróba kerülhet, és a betegség akár halálos is lehet.',
      'Átadás parkolóban, benzinkútnál vagy „valahol az erdő szélén”.',
      'Kifogások, hogy miért nem lehet meglátogatni a kiscicát, vagy ajánlat, hogy „inkább elvisszük önökhöz”.',
      'A szűrést csak dátumbélyegző jelzi, állatorvosi aláírás nélkül.',
      'Az állítás, hogy „zárt tenyészet vagyunk, nincs szükségünk tesztekre”.',
      'Kedvezmény a törzskönyvezett kiscicára „egy apró szemhiba miatt”.',
    ],
    svsTitle: 'A cseh Állami Állatorvosi Hivatal hivatalos ajánlásai',
    svsText: 'A cseh Állami Állatorvosi Hivatal áttekinthető ajánlásokat adott ki az állatok interneten és hirdetésen keresztüli vásárlásához (csehül). Javasoljuk, hogy még foglalás előtt olvassa el őket.',
    svsLinks: [
      { label: 'Ajánlások macskavásárláshoz, nem csak interneten (csehül)', url: svsAdvice },
      { label: 'Kilenc tanács hirdetésből való macskavásárláshoz (csehül)', url: svsNine },
    ],
    nutritionTitle: 'Táplálás a hazaérkezés után',
    nutritionText: 'Az orosz kék érzékeny lehet a nem megfelelő táplálékra. Nálunk a változatos, gabonamentes étrend vált be:',
    nutrition: [
      'GRAIN FREE száraztáp több mint 50% szárított hússal és természetes tartósítással',
      'magas hústartalmú konzervek és tasakos eledelek',
      'minőségi, 100% húskeverékek',
      'szárított hús jutalomfalatként',
    ],
  },

  breed: {
    sections: [
      {
        h2: 'Jellem: hűség „a sírig”',
        p: [
          'Az orosz kék egyéni jellemű macska: barátságos, jószívű, és erősen kötődik az emberéhez. Szívesen követi és az ölébe ül, de soha nem tolakodó.',
          'Sok tekintetben a kutyára hasonlít: megtanul apportírozni, szobáról szobára követi, és részt vesz mindenben, amit csinál. Az idegenekkel eleinte tartózkodó.',
          'Aktív és nyugodt időszakai váltakoznak – idősebb korában is játékos, de soha nem féktelen. Szereti a nyugalmat és a pihenést, ezért nem való állandóan zajos háztartásba.',
        ],
      },
      {
        h2: 'Gyerekek, kutyák és más állatok',
        p: [
          'A gyerekekkel kiválóan kijön, ha tiszteletben tartják a pihenését. A kutyákkal nincs gondja – nagytestű kutyával élő családban gyakran még „az irányítást is átveszi”.',
          'A jól szocializált, a háztartás zajaihoz és a látogatókhoz szokott kiscica néhány nap alatt otthonra talál az új helyén.',
        ],
      },
      {
        h2: 'Megjelenés és gondozás',
        p: [
          'Rövid, tömött, dupla szőrzet ezüstöskék színben, jellegzetes fénnyel, smaragdzöld szem és elegáns, karcsú test. A kiscicák halvány rajzolattal születnek (főleg a farkukon), amely felnőttkorra eltűnik.',
          'Az orosz kék az egyik legegészségesebb fajta, jelentős genetikai hibák nélkül. Gondozást szinte nem igényel – vedléskor az alkalmankénti kifésülés segít.',
        ],
      },
      {
        h2: 'Kivételes anya',
        p: [
          'Kiscicáiról hatalmas odaadással gondoskodik. A szülés utáni első napokban csak a hozzá legközelebb álló embereket engedi magához – pontosan ezt láthatja az A–H almok videóiban a YouTube-csatornánkon.',
        ],
      },
      {
        h2: 'A fajta története',
        p: [
          'Az orosz kék őshazájának Oroszország északi részét, Norvégiát és Finnországot tartják – innen a régebbi „arhangelszki macska” elnevezés. A hagyomány szerint a vikingek rágcsálóvadászként vitték őket a hajóikra, így jutottak el Angliába, Spanyolországba és Máltára.',
          'Az orosz kékeket a cári udvarban is kedvelték – azt mesélik, hogy a cári gyermekek ágyában alhattak, és elűzték a gonosz szellemeket. 1860 körül tengerészek vitték őket Angliába, 1875-ben pedig először mutatták be őket egy londoni kiállításon.',
        ],
      },
    ],
    statsTitle: 'Csehországban született orosz kék kiscicák (törzskönyv)',
    stats: breedStats,
    statsNote: 'A fajta iránti érdeklődés nő – a jó tenyészetből származó kiscicákat gyakran előre lefoglalják.',
  },

  about: {
    sections: [
      {
        h2: 'Hogyan kezdődött',
        p: [
          'A VAMIRON, CZ tenyészetet 2016-ban alapítottuk első tenyészcicánkkal, Vanessával. A második tenyészcicánk az első alomból származó Adele lett. A tenyészet a nemzetközi <strong>FIFe</strong> szervezetnél van regisztrálva, és tagjai vagyunk a Praha 4 macskatenyésztő klubnak.',
          'Kizárólag törzskönyvezett kiscicákat neveltünk. Mindegyik Purevax RCPCh oltást és mikrochipet kapott, 4 alkalommal féregtelenítettük, és 13 hetesen költözött el.',
        ],
      },
      {
        h2: 'Szocializáció, ami számít',
        p: [
          'A kiscicákat kicsi koruktól a valódi életre készítettük fel: minden nap szocializációs hangokat játszottunk le nekik – gyerekzsivajt, porszívót, vihart és autómotort. Így a kiscica nem ijed meg az új otthonában, és nyugodtan viseli még a nyaralóba vezető utat is.',
          'Gyerekekből álló „rajongói klubunk” rendszeresen látogatott minket, így a kiscicák megszokták a gyerekek közelségét.',
        ],
      },
      {
        h2: 'Miért ajánlunk ma másik tenyészetet',
        p: [
          'Vanessa és Adele becsülettel teljesítették tenyésztői pályafutásukat, és ivartalanítva vannak. Természetesen a családunk tagjai maradnak – nem cseréljük a macskákat úgy, mint a szezonális dekorációt.',
          'Kiscicát azonban továbbra is sokan keresnek. Ezért kiválasztottuk a TASHIDELE, CZ tenyészetet, amely ugyanolyan szigorú szabályok szerint tenyészt, és hozzá irányítunk mindenkit, aki egészséges, jól szocializált kiscicát keres.',
        ],
      },
    ],
    cats: [
      {
        img: 'vanessa-ruska-modra',
        article: 'vanessa-ruska-modra-kocka',
        name: 'Vanessa ❤️',
        facts: ['Szül. 2015. 09. 24.', 'A tenyészet alapítója', 'Az A, B, D alom anyja', 'FIFe törzskönyv, 10+ generáció', 'Súly: 2,9 kg'],
        text: 'Bújós és játékos, imádja apportírozni a játékegeret. Szívesen figyeli az utcát az ablakpárkányról, este pedig a paplanon alszik. Az A, B és D alom példás, gondoskodó anyukája.',
      },
      {
        img: 'adele-ruska-modra',
        article: 'adele-vamiron-ruska-modra-kocka',
        name: 'Adele ❤️',
        facts: ['Szül. 2017. 02. 10.', 'Vanessa első almából', 'A C, E, F, G, H alom anyja', 'Súly: 3,3 kg'],
        text: 'A testvérek között ő volt a lázadó és minden csíny kitalálója. Temperamentumos, de nagyon kedves és ragaszkodó – nem sértődős és nem hirtelen haragú.',
      },
    ],
    healthTitle: 'Cicáink egészségügyi szűrései',
    health: healthTests,
    mediaTitle: 'Írtak rólunk',
    mediaText: '2018 januárjában az iDNES.cz cseh hírportál (Hobby rovat) szerkesztősége interjút kért tőlünk az orosz kék macskák prágai tenyésztéséről.',
    mediaLink: 'Az orosz kék. Elegáns, alig vedlő zöld szemű cárnő (csehül)',
    mediaUrl: idnesUrl,
    profileLink: 'Teljes profil',
    articlesTitle: 'Cikkek',
    articlesText: 'Tanácsok kiscica vásárlásához, gondozás, szocializáció, a fajta jelleme és története, valamint letölthető háttérképek.',
    contactTitle: 'Kapcsolat',
    contactText: '',
  },

  footer: {
    about: 'FIFe-regisztrált orosz kék macska tenyészet, Prága. Tenyésztő: Miroslav Čech.',
    catteriesTitle: 'Hol vegyek kiscicát',
    linksTitle: 'Honlap',
    followTitle: 'Kövessen minket',
    coopLink: 'Együttműködés márkákkal',
    privacy: 'Analitikai sütiket (Google Analytics) csak az Ön hozzájárulásával tárolunk. A YouTube-videók csak kattintás után töltődnek be.',
    cookieSettings: 'Sütibeállítások',
    rights: 'Minden jog fenntartva.',
    eyesLabel: 'A cica követi az egérmutatót',
  },

  images: {
    'kotatka-ruska-modra-hero': 'Négy zöld szemű orosz kék kiscica',
    'kotatka-v-pelisku': 'Orosz kék kiscicák alma összebújva a fekhelyen',
    'vanessa-ruska-modra': 'Vanessa – zöld szemű orosz kék macska, a VAMIRON, CZ tenyészet alapítója',
    'adele-ruska-modra': 'Adele – orosz kék macska rózsaszín takarón',
    'ruska-modra-zelene-oci': 'Közeli felvétel egy smaragdzöld szemű orosz kék macskáról',
    'spici-ruska-modra-s-kotetem': 'Orosz kék macska alszik a kiscicájával',
    'kote-s-detmi-socializace': 'Orosz kék kiscica gyerekkel játszik – családi szocializáció',
    'ruska-modra-vanoce': 'Orosz kék macska a karácsonyfa alatt',
    'ruska-modra-portret': 'Orosz kék macska piros kendővel',
    'kotatka-v-kosiku': 'Három orosz kék kiscica a fekhelyen – A alom',
    'kotatka-s-obojky': 'Két orosz kék kiscica színes nyakörvvel',
    'tri-kotatka-ruske-modre': 'Három pici orosz kék kiscica egymás mellett',
    'kotatka-na-dece': 'Orosz kék kiscicák puha takarón',
    'kotatka-na-skrabadle': 'Kíváncsi orosz kék kiscicák a kaparófán',
    'ruska-modra-na-cervenem': 'Közeli felvétel egy zöld szemű orosz kék macska arcáról',
  },

  schema: {
    orgDescription: 'FIFe-regisztrált orosz kék macska tenyészet (Prága, 2016–2022). Információs portál és egy ellenőrzött tenyészet ajánlása.',
    itemListName: 'Ajánlott orosz kék macska tenyészet',
    breed: 'Orosz kék macska',
  },
};
