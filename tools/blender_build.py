"""Bouwt Statenweg 115A in Blender uit de Floorplanner-data en rendert een set beelden.

Gebruik:
  blender --background --python tools/blender_build.py -- bron/funda/statenweg-115a.fml renders/ [--samples 128] [--only woonkamer]

Het .blend-bestand wordt naast de renders opgeslagen, zodat je het in Blender verder kunt aanpassen.
Coördinaten: Floorplanner in cm met y naar beneden; Blender in meters met y naar boven.
"""
import argparse
import math
import os
import sys

import bmesh
import bpy
from mathutils import Vector

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fml import load, room_name, openings, polygon_area  # noqa: E402

FLOORS = {"Derde Verdieping": 0.0, "Vierde Verdieping": 2.77}
SKIP_WALLS = {("DV", 41)}  # wand 41 is uitgewerkt als maatkast in remodel()
GLASS_DOORS = {"17bca75eafd741e7b36f796259b590976391b5a0", "5eed19e75b817e0185f83ae0c673e1f0680ca5f7"}
TILED = {"badkamer", "toilet"}


def P(x, y):
    """Floorplanner-cm naar Blender-meters."""
    return Vector((x / 100, -y / 100))


# ---------------------------------------------------------------- materialen

def principled(name, color, rough=0.5, metal=0.0, **extra):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    for k, v in extra.items():
        b.inputs[k].default_value = v
    return m


