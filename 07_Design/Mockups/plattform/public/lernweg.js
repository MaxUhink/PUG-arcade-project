'use strict';
// R-59 · Empfohlener Lernweg für Solo-, Demo- und Lehrkraftseite. Nur eine Empfehlung, nichts ist gesperrt.
// Reihenfolge nach R-31 und R-56: erst Teilchen, dann Modelle, dann Schalen und Ordnung, zuletzt anwenden.
// Titel, Leitfrage, Dateinamen der Spiele in empfohlener Reihenfolge
const LERNWEG = [
  ['1 · Teilchen kennenlernen', 'Woran erkennst du, welches Element es ist?', ['Elementrennen']],
  ['2 · Ins Atom schauen', 'Woher weiß man, wie ein Atom innen aussieht?', ['Kernradar', 'Modellstudio']],
  ['3 · Ordnung verstehen', 'Warum steht ein Element genau an seinem Platz?', ['Schalendreher', 'Periodensystem', 'Atomwerft']],
  ['4 · Wissen anwenden', 'Wie begründest du deine Entscheidung?', ['Sternenschmiede', 'Labor-Expedition', 'Schatzkammer']]
];
// Sortiert eine Spieleliste in die Stationen. Was in keiner Station steht, kommt unter „Weitere Spiele“.
const lernwegOrdnen = (liste, datei) => {
  const stationen = LERNWEG.map(([titel, frage, dateien]) => ({ titel, frage, spiele: dateien.flatMap(d => liste.filter(s => datei(s) === d)) }));
  const rest = liste.filter(s => !LERNWEG.some(([, , dateien]) => dateien.includes(datei(s))));
  return [...stationen, { titel: 'Weitere Spiele', frage: '', spiele: rest }].filter(s => s.spiele.length);
};
