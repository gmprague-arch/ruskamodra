# ruskamodra.cz – pravidla pro úpravy (i z mobilu)

Statický web (Node, bez databáze) v 10 jazycích. Po sloučení do větve `main` se sám nasadí na www.ruskamodra.cz (GitHub Pages, `.github/workflows/pages.yml`). Podrobnosti jsou v `README.md`.

Majitel píše česky a upravuje web hlavně z mobilu. Odpovídej česky, stručně a bez technického žargonu.

## Jak pracovat

- Nikdy nepushuj přímo do `main`. Každá úprava jde na novou větev a do pull requestu, který majitel sloučí na GitHubu.
- Před otevřením pull requestu spusť `node scripts/build.mjs`. Když build neprojde, pull request neotvírej a napiš proč.
- Do popisu pull requestu napiš česky jednou dvěma větami, co se změnilo a na kterých stránkách to bude vidět.
- Nic nemaž a nepřepisuj mimo to, co majitel zadal.

## Každá změna platí pro všech 10 jazyků

CS, EN, DE, SK, PL, HU, RU, ES, PT, JA. Texty, fotky, odkazy i rodokmeny měň vždy ve všech jazycích najednou. Kde co je, ukazuje sekce „Každá úprava platí pro všechny jazyky" v `README.md`. Nové texty přelož; když si u jazyka nejsi jistý, napiš to do pull requestu.

## Přidání fotek koťátka (typický případ z WhatsAppu nebo e-mailu)

Fotky majitel pošle jako přílohu zprávy. Zjisti z jeho zprávy, o které koťátko a vrh jde. Když to chybí, zeptej se.

1. Originál ulož do `src/images-src/` (např. `src/images-src/nove/<vrh>/<kotatko>-<datum>.jpg`). Originály starších fotek jsou jen v počítači majitele, v repozitáři nejsou.
2. **Nespouštěj `npm run fotky` pro koťátko, které už nějaké fotky má.** Skript smaže všechny jeho stávající výstupy `<kotatko>-vamiron-*` a znovu je vytvoří jen z originálů, které v repozitáři nejsou. Bylo by to ztracené.
3. Místo toho zpracuj jen novou fotku stejným postupem, jaký používá `scripts/kitten-photos.mjs`:
   - výřez ve formátu `4x5` (na výšku), `3x2` (na šířku), `1x1` (čtverec) nebo `cela`, tak aby se kočka celá vešla,
   - velká fotka nejvýš 1920 px na delší straně (JPEG, kvalita 82, mozjpeg), bez EXIF a GPS,
   - náhledy WebP o výšce 320 a 640 px do `nahled/`,
   - soubory pojmenuj `public/foto/vrh-<x>/<kotatko>-vamiron-<NN>.jpg` s dalším volným číslem,
   - doplň záznam do `data/kitten-photos.json` a stejnou fotku do `src/data/kitten-photos.mjs` (soubor s cestou `src/…`), aby ji znal i pozdější běh skriptu.
4. U koťátka, které ještě žádné fotky nemá, stačí přidat nový záznam a postup výše.
5. Pomocné skripty piš do dočasné složky mimo repozitář, ne do `scripts/`.
6. Do pull requestu přilož náhled výřezu, aby majitel viděl, jak fotka vyjde.

## Po každé úpravě

Zkontroluj `node scripts/build.mjs`, a pokud se změnily fotky nebo texty, podívej se, že odkazy a obrázky nové stránky existují v `dist/`.
