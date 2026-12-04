# PB2002 plate model (Tectonic plates map)

Peter Bird's plate model, PB2002 (Bird, P., 2003, *An updated digital model of plate boundaries*, Geochemistry,
Geophysics, Geosystems 4(3), 1027), as GeoJSON by Hugo Ahlenius, Nordpil, from
[github.com/fraxen/tectonicplates](https://github.com/fraxen/tectonicplates) (commit `339b0c5`, 2014). Made available
under the [Open Data Commons Attribution License](http://opendatacommons.org/licenses/by/1.0/) (`LICENSE.md`): it may be
shared and changed, with credit to Hugo Ahlenius, Nordpil and Peter Bird (SINGE credits them in CREDITS.md and in the
map's credit line). These files are only for rebuilding the maps: they are never in the game's zips.

| File | Used by |
|---|---|
| `PB2002_plates_and_boundaries.geojson.zip` | `tools/globe.py`: `PB2002_plates.json` (the 52 plates) and `PB2002_boundaries.json` (their edges) |
| `PB2002_steps.dat.zip` | `tools/physical.py`: Bird's boundary steps (the paper's data set 2): every short stretch of every plate edge with its type (spreading ridge, transform, subduction, rift, collision), for the Mountains and landforms map's plate edges, trenches, rifts, ridges, and Ring of Fire. From the paper's supplement, as supplied by the owner (2026-12-04), unchanged. |

Rebuild the Continents, Tectonic plates, and Oceans (and Seas) maps' shapes (needs `pip install shapely`; from the repository's top folder,
after unzipping this file and Natural Earth's countries into `/tmp/ne`):

    python3 tools/globe.py /tmp/ne/ne_10m_admin_0_countries.geojson /tmp/ne/PB2002_plates.json /tmp/ne/PB2002_boundaries.json \
        data/iho/Limits_of_oceans_and_seas.tab
