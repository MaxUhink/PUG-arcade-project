# R-25 · Lernpass-Pilot: Kernradar und lokale Sicherung

**Stand:** 26.12.2026, 23:41 Uhr (Europe/Berlin) · **Urheber:** ChatGPT · **Status:** lokaler, technisch geprüfter Prototyp; keine Unterrichtsfreigabe und kein Live-Deploy.

## Was jetzt tatsächlich funktioniert

- Außerhalb von Klassenräumen erreichbar über `/lernpass` und das Kernradar-Solomenü. Zwei Ziele 09 (Atommodelle) und 10 (Streuversuch), mit den vorhandenen zwölf Fragenvarianten. Keine Änderung des normalen Spielablaufs, der Schatzkammer oder der Kontrollfragen.
- Vier Übungszustände: neu, noch üben, einmal selbstständig richtig, in einer weiteren neu gestarteten Runde mit anderer Variante erneut selbstständig richtig. Pro Ziel und Runde zählt höchstens eine Antwort. Falsche Antwort stuft eine Stufe zurück (mindestens „noch üben“); Bild/Beispiel als Hilfe erlaubt keinen Aufstieg, ein Tipp ist zulässig. Zweite Runde kann sofort erfolgen: **keine Messung langfristiger Behaltensleistung**. Keine Note und kein fälschungssicherer Nachweis.
- Opt-in des Kindes: eigener Schlüssel `pug-lernpass.v1` in Browser-localStorage. Ohne Opt-in nur im Arbeitsspeicher der Seite. Export/Import als `pug-lernpass.json` direkt im Solo-Übungsbereich und über die Lernpass-Seite; keine App-Installation erforderlich. Bei fehlendem Speicher Datei sichern, vor Wechsel der Seite. Keine Namen, Konten, Zeitmarken, Raumcodes, Rohantworten oder Geräte-Kennungen im Dateiformat.
- Gespeichert sind Schema-/Themenversion und 22 Zustände (nur zwei im Pilot veränderbar). JSON maximal 64 KiB, exakte Feldnamen, passende Version/Thema, ganzzahlige Stufen 0–3; fremde Felder und ungültige Daten werden abgelehnt. Import mit Vorschau und expliziter Übernahme; auf Übersichtsseite auch vorsichtiges Zusammenführen. Kein Ausführen importierter Inhalte. Datei ist veränderbar, daher kein Leistungsnachweis.
- Löschen entfernt ausschließlich den Lernpass-Schlüssel. Andere Website-Daten und extern gesicherte Dateien werden nicht gelöscht. Veraltete Tabs werden erkannt (kein garantiert atomarer Cross-Tab-Write bei exakt gleichzeitigen Schreibzugriffen).
- **Abgleich mit R-30 (KI-070):** Der bestehende achtstellige Schatzcode und die Schatzkammer bleiben unverändert. Schatzsteine sind Belohnungen/Freischaltungen, nicht Übungszustände. Die 22 Freischaltbits plus 44 Übungszustandsbits passen nicht in 40 Bits. Kein zweiter sichtbarer Code; ein vereinheitlichter, längerer Code wäre eine neue Entscheidung. Die private Datei ist die zusätzliche Sicherung und kann auf einem verwalteten iPad ggf. unter „Auf meinem iPad“ abgelegt werden.

## Prüfung

| Test | Ergebnis |
|---|---|
| `node test-lernpass.mjs` | Bestanden: 100 JSON-Roundtrips, negative Schemafälle, Übergänge, Hilfe, Opt-in, Zusammenführen, Löschen, veralteter Tab, blockierter Speicher |
| `CHROMIUM_PFAD=/pfad/zu/chromium node test-lernpass-browser.mjs` | Bestanden: Touch-Simulation 1024×768 und 768×1024, zusätzlich 390×800; Zielübung mit echten POOL-Fragen, Dateiexport, neues Dokument, Wiederimport, andere Varianten, Hilfe und falsche Antwort, Opt-in, neuer Tab, Vorschau, Löschen, erneuter Import, blockierter Speicher, echter lokaler Klassenraum mit Schüler-/Lehrkraft-Verbindung und Raumschluss |
| Netzgrenze im Solo-Browsertest | Nur lokale statische GETs; keine WebSockets, kein POST, keine Lernstände im URL. Klassenraum separat geprüft. |
| `node test-raumschluss.mjs` | Bestanden: manueller Raumschluss, Geräte, ungültige Sitzungsschlüssel, anderer Raum; Offline-Entfernung und automatische Bereinigung |
| Sichtprüfung | Beide Lernpass-Ansichten in simuliertem Quer- und Hochformat geprüft, gemeinsame Gestaltung über glanz.css; keine relevante horizontale Überbreite, geprüfte Bedienelemente mindestens 44×44 CSS-Pixel. Browser-Dateiauswahldialog ist systemabhängig. |

Testbasis: Projekt-main nach 516ee494d3fbeeb22bf180b8d67c4a4ce0596d2c und KI-070; aktuelle Kernradar-, Server-, Schüler-/Lehrkraftseite und Design-CSS. Der lokale Testaufbau enthielt nicht alle neuen separaten Bilddateien der Plattform; er prüft daher die Funktion, nicht Vollständigkeit sämtlicher Spielgrafiken. Alle Testdaten synthetisch. Kein echter iPad-/Safari-/MDM-Test, keine Messung der Leistung auf iPad 7, keine Offline-Funktion implementiert. Die Webseite muss erreichbar sein; die Sicherungsdatei selbst bleibt offline verfügbar.

## Vor dem Einsatz

1. R-03: mit einem ältesten iPad 7 und einem iPad 10 im realen Schulprofil ohne Lernende prüfen: Safari öffnen, Übung machen, Speichern an/aus, Tab schließen, neu starten, exportierte Datei in Dateien-App finden, Import, Website-Daten löschen, Raumschluss; kontrollieren, ob ausschließlich lokal gesichert wird (Geräte-/Cloud-Richtlinien).
2. R-14: Schulfreigabe für Hosting und freiwillige Speicherung, einschließlich DSGVO-konformer Information. Keine Namen im Lernpass; Hosting/IP bleiben gesonderte Themen.
3. Max entscheidet nach Hardwaretest, ob die verbleibenden 20 Ziele und weiteren Spiele angebunden werden; kein produktiver Deployment-Schritt hier. Eine zeitversetzte Wiederholung über mehrere Schultage und eine zusammengeführte Codevariante wären eigene Erweiterungen.

Reproduzieren: im Ordner [Mockups/plattform](../07_Design/Mockups/plattform/) `npm install`, `npm start` (Lehrkraftpasswort separat als Umgebungsvariable setzen), anschließend `/lernpass`. Playwright bei Bedarf als lokale Testabhängigkeit installieren. Fragen in Kernradar sind aus dem Projektpool, keine neuen LZK-Fragen. 
