// Lasttest ohne Browser: zwei Räume mit je 30 Verbindungen, 20 Sekunden lang Meldungen aus dem Spiel.
// Misst nur den Server auf diesem Rechner, nicht WLAN, iPads oder das Hosting.
import { spawn } from 'node:child_process';
import net from 'node:net';
import assert from 'node:assert/strict';
import { WebSocket } from 'ws';

const PORT = 8092, PRO_RAUM = 30, SEKUNDEN = 20, PW = 'nur-fuer-den-test';
const warte = ms => new Promise(r => setTimeout(r, ms));
const server = spawn(process.execPath, [new URL('server.mjs', import.meta.url).pathname], { env: { ...process.env, PORT, LEHRKRAFT_PASSWORT: PW }, stdio: ['ignore', 'pipe', 'inherit'] });
await new Promise(r => server.stdout.once('data', r));
let beendet = false; server.on('exit', () => (beendet = true));

function verbinde(erste, beiNachricht) {
  return new Promise((ok, nein) => {
    const ws = new WebSocket(`ws://localhost:${PORT}/ws`, {origin:'http://localhost:'+PORT});
    ws.on('open', () => { ws.send(JSON.stringify(erste)); ok(ws); });
    ws.on('error', nein);
    ws.on('message', d => beiNachricht(JSON.parse(d)));
  });
}
const senden = (ws, d) => ws.send(JSON.stringify(d));

// Kaputte oder böswillige Anfragen dürfen den Server nicht beenden
for (const roh of ['x'.repeat(5000), '{"t":"beitreten","raum":{"toString":1},"name":"a"}', 'kein JSON', 'null']) {
  const ws = await verbinde({ t: 'unbekannt' }, () => {}); ws.on('error', () => {}); ws.send(roh);
}
await new Promise(r => { const s = net.connect(PORT, 'localhost', () => s.write('GET // HTTP/1.1\r\nHost: x\r\nConnection: close\r\n\r\n')); s.on('close', r); s.on('error', r); s.resume(); });
await warte(200);
assert.equal(beendet, false, 'Server durch eine kaputte Anfrage abgestürzt');

const raeume = await Promise.all(['Test A', 'Test B'].map(async nachname => {
  const r = { code: null, stand: null, gestartet: 0, dauer: [], schueler: [] };
  const offen = new Map(); // Kennung → Zeitpunkt der letzten Meldung
  r.lk = await verbinde({ t: 'anmelden', nachname, passwort: PW }, m => {
    if (m.t !== 'raum') return;
    r.code = m.code; r.stand = m;
    for (const p of m.leute) { const o = offen.get(p.name); if (o && p.fragen >= o.n) { r.dauer.push(performance.now() - o.seit); offen.delete(p.name); } }
  });
  while (!r.code) await warte(20);
  for (let i = 0; i < PRO_RAUM; i++) {
    const name = `Gerät ${i}`;
    r.schueler.push({ name, n: 0, ws: await verbinde({ t: 'beitreten', raum: r.code, name, kennung: `${nachname}-${i}` }, m => { if (m.t === 'start') r.gestartet++; }) });
  }
  senden(r.lk, { t: 'wahl', spiel: 'schalendreher', modus: 'reise' }); senden(r.lk, { t: 'start' });
  await warte(500);
  assert.equal(r.gestartet, PRO_RAUM, 'Nicht alle haben den Start erhalten');
  const ende = Date.now() + SEKUNDEN * 1000;
  await Promise.all(r.schueler.map(async s => {
    await warte(Math.random() * 1000);
    while (Date.now() < ende) { offen.set(s.name, { n: ++s.n, seit: performance.now() }); senden(s.ws, { t: 'antwort', ok: true }); await warte(700 + Math.random() * 600); }
  }));
  await warte(500);
  return r;
}));
try {
  assert.equal(beendet, false, 'Server abgestürzt');
  for (const r of raeume) {
    assert.equal(r.stand.leute.length, PRO_RAUM);
    for (const s of r.schueler) assert.equal(r.stand.leute.find(p => p.name === s.name).fragen, s.n, 'Antworten verloren');
  }
  const d = raeume.flatMap(r => r.dauer).sort((a, b) => a - b);
  console.log(`${2 * PRO_RAUM} Verbindungen, ${d.length} Antworten, alle gezählt. Bis zur Übersicht: Mitte ${d[d.length >> 1].toFixed(1)} ms, 99 % unter ${d[Math.floor(d.length * .99)].toFixed(1)} ms`);
} finally { server.kill(); }
process.exit(0);
