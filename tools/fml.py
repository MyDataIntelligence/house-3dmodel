"""Inlezen van een Floorplanner-project (.fml, JSON). Alle maten in cm, y-as naar beneden."""
import json
import math

# Floorplanner-rollen van ruimtes, voor zover ze in deze tekening voorkomen
ROLE_NAMES = {0: "woonkamer", 2: "keuken", 3: "slaapkamer", 5: "badkamer", 7: "hal",
              9: "berging", 10: "kast", 15: "balkon"}


def load(path):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def room_name(area):
    role, size = area.get("role"), polygon_area(area["poly"])
    if role == 99:
        return "schacht"
    if role == 5 and size < 2:
        return "toilet"
    if role == 3 and size < 3:
        return "kast"
    for n in (area.get("customName"), area.get("name")):
        if n and n.strip():
            return n.strip()
    return ROLE_NAMES.get(role, "")


def polygon_area(poly):
    s = 0.0
    for i, p in enumerate(poly):
        q = poly[(i + 1) % len(poly)]
        s += p["x"] * q["y"] - q["x"] * p["y"]
    return abs(s) / 2 / 10000  # m²


def openings(wall):
    """Geeft per opening het middelpunt, de hoek en de maten."""
    a, b = wall["a"], wall["b"]
    dx, dy = b["x"] - a["x"], b["y"] - a["y"]
    for o in wall["openings"]:
        yield {
            "type": o["type"],
            "x": a["x"] + o["t"] * dx,
            "y": a["y"] + o["t"] * dy,
            "angle": math.atan2(dy, dx),
            "width": o["width"],
            "height": o["z_height"],
            "elevation": o.get("z", 0),
            "thickness": wall["thickness"],
            "mirrored": o.get("mirrored", [0, 0]),
        }
