# Unabhängige Gesamtprüfung mit Opus

**Datum:** 29.12.2026, 05:09 Uhr (Europe/Berlin) · **Urheber:** Claude (Opus 5.6, eigene Prüfsitzung) · **Bearbeitungsstand:** Version 1 · **Status:** Gutachten abgeschlossen, alle Empfehlungen offen, Entscheidung bei Max

**Auftrag:** Max, 29.12.2026. **Geprüfter Stand:** [`d9958d3`](https://github.com/MaxUhink/PUG-arcade-project/commit/d9958d3). Am Code wurde nichts geändert.

**Kennzeichnung:** **[B]** belegt durch Quelltext, Messung oder eigenen Spiellauf · **[V]** vermutet, also begründete Einschätzung ohne Beleg · **[E]** Empfehlung.

**Reihenfolge:** Das Urteil stand fest, bevor ich frühere Berichte und den KI-Dialog gelesen habe. Abweichungen stehen in [Abschnitt 9](#9--wo-ich-von-früheren-berichten-abweiche). Dieses Gutachten ist nicht R-63. Diese Nummer gehört zur parallelen Prüfung durch Astra.

**Pfade:** `M/` steht für `07_Design/Mockups/`.

## 1 · Gesamturteil

1. Der Ansatz ist tragfähig, aber das Angebot ist zu breit: Drei Teile sind wirklich gute Lernspiele, die übrigen wiederholen sich oder lassen sich ohne Chemie beenden. [B/V]
2. Stark sind Kernradar, Modellstudio und „Das verschwundene Messgerät“, weil dort eine chemische Schlussfolgerung den Spielzug bestimmt. [V]
3. In der Chemie habe ich keinen Fehler gefunden, der eine falsche Vorstellung aufbaut. [B, im Umfang von Abschnitt 8]
4. Das größte didaktische Problem ist das Durchtippen: Sieben Spielmodi hat mein Programm in höchstens rund 55 Sekunden mit wahllosen oder sinnlosen Eingaben beendet. [B]
5. Danach öffnet sich in den Spielen mit Schatzanbindung dieselbe Schatztruhe wie nach einer guten Runde. [B]
6. „Probe X“ in der Labor-Expedition sollte in der jetzigen Form nicht in den Unterricht, Frachtflug, Dock 18 und Funkschatten sollten entfallen. [E]
7. Die Plattform ist technisch solide und sollte bleiben. [B/E]
8. Ob die Spiele Spaß machen, etwas lehren und auf den Schul-iPads laufen, ist völlig offen, denn kein Kind und kein echtes iPad war beteiligt. [B]
9. Die Projektdokumentation ist inzwischen selbst ein Hindernis, sie wächst schneller als das Wissen über die Wirkung. [V]
10. Deshalb zuerst iPad-Test, Klärung mit der Schule und eine Erprobung mit drei Spielen, bis dahin kein neues Spiel. [E]

## 2 · Urteil je Spiel und für die Plattform

| Gegenstand | Urteil [E] | Kurzgrund |
|---|---|---|
| Kernradar | **behalten** | beste Verbindung von Handlung und Erkenntnis |
| Modellstudio | **behalten** | übt Beurteilen von Modellen, Raten trägt nicht |
| Sternenschmiede | **überarbeiten** | gutes Klassenspiel, zu viele Regeln, Solofassung nimmt das Denken ab |
| Schalendreher | **überarbeiten** | „Fünf Aufträge“ zum Hauptmodus machen, „Große Reise“ kürzen |
| Klassenlabor | **zusammenlegen** | als Klassenmodus des Schalendrehers führen, nicht als eigenes Spiel |
| Elementrennen | **überarbeiten** | Grundmodus ist Wahrnehmung, Rätsel-Rennen übt Chemie |
| Atomwerft: Messgerät | **behalten**, als eigenes Spiel | fragt, welche Angaben für einen Schluss reichen |
| Atomwerft: Frachtflug, Dock 18, Funkschatten | **verwerfen** | doppelt oder reines Aufdecken |
| Atomwerft: Freies Dock | **zusammenlegen** | als freie Bauwiese brauchbar, trägt kein eigenes Spiel |
| Periodensystem | **behalten** | gutes Nachschlagewerk, größter Bedarf bei Fotos und Dateigröße |
| Element-Detektiv | **überarbeiten** | Lösung leuchtet nach zwei Fehlern, immer dieselben zehn Fälle |
| Labor-Expedition: Probe X | **verwerfen in dieser Form** | viele Handgriffe, kaum Entscheidungen, Texte ungeprüft |
| Labor-Expedition: Gestörte Blindprobe | **behalten** | hier muss man ein Ergebnis wirklich beurteilen |
| Schatzkammer | **zusammenlegen** | ist ein Quiz mit Codeanzeige, gehört zur Übungsrunde |
| Lernpass | **verwerfen** oder einbauen | deckt 2 von 22 Zielen ab, vierter Weg für Fortschritt |
| Klangprobe | **behalten**, nur intern | Werkzeug, kein Spiel |
| Plattform | **behalten** | stabil und datensparsam, Freigabe und iPad-Test fehlen |

### Begründungen

**Kernradar.** Man schießt, sieht die Ablenkung und schließt auf den Kern. Die eigene Vermutung wird vor der Auflösung festgelegt. Der Raten-Bot des Projekttests kam zum Ende, aber nur auf 430 bis 550 Punkte, der überlegte Lauf auf 1240. [B] Schwächen: nur acht Aufgaben und nur als Einzelspiel. [B]

**Modellstudio.** Wahllos kam ich nur in Saal 1 oder 2. Die Projektsimulation nennt für zufälliges Spiel 3,11 von 9 Sternen und 1,27 von 5 zufriedenen Gästen. [B] Es ist das einzige Spiel, in dem eine Gruppe Argumente braucht. Beim zweiten Durchgang sind die Lösungen allerdings bekannt. [V]

**Sternenschmiede.** Mit vier Browsern entstand durch wahlloses Tippen kein einziges Atom, das ist gut. [B] Mit drei Helfern erledigen diese ihre Teile in etwa 11 Sekunden und sagen die Lösung an, etwa „Fertig: 14 Protonen“ (`M/Sternenschmiede.html:5277`). Für das Kind bleiben eine Begründung mit drei Möglichkeiten und eine Subtraktion. [B] Das Zusammenspiel von Karten, Pulten, Prüfung, Störfall und Quiz ist für eine erste Runde vermutlich zu viel. [V]

**Schalendreher.** In der „Großen Reise“ kann man nicht scheitern: Fehlschüsse kosten nur Punkte und Serie. Mein Programm erreichte Argon in zwei von zwei Läufen in unter 55 Sekunden, mit 360 und 390 statt 1250 Punkten. [B] Chemisch entschieden wird nur zweimal bei „Neue Schale“ und dreimal beim Platz im Periodensystem. Der Rest ist Zielen. [B] In „Fünf Aufträge“ blieb dasselbe Programm beim ersten Auftrag stehen, weil man selbst entscheiden muss, wann das Atom fertig ist. [B] Das ist das bessere Spiel.

**Klassenlabor.** Fünf Browser schafften wahllos 0 von 18 Feldern. [B] Die Klasse füllt gemeinsam eine Tafel, jeder arbeitet aber für sich. Echte Zusammenarbeit ist das kaum. [V]

**Elementrennen.** Im Grundmodus sieht man laut Spiel immer, was noch fehlt. Man sammelt also nach Anzeige. Blind dauerte es 385 Sekunden mit 32 Fehlgriffen, mit Plan 163 bis 209 Sekunden, geschafft wurden beide Male alle neun Etappen. [B, Projekttest] Rätsel- und Profi-Rennen verlangen eine Rechnung. Die Teilchenwaage ist gelungen. Als unterhaltsamer Einstieg kann der Grundmodus kurz bleiben. [E]

**Atomwerft.** Fünf Teilspiele ohne gemeinsame Idee. Frachtflug wiederholt das Elementrennen, Dock 18 den Schalendreher, Funkschatten ist ein Merkspiel. Wahllos beendet nach 3,4, 15,7 und 52 Sekunden. [B] Das Messgerät ragt heraus: Man muss erkennen, ob vorhandene Zahlen reichen. Es lässt sich allerdings auch blind in 6,3 Sekunden beenden, dann mit 4 von 27 Strom. Der Projekttest nennt für Raten 6,5, für „alles messen“ 16 und für kluges Spiel 27. [B] Die Punkte unterscheiden also gut, das Ende nicht.

**Periodensystem und Detektiv.** Die Karte ist sauber und nützlich. Im Detektiv leuchtet nach dem zweiten Fehler die Lösung (`M/Periodensystem.html:1031`). Mein Programm war in drei von drei Läufen in rund 55 Sekunden bei Fall 10. [B] Es fehlen Fotos zu Kalium, Indium und Cäsium. [B] Kalium ist wichtig, weil es bei den Alkalimetallen vorkommt.

**Labor-Expedition.** Mit „xx“ in jedem Textfeld (Frage, Vermutung, fünf Beobachtungen, Begründung) war Probe X nach 49 Tipps und 16 Sekunden fertig. Danach stand dort „Fünf Beobachtungen, ein eigener Forschungsbericht. Zuordnung stimmt“ und es gab einen Nachweis. [B] Die Zuordnung war aus drei Möglichkeiten geraten, ein zweiter Vergleich ist erlaubt. Freitext lässt sich ohne Lehrkraft kaum prüfen. Das Spiel darf dann aber kein Lob dafür ausgeben. Die Technik taugt für eine bessere Mission, etwa das geplante R-60. [E]

**Schatzkammer und Lernpass.** Schatzcode, Solospeicher, Lernpass und PDF sind vier Wege, Fortschritt festzuhalten. Das ist für Kinder und Lehrkraft verwirrend. [V] Ein Weg genügt: PDF für die Lehrkraft, Code für das Kind. [E]

**Plattform.** Im Lasttest mit 60 Verbindungen wurden alle 1200 Antworten gezählt, 99 % kamen in unter 9,4 ms zurück (lokal, ohne WLAN). [B] Raumcode, Drosselung, Herkunftsprüfung und Größengrenze sind vorhanden. [B] Verbesserungsbedarf steht in Abschnitt 3.

### Passung zum Kernlehrplan

Maßstab ist der Kernlehrplan Naturwissenschaften für die Gesamtschule NRW (Heft 3108, 2011), Inhaltsfeld „Elemente und ihre Ordnung“ ([offizielle Fassung](https://www.schulentwicklung.nrw.de/lehrplaene/upload/klp_SI/GE/NW/GE_NW_Bio_Che_Phy_Endfassung.pdf)). Eine neuere Fassung für die Gesamtschule habe ich bei der Suche nicht gefunden.

| Erwartung | Stand | |
|---|---|---|
| Aufbau des Periodensystems, Informationen entnehmen | gut abgedeckt | [B] |
| Kern-Hülle- und Schalenmodell | gut abgedeckt | [B] |
| Atommodelle vergleichen und beurteilen | stark, Modellstudio | [B] |
| Alkalimetalle und Halogene an ihren Eigenschaften erkennen | nur Detektiv, Karten und Quiz | [B] |
| **Reaktion eines Alkalimetalls mit Wasser** | nur Text und Quiz, keine Spielhandlung | [B] |
| Eigenschaften aus der Stellung im Periodensystem erklären | schwach, meist Zuordnung | [V] |
| Entstehung der Elemente in Sternen | nur kurzer Zusatztext (`M/Sternenschmiede.html:5403`) | [B] |

Isotope sind im Projekt bewusst nur Randthema ([E-002](../08_Entscheidungen/E-002-lernzielkontrolle.md)). Das Messgerät braucht sie trotzdem, weil seine offenen Aufgaben auf verschiedenen Atomsorten desselben Elements beruhen (`M/Atomwerft.html:1119`). Das ist fachlich richtig, sollte aber vorher kurz eingeführt werden. [E]

## 3 · Fehler, nach Schwere

### Hoch: vor einem Einsatz klären

| Nr. | Befund | Beleg |
|---|---|---|
| H1 | **Freigaben fehlen.** Das Schullogo ist öffentlich verwendet, die Erlaubnis dafür ist laut Projektunterlagen gesondert zu klären. Vornamen und IP-Adressen werden verarbeitet. | [R-14](../05_Projektplanung/ROADMAP.md) offen · [Vorlage](2026-12-29_entscheidungsvorlage-schule.md) · [B] |
| H2 | **Kein Nachweis auf Zielgeräten.** Alle Tests laufen in Chromium. Safari verhält sich bei Ton, Speicher und 3D anders. | [R-03](../05_Projektplanung/ROADMAP.md) offen, `.github/workflows` installiert nur Chromium · [B] |
| H3 | **Sieben Modi sind ohne Chemie zu beenden.** | Abschnitt 2, Messungen in Abschnitt 8 · [B] |

### Mittel

| Nr. | Befund | Beleg |
|---|---|---|
| M1 | Labor nimmt jeden nicht leeren Text an und lobt danach den Forschungsbericht. | `M/LaborExpedition/labor-regeln.js:93` und `:101` · eigener Lauf · [B] |
| M2 | Der Text vor Quizfrage 1 verrät die Antwort auf Frage 2: „je ein Außenelektron“. | `M/LaborExpedition/labor.js:148`, Frage in `labor-regeln.js:22` · [B] |
| M3 | Klassenübersicht ist fälschbar: Der Server übernimmt „richtig“ und Steine vom Gerät. Ein Skript stand mit 15 von 15 und 8 Steinen da, ohne zu spielen. Kein Problem als Spielanzeige, aber nicht als Leistungsnachweis brauchbar. | `M/plattform/server.mjs:285` und `:286` · eigener Lauf · [B] |
| M4 | Kontrollfragen sind den Übungen zu ähnlich. K-20 und P-20a unterscheiden sich nur in einer Zahl und den Antworten (Textähnlichkeit bis 0,99). Jede der 22 hat einen nahen Zwilling. Gemessen wird damit vor allem das Verfahren, kaum Übertragung. 16 leicht, 5 mittel, 1 anspruchsvoll. | [Themendatei](../09_Quizfragen/chemie-8_atombau-periodensystem.md) Zeilen 246/366 und 280/369 · [B], Deutung [V] |
| M5 | Schatztruhe belohnt jedes Ende gleich. Das ist gewollt (AGENTS.md Nr. 33), macht zusammen mit H3 das Durchtippen aber lohnend. | `M/gemeinsam/bausteine.js:193` · [B], Wirkung [V] |
| M6 | Jeder Aufruf lädt alles neu, weil `no-cache` ohne ETag oder Änderungsdatum gesendet wird. Komprimiert 236 bis 290 KB je Spiel, Sternenschmiede 416 KB, Periodensystem 1078 KB. Bei 30 Geräten sind das beim Periodensystem rund 32 MB. | `M/plattform/server.mjs:125` und `:148` · gemessen · [B] |
| M7 | Solo mit Helfern sagt Lösungen an. | `M/Sternenschmiede.html:5277` bis `:5283` · [B] |

### Niedrig

| Nr. | Befund | Beleg |
|---|---|---|
| N1 | Klassenlabor-Tafel der Lehrkraft nummeriert Hauptgruppen 1 bis 8, die Spiele I bis VIII. | `M/plattform/public/lehrkraft.js:74`, `M/Schalendreher.html:1008` · [B] |
| N2 | Klassenspiele brauchen zwei Startklicks (Spiel, dann Runde). | eigener Lauf · [B] |
| N3 | Bricht ein Browsertest früh ab, bleiben Testserver stehen und belegen feste Ports. Beim nächsten Lauf scheitern dann gesunde Tests. So geschehen bei Crew, Klassenlabor und Modellstudio. | `M/plattform/test-crew.mjs:8`, der Server startet vor dem Browser und außerhalb von `finally` · [B] |
| N4 | Farbe und Ton einer Rückmeldung hängen von deutschen Wörtern im Text ab („Halt“, „Stimmt“, „fertig“). Eine Umformulierung kann unbemerkt die Bedeutung ändern. | `M/gemeinsam/bausteine.js:124` · [B], Risiko [V] |
| N5 | Fotos fehlen: Kalium, Indium, Cäsium. | `M/Periodensystem.html:983` · [B] |
| N6 | Kaltstart online 12,6 Sekunden, danach 0,7 bis 1,0. Einzelne Messung. | [B] |
| N7 | PDF-Nachweis enthält Seitenbilder statt Text. Er ist damit schlecht zugänglich und, wie im Projekt bekannt, kein sicherer Beleg. | `M/gemeinsam/nachweis.js` · [B] |
| N8 | In der Spielform „einzeln“ zeigt die Klassenansicht jeden Vornamen mit Steinstand. Klasse und Teams zeigen nur Summen oder Durchschnitt, das ist die bessere Lösung für alle Formen. | `M/plattform/public/lehrkraft.js:99` · [B], Vorschlag [E] |

**Kein Befund:** JavaScript-Fehler oder Abstürze traten in 16 Sitzungen mit zufälligen Tipps nicht auf, ebenso keine waagerechten Überläufe in 1080 × 810 und 810 × 1080. Im Fragenpool ist die richtige Antwort nur in 20 von 136 Fällen eindeutig die längste (Zufall wären 34), bei den Kontrollfragen nie. Die Positionen sind gleichmäßig verteilt. [B]

## 4 · Dopplungen und Aufräumbedarf

Löschen nur nach Zustimmung von Max. Alles in diesem Abschnitt ist Befund [B] mit Vorschlag [E].

**Spielinhalt**
- Bauteile eines Atoms zusammenstellen: Elementrennen, Frachtflug, Freies Dock, Sternenschmiede.
- Schalen füllen: Schalendreher, Klassenlabor, Dock 18, Sternenschmiede.
- Fortschritt: Schatzcode, Solospeicher, Lernpass, PDF.

**Veraltete oder widersprüchliche Texte**

| Datei | Problem |
|---|---|
| `05_Projektplanung/README.md:19` | „Vier Lernspiele spielbar, ein echtes Klassenspiel fehlt“ stimmt nicht mehr |
| `M/plattform/README.md:3` | „noch nicht online“, obwohl der Dienst seit 26.12. läuft |
| `09_Quizfragen/README.md:46` | „mindestens drei Poolfragen“, die Themendatei Zeile 15 verlangt sechs |
| `09_Quizfragen/README.md:77`, `:78` | nennt Labor 0.4 und Elementrennen v5, beides überholt |
| `08_Entscheidungen/E-002-lernzielkontrolle.md` | mehrere Schichten, von denen spätere frühere aufheben. Eine kurze gültige Fassung voranstellen |
| `AGENTS.md:10` | „nicht das Code-Repository“, tatsächlich liegt der gesamte laufende Code hier (R-16) |
| `M/README.md`, `M/plattform/README.md` | gewachsene Änderungsprotokolle statt Beschreibungen |

**Dateien ohne erkennbaren Nutzen**
- `07_Design/Assets/kunst/__pycache__/werkstatt.cpython-313.pyc`, automatisch erzeugt.
- `M/2026-12-25_elementrennen-v01.html`, `.png` und `-v02.html`, dazu die `v01`-Skizzen vom 25.12. und `Atomwerft-Vorschau.svg`. In ein Archiv oder nur im Git-Verlauf behalten.
- `05_Projektplanung/2026-12-27_nachtrunden.md`, abgesagt.

**Regeln.** AGENTS.md (35 KB), KI-Dialog (164 KB) und Roadmap (48 KB) sind zusammen 247 KB, die vor jeder Aufgabe zu lesen oder zu prüfen sind. Vorschlag:
1. AGENTS.md auf etwa zwei Seiten Grundregeln kürzen, Themenregeln in eigene Dateien.
2. KI-Dialog monatlich archivieren, nur Offenes bleibt vorn.
3. Roadmap: Verlauf und Umgesetztes auslagern.
4. Nr. 33 (Schatz fürs Beenden) und Nr. 35 (PDF in jedem Spiel) überdenken. Ein PDF nach einem Zwei-Minuten-Spiel nützt vermutlich niemandem. [V]
5. Nr. 32 (jedes Lernziel durch ein Spiel eingeführt) lockern. Sie erzeugt Spiele um der Vollständigkeit willen. Manches lehrt ein Lehrerversuch besser, etwa Natrium in Wasser. [V]

**Technik.** Gemeinsamer Code wird in jede HTML-Datei hineinkopiert. Das hält Einzeldateien lauffähig, zieht jede gemeinsame Änderung aber durch bis zu neun Dateien. Für Prototypen vertretbar, für den Dauerbetrieb nicht. [E]

## 5 · Optimierungen

Aufwand: klein = bis zu einer kurzen KI-Sitzung, mittel = eine ganze, groß = mehrere. Alles [E].

| Rang | Maßnahme | Nutzen | Aufwand |
|---|---|---|---|
| 1 | **Mindestleistung statt bloßem Ende.** Truhe und „geschafft“ erst nach einer selbst gelösten Schlüsselaufgabe. Wer scheitert, bekommt Hilfe und einen neuen Versuch, keine Strafe. | schließt H3 und M5 | mittel |
| 2 | **Durchtipp-Test** je Modus in die Testreihe: Ein wahlloser Spieler darf nicht fertig werden. | verhindert Rückfälle | mittel |
| 3 | Atomwerft auf Messgerät reduzieren | weniger Auswahl, klarer Kern | klein |
| 4 | Schalendreher startet mit „Fünf Aufträge“, Reise als kurzes Aufwärmen | mehr Denken, weniger Zielen | klein |
| 5 | Labor: Lob nur für Geprüftes. Beobachtung aus Farbfeldern wählen, Freitext als Notiz. Quizhinweis M2 entfernen | ehrliche Rückmeldung | klein bis mittel |
| 6 | Sternenschmiede: Helfer machen gelegentlich Fehler, die das Kind finden muss | Solo wird zur Denkaufgabe | mittel |
| 7 | Detektiv: nach zwei Fehlern Merkmal statt Lösung zeigen, Fälle zufällig aus größerem Vorrat | Wiederspielreiz | mittel |
| 8 | ETag senden, Bilder des Periodensystems erst bei Bedarf laden | entlastet Schul-WLAN | klein, Nachladen mittel |
| 9 | Fünf bis sechs Kontrollfragen durch Aufgaben mit neuer Darstellung ersetzen, z. B. fehlerhaftes Schalenbild | misst Verstehen | mittel, Entscheidung Fachkonferenz |
| 10 | Testserver in jedem Fall beenden, freie Ports verwenden, WebKit in GitHub Actions ergänzen | verlässlichere Tests. WebKit ersetzt kein iPad | klein |

## 6 · Erweiterungen

Erst nach der ersten Erprobung. Abgeglichen mit `02_Ideensammlung/` und `03_Spielkonzepte/`, dort habe ich diese Vorschläge nicht gefunden. Alles [E].

**A · Klassenstreuung, Klassenmodus für Kernradar.** Alle iPads beschießen denselben verborgenen Kern, jedes Kind hat nur drei Schüsse. Erst die gemeinsame Tafel zeigt genug Spuren. Danach legt jedes Team seine Vermutung fest. *Lernziel:* aus vielen Messungen auf den Kern schließen. *Reiz:* Niemand kann es allein lösen. *Dauer:* 8 Minuten. *Aufwand:* mittel.

**B · Sternküche, Zusatzmodus der Sternenschmiede.** Teams verschmelzen Kerne und müssen vorhersagen, welches Element entsteht, etwa drei Heliumkerne zu Kohlenstoff (3 · 2 = 6 Protonen). Bei Eisen endet der Ofen. *Lernziel:* Protonenzahl bestimmt das Element, dazu die Lücke „Entstehung der Elemente“ im Lehrplan. *Modellgrenze:* vereinfachte Reaktionswege, Energie nur qualitativ. *Dauer:* 10 Minuten. *Aufwand:* mittel.

**C · Gesprächskarte nach der Runde.** Die Tafel zeigt der Lehrkraft den häufigsten Irrtum der Klasse ohne Namen und eine passende Frage. *Nutzen:* verbindet Spiel und Unterricht. *Aufwand:* mittel. Dafür müssten die Spiele Fehlerarten melden, das ist beim Datenschutz mitzuklären.

**Bereits geplant und mein Favorit nach der Erprobung:** R-60 zu den Alkalimetallen. Der Schwerpunkt sollte auf Natrium und Kalium mit Wasser liegen, mit Vorhersage aus der Stellung im Periodensystem. Das schließt die wichtigste Lücke im Lehrplan. Es ist keine neue Idee von mir.

## 7 · Nächste Schritte und offene Fragen

**Reihenfolge [E]**
1. Max: iPad-Kurztest (R-03) mit Kernradar, Modellstudio und Sternenschmiede.
2. Max: Logo, Vornamen und Hosting mit der Schule klären (R-14).
3. KI: M1, M2, N1 und N3 beheben. Das ändert keine Konzepte.
4. Max entscheidet über den kleineren Spielekatalog aus Abschnitt 2.
5. KI: Mindestleistung und Durchtipp-Test für die verbleibenden Spiele.
6. Probe mit vier bis sechs Lernenden, danach eine Klasse. Vorher und nachher drei gleichartige Aufgaben auf Papier, dazu die Frage „Noch eine Runde?“.
7. Erst dann R-60 oder eine Erweiterung.

**Offene Fragen an Max**
1. Sollen Frachtflug, Dock 18 und Funkschatten entfallen? Ich empfehle ja.
2. Darf die Schatztruhe eine gelöste Schlüsselaufgabe verlangen? Das ändert AGENTS.md Nr. 33. Ich empfehle ja.
3. Soll „Probe X“ ruhen, bis das Labor überarbeitet ist? Ich empfehle ja.
4. Soll die Lernzielkontrolle auch Übertragung prüfen oder bewusst nur das Geübte?
5. Unter welcher Lizenz soll der Code stehen? Bisher fehlt eine Lizenzdatei. Ohne sie dürfen andere ihn im Zweifel nicht nutzen, für Bilder mit CC BY-SA gelten eigene Bedingungen.
6. Ist eine Nachfolge oder zweite betreuende Person vorgesehen, falls die Plattform in den Schulbetrieb geht?

## 8 · Prüfabdeckung

**Vollständig**
- Inventar der 303 versionierten Dateien.
- Quelltext aller Spiele, gemeinsamen Regelmodule, Server und Plattformseiten, ohne eingebettete Base64-Daten und Fremdbibliotheken.
- Alle 168 Quizfragen, AGENTS.md, Entscheidungen E-001 bis E-007.
- `npm run test:all`: 50 von 53 bestanden, die drei übrigen nach Beenden der hängengebliebenen Testserver (N3) einzeln bestanden. Lasttest mit 60 Verbindungen bestanden.

**Teilweise**
- Eigene Spielläufe: alle neun Spiele und die Plattformseiten geöffnet, wahllos bespielt und teils gezielt mit falschen Eingaben. Gespielt hat ein Programm, kein Mensch. Nicht jeder Modus lief bis zum Ende. Punktzahlen für gutes Spiel stammen überwiegend aus den Projekttests.
- Einige ältere Ideen und Konzepte, frühere Prüfberichte, KI-Dialog vor KI-099, Stylesheets, Ton- und 3D-Module, Bildskripte und Testcode: überflogen oder in Auszügen.
- Kernlehrplan: Chemieteil gelesen, die offizielle PDF online nur in Teilen abrufbar.
- Bilder: angesehen. Lizenzen nicht einzeln bei Wikimedia nachgeprüft, dazu gibt es [R-56](2026-12-28_r56-gemini-gegenpruefung.md).
- Online-Dienst: nur Erreichbarkeit und Ladezeit.

**Nicht geprüft**
- Echtes iPad, Safari, VoiceOver, Schulnetz, echte Lernende, Unterricht, tatsächliche Spieldauer.
- Rechtliche Bewertung von Datenschutz, Logo und Lizenzen.
- Import in Quiz Academy. Ustinov-Rennen 3D, weil es in einem anderen Repository liegt.

**Umgebung:** Node 22, Chromium 159. Die von Playwright erwartete Browserfassung fehlte, ich habe die vorhandene neuere benutzt.

**Messungen beim wahllosen Spiel**

| Modus | Ergebnis |
|---|---|
| Frachtflug | Ende nach 3,4 s und 29 Tipps, 3 von 6 Sternen |
| Messgerät | Ende nach 6,3 s, 4 von 27 Strom |
| Dock 18 | Ende nach 15,7 s, 0 von 8 Sternen |
| Probe X mit „xx“ | Ende nach 16 s und 49 Tipps, Zuordnung geraten |
| Funkschatten | Ende nach 52 s, 142 Versuche für 6 Paare |
| Element-Detektiv | Fall 10 von 10 nach rund 55 s, drei von drei Läufen |
| Große Reise | Argon in unter 55 s, zwei von zwei Läufen |
| Fünf Aufträge, Modellstudio, Sternenschmiede, Klassenlabor | nach 55 s nicht am Ende |

Das Programm tippt viel schneller als ein Kind. Die Zeiten zeigen nur, dass Durchtippen möglich ist, nicht wie lange ein Kind dafür braucht.

## 9 · Wo ich von früheren Berichten abweiche

Verglichen vor allem mit der [Gesamtprüfung vom 28.12.](2026-12-28_fable-gesamtpruefung.md), [R-33](2026-12-27_r33-kritische-gesamtpruefung.md), [R-56](2026-12-28_r56-gemini-gegenpruefung.md) und [R-61](2026-12-29_r61-gegenpruefung-lernweg-schule.md).

**Gleiches Urteil:** Chemie weitgehend sauber, Kernradar und Modellstudio stark, Atomwerft schwach, iPad und Freigabe zuerst, Dokumente zu schwer.

| Frühere Aussage | Meine Abweichung |
|---|---|
| R-33: Schalendreher „stark, Falsches Denken verändert das Ergebnis“ | Gilt für „Fünf Aufträge“. Die „Große Reise“ endet auch ohne Denken. [B] |
| R-33: Labor „stark im Konzept“, Satzbausteine lösten die zähe Bedienung | Das Kernproblem ist nicht die Bedienung. Nichts Geschriebenes wird geprüft, das Lob ist unverdient. [B] |
| R-33: Vorschlag, den Frachtflug zum echten Flug auszubauen | Nicht ausbauen, streichen. Das Elementrennen erfüllt diesen Zweck. [E] |
| Bericht 28.12.: Beim Messgerät hilft Raten kaum | Stimmt für die Punkte, nicht für das Beenden. [B] |
| Bericht 28.12.: Baustopp und Erprobung | Einverstanden, reicht aber nicht. Schwache Teile sollten vor der Erprobung raus, sonst kostet jeder weitere Test und jede Pflege doppelt. [E] |
| R-56: keine wortgleichen Überschneidungen zwischen Übung und Kontrolle | Richtig, beruhigt mich aber nicht. Fast gleiche Fragen mit anderer Zahl prüfen kaum Übertragung. [B/V] |
| AGENTS.md Nr. 32: Lernziele vollständig durch Spiele eingeführt | „Eingeführt“ heißt bei einigen Zielen nur Karte, Text oder Quiz. Die Alkalimetall-Reaktion ist das deutlichste Beispiel. [B] |
| R-61: Lernweg beibehalten | Einverstanden mit der Reihenfolge, mit weniger Stationen. [E] |

Dass sich das Quiz durchklicken lässt und die Truhe jedes Ende belohnt, stand schon im Bericht vom 28.12. Das Quiz ist seither verbessert (R-54, R-55).

Neu gegenüber den früheren Berichten, soweit ich sie gelesen habe: gemessene Durchtipp-Läufe, Labor mit sinnlosem Text, hängenbleibende Testserver, übernommene Punktstände vom Gerät und die Lücke „Entstehung der Elemente“.
