# geoBoundaries data (Japan, Korea, and Taiwan map)

Natural Earth has counties for the United States only, so the Japan, Korea, and Taiwan map takes three of its places
from [geoBoundaries](https://www.geoboundaries.org) (Runfola, D. et al., 2020, *geoBoundaries: A global database of
political administrative boundaries*, PLoS ONE 15(4): e0231866), gbOpen release, from github.com/wmgeolab/geoBoundaries
(`releaseData/gbOpen/<ISO>/ADM2/`). Small extracts, zipped; only for rebuilding the map (never in the game's zips).

| File | From | Licence | Used by `tools/east_asia.py` for |
|---|---|---|---|
| `geoboundaries_chn_adm2_jilin_border.geojson.zip` | CHN ADM2 (China's national surveying agency, 2017): the 53 counties near Jilin's border with North Korea | [PDDL](https://opendatacommons.org/licenses/pddl/1-0/) | Yanbian Korean Autonomous Prefecture (its eight cities and counties) and Changbai Korean Autonomous County |
| `geoboundaries_prk_adm2_kaesong_area.geojson.zip` | PRK ADM2 (World Food Programme and OCHA, 2019): the 25 counties round Kaesong | [CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/) | Kaesong (Kaesong City and Jangphung County), part of Gyeonggi |

geoBoundaries' lines do not match Natural Earth's: its Changbai reaches 5–10 km into North Korea. So each unit is
grown a little, cut to its Natural Earth country, and has its neighbours taken out (`snap_to` in
`tools/window_map.py`): its inland edges are geoBoundaries', its borders with other countries Natural Earth's, with no
gaps or overlaps.
