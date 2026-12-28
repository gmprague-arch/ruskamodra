// =============================================================
//  ZÁSADY OCHRANY OSOBNÍCH ÚDAJŮ (všech 10 jazyků)
//  Stránka je potřeba i pro ověření aplikace v Google Cloud
//  (obrazovka souhlasu OAuth → „Odkaz na zásady ochrany soukromí“).
//  Odstavce mohou obsahovat HTML. {email} se nahradí odkazem na e-mail
//  (skládá se až v prohlížeči kvůli ochraně před boty).
// =============================================================

const L = (href, text) => `<a href="${href}" target="_blank" rel="noopener noreferrer">${text}</a>`;
const APP = 'VAMIRON, CZ – Russian Blue Cats';
const YT = L('https://www.youtube.com/@RussianBlueKitten', 'youtube.com/@RussianBlueKitten');
const GOOGLE_PRIVACY = 'https://policies.google.com/privacy';
const YT_TERMS = 'https://www.youtube.com/t/terms';
const API_POLICY = 'https://developers.google.com/terms/api-services-user-data-policy';
const PERMISSIONS = 'https://myaccount.google.com/permissions';
const GA_PRIVACY = 'https://support.google.com/analytics/answer/6004245';
const GH_PRIVACY = 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement';
const UOOU = 'https://uoou.gov.cz';

