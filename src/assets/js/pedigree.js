/* =============================================================
   INTERAKTIVNÍ RODOKMEN – pedigree.js
   Vanilla JS, žádné knihovny, žádný backend, funguje i s přísnou CSP.

   Použití na libovolné stránce (dva řádky do <head>):
     <link rel="stylesheet" href="pedigree.css">
     <script src="pedigree.js" defer></script>

   Skript si najde každou <table class="pedigree">, načte ji do paměti
   a nahradí interaktivním stromem. Bez JavaScriptu zůstane původní tabulka.

   Očekávaná tabulka:
     <td class="m" rowspan="512"><span class="t">CH</span> Jméno <span class="meta">2011 · CZ</span></td>
     - generace podle rowspan (512 = 1. generace … 1 = 10. generace)
     - class m = kocour, f = kočka, unk = neznámý předek
   Koťátko (kořen) se bere z atributů tabulky data-name, data-sex, data-meta;
   když chybí, použije se <caption>, první <th>, nebo nadpis <h1> stránky.

   Nepovinné: data-photo="fotka.jpg" na tabulce (koťátko) nebo na buňce předka ukáže v kartě portrét.

   Číslování předků: koťátko = 1, otec kočky n = 2n, matka = 2n + 1.
   Z čísla se dá spočítat generace, linie i cesta zpět ke koťátku.
   ============================================================= */
