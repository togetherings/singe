#!/usr/bin/env python3
"""Make the data of Sierra Leone's physical maps: data/sierra_leone/physical/*.geojson.

    python3 tools/sierra_leone_physical.py BOUNDARIES DEM HYDRORIVERS HYDROLAKES
    python3 tools/sierra_leone_physical.py --rivers BOUNDARIES HYDRORIVERS     (only rivers.geojson)

  BOUNDARIES   the unzipped data/sierra_leone/sle_admin_boundaries_unofficial.geojson.zip (sle_admin0 and 1 .geojson)
  DEM          a folder with the 14 Copernicus GLO-90 tiles that cover Sierra Leone (Copernicus_DSM_COG_30_N06_00_W011_00_DEM.tif
               ... N09_00_W014_00), from https://copernicus-dem-90m.s3.amazonaws.com/
  HYDRORIVERS  HydroRIVERS v1.0 for Africa, the shapefile without its extension (HydroRIVERS_v10_af_shp/HydroRIVERS_v10_af)
  HYDROLAKES   HydroLAKES v1.0 polygons for Sierra Leone as GeoJSON (the lakes whose outline touches the country)

Needs numpy, scipy, shapely, and matplotlib (for its contour lines). It writes five files, which the map tools read
(tools/sierra_leone_coast.py, tools/sierra_leone_land.py), so the maps can be rebuilt without the big source data:

  land_regions.geojson  the four land regions (docs/SIERRA_LEONE_PHYSICAL.md explains the lines)
  ranges.geojson        the nine mountain ranges: rough land (more than 300 m between the highest and lowest point within
                        about 4 km) near each range's seed points, smoothed
  peaks.geojson         the three peaks: where the elevation data is highest, with the official heights
  lakes.geojson         Lake Sonfon and the Bumbuna reservoir (from the elevation data) and Lake Mape and Lake Mabesi
                        (HydroLAKES)
  rivers.geojson        the ten main rivers and the main tributaries: HydroRIVERS' main stems, simplified; the Waanje
                        with the short channels from Lake Mape and Lake Mabesi

The seed points of the ranges were placed by hand, looking at the protected areas named after each range (the World
Database on Protected Areas, used only as a reference: none of its data is used here or shared) and at the GMBA
Mountain Inventory (CC BY 4.0).
"""
import glob
import json
import os
import struct
import sys
import zlib

import numpy as np
from scipy import ndimage
from shapely import contains_xy
from shapely.geometry import shape, mapping, Point, Polygon, LineString, MultiLineString
from shapely.ops import unary_union, linemerge

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUT = os.path.join(ROOT, 'data', 'sierra_leone', 'physical')

LON0, LON1, LAT0, LAT1 = -13.4, -10.2, 6.85, 10.05
STEP = 3                                  # every 3rd point of the elevation data: about 270 m
RES = STEP / 1200.0
KM2 = 12300                               # km² in a square degree, near 8° N (for sizes only)

# ---- land regions: the owner's choices (2026-12-03) ----
SWAMP_BELOW, PLATEAU_ABOVE = 30, 250       # coastal swamps below 30 m, interior plateau above 250 m
PENINSULA_FOOT = 40                       # the Peninsula's mountains end at the 40 m line on the east (Waterloo lowland)

# ---- ranges: (name, seed points (lon, lat), seed radius, reach radius) in degrees. Rough land that touches a seed
# disk belongs to the range, as far as the reach disk round the same points. ----
RANGES = [
    ('Loma Mountains',       [(-11.137, 9.165)], 0.10, 0.28),
    ('Tingi Hills',          [(-10.803, 8.994)], 0.09, 0.25),
    ('Wara Wara Mountains',  [(-11.600, 9.649)], 0.05, 0.20),
    ('Sula Mountains',       [(-11.62, 9.05), (-11.70, 8.85), (-11.45, 9.25)], 0.08, 0.17),
    ('Kangari Hills',        [(-11.662, 8.487)], 0.09, 0.28),
    ('Kambui Hills',         [(-11.283, 7.901), (-11.20, 8.05), (-11.35, 7.75), (-11.406, 7.604)], 0.08, 0.20),
    ('Nimini Hills',         [(-11.163, 8.518), (-11.106, 8.366), (-11.128, 8.297), (-11.231, 8.256)], 0.06, 0.20),
    ('Gori Hills',           [(-10.810, 8.447)], 0.11, 0.25),
    ('Kuru Hills',           [(-12.321, 9.665)], 0.15, 0.40),
]
RELIEF_WINDOW, RELIEF_MIN = 15, 300       # 15 points (about 4 km): more than 300 m between the highest and lowest

