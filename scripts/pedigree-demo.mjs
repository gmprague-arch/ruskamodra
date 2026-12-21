// Samostatná ukázka rodokmenu (node scripts/pedigree-demo.mjs <složka>), spouštět po npm run build.
// Do složky uloží pedigree.css, pedigree.js a ukazka-rodokmen-adele.html.
// Ukázka má CSS i JS vložené přímo v sobě, takže se otevře dvojklikem i bez dalších souborů.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const out = process.argv[2] || 'ukazka-rodokmen';
const page = await readFile('dist/vrhy-kotatek/vrh-a/rodokmen-adele/index.html', 'utf8');
let table = page.match(/<div class="pedigree-wrap"[\s\S]*?<\/table><\/div>/)[0];
// portréty vložit přímo do ukázky
for (const [, url] of table.matchAll(/data-photo="([^"]+)"/g)) table = table.replace(url, `data:image/jpeg;base64,${(await readFile(join('dist', url))).toString('base64')}`);
const css = await readFile('src/assets/css/pedigree.css', 'utf8');
const js = await readFile('src/assets/js/pedigree.js', 'utf8');
await mkdir(out, { recursive: true });
await writeFile(join(out, 'pedigree.css'), css);
await writeFile(join(out, 'pedigree.js'), js);
await writeFile(join(out, 'ukazka-rodokmen-adele.html'), `<!doctype html>
<html lang="cs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Rodokmen: Adele Vamiron, CZ</title>
<!-- Na webu místo dvou vložených bloků níže stačí:
     <link rel="stylesheet" href="pedigree.css">
     <script src="pedigree.js" defer></script> -->
<style>
body { margin: 0; padding: 24px clamp(12px, 3vw, 40px) 40px; background: #0b0f17; color: #f4f8fd; font-family: Inter, system-ui, "Segoe UI", Roboto, sans-serif; }
h1 { margin: 0 0 16px; font: 600 clamp(24px, 3vw, 32px)/1.2 Fraunces, Georgia, serif; }
footer { margin-top: 14px; color: #a9b8cc; font-size: 14px; }
</style>
<style>
${css}</style>
<script>
${js.replace(/<\/script/gi, '<\\/script')}</script>
</head>
<body>
<h1>Rodokmen: Adele Vamiron, CZ</h1>
${table}
<footer>Zdroj: PawPeds</footer>
</body>
</html>
`);
console.log(`✔ Ukázka uložena do ${out}/`);
