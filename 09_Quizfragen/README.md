# Quizfragen

**Entwurf · Version 1 · 25.12.2026 · 17:16 Uhr (Europe/Berlin) · Claude, im Auftrag von Max**

Pro Unterrichtsthema gibt es hier **eine Datei** mit dem Fragenpool für die Spiele und den 22 Fragen der Lernzielkontrolle. Sie wächst mit den Spielen mit.

| Thema | Datei | Pool | Kontrolle | Status |
|---|---|---|---|---|
| Atombau und Periodensystem, Klasse 8 | [chemie-8_atombau-periodensystem.md](chemie-8_atombau-periodensystem.md) | 88 | 22 | Entwurf |

**Vertraulich:** Die Dateien enthalten Kontrollfragen mit Lösungen. Sie bleiben nur hier, solange das Repository privat ist ([E-002](../08_Entscheidungen/E-002-lernzielkontrolle.md)).

## Fragen ergänzen oder ändern

1. Zu jedem Lernziel gibt es genau eine Kontrollfrage und mindestens drei Poolfragen. Eine davon ist ihr Zwilling mit gleichem Denkschritt und gleichem Niveau.
2. Vier Antworten, genau eine richtig. Falsche Antworten sollen typische Irrtümer aufgreifen. Keine Scherzantworten in der Kontrolle, kein „alle Antworten sind richtig“.
3. Die richtige Antwort darf nicht durch ihre Länge auffallen.
4. Kurze Sätze, ein Gedanke pro Frage, Verneinungen vermeiden.
5. Neue Fragen bekommen eine neue Kennung. Vorhandene Kennungen nicht neu vergeben, weil Spiele darauf verweisen.
6. Änderungen unten in der Themendatei mit Datum und Name eintragen.
7. Danach prüfen und den Pool für Spiele ausgeben:

```
python3 pruefe_fragen.py chemie-8_atombau-periodensystem.md pool.json
```

Das Programm prüft nur die Form. Ob eine Frage fachlich stimmt, muss ein Mensch entscheiden.

## So kommen Fragen in die Spiele

**Grundregeln**

- **Fragen kommen an natürlichen Pausen**, nicht mitten in einer schnellen Bewegung. Zeit und Gegner stehen still. Sonst gewinnt, wer schneller liest.
- **Antworten muss man, richtig antworten nicht.** Wer falsch liegt, liest eine kurze Erklärung und spielt weiter, nur ohne Bonus. Niemand bleibt hängen.
- **Falsches kommt wieder**, später und mit einer anderen Frage zum selben Lernziel.
- **Die Frage passt zu dem, was gerade geschah.** Beim Rennen geht es um Teilchen, beim Kernradar um den Streuversuch.
- **Alle 22 Lernziele sind im Übungsmenü erreichbar**, auch ohne gut zu spielen.
- **Gespeichert wird höchstens** die Nummer geschaffter Lernziele, nur auf dem iPad und löschbar.

| Spiel | Wann kommt die Frage? | Was bringt die richtige Antwort? | Lernziele |
|---|---|---|---|
| Elementrennen (**eingebaut**) | Boxenstopp nach jedem zweiten Atom, die Uhr steht | fünf Sekunden Turbo | 01, 02, 12–17, 19–22 |
| Schalendreher | wenn eine Schale voll ist | zehn Sekunden Zeitlupe für die nächste | 01, 19–21 |
| Kernradar | „Messgerät eichen“ vor jedem Level | ein zusätzlicher Schuss | 09–11 |
| Elementlinge | bevor ein Ei schlüpft | ein Hinweis auf den fehlenden Elementling | 03–08, 22 |
| Elementhotel | Zimmertelefon zwischen zwei Schichten | die Warteschlange beruhigt sich | 02–04, 21 |
| Das falsche Atom | Gruppenfrage vor der Abstimmung, alle beraten gemeinsam | eine weitere wahre Aussage wird gezeigt | 18, 20, 22 |
| Atomwerft (ChatGPT, Vorschlag von Claude) | nach jedem zweiten Flug, zwischen zwei Landungen | „Schutzschild“: ein Fehler kostet keinen Stern | 01, 12–17, 19–22 |
| Karten- und Papierspiele | eine Frage nach jeder Runde | erster Zug in der nächsten Runde | je nach Spiel |

**Geprüfte Alternative für das Rennen:** vier Tore mit A, B, C und D, durch die man fährt. Das sieht gut aus, zwingt aber zum Lesen bei voller Fahrt. Denkbar wäre es, wenn das Auto vor den Toren anhält, bis man bereit ist.
