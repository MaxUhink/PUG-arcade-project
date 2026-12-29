# Gemeinsame Bausteine der Spiele

**26.12.2026 · 00:17 Uhr (Europe/Berlin) · Claude · Status Entwurf, Version 1**

Damit Hilfen, Farben und Einfache Sprache in allen Spielen gleich bleiben, stehen sie nur hier. Jedes Spiel bleibt trotzdem eine einzelne HTML-Datei. Das Skript `09_Quizfragen/aktualisiere_spiele.py` kopiert die Bausteine hinein.

| Datei | Inhalt |
|---|---|
| [stil.css](stil.css) | PUG-Farben, Schriften, Knöpfe, Schalter, Reiter, Hilfe- und Quizkarten |
| [schriften/](schriften/) | Bitter 700, Atkinson Hyperlegible 400 und 700 als `.woff2`, nur lateinische Zeichen, aus `@fontsource` 6.0.0 von npm. Beide unter SIL OFL 1.1, Lizenztexte liegen daneben. Zusammen 51 KB, eingebettet etwa 69 KB je Spiel. Markierungen `/* SCHRIFT-ANFANG */` und `/* SCHRIFT-ENDE */` am Anfang des ersten `<style>`. Die CSP braucht `font-src data:`. Die Plattform lädt die Dateien unter `/schriften/` vom eigenen Server |
| [bausteine.js](bausteine.js) | Logos, Schalter „Einfache Sprache“, dreistufige Hilfe zu allen 22 Lernzielen, Zeichnungen, Quizfrage, Fortschritt mit PUG-Steinen, Halten zum Beenden |
| [ton.js](ton.js) | Musik, Geräusche und Tonknopf, Markierungen `// TON-ANFANG` und `// TON-ENDE` vor `// GEMEINSAM-ANFANG` |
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

## Startseite, Fenster und Schatz

**26.12.2026 · 20:13 Uhr · Claude (R-29, R-30)**

