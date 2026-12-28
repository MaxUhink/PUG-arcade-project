# Unabhängige Gesamtprüfung PUG arcade

- **Datum:** 28.12.2026, 04:17 Uhr (Europe/Berlin) · **Urheber:** Claude (eigene Prüfsitzung, unabhängig von der bisherigen Entwicklung), im Auftrag von Max · **Stand:** Version 2, 28.12.2026, 04:23 Uhr, siehe [Berichtigungen](#7-berichtigungen-zu-version-1) · **Status:** Prüfbericht, Vorschläge nicht freigegeben
- **Geprüfter Stand:** `main`, Commit 05d7e4c. Kein Code geändert, nichts gemergt, kein Deploy.
- **Begriffe:** *belegt* = von mir an der Datei oder im Browser nachgesehen. *vermutet* = Schluss ohne eigenen Nachweis.

## 1. Gesamturteil

Die Chemie ist sorgfältig: Im vollständig gelesenen Fragenpool und in den Rückmeldetexten von sieben Spielen habe ich keinen Fehler gefunden, der Falsches lehrt. Drei Spiele (Kernradar, Modellstudio, „Messgerät weg!“) machen das Lernziel selbst zur Spielhandlung und sind deutlich mehr als verkleidete Quizze. Das Projekt ist aber in vier Tagen in die Breite gewachsen (8 Spiele, rund 35 Ideen, Plattform, PDF, Lernpass) und an keiner Stelle an der Wirklichkeit geprüft: kein dokumentierter Lauf auf einem echten iPad, keine ausgewertete Spielprobe außer Rückmeldungen von Max, keine Klärung mit der Schule. Sechs der 22 Lernziele (03 bis 08: Stoffklassen, Elementfamilien, Mendelejew) werden nur im Nachschlage-Periodensystem eingeführt und sonst höchstens abgefragt, während das aufwendigste Spiel einen Inhalt behandelt, der laut Fragenpool bewusst kein Lernziel ist. Der nächste sinnvolle Schritt ist deshalb kein weiteres Spiel, sondern ein Test und eine Auswahl.

## 2. Befunde, nach Wirkung sortiert

| Nr. | Problem | Beleg | Sicherheit | Vorschlag | Aufwand |
|---|---|---|---|---|---|
| 1 | **Nichts ist an der Wirklichkeit geprüft.** Kein Lauf auf einem Schul-iPad, keine Spielprobe mit mehreren Menschen. Max hat Rückmeldungen gegeben (z. B. KI-068), gemessen oder ausgewertet ist nichts. Spielspaß und Verständlichkeit sind damit unbelegt, auch für mich. | `ROADMAP.md:14–15` (R-03, R-02 offen), `AGENTS.md` Nr. 25 | belegt | Baustopp für Neues, bis R-03 vorliegt. Zusätzlich eine Stunde Spielprobe mit zwei bis drei Erwachsenen (Kollegium, Familie). Das widerspricht Max' Vorgabe „keine Tests mit Lernenden“ nicht. | klein |
| 2 | **Lernziele 03 bis 08 haben kein eigenes Spiel.** Eingeführt werden sie nur im „Element-Detektiv“ des Periodensystems, das sind 6 von 22 Kontrollfragen. Quizfragen dazu gibt es auch in Funkschatten (04–07), Dock 18 und Elementrennen (04), aber keine Spielhandlung. Die Labor-Expedition (größtes Spiel) übt Flammenfärbung, die der Pool als „bewusst weggelassen“ führt. Auch die Abtrennenergien im Modellstudio stehen dort unter Vertiefung. | `gemeinsam/bausteine.js:159` (FUNDORT), `chemie-8_…md:375`, `LaborExpedition/labor-regeln.js:11–14` | belegt | Vorhandene Labor-Technik für eine Mission zu Alkalimetallen nutzen (Idee 1 unten). Im Themenpool festhalten, dass Flammenfärbung und Abtrennenergie Zusatz sind. | mittel |
| 3 | **Das Quiz lässt sich durchklicken.** Ein Tipp genügt, bei einem Fehler steht sofort „Richtig ist B“, „Weiter“ ist ohne Wartezeit aktiv, die Truhe gibt es unabhängig vom Ergebnis. Raten kostet nur den Bonus, das Ziel kommt später mit einer anderen Frage wieder. „Antworten muss man, richtig antworten nicht“ ist eine bewusste Regel (`09_Quizfragen/README.md`), auch die Truhe belohnt absichtlich das Durchhalten (AGENTS.md Nr. 33). | `gemeinsam/bausteine.js:128–132` | belegt | Nach einem Fehler erst ein zweiter Versuch mit den drei übrigen Antworten, dann die Auflösung. Im Nachweis „beim ersten Versuch richtig“ getrennt zählen. | klein |
| 4 | **Rechte und Datenschutz sind offen, die Seite ist aber öffentlich.** Die Freigabe des Schullogos ist laut eigener Notiz ungeklärt, es steckt in jedem Spiel und auf der öffentlichen Seite. Vornamen gehen an den Server des Anbieters (Render, USA, laut Projektangabe Region Frankfurt; von mir nicht nachgesehen). Nr. 7 liest sich, als verließe der Vorname das Gerät nicht. Für die eigenen Inhalte fehlt eine Lizenzdatei. | `assets/branding/README.md:5`, `AGENTS.md:24`, `AGENTS.md:180–182`, `ROADMAP.md:73` | belegt | R-14 und Logo-Freigabe als harte Sperre behandeln. Nr. 7 umformulieren: Der Vorname geht an den Server und bleibt dort im Arbeitsspeicher. Auf der Startseite der Plattform „Erprobung, keine echten Namen“. | klein |
| 5 | **Widerspruch zum Code-Repository.** Regeln und README sagen, produktiver Code gehöre nicht hierher. Tatsächlich startet der Anbieter die Plattform aus diesem Repository, und `PUG-arcade` ist leer (keine Commits). | `AGENTS.md:10`, `README.md:3`, `package.json:4–5`, eigener Abruf von `PUG-arcade` | belegt | E-001 anpassen: Entweder ist dieses Repository bis auf Weiteres auch Code-Repository, oder R-16 wird vorgezogen. | klein |
| 6 | **Der Schutz der Lehrkraft-Anmeldung ist dünn.** Fehlversuche zählen nur je Verbindung (fünf, danach ist eine neue Verbindung möglich), es gibt keine Bremse über alle Verbindungen. Ein kurzes Passwort erzeugt nur eine Warnung. `/qr.svg?r=…` verrät ohne Bremse, ob ein Raumcode existiert. Alle Lehrkräfte teilen ein Passwort. Das Restrisiko ist dem Projekt bekannt (`plattform/README.md:77`), und die Bremse je Verbindung ist Absicht, damit niemand Lehrkräfte aussperrt (R-15). | `plattform/server.mjs:168–171`, `:59`, `:126–131` | Code belegt, Ausnutzbarkeit nicht getestet | Bei vielen Fehlversuchen insgesamt alle Anmeldungen kurz verzögern, aber nie sperren. Passwortlänge prüfen (nur Max kennt sie), QR-Bild nur an angemeldete Leitung und Tafel. | klein |
| 7 | **Die Mindestversion von iPadOS ist nicht festgelegt.** Der Code nutzt `Array.at`, `structuredClone`, `:has()`, `Object.hasOwn` und `showModal`. Das verlangt Safari ab 15.4. Auf älteren Geräten bricht ein Spiel vermutlich ohne Meldung ab. | Suche in `gemeinsam/`, `LaborExpedition/`, `plattform/public/` und den Spieldateien; `AGENTS.md:182` (ältestes iPad offen) | Nutzung belegt, Wirkung vermutet | Mindestversion entscheiden, beim Start prüfen und eine verständliche Meldung zeigen. | klein |
| 8 | **Kostenlose Hosting-Stufe im Unterricht.** Räume liegen nur im Arbeitsspeicher. Ein Neustart oder Einschlafen des Dienstes beendet die Stunde, der erste Aufruf dauert länger. | `ROADMAP.md:26`, Räume als `Map` in `server.mjs` | vermutet (Verhalten des Anbieters nicht gemessen) | Vor einem Klasseneinsatz bezahlte Stufe oder Server des Schulträgers. | klein, kostet Geld |
| 9 | **Schalendreher: viel Zielen, wenig Entscheiden.** Die Regel 2 · 8 · 8 wird durch die Fehlermeldung verraten („Die Schale ist voll“). Probieren ohne Nachdenken führt durch. | `Schalendreher.html`, Funktionen `neueSchale` und `falsch` | Ablauf belegt, Gewichtung vermutet | Einmal je Schale vorher festlegen lassen: „Wie viele passen noch?“ Im Auftragsmodus das Zielen entschärfen. | klein bis mittel |
| 10 | **Die Roadmap führt nicht mehr.** 49 Aufgabenzeilen, in „Als Nächstes“ stehen rund 17 erledigte, R-11 bis R-13 doppelt. Zwei Risiko-Zeilen widersprechen dem Stand: „Spielnamen statt echter Namen“ (entschieden sind Vornamen) und „nur ein neues Spiel zur Zeit“. Die Vergleichstabelle ist vom 26.12. | `ROADMAP.md:29–63`, `:88–104`, `:112`, `:115` | belegt | Erledigtes verschieben, „Jetzt“ auf höchstens drei Zeilen begrenzen, Tabelle erneuern. | klein |
| 11 | **Regeln und Dialog sind zu schwer.** `AGENTS.md` hat 35 KB, der KI-Dialog 140 KB, beides ist vor jeder Aufgabe vollständig zu lesen. Das sind grob 50.000 Token Vorlauf je Auftrag. Neun Mikro-Interaktionen mit Millisekunden stehen auf derselben Stufe wie Datenschutz. | Dateigrößen, `AGENTS.md:14–16`, `:148–157` | belegt | Kernregeln auf eine Seite, der Rest in Anhänge. KI-Dialog bis KI-088 in eine Archivdatei, vorn eine Zusammenfassung. Braucht Max' Freigabe. | klein |
| 12 | **Die Themendatei ist teilweise veraltet.** „In beiden Spielen“; die Spalte „Passt am besten in“ nennt nicht gebaute Spiele (Elementhotel, Elementlinge, Kernarchiv, Goldfolie). Der Status „Entwurf, von Max nicht geprüft“ steht neben „Fragen der letzten Kontrolle“ und „Auswahlentwurf“. | `chemie-8_…md:6`, `:9`, `:16`, `:37–58`, `:345` | belegt | Spalte durch die tatsächlichen Fundorte ersetzen, Status der 22 Kontrollfragen eindeutig machen (R-12). | klein |
| 13 | **Einzelne Antwortoptionen sind wahr, aber keine Begründung.** P-12d A, P-16d B und „Weil Neutronen keine Ladung haben“. Für Leseschwache ist das eine Falle, zumal Quizfragen keine einfache Fassung haben. | `chemie-8_…md:202`, `:247`, `gemeinsam/sternenschmiede-regeln.mjs:43` | belegt | Diese Optionen durch eindeutig falsche ersetzen. Max' Entscheidung gegen einfache Quizsprache halte ich für vertretbar; die Hilfekarte sollte dann die Schlüsselwörter der Frage erklären. | klein |
| 14 | **„Schalenmodell von Bohr“ trifft auf „Elektronen kreisen nicht auf festen Bahnen“.** Beides steht im selben Angebot, und Bohrs Modell hatte genau solche Bahnen. Schulbuchüblich, aber erklärungsbedürftig. | `chemie-8_…md` P-09a, Texte in Schalendreher und Modellstudio | belegt | Ein Satz im Profi-Wissen: Bohr dachte an Bahnen, heute nutzt man die Schalen nur noch als Ordnung. | klein |
| 15 | **Kein gemeinsamer Testlauf.** Über 40 Testdateien an drei Orten, kein Befehl für alle, keine automatische Prüfung bei Änderungen. `pruefe_fragen.py` bricht ohne Argument mit einem Programmfehler ab. | `06_Projektergebnisse/tests/`, `plattform/`, `LaborExpedition/`, `package.json` | belegt | Ein `npm test` für alles und eine GitHub-Aktion. | klein |

## 3. Stärken

1. **Fachliche Sorgfalt mit benannten Modellgrenzen.** Fast jedes Spiel sagt, was sein Bild nicht zeigt (dritte Schale fasst 18, Ringe sind keine Bahnen, Helium als Sonderfall). Kontrollfragen kommen in keinem Spiel vor (alle 22 Fragetexte in allen Spieldateien gesucht).
2. **Spielhandlungen, die das Lernziel sind.** Kernradar: aus Bahnen auf den Kern schließen. „Messgerät weg!“: entscheiden, ob die Angaben reichen. Modellstudio: je Modell eine Vorhersage, dann der Versuch. Hier hilft Raten kaum.
3. **Datensparsame, saubere Technik.** Acht Spiele im Browser geladen: keine Fehler, keine Netzanfragen, auf den Startseiten keine Tippfläche unter 44 Pixeln. Die Plattform gibt Namen nur als Text aus, vergleicht Passwörter zeitsicher und begrenzt Nachrichten.

## 4. Lernweg und Spielideen

**Heute verbindet nur die Schatzkammer die Spiele** (ein Edelstein je Lernziel). Eine Reihenfolge ist [in R-31 vorgeschlagen](2026-12-26_r31-ohne-buch.md#vorgeschlagene-reihenfolge) (Elementrennen, Kernradar, Modellstudio, Schalendreher, Element-Detektiv, Atomwerft, Sternenschmiede), in Plattform und Spielen habe ich sie nicht gefunden. Mein Gegenvorschlag: vier Stationen, an jeder zuerst ein Spiel zum Erarbeiten, dann eines zum Üben. Lehrkraft-Übersicht und Solo-Seite zeigen Stationen statt einer Spieleliste.

| Station | Ziele | Erarbeiten | Üben |
|---|---|---|---|
| 1 Modelle und Kern | 09–11 | Modellstudio | Kernradar |
| 2 Teilchen und Zahlen | 12–17, 23 | Elementrennen mit Teilchenwaage | Atomwerft: Frachtflug, Messgerät |
| 3 Schalen und Platz | 01, 02, 19–22 | Schalendreher | Atomwerft: Dock 18, Funkschatten; Sternenschmiede als Klassenfinale |
| 4 Familien und Eigenschaften | 03–08 | Periodensystem mit Element-Detektiv | **fehlt**, siehe Ideen 1 und 2 |
| Abschluss | alle | – | Basisrunde, dann Kontrolle |

**Fünf Ideen.** Die Titel sind mit 02_Ideensammlung und 03_Spielkonzepte abgeglichen. Offener Hinweis: Es gibt schon rund 35 Ideen. Zum Bau empfehle ich nur Idee 1 und 2, weil sie die Lücke aus Befund 2 schließen.

| Nr. | Titel | Lernziel | Ablauf | Aufwand | Unterschied |
|---|---|---|---|---|---|
| 1 | **Labor-Mission 02: Der Metallschrank** | 05, 22 | Im vorhandenen Labor kommen Lithium, Natrium und Kalium nacheinander in Wasser, als Simulation mit Protokoll. Vor Kalium legt man sich auf eine Vorhersage fest und begründet sie mit dem Außenelektron. Am Ende steht die Frage, was Rubidium täte. | mittel | Nutzt die fertige Labor-Technik für ein echtes Lernziel. „Vorhersage!“ ist lehrkraftgeführt mit Film, „Sicherheitsabstand“ ein Abstandsspiel ohne Protokoll. |
| 2 | **Salzparty** | 04–07, 22 | Jedes iPad ist ein Element und zeigt nur sein Schalenbild. Alle gehen durch den Raum und suchen einen Partner, mit dem ein Salz entsteht (Alkalimetall mit Halogen); Edelgase bleiben allein und begründen das. Paare tippen den Code des Partners ein, die Tafel zeigt die entstandenen Salze. | klein bis mittel | Einziges Bewegungsspiel mit einer Rolle je Person. „Gitterbau“ ist Ionenlehre für Klasse 9. |
| 3 | **Element-Trumpf** | 01, 14–17, 20, 21 | Zwei bis vier Personen spielen Karten der ersten 18 Elemente gegeneinander. Wer dran ist, wählt die Größe, die stechen soll: Protonen, Neutronen, Schalen oder Außenelektronen. Gut wählt nur, wer die eigene Karte im Periodensystem einordnen kann. | klein | Kartenduell mit Abwägen. **Keine neue Idee:** Ein Quartett wurde schon am 25.12. bewertet („trainiert Namen und Zahlen, aber keine Zusammenhänge“). Die Kritik trifft auch hier weitgehend zu, deshalb nachrangig. |
| 4 | **Sag’s ohne** | Fachbegriffe aller Ziele | Eine Person sieht einen Begriff wie „Außenelektron“ und zwei verbotene Wörter und erklärt ihn mündlich. Die andere wählt auf ihrem iPad aus vier Begriffen. Nach jeder Karte wechseln die Rollen. | klein | Einziges Spiel, in dem Lernende Fachsprache selbst erzeugen statt auswählen. Wichtig für DaZ. |
| 5 | **Protonen-Bingo** | 03, 04, 14, 15, 19–21 | Alle wählen neun Elemente für ihr Bingofeld. Die Tafel ruft Steckbriefe auf („drei Schalen, sieben Außenelektronen“), wer das Element hat, markiert es. Bei „Bingo“ prüft das Spiel jede Markierung, Fehler kosten die Reihe. | klein bis mittel | Ganze Klasse gleichzeitig in zehn Minuten, ohne Teams. Im „Schalentakt“ geht es um Rhythmus, hier um Ableiten. |

## 5. Die drei nächsten Schritte

1. **Max:** iPad-Kurztest (R-03) und eine Spielprobe mit Erwachsenen. Danach zwei Spiele auswählen, die fertig werden; die übrigen ruhen.
2. **Max:** R-14 und Logo-Freigabe mit der Schule beginnen. Bis dahin keine echten Namen auf der öffentlichen Seite.
3. **KI, kleine Aufträge:** Quiz mit zweitem Versuch (Befund 3), Anmeldeschutz und Mindestversion (6, 7), Roadmap und Themendatei aufräumen (10, 12).

## 6. Nicht geprüft

- Kein echtes iPad, kein Safari oder WebKit, kein VoiceOver. Nur Chromium mit Touch-Emulation in 810 × 1080 und 1080 × 810.
- Plattform nicht gestartet (nichts installiert). Vom Server habe ich etwa die Hälfte gelesen. Die Online-Fassung habe ich nicht aufgerufen.
- Testsuite nicht vollständig ausgeführt. Gelaufen sind nur `pruefe_stand.py`, `test_nachweis.cjs` und `test_r52.cjs` (bestanden).
- Kein Spiel durchgespielt. Sternenschmiede (Oberfläche, 3D), Labor-Oberfläche, Schatzkammer, Klangprobe, `ton.js`, `nachweis.js` und die Lernpass-Dateien nur über Stichwortsuche oder gar nicht gelesen. Kontraste nicht nachgemessen.
- Periodensystem: 42 Elemente nur stichprobenhaft (Stoffarten, Aggregatzustände, Schalenmodell bis Calcium). Lizenzangaben der Fotos nicht einzeln geprüft.
- KI-Dialog vor KI-089, 01_Vision, 03_Spielkonzepte, 04_Technik und frühere Prüfberichte nicht gelesen; aus 02_Ideensammlung nur Titel und Kurzbeschreibungen. Das Repository PUG-race nicht geprüft.
- Schulbuchseiten und Kernlehrplan lagen mir nicht vor. Aussagen zu Datenschutz und Rechten sind keine Rechtsberatung.

## 7. Berichtigungen zu Version 1

28.12.2026, 04:23 Uhr, eigene Nachprüfung. Version 1 enthielt Fehler:

1. **Lernziele 03 bis 08:** „hängen an einer einzigen Übung“ war falsch. Richtig: nur dort *eingeführt*, 04 bis 07 werden auch an anderen Stellen abgefragt. Die Lücke bei der Spielhandlung bleibt.
2. **„Eine Reihenfolge fehlt“** war falsch. R-31 enthält einen Vorschlag.
3. **„Kein menschlicher Spieler“** war zu stark. Max hat gespielt und Rückmeldung gegeben.
4. **„Serverregion offen“** war falsch. Das Projekt nennt Frankfurt; offen ist die Region nur beim Ustinov-Rennen (R-17).
5. **Befunde 3 und 6** verschwiegen, dass Quizregel und Anmeldebremse bewusste, dokumentierte Entscheidungen sind.
6. **Idee 3** ist kein neuer Einfall, sondern eine Variante des schon bewerteten Quartetts. Es bleiben vier neue Ideen.
