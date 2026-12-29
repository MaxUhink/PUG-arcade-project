# Quizfragen

**Entwurf · Version 1 · 25.12.2026 · 17:16 Uhr (Europe/Berlin) · Claude, im Auftrag von Max**

**Version 2 · 25.12.2026 · 17:25 Uhr (Europe/Berlin) · ChatGPT · Entwurf**

**Version 3 · 25.12.2026 · 17:31 Uhr (Europe/Berlin) · Claude · Entwurf** · Vorgaben von Max zu Periodensystem, Isotopen, Mol und Quiz Academy

**Version 4 · 25.12.2026 · 17:34 Uhr (Europe/Berlin) · ChatGPT · Entwurf** · Hilfsblatt mit den Aufgaben abgeglichen, neue Übung zur Orientierung in der Periode.

Pro Unterrichtsthema gibt es hier **eine Datei** mit dem Fragenpool für die Spiele und den 22 Fragen der Lernzielkontrolle. Sie wächst mit den Spielen mit.

| Thema | Datei | Pool | Kontrolle | Status |
|---|---|---|---|---|
| Atombau und Periodensystem, Klasse 8 | [chemie-8_atombau-periodensystem.md](chemie-8_atombau-periodensystem.md) | 136, dazu 10 Zusatzfragen | 22 | v5, 29.12.2026 |

**Öffentlich lesbar:** Laut Max beziehen sich die vorhandenen 22 Kontrollfragen auf die letzte Kontrolle. Die Fragen, Lösungen und Importdateien dürfen öffentlich bleiben; ebenso der Übungspool und frühere Kontrollen anderer Themen. Max entscheidet über die Auswahl für künftig benotete Kontrollen ([E-002](../08_Entscheidungen/E-002-lernzielkontrolle.md), Klarstellung vom 26.12.2026).

## Kontrolle in Quiz Academy anlegen

Max führt die Kontrolle in Quiz Academy als **Examen** durch, nicht als Live-Quiz. Fertige Importdateien liegen in [quizacademy_chemie-8_atombau](quizacademy_chemie-8_atombau):

| Datei | Inhalt | Verwendung |
|---|---|---|
| `kontrolle.xlsx` / `.csv` | 22 Kontrollfragen | Examen |
| `uebung.xlsx` / `.csv` | 136 Poolfragen mit Erklärungen | freiwillige Übung im Kurs |

1. In Quiz Academy auf „+“ und „Aus CSV importieren“ gehen.
2. Die Excel-Datei öffnen, alles kopieren und in die erste Zelle einfügen. Die Kopfzeile nicht ändern.
3. Mischen der Fragen einschalten. Jede Frage zählt im Standard einen Punkt.
4. Das [Periodensystem ohne Namen](periodensystem-kontrolle.pdf) austeilen.

