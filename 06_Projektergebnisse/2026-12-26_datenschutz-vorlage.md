# Datenschutz der Plattform, Vorlage für die Schule

26.12.2026 · 13:40 Uhr (Europe/Berlin) · Claude im Auftrag von Max · Version 1 · **Entwurf, rechtlich nicht geprüft** · R-14

Diese Vorlage beschreibt, was die Plattform technisch tut. Sie ist keine Rechtsberatung. Ob der Einsatz zulässig ist, entscheiden die Schulleitung und die oder der Datenschutzbeauftragte. Grundlage ist der [Servercode](../07_Design/Mockups/plattform/server.mjs) vom 26.12.2026.

## Zweck
Lernspiele im Chemieunterricht. Die Lehrkraft öffnet einen Raum, die Lernenden treten auf dem Schul-iPad mit ihrem Vornamen bei. Zurzeit findet kein Einsatz mit Lernenden statt.

## Welche Daten entstehen

| Daten | Wo | Wie lange | Wer sieht sie |
|---|---|---|---|
| Vorname (höchstens 20 Zeichen), Farbe | Arbeitsspeicher des Servers | bis der Raum geschlossen oder die Person entfernt wird | Lehrkraft, digitale Tafel, in Gruppenspielen die Mitspielenden |
| Fortschritt im Spiel | wie oben | wie oben, beim Start eines Spiels zurückgesetzt | Lehrkraft, Tafel |
| Zahl der Quizantworten und der richtigen Antworten | wie oben | wie oben | angezeigt nur als Summe der Klasse. Das Lehrkraftgerät erhält die Werte technisch auch je Person |
| Nachname der Lehrkraft | wie oben | bis zum Schließen des Raums | Lehrkraft, Tafel |
| Zufällige Gerätekennung für den Wiedereintritt | Sitzungsspeicher des Browsers und Server | bis der Tab geschlossen bzw. der Raum gelöscht wird | niemand |
| Rekorde, geübte Lernziele, „Einfache Sprache“ | lokaler Speicher des iPads | bis zum Löschen im Spiel oder im Browser | wer das iPad nutzt |
| IP-Adresse und technische Anfragedaten | beim Hosting-Anbieter | nicht geprüft | Anbieter |

Ein Raum ohne verbundenes Lehrkraftgerät wird nach zwei Stunden gelöscht. Ein Neustart des Servers löscht alles. Die Plattform hat keine Datenbank und schreibt keine Namen in Protokolle.

## Schutzmaßnahmen
- Verschlüsselte Verbindung (HTTPS), Schriften und Spiele vom eigenen Server.
- Keine Cookies, keine Werbung, keine Analysewerkzeuge.
- Lehrkraft-Anmeldung mit gemeinsamem Passwort, das nur beim Anbieter hinterlegt ist. Rückkehr in einen Raum nur mit Raum-PIN.
- Die Tafel meldet sich mit einem Einmalcode an und sieht keine Antworten einzelner Personen.

Grenzen: Das Passwort teilen sich alle Lehrkräfte. Wer den Raumcode kennt, kann mit beliebigem Namen beitreten; die Lehrkraft kann Personen entfernen.

## Hosting-Anbieter
Render Services, Inc. (USA), Dienst in der Region Frankfurt. Der [Auftragsverarbeitungsvertrag](https://render.com/dpa) gilt laut Text mit den Nutzungsbedingungen. Er nennt die USA als Ort der hauptsächlichen Verarbeitung und stützt die Übermittlung auf das EU-US Data Privacy Framework, ersatzweise auf Standardvertragsklauseln. Ob Render aktuell zertifiziert ist, habe ich nicht geprüft. Derzeit ist es ein kostenloses Privatkonto von Max.

## Zu klären, bevor Lernende mitspielen
1. Darf die Schule einen US-Anbieter nutzen, oder muss die Plattform auf einen Server der Schule oder der Stadt?
2. Wer ist verantwortlich, und wer schließt den Vertrag mit dem Anbieter? Ein privates Konto passt dafür vermutlich nicht.
3. Welche Rechtsgrundlage gilt für Vornamen, Spielstand und IP-Adresse, und müssen Eltern informiert werden oder einwilligen?
4. Muss das Verfahren ins Verzeichnis der Verarbeitungstätigkeiten?
5. Das Ustinov-Rennen ist ein eigener Dienst mit eigener Lobby ([PUG-race](https://github.com/MaxUhink/PUG-race)). Es ist hier nicht beschrieben und muss gesondert geprüft werden.

Der kurze Hinweis für Lernende steht auf der Beitrittsseite unter „Was passiert mit meinem Namen?“.
