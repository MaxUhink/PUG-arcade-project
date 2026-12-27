# Lernspiele mit wenig Vorwissen · Prüfung und Übergabe an Claude

**27.12.2026 · 13:23 Uhr Europe/Berlin · ChatGPT · R-40 · Prototyp geprüft, Lernwirkung offen**

Ausgangsstand d15d283 nach PR #28 und KI-082. Keine neuen fremden PRs oder Commits zu Beginn. Das separate Code-Repository enthielt bei der Abfrage keine Commits. Aufbauend auf [R-35](2026-12-27_r35-spiele-und-ton.md) und [R-39](2026-12-27_r39-blindprobe.md). Die Reihenfolge für Chemie 8 folgt der Projektentscheidung E-003. Das Material aus Blickpunkt Chemie, Kapitel 8, S. 208–210 und 216 ff., dient als inhaltliche Orientierung. Keine Schulbuchbilder eingebaut.

## Was bereits geändert ist

In acht Seiten mit Quizfunktion wurden die Hilfen zu allen 22 Zielen aus derselben Quelle neu erzeugt. Die IDs laufen von 01 bis 23 mit der bestehenden Lücke 18. Eine Hilfe bietet einen kurzen Tipp, eine beschriftete Darstellung und ein Beispiel oder eine Strategie. Die Texte wurden für beide Sprachansichten gekürzt bzw. konkretisiert. Die 136 Übungsfragen selbst blieben unverändert. Schwierige Wörter darin sind weiterhin eigens zu prüfen.

- Die Bildhilfe zeigte für mehrere Themen dieselbe leere Tabelle. Jetzt werden Elementsymbole, Perioden und Hauptgruppen an konkreten Beispielen sichtbar. Die Hilfe zeigt bewusst nur die ersten drei Perioden. Das Nachschlageblatt mit vier Perioden erklärt die ausgelassenen Elemente zwischen Calcium und Gallium.
- Die Chipstüte als missverständlicher Hinweis auf Edelgase entfällt. Argon ist ein konkretes Beispiel. Die neue Darstellung trennt die reinen Halogene von ihren Symbolen und benennt die Bedingungen für die Aggregatzustände.
- Bei Rutherford ersetzt eine gekrümmte Bahn die Darstellung eines Zusammenstoßes. Die Häufigkeit darf aus der Illustration nicht abgezählt werden. Die historischen Atommodelle tragen Namen und jeweils ein Unterscheidungsmerkmal. Die Skizzen sind keine maßstäblichen Teilchenbilder.
- Ladungen, Massenzahl, Neutronenzahl und Teilchenmassen haben unterschiedliche Darstellungen. Die Rechnung mit 35 und 17 gehört zu einem konkreten Chloratom. Das gerundete Tabellenmittel wäre dafür kein Ersatz. Das häufig verwendete 2/8/8 wird auf die ersten 18 Elemente im Grundzustand begrenzt.
- Ein Bildschirmvergleich zeigte eine ungünstig umgebrochene Rechnung im Hochformat und eine optische Verwechslung der passiven PSE-Felder mit Schaltflächen. Auf schmalen Geräten wird die Rechnung jetzt in Zeilen gezeigt. Die Beispielkarte verwendet eigene Stile. Die vorhandenen gerenderten Spielwelten, PUG-Logo, Farbkreis, Schulschriften und Musik bleiben bestehen. Die grafische Arbeit dieser Runde betrifft vor allem Erklärbilder, Lesbarkeit und die Laborvergleichsansicht.

## Einstieg ohne Vorwissen und Prüfauftrag je Spiel

Die folgenden Empfehlungen sind Beobachtungsaufträge und Vorschläge für den nächsten Durchgang. Sie sind von den oben genannten Änderungen zu unterscheiden.

| Spiel | Konkreter Einstieg und Lernziel | Risiko und nächste Optimierung |
|---|---|---|
| Atomwerft | Mehr → Freies Dock. Neon und Natrium vergleichen. „Was ist beim zweiten Atom neu?“ Die dritte besetzte Schale zeigen lassen. | Der beste Einstieg ist versteckt. Auf der Startseite „Atome vergleichen“ erproben. Gegenprobe mit He und Li. Spaßquelle ist die eigene Vorhersage. |
| Elementrennen | Zuerst eine Fahrt ohne Zeitdruck mit nur einem Suchauftrag. „Fehlen Pluszeichen, neutrale Teilchen oder Elektronen?“ | Rennfehler getrennt vom Verständnis zählen. Als Nächstes eine ruhige Wiederholung der letzten Fehlentscheidung anbieten. Keine Zeitstrafe beim Lesen. |
| Kernradar | Eine Bahn beobachten, die nächste Richtung vermuten und den vermuteten Kern zeigen. „Woran merkst du, dass da etwas ist?“ | Der Abpraller ist eine Spielregel. Die neue Hilfe zeigt Abstoßung. Für die Spielfläche eine dauerhafte Vergleichsspur erproben. |
| Schalendreher | Erst bis Helium spielen. „Wohin kommt das nächste Elektron bei Lithium?“ | Timing kann den Lernstand verdecken. Eine anwählbare ruhige Zielschale wäre ein alternativer Zugang. Keine Vorstellung von realen Kreisbahnen festigen. |
| Modellstudio | Zwei Modelle vergleichen. „Welches Bild zeigt einen Kern?“ Danach entscheiden, welche Beobachtung zwischen beiden unterscheidet. | Ein moderneres Bild erklärt nicht automatisch mehr für jede Frage. Als nächstes zwei Kandidaten mit unterschiedlichen Vorhersagen nebeneinanderstellen. |
| Sternenschmiede | Jedes Teammitglied nennt genau eine Angabe, bevor gezündet wird. „Welches Teilchen legt das Element fest?“ | Eine Person könnte alles vorsagen. Vor der gemeinsamen Lösung eine eigene Schätzung abgeben lassen. Die Rollenanzeige sollte auch im 2D-Modus eindeutig sein. |
| Element-Detektiv | Karte mit einer Lücke lösen, dann erklären, warum die Ordnungszahl passt. Ca und Ga als Gegenprobe heranziehen. | Ein Treffer kann bloßes Ablesen sein. Vergrößerte Nachbarfelder und ein zweiter Fall mit anderem Zahlbereich helfen. |
| Schatzkammer | Einen Stein wählen, zuerst selbst antworten, dann Tipp, Bild oder Beispiel nutzen. | Das Sammeln zeigt Aktivität. Für den Lernerfolg eine neue Variante ohne offenen Merksatz prüfen. In einfacher Sprache offen sichtbare Lösungen gesondert beurteilen. |
| Labor-Expedition | Zuerst im Hauptfall die Blindprobe mit X vergleichen. Anschließend den Zusatzfall spielen und ein begründetes offenes Urteil zulassen. | Bei langer Seite kann die Flamme aus dem Blick geraten. Vergleichsbilder sind nun in getrennten Feldern angeordnet. Nächster Test wäre ein umschaltbarer kompakter Vergleich beim Begründen. |

