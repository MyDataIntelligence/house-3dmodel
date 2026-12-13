"""Run in Blender on the furnished .blend. Export four interiors and the renovation idea."""
import bpy
import math
import os
from pathlib import Path
from mathutils import Vector

root=Path(__file__).resolve().parents[1]
scene=bpy.context.scene
coll=scene.collection
out=Path(os.environ.get('ROOM_OUT','/tmp/rooms'))
out.mkdir(exist_ok=True)
scene.cycles.samples=int(os.environ.get('ROOM_SAMPLES','12'))
scene.cycles.use_denoising=False
scene.cycles.max_bounces=5
scene.cycles.sample_clamp_indirect=3
scene.render.resolution_percentage=100
scene.render.resolution_x=int(os.environ.get('ROOM_WIDTH','1152'))
scene.render.resolution_y=int(scene.render.resolution_x*.625)
scene.render.image_settings.file_format='PNG'
scene.render.image_settings.color_mode='RGB'
scene.view_settings.exposure=.22
# Camera-only backdrops preserve the real daylight setup.
def vista(index, points, uv):
    me=bpy.data.meshes.new('zicht')
    me.from_pydata(points,[],[(0,1,2,3)])
    layer=me.uv_layers.new()
    for i,coord in enumerate(uv):
        layer.data[i].uv=coord
    mat=bpy.data.materials.new('verkoopfoto')
    mat.use_nodes=True
    nt=mat.node_tree
    tex=nt.nodes.new("ShaderNodeTexImage")
    tex.image=bpy.data.images.load(str(root / ('studio/public/ontwerp/referentie-wand.webp' if index==0 else f'studio/public/media/{index}.webp')))
    em=nt.nodes.new('ShaderNodeEmission')
    em.inputs['Strength'].default_value=2.15
    nt.links.new(tex.outputs[0],em.inputs[0])
    nt.links.new(em.outputs[0],nt.nodes['Material Output'].inputs[0])
    me.materials.append(mat)
    obj=bpy.data.objects.new('zicht',me)
    coll.objects.link(obj)
    obj.visible_shadow=obj.visible_diffuse=obj.visible_glossy=obj.visible_transmission=False
    return obj

# UV crop of the supplied artwork, facing the sofa.
vista(0,[(7.176,4.035,1.17),(6.626,4.035,1.17),(6.626,4.035,2.105),(7.176,4.035,2.105)],
      [(683/1536,470/1024),(787/1536,467/1024),(787/1536,662/1024),(683/1536,651/1024)])
for o in bpy.data.objects:
    if o.name.startswith("vloerlamp bank"):
        o.hide_render=True
    if o.name.startswith("ruit wand") or o.name.startswith("spikkel wand"):
        o.scale.y*=.979
        o.scale.z*=.983
for x,y,z,p in [(5.9,5.63,2.5,72),(1.54,8.94,2.43,55),(2.92,1.05,2.43,23),(6.13,1.6,5.21,36)]:
    light=bpy.data.lights.new("zacht",'AREA')
    light.energy=p
    light.size=1.6
    light.color=(1,.90,.82)
    ob=bpy.data.objects.new("zacht",light)
    coll.objects.link(ob)
    ob.location=(x,y,z)
# Draw the same gathered wine-red linen panels as the interactive open state.
linen=bpy.data.materials.new('Bordeaux linnen')
linen.use_nodes=True
linen.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=(.196,.024,.044,1)
for x,y,angle,w,base in [(9.06,5.39,90,3.54,.73),(9.06,8.51,90,2.38,.025),
                          (8.39,10.29,45,1.76,.025),(5.35,10.95,0,4.78,.025),
                          (8.345,1.85,90,3.26,2.795)]:
    for side in (-1,1):
        pts=[];faces=[]
        for i in range(65):
            t=i/64
            u=w*side*(.5-.084*t)
            v=.038*math.sin(math.tau*round(w/.31)*t)
            a=math.radians(angle)
            for z in [base,2.475+(2.77 if base>2 else 0)]:
                pts.append((x+u*math.cos(a)-v*math.sin(a),y+u*math.sin(a)+v*math.cos(a),z))
            if i:faces.append((2*i-2,2*i-1,2*i+1,2*i))
        me=bpy.data.meshes.new("gordijn");me.from_pydata(pts,[],faces)
        me.materials.append(linen);coll.objects.link(bpy.data.objects.new('gordijn',me))
views=[
    ('eettafel',(3.61,7.88,1.54),(5.84,9.42,.97),16),
    ('relax',(6.92,7.59,1.36),(8.41,8.61,.76),17),
    ('terras',(6.00,3.54,7.29),(7.93,1.49,6.39),16),
    ('hobbykamer',(0.68,1.255,1.36),(3.15,.59,1.01),15),
    ('kantoor',(4.20,3.09,4.21),(6.33,.81,3.81),16),
    ('logeerbed',(4.22,2.03,4.25),(7.06,2.54,3.48),16),
    ('schoenenbank',(2.34,2.33,1.35),(2.97,4.31,.84),19),
    ('schuifpui',(5.47,4.98,1.52),(5.92,8.35,1.30),16),
    ('keukenwand',(6.56,8.07,1.55),(2.43,8.97,1.22),18),
    ('open-keuken',(6.56,8.07,1.55),(2.43,8.97,1.22),18),
    ('woonkamer',(4.23,6.73,1.36),(6.51,4.28,1.22),15),
    ('ruit',(2.123,7.509,1.42),(.76,9.68,1.03),15),
    ('spikkel',(2.123,7.509,1.42),(.76,9.68,1.03),15)
]
vista(17,[(-12,23,-9),(22,23,-9),(22,23,13),(-12,23,13)],[(0,.02),(.81,.02),(.81,.97),(0,.97)])
vista(21,[(22,23,-12),(22,-13,-12),(22,-13,13),(22,23,13)],[(.20,.01),(.99,.01),(.99,.79),(.20,.79)])
balcony=vista(17,[(-8,12,-2),(3,12,-2),(3,12,5),(-8,12,5)],[(0,.02),(.81,.02),(.81,.97),(0,.97)])
cam=bpy.data.cameras.new("Interieur")
cam.clip_start=.025
obj=bpy.data.objects.new("Camera",cam)
coll.objects.link(obj)
scene.camera=obj
for name,pos,target,lens in views:
    if name not in os.environ.get('ROOM_LIST',' '.join(v[0] for v in views)).split():
        continue
    for o in bpy.data.objects:
        if o.name.startswith('ruit '): o.hide_render=name=='spikkel'
        if o.name.startswith('spikkel '): o.hide_render=name!='spikkel'
        if o.name.startswith('plan '): o.hide_render=name!='open-keuken'
        if o.name.startswith('pui'):
            o.hide_render=name not in ('schuifpui','open-keuken','keukenwand','eettafel','relax')
        if (o.name in {f'muur {i}.0' for i in (2,3,10,11,30,35)}
                or o.name.startswith('hoge kast') and o.location.y>7):
            o.hide_render=name=='open-keuken'
        if o.name.startswith(('dakluik','trap berging','trap overloop')):o.hide_render=True
        if o.name.startswith('zicht'):o.hide_render=name=='terras'
    balcony.hide_render=name!='open-keuken'
    obj.location=pos
    obj.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    cam.lens=lens
    scene.render.filepath=str(out/(name+'.png'))
    bpy.ops.render.render(write_still=True)
