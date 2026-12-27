# Sechs iPad-Spiele zum Atombau, Ende Klasse 8

- Datum: 25.12.2026, 15:54 Uhr (Europe/Berlin)
- Urheber: Claude, im Auftrag von Max. Die Grundidee des Autorennens stammt von Max.
- Bearbeitungsstand: Version 3, 17:19 Uhr (Kritik aus KI-012 eingearbeitet); Version 2, 17:16 Uhr (Quizfragen ergänzt)
- Status: Idee. Elementrennen, Schalendreher und Kernradar liegen als spielbare Entwürfe vor (Stand 26.12.2026).
- Zielgruppe/Fach: Chemie, Ende Klasse 8 ([E-003](../08_Entscheidungen/E-003-themenfolge-und-ipad-rahmen.md))

**Kurzfassung.** Sechs sehr verschiedene Spiele: Rennen, Geschicklichkeit, Physik-Rätsel, Sammelalbum, Zeitmanagement und Partyspiel. Jedes soll zuerst als Spiel funktionieren. Der Atombau steckt in der Spielregel, nicht in Fragen, die das Spiel unterbrechen. Ich empfehle als Nächstes **Elementrennen** und **Schalendreher**.

| ID | Spiel | Art | Was man über Atome braucht, um besser zu spielen | Personen | Aufwand |
|---|---|---|---|---|---|
| I1-06 | [Elementrennen](#i1-06-elementrennen) | Rennen | Protonen, Neutronen, Elektronen, Ladungsausgleich, Platz im Periodensystem | 1 | spielbar |
| I1-07 | [Schalendreher](#i1-07-schalendreher) | Geschick und Timing | Schalen füllen sich von innen. Volle Schale heißt neue Zeile. | 1 | spielbar |
| I1-08 | [Kernradar](#i1-08-kernradar) | Zielen und Schließen | Ablenkung verrät den Kern | 1–2 | spielbar |
| I1-09 | [Elementlinge](#i1-09-elementlinge) | Sammeln und Vorhersagen | Gleiche Gruppe, ähnlicher Bau, ähnliches Verhalten | 1 | mittel |
| I1-10 | [Elementhotel](#i1-10-elementhotel) | Zeitmanagement | Schalenzahl gibt die Zeile, Außenelektronen die Spalte | 1–2 | gering bis mittel |
| I1-11 | [Das falsche Atom](#i1-11-das-falsche-atom) | Partyspiel | Gemeinsamkeiten und Unterschiede zweier Atome | 4–6 an einem iPad | gering |

Nutzen, Spielspaß und Aufwand sind Einschätzungen. Nichts wurde mit Lernenden erprobt.

## Der rote Faden

Alle Spiele führen auf dieselbe Frage: **Warum sieht das Periodensystem so aus?**

1. Atome haben einen winzigen Kern und eine fast leere Hülle (Kernradar).
2. Die Protonenzahl legt das Element fest (Elementrennen).
3. Elektronen füllen Schalen von innen nach außen. Ist eine voll, beginnt eine neue Zeile (Schalendreher).
4. Gleich viele Außenelektronen stehen untereinander und verhalten sich ähnlich (Elementhotel, Elementlinge).
5. Atome vergleichen und begründen (Das falsche Atom).

Ionen kommen erst zu Beginn der Klasse 9. Im Elementrennen ist schon zu sehen, dass ungleiche Zahlen eine Ladung ergeben. Das Wort „Ion“ fällt nicht.

---

## I1-06 Elementrennen

**In einem Satz:** Dein Auto ist ein Atom. Was du einsammelst, macht dich zu einem anderen Element, schneller oder langsamer.

![Spielbild Elementrennen: gelbes Auto mit Atom in der Glaskuppel auf einer Straße mit Teilchen](../07_Design/Mockups/2026-12-25_elementrennen-v01.png)

**Spielbarer Entwurf:** [aktuelle HTML-Datei mit Boxenstopps](../07_Design/Mockups/Elementrennen.html). Herunterladen und im Browser öffnen, GitHub selbst zeigt nur den Quelltext.

**Ablauf.** Drei Spuren, Lenken durch Tippen, Wischen oder Pfeiltasten. Neun Aufträge von Helium bis Argon. Über dem Auto schwebt das eigene Atom im Schalenmodell, auf dem Nummernschild steht das Element.

| Eingesammelt | Folge |
|---|---|
| Proton | Das Auto wird zum nächsten Element. |
| Elektron | Gleicht die Ladung aus. |
| Neutron | Hält den Kern zusammen. Passt die Neutronenzahl nicht zu einem stabilen Kern, wackelt das Auto. |
| Durchgestrichenes Teilchen | Nimmt eins weg, falls man zu viel hat. |

**Eine Änderung an Max' Idee:** Nicht „drei Protonen“ bremsen, sondern **ungleich viele Protonen und Elektronen**. Drei Protonen mit drei Elektronen sind ein ganz normales Lithium-Atom. Sonst würde das Spiel lernen lassen, dass viele Protonen etwas Schlechtes sind.

**Die Aufträge werden schwerer zu lesen:**

| Atome | Auftrag zeigt | Man muss können |
|---|---|---|
| He, Li, C | drei Zahlen | Teilchen unterscheiden |
| O, Ne, Na | Symbol mit Massenzahl und Ordnungszahl | Neutronen = Massenzahl − Ordnungszahl |
| Al, S, Ar | Periode, Hauptgruppe, Massenzahl | vom Platz auf den Atombau schließen |

**Boxenstopp:** Nach jedem zweiten Atom hält das Auto für eine Frage mit vier Antworten. Die Uhr steht. Richtig bringt fünf Sekunden Turbo, falsch eine Erklärung und später eine ähnliche Frage.

**Geht es ohne Verstehen?** In den ersten drei Aufträgen reicht Zahlenvergleich. Danach nicht mehr. „Tipp“ hält die Uhr an und zeigt zuerst nur den Rechenweg. Die fertigen Zahlen gibt es erst auf einen zweiten Knopfdruck. Zufälliges Fahren reicht nicht: In sechs simulierten Fahrten von je vier Minuten wurden höchstens drei der neun Atome fertig. Ein simulierter fehlerfreier Fahrer braucht etwa 40 bis 65 Sekunden. Menschen werden länger brauchen.

**Ausbau:** gegen die eigene Geisterfahrt antreten; Fähigkeiten nach Elementfamilie, zum Beispiel ein Schutzschild bei Edelgasen, weil sie kaum reagieren.

---

## I1-07 Schalendreher

**In einem Satz:** Schieße Elektronen im richtigen Moment in die Lücken kreisender Schalen.

![Skizze Schalendreher](../07_Design/Mockups/2026-12-25_schalendreher-v01.svg)

**Spielbar seit 25.12.2026, 17:56 Uhr:** [Entwurf, Version 1](../07_Design/Mockups/Schalendreher.html) · [Umsetzung und Abweichungen](../07_Design/Mockups/README.md#schalendreher)

**Ablauf.** Die Schalen drehen sich, freie Plätze ziehen vorbei. Man wählt eine Schale und tippt, wenn eine Lücke unten ist. Trifft man ein Elektron, prallt der Schuss ab. Zielt man außen, obwohl innen Platz ist, fällt das Elektron nach innen und die Serie endet.

**Der Kern des Spiels:** Das Spiel sagt nie, wann eine Schale voll ist. Man muss selbst „Neue Schale öffnen“ oder „Atom ist fertig“ drücken. Danach tippt man selbst auf den Platz des fertigen Atoms im Periodensystem: rechts daneben oder am Anfang der nächsten Zeile? (Vorschlag von ChatGPT, vorher flog das Atom von allein dorthin.) So bauen die Kinder das Periodensystem selbst und sehen, warum es umbricht.

**Reiz:** Tempo und Serien, die Schalen drehen gegenläufig. **Endlosmodus:** Welches Element kommt als Nächstes, und in welche Spalte fliegt es?

**Geht es ohne Verstehen?** Das Treffen ja, der richtige Zeitpunkt für die neue Schale nein. 2 und 8 lassen sich auswendig lernen, das ist hier aber Lernziel.

**Grenze:** Feste Plätze auf den Ringen sind eine Spielhilfe. Elektronen haben keine Sitzplätze.

---

## I1-08 Kernradar

**In einem Satz:** Schieße Teilchen durch ein dunkles Feld und finde den unsichtbaren Kern an den gekrümmten Bahnen.

![Skizze Kernradar](../07_Design/Mockups/2026-12-25_kernradar-v01.svg)

**Spielbarer Entwurf (26.12.2026, Claude):** [HTML-Datei, Version 1](../07_Design/Mockups/Kernradar.html). Herunterladen und im Browser öffnen.

**Ablauf.** Ziehen, zielen, loslassen. Fast alle Teilchen fliegen nahezu gerade durch. Einzelne biegen ab oder kommen zurück. Man markiert den Kern mit möglichst wenigen Schüssen und streicht Modelle, die nicht mehr passen.

**Level:** 1 ein Kern, 2 Rosinenkuchen oder Kern, 3 zwei Kerne, 4 „Gold oder Aluminium?“: Mehr Protonen lenken stärker ab.

**Unterschied zur [Goldfolie](../03_Spielkonzepte/Goldfolie.md):** Dort ist das Feld ein Raster mit festen Regeln und auf Papier spielbar. Hier berechnet der Browser die Abstoßung laufend. Auswendig gelernte Schussfolgen helfen nicht, weil der Kern überall liegen kann. Digital halte ich Kernradar für die bessere Fassung.

**Geht es ohne Verstehen?** Mit vielen Schüssen ja. Mit Schussgrenze muss man wissen, dass gleiche Ladungen sich abstoßen und die Bahn vom Kern weg biegt.

**Grenze:** Der Kern wirkt im Spiel viel zu groß. In echt gehen etwa 99 von 100 Teilchen ungehindert durch. Das zeigt ein Abschlussbild mit 1000 Schüssen auf einmal.

---

## I1-09 Elementlinge

**In einem Satz:** Sammle 18 Wesen, deren Körper ihren Atombau verrät, und erfinde die fehlenden, bevor du sie siehst.

![Skizze Elementlinge](../07_Design/Mockups/2026-12-25_elementlinge-v01.svg)

**Ablauf.** Bauchringe zeigen die Schalen, Fühler die Außenelektronen. Das Verhalten passt zur Familie: Alkalimetalle zappeln und wollen ihren Fühler loswerden, Halogene greifen nach Elektronen, Edelgase schlafen. Im Album bleiben Lücken. Man sieht die Nachbarn und baut den fehlenden Elementling selbst. Je genauer die Vorhersage, desto seltener die Farbvariante, die schlüpft.

**Warum das gut passt:** Genau so ließ Mendelejew Plätze für unbekannte Elemente frei. Das Album ist nichts anderes als das Periodensystem.

**Geht es ohne Verstehen?** Die ersten Lücken gelingen durch Abschauen beim Nachbarn. Dafür muss man aber merken, dass Zeile und Spalte etwas Verschiedenes bedeuten.

**Grenzen:** Atome haben keinen Willen und keinen Charakter. Kein Kaufanreiz, keine Zufallskisten, kein tägliches Pflichtspiel. Namen und Figuren müssen eigenständig bleiben.

---

## I1-10 Elementhotel

**In einem Satz:** Gäste kommen mit ihrem Schalenbild an der Rezeption an, und du musst schnell das richtige Zimmer finden.

![Skizze Elementhotel](../07_Design/Mockups/2026-12-25_elementhotel-v01.svg)

**Ablauf.** Stockwerke sind Perioden, Flure sind Hauptgruppen. An den Türen steht nichts. Die Schlange wird länger, falsch einquartierte Gäste kommen zurück. Zwischendurch gibt es Ereignisse: „Familientreffen: alle mit 1 Außenelektron in die Lobby“ oder „Zimmer leer: Wer wohnte hier?“

**Der Aha-Moment:** Ganz oben gibt es nur zwei Zimmer, weil in die erste Schale nur zwei Elektronen passen. Helium will zu Beryllium, denn beide haben 2 Außenelektronen. Es gehört aber zu den Edelgasen, weil seine Schale voll ist.

**Geht es ohne Verstehen?** Wer „Ringe zählen, außen zählen“ kann, spielt gut. Das ist Lernziel. Die Begründung fordern erst die Ereignisse.

**Grenze:** Ich halte es für das zuverlässigste, aber am wenigsten überraschende Spiel der Sammlung.

---

## I1-11 Das falsche Atom

**In einem Satz:** Alle haben dasselbe Atom, nur eine Person nicht, und die weiß es selbst nicht sicher.

![Skizze Das falsche Atom](../07_Design/Mockups/2026-12-25_falsches-atom-v01.svg)

**Ablauf.** Ein iPad wandert herum. Jede Person sieht geheim ein Atom. Eine sieht ein ähnliches, zum Beispiel Sauerstoff statt Schwefel. Alle wählen reihum eine von drei wahren Aussagen über ihr Atom. Dann wird diskutiert und abgestimmt. Wird die Person enttarnt, kann sie noch gewinnen, indem sie das Atom der anderen nennt.

**Die Entscheidung:** „6 Außenelektronen“ stimmt für beide Atome und verrät nichts. „3 Schalen“ entlarvt das falsche, hilft ihm aber auch beim Raten.

**Schutz:** Farben statt Namen. Das Spiel gibt nur wahre Aussagen vor, niemand muss vor der Gruppe etwas ausrechnen. Es wird nichts gespeichert.

**Geht es ohne Verstehen?** In der ersten Fassung ja: Sagen vier „3 Schalen“ und eine Person „2 Schalen“, genügt Stimmenzählen (Hinweis von ChatGPT). **Deshalb gilt neu:** Jede Art von Aussage kommt pro Runde nur einmal vor. Hat jemand die Schalen genannt, bleiben den anderen Protonenzahl, Außenelektronen oder Familie. Man muss dann verknüpfen: Passt „weniger als 10 Protonen“ zu „3 Schalen“?

**Offen:** Sechs Leute an einem iPad brauchen klare Übergaben („Jetzt Blau, alle anderen wegschauen“).

---

## Technik und Datenschutz

**Aufbau.** Jedes Spiel ist eine einzelne Webseite ohne Installation, Konto, Namen, Werbung, Analyse und ohne Dateien von fremden Servern. Auch Schriften werden nicht nachgeladen. Der Entwurf zum Elementrennen hält das ein. Im Test ging keine einzige Netzanfrage nach außen.

| Thema | Was gilt |
|---|---|
| Safari, Firefox, Chrome | Auf dem iPad nutzen bisher alle drei Apples Browsertechnik ([Mozilla, November 2026](https://blog.mozilla.org/en/mozilla/internet-policy/apple-ios-browser-engine-rules/)). Ein Test in Safari deckt deshalb das Wichtigste ab. Spielstände gelten trotzdem je Browser getrennt. |
| Speichern | Nur im Browser des iPads, beim Elementrennen nur die Bestzeit und die Nummern geschaffter Lernziele. Löschbar im Spiel. |
| **Wichtige Einschränkung** | Safari löscht solche Daten, wenn man es sieben Tage nutzt, ohne die Seite zu besuchen ([WebKit](https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/)). Seiten auf dem Home-Bildschirm sind davon praktisch ausgenommen. Für das Album der Elementlinge braucht es deshalb einen kurzen Code zum Aufschreiben. |
| Webserver | Auch eine Seite ohne Speicherung überträgt beim Aufruf die IP-Adresse an den Anbieter. „Datenschutzkonform“ hängt also auch vom Hosting ab. Das muss die Schule mit ihrer Datenschutzbeauftragung klären. |

## Vorbereitung auf die Lernzielkontrolle

Vier Antworten, eine richtig, freiwillig und wiederholbar im Menü ([E-002](../08_Entscheidungen/E-002-lernzielkontrolle.md)). Im Elementrennen ist der ganze [Fragenpool](../09_Quizfragen/README.md) mit 135 Fragen eingebaut. Wo Fragen in den anderen Spielen vorkommen, steht ebenfalls dort.

| Lernziel | Rennen | Schalen | Radar | Linge | Hotel | Falsches |
|---|---|---|---|---|---|---|
| Teilchen und Ladung | ja | – | teils | – | – | – |
| Protonenzahl legt das Element fest | ja | – | – | teils | – | – |
| Massenzahl, Neutronen berechnen | ja | – | – | – | – | – |
| Streuversuch, Kern-Hülle-Modell | – | – | ja | – | – | – |
| Schalen besetzen | teils | ja | – | teils | – | – |
| Platz im Periodensystem | ja | ja | – | ja | ja | ja |
| Elementfamilien | – | – | – | ja | ja | teils |
| Atommodelle im Vergleich | – | – | teils | – | – | – |

**Lücken:** In der Spielhandlung selbst fehlt die Geschichte der Atommodelle. Isotope sind nach Vorgabe von Max nur Zusatz, dafür passt [Kernarchiv](../03_Spielkonzepte/Kernarchiv.md). Im Übungsmenü des Rennens sind alle 22 Lernziele vorhanden.

## Empfehlung

1. **Elementrennen** weiterentwickeln: Der Entwurf läuft, und Max kann ihn sofort beurteilen.
2. **Schalendreher** als zweites bauen: kleiner Aufwand, und es beantwortet die Kernfrage nach dem Aufbau des Periodensystems am direktesten.
3. **Das falsche Atom** danach, als Abwechslung für die ganze Klasse.

**Geprüft und zurückgestellt:** ein Verschmelzungs-Puzzle, bei dem Kacheln wie Lithium und Lithium zu Kohlenstoff werden. Es macht vermutlich Spaß, ist aber nur Addition.

## Grundlagen und Grenzen

- Themen und Begriffe sind mit dem Kapitel „Atombau und Periodensystem“ in Blickpunkt Chemie (Westermann) abgeglichen. Texte und Bilder daraus sind nicht übernommen.
- Das Elementrennen wurde in Chromium in drei Bildschirmgrößen getestet, **nicht** auf einem echten iPad und nicht in Safari.
- Die Neutronenbereiche im Rennen folgen den stabilen Isotopen und sind aus Fachwissen eingetragen. Vor dem Einsatz bitte gegen eine Nuklidkarte prüfen.

> **Nachtrag Claude, 27.12.2026, 03:28 Uhr:** Musik und Geräusche zu diesen Ideen stehen im [Klangkonzept](2026-12-27_klangkonzept.md) (Auftrag von Max, R-34).