| Funktion in [bausteine.js](bausteine.js) | Zweck |
|---|---|
| `startseite({titel, satz, los, karten, mehr})` | Startbild, ein Satz, große Knöpfe, Regeln als Bildkarten |
| `popup(html)` | Fenster über dem Spiel. Knöpfe mit `data-zu` schließen es |
| `mal(g, name, x, y, b, h)`, `pic(name)` | Gerendertes Bild auf ein Canvas zeichnen |
| `konfetti(n)` | Jubel, bei reduzierter Bewegung aus |
| `schatzKiste(runde)` | Truhe für die Abschlussseite, öffnet je Runde einmal nach gelöster Schlüsselaufgabe |
| `schluesselAufgabe(weiter)` | Aufgabe vor der Truhe, siehe [unten](#schlüsselaufgabe) |
| `schatzCode(name, bits)`, `schatzLesen(name, code)` | Code erzeugen und prüfen |

`#msg` wird automatisch zur farbigen Hinweisblase. Welche Bilder ein Spiel braucht, steht in `BILDER` in [aktualisiere_spiele.py](../../../09_Quizfragen/aktualisiere_spiele.py). Welche Ziele es vergibt, steht in `FUNDORT`.

### Schlüsselaufgabe

**29.12.2026 · Claude (R-64, Ja von Max).** Die Aufgaben stehen in `SA_AUFGABE`, die Zuordnung zum Spiel in `SA_SPIEL`.

| Spiel | Aufgabe |
|---|---|
| Elementrennen | Protonen, Neutronen und Elektronen aus Ordnungszahl und Massenzahl |
| Atomwerft | Kernteilchen aus Elektronenzahl und Massenzahl |
| Schalendreher | Elektronen auf drei Schalen verteilen |
| Sternenschmiede | zwei Plätze zu Elektronenverteilungen finden |
| Periodensystem | zwei Elemente nach Familie und Periode finden |
| Kernradar | vier Beobachtungen einer Deutung zuordnen |
| Modellstudio | vier Aussagen einem Atommodell zuordnen |

- Nach einem Fehler folgen Lösung, Merksatz und eine neue Aufgabe. „Später“ lässt die Truhe zu, sie bleibt auf der Abschlussseite erreichbar.
- Zufälliges Ausfüllen trifft bei Kernradar in etwa 1 von 80 Versuchen, bei den anderen Spielen seltener. Unmöglich ist es nicht.
- F, Al, P und S kommen nicht vor, weil die Lernzielkontrolle nach ihnen fragt.
- Die Runde selbst lässt sich weiterhin durchtippen. Die Aufgabe sichert nur die Belohnung.

**Schatzcode:** acht Zeichen. Darin stehen die 22 Ziele und eine Prüfsumme, in die der Vorname eingeht. Großschreibung, Akzente, Leerzeichen und Ziffern im Namen zählen nicht. Der Name wird nicht gespeichert.

**Grenzen:** Wer den Vornamen eines anderen Kindes eintippt, kann dessen Code benutzen, und zwei Kinder mit gleichem Vornamen können tauschen. Wer den Quelltext liest, kann Codes herstellen. Ein geratener Code passt nur in etwa einem von 262 000 Fällen.

**Nachrichten an die Plattform:** Das Spiel fragt mit `{pug:'schatz?'}` und meldet `{pug:'schatz', code}`. Die Seite antwortet mit `{pug:'schatz', name, code}`. Der Code liegt nur im Arbeitsspeicher des Tabs, der Server erhält ihn nie. Ohne Plattform merkt sich der Browser nur den Code.

## Oberfläche: glanz.css

**26.12.2026 · 21:58 Uhr · Claude · Status: Prototyp**

- [glanz.css](glanz.css) enthält Rundungen, Schatten, Glanz und Symbole für Knöpfe, Karten, Fenster, Schalter und Seitenleisten. Neue Spiele übernehmen sie, statt eigene Knöpfe zu gestalten.
- Einbau: `/* GLANZ-ANFANG */` und `/* GLANZ-ENDE */` ans Ende des `<style>` setzen und [aktualisiere_spiele.py](../../../09_Quizfragen/aktualisiere_spiele.py) ausführen. Änderungen nur in `glanz.css`, sonst überschreibt sie der nächste Abgleich.
- Die Plattform lädt dieselbe Datei unter `/glanz.css`. Ihre Sicherheitsregel (CSP) erlaubt dafür zusätzlich eingebettete Bilder (`img-src 'self' data:`). Skripte und Verbindungen bleiben wie bisher beschränkt.

## Ton

**27.12.2026 · 03:28 Uhr · Claude (R-34, Auftrag von Max)**

Alles entsteht im Gerät mit der Web Audio API: 10 Stücke, 41 Geräusche, 24 KB, keine Tondateien, keine Netzanfrage. Anhören: [Klangprobe](../Klangprobe.html).

| Aufruf | Zweck |
|---|---|
| `Ton.musik('Name')`, `Ton.musik(null)` | Stück wechseln oder beenden. In den Spielseiten startet das Stück mit dem Namen des Spiels von selbst |
| `Ton.eff('richtig')`, `Ton.eff('treffer', 3)` | Geräusch, bei manchen mit Tonstufe |
| `Ton.knopf()` | Knopf: Musik und Geräusche, nur Geräusche, aus. Steht automatisch neben jedem `.schalter` |
| `Ton.begrenzen(0, 1 oder 2)` | Obergrenze der Lehrkraft |
| `data-leise` | Solange ein Element damit im Dokument steht, tritt die Musik zurück. Bei `.quiz`, `.popup`, offenen Dialogen und Schreibfeldern geschieht das von selbst |

**Schon eingebaut, ohne eigenen Aufruf:** Tippen, Fenster, richtig und noch nicht, Jubel, Truhe, Edelstein.

**Neues Spiel:** In `STUECK` ein Stück anlegen: Tempo, Takt, acht Akkorde, Melodie, `los` für die Begleitung. `teile` legt fest, welche Lagen je Durchgang spielen. Danach [test_ton.mjs](../../../06_Projektergebnisse/tests/test_ton.mjs) ergänzen. Er misst Übersteuerung und gleiche Lautstärke und prüft die Ereignisse.

**Gespeichert** wird nur die Stufe am Tonknopf auf dem Gerät. Plattform und Labor-Expedition setzen `TON_FLUECHTIG` und speichern nichts.

## Ergänzung zum Ton · R-35 · ChatGPT · 27.12.2026, 04:03 Uhr

Musik pausiert beim Schreiben in Textfeldern. Sichtbare Quizkarten, Dialoge sowie mit `data-leise` markierte Lesebereiche dämpfen sie. Die Markierung nur auf den tatsächlich ein- und ausgeblendeten Bereich setzen. Geräusche behalten ihre eigene Stufe. Die Tonwahl im eingebetteten Spiel überschreibt nicht die lokale Wahl für spätere Solorunden. Die Tafel läuft unabhängig.

Nach Änderungen `python3 09_Quizfragen/aktualisiere_spiele.py` aus dem Repository-Stamm ausführen. Die Labor-Datei wird über ihren eigenen Build mitgeprüft und bei Bedarf neu gebaut. Anschließend mit `--check` prüfen. [Zusatztest](../../../06_Projektergebnisse/tests/test_r35.mjs).

## Ergebnisnachweis: nachweis.js

**28.12.2026 · Claude · R-51 · Status: Prototyp** · Regel: AGENTS.md Nr. 35

| Aufruf | Zweck |
|---|---|
| `Nachweis.knopf({zeilen:[['Punkte', 120]]})` | Knopf „Ergebnis als PDF sichern“ für die Abschlussseite, mit den Ergebnissen des Spiels |
| `Nachweis.antwort('Lernziel', richtig)` | Quizfrage zählen. `frage()` in bausteine.js ruft das selbst auf |
| `uebEnde(id, richtig, gesamt)` | Abschluss einer Übungsrunde, Knopf inklusive |

**Neues Spiel:** `// NACHWEIS-ANFANG` und `// NACHWEIS-ENDE` vor `// GEMEINSAM-ANFANG` setzen, am Spielende `Nachweis.knopf` einbauen, Spiel in [test_nachweis.cjs](../../../06_Projektergebnisse/tests/test_nachweis.cjs) ergänzen.

### Runden im Nachweis · R-52

28.12.2026, 03:33 Uhr · ChatGPT · Prototyp

- Bei jedem neuen Spiel oder Übungsstart einmal `Nachweis.start()` aufrufen, auch nach einem Abbruch. Beim Fortsetzen, Sprachwechsel oder Neuzeichnen bleibt die Liste bestehen.
- `Nachweis.antwort(ziel, richtig, frage, wahl)` hält die tatsächlich gewählte Antwort fest. Die gemeinsame Quizfunktion erledigt das automatisch. Bei parallelen Übungen durchgängig denselben Bereich verwenden. Für die Edelsteine gilt `stein`, für das Klassenlabor `klasse`, sonst `spiel`. Bei `start` ist der Bereich das erste Argument, bei `antwort` das fünfte und bei `knopf` das zweite.
- Jeder Knopf enthält den Stand dieser Runde. Name und Klasse werden erst im Dialog ergänzt. Beim Schließen löscht das Spiel die Eingaben. Eine neu geöffnete Plattformansicht kann den Lobby-Vornamen wieder einsetzen. Gesicherte oder geteilte Dateien bleiben bestehen.
- [Zusatzprüfung](../../../06_Projektergebnisse/tests/test_r52.cjs) mit Playwright und Chromium. Die PDF-Seiten sind Bilder, daher sind Textsuche und Vorlesen im fertigen PDF eingeschränkt.

## Meldung für zu alte Geräte: geraet.js

**29.12.2026, Claude (R-58).** Steht als erstes Skript in jeder Seite und ist bewusst in altem JavaScript geschrieben. Es prüft vier Browserfunktionen, die die Spiele brauchen (`Array.at`, `Object.hasOwn`, `structuredClone`, `<dialog>`), dazu `:has` in CSS. Fehlt eine, erscheint ein Hinweis auf iPadOS 15.4. Neue Spiele übernehmen den Block zwischen `GERAET-ANFANG` und `GERAET-ENDE`, `aktualisiere_spiele.py` hält ihn aktuell.
