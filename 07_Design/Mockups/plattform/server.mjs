// PUG arcade Plattform, Entwurf 0.3, 26.12.2026, Claude im Auftrag von Max.
// Lehrkraft meldet sich mit Nachname und gemeinsamem Passwort an, Klassen treten per QR-Code oder Link bei.
// Namen liegen nur im Arbeitsspeicher. Das Passwort steht nie im Code, sondern in LEHRKRAFT_PASSWORT.
import http from 'node:http';
import { gzipSync } from 'node:zlib';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { WebSocketServer } from 'ws';
import QRCode from 'qrcode';
import * as Sternenschmiede from '../gemeinsam/sternenschmiede-regeln.mjs';

const HIER = path.dirname(fileURLToPath(import.meta.url));
const SPIELE = path.join(HIER, '..');
import { konfiguration, zugelassen, fehlversuche } from './zugang.mjs';
const { pw: PASSWORT, origin: ORIGIN } = konfiguration(process.env);
const grenzen = new Map([['anmelden', fehlversuche(20)], ['tafel', fehlversuche(30)], ['beitreten', fehlversuche(90)]]);
const DAUER = 4 * 3600e3;
const PORT = process.env.PORT || 3000;

// Nur diese Dateien werden ausgeliefert
const DATEIEN = new Map([
  ['/', path.join(HIER, 'public/index.html')], ['/lehrkraft', path.join(HIER, 'public/lehrkraft.html')], ['/tafel', path.join(HIER, 'public/lehrkraft.html')],
  ['/lernpass', path.join(HIER, 'public/lernpass.html')], ['/lernpass.css', path.join(HIER, 'public/lernpass.css')], ['/lernpass-kern.js', path.join(HIER, 'public/lernpass-kern.js')], ['/lernpass-ui.js', path.join(HIER, 'public/lernpass-ui.js')],
  ['/demo', path.join(HIER, 'public/uebersicht.html')], ['/solo', path.join(HIER, 'public/uebersicht.html')], ['/uebersicht.js', path.join(HIER, 'public/uebersicht.js')],
  ['/impressum', path.join(HIER, 'public/impressum.html')], ['/datenschutz', path.join(HIER, 'public/datenschutz.html')], ['/ueber', path.join(HIER, 'public/ueber.html')],
  ['/geraet.js', path.join(SPIELE, 'gemeinsam/geraet.js')], ...['eintritt.js', 'lehrkraft.js', 'fluechtig.js', 'lernweg.js'].map(n => ['/' + n, path.join(HIER, 'public', n)]),
  ['/raumbereinigung.js', path.join(HIER, 'public/raumbereinigung.js')],
  ['/glanz.css', path.join(SPIELE, 'gemeinsam/glanz.css')], ['/plattform.css', path.join(HIER, 'public/plattform.css')], ['/effekte.js', path.join(HIER, 'public/effekte.js')], ['/ton.js', path.join(SPIELE, 'gemeinsam/ton.js')], ['/station.js', path.join(HIER, 'public/station.js')], ['/studio.js', path.join(HIER, 'public/studio.js')], ['/station-3d.js', path.join(SPIELE, 'gemeinsam/station-3d.js')], ['/drei.js', path.join(SPIELE, 'gemeinsam/drei/drei.min.js')], ['/stil.css', path.join(SPIELE, 'gemeinsam/stil.css')],
  ['/schriften/bitter-700.woff2', path.join(SPIELE, 'gemeinsam/schriften/bitter-700.woff2')], ['/schriften/atkinson-400.woff2', path.join(SPIELE, 'gemeinsam/schriften/atkinson-400.woff2')], ['/schriften/atkinson-700.woff2', path.join(SPIELE, 'gemeinsam/schriften/atkinson-700.woff2')],
  ['/logo.svg', path.join(HIER, '../../../assets/branding/PUG_Logo.svg')], ['/kreis.svg', path.join(HIER, '../../../assets/branding/PUG_Farbkreis.svg')],
  ...['Atomwerft', 'Elementrennen', 'Kernradar', 'Modellstudio', 'Schalendreher', 'Sternenschmiede', 'Periodensystem', 'Schatzkammer', 'Labor-Expedition'].map(n => [`/spiele/${n}.html`, path.join(SPIELE, n + '.html')]),
  ...fs.readdirSync(path.join(SPIELE, 'gemeinsam/bilder')).filter(n => /^[a-z-]+\.webp$/.test(n)).map(n => [`/bilder/${n}`, path.join(SPIELE, 'gemeinsam/bilder', n)])
]);
const TYP = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp' };

