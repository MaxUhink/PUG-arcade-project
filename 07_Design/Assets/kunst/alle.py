"""Alle Bilder erzeugen: python alle.py <Ausgabeordner> [Name ...]. Braucht bpy, Pillow und die Schulschrift als /tmp/atkinson.ttf."""
import sys, random
from werkstatt import *
AUS = sys.argv[1]; NUR = sys.argv[2:]; R = random.Random(7)
def nachthimmel(n=130, y=14):
    m = stoff('#FFFFFF', leucht=5)
    for _ in range(n): kugel((R.uniform(-17, 17), y+R.uniform(0, 3), R.uniform(-7, 13)), R.choice([.02, .03, .05]), m)
def kolben(x, s, farbe, stand=.55):
    v = namen(); g = stoff('#EAF7FF', .03, glas=.92); f = stoff(farbe, .15, leucht=.25)
    walze((0, 0, .75), 1, 1.5, g, r2=.28, rund=.12); walze((0, 0, 1.85), .28, .8, g); ring((0, 0, 2.25), .3, .06, g)
    walze((0, 0, .1+.7*stand), .93, 1.3*stand, f, r2=.93-.68*stand, rund=.08)
    for i in range(4): kugel((R.uniform(-.4, .4), -.5, .3+i*.2), .06, stoff('#FFFFFF', leucht=.4))
    gruppe(v, x, s)
def kiste(x, s, farbe, zeichen, dreh=0):
    v = namen(); quader((0, 0, .5), (1, 1, 1), stoff(farbe, .4), .1); quader((0, -.5, .5), (.72, .06, .72), stoff('#FFFFFF', .4), .05); schrift(zeichen, (0, -.55, .5), .62, stoff(farbe, .4)); gruppe(v, x, s, (0, 0, dreh))
def auto(offen=True):
    g, d, sw, w = stoff('#FFC21A', .2, glanz=1), stoff('#E08600', .25, glanz=1), stoff('#20263A', .5), stoff('#FFFFFF', .25)
    quader((0, 0, .62), (2.0, 3.4, .55), g, .24); quader((0, .1, .95), (1.7, 2.2, .3), g, .14); quader((0, -1.68, .5), (2.05, .3, .3), d, .1); quader((0, 1.68, .5), (2.05, .3, .3), d, .1)
    for x in (-1, 1):
        for y in (-1.05, 1.05): walze((x*1.02, y, .48), .48, .42, sw, (0, math.pi/2, 0), .1); walze((x*1.24, y, .48), .24, .06, w, (0, math.pi/2, 0), .02)
        kugel((x*.68, -1.78, .72), .17, stoff('#FFFFFF', .1, leucht=1.2), (1, .5, 1)); quader((x*.7, 1.8, .74), (.42, .1, .16), stoff('#FF3322', .2, leucht=1.4), .04)
    ring((0, .1, 1.12), .92, .09, w); quader((0, 1.86, .98), (1.9, .34, .08), d, .03)
    for x in (-.7, .7): quader((x, 1.7, .85), (.1, .1, .3), sw, .02)

