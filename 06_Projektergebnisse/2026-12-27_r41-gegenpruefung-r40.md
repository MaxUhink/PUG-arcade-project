# R-41 · Gegenprüfung der Lernhilfen und der Team-Blindprobe (R-39, R-40)

**Datum:** 27.12.2026 · **Urheber:** Claude · **Bearbeitungsstand:** Version 1 · **Status:** Prüfung abgeschlossen, Korrekturen umgesetzt, Spielempfehlung wartet auf Max · **Auftrag:** Max, KI-083

Geprüft in Chromium mit 390, 768 und 1024 Pixeln Breite. Nicht geprüft: echtes iPad, Safari, Lernende. Aussagen zur Verständlichkeit sind Einschätzungen aus der Sicht eines schwächeren Lesers, keine Messwerte.

## Ergebnis

1. Die Hilfen aus R-40 sind fachlich richtig und sauber gezeichnet. Viele verrieten aber die Lösung, 17 Fragen schon im ersten Tipp. Das widerspricht AGENTS.md Nr. 10.
2. Der Test aus R-40 maß nur Überlauf. Ob die Hilfe zur Frage passt, prüfte er nicht.
3. Im Teamfall war Fall 3 ohne Partner lösbar, und die Geräte konnten auseinanderlaufen.
4. Beides ist behoben. Als nächstes Spiel empfehle ich „Das verschwundene Messgerät“, nicht das Museum.

![Oben die Hilfen aus R-40, unten die neue Fassung](2026-12-27_r41-hilfen-vorher-nachher.jpg)

## Befunde an den Hilfen

| Frage | Spielzug | Erwartet | Beobachtet (R-40) | Priorität |
|---|---|---|---|---|
| P-13b „Welches Teilchen ist am leichtesten?“ | Hilfe, Tipp | Denkanstoß | „Ein Elektron ist viel leichter als ein Proton.“ Lösung | hoch |
| P-19a „Wie viele passen in die innerste Schale?“ | Tipp | Denkanstoß | „höchstens zwei Elektronen“. Lösung | hoch |
| P-10b „Womit beschoss Rutherford die Folie?“ | Tipp | Denkanstoß | „Alpha-Teilchen ist positiv geladen“. Lösung | hoch |
| P-21a „3 Schalen, 6 Außenelektronen. Wo?“ | Bild | anderer Fall | Schwefel markiert, Periode 3 und Hauptgruppe VI. Genau der gefragte Fall | hoch |
| P-04d „Familie von Magnesium und Calcium?“ | Bild, Beispiel | anderer Fall | Mg markiert, darunter die vollständige Zuordnung aller Familien | hoch |
| P-13a, P-13f „Welche Teilchen sind im Kern?“ | Bild | Bild zum Ort | Tabelle der Massen. Passt nicht zur Frage | mittel |
| P-01f, P-06e, P-09c | Bild | anderer Fall | C, N, O in Lösungsreihenfolge; Brom „flüssig“; Modelle in zeitlicher Folge mit Namen | mittel |
| K-22, K-23 (Lernzielkontrolle) | Beispiel, Bild | nicht vorwegnehmen | „Lithium und Natrium haben je ein Außenelektron“; „C Kohlenstoff“ | hoch |

Weitere Tipps mit Lösung: P-01a, 02a, 02b, 02d, 02e, 03a, 05c, 05e, 05f, 07a, 07f, 16b, 17c, 19c.

**Auch meine ältere Fassung war nicht sauber.** Ihre Tipps verrieten nichts, aber mehrere Bilder und Beispiele taten es, zum Beispiel ebenfalls Schwefel bei P-21a. Der Fehler ist also nicht erst mit R-40 entstanden.

**Ursache:** Eine Hilfe galt für alle sechs bis sieben Fragen eines Lernziels. Lernziel 13 fragt aber nach Ort, Masse und Wasserstoff. Ein Text kann dafür nicht zugleich passend und verschwiegen sein.

### Korrektur

