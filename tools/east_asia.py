#!/usr/bin/env python3
"""Build maps/east_asia/shapes.js: the Japan, Korea, and Taiwan map.

    pip install shapely
    python3 tools/east_asia.py

Reads (zipped, as they are in the repository):
  data/natural_earth/ne_10m_admin_1_east_asia_area.geojson.zip   Natural Earth 5.1.2 admin-1 (public domain): every
      province of Japan, both Koreas, Taiwan, and the parts of China, Russia, and Mongolia near the map
  data/geoboundaries/geoboundaries_chn_adm2_jilin_border.geojson.zip   geoBoundaries' China counties (PDDL): Yanbian's
      eight cities and counties, Changbai County, and the counties around them
  data/geoboundaries/geoboundaries_prk_adm2_kaesong_area.geojson.zip   geoBoundaries' North Korea counties (CC BY 3.0
      IGO, from WFP and OCHA): Kaesong City and Jangphung County (Kaesong Special City), and the counties around them

One shapes file, two maps (maps/east_asia/settings.js): the COUNTRIES (Japan, South Korea, North Korea, Taiwan, China,
Russia: the 'un' scope, every part merged into its country) and the REGIONS (the 'all' scope: the parts on their own,
with China and Russia grey). It is a window on the world like the British Isles map: the World map's Miller
projection, larger, and squeezed sideways (X_SCALE) so the islands keep their shape at about 35 degrees north.

  Japan (an empty "container": its parts carry the shapes): Hokkaido, Honshu's five regions (Tohoku, Kanto, Chubu,
     Kansai, Chugoku, made of their prefectures), Shikoku, Kyushu, Tsushima (out of Nagasaki), the Ryukyu Islands
     (Okinawa Prefecture with the Amami Islands of Kagoshima: Natural Earth's Okinawa shape has them already) less
     Okinawa Island, Okinawa Island, and the
     Ogasawara Islands (out of Tokyo: the Bonin and Volcano Islands; Okinotorishima and Minami-Torishima are off the
     map). Honshu itself is a place with no shape of its own: a dashed outline round the island ("chain"), going
     round Awaji Island (Kansai's, not Honshu's). The Ryukyu Islands have a dashed outline round the whole chain too.
  The Koreas (containers): the traditional regions, made of today's provinces and cities. Gyeonggi (Seoul, Incheon,
     Gyeonggi, and Kaesong) and Gwandong (Gangwon and Kangwon) lie in both, so each is two parts joined into one place
     on the regions map (tools/world.py's JOIN). Kaesong is cut out of North Hwanghae along geoBoundaries' Kaesong City
     and Jangphung County.
  Taiwan: every county of Taiwan's admin-1, Penghu with it.
  China: the land on the map, less Yanbian Korean Autonomous Prefecture and Changbai Korean Autonomous County, made
     from geoBoundaries' counties (inland edges) and Natural Earth's border (the river border with North Korea), so
     they meet North Korea with no gap and no overlap.
  Russia: the land on the map, less the four southern Kuril islands Japan claims (Iturup, Kunashir, Shikotan, and
     the Habomai Islands), a part of Russia: grey with Russia on the countries map, a place on the regions map.
"""
import argparse
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from window_map import Projection, read_zip, feature_geom, polygons, multi, snap_to, write_shapes  # noqa: E402

from shapely.geometry import box, Point  # noqa: E402
from shapely.ops import unary_union  # noqa: E402

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
K = 100                       # SVG units per degree (the World map has 20)
X_SCALE = 0.93                # Miller stretches east-west by about 1.08 more than north-south at 35 degrees north
TOLERANCE = 0.006             # border simplification, in degrees (about 600 m)
AREA = box(119.0, 21.4, 150.2, 46.9)          # everything is cut to this

