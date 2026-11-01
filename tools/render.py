"""Tekent elke verdieping uit een .fml als PNG, ter controle van de geconverteerde data.

Gebruik: python tools/render.py bron/funda/statenweg-115a.fml plattegronden/
"""
import math
import sys
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Polygon

from fml import load, room_name, polygon_area, openings


def wall_poly(w):
    a, b = w["a"], w["b"]
    dx, dy = b["x"] - a["x"], b["y"] - a["y"]
    n = math.hypot(dx, dy) or 1
    nx, ny = -dy / n * w["thickness"] / 2, dx / n * w["thickness"] / 2
    return [(a["x"] + nx, a["y"] + ny), (b["x"] + nx, b["y"] + ny),
            (b["x"] - nx, b["y"] - ny), (a["x"] - nx, a["y"] - ny)]


def render(floor, out):
    ds = floor["designs"][0]
    fig, ax = plt.subplots(figsize=(10, 10))
    for s in ds["surfaces"]:
        ax.add_patch(Polygon([(p["x"], p["y"]) for p in s["poly"]], fc="#e6e6e6", ec="none"))
    for a in ds["areas"]:
        pts = [(p["x"], p["y"]) for p in a["poly"]]
        ax.add_patch(Polygon(pts, fc=a.get("color") or "#f3ead8", ec="#999", lw=0.5, alpha=0.6))
        cx = sum(p[0] for p in pts) / len(pts)
        cy = sum(p[1] for p in pts) / len(pts)
        ax.text(cx, cy, f"{room_name(a)}\n{polygon_area(a['poly']):.1f} m²", ha="center", va="center", fontsize=7)
    for w in ds["walls"]:
        ax.add_patch(Polygon(wall_poly(w), fc="#222", ec="none"))
        for o in openings(w):
            c, s = math.cos(o["angle"]), math.sin(o["angle"])
            h = o["width"] / 2
            ax.plot([o["x"] - c * h, o["x"] + c * h], [o["y"] - s * h, o["y"] + s * h],
                    color="#4a90d9" if o["type"] == "window" else "#d98c4a", lw=3)
    ax.set_aspect("equal")
    ax.autoscale_view()
    ax.invert_yaxis()
    ax.set_title(floor["name"])
    ax.axis("off")
    fig.savefig(out, dpi=130, bbox_inches="tight")
    plt.close(fig)


if __name__ == "__main__":
    project = load(sys.argv[1])
    outdir = Path(sys.argv[2])
    outdir.mkdir(exist_ok=True)
    for f in project["floors"]:
        render(f, outdir / f"{f['name'].lower().replace(' ', '-')}.png")
