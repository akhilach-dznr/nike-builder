import { readFile } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import { join } from 'node:path';
import { greet } from './greet.ts';

/** Folder holding the web page. `../public` works from both `src/` and `dist/`. */
const PUBLIC_DIR = join(import.meta.dirname, '..', 'public');

/** Creates the HTTP server. Call `.listen(port)` to start it. */
export function createAppServer(): Server {
  return createServer(async (req, res) => {
    const url = new URL(req.url ?? '/', 'http://localhost');

    if (req.method !== 'GET') {
      res.writeHead(405, { Allow: 'GET' }).end();
      return;
    }

    if (url.pathname === '/') {
      // Read on each request so edits to the page show up on refresh.
      const html = await readFile(join(PUBLIC_DIR, 'index.html'));
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(html);
      return;
    }

    if (url.pathname === '/api/greet') {
      const message = greet(url.searchParams.get('name') ?? '');
      res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify({ message }));
      return;
    }

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Not found');
  });
}
