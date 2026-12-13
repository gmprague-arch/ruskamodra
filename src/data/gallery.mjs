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

// Záloha pro sekci Instagram, když build-time fetch neproběhne (bez tokenu / API nedostupné)
export const instagramFallback = [
  'kotatka-na-skrabadle',
  'ruska-modra-zelene-oci',
  'kotatka-v-kosiku',
  'ruska-modra-na-cervenem',
  'tri-kotatka-ruske-modre',
  'ruska-modra-vanoce',
];
