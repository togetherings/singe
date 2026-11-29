/* ==========================================================================
   MAP SETTINGS: South America   (hand-edited - the map SHAPES are the World map's: maps/world/shapes.js)
   --------------------------------------------------------------------------
   See maps/sierra_leone/settings.js for the settings every map has, maps/world/settings.js for those of world-type
   maps (scope, circles, nudges...), maps/africa/settings.js for windows ("in_game", "view_pad") and
   maps/north_america/settings.js for "view", "cutouts" and stand-ins.
   Settings that are specific to this map:
     cutouts       the Galápagos Islands in a box west of Ecuador, at about their real latitude (on Amazonia and the
                   two whole-continent maps). In UN scope the box shows Ecuador's islands, as Ecuador.
     variants      the five maps of the South America package (edugame.json lists each, with "scope": 'un' or
                   'all'). The regional maps have UN countries only. The regions are SINGE's own (the owner's
                   choice, 2026-11-29):
                     Coastal Caribbean: Colombia, Venezuela, Guyana, Suriname and Trinidad and Tobago, with French
                       Guiana (France) and Bonaire (Netherlands).
                     Amazonia: Peru, Ecuador, Brazil and Bolivia.
                     Southern Cone: Paraguay, Uruguay, Argentina and Chile.
                   French Guiana and Bonaire are "stand-ins" on the maps of UN countries (see the North America
                   settings): named with their country, with no capital or flag.
                   The "all" map adds Aruba, Curaçao, the Falkland Islands, the Galápagos Islands, Tierra del Fuego
                   (one place: Argentina's and Chile's parts together) and San Andrés and Providencia. Easter Island
                   is left out (it is in Oceania).
                   (translations: maps/south_america/lang/<code>.json)
   Places in two continents (also on the North America maps): Trinidad and Tobago, Bonaire, Aruba and Curaçao, and San
   Andrés and Providencia. Their notes say so.
   claimed_by: the Falkland Islands are claimed by the United Kingdom and Argentina (see maps/world/settings.js).
   Region settings: every place of any of the five maps, with its capital, info and flag: the World map's
   (maps/world/settings.js), with the notes about continents added.
   ========================================================================== */

