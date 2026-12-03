#!/usr/bin/env python3
"""Make the shapes of the two globe maps (the World package's Continents and Tectonic plates maps).

    python3 tools/globe.py NE_COUNTRIES.geojson PB2002_plates.json PB2002_boundaries.json IHO_LIMITS.tab

  NE_COUNTRIES   Natural Earth 10m Admin 0 - Countries (data/natural_earth/ne_10m_admin_0_countries.geojson.zip)
  PB2002_*       Peter Bird's PB2002 plate model as GeoJSON (github.com/fraxen/tectonicplates, GeoJSON/;
                 Open Data Commons Attribution License)
  IHO_LIMITS     the IHO's Limits of Oceans and Seas (1953), digitized by PANGAEA (data/iho/Limits_of_oceans_and_seas.tab)

Writes maps/continents/shapes.js, maps/plates/shapes.js and maps/oceans/shapes.js (the Oceans and Seas maps). Needs
shapely.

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


def rings(geom, tol, min_area, keep_small=(), densify=0):
    """Polygons of a shape, simplified, as flat lists [lon, lat, lon, lat, ...] (outer ring, then holes). densify: the
    longest edge (in degrees) once simplified. The globe draws an edge as the shortest way round the Earth, so a long
    edge along a parallel (60 S) needs points along it to follow the parallel."""
    import shapely
    out = []
    for name, g in geom:
        g = g.simplify(tol, preserve_topology=True)
        if densify:
            g = shapely.segmentize(g, densify)
        polys = []
        for p in getattr(g, 'geoms', [g]):
            if p.geom_type != 'Polygon' or p.is_empty:
                continue
            if p.area < min_area and name not in keep_small:
                continue
            p = orient(p, -1.0)          # (clockwise outer rings, as d3-geo wants; the game checks again)
            polys.append([flat(p.exterior.coords)] + [flat(h.coords) for h in p.interiors if Polygon(h).area > min_area])
            # A shape round a pole (Antarctica) is cut at 180 degrees: its corners at the pole are left out, so that
            # on the globe the cut is no line at all (the ring goes straight from 180 to -180, the same place).
            polys[-1] = [[v for i in range(0, len(r), 2) if not (abs(r[i]) >= 179.99 and abs(r[i + 1]) >= 89.99)
                          for v in (r[i], r[i + 1])] for r in polys[-1]]
        out.append((name, polys))
    return out


def stitch_180(g):
    """Land cut at 180 degrees (Chukotka, Fiji...): its western parts are moved 360 degrees east and joined to the
    rest, so the globe draws no seam along 180 degrees (d3-geo takes longitudes past 180). Not Antarctica (round the
    pole: rings() handles it)."""
    import shapely.affinity
    parts = [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon']
    west = [p for p in parts if p.bounds[0] <= -179.99 and p.bounds[1] > -85]
    if not west:
        return g
    rest = [p for p in parts if p not in west]
    return unary_union(rest + [shapely.affinity.translate(p, 360) for p in west])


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


# ---- Oceans and seas ----
# The limits of the oceans and seas are the International Hydrographic Organization's (Limits of Oceans and Seas,
# S-23, 3rd edition, 1953), as digitized by Rainer Sieger (PANGAEA, CC BY 3.0: data/iho/). The game has these pieces:
# the 20 major seas (each with the minor seas listed with it here, the owner's choice, 2026-12-02, following Natural
# Earth's groupings), the oceans with every other sea that opens onto them, and OTH_*: the minor seas closed off from
# their ocean by a major sea or by land (the Yellow Sea, the Andaman Sea...), drawn in their own shade on the Seas map
# and counted with their ocean on the Oceans map. The 1953 limits have no Southern Ocean: here it is all the water
# south of 60 S (the line the IHO's members agreed in 2000), cut into three sectors at Cape Horn (67.3 W), Cape Agulhas
# (20 E) and Tasmania (146.9 E), for the models with three and four oceans.
MAJOR_SEAS = {
    'MED': ['Mediterranean Sea', 'Sea of Marmara'],
    'BLK': ['Black Sea', 'Sea of Azov'],
    'BAL': ['Baltic Sea'],
    'NTH': ['North Sea', 'Skagerrak'],
    'CAR': ['Caribbean Sea'],
    'GOM': ['Gulf of Mexico'],
    'HUD': ['Hudson Bay'],
    'GUI': ['Gulf of Guinea'],
    'RED': ['Red Sea', 'Gulf of Suez', 'Gulf of Aqaba'],
    'PER': ['Persian Gulf'],
    'ARB': ['Arabian Sea', 'Gulf of Oman', 'Gulf of Aden'],
    'BEN': ['Bay of Bengal'],
    'SCS': ['South China Sea', 'Gulf of Thailand', 'Gulf of Tonkin', 'Natuna Sea'],
    'ECS': ['East China Sea', 'Taiwan Strait'],
    'JPN': ['Japan Sea', 'Gulf of Tartary'],
    'PHI': ['Philippine Sea'],
    'BER': ['Bering Sea', 'Anadyrskiy Gulf'],
    'OKH': ['Sea of Okhotsk'],
    'COR': ['Coral Sea'],
    'TAS': ['Tasman Sea', 'Bass Strait'],
}
# The IHO's oceans (and the Mediterranean's parts) cover the seas in them: what is left of them is the open ocean.
CONTAINERS = {'Atlantic Ocean': 'ATL', 'North Atlantic Ocean': 'ATL', 'South Atlantic Ocean': 'ATL',
              'Mediterranean Region': 'ATL', 'Western Basin': 'ATL', 'Eastern Basin': 'ATL',
              'Pacific Ocean': 'PAC', 'North Pacific Ocean': 'PAC', 'South Pacific Ocean': 'PAC',
              'Indian Ocean': 'IND', 'Arctic Ocean': 'ARC'}
OCEAN_OF_CODE = {'21': 'ARC', '22': 'ATL', '23': 'IND', '24': 'ATL', '25': 'ATL', '26': 'PAC'}   # (the IHO's numbers)
# Minor seas whose piece is chosen here, not by the rule: the Drake Passage lies east of Cape Horn, where the Atlantic
# and the Pacific meet (the line the Southern Ocean's sectors use too); the Andaman Sea opens onto the Indian Ocean only
# through a narrow gap, so it is one of the other seas (the owner's choice, 2026-12-03), with the Strait of Malacca and
# the Singapore Strait that join it to the South China Sea.
OCEAN_FIX = {'Drake Passage': 'ATL', 'Burma Sea, Andaman Sea': 'OTH_IND', 'Malacca Strait': 'OTH_IND', 'Singapore Strait': 'OTH_IND'}
SOUTH = -60.0
SOUTHERN_SECTORS = {'SOU_A': [box(-67.3, -91, 20, SOUTH)], 'SOU_I': [box(20, -91, 146.9, SOUTH)],
                    'SOU_P': [box(146.9, -91, 181, SOUTH), box(-181, -91, -67.3, SOUTH)]}


def iho_areas(path):
    """The PANGAEA table: {name: (polygon, IHO number)}. An area cut by 180 degrees ('..., western part' and
    '..., eastern part') is one area."""
    from shapely.validation import make_valid
    pts, code = {}, {}
    with open(path, encoding='utf-8') as f:
        body = f.read().split('*/', 1)[1].strip().splitlines()[1:]
    for ln in body:
        name, lat, lon, idx, pos = ln.split('\t')
        pts.setdefault(name, []).append((int(pos), float(lon), float(lat)))
        code[name] = idx
    out = {}
    for name, v in pts.items():
        g = make_valid(Polygon([(x, y) for _, x, y in sorted(v)]))
        g = unary_union([q for q in getattr(g, 'geoms', [g]) if q.geom_type in ('Polygon', 'MultiPolygon')])
        base = re.sub(r', (western|eastern) part$', '', name)
        if base in out:
            g = unary_union([out[base][0], g])
        out[base] = (g, code[name])
    return out


def parts_of(g):
    return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon' and not p.is_empty]


def ocean_pieces(areas, water):
    """The game's pieces from the IHO areas (water: everything that is not land)."""
    world = box(-180, -90, 180, 90)
    south = box(-180, -90, 180, SOUTH)
    north = world.difference(south)
    taken = south
    out = {}
    for k, names in MAJOR_SEAS.items():               # 1. the major seas
        missing = [n for n in names if n not in areas]
        if missing:
            sys.exit('IHO areas not found: ' + ', '.join(missing))
        g = unary_union([areas[n][0] for n in names]).buffer(0.001).buffer(-0.001)   # (closes the cut at 180)
        out[k] = g.difference(taken)
        taken = taken.union(out[k])
    used = set(n for v in MAJOR_SEAS.values() for n in v)
    minors = {}                                         # 2. the minor seas, smallest first
    for n in sorted((n for n in areas if n not in used and n not in CONTAINERS), key=lambda n: areas[n][0].area):
        g = areas[n][0].difference(taken)
        if g.area > 0.01:
            minors[n] = g
            taken = taken.union(g)
    opens = {}                                          # 3. the open oceans
    for n, o in CONTAINERS.items():
        g = areas[n][0].difference(taken)
        opens[o] = unary_union([opens[o], g]) if o in opens else g
        taken = taken.union(g)
    # The open ocean's body: its own water, without the thin slivers left between two seas' limits (they are
    # given to the sea they touch most, like any other gap).
    body = {}
    for o, g in opens.items():
        w = g.intersection(water).buffer(-0.15).buffer(0.15)
        body[o] = unary_union([p for p in parts_of(w) if p.area > 4])
    # 4. A minor sea joins the ocean it opens onto, directly or through other minor seas (never through a major
    # sea); one that can't reach its ocean is OTH_<its ocean>.
    wet = {n: g.intersection(water) for n, g in minors.items()}
    def touch(a, b):
        if not a.buffer(0.05).intersects(b):
            return 0
        return a.buffer(0.05).intersection(b.boundary).length
    ocean_of = {n: o for n, o in OCEAN_FIX.items() if n in minors}
    todo = set(minors) - set(ocean_of)
    for step in range(40):
        done = {}
        for n in todo:
            best, length = None, 0.3                    # (at least a third of a degree of shared edge)
            for o, b in body.items():
                t = touch(wet[n], b)
                if t > length:
                    best, length = o, t
            for m, o in ocean_of.items():
                t = touch(wet[n], wet[m])
                if t > length:
                    best, length = o, t
            if best:
                done[n] = best
                if os.environ.get('GLOBE_DEBUG'):
                    print('  ', n, '->', best, round(length, 2))
        if not done:
            break
        ocean_of.update(done)
        todo -= set(done)
    pieces = dict(out)
    for o, g in opens.items():
        pieces[o] = g
    for n, g in minors.items():
        k = ocean_of.get(n) or 'OTH_' + OCEAN_OF_CODE[areas[n][1][:2]]
        if k.startswith('OTH_') and n in OCEAN_FIX:
            print('  other sea (chosen):', n, '->', k)
        if n not in ocean_of:
            print('  closed off:', n, '->', k)
        pieces[k] = unary_union([pieces[k], g]) if k in pieces else g
    for k in list(pieces):
        pieces[k] = pieces[k].intersection(north).buffer(0)
    for k, boxes in SOUTHERN_SECTORS.items():
        pieces[k] = south.intersection(unary_union(boxes))
    # 5. The open ocean's slivers (not part of its body) go to the sea they touch most.
    for o in list(opens):
        rest = opens[o].intersection(north).intersection(water).difference(body[o].buffer(0.01))
        for gp in parts_of(rest):
            if gp.area < 0.02:
                continue
            edge = gp.buffer(0.05)
            k = max((j for j in pieces if j != o), key=lambda j: edge.intersection(pieces[j]).area)
            if edge.intersection(pieces[k]).area > 0:
                pieces[k] = pieces[k].union(gp.buffer(0.001)).buffer(0)
                pieces[o] = pieces[o].difference(gp.buffer(0.001)).buffer(0)
                print('  sliver of', o, 'to', k, round(gp.area, 2))
    return pieces