export const privacy = {
  cs: {
    meta: {
      title: 'Zásady ochrany osobních údajů | VAMIRON, CZ',
      description:
        'Jak web ruskamodra.cz a aplikace VAMIRON, CZ – Russian Blue Cats zachází s osobními údaji: Google Analytics jen se souhlasem, YouTube až po kliknutí, přístup k údajům YouTube přes Google API.',
      navLabel: 'Ochrana osobních údajů',
      crumb: 'Ochrana osobních údajů',
      h1: 'Zásady ochrany osobních údajů',
      lead: 'Web ruskamodra.cz nemá formuláře, registrace ani e-shop. Osobních údajů zpracováváme co nejméně a tady přesně popisujeme, které a proč.',
    },
    updated: 'Platné od 17. 12. 2026',
    sections: [
      {
        h2: '1. Kdo údaje zpracovává',
        p: [
          'Správcem osobních údajů je <strong>Miroslav Čech</strong>, Praha, Česká republika, provozovatel webu <strong>ruskamodra.cz</strong>, chovatelské stanice VAMIRON, CZ a YouTube kanálu <strong>VAMIRON, CZ – Russian Blue Cats</strong> (' + YT + ').',
          'S jakýmkoli dotazem nebo žádostí k osobním údajům nám napište na e-mail: {email}.',
        ],
      },
      {
        h2: '2. Návštěva webu',
        p: [
          'Web je čistě statický. Nemá kontaktní formuláře, uživatelské účty ani platby, takže od vás žádné údaje sami nesbíráme.',
          'Web hostuje GitHub Pages (GitHub, Inc.). Při každé návštěvě server technicky zpracuje IP adresu a údaje o prohlížeči, aby vám mohl stránku doručit a chránit ji před útoky. Tyto záznamy nevidíme a zpracovává je GitHub podle svých ' + L(GH_PRIVACY, 'zásad ochrany soukromí') + '.',
        ],
      },
      {
        h2: '3. Cookies a Google Analytics',
        p: [
          'Návštěvnost měříme pomocí Google Analytics 4 (Google Ireland Ltd.). Analytické cookies se uloží a měřicí skript se načte <strong>jen tehdy, když s tím v liště vyslovíte souhlas</strong>. Bez souhlasu se nic neměří. Údaje jsou souhrnné a slouží jen k tomu, abychom věděli, které stránky lidi zajímají. Podrobnosti najdete v ' + L(GA_PRIVACY, 'informacích Google o ochraně dat v Analytics') + '.',
          'Souhlas můžete kdykoli změnit nebo odvolat tlačítkem <strong>Nastavení cookies</strong> v patičce webu. Právním základem je váš souhlas (čl. 6 odst. 1 písm. a GDPR).',
          'Volbu souhlasu si web pamatuje v úložišti vašeho prohlížeče (localStorage), aby se vás neptal znovu.',
        ],
      },
      {
        h2: '4. Videa z YouTube a odkazy na sociální sítě',
        p: [
          'Videa z YouTube se na webu zobrazují jen jako náhledový obrázek. Přehrávač z youtube-nocookie.com se načte <strong>až po kliknutí na video</strong>. Teprve potom se propojíte se službou Google a platí ' + L(GOOGLE_PRIVACY, 'zásady ochrany soukromí Google') + '.',
          'Odkazy na Instagram, Facebook, YouTube a weby doporučených chovatelských stanic vedou na cizí stránky. Jejich zpracování údajů řídí jejich provozovatelé.',
        ],
      },
      {
        h2: '5. Aplikace „' + APP + '“ a údaje z Google / YouTube',
        p: [
          'Aplikace <strong>' + APP + '</strong> je nástroj, který přes <strong>YouTube API Services</strong> pracuje s naším vlastním YouTube kanálem. Používá ji jen správce kanálu, tedy my. Není určená veřejnosti a nikdo jiný se do ní nepřihlašuje.',
          '<strong>K jakým údajům přistupuje:</strong> po přihlášení účtem Google a vašem výslovném souhlasu na obrazovce Google jen k údajům YouTube kanálu v rozsahu oprávnění, která na této obrazovce schválíte. Typicky jde o statistiky kanálu a videí (počty zhlédnutí, odběratelů a videí), seznam videí a playlistů a jejich názvy, popisy a titulky v jednotlivých jazycích.',
          '<strong>K čemu údaje používá:</strong> jen ke správě kanálu (například doplnění názvů, popisů a titulků v 9 jazycích) a k zobrazení souhrnných veřejných čísel kanálu na tomto webu (například „284 000+ zhlédnutí na YouTube“). K ničemu jinému.',
          '<strong>Sdílení:</strong> údaje z Google API neprodáváme, nepronajímáme, nepoužíváme k reklamě ani je nepředáváme třetím stranám. Na webu se zveřejňují jen souhrnná čísla, která jsou na YouTube stejně veřejná.',
          '<strong>Uložení a ochrana:</strong> přihlašovací tokeny Google se uchovávají jen u správce kanálu, chráněné a nejsou součástí webu ani jeho zdrojového kódu. Uchovávají se jen po dobu, kdy je aplikace propojená; po odvolání přístupu je smažeme.',
          '<strong>Odvolání přístupu:</strong> přístup aplikace k účtu Google můžete kdykoli zrušit na stránce ' + L(PERMISSIONS, 'Oprávnění účtu Google') + '. O smazání uložených údajů můžete požádat e-mailem.',
          'Používáním aplikace souhlasíte se ' + L(YT_TERMS, 'smluvními podmínkami YouTube') + ' a berete na vědomí ' + L(GOOGLE_PRIVACY, 'zásady ochrany soukromí Google') + '.',
          'Používání a předávání informací získaných z Google API se řídí ' + L(API_POLICY, 'zásadami Google API Services User Data Policy') + ', včetně požadavků na omezené použití (Limited Use).',
        ],
      },
      {
        h2: '6. Komunikace e-mailem a přes sociální sítě',
        p: [
          'Když nám napíšete e-mail nebo zprávu na Instagramu či Facebooku, použijeme vaše jméno, kontakt a obsah zprávy jen k odpovědi. Zprávy nepředáváme dál a mažeme je, jakmile už nejsou potřeba. Právním základem je náš oprávněný zájem odpovědět na váš dotaz (čl. 6 odst. 1 písm. f GDPR).',
        ],
      },
      {
        h2: '7. Vaše práva',
        p: [
          'Máte právo na přístup ke svým údajům, jejich opravu nebo výmaz, omezení zpracování, přenositelnost, právo vznést námitku a kdykoli odvolat souhlas. Stačí napsat na {email}.',
          'Pokud si myslíte, že s údaji nezacházíme správně, můžete podat stížnost u Úřadu pro ochranu osobních údajů (' + L(UOOU, 'uoou.gov.cz') + ').',
        ],
      },
      {
        h2: '8. Změny',
        p: ['Tyto zásady můžeme občas upravit, například když přidáme novou funkci. Aktuální verze je vždy na této stránce.'],
      },
      {
        h2: '9. Doporučení chovatelské stanice',
        p: [
          'Za doporučení chovatelské stanice nedostáváme žádnou odměnu. Doporučujeme ji proto, že splňuje pravidla, podle kterých jsme sami chovali.',
        ],
      },
    ],
  },

  en: {
    meta: {
      title: 'Privacy Policy | VAMIRON, CZ',
      description:
        'How ruskamodra.cz and the VAMIRON, CZ – Russian Blue Cats app handle personal data: Google Analytics only with consent, YouTube only after a click, YouTube data accessed via Google APIs.',
      navLabel: 'Privacy policy',
      crumb: 'Privacy policy',
      h1: 'Privacy Policy',
      lead: 'ruskamodra.cz has no forms, accounts or shop. We process as little personal data as possible, and this page explains exactly what and why.',
    },
    updated: 'Effective from 17 December 2026',
    sections: [
      {
        h2: '1. Who is responsible',
        p: [
          'The data controller is <strong>Miroslav Čech</strong>, Prague, Czech Republic, operator of the website <strong>ruskamodra.cz</strong>, the VAMIRON, CZ cattery and the YouTube channel <strong>VAMIRON, CZ – Russian Blue Cats</strong> (' + YT + ').',
          'For any question or request about your personal data, email us at {email}.',
        ],
      },
      {
        h2: '2. Visiting the website',
        p: [
          'The website is fully static. It has no contact forms, user accounts or payments, so we do not collect any data from you ourselves.',
          'The site is hosted on GitHub Pages (GitHub, Inc.). On every visit the server technically processes your IP address and browser details to deliver the page and protect it from attacks. We do not see these logs; GitHub processes them under its ' + L(GH_PRIVACY, 'privacy statement') + '.',
        ],
      },
      {
        h2: '3. Cookies and Google Analytics',
        p: [
          'We measure traffic with Google Analytics 4 (Google Ireland Ltd.). Analytics cookies are set and the script is loaded <strong>only if you agree in the consent banner</strong>. Without consent nothing is measured. The data is aggregated and only tells us which pages people find interesting. See ' + L(GA_PRIVACY, 'Google’s information on data protection in Analytics') + '.',
          'You can change or withdraw your consent at any time with the <strong>Cookie settings</strong> button in the footer. The legal basis is your consent (Art. 6(1)(a) GDPR).',
          'Your choice is remembered in your browser’s storage (localStorage) so we do not ask again.',
        ],
      },
      {
        h2: '4. YouTube videos and links to social networks',
        p: [
          'YouTube videos are shown as a preview image only. The player from youtube-nocookie.com loads <strong>only after you click the video</strong>. Only then do you connect to Google, and the ' + L(GOOGLE_PRIVACY, 'Google Privacy Policy') + ' applies.',
          'Links to Instagram, Facebook, YouTube and the recommended catteries lead to third-party websites whose operators are responsible for their data processing.',
        ],
      },
      {
        h2: '5. The “' + APP + '” app and Google / YouTube data',
        p: [
          '<strong>' + APP + '</strong> is a tool that uses the <strong>YouTube API Services</strong> to work with our own YouTube channel. It is used only by the channel owner (us). It is not offered to the public and nobody else signs in to it.',
          '<strong>Data accessed:</strong> after signing in with a Google account and giving explicit consent on Google’s consent screen, only YouTube channel data within the permissions approved on that screen. Typically this means channel and video statistics (views, subscribers, video count), the list of videos and playlists, and their titles, descriptions and captions in each language.',
          '<strong>How the data is used:</strong> only to manage the channel (for example adding titles, descriptions and captions in 9 languages) and to show aggregated public channel figures on this website (for example “284,000+ views on YouTube”). Nothing else.',
          '<strong>Sharing:</strong> we do not sell, rent or share data obtained from Google APIs with third parties and do not use it for advertising. Only aggregated figures that are already public on YouTube are published on the website.',
          '<strong>Storage and protection:</strong> Google sign-in tokens are kept securely by the channel owner only and are never part of the website or its source code. They are kept only while the app is connected and are deleted once access is revoked.',
          '<strong>Revoking access:</strong> you can remove the app’s access to your Google account at any time on the ' + L(PERMISSIONS, 'Google Account permissions') + ' page. You can request deletion of stored data by email.',
          'By using the app you agree to the ' + L(YT_TERMS, 'YouTube Terms of Service') + ' and acknowledge the ' + L(GOOGLE_PRIVACY, 'Google Privacy Policy') + '.',
          'The app’s use and transfer of information received from Google APIs adheres to the ' + L(API_POLICY, 'Google API Services User Data Policy') + ', including the Limited Use requirements.',
        ],
      },
      {
        h2: '6. Email and social media messages',
        p: [
          'If you email us or message us on Instagram or Facebook, we use your name, contact and message only to reply. We do not pass messages on and delete them when they are no longer needed. The legal basis is our legitimate interest in answering your enquiry (Art. 6(1)(f) GDPR).',
        ],
      },
      {
        h2: '7. Your rights',
        p: [
          'You have the right to access, rectify or erase your data, to restrict processing, to data portability, to object, and to withdraw consent at any time. Just write to {email}.',
          'If you believe we are not handling your data correctly, you can lodge a complaint with the Czech Office for Personal Data Protection (' + L(UOOU, 'uoou.gov.cz') + ') or your local supervisory authority.',
        ],
      },
      {
        h2: '8. Changes',
        p: ['We may update this policy from time to time, for example when we add a new feature. The current version is always on this page.'],
      },
      {
        h2: '9. Cattery recommendation',
        p: [
          'We receive no payment or other reward for recommending the cattery. We recommend it because it meets the rules we followed when we were breeding ourselves.',
        ],
      },
    ],
  },

  de: {
    meta: {
      title: 'Datenschutzerklärung | VAMIRON, CZ',
      description:
        'Wie ruskamodra.cz und die App VAMIRON, CZ – Russian Blue Cats mit personenbezogenen Daten umgehen: Google Analytics nur mit Einwilligung, YouTube erst nach Klick, YouTube-Daten über Google-APIs.',
      navLabel: 'Datenschutz',
      crumb: 'Datenschutz',
      h1: 'Datenschutzerklärung',
      lead: 'ruskamodra.cz hat keine Formulare, Konten oder Shop. Wir verarbeiten so wenige personenbezogene Daten wie möglich und erklären hier genau, welche und warum.',
    },
    updated: 'Gültig ab 17. 12. 2026',
    sections: [
      {
        h2: '1. Verantwortlicher',
        p: [
          'Verantwortlich ist <strong>Miroslav Čech</strong>, Prag, Tschechische Republik, Betreiber der Website <strong>ruskamodra.cz</strong>, der Zucht VAMIRON, CZ und des YouTube-Kanals <strong>VAMIRON, CZ – Russian Blue Cats</strong> (' + YT + ').',
          'Bei Fragen oder Anliegen zu Ihren Daten schreiben Sie uns an {email}.',
        ],
      },
      {
        h2: '2. Besuch der Website',
        p: [
          'Die Website ist rein statisch. Sie hat keine Kontaktformulare, Benutzerkonten oder Zahlungen, wir erheben also selbst keine Daten von Ihnen.',
          'Die Website wird bei GitHub Pages (GitHub, Inc.) gehostet. Bei jedem Besuch verarbeitet der Server technisch Ihre IP-Adresse und Browserdaten, um die Seite auszuliefern und vor Angriffen zu schützen. Diese Protokolle sehen wir nicht; GitHub verarbeitet sie gemäß seiner ' + L(GH_PRIVACY, 'Datenschutzerklärung') + '.',
        ],
      },
      {
        h2: '3. Cookies und Google Analytics',
        p: [
          'Wir messen die Besucherzahlen mit Google Analytics 4 (Google Ireland Ltd.). Analyse-Cookies werden gesetzt und das Skript wird geladen <strong>nur, wenn Sie im Cookie-Banner zustimmen</strong>. Ohne Einwilligung wird nichts gemessen. Die Daten sind zusammengefasst und zeigen uns nur, welche Seiten interessieren. Mehr in den ' + L(GA_PRIVACY, 'Google-Informationen zum Datenschutz in Analytics') + '.',
          'Ihre Einwilligung können Sie jederzeit über die Schaltfläche <strong>Cookie-Einstellungen</strong> in der Fußzeile ändern oder widerrufen. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).',
          'Ihre Wahl wird im Speicher Ihres Browsers (localStorage) gemerkt, damit wir nicht erneut fragen.',
        ],
      },
      {
        h2: '4. YouTube-Videos und Links zu sozialen Netzwerken',
        p: [
          'YouTube-Videos werden nur als Vorschaubild angezeigt. Der Player von youtube-nocookie.com wird <strong>erst nach einem Klick auf das Video</strong> geladen. Erst dann verbinden Sie sich mit Google, und es gilt die ' + L(GOOGLE_PRIVACY, 'Datenschutzerklärung von Google') + '.',
          'Links zu Instagram, Facebook, YouTube und den empfohlenen Zuchtstätten führen zu fremden Websites, für deren Datenverarbeitung deren Betreiber verantwortlich sind.',
        ],
      },
      {
        h2: '5. Die App „' + APP + '“ und Daten von Google / YouTube',
        p: [
          '<strong>' + APP + '</strong> ist ein Werkzeug, das über die <strong>YouTube API Services</strong> mit unserem eigenen YouTube-Kanal arbeitet. Es wird nur vom Kanalinhaber (uns) genutzt, ist nicht öffentlich und niemand sonst meldet sich darin an.',
          '<strong>Abgerufene Daten:</strong> nach Anmeldung mit einem Google-Konto und ausdrücklicher Zustimmung auf dem Google-Zustimmungsbildschirm nur Daten des YouTube-Kanals im Umfang der dort genehmigten Berechtigungen. In der Regel sind das Kanal- und Videostatistiken (Aufrufe, Abonnenten, Anzahl der Videos), die Liste der Videos und Playlists sowie deren Titel, Beschreibungen und Untertitel in den einzelnen Sprachen.',
          '<strong>Verwendung:</strong> nur zur Verwaltung des Kanals (zum Beispiel Titel, Beschreibungen und Untertitel in 9 Sprachen) und zur Anzeige zusammengefasster öffentlicher Kanalzahlen auf dieser Website (zum Beispiel „284.000+ Aufrufe auf YouTube“). Zu nichts anderem.',
          '<strong>Weitergabe:</strong> Daten aus Google-APIs verkaufen, vermieten oder übermitteln wir nicht an Dritte und nutzen sie nicht für Werbung. Auf der Website erscheinen nur zusammengefasste Zahlen, die auf YouTube ohnehin öffentlich sind.',
          '<strong>Speicherung und Schutz:</strong> Google-Anmeldetoken werden nur beim Kanalinhaber geschützt aufbewahrt und sind nie Teil der Website oder ihres Quellcodes. Sie werden nur aufbewahrt, solange die App verbunden ist, und nach Widerruf des Zugriffs gelöscht.',
          '<strong>Widerruf des Zugriffs:</strong> Den Zugriff der App auf Ihr Google-Konto können Sie jederzeit auf der Seite ' + L(PERMISSIONS, 'Berechtigungen des Google-Kontos') + ' entfernen. Die Löschung gespeicherter Daten können Sie per E-Mail verlangen.',
          'Mit der Nutzung der App stimmen Sie den ' + L(YT_TERMS, 'Nutzungsbedingungen von YouTube') + ' zu und nehmen die ' + L(GOOGLE_PRIVACY, 'Datenschutzerklärung von Google') + ' zur Kenntnis.',
          'Die Nutzung und Übertragung von Informationen aus Google-APIs erfolgt gemäß der ' + L(API_POLICY, 'Google API Services User Data Policy') + ', einschließlich der Anforderungen zur eingeschränkten Nutzung (Limited Use).',
        ],
      },
      {
        h2: '6. E-Mail und Nachrichten in sozialen Netzwerken',
        p: [
          'Wenn Sie uns per E-Mail oder über Instagram oder Facebook schreiben, verwenden wir Ihren Namen, Ihre Kontaktdaten und Ihre Nachricht nur zur Antwort. Wir geben Nachrichten nicht weiter und löschen sie, sobald sie nicht mehr benötigt werden. Rechtsgrundlage ist unser berechtigtes Interesse, Ihre Anfrage zu beantworten (Art. 6 Abs. 1 lit. f DSGVO).',
        ],
      },
      {
        h2: '7. Ihre Rechte',
        p: [
          'Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit, Widerspruch und jederzeitigen Widerruf Ihrer Einwilligung. Schreiben Sie einfach an {email}.',
          'Wenn Sie meinen, dass wir mit Ihren Daten nicht richtig umgehen, können Sie sich beim tschechischen Amt für den Schutz personenbezogener Daten (' + L(UOOU, 'uoou.gov.cz') + ') oder bei Ihrer örtlichen Aufsichtsbehörde beschweren.',
        ],
      },
      {
        h2: '8. Änderungen',
        p: ['Wir können diese Erklärung gelegentlich anpassen, zum Beispiel wenn wir eine neue Funktion hinzufügen. Die aktuelle Fassung steht immer auf dieser Seite.'],
      },
      {
        h2: '9. Empfehlung der Zucht',
        p: [
          'Für die Empfehlung der Zucht erhalten wir keine Vergütung. Wir empfehlen sie, weil sie die Regeln erfüllt, nach denen wir selbst gezüchtet haben.',
        ],
      },
    ],
  },

  sk: {
    meta: {
      title: 'Zásady ochrany osobných údajov | VAMIRON, CZ',
      description:
        'Ako web ruskamodra.cz a aplikácia VAMIRON, CZ – Russian Blue Cats zaobchádzajú s osobnými údajmi: Google Analytics len so súhlasom, YouTube až po kliknutí, prístup k údajom YouTube cez Google API.',
      navLabel: 'Ochrana osobných údajov',
      crumb: 'Ochrana osobných údajov',
      h1: 'Zásady ochrany osobných údajov',
      lead: 'Web ruskamodra.cz nemá formuláre, registrácie ani e-shop. Osobných údajov spracúvame čo najmenej a tu presne opisujeme, ktoré a prečo.',
    },
    updated: 'Platné od 17. 12. 2026',
    sections: [
      {
        h2: '1. Kto údaje spracúva',
        p: [
          'Prevádzkovateľom osobných údajov je <strong>Miroslav Čech</strong>, Praha, Česká republika, prevádzkovateľ webu <strong>ruskamodra.cz</strong>, chovateľskej stanice VAMIRON, CZ a YouTube kanála <strong>VAMIRON, CZ – Russian Blue Cats</strong> (' + YT + ').',
          'S akoukoľvek otázkou alebo žiadosťou k osobným údajom nám napíšte na e-mail: {email}.',
        ],
      },
      {
        h2: '2. Návšteva webu',
        p: [
          'Web je čisto statický. Nemá kontaktné formuláre, používateľské účty ani platby, takže od vás sami žiadne údaje nezbierame.',
          'Web hosťuje GitHub Pages (GitHub, Inc.). Pri každej návšteve server technicky spracuje IP adresu a údaje o prehliadači, aby vám mohol stránku doručiť a chrániť ju pred útokmi. Tieto záznamy nevidíme a GitHub ich spracúva podľa svojich ' + L(GH_PRIVACY, 'zásad ochrany súkromia') + '.',
        ],
      },
      {
        h2: '3. Cookies a Google Analytics',
        p: [
          'Návštevnosť meriame pomocou Google Analytics 4 (Google Ireland Ltd.). Analytické cookies sa uložia a merací skript sa načíta <strong>len vtedy, keď s tým v lište vyslovíte súhlas</strong>. Bez súhlasu sa nič nemeria. Údaje sú súhrnné a slúžia len na to, aby sme vedeli, ktoré stránky ľudí zaujímajú. Podrobnosti nájdete v ' + L(GA_PRIVACY, 'informáciách Google o ochrane údajov v Analytics') + '.',
          'Súhlas môžete kedykoľvek zmeniť alebo odvolať tlačidlom <strong>Nastavenie cookies</strong> v pätičke webu. Právnym základom je váš súhlas (čl. 6 ods. 1 písm. a) GDPR).',
          'Voľbu súhlasu si web pamätá v úložisku vášho prehliadača (localStorage), aby sa vás nepýtal znova.',
        ],
      },
      {
        h2: '4. Videá z YouTube a odkazy na sociálne siete',
        p: [
          'Videá z YouTube sa na webe zobrazujú len ako náhľadový obrázok. Prehrávač z youtube-nocookie.com sa načíta <strong>až po kliknutí na video</strong>. Až potom sa spojíte so službou Google a platia ' + L(GOOGLE_PRIVACY, 'zásady ochrany súkromia Google') + '.',
          'Odkazy na Instagram, Facebook, YouTube a weby odporúčaných chovateľských staníc vedú na cudzie stránky. Za ich spracúvanie údajov zodpovedajú ich prevádzkovatelia.',
        ],
      },
      {
        h2: '5. Aplikácia „' + APP + '“ a údaje z Google / YouTube',
        p: [
          'Aplikácia <strong>' + APP + '</strong> je nástroj, ktorý cez <strong>YouTube API Services</strong> pracuje s naším vlastným YouTube kanálom. Používa ju len správca kanála, teda my. Nie je určená verejnosti a nikto iný sa do nej neprihlasuje.',
          '<strong>K akým údajom pristupuje:</strong> po prihlásení účtom Google a výslovnom súhlase na obrazovke Google len k údajom YouTube kanála v rozsahu oprávnení, ktoré sa na tejto obrazovke schvália. Typicky ide o štatistiky kanála a videí (počty zhliadnutí, odberateľov a videí), zoznam videí a playlistov a ich názvy, popisy a titulky v jednotlivých jazykoch.',
          '<strong>Na čo údaje používa:</strong> len na správu kanála (napríklad doplnenie názvov, popisov a titulkov v 9 jazykoch) a na zobrazenie súhrnných verejných čísel kanála na tomto webe (napríklad „284 000+ zhliadnutí na YouTube“). Na nič iné.',
          '<strong>Zdieľanie:</strong> údaje z Google API nepredávame, neprenajímame, nepoužívame na reklamu ani ich neodovzdávame tretím stranám. Na webe sa zverejňujú len súhrnné čísla, ktoré sú na YouTube aj tak verejné.',
          '<strong>Uloženie a ochrana:</strong> prihlasovacie tokeny Google uchováva len správca kanála, sú chránené a nie sú súčasťou webu ani jeho zdrojového kódu. Uchovávajú sa len počas prepojenia aplikácie; po odvolaní prístupu ich zmažeme.',
          '<strong>Odvolanie prístupu:</strong> prístup aplikácie k účtu Google môžete kedykoľvek zrušiť na stránke ' + L(PERMISSIONS, 'Oprávnenia účtu Google') + '. O vymazanie uložených údajov môžete požiadať e-mailom.',
          'Používaním aplikácie súhlasíte so ' + L(YT_TERMS, 'zmluvnými podmienkami YouTube') + ' a beriete na vedomie ' + L(GOOGLE_PRIVACY, 'zásady ochrany súkromia Google') + '.',
          'Používanie a odovzdávanie informácií získaných z Google API sa riadi ' + L(API_POLICY, 'zásadami Google API Services User Data Policy') + ' vrátane požiadaviek na obmedzené použitie (Limited Use).',
        ],
      },
      {
        h2: '6. Komunikácia e-mailom a cez sociálne siete',
        p: [
          'Keď nám napíšete e-mail alebo správu na Instagrame či Facebooku, použijeme vaše meno, kontakt a obsah správy len na odpoveď. Správy neposúvame ďalej a mažeme ich, len čo už nie sú potrebné. Právnym základom je náš oprávnený záujem odpovedať na vašu otázku (čl. 6 ods. 1 písm. f) GDPR).',
        ],
      },
      {
        h2: '7. Vaše práva',
        p: [
          'Máte právo na prístup k svojim údajom, ich opravu alebo vymazanie, obmedzenie spracúvania, prenosnosť, právo namietať a kedykoľvek odvolať súhlas. Stačí napísať na {email}.',
          'Ak si myslíte, že s údajmi nezaobchádzame správne, môžete podať sťažnosť na českom Úrade pre ochranu osobných údajov (' + L(UOOU, 'uoou.gov.cz') + ') alebo na dozornom úrade vo svojej krajine.',
        ],
      },
      {
        h2: '8. Zmeny',
        p: [
          'Tieto zásady môžeme občas upraviť, napríklad keď pridáme novú funkciu. Aktuálna verzia je vždy na tejto stránke.',
        ],
      },
      {
        h2: '9. Odporúčanie chovateľskej stanice',
        p: [
          'Za odporúčanie chovateľskej stanice nedostávame žiadnu odmenu. Odporúčame ju preto, že spĺňa pravidlá, podľa ktorých sme sami chovali.',
        ],
      },
    ],
  },

  pl: {
    meta: {
      title: 'Polityka prywatności | VAMIRON, CZ',
      description:
        'Jak strona ruskamodra.cz i aplikacja VAMIRON, CZ – Russian Blue Cats przetwarzają dane osobowe: Google Analytics tylko za zgodą, YouTube dopiero po kliknięciu, dostęp do danych YouTube przez Google API.',
      navLabel: 'Polityka prywatności',
      crumb: 'Polityka prywatności',
      h1: 'Polityka prywatności',
      lead: 'Strona ruskamodra.cz nie ma formularzy, kont ani sklepu. Przetwarzamy jak najmniej danych osobowych i dokładnie opisujemy tutaj, które i dlaczego.',
    },
    updated: 'Obowiązuje od 17.12.2026',
    sections: [
      {
        h2: '1. Kto przetwarza dane',
        p: [
          'Administratorem danych osobowych jest <strong>Miroslav Čech</strong>, Praga, Czechy, prowadzący stronę <strong>ruskamodra.cz</strong>, hodowlę VAMIRON, CZ i kanał YouTube <strong>VAMIRON, CZ – Russian Blue Cats</strong> (' + YT + ').',
          'W sprawie pytań i wniosków dotyczących danych osobowych napisz do nas e-mail: {email}.',
        ],
      },
      {
        h2: '2. Odwiedzanie strony',
        p: [
          'Strona jest całkowicie statyczna. Nie ma formularzy kontaktowych, kont użytkowników ani płatności, więc sami nie zbieramy od Ciebie żadnych danych.',
          'Stronę hostuje GitHub Pages (GitHub, Inc.). Przy każdej wizycie serwer technicznie przetwarza adres IP i dane o przeglądarce, aby dostarczyć stronę i chronić ją przed atakami. Nie widzimy tych zapisów; GitHub przetwarza je zgodnie ze swoją ' + L(GH_PRIVACY, 'polityką prywatności') + '.',
        ],
      },
      {
        h2: '3. Pliki cookie i Google Analytics',
        p: [
          'Ruch mierzymy za pomocą Google Analytics 4 (Google Ireland Ltd.). Analityczne pliki cookie są zapisywane, a skrypt pomiarowy wczytywany <strong>tylko wtedy, gdy wyrazisz na to zgodę na pasku</strong>. Bez zgody nic nie jest mierzone. Dane są zbiorcze i służą tylko temu, byśmy wiedzieli, które strony interesują odwiedzających. Szczegóły znajdziesz w ' + L(GA_PRIVACY, 'informacjach Google o ochronie danych w Analytics') + '.',
          'Zgodę możesz w każdej chwili zmienić lub wycofać przyciskiem <strong>Ustawienia cookie</strong> w stopce strony. Podstawą prawną jest Twoja zgoda (art. 6 ust. 1 lit. a RODO).',
          'Twój wybór strona zapamiętuje w pamięci przeglądarki (localStorage), aby nie pytać ponownie.',
        ],
      },
      {
        h2: '4. Filmy z YouTube i linki do mediów społecznościowych',
        p: [
          'Filmy z YouTube są pokazywane na stronie tylko jako obraz podglądu. Odtwarzacz z youtube-nocookie.com wczytuje się <strong>dopiero po kliknięciu filmu</strong>. Dopiero wtedy łączysz się z usługą Google i obowiązuje ' + L(GOOGLE_PRIVACY, 'polityka prywatności Google') + '.',
          'Linki do Instagrama, Facebooka, YouTube i stron polecanych hodowli prowadzą do zewnętrznych serwisów. Za przetwarzanie danych odpowiadają tam ich właściciele.',
        ],
      },
      {
        h2: '5. Aplikacja „' + APP + '” i dane z Google / YouTube',
        p: [
          'Aplikacja <strong>' + APP + '</strong> to narzędzie, które przez <strong>YouTube API Services</strong> pracuje z naszym własnym kanałem YouTube. Używa jej tylko właściciel kanału, czyli my. Nie jest przeznaczona dla publiczności i nikt inny się do niej nie loguje.',
          '<strong>Do jakich danych ma dostęp:</strong> po zalogowaniu kontem Google i wyraźnej zgodzie na ekranie Google tylko do danych kanału YouTube w zakresie uprawnień zatwierdzonych na tym ekranie. Zwykle są to statystyki kanału i filmów (liczba wyświetleń, subskrybentów i filmów), lista filmów i playlist oraz ich tytuły, opisy i napisy w poszczególnych językach.',
          '<strong>Do czego używa danych:</strong> tylko do zarządzania kanałem (na przykład dodawania tytułów, opisów i napisów w 9 językach) oraz do pokazywania na tej stronie zbiorczych, publicznych liczb kanału (na przykład „284 000+ wyświetleń na YouTube”). Do niczego innego.',
          '<strong>Udostępnianie:</strong> danych z Google API nie sprzedajemy, nie wynajmujemy, nie używamy do reklam ani nie przekazujemy osobom trzecim. Na stronie publikowane są tylko zbiorcze liczby, które na YouTube i tak są publiczne.',
          '<strong>Przechowywanie i ochrona:</strong> tokeny logowania Google przechowuje tylko właściciel kanału, są zabezpieczone i nie są częścią strony ani jej kodu źródłowego. Przechowujemy je tylko tak długo, jak aplikacja jest połączona; po cofnięciu dostępu usuwamy je.',
          '<strong>Cofnięcie dostępu:</strong> dostęp aplikacji do konta Google można w każdej chwili usunąć na stronie ' + L(PERMISSIONS, 'Uprawnienia konta Google') + '. O usunięcie zapisanych danych można poprosić e-mailem.',
          'Korzystając z aplikacji, akceptujesz ' + L(YT_TERMS, 'warunki korzystania z YouTube') + ' i przyjmujesz do wiadomości ' + L(GOOGLE_PRIVACY, 'politykę prywatności Google') + '.',
          'Wykorzystywanie i przekazywanie informacji uzyskanych z Google API odbywa się zgodnie z ' + L(API_POLICY, 'Google API Services User Data Policy') + ', w tym z wymaganiami ograniczonego użycia (Limited Use).',
        ],
      },
      {
        h2: '6. Kontakt e-mailowy i przez media społecznościowe',
        p: [
          'Gdy napiszesz do nas e-mail lub wiadomość na Instagramie czy Facebooku, użyjemy Twojego imienia, danych kontaktowych i treści wiadomości tylko do udzielenia odpowiedzi. Wiadomości nie przekazujemy dalej i usuwamy je, gdy nie są już potrzebne. Podstawą prawną jest nasz uzasadniony interes, by odpowiedzieć na Twoje pytanie (art. 6 ust. 1 lit. f RODO).',
        ],
      },
      {
        h2: '7. Twoje prawa',
        p: [
          'Masz prawo dostępu do swoich danych, ich sprostowania lub usunięcia, ograniczenia przetwarzania, przenoszenia danych, wniesienia sprzeciwu i wycofania zgody w dowolnej chwili. Wystarczy napisać na {email}.',
          'Jeśli uważasz, że nieprawidłowo przetwarzamy dane, możesz złożyć skargę do czeskiego Urzędu Ochrony Danych Osobowych (' + L(UOOU, 'uoou.gov.cz') + ') lub do organu nadzorczego w swoim kraju.',
        ],
      },
      {
        h2: '8. Zmiany',
        p: [
          'Możemy od czasu do czasu zmieniać tę politykę, na przykład gdy dodamy nową funkcję. Aktualna wersja jest zawsze na tej stronie.',
        ],
      },
      {
        h2: '9. Polecanie hodowli',
        p: [
          'Za polecanie hodowli nie otrzymujemy żadnego wynagrodzenia. Polecamy ją, ponieważ spełnia zasady, według których sami prowadziliśmy hodowlę.',
        ],
      },
    ],
  },

  hu: {
    meta: {
      title: 'Adatvédelmi tájékoztató | VAMIRON, CZ',
      description:
        'Hogyan kezeli a ruskamodra.cz weboldal és a VAMIRON, CZ – Russian Blue Cats alkalmazás a személyes adatokat: Google Analytics csak hozzájárulással, YouTube csak kattintás után, YouTube-adatok a Google API-n keresztül.',
      navLabel: 'Adatvédelem',
      crumb: 'Adatvédelem',
      h1: 'Adatvédelmi tájékoztató',
      lead: 'A ruskamodra.cz oldalon nincsenek űrlapok, regisztráció vagy webáruház. A lehető legkevesebb személyes adatot kezeljük, és itt pontosan leírjuk, melyeket és miért.',
    },
    updated: 'Hatályos: 2026. 12. 17-től',
    sections: [
      {
        h2: '1. Ki kezeli az adatokat',
        p: [
          'Az adatkezelő <strong>Miroslav Čech</strong>, Prága, Csehország, a <strong>ruskamodra.cz</strong> weboldal, a VAMIRON, CZ tenyészet és a <strong>VAMIRON, CZ – Russian Blue Cats</strong> YouTube-csatorna (' + YT + ') üzemeltetője.',
          'Személyes adatokkal kapcsolatos kérdés vagy kérés esetén írjon nekünk e-mailt: {email}.',
        ],
      },
      {
        h2: '2. A weboldal látogatása',
        p: [
          'A weboldal teljesen statikus. Nincsenek rajta kapcsolati űrlapok, felhasználói fiókok vagy fizetés, így mi magunk semmilyen adatot nem gyűjtünk Öntől.',
          'Az oldalt a GitHub Pages (GitHub, Inc.) szolgálja ki. A szerver minden látogatáskor technikailag feldolgozza az IP-címet és a böngésző adatait, hogy megjeleníthesse az oldalt, és megvédje a támadásoktól. Ezeket a naplókat mi nem látjuk; a GitHub a saját ' + L(GH_PRIVACY, 'adatvédelmi nyilatkozata') + ' szerint kezeli őket.',
        ],
      },
      {
        h2: '3. Sütik és Google Analytics',
        p: [
          'A látogatottságot a Google Analytics 4 (Google Ireland Ltd.) segítségével mérjük. Az analitikai sütik mentése és a mérőszkript betöltése <strong>csak akkor történik meg, ha a sávban hozzájárul</strong>. Hozzájárulás nélkül semmit sem mérünk. Az adatok összesítettek, és csak azt mutatják, mely oldalak érdeklik a látogatókat. Részletek: ' + L(GA_PRIVACY, 'a Google tájékoztatója az Analytics adatvédelméről') + '.',
          'Hozzájárulását bármikor módosíthatja vagy visszavonhatja az oldal alján található <strong>Sütibeállítások</strong> gombbal. A jogalap az Ön hozzájárulása (GDPR 6. cikk (1) bekezdés a) pont).',
          'A választást az oldal a böngésző tárhelyén (localStorage) jegyzi meg, hogy ne kelljen újra megkérdeznie.',
        ],
      },
      {
        h2: '4. YouTube-videók és közösségi hálózatok linkjei',
        p: [
          'A YouTube-videók az oldalon csak előnézeti képként jelennek meg. A youtube-nocookie.com lejátszója <strong>csak a videóra kattintás után</strong> töltődik be. Csak ekkor jön létre kapcsolat a Google szolgáltatásával, és ekkor érvényes ' + L(GOOGLE_PRIVACY, 'a Google adatvédelmi irányelve') + '.',
          'Az Instagram, a Facebook, a YouTube és az ajánlott tenyészetek oldalaira mutató linkek külső webhelyekre vezetnek. Az ottani adatkezelésért azok üzemeltetői felelnek.',
        ],
      },
      {
        h2: '5. A „' + APP + '” alkalmazás és a Google / YouTube adatai',
        p: [
          'A <strong>' + APP + '</strong> alkalmazás olyan eszköz, amely a <strong>YouTube API Services</strong> szolgáltatáson keresztül a saját YouTube-csatornánkkal dolgozik. Csak a csatorna kezelője, vagyis mi használjuk. Nem nyilvános, és senki más nem jelentkezik be.',
          '<strong>Milyen adatokhoz fér hozzá:</strong> a Google-fiókkal történő bejelentkezés és a Google képernyőjén adott kifejezett hozzájárulás után csak a YouTube-csatorna adataihoz, az ott jóváhagyott jogosultságok körében. Jellemzően a csatorna és a videók statisztikái (megtekintések, feliratkozók, videók száma), a videók és lejátszási listák jegyzéke, valamint ezek címei, leírásai és feliratai az egyes nyelveken.',
          '<strong>Mire használja az adatokat:</strong> csak a csatorna kezelésére (például címek, leírások és feliratok hozzáadására 9 nyelven) és a csatorna összesített nyilvános számainak megjelenítésére ezen az oldalon (például „284 000+ megtekintés a YouTube-on”). Semmi másra.',
          '<strong>Megosztás:</strong> a Google API-ból származó adatokat nem adjuk el, nem adjuk bérbe, nem használjuk reklámra, és nem továbbítjuk harmadik félnek. Az oldalon csak összesített számok jelennek meg, amelyek a YouTube-on amúgy is nyilvánosak.',
          '<strong>Tárolás és védelem:</strong> a Google bejelentkezési tokenjeit csak a csatorna kezelője őrzi, védve; nem részei a weboldalnak vagy a forráskódjának. Csak addig tároljuk őket, amíg az alkalmazás össze van kapcsolva; a hozzáférés visszavonása után töröljük.',
          '<strong>A hozzáférés visszavonása:</strong> az alkalmazás hozzáférése a Google-fiókhoz bármikor megszüntethető a ' + L(PERMISSIONS, 'Google-fiók jogosultságai') + ' oldalon. A tárolt adatok törlése e-mailben kérhető.',
          'Az alkalmazás használatával elfogadja ' + L(YT_TERMS, 'a YouTube általános szerződési feltételeit') + ', és tudomásul veszi ' + L(GOOGLE_PRIVACY, 'a Google adatvédelmi irányelvét') + '.',
          'A Google API-kból kapott információk felhasználása és továbbítása megfelel a ' + L(API_POLICY, 'Google API Services User Data Policy') + ' előírásainak, beleértve a korlátozott felhasználás (Limited Use) követelményeit.',
        ],
      },
      {
        h2: '6. E-mail és közösségi média üzenetek',
        p: [
          'Ha e-mailt vagy üzenetet ír nekünk az Instagramon vagy a Facebookon, nevét, elérhetőségét és üzenetét csak a válaszadáshoz használjuk. Az üzeneteket nem adjuk tovább, és töröljük, amint már nincs rájuk szükség. A jogalap a megkeresés megválaszolásához fűződő jogos érdekünk (GDPR 6. cikk (1) bekezdés f) pont).',
        ],
      },
      {
        h2: '7. Az Ön jogai',
        p: [
          'Joga van hozzáférni adataihoz, kérni azok helyesbítését vagy törlését, az adatkezelés korlátozását, az adatok hordozhatóságát, tiltakozni, és hozzájárulását bármikor visszavonni. Elég írnia ide: {email}.',
          'Ha úgy véli, hogy nem megfelelően kezeljük az adatait, panaszt tehet a cseh adatvédelmi hivatalnál (' + L(UOOU, 'uoou.gov.cz') + ') vagy a saját országa felügyeleti hatóságánál.',
        ],
      },
      {
        h2: '8. Változások',
        p: [
          'Ezt a tájékoztatót időnként módosíthatjuk, például ha új funkciót adunk hozzá. Az aktuális változat mindig ezen az oldalon olvasható.',
        ],
      },
      {
        h2: '9. A tenyészet ajánlása',
        p: [
          'A tenyészet ajánlásáért semmilyen díjazást nem kapunk. Azért ajánljuk, mert megfelel azoknak a szabályoknak, amelyek szerint mi magunk is tenyésztettünk.',
        ],
      },
    ],
  },

  ru: {
    meta: {
      title: 'Политика конфиденциальности | VAMIRON, CZ',
      description:
        'Как сайт ruskamodra.cz и приложение VAMIRON, CZ – Russian Blue Cats обращаются с персональными данными: Google Analytics только с согласия, YouTube только после нажатия, данные YouTube через Google API.',
      navLabel: 'Политика конфиденциальности',
      crumb: 'Политика конфиденциальности',
      h1: 'Политика конфиденциальности',
      lead: 'На сайте ruskamodra.cz нет форм, регистрации и магазина. Мы обрабатываем как можно меньше персональных данных и точно описываем здесь, какие и зачем.',
    },
    updated: 'Действует с 17.12.2026',
    sections: [
      {
        h2: '1. Кто обрабатывает данные',
        p: [
          'Оператор персональных данных – <strong>Miroslav Čech</strong>, Прага, Чехия, владелец сайта <strong>ruskamodra.cz</strong>, питомника VAMIRON, CZ и канала YouTube <strong>VAMIRON, CZ – Russian Blue Cats</strong> (' + YT + ').',
          'По любым вопросам и запросам о персональных данных пишите нам на электронную почту: {email}.',
        ],
      },
      {
        h2: '2. Посещение сайта',
        p: [
          'Сайт полностью статический. На нём нет контактных форм, учётных записей и платежей, поэтому сами мы никаких данных у вас не собираем.',
          'Сайт размещён на GitHub Pages (GitHub, Inc.). При каждом посещении сервер технически обрабатывает IP-адрес и данные о браузере, чтобы показать вам страницу и защитить её от атак. Эти записи мы не видим; GitHub обрабатывает их согласно своей ' + L(GH_PRIVACY, 'политике конфиденциальности') + '.',
        ],
      },
      {
        h2: '3. Файлы cookie и Google Analytics',
        p: [
          'Посещаемость мы измеряем с помощью Google Analytics 4 (Google Ireland Ltd.). Аналитические файлы cookie сохраняются, а скрипт измерения загружается <strong>только если вы дали согласие на панели</strong>. Без согласия ничего не измеряется. Данные обобщённые и нужны только для того, чтобы знать, какие страницы интересны посетителям. Подробнее – в ' + L(GA_PRIVACY, 'информации Google о защите данных в Analytics') + '.',
          'Согласие можно в любой момент изменить или отозвать кнопкой <strong>Настройки cookie</strong> внизу сайта. Правовое основание – ваше согласие (ст. 6 п. 1 a) GDPR).',
          'Ваш выбор сайт запоминает в хранилище браузера (localStorage), чтобы не спрашивать снова.',
        ],
      },
      {
        h2: '4. Видео YouTube и ссылки на социальные сети',
        p: [
          'Видео YouTube показываются на сайте только как изображение-превью. Проигрыватель с youtube-nocookie.com загружается <strong>только после нажатия на видео</strong>. Лишь тогда устанавливается соединение с Google и действует ' + L(GOOGLE_PRIVACY, 'политика конфиденциальности Google') + '.',
          'Ссылки на Instagram, Facebook, YouTube и сайты рекомендуемых питомников ведут на сторонние сайты. За обработку данных там отвечают их владельцы.',
        ],
      },
      {
        h2: '5. Приложение «' + APP + '» и данные Google / YouTube',
        p: [
          'Приложение <strong>' + APP + '</strong> – это инструмент, который через <strong>YouTube API Services</strong> работает с нашим собственным каналом YouTube. Им пользуется только владелец канала, то есть мы. Оно не предназначено для публики, и никто другой в него не входит.',
          '<strong>К каким данным есть доступ:</strong> после входа через аккаунт Google и явного согласия на экране Google – только к данным канала YouTube в пределах разрешений, одобренных на этом экране. Обычно это статистика канала и видео (число просмотров, подписчиков и видео), список видео и плейлистов, их названия, описания и субтитры на разных языках.',
          '<strong>Для чего используются данные:</strong> только для управления каналом (например, добавления названий, описаний и субтитров на 9 языках) и для показа обобщённых публичных показателей канала на этом сайте (например, «284 000+ просмотров на YouTube»). Ни для чего другого.',
          '<strong>Передача:</strong> данные из Google API мы не продаём, не сдаём в аренду, не используем для рекламы и не передаём третьим лицам. На сайте публикуются только обобщённые числа, которые и так открыты на YouTube.',
          '<strong>Хранение и защита:</strong> токены входа Google хранятся только у владельца канала, защищены и не являются частью сайта или его исходного кода. Они хранятся лишь пока приложение подключено; после отзыва доступа мы их удаляем.',
          '<strong>Отзыв доступа:</strong> доступ приложения к аккаунту Google можно в любой момент отменить на странице ' + L(PERMISSIONS, 'разрешений аккаунта Google') + '. Удаление сохранённых данных можно запросить по электронной почте.',
          'Используя приложение, вы соглашаетесь с ' + L(YT_TERMS, 'условиями использования YouTube') + ' и принимаете к сведению ' + L(GOOGLE_PRIVACY, 'политику конфиденциальности Google') + '.',
          'Использование и передача информации, полученной из Google API, соответствуют ' + L(API_POLICY, 'Google API Services User Data Policy') + ', включая требования ограниченного использования (Limited Use).',
        ],
      },
      {
        h2: '6. Общение по электронной почте и в социальных сетях',
        p: [
          'Если вы напишете нам письмо или сообщение в Instagram или Facebook, мы используем ваше имя, контакт и текст сообщения только для ответа. Сообщения мы никому не передаём и удаляем, когда они больше не нужны. Правовое основание – наш законный интерес ответить на ваш вопрос (ст. 6 п. 1 f) GDPR).',
        ],
      },
      {
        h2: '7. Ваши права',
        p: [
          'Вы имеете право на доступ к своим данным, их исправление или удаление, ограничение обработки, переносимость, право возразить и в любой момент отозвать согласие. Достаточно написать на {email}.',
          'Если вы считаете, что мы неправильно обращаемся с данными, вы можете подать жалобу в Управление по защите персональных данных Чехии (' + L(UOOU, 'uoou.gov.cz') + ') или в надзорный орган своей страны.',
        ],
      },
      {
        h2: '8. Изменения',
        p: [
          'Мы можем иногда обновлять эту политику, например, когда добавляем новую функцию. Актуальная версия всегда находится на этой странице.',
        ],
      },
      {
        h2: '9. Рекомендация питомника',
        p: [
          'За рекомендацию питомника мы не получаем никакого вознаграждения. Мы рекомендуем его потому, что он соответствует правилам, по которым мы сами занимались разведением.',
        ],
      },
    ],
  },

  es: {
    meta: {
      title: 'Política de privacidad | VAMIRON, CZ',
      description:
        'Cómo tratan los datos personales la web ruskamodra.cz y la aplicación VAMIRON, CZ – Russian Blue Cats: Google Analytics solo con consentimiento, YouTube solo tras hacer clic y datos de YouTube a través de las API de Google.',
      navLabel: 'Política de privacidad',
      crumb: 'Política de privacidad',
      h1: 'Política de privacidad',
      lead: 'La web ruskamodra.cz no tiene formularios, registro ni tienda. Tratamos los mínimos datos personales posibles y aquí explicamos exactamente cuáles y por qué.',
    },
    updated: 'En vigor desde el 17/12/2026',
    sections: [
      {
        h2: '1. Quién trata los datos',
        p: [
          'El responsable del tratamiento es <strong>Miroslav Čech</strong>, Praga, República Checa, titular de la web <strong>ruskamodra.cz</strong>, del criadero VAMIRON, CZ y del canal de YouTube <strong>VAMIRON, CZ – Russian Blue Cats</strong> (' + YT + ').',
          'Para cualquier pregunta o solicitud sobre tus datos personales, escríbenos a {email}.',
        ],
      },
      {
        h2: '2. Visita a la web',
        p: [
          'La web es totalmente estática. No tiene formularios de contacto, cuentas de usuario ni pagos, así que nosotros no recogemos ningún dato tuyo.',
          'La web está alojada en GitHub Pages (GitHub, Inc.). En cada visita, el servidor procesa técnicamente la dirección IP y los datos del navegador para mostrarte la página y protegerla de ataques. Nosotros no vemos esos registros; GitHub los trata según su ' + L(GH_PRIVACY, 'declaración de privacidad') + '.',
        ],
      },
      {
        h2: '3. Cookies y Google Analytics',
        p: [
          'Medimos las visitas con Google Analytics 4 (Google Ireland Ltd.). Las cookies de análisis se guardan y el script de medición se carga <strong>solo si lo aceptas en el aviso</strong>. Sin consentimiento no se mide nada. Los datos son agregados y solo sirven para saber qué páginas interesan. Más detalles en la ' + L(GA_PRIVACY, 'información de Google sobre protección de datos en Analytics') + '.',
          'Puedes cambiar o retirar tu consentimiento en cualquier momento con el botón <strong>Configurar cookies</strong> del pie de página. La base jurídica es tu consentimiento (art. 6.1.a del RGPD).',
          'La web recuerda tu elección en el almacenamiento de tu navegador (localStorage) para no volver a preguntarte.',
        ],
      },
      {
        h2: '4. Vídeos de YouTube y enlaces a redes sociales',
        p: [
          'Los vídeos de YouTube se muestran en la web solo como imagen de vista previa. El reproductor de youtube-nocookie.com se carga <strong>solo después de hacer clic en el vídeo</strong>. Solo entonces te conectas con Google y se aplica la ' + L(GOOGLE_PRIVACY, 'Política de Privacidad de Google') + '.',
          'Los enlaces a Instagram, Facebook, YouTube y las webs de los criaderos recomendados llevan a sitios de terceros. De su tratamiento de datos responden sus titulares.',
        ],
      },
      {
        h2: '5. La aplicación «' + APP + '» y los datos de Google / YouTube',
        p: [
          '<strong>' + APP + '</strong> es una herramienta que, a través de <strong>YouTube API Services</strong>, trabaja con nuestro propio canal de YouTube. Solo la usa el titular del canal, es decir, nosotros. No está destinada al público y nadie más inicia sesión en ella.',
          '<strong>A qué datos accede:</strong> tras iniciar sesión con una cuenta de Google y dar el consentimiento expreso en la pantalla de Google, solo a los datos del canal de YouTube dentro de los permisos aprobados en esa pantalla. Normalmente son las estadísticas del canal y de los vídeos (visualizaciones, suscriptores y número de vídeos), la lista de vídeos y listas de reproducción y sus títulos, descripciones y subtítulos en cada idioma.',
          '<strong>Para qué usa los datos:</strong> solo para gestionar el canal (por ejemplo, añadir títulos, descripciones y subtítulos en 9 idiomas) y para mostrar en esta web cifras públicas agregadas del canal (por ejemplo, «284.000+ visualizaciones en YouTube»). Para nada más.',
          '<strong>Cesión:</strong> no vendemos, alquilamos, usamos para publicidad ni cedemos a terceros los datos obtenidos de las API de Google. En la web solo se publican cifras agregadas que ya son públicas en YouTube.',
          '<strong>Conservación y protección:</strong> los tokens de acceso de Google los guarda solo el titular del canal, están protegidos y no forman parte de la web ni de su código fuente. Se conservan solo mientras la aplicación está conectada; al revocar el acceso, los eliminamos.',
          '<strong>Revocación del acceso:</strong> puedes retirar en cualquier momento el acceso de la aplicación a la cuenta de Google en la página de ' + L(PERMISSIONS, 'permisos de la cuenta de Google') + '. Puedes solicitar por correo la eliminación de los datos guardados.',
          'Al usar la aplicación aceptas los ' + L(YT_TERMS, 'Términos del Servicio de YouTube') + ' y reconoces la ' + L(GOOGLE_PRIVACY, 'Política de Privacidad de Google') + '.',
          'El uso y la transferencia de la información recibida de las API de Google cumplen la ' + L(API_POLICY, 'Google API Services User Data Policy') + ', incluidos los requisitos de uso limitado (Limited Use).',
        ],
      },
      {
        h2: '6. Comunicación por correo y redes sociales',
        p: [
          'Si nos escribes un correo o un mensaje en Instagram o Facebook, usaremos tu nombre, tu contacto y el contenido del mensaje solo para responderte. No cedemos los mensajes y los borramos cuando ya no son necesarios. La base jurídica es nuestro interés legítimo en responder a tu consulta (art. 6.1.f del RGPD).',
        ],
      },
      {
        h2: '7. Tus derechos',
        p: [
          'Tienes derecho a acceder a tus datos, rectificarlos o suprimirlos, limitar el tratamiento, a la portabilidad, a oponerte y a retirar tu consentimiento en cualquier momento. Basta con escribir a {email}.',
          'Si crees que no tratamos bien tus datos, puedes presentar una reclamación ante la Oficina checa de Protección de Datos Personales (' + L(UOOU, 'uoou.gov.cz') + ') o ante la autoridad de control de tu país.',
        ],
      },
      {
        h2: '8. Cambios',
        p: [
          'Podemos actualizar esta política de vez en cuando, por ejemplo al añadir una función nueva. La versión vigente está siempre en esta página.',
        ],
      },
      {
        h2: '9. Recomendación del criadero',
        p: [
          'No recibimos ninguna remuneración por recomendar el criadero. Lo recomendamos porque cumple las reglas que nosotros mismos seguíamos al criar.',
        ],
      },
    ],
  },

  pt: {
    meta: {
      title: 'Política de privacidade | VAMIRON, CZ',
      description:
        'Como o site ruskamodra.cz e a aplicação VAMIRON, CZ – Russian Blue Cats tratam os dados pessoais: Google Analytics só com consentimento, YouTube só depois de clicar e dados do YouTube através das API da Google.',
      navLabel: 'Política de privacidade',
      crumb: 'Política de privacidade',
      h1: 'Política de privacidade',
      lead: 'O site ruskamodra.cz não tem formulários, registo nem loja. Tratamos o mínimo possível de dados pessoais e aqui explicamos exatamente quais e porquê.',
    },
    updated: 'Em vigor desde 17/12/2026',
    sections: [
      {
        h2: '1. Quem trata os dados',
        p: [
          'O responsável pelo tratamento é <strong>Miroslav Čech</strong>, Praga, Chéquia, titular do site <strong>ruskamodra.cz</strong>, do gatil VAMIRON, CZ e do canal de YouTube <strong>VAMIRON, CZ – Russian Blue Cats</strong> (' + YT + ').',
          'Para qualquer pergunta ou pedido sobre os seus dados pessoais, escreva-nos para {email}.',
        ],
      },
      {
        h2: '2. Visita ao site',
        p: [
          'O site é totalmente estático. Não tem formulários de contacto, contas de utilizador nem pagamentos, por isso nós próprios não recolhemos quaisquer dados seus.',
          'O site está alojado no GitHub Pages (GitHub, Inc.). Em cada visita, o servidor processa tecnicamente o endereço IP e os dados do navegador para lhe mostrar a página e a proteger de ataques. Nós não vemos esses registos; o GitHub trata-os de acordo com a sua ' + L(GH_PRIVACY, 'declaração de privacidade') + '.',
        ],
      },
      {
        h2: '3. Cookies e Google Analytics',
        p: [
          'Medimos as visitas com o Google Analytics 4 (Google Ireland Ltd.). Os cookies analíticos são guardados e o script de medição é carregado <strong>só se der o seu consentimento na barra</strong>. Sem consentimento, nada é medido. Os dados são agregados e servem apenas para sabermos que páginas interessam. Mais pormenores na ' + L(GA_PRIVACY, 'informação da Google sobre proteção de dados no Analytics') + '.',
          'Pode alterar ou retirar o seu consentimento a qualquer momento com o botão <strong>Definições de cookies</strong> no rodapé do site. O fundamento jurídico é o seu consentimento (art. 6.º, n.º 1, al. a) do RGPD).',
          'O site memoriza a sua escolha no armazenamento do navegador (localStorage), para não voltar a perguntar.',
        ],
      },
      {
        h2: '4. Vídeos do YouTube e ligações para redes sociais',
        p: [
          'Os vídeos do YouTube aparecem no site apenas como imagem de pré-visualização. O leitor de youtube-nocookie.com só é carregado <strong>depois de clicar no vídeo</strong>. Só então se liga à Google e se aplica a ' + L(GOOGLE_PRIVACY, 'Política de Privacidade da Google') + '.',
          'As ligações para o Instagram, o Facebook, o YouTube e os sites dos gatis recomendados levam a sites de terceiros. Pelo tratamento de dados respondem os respetivos titulares.',
        ],
      },
      {
        h2: '5. A aplicação «' + APP + '» e os dados da Google / YouTube',
        p: [
          '<strong>' + APP + '</strong> é uma ferramenta que, através dos <strong>YouTube API Services</strong>, trabalha com o nosso próprio canal de YouTube. Só é usada pelo titular do canal, ou seja, por nós. Não se destina ao público e mais ninguém inicia sessão nela.',
          '<strong>A que dados acede:</strong> depois de iniciar sessão com uma conta Google e dar o consentimento expresso no ecrã da Google, apenas aos dados do canal de YouTube dentro das permissões aprovadas nesse ecrã. Normalmente são as estatísticas do canal e dos vídeos (visualizações, subscritores e número de vídeos), a lista de vídeos e playlists e os respetivos títulos, descrições e legendas em cada idioma.',
          '<strong>Para que usa os dados:</strong> apenas para gerir o canal (por exemplo, acrescentar títulos, descrições e legendas em 9 idiomas) e para mostrar neste site números públicos agregados do canal (por exemplo, «284.000+ visualizações no YouTube»). Para mais nada.',
          '<strong>Partilha:</strong> não vendemos, alugamos, usamos para publicidade nem transmitimos a terceiros os dados obtidos das API da Google. No site só são publicados números agregados que já são públicos no YouTube.',
          '<strong>Conservação e proteção:</strong> os tokens de acesso da Google são guardados apenas pelo titular do canal, estão protegidos e não fazem parte do site nem do seu código-fonte. São conservados só enquanto a aplicação está ligada; depois de revogado o acesso, eliminamo-los.',
          '<strong>Revogação do acesso:</strong> pode retirar a qualquer momento o acesso da aplicação à conta Google na página de ' + L(PERMISSIONS, 'permissões da Conta Google') + '. Pode pedir por e-mail a eliminação dos dados guardados.',
          'Ao usar a aplicação, aceita os ' + L(YT_TERMS, 'Termos de Serviço do YouTube') + ' e toma conhecimento da ' + L(GOOGLE_PRIVACY, 'Política de Privacidade da Google') + '.',
          'A utilização e a transferência de informações recebidas das API da Google cumprem a ' + L(API_POLICY, 'Google API Services User Data Policy') + ', incluindo os requisitos de utilização limitada (Limited Use).',
        ],
      },
      {
        h2: '6. Comunicação por e-mail e redes sociais',
        p: [
          'Se nos escrever um e-mail ou uma mensagem no Instagram ou no Facebook, usamos o seu nome, o seu contacto e o conteúdo da mensagem apenas para responder. Não transmitimos as mensagens e apagamo-las quando já não são necessárias. O fundamento jurídico é o nosso interesse legítimo em responder à sua pergunta (art. 6.º, n.º 1, al. f) do RGPD).',
        ],
      },
      {
        h2: '7. Os seus direitos',
        p: [
          'Tem direito a aceder aos seus dados, a retificá-los ou apagá-los, a limitar o tratamento, à portabilidade, a opor-se e a retirar o consentimento a qualquer momento. Basta escrever para {email}.',
          'Se considerar que não tratamos corretamente os seus dados, pode apresentar uma reclamação ao Gabinete checo de Proteção de Dados Pessoais (' + L(UOOU, 'uoou.gov.cz') + ') ou à autoridade de controlo do seu país.',
        ],
      },
      {
        h2: '8. Alterações',
        p: [
          'Podemos atualizar esta política de vez em quando, por exemplo quando acrescentamos uma nova função. A versão atual está sempre nesta página.',
        ],
      },
      {
        h2: '9. Recomendação do gatil',
        p: [
          'Não recebemos qualquer remuneração por recomendar o gatil. Recomendamo-lo porque cumpre as regras que nós próprios seguíamos na criação.',
        ],
      },
    ],
  },

  ja: {
    meta: {
      title: 'プライバシーポリシー | VAMIRON, CZ',
      description:
        'ruskamodra.cz とアプリ VAMIRON, CZ – Russian Blue Cats の個人データの取り扱い：Google Analytics は同意がある場合のみ、YouTube はクリック後のみ、YouTube データは Google API 経由。',
      navLabel: 'プライバシーポリシー',
      crumb: 'プライバシーポリシー',
      h1: 'プライバシーポリシー',
      lead: 'ruskamodra.cz にはフォーム、会員登録、ショップはありません。個人データの取り扱いは最小限にとどめ、何をなぜ扱うのかをここで正確に説明します。',
    },
    updated: '2026年12月17日から有効',
    sections: [
      {
        h2: '1. データの管理者',
        p: [
          '個人データの管理者は <strong>Miroslav Čech</strong>（チェコ共和国プラハ）です。ウェブサイト <strong>ruskamodra.cz</strong>、キャッテリー VAMIRON, CZ、YouTube チャンネル <strong>VAMIRON, CZ – Russian Blue Cats</strong>（' + YT + '）を運営しています。',
          '個人データに関するご質問やご要望は、メールでご連絡ください：{email}',
        ],
      },
      {
        h2: '2. サイトへのアクセス',
        p: [
          'このサイトは完全に静的なサイトです。お問い合わせフォーム、ユーザーアカウント、決済機能はなく、私たち自身がデータを収集することはありません。',
          'サイトは GitHub Pages（GitHub, Inc.）でホストされています。アクセスのたびに、ページの配信と攻撃からの保護のため、サーバーが IP アドレスとブラウザの情報を技術的に処理します。私たちはこの記録を見ることができず、GitHub が自社の' + L(GH_PRIVACY, 'プライバシーステートメント') + 'に従って処理します。',
        ],
      },
      {
        h2: '3. Cookie と Google Analytics',
        p: [
          'アクセス状況は Google Analytics 4（Google Ireland Ltd.）で測定しています。解析用 Cookie の保存と測定スクリプトの読み込みは、<strong>バナーで同意いただいた場合にのみ</strong>行われます。同意がなければ何も測定しません。データは集計されたもので、どのページに関心があるかを知るためだけに使います。詳しくは ' + L(GA_PRIVACY, 'Google による Analytics のデータ保護の説明') + 'をご覧ください。',
          '同意は、サイト下部の<strong>Cookie の設定</strong>ボタンからいつでも変更または撤回できます。法的根拠はご本人の同意です（GDPR 第6条1項(a)）。',
          '選択内容は、再度お尋ねしないようにブラウザのストレージ（localStorage）に保存されます。',
        ],
      },
      {
        h2: '4. YouTube 動画と SNS へのリンク',
        p: [
          'YouTube 動画は、サイト上ではプレビュー画像としてのみ表示されます。youtube-nocookie.com のプレーヤーは<strong>動画をクリックした後にのみ</strong>読み込まれます。その時点で初めて Google に接続され、' + L(GOOGLE_PRIVACY, 'Google プライバシーポリシー') + 'が適用されます。',
          'Instagram、Facebook、YouTube、おすすめキャッテリーのサイトへのリンクは、第三者のサイトにつながります。そこでのデータの取り扱いは各運営者の責任です。',
        ],
      },
      {
        h2: '5. アプリ「' + APP + '」と Google / YouTube のデータ',
        p: [
          '<strong>' + APP + '</strong> は、<strong>YouTube API Services</strong> を通じて私たち自身の YouTube チャンネルを扱うツールです。使用するのはチャンネルの管理者、つまり私たちだけです。一般公開はしておらず、ほかの人がログインすることはありません。',
          '<strong>アクセスするデータ：</strong>Google アカウントでログインし、Google の画面で明示的に同意した後、その画面で承認された権限の範囲内の YouTube チャンネルのデータのみです。通常は、チャンネルと動画の統計（再生回数、登録者数、動画数）、動画と再生リストの一覧、各言語のタイトル、説明、字幕です。',
          '<strong>データの利用目的：</strong>チャンネルの管理（9言語でのタイトル、説明、字幕の追加など）と、このサイトでのチャンネルの公開集計値の表示（「YouTube 再生回数 284,000+」など）のみです。ほかの目的には使いません。',
          '<strong>共有：</strong>Google API から得たデータを販売、貸与、広告に利用、第三者に提供することはありません。サイトに掲載するのは、YouTube ですでに公開されている集計値だけです。',
          '<strong>保存と保護：</strong>Google のログイントークンはチャンネルの管理者だけが保護された状態で保管し、サイトやそのソースコードには含まれません。アプリが接続されている間だけ保存し、アクセスが取り消された後に削除します。',
          '<strong>アクセスの取り消し：</strong>アプリによる Google アカウントへのアクセスは、' + L(PERMISSIONS, 'Google アカウントの権限') + 'のページでいつでも取り消せます。保存されたデータの削除はメールでご依頼いただけます。',
          'アプリを使用することで、' + L(YT_TERMS, 'YouTube 利用規約') + 'に同意し、' + L(GOOGLE_PRIVACY, 'Google プライバシーポリシー') + 'を確認したものとみなされます。',
          'Google API から受け取った情報の利用と転送は、限定的使用（Limited Use）の要件を含む ' + L(API_POLICY, 'Google API Services User Data Policy') + ' に従います。',
        ],
      },
      {
        h2: '6. メールと SNS でのご連絡',
        p: [
          'メール、Instagram、Facebook でご連絡いただいた場合、お名前、連絡先、メッセージの内容は返信のためだけに使用します。メッセージを第三者に渡すことはなく、不要になり次第削除します。法的根拠は、お問い合わせにお答えするという私たちの正当な利益です（GDPR 第6条1項(f)）。',
        ],
      },
      {
        h2: '7. あなたの権利',
        p: [
          'ご自身のデータへのアクセス、訂正、削除、処理の制限、データポータビリティ、異議申し立て、いつでも同意を撤回する権利があります。{email} までご連絡ください。',
          'データの取り扱いが適切でないと思われる場合は、チェコ個人情報保護局（' + L(UOOU, 'uoou.gov.cz') + '）またはお住まいの国の監督機関に苦情を申し立てることができます。',
        ],
      },
      {
        h2: '8. 変更',
        p: [
          '新しい機能の追加などに伴い、このポリシーを更新することがあります。最新版は常にこのページに掲載しています。',
        ],
      },
      {
        h2: '9. キャッテリーの推薦について',
        p: [
          'キャッテリーの推薦にあたり、報酬は一切受け取っていません。私たち自身が繁殖で守ってきたルールを満たしているため、おすすめしています。',
        ],
      },
    ],
  },
};
