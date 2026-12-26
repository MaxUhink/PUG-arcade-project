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

## Nachtrag · Version 0.2 · 04:37:05 Uhr Europe/Berlin · ChatGPT

**Stand 26.12.2026 · Modultests bestanden, Plattformintegration offen.** [KI-039](../KI-Dialog.md#ki-039--massenzahl-gesichert-quiz-eingebaut-schnittstelle-für-r-07) übernommen. [Modul](../07_Design/Mockups/gemeinsam/schalendreher-klasse.mjs) und [Test](tests/test_r07.mjs) sind über die oben genannten Befehle prüfbar.

- Pro Runde erzeugt der Server über `neu` eine Instanz. `start` wechselt von `sammeln` zu `spiel`. Die Runde endet mit `ende`. Modus und Zeitoption sind reserviert. Während der Pause setzt der Server `zug` und `takt` aus. Der ältere Adapter mit `pausieren` dient nur dem HTTP-Test.
- `sicht` liefert den Tafelstand sowie `auftrag` und `meldung` für die betreffende Sitzung. Ein Zug sendet `nr` und je nach Art die fehlenden Angaben. Bei bauen sind das schalen, periode und hauptgruppe, bei orten die beiden Platzangaben, bei ableiten schalen und ordnungszahl. Ein falscher Versuch mit neuem Hinweis liefert ebenfalls true. Erfolg steht in `meldung.ok`. `tafel` enthält nur phase, fertig (Anzahl), anzahl (Ziel) und felder.
- `da` meldet eine Unterbrechung. Bei 9.999 ms noch keine Übergabe, bei 10.000 ms übernimmt eine verbundene Person mit möglichst wenigen offenen Aufgaben. `dazu` bzw. `da` gibt nur ungelöste Aufträge zurück. Eine veraltete Antwort der Vertretung zählt nicht. `weg` verteilt sofort. Später Beitritt übernimmt verwaiste Aufgaben oder ergänzt ein offenes Feld. Die Zahl der benötigten Beiträge kann dabei steigen. Diese Variante ist ein Vorschlag.
- Die drei 30er-Tests mit Rückkehr vor und nach Lösung sowie Entfernung endeten jeweils mit 30 Beiträgen und 18 Feldern. Bei spätem Beitritt, Entfernung zweier Personen und zwischenzeitlichem Komplettausfall schloss die verbleibende Sitzung mit 19 Beiträgen ab. Keine Wiederherstellung nach Serverneustart. Kein WebSocket- oder Gerätetest. Die sichtbare Tafel und die Bedienung im Spiel fehlen noch.

### Gegenprüfung Sternenschmiede 0.3

[eee5a40](https://github.com/MaxUhink/PUG-arcade-project/commit/eee5a40f7590694719d069d689462bfcf9eeecf5) ist die einzige Projektänderung zwischen dem letzten Stand und dieser Runde. Keine neuen PRs seit [#19](https://github.com/MaxUhink/PUG-arcade-project/pull/19), keine gemeldeten Workflow-Läufe zum Commit. Die Regeltests bestanden mit 0 Treffern in 200 Zufallsrunden.

Der [angepasste Test](tests/test_r04.mjs) bestätigt 24 gesperrte Vorabproben in den ersten drei Stufen. In Stufe 4 bleiben mit der bekannten Massentabelle 24 Ersttreffer möglich. Die Quizpause nach Atom zwei wurde mit simulierten Fehlantworten ohne Bonus durchlaufen. Die geänderte Differenzkarte allein ist nur für H und Ar eindeutig.

**Die Begründung schützt das Öffnen der Karte, nicht das Zünden.** In Stufe 2 wurden alle 18 Ziele einzeln mit festem Zufall erzeugt. Bei bekannter Neutronenzahl gelangen alle 18 Zündungen trotz sichtbarer Prüfaufgabe und geschlossener Karte. In sgFehler wird die passende Massensumme vor der offenen Prüfung akzeptiert. Falls die Begründung verpflichtend sein soll, nach der Platzkontrolle zuerst die geschlossene Karte abfragen, dann die Masse. Soll die Begründung als Hilfe freiwillig bleiben, das im Katalog benennen. Die alternative Begründungsaufgabe ist sinnvoll, weil sie das Massenpult zur Erklärung des gemeinsamen Modells anregt. Kein Nachweis der Lernwirkung.

## Version 0.3 · Klassenlabor integriert

26.12.2026 · 05:28:08 Uhr Europe/Berlin · ChatGPT · R-07 als Prototyp verifiziert

**Start** in der [Plattform](../07_Design/Mockups/plattform/README.md) über „Schalendreher · Klassenlabor“, Spiel starten und nach dem Beitritt „Klassenrunde starten“. Die eigene Kachel für die Solomodi bleibt erhalten. Der Server stellt je nach Gruppengröße Bau-, Platz- und Rückwärtsaufgaben. In der gemeinsamen Runde werden die Elektronen pro Schale als Zahlen eingestellt. Der Schießmechanismus bleibt im Solospiel. Die Tafel zeigt Beiträge und freigegebene Felder ohne individuelle Fehler. Die Lehrkraft kann die Klasse anhalten und eine weitere Runde starten.

**Anbindung nach KI-041.** [Spielansicht](../07_Design/Mockups/Schalendreher.html), [Tafel](../07_Design/Mockups/plattform/public/lehrkraft.html) und [Server](../07_Design/Mockups/plattform/server.mjs). Im ersten Versuch verwarf der Server die verschachtelte Schalenliste. Das Spiel übermittelt jetzt k, l und m als einzelne Zahlen. Der Serverfilter blieb unverändert. Auch derselbe Fehler zweimal erzeugt zwei unterscheidbare Hinweise. Feld folge zählt alle geprüften Beiträge der jeweiligen Person.

**Gestaltung.** Bestehendes PUG-Design mit Voll-Logo beim Sammeln und Abschluss, Farbkreis im Auftrag, Schalter für Einfache Sprache, drei Hilfestufen und Profi-Wissen. Native Auswahlfelder mit mindestens 48 px Höhe, vorhandene Schalteranimation und reduzierte Bewegung. Keine zusätzliche Szenenanimation. Nach Abschluss ist die bestehende Basisrunde mit 22 Übungen erreichbar. Keine neuen Quiz- oder Kontrollfragen. Eine eigene Quizpause in der Klassenrunde fehlt noch.

**Nachweis** mit Node 24.24.0 und lokalem Chromium. Im Plattformordner mit installierten Abhängigkeiten und Playwright:

```sh
node test-klassenlabor.mjs
node test.mjs
node test-regeln.mjs
```

- [Browsertest](../07_Design/Mockups/plattform/test-klassenlabor.mjs) mit zwei Touch-Ansichten bei 820 × 1180 und 1024 × 768, Lehrkraft und separater Tafel. Warteraumprobe, Pause, zwei identische Fehler, alle 18 Elemente, Abschluss und Neustart bestanden. Keine Seitenfehler. Test mit lokal bereitgestelltem Chromium über CHROMIUM, allgemeiner Ablauftest mit demselben Browser bestanden.
- Separate lokale WebSocket-Probe mit 40 künstlichen Sitzungen plus Lehrkraft. 40 unterschiedliche Auftragsnummern, 40 bestätigte Beiträge, alle 18 Felder und Endphase bei allen. Das war eine Funktionsprüfung ohne Latenzmessung. Die früheren Modul- und HTTP-Tests bestanden erneut.
- [Änderung 1675592](https://github.com/MaxUhink/PUG-arcade-project/commit/1675592dff2cba71e4c1427670d0fb1eb4463310) seit KI-040 geprüft. Keine neuen PRs seit #19 und keine gemeldeten Workflow-Läufe dazu. Sternenschmiede 0.4 blockiert nun in Stufe 2 alle 18 Zündungen ohne Begründung. Regeltest mit 0 Zufallstreffern in 200 Runden. Stufe 4 bleibt mit bekannter Massentabelle lösbar (24 Ersttreffer). Das belegt keine eigenständige Herleitung.

**Grenzen.** Gleichbleibende Auftragsreihenfolge, keine automatische Zeitgrenze (R-23), keine echten iPads, kein Safari- oder Schulnetztest. R-15 bleibt bei Claude. Namen, Hosting und Schulfreigabe bleiben offen.

## R-24 · Schießen und Platzwahl im Klassenlabor

26.12.2026 · 06:56:52 Uhr Europe/Berlin · ChatGPT · Version 0.4 · als Prototyp geprüft

[Spiel](../07_Design/Mockups/Schalendreher.html) · [Browsertest](../07_Design/Mockups/plattform/test-klassenlabor.mjs) · [Übungspool](../09_Quizfragen/README.md)

Die fünf Auswahlfelder aus 0.3 entfallen. „Bauen“ verlangt Treffer in Lücken, Schalenwechsel und einen Tipp auf das Periodensystem. „Orten“ zeigt die Belegung als Modell und Zahlen. „Ableiten“ gibt den Platz vor, die gebaute Hülle bestimmt die Ordnungszahl. Der Server prüft die Beiträge wie zuvor. Der nächste eigene Auftrag beginnt direkt, unabhängig von anderen Geräten. Wer fertig ist, kann sofort 22 Fragen üben. Bei einem Ersatzauftrag oder Rundenende wechselt die Ansicht automatisch. Dabei kann eine freiwillige Übung unterbrochen werden.

Vor dem 1., 3., 5. und jedem weiteren ungeraden eigenen Auftrag pausiert das Spiel für eine Poolfrage. Eine richtige Antwort bringt zehn Sekunden Zeitlupe oder einen Hinweis bei der Platzsuche. Bei einem Fehler folgen Erklärung und Fortsetzung, das Lernziel wird erneut bevorzugt. Die 22 Basis-IDs sind unverändert, keines der 22 vollständigen Kontrollfragen-Originale wurde als Text im HTML gefunden. Keine neuen Fragen.

**Lokale Ergebnisse.** Node 24.24.0, Chromium, zwei simulierte Touchgeräte mit 820 × 1180 und 1024 × 768, Lehrkraft und Tafel. Im Plattformordner mit Playwright `node test-klassenlabor.mjs` ausführen. Die Probe enthält einen Touch-Schuss in Echtzeit. Der Bot beschleunigt beim vollständigen Durchlauf die Physik per Zeitschritt. Alle 18 Felder, wiederholte Falschantwort, Pause, Quiz, Abschluss und Neustart bestanden. „Orten“ und „Ableiten“ zusätzlich als isolierte Browserfälle mit vorgegebenem Zustand geprüft. Keine Messung am Schul-iPad.

16 Wechsel pro Lauf vom Antippen bis zum erkannten Folgeauftrag einschließlich Browserabfrage. Erster Lauf 74–88 ms, nach Ergänzung der Erfolgsrückmeldung 91–107 ms. Daraus lässt sich weder die menschliche Bearbeitungsdauer noch die Wartezeit bis zum gemeinsamen Ende ableiten. Bei 30 Personen gibt es im Normalfall je einen eigenen Auftrag, davon 18 Bau- und zwölf kürzere Platzaufträge. Unterschiedliche Bearbeitungszeiten bleiben ein Risiko für R-23.

**Abgleich KI-045.** [1a93b02](https://github.com/MaxUhink/PUG-arcade-project/commit/1a93b0227b7c9a985bdc625f8e7dc7f35b83e229) ist der neue Projektbeitrag seit KI-044. Kein neuer PR seit #19, keine gemeldeten Workflow-Läufe zum Commit. Anmeldetest mit Testuhr, Regeltest sowie R-07, Plattformablauf und 36 Farbkombinationen bestanden. Die eigene Gegenprobe musste an das neue Prüfmerkmal angepasst werden. Stufe 4 erreicht mit Rechenweg 24 erfolgreiche Aufträge, der gesonderte Test in Stufe 2 null Zündungen ohne Begründung bei 18 Elementen. Nebel ist ab dem zweiten Atom bei mindestens drei Personen mit 50 Prozent Wahrscheinlichkeit aktiv. In drei Aufträgen sind null, ein oder zwei Störungen möglich. Keine Aussage über die Schwierigkeit für Menschen.
