'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp'
};

function createServer(rootDirectory) {
  const root = path.resolve(rootDirectory);
  return http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      return res.end('Method not allowed');
    }

    let requestPath;
    try {
      requestPath = decodeURIComponent(req.url.split('?')[0]).replace(/\\/g, '/');
    } catch (_) {
      res.writeHead(400);
      return res.end('Bad request');
    }
    if (requestPath.endsWith('/')) requestPath += 'index.html';

    const file = path.resolve(root, `.${requestPath}`);
    const relative = path.relative(root, file);
    if (relative.startsWith('..') || path.isAbsolute(relative)) {
      res.writeHead(403);
      return res.end('Forbidden');
    }
    if (relative.split(path.sep).some((part) => part === '.git' || part === '.codex')) {
      res.writeHead(404);
      return res.end('Not found');
    }

    fs.readFile(file, (error, data) => {
      if (error) {
        res.writeHead(error.code === 'EACCES' ? 403 : 404);
        return res.end(error.code === 'EACCES' ? 'Forbidden' : 'Not found');
      }
      res.writeHead(200, {
        'Content-Type': types[path.extname(file)] || 'application/octet-stream',
        'Cache-Control': 'no-cache',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'no-referrer'
      });
      return res.end(req.method === 'HEAD' ? undefined : data);
    });
  });
}

if (require.main === module) {
  const root = path.resolve(process.argv[2] || '.');
  const port = Number(process.argv[3]) || 8080;
  createServer(root).listen(port, '127.0.0.1', () => {
    console.log(`Serving ${root} at http://localhost:${port}`);
  });
}

module.exports = { createServer };
