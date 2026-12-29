# Plattform mit Lehrkraft-Anmeldung und Lobby

**26.12.2026 · 01:37 Uhr (Europe/Berlin) · Claude im Auftrag von Max · Status Entwurf · noch nicht online**

## Was Max möchte
Lehrkraft meldet sich mit Nachname und gemeinsamem Passwort an, wählt ein Spiel, zeigt auf der digitalen Tafel QR-Code und Link. Die Klasse tritt in einer Lobby mit Namen bei. Vor dem Start gibt es Modi und Einstellungen, je nach Spiel Farbe oder Skin. Ustinov-Rennen 3D kommt als fertiges Spiel ohne Lerninhalte dazu.

## Stand
**29.12.2026, 06:24 Uhr (Claude, R-65).** Neue Seite `/ueber`. Lehrkraftseite mit „So läuft eine Stunde“, Kacheln mit Ziel, Spielform und geschätzter Dauer (`SPIELINFO` in `public/lernweg.js`). Bei neuen Spielen dort einen Eintrag ergänzen.

**29.12.2026, 05:55 Uhr (Claude, R-65).** Impressum mit Anbieter und Anschrift, neue Seite `/datenschutz`, beide in jeder Fußzeile der Plattform.

**29.12.2026, 05:28 Uhr (Claude, R-64).** Neue Seite `/impressum`, verlinkt auf allen Seiten der Plattform. In der Atomwerft gibt es nur noch den Modus „Messgerät weg!“, die Freie Wahl bleibt.

**Version 0.2, 26.12.2026 · 02:06 Uhr.** Maßstab ist [AGENTS.md, Teil E](../../../AGENTS.md).

