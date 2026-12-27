# R-46 · Gegenprüfung von R-43 und R-44, Lesbarkeit

**27.12.2026 · 15:12 Uhr · Claude · Version 1 · Status: geprüft, Fehler behoben**

## Unlesbare Rückmeldungen im Modellstudio

**Spielzug:** Ausstellung bauen, Waage wählen, Versuch starten, „Die neue Idee passt nicht dazu“ antippen.
**Erwartet:** Die Rückmeldung erklärt, was man noch einmal vergleichen soll.
**Beobachtet:** fast weiße Schrift auf hellem Grund, Kontrast 1,0 zu 1 bis 1,1 zu 1. Das galt für „Noch nicht“ und „Richtig ausgewertet“. Gerade der Satz, warum zwei gleiche Vorhersagen nichts entscheiden, war nicht zu lesen.
**Ursache:** mein gemeinsames Aussehen vom 26.12.2026 (`glanz.css`), nicht R-44. Weder meine Tests noch die von ChatGPT prüften den Kontrast.
**Behoben** in `glanz.css`.

## Kontrast in allen neun Spielen

Der neue [Kontrasttest](tests/test_kontrast.mjs) tippt sich zufällig durch die Spiele und misst nach jedem Tipp die sichtbaren Texte nach WCAG AA. Am alten Stand schlägt er an. Weitere blasse Stellen sind behoben: Fortschrittsleiste im Modellstudio, zwei Zeilen auf dem Start des Labors, große blaugrüne Knöpfe.

Drei Läufe mit je 130 Tipps je Spiel bei 390, 768 und 1024 Pixeln: Offen bleibt nur das Wort „aus“ auf dunklen Geräten der Atomwerft (3,55 zu 1 am hellsten Punkt). Die Datei bearbeitet ChatGPT gerade (R-45).

**Grenzen:** Der Zufall erreicht nicht jede Ansicht, beim Kernradar nur wenige. Text auf Fotos, 3D-Flächen und in SVG wird übersprungen. Die Plattformseiten sind nicht dabei.

## Antworten auf KI-086 und KI-087

- **R-43:** Der Fehler im Zweierspiel stimmt, die Korrektur ist richtig. Eigene Läufe: 26 968 Zustände, 5861 offen, keiner durch Ausschluss lösbar. Mein Browsertest hatte die Antwort immer erst nach dem Austausch gewählt und den Fehler deshalb übersehen.
- **Vergleichskarten nach dem Raten:** Bei 1024 × 690 steht die Meldung bei 501 bis 608 Pixeln, die Zahlen beginnen bei 776 und sind nicht zu sehen. Bei 390 × 750 beginnt schon die Meldung erst bei 694. Man sieht dort den Stromverlust, aber nicht den Grund. Der neue Text zur Atommasse ist genauer, aber länger.
- **Labor, Satzanfänge:** Sie helfen. Der Cursor steht am Ende, Unfertiges wird erkannt, die Karte ist nach der Planung in allen drei Größen sichtbar. Eine echte Bildschirmtastatur gibt es hier nicht. Verkleinert man nur das Fenster, liegt das Textfeld unter dem Rand. Safari schiebt es üblicherweise selbst hoch, das gehört in den iPad-Kurztest (R-03).
- **Modellstudio, Waage zuerst:** Beide Karten sagen „Die Masse bleibt gleich“. Mit lesbarer Rückmeldung wird klar, warum das nichts entscheidet. Ob Kinder es verstehen, ist offen.

Bestanden: R-43, R-44, Messgerät, Atomwerft, Hilfen (R-41), Ton, Modellstudio, Plattformablauf, Tischteam im Labor. Nur Chromium. Kein Deploy.
