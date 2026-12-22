// =============================================================
//  IMPORT RODOKMENU  (node scripts/import-pedigree.mjs "Adele Vamiron.htm" vrh-a)
//  Když rodokmen koťátka uložený nemáme, složí se z rodokmenů předků:
//    node scripts/import-pedigree.mjs --slozit vrh-h "2=Warek ze Suché||2019|CZ" "3=Adele Vamiron||2017|CZ|Adele Vamiron.htm" …
//    (číslo předka = jméno | tituly oddělené čárkou | rok | země | uložený rodokmen tohoto předka)
//  Převede uloženou stránku rodokmenu (10 generací, tabulka s rowspan)
//  na úsporná data src/data/pedigrees/<název>.json, ze kterých build kreslí tabulky.
//
//  Výstup: cats = seznam různých koček [jméno, tituly[], rok, země],
//          tree = pořadí předků (2 = otec, 3 = matka, 4–7 = prarodiče …), hodnota = index
//          do cats, −1 = neznámý předek. tree[0] odpovídá číslu 2.
//  Majitelé, čísla záznamů ani odkazy se do dat nepřenášejí.
// =============================================================
import { readFile, writeFile } from 'node:fs/promises';

const compose = process.argv[2] === '--slozit';
const [input, name, ...parts] = process.argv.slice(compose ? 3 : 2);
if (compose) parts.unshift(name);
const outName = compose ? input : name;
if (!input || !name) { console.error('Použití: node scripts/import-pedigree.mjs <soubor.htm> <název>'); process.exit(1); }

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s
  .replace(/&#x([\da-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&(\w+);/g, (m, k) => ENT[k] ?? m);

const TITLE = /^(UK Gr Ch & Gr Pr|GD DBL GD CH|SDGC|SW'\d\d|(?:Am\. |US |Sp )?(?:CH|QGC|GRP|IW|GC|DGC|DCH|RGC|SGC|TGC|IC|GIC|EC|GEC|EGIC|SC|WC|IP|GIP|EP|GEP|SP|PR|Pr|GP|GPr|BW|NW|RW|DW|DSM|DVM|DM|JW|Gr Ch)(?: \((?:CFA|FIFe|WCF|TICA|GCCF|ACFA)\))?)(?:,\s*|\s+)/;

function parseCat(raw) {
  const text = decode(raw.replace(/<span[^>]*siredam[^>]*>.*?<\/span>/gis, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
  if (!text || /^(No information in the database|Foundation|Unknown|—|-)$/i.test(text)) return null;
  // "TITULY Jméno, DM, RUS a, 10.07.11, CZ/-"
  const m = text.match(/^(.*?)(?:,\s*(DM|OD|DSM))?\s*,\s*[A-Z]{3}(?: \w+)?(?:,\s*(\d\d)\.(\d\d)\.(\d\d))?(?:,\s*([A-Z]{2}|-)\/([A-Z]{2}|-))?$/);
  if (!m && /,/.test(text)) throw new Error(`Nerozpoznaný záznam: "${text}"`);
  if (!m) return [text, [], null, null]; // jen jméno bez dalších údajů
  let rest = m[1];
  const titles = [];
  for (let t; (t = rest.match(TITLE)); rest = rest.slice(t[0].length)) titles.push(t[1]);
  if (m[2]) titles.push(m[2]); // DM = Distinguished Merit, OD = Outstanding Dam
  const yy = m[5] == null ? null : +m[5];
  const year = yy == null ? null : yy > new Date().getFullYear() % 100 ? 1900 + yy : 2000 + yy;
  return [rest, titles, year, m[6] && m[6] !== '-' ? m[6] : null];
}

// uložená stránka → generace předků [[otec, matka], [prarodiče…], …]
async function readGenerations(file) {
  const html = await readFile(file, 'utf8');
  const gens = new Map(); // rowspan → buňky shora dolů
  for (const [, span, cell] of html.matchAll(/<td class="pedigree(?:_printer)?" rowspan="(\d+)">(.*?)<\/td>/gs)) {
    if (!gens.has(+span)) gens.set(+span, []);
    gens.get(+span).push(parseCat(cell));
  }
  const spans = [...gens.keys()].sort((a, b) => b - a);
  spans.forEach((s, i) => { if (gens.get(s).length !== 2 ** (i + 1)) throw new Error(`Generace ${i + 1}: ${gens.get(s).length} buněk místo ${2 ** (i + 1)}`); });
  return spans.map((s) => gens.get(s));
}

// složení: číslo předka n má svého předka na pozici q (2 = otec …) pod číslem n·2^g + (q − 2^g)
async function composeGenerations(specs, generations = 10) {
  const at = new Map();
  for (const spec of specs) {
    const [n, rest] = spec.split(/=(.*)/s);
    const [cat, titles, year, country, file] = rest.split('|');
    at.set(+n, [cat, titles ? titles.split(',') : [], year ? +year : null, country || null]);
    if (!file) continue;
    (await readGenerations(file)).forEach((cells, i) => cells.forEach((c, k) => {
      const num = +n * 2 ** (i + 1) + k;
      if (num < 2 ** (generations + 1) && !at.has(num)) at.set(num, c);
    }));
  }
  return Array.from({ length: generations }, (_, i) => Array.from({ length: 2 ** (i + 1) }, (_, k) => at.get(2 ** (i + 1) + k) ?? null));
}

const generations = compose ? await composeGenerations(parts) : await readGenerations(input);

// opravy podle chovatele (databáze uvádí jinou zemi): jméno → země
const COUNTRY = { 'Czar Pyotr von Rhiannon': 'DE' };
for (const cells of generations) for (const c of cells) if (c && COUNTRY[c[0]]) c[3] = COUNTRY[c[0]];

const cats = [], index = new Map(), tree = [];
for (const cells of generations) for (const c of cells) {
  if (!c) { tree.push(-1); continue; }
  const key = JSON.stringify(c);
  if (!index.has(key)) { index.set(key, cats.length); cats.push(c); }
  tree.push(index.get(key));
}
const out = `src/data/pedigrees/${outName}.json`;
await writeFile(out, `{\n"generations": ${generations.length},\n"cats": [\n${cats.map((c) => JSON.stringify(c)).join(',\n')}\n],\n"tree": ${JSON.stringify(tree)}\n}\n`);
console.log(`✔ ${out}: ${generations.length} generací, ${tree.filter((x) => x >= 0).length} známých předků z ${tree.length}, ${cats.length} různých koček`);
