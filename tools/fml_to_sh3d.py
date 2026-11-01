"""Zet een Floorplanner-project (.fml) om naar een Sweet Home 3D-bestand (.sh3d).

Het .sh3d-bestand is een zip met Home.xml plus simpele OBJ-modellen voor deuren, ramen
en objecten. In Sweet Home 3D kun je die objecten daarna vervangen door modellen uit de catalogus.

Gebruik: python tools/fml_to_sh3d.py bron/funda/statenweg-115a.fml modellen/huidig.sh3d
"""
import math
import sys
import zipfile
from xml.sax.saxutils import quoteattr

from fml import load, room_name, openings

# Alleen de twee woonlagen; verdieping 1 en 2 zijn alleen trap en bordes
FLOORS = ["Derde Verdieping", "Vierde Verdieping"]
FLOOR_THICKNESS = 12

# Floorplanner-objecten, herkend op afmeting en plek in de tekening
ITEM_NAMES = {
    "ed40316557ad": ("balkonhek", "FF5A5A5A"),
    "7f4bebad7871": ("trap", "FFB08850"),
    "e0c0ec64f459": ("trapgat", "FFB08850"),
    "a421f667d900": ("bureau", "FFC8B496"),
    "db74ce14813e": ("aanrecht", "FFF0F0F0"),
    "d9692025db0d": ("kookplaat", "FF202020"),
    "79b71be64f8b": ("spoelbak", "FFC0C0C0"),
    "5e60836dcd1c": ("koelkastkast", "FFF0F0F0"),
    "0bc292f3fa35": ("hoge kast", "FFF0F0F0"),
    "33e2521c0692": ("houtkachel", "FF303030"),
    "e619dab81200": ("radiator", "FFFFFFFF"),
    "20efcf0a59e6": ("toilet", "FFFFFFFF"),
    "b403849fe168": ("ligbad", "FFFFFFFF"),
    "027f20642dd3": ("wastafel", "FFFFFFFF"),
    "031024e00569": ("wasmachine", "FFFFFFFF"),
    "05dfa289f4a5": ("fontein", "FFFFFFFF"),
    "80e78b8385c1": ("schacht", "FFD0D0D0"),
    "15fad5341bfb": ("vloerluik", "FFB08850"),
}

BOX_OBJ = """o box
v -0.5 0 -0.5
v 0.5 0 -0.5
v 0.5 0 0.5
v -0.5 0 0.5
v -0.5 1 -0.5
v 0.5 1 -0.5
v 0.5 1 0.5
v -0.5 1 0.5
f 1 4 3 2
f 5 6 7 8
f 1 2 6 5
f 2 3 7 6
f 3 4 8 7
f 4 1 5 8
"""


def box(x0, x1, y0, y1, z0, z1, offset):
    """OBJ-vertices en -vlakken van een blok; y is hoogte, z is diepte."""
    vs = [(x, y, z) for y in (y0, y1) for z in (z0, z1) for x in (x0, x1)]
    v = "".join(f"v {x} {y} {z}\n" for x, y, z in vs)
    o = offset
    faces = [(1, 2, 4, 3), (5, 7, 8, 6), (1, 5, 6, 2), (3, 4, 8, 7), (1, 3, 7, 5), (2, 6, 8, 4)]
    f = "".join("f " + " ".join(str(o + i) for i in face) + "\n" for face in faces)
    return v, f


def frame_model(fill_material, fill_depth):
    """Kozijn over de volle diepte met in het midden een dun paneel (glas of deurblad)."""
    k, d = 0.06, 0.5
    parts = [
        ("kozijn", (-0.5, -0.5 + k, 0, 1, -d, d)),
        ("kozijn", (0.5 - k, 0.5, 0, 1, -d, d)),
        ("kozijn", (-0.5 + k, 0.5 - k, 1 - k, 1, -d, d)),
        ("kozijn", (-0.5 + k, 0.5 - k, 0, k / 2, -d, d)),
        (fill_material, (-0.5 + k, 0.5 - k, k / 2, 1 - k, -fill_depth, fill_depth)),
    ]
    out, n = ["mtllib model.mtl\n"], 0
    for mat, b in parts:
        v, f = box(*b, offset=n)
        out += [f"o {mat}{n}\n", v, f"usemtl {mat}\n", f]
        n += 8
    return "".join(out)


