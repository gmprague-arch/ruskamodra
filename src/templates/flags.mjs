// Vlaječky jazyků do přepínače (poměr 3 : 2, zjednodušené znaky, aby byly čitelné i v malé velikosti).
// Kreslené jako SVG, protože Windows vlajkové emoji neumí zobrazit.
const H = 'http://www.w3.org/2000/svg';
const rows = (...c) => c.map((f, i) => `<path fill="${f}" d="M0 ${(i * 40) / c.length}h60v${40 / c.length}H0z"/>`).join('');

const art = {
  cs: '<path fill="#fff" d="M0 0h60v20H0z"/><path fill="#d7141a" d="M0 20h60v20H0z"/><path fill="#11457e" d="M0 0l30 20L0 40z"/>',
  en: '<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0L0 40"/><path fill="#c8102e" d="M0 0l30 20-1.5 2.2-30-20zM60 40L30 20l1.5-2.2 30 20zM60 0L30 20l-1.5-2.2 30-20zM0 40l30-20 1.5 2.2-30 20z"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/>',
  de: rows('#000', '#dd0000', '#ffce00'),
  sk: `${rows('#fff', '#0b4ea2', '#ee1c25')}<path fill="#ee1c25" stroke="#fff" stroke-width="2" d="M9 9h22v12c0 6-5 9.5-11 12.500C14 30.5 9 27 9 21z"/><path fill="#0b4ea2" d="M11.5 25.500c1.5-2.5 4-2.5 5-.8 1-3 6-3 7 0 1-1.7 3.5-1.7 5 .8-2 3-5 5-8.5 6.7-3.5-1.7-6.5-3.7-8.5-6.700z"/><path stroke="#fff" stroke-width="2.2" d="M20 11.500V26M16.5 15h7M15 19.500h10"/>`,
  pl: '<path fill="#fff" d="M0 0h60v20H0z"/><path fill="#dc143c" d="M0 20h60v20H0z"/>',
  hu: rows('#ce2939', '#fff', '#477050'),
  ru: rows('#fff', '#0039a6', '#d52b1e'),
  es: '<path fill="#aa151b" d="M0 0h60v40H0z"/><path fill="#f1bf00" d="M0 10h60v20H0z"/><path fill="#aa151b" d="M14 15h10v7c0 3-2.5 4.5-5 5.5-2.5-1-5-2.5-5-5.500z"/><path fill="#f1bf00" d="M15.5 16.500H19V21h-3.500z"/><path fill="#fff" d="M19 16.500h3.500V21H19z"/><path fill="#aa151b" d="M15 12.200h8l-.8 2h-6.400z"/><path fill="#c9c9c9" d="M10.5 15H12v12h-1.500zM26 15h1.500v12H26z"/>',
  pt: '<path fill="#da291c" d="M0 0h60v40H0z"/><path fill="#046a38" d="M0 0h24v40H0z"/><circle cx="24" cy="20" r="9" fill="#ffe900"/><path fill="#da291c" stroke="#fff" d="M18.5 14h11v7c0 3.5-2.5 5-5.5 6-3-1-5.5-2.5-5.5-6z"/><path fill="#fff" d="M21 16.500h6V21c0 2-1.5 3-3 3.5-1.5-.5-3-1.5-3-3.500z"/><path stroke="#002d72" stroke-width="1.6" d="M24 17.500v5.500M22 20h4"/>',
  ja: '<path fill="#fff" d="M0 0h60v40H0z"/><circle cx="30" cy="20" r="12" fill="#bc002d"/>',
};

export const flag = (code) => (art[code] ? `<svg class="flag" xmlns="${H}" viewBox="0 0 60 40" width="24" height="16" fill="none" aria-hidden="true" focusable="false">${art[code]}</svg>` : '');
