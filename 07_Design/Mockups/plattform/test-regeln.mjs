// Regeltest der Sternenschmiede ohne Browser: node test-regeln.mjs
import assert from 'node:assert/strict';
import * as R from '../gemeinsam/sternenschmiede-regeln.mjs';

// Gruppengrößen
for (let n = 1; n <= 40; n++) { const g = R.sgGroessen(n); assert.equal(g.reduce((a, b) => a + b, 0), n); if (n > 5) assert(g.every(x => x >= 3 && x <= 5), `${n}: ${g}`); }
assert.deepEqual(R.sgGroessen(30).sort(), [3, 3, 4, 4, 4, 4, 4, 4]);

const alle = Array.from({ length: 18 }, (_, i) => i + 1);
const nr = t => +t.match(/\d+/)[0], roem = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'], SY = ' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ');
// Welche Paare aus Element und Neutronenzahl erlauben diese Karten?
const passt = (t, z, n) => /^Massenzahl/.test(t) ? z + n === nr(t) : /^Protonenzahl/.test(t) ? z === nr(t) : /^Neutronenzahl/.test(t) ? n === nr(t) : /^Symbol/.test(t) ? SY[z] === t.slice(7) :
  /Periode/.test(t) ? R.sgOrt(z)[0] === nr(t) : /^Hauptgruppe/.test(t) ? roem[R.sgOrt(z)[1]] === t.slice(12) : /^Gleiche/.test(t) ? z > 1 && R.sgOrt(z)[1] === R.sgOrt(SY.indexOf(t.match(/\((\w+)\)/)[1]))[1] :
  /^So viele/.test(t) ? R.sgOrt(z)[0] === R.sgOrt(SY.indexOf(t.match(/\((\w+)\)/)[1]))[0] : R.sgSchalen(z).at(-1) === nr(t);
const moeglich = karten => alle.flatMap(z => Array.from({ length: 31 }, (_, n) => [z, n])).filter(([z, n]) => karten.every(t => passt(t, z, n)));
for (const stufe of [1, 2, 3, 4]) for (const z of alle) if (R.sgErlaubt(stufe, z)) for (let w = 0; w < 20; w++) {
  const k = R.sgKarten(stufe, z, Math.random).map(x => x.text), m = moeglich(k);
  assert.deepEqual(m, [[z, R.SG_MASSE[z] - z]], `Stufe ${stufe}, ${SY[z]}: ${k} → ${m}`);
}

// Eine Crew spielt mit dem, was sie auf den Karten hat
function spiele(g, c, ids) {
  const lies = () => ids.flatMap(id => R.sgSicht(g, id).karten), offen = () => lies().filter(k => !k.zu).map(k => k.text);
  assert.equal(lies().length, 3); assert(!JSON.stringify(lies().filter(k => k.zu)).match(/\d/), 'Verdeckte Karte verrät die Zahl');
  const zs = [...new Set(moeglich(offen()).map(x => x[0]))]; assert.equal(zs.length, 1); const z = zs[0], wer = p => ids.find(id => R.sgSicht(g, id).pulte.includes(p));
  const stelle = (art, soll) => { const id = wer(art); for (let i = 0; i < soll; i++) assert(R.sgZug(g, id, { art, d: 1 })); };
  stelle('kern', z);
  R.sgSchalen(z).forEach((e, i) => { if (i) assert(R.sgZug(g, wer('schale'), { art: 'schale', neu: true })); stelle('schale', e); });
  R.sgZug(g, wer('lotse'), { art: 'lotse', z });
  // Erst jetzt ist die Massenzahl zu sehen
  assert.equal(offen().length, 3); stelle('masse', moeglich(offen())[0][1]);
  for (const id of ids) R.sgZug(g, id, { art: 'halten', an: true });
}
for (let n = 1; n <= 5; n++) for (const modus of ['zahlen', 'platz', 'familie', 'rueck', 'steigend']) for (let w = 0; w < 30; w++) {
  const ids = Array.from({ length: n }, (_, i) => 'p' + i), g = R.sgNeu(ids, { modus }); R.sgStart(g);
  const gesehen = new Set();
  for (let atom = 0; atom < R.SG_ZIEL; atom++) {
    const s = ids.map(id => R.sgSicht(g, id));
    assert.deepEqual(s.flatMap(x => x.pulte).sort(), [...R.SG_PULTE].sort());
    s[0].pulte.forEach(p => gesehen.add(p));
    // Ab drei Personen kennt am Anfang niemand das Element, wenn er nur die eigenen offenen Karten und die 18 wirklichen Atome des Spiels kennt.
    // Ausnahmen: Stufe 1 (Einführung mit Protonenzahl oder Symbol) und Stufe 4, wo Massen- oder Neutronenzahl eindeutig sein kann.
    if (n > 2 && [2, 3].includes(s[0].stufe)) for (const x of s) { const k = x.karten.filter(k => !k.zu).map(k => k.text); assert(alle.filter(z => k.every(t => passt(t, z, R.SG_MASSE[z] - z))).length > 1, `${n} Personen, ${modus}: ${k}`); }
    if (n >= 4) assert(s.every(x => x.karten.length + x.pulte.length > 0), 'Jemand hat nichts zu tun');
    assert(!JSON.stringify(s.map(({ meldung, station, ...x }) => x)).includes('"z"'), 'Lösung in der Ansicht');
    spiele(g, g.crews[0], ids); assert.equal(R.sgSicht(g, ids[0]).meldung.art, 'fertig'); assert.equal(R.sgFertig(g), false);
    R.sgTakt(g, 6000);
  }
  assert.equal(g.ergebnis, 'geschafft'); assert.equal(g.gebaut, R.sgZiel(g));
  R.sgStart(g); assert.equal(g.runde, 2); assert.equal(g.phase, 'spiel');
}

