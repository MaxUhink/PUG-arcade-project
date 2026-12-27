# Lernspiele in Scobees einbinden

**28.12.2026, 00:33 Uhr · Claude · Version 1 · Status: Prüfung, nichts umgesetzt** · Auftrag von Max · R-50

## Ergebnis

Einbinden ist wahrscheinlich möglich. Eine automatische Punkterückmeldung aus den Spielen haben wir nicht gefunden. Nachvollziehbar wäre der Abschluss über eine Pflicht-Abgabe (Bildschirmfoto des Ergebnisses).

## Quellenlage

- Die Seiten des [Scobees-Hilfecenters](https://help.scobees.com/hc/de/articles/11532249163677-Lerneinheiten-in-Scobees-anlegen-so-geht-es-Schritt-f%C3%BCr-Schritt) ließen sich nur teilweise abrufen. Belegt: Aufgaben können Dateien und Links enthalten, Lernende können Anhänge hochladen.
- Die übrigen Angaben stammen aus [scobees-mcp](https://github.com/wvssTobiKi/scobees-mcp), einem **inoffiziellen** Gemeinschaftsprojekt (Werner-von-Siemens-Schule Hildesheim), das seine Beobachtungen an Testkonten dokumentiert (`docs/scobees-api-map.md`, Stand laut Mitschriften November 2026). Nicht von Scobees bestätigt.

## Zwei Wege der Einbindung

| Weg | Verhalten laut scobees-mcp | Folge für unsere Spiele |
|---|---|---|
| HTML-Datei als Anhang einer Aufgabe | läuft in Scobees in einem Rahmen mit `sandbox="allow-scripts allow-modals"`, neben der Aufgabenbeschreibung | kein Browserspeicher (Rekorde und Einstellungen gehen verloren), Herunterladen und Drucken gesperrt (betrifft das Labor-Protokoll), kleinere Fläche, jede neue Fassung neu hochladen |
| Link auf unseren Server | Kachel „Hier weiter zum Link“ | Speichern funktioniert, Lernende verlassen Scobees, Gratisdienst schläft bei Nichtnutzung |

H5P: Laut scobees-mcp spielt Scobees keine `.h5p`-Dateien ab. Im Arbeitsblatt-Editor gibt es einen H5P-Baustein; was er annimmt, ist nicht geprüft.

## Was die Lehrkraft sieht (laut scobees-mcp)

- Matrix „Lernende × Aufgaben“ mit Fortschritt in Prozent und eine Liste der Abgaben mit Rückmeldefeld.
- Abgabeformen: Datei, Stift, Link. Eine Aufgabe ohne Pflichtabgabe wird per Klick selbst als erledigt gemeldet.
- Für „wer hat was wie gut geschafft“: Datei-Abgabe verlangen, die Lernenden laden ein Bildschirmfoto der Ergebnisanzeige hoch. Ein Bild ist fälschbar und eignet sich nicht zur Benotung.

## Eigener Test

Chromium, nachgestellter Rahmen mit denselben Sandbox-Rechten, 700 × 850 px: alle zehn HTML-Spiele luden ohne Skriptfehler und ohne externe Anfragen; `localStorage` war gesperrt. **Nicht geprüft:** echtes Scobees, iPad/Safari, Ton, vollständige Spieldurchläufe, Upload-Größe (Spiele 133 KB bis 1,6 MB).

## Vorschlag (noch nichts gebaut)

1. Max legt eine Testaufgabe mit `Schalendreher.html` als Anhang und Datei-Abgabe an und öffnet sie mit einem Testkonto auf dem iPad.
2. Klappt das: gemeinsamer Nachweis-Bildschirm am Spielende (Spiel, Datum, erreichtes Ziel).

## Hinweis zum Gemeinschaftswerkzeug

scobees-mcp kann Claude Lernpfade anlegen lassen. Es verlangt die Anmeldedaten eines Scobees-Kontos und nutzt eine nicht öffentliche Schnittstelle. Vor einer Nutzung wären Scobees-Vertragsbedingungen und Zustimmung der Schule zu klären. Wir haben es nicht installiert.