def elementrennen():
    neu(1280, 800, 32, oben='#8AD4F2'); boden(stoff('#F2B45C', .9)); licht(1.5)
    bpy.ops.mesh.primitive_plane_add(size=1); bpy.context.object.scale = (7.2, 80, 1); bpy.context.object.location = (1.6, 20, .02); bpy.context.object.data.materials.append(stoff('#4A5268', .7))
    for i in range(24):
        for x in (-2.1, 5.3): quader((x, -5+i*1.5, .06), (.42, 1.46, .12), stoff('#FFFFFF' if i % 2 else 'rot', .4), .04)
        if i % 2: quader((1.6, -5+i*1.5, .04), (.16, 1.2, .03), stoff('#FFFFFF'), .01)
    v = namen(); auto(); atom((0, .1, 1.95), [2, 4], .42, .24, 6, 6, .24, (1.2, .2, 0), eg=.075); kugel((0, .1, 1.92), .93, stoff('#E9F8FF', .02, glas=1)); gruppe(v, (1.5, .2, .05), 1.12, (0, 0, -.42))
    for x, y, s, c, st in ((-8, 13, 2.2, 'rot', .5), (-3.6, 17, 2.8, 'blau', .7), (7.6, 14, 2.6, 'gruen', .6), (11.5, 11, 1.9, 'beere', .5), (3, 24, 3.2, 'amber', .6), (-13, 19, 3, 'petrol', .65)): kolben((x, y, 0), s, c, st)
    for x, y, z, k in ((-1, 5, .75, 'rot'), (3.6, 4.5, .75, '#2D8FD0'), (1.4, 8, .75, '#9AA6B8'), (4, 10, .75, 'rot'), (-1, 11, .75, '#2D8FD0')): kugel((x, y, z), .55, stoff(k, .15, leucht=.15))
    for x, y, z in ((-7, 28, 11), (6, 30, 13), (15, 27, 10)):
        for i in range(5): kugel((x+i*1.3-2.6, y, z+(.5 if i % 2 else 0)), 1.3-abs(i-2)*.25, stoff('#FFFFFF', 1, leucht=.35))
    kamera((-1.2, -8.2, 3.4), (-.2, 1.5, 1.75), 38)
def schalendreher():
    neu(1280, 800, 36, oben='#1C1450', licht=.7); nachthimmel(170); licht(.8, '#FFD9B0', '#8FB8FF')
    atom((2.1, 0, 1), [2, 8, 7], 1.35, .85, 9, 8, .82, (1.05, .28, 0), leucht=.9, eg=.21)
    flaeche((2.1, -3, 1), (2.1, 0, 1), 1, 60, '#FF9060')
    kugel((-6.6, 9, 5.2), 1.9, stoff('beere', .7)); ring((-6.6, 9, 5.2), 2.9, .17, stoff('#F6C6EA', .5), (1.2, .4, 0)); kugel((9.5, 10, -2.6), 2.6, stoff('petrol', .7)); kugel((-7.4, 3, -3.2), 1.2, stoff('amber', .6))
    kamera((0, -11.5, 1.9), (.3, 0, .9), 35, schub=.1)
def kernradar():
    neu(1280, 800, 36, oben='#0B2A4A', licht=.55); boden(stoff('#0B1D33', .35), -.5); licht(.75, '#CFE8FF', '#5FD8E8')
    v = namen(); walze((0, 0, -.05), 3.5, .5, stoff('#23405F', .3, .5), rund=.14, ecken=96); walze((0, 0, .22), 3.15, .05, stoff('#06303A', .25, leucht=.25), ecken=96, rund=.01)
    l = stoff('#38E0C8', leucht=1.6)
    for r in (.8, 1.55, 2.3, 3.05): ring((0, 0, .26), r, .014, l)
    for a in (0, math.pi/2): quader((0, 0, .26), (6.2, .02, .02), l, .003, (0, 0, a))
    kern((0, 0, .85), .52, 9, 10); g = stoff('#FFD34D', leucht=3)
    for y, k in ((-1.5, -.25), (-.75, -.9), (.55, 1.5), (1.4, .3)):
        rohr([(-3.4, y, .85), (-1.2, y, .85), (.1, y+k*.18, .85), (1.4, y+k, .85), (3.4, y+k*2.3, .85)], .035, g); kugel((3.4, y+k*2.3, .85), .15, g)
    rohr([(-3.4, .06, .85), (-1.2, .06, .85), (-.62, .08, .85), (-1.1, .8, .85), (-2.4, 2.1, .85)], .035, stoff('#FF6A3C', leucht=3))
    for y in (-1.5, -.75, .06, .55, 1.4): walze((-3.65, y, .85), .17, .6, stoff('#C6D2E0', .2, .8), (0, math.pi/2, 0), .04)
    quader((-3.9, 0, .5), (.35, 3.7, 1.1), stoff('petrol', .3), .1); gruppe(v, (1.9, .6, 0), 1, (0, 0, .28))
    nachthimmel(60, 12); kamera((-.4, -8.4, 5.4), (.35, .2, .55), 29, schub=.18)
