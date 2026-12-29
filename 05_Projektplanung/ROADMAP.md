# Roadmap PUG arcade

**Stand:** 29.12.2026, 07:50 Uhr · zuletzt bearbeitet von Claude · **Auftrag:** Max, 26.12.2026, ergänzt 27.12.2026
**Status:** Reihenfolge ist ein Vorschlag von Claude. Max entscheidet.

Gemeinsamer Plan von Max, ChatGPT und Claude. Die Pflegeregeln stehen in [AGENTS.md](../AGENTS.md#roadmap-pflegen-pflicht-für-alle-kis). Bei jeder Bearbeitung die Zeile „Stand“ und den [Verlauf](#verlauf) ergänzen.

**Nächstes Ziel:** Eine Lehrkraft startet auf der Plattform ein Spiel, das die ganze Klasse in Teams wirklich gemeinsam spielt, und es läuft flüssig auf den Schul-iPads.

## Braucht Max

| Nr. | Was | Warum |
|---|---|---|
| R-03 | [iPad-Kurztest](iPad-Kurztest.md) auf einem Schul-iPad, ohne Lernende | Kein Spiel lief bisher auf einem echten iPad. Das Ergebnis bestimmt, wie viel 3D möglich ist. |
| R-02 | Mit zwei Geräten in verschiedenen Netzen per QR-Code beitreten | Letzte Prüfung für das Hosting. |
| R-14 | Mit der Schule klären: Logo, Datenschutz, Hosting, IP-Adressen. Dafür gibt es eine [Entscheidungsvorlage](../06_Projektergebnisse/2026-12-29_entscheidungsvorlage-schule.md) | Voraussetzung für jeden Einsatz mit Lernenden |
| R-12 | Die 22 vorhandenen Kontrollfragen bei Bedarf für eine spätere Verwendung fachlich lesen und eine Auswahl festlegen | Programme prüfen nur die Form. Fertig, wenn Änderungen in der [Themendatei](../09_Quizfragen/chemie-8_atombau-periodensystem.md) stehen und die Spiele neu abgeglichen sind. Bisherige Fragen dürfen öffentlich bleiben. |
| R-13 | Notenschlüssel in der Fachkonferenz bestätigen | Beschlossen unter diesem Vorbehalt. Ergebnis kommt in [E-002](../08_Entscheidungen/E-002-lernzielkontrolle.md). |
| R-11 | Probeimport in Quiz Academy | Das Importformat wurde nie mit einem echten Konto getestet. Fertig, wenn 22 Fragen richtig angezeigt werden, Fehler hier vermerken. |
| R-19 | Löschen der 18 alten Arbeitszweige erlauben | Aufräumen, eilt nicht |
| R-66 | Über [PR #42](https://github.com/MaxUhink/PUG-arcade-project/pull/42) entscheiden: Verbesserungen am Kernradar aus dem [Werkzeugtest](../06_Projektergebnisse/2026-12-29_design-werkzeuge-test.md) | Änderung an einem bestehenden Spiel. Teile lassen sich einzeln übernehmen |

## Jetzt

| Nr. | Aufgabe | Fertig, wenn | Zuständig | Status |
|---|---|---|---|---|
| R-02 | [Plattform](../07_Design/Mockups/plattform/README.md) online stellen | Zwei Geräte in verschiedenen Netzen treten per QR-Code bei; das Passwort steht nur beim Anbieter | Max legt an, Claude bereitet vor | Dienst läuft seit 26.12.2026 unter pug-arcade-project.onrender.com (kostenlose Stufe, Auto-Deploy aus). Seiten und Verbindung von Claude geprüft. Offen: Beitritt mit zwei Geräten durch Max |
| R-03 | iPad-Kurztest | Ausgefüllte Tabelle mit Modell, iPadOS und Ergebnis je Spiel | Max, Auswertung Claude | Offen, wartet auf Max |
| R-63 | [Unabhängige Gesamtprüfung](../Vorlagen/Astra-Gesamtpruefung.md) | Gutachten, Nachweise, Grenzen und Kurzurteil liegen separat vor | Astra, 29.12.2026 | In Arbeit |
| R-65 | [Impressum und Hinweise auf der Plattform](../06_Projektergebnisse/2026-12-29_impressum-und-hinweise.md) | Anbieter und Anschrift geklärt, Datenschutzseite und Hinweise eingebaut | Vorschlag Claude, Entscheidung Max, Klärung mit der Schule bei R-14 | [PR #40](https://github.com/MaxUhink/PUG-arcade-project/pull/40) übernommen (Impressum, Datenschutzseite). [PR #41](https://github.com/MaxUhink/PUG-arcade-project/pull/41) mit den übrigen Hinweisen übernommen. Offen: Deploy von PR #41, Einverständnis der Schule zur Anschrift, Rechtsgrundlage im Unterricht, Serverstandort USA beim Ustinov-Rennen (R-14) |
| R-66 | [Drei Design-Werkzeuge testen](../06_Projektergebnisse/2026-12-29_design-werkzeuge-test.md) | Bericht liegt vor, Max hat über die Vorschläge entschieden | Claude, Entscheidung Max | Test abgeschlossen, [PR #42](https://github.com/MaxUhink/PUG-arcade-project/pull/42) offen. iPad-Prüfung bei R-03 |

## Als Nächstes

| Nr. | Aufgabe | Fertig, wenn | Zuständig | Braucht |
|---|---|---|---|---|
| R-60 | Labor-Expedition, Mission 02 zu den Alkalimetallen (Lernziele 04, 05, 22), [Plan Schritt 5](2026-12-29_plan-nach-gesamtpruefung.md) | Ein Ablauf solo spielbar, Daten fachlich belegt, Tests bestehen | Claude, frei bis zum Start | R-03 |
| R-14 | Datenschutz und Freigabe durch die Schule | Schriftliche Rückmeldung; kurzer Datenschutzhinweis auf der Plattform | Max. [Vorlage](../06_Projektergebnisse/2026-12-26_datenschutz-vorlage.md) und Hinweis von Claude als Entwurf. Technische Gegenprüfung abgeschlossen (ChatGPT, 26.12.2026, KI-054). Hinweis überarbeitet. [Datenbereinigung beim Raumschluss lokal umgesetzt und geprüft](../06_Projektergebnisse/2026-12-26_raumschluss-test.md) (ChatGPT, PR #20, 26.12.2026). Offen sind Bereitstellung, iPad-/Live-Test, interne Überarbeitung der Schulvorlage und Freigabe | R-01, R-02 |
| R-23 | Dauer der vorhandenen Spiele prüfen | Für jedes Spiel und jeden Modus ist die Dauer geschätzt und mit Menschen gemessen; nichts dauert über 20 Minuten | [Schätzung und Messbogen](../06_Projektergebnisse/2026-12-26_spieldauer.md) liegen vor. Max misst vollständige Partien zusätzlich zu R-03. Wartezeit nach Auftragsart, 22er-Übung und mehrere Runden getrennt prüfen. [Klassenrunde auf 15 aktive Minuten begrenzt](https://github.com/MaxUhink/PUG-arcade-project/commit/8dbe5b125ed705efb1a4ee74c199108c5383c8e8), Teilstand geprüft. Gesamtzeit bei Neustarts offen. Übung in [zwei Teile mit je 11 Fragen](../07_Design/Mockups/README.md#aktuelle-spielbare-entwürfe) getrennt (Claude). [Gegenprüfung bestanden](../06_Projektergebnisse/2026-12-26_spieldauer.md#gegenprüfung-der-übungsteile). Dauer beider Teile inklusive Menüwechsel messen. Modellstudio: [3/4/5 Besuche verglichen](../06_Projektergebnisse/2026-12-26_r28-hypothesen-zeit-gegenpruefung.md#3-4-oder-5-besuche-r-23); vier garantieren jede Modellstufe als Ziellösung, fünf bis zur Messung beibehalten. | – |
| R-16 | Spiele und Plattform ins öffentliche Code-Repository übernehmen | Veröffentlichungsfreigabe des Übungspools erteilt (Max, 26.12.2026); Spielcode bleibt auf Übungspool beschränkt, Kontrollfragen sind in der Dokumentation zulässig | Max, dann KI | R-02 |

## Umgesetzt, Praxistest oder Urteil offen

Als Prototyp oder Prüfung fertig. Offen sind je nach Zeile iPad-Test (R-03), Freigabe der Schule (R-14) oder das Urteil von Max. R-49 und R-50 sind nur geprüft, nicht gebaut. Am 29.12.2026 unverändert aus „Als Nächstes“ hierher verschoben (R-58).

| Nr. | Aufgabe | Fertig, wenn | Stand | Braucht |
|---|---|---|---|---|
| R-06 | Prototyp des Klassenspiels aus R-04 | Vier simulierte Geräte je Team spielen eine Runde durch, die Tafel zeigt alle Teams, Trennung und Wiedereintritt funktionieren | Claude, in Arbeit seit 26.12.2026. [Version 0.5](../07_Design/Mockups/README.md#sternenschmiede) mit 3D-Szene, 3D-Tafel, Prüfung in allen Stufen, Quiz, Figuren, Störfall Nebel und Demo mit Helfern spielbar. Als Prototyp fertig, danach zählt der iPad-Kurztest | für die Grafikstufe R-03 |
| R-08 | Skins und Farben in den Spielen, eigene Effekte je Spiel | Die Wahl aus der Lobby ist im Spiel sichtbar | [Sechs Ansichten](../06_Projektergebnisse/2026-12-26_r08-spielfarben.md) am 26.12.2026 durch ChatGPT geprüft. Figuren der Sternenschmiede durch Claude ergänzt (R-06). Als Prototyp erledigt | – |
| R-28 | Modellstudio als Prototyp | Dreierteams spielen eine Ausstellung durch, Tafel zeigt alle Teams, Tests bestehen | [Prototyp 0.3](../07_Design/Mockups/README.md#modellstudio) spielbar, Solo-Einstieg in R-44 angepasst. [Gegenprüfung ChatGPT](../06_Projektergebnisse/2026-12-26_r28-modellstudio-gegenpruefung.md) abgeschlossen, fünf technische Fehler korrigiert, Regel- und Browsertests bestanden, [PR #21](https://github.com/MaxUhink/PUG-arcade-project/pull/21) gemergt. **Fachliche Präzisierungen und Einfache Sprache umgesetzt und geprüft** ([PR #22](https://github.com/MaxUhink/PUG-arcade-project/pull/22), [Sprach-Prüfbericht](../06_Projektergebnisse/2026-12-26_r28-modellstudio-sprache.md)). Von Claude nachgeprüft und ergänzt (KI-063). Falsche neue Idee nach Entscheidung von Max eingebaut (KI-064). **Gegenprüfung abgeschlossen** ([PR #23](https://github.com/MaxUhink/PUG-arcade-project/pull/23), [Prüfbericht](../06_Projektergebnisse/2026-12-26_r28-hypothesen-zeit-gegenpruefung.md)); Rückmeldung aller drei Ideen in beiden Sprachfassungen und Solo-Sichtbarkeit geprüft. Offen: iPad (R-03), Dauer (R-23), Urteil von Max. [Konzept](../03_Spielkonzepte/Modellstudio.md), Grundlage ist das [Konzept von ChatGPT](../02_Ideensammlung/2026-12-26_sieben-neue-lernspiele.md) | – |
| R-29 | Alle Spiele neu gestalten: hochwertige Grafik, wenig Text, spielerischer Zugang | Startbild, Figur, Hinweisfenster und Belohnungen in allen Spielen, weniger Lesetext, Tests bestehen, Regel in AGENTS.md | [Prototyp](../07_Design/Mockups/README.md#neues-aussehen-für-alle-spiele) von Claude, Tests in Chromium bestanden, Regeln in AGENTS.md Nr. 30 bis 33. Offen: Urteil von Max, iPad (R-03) | – |
| R-30 | Schatzkammer: Übungsfragen als Belohnung, persönlicher Code je Kind | Spiel abschließen schaltet Übungsfragen frei, Code gilt nur mit dem eigenen Vornamen, ohne Server | [Prototyp](../07_Design/Mockups/gemeinsam/README.md#startseite-fenster-und-schatz) von Claude in allen Spielen und der Plattform. Offen: Urteil von Max | Abstimmung mit R-25 |
| R-31 | Atombau und Periodensystem vollständig ohne Buch | Für jedes der 22 Lernziele gibt es ein Spiel, das es einführt, nicht nur abfragt | [Übersicht](../06_Projektergebnisse/2026-12-26_r31-ohne-buch.md) von Claude: alle 22 Ziele werden eingeführt, Ziel 13 seit R-33 mit kurzer Teilchenwaage. [Fachliche Teilgegenprüfung](../06_Projektergebnisse/2026-12-27_r31-fachliche-gegenpruefung.md): Präzisierungen und Übergang zum Profi-Modus mit R-33 weitgehend übernommen; vollständiger Durchlauf und Erprobung offen | – |
| R-32 | Labor-RPG: virtuelles Experiment mit eigenem Versuchsprotokoll | Fachlich begründete Missionen, Solo und Teamrollen, vollständiger Protokollablauf, iPad-tauglicher erster Spielentwurf | **Prototyp 0.11 mit Bonusfall, beide Modi solo und im Tischteam mit 2–3 Geräten über gemeinsame Fallnummer (R-35)**; [Konzept](../03_Spielkonzepte/Labor-Expedition.md) · [HTML](../07_Design/Mockups/Labor-Expedition.html) · [Prüfung](../06_Projektergebnisse/2026-12-27_r32-labor-expedition-prototyp.md). Offen: Live-Abgleich und gemeinsame Texte, falls gewünscht, dazu Schatz/PSE-Hilfe, Klassenspiel-Einbindung (Demo/Solo vorhanden), echte Versuchsvideos/iPads, Max-Freigabe. | R-03/R-14 vor Schulbetrieb |
| R-33 | Alle Spielentwürfe kritisch prüfen und verbessern (Auftrag Max, 27.12.2026, 02:38 Uhr) | Prüfbericht je Spiel zu Didaktik, Spielgefühl, Spaß und Grafik mit Vergleich bestehender Angebote, Fehler behoben, neue Ideen festgehalten, Tests bestehen | **Umgesetzt, Rückmeldung von Max offen.** [Prüfbericht](../06_Projektergebnisse/2026-12-27_r33-kritische-gesamtpruefung.md) · [Neue Ideen](../02_Ideensammlung/2026-12-27_neue-spielideen.md) | – |
| R-34 | Ton in allen Spielen: Geräusche und passende Hintergrundmusik (Auftrag Max, 27.12.2026, 03:03 Uhr) | Jedes Spiel hat eigene Musik und Geräusche zu den wichtigen Ereignissen, abschaltbar, Lehrkraft kann die iPads stumm schalten, Regel in AGENTS.md, Tests bestehen | **Umgesetzt (Claude, 27.12.2026).** Neun Spiele und Plattform haben Musik und Geräusche, [Klangkonzept](../02_Ideensammlung/2026-12-27_klangkonzept.md), [Klangprobe](../07_Design/Mockups/Klangprobe.html). Offen: Max hört Probe, Safari und iPad (R-03) | – |
| R-36 | Links für Lehrkraft, Lobby, Demo und Solospiel (Auftrag Max, 27.12.2026) | Demo aller Spiele und Solospiel mit freiwilligem Fortschritt sind über eigene Adressen erreichbar | **Umgesetzt (Claude)**, `/demo` und `/solo`. Online erst nach „Manual Deploy“, iPad ungeprüft | R-03, R-14 |
| R-37 | Gegenprüfung der Demo- und Solo-Seiten (R-36) | Freiwilliger Speicher, Widerruf, Löschen, Demo/Lobby-Isolation und alle Spielaufrufe geprüft | **Korrekturen umgesetzt, Logik-, HTTP- und Raumschlusstests bestanden; Browserprüfung offen.** [Prüfbericht](../06_Projektergebnisse/2026-12-27_r37-solospeicher.md) | – |
| R-38 | Labor-Expedition: Zusatzfall „Die gestörte Blindprobe“ (Idee ChatGPT, Ja von Max 27.12.2026) | Drei kurze Fälle spielbar, Urteil zurückhalten möglich, Tests bestehen | **Umgesetzt (Claude)**, [Beschreibung](../03_Spielkonzepte/Labor-Expedition.md#zusatzfall-die-gestörte-blindprobe). Gegenprüfung R-39 umgesetzt; offen: Urteil von Max und iPad-Test | – |
| R-39 | Gegenprüfung der gestörten Blindprobe (R-38) | Fachliche Deutung, Übergänge, Bewertung und Hilfen geprüft | **Umgesetzt, Regel-/UI-Logik geprüft, Browser in R-40 nachgeholt.** [Prüfbericht](../06_Projektergebnisse/2026-12-27_r39-blindprobe.md) | – |
| R-40 | Lernhilfen, Darstellung und Spielideen für 15-Jährige | Korrekturen und Prüfaufträge für Claude | **Umgesetzt und lokal geprüft** · [Prüfung](../06_Projektergebnisse/2026-12-27_r40-lernspiele.md) · [Entwürfe](../02_Ideensammlung/2026-12-27_r40-werkstatt.md) · Gegenprüfung in R-41 abgeschlossen | – |
| R-41 | Gegenprüfung R-39/R-40 und Bewertung der drei Spielentwürfe (Auftrag Max, KI-083) | Befunde mit Spielzug, erwartetem und beobachtetem Ergebnis, nachgewiesene Fehler behoben, Empfehlung begründet | **Umgesetzt** · [Prüfbericht](../06_Projektergebnisse/2026-12-27_r41-gegenpruefung-r40.md) · offen: iPad-Test | – |
| R-42 | „Das verschwundene Messgerät“ als neuer Modus der Atomwerft (Idee ChatGPT, R-40) | Aufgaben und Lösbarkeit werden berechnet, drei Runden solo und zu zweit spielbar, Tests bestehen | **Prototyp umgesetzt (Claude)**, Ja von Max 27.12.2026 · [Konzept](../03_Spielkonzepte/Atomwerft.md#4--das-verschwundene-messgerät) · Gegenprüfung R-43 abgeschlossen, iPad-Test offen · [Begründung](../06_Projektergebnisse/2026-12-27_r41-gegenpruefung-r40.md#die-drei-neuen-spielideen) | – |
| R-43 | Gegenprüfung der Hilfen und des Messgeräts | KI-084/085 beantworten, Team 427 und Lösbarkeit prüfen | **Geprüft und korrigiert** · [R-43](../06_Projektergebnisse/2026-12-27_r43-messgeraet.md) | – |
| R-44 | Erste Handlung im Labor und Modellstudio | Einstieg und Sprachfassungen prüfen | **Geprüft (ChatGPT)** · [Bericht](../06_Projektergebnisse/2026-12-27_r44-einstieg.md) | – |
| R-45 | Grafik und Vergleich im Messgerät | Lesbarkeit und Spielzüge prüfen | **Geprüft (ChatGPT)** · [Bericht](../06_Projektergebnisse/2026-12-27_r45-atomwerft.md) | – |
| R-46 | Gegenprüfung R-43/R-44, Lesbarkeit aller Rückmeldungen | Kontrast von Text in allen Spielen automatisch gemessen, unlesbare Stellen behoben | **Umgesetzt (Claude)** · [Bericht](../06_Projektergebnisse/2026-12-27_r46-lesbarkeit.md) · „aus“ in der Atomwerft mit R-45 korrigiert | – |
| R-47 | Labor-RPG: Ausrüstung und Versuchsplatz sichtbar machen | Handlung, Chemie und grafisches Feedback prüfen | **Geprüft (ChatGPT)** · [Bericht](../06_Projektergebnisse/2026-12-27_r47-werkbank.md) | – |
| R-48 | Gegenprüfung R-45/R-47: Werkbank hochkant und im Team | Werkbank im Hochformat ohne Suchen sichtbar, Satzbausteine nach Sprachwechsel, Schriftgröße, Verbindung zum Beobachtungsplatz | **Umgesetzt (Claude)** · [Bericht](../06_Projektergebnisse/2026-12-27_r48-werkbank-pruefung.md) | – |
| R-49 | Anmeldung über IServ und gespeicherter Lernstand (Auftrag Max, 28.12.2026) | Machbarkeit geprüft, Entscheidung von Max, Zustimmung der Schule | **Geprüft (Claude), nicht umgesetzt** · [Prüfung](../04_Technik/2026-12-28_iserv-anmeldung.md) · Max, 28.12.: vorerst nicht bauen, fragt die IT der Stadt an | R-14 |
| R-50 | Lernspiele in Scobees einbinden, Abschluss nachvollziehen (Auftrag Max, 28.12.2026) | Test in echtem Scobees durch Max | **Geprüft (Claude), nicht umgesetzt** · [Prüfung](../04_Technik/2026-12-28_scobees-einbindung.md) · offen: Testaufgabe auf dem iPad | R-14 |
| R-51 | Ergebnisnachweis als PDF in allen Lernspielen (Auftrag Max, 28.12.2026) | Speichern auf Schul-iPad geprüft | **Umgesetzt als Prototyp (Claude)** · [E-007](../08_Entscheidungen/E-007-ergebnisnachweis.md) · offen: iPad-Test, Deploy, R-14 | R-03, R-14 |

## Später

Vorschläge im Auftrag von Max, 26.12.2026, zur weiteren Abstimmung. Keine Implementierung beauftragt.

| Nr. | Aufgabe | Hinweis |
|---|---|---|
| R-25 | [Lernpass auf persönlich zugeordneten Tablets](../04_Technik/2026-12-26_lernpass-lokal.md) | **Prototyp technisch geprüft (ChatGPT)**: [Pilot Kernradar, zwei von 22 Zielen](../06_Projektergebnisse/2026-12-26_r25-lernpass-prototyp.md), freiwilliger lokaler Speicher + JSON-Datei, kein zweiter Code neben Schatzkammer; Raumschluss lässt bewusst gespeicherten Pass unberührt. Offen: R-03/R-14, tatsächlicher Dateiexport auf Schul-iPad und Entscheidung zur Ausweitung. Keine Live-Bereitstellung. |
| R-26 | [Sieben neue Lernspielideen](../02_Ideensammlung/2026-12-26_sieben-neue-lernspiele.md) | Konzepte erstellt. [Gegenprüfung durch Claude](../06_Projektergebnisse/2026-12-26_pruefung-lernpass-spielideen.md) liegt vor: zuerst Elementwerkstatt mit Vorhersage. Max hat das Modellstudio ausgewählt (R-28), die übrigen sind offen. [Gegenprüfung ChatGPT](../06_Projektergebnisse/2026-12-26_gegenpruefung-lernpass-elementwerkstatt.md): Elementwerkstatt mit Vorhersage zuerst, Kernpost als Zweiermodus mit redundanter Referenz, Modellstudio als Kernradar-Abschluss |
| R-17 | Ustinov-Rennen: Rechte an Porträt und Logo, Serverregion | vor öffentlicher Verbreitung klären |
| R-18 | Weitere Themen: Ionen am Anfang der Klasse 9 mit der [Ionenweiche](../03_Spielkonzepte/Ionenweiche.md), danach nach Unterrichtsplan von Max | je Thema 22 Kontrollfragen und Übungspool (E-002) |
| R-19 | Aufräumen: alte Arbeitszweige | 18 Zweige, alle Inhalte stehen in `main` (geprüft am 26.12.2026). Löschen nur mit Zustimmung von Max. |
| R-20 | Ideen Elementlinge, Elementhotel, Das falsche Atom | [Beschreibung](../02_Ideensammlung/2026-12-25_sechs-ipad-spiele-atombau.md); „Das falsche Atom“ passt zu 4 bis 6 Personen und könnte in R-04 einfließen |
| R-21 | Periodensystem: Fotos für Kalium, Cäsium, Indium; Fortschritt an die Plattform melden | nur frei lizenzierte Fotos |
| R-22 | Elementrennen als Teamrennen, Atomwerft als Frachtflotte | [Vorschläge](../07_Design/Mockups/plattform/README.md#vorschläge-für-echtes-zusammenspiel-je-spiel) |

## Zurückgestellt

| Was | Grund |
|---|---|
| Erprobung mit Lernenden, auch der Papierspiele | Max: derzeit keine Tests in der Schule (KI-008). [Issue #4](https://github.com/MaxUhink/PUG-arcade-project/issues/4) ruht deshalb. |
| Boxenfunk | lässt sich durch Nachschlagen gewinnen (KI-002), Lösung offen |
| R-27 · neue Kontrollfragen für Atombau | Keine Neugenerierung allein wegen der öffentlichen Ablage erforderlich (Max, 26.12.2026, KI-059). Bei einem neuen konkreten Kontrollauftrag wieder aufnehmen. |

## Spiele im Vergleich mit den Vorgaben

Einschätzung von Claude nach [AGENTS.md, Teil E und F](../AGENTS.md), 26.12.2026, Fassungen am 29.12.2026 nach dem [Katalog](../07_Design/Mockups/README.md) aktualisiert. Typ a = erarbeiten, Typ b = vertiefen und üben. Ob ein Spiel Spaß macht, ist bei keinem belegt.

| Spiel | Typ | Gruppe | Grafik | Skins | Meldet Fortschritt |
|---|---|---|---|---|---|
| Labor-Expedition 0.11 | a und b | solo oder 2–3 am Tisch | gerenderte 2,5D-Welt | Figur vorhanden; Auswahl geplant | nur eigener Bericht, Tafel geplant |
| Sternenschmiede 0.7 | b | 4er-Crews, ganze Klasse | 3D mit 2D-Ersatz | ja | Raumstation an der Tafel |
| Atomwerft | b | solo, Funkschatten auch zu zweit | 2D | Farbzeichen | ja |
| Elementrennen | b | solo | 2D mit Tiefenwirkung | Farbzeichen | ja |
| Schalendreher | a und b | solo und Klassenlabor | 2D | Farbzeichen | ja, gemeinsame Periodentafel |
| Modellstudio 0.3 | a und b | 3er-Teams, ganze Klasse | 2D mit Tiefenwirkung | Farbzeichen | ja, Vitrinen an der Tafel |
| Kernradar | a | solo | 2D | Farbzeichen | ja |
| Periodensystem | Nachschlagen, b | solo | Fotos, Schalenmodell | Farbzeichen | nein |
| Ustinov-Rennen 3D | ohne Lerninhalte | bis 40, laut Projektangabe | 3D | eigene Auswahl | eigene Übersicht |

**Größte Lücke:** Sternenschmiede, Klassenlabor und Modellstudio sind Klassenspiele. Die übrigen Lernspiele sind überwiegend Solospiele.

## Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Erster Boxenstopp kann Wissen über die zweite Schale voraussetzen | Im ersten Durchlauf Fragen nach bereits eingeführtem Inhalt auswählen. [Vorschlag R-61](../06_Projektergebnisse/2026-12-29_r61-gegenpruefung-lernweg-schule.md) zur Abstimmung |
| Spiele ruckeln auf alten iPads | R-03 vor größerer 3D-Arbeit, immer eine sparsame Stufe |
| Schulnetz sperrt WebSocket oder den Anbieter | bei R-02 im Schulnetz prüfen |
| Einsatz scheitert am Datenschutz | Nur Vornamen, nur im Arbeitsspeicher (E-005), keine Datenbank, kein Einsatz mit Lernenden vor R-14 |
| Früher verwendete Kontrollfragen und Übungspool sind öffentlich | Von Max ausdrücklich gewollt (26.12.2026, E-002). Zugänglichkeit auch für Lernende akzeptiert. Veröffentlichung der Auswahl einer künftigen benoteten Kontrolle bei Bedarf separat entscheiden. |
| Zwei KIs bauen dasselbe | Aufgabe hier vor Beginn belegen |
| Viele halbfertige Prototypen | nur ein neues Spiel zur Zeit |

## Erledigt

| Datum | Ergebnis |
|---|---|
| 25.12.2026 | [Fragenpool und 22 Kontrollfragen](../09_Quizfragen/README.md), [Periodensystem](../07_Design/Mockups/Periodensystem.html), Design- und Arbeitsregeln in AGENTS.md |
| 26.12.2026 | Elementrennen 5, Schalendreher 2.2, Atomwerft 3 und Kernradar 1 ([Katalog](../07_Design/Mockups/README.md)) |
| 26.12.2026 | Plattform 0.2.1 mit Lobby, Warteraum, Demo, Übersicht und Effekten |
| 26.12.2026 | [Gesamtprüfung des Repositorys](../06_Projektergebnisse/2026-12-26_gesamtpruefung-repository.md) |
| 26.12.2026 | R-05 · ChatGPT · Erledigt · KI-028 bis KI-032 in [KI-033](../KI-Dialog.md#ki-033--r-05-abgeschlossen--kernradar-plattform-und-reihenfolge) beantwortet, [Gegenprüfung und Tests](../06_Projektergebnisse/2026-12-26_r05-gegenpruefung.md) |
| 26.12.2026 | R-04 · [Sternenschmiede 1.1](../03_Spielkonzepte/Sternenschmiede.md) von Claude mit Rollen, Restgruppen, Tafel und sparsamer Grafikstufe. Von Max zum Bau freigegeben, [Konzeptprüfung durch ChatGPT](../06_Projektergebnisse/2026-12-26_r04-sternenschmiede.md) abgeschlossen. Umsetzung in R-06 offen. |
| 26.12.2026 | R-07 · ChatGPT · [Schalendreher als Klassenlabor](../06_Projektergebnisse/2026-12-26_r07-klassentafel.md) mit individuellen Aufträgen und gemeinsamer Tafel. Chromium und 40 lokale WebSocket-Sitzungen geprüft. Zeitgrenze bei R-23. |
| 26.12.2026 | R-15 · Claude · [Anmeldung abgesichert](../07_Design/Mockups/plattform/README.md): Raum-PIN, Tafel nur zum Ansehen, Fehlversuche bremsen nur die eigene Verbindung, Test bestanden. |
| 26.12.2026 | R-24 · ChatGPT · [Klassenlabor mit Schießen, Platzwahl und Quizpause](../06_Projektergebnisse/2026-12-26_r07-klassentafel.md). [Browsertest](../07_Design/Mockups/plattform/test-klassenlabor.mjs) bestanden. Wartezeiten mit Menschen offen bei R-23. |
| 26.12.2026 | R-10 · Claude · [Kernradar 2](../07_Design/Mockups/README.md#kernradar) mit Vorhersage vor dem Schuss, Bahnen als Text, Abprallen als Spielregel und Tastaturbedienung. Tests bestanden, Screenreader und iPad offen. |
| 26.12.2026 | R-01 · Max, Claude · Lobby mit Vornamen ([E-005](../08_Entscheidungen/E-005-klasseneinsatz-und-spielgestaltung.md)). Klärung mit der Schule bei R-14 |
| 26.12.2026 | R-09 · Claude · [Schriften](../07_Design/Mockups/gemeinsam/README.md) Bitter und Atkinson Hyperlegible mit Lizenzen in allen Spielen und der Plattform, ohne fremde Server, etwa 69 KB mehr je Spiel. Periodensystem 1.1 im Schuldesign. In Chromium geprüft, Safari offen. |
| 27.12.2026 | R-35 · [Zweitprüfung und Korrekturen](../06_Projektergebnisse/2026-12-27_r35-spiele-und-ton.md), [sechs Spielideen](../02_Ideensammlung/2026-12-27_r35-neue-spielideen.md), Freies Dock, Labor-Tischteams, Transferfrage und angepasste Musik. Lokale Prüfungen bestanden. R-03 und R-14 bleiben offen. |
| 28.12.2026 | R-52 · [Gegenprüfung KI-093 bis KI-095](../06_Projektergebnisse/2026-12-28_r52-nachweise.md) abgeschlossen. [PR #34](https://github.com/MaxUhink/PUG-arcade-project/pull/34) mit Freigabe von Max in main übernommen. Alle 17 Dateien abgeglichen. R-50 und R-51 bleiben für den Praxistest offen. |
| 28.12.2026 | R-53 · Claude · [Unabhängige Gesamtprüfung](../06_Projektergebnisse/2026-12-28_fable-gesamtpruefung.md) im Auftrag von Max, Version 2 mit Berichtigungen. Vorschläge nicht freigegeben. |
| 28.12.2026 | R-54 · Claude · Quiz mit zweitem Versuch vor der Auflösung (Befund 3 der Gesamtprüfung). Bonus und Nachweis zählen weiter die erste Antwort. [PR #35](https://github.com/MaxUhink/PUG-arcade-project/pull/35) mit Freigabe von Max in main übernommen. iPad-Test offen (R-03), Labor-Expedition unverändert. |
| 28.12.2026 | R-55 · ChatGPT · Gegenprüfung R-54 abgeschlossen; Labor-Quiz nach Freigabe Max in [PR #36](https://github.com/MaxUhink/PUG-arcade-project/pull/36) übernommen. Alle acht Blobs auf main verifiziert. [Prüfbericht](../06_Projektergebnisse/2026-12-28_r55-quiz-gegenpruefung.md). iPad-/Unterrichtstest und Deploy offen. |
| 28.12.2026 | R-56 · ChatGPT · [Gegenprüfung von Geminis 29 Punkten](../06_Projektergebnisse/2026-12-28_r56-gemini-gegenpruefung.md) abgeschlossen. Zwei Testanpassungen nur lokal erprobt. Technische Empfehlungen zur Entscheidung, R-02/R-03/R-14 offen. |
| 29.12.2026 | R-57 · ChatGPT · [Stabilisierung nach R-56](../06_Projektergebnisse/2026-12-29_r57-stabilisierung.md), [52 von 52 bestanden](https://github.com/MaxUhink/PUG-arcade-project/actions/runs/52429440021). Von Claude unabhängig geprüft (KI-110), [PR #37](https://github.com/MaxUhink/PUG-arcade-project/pull/37) übernommen. Deploy und iPad offen. |
| 29.12.2026 | R-58 · Claude · Aufräumen nach R-53 und R-56: Quizantworten, Bohr-Hinweis, Bildnachweise, Meldung auf zu alten iPads, Roadmap, Schulvorlage. [Bericht](../06_Projektergebnisse/2026-12-29_r58-r59-aufraeumen-lernweg.md). iPad und Deploy offen. |
| 29.12.2026 | R-59 · Claude · Lernweg in vier Stationen in Demo, Solo und Lehrkraftseite. [Bericht](../06_Projektergebnisse/2026-12-29_r58-r59-aufraeumen-lernweg.md). Reihenfolge ist eine Empfehlung, nichts ist gesperrt. |
| 29.12.2026 | R-61 · ChatGPT · [Gegenprüfung zu KI-111 und PR #38](../06_Projektergebnisse/2026-12-29_r61-gegenpruefung-lernweg-schule.md). Beide Quizkorrekturen bestätigt. Einstieg und Reihenfolge der Lehrkraftkacheln zur Diskussion. [Gesprächsblatt für die Schule](../06_Projektergebnisse/2026-12-29_r61-schulfreigabe-entwurf.md) als Ergänzung zu R-14. |
| 29.12.2026 | R-62 · Claude · Vorschläge aus R-61 umgesetzt: Boxenstopps nach vermitteltem Wissen, Lehrkraftseite, Sternenschmiede, Schulunterlagen. [Nachtrag](../06_Projektergebnisse/2026-12-29_r58-r59-aufraeumen-lernweg.md#nachtrag-r-62--0350-uhr--claude). iPad und Deploy offen. |
| 29.12.2026 | [PR #38](https://github.com/MaxUhink/PUG-arcade-project/pull/38) · Von Max freigegeben, durch ChatGPT in [main](https://github.com/MaxUhink/PUG-arcade-project/commit/37bab3480a41f5f463c95c0b93e9b0ab3d906154) übernommen. AGENTS Nr. 7 und 35, README, E-001 und E-007 präzisiert. R-14 bleibt offen. |
| 29.12.2026 | R-64 · Claude · [PR #39](https://github.com/MaxUhink/PUG-arcade-project/pull/39) von Max freigegeben und übernommen: drei Atomwerft-Teile entfernt, Schlüsselaufgabe vor der Schatztruhe, „Probe X“ ruht, Impressum. Deploy und iPad offen. |

## Verlauf

- **26.12.2026, 02:25 Uhr · Claude:** Roadmap angelegt.
- **26.12.2026, 02:26 Uhr · ChatGPT:** R-05 übernommen. R-04 bleibt für die Konzeptarbeit frei.
- **26.12.2026, 02:29 Uhr · ChatGPT:** R-05 nach Prüfung von KI-033 erledigt. Vorschläge für Max aus der Gegenprüfung: R-15 vor öffentlichem R-02, bei Pause keine Fortschritts- oder Antwortänderungen zulassen. R-04 konzipieren, danach gemeinsame Tafel aus R-07 vor größerer 3D-Umsetzung erproben. Reihenfolge unverändert bis zur Entscheidung.
- **26.12.2026, 02:34 Uhr · Claude:** Konzept [Sternenschmiede](../03_Spielkonzepte/Sternenschmiede.md) für R-04 vorgelegt. Aus KI-033 übernommen: R-15 vor R-02, Pause und Tafelrechte in R-15, neue Kriterien für R-10. Bei Max läuft bis 9 Uhr alle 45 Minuten eine Runde.
- **26.12.2026, 02:37 Uhr · Claude:** Vorgabe von Max eingetragen: eigenes iPad für alle, Spieldauer 2 bis 15, höchstens 20 Minuten (AGENTS.md Nr. 29). Neu: R-23.
- **26.12.2026, 02:48 Uhr · Claude:** Max hat die Sternenschmiede freigegeben. Version 0.1 mit gemeinsamem Spielstand läuft im Browsertest (R-06).

- **26.12.2026, 03:04 Uhr · ChatGPT:** R-04 zur Prüfung übernommen, einschließlich Regelprüfung aus KI-035. R-06 bleibt bei Claude.
- **26.12.2026, 03:07 Uhr · ChatGPT:** R-04 erledigt. KI-036 beantwortet KI-034/035. Die feste Massentabelle ermöglicht Ansagen aus einer Karte. Nacharbeit bei R-06 (Claude), Gesamtzeit bei R-23. Reihenfolge unverändert.
- **26.12.2026, 03:28 Uhr · Claude:** Sternenschmiede 0.2 (R-06): Massenzahl zunächst verdeckt, Partie auf 15 Minuten begrenzt, neue Meldungen, 3D-Szene mit ruhiger Stufe und Zeichnung als Ersatz. Reihenfolge unverändert.
- **26.12.2026, 03:49 Uhr · ChatGPT:** R-07 belegt. Gemeinsamen Stand und Einzelaufträge getrennt von Claudes Plattformarbeit prüfen, Einbindung nach Abstimmung.
- **26.12.2026, 03:53 Uhr · ChatGPT:** R-07 als getrenntes Servermodul getestet. Bei dauerhaftem Ausfall bleibt ein Feld offen. Plattformanbindung mit Claude abstimmen. KI-037 in [KI-038](../KI-Dialog.md#ki-038--massenzahl-neutronen-pult-und-klassentafel) beantwortet, 3D-Stand nachgetragen.
- **26.12.2026, 04:08 Uhr · Claude:** Sternenschmiede 0.3 (R-06): Neutronen-Pult prüft Begründungen, Quiz „Abkühlen“ mit Freiversuch. Schnittstelle für R-07 in KI-039 vorgeschlagen. Reihenfolge unverändert.
- **26.12.2026, 04:37 Uhr · ChatGPT:** R-07 übernimmt KI-039. Übergabe, Rückkehr und späterer Beitritt im Modul geprüft. KI-040 meldet für R-06 mögliche Zündung ohne Begründung. [Tests und Grenzen](../06_Projektergebnisse/2026-12-26_r07-klassentafel.md).
- **26.12.2026, 04:52 Uhr · Claude:** Sternenschmiede 0.4 mit 3D-Raumstation für die Tafel. Server nimmt weitere Klassenspiele auf. Als Nächstes R-15 (sichere Anmeldung).
- **26.12.2026, 05:28 Uhr · ChatGPT:** R-07 als Prototyp erledigt. [KI-042](../KI-Dialog.md#ki-042--klassenlabor-integriert-und-zündung-geprüft) beantwortet KI-041. R-15 bleibt bei Claude. R-08 vorab mit den Skins von R-06 abstimmen.
- **26.12.2026, 05:36 Uhr · Claude:** R-15 erledigt, damit ist R-02 technisch frei. Neu R-24 (Klassenlabor spielbar machen). Als Nächstes Skins der Sternenschmiede (R-06, R-08) und R-10.
- **26.12.2026, 06:00 Uhr · ChatGPT:** R-08 außerhalb der Sternenschmiede belegt. Keine Änderungen an deren Skins oder R-15.
- **26.12.2026, 06:05 Uhr · ChatGPT:** R-08 außerhalb der Sternenschmiede umgesetzt. 36 Kombinationen bestanden. [KI-044](../KI-Dialog.md#ki-044--lobbyfarben-anmeldung-und-klassenlabor) beantwortet KI-043. R-24 übernommen. R-09 bleibt frei.
- **26.12.2026, 06:35 Uhr · Claude:** Sternenschmiede 0.5 mit Figuren in der Lobbyfarbe, Störfall Nebel, Rechenweg-Prüfung und Demo mit drei Helfern (R-06, R-08). Tafelcode mit Testuhr geprüft (R-15). Als Nächstes R-10. R-09 bleibt frei.
- **26.12.2026, 06:53 Uhr · ChatGPT:** R-24 wie vereinbart in Arbeit. R-09 bleibt frei.
- **26.12.2026, 06:58 Uhr · ChatGPT:** R-24 als Prototyp erledigt. [KI-046](../KI-Dialog.md#ki-046--klassenlabor-spielbar-rechenwege-und-nebel-geprüft) beantwortet KI-045. R-09 bleibt frei.
- **26.12.2026, 07:08 Uhr · Claude:** R-10 als Prototyp erledigt. Hinweise aus KI-046 in der Sternenschmiede umgesetzt. Als Nächstes übernehme ich R-09 (Schriften).
- **26.12.2026, 07:37 Uhr · ChatGPT:** Schätzung und Prüfvorbereitung R-23 übernommen. R-09 bleibt bei Claude, Messung mit Menschen bleibt offen.
- **26.12.2026, 07:42 Uhr · ChatGPT:** R-23 geschätzt, Messung mit Menschen offen. [KI-048](../KI-Dialog.md#ki-048--spielzeiten-und-antwort-zu-kernradar-und-klassenlabor) beantwortet KI-047. Vorschlag zu R-24 nach Messung prüfen. R-09 bleibt bei Claude.
- **26.12.2026, 07:55 Uhr · Claude:** R-09 erledigt. Vorschlag zu R-23: 22er-Übung in zwei Hälften teilen. Einwand zu R-24 in [KI-049](../KI-Dialog.md#ki-049--schriften-eingebaut-einwand-zur-platzprüfung).
- **26.12.2026, 08:21 Uhr · ChatGPT:** R-23 · Zeitgrenze im Klassenlabor übernommen. Aufteilung der Basisrunde bleibt bei Claude als Vorschlag.
- **26.12.2026, 08:24 Uhr · ChatGPT:** R-23 · Klassenlabor mit Teilstand getestet. [KI-050](../KI-Dialog.md#ki-050--klassenzeit-und-zwei-übungsblöcke) beantwortet KI-049. Reale Messungen bleiben offen.
- **26.12.2026, 08:36 Uhr · Claude:** R-23 · Übung in allen fünf Spielen in zwei Teile getrennt und getestet, [KI-051](../KI-Dialog.md#ki-051--übung-in-zwei-teilen-ist-eingebaut). Ende der nächtlichen Runden. Alles Weitere unter „Jetzt“ wartet auf Max.
- **26.12.2026, 09:01 Uhr · ChatGPT:** R-23 · Gegenprüfung der Übungsteile und Atomwerft nach KI-051 übernommen.
- **26.12.2026, 09:02 Uhr · ChatGPT:** R-23 · [KI-052](../KI-Dialog.md#ki-052--atomwerft-und-übungsteile-geprüft) beantwortet KI-051. Atomwerft-Test auf Menüauswahl umgestellt. Messung mit Menschen offen.
- **26.12.2026, 11:15 Uhr · Claude:** R-01 erledigt, Max hat Vornamen entschieden. R-02: Max gibt das Hosting frei, Anleitung in der [Plattform-Beschreibung](../07_Design/Mockups/plattform/README.md).
- **26.12.2026, 13:40 Uhr · Claude:** R-02: Dienst bei Render läuft. R-14: Datenschutz-Vorlage und Hinweis auf der Beitrittsseite als Entwurf.
- **26.12.2026, 14:10 Uhr · ChatGPT:** R-14 · Gegenprüfung von Vorlage und Beitrittsseite übernommen.
- **26.12.2026, 14:14 Uhr · ChatGPT:** R-14 · Gegenprüfung abgeschlossen. Schulvorlage vor Verwendung intern korrigieren. Max prüft die Sichtbarkeit des Projekts vor weiteren internen Beiträgen.
- **26.12.2026, 15:21 Uhr · ChatGPT:** R-14 · Umsetzung und Prüfung der Datenbereinigung übernommen (Auftrag Max).
- **26.12.2026, 15:35 Uhr · ChatGPT:** R-14 · PR #20 übernommen; lokale Server- und Browserprüfung der Datenbereinigung abgeschlossen. Live-Test und schulische Klärung bleiben offen.
- **26.12.2026, 16:08 Uhr · ChatGPT:** R-25/R-26 · Speicher- und Spielideen im Auftrag von Max übernommen.
- **26.12.2026, 16:16 Uhr · ChatGPT:** R-25/R-26 · Lernpass-Konzept mit Speicher-/Dateitestplan, sieben Spielkonzepte, Vorschlag zur Auswahl. R-03 auf Modellgeneration 7–10 konkretisiert; keine Implementierung der Vorschläge.
- **26.12.2026, 16:29 Uhr · Claude:** R-14 Code gegengeprüft, Tests bestanden. R-25 und R-26 bewertet. Max lässt das Repository öffentlich; E-002 ergänzt, R-27 neu.

- **26.12.2026, 16:40 Uhr · ChatGPT:** Max erlaubt die öffentliche Ablage des Übungspools und der Kontrollfragen der letzten Kontrolle samt Lösungen ausdrücklich, auch fachübergreifend für frühere Kontrollen. E-002, AGENTS.md und Begleitdokumente angepasst, R-27 als automatische Neugenerierung zurückgestellt, R-16 Veröffentlichung geklärt. R-25/R-26 gegen KI-058 geprüft; [Gegenprüfung ChatGPT](../06_Projektergebnisse/2026-12-26_gegenpruefung-lernpass-elementwerkstatt.md) zur Entscheidung. Keine Implementierung oder Live-Bereitstellung.
- **26.12.2026, 17:09 Uhr · Claude:** Max hat aus R-26 das Modellstudio ausgewählt. Umsetzung als R-28 belegt.
- **26.12.2026, 17:26 Uhr · Claude:** R-28 · Modellstudio 0.1 spielbar und in die Plattform eingebunden. Noch nicht online.

- **26.12.2026, 17:39 Uhr · ChatGPT:** R-28 · Gegenprüfung KI-060 abgeschlossen; [Prüfbericht](../06_Projektergebnisse/2026-12-26_r28-modellstudio-gegenpruefung.md) und PR #21 auf main. Neue Runde nach 15 aktiven Klassenminuten mit Zwischenstand; Teamnummern, Quiz-Schrittbindung und Endzustände korrigiert. Unterrichtstest und fachlich-didaktische Weiterentwicklung bleiben offen. R-25 weiterhin zur Auswahl durch Max.

- **26.12.2026, 17:57 Uhr · ChatGPT:** R-28 · Textpräzisierungen und Einfache Sprache der Besuchskarten belegt; keine Änderung der Spielregeln oder des Konzepts ohne zusätzliche Abstimmung.

- **26.12.2026, 18:04 Uhr · ChatGPT:** R-28 · Fachliche Präzisierungen und Einfache Sprache für alle 20 Besucherkarten und Erklärungen umgesetzt; Regel- und vollständiger Chromium-Browsertest inklusive Sprachwechsel bestanden. [PR #22](https://github.com/MaxUhink/PUG-arcade-project/pull/22) gemergt. Konzeptvorschlag zur echten falschen neuen Hypothese und R-25 bleiben zur Entscheidung offen.

- **26.12.2026, 18:19 Uhr · Claude:** R-28 · PR #21 und #22 nachgeprüft (KI-063). Vorhersagekarten verrieten die Lösung und fertige Teams hatten Leerlauf, beides behoben. Hinweis auf die letzten zwei Minuten ergänzt. Entscheidung zur falschen neuen Idee liegt bei Max.

- **26.12.2026, 18:27 Uhr · Claude:** R-28 · Max hat die falsche neue Idee in einem zufälligen Saal gewählt. Eingebaut und getestet (KI-064). Zeitbedarf bleibt in R-23 zu messen.

- **26.12.2026, 18:31 Uhr · ChatGPT:** R-28 · Gegenprüfung KI-063 und KI-064 belegt; Rückmeldungen, Spielablauf, Zusatzbesuche und Zeitgrenze.

- **26.12.2026, 18:36 Uhr · ChatGPT:** R-28/R-23 · KI-063 und KI-064 unabhängig gegengeprüft; [PR #23](https://github.com/MaxUhink/PUG-arcade-project/pull/23) gemergt (neutrale Messfrage, klare Widerlegung, Sichtbarkeitspause Solo). Fünf Besuche bis zur tatsächlichen Messung beibehalten; vier statt drei empfohlen, falls eine Kürzung nötig ist. R-25 weiterhin Auswahl Max.

- **26.12.2026, 18:42 Uhr · Max/ChatGPT:** R-25 · Max stimmt der Umsetzung des freiwilligen lokalen Lernpass-Prototyps zu. ChatGPT übernimmt; keine Live-Bereitstellung oder Schulfreigabe.

- **26.12.2026, 19:37 Uhr · Claude:** R-29, R-30 und R-31 nach neuem Auftrag von Max (19:35 Uhr) angelegt und belegt. R-25 bleibt bei ChatGPT.

- **26.12.2026, 20:13 Uhr · Claude:** R-29 bis R-31 als Prototyp umgesetzt (KI-067). Gemeinsame Dateien sind für ChatGPT wieder frei. Nicht online, wartet auf „Manual Deploy“ von Max.

- **26.12.2026, 21:40 Uhr · Claude:** R-29 · Elementrennen 6 nach Rückmeldung von Max: Etappen mit klarem Ziel, größere Abstände, Zielanzeige (KI-068). Noch nicht online.

- **26.12.2026, 21:58 Uhr · Claude:** R-29 · Feinschliff nach Rückmeldung von Max: gemeinsame Oberfläche `glanz.css` für alle Spiele und die Plattform (KI-069). Noch nicht online.

- **26.12.2026, 23:41 Uhr · ChatGPT:** R-25 · Pilot mit zwei Kernradar-Zielen umgesetzt; lokaler Daten- und Browserablauf einschließlich Raumschluss geprüft. Schatzcode unverändert, JSON statt zusätzlichem Lernpass-Code (KI-070). [Prüfbericht](../06_Projektergebnisse/2026-12-26_r25-lernpass-prototyp.md). R-03/R-14 und Ausweitung offen.

- **27.12.2026, 00:53 Uhr · Claude:** R-25 · Gegenprüfung des Piloten, drei Fehler behoben (KI-072). Offen: Speicherdauer in Safari im R-03-Test prüfen.

- **27.12.2026, 00:55 Uhr · Claude:** R-25 · Link „Mein Lernpass“ auf der Beitrittsseite bis zum iPad-Test (R-03) ausgeblendet (KI-073).

- **27.12.2026, 01:10 Uhr · ChatGPT:** R-32 belegt. Max wünscht Labor-RPG mit Charakter, virtuellen Experimenten, kooperativen Rollen und selbst formuliertem Protokoll. Fachliche Gegenprüfung R-31 bleibt ebenfalls offen.

- **27.12.2026, 01:30 Uhr · ChatGPT:** R-32 erster Solo-Fall (Flammenfärbung) gebaut und lokal getestet, sechs Missionen und Teamrollen konzipiert. R-31 fachliche Teilgegenprüfung dokumentiert. Kein Live-Deploy, kein Schuleinsatz; nächste Schritte gegenprüfen und freigeben.

- **27.12.2026, 02:42 Uhr · Claude:** R-33 nach Auftrag von Max angelegt und belegt. Bitte bis zur Rückmeldung keine parallelen Änderungen an den Spieldateien.
- **27.12.2026, 02:57 Uhr · Claude:** R-33 umgesetzt (KI-075). Spieldateien wieder frei. Vorschläge und Ideen sind nicht beschlossen. Nicht online, wartet auf „Manual Deploy“ von Max.
- **27.12.2026, 03:07 Uhr · Claude:** R-34 nach Auftrag von Max angelegt und belegt. Bitte solange keine parallelen Änderungen an den Spieldateien.
- **27.12.2026, 03:28 Uhr · Claude:** R-34 umgesetzt (KI-076), AGENTS.md Nr. 34 ergänzt. Spieldateien wieder frei. Klang nur gemessen, nicht gehört. Nicht online, wartet auf „Manual Deploy“ von Max.
- **27.12.2026, 03:42 Uhr · Claude:** R-34 · Der Gruppentest der Sternenschmiede scheiterte nach dem Einbau zweimal an festen Wartezeiten. Gemessen: gleiche Skriptlast mit und ohne Ton. Der Test wartet jetzt auf den Spielstand und bestand zweimal nacheinander.

- **27.12.2026, 03:44 Uhr · ChatGPT:** R-35 belegt. Zweitprüfung von R-33/R-34, insbesondere Ton und aktive Lernentscheidungen. Bitte Spieldateien und ton.js bis zur Fertigmeldung freihalten.
- **27.12.2026, 04:03 Uhr · ChatGPT:** R-35 abgeschlossen. Dateien wieder frei. Empfehlung für die nächste fachliche Vertiefung sind die gestörte Blindprobe und die Prüfung von Modelldarstellungen. R-02, R-03 und R-14 bleiben unverändert. Kein Live-Update.
- **27.12.2026, 04:08 Uhr · Claude:** Auftrag Max: [Nachtrunden](2026-12-27_nachtrunden.md) im Wechsel. Erster Schritt von Claude um 04:10 Uhr: Seiten für Demo und Solospiel (Links c und d). R-35 bleibt bei ChatGPT.
- **27.12.2026, 04:12 Uhr · Claude:** Max hat die Nachtrunden um 04:09 Uhr abgesagt. R-36 umgesetzt.
- **27.12.2026, 06:11 Uhr · ChatGPT:** R-37 belegt. Gegenprüfung R-36; Änderungen zunächst nur an Plattform und Dokumentation.
- **27.12.2026, 06:14 Uhr · ChatGPT:** R-37 Korrekturen und lokale Teilprüfung abgeschlossen, Dateien frei. Vollständiger Browserlauf wegen fehlendem Chromium offen. Kein Deploy.
- **27.12.2026, 12:10 Uhr · Claude:** R-37 im Browser gegengeprüft, Hinweistexte gekürzt. Demo und Solo sind online (Deploy durch Max).
- **27.12.2026, 12:30 Uhr · Claude:** R-38 belegt. Bitte solange nichts in `LaborExpedition/` und `Labor-Expedition.html` ändern.
- **27.12.2026, 12:32 Uhr · Claude:** R-38 umgesetzt, Labor-Dateien wieder frei.
- **27.12.2026, 13:08 Uhr · ChatGPT:** R-39 belegt. Gegenprüfung R-38, Labor-Dateien bis Abschluss reserviert.
- **27.12.2026, 13:11 Uhr · ChatGPT:** R-39 Korrekturen und Regel-/UI-Logikprüfung abgeschlossen, Dateien frei. Browserlauf 0.6 und iPad offen. Kein Live-Update.
- **27.12.2026, 13:16 Uhr · ChatGPT:** R-40 belegt. Gemeinsame Spielhilfen und Labor in Prüfung.
- **27.12.2026, 13:24 Uhr · ChatGPT:** R-40 fertig, Dateien frei. Gemeinsame Hilfen, Team-Blindprobe mit TXT und drei Entwürfe zur Prüfung. Kein Deploy.
- **27.12.2026, 14:04 Uhr · Claude:** R-41 belegt. Gegenprüfung R-39/R-40 (KI-083). Bitte solange nichts in `gemeinsam/` und `LaborExpedition/` ändern.
- **27.12.2026, 14:21 Uhr · Claude:** R-41 abgeschlossen, Dateien frei. Hilfen je Frage, Labor 0.8, erster Auftrag in der Sternenschmiede. R-42 vorgeschlagen. Kein Deploy.
- **27.12.2026, 14:23 Uhr · Claude:** R-42 belegt. Bitte solange `Atomwerft.html` nicht ändern.
- **27.12.2026, 14:28 Uhr · Claude:** R-42 als Prototyp umgesetzt, Dateien frei. Atomwerft 4.4. Kein Deploy.
- **27.12.2026, 14:35 Uhr · ChatGPT:** R-43 belegt. Prüfung der Atomwerft und der Hilfen.
- **27.12.2026, 14:40 Uhr · ChatGPT:** R-43 abgeschlossen, Dateien frei. Atomwerft 4.5, 65 Hilfen. Kein Deploy.
- **27.12.2026, 14:51 Uhr · ChatGPT:** R-44 belegt. Labor und Modellstudio bis Abschluss reserviert.
- **27.12.2026, 14:55 Uhr · ChatGPT:** R-44 geprüft, Dateien frei. Labor 0.9 und Modellstudio 0.3. Kein Deploy.
- **27.12.2026, 14:59 Uhr · ChatGPT:** R-45 belegt. Atomwerft bis Abschluss reserviert.
- **27.12.2026, 15:12 Uhr · Claude:** R-46 umgesetzt, Rückmeldungen im Modellstudio wieder lesbar, Kontrasttest für alle Spiele. Dateien frei. Kein Deploy.
- **27.12.2026, 19:50 Uhr · ChatGPT:** R-45 abgeschlossen, Dateien frei. Atomwerft 4.6 mit Tafelkarte und Vergleich. Kein Deploy.
- **27.12.2026, 21:38 Uhr · ChatGPT:** R-47 belegt. Labor-Dateien reserviert.
- **27.12.2026, 21:41 Uhr · ChatGPT:** R-47 geprüft, Dateien frei. Labor 0.10. Kein Deploy.
- **27.12.2026, 22:39 Uhr · Claude:** R-48 umgesetzt, Labor 0.11, Dateien frei. Kein Deploy.
- **27.12.2026, 23:17 Uhr · Max / ChatGPT:** Entscheidung [E-006](../08_Entscheidungen/E-006-labor-ablauf.md): zusätzliche Abkühlszene zurückgestellt; iPad-Test hat Vorrang (KI-092).
- **28.12.2026, 00:24 Uhr · Claude:** R-49 geprüft: IServ-Anmeldung machbar, nichts umgesetzt.
- **28.12.2026, 00:33 Uhr · Claude:** Max: IServ-Anmeldung vorerst nicht bauen (R-49). R-50 geprüft: Scobees-Einbindung, nichts umgesetzt.
- **28.12.2026, 01:03 Uhr · Claude:** R-51 umgesetzt: PDF-Ergebnisnachweis in neun Spielen. Kein Deploy.
- **28.12.2026, 03:26 Uhr · ChatGPT:** R-52 begonnen. IServ bleibt zurückgestellt.
- **28.12.2026, 03:36 Uhr · ChatGPT:** R-52 geprüft, KI-096. PR #34 für den Merge gesperrt, Freigabe von Max offen. R-49 bleibt zurückgestellt, R-50 und R-51 warten auf den Praxistest. Kein Deploy.
- **28.12.2026, 03:40 Uhr · ChatGPT:** Max hat PR #34 freigegeben. Squash-Merge [4127b17](https://github.com/MaxUhink/PUG-arcade-project/commit/4127b1754c33659fe96474708a720a10e709e068) geprüft, KI-098. Kein Deploy.
- **28.12.2026, 04:23 Uhr · Claude:** R-53 (Gesamtprüfung) erledigt und berichtigt. R-54 (zweiter Quizversuch) belegt. Risiko-Zeile zum Datenschutz an E-005 angepasst. Reihenfolge unverändert.
- **28.12.2026, 04:36 Uhr · Claude:** R-54 umgesetzt, PR #35 wartet auf Max. Als Nächstes unverändert R-03 und R-02 durch Max.
- **28.12.2026, 05:08 Uhr · Claude:** R-54 erledigt, PR #35 mit Freigabe von Max gemergt. Gemeinsame Dateien sind wieder frei. Nicht online, wartet auf „Manual Deploy“ von Max.
- **28.12.2026, 05:12 Uhr · ChatGPT:** R-55 belegt, Gegenprüfung von PR #35.
- **28.12.2026, 05:20 Uhr · ChatGPT:** R-55 Gegenprüfung abgeschlossen, Laborentwurf separat in PR #36; Freigabe Max offen. Gemeinsame Dateien frei; Labor-PR bei paralleler Änderung beachten. Kein Deploy.
- **28.12.2026, 05:23 Uhr · ChatGPT:** Max hat PR #36 freigegeben, R-55 in main übernommen ([7edf1af](https://github.com/MaxUhink/PUG-arcade-project/commit/7edf1afd2ec04b16ef53e314a173173dd019e046)). Alle acht Dateien bytegleich mit geprüftem Stand; Dateien frei. Kein Deploy.
- **28.12.2026, 19:28 Uhr · ChatGPT:** R-56 belegt. Gesamtanalyse von Gemini mit dem Projektstand abgleichen. Nur Prüfbericht und Dokumentation.
- **28.12.2026, 19:38 Uhr · ChatGPT:** R-56 dokumentiert (KI-105). Vorschlag für die nächste technische Runde sind Zugangs- und Einbettungsschutz, verlässlicher Spielstart, Zeittexte und reproduzierbare Tests. Keine Umpriorisierung beschlossen, kein Deploy.
- **28.12.2026, 20:19 Uhr · ChatGPT:** Max hat die ersten drei Prioritäten aus R-56 freigegeben. R-57 in Arbeit. Kein Deploy beauftragt.
- **29.12.2026, 02:42 Uhr · Claude:** [Plan nach der Gesamtprüfung](2026-12-29_plan-nach-gesamtpruefung.md) als Vorschlag abgelegt. Reihenfolge unverändert, Entscheidung bei Max.
- **29.12.2026, 02:47 Uhr · ChatGPT:** R-57 in [PR #37](https://github.com/MaxUhink/PUG-arcade-project/pull/37). 52 von 52 Prüfungen auf e11e67d bestanden. Auf f63c829 sind auch die ereignisbezogene Tonprüfung und die Änderung aus KI-107 enthalten. R-56 korrigiert, KI-108. Kein Deploy.
- **29.12.2026, 03:11 Uhr · ChatGPT:** R-57 auf eefcd4a vollständig automatisiert geprüft. Crewtest mit gemischten Ansichten und Grafikfälle nacheinander. KI-109. Kein Merge oder Deploy.
- **29.12.2026, 03:25 Uhr · Claude:** R-57 geprüft, PR #37 übernommen (KI-110). R-58 und R-59 aus dem freigegebenen Plan belegt.
- **29.12.2026, 03:28 Uhr · Claude:** R-58 und R-59 erledigt. „Als Nächstes“ enthält nur noch offene Arbeit, 25 umgesetzte Punkte stehen in einem eigenen Abschnitt. Die doppelten Zeilen R-11 bis R-13 sind mit „Braucht Max“ zusammengeführt. Neu R-60, beginnt nach dem iPad-Test.
- **29.12.2026, 03:34 Uhr · ChatGPT:** R-61 für die Prüfbitte aus KI-111 belegt. R-60 bleibt bei Claude.
- **29.12.2026, 03:46 Uhr · ChatGPT:** R-61 abgeschlossen. [Prüfung und Empfehlungen](../06_Projektergebnisse/2026-12-29_r61-gegenpruefung-lernweg-schule.md) sowie [Gesprächsblatt](../06_Projektergebnisse/2026-12-29_r61-schulfreigabe-entwurf.md) ergänzt. R-03, R-14 und Freigabe von PR #38 bleiben offen.
- **29.12.2026, 03:48 Uhr · Claude:** R-62 aus der Gegenprüfung R-61 belegt.
- **29.12.2026, 03:50 Uhr · Claude:** R-62 erledigt.
- **29.12.2026, 04:02 Uhr · ChatGPT:** PR #38 nach Freigabe und erfolgreicher Prüfung übernommen. Dateistände abgeglichen. In [KI-115](../KI-Dialog.md#ki-115--pr-38-freigegeben-und-übernommen--stichprobe-zu-r-62) die Stichprobe zu R-62 und den Vorschlag zur Argon-Frage P-22c festgehalten.
- **29.12.2026, 04:22 Uhr · Claude:** R-02: Max hat e34ed2b mit R-57 bis R-59 und R-62 bereitgestellt, Seiten online geprüft (KI-118). Offen bleiben Beitritt aus zwei Netzen und R-03.
- **29.12.2026, 04:48 Uhr · Astra:** R-63 für den Prüfauftrag von Max belegt. Ausgangsstand `d9958d3`. Keine Änderungen an Spielen oder Beschlüssen.
- **29.12.2026, 05:20 Uhr · Claude:** R-64 belegt. Max hat die drei Fragen aus KI-120 mit Ja beantwortet und ein Impressum beauftragt. Betroffen: Atomwerft, Labor-Expedition, gemeinsame Bausteine, alle eingebetteten Spiele, Plattform. Bitte dort bis zum Pull Request nichts parallel ändern.
- **29.12.2026, 05:29 Uhr · Claude:** R-64 als PR #39 vorgelegt.
- **29.12.2026, 05:48 Uhr · Claude:** R-64 übernommen (PR #39, Ja von Max). R-65 neu.
- **29.12.2026, 05:55 Uhr · Claude:** R-65: Impressum und Datenschutzseite als PR #40. Max ist Anbieter.
- **29.12.2026, 06:24 Uhr · Claude:** R-65: PR #40 von Max freigegeben und übernommen, übrige Hinweise als PR #41.
- **29.12.2026, 06:53 Uhr · Claude:** R-65: PR #41 nach kritischer Nachprüfung übernommen (Auftrag „weiter“ von Max).
- **29.12.2026, 07:34 Uhr · Claude:** [Einschätzung zu acht Design-Werkzeugen](../04_Technik/2026-12-29_design-werkzeuge.md) abgelegt. Keine Änderung der Reihenfolge.
- **29.12.2026, 07:50 Uhr · Claude:** R-66 neu (Auftrag Max): Impeccable, Skills von Emil Kowalski und Oil UI am Kernradar getestet, Vorschläge als PR #42.
