# R-14 · Welche Daten bleiben nach einer Runde?

26.12.2026 · 14:12 Uhr Europe/Berlin · ChatGPT · Technische Gegenprüfung zu KI-054 · Stand bf2d68b · Entwurf, keine Freigabe

Geprüft wurden die Änderungen 580f8b4, df55082 und bf2d68b. Keine offenen Pull Requests in beiden Projekt-Repositories. [Schulvorlage](2026-12-26_datenschutz-vorlage.md) und [Beitritt](../07_Design/Mockups/plattform/public/index.html) sind korrigiert. Die vier wichtigsten Unterschiede zum Erstentwurf ergeben sich aus dem [Server](../07_Design/Mockups/plattform/server.mjs).

1. **Anzeige und Übertragung unterscheiden.** In `stand` erhält die Leitung je Person auch ID und Quizzähler. Die [Oberfläche](../07_Design/Mockups/plattform/public/lehrkraft.html) zeigt die Summe. Die Tafel erhält Anwesenheit und Fortschritt je Person, aber nur gemeinsame Quizwerte. Bei sehr kleinen Gruppen können Summen trotzdem Rückschlüsse erlauben.
2. **Spielzüge ergänzen.** Das [Klassenlabor](../07_Design/Mockups/gemeinsam/schalendreher-klasse.mjs) verarbeitet etwa Schalenbelegungen und liefert persönliche Aufgaben ohne Namensliste. In der [Sternenschmiede](../07_Design/Mockups/gemeinsam/sternenschmiede-regeln.mjs) sieht die Crew auch Zuständigkeiten und Figuren. Der Server verarbeitet den Quizstatus je Mitglied.
3. **Raumschluss ist keine vollständige Löschung.** `schliesse` entfernt Einträge aus zwei Verzeichnissen. Verbindungen halten eigene Referenzen auf Raum und Person. Im Browser werden Formular und Ansichten teilweise nur ausgeblendet. Rekorde in Kernradar, Elementrennen und Schalendreher sowie Lernziele im Elementrennen bleiben unabhängig davon lokal gespeichert.
4. **Sitzungen unterscheiden.** Tab-Kennung der Lernenden, interne Teilnehmer-ID und Sitzungsschlüssel für Leitung und Tafel haben unterschiedliche Zwecke. Der Tafelcode gilt einmalig bis zu 15 Minuten. Der Raumcode steht auch in der URL. Das gemeinsame Passwort wird bei der Anmeldung übertragen.

## Vor dem Einsatz prüfen

- Mit erfundenen Testnamen Leitung, Tafel und zwei Spielgeräte verbinden. Nach einer richtigen und einer falschen Antwort die übermittelten Felder und die sichtbaren Ansichten getrennt vergleichen.
- Beim Entfernen und Schließen gespeicherte Verweise und Namensfelder bereinigen. Danach mit offenen Tabs, Wiederanmeldung und automatischem Raumschluss prüfen, ob alte Daten verschwunden sind. Lokale Rekorde getrennt kontrollieren.
- Prüfen, ob die Leitung überhaupt personenbezogene Quizzähler benötigt. Für die aktuelle Summenanzeige genügen die Klassenwerte.
- Bereitgestellte Version, Anbieterprotokolle, Vertragslage und schulische Freigabe gesondert klären.

Statische Prüfung von Quelltext und Markup. Fünf Listeneinträge und aufklappbare Überschrift strukturell geprüft. CSS mit 18 px und mindestens 44 px hoher Bedienfläche. Kein Browserlauf wegen fehlender Chromium-Binärdatei, kein iPad- oder Live-Test.
