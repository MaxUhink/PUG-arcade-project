// REGELN-ANFANG
// Spielregeln der Sternenschmiede. Laufen auf dem Server und, für Übung und Demo, unverändert im Browser.
// Änderungen nur in 07_Design/Mockups/gemeinsam/, dann aktualisiere_spiele.py ausführen.
const SG_SY = ' H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar'.split(' ');
const SG_NAME = ' Wasserstoff Helium Lithium Beryllium Bor Kohlenstoff Stickstoff Sauerstoff Fluor Neon Natrium Magnesium Aluminium Silicium Phosphor Schwefel Chlor Argon'.split(' ');
// Massenzahl des häufigsten Atoms je Element
const SG_MASSE = [0, 1, 4, 7, 9, 11, 12, 14, 16, 19, 20, 23, 24, 27, 28, 31, 32, 35, 40];
const SG_ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
const SG_PULTE = ['kern', 'masse', 'schale', 'lotse'];
const SG_CREWS = [['Sirius', '#2D6F9D'], ['Wega', '#D64317'], ['Rigel', '#84A717'], ['Polaris', '#EA9300'], ['Atair', '#AA2A8A'], ['Deneb', '#00809A'], ['Spica', '#AD3818'], ['Kapella', '#F2B409'], ['Mira', '#4F90B0'], ['Kastor', '#475569']];
const SG_RUNDE = 270, SG_RUNDE1 = 360, SG_ZIEL = 3, SG_ENERGIE = 3, SG_AUSFALL = 10000;
// Eine Partie endet nach drei Runden oder 15 Minuten Spielzeit, damit sie mit Einführung unter 20 Minuten bleibt
const SG_RUNDEN = 3, SG_PARTIE = 15 * 60000, SG_BONUS = 15000;
// „Abkühlen“: nach jedem zweiten Atom einer Crew eine Quizfrage je Person, der Sonnensturm wartet so lange
const SG_QUIZ = 90000;

const sgSchalen = z => [Math.min(z, 2), Math.min(8, z - 2), z - 10].filter(x => x > 0);
const sgOrt = z => { const s = sgSchalen(z); return [s.length, z === 2 ? 8 : s.at(-1)]; };
// Wasserstoff ist kein Alkalimetall und hat deshalb hier keine Familie
const sgFamilie = z => z === 1 ? [] : Array.from({ length: 18 }, (_, i) => i + 1).filter(x => x > 1 && sgOrt(x)[1] === sgOrt(z)[1]);
const SG_FAMILIEN = [3, 4, 5, 6, 7, 8, 9, 2].map(sgFamilie);

// Gruppengrößen: Rest 1 ergibt eine 5er-Crew, Rest 2 zwei 3er-Crews, Rest 3 eine 3er-Crew
function sgGroessen(n) {
  if (n <= 5) return n ? [n] : [];
  if (n === 6) return [3, 3];
  const g = Array(Math.floor(n / 4)).fill(4), rest = n % 4;
  if (rest === 1) g[0] = 5;
  if (rest === 2) { g[0] = 3; g.push(3); }
  if (rest === 3) g.push(3);
  return g;
}

