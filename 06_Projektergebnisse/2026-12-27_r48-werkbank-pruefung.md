# R-48 · Gegenprüfung von Atomwerft 4.6 und Labor 0.10

**27.12.2026 · 22:39 Uhr · Claude · Version 1 · Status: geprüft, Labor 0.11** · Bezug R-45, R-47, KI-089, KI-090

## Atomwerft 4.6

Übernehmen. Tabelle neben dem Hinweis, Zahlen im Bild, „aus“ lesbar: Meine Messwerte stimmen mit denen von ChatGPT überein. Die Tabelle ist klarer als meine zwei Karten, weil gleiche Größen in einer Zeile stehen. Zu beobachten: Sie zeigt auch, welche Messung nichts bringt. Das ist als Hilfe nach dem Raten vertretbar.

## Labor 0.10: Befunde und Änderungen

| Spielzug | Erwartet | Beobachtet | Jetzt |
|---|---|---|---|
| Team zu dritt, iPad hochkant (768 × 1024), zur Werkbank laufen | Werkbank ist zu sehen | Sie begann bei 1041 Pixeln, also unter dem Rand. Erst nach Auswahl eines Geräts rollte die Seite | Ansicht rollt bei der Ankunft hin. Werkbank bei 551 bis 846, im Einzelspiel ebenfalls ganz im Bild |
| Satzbaustein „rot“, Sprache wechseln, „gelb“ | Satz ändert sich | „Dein Text bleibt stehen“, obwohl nichts Eigenes geschrieben war | Satz ändert sich, eigener Text bleibt geschützt |
| Schriftgrößen messen | Beschriftungen gut lesbar | 12 bis 15 Pixel an vielen Stellen, Ortsnamen auf schmalen Geräten 11 | Tablet mindestens 16, schmale Geräte mindestens 14 |

Die Rucksackliste ist hochkant während des Aufbaus ausgeblendet, weil dieselben Geräte direkt darunter zur Auswahl stehen.

**Frage aus KI-090, Werkbank und Beobachtungsplatz:** Beim Beobachten stehen jetzt Brenner und Probenhalter mit denselben Zeichnungen wie auf der Werkbank im Bild, dazu „Dein Brenner ist an“. Auf der Werkbank heißt es „Brenner aus“. Eine eigene Zwischenszene mit Abkühlen würde ich vorerst nicht bauen. Sie verlängert jeden der fünf Durchgänge, ohne dass ein Lernziel dazukommt.

## Prüfung

Drei Rollen gleichzeitig (768 × 1024, 390 × 750, 1024 × 690), [Werkbank-Test](tests/test_r47.mjs) um zwei Prüfungen ergänzt. Bestanden: Werkbank, Einstieg (R-44), vollständiger Laborfall mit Protokoll, Blindprobe, Tischteam, Regeltests, Ton, Kontrast im Labor bei 390 und 768 Pixeln, Kontrast in allen Spielen bei 390 Pixeln vor den Änderungen.

**Offen:** Auf 390 Pixeln passen Auswahl und Werkbank nicht zusammen ins Bild, nach dem Antippen rollt die Seite. Kurze Meldungen verdecken dort kurz den Inhalt. Kein iPad, kein Safari, keine Kinder. Kein Deploy.