def planks(name, light, dark, plank=(1.2, 0.19), tile=False):
    """Vloer met planken of tegels via een brick-texture, met wat kleurvariatie."""
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    coord = nt.nodes.new("ShaderNodeTexCoord")
    brick = nt.nodes.new("ShaderNodeTexBrick")
    brick.offset = 0.5 if not tile else 0.0
    brick.inputs["Scale"].default_value = 1.0
    brick.inputs["Brick Width"].default_value = plank[0]
    brick.inputs["Row Height"].default_value = plank[1]
    brick.inputs["Mortar Size"].default_value = 0.002 if not tile else 0.003
    brick.inputs["Bias"].default_value = 0.0
    brick.inputs["Color1"].default_value = (*light, 1)
    brick.inputs["Color2"].default_value = (*dark, 1)
    brick.inputs["Mortar"].default_value = tuple(c * 0.75 for c in dark) + (1,)
    nt.links.new(coord.outputs["Object"], brick.inputs["Vector"])
    if not tile:
        # houtnerf: uitgerekte noise over de lengte van de plank
        mapping = nt.nodes.new("ShaderNodeMapping")
        mapping.inputs["Scale"].default_value = (1, 18, 1)
        noise = nt.nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = 6
        noise.inputs["Detail"].default_value = 8
        mix = nt.nodes.new("ShaderNodeMix")
        mix.data_type = "RGBA"
        mix.blend_type = "MULTIPLY"
        mix.inputs["Factor"].default_value = 0.25
        nt.links.new(coord.outputs["Object"], mapping.inputs["Vector"])
        nt.links.new(mapping.outputs["Vector"], noise.inputs["Vector"])
        nt.links.new(brick.outputs["Color"], mix.inputs["A"])
        nt.links.new(noise.outputs["Color"], mix.inputs["B"])
        nt.links.new(mix.outputs["Result"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = 0.45
    else:
        nt.links.new(brick.outputs["Color"], b.inputs["Base Color"])
        b.inputs["Roughness"].default_value = 0.25
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.15
    nt.links.new(brick.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    return m


def glass():
    m = bpy.data.materials.new("glas")
    m.use_nodes = True
    nt = m.node_tree
    nt.nodes.remove(nt.nodes["Principled BSDF"])
    out = nt.nodes["Material Output"]
    # dun glas: doorzichtig zonder breking, met een beetje reflectie
    transp = nt.nodes.new("ShaderNodeBsdfTransparent")
    gloss = nt.nodes.new("ShaderNodeBsdfGlossy")
    gloss.inputs["Roughness"].default_value = 0.0
    fres = nt.nodes.new("ShaderNodeFresnel")
    fres.inputs["IOR"].default_value = 1.25
    mix = nt.nodes.new("ShaderNodeMixShader")
    nt.links.new(fres.outputs[0], mix.inputs[0])
    nt.links.new(transp.outputs[0], mix.inputs[1])
    nt.links.new(gloss.outputs[0], mix.inputs[2])
    nt.links.new(mix.outputs[0], out.inputs["Surface"])
    return m


def fabric(name, color, scale=180):
    """Geweven stof: basiskleur met fijne noise in kleur en reliëf."""
    m = principled(name, color, 0.95)
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = scale
    noise.inputs["Detail"].default_value = 4
    ramp = nt.nodes.new("ShaderNodeMix")
    ramp.data_type = "RGBA"
    ramp.inputs["A"].default_value = tuple(c * 0.7 for c in color) + (1,)
    ramp.inputs["B"].default_value = tuple(min(1, c * 1.25) for c in color) + (1,)
    nt.links.new(noise.outputs["Fac"], ramp.inputs["Factor"])
    nt.links.new(ramp.outputs["Result"], b.inputs["Base Color"])
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.3
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], b.inputs["Normal"])
    b.inputs["Sheen Weight"].default_value = 0.15
    b.inputs["Sheen Tint"].default_value = (*color, 1)
    return m


def walnut():
    """Walnoot met duidelijke nerf, zoals de salontafel en het TV-meubel."""
    m = bpy.data.materials.new("walnoot")
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    coord = nt.nodes.new("ShaderNodeTexCoord")
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.inputs["Scale"].default_value = (0.6, 12, 0.6)
    wave = nt.nodes.new("ShaderNodeTexNoise")
    wave.inputs["Scale"].default_value = 9
    wave.inputs["Detail"].default_value = 10
    wave.inputs["Roughness"].default_value = 0.65
    ramp = nt.nodes.new("ShaderNodeMix")
    ramp.data_type = "RGBA"
    ramp.inputs["A"].default_value = (0.13, 0.05, 0.022, 1)
    ramp.inputs["B"].default_value = (0.32, 0.14, 0.06, 1)
    nt.links.new(coord.outputs["Object"], mapping.inputs["Vector"])
    nt.links.new(mapping.outputs["Vector"], wave.inputs["Vector"])
    nt.links.new(wave.outputs["Fac"], ramp.inputs["Factor"])
    nt.links.new(ramp.outputs["Result"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 0.3
    b.inputs["Coat Weight"].default_value = 0.3
    return m


def screen():
    """TV-scherm: zwart glanzend met een zwakke gloed, alsof hij aanstaat."""
    m = bpy.data.materials.new("tv scherm")
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.01, 0.01, 0.012, 1)
    b.inputs["Roughness"].default_value = 0.05
    b.inputs["Emission Color"].default_value = (0.08, 0.12, 0.2, 1)
    b.inputs["Emission Strength"].default_value = 0.5
    return m


def block_rug():
    """Crème kleed met een bruin blokkenpatroon, zoals op de foto."""
    m = bpy.data.materials.new("kleed blokken")
    m.use_nodes = True
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    coord = nt.nodes.new("ShaderNodeTexCoord")
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 3
    warp = nt.nodes.new("ShaderNodeMix")
    warp.data_type = "VECTOR"
    warp.inputs["Factor"].default_value = 0.04
    nt.links.new(coord.outputs["Object"], warp.inputs["A"])
    nt.links.new(noise.outputs["Color"], warp.inputs["B"])
    brick = nt.nodes.new("ShaderNodeTexBrick")
    brick.inputs["Scale"].default_value = 1
    brick.inputs["Brick Width"].default_value = 0.42
    brick.inputs["Row Height"].default_value = 0.2
    brick.inputs["Mortar Size"].default_value = 0.06
    brick.inputs["Color1"].default_value = (0.62, 0.55, 0.43, 1)
    brick.inputs["Color2"].default_value = (0.3, 0.17, 0.07, 1)
    brick.inputs["Mortar"].default_value = (0.3, 0.17, 0.07, 1)
    brick.inputs["Bias"].default_value = -0.6
    brick.offset = 0.5
    nt.links.new(warp.outputs["Result"], brick.inputs["Vector"])
    nt.links.new(brick.outputs["Color"], b.inputs["Base Color"])
    b.inputs["Roughness"].default_value = 1.0
    b.inputs["Sheen Weight"].default_value = 0.3
    return m


def limewash(name, color):
    """Kalkverf: matte muurverf met een rustige, wolkige kleurvariatie."""
    m = principled(name, color, 0.95)
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 2.5
    noise.inputs["Detail"].default_value = 6
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    mix.inputs["A"].default_value = tuple(c * 0.82 for c in color) + (1,)
    mix.inputs["B"].default_value = tuple(min(1, c * 1.15) for c in color) + (1,)
    nt.links.new(noise.outputs["Fac"], mix.inputs["Factor"])
    nt.links.new(mix.outputs["Result"], b.inputs["Base Color"])
    return m


def emissive(name, color, strength):
    m = principled(name, color, 0.5)
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Emission Color"].default_value = (*color, 1)
    b.inputs["Emission Strength"].default_value = strength
    return m


def materials():
    return {
        "muur": principled("muur", (0.86, 0.85, 0.82), 0.85),
        "plafond": principled("plafond", (0.9, 0.9, 0.88), 0.9),
        "pvc": planks("pvc eiken", (0.32, 0.19, 0.095), (0.26, 0.15, 0.075), plank=(1.5, 0.22)),
        "tegel": planks("tegel", (0.55, 0.55, 0.53), (0.52, 0.52, 0.5), plank=(0.6, 0.6), tile=True),
        "balkon": planks("balkontegel", (0.42, 0.41, 0.39), (0.38, 0.37, 0.35), plank=(0.5, 0.5), tile=True),
        "dek": principled("dekvloer", (0.3, 0.3, 0.3), 0.9),
        "dak": principled("bitumen dak", (0.06, 0.06, 0.06), 0.9),
        "kozijn": principled("kozijn", (0.93, 0.93, 0.92), 0.35),
        "glas": glass(),
        "deur": principled("deur", (0.92, 0.92, 0.9), 0.4),
        "keuken": principled("keukenfront", (0.82, 0.82, 0.8), 0.35),
        "blad": principled("werkblad", (0.035, 0.035, 0.037), 0.3),
        "achterwand": principled("achterwand", (0.3, 0.3, 0.3), 0.4),
        "zwart": principled("zwart", (0.03, 0.03, 0.03), 0.3),
        "metaal": principled("metaal", (0.75, 0.75, 0.75), 0.25, 1.0),
        "sanitair": principled("sanitair", (0.95, 0.95, 0.95), 0.08),
        "stof": principled("bankstof", (0.42, 0.42, 0.4), 0.95),
        "eiken": principled("eiken meubel", (0.36, 0.2, 0.09), 0.45),
        "kleed": fabric("vloerkleed", (0.55, 0.48, 0.38), 90),
        "linnen": principled("beddengoed", (0.88, 0.86, 0.82), 0.95),
        "groen": principled("plant", (0.12, 0.3, 0.12), 0.6),
        "pot": principled("pot", (0.75, 0.68, 0.6), 0.7),
        "boom": principled("bladerdak", (0.12, 0.26, 0.07), 0.8),
        "regalo": fabric("regalo roest", (0.2, 0.075, 0.035)),
        "domaso": fabric("domaso roest tweed", (0.76, 0.66, 0.51), 260),
        "noten": principled("notenhout", (0.11, 0.045, 0.02), 0.45),
        "walnoot": walnut(),
        "scherm": screen(),
        "kleed blok": block_rug(),
        "riet": fabric("rieten mand", (0.45, 0.33, 0.18), 60),
        "terracotta": limewash("terracotta kalkverf", (0.34, 0.13, 0.065)),
        "olijf": principled("olijfgroen", (0.16, 0.17, 0.09), 0.7),
        "zand": limewash("zand", (0.47, 0.38, 0.28)),
        "donkergroen": limewash("donkergroen", (0.035, 0.075, 0.05)),
        "kastwit": principled("kast wit", (0.78, 0.77, 0.74), 0.4),
        "naad": principled("naad", (0.2, 0.2, 0.2), 0.8),
        "messing": principled("messing", (0.8, 0.58, 0.3), 0.3, 1.0),
        "spiegel": principled("spiegel", (0.95, 0.95, 0.95), 0.02, 1.0),
        "leer": principled("cognac leer", (0.3, 0.12, 0.04), 0.45),
        "slaapbank": fabric("slaapbank grijs", (0.2, 0.2, 0.19), 150),
        "loper": block_rug(),
        "leisteen": principled("leisteen", (0.05, 0.05, 0.05), 0.6),
        "papier": principled("papier", (0.85, 0.83, 0.78), 0.9),
        "boek1": principled("boek 1", (0.35, 0.12, 0.05), 0.7),
        "boek2": principled("boek 2", (0.08, 0.14, 0.2), 0.7),
        "boek3": principled("boek 3", (0.5, 0.38, 0.15), 0.7),
        "kunst1": principled("print terracotta", (0.42, 0.16, 0.07), 0.9),
        "kunst2": principled("print oker", (0.6, 0.4, 0.1), 0.9),
        "kunst3": principled("print blauw", (0.1, 0.18, 0.3), 0.9),
        "gloei": emissive("gloeilamp", (1.0, 0.75, 0.45), 8),
        "lampkap": emissive("lampkap linnen", (0.95, 0.85, 0.7), 1.2),
        "vuur": emissive("vuur", (1.0, 0.35, 0.08), 6),
        "wandtegel": planks("wandtegel", (0.82, 0.81, 0.78), (0.8, 0.79, 0.76), plank=(0.3, 0.6), tile=True),
        "handdoek": fabric("handdoek", (0.42, 0.2, 0.1), 300),
        "vlonder": planks("hardhouten vlonder", (0.3, 0.17, 0.09), (0.24, 0.13, 0.07), plank=(2.0, 0.14)),
        "teak": principled("teak", (0.32, 0.19, 0.09), 0.6),
        "buitenstof": fabric("buitenstof", (0.6, 0.55, 0.47), 120),
        "cortenstaal": principled("cortenstaal", (0.25, 0.09, 0.035), 0.8, 0.3),
    }


# ---------------------------------------------------------------- geometrie

def collection(name, parent=None):
    c = bpy.data.collections.new(name)
    (parent or bpy.context.scene.collection).children.link(c)
    return c


def box(name, center, size, angle, mat, coll, shadow=True):
    """Blok met middelpunt-onderkant op center (x, y, z) in meters."""
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= size[0]
        v.co.y *= size[1]
        v.co.z = (v.co.z + 0.5) * size[2]
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    ob.location = center
    ob.rotation_euler.z = angle
    me.materials.append(mat)
    ob.visible_shadow = shadow
    coll.objects.link(ob)
    return ob


def slab(name, pts, z0, z1, mat, coll):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    verts = [bm.verts.new((p.x, p.y, z0)) for p in pts]
    face = bm.faces.new(verts)
    bmesh.ops.recalc_face_normals(bm, faces=[face])
    if face.normal.z > 0:
        face.normal_flip()
    ext = bmesh.ops.extrude_face_region(bm, geom=[face])
    top = [e for e in ext["geom"] if isinstance(e, bmesh.types.BMVert)]
    bmesh.ops.translate(bm, verts=top, vec=(0, 0, z1 - z0))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    me.materials.append(mat)
    coll.objects.link(ob)
    return ob


def cylinder(name, center, radius, height, mat, coll, verts=24):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=verts, radius1=radius, radius2=radius, depth=height)
    bmesh.ops.translate(bm, verts=bm.verts[:], vec=(0, 0, height / 2))
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    ob.location = center
    me.materials.append(mat)
    coll.objects.link(ob)
    for f in me.polygons:
        f.use_smooth = True
    return ob


def local(origin, angle, u, v, z=0.0):
    """Punt op afstand u langs en v haaks op een richting, vanaf origin."""
    c, s = math.cos(angle), math.sin(angle)
    return Vector((origin.x + c * u - s * v, origin.y + s * u + c * v, z))


# ---------------------------------------------------------------- muren met openingen

def build_walls(ds, base, floor_h, M, coll):
    oc = collection(coll.name + " kozijnen", coll)
    for i, w in enumerate(ds["walls"]):
        if (ds["name"], i) in SKIP_WALLS:
            continue
        a, b = P(w["a"]["x"], w["a"]["y"]), P(w["b"]["x"], w["b"]["y"])
        length = (b - a).length
        if length < 0.005:
            continue
        ang = math.atan2(b.y - a.y, b.x - a.x)
        t = w["thickness"] / 100
        # muren tot het plafond (de tekening heeft per ruimte iets andere hoogtes), behalve lage kastwanden
        h = floor_h if w["az"]["h"] > 200 else w["az"]["h"] / 100
        ops = []
        for o in w["openings"]:
            uc = o["t"] * length
            ops.append((uc - o["width"] / 200, uc + o["width"] / 200, o.get("z", 0) / 100,
                        (o.get("z", 0) + o["z_height"]) / 100, o))
        ops.sort(key=lambda x: x[0])
        # volle stukken tussen de openingen; de uiteinden een halve dikte verlengd voor dichte hoeken
        u, pieces = -t / 2, []
        for u0, u1, z0, z1, _ in ops:
            if u0 > u:
                pieces.append((u, u0, 0, h))
            if z0 > 0:
                pieces.append((u0, u1, 0, z0))
            if z1 < h:
                pieces.append((u0, u1, z1, h))
            u = max(u, u1)
        if u < length + t / 2:
            pieces.append((u, length + t / 2, 0, h))
        for k, (u0, u1, z0, z1) in enumerate(pieces):
            box(f"muur {i}.{k}", local(a, ang, (u0 + u1) / 2, 0, base + z0), (u1 - u0, t, z1 - z0), ang, M["muur"], coll)
        for u0, u1, z0, z1, o in ops:
            build_opening(f"{o['type']} {i}", a, ang, u0, u1, base + z0, base + z1, t, o, M, oc)


def build_opening(name, a, ang, u0, u1, z0, z1, t, o, M, coll):
    f, d = 0.06, min(t, 0.12)  # kozijnbreedte en -diepte
    w, h = u1 - u0, z1 - z0
    uc = (u0 + u1) / 2
    box(name + " stijl L", local(a, ang, u0 + f / 2, 0, z0), (f, d, h), ang, M["kozijn"], coll)
    box(name + " stijl R", local(a, ang, u1 - f / 2, 0, z0), (f, d, h), ang, M["kozijn"], coll)
    box(name + " bovendorpel", local(a, ang, uc, 0, z1 - f), (w - 2 * f, d, f), ang, M["kozijn"], coll)
    if o["type"] == "window":
        box(name + " onderdorpel", local(a, ang, uc, 0, z0), (w - 2 * f, d, f), ang, M["kozijn"], coll)
        box(name + " glas", local(a, ang, uc, 0, z0 + f), (w - 2 * f, 0.012, h - 2 * f), ang, M["glas"], coll, shadow=False)
        box(name + " vensterbank", local(a, ang, uc, 0, z0 - 0.02), (w + 0.04, t + 0.04, 0.02), ang, M["kozijn"], coll)
    elif o["refid"] in GLASS_DOORS:
        box(name + " glas", local(a, ang, uc, 0, z0), (w - 2 * f, 0.012, h - f), ang, M["glas"], coll, shadow=False)
    else:
        # binnendeur: dicht, met greep aan de kant tegenover het scharnier
        leaf = w - 2 * f
        side = 1 if o.get("mirrored", [0, 0])[0] else -1
        box(name + " deurblad", local(a, ang, uc, 0, z0), (leaf, 0.04, h - f), ang, M["deur"], coll)
        for sv in (-1, 1):
            box(name + " greep", local(a, ang, uc - side * (leaf / 2 - 0.08), sv * 0.035, z0 + 1.02), (0.12, 0.02, 0.02), ang, M["zwart"], coll)


# ---------------------------------------------------------------- inrichting uit de tekening

ITEM_KINDS = {
    "ed40316557ad": "hek", "db74ce14813e": "aanrecht",
    "d9692025db0d": "kookplaat", "79b71be64f8b": "spoelbak", "5e60836dcd1c": "hoge kast",
    "0bc292f3fa35": "hoge kast", "33e2521c0692": "cv-ketel", "e619dab81200": "radiator",
    "20efcf0a59e6": "toilet", "b403849fe168": "bad", "027f20642dd3": "wastafel",
    "031024e00569": "wasmachine", "05dfa289f4a5": "fontein",
}


def build_items(ds, base, M, coll, floor_h):
    for n, it in enumerate(ds["items"]):
        kind = ITEM_KINDS.get(it["refid"][:12])
        if not kind:
            continue
        c = P(it["x"], it["y"])
        ang = -math.radians(it.get("rotation", 0))
        w, d = it["width"] / 100, it["height"] / 100
        h = (it.get("z_height") or 1) / 100
        at = Vector((c.x, c.y, base))
        name = f"{kind} {n}"
        if kind == "hek":
            box(name + " regel", at + Vector((0, 0, 1.0)), (w, 0.04, 0.04), ang, M["zwart"], coll)
            box(name + " onder", at + Vector((0, 0, 0.08)), (w, 0.03, 0.03), ang, M["zwart"], coll)
            for k in range(int(w / 0.12) + 1):
                u = -w / 2 + k * w / max(1, int(w / 0.12))
                box(name + f" spijl {k}", local(at, ang, u, 0, base), (0.015, 0.015, 1.0), ang, M["zwart"], coll)
        elif kind == "trap":
            steps = 15
            for k in range(steps):
                box(f"{name} trede {k}", local(at, ang, 0, -d / 2 + (k + 0.5) * d / steps, base),
                    (w, d / steps + 0.02, (k + 1) * floor_h / steps), ang, M["eiken"], coll)
        elif kind == "aanrecht":
            box(name, at, (w, d, 0.86), ang, M["keuken"], coll)
            box(name + " blad", at + Vector((0, 0, 0.86)), (w + 0.02, d + 0.02, 0.04), ang, M["blad"], coll)
            box(name + " achterwand", local(at, ang, 0, d / 2 - 0.005, base + 0.9), (w, 0.01, 0.6), ang, M["achterwand"], coll)
        elif kind == "kookplaat":
            box(name, at + Vector((0, 0, 0.9)), (w, d, 0.006), ang, M["zwart"], coll)
            box(name + " afzuigkap", local(at, ang, 0, 0.1, base + 1.55), (0.8, 0.4, 0.35), ang, M["zwart"], coll)
        elif kind == "spoelbak":
            box(name, at + Vector((0, 0, 0.9)), (w, d, 0.004), ang, M["metaal"], coll)
            cylinder(name + " kraan", local(at, ang, 0, d / 2 - 0.04, base + 0.9), 0.015, 0.3, M["metaal"], coll)
        elif kind == "hoge kast":
            box(name, at, (w, d, 2.2), ang, M["keuken"], coll)
        elif kind == "cv-ketel":
            box(name, at + Vector((0, 0, 1.0)), (w, d, 0.73), ang, M["sanitair"], coll)
        elif kind == "radiator":
            box(name, at + Vector((0, 0, 0.3)), (w, d, 0.9), ang, M["metaal"], coll)
        elif kind == "toilet":
            # het symbool staat met de achterkant naar +v (tegen de muur)
            rounded(name + " pot", local(at, ang, 0, -0.04, base), (0.36, 0.5, 0.4), ang, M["sanitair"], coll, 0.12)
            rounded(name + " bril", local(at, ang, 0, -0.06, base + 0.4), (0.37, 0.46, 0.03), ang, M["sanitair"], coll, 0.12)
            rounded(name + " reservoir", local(at, ang, 0, d / 2 - 0.08, base + 0.4), (0.38, 0.16, 0.42), ang, M["sanitair"], coll, 0.03)
        elif kind == "bad":
            rounded(name, at, (w, d, 0.56), ang, M["sanitair"], coll, 0.04)
            box(name + " kuip", at + Vector((0, 0, 0.555)), (w - 0.14, d - 0.14, 0.01), ang, M["naad"], coll)
            cylinder(name + " kraan", local(at, ang, -w / 2 + 0.12, 0, base + 0.56), 0.015, 0.25, M["metaal"], coll)
        elif kind in ("wastafel", "fontein"):
            box(name + " meubel", at + Vector((0, 0, 0.45)), (w, d, 0.4), ang, M["eiken"], coll)
            rounded(name + " bak", at + Vector((0, 0, 0.85)), (w, d, 0.05), ang, M["sanitair"], coll, 0.02)
            cylinder(name + " kraan", local(at, ang, 0, d / 2 - 0.05, base + 0.9), 0.012, 0.2, M["metaal"], coll)
        elif kind == "wasmachine":
            box(name, at, (w, d, 0.85), ang, M["sanitair"], coll)
        elif kind == "bureau":
            box(name + " blad", at + Vector((0, 0, 0.72)), (w, d, 0.03), ang, M["eiken"], coll)
            for sx in (-1, 1):
                box(name + f" poot {sx}", local(at, ang, sx * (w / 2 - 0.03), 0, base), (0.04, d - 0.06, 0.72), ang, M["zwart"], coll)


# ---------------------------------------------------------------- styling (niet in de tekening)

def table(name, at, ang, M, coll, w, d, h, round_top=False, wood="eiken"):
    if round_top:
        cylinder(name + " blad", at + Vector((0, 0, h - 0.03)), w / 2, 0.03, M[wood], coll, 48)
        cylinder(name + " voet", at, 0.05, h - 0.03, M["zwart"], coll)
        return
    box(name + " blad", at + Vector((0, 0, h - 0.04)), (w, d, 0.04), ang, M[wood], coll)
    for sx in (-1, 1):
        for sy in (-1, 1):
            box(name + " poot", local(at, ang, sx * (w / 2 - 0.06), sy * (d / 2 - 0.06), at.z), (0.05, 0.05, h - 0.04), ang, M["zwart"], coll)


def bed(name, at, ang, M, coll, w=1.8, l=2.1):
    box(name + " frame", local(at, ang, 0, 0, at.z), (w, l, 0.35), ang, M["eiken"], coll)
    box(name + " matras", local(at, ang, 0, 0.02, at.z + 0.35), (w - 0.04, l - 0.08, 0.2), ang, M["linnen"], coll)
    box(name + " hoofdbord", local(at, ang, 0, -l / 2 + 0.04, at.z), (w + 0.1, 0.08, 1.05), ang, M["stof"], coll)
    for s in (-1, 1):
        box(name + f" kussen {s}", local(at, ang, s * w / 4, -l / 2 + 0.3, at.z + 0.55), (w / 2 - 0.1, 0.4, 0.12), ang, M["linnen"], coll)
        box(name + f" nachtkastje {s}", local(at, ang, s * (w / 2 + 0.3), -l / 2 + 0.25, at.z), (0.45, 0.4, 0.5), ang, M["eiken"], coll)


def leafy(ob, strength):
    tex = bpy.data.textures.get("bladeren") or bpy.data.textures.new("bladeren", "CLOUDS")
    tex.noise_scale = 0.35
    disp = ob.modifiers.new("bladeren", "DISPLACE")
    disp.texture = tex
    disp.strength = strength
    for p in ob.data.polygons:
        p.use_smooth = True


def plant(name, at, M, coll, h=1.3):
    if h < .6:
        cylinder(name+" pot",at,.087,.116,M["riet"],coll)
        for k in range(12):
            a=k*math.tau/12
            ob=cone(name+" blad",at+Vector((0,0,.104)),.037,.005,(h-.105)*(.77+.21*(k%2)),M["groen"],coll,8)
            ob.rotation_euler=(.78*math.sin(a),.78*math.cos(a),0)
        return
    cylinder(name + " pot", at, 0.18, 0.4, M["pot"], coll)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=0.38, location=(at.x, at.y, at.z + 0.4 + h / 2))
    ob = bpy.context.active_object
    leafy(ob, 0.12)
    ob.name = name + " blad"
    ob.scale.z = h / 0.76
    ob.data.materials.append(M["groen"])
    for c in ob.users_collection:
        c.objects.unlink(ob)
    coll.objects.link(ob)


def pebble_table(name, at, ang, M, coll, w=1.15, d=0.8, h=0.42):
    """Walnoten salontafel in afgeronde driehoeksvorm (kiezel) met drie schuine, taps toelopende poten."""
    pts = []
    for k in range(64):
        t = 2 * math.pi * k / 64
        # afgeronde driehoek: cirkel met een derde harmonische
        r = 1 + 0.14 * math.cos(3 * t)
        pts.append(local(at, ang, w / 2 * r * math.cos(t), d / 2 * r * math.sin(t)))
    top = slab(name + " blad", [Vector((p.x, p.y)) for p in pts], at.z + h - 0.035, at.z + h, M["walnoot"], coll)
    bev = top.modifiers.new("rond", "BEVEL")
    bev.width = 0.012
    bev.segments = 3
    for k in range(3):
        t = 2 * math.pi * k / 3
        p = local(at, ang, w / 2 * 0.62 * math.cos(t), d / 2 * 0.62 * math.sin(t), at.z)
        leg = cylinder(name + f" poot {k}", p, 0.018, h - 0.035, M["walnoot"], coll, 12)
        leg.rotation_euler = (math.radians(8) * math.sin(t + ang), -math.radians(8) * math.cos(t + ang), 0)


