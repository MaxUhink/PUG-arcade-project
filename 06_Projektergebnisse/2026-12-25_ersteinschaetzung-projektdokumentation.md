# PUG arcade: Ersteinschätzung der Projektdokumentation

- Datum: 25.12.2026
- Status: Entwurf
- Urheber: Claude, im Auftrag von Max
- Bearbeitungsstand: Version 1, 25.12.2026
- Geprüfter Stand: Commit `2733264`

Alle Beiträge sind Vorschläge und keine beschlossenen Änderungen.

Die Dokumentationsstruktur trägt und braucht keine weiteren Ordner. Es fehlen vor allem drei Dinge: ein aktueller Stand des vorhandenen Spiels, ein definierter Lernkern und prüfbare Mindestanforderungen. Einen kritischen Fehler (K1) habe ich nicht gefunden.

## Übersicht der Beiträge

Mehrwert, Aufwand und Sicherheit sind meine Einschätzung. Alle Empfehlungen sind Vorschläge, keine Beschlüsse.

| ID | Bezeichnung | Mehrwert | Aufwand | Sicherheit | Zielordner |
| --- | --- | --- | --- | --- | --- |
| K2-01 | Dokumentierter Spielstand ist überholt | hoch | gering | hoch | 03, 04 |
| D1-01 | Lernkern vor Spielmechanik festlegen | hoch | mittel | mittel | 01 |
| O1-01 | Mindestanforderungen prüfbar machen | hoch | gering | hoch | 04 |
| O1-02 | Raumkonzept vor Plattformoberfläche klären | hoch | mittel | hoch | 04 |
| O1-03 | Pilotspiel in der Roadmap vorziehen | hoch | gering | mittel | 05 |
| O2-01 | Vorhandene Klassentests nachdokumentieren | mittel | gering | hoch | 06 |
| O2-02 | Klassifizierungssystem im Repository verankern | mittel | gering | hoch | AGENTS.md |
| D2-01 | Unterrichtseinbettung in die Konzeptvorlage | mittel | gering | hoch | Vorlagen |
| K3-01 | Statusbegriffe uneinheitlich | gering | gering | hoch | AGENTS.md, Vorlagen |
| I1-01 | Rennen als Messlabor | hoch | mittel | gering | 02 |
| F-01 | Verhältnis der vier Repositories | hoch | gering | – | 08 |
| F-02 | Datenschutzfreigabe für das Hosting | hoch | mittel | – | 04, 08 |
| F-03 | Erstes Fach, Jahrgang und Lernziel | hoch | gering | – | 01 |
| F-04 | Ältestes iPad im Einsatz | hoch | gering | – | 04 |
| F-05 | Rechte an Porträt und Schullogo | mittel | gering | – | 04 |

## Projektverständnis und Rolle

PUG arcade soll aus einem funktionierenden Mehrspielerspiel eine Sammlung fachlicher Lernspiele für ganze Klassen auf Schul-iPads machen. Der schwierige Teil ist aus meiner Sicht nicht mehr das Echtzeitspiel, sondern der Schritt vom Spiel zum Lernspiel und vom Einzelspiel zur Plattform.

Ich prüfe die Überlegungen von Max und ChatGPT unabhängig, klassifiziere meine Beiträge und trenne Fakten von Einschätzungen. Entscheidungen trifft Max. Dokumente und Code ändere ich nur auf ausdrücklichen Auftrag.

## Repository-Struktur

Die Struktur ist vollständig und zweckmäßig. Alle in der Projektbeschreibung genannten Ordner sind vorhanden, und Ideen, Konzepte, Entscheidungen und Ergebnisse sind sauber getrennt. Inhaltlich sind die meisten Bereiche noch Gerüst, was zur ausgewiesenen Aufbauphase passt.

Weitere Ordner würde ich nicht anlegen. Für Datenschutz fehlt zwar ein fester Ort, dafür genügt eine einzelne Datei in `04_Technik`. Der nächste Gewinn entsteht durch Inhalt, nicht durch mehr Struktur.

## Lücken und Vorschläge im Einzelnen

### K2-01 Dokumentierter Spielstand ist überholt

