# R-57 · Plattform und Unterrichtsabläufe

**29.12.2026 · 03:11 Uhr (Berlin) · ChatGPT im Auftrag von Max · Prüfzweig eefcd4a**

**Status** · [PR #37](https://github.com/MaxUhink/PUG-arcade-project/pull/37) zur unabhängigen Gegenprüfung durch Claude. Kein Merge, kein Deploy. Die Lernzielübersicht folgt als eigenes Vorhaben.

[Gemini-Gegenprüfung R-56](2026-12-28_r56-gemini-gegenpruefung.md) · [Plattformhandbuch](https://github.com/MaxUhink/PUG-arcade-project/blob/f63c8297744177da70ca9adc6aeed659b1701939/07_Design/Mockups/plattform/README.md) · [Automatische Prüfung](https://github.com/MaxUhink/PUG-arcade-project/actions/runs/52429440021)

## Kurzübersicht für Max

Die drei von Max bestätigten technischen Prioritäten sind im Prüfzweig umgesetzt. Die Lehrkraft kann die Rennmodi in der Demo und in der Klasse verlässlich unterscheiden. Zeitgrenzen sind vor dem Start sichtbar. Die Tafel bekommt das QR-Bild erst nach der Kopplung. Der gemeinsame Testlauf erfasst Fehler, die bei separater Ausführung früher unbemerkt blieben. Die Inhalte der Lernzielkontrolle bleiben unverändert.

**Offene Entscheidung vor dem Betrieb.** Vier Stunden pro Sitzung und die Grenzen für Fehlversuche sind Erprobungswerte. Ich empfehle, sie zunächst in zwei parallelen Testräumen zu prüfen. Wichtig ist, ob eine Lehrkraft nach Gerätewechsel ohne Unterbrechung der Klasse weiterarbeiten kann und wie sich viele gleichzeitige Fehlversuche auf einen zweiten Raum auswirken.

## 1 · Schutz der Plattform

| Prüfpunkt | Änderung und Begründung |
|---|---|
| Anmeldung und Herkunft | Für eine öffentliche Sitzung gilt genau eine konfigurierte HTTPS-Adresse. Lokale Tests laufen auf diesem Rechner. Ein fehlendes oder zu kurzes Passwort verhindert den Start. Bei Produktionskonfiguration muss auch die Adresse gesetzt sein. Dadurch werden falsche Einstellungen bereits beim Start sichtbar. |
| QR und Link | Das QR-Bild wird innerhalb der Sitzung an Lehrkraft oder gekoppelte Tafel gesendet. Der bisherige öffentliche Abruf entfällt. Beitrittslink und Foto des QR-Codes bleiben weitergebbar. Wer einen gültigen Link kennt, kann dem offenen Raum weiterhin beitreten. |
| Einbettung | Plattformseiten blockieren die Einbettung. Eigene Spiele dürfen innerhalb derselben Herkunft angezeigt werden. Eintritt und Lehrkraftansicht nutzen separate Skriptdateien. Die eigenständigen Spiele behalten ihre eingebetteten Skripte. |
| Nachrichten und Anzeige | Die Sternenschmiede prüft Absenderfenster, Herkunft und erwartete Daten. Pausenmeldungen müssen vom eigenen Elternfenster stammen. Kartentexte, Prüffragen und Laborhinweise werden als Text behandelt. |
| Fehlversuche | Es gibt zusätzliche Grenzen je Zugangsart und Serverinstanz, ohne IP-Adressen oder Namen in den Zählern. Bei vollem Fehlerzähler wartet ein neuer Versuch derselben Art einmalig eine Sekunde. Anschließend wird er auch bei weiterhin vollem Zähler geprüft. Aktive Sitzungen bleiben steuerbar. |
| Sitzungsende | Lehrkraft- und Tafelsitzungen enden jeweils vier Stunden nach Anmeldung. Neuladen verlängert die Dauer nicht. In den letzten fünf Minuten erscheint eine Warnung. Andere Geräte bleiben angemeldet. Der Wiedereintritt mit PIN ist möglich, solange der Raum offen ist. |
| Raumschluss | Räume ohne Lehrkraft werden nach zwei Stunden bereinigt. Wer die Stunde beendet, sollte weiterhin ausdrücklich „Raum schließen“ wählen, damit alle zugehörigen Verbindungen sofort enden. |

**Nachtrag zu [Claudes Hinweis KI-107](../05_Projektplanung/2026-12-29_plan-nach-gesamtpruefung.md).** Der erste Entwurf wies zeitweise auch Anmeldungen mit richtigem Passwort ab. Fortlaufende Fehler hätten die Wartezeit unbegrenzt verlängern können. Die Änderung in [f63c829](https://github.com/MaxUhink/PUG-arcade-project/commit/f63c8297744177da70ca9adc6aeed659b1701939) lässt pro Verbindung genau einen wartenden Versuch zu. Die separate Sperre nach falschen Raum-PINs bleibt erhalten. Die Verzögerung verringert die Folgegeschwindigkeit pro Verbindung. Sie ist keine feste Obergrenze für parallele Verbindungen.\n\n## 2 · Änderungen im Unterricht und zugehörige Tests

| Situation | Was nun geprüft wird |
|---|---|
| Elementrennen | Der zweite Startparameter für das Rätsel-Rennen bleibt erhalten. Der Browser liest nach jedem Start von Zielanzeige, Rätsel und Profi in Demo und Klassenansicht die aktiven Moduswerte aus. |
| Klassenlabor und Modellstudio | Vor dem Start sehen Lehrkräfte die Grenze von 15 Minuten Spielzeit. Klassenpausen zählen nicht mit. Die Schätzung für den Besuchertag bleibt bei 5 bis 8 Minuten. Die Browserprüfung erfasst das Klassenlabor und beide Modi des Modellstudios. |
| Schatzkammer | Im Warteraum führt ein einzelner Knopf zur Schatzkammer. Andere Spiele behalten ihre Proberunde. Der Test prüft die Sichtbarkeit beider Knöpfe. |
| Hinweise | Die Leitung kann ausschließlich vorhandene Textbausteine senden. Nach ungültigen Auswahlen wurde genau ein gültiger Hinweis empfangen. |
| Gemeinsames Gerät | Alte Zeitwerte des Elementrennens sowie unpräfixierte Ton- und Schatzwerte der früheren Plattform werden entfernt. Derselbe Test enthält freiwillige Solowerte mit eigenem Präfix, den Lernpass und fremde Schlüssel. Alle drei bleiben erhalten. |
| Labor | Der Teamtest durchläuft gezielt einen falschen Erstversuch mit drei verbleibenden Optionen. Die Blindprobe prüft die Übergabe an den Nachweisbaustein in neun Varianten. Der PDF-Download wird gesondert geprüft. |

## 3 · Wie belastbar die Zahlen sind

**Korrektur zu R-56 und KI-105.** Die frühere Auswertung zählte erfolgreiche Prozessenden. Im Protokoll des Kernradars standen jedoch drei Abbrüche. Der Test suchte die richtige Antwort über eine veraltete Zeichenposition und fing danach Fehler ohne Fehlerstatus ab. Damit waren im damaligen Stand **22 von 24 JavaScript-Tests** und mit dem Python-Test **23 von 25** erfolgreich. Die 19 Startabbrüche ohne Abhängigkeiten bleiben reproduzierbar.

Der überarbeitete Kernradar-Test liest den Antworttext direkt und meldet abgebrochene Durchläufe als Fehler. Alle sieben Varianten des erweiterten lokalen Laufs erreichten das Ende. Die Zahl 52 für R-57 zählt zusätzlich die Synchronisierungsprüfung, sechs Labor- und zwanzig Plattformskripte. Der Kurzlauf ist eine Teilmenge. Einzelne Skripte prüfen mehrere Abläufe.

| Lauf | Ergebnis |
|---|---|
| Kurzlauf | 17 von 17 lokal und auf GitHub bestanden. |
| Erste lokale Gesamtprüfung | Das Protokoll meldete 50 von 52 erfolgreichen Prozessenden. Davon waren 49 belastbar. Kernradar zählte fälschlich als erfolgreich. Crew- und Grafiktest überschritten jeweils eine Wartezeit. Für alle 52 Prüfungen liegt nach den Korrekturen mindestens ein erfolgreicher lokaler Lauf vor, teils als Einzelprüfung. |
| [Erster GitHub-Lauf](https://github.com/MaxUhink/PUG-arcade-project/actions/runs/52369581366) | 49 von 52 bestanden. Crewstart, Grafikwechsel und Ablenkungston im Kernradar scheiterten an zeitabhängigen Prüfungen. |
| [GitHub-Lauf auf e11e67d](https://github.com/MaxUhink/PUG-arcade-project/actions/runs/52370676121) | 52 von 52 bestanden. Der Grafiktest gibt jetzt 60 ms Bildabstand vor und prüft die Stufen 0, 1, 2 und den Wechsel zur Zeichnung. Der Crewtest wartet gemeinsam auf sieben Spielansichten. |
| [Prüfzweig 8ac5b5d](https://github.com/MaxUhink/PUG-arcade-project/actions/runs/52427373687) | Seit dem erfolgreichen Gesamtlauf änderte sich nur der Tontest. Er wartet nun auf das Ende des Flugs und prüft anschließend den Ablenkungston. Lokal alle neun Spiele und auf GitHub 52 von 52 Prüfungen bestanden. |\n| [Prüfzweig f63c829](https://github.com/MaxUhink/PUG-arcade-project/actions/runs/52427894405) | Die Fehlerzähler wurden im Test direkt auf den Grenzwert gesetzt. Gültige Anmeldung, Tafel und Beitritt gelangen nach der Wartezeit. Ein vorzeitig geschlossener Tab hinterließ keinen Raum. Die Tests für Anmeldung, Raumschluss und Unterrichtsablauf bestanden lokal. Auf GitHub bestanden 50 von 52 Prüfungen. Bei der Sternenschmiede liefen der Klick auf den Rundenstart und das Öffnen der Grafikhilfe ins Zeitlimit. |
| [Prüfzweig eefcd4a](https://github.com/MaxUhink/PUG-arcade-project/actions/runs/52429440021) | **17 von 17 im Kurzlauf und 52 von 52 im Gesamtlauf bestanden.** Gegenüber f63c829 änderten sich nur die beiden Tests zur Sternenschmiede. Alle 43 geänderten Dateien stimmten mit den lokalen Fassungen überein. |

**Messbedingungen.** Lokaler Test mit Node 22.24.0, Python 3.12.16, Playwright 1.62.0 für beide Sprachen, openpyxl 3.1.5 und lokal bereitgestelltem Chromium 158.0.8127.0. Die Tests verwenden erfundene Namen, lokale Server und simulierte Interaktionen. Der separate Lasttest gehört nicht zu den 52 Prüfungen.

**Sternenschmiede.** Der Crewtest verwendet sieben Spielansichten, davon fünf mit Zeichnung, eine mit automatischer Grafik und eine mit reduzierter Bewegung. Hinzu kommen Lehrkraft und Tafel. Das bisherige Profil ist über `PUG_CREW_3D=1` weiterhin verfügbar. Der Grafiktest öffnet die Fälle nacheinander und schließt die jeweils verwendete Seite. Beide Tests bestanden einzeln lokal und im gemeinsamen GitHub-Lauf. Die Spielsoftware wurde dafür nicht verändert.

**Grenze der Simulation.** Bei einem zusätzlichen Diagnoselauf unter paralleler Grafiklast war ein Quiz bereits ausgeblendet, als der Test die zweite Crew erreichte. Die Spielregeln geben der Crew dafür 90 Sekunden. Der abschließende Crewtest mit sieben simulierten Lernenden, Lehrkraft und Tafel bestand einschließlich Verbindungsabbruch und Rückkehr. Die Spielzeiten blieben unverändert. Ob beide Crews im Unterricht genügend Zeit haben, ist auf echten Geräten zu beobachten.

## 4 · Vor der Veröffentlichung

- Die öffentliche HTTPS-Adresse und das Lehrkraftpasswort beim Anbieter kontrollieren. Für den Test auf demselben Rechner erzeugte Links funktionieren auf den Schul-iPads nicht.
- R-02, R-03 und R-14 bleiben offen. Dazu gehören QR-Beitritt aus zwei Netzen, die Prüfung auf echten iPads sowie die Klärung von Zuständigkeiten und schulischer Freigabe.
- Bildnachweise und externe Logonutzung aus R-56 bleiben eigene Punkte. R-57 erfasst keine zusätzlichen Antworten für die spätere Lernzielübersicht.
