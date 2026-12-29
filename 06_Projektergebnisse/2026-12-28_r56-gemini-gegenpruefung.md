# R-56 · Was wir aus Geminis Gesamtanalyse übernehmen sollten

**28.12.2026 · 19:38 Uhr (Europe/Berlin) · ChatGPT · Version 1.1 · Gegenprüfung abgeschlossen, technische Empfehlungen in R-57 aufgegriffen**

**Mein Urteil für Max und das Entwicklungsteam.** Zuerst müssen sich Lehrkräfte auf den gewählten Spielmodus, die angezeigte Dauer und das Ende eines Klassenraums verlassen können. Ebenso wichtig sind der Schutz der öffentlich erreichbaren Oberflächen und die Bildnachweise. Den größten didaktischen Gewinn erwarte ich von einer Aufgabe, in der Lernende zwischen zwei Erklärungen wählen und ihre Wahl mit einem Befund begründen. Ein kompletter technischer Neubau würde diese Ziele zunächst verzögern.

Grundlage ist die von Max bereitgestellte Rückmeldung von Gemini. Die Nummern entsprechen den drei Teilen des Originals. Geprüfter Quellstand [5b29a7b](https://github.com/MaxUhink/PUG-arcade-project/commit/5b29a7bbf9e47aa27af0345c1c6e701c1ff52474), einschließlich R-54 und R-55. Der Live-Dienst kann einen älteren Stand haben. Es gab keinen Eingriff in den Dienst, keine Angriffsversuche, keinen iPad-Test und keine Erprobung mit Lernenden. Die private Vorlage bleibt unverändert. Dieses Dokument enthält ausschließlich die eigenständige Bewertung.

## Wie tragfähig ist das Gesamturteil?

**Das Lob ist in wichtigen Teilen belegt.** Die Formprüfung ergibt 136 reguläre Übungen, 22 Kontrollfragen und zehn Zusatzfragen. Alle 22 Kontrollfragen haben eine zugeordnete Übung. Beim Vergleich der Fragetexte fand ich keine wortgleichen Überschneidungen zwischen Übungs- und Kontrollteil und keinen der 22 vollständigen Kontrollfragetexte in den neun Spielseiten. Acht Seiten enthalten je 136 Übungen. Das Labor enthält gezielt P-04a und P-22e. Die Materialmenge sagt wenig darüber aus, ob jemand beispielsweise aus einer Rückstreuung auf einen kleinen Atomkern schließen kann. Dafür braucht es eine unbekannte Transferaufgabe und beobachtete Begründungen. Ein Vergleich mit „den meisten Schulprojekten“ ist ohne Vergleichsdaten offen.

**Der größere Handlungsbedarf liegt an den Übergängen.** Es gibt gemeinsame Bausteine, Regelmodule, Exportprüfungen und zahlreiche Tests. Die Fehler entstehen vor allem zwischen Katalog und tatsächlichem Spielstart, zwischen Dokumentation und Laufzeit sowie zwischen Browser und Klassenplattform. Dort sollten neue Tests ansetzen. Datensparsame Entscheidungen sind erkennbar. Eine schulische Freigabe und eine vollständige Prüfung des realen Betriebs stehen aus.

## 1 · Fehler und Risiken

### 1.1 Rätsel-Rennen · bestätigt, zeitnah korrigieren

Im [Katalog und der Startnachricht](../07_Design/Mockups/plattform/server.mjs#L37-L96) ist der Rätselmodus mit zwei Werten beschrieben. Die [Klassenansicht](../07_Design/Mockups/plattform/public/index.html#L89-L90) und die [Lehrkraft-Demo](../07_Design/Mockups/plattform/public/lehrkraft.html#L123-L124) geben nur einen weiter. Lokal in Chromium ergaben die tatsächlichen Spielstarts mit dem Aufruf `start(false)` den Normalmodus, mit `start(false, true)` den Rätselmodus und mit `start(true)` den Profimodus. Die Auswirkung ist didaktisch relevant. Wer selbst rechnen soll, bekommt eine andere Aufgabe.

**Empfehlung.** Beide Ansichten sollten dieselbe benannte Modusauswahl verwenden. Als Abnahmetest alle drei Varianten aus beiden Ansichten starten und im Spiel prüfen, welche Informationen sichtbar sind. Den direkten Solo-Start als Kontrollfall behalten. Die gesamte Online-Strecke habe ich nicht durchgespielt.

### 1.2 Eingebettete Spielansichten · dringender Schutzbedarf, Schadensausmaß offen

Die Prüfung von Absenderfenster, Herkunft und Nachrichteninhalt ist zwischen den Spielen uneinheitlich. In der Sternenschmiede gelangen Anzeigedaten teilweise in HTML-Ausgaben. Beim gemeinsamen Pausenbefehl fehlt ebenfalls eine Herkunftsprüfung. Die Folgen unterscheiden sich. Ein fremder Pausenbefehl ist eine Störung, bei dynamischem HTML können die Folgen erheblich weiter reichen. Aus der Quellprüfung ergibt sich kein Nachweis eines erfolgten Datenzugriffs. Der Speicherort, die tatsächlich bereitgestellte Version und zusätzliche Schutzmaßnahmen des Hostings sind für die Reichweite entscheidend.

**Wichtige Präzisierung.** Das vorhandene `default-src 'none'` deckt als Rückfallregel auch Verbindungsziele ab. Basis-URLs, Formularziele und zulässige einbettende Seiten müssen gesondert behandelt werden. Den Einbettungsschutz als HTTP-Antwortheader setzen. Nachrichten zentral auf erwartetes Fenster, exakte zugelassene Herkunft, Typen und zulässige Werte prüfen. Text als Text ausgeben und für Gestaltung feste zulässige Werte verwenden. Eigene Lobby und Demo müssen weiterhin funktionieren. Eine eventuelle Scobees-Einbettung separat klären. [MDN zu Nachrichten](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage) · [CSP-Rückfallregeln](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/default-src) · [Einbettungsschutz](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/frame-ancestors)

### 1.3 Labor-Expedition · teilintegrierter Prototyp

Der [Server](../07_Design/Mockups/plattform/server.mjs#L21-L48) liefert die Datei aus. Die [Übersicht](../07_Design/Mockups/plattform/public/uebersicht.js) bietet sie in Solo und Demo an. In der Klassenwahl fehlt sie. Die gemeinsame Klassenpause und die Schatzanbindung fehlen ebenfalls. Ein Ausfall während einer regulären Klassenrunde ist damit noch kein beobachteter Fehler. Dieser Startweg existiert derzeit gar nicht.

Die [Laborseite](../07_Design/Mockups/LaborExpedition/labor.html) hat ein eigenes Startbild, einen eigenen Schalter für Einfache Sprache und nutzt bereits gemeinsamen Ton und PDF-Export. R-55 gleicht die Versuchsregel an. Das [Konzept](../03_Spielkonzepte/Labor-Expedition.md) weist die spätere Integration ausdrücklich aus. Ein anderer Bilddateiname ist kein Qualitätsmangel. Vor Aufnahme in die Lobby zuerst festlegen, ob die Lehrkraft Einzelarbeit oder lokal abgestimmte Tischteams startet. Pause, Wiederaufnahme, Sprachvorgabe, Schatz, Raumschluss und Schutz der Freitexte gemeinsam testen. Netzwerkgestützte Teamrollen wären ein weiterer Ausbau.

### 1.4 Zeitangaben · Widerspruch bestätigt

Die [Lehrkraftansicht](../07_Design/Mockups/plattform/public/lehrkraft.html#L137-L140) weckt bei beiden Spielen die Erwartung unbegrenzter Zeit. [Klassenlabor](../07_Design/Mockups/gemeinsam/schalendreher-klasse.mjs) und [Modellstudio](../07_Design/Mockups/gemeinsam/modellstudio-regeln.mjs) schließen spätestens nach 15 aktiven Minuten. Die zentrale Klassenpause stoppt den Zeittakt. Eine eigene Zwei-Minuten-Warnung ist im Modellstudio belegt. Beim Klassenlabor sehe ich eine Restminutenanzeige. Die pauschale Behauptung derselben Warnung in beiden Spielen geht zu weit.

**Textvorschlag für beide Klassenmodi**

 „Ihr habt bis zu 15 Minuten Spielzeit. Wenn die Lehrkraft pausiert, hält die Uhr an. Am Ende seht ihr euren Zwischenstand.“ Die kürzere Schätzung für den Besuchertag kann als Orientierung ergänzend stehen. Für einen unbegrenzten Modus wäre eine eigene Entscheidung nötig.

### 1.5 Tests · Quote nachvollzogen, Ursache eingegrenzt

**Die Quote lässt sich für eine bestimmte Umgebung reproduzieren.** Im Ordner [Tests](tests) liegen 24 JavaScript-Dateien und ein weiterer Python-Test. Ich habe dieselben Dateien in zwei Umgebungen geprüft. In der isolierten Variante waren keine globalen Node-Pakete, kein lokales Playwright und kein NODE_PATH verfügbar. Die eingerichtete Variante nutzte Node 24.24.0, Playwright für Node 1.62.1, Chromium 158.0.8127.0 und den passenden Modulpfad. Die Projektvorgabe für das Hosting ist Node 22. Ein Lauf unter dieser Version steht aus.

| Prüflauf | Ergebnis | Was daraus folgt |
|---|---|---|
| 24 JavaScript-Tests ohne Testumgebung | 5 bestanden, 17 fehlende Playwright-Importe, 2 Pfadfehler | 19 Abbrüche beim Start. Das sind keine 19 nachgewiesenen Spielfehler. |
| Dieselben 24 mit eingerichteter Umgebung | 22 bestanden, zwei betroffene Skripte | Teamtest R-35 abgebrochen. Kernradar meldete trotz drei abgebrochener Varianten einen erfolgreichen Prozessabschluss. |
| Separater Python-Test der Atomwerft | Ohne Paket fehlender Import, mit Python-Playwright und Chromium bestanden | Bei Zählung aller Dateien im Ordner sind es eingerichtet 23 von 25. |
| Blindproben-Oberflächentest im Laborordner | Unverändert fehlgeschlagen, isolierte Testanpassung bestand alle 9 Varianten | Außerhalb der 25 Tests. |

**Korrektur vom 29.12.2026, 02:47 Uhr · ChatGPT.** In Version 1 habe ich Kernradar wegen des erfolgreichen Prozessendes irrtümlich mitgezählt. Die Tabelle berücksichtigt jetzt die Einzelprotokolle. [R-57](2026-12-29_r57-stabilisierung.md) dokumentiert die Änderungen und erneuten Prüfungen.

**Eigener Befund zu R-55.** Beim [älteren Teamtest](tests/test_r35.mjs#L85) habe ich die Anpassung nach dem zweiten Laborversuch übersehen. Der Test wählt die erste zufällig angeordnete Option und erwartet sofort „Weiter“. Nach einem Fehler ist die Wiederholung der vorgesehene Zustand. Der erste Lauf meiner Arbeitskopie scheiterte zunächst an einer fehlenden lokalen Kopie des Regelmoduls. Mit der verifizierten Originaldatei zeigte sich das Zeitlimit beim Warten auf „Weiter“. Eine lokale Testkopie prüfte nach einem Erstfehler die drei verbleibenden Optionen und antwortete ein zweites Mal. Damit bestand der Dreierfall einschließlich Protokoll und Rollen. Für einen dauerhaften Test sollten richtige und falsche Erstwahl gezielt vorgegeben werden. Auch der Blindproben-Test bestand lokal mit einer Nachbildung von Start und Ergebnis-Schaltfläche. Beide Anpassungen dienten nur der Ursachenprüfung und sind nicht im Repository umgesetzt.

**Weitere Einzelbefunde**


- Der separate [Blindproben-Oberflächentest](../07_Design/Mockups/LaborExpedition/test-blindprobe-ui.cjs) scheitert lokal reproduzierbar am fehlenden Objekt `Nachweis` im nachgebauten Browserkontext. Die echte Laborseite lädt den Baustein. Für die Simulation die benötigten Methoden nachbilden und ihre Aufrufe prüfen, den realen PDF-Weg zusätzlich im Browser absichern. Der bestandene Regeltest aus R-55 und der defekte Oberflächentest sind verschiedene Prüfungen.
- [HTTP-Übersichtstest](../07_Design/Mockups/plattform/test-uebersicht-http.mjs) startet den Server relativ zum Aufrufordner. Der bisher dokumentierte Aufruf im Plattformordner erklärt frühere Erfolge. Pfade relativ zur Testdatei auflösen und auch vom Projektstamm testen.
- [Exportprüfung](../09_Quizfragen/pruefe_stand.py) importiert `openpyxl`. Die einfache Formprüfung läuft ohne dieses Paket. Für Node, Python und den Browser fehlen gemeinsam dokumentierte, reproduzierbare Installationsschritte. Ein Testausfall vor der ersten Prüfung wird künftig separat ausgewiesen.

### 1.6 Alte Speicherwerte · gezielte Bereinigung sinnvoll

[Raumbereinigung](../07_Design/Mockups/plattform/public/raumbereinigung.js) berücksichtigt frühere Rennbestzeiten, die neuere Namensfamilie für Zeiten fehlt. Ton und Schatz haben eigene Schlüssel. Daraus folgt noch keine dauerhafte Speicherung jeder Klassenrunde. Der [Speicheradapter](../07_Design/Mockups/plattform/public/spiel-speicher.js) hält Klassenwerte flüchtig und trennt freiwillig gespeicherte Solowerte. Auch die Tonwahl im eingebetteten Spiel ist flüchtig.

Übrig gebliebene, eindeutig zuordenbare Altwerte einmalig und versionsbezogen bereinigen. Vorher mit drei Fällen prüfen, dass ein alter Klassenwert verschwindet, ein gewollter Solospielstand erhalten bleibt und ein separates Lernpassprofil unberührt bleibt. Ein pauschales Löschen könnte gerade auf gemeinsam genutzten Geräten unerwünschten Datenverlust verursachen.


### 1.7 Schutz von Anmeldung, Räumen und Sitzungen · hohe Priorität

R-15 enthält bereits eine Verzögerung und eine Grenze für Fehlversuche je Verbindung, eine Frist vor der Anmeldung, getrennte Tafelrechte sowie die Bereinigung verlassener Räume nach zwei Stunden ohne Lehrkraft. Diese Maßnahmen erfüllen jeweils verschiedene Zwecke. Eine verbindungsübergreifende Begrenzung und ein unabhängiges Höchstalter angemeldeter Sitzungen bleiben offen. Die Gültigkeit eines Tafelcodes ist von der Dauer einer bereits eröffneten Sitzung zu unterscheiden.

**Vorschlag für den Betrieb.** Fehlversuche abgestuft über mehrere Verbindungen begrenzen, QR-Erzeugung an den berechtigten Raumkontext binden und öffentliche Adressen aus geprüfter Konfiguration bilden. Für gemeinsam genutzte Schulnetze eine reine IP-Sperre vermeiden. Sie könnte eine ganze Klasse aussperren. Im regulären Betrieb ein starkes, vorab konfiguriertes Geheimnis voraussetzen. Abmeldung, serverseitigen Ablauf, Vorwarnung und kontrollierten Wiedereintritt testen. Vier Stunden sind ein möglicher Diskussionswert. Maßgeblich sind Unterrichtslänge, Pausen und Gerätewechsel.

**Seit R-55 neu.** Der [neue Serverstand](https://github.com/MaxUhink/PUG-arcade-project/commit/5b29a7bbf9e47aa27af0345c1c6e701c1ff52474) erzeugt bei fehlender Konfiguration ein temporäres Geheimnis. Der Server kann dadurch betriebsbereit erscheinen, obwohl die Lehrkraft ihren Zugang nicht kennt. Für den produktiven Start würde ich eine klare Konfigurationsprüfung verlangen. Auch die vom vorgeschalteten Server gelieferten Adressangaben gehören in die Betriebsprüfung. Die Anleitung nennt noch den alten Standardport. Den tatsächlichen Online-Stand habe ich nicht geprüft. [OWASP zu WebSockets](https://cheatsheetseries.owasp.org/cheatsheets/WebSocket_Security_Cheat_Sheet.html) · [Sitzungsverwaltung](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)

### 1.8 Elementfotos · Nachweise ergänzen, Austausch einzeln entscheiden

**Nachgezählt.** Die 36 Einträge in der [Spielseite](../07_Design/Mockups/Periodensystem.html#L227) sind mit 28 × CC BY 3.0, 3 × BY-SA 3.0, 1 × BY-SA 4.0, 1 × BY 2.0 und 3 × gemeinfrei gekennzeichnet. Die JPEG-Daten einschließlich der Daten-URL-Präfixe belegen 1.128.200 Bytes. Der Sammelhinweis nennt bereits Wikimedia Commons und die Verkleinerung. Geminis Aussage, ein Bearbeitungshinweis fehle vollständig, ist daher falsch. Die Tabelle nennt Urheber, Lizenz und Dateiname. Eindeutige Quellen- und Lizenzverweise fehlen.

| Motiv | Angabe der Originalseite | Bewertung |
|---|---|---|
| [Kohlenstoff](https://commons.wikimedia.org/wiki/File:Pure_Carbon.png) | Texas Lane · [BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | Zuordnung passt. Im Spiel als JPEG eingebunden, Original als PNG bezeichnet. |
| [Fluor](https://commons.wikimedia.org/wiki/File:Fluoro_liquido_a_-196%C2%B0C_1.jpg) | Fulvio314 · [BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Zuordnung passt. |
| [Natrium](https://commons.wikimedia.org/wiki/File:Na_%28Sodium%29.jpg) | Dnn87 · [BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Zuordnung passt. |
| [Magnesium](https://commons.wikimedia.org/wiki/File:Magnesium_crystals.jpg) | Warut Roonguthai · u. a. [BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) | Die im Spiel genannte Lizenz ist eine angebotene Wahl. |

Die vier Zuordnungen sind anhand der Dateiseiten geprüft. Eine vollständige Rechteprüfung aller 36 Dateien steht aus. [Antimon](https://commons.wikimedia.org/wiki/File:Antimony-4.jpg) und [Tellur](https://commons.wikimedia.org/wiki/File:Tellurium2.jpg) führen auch auf Commons einen unbekannten Urheber. Herkunft und gewünschte Namensnennung sollten pro Foto abgeglichen werden.

**Rechtliche Einordnung.** Die Zusammenstellung mehrerer eigenständiger Werke in einer HTML-Datei führt für sich genommen zu keiner automatischen ShareAlike-Pflicht für den gesamten Spielcode. Die Pflichten für das jeweilige Bild bleiben erhalten. Tatsächliche Bearbeitungen und bloße technische Formatumstellungen sind nach der jeweiligen Lizenz zu unterscheiden. Zur verlässlichen Pflege pro Bild Quelle, Titel, geforderte Namensnennung, genaue Lizenz samt URI und tatsächliche Änderungen als Text hinterlegen. Offline müssen die Angaben lesbar bleiben. Ein Austausch ist sinnvoll, wenn sich Herkunft, Bedingungen oder gewünschte Nutzung nicht verlässlich vereinbaren lassen. [CC-FAQ, Sammlungen](https://creativecommons.org/faq/#if-i-create-a-collection-that-includes-a-work-offered-under-a-cc-license-which-licenses-may-i-choose-for-the-collection) · [BY-SA 3.0 § 4](https://creativecommons.org/licenses/by-sa/3.0/legalcode.en) · [BY-SA 4.0 § 3](https://creativecommons.org/licenses/by-sa/4.0/legalcode.en) · [BY 3.0](https://creativecommons.org/licenses/by/3.0/legalcode.en) · [BY 2.0](https://creativecommons.org/licenses/by/2.0/legalcode.en)

### 1.9 Schullogo und Datenschutz · Freigaben getrennt bearbeiten

Der [Branding-Vermerk](../assets/branding/README.md) dokumentiert die bereitgestellten Dateien und die offene externe Verwendung. Der Vermerk lässt offen, ob eine externe Nutzung gestattet ist. Für das öffentlich sichtbare Projekt die Freigabe für Logo, Bildmarke, öffentliche Demo und herunterladbare Dateien jetzt klären. Die Beschäftigung mit dem Logo erst zum ersten Unterrichtstermin käme zu spät.

Bei R-14 die [Schulvorlage](2026-12-26_datenschutz-vorlage.md) um die tatsächlichen Datenwege ergänzen. Der Server verarbeitet Vornamen, Lehrkraftnamen und Fortschritt. Der Lehrkraftclient bekommt auch Zähler je Person, selbst wenn die Ansicht nur Summen zeigt. Das [PDF](../08_Entscheidungen/E-007-ergebnisnachweis.md) wird lokal erzeugt. Sobald es gespeichert und abgegeben wird, existiert eine personenbezogene Datei einschließlich Name im Dateinamen. Auch Protokollfreitexte, Host-Protokolle, Löschfristen, Zugriffsrechte, Zweck und ggf. Auftragsverarbeitung gehören in die Entscheidung. IServ ist zurückgestellt. Bei Scobees ist zunächst die manuelle Abgabe mit Testdaten vorgesehen. Eine allgemeine Freigabe für spätere Schnittstellen wäre zu weitgehend. [SchulG NRW § 120](https://recht.nrw.de/lrgv/gesetz/15122026-schulgesetz-nrw-schulg/) · [DSGVO, insbesondere Art. 5, 25, 28 und 32](https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32016R0679)

### 1.10 Schul-iPad und Safari · höchste praktische Unsicherheit

Der [Testbogen](../05_Projektplanung/iPad-Kurztest.md) ist vorhanden, die Ergebnistabelle leer. Das belegt eine Dokumentationslücke bei den Geräteergebnissen. Es lässt sich daraus nicht ableiten, dass nie jemand privat etwas auf einem iPad ausprobiert hat.

- **PDF.** Die [Abfrage](../07_Design/Mockups/gemeinsam/nachweis.js#L107-L115) prüft eine besondere Einbettungssituation. Herkunft und Download-Berechtigung sind verschiedene Eigenschaften. Die normale Plattform erzeugt einen eigenen Rahmen ohne explizites Sandbox-Attribut. Ein externer Dienst kann andere Einschränkungen setzen. Speichern, Öffnen und Abgabe getrennt beobachten. Ein sichtbarer Knopf oder eine Vorschau allein genügt nicht. [MDN zu eingebetteten Seiten](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#sandbox)
- **Rätselkachel.** Die CSS-Eigenschaft `zoom` wird im CSS-Viewport-Entwurf spezifiziert und ist laut MDN seit 2024 browserübergreifend breit verfügbar. Das Etikett „nicht standardisiert“ ist zu pauschal. Prüfen, ob die doppelte Darstellung im schmalen Bereich abschneidet oder Bedienelemente verschiebt. [CSS-Entwurf](https://drafts.csswg.org/css-viewport/#zoom-property) · [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/zoom)
- **Grafik und Ton.** Auf dem ältesten verfügbaren Schulgerät dieselbe Szene mit und ohne Musik sowie mit reduzierter Grafik vergleichen. Im Klassenmodus kann die Tafel die Musik übernehmen. Ein Solotest mit allen Effekten und ein Klassenraumtest bilden unterschiedliche Lasten ab.


## 2 · Verbesserungen im Einzelnen

### 2.1 Einzeldateien, Erzeugung und Speicher · zwei Ausgaben aus derselben Quelle

Gemini erkennt ein Wartungsproblem. Die neun HTML-Dateien belegen zusammen **6.137.886 Bytes**, lokal einzeln mit gzip Stufe 6 komprimiert **3.392.455 Bytes**. Das sind Dateimessungen vor der Serveranpassung. Die tatsächliche Übertragung im Schulnetz bleibt zu messen. Die 28 WebP-Dateien sind der gemeinsame Bildbestand. In den acht regulären Seiten fand ich jeweils 13 bis 18 WebP-Daten-URLs, im Labor vier. Der vollständige Fragenpool steckt in acht Seiten. Das relativiert die behauptete Vervielfachung.

Die [Aktualisierung](../09_Quizfragen/aktualisiere_spiele.py#L114-L129) ruft den Labor-Build bereits auf, gleicht seine beiden Übungsfragen ab und prüft auf enthaltene Kontrollfragen. Marker bleiben empfindlich, aber ein erkannter Markerfehler mit Abbruch ist ein sinnvoller Schutz. Die dringendere Schwachstelle der Wartung ist die textuelle Speicherersetzung beim Ausliefern. Ein [Adapter](../07_Design/Mockups/plattform/public/spiel-speicher.js) existiert. Die Spiele sollten ihn direkt ansprechen. Danach eine Spielseite als Webfassung und eigenständige Offline-Datei erzeugen und beide auf identische Fachlogik, Sprachwechsel, Ton und Speicherverhalten testen.

### 2.2 Labor und gemeinsame Bausteine · sinnvolle Grenzen ziehen

Gemeinsam pflegen würde ich Startoptionen, Sprache, Tonbegrenzung, Pause und Fortsetzen, Abschluss, PDF, Speicher und die Übergabe an die Schatzkammer. Beim Labor bleiben Proben, Rollen, Beobachtungen und Protokoll im eigenen Regelmodul. Das schützt fachliche Besonderheiten und vermeidet eine unnötige Abhängigkeit von der Oberfläche der anderen Spiele. Eine einheitliche Schalterbeschriftung hilft Lernenden. Identische CSS-Klassennamen allein lösen keine Integrationsfrage.

### 2.3 Skripte und Schutzregeln · für die Plattform vorziehen

Der Unterschied zwischen [Übersicht](../07_Design/Mockups/plattform/public/uebersicht.html), [Lernpass](../07_Design/Mockups/plattform/public/lernpass.html), Einstieg und Lehrkraftseite ist nachvollziehbar. Lehrkraft und Tafel verwenden dieselbe HTML-Quelle. Auch die kleinen Initialisierungen für flüchtige Toneinstellungen beim Auslagern berücksichtigen. Dann die strengere Skriptrichtlinie testen. Erfolgskriterien sind funktionierende Anmeldung, Wiederbeitritt, Tafel, eigener Spielrahmen und Demo. Die lokale Ein-Datei-Ausgabe braucht eine gesondert geprüfte Lösung. Externe Skriptdateien ersetzen keine Prüfung eingehender Daten.

### 2.4 CSS und PUG-Gestaltung · bereinigen, Lesbarkeit getrennt bewerten

Im [Plattformstil](../07_Design/Mockups/plattform/public/plattform.css) liegen mehrere Generationen von Regeln. Die drei genannten Stellen für die Farbauswahl legen teilweise unterschiedliche Eigenschaften fest. Eine spätere Hintergrundregel kann eine frühere überlagern und der Auswahlrahmen trotzdem erhalten bleiben. Das Beispiel belegt Pflegeaufwand. Es beweist keinen unsichtbaren Auswahlzustand.

Der kräftige Verlauf hinter Menükarten steht in Spannung zur ruhigen Grundfläche aus [AGENTS.md](../AGENTS.md). Helle Leseflächen und dunklere Spielszenen sind getrennt zu bewerten. Der vorhandene Kontrasttest bestand lokal für seine geprüften Ansichten. Das belegt keine vollständige Barrierefreiheit. Vor einem Redesign Auswahl, Fokus, Textkontrast, 44-Pixel-Treffflächen und reduzierte Bewegung an den tatsächlichen Menüs vergleichen. Erst danach die Basisschicht, Spielwelt und Komponentenzustände zusammenführen.

### 2.5 Audio und Leistung · plausible Hypothese, Messung erforderlich

Im [Tonbaustein](../07_Design/Mockups/gemeinsam/ton.js#L188-L198) wird bei laufendem Audiokontext etwa alle 360 ms geprüft, ob Lesetext sichtbar ist. Eine Geometrieabfrage kann eine noch ausstehende Layoutberechnung auslösen. Wie oft das passiert und wie viel Zeit es kostet, ergibt sich aus dem Quelltext allein nicht. Der Stereo-Hall mit einer 1,7 Sekunden langen Impulsantwort ist ebenfalls ein sinnvoller Messkandidat.

Beim Öffnen und Schließen von Dialogen den Musikzustand direkt aktualisieren, bei Texteingaben Fokusereignisse nutzen. Ein Beobachter nur am Quizdialog übersieht eventuell Hilfen, Karten und Laborfelder. Eine reduzierte Tonstufe erst nach Vergleich derselben Szene mit und ohne Hall einführen. Beobachten, ob Eingaben verzögert reagieren, der Ton aussetzt oder Lesepausen fehlschlagen. Eine Größenordnung der Einsparung ist offen.

### 2.6 PDF · Textzugänglichkeit vor pauschaler Verkleinerung

[Nachweis.js](../07_Design/Mockups/gemeinsam/nachweis.js) zeichnet jede Seite mit 1.240 × 1.754 Pixeln. Das entspricht auf A4 etwa 150 ppi und bei vier Bytes pro Pixel rechnerisch 8,30 MiB Rohbild je Seite. Vorschauen und Zwischenschritte kommen hinzu. Das ist keine Messung des Gesamtspeichers. In den neun lokal generierten Prüfdokumenten lagen ein bis zwei Seiten und rund 117 bis 422 kB vor. Aus keinem ließ sich über die PDF-Textschicht Text extrahieren. Einige Tests erzeugen den Abschluss direkt, im Labor setzt der allgemeine PDF-Test einen Prüfknopf ein. Die Ergebnisse sind keine Obergrenze für lange Freitexte.

**Empfehlung.** Zuerst eine übersichtliche erste Seite mit eindeutigem Rundenbezug. Dann durchsuchbaren Text und eine geeignete eingebettete Schrift für Umlaute, chemische Zeichen und Sonderzeichen erproben. Eine reine WinAnsi-Lösung kann Zeichen verlieren. Eine Textschicht allein gewährleistet auch noch keine sinnvolle Vorlesereihenfolge. Alle geforderten Antworten bleiben erhalten. Die Basisübung ist bereits in zwei Teile zu je elf Fragen aufgeteilt.

### 2.7 Drei kleine Bedien- und Robustheitsprobleme

| Beobachtung | Beurteilung und konkrete Rückmeldung |
|---|---|
| Textauswahl der Lehrkraft | Der Index wird vor der Auswahl nicht ausreichend geprüft. Bei ungültigem Index kann das Textfeld in der JSON-Nachricht fehlen. Ein sichtbares Wort „undefined“ ist damit nicht bewiesen. Nur vorhandene ganzzahlige Auswahlwerte akzeptieren und sonst keine Klassenmeldung senden. |
| Doppelte Schatzkammer | Im Katalog ist die Übungsoption eine leere Liste. Diese gilt in JavaScript als wahr. Dadurch kann zusätzlich zum festen Knopf ein zweiter Weg zur gleichen Seite erscheinen. Beide Ziele normalisieren und bei Gleichheit nur den eindeutig benannten Knopf zeigen. Andere Spiele behalten ihre Proberunde. |
| Meldung in der Blindprobe | Der Text entsteht aktuell aus der internen Auswertung. Das begründet vorbeugende Pflege. Einen fremd steuerbaren Eingabepfad habe ich hier nicht nachgewiesen. Rückmeldungen über Textknoten ausgeben und beabsichtigte Gestaltung ausdrücklich aufbauen. |

### 2.8 Spieltiefe der Lernziele 03–08 · wichtig, aber differenziert bewerten

Der [Element-Detektiv](../07_Design/Mockups/Periodensystem.html#L987-L1023) verlangt bereits Entscheidungen. Man findet Metalle, ordnet Verwandte zu und sagt Eigenschaften einer Lücke voraus. Die Fälle lassen sich erneut starten. [R-31](2026-12-26_r31-ohne-buch.md) zeigt die starke Konzentration der Einführung auf ein Spiel. Die [korrigierte Gesamtprüfung](2026-12-28_fable-gesamtpruefung.md) belegt weitere Übungsorte. Die Laborfrage nach der Familie von Kalium greift Ziel 04 auf. Flammenfarben belegen für sich keine Reaktivitätsreihe.

| Ziel | Nächster sinnvoller Denkschritt |
|---|---|
| 03 Stoffklassen | Vorhandene Stoffdaten und Kartenposition zusammen auswerten. Einen Gegenfall zur Faustregel „links gleich Metall“ erklären, etwa Wasserstoff. |
| 04 Familien | Familienzuordnung mit zwei Indizien begründen. Auch Erdalkalimetalle berücksichtigen. |
| 05 Alkalimetalle | Zwei vergleichbare digitale Beobachtungen auswählen und begründen, warum ein dritter Vergleich wenig aussagt. |
| 06 Halogene | An Belegen den Unterschied zwischen einem Element und seiner Verbindung erklären. Die Eigenschaften des Salzes nicht auf das Element übertragen. |
| 07 Edelgase | Für eine Schutzatmosphäre auswählen und die geringe Reaktionsneigung begründen. Die Leuchtfarbe liefert diesen Beleg nicht. |
| 08 Geschichte | Erst eine Lücke vorhersagen, dann historische Daten aufdecken. Gemeinsame Ordnungsleistung von Meyer und Mendelejew und Mendelejews konkrete Vorhersage unterscheiden. |

Auch die übrigen Ziele sind unterschiedlich tief erschlossen. Bei 13 bleibt die Teilchenwaage kurz, bei 16/17 hängt die Eigenleistung vom Modus ab. Die Kernziele sind **01–17 und 19–23**. Die oft genutzte Kurzform „09–22“ schließt das Zusatzziel 18 ein und lässt 23 außen vor.

### 2.9 Fragenpool und Zeugenfragen · zwei getrennte Befunde

**Dokumentation.** Die [Themendatei](../09_Quizfragen/chemie-8_atombau-periodensystem.md) erklärt ihren historischen Prüfstatus ausdrücklich. Freigabe zur Veröffentlichung, fachliche Durchsicht durch Max, Einbau, tatsächlich bereitgestellte Fassung und Unterrichtserprobung sind verschiedene Aussagen. Den Entwurfsvermerk ohne fachliche Abnahme zu streichen wäre irreführend. Die Spalte „Passt am besten in“ enthält Planungsideen. Für den Unterricht sollte daneben für jedes Ziel stehen, wo es eingeführt, durch eine Entscheidung geübt und in einer Basisübung abgefragt wird. Arbeitstitel als Ideen kennzeichnen. Die Übersicht erwähnt außerdem noch „beide Spiele“.

**Wiederholung.** Das Feld `gefragt` wird angelegt und bei der Auswahl nicht verwendet. In der Zeugenbefragung gibt es vier Auswahlen. Die erste zieht aus P-01d/e, die zweite aus 03/05, die dritte aus 04/06/07 und die letzte aus 01/02/08/23. Nur die erste und letzte Auswahl überlappen. Bei gleichmäßiger unabhängiger Auswahl trifft die letzte von 25 möglichen Fragen mit **1/25 = 4 %** dieselbe Frage wie zu Beginn. Das ist ein rechnerischer Wert für diesen Pool. Absichtliche Wiederholung mit einer anderen Variante bleibt sinnvoll. Bereits gezeigte IDs innerhalb eines Durchlaufs zuerst ausfiltern.

### 2.10 Tests, Altstände und Repository · klare Zuständigkeit festlegen

Am Prüfstand war kein GitHub-Actions-Workflow im Dateibaum. Im Projektstamm fehlen ein übergreifendes Testkommando und die Testabhängigkeiten. Die neuen Befehle für Build und Lint prüfen lediglich die Syntax der Serverdatei. Das [Plattformpaket](../07_Design/Mockups/plattform/package.json) hat bereits einen eigenen Testbefehl. Die Tests liegen in mehreren Verzeichnissen. Das erklärt, warum eine grüne Teilprüfung andere Fehler übersieht.

Die kompilierte Python-Datei gehört aus der Versionsverwaltung und in die Ausschlussliste. Vor dem Verschieben der Rennversionen 01/02 Verweise und historischen Nutzen prüfen, anschließend als Archiv kennzeichnen. Am geprüften Stand zählte ich im Ergebnisordner 39 Markdown-Berichte plus README, vor diesem Bericht. Eine kurze aktuelle Übersicht mit Links und klaren Ständen hilft mehr als neue Kopien der Regeln. Das separate Code-Repository meldete Größe 0. Die Plattform läuft laut Roadmap aus dem Projekt-Repository. R-16 sollte erst nach Festlegung einer eindeutigen Quelle für Builds, Tests und Veröffentlichungen umgesetzt werden.


## 3 · Rückmeldung zu den neun Vorschlägen

### 3.1 Sicherheits- und Fehlerkorrekturen · übernehmen und in drei prüfbare Pakete teilen

1. **Schutz des Betriebs.** Nachrichtenprüfung und sichere Darstellung, Einbettungsregeln, Konfiguration, QR-Erstellung, Fehlversuche und Sitzungsende gemeinsam prüfen. Die bestehende Demo und die eigenen eingebetteten Spiele müssen weiterhin starten. Zugriffe von außen erst nach ausdrücklicher Freigabe auf zusätzliche Einbettungswege ausweiten.
2. **Verlässlicher Unterrichtsablauf.** Rätselmodus in Klassenansicht und Demo, Zeitangaben, doppelte Schatzkammer und ungültige Textauswahl korrigieren. Altdaten nur nach festgelegtem Speicherzweck bereinigen. Jede Korrektur erhält einen Test, der den bisherigen Fehler sichtbar macht.
3. **Automatisierung.** Bei Änderungen zuerst Fragenformat, Synchronisierung einschließlich Labor, Regellogik, Oberflächensimulation und HTTP-Start prüfen. Danach Browserläufe mit festgelegten Abhängigkeiten und dem zugehörigen Chromium. Für die Tabellenexporte Python-Abhängigkeiten festhalten. Ein verpflichtender kleiner Lauf pro Änderung und ein vollständiger Lauf vor Veröffentlichung sind realistisch. Auch die älteren Tests aus R-35 und R-39 aufnehmen.

Die drei Pakete lassen sich getrennt prüfen und rückgängig machen. Eine neue Spielmechanik würde die Fehlersuche in diesem Schritt erschweren.

### 3.2 15-Minuten-iPad-Test · als erster Durchlauf übernehmen

Den [vorhandenen Testbogen](../05_Projektplanung/iPad-Kurztest.md) verwenden. Dies ist ein Zeitbudget für eine erste Sichtung mit vorbereiteten Spielständen und erfundenen Daten. Es ist keine gemessene Gesamtdauer.

| Minuten | Aufgabe | Ergebnis, das festgehalten wird |
|---|---|---|
| 0–2 | Modell, iPadOS, Safari, bereitgestellte Version und Ausrichtung festhalten. | Stimmt die Fassung mit dem zu prüfenden Spielstand überein? |
| 2–5 | Elementrennen im Rätselmodus, Schalendreher und Kernradar kurz anspielen, einmal drehen. | Stimmen Modus, Wischen, Tippen, Randgesten und sichtbare Fläche? |
| 5–8 | Sternenschmiede mit Ton, dann reduziert. App wechseln und zurückkehren. | Sind Steuerung, Grafik und Ton stabil? Gibt es einen brauchbaren Ersatz bei 3D-Ausfall? |
| 8–12 | Ein Runden-PDF direkt und in der Lobby speichern, in Dateien öffnen, zweiten Versuch gegen Erstwert prüfen. | Stimmen Dateiname, Seiten, Umlaute und gewählte Erstantwort? |
| 12–15 | Labor mit Bildschirmtastatur und vorbereitete Offline-Datei über den vorgesehenen Öffnungsweg testen. | Bleibt das Eingabefeld sichtbar? Startet die Datei interaktiv oder nur als Vorschau? |

Scobees mit eigenem Testauftrag und Sichtkontrolle der Abgabe separat durchführen, falls die Zeit nicht reicht. Bei der Lobby braucht es einen vorbereiteten Lehrkraftraum. Für R-02 zwei Geräte in unterschiedlichen Netzen verwenden. Ein erfolgreicher Einzeltest beantwortet die Frage nach 30 gleichzeitigen Geräten noch nicht.

### 3.3 Bildrechte und Schulentscheidung · Unterlagen bündeln

Den Bildnachweis vervollständigen und die vier BY-SA-Bilder nur bei konkretem Klärungsbedarf austauschen. Eine kurze Entscheidungsvorlage ist sinnvoll. Sie sollte mit dem Geltungsbereich beginnen und getrennte, dokumentierbare Entscheidungen ermöglichen.

| Entscheidung | Was die Schule dazu braucht |
|---|---|
| Öffentliche Darstellung | Berechtigung für beide Logos, Einsatzorte, verantwortliche Stelle und Nachweis der Bildlizenzen |
| Hosting und Klassenraum | Betreiber, tatsächlich genutzte Region, Protokollierung, weitere Dienstleister, Vertragslage, Zugänge, Löschung und Verhalten bei Störungen |
| Lernenden- und Lehrkraftdaten | Erforderlichkeit pro Feld, Sichtbarkeit auf Tafel und Geräten, Zuständigkeiten und Aufbewahrung |
| PDF und Abgabe | Erforderliche Angaben, Dateiname, zugelassener Abgabeort, Berechtigungen und Löschtermin |
| Spätere Integrationen | Eigener Prüfauftrag je Schnittstelle. IServ bleibt nach R-49 zurückgestellt. |

Die [bestehende Vorlage](2026-12-26_datenschutz-vorlage.md) und die [Prüfung zu Scobees und IServ](2026-12-28_r52-nachweise.md) sind die Ausgangspunkte. Die Entscheidung bleibt bei den zuständigen Stellen.

### 3.4 Webfassung und Offline-Datei · Pilot statt pauschaler Einsparzusage

Die gemeinsame Webausgabe lohnt sich besonders bei mehreren Spielen auf demselben Gerät. Ein Browsercache auf dem ersten iPad versorgt die übrigen 29 Geräte üblicherweise nicht. Gerade beim gleichzeitigen Erststart desselben Spiels müssen alle Geräte die benötigten Bestandteile zunächst erhalten. Die behaupteten „über 80 %“ sind durch die untersuchten Daten nicht belegt.

**Messplan.** Vorher und nachher dieselbe Reihenfolge auf demselben Gerät testen. Erster Start mit leerem Cache, Wiederholung, Wechsel ins nächste Spiel. Übertragene Bytes, Zeit bis zur ersten bedienbaren Aktion und Fehler getrennt protokollieren. Für die Klassenlast zusätzlich einen synchronen Start messen. Eine gemeinsame Webfassung darf keine Daten nachladen müssen, wenn ausdrücklich die Offline-Ausgabe geöffnet wird. Beim Labor erst die gemeinsamen Funktionen prüfen, dann die Klassenwahl freischalten.

### 3.5 Lernzielübersicht · pädagogisch wertvoll, Bezugsgröße zuerst klären

Die aktuelle Lehrkraftansicht kennt je nach Modus Fortschrittssteine, Teamwerte und richtige Antworten im Verhältnis zu Fragen. Das Periodensystem ist ausdrücklich ein Sonderfall. Die gemeinsame Quizmeldung überträgt den Wahrheitswert der ersten Antwort, aber keine Lernzielnummer. Eine verlässliche Übersicht benötigt eine definierte Herkunft jedes Zählwerts. Die Nummern 01–17 und 19–23 als IDs beibehalten.

**Beispiel mit erfundenen Daten.** „Ziel 17 · Neutronenzahl. 8 von 19 Erstentscheidungen richtig (42 %).“ Das bedeutet zunächst 19 Antworten. Die Aussage „42 % der Klasse können es“ wäre unzulässig, wenn einzelne Personen mehrfach geantwortet haben oder andere das Ziel noch gar nicht gesehen haben. Bei Teamlösungen ist die Einheit das Team. Eine zweite, korrigierte Wahl kann getrennt als Lernfortschritt erscheinen.

**Pilot.** Nur der Lehrkraft die drei Ziele mit dem größten Klärungsbedarf zeigen. Dazu Anzahl der Beobachtungen, Anteil und ein kurzer Gesprächsimpuls, etwa „Welche Zahl zählt Protonen und Neutronen zusammen?“ Fehlende Daten ausdrücklich als „noch nicht bearbeitet“ kennzeichnen. Kleine Gruppen ausblenden, keine Einzelverläufe oder Freitexte, keine Anzeige auf der öffentlichen Tafel. Werte am Rundenende verwerfen. Ein Rückschluss kann auch bei flüchtigen Daten möglich sein. Vor dem Pilot mit der Schule die Aussagekraft und erforderliche Verarbeitung klären. Keine Benotung.

### 3.6 Geführter Lernpfad · übernehmen, Reihenfolge an Voraussetzungen ausrichten

Die [Soloseite](../07_Design/Mockups/plattform/public/uebersicht.js) bietet neun gleichrangige Einträge. Die Lobby wird von der Lehrkraft gesteuert. Eine optionale Empfehlung auf der Soloseite und eine passende Empfehlung für die Lehrkraft helfen mehr als ein gesperrter Weg. Fall 10 im Detektiv braucht bereits Schalen und Außenelektronen. Wer mit dem Periodensystem beginnt, sollte zunächst nur geeignete frühe Fälle verwenden. Eine freie Fallauswahl müsste dafür erst umgesetzt werden.

| Station | Ablauf | Kurze Prüfung vor dem Wechsel |
|---|---|---|
| 1 · Teilchen kennenlernen | Elementrennen, Teilchenwaage, erste Etappen | „Woran erkennst du, welches Element es ist?“ |
| 2 · Modelle prüfen | Kernradar und Modellstudio | „Welche Beobachtung passt schlecht zu einer gleichmäßig verteilten positiven Ladung?“ |
| 3 · Ordnung erklären | Schalendreher, dann Element-Detektiv und Atomwerft | „Wie hängen Schalen, Außenelektronen und Platz im Periodensystem zusammen?“ |
| 4 · Wissen anwenden | Sternenschmiede im Team oder Labor-Expedition, danach passende Übungen | „Welche Beobachtung oder Rechnung stützt deine Entscheidung?“ |

Eine Station kann mehrere Unterrichtsstunden umfassen. Für den vollen Themencheck die beiden Übungshälften mit zusammen 22 Zielen nutzen. Die Schatzkammer unterstützt die Wiederholung. Der bisherige Lernpass ist ein begrenzter Pilot für zwei Kernradar-Ziele. Er ersetzt keinen vollständigen Themencheck.

### 3.7 Zweite Labormission · vorhandenes Wasserlabor vertiefen

Die [Missionsplanung](../03_Spielkonzepte/Labor-Expedition.md#L19-L24) enthält bereits „Das Wasserlabor“ als Mission 02 und „Familienarchiv“ als Mission 06. Geminis stärkster Impuls ist die Entscheidung zwischen konkurrierenden Erklärungen. Drei unbekannte Proben aus drei Familien würden bei einer festen Eins-zu-eins-Zuordnung auch per Ausschluss lösbar. Leitfähigkeit allein ordnet Stoffe keiner eindeutigen Elementfamilie zu. Das historische Ziel 08 verlangt eine andere Denkleistung.

**Konkreter Spielzug für Mission 02.** Ein Team erhält drei vorliegende, beschriftete Beobachtungs- oder Datensätze zu Alkalimetallen. Zwei sind vergleichbar, bei einem dritten unterscheiden sich die Bedingungen. Die Lernenden wählen ein Belegpaar, formulieren eine Vorhersage und entscheiden, ob die Daten schon reichen. Bei einem ungeeigneten Paar zeigt das Spiel, welche Bedingung abweicht. Danach wird eine passende Vergleichskarte freigegeben. Das Protokoll enthält Behauptung, Beleg und Grenze der Aussage. Die Messwerte oder Medien müssen vor Umsetzung fachlich geprüft werden.

Damit lassen sich 04, 05 und 22 verbinden. Ein gemeinsames Außenelektron erklärt die Familienähnlichkeit. Der Trend innerhalb der Reihe braucht zusätzliche Belege. Für 03 und 06 das Familienarchiv, für 07 eine begründete Schutzgaswahl und für 08 eine Vorhersagekarte im Detektiv einsetzen. Eine einzige Mission würde die sechs Ziele zu oberflächlich behandeln.

### 3.8 Anfang Klasse 9 · Ionenbildung vorbereiten, Ionenweiche zur Anwendung

Das passt zu [E-003](../08_Entscheidungen/E-003-themenfolge-und-ipad-rahmen.md). Die [Ionenweiche](../03_Spielkonzepte/Ionenweiche.md) ist als Übung **nach der Einführung** angelegt. Eine kurze vorgeschaltete Aufgabe sollte zeigen, was sich bei Elektronenaufnahme oder -abgabe ändert und was konstant bleibt. Die Protonenzahl bestimmt weiter das Element. Der Ladungsunterschied ergibt sich aus der Bilanz.

Ein geeigneter Transfer vergleicht Na⁺, Ne und F⁻. Alle drei haben zehn Elektronen und unterschiedliche Protonenzahlen. Dadurch reicht die Schalenzeichnung allein nicht zur Identifikation. Die Edelgasregel als Modell für passende Beispiele behandeln und Formulierungen vermeiden, nach denen Atome etwas „wollen“. Den eigenen Themenpool für Klasse 9 mit abgestimmten Zielen und getrennten Übungs- und Kontrollfragen planen. Die 22 Ziele der Klasse 8 bleiben unverändert.

### 3.9 Nachweise für eine Klasse · schneller lesen, Beweiskraft ehrlich benennen

Die bestehende PDF-Ausgabe trennt bereits Rundenergebnis und Antworten. Bei 28 Abgaben erleichtert eine gleichbleibende erste Seite die Sichtung. Oben Spiel, Datum, Runde oder Übungshälfte und Bearbeitungsumfang. Darunter getrennt Spielergebnis, korrekte Erstversuche mit Nenner und bis zu drei Übungshinweise. Details und Laborbegründungen bleiben im Anschluss verfügbar. Ein leerer Abschnitt ist kein Nullergebnis.

Ein kurzer lokal erzeugter Code kann eine Runde wiedererkennbar machen. Er belegt weder Identität noch eigenständige Bearbeitung. Für den vorgesehenen Übungsnachweis würde ich ihn weglassen und die Zuordnung zuerst über eindeutige Rundenangaben lösen. Die Entscheidung [E-007](../08_Entscheidungen/E-007-ergebnisnachweis.md) bleibt maßgeblich. Eine verifizierte Abgabe wäre ein gesondertes Vorhaben mit anderen Anforderungen.

## Kurzübersicht für die Entscheidung

| Wann | Empfehlung | Woran wir erkennen, dass es erledigt ist |
|---|---|---|
| Jetzt | Schutz der öffentlichen Seiten und Zugänge prüfen, Bildnachweise ergänzen und Logo klären | Geprüfte Bereitstellung, dokumentierte Rechte und nachvollziehbare Zugangstests |
| Vor dem nächsten Klassenraumtest | Rennmodus, Zeittexte, R-35 und Blindproben-Test nachziehen | Beide Startwege liefern den gewählten Modus, Zeittexte stimmen, Tests laufen in einer frisch eingerichteten Umgebung |
| Vor dem Einsatz mit Lernenden | R-03, R-02 und R-14 abschließen | Echte Gerätedaten, Beitritt über zwei Netze, geklärte Zuständigkeiten und schulische Freigabe |
| Danach | Geführte Reihenfolge und Wasserlabor erproben, übersichtliche erste PDF-Seite gestalten | Lernende können eine Entscheidung mit Belegen erklären und die Lehrkraft kann die Runde zuordnen |
| Erst nach Messung oder gesonderter Entscheidung | Web-/Offline-Umbau, Audiooptimierung, Lernzielübersicht und Klasse 9 | Nachgewiesener Nutzen, klare Datenregeln und abgestimmter Stoffumfang |

Keine Spiel- oder Serverdateien geändert. Die Vorschläge in dieser Gegenprüfung ändern weder die von Max festgelegte Reihenfolge noch bestehende Freigaben.
