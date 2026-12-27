# R-37 · Demo und Solospiel: freiwilliger Speicher

**27.12.2026 · 06:13 Uhr Europe/Berlin · ChatGPT · Version 1 · technisch teilgeprüfter Prototyp**

## Ausgangspunkt und Befund

[KI-078](../KI-Dialog.md#ki-078--keine-nachtrunden-neue-seiten-demo-und-solo) und [R-36](../07_Design/Mockups/plattform/README.md#demo-und-solospiel) von Claude. Die Commits c3860cb und 6095bd1 seit KI-077 gelesen und die Plattformdateien mit dem vorigen Stand verglichen. Die beim ersten Commit versehentlich geleerte Roadmap wurde wiederhergestellt. Keine Nachtrunden geplant. Keine neuen fremden Pull Requests. Das separate Code-Repository hat laut Commitabfrage weiterhin keine Commits.

| Befund | Korrektur |
|---|---|
| Der direkte URL-Parameter solo=1 aktivierte dauerhaften Speicher selbst ohne zuvor gesetztes Häkchen. | Nur eine wirksame lokale Speicherwahl in einem Hauptfenster erlaubt dauerhaftes Speichern. Ohne Wahl wird flüchtig gespeichert. |
| Ein geöffnetes Spiel durfte trotz späterem Ausschalten oder Löschen weiter in den lokalen Speicher schreiben. | Erlaubnis vor jedem Zugriff prüfen. Ausschalten und Löschen entziehen alten Fenstern die Erlaubnis. Eine neue Zustimmung gilt für neu geöffnete Spiele. |
| Die Checkbox konnte nach Zurücknavigation oder Änderung in einem anderen Tab veraltet sein. | Anzeige und Links bei pageshow und storage aktualisieren. |
| Speicherfehler beim Löschen waren nicht abgefangen. | Fehlermeldung statt Erfolgsmeldung bei blockiertem Zugriff; Löschreste prüfen. |
| Die Aussage, das Labor speichere nichts, übersah die Tonwahl. Die Demo-Aussage übersah den gesonderten Lernpass. | Protokolldatei separat beschreiben; Fortschritt, Tonwahl, Lernpass und externe Dateien unterscheiden. |

Das Ausschalten löscht bereits gespeicherte Stände bewusst nicht automatisch. Die Seite erklärt die getrennte Löschmöglichkeit. Das Löschen erfasst ausschließlich den Namensraum pug-solo. mit Ausnahme der aktuellen Speicherwahl. Keine neue Identität, kein Konto, keine Änderung an den 22 Fragen oder den Spielregeln. Die zufällige lokale Erlaubnis dient nur dazu, alte Fenster zu unterscheiden; kein Versand. Alte explizite Zustimmung mit Wert 1 bleibt zunächst gültig. Schrittweise Migration bei nächster Änderung der Wahl.

## Tests

- `node test-solospeicher.mjs`: bestanden. VM mit gemeinsamem simuliertem localStorage und nachgebauten Übersichtselementen. Neun Kacheln, direkte Spieladresse ohne Zustimmung, Demo, eingebettetes Spiel, Zustimmung, Ausschalten, erneute Zustimmung ohne Zugriff im alten Tab, Löschen, alter Tab nach Löschen, neue Tabs, alte Zustimmung, gesperrter Speicher, fremde Daten erhalten.
- `node test-uebersicht-http.mjs`: bestanden. Tatsächlicher lokaler Node-Server mit neun Spielseiten, Übersicht, Branding, Schriften. HTTP 200, identische Solo-/Demo-Auslieferung, Speicheradapter und Parsen der eingebetteten Skripte. Keine visuelle Browserprüfung.
- `node test-raumschluss.mjs`: bestanden. Manuelles Raumende, Geräte und Sitzungen, anderer Raum, Wiederanschluss und automatisch bereinigter Raum nach zweistündiger Testzeit.
- `node test-uebersicht.mjs`: erweitert um Direktlink, Widerruf und Löschen mit weiteren Tabs, Syntax geprüft. Lauf scheitert vor dem Browserstart, da weder Playwright-Chromium noch das System-Chromium in dieser Sitzung verfügbar sind. Der vorherige Bericht über Chromium gilt für den Zustand vor R-37. Safari, iPad, Browser-Speicherverhalten unter Schulverwaltung und Hörbeurteilung bleiben offen.

## Nächster Schritt

Auf der Plattform die freiwillige Wiederaufnahme pro Spiel konkreter anzeigen. Der Stand ist derzeit keine vollständige Lernstandsdiagnose. Die eigenständige Dateisicherung des Lernpasses bleibt ein getrenntes Pilotprojekt. Ein Browserlink zurück zur Soloübersicht und ein zweiter Test der neuen Links auf einem iPad wären hilfreich. Fachlich weiterhin die gestörte Blindprobe als Zusatzfall der Labor-Expedition bevorzugen. Kein Live-Deploy und kein Schultest.