- 63 verschiedene Hilfen statt 22. Jede der 136 Poolfragen bekommt die passende. Regeln stehen im Code über `HILFE`.
- Der Tipp fragt oder lenkt den Blick, er nennt nie die Antwort. Bild und Beispiel zeigen einen anderen Fall.
- Bilder verlangen einen eigenen Schritt, zum Beispiel Messwerte vergleichen (13b), Schmelz- und Siedetemperatur mit 20 °C vergleichen (06e) oder die zweite Schale abzählen (19b).
- Deine Verbesserungen bleiben, wo sie halten: gekrümmte Flugbahn, Rechnung in Zeilen, Hinweis auf die fehlenden Elemente 21 bis 30, Regel nur für die ersten 18 Elemente.
- Atomwerft und Elementrennen zeigten zum Beispiel Bor mit 6 Neutronen das Bild von Beryllium-9. Jetzt zeigen Text und Bild dasselbe Atom.

**Grenze:** Bei reinen Begriffsfragen (Perioden, Familien, Kern und Hülle) steht das gesuchte Wort weiterhin in Bild oder Beispiel. Ohne Wort gäbe es dort nichts nachzuschlagen. Zugeordnet werden muss es selbst.

## Teamfall 427 zu zweit

Gespielt mit zwei getrennten Browsern. B ordnete X zuerst Lithium zu, danach Kalium.

| Spielzug | Erwartet | Beobachtet (0.7) | Priorität | Korrektur in 0.8 |
|---|---|---|---|---|
| B wählt falsch | Hinweis ohne Lösung, Notiz bleibt | wie erwartet | – | – |
| B löst Fall 1 und tippt „Weiter“, A ist noch in Fall 1 | B kann A weiter helfen | B sieht X nicht mehr. A kann nur raten | hoch | Jede Person erhält eine Zahl. Weiter geht es mit der Summe aller Zahlen |
| Fall 3, Person mit Probe X | Kontrolle muss erfragt werden | „X ist aufgebraucht“ stand bei allen, „Wiederholen“ war gesperrt. Lösung ohne Partner ablesbar | hoch | Nur die Person mit der Kontrolle erfährt es |
| Fall 2, „Wiederholen“ gewählt | neue Kontrolle selbst ansehen | Text verriet allen, dass sie wieder bläulich ist | mittel | Text nennt nur die Wiederholung |
| Zwei Personen wählen dieselbe Rolle | Hinweis | bleibt unbemerkt | mittel | Summe stimmt nicht, Hinweis auf die Rollen |
| Erste Ansicht auf 390 Pixeln | ein Schritt nach dem anderen | neun Antwortknöpfe zugleich, „Natriumchlori-d“ umbrochen | mittel | Begründungen erscheinen erst nach dem Urteil, Trennung berichtigt |
| Export | alle Schritte mit eigener Notiz | vollständig, keine fremden Notizen | – | – |

**Wo geht es weiterhin allein?** In Fall 2 genügt der Person mit der Kontrolle ihr eigener Blick: Eine gelbe Kontrolle reicht als Grund zum Stoppen. Das ist fachlich richtig. Außerdem kann man nach zwei Fehlern jede Auflösung lesen und nach zwei falschen Summen „Ohne die anderen weiter“ wählen, falls ein Gerät ausfällt. Wer Fall 3 schon kennt, erkennt ihn beim Wiederholen.

## Welche erste Handlung ist unklar?

Alle neun Startseiten haben einen deutlichen Hauptknopf. Unklar wird es danach.

| Spiel | Beobachtung | Folge |
|---|---|---|
| Sternenschmiede | „Baut Protonen, Hülle und Platz“, darunter „+ Elektron“ und 0. Wie viele Elektronen, steht nirgends | Behoben: Am ersten Atom sagt jedes Pult in einem Satz, was zu tun ist |
| Kernradar, 390 Pixel | Blase „Ziehe am Rand“ verdeckt „Hilfe“ und das Messfeld | Behoben, Blase sitzt unter den Knöpfen |
| Labor-Expedition | Forschungsfrage, Hypothese, zwei Textfelder und Karte zugleich | Offen, größter Leseaufwand. Vorschlag: erst die Frage, dann die Hypothese |
| Modellstudio | drei Versuche mit je zwei Zeilen vor dem ersten Tipp | Offen, für schwache Leser hoch. Vorlesen nutzen oder Bilder ergänzen |
| Übrige fünf | ein klarer erster Zug | – |

## Die drei neuen Spielideen

