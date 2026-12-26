"""Bildwerkstatt der Lernspiele (R-29). Claude im Auftrag von Max, 26.12.2026.
Alle Bilder entstehen hier aus eigenem Code mit Blender (Python-Paket bpy), ohne fremde Modelle, Fotos oder Texturen."""
import bpy, math, os, random
from mathutils import Vector

F = dict(petrol='#00809A', petrol2='#006276', sky='#4F90B0', blau='#2D6F9D', gruen='#84A717', rot='#D64317', rost='#AD3818',
         amber='#EA9300', gelb='#F2B409', beere='#AA2A8A', weiss='#FFFFFF', creme='#FFF3DC', ink='#1E293B', nacht='#0E1B3D', grau='#8A94A6', holz='#A9622B')

def rgb(h, a=1):
    h = F.get(h, h).lstrip('#')
    v = [int(h[i:i+2], 16)/255 for i in (0, 2, 4)]
    return (*[c/12.92 if c <= .04045 else ((c+.055)/1.055)**2.4 for c in v], a)

def neu(b, h, proben=48, durchsichtig=False, oben='#BFE6F2', licht=1.0):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    s.render.engine = 'CYCLES'; s.cycles.samples = proben; s.cycles.use_denoising = True; s.cycles.max_bounces = 7
    s.render.resolution_x, s.render.resolution_y = b, h
    if os.environ.get('ENTWURF'): s.render.resolution_percentage = 45; s.cycles.samples = 12  # schnelle Vorschau
    s.render.film_transparent = durchsichtig
    s.view_settings.view_transform = 'Standard'
    s.render.image_settings.file_format = 'PNG'
    s.render.image_settings.color_mode = 'RGBA' if durchsichtig else 'RGB'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    n = w.node_tree.nodes; n.clear()
    a, bg = n.new('ShaderNodeOutputWorld'), n.new('ShaderNodeBackground')
    bg.inputs[0].default_value = rgb(oben); bg.inputs[1].default_value = .55*licht
    w.node_tree.links.new(bg.outputs[0], a.inputs[0])
    return s

def stoff(farbe, rauh=.32, metall=0, glanz=.5, leucht=0, glas=0, weich=0):
    m = bpy.data.materials.new('m'); m.use_nodes = True
    p = next(k for k in m.node_tree.nodes if k.type == 'BSDF_PRINCIPLED').inputs
    p['Base Color'].default_value = rgb(farbe); p['Roughness'].default_value = rauh; p['Metallic'].default_value = metall
    p['Coat Weight'].default_value = glanz; p['Coat Roughness'].default_value = .08
    if leucht: p['Emission Color'].default_value = rgb(farbe); p['Emission Strength'].default_value = leucht
    if glas: p['Transmission Weight'].default_value = glas; p['IOR'].default_value = 1.12
    if weich: p['Subsurface Weight'].default_value = weich; p['Subsurface Radius'].default_value = (.3, .15, .1)
    return m

def _fertig(o, m, glatt=True):
    if m: o.data.materials.clear(); o.data.materials.append(m)
    if glatt and hasattr(o.data, 'polygons'):
        for p in o.data.polygons: p.use_smooth = True
    return o

def kugel(x, r, m, s=(1, 1, 1), dreh=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=40, radius=r, location=x, rotation=dreh); o = bpy.context.object; o.scale = s
    return _fertig(o, m)

def quader(x, g, m, rund=.08, dreh=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=x, rotation=dreh); o = bpy.context.object; o.scale = g
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    b = o.modifiers.new('b', 'BEVEL'); b.width = rund; b.segments = 6
    return _fertig(o, m)

def walze(x, r, h, m, dreh=(0, 0, 0), rund=.05, r2=None, ecken=64):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=ecken, radius=r, depth=h, location=x, rotation=dreh)
    else: bpy.ops.mesh.primitive_cone_add(vertices=ecken, radius1=r, radius2=r2, depth=h, location=x, rotation=dreh)
    o = bpy.context.object
    if rund: b = o.modifiers.new('b', 'BEVEL'); b.width = rund; b.segments = 5; b.limit_method = 'ANGLE'
    o.data.materials.append(m)
    bpy.ops.object.shade_smooth_by_angle(angle=.7)
    return o

