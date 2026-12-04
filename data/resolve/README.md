# RESOLVE Ecoregions 2017 (Deserts, forests, and biomes map)

Dinerstein, E., et al. (2017), *An Ecoregion-Based Approach to Protecting Half the Terrestrial Realm*, BioScience 67(6),
534–545, <https://doi.org/10.1093/biosci/bix014>; data from <https://ecoregions.appspot.com>. Licence:
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): it may be shared and changed, with credit (SINGE credits it in
CREDITS.md, in the map's credit line and in the shapes file's header). These files are only for rebuilding the maps:
they are never in the game's zips.

The full data (`Ecoregions2017.zip`, about 150 MB) is too big to keep here. `tools/resolve_extract.py` makes this small
extract from it:

| File | What it holds | Used by |
|---|---|---|
| `biomes.geojson.zip` | the 14 biomes and "N/A" (rock and ice; RESOLVE gives it the number 11, like tundra), each the union of its ecoregions, simplified | `tools/physical.py`: the Biomes box |
| `ecoregions.geojson.zip` | the ecoregions the map uses by name (deserts, forests, wetlands), and all the tropical moist and boreal forests, simplified | `tools/physical.py`: the named deserts and forests, the Okavango Delta, the Everglades, and the Mesopotamian Marshes |

Rebuild the extract (needs `pip install shapely pyshp`), after unzipping the full data:

    python3 tools/resolve_extract.py path/to/Ecoregions2017.shp
