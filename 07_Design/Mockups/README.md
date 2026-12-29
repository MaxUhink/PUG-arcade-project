# Mockups

Eigene UI-Entwürfe und Prototyp-Screenshots; Versionsnummer und Datum im Dateinamen oder im Katalog festhalten.

## Aktuelle spielbare Entwürfe

**29.12.2026, 05:28 Uhr · Claude · R-64, Ja von Max** · Vor der Schatztruhe steht in allen Spielen mit Truhe eine [Schlüsselaufgabe](gemeinsam/README.md#schlüsselaufgabe). Jede Startseite nennt unter „Mehr“ das Impressum, die Plattform zusätzlich unter `/impressum`.

**28.12.2026, 03:33 Uhr · ChatGPT · R-52** · [PDF-Nachweise je Runde](gemeinsam/README.md#runden-im-nachweis--r-52) in allen acht Lernspielen und der Schatzkammer. Die Blindprobe und die Lernpass-Übung haben nun ebenfalls einen PDF-Abschluss. Schul-iPad und Scobees offen.

Stand 27.12.2026, 14:28 Uhr (Claude). Alle acht Lernspiele, die Schatzkammer und die Lobby haben [Musik und Geräusche](#ton-in-allen-spielen). Die Spiele verwenden das gemeinsame PUG-Design mit den eingebetteten Schriften Bitter und Atkinson Hyperlegible. Bei der Labor-Expedition sind Schatztruhe und Klassenspiel-Anbindung noch offen; Demo und Solo sind angebunden. Die Tabelle nennt die aktuelle Fassung, die Abschnitte darunter dokumentieren den Verlauf. [Zweitprüfung und Änderungen](../../06_Projektergebnisse/2026-12-27_r35-spiele-und-ton.md).

| Spiel | Fassung | Beschreibung |
|---|---|---|
| [Labor-Expedition](Labor-Expedition.html) | 0.12 | Die gestörte Blindprobe, solo oder im Tischteam. [„Die Probe X“](#labor-expedition) ruht seit 29.12.2026 bis zur Überarbeitung (R-64) |
| [Modellstudio](Modellstudio.html) | 0.3 | [Klassenspiel für 3er-Teams](#modellstudio) |
| [Sternenschmiede](Sternenschmiede.html) | 0.8 | [Klassenspiel für 4er-Crews](#sternenschmiede) |
| [Atomwerft](Atomwerft.html) | 5.0 | [Messgerät weg!](#atomwerft-44-messgerät-weg) und Freies Dock. Frachtflug, Dock 18 und Funkschatten am 29.12.2026 entfernt (R-64) |
| [Elementrennen](Elementrennen.html) | 7.3 | Boxenstopps fragen nur Eingeführtes (R-62). [Neun Etappen, Teilchenwaage, Rätsel-Rennen](#überarbeitung-nach-der-gesamtprüfung) |
| [Schalendreher](Schalendreher.html) | 2.3 | [Reise und Aufträge](#schalendreher-version-2) |
| [Kernradar](Kernradar.html) | 2.2 | [fünf Level](#kernradar) |
| [Periodensystem](Periodensystem.html) | 3.2 | Transferfrage im ersten Fall, zehn Fälle als Element-Detektiv, dazu [Nachschlagen und Übung](#interaktives-periodensystem) |
| [Schatzkammer](Schatzkammer.html) | 0.3 | Selbstprüfung vor dem Merksatz. Gesammelte Übungsfragen mit persönlichem Code |
| [Plattform](plattform/README.md) | 0.5 | Anmeldung, Lobby, Übersicht, Effekte |
| [Klangprobe](Klangprobe.html) | 1 | Alle Stücke und Geräusche zum Anhören, kein Spiel |

**Übung in zwei Teilen, 26.12.2026, 08:36 Uhr, Claude (R-23):** „Periodensystem üben“ (Ziele 1–8 und 21–23) und „Atombau üben“ (Ziele 9–17, 19 und 20) ersetzen in allen fünf Spielen die Runde mit 22 Fragen. Jedes Ziel kommt genau einmal vor, gemischt wird nur innerhalb eines Teils. Nach dem ersten Teil kann man aufhören oder weitermachen. [Test](../../06_Projektergebnisse/tests/test_uebungshaelften.mjs) in Chromium bei 390 und 1024 px bestanden.
- **Design:** Knöpfe und Abschlussseite wie bisher, Voll-Logo im Ergebnis.
- **Touch:** nur Tippen, keine neuen Gesten.

## Ton in allen Spielen

**27.12.2026, 03:28 Uhr, Claude (R-34, Auftrag von Max).** Jedes Spiel hat ein eigenes Musikstück und Geräusche zu seinen Ereignissen. [Klangkonzept](../../02_Ideensammlung/2026-12-27_klangkonzept.md), [Technik](gemeinsam/README.md#ton).

- **Design:** Runder Lautsprecherknopf links neben „Einfache Sprache“, in der Sternenschmiede neben „Hilfe“. Petrol für an, rot durchgestrichen für aus. Eine kurze Blase nennt den neuen Zustand.
- **Touch:** 46 × 46 px, ein Tipp wechselt zwischen Musik und Geräuschen, nur Geräuschen und aus. Geprüft bei 1024 × 768, 768 × 1024 und 390 × 844 im Chromium-Browser, nicht auf einem iPad.

## Plattformansichten

| Ansicht | Datei | Status | Kommentar |
|---|---|---|---|
| Anmeldung, Spielauswahl, Lobby, Übersicht, Tafelansicht | [plattform](plattform/README.md) | Entwurf 0.5 | 27.12.2026, Claude |
| Öffentliche Startseite | Offen | Geplant | Bisher gibt es nur Beitritt und Anmeldung |

## Ideenskizzen zu Lernspielen

Einfache Skizzen von Claude, 25.12.2026, Version 1. Sie erklären die [Ideen zu Atombau und Periodensystem](../../02_Ideensammlung/2026-12-25_lernspiele-atombau-periodensystem.md) und legen keine Stilrichtung fest.

| Ansicht | Datei | Status |
|---|---|---|
| Atom-Peilung | [2026-12-25_atom-peilung-v01.svg](2026-12-25_atom-peilung-v01.svg) | Idee |
| Lückenjäger | [2026-12-25_lueckenjaeger-v01.svg](2026-12-25_lueckenjaeger-v01.svg) | Idee |
| Goldfolie | [2026-12-25_goldfolie-v01.svg](2026-12-25_goldfolie-v01.svg) | Idee |
| Sicherheitsabstand | [2026-12-25_sicherheitsabstand-v01.svg](2026-12-25_sicherheitsabstand-v01.svg) | Idee |
| Elektronenbörse | [2026-12-25_elektronenboerse-v01.svg](2026-12-25_elektronenboerse-v01.svg) | Idee |
| Chlor-Fischen | [2026-12-25_chlor-fischen-v01.svg](2026-12-25_chlor-fischen-v01.svg) | Idee |

## Fünf weitere Spielansichten für Chemie 8

**Entwurf · Version 1 · 25.12.2026 · 15:14 Uhr (Europe/Berlin) · ChatGPT**

Eigene schematische SVG-Ansichten zur Diskussion, ohne externe Bildelemente. [Zum Spielvergleich](../../02_Ideensammlung/2026-12-25_chemie-8-fuenf-spielentwuerfe.md).

| Spielanleitung | Ansicht | Status |
|---|---|---|
| [Linienwechsel](../../03_Spielkonzepte/Linienwechsel.md) | [2026-12-25_linienwechsel-v01.svg](2026-12-25_linienwechsel-v01.svg) | Entwurf |
| [Schalenwerft](../../03_Spielkonzepte/Schalenwerft.md) | [2026-12-25_schalenwerft-v01.svg](2026-12-25_schalenwerft-v01.svg) | Entwurf |
| [Kernarchiv](../../03_Spielkonzepte/Kernarchiv.md) | [2026-12-25_kernarchiv-v01.svg](2026-12-25_kernarchiv-v01.svg) | Entwurf |
| [Einspruch](../../03_Spielkonzepte/Einspruch.md) | [2026-12-25_einspruch-v01.svg](2026-12-25_einspruch-v01.svg) | Entwurf |
| [Ionenweiche](../../03_Spielkonzepte/Ionenweiche.md) | [2026-12-25_ionenweiche-v01.svg](2026-12-25_ionenweiche-v01.svg) | Entwurf |

## Sechs iPad-Spiele zum Atombau

**Idee · Version 1 · 25.12.2026 · 15:54 Uhr (Europe/Berlin) · Claude** · [Zu den Spielideen](../../02_Ideensammlung/2026-12-25_sechs-ipad-spiele-atombau.md)

| Ansicht | Datei | Status |
|---|---|---|
| Elementrennen, spielbar | [HTML](2026-12-25_elementrennen-v01.html) · [Spielbild](2026-12-25_elementrennen-v01.png) | Entwurf, in Chromium getestet |
| Elementrennen mit Boxenstopps, spielbar | [HTML, Version 2](2026-12-25_elementrennen-v02.html) | Entwurf, Stand 17:19 Uhr, in Chromium getestet |
| Schalendreher | [2026-12-25_schalendreher-v01.svg](2026-12-25_schalendreher-v01.svg) | Idee |
| Kernradar | [2026-12-25_kernradar-v01.svg](2026-12-25_kernradar-v01.svg) | Idee |
| Elementlinge | [2026-12-25_elementlinge-v01.svg](2026-12-25_elementlinge-v01.svg) | Idee |
| Elementhotel | [2026-12-25_elementhotel-v01.svg](2026-12-25_elementhotel-v01.svg) | Idee |
| Das falsche Atom | [2026-12-25_falsches-atom-v01.svg](2026-12-25_falsches-atom-v01.svg) | Idee |

## Atomwerft · Ende Klasse 8

**Entwurf · Version 1 · 25.12.2026 · 17:10 Uhr (Europe/Berlin) · ChatGPT**

[Spielbarer HTML-Entwurf](Atomwerft.html) · [Titelillustration](Atomwerft-Vorschau.svg) · [Spielkonzept](../../03_Spielkonzepte/Atomwerft.md)

Eigene Vektorgrafiken für PUG arcade, keine externen Medien. Die Illustration zeigt die drei Spielmechaniken. Die Gestaltung ist ein Vorschlag. Das HTML enthält keine externen Abhängigkeiten.

## Spielbare Entwürfe mit gemeinsamem Fragenpool

**25.12.2026 · 17:25 Uhr (Europe/Berlin) · ChatGPT · Status Entwurf** · Die Grafiken stammen aus den jeweiligen Entwürfen. Es wurden keine fremden Medien ergänzt.

- [Atomwerft v2](Atomwerft.html) · Frachtflug, Dock 18 und Funkschatten. Quizpausen, Schutzschild, Teamradar und vier Aufgaben mit Schalenbild.
- [Elementrennen v4](Elementrennen.html) · Version 4 von Claude mit aufklappbarem Periodensystem, Version 3 von ChatGPT als Weiterentwicklung von Claudes [Version 2](2026-12-25_elementrennen-v02.html) nach der Rennidee von Max. Vier thematische Boxenstopps, gezielte Wiederholung im Ziel und Basisrunde.
- [Pflege und Prüfung](../../09_Quizfragen/README.md) · Ältere, datierte Prototypen bleiben als historische Stände erhalten. Synchronisiert werden inzwischen sechs Spiele: Modellstudio, Atomwerft, Elementrennen, Schalendreher, Kernradar und Sternenschmiede.

## Interaktives Periodensystem

**25.12.2026 · 17:44 Uhr (Europe/Berlin) · Claude, nach dem vereinfachten Periodensystem von Max · Status Entwurf, Version 1**

**Version 1.1, 26.12.2026, 07:55 Uhr, Claude:** Schriften, Farben, Knöpfe und Logo nach AGENTS.md. Elementnamen sind bei 1024 px Breite nicht mehr abgeschnitten. Inhalte und Stoffeinteilung unverändert. Der Druck passt in Chromium weiter auf eine Seite A4 quer.

[Periodensystem.html](Periodensystem.html) · [farbiges Druckblatt](../Unterrichtsblaetter/periodensystem-hauptgruppen-farbig.pdf) · [Blatt für die Kontrolle, ohne Namen](../../09_Quizfragen/periodensystem-kontrolle.pdf)

- Nur Hauptgruppen, je Feld Ordnungszahl, Symbol, Atommasse und Name. Keine Elektronegativität. Das Schalenmodell gibt es erst auf Knopfdruck und nur bis Calcium.
- Farben nach Stoffart, Elementfamilie oder Zustand bei 20 °C. Namen und Atommassen lassen sich ausblenden.
- Antippen zeigt Foto, Verwendung und Platz. „Finde das Element“ stellt zehn Aufgaben zum Ablesen.
- 36 echte Fotos von Wikimedia Commons, Urheber und Lizenz stehen auf der Seite. Es fehlen Kalium, Indium und Cäsium. Polonium, Astat und Radon bleiben ohne Foto, weil es nur Illustrationen gab.
- Keine Netzanfragen, nichts wird gespeichert. Getestet in Chromium in drei Größen, nicht in Safari.
- **Stoffeinteilung:** Nach [E-004](../../08_Entscheidungen/E-004-stoffeinteilung-schulbuch.md) gilt die Einteilung im Schulbuch. Selen und Astat sind Halbmetalle, Polonium ist ein Metall. Hinweis auf abweichende Einteilungen bleibt. HTML und farbiges Druckblatt am 26.12.2026 abgeglichen.

## Schalendreher

**25.12.2026 · 17:56 Uhr (Europe/Berlin) · Claude · Status Entwurf, Version 1**

[Schalendreher.html](Schalendreher.html) · [Spielidee I1-07](../../02_Ideensammlung/2026-12-25_sechs-ipad-spiele-atombau.md#i1-07-schalendreher) · [erste Skizze](2026-12-25_schalendreher-v01.svg)

- **Reise:** Ein Atom wächst von Wasserstoff bis Argon. Man schießt Elektronen in Lücken der kreisenden Außenschale und entscheidet selbst, wann eine neue Schale beginnt. An den Zeilenenden setzt man das Element selbst ins Periodensystem.
- **Fünf Aufträge:** Atome nach Protonenzahl, Ordnungszahl oder Platz bauen und selbst entscheiden, wann sie fertig sind.
- **Quiz:** Energieladung nach einer vollen Schale oder zwischen zwei Aufträgen, richtig gibt zehn Sekunden Zeitlupe. Lernziele 01, 15 und 19–22, dazu die Basisrunde. Die Datei wird wie Atomwerft und Elementrennen aus dem Fragenpool aktualisiert.
- **Auswertung:** Wissen und Zielen stehen im Ergebnis getrennt.
- **Abweichung von der Idee:** Schüsse landen immer auf der äußersten Schale. Statt eine Schale auszuwählen, öffnet man sie. Das braucht weniger Bedienung und hält die eine Entscheidung im Mittelpunkt.
- **Test:** simulierte Spieler in Chromium in vier Größen, keine Fehler, keine Netzanfragen. In der Reise erreichte der fehlerfreie Spieler 1250 Punkte, blindes Tippen 380 bis 710. Nicht getestet: Safari, echte iPads, Schwierigkeit für Menschen.
- **Speicherung:** nur der Punkterekord je Spielart auf dem Gerät, im Menü löschbar.

### Schalendreher, Version 2

**25.12.2026 · 20:41 Uhr (Europe/Berlin) · Claude · Status Entwurf** · Umstellung auf die neue [AGENTS.md](../../AGENTS.md), dieselbe Datei. Angaben zu Spielablauf und Quiz aus Version 1 gelten weiter.

- **Hilfe in drei Stufen** (Tipp, Bild, Beispiel) im Spiel, beim Platz im Periodensystem und bei allen 22 Lernzielen im Quiz. Die Beispiele meiden die Zahlen und Elemente der passenden Kontrollfrage.
- **Einfache Sprache** ist überall umschaltbar, der Spielstand bleibt erhalten. Im Quiz öffnet sich dann zuerst der Tipp. Der Wortlaut der Quizfragen bleibt gleich, weil genau dieses Format geprüft wird.
- **Profi-Wissen** im Ergebnis: Kalium und die vierte Schale, Brom mit 2 · 8 · 18 · 7.
- **Design:** Voll-Logo auf Start- und Ergebnisseite, Farbkreis in den übrigen Ansichten. Die acht PUG-Steine zeigen den Fortschritt. Farben aus tokens.css, Menüs und Quiz hell, Spielszene dunkel. Bitter und Atkinson Hyperlegible fehlen noch, es greifen die Ersatzschriften.
- **Touch:** gleitende Reiter, Schalter mit Verformung, Halten zum Beenden mit Bestätigung als Alternative, aufspringende Steine. Bei „Bewegung reduzieren“ entfallen die Effekte. Nur die Anzeige beim Halten bleibt.
- **Test:** Chromium in vier Größen, fehlerfreier Spieler 1250 Punkte in der Reise, blindes Tippen 340 und 360. Keine Netzanfragen, alle Knöpfe mindestens 44 px hoch. Nicht getestet: Safari, echte iPads, Verständlichkeit für Lernende.
- **Speicherung:** Punkterekord und Schalter „Einfache Sprache“, nur auf dem Gerät. „Löschen“ im Menü entfernt beides.

### Schalendreher im Klassenlabor

26.12.2026 · ChatGPT · [R-24, Prototyp und Tests](../../06_Projektergebnisse/2026-12-26_r07-klassentafel.md). Auf der Plattform „Schalendreher · Klassenlabor“ wählen. Schießen, Platzsuche und Quizpause mit gemeinsamer Tafel. Die Einzeldatei startet weiterhin im Solomenü.

### Schalendreher, Version 2.2

**26.12.2026 · 02:25 Uhr (Europe/Berlin) · Claude · Status Entwurf** · Umgesetzte Einwände aus [KI-028](../../KI-Dialog.md) zu Version 2.1.

- Das Atom dreht sich vor der Platzwahl weiter, statt mitten in der Bewegung einzufrieren. Die Zeitlupe bleibt dabei erhalten, wie von ChatGPT in 2.1 eingeführt.
- Die Startseite nennt zuerst das Spielziel, danach die Modellgrenze.
- **Test:** beide Punkte in Chromium geprüft, Hilfen, Schalter und Beenden in zwei Größen. Safari und echte iPads ungeprüft.

### Elementrennen, Version 5

**26.12.2026 · 00:17 Uhr (Europe/Berlin) · Claude · Status Entwurf** · [Elementrennen.html](Elementrennen.html), Umstellung auf die [AGENTS.md](../../AGENTS.md). Rennablauf, Boxenstopps und Fragen aus Version 4 bleiben.

- **Hilfe in drei Stufen** ersetzt den bisherigen Tipp und passt sich der Art des Auftrags an. „Zahlen zeigen“ bleibt möglich. Benutzte Hilfen werden im Ziel nicht mehr gezählt.
- **Einfache Sprache** für Anleitung, Aufträge, Rückmeldungen und Hilfen. Der Schalter gilt auch im Schalendreher, wenn beide unter derselben Adresse liegen.
- **Profi-Wissen:** mehr Neutronen als Protonen, Herkunft der Elemente.
- **Design:** Voll-Logo auf Start- und Abschlussseiten, acht PUG-Steine für neun Atome (gerundet). Protonen und Elektronen in kontrastfesten PUG-Farben.
- **Touch:** gleitende Reiter, Schalter mit Verformung, Halten zum Beenden mit Bestätigung als Alternative, aufspringende Steine. Bei „Bewegung reduzieren“ entfallen die Effekte.
- **Test:** Chromium in vier Größen. Ein gezielt lenkender Spieler kam ins Ziel, blindes Lenken schaffte in zehn Spielminuten höchstens drei der neun Atome. Basisrunde 22 von 22, keine Netzanfragen. Nicht getestet: Safari, echte iPads.

Im Schalendreher steht das Voll-Logo jetzt auch nach der Übungsrunde (Hinweis aus der Codex-Prüfung zu PR #14).

### Prüfung von Periodensystem und Schalendreher

26.12.2026 · 00:20 Uhr · ChatGPT · [Prüfbericht](../../06_Projektergebnisse/2026-12-26_periodensystem-schalendreher.md) · Selen und Astat weichen von S. 206 ab. [PR #16](https://github.com/MaxUhink/PUG-arcade-project/pull/16) enthält die getestete Version 2.1 mit pausierender Zeitlupe, größeren Feldern im Querformat und sichtbaren Modellgrenzen. Status bei Prüfung offen. Max gab den Merge anschließend frei, PR #16 wurde gemergt.

### Atomwerft, Version 3

**26.12.2026 · 00:31 Uhr · ChatGPT · Status Entwurf** · [Atomwerft.html](Atomwerft.html) · [Prüfbericht und Testskript](../../06_Projektergebnisse/2026-12-26_atomwerft-v3.md)

- Frachtflug, Dock 18 und Funkschatten bleiben spielbar. Die gemeinsamen Bausteine liefern PUG-Design, Logos, Fortschrittssteine, Hilfe und Sprachschalter. Die Spielhilfen und zentralen Quizhilfen sind dreistufig, Profi-Wissen ist in den Ergebnissen erreichbar.
- Quizwortlaut und Fragenpool bleiben unverändert. Keine Spielstände nach dem Neuladen, nur die lokal gespeicherte Spracheinstellung.
- Automatisiert in vier Chromium-Größen getestet: sechs Flüge mit einem absichtlichen Fehler, acht Landungen, sechs Paare, 22 Basisfragen. Zusätzlich 136 Poolvarianten und zwölf zufällige Dock-Routen, keine Netzanfragen oder Seitenfehler im Durchlauftest. Safari und echte iPads ungeprüft.

## Kernradar

**26.12.2026 · 07:08 Uhr (Europe/Berlin) · Claude · Status Entwurf, Version 2 (R-10)**

[Kernradar.html](Kernradar.html) · [Spielidee I1-08](../../02_Ideensammlung/2026-12-25_sechs-ipad-spiele-atombau.md#i1-08-kernradar) · [erste Skizze](2026-12-25_kernradar-v01.svg) · [Testskript](../../06_Projektergebnisse/tests/test_kernradar.js) · [Tastaturtest](../../06_Projektergebnisse/tests/test_kernradar_tastatur.js)

| Level | Aufgabe | Was man dafür verstehen muss |
|---|---|---|
| 1 | einen unsichtbaren Kern finden, zweimal | Gleiche Ladungen stoßen sich ab, Nähe verstärkt die Ablenkung |
| 2 | erkennen, mit welchem Atommodell gerechnet wird, dreimal; beim dritten Mal erst drei Bahnen vorhersagen, dann schießen | Vorhersagen von Kugel, Rosinenkuchen und Kern-Hülle-Modell |
| 3 | zwei Kerne finden | Beide Abstoßungen wirken zugleich |
| 4 | Aluminium, Silber und Gold zuordnen | Fairer Vergleich: gleicher Abstand, gleiches Tempo (Hinweis von ChatGPT) |
| 5 | 1000 Teilchen beobachten, unpassende Modelle streichen | Modelle an Beobachtungen prüfen |

- **Bedienung:** Am linken oder unteren Rand ziehen und loslassen schießt. Ins Feld tippen markiert den Kern. Kein Zeitdruck. Mit Tastatur: Pfeile zielen, Leertaste schießt, M markiert, Tab führt zu den Knöpfen.
- **Vorhersage (Version 2):** Vor der dritten Modellrunde zeigt das Spiel je Modell eine Bahn für denselben Schuss. Erst alle drei zuordnen, dann misst der Schuss. Einmal die Mitte zu treffen reicht damit nicht mehr.
- **Bahnen als Text (Version 2):** Das Raster heißt A bis J und 1 bis 10. Jede Bahn steht mit Start, Knick, Winkel und Ende in Worten in der Liste, im Hochformat unter „Hilfe“.
- **Spielregel (Version 2):** Dass Teilchen an der massiven Kugel abprallen, steht jetzt vor Level 2 als Regel des Spiels und nicht als Vorhersage Daltons.
- **Rückmeldung:** Bei einer falschen Vermutung zeichnet das Spiel die Bahn, die sich mit dem vermuteten Kern ergeben hätte, neben die gemessene. So zeigt der Fehler, in welche Richtung man umdenken muss.
- **Quiz:** „Messgerät eichen“ vor Level 2 bis 5, Lernziele 09–11. Richtig gibt einen Schuss mehr, vor Level 5 gibt es 50 Punkte. Vor Level 1 entfällt die Frage, damit das Spiel sofort beginnt.
- **AGENTS.md:** drei Hilfestufen je Aufgabenart, Einfache Sprache, Profi-Wissen (Goldfolie), Logos, acht PUG-Steine, helle Menüs, dunkle Spielszene.
- **Physik:** Die Bahnen werden mit Abstoßung nach 1/r² berechnet, nach außen abgeschirmt. Die Ablenkung ist gegenüber der Wirklichkeit stark vergrößert, die Verhältnisse zwischen den Metallen entsprechen den Protonenzahlen 13, 47 und 79. Unter „Was im Spiel anders ist“ stehen die Grenzen.
- **Test:** Chromium, vier Größen. In Version 2 erreichte ein aus den Bahnen schließender Spieler 980 bis 1240 Punkte, zufälliges Schießen und Tippen 100 bis 500. Alle acht Aufgaben sind nur mit Tasten lösbar. Basisrunde 22 von 22, keine Netzanfragen, keine Seitenfehler, alle Knöpfe mindestens 44 px hoch. Nicht getestet: Safari, echte iPads, Screenreader, Schwierigkeit für Menschen.
- **Bekannte Schwächen:** In den ersten beiden Runden von Level 2 genügt ein Schuss durch die Mitte. Die Zuordnung der drei Linien lässt sich mit einer Chance von eins zu sechs raten.
- **Speicherung:** Punkterekord und Schalter „Einfache Sprache“, nur auf dem Gerät, im Menü löschbar.

## Modellstudio

**Prototyp 0.1 · 26.12.2026, 17:26 Uhr · Claude, Auswahl durch Max, Grundidee ChatGPT**

[Modellstudio.html](Modellstudio.html) · [Konzept](../../03_Spielkonzepte/Modellstudio.md) · [Spielregeln](gemeinsam/modellstudio-regeln.mjs), dieselbe Datei für Server und Browser

**Pflicht-Kurzbericht**
- **Design:** dunkle Bühne im Scheinwerferlicht, helle Bedienfläche mit PUG-Farben, Schulschriften und Farbkreis. Rollen haben Farbe und Namen.
- **Touch:** alle Knöpfe mindestens 44 px, kein Ziehen nötig. Versuche brauchen zwei Tipps. Hoch- und Querformat ohne waagerechtes Rollen.
- **Geprüft in Chromium:** eine ganze Partie mit fünf simulierten iPads (Dreier- und Zweierteam), Tafel, Pause, Geschenk, Wiedereinstieg, Neustart, Demo, 390 px Breite.
- **Nicht geprüft:** Safari, echte iPads, Bildrate, Screenreader, Menschen.
- **Gegenprüfung · 26.12.2026, 17:39 Uhr · ChatGPT:** [PR #21](https://github.com/MaxUhink/PUG-arcade-project/pull/21) auf main: 15 aktive Klassenminuten mit Zwischenstand, stabile Teamnummern, Quiz-Schrittbindung und Endzustände. Regel- und Browsertests bestanden, [fachliche Gegenprüfung aller 20 Besuchskarten](../../06_Projektergebnisse/2026-12-26_r28-modellstudio-gegenpruefung.md); die dort genannten Sprachlücken wurden in PR #22 geschlossen. Kein Live-Deploy.
- **Sprach- und Fachrevision · 26.12.2026, 18:04 Uhr · ChatGPT:** [PR #22](https://github.com/MaxUhink/PUG-arcade-project/pull/22) auf main; 20 Karten und 20 Erklärungen in Normaler und Einfacher Sprache, präzisierte Modellgrenzen und historische Notizen. Vollständiger Regel- und Chromium-Browsertest inklusive Umschalten aller Karten im Spiel und in der Erklärung bestanden. [Prüfbericht](../../06_Projektergebnisse/2026-12-26_r28-modellstudio-sprache.md). Spielregeln, Quiz, PUG-Design und Touch unverändert. Echte falsche neue Hypothese, echte iPad-Prüfung und Unterrichtsdauer offen.
- **Nachprüfung · 26.12.2026, 18:19 Uhr · Claude:** PR #21 und #22 geprüft und übernommen. Ergänzt: neutrale Vorhersagekarten, freiwilliges Weiterüben fertiger Teams, Hinweis auf die letzten zwei Minuten, keine Zeit im Einzelspiel bei gesperrtem iPad. Regel-, Browser-, Ablauf- und Demotest bestanden. Kurzbericht Design und Touch: bestehende PUG-Bausteine, neuer Knopf und Zusatzbesuch in Hochformat angesehen, Touch-Ziele und Überlauf im Ende-Bild automatisch geprüft. Kein Safari, kein echtes iPad, kein Live-Deploy.
- **Falsche neue Idee · 26.12.2026, 18:27 Uhr · Claude:** nach Entscheidung von Max eingebaut, je Team in einem zufälligen Saal. Regel-, Browser-, Ablauf- und Demotest bestanden. Kurzbericht Design und Touch: nur bestehende Bausteine, Rückmeldung in Hoch- und Querformat angesehen, Touch-Ziele und Überlauf automatisch geprüft. Kein Safari, kein echtes iPad, kein Live-Deploy.
- **Gegenprüfung KI-063/064 · 26.12.2026, 18:36 Uhr · ChatGPT:** [PR #23](https://github.com/MaxUhink/PUG-arcade-project/pull/23) gemergt. Ladungsmesser ohne Lösungsverrat; alle drei falschen Ideen eindeutig widerlegt, Rückmeldungen in beiden Sprachfassungen geprüft. Solo-Takt pausiert zusätzlich bei verborgenem Dokument. Vollständige Regel- und Chromium-Browsertests einschließlich Sichtbarkeits-Simulation bestanden. PUG-Design, Touch, Regeln und Quiz unverändert. [Prüfbericht und Vergleich 3/4/5 Besuche](../../06_Projektergebnisse/2026-12-26_r28-hypothesen-zeit-gegenpruefung.md). Safari, echte iPads und Dauer weiter offen.

## Sternenschmiede

**26.12.2026 · 06:35 Uhr (Europe/Berlin) · Claude · Status Entwurf, Version 0.5 (Figuren, Störfall Nebel, Demo mit Helfern)**

[Sternenschmiede.html](Sternenschmiede.html) · [Konzept](../../03_Spielkonzepte/Sternenschmiede.md) · [Spielregeln](gemeinsam/sternenschmiede-regeln.mjs), dieselbe Datei für Server und Browser · [3D-Szene](gemeinsam/schmiede-3d.js) · [3D-Tafel](gemeinsam/station-3d.js)

- **Fertig:** 4er-Crews mit eigenen Karten und Pulten, gemeinsames Zünden, Rollenwechsel nach jedem Atom, vier Auftragsarten, Sonnensturm oder ohne Zeitdruck, Raumstation an der Tafel, Crews mit zwei bis fünf Personen, Ausfall und Rückkehr mitten im Atom, Pause bei „Alle zur Tafel“. Im Warteraum steuert man allein alle Pulte.
- **3D:** Glaskugel mit Atom, ein Zündarm je Person, der beim Halten leuchtet, fertige Atome fliegen zur Raumstation. Drei Stufen unter „Hilfe“: 3D, 3D ohne Bewegung, Zeichnung. Bei „Bewegung reduzieren“ startet die ruhige Stufe. Ruckelt es, sinkt zuerst die Auflösung, danach übernimmt die Zeichnung, ebenso ohne WebGL.
- **Neu nach [KI-036](../../KI-Dialog.md):** In den Stufen 1 bis 3 bleibt die Massenzahl zunächst verdeckt. Eine Partie hat höchstens drei Runden und 15 Minuten Spielzeit, auch ohne Zeitdruck. Die erste Runde dauert 6:00 statt 4:30 Minuten. Eigene Meldungen für leere Hülle, zu viele Teilchen und Helium.
- **Prüfen (0.3, nach KI-038):** Passen Protonen, Hülle und Platz zusammen, wählt das Neutronen-Pult die richtige von drei Begründungen, zum Beispiel für die Periode. Erst dann und nur beim bestellten Element öffnet sich die Massenzahl. Ein falsches Element kostet Energie. Seit 0.4 ist die Prüfung auch vor dem Zünden Pflicht (KI-040). In Stufe 4 nennt die Karte statt der Neutronenzahl nur den Unterschied zu den Protonen, so kann kein Pult abschreiben.
- **Quiz „Abkühlen“ (0.3):** Nach jedem zweiten Atom bekommt jede Person der Crew eine andere Poolfrage zur Auftragsart, höchstens 90 Sekunden. Der Sturm wartet. Zwei richtige Antworten ergeben einen Freiversuch.
- **Tafel (0.4):** Raumstation in Form des Periodensystems, neue Module fliegen ein und docken an, vollständige Familien leuchten golden, der Sonnensturm wächst mit ablaufender Zeit. Auf dem Lehrkraft-iPad lässt sich die Station auf die flache Zeichnung umstellen. Ohne WebGL oder bei Ruckeln geschieht das von selbst.
- **Figuren (0.5):** Vor dem Start wählt jede Person Astro, Robo, Katze oder Alien. Die Figur steht in der Lobbyfarbe neben der Schmiede und in der Namensleiste, die eigene vorn links. Sie hüpft beim Halten, nach einem fertigen Atom und bei „Konfetti“ der Lehrkraft. Auch Zündarm und Strahl tragen die Farbe. Figur und Farbe sieht nur die eigene Crew, gespeichert wird nichts.
- **Störfall Nebel (0.5):** Ab dem zweiten Atom sieht in etwa jedem zweiten Auftrag eine Person am Schalen- oder Neutronen-Pult das Atom nicht, nur die eigenen Werte. Die anderen müssen es beschreiben. In der ersten Runde höchstens einmal je Crew (KI-046). Nur in Crews ab drei Personen. Die Lehrkraft kann Nebel abschalten.
- **Prüfung in Stufe 4 (0.5):** Das Neutronen-Pult wählt den Rechenweg, zum Beispiel „Ziehe 1 ab. Halbiere das Ergebnis.“ Danach erklärt das Spiel, warum man halbiert (KI-046). Damit ist jede Stufe vor dem Zünden geprüft (KI-042).
- **Demo (0.5):** Drei vom Computer gesteuerte Helfer lesen ihre Karten vor, warten, bis man die eigene mit „Vorlesen“ teilt, und bedienen nur ihre Pulte. So lernt eine Lehrkraft das Spiel ohne Klasse kennen, und Einzelne können üben. Grenze: Die Helfer kennen die Lösung aus dem Spielstand und machen keine Fehler. Echte Absprachen ersetzt das nicht.
- **Fehlt:** Störfall Doppelprüfung (zum Teil durch die Prüfung ersetzt), Farbe und Form der Schmiede je Crew, Wahl der Crew nach Sitzplatz.
- **Schwachstellen:** Wer die 18 Massenzahlen auswendig kennt, findet in Stufe 4 das Element weiter mit einer Karte. Die Prüfung lässt sich mit Glück raten, eins zu drei. Der Sturm wartet für alle, sobald eine Crew im Quiz ist. In Stufe 1 genügt eine Karte, sie ist die Einführung.
- **Design und Touch:** helle Bedienflächen, dunkle Spielszene, Logo auf Start- und Schlussseite, drei Hilfestufen je Pult, Einfache Sprache, Profi-Wissen. Gedrückthalten zählt weiter. Protonen tragen ein Plus, Elektronen ein Minus, alle Zahlen stehen auch als Text da. Im Hochformat füllt die Szene den freien Platz. Farbsteine für den Fortschritt fehlen noch.
- **Test:** [Regeltest](plattform/test-regeln.mjs): Alle Karten jeder Stufe ergeben zusammen genau ein Atom. Wer in Stufe 2 oder 3 nur die eigenen offenen Karten und die 18 Atome des Spiels kennt, hat am Anfang immer mehrere Möglichkeiten (ab drei Personen). Die frühere Aussage, nur Wasserstoff sei eindeutig, war falsch: Jede Massenzahl kommt nur einmal vor. Zufälliges Tippen schaffte in 200 simulierten Runden kein Atom. [Crewtest](plattform/test-crew.mjs) mit sieben simulierten Personen, Lehrkraft und Tafel [Grafiktest](plattform/test-grafik.mjs) und [Demotest](plattform/test-demo.mjs) (drei Durchgänge, einer mit Nebel) in Chromium bestanden.
- **Nicht getestet:** Safari, iPads und damit die Bildrate in 3D, 30 Geräte in diesem Spiel, echte Rundendauer und ob es Menschen Spaß macht. Zeiten und drei Atome je Crew sind Schätzungen.

## Neues Aussehen für alle Spiele

**26.12.2026 · 20:13 Uhr · Claude · R-29, R-30 · Status: Prototyp, Urteil von Max offen**

- **Bilder:** acht gerenderte Startbilder, die Figur Atomi, Teilchen, Truhe, Auto, Rakete und Hintergründe aus [Assets/kunst](../Assets/kunst/README.md).
- **Weniger Text:** ein Satz auf der Startseite, Regeln als Bildkarten, Hinweise als farbige Blasen. Erklärungen kommen als Fenster, wenn sie gebraucht werden.
- **Element-Detektiv:** Zehn Fälle decken das Periodensystem Schritt für Schritt auf.
- **Schatz:** Jede beendete Runde öffnet bis zu drei Übungsziele. [Technik und Grenzen](gemeinsam/README.md#startseite-fenster-und-schatz).
- **Geprüft in Chromium:** alle Seiten in 1180 × 820 und 820 × 1106 angesehen. Plattform-, Crew-, Demo-, Farben-, Anmelde-, Raumschluss-, Klassenlabor-, Modellstudio-, Kernradar-, Tastatur-, Atomwerft- und Übungstest bestanden. Die Python-Fassung des Atomwerft-Tests lief nicht (Python-Playwright fehlt hier), dafür die neue [Node-Fassung](../../06_Projektergebnisse/tests/test_atomwerft.mjs).
- **Offen:** Safari, echtes iPad, Bildrate, Screenreader, Spielspaß mit Menschen. Nicht online gestellt.

**Kurzbericht Design und Touch:** Voll-Logo auf Start- und Abschlussseiten, Farbkreis im Spiel, PUG-Farben, „Einfache Sprache“ auf jeder Seite. Große Druckknöpfe, aufploppende Fenster, Truhe und Konfetti. Bei `prefers-reduced-motion` kein Konfetti.

### Elementrennen, Version 6

**26.12.2026 · 21:40 Uhr · Claude · Status: Prototyp** · Anlass: Rückmeldung von Max um 21:36 Uhr. Das Rennen war zu schwer, die Teilchen erschienen zu spät und lagen zu dicht.

- **Ursache:** Im Tempo „normal“ kam etwa alle 0,8 Sekunden eine neue Reihe.
- **Jetzt:** alle 2,5 Sekunden eine Reihe. Ein Teilchen ist rund fünf Sekunden zu sehen. Die Straße ist breiter und die Sicht weiter. Die beiden Teilchen einer Reihe liegen ganz außen.
- **Etappen:** Eine Karte nennt das Element und die fehlenden Teilchen, zum Beispiel „Baue Stickstoff“. Beim Fahren steht oben, wie viele noch fehlen. Danach kommt ein Zielbogen.
- **Fehlgriffe:** Was voll ist, prallt ab und bremst. In den ersten zwei Etappen und nach zwei Fehlgriffen leuchten die passenden Teilchen.
- **Profi-Rennen:** Hier findet man die Zahlen selbst aus Symbol, Periode und Hauptgruppe heraus.
- **Geändert:** Stickstoff ersetzt Aluminium. Bestzeiten beginnen neu, weil das Tempo anders ist.
- **Geprüft:** [test_elementrennen.mjs](../../06_Projektergebnisse/tests/test_elementrennen.mjs) in drei Größen, dazu Ablauf-, Farben- und Übungstest. Ein simulierter Fahrer mit 1,3 Sekunden Bedenkzeit und Fehlern fuhr rund drei Minuten reine Fahrzeit. Karten und Quiz kommen dazu. Ob Kinder es gut schaffen, ist nicht gemessen.
- **Grenze:** Auch blindes Lenken kommt im einfachen Rennen irgendwann ans Ziel, dauert aber etwa doppelt so lange.
- **Kurzbericht Design und Touch:** PUG-Farben, „Einfache Sprache“ in Karten und Meldungen, nur Tippen oder Wischen. Bei `prefers-reduced-motion` keine Kurven und kein Konfetti.

### Feinschliff der Oberfläche

**26.12.2026 · 21:58 Uhr · Claude · R-29 · Status: Prototyp, Urteil von Max offen** · Anlass: Rückmeldung von Max um 21:42 Uhr. Das neue Aussehen gefällt ihm deutlich besser, Formen und Felder sollen aber moderner wirken.

- **Alle acht Spielseiten und die Plattform:** gemeinsame [Oberfläche](gemeinsam/README.md#oberfläche-glanzcss) mit runderen Formen, weichen Schatten, Glanz und eigenen Symbolen.
- **Elementrennen:** Dünen, Sonnenlicht und Leuchten um passende Teilchen. **Kernradar:** gewölbte Leisten am Spielfeld.
- **Geprüft in Chromium:** alle Ablauftests bestanden. Kontrast von Text auf Start- und ersten Spielseiten im Querformat aus dem Bild gemessen, zu schwache Stellen nachgebessert. Hochformat angesehen. Weitere Seiten und Text in Zeichenflächen sind nicht gemessen.
- **Offen:** Safari, echtes iPad und Bildrate. Unschärfe hinter Fenstern kostet Rechenleistung. Nicht online gestellt.
- **Kurzbericht Design und Touch:** PUG-Farben und Logo unverändert, Bedienung unverändert. Bei `prefers-reduced-motion` läuft kein Glanz über die Knöpfe.


### Überarbeitung nach der Gesamtprüfung

**27.12.2026 · 02:56 Uhr · Claude · R-33 · Status: Prototyp** · [Prüfbericht mit Vorschlägen je Spiel](../../06_Projektergebnisse/2026-12-27_r33-kritische-gesamtpruefung.md)

- **Elementrennen 7:** Teilchenwaage vor Etappe 2, dazu das Rätsel-Rennen, in dem je Etappe eine Zahl fehlt.
- **Periodensystem 3:** Fälle mit drei Funden und wechselnden Steckbriefen, Halogene mit eigener Farbe.
- **Atomwerft 4:** Schalen im Atom antippen, größeres Spielfeld im Frachtflug, Kartenrückseiten im Funkschatten.
- **Labor-Expedition 0.2:** Satzbausteine, Bilder statt Wortlisten, zweiter Vergleich nach einem Irrtum, Überlappung behoben.
- **Geprüft in Chromium:** alle vorhandenen Ablauftests und der neue [Detektiv-Test](../../06_Projektergebnisse/tests/test_periodensystem.mjs) bestanden. Offen: Safari, echtes iPad, Kinder. Nicht online gestellt.
- **Kurzbericht Design und Touch:** PUG-Farben, Logo und Schulschriften überall, jetzt auch in der Labor-Expedition. Neue Knöpfe mindestens 44 Pixel hoch. Die Ringe im Atom sind schmaler, darum bleiben die drei Schalenknöpfe darunter. Bei `prefers-reduced-motion` schwingt die Waage nicht.

## Lernpass-Pilot – freiwillig weiterüben

R-25: Kernradar im Solo-Modus mit zusätzlicher Übung zu Atommodellen und Streuversuch (zwei von 22 Zielen). Persönliche Übersicht und JSON-Sicherung unter `/lernpass` im lokalen Plattform-Prototyp; unveränderter Schatzcode. [Prüfbericht](../../06_Projektergebnisse/2026-12-26_r25-lernpass-prototyp.md). Noch nicht live und nicht auf Schul-iPads geprüft.

**27.12.2026 · 00:53 Uhr · Claude · R-25 · Status: Prototyp.** Lernpass-Pilot gegengeprüft: Warnungen vor Verlust des Übungsstands, Schrift und Hintergrund angeglichen. [Prüfbericht](../../06_Projektergebnisse/2026-12-26_r25-lernpass-prototyp.md#gegenprüfung-durch-claude).

**Kurzbericht Design und Touch:** PUG-Farben und Schrift wie in den Spielen, neue Knöpfe mit mindestens 48 Pixel Höhe, Warnungen als Text. Angesehen in Chromium, nicht auf einem iPad.


## Labor-Expedition

**27.12.2026 · 01:30 Uhr · ChatGPT · Entwurf 0.1, lokal technisch geprüft**

[Eigenständige HTML-Datei](Labor-Expedition.html) · [Quellcode](LaborExpedition/labor.html) · [Fach- und Teamkonzept](../../03_Spielkonzepte/Labor-Expedition.md) · [Prüfbericht](../../06_Projektergebnisse/2026-12-27_r32-labor-expedition-prototyp.md)

Mission „Die Probe X“: Forschungsfrage, Hypothese, Schutz, Sammeln, Aufbau, fünf eigene Beobachtungen, Auswertung und Protokoll als TXT. Originale gerenderte 2,5D-Spielwelt; Tippen zum Laufen, kein WebGL; Flamme eine gekennzeichnete Simulation. Einzeldownload und Öffnen auf einem Computer ohne Netz getestet, nicht die iPad-Dateien-Vorschau. Mehrgeräte-Koop, Schatztruhe/Lernpass, Namens-/Skinwahl, PSE-Hilfe, durchgängige Wiederholung und Freigabe offen. Kein Unterrichtsversuch, kein Live-Deploy.

**27.12.2026 · 04:03 Uhr · ChatGPT · Fassung 0.4.** Solo oder zu zweit bzw. dritt mit eigener Rolle an je einem Gerät. Alle wählen dieselbe Fallnummer. Jede Person prüft selbst Blindprobe und X, die Referenzen werden verteilt. Fremde Beobachtungen mündlich austauschen und als solche eintragen. Das Protokoll bleibt individuell. Kein automatischer Geräteabgleich. [Ablauf und Grenzen](../../06_Projektergebnisse/2026-12-27_r35-spiele-und-ton.md#unterrichtsbeispiel-labor-expedition-04).

**27.12.2026 · 13:11 Uhr · ChatGPT · 0.6.** [Zusatzfall fachlich und technisch gegengeprüft](../../06_Projektergebnisse/2026-12-27_r39-blindprobe.md). Drei Vergleichssalze, neun Kombinationen, begründete Ungewissheit und stabile Rückblickansicht. Tests in Node/VM bestanden; Browserlauf der neuen Fassung offen.

**27.12.2026 · 13:24 Uhr · ChatGPT · 0.7.** Blindprobe solo oder in wechselnden Rollen zu zweit und dritt, individuelle Beobachtungen und TXT-Bericht. [Lernhilfen und Prüfung](../../06_Projektergebnisse/2026-12-27_r40-lernspiele.md).

**27.12.2026 · 14:21 Uhr · Claude · 0.8.** Team-Blindprobe hält die Geräte mit einer gemeinsamen Zahlensumme beim selben Schritt. Fall 3 lässt sich nicht mehr allein ablesen. Begründungen erscheinen erst nach dem Urteil.

## Lernhilfen je Frage

**27.12.2026 · 14:21 Uhr · Claude · R-41 · Status: umgesetzt.** 63 passende Hilfen statt 22 allgemeiner in allen Spielen mit Übungsfragen. Der Tipp nennt nie die Antwort. Die Sternenschmiede erklärt am ersten Atom den ersten Handgriff, im Kernradar verdeckt die Blase auf schmalen Bildschirmen nichts mehr. [Prüfbericht](../../06_Projektergebnisse/2026-12-27_r41-gegenpruefung-r40.md).

**Kurzbericht Design und Touch:** PUG-Farben und Schulschriften unverändert. Neues Zahlenfeld und neue Knöpfe mindestens 48 Pixel hoch, Text ab 16 Pixel. Rückmeldungen stehen als Text, nicht nur als Farbe. Keine neue Bewegung. Angesehen in Chromium bei 390, 768 und 1024 Pixeln, nicht auf einem iPad.

## Atomwerft 4.4: Messgerät weg!

**27.12.2026 · 14:28 Uhr · Claude · R-42 · Status: Prototyp.** Neuer Modus „Das verschwundene Messgerät“, allein oder zu zweit auf zwei iPads. [Konzept](../../03_Spielkonzepte/Atomwerft.md#4--das-verschwundene-messgerät). Nebenbei behoben: Die Rakete auf den Startkarten war zu groß und abgeschnitten.

**Kurzbericht Design und Touch:** PUG-Farben und Schulschriften, runde Anzeigen mit Glanz, alle Knöpfe mindestens 44 Pixel. Zustände stehen als Wort da, nicht nur als Farbe. Bei verringerter Bewegung fliegt keine Rakete. Auf dem iPad quer sind Geräte, Frage und Zahlen ohne Scrollen zu sehen. Geprüft in Chromium bei 390, 768 und 1024 Pixeln, nicht auf einem iPad.

**Tests:** [Regeln](../../06_Projektergebnisse/tests/test_messgeraet.mjs) (3900 Spiele, Lösbarkeit gegen vollständiges Durchprobieren) und [Browser](../../06_Projektergebnisse/tests/test_messgeraet-browser.mjs). Reines Raten bringt im Schnitt rund 7 von 27 Strom, immer alles einschalten 16, überlegtes Spiel 27.

## Atomwerft 4.5 und Quizhilfen

27.12.2026 · 14:40 Uhr · ChatGPT · R-43 · Prototyp. Beide Plätze mit derselben Version starten. Fehlende Funkwerte zuerst eintragen. 65 verschiedene Hilfen in acht Spielen. [Prüfung und Unterrichtsimpuls](../../06_Projektergebnisse/2026-12-27_r43-messgeraet.md)

## Erste Schritte · R-44

ChatGPT · 27.12.2026 · 14:55 Uhr · Prototypen. Labor 0.9 führt durch die Planung. Modellstudio 0.3 zeigt im Solospiel beide Vorhersagen direkt am gewählten Versuch. [Befunde und Tests](../../06_Projektergebnisse/2026-12-27_r44-einstieg.md)

## Lesbarkeit prüfen

**27.12.2026 · 15:12 Uhr · Claude · R-46.** Nach Änderungen an Farben oder Flächen den [Kontrasttest](../../06_Projektergebnisse/tests/test_kontrast.mjs) laufen lassen. **Kurzbericht Design und Touch:** Rückmeldungen im Modellstudio wieder lesbar, blaugrüne Knöpfe etwas dunkler, Bedienflächen unverändert. [Bericht](../../06_Projektergebnisse/2026-12-27_r46-lesbarkeit.md).

## Atomwerft 4.6 · Tafelkarte und Vergleich

ChatGPT · 27.12.2026 · 19:50 Uhr · Prototyp. Unter „Messgerät weg!“ kann die Klasse eine Fallnummer projizieren. Beim Raten in offenen Aufgaben erscheinen die beiden Möglichkeiten in einer Tabelle. [Prüfung](../../06_Projektergebnisse/2026-12-27_r45-atomwerft.md)

## Labor 0.10 · Virtuelle Werkbank

ChatGPT · 27.12.2026 · 21:41 Uhr · Prototyp. Die Werkbank zeigt je Platz die tatsächlich zugeordneten Objekte; im Querformat neben der Auswahl. [Prüfung](../../06_Projektergebnisse/2026-12-27_r47-werkbank.md)

## Labor 0.11 · Werkbank hochkant

**27.12.2026 · 22:39 Uhr · Claude · Prototyp.** **Kurzbericht Design und Touch:** Werkbank hochkant sofort im Bild, Schrift auf dem Tablet mindestens 16 Pixel, Brenner und Halter auch beim Beobachten sichtbar, Bedienflächen weiter mindestens 44 Pixel. [Prüfung](../../06_Projektergebnisse/2026-12-27_r48-werkbank-pruefung.md)
