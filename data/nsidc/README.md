# NSIDC Sea Ice Index (Arctic sea ice, Deserts, forests, and biomes map)

Fetterer, F., K. Knowles, W. N. Meier, M. Savoie, A. K. Windnagel, and T. Stafford (2025), *Sea Ice Index*, G02135,
Version 4, National Snow and Ice Data Center, Boulder, Colorado, <https://doi.org/10.7265/a98x-0f50>, from
<https://noaadata.apps.nsidc.org/NOAA/G02135/> (`north/monthly/shapefiles/shp_median/`). NSIDC's condition of use is
that the data set is cited (CREDITS.md does, and so do the map's credit line and shapes file). These files are only for
rebuilding the maps: they are never in the game's zips.

| File | Used by |
|---|---|
| `median_extent_N_09_1981-2010_polyline_v4.0.zip` | `tools/physical.py`: the September median ice edge (1981–2010), made into the area of the "Arctic sea ice" place |
| `median_extent_N_03_1981-2010_polyline_v4.0.zip` | `tools/physical.py`: the March median edge, drawn as a dashed line (not a place) |

The files are in NSIDC's polar stereographic projection (their `.prj`); the tool turns them back into longitude and
latitude. Only the 1981–2010 medians were in the download (2026-12-04).
