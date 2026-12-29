/** Local preview that behaves like GitHub Pages, including the project path and 404 page. */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { gzipSync } from 'node:zlib';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { basePath } from './lib/html.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.avif': 'image/avif', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const port = +process.env.PORT || 4173;
createServer(async (req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (pathname === '/' && basePath !== '/') return res.writeHead(302, { location: basePath }).end();
  const rel = pathname.startsWith(basePath) ? pathname.slice(basePath.length - 1) : null;
  let file = rel && path.join(root, path.normalize(rel)), code = 200;
  try {
    if (!file || !file.startsWith(root)) throw 0;
    if ((await stat(file)).isDirectory()) {
      if (!pathname.endsWith('/')) return res.writeHead(301, { location: `${pathname}/` }).end();
      file = path.join(file, 'index.html');
    }
    await stat(file);
  } catch { file = path.join(root, '404.html'); code = 404; }
  const ext = path.extname(file); let body = await readFile(file);
  const head = { 'content-type': types[ext] || 'application/octet-stream', 'cache-control': 'max-age=600' };
  if (/html|css|js|svg|xml/.test(ext)) { body = gzipSync(body); head['content-encoding'] = 'gzip'; }
  res.writeHead(code, head).end(body);
}).listen(port, () => console.log(`http://localhost:${port}${basePath}`));
