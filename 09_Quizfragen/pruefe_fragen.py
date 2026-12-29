#!/usr/bin/env python3
"""Prüft eine Fragendatei und gibt auf Wunsch den Fragenpool als JSON für Spiele aus.

Aufruf:  python3 pruefe_fragen.py chemie-8_atombau-periodensystem.md [pool.json]
Die JSON-Datei enthält nur Poolfragen, nie die Fragen der Lernzielkontrolle.
Lernziele ohne Kontrollfrage gelten als Zusatz und kommen nicht in die JSON-Datei.
"""
import collections
import json
import re
import sys

pool, kontrolle, fehler = [], [], []
if len(sys.argv) < 2:
    sys.exit("Aufruf: python3 pruefe_fragen.py chemie-8_atombau-periodensystem.md [pool.json]")
for zeile in open(sys.argv[1], encoding="utf-8"):
    if not re.match(r"\| [PK]-\d\d", zeile):
        continue
    f = [x.strip() for x in zeile.strip().strip("|").split("|")]
    if len(f) != 9:
        fehler.append(f"{f[0]}: {len(f)} statt 9 Spalten")
        continue
    frage = dict(id=f[0], ziel=f[0][2:4], niveau=f[1], frage=f[2], antworten=f[3:7], richtig=f[7], text=f[8])
    (pool if f[0][0] == "P" else kontrolle).append(frage)
    if frage["richtig"] not in list("ABCD"):
        fehler.append(f"{f[0]}: Lösung muss A, B, C oder D sein")
    if len(set(frage["antworten"])) != 4 or "" in frage["antworten"]:
        fehler.append(f"{f[0]}: braucht vier verschiedene Antworten")
    if frage["niveau"] not in ("leicht", "mittel", "anspruchsvoll"):
        fehler.append(f"{f[0]}: unbekanntes Niveau")
    if not frage["text"]:
        fehler.append(f"{f[0]}: Erklärung oder Zwilling fehlt")

alle = pool + kontrolle
for feld in ("id", "frage"):
    for wert, n in collections.Counter(q[feld] for q in alle).items():
        if n > 1:
            fehler.append(f"doppelt: {wert}")
if len(kontrolle) != 22:
    fehler.append(f"Lernzielkontrolle hat {len(kontrolle)} statt 22 Fragen")
nach_id = {q["id"]: q for q in pool}
for k in kontrolle:
    z = nach_id.get(k["text"])
    if not z:
        fehler.append(f"{k['id']}: Zwilling {k['text']} fehlt im Pool")
    elif (z["ziel"], z["niveau"]) != (k["ziel"], k["niveau"]):
        fehler.append(f"{k['id']}: Zwilling hat anderes Lernziel oder Niveau")

kernziele = {k["ziel"] for k in kontrolle}
zusatz = [q for q in pool if q["ziel"] not in kernziele]
pool = [q for q in pool if q["ziel"] in kernziele]

print(f"{len(pool)} Poolfragen, {len(kontrolle)} Kontrollfragen, {len(zusatz)} Zusatzfragen")
for name, liste in (("Pool", pool), ("Kontrolle", kontrolle)):
    print(name, dict(collections.Counter(q["niveau"] for q in liste)), dict(sorted(collections.Counter(q["richtig"] for q in liste).items())))
print("\n".join(fehler) if fehler else "Keine Formfehler gefunden. Fachliche Richtigkeit prüft das Programm nicht.")
if len(sys.argv) > 2 and not fehler:
    json.dump(pool, open(sys.argv[2], "w", encoding="utf-8"), ensure_ascii=False, indent=0)
sys.exit(bool(fehler))
