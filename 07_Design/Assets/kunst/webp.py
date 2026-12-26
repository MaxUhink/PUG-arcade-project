"""Gerenderte PNG in kleine WebP für die Spiele umwandeln. Claude, 26.12.2026. Aufruf: python webp.py <PNG-Ordner>"""
import sys
from pathlib import Path
from PIL import Image
ZIEL = Path(__file__).resolve().parents[2] / 'Mockups' / 'gemeinsam' / 'bilder'
ZIEL.mkdir(exist_ok=True)
HELD = 'elementrennen schalendreher kernradar modellstudio atomwerft periodensystem schatzkammer sternenschmiede'.split()
for p in sorted(Path(sys.argv[1]).glob('*.png')):
    im = Image.open(p)
    if im.mode == 'RGBA' and im.getextrema()[3][0] < 255:
        im = im.crop(im.getchannel('A').point(lambda a: 255 if a > 12 else 0).getbbox())
        if p.stem.startswith('atomi'):
            im = im.resize((im.width*9//10, im.height*9//10), Image.LANCZOS)
        im.save(ZIEL / f'{p.stem}.webp', quality=82, method=6)
    else:
        name = f'held-{p.stem}' if p.stem in HELD else p.stem
        im.convert('RGB').save(ZIEL / f'{name}.webp', quality=80, method=6)
