#!/usr/bin/env python3
"""Make the shapes of the two globe maps (the World package's Continents and Tectonic plates maps).

    python3 tools/globe.py NE_COUNTRIES.geojson PB2002_plates.json PB2002_boundaries.json

  NE_COUNTRIES   Natural Earth 10m Admin 0 - Countries (data/natural_earth/ne_10m_admin_0_countries.geojson.zip)
  PB2002_*       Peter Bird's PB2002 plate model as GeoJSON (github.com/fraxen/tectonicplates, GeoJSON/;
                 Open Data Commons Attribution License)

Writes maps/continents/shapes.js and maps/plates/shapes.js. Needs shapely.

CONTINENTS: every country goes into one of 15 PIECES. A model of the continents (maps/continents/settings.js) says
which continent each piece belongs to, so the same pieces draw every model:
  AFR Africa (without Madagascar)  MAD Madagascar      EUR Europe            ASIA Asia (the rest)
  IND Indian subcontinent           ARA Arabia          SEA Southeast Asia    NAM North America (the rest)
  CAM Central America               CAR Caribbean       GRL Greenland         SAM South America
  AUS Oceania (without Zealandia)   ZEA Zealandia       ANT Antarctica
Lines that don't follow a country's border (the owner's choices, 2026-11-30):
  Europe and Asia: the Ural Mountains and the Ural River (Russia and Kazakhstan are cut), the Caspian Sea, the
    Caucasus (Natural Earth's border: Russia in Europe; Georgia, Armenia and Azerbaijan in Asia) and the Bosporus
    and Dardanelles (Turkey's Thrace is in Europe).
  Africa and Asia: the Suez Canal and the Gulf of Suez (Egypt's Sinai is in Asia).
  Asia and Oceania: the Lydekker line, the edge of the shallow sea shelf that Australia and New Guinea share: all of
    New Guinea, Raja Ampat, Biak, Yapen and the Aru Islands are in Oceania; Halmahera, Seram, the Kai Islands,
    Tanimbar, Sulawesi and Timor are in Asia.
  North and South America: the border of Panama and Colombia.
  Places far from their country: Hawaii, Easter Island/Rapa Nui and the Ogasawara/Bonin Islands are in Oceania;
    France's and the Netherlands' places in the Caribbean, South America and Africa go there; Lord Howe Island and
    Norfolk Island are on Zealandia, the Kermadec Islands are not.
Left out (tiny, and no continent fits well): the French Southern Lands, Heard Island, South Georgia, Bouvet Island,
the Chagos Islands and Clipperton.

PLATES: PB2002 has 52 plates. The game has 17: the 8 major plates (Africa, Antarctica, Australia, Eurasia, India,
North America, Pacific, South America) and 9 minor ones (Arabia, Caribbean, Cocos, Juan de Fuca, Nazca, Philippine
Sea, Scotia, Somalia, Sunda). Each of the other small plates is merged into the plate it is usually counted with
(MERGE below). Only the boundaries between two different plates of the 17 are drawn.
"""
import json
import os
import re
import sys

from shapely.geometry import shape, box, Polygon, mapping
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

# ---- Continents ----
GROUPS = {
    'IND': ['IND', 'PAK', 'BGD', 'NPL', 'BTN', 'LKA', 'MDV'],
    'ARA': ['SAU', 'YEM', 'OMN', 'ARE', 'QAT', 'BHR', 'KWT'],
    'SEA': ['MMR', 'THA', 'LAO', 'KHM', 'VNM', 'MYS', 'SGP', 'PHL', 'BRN', 'TLS', 'IDN'],
    'CAM': ['BLZ', 'GTM', 'HND', 'SLV', 'NIC', 'CRI', 'PAN'],
    'GRL': ['GRL'], 'MAD': ['MDG'], 'ZEA': ['NZL', 'NCL', 'NFK'],
    'AFR': ['SYC', 'MUS', 'SHN'],
}
LEFT_OUT = {'ATF', 'HMD', 'SGS', 'IOT', 'CLP'}
CONTINENT = {'Africa': 'AFR', 'Antarctica': 'ANT', 'South America': 'SAM', 'North America': 'NAM',
             'Oceania': 'AUS', 'Europe': 'EUR', 'Asia': 'ASIA'}

