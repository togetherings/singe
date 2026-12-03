# SINGE geodata: the places of the World maps, for other programs

SINGE (Studies In Geography) publishes the places of its World and continent maps here, so other programs can use
them as a reference: a quiz, a game like Beacon Hunt, a lesson. It is the same data the game shows, made from the
game's own files by `tools/geodata.py`, so it never disagrees with the maps.

## What's here

In this folder (small, and always up to date with the game):

| File | What it has |
|---|---|
| `places.json` | Every place of the World map: countries, territories, parts of countries, and disputed places (about 300) |
| `groupings.json` | Ways to group the places: SINGE's regions, Natural Earth's sub-regions, and the Continents map's models |

In the **geodata zip** attached to each SINGE release (`singe-geodata-<version>.zip`), also:

| File | What it has |
|---|---|
| `places.geojson` | Each place's shape, in longitude and latitude, simplified (about 3 km) |
| `continent_pieces.geojson` | The 15 pieces of land that the Continents map's models group into continents |

## places.json

```json
{
  "id": "SLE",
  "name": {"en": "Sierra Leone", "fr": "Sierra Leone"},
  "other_names": {},
  "kind": "un",
  "un_member": true,
  "iso2": "SL",
  "capital": {"name": {"en": "Freetown", "fr": "Freetown"}, "lat": 8.472, "lon": -13.2362},
  "flag": "maps/world/flags/sl.svg",
  "continent_ne": "Africa",
  "subregion_ne": "Western Africa",
  "singe_maps": ["africa", "africa_all", "africa_west"],
  "point": [-11.8, 8.564]
}
```

| Field | Meaning |
|---|---|
| `id` | Stable: the ISO 3166-1 alpha-3 code (Natural Earth's own code for a few places without one, such as `SAH` for Western Sahara). A part of a country is its country's code and its name: `USA-alaska`, `ESP-canary-islands`. |
| `name`, `other_names` | By language (`en`, `fr`). Other names are the ones SINGE gives after a slash: "Easter Island/Rapa Nui". |
| `kind` | `un` (a UN member), `observer` (Vatican City, Palestine), `partial` (recognised by some countries: Kosovo, Taiwan...), `territory` (a dependent territory), `part` (a part of a country shown on its own: Alaska, Corsica), `none` (held by nobody, or disputed with no line: Bir Tawil) |
| `part_of` | For a part: the `id` of its country |
| `claimed_by` | The `id`s of the countries that claim the place, where that matters |
| `capital` | Name by language, and where it is |
| `note` | The note SINGE shows in Learn mode, by language. Written for the game: some mention its maps ("a separate place on the maps of all countries and territories"). |
| `flag` | The flag's path in the SINGE repository (the flags' sources are in `data/flag_sources/`) |
| `continent_ne`, `subregion_ne` | Natural Earth's continent and sub-region (close to the UN's M49 regions, but not the same everywhere) |
| `singe_maps` | The SINGE continent maps that ask about the place (see `singe_regions` in groupings.json) |
| `point` | `[longitude, latitude]` of a point on the place's biggest piece: good for a marker or a label |

Places SINGE leaves out: Antarctica, and uninhabited islands (the US Minor Outlying Islands, the Spratly Islands,
and a few reefs).

## groupings.json

- **`singe_regions`**: each SINGE continent map (`africa_west`, `europe_all`, ...) with its name and the `id`s of
  the places it asks about. A place can be in more than one: Russia is on the Europe and Asia maps, Aruba on
  North and South America. `docs/PLACES.md` explains how SINGE chose them.
- **`subregions_ne`**: the sub-regions used in `subregion_ne`.
- **`continents`**: how many continents there are depends on who you ask, so the Continents map has 14
  *models*. Each model gives each of the 15 land pieces (`AFR`, `EUR`, `IND`, `ZEA`, ...) its continent:
  `{"id": "7", "title": "Seven continents", "pieces": {"AFR": "Africa", "MAD": "Africa", ...}}`.

## Using it

- **Take a release's zip** for a fixed version, or read the two JSON files from this folder at a release tag.
  `format` (in both files) goes up if a field changes meaning or goes away; new fields can be added at any time.
- **Ids stay the same** between releases. If a place is split or renamed, its old id is noted in the CHANGELOG.
- **Borders are de facto lines** (Natural Earth's): where a border is disputed, the line is where control is, and
  the disputed places are their own places (Kashmir in three, Western Sahara, the breakaway states).
- **GeoJSON:** rings follow the right-hand rule (outer rings anticlockwise). A few shapes that cross 180°
  (Russia's far east, Fiji) have longitudes a little past 180 so they stay in one piece.

## Licence

SINGE's own work here (the choice of places, the ids, the names, the notes, the groupings, and the changes to the
shapes) is given to the public domain under CC0 1.0: use it for anything, no credit needed (a link back is
welcome). The shapes and capitals come from Natural Earth, which is in the public domain too. See `LICENSE.md`.

## Making it

    python3 tools/geodata.py                 # writes places.json and groupings.json here
    python3 tools/geodata.py --check         # fails if they are out of date (the Build workflow runs this)
    python3 tools/geodata.py --zip out.zip   # also makes the release zip

The source is the game itself: the place catalogue (`maps/places/places.js` and its `lang/` files), the World map's
shapes, and the continent maps' settings. Change those, then run the tool.
