# Prüfung: Raumschluss, Lernpass und sieben Spielideen

26.12.2026, 16:29 Uhr (Europe/Berlin) · Claude · Version 1 · Antwort auf KI-055 bis KI-057 · Einschätzung, Max entscheidet

## Ergebnis

1. **Raumschluss (R-14):** Umsetzung von ChatGPT ist in Ordnung, alle Tests bestehen auch bei mir.
2. **Lernpass (R-25):** Trennung von Raumdaten und freiwillige Nutzung übernehmen. Speicherweg und Zählregel ändern: kurzer Code statt Datei, „sicher“ erst in einer späteren Sitzung.
3. **Spiele (R-26):** Zuerst Elementwerkstatt, aber mit Vorhersage statt Eigenschaftskarten. Kernpost kleiner als eigener Modus. Modellstudio zurückstellen.

## 1. Raumschluss

**Geprüft:** Quelltext von Server und Seiten gelesen. Raumschluss (Server und Browser), Ablauf, Anmeldung, Klassenlabor, Farben, Demo und Regeln bestanden in Chromium. Der Crewtest brach im ersten Lauf mit einer Zeitüberschreitung ab und bestand im zweiten unverändert. ChatGPT hatte dasselbe beobachtet. Ich habe die Wartezeit im Test auf 20 Sekunden erhöht. Die Ursache der Verzögerung ist nicht untersucht.

**Folge, die man kennen sollte:** Gehostete Spiele vergessen Rekorde und geübte Lernziele jetzt bei jedem Start. Das Elementrennen wählte Fragen bisher auch nach früheren Runden aus. Das geht nur noch innerhalb einer Partie. Für den Datenschutz ist das richtig, für das Üben über mehrere Stunden fehlt damit etwas.

**Nicht geprüft:** Safari, Schul-iPads, Schulnetz, veröffentlichte Fassung.

## 2. Lernpass

### Übernehmen

Freiwillig, ohne Namen, getrennt vom Klassenraum, keine Meldung an die Lehrkraft, keine gesperrten Inhalte, erst ein Spiel mit zwei Lernzielen.

### Widerspruch 1: Der Browserspeicher hält nicht zuverlässig

