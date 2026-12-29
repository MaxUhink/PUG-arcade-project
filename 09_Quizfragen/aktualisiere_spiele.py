"""Atomwerft, Elementrennen, Kernradar, Modellstudio, Schalendreher und Sternenschmiede mit dem Übungsteil synchronisieren. ChatGPT, 25.12.2026.
Gemeinsame Bausteine (Stil, Hilfen, Einfache Sprache) ergänzt von Claude, 26.12.2026."""
from pathlib import Path
import base64
import json
import re
import sys
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent
MD = ROOT / 'chemie-8_atombau-periodensystem.md'
APPS = ROOT.parent / '07_Design' / 'Mockups'
BEGIN, END = '// POOL-ANFANG', '// POOL-ENDE'
SPIELE = ('Atomwerft.html','Elementrennen.html','Kernradar.html','Modellstudio.html','Periodensystem.html','Schalendreher.html','Schatzkammer.html','Sternenschmiede.html')
# Schulschriften aus gemeinsam/schriften, eingebettet, damit keine Netzanfrage nötig ist
SCHRIFTEN = (('Bitter','600 700','bitter-700.woff2'), ('Atkinson Hyperlegible','400','atkinson-400.woff2'), ('Atkinson Hyperlegible','700','atkinson-700.woff2'))
# Gerenderte Bilder aus 07_Design/Assets/kunst. Jedes Spiel bettet nur ein, was es zeigt.
FIGUR = ('atomi-froh','atomi-denk','atomi-jubel','atomi-oh','truhe-zu','truhe-auf','stein-beere','stein-petrol','stein-gruen','stein-rot','stein-gelb','stein-sky')
TEILCHEN = ('proton','neutron','elektron')
BILDER = {'Atomwerft':TEILCHEN+('rakete','weltraum'), 'Elementrennen':TEILCHEN+('auto','kolben'), 'Kernradar':TEILCHEN+('kern','weltraum'), 'Modellstudio':TEILCHEN+('kern','museum'),
          'Schalendreher':TEILCHEN+('kern','weltraum'), 'Sternenschmiede':TEILCHEN+('rakete',), 'Periodensystem':(), 'Schatzkammer':()}
SCHRIFT_AUF, SCHRIFT_ZU = '/* SCHRIFT-ANFANG */', '/* SCHRIFT-ENDE */'
# 18 (Isotope) und 24 (Mol) sind Zusatz und kommen nicht in die Spiele
ZIELE = {f'{i:02}' for i in range(1, 24)} - {'18'}

def require(ok, msg):
    if not ok:
        raise SystemExit(msg)

def js(obj):
    return json.dumps(obj, ensure_ascii=False).replace('<', r'\u003c')

def schriftblock():
    zeilen = [SCHRIFT_AUF, '/* Bitter, Copyright 2011 The Bitter Project Authors. Atkinson Hyperlegible, Copyright 2020 Braille Institute of America, Inc. Beide SIL Open Font License 1.1, Text in gemeinsam/schriften und unter https://openfontlicense.org */']
    for familie, gewicht, datei in SCHRIFTEN:
        daten = base64.b64encode((APPS / 'gemeinsam' / 'schriften' / datei).read_bytes()).decode('ascii')
        zeilen.append(f'@font-face{{font-family:"{familie}";font-weight:{gewicht};font-display:swap;src:url(data:font/woff2;base64,{daten}) format("woff2")}}')
    return '\n'.join([*zeilen, SCHRIFT_ZU])

def bildblock(spiel):
    def daten(name):
        return 'data:image/webp;base64,'+base64.b64encode((APPS / 'gemeinsam' / 'bilder' / f'{name}.webp').read_bytes()).decode('ascii')
    eintraege = [('held', daten('held-'+spiel.lower()))]+[(n, daten(n)) for n in FIGUR+BILDER[spiel]]
    return '// BILDER-ANFANG\nconst BILD='+json.dumps(dict(eintraege), separators=(',',':'))+';\n// BILDER-ENDE'