// Stufe 4 nennt nur den Unterschied. So kann kein Pult seine Zahl abschreiben, alle brauchen beide Karten.
const sgUnterschied = d => d ? `${Math.abs(d)} ${Math.abs(d) === 1 ? 'Neutron' : 'Neutronen'} ${d > 0 ? 'mehr' : 'weniger'} als Protonen` : 'Gleich viele Neutronen und Protonen';
// Aufgabe für das Neutronen-Pult, solange die Massenzahl verdeckt ist: Warum steht das gebaute Atom dort?
const SG_FIGUREN = ['Astro', 'Robo', 'Katze', 'Alien'];
function sgPruefung(z, zufall, rechenweg = null) {
  const [per, hg] = sgOrt(z), s = sgSchalen(z), aussen = s.at(-1), e = n => `${n} ${n === 1 ? 'Elektron' : 'Elektronen'}`, sch = n => `${n} ${n === 1 ? 'Schale' : 'Schalen'}`;
  const arten = [
    [`Warum steht das Atom in der ${per}. Periode?`, `Weil ${sch(per)} besetzt ${per === 1 ? 'ist' : 'sind'}.`, `Weil ganz außen ${e(aussen)} ${aussen === 1 ? 'ist' : 'sind'}.`, `Weil es insgesamt ${e(z)} hat.`],
    [`Warum steht das Atom in Hauptgruppe ${SG_ROM[hg]}?`, z === 2 ? 'Weil die äußerste Schale voll ist.' : `Weil ganz außen ${e(aussen)} ${aussen === 1 ? 'ist' : 'sind'}.`, `Weil ${sch(per)} besetzt ${per === 1 ? 'ist' : 'sind'}.`, `Weil es insgesamt ${e(z)} hat.`],
    ['Warum ist das Atom neutral?', 'Weil es gleich viele Protonen und Elektronen hat.', 'Weil es gleich viele Protonen und Neutronen hat.', 'Weil es mehr Elektronen als Protonen hat.']];
  // Bei Wasserstoff und Helium ist die äußerste Schale zugleich die einzige, falsche Gründe wären dort nicht eindeutig falsch
  // Stufe 4: Die Massenzahl ist offen, geprüft wird der Rechenweg des Auftrags (KI-042)
  const d = Math.abs(rechenweg), weniger = `Ziehe ${d} ab.`, mehr = `Addiere ${d}.`, weg = ['Wie kommt ihr von der Massenzahl zur Protonenzahl?', ...(!rechenweg ? ['Halbiere die Massenzahl.', 'Verdopple die Massenzahl.', 'Nimm die Massenzahl.'] : [`${rechenweg > 0 ? weniger : mehr} Halbiere das Ergebnis.`, `${rechenweg > 0 ? mehr : weniger} Halbiere das Ergebnis.`, `${rechenweg > 0 ? weniger : mehr} Nimm das Ergebnis.`])];
  const [frage, ...a] = rechenweg !== null ? weg : arten[z <= 2 ? 2 : Math.floor(zufall() * 3)], reihe = [0, 1, 2].map(i => [i, zufall()]).sort((x, y) => x[1] - y[1]).map(x => x[0]);
  return { frage, antworten: reihe.map(i => a[i]), richtig: reihe.indexOf(0), z };
}

// Ein Auftrag besteht aus drei Karten. fuer = Pult, das die Karte braucht; dort soll sie nicht liegen.
function sgKarten(stufe, z, zufall) {
  const A = SG_MASSE[z], [per, hg] = sgOrt(z), wahl = a => a[Math.floor(zufall() * a.length)], nenne = x => `${SG_NAME[x]} (${SG_SY[x]})`;
  // Jede Massenzahl kommt nur bei einem Element vor. Die Karte bleibt deshalb zu, bis die Crew Element, Hülle und Platz selbst bestimmt und das Neutronen-Pult die Begründung geprüft hat (KI-036, KI-038).
  const masse = { fuer: 'masse', text: `Massenzahl ${A}`, zu: true };
  if (stufe === 1) return [masse, { fuer: 'kern', text: `Protonenzahl ${z}` }, { fuer: 'lotse', text: `Symbol ${SG_SY[z]}` }];
  if (stufe === 2) return [masse, { fuer: 'lotse', text: `${per}. Periode` }, { fuer: 'lotse', text: `Hauptgruppe ${SG_ROM[hg]}` }];
  if (stufe === 3) {
    // Das gesuchte Element darf selbst vorkommen, sonst wäre bei Lithium und Natrium die Familienkarte die Lösung
    const reihe = Array.from({ length: 18 }, (_, i) => i + 1).filter(x => sgOrt(x)[0] === per);
    return [masse, { fuer: 'lotse', text: `Gleiche Familie wie ${nenne(wahl(sgFamilie(z)))}` }, { fuer: 'lotse', text: `So viele Schalen wie ${nenne(wahl(reihe))}` }];
  }
  return [{ fuer: 'kern', text: `Massenzahl ${A}` }, { fuer: 'masse', text: sgUnterschied(A - 2 * z) }, { fuer: 'lotse', text: `Außenelektronen: ${sgSchalen(z).at(-1)}` }];
}
const sgErlaubt = (stufe, z) => stufe === 3 ? z > 1 : true;

