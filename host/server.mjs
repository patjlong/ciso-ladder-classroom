import { createServer } from 'node:http';
import { randomBytes } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { readFile, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const root = new URL('../', import.meta.url);
const vendor = new Map([
  ['/vendor/gsap.min.js', require.resolve('gsap/dist/gsap.min.js')],
  ['/vendor/qrcode.min.js', require.resolve('qrcodejs2/qrcode.min.js')],
]);
const types = new Map(Object.entries({
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.ogg': 'audio/ogg',
}));
const tree = JSON.parse(await readFile(new URL('present/tree.json', root), 'utf8'));
const choices = new Map(tree.episodes.flatMap(episode => episode.scenes.flatMap(scene =>
  scene.choices.map(choice => [choice.id, choice.options.length]))));
const endings = new Set(['Shown the Door', 'Burned Out', 'Fortune 500', 'Virtual CISO', 'Principal Engineer', 'The Chair', 'Passed Over']);

const ROOM_LIFE = 3 * 60 * 60 * 1000;
const MAX_ROOMS = 12;
const MAX_PLAYERS = 160;
const MAX_EVENTS = 8000;
const MAX_BYTES = 4096;
const rooms = new Map();
const makeId = () => randomBytes(16).toString('hex');

function json(request, response, status, data) {
  response.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store',
  });
  response.end(request.method === 'HEAD' ? undefined : JSON.stringify(data));
}

function readBody(request) {
  return new Promise(resolve => {
    const chunks = [];
    let size = 0;
    request.on('data', chunk => {
      size += chunk.length;
      if (size > MAX_BYTES) { resolve(null); return; }
      chunks.push(chunk);
    });
    request.on('end', () => {
      if (size > MAX_BYTES) { resolve(null); return; }
      try { resolve(JSON.parse(Buffer.concat(chunks).toString('utf8'))); }
      catch { resolve(null); }
    });
    request.on('error', () => resolve(null));
  });
}

function expireRooms() {
  const now = Date.now();
  for (const [id, room] of rooms) {
    if (room.expires <= now) rooms.delete(id);
  }
}

function handleVote(room, body) {
  if (!body || typeof body.s !== 'string' || !/^[a-f0-9]{24}$/.test(body.s)) return false;
  const validVotes = Array.isArray(body.v) ? body.v.slice(0, 20).filter(vote => {
    if (!Array.isArray(vote)) return false;
    const [id, option] = vote;
    return choices.has(id) && Number.isInteger(option) && option >= 0 && option < choices.get(id);
  }) : [];
  const ending = endings.has(body.e) ? body.e : undefined;
  if (!body.j && !validVotes.length && !ending) return false;

  let player = room.players.get(body.s);
  if (!player) {
    if (room.players.size >= MAX_PLAYERS) return false;
    player = { alias: `Player ${room.players.size + 1}`, votes: new Set() };
    room.players.set(body.s, player);
  }
  const votes = [];
  for (const [id, option, ms] of validVotes) {
    if (player.votes.has(id)) continue;
    player.votes.add(id);
    votes.push([id, option, Number.isFinite(ms) ? Math.max(0, Math.min(120000, Math.round(ms))) : 0]);
  }
  const event = { s: body.s, n: player.alias };
  if (body.j && !player.joined) { event.j = 1; player.joined = true; }
  if (votes.length) event.v = votes;
  if (ending && !player.ending) { event.e = ending; player.ending = ending; }
  if (event.j || event.v || event.e) room.events.push({ id: room.events.length + 1, data: event });
  return true;
}

