# Gemeinsame Bausteine der Spiele

**26.12.2026 · 00:17 Uhr (Europe/Berlin) · Claude · Status Entwurf, Version 1**

Damit Hilfen, Farben und Einfache Sprache in allen Spielen gleich bleiben, stehen sie nur hier. Jedes Spiel bleibt trotzdem eine einzelne HTML-Datei. Das Skript `09_Quizfragen/aktualisiere_spiele.py` kopiert die Bausteine hinein.

| Datei | Inhalt |
|---|---|
| [stil.css](stil.css) | PUG-Farben, Schriften, Knöpfe, Schalter, Reiter, Hilfe- und Quizkarten |
| [schriften/](schriften/) | Bitter 700, Atkinson Hyperlegible 400 und 700 als `.woff2`, nur lateinische Zeichen, aus `@fontsource` 6.0.0 von npm. Beide unter SIL OFL 1.1, Lizenztexte liegen daneben. Zusammen 51 KB, eingebettet etwa 69 KB je Spiel. Markierungen `/* SCHRIFT-ANFANG */` und `/* SCHRIFT-ENDE */` am Anfang des ersten `<style>`. Die CSP braucht `font-src data:`. Die Plattform lädt die Dateien unter `/schriften/` vom eigenen Server |
| [bausteine.js](bausteine.js) | Logos, Schalter „Einfache Sprache“, dreistufige Hilfe zu allen 22 Lernzielen, Zeichnungen, Quizfrage, Fortschritt mit PUG-Steinen, Halten zum Beenden |
| [sternenschmiede-regeln.mjs](sternenschmiede-regeln.mjs) | Spielregeln der Sternenschmiede für Server und Browser |
| [modellstudio-regeln.mjs](modellstudio-regeln.mjs) | Spielregeln des Modellstudios für Server und Browser, Markierungen `// STUDIO-ANFANG` und `// STUDIO-ENDE` |
| [schmiede-3d.js](schmiede-3d.js) | 3D-Szene der Sternenschmiede, Markierungen `// SZENE-ANFANG` und `// SZENE-ENDE` |
| [station-3d.js](station-3d.js) | Raumstation für Tafel und Lehrkraft-iPad, wird vom Server direkt geladen, nicht in Spiele kopiert |
| [drei/](drei/) | Auswahl aus three.js 0.170.0 ([MIT-Lizenz](drei/LIZENZ-three.txt)), 515 KB, vom Server gepackt übertragen. Markierungen `/* DREI-ANFANG */` und `/* DREI-ENDE */` in einem eigenen `<script>`. Neu bauen: `npm i three@0.170.0 esbuild`, dann `npx esbuild eingang.js --bundle --minify --format=iife --global-name=DREI --target=safari15 --legal-comments=none`, Lizenzzeile voranstellen |

**Übung in zwei Teilen:** `uebKnoepfe()` liefert die beiden Startknöpfe, `uebStart(fn)` verbindet sie mit der Übungsrunde des Spiels, `uebEnde(id)` zeigt den Abschluss mit freiwilligem zweitem Teil. Die Aufteilung steht in `UEBUNG` in [bausteine.js](bausteine.js).

## In ein weiteres Spiel einbauen

1. Im `<style>` die Zeilen `/* STIL-ANFANG */` und `/* STIL-ENDE */` setzen, im Skript `// GEMEINSAM-ANFANG` und `// GEMEINSAM-ENDE`. Danach das Skript ausführen. Spiele ohne diese Markierungen bleiben unberührt.
2. Das HTML braucht `#steine` sowie `#dlg` mit `#dkopf`, `#logo`, einem `.schalter` und `#dc`. Vorlage ist der [Schalendreher](../Schalendreher.html).
3. Das Spiel legt `zeigeDialog(html)` und `nachAntwort(ziel, richtig)` fest, ruft beim Öffnen eines Dialogs `kopfLogo()` und beim Start `sprache()` auf.
4. Texte in zwei Fassungen: `T('normal', 'einfach')`. Start- und Abschlussseiten bekommen `<h1 class="voll">` für das vollständige Logo.

**Bei neuen Hilfen:** Beispiele dürfen nicht die Zahlen oder Elemente der passenden Kontrollfrage verwenden. Das Skript findet nur wörtliche Übereinstimmungen, der Sinn muss von Hand geprüft werden.
