/* ==========================================================================
   MAP SETTINGS: Rivers and lakes   (hand-edited; the shapes are made by tools/physical.py: maps/rivers/shapes.js)
   --------------------------------------------------------------------------
   A GLOBE MAP shown on the menu as BOXES (menu_style: 'boxes', like the Seas and coasts map): one box per model, each
   with its own board and goal, and a Learn button. maps/continents/settings.js explains the settings. In a model's
   "m", each piece of the shapes file is the place it belongs to, '' (drawn, but not asked about: the lakes and
   rivers around the deltas) or false (not drawn: a layer of another box). A place that is a line (a river) or a
   point (a peak) is drawn and clicked like an area (js/globe.js, tools/physical.py). docs/PHYSICAL_WORLD.md says
   which places are on the map, and why.
   Boxes (2026-12-04):
     Rivers                   27: the river systems ranked by length and water together, cut at a break, with the
                              crowded northern ones dropped and a few added for history and so every continent has one
     Lakes and reservoirs     15 lakes (by area and water together, with famous ones added) and 4 reservoirs
     Waterfalls, deltas, and wetlands   4, 7, and 5
     All                      everything
   Small lakes and the reservoirs also have a ring ("_C") that is part of the same place.
   Translations: maps/rivers/lang/<code>.json.
   ========================================================================== */
