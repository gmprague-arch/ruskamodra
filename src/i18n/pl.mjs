// =============================================================
//  POLSKI (/pl/…)
//  Lokalizovaný překlad cs.mjs – klíčová slova podle toho, jak se hledá polsky
//  („kot rosyjski niebieski“, „hodowla kotów rosyjskich niebieskich“, „kocięta z rodowodem“).
// =============================================================
import { breedStats, healthTests, idnesUrl, svsAdvice, svsNine } from './shared.mjs';

// 2–4 (kromě 12–14) mají jiný tvar než 5 a více
const few = (n) => n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14);
const count = (n) => (n === 1 ? '1 kocię' : few(n) ? `${n} kocięta` : `${n} kociąt`);
const videos = (n) => (n === 1 ? '1 film' : few(n) ? `${n} filmy` : `${n} filmów`);

export default {
  brandLong: 'VAMIRON, CZ – kot rosyjski niebieski',
  lang: 'pl',
  dir: 'ltr',

  pages: {
    home: {
      title: 'Kocięta rosyjskie niebieskie – polecana hodowla z rodowodem | VAMIRON, CZ',
      description:
        'Szukasz kociaka rosyjskiego niebieskiego z rodowodem? Polecamy sprawdzoną czeską hodowlę TASHIDELE, CZ – badania zdrowotne rodziców, wychowanie w rodzinie, pełna opieka weterynaryjna. Porady hodowcy i filmy.',
      navLabel: 'Strona główna',
      crumb: 'Strona główna',
    },
    catteries: {
      title: 'Hodowla kotów rosyjskich niebieskich – sprawdzona i polecana | VAMIRON, CZ',
      description:
        'Sprawdzona hodowla kotów rosyjskich niebieskich z rodowodem FIFe. Gdzie bezpiecznie kupić zdrowego kociaka rosyjskiego niebieskiego – TASHIDELE, CZ.',
      navLabel: 'Polecana hodowla',
      crumb: 'Polecana hodowla',
      h1: 'Sprawdzona i polecana hodowla kotów rosyjskich niebieskich',
      lead:
        'Sami już nie hodujemy – nasze kotki Vanessa i Adele cieszą się zasłużoną emeryturą. Dlatego wybraliśmy hodowlę TASHIDELE, CZ, której bez wahania powierzylibyśmy własnego kociaka.',
    },
    guide: {
      title: 'Jak kupić kociaka rosyjskiego niebieskiego – poradnik hodowcy krok po kroku',
      description:
        'Na co uważać przy zakupie kota rosyjskiego niebieskiego: rodowód, badania rodziców, szczepienia, paszport UE, wiek przy odbiorze i sygnały ostrzegawcze w fałszywych ogłoszeniach.',
      navLabel: 'Jak kupić kociaka',
      crumb: 'Jak kupić kociaka',
      h1: 'Jak kupić zdrowego kociaka rosyjskiego niebieskiego',
      lead:
        'Przez 6 lat hodowli i 8 miotów zobaczyliśmy, co się sprawdza – i na czym nowi właściciele najczęściej się parzą. Oto nasza praktyczna lista kontrolna.',
    },
    breed: {
      title: 'Kot rosyjski niebieski – charakter, wygląd, pielęgnacja i historia rasy',
      description:
        'Jaki jest kot rosyjski niebieski? Wierny, cichy, inteligentny i niemal bezobsługowy. Charakter, życie z dziećmi i psami, pielęgnacja, żywienie i historia rasy okiem hodowcy.',
      navLabel: 'Charakter rasy',
      crumb: 'Charakter kota rosyjskiego niebieskiego',
      h1: 'Kot rosyjski niebieski: charakter, wygląd i pielęgnacja',
      lead:
        'Szmaragdowe oczy, srebrzystoniebieskie futro i charakter pod wieloma względami podobny do psiego. Dlaczego pokochasz kota rosyjskiego niebieskiego – i dla kogo jest odpowiedni.',
    },
    litters: {
      title: 'Mioty kotów rosyjskich niebieskich A–H – imiona, waga i filmy | VAMIRON, CZ',
      description:
        'Wszystkie 8 miotów kotów rosyjskich niebieskich z hodowli VAMIRON, CZ (2017–2022): 28 kociąt, ich imiona, rodzice, tabele wagi od urodzenia i filmy tydzień po tygodniu.',
      navLabel: 'Nasze mioty',
      crumb: 'Mioty',
      h1: 'Nasze mioty A–H',
      lead:
        'W latach 2017–2022 urodziło się u nas 28 kociąt rosyjskich niebieskich w 8 miotach. Przy każdym miocie znajdziesz historię porodu, imiona kociąt, rodziców, codzienną tabelę wagi i filmy tydzień po tygodniu.',
    },
    about: {
      title: 'O nas – VAMIRON, CZ, hodowla kotów rosyjskich niebieskich w Pradze',
      description:
        'VAMIRON, CZ – hodowla kotów rosyjskich niebieskich zarejestrowana w FIFe, Praga 2016–2022. Historia Vanessy i Adele, 8 miotów i setki filmów na YouTube.',
      navLabel: 'O nas',
      crumb: 'O nas',
      h1: 'VAMIRON, CZ – historia Vanessy i Adele',
      lead:
        'Hodowla kotów rosyjskich niebieskich zarejestrowana w FIFe. W latach 2016–2022 odchowaliśmy 8 miotów – i każde kocię filmowaliśmy tydzień po tygodniu.',
    },
    blog: {
      title: 'Artykuły o kocie rosyjskim niebieskim – charakter, opieka, zakup | VAMIRON, CZ',
      description:
        'Artykuły hodowli VAMIRON, CZ: jak kupić kociaka rosyjskiego niebieskiego z rodowodem, socjalizacja kociąt, charakter i historia rasy, Vanessa i Adele oraz wywiad dla iDNES.cz.',
      navLabel: 'Artykuły',
      crumb: 'Artykuły',
      h1: 'Artykuły o kocie rosyjskim niebieskim',
      lead: 'Porady przy zakupie kociaka, opieka i socjalizacja, charakter i historia rasy oraz opowieści o naszych kotach.',
    },
    notFound: {
      title: 'Nie znaleziono strony | VAMIRON, CZ',
      description: 'Ta strona nie istnieje.',
      h1: 'Ta strona gdzieś się zawieruszyła',
      lead: 'Jak kociak, który odkrywa świat. Wróć na stronę główną albo przejdź od razu do polecanej hodowli.',
      cta: 'Wróć na stronę główną',
    },
  },

  ui: {
    skip: 'Przejdź do treści',
    menu: 'Menu',
    mainNav: 'Główna nawigacja',
    verified: 'Sprawdzone',
    close: 'Zamknij',
    language: 'Język',
    upcoming: 'w przygotowaniu',
    breadcrumbs: 'Ścieżka nawigacji',
    externalNote: '(otworzy się w nowym oknie)',
    playVideo: 'Odtwórz film',
    prev: 'Poprzednie zdjęcie',
    next: 'Następne zdjęcie',
    openPhoto: 'Powiększ zdjęcie',
    headerCta: 'Sprawdzona, polecana hodowla',
    emailLabel: 'Napisz e-mail',
    emailNoJs: 'info [małpa] ruskamodra [kropka] cz',
    readMore: 'Czytaj dalej',
    backToTop: 'Do góry',
    coopNav: 'Współpraca',
    allLitters: 'Wszystkie mioty',
    download: 'Pobierz',
  },

  ctaBar: {
    text: 'Szukasz kociaka rosyjskiego niebieskiego?',
    button: 'Polecana hodowla',
  },

  hero: {
    eyebrow: 'Kocięta rosyjskie niebieskie z rodowodem · Praga',
    h1: 'Kocięta rosyjskie niebieskie <span class="grad">zdrowe, przymilne i z rodowodem</span>',
    lead:
      'Szmaragdowe oczka, aksamitne srebrne futerko i charakter stworzony do przytulania. Pokażemy ci, jak kocięta rosną tydzień po tygodniu – i polecimy sprawdzoną hodowlę, w której zarezerwujesz swojego.',
    ctaPrimary: 'Gdzie kupić kociaka',
    ctaSecondary: 'Kocięta tydzień po tygodniu',
    videoTitle: 'Jak rosną kocięta rosyjskie niebieskie',
    videoSub: '14 tygodni w 5 minut',
    quickTitle: 'Szybki kontakt z polecaną hodowlą:',
    imageAlt: 'Cztery kocięta rosyjskie niebieskie o zielonych oczach obok siebie',
    trust: [
      { value: '22 300+', label: 'obserwujących na Instagramie', brand: 'instagram' },
      { value: '284 000+', label: 'wyświetleń na YouTube', brand: 'youtube' },
      { value: '3100+', label: 'obserwujących na Facebooku', brand: 'facebook' },
    ],
    badgeViews: 'wyświetleń',
    badgeLabel: 'najpopularniejszy film z kociętami',
  },

  promo: {
    eyebrow: 'Najpopularniejszy film',
    h2: 'Jak rosną kocięta rosyjskie niebieskie: 14 tygodni w 5 minut',
    lead: 'Film, który obejrzało ponad 114 000 osób. Od pierwszych chwiejnych kroczków aż po dzień, w którym kocięta odchodzą do nowych domów.',
    views: (n) => `${n} wyświetleń`,
    cta: 'Chcę takiego kociaka',
    ctaYt: 'Subskrybuj kanał',
  },

  litters: {
    eyebrow: 'Kocięta tydzień po tygodniu',
    h2: '8 miotów filmowanych tydzień po tygodniu',
    lead: 'Każdy miot filmowaliśmy od narodzin aż do odejścia do nowego domu. Wybierz miot i zobacz, jak kocięta rosną, bawią się i odkrywają świat.',
    litter: 'Miot',
    mother: 'mama',
    kittens: count,
    watch: 'Obejrzyj miot na YouTube',
    open: 'Odtwórz playlistę',
    catsPlaylist: 'Filmy z Vanessą i Adele',
    more: 'Wszystkie filmy na YouTube',
  },

  why: {
    eyebrow: 'Dlaczego przez nas',
    h2: 'Polecaną hodowlę sprawdziliśmy według 4 zasad',
    items: [
      { icon: 'pedigree', title: 'Rodowód FIFe', text: 'Kocię z rodowodem ma znanych przodków i rodziców o potwierdzonym zdrowiu. Bez rodowodu kupujesz niepewność.' },
      { icon: 'health', title: 'Badania rodziców u weterynarza', text: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis – potwierdzone pieczątką i podpisem.' },
      { icon: 'social', title: 'Socjalizacja w rodzinie', text: 'Kocięta dorastają w domu, nie w klatce. Są przyzwyczajone do dzieci, odkurzacza i jazdy samochodem.' },
      { icon: 'vet', title: 'Pełna opieka weterynaryjna', text: 'Mikroczip, paszport UE, 2 szczepienia, wielokrotne odrobaczenie. Odbiór najwcześniej w 12.–13. tygodniu.' },
    ],
  },

  catteries: {
    map: {
      h: 'Gdzie znajduje się hodowla',
      aria: 'Mapa Czech z polecaną hodowlą. Kliknij hodowlę, aby otworzyć jej stronę.',
      caption: 'Hodowla TASHIDELE, CZ znajduje się w miejscowości Chleny w kraju hradeckim. Duże miasta zaznaczono tylko dla orientacji.',
      hint: 'Kliknij kotka na mapie, a przejdziesz prosto na stronę hodowli.',
      cities: { praha: 'Praga', brno: 'Brno', ostrava: 'Ostrawa', plzen: 'Pilzno', liberec: 'Liberec', pardubice: 'Pardubice', kv: 'Karlowe Wary', cb: 'Czeskie Budziejowice' },
    },
    eyebrow: 'Polecamy',
    h2: 'Sprawdzona i polecana hodowla',
    lead: 'Hodowla, której powierzylibyśmy własnego kociaka. Napisz bezpośrednio – odpowie ci hodowczyni, nie pośrednik.',
    region: 'Czechy',
    cta: { web: 'Skontaktuj się z hodowlą', facebook: 'Napisz na Facebooku', instagram: 'Napisz na Instagramie' },
    badges: {
      pedigree: 'Rodowód FIFe',
      health: 'Badania zdrowotne rodziców',
      social: 'Socjalizacja w rodzinie',
      vet: 'Szczepienia, czip, paszport UE',
    },
    items: {
      tashidele: {
        tagline: 'Zarejestrowana hodowla kotów rosyjskich niebieskich',
        text: 'Hodowczyni chętnie pokaże ci kocięta osobiście i przeprowadzi przez wszystko, czego potrzebujesz do rezerwacji. Nawet jeśli akurat nie ma dostępnych kociąt, możesz zarezerwować kociaka z następnego miotu.',
      },
    },
    note: '',
    allLink: 'Wszystkie informacje o hodowli',
  },

  recBar: {
    title: 'Chcesz mieć takiego kociaka w domu?',
    text: 'Napisz bezpośrednio do polecanej przez nas hodowli. Hodowczyni chętnie pokaże ci kocięta i we wszystkim doradzi.',
  },

  breedTeaser: {
    eyebrow: 'Charakter w pigułce',
    h2: 'Dlaczego pokochasz kota rosyjskiego niebieskiego',
    lead: 'Wierny jak pies, cichy jak cień i skory do zabawy także jako dorosły. Pasuje do mieszkania i do rodziny z dziećmi.',
    traits: [
      { label: 'Przywiązanie do rodziny', value: 5 },
      { label: 'Skłonność do zabawy', value: 4 },
      { label: 'Stosunek do dzieci', value: 4 },
      { label: 'Życie z psem', value: 4 },
      { label: 'Wymagania pielęgnacyjne', value: 1 },
      { label: 'Głośność', value: 1 },
    ],
    scale: 'z 5',
    cta: 'Pełny opis rasy',
  },

  gallery: {
    eyebrow: 'Galeria',
    h2: 'Kocięta, w których się zakochasz',
    lead: 'Małe srebrne kuleczki o zielonych oczach – i ich mamy, Vanessa i Adele. Kliknij, aby powiększyć, strzałkami przewijasz.',
  },

  youtube: {
    eyebrow: 'YouTube',
    h2: 'Najchętniej oglądane filmy z naszego kanału',
    lead: 'Sześć filmów, które widzowie YouTube oglądają najczęściej. Zobaczysz, jak powinny wyglądać zdrowe, dobrze zsocjalizowane kocię i dorosły kot rosyjski niebieski.',
    viewsBanner: (n) => `${n} wyświetleń naszych filmów`,
    views: (n) => `${n} wyświetleń`,
    stats: [
      { value: '284 000+', label: 'wyświetleń' },
      { value: '799+', label: 'subskrybentów' },
      { value: '8', label: 'miotów A–H' },
    ],
    cta: 'Subskrybuj na YouTube',
    privacy: 'Film wczyta się z youtube-nocookie.com dopiero po kliknięciu.',
  },

  instagram: {
    eyebrow: 'Instagram',
    h2: 'Obserwuj Vanessę i Adele na Instagramie',
    lead: 'Profil @vanesska_cat obserwuje ponad 22 300 osób. Codzienne zdjęcia, rolki i kocie chwile.',
    stats: [
      { value: '22 300+', label: 'obserwujących' },
      { value: '1565+', label: 'postów' },
    ],
    cta: 'Obserwuj na Instagramie',
    fallbackAlt: 'Zdjęcie kota rosyjskiego niebieskiego – otwórz profil @vanesska_cat na Instagramie',
  },

  facebook: {
    eyebrow: 'Facebook',
    h2: 'Obserwuj nas też na Facebooku',
    lead: 'Nowości z hodowli oraz zdjęcia Vanessy i Adele znajdziesz też na stronie Russian Blue Cattery Vamiron, CZ.',
    stats: [{ value: '3100+', label: 'obserwujących' }],
    cta: 'Obserwuj na Facebooku',
    photoAlt: 'Młody kot rosyjski niebieski z hodowli VAMIRON, CZ',
  },

  consent: {
    title: 'Pliki cookie',
    text: 'Chcielibyśmy za pomocą Google Analytics anonimowo mierzyć odwiedziny, aby wiedzieć, co cię na stronie interesuje. Analityczne pliki cookie zapiszemy tylko za twoją zgodą. Zgodę możesz w każdej chwili zmienić w stopce strony.',
    accept: 'Zezwól na analitykę',
    reject: 'Odrzuć',
  },

  blogPage: {
    read: 'Czytaj artykuł',
    all: 'Wszystkie artykuły',
    back: 'Wróć do wszystkich artykułów',
    published: 'Opublikowano',
    guideTag: 'Poradnik',
    breedTag: 'Rasa',
    related: 'Inne artykuły',
    profileTitle: 'Profil',
    littersTitle: 'Mioty',
    littersLead: (name) => `Wszystkie mioty, które wydała na świat ${name}. Każdy ma własną stronę z filmami i tabelą wagi.`,
    wp: {
      pc: { title: 'Tapety na komputer', meta: (n) => `Liczba tapet: ${n} · 1920 × 1080 px (Full HD, 16:9)` },
      mobil: { title: 'Tapety na telefon', meta: (n) => `Liczba tapet: ${n} · 1080 × 1920 px (pionowe)` },
      download: 'Pobierz',
      downloadAll: 'Pobierz wszystkie',
      part: (i, n, from, to) => (n > 1 ? `część ${i}/${n}, tapety ${from}–${to}` : 'wszystkie tapety'),
      preview: 'Pokaż podgląd',
      alt: (kind, n) => `Tapeta kot rosyjski niebieski VAMIRON, CZ na ${kind === 'pc' ? 'komputer' : 'telefon'} nr ${n}`,
    },
  },

  pedigree: {
    more: 'Rodowód', morePhotos: 'Zdjęcia i rodowód',
    title: 'Rodowód',
    lead: 'Dziesięć pokoleń przodków. Kliknij kota, aby przejść do jego przodków.',
    titleFn: (name, L, photos) => `${name}, CZ – kot rosyjski niebieski, ${photos ? 'zdjęcia i ' : ''}rodowód, miot ${L} | VAMIRON, CZ`,
    descFn: (name, sire, dam, photos) => `${name}, CZ, kot rosyjski niebieski: ${photos ? 'galeria zdjęć i ' : ''}interaktywny rodowód obejmujący 10 pokoleń. Ojciec ${sire}, matka ${dam}.`,
    sexLabel: 'Płeć', sex: { m: 'Kocur', f: 'Kotka' },
    lastWeightLabel: (weeks) => `Waga w ${weeks}. tygodniu`,
    photosTitle: 'Zdjęcia',
    photosLead: 'Kliknij zdjęcie, aby je powiększyć i zapisać.',
    photosAlt: (name, n) => `${name} Vamiron, CZ – kot rosyjski niebieski, zdjęcie ${n}`,
    siblings: 'Inne kocięta z tego miotu',
    titles: 'Skróty tytułów: CH czempion, IC czempion międzynarodowy, GIC wielki czempion międzynarodowy, EC czempion Europy, SC supreme czempion, GC wielki czempion, NW zwycięzca krajowy, RW zwycięzca regionalny, DM Distinguished Merit (wyróżnienie hodowlane).',
    source: 'Źródło: PawPeds',
  },
  litterPage: {
    titleFn: (L, year, names) => `Miot ${L} (${year}) – kocięta rosyjskie niebieskie ${names} | VAMIRON, CZ`,
    descFn: (L, date, n, mother, father, names) =>
      `Miot ${L} kotów rosyjskich niebieskich z hodowli VAMIRON, CZ, urodzony ${date}: ${n} (${names}). Matka ${mother}, ojciec ${father}. Tabela wagi i filmy tydzień po tygodniu.`,
    h1Fn: (L) => `Miot ${L}`,
    leadFn: (date, n, mother) => `Miot urodził się ${date}: ${n}, mama ${mother}. Cała historia od porodu aż do odejścia do nowego domu.`,
    crumbFn: (L) => `Miot ${L}`,
    kittensNum: count,
    storyTitle: 'Historia miotu',
    born: 'Data urodzenia',
    birthWeight: 'waga urodzeniowa',
    lastWeight: (g, weeks) => `${g} g w ${weeks}. tygodniu`,
    familyTitle: 'Rodzice i kocięta',
    parentsTitle: 'Rodzice',
    kittensTitle: 'Kocięta',
    mother: 'Matka',
    father: 'Ojciec',
    motherLink: 'Więcej o naszej kotce',
    mainVideoTitle: 'Cały miot w jednym filmie',
    bonusVideoTitle: (L) => `Kocięta z miotu ${L}`,
    factVideos: 'Filmy',
    parentBorn: (d) => `ur. ${d}`,
    factBorn: 'Data urodzenia',
    sexes: (m, f) => [m && `${m} ${m === 1 ? 'chłopiec' : few(m) ? 'chłopcy' : 'chłopców'}`, f && `${f} ${f === 1 ? 'dziewczynka' : few(f) ? 'dziewczynki' : 'dziewczynek'}`].filter(Boolean).join(', '),
    weightsTitle: 'Jak kocięta przybierały na wadze',
    weightsLead: 'Kocięta ważyliśmy codziennie, później co kilka dni. Wykres pokazuje wagę w gramach w zależności od wieku kocięcia.',
    chartHint: 'Każde kocię ma własny wiersz, a wszystkie wiersze mają tę samą skalę. Najedź myszą lub dotknij wykresu, aby zobaczyć wagę wszystkich kociąt danego dnia.',
    gainTitle: 'Przyrost wagi',
    gain: (g, w) => `+${g} g w ${w} ${w === 1 ? 'tydzień' : few(w) ? 'tygodnie' : 'tygodni'}`,
    chartHintOne: 'Waga w gramach od urodzenia. Najedź myszą lub dotknij wykresu, aby zobaczyć wagę danego dnia.',
    chartLabelOne: (name) => `Wykres wagi: ${name}`,
    chartNow: (w, d) => `${w} g · ${d}. dzień`,
    chartLabel: (L) => `Wykres przyrostu wagi kociąt z miotu ${L}`,
    axisDays: 'dni od urodzenia',
    tableToggle: (n) => `Pełna tabela wagi (liczba pomiarów: ${n})`,
    tableDate: 'Data',
    videosTitle: 'Filmy tydzień po tygodniu',
    videosLead: (n) => `${videos(n)} od narodzin aż do odejścia do nowego domu.`,
    videosCount: videos,
    playlist: 'Cała playlista na YouTube',
    careTitle: 'Jak wychowywaliśmy kocięta',
    care: [
      'Kocięta odchodziły po 13. tygodniu (za granicę 3–4 tygodnie później), dwukrotnie zaszczepione, odrobaczone, zsocjalizowane, nauczone korzystania z kuwety i drapaka, a przede wszystkim wygłaskane.',
      'Dorastały w domu, w zwykłym domowym ruchu, z naciskiem na czystość i higienę. Klatek ani wolier nigdy nie mieliśmy.',
      'Karmiliśmy dobrą suchą karmą, zawsze grain free (bez zbóż), puszkami i saszetkami o wysokiej zawartości mięsa, mieszankami ze 100% mięsa oraz suszonym mięsem jako przysmakiem.',
      'Każde kocię dostało na nową drogę małą wyprawkę: karmę, puszki i saszetki, do których było przyzwyczajone, oraz porady na początek. Z nowymi właścicielami pozostawaliśmy w kontakcie.',
    ],
    prev: 'Poprzedni miot',
    next: 'Następny miot',
    all: 'Wszystkie mioty',
    open: 'Zobacz miot',
    soldNote: 'Wszystkie kocięta z tego miotu mają już swoje domy. Szukasz kociaka rosyjskiego niebieskiego dzisiaj? Polecamy tę sprawdzoną hodowlę:',
  },

  coop: {
    eyebrow: 'Współpraca',
    h2: 'Przedstawimy twoją markę naszym obserwującym',
    lead: 'Hodowlę już zakończyliśmy, ale Vanessa i Adele nadal są gwiazdami Instagrama i YouTube. Chętnie umieścimy wasz film promocyjny lub link do strony, napiszemy artykuł z rekomendacją produktu i połączymy go z YouTube albo nagramy krótką rolkę na Instagram.',
    statsTitle: 'Nasz zasięg',
    stats: [
      { value: '22 300+', label: 'obserwujących na Instagramie', brand: 'instagram' },
      { value: '284 000+', label: 'wyświetleń na YouTube', brand: 'youtube' },
      { value: '3100+', label: 'obserwujących na Facebooku', brand: 'facebook' },
    ],
    offerTitle: 'Co oferujemy',
    offer: [
      'Umieszczenie waszego filmu promocyjnego na naszej stronie',
      'Link do waszego sklepu internetowego lub strony',
      'Artykuł z rekomendacją na stronie, połączony z YouTube',
      'Krótka rolka na Instagramie z waszym produktem',
    ],
    partnersTitle: 'Współpracowaliśmy z',
    cta: 'Napisz do nas e-mail',
    note: 'Odezwij się e-mailem. Zwykle odpowiadamy w ciągu kilku dni.',
    mailSubject: 'Współpraca – ruskamodra.cz',
  },

  faq: {
    eyebrow: 'Częste pytania',
    h2: 'Co trzeba wiedzieć przed zakupem kociaka rosyjskiego niebieskiego',
    items: [
      {
        q: 'Czy sami sprzedajecie kocięta rosyjskie niebieskie?',
        a: 'Nie. Hodowla VAMIRON, CZ działała w latach 2016–2022, a nasze kotki Vanessa i Adele są już wysterylizowane. Zainteresowanych kierujemy do sprawdzonej hodowli TASHIDELE, CZ, która spełnia te same zasady, według których hodowaliśmy my.',
      },
      {
        q: 'Dlaczego warto kupić kociaka rosyjskiego niebieskiego z rodowodem?',
        a: 'Rodowód FIFe gwarantuje, że kocię naprawdę jest kotem rosyjskim niebieskim, a jego rodzice są zarejestrowani i przebadani. Kocię „bez rodowodu” jest tańsze tylko na pierwszy rzut oka – leczenie na przykład zakażenia chlamydiami może kosztować ponad 1600 € (około 40 000 koron czeskich).',
      },
      {
        q: 'Ile kosztuje kociak rosyjski niebieski?',
        a: 'Cenę ustala każda hodowla sama, w zależności od miotu, rodziców i przeznaczenia kocięcia (do hodowli / do towarzystwa). Aktualne ceny poda ci bezpośrednio polecana hodowla. Podejrzanie niska cena to raczej sygnał ostrzegawczy niż okazja.',
      },
      {
        q: 'Kiedy mogę zabrać kociaka z Czech do Polski?',
        a: 'Najwcześniej w wieku 4 miesięcy. Kocię wyjeżdżające za granicę musi być oprócz dwóch podstawowych szczepień zaszczepione przeciwko wściekliźnie i mieć paszport UE. Na terenie Czech kocięta odchodzą najwcześniej w 12., najlepiej w 13. tygodniu.',
      },
      {
        q: 'Co powinno mieć kocię przy odbiorze?',
        a: 'Mikroczip, paszport UE, dwa szczepienia (za granicę także przeciwko wściekliźnie) i wielokrotne odrobaczenie – wszystko potwierdzone przez weterynarza (pieczątka i podpis). Do tego rodowód FIFe i umowa kupna.',
      },
      {
        q: 'Jakie badania powinni mieć rodzice kociąt?',
        a: 'Zalecamy wymagać testów FIV, FeLV, Chlamydophila, Mycoplasma i Streptococcus canis, najlepiej także genotypu Colorpoint C/C. Wyniki musi potwierdzić weterynarz, sama pieczątka z datą od hodowcy nie wystarczy.',
      },
      {
        q: 'Czy mogę odwiedzić kociaka przed rezerwacją?',
        a: 'Tak, i warto to zrobić. Uczciwy hodowca umożliwi wizytę, najlepiej po pierwszym szczepieniu (około 9. tygodnia). Nigdy nie odbieraj kocięcia na parkingu ani na stacji benzynowej – jeśli hodowca odmawia wizyty, szukaj gdzie indziej.',
      },
      {
        q: 'Czy kot rosyjski niebieski pasuje do dzieci i psa?',
        a: 'Tak. Kot rosyjski niebieski jest przyjazny, cierpliwy i bardzo dobrze dogaduje się z psami. Nie odpowiada mu tylko stale hałaśliwy dom – potrzebuje spokojnego miejsca do odpoczynku.',
      },
      {
        q: 'Czy opieka nad kotem rosyjskim niebieskim jest wymagająca?',
        a: 'Nie, to jedna z najzdrowszych i niemal bezobsługowych ras. Wystarczy od czasu do czasu wyczesać kota w okresie linienia i podawać dobrą karmę bez zbóż (grain free) o wysokiej zawartości mięsa.',
      },
    ],
  },

  aboutTeaser: {
    eyebrow: 'Kto stoi za stroną',
    h2: 'VAMIRON, CZ – Vanessa & Adele',
    text: 'Hodowla kotów rosyjskich niebieskich zarejestrowana w FIFe, członek praskiego klubu hodowców kotów Praha 4. Od 2016 roku odchowaliśmy 8 miotów i każde kocię filmowaliśmy tydzień po tygodniu. Dziś pomagamy znaleźć kociaka u hodowców, którym ufamy.',
    cta: 'Nasza historia',
    profile: 'Pełny profil',
    vanessa: { name: 'Vanessa', meta: 'ur. 24.09.2015 · założycielka hodowli', litters: 'Matka miotów A, B i D' },
    adele: { name: 'Adele', meta: 'ur. 10.02.2017 · z pierwszego miotu Vanessy', litters: 'Matka miotów C, E, F, G i H' },
  },

  // první varovný signál na úvodu, u doporučených stanic i v průvodci koupí
  euPassport: {
    t: 'Kocię nie ma paszportu UE.',
    d: 'Zdecydowanie go zalecamy: hodowcę kosztuje mniej więcej tyle co zwykła książeczka szczepień, ułatwia podróże poza Czechy i jest znacznie bardziej wiarygodny, ponieważ stronę z numerem mikroczipa weterynarz musi zakleić przezroczystą folią ochronną, a naklejka szczepionki przeciwko wściekliźnie jest zabezpieczona przed odklejeniem, więc tych danych nie da się niepostrzeżenie zmienić.',
  },

  guideTeaser: {
    h2: 'Zanim zarezerwujesz kociaka: 6 sygnałów ostrzegawczych',
    items: [
      'Hodowca nie zgadza się na osobistą wizytę',
      'Odbiór na parkingu, pod centrum handlowym lub na stacji benzynowej',
      'Kocię z wyciekiem z oczu, „który przejdzie po kroplach”',
      'Szczepienia bez pieczątki i podpisu weterynarza',
      'Kocię młodsze niż 12 tygodni lub zaszczepione tylko raz',
    ],
    cta: 'Cały poradnik zakupu kociaka',
  },

  guide: {
    checklistTitle: 'Lista kontrolna: co musi spełniać kocię i hodowca',
    checklist: [
      { t: 'Rodowód FIFe', d: 'Kocię z rodowodem z zarejestrowanej hodowli. Rodowód sprawdzisz w związku felinologicznym.' },
      { t: 'Osobista wizyta', d: 'Odwiedź kocię w domu hodowcy, najlepiej po 1. szczepieniu (około 9. tygodnia). Zwróć uwagę na czystość i zapach w domu.' },
      { t: 'Badania rodziców', d: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis, Colorpoint C/C – potwierdzone przez weterynarza w paszporcie UE lub w osobnym dokumencie.' },
      { t: '2 szczepienia', d: 'Kocię musi być zaszczepione dwa razy. Nie gódź się na obietnicę „pierwszy raz szczepię ja, drugi raz wy”.' },
      { t: 'Czip, paszport UE, odrobaczenie', d: 'Wszystkie czynności potwierdzone pieczątką i podpisem weterynarza.' },
      { t: 'Wiek 12–13 tygodni', d: 'Nigdy nie odbieraj kocięcia wcześniej i nie proś o to hodowcy. Za granicę dopiero w wieku 4 miesięcy, po szczepieniu przeciwko wściekliźnie.' },
      { t: 'Przejrzysta strona hodowcy', d: 'Uczciwa hodowla publikuje wszystkie swoje mioty. Same ładne zdjęcia w mediach społecznościowych nie wystarczą.' },
      { t: 'Poznanie rodziców', d: 'Poproś o pokazanie matki, a także kocura, jeśli mieszka w hodowli. Kocur powinien żyć w godnych warunkach.' },
    ],
    redFlagsTitle: 'Sygnały ostrzegawcze – tu lepiej zrezygnuj',
    redFlags: [
      'Wyciek z oczu, „to przejdzie po kroplach”. Leczenie chlamydii może kosztować ponad 1600 €, a choroba może być nawet śmiertelna.',
      'Odbiór na parkingu, na stacji benzynowej lub „gdzieś pod lasem”.',
      'Wymówki, dlaczego nie można odwiedzić kocięcia, albo propozycja „lepiej wam je przywieziemy”.',
      'Badania tylko w postaci pieczątki z datą, bez podpisu weterynarza.',
      'Twierdzenie „mamy zamkniętą hodowlę, badań nie potrzebujemy”.',
      'Zniżka na kocię z rodowodem „z powodu drobnej wady oczu”.',
    ],
    svsTitle: 'Oficjalne zalecenia czeskiej Państwowej Służby Weterynaryjnej',
    svsText: 'Czeska Państwowa Służba Weterynaryjna opublikowała przejrzyste zalecenia dotyczące kupowania zwierząt przez internet i z ogłoszeń (po czesku). Warto je przeczytać jeszcze przed rezerwacją.',
    svsLinks: [
      { label: 'Zalecenia dotyczące zakupu kotów, nie tylko przez internet (po czesku)', url: svsAdvice },
      { label: 'Dziewięć rad przy zakupie kota z ogłoszenia (po czesku)', url: svsNine },
    ],
    nutritionTitle: 'Żywienie po przyjeździe do domu',
    nutritionText: 'Koty rosyjskie niebieskie bywają wrażliwe na nieodpowiednią dietę. U nas sprawdziło się urozmaicone żywienie bez zbóż:',
    nutrition: [
      'sucha karma GRAIN FREE z ponad 50% suszonego mięsa i naturalną konserwacją',
      'puszki i saszetki o wysokiej zawartości mięsa',
      'dobre mieszanki ze 100% mięsa',
      'suszone mięso jako przysmak',
    ],
  },

  breed: {
    sections: [
      {
        h2: 'Charakter: wierność „aż po grób”',
        p: [
          'Kot rosyjski niebieski ma wyjątkowy charakter – jest przyjazny, dobroduszny i silnie przywiązany do swojego człowieka. Lubi ci towarzyszyć i siadać na kolanach, ale nigdy nie jest natrętny.',
          'Pod wieloma względami przypomina psa: nauczy się aportować, chodzi za tobą z pokoju do pokoju i uczestniczy we wszystkim, co robisz. Wobec obcych bywa na początku zdystansowany.',
          'Jest aktywny na przemian ze spokojem – lubi się bawić także w starszym wieku, ale nigdy nie szaleje. Uwielbia spokój i odpoczynek, dlatego nie pasuje do domu, w którym stale panuje hałas.',
        ],
      },
      {
        h2: 'Dzieci, psy i inne zwierzęta',
        p: [
          'Z dziećmi dogaduje się świetnie, jeśli szanują jego odpoczynek. Z psami nie ma problemu – w rodzinie z dużym psem często wręcz „przejmuje dowodzenie”.',
          'Dobrze zsocjalizowane kocię, przyzwyczajone do domowych odgłosów i gości, zadomowi się w nowym miejscu w ciągu kilku dni.',
        ],
      },
      {
        h2: 'Wygląd i pielęgnacja',
        p: [
          'Krótkie, gęste, podwójne futro w srebrzystoniebieskim kolorze z charakterystycznym połyskiem, szmaragdowozielone oczy i elegancka, smukła sylwetka. Kocięta rodzą się z delikatnym rysunkiem (głównie na ogonku), który w dorosłości znika.',
          'Koty rosyjskie niebieskie należą do najzdrowszych ras, bez istotnych wad genetycznych. Pielęgnacja jest niemal zerowa – w okresie linienia pomoże wyczesanie od czasu do czasu.',
        ],
      },
      {
        h2: 'Wyjątkowa matka',
        p: [
          'O swoje kocięta troszczy się z ogromnym oddaniem. W pierwszych dniach po porodzie dopuszcza do siebie tylko najbliższych ludzi – dokładnie to zobaczysz w filmach z miotów A–H na naszym kanale YouTube.',
        ],
      },
      {
        h2: 'Historia rasy',
        p: [
          'Za ojczyznę kotów rosyjskich niebieskich uważa się północ Rosji, Norwegię i Finlandię – stąd starsza nazwa „kot archangielski”. Według tradycji Wikingowie zabierali je na statki jako łowców gryzoni i tak trafiły aż do Anglii, Hiszpanii czy na Maltę.',
          'Koty rosyjskie niebieskie były lubiane na carskim dworze – mówi się, że mogły spać w łóżkach carskich dzieci i odpędzać złe duchy. Około 1860 roku marynarze przywieźli je do Anglii, a w 1875 roku po raz pierwszy pokazano je na wystawie w Londynie.',
        ],
      },
    ],
    statsTitle: 'Kocięta rosyjskie niebieskie urodzone w Czechach (księga rodowodowa)',
    stats: breedStats,
    statsNote: 'Zainteresowanie rasą rośnie – kocięta z dobrych hodowli bywają rezerwowane z wyprzedzeniem.',
  },

  about: {
    sections: [
      {
        h2: 'Jak to się zaczęło',
        p: [
          'Hodowlę VAMIRON, CZ założyliśmy w 2016 roku z naszą pierwszą kotką hodowlaną, Vanessą. Drugą kotką hodowlaną została Adele z pierwszego miotu. Hodowla jest zarejestrowana w międzynarodowej organizacji <strong>FIFe</strong>, a my jesteśmy członkami klubu hodowców kotów Praha 4.',
          'Odchowywaliśmy wyłącznie kocięta z rodowodem. Każde było zaszczepione szczepionką Purevax RCPCh, zaczipowane, 4 razy odrobaczone i opuszczało dom w wieku 13 tygodni.',
        ],
      },
      {
        h2: 'Socjalizacja, która ma znaczenie',
        p: [
          'Od małego przygotowywaliśmy kocięta do prawdziwego życia: codziennie puszczaliśmy dźwięki socjalizacyjne – krzyk dzieci, odkurzacz, burzę i silnik samochodu. Dzięki temu kocię nie boi się w nowym domu i spokojnie znosi nawet podróż na działkę.',
          'Regularnie odwiedzał nas nasz dziecięcy „fanklub”, więc kocięta były przyzwyczajone do kontaktu z dziećmi.',
        ],
      },
      {
        h2: 'Dlaczego dziś polecamy inną hodowlę',
        p: [
          'Vanessa i Adele uczciwie zakończyły karierę hodowlaną i są wysterylizowane. Oczywiście pozostają częścią naszej rodziny – kotów nie wymieniamy jak sezonowych dekoracji.',
          'Chętnych na kociaka jednak nie ubywa. Dlatego wybraliśmy hodowlę TASHIDELE, CZ, która działa według równie surowych zasad, i kierujemy do niej każdego, kto szuka zdrowego, dobrze zsocjalizowanego kociaka.',
        ],
      },
    ],
    cats: [
      {
        img: 'vanessa-ruska-modra',
        article: 'vanessa-ruska-modra-kocka',
        name: 'Vanessa ❤️',
        facts: ['Ur. 24.09.2015', 'Założycielka hodowli', 'Matka miotów A, B, D', 'Rodowód FIFe, ponad 10 pokoleń', 'Waga 2,9 kg'],
        text: 'Przytulaśna i skora do zabawy, uwielbia aportować myszkę. Lubi obserwować ulicę z parapetu, a wieczorem śpi na kołdrze. Wzorowa i troskliwa mama miotów A, B i D.',
      },
      {
        img: 'adele-ruska-modra',
        article: 'adele-vamiron-ruska-modra-kocka',
        name: 'Adele ❤️',
        facts: ['Ur. 10.02.2017', 'Z pierwszego miotu Vanessy', 'Matka miotów C, E, F, G, H', 'Waga 3,3 kg'],
        text: 'Wśród rodzeństwa buntowniczka i organizatorka wszystkich psot. Temperamentna, ale bardzo miła i przymilna – nie obraża się i nie złości.',
      },
    ],
    healthTitle: 'Badania zdrowotne naszych kotów',
    health: healthTests,
    mediaTitle: 'Napisali o nas',
    mediaText: 'W styczniu 2018 roku redakcja czeskiego serwisu iDNES.cz (dział Hobby) poprosiła nas o wywiad na temat hodowli kotów rosyjskich niebieskich w Pradze.',
    mediaLink: 'Kot rosyjski niebieski. Elegancka, prawie nieliniejąca zielonooka caryca (po czesku)',
    mediaUrl: idnesUrl,
    profileLink: 'Pełny profil',
    articlesTitle: 'Artykuły',
    articlesText: 'Porady przy zakupie kociaka, opieka, socjalizacja, charakter i historia rasy oraz tapety do pobrania.',
    contactTitle: 'Kontakt',
    contactText: '',
  },

  footer: {
    about: 'Hodowla kotów rosyjskich niebieskich zarejestrowana w FIFe, Praga. Hodowca: Miroslav Čech.',
    catteriesTitle: 'Gdzie kupić kociaka',
    linksTitle: 'Strona',
    followTitle: 'Obserwuj nas',
    coopLink: 'Współpraca dla marek',
    privacy: 'Analityczne pliki cookie (Google Analytics) zapisujemy tylko za twoją zgodą. Filmy z YouTube wczytują się dopiero po kliknięciu.',
    cookieSettings: 'Ustawienia cookie',
    rights: 'Wszelkie prawa zastrzeżone.',
    eyesLabel: 'Kotek śledzi twój kursor',
  },

  images: {
    'kotatka-ruska-modra-hero': 'Cztery kocięta rosyjskie niebieskie o zielonych oczach',
    'kotatka-v-pelisku': 'Miot kociąt rosyjskich niebieskich zwiniętych w legowisku',
    'vanessa-ruska-modra': 'Vanessa – kotka rosyjska niebieska o zielonych oczach, założycielka hodowli VAMIRON, CZ',
    'adele-ruska-modra': 'Adele – kotka rosyjska niebieska na różowym kocu',
    'ruska-modra-zelene-oci': 'Zbliżenie kota rosyjskiego niebieskiego o szmaragdowozielonych oczach',
    'spici-ruska-modra-s-kotetem': 'Kotka rosyjska niebieska śpi z kociakiem',
    'kote-s-detmi-socializace': 'Kocię rosyjskie niebieskie bawi się z dzieckiem – socjalizacja w rodzinie',
    'ruska-modra-vanoce': 'Kot rosyjski niebieski pod choinką',
    'ruska-modra-portret': 'Kot rosyjski niebieski z czerwoną chustką',
    'kotatka-v-kosiku': 'Trzy kocięta rosyjskie niebieskie w legowisku – miot A',
    'kotatka-s-obojky': 'Dwa kocięta rosyjskie niebieskie w kolorowych obróżkach',
    'tri-kotatka-ruske-modre': 'Trzy małe kocięta rosyjskie niebieskie obok siebie',
    'kotatka-na-dece': 'Kocięta rosyjskie niebieskie na miękkim kocu',
    'kotatka-na-skrabadle': 'Ciekawskie kocięta rosyjskie niebieskie na drapaku',
    'ruska-modra-na-cervenem': 'Zbliżenie pyszczka kota rosyjskiego niebieskiego o zielonych oczach',
  },

  schema: {
    orgDescription: 'Hodowla kotów rosyjskich niebieskich zarejestrowana w FIFe (Praga, 2016–2022). Portal informacyjny i polecana, sprawdzona hodowla.',
    itemListName: 'Polecana hodowla kotów rosyjskich niebieskich',
    breed: 'Kot rosyjski niebieski',
  },
};
