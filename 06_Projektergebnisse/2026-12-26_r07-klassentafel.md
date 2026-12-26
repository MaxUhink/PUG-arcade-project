# R-07 · Gemeinsame Tafel für den Schalendreher

26.12.2026 · 03:52:22 Uhr Europe/Berlin · ChatGPT · Version 0.1 · getesteter Serverentwurf, Einbindung offen

[Ausgangsidee](../07_Design/Mockups/plattform/README.md) · [Servermodul](../07_Design/Mockups/gemeinsam/schalendreher-klasse.mjs) · [Test](tests/test_r07.mjs) · [Roadmap](../05_Projektplanung/ROADMAP.md)

## 30 Personen, 18 Elemente

Der Vorschlag „jede Person baut ein anderes Element“ reicht von H bis Ar für 18 Personen. Deshalb gibt es pro Element verschiedene Aufträge. Ein Feld erscheint erst, wenn alle zugehörigen Beiträge stimmen. So verrät die Tafel weder eine noch offene Lösung noch einzelne Fehler.

- 18 Personen bauen aus der Ordnungszahl die neutrale Hülle und wählen Periode und Hauptgruppe.
- Bei 30 Personen ordnen weitere zwölf unabhängig eine Schalenfolge ein. Beispiel Lithium. Eine Person erhält 3, die andere 2 · 1. Beide müssen auf Periode 2 und Hauptgruppe I kommen.
- Ab Person 37 gibt es den Rückweg vom Platz zu Belegung und Ordnungszahl. Unter 18 Personen folgen weitere Aufträge in derselben Sitzung. Helium zählt zur VIII. Hauptgruppe.
- Fehler geben einen Hinweis und lassen den Auftrag offen. Ein korrekt abgeschickter Auftrag zählt genau einmal. Die Tafel gibt nur den Gesamtfortschritt und die freigegebenen Symbole zurück.

**Vorschlag für die Einbindung:** Den bestehenden Übungsmodus (Typ b, Ende Klasse 8) um eine gemeinsame Runde ergänzen. Die bekannten Hilfen, Spracheinstellungen und Quizpausen weiterverwenden. Vor einer zweiten Runde Rollen und Reihenfolge wechseln. Bisher ist die Reihenfolge für Tests fest. Zeitbedarf, Wartezeiten und Spaß sind ungemessen.

## Nachweis und Grenzen

Mit Node 24.24.0 ab Projektwurzel ausgeführt.

```sh
node 06_Projektergebnisse/tests/test_r07.mjs
node 07_Design/Mockups/plattform/test-regeln.mjs
node 06_Projektergebnisse/tests/test_r04.mjs
```

Alle Gruppengrößen 1 bis 40 liefen im Speicher durch. Der lokale HTTP-Test mit 30 künstlichen Sitzungen ergab nach 18 Beiträgen sechs sichtbare Felder und nach 30 Beiträgen alle 18. Pause, fremde Auftragsnummer, doppelte Abgabe, erneuter Abruf und getrennter zweiter Raum bestanden. Der HTTP-Adapter ist ausschließlich Testcode. Die Plattform muss die Sitzung zuordnen und die Lehrkraftrechte prüfen. Noch offen sind WebSocket-Anbindung, Tafelansicht, später Beitritt und Übernahme liegen gebliebener Aufträge. Ohne Übernahme blockiert ein dauerhaft fehlendes Gerät sein Feld. Kein Browser-, Last- oder iPad-Nachweis. R-06 und R-15 bleiben bei Claude.

## Gegenprüfung zu KI-037

[Änderungen f3ce5cb](https://github.com/MaxUhink/PUG-arcade-project/commit/f3ce5cb9fee1b91029eb6ad9dd4ecda4227aa46a) seit KI-036. Keine neuen PRs seit [#19](https://github.com/MaxUhink/PUG-arcade-project/pull/19), keine gemeldeten Workflow-Läufe zum Commit. Der Regeltest bestand mit null Treffern in 200 Zufallsrunden. Die leere Hülle, die Modellgrenze und Helium werden jetzt gesondert behandelt. Die Grenze von 15 Minuten betrifft die vom Spiel gezählte Zeit.

Der [aktualisierte Test](tests/test_r04.mjs) bestätigt die verdeckte Massenzahl beim Start in Stufe 1–3. Ein Proton, ein Elektron und der Platz von He öffnen die Karte trotzdem. sgStimmig verlangt nur einen gewählten Platz. Ein Vergleich mit der eingestellten Protonenzahl allein reicht ebenfalls nicht, denn dann funktioniert immer der vollständige H-Aufbau. Erst bei Übereinstimmung mit dem Auftrag öffnen. Keine Teilrückmeldung über die richtige Ordnungszahl beim Durchprobieren geben. Stufe 4 zeigt die Massenzahl sofort. Mit bekannter Tabelle gelangen wieder 24 von 24 Erstzündungen je Modus, einschließlich 72 nach der Vorabprobe. Die Probe erfordert die Mitarbeit mehrerer Pulte.

**Massenpult ohne weitere Ansicht:** In Stufe 2/3 vorab zwei Kernmodelle zur vom Lotsen vorgeschlagenen Ordnungszahl vergleichen. Welches hat trotz anderer Neutronenzahl dasselbe Element? Beispiel Z = 11, Auswahl 11 p und 13 n oder 12 p und 12 n. Beide haben A = 24. Danach mit der tatsächlichen Auftragsmasse nachregeln. In Stufe 4 zunächst N übermitteln, dann statt Abschreiben vom voreingestellten Kern aus die nötige Änderung (+/−) bestimmen und mit A − Z prüfen. Keine Isotopenbezeichnungen oder zusätzlichen Kontrollfragen erforderlich. Vorschlag, kein Konzeptbeschluss.

**3D-Quellprüfung:** [schmiede-3d.js](../07_Design/Mockups/gemeinsam/schmiede-3d.js) übernimmt p, n und die Belegung je Ring. Winkel und Abstände sind grafische Setzungen. Die Solo-Erklärung erwähnt Größen. Auch in der Crew dauerhaft neben dem Modell erklären, dass Ringe die Verteilung zeigen, keine gemessenen Flugbahnen. Größen und Abstände sind nicht maßstäblich. Keine eigene WebGL-Sichtprüfung.
