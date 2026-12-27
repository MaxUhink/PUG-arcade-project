"""Original 2.5D lab diorama, no external assets. Blender 4.x. Run: blender -b -t 6 -P labor-expedition.py -- <output directory>"""
import bpy, math, sys, json, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
OUT=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else '.'
os.makedirs(OUT,exist_ok=True)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
def mat(name,c,rough=.35,metal=0):
 m=bpy.data.materials.new(name);m.diffuse_color=(*c,1);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*c,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;return m
white=mat('Porcelain',(.83,.88,.86)); floor=mat('Pale terrazzo',(.66,.72,.72),.65); blue=mat('Petrol',(.018,.28,.36)); teal=mat('Sea glass',(.09,.44,.49)); dark=mat('Ink',(.027,.06,.10)); steel=mat('Steel',(.43,.50,.53),.24,.7); wood=mat('Oak',(.48,.31,.16),.5); gold=mat('Amber',(.98,.56,.09)); lime=mat('Lime',(.42,.64,.055)); rose=mat('Berry',(.53,.055,.25)); pale=mat('Soft blue',(.28,.50,.62)); glass=mat('Bottles',(.09,.47,.47),.22,.13); labwall=mat('Wall',(.77,.83,.83)); skin=mat('Warm skin',(.52,.28,.15)); hair=mat('Hair',(.10,.055,.035)); led=mat('Display',(.10,.74,.72),.28)
def cube(n,loc,dimensions,m,bevel=.07):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=n;o.dimensions=dimensions;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
 if bevel: mod=o.modifiers.new('Rounded edges','BEVEL');mod.width=bevel;mod.segments=3;mod=o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return o
def cyl(n,loc,r,depth,m,vert=32):
 bpy.ops.mesh.primitive_cylinder_add(vertices=vert,radius=r,depth=depth,location=loc);o=bpy.context.object;o.name=n;o.data.materials.append(m);mod=o.modifiers.new('Round','BEVEL');mod.width=.025;mod.segments=3;o.modifiers.new('Normal','WEIGHTED_NORMAL');return o
def sph(n,loc,scale,m):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,location=loc);o=bpy.context.object;o.name=n;o.scale=scale;o.data.materials.append(m)
 for p in o.data.polygons:p.use_smooth=True
 return o
def text(n,loc,label,size=.20,m=dark):
 cu=bpy.data.curves.new(n,'FONT');cu.body=label;cu.size=size;cu.align_x='CENTER';ob=bpy.data.objects.new(n,cu);bpy.context.collection.objects.link(ob);ob.location=loc;ob.rotation_euler=(math.radians(90),0,0);ob.data.materials.append(m);return ob
def cabinet(x,y,w,d,h=1.05,body=blue):
 cube('Cabinet',(x,y,h/2),(w,d,h),body);cube('Worktop',(x,y,h+.08),(w+.12,d+.12,.15),white)
 for dx in [-w*.23,w*.23]:
  cube('Door',(x+dx,y-d/2-.022,h*.49),(w*.44,.07,h*.84),teal,.035);cube('Handle',(x+dx+.10,y-d/2-.073,h*.72),(.18,.05,.052),steel,.02)
def bottle(x,y,z,c=glass,r=.12):
 cyl('Bottle',(x,y,z+.21),r,.42,c);cyl('Cap',(x,y,z+.47),r*.78,.1,dark);cube('Paper label',(x,y-r-.008,z+.19),(r*1.52,.025,.17),white,.012)
def wallstation(x,y,label,w=3):
 cabinet(x,y,w,1.08);cube('Wall panel',(x,y+.44,1.78),(w,.18,1.05),dark,.07);text(label,(x,y+.335,2.06),label,.19,white)
# floating architectural cutaway, open front
cube('Foundation',(0,0,-.31),(12.5,8.35,.52),dark,.22)
cube('Floor',(0,0,-.055),(12.2,8.05,.14),floor,.08)
for i in range(-5,6):
 for j in range(-3,4):
  if (i+j)%2==0:cube('Tile',(i,j,.005),(.97,.97,.014),white,.012)
