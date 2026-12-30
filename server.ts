import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import express from 'express';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const WWW_DIR = path.resolve(__dirname, 'raw/assets/www');
const GAME_DIR = path.join(WWW_DIR, 'game');
const MEDIA_DIR = path.join(WWW_DIR, 'media');
const ANDROID_DIR = path.resolve(__dirname, 'raw/assets/android');

const COMPRESSIBLE_EXT = new Set(['.js', '.mjs', '.css', '.html', '.json', '.svg']);
const gzipCache = new Map<string, { mtimeMs: number; raw: Buffer; gz: Buffer }>();

function getCompressedFile(filePath: string): { raw: Buffer; gz: Buffer } | null {
  const stat = fs.statSync(filePath);
  const cached = gzipCache.get(filePath);
  if (cached && cached.mtimeMs === stat.mtimeMs) {
    return { raw: cached.raw, gz: cached.gz };
  }
  const raw = fs.readFileSync(filePath);
  const gz = zlib.gzipSync(raw, { level: 6 });
  gzipCache.set(filePath, { mtimeMs: stat.mtimeMs, raw, gz });
  return { raw, gz };
}

function sendCompressedBuffer(
  req: express.Request,
  res: express.Response,
  raw: Buffer,
  contentType: string,
  cacheControl: string
): void {
  res.setHeader('Content-Type', contentType);
  res.setHeader('Cache-Control', cacheControl);
  res.setHeader('Vary', 'Accept-Encoding');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  const accept = String(req.headers['accept-encoding'] || '');
  if (accept.includes('gzip') && raw.length >= 1024) {
    res.setHeader('Content-Encoding', 'gzip');
    res.send(zlib.gzipSync(raw, { level: 6 }));
  } else {
    res.send(raw);
  }
}

function setGameHeaders(res: express.Response, filePath: string): void {
  const lower = filePath.toLowerCase();
  if (lower.endsWith('.js') || lower.endsWith('.mjs')) {
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, must-revalidate');
  } else if (lower.endsWith('.css')) {
    res.setHeader('Content-Type', 'text/css; charset=utf-8');
  } else if (lower.endsWith('.bin') || lower.endsWith('.hdr')) {
    // Raw gzipped payloads are decompressed in the browser via DecompressionStream.
    // Never send Content-Encoding: gzip for .bin files.
    res.setHeader('Content-Type', 'application/octet-stream');
    res.removeHeader('Content-Encoding');
  } else if (lower.endsWith('.glb')) {
    res.setHeader('Content-Type', 'model/gltf-binary');
  } else if (lower.endsWith('.webp')) {
    res.setHeader('Content-Type', 'image/webp');
  } else if (lower.endsWith('.svg')) {
    res.setHeader('Content-Type', 'image/svg+xml');
  } else if (lower.endsWith('.json')) {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
  }
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
}

function createStaticGzipMiddleware(rootDir: string, defaultCache: string): express.RequestHandler {
  const resolvedRoot = path.resolve(rootDir);
  return (req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      next();
      return;
    }
    const accept = String(req.headers['accept-encoding'] || '');
    if (!accept.includes('gzip')) {
      next();
      return;
    }
    let decodedPath: string;
    try {
      decodedPath = decodeURIComponent(req.path);
    } catch {
      next();
      return;
    }
    const ext = path.extname(decodedPath).toLowerCase();
    if (!COMPRESSIBLE_EXT.has(ext)) {
      next();
      return;
    }
    const candidate = path.resolve(resolvedRoot, `.${decodedPath}`);
    if (!candidate.startsWith(resolvedRoot + path.sep)) {
      next();
      return;
    }
    if (!fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) {
      next();
      return;
    }
    const entry = getCompressedFile(candidate);
    if (!entry || entry.raw.length < 1024) {
      next();
      return;
    }
    setGameHeaders(res, candidate);
    const stat = fs.statSync(candidate);
    const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
    res.setHeader('Cache-Control', defaultCache);
    res.setHeader('ETag', etag);
    res.setHeader('Vary', 'Accept-Encoding');
    if (req.headers['if-none-match'] === etag) {
      res.status(304).end();
      return;
    }
    res.setHeader('Content-Encoding', 'gzip');
    res.setHeader('Content-Length', String(entry.gz.length));
    if (req.method === 'HEAD') {
      res.status(200).end();
      return;
    }
    res.send(entry.gz);
  };
}

function readLauncherHtml(): string {
  const html = fs.readFileSync(path.join(WWW_DIR, 'index.html'), 'utf8');
  return html
    .replace('id="getApp40" ', 'id="getApp40" hidden ')
    .replace('class="two40"', 'class=""');
}

function readGameHtml(): string {
  const html = fs.readFileSync(path.join(GAME_DIR, 'index.html'), 'utf8');
  return html
    .replaceAll('target="_top"', 'target="_self"')
    .replace('href="../credits.html" target="_blank"', 'href="../credits.html" target="_self"');
}

const app = express();
app.disable('x-powered-by');

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Avoid 404 console noise from the optional APK metadata fetch.
app.get('/download/app.json', (_req, res) => {
  res.status(204).end();
});

// Never serve the removed creator portrait photos.
app.get(['/game/assets/seated.webp', '/game/assets/outdoor.webp'], (_req, res) => {
  res.status(204).end();
});

// Redirect bare /game (without trailing slash) to /game/ so relative asset URLs resolve under /game/.
app.use((req, res, next) => {
  if ((req.method === 'GET' || req.method === 'HEAD') && req.path === '/game') {
    const queryIndex = req.originalUrl.indexOf('?');
    const suffix = queryIndex >= 0 ? req.originalUrl.slice(queryIndex) : '';
    res.redirect(302, `/game/${suffix}`);
    return;
  }
  next();
});

app.get(['/game/', '/game/index.html'], (req, res) => {
  sendCompressedBuffer(
    req,
    res,
    Buffer.from(readGameHtml(), 'utf8'),
    'text/html; charset=utf-8',
    'no-store'
  );
});

app.get(['/', '/index.html'], (req, res) => {
  sendCompressedBuffer(
    req,
    res,
    Buffer.from(readLauncherHtml(), 'utf8'),
    'text/html; charset=utf-8',
    'no-store'
  );
});

app.use('/android', createStaticGzipMiddleware(ANDROID_DIR, 'no-cache, must-revalidate'));
app.use(
  '/android',
  express.static(ANDROID_DIR, {
    setHeaders: setGameHeaders,
    etag: true,
    maxAge: 0,
  })
);

app.use('/game', createStaticGzipMiddleware(GAME_DIR, 'no-cache, must-revalidate'));
app.use(
  '/game',
  express.static(GAME_DIR, {
    index: false,
    setHeaders: setGameHeaders,
    etag: true,
    maxAge: 0,
  })
);

app.use(
  '/media',
  express.static(MEDIA_DIR, {
    setHeaders: setGameHeaders,
    maxAge: '1d',
  })
);

app.use('/', createStaticGzipMiddleware(WWW_DIR, 'public, max-age=3600'));
app.use(
  express.static(WWW_DIR, {
    index: false,
    setHeaders: setGameHeaders,
  })
);

app.use((_req, res) => {
  res.status(404).type('text/plain').send('Not found');
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`MP Bus Simulator 2027 listening on http://localhost:${PORT}`);
});
