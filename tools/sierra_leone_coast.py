#!/usr/bin/env python3
"""Make the shapes of Sierra Leone's coast, rivers, and lakes map: maps/sierra_leone_coast/shapes.js.

    python3 tools/sierra_leone_coast.py FOLDER

  FOLDER   the unzipped data/sierra_leone/sle_admin_boundaries_unofficial.geojson.zip (sle_admin0, 2, 3 .geojson)

It also reads the rivers and lakes in data/sierra_leone/physical/ (made by tools/sierra_leone_physical.py). Needs shapely.
The coast comes from SINGE's own Sierra Leone boundary data (CC BY-IGO, see data/sierra_leone/README.md), with lines
drawn here where the data has none (the owner's choices, 2026-11-30 and 2026-12-03; docs/SIERRA_LEONE_PHYSICAL.md):

  Estuaries and bays: the water behind a straight mouth line between two headlands (ESTUARIES: the first edges of each
    outline are its mouths; the rest of the outline lies on land), with the land cut out, so the coast and every creek
    joined to the water are the data's own. The Sherbro River Estuary's outline follows Sherbro Island's south shore.
  Rivers: the ten main rivers (with the Meli and the Morro on the borders), as bands about 1.3 km wide (wider for more water), cut where they reach an estuary or a
    lake (a river's end near a lake is joined to its edge). The main tributaries are drawn faint, not in the game. The
    Moa River runs round Tiwai Island.
  Lakes: Lake Sonfon and the Bumbuna reservoir are drawn about 450 m wider on every side than they are (LAKE_WIDER), so
    they show beside their rivers, and have a circle while small on screen; Lake Mape and Lake Mabesi as they are.
  Shores and peninsulas: the Freetown Peninsula is the Western Area west of 12.97 W (its neck at Waterloo); the Bullom
    Shore is Kaffu Bullom chiefdom; the Shenge Peninsula is the land west of 12.78 W at Shenge; Turner's Peninsula is
    the land between the sea and the Kittam, the Waanje, and Lakes Mape and Mabesi, then a line from Lake Mabesi to the
    Moa, so it ends at Sulima (TURNER_EAST: the data has no lagoons there to divide it).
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
BOUNDS = [-13.45, 6.85, -10.20, 10.05]      # west, south, east, north: the whole country
K = 500                                     # map units per degree (as the districts map)

# ESTUARIES: (outline, number of mouth lines at its start). The outline's first points are the mouths' ends (headlands);
# the rest lies on land, far enough inland to take in every creek. 'SHERBRO_SOUTH' stands for Sherbro Island's south
# shore, from Cape St Ann to the island's south-east tip, so the open sea south of the island is not in the estuary.
ESTUARIES = {
    'Sierra Leone River Estuary': [(-13.300, 8.497), (-13.156, 8.513), (-13.16, 8.72), (-12.80, 8.72), (-12.80, 8.33),
                                   (-13.20, 8.33), (-13.22, 8.46)],                     # Cape Sierra Leone - Tagrin Point
    'Scarcies River Estuary': [(-13.262, 8.950), (-13.236, 8.905), (-13.205, 8.857), (-13.10, 8.80), (-12.95, 8.80),
                               (-12.95, 9.10), (-13.27, 9.10)],                         # across Kortimaw Island
    'Yawri Bay': [(-13.166, 8.170), (-12.956, 7.921), (-12.85, 7.905), (-12.70, 7.85), (-12.65, 8.0), (-12.82, 8.10),
                  (-12.90, 8.30), (-13.10, 8.30)],                                       # Cape Shilling - Shenge Point
    'Sherbro River Estuary': [(-12.956, 7.921), 'SHERBRO_SOUTH', (-12.50, 7.376), (-12.45, 7.382), (-12.30, 7.36),
                              (-12.25, 7.85), (-12.70, 7.85), (-12.85, 7.905)],          # Shenge Point - Cape St Ann, and
}                                                                                         # the gap by Turner's Peninsula
TURNER_EAST = [(-11.681, 7.17), (-11.5375, 7.05)]   # Turner's Peninsula's inland edge from Lake Mabesi to the Moa
TURNER_SEED = (-12.2, 7.325)                       # a point on Turner's Peninsula, near its middle
LAKE_WIDER = {'Lake Sonfon': 0.004, 'Bumbuna reservoir': 0.004}     # degrees added on every side (about 450 m)
RIVER_HALF = 0.0055                         # half the width of a river band (degrees), plus up to RIVER_MORE for more water
RIVER_MORE = 0.003
TRIBUTARY_HALF = 0.0025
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
    waters = {}
    for name, ring in ESTUARIES.items():
        if 'SHERBRO_SOUTH' in ring:
            cs = list(sherbro.exterior.coords)[:-1]
            iw = min(range(len(cs)), key=lambda i: cs[i][0])                                   # Cape St Ann
            ie = min(range(len(cs)), key=lambda i: (cs[i][0] + 12.578) ** 2 + (cs[i][1] - 7.383) ** 2)   # south-east tip
            arcs = [cs[iw:ie + 1] if iw <= ie else cs[iw:] + cs[:ie + 1], (cs[ie:iw + 1] if ie <= iw else cs[ie:] + cs[:iw + 1])[::-1]]
            south = min(arcs, key=lambda r: sum(y for x, y in r) / len(r))
            k = ring.index('SHERBRO_SOUTH')
            ring = ring[:k] + south + ring[k + 1:]
        water = Polygon(ring).buffer(0).difference(land)
        main = max(parts(water), key=lambda p: p.area)
        waters[name] = main
        places.append((name, 'water', main, None))
    # lakes and rivers (data/sierra_leone/physical/)
    phys = os.path.join(ROOT, 'data', 'sierra_leone', 'physical')
    lakes = []
    for f in load(phys, 'lakes'):
        n = f['properties']['name']
        g = shape(f['geometry']).buffer(LAKE_WIDER.get(n, 0))
        lakes.append((n, g))
    lake_all = unary_union([g for n, g in lakes])
    est_all = unary_union(list(waters.values()))
    rivers, tributaries = [], []
    for f in load(phys, 'rivers'):
        line = shape(f['geometry']).difference(est_all).difference(lake_all.buffer(0.006))
        segs = []
        for l in [q for q in getattr(line, 'geoms', [line]) if q.geom_type == 'LineString' and q.length > 0.03]:
            cs = list(l.coords)
            for end in (0, -1):                                      # a river's end near a lake: joined to its edge
                pt = Point(cs[end])
                if 0 < lake_all.distance(pt) < 0.012:
                    q = lake_all.boundary.interpolate(lake_all.boundary.project(pt))
                    cs.insert(0, (q.x, q.y)) if end == 0 else cs.append((q.x, q.y))
            segs.append(LineString(cs))
        if f['properties']['kind'] == 'main':
            flow = f['properties']['flow_m3s']
            band = unary_union([q.buffer(RIVER_HALF + RIVER_MORE * min(flow, 900) / 900, cap_style='round') for q in segs])
            rivers.append((f['properties']['name'], band))
        else:
            tributaries.append(unary_union([q.buffer(TRIBUTARY_HALF) for q in segs]))
    west = [g for n, g in districts if n.startswith('Western Area')]
    peninsula = max(parts(unary_union(west).intersection(box(-13.4, 8.1, -12.97, 8.55))), key=lambda p: p.area)
    places.append(('Freetown Peninsula', 'land', peninsula, None))
    places.append(('Bullom Shore', 'land', chiefdom['Kaffu Bullom'].intersection(mainland), None))
    shenge = max(parts(mainland.intersection(box(-13.0, 7.86, -12.78, 7.98))), key=lambda p: p.area)
    places.append(('Shenge Peninsula', 'land', shenge, None))
    # Turner's Peninsula: the land between the sea and the Kittam, the Waanje, and Lakes Mape and Mabesi, then a line from
    # Lake Mabesi to the Moa, which ends it at Sulima (about 113 km from its west tip, as sources give its length)
    edge = [g for n, g in lakes if n in ('Lake Mape', 'Lake Mabesi')]
    for f in load(phys, 'rivers'):
        if f['properties']['name'] in ('Sewa River/Kittam River', 'Waanje River', 'Moa River/Makona River'):
            g = shape(f['geometry'])
            edge.append(g.buffer(0.001))
            if f['properties']['name'].startswith('Sewa'):          # the Kittam's mouth: joined to the estuary's shore
                ends = [c for l in getattr(g, 'geoms', [g]) for c in (l.coords[0], l.coords[-1])]
                end = Point(min(ends, key=lambda c: mainland.exterior.distance(Point(c))))
                shore = mainland.exterior.interpolate(mainland.exterior.project(end))
                edge.append(LineString([end, shore]).buffer(0.001))
    mabesi = dict(lakes)['Lake Mabesi']
    start = mabesi.exterior.interpolate(mabesi.exterior.project(Point(TURNER_EAST[0])))
    edge.append(LineString([start] + TURNER_EAST).buffer(0.001))
    cut = mainland.intersection(box(-12.6, 6.9, -11.4, 7.45)).difference(unary_union(edge))
    turner = min((p for p in parts(cut) if p.intersects(Point(TURNER_SEED).buffer(0.01))), key=lambda p: p.area)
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
    for i, (n, g) in enumerate(rivers):                  # the Moa River runs round Tiwai Island
        if n.startswith('Moa River'):
            rivers[i] = (n, unary_union([g, oval.buffer(RIVER_HALF + RIVER_MORE)]).difference(oval))
    places += [(n, 'river', g, None) for n, g in rivers]
    for n, g in lakes:
        places.append((n, 'lake', g, g.representative_point() if n in LAKE_WIDER else None))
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
    for i, g in enumerate(tributaries):               # the main tributaries: faint, not in the game
        regions.append({'name': 'Tributary %d' % (i + 1), 'd': path(g, 0.001), 'off': 1, 'kind': 'river'})
    for name, kind, g, pt in places:
        r = {'name': name}
        if kind in ('water', 'river', 'lake'):
            r['kind'] = kind
        if g is not None:
            r['d'] = path(g, 0.0008 if size(g) < 40 or kind in ('water', 'river', 'lake') else 0.002)
            r['sz'] = size(g)
            if kind == 'lake' and name in LAKE_WIDER:      # its circle shows while the lake is narrow on screen
                b = g.bounds
                r['sz'] = round(min(b[2] - b[0], b[3] - b[1]) * K, 1)
            if r['sz'] < 40 or kind == 'river':          # (a river: a wide invisible edge, so it is easy to tap)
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
        f.write('/* Map SHAPES file for Sierra Leone\'s coast, rivers, and lakes, generated by tools/sierra_leone_coast.py - do not\n'
                '   edit by hand. From SINGE\'s Sierra Leone boundary data (data/sierra_leone/, CC BY-IGO), HydroRIVERS, HydroLAKES\n'
                '   and Copernicus GLO-90 (data/sierra_leone/physical/), with lines drawn by hand: the tool says where. Fields as in\n'
                '   maps/sierra_leone/shapes.js, and: kind "water" (a bay or estuary), "river" or "lake", off (grey or faint, not\n'
                '   in the game), mk (where a small place\'s circle goes, in map units) and sz (its size in map units). A cape is a\n'
                '   circle only (no outline). */\n')
        f.write('(window.GeoMapShapes = window.GeoMapShapes || []).push(' + json.dumps(out, separators=(',', ':'), ensure_ascii=False) + ');\n')
    print(dest, os.path.getsize(dest) // 1024, 'KB')
    for r in regions:
        if not r.get('off'):
            print('  %-20s sz %6s %s' % (r['name'], r.get('sz'), r.get('mk', '')))


if __name__ == '__main__':
    main()
