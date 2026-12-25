"""Privater Abgleich der Spiele und Importdateien. ChatGPT · 25.12.2026 · Entwurf."""
import csv
from pathlib import Path
import subprocess
import sys
import tempfile
from openpyxl import load_workbook

ROOT = Path(__file__).resolve().parent
MD = ROOT / 'chemie-8_atombau-periodensystem.md'
OUT = ROOT / 'quizacademy_chemie-8_atombau'


def read_csv(path):
    with path.open(encoding='utf-8', newline='') as f:
        return list(csv.reader(f))


def check():
    subprocess.run([sys.executable, str(ROOT/'aktualisiere_spiele.py'), '--check'], check=True)
    with tempfile.TemporaryDirectory() as d:
        subprocess.run([sys.executable, str(ROOT/'quizacademy_export.py'), str(MD), d], check=True)
        for name, prefix in [('kontrolle', 'K-'), ('uebung', 'P-')]:
            expected = read_csv(Path(d)/(name+'.csv'))
            if read_csv(OUT/(name+'.csv')) != expected:
                raise SystemExit(f'{name}.csv weicht vom aktuellen Export ab')
            book = load_workbook(OUT/(name+'.xlsx'), read_only=True)
            try:
                rows = [['' if c is None else c for c in r] for r in book.active.values]
                if len(book.sheetnames) != 1 or rows != expected:
                    raise SystemExit(f'{name}.xlsx weicht vom aktuellen Export ab')
            finally:
                book.close()
            for row in expected[1:]:
                flags = row[3:10:2]
                if (len(row) != 18 or not row[16].startswith(prefix)
                        or row[1] != 'Single Choice' or not all(row[2:10:2])
                        or any(row[10:14]) or flags.count('correct') != 1
                        or flags.count('incorrect') != 3):
                    raise SystemExit(f'Fehlerhafte Quizzeile in {name}')
    print('Beide CSV- und XLSX-Paare stimmen mit der Quelle überein.')


if __name__ == '__main__':
    check()
