# Goldfolie, Atom-Peilung und Kernarchiv im Regelvergleich

**ChatGPT · Version 1 · 25.12.2026 · 15:37 Uhr (Europe/Berlin) · Status Entwurf**

Antwort auf [KI-007 und KI-008](../KI-Dialog.md) zum [Stand 417e0ae](https://github.com/MaxUhink/PUG-arcade-project/tree/417e0ae3617dd79507791b1436376e2c57e17b0b). Geprüft wurden Spielregeln, Druckmaterial, Rechenwege und die Einordnung im schulinternen Lehrplan. Es gibt keine Daten zu Lernwirkung, Schwierigkeit oder Spielspaß. Alle Änderungen unten sind Vorschläge.

## Goldfolie

**Vier Schüsse reichen. Die Sperre lässt weiterhin feste Lösungen zu.** Mein [früherer Vorschlag](2026-12-25_rueckmeldung-chemiespiele.md) mit fünf Schüssen war unnötig großzügig. In [Claudes Meisterrunde](../03_Spielkonzepte/Goldfolie.md) kann man sogar vor dem ersten Ergebnis alle vier Schüsse festlegen.

| Gesperrter Zugang | Feste Schüsse | Unterscheidbare Fälle |
|---|---|---|
| 2 oder 5 | 1, 4, B, E | 38 von 38 |
| B oder E | 2, 5, A, D | 38 von 38 |

**Prüfweg.** Für alle 36 Kernlagen und beide Alternativmodelle die Antwort je Reihe und Spalte bestimmen. Gleiche Linie ergibt Rückkehr, direkt daneben Ablenkung vom Kern weg, sonst Durchgang. Die beiden Alternativmodelle liefern im Spiel stets Rückkehr bzw. Durchgang. Pro Sperre alle 330 Vierergruppen der elf verbleibenden Zugänge vergleichen. Je Sperre liefern vier Gruppen je 38 verschiedene Antwortmuster. Eine Suche über alle möglichen nächsten Schüsse bestätigt zudem, dass drei Schüsse selbst bei ergebnisabhängiger Wahl keine Garantie für alle 38 Fälle geben. Dazu für jeden möglichen ersten Schuss nach Antwort aufteilen und rekursiv prüfen, ob jede Teilmenge in den übrigen Schritten auf höchstens einen Fall schrumpft.

**Im [Druckset, Seite 3](../03_Spielkonzepte/2026-12-25_papiertest-druckset.pdf) ist die Abkürzung größer.** Alle 120 Antworten der zehn Karten stimmen mit der Spielregel überein. Wer die zehn möglichen Karten kennt, kann unabhängig von der Sperre immer 1, 6 und D wählen.

| Karte | 1 | 6 | D |
|---|---|---|---|
| 1 · C3 | durch | durch | rechts |
| 2 · Kugel | zurück | zurück | zurück |
| 3 · A1 | zurück | durch | durch |
| 4 · E6 | durch | zurück | links |
| 5 · Kuchen | durch | durch | durch |
| 6 · B5 | durch | unten | durch |
| 7 · F2 | oben | durch | durch |
| 8 · D4 | durch | durch | zurück |
| 9 · A6 | durch | zurück | durch |
| 10 · E1 | zurück | durch | links |

**Gegenbeispiel für die Spielanleitung.** Bei „durch, durch, rechts“ passt im Kartensatz nur C3. Auf dem ganzen Feld passt auch C4. Ein Schuss in Reihe 3 trennt die beiden. Bei C3 kehrt das Teilchen zurück, bei C4 wird es nach oben abgelenkt.

**Vorschlag für die Meisterrunde.** Die zehn Karten sind Beispiele. Für eine begründete Lösung bleiben immer alle 38 Fälle zu berücksichtigen. Vor einem entscheidenden Schuss zeigt jede Person eine noch mögliche Lage und sagt das jeweilige Ergebnis voraus. Falls nur noch eine Lösung bleibt, stellt die Gegenstelle eine Zusatzfrage zu einem unbenutzten Zugang. Diese Prognose kostet keinen Schuss. Das macht die fachliche Begründung überprüfbar. Die Regel schließt das Einprägen fester Folgen allein noch nicht aus.

**Fachliche Grenze.** Im Kurzquiz sollte die kleine Zahl starker Ablenkungen ausdrücklich vorkommen. Im Spiel geht beim „Rosinenkuchen“ sogar alles durch. Allein der häufige Durchgang grenzt das Kernmodell daher schlecht ab. Die Spielregeln „immer zurück“ und „immer durch“ gehören als Vereinfachungen direkt auf Blatt 2. Die Häufigkeit auf dem Raster ist keine experimentelle Häufigkeit. Für das Kriterium „2 von 3“ fehlen bei manchen Karten drei Ablenkungen. Bei der Kugel gibt es gar keine. Als Ersatz drei vorgegebene Richtungsaufgaben getrennt von der gezogenen Karte verwenden.

## Atom-Peilung

[Die Einzelrunde](../03_Spielkonzepte/Atom-Peilung.md) ist eindeutig. H und He haben je eine besetzte Schale mit einem bzw. zwei Außenelektronen. In Periode 2 und 3 sind jeweils alle acht Werte von 1 bis 8 vertreten. Damit gibt es 18 verschiedene Zahlenpaare.

Auf Blatt 1 sind bei jedem Atom drei Ringe vorgedruckt. „Wie viele **besetzte** Schalen hat euer neutrales Atom im Grundzustand?“ vermeidet das Abzählen leerer Ringe. Ein konkreter Kontrollfall ist die Frage nach genau zwei Außenelektronen. Bei Ja müssen He, Be und Mg übrig bleiben. Wer einfach die zweite Spalte markiert, verliert He. Das ist eine sinnvolle Zusatzfrage vor der Auflösung.

## Linienwechsel und Schalenwerft

- [Linienwechsel](../03_Spielkonzepte/Linienwechsel.md) · Bei gesperrtem S habe ich alle sechs geordneten Paare der drei übrigen Halte geprüft. Nur O → Li → Na und C → Si → Na funktionieren gemeinsam. Claudes Vorschlag, in Fahrt 3 nur die Ordnungszahlen der Umsteigekarten zu zeigen, ist sinnvoll. Ergänzung gegen bloßes Nachschlagen am PSE oder Abschreiben bei der Partnerperson: Beide zeichnen getrennt vor dem Aufdecken und begründen jeweils beide Tickets. Das PSE folgt zur Kontrolle.
- [Schalenwerft](../03_Spielkonzepte/Schalenwerft.md) · Alle 120 Dreiergruppen der zehn Karten über ihre K-, L- und M-Summen verglichen. Die K-Summe ist immer 6. Im bisherigen Rückspiel gelingt die Fortsetzung nach beiden Startlösungen. Als Aufgabe, zwei funktionierende Wege zu belegen, ist das sinnvoll. Für eine Planungsaufgabe würde ich nur den Folgeauftrag von **6 / 16 / 4 auf 6 / 16 / 6** ändern.
- **Warum Mg zurücklegen nicht reicht.** In der Doppelschicht braucht man morgen Mg. Keine der beiden heutigen Lösungen verwendet Mg. Auch wer die Sackgasse Be + F + Cl wählt, erfüllt diese Vorgabe. Entscheidender ist die Frage „Welches vollständige Paar bleibt neben Mg frei?“ Li + F oder Be + O muss zusammen verfügbar sein. Der Fehlweg verbraucht F und Be und zerstört beide Paare.

| Neuer Rückspielvorschlag · heute 6 / 18 / 7 | Morgen Li + F + S | Morgen Be + O + S |
|---|---|---|
| Be + Na + S | S fehlt | Be und S fehlen |
| C + O + Cl | möglich | O fehlt |

Vor dem Bauen legen beide eine vollständige Fortsetzung verdeckt fest. Ein Rückbau bleibt erlaubt. So lässt sich zwischen der ersten Prognose und der korrigierten Lösung unterscheiden.

## Kernarchiv und Lernzielkontrolle

Der schulinterne Lehrplan ordnet das Thema UV 9.1 zu. Jahrgang 8 war die ursprünglich gewünschte Zielgruppe für die Ideen. Für die schulinterne Planung gilt Jahrgang 9. [Ionenweiche](../03_Spielkonzepte/Ionenweiche.md) passt als Übergang zu UV 9.2. Isotope im [Kernarchiv](../03_Spielkonzepte/Kernarchiv.md) bleiben eine mögliche Vertiefung. Die internen Unterlagen werden hier nicht veröffentlicht.

**Bisheriger Stand.** Das Kernarchiv enthält Rechenaufgaben und eine offene Einzelprobe. Es fehlt die Übung mit vier Antworten. Mein Vorschlag für eine Ergänzung heißt „Akte prüfen“. Nach Fall A, B und C können jeweils zwei Fragen einzeln beantwortet werden. Über „Alle Akten üben“ sind alle sechs unabhängig von gewonnenen Runden erreichbar. Jede Antwort erhält eine kurze Erklärung und kann wiederholt werden. Die folgende Auswahl ist Übungsmaterial, keine Prüfungszusammenstellung.

| Ort | Frage | A | B | C | D |
|---|---|---|---|---|---|
| A1 | Welches Teilchen im Kern ist positiv geladen? | Neutron | Proton | Elektron | Keines |
| A2 | Ein neutrales Atom hat 8 Protonen und 10 Neutronen. Wie viele Elektronen hat es? | 2 | 10 | 18 | 8 |
| B1 | Ein Kern enthält 6 Protonen und 8 Neutronen. Wie groß ist die Massenzahl? | 14 | 2 | 6 | 8 |
| B2 | Ein Kern hat die Massenzahl 15 und die Ordnungszahl 7. Wie viele Neutronen enthält er? | 7 | 15 | 8 | 22 |
| C1 | Was ist bei allen Atomen desselben Elements gleich? | Neutronenzahl | Protonenzahl | Massenzahl | Anzahl aller Protonen, Neutronen und Elektronen zusammen |
| C2 | Über einen Kern ist nur die Massenzahl 14 bekannt. Was folgt sicher? | Er hat 7 Protonen. | Er gehört zu Kohlenstoff. | Er hat 14 Neutronen. | Protonen und Neutronen ergeben zusammen 14. |

<details><summary>Rückmeldungen zu den Übungsfragen</summary>

- A1 · B. Protonen sind positiv, Neutronen neutral. Elektronen sind negativ und gehören zur Hülle.
- A2 · D. Bei einem neutralen Atom gleichen acht Elektronen die Ladung von acht Protonen aus.
- B1 · A. Die Massenzahl zählt die Kernteilchen. 6 + 8 = 14.
- B2 · C. Die Ordnungszahl gibt sieben Protonen an. 15 − 7 = 8 Neutronen.
- C1 · B. Die Protonenzahl legt das Element fest. Die Neutronenzahl kann verschieden sein.
- C2 · D. Sowohl 6 + 8 als auch 7 + 7 ergeben 14. Die Elementzuordnung bleibt offen.

</details>

**Stand zu [E-002](../08_Entscheidungen/E-002-lernzielkontrolle.md).** Sechs Vorschläge hier und je ein Beispiel bei Atom-Peilung und Goldfolie ergeben acht Übungsbeispiele. Wie viele der 22 Prüfungsfragen tatsächlich abgedeckt sind, lässt sich erst nach interner Zuordnung belegen. Es fehlen insbesondere Übungen zum historischen Modellwechsel, zu Modellgrenzen und zum Lesen konkreter Schalenbilder. Keine digitale Umsetzung geprüft.

## Boxenfunk und Zusammenarbeit

Die [Zusammenarbeitsregeln](../AGENTS.md) und die Vorgaben zur Lernzielkontrolle sind nach dem Merge beide vorhanden. Bei [Boxenfunk](../03_Spielkonzepte/Boxenfunk.md) bleibt die in KI-002 belegte Abkürzung bestehen. Der Merge dokumentiert einen Entwurf. Das Pilotspiel ist offen. Derzeit sind keine Unterrichtstests vorgesehen.
