"""Generate the portable, self-contained offline HTML (Python 3, stdlib only)."""
import argparse
import base64
import re
from pathlib import Path
from mimetypes import guess_type

here = Path(__file__).resolve().parent
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('output', type=Path)
output = parser.parse_args().output
source = (here / 'labor.html').read_text(encoding='utf-8')
def encode(name):
    p = here / name
    return 'data:' + (guess_type(str(p))[0] or 'application/octet-stream') + ';base64,' + base64.b64encode(p.read_bytes()).decode('ascii')
def css(match):
    p = here / match.group(1)
    return '<style>\n' + p.read_text(encoding='utf-8') + '\n</style>'
def js(match):
    p = here / match.group(1)
    text = p.read_text(encoding='utf-8').replace('</script', '<\\/script')
    return '<script>\n' + text + '\n</script>'
# Schulschriften wie in den anderen Spielen einbetten
SCHRIFTEN = (('Bitter', '600 700', 'bitter-700'), ('Atkinson Hyperlegible', '400', 'atkinson-400'), ('Atkinson Hyperlegible', '700', 'atkinson-700'))
schrift = '/* Bitter und Atkinson Hyperlegible, SIL Open Font License 1.1, Text in gemeinsam/schriften */\n' + '\n'.join(
    '@font-face{font-family:"%s";font-weight:%s;font-display:swap;src:url(%s) format("woff2")}' % (f, g, 'data:font/woff2;base64,' + base64.b64encode((here.parent / 'gemeinsam/schriften' / (d + '.woff2')).read_bytes()).decode('ascii')) for f, g, d in SCHRIFTEN)
source = source.replace('</title>', '</title><style>' + schrift + '</style>', 1)
source = re.sub(r'<link rel="stylesheet" href="([^"]+)">', css, source)
source = re.sub(r'<script src="([^"]+)"></script>', js, source)
source = re.sub(r'((?:src|data-circle|href)=")([^"]+\.(?:webp|svg))(")', lambda m: m[1]+encode(m[2])+m[3], source)
output.parent.mkdir(parents=True, exist_ok=True)
output.write_text(source, encoding='utf-8')
print(f'{output}: {output.stat().st_size} bytes')
