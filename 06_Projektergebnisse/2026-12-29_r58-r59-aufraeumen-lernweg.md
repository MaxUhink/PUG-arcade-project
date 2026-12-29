# R-58 und R-59 · Aufräumen und Lernweg

29.12.2026 · 03:28 Uhr (Europe/Berlin) · Claude im Auftrag von Max · Version 1 · Status: umgesetzt, iPad-Test und Deploy offen

Grundlage: [Plan](../05_Projektplanung/2026-12-29_plan-nach-gesamtpruefung.md), Schritte 3 und 4. Die Nummern beziehen sich auf die [Gesamtprüfung R-53](2026-12-28_fable-gesamtpruefung.md).

| Befund | Änderung |
|---|---|
| 4 Logo und Datenschutz | [Entscheidungsvorlage](2026-12-29_entscheidungsvorlage-schule.md) mit fünf Fragen, [Datenschutz-Vorlage](2026-12-26_datenschutz-vorlage.md) auf aktuellem Stand |
| 7 Mindestversion | Auf zu alten Geräten erscheint „Dieses Gerät braucht ein Update“ statt einer halb funktionierenden Seite. Grenze iPadOS 15.4, „Trotzdem versuchen“ ist möglich |
| 10 Roadmap | Offene Arbeit und fertige Prototypen getrennt, Doppelzeilen zusammengeführt |
| 12 Themendatei | Spalte mit nie gebauten Spielen durch die tatsächlichen Fundorte ersetzt |
| 13 Missverständliche Antworten | In P-12d und P-16d waren falsche Antworten für sich genommen wahr. Sie sind jetzt eindeutig falsch. In der Sternenschmiede ebenso beim neutralen Atom |
| 14 Bohr | Schalendreher und Modellstudio sagen, dass feste Kreisbahnen heute überholt sind |
| Bildnachweise | 36 Fotos mit Link zur Originalseite und zum Lizenztext, Bearbeitung genannt |
| Lernweg (R-59) | Vier Stationen mit Leitfrage in Demo, Solo und Lehrkraftseite |

**Abweichung zu Befund 13.** In der Sternenschmiede bleiben die übrigen Antworten wahre Tatsachen. Dort ist gefragt, welche Tatsache die Entscheidung begründet. Das ist Absicht.

## Lernweg

1. Teilchen kennenlernen: Elementrennen
2. Ins Atom schauen: Kernradar, Modellstudio
3. Ordnung verstehen: Schalendreher, Periodensystem, Atomwerft
4. Wissen anwenden: Sternenschmiede, Labor-Expedition, Schatzkammer

Das ist eine begründete Annahme aus den Lernzielen, keine erprobte Reihenfolge. Elementrennen steht vorn, weil Kernradar und Modellstudio Protonen und Elektronen voraussetzen.

## Kurzbericht

- **Design:** Weiße Lesefläche, Petrol als Linie je Station, Überschriften in Bitter. Die erste Fassung hatte dunkle Titel auf dem Farbverlauf, das fiel im Bild auf und ist behoben.
- **Touch:** Kacheln und Links mindestens 44 px, auch in den Bildnachweisen. Text auf den Übersichten ab 17 px. Geprüft bei 810 × 1080, 1080 × 810 und 390 × 844 ohne Querscrollen.

## Prüfung

Alle 53 Prüfungen sind lokal bestanden (Chromium, simulierte Geräte; `test_atomwerft.py` mit fest angegebenem Browserpfad, weil der Python-Browser in meiner Umgebung fehlt), darunter neu [test_r58.mjs](tests/test_r58.mjs). Der [Übersichtstest](../07_Design/Mockups/plattform/test-uebersicht.mjs) prüft zusätzlich Reihenfolge und Vollständigkeit des Lernwegs.

Die Gerätemeldung wurde mit einer entfernten Browserfunktion in Chromium simuliert, nicht auf einem alten iPad. Safari, echtes iPad und Schulnetz sind ungeprüft.

## Nachtrag R-62 · 03:50 Uhr · Claude

Umgesetzt nach der [Gegenprüfung R-61](2026-12-29_r61-gegenpruefung-lernweg-schule.md) von ChatGPT.

- **Boxenstopps im Elementrennen:** Der Befund stimmt. Der erste Stopp konnte nach der zweiten Schale fragen, bevor sie voll war. Im Rennen mit Zielanzeige fragt jeder der vier Stopps jetzt nur, was Startkarten, Etappenkarten und Teilchenwaage bis dahin gezeigt haben (19, 14, 17 und 21 Fragen, nach der Stichprobe in KI-115 ohne P-17f und P-22c). Auch ein zweiter Versuch hält sich daran. Ich habe jede Frage einzeln zugeordnet statt ganzer Lernziele. Rätsel- und Profi-Rennen behalten die breite Auswahl.
- **Folge davon:** Elementfamilien kommen im Grundmodus kaum noch vor, weil das Rennen ihre Namen nicht einführt. Das übernehmen Periodensystem und Atomwerft.
- **Sternenschmiede:** Statt „Warum steht das Atom in der 3. Periode?“ heißt es „Woran erkennst du im Schalenbild die 3. Periode?“. Damit ist nur eine Antwort richtig.
- **Lehrkraftseite:** Schalendreher steht vor dem Klassenlabor. Station 4 nennt den Weg zur Labor-Expedition.
- **Schulunterlagen:** Löschwege, Raum-PIN und Einsatzbedingung genauer, Lernpass und Laborprotokoll ergänzt.

**Kurzbericht:** Kein neues Design. Der Hinweis ist Text mit 18 px, keine neuen Touchflächen. Zuordnung der Fragen am Schreibtisch, nicht mit Lernenden erprobt.
