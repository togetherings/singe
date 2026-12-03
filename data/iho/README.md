# IHO limits of the oceans and seas (Oceans and Seas maps)

The International Hydrographic Organization's *Limits of Oceans and Seas* (Special Publication 23, 3rd edition, 1953),
digitized by Rainer Sieger: International Hydrographic Organization, IHO; Sieger, Rainer (2012): *Limits of oceans and
seas in digitized, machine readable form* [dataset]. Alfred Wegener Institute, Helmholtz Centre for Polar and Marine
Research, Bremerhaven, PANGAEA, <https://doi.org/10.1594/PANGAEA.777975>. Licence:
[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/): it may be shared and changed, with credit (SINGE credits it
in CREDITS.md, in the maps' credit lines, and in the shapes file's header). This file is only for rebuilding the maps:
it is never in the game's zips.

| File | Used by |
|---|---|
| `Limits_of_oceans_and_seas.tab` | `tools/globe.py`: the oceans and seas of the Oceans and Seas maps (`maps/oceans/shapes.js`) |

The table has one row per point: the name of the ocean or sea, its latitude and longitude, the IHO's number for the
area and the point's place in its outline. An area cut by 180 degrees is two areas ("..., western part" and
"..., eastern part"), which the tool joins. The 1953 limits have no Southern Ocean; a few areas (the Natuna Sea and the
seas round Antarctica, for example) look like they come from the IHO's 2002 draft, which was never approved.

`tools/globe.py` says how SINGE uses it (which smaller seas go with each major sea, and what happens to the rest).
`data/pb2002/README.md` has the command that rebuilds the globe maps.