// Pulte auf Personen verteilen. schicht dreht die Rollen nach jedem Atom weiter.
function sgPulte(ids, schicht) {
  const n = ids.length, wer = i => ids[(i + schicht) % n];
  if (n === 1) return { kern: wer(0), masse: wer(0), schale: wer(0), lotse: wer(0) };
  if (n === 2) return { kern: wer(0), masse: wer(0), schale: wer(1), lotse: wer(1) };
  if (n === 3) return { kern: wer(0), masse: wer(0), schale: wer(1), lotse: wer(2) };
  return { kern: wer(0), masse: wer(1), schale: wer(2), lotse: wer(3) };
}
// Karten so verteilen, dass sie bei jemand anderem liegen als bei dem Pult, das sie braucht, und möglichst alle eine haben
function sgVerteile(karten, ids, pult, zufall) {
  let beste = [], best = Infinity;
  const n = ids.length;
  for (let k = 0; k < n ** karten.length; k++) {
    const bei = karten.map((_, i) => ids[Math.floor(k / n ** i) % n]);
    let kosten = zufall() * .5;
    bei.forEach((id, i) => { if (pult[karten[i].fuer] === id) kosten += 100; if (pult.lotse === id) kosten += 1; });
    for (const id of ids) { const anzahl = bei.filter(x => x === id).length; if (anzahl > 1) kosten += 10 * (anzahl - 1); if (!anzahl && !Object.values(pult).includes(id)) kosten += 3; }
    if (kosten < best) { best = kosten; beste = bei; }
  }
  return beste;
}

const sgLeer = () => ({ p: 0, n: 0, ringe: [0], platz: 0 });
function sgStufe(modus, runde, nummer) {
  if (modus !== 'steigend') return { zahlen: 1, platz: 2, familie: 3, rueck: 4 }[modus] || 2;
  return Math.min(4, runde + (nummer > 0 ? 1 : 0));
}

function sgNeu(ids, { modus = 'steigend', ohneZeit = false, stoerfaelle = true, zufall = Math.random } = {}) {
  const g = { modus, ohneZeit, stoerfaelle, zufall, phase: 'sammeln', runde: 1, rest: SG_RUNDE1 * 1000, gesamt: 0, station: Array(19).fill(0), gebaut: 0, familien: [], crews: [], personen: new Map(), ergebnis: null };
  const misch = [...ids];
  for (let i = misch.length - 1; i > 0; i--) { const j = Math.floor(zufall() * (i + 1)); [misch[i], misch[j]] = [misch[j], misch[i]]; }
  for (const n of sgGroessen(misch.length)) sgCrew(g, misch.splice(0, n));
  return g;
}
function sgCrew(g, ids) {
  const [name, farbe] = SG_CREWS[g.crews.length % SG_CREWS.length];
  const c = { nr: g.crews.length, name, farbe, ids, schicht: 0, nummer: 0, atome: 0, sauber: 0, energie: SG_ENERGIE, versuche: 0, haelt: new Set(), atom: sgLeer(), auftrag: null, meldung: null, weiterIn: 0, sperre: 0, hilfe: false, frei: false, quiz: null, quizIn: 0 };
  g.crews.push(c);
  for (const id of ids) g.personen.set(id, { crew: c, da: true, wegSeit: 0, figur: ids.indexOf(id) % SG_FIGUREN.length });
  return c;
}
// Später dazugekommen: kleinste Crew, sonst eine neue. Ein Pult gibt es ab dem nächsten Atom.
function sgDazu(g, id) {
  if (g.personen.has(id)) return sgDa(g, id, true);
  const c = [...g.crews].sort((a, b) => a.ids.length - b.ids.length)[0];
  if (c && c.ids.length < 5) { c.ids.push(id); g.personen.set(id, { crew: c, da: true, wegSeit: 0, figur: (c.ids.length - 1) % SG_FIGUREN.length }); if (!c.auftrag && g.phase === 'spiel') sgAuftrag(g, c); } else { const neu = sgCrew(g, [id]); if (g.phase === 'spiel') sgAuftrag(g, neu); }
}
function sgWeg(g, id) {
  const p = g.personen.get(id); if (!p) return;
  p.crew.ids = p.crew.ids.filter(x => x !== id); p.crew.haelt.delete(id); g.personen.delete(id);
  if (!p.crew.ids.length) g.crews = g.crews.filter(c => c !== p.crew);
}
function sgDa(g, id, da) { const p = g.personen.get(id); if (!p) return; p.da = da; p.wegSeit = 0; if (!da) p.crew.haelt.delete(id); }
const sgAktiv = (g, c) => c.ids.filter(id => { const p = g.personen.get(id); return p.da || p.wegSeit < SG_AUSFALL; });
const sgVerbunden = (g, c) => c.ids.filter(id => g.personen.get(id).da);

