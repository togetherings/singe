/* ==========================================================================
   MAP SETTINGS: Deserts, forests, and biomes   (hand-edited; the shapes are made by tools/physical.py: maps/biomes/shapes.js)
   --------------------------------------------------------------------------
   A GLOBE MAP shown on the menu as BOXES (menu_style: 'boxes', like the Seas and coasts map): one box per model, each
   with its own board and goal, and a Learn button. maps/continents/settings.js explains the settings. In a model's
   "m", each piece of the shapes file is the place it belongs to, '' (drawn, but not asked about: the lakes and
   rivers around the deltas) or false (not drawn: a layer of another box). A place that is a line (a river) or a
   point (a peak) is drawn and clicked like an area (js/globe.js, tools/physical.py). docs/PHYSICAL_WORLD.md says
   which places are on the map, and why.
   Boxes (2026-12-04): Biomes (the 14 RESOLVE biomes; each striped in its colour until answered: index.html's
   patterns), Deserts (16 + the Arctic and Antarctic polar deserts), Forests and ice (10 forests, 4 ice sheets and
   fields, Arctic sea ice), All (the named places; Antarctica's ice sheet and polar desert as one place).
   Translations: maps/biomes/lang/<code>.json.
   ========================================================================== */
(function () {
  var BIOME = { BI_01: "Tropical rainforest", BI_02: "Tropical dry forest", BI_03: "Tropical conifer forest", BI_04: "Temperate broadleaf and mixed forest", BI_05: "Temperate conifer forest", BI_06: "Boreal forest (taiga)", BI_07: "Tropical grassland and savanna", BI_08: "Temperate grassland (steppe and prairie)", BI_09: "Flooded grassland", BI_10: "Mountain grassland", BI_11: "Tundra", BI_12: "Mediterranean woodland and scrub", BI_13: "Desert and dry shrubland", BI_14: "Mangroves" };
  var DESERT = { DE_SAH: "Sahara", DE_ARA: "Arabian Desert", DE_GOB: "Gobi", DE_KAL: "Kalahari", DE_NAM: "Namib", DE_ATA: "Atacama", DE_PAT: "Patagonian Desert", DE_GVI: "Great Victoria Desert", DE_GSA: "Great Sandy Desert", DE_THA: "Thar Desert", DE_TAK: "Taklamakan", DE_SYR: "Syrian Desert", DE_KAR: "Karakum", DE_MOJ: "Mojave Desert", DE_SON: "Sonoran Desert", DE_CHI: "Chihuahuan Desert", DE_ARC: "Arctic polar desert", DE_ANT: "Antarctic polar desert" };
  var FOREST = { FO_AMA: "Amazon rainforest", FO_CON: "Congo rainforest", FO_BOR: "Borneo rainforest", FO_NGU: "New Guinea rainforest", FO_ATL: "Atlantic Forest", FO_MAD: "Madagascar rainforest", FO_VAL: "Valdivian rainforest", FO_PAC: "Pacific temperate rainforest", FO_SIB: "Siberian taiga", FO_CAN: "Canadian boreal forest" };
  var ICE = { IC_ANT: "Antarctic Ice Sheet", IC_GRL: "Greenland Ice Sheet", IC_PAT: "Southern Patagonian Ice Field", IC_VAT: "Vatnajökull", IC_SEA: "Arctic sea ice" };
  // on: the lists asked about; the biomes and the named places are separate layers (false: not drawn)
  function model(on, all) {
    var m = {}, k;
    [BIOME, DESERT, FOREST, ICE].forEach(function (list) {
      var ask = on.indexOf(list) >= 0;
      for (k in list) m[k] = ask ? list[k] : false;
    });
    m.BI_ICE = on.indexOf(BIOME) >= 0 ? '' : false;                     // (rock and ice: not a biome)
    m.IC_PAT_C = m.IC_PAT; m.IC_VAT_C = m.IC_VAT;                       // (the small ice fields' rings)
    if (all) m.DE_ANT = m.IC_ANT = 'Antarctic Ice Sheet and polar desert';   // (one shape: one place on All)
    return m;
  }

  (window.GeoMapSettings = window.GeoMapSettings || []).push({
    id: 'biomes',
    name: 'Deserts, forests, and biomes',
    blurb: 'The 14 biomes of the land, the great deserts, rainforests, and northern forests, and the ice.',
    credit: 'Biomes, the Arabian, Patagonian, Mojave, and Arctic deserts, and the forests: RESOLVE Ecoregions 2017, Dinerstein et al. (CC BY 4.0). Other deserts, ice sheets and fields, and land: Natural Earth (public domain). Arctic sea ice: NSIDC Sea Ice Index, version 4 (Fetterer et al.), 1981–2010 median edges. Drawn on a globe with d3-geo.',
    menu_style: 'boxes',
    learn_first: true,
    default_model: 'biomes',
    rotate: [-20, -15],
    skip: true,
    learn: {
      heading: 'Choose the biomes, deserts, forests, and ice',
      intro: 'A biome is a kind of natural community, set by the climate and what grows there. Each biome is striped in its own colour until you find it; any piece of it is right. The deserts, forests, and ice are named places.',
      headings: { a: 'Where it is', b: 'About it' }
    },
    groups: {
      "Tropical rainforest": {"colour": "#4EB265", "centre": [-60, -5], "a": "Near the Equator: the Amazon, Central Africa, and Southeast Asia.", "b": "Hot and wet all year. More kinds of plants and animals live here than in any other biome."},
      "Tropical dry forest": {"colour": "#90C987", "centre": [-62, -18], "a": "In the tropics, where there is a long dry season: India, Southeast Asia, Mexico, Bolivia, and Madagascar.", "b": "Many of its trees drop their leaves in the dry season to save water."},
      "Tropical conifer forest": {"colour": "#CAE0AB", "centre": [-100, 18], "a": "In Mexico, Central America, and the Caribbean.", "b": "Pine and oak forests of the warm mountains and islands, where winters are dry."},
      "Temperate broadleaf and mixed forest": {"colour": "#5289C7", "centre": [10, 50], "a": "In Europe, eastern North America, and East Asia.", "b": "Forests of trees like oak, beech, and maple, which lose their leaves in autumn. Much of it has been cut for farms and cities."},
      "Temperate conifer forest": {"colour": "#1965B0", "centre": [-122, 45], "a": "In western North America, the mountains of Europe and Asia, and the south-east United States.", "b": "Evergreen forests of pine, fir, and spruce; the tallest trees on Earth, the coast redwoods, grow in one."},
      "Boreal forest (taiga)": {"colour": "#7BAFDE", "centre": [100, 60], "a": "Across the far north: Canada, Alaska, Scandinavia, and Russia.", "b": "The largest land biome: cold forest of conifers, with long, snowy winters."},
      "Tropical grassland and savanna": {"colour": "#F6C141", "centre": [25, 5], "a": "In Africa, northern Australia, India, and South America.", "b": "Grass with scattered trees, a long dry season, and herds of grazing animals like zebras and wildebeest."},
      "Temperate grassland (steppe and prairie)": {"colour": "#F7F056", "centre": [70, 48], "a": "In Central Asia, the middle of North America, and Argentina.", "b": "Grass and almost no trees, with hot summers and cold winters. Many have become farmland."},
      "Flooded grassland": {"colour": "#882E72", "centre": [-57, -18], "a": "In wetlands like the Pantanal, the Sudd, and the Everglades.", "b": "Grassland that floods for part of the year, home to huge numbers of birds."},
      "Mountain grassland": {"colour": "#AE76A3", "centre": [87, 33], "a": "High in the mountains: Tibet, the Andes, East Africa.", "b": "Grasses and shrubs above where trees grow, in thin, cold air."},
      "Tundra": {"colour": "#D1BBD7", "centre": [-100, 68], "a": "Across the Arctic, north of the forests.", "b": "Too cold for trees: mosses, lichens, and small plants over frozen ground (permafrost)."},
      "Mediterranean woodland and scrub": {"colour": "#E8601C", "centre": [15, 38], "a": "Around the Mediterranean, and in California, central Chile, South Africa's Cape, and south-west Australia.", "b": "Hot, dry summers and mild, wet winters. Its plants, like olives and lavender, are made to survive fire and drought."},
      "Desert and dry shrubland": {"colour": "#F1932D", "centre": [15, 23], "a": "In the Sahara, Arabia, central Asia, Australia, and elsewhere.", "b": "Less than about 250 mm of rain a year. Plants and animals there store water or hide from the heat."},
      "Mangroves": {"colour": "#DC050C", "centre": [100, 5], "a": "Along tropical coasts, between land and sea.", "b": "Trees that grow in salt water, on stilt-like roots. They protect coasts from storms and are nurseries for fish."},
      "Sahara": {"colour": "#d9a23c", "centre": [12, 23], "a": "Across North Africa, from the Atlantic to the Red Sea.", "b": "The largest hot desert in the world, about the size of the United States. Only a small part is sand dunes; most is rock and gravel."},
      "Arabian Desert": {"colour": "#8c6bb1", "centre": [47, 22], "a": "Over most of the Arabian Peninsula.", "b": "Its heart is the Rubʿ al Khali, \"the Empty Quarter\", the largest sea of sand dunes on Earth."},
      "Gobi": {"colour": "#2a9d8f", "centre": [105, 43], "a": "In Mongolia and northern China.", "b": "A cold desert: winters fall far below freezing. Many dinosaur fossils have been found in it."},
      "Kalahari": {"colour": "#c0477a", "centre": [22, -23], "a": "In southern Africa: Botswana, Namibia, and South Africa.", "b": "A sandy savanna more than a true desert, home of the San people."},
      "Namib": {"colour": "#7fb069", "centre": [15, -24], "a": "Along the Atlantic coast of Namibia.", "b": "Probably the oldest desert on Earth, with some of the highest dunes. Its plants and beetles drink from the sea fog."},
      "Atacama": {"colour": "#e9c46a", "centre": [-69.5, -24], "a": "In northern Chile, between the Andes and the Pacific.", "b": "The driest non-polar desert: some places have had no rain for years. Its clear skies make it home to great telescopes."},
      "Patagonian Desert": {"colour": "#5b5f73", "centre": [-69, -45], "a": "In southern Argentina, east of the Andes.", "b": "A cold, windy desert: the Andes block the rain from the Pacific. Drawn here as RESOLVE's Patagonian steppe."},
      "Great Victoria Desert": {"colour": "#4fb8d6", "centre": [127, -29], "a": "In southern Australia.", "b": "The largest desert in Australia, of red sand dunes and salt lakes."},
      "Great Sandy Desert": {"colour": "#d14f4f", "centre": [124, -21], "a": "In north-western Australia.", "b": "Red sand dunes in long parallel lines. Few people live there, mostly Aboriginal communities."},
      "Thar Desert": {"colour": "#9b7bd4", "centre": [71.5, 27], "a": "In north-west India and Pakistan.", "b": "One of the most crowded deserts in the world. Rajasthan's desert cities are on its edges."},
      "Taklamakan": {"colour": "#e07a5f", "centre": [83, 39], "a": "In the Tarim Basin, in western China.", "b": "A sea of shifting sand. Silk Road travellers went around it, from oasis to oasis."},
      "Syrian Desert": {"colour": "#3f7fd0", "centre": [39, 33], "a": "Between Syria, Jordan, Iraq, and Saudi Arabia.", "b": "Rock and gravel more than sand; caravans once crossed it between the Mediterranean and Mesopotamia."},
      "Karakum": {"colour": "#d9a23c", "centre": [59, 39.5], "a": "In Turkmenistan, in Central Asia.", "b": "Its name means \"black sand\". The Darvaza gas crater, \"the door to hell\", has been burning in it since 1971."},
      "Mojave Desert": {"colour": "#8c6bb1", "centre": [-116, 35], "a": "In the south-west United States, mostly in California and Nevada.", "b": "Death Valley, the hottest place on Earth on record, is in it. Joshua trees grow almost nowhere else."},
      "Sonoran Desert": {"colour": "#2a9d8f", "centre": [-112.5, 31], "a": "In Arizona and California in the United States, and north-west Mexico.", "b": "Home of the saguaro, a giant cactus that can live for 200 years."},
      "Chihuahuan Desert": {"colour": "#c0477a", "centre": [-104, 28], "a": "In northern Mexico and the south of Texas and New Mexico.", "b": "The largest desert in North America."},
      "Arctic polar desert": {"colour": "#7fb069", "centre": [-80, 78], "a": "On the islands of the high Arctic: northern Canada, the north of Greenland, and the Russian Arctic.", "b": "Not every list counts the polar regions as deserts, but they get very little snow or rain. Drawn here as RESOLVE's Arctic desert and high Arctic tundra."},
      "Antarctic polar desert": {"colour": "#e9c46a", "centre": [30, -80], "a": "All of Antarctica.", "b": "The largest desert in the world: very little snow falls on most of it. Not every list counts it as a desert."},
      "Amazon rainforest": {"colour": "#5b5f73", "centre": [-62, -4], "a": "In the Amazon Basin, mostly in Brazil, and in eight other countries.", "b": "The largest rainforest in the world. About one in ten known kinds of animals and plants live in it."},
      "Congo rainforest": {"colour": "#4fb8d6", "centre": [22, 0], "a": "In the Congo Basin, in Central Africa.", "b": "The second largest rainforest, home to gorillas, chimpanzees, bonobos, and forest elephants."},
      "Borneo rainforest": {"colour": "#d14f4f", "centre": [114, 1], "a": "On the island of Borneo.", "b": "One of the oldest rainforests on Earth, about 130 million years old, and home to orangutans."},
      "New Guinea rainforest": {"colour": "#9b7bd4", "centre": [142, -5], "a": "On the island of New Guinea.", "b": "The largest rainforest in Oceania, full of birds-of-paradise and tree kangaroos."},
      "Atlantic Forest": {"colour": "#e07a5f", "centre": [-46, -20], "a": "Along the Atlantic coast of Brazil, and in Paraguay and Argentina.", "b": "Once as large as a country; now about a tenth is left. It still has more kinds of trees in some places than anywhere else."},
      "Madagascar rainforest": {"colour": "#3f7fd0", "centre": [49, -17], "a": "Along the east of Madagascar.", "b": "Home of most of Madagascar's lemurs and other animals found nowhere else."},
      "Valdivian rainforest": {"colour": "#d9a23c", "centre": [-73, -40], "a": "In southern Chile and a little of Argentina.", "b": "A cool, wet temperate rainforest, cut off by the Andes and the sea. Some of its alerce trees are more than 3,000 years old."},
      "Pacific temperate rainforest": {"colour": "#8c6bb1", "centre": [-130, 53], "a": "Along the Pacific coast of North America, from Alaska to Oregon.", "b": "The largest temperate rainforest on Earth, with giant trees: Douglas firs, Sitka spruces, and cedars."},
      "Siberian taiga": {"colour": "#2a9d8f", "centre": [100, 60], "a": "Across Siberia, in Russia.", "b": "The largest forest on Earth: larch, pine, and spruce over frozen ground, with the coldest winters outside Antarctica."},
      "Canadian boreal forest": {"colour": "#c0477a", "centre": [-100, 55], "a": "Across Canada and Alaska.", "b": "A belt of conifer forest, lakes, and bogs, home to moose, wolves, and caribou."},
      "Antarctic Ice Sheet": {"colour": "#7fb069", "centre": [30, -80], "a": "Over almost all of Antarctica.", "b": "The largest mass of ice on Earth, up to about 4.8 km thick. It holds most of the world's fresh water; if it melted, the seas would rise about 58 m."},
      "Greenland Ice Sheet": {"colour": "#e9c46a", "centre": [-41, 73], "a": "Over most of Greenland.", "b": "The second largest ice sheet, up to about 3 km thick. It is melting faster as the climate warms."},
      "Southern Patagonian Ice Field": {"colour": "#5b5f73", "centre": [-73.3, -49.5], "a": "In the southern Andes, between Chile and Argentina.", "b": "The largest ice field in the Southern Hemisphere outside Antarctica. The Perito Moreno Glacier flows from it."},
      "Vatnajökull": {"colour": "#4fb8d6", "centre": [-16.7, 64.4], "a": "In south-east Iceland.", "b": "The largest ice cap in Europe by volume, with volcanoes underneath it."},
      "Arctic sea ice": {"colour": "#d14f4f", "centre": [0, 85], "a": "Floating on the Arctic Ocean, around the North Pole.", "b": "Frozen seawater, a few metres thick, not an ice sheet on land. Drawn here at its usual size in September (the 1981–2010 middle), when it is smallest; the dashed line is its usual edge in March, when it is largest, about three times the area. It has been shrinking: the 19 smallest summers since satellites began are the last 19. Antarctica has sea ice too, but most of it melts every summer."},
      "Antarctic Ice Sheet and polar desert": {"colour": "#9b7bd4", "centre": [30, -80], "a": "All of Antarctica.", "b": "The ice sheet that covers almost all of Antarctica is also the largest desert in the world, since so little snow falls on it."}
    },
    models: [
      { id: 'biomes', board: 'biomes_biomes', goal: 80, centre: [20, 15], title: 'Biomes', short: 'biomes',
        add: 'The 14 biomes', m: model([BIOME]),
        a: 'The 14 biomes of the RESOLVE Ecoregions (2017). Click any piece of the biome asked about.',
        b: 'Rock and ice, like Antarctica and most of Greenland, is not a biome: it is plain grey.' },
      { id: 'deserts', board: 'biomes_deserts', goal: 80, centre: [40, 25], title: 'Deserts', short: 'deserts',
        add: 'The great deserts', m: model([DESERT]),
        a: 'Sixteen famous deserts, and the two polar deserts.',
        b: 'A desert is defined by how little rain or snow it gets, not by heat: Antarctica is the largest desert of all.' },
      { id: 'forests', board: 'biomes_forests', goal: 80, centre: [-20, 20], title: 'Forests and ice', short: 'forests and ice',
        add: 'Forests and ice', m: model([FOREST, ICE]),
        a: 'Eight rainforests, the two great northern forests, two ice sheets, two ice fields, and Arctic sea ice.',
        b: 'The dashed line in the Arctic is where the sea ice usually reaches in March.' },
      { id: 'all', board: 'biomes_all', goal: 80, centre: [20, 20], title: 'All deserts, forests, and ice', short: 'all deserts, forests, and ice',
        add: 'Everything', m: model([DESERT, FOREST, ICE], true),
        a: 'The deserts, forests, and ice together (the biomes have their own box).',
        b: 'Antarctica\'s ice sheet and polar desert are the same land: here they are one place.' }
    ]
  });
})();
