/* ==========================================================================
   MAP SETTINGS: Oceania   (hand-edited - the map SHAPES are the World map's: maps/world/shapes.js)
   --------------------------------------------------------------------------
   See maps/sierra_leone/settings.js for the settings every map has, maps/world/settings.js for those of world-type
   maps (scope, circles, nudges...), maps/africa/settings.js for windows ("in_game", "view_pad") and
   maps/north_america/settings.js for "view", "cutouts" and stand-ins.
   Settings that are specific to this map:
     view          the Oceania maps cross the 180th meridian: east of it is written as 180 + the degrees past it
                   (236 = 124 deg W). The game then draws the second copy of the world, as on the World map.
     chains        true: a dashed outline round each island group (worked out by tools/world.py, like the World
                   map's Pacific box); a click anywhere inside a place's outline counts as a click on that place.
     cutouts       Easter Island/Rapa Nui in a box at the east edge of Polynesia and the whole-Oceania maps, at
                   about its real latitude (at: [232.85, -26.75] is 127.15 deg W).
     variants      the five maps of the Oceania package (edugame.json lists each, with "scope": 'un' or 'all'). The
                   regions are SINGE's own (the owner's choice, 2026-11-29):
                     Australia and Melanesia: Australia, Papua New Guinea, the Solomon Islands, Vanuatu and Fiji,
                       with Indonesia and Timor-Leste (in both Asia and Oceania).
                     Micronesia: Palau, Micronesia, the Marshall Islands, Nauru and Kiribati, with the Ogasawara/Bonin
                       Islands (Japan).
                     Polynesia: New Zealand, Samoa, Tonga and Tuvalu, with Hawaii (United States) and Easter
                       Island/Rapa Nui (Chile): the Polynesian Triangle.
                   Hawaii, Easter Island/Rapa Nui and the Ogasawara/Bonin Islands are "stand-ins" on the maps of UN
                   countries: named with their country, with no capital or flag. The "all" map adds Tasmania, Norfolk
                   Island, New Caledonia, Guam, the Northern Mariana Islands, American Samoa, French Polynesia, Wallis
                   and Futuna, the Pitcairn Islands, the Cook Islands, Niue, Tokelau, and Bougainville (Papua New Guinea's
                   autonomous region). Christmas Island and the Cocos
                   (Keeling) Islands are on the Asia maps only.
                   (translations: maps/oceania/lang/<code>.json)
   Places in two continents (also on the Asia maps): Indonesia, Timor-Leste and the Ogasawara/Bonin Islands. Their notes
   say so; New Zealand's says why it is in Polynesia.
   Region settings: every place of any of the five maps, with its capital, info and flag: the World map's
   (maps/world/settings.js), with the notes about continents added.
   ========================================================================== */