def modell(i, x, r):
    v = namen()
    if i == 0: kugel((0, 0, 0), 1, stoff('#9FB2CC', .15, .55))
    elif i == 1:
        kugel((0, 0, 0), 1, stoff('#F0A07E', .55, weich=.3)); e = stoff('#2D8FD0', .2)
        for a, b in ((.2, .3), (-.5, .1), (.55, -.35), (-.2, .75), (-.35, -.5), (.75, .35), (.1, -.15), (-.75, .45)): d = max(.05, 1-a*a-b*b)**.5; kugel((a, -d, b), .13, e)
    elif i == 2: kugel((0, 0, 0), 1.02, stoff('#BFE8F5', .02, glas=1)); kern((0, 0, 0), .16, 4, 4); [kugel((a, c, b), .08, stoff('#2D8FD0', .2)) for a, b, c in ((.6, .4, -.3), (-.55, .5, -.2), (-.6, -.4, .2), (.4, -.65, -.3), (0, .75, .2))]
    else: atom((0, 0, 0), [2, 8, 1], .42, .29, 6, 6, .2, (1.15, .2, 0), eg=.075)
    gruppe(v, x, r)
def modellstudio():
    neu(1280, 800, 36, oben='#3D4F86', licht=.5); boden(stoff('#33457A', .22), 0); quader((0, 7, 5), (40, .4, 14), stoff('#4B62A6', .7), .02)
    for x in (-9.5, -4.6, 8.8): quader((x, 6.4, 5), (.9, .7, 14), stoff('#6C84C9', .6), .1)
    for i, (x, y) in enumerate(((-1.5, 2.6), (.9, 1.0), (3.5, -.1), (6.5, -1.0))):
        walze((x, y, .55), .95, 1.1, stoff('#FFFFFF', .3), rund=.08); walze((x, y, 1.13), 1.02, .1, stoff(('grau', 'rot', 'petrol', 'gelb')[i], .3), rund=.03); modell(i, (x, y, 2.42), .98)
        flaeche((x-.4, y-2.2, 7.5), (x, y, 2), .7, 260, '#FFF0D0')
    quader((-7.1, 6.7, 4.6), (3.3, .2, 2.4), stoff('gelb', .35, .4), .08); quader((-7.1, 6.55, 4.6), (2.9, .2, 2), stoff('beere', .6), .04)
    licht(.3); kamera((-.4, -9.6, 3.1), (.9, 1, 1.7), 24, schub=.2)
def rakete():
    w, r, p = stoff('#FFFFFF', .2, glanz=1), stoff('rot', .25, glanz=1), stoff('petrol', .25, glanz=1)
    kugel((0, 0, 0), 1, w, (2.3, .92, .92)); kugel((1.55, 0, 0), .74, r, (1.12, .95, .95)); ring((.55, 0, 0), .9, .07, p, (0, math.pi/2, 0)); ring((-1.1, 0, 0), .82, .07, p, (0, math.pi/2, 0))
    kugel((.35, -.74, .3), .42, stoff('#8FE3F5', .05, leucht=.25), (1, .5, 1)); ring((.35, -.86, .33), .42, .07, p, (1.25, 0, 0))
    for a in (.4, 2.5, 4.6): quader((-1.75, .95*math.sin(a), .95*math.cos(a)), (1.0, .16, .95), r, .07, (-a, .35, 0))
    walze((-2.3, 0, 0), .5, .5, stoff('#4A5268', .3, .7), (0, math.pi/2, 0), r2=.36); kugel((-3.0, 0, 0), .42, stoff('#FFB020', leucht=5), (1.9, .8, .8)); kugel((-2.8, 0, 0), .26, stoff('#FFF3C0', leucht=8), (1.8, .8, .8))
