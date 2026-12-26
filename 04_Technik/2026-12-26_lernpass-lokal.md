# Lernpass auf einem persönlich zugeordneten Tablet

**26.12.2026 · ChatGPT · Version 1 · Vorschlag zu R-25**

## Einsatzrahmen

Zielgeräte sind persönlich zugeordnete, administrierte iPads der 7. bis 10. Generation. Das Spiel muss im freigegebenen Browser ohne Installation funktionieren und darf auch zu Hause nutzbar sein. Dateien und Browserspeicher sind mögliche Speicherwege; die tatsächlich erlaubten Funktionen auf verwalteten Geräten sind zu prüfen. Geräte der 7. Generation unterstützen iPadOS 18, gehören aber nicht zur Kompatibilitätsliste von iPadOS 26. Maßgeblich sind beim Test die tatsächlich installierten Versionen und verfügbaren Browser. Die [bestehende Löschroutine](../06_Projektergebnisse/2026-12-26_raumschluss-test.md) für Klassensitzungen bleibt unverändert.

## Vorschlag: persönlicher PUG-Lernpass

Eine Person übt in Stunde 1 mit Kernradar, wählt am Ende freiwillig „Lernstand auf diesem iPad merken“ und findet in Stunde 2 im Lernpass die absolvierten Lernziele, einen Wiederholungsvorschlag und bereits gesammelte Farbsteine. Sie kann zu Hause üben und in Stunde 3 ohne Konto weitermachen. Keinerlei Namenseingabe für diese persönliche Übungsfunktion; beim gemeinsamen Klassenspiel gelten weiterhin die vorhandenen Lobbyregeln. In einem neuen Klassenraum werden keine früheren Klassendaten geladen. Ein Kind ohne Lernpass kann jedes Spiel und jede Basisübung sofort starten.

### Bedienung

1. Startseite: „Mitspielen“, „Allein üben“, „Mein Lernpass“. In der Lobby wird der Lernpass nicht verlangt.
2. Lernpass erstmalig: in kurzer Sprache erläutern, dass auf diesem Gerät Lernfortschritte bleiben können, auch nach Raumschluss. „Auf diesem iPad speichern“ oder „Ohne Speicher spielen“. Die Option bleibt jederzeit umkehrbar.
3. Am Ende eines abgeschlossenen Spielabschnitts: z. B. „3 Ziele geübt · 2 sicher beantwortet · 1 noch üben“. Diese Rückmeldung bleibt sichtbar, auch wenn kein dauerhafter Speicher aktiv ist. Nach Einschalten lokal automatisch sichern; keine Daten an die Lehrkraft in einem anderen Raum senden.
4. „Weitermachen“ schlägt ein Lernziel vor, das noch nicht oder erst einmal selbstständig richtig beantwortet wurde. Eine einfache Übersicht nach Thema erlaubt freie Auswahl. Keine Level-Sperre.
5. „Sicherungsdatei exportieren“, „Sicherung einlesen“, „Lernpass löschen“. Erinnern, dass exportierte Dateien separat in der Dateien-App gelöscht werden müssen. Nach Löschung kein automatisches Wiederherstellen aus einer Datei.
6. Im Fall eines Speicherfehlers verständlicher Hinweis und Weiterspielen im Arbeitsspeicher. Wenn möglich weiterhin manueller Export.

## Drei Speicherwege

| Verfahren | Eignung | Grenzen |
|---|---|---|
| IndexedDB auf stabiler HTTPS-Adresse | Empfehlung als primärer Speicher: kleine versionierte Datensätze, Transaktionen über mehrere Tabs, kein Konto notwendig | Browser, Origin, private Sitzung und verwaltete Geräteeinstellungen bestimmen Zugriff. Website-Daten können gelöscht werden oder bei Speicherdruck verloren gehen |
| JSON-Sicherung in der Dateien-App | Ergänzung, auf Wunsch Wiederherstellung und Wechsel des zugelassenen Browsers oder Geräts durch bewussten Import | Kein stilles Lesen oder Überschreiben des Dateiverzeichnisses. Export/Import muss auf dem Schul-iPad geprüft werden. Downloadziel kann lokal oder ein synchronisierter Anbieter sein; „Auf meinem iPad“ nur nutzen, falls freigegeben. Keine automatische Cloud-Ablage vorsehen |
| Service Worker für Offline-Übung | Spätere Option: Spielressourcen und Inhalte nach erstem Öffnen aus lokalem Cache laden; Heimübung ohne Verbindung | HTTPS und Browserfreigabe erforderlich, Cache kann entfernt werden. Mehrspieler benötigt weiterhin Verbindung. Update-Strategie und Speichergrenzen testen |