# Asia's side of the Ural line (for Russia and Kazakhstan): east of the Urals and the Ural River; the line goes on
# north past Novaya Zemlya (Europe) and south through the Caspian Sea.
URAL_EAST = unary_union([
    Polygon([(70, 86), (70, 77), (67.5, 70.5), (66.2, 68.6), (64.5, 67.6), (62.5, 66.5), (60.0, 65.0), (59.3, 63.0),
             (59.4, 61.0), (59.2, 59.0), (59.6, 57.0), (59.3, 55.0), (59.0, 53.5), (58.7, 52.5), (58.5, 51.2),
             (55.1, 51.75), (52.0, 51.2), (51.4, 51.2), (51.6, 50.0), (51.8, 49.0), (51.5, 48.0), (51.9, 47.1),
             (51.8, 46.0), (52.5, 40.0), (181, 40.0), (181, 86)]),
    box(-181, 40, -160, 86)])                              # (Chukotka, east of 180)
THRACE = Polygon([(25.5, 42.3), (28.2, 42.3), (29.05, 41.25), (29.0, 41.0), (28.0, 40.95), (27.3, 40.6),
                  (26.75, 40.45), (26.4, 40.05), (26.1, 40.0), (25.5, 40.5)])
SINAI = Polygon([(32.35, 31.7), (32.35, 30.0), (32.55, 29.9), (33.6, 27.6), (35.5, 27.6), (35.5, 31.7)])
LYDEKKER_EAST = unary_union([box(129.5, -2.6, 141.1, 1.0), box(131.5, -4.5, 141.1, -2.6), box(133.3, -9.5, 141.1, -4.5)])

# (country, area, piece): parts of a country that go to another piece. None = left out.
MOVES = [
    ('RUS', URAL_EAST, 'ASIA'),
    ('KAZ', URAL_EAST, None),                              # (handled below: Kazakhstan is Asia, its west is Europe)
    ('TUR', THRACE, 'EUR'),
    ('EGY', SINAI, 'ASIA'),
    ('IDN', LYDEKKER_EAST, 'AUS'),
    ('USA', box(-179, 18, -154, 29), 'AUS'),               # Hawaii
    ('CHL', box(-110, -28, -109, -26.9), 'AUS'),           # Easter Island/Rapa Nui
    ('JPN', box(136, 19, 156, 28.5), 'AUS'),               # Ogasawara/Bonin Islands
    ('AUS', box(158.9, -31.9, 159.4, -31.4), 'ZEA'),       # Lord Howe Island
    ('NZL', box(-180, -32, -177, -29), 'AUS'),             # Kermadec Islands
    ('FRA', box(-55, 2, -51, 6.5), 'SAM'),                 # French Guiana
    ('FRA', box(-62, 14, -60.5, 16.6), 'CAR'),             # Guadeloupe, Martinique
    ('FRA', box(55, -21.5, 56, -20.8), 'AFR'),             # Réunion
    ('FRA', box(44.9, -13.1, 45.4, -12.5), 'AFR'),         # Mayotte
    ('NLD', box(-69, 11.9, -62.8, 18), 'CAR'),             # Bonaire, Sint Eustatius, Saba
    ('NOR', box(3, -55, 4, -54), None),                    # Bouvet Island
]


