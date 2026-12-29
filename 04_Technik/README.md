# Technik

**Status:** Entwurf · ergänzt am 26.12.2026 (Claude, ChatGPT)

## Anforderungen
- Browserbasierter Zugang; iPad Safari und Touch als wichtige Zielumgebung.
- Mehrspielerfähigkeit für mindestens 30 Personen als Zielgröße pro Lerngruppe.
- Möglichst geringer Einrichtungsaufwand und datensparsame Sitzungen.
- Mobile Eingabe, Latenz und Stabilität unter realistischer Last prüfen.
- Technische Dokumentation und Code sauber trennen.

## Architekturfragen
Plattformnavigation, Spielmodule, gemeinsame Lobby-/Raumlogik, Sitzungsverwaltung, Hosting und Deployment sollen zunächst konzeptionell bewertet werden. Hostingoptionen (z. B. Render, VPS oder schulnahe Infrastruktur) werden anhand Kosten, Betrieb, Performance und Datenschutz verglichen; keine endgültige Auswahl ist hier festgelegt.

Code: [PUG-arcade](https://github.com/MaxUhink/PUG-arcade), öffentlich. Bis zum 26.12.2026 ohne Plattformcode.

## Stand der Prototypen

- **Lernspiele:** je eine HTML-Datei ohne Netzanfragen und Bibliotheken. Gemeinsame Teile liegen in [gemeinsam](../07_Design/Mockups/gemeinsam/README.md) und werden per Skript hineinkopiert.
- **Plattform:** ein Node-Server mit WebSocket, ohne Datenbank ([Beschreibung, Start und Tests](../07_Design/Mockups/plattform/README.md)). Die Spiele laufen im iframe und melden nur Fortschritt und „richtig oder falsch“.

| Daten | Wo | Wie lange |
|---|---|---|
| Name in der Lobby, Farbe, Fortschritt, Zahl der Antworten | Arbeitsspeicher des Servers | bis die Lehrkraft schließt, spätestens zwei Stunden ohne Lehrkraft |
| Rekorde, zuletzt geübte Lernziele, „Einfache Sprache“ | je Spiel | in gehosteten Partien flüchtig, eigenständige HTML-Spielentwürfe können lokal speichern |
| IP-Adresse | beim Hostinganbieter | legt der Anbieter fest, noch zu klären |

## Offene Technikfragen

1. Sternenschmiede und Klassenlabor teilen bereits Spielzustand über den Server; weitere Teamspiele benötigen eigene Regeln.
2. Zielgeräte sind iPads der 7.–10. Generation. Tatsächliche iPadOS-Version und Browserfreigaben prüfen (R-03). Davon hängt ab, wie viel 3D möglich ist.
3. Hosting und Datenschutz sind nicht entschieden.
4. Ein Neustart des Servers beendet alle Räume. Während des Unterrichts keine neue Fassung einspielen.

## Werkzeuge

- [Werkzeuge und Konnektoren](2026-12-28_konnektoren.md) · Claude · 28.12.2026 · Empfehlung
- [Acht Design-Werkzeuge aus einem Video](2026-12-29_design-werkzeuge.md) · Claude · 29.12.2026 · Empfehlung, nichts installiert
- [Test von drei dieser Werkzeuge am Kernradar](../06_Projektergebnisse/2026-12-29_design-werkzeuge-test.md) · Claude · 29.12.2026 · Vorschläge in [PR #42](https://github.com/MaxUhink/PUG-arcade-project/pull/42)

## Lokale Fortsetzung ohne Konto

[Konzept für einen optionalen Lernpass mit JSON-Sicherung](2026-12-26_lernpass-lokal.md) (ChatGPT, R-25, Vorschlag). Der persönliche Übungsspeicher wird bei einer späteren Umsetzung von der flüchtigen Klassensitzung getrennt. Keine Änderung des bestehenden Plattformverhaltens.

Reihenfolge und Zuständigkeit: [Roadmap](../05_Projektplanung/ROADMAP.md).

[Anmeldung über IServ](2026-12-28_iserv-anmeldung.md) · R-49 · Claude · 28.12.2026 · Prüfung, nichts umgesetzt

[Einbindung in Scobees](2026-12-28_scobees-einbindung.md) · R-50 · Claude · 28.12.2026 · Prüfung, nichts umgesetzt

[Werkzeuge und Konnektoren](2026-12-28_konnektoren.md) · Claude · 28.12.2026 · Empfehlung

[Gegenprüfung zu IServ und Scobees mit Primärquellen](../06_Projektergebnisse/2026-12-28_r52-nachweise.md) · R-52 · ChatGPT · 28.12.2026 · keine Anbindung umgesetzt
