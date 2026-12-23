// Překlady dat (titulky videí vrhů, příběhy vrhů, popisky ve videích YouTube).
// Čeština je zdroj; EN a DE jsou tady, ostatní jazyky v data-tr-more.mjs.
import more from './data-tr-more.mjs';

const short = {
  en: {
    'Bonusové video': 'Bonus video',
    'NAROZENÍ': 'BIRTH',
    'PORODNÍ': 'BIRTH',
    'PORODNÍ VÁHA': 'BIRTH WEIGHT',
    'Březí Adélka před porodem': 'Pregnant Adele before giving birth',
    'Březí Vanesska před porodem': 'Pregnant Vanessa before giving birth',
    'Adele – kočka ruské modré ze stanice VAMIRON, CZ': 'Adele – a Russian Blue cat from the VAMIRON, CZ cattery',
    'Adele – první měsíc těhotenství': 'Adele – the first month of pregnancy',
  },
  de: {
    'Bonusové video': 'Bonusvideo',
    'NAROZENÍ': 'GEBURT',
    'PORODNÍ': 'GEBURT',
    'PORODNÍ VÁHA': 'GEBURTSGEWICHT',
    'Březí Adélka před porodem': 'Die trächtige Adele vor der Geburt',
    'Březí Vanesska před porodem': 'Die trächtige Vanessa vor der Geburt',
    'Adele – kočka ruské modré ze stanice VAMIRON, CZ': 'Adele – Russisch Blau aus der Zucht VAMIRON, CZ',
    'Adele – první měsíc těhotenství': 'Adele – der erste Monat der Trächtigkeit',
  },
};

// „7. týden“ (more = „– další video“)
const week = {
  en: (n, extra) => `Week ${n}${extra ? ' – another video' : ''}`,
  de: (n, extra) => `Woche ${n}${extra ? ' – weiteres Video' : ''}`,
};

// „Video, které mapuje 14 týdnů života koťátek vrhu C“
const movie = {
  en: (n, L) => `${n} weeks in the life of the kittens${L ? ` of litter ${L}` : ''} in one video`,
  de: (n, L) => `${n} Wochen im Leben der Kitten${L ? ` des Wurfs ${L}` : ''} in einem Video`,
};

// krátký text videa / popisek tabulky
export const trText = (lang, s) => {
  if (!s || lang === 'cs') return s;
  const d = short[lang];
  if (!d) return s;
  if (d[s]) return d[s];
  let m = /^(\d+)\. týden( – další video)?$/.exec(s);
  if (m) return week[lang](m[1], Boolean(m[2]));
  m = /^Video, které mapuje (\d+) týdnů života koťátek(?: vrhu ([A-H]))?$/.exec(s);
  if (m) return movie[lang](m[1], m[2]);
  return s;
};

