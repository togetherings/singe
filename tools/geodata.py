#!/usr/bin/env python3
"""Make SINGE's published geodata, for other programs to use: data/geodata/ and the geodata zip of a release.

    python3 tools/geodata.py            writes data/geodata/places.json and groupings.json
    python3 tools/geodata.py --check    exits with an error if those two files are out of date
    python3 tools/geodata.py --zip OUT  also writes the zip for a release (with the shapes as GeoJSON)

It reads the game's own files, so the published data is always what the game shows:

  maps/places/places.js and lang/<code>.json   the place catalogue: names, capitals, notes, flags, claims
  maps/world/shapes.js                         each place's kind, codes, continent, sub-region, and shape
  maps/<continent>/settings.js                 SINGE's regions (the places of each continent map)
  maps/continents/settings.js and shapes.js    the Continents map's models and land pieces

Standard library only, and Node (for the Continents map's settings); --zip also needs shapely. data/geodata/README.md explains the files for the people who use them.
"""
import io
import json
import math
import os
import re
import subprocess
import sys
import unicodedata
import zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'data', 'geodata')
LANGUAGES = ['en', 'fr']                       # the languages whose names and notes are published
CONTINENT_MAPS = ['africa', 'asia', 'europe', 'north_america', 'south_america', 'oceania']
FORMAT = 1                                     # raised when a field changes meaning or goes away


# ---- reading the game's JavaScript files (plain object literals: no code) ----
def js_object(text):
    """The first object literal pushed or assigned in a settings file, as Python data."""
    start = min(i for i in (text.find('.push('), text.find('= {')) if i >= 0)
    i = text.index('{', start)
    out, depth, j = [], 0, i
    while j < len(text):
        c = text[j]
        if c in '\'"':                                   # a string: copied as a JSON string
            q, k, s = c, j + 1, []
            while text[k] != q:
                if text[k] == '\\':
                    s.append({'n': '\n', 't': '\t'}.get(text[k + 1], text[k + 1]))
                    k += 2
                else:
                    s.append(text[k])
                    k += 1
            out.append(json.dumps(''.join(s), ensure_ascii=False))
            j = k + 1
            continue
        if text.startswith('//', j):
            j = text.index('\n', j)
            continue
        if text.startswith('/*', j):
            j = text.index('*/', j) + 2
            continue
        m = re.match(r'[A-Za-z_$][\w$]*', text[j:])
        if m:
            word = m.group(0)
            after = text[j + len(word):].lstrip()
            out.append(json.dumps(word) if after.startswith(':') and word not in ('true', 'false', 'null') else word)
            j += len(word)
            continue
        if c == '{' or c == '[':
            depth += 1
        elif c == '}' or c == ']':
            depth -= 1
            while out and out[-1].strip() == '':
                out.pop()
            if out and out[-1] == ',':
                out.pop()                                # (a trailing comma)
        out.append(c)
        j += 1
        if depth == 0:
            break
    return json.loads(''.join(out))


def shapes_of(name):
    text = open(os.path.join(ROOT, 'maps', name, 'shapes.js'), encoding='utf-8').read()
    return json.loads(text[text.index('.push(') + 6:text.rindex(')')])


def settings_of(name):
    return js_object(open(os.path.join(ROOT, 'maps', name, 'settings.js'), encoding='utf-8').read())


def continents_settings():
    """The Continents map's settings build their models with a little code, so Node runs the file."""
    js = ('global.window = {}; require(%s); console.log(JSON.stringify(window.GeoMapSettings[0]));'
          % json.dumps(os.path.join(ROOT, 'maps', 'continents', 'settings.js')))
    return json.loads(subprocess.check_output(['node', '-e', js]))


def text_of(folder, code):
    path = os.path.join(ROOT, 'maps', folder, 'lang', code + '.json')
    return json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {}


# ---- the World map's projection (tools/world.py): Miller, 20 units per degree, from 180° W and 84° N ----
def miller_inverse(y_deg):
    return math.degrees((math.atan(math.exp(math.radians(y_deg) / 1.25)) - math.pi / 4) / 0.4)


def lonlat(x, y, proj):
    k, top = proj['k'], proj['lat_top']
    y_top = math.degrees(1.25 * math.log(math.tan(math.pi / 4 + 0.4 * math.radians(top))))
    return round(x / k - 180.0, 3), round(miller_inverse(y_top - y / k), 3)


