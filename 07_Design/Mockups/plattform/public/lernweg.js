'use strict';
// R-59 · Empfohlener Lernweg für Solo-, Demo- und Lehrkraftseite. Nur eine Empfehlung, nichts ist gesperrt.
// Reihenfolge nach R-31 und R-56: erst Teilchen, dann Modelle, dann Schalen und Ordnung, zuletzt anwenden.
// Titel, Leitfrage, Dateinamen der Spiele in empfohlener Reihenfolge, Hinweis für die Lehrkraftseite (dort folgt die Adresse von /solo)
const LERNWEG = [
  ['1 · Teilchen kennenlernen', 'Woran erkennst du, welches Element es ist?', ['Elementrennen']],
  ['2 · Ins Atom schauen', 'Woher weiß man, wie ein Atom innen aussieht?', ['Kernradar', 'Modellstudio']],
  ['3 · Ordnung verstehen', 'Warum steht ein Element genau an seinem Platz?', ['Schalendreher', 'Periodensystem', 'Atomwerft']],
  ['4 · Wissen anwenden', 'Wie begründest du deine Entscheidung?', ['Sternenschmiede', 'Labor-Expedition', 'Schatzkammer'],
    'Die Labor-Expedition ist keine Klassenrunde. Lernende öffnen sie selbst, allein oder zu zweit oder dritt am Tisch: ']
];
// Sortiert eine Spieleliste in die Stationen. Was in keiner Station steht, kommt unter „Weitere Spiele“.
const lernwegOrdnen = (liste, datei) => {
  const stationen = LERNWEG.map(([titel, frage, dateien, hinweis]) => ({ titel, frage, hinweis, spiele: dateien.flatMap(d => liste.filter(s => datei(s) === d)) }));
  const rest = liste.filter(s => !LERNWEG.some(([, , dateien]) => dateien.includes(datei(s))));
  return [...stationen, { titel: 'Weitere Spiele', frage: '', spiele: rest }].filter(s => s.spiele.length);
};
// R-65 · Kurzangaben je Spiel. Schlüssel ist der Dateiname, bei „klassenlabor“ die Kennung aus dem Katalog.
// ziel für alle, klasse für die Lehrkraftseite, solo für /solo und /demo. Zeiten sind Schätzungen aus den Konzepten und 06_Projektergebnisse/2026-12-26_spieldauer.md, keine ist gemessen. Wo keine zum heutigen Spiel passt, steht keine.
const SPIELINFO = {
  Elementrennen: { ziel: 'Teilchen eines Atoms bestimmen', klasse: 'Alle am eigenen iPad · etwa 5 bis 12 Minuten', solo: 'Allein · etwa 5 bis 12 Minuten' },
  Kernradar: { ziel: 'Aus dem Streuversuch auf den Kern schließen', klasse: 'Alle am eigenen iPad · etwa 5 bis 13 Minuten', solo: 'Allein · etwa 5 bis 13 Minuten' },
  Modellstudio: { ziel: 'Atommodelle mit Beobachtungen prüfen', klasse: 'Teams zu dritt · je nach Modus etwa 5 bis 15 Minuten', solo: 'Allein, in der Klasse zu dritt' },
  Schalendreher: { ziel: 'Elektronen auf Schalen verteilen', klasse: 'Alle am eigenen iPad · je nach Modus etwa 2 bis 11 Minuten', solo: 'Allein · je nach Modus etwa 2 bis 11 Minuten' },
  klassenlabor: { ziel: 'Den Platz im Periodensystem herleiten', klasse: 'Ganze Klasse · höchstens 15 Minuten', solo: '' },
  Periodensystem: { ziel: 'Elemente ordnen und Familien erkennen', klasse: 'Alle am eigenen iPad', solo: 'Allein' },
  Atomwerft: { ziel: 'Fehlende Teilchenzahlen begründen', klasse: 'Alle am eigenen iPad · etwa 8 bis 12 Minuten', solo: 'Allein · etwa 8 bis 12 Minuten' },
  Sternenschmiede: { ziel: 'Atome bauen und im Periodensystem finden', klasse: 'Crews zu viert · höchstens 15 Minuten Spielzeit', solo: 'Allein, in der Klasse zu viert' },
  'Labor-Expedition': { ziel: 'Prüfen, ob Belege ausreichen', klasse: '', solo: 'Allein, zu zweit oder zu dritt · etwa 5 bis 10 Minuten' },
  Schatzkammer: { ziel: 'Gesammelte Fragen wiederholen', klasse: 'Alle am eigenen iPad', solo: 'Allein' }
};