def ring(x, R, r, m, dreh=(0, 0, 0)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=128, minor_segments=20, location=x, rotation=dreh)
    return _fertig(bpy.context.object, m)

def rohr(punkte, r, m):
    c = bpy.data.curves.new('c', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; c.use_fill_caps = True
    s = c.splines.new('NURBS'); s.points.add(len(punkte)-1)
    for p, k in zip(s.points, punkte): p.co = (*k, 1)
    s.use_endpoint_u = True; s.order_u = min(4, len(punkte))
    o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); c.materials.append(m); return o

def schrift(t, x, g, m, dreh=(math.pi/2, 0, 0), tief=.04):
    bpy.ops.object.text_add(location=x, rotation=dreh); o = bpy.context.object
    if os.path.exists('/tmp/atkinson.ttf'): o.data.font = bpy.data.fonts.load('/tmp/atkinson.ttf', check_existing=True)
    o.data.body = t; o.data.size = g; o.data.extrude = tief; o.data.bevel_depth = tief*.3; o.data.align_x = 'CENTER'; o.data.align_y = 'CENTER'
    o.data.materials.append(m); return o

def flaeche(x, ziel, g, kraft, farbe='#FFFFFF'):
    l = bpy.data.lights.new('l', 'AREA'); l.energy = kraft; l.size = g; l.color = rgb(farbe)[:3]
    o = bpy.data.objects.new('l', l); bpy.context.collection.objects.link(o); o.location = x
    o.rotation_euler = (Vector(ziel)-Vector(x)).to_track_quat('-Z', 'Y').to_euler(); return o

def licht(k=1, warm='#FFE9CC', kalt='#BFE4FF'):
    flaeche((-5, -6, 8), (0, 0, 0), 4, 900*k, warm); flaeche((7, -4, 4), (0, 0, 0), 5, 330*k, kalt); flaeche((1, 7, 6), (0, 0, 1), 4, 500*k, '#FFFFFF')