## Labor 0.7 am Tisch

Auf jedem Gerät „Teamspiel zu zweit oder zu dritt“ öffnen, dieselbe Nummer von 100 bis 999 und dieselbe Teamgröße einstellen. Unterschiedliche Buchstaben wählen und „Blindprobe im Team“ tippen. Vor dem ersten Urteil die Nummern vergleichen. Die Nummer steuert die simulierten Befunde. Es gibt keine automatische Synchronisierung oder Prüfung doppelt gewählter Rollen.

Zu zweit beobachtet eine Person die Kontrolle und Vergleichssalze, die andere X. Zu dritt sind dies drei Aufgaben. Nach jedem Fall wechseln sie. Jede Person kann eine eigene Beobachtung und die mündlichen Angaben des Teams notieren. Die Texte sind freiwillig, damit Schreibschwierigkeiten die Runde nicht blockieren. Erst beim Rückblick werden die Befunde zusammen gezeigt. Gemeinsam „Weiter“ wählen. Beim zweiten Fall auch die erneute Kontrolle und X besprechen. Nach dem dritten Fall den eigenen Bericht als TXT sichern. Der Bericht hält Urteile, gewählte Gründe, Wiederholung, Notiz und Rückmeldung getrennt fest. Er liefert keine automatische Bewertung der freien Notiz. Keine Namen eingeben. Keine Wiederaufnahme aus der TXT-Datei.

## Prüfstand

- Chromium 158, Playwright, lokal. Der Kopflose Browser war in der vorhandenen Projektabhängigkeit enthalten. Damit konnte der zuvor offene Browserlauf aus R-39 nachgeholt werden. [R-40-Test](tests/test_r40.mjs) öffnete neun Einstiege bei 390 × 844, 768 × 1024 und 1024 × 768. Im Quiz der Atomwerft wurden alle 22 gemeinsamen Hilfen in drei Stufen und beiden Sprachansichten auf Überbreite geprüft. Das sind 396 Ansichten. Der Test der gemeinsamen Hilfe in einem Spiel ersetzt keinen Einzeltest jedes Dialogs aller Spiele.
- Sichtkontrolle der neun Einstiege im Querformat, ausgewählter Hilfen und der Laborbilder. Große und kleine Bildschirme simuliert. Kein vollständiger Kontrast-, Screenreader- oder Safari-Test.
- Tests für Atomwerft, Elementrennen, Kernradar und Tastatur, Element-Detektiv, R-35, Übungshälften und Ton bestanden. Die zwei letzteren benötigten den lokalen Playwright-Pfad. Keine neue Musik. Akustische Wirkung bleibt offen.
- [Teamtest](../07_Design/Mockups/LaborExpedition/test-tisch40.mjs) mit 900 Nummern je Teamgröße in der Regellogik, je ein kompletter Zwei- und Dreierdurchlauf im Browser, getrennte Downloads und kein lokaler Speicher im getesteten Ablauf. Solo-Hauptfall und Blindprobe im Browser bestanden. Gemeinsamer Build, Übungspool und Labor abgeglichen. Die Browserläufe wurden abschnittsweise nach Änderungen ausgeführt.
- Echte Schul-iPads, Bedienung durch Jugendliche, Dauer, Lernzuwachs und Spielspaß sind offen. Kein Deploy und keine Änderung der Kontrollfragen.

## Übergabe

[Neue Entwürfe und Gegenprüfung der Ideensammlungen](../02_Ideensammlung/2026-12-27_r40-werkstatt.md). Claude sollte zuerst je einen fachlichen Gegenfall für die Hilfen 04, 10, 13, 19 und 21 suchen, die Tabellenhilfe auf einem schmalen Display prüfen und den Laborfall 427 mit zwei Rollen durchspielen. Danach die drei vorgeschlagenen Spielmechaniken nach Eigenleistung, Leselast, Wiederholungsreiz und Entwicklungsaufwand vergleichen. Befunde bitte mit exaktem Spielzug, erwartetem und tatsächlichem Ergebnis sowie Priorität im KI-Dialog dokumentieren.
