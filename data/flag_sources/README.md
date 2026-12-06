# Flag sources

Original files of flags that are kept in the game in a smaller form. Never in the game's zips (`data/*` is excluded).

| File | In the game |
|---|---|
| `Flag_of_Tristan_da_Cunha.svg.zip` | `maps/world/flags/sh-ta.svg`: the 2023 flag from Wikipedia (public domain), 1036 KB, an Inkscape drawing with 500-plus nested transforms. The game's copy (496 KB) is the same drawing with each shape's numbers rounded to what its scale on the finished flag needs (under 1/20 of a pixel at 1000 px wide), then optimised with svgo keeping transforms at 9 significant digits (svgo's default 5 moves whole groups of the crown). Checked by rendering both at 2000 px: 24 pixels of 2 million differ, from anti-aliasing. |
| `Flag_of_Bolívar_State.svg.zip` | `maps/guianas/flags/ve-b.svg`: Bolívar State's flag from Wikipedia (by its authors on Wikimedia Commons, CC BY-SA 3.0), 356 KB, most of it the coat of arms. The game's copy (101 KB) is made the Tristan da Cunha way: every number rounded to a grid of 0.5 units (under 1/20 of a pixel at 1000 px wide), then svgo (`--multipass --precision 0`). Checked by rendering both at 2000 px: 47 pixels of 4 million differ. |

New flags: run `python3 tools/clean_svg.py IN.svg OUT.svg` to remove what doesn't draw anything (metadata such as
Flagpedia's C2PA content credentials, and Inkscape/Sodipodi editor settings), and compare the two by rendering them.

The 31 bigger US state and territory flags (`maps/us/flags/`) are optimised the same way (8.4 MB to 6.5 MB for all 56;
each kept only if at least 5% smaller). Their originals are the Wikipedia files, not kept here: each was checked by
rendering it and the original at 1600 px wide, and the differences are scattered single pixels along edges.