// Spiele und ihre Modi. Dritter und vierter Wert: Funktion im Spiel, die nach dem Laden aufgerufen wird.
// ueben = Modus für den Warteraum (Kennenlernen, zählt nicht für die Übersicht).
// crew = echtes Gruppenspiel: der Server führt den gemeinsamen Spielstand
export const KATALOG = [
  { id: 'sternenschmiede', name: 'Sternenschmiede', datei: 'Sternenschmiede', crew: true, ueben: ['uebung'], text: 'Klassenspiel in 4er-Crews: gemeinsam Atome bauen', modi: [['steigend', 'Wird schwerer', 'demo', 'steigend'], ['zahlen', 'Zahlen', 'demo', 'zahlen'], ['platz', 'Periode und Hauptgruppe', 'demo', 'platz'], ['familie', 'Elementfamilien', 'demo', 'familie'], ['rueck', 'Rückwärts rechnen', 'demo', 'rueck']] },
  { id: 'modellstudio', name: 'Modellstudio', datei: 'Modellstudio', crew: true, ueben: ['probe'], text: 'In 3er-Teams Atommodelle prüfen, widerlegen und neu bauen', modi: [['ausstellung', 'Ausstellung bauen', 'demo', 'ausstellung'], ['besuch', 'Nur Besuchertag (Übung)', 'demo', 'besuch']] },
  { id: 'atomwerft', name: 'Atomwerft', datei: 'Atomwerft', ueben: ['messMenu'], text: 'Fehlende Teilchenzahlen erschließen', modi: [['frei', 'Freie Wahl'], ['mess', 'Messgerät weg!', 'messMenu']] },
  { id: 'elementrennen', name: 'Elementrennen', datei: 'Elementrennen', ueben: [], text: 'Protonen, Neutronen, Elektronen im Rennen', modi: [['frei', 'Freie Wahl'], ['etappen', 'Mit Zielanzeige', 'start'], ['raetsel', 'Rätsel-Rennen', 'start', false, true], ['profi', 'Profi-Rennen', 'start', true]] },
  { id: 'schalendreher', name: 'Schalendreher', datei: 'Schalendreher', ueben: ['start', 'reise'], text: 'Elektronen auf Schalen und Periodensystem', modi: [['frei', 'Freie Wahl'], ['reise', 'Reise von H bis Ar', 'start', 'reise'], ['auftrag', 'Fünf Aufträge', 'start', 'auftrag']] },
  { id: 'klassenlabor', name: 'Schalendreher · Klassenlabor', datei: 'Schalendreher', crew: true, ueben: ['klDemoStart'], text: 'Gemeinsam das Periodensystem füllen', modi: [['klasse','Klassentafel','klDemoStart']] },
  { id: 'kernradar', name: 'Kernradar', datei: 'Kernradar', ueben: [], text: 'Den unsichtbaren Atomkern finden', modi: [['frei', 'Freie Wahl'], ['sofort', 'Direkt starten', 'start']] },
  { id: 'pse', name: 'Periodensystem', datei: 'Periodensystem', ueben: [], text: 'Als Element-Detektiv die Karte aufdecken', modi: [['frei', 'Freie Wahl'], ['detektiv', 'Element-Detektiv', 'detektiv']] },
  { id: 'schatz', name: 'Schatzkammer', datei: 'Schatzkammer', ueben: [], text: 'Mit gesammelten Edelsteinen üben', modi: [['frei', 'Freie Wahl']] },
  { id: 'rennen', name: 'Ustinov-Rennen 3D', extern: 'https://pug-race.onrender.com/', leitung: 'https://pug-race.onrender.com/host.html', ueben: 'https://pug-race.onrender.com/?solo', text: 'Fertiges Spiel ohne Lerninhalte', modi: [] }
];
export const FORMEN = ['klasse', 'teams', 'einzeln'];
const TEXTE = ['Nutzt die Hilfe!', 'Noch zwei Minuten.', 'Helft euch gegenseitig.', 'Lest die Erklärung in Ruhe.'];
export const FARBEN = ['#D64317', '#84A717', '#4F90B0', '#00809A', '#EA9300', '#AA2A8A'];

