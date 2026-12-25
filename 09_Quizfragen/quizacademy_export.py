#!/usr/bin/env python3
"""Erstellt Importdateien für Quiz Academy aus einer Fragendatei.

Aufruf:  python3 quizacademy_export.py chemie-8_atombau-periodensystem.md Zielordner
Ergebnis: kontrolle und uebung, jeweils als .csv und (mit installiertem openpyxl) als .xlsx.
Spalten nach der Vorlage von quizacademy.de/akademie/inhalte-importieren, abgerufen am 25.12.2026.
"""
import csv
import pathlib
import re
import sys

KOPF = ["Text", "Type"]
for n in range(1, 7):
    KOPF += [f"Answer{n}", f"answerResult{n}"]
KOPF += ["Explanation", "Weblink", "Source", "Tags"]

quelle, ziel = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
fragen = []
for zeile in quelle.read_text(encoding="utf-8").splitlines():
    if re.match(r"\| [PK]-\d\d", zeile):
        fragen.append([x.strip() for x in zeile.strip().strip("|").split("|")])
kernziele = {f[0][2:4] for f in fragen if f[0][0] == "K"}


def tabelle(art):
    zeilen = [KOPF]
    for kennung, niveau, text, *antworten, richtig, letzte in fragen:
        if kennung[0] != art or kennung[2:4] not in kernziele:
            continue
        zeile = [text, "Single Choice"]
        for buchstabe, antwort in zip("ABCD", antworten):
            zeile += [antwort, "correct" if buchstabe == richtig else "incorrect"]
        # Quelle sehen Lernende laut Quiz Academy nicht, dort steht die Kennung.
        zeile += ["", "", "", "", letzte if art == "P" else "", "", kennung, f"{niveau}:Lernziel {kennung[2:4]}"]
        zeilen.append(zeile)
    return zeilen


ziel.mkdir(parents=True, exist_ok=True)
for art, name in (("K", "kontrolle"), ("P", "uebung")):
    zeilen = tabelle(art)
    with open(ziel / f"{name}.csv", "w", encoding="utf-8", newline="") as f:
        csv.writer(f, lineterminator="\n").writerows(zeilen)
    try:
        import openpyxl
    except ImportError:
        print("openpyxl fehlt, nur CSV erstellt")
    else:
        mappe = openpyxl.Workbook()
        blatt = mappe.active
        blatt.title = name
        for zeile in zeilen:
            blatt.append(zeile)
        for reihe in blatt.iter_rows():
            for zelle in reihe:
                zelle.number_format = "@"  # Text, damit Excel „2, 10“ nicht umdeutet
        blatt.column_dimensions["A"].width = 70
        blatt.freeze_panes = "A2"
        mappe.save(ziel / f"{name}.xlsx")
    print(f"{name}: {len(zeilen) - 1} Fragen")