def atomwerft():
    neu(1280, 800, 36, oben='#2B2466', licht=.75); nachthimmel(150); licht(1.05)
    v = namen(); rakete(); gruppe(v, (1.9, .5, 2.35), .98, (0, -.24, .22))
    d = stoff('#3E5A8E', .35, .4); walze((1.6, .4, -1.2), 4.4, .5, d, rund=.12, ecken=8); walze((1.6, .4, -.93), 4.0, .08, stoff('petrol', .35, leucht=.15), rund=.02, ecken=8)
    for i in range(8): a = i*math.pi/4+.39; kugel((1.6+4.1*math.cos(a), .4+4.1*math.sin(a), -.86), .13, stoff('gelb', leucht=5))
    kiste((-1.1, -1.2, -.88), .95, 'rot', '+', .2); kiste((.35, -1.8, -.88), .95, 'blau', '−', -.12); kiste((3.6, -1.7, -.88), .95, '#7B879B', '0', -.3); kiste((-.45, -1.35, .07), .8, 'gruen', 'Na', .05); kiste((4.6, -.5, -.88), .95, 'amber', 'Cl', -.5)
    kugel((9, 13, 7), 3.1, stoff('amber', .8)); kugel((-9.5, 12, -3), 2.4, stoff('petrol', .8)); kamera((-.5, -10.2, 2.7), (.1, 0, 1.05), 31, schub=.1)