# ---- peaks: (name, the box its top is in, official height) ----
PEAKS = [
    ('Bintumani', (-11.3, 9.0, -11.0, 9.35), 1945),       # (also Loma Mansa)
    ('Sankanbiriwa', (-10.95, 8.85, -10.6, 9.1), 1850),
    ('Picket Hill', (-13.25, 8.25, -13.1, 8.45), 888),
]

# ---- lakes ----
SONFON = ((-11.5125, 9.2525), 556)        # its lowest point, and the line it is drawn to (its surface is about 549 m)
BUMBUNA_SURFACE, BUMBUNA_FILL, BUMBUNA_DAM = 232, 255, 9.0715   # the reservoir's surface in the data, filled to 255 m,
                                                                 # stopped at the dam (about 21 km², its stated size)
HYDROLAKES = {'Lake Mape': (-11.785, 7.146), 'Lake Mabesi': (-11.71, 7.185)}   # HydroLAKES has no names: OpenStreetMap's
                                                                               # outline of Lake Mape matches the western one

# ---- rivers: HYRIV_ID of the reach at the downstream end of each main stem ----
MAIN_RIVERS = [
    ('Great Scarcies River/Kolenté River', 10676918, None),
    ('Little Scarcies River/Kaba River', 10680378, None),
    ('Rokel River/Seli River', 10693166, None),
    ('Jong River/Pampana River', 10739439, None),
    ('Sewa River/Kittam River', 10746693, (-11.2545, 8.6997)),   # from where the Bagbe and the Bafi meet
    ('Waanje River', 10750192, None),
    ('Moa River/Makona River', 10765964, None),
    ('Mano River', 10768177, None),
    ('Meli River', 10706179, None),                                 # border rivers: the Meli with Guinea,
    ('Morro River', 10745138, None),                                # the Morro with Liberia (2026-12-03)
]
LAKE_OUTLETS = {'Lake Mape': 10756603, 'Lake Mabesi': 10755375}   # the reaches that leave the two lakes: drawn with the
                                                                    # Waanje, down to where they join it, so they connect
TRIBUTARIES = [10686640, 10672859, 10649177, 10701251, 10691746, 10728451]   # (the Bagbe is the Sewa's stem
                                                                                         # above the meeting point)


# ---------------------------------------------------------------------------
def read_tile(path):
    """A Copernicus GLO-90 tile (a tiled, deflated GeoTIFF of float32, perhaps with the floating-point predictor)."""
    d = open(path, 'rb').read()
    bo = '<' if d[:2] == b'II' else '>'
    off = struct.unpack(bo + 'I', d[4:8])[0]
    n = struct.unpack(bo + 'H', d[off:off + 2])[0]
    size = {1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 11: 4, 12: 8, 16: 8}
    fmt = {1: 'B', 3: 'H', 4: 'I', 12: 'd', 11: 'f', 16: 'Q'}
    t = {}
    for k in range(n):
        e = d[off + 2 + 12 * k:off + 14 + 12 * k]
        tag, typ, cnt = struct.unpack(bo + 'HHI', e[:8])
        ln = size.get(typ, 1) * cnt
        raw = e[8:12] if ln <= 4 else d[struct.unpack(bo + 'I', e[8:12])[0]:][:ln]
        if typ in fmt:
            t[tag] = struct.unpack(bo + fmt[typ] * cnt, raw[:ln])
    W, H, tw, th = t[256][0], t[257][0], t[322][0], t[323][0]
    pred = t.get(317, (1,))[0]
    out = np.zeros((H, W), np.float32)
    tx = (W + tw - 1) // tw
    for i, (o, c) in enumerate(zip(t[324], t[325])):
        buf = zlib.decompress(d[o:o + c])
        if pred == 3:
            b = np.cumsum(np.frombuffer(buf, np.uint8).reshape(th, tw * 4), axis=1, dtype=np.uint8)
            b = b.reshape(th, 4, tw).transpose(0, 2, 1)
            a = b[:, :, ::-1].copy().view('<f4').reshape(th, tw)
        else:
            a = np.frombuffer(buf, bo + 'f4').reshape(th, tw)
        r, ci = divmod(i, tx)
        out[r * th:r * th + th, ci * tw:ci * tw + tw] = a[:min(th, H - r * th), :min(tw, W - ci * tw)]
    tie, scale = t[33922], t[33550]
    return out, (tie[3], tie[4], scale[0], scale[1])


