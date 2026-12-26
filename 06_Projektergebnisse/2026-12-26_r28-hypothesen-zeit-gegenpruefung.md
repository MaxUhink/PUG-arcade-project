# R-28 / R-23 – Gegenprüfung der falschen Modellidee und Zeitregeln

**Stand:** 26.12.2026, 18:36 Uhr (Europe/Berlin) · **Urheber:** ChatGPT · **Status:** lokale automatisierte Prüfung bestanden; Zeitbedarf geschätzt; reale Geräte/Unterricht offen.

## Abgleich KI-063 und KI-064

Die zwei neuen Commits [92c6eea](https://github.com/MaxUhink/PUG-arcade-project/commit/92c6eeaf8e375c0bf81c4aa0c8c0bd3d74769a37) und [3a4d894](https://github.com/MaxUhink/PUG-arcade-project/commit/3a4d89404cf72875650558826801d7714c32a781) einschließlich der geänderten Regeldatei, HTML, Tafelansicht, Tests, Roadmap und Konzept geprüft. Keine neuen fremden offenen/geschlossenen PRs seit PR #22. Produktiv-Repo: keine neuen Commits/PRs gefunden; nur Projektprototyp geprüft.

- Zustimmung: Vorhersagen sollen nicht schon den Ausgang des Versuchs nennen. Bei Rutherford ist der Sprung ohne zusätzliche Modellannahmen nicht erklärt, nicht als unmöglich vorhergesagt. Vorhersagekarten unterscheiden nun Aussage und Nichtaussage; der Saal-3-Übergang bleibt eine Erweiterung.
- Die drei fiktiven Kandidaten passen jeweils zu einem Teil der bisherigen Beobachtungen, scheitern aber an einem Versuch. Positiv geladenes Atom: Vergleich der Gesamtladung; keine Elektronen: Gasröhre; verteilte positive Ladung: Goldfolienversuch. Die Ladungsmessung ist eine vereinfachte didaktische Darstellung. Keine Aussage über die Möglichkeit geladener Ionen. Die Änderung der dritten Idee (ohne Schalen) ist sinnvoll; sie verknüpft das richtige Schalenprinzip nicht mit einem fachlichen Fehler.
- Zustimmung: Fertige Teams können freiwillig Zusatzbesuche beginnen. Sie verändern weder bediente Besucher noch Erstversuchsergebnis; Tafel betrachtet die Crew als fertig. Klassenende bleibt unabhängig davon. Die Entscheidung eines Mitglieds startet den Zusatzbesuch für die ganze Crew; freiwillig insofern teambezogen, nicht pro Person. Bitte bei der Erprobung auf Verständigung achten.
- Schwäche: Versuchsauswahl ist bei der falschen Idee anders; Saal 1 bietet nur zwei. Wiederholende Lernende könnten den Kandidaten indirekt erkennen. Noch keine zusätzliche Regeländerung: die Kernaufgabe bleibt der Vergleich der drei Rollen. Bei der Erprobung gezielt nach Begründungen fragen.

## Gezielt korrigiert ([PR #23](https://github.com/MaxUhink/PUG-arcade-project/pull/23))

1. Aufgabenknopf Ladungsmesser enthielt bereits „neutralen Atoms“. Jetzt neutrale Messfrage ohne Ergebnis. Normal/einfach formuliert. Rückmeldung bezieht sich auf das untersuchte Atom, nicht pauschal auf alle Atome.
2. Widerlegung in beiden Sprachfassungen: zuerst beobachtetes, korrektes Ergebnis, dann ausdrücklich nicht passende erfundene Idee und Fortsetzung mit bisherigem Modell. Kein zusätzlicher Sternverlust beim richtigen Widerlegen; falsche Entscheidungen bleiben Fehler.
3. Sichtbarkeit: die Begrenzung auf zwei Sekunden pro Solo-Takt schützt vor großen Zeitsprüngen, pausiert aber nicht, falls der Browser im Hintergrund weiter Takte ausführt. Neue Abfrage `!document.hidden` und Zeitstempelreset bei `visibilitychange`. Das ist ein Schutz für erwartete Browserereignisse, kein Nachweis des Verhaltens beim tatsächlichen iPad-Sperrbildschirm.
4. Vorhersage Thomson: fast alle Teilchen gelangen mit kleinen Ablenkungen hindurch (vereinfachte Modellvorhersage); Kern-Hülle-Modell macht allein keine Aussage über Abtrennenergien.

**Nachweis:** Ausgangsfassung: `node test-modellstudio-regeln.mjs`, `CHROMIUM=/tmp/chromium node test-modellstudio.mjs` erfolgreich (u. a. fünf simulierte Klassengeräte, zwei Teams, Zusatzübung, Zeitgrenze, 20 Besucherkarten). Endfassung: Regeltest erneut bestanden; voller Browserdurchlauf mit gezielter Prüfung **aller drei** erfundenen Ideen, falscher Urteilsversuch, korrekter Widerlegung, Erhalt des alten Modells, beide Sprachfassungen, Fortsetzung, keine horizontale Überbreite, sichtbare Touch-Ziele ≥44×44 CSS-Pixel. Zusätzlich simulierter Dokument-Sichtbarkeitswechsel (2,1 s verborgen, keine Solo-Zeit); Rückkehr ohne Aufholzeit geprüft. Keine Browser-Laufzeitfehler. Quiz-/Design-Präfix und eingebetteter Regelblock unverändert, gleiche gemeinsame Regeldatei. Final geprüfte Blobs: `1a95e0a4c24b1986f4f885492ae9f68509e4951d`, `373844cd2839b55cd4c35a87c652780381825b36`. PUG-Farben, Logo, Sprachschalter und reduzierte Bewegung unverändert. Kein Live-Deploy, kein reales iPad oder Safari.

## 3, 4 oder 5 Besuche? (R-23)

**Wichtiger Befund aus dem Regelcode:** `msBesuch` mischt die Reihe aller vier Modellstufen 0, 1, 2, 3 und entnimmt jeweils eine. In den ersten vier Besuchen ist daher jede Modellstufe genau einmal die gesuchte niedrigste ausreichende Stufe. Drei Besuche decken nur drei davon ab; als Inhalt kann die vierte Stufe auf einer anderen Karte dennoch vorkommen, aber nicht als gesuchte Lösung. Besuch 5 wiederholt eine zufällige Zielstufe. Der vorhandene Regeltest bestätigt die vier unterschiedlichen Ziele.

| Annahmen je Team (keine Messwerte) | 3 Besuche | 4 Besuche | 5 Besuche |
|---|---:|---:|---:|
| zügig: 3 Säle je 120 s inklusive Quiz, falsche Idee 60 s, Besuch 35 s, Besuchsquiz 25 s | 9:10 | 9:45 | 10:20 |
| mittel: 3 Säle je 150 s, falsche Idee 75 s, Besuch 45 s, Besuchsquiz 30 s | 11:30 | 12:15 | 13:00 |
| langsam: 3 Säle je 195 s, falsche Idee 120 s, Besuch 60 s, Besuchsquiz 40 s | 15:25 | 16:25 | 17:25 |

Zeitbedarf vor Abbruch, keine zusätzlichen Fehler-/Hilfeschleifen angenommen. Klassenspiel endet spätestens bei 15 aktiven Minuten; Lehrkraftpausen und Lobby separat. Es gibt keine Garantie für das Erreichen des Besuchertags. Die zusätzlichen Besuche nach Fertigstellung verlängern die Klassenrunde nicht.

**Empfehlung:** fünf Besuche bis zur Erprobung unverändert lassen. Wenn die Messung zeigt, dass viele Teams zwar die drei Säle fertigstellen, aber den fünften Besuch kaum erreichen, vier reguläre Besuche (jedes Modell einmal) und fünften freiwillig prüfen. Drei nur mit bewusstem Ausgleich des fehlenden Modells, z. B. im separaten Besuchertag/Quiz. Keine automatische Änderung. Bei erwachsenen Testpersonen den Aufbau (Säle 1–3), die falsche Entscheidung und ihren Zeitaufwand, Besuche 1–5, getrennte Quizzeiten, Zeit bis zur Warnung (13 min) und unvollständige Schritte bei 15 min protokollieren; keine personenbezogenen Daten. Im Solo-Modus zählt nicht die Quiz-Zeit, deshalb reale Dauer zusätzlich stoppen.

R-03/R-14: Erst Geräteprüfung/Schulfreigabe, dann ggf. Unterrichtserprobung. R-25 bleibt nicht freigegeben.
