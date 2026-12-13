// =============================================================
//  2 DOPORUČENÉ CHOVATELSKÉ STANICE
//  Jazykově neutrální údaje. Texty (popis, lokalita) jsou v src/i18n/<jazyk>.mjs
//  pod klíčem catteries.items.<id>.
//
//  Odkazy převzaty ze starého webu. Stanice nemají Instagram – kontakt vede
//  na jejich web nebo Facebook. Comtessa ukončila chov (12/2026). Všechny 4 odznaky potvrdil chovatel (12/2026).
//  Volitelně lze doplnit region (město/kraj) – zobrazí se na kartě.
// =============================================================
export const catteries = [
  {
    id: 'tashidele',
    name: 'TASHIDELE, CZ',
    url: 'https://tashidele.estranky.cz/clanky/kontakt/',
    ctaType: 'web',            // web | instagram | facebook
    instagram: null,
    facebook: null,
    country: 'CZ',
    region: null,              // volitelně např. 'Praha'
    // Odznaky: pedigree (PP FIFe), health (zdravotní testy rodičů), social (rodinná socializace),
    // vet (očkování + čip + EU pas) – potvrzeno.
    badges: ['pedigree', 'health', 'social', 'vet'],
    monogram: 'T',
  },
  {
    id: 'sirimal',
    name: 'Sirimal Cat, CZ',
    url: 'https://sirimal-cat.cz/kontakt/',
    ctaType: 'web',
    instagram: null,
    facebook: null,
    country: 'CZ',
    region: null,
    badges: ['pedigree', 'health', 'social', 'vet'],
    monogram: 'S',
  },
];