def tv_meubel(at, ang, M, coll, w=1.8, d=0.42):
    """Walnoten TV-meubel: open vakken links, twee geribbelde deuren rechts, schuine poten.

    Lokaal: u langs het meubel, v naar voren (de kant waar je naar kijkt).
    """
    wood, z0, hb = M["walnoot"], at.z + 0.14, 0.4
    box("tv-meubel kast", local(at, ang, 0, 0, z0), (w, d, hb), ang, wood, coll)
    box("tv-meubel blad", local(at, ang, 0, 0, z0 + hb), (w + 0.03, d + 0.02, 0.025), ang, wood, coll)
    # open vakken links: uitsparing met een tussenplank
    box("tv-meubel vak", local(at, ang, w / 2 - 0.33, d / 2 - 0.15, z0 + 0.03), (0.6, 0.3, hb - 0.06), ang, M["zwart"], coll)
    box("tv-meubel plank", local(at, ang, w / 2 - 0.33, d / 2 - 0.15, z0 + 0.2), (0.6, 0.3, 0.02), ang, wood, coll)
    # deuren met verticale ribbels
    for k in range(2):
        u0 = -w / 2 + 0.02 + k * (w - 0.7) / 2
        dw = (w - 0.7) / 2
        for r in range(int(dw / 0.025)):
            box("tv-meubel ribbel", local(at, ang, u0 + 0.0125 + r * 0.025, d / 2 + 0.004, z0 + 0.03), (0.018, 0.008, hb - 0.06), ang, wood, coll)
    for su in (-1, 1):
        for sv in (-1, 1):
            leg = box("tv-meubel poot", local(at, ang, su * (w / 2 - 0.12), sv * (d / 2 - 0.08), at.z), (0.045, 0.045, 0.15), ang, wood, coll)
            leg.rotation_euler.x = sv * math.radians(10)
    # TV (55 inch) op een gebogen voet, met twee zwarte speakers
    top = z0 + hb + 0.025
    box("tv voet", local(at, ang, 0, 0.02, top), (0.7, 0.2, 0.012), ang, M["zwart"], coll)
    box("tv", local(at, ang, 0, -0.04, top + 0.06), (1.23, 0.04, 0.72), ang, M["zwart"], coll)
    box("tv scherm", local(at, ang, 0, -0.019, top + 0.075), (1.2, 0.002, 0.69), ang, M["scherm"], coll)
    for su in (-1, 1):
        cylinder(f"speaker {su}", local(at, ang, su * 0.78, 0, top), 0.045, 0.34, M["zwart"], coll, 16)


def strelitzia(name, at, M, coll):
    """Paradijsvogelplant in een rieten mand: grote, schuin omhoog staande bladeren."""
    cylinder(name + " mand", at, 0.2, 0.36, M["riet"], coll, 24)
    import random
    rnd = random.Random(7)
    for k in range(9):
        a = rnd.uniform(0, 2 * math.pi)
        tilt = rnd.uniform(10, 35)
        hgt = rnd.uniform(1.0, 1.6)
        stem = cylinder(f"{name} steel {k}", at + Vector((0, 0, 0.3)), 0.008, hgt, M["groen"], coll, 6)
        stem.rotation_euler = (math.radians(tilt) * math.cos(a), math.radians(tilt) * math.sin(a), 0)
        ti = math.radians(tilt)
        tip = at + Vector((math.sin(ti) * math.sin(a) * hgt, -math.sin(ti) * math.cos(a) * hgt, 0.3 + hgt * math.cos(ti)))
        bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=0.5, location=tip)
        leafo = bpy.context.active_object
        leafo.name = f"{name} blad {k}"
        leafo.scale = (0.03, 0.17, 0.45)
        leafo.rotation_euler = (math.radians(tilt) * math.cos(a), math.radians(tilt) * math.sin(a), a)
        leafo.data.materials.append(M["groen"])
        for p in leafo.data.polygons:
            p.use_smooth = True
        for c in leafo.users_collection:
            c.objects.unlink(leafo)
        coll.objects.link(leafo)


def cone(name, center, r1, r2, h, mat, coll, segs=32):
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=False, segments=segs, radius1=r1, radius2=r2, depth=h)
    bmesh.ops.translate(bm, verts=bm.verts[:], vec=(0, 0, h / 2))
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    ob.location = center
    me.materials.append(mat)
    for f in me.polygons:
        f.use_smooth = True
    coll.objects.link(ob)
    return ob


def point_light(name, loc, energy, coll, color=(1.0, 0.78, 0.55), size=0.04):
    li = bpy.data.lights.new(name, "POINT")
    li.energy = energy
    li.color = color
    li.shadow_soft_size = size
    ob = bpy.data.objects.new(name, li)
    ob.location = loc
    coll.objects.link(ob)
    return ob


def pendant(name, xy, ceiling, M, coll, drop=0.9):
    """Hanglamp: snoer, open kap in messing, warm licht eronder."""
    z = ceiling - drop
    cylinder(name + " snoer", Vector((xy.x, xy.y, z + 0.2)), 0.004, drop - 0.2, M["zwart"], coll, 6)
    cone(name + " kap", Vector((xy.x, xy.y, z)), 0.24, 0.05, 0.2, M["messing"], coll)
    bpy.ops.mesh.primitive_uv_sphere_add(segments=16, ring_count=8, radius=0.05, location=(xy.x, xy.y, z + 0.06))
    bulb = bpy.context.active_object
    bulb.name = name + " lamp"
    bulb.data.materials.append(M["gloei"])
    for c in bulb.users_collection:
        c.objects.unlink(bulb)
    coll.objects.link(bulb)
    point_light(name + " licht", Vector((xy.x, xy.y, z - 0.02)), 60, coll)


def floor_lamp(name, at, M, coll, h=1.55):
    cylinder(name + " voet", at, 0.16, 0.02, M["zwart"], coll, 24)
    cylinder(name + " stang", at, 0.012, h, M["messing"], coll, 8)
    cone(name + " kap", at + Vector((0, 0, h - 0.12)), 0.22, 0.18, 0.3, M["lampkap"], coll)
    point_light(name + " licht", at + Vector((0, 0, h)), 45, coll, size=0.1)


def wall_light(name, at, ang, M, coll):
    box(name, local(at, ang, 0, 0.04, at.z), (0.12, 0.08, 0.2), ang, M["messing"], coll)
    box(name + " glas", local(at, ang, 0, 0.085, at.z + 0.03), (0.1, 0.01, 0.14), ang, M["gloei"], coll)
    point_light(name + " licht", local(at, ang, 0, 0.2, at.z + 0.1), 25, coll)


def frame(name, at, ang, w, h, art, M, coll):
    """Ingelijste print aan de muur; at is het midden-onder van de lijst, tegen de muur."""
    box(name + " lijst", local(at, ang, 0, 0.015, at.z), (w, 0.03, h), ang, M["zwart"], coll)
    box(name + " passe-partout", local(at, ang, 0, 0.031, at.z + 0.03), (w - 0.06, 0.004, h - 0.06), ang, M["papier"], coll)
    box(name + " print", local(at, ang, 0, 0.034, at.z + 0.09), (w - 0.18, 0.004, h - 0.18), ang, art, coll)


def wardrobe(name, at, ang, w, M, coll, d=0.6, h=2.2):
    box(name, local(at, ang, 0, 0, at.z), (w, d, h), ang, M["kastwit"], coll)
    n = max(2, round(w / 0.5))
    for k in range(1, n):
        u = -w / 2 + k * w / n
        box(name + " naad", local(at, ang, u, d / 2 + 0.001, at.z + 0.02), (0.004, 0.004, h - 0.04), ang, M["naad"], coll)
    for k in range(n):
        u = -w / 2 + (k + 0.5) * w / n + (0.18 if k % 2 == 0 else -0.18) * w / n
        box(name + " greep", local(at, ang, u, d / 2 + 0.012, at.z + 0.95), (0.015, 0.02, 0.35), ang, M["messing"], coll)


def armchair(name, at, ang, mat, M, coll):
    rounded(name + " zit", local(at, ang, 0, 0.03, at.z + 0.2), (0.62, 0.62, 0.22), ang, mat, coll, 0.06)
    rounded(name + " rug", local(at, ang, 0, -0.3, at.z + 0.2), (0.72, 0.16, 0.62), ang, mat, coll, 0.07)
    for s in (-1, 1):
        rounded(name + " arm", local(at, ang, s * 0.33, 0, at.z + 0.2), (0.12, 0.72, 0.38), ang, mat, coll, 0.05)
        for v in (-0.28, 0.28):
            box(name + " poot", local(at, ang, s * 0.3, v, at.z), (0.035, 0.035, 0.2), ang, M["walnoot"], coll)


def sofabed(name, at, ang, M, coll, w=2.0, d=0.95):
    stof = M["slaapbank"]
    rounded(name + " zit", local(at, ang, 0, 0.05, at.z + 0.15), (w - 0.2, d - 0.1, 0.3), ang, stof, coll, 0.05)
    rounded(name + " rug", local(at, ang, 0, -d / 2 + 0.1, at.z + 0.15), (w, 0.2, 0.7), ang, stof, coll, 0.05)
    for s in (-1, 1):
        rounded(name + " arm", local(at, ang, s * (w / 2 - 0.08), 0, at.z + 0.15), (0.16, d, 0.5), ang, stof, coll, 0.05)
        rounded(name + f" kussen {s}", local(at, ang, s * 0.45, -d / 2 + 0.28, at.z + 0.45), (0.45, 0.14, 0.42), ang, M["regalo"], coll, 0.06)
    box(name + " plint", local(at, ang, 0, 0, at.z), (w - 0.1, d - 0.15, 0.15), ang, M["zwart"], coll)


def office(name, at, ang, M, coll):
    """Bureau 1,6 m met twee schermen, bureaulamp en bureaustoel; at = midden van het bureau, v = kant van de stoel."""
    box(name + " blad", local(at, ang, 0, 0, at.z + 0.72), (1.6, 0.75, 0.035), ang, M["walnoot"], coll)
    for s in (-1, 1):
        box(name + " poot", local(at, ang, s * 0.75, 0, at.z), (0.05, 0.65, 0.72), ang, M["zwart"], coll)
        scr = box(name + f" scherm {s}", local(at, ang, s * 0.31, -0.2, at.z + 0.86), (0.6, 0.025, 0.36), ang + s * math.radians(-12), M["zwart"], coll)
        box(name + f" beeld {s}", local(at, ang, s * 0.31, -0.186, at.z + 0.875), (0.58, 0.002, 0.33), ang + s * math.radians(-12), M["scherm"], coll)
        box(name + f" schermvoet {s}", local(at, ang, s * 0.31, -0.22, at.z + 0.755), (0.05, 0.05, 0.12), ang, M["zwart"], coll)
    box(name + " toetsenbord", local(at, ang, 0, 0.08, at.z + 0.755), (0.44, 0.14, 0.02), ang, M["zwart"], coll)
    # bureaustoel
    c = local(at, ang, 0, 0.62, at.z)
    cylinder(name + " stoelvoet", c, 0.3, 0.05, M["zwart"], coll, 5)
    cylinder(name + " stoelkolom", c, 0.03, 0.45, M["metaal"], coll, 12)
    rounded(name + " zitting", local(at, ang, 0, 0.62, at.z + 0.45), (0.5, 0.5, 0.08), ang, M["zwart"], coll, 0.03)
    rounded(name + " rugleuning", local(at, ang, 0, 0.88, at.z + 0.55), (0.48, 0.07, 0.6), ang, M["zwart"], coll, 0.03)


def shelves(name, at, ang, w, M, coll, d=0.32, h=2.0, n=5, books=True):
    import random
    rnd = random.Random(len(name))
    for s in (-1, 1):
        box(name + " zijkant", local(at, ang, s * (w / 2 - 0.01), 0, at.z), (0.02, d, h), ang, M["walnoot"], coll)
    for k in range(n + 1):
        z = at.z + k * (h - 0.02) / n
        box(name + " plank", local(at, ang, 0, 0, z), (w, d, 0.02), ang, M["walnoot"], coll)
        if books and k < n:
            u = -w / 2 + 0.05
            while u < w / 2 - 0.15 and rnd.random() > 0.08:
                bw = rnd.uniform(0.02, 0.05)
                bh = rnd.uniform(0.18, min(0.3, (h - 0.02) / n - 0.04))
                box(name + " boek", local(at, ang, u + bw / 2, 0, z + 0.02), (bw, d * 0.8, bh), ang, M[rnd.choice(["boek1", "boek2", "boek3", "papier"])], coll)
                u += bw + 0.003
                if rnd.random() < 0.06:
                    u += 0.2


def stove(name, at, ang, M, coll, ceiling):
    """Houtkachel met brandend vuur achter het glas en een rookkanaal naar het plafond."""
    box(name, local(at, ang, 0, 0, at.z + 0.1), (0.5, 0.42, 0.85), ang, M["zwart"], coll)
    box(name + " glas", local(at, ang, 0, 0.212, at.z + 0.3), (0.36, 0.004, 0.36), ang, M["vuur"], coll)
    for s in (-1, 1):
        box(name + " poot", local(at, ang, s * 0.2, 0, at.z), (0.04, 0.3, 0.1), ang, M["zwart"], coll)
    cylinder(name + " pijp", local(at, ang, 0, -0.04, at.z + 0.95), 0.075, ceiling - at.z - 0.95, M["zwart"], coll)
    box(name + " vloerplaat", local(at, ang, 0, 0.15, at.z), (0.8, 0.85, 0.008), ang, M["leisteen"], coll)
    point_light(name + " vuurgloed", local(at, ang, 0, 0.3, at.z + 0.45), 25, coll, color=(1.0, 0.45, 0.15), size=0.15)


def skin(name, x0, y0, x1, y1, z0, z1, mat, coll, base=0.0, t=0.02):
    """Afwerklaag tegen een muur (verf, lambrisering of nieuwe wand), van punt tot punt in plattegrond-cm."""
    a, b = P(x0, y0), P(x1, y1)
    ang = math.atan2(b.y - a.y, b.x - a.x)
    c = (a + b) / 2
    return box(name, Vector((c.x, c.y, base + z0)), ((b - a).length, t, z1 - z0), ang, mat, coll)


