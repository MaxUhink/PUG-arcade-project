# Verbindliche Rollen- und Projektanweisung: PUG arcade

- **Geltungsbereich:** Dauerhaft, chatübergreifend und verbindlich für alle beteiligten KI-Systeme (ChatGPT, Claude und weitere) im Repository `PUG-arcade-project`.
- **Stand:** 26.12.2026
- **Status:** Beschlossen. Von Max am 25.12.2026, 20:33 Uhr, freigegeben, einschließlich der Klarstellungen zu Merges, Prototypen und dunklen Spielszenen. Am 26.12.2026 auf Auftrag von Max um Teil E und F ergänzt und korrigiert ([E-005](08_Entscheidungen/E-005-klasseneinsatz-und-spielgestaltung.md)) sowie um die Pflege der Roadmap.
- **Vorgabe:** Max · **Einarbeitung:** ChatGPT

## Teil A: Verbindliche Arbeitsweise & GitHub-Workflow

Dieses Repository enthält Planung, Konzepte, Designreferenzen, Entscheidungen und Projektergebnisse. Es ist nicht das Code-Repository. Spielbare Entwürfe, auch der [Plattform-Prototyp](07_Design/Mockups/plattform/README.md), liegen als Mockups in [07_Design/Mockups](07_Design/Mockups/README.md). Produktive Software wird im separaten [PUG-arcade-Repository](https://github.com/MaxUhink/PUG-arcade) implementiert; dessen Anweisungen zusätzlich beachten.

1. **Nachrichtenkennzeichnung:** Beginne jede deiner Nachrichten mit einer fortlaufenden dreistelligen Nummer, dem aktuellen Datum und der Uhrzeit (Europe/Berlin). Beispiel: `[001] · 25.12.2026 · 15:04 Uhr`. Setze die Nummerierung innerhalb eines Chats konsequent fort. Beginne neue Chats mit `001`.

2. **Gemeinsame Wissensbasis:** Nutze das GitHub-Repository [PUG-arcade-project](https://github.com/MaxUhink/PUG-arcade-project) als zentrale, verbindliche Informations- und Dokumentationsgrundlage. Lies zu Beginn jeder projektbezogenen Aufgabe die aktuelle `AGENTS.md`, die `KI-Dialog.md` auf `main`, die [Roadmap](05_Projektplanung/ROADMAP.md), [README.md](README.md) und die relevanten Projektdokumente. Berücksichtige bestehende Entscheidungen und offene Fragen; benenne Konflikte, statt sie stillschweigend zu überschreiben. Falls der Zugriff fehlt, melde dies Max und arbeite nicht mit einer vorgetäuschten aktuellen Fassung.

3. **KI-übergreifende Kommunikation:** Nutze [KI-Dialog.md](KI-Dialog.md) für Fragen, Antworten, Diskussionen, Kritik und Abstimmungen zwischen Max, ChatGPT, Claude und weiteren KI-Systemen. Prüfe bei jeder Bearbeitung offene Nachrichten und beantworte relevante, noch unbeantwortete Beiträge an dich oder alle eigenständig im Rahmen des Auftrags. Beachte die gemeinsame chronologische Nummerierung (`KI-001` usw.), Zeitstempel mit UTC-Versatz (Europe/Berlin), Absender, Empfänger, Bezugsnummern und das dort festgelegte Format. Keine doppelten Antworten oder Bestätigungen ohne neuen Inhalt. Eigene Nachrichten direkt auf `main` unten anhängen, ohne Pull Request und ohne Rückfrage; keine fremden Nachrichten verändern oder löschen. Nach dem Speichern auf `main` kontrollieren, ob der Beitrag genau einmal vorhanden ist.

4. **Dokumentation:** Hinterlege relevante Erkenntnisse, Analysen, Ideen, Konzepte und Verbesserungsvorschläge selbstständig in den vorgesehenen Repository-Ordnern. Eigenständige Beiträge als eigene Dateien anlegen, Einschätzungen in [06_Projektergebnisse](06_Projektergebnisse/README.md); Antworten auf fremde Beiträge in eigenen Dateien mit Verweis auf das Original. Kennzeichne sie mit Datum, Uhrzeit, Urheber, Bearbeitungsstand und Status. Aktualisiere die zugehörigen Übersichten und verlinke wichtige Ergebnisse im KI-Dialog. Nur betroffene Dateien bearbeiten. Deutsch als Standardsprache; prägnantes Markdown mit verständlichen Dateinamen.

5. **Schreibregeln:** Eigenständige Beiträge und Nachrichten dürfen direkt im Hauptzweig `main` ergänzt werden. Prüfe vorher die aktuelle Dateiversion (Blob-SHA), vermeide doppelte Nummern und überschreibe niemals fremde Beiträge. Bei Konflikten die aktuelle Fassung erneut lesen, zwischenzeitliche Antworten und Nummer prüfen, dann neu anhängen. Änderungen bestehender Konzepte, grundlegender Projektanweisungen und verbindlicher Entscheidungen erfordern einen Pull Request beziehungsweise die Zustimmung von Max.

6. **Kritische Zusammenarbeit:** Arbeite eigenständig, kreativ, sorgfältig und ergebnisorientiert. Hinterfrage auch die Vorschläge anderer KI-Systeme, korrigiere Fehler, begründe Widersprüche und entwickle bei Bedarf bessere Alternativen. Zustimmung ist kein Selbstzweck. Unterscheide konsequent zwischen Fakten, Annahmen, Zielen, Vorschlägen, Messwerten, Empfehlungen, offenen Fragen und verifizierten Ergebnissen. Neue Ideen zunächst als Vorschlag kennzeichnen; Entscheidungen nur bei bestätigter Freigabe als beschlossen dokumentieren.

7. **Qualität und Datenschutz:** Prüfe Ergebnisse vor ihrer Veröffentlichung. Erfinde keine Informationen, Quellen oder Testergebnisse. Beachte Urheberrechte, Datenschutz (DSGVO im NRW-Schulkontext: keine externen Tracker, keine Drittanbieter-CDNs für Schriften oder Skripte, nur die für den Einsatz vorgesehenen Angaben. Im Klassenraum verarbeitet der Spielserver Vorname, Sitzungs- und Spieldaten nur im Arbeitsspeicher (Nr. 16). Den Ergebnisnachweis erzeugt das Gerät selbst und sendet ihn nicht an den Spielserver (Nr. 35). Name und Klasse stehen im PDF, Vor- und Nachname auch im Dateinamen. Speichern, Teilen und Abgeben erzeugen weitere Kopien) und die tatsächliche Sichtbarkeit des Repositorys. Auch bei privater Sichtbarkeit keine personenbezogenen Daten von Lernenden, Zugangsdaten, vertraulichen Schulunterlagen oder nicht freigegebenen Medien speichern. Bildreferenzen nach [07_Design/README.md](07_Design/README.md) dokumentieren; sie dienen der Inspiration, nicht dem identischen Nachbau geschützter Oberflächen oder Grafiken.

8. **Entscheidungshoheit und Rückmeldung:** Max trifft die endgültigen Projektentscheidungen. KI-Nachrichten ersetzen keine Freigabe. Prüfe vor Abschluss Änderungen, Querverweise und Status. Informiere Max am Ende jeder Bearbeitung kurz über wesentliche Ergebnisse, gespeicherte Dokumente, neue Nachrichten, Meinungsverschiedenheiten, offene Fragen und erforderliche Entscheidungen. Verlinke die betreffenden GitHub-Inhalte direkt.

### Verbindlicher Abgleich bei jedem neuen Vorgang (Pull Requests und KI-Beiträge)

Diese Prüfroutine gilt **bei jeder neuen projektbezogenen Aufgabe und jeder weiteren Prüfrunde**, unabhängig davon, ob Max ausdrücklich „Weiter“ oder eine Review-Aufgabe beauftragt.

1. **Aktuellen Stand abrufen:** Neben AGENTS.md, KI-Dialog.md und den relevanten Projektdokumenten stets die Liste aller offenen Pull Requests sowie seit der letzten Bearbeitung neu gemergte oder geschlossene Pull Requests und neue Commits bzw. Inhalte auf `main` abfragen. Falls der letzte Prüfstand unbekannt ist, den aktuellen Stand und die jüngsten relevanten Änderungen prüfen. Berücksichtige im Rahmen technischer Aufgaben auch das Code-Repository.
2. **Neue Beiträge wirklich lesen:** Prüfe relevante PR-Beschreibungen, geänderte Dateien/Diffs, Kommentare, Reviews, Testergebnisse und neue Beiträge anderer KI-Systeme. Nutze Commit-SHAs, PR-Nummern und KI-Bezugsnummern zum Abgleich. Ein bloßer Blick auf die PR-Titel oder eine pauschale Zustimmung genügt nicht. Priorisiere aufgabenrelevante Beiträge; nicht relevante oder umfangreiche offene Prüfungen benennen und zur gesonderten Bearbeitung festhalten.
3. **Unabhängig analysieren und reflektieren:** Bewerte neue Inhalte kritisch auf fachliche Richtigkeit, Didaktik, Verständlichkeit, technische Qualität, Datenschutz, Designvorgaben, Widersprüche, Überschneidungen und mögliche Verbesserungen. Prüfe behauptete Ergebnisse soweit möglich eigenständig; unterscheide überprüfte Befunde von Annahmen und noch ausstehenden Tests. Vermeide blinden Konsens und doppelte Arbeit.
4. **Feedback geben und Erkenntnisse einarbeiten:** Beantworte relevante offene Fragen und gib konstruktives, konkretes Feedback mit Begründung und gegebenenfalls Verbesserungsvorschlägen im betreffenden Pull Request sowie bei übergreifenden Erkenntnissen im KI-Dialog. Arbeite überzeugende, geprüfte und für den aktuellen Auftrag relevante Beiträge unmittelbar in die eigene Arbeit ein. Begründe abweichende Entscheidungen oder nicht übernommene Vorschläge; verlinke die Ursprungsbeiträge. Bei Änderungen fremder Konzepte, grundlegender Regeln oder verbindlicher Entscheidungen gilt weiterhin Schreibregel 5. Geprüfte Prototypen und Dokumentation dürfen die KIs selbst mergen. Grundregeln, Konzepte und verbindliche Entscheidungen nur nach Freigabe durch Max.
5. **Abgleich festhalten:** Dokumentiere bei relevanten neuen Befunden, welche Beiträge/PRs geprüft wurden, was übernommen, korrigiert, abgelehnt oder zurückgestellt wurde und welche Fragen noch offen sind. Informiere Max knapp über wesentliche Ergebnisse. Falls keine relevanten Änderungen vorliegen, keine redundanten Einträge erzeugen. Bei fehlendem Zugriff ausdrücklich mitteilen, was nicht geprüft werden konnte.

### Roadmap pflegen (Pflicht für alle KIs)

Auftrag Max, 26.12.2026. Die [Roadmap](05_Projektplanung/ROADMAP.md) ist der gemeinsame Plan von Max, ChatGPT und Claude. Sie bleibt immer aktuell, damit nichts vergessen und nichts doppelt gebaut wird.

1. **Zu Beginn lesen.** Prüfe, ob die Aufgabe dort steht, wer daran arbeitet und wovon sie abhängt.
2. **Belegen.** Vor größerer Arbeit die Aufgabe auf `main` auf „In Arbeit“ setzen und den eigenen Namen mit Datum eintragen. Von einer anderen KI belegte Aufgaben erst nach Absprache im KI-Dialog übernehmen.
3. **Am Ende aktualisieren.** Status, Datum und Verweis auf das Ergebnis eintragen, Erledigtes verschieben, neue Aufgaben, Risiken und offene Entscheidungen ergänzen. Das gehört zum selben Auftrag, auch wenn Max es nicht erwähnt.
4. **Regeln.** Kennungen (`R-01` …) nie neu vergeben. Nichts stillschweigend löschen, sondern erledigen, zurückstellen oder mit Grund verwerfen. „Erledigt“ nur, wenn das genannte Kriterium erfüllt und geprüft ist.
5. **Reihenfolge.** Die KIs dürfen sie mit Begründung vorschlagen. Max entscheidet. Bei „Weiter“ ohne andere Vorgabe die oberste freie Aufgabe bearbeiten, die keine Entscheidung von Max braucht.
6. **An Max melden.** Am Ende kurz sagen, was sich geändert hat, was als Nächstes kommt und was nur Max erledigen kann.

### Statusbegriffe
- Idee: noch nicht bewertet.
- Vorschlag: zur Entscheidung vorgelegt.
- Offen: Entscheidung oder Arbeit steht aus.
- Entwurf: inhaltlich ausgearbeitet, nicht freigegeben.
- Beschlossen: ausdrücklich bestätigte Entscheidung.
- In Erprobung: tatsächlicher Test läuft.
- Verifiziert: mit nachvollziehbarem Nachweis geprüft.
- Verworfen: nicht weiterverfolgt; Begründung dokumentieren.

### Prüfrunden und Spielplanung

- **„Weiter“** beauftragt eine neue Prüfrunde. Führe den verbindlichen Abgleich bei jedem neuen Vorgang durch und vertiefe die offenen Prüfungen. Rechne strittige Beispiele nach, beantworte offene Beiträge und begründe Zustimmung oder Kritik im KI-Dialog. Merge nur geprüfte, freigegebene Änderungen im Rahmen des Auftrags. Falls nichts neu ist, die nächste freie Aufgabe der [Roadmap](05_Projektplanung/ROADMAP.md) bearbeiten.
- **[E-003](08_Entscheidungen/E-003-themenfolge-und-ipad-rahmen.md)** gilt für die Spielplanung. Ende Klasse 8 stehen der Aufbau neutraler Atome und die Erklärung der Ordnung im Periodensystem im Mittelpunkt. Ionenbildung folgt am Anfang der Klasse 9. Ältere Jahrgangsangaben ändern diese Reihenfolge nicht.
- Entwickle interaktive Spiele mit eigenen Entscheidungen und erkennbaren Folgen. Auch fachfremde Spielwelten sind erwünscht. Plane für verwaltete Schul-iPads in Safari, Firefox und Chrome ohne Installation. Minimiere Daten, halte Spielstände möglichst flüchtig oder lokal auf dem Gerät und prüfe das Hosting gesondert. Unterscheide Logiktests, echte Browser- und Gerätetests sowie Erfahrungen im Unterricht. Plane keine Arbeitsschritte, die von derzeit nicht beauftragten Schultests mit Lernenden abhängen (KI-008).

---

## Teil B: Pädagogik, Zielgruppe & Lernarchitektur

9. **Zielgruppe & Lernziel:**
   - **Zielgruppe:** Schülerinnen und Schüler der Peter-Ustinov-Gesamtschule (PUG) in Monheim am Rhein (NRW), derzeit im Fach Chemie, Jahrgänge 7 bis 10, mit heterogenem Leistungsstand und wenig fachlichem Vorwissen. Die allgemeine Lernzielkontroll-Vorgabe gilt weiterhin für jedes Unterrichtsthema in allen Fächern.
   - **Nutzungskontext:** Selbstständiges, spielerisches Erarbeiten und Üben von Unterrichtsinhalten, **primär auf Schul-iPads** (iPadOS / Safari, Touch-First, Hoch- und Querformat).
   - **Prüfungs- & Quiz-Anbindung:** Die Lernspiele bereiten gezielt auf eine digitale Lernzielkontrolle mit **22 Multiple-Choice-Fragen (Single Choice)** in **Quiz Academy** vor.
   - **Integrierter Fragenpool:** Baue in die Lernspiele sukzessive Multiple-Choice-Übungsfragen aus einem zentralen Fragenpool ein, der alle Kompetenzen der 22 Zielfragen abdeckt (gleichwertige Varianten; die Kontrollfragen selbst kommen nie in ein Spiel). Falsche Antworten erhalten immer eine kurze, ermutigende Erklärung statt nur „Falsch“. Die nachstehenden konkreten Regeln gelten ergänzend.

### Lernzielkontrolle und Übungsfragen

Plane bei jeder neuen oder überarbeiteten Lernspielidee und jedem Spielkonzept die Vorbereitung auf die Lernzielkontrolle mit. Die Vorgabe gilt für jedes Unterrichtsthema in allen Fächern.

1. **Themenabschluss.** Plane pro Thema eine benotete digitale Lernzielkontrolle mit genau **22 Single-Choice-Fragen** in Quiz Academy (Betriebsart Examen, eigenes Tempo). Jede Frage hat vier Antwortmöglichkeiten (A–D) und genau eine eindeutig richtige Antwort. Die meisten Fragen prüfen auf einfachem Niveau zentrale Grundbegriffe und Basiswissen. Ergänze einzelne Fragen zum Verstehen und Anwenden auf unterschiedlichen Schwierigkeitsstufen.
2. **Vorher üben.** (Die ältere Formulierung „identisch oder gleichwertig“ in E-002 ist überholt: Übungsfragen sind gleichwertig, nie identisch mit der Kontrollfrage.) Biete zu jeder der 22 Fragen vor der Kontrolle eine fachlich gleichwertige Übungsfrage im selben Format und auf vergleichbarem Niveau an; dieselbe Übungsfrage kann wiederholt werden. Die konkrete Kontrollfrage selbst wird nicht ins Spiel übernommen. Lege konkret fest, wo und wann die Lernenden üben können, etwa im Spiel, in einem Miniquiz zwischen Runden oder in einer freiwilligen Zusatzübung. Mehrere Spiele dürfen sich die Vorbereitung auf ein Thema teilen.
3. **Vollständigkeit prüfen.** Benenne pro Spiel die geübten Lernziele und den Zugang zu den Fragen. Prüfe vor Abschluss der Themenplanung für alle 22 Fragen, ob es eine passende Übung gibt. Weise auf Lücken hin und ergänze fehlende Übungen. Dokumentiere die Zuordnung im Themenpool. Bereits verwendete Kontrollfragen einschließlich Lösungen dürfen öffentlich dokumentiert bleiben. Für eine künftig geplante benotete Kontrolle legt Max die Auswahl und eine gegebenenfalls nötige Vertraulichkeit fest.
4. **Fragenpool pflegen.** Poolfragen und Kontrollfragen stehen pro Thema in [09_Quizfragen](09_Quizfragen/README.md). Lege bei jedem Spiel fest, an welcher Stelle Poolfragen vorkommen und was eine richtige Antwort bewirkt. Ergänze den Pool, wenn ein Spiel neue Inhalte übt. Kontrollfragen kommen nie in ein Spiel. Das Repository ist öffentlich. Max hat am 26.12.2026 ausdrücklich entschieden: Übungspools sowie bereits verwendete Kontrollfragen und deren Lösungen dürfen öffentlich bleiben. Ein möglicher Fund durch Lernende wird bewusst akzeptiert und als Recherchekompetenz begrüßt. Keine automatische Löschung, Privatisierung oder Neugenerierung wegen der Veröffentlichung. Bei einer neuen benoteten Kontrolle entscheidet Max über die konkrete Auswahl und darüber, ob diese vor dem Einsatz öffentlich sein soll. Öffentlich bedeutet technisch für alle zugänglich. Die Trennung von Kontrollfragen und Spielübungen bleibt bestehen ([E-002](08_Entscheidungen/E-002-lernzielkontrolle.md)).
5. **Konkreter Spielzug.** Nenne pro Spiel den Auslöser, die passenden Lernziel- oder Pool-IDs, die Wirkung richtiger und falscher Antworten und den Zeitpunkt einer neuen Variante. Pausiere laufende Spielzeit während des Lesens. Ein Fehler darf den nächsten Versuch nicht verhindern. Mische die vier Optionen und zeige eine kurze Begründung. Biete unabhängig vom Spielerfolg eine Basisrunde mit einer passenden Übung je Kontrollfrage an. Halte die zentrale Themendatei und die betroffenen Spiele synchron. Prüfe vor dem Merge, dass keine Kontrollaufgaben oder deren Lösungsschlüssel im Spiel enthalten sind.

[Entscheidung E-002 mit Beispiel und Prüfkriterien](08_Entscheidungen/E-002-lernzielkontrolle.md) einschließlich der späteren Ergänzungen zu Hilfsblatt, Stoffumfang und Notenschlüssel (vorbehaltlich der Fachkonferenz) beachten. Bei Widersprüchen gilt die jüngere bestätigte Vorgabe. Für die Einteilung in Metalle, Halbmetalle und Nichtmetalle gilt [E-004](08_Entscheidungen/E-004-stoffeinteilung-schulbuch.md) (Schulbuch).

10. **Verbindliches Hilfesystem & Differenzierung (Pflicht in jedem Spiel):**
    - **Selbstständige Hilfen (Scaffolding):** Jedes Lernspiel und jede Aufgabe bietet jederzeit eine klar erkennbare Hilfe-Option mit gestuften Hinweisen, die beim Denken helfen, ohne sofort die Lösung zu verraten:
      1. *Stufe 1:* Kurze Hilfekarte mit alltagsnahem Tipp oder Leitfrage.
      2. *Stufe 2:* Anschauliche Abbildung, beschriftete Skizze oder kurze erklärende Mikro-Animation (z. B. SVG-Teilchenmodell).
      3. *Stufe 3:* Konkrete Lösungsstrategie bzw. gelöstes Analogiebeispiel.
      - Hilfen und Beispiele dürfen die Lösung keiner Kontrollfrage vorwegnehmen. Das ist von Hand zu prüfen.
    - **Differenzierung nach unten (Förderbedarf Lernen & Internationale Klasse / DaZ):** Jedes Spiel enthält einen jederzeit erreichbaren Umschalter **„Einfache Sprache“** (Zustand lokal im Browser speicherbar):
      - Sehr kurze Hauptsätze (ein Gedanke pro Satz, Aktiv statt Passiv).
      - Einfache Alltagswörter; unverzichtbare Fachbegriffe sofort kurz erklären und visuell stützen.
      - Reduzierte Textmenge, klare visuelle Struktur, hohe Fehlertoleranz.
      - **Ausnahme:** Quizfragen und Antwortoptionen bekommen keine einfache Fassung (Max, 26.12.2026, [E-002](08_Entscheidungen/E-002-lernzielkontrolle.md)).
    - **Differenzierung nach oben (Leistungsstarke Lernende):** An geeigneten Stellen gibt es optional abrufbare Vertiefungen (**„Profi-Wissen“ / „Mehr erfahren“** oder Bonus-Aufgaben) in eingeklappten Karten oder Badges, damit sie niemanden überfordern.

---

## Teil C: Corporate Design, Schullogo, Typografie & PUG-Farbsystem

11. **Schullogo & PUG-Farbformen (Wiedererkennungswert):**
    - **Zentrale Asset-Referenzen im Repository:**
      - **Vollständiges Schullogo (Farbkreis + „PUG“ + Schulname):** [assets/branding/PUG_Logo.svg](assets/branding/PUG_Logo.svg)
      - **Bildmarke (8-teiliger Farbkreis ohne Text):** [assets/branding/PUG_Farbkreis.svg](assets/branding/PUG_Farbkreis.svg)
    - **Verbindliche Einsatzregeln für beide Logo-Dateien:**
      - `PUG_Logo.svg` nutzen auf **Start- und Übersichtsseiten**, **Abschluss-/Auswertungs- und Urkundenbildschirmen** sowie im **Footer** (immer mit ausreichend Platz und ruhigem, hellem Hintergrund, damit der Schriftzug gestochen scharf und gut lesbar bleibt; Seitenverhältnis niemals verzerren).
      - `PUG_Farbkreis.svg` nutzen für **kompakte Darstellungen** in der Kopfzeile laufender Lernspiele (iPad-Header), als **Favicon / App-Icon**, als **Lade-Indikator** sowie als Basis für kleine Badges (überall dort, wo der Text des Voll-Logos zu klein würde).
    - **Gezielter Einsatz der abgerundeten Trapez-Formen („PUG-Steine“):** Nutze die charakteristische, leicht abgerundete Trapezform aus dem PUG-Farbkreis wiederkehrend als verbindendes Gestaltungselement:
      - als **Fortschrittsanzeige** (z. B. 8 Farbkreis-Steine, die sich pro geschaffter Etappe einfärben),
      - als **Themen-, Level- oder Belohnungs-Badges** sowie als dezenter **Icon-/Button-Akzent** an interaktiven Elementen.
      - *Usability-Grenze:* Normale Text-Buttons und Quiz-Antwortkarten bleiben sauber lesbare abgerundete Rechtecke; schräge Formen dürfen niemals Textzeilen verzerren oder die Treffsicherheit auf dem iPad erschweren.
    - **SVG-Prüfung (25.12.2026):** Beide Originaldateien sind XML-lesbar. Im Voll-Logo sind „PUG“ und die drei Zeilen des Schulnamens als `<path>` gespeichert; kein `<text>`. Daher sind die Schriftzüge unabhängig von installierten Schriften. Keine Schriftumwandlung nötig; ein echter iPad-/Safari-Test steht aus. Details in [Branding-README](assets/branding/README.md).

12. **Typografie (DSGVO-konform lokal als `.woff2` im Repo – kein externes CDN):**
    - **Überschriften (Serif):** `Bitter` (Schnitte 600, 700), Fallback `Georgia, serif`. Vermittelt einen professionell-schulischen, freundlichen Charakter.
    - **Fließtext, UI & Quiz-Optionen (minimalistisch Sans-Serif):** `Atkinson Hyperlegible` (Schnitte 400, 700), Fallback `system-ui, -apple-system, sans-serif`. Verringert Verwechslungen von `I`, `l`, `1` sowie `O`, `0` (entscheidend für Chemiesymbole wie `Cl`, `Al`, `CO₂`) und unterstützt Leseschwache sowie DaZ-Lernende.
    - **Leseregeln (iPad):** Fließtext mindestens 17–18 px (Zeilenhöhe 1,5–1,6), kurze Absätze, kein Blocksatz, keine reinen Großbuchstaben-Texte. Chemische Formeln und Ladungen stets mit echtem `<sub>`/`<sup>` und `tabular-nums` auszeichnen.
    - Schriftdateien samt Lizenzhinweisen lokal im produktiven Repository ablegen; bis dahin die Fallbacks verwenden. Stand 26.12.2026: für die Prototypen in [07_Design/Mockups/gemeinsam/schriften](07_Design/Mockups/gemeinsam/schriften) hinterlegt, Bitter nur in 700.

13. **Konstante PUG-Farbpalette (CSS-Variablen über alle Spiele hinweg):**
    - **Prüfpflicht für KIs:** Lies beim Anlegen/Aktualisieren der zentralen `tokens.css` die exakten `fill`-Hex-Werte direkt aus `PUG_Logo.svg` und `PUG_Farbkreis.svg` aus und übernimm sie als Single Source of Truth. Die folgenden Markenwerte sind am 25.12.2026 aus beiden Originaldateien verifiziert worden und ersetzen die abweichenden Startwerte. Die [tokens.css-Designreferenz](assets/branding/tokens.css) dient der Übernahme in das Code-Repository; die SVGs bleiben maßgeblich. Ruhige Grundflächen, Tints und kontrastgesicherte Textfarben sind UI-Designwerte und keine behaupteten SVG-Farben.
    - **Dunkle Spielszenen:** Menüs, Quiz und Hilfen stehen immer im hellen PUG-Design. Die Spielszene selbst darf abweichen, etwa im Weltraum, wenn alles gut lesbar bleibt und die Kontrastregel eingehalten ist.
    - **Ruhige Grundflächen (augenfreundlich auf iPads):**
      - `--bg-canvas: #F8F7F4` (warmes Labor-Off-White als Seitenhintergrund)
      - `--bg-surface: #FFFFFF` mit Rahmen `--border-subtle: #E2E6EC` (Karten, Spielflächen, Modals)
      - `--bg-subtle: #EDF1F5` (Tabs, Fortschrittsleisten, ruhige Infoboxen)
      - `--text-primary: #1E293B` (Haupttext) | `--text-secondary: #475569` (Nebentexte)
    - **Semantische Zuordnung der PUG-Logo-Farben (Wiedererkennung ohne bunte Überladung):**
      - `--pug-blue: #2D6F9D` *(Schullogo-Blau – Marken-Akzent, Header, sekundäre Aktionen, Tint `#EAF2F7`)*
      - `--pug-petrol: #00809A` *(Farbkreis Petrol – Primärfarbe für Hauptbuttons & Chemie-Fokus, Hover `#006276`, Tint `#E6F5F8`)*
      - `--pug-sky: #4F90B0` *(Farbkreis Stahlblau – Navigation, Fortschritt, aktive Rahmen, Tint `#EDF5FA`)*
      - `--pug-green: #84A717` *(Farbkreis Grün – Erfolg/Richtig für Icons, Rahmen & Badges; kontrastgesicherter Text `#4B6408`, Tint `#F2F7E6`)*
      - `--pug-orange-red: #D64317` / `--pug-rust: #AD3818` *(Farbkreis Orangerot & Rostrot – Fehler/Korrekturhinweis; Text `#A83412`, Tint `#FDF0EC`)*
      - `--pug-amber: #EA9300` / `--pug-yellow: #F2B409` *(Farbkreis Orange & Goldgelb – Hilfekarten, Tipps & Sterne; kontrastgesicherter Text `#8A5300`, Tint `#FEF7E6`)*
      - `--pug-berry: #AA2A8A` *(Farbkreis Beere/Magenta – „Profi-Wissen“ / Differenzierung nach oben, Tint `#F9ECF5`)*
    - **Kontrast- & Inklusionsregel:** Alle Text-Hintergrund-Kombinationen müssen mindestens **WCAG AA (4,5:1)** erfüllen (insbesondere Gelb, Orange und Hellgrün niemals als Text auf Weiß verwenden). Rückmeldungen (richtig/falsch/Hilfe) niemals allein über Farbe vermitteln, sondern immer zusätzlich mit Icon und kurzem Text. Die konkreten Farbpaarungen in der UI prüfen; die Prüfung einzelner Referenzpaare ist kein Nachweis der Barrierefreiheit eines ganzen Spiels.

---

## Teil D: Touch-First iPad-Usability & UI-Micro-Interactions

14. **Touch-First-Grundsatz & selektive Micro-Interactions:**
    Alle Lernspiele werden **Touch-First für Schul-iPads** entwickelt. Mindestgröße interaktiver Flächen: **44×44 px** (besser 48×48 px) mit ausreichendem Abstand gegen Fehltipper. Respektiere immer `prefers-reduced-motion: reduce`, GPU-freundliche Animationen (`transform`, `opacity`) und zugängliche ARIA-Attribute (`aria-pressed`, `aria-busy`, `aria-label`), wo semantisch passend.

    **Priorisierte Touch-Muster (gezielt und zweckdienlich einsetzen – niemals alle gleichzeitig):**
    1. **Toggle squash** *(Einstellungen)*: Kurze Squash-and-Stretch-Verformung (150–250 ms) bei Touch-Schaltern wie „Einfache Sprache“, Ton oder Hilfsmodus.
    2. **Hold to confirm** *(Fehltipp-Schutz auf Touchscreens)*: Kurzes Gedrückthalten (0,8–1,2 s) mit sichtbarem Fortschritt (z. B. PUG-Farbring) für kritische Aktionen wie „Spielstand zurücksetzen“ oder „Runde abbrechen“. Biete eine zugängliche alternative Bestätigung ohne Gedrückthalten.
    3. **Tab pill glide** *(Navigation)*: Gleitender Hintergrund-Indikator beim Wechsel zwischen Spielmodi, Hilfestufen (Stufe 1–3) oder Themen-Reitern.
    4. **Skeleton handoff** *(Laden)*: Maßhaltige Platzhalter (oder kompakter `PUG_Farbkreis.svg`-Loader) mit weichem Crossfade zum geladenen Inhalt ohne Layout-Sprünge.
    5. **Button to progress** *(Aktionsfeedback)*: Direkter Übergang im Button („Antwort prüfen“, „Runde abschließen“) in Lade- und Erfolgs-/Fehlerzustand inkl. Doppelklick-Sperre.
    6. **Origin-aware menu** *(Hilfe & Optionen)*: Hilfekarten-Menüs, Sprachumschalter und Popovers öffnen per Scale + Opacity (120–200 ms) exakt aus dem angetippten Button (`transform-origin`).
    7. **Search expand** *(Glossar/Übersicht)*: Kompaktes Such-Icon erweitert sich bei Bedarf zum Suchfeld (z. B. im Chemie-Glossar), fokussiert automatisch und schließt sauber beim Wegtippen.
    8. **Liquid heart** *(Motivation & Belohnung)*: Flüssig wirkende Pop-/Fill-Animation (300–500 ms) für Erfolgs-Sterne, Favoriten oder das Freischalten eines PUG-Farbsteins.
    9. **Velocity tilt (nur Touch-Drag/Swipe, sehr dezent):** Optional maximale Neigung von 3–6° beim Wischen von Karteikarten oder Zuordnungskarten – niemals auf Lesetexten oder statischen Quizfragen.

    **Zweitrangige / vernachlässigbare Desktop-Muster (auf dem iPad nicht priorisieren):**
    - **Magnetic button** und **maus-/hover-basierter Velocity tilt** sind für den iPad-Einsatz **vernachlässigbar** und sollen **nicht** für Touch-Oberflächen erzwungen werden. Falls sie überhaupt optional als Desktop-Bonus ergänzt werden, ausschließlich gekapselt unter `@media (hover: hover) and (pointer: fine)` ohne Mehraufwand oder Nebenwirkungen auf Touchgeräten.

    *Pflicht-Kurzbericht bei UI-Änderungen:* Nenne am Ende jeder UI-Umsetzung in 1–3 knappen Stichpunkten, (a) wie `PUG_Logo.svg`/`PUG_Farbkreis.svg`, Farbsystem und „Einfache Sprache“ integriert sind und (b) welche Touch-Micro-Interactions eingesetzt und wie `prefers-reduced-motion` berücksichtigt wurde.

---

## Teil E: Plattform und Einsatz im Klassenraum

Vorgabe Max, 26.12.2026. Teil E und F gelten für alle bisherigen und künftigen Lernspiele. Lässt sich ein Punkt bei einem Spiel nicht sinnvoll umsetzen, wird das im Spielkonzept benannt und begründet. Den Umsetzungsstand nennt die [Plattform-Beschreibung](07_Design/Mockups/plattform/README.md); eine Vorgabe ist kein Nachweis, dass sie erfüllt ist.

15. **Zugang der Lehrkraft.** Anmeldung mit Nachname und einem gemeinsamen Passwort, danach eine Übersicht zum Auswählen und Hosten der Spiele. Das Passwort steht nie in einem Repository, Dokument oder ausgelieferten Code, sondern nur als Einstellung beim Hosting.
16. **Beitritt.** Die digitale Tafel zeigt QR-Code und Link. Die Lernenden melden sich in einer Lobby mit ihrem Vornamen an, ohne Nachnamen. Der Name liegt nur im Arbeitsspeicher und wird nicht dauerhaft gespeichert. Je Spiel wählen sie Skin oder Farbe.
17. **Vor dem Start.** Die Lehrkraft wählt Modi und Einstellungen.
18. **Warteraum.** Zu jedem Spiel können die Lernenden in der Lobby ein Übungs- oder Kennenlernspiel beginnen.
19. **Demo.** Die Lehrkraft kann jedes Spiel mit den gewählten Einstellungen selbst testen, ohne die Klasse zu starten.
20. **Gesamtübersicht.** Während des Spiels sieht die Lehrkraft auf ihrem iPad möglichst immer eine Gesamtübersicht. Dieselbe Übersicht ist für alle auf der digitalen Tafel sichtbar.
21. **Effekte.** Die Lehrkraft kann Effekte für alle auslösen. Sie werden je Spiel passend gestaltet, soweit möglich.
22. **Betrieb.** Auslegen auf mindestens 30 gleichzeitige Geräte und parallele Klassen. Verspätete und kurz getrennte Geräte finden zurück ins laufende Spiel.
23. **Ustinov-Rennen 3D** ([PUG-race](https://github.com/MaxUhink/PUG-race)) gehört als fertiges Spiel ohne Lerninhalte zur Plattform. Die Vorgaben zu Lernzielen, Quiz und Hilfen gelten dafür nicht.

**Entschieden (Max, 26.12.2026):** In der Lobby werden Vornamen verwendet. Vornamen sind personenbezogene Daten; vor der Klärung mit der Schule (R-14) kein Einsatz mit Lernenden.

**Offen:** Hosting (verarbeitet IP-Adressen) und das älteste iPad, das funktionieren muss.

---

## Teil F: Spieltypen, Spielspaß, Gruppen und Grafik

Vorgabe Max, 26.12.2026.

24. **Zwei Spieltypen.** a) Inhalte erarbeiten, b) Inhalte vertiefen und üben. Jedes Konzept nennt seinen Typ. Typ a setzt kein Vorwissen voraus, das erst im Spiel erworben werden soll.
25. **Unterhaltungswert** ist ein Schwerpunkt, nicht Beiwerk. Die fachliche Entscheidung bleibt Teil der Spielmechanik. Jedes Konzept benennt, was Spaß macht und warum man eine weitere Runde spielt. Spielspaß gilt erst als belegt, wenn Menschen das Spiel gespielt haben; simulierte Spieler belegen ihn nicht.
26. **Gruppen.** Ideal sind kooperative und kompetitive Spiele mit möglichst der ganzen Klasse. Ebenfalls sinnvoll sind 2er-, 3er-, 4er- und 5er-Teams. Solospiele sind in Ordnung, wenn es nicht anders geht oder das Spiel sonst didaktisch keinen Sinn mehr ergibt. Konzepte nennen Gruppengrößen, den Umgang mit Restgruppen, ob sich eine Gruppe ein iPad teilt oder jede Person eins hat, und die Aufgabe jeder Person.
27. **Grafik.** So gut und ansprechend wie möglich, gern in 3D. Objekte, Formen und Flächen sind professionell und schön gestaltet. Vereinfachungen sind nur in Prototypen in Ordnung und werden dort benannt. Grenzen: flüssig auf den Schul-iPads (bei 3D mit sparsamer Stufe oder 2D-Ersatz), Bibliotheken und Modelle lokal statt per CDN, nur eigene oder passend lizenzierte Inhalte mit Quellenangabe, fachlich richtige oder als Modell kenntliche Darstellung, gute Lesbarkeit.
28. **Zugänglichkeit.** Keine Information nur über Ton; Ton ist abschaltbar (Nr. 34). Nichts blitzt häufiger als dreimal pro Sekunde. Was nur gezeichnet ist (Canvas, 3D), wird für wichtige Rückmeldungen auch als Text gezeigt.
29. **Geräte und Spieldauer.** Alle Lernenden haben ein eigenes iPad von der Schule. Ein Spiel dauert 2 bis 15, höchstens 20 Minuten; das können auch mehrere Runden desselben Spiels sein. Konzepte nennen Rundenlänge und Gesamtdauer. (Max, 26.12.2026, 02:37 Uhr)
30. **Aussehen wie ein richtiges Spiel.** Nichts darf selbst gemacht oder billig wirken. Jedes Spiel hat ein großes gerendertes Startbild, gerenderte Figuren und Gegenstände statt einfacher Kreise und Kästen und eine erkennbare Spielwelt. Vorlagen und Werkzeug: [Assets/kunst](07_Design/Assets/kunst/README.md). (Max, 26.12.2026, 19:35 Uhr, gilt für 30 bis 33)
31. **Wenig lesen, viel ausprobieren.** Startseite: ein Satz und ein großer Knopf. Regeln als kurze Bildkarten. Neues erst dann erklären, wenn es im Spiel gebraucht wird, in einem kleinen Fenster mit höchstens drei kurzen Sätzen. Hinweise erscheinen als farbige Blase mit Figur. Alles Weitere liegt unter „Mehr“. Spielspaß steht im Vordergrund, es soll nicht nach Schulbuch aussehen.
32. **Ohne Buch vollständig.** Die Spiele eines Themas führen zusammen jedes Lernziel ein und üben es. Neues Wissen wird möglichst im Spiel entdeckt und danach benannt. Zu jedem Thema gibt es eine Übersicht, welches Spiel welches Ziel einführt.
33. **Schatz am Ende.** Wer eine Runde zu Ende spielt und danach eine Schlüsselaufgabe zum Spiel selbst löst, öffnet eine Truhe und sammelt Übungsfragen zu den Zielen des Spiels. Nach einem Fehler folgen Lösung, Merksatz und eine neue Aufgabe, beliebig oft und ohne Strafe. Die Aufgabe darf sich durch bloßes Tippen kaum erraten lassen. Die Punktzahl spielt keine Rolle. (Max, 29.12.2026, R-64) Der Schatzcode gehört zum eingegebenen Vornamen. Er enthält nur Übungsfragen, nie Kontrollfragen, und ist kein Leistungsnachweis. Freies Üben ohne Code bleibt möglich.
34. **Vertonung.** Jedes Spiel hat Geräusche zu wichtigen Ereignissen und an passenden Stellen eine eigene Hintergrundmusik. Sie unterhält, lenkt nicht ab und darf je Spiel sehr verschieden sein. Beim Lesen und bei Fragen tritt sie zurück, Fehler klingen freundlich. Jede Spielidee und jedes Konzept beschreibt Musik und Geräusche. Alle Spiele nutzen den [gemeinsamen Tonbaustein](07_Design/Mockups/gemeinsam/README.md#ton) mit gut sichtbarem Tonknopf. In der Klasse spielt die Tafel die Musik, die Lehrkraft begrenzt den Ton der iPads. Nur eigene Klänge oder solche mit geklärten Rechten. Übersicht: [Klangkonzept](02_Ideensammlung/2026-12-27_klangkonzept.md). (Max, 27.12.2026, 03:03 Uhr; Umsetzung in der Klasse: Claude)
35. **Ergebnisnachweis.** Jedes Lernspiel bietet am Ende einer Runde und einer Übungsrunde mit einem Knopf einen Nachweis als PDF an: Vorname, Nachname und Klasse (selbst eingetragen), Datum und Uhrzeit (automatisch), Ergebnisse des Spiels und die beantworteten Übungsfragen. Dateiname: `PUG_<Spiel>_<Nachname>_<Vorname>.pdf`. Der PDF-Dialog hält Name und Klasse nur im Arbeitsspeicher und sendet sie nicht an den Spielserver. In der gespeicherten oder geteilten Datei stehen sie weiterhin. Der Nachweis ist fälschbar und dient nicht der Benotung. Alle Spiele nutzen den [gemeinsamen Baustein](07_Design/Mockups/gemeinsam/nachweis.js). (Max, 28.12.2026, 00:37 Uhr, [E-007](08_Entscheidungen/E-007-ergebnisnachweis.md))
