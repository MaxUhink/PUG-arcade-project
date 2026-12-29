// Sicherheit der Anmeldung ohne Browser: node test-anmeldung.mjs
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';
import { WebSocket } from 'ws';
const PORT = 8095, PW = 'nur-fuer-den-test', warte = ms => new Promise(r => setTimeout(r, ms));
// Testuhr: Nur dieser Test stellt die Uhr des Servers vor. Der Server selbst enthält dafür keinen Schalter.
const UHR = 'data:text/javascript,' + encodeURIComponent('const echt=Date.now;let vor=0;Date.now=()=>echt()+vor;process.on("message",ms=>{vor+=ms;process.send(vor)});process.channel?.unref()');
const server = spawn(process.execPath, ['--import', UHR, new URL('server.mjs', import.meta.url).pathname], { env: { ...process.env, PORT, LEHRKRAFT_PASSWORT: PW, PUG_FRIST: 6000 }, stdio: ['ignore', 'pipe', 'inherit', 'ipc'] });
const vorstellen = ms => new Promise(r => { server.once('message', r); server.send(ms); });
await new Promise(r => server.stdout.once('data', r));
const auf = (origin) => new Promise((ok, nein) => { const ws = new WebSocket(`ws://localhost:${PORT}/ws`, { origin: origin === undefined ? 'http://localhost:' + PORT : origin }), post = []; ws.zu = false;
  ws.on('message', d => post.push(JSON.parse(d))); ws.on('close', () => (ws.zu = true)); ws.on('error', nein);
  ws.on('open', () => ok({ ws, post, sag: d => ws.send(JSON.stringify(d)), letzte: t => post.filter(m => m.t === t).at(-1),
    async bis(t, ms = 2500) { const ab = post.length, ende = Date.now() + ms; while (Date.now() < ende) { const m = post.slice(ab).find(m => m.t === t); if (m) return m; await warte(10); } throw Error(`Keine Nachricht ${t}: ${JSON.stringify(post.at(-1))}`); } })); });