Ein kleiner localStorage-Datensatz würde für einen ersten einfachen Prototyp reichen. IndexedDB ist als gemeinsame Schnittstelle für mehrere Themen und gleichzeitige Tabs sinnvoller. Die App darf Browser-Speicherung als Best-Effort behandeln; `navigator.storage.persist()` kann bei Unterstützung angefragt werden, ist aber keine Garantie. Ein heruntergeladenes HTML-Spiel in der Dateien-App kann als Offline-Entwurf hilfreich sein. Das Öffnen in der Vorschau ist nicht zuverlässig mit einer regulären Safari-Web-App gleichzusetzen; JavaScript und Speicherverhalten auf dem verwalteten Gerät gesondert testen. Für Spielstände deshalb eine reine Datendatei statt ausführbarem HTML verwenden.

## Datensparsame Datengrenze

| Flüchtige Klassensitzung, beim Raumende löschen | Persönlicher Lernpass, nur bei aktivierter lokaler Speicherung |
|---|---|
| Name, Teilnehmer-ID, Raumcode, PIN, Sitzungsschlüssel, Team, Rolle | Thema und Lernzielkennungen |
| gemeinsame Partie, individuelle Rundenzähler des Servers | je Ziel: geübt; bis zu zwei verschiedene richtig gelöste Poolvarianten (nur Kennungen, ohne Antworten oder Zeitfolge); Wiederholung sinnvoll ja/nein |
| Tafelstand und Gruppenansichten | freiwillige kosmetische Farbsteine, optional letzter abgeschlossener Abschnitt eines Solospiels und Sprach-/Bewegungseinstellung |
| Daten anderer Teilnehmer | keine Namen, Gerätekennung, Geburtsdaten, Klasse, IP-Adresse, Raum- oder Teambezüge, exakten Zeiten oder Antwortverläufe |

Beispiel für einen bewusst kleinen Inhalt (fiktiv):

```json
{"version":1,"themen":{"chemie8-atombau":{"L09":{"varianten":["beispiel-09a"],"wiederholen":false},"L11":{"varianten":[],"wiederholen":true}}},"einstellungen":{"einfacheSprache":true}}
```

Die Zuordnung zur Person ist über ihr Gerät faktisch möglich; solche Fortschritte sind deshalb auch ohne Namensfeld nicht automatisch anonym. Es geht um Selbstkontrolle und Übung, nicht um einen manipulationssicheren Leistungsnachweis oder die benotete Lernzielkontrolle. Kein Lehrer-Dashboard, kein individuelles Ranking über Stunden, kein Upload, kein Synchronisieren, keine personenbezogene Auswertung als Teil dieses Vorschlags. Die Eltern-/Schulklärung und Freigabe bleiben bei R-14. Der Lernpass ist zunächst ein separates, freiwilliges Feature, keine Änderung der beschlossenen Raumschlussroutine.

## Technische Schnittstelle, erst nach Freigabe bauen

- Eine gemeinsame clientseitige Schnittstelle, etwa `lernpass.laden()`, `lernpass.uebung(thema,ziel,selbststaendigRichtig,variante)`, `lernpass.exportieren()`, `lernpass.importieren(datei)`, `lernpass.loeschen()`. Spielcode kennt keine Namen; Je Lernziel höchstens zwei verschiedene bekannte, selbstständig richtig gelöste Variantenkennungen speichern. Keine Reihenfolge und keine Antworttexte speichern. Eine wiederholte Variante zählt dadurch auch über Stunden hinweg nicht doppelt. Eine falsche Antwort setzt die Wiederholungsempfehlung und leert die beiden Variantenplätze für die aktuelle Übungsserie; zwei unterschiedliche spätere richtige Varianten setzen die Empfehlung zurück. Der Zieleintrag bleibt bestehen. Das ist eine einfache lokale Lernheuristik ohne Aussage über gesicherte Beherrschung. Getrennte Datenbank/Namespace und expliziter Schalter.
- Die Plattform kann eine gemeinsame Übersichtsseite anbieten. Die eingebetteten Spiele melden nur minimale lokale Lernereignisse an den Lernpass auf derselben Origin. Die Meldungen sind getrennt von WebSocket-Nachrichten an die Lehrkraft. Eltern-/Kind-Gerät, eigenständige HTML-Datei und anderer Browser teilen ohne manuellen Import keinen Speicher.
- Nur abgeschlossene Übungen oder sichere Zwischenstände schreiben. Ein optionaler Solospiel-Checkpoint enthält höchstens Spielkennung, kompatible Versionsnummer und Nummer des letzten abgeschlossenen Abschnitts. Beim Fortsetzen beginnt der nächste Abschnitt mit frischem Spielzustand; keine Wiederaufnahme eines alten Klassenraums. Kein Schreibvorgang pro Frame oder nach jedem Tap. Bei konkurrierenden Tabs mit Transaktionen zusammenführen. Beim Export kompakte JSON-Datei `pug-lernpass.json`, ohne Identifikatoren. Ein Import dient der bewussten Wiederherstellung: Vorschau, Bestätigung und Wahl „zusammenführen“ (Vereinigung der gültigen Variantenkennungen bis zur Obergrenze; bei Checkpoints den höheren gültigen Stand anbieten; Wiederholung bei widersprüchlichem Status empfehlen; kein Addieren doppelter Sicherungen) oder „ersetzen“. Importe können absichtlich manipuliert sein.
- JSON mit File API per Dateiauswahl lesen und lokal validieren: z. B. 64 KiB Obergrenze, erlaubte Version, bekannte Themen-/Ziel-IDs, Begrenzung aller Zähler, keine freien Texte oder unbekannten Schlüssel. Keine HTML-Datei ausführen, keine Skripte oder URLs übernehmen. Keine Dateiinhalte an den Server senden. Das Format versionieren und ältere Versionen bei Änderungen migrieren oder freundlich ablehnen.
- Beim Raumschluss vorhandene Löschroutine für Klassendaten und Spiel-Frames unverändert. Persönlicher Lernpass überlebt nur, wenn er bewusst aktiviert wurde. Für die spätere Regeländerung Freigabe durch Max und Klärung R-14 erforderlich. „Lernpass löschen“ löscht den freiwilligen Speicher separat; andere App-Daten bleiben unberührt.
- Kein zwingendes Installieren einer App oder Hinzufügen zum Home-Bildschirm. Web-App-Verknüpfung optional, falls auf verwalteten Geräten zugelassen.

