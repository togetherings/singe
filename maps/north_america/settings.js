/* ==========================================================================
   MAP SETTINGS: North America   (hand-edited - the map SHAPES are the World map's: maps/world/shapes.js)
   --------------------------------------------------------------------------
   See maps/sierra_leone/settings.js for the settings every map has, maps/world/settings.js for those of world-type
   maps (scope, circles, nudges...), and maps/africa/settings.js for windows ("in_game", "merge", "view_pad").
   Like the Africa, Asia and Europe maps, the North America maps are WINDOWS on the World map.
   Settings that are specific to this map:
     view          [west, south, east, north]: the box the map shows (instead of fitting the regions in the game).
     cutouts       the Lesser Antilles in a box (5.85 times bigger) in the Atlantic, near the map's south-east corner,
                   on the two whole-continent maps: { id, regions: [names whose shapes are copied in, with grey
                   neighbours], area: [west, south, east, north] (what the box shows), at: [lon, lat] (its top left
                   corner), scale }. The circles of the islands in it move into the box; the real islands can
                   still be clicked. The box has no title (it would give the answer away).
     variants      the six maps of the North America package (edugame.json lists each, with "scope": 'un' or
                   'all'). The regional maps have UN countries only. The regions are SINGE's own (the owner's
                   choice, 2026-11-29):
                     North America: Canada, the United States and Mexico.
                     Central America: Belize, Guatemala, Honduras, El Salvador, Nicaragua, Costa Rica and Panama,
                       with San Andrés and Providencia (Colombia).
                     Caribbean: Greater Antilles and Lucayan Archipelago: Cuba, Jamaica, Haiti, the Dominican
                       Republic and the Bahamas.
                     Caribbean: Lesser Antilles: Antigua and Barbuda, Saint Kitts and Nevis, Dominica, Saint Lucia,
                       Saint Vincent and the Grenadines, Grenada, Barbados and Trinidad and Tobago, with Guadeloupe and
                       Martinique (France), Saba, Sint Eustatius and Bonaire (Netherlands).
                   Parts of countries that are not on the map ("stand-ins": Guadeloupe, Martinique, Saba, Sint
                   Eustatius, Bonaire, San Andrés and Providencia) are in the game on the maps of UN countries too,
                   named with their country ("Guadeloupe (France)") and with no capital or flag. Self-governing
                   territories (Puerto Rico, Aruba, the Cayman Islands...) are grey there.
                   The "all" map adds Alaska, Newfoundland, the Arctic Archipelago, Prince Edward Island, Greenland, Bermuda, Saint Pierre and
                   Miquelon, Puerto Rico, the Cayman Islands, the Turks and Caicos Islands, the U.S. and British
                   Virgin Islands, Anguilla, Montserrat, Saint Martin, Sint Maarten, Saint Barthélemy, Aruba and
                   Curaçao. Hawaii is left out (it is in Oceania).
                   (translations: maps/north_america/lang/<code>.json)
   Places in two continents (also on the South America maps): Trinidad and Tobago, Bonaire, Aruba and Curaçao (the
   Lesser Antilles off Venezuela), and San Andrés and Providencia (Colombia's islands off Nicaragua). Their notes
   say so.
   Region settings: every place of any of the six maps, with its capital, info and flag: the World map's
   (maps/world/settings.js), with the notes about continents added. The flags are the World map's
   (maps/world/flags/), so the package lists each one it uses.
   ========================================================================== */