def fill_gaps(pieces, need):
    """Grow the pieces, a little at a time, over the water that no IHO area covers (along the coasts, where the
    limits don't quite reach the land), so each bit goes to the nearest piece."""
    gap = need.difference(unary_union(list(pieces.values())))
    for step in range(60):
        if gap.is_empty or gap.area < 1e-6:
            break
        d = 0.1 if step < 20 else 1.0
        for k in sorted(pieces):
            add = pieces[k].buffer(d, quad_segs=2).intersection(gap)
            if not add.is_empty:
                pieces[k] = pieces[k].union(add).buffer(0)
                gap = gap.difference(add)
    return pieces


def shared_borders(pieces, tol, densify=0):
    import shapely
    borders = []
    for i, (a, ga) in enumerate(pieces):
        for b, gb in pieces[i + 1:]:
            if not ga.buffer(0.01).intersects(gb):
                continue
            for ln in linemerge_safe(ga.boundary.intersection(gb.boundary.buffer(0.02))):
                ln = ln.simplify(tol)
                if densify:
                    ln = shapely.segmentize(ln, densify)
                if ln.length > 0.05:
                    borders.append([a, b, [v for x, y in ln.coords for v in (round(x, 2), round(y, 2))]])
    return borders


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
    if len(sys.argv) != 5:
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
    land_rings = rings([('land', stitch_180(land))], 0.25, 1.0)[0][1]
    write(os.path.join(ROOT, 'maps', 'plates', 'shapes.js'),
          HEAD % ('Tectonic plates', 'Sources: PB2002 plate model (Bird, 2003; GeoJSON by Hugo Ahlenius, Nordpil; Open Data '
                  'Commons Attribution License)\n   and Natural Earth 5.1.2 10m Admin 0 - Countries (public domain), for the land.'),
          {'id': 'plates', 'globe': True, 'pieces': {c: p for c, p in pshapes}, 'lines': lines, 'land': land_rings,
           'major': MAJOR, 'minor': MINOR})
    write_oceans(parts, sys.argv[4])


