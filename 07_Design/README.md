# Design und grafische Oberfläche

**Status:** Corporate-Design-Grundlage gemäß AGENTS.md beschlossen; weitere Layoutentscheidungen offen

Dieser Bereich organisiert visuelle Inspiration, selbst erstellte Entwürfe und freigegebene Gestaltungselemente. Die zentrale Corporate-Design-Grundlage steht in [AGENTS.md, Teil C und D](../AGENTS.md); die Branding-Originale und CSS-Designreferenz liegen in [assets/branding](../assets/branding/README.md).

## Ordner
- [Referenzen](Referenzen/README.md): zulässige Beispielbilder, Quellenlinks und Anmerkungen.
- [Mockups](Mockups/README.md): eigene Entwürfe für Startseite, Spielauswahl, Lobby, Spielansichten und Lehrkraftoberfläche.
- [Assets](Assets/README.md): eigene bzw. zur Verwendung freigegebene Logos, Icons und Gestaltungselemente.
- [Designrichtlinien](Designrichtlinien.md): Gestaltungsentscheidungen, Farben, Typografie, Interaktion.

## Bilder hochladen
1. Auf GitHub den gewünschten Unterordner öffnen.
2. **Add file → Upload files** wählen (ggf. Desktopansicht auf dem Mobilgerät).
3. Eigene oder zur Ablage berechtigte PNG-, JPG-, WebP- oder SVG-Dateien auswählen.
4. Aussagekräftigen Dateinamen verwenden, beispielsweise `startseite-dunkel-v01.webp`.
5. Commit speichern und den Eintrag im jeweiligen README ergänzen: Herkunft, Lizenz/Freigabe, gewünschte Gestaltungsmerkmale und Status.

Für spontane Ideen können Bilder oder Quellenlinks auch in einem GitHub Issue ergänzt werden. Dauerhaft relevante, zulässige Referenzen anschließend im Ordner katalogisieren.

## Bilder direkt in Markdown anzeigen
Beispiel (Dateiname durch die tatsächlich hochgeladene Datei ersetzen):

```markdown
![Entwurf der Startseite](startseite-dunkel-v01.webp)
```

Bilder in Unterordnern über relative Pfade verlinken; keine temporären Chat- oder lokalen Dateipfade verwenden.

## Dateigröße und Rechte
- PNG/WebP bevorzugen für UI-Screenshots und Mockups; JPEG für Fotos. Richtwert: möglichst unter 2 MB pro Bild, ausreichend lesbar.
- Große Videos oder umfangreiche Quelldateien außerhalb des Git-Verlaufs verwalten und verlinken. Git LFS ist für wenige Referenzbilder nicht nötig.
- Git hält ältere Dateiversionen fest. Vertrauliches Material niemals versehentlich hochladen.
- Dieses Repository ist seit dem 25.12.2026 privat, kann aber wieder öffentlich werden. Fremde Screenshots und Bilder ohne geeignete Veröffentlichungsrechte nicht hochladen; stattdessen Quellenlink und Beschreibung speichern.
- Referenzen sind Inspiration: keine geschützte bestehende Oberfläche oder Spielgrafik identisch nachbauen.
