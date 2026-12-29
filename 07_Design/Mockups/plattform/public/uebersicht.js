'use strict';
const $ = i => document.getElementById(i), solo = location.pathname === '/solo', V = 'pug-solo.';
const SPIELE = [
  ['Elementrennen', 'Elementrennen', 'Protonen, Neutronen, Elektronen im Rennen'],
  ['Schalendreher', 'Schalendreher', 'Elektronen auf Schalen und Periodensystem'],
  ['Kernradar', 'Kernradar', 'Den unsichtbaren Atomkern finden'],
  ['Atomwerft', 'Atomwerft', 'Fehlende Teilchenzahlen erschließen'],
  ['Periodensystem', 'Periodensystem', 'Als Element-Detektiv die Karte aufdecken'],
  ['Labor-Expedition', 'Labor-Expedition', 'Die gestörte Blindprobe: Reichen die Belege?'],
  ['Sternenschmiede', 'Sternenschmiede', 'Atome bauen, hier als Übung für eine Person'],
  ['Modellstudio', 'Modellstudio', 'Atommodelle prüfen, hier als Übung'],
  ['Schatzkammer', 'Schatzkammer', 'Mit gesammelten Edelsteinen üben']
];
const lies = k => { try { return localStorage.getItem(V + k); } catch { return null; } };
const schluesselDirekt = () => Object.keys(localStorage).filter(k => k.startsWith(V) && k !== V + 'an');
const schluessel = () => { try { return schluesselDirekt(); } catch { return []; } };
const an = () => solo && (lies('an') === '1' || /^ja:[a-z0-9-]+$/.test(lies('an') || ''));
const neueErlaubnis = () => 'ja:' + Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(36)).join('-');
const meldung = text => { $('speicherhinweis').textContent = text; };
let loeschBestaetigung = false;
$('titel').textContent = solo ? 'Alleine spielen' : 'Alle Spiele ausprobieren';
$('satz').textContent = solo ? 'Spiele ohne Lehrkraft und ohne Raumcode.' : 'Für Kolleginnen, Kollegen und Neugierige. Ohne Anmeldung. Spielstände verschwinden beim Verlassen der Seite.';
function karten() {
  const karte = ([datei, name, text]) => {
    const a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('small');
    a.href = `/spiele/${datei}.html${an() ? '?solo=1' : ''}`; b.textContent = name;
    s.textContent = text + (an() && datei === 'Labor-Expedition' ? ' · Protokoll separat als Datei sichern' : ''); a.append(b, s);
    const info = SPIELINFO[datei];
    if (info) a.append(Object.assign(document.createElement('small'), { className: 'spielinfo', textContent: `Ziel: ${info.ziel}` }), Object.assign(document.createElement('small'), { className: 'spielinfo', textContent: info.solo }));
    return a;
  };
  $('spiele').replaceChildren(...lernwegOrdnen(SPIELE, s => s[0]).map(st => {
    const teil = document.createElement('section'), h = document.createElement('h2'), p = document.createElement('p'), reihe = document.createElement('div');
    h.textContent = st.titel; p.textContent = st.frage; reihe.className = 'spiele'; reihe.append(...st.spiele.map(karte)); teil.append(h, p, reihe); return teil;
  }));
}
function fortschritt() {
  if (!solo) return;
  const zeilen = [], ziele = (lies('elementrennen.ziele') || '').split(',').filter(Boolean).length;
  if (ziele) zeilen.push(`Elementrennen: ${ziele} Lernziele geschafft`);
  if (lies('pug-arcade.schatz')) zeilen.push(`Dein Schatzcode: ${lies('pug-arcade.schatz')}`);
  if (!zeilen.length && schluessel().length) zeilen.push('Ein Spielstand ist gespeichert.');
  if (!zeilen.length && an()) zeilen.push('Noch nichts gespeichert.');
  if (schluessel().length && !an()) zeilen.push('Vorher gespeicherter Stand bleibt erhalten, bis du ihn löschst.');
  $('fortschritt').replaceChildren(...zeilen.map(t => Object.assign(document.createElement('li'), { textContent: t })));
  $('loeschen').hidden = !schluessel().length; $('loeschen').textContent = 'Fortschritt löschen';
  loeschBestaetigung = false;
}
for (const [href, text] of [[solo ? '/demo' : '/solo', solo ? 'Alle Spiele ausprobieren' : 'Alleine spielen mit Fortschritt'], ['/', 'Einer Lobby beitreten'], ['/lehrkraft', 'Anmeldung für Lehrkräfte']])
  $('weiter').append(Object.assign(document.createElement('a'), { href, textContent: text }));
if (solo) {
  $('stand').hidden = false; $('merken').checked = an();
  $('merken').onchange = () => {
    try {
      localStorage.setItem(V + 'an', $('merken').checked ? neueErlaubnis() : '0');
      meldung(an() ? 'Speichern ist aktiv. Öffne das Spiel über diese Übersicht.' : 'Speichern ist aus. Du kannst alte Stände getrennt löschen.');
    } catch { meldung('Der Browser hat die Änderung des Speichers blockiert.'); }
    $('merken').checked = an(); karten(); fortschritt();
  };
  // Zweimal tippen. Vor dem Löschen die bisherige Speichererlaubnis ersetzen.
  $('loeschen').onclick = () => {
    if (!loeschBestaetigung) { loeschBestaetigung = true; $('loeschen').textContent = 'Wirklich löschen?'; return; }
    try {
      localStorage.setItem(V + 'an', an() ? neueErlaubnis() : '0');
      for (const k of schluesselDirekt()) localStorage.removeItem(k);
      if (schluesselDirekt().length) throw Error('Reste im Speicher');
      meldung('Lokaler Solostand gelöscht. Bereits offene Spiele zum erneuten Speichern neu öffnen.');
    } catch { meldung('Löschen nicht vollständig möglich. Prüfe den Browserspeicher.'); }
    $('merken').checked = an(); karten(); fortschritt();
  };
}
karten(); fortschritt();
function aktualisieren() { if (solo) $('merken').checked = an(); karten(); fortschritt(); }
addEventListener('pageshow', aktualisieren);
addEventListener('storage', e => { if (e.key === null || e.key.startsWith(V)) aktualisieren(); });