async function api(request, response, url) {
  const send = (status, data) => json(request, response, status, data);
  const write = request.method === 'POST';
  const origin = request.headers.origin;
  if (write && (request.headers['sec-fetch-site'] === 'cross-site' ||
      (origin && origin !== url.origin && origin !== httpsOrigin))) {
    return send(403, { error: 'Cross-origin writes are disabled.' });
  }
  expireRooms();
  if (url.pathname === '/api/rooms' && write) {
    if (rooms.size >= MAX_ROOMS) return send(429, { error: 'No new rooms available yet.' });
    const room = makeId();
    const key = makeId();
    rooms.set(room, { key, expires: Date.now() + ROOM_LIFE, players: new Map(), events: [] });
    return send(201, { room, key });
  }
  const match = /^\/api\/rooms\/([a-f0-9]{32})\/(events|votes)$/.exec(url.pathname);
  const room = match && rooms.get(match[1]);
  if (!room) return send(404, { error: 'No such room.' });
  if (match[2] === 'events' && request.method === 'GET') {
    if (request.headers.authorization !== 'Bearer ' + room.key) return send(401, { error: 'Presenter access required.' });
    const cursor = Number(url.searchParams.get('after') || 0);
    if (!Number.isSafeInteger(cursor) || cursor < 0) return send(400, { error: 'Invalid cursor.' });
    return send(200, { events: room.events.slice(cursor, cursor + 200) });
  }
  if (match[2] === 'votes' && write) {
    if (room.events.length >= MAX_EVENTS) return send(429, { error: 'Room capacity reached.' });
    if (Number(request.headers['content-length']) > MAX_BYTES) return send(413, { error: 'Message too large.' });
    const body = await readBody(request);
    if (!handleVote(room, body)) return send(400, { error: 'Invalid vote or room full.' });
    return send(200, { ok: true });
  }
  return send(405, { error: 'Method not allowed.' });
}

async function serve(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);
  if (url.pathname.startsWith('/api/')) return api(request, response, url);
  if (!['GET', 'HEAD'].includes(request.method)) return json(request, response, 405, { error: 'Method not allowed.' });
  if (url.pathname === '/' || url.pathname === '/play' || url.pathname === '/play/' || /^\/(game|present)$/.test(url.pathname)) {
    const redirect = url.pathname === '/present' ? '/present/' : '/game/';
    response.writeHead(302, { Location: redirect + url.search });
    return response.end();
  }

  const pathname = decodeURIComponent(url.pathname);
  let filename = vendor.get(pathname);
  if (!filename && /^\/(game|present)\/(?:[\w-]+(?:\.[\w-]+)*\/)*[\w.-]*$/.test(pathname)) {
    const relative = pathname.slice(1) + (pathname.endsWith('/') ? 'index.html' : '');
    if (!relative.split('/').some(part => part.startsWith('.'))) filename = fileURLToPath(new URL(relative, root));
  }
  const type = filename && types.get(extname(filename));
  const metadata = type && await stat(filename).catch(() => null);
  if (!metadata?.isFile()) return json(request, response, 404, { error: 'Not found.' });
  response.writeHead(200, {
    'Content-Type': type, 'Content-Length': metadata.size, 'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer', 'Cache-Control': type.includes('html') ? 'no-cache' : 'public, max-age=3600',
  });
  if (request.method === 'HEAD') return response.end();
  createReadStream(filename).on('error', () => response.destroy()).pipe(response);
}

const portArgument = process.argv.indexOf('--port');
const port = portArgument < 0 ? 8790 : Number(process.argv[portArgument + 1]);
const host = process.argv.includes('--lan') ? '0.0.0.0' : '127.0.0.1';
const originArgument = process.argv.indexOf('--https-origin');
let httpsOrigin = null;
if (originArgument >= 0) {
  try {
    const configured = new URL(process.argv[originArgument + 1]);
    if (host !== '127.0.0.1' || configured.protocol !== 'https:' || configured.pathname !== '/' ||
        configured.search || configured.hash || configured.username || configured.password) {
      throw new Error('Expected an HTTPS origin and a loopback host');
    }
    httpsOrigin = configured.origin;
  } catch {
    console.error('Use --https-origin https://your-host.example[:port] with no path and without --lan.');
    process.exit(1);
  }
}
const server = createServer((request, response) => {
  serve(request, response).catch(() => {
    if (response.headersSent) response.destroy();
    else json(request, response, 500, { error: 'Request failed.' });
  });
});
server.requestTimeout = 15000;
server.listen(port, host, () => console.log(`CISO Ladder ready on ${host}:${server.address().port}`));