// Rückmeldungen
{ const g = R.sgNeu(['a'], { modus: 'zahlen' }); R.sgStart(g); const c = g.crews[0]; c.auftrag.z = 11;
  const probe = (atom, art) => { c.atom = atom; c.sperre = 0; R.sgZug(g, 'a', { art: 'halten', an: true }); assert.equal(c.meldung.art, art); };
  probe({ p: 0, n: 0, ringe: [0], platz: 0 }, 'unfertig');
  probe({ p: 11, n: 12, ringe: [0], platz: 11 }, 'leer'); probe({ p: 20, n: 20, ringe: [2, 8, 8, 2], platz: 11 }, 'modell'); c.energie = 3; c.hilfe = false; c.versuche = 0;
  probe({ p: 11, n: 12, ringe: [2, 7, 2], platz: 11 }, 'schale'); probe({ p: 11, n: 12, ringe: [8, 3], platz: 11 }, 'schale');
  probe({ p: 11, n: 12, ringe: [2, 8], platz: 11 }, 'plus'); assert(c.hilfe, 'Nach drei Fehlern kommt Hilfe'); probe({ p: 11, n: 12, ringe: [2, 8, 2], platz: 11 }, 'minus');
  probe({ p: 12, n: 12, ringe: [2, 8, 2], platz: 11 }, 'auftrag'); probe({ p: 11, n: 11, ringe: [2, 8, 1], platz: 11 }, 'masse');
  probe({ p: 11, n: 12, ringe: [2, 8, 1], platz: 3 }, 'platz'); probe({ p: 11, n: 12, ringe: [2, 8, 1], platz: 11 }, 'fertig'); assert.equal(c.sauber, 0);
  R.sgTakt(g, 6000); c.auftrag.z = 2; probe({ p: 2, n: 2, ringe: [2], platz: 4 }, 'helium'); }

// Eine Partie bleibt unter 15 Minuten und höchstens drei Runden, auch ohne Zeitdruck
for (const ohneZeit of [true, false]) { const g = R.sgNeu(['a', 'b', 'c', 'd'], { ohneZeit }); let zeit = 0, runden = 0; do { R.sgStart(g); runden++; g.rest += 8 * 15000; while (g.phase === 'spiel') { R.sgTakt(g, 250); zeit += 250; } } while (!R.sgTafel(g).fertig);
  assert(zeit <= 900000, `${zeit}`); assert(runden <= 3); R.sgStart(g); assert.equal(g.runde, 1); }

// Ausfall und Rückkehr mitten im Atom
{ const ids = ['a', 'b', 'c', 'd'], g = R.sgNeu(ids, { modus: 'platz' }); R.sgStart(g); const wer = p => ids.find(id => R.sgSicht(g, id).pulte.includes(p)), k = wer('kern');
  R.sgZug(g, k, { art: 'kern', d: 5 }); R.sgDa(g, k, false); R.sgTakt(g, 5000); assert.equal(wer('kern'), k); R.sgTakt(g, 5000); assert.notEqual(wer('kern'), k);
  const rest = ids.filter(x => x !== k); assert.equal(rest.flatMap(id => R.sgSicht(g, id).karten).length, 3); assert.equal(R.sgSicht(g, rest[0]).atom.p, 5);
  R.sgDazu(g, k); assert.equal(wer('kern'), k); R.sgDazu(g, 'neu'); assert.equal(g.crews.length, 1); assert.deepEqual(R.sgSicht(g, 'neu').pulte, []);
  R.sgWeg(g, 'neu'); assert.equal(g.personen.size, 4); }

// Blindes Probieren: vier Personen tippen zufällig, 10 Schritte pro Sekunde, 200 Runden
let treffer = 0; const RUNDEN = 200;
for (let w = 0; w < RUNDEN; w++) { const ids = ['a', 'b', 'c', 'd'], g = R.sgNeu(ids, { modus: 'platz' }); R.sgStart(g);
  for (let t = 0; t < R.SG_RUNDE * 10 && g.phase === 'spiel'; t++) { const id = ids[t % 4], s = R.sgSicht(g, id), p = s.pulte[0];
    if (t % 80 > 75) ids.forEach(x => R.sgZug(g, x, { art: 'halten', an: true })); else R.sgZug(g, id, p === 'lotse' ? { art: p, z: 1 + Math.floor(Math.random() * 18) } : p === 'schale' && Math.random() < .2 ? { art: p, neu: true } : { art: p, d: [1, 5, -1][Math.floor(Math.random() * 3)] });
    R.sgTakt(g, 100); }
  treffer += g.gebaut; }
assert(treffer / RUNDEN < .3, 'Blindes Tippen lohnt sich');
console.log(`Regeltest bestanden. Blindes Tippen: ${treffer} Atome in ${RUNDEN} Runden.`);