(window.GeoMapSettings = window.GeoMapSettings || []).push({
  id: 'oceania',
  name: 'Oceania',
  blurb: 'Find the countries of Oceania',
  credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles, and a dashed outline goes round each group of islands: a click anywhere inside it counts.',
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
  chains: true,

  variants: {
    oceania_melanesia: {
      name: 'Australia and Melanesia',
      blurb: 'Find the 7 countries of Australia and Melanesia, with Indonesia and Timor-Leste',
      orientation: 'horizontal',
      view: [112, -44.5, 182.5, 3.5],
      in_game: [
        'Australia', 'Fiji', 'Indonesia', 'Papua New Guinea', 'Solomon Islands', 'Timor-Leste', 'Vanuatu'
      ]
    },
    oceania_micronesia: {
      name: 'Micronesia',
      blurb: 'Find the 5 countries of Micronesia, and 1 place that belongs to Japan',
      orientation: 'horizontal',
      view: [128, -12.5, 211, 29],
      in_game: [
        'Kiribati', 'Marshall Islands', 'Micronesia', 'Nauru', 'Ogasawara/Bonin Islands', 'Palau'
      ]
    },
    oceania_polynesia: {
      name: 'Polynesia',
      blurb: 'Find the 4 countries of Polynesia, and 2 places that belong to the United States and Chile',
      orientation: 'vertical',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles, and a dashed outline goes round each group of islands: a click anywhere inside it counts. The map crosses the 180th meridian; Easter Island/Rapa Nui is shown in a box at its east edge.',
      view: [165, -48.5, 236, 29],
      cutouts: [
        { id: 'easter_island', regions: ['Easter Island/Rapa Nui', 'Chile'], area: [-109.5, -27.25, -109.15, -27.0], at: [232.85, -26.75], scale: 9 }
      ],
      in_game: [
        'Easter Island/Rapa Nui', 'Hawaii', 'New Zealand', 'Samoa', 'Tonga', 'Tuvalu'
      ]
    },
    oceania: {
      name: 'Oceania: UN countries',
      blurb: 'Find the 16 countries of Oceania (with Indonesia and Timor-Leste), and 3 places that belong to the United States, Chile, and Japan',
      orientation: 'horizontal',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles, and a dashed outline goes round each group of islands: a click anywhere inside it counts. The map crosses the 180th meridian; Easter Island/Rapa Nui is shown in a box at its east edge.',
      view: [112, -48.5, 236, 30],
      cutouts: [
        { id: 'easter_island', regions: ['Easter Island/Rapa Nui', 'Chile'], area: [-109.5, -27.25, -109.15, -27.0], at: [232.85, -26.75], scale: 9 }
      ],
      in_game: [
        'Australia', 'Easter Island/Rapa Nui', 'Fiji', 'Hawaii', 'Indonesia', 'Kiribati', 'Marshall Islands',
        'Micronesia', 'Nauru', 'New Zealand', 'Ogasawara/Bonin Islands', 'Palau', 'Papua New Guinea', 'Samoa',
        'Solomon Islands', 'Timor-Leste', 'Tonga', 'Tuvalu', 'Vanuatu'
      ]
    },
    oceania_all: {
      name: 'Oceania: all countries and territories',
      blurb: 'Find every country and territory of Oceania',
      orientation: 'horizontal',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Small countries and islands are marked with circles, and a dashed outline goes round each group of islands: a click anywhere inside it counts. The map crosses the 180th meridian; Easter Island/Rapa Nui is shown in a box at its east edge.',
      view: [112, -48.5, 236, 30],
      cutouts: [
        { id: 'easter_island', regions: ['Easter Island/Rapa Nui', 'Chile'], area: [-109.5, -27.25, -109.15, -27.0], at: [232.85, -26.75], scale: 9 }
      ],
      in_game: [
        'American Samoa', 'Australia', 'Bougainville', 'Cook Islands', 'Easter Island/Rapa Nui', 'Fiji',
        'French Polynesia', 'Guam', 'Hawaii', 'Indonesia', 'Kiribati', 'Marshall Islands', 'Micronesia', 'Nauru',
        'New Caledonia', 'New Zealand', 'Niue', 'Norfolk Island', 'Northern Mariana Islands',
        'Ogasawara/Bonin Islands', 'Palau', 'Papua New Guinea', 'Pitcairn Islands', 'Samoa', 'Solomon Islands',
        'Tasmania', 'Timor-Leste', 'Tokelau', 'Tonga', 'Tuvalu', 'Vanuatu', 'Wallis and Futuna'
      ]
    }
  },

  regions: {
    'Bougainville': {
      info: 'Bougainville and Buka islands, an autonomous region of Papua New Guinea since a peace agreement in 2001 ended a war there. In a referendum in 2019, almost 98% voted for independence; talks with Papua New Guinea\'s government continue.',
      flag: 'maps/world/flags/pg-nsb.svg'
    },
    'American Samoa': {
      info: 'A territory of the United States.',
      flag: 'maps/world/flags/as.svg'
    },
    'Australia': {
      capital: { name: 'Canberra', lat: -35.283, lon: 149.129, info: '' },
      info: 'Christmas Island, Cocos (Keeling) Islands, Norfolk Island, and Tasmania are separate places on the maps of all countries and territories.',
      flag: 'maps/world/flags/au.svg'
    },
    'Cook Islands': {
      info: 'Self-governing in free association with New Zealand.',
      flag: 'maps/world/flags/ck.svg'
    },
    'Easter Island/Rapa Nui': {
      info: 'An island of Chile in the Pacific, 3,500 km off its coast, famous for its stone statues (moai). On the Oceania maps it is shown in a box at the east edge, at about its real latitude.',
      flag: 'maps/world/flags/cl-rapa-nui.svg'
    },
    'Fiji': {
      capital: { name: 'Suva', lat: -18.133, lon: 178.4417, info: '' },
      info: '',
      flag: 'maps/world/flags/fj.svg'
    },
    'French Polynesia': {
      info: 'A French overseas collectivity.',
      flag: 'maps/world/flags/pf.svg'
    },
    'Guam': {
      info: 'A territory of the United States.',
      flag: 'maps/world/flags/gu.svg'
    },
    'Hawaii': {
      info: 'A state of the United States. Geographically in Polynesia, at the northern corner of the Polynesian Triangle.',
      flag: 'maps/us/flags/hawaii.svg'
    },
    'Indonesia': {
      capital: { name: 'Jakarta', lat: -6.1725, lon: 106.8275, info: '' },
      info: 'Jakarta is the capital. A new capital, Nusantara, is being built on Borneo; the move is planned but hasn\'t happened yet. Indonesia is in both Asia and Oceania: most of it is in Asia, but Western New Guinea (its Papua provinces), on the island of New Guinea, is usually counted in Oceania. These maps are cut off west of Bali.',
      flag: 'maps/world/flags/id.svg'
    },
    'Kiribati': {
      capital: { name: 'Tarawa', lat: 1.3382, lon: 173.0176, info: '' },
      info: 'Formerly the Gilbert Islands (until 1979). Its islands are spread over about 4,000 km of ocean, on both sides of 180°: the Gilbert Islands (with Tarawa), the Phoenix Islands, and the Line Islands.',
      flag: 'maps/world/flags/ki.svg'
    },
    'Marshall Islands': {
      capital: { name: 'Majuro', lat: 7.103, lon: 171.38, info: '' },
      info: '',
      flag: 'maps/world/flags/mh.svg'
    },
    'Micronesia': {
      capital: { name: 'Palikir', lat: 6.9166, lon: 158.15, info: '' },
      info: '',
      flag: 'maps/world/flags/fm.svg'
    },
    'Nauru': {
      capital: { name: 'Yaren', lat: -0.5477, lon: 166.9209, info: '' },
      info: '',
      flag: 'maps/world/flags/nr.svg'
    },
    'New Caledonia': {
      info: 'A French overseas collectivity.',
      flag: 'maps/world/flags/nc.svg'
    },
    'New Zealand': {
      capital: { name: 'Wellington', lat: -41.2921, lon: 174.7772, info: '' },
      info: 'The Cook Islands, Niue, and Tokelau are separate places on the maps of all countries and territories. Usually counted with Australia, as Australasia; on these maps it is in Polynesia, at the south-west corner of the Polynesian Triangle (Hawaii, New Zealand, and Easter Island): the Māori are a Polynesian people.',
      flag: 'maps/world/flags/nz.svg'
    },
    'Niue': {
      info: 'Self-governing in free association with New Zealand.',
      flag: 'maps/world/flags/nu.svg'
    },
    'Norfolk Island': {
      info: 'An external territory of Australia.',
      flag: 'maps/world/flags/nf.svg'
    },
    'Northern Mariana Islands': {
      info: 'A territory of the United States.',
      flag: 'maps/world/flags/mp.svg'
    },
    'Ogasawara/Bonin Islands': {
      info: 'Islands of Japan in the Pacific, about 1,000 km south of Tokyo, of which they are a part: the Bonin Islands, the Volcano Islands (with Iwo Jima) and Minami-Torishima. They are on the Oceania maps too (in Micronesia); on the other Asia maps they are part of Japan.',
      flag: 'maps/world/flags/jp-13-ogasawara.svg'
    },
    'Palau': {
      capital: { name: 'Ngerulmud', lat: 7.5006, lon: 134.6242, info: '' },
      info: 'Ngerulmud, in Melekeok State, has been the capital since 2006; before that it was Koror.',
      flag: 'maps/world/flags/pw.svg'
    },
    'Papua New Guinea': {
      capital: { name: 'Port Moresby', lat: -9.4647, lon: 147.1925, info: '' },
      info: 'Bougainville is a separate place on the maps of all countries and territories.',
      flag: 'maps/world/flags/pg.svg'
    },
    'Pitcairn Islands': {
      info: 'A British overseas territory.',
      flag: 'maps/world/flags/pn.svg'
    },
    'Samoa': {
      capital: { name: 'Apia', lat: -13.8357, lon: -171.7686, info: '', nudge: [-13.336, -173.069] },
      info: 'Called Western Samoa until 1997.',
      flag: 'maps/world/flags/ws.svg'
    },
    'Solomon Islands': {
      capital: { name: 'Honiara', lat: -9.438, lon: 159.9498, info: '' },
      info: '',
      flag: 'maps/world/flags/sb.svg'
    },
    'Tasmania': {
      info: 'An island state of Australia.',
      flag: 'maps/world/flags/au-tas.svg'
    },
    'Timor-Leste': {
      capital: { name: 'Dili', lat: -8.5594, lon: 125.5795, info: '' },
      info: 'Also known as East Timor. Timor-Leste is usually counted in Asia (it is a member of ASEAN), but it lies close to Australia and is sometimes counted in Oceania.',
      flag: 'maps/world/flags/tl.svg'
    },
    'Tokelau': {
      info: 'A territory of New Zealand.',
      flag: 'maps/world/flags/tk.svg'
    },
    'Tonga': {
      capital: { name: 'Nuku\'alofa', lat: -21.1385, lon: -175.2206, info: '' },
      info: '',
      flag: 'maps/world/flags/to.svg'
    },
    'Tuvalu': {
      capital: { name: 'Funafuti', lat: -8.5167, lon: 179.2166, info: '' },
      info: 'Formerly the Ellice Islands (until 1978).',
      flag: 'maps/world/flags/tv.svg'
    },
    'Vanuatu': {
      capital: { name: 'Port Vila', lat: -17.7334, lon: 168.3166, info: '' },
      info: 'Formerly the New Hebrides (until 1980).',
      flag: 'maps/world/flags/vu.svg'
    },
    'Wallis and Futuna': {
      info: 'A French overseas collectivity.',
      flag: 'maps/world/flags/wf.svg'
    }
  }
});