// Unter zwei Minuten Restzeit lohnt keine neue Runde mehr
const sgFertig = (g, runde = g.runde) => runde > SG_RUNDEN || g.gesamt > SG_PARTIE - 120000;
function sgStart(g) {
  if (g.phase === 'spiel') return false;
  if (g.phase === 'ende') g.runde++;
  if (sgFertig(g)) Object.assign(g, { runde: 1, gesamt: 0, station: Array(19).fill(0), familien: [] });
  Object.assign(g, { phase: 'spiel', rest: (g.runde === 1 ? SG_RUNDE1 : SG_RUNDE) * 1000, gebaut: 0, ergebnis: null, endeIn: 0 });
  for (const c of g.crews) { Object.assign(c, { nummer: 0, atome: 0, sauber: 0, energie: SG_ENERGIE, meldung: null, nebelte: false, frei: false, quiz: null, quizIn: 0 }); sgAuftrag(g, c); }
  return true;
}
const sgZiel = g => Math.max(1, g.crews.length) * SG_ZIEL;
function sgAuftrag(g, c) {
  const ids = c.ids.filter(id => g.personen.get(id).da); if (!ids.length) { c.auftrag = null; return; }
  c.quiz = null; c.quizIn = 0;
  const stufe = sgStufe(g.modus, g.runde, c.nummer), belegt = g.crews.filter(x => x !== c && x.auftrag).map(x => x.auftrag.z);
  // Am wenigsten gefüllte Plätze zuerst, möglichst nicht dasselbe Element wie eine andere Crew oder wie eben
  const kosten = z => g.station[z] * 3 + (belegt.includes(z) ? 2 : 0) + (c.auftrag?.z === z ? 9 : 0) + g.zufall();
  const z = Array.from({ length: 18 }, (_, i) => [i + 1, kosten(i + 1)]).filter(x => sgErlaubt(stufe, x[0])).sort((a, b) => a[1] - b[1])[0][0];
  const pult = sgPulte(ids, c.schicht), karten = sgKarten(stufe, z, g.zufall), bei = sgVerteile(karten, ids, pult, g.zufall);
  // Störfall Nebel: ab dem zweiten Atom sieht manchmal das Schalen- oder Neutronen-Pult das Atom nicht und lässt es sich beschreiben
  // In der ersten Runde höchstens einmal je Crew (KI-046)
  const nebel = g.stoerfaelle && ids.length > 2 && c.nummer > 0 && !(g.runde === 1 && c.nebelte) && g.zufall() < .5 ? pult[g.zufall() < .5 ? 'schale' : 'masse'] : null;
  if (nebel) c.nebelte = true;
  Object.assign(c, { auftrag: { z, stufe, pult, nebel, geprueft: false, karten: karten.map((k, i) => ({ text: k.text, zu: !!k.zu, bei: bei[i] })) }, atom: sgLeer(), haelt: new Set(), versuche: 0, hilfe: false, weiterIn: 0, sperre: 0 });
}
// Fällt jemand länger aus, übernimmt die Person mit der wenigsten Arbeit. Wer zurückkommt, erhält alles zurück.
function sgBesitz(g, c) {
  const a = c.auftrag, aktiv = sgAktiv(g, c), last = Object.fromEntries(aktiv.map(id => [id, 0])), pult = {}, karten = [];
  for (const p of SG_PULTE) if (aktiv.includes(a.pult[p])) { pult[p] = a.pult[p]; last[pult[p]]++; }
  const frei = () => [...aktiv].sort((x, y) => last[x] - last[y])[0];
  for (const p of SG_PULTE) if (!pult[p] && aktiv.length) { pult[p] = frei(); last[pult[p]]++; }
  a.karten.forEach((k, i) => (karten[i] = aktiv.includes(k.bei) ? k.bei : frei()));
  return { pult, karten };
}

