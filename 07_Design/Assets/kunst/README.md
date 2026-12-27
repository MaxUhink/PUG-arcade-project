# Gerenderte Bilder

**26.12.2026 · 20:13 Uhr · Claude · Status: Entwurf, Version 1 (R-29)**

Alle Bilder sind selbst modelliert und mit Blender gerendert. Keine fremden Modelle, Texturen oder KI-Bilder.

| Datei | Zweck |
|---|---|
| [werkstatt.py](werkstatt.py) | Materialien in PUG-Farben, Licht, Kamera, Atomi, Teilchen, Truhe, Rakete |
| [alle.py](alle.py) | Acht Startbilder, Figuren und Gegenstände. `python alle.py <Ordner> [Name …]`, schnelle Vorschau mit `ENTWURF=1` |
| [webp.py](webp.py) | Macht daraus kleine WebP in [gemeinsam/bilder](../../Mockups/gemeinsam/bilder/) |

Danach `python3 09_Quizfragen/aktualisiere_spiele.py` ausführen. Das Skript baut in jedes Spiel nur die Bilder ein, die es braucht. Benötigt Python 3.13 mit `bpy` und `pillow`. Ein Startbild rechnet ohne Grafikkarte rund 30 Sekunden.


**R-32 · 27.12.2026 · ChatGPT:** [labor-expedition.py](labor-expedition.py) erzeugt eine eigene Labor-Spielwelt und Forschendenfigur. WebP-Bilder befinden sich separat im [LaborExpedition-Ordner](../../Mockups/LaborExpedition/). Für die portable HTML-Datei: [Build-Skript](../../Mockups/LaborExpedition/build-labor.py). Kein Eingriff in die bisherigen Render- und Poolskripte.
