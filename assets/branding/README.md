# PUG-Branding

- Stand: 25.12.2026 · Urheber der Dokumentation: ChatGPT · Vorgabe/Dateien: Max
- Status: Originaldateien und XML-Farbwerte verifiziert; Designregeln beschlossen mit [AGENTS.md](../../AGENTS.md).
- Herkunft: beide SVGs von Max im Projekt bereitgestellt; keine Aussage über eine allgemeine externe Lizenz. Freigabe für eine Veröffentlichung außerhalb der Projektablage gesondert klären.

| Original | Einsatz | XML-Befund |
|---|---|---|
| [PUG_Logo.svg](PUG_Logo.svg) | Start/Übersicht, Auswertung, Urkunden, Footer | 12 Pfade, 0 Textelemente; acht Farbsteine und vier beschriftete Pfade: `pug`, `peter-ustinov`, `gesamtschule`, `monheim-am-rhein`. Schriftblau direkt bzw. vom Gruppenelement geerbt. |
| [PUG_Farbkreis.svg](PUG_Farbkreis.svg) | Header, App-Icon/Favicon, Loader, Badges | 8 Pfade, 0 Textelemente; Strichfarben entsprechen den Füllfarben. |

Dateien unverändert übernommen (identische Git-Blob-SHA zur jeweiligen hochgeladenen Datei). Beide XML-Dateien sind parsebar, ohne externe href-Referenzen. Schrift ist als Pfad gespeichert; Schriftdateien sind für das Logo nicht erforderlich. Dies ist eine strukturelle Prüfung, kein visueller Safari-/iPad-Gerätetest.

## Farbwerte / Single Source of Truth

Die folgenden Werte stammen aus den `fill`-Attributen der Originaldateien (Großschreibung dient nur der einheitlichen Notation). Beide Farbkreise enthalten dieselben acht Füllfarben. Das zusätzliche Blau gehört zum Schriftzug des Voll-Logos. Die SVGs sind maßgeblich; die [CSS-Designreferenz](tokens.css) und AGENTS.md wurden darauf abgeglichen.

| CSS-Variable | SVG-Wert | Vorgeschlagener Startwert (ersetzt) |
|---|---|---|
| `--pug-blue` | `#2D6F9D` | `#256692` |
| `--pug-petrol` | `#00809A` | `#007C95` |
| `--pug-sky` | `#4F90B0` | `#4E8FB1` |
| `--pug-green` | `#84A717` | `#7DA113` |
| `--pug-orange-red` | `#D64317` | `#D94414` |
| `--pug-rust` | `#AD3818` | `#A83412` |
| `--pug-amber` | `#EA9300` | `#E58E00` |
| `--pug-yellow` | `#F2B409` | `#EDB600` |
| `--pug-berry` | `#AA2A8A` | `#A52282` |

Die ruhigen Grundflächen, Tints, Hover- und kontrastgesicherten Textfarben stammen aus Max' Designvorgaben, nicht aus den SVGs. Beispielhafte rechnerische Kontrastprüfung: Weiß auf Petrol 4,61:1, Weiß auf Schriftblau 5,42:1, Erfolgstext auf Erfolgstint 6,15:1, Hilfetext auf Hilfetint 5,93:1, Beere auf Beerentint 5,38:1. Die tatsächlichen UI-Paarungen separat prüfen.

## Verwendung

Die SVG-Dateien, die Designreferenz und die Vorgaben in [AGENTS.md](../../AGENTS.md) sind die Grundlage für künftige Mockups und die spätere produktive Übernahme. Schriftdateien Bitter/Atkinson Hyperlegible inklusive Lizenz werden erst bei der technischen Umsetzung lokal eingerichtet; sie wurden hier nicht hinzugefügt. Bestehende Mockups bleiben unverändert.

**Nachtrag, 26.12.2026, Claude:** Die Schriften liegen jetzt samt Lizenzen in [gemeinsam/schriften](../../07_Design/Mockups/gemeinsam/schriften) und sind in allen Spielentwürfen und der Plattform eingebaut (R-09).
