#!/usr/bin/env python3
"""Make the shapes of Sierra Leone's coast map: maps/sierra_leone_coast/shapes.js.

    python3 tools/sierra_leone_coast.py FOLDER

  FOLDER   the unzipped data/sierra_leone/sle_admin_boundaries_unofficial.geojson.zip (sle_admin0, 2, 3 .geojson)

Needs shapely. Everything comes from SINGE's own Sierra Leone boundary data (CC BY-IGO, see data/sierra_leone/README.md),
with lines drawn here by hand where the data has none (the owner's choices, 2026-11-30):

  Water (bays and estuaries): an outline drawn by hand round each, with the land cut out of it, so the coast is the
    data's. The Sierra Leone River runs from the line between Cape Sierra Leone and Tagrin Point up to where the Rokel and
    Port Loko Creek meet; the Scarcies estuary is where the Great and Little Scarcies meet the sea; Yawri Bay runs from
    the Peninsula's south tip to the Shenge Peninsula; the Sherbro River is the water behind Sherbro Island.
  Shores and peninsulas: the Freetown Peninsula is the Western Area west of 12.97 W (its neck at Waterloo); the Bullom
    Shore is Kaffu Bullom chiefdom; the Shenge Peninsula is the land west of 12.78 W at Shenge; Turner's Peninsula is
    the land within about 4 km of the open sea from Sherbro Island to Sulima (the data has no lagoons to divide it).
  Islands: the data's own (Sherbro, the Banana Islands, the Turtle Islands, Plantain Island, Tasso Island as its
    chiefdom, Bunce Island). Tiwai Island, in the Moa River, is joined to the mainland in the data (the chiefdom borders
    run through the river), so it is drawn here as an oval of about 12 km2 where it is, with the river round it.
  Capes: points (circles) at the data's coastline: the Peninsula's north-west tip (Cape Sierra Leone), Kaffu Bullom's
    south tip (Tagrin Point) and Sherbro Island's west tip (Cape St Ann).
  The rest of the land is drawn grey, district by district.
"""
import json
import math
import os
import sys

from shapely.geometry import shape, box, Polygon, Point, LineString
from shapely.ops import unary_union
from shapely.affinity import scale as shp_scale

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
BOUNDS = [-13.40, 6.85, -11.15, 9.15]       # west, south, east, north
K = 500                                     # map units per degree (as the districts map)

WATER = {
    'Sierra Leone River': [(-13.300, 8.488), (-13.163, 8.512), (-13.12, 8.56), (-13.05, 8.60), (-12.97, 8.62),
                           (-12.90, 8.60), (-12.88, 8.53), (-12.95, 8.44), (-13.05, 8.39), (-13.13, 8.44), (-13.22, 8.48)],
    'Scarcies estuary': [(-13.285, 8.84), (-13.285, 8.96), (-13.15, 8.975), (-13.05, 8.93), (-13.05, 8.86), (-13.16, 8.84)],
    'Yawri Bay': [(-13.155, 8.163), (-13.07, 8.262), (-12.97, 8.255), (-12.89, 8.15), (-12.87, 8.0), (-12.92, 7.93),
                  (-12.975, 7.915)],
    'Sherbro River': [(-12.975, 7.905), (-12.945, 7.62), (-12.85, 7.665), (-12.6, 7.665), (-12.5, 7.62), (-12.45, 7.5),
                      (-12.41, 7.40), (-12.33, 7.42), (-12.30, 7.6), (-12.4, 7.75), (-12.6, 7.82), (-12.8, 7.88)],
}
TIWAI = (-11.35, 7.55)                      # its middle: an oval along the river (to the south-west)


def load(folder, name):
    return json.load(open(os.path.join(folder, name + '.geojson'), encoding='utf-8'))['features']


def parts(g):
    return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon' and not p.is_empty]


def X(lon):
    return (lon - BOUNDS[0]) * K


def Y(lat):
    return (BOUNDS[3] - lat) * K


def path(g, tol):
    out = []
    for p in parts(g.simplify(tol, preserve_topology=True)):
        for ring in [p.exterior] + list(p.interiors):
            pts = list(ring.coords)[:-1]
            if len(pts) < 3:
                continue
            out.append('M' + 'L'.join('%.1f %.1f' % (X(x), Y(y)) for x, y in pts) + 'Z')
    return ''.join(out)


def size(g):
    b = g.bounds
    return round(max(b[2] - b[0], b[3] - b[1]) * K, 1)


