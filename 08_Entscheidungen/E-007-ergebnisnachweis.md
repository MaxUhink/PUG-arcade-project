# E-007: Ergebnisnachweis als PDF in allen Lernspielen

**28.12.2026 · Vorgabe Max (00:37 Uhr) · Einarbeitung Claude · Status: Beschlossen, als Prototyp umgesetzt (R-51)**

## Entscheidung

Lernende können nach einem Spiel mit möglichst einem Klick ein Dokument mit Vor- und Nachname, Klasse, Datum und Spielergebnis erzeugen, lokal speichern und bei der Lehrkraft einreichen. Gilt für alle bisherigen und künftigen Lernspiele. Dateiname mit „PUG“, Spiel und Name, ohne Umbenennen durch die Kinder.

## Umsetzung (Claude)

- PDF, A4, im Gerät erzeugt, ohne Server und ohne Bibliothek. Dateiname `PUG_<Spiel>_<Nachname>_<Vorname>.pdf`.
- Der PDF-Dialog speichert Name und Klasse nicht und sendet sie nicht an den Spielserver. Im PDF stehen beide, im Dateinamen Vor- und Nachname. Speichern, Teilen und Abgeben erzeugen Kopien.
- Ist das Spiel als Anhang ohne Download-Rechte eingebettet (z. B. laut R-50 in Scobees), wird der Nachweis nur angezeigt, für ein Bildschirmfoto.

## Grenzen und offen

- Name, Klasse und auch das Ergebnis lassen sich fälschen. Kein benoteter Leistungsnachweis.
- Gesammelte PDFs mit Namen sind personenbezogene Daten. Ablageort, Aufbewahrung und Löschung sind vor dem Einsatz mit der Schule zu klären (R-14).
- Speichern und Teilen auf einem echten Schul-iPad ist noch nicht geprüft.