def add_opening(ds, x, y, width, kind, refid):
    """Voegt een deur of raam toe aan de muur die het dichtst bij punt (x, y) ligt (plattegrond-cm)."""
    best = None
    for w in ds["walls"]:
        ax, ay, bx, by = w["a"]["x"], w["a"]["y"], w["b"]["x"], w["b"]["y"]
        L2 = (bx - ax) ** 2 + (by - ay) ** 2
        if L2 == 0:
            continue
        t = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L2
        if not 0.1 < t < 0.9:
            continue
        d = math.hypot(ax + t * (bx - ax) - x, ay + t * (by - ay) - y)
        if best is None or d < best[0]:
            best = (d, w, t)
    best[1]["openings"].append({"type": kind, "refid": refid, "t": best[2], "width": width, "z": 0, "z_height": 220})


def garden_chair(name, at, ang, M, coll):
    box(name + " zitting", local(at, ang, 0, 0, at.z + 0.42), (0.5, 0.5, 0.04), ang, M["teak"], coll)
    box(name + " rug", local(at, ang, 0, -0.23, at.z + 0.46), (0.5, 0.04, 0.4), ang, M["teak"], coll)
    for su in (-1, 1):
        for sv in (-1, 1):
            box(name + " poot", local(at, ang, su * 0.22, sv * 0.22, at.z), (0.025, 0.025, 0.42), ang, M["zwart"], coll)


def lounge(name, at, ang, w, M, coll, d=0.85):
    stof = M["buitenstof"]
    box(name + " frame", local(at, ang, 0, 0, at.z), (w, d, 0.3), ang, M["teak"], coll)
    rounded(name + " zitkussen", local(at, ang, 0, 0.05, at.z + 0.3), (w - 0.04, d - 0.12, 0.14), ang, stof, coll, 0.05)
    rounded(name + " rugkussen", local(at, ang, 0, -d / 2 + 0.12, at.z + 0.42), (w - 0.06, 0.2, 0.42), ang, stof, coll, 0.07)


def planter(name, at, ang, w, M, coll):
    box(name, local(at, ang, 0, 0, at.z), (w, 0.45, 0.55), ang, M["cortenstaal"], coll)
    n = max(2, int(w / 0.45))
    for k in range(n):
        u = -w / 2 + (k + 0.5) * w / n
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3, radius=0.3, location=tuple(local(at, ang, u, 0, at.z + 0.75)))
        ob = bpy.context.active_object
        ob.name = name + f" struik {k}"
        ob.scale = (1.0, 0.8, 0.9 + 0.3 * (k % 2))
        leafy(ob, 0.1)
        ob.data.materials.append(M["groen"])
        for c in ob.users_collection:
            c.objects.unlink(ob)
        coll.objects.link(ob)


def stem(name, a, b, r, mat, coll):
    v=Vector(b)-Vector(a)
    ob=cylinder(name, a, r, v.length, mat, coll, 10)
    ob.rotation_euler=v.to_track_quat('Z','Y').to_euler()


def foliage(name,x,y,z,h,M,coll):
    """Tapered ceramic planter and arched, folded strelitzia leaves."""
    r=min(.225,h*.146)
    cone(name+' pot',(x,y,z),r*.78,r,h*.235,M['pot'],coll)
    cylinder(name+' aarde',(x,y,z+h*.22),r*.98,.015,M['noten'],coll)
    for i in range(13):
        a=i*2.399
        u=Vector((math.cos(a),math.sin(a),0))
        v=Vector((-u.y,u.x,0))
        t=i/12
        foot=Vector((x,y,z+h*.222))+u*r*.27
        base=foot+u*(.055+.064*(1-t))*h+Vector((0,0,(.19+.23*t)*h))
        stem(name+' steel',foot,base,.006,M['groen'],coll)
        points=[];faces=[]
        for j in range(11):
            s=j/10
            width=.061*h*(.012+math.sin(math.pi*s)**.67)
            mid=base+u*h*s*(.21-.14*t)+Vector((0,0,h*(s*(.035+.31*t)+.088*math.sin(math.pi*s))))
            for k in (-1,0,1):
                points.append(mid+v*width*k+Vector((0,0,abs(k)*width*.36)))
            if j:
                for k in (3*j,3*j+1):faces.append((k-3,k-2,k+1,k))
        me=bpy.data.meshes.new(name)
        me.from_pydata(points,[],faces)
        me.materials.append(M['groen'] if i%3 else M['olijf'])
        coll.objects.link(bpy.data.objects.new(name+' blad',me))


def dining(M,coll):
    oak=principled("naturel eiken",(.60,.372,.178),.47)
    pts=[]
    for i in range(160):
        t=i*math.tau/160
        x=math.cos(t)
        y=math.sin(t)*(.48+.37*x*x+.085*math.cos(3*math.pi*x+.45*math.sin(t)))
        pts.append(Vector((5.65+1.30*x,9.28+y)))
    top=slab('eettafel golfblad',pts,.714,.76,oak,coll)
    edge=top.modifiers.new('zachte rand','BEVEL');edge.width=.019;edge.segments=4
    for x in (4.99,6.31):
        cylinder('eettafel voet',(x,9.28,0),.216,.715,oak,coll,48)
        for i in range(40):
            a=i*math.tau/40
            cylinder('eettafel rib',(x+.214*math.cos(a),9.28+.214*math.sin(a),0),.013,.71,oak,coll,8)
    for k,dx in enumerate((-.96,-.32,.32,.96)):
        for side in (-1,1):
            domaso('domaso '+str(k+(4 if side>0 else 0)),Vector((5.65+dx,9.28+side*.798,0)),math.pi if side>0 else 0,M,coll)
    # Ribbed linen pendant with a scalloped outline.
    stem('hanglamp snoer',(5.65,9.28,2.025),(5.65,9.28,2.59),.009,M['zwart'],coll)
    pts=[];faces=[]
    for j,r in enumerate((.219,.334,.376,.365,.316,.25,.178,.099,.037)):
        for k in range(96):
            a=k*math.tau/96
            radius=r*(1-.043*math.cos(12*a))
            pts.append((5.65+radius*math.cos(a),9.28+radius*math.sin(a),1.52+j*.065))
            if j:
                i=(j-1)*96+k;n=(j-1)*96+(k+1)%96
                faces.append((i,n,n+96,i+96))
    me=bpy.data.meshes.new('linnen');me.from_pydata(pts,[],faces)
    me.materials.append(M['linnen']);coll.objects.link(bpy.data.objects.new('hanglamp linnen',me))
    point_light('pendant licht',Vector((5.65,9.28,1.53)),22,coll)
    # Deep swivel chair and matching footrest, facing diagonally into the room.
    at=Vector((8.34,8.48,0));ang=1.09
    cloth=fabric('boucle room',(.73,.61,.45),320)
    def soft(title,u,v,z,w,d,h,col=cloth):
        rounded('leesfauteuil '+title,local(at,ang,u,v,z),(w,d,h),ang,col,coll,.122)
    for v,r in [(0,.33),(.99,.215)]:
        cylinder('leesfauteuil voet',local(at,ang,0,v,0),r,.043,M['noten'],coll)
        cylinder('leesfauteuil as',local(at,ang,0,v,0),.064,.24,M['zwart'],coll)
    soft('kuip',0,0,.196,1.06,1.01,.209)
    soft('zit',0,.097,.325,.85,.82,.16)
    soft('rug',0,-.371,.332,1.02,.31,.802)
    soft('hoofd',0,-.191,.89,.73,.182,.237)
    for side in [-1,1]:soft('arm',side*.456,.026,.354,.211,.92,.324)
    soft('lende',0,-.10,.473,.52,.196,.262,M['olijf'])
    soft('poef',0,.99,.188,.71,.492,.229)
    floor_lamp("leeslamp",Vector((8.89,7.63,0)),M,coll,1.52)
    foliage('plant hoek',8.16,9.86,0,1.87,M,coll)
    foliage('plant eetkamer',3.65,10.48,0,1.34,M,coll)
    foliage('plant salon',4.66,4.76,0,1.77,M,coll)
    foliage('plant raam',5.38,4.44,0,.82,M,coll)


def terrace(M, coll):
    """Toekomstig dakterras op het hoofddak, boven de vierde verdieping (bovenste slaapkamer en overloop)."""
    z = ROOF_Z
    deck = [(0, -492), (941, -492), (941, 0), (0, 0)]
    slab("vlonder", [P(x, y) for x, y in deck], z + 0.02, z + 0.1, M["vlonder"], coll)
    z += 0.1
    # glazen balustrade rondom, 1 m hoog, net binnen de dakrand
    edges = [(8, -484, 8, -8), (8, -8, 933, -8), (933, -8, 933, -484), (933, -484, 8, -484)]
    for k, (x0, y0, x1, y1) in enumerate(edges):
        skin(f"balustrade glas {k}", x0, y0, x1, y1, 0, 1.0, M["glas"], coll, base=z, t=0.012)
        skin(f"balustrade leuning {k}", x0, y0, x1, y1, 1.0, 1.04, M["zwart"], coll, base=z, t=0.04)
    # Leave roof equipment and the route along the centre free.
    for x,y in [(8.85,3.82),(6.47,.53),(1.05,.69)]:
        foliage('terrasgroen',x,y,z,1.48,M,coll)
    for x,y in [(5.62,3.91),(9.05,3.91),(9.05,.34)]:
        cylinder('lichtsnoer mast',(x,y,z),.023,2.41,M['zwart'],coll)
    for x,y,dx,dy in [(5.62,3.91,3.43,0),(9.05,3.91,0,-3.57)]:
        last=(x,y,z+2.4)
        for k in range(1,17):
            t=k/16
            tip=(x+dx*t,y+dy*t,z+2.4-.26*math.sin(t*math.pi))
            stem('lichtsnoer kabel',last,tip,.008,M['zwart'],coll)
            if k%2:
                cylinder('lichtsnoer fitting',(tip[0],tip[1],tip[2]-.064),.019,.064,M['zwart'],coll)
                rounded('lichtsnoer bol',(tip[0],tip[1],tip[2]-.143),(.086,.086,.091),0,M['gloei'],coll,.042)
            last=tip
    for x,mat in [(6.70,M['olijf']),(7.96,M['regalo']),(8.30,M['olijf'])]:
        rounded('loungebank sierkussen',(x,.65,z+.44),(.33,.145,.32),0,mat,coll,.07)
    for i in range(3):
        cylinder('loungetafel kaars',(7.12+i*.118,1.86,z+.35),.043,.18-.043*i,M['linnen'],coll)
    foliage('terrasgroen',6.15,3.88,z,1.05,M,coll)
    # loungehoek aan de zonkant (boven de slaapkamer), eettafel met parasol in het midden
    lounge("loungebank lang", Vector((*P(744, -58), z)), 0, 2.4, M, coll)
    lounge("loungebank kort", Vector((*P(881, -223), z)), math.pi / 2, 1.8, M, coll)
    table("loungetafel", Vector((*P(720, -190), z)), 0, M, coll, 0.9, 0.9, 0.35, wood="teak")
    slab("buitenkleed", [P(560, -340), P(860, -340), P(860, -90), P(560, -90)], z, z + 0.008, M["kleed blok"], coll)
    table("tuintafel", Vector((*P(450, -250), z)), math.pi / 2, M, coll, 1.8, 0.9, 0.75, wood="teak")
    for k, dy in enumerate((-60, 0, 60)):
        garden_chair(f"tuinstoel {k}", Vector((*P(380, -250 + dy), z)), -math.pi / 2, M, coll)
        garden_chair(f"tuinstoel {k + 3}", Vector((*P(520, -250 + dy), z)), math.pi / 2, M, coll)
    cylinder("parasol voet", Vector((*P(450, -250), z)), 0.025, 2.3, M["teak"], coll, 12)
    cone("parasol doek", Vector((*P(450, -250), z + 2.05)), 1.4, 0.05, 0.4, M["buitenstof"], coll, 8)
    # plantenbakken langs de randen en een BBQ bij het luik
    planter("plantenbak achter", Vector((*P(607, -452), z)), math.pi, 1.8, M, coll)
    planter("plantenbak links", Vector((*P(32, -390), z)), -math.pi / 2, 1.2, M, coll)
    planter("plantenbak voor", Vector((*P(300, -32), z)), 0, 1.6, M, coll)
    cylinder("bbq ketel", Vector((*P(400, -440), z + 0.6)), 0.28, 0.3, M["zwart"], coll, 24)
    for k in range(3):
        a = 2 * math.pi * k / 3
        box("bbq poot", Vector((*P(400 + 18 * math.cos(a), -440 + 18 * math.sin(a)), z)), (0.03, 0.03, 0.62), a, M["zwart"], coll)
    for k, (x, y) in enumerate([(150, -480), (500, -12), (928, -100), (928, -400)]):
        point_light(f"terraslicht {k}", Vector((*P(x, y), z + 1.1)), 8, coll)


def steep_stair(name, x0, y0, x1, y1, z0, z1, M, coll, w=0.6, steps=13):
    """Steile trap (molenaarstrap) van (x0, y0) op vloerhoogte z0 naar (x1, y1) op hoogte z1, in plattegrond-cm."""
    a, b = P(x0, y0), P(x1, y1)
    run = (b - a).length
    ang = math.atan2(b.y - a.y, b.x - a.x)
    for k in range(steps):
        f = (k + 1) / (steps + 1)
        c = a.lerp(b, f)
        box(f"{name} trede {k}", Vector((c.x, c.y, z0 + f * (z1 - z0))), (0.2, w, 0.035), ang, M["eiken"], coll)
    rise = z1 - z0
    length = math.hypot(run, rise)
    pitch = math.atan2(rise, run)
    for s in (-1, 1):
        c = (a + b) / 2
        side = Vector((-math.sin(ang), math.cos(ang))) * s * (w / 2 + 0.02)
        sb = box(f"{name} boom", Vector((c.x + side.x, c.y + side.y, z0 + rise / 2)), (length, 0.035, 0.18), ang, M["eiken"], coll)
        sb.location.z -= 0.09
        sb.rotation_euler = (0, -pitch, ang)
        rail = box(f"{name} leuning", Vector((c.x + side.x, c.y + side.y, z0 + rise / 2 + 0.85)), (length, 0.03, 0.03), ang, M["zwart"], coll)
        rail.rotation_euler = (0, -pitch, ang)


