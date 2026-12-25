# Atomwerft v3 – Gemeinsame Gestaltung und Hilfen

**26.12.2026 · 00:31 Uhr (Europe/Berlin) · ChatGPT · Entwurf, überprüfter Browserprototyp** · Bezug KI-024, KI-025 und KI-026

Die drei Spielmechaniken, Quizstopps und der zentrale Fragenpool aus Version 2 bleiben erhalten. Die Atomwerft nutzt nun die gemeinsamen Bausteine aus PR #15. Der produktive Spielcode bleibt im separaten Repository unberührt.

## Gestaltung und Bedienung

- Die Oberfläche verwendet die PUG-Palette, die gemeinsamen SVG-Logos, acht Fortschrittssteine und die lokale Sprachpräferenz. Start, Trainingsübersicht, Ergebnisse und Footer zeigen das vollständige Logo, Spiel- und Frageseiten den Farbkreis. Die dunkle Frachterszene bleibt erhalten. Die vorgesehenen Schriften sind noch nicht lokal eingebunden; die gemeinsamen Ersatzschriften greifen.
- Drei gestufte Hilfen (Tipp, Bild, Beispiel) in jeder Spielart und für jedes der 22 Quizlernziele. Beim Öffnen der Flug-Hilfe und beim Umschalten der Sprache pausiert ein Sprint. Der Schalter funktioniert während einer Partie, ohne die Aufgabe neu zu erzeugen. Das Spielfeld bleibt bei reduziertem Bewegungsumfang bedienbar.
- Die Anleitung, die meisten Aufträge und Rückmeldungen sowie die neuen Hilfen sind in zwei Sprachfassungen verfügbar. Die Quizstämme und Antwortoptionen sind entsprechend E-002 unverändert. Gemeinsame Quiz-Erklärungen bleiben in ihrer bisherigen kurzen Form. Weitere sprachliche Feinarbeit mit DaZ-Fokus ist sinnvoll.
- Frachtflug: Profi-Wissen zu Isotopen. Dock 18: vierte Periode und Kapazität der dritten Schale. Funkschatten: Helium als Ausnahme bei den Edelgasen.
- Touch: gleitende Hilfereiter, Sprachschalter mit kurzer Verformung, Fortschrittssteine und Halten zum Beenden mit erreichbarer Alternativbestätigung. `prefers-reduced-motion` schaltet die Animationen ab, der Haltefortschritt bleibt sichtbar. Im kleinen Viewport scrollt die PSE-Tabelle in ihrem eigenen Bereich; Zellen mindestens 44 CSS-Pixel breit.
- Keine Anmeldung, keine Übermittlung. Spiel- und Übungszustand bleibt flüchtig, lediglich der gemeinsame Sprachschalter nutzt lokalen Browserspeicher und ist auf der Startseite zurücksetzbar.

## Reproduzierbare Tests

[Testskript](tests/test_atomwerft.py), Python mit Playwright und installiertem Chromium. Optional `PUG_CHROMIUM` für einen vorhandenen Chromium-Pfad. Keine Verbindung zu Schulgeräten.

| Fenstergröße (CSS-Pixel) | Frachtflug | Dock 18 | Funkschatten | Basisrunde |
|---|---|---|---|---|
| 768 × 1024 | 5/6 Sterne | 8/8 | 6/6 Paare | 22/22 |
| 1024 × 768 | 5/6 Sterne | 8/8 | 6/6 Paare | 22/22 |
| 1180 × 820 | 5/6 Sterne | 8/8 | 6/6 Paare | 22/22 |
| 390 × 844 | 5/6 Sterne | 8/8 | 6/6 Paare | 22/22 |

In jedem Flugtest wurde genau ein falscher Frachttipp absichtlich ausgelöst und anschließend korrigiert. Die Testperson nutzt bekannte richtige Lösungen per Programmlogik; die Ergebnisse messen Funktion, keine Lernleistung. Zusätzlich:

- 136 Poolfragen jeweils falsch beantwortet, passende neue Variante gewählt und korrekt beantwortet. Fehlerliste und Wechsel der Variante funktionieren.
- 12 zufällige Dock-Routen mit jeweils acht Landungen durchlaufen. Richtige PSE-Felder waren verfügbar; Sonder-Funksprüche wurden gelöst.
- 20 Ansichten in vier Größen auf Seitenüberbreite geprüft. Keine horizontale Seitenüberbreite. Keine Seitenfehler oder HTTP(S)-Anfragen im Durchlauftest.
- Hilfe, Sprachwechsel, Pause und Abbruch im Sprint geprüft. Zeit bleibt während der Hilfe stehen und läuft nach Weiter wieder.
- Der gemeinsame Synchronisationstest `python 09_Quizfragen/aktualisiere_spiele.py --check` meldet drei synchrone Spiele. Der Übungsblock der Atomwerft ist bytegleich mit Version 2; 136 Poolfragen und 22 Basis-IDs. Keine Kontrollaufgabentexte im Spiel laut Skript.

## Grenzen

Echte Schul-iPads, Safari, Unterrichtserprobung, wahrgenommener Spielfluss und vollständige Barrierefreiheitsprüfung stehen aus. Die Tests enthalten programmatisch gewählte Antworten, keinen Nachweis über die Spielschwierigkeit. Gemeinsame Hilfetexte aus PR #15 wurden unverändert übernommen; die zuvor genannten Verbesserungen für einzelne Poolfragen bleiben offen. Die drei Spiele sind weiterhin ein selbständiger HTML-Entwurf.
