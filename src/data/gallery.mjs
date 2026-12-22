// =============================================================
//  KURÁTORSKÁ FOTOGALERIE – dominantní jsou koťátka
//  src = název souboru v src/images-src (bez přípony).
//  Alt texty jsou v i18n souborech pod klíčem images.<src>.
// =============================================================
export const gallery = [
  'kotatka-s-obojky',
  'kotatka-v-kosiku',
  'tri-kotatka-ruske-modre',
  'kotatka-na-dece',
  'kote-s-detmi-socializace',
  'kotatka-v-pelisku',
  'kotatka-na-skrabadle',
  'spici-ruska-modra-s-kotetem',
  'vanessa-ruska-modra',
  'adele-ruska-modra',
];

// Fotky v sekci Facebook: koťátka zblízka, jiná než u Instagramu a v galerii
export const facebookPhotos = [
  'domov-cathleen-2',
  'domov-alexander-1',
  'domov-cliff-3',
  'domov-cathleen-3',
  'domov-alexander-4',
  'domov-cliff-2',
];

// Záloha pro sekci Instagram, když build-time fetch neproběhne (bez tokenu / API nedostupné)
export const instagramFallback = [
  'kotatka-na-skrabadle',
  'ruska-modra-zelene-oci',
  'kotatka-v-kosiku',
  'ruska-modra-na-cervenem',
  'tri-kotatka-ruske-modre',
  'ruska-modra-vanoce',
];