def cut_hole(name, x0, y0, x1, y1, z0, z1, prefixes):
    """Zaagt een gat (trapgat, schacht) in alle vloer- en plafondplaten met een van de gegeven naamprefixen."""
    a, b = P(x0, y0), P(x1, y1)
    lo = Vector((min(a.x, b.x), min(a.y, b.y), z0))
    hi = Vector((max(a.x, b.x), max(a.y, b.y), z1))
    cutter = box(name, Vector(((lo.x + hi.x) / 2, (lo.y + hi.y) / 2, lo.z)), tuple(hi - lo), 0, bpy.data.materials[0],
                 bpy.context.scene.collection)
    cutter.hide_render = True
    cutter.display_type = "WIRE"
    for ob in list(bpy.data.objects):
        if ob.type != "MESH" or ob is cutter or not ob.name.startswith(prefixes):
            continue
        vs = [ob.matrix_world @ v.co for v in ob.data.vertices]
        if not vs:
            continue
        if (max(v.x for v in vs) < lo.x or min(v.x for v in vs) > hi.x or max(v.y for v in vs) < lo.y
                or min(v.y for v in vs) > hi.y or max(v.z for v in vs) < lo.z or min(v.z for v in vs) > hi.z):
            continue
        mod = ob.modifiers.new(name, "BOOLEAN")
        mod.operation = "DIFFERENCE"
        mod.solver = "EXACT"
        mod.object = cutter
    return cutter


def stairs_between_floors(M, coll3, coll4):
    """Vaste trap van de derde naar de vierde verdieping en de trapopgang vanaf de straat."""
    z4 = FLOORS["Vierde Verdieping"]
    # steile vaste trap: begint op de overloop van de derde (x 190) en komt boven uit bij x 60, recht boven de trapopgang
    steep_stair("vaste trap", 190, -191, 60, -191, 0.0, z4, M, coll3, w=0.8, steps=13)
    # borstwering rond het trapgat op de vierde verdieping (open aan de aankomstkant, x 55)
    for k, (x0, y0, x1, y1) in enumerate([(55, -239, 203, -239), (55, -143, 203, -143), (203, -239, 203, -143)]):
        skin(f"borstwering trapgat {k}", x0, y0, x1, y1, 0, 1.0, M["muur"], coll4, base=z4, t=0.06)
        skin(f"borstwering kap {k}", x0, y0, x1, y1, 1.0, 1.03, M["walnoot"], coll4, base=z4, t=0.09)
    # trapopgang vanaf de straat: daalt vanaf de overloop van de derde het trappenhuis in
    steep_stair("trapopgang", 52, -175, 52, -640, 0.0, -2.6, M, coll3, w=0.85, steps=14)
    skin("leuning trapopgang", 99, -322, 99, -172, 0.9, 0.94, M["walnoot"], coll3, t=0.05)
    for k in range(8):
        y = -322 + k * 150 / 7
        skin(f"spijl trapopgang {k}", 99, y - 1, 99, y + 1, 0, 0.9, M["zwart"], coll3, t=0.02)