def write_oceans(parts, iho_path):
    land = unary_union([g for v in parts.values() for g in v])
    land_rings = rings([('land', stitch_180(land))], 0.15, 0.08)[0][1]
    # The land as drawn (as rings() writes it, before the seams are taken out: with its holes, the Caspian is one).
    drawn = unary_union([Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area > 0.08])
                         for p in parts_of(land.simplify(0.15, preserve_topology=True)) if p.area >= 0.08]).buffer(0)
    world = box(-180, -90, 180, 90)
    water = world.difference(drawn)
    areas = iho_areas(iho_path)
    # Lakes: water no IHO area reaches (the Caspian Sea). They are drawn over the water, like the land.
    seas = unary_union([g for g, c in areas.values()])
    lakes = [p for p in parts_of(water) if not p.intersects(seas) and p.area > 0.5]
    for p in lakes:
        print('  lake at', [round(c, 1) for c in p.representative_point().coords[0]], round(p.area, 1))
    pieces = ocean_pieces(areas, water)
    # The land is drawn over the water, so the water needs no coast of its own: the IHO areas run on under the land
    # as they are, and the water they don't cover (outside the lakes) goes to the nearest piece.
    need = water.difference(unary_union(lakes)) if lakes else water
    pieces = fill_gaps(pieces, need)
    names = sorted(pieces)
    for i, k in enumerate(names):                     # (no overlaps: a piece gives up what an earlier one has)
        pieces[k] = pieces[k].difference(unary_union([pieces[j] for j in names[:i]])).buffer(0)
    shapes = rings(sorted(pieces.items()), 0.02, 0.01, densify=1.0)
    # The borders between pieces, only where they cross water (under the land they would never show).
    wet = world.difference(drawn.buffer(-0.1))
    borders = []
    for a, b, line in shared_borders(sorted(pieces.items()), 0.02, densify=1.0):
        g = shapely_line(line).intersection(wet)
        for ln in linemerge_safe(g):
            if ln.length > 0.05:
                borders.append([a, b, [v for x, y in ln.coords for v in (round(x, 2), round(y, 2))]])
    lake_rings = rings([('lakes', unary_union(lakes))], 0.0, 0.1)[0][1] if lakes else []
    write(os.path.join(ROOT, 'maps', 'oceans', 'shapes.js'),
          HEAD % ('Oceans and Seas', 'Sources: the limits of the oceans and seas: International Hydrographic Organization, Limits of Oceans\n'
                  '   and Seas (S-23, 3rd edition, 1953), digitized by Rainer Sieger (2012), PANGAEA, https://doi.org/10.1594/PANGAEA.777975\n'
                  '   (CC BY 3.0); the land and the lakes: Natural Earth 5.1.2 10m Admin 0 - Countries (public domain). The land is\n'
                  '   drawn over the water; tools/globe.py says which areas make each piece.'),
          {'id': 'oceans', 'globe': True, 'water': True, 'pieces': {k: p for k, p in shapes},
           'other': sorted(k for k in pieces if k.startswith('OTH_')),
           'borders': borders, 'land': land_rings, 'lakes': lake_rings})


def shapely_line(flatline):
    from shapely.geometry import LineString
    return LineString([(flatline[i], flatline[i + 1]) for i in range(0, len(flatline), 2)])


if __name__ == '__main__':
    main()
