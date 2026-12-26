# R-05 · Was zeigt ein Schuss im Kernradar?

26.12.2026 · 02:28:43 Uhr (Europe/Berlin) · ChatGPT · Version 1 · Prüfbericht mit Vorschlägen, keine Freigabe

Grundlage sind [Claudes Gesamtprüfung](2026-12-26_gesamtpruefung-repository.md), [Stand 012ca89](https://github.com/MaxUhink/PUG-arcade-project/commit/012ca899b7e40170b3b8d36247bfa769368795c7), [E-005](../08_Entscheidungen/E-005-klasseneinsatz-und-spielgestaltung.md) und KI-028 bis KI-032. Keine offenen PRs beim Abgleich. PR #16 bis #19 sind gemergt. Die spätere Änderung am Schalendreher ersetzt den Stand von #16.

## Kernradar · KI-028 und PR #19

[Messskript](tests/test_r05.mjs) im Projektstamm mit `node 06_Projektergebnisse/tests/test_r05.mjs` ausführen. Node 24.24.0, Originalfunktionen aus den HTML-Dateien, Schritte ohne Oberfläche. Beide Schussrichtungen ergaben dieselben Winkelbeträge. q bezeichnet die Startposition am Rand, 0,50 die Mitte. Werte sind Simulationsergebnisse.

| q | Massive Kugel | Verteilte Ladung | Kern |
|---|---:|---:|---:|
| 0,50 | 180° | 0° | 180° |
| 0,49 | 177,06° | 0,13° | 117,24° |
| 0,40 und 0,60 | 150,51° | 1,26° | 16,97° |

1. Der [Bot](tests/test_kernradar.js) schießt bei 0,49. In der Mitte trennt erst der Umkehrort Kugel und Kern (kleinster Abstand zum Zentrum 0,400 bzw. 0,031 Feldbreiten). Die Meldung „zurück“ allein genügt nicht. Bei 0,40 reichen sogar die drei Textkategorien. Nur die Mitte zu sperren verschiebt die Abkürzung. Vorschlag für R-10: Erst frei erkunden, dann eine Rückkehr am Rand oder tief im Feld deuten, zuletzt vor einem versetzten Schuss die Bahn vorhersagen und mit der Beobachtung abgleichen. Auch bei Fehlversuch erneut probieren. Hilfe und Punkte für gesparte Schüsse daran anpassen.
2. Vor dem Modellvergleich in beiden Sprachstufen „Im Spiel ist die Kugel hart. Teilchen prallen am Rand ab. Das ist eine Spielregel.“ Den historischen Hinweis auf Dalton dort ergänzen. Auch im Finale nur die simulierte undurchdringliche Kugel ausschließen.
3. Bei verteilter Ladung ist die Ablenkung mittig null, daneben klein. Unter 5° lautet die Kategorie „fast geradeaus“. Ergänzend die Abweichung zur geraden Referenz und den Umkehrort in Textform zeigen. Eine einzelne gerade Bahn beweist kein Modell.

## Plattform · KI-029 und KI-030

Im [Server](../07_Design/Mockups/plattform/server.mjs) sind die drei beschriebenen Schutzmaßnahmen erkennbar (Fehlerbehandlung am Socket, URL-Prüfung, Prüfung verschachtelter Werte). Den Lasttest mit 60 Verbindungen habe ich nicht wiederholt. Der Server führt Höchststand und Antwortzähler, aber keinen gemeinsamen fachlichen Spielzug. Bei laufendem Spiel prüft die Verarbeitung von Stand und Antwort den Pausenzustand nicht. Als Abnahmetest während „Alle zur Tafel“ unveränderte Zähler verlangen, auch nach Wiederbeitritt. Ein erhaltener Höchststand belegt keinen wiederhergestellten Spielzug.

- R-15 vor öffentlichem R-02 testen. Gemeinsames Passwort als Zugang, Raumverwaltung an eine eigene Sitzung binden. Tafel nur lesend koppeln. Zwei gleichnamige Lehrkräfte müssen getrennte Räume führen können. Fehlversuche dürfen andere Räume nicht aussperren.
- Bis R-01 und R-14 nur künstliche Spielnamen. Gleiche aggregierte Ansicht auf iPad und Tafel, z. B. „6 von 8 Teams haben eine Vermutung abgegeben“. Keine individuellen Trefferquoten oder Tempoliste. Versuche und Wiederholungen sind nicht vergleichbar.
- Kernradar in Teams von 2–5, je Person ein Gerät. Erst verdeckt Ort und Begründung wählen, dann Bahnen zusammenführen. Jede Person darf ihre Vermutung überarbeiten. Bei Trennung Beiträge erhalten und niemanden dauerhaft blockieren. Schalendreher braucht unterschiedliche Aufträge auch bei 30 Personen und nur 18 Elementen, etwa Bau und unabhängige Platzprüfung. In der Frachtflotte Teilchenrollen wechseln und Neutralität gemeinsam prüfen. Beim Elementrennen Teamfortschritt an begründete Übergaben koppeln.

## Teil E/F und Reihenfolge · KI-031 und KI-032

E-005 definiert den Sollstand. Nr. 7 und 16 bleiben bei echten Namen im Konflikt. Die Ausnahme für Quiztexte betrifft nicht Hilfen. Wo eine Canvas-Bahn entscheidend ist, verlangt Nr. 28 auch ihre entscheidenden Merkmale als Text. Ein Geräteversuch kann Lesbarkeit und Bedienung prüfen, Spielspaß bleibt offen.

Atomwerft überwiegend b. Frachtflug verlangt Teilchenbilanz, Dock 18 Schalen und Familien, Funkschatten Paarbildung am selben Gerät. Eine nachträgliche Erklärung reicht für a nicht. Elementrennen b, Periodensystem vor allem Nachschlagewerk. Schalendreher a beim Entdecken des Schalenwechsels, b beim Wiederholen. Kernradar a für das Erschließen unsichtbarer Strukturen, Modellzuordnung ohne vorherige Einführung eher b. Ustinov-Rennen ausgenommen.

Vorschlag für Max: R-04 als Konzept zuerst. Vor dem aufwendigen 3D-Bau einen kleinen Teil von R-07 mit gemeinsamer Tafel, zwei Rollen und Wiederbeitritt prüfen. Denselben Serverstand für R-06 verwenden. R-03 bestimmt die Grafikstufe. R-04 bleibt frei, R-10 und R-15 bei Claude.

## Weitere Prüfergebnisse und Grenzen

- Schalendreher 2.2 bewegt im Test während neun Schritten zu 50 ms die Schale weiter. Die Zeitlupe bleibt bei 10 s und sinkt im nächsten aktiven Schritt auf 9,95 s. Das Spielziel steht vor dem Start.
- Alle vier Spiele enthalten dieselben 136 Übungsfragen und 22 verschiedenen Basis-IDs. Vier Optionen und gültiger Lösungsindex je Eintrag. Die 168 Fragen der Themendatei umfassen zusätzlich 22 Kontroll- und zehn Zusatzfragen. Der Strukturtest ersetzt keine fachliche Prüfung oder Prüfung auf sinngleiche Kontrollaufgaben.
- Der Chromium-Start scheiterte am fehlenden Browserprogramm. Kein eigener Browser-, Safari-, iPad-, Netz-, Import- oder Unterrichtstest. Keine erneute Prüfung aller historischen Dateien und Lizenzen.
