// =============================================================
//  SLOVENČINA (/sk/…)
//  Lokalizovaný preklad cs.mjs – kľúčové slová podľa toho, ako sa hľadá na Slovensku
//  („ruská modrá mačka“, „ruská modrá mačiatka predaj“, „chovateľská stanica“).
// =============================================================
import { breedStats, healthTests, idnesUrl, svsAdvice, svsNine } from './shared.mjs';

const count = (n) => (n === 1 ? '1 mačiatko' : n < 5 ? `${n} mačiatka` : `${n} mačiatok`);

export default {
  brandLong: 'VAMIRON, CZ – ruská modrá mačka',
  lang: 'sk',
  dir: 'ltr',

  pages: {
    home: {
      title: 'Ruské modré mačiatka – predaj z overenej chovateľskej stanice | VAMIRON, CZ',
      description:
        'Hľadáte mačiatko ruskej modrej s PP? Odporúčame preverenú českú chovateľskú stanicu TASHIDELE, CZ – zdravotné testy rodičov, socializácia v rodine, kompletná veterinárna starostlivosť. Rady chovateľa a videá.',
      navLabel: 'Domov',
      crumb: 'Domov',
    },
    catteries: {
      title: 'Chovateľská stanica ruská modrá – overená a odporúčaná | VAMIRON, CZ',
      description:
        'Preverená chovateľská stanica ruskej modrej mačky s preukazom pôvodu FIFe. Kde bez rizika kúpiť zdravé mačiatko ruskej modrej – TASHIDELE, CZ.',
      navLabel: 'Odporúčaná stanica',
      crumb: 'Odporúčaná chovateľská stanica',
      h1: 'Overená a odporúčaná chovateľská stanica ruskej modrej',
      lead:
        'Sami už nechováme – naše mačky Vanessa a Adele si užívajú zaslúžený dôchodok. Preto sme vybrali stanicu TASHIDELE, CZ, ktorej by sme bez váhania zverili vlastné mačiatko.',
    },
    guide: {
      title: 'Ako kúpiť mačiatko ruskej modrej – sprievodca chovateľa krok za krokom',
      description:
        'Na čo si dať pozor pri kúpe ruskej modrej mačky: preukaz pôvodu, zdravotné testy rodičov, očkovanie, EÚ pas, vek pri odovzdaní a varovné signály podvodných inzerátov.',
      navLabel: 'Ako kúpiť mačiatko',
      crumb: 'Ako kúpiť mačiatko',
      h1: 'Ako kúpiť zdravé mačiatko ruskej modrej',
      lead:
        'Za 6 rokov chovu a 8 vrhov sme videli, čo funguje – aj na čom sa noví majitelia najčastejšie popália. Tu je náš praktický kontrolný zoznam.',
    },
    breed: {
      title: 'Ruská modrá mačka – povaha, vzhľad, starostlivosť a história plemena',
      description:
        'Aká je ruská modrá mačka? Verná, tichá, inteligentná a takmer bezúdržbová. Povaha, spolužitie s deťmi a psami, starostlivosť, výživa a história plemena od chovateľa.',
      navLabel: 'Povaha plemena',
      crumb: 'Povaha ruskej modrej',
      h1: 'Ruská modrá mačka: povaha, vzhľad a starostlivosť',
      lead:
        'Smaragdové oči, striebristo modrá srsť a povaha, ktorá sa v mnohom podobá psej. Prečo si ruskú modrú zamilujete – a pre koho sa hodí.',
    },
    litters: {
      title: 'Vrhy mačiatok ruskej modrej A–H – mená, váhy a videá | VAMIRON, CZ',
      description:
        'Všetkých 8 vrhov ruskej modrej zo stanice VAMIRON, CZ (2017–2022): 28 mačiatok, ich mená, rodičia, tabuľky váh od narodenia a videá týždeň po týždni.',
      navLabel: 'Vrhy mačiatok',
      crumb: 'Vrhy mačiatok',
      h1: 'Naše vrhy mačiatok A–H',
      lead:
        'Od roku 2017 do roku 2022 sa u nás narodilo 28 ruských modrých mačiatok v 8 vrhoch. Pri každom vrhu nájdete príbeh pôrodu, mená mačiatok, rodičov, dennú tabuľku váh a videá týždeň po týždni.',
    },
    about: {
      title: 'O nás – VAMIRON, CZ, chovateľská stanica ruských modrých mačiek Praha',
      description:
        'VAMIRON, CZ – chovateľská stanica ruských modrých mačiek registrovaná vo FIFe, Praha 2016–2022. Príbeh Vanessy a Adele, 8 vrhov mačiatok a stovky videí na YouTube.',
      navLabel: 'O nás',
      crumb: 'O nás',
      h1: 'VAMIRON, CZ – príbeh Vanessy a Adele',
      lead:
        'Chovateľská stanica ruských modrých mačiek registrovaná vo FIFe. Od roku 2016 do roku 2022 sme odchovali 8 vrhov – a každé mačiatko sme natáčali týždeň po týždni.',
    },
    blog: {
      title: 'Články o ruskej modrej mačke – povaha, starostlivosť, kúpa mačiatka | VAMIRON, CZ',
      description:
        'Články zo stanice VAMIRON, CZ: ako kúpiť mačiatko ruskej modrej s PP, socializácia mačiatok, povaha a história plemena, Vanessa a Adele a rozhovor pre iDNES.cz.',
      navLabel: 'Články',
      crumb: 'Články',
      h1: 'Články o ruskej modrej mačke',
      lead: 'Rady pre kúpu mačiatka, starostlivosť a socializácia, povaha a história plemena aj príbehy našich mačiek.',
    },
    notFound: {
      title: 'Stránka sa nenašla | VAMIRON, CZ',
      description: 'Táto stránka neexistuje.',
      h1: 'Táto stránka sa zatúlala',
      lead: 'Ako mačiatko, ktoré objavuje svet. Skúste sa vrátiť na úvod alebo rovno k odporúčanej stanici.',
      cta: 'Späť na úvod',
    },
  },

  ui: {
    skip: 'Preskočiť na obsah',
    menu: 'Menu',
    mainNav: 'Hlavná navigácia',
    verified: 'Overené',
    close: 'Zavrieť',
    language: 'Jazyk',
    upcoming: 'pripravujeme',
    breadcrumbs: 'Omrvinková navigácia',
    externalNote: '(otvorí sa v novom okne)',
    playVideo: 'Prehrať video',
    prev: 'Predchádzajúca fotografia',
    next: 'Ďalšia fotografia',
    openPhoto: 'Zväčšiť fotografiu',
    headerCta: 'Overená a odporúčaná stanica',
    emailLabel: 'Napísať e-mail',
    emailNoJs: 'info [zavináč] ruskamodra [bodka] cz',
    readMore: 'Čítať ďalej',
    backToTop: 'Hore',
    coopNav: 'Spolupráca',
    allLitters: 'Prehľad všetkých vrhov',
    download: 'Stiahnuť',
  },

  ctaBar: {
    text: 'Hľadáte mačiatko ruskej modrej?',
    button: 'Odporúčaná stanica',
  },

  hero: {
    eyebrow: 'Ruské modré mačiatka s PP · Praha',
    h1: 'Ruské modré mačiatka <span class="grad">zdravé, maznavé a s preukazom pôvodu</span>',
    lead:
      'Smaragdové očká, zamatový strieborný kožúšok a povaha na pomaznanie. Ukážeme vám, ako mačiatka rastú týždeň po týždni – a odporučíme overenú stanicu, kde si to svoje zarezervujete.',
    ctaPrimary: 'Kde kúpiť mačiatko',
    ctaSecondary: 'Mačiatka týždeň po týždni',
    videoTitle: 'Ako rastú ruské modré mačiatka',
    videoSub: '14 týždňov za 5 minút',
    quickTitle: 'Rýchly kontakt na odporúčanú stanicu:',
    imageAlt: 'Štyri mačiatka ruskej modrej mačky so zelenými očami vedľa seba',
    trust: [
      { value: '22 300+', label: 'sledovateľov na Instagrame', brand: 'instagram' },
      { value: '284 000+', label: 'zhliadnutí na YouTube', brand: 'youtube' },
      { value: '3 100+', label: 'sledovateľov na Facebooku', brand: 'facebook' },
    ],
    badgeViews: 'zhliadnutí',
    badgeLabel: 'najobľúbenejšie video mačiatok',
  },

  promo: {
    eyebrow: 'Najobľúbenejšie video',
    h2: 'Ako rastú ruské modré mačiatka: 14 týždňov za 5 minút',
    lead: 'Video, ktoré videlo viac ako 114 000 ľudí. Od prvých neistých krôčikov až po deň, keď mačiatka odchádzajú do nového domova.',
    views: (n) => `${n} zhliadnutí`,
    cta: 'Chcem také mačiatko',
    ctaYt: 'Odoberať kanál',
  },

  litters: {
    eyebrow: 'Mačiatka týždeň po týždni',
    h2: '8 vrhov mačiatok, natočených týždeň po týždni',
    lead: 'Každý vrh sme natáčali od narodenia až po odchod do nového domova. Vyberte si vrh a sledujte, ako mačiatka rastú, hrajú sa a objavujú svet.',
    litter: 'Vrh',
    mother: 'mamička',
    kittens: count,
    watch: 'Sledovať vrh na YouTube',
    open: 'Prehrať playlist',
    catsPlaylist: 'Videá Vanessy a Adele',
    more: 'Všetky videá na YouTube',
  },

  why: {
    eyebrow: 'Prečo cez nás',
    h2: 'Odporúčanú stanicu sme preverili podľa 4 pravidiel',
    items: [
      { icon: 'pedigree', title: 'Preukaz pôvodu FIFe', text: 'Mačiatko s PP má známych predkov a rodičov s overeným zdravím. Bez PP kupujete neistotu.' },
      { icon: 'health', title: 'Testy rodičov od veterinára', text: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis – potvrdené pečiatkou a podpisom.' },
      { icon: 'social', title: 'Socializácia v rodine', text: 'Mačiatka vyrastajú doma, nie v klietke. Sú zvyknuté na deti, vysávač aj cestovanie autom.' },
      { icon: 'vet', title: 'Kompletná veterinárna starostlivosť', text: 'Čip, EÚ pas, 2× očkovanie, opakované odčervenie. Odovzdanie najskôr v 12. – 13. týždni.' },
    ],
  },

  catteries: {
    map: {
      h: 'Kde stanicu nájdete',
      aria: 'Mapa Českej republiky s odporúčanou chovateľskou stanicou. Kliknutím na stanicu otvoríte jej web.',
      caption: 'Stanica TASHIDELE, CZ je v obci Chleny v Královohradeckom kraji. Veľké mestá sú len na orientáciu.',
      hint: 'Kliknite na mačičku na mape a dostanete sa rovno na web stanice.',
      cities: { praha: 'Praha', brno: 'Brno', ostrava: 'Ostrava', plzen: 'Plzeň', liberec: 'Liberec', pardubice: 'Pardubice', kv: 'Karlove Vary', cb: 'České Budějovice' },
    },
    eyebrow: 'Odporúčame',
    h2: 'Overená a odporúčaná chovateľská stanica',
    lead: 'Stanica, ktorej by sme zverili vlastné mačiatko. Napíšte jej priamo – odpovie vám chovateľka, nie sprostredkovateľ.',
    region: 'Česká republika',
    cta: { web: 'Kontaktovať stanicu', facebook: 'Napísať na Facebooku', instagram: 'Napísať na Instagrame' },
    badges: {
      pedigree: 'PP / rodokmeň FIFe',
      health: 'Zdravotné testy rodičov',
      social: 'Socializácia v rodine',
      vet: 'Očkovanie, čip, EÚ pas',
    },
    items: {
      tashidele: {
        tagline: 'Registrovaná chovateľská stanica ruských modrých mačiek',
        text: 'Mačiatko vám rada ukáže osobne a prevedie vás všetkým, čo k rezervácii potrebujete. Aj keď práve nie sú voľné mačiatka, môžete si rezervovať z ďalšieho vrhu.',
      },
    },
    note: '',
    allLink: 'Všetky informácie o stanici',
  },

  recBar: {
    title: 'Chcete také mačiatko domov?',
    text: 'Ozvite sa priamo našej odporúčanej stanici. Mačiatka vám rada ukáže a so všetkým poradí.',
  },

  breedTeaser: {
    eyebrow: 'Povaha v skratke',
    h2: 'Prečo si ruskú modrú zamilujete',
    lead: 'Verná ako pes, tichá ako tieň a hravá aj v dospelosti. Hodí sa do bytu aj k deťom.',
    traits: [
      { label: 'Prítulnosť k rodine', value: 5 },
      { label: 'Hravosť', value: 4 },
      { label: 'Vhodnosť k deťom', value: 4 },
      { label: 'Spolužitie so psom', value: 4 },
      { label: 'Náročnosť starostlivosti o srsť', value: 1 },
      { label: 'Hlučnosť', value: 1 },
    ],
    scale: 'z 5',
    cta: 'Celý profil plemena',
  },

  gallery: {
    eyebrow: 'Galéria',
    h2: 'Mačiatka, ktoré si zamilujete',
    lead: 'Malé strieborné guľôčky so zelenými očami – a ich mamičky Vanessa a Adele. Kliknutím zväčšíte, šípkami listujete.',
  },

  youtube: {
    eyebrow: 'YouTube',
    h2: 'Najsledovanejšie videá z nášho kanála',
    lead: 'Šesť videí, ktoré ľudia na YouTube sledujú najviac. Uvidíte, ako má vyzerať zdravé a dobre socializované mačiatko aj dospelá ruská modrá mačka.',
    viewsBanner: (n) => `${n} zhliadnutí našich videí`,
    views: (n) => `${n} zhliadnutí`,
    stats: [
      { value: '284 000+', label: 'zhliadnutí' },
      { value: '799+', label: 'odberateľov' },
      { value: '8', label: 'vrhov A–H' },
    ],
    cta: 'Odoberať kanál na YouTube',
    privacy: 'Video sa načíta z youtube-nocookie.com až po kliknutí.',
  },

  instagram: {
    eyebrow: 'Instagram',
    h2: 'Sledujte Vanessu a Adele na Instagrame',
    lead: 'Na @vanesska_cat nás sleduje viac ako 22 300 ľudí. Každodenné fotky, reels a mačacie momenty.',
    stats: [
      { value: '22 300+', label: 'sledovateľov' },
      { value: '1 565+', label: 'príspevkov' },
    ],
    cta: 'Sledovať na Instagrame',
    fallbackAlt: 'Fotka ruskej modrej mačky – otvoriť profil @vanesska_cat na Instagrame',
  },

  facebook: {
    eyebrow: 'Facebook',
    h2: 'Sledujte nás aj na Facebooku',
    lead: 'Novinky zo stanice a fotky Vanessy a Adele nájdete aj na stránke Russian Blue Cattery Vamiron, CZ.',
    stats: [{ value: '3 100+', label: 'sledovateľov' }],
    cta: 'Sledovať na Facebooku',
    photoAlt: 'Mladá ruská modrá mačka zo stanice VAMIRON, CZ',
  },

  consent: {
    title: 'Cookies',
    text: 'Radi by sme pomocou Google Analytics anonymne merali návštevnosť, aby sme vedeli, čo vás na webe zaujíma. Analytické cookies uložíme len s vaším súhlasom. Súhlas môžete kedykoľvek zmeniť v päte webu.',
    accept: 'Povoliť analytiku',
    reject: 'Odmietnuť',
  },

  blogPage: {
    read: 'Čítať článok',
    all: 'Všetky články',
    back: 'Späť na všetky články',
    published: 'Publikované',
    guideTag: 'Sprievodca',
    breedTag: 'Plemeno',
    related: 'Ďalšie články',
    profileTitle: 'Profil',
    littersTitle: 'Vrhy',
    littersLead: (name) => `Všetky vrhy, ktoré ${name} priviedla na svet. Každý má vlastnú stránku s videami a tabuľkou váh.`,
    wp: {
      pc: { title: 'Tapety pre počítač', meta: (n) => `${n} tapiet · 1920 × 1080 px (Full HD, 16 : 9)` },
      mobil: { title: 'Tapety pre mobil', meta: (n) => `${n} tapiet · 1080 × 1920 px (na výšku)` },
      download: 'Stiahnuť',
      downloadAll: 'Stiahnuť všetko',
      part: (i, n, from, to) => (n > 1 ? `časť ${i}/${n}, tapety ${from}–${to}` : 'všetky tapety'),
      preview: 'Zobraziť náhľad',
      alt: (kind, n) => `Tapeta ruská modrá mačka VAMIRON, CZ pre ${kind === 'pc' ? 'počítač' : 'mobil'} č. ${n}`,
    },
  },

  pedigree: {
    more: 'Rodokmeň', morePhotos: 'Fotky a rodokmeň',
    title: 'Rodokmeň',
    lead: 'Desať generácií predkov. Kliknutím na mačku sa posuniete k jej predkom.',
    titleFn: (name, L, photos) => `${name}, CZ – ruská modrá mačka, ${photos ? 'fotky a ' : ''}rodokmeň, vrh ${L} | VAMIRON, CZ`,
    descFn: (name, sire, dam, photos) => `${name}, CZ, ruská modrá mačka: ${photos ? 'fotogaléria a ' : ''}interaktívny rodokmeň na 10 generácií. Otec ${sire}, matka ${dam}.`,
    sexLabel: 'Pohlavie', sex: { m: 'Kocúr', f: 'Mačka' },
    lastWeightLabel: (weeks) => `Váha v ${weeks}. týždni`,
    photosTitle: 'Fotky',
    photosLead: 'Kliknutím si fotku zväčšíte a môžete si ju uložiť.',
    photosAlt: (name, n) => `${name} Vamiron, CZ – ruská modrá mačka, foto ${n}`,
    siblings: 'Ďalšie mačiatka z vrhu',
    titles: 'Skratky titulov: CH šampión, IC medzinárodný šampión, GIC grand medzinárodný šampión, EC európsky šampión, SC supreme šampión, GC grand šampión, NW národný víťaz, RW regionálny víťaz, DM Distinguished Merit (ocenenie za odchov).',
    source: 'Zdroj: PawPeds',
  },
  litterPage: {
    titleFn: (L, year, names) => `Vrh ${L} (${year}) – ruské modré mačiatka ${names} | VAMIRON, CZ`,
    descFn: (L, date, n, mother, father, names) =>
      `Vrh ${L} ruskej modrej mačky zo stanice VAMIRON, CZ, narodený ${date}: ${n} (${names}). Matka ${mother}, otec ${father}. Tabuľka váh a videá týždeň po týždni.`,
    h1Fn: (L) => `Vrh ${L}`,
    leadFn: (date, n, mother) => `Vrh sa narodil ${date}: ${n}, mamička ${mother}. Celý príbeh od pôrodu až po odchod do nového domova.`,
    crumbFn: (L) => `Vrh ${L}`,
    kittensNum: count,
    storyTitle: 'Príbeh vrhu',
    born: 'Narodené',
    birthWeight: 'pôrodná váha',
    lastWeight: (g, weeks) => `${g} g v ${weeks}. týždni`,
    familyTitle: 'Rodičia a mačiatka',
    parentsTitle: 'Rodičia',
    kittensTitle: 'Mačiatka',
    mother: 'Matka',
    father: 'Otec',
    motherLink: 'Viac o našej mačke',
    mainVideoTitle: 'Celý vrh v jednom videu',
    bonusVideoTitle: (L) => `Mačiatka vrhu ${L}`,
    factVideos: 'Videá',
    parentBorn: (d, sex) => `${sex === 'f' ? 'narodená' : 'narodený'} ${d}`,
    factBorn: 'Narodenie',
    sexes: (m, f) => [m && `${m} ${m === 1 ? 'chlapec' : m < 5 ? 'chlapci' : 'chlapcov'}`, f && `${f} ${f === 1 ? 'dievča' : f < 5 ? 'dievčatá' : 'dievčat'}`].filter(Boolean).join(', '),
    weightsTitle: 'Ako mačiatka priberali',
    weightsLead: 'Mačiatka sme vážili každý deň, neskôr raz za pár dní. Graf ukazuje váhu v gramoch podľa veku mačiatka.',
    chartHint: 'Každé mačiatko má vlastný riadok a všetky riadky majú rovnakú mierku. Prejdite myšou alebo sa dotknite grafu a uvidíte váhu všetkých mačiatok v daný deň.',
    gainTitle: 'Váhové prírastky',
    gain: (g, w) => `+${g} g za ${w} ${w === 1 ? 'týždeň' : w < 5 ? 'týždne' : 'týždňov'}`,
    chartHintOne: 'Váha v gramoch od narodenia. Prejdite myšou alebo sa dotknite grafu a uvidíte váhu v daný deň.',
    chartLabelOne: (name) => `Graf váhy mačiatka ${name}`,
    chartNow: (w, d) => `${w} g · ${d}. deň`,
    chartLabel: (L) => `Graf prírastkov váhy mačiatok vrhu ${L}`,
    axisDays: 'dni od narodenia',
    tableToggle: (n) => `Celá tabuľka váh (${n} meraní)`,
    tableDate: 'Dátum',
    videosTitle: 'Videá týždeň po týždni',
    videosLead: (n) => `${n} videí od narodenia až po odchod do nového domova.`,
    videosCount: (n) => `${n} videí`,
    playlist: 'Celý playlist na YouTube',
    careTitle: 'Ako sme mačiatka vychovávali',
    care: [
      'Mačiatka odchádzali po 13. týždni (do zahraničia, teda aj na Slovensko, o 3 – 4 týždne neskôr), 2× zaočkované, odčervené, socializované, naučené na mačacie WC aj škrabadlo a hlavne vymaznané.',
      'Vyrastali doma v bežnom ruchu domácnosti, s dôrazom na čistotu a hygienu. Klietky ani voliéry sme nikdy nemali.',
      'Kŕmili sme kvalitnými granulami vždy vo verzii grain free (bez obilnín), konzervami a kapsičkami s vysokým obsahom mäsa, 100 % mäsovými zmesami a sušeným mäsom ako maškrtou.',
      'Do nového domova dostalo každé mačiatko malú výbavičku: granule, konzervy a kapsičky, na ktoré bolo zvyknuté, a rady do začiatku. S novými majiteľmi sme zostávali v kontakte.',
    ],
    prev: 'Predchádzajúci vrh',
    next: 'Ďalší vrh',
    all: 'Všetky vrhy',
    open: 'Zobraziť vrh',
    soldNote: 'Všetky mačiatka z tohto vrhu už majú svoj domov. Hľadáte mačiatko ruskej modrej dnes? Odporúčame túto overenú stanicu:',
  },

  coop: {
    eyebrow: 'Spolupráca',
    h2: 'Predstavíme vašu značku našim sledovateľom',
    lead: 'Chov sme už ukončili, ale Vanessa a Adele zostávajú hviezdami Instagramu aj YouTube. Radi umiestnime vaše promo video alebo odkaz na web, napíšeme o vašom produkte článok s odporúčaním a prepojíme ho s YouTube, alebo natočíme krátky reel na Instagram.',
    statsTitle: 'Náš dosah',
    stats: [
      { value: '22 300+', label: 'sledovateľov na Instagrame', brand: 'instagram' },
      { value: '284 000+', label: 'zhliadnutí na YouTube', brand: 'youtube' },
      { value: '3 100+', label: 'sledovateľov na Facebooku', brand: 'facebook' },
    ],
    offerTitle: 'Čo ponúkame',
    offer: [
      'Umiestnenie vášho promo videa na našom webe',
      'Odkaz na váš e-shop alebo web',
      'Článok s odporúčaním na webe, prepojený s YouTube',
      'Krátky reel na Instagrame s vaším produktom',
    ],
    partnersTitle: 'Spolupracovali sme s',
    cta: 'Napíšte nám e-mail',
    note: 'Ozvite sa e-mailom. Odpovedáme zvyčajne do pár dní.',
    mailSubject: 'Spolupráca – ruskamodra.cz',
  },

  faq: {
    eyebrow: 'Časté otázky',
    h2: 'Čo potrebujete vedieť pred kúpou mačiatka ruskej modrej',
    items: [
      {
        q: 'Predávate ruské modré mačiatka priamo vy?',
        a: 'Nie. VAMIRON, CZ chovala v rokoch 2016 – 2022 a naše mačky Vanessa a Adele sú už kastrované. Záujemcov posielame k overenej chovateľskej stanici TASHIDELE, CZ, ktorá spĺňa rovnaké pravidlá, podľa akých sme chovali my.',
      },
      {
        q: 'Prečo kupovať mačiatko ruskej modrej s preukazom pôvodu (PP)?',
        a: 'Preukaz pôvodu FIFe zaručuje, že mačiatko je skutočne ruská modrá a že jeho rodičia sú evidovaní a testovaní. Mačiatko „bez PP“ býva lacnejšie len na prvý pohľad – liečba napríklad chlamýdiovej infekcie môže stáť viac ako 1 600 €.',
      },
      {
        q: 'Koľko stojí mačiatko ruskej modrej?',
        a: 'Cenu určuje každá chovateľská stanica sama podľa vrhu, rodičov a určenia mačiatka (do chovu / domáci miláčik). Aktuálne ceny vám povie priamo odporúčaná stanica. Podozrivo nízka cena je skôr varovný signál než výhoda.',
      },
      {
        q: 'Kedy si môžem mačiatko z Česka odviezť na Slovensko?',
        a: 'Najskôr vo veku 4 mesiacov. Mačiatko, ktoré opúšťa Českú republiku, musí mať okrem dvoch základných očkovaní aj očkovanie proti besnote, a to platí aj pre Slovensko. V rámci Česka mačiatka odchádzajú ideálne v 13. týždni.',
      },
      {
        q: 'Čo má mať mačiatko pri odovzdaní?',
        a: 'Mikročip, EÚ pas, dve očkovania (na Slovensko aj očkovanie proti besnote) a opakované odčervenie – všetko potvrdené veterinárom (pečiatka a podpis). K tomu preukaz pôvodu FIFe a kúpnu zmluvu.',
      },
      {
        q: 'Aké zdravotné testy by mali mať rodičia mačiatok?',
        a: 'Odporúčame vyžadovať testy FIV, FeLV, Chlamydophila, Mycoplasma a Streptococcus canis, ideálne aj Colorpoint genotyp C/C. Výsledky musí potvrdiť veterinár, nestačí dátumová pečiatka chovateľa.',
      },
      {
        q: 'Môžem mačiatko navštíviť pred rezerváciou?',
        a: 'Áno a mali by ste. Seriózny chovateľ umožní návštevu ideálne po prvom očkovaní (približne v 9. týždni). Nikdy nepreberajte mačiatko na parkovisku alebo na benzínke – ak chovateľ návštevu odmieta, hľadajte inde.',
      },
      {
        q: 'Hodí sa ruská modrá k deťom a k psovi?',
        a: 'Áno. Ruská modrá je priateľská, trpezlivá a so psami vychádza veľmi dobre. Nesedí jej len trvalo hlučná domácnosť – potrebuje pokojné miesto na odpočinok.',
      },
      {
        q: 'Je starostlivosť o ruskú modrú náročná?',
        a: 'Nie, patrí k najzdravším a takmer bezúdržbovým plemenám. Stačí občasné vyčesanie pri pĺznutí a kvalitná strava bez obilnín (grain free) s vysokým podielom mäsa.',
      },
    ],
  },

  aboutTeaser: {
    eyebrow: 'Kto za webom stojí',
    h2: 'VAMIRON, CZ – Vanessa & Adele',
    text: 'Chovateľská stanica ruských modrých mačiek registrovaná vo FIFe, člen SO chovateľov mačiek Praha 4. Od roku 2016 sme odchovali 8 vrhov a každé mačiatko natáčali týždeň po týždni. Dnes pomáhame záujemcom nájsť mačiatko u chovateľov, ktorým veríme.',
    cta: 'Náš príbeh',
    profile: 'Celý profil',
    vanessa: { name: 'Vanessa', meta: 'nar. 24. 9. 2015 · zakladateľka stanice', litters: 'Matka vrhov A, B a D' },
    adele: { name: 'Adele', meta: 'nar. 10. 2. 2017 · z prvého vrhu Vanessy', litters: 'Matka vrhov C, E, F, G a H' },
  },

  // první varovný signál na úvodu, u doporučených stanic i v průvodci koupí
  euPassport: {
    t: 'Mačiatko nemá európsky pas (EU pas).',
    d: 'Dôrazne ho odporúčame: chovateľa vyjde podobne ako bežný očkovací preukaz, uľahčí cestovanie mimo Českej republiky a je oveľa dôveryhodnejší, pretože stranu s číslom mikročipu v ňom veterinár povinne prelepuje priehľadnou ochrannou fóliou a nálepka vakcíny proti besnote je zabezpečená proti odlepeniu, takže tieto údaje nemožno nepozorovane prepísať.',
  },

  guideTeaser: {
    h2: 'Skôr než si mačiatko zarezervujete: 6 varovných signálov',
    items: [
      'Chovateľ neumožní osobnú návštevu mačiatka',
      'Odovzdanie na parkovisku, pri obchodnom centre alebo na benzínke',
      'Mačiatko s výtokom z očí, „ktorý sa vykvapká“',
      'Očkovanie bez pečiatky a podpisu veterinára',
      'Mačiatko mladšie ako 12 týždňov alebo očkované len raz',
    ],
    cta: 'Celý sprievodca kúpou mačiatka',
  },

  guide: {
    checklistTitle: 'Kontrolný zoznam: čo musí spĺňať mačiatko aj chovateľ',
    checklist: [
      { t: 'Preukaz pôvodu FIFe', d: 'Mačiatko s PP od registrovanej stanice. Rodokmeň si overíte v chovateľskom zväze.' },
      { t: 'Osobná návšteva', d: 'Mačiatko navštívte u chovateľa doma, ideálne po 1. očkovaní (okolo 9. týždňa). Všímajte si čistotu a pach v domácnosti.' },
      { t: 'Testy rodičov', d: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis, Colorpoint C/C – potvrdené veterinárom v EÚ pase alebo v samostatnom dokumente.' },
      { t: '2× očkovanie', d: 'Mačiatko musí byť očkované dvakrát. Neprijímajte sľub „raz zaočkujem ja a druhýkrát vy“.' },
      { t: 'Čip, EÚ pas, odčervenie', d: 'Všetky úkony potvrdené pečiatkou a podpisom veterinára.' },
      { t: 'Vek 12 – 13 týždňov', d: 'Nikdy nepreberajte mačiatko skôr a ani o to chovateľa nežiadajte. Na Slovensko až v 4 mesiacoch po očkovaní proti besnote.' },
      { t: 'Prehľadný web chovateľa', d: 'Seriózna stanica zverejňuje všetky svoje vrhy. Len krásne fotky na sociálnych sieťach nestačia.' },
      { t: 'Zoznámenie s rodičmi', d: 'Požiadajte o zoznámenie s matkou aj kocúrom, ak je v chove. Kocúr by mal žiť v dôstojných podmienkach.' },
    ],
    redFlagsTitle: 'Varovné signály – odtiaľto radšej odíďte',
    redFlags: [
      'Výtok z očí, „to sa vykvapká“. Liečba chlamýdií môže stáť viac ako 1 600 € a choroba môže byť aj smrteľná.',
      'Odovzdanie na parkovisku, na benzínke alebo „niekde pri lese“.',
      'Výhovorky, prečo mačiatko nemožno navštíviť, alebo ponuka „radšej vám ho dovezieme“.',
      'Testy len ako dátumová pečiatka bez podpisu veterinára.',
      'Tvrdenie „máme uzavretý chov, testy nepotrebujeme“.',
      'Zľava na mačiatko s preukazom pôvodu „kvôli drobnej chybe očí“.',
    ],
    svsTitle: 'Oficiálne odporúčania českej Štátnej veterinárnej správy',
    svsText: 'Česká Štátna veterinárna správa vydala prehľadné odporúčania pre nákup zvierat cez internet a inzerát (v češtine). Odporúčame prečítať si ich ešte pred rezerváciou.',
    svsLinks: [
      { label: 'Odporúčania pre nákup mačiek nielen cez internet (v češtine)', url: svsAdvice },
      { label: 'Deväť rád pre nákup mačky cez inzerát (v češtine)', url: svsNine },
    ],
    nutritionTitle: 'Výživa po príchode domov',
    nutritionText: 'Ruská modrá býva citlivá na nevhodnú stravu. Osvedčila sa nám pestrá strava bez obilnín:',
    nutrition: [
      'granule GRAIN FREE s viac ako 50 % sušeného mäsa a prírodnou konzerváciou',
      'konzervy a kapsičky s vysokým obsahom mäsa',
      'kvalitné 100 % mäsové zmesi',
      'sušené mäso ako maškrta',
    ],
  },

  breed: {
    sections: [
      {
        h2: 'Povaha: vernosť „až za hrob“',
        p: [
          'Ruská modrá je mačka s osobitým charakterom – priateľská, dobrosrdečná a silne naviazaná na svojho človeka. Rada vás sleduje, sadá si na kolená, ale nikdy nie je dotieravá.',
          'V mnohom sa podobá psovi: naučí sa aportovať, chodí za vami z miestnosti do miestnosti a zdieľa všetko, čo robíte. K cudzím ľuďom býva spočiatku zdržanlivá.',
          'Je striedavo aktívna – hravá aj vo vyššom veku, ale nikdy nie divoko. Miluje pokoj a odpočinok, preto sa nehodí do domácnosti s neustálym hlukom.',
        ],
      },
      {
        h2: 'Deti, psy a ďalšie zvieratá',
        p: [
          'S deťmi vychádza výborne, ak rešpektujú jej odpočinok. So psami nemá problém – v rodine s veľkým psom dokonca často „preberá velenie“.',
          'Dobre socializované mačiatko, zvyknuté na zvuky domácnosti a návštevy, si na nový domov zvykne za niekoľko dní.',
        ],
      },
      {
        h2: 'Vzhľad a starostlivosť',
        p: [
          'Krátka, hustá dvojitá srsť striebristo modrej farby s typickým leskom, smaragdovo zelené oči a elegantné štíhle telo. Mačiatka sa rodia s jemnou kresbou (hlavne na chvostíku), ktorá v dospelosti mizne.',
          'Ruské modré patria k najzdravším plemenám bez výrazných genetických chýb. Starostlivosť je takmer nulová – pri pĺznutí pomôže občasné vyčesanie.',
        ],
      },
      {
        h2: 'Výnimočná matka',
        p: [
          'O svoje mačiatka sa stará s obrovským nasadením. Prvé dni po pôrode k sebe pustí len svojich najbližších ľudí – presne to môžete vidieť vo videách vrhov A–H na našom YouTube kanáli.',
        ],
      },
      {
        h2: 'História plemena',
        p: [
          'Za pravlasť ruských modrých sa považuje sever Ruska, Nórsko a Fínsko – odtiaľ aj starší názov „archangeľská mačka“. Podľa tradície ich Vikingovia brali na lode ako lovcov hlodavcov, a tak sa dostali až do Anglicka, Španielska či na Maltu.',
          'Ruské modré boli obľúbené na cárskom dvore – hovorí sa, že smeli spať v posteliach cárskych detí a odháňať zlých duchov. Okolo roku 1860 ich námorníci priviezli do Anglicka a v roku 1875 boli prvýkrát predstavené na výstave v Londýne.',
        ],
      },
    ],
    statsTitle: 'Narodené mačiatka ruskej modrej v Česku (plemenná kniha)',
    stats: breedStats,
    statsNote: 'Záujem o plemeno rastie – kvalitné mačiatka bývajú rezervované vopred.',
  },

  about: {
    sections: [
      {
        h2: 'Ako sa to začalo',
        p: [
          'Chovateľskú stanicu VAMIRON, CZ sme založili v roku 2016 s našou prvou chovnou mačičkou Vanessou. Druhou chovnou mačkou sa stala Adele z prvého vrhu. Stanica je registrovaná v medzinárodnej organizácii <strong>FIFe</strong> a sme členmi SO chovateľov mačiek Praha 4.',
          'Odchovávali sme výhradne mačiatka s preukazom pôvodu. Každé mačiatko bolo očkované vakcínou Purevax RCPCh, čipované, 4× odčervené a domov opúšťalo v 13. týždni.',
        ],
      },
      {
        h2: 'Socializácia, na ktorej záleží',
        p: [
          'Mačiatka sme odmalička pripravovali na reálny život: každý deň sme púšťali socializačné zvuky – detský krik, vysávač, búrku aj motor auta. Vďaka tomu sa mačiatko v novom domove nezľakne a pokojne zvládne aj cestu na chatu.',
          'Pravidelne nás navštevoval náš detský „fanklub“, takže mačiatka boli zvyknuté na kontakt s deťmi.',
        ],
      },
      {
        h2: 'Prečo dnes odporúčame inú stanicu',
        p: [
          'Vanessa aj Adele si poctivo odslúžili svoju chovateľskú kariéru a sú kastrované. Zostávajú samozrejme súčasťou našej rodiny – mačky nemeníme ako sezónne dekorácie.',
          'Záujemcov o mačiatko však neubúda. Preto sme vybrali stanicu TASHIDELE, CZ, ktorá chová podľa rovnako prísnych pravidiel, a posielame k nej každého, kto hľadá zdravé a dobre socializované mačiatko.',
        ],
      },
    ],
    cats: [
      {
        img: 'vanessa-ruska-modra',
        article: 'vanessa-ruska-modra-kocka',
        name: 'Vanessa ❤️',
        facts: ['Narodená 24. 9. 2015', 'Zakladateľka stanice', 'Matka vrhov A, B, D', 'FIFe rodokmeň, 10+ generácií', 'Váha 2,9 kg'],
        text: 'Maznavá a hravá, zbožňuje aportovanie myšky. Rada pozoruje ulicu z parapetu a večer spinká na perine. Vzorná a starostlivá mamička vrhov A, B a D.',
      },
      {
        img: 'adele-ruska-modra',
        article: 'adele-vamiron-ruska-modra-kocka',
        name: 'Adele ❤️',
        facts: ['Narodená 10. 2. 2017', 'Z prvého vrhu Vanessy', 'Matka vrhov C, E, F, G, H', 'Váha 3,3 kg'],
        text: 'Medzi súrodencami rebelka a organizátorka všetkých lotrovín. Temperamentná, ale veľmi milá a prítulná – nie je urážlivá ani zlostná.',
      },
    ],
    healthTitle: 'Zdravotné testy našich mačiek',
    health: healthTests,
    mediaTitle: 'Napísali o nás',
    mediaText: 'V januári 2018 nás oslovila redakcia iDNES.cz (sekcia Hobby) so žiadosťou o rozhovor o chove ruských modrých mačiek v Prahe.',
    mediaLink: 'Ruská modrá. Elegantná a takmer nepĺznuca zelenooká cárovná (v češtine)',
    mediaUrl: idnesUrl,
    profileLink: 'Celý profil',
    articlesTitle: 'Články',
    articlesText: 'Rady pre kúpu mačiatka, starostlivosť, socializácia, povaha a história plemena aj tapety na stiahnutie.',
    contactTitle: 'Kontakt',
    contactText: '',
  },

  footer: {
    about: 'Chovateľská stanica ruských modrých mačiek registrovaná vo FIFe, Praha. Chovateľ: Miroslav Čech.',
    catteriesTitle: 'Kde kúpiť mačiatko',
    linksTitle: 'Web',
    followTitle: 'Sledujte nás',
    coopLink: 'Spolupráca pre značky',
    privacy: 'Analytické cookies (Google Analytics) ukladáme len s vaším súhlasom. Videá YouTube sa načítajú až po kliknutí.',
    cookieSettings: 'Nastavenie cookies',
    rights: 'Všetky práva vyhradené.',
    eyesLabel: 'Mačička sleduje váš kurzor',
  },

  images: {
    'kotatka-ruska-modra-hero': 'Štyri mačiatka ruskej modrej mačky so zelenými očami',
    'kotatka-v-pelisku': 'Vrh mačiatok ruskej modrej mačky schúlených v pelechu',
    'vanessa-ruska-modra': 'Vanessa – ruská modrá mačka so zelenými očami, zakladateľka stanice VAMIRON, CZ',
    'adele-ruska-modra': 'Adele – ruská modrá mačka na ružovej deke',
    'ruska-modra-zelene-oci': 'Detail ruskej modrej mačky so smaragdovo zelenými očami',
    'spici-ruska-modra-s-kotetem': 'Ruská modrá mačka spí s mačiatkom',
    'kote-s-detmi-socializace': 'Mačiatko ruskej modrej sa hrá s dieťaťom – socializácia v rodine',
    'ruska-modra-vanoce': 'Ruská modrá mačka pod vianočným stromčekom',
    'ruska-modra-portret': 'Ruská modrá mačka s červenou šatkou',
    'kotatka-v-kosiku': 'Tri mačiatka ruskej modrej mačky v pelechu – vrh A',
    'kotatka-s-obojky': 'Dve mačiatka ruskej modrej s farebnými obojkami',
    'tri-kotatka-ruske-modre': 'Tri malé mačiatka ruskej modrej vedľa seba',
    'kotatka-na-dece': 'Mačiatka ruskej modrej na mäkkej deke',
    'kotatka-na-skrabadle': 'Zvedavé mačiatka ruskej modrej na škrabadle',
    'ruska-modra-na-cervenem': 'Detail tváre ruskej modrej mačky so zelenými očami',
  },

  schema: {
    orgDescription: 'Chovateľská stanica ruských modrých mačiek registrovaná vo FIFe (Praha, 2016 – 2022). Informačný portál a odporúčanie overenej chovateľskej stanice.',
    itemListName: 'Odporúčaná chovateľská stanica ruskej modrej mačky',
    breed: 'Ruská modrá mačka',
  },
};
