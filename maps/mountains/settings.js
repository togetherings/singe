/* ==========================================================================
   MAP SETTINGS: Mountains and landforms   (hand-edited; the shapes are made by tools/physical.py: maps/mountains/shapes.js)
   --------------------------------------------------------------------------
   A GLOBE MAP shown on the menu as BOXES (menu_style: 'boxes', like the Seas and coasts map): one box per model, each
   with its own board and goal, and a Learn button. maps/continents/settings.js explains the settings. In a model's
   "m", each piece of the shapes file is the place it belongs to, '' (drawn, but not asked about: the lakes and
   rivers around the deltas) or false (not drawn: a layer of another box). A place that is a line (a river) or a
   point (a peak) is drawn and clicked like an area (js/globe.js, tools/physical.py). docs/PHYSICAL_WORLD.md says
   which places are on the map, and why.
   Boxes (2026-12-04): Mountain ranges (25), Peaks and volcanoes (11 + 12; Kilimanjaro is both), Plateaus, plains, and
   basins (7 + 8 + 5), Rifts, trenches, and ridges (4 + 8 + 2, and the Ring of Fire), All. The plates' edges are drawn
   under everything, by type (the shapes file's "background").
   Translations: maps/mountains/lang/<code>.json.
   ========================================================================== */
(function () {
  var RANGE = { RA_HIM: "Himalayas", RA_AND: "Andes", RA_ROC: "Rocky Mountains", RA_ALP: "Alps", RA_URA: "Ural Mountains", RA_ATL: "Atlas Mountains", RA_APP: "Appalachian Mountains", RA_GDR: "Great Dividing Range", RA_ETH: "Ethiopian Highlands", RA_TRA: "Transantarctic Mountains", RA_KAR: "Karakoram", RA_HKU: "Hindu Kush", RA_TIA: "Tian Shan", RA_CAU: "Caucasus Mountains", RA_ZAG: "Zagros Mountains", RA_PAM: "Pamirs", RA_KUN: "Kunlun Mountains", RA_SCA: "Scandinavian Mountains", RA_CAR: "Carpathian Mountains", RA_PYR: "Pyrenees", RA_DRA: "Drakensberg", RA_SMO: "Sierra Madre Occidental", RA_SMR: "Sierra Madre Oriental", RA_SAL: "Southern Alps", RA_ALA: "Alaska Range" };
  var PEAK = { PK_EVE: "Mount Everest", PK_K2: "K2", PK_ACO: "Aconcagua", PK_DEN: "Denali", PK_KIL: "Kilimanjaro", PK_ELB: "Elbrus", PK_VIN: "Vinson Massif", PK_JAY: "Puncak Jaya", PK_KOS: "Mount Kosciuszko", PK_BLA: "Mont Blanc", PK_MAT: "Matterhorn", VO_FUJ: "Mount Fuji", VO_VES: "Vesuvius", VO_ETN: "Etna", VO_KRA: "Krakatoa", VO_STH: "Mount St. Helens", VO_MAU: "Mauna Loa", VO_PIN: "Pinatubo", VO_POP: "Popocatépetl", VO_COT: "Cotopaxi", VO_TAM: "Tambora", VO_EYJ: "Eyjafjallajökull", VO_ERE: "Mount Erebus" };
  var LANDFORM = { PL_TIB: "Tibetan Plateau", PL_DEC: "Deccan Plateau", PL_BRA: "Brazilian Highlands", PL_MON: "Mongolian Plateau", PL_ALT: "Altiplano", PL_COL: "Colorado Plateau", PL_CSI: "Central Siberian Plateau", PN_GRE: "Great Plains", PN_NEU: "North European Plain", PN_WSI: "West Siberian Plain", PN_PAM: "Pampas", PN_LLA: "Llanos", PN_IGA: "Indo-Gangetic Plain", PN_NCH: "North China Plain", PN_KAZ: "Kazakh Steppe", BA_AMA: "Amazon Basin", BA_CON: "Congo Basin", BA_GRE: "Great Basin", BA_TAR: "Tarim Basin", BA_ART: "Great Artesian Basin" };
  var RIFT = { RG_FIRE: "Ring of Fire", TR_MAR: "Mariana Trench", TR_TON: "Tonga Trench", TR_KUR: "Kuril–Kamchatka Trench", TR_PHI: "Philippine Trench", TR_PER: "Peru–Chile Trench", TR_JAV: "Java Trench", TR_ALE: "Aleutian Trench", TR_PUE: "Puerto Rico Trench", RI_GRV: "Great Rift Valley", RI_BAI: "Baikal Rift", RI_RED: "Red Sea Rift", RI_JOR: "Jordan Rift Valley", RD_MAR: "Mid-Atlantic Ridge", RD_EPR: "East Pacific Rise" };
  // on: the lists asked about; context: drawn but not asked about (the ranges around the peaks)
  function model(on, context) {
    var m = {}, k;
    [RANGE, PEAK, LANDFORM, RIFT].forEach(function (list) {
      var ask = on.indexOf(list) >= 0, show = (context || []).indexOf(list) >= 0;
      for (k in list) m[k] = ask ? list[k] : show ? '' : false;
    });
    return m;
  }

  (window.GeoMapSettings = window.GeoMapSettings || []).push({
    id: 'mountains',
    name: 'Mountains and landforms',
    blurb: 'The great mountain ranges, peaks, and volcanoes, plateaus, plains, and basins, and the rifts, trenches, and ridges where the plates meet.',
    credit: 'Ranges, plateaus, plains, basins, peaks, volcanoes, and land: Natural Earth (public domain). Plate edges, trenches, rifts, ridges, and the Ring of Fire: Bird (2003), PB2002 (Open Data Commons Attribution). Drawn on a globe with d3-geo.',
    menu_style: 'boxes',
    learn_first: true,
    default_model: 'ranges',
    rotate: [-80, -25],
    skip: true,
    learn: {
      heading: 'Choose the mountains and landforms',
      intro: 'The dotted and dashed lines are the edges of the tectonic plates: blue where they pull apart, orange where land is splitting (a rift), purple where one dives under another, grey where they collide or slide past each other. Most great mountains, volcanoes, and trenches are near these edges. Peaks and volcanoes are circles.',
      headings: { a: 'Where it is', b: 'About it' }
    },
    groups: {
      "Himalayas": {"colour": "#e07a5f", "centre": [84, 28.5], "a": "Between the Indian subcontinent and the Tibetan Plateau: India, Nepal, Bhutan, China, and Pakistan.", "b": "The highest mountains on Earth: ten of the fourteen peaks over 8,000 m are in them. They are still rising as the Indian Plate pushes into Asia."},
      "Andes": {"colour": "#3f7fd0", "centre": [-70, -20], "a": "Along the whole west side of South America, from Venezuela to Tierra del Fuego.", "b": "The longest mountain range on land, about 7,000 km. They rise where the Nazca Plate dives under South America, and have many volcanoes. The Inca Empire was built in them."},
      "Rocky Mountains": {"colour": "#d9a23c", "centre": [-110, 45], "a": "In western North America, from Canada to New Mexico in the United States.", "b": "They divide the rivers that flow to the Pacific from those that flow to the Atlantic and the Arctic."},
      "Alps": {"colour": "#8c6bb1", "centre": [10, 46.3], "a": "Across south-central Europe: France, Switzerland, Italy, Austria, Germany, Slovenia, and others.", "b": "The highest mountains in western Europe, pushed up as Africa moves into Europe. Mont Blanc is their highest peak."},
      "Ural Mountains": {"colour": "#2a9d8f", "centre": [59, 58], "a": "In Russia, running north to south from the Arctic to Kazakhstan.", "b": "The usual line between Europe and Asia. They are old and worn down, far from any plate edge today."},
      "Atlas Mountains": {"colour": "#c0477a", "centre": [-4, 32], "a": "In north-west Africa: Morocco, Algeria, and Tunisia.", "b": "They stand between the Mediterranean coast and the Sahara, and are home to the Amazigh (Berber) peoples."},
      "Appalachian Mountains": {"colour": "#7fb069", "centre": [-80, 38], "a": "In eastern North America, from Canada to Alabama in the United States.", "b": "Very old mountains, once perhaps as high as the Himalayas, worn down over hundreds of millions of years. They formed when the continents joined into Pangaea."},
      "Great Dividing Range": {"colour": "#e9c46a", "centre": [148, -26], "a": "Along the east of Australia.", "b": "Australia's longest range. It divides the rivers flowing to the Pacific from those flowing inland."},
      "Ethiopian Highlands": {"colour": "#5b5f73", "centre": [39, 10], "a": "In Ethiopia and Eritrea, in the Horn of Africa.", "b": "The largest high land in Africa, often called \"the roof of Africa\". The Blue Nile starts in it, at Lake Tana."},
      "Transantarctic Mountains": {"colour": "#4fb8d6", "centre": [170, -84], "a": "Across Antarctica, from the Ross Sea to the Weddell Sea.", "b": "One of the longest ranges on Earth, dividing East from West Antarctica. Most of it is buried in ice, with only the peaks showing."},
      "Karakoram": {"colour": "#d14f4f", "centre": [76, 35.8], "a": "Between Pakistan, India, and China, north-west of the Himalayas.", "b": "K2, the second highest mountain, is in it, with some of the longest glaciers outside the polar regions."},
      "Hindu Kush": {"colour": "#9b7bd4", "centre": [70, 35.5], "a": "In Afghanistan and Pakistan.", "b": "For thousands of years its passes were a way for traders and armies between Central Asia and South Asia."},
      "Tian Shan": {"colour": "#e07a5f", "centre": [80, 42], "a": "In Central Asia: Kyrgyzstan, Kazakhstan, and western China.", "b": "Its name means \"heavenly mountains\". The Silk Road ran along its edges."},
      "Caucasus Mountains": {"colour": "#3f7fd0", "centre": [44, 42.8], "a": "Between the Black and Caspian Seas: Russia, Georgia, Azerbaijan, and Armenia.", "b": "Mount Elbrus, often counted as Europe's highest peak, is in it. The range is home to dozens of languages."},
      "Zagros Mountains": {"colour": "#d9a23c", "centre": [49, 32], "a": "In western Iran and northern Iraq.", "b": "Pushed up as the Arabian Plate moves into Asia. Some of the first farming began in its foothills."},
      "Pamirs": {"colour": "#8c6bb1", "centre": [73, 38.5], "a": "In Tajikistan, Afghanistan, and China, where several great ranges meet.", "b": "Called \"the roof of the world\". The Himalayas, Karakoram, Hindu Kush, Tian Shan, and Kunlun all start near them."},
      "Kunlun Mountains": {"colour": "#2a9d8f", "centre": [86, 36], "a": "In western China, along the northern edge of the Tibetan Plateau.", "b": "One of the longest ranges in Asia, about 3,000 km."},
      "Scandinavian Mountains": {"colour": "#c0477a", "centre": [14, 64], "a": "Along the Scandinavian Peninsula, mostly in Norway and on its border with Sweden.", "b": "Their western side was carved by glaciers into Norway's fjords."},
      "Carpathian Mountains": {"colour": "#7fb069", "centre": [23, 47.5], "a": "In central and eastern Europe, curving through Slovakia, Poland, Ukraine, and Romania.", "b": "Home to many of Europe's brown bears, wolves, and lynx."},
      "Pyrenees": {"colour": "#e9c46a", "centre": [0.5, 42.7], "a": "Between Spain and France, with Andorra in them.", "b": "They join the Iberian Peninsula to the rest of Europe, and almost wall it off."},
      "Drakensberg": {"colour": "#5b5f73", "centre": [29.5, -29.3], "a": "In South Africa and Lesotho.", "b": "The highest mountains in southern Africa. Their name means \"dragon mountains\". Lesotho is the only country entirely above 1,000 m."},
      "Sierra Madre Occidental": {"colour": "#4fb8d6", "centre": [-105.5, 26], "a": "In western Mexico.", "b": "A wide range of high plateaus and deep canyons, like the Copper Canyon."},
      "Sierra Madre Oriental": {"colour": "#d14f4f", "centre": [-100, 24], "a": "In eastern Mexico.", "b": "With the Sierra Madre Occidental it frames the high Mexican Plateau."},
      "Southern Alps": {"colour": "#9b7bd4", "centre": [170.5, -43.5], "a": "Along the South Island of New Zealand.", "b": "They rise along the edge between the Pacific and Australian Plates. Aoraki/Mount Cook is their highest peak."},
      "Alaska Range": {"colour": "#e07a5f", "centre": [-150, 63], "a": "In southern Alaska, in the United States.", "b": "Denali, the highest mountain in North America, is in it."},
      "Mount Everest": {"colour": "#3f7fd0", "a": "In the Himalayas, on the border of Nepal and China (Tibet).", "b": "The highest mountain on Earth, 8,849 m above sea level. In Nepali it is Sagarmatha, and in Tibetan Chomolungma."},
      "K2": {"colour": "#d9a23c", "a": "In the Karakoram, on the border of Pakistan and China.", "b": "The second highest mountain, 8,611 m, and one of the hardest and most dangerous to climb."},
      "Aconcagua": {"colour": "#8c6bb1", "a": "In the Andes of Argentina, near the border with Chile.", "b": "The highest mountain in South America and in the Americas, 6,961 m, and the highest outside Asia."},
      "Denali": {"colour": "#2a9d8f", "a": "In the Alaska Range, in the United States.", "b": "The highest mountain in North America, 6,190 m. It used to be called Mount McKinley: that was its official name in the United States from 1917 to 2015, and the United States government brought it back in 2025. Denali is its name in Koyukon, an Athabascan language."},
      "Kilimanjaro": {"colour": "#c0477a", "a": "In north-east Tanzania, near the border with Kenya.", "b": "The highest mountain in Africa, 5,895 m, and the highest mountain in the world that stands on its own. It is also a volcano: dormant, not extinct."},
      "Elbrus": {"colour": "#7fb069", "a": "In the Caucasus, in Russia.", "b": "At 5,642 m it is usually counted as the highest mountain in Europe. It is a dormant volcano with two summits."},
      "Vinson Massif": {"colour": "#e9c46a", "a": "In the Ellsworth Mountains of West Antarctica.", "b": "The highest mountain in Antarctica, 4,892 m. It was first climbed only in 1966."},
      "Puncak Jaya": {"colour": "#5b5f73", "a": "In the mountains of New Guinea, in Indonesia.", "b": "The highest mountain in Oceania, 4,884 m, with small glaciers near the Equator. One of the Seven Summits."},
      "Mount Kosciuszko": {"colour": "#4fb8d6", "a": "In the Snowy Mountains of south-east Australia.", "b": "The highest mountain on the Australian mainland, 2,228 m. Some lists of the Seven Summits use it instead of Puncak Jaya."},
      "Mont Blanc": {"colour": "#d14f4f", "a": "In the Alps, on the border of France and Italy.", "b": "The highest mountain in the Alps and in western Europe, about 4,806 m. Its name means \"white mountain\"."},
      "Matterhorn": {"colour": "#9b7bd4", "a": "In the Alps, on the border of Switzerland and Italy.", "b": "One of the most famous mountain shapes in the world, a near-perfect pyramid 4,478 m high."},
      "Mount Fuji": {"colour": "#e07a5f", "a": "On Honshu, Japan, south-west of Tokyo.", "b": "Japan's highest mountain, 3,776 m, a nearly perfect cone. It last erupted in 1707. In Japanese it is Fujisan."},
      "Vesuvius": {"colour": "#3f7fd0", "a": "Near Naples, in southern Italy.", "b": "Its eruption in 79 CE buried the Roman towns of Pompeii and Herculaneum. It is still active."},
      "Etna": {"colour": "#d9a23c", "a": "On the east of Sicily, in Italy.", "b": "The highest active volcano in Europe, and one of the most active in the world."},
      "Krakatoa": {"colour": "#8c6bb1", "a": "In the strait between Java and Sumatra, in Indonesia.", "b": "Its eruption in 1883 was heard 4,800 km away and caused deadly tsunamis. A new island, Anak Krakatau, \"child of Krakatoa\", grows where it was."},
      "Mount St. Helens": {"colour": "#2a9d8f", "a": "In the Cascade Range of Washington, in the United States.", "b": "In 1980 its north side blew out, in the deadliest eruption in United States history."},
      "Mauna Loa": {"colour": "#c0477a", "a": "On the island of Hawaiʻi, in the middle of the Pacific.", "b": "The largest active volcano on Earth by volume. Hawaiʻi's volcanoes sit over a hot spot, not on a plate edge."},
      "Pinatubo": {"colour": "#7fb069", "a": "On Luzon, in the Philippines.", "b": "Its eruption in 1991 was one of the largest of the 20th century: its ash cooled the whole Earth for about two years."},
      "Popocatépetl": {"colour": "#e9c46a", "a": "South-east of Mexico City, in Mexico.", "b": "One of the most active volcanoes in Mexico, close to millions of people. Its name means \"smoking mountain\" in Nahuatl."},
      "Cotopaxi": {"colour": "#5b5f73", "a": "In the Andes of Ecuador, south of Quito.", "b": "One of the highest active volcanoes in the world, 5,897 m, with a glacier on top near the Equator."},
      "Tambora": {"colour": "#4fb8d6", "a": "On the island of Sumbawa, in Indonesia.", "b": "Its eruption in 1815 was the largest in recorded history. The next year, 1816, was \"the year without a summer\" in Europe and North America."},
      "Eyjafjallajökull": {"colour": "#d14f4f", "a": "In southern Iceland, under a small ice cap.", "b": "Its ash cloud in 2010 stopped flights across Europe for days. Iceland sits on the Mid-Atlantic Ridge, where two plates pull apart."},
      "Mount Erebus": {"colour": "#9b7bd4", "a": "On Ross Island, Antarctica.", "b": "The southernmost active volcano on Earth, with a lake of lava in its crater."},
      "Tibetan Plateau": {"colour": "#e07a5f", "centre": [87, 33], "a": "In western China and the north of the Himalayas.", "b": "The highest and largest plateau on Earth, about 4,500 m high on average: \"the roof of the world\". Many of Asia's great rivers start on it."},
      "Deccan Plateau": {"colour": "#3f7fd0", "centre": [77, 17], "a": "In the south of the Indian Peninsula.", "b": "Much of it is old lava, spread out about 66 million years ago, near when the dinosaurs died out."},
      "Brazilian Highlands": {"colour": "#d9a23c", "centre": [-46, -15], "a": "In eastern and central Brazil.", "b": "An old, worn plateau of hills and low mountains. Brasília, the capital, was built on it."},
      "Mongolian Plateau": {"colour": "#8c6bb1", "centre": [105, 46], "a": "In Mongolia and northern China.", "b": "A high, dry land of steppes and the Gobi Desert, home to herders for thousands of years."},
      "Altiplano": {"colour": "#2a9d8f", "centre": [-68, -18], "a": "In the Andes of Bolivia and Peru, around Lake Titicaca.", "b": "After Tibet, the largest high plateau on Earth, about 3,750 m high. La Paz is on its edge."},
      "Colorado Plateau": {"colour": "#c0477a", "centre": [-110, 37], "a": "In the south-west United States.", "b": "High, dry land cut by deep canyons: the Grand Canyon is on it."},
      "Central Siberian Plateau": {"colour": "#7fb069", "centre": [105, 65], "a": "In Siberia, Russia, between the Yenisei and the Lena.", "b": "A vast land of forest and permafrost, with very few people."},
      "Great Plains": {"colour": "#e9c46a", "centre": [-101, 42], "a": "In the middle of North America, east of the Rocky Mountains.", "b": "Once grassland with millions of bison, now one of the world's great farming regions for wheat and corn."},
      "North European Plain": {"colour": "#5b5f73", "centre": [15, 53], "a": "Across northern Europe, from France to Russia.", "b": "Flat land with rich soil and many rivers, and the way many armies have marched."},
      "West Siberian Plain": {"colour": "#4fb8d6", "centre": [75, 61], "a": "In Russia, between the Urals and the Yenisei.", "b": "One of the largest flat areas on Earth, full of swamps, and rich in oil and gas."},
      "Pampas": {"colour": "#d14f4f", "centre": [-62, -35], "a": "In Argentina and Uruguay, around Buenos Aires.", "b": "Wide grasslands where gauchos herded cattle; now rich farmland."},
      "Llanos": {"colour": "#9b7bd4", "centre": [-68, 7], "a": "In Colombia and Venezuela, along the Orinoco.", "b": "Tropical grassland that floods in the rainy season and dries out in the dry season."},
      "Indo-Gangetic Plain": {"colour": "#e07a5f", "centre": [82, 26.5], "a": "Across northern India, Pakistan, and Bangladesh, along the Indus and the Ganges.", "b": "One of the most fertile and most crowded regions on Earth."},
      "North China Plain": {"colour": "#3f7fd0", "centre": [116, 36], "a": "In eastern China, along the Yellow River.", "b": "Built of the Yellow River's silt, it was a heartland of early China. Beijing stands at its northern edge."},
      "Kazakh Steppe": {"colour": "#d9a23c", "centre": [68, 49], "a": "In Kazakhstan, in Central Asia.", "b": "The largest dry grassland in the world, home to nomadic herders for thousands of years."},
      "Amazon Basin": {"colour": "#8c6bb1", "centre": [-62, -5], "a": "In northern South America, mostly in Brazil.", "b": "The land drained by the Amazon: the largest river basin in the world, mostly rainforest."},
      "Congo Basin": {"colour": "#2a9d8f", "centre": [21, -1], "a": "In Central Africa, mostly in the DR Congo.", "b": "The second largest river basin in the world, with the second largest rainforest."},
      "Great Basin": {"colour": "#c0477a", "centre": [-116, 40], "a": "In the western United States, mostly in Nevada and Utah.", "b": "None of its rivers reach the sea: they end in salt lakes, like the Great Salt Lake, or dry up."},
      "Tarim Basin": {"colour": "#7fb069", "centre": [83, 39.5], "a": "In western China, ringed by the Tian Shan and Kunlun Mountains.", "b": "The Taklamakan Desert fills it. The Silk Road went around its edges, from oasis to oasis."},
      "Great Artesian Basin": {"colour": "#e9c46a", "centre": [143, -25], "a": "In inland eastern Australia.", "b": "One of the largest stores of water under the ground in the world. In many wells the water rises up by itself, without being pumped."},
      "Ring of Fire": {"colour": "#5b5f73", "centre": [-170, 20], "a": "Around the edges of the Pacific Ocean.", "b": "A belt of trenches and volcanoes where the Pacific's plates dive under others. About three quarters of the world's volcanoes, and most of its biggest earthquakes, are on it."},
      "Mariana Trench": {"colour": "#4fb8d6", "a": "In the western Pacific, east of the Mariana Islands.", "b": "The deepest place in the ocean: Challenger Deep, about 10,935 m down, deeper than Mount Everest is high."},
      "Tonga Trench": {"colour": "#d14f4f", "a": "In the south-west Pacific, east of Tonga.", "b": "The second deepest trench, and the place where plates move together fastest on Earth."},
      "Kuril–Kamchatka Trench": {"colour": "#9b7bd4", "a": "In the north-west Pacific, along the Kuril Islands and Kamchatka.", "b": "Where the Pacific Plate dives under Asia, feeding the volcanoes of Kamchatka and the Kurils."},
      "Philippine Trench": {"colour": "#e07a5f", "a": "In the Pacific, east of the Philippines.", "b": "One of the deepest trenches, more than 10,000 m deep."},
      "Peru–Chile Trench": {"colour": "#3f7fd0", "a": "In the Pacific, along the west coast of South America.", "b": "Where the Nazca Plate dives under South America, pushing up the Andes. It is also called the Atacama Trench."},
      "Java Trench": {"colour": "#d9a23c", "a": "In the Indian Ocean, south of Sumatra and Java.", "b": "The deepest place in the Indian Ocean. The great earthquake and tsunami of 2004 began along it. It is also called the Sunda Trench."},
      "Aleutian Trench": {"colour": "#8c6bb1", "a": "In the north Pacific, south of Alaska and the Aleutian Islands.", "b": "The Pacific Plate dives under North America here, making the Aleutians' chain of volcanoes."},
      "Puerto Rico Trench": {"colour": "#2a9d8f", "a": "In the Atlantic, north of Puerto Rico.", "b": "The deepest place in the Atlantic Ocean, about 8,400 m."},
      "Great Rift Valley": {"colour": "#c0477a", "centre": [36, 0], "a": "Through East Africa, from Ethiopia to Mozambique.", "b": "Where Africa is slowly splitting in two. Lakes, volcanoes, and some of the oldest fossils of early humans lie along it. Drawn here along the edge between the African and Somali plates."},
      "Baikal Rift": {"colour": "#7fb069", "centre": [108, 53], "a": "In Siberia, Russia.", "b": "A crack in Asia slowly pulling apart. Lake Baikal, the deepest lake on Earth, fills it."},
      "Red Sea Rift": {"colour": "#e9c46a", "centre": [38, 20], "a": "Along the middle of the Red Sea.", "b": "Where the Arabian Plate is pulling away from Africa: a new ocean slowly being born."},
      "Jordan Rift Valley": {"colour": "#5b5f73", "centre": [35.5, 31.5], "a": "Along the Jordan River, from the Sea of Galilee to the Dead Sea and the Gulf of Aqaba.", "b": "Here the plates slide past each other. The Dead Sea, at its bottom, is the lowest land on Earth."},
      "Mid-Atlantic Ridge": {"colour": "#4fb8d6", "centre": [-30, 10], "a": "Down the middle of the Atlantic Ocean, from the Arctic to near Antarctica.", "b": "An underwater mountain range where the Americas move away from Europe and Africa, a few centimetres a year. Iceland is a part of it above the sea."},
      "East Pacific Rise": {"colour": "#d14f4f", "centre": [-110, -20], "a": "In the eastern Pacific, from the Gulf of California south to near Antarctica.", "b": "The fastest-spreading ridge: the ocean floor moves apart here more than 15 cm a year in places. Hot springs on it are home to strange animals."}
    },
    models: [
      { id: 'ranges', board: 'mountains_ranges', goal: 80, centre: [80, 30], title: 'Mountain ranges', short: 'mountain ranges',
        add: 'The great mountain ranges', m: model([RANGE]),
        a: 'Twenty-five of the world\'s great mountain ranges.',
        b: 'Most rise where plates push together. A few, like the Appalachians and the Urals, are old ranges far from any edge today.' },
      { id: 'peaks', board: 'mountains_peaks', goal: 80, centre: [40, 20], title: 'Peaks and volcanoes', short: 'peaks and volcanoes',
        add: 'Peaks and volcanoes', m: model([PEAK], [RANGE]),
        a: 'The highest mountain of each continent (the Seven Summits), a few other famous peaks, and twelve famous volcanoes.',
        b: 'The mountain ranges are drawn too, to help find the peaks. Kilimanjaro is both a peak and a volcano.' },
      { id: 'landforms', board: 'mountains_landforms', goal: 80, centre: [60, 30], title: 'Plateaus, plains, and basins', short: 'plateaus, plains, and basins',
        add: 'Plateaus, plains, and basins', m: model([LANDFORM]),
        a: 'Seven plateaus, eight plains, and five basins.',
        b: 'A plateau is high, flat land; a plain is low, flat land; a basin is land lower than all around it, often drained by one river.' },
      { id: 'rifts', board: 'mountains_rifts', goal: 80, centre: [160, 10], title: 'Rifts, trenches, and ridges', short: 'rifts, trenches, and ridges',
        add: 'Rifts, trenches, and ridges', m: model([RIFT]),
        a: 'Where the Earth\'s crust is being torn apart, pushed down, or made new: four rifts, eight ocean trenches, two ocean ridges, and the Ring of Fire.',
        b: 'Trenches are where one plate dives under another; ridges are where new ocean floor is made; rifts are where land is splitting.' },
      { id: 'all', board: 'mountains_all', goal: 80, centre: [60, 20], title: 'All mountains and landforms', short: 'all mountains and landforms',
        add: 'Everything', m: model([RANGE, PEAK, LANDFORM, RIFT]),
        a: 'The ranges, peaks, volcanoes, plateaus, plains, basins, rifts, trenches, and ridges together.',
        b: 'The Ring of Fire is drawn under everything: click it where nothing else is.' }
    ]
  });
})();