def mark(pt):
    return [round(X(pt.x), 1), round(Y(pt.y), 1)]


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    folder = sys.argv[1]
    land = unary_union([shape(f['geometry']).buffer(0) for f in load(folder, 'sle_admin0')])
    islands = sorted(parts(land), key=lambda p: -p.area)
    mainland, sherbro = islands[0], islands[1]
    chiefdom = {f['properties']['adm3_name']: shape(f['geometry']).buffer(0) for f in load(folder, 'sle_admin3')}
    districts = [(f['properties']['adm2_name'], shape(f['geometry']).buffer(0)) for f in load(folder, 'sle_admin2')]

    def isles(b):
        return unary_union([p for p in islands[2:] if p.within(b) or p.intersection(b).area > 0.5 * p.area])

    places = []      # (name, kind, geometry, point or None for a circle)
    for name, ring in WATER.items():
        places.append((name, 'water', Polygon(ring).buffer(0).difference(land), None))
    west = [g for n, g in districts if n.startswith('Western Area')]
    peninsula = max(parts(unary_union(west).intersection(box(-13.4, 8.1, -12.97, 8.55))), key=lambda p: p.area)
    places.append(('Freetown Peninsula', 'land', peninsula, None))
    places.append(('Bullom Shore', 'land', chiefdom['Kaffu Bullom'].intersection(mainland), None))
    shenge = max(parts(mainland.intersection(box(-13.0, 7.86, -12.78, 7.98))), key=lambda p: p.area)
    places.append(('Shenge Peninsula', 'land', shenge, None))
    # Turner's Peninsula: the land within about 4 km of the open sea, from Sherbro Island's east end to Sulima
    coast = []
    pts = list(mainland.exterior.coords)
    for a, b in zip(pts, pts[1:]):
        mx, my = (a[0] + b[0]) / 2, (a[1] + b[1]) / 2
        if -12.53 < mx < -11.56 and my < 7.395 and not land.contains(Point(mx - 0.006, my - 0.008)):
            coast.append(LineString([a, b]))
    turner = max(parts(unary_union(coast).buffer(0.035).intersection(mainland)), key=lambda p: p.area)
    places.append(("Turner's Peninsula", 'land', turner, None))
    places.append(('Sherbro Island', 'land', sherbro, None))
    for name, b in [('Banana Islands', box(-13.27, 8.04, -13.1, 8.17)), ('Turtle Islands', box(-13.1, 7.57, -12.97, 7.69)),
                    ('Plantain Island', box(-13.02, 7.9, -12.96, 7.93)), ('Bunce Island', box(-13.06, 8.56, -13.02, 8.59))]:
        g = isles(b)
        places.append((name, 'land', g, g.centroid))
    tasso = chiefdom['Tasso Island'].intersection(land)
    places.append(('Tasso Island', 'land', tasso, tasso.representative_point()))
    oval = shp_scale(Point(TIWAI).buffer(1, 32), 0.024, 0.014)
    oval = Polygon([((x - TIWAI[0]) * math.cos(0.6) - (y - TIWAI[1]) * math.sin(0.6) + TIWAI[0],
                     (x - TIWAI[0]) * math.sin(0.6) + (y - TIWAI[1]) * math.cos(0.6) + TIWAI[1]) for x, y in oval.exterior.coords])
    places.append(('Tiwai Island', 'land', oval, Point(TIWAI)))
    # capes: the coastline's own points
    pen_pts = [Point(c) for c in peninsula.exterior.coords if c[1] > 8.47]
    places.append(('Cape Sierra Leone', 'point', None, min(pen_pts, key=lambda p: p.x)))
    bullom = max(parts(chiefdom['Kaffu Bullom'].intersection(mainland)), key=lambda p: p.area)
    places.append(('Tagrin Point', 'point', None, min((Point(c) for c in bullom.exterior.coords), key=lambda p: p.y)))
    places.append(('Cape St Ann', 'point', None, min((Point(c) for c in sherbro.exterior.coords), key=lambda p: p.x)))

    regions = []
    taken = unary_union([g for n, k, g, p in places if k == 'land'] + [oval.buffer(0.004)])
    for name, g in sorted(districts):                # the rest of the land: grey, by district
        rest = g.intersection(land).difference(taken)
        if not rest.is_empty:
            regions.append({'name': name + ' District', 'd': path(rest, 0.002), 'off': 1})
    river = oval.buffer(0.004).difference(oval)      # the Moa round Tiwai Island
    regions.append({'name': 'Moa River', 'd': path(river, 0.0005), 'off': 1, 'kind': 'water'})
    for name, kind, g, pt in places:
        r = {'name': name}
        if kind == 'water':
            r['kind'] = 'water'
        if g is not None:
            r['d'] = path(g, 0.0008 if size(g) < 40 else 0.002)
            r['sz'] = size(g)
            if r['sz'] < 40:
                r['small'] = 1
        else:
            r['d'] = ''
            r['sz'] = 0
        if pt is not None:
            r['mk'] = mark(pt)
        regions.append(r)
    out = {'id': 'sierra_leone_coast', 'bounds': BOUNDS, 'scale': K, 'regions': regions}
    dest = os.path.join(ROOT, 'maps', 'sierra_leone_coast', 'shapes.js')
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, 'w', encoding='utf-8') as f:
        f.write('/* Map SHAPES file for Sierra Leone\'s coast, generated by tools/sierra_leone_coast.py - do not edit by hand.\n'
                '   From SINGE\'s Sierra Leone boundary data (data/sierra_leone/, CC BY-IGO), with lines drawn by hand: the tool\n'
                '   says where. Fields as in maps/sierra_leone/shapes.js, and: kind "water" (a bay or estuary), off (grey, not in\n'
                '   the game), mk (where a small place\'s circle goes, in map units) and sz (its size in map units). A cape is a\n'
                '   circle only (no outline). */\n')
        f.write('(window.GeoMapShapes = window.GeoMapShapes || []).push(' + json.dumps(out, separators=(',', ':'), ensure_ascii=False) + ');\n')
    print(dest, os.path.getsize(dest) // 1024, 'KB')
    for r in regions:
        if not r.get('off'):
            print('  %-20s sz %6s %s' % (r['name'], r.get('sz'), r.get('mk', '')))


if __name__ == '__main__':
    main()
