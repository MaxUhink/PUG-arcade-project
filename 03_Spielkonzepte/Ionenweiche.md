# Ionenweiche

**Entwurf · Version 1.1 · 25.12.2026 · 17:10 Uhr (Europe/Berlin) · ChatGPT**  
Chemie · Anfang Jahrgang 9 · Gesamtschule NRW · zur Diskussion, noch nicht im Unterricht erprobt  
[Vergleich, Klassenorganisation und Rückmeldung](../02_Ideensammlung/2026-12-25_chemie-8-fuenf-spielentwuerfe.md) · [Bild groß öffnen](../07_Design/Mockups/2026-12-25_ionenweiche-v01.svg)

**„Alle fünf Teilchen zeigen dieselbe Hülle. Warum landen sie in drei verschiedenen Ausgängen?“** Das Team programmiert mit zwei Vergleichen eine Weiche für Teilchenkarten. Dann läuft eine neue Lieferung ohne Eingriff durch. Das Nachbarteam versucht, eine fehlerhafte Sortierung aufzudecken.

**Ziel und Einsatz** · Erst nach Einführung der Ionen, etwa 15 Minuten in Paaren. Elementzugehörigkeit, Elektronenzahl und Ladung unterscheiden. Voraussetzung ist die Ladung von Proton und Elektron. Die Weiche ist eine Sortierregel für Datenkarten, keine physikalische Trennapparatur.

![Ein Chlorid-Ion erreicht die fehlerhafte Weiche für mehr als zehn Protonen.](../07_Design/Mockups/2026-12-25_ionenweiche-v01.svg)

## Vorbereitung

Legt drei Ausgänge „negativ“, „neutral“, „positiv“ und zwei Weichen bereit. Jede Weiche prüft eine Bedingung. Bei Ja geht die Karte zum gewählten freien Ausgang, bei Nein weiter zur nächsten Weiche. Hinter der zweiten Weiche führt Nein zum letzten freien Ausgang. Pro Weiche ist eine der folgenden Karten erlaubt.

- „mehr Protonen als Elektronen“, „gleich viele“, „weniger Protonen als Elektronen“
- „mehr als zehn Protonen“, „genau zehn Protonen“, „weniger als zehn Protonen“

Die drei festen Zahlenregeln sind absichtliche Versuchungen. Auf den Teilchenkarten stehen nur Protonenzahl und Schalenbild. Die Lösungen auf der Rückseite bleiben verdeckt.

| Lieferung | Karten in der Form Protonenzahl / Elektronen je Schale |
|---|---|
| A · Probebetrieb | 8 / 2·8, 9 / 2·8, 10 / 2·8, 11 / 2·8, 12 / 2·8 |
| B · Nachtfahrt | 17 / 2·8·8, 12 / 2·8·2, 3 / 2, 16 / 2·8·8 |
| C · Fremdprüfung | 9 / 2·7, 11 / 2·8·1, 13 / 2·8, 18 / 2·8·8 |

## Ablauf und Beispiel

1. A stellt die erste Weiche und ihren Ausgang ein. B stellt die zweite ein. Beide legen vorab je eine Prognose für eine Karte ab. Führt Lieferung A aus. Die Anlage darf so oft neu gebaut werden wie nötig.
2. Schließt die Einstellungen und deckt erst jetzt B auf. Sagt voraus, welche Karte eine schlecht gebaute Weiche entlarvt. Lasst alle vier Karten durchlaufen. Dann erst die Rückseiten aufdecken.
3. Der erste Fehler stoppt die **Wiederholung** am ersten falschen Abzweig. Beide Zahlen erscheinen nebeneinander. Tauscht die Rollen, ändert eine Weiche und fahrt A und B erneut. Bei Bedarf weitere Reparaturzüge zulassen.
4. Übergebt den Plan an einen Nachbartisch. Dieser wählt eine Karte aus C als Herausforderung und begründet die Wahl. Danach alle übrigen Karten prüfen. Gewonnen ist, wenn die unveränderte Endfassung alle drei Lieferungen richtig sortiert und beide Personen eine Ladung mit Vorzeichen und Betrag erklären können.

<details><summary>Die Falle, zwei funktionierende Schaltungen und der vollständige Schlüssel</summary>

Erst „mehr als zehn Protonen → positiv“, dann „genau zehn → neutral“, sonst negativ. In A stimmt jede Zuordnung. In B fährt Chlor mit 17 Protonen in den positiven Ausgang. Die Rückseite zeigt 18 Elektronen. Der Überschuss eines Elektrons ergibt eine negative Ladung.

Lösung 1 prüft zuerst Protonenüberschuss → positiv, dann Gleichstand → neutral, sonst negativ. Lösung 2 prüft zuerst Elektronenüberschuss → negativ, dann Protonenüberschuss → positiv, sonst neutral. Die Reihenfolge darf variieren.

| Lieferung | Auflösung in Kartenreihenfolge |
|---|---|
| A | O²⁻, F⁻, Ne, Na⁺, Mg²⁺ |
| B | Cl⁻, Mg, Li⁺, S²⁻ |
| C | F, Na, Al³⁺, Ar |

Vergleicht gezielt die beiden Magnesiumkarten. Der Kern bleibt bei zwölf Protonen. Mit zehn Elektronen beträgt die Ladungszahl +2, mit zwölf ist sie null. Die PSE-Position folgt der Protonenzahl. Die besetzten Schalen des Ions zeigen hier nicht die Periode des Elements an.

</details>

## Oberfläche und Prüfung

Die Karten liegen links als Stapel, die zwei Weichen stehen untereinander, die Zielkörbe rechts. Über „Einzelschritt“ wird genau eine Bedingung sichtbar geprüft. Neben der Route erscheinen gezählte Elektronen und Protonen erst nach der Prognose. Formen und ausgeschriebene Vorzeichen unterscheiden die Körbe. Die Rückspultaste ändert keine Entscheidung. Auf Papier mit dem Finger nachfahren.

**Hilfe** · Nur die drei relativen Vergleiche anbieten. **Vertiefung** · Eine eigene Karte bauen, die eine vorgegebene fehlerhafte Weiche entlarvt. Die Lehrkraft prüft dafür die fachliche Plausibilität des Beispiels. **Einzelprobe** · 17 Protonen, Verteilung 2·8·7. Welcher Ausgang und welcher Unterschied zu B? Neutrales Chloratom, ein Elektron weniger als beim Chlorid-Ion.

**Grenze** · Sortieren nach Zahlen kann gelingen, ohne die Elementidentität zu verstehen. Deshalb im Schlusszug zwei Karten desselben Elements und unterschiedlicher Ladung verlangen. Prüfen, ob beide Partner den Vergleich begründen und ob die App bei einem Neustart auch den bisher übergangenen Nein-Zweig korrekt ausführt. Aufwand mittel. Die Zuordnung zum Beginn von Klasse 9 folgt [E-003](../08_Entscheidungen/E-003-themenfolge-und-ipad-rahmen.md).
