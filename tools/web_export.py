"""Export evaluated Blender objects for the interactive viewer, in millimetres."""
import bpy
import gzip
import json
import os
import re
import sys
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fml import load

root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
model = load(os.path.join(root, 'bron/funda/statenweg-115a.fml'))
out = dict(meshes=[], colors={}, plans=[])
for floor in model['floors']:
    if floor['name'] in ['Derde Verdieping', 'Vierde Verdieping']:
        out['plans'].append([[[round(p['x']), round(p['y'])] for p in a['poly']]
                             for a in floor['designs'][0]['areas']])
graph = bpy.context.evaluated_depsgraph_get()
for c in bpy.data.collections:
    level = {'derde': 0, 'vierde': 1, 'dakterras': 2, 'omgeving': 3}[c.name.split()[0]]
    for ob in c.objects:
        if ob.name.startswith(("trap berging","trap overloop","luikopening","dakluik")):
            continue
        if ob.type != 'MESH' or ob.name.startswith('dekvloer'):
            continue
        ev = ob.evaluated_get(graph)
        mesh = ev.data
        mat = ob.active_material
        key = mat.name if mat else 'wit'
        shader = mat.node_tree.nodes.get('Principled BSDF') if mat and mat.use_nodes else None
        rgb = shader.inputs['Base Color'].default_value[:3] if shader else (.7,.7,.7)
        out['colors'][key] = [round(x,4) for x in rgb]
        points = []
        for v in mesh.vertices:
            x,y,z = ev.matrix_world @ v.co
            points.extend(round(a*1000) for a in (x,z-[0,2.77,0,0][level],-y))
        indices = [i for tri in mesh.loop_triangles for i in tri.vertices]
        if indices:
            out['meshes'].append([level,ob.name,key,points,indices])
with gzip.open(os.path.join(root,'studio/public/home.bin'),'wt') as f:
    json.dump(out,f,separators=(',',':'))
