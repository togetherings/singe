"""
Makes SINGE's small extract of the RESOLVE Ecoregions 2017 data (data/resolve/), which tools/physical.py reads.

    python tools/resolve_extract.py path/to/Ecoregions2017.shp

The full data (Dinerstein et al. 2017, CC BY 4.0, https://ecoregions.appspot.com) is about 150 MB, too big to keep in
the repository. The extract has:
  * biomes.geojson.zip: the 14 biomes (and "Rock and ice"), each the union of its ecoregions, simplified
  * ecoregions.geojson.zip: only the ecoregions the physical maps use by name (a desert, a forest, a wetland), and the
    tropical moist forests and boreal forests, from which the Amazon, Congo, taiga and boreal forest are cut
Needs shapely and pyshp.
"""
import json
import os
import sys
import zipfile
from collections import defaultdict

import shapefile
from shapely.geometry import shape, mapping
from shapely.ops import unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(os.path.dirname(HERE), 'data', 'resolve')
# The ecoregions used by name in tools/physical.py.
NAMED = {
    'Arabian desert', 'Arabian sand desert', 'North Arabian desert', 'South Arabian plains and plateau desert',
    'East Arabian fog shrublands and sand desert', 'Arabian-Persian Gulf coastal plain desert', 'Patagonian steppe',
    'Mojave desert', 'Russian Arctic desert', 'Novosibirsk Islands Arctic desert', 'Wrangel Island Arctic desert',
    'Canadian High Arctic tundra', 'Kalaallit Nunaat High Arctic tundra', 'Bahia coastal forests', 'Bahia interior forests',
    'Serra do Mar coastal forests', 'Alto Paraná Atlantic forests', 'Araucaria moist forests', 'Pernambuco coastal forests',
    'Pernambuco interior forests', 'Atlantic Coast restingas', 'Madagascar humid forests', 'Valdivian temperate forests',
    'Northern Pacific Alaskan coastal forests', 'Central Pacific Northwest coastal forests',
    'Everglades flooded grasslands', 'Zambezian flooded grasslands', 'Tigris-Euphrates alluvial salt marsh',
}
KEEP_BIOMES = {1, 6}          # tropical moist forests (Amazon, Congo, Borneo, New Guinea), boreal forests


def write_zip(name, feats):
    os.makedirs(OUT, exist_ok=True)
    path = os.path.join(OUT, name + '.zip')
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr(name, json.dumps({'type': 'FeatureCollection', 'features': feats}, separators=(',', ':')))
    print(path, os.path.getsize(path) // 1024, 'KB')


def main(src):
    r = shapefile.Reader(src, encoding='latin-1')
    by = defaultdict(list)
    eco = []
    for sr in r.iterShapeRecords():
        rec = sr.record
        g = shape(sr.shape.__geo_interface__).buffer(0)
        if g.is_empty:
            continue
        by[(rec['BIOME_NUM'], rec['BIOME_NAME'])].append(g.simplify(0.02, preserve_topology=True))
        if rec['ECO_NAME'] in NAMED or rec['BIOME_NUM'] in KEEP_BIOMES:
            eco.append({'type': 'Feature', 'properties': {'name': rec['ECO_NAME'], 'biome': int(rec['BIOME_NUM']),
                                                          'realm': rec['REALM']},
                        'geometry': mapping(g.simplify(0.03, preserve_topology=True))})
    biomes = []
    for (num, name), gs in sorted(by.items()):
        u = unary_union(gs).simplify(0.06, preserve_topology=True)
        biomes.append({'type': 'Feature', 'properties': {'biome': int(num), 'name': name}, 'geometry': mapping(u)})
        print(num, name, len(gs))
    write_zip('biomes.geojson', biomes)
    write_zip('ecoregions.geojson', eco)


if __name__ == '__main__':
    main(sys.argv[1])
