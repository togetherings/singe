/* ==========================================================================
   MAP SETTINGS: Tectonic plates   (hand-edited; the shapes are made by tools/globe.py: maps/plates/shapes.js)
   --------------------------------------------------------------------------
   A GLOBE MAP, like the Continents map (maps/continents/settings.js explains the settings). Its pieces are the 17
   plates of the game: PB2002's 52 plates, each small one merged into the plate it is usually counted with
   (tools/globe.py). The land is drawn over them, see-through, and the plates' edges on top.
   Shown on the menu as two BOXES (menu_style: 'boxes', like the Seas map), each a game with its own board and an 80%
   goal (the owner's choices, 2026-11-30 and 2026-12-03):
     major   the 8 major plates (the minor ones are drawn grey, not asked about)
     all     the 8 major and the 9 minor plates
   Translations: maps/plates/lang/<code>.json.
   ========================================================================== */
(function () {
  var MAJOR = { AF: 'African Plate', AN: 'Antarctic Plate', AU: 'Australian Plate', EU: 'Eurasian Plate',
                IN: 'Indian Plate', NA: 'North American Plate', PA: 'Pacific Plate', SA: 'South American Plate' };
  var MINOR = { AR: 'Arabian Plate', CA: 'Caribbean Plate', CO: 'Cocos Plate', JF: 'Juan de Fuca Plate', NZ: 'Nazca Plate',
                PS: 'Philippine Sea Plate', SC: 'Scotia Plate', SO: 'Somali Plate', SU: 'Sunda Plate' };
  function both(minorToo) {
    var m = {}, k;
    for (k in MAJOR) m[k] = MAJOR[k];
    for (k in MINOR) m[k] = minorToo ? MINOR[k] : '';
    return m;
  }

  (window.GeoMapSettings = window.GeoMapSettings || []).push({
    id: 'plates',
    name: 'Tectonic plates',
    blurb: 'Learn the plates that the Earth\'s outer shell is broken into, then find them on the globe.',
    credit: 'Plates: the PB2002 model (Peter Bird, 2003), from Hugo Ahlenius, Nordpil (Open Data Commons Attribution License, github.com/fraxen/tectonicplates); each small plate is joined to the plate it is usually counted with. Land: Natural Earth (public domain). Drawn on a globe with d3-geo.',
    menu_style: 'boxes',
    learn_first: true,
    default_model: 'major',
    rotate: [-20, -10],
    pass_accuracy: { regions: 80 },
    skip: true,
    learn: {
      heading: 'Choose the plates',
      intro: 'The Earth\'s outer shell is broken into pieces called tectonic plates, which move very slowly. Lists differ: some count only the big ones, others dozens. Choose the major plates, or the major and minor plates together.',
      headings: { a: 'What it carries', b: 'How it moves', c: 'Major or minor' }
    },
    groups: {
      'African Plate': { colour: '#d4b13f', centre: [15, 0],
        a: 'Africa, and the sea floor around it out to the middle of the Atlantic Ocean.',
        b: 'It moves slowly north-east, about 2 cm a year, into Europe: that push raised the Alps.',
        c: 'Major.' },
      'Antarctic Plate': { colour: '#cfd8e0', centre: [0, -75],
        a: 'Antarctica and the sea floor around it.',
        b: 'It is almost surrounded by ridges where new sea floor forms, so it hardly moves.',
        c: 'Major.' },
      'Australian Plate': { colour: '#b5568f', centre: [130, -25],
        a: 'Australia, New Guinea, the North Island of New Zealand, and much of the eastern Indian Ocean.',
        b: 'One of the fastest plates: about 7 cm a year to the north, into Southeast Asia. It pushes up the mountains of New Guinea.',
        c: 'Major. Some join it with the Indian Plate as one Indo-Australian Plate.' },
      'Eurasian Plate': { colour: '#5b7fc7', centre: [70, 50],
        a: 'Most of Europe and Asia.',
        b: 'It moves slowly. Other plates push into it from the south (the African, Arabian, and Indian plates), raising the Alps, the Zagros, and the Himalayas.',
        c: 'Major.' },
      'Indian Plate': { colour: '#d14f4f', centre: [78, 15],
        a: 'India, Pakistan, Bangladesh, Sri Lanka, and part of the Indian Ocean.',
        b: 'It moves north about 4 to 5 cm a year, and has been pushing into Asia for about 50 million years, raising the Himalayas.',
        c: 'Major in most lists today. Some join it with the Australian Plate as one Indo-Australian Plate.' },
      'North American Plate': { colour: '#3f8f6a', centre: [-95, 50],
        a: 'North America, Greenland, Cuba, the western half of the North Atlantic, the far east of Russia, and northern Japan.',
        b: 'It moves west, away from Europe, about 2.5 cm a year, as the Atlantic Ocean slowly gets wider.',
        c: 'Major.' },
      'Pacific Plate': { colour: '#4fb8d6', centre: [-160, 0],
        a: 'Most of the floor of the Pacific Ocean, Hawaii, and a slice of California.',
        b: 'The largest plate, and one of the fastest: about 7 to 10 cm a year to the north-west. Along its edges is the Ring of Fire, with most of the world\'s volcanoes and big earthquakes.',
        c: 'Major: the biggest of all, almost all of it under the sea.' },
      'South American Plate': { colour: '#8bbf4a', centre: [-50, -20],
        a: 'South America and the western half of the South Atlantic.',
        b: 'It moves west, about 3 cm a year, over the Nazca Plate, which is pushed down under it: that raises the Andes.',
        c: 'Major.' },
      'Arabian Plate': { colour: '#e8b65c', centre: [45, 25],
        a: 'The Arabian Peninsula, Jordan, and parts of Iraq and Syria.',
        b: 'It split from Africa along the Red Sea, and pushes into Asia about 2 cm a year, raising the Zagros Mountains of Iran.',
        c: 'Minor, though it carries a whole peninsula.' },
      'Caribbean Plate': { colour: '#2f9fa6', centre: [-75, 15],
        a: 'Most of Central America, and the islands of the eastern Caribbean.',
        b: 'It moves east, about 2 cm a year compared with the Americas. The Lesser Antilles are volcanoes along its eastern edge.',
        c: 'Minor.' },
      'Cocos Plate': { colour: '#9b7bd4', centre: [-95, 10],
        a: 'Sea floor off the Pacific coast of Mexico and Central America.',
        b: 'It dives under Central America at up to 8 cm a year, feeding its volcanoes.',
        c: 'Minor: all of it under the sea.' },
      'Juan de Fuca Plate': { colour: '#e07a5f', centre: [-128, 46],
        a: 'A small piece of sea floor off the coasts of Oregon, Washington, and British Columbia.',
        b: 'What is left of a much bigger plate. It dives under North America, feeding volcanoes like Mount St. Helens.',
        c: 'Minor: the smallest plate on this map.' },
      'Nazca Plate': { colour: '#c97c27', centre: [-90, -20],
        a: 'The floor of the south-east Pacific Ocean, off South America.',
        b: 'It dives under South America, raising the Andes and causing some of the biggest earthquakes ever measured, like Chile\'s in 1960.',
        c: 'Minor.' },
      'Philippine Sea Plate': { colour: '#7a5bc7', centre: [135, 18],
        a: 'The sea floor east of the Philippines and Taiwan, and south of Japan.',
        b: 'It dives under its neighbours to the west, while the Pacific Plate dives under it in the east, at the Mariana Trench, the deepest place in the ocean.',
        c: 'Minor.' },
      'Scotia Plate': { colour: '#9fb3c8', centre: [-50, -57],
        a: 'The sea floor between South America and Antarctica, with the South Sandwich Islands.',
        b: 'It formed as the Drake Passage opened between South America and Antarctica, letting the Southern Ocean flow all the way round.',
        c: 'Minor.' },
      'Somali Plate': { colour: '#c0477a', centre: [50, -10],
        a: 'East Africa east of the rift, with the Horn of Africa, Madagascar, and the western Indian Ocean.',
        b: 'It is slowly pulling away from the rest of Africa along the East African Rift, a few millimetres a year.',
        c: 'Minor. Some still count it as part of the African Plate.' },
      'Sunda Plate': { colour: '#e0703a', centre: [110, 5],
        a: 'Most of Southeast Asia: Indochina, the Malay Peninsula, Sumatra, Java, and Borneo.',
        b: 'The Indian and Australian plates dive under it, making the volcanoes of Sumatra and Java, and the Indian Ocean tsunami of 2004.',
        c: 'Minor. Many lists still count it as part of the Eurasian Plate.' }
    },
    models: [
      { id: 'major', board: 'plates', title: 'Major plates', short: 'major plates',
        add: 'The major plates', m: both(false),
        a: 'Between them, the eight major plates carry all of the continents and most of the oceans. (The minor plates are grey here.)',
        b: 'Plates move a few centimetres a year, about as fast as fingernails grow. Where they meet, the ground shakes, and mountains and volcanoes form.',
        c: 'Eight plates are much bigger than the rest. Some lists have seven, with the Indian and Australian plates as one Indo-Australian Plate; most now treat them as two.' },
      { id: 'all', board: 'plates_all', title: 'Major and minor plates', short: 'major and minor plates',
        add: 'The major and minor plates', m: both(true),
        a: 'The nine minor plates carry pieces of land such as Arabia, the Horn of Africa, and Southeast Asia, and parts of the sea floor.',
        b: 'Many earthquakes and volcanoes happen along their edges: the Andes rise where the Nazca Plate dives under South America.',
        c: 'These nine are the usual minor plates. There are dozens of even smaller ones (the model used here has 52); this map joins each of them to the plate it is usually counted with.' }
    ]
  });
})();
