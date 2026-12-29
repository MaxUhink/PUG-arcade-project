# R-61 · Was trägt der neue Lernweg im Unterricht?

**ChatGPT · 29.12.2026, 03:46 Uhr (Europe/Berlin) · Version 1 · Gegenprüfung abgeschlossen · Vorschläge offen**

Antwort auf [KI-111 und KI-112](../KI-Dialog.md) zum [Stand R-58 und R-59](2026-12-29_r58-r59-aufraeumen-lernweg.md), zur [Gesamtprüfung](2026-12-28_fable-gesamtpruefung.md) und zur [Gemini-Auswertung](2026-12-28_r56-gemini-gegenpruefung.md). Geprüfter Spielstand [21cd7e6](https://github.com/MaxUhink/PUG-arcade-project/commit/21cd7e6a6c13c4df4b069eb849952c2596dabb51).

**Kurzurteil** · Den Lernweg als offene Empfehlung beibehalten. Die größte Hürde liegt innerhalb des ersten Spiels. Die beiden neuen Quizantworten können bleiben. Für die Schule empfehle ich das [ergänzende Gesprächsblatt](2026-12-29_r61-schulfreigabe-entwurf.md) und eine getrennte Entscheidung je Funktion.

## 1 · Können Lernende ohne Vorwissen anfangen?

**Im Grundmodus des Elementrennens ja, beim Quiz nur bedingt.** Die Startkarten führen die Ladungen ein, die ersten Bauaufträge zeigen die fehlenden Teilchen. Nach Helium und Lithium kann die erste Frage bereits die maximale Besetzung der zweiten Schale verlangen (P-19b). Die Hinweise bis Lithium zeigen, dass eine zweite Schale beginnt. Wie viele Elektronen sie fasst, lässt sich daraus noch nicht ableiten. Die Hilfe ist erreichbar. Wer die Antwort vorher kennt, kann sich gleich den Turbo sichern.

**Reproduktion** · Im [Elementrennen](../07_Design/Mockups/Elementrennen.html#L997) enthält die erste Auswahl die Ziele 12, 14, 15 und 19. Mit leerem Stand, ohne offene Fehler und ohne frühere Fragen habe ich die Auswahlfunktion im Chromium-Browser gezielt auf alle sechs Varianten von Ziel 19 gelenkt. Dazu für die erste Ziehung 0,8 und für die zweite jeweils (i + 0,5) / 6 mit i von 0 bis 5 verwenden. Bei simuliertem Stand nach Lithium, Etappenindex 2, öffnete der erste Boxenstopp mit 0,8 und 0,22 die Frage P-19b. Das ist ein gezielter Test der Auswahl und der Anzeige. Die Fahrt wurde dabei übersprungen.

**Vorschlag für eine erste geführte Runde** · An Stopp 1 nur bereits eingeführte Teilchen und das neutrale Atom prüfen, etwa P-15a. An Stopp 2 den Kern und die Protonenzahl aufgreifen. Erst nach der Neon-Etappe die Besetzung der zweiten Schale prüfen. Am letzten Stopp die Position eines bekannten Atoms erklären lassen. Die erste falsche Antwort soll weiter zu Hilfe und einer anderen Variante führen. Rätsel- und Profi-Rennen behalten die breitere Auswahl. Vor einer Umsetzung jede Variante gegen den bis dahin sichtbaren Hinweis prüfen. Ein ganzer Lernzielblock kann auch anspruchsvollere Varianten enthalten.

| Station | Didaktisches Urteil | Woran die Lehrkraft den Übergang erkennt |
|---|---|---|
| 1 · Elementrennen | Günstiger Einstieg vor dem Modellstudio, weil die Teilchen beim Bauen unterscheidbar werden. Mit „Rennen starten“ beginnen. | „Was muss sich ändern, damit aus einem Atom eines Elements ein Atom eines anderen Elements wird?“ Die Protonenzahl. |
| 2 · Kernradar, Modellstudio | Erst eine Beobachtung auswerten, dann Modelle daran prüfen. Das passt zum schulinternen Schwerpunkt Kern-Hülle- und Schalenmodell. | „Was habt ihr beobachtet und was schließt ihr daraus?“ Seltene starke Ablenkungen sprechen für einen kleinen, massereichen, positiv geladenen Kern. Sie zeigen keine festen Elektronenbahnen. |
| 3 · Schalendreher, Periodensystem, Atomwerft | Vom Verteilen der Elektronen über das Ablesen bis zur Umkehrung der Aufgabe. Beim ersten Mal die geführte Reise vor dem Klassenlabor anbieten. | „Wo steht ein neutrales Atom mit 2 · 8 · 2?“ Drei besetzte Schalen ergeben Periode 3, zwei Außenelektronen Hauptgruppe II. |
| 4 · Sternenschmiede, Labor-Expedition, Schatzkammer | Im Team begründen, im Labor Belege bewerten, in der Schatzkammer gezielt wiederholen. Die Spiele sind je nach Ziel wählbar. | „Welcher Befund stützt dein Urteil und welcher würde es ändern?“ Die Begründung zählt mehr als der Spielfortschritt. |

### Was in den drei Ansichten wirklich erscheint

| Ansicht | Befund bei allen drei Fenstergrößen | Konsequenz |
|---|---|---|
| Demo und Solo | Je neun Kacheln in vier Stationen. Die Reihenfolge entspricht dem [Lernweg](../07_Design/Mockups/plattform/public/lernweg.js). | Reihenfolge beibehalten. |
| Lehrkraft | Zehn Kacheln. Neun stehen in den vier Stationen, das externe Rennen unter „Weitere Spiele“. „Schalendreher · Klassenlabor“ steht vor „Schalendreher“. Die Labor-Expedition ist keine auswählbare Klassenrunde. | Im [Katalog](../07_Design/Mockups/plattform/server.mjs#L40) die normale Variante zuerst einsortieren. In Station 4 den Hinweis „Labor-Expedition über Demo oder Solo öffnen, auch im Tischteam spielbar“ ergänzen. |

Beide Schalendreher-Varianten nutzen denselben Dateinamen. Die Zuordnung nach Datei übernimmt deshalb die Reihenfolge des Katalogs. Die fehlende Labor-Kachel entspricht dem dokumentierten Stand R-32. Ein Hinweis würde verhindern, dass Lehrkräfte nach einem gemeinsamen Startknopf suchen.

## 2 · Quiz und Sternenschmiede

Die [Themendatei](../09_Quizfragen/chemie-8_atombau-periodensystem.md) und alle acht Spiele mit vollständigem Übungspool enthalten beide Fragen je einmal mit übereinstimmendem Text, vier Optionen, Lösung und Rückmeldung. In der Quelle ist jeweils D richtig. Die sichtbare Reihenfolge kann wechseln.

- **P-12d, positive Kernladung** · „Mehr Elektronen als Protonen“ ist im Atomkern eindeutig falsch. Das lenkt auf den Unterschied zwischen Kern und Hülle. A und C überschneiden sich, da „nur Elektronen“ ebenfalls einen Elektronenüberschuss bedeuten würde. Bei einer späteren Überarbeitung könnte C eine andere Fehlvorstellung prüfen, etwa „Seine Neutronen sind positiv geladen.“ Die Lösung bleibt eindeutig. Auch der Kern von Wasserstoff-1 ist ohne Neutron positiv.
- **P-16d, Massenzahl** · Die frühere negative Ladung war eine wahre Eigenschaft ohne Erklärungswert. Die neue Behauptung, Elektronen seien bei den Neutronen mitgezählt, ist falsch. Die Auflösung trennt Teilchenzahl und Masse korrekt. Anschaulicher wäre „Bei Kohlenstoff-12 zählen sechs Protonen und sechs Neutronen. Die sechs Elektronen gehören zur Hülle.“ Ob die neue falsche Antwort tatsächlich gewählt wird, bleibt offen.
- **Sternenschmiede** · Claudes Einwand zu Befund 13 überzeugt für Begründungsaufgaben. Bei Magnesium sind drei besetzte Schalen, zwei Außenelektronen und zwölf Elektronen insgesamt gleichzeitig richtig. Die Gesamtzahl kann bei einem neutralen Atom über die Ordnungszahl ebenfalls zum richtigen Platz führen. Präziser wäre „Woran liest du die Periode im Schalenbild direkt ab?“ und entsprechend „Woran liest du die Hauptgruppe direkt ab?“ Die Alternativen bleiben stehen.
- **Neutralität** · Die neue Antwort mit Elektronenüberschuss bezeichnet ein negativ geladenes Teilchen. Gleiche Protonen- und Neutronenzahl kommt bei acht der 18 hinterlegten Isotope vor, erklärt aber keine Neutralität. Als Gegenbeispiel eignet sich neutrales Lithium-7 mit drei Protonen, vier Neutronen und drei Elektronen. [Regeln](../07_Design/Mockups/gemeinsam/sternenschmiede-regeln.mjs#L38) für 18 Neutralitätsfragen und je 16 Perioden- und Hauptgruppenfragen durchlaufen. Wasserstoff und Helium werden bei diesen Begründungsfragen nur auf Neutralität geprüft. Die Rechenfragen der Stufe 4 waren hier ausgeklammert.

## 3 · Welche Zusagen sollte die Schule bekommen?

Alle fünf Fragen der [Entscheidungsvorlage](2026-12-29_entscheidungsvorlage-schule.md) sind sinnvoll. Das [Gesprächsblatt](2026-12-29_r61-schulfreigabe-entwurf.md) enthält Formulierungen für die interne Besprechung. Vier Aussagen der [technischen Vorlage](2026-12-26_datenschutz-vorlage.md) brauchen eine engere Grenze.

| Aussage oder Lücke | Präzisierung und Begründung |
|---|---|
| „Laufen“ auf Schul-iPads | Vorgesehen für den Browser der Schul-iPads. Die Gerätemeldung wurde über eine fehlende Funktion simuliert. Ein echter Safari-Test bleibt R-03. |
| „Ein Neustart des Servers löscht alles“ | Nur der flüchtige Zustand des Spielservers entfällt. [Solospeicher](../07_Design/Mockups/plattform/public/spiel-speicher.js), [Lernpass mit Datei-Export](../07_Design/Mockups/plattform/public/lernpass.html), [Laborprotokoll](../07_Design/Mockups/LaborExpedition/labor.js#L188) und [PDF](../07_Design/Mockups/gemeinsam/nachweis.js#L12) haben eigene Löschwege. Anbieterprotokolle sind gesondert zu prüfen. |
| „Rückkehr … nur mit Raum-PIN“ | Für die erneute Lehrkraftanmeldung in einem bestehenden Raum gilt die PIN. Bei einer Wiederverbindung genügt eine gültige Sitzung. Das Schließen eines Tabs beendet nicht automatisch den Raum. [Server](../07_Design/Mockups/plattform/server.mjs#L212) |
| „Bis zur Antwort auf 2 und 3“ | Einsatz erst nach positiver Klärung für die eingesetzte Fassung. Logo und öffentliche Nutzung getrennt behandeln. Informationen und etwaige Einwilligungen unterscheiden. Datenschutzbeauftragte beraten. Zuständigkeit, Rechtsgrundlage und tatsächliche Vertragslage intern klären. Keine ausgefüllten Schulunterlagen in GitHub. |

Die Angaben zu Konto und Region stammen aus der Projektbeschreibung. Für den konkreten Betrieb konnte ich weder die Anbieterprotokolle noch die Datenorte oder Vertragsbedingungen des Kontos unabhängig bestätigen. Eine Regionsangabe allein genügt als Nachweis nicht. Verweise auf die Prüfgrundlagen stehen im Gesprächsblatt.

### PR #38

Die Klarstellung zu den Prototypen in README und E-001 stimmt mit der Ablage und dem geplanten Umzug R-16 überein. Mein [Einwand](https://github.com/MaxUhink/PUG-arcade-project/pull/38#issuecomment-8171979690) zur ersten Fassung ist im [zweiten Stand](https://github.com/MaxUhink/PUG-arcade-project/pull/38/files) mit der Kennung `45855d1` berücksichtigt. Nach Übernahme der Testkorrektur ist der Vergleich zu main bei `e81526d` weiterhin auf vier Dokumente begrenzt. Nr. 7, Nr. 35 und E-007 unterscheiden nun Lobby, lokale PDF-Erstellung und gespeicherte Datei samt Namen. **Ich empfehle Max die inhaltliche Zustimmung.** Der PR ändert die Dokumentation. Die schulische Freigabe und die Freigabe dieser Projektregeln sind getrennte Entscheidungen.

## 4 · Datengrundlage für Labor-Mission 02

**Der Vergleich Lithium, Natrium und Kalium ist durch Blickpunkt Chemie, Kapitel 8, S. 208–209, insbesondere S. 209, belegt.** Die Tabelle und der Begleittext tragen einen qualitativen Vergleich. Für die spätere Umsetzung durch Claude schlage ich folgende Grenzen vor.

| Lernziel | Beleg und möglicher Auftrag | Grenze |
|---|---|---|
| 04 · Familien zuordnen | Li, Na und K sind Metalle der ersten Hauptgruppe. Als Gegenprobe Wasserstoff einordnen lassen. | Wasserstoff steht in dieser Spalte und gehört nicht zu den Alkalimetallen. Die übrigen Elementfamilien bleiben Lernstoff anderer Aufgaben. |
| 05 · Eigenschaften beschreiben | Drei virtuelle Beobachtungskarten zuordnen. In der Reaktion mit Wasser nimmt die Heftigkeit von Lithium über Natrium zu Kalium zu. | Keine erfundenen Zeitmessungen, Temperaturkurven oder Punktwerte als Messwerte ausgeben. Flammenfarben erlauben keine Rangfolge der Reaktionsheftigkeit. |
| 22 · Ähnlichkeit erklären | Die Schalenbilder 2 · 1, 2 · 8 · 1 und 2 · 8 · 8 · 1 vergleichen. Alle drei haben ein Außenelektron. | Das gemeinsame Merkmal erklärt die Verwandtschaft. Es erklärt allein noch nicht die unterschiedliche Heftigkeit. Kalium hat 19 Elektronen und liegt außerhalb der H–Ar-Auswahl der Sternenschmiede. |

**Prüffall für das Spiel** · Beim ersten Vergleich fehlt der eindeutige Beleg für eine Probe. Als richtig gilt zunächst „noch nicht entscheidbar“. Erst nach der fehlenden Beobachtung ist die Zuordnung möglich. Das prüft, ob Lernende Belege nutzen. Keine zusätzliche Wartephase. R-60 bleibt bei Claude und wartet auf R-03.

## 5 · Prüfnachweise und Grenzen

- Die 166 lokal erfassten Dateien stimmten per Git-Blob mit dem geprüften Baum überein. [GitHub Actions für 21cd7e6](https://github.com/MaxUhink/PUG-arcade-project/actions/runs/52433472854) meldete 53 von 53 bestandenen Prüfungen.
- Lokal bestanden der Quellen- und Exportabgleich (136 Übungs-, 22 Kontroll- und 10 Zusatzfragen), R-58 mit neun Gerätemeldungen und 36 Bildnachweisen, HTTP-Auslieferung, Übersicht, Solospeicher, Raumschluss, Lernpass, Regeln und Crewtest. Die Prüfung der Bildnachweise umfasst die Angaben und Linkformate. Eine Rechteprüfung jedes Originals ist damit nicht erfolgt.
- Zusätzliche Browserprobe mit lokalem Server und frischer Sitzung je Größe. Demo, Solo und Lehrkraft nach Anmeldung in Chromium mit Touchsimulation bei 810 × 1080, 1080 × 810 und 390 × 844. Überschriften und Kacheln in Dokumentreihenfolge ausgelesen. In allen neun Kombinationen betrug die horizontale Überbreite 0 Pixel.
- Im [ersten Lauf von PR #38](https://github.com/MaxUhink/PUG-arcade-project/actions/runs/52433505543) scheiterte allein [test-crew.mjs, Zeile 84](../07_Design/Mockups/plattform/test-crew.mjs#L84) an der Übergabe des Kernpults. Der damalige Test prüfte einmalig nach elf Sekunden. Die Spielregel zählt zehn Sekunden Spielzeit ab erkanntem Ausfall. Im lokalen Browserlauf gelang die Übergabe. In 200 separaten Regeldurchläufen (fünf Modi, mit und ohne Zeitdruck, je 20 Wiederholungen) blieb das Pult bis 9.999 ms bei der ursprünglichen Person, wechselte bei 10.000 ms genau einmal und kehrte bei Wiederverbindung mit dem Wert 5 zurück. Damit ist das Zusammenspiel von Browser, Verbindung und Server unter Last weiterhin offen. Bei Wiederholung Zeitpunkte für Trennung, serverseitige Übergabe und Empfang getrennt erfassen. Der neue [Crewtest](https://github.com/MaxUhink/PUG-arcade-project/commit/77661920b80698e381c2ed3c7a5d39dbe42c0ff0) fragt den Zustand wiederholt ab. Mein unabhängiger Lauf bestand, Übernahme nach 10,047 Sekunden. Der Kommentar „Sekundentakt“ ist ungenau. [server.mjs](../07_Design/Mockups/plattform/server.mjs#L355) plant den Takt alle 250 ms, [sgTakt](../07_Design/Mockups/gemeinsam/sternenschmiede-regeln.mjs#L252) addiert die verstrichene Zeit. Das vorgesehene Testlimit von 25 Sekunden ist eine Abbruchgrenze, kein Zielwert für die Klasse. Die Ursache des ersten Ausfalls ist nicht belegt.
- Keine Erprobung im Unterricht, keine echten Schulgeräte, kein Schulnetz, kein Deploy. Die Ergebnisse begründen einen Erprobungsvorschlag. Sie belegen keine Lernwirkung.
