// =============================================================
//  ČEŠTINA (výchozí jazyk, kořen webu "/")
//  Nový jazyk = zkopírovat tento soubor jako <kód>.mjs, přeložit
//  (lokalizovat klíčová slova, ne doslovně překládat) a zapnout
//  jazyk v site.config.mjs.
//  Texty mohou obsahovat jednoduché HTML (<strong>, <a>) – jsou psané ručně.
// =============================================================
export default {
  brandLong: 'VAMIRON, CZ – ruská modrá kočka',
  lang: 'cs',
  dir: 'ltr',

  // ---------- SEO pro jednotlivé stránky ----------
  pages: {
    home: {
      title: 'Ruská modrá koťátka s PP – doporučená chovatelská stanice | VAMIRON, CZ',
      description:
        'Hledáte ruské modré kotě s PP? Doporučujeme prověřenou chovatelskou stanici TASHIDELE, CZ – zdravotní testy rodičů, rodinná socializace, kompletní veterinární péče. Rady chovatele a videa.',
      navLabel: 'Domů',
      crumb: 'Domů',
    },
    catteries: {
      title: 'Chovatelská stanice ruská modrá – ověřená a doporučená stanice | VAMIRON, CZ',
      description:
        'Prověřená chovatelská stanice ruské modré kočky s průkazem původu FIFe. Kde koupit zdravé ruské modré kotě bez rizika – TASHIDELE, CZ.',
      navLabel: 'Doporučená stanice',
      crumb: 'Doporučená chovatelská stanice',
      h1: 'Ověřená a doporučená chovatelská stanice ruské modré',
      lead:
        'Sami už nechováme – naše kočky Vanessa a Adele si užívají zasloužený důchod. Proto jsme vybrali stanici TASHIDELE, CZ, které bychom bez váhání svěřili vlastní kotě.',
    },
    guide: {
      title: 'Jak koupit ruské modré kotě – průvodce chovatele krok za krokem',
      description:
        'Na co si dát pozor při koupi ruské modré kočky: průkaz původu, zdravotní testy rodičů, očkování, EU pas, věk při předání a varovné signály podvodných inzerátů.',
      navLabel: 'Jak koupit kotě',
      crumb: 'Jak koupit kotě',
      h1: 'Jak koupit zdravé ruské modré kotě',
      lead:
        'Za 6 let chovu a 8 vrhů jsme viděli, co funguje – i na čem se nejčastěji spálí noví majitelé. Tady je náš praktický kontrolní seznam.',
    },
    breed: {
      title: 'Ruská modrá kočka – povaha, vzhled, péče a historie plemene',
      description:
        'Jaká je ruská modrá kočka? Věrná, tichá, inteligentní a téměř bezúdržbová. Povaha, soužití s dětmi a psy, péče, výživa a historie plemene od chovatele.',
      navLabel: 'Povaha plemene',
      crumb: 'Povaha ruské modré',
      h1: 'Ruská modrá kočka: povaha, vzhled a péče',
      lead:
        'Smaragdové oči, stříbřitě modrá srst a povaha, která se v mnohém podobá psí. Proč si ruskou modrou zamilujete – a pro koho se hodí.',
    },
    litters: {
      title: 'Vrhy koťátek ruské modré A–H – jména, váhy a videa | VAMIRON, CZ',
      description:
        'Všech 8 vrhů ruské modré ze stanice VAMIRON, CZ (2017–2022): 28 koťátek, jejich jména, rodiče, tabulky vah od narození a videa týden po týdnu.',
      navLabel: 'Vrhy koťátek',
      crumb: 'Vrhy koťátek',
      h1: 'Naše vrhy koťátek A–H',
      lead:
        'Od roku 2017 do roku 2022 se u nás narodilo 28 ruských modrých koťátek v 8 vrzích. U každého vrhu najdete příběh porodu, jména koťátek, rodiče, denní tabulku vah a videa týden po týdnu.',
    },
    about: {
      title: 'O nás – VAMIRON, CZ, chovatelská stanice ruských modrých koček Praha',
      description:
        'VAMIRON, CZ – chovatelská stanice ruských modrých koček registrovaná u FIFe, Praha 2016–2022. Příběh Vanessy a Adele, 8 vrhů koťat a stovky videí na YouTube.',
      navLabel: 'O nás',
      crumb: 'O nás',
      h1: 'VAMIRON, CZ – příběh Vanessy a Adele',
      lead:
        'Chovatelská stanice ruských modrých koček registrovaná u FIFe. Od roku 2016 do roku 2022 jsme odchovali 8 vrhů – a každé kotě jsme natočili týden po týdnu.',
    },
    blog: {
      title: 'Články o ruské modré kočce – povaha, péče, koupě kotěte | VAMIRON, CZ',
      description:
        'Články ze stanice VAMIRON, CZ: jak koupit ruské modré kotě s PP, socializace koťat, povaha a historie plemene, Vanessa a Adele a rozhovor pro iDNES.cz.',
      navLabel: 'Články',
      crumb: 'Články',
      h1: 'Články o ruské modré kočce',
      lead: 'Rady pro koupi kotěte, péče a socializace, povaha a historie plemene i příběhy našich koček.',
    },
    notFound: {
      title: 'Stránka nenalezena | VAMIRON, CZ',
      description: 'Tato stránka neexistuje.',
      h1: 'Tahle stránka se zatoulala',
      lead: 'Jako kotě, které objevuje svět. Zkuste se vrátit na úvod nebo rovnou k doporučené stanici.',
      cta: 'Zpět na úvod',
    },
  },

  // ---------- obecné UI ----------
  ui: {
    skip: 'Přeskočit na obsah',
    menu: 'Menu',
    mainNav: 'Hlavní navigace',
    verified: 'Ověřeno',
    close: 'Zavřít',
    language: 'Jazyk',
    upcoming: 'připravujeme',
    breadcrumbs: 'Drobečková navigace',
    externalNote: '(otevře se v novém okně)',
    playVideo: 'Přehrát video',
    prev: 'Předchozí fotografie',
    next: 'Další fotografie',
    openPhoto: 'Zvětšit fotografii',
    headerCta: 'Ověřená a doporučená stanice',
    emailLabel: 'Napsat e-mail',
    emailNoJs: 'info [zavináč] ruskamodra [tečka] cz',
    readMore: 'Číst dál',
    backToTop: 'Nahoru',
    coopNav: 'Spolupráce',
    allLitters: 'Přehled všech vrhů',
    download: 'Stáhnout',
  },

  // ---------- hlavní CTA lišta (sticky) ----------
  ctaBar: {
    text: 'Hledáte ruské modré koťátko?',
    button: 'Doporučená stanice',
  },

  // ---------- HOME ----------
  hero: {
    eyebrow: 'Ruská modrá kočka · rady a doporučení',
    h1: 'Ruská modrá koťátka <span class="grad">zdravá, mazlivá a s průkazem původu</span>',
    lead:
      'Sami už nechováme. Koťátka s průkazem původu prodává námi doporučená stanice TASHIDELE, CZ. U nás uvidíte, jak malá smaragdová očka a stříbrné kožíšky rostou týden po týdnu.',
    ctaPrimary: 'Kde koupit koťátko',
    ctaSecondary: 'Koťátka týden po týdnu',
    videoTitle: 'Jak rostou ruská modrá koťátka',
    videoSub: '14 týdnů v 5 minutách',
    quickTitle: 'Rychlý kontakt na doporučenou stanici:',
    imageAlt: 'Čtyři koťátka ruské modré kočky se zelenýma očima vedle sebe',
    trust: [
      { value: '22 100+', label: 'sledujících na Instagramu', brand: 'instagram' },
      { value: '284 000+', label: 'zhlédnutí na YouTube', brand: 'youtube' },
      { value: '3 100+', label: 'sledujících na Facebooku', brand: 'facebook' },
    ],
    badgeViews: 'zhlédnutí',
    badgeLabel: 'nejoblíbenější video koťátek',
  },

  // ---------- PROMO VIDEO (nejsledovanější video kanálu) ----------
  promo: {
    eyebrow: 'Nejoblíbenější video',
    h2: 'Jak rostou ruská modrá koťátka: 14 týdnů za 5 minut',
    lead: 'Video, které vidělo přes 114 000 lidí. Od prvních vratkých krůčků až po den, kdy koťátka odcházejí do nového domova.',
    views: (n) => `${n} zhlédnutí`,
    cta: 'Chci takové koťátko',
    ctaYt: 'Odebírat kanál',
  },

  // ---------- VRHY A–H (playlisty) ----------
  litters: {
    eyebrow: 'Koťátka týden po týdnu',
    h2: '8 vrhů koťátek, natočených týden po týdnu',
    lead: 'Každý vrh jsme natáčeli od narození až po odchod do nového domova. Vyberte si vrh a sledujte, jak koťátka rostou, hrají si a objevují svět.',
    litter: 'Vrh',
    mother: 'maminka',
    kittens: (n) => (n === 1 ? '1 koťátko' : n >= 2 && n <= 4 ? `${n} koťátka` : `${n} koťátek`),
    watch: 'Sledovat vrh na YouTube',
    open: 'Přehrát playlist',
    catsPlaylist: 'Videa Vanessy a Adele',
    more: 'Všechna videa na YouTube',
  },

  why: {
    eyebrow: 'Proč přes nás',
    h2: 'Doporučenou stanici jsme prověřili podle 4 pravidel',
    items: [
      { icon: 'pedigree', title: 'Průkaz původu FIFe', text: 'Kotě s PP má známé předky a rodiče s ověřeným zdravím. Bez PP kupujete nejistotu.' },
      { icon: 'health', title: 'Testy rodičů od veterináře', text: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis – potvrzené razítkem a podpisem.' },
      { icon: 'social', title: 'Socializace v rodině', text: 'Koťata vyrůstají doma, ne v kleci. Jsou zvyklá na děti, vysavač i cestování autem.' },
      { icon: 'vet', title: 'Kompletní veterinární péče', text: 'Čip, EU pas, 2× očkování, opakované odčervení. Předání nejdříve ve 12–13 týdnech.' },
    ],
  },

  catteries: {
    map: {
      h: 'Kde stanici najdete',
      aria: 'Mapa České republiky s doporučenou chovatelskou stanicí. Kliknutím na stanici otevřete její web.',
      caption: 'Stanice TASHIDELE, CZ je ve Chlenech v Královéhradeckém kraji. Velká města jsou jen pro orientaci.',
      hint: 'Klikněte na kočičku na mapě a dostanete se rovnou na web stanice.',
      cities: { praha: 'Praha', brno: 'Brno', ostrava: 'Ostrava', plzen: 'Plzeň', liberec: 'Liberec', pardubice: 'Pardubice', kv: 'Karlovy Vary', cb: 'České Budějovice' },
    },
    eyebrow: 'Doporučujeme',
    h2: 'Ověřená a doporučená chovatelská stanice',
    lead: 'Stanice, které bychom svěřili vlastní kotě. Napište jí přímo – odpoví vám chovatelka, ne prostředník.',
    region: 'Česká republika',
    cta: { web: 'Kontaktovat stanici', facebook: 'Napsat na Facebooku', instagram: 'Napsat na Instagramu' },
    badges: {
      pedigree: 'PP / rodokmen FIFe',
      health: 'Zdravotní testy rodičů',
      social: 'Rodinná socializace',
      vet: 'Očkování, čip, EU pas',
    },
    items: {
      tashidele: {
        tagline: 'Registrovaná chovatelská stanice ruských modrých koček',
        text: 'Kotě vám ráda ukáže osobně a provede vás vším, co k rezervaci potřebujete. I když zrovna nejsou koťátka k dispozici, můžete si rezervovat z dalšího vrhu.',
      },
    },
    note: '',
    allLink: 'Všechny informace o stanici',
  },

  // kontextová doporučovací lišta (u galerie, videí, v patičce)
  recBar: {
    title: 'Chcete takové koťátko domů?',
    text: 'Ozvěte se přímo naší doporučené stanici. Koťátka vám ráda ukáže a se vším poradí.',
  },

  breedTeaser: {
    eyebrow: 'Povaha v kostce',
    h2: 'Proč si ruskou modrou zamilujete',
    lead: 'Věrná jako pes, tichá jako stín a hravá i v dospělosti. Hodí se do bytu i k dětem.',
    traits: [
      { label: 'Přítulnost k rodině', value: 5 },
      { label: 'Hravost', value: 4 },
      { label: 'Vhodnost k dětem', value: 4 },
      { label: 'Soužití se psem', value: 4 },
      { label: 'Nároky na péči o srst', value: 1 },
      { label: 'Hlasitost', value: 1 },
    ],
    scale: 'z 5',
    cta: 'Celý profil plemene',
  },

  gallery: {
    eyebrow: 'Galerie',
    h2: 'Koťátka, která si zamilujete',
    lead: 'Malé stříbrné kuličky se zelenýma očima – a jejich maminky Vanessa a Adele. Kliknutím zvětšíte, šipkami listujete.',
  },

  youtube: {
    eyebrow: 'YouTube',
    h2: 'Nejsledovanější videa z našeho kanálu',
    lead: 'Šest videí, která lidé na YouTube sledují nejvíc. Uvidíte, jak má vypadat zdravé a dobře socializované koťátko i dospělá ruská modrá kočka.',
    viewsBanner: (n) => `${n} zhlédnutí našich videí`,
    views: (n) => `${n} zhlédnutí`,
    stats: [
      { value: '284 000+', label: 'zhlédnutí' },
      { value: '800+', label: 'odběratelů' },
      { value: '8', label: 'vrhů A–H' },
    ],
    cta: 'Odebírat kanál na YouTube',
    privacy: 'Video se načte z youtube-nocookie.com až po kliknutí.',
  },

  instagram: {
    eyebrow: 'Instagram',
    h2: 'Sledujte Vanessu a Adele na Instagramu',
    lead: 'Na @vanesska_cat nás sleduje přes 22 100 lidí. Každodenní fotky, reels a kočičí momenty.',
    stats: [
      { value: '22 100+', label: 'sledujících' },
      { value: '1 565+', label: 'příspěvků' },
    ],
    cta: 'Sledovat na Instagramu',
    fallbackAlt: 'Fotka ruské modré kočky – otevřít profil @vanesska_cat na Instagramu',
  },

  facebook: {
    eyebrow: 'Facebook',
    h2: 'Sledujte nás i na Facebooku',
    lead: 'Novinky ze stanice a fotky Vanessy a Adele najdete i na stránce Russian Blue Cattery Vamiron, CZ.',
    stats: [{ value: '3 100+', label: 'sledujících' }],
    cta: 'Sledovat na Facebooku',
    photoAlt: 'Mladá ruská modrá kočka ze stanice VAMIRON, CZ',
  },

  consent: {
    title: 'Cookies',
    text: 'Rádi bychom pomocí Google Analytics anonymně měřili návštěvnost, abychom věděli, co vás na webu zajímá. Analytické cookies uložíme jen s vaším souhlasem. Souhlas můžete kdykoli změnit v patičce webu.',
    accept: 'Povolit analytiku',
    reject: 'Odmítnout',
  },

  // ---------- STRÁNKY VRHŮ ----------
  blogPage: {
    read: 'Číst článek',
    all: 'Všechny články',
    back: 'Zpět na všechny články',
    published: 'Publikováno',
    guideTag: 'Průvodce',
    breedTag: 'Plemeno',
    related: 'Další články',
    profileTitle: 'Profil',
    littersTitle: 'Vrhy',
    littersLead: (name) => `Všechny vrhy, které ${name} přivedla na svět. Každý má vlastní stránku s videi a tabulkou vah.`,
    wp: {
      pc: { title: 'Tapety pro počítač', meta: (n) => `${n} tapet · 1920 × 1080 px (Full HD, 16 : 9)` },
      mobil: { title: 'Tapety pro mobil', meta: (n) => `${n} tapet · 1080 × 1920 px (na výšku)` },
      download: 'Stáhnout',
      downloadAll: 'Stáhnout vše',
      part: (i, n, from, to) => (n > 1 ? `část ${i}/${n}, tapety ${from}–${to}` : 'všechny tapety'),
      preview: 'Zobrazit náhled',
      alt: (kind, n) => `Tapeta ruská modrá kočka VAMIRON, CZ pro ${kind === 'pc' ? 'počítač' : 'mobil'} č. ${n}`,
    },
  },

  pedigree: {
    more: 'Rodokmen', morePhotos: 'Fotky a rodokmen',
    title: 'Rodokmen',
    lead: 'Deset generací předků. Kliknutím na kočku se posunete k jejím předkům.',
    titleFn: (name, L, photos) => `${name}, CZ – ruská modrá kočka, ${photos ? 'fotky a ' : ''}rodokmen, vrh ${L} | VAMIRON, CZ`,
    descFn: (name, sire, dam, photos) => `${name}, CZ, ruská modrá kočka: ${photos ? 'fotogalerie a ' : ''}interaktivní rodokmen na 10 generací. Otec ${sire}, matka ${dam}.`,
    sexLabel: 'Pohlaví', sex: { m: 'Kocour', f: 'Kočka' },
    lastWeightLabel: (weeks) => `Váha ${[12, 13, 14].includes(weeks) ? 've' : 'v'} ${weeks} týdnech`,
    photosTitle: 'Fotky',
    photosLead: 'Kliknutím si fotku zvětšíte a můžete si ji uložit.',
    photosAlt: (name, n) => `${name} Vamiron, CZ – ruská modrá kočka, foto ${n}`,
    siblings: 'Další koťátka z vrhu',
    titles: 'Zkratky titulů: CH šampion, IC mezinárodní šampion, GIC grand mezinárodní šampion, EC evropský šampion, SC supreme šampion, GC grand šampion, NW národní vítěz, RW regionální vítěz, DM Distinguished Merit (ocenění za odchov).',
    source: 'Zdroj: PawPeds',
  },
  litterPage: {
    titleFn: (L, year, names) => `Vrh ${L} (${year}) – ruská modrá koťátka ${names} | VAMIRON, CZ`,
    descFn: (L, date, n, mother, father, names) =>
      `Vrh ${L} ruské modré kočky ze stanice VAMIRON, CZ, narozený ${date}: ${n} (${names}). Matka ${mother}, otec ${father}. Tabulka vah a videa týden po týdnu.`,
    h1Fn: (L) => `Vrh ${L}`,
    leadFn: (date, n, mother) => `Vrh se narodil ${date}: ${n}, maminka ${mother}. Celý příběh od porodu až po odchod do nového domova.`,
    crumbFn: (L) => `Vrh ${L}`,
    kittensNum: (n) => (n === 1 ? '1 koťátko' : n >= 2 && n <= 4 ? `${n} koťátka` : `${n} koťátek`),
    storyTitle: 'Příběh vrhu',
    kittensTitle: 'Jména koťátek',
    born: 'Narozen(a)',
    birthWeight: 'porodní váha',
    lastWeight: (g, weeks) => `${g} g ${[12, 13, 14].includes(weeks) ? 've' : 'v'} ${weeks} týdnech`,
    parentsTitle: 'Rodiče',
    familyTitle: 'Rodiče a koťátka',
    parentsTitle: 'Rodiče',
    kittensTitle: 'Koťátka',
    mother: 'Matka',
    father: 'Otec',
    motherLink: 'Více o naší kočce',
    mainVideoTitle: 'Celý vrh v jednom videu',
    bonusVideoTitle: (L) => `Koťátka vrhu ${L}`,
    factVideos: 'Videa',
    parentBorn: (d, sex) => `${sex === 'f' ? 'narozena' : 'narozen'} ${d}`,
    factBorn: 'Narození',
    sexes: (m, f) => [m && `${m} ${m === 1 ? 'kluk' : m < 5 ? 'kluci' : 'kluků'}`, f && `${f} ${f === 1 ? 'holka' : f < 5 ? 'holky' : 'holek'}`].filter(Boolean).join(', '),
    weightsTitle: 'Jak koťátka přibírala',
    weightsLead: 'Koťátka jsme vážili každý den, později jednou za pár dní. Graf ukazuje váhu v gramech podle stáří koťátka.',
    chartHint: 'Každé koťátko má vlastní řádek a všechny řádky mají stejné měřítko. Najeďte myší nebo se dotkněte grafu a uvidíte váhu všech koťátek v daný den.',
    gainTitle: 'Váhové přírůstky',
    gain: (g, w) => `+${g} g za ${w} ${w === 1 ? 'týden' : w < 5 ? 'týdny' : 'týdnů'}`,
    chartHintOne: 'Váha v gramech od narození. Najeďte myší nebo se dotkněte grafu a uvidíte váhu v daný den.',
    chartLabelOne: (name) => `Graf váhy koťátka ${name}`,
    chartNow: (w, d) => `${w} g · ${d}. den`,
    chartLabel: (L) => `Graf přírůstků váhy koťátek vrhu ${L}`,
    axisDays: 'dny od narození',
    tableToggle: (n) => `Celá tabulka vah (${n} měření)`,
    tableDate: 'Datum',
    videosTitle: 'Videa týden po týdnu',
    videosLead: (n) => `${n} videí od narození až po odchod do nového domova.`,
    videosCount: (n) => `${n} videí`,
    playlist: 'Celý playlist na YouTube',
    careTitle: 'Jak jsme koťátka vychovávali',
    care: [
      'Koťátka odcházela po 13. týdnu (do zahraničí o 3–4 týdny později), 2× naočkovaná, odčervená, socializovaná, naučená na kočičí záchod i škrabadlo a hlavně vymazlená.',
      'Vyrůstala doma v běžném ruchu domácnosti, s důrazem na čistotu a hygienu. Klece ani voliéry jsme nikdy neměli.',
      'Krmili jsme kvalitními granulemi vždy ve verzi grain free (bez obilovin), konzervami a kapsičkami s vysokým obsahem masa, 100% masovými směsmi a sušeným masem jako pamlskem.',
      'Do nového domova dostalo každé koťátko malou výbavičku: granule, konzervy a kapsičky, na které bylo zvyklé, a rady pro začátek. S novými majiteli jsme zůstávali v kontaktu.',
    ],
    prev: 'Předchozí vrh',
    next: 'Další vrh',
    all: 'Všechny vrhy',
    open: 'Zobrazit vrh',
    soldNote: 'Všechna koťátka z tohoto vrhu už mají svůj domov. Hledáte ruské modré kotě dnes? Doporučujeme tuto ověřenou stanici:',
  },

  // ---------- SPOLUPRÁCE (pro značky a firmy) ----------
  coop: {
    eyebrow: 'Spolupráce',
    h2: 'Představíme vaši značku našim sledujícím',
    lead: 'Chov jsme už ukončili, ale Vanessa a Adele zůstávají hvězdami Instagramu i YouTube. Rádi umístíme vaše promo video nebo odkaz na web, napíšeme o vašem produktu článek s doporučením a propojíme ho s YouTube, nebo natočíme krátký reel na Instagram.',
    statsTitle: 'Náš dosah',
    stats: [
      { value: '22 100+', label: 'sledujících na Instagramu', brand: 'instagram' },
      { value: '284 000+', label: 'zhlédnutí na YouTube', brand: 'youtube' },
      { value: '3 100+', label: 'sledujících na Facebooku', brand: 'facebook' },
    ],
    offerTitle: 'Co nabízíme',
    offer: [
      'Umístění vašeho promo videa na našem webu',
      'Odkaz na váš e-shop nebo web',
      'Článek s doporučením na webu, propojený s YouTube',
      'Krátký reel na Instagramu s vaším produktem',
    ],
    partnersTitle: 'Spolupracovali jsme s',
    cta: 'Napište nám e-mail',
    note: 'Ozvěte se e-mailem. Odpovídáme obvykle do pár dní.',
    mailSubject: 'Spolupráce – ruskamodra.cz',
  },

  faq: {
    eyebrow: 'Časté dotazy',
    h2: 'Co potřebujete vědět před koupí ruského modrého kotěte',
    items: [
      {
        q: 'Prodáváte ruská modrá koťátka přímo vy?',
        a: 'Ne. VAMIRON, CZ chovala v letech 2016–2022 a naše kočky Vanessa a Adele jsou už kastrované. Zájemce posíláme k ověřené chovatelské stanici TASHIDELE, CZ, která splňuje stejná pravidla, podle kterých jsme chovali my.',
      },
      {
        q: 'Proč kupovat ruské modré kotě s průkazem původu (PP)?',
        a: 'Průkaz původu FIFe zaručuje, že kotě je skutečně ruská modrá a že jeho rodiče jsou evidovaní a testovaní. Kotě „bez PP“ bývá levnější jen na první pohled – léčba například chlamydiové infekce může stát přes 40 000 Kč.',
      },
      {
        q: 'Kolik stojí ruské modré kotě?',
        a: 'Cenu stanovuje každá chovatelská stanice sama podle vrhu, rodičů a určení kotěte (do chovu / mazlíček). Aktuální ceny vám sdělí přímo doporučená stanice. Podezřele nízká cena je spíš varovný signál než výhoda.',
      },
      {
        q: 'V kolika týdnech si mohu kotě odvézt domů?',
        a: 'Nejdříve ve 12 týdnech, ideálně ve 13 týdnech, kdy je kotě 2× očkované a samostatné. Kotě do zahraničí (včetně Slovenska) musí mít očkování proti vzteklině a domov opouští nejdříve ve věku 4 měsíců.',
      },
      {
        q: 'Co má mít kotě při předání?',
        a: 'Mikročip, EU pas, dvě očkování a opakované odčervení – vše potvrzené veterinárním lékařem (razítko a podpis). K tomu průkaz původu FIFe a kupní smlouvu.',
      },
      {
        q: 'Jaké zdravotní testy by měli mít rodiče koťat?',
        a: 'Doporučujeme vyžadovat testy FIV, FeLV, Chlamydophila, Mycoplasma a Streptococcus canis, ideálně i Colorpoint genotyp C/C. Výsledky musí být potvrzené veterinářem, ne jen datumovým razítkem chovatele.',
      },
      {
        q: 'Mohu kotě navštívit před rezervací?',
        a: 'Ano a měli byste. Seriózní chovatel umožní návštěvu ideálně po prvním očkování (zhruba v 9. týdnu). Nikdy nepřebírejte kotě na parkovišti nebo u benzínky – pokud chovatel návštěvu odmítá, hledejte jinde.',
      },
      {
        q: 'Hodí se ruská modrá k dětem a ke psovi?',
        a: 'Ano. Ruská modrá je přátelská, trpělivá a se psy vychází velmi dobře. Nesedí jí jen trvale hlučná domácnost – potřebuje klidné místo na odpočinek.',
      },
      {
        q: 'Je péče o ruskou modrou náročná?',
        a: 'Ne, patří k nejzdravějším a téměř bezúdržbovým plemenům. Stačí občasné vyčesání při línání a kvalitní strava bez obilovin (grain free) s vysokým podílem masa.',
      },
    ],
  },

  aboutTeaser: {
    eyebrow: 'Kdo za webem stojí',
    h2: 'VAMIRON, CZ – Vanessa & Adele',
    text: 'Chovatelská stanice ruských modrých koček registrovaná u FIFe, člen SO chovatelů koček Praha 4. Od roku 2016 jsme odchovali 8 vrhů a každé kotě natáčeli týden po týdnu. Dnes pomáháme zájemcům najít kotě u chovatelů, kterým věříme.',
    cta: 'Náš příběh',
    profile: 'Celý profil',
    vanessa: { name: 'Vanessa', meta: 'nar. 24. 9. 2015 · zakladatelka stanice', litters: 'Matka vrhů A, B a D' },
    adele: { name: 'Adele', meta: 'nar. 10. 2. 2017 · z prvního vrhu Vanessy', litters: 'Matka vrhů C, E, F, G a H' },
  },

  // první varovný signál na úvodu, u doporučených stanic i v průvodci koupí
  euPassport: {
    t: 'Kotě nemá evropský pas (EU pas).',
    d: 'Důrazně ho doporučujeme: chovatele vyjde podobně jako běžný očkovací průkaz, usnadní cestování mimo Českou republiku a je mnohem věrohodnější, protože stránku s číslem mikročipu v něm veterinář povinně přelepuje průhlednou ochrannou fólií a nálepka vakcíny proti vzteklině je zajištěná proti sejmutí, takže tyto údaje nelze nepozorovaně přepsat.',
  },

  guideTeaser: {
    h2: 'Než kotě zarezervujete: 6 varovných signálů',
    items: [
      'Chovatel neumožní osobní návštěvu kotěte',
      'Předání na parkovišti, u obchodního centra nebo benzínky',
      'Kotě s výtokem z očí „které se vykape“',
      'Očkování bez razítka a podpisu veterináře',
      'Kotě mladší 12 týdnů nebo očkované jen jednou',
    ],
    cta: 'Celý průvodce koupí kotěte',
  },

  // ---------- STRÁNKA: Jak koupit kotě ----------
  guide: {
    checklistTitle: 'Kontrolní seznam: co musí splnit kotě i chovatel',
    checklist: [
      { t: 'Průkaz původu FIFe', d: 'Kotě s PP od registrované stanice. Rodokmen ověříte u chovatelského svazu.' },
      { t: 'Osobní návštěva', d: 'Kotě navštivte u chovatele doma, ideálně po 1. očkování (kolem 9. týdne). Všímejte si čistoty a pachu v domácnosti.' },
      { t: 'Testy rodičů', d: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis, Colorpoint C/C – potvrzené veterinářem v EU pase nebo samostatném dokumentu.' },
      { t: '2× očkování', d: 'Kotě musí být očkované dvakrát. Nepřijímejte slib „jednou naočkuji já a podruhé vy“.' },
      { t: 'Čip, EU pas, odčervení', d: 'Všechny úkony potvrzené razítkem a podpisem veterináře.' },
      { t: 'Věk 12–13 týdnů', d: 'Nikdy nepřebírejte kotě dříve a ani o to chovatele nežádejte. Do zahraničí až ve 4 měsících po očkování na vzteklinu.' },
      { t: 'Přehledný web chovatele', d: 'Seriózní stanice zveřejňuje všechny své vrhy. Jen krásné fotky na sociálních sítích nestačí.' },
      { t: 'Seznámení s rodiči', d: 'Požádejte o seznámení s matkou i kocourem, pokud je v chovu. Kocour by měl žít v důstojných podmínkách.' },
    ],
    redFlagsTitle: 'Varovné signály – tady raději odejděte',
    redFlags: [
      'Výtok z očí, „to se vykape“. Léčba chlamydií může stát přes 40 000 Kč a nemoc může být i smrtelná.',
      'Předání na parkovišti, u benzínky nebo „někde u lesa“.',
      'Výmluvy, proč kotě nelze navštívit, nebo nabídka „raději vám ho dovezeme“.',
      'Testy jen jako datumové razítko bez podpisu veterináře.',
      'Tvrzení „máme uzavřený chov, testy nepotřebujeme“.',
      'Sleva na kotě s průkazem původu „kvůli drobné vadě očí“.',
    ],
    svsTitle: 'Oficiální doporučení Státní veterinární správy',
    svsText: 'SVS vydala přehledná doporučení pro nákup zvířat přes internet a inzerát. Doporučujeme je přečíst ještě před rezervací.',
    svsLinks: [
      { label: 'Doporučení pro nákup koček nejen přes internet', url: 'https://www.svscr.cz/zdravi-zvirat/nakup-zvirat/doporuceni-pro-nakup-kocek-nejen-pres-internet/' },
      { label: 'Devatero rad pro nákup koček přes inzerát', url: 'https://www.svscr.cz/zdravi-zvirat/nakup-zvirat/devatero-rad-pro-nakup-kocek-pres-inzerat/' },
    ],
    nutritionTitle: 'Výživa po příchodu domů',
    nutritionText: 'Ruská modrá bývá citlivá na nevhodnou stravu. Osvědčila se nám pestrá strava bez obilovin:',
    nutrition: [
      'granule GRAIN FREE s více než 50 % sušeného masa a přírodní konzervací',
      'konzervy a kapsičky s vysokým obsahem masa',
      'kvalitní 100% masové směsi',
      'sušené maso jako pamlsek',
    ],
  },

  // ---------- STRÁNKA: Povaha ----------
  breed: {
    sections: [
      {
        h2: 'Povaha: věrnost „až za hrob“',
        p: [
          'Ruská modrá je kočka s osobitým charakterem – přátelská, dobrosrdečná a silně vázaná na svého člověka. Ráda vás sleduje, sedá si na klín, ale nikdy není vlezlá.',
          'V mnohém se podobá psovi: naučí se aportovat, chodí za vámi z místnosti do místnosti a sdílí všechno, co děláte. K cizím lidem bývá zpočátku zdrženlivá.',
          'Je střídavě aktivní – hravá i ve vyšším věku, ale nikdy zběsile. Miluje klid a odpočinek, proto se nehodí do domácnosti s permanentním hlukem.',
        ],
      },
      {
        h2: 'Děti, psi a další zvířata',
        p: [
          'S dětmi vychází výborně, pokud mají respekt k jejímu odpočinku. Se psy nemá problém – v rodině s velkým psem dokonce často „přebírá velení“.',
          'Dobře socializované kotě, zvyklé na zvuky domácnosti a návštěvy, se do nového domova zabydlí během několika dnů.',
        ],
      },
      {
        h2: 'Vzhled a péče',
        p: [
          'Krátká, hustá dvojitá srst stříbřitě modré barvy s typickým leskem, smaragdově zelené oči a elegantní štíhlé tělo. Koťata se rodí s jemnou kresbou (hlavně na ocásku), která v dospělosti mizí.',
          'Ruské modré patří k nejzdravějším plemenům bez výrazných genetických vad. Péče je téměř nulová – při línání pomůže občasné vyčesání.',
        ],
      },
      {
        h2: 'Výjimečná matka',
        p: [
          'O svá koťata pečuje s obrovským nasazením. První dny po porodu k sobě pustí jen své nejbližší lidi – přesně to můžete vidět ve videích vrhů A–H na našem YouTube kanálu.',
        ],
      },
      {
        h2: 'Historie plemene',
        p: [
          'Za pravlast ruských modrých se považuje sever Ruska, Norsko a Finsko – odtud i starší název „archandělská kočka“. Podle tradice je s sebou brali Vikingové na lodě jako lovce hlodavců, a tak se dostaly až do Anglie, Španělska či na Maltu.',
          'Ruské modré byly oblíbené na carském dvoře – vypráví se, že směly spát v postelích carských dětí a odhánět zlé duchy. Kolem roku 1860 je námořníci přivezli do Anglie a v roce 1875 byly poprvé představeny na výstavě v Londýně.',
        ],
      },
    ],
    statsTitle: 'Narozená koťata ruské modré v ČR (plemenná kniha)',
    stats: [
      ['2002', 148], ['2005', 144], ['2007', 114], ['2013', 168], ['2014', 167],
      ['2015', 182], ['2016', 212], ['2017', 219], ['2018', 268],
    ],
    statsNote: 'Zájem o plemeno roste – kvalitní koťata bývají rezervovaná dopředu.',
  },

  // ---------- STRÁNKA: O nás ----------
  about: {
    sections: [
      {
        h2: 'Jak to začalo',
        p: [
          'Chovatelskou stanici VAMIRON, CZ jsme založili v roce 2016 s naší první chovnou kočičkou Vanessou. Druhou chovnou kočkou se stala Adélka z prvního vrhu. Stanice je registrovaná u mezinárodní organizace <strong>FIFe</strong> a jsme členy SO chovatelů koček Praha 4.',
          'Odchovávali jsme výhradně koťata s průkazem původu. Každé kotě bylo očkované vakcínou Purevax RCPCh, čipované, 4× odčervené a domov opouštělo ve 13 týdnech.',
        ],
      },
      {
        h2: 'Socializace, na které záleží',
        p: [
          'Koťata jsme od malička připravovali na reálný život: každý den pouštěli socializační zvuky – dětský křik, vysavač, bouřku i motor auta. Díky tomu se kotě v novém domově nelekne a v klidu zvládne i cestu na chatu.',
          'Pravidelně nás navštěvoval náš dětský „funclub“, takže koťata byla zvyklá na kontakt s dětmi.',
        ],
      },
      {
        h2: 'Proč dnes doporučujeme jinou stanici',
        p: [
          'Vanessa i Adele si poctivě odsloužily svou chovatelskou kariéru a jsou kastrované. Zůstávají samozřejmě součástí naší rodiny – kočky neměníme jako sezónní dekorace.',
          'Zájemců o kotě ale neubývá. Proto jsme vybrali stanici TASHIDELE, CZ, která chová podle stejně přísných pravidel, a posíláme k ní každého, kdo hledá zdravé a dobře socializované kotě.',
        ],
      },
    ],
    cats: [
      {
        img: 'vanessa-ruska-modra',
        article: 'vanessa-ruska-modra-kocka',
        name: 'Vanessa ❤️',
        facts: ['Narozena 24. 9. 2015', 'Zakladatelka stanice', 'Matka vrhů A, B, D', 'FIFe rodokmen, 10+ generací', 'Váha 2,9 kg'],
        text: 'Mazlivá a hravá, zbožňuje aportování myšky. Ráda pozoruje ulici z parapetu a večer spinká na peřině. Vzorná a starostlivá maminka vrhů A, B a D.',
      },
      {
        img: 'adele-ruska-modra',
        article: 'adele-vamiron-ruska-modra-kocka',
        name: 'Adele ❤️',
        facts: ['Narozena 10. 2. 2017', 'Z prvního vrhu Vanessy', 'Matka vrhů C, E, F, G, H', 'Váha 3,3 kg'],
        text: 'Mezi sourozenci rebelka a organizátorka všech lumpáren. Temperamentní, ale velmi milá a přítulná – není urážlivá ani vzteklá.',
      },
    ],
    healthTitle: 'Zdravotní testy našich koček',
    health: ['FIV', 'FeLV', 'Streptococcus canis', 'Chlamydophila', 'Mycoplasma', 'Colorpoint C/C'],
    mediaTitle: 'Napsali o nás',
    mediaText: 'V lednu 2018 nás oslovila redakce iDNES.cz (sekce Hobby) s žádostí o rozhovor o chovu ruských modrých koček v Praze.',
    mediaLink: 'Ruská modrá. Elegantní a téměř nelínající zelenooká carevna',
    mediaUrl: 'https://hobby.idnes.cz/ruska-modra-kocka-modre-kocici-plemeno-dh1-/hobby-mazlicci.aspx?c=A180124_105959_hobby-mazlicci_mce',
    profileLink: 'Celý profil',
    articlesTitle: 'Články',
    articlesText: 'Rady pro koupi kotěte, péče, socializace, povaha a historie plemene i tapety ke stažení.',
    contactTitle: 'Kontakt',
    contactText: '',
  },

  // ---------- patička ----------
  footer: {
    about: 'Chovatelská stanice ruských modrých koček registrovaná u FIFe, Praha. Chovatel: Miroslav Čech.',
    catteriesTitle: 'Kde koupit kotě',
    linksTitle: 'Web',
    followTitle: 'Sledujte nás',
    coopLink: 'Spolupráce pro značky',
    privacy: 'Analytické cookies (Google Analytics) ukládáme jen s vaším souhlasem. Videa YouTube se načítají až po kliknutí.',
    cookieSettings: 'Nastavení cookies',
    rights: 'Všechna práva vyhrazena.',
    eyesLabel: 'Kočička sleduje váš kurzor',
  },

  // ---------- alt texty obrázků (SEO + přístupnost) ----------
  images: {
    'kotatka-ruska-modra-hero': 'Čtyři koťátka ruské modré kočky se zelenýma očima',
    'kotatka-v-pelisku': 'Vrh koťat ruské modré kočky schoulených v pelíšku',
    'vanessa-ruska-modra': 'Vanessa – ruská modrá kočka se zelenýma očima, zakladatelka stanice VAMIRON, CZ',
    'adele-ruska-modra': 'Adele – ruská modrá kočka na růžové dece',
    'ruska-modra-zelene-oci': 'Detail ruské modré kočky se smaragdově zelenýma očima',
    'spici-ruska-modra-s-kotetem': 'Ruská modrá kočka spí s koťátkem',
    'kote-s-detmi-socializace': 'Kotě ruské modré si hraje s dítětem – socializace v rodině',
    'ruska-modra-vanoce': 'Ruská modrá kočka pod vánočním stromečkem',
    'ruska-modra-portret': 'Ruská modrá kočka s červeným šátkem',
    'kotatka-v-kosiku': 'Tři koťátka ruské modré kočky v pelíšku – vrh A',
    'kotatka-s-obojky': 'Dvě koťátka ruské modré s barevnými obojky',
    'tri-kotatka-ruske-modre': 'Tři malá koťátka ruské modré vedle sebe',
    'kotatka-na-dece': 'Koťátka ruské modré na měkké dece',
    'kotatka-na-skrabadle': 'Zvědavá koťátka ruské modré na škrabadle',
    'ruska-modra-na-cervenem': 'Detail tváře ruské modré kočky se zelenýma očima',
  },

  // ---------- JSON-LD ----------
  schema: {
    orgDescription: 'Chovatelská stanice ruských modrých koček registrovaná u FIFe (Praha, 2016–2022). Informační portál a doporučení ověřené chovatelské stanice.',
    itemListName: 'Doporučená chovatelská stanice ruské modré kočky',
    breed: 'Ruská modrá kočka',
  },
};