def periodensystem():
    neu(1280, 800, 32, oben='#CDEBF5'); quader((0, .8, 1), (60, .3, 40), stoff('#0C6B82', .6), .02); licht(1.25)
    S = 'H . . . . . . He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Ga Ge As Se Br Kr'.split(); C = ['rot', 'amber', 'gelb', 'gruen', 'petrol', 'sky', 'blau', 'beere']; vor = {'Na': 1.2, 'C': .6, 'Cl': .8, 'He': .5}
    v = namen()
    for i, s in enumerate(S):
        if s == '.': continue
        x, z = (i % 8)*1.12, 3-(i//8)*1.12; y = -vor.get(s, 0); quader((x, y, z), (1, .7, 1), stoff(C[i % 8], .22, glanz=1), .13); schrift(s, (x, y-.37, z-.02), .56, stoff('#FFFFFF', .3))
    gruppe(v, (-3.1, 0, -.2), 1, (0, 0, -.16)); kamera((-1.2, -9.5, 3.1), (.1, 0, 1.0), 21, schub=.2)
def truhe(offen):
    h, h2, g = stoff('#B5682C', .45), stoff('#8A4A1C', .5), stoff('#FFC530', .2, .85)
    quader((0, 0, .62), (2.6, 1.6, 1.2), h, .1)
    for x in (-.95, .95): quader((x, 0, .62), (.24, 1.7, 1.26), g, .05)
    quader((0, 0, 1.18), (2.72, 1.72, .14), g, .05); v = namen()
    walze((0, .8, 0), .8, 2.6, h2, (0, math.pi/2, 0), .08); [walze((x, .8, 0), .86, .24, g, (0, math.pi/2, 0), .04) for x in (-.95, .95)]
    if not offen: quader((0, -.08, .02), (.5, .16, .55), g, .07); kugel((0, -.18, .02), .1, stoff('#5A3410'), (1, .5, 1.3))
    e = gruppe(v, (0, -.8 if not offen else .8, 1.2), 1, (0, 0, 0))
    if offen: e.location = (0, .85, 1.25); e.rotation_euler = (1.25, 0, 0)
    if offen:
        quader((0, 0, 1.2), (2.3, 1.3, .1), stoff('#FFE27A', leucht=2.5), .02); Q = random.Random(4)
        for _ in range(46): walze((Q.uniform(-1.0, 1.0), Q.uniform(-.6, .5), 1.25+Q.uniform(0, .3)), .19, .06, g, (Q.uniform(-.7, .7), Q.uniform(-.7, .7), 0), .015, ecken=32)
        for x, y, z, c in ((-.7, -.35, 1.65, 'beere'), (.05, -.45, 1.75, 'petrol'), (.7, -.3, 1.65, 'gruen'), (.35, .2, 1.85, 'rot'), (-.3, .2, 1.85, 'sky')): v = namen(); stein(c); gruppe(v, (x, y, z), .42, (.25, .2, 0))
def stein(farbe):
    m = stoff(farbe, .06, glanz=1, leucht=.35)
    for x, h, a, b in (((0, 0, .22), .35, 1, .6), ((0, 0, -.5), 1.1, .02, 1)):
        o = walze(x, a, h, m, r2=b, rund=0, ecken=8)
        for k in [k for k in o.modifiers]: o.modifiers.remove(k)
        for p in o.data.polygons: p.use_smooth = False
def schatzkammer():
    neu(1280, 800, 36, oben='#3B1E63', licht=.8); boden(stoff('#51308A', .3), 0); licht(1, '#FFE0A8', '#C6A8FF'); v = namen(); truhe(True); gruppe(v, (1.9, .2, 0), 1.35, (0, 0, -.25))
    for x, y, c, s in ((-1.6, -1.8, 'beere', .42), (.1, -2.6, 'gruen', .36), (4.7, -1.6, 'sky', .42), (5.6, .6, 'rot', .5), (-2.6, 1, 'petrol', .55)): v = namen(); stein(c); gruppe(v, (x, y, s*.95), s, (.15, .1, .3))
    walze((0, 7, 4.5), 4.6, .8, stoff('#6B4BB0', .4, .3), (math.pi/2, 0, 0), .15, ecken=96); ring((0, 6.5, 4.5), 4.0, .18, stoff('gelb', .25, .8), (math.pi/2, 0, 0)); [kugel((4.0*math.cos(i*.785), 6.45, 4.5+4.0*math.sin(i*.785)), .3, stoff('gelb', .2, .8)) for i in range(8)]
    kamera((-.8, -9.2, 3.6), (.2, 0, 1.6), 35, schub=.1)
def sternenschmiede():
    neu(1280, 800, 36, oben='#141043', licht=.8); nachthimmel(170); licht(.9, '#FFE0C0', '#7FC8FF')
    walze((1.9, 0, -.9), 3.0, .7, stoff('#3E5A8E', .3, .5), rund=.14, ecken=96); ring((1.9, 0, -.5), 2.55, .09, stoff('#4FE0FF', leucht=4)); atom((1.9, 0, 1.7), [2, 8, 2], .95, .45, 10, 10, .62, (1.2, .15, 0), leucht=.8, eg=.14); kugel((1.9, 0, 1.7), 2.45, stoff('#DDF4FF', .01, glas=1))
    for x, c in ((-2.6, 'rot'), (6.0, 'gruen')):
        v = namen(); w = stoff('#FFFFFF', .3); kugel((0, 0, 1.75), .62, w); kugel((0, -.28, 1.76), .46, stoff('#16233F', .05, glanz=1), (1, .8, .82)); quader((0, 0, .78), (.92, .66, .95), w, .25); quader((0, -.36, .85), (.42, .08, .28), stoff(c, .3), .04)
        for s in (-1, 1): rohr([(s*.45, 0, 1.05), (s*.8, -.1, .9), (s*.95, -.3, 1.25)], .15, w); kugel((s*.97, -.34, 1.36), .19, stoff(c, .4)); rohr([(s*.24, 0, .4), (s*.27, 0, .0)], .19, w); kugel((s*.27, -.1, -.08), .24, stoff(c, .4), (1, 1.3, .7))
        gruppe(v, (x, -1.2, -.55), 1.05, (0, 0, .35 if x < 0 else -.35))
    kugel((-8, 11, 6), 1.8, stoff('beere', .7)); kugel((10, 12, 7.5), 1.3, stoff('amber', .7)); kamera((0, -11, 2.2), (.7, 0, 1.25), 29, schub=.12)
# ---------- Einzelteile mit durchsichtigem Grund ----------
def teil(name, bau, b=300, h=300, kam=((0, -9, 0), (0, 0, 0), 60), k=1):
    def f(): neu(b, h, 40, True, '#DDEFFF'); bau(); licht(k); kamera(*kam)
    f.__name__ = name; return f
FIGUR = ((0, -9, 2.0), (0, 0, 1.18), 66)
def nur_auto():
    auto(); 
def rueck():
    v = namen(); auto(); gruppe(v, dreh=(0, 0, math.pi))
def drei_kolben():
    for x, s, c, st in ((-6.2, 1.5, 'rot', .5), (-2.4, 1.05, 'blau', .7), (1.0, 1.3, 'amber', .5), (4.4, .95, 'gruen', .65), (7.6, 1.45, 'beere', .5)): kolben((x, 0, 0), s, c, st)
TEILE = [teil('atomi-'+l, (lambda l=l: atomi(l)), 420, 380, FIGUR) for l in ('froh', 'denk', 'jubel', 'oh')] \
  + [teil(n, (lambda c=c: kugel((0, 0, 0), 1, stoff(c, .22, glanz=1))), 160, 160, ((0, -9, 1.2), (0, 0, 0), 138)) for n, c in (('proton', 'rot'), ('neutron', '#97A3B6'), ('elektron', '#2D8FD0'))] \
  + [teil('stein-'+c, (lambda c=c: stein(c)), 160, 160, ((0, -9, 3), (0, 0, -.25), 128)) for c in ('beere', 'petrol', 'gruen', 'rot', 'gelb', 'sky')] \
  + [teil('kern', lambda: kern((0, 0, 0), 1, 9, 10), 260, 260, ((0, -9, 1), (0, 0, 0), 138)), teil('truhe-zu', lambda: truhe(False), 380, 340, ((-2, -9, 4), (0, 0, .85), 84)), teil('truhe-auf', lambda: truhe(True), 380, 400, ((-2, -9, 4), (0, .1, 1.35), 74)),
     teil('auto', rueck, 420, 300, ((0, -9, 3.6), (0, 0, .62), 96)), teil('rakete', rakete, 520, 260, ((-1, -9, 1.5), (-.35, 0, 0), 56)), teil('kolben', drei_kolben, 1100, 300, ((0, -20, 1.5), (.6, 0, 1.55), 41))]
def weltraum():
    neu(1200, 1200, 24, oben='#1C1450', licht=.7); nachthimmel(230); licht(.8, '#FFD9B0', '#8FB8FF')
    kugel((-4.4, 9, 5.0), 1.5, stoff('beere', .7)); ring((-4.4, 9, 5.0), 2.3, .14, stoff('#F6C6EA', .5), (1.2, .4, 0)); kugel((6.0, 10, -3.4), 2.1, stoff('petrol', .7)); kugel((-6.4, 9, -5.2), 1.3, stoff('amber', .6)); kamera((0, -11.5, 0), (0, 0, 0), 36)
def museum():
    neu(1200, 1000, 32, oben='#3D4F86', licht=.5); boden(stoff('#33457A', .22), 0); quader((0, 7, 5), (40, .4, 14), stoff('#4B62A6', .7), .02)
    for x in (-5.2, 5.2): quader((x, 6.4, 5), (1.1, .7, 14), stoff('#6C84C9', .6), .1)
    walze((0, 0, .3), 2.3, .6, stoff('#FFFFFF', .3), rund=.1, ecken=96); walze((0, 0, .63), 2.4, .12, stoff('petrol', .3), rund=.03, ecken=96); ring((0, 0, .7), 2.15, .04, stoff('gelb', leucht=3))
    for x, c in ((-7.6, 'beere'), (7.6, 'gruen')): quader((x, 6.7, 4.8), (2.6, .2, 3), stoff('gelb', .35, .4), .08); quader((x, 6.55, 4.8), (2.2, .2, 2.6), stoff(c, .6), .04)
    flaeche((0, -2.5, 9), (0, 0, 1), 1, 700, '#FFF0D0'); licht(.35); kamera((0, -11, 3.1), (0, 0, 3.0), 36)
HELD = [elementrennen, schalendreher, kernradar, modellstudio, atomwerft, periodensystem, schatzkammer, sternenschmiede]
if __name__ == '__main__':
    for f in HELD+TEILE+[weltraum, museum]:
        if not NUR or f.__name__ in NUR: f(); bild(f'{AUS}/{f.__name__}.png')