MTL = """newmtl kozijn
Kd 0.95 0.95 0.95
newmtl glas
Kd 0.6 0.75 0.85
d 0.3
newmtl deur
Kd 0.92 0.92 0.9
"""


def attrs(**kw):
    return " ".join(f"{k}={quoteattr(str(v))}" for k, v in kw.items() if v is not None)


def join_walls(walls, tol=1.0):
    """Koppelt muren die op elkaar aansluiten, zodat de hoeken netjes dicht worden getekend."""
    ends = {}
    for i, w in enumerate(walls):
        for side in ("a", "b"):
            key = (round(w[side]["x"] / tol), round(w[side]["y"] / tol))
            ends.setdefault(key, []).append((i, side))
    links = {}
    for pts in ends.values():
        if len(pts) == 2:
            (i, si), (j, sj) = pts
            links[(i, si)], links[(j, sj)] = j, i
    return links


def convert(project, out):
    xml = ['<?xml version="1.0" encoding="UTF-8"?>',
           f'<home {attrs(version=6400, name="Statenweg 115A", wallHeight=265)}>']
    furniture, elevation, n = [], 0, 0
    for f in project["floors"]:
        if f["name"] not in FLOORS:
            continue
        ds = f["designs"][0]
        lid = f"level{f['level']}"
        height = f["height"]
        if elevation:
            elevation += FLOOR_THICKNESS
        xml.append(f'<level {attrs(id=lid, name=f["name"].lower(), elevation=elevation, floorThickness=FLOOR_THICKNESS, height=height, elevationIndex=0)}/>')

        for a in ds["areas"]:
            name = room_name(a)
            xml.append(f'<room {attrs(level=lid, name=name, areaVisible="true", floorVisible="true", ceilingVisible="true")}>')
            xml += [f'  <point {attrs(x=round(p["x"], 1), y=round(p["y"], 1))}/>' for p in a["poly"]]
            xml.append("</room>")

        walls = ds["walls"]
        links = join_walls(walls)
        ids = [f"{lid}-wall{i}" for i in range(len(walls))]
        for i, w in enumerate(walls):
            at_start, at_end = links.get((i, "a")), links.get((i, "b"))
            xml.append(f'<wall {attrs(id=ids[i], level=lid, wallAtStart=ids[at_start] if at_start is not None else None, wallAtEnd=ids[at_end] if at_end is not None else None, xStart=round(w["a"]["x"], 1), yStart=round(w["a"]["y"], 1), xEnd=round(w["b"]["x"], 1), yEnd=round(w["b"]["y"], 1), height=w["az"]["h"], thickness=w["thickness"], pattern="hatchUp")}/>')
            for o in openings(w):
                n += 1
                window = o["type"] == "window"
                furniture.append(f'<doorOrWindow {attrs(id=f"opening{n}", level=lid, name="raam" if window else "deur", model="raam/model.obj" if window else "deur/model.obj", x=round(o["x"], 1), y=round(o["y"], 1), elevation=o["elevation"], width=o["width"], depth=o["thickness"] + 2, height=o["height"], angle=round(o["angle"], 5), doorOrWindowBoundToWall="true", wallThickness=1, wallDistance=0, wallCutOutOnBothSides="true", backFaceShown="false")}/>')

        for it in ds["items"]:
            name, color = ITEM_NAMES.get(it["refid"][:12], ("object", "FFB0B0B0"))
            if name == "trapgat":
                continue
            n += 1
            h = it.get("z_height") or 1
            furniture.append(f'<pieceOfFurniture {attrs(id=f"item{n}", level=lid, name=name, model="blok.obj", x=round(it["x"], 1), y=round(it["y"], 1), elevation=it.get("z", 0) if name != "balkonhek" else 0, width=round(it["width"], 1), depth=round(it["height"], 1), height=round(h, 1), angle=round(math.radians(it.get("rotation", 0)), 5), color=color, movable="true")}/>')
        elevation += height

    xml += furniture
    xml.append("</home>")

    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("Home.xml", "\n".join(xml))
        z.writestr("blok.obj", BOX_OBJ)
        z.writestr("raam/model.obj", frame_model("glas", 0.03))
        z.writestr("raam/model.mtl", MTL)
        z.writestr("deur/model.obj", frame_model("deur", 0.1))
        z.writestr("deur/model.mtl", MTL)


if __name__ == "__main__":
    convert(load(sys.argv[1]), sys.argv[2])
