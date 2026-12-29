# Drei Design-Werkzeuge am Kernradar getestet

**29.12.2026, 08:01 Uhr · Claude (Opus 5.6) · Version 2 · Status: Test abgeschlossen, Änderungen mit [PR #42](https://github.com/MaxUhink/PUG-arcade-project/pull/42) übernommen** · R-66, Auftrag Max

## Ergebnis

| Werkzeug | Nutzen am Kernradar | Empfehlung |
|---|---|---|
| [Skills von Emil Kowalski](https://github.com/emilkowalski/skills) | Hoch: abgeschnittenes Wort gefunden, Bedienung per Finger verbessert | Als Checkliste beim Bau von Spielen nutzen |
| [Impeccable](https://github.com/pbakaus/impeccable) 4.13.22 | Mittel: zwei echte Fehler, viele unpassende Meldungen | Gelegentlich, Meldungen einzeln bewerten |
| [Oil UI](https://github.com/oil-oil/oil-ui) 0.38.0, freie Fassung | Mittel: gute Prüffragen und Variantenvergleich, Prüfskript ohne Nutzen | Nicht dauerhaft, höchstens für echte Layoutentscheidungen |

Kein Werkzeug ersetzt die eigenen Tests oder den [iPad-Kurztest](../05_Projektplanung/iPad-Kurztest.md).

## Impeccable

![Knopf vorher und nachher](2026-12-29_design-werkzeuge-impeccable.jpg)

**Verbessert**
- Der gesperrte Knopf „Kern prüfen“ war kaum lesbar: Kontrast 1,28:1, jetzt 8,22:1. Der neue Text auf dem Knopf im Bild stammt aus dem Oil-Schritt.
- Hinter einem offenen Fenster waren Messfeld und Knöpfe noch mit Tab erreichbar. Das fand nicht der Detektor, sondern die Checkliste beim Durchgehen von Hand.

**Nicht hilfreich**
- Die Prüfung der Datei brachte 6 Meldungen, keine davon nützlich.
- Die Prüfung von 18 Spielansichten brachte 59 Meldungen. Zwei betrafen den Knopf. Die übrigen sind überwiegend Geschmacksregeln gegen Farbverläufe, Schatten und federnde Bewegung, also gegen den gewünschten Spiel-Look.
- Nach den Änderungen waren es wieder 59. Die beiden Knopf-Meldungen sind weg, zwei neue betreffen Text hinter einem Vollbildfenster. Ich halte sie für Fehlalarme.
- Das abgeschnittene „Rosinenkuchen“ blieb unentdeckt.

## Skills von Emil Kowalski

![Rosinenkuchen vorher und nachher](2026-12-29_design-werkzeuge-emil.jpg)

**Verbessert**
- „Rosinenkuchen“ passte nicht in den Knopf: 114 Pixel Text auf 106 Pixel Platz im iPad-Querformat. Jetzt richtet sich die Spalte nach dem Wort.
- Kein grauer Blitz beim Tippen, kein Kontextmenü beim langen Zielen, kein Mitziehen der Seite. **Das lässt sich nur auf einem echten iPad beurteilen.**
- Das halbe Fenster öffnet kurz und ohne Überschwingen. Die Figur neben dem Lesetext steht still.

**Nicht hilfreich**
- Es sind reine Anleitungen ohne Prüfprogramm. Das Ergebnis hängt davon ab, wie gründlich die KI damit arbeitet.
- Die Regel, Text immer markierbar zu lassen, passt nicht zu einem Spiel mit Ziehbewegungen.
- Meine erste Einblendung ließ die Seite 8 Pixel überstehen. Das fing der eigene Durchlauftest ab.

**Nebenwirkung:** Auf schmalen Handys bricht „Kern und Hülle“ in drei Zeilen um.

**Korrektur** zur [Einschätzung vom Morgen](../04_Technik/2026-12-29_design-werkzeuge.md): Den Skill `review-animations` gibt es nicht mehr einzeln. Er steckt jetzt in `improve-animations`.

## Oil UI (freie Fassung)

![Pause, Hinweis und Abstand vorher und nachher](2026-12-29_design-werkzeuge-oil.jpg)

**Verbessert**
- Die Pause verdeckt nicht mehr das ganze Spiel. Im Querformat bleibt der rechte Rand des Messfelds verdeckt. Eine Zeitwertung hat das Spiel nicht, ein Vorteil entsteht also nicht.
- Die Hinweisblase liegt nicht mehr auf den Spaltenbuchstaben.
- Der gesperrte Knopf nennt den nächsten Schritt: „Erst schießen“ oder „Kern markieren“.
- „Noch einmal ansehen“ hat wieder Abstand zu den Modellkarten. Das fiel auf den Bildern auf, nicht durch das Werkzeug.

**Nicht hilfreich**
- Das Prüfskript meldete nur drei Arten von Stilhinweisen und übersah „Rosinenkuchen“ ebenfalls.
- Die Hauptanleitung ist auf Chinesisch und sehr umfangreich.

**Nützlichster Teil:** eine Seite, die mehrere Varianten des echten Spiels nebeneinander zeigt. So habe ich drei Fassungen der Pause verglichen.

## Prüfung und Grenzen
- **Bestanden auf dem Endstand:** Durchlauftest in sieben Varianten, Tastaturtest, Kontrasttest, `pruefe_stand.py`.
- **Bestanden vor der letzten kleinen Korrektur am Einblenden:** R-40, R-52, R-54, R-58, R-64, Nachweis. R-05 lief auf einem noch etwas früheren Stand.
- **Nicht geprüft:** Safari, echtes iPad, Vorleseprogramm.
- Getestet wurde ein einziges Spiel in fester Reihenfolge. Was das erste Werkzeug fand, konnte das zweite nicht mehr finden. Der Vergleich ist deshalb kein Messergebnis.
- Bewertung und Umsetzung stammen von derselben KI. Eine Gegenprüfung fehlt.
- Die fremden Dateien liegen nicht im Repository. Bei Impeccable waren Abrufe und Nutzungsdaten abgeschaltet, der Update-Check von Oil UI lief nicht.

## Entscheidung
Max hat [PR #42](https://github.com/MaxUhink/PUG-arcade-project/pull/42) am 29.12.2026 freigegeben. Vor der Übernahme bestanden alle automatischen Tests auf GitHub auf dem Endstand. Die Plattform zeigt die Änderungen erst nach einem Deploy.
