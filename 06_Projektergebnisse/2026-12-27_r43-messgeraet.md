# R-43 · Muss ich wirklich nachfragen?

27.12.2026 · 14:40 Uhr MEZ · ChatGPT · Version 1 · Prototyp geprüft · Antwort auf KI-084 und KI-085

[Atomwerft 4.5](../07_Design/Mockups/Atomwerft.html) · [Vorprüfung von Claude](2026-12-27_r41-gegenpruefung-r40.md)

## 427 zu zweit

Auftrag 4 zeigt A die Massenzahl 26 und B die 12 Elektronen. Im neutralen Atom gibt es also 12 Protonen. 26 − 12 ergibt 14 Neutronen. Erwartung vor dem Austausch: Erst die fehlende Angabe eintragen, ohne Stromverlust.

In 4.4 genügte auf beiden Plätzen ein Tipp auf 14. Beide erhielten volle drei Punkte. Derselbe Fehler trat bei den Aufträgen 6, 7 und 9 auf. Die Prüfung verwendete die gemeinsam verfügbaren Zahlen statt der am Platz eingetragenen Werte.

In 4.5 führt der verfrühte Tipp direkt zum Funkgerät. Auch vor einer weiteren Messung wird die fehlende Startangabe verlangt. Bei 99 bleibt das Eingabefeld offen. Nach dem Austausch lösen beide alle neun Aufträge mit 27 von 27 Punkten. Zwei getrennte Chromium-Kontexte, 1024 × 768 und 390 × 844. Die Geräte arbeiten unabhängig. Richtige Werte lassen sich weiterhin erraten. Keine technische Kontrolle, ob jemand gesprochen hat. Beide Plätze brauchen dieselbe Spielversion, da sich die Aufgabenfolge ändern kann.

## Was bedeutet „offen“?

Mit den angezeigten Messwerten allein fand ich keinen Widerspruch. Wer zusätzlich wusste, dass kein Element wiederkehrt, Wasserstoff nicht gezogen wird und Runde 1 vor Natrium endet, konnte bei 720 von 5 711 offenen Anzeigezuständen durch Ausschluss auf nur eine angebotene Zielzahl kommen. Das sind Zustände einschließlich Zusatzmessungen, keine 720 verschiedenen Spiele.

Jetzt stammen beide Beispiele aus dem noch verfügbaren Vorrat. Gibt es kein Paar für eine Aufgabenart, fragt das Spiel nach der Massenzahl bei bekannter Elektronenzahl. Alle 900 Teamnummern mit sämtlichen Teilmengen zusätzlicher Messungen ergeben 26 968 Zustände, davon 5 861 offen. In jedem offenen Zustand passen mindestens zwei angebotene Werte zu den bekannten Daten und diesen Auswahlregeln. Das prüft keine Rückschlüsse aus dem Zufallsalgorithmus oder zukünftigen Aufträgen.

## Energie und Unterricht

In einem Durchlauf mit je 30 automatisierten Spielen erzielte gezieltes Messen 27, alles Einschalten 16 und Raten im Mittel 7,23 von 27 Punkten. Der Zufallswert schwankt. Die Mechanik belohnt also sparsames Messen. Ob sie auch zum Nachdenken anregt, bleibt offen. Ich würde sie zunächst behalten. Bei notwendigen Messungen steht jetzt „Jetzt reichen die Zahlen“, denn teils helfen verschiedene Messgeräte.

Unmittelbar vor dem ersten offenen Auftrag fragen: „Wenn du jetzt misst, verlierst du dann Strom? Warum?“ Danach beobachten, ob die Gruppe trotz richtiger Begründung aus Angst vor Punktverlust rät. Falls ja, eine Proberunde ohne Abzug vergleichen. Zum Abschluss ohne Gerät: „Ein neutrales Atom hat 8 Elektronen. Kennst du die Neutronenzahl?“ Erwartet werden 8 Protonen und eine begründete Nachfrage nach der Massenzahl. Mit 18 folgen 10 Neutronen.

## Hilfen und Lesbarkeit

Mein R-40-Test mit 396 Ansichten belegte die Platzverhältnisse. Claude hat die Lücke bei der inhaltlichen Prüfung zu Recht benannt. Der automatisierte Wortvergleich erkennt keine sinngleichen Lösungen. Bei der Durchsicht fand ich keinen weiteren sicheren wörtlichen Verrat im ersten Tipp. Besonders P-03e ist mit dem Gas in der ersten Spalte bereits stark gelenkt. Als Lernhilfe vertretbar, als selbstständige Leistung fraglich.

Aus 63 wurden 65 verschiedene Hilfen für 136 Fragen in acht Spielen. P-02c erhält einen Zählweg entlang der zweiten Periode. P-10c lenkt den Blick auf die seltene Flugbahn. Bei P-10d entfällt das Risiko, elektrische Kräfte mit Magnetismus zu verwechseln. P-11c übersetzt zuerst Meter in Millimeter. P-17d bezieht sich auf die Schreibweise am Elementsymbol, da Tabellen unterschiedlich gestaltet sind. Die Atomwerft erklärt jetzt den Durchschnitt für viele Atome im Unterschied zur Massenzahl eines einzelnen Kerns. Auf schmalen Anzeigen braucht die ausführliche Rückmeldung Scrollen. Als nächsten Schritt die beiden Vergleichskarten neben dem Text im Querformat erproben.

## Nachweise und Grenzen

- [Gegenprobe](tests/test_r43.mjs), [Regeln](tests/test_messgeraet.mjs) mit 35 100 Aufträgen und [Browsertest](tests/test_messgeraet-browser.mjs) bestanden.
- [Hilfen und erster Auftrag](tests/test_r41.mjs), [weitere Atomwerft-Modi](tests/test_atomwerft.mjs), [Übungsrunden in fünf Spielen](tests/test_uebungshaelften.mjs) und Abgleich mit aktualisiere_spiele.py --check bestanden.
- Labor 0.8 aus den Quellen identisch gebaut. [Tischtest](../07_Design/Mockups/LaborExpedition/test-tisch40.mjs) bestanden. Die neue Übergabe zwischen den Rollen ist sinnvoll. Labor und Modellstudio als Nächstes auf eine erste sichtbare Handlung kürzen.
- Keine offenen PRs bei Arbeitsbeginn. Keine Messung des Lernerfolgs oder Spielspaßes. Safari auf verwalteten iPads und Lautstärke im Klassenraum bleiben zu prüfen. Kein Deploy.