- **Bezug:** `03_Spielkonzepte/Ustinov-Rennen-3D.md`, `04_Technik/README.md`, E-001
- **Feststellung:** Die Dokumentation verweist für Code nur auf `PUG-arcade`. Dieses Repository ist leer. Das Spiel liegt in `PUG-race` (Version 1.0.0 vom 24.12.2026), dazu kommen die Vorläufer `ustinov-race` und `ustinov-race-3d`. Keines davon wird genannt.
- **Begründung:** Wer nur die Wissensbasis liest, auch eine KI, plant am tatsächlichen Stand vorbei. Unerwähnt bleiben etwa Team-Rennen, Staffel, Fußball, Übungsplatz, der Schulnetztest und die Lehrkraftanleitung.
- **Empfehlung:** Im Spielkonzept auf `PUG-race` und dessen `docs/` verlinken und den Funktionsstand kurz zusammenfassen. Nicht kopieren, sonst veraltet er erneut.

### D1-01 Lernkern vor Spielmechanik festlegen

- **Bezug:** `01_Vision`, Idee „Quiz-Rennen“ in `02_Ideensammlung`
- **Feststellung:** Die Vision will Lernziele und Motivation verbinden, sagt aber nicht, wie. In der Dokumentation und Oberfläche von `PUG-race` habe ich keine fachlichen Lerninhalte gefunden.
- **Begründung:** Unterbrechen Fragen das Rennen nur, wird Lernen zur Hürde vor dem Spaß. In einer [Studie von Habgood und Ainsworth](https://nottingham-repository.worktribe.com/output/23577510/motivating-children-to-learn-effectively-exploring-the-value-of-intrinsic-integration-in-educational-games) lernten Kinder mehr, wenn der Inhalt in der Spielmechanik selbst steckte. In freier Zeit spielten sie diese Fassung etwa siebenmal so lange. Die Studie betraf Mathematik bei 7- bis 11-Jährigen mit kleinen Gruppen (58 und 16 Kinder), sie ist also nur ein Hinweis.
- **Zusätzliches Risiko:** Geben richtige Antworten Tempo, fahren die Stärkeren davon und die Schwächeren üben unter Druck.
- **Empfehlung:** Einen Prüfsatz in die Vision aufnehmen: „Welche fachliche Handlung führt das Kind im Spiel aus, und wird es im Spiel besser, weil es fachlich besser wird?“ Reine Motivations- oder Teamspiele bleiben möglich, werden aber so benannt.

### O1-01 Mindestanforderungen prüfbar machen

- **Bezug:** `01_Vision`, `04_Technik`
- **Feststellung:** „Ältere iPads“, „gute Leistung“ und „geringer Einrichtungsaufwand“ haben keine Messgrenze.
- **Begründung:** Ohne Grenze lässt sich weder ein Test bestehen noch eine Technik auswählen. `PUG-race` setzt bereits iPadOS 16.4 voraus. Das iPad Air 2 und das iPad mini 4 stehen [nicht auf Apples Liste für iPadOS 16](https://support.apple.com/guide/ipad/supported-models-ipad213a25b2/16.0/ipados/16.0).
- **Empfehlung:** Fünf Werte festlegen: ältestes Gerät, Mindestbildrate, Zeit bis alle beigetreten sind, Gruppengröße und Verhalten bei WLAN-Ausfall. Als Diskussionswert für die Bildrate eignen sich 30 Bilder pro Sekunde, die auch die Lehrkraftanleitung als flüssig nennt.

### O1-02 Raumkonzept vor Plattformoberfläche klären

- **Bezug:** Architekturfragen in `04_Technik`, Ziel „parallele Lerngruppen“
- **Feststellung:** Der Server von `PUG-race` erzeugt genau einen Raum mit höchstens 40 Personen und einem gemeinsamen Lehrkraft-Passwort. Zwei Klassen gleichzeitig landen in derselben Lobby.
- **Begründung:** Raumcodes und Lehrkraftrechte betreffen Server, Lobby und jedes weitere Spiel. Nachträglich wird das teuer.
- **Empfehlung:** Zuerst entscheiden, ob parallele Gruppen zur ersten Version gehören. Falls nicht, genügt vorerst ein zweiter Serverdienst je Gruppe. Das ist einfacher, skaliert aber schlecht.

### O1-03 Pilotspiel in der Roadmap vorziehen

- **Bezug:** `05_Projektplanung`
- **Feststellung:** Design (Etappe 3) und Architektur (Etappe 4) kommen vor dem Pilotspiel (Etappe 5). Etappen haben keine Abschlusskriterien.
- **Begründung:** Welche gemeinsamen Bausteine eine Plattform braucht, zeigt sich verlässlich erst an einem zweiten, fachlichen Spiel. Bis dahin sind Startseite und Spielauswahl weitgehend geraten.
- **Empfehlung:** Nach der Vision zuerst das Konzept des Pilotspiels schreiben und daraus Design und Technik ableiten. Je Etappe ein Abschlusskriterium ergänzen. Nachteil: Die Plattform wird später sichtbar.

### O2-01 Vorhandene Klassentests nachdokumentieren

- **Bezug:** `06_Projektergebnisse`
- **Feststellung:** Das Änderungsprotokoll von `PUG-race` nennt Klassentests und einen iPad-Test im Dezember 2026. Die Technikdokumentation enthält Ladezeiten und einen Test mit 30 simulierten Fahrern. Ein Bericht mit Gerätemodellen, Gruppengröße und Beobachtungen liegt nicht vor.
- **Begründung:** Das sind die einzigen Praxiserfahrungen des Projekts, und die Erinnerung verblasst.
- **Empfehlung:** Einen kurzen Bericht nach Vorlage anlegen, Erinnertes als solches kennzeichnen. Simulierte Last ersetzt keinen Test mit 30 echten iPads im Schul-WLAN.

### O2-02 Klassifizierungssystem im Repository verankern

- **Bezug:** `AGENTS.md`
- **Feststellung:** Die Kategorien K, D, O, I und F stehen nur im Chat-Auftrag.
- **Begründung:** Andere KI-Agenten kennen sie sonst nicht, und IDs werden doppelt vergeben.
- **Empfehlung:** Das System kurz in `AGENTS.md` aufnehmen und angenommene Beiträge als GitHub Issue führen. Das README sieht Issues bereits vor, bisher gibt es keine.

### D2-01 Unterrichtseinbettung in die Konzeptvorlage

- **Bezug:** `Vorlagen/Spielkonzept.md`
- **Feststellung:** Lernziel und Differenzierung sind enthalten. Es fehlen Lehrplanbezug, Unterrichtsphase und Sicherung nach dem Spiel.
- **Begründung:** Ob ein Spiel in eine Stunde passt, entscheidet sich an Einstieg, Übung oder Wiederholung und an der Auswertung danach.
- **Empfehlung:** Drei Zeilen ergänzen: Kernlehrplanbezug, Phase mit Zeitbedarf, Auswertung im Plenum.

### K3-01 Statusbegriffe uneinheitlich

- **Bezug:** `AGENTS.md`, `Vorlagen/Entscheidung.md`, `05_Projektplanung`, `07_Design/Mockups`
- **Feststellung:** `AGENTS.md` definiert sechs Statusbegriffe. Verwendet werden zusätzlich „Vorschlag“, „Offen“, „Geplant“, „Initialisiert“ und „Inspiration“.
- **Begründung:** Gerade die Grenze zwischen Vorschlag und Beschluss soll eindeutig sein.
- **Empfehlung:** „Vorschlag“ für Entscheidungen definieren und für Aufgaben eine eigene kurze Statusreihe festlegen.

### I1-01 Rennen als Messlabor

- **Bezug:** `PUG-race`, `02_Ideensammlung`
- **Idee:** Kinder werten ihre eigene Fahrt aus, zum Beispiel als Weg-Zeit-Diagramm, Durchschnittstempo oder Bremsweg. Danach planen sie die nächste Runde anhand der Daten.
- **Begründung:** Der Fachinhalt steckt hier im Fahren selbst und erfüllt den Prüfsatz aus D1-01. Position und Tempo überträgt das Spiel bereits 15-mal pro Sekunde.
- **Grenzen:** Die Idee passt nur zu Mathematik oder Physik. Die Spielphysik ist vereinfacht, und eine Auswertungsansicht müsste neu entstehen.

### Offene Fragen

- **F-01 Verhältnis der vier Repositories:** Wird `PUG-race` das erste Modul in `PUG-arcade`, oder bleibt es eigenständig und wird nur verlinkt? Verlinken ist schnell und risikoarm, ein gemeinsames Repository erleichtert geteilte Lobby und Räume.
- **F-02 Datenschutzfreigabe für das Hosting:** Das Spiel läuft beim US-Anbieter Render und verarbeitet eingegebene Namen und IP-Adressen, wenn auch ohne Datenbank. Liegt eine Abstimmung mit der Schulleitung vor? Sie [trägt in NRW die Verantwortung](https://www.schulministerium.nrw/fragen-und-antworten-zum-datenschutz) für den Datenschutz. In `render.yaml` ist keine Region gesetzt. Dann gilt laut [Render](https://render.com/docs/blueprint-spec) der Standard Oregon, und die Region ist nachträglich nicht änderbar. Bitte im Dashboard prüfen, ob dort eine andere steht. Dies ist keine Rechtsberatung.
- **F-03 Erstes Fach, Jahrgang und Lernziel:** Davon hängen Pilotspiel, Schwierigkeit und Gestaltung ab. Welche Stunde würdest du selbst als erste damit unterrichten?
- **F-04 Ältestes iPad im Einsatz:** Welches Modell und welche iPadOS-Version sind das schwächste Gerät, das funktionieren muss?
- **F-05 Rechte an Porträt und Schullogo:** `docs/RECHTE.md` in `PUG-race` führt beide als ungeklärt, sie sind aber öffentlich abrufbar. Lässt sich die Herkunft des Porträts nicht belegen, wäre ein Austausch der schnellste Weg.

## Empfohlene nächste Schritte

1. **Ist-Stand nachtragen:** `PUG-race` verlinken und die Klassentests festhalten (K2-01, O2-01).
2. **Rahmen klären:** Fach, Jahrgang, ältestes iPad und Datenschutzweg beantworten (F-02 bis F-04).
3. **Vision schärfen:** Prüfsatz zum Lernkern und fünf messbare Mindestanforderungen beschließen (D1-01, O1-01).
4. **Ein Pilotspiel konzipieren:** zwei bis drei Ideen am Prüfsatz vergleichen, eine nach Vorlage ausarbeiten (O1-03, D2-01).
5. **Architektur entscheiden:** Repositories und Raumkonzept anhand dieses Pilotspiels festlegen (F-01, O1-02).

Das visuelle Design der Plattform kann nach Schritt 4 beginnen. Referenzbilder lassen sich jederzeit nebenbei sammeln.

## Zusammenfassung

1. **Zwingend zu korrigieren:** K2-01. K3-01 ist ein kleiner Fehler und kann mitlaufen.
2. **Für die aktuelle Phase empfohlen:** D1-01, O1-01, O1-03, O2-01, O2-02, D2-01
3. **Für eine spätere Phase sinnvoll:** O1-02, sobald das Pilotspiel feststeht
4. **Als Idee festzuhalten:** I1-01
5. **Noch zu klären:** F-01 bis F-05
6. **Unverändert beibehalten:**
   - Trennung von Dokumentation und Code
   - ehrliche Kennzeichnung ungeprüfter Aussagen
   - Regeln zu Bildrechten und Schülerdaten
   - Vorlage für Testberichte mit Geräten, Netz und Commit
   - datensparsamer Ansatz ohne Konten und Datenbank in `PUG-race`

**Größter Einfluss auf das Gesamtprojekt:** D1-01 entscheidet, ob eine Lernplattform oder eine Spielesammlung entsteht. F-02 entscheidet, ob sie im Unterricht eingesetzt werden darf. F-03 löst die meisten übrigen offenen Punkte.

## Geprüfte Grundlage

- **[PUG-arcade-project](https://github.com/MaxUhink/PUG-arcade-project):** alle 22 Dateien gelesen, Stand `2733264`
- **[PUG-arcade](https://github.com/MaxUhink/PUG-arcade):** leer, keine Commits
- **[PUG-race](https://github.com/MaxUhink/PUG-race):** README, Änderungsprotokoll und die meisten Anleitungen gelesen, Server-Code gezielt zu Räumen, Grenzen und Hosting geprüft, Stand `c9760e8`
- **[ustinov-race-3d](https://github.com/MaxUhink/ustinov-race-3d) und [ustinov-race](https://github.com/MaxUhink/ustinov-race):** Verlauf und Dateilisten, bei der 3D-Fassung auch das README

Ich habe das Spiel weder gestartet noch auf einem iPad getestet. Angaben zu Tempo und Last stammen aus der Projektdokumentation. Die Studie zu D1-01 kenne ich hier nur aus ihrer Zusammenfassung.