JAPAN = {
    'Hokkaido': ['JP-01'],
    'Tōhoku': ['JP-02', 'JP-03', 'JP-04', 'JP-05', 'JP-06', 'JP-07'],
    'Kantō': ['JP-08', 'JP-09', 'JP-10', 'JP-11', 'JP-12', 'JP-13', 'JP-14'],
    'Chūbu': ['JP-15', 'JP-16', 'JP-17', 'JP-18', 'JP-19', 'JP-20', 'JP-21', 'JP-22', 'JP-23'],
    'Kansai': ['JP-24', 'JP-25', 'JP-26', 'JP-27', 'JP-28', 'JP-29', 'JP-30'],
    'Chūgoku': ['JP-31', 'JP-32', 'JP-33', 'JP-34', 'JP-35'],
    'Shikoku': ['JP-36', 'JP-37', 'JP-38', 'JP-39'],
    'Kyushu': ['JP-40', 'JP-41', 'JP-42', 'JP-43', 'JP-44', 'JP-45', 'JP-46'],
    'Ryukyu Islands': ['JP-47'],
}
HONSHU = ['Tōhoku', 'Kantō', 'Chūbu', 'Kansai', 'Chūgoku']
KOREA = {   # region: [(part name, country, provinces)]
    'Gwanseo': [('Gwanseo', 'North Korea', ['KP-01', 'KP-02', 'KP-03', 'KP-04'])],
    'Gwanbuk': [('Gwanbuk', 'North Korea', ['KP-08', 'KP-09', 'KP-10', 'KP-13'])],
    'Haeseo': [('Haeseo', 'North Korea', ['KP-05', 'KP-06'])],           # (less Kaesong: see below)
    'Gwandong': [('Gwandong (North Korea)', 'North Korea', ['KP-07']), ('Gwandong (South Korea)', 'South Korea', ['KR-42'])],
    'Gyeonggi': [('Gyeonggi (South Korea)', 'South Korea', ['KR-11', 'KR-28', 'KR-41'])],   # (and Kaesong)
    'Hoseo': [('Hoseo', 'South Korea', ['KR-30', 'KR-50', 'KR-43', 'KR-44'])],
    'Honam': [('Honam', 'South Korea', ['KR-29', 'KR-45', 'KR-46'])],
    'Yeongnam': [('Yeongnam', 'South Korea', ['KR-26', 'KR-27', 'KR-31', 'KR-47', 'KR-48'])],
    'Jeju': [('Jeju', 'South Korea', ['KR-49'])],
}
KAESONG = ['Kaesong City', 'Jangphung']                   # geoBoundaries PRK ADM2: Kaesong Special City
YANBIAN = ['Yanjishi', 'Tumenshi', 'Dunhuashi', 'Huichunshi', 'Longjingshi', 'Helongshi', 'Wangqingxian', 'Antuxian']
CHANGBAI = ['Changbaichaoxianzuxian']
KURILS = box(145.5, 43.2, 149.3, 45.75)                  # the four islands (Urup, farther north-east, is not claimed)
TSUSHIMA = box(129.1, 34.05, 129.55, 34.75)
AMAMI = 28.9                                             # Kagoshima's islands south of this latitude are the Amami Islands
OKINAWA_ISLAND = Point(127.85, 26.45)                    # a point on Okinawa Island
OGASAWARA = 30.0                                         # Tokyo's islands south of this latitude
AWAJI = Point(134.85, 34.4)                              # a point on Awaji Island


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--admin1', default=os.path.join(ROOT, 'data/natural_earth/ne_10m_admin_1_east_asia_area.geojson.zip'))
    ap.add_argument('--chn', default=os.path.join(ROOT, 'data/geoboundaries/geoboundaries_chn_adm2_jilin_border.geojson.zip'))
    ap.add_argument('--prk', default=os.path.join(ROOT, 'data/geoboundaries/geoboundaries_prk_adm2_kaesong_area.geojson.zip'))
    ap.add_argument('--out', default=os.path.join(ROOT, 'maps/east_asia/shapes.js'))
    args = ap.parse_args()

    prov, by_country = {}, {}
    for f in read_zip(args.admin1):
        p = f['properties']
        g = feature_geom(f).intersection(AREA)
        if g.is_empty:
            continue
        prov[p['iso_3166_2']] = g
        by_country.setdefault(p['adm0_a3'], []).append(g)
    regions = []

    def add(name, geom, kind, **kw):
        r = {'name': name, 'geom': geom, 'kind': kind, 'cont': 'Asia', 'sub': 'Eastern Asia'}
        r.update(kw)
        regions.append(r)
        return r

    # ---- Japan ----
    jp = {n: unary_union([prov[c] for c in codes]) for n, codes in JAPAN.items()}
    kago = polygons(jp['Kyushu'])               # (Natural Earth draws the Amami Islands in Okinawa's shape already; any in
    amami = [p for p in kago if p.representative_point().y < AMAMI]       # Kagoshima's go to the Ryukyus too)
    jp['Kyushu'] = multi([p for p in kago if p.representative_point().y >= AMAMI])
    nag = polygons(jp['Kyushu'])
    tsushima = [p for p in nag if TSUSHIMA.contains(p.representative_point())]
    jp['Kyushu'] = multi([p for p in nag if not TSUSHIMA.contains(p.representative_point())])
    kanto = polygons(jp['Kantō'])
    oga = [p for p in kanto if p.representative_point().y < OGASAWARA and p.representative_point().x > 140.5]
    jp['Kantō'] = multi([p for p in kanto if p.representative_point().y >= OGASAWARA])   # (Okinotorishima, a reef, is left out)
    ryukyu = polygons(jp['Ryukyu Islands']) + amami
    oki = [p for p in ryukyu if p.contains(OKINAWA_ISLAND)]
    if len(oki) != 1 or not tsushima or not oga:
        sys.exit('island not found: Okinawa %d, Tsushima %d, Ogasawara %d, Amami %d' % (len(oki), len(tsushima), len(oga), len(amami)))
    rest = [p for p in ryukyu if p is not oki[0]]
    # Honshu's dashed outline: round the main island of its five regions, not round Awaji (Kansai's), Shikoku, or Kyushu
    main = max(polygons(unary_union([jp[n] for n in HONSHU])), key=lambda p: p.area)
    awaji = [p for p in polygons(jp['Kansai']) if p.contains(AWAJI)][0]
    keep_out = unary_union([awaji.buffer(0.06), jp['Shikoku'].buffer(0.06), jp['Kyushu'].buffer(0.06)])
    honshu_ring = max(polygons(main.buffer(0.16).buffer(-0.04).difference(keep_out)), key=lambda p: p.area).simplify(0.02)
    ryukyu_ring = unary_union([p.buffer(0.22) for p in ryukyu]).buffer(0.1).buffer(-0.1).simplify(0.02)
    for n in ['Hokkaido'] + HONSHU + ['Shikoku', 'Kyushu']:
        add(n, jp[n], 'part', part_of='Japan', code='JPN')
    hc = main.representative_point()
    add('Honshu', None, 'part', part_of='Japan', code='JPN', chain=honshu_ring, mk=(138.0, 36.3), sz=1200)
    add('Tsushima', multi(tsushima), 'part', part_of='Japan', code='JPN')
    add('Okinawa Island', oki[0], 'part', part_of='Japan', code='JPN')
    add('Ryukyu Islands', multi(rest), 'part', part_of='Japan', code='JPN', chain=ryukyu_ring)
    add('Ogasawara Islands', multi(oga), 'part', part_of='Japan', code='JPN')
    add('Japan', None, 'un', code='JPN')
    print('Ryukyu Islands: %d islands (%d moved from Kagoshima); Tsushima %d, Ogasawara %d islands'
          % (len(ryukyu), len(amami), len(tsushima), len(oga)))
    del hc

    # ---- the Koreas ----
    kaesong_gb, prk_others = [], []
    for f in read_zip(args.prk):
        (kaesong_gb if f['properties']['shapeName'] in KAESONG else prk_others).append(feature_geom(f))
    hb = prov['KP-06']
    kaesong = snap_to(unary_union(kaesong_gb), [o for o in prk_others], hb, 0.03).intersection(hb)
    prov['KP-06'] = hb.difference(kaesong)
    print('Kaesong: %.3f sq. degrees out of North Hwanghae' % kaesong.area)
    for region, parts in KOREA.items():
        for part, country, codes in parts:
            g = unary_union([prov[c] for c in codes])
            kw = {'part_of': country, 'code': 'PRK' if country == 'North Korea' else 'KOR'}
            if len(parts) > 1 or region == 'Gyeonggi':
                kw['join'] = region
            add(part, g, 'part', **kw)
    add('Gyeonggi (North Korea)', kaesong, 'part', part_of='North Korea', code='PRK', join='Gyeonggi')
    add('South Korea', None, 'un', code='KOR')
    add('North Korea', None, 'un', code='PRK')

    # ---- Taiwan ----
    add('Taiwan', unary_union(by_country['TWN']), 'un', code='TWN')

    # ---- China ----
    china = unary_union(by_country['CHN'])
    yb, cb, others = [], [], []
    for f in read_zip(args.chn):
        n = f['properties']['shapeName']
        (yb if n in YANBIAN else cb if n in CHANGBAI else others).append(feature_geom(f))
    yanbian = snap_to(unary_union(yb), others + cb, china, 0.12)
    changbai = snap_to(unary_union(cb), others + yb, china, 0.12).difference(yanbian)
    add('Yanbian', yanbian, 'part', part_of='China', code='CHN')
    add('Changbai', changbai, 'part', part_of='China', code='CHN')
    add('China', china.difference(yanbian).difference(changbai), 'un', code='CHN')
    print('Yanbian %.2f, Changbai %.3f sq. degrees' % (yanbian.area, changbai.area))

    # ---- Russia, and Mongolia's corner ----
    russia = unary_union(by_country['RUS'])
    kurils = [p for p in polygons(russia) if KURILS.contains(p.representative_point())]
    if len(kurils) < 4:
        sys.exit('only %d islands for the South Kurils' % len(kurils))
    add('Northern Territories/South Kurils', multi(kurils), 'part', part_of='Russia', code='RUS')
    add('Russia', russia.difference(multi(kurils)), 'un', code='RUS')
    if by_country.get('MNG'):
        add('Mongolia', unary_union(by_country['MNG']), 'neighbour', code='MNG')

    head = ('/* Japan, Korea, and Taiwan map shapes, generated by tools/east_asia.py - do not edit by hand.\n'
            '   Sources: Natural Earth 5.1.2 Admin 1 (public domain, naturalearthdata.com); geoBoundaries (geoboundaries.org):\n'
            '   China ADM2 (PDDL, for Yanbian and Changbai) and North Korea ADM2 (CC BY 3.0 IGO, WFP and OCHA, for Kaesong).\n'
            '   Miller projection like the World map, at %d units per degree, squeezed sideways by %.2f.\n'
            '   Settings: maps/east_asia/settings.js. */\n' % (K, X_SCALE))
    write_shapes(args.out, 'east_asia', regions, Projection(K, X_SCALE), TOLERANCE, head, small_px=60)


if __name__ == '__main__':
    main()