Die Spalten entsprechen der [offiziellen Vorlage](https://quizacademy.de/akademie/inhalte-importieren/). Ein echter Import wurde noch nicht getestet. Die Spalte „Source“ enthält die Kennung und wird Lernenden laut Anbieter nicht gezeigt.

Nach jeder Änderung an den Fragen neu erzeugen:

```
python3 quizacademy_export.py chemie-8_atombau-periodensystem.md quizacademy_chemie-8_atombau
python3 pruefe_stand.py
```

[Gesamtprüfung](pruefe_stand.py) benötigt openpyxl und prüft alle Spiele mit Fragenpool sowie alle vier Importdateien gegen die Themendatei. Damit werden auch veraltete Tabellen erkannt. Die historische Rennversion 2 ist kein aktueller Übungsstand.

## Fragen ergänzen oder ändern

1. Zu jedem Lernziel gibt es genau eine Kontrollfrage und mindestens drei Poolfragen. Eine davon ist ihr Zwilling mit gleichem Denkschritt und gleichem Niveau.
2. Vier Antworten, genau eine richtig. Falsche Antworten sollen typische Irrtümer aufgreifen. Keine Scherzantworten in der Kontrolle, kein „alle Antworten sind richtig“.
3. Die richtige Antwort darf nicht durch ihre Länge auffallen.
4. Kurze Sätze, ein Gedanke pro Frage, Verneinungen vermeiden.
5. Neue Fragen bekommen eine neue Kennung. Vorhandene Kennungen nicht neu vergeben, weil Spiele darauf verweisen.
6. Änderungen unten in der Themendatei mit Datum und Name eintragen.
7. Danach prüfen und den Pool für Spiele ausgeben:

```
python3 pruefe_fragen.py chemie-8_atombau-periodensystem.md pool.json
```

Das Programm prüft nur die Form. Ob eine Frage fachlich stimmt, muss ein Mensch entscheiden.

## So kommen Fragen in die Spiele

**Grundregeln**

- **Fragen kommen an natürlichen Pausen**, nicht mitten in einer schnellen Bewegung. Zeit und Gegner stehen still. Sonst gewinnt, wer schneller liest.
- **Antworten muss man, richtig antworten nicht.** Wer falsch liegt, liest eine kurze Erklärung und spielt weiter, nur ohne Bonus. Niemand bleibt hängen.
- **Zwei Versuche** (R-54). Nach dem ersten Fehler bleiben drei Antworten, die Hilfe ist offen erreichbar, die Lösung noch nicht sichtbar. Nach dem zweiten Versuch folgen Auflösung und Erklärung. Für Bonus, Wiedervorlage und Nachweis zählt nur die erste Antwort. Das eigene Quiz der Labor-Expedition folgt derselben Regel. Die zweite Wahl ändert die Erstversuchswertung nicht.
- **Falsches kommt wieder**, später und mit einer anderen Frage zum selben Lernziel.
- **Die Frage passt zu dem, was gerade geschah.** Beim Rennen geht es um Teilchen, beim Kernradar um den Streuversuch.
- **Das Periodensystem ist bei jeder Frage aufklappbar**, ohne Elementnamen, wie in der Kontrolle.
- **Zusatzfragen** (18 Isotope, 24 Mol) kommen nicht in die Spiele.
- **Alle 22 Lernziele sind im Übungsmenü erreichbar**, auch ohne gut zu spielen.
- **Speicherung** · Die folgenden Angaben gelten für eigenständige HTML-Dateien. In der gehosteten Plattform sind Klassendaten und Spielwerte nach Raumschluss flüchtig (R-14). In der Atomwerft bleiben Spielstände im Arbeitsspeicher. Das Elementrennen merkt sich bei verfügbarem Browserspeicher die Bestzeit und Nummern zuletzt richtig beantworteter Lernziele auf dem Gerät. Im Menü löschbar. Kein Export von Lerndaten. Schalendreher und Kernradar merken sich den Punkterekord. Alle vier Spiele merken sich den Schalter „Einfache Sprache“.
- **Einfache Sprache** · Die Quizfragen behalten ihren Wortlaut (Entscheidung von Max, 26.12.2026). Vereinfacht sind nur die Texte darum herum, und die Hilfe öffnet sich von selbst.

| Spiel | Wann kommt die Frage? | Was bringt die richtige Antwort? | Lernziele |
|---|---|---|---|
| [Labor-Expedition 0.4](../07_Design/Mockups/Labor-Expedition.html) (Solo und Tischteam, 27.12.2026, ChatGPT) | zwei Fragen nach Auswertung der Flammenfärbung | Rückmeldung, Fall bleibt abschließbar | 04 (P-04a), 22 (P-22e); PSE-Hilfe/Schatz/Wiederholung noch offen |
| [Elementrennen v5](../07_Design/Mockups/Elementrennen.html) (**eingebaut**) | Boxenstopp nach jedem zweiten Atom, die Uhr steht | fünf Sekunden Turbo | 01, 02, 04, 12–17, 19–23 |
| [Schalendreher](../07_Design/Mockups/Schalendreher.html) (eingebaut) | wenn eine Schale voll ist, sonst zwischen zwei Aufträgen | zehn Sekunden Zeitlupe | 01, 15, 19–22 |
| [Klassenlabor](../07_Design/Mockups/Schalendreher.html) (R-24) | vor Auftrag 1, 3, 5 usw., bei Fehler erneut dasselbe Ziel bevorzugt | zehn Sekunden Zeitlupe oder Tipp bei „Orten“ | Bauen 15, 19 · Orten und Ableiten 02, 20, 21 |
| [Kernradar](../07_Design/Mockups/Kernradar.html) (eingebaut) | „Messgerät eichen“ vor Level 2 bis 5 | ein zusätzlicher Schuss, vor Level 5 50 Punkte | 09–11 |
| [Modellstudio](../07_Design/Mockups/Modellstudio.html) (**eingebaut**) | nach jedem Saal und nach dem dritten Besuch | ein Tipp für das Team | 09–11, 12 |
| Elementlinge | bevor ein Ei schlüpft | ein Hinweis auf den fehlenden Elementling | 03–08, 22 |
| Elementhotel | Zimmertelefon zwischen zwei Schichten | die Warteschlange beruhigt sich | 02–04, 21 |
| Das falsche Atom | Gruppenfrage vor der Abstimmung, alle beraten gemeinsam | eine weitere wahre Aussage wird gezeigt | 20, 22 |
| [Frachtflug](../07_Design/Mockups/Atomwerft.html) (**eingebaut**) | nach Flug 2 und 4 | nächster Fehler kostet keinen Stern | 12–17, 23 |
| Dock 18 (**eingebaut**) | nach Landung 2, 5 und 7 | Schutzschild für den nächsten Fehler | 01, 02, 04, 19–22 |
| Funkschatten (**eingebaut**) | nach Paar 2 und 4, gemeinsam | eine weitere Karte bis zum ersten Tipp aufdecken | 04–07, 22 |
| [Sternenschmiede](../07_Design/Mockups/Sternenschmiede.html) | geplant nach jedem zweiten Atom; bisher nur Basisrunde im Menü | ein kostenloser Zündversuch | 02, 04, 12, 14–17, 19–22 |
| Karten- und Papierspiele | eine Frage nach jeder Runde | erster Zug in der nächsten Runde | je nach Spiel |

**Geprüfte Alternative für das Rennen:** vier Tore mit A, B, C und D, durch die man fährt. Das sieht gut aus, zwingt aber zum Lesen bei voller Fahrt. Denkbar wäre es, wenn das Auto vor den Toren anhält, bis man bereit ist.

## Die aktuelle Fassung in die Spiele übernehmen

Die [Themendatei](chemie-8_atombau-periodensystem.md) bleibt die gemeinsame Quelle. Teil 1 enthält die Übungen. Teil 2 enthält die laut Max zur letzten Kontrolle gehörenden, ausdrücklich zur öffentlichen Dokumentation freigegebenen Fragen. Für eine künftig benotete Kontrolle trifft Max die Auswahl. Die letzte Spalte weist jeder Kontrollfrage eine konkrete Parallelaufgabe zu. Für eine neue Variante den Denkschritt, das Niveau und die Erklärung prüfen. Lernziele 19 und 22 prüfen unterschiedliche Begründungen für Zeile und Spalte. Eine zufällige Spielrunde allein garantiert keine vollständige Vorbereitung.

Für die Übernahme im Ordner `09_Quizfragen` ausführen und die Änderungen an den HTML-Dateien gemeinsam mit der Themendatei prüfen.

```sh
python3 aktualisiere_spiele.py
python3 aktualisiere_spiele.py --check
```

[Das Skript](aktualisiere_spiele.py) nutzt Claudes [Vorprüfung](pruefe_fragen.py). Es prüft außerdem die Ziele 01–17 und 19–23, Abschnittsgrenzen und die Zuordnung zur Basisrunde. Für fünf Spiele (Atomwerft, Elementrennen, Schalendreher, Kernradar, Sternenschmiede) übernimmt es nur die Übungsdatensätze und eine nach Ziel sortierte Liste der 22 Übungs-IDs. Keine Kontrolltexte oder Kontrolllösungen. Der Vergleich erkennt wörtliche Übereinstimmungen, keine sinngleichen Aufgaben oder fachlichen Fehler. Bei neuen Zielnummern auch die Spielanlässe und Menüs anpassen.

## Warum diese Spielpausen?

Beim Elementrennen sitzt der Boxenstopp nach Atom 2, 4, 6 und 8. Die vier Abschnitte greifen nacheinander Teilchen und Neutralität, Kern und Masse, Periodenwechsel und Familien auf. Nach einer falschen Antwort hat die Wiederholung Vorrang vor dem nächsten Abschnitt. Die Uhr steht auch während des Feedbacks. Wer beim letzten Stopp falsch liegt, erhält im Ziel eine neue Variante. Eine richtige Antwort gibt fünf Sekunden Turbo. Ohne Quizbonus fährt das Auto regulär weiter.

In der [Atomwerft](../03_Spielkonzepte/Atomwerft.md) passt ein gemeinsamer Kartenvorteil zum Paarspiel. Bei einem Flug wäre ein Lesetempo-Bonus unfair. Darum liegt die Frage zwischen zwei Flügen. Alle fünf Spiele haben eine Basisrunde mit 22 gezielten Übungsvarianten, seit 26.12.2026 in zwei Teilen mit je 11 Fragen (Periodensystem, Atombau). Weder ein gewonnener Lauf noch ein Häkchen im Menü belegt die Beherrschung eines Lernziels.

## Stand der Prüfung

Dieser Abschnitt ist der Verlauf vom 25.12.2026. Prüfungen der aktuellen Fassungen stehen im [Mockup-Katalog](../07_Design/Mockups/README.md).

ChatGPT hat die Logik der neuen Fassungen in Node.js mit simulierter Oberfläche geprüft. Pro Spiel der Atomwerft liefen 60 Serien, im Rennen 40 Fahrten mit je vier Boxenstopps. Geprüft wurden auch alle 132 Übungsaufgaben mit richtiger und falscher Antwort in der Atomwerft, beide Basisrunden, die Fehlerwiederholung im Ziel und der Turbo. Das sind keine Unterrichts- oder iPad-Tests. Für die neuen Versionen liegt kein echter Browsertest vor.

**Browserprüfung, Claude, 25.12.2026, 17:31 Uhr:** Elementrennen v4 und Atomwerft liefen in Chromium bei 1180 × 820 und 390 × 800 vollständig durch, mit Quizpausen, Basisrunde und allen 22 Lernzielen. Keine Fehler, keine Netzanfragen. Safari und echte iPads sind ungeprüft.

**Abgleich · 25.12.2026 · 17:34 Uhr · ChatGPT · Entwurf v4.** Die Simulation in Node.js lief für alle 136 Aufgaben mit richtiger und falscher Antwort in der Atomwerft, je 60 Serien ihrer drei Spiele und 40 Rennen samt Quizstopps. Die 22 Basisaufgaben beider Spiele und die vier Importdateien stimmen mit der Quelle überein. Kein Testimport in Quiz Academy und kein Test auf einem Schul-iPad. Die Chromium-Prüfung oben betrifft den Vorgängerstand.


**R-32 · 27.12.2026 · ChatGPT:** Zwei vorhandene Poolfragen werden im lokalen Prototyp wörtlich genutzt; noch keine Generator-Anbindung. Die Flammenfärbung dient als Forschungsanlass, keine zusätzliche verbindliche Kontrollfrage. Kein Eingriff in die Themendatei oder Importdateien.

**R-35 · 27.12.2026, 04:03 Uhr · ChatGPT.** Der Generator prüft jetzt auch den Labor-Build und gleicht die beiden im Regelmodul hinterlegten Fragen einschließlich Antworten und Lösung mit dem Pool ab. Im Element-Detektiv folgt auf Fall 1 eine Transferfrage aus P-01d/e. Das Freie Dock ergänzt die vorhandenen Übungen zu 01, 14–17 und 19–21 durch einen Modellvergleich ohne weitere Wertung. Keine Änderungen an Kontrollfragen oder Importdateien.