def read_shapefile(base, keep):
    """(record, geometry) of a polyline shapefile's records whose bounding box keep(x0, y0, x1, y1) accepts."""
    shx, shp, dbf = (open(base + e, 'rb').read() for e in ('.shx', '.shp', '.dbf'))
    nrec, hlen, rlen = struct.unpack('<IHH', dbf[4:12])
    fields, p = [], 32
    while dbf[p] != 0x0D:
        fields.append((dbf[p:p + 11].split(b'\0')[0].decode('latin-1'), dbf[p + 11:p + 12].decode(), dbf[p + 16]))
        p += 32
    out = []
    for i in range((len(shx) - 100) // 8):
        off, _ = struct.unpack('>ii', shx[100 + 8 * i:108 + 8 * i])
        o = off * 2 + 8
        if not keep(*struct.unpack('<4d', shp[o + 4:o + 36])):
            continue
        npart, npt = struct.unpack('<ii', shp[o + 36:o + 44])
        p0 = o + 44 + 4 * npart
        pts = [struct.unpack('<dd', shp[p0 + 16 * k:p0 + 16 * k + 16]) for k in range(npt)]
        rec, q = {}, hlen + i * rlen + 1
        for name, typ, ln in fields:
            v = dbf[q:q + ln].decode('utf-8', 'replace').strip()
            q += ln
            rec[name] = (float(v) if v else None) if typ in 'NF' else v
        out.append((rec, LineString(pts)))
    return out


def outline(mask, lo, la, sigma, simplify, min_km2=0.0, hole_km2=0.0):
    """A smooth outline of a mask: blur it (Gaussian), take the 0.5 line, drop small parts and holes, simplify."""
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    f = ndimage.gaussian_filter(mask.astype(float), sigma)
    cs = plt.contour(lo, la, f, levels=[0.5])
    polys = [Polygon(p).buffer(0) for p in cs.allsegs[0] if len(p) >= 4]
    plt.close('all')
    if not polys:
        return Polygon()
    g = polys[0]
    for p in polys[1:]:                    # rings inside rings are holes
        g = g.symmetric_difference(p)
    keep = []
    for p in getattr(g, 'geoms', [g]):
        if p.is_empty or p.area * KM2 < min_km2:
            continue
        keep.append(Polygon(p.exterior, [h for h in p.interiors if Polygon(h).area * KM2 >= hole_km2]).simplify(simplify))
    return unary_union(keep)


def write(name, features):
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, name + '.geojson'), 'w', encoding='utf-8') as f:
        json.dump({'type': 'FeatureCollection', 'features': features}, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')
    print('wrote', name, len(features), 'features')


def rounded(g, nd=4):
    return json.loads(json.dumps(mapping(g)), parse_float=lambda v: round(float(v), nd))


def main():
    if len(sys.argv) == 4 and sys.argv[1] == '--rivers':
        bfolder, rivers_base = sys.argv[2:]
        load = lambda n: json.load(open(os.path.join(bfolder, n + '.geojson'), encoding='utf-8'))['features']
        make_rivers(unary_union([shape(f['geometry']).buffer(0) for f in load('sle_admin0')]), rivers_base)
        return
    if len(sys.argv) != 5:
        sys.exit(__doc__)
    bfolder, demdir, rivers_base, lakes_path = sys.argv[1:]
    load = lambda n: json.load(open(os.path.join(bfolder, n + '.geojson'), encoding='utf-8'))['features']
    country = unary_union([shape(f['geometry']).buffer(0) for f in load('sle_admin0')])
    wa = unary_union([shape(f['geometry']).buffer(0) for f in load('sle_admin1') if f['properties']['adm1_name'] == 'Western'])

    # ---- the elevation data, every 3rd point ----
    W, H = int(round((LON1 - LON0) / RES)), int(round((LAT1 - LAT0) / RES))
    dem = np.full((H, W), np.nan, np.float32)
    tiles = sorted(glob.glob(os.path.join(demdir, '*.tif')))
    full = {}
    for path in tiles:
        a, (x0, y0, sx, sy) = read_tile(path)
        full[os.path.basename(path)] = (a, (x0, y0, sx, sy))
        a = a[::STEP, ::STEP]
        c0, r0 = int(round((x0 - LON0) / RES)), int(round((LAT1 - y0) / RES))
        rr0, cc0, rr1, cc1 = max(r0, 0), max(c0, 0), min(r0 + a.shape[0], H), min(c0 + a.shape[1], W)
        if rr1 > rr0 and cc1 > cc0:
            dem[rr0:rr1, cc0:cc1] = a[rr0 - r0:rr1 - r0, cc0 - c0:cc1 - c0]
    lons = LON0 + (np.arange(W) + 0.5) * RES
    lats = LAT1 - (np.arange(H) + 0.5) * RES
    LO, LA = np.meshgrid(lons, lats)
    inside = contains_xy(country, LO, LA)
    z = np.nan_to_num(dem, nan=0)
    smooth = ndimage.median_filter(z, size=9)          # (trees and speckle off: about 2.5 km)

    # ---- the Peninsula: the Western Area, cut on the east at the foot of the mountains ----
    wa_m = contains_xy(wa, LO, LA) & inside
    lowland = wa_m & (smooth < PENINSULA_FOOT) & (LO > -13.16)
    lab, n = ndimage.label(lowland)
    east_of = contains_xy(country.difference(wa).buffer(0.01), LO, LA)
    joined = ndimage.binary_dilation(~wa_m & inside, iterations=2)
    cut = np.isin(lab, [k for k in range(1, n + 1) if ((lab == k) & (east_of | joined)).any()])
    peninsula = outline(wa_m & ~cut, LO, LA, 3, 0.004, 5, 5).intersection(wa)
    small_isles = [p for p in getattr(wa, 'geoms', [wa]) if p.area * KM2 < 30]          # the Banana Islands (high)
    peninsula = unary_union([peninsula] + small_isles)
    pen_m = contains_xy(peninsula, LO, LA)

    # ---- land regions ----
    low = (smooth < SWAMP_BELOW) & inside & ~pen_m
    lab, n = ndimage.label(low | ~inside)
    coast = np.isin(lab, np.unique(lab[~inside & (lab > 0)])) & low               # low land joined to the sea
    high = (ndimage.uniform_filter((smooth > PLATEAU_ABOVE).astype(float), 15) > 0.5) & inside & ~pen_m
    regions = {}
    land = country.simplify(0.0008)                     # (the coast a little simpler: the regions still fit together)
    peninsula = peninsula.simplify(0.0008).intersection(land)
    rest = land.difference(peninsula)
    regions['Coastal swamps'] = outline(coast, LO, LA, 6, 0.004, 60, 60).intersection(rest)
    regions['Interior plateau'] = outline(high & ~coast, LO, LA, 6, 0.004, 60, 60).intersection(rest).difference(regions['Coastal swamps'])
    regions['Sierra Leone Peninsula Mountains'] = peninsula
    regions['Interior plains'] = land.difference(unary_union(list(regions.values())))
    write('land_regions', [{'type': 'Feature', 'properties': {'name': k, 'km2': round(g.area * KM2)}, 'geometry': rounded(g)}
                           for k, g in regions.items()])

    # ---- ranges ----
    relief = ndimage.maximum_filter(z, RELIEF_WINDOW) - ndimage.minimum_filter(z, RELIEF_WINDOW)
    rough = ndimage.binary_opening(ndimage.binary_closing(relief > RELIEF_MIN, iterations=3), iterations=1) & inside & ~pen_m
    lab, n = ndimage.label(rough)
    masks, dist = {}, {}
    for name, pts, r_seed, r_reach in RANGES:
        d = np.min([np.hypot(LO - x, LA - y) for x, y in pts], axis=0)
        ids = np.unique(lab[(d < r_seed) & rough])
        masks[name] = np.isin(lab, ids[ids > 0]) & (d < r_reach)
        dist[name] = d
    names = [r[0] for r in RANGES]
    for i, a in enumerate(names):                       # land two ranges reach goes to the nearer one
        for b in names[i + 1:]:
            both = masks[a] & masks[b]
            if both.any():
                a_wins = dist[a] <= dist[b]
                masks[b] &= ~(both & a_wins)
                masks[a] &= ~(both & ~a_wins)
    feats = []
    for name in names:
        g = outline(masks[name], LO, LA, 2.5, 0.004, 15, 10).intersection(rest)
        feats.append({'type': 'Feature', 'properties': {'name': name, 'km2': round(g.area * KM2)}, 'geometry': rounded(g)})
    write('ranges', feats)

    # ---- peaks ----
    feats = []
    for name, (x0, y0, x1, y1), height in PEAKS:
        m = (LA > y0) & (LA < y1) & (LO > x0) & (LO < x1)
        r, c = np.unravel_index(np.argmax(np.where(m, z, -1)), z.shape)
        feats.append({'type': 'Feature', 'properties': {'name': name, 'height': height, 'data_height': int(round(z[r, c]))},
                      'geometry': rounded(Point(lons[c], lats[r]))})
    write('peaks', feats)

    # ---- lakes ----
    feats = []
    a, (x0, y0, sx, sy) = full['Copernicus_DSM_COG_30_N09_00_W012_00_DEM.tif']
    flo = x0 + (np.arange(a.shape[1]) + 0.5) * sx
    fla = y0 - (np.arange(a.shape[0]) + 0.5) * sy
    FLO, FLA = np.meshgrid(flo, fla)
    eight = np.ones((3, 3))
    (sx0, sy0), level = SONFON
    r, c = int((y0 - sy0) / sy), int((sx0 - x0) / sx)
    lab, _ = ndimage.label(a <= level, structure=eight)
    sonfon = lab == lab[r, c]
    flat = np.abs(a - BUMBUNA_SURFACE) < 0.05
    lab, n = ndimage.label(flat, structure=eight)
    surface = lab == (np.argmax(ndimage.sum(flat, lab, range(1, n + 1))) + 1)
    below_dam = FLA < BUMBUNA_DAM
    lab, _ = ndimage.label(((a <= BUMBUNA_FILL) | surface) & ~below_dam, structure=eight)
    ids = np.unique(lab[surface])
    bumbuna = np.isin(lab, ids[ids > 0])
    for name, mask, sigma, source in [('Lake Sonfon', sonfon, 2, 'Copernicus GLO-90: the 556 m line'),
                                      ('Bumbuna reservoir', bumbuna, 1.2, 'Copernicus GLO-90: filled to 255 m, stopped at the dam')]:
        g = outline(mask, FLO, FLA, sigma, 0.0005)
        g = max(getattr(g, 'geoms', [g]), key=lambda p: p.area)
        g = Polygon(g.exterior)
        feats.append({'type': 'Feature', 'properties': {'name': name, 'source': source, 'km2': round(g.area * KM2, 1)},
                      'geometry': rounded(g, 5)})
    hl = []
    for f in json.load(open(lakes_path, encoding='utf-8'))['features']:
        g = shape(f['geometry'])
        if 'Line' in g.geom_type:                       # (outlines as lines: make them areas)
            g = unary_union([Polygon(l.coords).buffer(0) for l in getattr(g, 'geoms', [g]) if len(l.coords) >= 4])
        hl.append(g)
    for name, (x, y) in HYDROLAKES.items():
        g = min(hl, key=lambda q: q.centroid.distance(Point(x, y)))
        g = g.simplify(0.0005)
        feats.append({'type': 'Feature', 'properties': {'name': name, 'source': 'HydroLAKES v1.0', 'km2': round(g.area * KM2, 1)},
                      'geometry': rounded(g, 5)})
    write('lakes', feats)
    make_rivers(country, rivers_base)


def make_rivers(country, rivers_base):
    reaches = read_shapefile(rivers_base, lambda x0, y0, x1, y1: x1 >= -13.6 and x0 <= -10.0 and y1 >= 6.7 and y0 <= 10.3)
    R = {int(rec['HYRIV_ID']): (rec, line) for rec, line in reaches}
    up = {}
    for i, (rec, line) in R.items():
        up.setdefault(int(rec['NEXT_DOWN']), []).append(i)

    def stem(i):                                        # the reach and all the reaches up its main stem
        path = [i]
        while up.get(path[-1]):
            path.append(max(up[path[-1]], key=lambda s: R[s][0]['UPLAND_SKM']))
        return path

    def line_of(path):
        g = linemerge([R[k][1] for k in path]).intersection(country.buffer(0.012))
        return g.simplify(0.002)
    feats = []
    for name, outlet, top in MAIN_RIVERS:
        path = stem(outlet)
        if name == 'Waanje River':                     # with the channels from the lakes, down to the Waanje
            on = set(path)
            for start in LAKE_OUTLETS.values():
                k = start
                while k not in on and k in R:
                    path.append(k)
                    k = int(R[k][0]['NEXT_DOWN'])
        tributary = None
        if top:                                        # cut where the river starts (the rest is a tributary)
            k = min(range(len(path)), key=lambda j: R[path[j]][1].distance(Point(*top)))
            path, tributary = path[:k + 1], path[k + 1:]
        feats.append({'type': 'Feature', 'properties': {'name': name, 'kind': 'main', 'flow_m3s': round(R[outlet][0]['DIS_AV_CMS'])},
                      'geometry': rounded(line_of(path))})
        if tributary:
            feats.append({'type': 'Feature', 'properties': {'name': '', 'kind': 'tributary'}, 'geometry': rounded(line_of(tributary))})
    for outlet in TRIBUTARIES:
        feats.append({'type': 'Feature', 'properties': {'name': '', 'kind': 'tributary'}, 'geometry': rounded(line_of(stem(outlet)))})
    write('rivers', feats)


if __name__ == '__main__':
    main()