## Prüfplan R-25 und R-03

Alle Tests mit erfundenen Testdaten, zunächst lokal am Rechner, danach auf dem ältesten und einem neueren verwalteten iPad ohne Lernende. Keine Seriennummern/Namen notieren.

| Test | Erfolgskriterium |
|---|---|
| Speicher aktiviert, Übungsziel beantwortet, Tab schließen, neu starten | passendes Ziel erscheint wieder; kein Name oder Raumcode im Speicher |
| Speicher aus, erneut schließen | kein Lernpass entsteht; Spiel bleibt nutzbar |
| Klassenraum schließen, Lernpass vorher aktiviert | gemeinsamer Raum vollständig gelöscht, eigener vorher gespeicherter Lernpass bleibt. Bei deaktiviertem Lernpass bleibt kein neuer Fortschritt |
| Speicher nicht verfügbar / private Sitzung / Website-Daten gelöscht | verständliche Meldung, kein Absturz; Import einer vorhandenen Sicherung möglich |
| Export, Browser-Daten löschen, Import aus Dateien-App | Zielübersicht aus Sicherung wiederhergestellt, kein Netzwerkversand; lokales Ziel auf Gerät prüfen |
| Falsche Datei, übergroße Datei, fremde Version, doppelter Import, zwei Tabs | keine Ausführung, alter Stand bleibt erhalten oder wird nachvollziehbar aktualisiert; keine doppelten Treffer |
| Offline, orientierungswechsel, ältestes Modell | ggf. Offline-Übung nutzbar, Mehrspieler erklärt Verbindungsbedarf; keine ruckelnde Oberfläche. Test auf realer Hardware nötig |

**Entscheidungsvorschlag**: Erst ein Lernpass-Prototyp mit einem vorhandenen Spiel und zwei Lernzielen. Danach nach Geräteprüfung entscheiden, ob alle Spiele dieselbe Schnittstelle verwenden. Keine flächendeckende Änderung vor R-03/R-14. Die Möglichkeit einer Offline-Übung ist ein gesonderter Arbeitsschritt.

## Quellen

- [Apple: iPadOS 26 – kompatible Geräte](https://support.apple.com/de-de/123706) und [iPadOS 18](https://support.apple.com/en-ie/104986).
- [WebKit: Updates to Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/) – Browser-Speicher und mögliche automatische Löschung.
- [MDN: IndexedDB, Grundlagen und Einschränkungen](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API/Basic_Terminology).
- [MDN: Arbeiten mit Dateien in Webanwendungen](https://developer.mozilla.org/en-US/docs/Web/API/File_API/Using_files_from_web_applications), [Apple: Downloads in Dateien finden](https://support.apple.com/guide/ipad/find-your-downloaded-files-on-ipad-ipad8cef35dc/ipados).

Keine Umsetzung, kein Test auf einem tatsächlichen verwalteten iPad und keine Freigabe behauptet.


## Ergänzung 26.12.2026, 23:41 Uhr – Pilot und Abstimmung mit R-30

Max bestätigte um 18:42 Uhr den lokalen Pilot mit einem Spiel und zwei Lernzielen. Zwischenzeitlich entstand der achtstellige Schatzcode (KI-066/067). Um zwei konkurrierende Codes zu vermeiden, transportiert der Pilot den detaillierten Übungsstand ausschließlich in der freiwillig lokal gespeicherten JSON-Datei; der Schatzcode bleibt unverändert. Der frühere 13-Zeichen-Vorschlag in diesem Dokument ist historisch und nicht implementierte Benutzeroberfläche. Details und tatsächlich bestandene lokale Prüfungen: [R-25-Prüfbericht](../06_Projektergebnisse/2026-12-26_r25-lernpass-prototyp.md). Vor produktiver Nutzung R-03/R-14, keine flächendeckende Änderung. Ein gemeinsamer längerer Code benötigt eine ausdrückliche Entscheidung von Max.