const raeume = new Map();   // Code → Raum
const sitzungen = new Map(); // Token je Gerät → { code, art: 'leitung' oder 'tafel' }
const zufall = (n, z = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789') => Array.from({ length: n }, () => z[crypto.randomInt(z.length)]).join('');
const gleich = (a, b) => { const h = s => crypto.createHash('sha256').update(String(s)).digest(); return crypto.timingSafeEqual(h(a), h(b)); };
const sauber = s => String(s ?? '').replace(/[\u0000-\u001f\u007f<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, 20);
const FRIST = +process.env.PUG_FRIST || 600000;


const sende = (ws, d) => ws?.readyState === 1 && ws.send(JSON.stringify(d));
const spiel = id => KATALOG.find(s => s.id === id);
const anLeitung = (r, d) => { for (const ws of r.lehrkraefte) sende(ws, d); for (const ws of r.tafeln) sende(ws, d); };
function stand(r) {
  const leute = [...r.leute.values()].map(p => ({ id: p.id, name: p.name, farbe: p.farbe, da: !!p.ws, steine: p.steine, richtig: p.richtig, fragen: p.fragen }));
  const richtig = leute.reduce((n, p) => n + p.richtig, 0), fragen = leute.reduce((n, p) => n + p.fragen, 0);
  const d = { t: 'raum', code: r.code, nachname: r.nachname, richtig, fragen, leute, spiel: r.spiel, modus: r.modus, form: r.form, ohneZeit: !!r.ohneZeit, stoerfaelle: r.stoerfaelle !== false, leicht: r.leicht, laeuft: r.laeuft, halt: r.halt, ton: r.ton };
  // Ist eine Tafel verbunden, spielt sie die Musik und das Gerät der Lehrkraft schweigt (R-34)
  for (const ws of r.lehrkraefte) sende(ws, { ...d, tafelDa: r.tafeln.size > 0 });
  // Die Tafel sieht die ganze Klasse: keine Antworten einzelner Personen, keine Kennungen
  const offen = { ...d, leute: leute.map(({ name, farbe, da, steine }) => ({ name, farbe, da, steine })) };
  for (const ws of r.tafeln) sende(ws, offen);
  const s = r.spiel && spiel(r.spiel);
  const ueben = s?.datei !== 'Schatzkammer' && s?.ueben && (s.extern ? { extern: s.ueben } : { url: `/spiele/${s.datei}.html`, funktion: s.ueben[0], wert: s.ueben[1], leicht: r.leicht });
  for (const p of r.leute.values()) sende(p.ws, { t: 'lobby', ich: { name: p.name, farbe: p.farbe }, anzahl: leute.length, spiel: s?.name, ueben, ton: r.ton });
}
// Klassenspiele: Der Server führt die Partie. Jedes Regelmodul liefert neu, start, zug, takt, sicht, tafel, dazu, da und weg (KI-039).
import * as Klassenlabor from '../gemeinsam/schalendreher-klasse.mjs';
import * as Modellstudio from '../gemeinsam/modellstudio-regeln.mjs';
const KLASSENSPIELE = { klassenlabor: Klassenlabor, sternenschmiede: Sternenschmiede, modellstudio: Modellstudio };
const R = r => KLASSENSPIELE[r.spiel];
const neuePartie = r => R(r).neu([...r.leute.values()].filter(p => p.ws).map(p => p.id), { modus: r.modus, ohneZeit: r.ohneZeit, stoerfaelle: r.stoerfaelle !== false });
const namen = r => Object.fromEntries([...r.leute.values()].map(p => [p.id, p.name]));
// Jede Person bekommt nur ihre eigene Ansicht, die Lehrkraft die Tafel
function crewStand(r, alle) {
  if (!r.partie) return;
  const n = namen(r), farben = Object.fromEntries([...r.leute.values()].map(p => [p.id, p.farbe]));
  for (const p of r.leute.values()) if (p.ws) sende(p.ws, { t: 'crew', sicht: R(r).sicht(r.partie, p.id, n, farben) });
  // Die Tafel nur bei echten Änderungen neu zeichnen, sonst verschwinden Knöpfe unter dem Finger
  const tafel = R(r).tafel(r.partie, n), kern = JSON.stringify({ ...tafel, rest: Math.floor((tafel.rest || 0) / 30) });
  if (alle || kern !== r.tafelStand) { r.tafelStand = kern; anLeitung(r, { t: 'tafel', stand: tafel }); }
}
function startNachricht(r) {
  const s = spiel(r.spiel), m = s.modi.find(x => x[0] === r.modus);
  if (s.crew) return { t: 'start', halt: r.halt, crew: true, url: `/spiele/${s.datei}.html`, leicht: r.leicht };
  return { t: 'start', halt: r.halt, extern: s.extern, url: s.datei && `/spiele/${s.datei}.html`, funktion: m?.[2], wert: m?.[3], zweiterWert: m?.[4], leicht: r.leicht };
}
// Sitzung vollständig beenden. Verbindungsreferenzen lösen, bevor der Raum verworfen wird.
function trenne(ws, nachricht, abgelaufen) {
  if (!ws) return;
  ws.loese();
  sende(ws, { t: nachricht, abgelaufen });
  if (ws.readyState === 1) ws.close(4000, nachricht);
}
function leerePerson(p) {
  for (const k of Object.keys(p)) delete p[k];
}
function schliesse(r) {
  if (raeume.get(r.code) !== r) return;
  raeume.delete(r.code);
  for (const [k, x] of sitzungen) if (x.code === r.code) sitzungen.delete(k);
  for (const ws of [...r.bindungen]) trenne(ws, r.lehrkraefte.has(ws) || r.tafeln.has(ws) ? 'abgemeldet' : 'ende');
  for (const p of r.leute.values()) leerePerson(p);
  r.leute.clear(); r.lehrkraefte.clear(); r.tafeln.clear(); r.bindungen.clear();
  // Auch Partie, Tafelstand, Namen und Zugangswerte verwerfen.
  for (const k of Object.keys(r)) delete r[k];
}

const gepackt = new Map();
const SPIELSPEICHER = fs.readFileSync(path.join(HIER, 'public/spiel-speicher.js'), 'utf8');
const server = http.createServer(async (req, res) => {
  const kopf = { 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'Cache-Control': 'no-cache' };
  let url;
  try { url = new URL(req.url, 'http://x'); } catch { res.writeHead(400, kopf); return res.end(); }
  if (url.pathname === '/healthz') { res.writeHead(200, kopf); return res.end('ok'); }
  const datei = DATEIEN.get(url.pathname);
  if (!datei) { res.writeHead(404, kopf); return res.end('Nicht gefunden'); }
  fs.readFile(datei, (e, d) => {
    if (e) { res.writeHead(500, kopf); return res.end(); }
    // Die gehosteten Spiele verwenden nur den flüchtigen Speicher ihres Frames.
    // Die unveränderten HTML-Dateien bleiben auch eigenständig spielbar.
    if (url.pathname.startsWith('/spiele/')) {
      const html = d.toString('utf8').replace(/\blocalStorage(?=\.)/g, 'pugSpielspeicher')
        .replace('</head>', () => '<script>' + SPIELSPEICHER + '</script></head>');
      d = Buffer.from(html);
    }
    const art = { ...kopf, 'Content-Type': TYP[path.extname(datei)] };
    if (datei.endsWith('.html')) {
      const spielseite = url.pathname.startsWith('/spiele/');
      art['X-Frame-Options'] = spielseite ? 'SAMEORIGIN' : 'DENY';
      art['Content-Security-Policy'] = "base-uri 'none'; object-src 'none'; form-action 'self'; frame-ancestors " + (spielseite ? "'self'" : "'none'");
    }
    // Die 3D-Bibliothek macht Spiele groß. Gepackt bleibt rund ein Viertel, das zählt bei 30 iPads in einem WLAN.
    if (!/\bgzip\b/.test(req.headers['accept-encoding'] || '') || d.length < 2000) { res.writeHead(200, art); return res.end(d); }
    if (gepackt.get(datei)?.roh.equals(d) !== true) gepackt.set(datei, { roh: d, zip: gzipSync(d) });
    res.writeHead(200, { ...art, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' });
    res.end(gepackt.get(datei).zip);
  });
});

// Nur Seiten dieser Adresse dürfen sich verbinden
const eigene = ({ origin }) => zugelassen(origin, ORIGIN, server.address().port);
const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 2048, verifyClient: eigene });
wss.on('connection', (ws, req) => {
  const basis = ORIGIN || req.headers.origin;
  let raum = null, ich = null, leitung = false, zaehler = 0, sekunde = 0;
  let tafel = false, wartet = false, fehler = 0;
  ws.lebt = true;
  ws.loese = () => {
    if (raum) { raum.bindungen.delete(ws); raum.lehrkraefte.delete(ws); raum.tafeln.delete(ws); }
    if (ich?.ws === ws) ich.ws = null;
    ws.sitzung = null; raum = ich = null; leitung = tafel = false;
  };
  // Wer sich nach zehn Minuten nirgends angemeldet hat, hält keine Verbindung offen
  setTimeout(() => { if (!raum) ws.close(); }, FRIST).unref();
  function falsch(text, art = 'anmelden') {
    grenzen.get(art)?.zaehle();
    wartet = true;
    setTimeout(() => { wartet = false; sende(ws, { t: 'fehler', text }); if (++fehler >= 5) ws.close(); }, 1000).unref();
  }
  function einlassen(r, art, token) {
    if (!token) sitzungen.set(token = crypto.randomBytes(24).toString('hex'), { code: r.code, art, bis: Date.now() + DAUER });
    ws.sitzung = sitzungen.get(token);
    raum = r; leitung = art === 'leitung'; tafel = !leitung; r.bindungen.add(ws);
    (leitung ? r.lehrkraefte : r.tafeln).add(ws); if (leitung) r.seit = Date.now();
    sende(ws, { t: 'angemeldet', token, katalog: KATALOG, texte: leitung ? TEXTE : [], pin: leitung ? r.pin : undefined });
    stand(r); crewStand(r, true);
    // Nur an die angemeldete Ansicht. Ein Raumschluss während der Berechnung bricht die Ausgabe ab.
    const link = basis + '/?r=' + r.code;
    QRCode.toDataURL(link, { margin: 2, width: 400 }).then(src => {
      if (raum === r) sende(ws, { t: 'qr', src, link });
    }).catch(() => { if (raum === r) sende(ws, { t: 'fehler', text: 'Bitte verwende den Beitrittslink.' }); });
  }
  // Ohne diese Zeile beendet eine einzige zu große Nachricht den ganzen Server
  ws.on('error', () => ws.terminate());
  ws.on('pong', () => (ws.lebt = true));
  ws.on('message', roh => {
    const jetzt = Math.floor(Date.now() / 1000);
    if (jetzt !== sekunde) { sekunde = jetzt; zaehler = 0; }
    if (++zaehler > 20) return;
    let m; try { m = JSON.parse(roh); } catch { return; }
    // Alle Felder sind Text, Zahl oder Wahrheitswert. Verschachteltes wird verworfen.
    if (!m || typeof m !== 'object' || Object.values(m).some(x => x && typeof x === 'object')) return;

    if (ws.sitzung && ws.sitzung.bis <= Date.now()) return ablauf();
    if (wartet) return;
    if (!raum && grenzen.get(m.t)?.voll()) {
      // R-15 / KI-107: Auch bei anhaltenden Fehlern gültige Zugänge annehmen.
      // Genau ein wartender Versuch pro Verbindung. Kein erneutes Einreihen.
      wartet = true;
      setTimeout(() => {
        wartet = false;
        if (ws.readyState === 1 && !raum) bearbeite(m);
      }, 1000).unref();
      return;
    }
    bearbeite(m);
  });
  function bearbeite(m) {
    if (m.t === 'anmelden') {
      if (wartet || raum) return;
      const nachname = sauber(m.nachname);
      if (!nachname || !gleich(m.passwort, PASSWORT)) return falsch('Nachname oder Passwort stimmt nicht.');
      const offene = [...raeume.values()].filter(x => x.nachname.toLowerCase() === nachname.toLowerCase());
      let r = null;
      if (m.pin) {
        // Zurück in den eigenen Raum nur mit Raum-PIN. Nach fünf falschen PINs ist nur dieser Weg für fünf Minuten zu, laufende Geräte merken nichts.
        r = offene.find(x => Date.now() >= x.pinZu && gleich(m.pin, x.pin));
        if (!r) { for (const x of offene) if (++x.pinFehler >= 5) { x.pinFehler = 0; x.pinZu = Date.now() + 5 * 60000; } return falsch('Die Raum-PIN stimmt nicht oder ist gerade gesperrt. Du kannst einen neuen Raum öffnen.'); }
        r.pinFehler = 0;
      } else if (offene.length && m.neu !== true) return sende(ws, { t: 'offen' });
      if (!r) {
        if (raeume.size >= 30) return sende(ws, { t: 'fehler', text: 'Zu viele offene Räume.' });
        let code; do code = zufall(5); while (raeume.has(code));
        r = { code, nachname, pin: zufall(6, '0123456789'), pinFehler: 0, pinZu: 0, tafelCode: null, leute: new Map(), lehrkraefte: new Set(), tafeln: new Set(), bindungen: new Set(), spiel: null, modus: 'frei', form: 'klasse', ton: 1, halt: false, leicht: false, laeuft: false, seit: Date.now() };
        raeume.set(code, r);
      }
      return einlassen(r, 'leitung');
    }
    // Tafel: Code vom Gerät der Lehrkraft, einmal gültig, 15 Minuten lang. Danach nur ansehen.
    if (m.t === 'tafel') {
      if (wartet || raum) return;
      const code = String(m.code ?? '').toUpperCase().replace(/[^A-Z0-9]/g, ''), r = code && [...raeume.values()].find(x => x.tafelCode && x.tafelBis > Date.now() && gleich(code, x.tafelCode));
      if (!r) return falsch('Dieser Tafel-Code gilt nicht (mehr). Hole auf dem iPad einen neuen.', 'tafel');
      r.tafelCode = null;
      return einlassen(r, 'tafel');
    }
    if (m.t === 'weiter') {
      if (raum || wartet) return;
      const x = sitzungen.get(m.token), r = raeume.get(x?.code);
      return r && x.bis > Date.now() ? einlassen(r, x.art, m.token) : sende(ws, { t: 'abgemeldet', abgelaufen: true });
    }

    if (m.t === 'beitreten') {
      const r = raeume.get(String(m.raum).toUpperCase()), name = sauber(m.name);
      if (leitung || tafel || wartet) return;
      if (raum && raum !== r) return;
      if (!r) {
        if (m.wieder === true) { grenzen.get('beitreten').zaehle(); return trenne(ws, 'ende'); }
        return falsch('Diesen Raum gibt es nicht. Scanne den QR-Code noch einmal.', 'beitreten');
      }
      if (!name) return sende(ws, { t: 'fehler', text: 'Bitte gib einen Namen ein.' });
      let p = [...r.leute.values()].find(x => x.kennung === m.kennung);
      if (raum && ich !== p) return;
      // Eine automatische Wiederverbindung darf keinen gelöschten Platz neu anlegen.
      if (!p && m.wieder === true) { grenzen.get('beitreten').zaehle(); return trenne(ws, 'entfernt'); }
      if (!p) {
        if (r.leute.size >= 40) return sende(ws, { t: 'fehler', text: 'Der Raum ist voll.' });
        p = { id: zufall(6), kennung: String(m.kennung).slice(0, 40), steine: 0, richtig: 0, fragen: 0 };
        r.leute.set(p.id, p);
      }
      const doppelt = n => [...r.leute.values()].some(x => x !== p && x.name?.toLowerCase() === n.toLowerCase());
      let frei = name; for (let i = 2; doppelt(frei); i++) frei = `${name} ${i}`;
      if (p.ws && p.ws !== ws) trenne(p.ws, 'ersetzt');
      Object.assign(p, { name: frei, farbe: FARBEN.includes(m.farbe) ? m.farbe : FARBEN[0], ws });
      raum = r; ich = p; r.bindungen.add(ws);
      sende(ws, { t: 'drin' });
      stand(r);
      if (r.partie) R(r).dazu(r.partie, p.id);
      if (r.laeuft) sende(ws, startNachricht(r));
      crewStand(r);
      return;
    }

    if (ich && raum?.partie && ich.ws === ws && m.t === 'zug') {
      // Während „Alle zur Tafel“ ändert sich nichts
      if (!raum.halt && R(raum).zug(raum.partie, ich.id, m)) crewStand(raum);
      return;
    }
    if (ich && raum?.laeuft && !raum.halt && ich.ws === ws) {
      // Meldungen aus dem laufenden Spiel; der Höchststand bleibt, auch wenn jemand neu beginnt
      if (m.t === 'stand') { const n = Math.min(8, Math.max(0, Math.floor(+m.steine) || 0)); if (n > ich.steine) { ich.steine = n; stand(raum); } return; }
      if (m.t === 'antwort') { ich.fragen++; if (m.ok === true) ich.richtig++; return stand(raum); }
    }
    if (!leitung || !raum?.lehrkraefte.has(ws) || !raeume.has(raum.code)) return;
    const r = raum;
    if (m.t === 'tafelcode') { r.tafelCode = zufall(6); r.tafelBis = Date.now() + 15 * 60000; return sende(ws, { t: 'tafelcode', code: r.tafelCode }); }
    if (m.t === 'wahl' && !r.laeuft) {
      const s = spiel(m.spiel);
      r.spiel = s ? s.id : null;
      r.modus = s?.modi.some(x => x[0] === m.modus) ? m.modus : s?.modi[0]?.[0] || 'frei';
      r.leicht = !!m.leicht;
      r.form = FORMEN.includes(m.form) ? m.form : 'klasse';
      r.ohneZeit = !!m.ohneZeit;
      if (typeof m.stoerfaelle === 'boolean') r.stoerfaelle = m.stoerfaelle;
    } else if (m.t === 'ton') {
      // Ton auf den iPads: 0 aus, 1 Geräusche, 2 auch Musik. Gilt sofort, auch im laufenden Spiel.
      if (![0, 1, 2].includes(m.stufe)) return;
      r.ton = m.stufe;
    } else if (m.t === 'start' && r.spiel) {
      r.laeuft = true; r.halt = false;
      for (const p of r.leute.values()) p.steine = p.richtig = p.fragen = 0;
      r.partie = spiel(r.spiel).crew ? neuePartie(r) : null;
      for (const p of r.leute.values()) sende(p.ws, startNachricht(r));
      crewStand(r, true);
    } else if (m.t === 'runde' && r.partie && !r.halt) {
      // Manche Spiele legen je Runde eine neue Partie an
      if (!R(r).start(r.partie) && R(r).tafel(r.partie).phase === 'ende') { r.partie = neuePartie(r); R(r).start(r.partie); }
      return crewStand(r);
    } else if (m.t === 'geschenk' && r.partie && !r.halt) {
      // Spielpassender Effekt, sofern das Regelmodul einen kennt
      if (R(r).geschenk?.(r.partie)) { crewStand(r, true); const d = { t: 'effekt', art: 'text', text: 'Neue Beobachtung! Jedes Team bekommt einen Tipp.' }; for (const p of r.leute.values()) sende(p.ws, d); anLeitung(r, d); }
      return;
    } else if (m.t === 'zurueck') {
      r.partie = null;
      r.laeuft = false; r.halt = false;
      for (const p of r.leute.values()) sende(p.ws, { t: 'zurueck' });
    } else if (m.t === 'effekt' && ['halt', 'weiter', 'jubel', 'text'].includes(m.art)) {
      if (m.art === 'text' && (!Number.isInteger(m.nr) || m.nr < 0 || m.nr >= TEXTE.length)) return;
      if (m.art === 'halt') r.halt = true;
      if (m.art === 'weiter') r.halt = false;
      const d = { t: 'effekt', art: m.art, text: m.art === 'text' ? TEXTE[m.nr] : undefined };
      for (const p of r.leute.values()) sende(p.ws, d);
      anLeitung(r, d);
    } else if (m.t === 'entfernen') {
      const p = r.leute.get(m.id);
      if (p) {
        const id = p.id;
        trenne(p.ws, 'entfernt');
        r.leute.delete(id);
        if (r.partie) { R(r).weg(r.partie, id); r.tafelStand = null; crewStand(r); }
        leerePerson(p);
      }
    } else if (m.t === 'schliessen') {
      schliesse(r);
      return;
    }
    stand(r);
  }
  ws.on('close', () => {
    const r = raum, person = ich, warLeitung = leitung, warTafel = tafel, warPerson = person?.ws === ws;
    ws.loese();
    if (!r || raeume.get(r.code) !== r) return;
    if (warLeitung) r.seit = Date.now();
    else if (warTafel) stand(r);
    else if (warPerson) { if (r.partie) { R(r).da(r.partie, person.id, false); crewStand(r); } stand(r); }
  });
});

// Spielzeit der Gruppenspiele; alle zehn Sekunden gleichen die Geräte ihre Uhr ab
let vorher = performance.now(), schlag = 0;
setInterval(() => {
  const jetzt = performance.now(), ms = jetzt - vorher; vorher = jetzt; schlag++;
  for (const r of raeume.values()) if (r.partie && !r.halt && (R(r).takt(r.partie, ms) || schlag % 40 === 0)) crewStand(r);
}, 250).unref();

function ablauf(jetzt = Date.now()) {
  for (const [k, x] of sitzungen) if (jetzt >= x.bis) sitzungen.delete(k);
  for (const ws of wss.clients) {
    if (!ws.sitzung) continue;
    const { bis, art, code } = ws.sitzung;
    const r = raeume.get(code);
    if (jetzt >= bis) {
      trenne(ws, 'abgemeldet', true);
      if (r && art === 'leitung') r.seit = jetzt;
      if (r && art === 'tafel') stand(r);
    } else if (bis - jetzt <= 300000 && !ws.gewarnt) {
      ws.gewarnt = true;
      sende(ws, { t: 'frist' });
    }
  }
}
function verlasseneRaeumeLoeschen(jetzt = Date.now()) {
  for (const r of raeume.values()) if (!r.lehrkraefte.size && jetzt - r.seit > 2 * 3600e3) schliesse(r);
}
setInterval(() => {
  for (const ws of wss.clients) { if (!ws.lebt) ws.terminate(); else { ws.lebt = false; ws.ping(); } }
  ablauf();
  verlasseneRaeumeLoeschen();
}, 15000).unref();

// Nur Modulzugriff für lokale Tests, keine zusätzliche HTTP-Schnittstelle.
export { server, wss, raeume, sitzungen, grenzen, ablauf, verlasseneRaeumeLoeschen };

server.listen(Number(PORT), ORIGIN ? '0.0.0.0' : '127.0.0.1', () =>
  console.log('PUG arcade: ' + (ORIGIN || 'http://localhost:' + server.address().port) + '/lehrkraft'));
