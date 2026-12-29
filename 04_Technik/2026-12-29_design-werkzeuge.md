# Acht Design-Werkzeuge aus einem Video

**29.12.2026, 07:34 Uhr · Claude · Version 1 · Status: Empfehlung, nichts installiert** · auf Frage von Max

Grundlage sind nur die Projektbeschreibungen. Ausprobiert wurde nichts. Für diese Ablage habe ich Impeccable und die Skills von Emil Kowalski noch einmal nachgelesen, die übrigen Einordnungen stammen aus der Antwort im Projektchat.

| Einordnung | Werkzeug | Begründung |
|---|---|---|
| Testen | [Impeccable](https://github.com/pbakaus/impeccable), Apache 2.0 | Prüfregeln und ein Detektor für typische Schwächen in HTML-Oberflächen. Der Detektor braucht keinen API-Schlüssel |
| Testen | [Skills von Emil Kowalski](https://github.com/emilkowalski/skills), MIT | Brauchbar sind vor allem `review-animations`, `mobile-native` (Bedienung per Finger) und `break-ui` (lange Namen, leere Listen) |
| Höchstens später | Oil UI, MIT, Pro-Fassung kostenpflichtig | Vergleicht Layoutvarianten. Der Update-Check ruft das Netz auf |
| Nicht nötig | Taste Skill | für Websites und Dashboards |
| Nicht nötig | Stageshow | nachgestellte Produktdemos |
| Nicht nötig | Awwwards MCP | inoffiziell, durchsucht die Seite automatisch, Vorbilder passen nicht zu Lernspielen |
| Nicht nötig | design.how | Designsysteme, wir haben ein eigenes |
| Nicht nötig | Dimensional Drawing | Maßzeichnungen von Bedienelementen |

## Vor einem Test
- **Impeccable ist nicht netzfrei:** Es prüft täglich auf Updates, lädt Gestaltungsvorschläge und einmalig ein Programm nach. `IMPECCABLE_OFFLINE=1` schaltet die Abrufe ab. Nutzungsdaten sendet es laut Beschreibung nur nach Zustimmung.
- **Skills erst lesen, dann installieren.** Sie geben dem Agenten Anweisungen und dürfen [AGENTS.md](../AGENTS.md) nicht überstimmen.
- **In einem eigenen Zweig testen,** an einem einzigen Spiel, und die Funde einzeln bewerten.

## Grenze
Keines der Werkzeuge löst das Hauptproblem aus dem [Gutachten](../06_Projektergebnisse/2026-12-29_opus-gesamtpruefung.md), das Durchraten. Sie ersetzen auch den [iPad-Kurztest](../05_Projektplanung/iPad-Kurztest.md) nicht. Der bleibt wichtiger.
