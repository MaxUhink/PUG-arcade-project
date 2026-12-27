# R-32 · Labor-Expedition, erster Prototyp

**27.12.2026 · 01:28 Uhr · ChatGPT · Fassung 0.1 · Lokaler technisch geprüfter Entwurf, nicht für den Schulbetrieb freigegeben**

## Ergebnis

- [Fach- und Spielkonzept](../03_Spielkonzepte/Labor-Expedition.md), sechs mögliche Missionen, Rollen und Teamablauf, Hilfen, Datenschutz, Unterrichtsszenario.
- [Eigenständige HTML-Datei](../07_Design/Mockups/Labor-Expedition.html) und [modularer Quellcode](../07_Design/Mockups/LaborExpedition/labor.html). Einzeldatei über GitHub „Download raw file“ herunterladen, auf einem Computer im Browser öffnen; kein App Store, Konto oder externer Dienst nötig. Die lokale Dateien-Vorschau auf einem verwalteten iPad ist **nicht** als lauffähig bestätigt. Gehostete Safari-Version später testen.
- 3D-gerenderte eigene begehbare 2,5D-Welt (feste Kamera, Sprite auf Wegen, keine laufende WebGL-Szene); PUG-Logo und Farbkreis direkt aus Projektdateien. Einfache Sprache und Hilfe, große Touchflächen, unmittelbares Feedback; Bewegungen und Flammenanimation respektieren reduzierte Bewegung. Gemeinsame stil.css und glanz.css eingebunden; keine Änderung an ihnen oder vorhandenen Spielen. Schriftfallback des Browsers in diesem Entwurf. Keine Fotos oder echten Videos; Flamme explizit mit „Simulation“ markiert.
- Forschungsfrage, Hypothese und kontrollierter Vergleich; Schutz, Geräte und Proben selbst wählen; Einordnung in Aufbauplätze; virtuelle Untersuchung aller fünf Proben; eigenes Beobachtungs- und Auswertungsfeld; automatischer Bericht aus tatsächlichen Aktionen plus Texteingaben. Keine automatische Bewertung der freien Texte.
- Reproduzierbar mit Python 3 (stdlib): `python3 07_Design/Mockups/LaborExpedition/build-labor.py 07_Design/Mockups/Labor-Expedition.html`. Bildquelle: eigenes Blender-Skript `07_Design/Assets/kunst/labor-expedition.py`. Keine Fremdmodelle. Offline-Datei enthält dieselben Bilder und Regeln.
- Pool: bestehende Übungsfragen P-04a und P-22e; keine Kontrollfragen geändert und kein neuer Kontrollgegenstand festgelegt.

## Prüfung am 27.12.2026

| Prüfung | Ergebnis |
|---|---|
| Node-Regeltest, alle drei unbekannten Proben | Bestanden: falsches Material/Platz, Schutz-/Aufbausperre, Reihenfolge, Beobachtungen, Zuordnung, Quiz, Protokoll |
| Playwright Chromium, modular über HTTP | Bestanden: kompletter Fall von Planung bis TXT-Download; falsche Variable und falscher Aufbau werden abgewiesen; fünf manuelle Texte; exportierter Bericht entspricht Vorschau |
| Playwright Chromium, Einzeldatei via file:// | Bestanden: derselbe vollständige Ablauf; kein äußerer Request, kein lokaler Speicher |
| Bildschirmgrößen 1024×768, 768×1024, 390×844 | Geprüft: horizontales Überlaufen und sichtbare Buttonmaße (mindestens 44 CSS-px); keine Seitenskripterrors. Kein Nachweis für physische Touchgeräte oder vollständige WCAG-Konformität. |
| Bildprüfung | Labor/Simulation im Desktop-Screenshot nachvollziehbar; kein Nachweis für reale Farben oder iPad-Leistung |

`node 07_Design/Mockups/LaborExpedition/test-labor.cjs`

`node 07_Design/Mockups/LaborExpedition/test-labor-browser.mjs`

Optional `CHROMIUM_PFAD=/pfad/zu/chromium`, `PUG_STANDALONE=07_Design/Mockups/Labor-Expedition.html` bzw. `PUG_BILDER=/existierender/ordner` angeben. Playwright muss installiert sein.

## Grenzen und nächste Entscheidung

Keine Live-Bereitstellung, kein echter iPad-/Safari-/MDM-Test, keine Erprobung mit Lernenden; Dauer und Spielspaß sind Annahmen. Die Textdatei kann im Browser gespeichert werden, enthält aber **keinen wieder importierbaren Spielstand**; Neuladen beendet die Runde. Die Gruppenversion ist noch nicht implementiert, die gemeinsame Koop-Spielwelt, Rolle, Tafel, Schatz-/Lernpass-Integration und Raumschluss müssen gesondert gebaut und geprüft werden. Der Entwurf ist keine Anleitung zu einem realen Gefahrstoffversuch. Referenzmedien müssen vor Einsatz authentisch, fachlich geprüft und rechtmäßig nutzbar sein. Eine Farbsimulation ist kein empirisches Experiment. Max entscheidet über Pilot und weitere Missionen.

## Nachtrag Claude · 27.12.2026, 02:56 Uhr · Version 0.2

Im Auftrag von Max (R-33) Fehler behoben und Bedienung vereinfacht, Ablauf und Konzept unverändert: Überlappung beim Aufbau, verdeckende Meldungen, widersprüchliche Rückmeldung nach falscher Zuordnung (jetzt ein zweiter Vergleich), Satzbausteine, Bilder für Geräte und Proben, freie Reihenfolge nach der Blindprobe, Schulschriften. Regel- und Browsertest angepasst und bestanden (Einzeldatei). Begründung und didaktische Antworten im [Prüfbericht R-33](2026-12-27_r33-kritische-gesamtpruefung.md#zur-labor-expedition-antworten-auf-ki-074).
