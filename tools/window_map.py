"""Shared helpers for the country maps drawn as a window on the world (tools/east_asia.py, tools/guianas.py): the
Miller projection of the World map (scaled up, and squeezed sideways where the map is far from the equator), shared
borders simplified once (tools/world.py's Simplifier), and the shapes file the game reads (like
tools/british_isles.py's).

Each region is a dict: name, kind ('un' for a country or a place of the game's own, 'part' for a part of a country,
'neighbour' for grey land), geom (shapely, in longitude/latitude), and optionally part_of (its country), join (one
place made of parts of two countries: tools/world.py's JOIN), chain (a shapely polygon whose outline is drawn dashed
round the place and can be clicked: tools/world.py's "ch"), mk (lon, lat: where its circle and keyboard ring go, for
a place with no shape of its own), and code.
"""
import json
import os
import sys
import zipfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from world import Simplifier, bbox, ring_area, ring_centroid, miller  # noqa: E402

from shapely.geometry import MultiPolygon, Polygon, shape  # noqa: E402


def read_zip(path):
    """the features of a GeoJSON file, zipped (data/**.geojson.zip) or not"""
    if path.endswith('.zip'):
        with zipfile.ZipFile(path) as z:
            name = [n for n in z.namelist() if n.endswith('.geojson')][0]
            return json.loads(z.read(name).decode('utf-8'))['features']
    with open(path, encoding='utf-8') as fh:
        return json.load(fh)['features']


def to_polys(geom):
    """shapely geometry -> [[outer ring, hole, ...], ...] as lists of (lon, lat)"""
    if geom is None or geom.is_empty:
        return []
    parts = geom.geoms if hasattr(geom, 'geoms') else [geom]
    return [[list(p.exterior.coords)] + [list(h.coords) for h in p.interiors] for p in parts
            if isinstance(p, Polygon) and p.area > 0]


def polygons(geom):
    return [p for p in (geom.geoms if hasattr(geom, 'geoms') else [geom]) if isinstance(p, Polygon) and not p.is_empty]


def multi(polys):
    return MultiPolygon([p for p in polys if not p.is_empty])


class Projection:
    def __init__(self, k, x_scale, lat_top=84.0):
        self.k, self.x_scale, self.lat_top = k, x_scale, lat_top

    def x(self, lon):
        return (lon + 180.0) * self.k * self.x_scale

    def y(self, lat):
        return (miller(self.lat_top) - miller(lat)) * self.k

    def path(self, polys, decimals=0):
        d = []
        for poly in polys:
            for ring in poly:
                pts, last = [], None
                for lon, lat in ring:
                    q = (round(self.x(lon), decimals), round(self.y(lat), decimals))
                    if decimals == 0:
                        q = (int(q[0]), int(q[1]))
                    if q != last:
                        pts.append(q)
                        last = q
                if len(pts) > 1 and pts[0] == pts[-1]:
                    pts.pop()
                if len(pts) < 3:
                    continue
                fmt = (lambda v: '%d' % v) if decimals == 0 else (lambda v: ('%.*f' % (decimals, v)).rstrip('0').rstrip('.'))
                d.append('M%s,%s' % (fmt(pts[0][0]), fmt(pts[0][1])) + 'l' + ' '.join(
                    '%s,%s' % (fmt(pts[i][0] - pts[i - 1][0]), fmt(pts[i][1] - pts[i - 1][1])) for i in range(1, len(pts))) + 'z')
        return ''.join(d)


def write_shapes(out, map_id, regions, proj, tolerance, head, small_px=150, lakes=None, decimals=0):
    """Simplify every region's shape (shared borders once) and write the shapes file."""
    simp = Simplifier(tolerance)
    for r in regions:
        r['polys'] = to_polys(r.get('geom'))
        for poly in r['polys']:
            for ring in poly:
                simp.register(ring, r['name'])
    for r in regions:
        out_polys = []
        for poly in r['polys']:
            rings = []
            for k, ring in enumerate(poly):
                bx = bbox(ring)
                if k > 0 and max(bx[2] - bx[0], bx[3] - bx[1]) < 0.05:    # tiny holes are dropped
                    continue
                s = simp.simplify(ring)
                if len(s) < 3:
                    s = [tuple(q) for q in ring][:-1]
                rings.append(s)
            if rings:
                out_polys.append(rings)
        r['polys'] = out_polys

    out_regions = []
    for r in regions:
        rec = {'name': r['name'], 'code': r.get('code', r['name'][:3].upper()), 'kind': r['kind'],
               'cont': r.get('cont', ''), 'sub': r.get('sub', ''), 'd': proj.path(r['polys'], decimals)}
        if r['polys']:
            best = max(r['polys'], key=lambda poly: abs(ring_area(poly[0])))
            bx = bbox(best[0])
            cx, cy = ring_centroid(best[0])
            size = max((bx[2] - bx[0]) * proj.k * proj.x_scale, (miller(bx[3]) - miller(bx[1])) * proj.k)
            rec['sz'] = int(round(size))
            rec['mk'] = [int(round(proj.x(cx))), int(round(proj.y(cy)))]
            if size < small_px:
                rec['small'] = 1                                # a wide invisible click area / a circle
        if r.get('mk'):
            rec['mk'] = [int(round(proj.x(r['mk'][0]))), int(round(proj.y(r['mk'][1])))]
            rec.setdefault('sz', r.get('sz', 0))
        if r['kind'] == 'un':
            rec['un'] = 1                                       # in colour in 'un' scope
        for k in ('part_of', 'join'):
            if r.get(k):
                rec[k] = r[k]
        if r.get('chain') is not None:
            rec['ch'] = proj.path(to_polys(r['chain']))
        if not rec['d'] and not rec.get('mk'):
            rec.pop('d')
            rec['d'] = ''                                       # (a country made only of parts: its parts carry the shapes)
        out_regions.append(rec)

    W = int(round(360 * proj.k * proj.x_scale))
    H = int(round((miller(proj.lat_top) - miller(-60.0)) * proj.k))
    data = {'id': map_id,
            'projection': {'type': 'miller', 'k': proj.k, 'lat_top': proj.lat_top, 'lat_bottom': -60.0, 'x_scale': proj.x_scale},
            'scale': proj.k, 'size': [W, H], 'wrap': True, 'insets': [], 'lakes': lakes or [], 'regions': out_regions}
    text = head + '(window.GeoMapShapes = window.GeoMapShapes || []).push(' + \
        json.dumps(data, ensure_ascii=False, separators=(',', ':')) + ');\n'
    os.makedirs(os.path.dirname(out) or '.', exist_ok=True)
    with open(out, 'w', encoding='utf-8') as fh:
        fh.write(text)
    print('wrote %s (%d KB), %d regions' % (out, len(text) // 1024, len(out_regions)))


def snap_to(unit, others, country, grow):
    """A county from geoBoundaries made to fit Natural Earth: grown by "grow" degrees (to reach the river border
    where geoBoundaries' line stops short), cut to Natural Earth's country, and kept out of its neighbouring counties
    (so the inland edges are geoBoundaries' and the border with the next country is Natural Earth's)."""
    g = unit.buffer(grow).intersection(country)
    for o in others:
        g = g.difference(o)
    return g


def feature_geom(f):
    return shape(f['geometry']).buffer(0)