cube('Back wall',(0,4.0,1.27),(12.25,.25,2.6),labwall,.09)
cube('Left wall',(-6.02,1.4,.75),(.25,5.1,1.53),labwall,.07)
cube('Right wall',(6.02,1.4,.75),(.25,5.1,1.53),labwall,.07)
cube('PUG wall stripe',(0,3.83,2.25),(11.95,.10,.14),blue,.026)
for x in [-4.3,0,4.3]:
 cube('Window frame',(x,3.82,1.38),(2.6,.15,1.23),dark)
 cube('Window',(x,3.72,1.38),(2.43,.05,1.06),pale,.03)
 cube('Window bar',(x,3.67,1.38),(.053,.06,1.04),white,.01)
# station 1 PPE, location left/front
cabinet(-4.60,-1.7,1.75,1.02,body=pale)
cube('Goggle case',(-4.60,-1.7,1.26),(1.2,.65,.25),dark)
for x in [-4.97,-4.65]:
 s=sph('Safety goggles',(x,-1.95,1.41),(.20,.12,.105),pale);sph('Goggle rim',(x,-1.96,1.41),(.23,.075,.13),dark)
cube('Bridge',(-4.81,-1.95,1.41),(.14,.08,.05),steel);cube('Second pair',(-4.21,-1.7,1.38),(.36,.20,.09),white)
# material shelf back left
wallstation(-4.35,2.72,'GERAETE',3.0)
for i,x in enumerate([-5.2,-4.6,-4.0,-3.47]):
 cyl('Round base',(x,2.45,1.19),.20,.13,steel)
 cyl('Equipment',(x,2.45,1.47),.075,.44,steel if i%2 else blue)
 sph('Top',(x,2.45,1.7),(.115,.115,.07),dark)
cube('Rack',(-4.35,2.88,1.42),(2.4,.23,.09),white)
# chemical shelves back right
wallstation(4.35,2.72,'PROBEN',3.0)
for i,x in enumerate([3.38,4.0,4.62,5.24]):bottle(x,2.44,1.18,[rose,gold,pale,glass][i],.15)
cube('Tray',(4.35,2.38,1.18),(2.37,.68,.10),steel,.045)
# central experiment station
cabinet(0,.35,3.70,1.38,body=blue)
cube('Ceramic tile',(0,.30,1.18),(1.55,1.02,.08),dark,.05)
cyl('Burner foot',(0,.30,1.28),.25,.12,steel);cyl('Burner tube',(0,.30,1.57),.085,.46,steel)
cyl('Burner head',(0,.30,1.83),.105,.10,dark)
cube('Sample rack',(-1.22,.35,1.26),(.70,.8,.17),gold,.03)
for i,y in enumerate([.05,.29,.53]):bottle(-1.22,y,1.33,[rose,gold,pale][i],.09)
cube('Instrument console',(1.18,.37,1.42),(.73,.65,.51),dark,.07)
cube('Screen',(1.18,.018,1.47),(.55,.055,.28),led,.035)
# rear visual reference large monitor
cabinet(0,2.91,2.5,.76,body=teal);cube('Monitor',(0,3.12,1.73),(2.2,.14,1.03),dark,.08)
for j in range(3):
 for i in range(6):
  if j==0 and i not in (0,5):continue
  cube('Periodic tile',(-.81+i*.325,3.03,1.99-j*.24),(.277,.035,.198),[pale,teal,gold,lime,rose,blue][i],.022)
# journal station right/front
cabinet(4.60,-1.7,1.75,1.04,body=pale)
cube('Notebook',(4.55,-1.64,1.182),(1.02,.71,.075),wood,.035)
for x in [4.3,4.8]:
 cube('Notebook page',(x,-1.65,1.23),(.46,.61,.038),white,.034)
 for y in [-1.84,-1.73,-1.62,-1.51]:cube('Ink line',(x,y,1.257),(.32,.019,.008),pale,.003)