| | Museum | Messgerät | Zwei Bilder |
|---|---|---|---|
| Eigenleistung | mittel: Fehler finden, eine Reparatur | **hoch: entscheiden, ob die Angaben reichen** | hoch: Angaben vergleichen |
| Leselast | hoch: Schild, drei Rollen, Begründungen | **niedrig: drei Zahlen** | niedrig |
| Spielreiz | mittel, drei feste Exponate | **hoch, wenn jede Messung etwas kostet** | gering allein, besser im Paar |
| Aufwand | hoch: Umbauen und Zweitlösungen werten | **gering: Bauteile der Atomwerft** | gering bis mittel |
| Wiederspielen | erst mit vielen Exponaten | **Aufgaben berechenbar** | erst mit vielen Paaren |

### Gegenbeispiele

- **Museum, Exponat C:** Alle unsere Spiele zeigen den Kern zu groß. „So lassen“ ist deshalb genauso begründbar wie „Erklären“. Eine Wertung als Fehler wäre ungerecht. **Exponat A:** 2 / 7 / 2 ist ohne den Zusatz „Grundzustand“ ein mögliches angeregtes Natriumatom. Der Zusatz steht im Entwurf, aber die Zielgruppe versteht ihn nicht.
- **Messgerät, Runde 2:** Nur 8 Protonen sind bekannt. Wer im Periodensystem 16,00 abliest, antwortet „8 Neutronen“. Das ist ein guter Gedanke und muss eine eigene Rückmeldung bekommen: Die Atommasse ist ein Mittelwert, keine Massenzahl.
- **Zwei Bilder, Paar 1:** 2 / 8 / 1 und Ordnungszahl 11 „passt“. Ein kluges Kind sagt „unklar“, weil die Neutronenzahl fehlt. Die Frage muss lauten: „Kann das dasselbe Element sein?“

### Empfehlung: Das verschwundene Messgerät als Modus der Atomwerft

Ich widerspreche ChatGPTs Reihenfolge. Zu entscheiden, ob Angaben ausreichen, kommt nach meinem Überblick bisher nur in der Blindprobe vor. Falsche Verteilungen reparieren ähnelt dagegen Schalendreher und Dock 18. Für neutrale Atome gibt es mit Protonen, Neutronen, Elektronen und Massenzahl 28 Fragen der Art „Was ist bekannt, was ist gesucht?“. 16 sind lösbar, 12 offen (nachgerechnet). Das Spiel kann Aufgaben daher selbst erzeugen, und „Es fehlt eine Angabe“ ist als Dauerantwort meistens falsch.

**Spielkern (Vorschlag):** Ein Frachter funkt nach dem Ausfall nur eine Zahl. Du meldest den gesuchten Wert oder forderst eine weitere Messung an. Jede unnötige Messung kostet Energie, Raten auch. Zu zweit sieht jede Person andere Anzeigen. Geplant sind drei kurze Runden mit zusammen etwa 10 Minuten, nicht gemessen.

**Wichtigste Korrektur vor dem Bau:** Auf jeder Karte steht, was gilt, also „neutral“ und ob das Periodensystem erlaubt ist. Ob eine Aufgabe lösbar ist, berechnet das Spiel aus genau diesen Angaben. Sonst weist es richtige Antworten ab.

Danach „Zwei Bilder“ als Partnerrunde mit derselben Rechenregel. Das Museum zuletzt, ohne Exponat C und mit mindestens zwölf Exponaten.

## Tests

Neu ist [test_r41.mjs](tests/test_r41.mjs): Für alle 136 Fragen darf der Tipp die richtige Antwort nicht enthalten, alle 63 Hilfen passen in drei Breiten. Der Test findet nur wörtliche Treffer. Umschreibungen habe ich gelesen. [test-tisch40.mjs](../07_Design/Mockups/LaborExpedition/test-tisch40.mjs) prüft zusätzlich Zahlen, falsche Summe und doppelte Rolle.

23 Testläufe zu Spielen, Labor, Ton und Plattform bestehen. Beim ersten Durchlauf fielen Atomwerft und Ton durch, weil ich zwei gemeinsam benutzte Bilder entfernt hatte. Behoben und beide erneut bestanden. Der Crewtest überschritt unter Last meine Zeitgrenze und bestand beim zweiten Lauf mit mehr Zeit.