(function () {
  var RIVER = { RV_AMA: "Amazon", RV_YAN: "Yangtze", RV_CON: "Congo", RV_GAN: "Ganges–Brahmaputra", RV_MIS: "Mississippi–Missouri", RV_PAR: "Paraná", RV_YEN: "Yenisei", RV_ORI: "Orinoco", RV_OBI: "Ob–Irtysh", RV_MEK: "Mekong", RV_MAC: "Mackenzie", RV_STL: "St. Lawrence", RV_NIG: "Niger", RV_VOL: "Volga", RV_PEA: "Pearl", RV_DAN: "Danube", RV_IND: "Indus", RV_NIL: "Nile", RV_YEL: "Yellow River", RV_ZAM: "Zambezi", RV_TIG: "Tigris–Euphrates", RV_RHI: "Rhine", RV_COL: "Colorado", RV_MUR: "Murray–Darling", RV_OKA: "Okavango", RV_PGY: "Paraguay", RV_VLT: "Volta" };
  var LAKE = { LK_CAS: "Caspian Sea", LK_GRL: "Great Lakes", LK_BAI: "Baikal", LK_TAN: "Tanganyika", LK_MAL: "Malawi", LK_VIC: "Victoria", LK_GBE: "Great Bear", LK_LAD: "Ladoga", LK_ISS: "Issyk-Kul", LK_TIT: "Titicaca", LK_CHA: "Chad", LK_ARA: "Aral Sea", LK_DEA: "Dead Sea", LK_EYR: "Kati Thanda–Lake Eyre", LK_VOS: "Vostok" };
  var RESERVOIR = { RS_VOL: "Lake Volta", RS_KAR: "Lake Kariba", RS_NAS: "Lake Nasser", RS_KUY: "Kuybyshev Reservoir" };
  var RINGS = ['LK_CHA', 'LK_ARA', 'LK_DEA', 'LK_EYR', 'LK_ISS', 'LK_TIT', 'LK_VOS', 'RS_VOL', 'RS_KAR', 'RS_NAS', 'RS_KUY'];
  var FALL = { WF_IGU: "Iguazú Falls", WF_NIA: "Niagara Falls", WF_ANG: "Angel Falls", WF_VIC: "Victoria Falls" };
  var DELTA = { DW_GAN: "Ganges–Brahmaputra Delta", DW_NIL: "Nile Delta", DW_MEK: "Mekong Delta", DW_MIS: "Mississippi Delta", DW_NIG: "Niger Delta", DW_AMA: "Amazon Delta", DW_OKA: "Okavango Delta" };
  var WETLAND = { WL_PAN: "Pantanal", WL_SUN: "Sundarbans", WL_SUD: "Sudd", WL_EVE: "Everglades", WL_MES: "Mesopotamian Marshes" };
  // on: the lists asked about; context: lists drawn but not asked about (the rivers around the lakes)
  function model(on, context) {
    var m = {}, k;
    [RIVER, LAKE, RESERVOIR, FALL, DELTA, WETLAND].forEach(function (list) {
      var ask = on.indexOf(list) >= 0, show = (context || []).indexOf(list) >= 0;
      for (k in list) m[k] = ask ? list[k] : show ? '' : false;
    });
    RINGS.forEach(function (r) { m[r + '_C'] = m[r] ? m[r] : false; });     // (a small lake's ring: only when it's asked about)
    return m;
  }

  (window.GeoMapSettings = window.GeoMapSettings || []).push({
    id: 'rivers',
    name: 'Rivers and lakes',
    blurb: 'The world\'s great rivers, lakes, and reservoirs, and its famous waterfalls, deltas, and wetlands.',
    credit: 'Rivers, lakes, reservoirs, deltas, waterfalls, and land: Natural Earth (public domain). The Okavango Delta, the Everglades, and the Mesopotamian Marshes: RESOLVE Ecoregions 2017 (CC BY 4.0). Drawn on a globe with d3-geo.',
    menu_style: 'boxes',
    learn_first: true,
    default_model: 'rivers',
    rotate: [-20, -15],
    skip: true,
    learn: {
      heading: 'Choose the rivers and lakes',
      intro: 'The great rivers are drawn as whole systems: the Mississippi with the Missouri, the Ob with the Irtysh. They were chosen by their length and their water together, then a few for their history; the lakes by their size and their water. Small lakes have a ring around them, so they are easy to find.',
      headings: { a: 'Where it is', b: 'About it' }
    },
    groups: {
      "Amazon": {"colour": "#e07a5f", "centre": [-62, -3.5], "a": "Across northern South America, from the Andes of Peru to the Atlantic in Brazil.", "b": "It carries more water than any other river: about a fifth of all the river water that reaches the sea. Its basin is the largest rainforest in the world."},
      "Yangtze": {"colour": "#3f7fd0", "centre": [110, 30.5], "a": "Across China, from the Tibetan Plateau to the East China Sea at Shanghai.", "b": "The longest river in Asia. The Three Gorges Dam on it is the largest power station in the world. Its valley was one of the first places rice was farmed."},
      "Congo": {"colour": "#d9a23c", "centre": [21, -1], "a": "Through Central Africa, crossing the Equator twice, to the Atlantic.", "b": "The deepest river in the world, and second only to the Amazon for water. Its basin holds the second largest rainforest."},
      "Ganges–Brahmaputra": {"colour": "#8c6bb1", "centre": [86, 25.5], "a": "Across northern India and Bangladesh, from the Himalayas to the Bay of Bengal.", "b": "Two great rivers that meet to form the largest delta in the world. The Ganges is sacred in Hinduism, and hundreds of millions of people live along it. The upper Brahmaputra, in Tibet, is called the Yarlung Tsangpo."},
      "Mississippi–Missouri": {"colour": "#2a9d8f", "centre": [-94, 39], "a": "Through the middle of the United States, from the Rocky Mountains to the Gulf of Mexico.", "b": "The longest river system in North America. Its basin covers parts of 31 states and two Canadian provinces, and barges carry grain down it to the sea."},
      "Paraná": {"colour": "#c0477a", "centre": [-55, -26], "a": "Through Brazil, Paraguay, and Argentina, to the Río de la Plata near Buenos Aires.", "b": "The second longest river in South America. The Itaipu Dam on it is one of the largest power stations in the world."},
      "Yenisei": {"colour": "#7fb069", "centre": [93, 62], "a": "Through Siberia in Russia, from Mongolia (as the Selenga, through Lake Baikal) north to the Arctic Ocean.", "b": "It carries more water to the Arctic Ocean than any other river. It roughly marks the line between the West Siberian Plain and the plateaus to the east."},
      "Orinoco": {"colour": "#e9c46a", "centre": [-66, 7.5], "a": "Through Venezuela and along its border with Colombia, to the Atlantic.", "b": "Short for so much water. It flows through the Llanos, wide grasslands that flood every rainy season."},
      "Ob–Irtysh": {"colour": "#5b5f73", "centre": [73, 58], "a": "From the Altai mountains through Kazakhstan and western Siberia to the Arctic Ocean.", "b": "One of the longest river systems in Asia. Its mouth, the Gulf of Ob, is a bay about 1,000 km long."},
      "Mekong": {"colour": "#4fb8d6", "centre": [104, 15], "a": "From the Tibetan Plateau through China, Myanmar, Laos, Thailand, Cambodia, and Vietnam to the South China Sea.", "b": "One of the richest rivers for fish in the world. In the rainy season it pushes so much water that the Tonlé Sap river in Cambodia flows backwards. In China it is the Lancang."},
      "Mackenzie": {"colour": "#d14f4f", "centre": [-124, 63], "a": "Through north-west Canada, from Great Slave Lake to the Arctic Ocean.", "b": "The longest river system in Canada. It is frozen for about half of the year."},
      "St. Lawrence": {"colour": "#9b7bd4", "centre": [-72, 46.5], "a": "From the Great Lakes through Canada (and along the US border) to the Atlantic.", "b": "With the Great Lakes it is a waterway for ships from the Atlantic into the middle of North America. Québec City and Montréal stand on it."},
      "Niger": {"colour": "#e07a5f", "centre": [0, 14.5], "a": "In West Africa, from Guinea through Mali, Niger, and Nigeria to the Gulf of Guinea.", "b": "It flows north-east into the Sahara, then bends round and flows south to the sea. Timbuktu grew up on its bend, and great empires such as Mali and Songhai along it."},
      "Volga": {"colour": "#3f7fd0", "centre": [47, 53], "a": "Through western Russia, from near Moscow to the Caspian Sea.", "b": "The longest river in Europe. Russians call it \"Mother Volga\", and many of their cities stand on it."},
      "Pearl": {"colour": "#d9a23c", "centre": [109, 23.5], "a": "Through southern China to the South China Sea between Guangzhou, Hong Kong, and Macau.", "b": "Its delta is one of the most crowded and industrial places on Earth. In China its main river is the Xi."},
      "Danube": {"colour": "#8c6bb1", "centre": [20, 45.5], "a": "From Germany through central Europe to the Black Sea.", "b": "It flows through or along ten countries, more than any other river, and four capitals: Vienna, Bratislava, Budapest, and Belgrade. For centuries it was a border of the Roman Empire."},
      "Indus": {"colour": "#2a9d8f", "centre": [71, 30], "a": "From Tibet through Kashmir and Pakistan to the Arabian Sea.", "b": "The Indus Valley civilization, with cities such as Harappa and Mohenjo-daro, grew up along it about 4,500 years ago. India is named after it."},
      "Nile": {"colour": "#c0477a", "centre": [31.5, 18], "a": "From the lakes of East Africa north through Sudan and Egypt to the Mediterranean.", "b": "The longest river in the world by most measures, though it carries little water. Without its yearly floods and their rich mud there would have been no ancient Egypt. Drawn here: its longest branch, the White Nile; the Blue Nile joins it at Khartoum."},
      "Yellow River": {"colour": "#7fb069", "centre": [110, 36.5], "a": "Across northern China, from the Tibetan Plateau to the Bohai Sea.", "b": "Called the cradle of Chinese civilization. The yellow silt it carries gives it its name; its floods have been so deadly that it was also called \"China's sorrow\". In Chinese it is the Huang He."},
      "Zambezi": {"colour": "#e9c46a", "centre": [30, -16], "a": "In southern Africa, from Zambia along the borders of Zimbabwe to the Indian Ocean in Mozambique.", "b": "Victoria Falls is on it, and two of the largest reservoirs in Africa, Kariba and Cahora Bassa."},
      "Tigris–Euphrates": {"colour": "#5b5f73", "centre": [43, 34], "a": "From the mountains of Türkiye through Syria and Iraq to the Persian Gulf.", "b": "Mesopotamia, \"the land between the rivers\", where some of the first cities, writing, and farming began. The two rivers meet as the Shatt al-Arab before the sea."},
      "Rhine": {"colour": "#4fb8d6", "centre": [7.5, 50], "a": "From the Alps of Switzerland through Germany and the Netherlands to the North Sea.", "b": "The busiest river for shipping in Europe. It was the frontier of the Roman Empire for centuries, and many castles line its banks."},
      "Colorado": {"colour": "#d14f4f", "centre": [-112, 36.5], "a": "Through the south-west United States into Mexico.", "b": "It carved the Grand Canyon. So much of its water is taken for cities and farms that it often no longer reaches the sea."},
      "Murray–Darling": {"colour": "#9b7bd4", "centre": [144, -32], "a": "Through south-east Australia to the Southern Ocean near Adelaide.", "b": "Australia's longest river system. Its basin grows a third of the country's food, but in droughts parts of it dry up."},
      "Okavango": {"colour": "#e07a5f", "centre": [20, -17.5], "a": "From Angola along the Namibian border into Botswana.", "b": "It never reaches the sea: it spreads out into the Okavango Delta in the Kalahari and disappears into the sand and air."},
      "Paraguay": {"colour": "#3f7fd0", "centre": [-58, -21], "a": "From Brazil through the Pantanal and Paraguay to the Paraná.", "b": "It flows through the Pantanal, the largest tropical wetland in the world, and past Asunción, Paraguay's capital."},
      "Volta": {"colour": "#d9a23c", "centre": [-1, 9], "a": "In West Africa, from Burkina Faso through Ghana to the Gulf of Guinea.", "b": "The Akosombo Dam on it made Lake Volta, the largest reservoir in the world by area."},
      "Caspian Sea": {"colour": "#8c6bb1", "centre": [50.5, 41.5], "a": "Between Europe and Asia: Russia, Azerbaijan, Iran, Turkmenistan, and Kazakhstan.", "b": "The largest lake in the world. It is called a sea because it is salty, and it is a lake because no water flows out of it. The Volga brings most of its water."},
      "Great Lakes": {"colour": "#2a9d8f", "centre": [-84, 45], "a": "Between Canada and the United States: Lakes Superior, Michigan, Huron, Erie, and Ontario.", "b": "Together the largest area of fresh water on Earth, about a fifth of the world's fresh lake water. On the North America map they will be five places."},
      "Baikal": {"colour": "#c0477a", "centre": [108, 53.5], "a": "In Siberia, Russia, north of Mongolia.", "b": "The deepest (1,642 m) and oldest lake in the world. It holds more fresh water than all the Great Lakes together. It lies in a rift where the land is slowly pulling apart."},
      "Tanganyika": {"colour": "#7fb069", "centre": [29.5, -6], "a": "In the Great Rift Valley, between Tanzania, the DR Congo, Burundi, and Zambia.", "b": "The longest freshwater lake in the world and the second deepest. Hundreds of kinds of fish live in it and nowhere else."},
      "Malawi": {"colour": "#e9c46a", "centre": [34.5, -12], "a": "In the Great Rift Valley, between Malawi, Mozambique, and Tanzania. Tanzania calls it Lake Nyasa.", "b": "It has more kinds of fish than any other lake, most of them colourful cichlids found nowhere else."},
      "Victoria": {"colour": "#5b5f73", "centre": [33, -1], "a": "In East Africa, between Uganda, Kenya, and Tanzania.", "b": "The largest lake in Africa and the largest tropical lake in the world. The White Nile flows out of it. It is not in the Rift Valley but between its two arms."},
      "Great Bear": {"colour": "#4fb8d6", "centre": [-121, 66], "a": "In the far north of Canada, on the Arctic Circle.", "b": "The largest lake entirely in Canada. It is frozen for most of the year."},
      "Ladoga": {"colour": "#d14f4f", "centre": [31.5, 61], "a": "In north-west Russia, near Saint Petersburg.", "b": "The largest lake in Europe. In the Second World War a road over its ice was the only way into besieged Leningrad."},
      "Issyk-Kul": {"colour": "#9b7bd4", "centre": [77.3, 42.4], "a": "In the Tian Shan mountains of Kyrgyzstan.", "b": "One of the largest and deepest mountain lakes. Its name means \"warm lake\": it is slightly salty and never freezes."},
      "Titicaca": {"colour": "#e07a5f", "centre": [-69.4, -15.8], "a": "In the Andes, between Peru and Bolivia.", "b": "At about 3,810 m, the highest lake that large ships sail on. The Inca believed their first rulers rose from it."},
      "Chad": {"colour": "#3f7fd0", "centre": [14.3, 13.2], "a": "In the Sahel, between Chad, Cameroon, Niger, and Nigeria.", "b": "Drawn at about today's size. In the 1960s it covered about 25,000 km²; droughts and water taken for farming have since shrunk it by about nine tenths. Millions of people depend on it."},
      "Aral Sea": {"colour": "#d9a23c", "centre": [60, 45.5], "a": "Between Kazakhstan and Uzbekistan, in Central Asia.", "b": "Drawn at about today's size. Until the 1960s it was the fourth largest lake in the world (about 68,000 km²); then the rivers that fed it, the Amu Darya and the Syr Darya, were taken for cotton farms, and most of it dried up into a salty desert. A dam built in 2005 is slowly bringing the northern part back."},
      "Dead Sea": {"colour": "#8c6bb1", "centre": [35.5, 31.5], "a": "Between Israel, the West Bank, and Jordan, in the Jordan Rift Valley.", "b": "Its shore, about 430 m below sea level, is the lowest land on Earth. It is so salty that people float in it, and nothing but tiny microbes can live in it. It is shrinking too."},
      "Kati Thanda–Lake Eyre": {"colour": "#2a9d8f", "centre": [137.3, -28.6], "a": "In the deserts of central South Australia.", "b": "Australia's largest lake, and its lowest point, about 15 m below sea level. Drawn here is its salt pan: it is usually dry, and fills only after heavy rains, completely only a few times a century. Kati Thanda is its Arabana name."},
      "Vostok": {"colour": "#c0477a", "centre": [106, -77.3], "a": "In East Antarctica, under about 4 km of ice.", "b": "The largest of Antarctica's hundreds of lakes under the ice, cut off from the air for millions of years. Drawn here as its outline on the ice."},
      "Lake Volta": {"colour": "#7fb069", "centre": [-0.3, 7.6], "a": "In Ghana, on the Volta River.", "b": "The largest reservoir in the world by area, made by the Akosombo Dam in 1965."},
      "Lake Kariba": {"colour": "#e9c46a", "centre": [27.8, -17], "a": "On the Zambezi, between Zambia and Zimbabwe.", "b": "The largest reservoir in the world by volume, made by the Kariba Dam in 1959."},
      "Lake Nasser": {"colour": "#5b5f73", "centre": [32, 22.5], "a": "On the Nile, in southern Egypt and northern Sudan.", "b": "Made by the Aswan High Dam (1970), which ended the Nile's yearly floods. The temples of Abu Simbel were moved uphill to save them from its water."},
      "Kuybyshev Reservoir": {"colour": "#4fb8d6", "centre": [49, 54.5], "a": "On the Volga in Russia, near Samara.", "b": "The largest reservoir in Europe."},
      "Iguazú Falls": {"colour": "#d14f4f", "a": "On the Iguazú River, between Argentina and Brazil.", "b": "About 275 waterfalls together, nearly 3 km wide: the largest system of waterfalls in the world."},
      "Niagara Falls": {"colour": "#9b7bd4", "a": "On the Niagara River, between Lake Erie and Lake Ontario, on the border of Canada and the United States.", "b": "More water falls over it than over any other waterfall in North America."},
      "Angel Falls": {"colour": "#e07a5f", "a": "In the rainforest of south-east Venezuela.", "b": "The highest waterfall in the world: the water drops 979 m from the top of a flat mountain. In Venezuela it is Kerepakupai Merú."},
      "Victoria Falls": {"colour": "#3f7fd0", "a": "On the Zambezi, between Zambia and Zimbabwe.", "b": "The largest single curtain of falling water in the world. Locally it is Mosi-oa-Tunya, \"the smoke that thunders\", for its spray."},
      "Ganges–Brahmaputra Delta": {"colour": "#d9a23c", "centre": [89.5, 22.5], "a": "In Bangladesh and India, where the Ganges and the Brahmaputra reach the Bay of Bengal.", "b": "The largest delta in the world, and one of the most crowded places on Earth. Its seaward edge is the Sundarbans."},
      "Nile Delta": {"colour": "#8c6bb1", "centre": [31, 30.8], "a": "In northern Egypt, from Cairo to the Mediterranean.", "b": "A green fan in the desert, where most Egyptians live and farm."},
      "Mekong Delta": {"colour": "#2a9d8f", "centre": [105.8, 9.8], "a": "In southern Vietnam.", "b": "\"The rice bowl of Vietnam\", crossed by thousands of canals and floating markets."},
      "Mississippi Delta": {"colour": "#c0477a", "centre": [-89.8, 29.5], "a": "In Louisiana, in the south of the United States, where the Mississippi meets the Gulf of Mexico.", "b": "Shaped like a bird's foot. It is sinking and washing away, losing land every year."},
      "Niger Delta": {"colour": "#7fb069", "centre": [6, 5], "a": "In southern Nigeria.", "b": "A maze of creeks and mangroves, and the center of Nigeria's oil industry."},
      "Amazon Delta": {"colour": "#e9c46a", "centre": [-50, -0.5], "a": "In northern Brazil, where the Amazon reaches the Atlantic.", "b": "Its mouth is so wide that an island the size of Switzerland, Marajó, sits in it."},
      "Okavango Delta": {"colour": "#5b5f73", "centre": [22.9, -19.3], "a": "In northern Botswana, in the Kalahari.", "b": "A delta that never reaches the sea: each year the Okavango's flood spreads over the desert and draws huge herds of animals."},
      "Pantanal": {"colour": "#4fb8d6", "centre": [-57, -18], "a": "Mostly in western Brazil, and in Bolivia and Paraguay, along the Paraguay River.", "b": "The largest tropical wetland in the world. In the rainy season most of it floods. It is one of the best places on Earth to see jaguars."},
      "Sundarbans": {"colour": "#d14f4f", "centre": [89.3, 21.9], "a": "On the coast of Bangladesh and India, in the Ganges–Brahmaputra Delta.", "b": "The largest mangrove forest in the world, and home to the Bengal tiger."},
      "Sudd": {"colour": "#9b7bd4", "centre": [30.5, 7.5], "a": "In South Sudan, on the White Nile.", "b": "One of the largest wetlands in the world: a swamp so thick with plants that for centuries it stopped explorers going up the Nile."},
      "Everglades": {"colour": "#e07a5f", "centre": [-80.8, 25.8], "a": "In southern Florida, in the United States.", "b": "A slow \"river of grass\" flowing south to the sea, home to alligators and crocodiles together."},
      "Mesopotamian Marshes": {"colour": "#3f7fd0", "centre": [47, 31], "a": "In southern Iraq, where the Tigris and Euphrates meet.", "b": "Home of the Marsh Arabs for thousands of years. Drained in the 1990s, they have partly been flooded again since 2003."}
    },
    models: [
      { id: 'rivers', board: 'rivers_rivers', goal: 80, centre: [20, 20], title: 'Rivers', short: 'rivers',
        add: 'The great rivers', m: model([RIVER], [LAKE, RESERVOIR]),
        a: 'Twenty-seven great rivers, at least one in every continent but Antarctica.',
        b: 'The lakes are drawn too, to help find the rivers that flow through them.' },
      { id: 'lakes', board: 'rivers_lakes', goal: 80, centre: [40, 30], title: 'Lakes and reservoirs', short: 'lakes and reservoirs',
        add: 'The great lakes and reservoirs', m: model([LAKE, RESERVOIR], [RIVER]),
        a: 'Fifteen great or famous lakes, one in every continent, and four great reservoirs: lakes made by dams.',
        b: 'Some, like the Aral Sea and Lake Chad, are drawn at their size today, much smaller than they once were.' },
      { id: 'wet', board: 'rivers_wet', goal: 80, centre: [10, 10], title: 'Waterfalls, deltas, and wetlands', short: 'waterfalls, deltas, and wetlands',
        add: 'Waterfalls, deltas, and wetlands', m: model([FALL, DELTA, WETLAND], [RIVER, LAKE, RESERVOIR]),
        a: 'Four famous waterfalls, seven great deltas, and five great wetlands.',
        b: 'A delta is the land a river builds where it slows down and drops its mud, usually at the sea; a wetland is land covered by shallow water for much of the year.' },
      { id: 'all', board: 'rivers_all', goal: 80, centre: [20, 20], title: 'All rivers and lakes', short: 'all rivers and lakes',
        add: 'Everything', m: model([RIVER, LAKE, RESERVOIR, FALL, DELTA, WETLAND]),
        a: 'The rivers, lakes, reservoirs, waterfalls, deltas, and wetlands together.',
        b: 'Find the rivers first: most of the other places are on one.' }
    ]
  });
})();
