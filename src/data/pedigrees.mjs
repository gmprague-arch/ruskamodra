// =============================================================
//  RODOKMENY KOŤAT – které vrhy mají stránku s rodokmenem
//  Data předků: src/data/pedigrees/<file>.json (vytvoří scripts/import-pedigree.mjs).
//  Sourozenci z jednoho vrhu mají stejné předky, stačí jeden soubor na vrh.
// =============================================================
import { existsSync, readFileSync } from 'node:fs';
import { litterPages } from './litter-pages.mjs';

// false = stránky rodokmenů mají noindex a nejsou v sitemap.xml.
// Až je budete chtít ukázat ve vyhledávačích, změňte na true.
export const pedigreesIndexed = false;

const files = { A: 'vrh-a' };                       // vrh → soubor s předky
const females = { A: ['Adele'] };                   // ostatní koťata vrhu jsou kocouři

// Kulaté portréty v kartách: public/img/rodokmen-<koťátko>.jpg a fotky rodičů (číslo předka → soubor)
const parentPhotos = { A: { 3: '/img/rodokmen-vanessa.jpg' } };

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
    name: k.name, fullName: `${k.name} Vamiron`, sex: females[letter].includes(k.name) ? 'f' : 'm', data,
    photo: `/img/rodokmen-${kittenSlug(k.name)}.jpg`, photos: parentPhotos[letter] ?? {},
  }));
});
export const pedigreeOf = (letter, name) => pedigrees.find((p) => p.letter === letter && p.name === name);
