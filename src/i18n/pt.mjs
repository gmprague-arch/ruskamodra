// =============================================================
//  PORTUGUÊS (/pt/…) – evropská portugalština
//  Lokalizovaný překlad cs.mjs – klíčová slova podle toho, jak se hledá portugalsky
//  („gato azul russo“, „gatinhos azul russo“, „gatil azul russo“).
// =============================================================
import { breedStats, healthTests, idnesUrl, svsAdvice, svsNine } from './shared.mjs';

const count = (n) => (n === 1 ? '1 gatinho' : `${n} gatinhos`);
const videos = (n) => (n === 1 ? '1 vídeo' : `${n} vídeos`);

export default {
  brandLong: 'VAMIRON, CZ – gato azul russo',
  lang: 'pt',
  dir: 'ltr',

  pages: {
    home: {
      title: 'Gatinhos azul russo – gatil recomendado | VAMIRON, CZ',
      description:
        'Procura um gatinho azul russo com pedigree? Recomendamos o gatil checo verificado TASHIDELE, CZ: pais com testes de saúde, socialização em família e cuidados veterinários completos. Conselhos de criadores e vídeos.',
      navLabel: 'Início',
      crumb: 'Início',
    },
    catteries: {
      title: 'Gatil de gatos azul russo – verificado e recomendado | VAMIRON, CZ',
      description:
        'Gatil verificado de gatos azul russo com pedigree FIFe. Onde comprar sem riscos um gatinho azul russo saudável: TASHIDELE, CZ.',
      navLabel: 'Gatil recomendado',
      crumb: 'Gatil recomendado',
      h1: 'Gatil de gatos azul russo verificado e recomendado',
      lead:
        'Nós já não criamos: as nossas gatas Vanessa e Adele gozam de uma merecida reforma. Por isso escolhemos o gatil TASHIDELE, CZ, ao qual confiaríamos sem hesitar o nosso próprio gatinho.',
    },
    guide: {
      title: 'Como comprar um gatinho azul russo – guia passo a passo de um criador',
      description:
        'A que deve prestar atenção ao comprar um gato azul russo: pedigree, testes de saúde dos pais, vacinas, passaporte europeu, idade de entrega e sinais de anúncios fraudulentos.',
      navLabel: 'Como comprar um gatinho',
      crumb: 'Como comprar um gatinho',
      h1: 'Como comprar um gatinho azul russo saudável',
      lead:
        'Em 6 anos de criação e 8 ninhadas vimos o que funciona e onde os novos donos mais vezes se enganam. Aqui tem a nossa lista de verificação prática.',
    },
    breed: {
      title: 'Gato azul russo – temperamento, aspeto, cuidados e história da raça',
      description:
        'Como é o gato azul russo? Fiel, silencioso, inteligente e quase sem manutenção. Temperamento, convivência com crianças e cães, cuidados, alimentação e história da raça, contados por um criador.',
      navLabel: 'Temperamento da raça',
      crumb: 'Temperamento do azul russo',
      h1: 'Gato azul russo: temperamento, aspeto e cuidados',
      lead:
        'Olhos esmeralda, pelo azul-prateado e um temperamento que em muito faz lembrar o de um cão. Porque se vai apaixonar pelo azul russo e para quem é indicado.',
    },
    litters: {
      title: 'Ninhadas de azul russo A–H – nomes, pesos e vídeos | VAMIRON, CZ',
      description:
        'As 8 ninhadas de azul russo do gatil VAMIRON, CZ (2017–2022): 28 gatinhos com os seus nomes, pais, tabelas de peso desde o nascimento e vídeos semana a semana.',
      navLabel: 'As nossas ninhadas',
      crumb: 'Ninhadas',
      h1: 'As nossas ninhadas A–H',
      lead:
        'Entre 2017 e 2022 nasceram em nossa casa 28 gatinhos azul russo em 8 ninhadas. Para cada uma encontra a história do parto, os nomes dos gatinhos, os pais, a tabela de peso diária e os vídeos semana a semana.',
    },
    about: {
      title: 'Sobre nós – VAMIRON, CZ, gatil de azul russo em Praga',
      description:
        'VAMIRON, CZ: gatil de gatos azul russo registado na FIFe, Praga, 2016–2022. A história da Vanessa e da Adele, 8 ninhadas e centenas de vídeos no YouTube.',
      navLabel: 'Sobre nós',
      crumb: 'Sobre nós',
      h1: 'VAMIRON, CZ – a história da Vanessa e da Adele',
      lead:
        'Gatil de gatos azul russo registado na FIFe. Entre 2016 e 2022 criámos 8 ninhadas e filmámos cada gatinho semana a semana.',
    },
    blog: {
      title: 'Artigos sobre o gato azul russo – temperamento, cuidados, compra | VAMIRON, CZ',
      description:
        'Artigos do gatil VAMIRON, CZ: como comprar um gatinho azul russo com pedigree, socialização, temperamento e história da raça, Vanessa e Adele e a entrevista para o iDNES.cz.',
      navLabel: 'Artigos',
      crumb: 'Artigos',
      h1: 'Artigos sobre o gato azul russo',
      lead: 'Conselhos para comprar um gatinho, cuidados e socialização, temperamento e história da raça e as histórias das nossas gatas.',
    },
    notFound: {
      title: 'Página não encontrada | VAMIRON, CZ',
      description: 'Esta página não existe.',
      h1: 'Esta página foi dar uma volta',
      lead: 'Como um gatinho a explorar o mundo. Volte à página inicial ou vá diretamente para o gatil recomendado.',
      cta: 'Voltar ao início',
    },
  },

  ui: {
    skip: 'Saltar para o conteúdo',
    menu: 'Menu',
    mainNav: 'Navegação principal',
    verified: 'Verificado',
    close: 'Fechar',
    language: 'Idioma',
    upcoming: 'em breve',
    breadcrumbs: 'Caminho de navegação',
    externalNote: '(abre numa nova janela)',
    playVideo: 'Reproduzir vídeo',
    prev: 'Foto anterior',
    next: 'Foto seguinte',
    openPhoto: 'Ampliar foto',
    headerCta: 'Gatil verificado',
    emailLabel: 'Escrever um e-mail',
    emailNoJs: 'info [arroba] ruskamodra [ponto] cz',
    readMore: 'Ler mais',
    backToTop: 'Voltar ao topo',
    coopNav: 'Parcerias',
    allLitters: 'Todas as ninhadas',
    download: 'Transferir',
  },

  ctaBar: {
    text: 'Procura um gatinho azul russo?',
    button: 'Gatil recomendado',
  },

  hero: {
    eyebrow: 'Gato azul russo · conselhos e recomendações',
    h1: 'Gatinhos azul russo <span class="grad">saudáveis, meigos e com pedigree</span>',
    lead:
      'Nós já não criamos. Os gatinhos com pedigree são vendidos pelo gatil que recomendamos, TASHIDELE, CZ. Aqui pode ver como crescem, semana a semana, os gatinhos de olhos esmeralda e pelo prateado.',
    ctaPrimary: 'Onde comprar um gatinho',
    ctaSecondary: 'Gatinhos semana a semana',
    videoTitle: 'Como crescem os gatinhos azul russo',
    videoSub: '14 semanas em 5 minutos',
    quickTitle: 'Contacto rápido com o gatil recomendado:',
    imageAlt: 'Quatro gatinhos azul russo de olhos verdes lado a lado',
    trust: [
      { value: '22.100+', label: 'seguidores no Instagram', brand: 'instagram' },
      { value: '284.000+', label: 'visualizações no YouTube', brand: 'youtube' },
      { value: '3.100+', label: 'seguidores no Facebook', brand: 'facebook' },
    ],
    badgeViews: 'visualizações',
    badgeLabel: 'vídeo de gatinhos mais visto',
  },

  promo: {
    eyebrow: 'O vídeo mais visto',
    h2: 'Como crescem os gatinhos azul russo: 14 semanas em 5 minutos',
    lead: 'O vídeo que já foi visto mais de 114.000 vezes. Dos primeiros passos inseguros até ao dia em que os gatinhos partem para o novo lar.',
    views: (n) => `${n} visualizações`,
    cta: 'Quero um gatinho assim',
    ctaYt: 'Subscrever o canal',
  },

  litters: {
    eyebrow: 'Gatinhos semana a semana',
    h2: '8 ninhadas filmadas semana a semana',
    lead: 'Filmámos cada ninhada desde o nascimento até à partida para o novo lar. Escolha uma ninhada e veja os gatinhos a crescer, a brincar e a descobrir o mundo.',
    litter: 'Ninhada',
    mother: 'mãe',
    kittens: count,
    watch: 'Ver a ninhada no YouTube',
    open: 'Reproduzir a playlist',
    catsPlaylist: 'Vídeos com a Vanessa e a Adele',
    more: 'Todos os vídeos no YouTube',
  },

  why: {
    eyebrow: 'Porquê através de nós',
    h2: 'Verificámos o gatil recomendado segundo 4 regras',
    items: [
      { icon: 'pedigree', title: 'Pedigree FIFe', text: 'Um gatinho com pedigree tem antepassados conhecidos e pais com a saúde comprovada. Sem pedigree, compra às cegas.' },
      { icon: 'health', title: 'Testes veterinários dos pais', text: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis: com carimbo e assinatura.' },
      { icon: 'social', title: 'Socialização em família', text: 'Os gatinhos crescem em casa, não numa gaiola. Conhecem crianças, o aspirador e as viagens de carro.' },
      { icon: 'vet', title: 'Cuidados veterinários completos', text: 'Microchip, passaporte europeu, 2 vacinas e várias desparasitações. Entrega a partir das 12–13 semanas.' },
    ],
  },

  catteries: {
    map: {
      h: 'Onde fica o gatil',
      aria: 'Mapa da Chéquia com o gatil recomendado. Clique no gatil para abrir o respetivo site.',
      caption: 'O gatil TASHIDELE, CZ fica na aldeia de Chleny, na região de Hradec Králové. As grandes cidades servem apenas de orientação.',
      hint: 'Clique na gatinha no mapa e vai diretamente para o site do gatil.',
      cities: { praha: 'Praga', brno: 'Brno', ostrava: 'Ostrava', plzen: 'Pilsen', liberec: 'Liberec', pardubice: 'Pardubice', kv: 'Karlovy Vary', cb: 'České Budějovice' },
    },
    eyebrow: 'Recomendamos',
    h2: 'Gatil verificado e recomendado',
    lead: 'Um gatil ao qual confiaríamos o nosso próprio gatinho. Escreva diretamente: quem responde é a criadora, não um intermediário.',
    region: 'Chéquia',
    cta: { web: 'Contactar o gatil', facebook: 'Escrever no Facebook', instagram: 'Escrever no Instagram' },
    badges: {
      pedigree: 'Pedigree FIFe',
      health: 'Testes de saúde dos pais',
      social: 'Socialização em família',
      vet: 'Vacinas, microchip, passaporte europeu',
    },
    items: {
      tashidele: {
        tagline: 'Gatil registado de gatos azul russo',
        text: 'A criadora terá todo o gosto em mostrar-lhe os gatinhos pessoalmente e em explicar-lhe tudo o que é necessário para a reserva. Mesmo que agora não haja gatinhos disponíveis, pode reservar um da próxima ninhada.',
      },
    },
    note: '',
    allLink: 'Todas as informações sobre o gatil',
  },

  recBar: {
    title: 'Quer um gatinho assim em casa?',
    text: 'Escreva diretamente ao gatil que recomendamos. A criadora terá todo o gosto em mostrar-lhe os gatinhos e em aconselhá-lo.',
  },

  breedTeaser: {
    eyebrow: 'O temperamento em poucas palavras',
    h2: 'Porque se vai apaixonar pelo azul russo',
    lead: 'Fiel como um cão, silencioso como uma sombra e brincalhão mesmo em adulto. Ideal para viver num apartamento e para famílias com crianças.',
    traits: [
      { label: 'Ligação à família', value: 5 },
      { label: 'Vontade de brincar', value: 4 },
      { label: 'Convivência com crianças', value: 4 },
      { label: 'Convivência com cães', value: 4 },
      { label: 'Cuidados com o pelo', value: 1 },
      { label: 'Nível de ruído', value: 1 },
    ],
    scale: 'de 5',
    cta: 'Guia completo da raça',
  },

  gallery: {
    eyebrow: 'Galeria',
    h2: 'Gatinhos que lhe vão roubar o coração',
    lead: 'Pequenas bolinhas prateadas de olhos verdes e as suas mães, a Vanessa e a Adele. Clique para ampliar e percorra as fotos com as setas.',
  },

  youtube: {
    eyebrow: 'YouTube',
    h2: 'Os vídeos mais vistos do nosso canal',
    lead: 'Os seis vídeos mais vistos no YouTube. Vai ver como deve ser um gatinho azul russo saudável e bem socializado, e também um exemplar adulto.',
    viewsBanner: (n) => `${n} visualizações dos nossos vídeos`,
    views: (n) => `${n} visualizações`,
    stats: [
      { value: '284.000+', label: 'visualizações' },
      { value: '800+', label: 'subscritores' },
      { value: '8', label: 'ninhadas A–H' },
    ],
    cta: 'Subscrever no YouTube',
    privacy: 'O vídeo só é carregado a partir de youtube-nocookie.com depois de clicar.',
  },

  instagram: {
    eyebrow: 'Instagram',
    h2: 'Siga a Vanessa e a Adele no Instagram',
    lead: 'Mais de 22.100 pessoas seguem @vanesska_cat. Fotos diárias, reels e momentos felinos.',
    stats: [
      { value: '22.100+', label: 'seguidores' },
      { value: '1.565+', label: 'publicações' },
    ],
    cta: 'Seguir no Instagram',
    fallbackAlt: 'Foto de um gato azul russo – abrir o perfil @vanesska_cat no Instagram',
  },

  facebook: {
    eyebrow: 'Facebook',
    h2: 'Siga-nos também no Facebook',
    lead: 'Encontra novidades do gatil e fotos da Vanessa e da Adele também na página Russian Blue Cattery Vamiron, CZ.',
    stats: [{ value: '3.100+', label: 'seguidores' }],
    cta: 'Seguir no Facebook',
    photoAlt: 'Gata jovem de raça azul russo do gatil VAMIRON, CZ',
  },

  consent: {
    title: 'Cookies',
    text: 'Gostaríamos de medir as visitas de forma anónima com o Google Analytics, para sabermos o que lhe interessa no site. Os cookies analíticos só são guardados com o seu consentimento. Pode alterar a sua decisão a qualquer momento no fundo da página.',
    accept: 'Permitir análise',
    reject: 'Recusar',
  },

  blogPage: {
    read: 'Ler o artigo',
    all: 'Todos os artigos',
    back: 'Voltar a todos os artigos',
    published: 'Publicado',
    guideTag: 'Guia',
    breedTag: 'Raça',
    related: 'Mais artigos',
    profileTitle: 'Perfil',
    littersTitle: 'Ninhadas',
    littersLead: (name) => `Todas as ninhadas que a ${name} teve. Cada uma tem a sua própria página com vídeos e tabela de peso.`,
    wp: {
      pc: { title: 'Fundos para computador', meta: (n) => `${n} fundos · 1920 × 1080 px (Full HD, 16:9)` },
      mobil: { title: 'Fundos para telemóvel', meta: (n) => `${n} fundos · 1080 × 1920 px (verticais)` },
      download: 'Transferir',
      downloadAll: 'Transferir todos',
      part: (i, n, from, to) => (n > 1 ? `parte ${i}/${n}, fundos ${from}–${to}` : 'todos os fundos'),
      preview: 'Ver em grande',
      alt: (kind, n) => `Fundo de ecrã com gato azul russo da VAMIRON, CZ para ${kind === 'pc' ? 'computador' : 'telemóvel'} n.º ${n}`,
    },
  },

  pedigree: {
    more: 'Pedigree', morePhotos: 'Fotos e pedigree',
    title: 'Pedigree',
    lead: 'Dez gerações de antepassados. Clique num gato para ver os seus antepassados.',
    titleFn: (name, L, photos) => `${name}, CZ – gato azul russo, ${photos ? 'fotos e ' : ''}pedigree, ninhada ${L} | VAMIRON, CZ`,
    descFn: (name, sire, dam, photos) => `${name}, CZ, azul russo: ${photos ? 'galeria de fotos e ' : ''}pedigree interativo de 10 gerações. Pai: ${sire}; mãe: ${dam}.`,
    sexLabel: 'Sexo', sex: { m: 'Macho', f: 'Fêmea' },
    lastWeightLabel: (weeks) => `Peso às ${weeks} semanas`,
    photosTitle: 'Fotos',
    photosLead: 'Clique numa foto para a ampliar e guardar.',
    photosAlt: (name, n) => `${name} Vamiron, CZ – gato azul russo, foto ${n}`,
    siblings: 'Outros gatinhos desta ninhada',
    titles: 'Abreviaturas dos títulos: CH campeão, IC campeão internacional, GIC grande campeão internacional, EC campeão da Europa, SC campeão supremo, GC grande campeão, NW vencedor nacional, RW vencedor regional, DM Distinguished Merit (prémio de mérito na criação).',
    source: 'Fonte: PawPeds',
  },
  litterPage: {
    titleFn: (L, year, names) => `Ninhada ${L} (${year}) – gatinhos azul russo ${names} | VAMIRON, CZ`,
    descFn: (L, date, n, mother, father, names) =>
      `Ninhada ${L} de azul russo do gatil VAMIRON, CZ, nascida a ${date}: ${n} (${names}). Mãe: ${mother}; pai: ${father}. Tabela de peso e vídeos semana a semana.`,
    h1Fn: (L) => `Ninhada ${L}`,
    leadFn: (date, n, mother) => `Ninhada nascida a ${date}: ${n} da nossa gata ${mother}. A história completa, do parto à partida para o novo lar.`,
    crumbFn: (L) => `Ninhada ${L}`,
    kittensNum: count,
    storyTitle: 'A história da ninhada',
    born: 'Nascimento',
    birthWeight: 'peso à nascença',
    lastWeight: (g, weeks) => `${g} g às ${weeks} semanas`,
    familyTitle: 'Pais e gatinhos',
    parentsTitle: 'Pais',
    kittensTitle: 'Gatinhos',
    mother: 'Mãe',
    father: 'Pai',
    motherLink: 'Mais sobre a nossa gata',
    mainVideoTitle: 'Toda a ninhada num só vídeo',
    bonusVideoTitle: (L) => `Gatinhos da ninhada ${L}`,
    factVideos: 'Vídeos',
    parentBorn: (d, sex) => `${sex === 'f' ? 'nascida' : 'nascido'} a ${d}`,
    factBorn: 'Data de nascimento',
    sexes: (m, f) => [m && `${m} ${m === 1 ? 'macho' : 'machos'}`, f && `${f} ${f === 1 ? 'fêmea' : 'fêmeas'}`].filter(Boolean).join(', '),
    weightsTitle: 'Como os gatinhos ganharam peso',
    weightsLead: 'Pesávamos os gatinhos todos os dias e, mais tarde, de poucos em poucos dias. O gráfico mostra o peso em gramas consoante a idade do gatinho.',
    chartHint: 'Cada gatinho tem a sua própria linha e todas usam a mesma escala. Passe o cursor ou toque no gráfico para ver o peso de todos os gatinhos nesse dia.',
    gainTitle: 'Aumento de peso',
    gain: (g, w) => `+${g} g em ${w} semanas`,
    chartHintOne: 'Peso em gramas desde o nascimento. Passe o cursor ou toque no gráfico para ver o peso nesse dia.',
    chartLabelOne: (name) => `Gráfico de peso: ${name}`,
    chartNow: (w, d) => `${w} g · dia ${d}`,
    chartLabel: (L) => `Gráfico do aumento de peso dos gatinhos da ninhada ${L}`,
    axisDays: 'dias desde o nascimento',
    tableToggle: (n) => `Tabela de peso completa (${n} medições)`,
    tableDate: 'Data',
    videosTitle: 'Vídeos semana a semana',
    videosLead: (n) => `${videos(n)} desde o nascimento até à partida para o novo lar.`,
    videosCount: videos,
    playlist: 'Playlist completa no YouTube',
    careTitle: 'Como criámos os gatinhos',
    care: [
      'Os gatinhos partiam a partir da 13.ª semana (para o estrangeiro, 3–4 semanas mais tarde): vacinados duas vezes, desparasitados, socializados, habituados à caixa de areia e ao arranhador e, sobretudo, muito mimados.',
      'Cresceram em casa, no dia a dia de um lar normal, com especial atenção à limpeza e à higiene. Nunca tivemos gaiolas nem recintos fechados.',
      'Dávamos ração de qualidade, sempre sem cereais (grain free), latas e saquetas com elevado teor de carne, misturas 100% de carne e carne seca como guloseima.',
      'Cada gatinho levava para o novo lar um pequeno enxoval: a ração, as latas e as saquetas que já conhecia e conselhos para começar. Mantivemos o contacto com os novos donos.',
    ],
    prev: 'Ninhada anterior',
    next: 'Ninhada seguinte',
    all: 'Todas as ninhadas',
    open: 'Abrir a ninhada',
    soldNote: 'Todos os gatinhos desta ninhada já têm o seu lar. Procura agora um gatinho azul russo? Recomendamos este gatil verificado:',
  },

  coop: {
    eyebrow: 'Parcerias',
    h2: 'Apresentamos a sua marca aos nossos seguidores',
    lead: 'Já não criamos, mas a Vanessa e a Adele continuam a ser estrelas do Instagram e do YouTube. Teremos todo o gosto em publicar o seu vídeo promocional ou uma ligação para o seu site, em escrever um artigo a recomendar o seu produto, ligado ao YouTube, ou em gravar um reel curto para o Instagram.',
    statsTitle: 'O nosso alcance',
    stats: [
      { value: '22.100+', label: 'seguidores no Instagram', brand: 'instagram' },
      { value: '284.000+', label: 'visualizações no YouTube', brand: 'youtube' },
      { value: '3.100+', label: 'seguidores no Facebook', brand: 'facebook' },
    ],
    offerTitle: 'O que oferecemos',
    offer: [
      'Publicação do seu vídeo promocional no nosso site',
      'Ligação para a sua loja online ou site',
      'Artigo de recomendação no site, ligado ao YouTube',
      'Reel curto no Instagram com o seu produto',
    ],
    partnersTitle: 'Já colaborámos com',
    cta: 'Escreva-nos',
    note: 'Contacte-nos por e-mail. Costumamos responder dentro de poucos dias.',
    mailSubject: 'Parceria – ruskamodra.cz',
  },

  faq: {
    eyebrow: 'Perguntas frequentes',
    h2: 'O que deve saber antes de comprar um gatinho azul russo',
    items: [
      {
        q: 'São vocês que vendem gatinhos azul russo?',
        a: 'Não. O gatil VAMIRON, CZ esteve ativo de 2016 a 2022 e as nossas gatas Vanessa e Adele já estão esterilizadas. Encaminhamos os interessados para o gatil verificado TASHIDELE, CZ, que cumpre as mesmas regras com que nós criávamos.',
      },
      {
        q: 'Porque devo comprar um gatinho azul russo com pedigree?',
        a: 'O pedigree FIFe garante que o gatinho é mesmo um azul russo e que os pais estão registados e testados. Um gatinho “sem papéis” só é mais barato na aparência: o tratamento de uma clamidiose, por exemplo, pode custar mais de 1600 € (cerca de 40.000 coroas checas).',
      },
      {
        q: 'Quanto custa um gatinho azul russo?',
        a: 'Cada gatil define o seu próprio preço, consoante a ninhada, os pais e o destino do gatinho (criação ou companhia). O gatil recomendado informa-o diretamente dos preços atuais. Um preço suspeitamente baixo é mais um sinal de alerta do que uma vantagem.',
      },
      {
        q: 'Com que idade posso levar o gatinho para casa?',
        a: 'No mínimo às 12 semanas e, de preferência, às 13, quando já está vacinado duas vezes e é independente. Os gatinhos que viajam para o estrangeiro têm de estar vacinados contra a raiva e só podem partir a partir dos 4 meses, com passaporte europeu.',
      },
      {
        q: 'O que deve ter o gatinho no momento da entrega?',
        a: 'Microchip, passaporte europeu, duas vacinas e várias desparasitações, tudo confirmado pelo veterinário (carimbo e assinatura). E ainda o pedigree FIFe e um contrato de compra e venda.',
      },
      {
        q: 'Que testes de saúde devem ter os pais dos gatinhos?',
        a: 'Peça testes de FIV, FeLV, Chlamydophila, Mycoplasma e Streptococcus canis e, se possível, também o genótipo Colorpoint C/C. Os resultados devem ser confirmados por um veterinário: não basta um carimbo com data do criador.',
      },
      {
        q: 'Posso visitar o gatinho antes de o reservar?',
        a: 'Sim, e deve fazê-lo. Um bom criador permite a visita, de preferência depois da primeira vacina (por volta da 9.ª semana). Nunca vá buscar um gatinho a um parque de estacionamento ou a uma bomba de gasolina. Se o criador recusar a visita, procure noutro lado.',
      },
      {
        q: 'O azul russo é indicado para famílias com crianças e cão?',
        a: 'Sim. O azul russo é amigável, paciente e dá-se muito bem com cães. Só não lhe convém uma casa com barulho constante: precisa de um sítio calmo para descansar.',
      },
      {
        q: 'O azul russo dá muito trabalho?',
        a: 'Não, é uma das raças mais saudáveis e quase não exige manutenção. Basta escová-lo de vez em quando na muda do pelo e dar-lhe comida de qualidade sem cereais (grain free), com elevado teor de carne.',
      },
    ],
  },

  aboutTeaser: {
    eyebrow: 'Quem está por trás do site',
    h2: 'VAMIRON, CZ – Vanessa e Adele',
    text: 'Gatil de gatos azul russo registado na FIFe, membro do clube felino de Praga 4. Desde 2016 criámos 8 ninhadas e filmámos cada gatinho semana a semana. Hoje ajudamos as pessoas a encontrar um gatinho junto dos criadores em quem confiamos.',
    cta: 'A nossa história',
    profile: 'Perfil completo',
    vanessa: { name: 'Vanessa', meta: 'n. 24/09/2015 · fundadora do gatil', litters: 'Mãe das ninhadas A, B e D' },
    adele: { name: 'Adele', meta: 'n. 10/02/2017 · da primeira ninhada da Vanessa', litters: 'Mãe das ninhadas C, E, F, G e H' },
  },

  // první varovný signál na úvodu, u doporučených stanic i v průvodci koupí
  euPassport: {
    t: 'O gatinho não tem passaporte europeu.',
    d: 'Recomendamo-lo vivamente: ao criador custa mais ou menos o mesmo que um boletim de vacinas normal, facilita as viagens para fora da República Checa e é muito mais fiável, porque o veterinário tem de selar a página com o número do microchip com uma película protetora transparente e a etiqueta da vacina contra a raiva está protegida contra a remoção, pelo que estes dados não podem ser alterados sem que se note.',
  },

  guideTeaser: {
    h2: 'Antes de reservar um gatinho: 6 sinais de alerta',
    items: [
      'O criador não o deixa visitar o gatinho pessoalmente',
      'Entrega num parque de estacionamento, num centro comercial ou numa bomba de gasolina',
      'Gatinho com corrimento nos olhos “que passa com gotas”',
      'Vacinas sem o carimbo e a assinatura do veterinário',
      'Gatinho com menos de 12 semanas ou vacinado só uma vez',
    ],
    cta: 'Guia completo para comprar um gatinho',
  },

  guide: {
    checklistTitle: 'Lista de verificação: o que o gatinho e o criador devem cumprir',
    checklist: [
      { t: 'Pedigree FIFe', d: 'Um gatinho com pedigree de um gatil registado. Pode confirmar o pedigree junto da associação felina.' },
      { t: 'Visita pessoal', d: 'Visite o gatinho em casa do criador, de preferência depois da 1.ª vacina (por volta da 9.ª semana). Repare na limpeza e nos cheiros.' },
      { t: 'Testes dos pais', d: 'FIV, FeLV, Chlamydophila, Mycoplasma, Streptococcus canis, Colorpoint C/C: confirmados pelo veterinário no passaporte europeu ou num documento à parte.' },
      { t: '2 vacinas', d: 'O gatinho deve estar vacinado duas vezes. Não aceite a promessa “a primeira dou eu, a segunda dá você”.' },
      { t: 'Microchip, passaporte europeu, desparasitação', d: 'Todos os atos confirmados com o carimbo e a assinatura do veterinário.' },
      { t: 'Idade de 12–13 semanas', d: 'Nunca leve o gatinho mais cedo nem o peça ao criador. Para o estrangeiro, só a partir dos 4 meses, depois da vacina contra a raiva.' },
      { t: 'Um site claro do criador', d: 'Um bom gatil publica todas as suas ninhadas. Não bastam umas fotos bonitas nas redes sociais.' },
      { t: 'Conhecer os pais', d: 'Peça para conhecer a mãe e também o macho, se viver no gatil. O macho deve viver num ambiente digno.' },
    ],
    redFlagsTitle: 'Sinais de alerta: mais vale ir embora',
    redFlags: [
      'Corrimento nos olhos “que passa com gotas”. O tratamento da clamidiose pode custar mais de 1600 € e a doença pode ser fatal.',
      'Entrega num parque de estacionamento, numa bomba de gasolina ou “algures junto à mata”.',
      'Desculpas para não poder visitar o gatinho ou “é melhor sermos nós a levá-lo”.',
      'Testes comprovados apenas com um carimbo com data, sem a assinatura do veterinário.',
      'A afirmação “temos uma criação fechada, não precisamos de testes”.',
      'Desconto num gatinho com pedigree por causa de “um pequeno defeito nos olhos”.',
    ],
    svsTitle: 'Recomendações oficiais da Administração Veterinária Estatal checa',
    svsText: 'A Administração Veterinária Estatal da República Checa publicou conselhos claros para comprar animais pela internet e por anúncio (em checo). Recomendamos que os leia antes de reservar.',
    svsLinks: [
      { label: 'Recomendações para comprar gatos, não só pela internet (em checo)', url: svsAdvice },
      { label: 'Nove conselhos para comprar um gato por anúncio (em checo)', url: svsNine },
    ],
    nutritionTitle: 'Alimentação no novo lar',
    nutritionText: 'O azul russo pode ser sensível a comida inadequada. Connosco resultou uma alimentação variada sem cereais:',
    nutrition: [
      'ração GRAIN FREE com mais de 50% de carne seca e conservantes naturais',
      'latas e saquetas com elevado teor de carne',
      'misturas de qualidade 100% de carne',
      'carne seca como guloseima',
    ],
  },

  breed: {
    sections: [
      {
        h2: 'Temperamento: fidelidade para toda a vida',
        p: [
          'O azul russo tem um temperamento muito especial: é amigável, bondoso e muito ligado à sua pessoa. Adora a sua companhia e sentar-se no seu colo, mas nunca é insistente.',
          'Em muitas coisas faz lembrar um cão: aprende a trazer um brinquedo, segue-o de divisão em divisão e participa em tudo o que faz. Com desconhecidos é, no início, reservado.',
          'Alterna a atividade com a calma: é brincalhão mesmo em adulto, mas nunca faz desacatos. Gosta de sossego e descanso, por isso não se adapta a uma casa sempre barulhenta.',
        ],
      },
      {
        h2: 'Crianças, cães e outros animais',
        p: [
          'Dá-se lindamente com crianças, desde que respeitem o seu descanso. Os cães não são problema: numa família com um cão grande, muitas vezes até “assume o comando”.',
          'Um gatinho bem socializado, habituado aos sons da casa e às visitas, adapta-se ao novo lar em poucos dias.',
        ],
      },
      {
        h2: 'Aspeto e cuidados',
        p: [
          'Pelo duplo, curto e denso, de cor azul-prateada com o seu brilho típico, olhos verde-esmeralda e um corpo elegante e esguio. Os gatinhos nascem com um ligeiro padrão (sobretudo na cauda), que desaparece na idade adulta.',
          'O azul russo é uma das raças mais saudáveis, sem defeitos genéticos relevantes. Quase não precisa de cuidados: na muda do pelo ajuda uma escovagem de vez em quando.',
        ],
      },
      {
        h2: 'Uma mãe excecional',
        p: [
          'Cuida dos seus gatinhos com enorme dedicação. Nos primeiros dias depois do parto só deixa aproximar-se as pessoas mais chegadas: é precisamente o que pode ver nos vídeos das ninhadas A–H no nosso canal do YouTube.',
        ],
      },
      {
        h2: 'História da raça',
        p: [
          'Considera-se que o azul russo vem do norte da Rússia, da Noruega e da Finlândia, daí o antigo nome de “gato de Arcangel”. Segundo a tradição, os vikings levavam-nos nos barcos para caçar roedores e foi assim que chegaram a Inglaterra, a Espanha e a Malta.',
          'Os azuis russos eram muito apreciados na corte dos czares: conta-se que podiam dormir nas camas dos filhos do czar para afastar os maus espíritos. Por volta de 1860 os marinheiros levaram-nos para Inglaterra e em 1875 foram apresentados pela primeira vez numa exposição em Londres.',
        ],
      },
    ],
    statsTitle: 'Gatinhos azul russo nascidos na Chéquia (livro de origens)',
    stats: breedStats,
    statsNote: 'O interesse pela raça está a crescer: os bons gatinhos costumam ser reservados com antecedência.',
  },

  about: {
    sections: [
      {
        h2: 'Como tudo começou',
        p: [
          'Fundámos o gatil VAMIRON, CZ em 2016 com a nossa primeira gata reprodutora, a Vanessa. A segunda foi a Adele, da primeira ninhada. O gatil está registado na organização internacional <strong>FIFe</strong> e somos membros do clube felino de Praga 4.',
          'Criámos apenas gatinhos com pedigree. Cada gatinho foi vacinado com Purevax RCPCh, tinha microchip, foi desparasitado 4 vezes e deixou a nossa casa às 13 semanas.',
        ],
      },
      {
        h2: 'Uma socialização que importa',
        p: [
          'Desde muito pequenos, preparávamos os gatinhos para a vida real: todos os dias lhes púnhamos sons de socialização, como gritos de crianças, o aspirador, uma trovoada ou o motor de um carro. Assim o gatinho não se assusta no novo lar e também aguenta bem uma viagem à casa de campo.',
          'O nosso “clube de fãs” infantil visitava-nos regularmente, por isso os gatinhos estavam habituados ao contacto com crianças.',
        ],
      },
      {
        h2: 'Porque recomendamos hoje outro gatil',
        p: [
          'A Vanessa e a Adele terminaram a carreira de reprodução com distinção e estão esterilizadas. Continuam, naturalmente, a fazer parte da nossa família: não trocamos de gatas como de enfeites da época.',
          'Mas continua a haver muita gente à procura de um gatinho. Por isso escolhemos o gatil TASHIDELE, CZ, que trabalha com regras igualmente rigorosas, e é para lá que encaminhamos quem procura um gatinho saudável e bem socializado.',
        ],
      },
    ],
    cats: [
      {
        img: 'vanessa-ruska-modra',
        article: 'vanessa-ruska-modra-kocka',
        name: 'Vanessa ❤️',
        facts: ['Nascida a 24/09/2015', 'Fundadora do gatil', 'Mãe das ninhadas A, B e D', 'Pedigree FIFe, mais de 10 gerações', 'Peso: 2,9 kg'],
        text: 'Meiga e brincalhona, adora trazer o seu ratinho de brincar. Gosta de observar a rua do parapeito da janela e à noite dorme em cima do edredão. Mãe exemplar e carinhosa das ninhadas A, B e D.',
      },
      {
        img: 'adele-ruska-modra',
        article: 'adele-vamiron-ruska-modra-kocka',
        name: 'Adele ❤️',
        facts: ['Nascida a 10/02/2017', 'Da primeira ninhada da Vanessa', 'Mãe das ninhadas C, E, F, G e H', 'Peso: 3,3 kg'],
        text: 'A rebelde entre os irmãos e a organizadora de todas as traquinices. Tem personalidade, mas é muito doce e meiga: nem rancorosa nem má.',
      },
    ],
    healthTitle: 'Testes de saúde das nossas gatas',
    health: healthTests,
    mediaTitle: 'Escreveram sobre nós',
    mediaText: 'Em janeiro de 2018, a redação do portal checo iDNES.cz (secção Hobby) pediu-nos uma entrevista sobre a criação de gatos azul russo em Praga.',
    mediaLink: 'O azul russo. Uma czarina elegante de olhos verdes que quase não larga pelo (em checo)',
    mediaUrl: idnesUrl,
    profileLink: 'Perfil completo',
    articlesTitle: 'Artigos',
    articlesText: 'Conselhos para comprar um gatinho, cuidados, socialização, temperamento e história da raça e fundos de ecrã para transferir.',
    contactTitle: 'Contacto',
    contactText: '',
  },

  footer: {
    about: 'Gatil de gatos azul russo registado na FIFe, Praga. Criador: Miroslav Čech.',
    catteriesTitle: 'Onde comprar um gatinho',
    linksTitle: 'Site',
    followTitle: 'Siga-nos',
    coopLink: 'Parcerias para marcas',
    privacy: 'Os cookies analíticos (Google Analytics) só são guardados com o seu consentimento. Os vídeos do YouTube só são carregados depois de clicar.',
    cookieSettings: 'Definições de cookies',
    rights: 'Todos os direitos reservados.',
    eyesLabel: 'A gatinha segue o seu cursor',
  },

  images: {
    'kotatka-ruska-modra-hero': 'Quatro gatinhos azul russo de olhos verdes',
    'kotatka-v-pelisku': 'Ninhada de gatinhos azul russo aninhados na caminha',
    'vanessa-ruska-modra': 'Vanessa – gata azul russo de olhos verdes, fundadora do gatil VAMIRON, CZ',
    'adele-ruska-modra': 'Adele – gata azul russo numa manta cor-de-rosa',
    'ruska-modra-zelene-oci': 'Grande plano de um gato azul russo com olhos verde-esmeralda',
    'spici-ruska-modra-s-kotetem': 'Gata azul russo a dormir com o seu gatinho',
    'kote-s-detmi-socializace': 'Gatinho azul russo a brincar com uma criança – socialização em família',
    'ruska-modra-vanoce': 'Gato azul russo debaixo da árvore de Natal',
    'ruska-modra-portret': 'Gato azul russo com um lenço vermelho',
    'kotatka-v-kosiku': 'Três gatinhos azul russo na caminha – ninhada A',
    'kotatka-s-obojky': 'Dois gatinhos azul russo com coleiras coloridas',
    'tri-kotatka-ruske-modre': 'Três pequenos gatinhos azul russo lado a lado',
    'kotatka-na-dece': 'Gatinhos azul russo numa manta macia',
    'kotatka-na-skrabadle': 'Gatinhos azul russo curiosos no arranhador',
    'ruska-modra-na-cervenem': 'Grande plano do focinho de um gato azul russo de olhos verdes',
  },

  schema: {
    orgDescription: 'Gatil de gatos azul russo registado na FIFe (Praga, 2016–2022). Portal informativo e recomendação de um gatil verificado.',
    itemListName: 'Gatil recomendado de gatos azul russo',
    breed: 'Azul russo',
  },
};