// příběhy vrhů
const stories = {
  en: {
    A: ['We had calculated the due date as 8 Feb 2017, but nature moved it to Thursday 9 Feb 2017. At 11 pm Vanessa started having mild contractions and was restless, and it was clear that “D-day” had come. Around 11:30 pm she moved to the bedroom and settled on a blanket in the bed between us. Within 30 minutes her waters broke and Vanessa began thinking about where to give birth.', 'As we expected, she moved from the paper birthing box (a big cardboard box) to the wardrobe (she often opened it and liked it there, so we had prepared that option too), and before she had fully decided on the spot in front of the wardrobe, she started giving birth on the floor. To our surprise she did not meow at all, and in no time the first kitten arrived at 0:05 (10 Feb 2017).', 'Suddenly a black wet little roll (a girl) lay there and Vanessa immediately took over and started licking it. After 10 seconds the first kitten meowed; Vanessa was a little startled, but for mother nature it was probably the signal “here I am, so take care of me”. Vanessa went on drying it, biting through the umbilical cord and eating the placenta.', 'At 5:05 am, within 10 minutes, she delivered the two remaining kittens (boys). Once dried and massaged, the kittens latched on to Vanessa’s nipples and the smacking began. Vanessa purred contentedly and you could see it on her: exhausted, but happy. During the day she went to eat and drink, but she carefully guarded the opening through which we could reach the kittens.', 'What matters to us is that everything happened entirely under Vanessa’s own care and all 4 are healthy. The kittens weigh 113, 115 and 116 grams. We will give them names later, but we will start with A :)'],
    B: ['Pedigree Russian Blue kittens are here. We are delighted that on 3 Jan 2018 Vanessa gave birth to four healthy kittens of litter “B”. The birth went without complications and entirely under Vanessa’s own direction. The vet examined the kittens and Vanessa and confirmed 3 toms and 1 queen. For the first litter “A” Vanessa had chosen the wardrobe she had picked out in advance (even though a paper birthing box was ready).', 'All kittens from this litter already have their owners.'],
    C: ['Russian Blue kittens are here. On 30 June 2018 Adele gave birth to three kittens of litter “C”.'],
    D: ['Exactly two years ago, on 10 Feb 2017, Vanessa gave birth to her first litter: Alexander, Amos and Adele. On 10 Feb 2019 Vanessa again had three kittens, litter D. Vanessa and the kittens are doing well. They are two girls and one boy (confirmed by our vet).'],
    E: ['Russian Blue kittens are here. On 11 May 2019 Adele gave birth to the kittens of litter “E”.'],
    F: ['Pedigree Russian Blue kittens are here ♥ On 6 May 2020 Adele gave birth to five kittens of litter “F” – 4 girls and 1 boy.'],
    G: ['The kittens of litter G are here. On 6 March 2021 Adele gave birth to four kittens of litter “G” – 3 girls and 1 boy.'],
    H: ['The kittens of litter H are here. On 4 Feb 2022 Adele gave birth to three kittens of litter “H”.'],
  },
  de: {
    A: ['Den Geburtstermin hatten wir auf den 8. 2. 2017 berechnet, doch die Natur verschob ihn auf Donnerstag, den 9. 2. 2017. Um 23 Uhr bekam Vanessa leichte Wehen, wurde unruhig, und es war klar, dass der große Tag gekommen war. Gegen 23:30 Uhr zog sie ins Schlafzimmer um und machte es sich auf einer Decke im Bett zwischen uns gemütlich. Innerhalb von 30 Minuten platzte die Fruchtblase, und Vanessa überlegte, wo sie gebären sollte.', 'Wie erwartet wechselte sie von der Wurfkiste (einem großen Pappkarton) zum Kleiderschrank (sie öffnete ihn oft und war gern dort, also hatten wir auch diesen Platz vorbereitet), und bevor sie sich vor dem Schrank endgültig entschieden hatte, begann sie auf dem Boden zu gebären. Zu unserer Überraschung miaute sie überhaupt nicht, und im Handumdrehen war um 0:05 Uhr (10. 2. 2017) das erste Kitten da.', 'Plötzlich lag dort ein schwarzes, nasses Röllchen (ein Mädchen), und Vanessa kümmerte sich sofort und begann es abzulecken. Nach 10 Sekunden miaute das erste Kitten; Vanessa erschrak ein wenig, doch für Mutter Natur war das wohl das Signal „hier bin ich, also kümmere dich“. Vanessa trocknete es weiter, biss die Nabelschnur durch und fraß die Plazenta.', 'Um 5:05 Uhr morgens brachte sie innerhalb von 10 Minuten die zwei übrigen Kitten (Jungen) zur Welt. Nach dem Trocknen und Massieren dockten die Kitten an Vanessas Zitzen an, und das Schmatzen begann. Vanessa schnurrte zufrieden, und man sah ihr an: erschöpft, aber glücklich. Tagsüber ging sie fressen und trinken, bewachte aber sorgfältig die Öffnung, durch die wir zu den Kitten gelangen konnten.', 'Für uns ist wichtig, dass alles ganz unter Vanessas eigener Regie ablief und alle 4 gesund sind. Die Kitten wiegen 113, 115 und 116 Gramm. Die Namen vergeben wir später, aber wir beginnen mit A :)'],
    B: ['Russisch Blau Kitten mit Stammbaum sind da. Wir freuen uns sehr, dass Vanessa am 3. 1. 2018 vier gesunde Kitten des Wurfs „B“ zur Welt gebracht hat. Die Geburt verlief ohne Komplikationen und ganz unter Vanessas Regie. Der Tierarzt untersuchte die Kitten und Vanessa und bestätigte 3 Kater und 1 Kätzin. Für den ersten Wurf „A“ hatte Vanessa den Kleiderschrank gewählt, den sie sich vorher ausgesucht hatte (obwohl eine Wurfkiste bereitstand).', 'Alle Kitten dieses Wurfs haben bereits ihre Besitzer.'],
    C: ['Russisch Blau Kitten sind da. Am 30. 6. 2018 brachte Adele drei Kitten des Wurfs „C“ zur Welt.'],
    D: ['Genau zwei Jahre zuvor, am 10. 2. 2017, brachte Vanessa ihren ersten Wurf zur Welt: Alexander, Amos und Adele. Am 10. 2. 2019 bekam Vanessa wieder drei Kitten, den Wurf D. Vanessa und den Kitten geht es gut. Es sind zwei Mädchen und ein Junge (das hat uns auch die Tierärztin bestätigt).'],
    E: ['Russisch Blau Kitten sind da. Am 11. 5. 2019 brachte Adele die Kitten des Wurfs „E“ zur Welt.'],
    F: ['Russisch Blau Kitten mit Stammbaum sind da ♥ Am 6. 5. 2020 brachte Adele fünf Kitten des Wurfs „F“ zur Welt – 4 Mädchen und 1 Junge.'],
    G: ['Die Kitten des Wurfs G sind da. Am 6. 3. 2021 brachte Adele vier Kitten des Wurfs „G“ zur Welt – 3 Mädchen und 1 Junge.'],
    H: ['Die Kitten des Wurfs H sind da. Am 4. 2. 2022 brachte Adele drei Kitten des Wurfs „H“ zur Welt.'],
  },
};

for (const [lang, d] of Object.entries(more)) {
  short[lang] = d.short;
  week[lang] = d.week;
  movie[lang] = d.movie;
  stories[lang] = d.stories;
}

export const trStory = (lang, lp) => stories[lang]?.[lp.letter] ?? lp.story;
