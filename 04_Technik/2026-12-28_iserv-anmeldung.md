# Anmeldung über IServ und gespeicherter Lernstand

**28.12.2026, 00:24 Uhr · Claude · Version 1 · Status: Prüfung, nichts umgesetzt** · Auftrag von Max · R-49

## Ergebnis

Technisch machbar. Der Programmieraufwand ist überschaubar, die Zustimmung der Schule ist der größere Teil.

## Was IServ anbietet (laut Dokumentation)

- [Single-Sign-On](https://doku.iserv.de/manage/system/sso/): Administratoren legen unter Verwaltung → System → Single-Sign-On eine eigene Anwendung an (OAuth2 und OpenID Connect). IServ erzeugt Client-ID und Geheimnis. Zugriff lässt sich auf Gruppen oder Rollen begrenzen. Nutzende brauchen das Recht „OAuth verwenden“.
- Abrufbare Angaben je nach Freigabe: `openid` (pseudonyme Kennung `sub`), `profile` (Name), `email`, `iserv:groups`, `iserv:roles`, `iserv:uuid`.
- [Navigation](https://doku.iserv.eu/manage/system/menuitems/): eigener Menüeintrag mit Adresse, Symbol und Gruppen, als neues Fenster oder eingebettet (nur HTTPS und wenn die Seite das Einbetten erlaubt).
- Der zentrale Dienst „Login mit IServ“ wurde laut derselben Dokumentation im Juli 2024 eingestellt, Nachfolger ist Eduplaces. Gemeint ist hier die Anmeldung am IServ der eigenen Schule.

**Nicht geprüft:** ob die Funktion am IServ der Schule freigeschaltet ist, und ob ein eigenes Modul wie Scobees für uns möglich ist. Ich nehme an, dass echte Module eine Zusammenarbeit mit IServ voraussetzen.

## Was wir dafür bauen müssten

1. Feste HTTPS-Adresse mit eigener Domain (die Rücksprungadresse wird bei IServ eingetragen).
2. Anmeldung mit Authorization Code, serverseitige Sitzung.
3. Datenbank. Heute hält der Server alles nur im Arbeitsspeicher.
4. Lernstand ansehen, exportieren, löschen; Löschfrist.
5. Lehrkraftzugang über die IServ-Rolle statt des gemeinsamen Passworts.

**Empfehlung zur Datensparsamkeit:** Lernende nur mit `openid` und `iserv:roles` anmelden, also ohne Namen. Gespeichert werden Kennung und erreichte Lernziele, keine Antwortverläufe. Namen in einer Lehrkraftansicht wären eine eigene Entscheidung.

## Schule und Recht (NRW)

- Laut [Kommentar zum 16. Schulrechtsänderungsgesetz](https://datenschutz-schule.info/2022/03/26/16-schulrechtsaenderungsgesetz-und-datenschutz/) dürfen Schulen nach §§ 8, 120, 121 SchulG NRW digitale Lernsysteme ohne Einwilligung nutzen, soweit erforderlich. Informationspflichten bleiben, die Schulkonferenz ist bei der Einführung zu beteiligen.
- Laut [Schulministerium](https://www.schulministerium.nrw/fragen-und-antworten-zum-datenschutz) entscheidet die Schulleitung; Cloud-Dienste brauchen einen Vertrag zur Auftragsverarbeitung.
- Einschätzung: Ein privater Raspberry Pi zu Hause eignet sich nicht für gespeicherte Schülerergebnisse. Nötig ist ein Server der Schule oder des Schulträgers oder ein Anbieter mit Auftragsverarbeitungsvertrag.
- Das ist keine Rechtsberatung. Verbindlich sind Schulleitung und Datenschutzbeauftragte.

## Widerspruch zu bestehenden Regeln

AGENTS.md Nr. 16 und die Entscheidung vom 26.12.2026 halten Vornamen nur im Arbeitsspeicher. Gespeicherte, personenbezogene Lernstände brauchen eine neue Entscheidung von Max und eine Änderung der Regel. Bis dahin bleibt der freiwillige [lokale Lernpass](2026-12-26_lernpass-lokal.md) der datensparsame Weg.

## Fragen an die IServ-Administration

1. Dürfen wir eine Anwendung unter Single-Sign-On anlegen?
2. Haben Lernende das Recht „OAuth verwenden“?
3. Ist ein Menüeintrag für die betreffenden Gruppen möglich?
4. Gibt es einen Server der Schule oder des Schulträgers für die Anwendung?

## Empfohlene Reihenfolge

1. Jetzt: Anmeldung und Speicher als abschaltbaren Baustein vorbereiten und gegen einen nachgebauten Anmeldedienst mit erfundenen Konten testen. Standardmäßig aus.
2. Parallel: Gespräch mit Schulleitung, Datenschutzbeauftragten und Administration (R-14).
3. Erst nach Zustimmung: echter Anschluss und echte Daten.
