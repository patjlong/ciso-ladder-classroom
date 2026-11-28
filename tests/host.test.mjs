import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import test from 'node:test';

const root = new URL('../', import.meta.url);
const readJSON = async (path) => JSON.parse(await readFile(new URL(path, root), 'utf8'));

test('all five episodes and the presenter share their choices', async () => {
  const map = await readJSON('present/tree.json');
  assert.equal(map.episodes.length, 5);
  for (let i = 1; i <= 5; i++) {
    const episode = await readJSON(`game/episodes/ep${i}.json`);
    assert.ok(Object.keys(episode).length);
    for (const scene of map.episodes[i - 1].scenes) {
      for (const choice of scene.choices) {
        assert.ok(choice.id);
        assert.ok(choice.options.length >= 2);
      }
    }
  }
});

test('the local room isolates votes and keeps names off the wire to the presenter', { timeout: 10000 }, async (t) => {
  const child = spawn(process.execPath, [fileURLToPath(new URL('host/server.mjs', root)), '--port', '0'], {
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  t.after(() => child.kill());
  const [chunk] = await Promise.race([
    once(child.stdout, 'data'),
    once(child, 'exit').then(([code]) => { throw new Error('Server exited: ' + code); }),
  ]);
  const address = /127\.0\.0\.1:(\d+)/.exec(chunk.toString());
  assert.ok(address);
  const base = `http://127.0.0.1:${address[1]}`;
  const open = async () => {
    const response = await fetch(base + '/api/rooms', { method: 'POST' });
    assert.equal(response.status, 201);
    return response.json();
  };
  const first = await open();
  const second = await open();
  const events = (room, key, after = 0) => fetch(`${base}/api/rooms/${room.room}/events?after=${after}`, {
    headers: key ? { Authorization: 'Bearer ' + key } : {},
  });
  const vote = (room, body) => fetch(`${base}/api/rooms/${room.room}/votes`, { method: 'POST', body: JSON.stringify(body) });
  const s = 'ab'.repeat(12);
  const map = await readJSON('present/tree.json');
  const choice = map.episodes[0].scenes.flatMap(scene => scene.choices)[0];

  assert.equal((await events(first)).status, 401);
  assert.equal((await events(first, second.key)).status, 401);
  assert.equal((await vote(first, { s, v: [[choice.id, choice.options.length, 123]] })).status, 400);
  const message = { s, j: 1, n: 'Private character name', v: [[choice.id, 0, 123]] };
  assert.equal((await vote(first, message)).status, 200);
  assert.equal((await vote(first, message)).status, 200);
  const result = await (await events(first, first.key)).json();
  assert.deepEqual(result.events, [{ id: 1, data: { s, n: 'Player 1', j: 1, v: [[choice.id, 0, 123]] } }]);
  assert.deepEqual(await (await events(first, first.key, 1)).json(), { events: [] });
  assert.deepEqual(await (await events(second, second.key)).json(), { events: [] });
  assert.equal((await fetch(base + '/game/')).status, 200);
  assert.equal((await fetch(base + '/present/')).status, 200);
  assert.equal((await fetch(base + '/vendor/gsap.min.js')).status, 200);
  assert.equal((await fetch(base + '/vendor/qrcode.min.js')).status, 200);
  assert.equal((await fetch(base + '/package.json')).status, 404);
});

test('an HTTPS proxy can pass its configured browser origin without opening other origins', { timeout: 10000 }, async (t) => {
  const publicOrigin = 'https://class-host.example:8443';
  const child = spawn(process.execPath, [fileURLToPath(new URL('host/server.mjs', root)), '--port', '0',
    '--https-origin', publicOrigin], { stdio: ['ignore', 'pipe', 'pipe'] });
  t.after(() => child.kill());
  const [chunk] = await Promise.race([
    once(child.stdout, 'data'),
    once(child, 'exit').then(([code]) => { throw new Error('Server exited: ' + code); }),
  ]);
  const address = /127\.0\.0\.1:(\d+)/.exec(chunk.toString());
  assert.ok(address);
  const api = `http://127.0.0.1:${address[1]}/api/rooms`;
  const post = (url, origin, site, body) => fetch(url, {
    method: 'POST', headers: { Origin: origin, 'Sec-Fetch-Site': site }, body,
  });
  const response = await post(api, publicOrigin, 'same-origin');
  assert.equal(response.status, 201);
  const { room } = await response.json();
  const votes = `${api}/${room}/votes`;
  const join = JSON.stringify({ s: 'ab'.repeat(12), j: 1 });
  assert.equal((await post(votes, publicOrigin, 'same-origin', join)).status, 200);
  assert.equal((await post(votes, 'https://other.example', 'same-origin', join)).status, 403);
  assert.equal((await post(api, publicOrigin, 'cross-site')).status, 403);
});