// Passt alles zusammen? Ob es das bestellte Atom ist, zeigt erst die Prüfung.
const sgStimmig = a => { const e = a.ringe.reduce((x, y) => x + y, 0), soll = sgSchalen(e), ringe = a.ringe.filter(x => x > 0); return e > 0 && e <= 18 && e === a.p && a.platz === a.p && ringe.length === soll.length && ringe.every((x, i) => x === soll[i]); };
function sgFehler(a, atom) {
  const soll = sgSchalen(atom.ringe.reduce((x, y) => x + y, 0)), e = atom.ringe.reduce((x, y) => x + y, 0), ringe = atom.ringe.filter(x => x > 0);
  if (!atom.p || !atom.platz) return 'unfertig';
  if (!e) return 'leer';
  // Ab Kalium füllen sich die Schalen anders, das kommt im Spiel nicht vor
  if (atom.p > 18 || e > 18) return 'modell';
  if (ringe.length !== soll.length || ringe.some((x, i) => x !== soll[i])) return 'schale';
  if (e !== atom.p) return e < atom.p ? 'plus' : 'minus';
  if (atom.p !== a.z) return 'auftrag';
  if (atom.platz !== a.z) return a.z === 2 ? 'helium' : 'platz';
  // Die Prüfung ist Pflicht, auch wenn jemand die Massenzahl auswendig weiß (KI-040)
  if (a.geprueft === false) return 'pruefung';
  return atom.p + atom.n === SG_MASSE[a.z] ? null : 'masse';
}
function sgFehlversuch(c, fehler) {
  c.versuche++; c.sperre = 3000;
  // Der Freiversuch aus dem Quiz schützt die Energie einmal
  const frei = c.frei; if (frei) c.frei = false; else c.energie--;
  // Leere Energie bedeutet Hilfe statt Ausscheiden
  if (c.energie <= 0) { c.energie = SG_ENERGIE; c.hilfe = true; }
  c.meldung = { art: fehler, nr: Math.random(), hilfe: c.hilfe, frei };
}
function sgZuenden(g, c) {
  const fehler = sgFehler(c.auftrag, c.atom);
  c.haelt.clear();
  if (['unfertig', 'leer', 'pruefung'].includes(fehler)) { c.meldung = { art: fehler, nr: Math.random() }; c.sperre = 1500; return; }
  if (fehler) return sgFehlversuch(c, fehler);
  c.versuche++;
  const z = c.auftrag.z;
  c.atome++; g.gebaut++; g.station[z]++; if (c.versuche === 1) c.sauber++;
  let familie = null;
  SG_FAMILIEN.forEach((f, i) => { if (!g.familien.includes(i) && f.every(x => g.station[x])) { g.familien.push(i); familie = f; if (!g.ohneZeit) g.rest += SG_BONUS; } });
  c.meldung = { art: 'fertig', nr: Math.random(), z, sauber: c.versuche === 1, familie };
  c.weiterIn = 5000; c.nummer++; c.schicht++;
  // Kurz warten, damit die Crew ihr letztes Atom noch sieht
  if (g.gebaut >= sgZiel(g) && !g.endeIn) g.endeIn = 3000;
}

const sgFrage = (g, c, z) => sgPruefung(z, g.zufall, c.auftrag.stufe === 4 ? SG_MASSE[c.auftrag.z] - 2 * c.auftrag.z : null);

