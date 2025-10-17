#!/usr/bin/env node
/**
 * Simple static server for Single Page Applications
 * Handles client-side routing by serving index.html for all routes
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.argv[2] || 8000;
const DIRECTORY = process.argv[3] || './dist/public';

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.woff': 'application/font-woff',
  '.ttf': 'application/font-ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'application/font-otf',
  '.wasm': 'application/wasm'
};

function serveFile(filePath, res) {
  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // File not found, serve index.html for SPA routing
        serveFile(path.join(DIRECTORY, 'index.html'), res);
      } else {
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`);
      }
    } else {
      res.writeHead(200, { 'Content-Type': mimeType });
      res.end(content, 'utf-8');
    }
  });
}

const server = http.createServer((req, res) => {
  let filePath = path.join(DIRECTORY, req.url === '/' ? 'index.html' : req.url);
  
  // Security: prevent directory traversal
  if (!filePath.startsWith(path.resolve(DIRECTORY))) {
    filePath = path.join(DIRECTORY, 'index.html');
  }

  serveFile(filePath, res);
});

server.listen(PORT, () => {
  console.log(`🚀 Serving SPA at http://localhost:${PORT}`);
  console.log(`📁 Directory: ${path.resolve(DIRECTORY)}`);
  console.log('🔄 Client-side routing enabled');
  console.log('⏹️  Press Ctrl+C to stop');
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`❌ Port ${PORT} is already in use`);
  } else {
    console.log(`❌ Server error: ${err.message}`);
  }
});
