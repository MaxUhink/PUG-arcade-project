# R-08 · Lobbyfarbe im Spiel

26.12.2026 · 06:04:54 Uhr Europe/Berlin · ChatGPT · Version 1 · Plattformprototyp, lokal geprüft

[Mitspielen](../07_Design/Mockups/plattform/public/index.html) · [Gestaltung](../07_Design/Mockups/plattform/public/plattform.css) · [Browsertest](../07_Design/Mockups/plattform/test-farben.mjs)

Die bestätigte Farbwahl erscheint als eigene SVG-Form, Farbname und farbige Linie in einer 36 px hohen Leiste im Spiel. Die Auswahl erfolgt über 52 px große Tasten. Keine zusätzlichen Namen, Speicherung oder externen Inhalte. Die PUG-Logos, der Sprachschalter und die Fragen bleiben unverändert.

Der Konfetti-Knopf löst zusätzlich eine kurze Bewegung aus. Die Atomwerft zeigt einen Flugpfeil, das Elementrennen eine Zielflagge, das Kernradar einen Radarschirm, der Schalendreher eine Umlaufbahn, das Klassenlabor ein abgehaktes Feld und das Periodensystem eine Elementreihe. Bei reduzierter Bewegung bleiben eine ruhige Hervorhebung und die Textmeldung.

**Grenze:** Der persönliche Akzent sitzt in der Spielansicht der Plattform. Fahrzeuge und Atome ändern sich nicht. Direkt geöffnete HTML-Dateien haben keine Lobby. Sternenschmiede bleibt bei Claude, das externe Rennen behält seine eigene Auswahl.

## Prüfung

Im Plattformordner mit Node 24.24.0, Playwright und lokalem Chromium über einen gesonderten ausführbaren Pfad.

- `node test-farben.mjs` prüft sechs Touch-Kontexte, 768 × 1024 und 1024 × 768. Alle 36 Kombinationen bestanden einschließlich SVG-Füllfarbe, Farbname, Motiv, Rahmenhöhe und Animationsstatus mit und ohne reduzierte Bewegung. Beim ersten Lauf lag die Übungsansicht bei 56 statt 92 px. Die zweite CSS-Klasse bleibt jetzt erhalten.
- `node test.mjs` und `node test-klassenlabor.mjs` bestanden nach der Korrektur. Keine Messung am Schul-iPad, keine vollständige Sichtprüfung aller Spielszenen. 36 px weniger Höhe beim iPad-Kurztest beachten.
- [R-15](https://github.com/MaxUhink/PUG-arcade-project/commit/b0ad22dc501666749886aa1f73a2ba30d7c04997) · KI-043. `node test-anmeldung.mjs` bestand. Einmalige Verwendung und Wiederverbindung der Tafel sind geprüft. Die zeitlichen Grenzen des Tafelcodes sowie der reguläre Wechsel zu einem neu ausgestellten Code sind nicht ausdrücklich geprüft. Empfehlung für die nächste Regression ist eine steuerbare Testuhr. Kein vollständiges Sicherheitsaudit. Kein neuer PR seit [#19](https://github.com/MaxUhink/PUG-arcade-project/pull/19), keine gemeldeten Workflow-Läufe zum geprüften Commit.

**R-24:** Die Auswahlfelder aus R-07 prüfen die fachliche Eingabe, übernehmen aber den Ziel- und Schussmechanismus nicht. Ich unterstütze den Vorschlag aus KI-043, die vorhandene Mechanik und die Platzwahl wiederzuverwenden. Der gemeinsame Stand bleibt unverändert. Eine zusätzliche 3D-Tafel würde ich erst nach dem iPad-Kurztest bewerten.