// Ein Bedienschritt. Liefert true, wenn sich etwas geändert hat.
function sgZug(g, id, m) {
  const c = g.personen.get(id)?.crew;
  if (m.art === 'figur' && c && Number.isInteger(m.i) && SG_FIGUREN[m.i]) { const p = g.personen.get(id); if (p.figur === m.i) return false; p.figur = m.i; return true; }
  if (!c || g.phase !== 'spiel' || !c.auftrag || c.weiterIn > 0) return false;
  if (c.quiz) {
    const q = c.quiz.get(id) || { ok: null, fertig: false };
    if (m.art === 'quiz' && q.ok === null) q.ok = m.ok === true; else if (m.art === 'quizfertig' && q.ok !== null && !q.fertig) q.fertig = true; else return false;
    c.quiz.set(id, q); if (sgVerbunden(g, c).every(x => c.quiz.get(x)?.fertig)) sgNachQuiz(g, c);
    return true;
  }
  if (m.art === 'halten') {
    if (m.an === true && c.sperre <= 0) c.haelt.add(id); else if (!c.haelt.delete(id)) return false;
    if (sgVerbunden(g, c).every(x => c.haelt.has(x))) sgZuenden(g, c);
    return true;
  }
  if (m.art === 'hilfe') { if (c.hilfe) return false; c.hilfe = true; return true; }
  const { pult } = sgBesitz(g, c), a = c.atom, d = [1, -1, 5, -5].includes(m.d) ? m.d : 0, vorher = JSON.stringify(a);
  if (m.art === 'pruefen') {
    const f = c.auftrag.pruefung; if (pult.masse !== id || !f || c.sperre > 0 || ![0, 1, 2].includes(m.i)) return false;
    c.haelt.clear();
    if (m.i !== f.richtig) { c.auftrag.pruefung = sgFrage(g, c, f.z); c.sperre = 3000; c.meldung = { art: 'grund', nr: Math.random() }; }
    else if (f.z !== c.auftrag.z) { c.auftrag.pruefung = null; sgFehlversuch(c, 'auftrag'); }
    else { c.auftrag.pruefung = null; c.auftrag.geprueft = true; for (const k of c.auftrag.karten) k.zu = false; c.meldung = { art: 'offen', nr: Math.random() }; }
    return true;
  }
  if (pult[m.art] !== id) return false;
  if (m.art === 'kern') a.p = Math.min(20, Math.max(0, a.p + d));
  if (m.art === 'masse') a.n = Math.min(30, Math.max(0, a.n + d));
  if (m.art === 'lotse' && Number.isInteger(m.z) && m.z >= 1 && m.z <= 18) a.platz = m.z;
  if (m.art === 'schale') {
    const k = a.ringe.length - 1;
    if (m.neu === true) { if (a.ringe[k] > 0 && a.ringe.length < 4) a.ringe.push(0); }
    else if (d < 0 && !a.ringe[k] && k) a.ringe.pop();
    else a.ringe[k] = Math.min(8, Math.max(0, a.ringe[k] + d));
  }
  if (JSON.stringify(a) === vorher) return false;
  c.haelt.clear();
  // Neue Prüfung, sobald ein anderes stimmiges Atom dasteht
  if (m.art !== 'masse' && !c.auftrag.geprueft) c.auftrag.pruefung = sgStimmig(a) ? sgFrage(g, c, a.p) : null;
  return true;
}

// Mindestens zwei richtige Antworten (in Zweiercrews und allein eine) ergeben einen Freiversuch
function sgNachQuiz(g, c) {
  const richtig = [...c.quiz.values()].filter(q => q.ok).length, frei = richtig >= (sgVerbunden(g, c).length > 2 ? 2 : 1);
  sgAuftrag(g, c); if (frei) c.frei = true;
  c.meldung = { art: frei ? 'frei' : 'schicht', nr: Math.random() };
}

// Zeit läuft in Schritten von ms. Liefert true, wenn alle eine neue Ansicht brauchen.
function sgTakt(g, ms) {
  let neu = false;
  for (const p of g.personen.values()) if (!p.da) { const vor = p.wegSeit; p.wegSeit += ms; if (vor < SG_AUSFALL && p.wegSeit >= SG_AUSFALL) neu = true; }
  if (g.phase !== 'spiel') return neu;
  g.gesamt += ms;
  if (g.endeIn > 0) { if ((g.endeIn -= ms) > 0) return neu; g.phase = 'ende'; g.ergebnis = 'geschafft'; return true; }
  if (g.gesamt >= SG_PARTIE) { g.phase = 'ende'; g.ergebnis = 'zeit'; return true; }
  if (!g.ohneZeit && !g.crews.some(c => c.quiz) && (g.rest -= ms) <= 0) { g.rest = 0; g.phase = 'ende'; g.ergebnis = 'sturm'; return true; }
  for (const c of g.crews) {
    if (c.sperre > 0 && (c.sperre -= ms) <= 0) neu = true;
    if (c.quiz) { if ((c.quizIn -= ms) <= 0 || sgVerbunden(g, c).length && sgVerbunden(g, c).every(x => c.quiz.get(x)?.fertig)) { sgNachQuiz(g, c); neu = true; } continue; }
    if (c.weiterIn > 0) {
      if ((c.weiterIn -= ms) > 0) continue;
      if (c.nummer % 2 === 0 && !(g.endeIn > 0)) { c.quiz = new Map(); c.quizIn = sgVerbunden(g, c).length < 2 ? Infinity : g.ohneZeit ? 2 * SG_QUIZ : SG_QUIZ; } else { sgAuftrag(g, c); c.meldung = { art: 'schicht', nr: Math.random() }; }
      neu = true;
    }
    else if (!c.auftrag && sgVerbunden(g, c).length) { sgAuftrag(g, c); neu = true; }
  }
  return neu;
}

