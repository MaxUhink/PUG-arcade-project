// PUG arcade Plattform, Entwurf 0.1, 26.12.2026, Claude im Auftrag von Max.
// Lehrkraft meldet sich mit Nachname und gemeinsamem Passwort an, Klassen treten per QR-Code oder Link bei.
// Namen liegen nur im Arbeitsspeicher. Das Passwort steht nie im Code, sondern in LEHRKRAFT_PASSWORT.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import QRCode from 'qrcode';

const HIER = path.dirname(fileURLToPath(import.meta.url));
const SPIELE = path.join(HIER, '..');
const PASSWORT = process.env.LEHRKRAFT_PASSWORT;
if (!PASSWORT) { console.error('Bitte die Umgebungsvariable LEHRKRAFT_PASSWORT setzen.'); process.exit(1); }
const PORT = process.env.PORT || 8090;

// Nur diese Dateien werden ausgeliefert
const DATEIEN = new Map([
  ['/', path.join(HIER, 'public/index.html')], ['/lehrkraft', path.join(HIER, 'public/lehrkraft.html')],
  ['/plattform.css', path.join(HIER, 'public/plattform.css')], ['/stil.css', path.join(SPIELE, 'gemeinsam/stil.css')],
  ['/logo.svg', path.join(HIER, '../../../assets/branding/PUG_Logo.svg')], ['/kreis.svg', path.join(HIER, '../../../assets/branding/PUG_Farbkreis.svg')],
  ...['Atomwerft', 'Elementrennen', 'Kernradar', 'Schalendreher', 'Periodensystem'].map(n => [`/spiele/${n}.html`, path.join(SPIELE, n + '.html')])
]);
const TYP = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };

// Spiele und ihre Modi. start = Funktion im Spiel, die nach dem Laden aufgerufen wird.
export const KATALOG = [
  { id: 'atomwerft', name: 'Atomwerft', datei: 'Atomwerft', text: 'Teilchen, Schalen und Elementfamilien', modi: [['frei', 'Freie Wahl'], ['flug', 'Frachtflug', 'chooseFlight'], ['dock', 'Dock 18', 'dockStart'], ['paare', 'Funkschatten', 'pairMenu']] },
  { id: 'elementrennen', name: 'Elementrennen', datei: 'Elementrennen', text: 'Protonen, Neutronen, Elektronen im Rennen', modi: [['frei', 'Freie Wahl']] },
  { id: 'schalendreher', name: 'Schalendreher', datei: 'Schalendreher', text: 'Elektronen auf Schalen und Periodensystem', modi: [['frei', 'Freie Wahl'], ['reise', 'Reise von H bis Ar', 'start', 'reise'], ['auftrag', 'Fünf Aufträge', 'start', 'auftrag']] },
  { id: 'kernradar', name: 'Kernradar', datei: 'Kernradar', text: 'Den unsichtbaren Atomkern finden', modi: [['frei', 'Freie Wahl'], ['sofort', 'Direkt starten', 'start']] },
  { id: 'pse', name: 'Periodensystem', datei: 'Periodensystem', text: 'Nachschlagen und Elemente finden', modi: [['frei', 'Freie Wahl']] },
  { id: 'rennen', name: 'Ustinov-Rennen 3D', extern: 'https://pug-race.onrender.com/', leitung: 'https://pug-race.onrender.com/host.html', text: 'Fertiges Spiel ohne Lerninhalte', modi: [] }
];
export const FARBEN = ['#D64317', '#84A717', '#4F90B0', '#00809A', '#EA9300', '#AA2A8A'];