def kamera(x, ziel, brenn=50, scharf=None, schub=0):  # schub schiebt das Bild nach rechts, links bleibt Platz für den Titel
    c = bpy.data.cameras.new('c'); c.lens = brenn; c.shift_x = -schub; o = bpy.data.objects.new('c', c); bpy.context.collection.objects.link(o); o.location = x
    o.rotation_euler = (Vector(ziel)-Vector(x)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.scene.camera = o
    if scharf: c.dof.use_dof = True; c.dof.focus_distance = scharf[0]; c.dof.aperture_fstop = scharf[1]
    return o

def boden(m, z=0, g=60):
    bpy.ops.mesh.primitive_plane_add(size=g, location=(0, 0, z)); return _fertig(bpy.context.object, m, False)

def gruppe(vorher, x=(0, 0, 0), s=1, dreh=(0, 0, 0)):
    """Alle seit `vorher` entstandenen Objekte gemeinsam verschieben, drehen, vergrößern."""
    e = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(e)
    for o in list(bpy.data.objects):
        if o.name not in vorher and o is not e and o.parent is None: o.parent = e
    e.location = x; e.scale = (s, s, s); e.rotation_euler = dreh; return e
namen = lambda: {o.name for o in bpy.data.objects}

def bild(pfad):
    bpy.context.scene.render.filepath = str(pfad); bpy.ops.render.render(write_still=True)

# ---------- Wiederkehrende Gegenstände ----------
def kern(x, r, p, n, samen=3):
    """Haufen aus p Protonen (orangerot) und n Neutronen (grau)."""
    mp, mn = stoff('rot'), stoff('#9AA6B8'); art = ['p']*p+['n']*n; random.Random(samen).shuffle(art); N = len(art); b = r/max(1.0, N**(1/3))*.95
    for i, k in enumerate(art):
        if N == 1: q = (0, 0, 0)
        else:
            t = math.acos(1-2*(i+.5)/N); f = i*2.39996; d = (r-b)*(.55 if N > 8 and i % 3 == 0 else 1)
            q = (d*math.sin(t)*math.cos(f), d*math.sin(t)*math.sin(f), d*math.cos(t))
        kugel([a+c for a, c in zip(x, q)], b, mp if k == 'p' else mn)

def atom(x, schalen, r0=.9, schritt=.55, p=6, n=6, kr=.42, neig=(1.25, .15, 0), leucht=0, eg=.13):
    kern(x, kr, p, n); mr, me = stoff('#CFEAF2', .25, .2, leucht=leucht), stoff('#2D8FD0', .25, leucht=leucht*.4)
    from mathutils import Euler
    for i, k in enumerate(schalen):
        R = r0+i*schritt; ring(x, R, .022, mr, neig); M = Euler(neig).to_matrix()
        for j in range(k):
            a = j*2*math.pi/k+i*.6; q = M @ Vector((R*math.cos(a), R*math.sin(a), 0)); kugel([c+d for c, d in zip(x, q)], eg, me)

def atomi(laune='froh'):
    """Begleitfigur Atomi: runder Körper, große Augen, Ring mit Elektron. Mitte bei z=1.1."""
    m, dunkel, w, h = stoff('#F0572A', .38, weich=.12), stoff('#22283A', .2), stoff('weiss', .2), stoff('#C93C14', .4)
    kugel((0, 0, 1.15), 1, m, (1, .96, .97))
    for s in (-1, 1):
        kugel((s*.34, -.84, 1.36), .27, w, (.86, .5, 1.08))
        dx, dz = {'denk': (.07, .1), 'oh': (0, 0)}.get(laune, (0, .0))
        kugel((s*.32+dx, -.965, 1.36+dz), .15, dunkel, (.9, .45, 1.08)); kugel((s*.32+dx-.05, -1.03, 1.43+dz), .052, w)
        kugel((s*.62, -.76, 1.03), .13, stoff('#FF9B7A', .6), (1, .3, .62))
        hoch = .22 if laune in ('oh', 'jubel') else .12
        rohr([(s*.52, -.86, 1.70+hoch*.5), (s*.35, -.9, 1.74+hoch*.8), (s*.18, -.93, 1.70+(hoch*.5 if laune != 'denk' or s > 0 else -.02))], .035, dunkel)
        kugel((s*.42, -.12, .14), .27, h, (1, 1.25, .62))
    if laune == 'oh': kugel((0, -.98, .93), .13, dunkel, (.9, .4, 1.1))
    elif laune == 'jubel':
        kugel((0, -.93, .95), .24, dunkel, (1.1, .32, .8)); kugel((0, -.985, .84), .13, stoff('#FF7F7F', .4), (1.1, .3, .55))
    elif laune == 'denk': rohr([(-.1, -.985, .93), (.02, -1.0, .91), (.16, -.98, .97)], .035, dunkel)
    else: rohr([(-.26, -.95, 1.0), (-.14, -.985, .86), (.14, -.985, .86), (.26, -.95, 1.0)], .042, dunkel)
    arme = {'froh': [((-.9, -.1, 1.0), (-1.3, -.25, .85), (-1.35, -.4, .62)), ((.9, -.1, 1.15), (1.3, -.2, 1.45), (1.42, -.3, 1.85))],
            'jubel': [((-.9, -.1, 1.2), (-1.25, -.2, 1.6), (-1.32, -.3, 2.05)), ((.9, -.1, 1.2), (1.25, -.2, 1.6), (1.32, -.3, 2.05))],
            'denk': [((-.9, -.1, 1.0), (-1.3, -.2, .8), (-1.25, -.4, .5)), ((.88, -.2, .95), (1.15, -.8, .62), (.46, -1.14, .66))],
            'oh': [((-.9, -.1, 1.0), (-1.3, -.3, 1.05), (-1.5, -.45, 1.3)), ((.9, -.1, 1.0), (1.3, -.3, 1.05), (1.5, -.45, 1.3))]}[laune]
    for a in arme: rohr(a, .085, h); kugel(a[-1], .17, m)
    ring((0, 0, 1.2), 1.62, .04, stoff('#7FD3E6', .2, .3, leucht=.25), (.32, .24, 0))
    kugel((1.46, -.55, 1.0), .2, stoff('#2D8FD0', .2)); 
