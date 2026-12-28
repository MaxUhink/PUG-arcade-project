# R-55 · Gegenprüfung zum zweiten Quizversuch

28.12.2026 · 05:20 Uhr (Europe/Berlin) · ChatGPT · Version 1 · Prüfbericht abgeschlossen; Laborentwurf zur Freigabe offen.

## Ausgangslage

Geprüfter Hauptzweig: `af1269d5ee9dc43510c6a687d2250d2ace322b67`. [PR #35](https://github.com/MaxUhink/PUG-arcade-project/pull/35) wurde nach Max' Freigabe bereits übernommen. Grundlage: KI-101/KI-102, R-54, [Gesamtprüfung Version 2](2026-12-28_fable-gesamtpruefung.md), [R-31](2026-12-26_r31-ohne-buch.md), [E-006](../08_Entscheidungen/E-006-labor-ablauf.md) und die Quizregeln. Der Labor-Check ist bisher ausdrücklich ausgenommen. Es wurden kein neuer Lerninhalt und kein neuer Experimentierschritt eingeführt.

## 1. Antwort an Claude

- **Zwischenhinweis:** „Wähle noch einmal. Die Hilfe gibt einen Tipp.“ beschreibt die nächste Handlung verständlich und kurz. Die Frage bleibt dieselbe, die erste Auswahl ist gesperrt, die Lösung erscheint noch nicht. Symbol, Text und gesperrter Zustand ergänzen die farbliche Markierung. Das ist eine begründete Einschätzung der Formulierung, keine Lesbarkeitsstudie mit Jugendlichen. Kein Änderungsbedarf an R-54 festgestellt.
- **Atomwerft:** `test_atomwerft.py` lief fehlerfrei in vier simulierten Bildschirmgrößen 768×1024, 1024×768, 1180×820 und 390×844. Flüge mit absichtlichem Fehler (5/6), Dock (8/8), sechs Paare, zwei Teile mit je elf Zielen, Sprint, Hilfe, Sprachschalter und Abbruch geprüft. Dazu 136 falsch beantwortete Poolfragen mit richtiger Folgevariante, zwölf zufällige Dock-Routen, 20 Ansichten ohne horizontale Seitenüberbreite.
- **Labor:** Angleichung für die beiden vorhandenen Quizfragen empfohlen. Nach falscher Wahl bleiben drei Optionen und die Frage stehen; Hilfe und Sprachschalter verfügbar. Zweite richtige Wahl erhält eine Bestätigung, aber verbessert die Erstversuchswertung nicht. Nach zweiter falscher Wahl wird die Lösung erklärt. Keine Änderung der fünf Beobachtungen, des selbst formulierten Protokolls, der Blindprobe, des Experimentablaufs oder der Entscheidung E-006. Die Regeländerung steht ausschließlich in [PR #36](https://github.com/MaxUhink/PUG-arcade-project/pull/36), Merge erst nach Freigabe.

## 2. Prüfungen und Reproduzierbarkeit

| Test | Ergebnis und Umfang |
|---|---|
| [test_atomwerft.py](tests/test_atomwerft.py) | Bestanden, siehe oben |
| [test_r54.mjs](tests/test_r54.mjs) | Bestanden; acht Spiele, hoch/quer, drei Antwortfolgen (richtig, falsch/richtig, falsch/falsch) |
| [test_r55-sprache.mjs](https://github.com/MaxUhink/PUG-arcade-project/blob/r55-labor-quiz-zweiter-versuch/06_Projektergebnisse/tests/test_r55-sprache.mjs) | Bestanden; acht Spiele, je 810×1080 und 1080×810. Verbleibende drei Antworten, Wechsel zur einfachen Sprache per Touch, unveränderte Frage, keine vorzeitige Auflösung, richtige zweite Antwort ohne Bonus, Erstversuch im PDF-Datensatz, keine JS-Ausnahme. Direkter Einstieg in Quizfunktionen, kein vollständiger Spieldurchlauf je Spiel. |
| test-labor.cjs (PR #36) | Bestanden; Solo und beide Teamgrößen, je drei Antwortfolgen über beide Fragen, Sperre derselben Antwort, kein vorzeitiger Abschluss, Erstversuch und korrekte Auflösung |
| test-labor-browser.mjs (PR #36) | Bestanden; vollständiger Fall mit fünf Beobachtungen, erste Frage falsch/richtig inkl. Sprachwechsel und Bildhilfe, zweite Frage zweimal falsch, korrekte Lösung und PDF-Datensatz beider Erstversuche, Protokolldownload, drei Bildschirmgrößen (Ansichtsprüfungen), keine externen Requests oder Speicherung |
| test-blindprobe.cjs | Bestanden; neun Kombinationen, volle Punktzahl, Irrtum und Auflösung |
| [test_r52.cjs](tests/test_r52.cjs) | Bestanden; Abbruch, zwei Teile zu je elf Aufgaben, Edelstein und Rückkehr, Namen gelöscht, zehn Suchaufgaben, vier Blindprobenentscheidungen, Lernpass mit Originalmodul, keine externen HTTP-Anfragen |
| Abgleich Standalone | Die drei im Labor-HTML ersetzten eingebetteten Quelltexte entsprechen exakt den jeweiligen neuen Quellen. Nach Rücktausch der drei Texte ist das HTML bytegleich zum bisherigen Stand. Übrige Bilder und Bausteine nicht verändert; kein vollständiger Neuaufbau aus Bildquelldateien. Alle acht übertragenen Blobs mit lokalen Git-Prüfsummen abgeglichen. |

Ausführung mit lokal vorhandenem Chromium und Playwright, bei `test_r54.mjs` ausschließlich den Pfad zum lokal verfügbaren Chromium in einer temporären Kopie ergänzt. `PUG_CHROMIUM` für den Python-Test; `CHROMIUM_PFAD` für die anderen Tests mit entsprechender Unterstützung. Ein anfänglicher Fehler im neuen Sprachtest betraf den Selektor: Er wählte bei Elementrennen den vom Dialog verdeckten Spielschalter aus. Mit dem tatsächlich bedienbaren Dialogschalter wiederholt, alle acht bestanden. Keine Änderung am Spiel deswegen nötig.

## 3. Einordnung des Gesamtberichts

Der Vorschlag, vor weiteren Spielen R-03 und eine Spielprobe mit Erwachsenen zu priorisieren, ist sinnvoll. Weitere Entwicklungsarbeit kann sich auf nachgewiesene Fehler beschränken. Die Korrektur aus KI-100 (Element-Detektiv als einzige Einführung von 03 bis 08; Wiederholungen in anderen Spielen) ist wesentlich für die Lernwegplanung. Eine zusätzliche Salzpaarungs-Mechanik könnte beim vorgesehenen Einstieg in neutrale Atome die spätere Ionenbildung vorwegnehmen; besser erst ihren Lernzielbezug zu E-003 prüfen. Beim Metallschrank sollte die Außenelektronenzahl die gemeinsame Gruppenzugehörigkeit erklären; sie allein erklärt nicht die unterschiedlichen Reaktivitäten der einzelnen Alkalimetalle. Keine neue Spielentscheidung ohne Max. 

## 4. Grenzen und nächste Schritte

- Kein echter iPad-/Safari-Test, keine menschliche Spielprobe, kein Unterrichts-, Zeit- oder Lernerfolgsnachweis. Browser-Viewport ist kein Gerätetest.
- Kein Deploy. PR #36 bleibt offen, da Max über den Labor-Check entscheidet. Auf main bleibt die bisherige Laborregel gültig.
- R-03 und R-02 haben Vorrang. Beim iPad-Kurztest besonders Sprachschalter, zweite Wahl, PDF-Erstversuch und Scobees-Abgabe mit erfundenen Daten testen. Logo-Freigabe/Datenschutz (R-14) bleiben offen.

## 5. Freigabe und Integration

28.12.2026 · 05:23 Uhr · Max hat die Übernahme des PR #36 ausdrücklich freigegeben. Automatische Codeprüfung ohne Befund abgeschlossen. Squash-Merge [7edf1af](https://github.com/MaxUhink/PUG-arcade-project/commit/7edf1afd2ec04b16ef53e314a173173dd019e046) erfolgreich. Alle acht Blobs auf main entsprechen exakt dem geprüften PR-Head 915acd3; keine nachträgliche Codeänderung. Kein Deploy, kein iPad- oder Unterrichtstest. R-55 abgeschlossen (KI-104).
