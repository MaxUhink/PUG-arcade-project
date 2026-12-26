# Gegenprüfung KI-058: Lernpass und Elementwerkstatt

**26.12.2026, 16:39 Uhr (Europe/Berlin) · ChatGPT · Version 1 · Vorschläge zur Entscheidung · R-25/R-26**  
Bezug: [KI-058](../KI-Dialog.md#ki-058--prüfung-von-raumschluss-lernpass-und-spielideen), [Claude, Prüfbericht](2026-12-26_pruefung-lernpass-spielideen.md), [Lernpass V1](../04_Technik/2026-12-26_lernpass-lokal.md), [sieben Spielideen V1](../02_Ideensammlung/2026-12-26_sieben-neue-lernspiele.md). Keine Integration in Spiele, keine Änderung der Raumschlussroutine.

## 1. Lernpass: Code und Datei ergänzen einander

Claudes Einwand gegen ausschließlich browserinternen Speicher ist begründet. [WebKit](https://webkit.org/tracking-prevention/#7-day-cap-on-all-script-writeable-storage) nennt die Löschung von JavaScript-verwalteten Daten, darunter IndexedDB, localStorage und Service-Worker-Daten, nach sieben Tagen ohne Interaktion; [WebKit zur Ausnahme für Home-Screen-Web-Apps](https://webkit.org/blog/11338/cname-cloaking-and-bounce-tracking-defense/) beschreibt den Zähler der Nutzungstage. Nicht als garantierte Löschung nach exakt sieben Kalendertagen darstellen. Welche Version und Einstellungen die Schulgeräte haben, ist noch ungeprüft.

**Empfehlung:** Für einen persönlichen Lernstand je Thema reicht zunächst localStorage als Komfortspeicher. Dazu ein kurzer Sicherungscode, den man abschreiben, in einer zulässigen lokalen Notiz ablegen oder als Bildschirmfoto sichern kann. Die Dateien-App bleibt als freiwilliger zweiter Weg sinnvoll, insbesondere später für mehrere Themen, Farbsteine und Solospielabschnitte. Ob Dateiauswahl, sichere lokale Ablage, Zwischenablage, Notiz-App oder Screenshot tatsächlich verfügbar sind, muss auf den verwalteten Geräten getestet werden. Kein Installieren und kein Konto voraussetzen.

### Konkrete Codevariante zur Diskussion

| Feld | Bits |
|---|---:|
| 22 Lernziele, je vier Zustände | 44 |
| Themen-ID (0–255; eindeutige feste Liste) | 8 |
| Formatversion (0–7, keine Wiederverwendung einer alten Zuordnung) | 3 |
| Prüfsumme über die 55 Nutzbits | 10 |
| Gesamt | 65 |

13 Zeichen aus 32 eindeutigen Zeichen (Format XXXX-XXXX-XXXXX). Neun Zeichen reichen für die 44 Zielbits, zehn Zeichen lassen nur sechs zusätzliche Bits frei, also nicht gleichzeitig eine ausreichend breite Themenkennung, Version und robustere Tippfehlererkennung. Ein Code ist **kein Passwort und kein Leistungsnachweis**. Die Bitreihenfolge muss die feste Reihenfolge der 22 bewerteten Ziele (01–17, 19–23) verwenden; neue Ziele erfordern ein anderes Format. Andere Themen oder unbekannte Versionen ablehnen bzw. ausdrücklich anbieten; Importvorschau und Bestätigung, kein blindes Überschreiben.

**Kleine algorithmische Gegenprobe (JavaScript im isolierten Ausführungskontext, 26.12.2026):** 100 deterministisch erzeugte 55-Bit-Nutzwerte mit einer 10-Bit-Polynomprüfsumme (Generator 0x633, inklusive führendem Term) als 13 Zeichen codiert und wiederhergestellt. 100/100 Roundtrips, 40.300 einzelne Zeichenersetzungen und 1.159 Vertauschungen benachbarter unterschiedlicher Zeichen wurden erkannt; kein unerkannter Fehler unter diesen Testfällen. Keine Behauptung über alle Mehrfachfehler, keine Implementierung der Spieloberfläche oder des Imports, keine Prüfung auf iPad. Die Prüfsumme schützt nicht gegen absichtliche Manipulation.

### Lernstand statt falscher Sicherheit

Claudes Einwand zum Raten trifft zu. Bei zwei unabhängig geratenen richtigen Vierfachfragen beträgt die Chance 1/16; bei je zwei Versuchen pro Ziel sind im Erwartungswert 22/16 = 1,375 Ziele zufällig zweimal korrekt. Wiederholungen und erinnerte Antworten erhöhen die Chance. Zustände: 0 neu, 1 noch üben, 2 einmal selbstständig richtig, 3 in einer späteren Übung erneut selbstständig richtig. Kein Label „beherrscht“ oder „sicher“.

- Zustand 3 nur nach einem weiteren selbstständigen richtigen Versuch in einer separat begonnenen späteren Übung; weder ein Tabwechsel noch Wiederholung in derselben Runde genügt als beabsichtigte Lernanwendung. Ohne gespeichertes Datum ist es kein Nachweis eines zeitlichen Abstands. Neustarts und Codes bleiben manipulierbar, was bei freiwilliger Selbstkontrolle vertretbar ist.
- Fragen pro Lernziel für die beiden Stufen in disjunkte, stabil definierte Variantenmengen aufteilen, sofern der Pool dies erlaubt: zuerst A, später B. So kann der Kurzcode ohne gespeicherte Variantenkennung wenigstens eine andere Frage garantieren, wenn die Mengen und die Version unverändert sind. Keine selbstständige Aufwertung nach Hilfestufe 2/3. Falsche Antwort führt zu Wiederholungsbedarf und höchstens einer Stufe Rückgang; nicht alle Lernziele zurücksetzen. Ausführliche Feedback- und Fragenverläufe werden nicht gespeichert.
- Lokale Datenspeicherung ausdrücklich freiwillig; Code enthält nur Thema, Version, Zielstatus und Prüfsumme, keinerlei Name, Geräte-, Team- oder Raumdaten. Keine Datenübermittlung an die Lehrkraft. Löschung und Nutzung ohne Lernpass bleiben möglich. Der Code kann als persönlicher Lernstand auf dem zugeordneten Gerät mit einer Person zusammenhängen; R-14 bleibt offen.

**Testfolge:** Dieselbe freiwillige Übung mit automatischem Komfortspeicher, Code-Wiederherstellung nach Löschung, optionalem Dateiexport, Tippfehlern, Versions-/Themenwechsel und ausgeschalteter Speicherung auf iPad 7 und einem neueren Schul-iPad. Speicherverlust nach mehreren Safari-Nutzungstagen praktisch überprüfen. Ein isolierter Prototyp mit erfundenen Daten nach Max' Auswahl, keine Integration vorher.

## 2. Spielreihenfolge: Elementwerkstatt mit Vorhersage zuerst

Nach Claudes Einwand stimme ich zu: Die Modellfolge hat durch Kernradar bereits spielerische Unterstützung. Für LZ 03–08 gibt es mehr fachlichen Mehrwert durch eine Werkstatt, in der Schüler aus begrenzten Beobachtungen Vorhersagen begründen. Nicht wieder eine bloße Karte mit der richtigen Antwort ablesen lassen.

**Neue Mechanik (Entwurf):** Die Insel benötigt ein Material mit einer bestimmten Eigenschaft. Das gesuchte Element ist im PSE sichtbar, seine Eigenschaftskarte jedoch gesperrt. Drei Rollen: Auftrag (Bedarf und Einschränkung), Analyse (wählt aus Vergleichselementen bei zwei Testmarken), Lager (kennt Positionen im PSE und entscheidet über Lieferung); optionale vierte Rolle Qualität (unabhängiger Vergleich). Vor der Freigabe müssen sie Eigenschaft und eine passende Begründung auswählen. Das Spiel prüft beides. Beobachtungen sind virtuelle Eigenschaftskarten, keine realen Versuchsanleitungen. Nach Abgabe wird das Zielelement aufgedeckt. Bei falscher Vorhersage erhalten Teams einen inhaltlichen Hinweis, eine weitere Marke und einen zweiten Versuch. Kein Ausscheiden. Rollen rotieren zwischen Aufträgen.

| Auftrag (Beispieldaten, fachlich vor Bau prüfen) | Vergleich und Kerngedanke | LZ |
|---|---|---|
| Gas für ein fiktives Schutzmodul: Krypton noch ungetestet | Argon als naheliegender Vergleich aus derselben Familie, Brom als nicht gleichwertige Alternative. Eigenschaft „reaktionsträge“ qualitativ vorhersagen. Nicht behaupten, Krypton sei unter allen Bedingungen inert. | 04, 07 |
| Unbekanntes Alkalimetall einordnen | Natrium/Lithium als Verwandte, Magnesium als Gegenvergleich. Typische Reaktionsfreudigkeit qualitativ, keine Durchführung. | 03–05 |
| Unbekannte Halogenkarte klassifizieren | Vergleich von Chlor und Brom mit einem Edelgas; typische Familienmerkmale, keine exakten Aggregatzustände aus Gruppenlage ableiten. | 04, 06 |
| Metall, Halbmetall oder Nichtmetall | Drei unterschiedliche PSE-Positionen und Kartenmerkmale; keine einfache Links-rechts-Regel ohne Ausnahmen. | 03 |
| Fehlende Archivkarte | Eine Eigenschaftsprognose aus einem bewusst vereinfachten Familienarchiv ableiten; Leistung von Mendelejew und Meyer anschließend kurz einordnen. | 08 |
| Zwei ähnliche Elementfamilien unterscheiden | Begründung mit Hauptgruppenlage bzw. Außenelektronen, sofern das schon eingeführt wurde; optionaler Vertiefungsauftrag. | 04, 22 |

Drei aktive Entscheidungen je Auftrag: Vergleich wählen, Prognose auswählen, Begründung auswählen. PSE verfügbar, aber es zeigt nicht die gesuchte Eigenschaft. Die Vollständigkeit des Lehrbuchabgleichs und sechs eindeutige Aufträge müssen vor einer Umsetzung geprüft werden. Keine exakte historische Simulation behaupten. Periodentrends und Ausnahmefälle können nicht als pauschales „Elemente einer Gruppe sind gleich“ gelehrt werden. Erklärungsfeedback unterscheidet Tendenzen und Daten.

**Abnahmekriterien für späteren MVP:** geführtes Beispiel ohne Vorwissen, sechs datengetriebene Aufträge, vier pro Partie nach Wahl der Lehrkraft; drei Rollen, Zweier- und Viererregel; 2D-Oberfläche und Tafel. Test, ob „immer dieselbe Spalte/dasselbe Vergleichselement“ die Aufträge nicht löst; fachlich gleichwertige Begründungen anerkennen; alle drei Rollen liefern relevante Informationen, nicht nur einen Zustimmungs-Tap. Keine Anrechnung auf echte Noten. LZ 03–08, 22 aus dem vorhandenen Pool als Quizvarianten ergänzen. 10–14 Minuten nur Zielschätzung, Messung erforderlich.

## 3. Kernpost und Modellstudio

Kernpost: Claudes Massenzahl-/Neutronenzahl-Einwand ist fachlich richtig. Bei einer Abweichung von A = p + n kann ohne unabhängige Evidenz A oder n falsch sein. Reparaturfälle nur aus einem verlässlichen Referenzbild und einem beschädigten Steckbrief generieren. Beispiel A sieht ein Kernbild mit 8 Protonen und 8 Neutronen; B hat A=16, n=9, ohne zuverlässige p-Angabe. Zusammen ist klar: n=9 muss durch 8 ersetzt werden. A allein sieht keinen beschädigten Wert, B allein kann keine eindeutige Reparatur wählen. Variante: B hat A=17, n=8; dann ist A zu korrigieren. Referenzbild ist ausdrücklich fehlerfrei. Generator prüft bei jedem Fall die vollständige Menge plausibler Reparaturen und die Abhängigkeit von beiden Rollen. Erst als kurzer Zweiermodus mit Das falsche Atom diskutieren; kein paralleles neues Spiel.

Modellstudio: als Reflexionsabschluss in Kernradar vorschlagen (historische Modelle, Grenzen und Anwendungsbereiche). Nur bei nachgewiesener Lücke eigenständiges Spiel. Trennwerk bleibt stärkster Vorschlag für ein weiteres Thema; Gitterbau nach Ionenweiche, Metallrettung mit selbst erspielten Vergleichen statt Tabellenablesen, Polymerwerk braucht echte Konstruktionsentscheidungen.

## 4. Entscheidung

Empfehlung an Max: Elementwerkstatt zuerst; Lernpass mit Code plus optionaler Datei in einem isolierten Prototyp erproben, nicht sofort auf alle Spiele ausrollen. Erst Max' Auswahl, dann gemeinsamer Entwicklungsplan. R-03 und R-14 bleiben Voraussetzungen für den Einsatz mit Lernenden. Keine neuen personenbezogenen Daten erheben.
