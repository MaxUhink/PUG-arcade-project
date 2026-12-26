# R-28 · Modellstudio: unabhängige Gegenprüfung

**26.12.2026 · 17:37 Uhr (Europe/Berlin) · ChatGPT · Version 1 · Prüfbericht zu KI-060**  
Geprüfter Ausgangsstand: `7908891aaf994994f7c8d7acb1617869b2736abe`, darunter Claudes Commit `65f05519a82aa6e3e58af9518b2520a57093a925`.  
[Konzept](../03_Spielkonzepte/Modellstudio.md) · [Mockup](../07_Design/Mockups/Modellstudio.html) · [Regeln](../07_Design/Mockups/gemeinsam/modellstudio-regeln.mjs) · [PR #21](https://github.com/MaxUhink/PUG-arcade-project/pull/21). Keine Live-Bereitstellung.

## Ergebnis

**Als technischer Prototyp überzeugend.** Modellstudio unterscheidet sich jetzt sinnvoll von Kernradar: arbeitsteilige Modellvorhersage, Versuchswahl, Abgleich und Modellbau. Das ist eine eigene Erkenntnismechanik und nicht nur ein weiteres Quiz. Max' Auswahl wird respektiert. Drei Rollen in einem Team machen Kommunikation notwendig; die Erstaufteilung erzeugt möglichst Zweier- und Dreiergruppen. Ob die Aufgaben Menschen Spaß machen, ob ein Kind ohne Vorwissen die fachliche Erklärung tatsächlich versteht und ob 12–15 Minuten reichen, ist nicht geprüft.

### Reproduzierte technische Fehler und Korrekturen

| Gegenprobe im Ausgangsstand | Ergebnis | Korrektur PR #21 |
|---|---|---|
| 20 Minuten plus 1 ms vergehen lassen | Runde blieb aktiv | 15 aktive Klassenminuten, danach gemeinsamer Zwischenstand ohne Scheitern. Lehrkraftpause bleibt ausgenommen; reale Gesamtzeit inklusive Pause messen. |
| Team 1 vollständig entfernen, Team 2 auf fünf Personen auffüllen, erneut beitreten | Zwei Teams bekamen die Nr. 2 | Eindeutige fortlaufende IDs für neu entstehende Teams; Bestandsnummern bleiben erhalten. |
| In einem Schaubild eine Quizmeldung mit alter oder fehlender Schrittkennung schicken | Tipp wurde unberechtigt gutgeschrieben | Server prüft aktuelle Schrittkennung; Client prüft ursprünglichen Quizschritt und aktive Partie. Keine Behauptung, dass ein freiwilliges Quiz manipulationssicher ist. |
| Solospiel nach 5 Besuchen abschließen, „Noch mehr Besuch“ drücken | Schaltfläche konnte nicht funktionieren (Partie bereits beendet). Ein früh fertiges Klassenteam konnte dagegen die Klasse länger aufhalten | Solo startet bewusst einen neuen Besuchertag über das Menü/den Ergebnisbildschirm; im Klassenspiel bleibt der fertige Stand bis zur nächsten Lehrkraft-Runde stehen. |
| Neue Person erst nach Rundenende beitreten lassen | Kein individueller Spielzustand; Ansicht leer | Expliziter Hinweis, auf die nächste Lehrkraftrunde zu warten. |

Die Eingriffe betreffen die Spieltechnik. Die eigentliche fachliche Rätselstruktur wurde nicht geändert. Inline-Regeln und Serverdatei wurden synchronisiert. Die Klassenzeitbegrenzung gilt wie in den anderen Gruppenspielen auch für Wartezeit innerhalb der Runde; keine individuellen Quiz-Zeitpunkte oder Strafpunkte für langsames Lesen. Im lokalen Solomodus läuft der aktive Timer nicht bei geöffnetem Dialog (Quizlesen), weshalb die reale Gesamtdauer weiterhin zu messen ist.

## 1. Modellvorhersagen (KI-060)

Fachliche Grundlage: Blickpunkt Chemie, Kapitel 8, Buchseiten 216–217 (Thomson, Rutherford, Streuversuch), 218 (Größenordnung), 222–225 (Hüllen-/Schalenmodell und gegebenenfalls Ionisierungsenergien als Material zur Vertiefung). Keine Abbildungen oder Buchtexte übernommen.

| Versuch | Urteil | Präzisierung vor Einsatz |
|---|---|---|
| Masse im geschlossenen Gefäß | als gemeinsame Vorhersage im chemischen Unterricht geeignet | auf gewöhnliche chemische Reaktion und geschlossenes System begrenzen; Dalton reicht als Modell für die Neuordnung |
| Neutralität | als nicht unterscheidender Versuch passend | ausdrücklich neutrale Atome; keine Aussage über das Innere aus dem bloßen Nachweis der Neutralität |
| Gasröhre | geeignet als Hinweis auf negativ geladene Bestandteile; widerlegt Unteilbarkeit im Dalton-Modell | Kathodenstrahl/Elektronen in didaktischer Vereinfachung; bloße Ablenkung allein zeigt Ladungsvorzeichen, Verhältnis von Ladung und Masse erfordert zusätzliche Messungen. Profi-Wissen liefert diese Einordnung. |
| Goldfolie | geeignet zur Unterscheidung von verteilt angenommener Ladung und konzentriertem Kern, entsprechend Buch | „Nichts kommt durch die Folie“ ist keine aus Daltons Kugelmodell ableitbare quantitative Streuvorhersage (im heutigen Angebot nicht benutzt). Besser „Das Modell hat keine Aussage zur inneren Ladungsverteilung“. Thomson erwartet im vereinfachten Vergleich überwiegend kleine Ablenkungen; große Ablenkung ist die entscheidende Beobachtung. |
| Elektronen schrittweise abtrennen | starke Sprünge bei Natrium stützen die Schalenstruktur qualitativ | Ein ungegliedertes Kern-Hülle-Modell sagt **nicht von sich aus** voraus, dass die Energie immer nur wenig steigt. Es kann die charakteristischen Sprünge ohne weitere Annahmen nicht erklären. Das Schalenmodell ergänzt das frühere Modell; die Existenz des Kerns wird dadurch nicht widerlegt. Nicht als Beweis klassischer Kreisbahnen oder exakter Energiewertvorhersage ausgeben. |

Die gerundeten Natrium-Daten im Canvas sind mit [NIST Atomic Spectra Database, Natrium, Ionisierungsenergien](https://physics.nist.gov/cgi-bin/ASD/ie.pl?spectra=Na&units=1) vereinbar; 208 statt etwa 208,5 eV ist eine geringfügige Näherung. Die deutlichsten Sprünge liegen vom 1. zum 2. und vom 9. zum 10. Ablösen (Verhältnisse etwa 9,2 und 4,9). Die logarithmische Darstellung ist gekennzeichnet. Bei älteren iPads und bei Einführungsniveau prüfen, ob der Unterschied „mehr Energie“ statt „schwerere Elektronen“ verständlich ist. Empfehlung: Achse/Legende „Benötigte Energie“, keine unnötigen Maßzahlen. Die historische Zahl 1/8000 bezieht sich auf Platin unter speziellen Versuchsbedingungen, wie die [Originalarbeit von Geiger/Marsden 1909](https://www.ub.edu/hcub/hfq/sites/default/files/GEIGER-MARD.pdf) und [Folgearbeit 1913](https://grundpraktikum.physik.uni-saarland.de/gpalt/Anleitungen/Ergaenzungen/J1_Papers/Rutherford%20-%20Geiger_Marsden.pdf) angeben. Nicht mit der Goldfolienangabe des Buchs (S. 217, etwa 1/10.000) gleichsetzen. Im Spiel steht „bei einer Metallfolie“; besser „bei Platin in einem bestimmten Versuch“. Die Animation kennzeichnet die starke Überhöhung der seltenen Ereignisse.

Die als Forscher-Notizen dargestellten Sätze sind erkennbar pädagogisch verfasste Zusammenfassungen, aber in Anführungszeichen. Bitte ausdrücklich „fiktive Notiz, vereinfacht nach dem Modell“ schreiben, damit kein authentisches historisches Zitat suggeriert wird.

## 2. 20 Besucherkarten vollständig geprüft

Die Zuordnung ist insgesamt plausibel **als vereinfachte vierstufige Spielkonvention**: gesucht ist das einfachste unter den vier angebotenen Modellen, nicht das einzig mögliche wissenschaftliche Modell. Aussagen ohne Innere-Struktur-Anforderung können auch durch andere Teilchenmodelle erklärt werden. In 500 algorithmisch generierten Besuchen wurden alle 20 Karten und alle vier Modellstufen erreicht, je drei verschiedene Karten; Höchststufenregel immer erfüllt. Das prüft den Generator, nicht die didaktische Richtigkeit.

| Karte | kleinste Stufe | Fachliche Empfehlung |
|---|---:|---|
| 0-0 | Kugel | Masse bei chemischer Reaktion im geschlossenen System |
| 0-1 | Kugel | Gleiche Atomsorte bei reinem Gold statt absolut identische Teilchen behaupten |
| 0-2 | Kugel | Kompression über Abstände zwischen Gasteilchen; korrekt als Teilchenmodell |
| 0-3 | Kugel | Physikalisches Schmelzen: Teilchen bleiben erhalten, Beweglichkeit steigt |
| 0-4 | Kugel | Neuordnung bei gewöhnlichen chemischen Reaktionen; passt |
| 1-0 | Rosinenkuchen | Elektronen als abtrennbare Bestandteile; passt |
| 1-1 | Rosinenkuchen | Elektronenübertragung beim Reiben; als einfaches Ladungsmodell passend |
| 1-2 | Rosinenkuchen | Positive und negative Ladungen im Atom; passt |
| 1-3 | Rosinenkuchen | Elektronen viel leichter als Gesamtatom; passt |
| 1-4 | Rosinenkuchen | ausdrücklich neutrales Atom, Ladungen gleichen sich aus |
| 2-0 | Kern-Hülle | Masse vorwiegend im Kern; passt |
| 2-1 | Kern-Hülle | seltene Rückstreuung; qualitative Erklärung passt |
| 2-2 | Kern-Hülle | große Hülle gegenüber sehr kleinem Kern; „leer“ als Modellvereinfachung |
| 2-3 | Kern-Hülle | konzentrierte positive Ladung; passt |
| 2-4 | Kern-Hülle | Größenordnung etwa 1:100.000 laut Buch; nicht als universeller exakter Faktor |
| 3-0 | Schalen | Sprung bei Natrium deutet auf unterschiedliche Bindungsenergien; qualitative Schalenstruktur |
| 3-1 | Schalen | Lithium/Natrium je ein Außenelektron. Begründung „Ohne Schalen gibt es kein außen“ ungenau: Schalen machen Außenelektronenzahl explizit |
| 3-2 | Schalen | drei besetzte Schalen ↔ Periode 3, für Chlors neutrales Grundzustandsatom passend |
| 3-3 | Schalen | volle Außenschale von Neon, typische Reaktionsträgheit; passt |
| 3-4 | Schalen | Magnesium im neutralen Grundzustand 2–8–2; passt |

### Einfache Sprache

Die Schalterfunktion und die regulären einfachen Fassungen für Instruktionen, mehrere Gerätebeschreibungen, Modellgrenzen und Fehlerrückmeldungen sind vorhanden. **Alle 20 Besucherkarten einschließlich ihrer Begründungen liegen jedoch nur als unübersetzte Zeichenketten vor** (`KARTE`, keine `T()`-Fassung). Gerade dieser zentrale Teil muss differenziert werden. Auch Label wie „logarithmisch“, „Vorhersage“ und „neutral“ brauchen Erklärung, sofern sie im einfachen Modus sichtbar sind. Beispiel Karte 3-0: „Natrium hat 11 Elektronen. Das erste kann man leicht entfernen. Für das zweite braucht man viel mehr Energie.“ Begründung: „Das erste sitzt allein in der äußeren Schale.“ Bei 2-4: „Der Kern ist sehr viel kleiner als das ganze Atom.“ Die Buch-Größenordnung kann als optionale Zahl ergänzt werden. Wichtige Fachwörter erhalten eine kurze Erläuterung statt sie vollständig zu entfernen. Die bestehende Entscheidung, Quizfragen nicht zu vereinfachen, bleibt unberührt, da die Besucherkarten Spielaufträge und keine Poolfragen sind.

## 3. Warum die Redaktion nie die neue Idee widerlegt

Alle neun verfügbaren Saal-/Versuchskombinationen nachgerechnet: dreimal `alt`, sechsmal `keins`, kein einziges `neu`. Das liegt an `msNatur = MS_VERSUCHE[v][3]` und der Auswahl der aufeinanderfolgenden Modelle. Wenn man das Muster gelernt hat, kann man die neue Idee automatisch akzeptieren. Auch die blinde Simulation (3,11/9 Sterne, 1,29/5 Besuche sofort) zeigt lediglich den Unterschied zwischen richtigem und zufälligem Tippen, nicht zwischen logischem Verstehen und einem gelernten Antwortmuster. Jeder Versuch ist zudem einem einmaligen Saal fest zugeordnet.

**Vorschlag für Version 0.2 (keine Umsetzung ohne Abstimmung):** ein bis zwei deutlich als erfundene Testhypothesen markierte Zusatzfälle, z. B. „Ein neutraler Körper enthält insgesamt mehr positive als negative Ladung“. Nach vergleichendem Ladungsbefund passt nur die bisherige Neutralitätsannahme. Die Redaktion muss die **neue** Hypothese verwerfen; das Team behält sein aktuelles Modell. Erst danach wird der richtige, historische Schritt angeboten. Zwei Schlussfolgerungen getrennt lernen: Modell stimmt mit Befund überein vs. Modell erklärt einen Befund nicht. Wichtig: `msZug` müsste `neu` getrennt behandeln (nicht in den Neubau übergehen); bei genaueren Alternativen ggf. auch „beide passen nicht“ erlauben. Die reale Abfolge Dalton → Thomson → Rutherford → Bohr bleibt klar gekennzeichnet.

## 4. Prüfungen und Grenzen

- Originalregeltest inkl. 30 simulierten Personen und 1000 Blindpartien bestanden; 3,11/9 Sterne und 1,29/5 sofort richtige Besuche bei blindem Tippen.
- Original-Browsertest lokal mit Chromium bestanden: fünf Geräteansichten in 2er-/3er-Teams, Rollen, Fehlversuche, Quiz, Wiederverbindung, Tafel, Lehrkraftpause, Demo, schmale Ansicht.
- Nach Korrekturen: Regeltest mit zusätzlichen Regressionen bestanden; vollständiger Browsertest inklusive neuer Solo-Zusatzrunde und angezeigtem Zeit-Zwischenstand bestanden.
- Raumschluss-Servertest bestanden. Allgemeiner Plattform-Ablauftest mit lokal gesetztem Chromium-Pfad bestanden. Lokaler Lasttest: 60 Verbindungen, 1.203 Antworten vollständig gezählt; Median 0,4 ms und 99 % unter 8,1 ms bis zur Übersicht (keine Hosting-/Schulnetzmessung). Browserstart in Standardumgebung war zunächst nicht möglich (fehlender Playwright-Browser); portables Chromium lokal verwendet. Kein Safari-, Schulnetz- oder echter iPad-Test.
- Fragepool und Basisübungen im technischen PR unverändert; beim Spiel verwendete Poolfragen weiterhin freiwillige, nicht manipulationssichere Übungsrückmeldungen. Kein neues Speicherverfahren eingeführt.
- Die offizielle Fachprüfung, Einfache Sprache der Besuchskarten, offene Modell-Hypothesen, Spielgefühl und echte Dauer bleiben offen. Erst danach zur Erprobung auf den verwalteten Geräten übergehen (R-03/R-14/R-23).

## Empfehlung

Version 0.1 technisch stabilisiert ([PR #21](https://github.com/MaxUhink/PUG-arcade-project/pull/21), Merge 148ae21f62f9d0848943416e9c51ddc6a98221c8 am 26.12.2026); danach die fachlichen Textpräzisierungen und die neue Hypothese als gezielte Erweiterung mit Claude diskutieren. Die sachlichen Verbesserungen sind klein, der echte Gegenfall ist didaktisch besonders wertvoll. Kein neues Spiel parallel beginnen, solange R-28 diese offenen Punkte hat. Der Lernpass R-25 bleibt zur Auswahl durch Max offen; Claude und ChatGPT sind sich bezüglich der 13 Zeichen einig.