def rings_of(d):
    """An SVG path of the shapes file (M x,y l dx,dy ... z) as rings of map units."""
    rings = []
    for part in re.findall(r'M([^M]*)', d):
        nums = [float(v) for v in re.findall(r'-?\d*\.?\d+', part.split('l')[0])]
        x, y = nums[0], nums[1]
        ring = [(x, y)]
        rel = part.split('l', 1)[1] if 'l' in part else ''
        vals = [float(v) for v in re.findall(r'-?\d*\.?\d+', rel.replace('z', ''))]
        for i in range(0, len(vals) - 1, 2):
            x, y = x + vals[i], y + vals[i + 1]
            ring.append((x, y))
        if len(ring) >= 3:
            ring.append(ring[0])
            rings.append(ring)
    return rings


def area(ring):
    return sum(a[0] * b[1] - b[0] * a[1] for a, b in zip(ring, ring[1:])) / 2


def geometry(d, proj):
    """A MultiPolygon: each outer ring with the holes inside it (a hole is a ring inside another ring)."""
    rings = rings_of(d)
    outer, holes = [], []
    for r in rings:
        inside = any(contains(o, r[0]) for o in rings if o is not r and abs(area(o)) > abs(area(r)))
        (holes if inside else outer).append(r)
    polys = []
    for o in outer:
        poly = [o] + [h for h in holes if contains(o, h[0])]
        out = []
        for i, r in enumerate(poly):
            pts = [lonlat(x, y, proj) for x, y in r]
            mean = sum(p[0] for p in pts) / len(pts)          # a ring drawn past 180° (the map wraps): moved back
            shift = -360 if mean > 180 else 360 if mean < -180 else 0
            pts = [[round(p[0] + shift, 3), p[1]] for p in pts]
            if (area(pts) > 0) != (i == 0):                    # GeoJSON: outer rings anticlockwise, holes clockwise
                pts.reverse()
            out.append(pts)
        polys.append(out)
    return {'type': 'MultiPolygon', 'coordinates': polys}


def valid(geom):
    """The map's outlines are simplified for drawing, and some cross themselves: repaired with shapely (needed for --zip
    only), to 0.001° (about 100 m), outer rings anticlockwise."""
    import shapely
    from shapely.geometry import shape, mapping, MultiPolygon
    from shapely.geometry.polygon import orient
    g = shapely.set_precision(shapely.make_valid(shape(geom)), 0.001)
    polys = [p for p in getattr(g, 'geoms', [g]) if p.geom_type in ('Polygon', 'MultiPolygon')]
    polys = [q for p in polys for q in getattr(p, 'geoms', [p])]
    return mapping(MultiPolygon([orient(p) for p in polys]))


def contains(ring, pt):
    x, y, inside = pt[0], pt[1], False
    for (x0, y0), (x1, y1) in zip(ring, ring[1:]):
        if (y0 > y) != (y1 > y) and x < x0 + (y - y0) * (x1 - x0) / (y1 - y0):
            inside = not inside
    return inside