cyl('Pen',(5.13,-1.72,1.23),.032,.5,rose).rotation_euler=(0,math.pi/2,0)
# subtle doorway mat and decorative plant
cube('Entry mat',(0,-3.26,.035),(2.6,.9,.07),blue,.12)
cyl('Plant pot',(-5.4,2.0,.38),.26,.66,white)
for i in range(7):
 ang=i*2.39;sph('Leaves',(-5.4+math.cos(ang)*.2,2+math.sin(ang)*.2,.76+i*.06),(.16,.28,.2),lime)
def camera(loc,target,scale):
 bpy.ops.object.camera_add(location=loc);ob=bpy.context.object;ob.rotation_euler=(Vector(target)-ob.location).to_track_quat('-Z','Y').to_euler();ob.data.type='ORTHO';ob.data.ortho_scale=scale;bpy.context.scene.camera=ob;return ob
def area(loc,energy,size,col):
 bpy.ops.object.light_add(type='AREA',location=loc);o=bpy.context.object;o.data.energy=energy;o.data.shape='DISK';o.data.size=size;o.data.color=col;o.rotation_euler=(-o.location).to_track_quat('-Z','Y').to_euler()
sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=64;sc.cycles.use_denoising=False
sc.world.color=(.12,.15,.18);sc.view_settings.view_transform='AgX';sc.render.resolution_x=1440;sc.render.resolution_y=1000;sc.render.resolution_percentage=100
area((-6,-6,12),1550,8,(.95,.98,1));area((5,2,9),1100,7,(1,.89,.76));area((0,5,8),900,6,(.75,.9,1))
cam=camera((0,-13,15),(0,.2,.1),14.45)
bpy.context.view_layer.update()
sc.render.image_settings.file_format='PNG';sc.render.film_transparent=True
def xy(v):
 p=world_to_camera_view(sc,cam,Vector(v));return [round(p.x*100,3),round((1-p.y)*100,3)]
coords={ 'start':xy((0,-3.0,.03)), 'sicherheit':xy((-4.55,-2.62,.03)), 'material':xy((-4.35,1.75,.03)), 'proben':xy((4.35,1.75,.03)), 'bank':xy((0,-.72,.03)), 'protokoll':xy((4.55,-2.62,.03)), 'mitte':xy((0,-2.05,.03)), 'links':xy((-3.25,-2.05,.03)), 'rechts':xy((3.25,-2.05,.03)), 'linksoben':xy((-3.25,1.75,.03)), 'rechtsoben':xy((3.25,1.75,.03))}
with open(os.path.join(OUT,'karte.json'),'w') as f:json.dump(coords,f,ensure_ascii=False)
sc.render.filepath=os.path.join(OUT,'labor.png');bpy.ops.render.render(write_still=True)
# Avatar sprite independent of background, same directional visual language.
for o in list(bpy.data.objects):
 if o.type not in ['LIGHT','CAMERA']:bpy.data.objects.remove(o,do_unlink=True)
for x in [-.15,.15]:
 cube('Boot',(x,-.035,.10),(.26,.39,.2),dark,.075);cube('Leg',(x,0,.31),(.20,.22,.38),blue,.06)
cube('Lab coat',(0,0,.65),(.62,.35,.55),white,.13)
cube('Apron',(0,-.195,.67),(.34,.08,.43),teal,.05)
for x in [-.37,.37]:
 cube('Sleeve',(x,0,.65),(.19,.24,.43),white,.065);sph('Hand',(x,-.018,.42),(.105,.105,.12),skin)
sph('Head',(0,0,1.08),(.30,.27,.31),skin)
sph('Hair',(0,.045,1.225),(.31,.26,.23),hair)
for x in [-.115,.115]:
 sph('Goggle',(x,-.247,1.085),(.125,.055,.10),dark);sph('Glass lenses',(x,-.287,1.085),(.091,.027,.077),pale)
cube('Bridge',(0,-.274,1.083),(.09,.04,.034),dark,.012)
sph('Nose',(0,-.26,1.01),(.052,.055,.052),skin)
cam=camera((0,-6,6),(0,0,.7),1.85)
sc.render.resolution_x=288;sc.render.resolution_y=288;sc.render.filepath=os.path.join(OUT,'figur.png');bpy.ops.render.render(write_still=True)
