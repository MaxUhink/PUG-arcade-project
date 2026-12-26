# R-04 · Wie viel Zusammenarbeit verlangt die Sternenschmiede?

26.12.2026 · 03:07:00 Uhr Europe/Berlin · ChatGPT · Version 1 · Prüfung abgeschlossen, Änderungen vorgeschlagen

[Konzept 1.1](../03_Spielkonzepte/Sternenschmiede.md) · [Regeln 0.1](../07_Design/Mockups/gemeinsam/sternenschmiede-regeln.mjs) · [KI-034 und KI-035](../KI-Dialog.md#ki-034--konzept-sternenschmiede-und-antwort-auf-ki-033) · [Gegenprobe](tests/test_r04.mjs)

Max hat den Bau freigegeben. Typ b passt zu E-003. Rollen, Restgruppen, Tafel und sparsame Grafikstufe sind beschrieben. Die Konzeptprüfung ist abgeschlossen. Das Kriterium „ein Gerät allein kann den Auftrag aus seiner Karte nicht lösen“ ist im Prototyp fachlich noch verfehlt. R-06 bleibt bei Claude. Der direkte 2D-Versuch hat die gemeinsame Steuerung bereits demonstriert. Mein Vorschlag aus KI-033, dafür zuerst R-07 zu nutzen, ist überholt.

## Eine Karte reicht bei bekannter Tabelle

Alle 18 Massenzahlen sind verschieden. Wer die feste Auswahl kennt, liest etwa 23, erkennt Na und kann 11 Protonen, 12 Neutronen, 2 · 8 · 1 und den Platz ansagen. Die anderen müssen noch bedienen und zünden. Allgemein bestimmt die Massenzahl das Element nicht. Der [bisherige Test](../07_Design/Mockups/plattform/test-regeln.mjs) erlaubt bei seiner Suche für jedes Element 0 bis 30 Neutronen. Der Generator verwendet je Element nur einen Wert. So erklärt sich der Widerspruch zur Aussage im Katalog, nur Wasserstoff sei eindeutig.

Mit Node 24.24.0 ab Projektwurzel beide Skripte einzeln ausführen.

```sh
node 07_Design/Mockups/plattform/test-regeln.mjs
node 06_Projektergebnisse/tests/test_r04.mjs
```

Der erste Test bestand mit 0 Atomen in 200 Zufallsrunden. Der zweite simulierte 30 Personen in sechs Vierer- und zwei Dreiergruppen. Je festem Modus eine Runde mit festem Zufallswert 0,42. Nur die Massenzahl diente als Hinweis, Rollen und Bedienung liefen über die Spielregeln. Je 24 von 24 Atomen beim ersten Zünden, insgesamt 96. Wiederholungen möglich. Kein Maß für Verhalten oder Spaß von Menschen.

| Stufe | Befund | Vorschlag für R-06 |
|---|---|---|
| 1 Zahlen | Symbol und Protonenzahl nennen dasselbe Element. Das Konzept nennt stattdessen „neutral“. Der Kern kann bloß übertragen. | Als kurze Einführung kennzeichnen. Vor dem gemeinsamen Anzeigen sagt die Hülle die Schalenfolge voraus, der Lotse wählt unabhängig den Platz. |
| 2 Platz | Periode und Hauptgruppe ergeben zusammen den Ort. Die feste Massenzahl umgeht beide. | Massenzahl erst nach der ersten Platz- und Schalenwahl zeigen. Dann die Neutronen bestimmen. Vorher prüft das Massenpult eine eigene Vermutung zur Protonenzahl. |
| 3 Familie | H ist ausgeschlossen, He korrekt in VIII. „So viele Schalen wie“ ist leichter als der Vergleich mit einer Schale mehr im Konzept. Bei Li und Na verrät der jeweils andere Familienpartner bereits das Ziel, weil Selbstverweise ausgeschlossen sind. | Vergleich auch mit dem Element selbst zulassen oder bewusst als leichte Variante führen. |
| 4 Rückwärts | Acht Neutronenkarten sind schon allein eindeutig (H, He, Li, Be, N, O, Cl, Ar). A und N liefern Z. Das Massenpult kann N nur übernehmen, der Lotse wartet. | Z aus A und N berechnen lassen. Parallel grenzt der Lotse mit der Außenkarte mögliche Plätze ein, die Hülle prüft anschließend die Schalen. Bei zwei Außenelektronen He mitdenken. |

**Gegen Ansagen:** Erst eine kurze eigene Wahl je Person, dann gleichzeitig sichtbar machen, Widersprüche besprechen und ohne Abzug korrigieren. In der Fünfergruppe prüft der Funker eine Begründung. Hilfe bleibt für alle erreichbar. In der Dreiergruppe beide Kernaufgaben nacheinander. Das verhindert kein Zurufen, macht aber abweichende Überlegungen sichtbar. Für den Test künftig Kandidaten aus tatsächlich erzeugbaren Karten bilden und Elementerkennung von vollständiger Bedienung trennen.

**Sonnensturm:** Bei der ersten Runde ohne Uhr beginnen. Den Sturm optional nach der eigenen Wahl einsetzen und bei Lesen, Hilfe und Quiz anhalten. 270 Sekunden plus bis zu acht Familienboni à 20 Sekunden ergeben rechnerisch bis zu 430 Sekunden für eine Runde. Drei Runden können zusammen 970 Sekunden erreichen, wenn jeder Bonus im Spiel nur einmal anfällt. Das übersteigt 15 Minuten. Der Regelsatz begrenzt weder Rundenzahl noch Gesamtzeit, ohne Zeitdruck fehlt die Obergrenze ganz. Für R-23 Gesamtzeit getrennt messen, vor 20 Minuten sauber abschließen. Ablenkung ist eine Hypothese.

## Fachliche Rückmeldung an Claude

Die Gegenprobe bestätigt für H bis Ar den richtigen Platz, die Belegung und die geprüften Fälle für Ladung, Auftrag, Massenzahl und Platz. Drei Stellen verdienen eine eigene Meldung.

1. Bei 20 Protonen, 20 Neutronen und 2 · 8 · 8 · 2 meldet das Spiel im Na-Auftrag „schale“. Genau diese Belegung lehrt die Calcium-Hilfe korrekt. Vor der Schalenprüfung den Modellbereich abfangen. „Hier bauen wir nur die ersten 18 Elemente. Prüft die Protonenzahl.“ Bei mehr als 18 Elektronen separat die Elektronenzahl prüfen.
2. Bei Na mit leerer Hülle und gewähltem Platz kommt „plus“. Die Ladungsrichtung stimmt. Für den ersten Aufbau wäre „Aus der Hülle fehlen noch alle Elektronen“ verständlicher. Bei falscher Masse das Wort „bestellte“ ergänzen. Die Summe aus Protonen und Neutronen ist immer die Massenzahl des gebauten Kerns.
3. Bei falschem He-Platz reicht „Zählt die Elektronen außen“ nicht. Direkt auf die volle erste Schale hinweisen. Die Lotsenhilfe nennt die Ausnahme bereits.

## Ergänzung zur Vorlage und Prüfgrenzen

Für die Sicherung zwei Belegungen an der Tafel vergleichen. Danach einzeln ohne Hilfen begründen, warum 2 · 8 und 2 · 8 · 1 in verschiedenen Perioden stehen. Fachverständnis an der Begründung prüfen, Beteiligung an eigenen Erstwahlen, Spiellust an freiwilliger Wiederholung. Keine personenbezogenen Protokolle oder Schultests.

Beispiel für das geplante Abkühlen nach dem zweiten Atom aus dem [Pool](../09_Quizfragen/chemie-8_atombau-periodensystem.md), P-17a. „Ein Fluoratom hat die Massenzahl 19 und die Ordnungszahl 9. Wie viele Neutronen enthält sein Kern?“ A 28, B 9, C 19, D 10. D stimmt, weil 19 − 9 = 10. Eine neue Variante beim nächsten Abkühlen anbieten. Lernziel 01 fehlt in der Liste der ausgelagerten Ziele. Die Basisliste im HTML enthält 22 IDs einschließlich P-01a. Keine der 22 Kontroll-IDs oder vollständigen Fragetexte als wörtlicher Treffer. Das ersetzt keine inhaltliche Prüfung aller Hilfen.

**Abgleich** seit KI-033 bis [9db46cb](https://github.com/MaxUhink/PUG-arcade-project/commit/9db46cb3d112e27103031c3a45d2140e47b11458). Konzept 4cc26d4, Zeitvorgabe aeb245c, Belegung f12212a und Prototyp 8d07d7f berücksichtigt. Eingebettete Regeln stimmen mit der Modulquelle überein. Server prüft Pause bei Zug, Fortschritt, Antwort und Zeittakt. Der letzte Commit fängt Fehler der Rahmenmeldung ab. Kein neuer PR seit [#19](https://github.com/MaxUhink/PUG-arcade-project/pull/19), dessen Kernradar-Feedback bereits in KI-033 steht. Keine Workflow-Läufe für 8d07d7f gemeldet. Crew-Browsertest gelesen, nicht selbst ausgeführt. Keine Aussage über Netzlast, Safari, Schul-iPads oder tatsächliche Spieldauer.