const raeume = new Map();   // Code → Raum
const sitzungen = new Map(); // Anmelde-Token → Raumcode
const zufall = (n, z = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789') => Array.from({ length: n }, () => z[crypto.randomInt(z.length)]).join('');
const gleich = (a, b) => { const h = s => crypto.createHash('sha256').update(String(s)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };
const sauber = s => String(s ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
let fehlversuche = 0, gesperrtBis = 0;

const sende = (ws, d) => ws?.readyState === 1 && ws.send(JSON.stringify(d));
const spiel = id => KATALOG.find(s => s.id === id);
function stand(r) {
  const leute = [...r.leute.values()].map(p => ({ id: p.id, name: p.name, farbe: p.farbe, da: !!p.ws }));
  sende(r.lehrkraft, { t: 'raum', code: r.code, nachname: r.nachname, leute, spiel: r.spiel, modus: r.modus, leicht: r.leicht, laeuft: r.laeuft });
  for (const p of r.leute.values()) sende(p.ws, { t: 'lobby', ich: { name: p.name, farbe: p.farbe }, anzahl: leute.length, spiel: r.spiel && spiel(r.spiel).name });
}
function startNachricht(r) {
  const s = spiel(r.spiel), m = s.modi.find(x => x[0] === r.modus);
  return { t: 'start', extern: s.extern, url: s.datei && `/spiele/${s.datei}.html`, funktion: m?.[2], wert: m?.[3], leicht: r.leicht };
}
function schliesse(r) {
  for (const p of r.leute.values()) sende(p.ws, { t: 'ende' });
  raeume.delete(r.code);
  for (const [k, c] of sitzungen) if (c === r.code) sitzungen.delete(k);
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const kopf = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Cache-Control': 'no-cache' };
  if (url.pathname === '/healthz') { res.writeHead(200, kopf); return res.end('ok'); }
  if (url.pathname === '/qr.svg') {
    const code = url.searchParams.get('r');
    if (!raeume.has(code)) { res.writeHead(404, kopf); return res.end(); }
    const proto = req.headers['x-forwarded-proto'] || 'http';
    res.writeHead(200, { ...kopf, 'Content-Type': TYP['.svg'] });
    return res.end(await QRCode.toString(`${proto}://${req.headers.host}/?r=${code}`, { type: 'svg', margin: 1 }));
  }
  const datei = DATEIEN.get(url.pathname);
  if (!datei) { res.writeHead(404, kopf); return res.end('Nicht gefunden'); }
  fs.readFile(datei, (e, d) => {
    if (e) { res.writeHead(500, kopf); return res.end(); }
    res.writeHead(200, { ...kopf, 'Content-Type': TYP[path.extname(datei)] });
    res.end(d);
  });
});

const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 2048 });
wss.on('connection', ws => {
  let raum = null, ich = null, leitung = false, zaehler = 0, sekunde = 0;
  ws.lebt = true;
  ws.on('pong', () => (ws.lebt = true));
  ws.on('message', roh => {
    const jetzt = Math.floor(Date.now() / 1000);
    if (jetzt !== sekunde) { sekunde = jetzt; zaehler = 0; }
    if (++zaehler > 20) return;
    let m; try { m = JSON.parse(roh); } catch { return; }
    if (!m || typeof m !== 'object') return;

    if (m.t === 'anmelden' || m.t === 'weiter') {
      let r = m.t === 'weiter' ? raeume.get(sitzungen.get(m.token)) : null, token = m.token;
      if (m.t === 'anmelden') {
        if (Date.now() < gesperrtBis) return sende(ws, { t: 'fehler', text: 'Zu viele Versuche. Bitte 30 Sekunden warten.' });
        const nachname = sauber(m.nachname);
        if (!nachname || !gleich(m.passwort, PASSWORT)) {
          if (++fehlversuche >= 10) { gesperrtBis = Date.now() + 30000; fehlversuche = 0; }
          return sende(ws, { t: 'fehler', text: 'Nachname oder Passwort stimmt nicht.' });
        }
        fehlversuche = 0;
        // Gleicher Nachname erhält seinen Raum zurück
        r = [...raeume.values()].find(x => x.nachname.toLowerCase() === nachname.toLowerCase());
        if (!r) {
          if (raeume.size >= 20) return sende(ws, { t: 'fehler', text: 'Zu viele offene Räume.' });
          let code; do code = zufall(5); while (raeume.has(code));
          r = { code, nachname, leute: new Map(), spiel: null, modus: 'frei', leicht: false, laeuft: false, seit: Date.now() };
          raeume.set(code, r);
        }
        token = crypto.randomBytes(24).toString('hex');
        sitzungen.set(token, r.code);
      }
      if (!r) return sende(ws, { t: 'abgemeldet' });
      if (r.lehrkraft && r.lehrkraft !== ws) sende(r.lehrkraft, { t: 'abgemeldet' });
      raum = r; leitung = true; r.lehrkraft = ws; r.seit = Date.now();
      sende(ws, { t: 'angemeldet', token, katalog: KATALOG });
      return stand(r);
    }

    if (m.t === 'beitreten') {
      const r = raeume.get(String(m.raum).toUpperCase()), name = sauber(m.name);
      if (!r) return sende(ws, { t: 'fehler', text: 'Diesen Raum gibt es nicht. Scanne den QR-Code noch einmal.' });
      if (!name) return sende(ws, { t: 'fehler', text: 'Bitte gib einen Namen ein.' });
      let p = [...r.leute.values()].find(x => x.kennung === m.kennung);
      if (!p) {
        if (r.leute.size >= 40) return sende(ws, { t: 'fehler', text: 'Der Raum ist voll.' });
        p = { id: zufall(6), kennung: String(m.kennung).slice(0, 40) };
        r.leute.set(p.id, p);
      }
      const doppelt = n => [...r.leute.values()].some(x => x !== p && x.name?.toLowerCase() === n.toLowerCase());
      let frei = name; for (let i = 2; doppelt(frei); i++) frei = `${name} ${i}`;
      Object.assign(p, { name: frei, farbe: FARBEN.includes(m.farbe) ? m.farbe : FARBEN[0], ws });
      raum = r; ich = p;
      sende(ws, { t: 'drin' });
      stand(r);
      if (r.laeuft) sende(ws, startNachricht(r));
      return;
    }

    if (!leitung || raum?.lehrkraft !== ws || !raeume.has(raum.code)) return;
    const r = raum;
    if (m.t === 'wahl' && !r.laeuft) {
      const s = spiel(m.spiel);
      r.spiel = s ? s.id : null;
      r.modus = s?.modi.some(x => x[0] === m.modus) ? m.modus : 'frei';
      r.leicht = !!m.leicht;
    } else if (m.t === 'start' && r.spiel) {
      r.laeuft = true;
      for (const p of r.leute.values()) sende(p.ws, startNachricht(r));
    } else if (m.t === 'zurueck') {
      r.laeuft = false;
      for (const p of r.leute.values()) sende(p.ws, { t: 'zurueck' });
    } else if (m.t === 'entfernen') {
      const p = r.leute.get(m.id);
      if (p) { sende(p.ws, { t: 'entfernt' }); r.leute.delete(p.id); }
    } else if (m.t === 'schliessen') {
      schliesse(r);
      return sende(ws, { t: 'abgemeldet' });
    }
    stand(r);
  });
  ws.on('close', () => {
    if (!raum || !raeume.has(raum.code)) return;
    if (leitung && raum.lehrkraft === ws) { raum.lehrkraft = null; raum.seit = Date.now(); }
    else if (ich && ich.ws === ws) { ich.ws = null; stand(raum); }
  });
});

setInterval(() => {
  for (const ws of wss.clients) { if (!ws.lebt) ws.terminate(); else { ws.lebt = false; ws.ping(); } }
  // Verlassene Räume samt Namen nach zwei Stunden ohne Lehrkraft löschen
  for (const r of raeume.values()) if (!r.lehrkraft && Date.now() - r.seit > 2 * 3600e3) schliesse(r);
}, 15000).unref();

server.listen(PORT, () => console.log(`PUG arcade: http://localhost:${PORT}/lehrkraft`));