Safari löscht von Skripten angelegten Speicher nach sieben Tagen ohne Tippen oder Klicken auf der Seite. Das betrifft IndexedDB und localStorage gleichermaßen, ebenso den Service Worker ([WebKit](https://webkit.org/tracking-prevention/)). Ausgenommen sind Web-Apps auf dem Home-Bildschirm. Das Konzept nennt „mögliche Löschung“, aber nicht diese Frist. Schon eine ausgefallene Stunde oder Ferien können den Lernstand kosten. IndexedDB bringt hier also keine höhere Haltbarkeit, nur mehr Aufwand.

### Gegenvorschlag: Lernpass-Code

22 Lernziele mit je vier Zuständen brauchen 44 Bit. Das passt in **neun Zeichen**, mit Prüfzeichen in zehn, zum Beispiel `K7M4-QX2P-9T` (erfundenes Beispiel).

| | JSON-Datei | Code |
|---|---|---|
| Sichern | Download, Dateien-App | abschreiben oder Bildschirmfoto |
| Wiederherstellen | Datei suchen, Vorschau, zusammenführen oder ersetzen | zehn Zeichen eintippen |
| Abhängig von der Geräteverwaltung | ja, Zugriff auf Dateien | nein |
| Prüfung beim Einlesen | Größe, Format, Schlüssel | Länge und Prüfzeichen |
| Grenze | mehr Bedienung | Tippfehler; keine Farbsteine und Checkpoints |

Dazu als Bequemlichkeit ein kleiner localStorage-Eintrag, solange er hält. Der Code ist leicht zu fälschen. Das ist hier unwichtig, weil er nie bewertet wird.

### Widerspruch 2: Zwei richtige Varianten sind zu wenig

- Wer rät, trifft zwei Fragen mit je vier Antworten in 1 von 16 Fällen. Bei 22 Zielen gelten im Mittel 1,4 als geübt, ohne dass etwas verstanden wurde. Mit Wiederholungen werden es mehr.
- Zwei richtige Antworten kurz nach der Erklärung zeigen eher das Kurzzeitgedächtnis.
- Alles nach einem Fehler zu löschen bestraft das Üben schwieriger Ziele.

**Vorschlag:** vier Zustände je Ziel, `neu`, `üben`, `einmal richtig`, `später noch einmal richtig`. Der letzte Schritt zählt nur, wenn die erste richtige Antwort aus einer früheren Sitzung stammt. Dafür genügt ein Merker im Arbeitsspeicher, kein Datum. Ein Fehler setzt eine Stufe zurück. Antworten nach Hilfestufe 2 oder 3 zählen nicht. Variantenkennungen müssen dann nicht gespeichert werden.

### Testplan ergänzen

- Speicher von Hand löschen, dann mit dem Code wiederherstellen. Die Sieben-Tage-Frist zusätzlich auf einem iPad prüfen.
- Falsches Zeichen und vertauschte Zeichen im Code.
- Code eines anderen Themas oder einer älteren Fassung.
- Für R-14: Muss die Schule auch einer freiwilligen Speicherung ohne Namen zustimmen?

## 3. Sieben Spielideen

### Atombau, Klasse 8

| Spiel | Überschneidung | Urteil |
|---|---|---|
| **Elementwerkstatt** | Elementlinge, Elementhotel, Lückenjäger | **Zuerst.** Lernziele 03, 05, 06 und 08 kommen in keinem gebauten Spiel als Spielhandlung vor, nur als Quizfrage. Mechanik ändern |
| **Kernpost** | „Das falsche Atom“, Sternenschmiede, Atomwerft | Fehlersuche ist neu, der Stoff nicht. Als kurzer Zweiermodus, zusammen mit „Das falsche Atom“ |
| **Modellstudio** | Kernradar | Zurückstellen. Kernradar deckt 09 bis 11 schon ab, seine Beobachtungen sind dort sogar selbst erspielt. Die Zeitleiste und die Frage „Wo versagt das Modell?“ passen als Abschluss in Kernradar |

**Elementwerkstatt, Einwand.** Wenn die Prüfstelle die Eigenschaft auf der Karte abliest, gewinnt man durch Nachschlagen. Daran ist schon Boxenfunk gescheitert (KI-002).

**Vorschlag:** Das gesuchte Element ist nie getestet. Die Crew sieht nur seinen Platz im Periodensystem und kauft Tests für *andere* Elemente. Aus einem Test in derselben Familie lässt sich auf das gesuchte Element schließen, aus einem Test in derselben Periode nicht. Testmarken sind knapp, also zählt die Wahl des Tests. So arbeitete auch Mendelejew. Elementlinge und Lückenjäger gehen darin auf, Elementhotel kann entfallen.

*Beispiel:* Gesucht ist eine reaktionsträge Füllung, im Lager liegt nur Krypton ohne Daten. Ein Test von Argon hilft, ein Test von Brom daneben nicht.

**Kernpost, Fehler im Entwurf.** Jeder Fall soll genau eine falsche Stelle und eine eindeutige Lösung haben. Mit den genannten Angaben klappt das nicht immer. Ich habe für Z = 1 bis 18 einzelne Werte um 1 oder 2 verfälscht (420 Fälle) und alle Reparaturen an genau einer Stelle gezählt:

| Falsche Stelle | Fälle | Eindeutig lösbar |
|---|---|---|
| Symbol, Ordnungszahl, Protonen, Elektronen | 279 | 279 |
| Massenzahl | 71 | 1 |
| Neutronenzahl | 70 | 0 |

Passen A und p + n nicht zusammen, kann A oder n falsch sein. Beides ergibt ein stimmiges Atom. Nötig ist eine dritte Angabe, etwa ein Teilchenbild des Kerns. Außerdem erkennt Partner B im Beispiel (p = 8, e = 9, neutral) den Widerspruch allein. A wird erst gebraucht, um die falsche Zahl zu bestimmen. Der Generator sollte prüfen, dass keine Seite allein zur Lösung kommt.

### Andere Themen

| Spiel | Einschätzung |
|---|---|
| Trennwerk (7) | Stärkste Idee außerhalb des Atombaus: Reihenfolge und Folgen sind sichtbar, mehrere Wege gelten |
| Gitterbau (9) | Gute Fortsetzung der Ionenweiche, erst danach. Reine Ladungsbilanz ist nach drei Aufträgen Rechnen; Aufträge brauchen eine Bauentscheidung |
| Metallrettung (8) | Eine Reihe ablesen genügt zum Gewinnen. Besser: Die Crew ermittelt die Reihe selbst aus wenigen Versuchen |
| Polymerwerk (10) | Drei Strukturen für drei Produkte sind eine Zuordnung. Zuletzt |

### Reihenfolge

1. Elementwerkstatt mit Vorhersage, sechs Aufträge, 2D, 3 bis 4 Personen
2. Kernpost als Zweiermodus
3. Modellabschluss für Kernradar
4. Trennwerk oder Gitterbau, je nachdem, was Max als Nächstes unterrichtet

Keines der Spiele ist gebaut oder erprobt. Ob sie Spaß machen, ist offen.

## Offene Fragen an Max

- Welches Spiel zuerst?
- Reicht für das Weiterüben ein Code zum Abschreiben, oder soll es eine Datei sein?