def build():
    source = MD.read_text(encoding='utf-8')
    require(not re.search(r'^(?:<<<<<<<|=======|>>>>>>>)',source,re.M), 'Unaufgelöster Versionskonflikt')
    require(source.count('## Teil 2: Lernzielkontrolle') == 1, 'Kontrollteil nicht eindeutig')
    training, exam = source.split('## Teil 2: Lernzielkontrolle')
    require(not re.search(r'^\s*\|\s*K-', training, re.M) and not re.search(r'^\s*\|\s*P-', exam, re.M), 'Falscher Abschnitt')
    with tempfile.TemporaryDirectory() as d:
        path = Path(d) / 'pool.json'
        subprocess.run([sys.executable, str(ROOT / 'pruefe_fragen.py'), str(MD), str(path)], check=True)
        pool = json.loads(path.read_text(encoding='utf-8'))
    refs = {}
    stems = []
    for line in exam.splitlines():
        if not re.match(r'^\s*\|\s*K-',line):
            continue
        row = [v.strip() for v in line.strip().strip('|').split('|')]
        require(len(row)==9 and re.fullmatch(r'K-\d{2}',row[0]), 'Kontrollzeile prüfen')
        key = row[0][2:]
        require(key not in refs and row[2], 'Doppeltes Ziel oder leere Aufgabe')
        refs[key] = row[-1]
        stems.append(row[2])
    require(set(refs)==ZIELE, 'Kontrolle muss die Ziele 01–17 und 19–23 genau einmal abdecken')
    require(len(pool)==sum(z in ZIELE for z in re.findall(r'^\s*\|\s*P-(\d{2})',training,re.M)), 'Nicht alle Poolzeilen erkannt')
    questions = []
    for q in pool:
        require(re.fullmatch(r'P-\d{2}[a-z]+',q['id']) and q['ziel'] in ZIELE, 'Pool-ID prüfen')
        require(q['frage'] and not any('<' in v or re.search(r'K-[0-9][0-9]',v) for v in [q['frage'], *q['antworten'], q['text']]), 'Unzulässiger Spieltext')
        questions.append([q['id'],q['frage'],q['antworten'],'ABCD'.index(q['richtig']),q['text']])
    for key in ZIELE:
        require(sum(q['ziel']==key for q in pool)>=3, f'Zu wenige Varianten für {key}')
    require(set(refs.values()).issubset({q[0] for q in questions}), 'Übungsbezug fehlt')
    # Nur die IDs der verfügbaren Basisübungen, keine Aufgaben, Reihenfolge oder Lösungen der Kontrolle.
    block = BEGIN+'\nconst POOL=[\n'+',\n'.join(map(js,questions))+'];\nconst BASIS='+js(sorted(refs.values()))+';\n'+END
    updates = {}
    schrift = schriftblock()
    # Gemeinsame Bausteine werden nur in Spiele übernommen, die die Markierungen schon enthalten
    teile = [(SCHRIFT_AUF, SCHRIFT_ZU, schrift)]
    for datei, a, b in (('stil.css','/* STIL-ANFANG */','/* STIL-ENDE */'), ('glanz.css','/* GLANZ-ANFANG */','/* GLANZ-ENDE */'), ('ton.js','// TON-ANFANG','// TON-ENDE'), ('bausteine.js','// GEMEINSAM-ANFANG','// GEMEINSAM-ENDE'), ('nachweis.js','// NACHWEIS-ANFANG','// NACHWEIS-ENDE'), ('geraet.js','/* GERAET-ANFANG */','/* GERAET-ENDE */')):
        text = (APPS / 'gemeinsam' / datei).read_text(encoding='utf-8').strip()
        require(text.startswith(a) and text.endswith(b), f'{datei} Markierungen prüfen')
        teile.append((a, b, text))
    # Diese Regeln laufen auf dem Server und im Browser; hier ohne die Exportzeile
    for datei, a, b in (('sternenschmiede-regeln.mjs','// REGELN-ANFANG','// REGELN-ENDE'), ('modellstudio-regeln.mjs','// STUDIO-ANFANG','// STUDIO-ENDE')):
        regeln = (APPS / 'gemeinsam' / datei).read_text(encoding='utf-8')
        require(regeln.count(a)==regeln.count(b)==1, f'{datei} Markierungen prüfen')
        teile.append((a, b, regeln[regeln.index(a):regeln.index(b)+len(b)]))
    for datei, a, b in (('schmiede-3d.js','// SZENE-ANFANG','// SZENE-ENDE'), ('drei/drei.min.js','/* DREI-ANFANG */','/* DREI-ENDE */')):
        text = (APPS / 'gemeinsam' / datei).read_text(encoding='utf-8').strip()
        if datei.startswith('drei'):
            text = f'{a}\n{text}\n{b}'
        require(text.startswith(a) and text.endswith(b) and text.count(a)==text.count(b)==1 and '</script' not in text, f'{datei} prüfen')
        teile.append((a, b, text))
    for name in (*SPIELE, 'Klangprobe.html'):  # die Klangprobe hat keine Quizfragen
        dest = APPS / name
        old = dest.read_text(encoding='utf-8')
        new = old
        if name in SPIELE:
            require(old.count(BEGIN)==old.count(END)==1 and old.index(BEGIN)<old.index(END), f'{name} Markierungen prüfen')
            new = old.split(BEGIN)[0]+block+old.split(END)[1]
        bilder = ('// BILDER-ANFANG', '// BILDER-ENDE', bildblock(name[:-5]) if name in SPIELE else '')
        for a, b, text in [*teile, bilder]:
            require(new.count(a)==new.count(b)<=1, f'{name} Baustein-Markierungen prüfen')
            if a in new:
                new = new.split(a)[0]+text+new.split(b)[1]
        require(not re.search(r'K-\d{2}\b',new) and not any(stem in new for stem in stems), f'{name} enthält Kontrolltext')
        if new!=old:
            updates[dest]=new
    # Auch das Labor nutzt ton.js. --check darf keine Projektdaten überschreiben.
    labor = APPS / 'Labor-Expedition.html'
    with tempfile.TemporaryDirectory() as temp:
        output = Path(temp) / labor.name
        subprocess.run([sys.executable, str(APPS / 'LaborExpedition/build-labor.py'), str(output)], check=True, stdout=subprocess.PIPE)
        seite = output.read_text(encoding='utf-8')
    require(not any(stem in seite for stem in stems), 'Kontrolltext im Labor')
    for key in ('P-04a', 'P-22e'):
        frage = next(q for q in questions if q[0] == key)
        # Wortlaut, Reihenfolge und Lösungsindex gemeinsam prüfen.
        zeile = ('{id:' + repr(key) + ',q:' + repr(frage[1]) + ',a:[' +
                 ','.join(map(repr, frage[2])) + '],correct:' + str(frage[3]) +
                 ',feedback:' + repr(frage[4]) + '}')
        require(zeile in seite, f'Laborfrage {key} in labor-regeln.js abgleichen')
    if not labor.exists() or labor.read_text(encoding='utf-8') != seite:
        updates[labor] = seite
    return updates

if __name__ == '__main__':
    require(sys.argv[1:] in ([],['--check']), 'Aufruf ohne Argumente oder mit --check')
    pending = build()
    if '--check' in sys.argv:
        require(not pending, 'Veraltet: '+', '.join(p.name for p in pending))
    else:
        for path, content in pending.items():
            path.write_text(content, encoding='utf-8')
    print(f'{len(SPIELE)} Seiten mit Übungspool, Labor-Build mit zwei Fragen und Klangprobe abgeglichen.')
