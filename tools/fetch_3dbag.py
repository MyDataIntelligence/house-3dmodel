"""Downloadt de 3D BAG-gebouwen rond een RD-coördinaat naar één JSON-bestand.

Gebruik: python tools/fetch_3dbag.py 91091.65 438394.08 200 bron/3dbag/omgeving.json
Het laatste getal is de halve breedte van het gebied in meters.
"""
import json
import sys
import urllib.request

x, y, r, out = float(sys.argv[1]), float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
url = f"https://api.3dbag.nl/collections/pand/items?bbox={x - r},{y - r},{x + r},{y + r}&limit=100"
buildings = []
while url:
    with urllib.request.urlopen(url) as resp:
        page = json.load(resp)
    for feat in page["features"]:
        # per feature eigen vertices; de transform staat in de metadata van de pagina
        t = page["metadata"]["transform"]
        verts = [[vx * t["scale"][0] + t["translate"][0], vy * t["scale"][1] + t["translate"][1],
                  vz * t["scale"][2] + t["translate"][2]] for vx, vy, vz in feat["vertices"]]
        for oid, obj in feat["CityObjects"].items():
            for g in obj.get("geometry", []):
                if str(g.get("lod")) != "2.2":
                    continue
                faces = [[[verts[i] for i in ring] for ring in surface]
                         for shell in g["boundaries"] for surface in shell]
                semantics = g.get("semantics", {})
                types = [semantics["surfaces"][v]["type"] if v is not None else None
                         for v in semantics.get("values", [[]])[0]] if semantics else []
                buildings.append({"id": oid, "faces": faces, "types": types})
    url = next((l["href"] for l in page["links"] if l["rel"] == "next"), None)
    print(len(buildings), "gebouwdelen", end="\r")

with open(out, "w") as f:
    json.dump({"origin": [x, y], "buildings": buildings}, f)
print(f"\n{len(buildings)} gebouwdelen opgeslagen in {out}")
