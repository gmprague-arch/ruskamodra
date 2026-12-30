# ruskamodra – nový web (10 jazyků)

Statický web bez databáze a backendu na adrese <https://www.ruskamodra.cz>. Běží na **GitHub Pages**: po každém sloučení do větve `main` se sám sestaví a zveřejní.

**Lighthouse (mobil, lokálně):** úvod 100 / 100 / 100 / 100, přenos cca 350 kB (původně cca 30 MB). CLS 0.

---

## Rychlý start

Potřebujete jen [Node.js 20+](https://nodejs.org).

```bash
npm install          # jednou (stáhne sharp pro převod fotek)
npm run images       # fotky z src/images-src → AVIF/WebP/JPEG v public/img (pár minut, nutné před prvním buildem)
npm run build        # vygeneruje dist/ (hotový web) a nahled/ (pro otevření z disku)
npm run serve        # náhled na http://localhost:8080 (včetně bezpečnostních hlaviček, které GitHub Pages neposílá)
```

Na Windows stačí totéž v PowerShellu ve složce projektu.

### Jak si web prohlédnout

- **Nejjednodušší:** dvojklik na `nahled/index.html`. Tahle kopie má relativní cesty a vložená písma,
  takže funguje přímo z disku v jakémkoli prohlížeči.
- **Složka `dist/` je hotový web**, přesně ten, který se zveřejňuje na GitHub Pages. Z disku dvojklikem fungovat nebude,
  protože používá cesty od kořene webu a přísné bezpečnostní hlavičky – to je správně.
- Věrný náhled produkce: `npm run serve` a otevřít http://localhost:8080.

---

## Co kde upravit

| Co | Soubor |
|---|---|
| Doména, jazyky, Instagram/YouTube/Facebook, e-mail, statistiky kanálu | `site.config.mjs` |
| URL slugy pro všech 10 jazyků | `site.config.mjs` → `routes` |
| Všechny české texty, SEO titulky, popisky, FAQ, alt texty | `src/i18n/cs.mjs` |
| Doporučená stanice (odkazy, lokalita, odznaky) | `src/data/catteries.mjs` |
| Vybraná YouTube videa | `src/data/videos.mjs` |
| Náhledy videí bez staré adresy ruskamodra.com | `src/data/yt-frames.mjs` |
| Fotogalerie | `src/data/gallery.mjs` + fotky do `src/images-src/` |
| Design (barvy, sklo, odlesky) | `src/assets/css/main.css` |
| Interaktivita (oči, lightbox, YouTube facade) | `src/assets/js/main.js` |

Hledejte v souborech `TODO` – to jsou místa, kde chybí údaje.

---

## Stránky koťat (fotky, váhové přírůstky a rodokmen)

Každé koťátko má stránku, např. `/vrhy-kotatek/vrh-a/adele-vamiron/`: nahoře základní údaje, pak fotky (když nějaké má) a pod nimi rodokmen. Odkaz na ni je jméno na kartě koťátka na stránce vrhu. Build vypíše běžnou tabulku `<table class="pedigree">` s 10 generacemi
a `pedigree.js` ji v prohlížeči nahradí interaktivním stromem. Bez JavaScriptu zůstane tabulka.

- **Další vrh:** `node scripts/import-pedigree.mjs "Cindy Vamiron.htm" vrh-c` a pak doplnit vrh do `files` a `females` v `src/data/pedigrees.mjs`.
- **Vyhledávače:** rodokmeny jsou povolené pro vyhledávače a jsou v sitemapě. Když v `src/data/pedigrees.mjs` nastavíte `pedigreesIndexed = false`, dostanou `noindex` a ze sitemapy zmizí.
- **Vzhled a chování:** `src/assets/css/pedigree.css` a `src/assets/js/pedigree.js`. Oba soubory fungují i samostatně, stačí do hlavičky stránky s tabulkou vložit:

```html
<link rel="stylesheet" href="pedigree.css">
<script src="pedigree.js" defer></script>
```

- **Ukázka v jednom souboru:** po buildu `node scripts/pedigree-demo.mjs <složka>`.

---

## Fotky koťat

- **Odkud:** původní fotky zůstávají ve složce `VRHY FOTO/<vrh>/<koťátko>/` v počítači a do repozitáře se nedávají.
- **Výřezy:** `src/data/kitten-photos.mjs`. Formáty jsou 4:5 na výšku, 3:2 na šířku a 1:1 čtverec. `cela` = celá fotka, když by se kočka do formátu nevešla celá. `circles` jsou kolečka koťat i rodičů: velká celá hlava s ušima, kolem ní úzký okraj a dole kousek těla. Vzorem je kolečko Vanessy. Klíč je jméno bez diakritiky malými písmeny s pomlčkami, u otce i s titulem a zemí (např. `ic-benjamin-cz`).
- **Příkaz:** `npm run fotky -- "C:\cesta\VRHY FOTO"` vytvoří `public/foto/` (nejvýš Full HD, bez EXIF a GPS), náhledy a kolečka. Pak `npm run build`.
- Koťátko bez fotek v tomto seznamu ukáže starší fotky `domov-<jméno>-1` až `5` (Cathleen, Cliff). Když nemá žádné, je na stránce jen rodokmen.

## Každá úprava platí pro všechny jazyky

Obsah, fotky, rodokmeny i odkazy měňte vždy zároveň ve všech 10 jazycích (CS, EN, DE, SK, PL, HU, RU, ES, PT, JA). Kde texty jsou:

- `src/i18n/<jazyk>.mjs`: texty stránek; `src/data/articles.<jazyk>.mjs`: články (čeština v `articles.mjs`)
- `src/i18n/data-tr.mjs` (EN, DE) a `data-tr-more.mjs` (ostatní): příběhy vrhů a popisky videí
- `src/data/videos.mjs` (CS, EN, DE) a `src/i18n/videos-tr.mjs` (ostatní): vybraná videa z YouTube
- `src/i18n/privacy.mjs`: ochrana osobních údajů; `src/assets/js/pedigree.js` → `TEXTS`: ovládání rodokmenu

## Náhled do počítače

`npm run build && npm run nahled` vytvoří složku `nahled-pc/`: jeden soubor HTML na jazyk (`index.html` je čeština) a společné styly a skripty. Otevírá se dvojklikem, přepínač jazyků funguje. Fotky se berou z ostrého webu, takže je potřeba internet. Fotky, které na webu ještě nejsou, předejte jako parametr: `npm run nahled -- /foto/vrh-a/nova.jpg`.

## Jednotný vzhled koček

Kočky a matky jsou vždy růžové (`#F08FB0`), kocouři a otcové modří (`#60A5FA`): kolečko, rámeček i záře karty. Platí to pro stránky vrhů, stránky koťat i rodokmeny, pro všechny kočky stejně. Karty rodičů kreslí jedna funkce `parentCards` v `src/templates/pages.mjs`.

## Přidání dalšího jazyka

1. Zkopírujte a přeložte soubory z předchozího seznamu, s klíčovými slovy podle toho, jak lidé v dané zemi hledají.
2. V `site.config.mjs` doplňte jazyk do `languages` a adresy do `routes`.
3. `npm run build`: stránky, hreflang, sitemapa i přepínač jazyků vzniknou samy.

Pozn. k písmům: ruština používá `inter-cyrillic`, nadpisy v ruštině a japonštině jedou systémovým písmem, protože Fraunces tyto znaky nemá.

---

## SEO

- Kanonické URL, kompletní `hreflang` včetně `x-default`, `sitemap.xml` s `xhtml:link`, `robots.txt`.
- JSON-LD: `Organization`, `WebSite`, `WebPage`/`CollectionPage`/`AboutPage`, `BreadcrumbList`,
  `ItemList` (doporučená stanice), `VideoObject` (6 videí s datem a délkou z YouTube), `FAQPage` (na úvodu).
- Open Graph + Twitter Card, obrázek 1200×630.
- Ověření: <https://search.google.com/test/rich-results> a <https://validator.schema.org>.

## Výkon

- Fotky: AVIF → WebP → JPEG, `srcset` 400–1600 px, `width`/`height` (nulový CLS), `loading="lazy"`,
  hero s `fetchpriority="high"`. EXIF/GPS se odstraňují.
- YouTube **facade**: jen náhled + skleněné tlačítko Play, přehrávač z `youtube-nocookie.com` až po kliknutí.
- Fonty hostované lokálně (GDPR), jen latin + latin-ext, `font-display: swap`.
- Jeden CSS (75 kB) a jeden JS (22 kB) s hashem v názvu, stránky koťat navíc `pedigree.css` a `pedigree.js`.

## Bezpečnost

GitHub Pages neumožňují nastavit vlastní HTTP hlavičky. Na webu proto platí jen to, co je přímo ve stránkách, a co dělá GitHub sám:

- přísná CSP ve značce `<meta>` (jen vlastní doména, `i.ytimg.com` pro náhledy, `youtube-nocookie.com` pro přehrávač a Google Analytics, když je vyplněné `gaId`),
- přesměrování z http na https,
- žádné tokeny v prohlížeči, externí odkazy mají `rel="noopener noreferrer"`, e-mail se skládá až v prohlížeči (ochrana proti botům).

Hlavička HSTS, `X-Frame-Options` a další se tedy neposílají. Build je sice zapisuje do `dist/_headers` (Netlify, Cloudflare Pages),
`dist/.htaccess` (Apache) a `dist/vercel.json` (Vercel), ale GitHub Pages tyto soubory nepoužívají. Uplatnily by se až při přechodu na jiný hosting.

## Instagram – nejnovější příspěvky

`npm run instagram` stáhne 6 nejnovějších příspěvků **při buildu** (token nikdy není v prohlížeči),
uloží náhledy lokálně jako WebP do `public/ig/` a build je zobrazí. Bez tokenu nebo když API neodpovídá
se ukáže záložní galerie z vlastních fotek – web nikdy nespadne ani nezpomalí.

Token: Meta for Developers → aplikace s produktem *Instagram API with Instagram Login* → long-lived token
pro účet @vanesska_cat (musí být profesionální/creator účet). Lokálně: `IG_ACCESS_TOKEN=xxx npm run instagram`.

## Automatické nasazení

`.github/workflows/pages.yml` po každém sloučení do větve `main` sestaví web (`node scripts/build.mjs`) a zveřejní ho na GitHub Pages.
Žádné tajné klíče nepotřebuje. Fotky, tapety ani příspěvky z Instagramu při nasazení nevznikají: připravte je předem v počítači a uložte do repozitáře.

## Licence fontů

Inter a Fraunces – SIL Open Font License (viz `src/assets/fonts/LICENSE-*.txt`).

## Google Analytics a cookie lišta

- Měřicí ID je v `site.config.mjs` → `gaId` (převzato ze starého webu). Prázdná hodnota GA úplně vypne.
- GA se **nenačte, dokud návštěvník neklikne „Povolit analytiku“** v cookie liště (GDPR). Volba se ukládá v `localStorage`, změnit ji jde odkazem „Nastavení cookies“ v patičce. Při odmítnutí se smažou cookies `_ga*`.
- CSP (značka `<meta>` i soubory `_headers`, `.htaccess` a `vercel.json`) povoluje Google jen tehdy, když je `gaId` vyplněné.
