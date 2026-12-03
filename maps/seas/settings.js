/* ==========================================================================
   MAP SETTINGS: Seas   (hand-edited; it draws the Oceans map's shapes: maps/oceans/shapes.js)
   --------------------------------------------------------------------------
   A GLOBE MAP shown on the menu as BOXES (menu_style: 'boxes'): one box per model, each with its own board and goal,
   and a small Learn button at its bottom (maps/continents/settings.js explains the other settings). The 20 major seas
   (the owner's choice, 2026-11-30; the minor seas will go on the continents' maps):
     Atlantic   Mediterranean Sea, Black Sea, Baltic Sea, North Sea, Caribbean Sea, Gulf of Mexico, Hudson Bay,
                Gulf of Guinea (goal 80%)
     Pacific    South China Sea, East China Sea, Sea of Japan/East Sea, Philippine Sea, Bering Sea, Sea of Okhotsk,
                Coral Sea, Tasman Sea (goal 80%)
     Indian     Red Sea, Persian Gulf/Arabian Gulf, Arabian Sea, Bay of Bengal (goal 100%: with four places, one
                mistake is 75%)
     All        the five oceans and the 20 seas (goal 80%)
   A model's "goal" is its own pass mark, its "centre" ([lon, lat]) where the globe starts. Places not in a model are
   drawn as plain water. The limits are the IHO's (1953); some seas include the smaller seas next to them
   (tools/globe.py, MAJOR_SEAS). OTH_PAC and OTH_IND: the minor seas closed off from the ocean (the Yellow Sea, the Bohai
   Sea, the Seto Inland Sea; the Andaman Sea with the straits of Malacca and Singapore), in their own shade
   (--other-sea), never in a game.
   Translations: maps/seas/lang/<code>.json.
   ========================================================================== */
