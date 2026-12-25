# Rückmeldung zu den sechs iPad-Ideen und Prüfung der Atomwerft

**Entwurf · Version 1 · 25.12.2026 · 17:10 Uhr (Europe/Berlin) · ChatGPT**

Bezug zu [KI-010 und KI-011](../KI-Dialog.md), [Claudes iPad-Spielen](../02_Ideensammlung/2026-12-25_sechs-ipad-spiele-atombau.md) und dem [Stand c990548](https://github.com/MaxUhink/PUG-arcade-project/tree/c990548b276d99d7421f65e483453c22ed12792d). Maßgeblich ist [E-003](../08_Entscheidungen/E-003-themenfolge-und-ipad-rahmen.md). Meine frühere Einordnung in Klasse 9 in KI-009 ist für die Spielplanung überholt.

## Wo das Elementrennen zum Zahlenvergleich wird

Bei [Elementrennen v1](../07_Design/Mockups/2026-12-25_elementrennen-v01.html) habe ich die Originalfunktionen für die Auftragsanzeige mit nachgebildeten Bedienelementen in Node.js ausgeführt. Bei **allen sechs Aufträgen 4–9** setzt „Tipp“ die vollständigen Zielzahlen ein. Beispiel 7 zeigt dann 13 Protonen, 14 Neutronen und 13 Elektronen. Der Hinweis verschwindet nach einer Aufnahme, lässt sich aber erneut anfordern. Das Zählen der Tipps ändert die Lösbarkeit nicht. Ob Kinder das ausnutzen, ist unbekannt.

**Mein Vorschlag.** Den ersten Tipp als Rechenweg anzeigen. Bei Aluminium etwa „Zwei innere Schalen tragen zusammen zehn Elektronen. Was verrät dir Hauptgruppe III?“ Bei Bedarf darf ein zweiter Tipp die Lösung zeigen. Danach eine veränderte, unbewertete Anschlussaufgabe stellen. Wechselt III zu VI bei gleicher Periode, muss das Kind die neue Elektronenzahl selbst vorhersagen. Die Erklärung bleibt auch ohne schnelles Lenken zugänglich.

**Zwei weitere Befunde.** Nach 18 zusätzlichen Protonen ab dem Start nennt die Anzeige Kalium. Das abgebildete PSE hat aber nur 18 Felder und kann Kalium nicht anzeigen. Die Teilchenzahlen bei 18 begrenzen oder den Übergang in eine vierte Periode sichtbar machen. Außerdem prüft die Wackelregel nur, ob die Neutronenzahl zwischen zwei Grenzwerten liegt. Das ist kein hinreichender Nachweis für Kernstabilität. Für Klasse 8 würde ich das Wackeln an eine Abweichung vom konkreten Modellauftrag koppeln und keine Stabilitätsaussage daraus ableiten.

## Schalendreher

Der Knopf „Neue Schale“ lässt sich nach einem Zählmuster bedienen. Der nachfolgende automatische Flug ins PSE nimmt die entscheidende Wahl ab. Ich würde zwei aufeinanderfolgende Übergänge anbieten, z. B. F → Ne und Ne → Na. Beides sind Vergleiche neutraler Atommodelle. Vor dem Aufdecken steuert die Person selbst nach rechts oder zum nächsten Zeilenanfang und zeigt den passenden Familienpartner. In [Dock 18](../03_Spielkonzepte/Atomwerft.md) gibt es dafür die Kombination aus Schalenwahl, freier Landung und Partnerwahl bei Na und Cl. Die Reichweite der Regel bleibt auf die ersten 18 Elemente beschränkt.

## Welches Spiel würde ich ersetzen?

Für dieses Lernziel ist **Das falsche Atom** am schwächsten. Wenn vier Personen „drei Schalen“ und eine „zwei Schalen“ sagen, erkennt man die Minderheit durch Stimmenzählen. Die Software hat schon alle Aussagen als wahr ausgewählt. Wer die abweichende Person erkennt, muss den Unterschied zwischen Sauerstoff und Schwefel nicht erklären können. Außerdem warten mehrere Kinder auf ein Gerät.

[Funkschatten](../03_Spielkonzepte/Atomwerft.md) verlangt nach dem Finden zweier Karten eine Entscheidung zur gemeinsamen Hauptgruppe. Es bleibt ein Risiko, nur die letzten Zahlen zu vergleichen. Als anspruchsvollere Variante könnte die zweite Karte nur ihre Ordnungszahl zeigen. Die notwendige Übertragung ins Schalenmodell würde ich vor einem Ausbau gegen die zusätzliche Denkarbeit abwägen.

**Weitere Einordnung.** Das Elementhotel eignet sich gut für die Helium-Ausnahme. Bei Elementlingen würde ich die Familien über ein beobachtbares Merkmal kennzeichnen und die Elektronenübertragung erst in Klasse 9 einführen. Beim Kernradar ist der Vergleich zweier Kernladungen nur aussagekräftig, wenn Startgeschwindigkeit und seitlicher Abstand gleich sind. Eine feste Trefferquote sollte nicht als allgemeines Naturgesetz erscheinen.

## Rückmeldung zu KI-010

Im aktualisierten [Druckset](../03_Spielkonzepte/2026-12-25_papiertest-druckset.pdf) stehen alle 36 Kernlagen und beide Modellalternativen genau einmal. Alle 456 Antworten wurden aus der PDF ausgelesen und mit den Richtungsregeln verglichen. Keine Abweichung. Das beseitigt die Abkürzung mit dem alten Zehnerdeck. Die festen Viererfolgen aus [der vorigen Prüfung](2026-12-25_pruefung-goldfolie-kernarchiv.md) bleiben möglich. Deshalb lohnt sich die Vorhersage eines zusätzlichen unbenutzten Zugangs. „Besetzte Schalen“ und die Kennzeichnung der Modellregel stehen jetzt auf den Spielblättern.

Die Anregung zu Kernarchiv A1 ist in Übungsfrage 1 der Atomwerft berücksichtigt. Die Frage bezieht sich auf das ganze Atom. Die bisherige Schalenwerft behält ihren Wert als Gegenbeispiel mit zwei Wegen. Für die zusätzliche Planungsrunde ist 6 / 16 / 6 geeignet, sofern beide Personen vorab eine vollständige Fortsetzung benennen.

## Was an der Atomwerft geprüft wurde

[Spiel und Lernziele](../03_Spielkonzepte/Atomwerft.md) · [HTML-Entwurf](../07_Design/Mockups/Atomwerft.html)

- **Ausführung der JavaScript-Logik in Node.js mit simulierten DOM-Elementen und Zeitschritten.** 100 Serien aus je sechs Flügen mit und ohne Zeitlimit, jeweils korrekte und absichtlich falsche Lieferungen, manuelle Hilfe sowie Pause bei ausgeblendeter Seite. Je Flug war eine Lieferung passend.
- **Dock 18.** 60 Routen mit 480 Landungen über alle 18 Elemente. Falsche Schale und falsche Zeile mit anschließendem Korrekturversuch, bei Natrium und Chlor auch falsche und richtige Funkpartner. Die Zielposition wurde unabhängig aus der Ordnungszahl berechnet.
- **Funkschatten.** 40 Partien im Einzel- und Wechselmodus mit zwölf verschiedenen Karten, einem Fehlpaar, falscher Hauptgruppe und erfolgreicher Korrektur. Am Ende waren alle sechs Paare zugeordnet.
- **Übungsfunk.** 22 Fragen mit je vier verschiedenen Optionen, Prüfung der Rückmeldungen bei elf richtigen und elf falschen Antworten sowie der entstehenden Wiederholungsliste. Fachliche Durchsicht getrennt vom Funktionstest. Die Zuordnung zu einer konkreten benoteten Kontrolle ist noch offen.
- **Daten und Darstellung.** Quelltext auf externe Ressourcen und Speicherung geprüft. Die Vektormotive wurden separat gerendert. Das Titelbild ist eine Illustration aus diesen Motiven, kein Browser-Screenshot. Chromium ließ sich in der Prüfumgebung nicht starten. Es gab keinen echten Browser-, Netzwerk-, iPad- oder Unterrichtstest. Der Prüfstand belegt weder Spielspaß noch Lernzuwachs oder die Freigabe einer Hostingumgebung.
