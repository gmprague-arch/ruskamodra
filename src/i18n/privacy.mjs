// =============================================================
//  ZÁSADY OCHRANY OSOBNÍCH ÚDAJŮ (CS / EN / DE)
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
    ],
  },
};