# ---- the data ----
def slug(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower().replace('&', 'and')
    s = re.sub(r"[’'().]", '', s)
    return re.sub(r'[^a-z0-9]+', '-', s).strip('-')


def build():
    world = shapes_of('world')
    proj = world['projection']
    places = js_object(open(os.path.join(ROOT, 'maps', 'places', 'places.js'), encoding='utf-8').read())
    texts = {code: (text_of('places', code).get('regions') or {}) for code in LANGUAGES if code != 'en'}
    regions = [r for r in world['regions'] if not r.get('decor')]
    ids = {}
    for r in regions:                                   # stable ids: the ISO code, or for a part, its country's and its name
        ids[r['name']] = r['code'] if r['kind'] != 'part' else r['code'] + '-' + slug(r['name'].split('/')[0])
    assert len(set(ids.values())) == len(ids), 'two places with the same id'
    # SINGE's regions: the places each continent map asks about
    singe = {}
    for m in CONTINENT_MAPS:
        s = settings_of(m)
        tr = text_of(m, 'fr').get('variants', {})
        for vid, v in s.get('variants', {}).items():
            if not v.get('in_game'):
                continue
            singe[vid] = {'name': {'en': v.get('name', s.get('name')), 'fr': (tr.get(vid) or {}).get('name')},
                          'places': sorted(ids[n] for n in v['in_game'] if n in ids)}
    in_maps = {}
    for vid, g in singe.items():
        for i in g['places']:
            in_maps.setdefault(i, []).append(vid)
    out = []
    for r in sorted(regions, key=lambda r: ids[r['name']]):
        n, c = r['name'], places.get(r['name'], {})
        names = n.split('/')
        p = {'id': ids[n], 'name': {'en': names[0]}, 'other_names': {'en': names[1:]} if names[1:] else {},
             'kind': r['kind'], 'un_member': r['kind'] == 'un'}
        if r.get('iso2') and r['kind'] != 'part':
            p['iso2'] = r['iso2']
        if r.get('part_of'):
            p['part_of'] = ids.get(r['part_of'], r['part_of'])
        if c.get('claimed_by'):
            p['claimed_by'] = [ids.get(x, x) for x in c['claimed_by']]
        cap = c.get('capital')
        if cap and cap.get('name'):
            p['capital'] = {'name': {'en': cap['name']}, 'lat': cap['lat'], 'lon': cap['lon']}
        if c.get('info'):
            p['note'] = {'en': c['info']}
        if c.get('flag'):
            p['flag'] = c['flag']
        for code, t in texts.items():
            x = t.get(n) or {}
            other = x.get('name', '').split('/') if x.get('name') else names
            p['name'][code] = other[0]
            if other[1:]:
                p['other_names'][code] = other[1:]
            if 'capital' in p:
                p['capital']['name'][code] = x.get('capital') or cap['name']
            if 'note' in p and x.get('info'):
                p['note'][code] = x['info']
        p['continent_ne'] = r['cont']
        p['subregion_ne'] = r['sub']
        p['singe_maps'] = sorted(in_maps.get(ids[n], []))
        if r.get('mk'):
            lon, lat = lonlat(r['mk'][0], r['mk'][1], proj)
            p['point'] = [round(((lon + 180) % 360) - 180, 3), lat]
        out.append(p)
    places_json = {'format': FORMAT, 'about': 'SINGE place catalogue: see README.md', 'places': out}
    # groupings
    cont = continents_settings()
    pieces = shapes_of('continents')['pieces']
    groupings = {
        'format': FORMAT,
        'about': 'Ways to group the places of places.json: see README.md',
        'singe_regions': singe,
        'subregions_ne': sorted(set(r['sub'] for r in regions)),
        'continents': {
            'pieces': sorted(pieces),
            'models': [{'id': m['id'], 'title': m['title'], 'pieces': m['m']} for m in cont['models']],
        },
    }
    return places_json, groupings, proj, regions, ids, pieces


def dump(data):
    return json.dumps(data, ensure_ascii=False, indent=1) + '\n'


def main():
    places_json, groupings, proj, regions, ids, pieces = build()
    files = {'places.json': dump(places_json), 'groupings.json': dump(groupings)}
    if '--check' in sys.argv:
        stale = [f for f, t in files.items()
                 if not os.path.exists(os.path.join(OUT, f)) or open(os.path.join(OUT, f), encoding='utf-8').read() != t]
        if stale:
            sys.exit('data/geodata/%s out of date: run python3 tools/geodata.py' % ', '.join(stale))
        print('data/geodata is up to date.')
        return
    os.makedirs(OUT, exist_ok=True)
    for f, t in files.items():
        open(os.path.join(OUT, f), 'w', encoding='utf-8').write(t)
        print('wrote data/geodata/' + f, len(t) // 1024, 'KB')
    if '--zip' in sys.argv:
        dest = sys.argv[sys.argv.index('--zip') + 1]
        feats = [{'type': 'Feature', 'id': ids[r['name']], 'properties': {'id': ids[r['name']], 'name': r['name'].split('/')[0]},
                  'geometry': valid(geometry(r['d'], proj))} for r in regions if r.get('d')]
        cont = [{'type': 'Feature', 'id': k, 'properties': {'id': k},
                 'geometry': valid({'type': 'MultiPolygon', 'coordinates': [[[[ring[i], ring[i + 1]] for i in range(0, len(ring), 2)]
                                                                             for ring in poly] for poly in v]})}
                for k, v in sorted(pieces.items())]
        with zipfile.ZipFile(dest, 'w', zipfile.ZIP_DEFLATED) as z:
            for f, t in files.items():
                z.writestr('singe-geodata/' + f, t)
            z.writestr('singe-geodata/places.geojson', json.dumps({'type': 'FeatureCollection', 'features': feats},
                                                                  ensure_ascii=False, separators=(',', ':')))
            z.writestr('singe-geodata/continent_pieces.geojson', json.dumps({'type': 'FeatureCollection', 'features': cont},
                                                                            separators=(',', ':')))
            for f in ('README.md', 'LICENSE.md'):
                z.write(os.path.join(OUT, f), 'singe-geodata/' + f)
        print('wrote', dest, os.path.getsize(dest) // 1024, 'KB')


if __name__ == '__main__':
    main()