**Version 0.3, 26.12.2026 · 02:48 Uhr (Claude).** Erstes echtes Gruppenspiel: [Sternenschmiede](../README.md#sternenschmiede). Der Server führt den Spielstand, jedes Gerät erhält nur seine eigene Ansicht. Während „Alle zur Tafel“ ändert sich bei keinem Spiel ein Zähler (Hinweis von ChatGPT, KI-033). Tests: `node test-regeln.mjs`, `node test-crew.mjs`.

**Ergänzung 0.3.1, 26.12.2026 · 03:29 Uhr (Claude).** Dateien gehen gepackt über das Netz, die Sternenschmiede mit 3D braucht so 187 statt 672 KB je iPad. Partien enden nach drei Runden oder 15 Minuten. Neuer Test: `node test-grafik.mjs`.

**Ergänzung 0.3.2, 26.12.2026 · 04:52 Uhr (Claude).** Der Server ist nicht mehr an die Sternenschmiede gebunden. Ein Klassenspiel braucht ein Regelmodul mit `neu`, `start`, `zug`, `takt`, `sicht`, `tafel`, `dazu`, `da` und `weg` ([KI-039](../../../KI-Dialog.md)), einen Eintrag in `KLASSENSPIELE` und einen im `KATALOG` mit `crew: true`. Liefert `start` nach einer beendeten Runde `false`, legt der Server eine neue Partie an.

**Version 0.4, 26.12.2026 · 05:36 Uhr (Claude), Anmeldung abgesichert (R-15).**
- Jede Anmeldung öffnet einen eigenen Raum. Ist unter demselben Nachnamen schon einer offen, führt nur die sechsstellige Raum-PIN dorthin zurück. Sie steht auf dem ersten Gerät unter „Raum-PIN“.
- Die Tafel meldet sich unter `/tafel` mit einem Code vom iPad an, der einmal und 15 Minuten gilt. Sie sieht keine Antworten einzelner Personen und kann nichts steuern. Das Passwort muss nicht mehr am Tafelrechner eingegeben werden.
- Eine falsche Angabe kostet eine Sekunde, nach fünf trennt der Server nur diese Verbindung. Fünf falsche PINs schließen für fünf Minuten nur den Weg über die PIN.
- Fremde Internetseiten können sich nicht mit dem Server verbinden.
- Test: `node test-anmeldung.mjs`.

**Korrektur 0.2.1, 26.12.2026 · 02:25 Uhr (Claude).** Drei Arten kaputter Anfragen beendeten den ganzen Server und damit alle Räume. Behoben und im Lasttest abgesichert.

| Anforderung | Stand |
|---|---|
| Anmeldung, Spielübersicht, QR-Code, Link, Lobby | ja |
| Modi und Einstellungen | Modi bei Atomwerft, Schalendreher, Kernradar; Einfache Sprache |
| Warteraum | „Schon mal ausprobieren“ startet das gewählte Spiel zum Kennenlernen; zählt nicht |
| Demo für die Lehrkraft | auf dem eigenen Gerät mit Modus und Einfacher Sprache; Sternenschmiede mit drei simulierten Helfern |
| Übersicht | iPad und Tafel (Anmeldung mit Tafel-Code); Fortschritt in PUG-Steinen und richtige Quizantworten |
| Spielformen | Klassenziel, Farbteams (Durchschnitt) oder Einzelstand |
| Effekte | Alle zur Tafel (Spiel pausiert), Konfetti, vier feste Kurznachrichten |
| Skins und Farbe im Spiel | Farbzeichen in sechs Ansichten, eigene Figur in der Sternenschmiede; Farbe bestimmt auch das Team |
| Periodensystem | meldet keinen Fortschritt |
| Ustinov-Rennen | eigene Lobby, Anmeldung und Effekte in [PUG-race](https://github.com/MaxUhink/PUG-race); die Plattform leitet nur weiter |

**Grenze:** Klassenziel und Farbteams fassen Einzelspiele zusammen. Einen gemeinsamen Spielzustand haben die Sternenschmiede, das Klassenlabor und das Modellstudio.

## Vorschläge für echtes Zusammenspiel je Spiel
Nicht gebaut.

| Spiel | Idee | Effekt nur für dieses Spiel |
|---|---|---|
| Schalendreher | Die Klasse füllt gemeinsam das Periodensystem an der Tafel, jede Person baut ein anderes Element | Zeitlupe für alle |
| Kernradar | Alle schießen auf denselben Kern und teilen ihre Bahnen an der Tafel | ein Zusatzschuss für alle |
| Atomwerft | Frachtflotte: Jedes Team liefert die Teilchen für ein gemeinsames Atom (Idee vor R-64, der Frachtflug ist seit 29.12.2026 entfernt) | offen |
| Elementrennen | Teamrennen nach dem Vorbild von PUG-race | Turbo |

## Starten und prüfen

**R-57 · ChatGPT · 28.12.2026 · 20:29 Uhr (Berlin) · Vorschlag im Prüfzweig.** Die folgenden Hinweise ersetzen die früheren Startbefehle. Alle Befehle beginnen im Hauptordner des Repositorys. Für die Tests werden Node 22 und Python 3.12 mit eigener virtueller Umgebung verwendet.

~~~
npm ci
python -m pip install -r requirements-tests.txt
npm test
python -m playwright install --with-deps chromium
npm run test:all
~~~

Der Kurzlauf prüft Fragen und Exporte, alle gebauten Lernspiele, Regelmodule, Blindproben-Oberfläche, Zugriff, Sitzungsende, Speicher und HTTP-Auslieferung. Der vollständige Lauf ergänzt die Browserprüfungen in den drei Testordnern. Er startet lokale Testserver mit eigenen Zugangsdaten. Die Ports der Einzeltests müssen frei sein. Die Tests bitte nacheinander starten. Der Lasttest ist separat. Das Python- und das Node-Paket verwenden dieselbe Playwright-Version. Bei einer Aktualisierung beide Versionen und das Browserpaket gemeinsam wechseln.

Zum Spielen ein eigenes, zufälliges Geheimnis mit mindestens zwölf Zeichen als Umgebungsvariable `LEHRKRAFT_PASSWORT` setzen. Keine Kennwörter ins Repository schreiben. `.env.example` zeigt die Variablen, sie wird nicht automatisch geladen. `npm start` startet lokal unter `http://localhost:3000/lehrkraft`. `PORT` überschreibt die Portnummer. Ohne konfigurierte öffentliche Adresse ist der Server nur auf diesem Rechner erreichbar. Ein lokal erzeugter QR-Code eignet sich daher nur zum Testen auf demselben Rechner.

### Vor öffentlichem Betrieb

- Auf dem Dienst die eine öffentliche HTTPS-Adresse ohne Pfad in `PUG_ORIGIN` setzen. Alternativ wird `RENDER_EXTERNAL_URL` verwendet. `PUG_ORIGIN` hat Vorrang. Bei `NODE_ENV=production` führt eine fehlende Adresse zum Startabbruch. Die Anwendung erwartet vorgeschaltetes HTTPS und WebSocket-Weiterleitung. Die in der Adresse genannte Domain muss mit der aufgerufenen Seite übereinstimmen.
- Ohne HTTPS-Adresse ist der Server nur auf demselben Rechner erreichbar. Tests mit iPads im WLAN, auch auf einem Raspberry Pi, brauchen deshalb HTTPS. (Claude, 29.12.2026)
- Vom Hauptordner aus `npm ci --omit=dev` und `npm start` verwenden. Eine Instanz hält die Räume im Arbeitsspeicher. Ein Neustart beendet alle Räume. Kein automatischer Neustart während des Unterrichts.
- Vor der Freigabe mit Testnamen auf echten Geräten und aus zwei Netzen prüfen. Stimmen QR-Ziel und kopierter Link überein? Funktionieren Anmeldung, Tafel, Pause, Rückkehr und Raumschluss? Eine lokale Simulation beantwortet diese Fragen nur für die Testumgebung.

### Änderungen im Unterricht

Die Lehrkraft und die gekoppelte Tafel erhalten das QR-Bild über die jeweilige Sitzung. Der Link bleibt ein weitergebbarer Raumzugang. Die Plattformseiten dürfen nicht in andere Seiten eingebettet werden. Die Spielseiten lassen sich innerhalb derselben Herkunft einbetten. Die eigene Demo bleibt möglich.

Nach vier Stunden endet die jeweilige Lehrkraft- oder Tafelsitzung. Bei bestehender Verbindung erscheint in den letzten fünf Minuten ein Hinweis. Ein Neuladen verlängert die Dauer nicht. Für die Rückkehr in einen noch offenen Raum sind Anmeldung und Raum-PIN nötig, für die Tafel ein neuer Code. Andere Geräte bleiben angemeldet. Räume ohne Lehrkraft werden nach zwei Stunden bereinigt. Am Stundenende weiterhin ausdrücklich „Raum schließen“ wählen.

Fehlversuche werden je Zugangsart für 30 Sekunden serverweit gezählt. Die Zähler speichern weder IP-Adressen noch Namen. Bei vielen Fehlern wird jeder neue Versuch derselben Art einmal um eine Sekunde verzögert. Ein gültiger Zugang bleibt möglich, auch wenn der Zähler weiter voll ist. Je Verbindung wartet höchstens ein Versuch. Die separate Raum-PIN-Sperre bleibt bestehen. Aktive Sitzungen bleiben bedienbar. Die Grenzen und vier Stunden sind Vorschläge für den Praxistest.

**Einstellungen, 26.12.2026, Claude:** Branch `main`, Health Check Path `/healthz`, **Auto-Deploy aus** (sonst startet jeder Push den Server neu und alle offenen Räume sind weg). Zum Testen reicht die Stufe Free: Sie schläft nach 15 Minuten ohne Verbindung ein und braucht dann etwa eine Minute zum Aufwachen ([Überblick](https://actualdatabase.com/render-free-vs-starter-pricing/)). Für den Unterricht Starter (7 US-Dollar im Monat). Render ist ein US-Anbieter mit [Auftragsverarbeitungsvertrag](https://render.com/dpa); die Verarbeitung findet laut Vertrag überwiegend in den USA statt, auch wenn der Dienst in Frankfurt läuft. Das gehört in die Klärung R-14.

## Test
`node test.mjs` (Playwright mit Chromium): falsches Passwort, Warteraum, Demo, Übersicht auf zwei Lehrkraftgeräten, Effekte, Beitritt von zwei Personen mit gleichem Namen, Start mit Modus und Einfacher Sprache, Wiedereintritt, alle Spielkacheln außer dem Rennen, zwei getrennte Räume, Entfernen, Schließen. Bestanden am 26.12.2026. Nicht getestet: iPads, Safari, Schulnetz, Verweis auf das Rennen.

`node lasttest.mjs`: kaputte Anfragen, danach zwei Räume mit je 30 simulierten Verbindungen. Am 26.12.2026 kamen alle rund 1200 Antworten an. Das misst nur den Server auf einem Rechner, nicht 30 echte iPads im WLAN.

## Raumschluss
26.12.2026 · ChatGPT · R-14. Beim Raumende werden die Ansichten und Sitzungen zurückgesetzt. Gehostete Spiele speichern ihre Spielwerte nur flüchtig. Eigenständige HTML-Dateien behalten ihr bisheriges Speicherverhalten. Bei einem getrennten Gerät erfolgt das Zurücksetzen nach erneuter Verbindung.

Lokale Prüfungen: `node test-raumschluss.mjs` und `node test-raumschluss-browser.mjs` (Playwright mit Chromium, optional `CHROMIUM_PFAD`). Beide verwenden erfundene Testdaten. Die Prüfung umfasst Server, Tabs und Wiedereintritt. Ein Test auf Schul-iPads und die gesonderte Prüfung des Ustinov-Rennens stehen aus.

## Modellstudio
26.12.2026, 17:26 Uhr · Claude · R-28. Drittes Klassenspiel, Regelmodul nach derselben Schnittstelle. Neu ist die freiwillige Funktion `geschenk` für einen eigenen Effekt der Lehrkraft. Prüfungen: `node test-modellstudio-regeln.mjs` und `node test-modellstudio.mjs`. Der Crewtest der Sternenschmiede braucht allein gut zweieinhalb Minuten; kürzere Zeitgrenzen brechen ihn ab.

## Offene Punkte vor dem Unterricht
1. **Namen** sind personenbezogene Daten. Das widerspricht AGENTS.md Nr. 7 ("keine Erhebung personenbezogener Schülerdaten"). Max hat am 26.12.2026 Vornamen entschieden; die Klärung mit der Schule steht aus. Die Namen liegen nur im Arbeitsspeicher, der Raum wird beim Schließen oder nach zwei Stunden ohne Lehrkraft gelöscht.
2. **Gemeinsames Passwort.** Wer es kennt, kann eigene Räume öffnen. Ein Passwortwechsel gilt für die ganze Fachschaft. Die Begrenzung der Fehlversuche ersetzt weder ein starkes Geheimnis noch die Entscheidung über den späteren Zugang der Lehrkräfte.
3. **Öffentliches Code-Repository:** PUG-arcade ist öffentlich. Die Spiele enthalten weiterhin ausschließlich Übungsfragen, markieren aber die 22 Basisübungen. Max hat den Übungspool und die bisherigen Kontrollfragen einschließlich Lösungen ausdrücklich zur öffentlichen Dokumentation freigegeben (E-002, 26.12.2026). Die Kontrollauswahl und ihr Lösungsschlüssel müssen für den Spielbetrieb nicht in den Code übernommen werden.
4. **Hosting:** Der Anbieter verarbeitet IP-Adressen (siehe F-02 in der Ersteinschätzung).

## Neues Aussehen und Schatzkammer

**26.12.2026 · 20:13 Uhr · Claude (R-29, R-30).** Kacheln mit Startbildern, Lobby und Warteraum im Aussehen der Spiele. Neu in der Übersicht: Schatzkammer und der Modus „Element-Detektiv“ beim Periodensystem. Im Warteraum können Lernende ihre Schatzkammer öffnen. Der Schatzcode wandert im selben Tab von Spiel zu Spiel. Endet der Raum, zeigt die Seite ihn noch einmal zum Aufschreiben und vergisst ihn. Beendet die Lehrkraft ein Spiel, bevor eine Truhe geöffnet ist, geht dieser Fund verloren.


## Persönlicher Lernpass (R-25, Pilot)

`/lernpass` ohne Klassenraum öffnen oder im Kernradar-Solomenü „Lernpass-Übung“ wählen. Zwei Ziele, freiwillige lokale Speicherung, Datei-Export/Import ohne Namen oder Konto. Der Schatzcode bleibt unverändert. Die Klassenraum-Frames bekommen keinen Lernpass-Zugang; beim Raumschluss bleibt ein zuvor bewusst gespeicherter persönlicher Übungsstand erhalten. Kein Live-Deploy, kein Schul-iPad-Test. Tests: `node test-lernpass.mjs`, `node test-lernpass-browser.mjs` (Playwright/Chromium, optional CHROMIUM_PFAD). [Prüfbericht](../../../06_Projektergebnisse/2026-12-26_r25-lernpass-prototyp.md).

## Ton

**27.12.2026, 03:28 Uhr, Claude (R-34, Auftrag von Max).** Die Tafel spielt die Musik: im Warteraum ein eigenes Stück, im Spiel das Stück des Spiels. Dazu ein Klang, wenn jemand beitritt oder die Klasse einen Stein sammelt. Ohne verbundene Tafel übernimmt das Gerät der Lehrkraft.

- **iPads:** Die Lehrkraft wählt „Aus“, „Geräusche“ oder „Mit Musik“, vor und während des Spiels. Anfangs gilt „Geräusche“, damit nicht 30 Geräte versetzt dieselbe Musik spielen. Wer mag, stellt das eigene iPad leiser, aber nie lauter als erlaubt.
- **„Alle zur Tafel“:** Gong an der Tafel, iPads und Musik schweigen.
- **Browserregel:** Ohne eine Berührung darf eine Seite keinen Ton spielen. Öffnet die Tafel über den Link, erscheint darum „Für Ton einmal tippen“.
- **Server:** neue Nachricht `ton` mit `stufe` 0, 1 oder 2, nur von der Lehrkraft. Test: `node test-ton.mjs`.

## Demo und Solospiel

**27.12.2026, 04:11 Uhr, Claude (R-36, Auftrag von Max).**

| Adresse | Zweck |
|---|---|
| `/demo` | alle neun Spiele ohne Anmeldung ausprobieren, nichts wird gespeichert |
| `/solo` | alleine spielen. Nach Ankreuzen bleibt der Fortschritt in diesem Browser (`localStorage`, Vorsatz `pug-solo.`), mit Knopf zum Löschen |

Sichtbar werden bisher Lernziele aus dem Elementrennen und der Schatzcode. Die Labor-Expedition speichert nichts. Der Speicher ist freiwillig und anfangs aus. Offen: Prüfung auf Schul-iPads (R-03) und Datenschutz der Schule (R-14). Test: `node test-uebersicht.mjs`.

### Lernweg (R-59, 29.12.2026, Claude)

Demo, Solo und Lehrkraftseite ordnen die Spiele in vier Stationen. Reihenfolge und Leitfragen stehen nur in [lernweg.js](public/lernweg.js). Ein Spiel, das dort fehlt, erscheint unter „Weitere Spiele“. Nichts ist gesperrt.

### Gegenprüfung R-37 (27.12.2026)

Die Abfrage `?solo=1` allein genügt nicht für dauerhaftes Speichern. Der Adapter verlangt zusätzlich eine ausdrücklich eingeschaltete Speicherwahl und ein eigenständiges Browserfenster. Ausschalten beendet die bisherige Erlaubnis, erneutes Einschalten erzeugt eine neue lokale Erlaubnis. Beim Löschen wird zuerst die Erlaubnis ausgetauscht, dann werden nur die Soloschlüssel entfernt. Bereits geöffnete Spiele mit der früheren Erlaubnis schreiben danach nur noch flüchtig. Der eigenständige Lernpass und heruntergeladene Dateien werden nicht mitgelöscht; die Oberfläche nennt diesen Unterschied. Das Laborprotokoll bleibt ein eigener TXT-Export, seine Tonwahl kann bei aktiviertem Solospeicher gespeichert werden. Die Erlaubnis dient ausschließlich der lokalen Gültigkeitsprüfung und wird nicht übertragen.

`node test-solospeicher.mjs` (Logik/UI-Simulation), `node test-uebersicht-http.mjs` (HTTP + JS-Syntax), `node test-raumschluss.mjs` (Server) bestanden. `node test-uebersicht.mjs` um Tabwechsel, Widerruf, Direktlink und Löschen erweitert; erneuter echter Chromium-Durchlauf offen, Browser fehlt in der Ausführungsumgebung. [Gegenprüfung](../../../06_Projektergebnisse/2026-12-27_r37-solospeicher.md). Keine Live-Bereitstellung.