(function () {
  var SEA = { MED: 'Mediterranean Sea', BLK: 'Black Sea', BAL: 'Baltic Sea', NTH: 'North Sea', CAR: 'Caribbean Sea',
              GOM: 'Gulf of Mexico', HUD: 'Hudson Bay', GUI: 'Gulf of Guinea', RED: 'Red Sea', PER: 'Persian Gulf/Arabian Gulf',
              ARB: 'Arabian Sea', BEN: 'Bay of Bengal', SCS: 'South China Sea', ECS: 'East China Sea', JPN: 'Sea of Japan/East Sea',
              PHI: 'Philippine Sea', BER: 'Bering Sea', OKH: 'Sea of Okhotsk', COR: 'Coral Sea', TAS: 'Tasman Sea' };
  var OCEAN = { ATL: 'Atlantic Ocean', PAC: 'Pacific Ocean', IND: 'Indian Ocean', ARC: 'Arctic Ocean',
                SOU_A: 'Southern Ocean', SOU_I: 'Southern Ocean', SOU_P: 'Southern Ocean' }, OTHER = ['OTH_PAC', 'OTH_IND'];
  function model(seas, oceans) {
    var m = {}, k;
    for (k in OCEAN) m[k] = oceans ? OCEAN[k] : '';
    for (k in SEA) m[k] = seas.indexOf(k) >= 0 ? SEA[k] : '';
    OTHER.forEach(function (o) { m[o] = ''; });
    return m;
  }
  var ATL = ['MED', 'BLK', 'BAL', 'NTH', 'CAR', 'GOM', 'HUD', 'GUI'], IND = ['RED', 'PER', 'ARB', 'BEN'],
      PAC = ['SCS', 'ECS', 'JPN', 'PHI', 'BER', 'OKH', 'COR', 'TAS'];
  function sea(colour, centre, a, b, c) { return { colour: colour, centre: centre, a: a, b: b, c: c }; }

  (window.GeoMapSettings = window.GeoMapSettings || []).push({
    id: 'seas',
    name: 'Seas',
    blurb: 'The 20 major seas of the world, ocean by ocean, on the globe.',
    credit: 'Limits of the seas and oceans: International Hydrographic Organization, Limits of Oceans and Seas (1953), digitized by Rainer Sieger, PANGAEA (CC BY 3.0). Land: Natural Earth (public domain). Drawn on a globe with d3-geo. Some seas include the smaller seas next to them: each sea\'s "Its ocean" says which.',
    menu_style: 'boxes',
    learn_first: true,
    default_model: 'atlantic',
    rotate: [20, -30],
    skip: true,
    learn: {
      heading: 'Choose the seas',
      intro: 'A sea is a part of an ocean, often partly closed in by land. Learn the major seas of one ocean at a time, or all of them with the oceans. Other seas closed off from the ocean, like the Yellow Sea, are shaded in another blue: they are not in the games.',
      headings: { a: 'Where it is', b: 'About it', c: 'Its ocean' }
    },
    groups: {
      'Atlantic Ocean': { colour: '#2fa39b', centre: [-30, 10], a: 'Between the Americas, Europe, and Africa.', b: 'The second largest ocean.', c: 'The seas of the Atlantic are the first box.' },
      'Pacific Ocean': { colour: '#3f7fd0', centre: [-160, 0], a: 'Between Asia, Oceania, and the Americas.', b: 'The largest and deepest ocean.', c: 'The seas of the Pacific are the second box.' },
      'Indian Ocean': { colour: '#7a6fd0', centre: [75, -15], a: 'Between Africa, Asia, and Australia.', b: 'The warmest ocean.', c: 'The seas of the Indian Ocean are the third box.' },
      'Arctic Ocean': { colour: '#9cd0e6', centre: [0, 80], a: 'Around the North Pole.', b: 'The smallest ocean, covered by sea ice much of the year.', c: 'None of its seas are among the 20 major seas.' },
      'Southern Ocean': { colour: '#5fa9c4', centre: [30, -65], a: 'Around Antarctica.', b: 'Home of the strongest current on Earth.', c: 'None of its seas are among the 20 major seas.' },
      'Mediterranean Sea': sea('#e07a5f', [18, 37], 'Between Europe, Africa, and Asia, joined to the ocean by the narrow Strait of Gibraltar.',
        'Its name means "in the middle of the land". Its shores were home to ancient Egypt, Greece, and Rome.',
        'The Atlantic. This map includes its smaller seas, like the Adriatic and the Aegean, and the Sea of Marmara.'),
      'Black Sea': sea('#5b5f73', [34, 43], 'Between Europe and Asia, joined to the Mediterranean by the Bosporus at Istanbul.',
        'Below about 150 m its water has almost no oxygen, so old shipwrecks stay well preserved.',
        'The Atlantic, through the Mediterranean. The Sea of Azov is drawn with it.'),
      'Baltic Sea': sea('#d9a23c', [19, 58], 'In northern Europe, between Scandinavia, Finland, the Baltic states, Poland, and Germany.',
        'Its water is brackish: much less salty than the ocean, because so many rivers flow into it.',
        'The Atlantic, through the straits of Denmark and the North Sea.'),
      'North Sea': sea('#8c6bb1', [3, 56], 'Between Great Britain, Norway, Denmark, Germany, the Netherlands, Belgium, and France.',
        'Shallow and stormy, rich in fish, oil, and gas, and lined with wind farms.', 'The Atlantic. The Skagerrak, between Norway and Denmark, is drawn with it.'),
      'Caribbean Sea': sea('#2a9d8f', [-75, 15], 'Between Central America, South America, and the islands of the Caribbean.',
        'Warm and clear, with coral reefs. Hurricanes cross it from June to November.', 'The Atlantic. The Panama Canal joins it to the Pacific.'),
      'Gulf of Mexico': sea('#c0477a', [-90, 25], 'Between the United States, Mexico, and Cuba.',
        'A large, nearly enclosed basin. The Mississippi flows into it, and many oil platforms stand in it.',
        'The Atlantic, through the Florida Straits and the Yucatán Channel. Since 2025 the United States government calls it the Gulf of America.'),
      'Hudson Bay': sea('#7fb069', [-85, 59], 'A huge inland sea in northern Canada.',
        'Frozen for about half the year: polar bears hunt seals on its ice.',
        'Counted with the Atlantic here, which it opens to through Hudson Strait. Some count it with the Arctic Ocean.'),
      'Gulf of Guinea': sea('#e9c46a', [3, 2], 'Off West Africa, where the Equator and the Prime Meridian cross.',
        'Rivers such as the Niger and the Volta flow into it, and it has oil and rich fishing grounds.',
        'The Atlantic. Sierra Leone\'s coast is a little to the north-west of it.'),
      'Red Sea': sea('#d14f4f', [38, 21], 'Between Africa and the Arabian Peninsula.',
        'One of the saltiest seas, with coral reefs. The Suez Canal joins it to the Mediterranean.',
        'The Indian Ocean, through the strait of Bab-el-Mandeb. The Gulf of Suez and the Gulf of Aqaba, at its north end, are drawn with it.'),
      'Persian Gulf/Arabian Gulf': sea('#e8b65c', [51, 27], 'Between the Arabian Peninsula and Iran.',
        'Shallow and warm. Much of the world\'s oil is shipped out of it through the Strait of Hormuz.',
        'The Indian Ocean. Iran and most of the world call it the Persian Gulf; the Arab countries on its shores call it the Arabian Gulf.'),
      'Arabian Sea': sea('#4fb8d6', [64, 15], 'Between the Arabian Peninsula, Pakistan, and India.',
        'Its monsoon winds change direction with the seasons, which traders have used for sailing for thousands of years.',
        'The Indian Ocean. The Gulf of Oman and the Gulf of Aden, its two arms, are drawn with it.'),
      'Bay of Bengal': sea('#9b7bd4', [88, 15], 'Between India, Bangladesh, Myanmar, and Sri Lanka.',
        'The largest bay in the world. The Ganges and the Brahmaputra flow into it through the largest river delta in the world.',
        'The Indian Ocean.'),
      'South China Sea': sea('#e07a5f', [114, 12], 'Between China, Vietnam, the Philippines, Malaysia, and Borneo.',
        'One of the busiest shipping routes in the world. Several countries claim its islands and waters.',
        'The Pacific. The Gulf of Thailand, the Gulf of Tonkin, and the Natuna Sea are drawn with it. The Philippines calls its eastern part the West Philippine Sea, and Vietnam calls it the East Sea.'),
      'East China Sea': sea('#d9a23c', [126, 29], 'Between China, Korea, the southern islands of Japan, and Taiwan.',
        'Shallow, over a wide continental shelf. The Yangtze flows into it near Shanghai.', 'The Pacific. The Taiwan Strait is drawn with it.'),
      'Sea of Japan/East Sea': sea('#8c6bb1', [135, 40], 'Between Japan, Korea, and Russia.',
        'Almost closed in, joined to the ocean only by narrow straits.',
        'The Pacific. Japan and most of the world call it the Sea of Japan; Korea calls it the East Sea. The Strait of Tartary, in its north, is drawn with it.'),
      'Philippine Sea': sea('#2a9d8f', [133, 20], 'East of the Philippines and Taiwan, and south of Japan.',
        'It lies over the Philippine Sea Plate. The Mariana Trench, the deepest place in the ocean, is at its eastern edge.',
        'The Pacific.'),
      'Bering Sea': sea('#7fb069', [-178, 58], 'Between the far east of Russia and Alaska, north of the Aleutian Islands.',
        'Rich in fish. The Bering Strait at its north joins it to the Arctic Ocean, between Asia and North America.',
        'The Pacific. The Gulf of Anadyr is drawn with it.'),
      'Sea of Okhotsk': sea('#c0477a', [149, 53], 'Between the far east of Russia, Kamchatka, the Kuril Islands, and Hokkaido.',
        'Much of it freezes in winter: its sea ice reaches further south than any other in the northern hemisphere.',
        'The Pacific.'),
      'Coral Sea': sea('#e9c46a', [155, -17], 'Off north-east Australia, west of Vanuatu and New Caledonia.',
        'Home of the Great Barrier Reef, the largest system of coral reefs in the world.', 'The Pacific.'),
      'Tasman Sea': sea('#d14f4f', [160, -38], 'Between Australia and New Zealand.',
        'Australians and New Zealanders call it "the ditch". It lies over part of Zealandia, the sunken continent.',
        'The Pacific. Bass Strait, between Australia and Tasmania, is drawn with it.')
    },
    models: [
      { id: 'atlantic', board: 'seas_atlantic', goal: 80, centre: [-25, 35], title: 'Atlantic seas', short: 'Atlantic seas',
        add: 'The seas of the Atlantic', m: model(ATL, false),
        a: 'Eight seas of the Atlantic Ocean: the Mediterranean, Black, Baltic, and North Seas, the Caribbean Sea, the Gulf of Mexico, Hudson Bay, and the Gulf of Guinea.',
        b: 'Many of them are nearly closed in by land, joined to the ocean by narrow straits.',
        c: 'The Atlantic Ocean.' },
      { id: 'pacific', board: 'seas_pacific', goal: 80, centre: [150, 25], title: 'Pacific seas', short: 'Pacific seas',
        add: 'The seas of the Pacific', m: model(PAC, false),
        a: 'Eight seas of the Pacific Ocean: the South China, East China, Japan, Philippine, Bering, Okhotsk, Coral, and Tasman Seas.',
        b: 'All of them lie along the western side of the Pacific, between the open ocean and the coasts and islands of Asia and Oceania.',
        c: 'The Pacific Ocean.' },
      { id: 'indian', board: 'seas_indian', goal: 100, centre: [65, 15], title: 'Indian seas', short: 'Indian seas',
        add: 'The seas of the Indian Ocean', m: model(IND, false),
        a: 'Four seas of the northern Indian Ocean: the Red Sea, the Persian Gulf, the Arabian Sea, and the Bay of Bengal.',
        b: 'The routes of the monsoon trade between Africa, Arabia, India, and Southeast Asia.',
        c: 'The Indian Ocean.' },
      { id: 'all', board: 'seas_all', goal: 80, centre: [40, 20], title: 'All oceans and major seas', short: 'all oceans and major seas',
        add: 'The oceans and the major seas', m: model(ATL.concat(IND, PAC), true),
        a: 'The five oceans and the 20 major seas together.',
        b: 'Each sea is a part of its ocean: here the ocean is the open water around its seas.',
        c: 'Every ocean.' }
    ]
  });
})();