const rein = async d => { const g = await auf(); const p = Promise.race([g.bis('angemeldet'), g.bis('offen'), g.bis('fehler')]).catch(e => e); g.sag(d); g.antwort = await p; return g; };
const leitung = { t: 'anmelden', nachname: 'Beispiel', passwort: PW };
try {
  const a = await rein(leitung); assert.equal(a.antwort.t, 'angemeldet'); await warte(30); const raum = a.letzte('raum').code, pin = a.antwort.pin; assert.match(pin, /^\d{6}$/);
  // Gleicher Nachname: kein Raum ohne PIN, ein neuer Raum ist getrennt
  const b = await rein(leitung); assert.equal(b.antwort.t, 'offen'); assert(!JSON.stringify(b.post).includes(raum), 'Raumcode verraten');
  const c = await rein({ ...leitung, nachname: 'BEISPIEL', neu: true }); await warte(30); assert.notEqual(c.letzte('raum').code, raum); assert.notEqual(c.antwort.pin, pin);
  c.sag({ t: 'schliessen' }); await c.bis('abgemeldet'); await warte(30); a.sag({ t: 'wahl', spiel: 'kernradar', modus: 'frei' }); await a.bis('raum');
  // Mit PIN zurück, auch auf einem zweiten Gerät
  const d = await rein({ ...leitung, pin }); assert.equal(d.antwort.t, 'angemeldet'); await warte(30); assert.equal(d.letzte('raum').code, raum);
  // Fehlversuche bremsen nur die eigene Verbindung. Während fünf falscher Versuche meldet sich eine andere Lehrkraft sofort an.
  const e = await auf(); const seit = Date.now(); for (let i = 0; i < 5; i++) { const p = e.bis('fehler'); e.sag({ ...leitung, passwort: 'x' }); e.sag(leitung); if (i === 1) { const s = Date.now(), f = await rein({ ...leitung, nachname: 'Muster' }); assert.equal(f.antwort.t, 'angemeldet'); assert(Date.now() - s < 500); } await p; }
  assert(Date.now() - seit >= 5000); await warte(50); assert(e.ws.zu, 'Nach fünf Fehlern bleibt die Verbindung offen'); assert(!e.letzte('angemeldet'), 'Versuch während der Wartezeit gezählt');
  // Fünf falsche PINs sperren nur den Weg über die PIN, das laufende Gerät arbeitet weiter
  await Promise.all(Array.from({ length: 5 }, () => rein({ ...leitung, pin: pin === '000000' ? '111111' : '000000' })));
  assert.equal((await rein({ ...leitung, pin })).antwort.t, 'fehler'); a.sag({ t: 'wahl', spiel: 'schalendreher', modus: 'frei' }); assert.equal((await a.bis('raum')).spiel, 'schalendreher');
  // Kind tritt bei
  const k = await auf(); k.sag({ t: 'beitreten', raum, name: 'Komet', kennung: 'k1' }); await k.bis('drin'); await warte(30);
  // Tafel: Code gilt einmal, sieht keine Einzelantworten und kann nichts steuern
  a.sag({ t: 'tafelcode' }); const code = (await a.bis('tafelcode')).code; const t = await rein({ t: 'tafel', code }); assert.equal(t.antwort.t, 'angemeldet'); assert.equal(t.antwort.pin, undefined); await warte(30);
  assert.deepEqual(Object.keys(t.letzte('raum').leute[0]).sort(), ['da', 'farbe', 'name', 'steine']); assert(!JSON.stringify(t.post).includes(pin));
  assert.equal((await rein({ t: 'tafel', code })).antwort.t, 'fehler');
  const vor = JSON.stringify(a.letzte('raum')); for (const x of [{ t: 'start' }, { t: 'wahl', spiel: 'pse' }, { t: 'schliessen' }, { t: 'effekt', art: 'halt' }, { t: 'tafelcode' }, { t: 'entfernen', id: a.letzte('raum').leute[0].id }]) { t.sag(x); k.sag(x); } await warte(200);
  assert.equal(JSON.stringify(a.letzte('raum')), vor, 'Tafel oder Kind hat etwas verändert'); assert(!t.letzte('tafelcode') && !k.letzte('tafelcode'));
  const t2 = await rein({ t: 'weiter', token: t.antwort.token }); await warte(30); t2.sag({ t: 'start' }); await warte(100); assert.equal(a.letzte('raum').laeuft, false, 'Tafel-Sitzung darf nach Neuladen steuern');
  // Ein neuer Tafelcode ersetzt den alten. Er gilt 15 Minuten: kurz davor noch, danach nicht mehr (Hinweis aus KI-044)
  const neuerCode = async () => { const p = a.bis('tafelcode'); a.sag({ t: 'tafelcode' }); return (await p).code; };
  const alt = await neuerCode(), neu = await neuerCode(); assert.notEqual(alt, neu); assert.equal((await rein({ t: 'tafel', code: alt })).antwort.t, 'fehler'); assert.equal((await rein({ t: 'tafel', code: neu })).antwort.t, 'angemeldet');
  const knapp = await neuerCode(); await vorstellen(15 * 60000 - 5000); assert.equal((await rein({ t: 'tafel', code: knapp })).antwort.t, 'angemeldet');
  const spaet = await neuerCode(); await vorstellen(15 * 60000 + 1); assert.equal((await rein({ t: 'tafel', code: spaet })).antwort.t, 'fehler');
  // Nach der Sperrzeit öffnet die richtige PIN den Raum wieder
  assert.equal((await rein({ ...leitung, pin })).antwort.t, 'angemeldet');
  // Pause: kein Zähler ändert sich
  a.sag({ t: 'start' }); await a.bis('raum'); a.sag({ t: 'effekt', art: 'halt' }); await a.bis('raum'); k.sag({ t: 'antwort', ok: true }); k.sag({ t: 'stand', steine: 5 }); await warte(150); assert.equal(a.letzte('raum').fragen, 0); assert.equal(a.letzte('raum').leute[0].steine, 0);
  // Fremde Seiten dürfen sich nicht verbinden, eigene schon
  await assert.rejects(auf(''));
  await assert.rejects(auf('https://example.org')); (await auf(`http://localhost:${PORT}`)).ws.close();
  // Nach dem Schließen sind alle Sitzungen ungültig
  a.sag({ t: 'schliessen' }); await a.bis('abgemeldet'); assert(t.letzte('abgemeldet')); const w = await auf(); w.sag({ t: 'weiter', token: a.antwort.token }); await w.bis('abgemeldet');
  // Wer sich nirgends anmeldet, wird getrennt
  const s = await auf(); await warte(6300); assert(s.ws.zu);
  console.log('Anmeldetest bestanden');
} finally { server.kill(); }
process.exit(0);
