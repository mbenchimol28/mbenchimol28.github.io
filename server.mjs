import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { catalog, problem } from './api.mjs';

const mime = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.png': 'image/png'
};
const port = Number(process.env.PORT || 4173);
const dist = new URL('./dist/', import.meta.url);
const { projects } = JSON.parse(await readFile(new URL('api/v1/projects.json', dist), 'utf8'));
const server = createServer(async (request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  const json = ({ status, body }) => {
    response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(request.method === 'HEAD' ? undefined : JSON.stringify(body));
  };
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.setHeader('Allow', 'GET, HEAD');
    return json(problem(405, 'method_not_allowed', 'Use GET ou HEAD.'));
  }
  try {
    const url = new URL(request.url, 'http://localhost');
    if (url.pathname.startsWith('/api/')) return json(catalog(url, projects));
    const path = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
    const type = mime[extname(path)];
    if (!type || !/^\/[A-Za-z0-9/_\-.]+$/.test(path)) return json(problem(404, 'not_found', 'Página indisponível.'));
    const file = await readFile(new URL('.' + path, dist));
    response.writeHead(200, { 'Content-Type': type });
    response.end(request.method === 'HEAD' ? undefined : file);
  } catch (error) {
    if (error.code !== 'ENOENT') console.error(error.code || error.name);
    const status = error.code === 'ENOENT' ? 404 : 500;
    json(problem(status, status === 404 ? 'not_found' : 'internal_error',
      status === 404 ? 'Página indisponível.' : 'Tente recarregar a página.'));
  }
});
server.listen(port, process.env.HOST || '127.0.0.1', () => console.log('Portfólio em http://localhost:' + port));