(window.GeoMapSettings = window.GeoMapSettings || []).push({
  id: 'south_america',
  name: 'South America',
  blurb: 'Find the countries of South America',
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
    south_america_coastal: {
      name: 'Coastal Caribbean',
      blurb: 'Find the 5 countries of the Caribbean coast of South America, and 2 places that belong to France and the Netherlands',
      orientation: 'horizontal',
      view: [-80, -4.5, -51, 13.5],
      in_game: [
        'Bonaire', 'Colombia', 'French Guiana', 'Guyana', 'Suriname', 'Trinidad and Tobago', 'Venezuela'
      ]
    },
    south_america_amazonia: {
      name: 'Amazonia',
      blurb: 'Find the 4 countries of Amazonia',
      orientation: 'horizontal',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles. The Galápagos Islands are shown in a box.',
      view: [-86, -34.5, -34, 5.8],
      cutouts: [
        { id: 'galapagos', regions: ['Galápagos Islands', 'Ecuador'], area: [-92.2, -1.6, -89, 1.8], at: [-85.8, 1.8], scale: 1 }
      ],
      in_game: [
        'Bolivia', 'Brazil', 'Ecuador', 'Peru'
      ]
    },
    south_america_southern_cone: {
      name: 'Southern Cone',
      blurb: 'Find the 4 countries of the Southern Cone',
      orientation: 'vertical',
      view: [-81.5, -56.5, -52.5, -17],
      in_game: [
        'Argentina', 'Chile', 'Paraguay', 'Uruguay'
      ]
    },
    south_america: {
      name: 'South America: UN countries',
      blurb: 'Find the 13 countries of South America, and 2 places that belong to France and the Netherlands',
      orientation: 'vertical',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles. The Galápagos Islands are shown in a box.',
      view: [-86, -56.5, -34, 13.5],
      cutouts: [
        { id: 'galapagos', regions: ['Galápagos Islands', 'Ecuador'], area: [-92.2, -1.6, -89, 1.8], at: [-85.8, 1.8], scale: 1 }
      ],
      in_game: [
        'Argentina', 'Bolivia', 'Bonaire', 'Brazil', 'Chile', 'Colombia', 'Ecuador', 'French Guiana', 'Guyana',
        'Paraguay', 'Peru', 'Suriname', 'Trinidad and Tobago', 'Uruguay', 'Venezuela'
      ]
    },
    south_america_all: {
      name: 'South America: all countries and territories',
      blurb: 'Find every country and territory of South America',
      orientation: 'vertical',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles. The Galápagos Islands are shown in a box.',
      view: [-86, -56.5, -34, 13.5],
      cutouts: [
        { id: 'galapagos', regions: ['Galápagos Islands', 'Ecuador'], area: [-92.2, -1.6, -89, 1.8], at: [-85.8, 1.8], scale: 1 }
      ],
      in_game: [
        'Argentina', 'Aruba', 'Bolivia', 'Bonaire', 'Brazil', 'Chile', 'Colombia', 'Curaçao', 'Ecuador',
        'Falkland Islands', 'French Guiana', 'Galápagos Islands', 'Guyana', 'Paraguay', 'Peru',
        'San Andrés and Providencia', 'Suriname', 'Tierra del Fuego', 'Trinidad and Tobago', 'Uruguay', 'Venezuela'
      ]
    }
  },

  regions: {
    'Argentina': {
      capital: { name: 'Buenos Aires', lat: -34.6107, lon: -58.4325, info: '' },
      info: 'Its part of Tierra del Fuego is, together with Chile\'s, a separate place on the maps of all countries and territories. Argentina claims the Falkland Islands, which it calls the Islas Malvinas.',
      flag: 'maps/world/flags/ar.svg'
    },
    'Aruba': {
      info: 'A country within the Kingdom of the Netherlands, off the coast of Venezuela, one of the Lesser Antilles; it is on the North America maps too.',
      flag: 'maps/world/flags/aw.svg'
    },
    'Bolivia': {
      capital: { name: 'La Paz', lat: -16.496, lon: -68.1519, info: '' },
      info: 'La Paz is the seat of government; Sucre is the constitutional capital.',
      flag: 'maps/world/flags/bo.svg'
    },
    'Bonaire': {
      info: 'A Dutch special municipality off the coast of Venezuela, one of the Lesser Antilles; it is on the North America maps too.',
      flag: 'maps/world/flags/bq.svg'
    },
    'Brazil': {
      capital: { name: 'Brasília', lat: -15.7814, lon: -47.918, info: '' },
      info: '',
      flag: 'maps/world/flags/br.svg'
    },
    'Chile': {
      capital: { name: 'Santiago', lat: -33.4402, lon: -70.6505, info: '' },
      info: 'Easter Island (Rapa Nui) and its part of Tierra del Fuego (together with Argentina\'s) are separate places on the maps of all countries and territories.',
      flag: 'maps/world/flags/cl.svg'
    },
    'Colombia': {
      capital: { name: 'Bogotá', lat: 4.5984, lon: -74.0853, info: '' },
      info: 'San Andrés and Providencia, islands off Nicaragua, are a separate place on the maps of all countries and territories, and on the North America maps.',
      flag: 'maps/world/flags/co.svg'
    },
    'Curaçao': {
      info: 'A country within the Kingdom of the Netherlands, off the coast of Venezuela, one of the Lesser Antilles; it is on the North America maps too.',
      flag: 'maps/world/flags/cw.svg'
    },
    'Ecuador': {
      capital: { name: 'Quito', lat: -0.213, lon: -78.502, info: '' },
      info: 'The Galápagos Islands are a separate place on the maps of all countries and territories. The Galápagos Islands, far out in the Pacific, are shown in a box on these maps.',
      flag: 'maps/world/flags/ec.svg'
    },
    'Falkland Islands': {
      info: 'A British overseas territory in the South Atlantic. Argentina claims the islands, which it calls the Islas Malvinas; the two countries fought a war over them in 1982.',
      claimed_by: ['United Kingdom', 'Argentina'],
      flag: 'maps/world/flags/fk.svg'
    },
    'French Guiana': {
      info: 'An overseas department and region of France, on the north coast of South America.',
      flag: 'maps/world/flags/gf.svg'
    },
    'Galápagos Islands': {
      info: 'Islands far out in the Pacific, a province of Ecuador. They are shown in a box, moved east from their real place.',
      flag: ''
    },
    'Guyana': {
      capital: { name: 'Georgetown', lat: 6.802, lon: -58.167, info: '' },
      info: 'Formerly called British Guiana (until 1966).',
      flag: 'maps/world/flags/gy.svg'
    },
    'Paraguay': {
      capital: { name: 'Asunción', lat: -25.2907, lon: -57.6258, info: '' },
      info: '',
      flag: 'maps/world/flags/py.svg'
    },
    'Peru': {
      capital: { name: 'Lima', lat: -12.0461, lon: -77.052, info: '' },
      info: '',
      flag: 'maps/world/flags/pe.svg'
    },
    'San Andrés and Providencia': {
      info: 'Islands in the Caribbean Sea, off the coast of Nicaragua: a department of Colombia. Geographically in Central America, off Nicaragua, they are on the North America maps too.',
      flag: 'maps/world/flags/co-sap.svg'
    },
    'Suriname': {
      capital: { name: 'Paramaribo', lat: 5.835, lon: -55.167, info: '' },
      info: 'Formerly called Dutch Guiana (until 1975).',
      flag: 'maps/world/flags/sr.svg'
    },
    'Tierra del Fuego': {
      info: 'An archipelago at the southern tip of South America, south of the Strait of Magellan, shared by Argentina and Chile. Argentina\'s part is its province of Tierra del Fuego (the flag is that province\'s); Chile\'s part is in its Magallanes region. It has no capital of its own: the biggest towns are Ushuaia in Argentina and Porvenir in Chile.',
      flag: 'maps/world/flags/ar-v.svg'
    },
    'Trinidad and Tobago': {
      capital: { name: 'Port-of-Spain', lat: 10.652, lon: -61.517, info: '' },
      info: 'It is one of the Lesser Antilles, so it is on the North America maps too.',
      flag: 'maps/world/flags/tt.svg'
    },
    'Uruguay': {
      capital: { name: 'Montevideo', lat: -34.9054, lon: -56.1868, info: '' },
      info: '',
      flag: 'maps/world/flags/uy.svg'
    },
    'Venezuela': {
      capital: { name: 'Caracas', lat: 10.5029, lon: -66.919, info: '' },
      info: '',
      flag: 'maps/world/flags/ve.svg'
    }
  }
});