def continent_pieces(countries):
    parts = {}

    def add(k, g):
        if k and not g.is_empty:
            parts.setdefault(k, []).append(g)

    for f in countries['features']:
        p = f['properties']
        a3 = p['ADM0_A3']
        if a3 in LEFT_OUT:
            continue
        g = shape(f['geometry']).buffer(0)
        if a3 == 'KAZ':
            add('ASIA', g.intersection(URAL_EAST))
            add('EUR', g.difference(URAL_EAST))
            continue
        for who, area, to in MOVES:
            if who == a3:
                add(to, g.intersection(area))
                g = g.difference(area)
        k = next((k for k, cs in GROUPS.items() if a3 in cs), None)
        if not k:
            k = 'CAR' if p['SUBREGION'] == 'Caribbean' else CONTINENT.get(p['CONTINENT'])
        if not k:
            print('left out:', a3, p['NAME'], p['CONTINENT'])
            continue
        add(k, g)
    return parts


def rings(geom, tol, min_area, keep_small=()):
    """Polygons of a shape, simplified, as flat lists [lon, lat, lon, lat, ...] (outer ring, then holes)."""
    out = []
    for name, g in geom:
        g = g.simplify(tol, preserve_topology=True)
        polys = []
        for p in getattr(g, 'geoms', [g]):
            if p.geom_type != 'Polygon' or p.is_empty:
                continue
            if p.area < min_area and name not in keep_small:
                continue
            p = orient(p, -1.0)          # (clockwise outer rings, as d3-geo wants; the game checks again)
            polys.append([flat(p.exterior.coords)] + [flat(h.coords) for h in p.interiors if Polygon(h).area > min_area])
        out.append((name, polys))
    return out


def linemerge_safe(g):
    """The lines of a shape (a border found by intersecting two outlines), joined where they meet."""
    from shapely.ops import linemerge
    lines = [x for x in getattr(g, 'geoms', [g]) if x.geom_type in ('LineString', 'MultiLineString')]
    if not lines:
        return []
    u = unary_union(lines)
    m = linemerge(u) if u.geom_type == 'MultiLineString' else u
    return list(getattr(m, 'geoms', [m]))


def flat(coords):
    v = []
    for x, y in list(coords)[:-1]:
        v += [round(x, 2), round(y, 2)]
    return v


def js(obj):
    s = json.dumps(obj, separators=(',', ':'), ensure_ascii=False)
    return re.sub(r'\.0(?=[,\]])', '', s)


HEAD = """/* Map SHAPES file for the %s map (a globe), generated by tools/globe.py - do not edit by hand.
   %s
   Each shape is a list of polygons; each polygon a list of rings (outer, then holes); each ring a flat list of
   longitude, latitude pairs. js/globe.js draws them on a turning globe with d3-geo. */
"""


