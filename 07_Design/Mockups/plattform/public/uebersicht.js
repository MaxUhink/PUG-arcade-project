'use strict';
const $ = i => document.getElementById(i), solo = location.pathname === '/solo', V = 'pug-solo.';
const SPIELE = [
  ['Elementrennen', 'Elementrennen', 'Protonen, Neutronen, Elektronen im Rennen'],
  ['Schalendreher', 'Schalendreher', 'Elektronen auf Schalen und Periodensystem'],
  ['Kernradar', 'Kernradar', 'Den unsichtbaren Atomkern finden'],
  ['Atomwerft', 'Atomwerft', 'Teilchen, Schalen und Elementfamilien'],
  ['Periodensystem', 'Periodensystem', 'Als Element-Detektiv die Karte aufdecken'],
  ['Labor-Expedition', 'Labor-Expedition', 'Virtueller Versuch mit eigenem Protokoll'],
  ['Sternenschmiede', 'Sternenschmiede', 'Atome bauen, hier als Übung für eine Person'],
  ['Modellstudio', 'Modellstudio', 'Atommodelle prüfen, hier als Übung'],
  ['Schatzkammer', 'Schatzkammer', 'Mit gesammelten Edelsteinen üben']
];
const lies = k => { try { return localStorage.getItem(V + k); } catch { return null; } };
const schluessel = () => { try { return Object.keys(localStorage).filter(k => k.startsWith(V) && k !== V + 'an'); } catch { return []; } };
const an = () => solo && lies('an') === '1';
$('titel').textContent = solo ? 'Alleine spielen' : 'Alle Spiele ausprobieren';
$('satz').textContent = solo ? 'Spiele ohne Lehrkraft und ohne Raumcode.' : 'Für Kolleginnen, Kollegen und Neugierige. Ohne Anmeldung, nichts wird gespeichert.';
function karten() {
  $('spiele').replaceChildren(...SPIELE.map(([datei, name, text]) => {
    const a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('small');
    a.href = `/spiele/${datei}.html${an() ? '?solo=1' : ''}`; b.textContent = name;
    s.textContent = text + (an() && datei === 'Labor-Expedition' ? ' · merkt sich nichts' : ''); a.append(b, s); return a;
  }));
}
function fortschritt() {
  if (!solo) return;
  const zeilen = [], ziele = (lies('elementrennen.ziele') || '').split(',').filter(Boolean).length;
  if (ziele) zeilen.push(`Elementrennen: ${ziele} Lernziele geschafft`);
  if (lies('pug-arcade.schatz')) zeilen.push(`Dein Schatzcode: ${lies('pug-arcade.schatz')}`);
  if (!zeilen.length && schluessel().length) zeilen.push('Ein Spielstand ist gespeichert.');
  if (!zeilen.length && an()) zeilen.push('Noch nichts gespeichert.');
  $('fortschritt').replaceChildren(...zeilen.map(t => Object.assign(document.createElement('li'), { textContent: t })));
  $('loeschen').hidden = !schluessel().length; $('loeschen').textContent = 'Fortschritt löschen';
}
for (const [href, text] of [[solo ? '/demo' : '/solo', solo ? 'Alle Spiele ausprobieren' : 'Alleine spielen mit Fortschritt'], ['/', 'Einer Lobby beitreten'], ['/lehrkraft', 'Anmeldung für Lehrkräfte']])
  $('weiter').append(Object.assign(document.createElement('a'), { href, textContent: text }));
if (solo) {
  $('stand').hidden = false; $('merken').checked = an();
  $('merken').onchange = () => { try { localStorage.setItem(V + 'an', $('merken').checked ? '1' : '0'); } catch { $('merken').checked = false; } karten(); fortschritt(); };
  // Zweimal tippen statt Dialogfenster
  $('loeschen').onclick = () => { if ($('loeschen').textContent !== 'Wirklich löschen?') { $('loeschen').textContent = 'Wirklich löschen?'; return; } for (const k of schluessel()) localStorage.removeItem(k); fortschritt(); };
}
karten(); fortschritt();
addEventListener('pageshow', () => { karten(); fortschritt(); });
