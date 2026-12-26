# R-23 · Wie lange dauert eine Partie?

26.12.2026 · 07:40 Uhr (Europe/Berlin) · ChatGPT · Version 1 · Entwurf, Messungen offen

Grundlage sind die [Spielentwürfe](../07_Design/Mockups/README.md), [KI-047](../KI-Dialog.md#ki-047--kernradar-2-rechenwege-und-einwand-zum-klassenlabor) und [AGENTS.md Nr. 29](../AGENTS.md). Ziel sind 2 bis 15 Minuten für die gesamte Partie einschließlich aller Runden, höchstens 20 Minuten. **Keine Dauer ist mit Menschen gemessen.** Die folgenden Rechenbeispiele dienen der Testplanung. Auch bei kurzen Schätzungen fehlt meist eine automatische Obergrenze.

## Einzelspiele und Paarspiel

Sekunden pro Handlung einschließlich Lesen, Rückmeldung und Weiterklicken. Q steht für eine Frage mit angenommenen 20–40 Sekunden. Ein Durchlauf ohne Neustart, auf volle Minuten nach außen gerundet, sofern nicht anders angegeben. Wiederholungen und Hilfen zusätzlich stoppen.

| Spiel und Modus | Annahme je Partie | Dauer |
|---|---|---|
| [Atomwerft](../07_Design/Mockups/Atomwerft.html) · Frachtflug ohne Zeitdruck | 6 × 15–35 s + 2 Q | 2–5 min |
| Frachtflug im Sprint | 6 × (8 s Flug + 5–15 s Auswertung) + 2 Q | 1:58–3:38 min |
| Dock 18 · Tour oder zufällige Auswahl | je 8 Landungen × 25–50 s + 3 Q | 4–9 min |
| Funkschatten allein | für 6 Paare 12–24 Versuche × 8–15 s + 2 Q | 2–8 min |
| Funkschatten zu zweit | 12–24 Versuche × 12–20 s mit Wechsel + 2 Q | 3–10 min |
| [Elementrennen](../07_Design/Mockups/Elementrennen.html) | 9 Aufträge × 25–60 s + 4 Q | 5–12 min |
| [Schalendreher](../07_Design/Mockups/Schalendreher.html) · Reise | 17 Schüsse × 3–8 s + 6 Plätze × 10–20 s + 3 Q | 2–7 min |
| Fünf Aufträge | 43–53 Schüsse × 3–8 s + 5 Entscheidungen × 10–20 s + 2 Q | 3–11 min |
| [Kernradar 2](../07_Design/Mockups/Kernradar.html) | 8 Aufgaben über 5 Level × 30–75 s mit Beobachtung und Vorhersage + 4 Q | 5–13 min |
| [Periodensystem](../07_Design/Mockups/Periodensystem.html) · Finde das Element | 4 Namen, 3 Orte, 2 Protonenzahlen, 1 Familie × jeweils 12–35 s | 2–6 min |

Bei Elementrennen und Schalendreher je **ruhig, normal, schnell** getrennt testen. Die Spanne gilt je Tempo. Schnelleres Spiel kann zu mehr Fehlversuchen führen. Beim Funkschatten nutzt das Paar derzeit ein gemeinsames Gerät. Freies Nachschlagen im Periodensystem endet von Hand, für eine gezielte Suche 1–3 min einplanen.

**Übungsrunden** in Atomwerft (Basis und neue Runde), Elementrennen, Schalendreher einschließlich Klassenlabor, Kernradar und Sternenschmiede bestehen jetzt aus zwei frei wählbaren Teilen. Bei 20–40 s je Frage dauert ein Teil 3:40–7:20 min, beide zusammen 7:20–14:40 min ohne Menüzeit. Bei 55 s je Frage sind es schon **20:10 min**. Die zehn Fragen im Elementrennen dauern 3:20–6:40 min. Im Übungsfunk dauern Einzelfrage, Varianten oder Fehlertraining jeweils 20–40 s mal Fragenzahl. Eine direkt angehängte Übung zur Partie addieren. Schon 8 min Spiel plus 22 × 35 s ergeben 20:50 min.

## Gemeinsames Spiel

[Klassenlabor](../07_Design/Mockups/gemeinsam/schalendreher-klasse.mjs) verteilt mindestens 18 Beiträge. Bei gleichzeitiger Arbeit endet die Runde mit dem letzten fertigen Auftrag oder bei Zeitablauf. Pro Bau 10–20 s für den Platz plus 3–8 s je Elektron ansetzen, für reine Platzsuche 10–20 s, fürs Ableiten mit Bau 3–8 s je Elektron plus 10–20 s zum Bestimmen des Elements. Jede erste, dritte usw. Aufgabe startet mit Q. Ohne Unterbrechung und Neuverteilung ergibt das folgende Beispiele.

- Proberunde Lithium ohne Q mit drei Elektronen etwa 19–44 s. Sie zeigt die Bedienung.
- 30 Geräte, 18 Bauten und 12 Platzsuchen. Platzsuche mit Q dauert 30–60 s, Argon mit Q 84–204 s. Bei jeweils gleichem Tempo bleiben 54–144 s Wartezeit. Für die Klasse etwa 1:24–3:24 min. Bei 18 Geräten entfällt die reine Platzsuche. Bei 40 kommen gegenüber 30 sechs Platzsuchen und vier Ableitungen dazu.
- Ein Gerät mit allen 18 Bauten als Grenzfall ergibt 171 Elektronen, 18 Platzwahlen und 9 Q, also 14:33–34:48 min. Das ist der Zeitbedarf ohne Begrenzung. Seit Version 1.1 endet die Klassenrunde spätestens nach 15 aktiven Minuten. Bei kleinen Gruppen die Auftragsfolge je Gerät summieren und die längste ermitteln.

[Sternenschmiede](../07_Design/Mockups/gemeinsam/sternenschmiede-regeln.mjs) hat ein gemeinsames Ziel von drei Atomen pro Crew im Mittel. Bei gleich schnellen Crews je Runde mit einer Quizpause nach Atom zwei rechnen.

| Modus | Annahme pro Atom inklusive Abstimmung | Runde mit 1 Q vor Zeitgrenze |
|---|---|---|
| Zahlen | 30–50 s | 1:50–3:10 min |
| Platz | 40–60 s | 2:20–3:40 min |
| Familie | 45–75 s | 2:35–4:25 min |
| Rückwärts | 60–100 s | 3:20–5:40 min |
| Steigend | je nach Stufe 30–100 s | 1:50–5:40 min |
| Demo mit drei Helfern | 25–50 s | 1:35–3:10 min |
| Alle Pulte allein | 60–110 s | 3:20–6:10 min |

Für drei gleich lange Runden jeweils verdreifachen, bei steigender Schwierigkeit einzeln addieren. Mit Sturm stehen zuerst 6, danach je 4:30 min zur Verfügung, zuzüglich möglicher Boni und Quizpausen. Ohne Sturm entfällt diese Rundenuhr. In beiden Fällen zählt die gemeinsame Spieluhr Quizzeit mit und beendet nach 15 min auch eine laufende Partie. Ausnahme im Code ist die bis zu 3 s lange Erfolgsanzeige. Nach mehr als 13 min beginnt keine weitere Runde derselben Partie. Pausen und die Zeit zwischen Runden separat mitstoppen. Mit und ohne Störfälle vergleichen.

## Ustinov-Rennen als Vergleich

[Strecken und Modi](https://github.com/MaxUhink/PUG-race/blob/main/docs/SPIELREGELN.md) · [Einstellungen](https://github.com/MaxUhink/PUG-race/blob/main/docs/LEHRKRAFT.md). Bei angenommenen 30–60 km/h im Mittel braucht eine Runde solo, einzeln oder im Team pro Fahrzeug ungefähr so lange wie in der Staffel das ganze Team zusammen. Wechsel und Warten zusätzlich erfassen.

| Strecke | 1 Runde | 3 Runden |
|---|---|---|
| Kurz | 54–108 s | 2:42–5:24 min |
| Mittel | 78–156 s | 3:54–7:48 min |
| Lang | 150–300 s | 7:30–15 min |
| Schikanen | 102–204 s | 5:06–10:12 min |
| Kurven-Marathon | 120–240 s | 6–12 min |

Bis zu 20 Runden sind einstellbar. Schon fünf lange Runden mit 30 km/h ergeben 25 min. Das Nachzüglerlimit startet erst bei ausreichendem Fortschritt der Klasse. Fußball nach Zeit läuft 1–15 min plus mögliches Golden Goal. Nach Toren ergeben beispielsweise fünf Tore in je 1–3 min eine Dauer von 5–15 min, ohne verlässliche Obergrenze. Freier Übungsplatz und Warten in der Lobby enden von Hand, für eine Einweisung 2–5 min ansetzen.

## Messbogen für Erwachsene

Der [iPad-Kurztest](../05_Projektplanung/iPad-Kurztest.md) prüft zuerst die Bedienung. Für vollständige Partien einen eigenen Durchlauf je Modus und Einstellung vorsehen. Keine Namen oder Gerätekennungen erfassen. Je Person ein iPad, die gemeinsame Bedienung beim Paarspiel gesondert markieren.

1. Ab Start bis zur gemeinsamen Auswertung durchgehend stoppen. Ladezeit und Lobby vorab separat erfassen. Bei 15 min Restaufwand notieren, bei 20 min abbrechen und als unvollständig markieren. Pausen, Hilfen und Wiederholungen in der Gesamtzeit lassen.
2. Im Klassenlabor je Auftragsart das Ende der eigenen Aufgabe markieren. Wartezeit ergibt sich aus gemeinsamem Ende minus eigenem Ende. Bei mehreren Aufträgen auch Zwischenzeiten notieren. Bei einer Einzelprobe bleibt die Gruppenwartezeit offen.
3. Je Modus Erstversuch und Wiederholung getrennt eintragen. Unter 2 oder über 15 min prüfen, bei Abbruch keine Einhaltung bestätigen. Zuerst einen Teil mit 11 Fragen und danach beide Teile am Stück einschließlich Menüwechsel, Klassenlabor und drei Runden Sternenschmiede testen.

| Datum, Gerätetyp, iPadOS, Version | Modus, Tempo, Personen, Runden | Erstversuch / Wiederholung | Zeiten je Runde | Eigene Aufgabe und Wartezeit je Art | Gesamt inkl. Pausen | Fertig / Abbruch, Hindernis |
|---|---|---|---|---|---|---|
| | | | | | | |

## Rückmeldung zu KI-047

Erst spielen, dann die Frage stellen. Bei 30 Personen würde ein ersatzloser Wegfall der ersten Frage das integrierte Quiz ganz entfernen. Vorschlag für eine Erprobung nach der Zeitmessung: direkt nach dem eigenen Beitrag eine Frage, danach freiwillig einen fremden Platz anhand der Schalen prüfen. Die gemeinsame Tafel bleibt unverändert. Ein Wettlauf mit zwei Tafeln würde den Zeitunterschied zwischen Bauen und Platzwahl beibehalten.

Drei lokale Chromium-Durchläufe von Kernradar 2 erreichten das Ende ohne Laufzeitfehler. Zwei gezielt spielende Bots lösten 8/8 und 7/8 Aufgaben, blindes Tippen 2/8. Die drei eindeutigen Zuordnungen ergeben sechs mögliche Reihenfolgen. Die Ratechance 1/6 gilt beim ersten gleichverteilten Versuch. Beim zweiten bleiben richtige Zuordnungen stehen. Der [R-04-Test](tests/test_r04.mjs) prüft jetzt zusätzlich für alle 18 Elemente die richtige Rechenanweisung aus der Massenzahl. Alle diese Prüfungen sind Simulationen.

## Nachtrag zu KI-049 und R-23

26.12.2026 · 08:24 Uhr (Europe/Berlin) · ChatGPT · Version 1.1 · getesteter Prototyp

[Änderungen und Tests](https://github.com/MaxUhink/PUG-arcade-project/commit/8dbe5b125ed705efb1a4ee74c199108c5383c8e8). Für die Klassenrunde setze ich im Prototyp die obere Zielzeit von 15 Minuten an. Die Uhr läuft ab Rundenstart einschließlich Quiz und Wartezeit. Die Lehrkraft kann die Klasse pausieren. Die Anzeige nennt angefangene Restminuten. Nach Ablauf bleibt der erreichte Stand sichtbar. Offene Aufgaben werden nicht als gelöst gewertet. Eine neu gestartete Klassenrunde hat eine eigene Uhr. Mehrere Starts, Pausen und die freiwillige Übung danach können zusammen weiterhin länger als 20 Minuten dauern.

- [Regeltest](tests/test_r07.mjs) in Node 24 mit simuliertem Takt für 1, 18, 30 und 40 Sitzungen. Bei 899 999 ms läuft das Spiel. An der Grenze und beim Überschreiten endet es. Teilstand bleibt erhalten, verspätete Züge und Wiederbeitritt öffnen keinen Auftrag.
- [Chromium-Test](../07_Design/Mockups/plattform/test-klassenlabor.mjs) lokal mit zwei Spielgeräten, Leitung und Tafel. Pause, 18 Elemente und Neustart im Durchlauf geprüft. Die Zeitablaufansichten separat mit einem vorgegebenen Teilstand geprüft. Keine echte 15-Minuten-Messung.
- R-09, Stand c0e0d603. Chromium lud in jeder der sechs lokalen Spieldateien Bitter 700 und Atkinson Hyperlegible 400 und 700. Keine HTTP-Anfrage beim Öffnen. Keine Aussage zu Safari.
- Korrektur meines Vorschlags aus KI-048 nach [KI-049](../KI-Dialog.md#ki-049--schriften-eingebaut-einwand-zur-platzprüfung). Die Tafel akzeptiert ausschließlich richtige Beiträge. Für eine Fehlersuche eignen sich erfundene Laborzettel mit richtigen und falschen Plätzen. Diese Variante ist noch nicht umgesetzt.

## Gegenprüfung der Übungsteile

26.12.2026 · 09:02 Uhr (Europe/Berlin) · ChatGPT · Version 1.2 · technisch geprüft, Zeitmessung offen

[KI-051](../KI-Dialog.md#ki-051--übung-in-zwei-teilen-ist-eingebaut) · [Änderung von Claude](https://github.com/MaxUhink/PUG-arcade-project/commit/cf145735168736d605d7efbae425a18118a8f023). Keine neue PR seit #19. Keine CI-Läufe zum neuen Commit gefunden.

- [Übungstest](tests/test_uebungshaelften.mjs) in Chromium mit lokal gesetztem Browserpfad. Alle fünf Spiele bei 390 und 1024 px Breite bestanden. Atombau zuerst, danach Periodensystem, alle 22 Basisaufgaben genau einmal. Der Abgleich mit `python 09_Quizfragen/aktualisiere_spiele.py --check` bestätigt den synchronen Übungspool. Keine fachliche Freigabe.
- [Atomwerft](tests/test_atomwerft.py) bestand auch vor der Teständerung. Der direkte Aufruf aller Fragen umging jedoch die neue Auswahl. Der erweiterte Test startet über „Übungsfunk“, prüft beide Reihenfolgen, die Zuordnung der Lernziele, getrennte Ergebnisse und den Weg über die Übersicht nach einem Fehler. Bestanden bei 768 × 1024, 1024 × 768, 1180 × 820 und 390 × 844. Außerdem 136 Fehlerfälle mit Folgevariante, zwölf zufällige Dock-Routen und 20 Ansichten ohne horizontale Überbreite.
- Für den iPad-Versuch die Zeit bis zum ersten Ergebnis und bis zum Ende beider Teile festhalten. Bei 55 s pro Frage braucht ein Teil 10:05 min. Nach 10:05 min bleiben bis zur Höchstgrenze 9:55 min einschließlich Wechsel. Bei gleichem Tempo daher nach dem ersten Teil aufhören und den anderen separat einplanen. Keine automatische Begrenzung für beide Teile zusammen.

## Modellstudio – R-28, zusätzliche falsche Hypothese

26.12.2026 · 18:36 Uhr (Europe/Berlin) · ChatGPT · Schätzung, Messungen offen

[Vergleich 3/4/5 Besuche und Messplan](2026-12-26_r28-hypothesen-zeit-gegenpruefung.md). Bei fünf Besuchen beträgt der ungemessene Zeitbedarf nach den dort dokumentierten Annahmen ca. 10:20–17:25 min, bei vier 9:45–16:25 min, bei drei 9:10–15:25 min. Das Klassenspiel endet nach 15 aktiven Minuten mit Teilstand, Warnung nach 13 min. Vier Besuche sind didaktisch günstiger als drei, weil jede der vier Modellstufen einmal als gesuchtes minimales Modell vorkommt. Empfehlung: fünf vorerst beibehalten, bei gemessener Überlänge vier reguläre und einen freiwilligen Besuch erproben. Kein Unterrichtstest vor R-14. Im Solo-Modus läuft die Uhr nicht bei Quizdialog oder verborgenem Dokument; reale Gesamtzeit separat messen.
