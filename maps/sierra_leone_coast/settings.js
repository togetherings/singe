/* ==========================================================================
   MAP SETTINGS: Sierra Leone: coast and islands   (hand-edited; the shapes are made by tools/sierra_leone_coast.py)
   --------------------------------------------------------------------------
   A flat map like the districts map (maps/sierra_leone/settings.js explains the settings). Its places are bays and
   estuaries (water), shores and peninsulas, islands, and three capes (circles). The districts are grey behind them.
   Small islands and the capes have a circle while they are small on screen (as on the World map). The owner's choices,
   2026-11-30: no beaches (places to visit, all on the Peninsula); Tiwai Island with the other islands, where it is.
   Translations: maps/sierra_leone_coast/lang/<code>.json.
   ========================================================================== */
(window.GeoMapSettings = window.GeoMapSettings || []).push({
  id: 'sierra_leone_coast',
  name: 'Sierra Leone: coast and islands',
  blurb: 'Find the bays and estuaries, shores and peninsulas, and islands and capes',
  image: 'maps/sierra_leone/flag.svg',
  credit: 'Coast and islands: Sierra Leone - Subnational Administrative Boundaries (COD-AB), Government of Sierra Leone / OCHA / ITOS, via the Humanitarian Data Exchange. License: CC BY-IGO. Modified by SINGE: the outlines of the water, of Turner\'s Peninsula, and of Tiwai Island are drawn by hand and are approximate.',
  orientation: 'vertical',
  zoom_levels: 5,
  circle_ratio: 0.008,
  marker_px: 16,
  pass_accuracy: { regions: 80 },
  skip: true,
  modes: { practice: true, regions: true, capitals: false, flags: false },
  regions: {
    'Sierra Leone River': { info: 'The wide, salty mouth (estuary) of the Rokel River and Port Loko Creek, 6 to 16 km across. Freetown lies on its south shore and Lungi on its north shore. It is one of the largest natural harbours in the world, and a protected wetland.' },
    'Scarcies estuary': { info: 'Where the Great Scarcies and the Little Scarcies meet the sea, among mangrove islands. Its swamps are cleared for rice farming.' },
    'Yawri Bay': { info: 'The wide bay between the south end of the Freetown Peninsula and the Shenge Peninsula, lined with mangroves and rich in fish and birds.' },
    'Sherbro River': { info: 'The water behind Sherbro Island, where the Jong and other rivers reach the sea through creeks and mangroves.' },
    'Freetown Peninsula': { info: 'Also called the Sierra Leone Peninsula. Its mountains, the Lion Mountains (Serra Leoa), gave the country its name. Freetown is at its northern tip.' },
    'Bullom Shore': { info: 'The low northern shore of the Sierra Leone River, opposite Freetown, where Lungi and the international airport are. It is named after the Bullom (Sherbro) people. On this map it is Kaffu Bullom chiefdom.' },
    'Shenge Peninsula': { info: 'A narrow peninsula at the south side of Yawri Bay, with the fishing town of Shenge at its tip.' },
    "Turner's Peninsula": { info: 'A long, narrow strip of sand between the sea and the lagoons behind it, from Sherbro Island to Sulima near the border with Liberia. It is drawn here about 4 km wide.' },
    'Sherbro Island': { info: 'The largest island of Sierra Leone, about 600 km2. Bonthe, on its east side, was once an important port.' },
    'Banana Islands': { info: 'Three small islands off the south end of the Freetown Peninsula: Dublin, Ricketts, and Mes-Meheux.' },
    'Turtle Islands': { info: 'A group of small, low islands west of Sherbro Island, home to fishing communities.' },
    'Plantain Island': { info: 'A small island off Shenge, where an English slave-trading post stood in the 1700s.' },
    'Bunce Island': { info: 'A tiny island in the Sierra Leone River. From about 1670 to 1807 it was a British slave-trading fort; thousands of Africans were shipped from here to the Americas.' },
    'Tasso Island': { info: 'An island in the Sierra Leone River, near Bunce Island, and a chiefdom of its own.' },
    'Tiwai Island': { info: 'An island in the Moa River (inland, not on the coast), protected as a wildlife sanctuary: it has many kinds of monkeys, and pygmy hippos. Its outline here is approximate.' },
    'Cape Sierra Leone': { info: 'The north-west tip of the Freetown Peninsula, at the mouth of the Sierra Leone River, with a lighthouse.' },
    'Tagrin Point': { info: 'The tip of the Bullom Shore, across the mouth of the Sierra Leone River from Freetown.' },
    'Cape St Ann': { info: 'The west tip of Sherbro Island.' }
  }
});
