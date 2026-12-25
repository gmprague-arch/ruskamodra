// =============================================================
//  ESPAÑOL (/es/…)
//  Lokalizovaný překlad cs.mjs – klíčová slova podle toho, jak se hledá španělsky
//  („gato azul ruso“, „gatitos azul ruso“, „criadero de gatos azul ruso“).
// =============================================================
import { breedStats, healthTests, idnesUrl, svsAdvice, svsNine } from './shared.mjs';

const count = (n) => (n === 1 ? '1 gatito' : `${n} gatitos`);
const videos = (n) => (n === 1 ? '1 vídeo' : `${n} vídeos`);

export default {
  brandLong: 'VAMIRON, CZ – gato azul ruso',
  lang: 'es',
  dir: 'ltr',

  pages: {
    home: {
      title: 'Gatitos azul ruso – criadero recomendado | VAMIRON, CZ',
      description:
        '¿Buscas un gatito azul ruso con pedigrí? Recomendamos el criadero checo verificado TASHIDELE, CZ: padres con pruebas de salud, socialización en familia y atención veterinaria completa. Consejos de criadores y vídeos.',
      navLabel: 'Inicio',
      crumb: 'Inicio',
    },
    catteries: {
      title: 'Criadero de gatos azul ruso – verificado y recomendado | VAMIRON, CZ',
      description:
        'Criadero verificado de gatos azul ruso con pedigrí FIFe. Dónde comprar sin riesgos un gatito azul ruso sano: TASHIDELE, CZ.',
      navLabel: 'Criadero recomendado',
      crumb: 'Criadero recomendado',
      h1: 'Criadero de gatos azul ruso verificado y recomendado',
      lead:
        'Nosotros ya no criamos: nuestras gatas Vanessa y Adele disfrutan de una merecida jubilación. Por eso hemos elegido el criadero TASHIDELE, CZ, al que confiaríamos sin dudarlo nuestro propio gatito.',
    },
    guide: {
      title: 'Cómo comprar un gatito azul ruso – guía paso a paso de un criador',
      description:
        'En qué fijarse al comprar un gato azul ruso: pedigrí, pruebas de salud de los padres, vacunas, pasaporte europeo, edad de entrega y señales de anuncios fraudulentos.',
      navLabel: 'Cómo comprar un gatito',
      crumb: 'Cómo comprar un gatito',
      h1: 'Cómo comprar un gatito azul ruso sano',
      lead:
        'En 6 años de cría y 8 camadas hemos visto qué funciona y dónde tropiezan más a menudo los nuevos dueños. Aquí tienes nuestra lista de comprobación práctica.',
    },
    breed: {
      title: 'Gato azul ruso – carácter, aspecto, cuidados e historia de la raza',
      description:
        '¿Cómo es el gato azul ruso? Fiel, silencioso, inteligente y casi sin mantenimiento. Carácter, convivencia con niños y perros, cuidados, alimentación e historia de la raza, contados por un criador.',
      navLabel: 'Carácter de la raza',
      crumb: 'Carácter del azul ruso',
      h1: 'Gato azul ruso: carácter, aspecto y cuidados',
      lead:
        'Ojos esmeralda, pelaje azul plateado y un carácter que en muchas cosas recuerda al de un perro. Por qué te enamorarás del azul ruso y para quién es ideal.',
    },
    litters: {
      title: 'Camadas de azul ruso A–H – nombres, pesos y vídeos | VAMIRON, CZ',
      description:
        'Las 8 camadas de azul ruso del criadero VAMIRON, CZ (2017–2022): 28 gatitos con sus nombres, padres, tablas de peso desde el nacimiento y vídeos semana a semana.',
      navLabel: 'Nuestras camadas',
      crumb: 'Camadas',
      h1: 'Nuestras camadas A–H',
      lead:
        'Entre 2017 y 2022 nacieron en nuestra casa 28 gatitos azul ruso en 8 camadas. De cada una encontrarás la historia del parto, los nombres de los gatitos, los padres, la tabla de peso diaria y los vídeos semana a semana.',
    },
    about: {
      title: 'Quiénes somos – VAMIRON, CZ, criadero de azul ruso en Praga',
      description:
        'VAMIRON, CZ: criadero de gatos azul ruso registrado en la FIFe, Praga, 2016–2022. La historia de Vanessa y Adele, 8 camadas y cientos de vídeos en YouTube.',
      navLabel: 'Quiénes somos',
      crumb: 'Quiénes somos',
      h1: 'VAMIRON, CZ – la historia de Vanessa y Adele',
      lead:
        'Criadero de gatos azul ruso registrado en la FIFe. Entre 2016 y 2022 criamos 8 camadas y grabamos a cada gatito semana a semana.',
    },
    blog: {
      title: 'Artículos sobre el gato azul ruso – carácter, cuidados, compra | VAMIRON, CZ',
      description:
        'Artículos del criadero VAMIRON, CZ: cómo comprar un gatito azul ruso con pedigrí, socialización, carácter e historia de la raza, Vanessa y Adele y la entrevista para iDNES.cz.',
      navLabel: 'Artículos',
      crumb: 'Artículos',
      h1: 'Artículos sobre el gato azul ruso',
      lead: 'Consejos para comprar un gatito, cuidados y socialización, carácter e historia de la raza y las historias de nuestras gatas.',
    },
    notFound: {
      title: 'Página no encontrada | VAMIRON, CZ',
      description: 'Esta página no existe.',
      h1: 'Esta página se ha ido de paseo',
      lead: 'Como un gatito que explora el mundo. Vuelve a la página de inicio o ve directamente al criadero recomendado.',
      cta: 'Volver al inicio',
    },
  },

  ui: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    mainNav: 'Navegación principal',
    verified: 'Verificado',
    close: 'Cerrar',
    language: 'Idioma',
    upcoming: 'próximamente',
    breadcrumbs: 'Ruta de navegación',
    externalNote: '(se abre en una ventana nueva)',
    playVideo: 'Reproducir vídeo',
    prev: 'Foto anterior',
    next: 'Foto siguiente',
    openPhoto: 'Ampliar foto',
    headerCta: 'Criadero verificado',
    emailLabel: 'Escribir un correo',
    emailNoJs: 'info [arroba] ruskamodra [punto] cz',
    readMore: 'Leer más',
    backToTop: 'Volver arriba',
    coopNav: 'Colaboración',
    allLitters: 'Todas las camadas',
    download: 'Descargar',
  },

  ctaBar: {
    text: '¿Buscas un gatito azul ruso?',
    button: 'Criadero recomendado',
  },

  hero: {
    eyebrow: 'Gatitos azul ruso con pedigrí · Praga',
    h1: 'Gatitos azul ruso <span class="grad">sanos, mimosos y con pedigrí</span>',
    lead:
      'Ojos esmeralda, pelaje plateado de terciopelo y un carácter hecho para los mimos. Te enseñamos cómo crecen los gatitos semana a semana y te recomendamos un criadero verificado donde reservar el tuyo.',
    ctaPrimary: 'Dónde comprar un gatito',
    ctaSecondary: 'Gatitos semana a semana',
    videoTitle: 'Cómo crecen los gatitos azul ruso',
    videoSub: '14 semanas en 5 minutos',
    quickTitle: 'Contacto rápido con el criadero recomendado:',
    imageAlt: 'Cuatro gatitos azul ruso de ojos verdes uno al lado del otro',
    trust: [
      { value: '22.300+', label: 'seguidores en Instagram', brand: 'instagram' },
      { value: '284.000+', label: 'visualizaciones en YouTube', brand: 'youtube' },
      { value: '3100+', label: 'seguidores en Facebook', brand: 'facebook' },
    ],
    badgeViews: 'visualizaciones',
    badgeLabel: 'vídeo de gatitos más visto',
  },

  promo: {
    eyebrow: 'El vídeo más visto',
    h2: 'Así crecen los gatitos azul ruso: 14 semanas en 5 minutos',
    lead: 'El vídeo que se ha visto más de 114.000 veces. Desde los primeros pasos vacilantes hasta el día en que los gatitos se van a su nuevo hogar.',
    views: (n) => `${n} visualizaciones`,
    cta: 'Quiero un gatito así',
    ctaYt: 'Suscribirse al canal',
  },

  litters: {
    eyebrow: 'Gatitos semana a semana',
    h2: '8 camadas grabadas semana a semana',
    lead: 'Grabamos cada camada desde el nacimiento hasta la marcha al nuevo hogar. Elige una camada y mira cómo los gatitos crecen, juegan y descubren el mundo.',
    litter: 'Camada',
    mother: 'madre',
    kittens: count,
    watch: 'Ver la camada en YouTube',
    open: 'Reproducir la lista',
    catsPlaylist: 'Vídeos con Vanessa y Adele',
    more: 'Todos los vídeos en YouTube',
  },

  why: {
    eyebrow: 'Por qué a través de nosotros',
    h2: 'Hemos verificado el criadero recomendado según 4 reglas',
    items: [
      { icon: 'pedigree', title: 'Pedigrí FIFe', text: 'Un gatito con pedigrí tiene antepasados conocidos y padres con la salud comprobada. Sin pedigrí compras a ciegas.' },
      { icon: 'health', title: 'Pruebas veterinarias de los padres', text: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis: con sello y firma.' },
      { icon: 'social', title: 'Socialización en familia', text: 'Los gatitos crecen en casa, no en una jaula. Conocen a los niños, la aspiradora y los viajes en coche.' },
      { icon: 'vet', title: 'Atención veterinaria completa', text: 'Microchip, pasaporte europeo, 2 vacunas y varias desparasitaciones. Entrega a partir de las 12–13 semanas.' },
    ],
  },

  catteries: {
    map: {
      h: 'Dónde está el criadero',
      aria: 'Mapa de la República Checa con el criadero recomendado. Haz clic en el criadero para abrir su web.',
      caption: 'El criadero TASHIDELE, CZ está en el pueblo de Chleny, en la región de Hradec Králové. Las ciudades grandes solo sirven de orientación.',
      hint: 'Haz clic en la gatita del mapa e irás directamente a la web del criadero.',
      cities: { praha: 'Praga', brno: 'Brno', ostrava: 'Ostrava', plzen: 'Pilsen', liberec: 'Liberec', pardubice: 'Pardubice', kv: 'Karlovy Vary', cb: 'České Budějovice' },
    },
    eyebrow: 'Recomendamos',
    h2: 'Criadero verificado y recomendado',
    lead: 'Un criadero al que confiaríamos nuestro propio gatito. Escribe directamente: te responderá la criadora, no un intermediario.',
    region: 'República Checa',
    cta: { web: 'Contactar con el criadero', facebook: 'Escribir por Facebook', instagram: 'Escribir por Instagram' },
    badges: {
      pedigree: 'Pedigrí FIFe',
      health: 'Pruebas de salud de los padres',
      social: 'Socialización en familia',
      vet: 'Vacunas, microchip, pasaporte europeo',
    },
    items: {
      tashidele: {
        tagline: 'Criadero registrado de gatos azul ruso',
        text: 'La criadora te enseñará encantada los gatitos en persona y te explicará todo lo necesario para la reserva. Aunque ahora no haya gatitos disponibles, puedes reservar uno de la próxima camada.',
      },
    },
    note: '',
    allLink: 'Toda la información sobre el criadero',
  },

  recBar: {
    title: '¿Quieres un gatito así en casa?',
    text: 'Escribe directamente al criadero que recomendamos. La criadora te enseñará encantada los gatitos y te aconsejará.',
  },

  breedTeaser: {
    eyebrow: 'El carácter, en pocas palabras',
    h2: 'Por qué te enamorarás del azul ruso',
    lead: 'Fiel como un perro, silencioso como una sombra y juguetón incluso de adulto. Ideal para vivir en un piso y para familias con niños.',
    traits: [
      { label: 'Apego a la familia', value: 5 },
      { label: 'Ganas de jugar', value: 4 },
      { label: 'Convivencia con niños', value: 4 },
      { label: 'Convivencia con perros', value: 4 },
      { label: 'Cuidados del pelaje', value: 1 },
      { label: 'Nivel de ruido', value: 1 },
    ],
    scale: 'de 5',
    cta: 'Guía completa de la raza',
  },

  gallery: {
    eyebrow: 'Galería',
    h2: 'Gatitos que te robarán el corazón',
    lead: 'Pequeñas bolitas plateadas de ojos verdes y sus madres, Vanessa y Adele. Haz clic para ampliar y pasa las fotos con las flechas.',
  },

  youtube: {
    eyebrow: 'YouTube',
    h2: 'Los vídeos más vistos de nuestro canal',
    lead: 'Los seis vídeos más vistos en YouTube. Verás cómo debe ser un gatito azul ruso sano y bien socializado, y también un ejemplar adulto.',
    viewsBanner: (n) => `${n} visualizaciones de nuestros vídeos`,
    views: (n) => `${n} visualizaciones`,
    stats: [
      { value: '284.000+', label: 'visualizaciones' },
      { value: '799+', label: 'suscriptores' },
      { value: '8', label: 'camadas A–H' },
    ],
    cta: 'Suscribirse en YouTube',
    privacy: 'El vídeo se carga desde youtube-nocookie.com solo después de hacer clic.',
  },

  instagram: {
    eyebrow: 'Instagram',
    h2: 'Sigue a Vanessa y Adele en Instagram',
    lead: 'A @vanesska_cat la siguen más de 22.300 personas. Fotos a diario, reels y momentos gatunos.',
    stats: [
      { value: '22.300+', label: 'seguidores' },
      { value: '1565+', label: 'publicaciones' },
    ],
    cta: 'Seguir en Instagram',
    fallbackAlt: 'Foto de un gato azul ruso – abrir el perfil @vanesska_cat en Instagram',
  },

  facebook: {
    eyebrow: 'Facebook',
    h2: 'Síguenos también en Facebook',
    lead: 'Encontrarás novedades del criadero y fotos de Vanessa y Adele también en la página Russian Blue Cattery Vamiron, CZ.',
    stats: [{ value: '3100+', label: 'seguidores' }],
    cta: 'Seguir en Facebook',
    photoAlt: 'Gata joven de raza azul ruso del criadero VAMIRON, CZ',
  },

  consent: {
    title: 'Cookies',
    text: 'Nos gustaría medir las visitas de forma anónima con Google Analytics para saber qué os interesa de la web. Las cookies de análisis solo se guardan con tu consentimiento. Puedes cambiar tu decisión en cualquier momento al final de la página.',
    accept: 'Permitir análisis',
    reject: 'Rechazar',
  },

  blogPage: {
    read: 'Leer el artículo',
    all: 'Todos los artículos',
    back: 'Volver a todos los artículos',
    published: 'Publicado',
    guideTag: 'Guía',
    breedTag: 'Raza',
    related: 'Más artículos',
    profileTitle: 'Perfil',
    littersTitle: 'Camadas',
    littersLead: (name) => `Todas las camadas que tuvo ${name}. Cada una tiene su propia página con vídeos y tabla de peso.`,
    wp: {
      pc: { title: 'Fondos para ordenador', meta: (n) => `${n} fondos · 1920 × 1080 px (Full HD, 16:9)` },
      mobil: { title: 'Fondos para móvil', meta: (n) => `${n} fondos · 1080 × 1920 px (verticales)` },
      download: 'Descargar',
      downloadAll: 'Descargar todos',
      part: (i, n, from, to) => (n > 1 ? `parte ${i}/${n}, fondos ${from}–${to}` : 'todos los fondos'),
      preview: 'Ver en grande',
      alt: (kind, n) => `Fondo de pantalla con gato azul ruso de VAMIRON, CZ para ${kind === 'pc' ? 'ordenador' : 'móvil'} n.º ${n}`,
    },
  },

  pedigree: {
    more: 'Pedigrí', morePhotos: 'Fotos y pedigrí',
    title: 'Pedigrí',
    lead: 'Diez generaciones de antepasados. Haz clic en un gato para llegar a sus antepasados.',
    titleFn: (name, L, photos) => `${name}, CZ – gato azul ruso, ${photos ? 'fotos y ' : ''}pedigrí, camada ${L} | VAMIRON, CZ`,
    descFn: (name, sire, dam, photos) => `${name}, CZ, azul ruso: ${photos ? 'galería de fotos y ' : ''}pedigrí interactivo de 10 generaciones. Padre: ${sire}; madre: ${dam}.`,
    sexLabel: 'Sexo', sex: { m: 'Macho', f: 'Hembra' },
    lastWeightLabel: (weeks) => `Peso a las ${weeks} semanas`,
    photosTitle: 'Fotos',
    photosLead: 'Haz clic en una foto para ampliarla y guardarla.',
    photosAlt: (name, n) => `${name} Vamiron, CZ – gato azul ruso, foto ${n}`,
    siblings: 'Otros gatitos de esta camada',
    titles: 'Abreviaturas de los títulos: CH campeón, IC campeón internacional, GIC gran campeón internacional, EC campeón de Europa, SC campeón supremo, GC gran campeón, NW ganador nacional, RW ganador regional, DM Distinguished Merit (premio por méritos en la cría).',
    source: 'Fuente: PawPeds',
  },
  litterPage: {
    titleFn: (L, year, names) => `Camada ${L} (${year}) – gatitos azul ruso ${names} | VAMIRON, CZ`,
    descFn: (L, date, n, mother, father, names) =>
      `Camada ${L} de azul ruso del criadero VAMIRON, CZ, nacida el ${date}: ${n} (${names}). Madre: ${mother}; padre: ${father}. Tabla de peso y vídeos semana a semana.`,
    h1Fn: (L) => `Camada ${L}`,
    leadFn: (date, n, mother) => `Camada nacida el ${date}: ${n} de nuestra gata ${mother}. La historia completa, desde el parto hasta la marcha al nuevo hogar.`,
    crumbFn: (L) => `Camada ${L}`,
    kittensNum: count,
    storyTitle: 'La historia de la camada',
    born: 'Nacimiento',
    birthWeight: 'peso al nacer',
    lastWeight: (g, weeks) => `${g} g a las ${weeks} semanas`,
    familyTitle: 'Padres y gatitos',
    parentsTitle: 'Padres',
    kittensTitle: 'Gatitos',
    mother: 'Madre',
    father: 'Padre',
    motherLink: 'Más sobre nuestra gata',
    mainVideoTitle: 'Toda la camada en un vídeo',
    bonusVideoTitle: (L) => `Gatitos de la camada ${L}`,
    factVideos: 'Vídeos',
    parentBorn: (d, sex) => `${sex === 'f' ? 'nacida' : 'nacido'} el ${d}`,
    factBorn: 'Fecha de nacimiento',
    sexes: (m, f) => [m && `${m} ${m === 1 ? 'macho' : 'machos'}`, f && `${f} ${f === 1 ? 'hembra' : 'hembras'}`].filter(Boolean).join(', '),
    weightsTitle: 'Cómo ganaron peso los gatitos',
    weightsLead: 'Pesábamos a los gatitos cada día y, más adelante, cada pocos días. El gráfico muestra el peso en gramos según la edad del gatito.',
    chartHint: 'Cada gatito tiene su propia fila y todas las filas usan la misma escala. Pasa el cursor o toca el gráfico para ver el peso de todos los gatitos ese día.',
    gainTitle: 'Aumento de peso',
    gain: (g, w) => `+${g} g en ${w} semanas`,
    chartHintOne: 'Peso en gramos desde el nacimiento. Pasa el cursor o toca el gráfico para ver el peso de ese día.',
    chartLabelOne: (name) => `Gráfico de peso: ${name}`,
    chartNow: (w, d) => `${w} g · día ${d}`,
    chartLabel: (L) => `Gráfico del aumento de peso de los gatitos de la camada ${L}`,
    axisDays: 'días desde el nacimiento',
    tableToggle: (n) => `Tabla de peso completa (${n} mediciones)`,
    tableDate: 'Fecha',
    videosTitle: 'Vídeos semana a semana',
    videosLead: (n) => `${videos(n)} desde el nacimiento hasta la marcha al nuevo hogar.`,
    videosCount: videos,
    playlist: 'Lista completa en YouTube',
    careTitle: 'Cómo criamos a los gatitos',
    care: [
      'Los gatitos se marchaban a partir de la semana 13 (al extranjero, 3–4 semanas más tarde): vacunados dos veces, desparasitados, socializados, acostumbrados al arenero y al rascador y, sobre todo, muy mimados.',
      'Crecieron en casa, en el día a día de un hogar normal, con especial atención a la limpieza y la higiene. Nunca tuvimos jaulas ni recintos.',
      'Les dábamos pienso de calidad, siempre sin cereales (grain free), latas y sobres con alto contenido en carne, mezclas 100 % de carne y carne deshidratada como premio.',
      'Cada gatito se llevaba a su nuevo hogar un pequeño ajuar: el pienso, las latas y los sobres que ya conocía y consejos para empezar. Seguimos en contacto con los nuevos dueños.',
    ],
    prev: 'Camada anterior',
    next: 'Camada siguiente',
    all: 'Todas las camadas',
    open: 'Abrir la camada',
    soldNote: 'Todos los gatitos de esta camada ya tienen su hogar. ¿Buscas ahora un gatito azul ruso? Te recomendamos este criadero verificado:',
  },

  coop: {
    eyebrow: 'Colaboración',
    h2: 'Presentamos tu marca a nuestros seguidores',
    lead: 'Ya no criamos, pero Vanessa y Adele siguen siendo estrellas de Instagram y YouTube. Publicaremos encantados tu vídeo promocional o un enlace a tu web, escribiremos un artículo recomendando tu producto enlazado con YouTube o grabaremos un reel corto para Instagram.',
    statsTitle: 'Nuestro alcance',
    stats: [
      { value: '22.300+', label: 'seguidores en Instagram', brand: 'instagram' },
      { value: '284.000+', label: 'visualizaciones en YouTube', brand: 'youtube' },
      { value: '3100+', label: 'seguidores en Facebook', brand: 'facebook' },
    ],
    offerTitle: 'Qué ofrecemos',
    offer: [
      'Publicación de tu vídeo promocional en nuestra web',
      'Enlace a tu tienda online o página web',
      'Artículo de recomendación en la web enlazado con YouTube',
      'Reel corto en Instagram con tu producto',
    ],
    partnersTitle: 'Hemos colaborado con',
    cta: 'Escríbenos',
    note: 'Contacta con nosotros por correo electrónico. Solemos responder en unos días.',
    mailSubject: 'Colaboración – ruskamodra.cz',
  },

  faq: {
    eyebrow: 'Preguntas frecuentes',
    h2: 'Qué debes saber antes de comprar un gatito azul ruso',
    items: [
      {
        q: '¿Vendéis vosotros gatitos azul ruso?',
        a: 'No. El criadero VAMIRON, CZ estuvo activo de 2016 a 2022 y nuestras gatas Vanessa y Adele ya están esterilizadas. Dirigimos a los interesados al criadero verificado TASHIDELE, CZ, que cumple las mismas reglas con las que criábamos nosotros.',
      },
      {
        q: '¿Por qué comprar un gatito azul ruso con pedigrí?',
        a: 'El pedigrí FIFe garantiza que el gatito es realmente un azul ruso y que sus padres están registrados y tienen pruebas de salud. Un gatito “sin papeles” solo es más barato en apariencia: el tratamiento de una clamidiosis, por ejemplo, puede superar los 1600 € (unas 40.000 coronas checas).',
      },
      {
        q: '¿Cuánto cuesta un gatito azul ruso?',
        a: 'Cada criadero fija su precio según la camada, los padres y el destino del gatito (cría o mascota). El criadero recomendado te informará directamente de los precios actuales. Un precio sospechosamente bajo es más una señal de alarma que una ventaja.',
      },
      {
        q: '¿A qué edad puedo llevarme el gatito a casa?',
        a: 'Como mínimo a las 12 semanas y, mejor aún, a las 13, cuando ya está vacunado dos veces y es independiente. Los gatitos que viajan al extranjero deben estar vacunados contra la rabia y no pueden salir antes de los 4 meses, con pasaporte europeo.',
      },
      {
        q: '¿Qué debe tener el gatito en el momento de la entrega?',
        a: 'Microchip, pasaporte europeo, dos vacunas y varias desparasitaciones, todo confirmado por el veterinario (sello y firma). Además, el pedigrí FIFe y un contrato de compraventa.',
      },
      {
        q: '¿Qué pruebas de salud deben tener los padres?',
        a: 'Pide pruebas de FIV, FeLV, Chlamydophila, Mycoplasma y Streptococcus canis y, si es posible, también el genotipo Colorpoint C/C. Los resultados debe confirmarlos un veterinario: no basta con un sello con fecha del criador.',
      },
      {
        q: '¿Puedo visitar al gatito antes de reservarlo?',
        a: 'Sí, y deberías hacerlo. Un buen criador te permitirá la visita, preferiblemente después de la primera vacuna (hacia la semana 9). Nunca recojas un gatito en un aparcamiento o una gasolinera. Si el criador se niega a la visita, busca en otro sitio.',
      },
      {
        q: '¿Es el azul ruso adecuado para familias con niños y perro?',
        a: 'Sí. El azul ruso es amistoso, paciente y se lleva muy bien con los perros. Solo le sienta mal un hogar con ruido constante: necesita un lugar tranquilo para descansar.',
      },
      {
        q: '¿Es difícil cuidar un azul ruso?',
        a: 'No, es una de las razas más sanas y casi no necesita mantenimiento. Basta con cepillarlo de vez en cuando durante la muda y darle comida de calidad sin cereales (grain free) con alto contenido en carne.',
      },
    ],
  },

  aboutTeaser: {
    eyebrow: 'Quién está detrás de la web',
    h2: 'VAMIRON, CZ – Vanessa y Adele',
    text: 'Criadero de gatos azul ruso registrado en la FIFe, miembro del club felino de Praga 4. Desde 2016 criamos 8 camadas y grabamos a cada gatito semana a semana. Hoy ayudamos a la gente a encontrar un gatito en los criadores en los que confiamos.',
    cta: 'Nuestra historia',
    profile: 'Perfil completo',
    vanessa: { name: 'Vanessa', meta: 'n. 24/9/2015 · fundadora del criadero', litters: 'Madre de las camadas A, B y D' },
    adele: { name: 'Adele', meta: 'n. 10/2/2017 · de la primera camada de Vanessa', litters: 'Madre de las camadas C, E, F, G y H' },
  },

  // první varovný signál na úvodu, u doporučených stanic i v průvodci koupí
  euPassport: {
    t: 'El gatito no tiene pasaporte europeo.',
    d: 'Lo recomendamos encarecidamente: al criador le cuesta más o menos lo mismo que una cartilla de vacunación normal, facilita los viajes fuera de la República Checa y es mucho más fiable, porque el veterinario debe sellar la página con el número de microchip con una lámina protectora transparente y la etiqueta de la vacuna antirrábica está protegida para que no se pueda despegar, así que estos datos no se pueden modificar sin que se note.',
  },

  guideTeaser: {
    h2: 'Antes de reservar un gatito: 6 señales de alarma',
    items: [
      'El criador no te permite visitar al gatito en persona',
      'Entrega en un aparcamiento, un centro comercial o una gasolinera',
      'Gatito con secreción en los ojos “que se cura con gotas”',
      'Vacunas sin el sello y la firma del veterinario',
      'Gatito de menos de 12 semanas o vacunado solo una vez',
    ],
    cta: 'Guía completa para comprar un gatito',
  },

  guide: {
    checklistTitle: 'Lista de comprobación: qué deben cumplir el gatito y el criador',
    checklist: [
      { t: 'Pedigrí FIFe', d: 'Un gatito con pedigrí de un criadero registrado. Puedes comprobar el pedigrí en la asociación felina.' },
      { t: 'Visita en persona', d: 'Visita al gatito en casa del criador, preferiblemente después de la 1.ª vacuna (hacia la semana 9). Fíjate en la limpieza y en los olores.' },
      { t: 'Pruebas de los padres', d: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis, Colorpoint C/C: confirmadas por el veterinario en el pasaporte europeo o en un documento aparte.' },
      { t: '2 vacunas', d: 'El gatito debe estar vacunado dos veces. No aceptes la promesa de “la primera la pongo yo y la segunda, tú”.' },
      { t: 'Microchip, pasaporte europeo, desparasitación', d: 'Todas las intervenciones confirmadas con el sello y la firma del veterinario.' },
      { t: 'Edad de 12–13 semanas', d: 'Nunca te lleves un gatito antes ni se lo pidas al criador. Al extranjero, solo a partir de los 4 meses, después de la vacuna contra la rabia.' },
      { t: 'Una web clara del criador', d: 'Un buen criadero publica todas sus camadas. No bastan unas fotos bonitas en las redes sociales.' },
      { t: 'Conocer a los padres', d: 'Pide conocer a la madre y también al macho, si vive en el criadero. El macho debe vivir en un entorno digno.' },
    ],
    redFlagsTitle: 'Señales de alarma: mejor márchate',
    redFlags: [
      'Secreción en los ojos “que se quita con gotas”. El tratamiento de la clamidiosis puede superar los 1600 € y la enfermedad puede ser mortal.',
      'Entrega en un aparcamiento, una gasolinera o “en algún sitio junto al bosque”.',
      'Excusas para que no puedas visitar al gatito o “mejor te lo llevamos nosotros”.',
      'Pruebas documentadas solo con un sello con fecha, sin la firma del veterinario.',
      'La afirmación “tenemos una cría cerrada, no necesitamos pruebas”.',
      'Descuento en un gatito con pedigrí por “un pequeño defecto en los ojos”.',
    ],
    svsTitle: 'Recomendaciones oficiales de la Administración Veterinaria Estatal checa',
    svsText: 'La Administración Veterinaria Estatal de la República Checa ha publicado consejos claros para comprar animales por internet y por anuncios (en checo). Recomendamos leerlos antes de reservar.',
    svsLinks: [
      { label: 'Recomendaciones para comprar gatos, no solo por internet (en checo)', url: svsAdvice },
      { label: 'Nueve consejos para comprar un gato por anuncio (en checo)', url: svsNine },
    ],
    nutritionTitle: 'Alimentación en el nuevo hogar',
    nutritionText: 'El azul ruso puede ser sensible a una comida inadecuada. A nosotros nos funcionó una dieta variada sin cereales:',
    nutrition: [
      'pienso GRAIN FREE con más de un 50 % de carne deshidratada y conservantes naturales',
      'latas y sobres con alto contenido en carne',
      'mezclas de calidad 100 % de carne',
      'carne deshidratada como premio',
    ],
  },

  breed: {
    sections: [
      {
        h2: 'Carácter: fidelidad para siempre',
        p: [
          'El azul ruso tiene un carácter muy especial: es amistoso, bondadoso y está muy unido a su persona. Le encanta tu compañía y sentarse en tu regazo, pero nunca es pesado.',
          'En muchas cosas recuerda a un perro: aprende a traer un juguete, te sigue de una habitación a otra y participa en todo lo que haces. Con los desconocidos es reservado al principio.',
          'Alterna la actividad con la calma: es juguetón incluso de adulto, pero nunca alborota. Le gustan la tranquilidad y el descanso, así que no encaja en un hogar siempre ruidoso.',
        ],
      },
      {
        h2: 'Niños, perros y otros animales',
        p: [
          'Se lleva de maravilla con los niños, siempre que respeten su descanso. Los perros no son problema: en una familia con un perro grande a menudo incluso “toma el mando”.',
          'Un gatito bien socializado, acostumbrado a los ruidos de la casa y a las visitas, se adapta a su nuevo hogar en pocos días.',
        ],
      },
      {
        h2: 'Aspecto y cuidados',
        p: [
          'Pelaje doble, corto y denso, de color azul plateado con su brillo típico, ojos verde esmeralda y un cuerpo elegante y esbelto. Los gatitos nacen con un ligero dibujo (sobre todo en la cola) que desaparece al llegar a la edad adulta.',
          'El azul ruso es una de las razas más sanas, sin defectos genéticos destacables. Apenas necesita cuidados: durante la muda ayuda un cepillado de vez en cuando.',
        ],
      },
      {
        h2: 'Una madre excepcional',
        p: [
          'Cuida de sus gatitos con una dedicación enorme. Los primeros días después del parto solo deja que se acerquen sus personas más próximas: es justo lo que puedes ver en los vídeos de las camadas A–H en nuestro canal de YouTube.',
        ],
      },
      {
        h2: 'Historia de la raza',
        p: [
          'Se considera que el azul ruso procede del norte de Rusia, Noruega y Finlandia, de ahí su antiguo nombre de “gato de Arcángel”. Según la tradición, los vikingos los llevaban en sus barcos para cazar roedores y así llegaron a Inglaterra, España y Malta.',
          'Los azules rusos eran muy apreciados en la corte de los zares: se cuenta que podían dormir en las camas de los hijos del zar para ahuyentar a los malos espíritus. Hacia 1860 los marineros los llevaron a Inglaterra y en 1875 se presentaron por primera vez en una exposición en Londres.',
        ],
      },
    ],
    statsTitle: 'Gatitos azul ruso nacidos en la República Checa (libro de orígenes)',
    stats: breedStats,
    statsNote: 'El interés por la raza crece: los buenos gatitos suelen reservarse con antelación.',
  },

  about: {
    sections: [
      {
        h2: 'Cómo empezó todo',
        p: [
          'Fundamos el criadero VAMIRON, CZ en 2016 con nuestra primera gata reproductora, Vanessa. La segunda fue Adele, de la primera camada. El criadero está registrado en la organización internacional <strong>FIFe</strong> y somos miembros del club felino de Praga 4.',
          'Criamos únicamente gatitos con pedigrí. Cada gatito se vacunó con Purevax RCPCh, llevaba microchip, se desparasitó 4 veces y dejó nuestra casa a las 13 semanas.',
        ],
      },
      {
        h2: 'Una socialización que importa',
        p: [
          'Desde muy pequeños preparábamos a los gatitos para la vida real: cada día les poníamos sonidos de socialización, como gritos de niños, la aspiradora, una tormenta o el motor de un coche. Así el gatito no se asusta en su nuevo hogar y también lleva bien un viaje a la casa de campo.',
          'Nos visitaba con regularidad nuestro “club de fans” infantil, así que los gatitos estaban acostumbrados al trato con niños.',
        ],
      },
      {
        h2: 'Por qué hoy recomendamos otro criadero',
        p: [
          'Vanessa y Adele terminaron su carrera de cría con honores y están esterilizadas. Por supuesto, siguen siendo parte de nuestra familia: no cambiamos de gatas como de adornos de temporada.',
          'Pero sigue habiendo mucha gente que busca un gatito. Por eso elegimos el criadero TASHIDELE, CZ, que trabaja con reglas igual de estrictas, y allí dirigimos a quien busca un gatito sano y bien socializado.',
        ],
      },
    ],
    cats: [
      {
        img: 'vanessa-ruska-modra',
        article: 'vanessa-ruska-modra-kocka',
        name: 'Vanessa ❤️',
        facts: ['Nacida el 24/9/2015', 'Fundadora del criadero', 'Madre de las camadas A, B y D', 'Pedigrí FIFe, más de 10 generaciones', 'Peso: 2,9 kg'],
        text: 'Mimosa y juguetona, le encanta traer su ratoncito de juguete. Le gusta observar la calle desde el alféizar y por la noche duerme sobre el edredón. Madre ejemplar y cariñosa de las camadas A, B y D.',
      },
      {
        img: 'adele-ruska-modra',
        article: 'adele-vamiron-ruska-modra-kocka',
        name: 'Adele ❤️',
        facts: ['Nacida el 10/2/2017', 'De la primera camada de Vanessa', 'Madre de las camadas C, E, F, G y H', 'Peso: 3,3 kg'],
        text: 'La rebelde entre sus hermanos y la organizadora de todas las travesuras. Con temperamento, pero de carácter muy dulce y mimoso: ni rencorosa ni mala.',
      },
    ],
    healthTitle: 'Pruebas de salud de nuestras gatas',
    health: healthTests,
    mediaTitle: 'Han escrito sobre nosotros',
    mediaText: 'En enero de 2018, la redacción del portal checo iDNES.cz (sección Hobby) nos pidió una entrevista sobre la cría de gatos azul ruso en Praga.',
    mediaLink: 'El azul ruso. Una zarina elegante de ojos verdes que casi no suelta pelo (en checo)',
    mediaUrl: idnesUrl,
    profileLink: 'Perfil completo',
    articlesTitle: 'Artículos',
    articlesText: 'Consejos para comprar un gatito, cuidados, socialización, carácter e historia de la raza y fondos de pantalla para descargar.',
    contactTitle: 'Contacto',
    contactText: '',
  },

  footer: {
    about: 'Criadero de gatos azul ruso registrado en la FIFe, Praga. Criador: Miroslav Čech.',
    catteriesTitle: 'Dónde comprar un gatito',
    linksTitle: 'Web',
    followTitle: 'Síguenos',
    coopLink: 'Colaboración para marcas',
    privacy: 'Las cookies de análisis (Google Analytics) solo se guardan con tu consentimiento. Los vídeos de YouTube se cargan solo después de hacer clic.',
    cookieSettings: 'Configurar cookies',
    rights: 'Todos los derechos reservados.',
    eyesLabel: 'La gatita sigue tu cursor',
  },

  images: {
    'kotatka-ruska-modra-hero': 'Cuatro gatitos azul ruso de ojos verdes',
    'kotatka-v-pelisku': 'Camada de gatitos azul ruso acurrucados en su camita',
    'vanessa-ruska-modra': 'Vanessa – gata azul ruso de ojos verdes, fundadora del criadero VAMIRON, CZ',
    'adele-ruska-modra': 'Adele – gata azul ruso sobre una manta rosa',
    'ruska-modra-zelene-oci': 'Primer plano de un gato azul ruso con ojos verde esmeralda',
    'spici-ruska-modra-s-kotetem': 'Gata azul ruso durmiendo con su gatito',
    'kote-s-detmi-socializace': 'Gatito azul ruso jugando con un niño – socialización en familia',
    'ruska-modra-vanoce': 'Gato azul ruso bajo el árbol de Navidad',
    'ruska-modra-portret': 'Gato azul ruso con un pañuelo rojo',
    'kotatka-v-kosiku': 'Tres gatitos azul ruso en su camita – camada A',
    'kotatka-s-obojky': 'Dos gatitos azul ruso con collares de colores',
    'tri-kotatka-ruske-modre': 'Tres gatitos azul ruso pequeños uno al lado del otro',
    'kotatka-na-dece': 'Gatitos azul ruso sobre una manta suave',
    'kotatka-na-skrabadle': 'Gatitos azul ruso curiosos en el rascador',
    'ruska-modra-na-cervenem': 'Primer plano de la cara de un gato azul ruso de ojos verdes',
  },

  schema: {
    orgDescription: 'Criadero de gatos azul ruso registrado en la FIFe (Praga, 2016–2022). Portal informativo y recomendación de un criadero verificado.',
    itemListName: 'Criadero recomendado de gatos azul ruso',
    breed: 'Azul ruso',
  },
};
