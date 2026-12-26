# Plattform mit Lehrkraft-Anmeldung und Lobby

**26.12.2026 · 01:37 Uhr (Europe/Berlin) · Claude im Auftrag von Max · Status Entwurf, Version 0.1 · noch nicht online**

## Was Max möchte
Lehrkraft meldet sich mit Nachname und gemeinsamem Passwort an, wählt ein Spiel, zeigt auf der digitalen Tafel QR-Code und Link. Die Klasse tritt in einer Lobby mit Namen bei. Vor dem Start gibt es Modi und Einstellungen, je nach Spiel Farbe oder Skin. Ustinov-Rennen 3D kommt als fertiges Spiel ohne Lerninhalte dazu.

## Stand

| Wunsch | Version 0.1 |
|---|---|
| Anmeldung mit Nachname und Passwort | ja, Passwort nur als Umgebungsvariable |
| Spielübersicht | fünf Lernspiele und Verweis auf das Rennen |
| QR-Code, Link, Lobby | ja, je Lehrkraft ein eigener Raum |
| Modi und Einstellungen | Modi bei Atomwerft, Schalendreher, Kernradar; Einfache Sprache als Voreinstellung |
| Farbe, Skin | Farbe nur in der Lobby; in den Lernspielen noch ohne Wirkung |
| Fortschritt oder Rangliste an der Tafel | fehlt |
| Ustinov-Rennen | leitet auf [PUG-race](https://github.com/MaxUhink/PUG-race) weiter, mit eigener Lobby, Anmeldung und eigenem QR-Code |

"Hosten" heißt hier: Die Lehrkraft startet, jedes Gerät spielt das Spiel für sich. Die Lernspiele haben noch keinen gemeinsamen Spielstand.

## Starten
```
npm install
LEHRKRAFT_PASSWORT=... npm start     # http://localhost:8090/lehrkraft
```
Für einen Dienst bei Render aus diesem (privaten) Repository, ohne Root Directory: Build `npm install --prefix 07_Design/Mockups/plattform`, Start `node 07_Design/Mockups/plattform/server.mjs`, Region Frankfurt, Variable `LEHRKRAFT_PASSWORT`.

## Test
`node test.mjs` (Playwright mit Chromium): falsches Passwort, Beitritt von zwei Personen mit gleichem Namen, Start mit Modus und Einfacher Sprache, Wiedereintritt, alle Spielkacheln außer dem Rennen, zwei getrennte Räume, Entfernen, Schließen. Bestanden am 26.12.2026. Nicht getestet: iPads, Safari, Schulnetz, 30 gleichzeitige Geräte, Verweis auf das Rennen.

## Offene Punkte vor dem Unterricht
1. **Namen** sind personenbezogene Daten. Das widerspricht AGENTS.md Nr. 7 ("keine Erhebung personenbezogener Schülerdaten"). Entscheidung von Max und Klärung mit der Schule nötig. Die Namen liegen nur im Arbeitsspeicher, der Raum wird beim Schließen oder nach zwei Stunden ohne Lehrkraft gelöscht.
2. **Gemeinsames Passwort:** Wer es kennt, kann sich mit jedem Nachnamen anmelden und so den Raum einer Kollegin oder eines Kollegen übernehmen. Der Nachname schützt nichts. Ein kurzes Passwort ist außerdem erratbar.
3. **Öffentliche Repositorys:** PUG-arcade ist öffentlich. Die Spiele mit Fragenpool gehören erst dorthin, wenn es privat ist.
4. **Hosting:** Der Anbieter verarbeitet IP-Adressen (siehe F-02 in der Ersteinschätzung).
