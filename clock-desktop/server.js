'use strict';
/* =========================================================================
   clock/ 폴더를 http://127.0.0.1:<포트>/ 로 서빙하는 최소 정적 서버.
   (Electron 에 의존하지 않는다 — node 만으로 테스트할 수 있게 분리)

   · 앱 화면이 Web Audio·<audio> 범위 요청·서비스워커·localStorage 를 그대로 쓰도록
     file:// 대신 http 출처를 준다.
   · 포트는 고정값을 쓴다: localStorage·서비스워커 캐시가 출처(포트) 단위라서
     포트가 바뀌면 저장된 알람이 사라진다.
   ========================================================================= */

const path = require('path');
const fs = require('fs');
const http = require('http');

const DEFAULT_PORTS = [47311, 47312, 47313, 47314];

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.m4a': 'audio/mp4',
  '.mp3': 'audio/mpeg',
  '.aac': 'audio/aac',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8'
};

function createHandler(getRoot) {
  return function serve(req, res) {
    let root;
    try {
      root = getRoot();
    } catch (e) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Clock folder not found');
      return;
    }

    let urlPath;
    try {
      urlPath = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname);
    } catch (e) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad request');
      return;
    }
    if (urlPath.endsWith('/')) urlPath += 'index.html';

    let filePath;
    try {
      filePath = path.normalize(path.join(root, urlPath));
    } catch (e) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad request');
      return;
    }
    if (filePath !== root && !filePath.startsWith(root + path.sep)) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Forbidden');
      return;
    }

    let stat = null;
    try {
      stat = fs.statSync(filePath);
      if (stat.isDirectory()) {
        filePath = path.join(filePath, 'index.html');
        stat = fs.statSync(filePath);
      }
    } catch (e) {
      stat = null;
    }
    if (!stat || !stat.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const headers = {
      'Content-Type': MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'no-cache'
    };

    const range = req.headers.range;
    if (range) {
      const m = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
      if (m) {
        const size = stat.size;
        let start;
        let end;
        if (m[1] === '') {
          const suffix = m[2] === '' ? 0 : parseInt(m[2], 10);
          start = Math.max(0, size - suffix);
          end = size - 1;
        } else {
          start = parseInt(m[1], 10);
          end = m[2] === '' ? size - 1 : Math.min(parseInt(m[2], 10), size - 1);
        }
        if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= size) {
          res.writeHead(416, { 'Content-Range': 'bytes */' + size });
          res.end();
          return;
        }
        headers['Content-Range'] = 'bytes ' + start + '-' + end + '/' + size;
        headers['Content-Length'] = end - start + 1;
        res.writeHead(206, headers);
        if (req.method === 'HEAD') { res.end(); return; }
        const rs = fs.createReadStream(filePath, { start, end });
        rs.on('error', () => res.destroy());
        rs.pipe(res);
        return;
      }
    }

    headers['Content-Length'] = stat.size;
    res.writeHead(200, headers);
    if (req.method === 'HEAD') { res.end(); return; }
    const rs = fs.createReadStream(filePath);
    rs.on('error', () => res.destroy());
    rs.pipe(res);
  };
}

function listenOn(server, ports) {
  return new Promise((resolve, reject) => {
    let index = 0;

    const attempt = () => {
      if (index >= ports.length) {
        // 고정 포트가 모두 막혀 있으면 임의 포트로라도 띄운다(이 경우 저장된 알람은 초기화된다)
        const onErr = (err) => reject(err);
        server.once('error', onErr);
        server.listen(0, '127.0.0.1', () => {
          server.removeListener('error', onErr);
          resolve(server.address().port);
        });
        return;
      }
      const candidate = ports[index++];
      const onErr = (err) => {
        server.removeListener('error', onErr);
        if (err && err.code === 'EADDRINUSE') { attempt(); return; }
        reject(err);
      };
      server.once('error', onErr);
      server.listen(candidate, '127.0.0.1', () => {
        server.removeListener('error', onErr);
        resolve(candidate);
      });
    };

    attempt();
  });
}

/**
 * @param {string} root  clock/ 폴더 절대 경로
 * @param {number[]} [ports]
 * @returns {Promise<{server: import('http').Server, port: number}>}
 */
async function startServer(root, ports) {
  const server = http.createServer(createHandler(() => root));
  server.on('clientError', (err, socket) => {
    try { socket.destroy(); } catch (e) {}
  });
  const port = await listenOn(server, ports && ports.length ? ports : DEFAULT_PORTS);
  return { server, port };
}

module.exports = { startServer, createHandler, MIME, DEFAULT_PORTS };