def furnishing(M, c, upper):
    """Furniture dimensions in metres. Locally positive y points to the street corner."""
    sage = fabric("salie", (.20,.32,.24))
    flax = fabric("vlas", (.75,.61,.43))
    wool = [fabric("wol "+str(i), color, 75) for i,color in enumerate([
        (.62,.21,.115),(.94,.65,.27),(.40,.56,.48),(.82,.64,.59),
        (.84,.79,.64),(.18,.32,.38),(.39,.17,.19)])]
    dark, oak, walnut, brass = M["zwart"],M["eiken"],M["walnoot"],M["messing"]
    def cube(name,x,y,z,w,d,h,mat,r=0):
        pos=Vector((x,y,z+base))
        if r:
            ob=rounded(name,pos,(w,d,h),0,mat,coll,r)
            ob.modifiers[0].segments=3
            return ob
        return box(name,pos,(w,d,h),0,mat,coll)
    def rod(name,x,y,z,r,h,mat):
        return cylinder(name,Vector((x,y,z+base)),r,h,mat,coll,12)
    def yarn(name,x,y,z,mat,r=.066):
        me=bpy.data.meshes.new(name)
        bm=bmesh.new()
        bmesh.ops.create_uvsphere(bm,u_segments=12,v_segments=8,radius=r)
        bm.to_mesh(me)
        bm.free()
        ob=bpy.data.objects.new(name,me)
        coll.objects.link(ob)
        ob.location=(x,y,z+base)
        ob.scale=(1.16,1,1)
        ob.data.materials.append(mat)
        for p in me.polygons:
            p.use_smooth=True
    def tasklamp(name,x,y,z):
        rod(name,x,y,z,.089,.022,brass)
        rod(name,x,y,z+.022,.011,.43,brass)
        cone(name+" kap",Vector((x,y,base+z+.39)),.118,.062,.14,M["lampkap"],coll,24)
        point_light(name+" licht",Vector((x,y+.055,base+z+.37)),5,coll,size=.06)
    coll,base=c,0
    # Narrow hobby room. Keep the entrance free between x=2.09 and 2.99.
    cube("haaktafel blad",1.94,.435,.716,1.52,.55,.034,oak,.008)
    for x in [1.23,2.65]:
        cube("haaktafel zijpaneel",x,.435,0,.03,.50,.716,oak)
    cube("haaktafel laden",1.45,.435,.055,.39,.49,.65,M["kastwit"])
    for z in [.07,.28,.49]:
        cube("haaktafel lade",1.45,.69,z,.38,.023,.20,sage)
        cube("haaktafel greep",1.45,.712,z+.155,.12,.021,.012,brass)
    cube("haaktafel prikbord",1.94,.174,1.035,1.49,.045,.73,sage,.02)
    for i in range(13):
        for j in range(5):
            cube("haaktafel peg",1.29+i*.108,.204,1.16+j*.12,.016,.018,.016,oak)
    for i in range(2):
        cube("haaktafel plank",1.56+i*.72,.277,1.36+i*.16,.58,.18,.021,oak)
        for j in range(3):
            yarn("haaktafel garen",1.39+i*.72+j*.17,.28,1.45+i*.16,wool[2*i+j])
    tasklamp("haaktafel lamp",1.34,.40,.75)
    rod("haaktafel beker",2.5,.4,.75,.062,.107,flax)
    for i in range(6):
        hook=rod("haaktafel haaknaald",2.46+i*.015,.4,.78,.006,.173,wool[i])
        hook.rotation_euler.y=(i-2.5)*.084
    # Granny square work in progress on the table.
    for i in range(5):
        for j in range(3):
            x,y=1.82+.107*i,.323+.107*j
            for k,mat in enumerate([flax,wool[(i+j)%7],wool[(i+j+3)%7],flax]):
                size=.106-k*.025
                cube("haaktafel haakwerk",x,y,.751+k*.002,size,size,.002,mat)
    rounded("haakkruk zit",(1.918,1.01,.385),(.38,.38,.07),0,flax,c,.029)
    for x in [1.78,2.06]:
        for y in [.87,1.15]:
            rod("haakkruk poot",x,y,0,.019,.39,oak)
    armchair("haakstoel",Vector((.57,.79,0)),-math.pi/2,sage,M,c)
    cylinder("haakmand",Vector((1.22,1.06,0)),.146,.23,M["riet"],c)
    for i in range(3):
        yarn("haakmand garen",1.15+i*.073,1.03+.09*(i%2),.249,wool[(3*i)%7])
    # The wall at the right end has a recess at y=.31.
    for y in [.395,.765,1.135,1.505,1.875]:
        cube("garenkast staander",4.033,y,0,.32,.024,1.89,oak)
    for k in range(6):
        cube("garenkast plank",4.033,1.135,.069+k*.359,.325,1.48,.026,oak)
    for j in range(4):
        y=.58+j*.37
        cube("garenkast mand",4.032,y,.097,.3,.328,.295,M["riet"],.024)
        cube("garenkast etiket",3.88,y,.26,.008,.10,.043,M["papier"])
        for k in range(1,5):
            for t in range(4):
                yarn("garenkast wol",3.985,y+(.077 if t%2 else -.077),.17+k*.359+.143*(t//2),wool[(j*2+k+t//3)%7],.074)
    pendant("lamp atelier",P(287,-106),2.59,M,c,.49)
    # Two accessible rows plus an upholstered seat under the hooks.
    for y in [3.69,4.67]:
        cube("schoenenbank zijpaneel",3.02,y,0,.33,.024,.44,walnut)
    for z in [.035,.227,.416]:
        cube("schoenenbank plank",3.02,4.18,z,.33,.96,.024,walnut)
    cube("schoenenbank kussen",3.016,4.18,.44,.337,1.005,.046,sage,.02)
    for i in range(6):
        for j in [-1,1]:
            y=3.864+i%3*.315+j*.061
            z=.06+.192*(i//3)
            cube("schoenenbank zool",3.015,y,z,.273,.099,.022,M["kastwit"],.01)
            cube("schoenenbank schoen",3.015,y,z+.021,.267,.098,.064,[M["leer"],dark,flax][i%3],.029)
            cube("schoenenbank hiel",3.088,y,z+.066,.119,.099,.057,[M["leer"],dark,flax][i%3],.025)
    coll,base=upper,FLOORS["Vierde Verdieping"]
    carpet=fabric("tapijt kiezel",(.44,.38,.30),470)
    cube("tapijt kantoor",6.225,1.81,.001,4.45,3.32,.011,carpet)
    base+=.012
    cube("bureau werkblad",6.085,.555,.714,3,.75,.036,walnut,.008)
    for x in [4.67,5.72,7.50]:
        cube("bureau steun",x,.555,0,.045,.69,.714,dark)
    for i,x in enumerate([5.195,6.245]):
        name="werkstoel"+str(i+1)
        # One 34-inch 21:9 panel per seat.
        cube("bureau voet",x,.39,.75,.276,.19,.014,dark)
        cube("bureau arm",x,.35,.76,.048,.045,.38,dark)
        cube("bureau monitor",x,.391,.872,.81,.048,.353,dark,.009)
        cube("bureau display",x,.417,.884,.794,.006,.331,M["scherm"])
        cube("bureau toetsenbord",x,.721,.75,.435,.141,.02,M["metaal"],.006)
        for row in range(4):
            cube("bureau toetsen",x,.669+row*.033,.77,.415,.024,.005,dark)
        cube("bureau muis",x+.326,.716,.75,.061,.103,.036,dark,.017)
        rod(name+" gasveer",x,1.322,.064,.036,.38,dark)
        for k in range(5):
            a=k*math.tau/5
            leg=cube(name+" spaak",x+.139*math.cos(a),1.322+.139*math.sin(a),.059,.282,.028,.027,dark)
            leg.rotation_euler.z=a
            rod(name+" wiel",x+.27*math.cos(a),1.322+.27*math.sin(a),0,.032,.06,dark)
        cube(name+" zit",x,1.322,.409,.506,.49,.079,sage,.038)
        cube(name+" rug",x,1.56,.482,.49,.086,.664,sage,.041)
        for side in (-1,1):
            cube(name+" steun",x+side*.27,1.36,.448,.025,.036,.222,dark)
            cube(name+" arm",x+side*.27,1.32,.655,.053,.28,.026,dark,.012)
    tasklamp("bureau lamp",5.72,.399,.75)
    cube("bureau wandplank",6.085,.28,1.60,2.99,.23,.034,walnut)
    for k in range(9):
        cube("bureau boek",4.8+.047*k,.29,1.635,.044,.18,.19+.024*(k%4),wool[k%7])
    plant("bureau groen",Vector((7.22,.28,base+1.635)),M,coll,.40)
    # Keep the 3 m desk and two chairs clear of the vertical double bed.
    for o in coll.objects:
        if o.name.startswith(("bureau ","werkstoel")):o.location.x-=.495
    cube("logeerbed ombouw",7.06,2.345,.041,1.48,2.09,.30,oak,.022)
    cube("logeerbed matras",7.06,2.345,.341,1.4,2,.16,M["linnen"],.047)
    cube("logeerbed dekbed",7.06,2.205,.49,1.43,1.76,.092,flax,.043)
    cube("logeerbed hoofdbord",7.06,3.396,0,1.48,.082,.92,sage,.027)
    for x in [6.71,7.41]:
        cube("logeerbed kussen",x,3.09,.51,.635,.46,.15,M["linnen"],.069)
    cube("logeerbed plaid",7.06,1.64,.58,1.45,.412,.025,wool[0],.011)
    for i in range(6):
        cube("logeerbed streep",7.06,1.485+i*.055,.606,1.44,.012,.003,flax)
    for i in range(3):
        frame("kunst logeerbed",Vector((6.49+i*.57,3.445,base+1.17)),math.pi,.46,.69,wool[[0,2,1][i]],M,coll)
    foliage("plant logeerkamer",7.84,.56,base,1.44,M,coll)
    pendant("lamp kantoor",P(620,-203),2.61+base,M,coll,.48)


def remodel(M, coll, coll4):
    """Fixed cabinetry, tiling options and independent renovation overlays."""
    wine=principled("bordeaux",(.128,.025,.026),.58)
    enamel=principled("airco wit",(.91,.892,.85),.29)
    frame_m=principled("brons",(.054,.034,.023),.27,.55)
    dark=M["zwart"]
    def block(n,x,y,z,w,d,h,mat=wine):
        return box(n,Vector((x,y,z)),(w,d,h),0,mat,coll)

    # Floorplanner wall 41 marks the low cabinet. Its rear wall is at y=3.63.
    block("vakkenwand rug",5.162,3.644,0,2.38,.023,2.59)
    block("vakkenwand boezem",6.895,3.974,0,1.083,.022,2.59)
    block("vakkenwand raamzijde",8.13,3.639,0,1.38,.016,2.59)
    block("vakkenwand flank",7.447,3.80,0,.022,.365,2.59)
    block("vakkenwand romp",5.163,3.794,0,2.37,.278,.931)
    block("vakkenwand blad",5.163,3.809,.96,2.38,.34,.04)
    for k in range(4):
        x=4.277+k*.591
        block("vakkenwand deur",x,3.951,.085,.582,.033,.868)
        block("vakkenwand greep",x+(.24 if k%2==0 else -.24),3.983,.834,.015,.025,.09,M["messing"])
    for z in [1.50,2.03]:
        for x,w in [(4.28,.595),(5.16,1.023),(6.05,.598)]:
            block("vakkenwand horizontaal",x,3.80,z,w,.295,.052)
    for x in [4.545,5.78]:
        for z in [1.,2.08]:
            block("vakkenwand stijl",x,3.80,z,.055,.295,.51)
    block("vakkenwand midden",5.16,3.80,1.55,.055,.295,.48)
    for x in [4.13,5.47,6.01]:
        for j in range(5):
            block("vakkenwand boek",x+.052*j,3.80,1,.048,.155,.20+.031*(j%3),M[["boek1","boek2","boek3","linnen"][j%4]])
    for x in [4.23,4.90,5.44,6.09]:
        cylinder("vakkenwand vaasje",(x,3.8,1.552),.06,.126,M["messing"],coll)
    # Clock, face, indices and hands oriented toward the room.
    for y,r,mat in [(3.739,.224,dark),(3.75,.209,M["papier"])]:
        ob=cylinder("vakkenwand klok",(5.16,y,2.325),r,.019,mat,coll,48)
        ob.rotation_euler.x=math.pi/2
    for j in range(12):
        a=j*math.pi/6
        ob=block("vakkenwand uur",5.16+.175*math.sin(a),3.754,2.31+.175*math.cos(a),.008,.006,.03,dark)
        ob.rotation_euler.y=a
    for a,h in [(0,.154),(.95,.105)]:
        ob=block("vakkenwand wijzer",5.16,3.761,2.325,.012,.007,h,dark)
        ob.rotation_euler.y=a
    frame("portret",Vector((6.901,3.99,1.13)),0,.62,1.01,M["kunst1"],M,coll)
    for n,x,y,z,collection in [('woonkamer',8.10,3.651,2.058,coll),
                                ('slaapkamer',7.97,.185,2.079,coll),
                                ('kantoor',7.95,.162,4.858,coll4)]:
        rounded('airco '+n,(x,y+.108,z),(.842,.216,.294),0,enamel,collection,.034)
        box('airco '+n+' rooster',(x,y+.213,z+.048),(.756,.012,.032),0,M["naad"],collection)
        box('airco '+n+' klep',(x,y+.227,z+.043),(.758,.031,.011),0,enamel,collection)
    # Long opening between the hall projection and the fixed TV wall.
    for j in range(4):
        x=3.976+(j+.5)*.824
        y=7.19+(.032 if j in (0,3) else -.032)
        name='pui'+str(j)+' '
        block(name+'glas',x,y,.04,.79,.011,2.42,M["glas"])
        for dx in [-.401,.401]:
            block(name+'stijl',x+dx,y,0,.027,.039,2.49,frame_m)
        for z in [.015,.873,2.43]:
            block(name+'regel',x,y,z,.80,.034,.029,frame_m)
        if j in (1,2):
            block(name+'greep',x+(.33 if j==1 else -.33),y-.047,.92,.019,.04,.33,frame_m)
    block("pui rail",5.624,7.19,2.479,3.30,.117,.06,frame_m)
    block("pui bovenlicht",5.624,7.19,2.539,3.30,.117,.111,M['muur'])
    # Continuous oak infill over the former partition and shaft.
    block('plan vloer',3.037,9.020,-.016,.375,3.36,.017,M['eiken'])
    block('plan plafond',3.037,9.020,2.589,.375,3.36,.055,M['plafond'])
    for y in (7.58,10.46):
        block('plan penant',3.165,y,0,.10,.48,2.59,M['muur'])
    block('plan bovenstrook',3.165,9.02,2.30,.10,2.4,.29,M['muur'])
    for o in coll.objects:
        if o.name.startswith(('pui','plan ')):
            o.hide_render=True
    # The two material studies share the same fitted kitchen.
    clay=principled("okerrood",(.407,.098,.047),.225)
    cream=principled("roomtegel",(.89,.76,.58),.43)
    grout=principled("voeg",(.61,.46,.32),.7)
    for y in [7.89,8.44,8.99,9.54,10.09,10.64]:
        block("keuken voeg",.676,y,.09,.005,.006,.77,M['naad'])
    block("keuken bovenkast",.267,9.73,1.594,.36,1.63,.379,M["keuken"])
    block("keuken schouw",.197,8.29,1.90,.22,.35,.69,dark)
    block("keuken kap",.481,8.29,1.545,.025,.807,.376,dark).rotation_euler.y=.25
    block("keuken voegen",.092,9.018,.90,.014,3.36,.70,grout)
    for variant,rows,cols in [('ruit',3,45),('spikkel',6,29)]:
        for i in range(cols):
            for j in range(rows):
                w=3.36/cols
                h=.69/rows
                o=block(variant+' wand',.105,7.34+w*(i+.5),.903+j*h,.012,w-.003,h-.003,clay)
                o.hide_render=variant=='spikkel'
    for i in range(18):
        for j in range(22):
            block('ruit vloer',.076+(i+.5)*.154,7.338+(j+.5)*.153,.001,.153,.152,.009,clay if (i+j)%2 else cream)
    chips=principled('terrazzo',(.76,.67,.55),.45)
    nt=chips.node_tree
    vor=nt.nodes.new("ShaderNodeTexVoronoi")
    vor.inputs["Scale"].default_value=61
    mix=nt.nodes.new("ShaderNodeValToRGB")
    mix.color_ramp.interpolation='CONSTANT'
    mix.color_ramp.elements[0].color=(.32,.072,.036,1)
    mix.color_ramp.elements[1].position=.192
    mix.color_ramp.elements[1].color=(.76,.66,.54,1)
    nt.links.new(vor.outputs['Distance'],mix.inputs[0])
    nt.links.new(mix.outputs[0],nt.nodes['Principled BSDF'].inputs['Base Color'])
    block("spikkel vloer",1.462,9.02,.001,2.772,3.364,.009,chips).hide_render=True

def stage(M, coll, coll4):
    """Complete inrichting. Coördinaten in plattegrond-cm (y naar beneden), zoals in Floorplanner."""
    z = 0.0
    ceil3 = 2.65
    z4 = FLOORS["Vierde Verdieping"]
    ceil4 = z4 + 2.61

    # ---------------- woonkamer, achterste deel: TV-hoek
    remodel(M,coll,coll4)
    tv_meubel(Vector((*P(817, -690), z)), math.pi, M, coll,w=1.67,d=.36)
    regalo(Vector((*P(753, -400), z)), 0, M, coll, chaise_left=False)
    slab("vloerkleed", [P(573,-658),P(892,-658),P(892,-451),P(573,-451)],.001,.012,M["kleed blok"],coll)
    pebble_table("salontafel",Vector((*P(701,-574),.012)),0,M,coll,1,.7)
    plant("salontafel groen",Vector((*P(705,-570),.432)),M,coll,.32)
    floor_lamp("vloerlamp bank",Vector((*P(587,-477),z)),M,coll)
    for x,mat in [(6.60,M["olijf"]),(8.41,M["linnen"])]:
        rounded("regalo sierkussen",(x,4.356,.441),(.414,.155,.35),0,mat,coll,.065)
    # Eethoek aan de keukenzijde.
    dining(M,coll)

    # ---------------- slaapkamer naast de woonkamer
    skin("slaapkamer achterwand", 441, -9, 880, -9, 0, ceil3, M["zand"], coll)
    bed("bed", Vector((*P(640, -122), z)), 0, M, coll)
    wardrobe("kledingkast", Vector((*P(610, -318), z)), math.pi, 2.2, M, coll)
    slab("kleed slaapkamer", [P(500, -270), P(780, -270), P(780, -60), P(500, -60)], z + 0.001, z + 0.01, M["kleed"], coll)
    plant("plant slaapkamer", Vector((*P(840, -40), z)), M, coll, 0.9)
    for s, x in ((-1, 520), (1, 760)):
        cylinder(f"bedlamp {s} voet", Vector((*P(x, -40), z + 0.5)), 0.05, 0.25, M["messing"], coll, 16)
        cone(f"bedlamp {s} kap", Vector((*P(x, -40), z + 0.72)), 0.12, 0.09, 0.18, M["lampkap"], coll)
        point_light(f"bedlamp {s} licht", Vector((*P(x, -40), z + 0.8)), 12, coll)
    frame("print boven bed", Vector((*P(640, -9), z + 1.25)), 0, 1.0, 0.7, M["kunst1"], M, coll)

    furnishing(M, coll, coll4)

    # ---------------- badkamer: wandtegels, spiegel, handdoeken, plant
    for k, (x0, y0, x1, y1, dx, dy) in enumerate([(17, -500, 17, -332, 1, 0), (17, -500, 195, -500, 0, 1),
                                                  (17, -332, 195, -332, 0, -1), (195, -500, 195, -425, -1, 0),
                                                  (195, -335, 195, -332, -1, 0)]):
        skin(f"wandtegels badkamer {k}", x0 + dx, y0 + dy, x1 + dx, y1 + dy, 0, 2.1, M["wandtegel"], coll)
    box("spiegel badkamer", local(Vector((*P(145, -334), z)), 0, 0, 0.01, z + 1.0), (0.6, 0.02, 0.8), 0, M["spiegel"], coll)
    box("handdoek radiator", local(Vector((*P(158, -486), z)), 0, 0, 0, z + 0.8), (0.4, 0.04, 0.35), 0, M["handdoek"], coll)
    # douche boven het bad: glazen wand op de badrand en een regendouche
    skin("douchewand", 95, -500, 95, -415, 0.56, 1.96, M["glas"], coll, t=0.01)
    skin("douchewand profiel", 95, -415, 95, -413, 0.56, 1.96, M["metaal"], coll, t=0.015)
    cylinder("douchestang", Vector((*P(22, -480), z)), 0.012, 2.05, M["metaal"], coll, 12)
    cylinder("regendouche", Vector((*P(45, -480), z + 2.05)), 0.12, 0.012, M["metaal"], coll, 32)
    box("handdoek bad", local(Vector((*P(95, -470), z)), math.pi / 2, 0, 0, z + 0.5), (0.35, 0.05, 0.3), math.pi / 2, M["linnen"], coll)
    plant("plantje badkamer", Vector((*P(32, -345), z + 0.56)), M, coll, 0.25)
    point_light("lamp badkamer", Vector((*P(110, -416), z + ceil3 - 0.1)), 40, coll, size=0.1)

    # ---------------- hal: olijfgroene lambrisering, loper, spiegel, kapstok en wandlampjes
    # (x0, y0, x1, y1, richting de hal in) per stuk muur zonder deur
    lam = [(204, -724, 204, -425, 1, 0), (204, -335, 204, -321, 1, 0), (204, -231, 204, -203, 1, 0),
           (321, -356, 321, -332, -1, 0), (320, -252, 320, -203, -1, 0), (323, -724, 323, -707, -1, 0),
           (323, -617, 323, -592, -1, 0), (321, -481, 321, -356, -1, 0), (388, -592, 388, -572, -1, 0),
           (321, -481, 388, -481, 0, -1), (388, -592, 323, -592, 0, 1),
           (204, -724, 219, -724, 0, 1), (309, -724, 323, -724, 0, 1), (204, -203, 209, -203, 0, -1), (299, -203, 320, -203, 0, -1)]
    for k, (x0, y0, x1, y1, dx, dy) in enumerate(lam):
        skin(f"lambrisering {k}", x0 + dx, y0 + dy, x1 + dx, y1 + dy, 0, 1.1, M["olijf"], coll)
        skin(f"lambrisering lijst {k}", x0 + 2 * dx, y0 + 2 * dy, x1 + 2 * dx, y1 + 2 * dy, 1.08, 1.12, M["olijf"], coll, t=0.035)
    slab("loper hal", [P(232, -700), P(296, -700), P(296, -240), P(232, -240)], z + 0.001, z + 0.01, M["loper"], coll)
    box("kapstok", local(Vector((*P(319, -418), z)), math.pi / 2, 0, 0, z + 1.6), (0.9, 0.03, 0.08), math.pi / 2, M["walnoot"], coll)
    for k in range(4):
        cylinder(f"kapstokhaak {k}", Vector((*P(314, -388 - k * 20), z + 1.58)), 0.012, 0.1, M["messing"], coll, 8)
    box("halspiegel", local(Vector((*P(205, -650), z)), -math.pi / 2, 0, 0.01, z + 0.5), (0.55, 0.02, 1.5), -math.pi / 2, M["spiegel"], coll)
    frame("print hal 1", Vector((*P(205, -540), z + 1.35)), -math.pi / 2, 0.4, 0.5, M["kunst2"], M, coll)
    frame("print hal 2", Vector((*P(205, -475), z + 1.35)), -math.pi / 2, 0.4, 0.5, M["kunst3"], M, coll)
    wall_light("wandlamp hal 1", Vector((*P(205, -700), z + 1.85)), -math.pi / 2, M, coll)
    wall_light("wandlamp hal 2", Vector((*P(321, -470), z + 1.85)), math.pi / 2, M, coll)

    # ---------------- vierde verdieping: kantoor, logeer- en gamekamer
    skin("kantoor accentwand", 399, -347, 846, -347, 0, 2.61, M["donkergroen"], coll4, base=z4)
    # ---------------- vierde verdieping: wc met tegels, donkergroen erboven, spiegeltje en print
    for k, (x0, y0, x1, y1, dx, dy) in enumerate([(303, -485, 303, -334, 1, 0), (390, -485, 390, -334, -1, 0),
                                                  (303, -485, 390, -485, 0, 1)]):
        skin(f"wc tegels {k}", x0 + dx, y0 + dy, x1 + dx, y1 + dy, 0, 1.2, M["wandtegel"], coll4, base=z4)
        skin(f"wc verf {k}", x0 + dx, y0 + dy, x1 + dx, y1 + dy, 1.2, 2.61, M["donkergroen"], coll4, base=z4)
    box("spiegel wc", local(Vector((*P(305, -356), z4)), -math.pi / 2, 0, 0.01, z4 + 1.05), (0.35, 0.02, 0.45), -math.pi / 2, M["spiegel"], coll4)
    frame("print wc", Vector((*P(346, -483), z4 + 1.35)), math.pi, 0.3, 0.4, M["kunst2"], M, coll4)
    point_light("lamp wc", Vector((*P(346, -410), z4 + 2.5)), 20, coll4, size=0.08)

    # ---------------- vierde verdieping: overloop met wasruimte en leeshoek, berging met stellingen
    foliage("plant overloop",1.56,.862,z4,1.96,M,coll4)
    wardrobe("waskast", Vector((*P(40, -92), z4)), -math.pi / 2, 0.75, M, coll4, d=0.68, h=2.1)
    shelves("boekenkast overloop", Vector((*P(374, -130), z4)), math.pi / 2, 1.1, M, coll4)
    armchair("fauteuil overloop", Vector((*P(290, -80), z4)), math.radians(20), M["leer"], M, coll4)
    floor_lamp("leeslamp overloop", Vector((*P(345, -45), z4)), M, coll4, 1.45)
    shelves("stelling berging", Vector((*P(27, -405), z4)), -math.pi / 2, 1.4, M, coll4, d=0.4, h=2.0, n=4, books=False)
    # berging: tweede stelling, opbergdozen en een steile trap naar het dakluik
    shelves("stelling berging achter", Vector((*P(110, -465), z4)), math.pi, 1.1, M, coll4, d=0.4, h=2.0, n=4, books=False)
    for k, (x, y, zz, col) in enumerate([(27, -450, 0.02, "kastwit"), (27, -405, 0.52, "boek3"), (27, -365, 0.02, "kastwit"),
                                          (90, -465, 1.02, "boek2"), (130, -465, 0.02, "kastwit"), (27, -440, 1.52, "kastwit")]):
        box(f"opbergdoos {k}", Vector((*P(x, y), z4 + zz)), (0.38, 0.35, 0.3), 0, M[col], coll4)
    steep_stair("trap berging", 235, -345, 235, -470, z4, ROOF_Z, M, coll4)
    steep_stair("trap overloop", 265, -195, 265, -315, z4, ROOF_Z, M, coll4)
    for x, y in ((235, -440), (265, -285)):
        box("luikopening", Vector((*P(x, y), z4 + 2.6)), (0.8, 1.0, 0.02), 0, M["zwart"], coll4)

    # ---------------- trappen tussen de verdiepingen
    stairs_between_floors(M, coll, coll4)

    # ---------------- toekomstig dakterras (eigen collectie, in Blender aan en uit te zetten)
    terrace(M, collection("dakterras (toekomst)", coll4))


# ---------------------------------------------------------------- omgeving (3D BAG)

OWN_PAND = "NL.IMBAG.Pand.0599100000755821"
FLOOR3_NAP = 10.52   # vloer derde verdieping in m boven NAP (dak 3D BAG 16,25 m min opbouw)
ROOF_Z = 16.25 - FLOOR3_NAP  # bovenkant van het platte dak over het hele pand
PLAN_CORNER = Vector((9.41, 11.30))  # buitenhoek rechtsboven in de plattegrond (afgeschuinde hoek verlengd)


class Placement:
    """Rekent RD-coördinaten om naar het assenstelsel van de plattegrond, via de afgeschuinde hoek van het pand."""

    def __init__(self, ground_ring):
        ring = [Vector((p[0], p[1])) for p in ground_ring]
        if (ring[0] - ring[-1]).length < 0.01:
            ring = ring[:-1]
        n = len(ring)
        k = min(range(n), key=lambda i: (ring[(i + 1) % n] - ring[i]).length)  # afgeschuinde hoek
        b, c = ring[k], ring[(k + 1) % n]
        a, d = ring[k - 1], ring[(k + 2) % n]
        if (b - a).length > (d - c).length:  # de langste buurzijde is de rechtergevel (9,85 m)
            a, b, c, d = d, c, b, a
        self.ex = (b - a).normalized()          # plattegrond +x
        self.ey = -(d - c).normalized()         # Blender +y (plattegrond -y)
        # snijpunt van de verlengde gevels a-b en c-d
        r, q = b - a, d - c
        t = ((c - a).x * q.y - (c - a).y * q.x) / (r.x * q.y - r.y * q.x)
        self.corner = a + r * t

    def __call__(self, x, y, z):
        v = Vector((x, y)) - self.corner
        return Vector((PLAN_CORNER.x + v.dot(self.ex), PLAN_CORNER.y + v.dot(self.ey), z - FLOOR3_NAP))

    def bearing(self, axis):
        """Kompasrichting (graden) van een Blender-as."""
        v = self.ex if axis == "x" else self.ey
        return math.degrees(math.atan2(v.x, v.y)) % 360


def facade_material():
    """Baksteen met een raster van donkere ramen, zodat de buren op gebouwen lijken."""
    m = planks("gevel buren", (0.42, 0.27, 0.16), (0.36, 0.23, 0.13), plank=(0.21, 0.065))
    nt = m.node_tree
    b = nt.nodes["Principled BSDF"]
    brick_col = b.inputs["Base Color"].links[0].from_socket
    geo = nt.nodes.new("ShaderNodeNewGeometry")
    sep = nt.nodes.new("ShaderNodeSeparateXYZ")
    nt.links.new(geo.outputs["Position"], sep.inputs[0])

    def math_node(op, a, b):
        n = nt.nodes.new("ShaderNodeMath")
        n.operation = op
        for i, v in enumerate((a, b)):
            if isinstance(v, (int, float)):
                n.inputs[i].default_value = v
            else:
                nt.links.new(v, n.inputs[i])
        return n.outputs[0]

    def stripe(value, period, lo, hi):
        fr = math_node("FRACT", math_node("DIVIDE", value, period), 0)
        return math_node("MULTIPLY", math_node("GREATER_THAN", fr, lo), math_node("LESS_THAN", fr, hi))

    horiz = stripe(math_node("ADD", sep.outputs["X"], sep.outputs["Y"]), 2.4, 0.12, 0.88)
    vert = stripe(sep.outputs["Z"], 2.9, 0.3, 0.82)
    mask = math_node("MULTIPLY", horiz, vert)
    mix = nt.nodes.new("ShaderNodeMix")
    mix.data_type = "RGBA"
    nt.links.new(mask, mix.inputs["Factor"])
    nt.links.new(brick_col, mix.inputs["A"])
    mix.inputs["B"].default_value = (0.05, 0.06, 0.07, 1)
    nt.links.new(mix.outputs["Result"], b.inputs["Base Color"])
    rough = nt.nodes.new("ShaderNodeMapRange")
    nt.links.new(mask, rough.inputs["Value"])
    rough.inputs["To Min"].default_value = 0.8
    rough.inputs["To Max"].default_value = 0.05
    nt.links.new(rough.outputs["Result"], b.inputs["Roughness"])
    return m


def mesh_from_faces(name, faces, mat_index, mats, coll):
    me = bpy.data.meshes.new(name)
    verts, polys = [], []
    for face in faces:
        polys.append(list(range(len(verts), len(verts) + len(face))))
        verts += face
    me.from_pydata(verts, [], polys)
    for m in mats:
        me.materials.append(m)
    for p, mi in zip(me.polygons, mat_index):
        p.material_index = mi
    me.validate()
    ob = bpy.data.objects.new(name, me)
    coll.objects.link(ob)
    return ob


def tree(name, pt, street, hgt, radius, M, coll):
    cylinder(name + " stam", Vector((pt.x, pt.y, street)), 0.22, hgt * 0.55, M["eiken"], coll, 8)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=4, radius=radius, location=(pt.x, pt.y, street + hgt * 0.72))
    ob = bpy.context.active_object
    leafy(ob, radius * 0.3)
    ob.name = name + " kroon"
    ob.scale.z = 1.2
    ob.data.materials.append(M["boom"])
    for c in ob.users_collection:
        c.objects.unlink(ob)
    coll.objects.link(ob)


def surroundings(M, bag_path):
    """Echte buurt uit de 3D BAG (LoD 2.2), gedraaid en verschoven zodat hij om de plattegrond past."""
    import json
    import random
    with open(bag_path) as f:
        bag = json.load(f)
    own = next(b for b in bag["buildings"] if b["id"].startswith(OWN_PAND))
    ground = next(f for f, t in zip(own["faces"], own["types"]) if t == "GroundSurface")[0]
    place = Placement(ground)
    print(f"Plattegrond +x wijst naar {place.bearing('x'):.0f} graden, +y naar {place.bearing('y'):.0f} graden")
    street = ground[0][2] - FLOOR3_NAP

    coll = collection("omgeving")
    facade = facade_material()
    roof = principled("dak", (0.12, 0.12, 0.12), 0.85)
    footprints, faces, mi = [], [], []
    for b in bag["buildings"]:
        if b["id"].startswith(OWN_PAND):
            continue
        for face, typ in zip(b["faces"], b["types"] or [None] * len(b["faces"])):
            pts = [place(*p) for p in face[0]]
            if typ == "GroundSurface":
                footprints.append([Vector((p.x, p.y)) for p in pts])
                continue
            faces.append([tuple(p) for p in pts])
            mi.append(1 if typ == "RoofSurface" else 0)
    mesh_from_faces("buren 3D BAG", faces, mi, [facade, roof], coll)

    # eigen pand onder de woning als massief blok tot net onder de vloer
    own_pts = [place(*p) for p in ground]
    if (own_pts[0] - own_pts[-1]).length < 0.01:
        own_pts = own_pts[:-1]
    slab("eigen pand", [Vector((p.x, p.y)) for p in own_pts], street, -0.13, facade, coll)

    stone = principled("straat", (0.22, 0.22, 0.23), 0.9)
    slab("straat", [Vector((-250, -250)), Vector((250, -250)), Vector((250, 250)), Vector((-250, 250))], street - 0.1, street, stone, coll)

    def blocked(pt):
        for fp in footprints + [[Vector((p.x, p.y)) for p in own_pts]]:
            xs, ys = [p.x for p in fp], [p.y for p in fp]
            if min(xs) - 2.5 < pt.x < max(xs) + 2.5 and min(ys) - 2.5 < pt.y < max(ys) + 2.5:
                return True
        return False

    # bomen in de straten (staan niet in de 3D BAG)
    rnd = random.Random(115)
    trees = 0
    while trees < 70:
        pt = Vector((rnd.uniform(-60, 80), rnd.uniform(-60, 80)))
        if blocked(pt):
            continue
        tree(f"boom {trees}", pt, street, rnd.uniform(7, 10), rnd.uniform(2.2, 3.3), M, coll)
        trees += 1
    return place, own_pts


# ---------------------------------------------------------------- eigen meubels (Kwantum)

def rounded(name, center, size, angle, mat, coll, r=0.04):
    """Blok met afgeronde randen (bevel), voor kussens en gestoffeerde delen."""
    ob = box(name, center, size, angle, mat, coll)
    bev = ob.modifiers.new("rond", "BEVEL")
    bev.width = min(r, min(size) / 2 - 0.001)
    bev.segments = 5
    bev.limit_method = "NONE"
    for p in ob.data.polygons:
        p.use_smooth = True
    return ob


def regalo(at, ang, M, coll, chaise_left=True):
    """Hoekbank Regalo rechts (Kwantum 4322079): 270 x 219 x 76 cm, zithoogte 44 cm, blokjeskussens.

    Lokaal: u langs de rug (van links naar rechts, gezien vanaf de voorkant), v van de rug naar voren.
    'Rechts' bij Kwantum = chaise rechts als je naar de bank kijkt = links vanuit de zit (chaise_left=True
    legt hem aan de kant van de kleinste u als de bank naar +v kijkt).
    """
    W, D, H, seat_d, back_d, arm_w, ch_w, leg = 2.70, 2.19, 0.76, 1.00, 0.24, 0.24, 0.95, 0.08
    stof = M["regalo"]

    def at_uv(u, v, z=0.0):
        # u gemeten vanaf de linkerkant gezien vanuit de zit; spiegel zodat de chaise aan de goede kant ligt
        uu = (u - W / 2) if not chaise_left else (W / 2 - u)
        return local(at, ang, uu, v, at.z + z)

    def part(name, u0, u1, v0, v1, z0, z1, r=0.05):
        rounded(name, at_uv((u0 + u1) / 2, (v0 + v1) / 2, z0), (u1 - u0, v1 - v0, z1 - z0), ang, stof, coll, r)

    def tufts(name, u0, u1, v0, v1, z0, z1, nu, nv):
        du, dv = (u1 - u0) / nu, (v1 - v0) / nv
        for i in range(nu):
            for j in range(nv):
                part(f"{name} {i}.{j}", u0 + i * du + 0.005, u0 + (i + 1) * du - 0.005,
                     v0 + j * dv + 0.005, v0 + (j + 1) * dv - 0.005, z0, z1, r=0.06)

    ch0 = W - ch_w  # chaise aan de rechterkant vanuit het zitten gezien
    # onderbak
    part("regalo onderbak zit", arm_w, ch0, back_d, seat_d, leg, 0.30, 0.03)
    part("regalo onderbak chaise", ch0, W, back_d, D, leg, 0.30, 0.03)
    # zitkussens in blokjes
    tufts("regalo zit", arm_w, ch0, back_d, seat_d, 0.30, 0.44, 4, 2)
    tufts("regalo chaise", ch0, W, back_d, D, 0.30, 0.44, 3, 6)
    # rug met twee rijen blokjes
    part("regalo rug", 0, W, 0, back_d * 0.6, leg, H - 0.02, 0.04)
    tufts("regalo rugkussen", arm_w, W - 0.24, back_d * 0.4, back_d, 0.44, H, 7, 1)
    tufts("regalo rugkussen onder", arm_w, W - 0.24, back_d * 0.4, back_d + 0.02, 0.30, 0.46, 7, 1)
    # armleuning links en de hoge zijwang in de hoek rechts
    tufts("regalo arm", 0, arm_w, back_d * 0.4, seat_d, leg, 0.62, 1, 3)
    tufts("regalo zijwang", W - 0.24, W, back_d * 0.4, 0.95, 0.30, H, 1, 3)
    # zwarte pootjes
    for u, v in [(0.08, 0.08), (W - 0.08, 0.08), (0.08, seat_d - 0.08), (ch0 + 0.08, D - 0.08), (W - 0.08, D - 0.08)]:
        cylinder("regalo poot", at_uv(u, v, 0), 0.022, leg, M["zwart"], coll, 12)


def band(name, at, ang, R, t, z0, h, arm, mat, coll, seg=24):
    """U-vormige gestoffeerde band: rechte armleuning, halve cirkel achter, rechte armleuning."""
    path = [(R, arm), (R, 0.0)]
    path += [(R * math.cos(math.pi * k / seg), -R * math.sin(math.pi * k / seg)) for k in range(1, seg)]
    path += [(-R, 0.0), (-R, arm)]
    me = bpy.data.meshes.new(name)
    bm = bmesh.new()
    rings = []
    for i, (u, v) in enumerate(path):
        pu, pv = path[max(i - 1, 0)]
        nu, nv = path[min(i + 1, len(path) - 1)]
        tu, tv = nu - pu, nv - pv
        ln = math.hypot(tu, tv) or 1
        ou, ov = tv / ln, -tu / ln  # normaal op het pad
        ring = []
        for side in (-1, 1):
            for z in (0, h):
                p = local(at, ang, u + ou * side * t / 2, v + ov * side * t / 2, z0 + z)
                ring.append(bm.verts.new(p))
        rings.append(ring)
    for r0, r1 in zip(rings, rings[1:]):
        for a, b in ((0, 1), (1, 3), (3, 2), (2, 0)):
            bm.faces.new((r0[a], r1[a], r1[b], r0[b]))
    for r in (rings[0], rings[-1]):
        bm.faces.new((r[0], r[1], r[3], r[2]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    me.materials.append(mat)
    coll.objects.link(ob)
    bev = ob.modifiers.new("rond", "BEVEL")
    bev.width = 0.025
    bev.segments = 4
    for p in me.polygons:
        p.use_smooth = True
    return ob


def domaso(name, at, ang, M, coll):
    """Eetkamerstoel Domaso (Kwantum 4323405): 54 x 56 x 80,5 cm, zithoogte 48 cm, kuiprug met armleuningen.

    Lokaal: u zijwaarts, v naar voren (de kant waar je op gaat zitten).
    """
    hout, stof = M["noten"], M["domaso"]
    # zitting en zitframe
    rounded(name + " zitting", local(at, ang, 0, 0.02, at.z + 0.41), (0.50, 0.46, 0.07), ang, stof, coll, 0.03)
    box(name + " zitframe", local(at, ang, 0, 0.02, at.z + 0.37), (0.50, 0.44, 0.04), ang, hout, coll)
    # poten: voorpoten lopen door tot onder de armleuning
    for su in (-1, 1):
        box(name + " voorpoot", local(at, ang, su * 0.24, 0.22, at.z), (0.035, 0.035, 0.69), ang, hout, coll)
        box(name + " achterpoot", local(at, ang, su * 0.22, -0.2, at.z), (0.035, 0.035, 0.6), ang, hout, coll)
    # kuiprug: één gebogen band van armleuning via de rug naar de andere armleuning
    band(name + " kuip", at, ang, 0.245, 0.07, at.z + 0.6, 0.205, 0.13, stof, coll)


# ---------------------------------------------------------------- scène

def build(project, M, bag_path):
    root = bpy.context.scene.collection
    levels = {}
    for f in project["floors"]:
        if f["name"] not in FLOORS:
            continue
        base = FLOORS[f["name"]]
        floor_h = f["height"] / 100
        ds = f["designs"][0]
        lc = collection(f["name"].lower(), root)
        walls, floors, ceil, inside = (collection(f"{f['name'].lower()} {n}", lc)
                                        for n in ("muren", "vloeren", "plafonds", "inrichting"))
        build_walls(ds, base, floor_h, M, walls)
        xs = [w[k]["x"] for w in ds["walls"] for k in "ab"]
        ys = [w[k]["y"] for w in ds["walls"] for k in "ab"]
        outline = [P(min(xs), min(ys)), P(max(xs), min(ys)), P(max(xs), max(ys)), P(min(xs), max(ys))]
        slab("dekvloer", outline, base - 0.12, base - 0.002, M["dek"], floors)
        for a in ds["areas"]:
            name = room_name(a)
            pts = [P(p["x"], p["y"]) for p in a["poly"]]
            mat = M["tegel"] if name in TILED else M["pvc"]
            slab(f"vloer {name}", pts, base - 0.01, base, mat, floors)
            slab(f"plafond {name}", pts, base + floor_h - 0.06, base + floor_h, M["plafond"], ceil)
        for s in ds["surfaces"]:
            pts = [P(p["x"], p["y"]) for p in s["poly"]]
            slab(f"balkon {s.get('name') or ''}", pts, base - 0.02, base, M["balkon"], floors)
        build_items(ds, base, M, inside, floor_h)
        for a in ds["areas"]:
            name = room_name(a)
            area = polygon_area(a["poly"])
            if area < 2.5 or name in ("schacht", "kast"):
                continue
            xs_a = [p["x"] / 100 for p in a["poly"]]
            ys_a = [-p["y"] / 100 for p in a["poly"]]
            lamp = bpy.data.lights.new(f"lamp {name}", "AREA")
            lamp.shape = "RECTANGLE"
            lamp.size = max(0.3, (max(xs_a) - min(xs_a)) * 0.35)
            lamp.size_y = max(0.3, (max(ys_a) - min(ys_a)) * 0.35)
            lamp.energy = 4 * area
            lamp.color = (1.0, 0.87, 0.74)
            ob = bpy.data.objects.new(f"lamp {name}", lamp)
            ob.location = ((max(xs_a) + min(xs_a)) / 2, (max(ys_a) + min(ys_a)) / 2, base + floor_h - 0.08)
            ceil.objects.link(ob)
        levels[f["name"]] = {"coll": lc, "ceil": ceil, "base": base, "h": floor_h, "outline": outline}
    # inrichting per verdieping, zodat een overzicht van de derde de meubels van boven verbergt
    stage(M, collection("derde verdieping inrichting", levels["Derde Verdieping"]["coll"]),
          collection("vierde verdieping inrichting", levels["Vierde Verdieping"]["coll"]))
    place, own_pts = surroundings(M, bag_path)
    footprint = [Vector((p.x, p.y)) for p in own_pts]
    l3 = levels["Derde Verdieping"]
    slab("plafond derde geheel", footprint, l3["h"] - 0.004, l3["h"] + 0.01, M["plafond"], l3["ceil"])
    slab("dak derde", footprint, l3["h"] + 0.01, FLOORS["Vierde Verdieping"] - 0.12, M["dak"], l3["ceil"])
    # de vierde verdieping boven de woonkamer hoort niet bij deze woning: dichte massa met gevel en ramen
    front = [(0, -492), (0, -1085), (290, -1085), (290, -1130), (775, -1130), (941, -977), (941, -492)]
    slab("buurwoning boven", [P(x, y) for x, y in front], l3["h"] + 0.01, ROOF_Z - 0.02, facade_material(), levels["Vierde Verdieping"]["coll"])
    l4 = levels["Vierde Verdieping"]
    slab("plafond vierde geheel", l4["outline"], l4["base"] + l4["h"] - 0.004, l4["base"] + l4["h"] + 0.01, M["plafond"], l4["ceil"])
    slab("hoofddak", footprint, l4["base"] + l4["h"] + 0.01, ROOF_Z, M["dak"], l4["ceil"])
    # trapgat in de vloer van de vierde (en het plafond van de derde) boven de vaste trap
    cut_hole("trapgat vierde", 55, -236, 200, -146, 2.3, 2.85, ("vloer", "dekvloer", "plafond", "dak derde"))
    # trapgat in de overloop van de derde en de schacht van het trappenhuis eronder
    cut_hole("trapgat derde", 7, -322, 97, -170, -0.2, 0.05, ("vloer", "dekvloer"))
    cut_hole("trappenhuis", 7, -660, 97, -170, -10.5, -0.12, ("eigen pand",))
    return levels, place


def lighting(place, azimuth=165, elevation=42):
    """Daglicht met de zon op een echte kompasrichting (graden vanaf noord), omgerekend naar de plattegrond."""
    scene = bpy.context.scene
    a, e = math.radians(azimuth), math.radians(elevation)
    to_sun_rd = Vector((math.sin(a), math.cos(a)))
    to_sun = Vector((to_sun_rd.dot(place.ex), to_sun_rd.dot(place.ey), 0)).normalized() * math.cos(e)
    to_sun.z = math.sin(e)

    world = bpy.data.worlds.new("lucht")
    scene.world = world
    world.use_nodes = True
    nt = world.node_tree
    sky = nt.nodes.new("ShaderNodeTexSky")
    sky.sun_elevation = e
    sky.sun_rotation = math.atan2(to_sun.x, to_sun.y)
    if hasattr(sky, "sun_disc"):
        sky.sun_disc = False
    bg = nt.nodes["Background"]
    bg.inputs["Strength"].default_value = 0.5
    nt.links.new(sky.outputs["Color"], bg.inputs["Color"])

    sun = bpy.data.lights.new("zon", "SUN")
    sun.energy = 4.5
    sun.angle = math.radians(1.5)
    sun.color = (1.0, 0.95, 0.88)
    ob = bpy.data.objects.new("zon", sun)
    ob.rotation_euler = (-to_sun).to_track_quat("-Z", "Y").to_euler()
    scene.collection.objects.link(ob)


def camera(name, pos_cm, target_cm, z, tz, lens=16):
    cam = bpy.data.cameras.new(name)
    cam.lens = lens
    cam.clip_start = 0.05
    ob = bpy.data.objects.new(name, cam)
    ob.location = (*P(*pos_cm), z)
    direction = Vector((*P(*target_cm), tz)) - ob.location
    ob.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    bpy.context.scene.collection.objects.link(ob)
    return ob


VIEWS = {
    # naam: (camera-positie cm, doelpunt cm, ooghoogte m, doelhoogte m, lens, verdieping, overzicht)
    "woonkamer-tv": ((600, -850), (660, -420), 1.55, 0.85, 15, "Derde Verdieping", False),
    "woonkamer-bank": ((450, -460), (780, -720), 1.35, 0.5, 15, "Derde Verdieping", False),
    "woonkamer-ramen": ((470, -640), (650, -1080), 1.5, 1.0, 15, "Derde Verdieping", False),
    "eettafel": ((780, -820), (320, -920), 1.5, 0.8, 15, "Derde Verdieping", False),
    "keuken": ((240, -775), (60, -1040), 1.55, 1.0, 14, "Derde Verdieping", False),
    "slaapkamer": ((465, -260), (760, -60), 1.55, 0.8, 15, "Derde Verdieping", False),
    "hal": ((262, -235), (250, -700), 1.6, 1.1, 14, "Derde Verdieping", False),
    "hobbykamer": ((39, -113), (325, -75), 1.35, 1.06, 16, "Derde Verdieping", False),
    "badkamer": ((190, -385), (30, -440), 1.65, 0.75, 11, "Derde Verdieping", False),
    "wc-boven": ((352, -342), (340, -480), 1.7, 0.6, 11, "Vierde Verdieping", False),
    "kantoor": ((422, -295), (621, -80), 1.46, 1.04, 16, "Vierde Verdieping", False),
    "logeerbed": ((805, -163), (564, -286), 1.49, 1.04, 17, "Vierde Verdieping", False),
    "overloop-boven": ((180, -40), (230, -300), 1.6, 0.8, 13, "Vierde Verdieping", False),
    "dakterras": ((340, -465), (880, -60), 4.65, 3.6, 15, "Vierde Verdieping", False),
    "dakterras-lounge": ((900, -30), (120, -420), 4.6, 3.8, 15, "Vierde Verdieping", False),
    "dakterras-vogelvlucht": ((1500, 900), (450, -300), 14, 2.5, 22, "Vierde Verdieping", False),
    "overloop-derde": ((180, -315), (50, -175), 1.6, 1.0, 12, "Derde Verdieping", False),
    "berging-boven": ((285, -335), (40, -470), 1.6, 0.9, 12, "Vierde Verdieping", False),
    "overzicht-derde": ((470, -560), (470, -560), 15, 0, 30, "Derde Verdieping", True),
    "overzicht-vierde": ((450, -250), (450, -250), 15, 0, 30, "Vierde Verdieping", True),
}


def setup_render(samples):
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = samples
    scene.cycles.use_denoising = True
    scene.cycles.max_bounces = 8
    scene.cycles.caustics_reflective = False
    scene.cycles.caustics_refractive = False
    scene.render.resolution_x = 1920
    scene.render.resolution_y = 1080
    scene.view_settings.view_transform = "AgX" if "AgX" in [i.identifier for i in scene.view_settings.bl_rna.properties["view_transform"].enum_items] else "Filmic"
    looks = [i.identifier for i in scene.view_settings.bl_rna.properties["look"].enum_items]
    for want in ("AgX - Punchy", "Punchy", "AgX - Medium High Contrast", "Medium High Contrast"):
        if want in looks:
            scene.view_settings.look = want
            break
    scene.view_settings.exposure = 0.2
    prefs = bpy.context.preferences.addons["cycles"].preferences
    for backend in ("OPTIX", "CUDA", "HIP", "ONEAPI", "METAL"):
        try:
            prefs.compute_device_type = backend
            prefs.get_devices()
            if any(d.type == backend for d in prefs.devices):
                for d in prefs.devices:
                    d.use = True
                scene.cycles.device = "GPU"
                print("Renderen op", backend)
                return
        except TypeError:
            continue
    scene.cycles.device = "CPU"
    print("Renderen op CPU")


def render_views(levels, outdir, only):
    scene = bpy.context.scene
    for name, (pos, target, z, tz, lens, floor, overview) in VIEWS.items():
        if only and name not in only:
            continue
        lv = levels[floor]
        for fname, other in levels.items():
            # overzicht: plafonds en hogere verdiepingen weg, zodat je van boven in het huis kijkt
            other["coll"].hide_render = overview and other["base"] > lv["base"]
            other["ceil"].hide_render = overview and fname == floor
        terras = bpy.data.collections.get("dakterras (toekomst)")
        if terras:
            terras.hide_render = overview
        if overview:
            cam = camera(name, pos, target, lv["base"] + z, 0, lens)
            cam.data.type = "ORTHO"
            cam.data.ortho_scale = 12.5 if floor == "Derde Verdieping" else 10
            cam.rotation_euler = (0, 0, 0)
            scene.render.resolution_x, scene.render.resolution_y = 1600, 1800
            scene.render.film_transparent = True
        else:
            cam = camera(name, pos, target, lv["base"] + z, lv["base"] + tz, lens)
            scene.render.resolution_x, scene.render.resolution_y = 1920, 1080
            scene.render.film_transparent = False
        scene.camera = cam
        scene.render.filepath = os.path.join(outdir, f"{name}.png")
        bpy.ops.render.render(write_still=True)
        print("Gerenderd:", scene.render.filepath)
    for other in levels.values():
        other["coll"].hide_render = False
        other["ceil"].hide_render = False


def main():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    ap = argparse.ArgumentParser()
    ap.add_argument("fml")
    ap.add_argument("outdir")
    ap.add_argument("--bag", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "bron", "3dbag", "omgeving.json"))
    ap.add_argument("--samples", type=int, default=128)
    ap.add_argument("--only", nargs="*")
    ap.add_argument("--no-render", action="store_true")
    args = ap.parse_args(argv)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    args.outdir = os.path.abspath(args.outdir)
    os.makedirs(args.outdir, exist_ok=True)
    M = materials()
    levels, place = build(load(args.fml), M, args.bag)
    lighting(place)
    setup_render(args.samples)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.path.join(args.outdir, "statenweg-115a.blend")))
    if not args.no_render:
        render_views(levels, args.outdir, args.only)
        bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(os.path.join(args.outdir, "statenweg-115a.blend")))


main()
