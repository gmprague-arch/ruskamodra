// Vygeneruje presmerovani-com/.htaccess pro starou doménu ruskamodra.com: node scripts/htaccess-com.mjs > presmerovani-com/.htaccess
import { redirects } from '../src/data/redirects.mjs';
import { pagePath } from '../src/templates/components.mjs';
const map = { 'index.html': 'home', 'o-nas/': 'about', 'o-nas/index.html': 'about', ...redirects };
const esc = (s) => s.replace(/[.+?()[\]^$|\\]/g, '\\$&');
const NEW = 'https://www.ruskamodra.cz';
const lines = [
'# Přesměrování staré domény ruskamodra.com na nový web www.ruskamodra.cz (301 = trvale).',
'# Nahrajte tento soubor jako .htaccess do kořenové složky webu ruskamodra.com (místo starého webu).',
'# Každá stará stránka vede na svůj protějšek, ostatní adresy na úvodní stránku.',
'# Vygenerováno z src/data/redirects.mjs.',
'',
'<IfModule mod_rewrite.c>',
'RewriteEngine On',
'',
'# 0) Ověřovací soubor Google Search Console nechat na místě (nutné pro „Změnu adresy“)',
'RewriteRule ^google[0-9a-f]+\\.html$ - [L]',
'',
'# 1) Stará stránka → odpovídající nová stránka',
];
for (const [from, key] of Object.entries(map)) lines.push(`RewriteRule ^${esc(from)}$ ${NEW}${pagePath('cs', key)} [R=301,L,NC]`);
lines.push('',
'# 2) Tapety mají na novém webu stejné adresy',
`RewriteRule ^(tapety/.*)$ ${NEW}/$1 [R=301,L]`,
'',
'# 3) Všechno ostatní (úvod, fotky, neznámé adresy) → úvodní stránka nového webu',
`RewriteRule ^ ${NEW}/ [R=301,L]`,
'</IfModule>',
'',
'# Záloha pro hosting bez mod_rewrite: aspoň vše na úvod nového webu',
'<IfModule !mod_rewrite.c>',
`RedirectMatch 301 ^/(.*)$ ${NEW}/`,
'</IfModule>', '');
process.stdout.write(lines.join('\n'));
