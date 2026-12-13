// Lokální náhled hotového webu (npm run serve) – http://localhost:8080
// Posílá stejné bezpečnostní hlavičky jako produkce (čte je z dist/_headers),
// takže případné porušení CSP uvidíte v konzoli prohlížeče už lokálně.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';

const ROOT = 'dist';
const PORT = Number(process.env.PORT) || 8080;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json',
};

const headers = {};
try {
  const raw = await readFile(join(ROOT, '_headers'), 'utf8');
  const block = raw.split(/\n(?=\S)/)[0].split('\n').slice(1);
  for (const line of block) {
    const m = line.match(/^\s+([^:]+):\s*(.+)$/);
    if (m && !/Strict-Transport|upgrade/i.test(m[1])) headers[m[1]] = m[2].replace('; upgrade-insecure-requests', '');
  }
} catch { /* bez hlaviček */ }

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  path = normalize(path).replace(/^(\.\.[/\\])+/, '');
  let file = join(ROOT, path);
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { ...headers, 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    const body = await readFile(join(ROOT, '404.html')).catch(() => 'Not found');
    res.writeHead(404, { ...headers, 'Content-Type': TYPES['.html'] });
    res.end(body);
  }
}).listen(PORT, () => console.log(`Náhled: http://localhost:${PORT}`));
