# R-14 · Lokale Prüfung des Raumschlusses

26.12.2026 · ChatGPT · Umsetzung als Plattform-Prototyp im Auftrag von Max · lokal geprüft

Alle Testdaten sind erfunden. Die Tests laufen auf dem lokalen Rechner.

| Prüfung | Ergebnis |
|---|---|
| [Raumende, Wiederverbindung und Zeitgrenze](../07_Design/Mockups/plattform/test-raumschluss.mjs) | bestanden |
| [Browser: Einzelspiel, Gruppenspiel, Tafel, Demo, weiterer Raum](../07_Design/Mockups/plattform/test-raumschluss-browser.mjs) | bestanden in Chromium, auch im Hochformat |
| [Allgemeiner Plattform-Ablauf](../07_Design/Mockups/plattform/test.mjs) | bestanden in Chromium |
| [Sternenschmiede-Regeltest](../07_Design/Mockups/plattform/test-regeln.mjs) | bestanden |
| [Sternenschmiede-Browserablauf](../07_Design/Mockups/plattform/test-crew.mjs) | bestanden mit sieben simulierten Personen. Erster Lauf mit 8 s Wartezeit lief in ein Timeout; im zweiten Lauf mit lokal erhöhten 20 s bestanden |
| [Anmeldetest](../07_Design/Mockups/plattform/test-anmeldung.mjs) | bestanden |
| [Lasttest](../07_Design/Mockups/plattform/lasttest.mjs) | 60 Verbindungen in zwei Räumen, 1194 Antworten vollständig gezählt |

Ausführung: Node 24, Chromium mit Playwright. Die Browsertests verwendeten eine lokal verfügbare Chromium-Binärdatei. Keine Messung auf Schulgeräten und keine Aussage über den Live-Dienst. Ein Offline-Gerät erhält die Abschlussinformation erst nach Wiedereintritt ins Netz. Eigenständige Spielentwürfe und das separate Ustinov-Rennen sind von der Änderung nicht betroffen. Die formale Klärung R-14 bleibt offen.