(() => {
  'use strict';

  /* ---------- Texty (jazyk podle <html lang>) ---------- */
  const TEXTS = {
    cs: {
      region: 'Interaktivní rodokmen', path: 'Cesta rodokmenem', range: (a, b, m) => (a === b ? `Zobrazena generace ${a} z ${m}` : `Zobrazeny generace ${a}–${b} z ${m}`),
      home: 'Zpět na koťátko', sire: 'Otcova linie', dam: 'Matčina linie', gens: 'Počet generací',
      search: 'Hledat předka ve všech generacích', placeholder: 'Hledat předka, např. Rosa Glauca', clear: 'Smazat hledání',
      found: (n) => (n === 1 ? 'Nalezen 1 předek' : n < 5 ? `Nalezeni ${n} předci` : `Nalezeno ${n} předků`), none: 'Nikdo takový v rodokmenu není.', more: (n) => `Zobrazeno prvních ${n}, upřesněte hledání.`,
      gen: (g) => `${g}. generace`, kitten: 'Koťátko', sireLine: 'otcova linie', damLine: 'matčina linie', s: 'otec', d: 'matka',
      unknown: 'Neznámý předek', deeper: (n) => (n === 1 ? 'Je známá ještě 1 další generace' : n < 5 ? `Jsou známy ještě ${n} další generace` : `Je známo ještě ${n} dalších generací`),
      open: 'zobrazit předky', end: 'předci nejsou známi', same: (n) => `V zobrazené části je ${n}×. Zvýraznit všechny výskyty.`, others: (n) => `a ještě ${n}×`,
      left: 'O generaci zpět', right: 'O generaci dál', up: 'Posunout nahoru', down: 'Posunout dolů', full: 'Celá obrazovka', close: 'Zavřít celou obrazovku',
      copy: 'Zkopírovat celé jméno', copied: (x) => `Zkopírováno: ${x}`, copyFail: 'Kopírování se nepovedlo.',
    },
    en: {
      region: 'Interactive pedigree', path: 'Path through the pedigree', range: (a, b, m) => (a === b ? `Showing generation ${a} of ${m}` : `Showing generations ${a}–${b} of ${m}`),
      home: 'Back to the kitten', sire: 'Sire’s line', dam: 'Dam’s line', gens: 'Number of generations',
      search: 'Search all generations', placeholder: 'Find an ancestor, e.g. Rosa Glauca', clear: 'Clear search',
      found: (n) => `${n} ${n === 1 ? 'ancestor' : 'ancestors'} found`, none: 'No such ancestor in this pedigree.', more: (n) => `Showing the first ${n}, please refine your search.`,
      gen: (g) => `Generation ${g}`, kitten: 'Kitten', sireLine: 'sire’s line', damLine: 'dam’s line', s: 'sire', d: 'dam',
      unknown: 'Unknown ancestor', deeper: (n) => `${n} more ${n === 1 ? 'generation' : 'generations'} on record`,
      open: 'show ancestors', end: 'ancestors unknown', same: (n) => `Appears ${n}× in this view. Highlight every occurrence.`, others: (n) => `and ${n} more`,
      left: 'One generation back', right: 'One generation further', up: 'Scroll up', down: 'Scroll down', full: 'Full screen', close: 'Close full screen',
      copy: 'Copy full name', copied: (x) => `Copied: ${x}`, copyFail: 'Copying failed.',
    },
    de: {
      region: 'Interaktiver Stammbaum', path: 'Pfad durch den Stammbaum', range: (a, b, m) => (a === b ? `Generation ${a} von ${m}` : `Generationen ${a}–${b} von ${m}`),
      home: 'Zurück zum Kitten', sire: 'Linie des Vaters', dam: 'Linie der Mutter', gens: 'Anzahl der Generationen',
      search: 'In allen Generationen suchen', placeholder: 'Ahnen suchen, z. B. Rosa Glauca', clear: 'Suche löschen',
      found: (n) => (n === 1 ? '1 Ahne gefunden' : `${n} Ahnen gefunden`), none: 'Kein solcher Ahne in diesem Stammbaum.', more: (n) => `Die ersten ${n} Treffer, bitte Suche verfeinern.`,
      gen: (g) => `${g}. Generation`, kitten: 'Kitten', sireLine: 'Linie des Vaters', damLine: 'Linie der Mutter', s: 'Vater', d: 'Mutter',
      unknown: 'Unbekannter Ahne', deeper: (n) => (n === 1 ? 'Noch 1 weitere Generation bekannt' : `Noch ${n} weitere Generationen bekannt`),
      open: 'Ahnen anzeigen', end: 'Ahnen unbekannt', same: (n) => `Kommt in dieser Ansicht ${n}× vor. Alle hervorheben.`, others: (n) => `und noch ${n}×`,
      left: 'Eine Generation zurück', right: 'Eine Generation weiter', up: 'Nach oben', down: 'Nach unten', full: 'Vollbild', close: 'Vollbild schließen',
      copy: 'Ganzen Namen kopieren', copied: (x) => `Kopiert: ${x}`, copyFail: 'Kopieren hat nicht geklappt.',
    },
    sk: {
      region: 'Interaktívny rodokmeň', path: 'Cesta rodokmeňom', range: (a, b, m) => (a === b ? `Zobrazená generácia ${a} z ${m}` : `Zobrazené generácie ${a}–${b} z ${m}`),
      home: 'Späť na mačiatko', sire: 'Otcova línia', dam: 'Matkina línia', gens: 'Počet generácií',
      search: 'Hľadať predka vo všetkých generáciách', placeholder: 'Hľadať predka, napr. Rosa Glauca', clear: 'Vymazať hľadanie',
      found: (n) => (n === 1 ? 'Nájdený 1 predok' : n < 5 ? `Nájdení ${n} predkovia` : `Nájdených ${n} predkov`), none: 'Nikto taký v rodokmeni nie je.', more: (n) => `Zobrazených prvých ${n}, spresnite hľadanie.`,
      gen: (g) => `${g}. generácia`, kitten: 'Mačiatko', sireLine: 'otcova línia', damLine: 'matkina línia', s: 'otec', d: 'matka',
      unknown: 'Neznámy predok', deeper: (n) => (n === 1 ? 'Je známa ešte 1 ďalšia generácia' : n < 5 ? `Sú známe ešte ${n} ďalšie generácie` : `Je známych ešte ${n} ďalších generácií`),
      open: 'zobraziť predkov', end: 'predkovia nie sú známi', same: (n) => `V zobrazenej časti je ${n}×. Zvýrazniť všetky výskyty.`, others: (n) => `a ešte ${n}×`,
      left: 'O generáciu späť', right: 'O generáciu ďalej', up: 'Posunúť nahor', down: 'Posunúť nadol', full: 'Celá obrazovka', close: 'Zavrieť celú obrazovku',
      copy: 'Skopírovať celé meno', copied: (x) => `Skopírované: ${x}`, copyFail: 'Kopírovanie sa nepodarilo.',
    },
    pl: {
      region: 'Interaktywny rodowód', path: 'Ścieżka w rodowodzie', range: (a, b, m) => (a === b ? `Pokolenie ${a} z ${m}` : `Pokolenia ${a}–${b} z ${m}`),
      home: 'Powrót do kocięcia', sire: 'Linia ojca', dam: 'Linia matki', gens: 'Liczba pokoleń',
      search: 'Szukaj przodka we wszystkich pokoleniach', placeholder: 'Szukaj przodka, np. Rosa Glauca', clear: 'Wyczyść wyszukiwanie',
      found: (n) => `Znalezieni przodkowie: ${n}`, none: 'Nie ma takiego przodka w rodowodzie.', more: (n) => `Pokazano pierwsze ${n}, zawęź wyszukiwanie.`,
      gen: (g) => `${g}. pokolenie`, kitten: 'Kocię', sireLine: 'linia ojca', damLine: 'linia matki', s: 'ojciec', d: 'matka',
      unknown: 'Nieznany przodek', deeper: (n) => `Znane dalsze pokolenia: ${n}`,
      open: 'pokaż przodków', end: 'przodkowie nieznani', same: (n) => `W tym widoku występuje ${n}×. Podświetl wszystkie wystąpienia.`, others: (n) => `i jeszcze ${n}×`,
      left: 'O pokolenie wstecz', right: 'O pokolenie dalej', up: 'Przewiń w górę', down: 'Przewiń w dół', full: 'Pełny ekran', close: 'Zamknij pełny ekran',
      copy: 'Skopiuj pełne imię', copied: (x) => `Skopiowano: ${x}`, copyFail: 'Kopiowanie się nie udało.',
    },
    hu: {
      region: 'Interaktív törzskönyv', path: 'Útvonal a törzskönyvben', range: (a, b, m) => (a === b ? `${a}. nemzedék, összesen ${m}` : `${a}–${b}. nemzedék, összesen ${m}`),
      home: 'Vissza a kiscicához', sire: 'Apai ág', dam: 'Anyai ág', gens: 'Nemzedékek száma',
      search: 'Ős keresése minden nemzedékben', placeholder: 'Ős keresése, pl. Rosa Glauca', clear: 'Keresés törlése',
      found: (n) => `${n} ős található`, none: 'Nincs ilyen ős a törzskönyvben.', more: (n) => `Az első ${n} találat látható, pontosítsa a keresést.`,
      gen: (g) => `${g}. nemzedék`, kitten: 'Kiscica', sireLine: 'apai ág', damLine: 'anyai ág', s: 'apa', d: 'anya',
      unknown: 'Ismeretlen ős', deeper: (n) => `Még ${n} további nemzedék ismert`,
      open: 'ősök megjelenítése', end: 'az ősök nem ismertek', same: (n) => `Ebben a nézetben ${n}× szerepel. Az összes előfordulás kiemelése.`, others: (n) => `és még ${n}×`,
      left: 'Egy nemzedékkel vissza', right: 'Egy nemzedékkel tovább', up: 'Görgetés fel', down: 'Görgetés le', full: 'Teljes képernyő', close: 'Teljes képernyő bezárása',
      copy: 'Teljes név másolása', copied: (x) => `Másolva: ${x}`, copyFail: 'A másolás nem sikerült.',
    },
    ru: {
      region: 'Интерактивная родословная', path: 'Путь по родословной', range: (a, b, m) => (a === b ? `Показано поколение ${a} из ${m}` : `Показаны поколения ${a}–${b} из ${m}`),
      home: 'Назад к котёнку', sire: 'Линия отца', dam: 'Линия матери', gens: 'Число поколений',
      search: 'Искать предка во всех поколениях', placeholder: 'Найти предка, например Rosa Glauca', clear: 'Очистить поиск',
      found: (n) => `Найдено предков: ${n}`, none: 'Такого предка в родословной нет.', more: (n) => `Показаны первые ${n}, уточните поиск.`,
      gen: (g) => `${g}-е поколение`, kitten: 'Котёнок', sireLine: 'линия отца', damLine: 'линия матери', s: 'отец', d: 'мать',
      unknown: 'Неизвестный предок', deeper: (n) => `Известно ещё поколений: ${n}`,
      open: 'показать предков', end: 'предки неизвестны', same: (n) => `На экране встречается ${n}×. Выделить все повторы.`, others: (n) => `и ещё ${n}×`,
      left: 'На поколение назад', right: 'На поколение дальше', up: 'Прокрутить вверх', down: 'Прокрутить вниз', full: 'На весь экран', close: 'Закрыть полный экран',
      copy: 'Скопировать полное имя', copied: (x) => `Скопировано: ${x}`, copyFail: 'Не удалось скопировать.',
    },
    es: {
      region: 'Pedigrí interactivo', path: 'Recorrido por el pedigrí', range: (a, b, m) => (a === b ? `Generación ${a} de ${m}` : `Generaciones ${a}–${b} de ${m}`),
      home: 'Volver al gatito', sire: 'Línea paterna', dam: 'Línea materna', gens: 'Número de generaciones',
      search: 'Buscar en todas las generaciones', placeholder: 'Buscar un antepasado, p. ej. Rosa Glauca', clear: 'Borrar la búsqueda',
      found: (n) => (n === 1 ? '1 antepasado encontrado' : `${n} antepasados encontrados`), none: 'No hay ningún antepasado así en el pedigrí.', more: (n) => `Se muestran los primeros ${n}; afina la búsqueda.`,
      gen: (g) => `Generación ${g}`, kitten: 'Gatito', sireLine: 'línea paterna', damLine: 'línea materna', s: 'padre', d: 'madre',
      unknown: 'Antepasado desconocido', deeper: (n) => (n === 1 ? 'Se conoce 1 generación más' : `Se conocen ${n} generaciones más`),
      open: 'ver antepasados', end: 'antepasados desconocidos', same: (n) => `Aparece ${n}× en esta vista. Resaltar todas las apariciones.`, others: (n) => `y ${n}× más`,
      left: 'Una generación atrás', right: 'Una generación más', up: 'Desplazar hacia arriba', down: 'Desplazar hacia abajo', full: 'Pantalla completa', close: 'Cerrar pantalla completa',
      copy: 'Copiar el nombre completo', copied: (x) => `Copiado: ${x}`, copyFail: 'No se ha podido copiar.',
    },
    pt: {
      region: 'Pedigree interativo', path: 'Percurso pelo pedigree', range: (a, b, m) => (a === b ? `Geração ${a} de ${m}` : `Gerações ${a}–${b} de ${m}`),
      home: 'Voltar ao gatinho', sire: 'Linha paterna', dam: 'Linha materna', gens: 'Número de gerações',
      search: 'Procurar em todas as gerações', placeholder: 'Procurar um antepassado, p. ex. Rosa Glauca', clear: 'Limpar a pesquisa',
      found: (n) => (n === 1 ? '1 antepassado encontrado' : `${n} antepassados encontrados`), none: 'Não há nenhum antepassado assim no pedigree.', more: (n) => `São mostrados os primeiros ${n}; refine a pesquisa.`,
      gen: (g) => `Geração ${g}`, kitten: 'Gatinho', sireLine: 'linha paterna', damLine: 'linha materna', s: 'pai', d: 'mãe',
      unknown: 'Antepassado desconhecido', deeper: (n) => (n === 1 ? 'É conhecida mais 1 geração' : `São conhecidas mais ${n} gerações`),
      open: 'ver antepassados', end: 'antepassados desconhecidos', same: (n) => `Aparece ${n}× nesta vista. Destacar todas as ocorrências.`, others: (n) => `e mais ${n}×`,
      left: 'Uma geração atrás', right: 'Uma geração à frente', up: 'Deslocar para cima', down: 'Deslocar para baixo', full: 'Ecrã inteiro', close: 'Fechar ecrã inteiro',
      copy: 'Copiar o nome completo', copied: (x) => `Copiado: ${x}`, copyFail: 'Não foi possível copiar.',
    },
    ja: {
      region: 'インタラクティブ血統書', path: '血統書の経路', range: (a, b, m) => (a === b ? `全${m}世代中 第${a}世代` : `全${m}世代中 第${a}～${b}世代`),
      home: '子猫に戻る', sire: '父系', dam: '母系', gens: '表示する世代数',
      search: 'すべての世代から祖先を検索', placeholder: '祖先を検索（例：Rosa Glauca）', clear: '検索をクリア',
      found: (n) => `${n}件の祖先が見つかりました`, none: '該当する祖先は血統書にいません。', more: (n) => `最初の${n}件を表示しています。検索語を絞り込んでください。`,
      gen: (g) => `第${g}世代`, kitten: '子猫', sireLine: '父系', damLine: '母系', s: '父', d: '母',
      unknown: '不明な祖先', deeper: (n) => `さらに${n}世代の記録があります`,
      open: '祖先を表示', end: '祖先は不明', same: (n) => `この表示範囲に${n}回登場します。すべて強調表示します。`, others: (n) => `ほか${n}回`,
      left: '1世代戻る', right: '1世代進む', up: '上へスクロール', down: '下へスクロール', full: '全画面表示', close: '全画面表示を閉じる',
      copy: 'フルネームをコピー', copied: (x) => `コピーしました：${x}`, copyFail: 'コピーできませんでした。',
    },
  };
  const T = TEXTS[(document.documentElement.lang || 'cs').slice(0, 2)] || TEXTS.cs;

  /* Význam titulů – zobrazí se v bublině nad odznakem */
  const TITLES = {
    CH: 'Champion', IC: 'International Champion', GIC: 'Grand International Champion', EC: 'European Champion', SC: 'Supreme Champion', WC: 'World Champion',
    IP: 'International Premior', GIP: 'Grand International Premior', EP: 'European Premior', GC: 'Grand Champion', DGC: 'Double Grand Champion', TGC: 'Triple Grand Champion',
    QGC: 'Quadruple Grand Champion', SGC: 'Supreme Grand Champion', GP: 'Grand Premier', PR: 'Premier', Pr: 'Premier', NW: 'National Winner', RW: 'Regional Winner',
    BW: 'Breed Winner', DM: 'Distinguished Merit', OD: 'Outstanding Dam', DSM: 'Distinguished Show Merit', GEC: 'Grand European Champion',
  };

  // stejná silueta kočky jako u koleček koťátek na webu
  const SILHOUETTE = 'M17 9c5 2.500 8.500 6 10.500 9.200a22 22 0 0 1 9 0C38.500 15 42 11.500 47 9c1.800 6 2 11.500 1 16.500 1.300 2.500 2 5 2 7.500 0 5.500-3.200 9.800-7.500 12.300C50 49 55 56 56 66H8c1-10 6-17 13.500-20.700C17.200 42.800 14 38.500 14 33c0-2.500.700-5 2-7.500-1-5-.800-10.500 1-16.500Z';

  /* ---------- Drobní pomocníci ---------- */
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const button = (cls, text) => { const b = el('button', cls, text); b.type = 'button'; return b; };
  const svgEl = (tag, attrs) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const genOf = (n) => 31 - Math.clz32(n);                       // 1 → 0, 2–3 → 1, 4–7 → 2 …
  const clean = (s) => s.replace(/\s+/g, ' ').trim();
  const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').toLowerCase(); // hledání bez diakritiky a apostrofů
  const pathOf = (n) => { const p = []; for (let i = n; i >= 1; i >>= 1) p.unshift(i); return p; };

  /* =============================================================
     1) NAČTENÍ TABULKY DO PAMĚTI
     ============================================================= */
  function parseCell(td) {
    const c = td.cloneNode(true);
    const take = (sel) => { const e = c.querySelector(sel); if (!e) return ''; e.remove(); return clean(e.textContent); };
    const titles = take('.t').split(',').map(clean).filter(Boolean);
    const meta = take('.meta');
    const name = clean(c.textContent);
    return { name, titles, meta, photo: td.dataset.photo || '', unk: td.classList.contains('unk') || !name || /^[—–-]$/.test(name) };
  }

  function parseTable(table) {
    const cells = Array.from(table.querySelectorAll('td'));
    if (!cells.length) return null;
    const total = Math.max(...cells.map((td) => td.rowSpan)) * 2; // počet řádků celé tabulky
    const nodes = new Map();
    const seen = [];
    let maxGen = 0;
    for (const td of cells) {                                   // buňky jedné generace jdou v HTML shora dolů
      const gen = Math.round(Math.log2(total / td.rowSpan));
      const i = (seen[gen] = (seen[gen] ?? -1) + 1);
      const n = 2 ** gen + i;
      const cat = parseCell(td);
      cat.n = n; cat.gen = gen;
      cat.sex = td.classList.contains('f') ? 'f' : td.classList.contains('m') ? 'm' : n % 2 ? 'f' : 'm';
      cat.key = `${cat.name}|${cat.titles}|${cat.meta}`;        // stejný klíč = stejná kočka
      nodes.set(n, cat);
      if (!cat.unk) maxGen = Math.max(maxGen, gen);
    }
    // koťátko
    const heading = table.querySelector('caption') || table.querySelector('th') || document.querySelector('h1');
    const root = { n: 1, gen: 0, titles: [], unk: false, key: '#1', name: table.dataset.name || (heading ? clean(heading.textContent) : T.kitten), meta: table.dataset.meta || '', photo: table.dataset.photo || '', sex: table.dataset.sex || '' };
    nodes.set(1, root);
    // kolik dalších generací je nad každou kočkou známo
    const depth = (n) => { const c = nodes.get(n); return !c || c.unk ? -1 : (c.depth = 1 + Math.max(depth(2 * n), depth(2 * n + 1))); };
    depth(1);
    return { nodes, maxGen };
  }

  /* =============================================================
     2) INTERAKTIVNÍ STROM
     ============================================================= */
  function mount(table, uid) {
    const data = parseTable(table);
    if (!data || !data.maxGen) return;
    const { nodes, maxGen } = data;
    const known = (n) => { const c = nodes.get(n); return c && !c.unk ? c : null; };
    const label = (c) => clean(`${c.titles.join(', ')} ${c.name}`);
    const lineOf = (n) => (pathOf(n)[1] === 2 ? T.sireLine : T.damLine);
    const place = (n) => (n === 1 ? T.kitten : `${T.gen(genOf(n))} · ${lineOf(n)}`);

    const state = { root: 1, gens: 4, wide: null, pinned: null };
    const cards = new Map();                                    // číslo předka → prvek karty (karty se při posunu recyklují)

    /* ---------- kostra ---------- */
    const box = el('section', 'pg'); box.setAttribute('aria-label', T.region);
    const top = el('div', 'pg-top');
    const crumbs = el('nav', 'pg-crumbs'); crumbs.setAttribute('aria-label', T.path);
    const range = el('p', 'pg-sr'); range.setAttribute('role', 'status'); // jen pro čtečky, na očích je počet v kolečkách
    top.append(crumbs, range);

    const bar = el('div', 'pg-bar');
    const quick = el('div', 'pg-group');
    const bHome = button('pg-btn pg-btn--main', T.home);
    // linie otce a matky: v kolečku je jejich fotka, bez fotky silueta
    const lineBtn = (n, sex, text) => {
      const b = button(`pg-btn pg-btn--line pg-btn--${sex}`), pic = el('span', 'pg-face'), c = nodes.get(n);
      if (c && c.photo) { const img = el('img'); img.src = c.photo; img.alt = ''; img.width = img.height = 240; pic.append(img); }
      else { const svg = svgEl('svg', { viewBox: '0 0 64 64', 'aria-hidden': 'true' }); svg.append(svgEl('path', { d: SILHOUETTE })); pic.append(svg); }
      b.append(pic, text);
      if (c && !c.unk) b.title = label(c);
      return b;
    };
    const bSire = lineBtn(2, 'm', T.sire);
    const bDam = lineBtn(3, 'f', T.dam);
    quick.append(bHome, bSire, bDam);
    const sw = el('div', 'pg-switch'); sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', T.gens);
    const swLabel = el('span', 'pg-switch-label', T.gens);
    const swBtns = Array.from({ length: Math.max(0, maxGen - 1) }, (_, i) => { // kolečka 2, 3 (jen telefon) a 4 až 10
      const g = i + 2, b = button(g < 4 ? 'pg-seg pg-seg--few' : 'pg-seg', g);
      b.setAttribute('aria-label', `${T.gens}: ${g}`);
      b.addEventListener('click', () => { const up = g > state.gens; state.gens = g; render({ deeper: up }); });
      return b;
    });
    const swList = el('div', 'pg-segs'); swList.append(...swBtns);
    sw.append(swLabel, swList);
    const find = el('div', 'pg-find');
    const input = el('input', 'pg-input');
    Object.assign(input, { type: 'search', placeholder: T.placeholder, autocomplete: 'off', spellcheck: false });
    input.setAttribute('aria-label', T.search);
    input.setAttribute('aria-controls', `pg-results-${uid}`);
    const results = el('div', 'pg-results'); results.id = `pg-results-${uid}`; results.hidden = true;
    find.append(input, results);
    bar.append(quick, sw, find);

    const scroller = el('div', 'pg-scroll'); scroller.tabIndex = 0; scroller.setAttribute('role', 'group'); scroller.setAttribute('aria-label', T.region);
    const stage = el('div', 'pg-stage');
    const links = svgEl('svg', { class: 'pg-links', 'aria-hidden': 'true' });
    const list = el('div', 'pg-cards'); list.setAttribute('role', 'list');
    // vrstva u vysokého stromu stojí na místě a karty v ní posouvá skript, vše ve stejném snímku, takže se nic neseká
    const layer = el('div', 'pg-layer'); layer.append(links, list);
    stage.append(layer); scroller.append(stage);
    // nad stromem: druhý široký posuvník a popisky generací, obojí se hýbe se stromem
    const rail = el('div', 'pg-rail'); rail.tabIndex = -1; rail.setAttribute('aria-hidden', 'true');
    const railIn = el('div'); rail.append(railIn);
    const heads = el('div', 'pg-heads'); heads.setAttribute('aria-hidden', 'true');
    const headsIn = el('div', 'pg-heads-in'); heads.append(headsIn);
    // šipky přes okraje stromu; ukážou se, jen když je tím směrem co posouvat
    const view = el('div', 'pg-view');
    const arrow = (dir) => {
      const hold = el('div', `pg-arrow pg-arrow--${dir}`), b = button('pg-arrow-btn');
      const svg = svgEl('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }); svg.append(svgEl('path', { d: 'M9 5l7 7-7 7' }));
      b.append(svg); b.title = T[dir]; b.setAttribute('aria-label', T[dir]);
      hold.append(b); hold.hidden = true;
      return hold;
    };
    const arrows = { left: arrow('left'), right: arrow('right'), up: arrow('up'), down: arrow('down') };
    view.append(scroller, ...Object.values(arrows));
    const bFull = button('pg-btn pg-btn--full');
    const bFullText = el('span', '', T.full);
    const fullIcon = svgEl('svg', { viewBox: '0 0 24 24', 'aria-hidden': 'true' }); fullIcon.append(svgEl('path', { d: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5' }));
    bFull.append(fullIcon, bFullText);
    top.append(bFull);
    const toast = el('p', 'pg-toast'); toast.setAttribute('role', 'status');
    box.append(top, bar, rail, heads, view, toast);

    /* ---------- kopírování celého jména (tituly + jméno) ---------- */
    function copyBtn(c) {
      const b = button('pg-copy');
      b.title = T.copy; b.setAttribute('aria-label', `${T.copy}: ${label(c)}`);
      return b;
    }
    async function toClipboard(text, near) {
      try { await navigator.clipboard.writeText(text); return true; } catch { /* starší prohlížeč nebo zákaz: zkusíme starou cestu */ }
      const back = document.activeElement, area = el('textarea', 'pg-sr');
      area.value = text; area.readOnly = true;
      near.append(area); area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { /* nepodporováno */ }
      area.remove(); if (back) back.focus({ preventScroll: true });
      return ok;
    }
    let toastTimer = 0;
    async function copyName(b, c) {
      const ok = await toClipboard(label(c), b.parentElement);
      for (const x of box.querySelectorAll('.pg-copy.is-done')) x.classList.remove('is-done');
      b.classList.toggle('is-done', ok);
      toast.textContent = ok ? T.copied(label(c)) : T.copyFail;
      toast.classList.add('is-on');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { b.classList.remove('is-done'); toast.classList.remove('is-on'); }, 2200);
    }

    /* ---------- karta kočky ---------- */
    function badges(c, into) {
      for (const t of c.titles) {
        const short = t.replace(/\s*\(.*\)/, '');
        const b = el('span', 'pg-badge', short);
        const long = TITLES[short];
        b.title = long ? `${t} – ${long}` : t;
        into.append(b, ' ');
      }
    }
    function makeCard(n) {
      const c = nodes.get(n);
      const card = el('div', `pg-card pg-card--${c.unk ? 'unk' : c.sex || 'x'}`);
      card.setAttribute('role', 'listitem');
      card.dataset.n = n;
      if (c.unk) { card.append(el('span', 'pg-unk', '—')); card.setAttribute('aria-label', T.unknown); return card; }
      const main = button('pg-main');
      const name = el('span', c.name.length + c.titles.join('  ').length > 40 ? 'pg-name pg-name--long' : 'pg-name');
      badges(c, name); name.append(c.name);
      const text = el('span', 'pg-text');
      text.append(name);
      text.append(el('span', 'pg-meta', c.meta || '\u00a0')); // prázdný řádek drží místo pro štítky
      if (c.photo) { const img = el('img', 'pg-photo'); img.src = c.photo; img.alt = ''; img.width = img.height = 240; main.append(img); }
      main.append(text);
      main.title = label(c);
      card.append(main, copyBtn(c));
      if (c.depth > 0) { const more = el('span', 'pg-more', `+${c.depth} →`); more.title = T.deeper(c.depth); more.setAttribute('aria-hidden', 'true'); card.append(more); }
      return card;
    }

    /* ---------- rozměry podle šířky okna ---------- */
    const mode = () => (scroller.clientWidth >= 860 ? 'wide' : 'narrow');
    function pickGens() {                                       // výchozí počet generací: počítač 4, tablet 3, telefon 2
      const m = mode();
      if (state.wide === m) return;
      state.wide = m;
      state.gens = m === 'wide' ? 4 : scroller.clientWidth >= 520 ? 3 : 2;
    }

    /* ---------- vykreslení výřezu ---------- */
    function render({ animate = true, deeper = true } = {}) {
      pickGens();
      const root = nodes.get(state.root);
      const span = Math.max(1, Math.min(state.gens, maxGen - root.gen, root.depth || 1)); // kolik sloupců předků se opravdu vejde do dat
      const narrow = state.wide === 'narrow';
      const small = span > 5;                                                     // 6 a více generací: poslední sloupec jen s jmény na jeden řádek
      const gapX = narrow ? 26 : span >= 5 ? 26 : 34, gapY = small ? 8 : 14;      // rozestup karet v posledním sloupci, aby měla záře místo
      const leafH = small ? 30 : narrow ? 62 : 56, rootH = narrow ? 92 : 108;
      const cardH = (g) => (g === 0 ? rootH : g === span ? leafH : g === 1 ? 74 : 64); // blíž ke koťátku větší karty
      const avail = scroller.clientWidth - 2 * parseFloat(getComputedStyle(scroller).paddingLeft);
      const cardW = Math.max(small ? 196 : narrow ? 172 : 164, Math.min(262, Math.floor((avail - gapX * span) / (span + 1))));
      const height = Math.max(2 ** span * (leafH + gapY) - gapY, rootH);
      const tall = height > (state.full ? view.clientHeight - 54 : 1150);                                                 // vysoký strom se posouvá uvnitř rámu, ovládání zůstává na očích
      if (tall) animate = false;
      const lastW = small ? Math.max(cardW, 326) : cardW;                         // jméno na jednom řádku potřebuje širší kartu
      const width = span * (cardW + gapX) + lastW;

      stage.classList.toggle('no-anim', !animate);
      stage.classList.toggle('is-small', small);
      scroller.classList.toggle('is-tall', tall);
      stage.style.width = `${width}px`; stage.style.height = `${height}px`;

      // které karty jsou ve výřezu a kde
      const pos = new Map();
      for (let g = 0; g <= span; g++) {
        const count = 2 ** g;
        for (let i = 0; i < count; i++) {
          const n = state.root * count + i;
          if (!nodes.has(n) || (g > 0 && !known(n >> 1))) continue; // nad neznámým předkem už nic nekreslíme
          const h = cardH(g);
          const y = ((i + 0.5) * height) / count - h / 2;
          pos.set(n, { x: g * (cardW + gapX), y, mid: y, lo: (i * height) / count, hi: ((i + 1) * height) / count, h, g });
        }
      }

      // karty, které z výřezu odešly
      for (const [n, card] of cards) if (!pos.has(n)) {
        cards.delete(n);
        card.classList.add('is-leaving');
        card.inert = true;
        setTimeout(() => card.remove(), animate ? 220 : 0);
      }
      // opakující se předci v aktuálním výřezu
      const counts = new Map();
      for (const n of pos.keys()) { const c = known(n); if (c) counts.set(c.key, (counts.get(c.key) || 0) + 1); }

      const fresh = [];
      for (const [n, p] of pos) {
        let card = cards.get(n);
        if (!card) { card = makeCard(n); cards.set(n, card); fresh.push([card, p]); }
        list.append(card);                                      // pořadí v HTML = pořadí generací (čtečky, klávesa Tab)
        const c = nodes.get(n);
        card.style.width = `${p.g === span ? lastW : cardW}px`; card.style.height = `${p.h}px`;
        card.classList.toggle('is-root', p.g === 0);
        card.classList.toggle('is-last', p.g === span);
        card.classList.remove('is-off');
        if (!c.unk) {
          const main = card.firstChild;
          const canOpen = p.g > 0 && c.depth > 0;
          card.classList.toggle('can-open', canOpen);
          main.setAttribute('aria-disabled', String(!canOpen));
          main.setAttribute('aria-label', [label(c), place(n), c.meta, canOpen ? `${T.open}, ${T.deeper(c.depth)}` : c.depth ? '' : T.end].filter(Boolean).join(', '));
          let dup = card.querySelector('.pg-dup');
          const k = counts.get(c.key);
          if (k > 1) {
            if (!dup) { dup = button('pg-dup'); card.append(dup); }
            dup.textContent = `${k}×`; dup.title = T.same(k); dup.setAttribute('aria-label', `${c.name}: ${T.same(k)}`); dup.setAttribute('aria-pressed', 'false');
          } else if (dup) dup.remove();
        }
        if (!fresh.length || fresh[fresh.length - 1][0] !== card) card.style.transform = `translate(${p.x}px, ${p.y}px)`;
      }
      // nové karty přiletí ze směru pohybu
      for (const [card, p] of fresh) { card.classList.add('is-new'); card.style.transform = `translate(${p.x + (animate ? (deeper ? 70 : -70) : 0)}px, ${p.y}px)`; }
      if (fresh.length) void stage.offsetWidth;                  // vynutí výchozí polohu, aby se přechod přehrál
      for (const [card, p] of fresh) { card.classList.remove('is-new'); card.style.transform = `translate(${p.x}px, ${p.y}px)`; }

      state.view = { pos, tall, cardW, gapX, width, height };
      drawHeads(root, span, cardW, gapX, lastW);
      if (!tall) drawLinks(pos, cardW, gapX, width, height, animate);
      state.pinned = null; highlight(null);
      drawTop(root, span);
      const shown = `${state.root}/${span}`;
      if (shown !== state.shown) { state.shown = shown; scroller.scrollTop = (height - scroller.clientHeight) / 2; } // začínáme uprostřed
      measure(); follow();
      syncBars();
    }

    /* Vysoký strom: každá karta se drží uprostřed viditelné části své větve, takže při posouvání
       je pořád vidět celá cesta od koťátka až k poslední generaci. */
    function follow(from = scroller.scrollTop) {
      const { pos, tall, cardW, gapX, width, viewH } = state.view;
      list.style.transform = tall ? `translate3d(0, ${-from}px, 0)` : '';
      if (!tall) return;
      const to = from + viewH;
      for (const [n, p] of pos) {
        const a = Math.max(p.lo, from), b = Math.min(p.hi, to);
        const mid = a < b ? (a + b) / 2 : p.hi <= from ? p.hi : p.lo;
        const y = Math.max(p.lo, Math.min(p.hi - p.h, mid - p.h / 2));
        const card = cards.get(n), off = y > to + 60 || y + p.h < from - 60;
        if (off !== p.off) { p.off = off; card.classList.toggle('is-off', off); } // co není vidět, se nekreslí
        if (off || Math.abs(y - p.y) < 0.01) continue;
        p.y = y;
        card.style.transform = `translate(${p.x}px, ${y}px)`;
      }
      drawLinks(pos, cardW, gapX, width, viewH, false, from, to);
    }
    let frame = 0;
    scroller.addEventListener('scroll', () => {
      if (glide.on && Math.abs(scroller.scrollLeft - glide.sx) < 2 && Math.abs(scroller.scrollTop - glide.sy) < 2) return; // náš vlastní krok
      glide.on = false;                                         // posuvník, prst nebo klávesa mají přednost
      if (!frame) frame = requestAnimationFrame(() => { frame = 0; follow(); syncBars(); });
    }, { passive: true });

    /* ---------- jemné posouvání: strom dojíždí k cíli plynule, jako ve větru ---------- */
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const glide = { on: false, x: 0, y: 0, tx: 0, ty: 0, sx: 0, sy: 0, t: 0 };
    const target = () => (glide.on ? { x: glide.tx, y: glide.ty } : { x: scroller.scrollLeft, y: scroller.scrollTop });
    function glideTo(x, y) {
      const g = glide, { maxX, maxY } = state.view;
      if (!g.on) { g.x = scroller.scrollLeft; g.y = scroller.scrollTop; }
      g.tx = Math.max(0, Math.min(maxX, x)); g.ty = Math.max(0, Math.min(maxY, y));
      if (calm.matches) { g.on = false; scroller.scrollLeft = g.tx; scroller.scrollTop = g.ty; follow(); syncBars(); return; }
      if (!g.on) { g.on = true; g.t = performance.now(); requestAnimationFrame(glideStep); }
    }
    function glideStep(now) {
      const g = glide;
      if (!g.on) return;
      const k = 1 - Math.exp(-Math.max(1, Math.min(50, now - g.t)) / 150); g.t = now; // stejně rychlé na 60 i 144 Hz
      g.x += (g.tx - g.x) * k; g.y += (g.ty - g.y) * k;
      const done = Math.abs(g.tx - g.x) < 0.3 && Math.abs(g.ty - g.y) < 0.3;
      if (done) { g.x = g.tx; g.y = g.ty; }
      scroller.scrollLeft = g.x; scroller.scrollTop = g.y;
      g.sx = g.x; g.sy = g.y;
      follow(g.y); syncBars(g.x, g.y);
      if (done) g.on = false; else requestAnimationFrame(glideStep);
    }
    let passing = 0;                                            // kdo jen projíždí stránku kolečkem, toho strom nezachytí
    window.addEventListener('wheel', (e) => { if (!scroller.contains(e.target)) passing = e.timeStamp; }, { passive: true, capture: true });
    scroller.addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (e.timeStamp - passing < 300) { passing = e.timeStamp; return; }
      const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? scroller.clientHeight : 1;
      const side = e.shiftKey && !e.deltaX;
      const dx = (side ? e.deltaY : e.deltaX) * unit, dy = side ? 0 : e.deltaY * unit;
      const at = target(), { maxX, maxY } = state.view;
      const canX = dx && (dx < 0 ? at.x > 1 : at.x < maxX - 1), canY = dy && (dy < 0 ? at.y > 1 : at.y < maxY - 1);
      if (!canX && !canY) return;                               // na konci stromu se posouvá dál stránka
      e.preventDefault();
      glideTo(at.x + dx, at.y + dy);
    }, { passive: false });

    /* ---------- posuvník nahoře, popisky generací a šipky ---------- */
    function drawHeads(root, span, cardW, gapX, lastW) {
      headsIn.replaceChildren(...Array.from({ length: span + 1 }, (_, g) => {
        const h = el('span', 'pg-head', root.gen + g ? T.gen(root.gen + g) : T.kitten);
        h.style.left = `${g * (cardW + gapX)}px`; h.style.width = `${g === span ? lastW : cardW}px`;
        return h;
      }));
    }
    let railAt = 0;                                             // poloha, kterou jsme posuvníku nastavili sami
    function measure() {                                        // rozměry se měří jen po vykreslení, ne při každém posunu
      const v = state.view;
      v.maxX = scroller.scrollWidth - scroller.clientWidth;
      v.maxY = v.tall ? scroller.scrollHeight - scroller.clientHeight : 0;
      v.viewH = scroller.clientHeight; v.stageX = stage.offsetLeft;
      box.classList.toggle('has-x', v.maxX > 2); box.classList.toggle('has-heads', v.maxX > 2 || v.maxY > 2);
      railIn.style.width = `${rail.clientWidth + v.maxX}px`;
    }
    function syncBars(x = scroller.scrollLeft, y = scroller.scrollTop) {
      const { maxX, maxY, stageX } = state.view;
      arrows.left.hidden = x < 3; arrows.right.hidden = x > maxX - 3;
      arrows.up.hidden = y < 3 || maxY < 3; arrows.down.hidden = y > maxY - 3;
      rail.scrollLeft = x; railAt = rail.scrollLeft;
      headsIn.style.transform = `translateX(${stageX - x}px)`;
    }
    rail.addEventListener('scroll', () => { if (Math.abs(rail.scrollLeft - railAt) > 1) { railAt = rail.scrollLeft; glide.on = false; scroller.scrollLeft = railAt; } });
    // vlevo a vpravo o jednu generaci, nahoru a dolů o kus výšky okna
    function step(dir) {
      const col = state.view.cardW + state.view.gapX, { x, y } = target(), at = x / col, part = scroller.clientHeight * 0.6;
      if (dir === 'left') glideTo((Math.ceil(at - 0.05) - 1) * col, y);
      if (dir === 'right') glideTo((Math.floor(at + 0.05) + 1) * col, y);
      if (dir === 'up') glideTo(x, y - part);
      if (dir === 'down') glideTo(x, y + part);
    }
    for (const [dir, hold] of Object.entries(arrows)) {         // klepnutí = jeden krok, podržení = posouvá dál
      const b = hold.firstChild;
      let timer = 0, held = false;
      const stop = () => { clearInterval(timer); timer = 0; };
      b.addEventListener('pointerdown', (e) => { if (e.button) return; held = false; stop(); timer = setInterval(() => { held = true; if (hold.hidden) stop(); else step(dir); }, 420); });
      for (const type of ['pointerup', 'pointerleave', 'pointercancel']) b.addEventListener(type, stop);
      b.addEventListener('contextmenu', (e) => e.preventDefault()); // dlouhý stisk na mobilu
      b.addEventListener('click', () => { if (!held) step(dir); held = false; });
    }
    scroller.addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const { tall } = state.view, dir = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: tall && 'up', ArrowDown: tall && 'down' }[e.key];
      if (dir && !arrows[dir].hidden) { e.preventDefault(); step(dir); }
      if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); glideTo(e.key === 'Home' ? 0 : state.view.maxX, target().y); }
    });

    /* ---------- celá obrazovka: strom přes celé okno (funguje i na iPhonu) ---------- */
    function setFull(on) {
      if (!!state.full === on || !box.showPopover) return;
      state.full = on;
      if (on) { box.popover = 'manual'; box.showPopover(); } else { box.hidePopover(); box.removeAttribute('popover'); }
      box.classList.toggle('is-full', on);
      document.documentElement.classList.toggle('pg-lock', on);
      for (let e = box; e.parentElement && e !== document.body; e = e.parentElement) for (const o of e.parentElement.children) if (o !== e && !/^(SCRIPT|STYLE)$/.test(o.tagName)) o.inert = on; // Tab zůstane ve stromu
      bFullText.textContent = on ? T.close : T.full;
      fullIcon.firstChild.setAttribute('d', on ? 'M6 6l12 12M18 6L6 18' : 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5');
      state.shown = null;
      render({ animate: false });
      bFull.focus({ preventScroll: true });
      if (!on) box.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    bFull.hidden = !box.showPopover;
    bFull.addEventListener('click', () => setFull(!state.full));
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.full && !e.defaultPrevented) setFull(false); });

    /* Spojnice: z karty vpravo ven, svisle k otci (nahoru) a matce (dolů) */
    function drawLinks(pos, cardW, gapX, width, height, animate, from = 0, to = height) {
      if (links.w !== width || links.h !== height) { links.w = width; links.h = height; links.setAttribute('width', width); links.setAttribute('height', height); }
      links.setAttribute('viewBox', `0 ${from} ${width} ${height}`);
      const d = { m: '', f: '' };                                // k otci modrá, k matce růžová
      for (const [n, p] of pos) {
        if (p.g === 0) continue;
        const child = pos.get(n >> 1);
        const x1 = child.x + cardW, y1 = child.y + child.h / 2, x2 = p.x, y2 = p.y + p.h / 2;
        if (Math.max(y1, y2) < from - 20 || Math.min(y1, y2) > to + 20) continue; // mimo viditelnou část
        const mx = x1 + gapX / 2, dir = Math.sign(y2 - y1), r = Math.min(8, Math.abs(y2 - y1) / 2);
        d[n % 2 ? 'f' : 'm'] += `M${x1} ${y1}H${mx - r}Q${mx} ${y1} ${mx} ${y1 + dir * r}V${y2 - dir * r}Q${mx} ${y2} ${mx + r} ${y2}H${x2}`;
      }
      // pod čárou širší průsvitná záře (levnější než filtr, který by se počítal při každém snímku)
      if (!links.firstChild) links.append(...['m', 'f'].flatMap((x) => [svgEl('path', { class: `pg-glow pg-link--${x}` }), svgEl('path', { class: `pg-link--${x}` })]));
      ['m', 'm', 'f', 'f'].forEach((x, i) => links.children[i].setAttribute('d', d[x]));
      if (animate) { links.classList.remove('is-drawn'); void links.getBoundingClientRect(); links.classList.add('is-drawn'); }
    }

    /* Drobečková navigace, rozsah generací a stav tlačítek */
    function drawTop(root, span) {
      const ol = el('ol');
      for (const n of pathOf(root.n)) {
        const c = nodes.get(n), li = el('li');
        const item = n === root.n ? el('span', 'pg-crumb') : button('pg-crumb');
        if (n === root.n) item.setAttribute('aria-current', 'true'); else item.addEventListener('click', () => go(n));
        item.classList.add(`pg-crumb--${c.sex || 'x'}`);
        item.title = place(n);
        const t = c.titles.length ? el('small', '', c.titles[0].replace(/\s*\(.*\)/, '')) : null;
        if (t) item.append(t, ' ');
        item.append(c.name);
        li.append(item); ol.append(li);
      }
      crumbs.replaceChildren(ol);
      ol.scrollLeft = ol.scrollWidth;
      range.textContent = T.range(root.gen + 1, root.gen + span, maxGen);
      bHome.disabled = root.n === 1;
      const side = pathOf(root.n)[1];
      bSire.setAttribute('aria-pressed', String(side === 2)); bDam.setAttribute('aria-pressed', String(side === 3));
      bSire.disabled = !known(2); bDam.disabled = !known(3);
      const most = Math.min(maxGen - root.gen, root.depth || 1);  // u staršího předka zbývá generací méně
      swBtns.forEach((b, k) => { const g = k + 2; b.disabled = g > most && g !== state.gens; b.setAttribute('aria-pressed', String(state.gens === g)); });
    }

    /* ---------- pohyb stromem ---------- */
    function go(n, { push = true, mark = null } = {}) {
      if (!known(n)) return;
      const old = state.root;
      if (n !== old) {
        state.root = n;
        if (push) try { history.pushState(null, '', n === 1 ? location.pathname + location.search : `#predek-${n}`); } catch { /* náhled v omezeném okně */ }
        render({ deeper: genOf(n) >= genOf(old) });
        glideTo(0, scroller.scrollTop);
      }
      const target = cards.get(mark || n);
      if (target && (n !== old || mark)) {
        reveal(target);
        if (mark) flash(target);
      }
    }
    // dorovná stránku, jen když cílová karta není vidět
    function reveal(card) {
      const p = state.view.pos.get(+card.dataset.n);
      if (state.view.tall) { glide.on = false; scroller.scrollTop = p.mid + p.h / 2 - scroller.clientHeight / 2; follow(); }
      const y = p.y + stage.getBoundingClientRect().top;
      const h = window.innerHeight;
      if (y < 100 || y + 90 > h) window.scrollBy({ top: y - h / 2, behavior: 'smooth' });
      const x = parseFloat(card.style.transform.slice(10));
      if (x + card.offsetWidth > scroller.scrollLeft + scroller.clientWidth) glideTo(x - 40, scroller.scrollTop);
    }
    function flash(card) { card.classList.remove('is-found'); void card.offsetWidth; card.classList.add('is-found'); setTimeout(() => card.classList.remove('is-found'), 4200); }
    const fromHash = () => { const m = location.hash.match(/^#predek-(\d+)$/); return m && known(+m[1]) ? +m[1] : 1; };

    /* ---------- zvýraznění opakujících se předků ---------- */
    function highlight(key) {
      let hits = 0;
      for (const [n, card] of cards) { const on = !!key && nodes.get(n).key === key; card.classList.toggle('is-same', on); hits += on; }
      stage.classList.toggle('has-same', hits > 1);
      if (hits === 1) for (const card of cards.values()) card.classList.remove('is-same');
    }
    const keyFrom = (e) => { const card = e.target.closest && e.target.closest('.pg-card'); return card && list.contains(card) ? nodes.get(+card.dataset.n).key : null; };
    list.addEventListener('pointerover', (e) => { if (e.pointerType === 'mouse' && !state.pinned) highlight(keyFrom(e)); });
    list.addEventListener('pointerleave', () => { if (!state.pinned) highlight(null); });
    list.addEventListener('focusin', (e) => { if (!state.pinned && e.target.matches(':focus-visible')) highlight(keyFrom(e)); });
    list.addEventListener('focusout', () => { if (!state.pinned) highlight(null); });

    list.addEventListener('click', (e) => {
      const card = e.target.closest('.pg-card');
      if (!card) return;
      const c = nodes.get(+card.dataset.n), copy = e.target.closest('.pg-copy');
      if (copy) copyName(copy, c);
      else if (e.target.closest('.pg-dup')) {                        // ikona „3×“ zvýraznění připne, druhé kliknutí ho zruší
        state.pinned = state.pinned === c.key ? null : c.key;
        highlight(state.pinned);
        for (const [n, k] of cards) { const d = k.querySelector('.pg-dup'); if (d) d.setAttribute('aria-pressed', String(!!state.pinned && nodes.get(n).key === state.pinned)); }
      } else if (card.classList.contains('can-open')) go(c.n);
    });

    /* ---------- posouvání velkého stromu tažením myší ---------- */
    let drag = null, dragged = false;
    scroller.addEventListener('pointerdown', (e) => {
      dragged = false;
      if (e.pointerType !== 'mouse' || e.button || e.offsetX > scroller.clientWidth && e.target === scroller) return;
      glide.on = false;
      drag = { x: e.clientX, y: e.clientY, left: scroller.scrollLeft, top: scroller.scrollTop, trail: [] };
    });
    window.addEventListener('pointermove', (e) => {
      if (!drag) return;
      if (!(e.buttons & 1)) { drag = null; scroller.classList.remove('is-dragged'); return; }
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!dragged && Math.hypot(dx, dy) < 6) return;
      dragged = true; scroller.classList.add('is-dragged');
      drag.trail = [...drag.trail.filter((p) => e.timeStamp - p.t < 90), { t: e.timeStamp, x: e.clientX, y: e.clientY }];
      scroller.scrollLeft = drag.left - dx; scroller.scrollTop = drag.top - dy;
    });
    window.addEventListener('pointerup', (e) => {
      const from = drag && dragged && drag.trail[0];
      if (from && e.timeStamp - drag.trail.at(-1).t < 60) {     // po puštění strom ještě kousek dopluje
        const s = 260 / Math.max(16, e.timeStamp - from.t);
        glideTo(scroller.scrollLeft - (e.clientX - from.x) * s, scroller.scrollTop - (e.clientY - from.y) * s);
      }
      drag = null; scroller.classList.remove('is-dragged');
    });
    scroller.addEventListener('click', (e) => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true); // konec tažení není kliknutí na kočku
    scroller.addEventListener('dragstart', (e) => e.preventDefault());

    /* ---------- hledání ve všech generacích ---------- */
    const byCat = new Map();                                    // jedna kočka → všechna místa, kde v rodokmenu je
    for (const n of [...nodes.keys()].sort((a, b) => a - b)) {
      const c = nodes.get(n);
      if (c.unk || n === 1) continue;
      if (!byCat.has(c.key)) byCat.set(c.key, { c, hay: fold(`${c.name} ${c.titles.join(' ')} ${c.meta}`), at: [] });
      byCat.get(c.key).at.push(n);
    }
    const MAX_CATS = 40, MAX_AT = 6;
    function openResult(n) {
      results.hidden = true;
      // předek se známými rodiči se stane kořenem; jinak ho ukážeme uvnitř stromu jeho potomka
      go(nodes.get(n).depth > 0 ? n : Math.max(1, n >> Math.min(2, genOf(n))), { mark: n });
    }
    function search() {
      const words = fold(input.value).split(/\s+/).filter(Boolean);
      results.replaceChildren();
      if (words.join('').length < 2) { results.hidden = true; return; }
      const hits = [...byCat.values()].filter((x) => words.every((w) => x.hay.includes(w)));
      results.append(el('p', 'pg-count', hits.length ? T.found(hits.length) : T.none));
      const ul = el('ul');
      for (const { c, at } of hits.slice(0, MAX_CATS)) {
        const li = el('li', `pg-hit pg-hit--${c.sex}`);
        const name = el('div', 'pg-name'); badges(c, name); name.append(c.name);
        if (c.meta) name.append(' ', el('span', 'pg-meta', c.meta));
        const copy = copyBtn(c); copy.addEventListener('click', () => copyName(copy, c));
        const where = el('div', 'pg-where');
        for (const n of at.slice(0, MAX_AT)) {
          const b = button('pg-at', place(n));
          b.title = pathOf(n).slice(1).map((i) => (i % 2 ? T.d : T.s)).join(' › ');
          b.setAttribute('aria-label', `${c.name}, ${place(n)}`);
          b.addEventListener('click', () => openResult(n));
          where.append(b);
        }
        if (at.length > MAX_AT) where.append(el('span', 'pg-meta', T.others(at.length - MAX_AT)));
        li.append(name, copy, where); ul.append(li);
      }
      results.append(ul);
      if (hits.length > MAX_CATS) results.append(el('p', 'pg-count', T.more(MAX_CATS)));
      results.hidden = false; results.scrollTop = 0;
    }
    input.addEventListener('input', search);
    input.addEventListener('focus', () => { if (input.value && results.hidden) search(); });
    find.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !results.hidden) { e.preventDefault(); results.hidden = true; input.focus(); results.hidden = true; }
      if (e.key === 'Enter' && e.target === input) { const first = results.querySelector('.pg-at'); if (first) { e.preventDefault(); first.click(); } }
    });
    document.addEventListener('pointerdown', (e) => { if (!find.contains(e.target)) results.hidden = true; });
    find.addEventListener('focusout', (e) => { if (e.relatedTarget && !find.contains(e.relatedTarget)) results.hidden = true; });

    /* ---------- ovládání ---------- */
    bHome.addEventListener('click', () => go(1));
    bSire.addEventListener('click', () => go(2));
    bDam.addEventListener('click', () => go(3));
    // jiné kotvy na stránce (např. #fotky) stromem nehýbou
    window.addEventListener('popstate', () => { if (!location.hash || location.hash.startsWith('#predek-')) go(fromHash(), { push: false }); });

    /* ---------- výměna tabulky za strom ---------- */
    // Když tabulka leží v obalu .pedigree-wrap (posuvný fallback), nahradí se celý obal.
    (table.closest('.pedigree-wrap') || table).replaceWith(box);
    state.root = fromHash();
    render({ animate: false });
    if (state.root > 1 && !window.scrollY) box.scrollIntoView(); // odkaz přímo na předka: strom je až pod fotkami
    let lastW = scroller.clientWidth, lastH = scroller.clientHeight;
    new ResizeObserver(() => {
      const w = scroller.clientWidth, h = scroller.clientHeight, resized = w !== lastW || (state.full && h !== lastH);
      lastW = w; lastH = h;
      if (resized) render({ animate: false });
    }).observe(scroller);
  }

  const start = () => document.querySelectorAll('table.pedigree').forEach(mount);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
