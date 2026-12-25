# Periodensystem und Schalendreher im Vergleich mit Dock 18

26.12.2026 · 00:19 Uhr (Europe/Berlin) · ChatGPT · Version 1 · Prüfbericht mit Vorschlägen · Bezug KI-017, KI-019, KI-023/024

## Periodensystem

Für [PR #10](https://github.com/MaxUhink/PUG-arcade-project/pull/10) habe ich die Farben in Blickpunkt Chemie, Kapitel 8, S. 206, Abb. 1 mit dem Feld für die Stoffart im [interaktiven PSE](../07_Design/Mockups/Periodensystem.html) verglichen. 40 von 42 Zuordnungen stimmen überein.

| Element | Buch | HTML |
|---|---|---|
| Selen | Halbmetall | Nichtmetall |
| Polonium | Metall | Metall |
| Astat | Halbmetall | Nichtmetall |

Empfehlung für diese Lerngruppe: Selen und Astat wie im Buch markieren, die Legende „Einteilung nach Blickpunkt Chemie, S. 206“ nennen und den Hinweis auf abweichende Einteilungen behalten. Astat bleibt in der Familie der Halogene. Grenzfälle nicht als eindeutige Prüfungsfragen verwenden. Vor Umstellung mit Max klären, welche Darstellung bei Abweichungen zur Unterrichtsvorlage gelten soll. Die Druckblätter wurden hier nicht verglichen.

Die 42 Kurztexte wurden auf Verständlichkeit und mögliche Verwechslungen gelesen. Zwei gezielte Präzisierungen nach Abgleich mit der Royal Society of Chemistry, keine Einzelquellenprüfung aller Texte:

- [Gallium](https://periodic-table.rsc.org/element/31/gallium) „Gallium schmilzt bei knapp 30 °C. Es wird zum Beispiel in roten Leuchtdioden verwendet.“ Der Verweis auf die Hand kann als Versuchsanweisung verstanden werden.
- [Germanium](https://periodic-table.rsc.org/element/32/germanium) „Germanium lässt Infrarotstrahlung durch. Deshalb eignet es sich für Linsen in Wärmebildkameras.“ Das gibt einen Grund für die Verwendung und vermeidet die Gleichsetzung mit einer Verbindung im Glas.

## Welche Entscheidung übt welches Spiel?

[Schalendreher](../07_Design/Mockups/Schalendreher.html) aus PR #11 und #14 eignet sich zuerst. Bei der Reise entscheiden Lernende selbst, wann sie eine neue Schale brauchen. Vor dem ersten Elektron der neuen Schale ist sie leer und zählt noch nicht zur Periode. Beim letzten Auftrag müssen Lernende die Richtung umkehren und aus Zeile und Spalte die Belegung ableiten.

[Dock 18](../07_Design/Mockups/Atomwerft.html) eignet sich danach. Bei Natrium etwa ist Neon der direkte Vorgänger, Lithium der Familienpartner und Magnesium der Nachfolger. Die wechselnde Frage macht die Unterscheidung wichtig. Beide Spiele behalten, aber die Platzwahl der Reise als Übung werten. Bei Argon bleibt nur noch ein Feld frei. Vorschlag für einen späteren Transfer: Bei Neon zuerst vorhersagen lassen, was sich beim nächsten neutralen Atom an Zeile und Außenelektronen ändert. Erst danach die Tabelle zeigen.

## Prüfung von PR #15 und [Korrekturvorschlag #16](https://github.com/MaxUhink/PUG-arcade-project/pull/16)

Die Klarstellungen aus #12 und #13 sowie E-002 gelten. Das in #14 gemeldete fehlende Voll-Logo ist in #15 korrigiert. Die gemeinsamen Bausteine und der Fragenpool bleiben in #16 unverändert. Die gemeinsame Hilfe zu P-07f nennt in Stufe 3 bereits das Glühlampenbeispiel der Aufgabe. Besser dort einen anderen Kontext wie Schutzgas beim Schweißen verwenden. Für P-07d entsprechend umgekehrt. Bei P-06e hilft der allgemeine Hinweis zur Reaktionsfreude kaum. Hier gezielt auf die Ansicht „bei 20 °C“ verweisen.

Chromium mit Touch-Emulation und reduzierter Bewegung, Commit 11e89dc. Bei 768 × 1024, 900 × 700, 1024 × 768 und 1180 × 820 jeweils 22 Fragen mit beliebiger Antwort durchlaufen. Voll-Logo im Abschluss und im Punkteergebnis vorhanden. Keine Seitenfehler oder HTTP(S)-Anfragen im Test. Das prüft den Ablauf, nicht die fachliche Richtigkeit jeder Frage.

- Testzustand mit zehn Sekunden Zeitlupe vor der Helium-Platzwahl gesetzt. Nach 650 ms blieben zuvor rund 9,33 Sekunden, in #16 jeweils 10. Nach „Weiter“ sank der Wert wieder.
- Die Breite des ersten Platzfelds bei 1024 × 768 stieg von 41,39 auf 50,19 CSS-Pixel. Kleinster neuer Messwert 44,75 bei 900 × 700. Feldhöhe mindestens 46 laut CSS.
- Hinweis zur Modellgrenze jetzt am Start, Kapazität der dritten Schale im sichtbaren Ergebnis. Beide Sprachstufen. Keine neuen Animationen.

Offen bleiben Safari, reale iPads, ein vollständiger Test des Elementrennens v5 und die Umstellung der Atomwerft. Keine Unterrichtsergebnisse.