const sgGemeinsam = g => ({ phase: g.phase, runde: g.runde, rest: g.ohneZeit ? null : Math.ceil(g.rest / 1000), gebaut: g.gebaut, ziel: sgZiel(g), steht: g.crews.some(c => c.quiz), station: g.station.slice(1), ergebnis: g.ergebnis, fertig: g.phase === 'ende' && sgFertig(g, g.runde + 1) });
// Im Nebel sieht man nur, was man selbst einstellt. Ist das Atom fertig, lichtet er sich.
function sgBlick(c, b, id) {
  if (!b || c.auftrag.nebel !== id || c.weiterIn > 0 || c.quiz) return { atom: c.atom, nebel: false };
  const mein = p => b.pult[p] === id;
  return { nebel: true, atom: { p: mein('kern') ? c.atom.p : null, n: mein('masse') ? c.atom.n : null, ringe: mein('schale') ? c.atom.ringe : [], platz: mein('lotse') ? c.atom.platz : null } };
}
// Ansicht einer Person. Enthält nur die eigenen Karten und nie das gesuchte Element.
function sgSicht(g, id, namen = {}, farben = {}) {
  const c = g.personen.get(id)?.crew; if (!c) return null;
  const b = c.auftrag && sgBesitz(g, c), du = id;
  return { ...sgGemeinsam(g), crew: c.name, farbe: c.farbe, atome: c.atome, sauber: c.sauber, energie: c.energie, meldung: c.meldung, hilfe: c.hilfe, stufe: c.auftrag?.stufe, masseZu: !!c.auftrag && !c.auftrag.geprueft, ...sgBlick(c, b, id), gesperrt: c.sperre > 0 || c.weiterIn > 0 || !!c.quiz, frei: c.frei, quiz: c.quiz && { offen: !c.quiz.get(id)?.fertig, beantwortet: c.quiz.get(id)?.ok != null, warten: sgVerbunden(g, c).filter(x => !c.quiz.get(x)?.fertig).length },
    pruefung: b?.pult.masse === du && c.auftrag.pruefung ? { frage: c.auftrag.pruefung.frage, antworten: c.auftrag.pruefung.antworten } : null,
    pulte: b ? SG_PULTE.filter(p => b.pult[p] === du) : [], karten: b ? c.auftrag.karten.filter((_, i) => b.karten[i] === du).map(k => k.zu ? { text: 'Massenzahl', zu: true } : { text: k.text }) : [],
    leute: c.ids.map(x => ({ name: namen[x] || '', du: x === du, da: g.personen.get(x).da, farbe: farben[x], figur: g.personen.get(x).figur, nebel: !!b && c.auftrag.nebel === x && c.weiterIn <= 0, haelt: c.haelt.has(x), pulte: b ? SG_PULTE.filter(p => b.pult[p] === x) : [] })) };
}
// Ansicht für Tafel und Lehrkraft: Crews, keine Fehler einzelner Personen
const sgTafel = (g, namen = {}) => ({ ...sgGemeinsam(g), familien: g.familien.map(i => SG_FAMILIEN[i]), crews: g.crews.map(c => ({ name: c.name, farbe: c.farbe, atome: c.atome, sauber: c.sauber, hilfe: c.hilfe, quiz: !!c.quiz, leute: c.ids.map(x => namen[x] || '') })) });
// REGELN-ENDE
export { SG_FIGUREN, sgPruefung, SG_ZIEL, sgFertig, SG_MASSE, SG_PULTE, SG_RUNDE, sgSchalen, sgOrt, sgGroessen, sgNeu, sgStart, sgZug, sgTakt, sgSicht, sgTafel, sgDazu, sgDa, sgWeg, sgKarten, sgErlaubt, sgZiel };
// Einheitliche Namen für den Server. Jedes Klassenspiel liefert dieselben Funktionen (KI-039).
export { sgNeu as neu, sgStart as start, sgZug as zug, sgTakt as takt, sgSicht as sicht, sgTafel as tafel, sgDazu as dazu, sgDa as da, sgWeg as weg };
