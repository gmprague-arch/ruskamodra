// =============================================================
//  RODOKMENY KOŤAT – které vrhy mají stránku s rodokmenem
//  Data předků: src/data/pedigrees/<file>.json (vytvoří scripts/import-pedigree.mjs).
//  Sourozenci z jednoho vrhu mají stejné předky, stačí jeden soubor na vrh.
// =============================================================
import { existsSync, readFileSync } from 'node:fs';
import { litterPages } from './litter-pages.mjs';

// true = rodokmeny jsou v sitemap.xml a smí do vyhledávačů; false = noindex a mimo sitemap.
export const pedigreesIndexed = true;

// vrh → soubor s předky; vrhy se stejnými rodiči mají stejný soubor
//   A, B, D: Czar Pyotr × Vanessa · C, E: Benjamin × Adele · F, G: Cid × Adele · H: Warek × Adele
const files = { A: 'vrh-a', B: 'vrh-a', C: 'vrh-c', D: 'vrh-a', E: 'vrh-c', F: 'vrh-g', G: 'vrh-g', H: 'vrh-h' };
// kočičky; ostatní koťata jsou kocouři
export const females = new Set(['Adele', 'Bella Mia', 'Cathleen', 'Cindy', 'Dorothy', 'Debbie', 'Elizabeth', 'Ema', 'Fabiana', 'Freya', 'Fiona', 'Florence', 'Gelja', 'Gina', 'Grace']);

// Kulaté portréty v kartách: public/img/rodokmen-<koťátko>.jpg a fotky rodičů (číslo předka → soubor)
// 3 = matka, 7 = babička z matčiny strany. Koťátko bez fotky má siluetu kočky.
const VANESSA = '/img/rodokmen-vanessa.jpg', ADELE = '/img/rodokmen-adele.jpg', PYOTR = '/img/rodokmen-ch-czar-pyotr-von-rhiannon-de.jpg';
const photosOf = (mother) => (mother === 'Vanessa' ? { 2: PYOTR, 3: VANESSA } : { 3: ADELE, 6: PYOTR, 7: VANESSA });

export const kittenSlug = (name) => name.toLowerCase().replace(/[^a-z]+/g, '-');

// Fotka koťátka do kolečka na stránce vrhu. Stačí přidat čtvercový soubor public/img/rodokmen-<koťátko>.jpg
// (např. rodokmen-bella-mia.jpg); dokud chybí, ukáže se silueta kočky.
export const kittenPhoto = (name) => {
  const file = `/img/rodokmen-${kittenSlug(name)}.jpg`;
  return existsSync(new URL(`../../public${file}`, import.meta.url)) ? file : null;
};

export const pedigrees = Object.entries(files).flatMap(([letter, file]) => {
  const data = JSON.parse(readFileSync(new URL(`./pedigrees/${file}.json`, import.meta.url), 'utf8'));
  const lp = litterPages.find((x) => x.letter === letter);
  return lp.kittens.map((k) => ({
    key: `pedigree-${kittenSlug(k.name)}`, slug: kittenSlug(k.name), letter, born: lp.born,
    name: k.name, fullName: `${k.name} Vamiron`, sex: females.has(k.name) ? 'f' : 'm', data,
    photo: kittenPhoto(k.name) ?? `/img/rodokmen-silueta-${females.has(k.name) ? 'f' : 'm'}.svg`, photos: photosOf(lp.mother),
  }));
});
export const pedigreeOf = (letter, name) => pedigrees.find((p) => p.letter === letter && p.name === name);
