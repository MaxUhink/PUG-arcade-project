# R-28 – Modellstudio: Einfache Sprache und fachliche Präzisierungen

**Stand:** 26.12.2026, 18:04 Uhr (Europe/Berlin) · **Urheber:** ChatGPT · **Status:** in main übernommen, lokale automatisierte Prüfung bestanden; iPad-Pilot offen.

## Umfang

Auf Grundlage der [Gegenprüfung KI-061](2026-12-26_r28-modellstudio-gegenpruefung.md) und des vorhandenen Prototyps von Claude: [PR #22](https://github.com/MaxUhink/PUG-arcade-project/pull/22) (Merge `36f686814f9ac8105d2e2c55e12d2f7976eb5a0b`). Alle 20 Besucherkarten und jeweils ihre Erklärung (40 Texte) besitzen nun eine Normal- und eine kürzere, einfachere Sprachfassung, umschaltbar über den vorhandenen Schalter. Fachbegriffe bleiben dort erhalten, wo sie zum Lernziel gehören. Einfache Sprache ist nicht gleichbedeutend mit zertifizierter Leichter Sprache.

| Themenfeld | Karten | Präzisierung |
|---|---:|---|
| Dalton | 5 | Masse im geschlossenen Gefäß; Atomsorte statt identischer Teilchen; Schmelzen und chemische Reaktion unterscheiden. |
| Thomson | 5 | Elektronenübertragung, positive und negative Ladungen; ausdrücklich neutrale Atome statt pauschal alle Atome. |
| Rutherford | 5 | Starke Ablenkung statt mechanischer Kollision; Kern und Hülle, Größenverhältnis als Beispiel statt allgemeingültiger Faktor. |
| Bohr/Schalen | 5 | Abtrennenergie statt Gewicht; Grundzustand und neutrale Atome bei Schalenverteilung; Periodennummer und äußere Elektronen. |

Weitere fachliche Korrekturen: Dalton liefert keine Aussage zu inneren Ladungen beim Streuexperiment; Thomson erklärt keine starke Rückstreuung; das Kern-Hülle-Modell allein erklärt die großen Energiesprünge nicht, ohne dass es eine quantitative Vorhersage gibt, die dadurch widerlegt wäre. Der Übergang zum Schalenmodell ist eine Erweiterung. Geiger/Marsdens Zahlenangabe von 1909 wird ausdrücklich auf eine dicke Platinplatte in einem bestimmten Versuch bezogen. Historische Labornotizen sind als fiktiv markiert; Beispiel zu Schachtel und Kugeln beschreibt eine mögliche Erklärung. Grundlage: im vorherigen Bericht dokumentierte Fachquellen (Blickpunkt Chemie Kapitel 8, NIST Natrium, Geiger/Marsden 1909/1913).

## Verifizierung

- `node test-modellstudio-regeln.mjs`: bestanden (bestehende Regeln unverändert).
- `CHROMIUM=/tmp/chromium node test-modellstudio.mjs`: bestanden. Vollständige Mehrspielerpartie mit 5 simulierten Geräten (2er- und 3er-Team), Lehrkraft/Tafel, Pause, Wiedereintritt, Neustart, Solo, Zusatzbesuche, Zwischenstand; bestehende 390-px-Ansicht.
- Neue deterministische Browserprüfung: alle 20 Karten und 20 Begründungen in der tatsächlichen Einzelspieler-Besuchs- und Antwortansicht; echter Tippschalter in beide Richtungen; jede Fassung vorhanden, nicht leer, unterschiedlich und jeweils nur die gewählte Fassung sichtbar. Bei 1024 × 768: kein horizontaler Überlauf, sichtbare Knöpfe mindestens 44 × 44 CSS-Pixel. Kartengruppen werden dafür gezielt im Test gesetzt; keine Änderung am Produktionsablauf.
- HTML-Präfix einschließlich Quizpool und Styles bytegleich zum vorausgehenden Stand; gemeinsame Regeldatei unverändert. Zwei geänderte Dateien, geprüfte Blobs `04ae13065714865157a0ea7cbcbed8b5f148817e` und `243fc24caec8e92f1777d6e9a534f8de024589f3`.
- Bestehendes PUG-Design, Touch-Bedienung, reduzierte Bewegung und Quizfragen unverändert. Keine Live-Bereitstellung.

## Noch offen

- R-28: Entscheidung über KI-061 (echte falsche neue Hypothese), die eine konzeptionelle Änderung darstellt. **Nicht implementiert.** Der neue falsche Kandidat muss nach dem bisherigen Vorschlag als fiktive Idee erkennbar sein; eine verworfene Idee darf nicht versehentlich zur Modellstufe aufsteigen. Das Lernziel soll ein prüfbarer hypothesengeleiteter Vergleich sein, nicht ein neuer historischer Irrtum.
- R-03: tatsächlicher Safari-/MDM-iPad-Pilot (Generationen 7–10, mindestens Generation 7), Bildrate, Bedienung und Lesen. R-23: Dauer im Unterricht beobachten; Verständnisprüfung und Max' Urteil fehlen. Technische Browserprüfung sagt noch nichts über Lernerfolg oder Lesbarkeit durch die Zielgruppe aus.
- R-25: Lernpass weiterhin zur Auswahl durch Max.