(window.GeoMapSettings = window.GeoMapSettings || []).push({
  id: 'north_america',
  name: 'North America',
  blurb: 'Find the countries of North America',
  credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles.',
  insets: false,
  infinite_scroll: false,
  view_pad: 0.04,
  page_width: 1600,
  fit_all_min_height: 600,
  circle_ratio: 0.007,
  marker_px: 16,
  zoom_levels: 4,
  pass_accuracy: { regions: 80, capitals: 0, flags: 0 },
  skip: true,
  nudge_zoom_levels: 2,
  modes: { practice: true, regions: true, capitals: true, flags: true },

  variants: {
    north_america_north: {
      name: 'North America',
      blurb: 'Find the 3 countries of North America',
      orientation: 'horizontal',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles. The map is cut off in the far north and west.',
      view: [-158, 14, -50, 70],
      in_game: [
        'Canada', 'Mexico', 'United States'
      ]
    },
    north_america_central: {
      name: 'Central America',
      blurb: 'Find the 7 countries of Central America, and 1 place that belongs to Colombia',
      orientation: 'horizontal',
      view: [-93.5, 6.5, -77, 18.6],
      in_game: [
        'Belize', 'Costa Rica', 'El Salvador', 'Guatemala', 'Honduras', 'Nicaragua', 'Panama',
        'San Andrés and Providencia'
      ]
    },
    north_america_greater_antilles: {
      name: 'Caribbean: Greater Antilles and Lucayan Archipelago',
      blurb: 'Find the 5 countries of the Greater Antilles and the Lucayan Archipelago',
      orientation: 'horizontal',
      view: [-85.5, 17, -65.1, 27.5],
      in_game: [
        'Cuba', 'Dominican Republic', 'Haiti', 'Jamaica', 'The Bahamas'
      ]
    },
    north_america_lesser_antilles: {
      name: 'Caribbean: Lesser Antilles',
      blurb: 'Find the 8 countries of the Lesser Antilles, and 5 places that belong to France and the Netherlands',
      orientation: 'horizontal',
      view: [-70.5, 9.8, -59.2, 18.9],
      nudge_zoom_levels: 0,
      in_game: [
        'Antigua and Barbuda', 'Barbados', 'Bonaire', 'Dominica', 'Grenada', 'Guadeloupe', 'Martinique', 'Saba',
        'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Vincent and the Grenadines', 'Sint Eustatius',
        'Trinidad and Tobago'
      ]
    },
    north_america: {
      name: 'North America: UN countries',
      blurb: 'Find the 23 countries of North America, and 6 places that belong to France, the Netherlands, and Colombia',
      orientation: 'horizontal',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles. The map is cut off in the far north and west, and the Lesser Antilles are shown enlarged in a box.',
      view: [-158, 6, -10, 70],
      cutouts: [
        { id: 'lesser_antilles', regions: ['Anguilla', 'Antigua and Barbuda', 'Barbados', 'Bonaire', 'British Virgin Islands', 'Dominica', 'Grenada', 'Guadeloupe', 'Guyana', 'Martinique', 'Montserrat', 'Puerto Rico', 'Saba', 'Saint Barthélemy', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Martin', 'Saint Vincent and the Grenadines', 'Sint Eustatius', 'Sint Maarten', 'Trinidad and Tobago', 'U.S. Virgin Islands', 'Venezuela'], area: [-65.3, 9.9, -59.2, 18.9], at: [-46.1, 54.1], scale: 5.85 }
      ],
      in_game: [
        'Antigua and Barbuda', 'Barbados', 'Belize', 'Bonaire', 'Canada', 'Costa Rica', 'Cuba', 'Dominica',
        'Dominican Republic', 'El Salvador', 'Grenada', 'Guadeloupe', 'Guatemala', 'Haiti', 'Honduras', 'Jamaica',
        'Martinique', 'Mexico', 'Nicaragua', 'Panama', 'Saba', 'Saint Kitts and Nevis', 'Saint Lucia',
        'Saint Vincent and the Grenadines', 'San Andrés and Providencia', 'Sint Eustatius', 'The Bahamas',
        'Trinidad and Tobago', 'United States'
      ]
    },
    north_america_all: {
      name: 'North America: all countries and territories',
      blurb: 'Find every country and territory of North America',
      orientation: 'horizontal',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles. The map is cut off in the far north and west, and the Lesser Antilles are shown enlarged in a box.',
      view: [-158, 6, -10, 70],
      cutouts: [
        { id: 'lesser_antilles', regions: ['Anguilla', 'Antigua and Barbuda', 'Barbados', 'Bonaire', 'British Virgin Islands', 'Dominica', 'Grenada', 'Guadeloupe', 'Guyana', 'Martinique', 'Montserrat', 'Puerto Rico', 'Saba', 'Saint Barthélemy', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Martin', 'Saint Vincent and the Grenadines', 'Sint Eustatius', 'Sint Maarten', 'Trinidad and Tobago', 'U.S. Virgin Islands', 'Venezuela'], area: [-65.3, 9.9, -59.2, 18.9], at: [-46.1, 54.1], scale: 5.85 }
      ],
      in_game: [
        'Alaska', 'Anguilla', 'Antigua and Barbuda', 'Arctic Archipelago', 'Aruba', 'Barbados', 'Belize', 'Bermuda',
        'Bonaire', 'British Virgin Islands', 'Canada', 'Cayman Islands', 'Costa Rica', 'Cuba', 'Curaçao', 'Dominica',
        'Dominican Republic', 'El Salvador', 'Greenland', 'Grenada', 'Guadeloupe', 'Guatemala', 'Haiti', 'Honduras',
        'Jamaica', 'Martinique', 'Mexico', 'Montserrat', 'Newfoundland', 'Nicaragua', 'Panama', 'Prince Edward Island',
        'Puerto Rico', 'Saba', 'Saint Barthélemy', 'Saint Kitts and Nevis', 'Saint Lucia', 'Saint Martin',
        'Saint Pierre and Miquelon', 'Saint Vincent and the Grenadines', 'San Andrés and Providencia',
        'Sint Eustatius', 'Sint Maarten', 'The Bahamas', 'Trinidad and Tobago', 'Turks and Caicos Islands',
        'U.S. Virgin Islands', 'United States'
      ]
    }
  },

  regions: {
    'Prince Edward Island': {
      info: 'Canada\'s smallest province, an island in the Gulf of Saint Lawrence. The Confederation Bridge, about 13 km long, joins it to the mainland.',
      flag: ''
    },
    'Alaska': {
      info: 'A state of the United States.',
      flag: 'maps/us/flags/alaska.svg'
    },
    'Anguilla': {
      info: '',
      flag: 'maps/world/flags/ai.svg'
    },
    'Antigua and Barbuda': {
      capital: { name: 'Saint John\'s', lat: 17.118, lon: -61.85, info: '' },
      info: '',
      flag: 'maps/world/flags/ag.svg'
    },
    'Aruba': {
      info: 'A country within the Kingdom of the Netherlands, off the coast of Venezuela; it is on the South America maps too.',
      flag: 'maps/world/flags/aw.svg'
    },
    'Arctic Archipelago': {
      info: 'The islands of northern Canada, north of the mainland: Baffin Island, Ellesmere Island, Victoria Island, and thousands more. Most are in Nunavut, some in the Northwest Territories. Few people live there, most of them Inuit.',
      flag: ''
    },
    'Barbados': {
      capital: { name: 'Bridgetown', lat: 13.102, lon: -59.6165, info: '' },
      info: '',
      flag: 'maps/world/flags/bb.svg'
    },
    'Belize': {
      capital: { name: 'Belmopan', lat: 17.252, lon: -88.7671, info: '' },
      info: 'Formerly called British Honduras (until 1973).',
      flag: 'maps/world/flags/bz.svg'
    },
    'Bermuda': {
      info: '',
      flag: 'maps/world/flags/bm.svg'
    },
    'Bonaire': {
      info: 'A Dutch special municipality off the coast of Venezuela; it is on the South America maps too.',
      flag: 'maps/world/flags/bq.svg'
    },
    'British Virgin Islands': {
      info: '',
      flag: 'maps/world/flags/vg.svg'
    },
    'Canada': {
      capital: { name: 'Ottawa', lat: 45.4186, lon: -75.702, info: '' },
      info: 'The Arctic Archipelago, Newfoundland, and Prince Edward Island are separate places on the maps of all countries and territories.',
      flag: 'maps/world/flags/ca.svg'
    },
    'Cayman Islands': {
      info: '',
      flag: 'maps/world/flags/ky.svg'
    },
    'Costa Rica': {
      capital: { name: 'San José', lat: 9.9304, lon: -84.0788, info: '' },
      info: '',
      flag: 'maps/world/flags/cr.svg'
    },
    'Cuba': {
      capital: { name: 'Havana', lat: 23.1339, lon: -82.3661, info: '' },
      info: '',
      flag: 'maps/world/flags/cu.svg'
    },
    'Curaçao': {
      info: 'A country within the Kingdom of the Netherlands, off the coast of Venezuela; it is on the South America maps too.',
      flag: 'maps/world/flags/cw.svg'
    },
    'Dominica': {
      capital: { name: 'Roseau', lat: 15.301, lon: -61.387, info: '' },
      info: '',
      flag: 'maps/world/flags/dm.svg'
    },
    'Dominican Republic': {
      capital: { name: 'Santo Domingo', lat: 18.4707, lon: -69.9297, info: '' },
      info: '',
      flag: 'maps/world/flags/do.svg'
    },
    'El Salvador': {
      capital: { name: 'San Salvador', lat: 13.7033, lon: -89.2156, info: '' },
      info: '',
      flag: 'maps/world/flags/sv.svg'
    },
    'Greenland': {
      info: 'An autonomous territory of Denmark. Geographically it is part of North America.',
      flag: 'maps/world/flags/gl.svg'
    },
    'Grenada': {
      capital: { name: 'Saint George\'s', lat: 12.0526, lon: -61.7416, info: '' },
      info: '',
      flag: 'maps/world/flags/gd.svg'
    },
    'Guadeloupe': {
      info: 'An overseas department and region of France.',
      flag: 'maps/world/flags/gp.svg'
    },
    'Guatemala': {
      capital: { name: 'Guatemala City', lat: 14.6231, lon: -90.5289, info: '' },
      info: '',
      flag: 'maps/world/flags/gt.svg'
    },
    'Haiti': {
      capital: { name: 'Port-au-Prince', lat: 18.543, lon: -72.338, info: '' },
      info: '',
      flag: 'maps/world/flags/ht.svg'
    },
    'Honduras': {
      capital: { name: 'Tegucigalpa', lat: 14.104, lon: -87.2195, info: '' },
      info: '',
      flag: 'maps/world/flags/hn.svg'
    },
    'Jamaica': {
      capital: { name: 'Kingston', lat: 17.9771, lon: -76.7674, info: '' },
      info: '',
      flag: 'maps/world/flags/jm.svg'
    },
    'Martinique': {
      info: 'An overseas department and region of France.',
      flag: 'maps/world/flags/mq.svg'
    },
    'Mexico': {
      capital: { name: 'Mexico City', lat: 19.4444, lon: -99.1329, info: '' },
      info: '',
      flag: 'maps/world/flags/mx.svg'
    },
    'Montserrat': {
      info: '',
      flag: 'maps/world/flags/ms.svg'
    },
    'Newfoundland': {
      info: 'The flag is the flag of the province of Newfoundland and Labrador, which also includes Labrador on the mainland. Newfoundland was a dominion of its own, like Canada, until it joined Canada in 1949.',
      flag: 'maps/world/flags/ca-nl.svg'
    },
    'Nicaragua': {
      capital: { name: 'Managua', lat: 12.155, lon: -86.2704, info: '' },
      info: '',
      flag: 'maps/world/flags/ni.svg'
    },
    'Panama': {
      capital: { name: 'Panama City', lat: 8.97, lon: -79.535, info: '' },
      info: '',
      flag: 'maps/world/flags/pa.svg'
    },
    'Puerto Rico': {
      info: '',
      flag: 'maps/world/flags/pr.svg'
    },
    'Saba': {
      info: 'A Dutch special municipality in the Caribbean, north-west of Sint Eustatius.',
      flag: 'maps/world/flags/bq-sa.svg'
    },
    'Saint Barthélemy': {
      info: '',
      flag: 'maps/world/flags/bl.svg'
    },
    'Saint Kitts and Nevis': {
      capital: { name: 'Basseterre', lat: 17.302, lon: -62.717, info: '' },
      info: '',
      flag: 'maps/world/flags/kn.svg'
    },
    'Saint Lucia': {
      capital: { name: 'Castries', lat: 14.0079, lon: -60.9929, info: '' },
      info: '',
      flag: 'maps/world/flags/lc.svg'
    },
    'Saint Martin': {
      info: 'The northern part of the island of Saint Martin, a French overseas collectivity. The island is shared with Sint Maarten, in the south, which is part of the Kingdom of the Netherlands.',
      flag: ''
    },
    'Saint Pierre and Miquelon': {
      info: '',
      flag: 'maps/world/flags/pm.svg'
    },
    'Saint Vincent and the Grenadines': {
      capital: { name: 'Kingstown', lat: 13.1558, lon: -61.2202, info: '' },
      info: '',
      flag: 'maps/world/flags/vc.svg'
    },
    'San Andrés and Providencia': {
      info: 'Islands in the Caribbean Sea, off the coast of Nicaragua: a department of Colombia. It is on the South America map of all countries and territories too.',
      flag: 'maps/world/flags/co-sap.svg'
    },
    'Sint Eustatius': {
      info: 'A Dutch special municipality in the Caribbean, south-east of Saba and next to Saint Kitts.',
      flag: 'maps/world/flags/bq-se.svg'
    },
    'Sint Maarten': {
      info: 'The southern part of the island of Saint Martin, a country within the Kingdom of the Netherlands. The island is shared with Saint Martin, in the north, which is French.',
      flag: 'maps/world/flags/sx.svg'
    },
    'The Bahamas': {
      capital: { name: 'Nassau', lat: 25.0834, lon: -77.35, info: '' },
      info: '',
      flag: 'maps/world/flags/bs.svg'
    },
    'Trinidad and Tobago': {
      capital: { name: 'Port-of-Spain', lat: 10.652, lon: -61.517, info: '' },
      info: 'Its islands lie just off South America, so it is on the South America maps too.',
      flag: 'maps/world/flags/tt.svg'
    },
    'Turks and Caicos Islands': {
      info: '',
      flag: 'maps/world/flags/tc.svg'
    },
    'U.S. Virgin Islands': {
      info: '',
      flag: 'maps/world/flags/vi.svg'
    },
    'United States': {
      capital: { name: 'Washington, D.C.', lat: 38.9015, lon: -77.0114, info: '' },
      info: 'Alaska, American Samoa, Guam, Hawaii, the Northern Mariana Islands, Puerto Rico, and the U.S. Virgin Islands are separate places on the maps of all countries and territories.',
      flag: 'maps/world/flags/us.svg'
    }
  }
});