def write(path, head, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(head)
        f.write('(window.GeoMapShapes = window.GeoMapShapes || []).push(' + js(data) + ');\n')
    print(path, os.path.getsize(path) // 1024, 'KB')


# ---- Plates ----
MAJOR = ['AF', 'AN', 'AU', 'EU', 'IN', 'NA', 'PA', 'SA']
MINOR = ['AR', 'CA', 'CO', 'JF', 'NZ', 'PS', 'SC', 'SO', 'SU']
MERGE = {
    'AM': 'EU', 'YA': 'EU', 'ON': 'EU', 'AS': 'EU', 'AT': 'EU',          # Amur, Yangtze, Okinawa, Aegean Sea, Anatolia
    'OK': 'NA',                                                         # Okhotsk
    'BU': 'SU', 'MS': 'SU',                                             # Burma, Molucca Sea
    'AP': 'SA', 'ND': 'SA',                                             # Altiplano, North Andes
    'PM': 'CA',                                                         # Panama
    'RI': 'CO',                                                         # Rivera
    'GP': 'NZ', 'EA': 'NZ', 'JZ': 'NZ',                                 # Galápagos, Easter, Juan Fernández
    'SW': 'SC', 'SL': 'SC',                                             # Sandwich, Shetland
    'MA': 'PS',                                                         # Mariana
    'CL': 'PA', 'MN': 'PA', 'NB': 'PA',                                 # Caroline, Manus, North Bismarck
    'BH': 'AU', 'MO': 'AU', 'TI': 'AU', 'BS': 'AU', 'WL': 'AU', 'SB': 'AU', 'SS': 'AU', 'NH': 'AU',
    'CR': 'AU', 'BR': 'AU', 'FT': 'AU', 'NI': 'AU', 'TO': 'AU', 'KE': 'AU',   # the small plates of Melanesia
}
NAMES = {'AF': 'African Plate', 'AN': 'Antarctic Plate', 'AU': 'Australian Plate', 'EU': 'Eurasian Plate',
         'IN': 'Indian Plate', 'NA': 'North American Plate', 'PA': 'Pacific Plate', 'SA': 'South American Plate',
         'AR': 'Arabian Plate', 'CA': 'Caribbean Plate', 'CO': 'Cocos Plate', 'JF': 'Juan de Fuca Plate',
         'NZ': 'Nazca Plate', 'PS': 'Philippine Sea Plate', 'SC': 'Scotia Plate', 'SO': 'Somali Plate',
         'SU': 'Sunda Plate'}


def plate_of(code):
    return MERGE.get(code, code)


def main():
    if len(sys.argv) != 4:
        sys.exit(__doc__)
    countries = json.load(open(sys.argv[1], encoding='utf-8'))
    plates = json.load(open(sys.argv[2], encoding='utf-8'))
    bounds = json.load(open(sys.argv[3], encoding='utf-8'))

    parts = continent_pieces(countries)
    pieces = [(k, unary_union(v)) for k, v in sorted(parts.items())]
    shapes = rings(pieces, 0.12, 0.04, keep_small=('CAR', 'ZEA', 'AUS', 'AFR'))
    # Where two pieces touch: drawn as a border only when a model puts them in different continents.
    borders = []
    for i, (a, ga) in enumerate(pieces):
        for b, gb in pieces[i + 1:]:
            if not ga.buffer(0.01).intersects(gb):
                continue
            shared = linemerge_safe(ga.boundary.intersection(gb.boundary.buffer(0.02)))
            for ln in shared:
                ln = ln.simplify(0.12)
                if ln.length > 0.05:
                    borders.append([a, b, [v for x, y in ln.coords for v in (round(x, 2), round(y, 2))]])
    write(os.path.join(ROOT, 'maps', 'continents', 'shapes.js'),
          HEAD % ('Continents', 'Source: Natural Earth 5.1.2 10m Admin 0 - Countries (public domain, naturalearthdata.com).'),
          {'id': 'continents', 'globe': True, 'pieces': {k: p for k, p in shapes}, 'borders': borders})

    by = {}
    for f in plates['features']:
        c = plate_of(f['properties']['Code'])
        if c not in NAMES:
            sys.exit('plate %s is not merged into one of the 17' % f['properties']['Code'])
        by.setdefault(c, []).append(shape(f['geometry']).buffer(0))
    merged = [(c, unary_union(v).buffer(0)) for c, v in sorted(by.items())]
    pshapes = rings(merged, 0.1, 0.5)
    lines = []
    for f in bounds['features']:
        p = f['properties']
        a, b = plate_of(p['PlateA']), plate_of(p['PlateB'])
        if a == b:
            continue
        g = shape(f['geometry']).simplify(0.1)
        for ln in getattr(g, 'geoms', [g]):
            lines.append([v for x, y in ln.coords for v in (round(x, 1), round(y, 1))])
    land = unary_union([g for v in parts.values() for g in v]).simplify(0.25)
    land_rings = rings([('land', land)], 0.25, 1.0)[0][1]
    write(os.path.join(ROOT, 'maps', 'plates', 'shapes.js'),
          HEAD % ('Tectonic plates', 'Sources: PB2002 plate model (Bird, 2003; GeoJSON by Hugo Ahlenius, Nordpil; Open Data '
                  'Commons Attribution License)\n   and Natural Earth 5.1.2 10m Admin 0 - Countries (public domain), for the land.'),
          {'id': 'plates', 'globe': True, 'pieces': {c: p for c, p in pshapes}, 'lines': lines, 'land': land_rings,
           'major': MAJOR, 'minor': MINOR})


if __name__ == '__main__':
    main()
