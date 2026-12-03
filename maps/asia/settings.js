/* ==========================================================================
   MAP SETTINGS: Asia   (hand-edited - the map SHAPES are the World map's: maps/world/shapes.js)
   --------------------------------------------------------------------------
   Windows on the World map, like the Africa maps (see maps/africa/settings.js for how windows work: in_game, scope,
   insets, view_pad). Settings that are specific to these maps:
     view          [west, south, east, north] in degrees: the box the map shows, set by hand instead of the box around
                   the places in the game. The two whole-Asia maps use it to cut Russia off at 62 deg N and 150 deg E
                   (northern Siberia, Kamchatka and Chukotka would otherwise fill most of the map: the World map's
                   projection stretches land more the further north it is), and North and Central Asia at 62 deg N and
                   92 deg E, a little past Kazakhstan (some of Mongolia shows), so Russia doesn't fill it. The whole-Asia maps
                   reach 13.5 deg S for Christmas Island and the Cocos (Keeling) Islands, and 26 deg E for Russia's and
                   Türkiye's western borders (so most of Egypt shows too).
     variants      the seven maps of the Asia package (edugame.json lists each, with "scope": 'un' or 'all'). The
                   regional maps have UN countries only (and Palestine), as on the Africa maps:
                     North and Central Asia: the countries of ESCAP's North and Central Asia (the UN Economic and Social
                       Commission for Asia and the Pacific): Russia, the Caucasus and the five Central Asian countries,
                       which share their recent Soviet history.
                     East Asia: UN M49's Eastern Asia (China, Japan, Mongolia and the two Koreas).
                     Southeast Asia: ASEAN's 11 members (Timor-Leste joined in October 2025), the same as M49's.
                     South Asia: SAARC's 8 members (Afghanistan in, Iran not).
                     West Asia (the Middle East): M49's Western Asia without the Caucasus, plus Iran and Egypt.
                   (translations: maps/asia/lang/<code>.json)
   Places in two continents: Russia, Türkiye and Kazakhstan (Asia and Europe), Georgia, Azerbaijan and Armenia (between
   them: in Asia by the main ridge of the Caucasus, often counted in Europe), Cyprus and Northern Cyprus (in Asia, often
   counted in Europe), Egypt (Africa and Asia: Sinai) and Indonesia (Asia and Oceania: Western New Guinea). Each is on
   these maps and its note says so. They can be on the Europe, Africa or Oceania maps too. Christmas Island and the
   Cocos (Keeling) Islands (Australian, but on the Asian side of the Wallace Line) are on the Asia "all" map, and so are
   the Golan Heights, the Andaman and Nicobar Islands and the Ogasawara/Bonin Islands (Japan's: also on the Oceania
   maps, as is Timor-Leste). The "all" map also has Kashmir (one place: India's, Pakistan's, and China's parts), the
   autonomous regions (the Kurdistan Region, Karakalpakstan, Bangsamoro), Sakhalin and the Kuril Islands, and the
   islands Hainan, Jeju, Lakshadweep, and the Socotra Archipelago (docs/PLACES.md has the rules).
   Region settings: every place of any of the seven maps, with its capital, info and flag: the World map's
   (maps/world/settings.js), with the notes about continents added. The flags are the World map's (maps/world/flags/),
   so the package lists each one it uses.
   ========================================================================== */
(window.GeoMapSettings = window.GeoMapSettings || []).push({
  id: 'asia',
  name: 'Asia',
  blurb: 'Find the countries of Asia',
  credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Regions: ESCAP\'s North and Central Asia, ASEAN, SAARC, and the UN\'s M49. Small countries and islands are marked with circles.',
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

  merge: { 'Abkhazia': 'Georgia', 'South Ossetia': 'Georgia', 'Transnistria': 'Moldova' },
  variants: {
    asia_north_central: {
      name: 'North and Central Asia',
      blurb: 'Find the 9 countries of North and Central Asia',
      orientation: 'horizontal',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Regions: ESCAP\'s North and Central Asia, ASEAN, SAARC, and the UN\'s M49. Small countries and islands are marked with circles. Russia is cut off in the north and east.',
      view: [26, 30, 92, 62],
      in_game: [
        'Armenia', 'Azerbaijan', 'Georgia', 'Kazakhstan', 'Kyrgyzstan', 'Russia', 'Tajikistan', 'Turkmenistan',
        'Uzbekistan'
      ]
    },
    asia_east: {
      name: 'East Asia',
      blurb: 'Find the 5 countries of East Asia',
      orientation: 'horizontal',
      in_game: [
        'China', 'Japan', 'Mongolia', 'North Korea', 'South Korea'
      ]
    },
    asia_southeast: {
      name: 'Southeast Asia',
      blurb: 'Find the 11 countries of Southeast Asia',
      orientation: 'horizontal',
      in_game: [
        'Brunei', 'Cambodia', 'Indonesia', 'Laos', 'Malaysia', 'Myanmar', 'Philippines', 'Singapore', 'Thailand',
        'Timor-Leste', 'Vietnam'
      ]
    },
    asia_south: {
      name: 'South Asia',
      blurb: 'Find the 8 countries of South Asia',
      orientation: 'vertical',
      in_game: [
        'Afghanistan', 'Bangladesh', 'Bhutan', 'India', 'Maldives', 'Nepal', 'Pakistan', 'Sri Lanka'
      ]
    },
    asia_west: {
      name: 'West Asia',
      blurb: 'Find the 17 countries of West Asia (the Middle East)',
      orientation: 'horizontal',
      in_game: [
        'Bahrain', 'Cyprus', 'Egypt', 'Iran', 'Iraq', 'Israel', 'Jordan', 'Kuwait', 'Lebanon', 'Oman', 'Palestine',
        'Qatar', 'Saudi Arabia', 'Syria', 'Türkiye', 'United Arab Emirates', 'Yemen'
      ]
    },
    asia: {
      name: 'Asia: UN countries',
      blurb: 'Find the 50 countries of Asia (49 UN members and Palestine)',
      orientation: 'horizontal',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Regions: ESCAP\'s North and Central Asia, ASEAN, SAARC, and the UN\'s M49. Small countries and islands are marked with circles. Russia is cut off in the north and east.',
      view: [26, -13.5, 150, 62],
      in_game: [
        'Afghanistan', 'Armenia', 'Azerbaijan', 'Bahrain', 'Bangladesh', 'Bhutan', 'Brunei', 'Cambodia', 'China',
        'Cyprus', 'Egypt', 'Georgia', 'India', 'Indonesia', 'Iran', 'Iraq', 'Israel', 'Japan', 'Jordan',
        'Kazakhstan', 'Kuwait', 'Kyrgyzstan', 'Laos', 'Lebanon', 'Malaysia', 'Maldives', 'Mongolia', 'Myanmar',
        'Nepal', 'North Korea', 'Oman', 'Pakistan', 'Palestine', 'Philippines', 'Qatar', 'Russia', 'Saudi Arabia',
        'Singapore', 'South Korea', 'Sri Lanka', 'Syria', 'Tajikistan', 'Thailand', 'Timor-Leste', 'Turkmenistan',
        'Türkiye', 'United Arab Emirates', 'Uzbekistan', 'Vietnam', 'Yemen'
      ]
    },
    asia_all: {
      name: 'Asia: all countries and territories',
      blurb: 'Find every country and territory of Asia',
      orientation: 'horizontal',
      credit: 'Boundaries and capitals: Natural Earth (public domain, naturalearthdata.com), as on the World map. Borders follow Natural Earth\'s de facto lines. Regions: ESCAP\'s North and Central Asia, ASEAN, SAARC, and the UN\'s M49. Small countries and islands are marked with circles. Russia is cut off in the north and east.',
      view: [26, -13.5, 150, 62],
      in_game: [
        'Abkhazia', 'Afghanistan', 'Andaman and Nicobar Islands', 'Armenia', 'Azerbaijan', 'Bahrain', 'Bangladesh',
        'Bangsamoro', 'Bhutan', 'Brunei', 'Cambodia', 'China', 'Christmas Island', 'Cocos (Keeling) Islands', 'Cyprus',
        'Egypt', 'Georgia', 'Golan Heights', 'Hainan', 'Hong Kong', 'India', 'Indonesia', 'Iran', 'Iraq', 'Israel',
        'Japan', 'Jeju', 'Jordan', 'Karakalpakstan', 'Kashmir', 'Kazakhstan', 'Kurdistan Region', 'Kuwait',
        'Kyrgyzstan', 'Lakshadweep', 'Laos', 'Lebanon', 'Macau', 'Malaysia', 'Maldives', 'Mongolia', 'Myanmar',
        'Nakhchivan', 'Nepal', 'North Korea', 'Northern Cyprus', 'Ogasawara/Bonin Islands', 'Okinawa Islands', 'Oman',
        'Pakistan', 'Palestine', 'Philippines', 'Qatar', 'Russia', 'Sakhalin and the Kuril Islands', 'Saudi Arabia',
        'Singapore', 'Socotra Archipelago', 'South Korea', 'South Ossetia', 'Sri Lanka', 'Syria', 'Taiwan',
        'Tajikistan', 'Thailand', 'Timor-Leste', 'Türkiye', 'Turkmenistan', 'United Arab Emirates', 'Uzbekistan',
        'Vietnam', 'Yemen'
      ]
    }
  },

  regions: {
    'Jeju': {
      info: 'An island province of South Korea, south of the Korean Peninsula, with Hallasan, the country\'s highest mountain. It has a special self-governing status.',
      flag: ''
    },
    'Hainan': {
      info: 'An island province of China in the South China Sea: China\'s most southern province.',
      flag: ''
    },
    'Lakshadweep': {
      info: 'India\'s smallest union territory: coral islands in the Arabian Sea, off the south-west coast of India.',
      flag: ''
    },
    'Socotra Archipelago': {
      info: 'Islands of Yemen in the Arabian Sea, off the Horn of Africa. Many of its plants and animals live nowhere else, like the dragon\'s blood tree.',
      flag: ''
    },
    'Bangsamoro': {
      info: 'The Bangsamoro Autonomous Region in Muslim Mindanao, in the south of the Philippines, set up in 2019 after a peace agreement with the Moro Islamic Liberation Front. It elected its first parliament in September 2026. Its capital is Cotabato City. Sulu left the region in 2024 after a Supreme Court ruling.',
      flag: 'maps/world/flags/ph-14.svg'
    },
    'Karakalpakstan': {
      info: 'An autonomous republic in western Uzbekistan, home of the Karakalpak people, with its own parliament and constitution. Its capital is Nukus, and its land reaches the shrinking Aral Sea.',
      flag: 'maps/world/flags/uz-qr.svg'
    },
    'Kurdistan Region': {
      info: 'The autonomous region of Iraq\'s Kurds, with its own parliament and president, recognised in Iraq\'s constitution of 2005. Its capital is Erbil. Kirkuk and other areas that both the Kurdistan Region and Iraq\'s government claim are not part of it here.',
      flag: 'maps/world/flags/iq-kr.svg'
    },
    'Kashmir': {
      info: 'A region in the Himalayas and the Karakoram that India, Pakistan, and China claim, in whole or in part. India holds the largest part, in the south and east (Jammu and Kashmir, and Ladakh), Pakistan the north-west (Azad Kashmir and Gilgit-Baltistan), and China the far east (Aksai Chin) and a valley in the north (the Shaksgam Valley). On the maps of UN countries, each part is with the country that holds it.',
      flag: ''
    },
    'Abkhazia': {
      capital: { name: 'Sukhumi', lat: 43.02, lon: 41.02, info: '' },
      info: 'On the Black Sea coast, part of Georgia. It broke away after a war in 1992-1993 and governs itself with Russia\'s support. Russia and a few other countries have recognised it as independent since 2008; most countries count it as part of Georgia. Like Georgia, it is usually counted in Asia, and often in Europe too.',
      claimed_by: ['Georgia'],
      flag: 'maps/world/flags/abkhazia.svg'
    },
    'Afghanistan': {
      capital: { name: 'Kabul', lat: 34.5186, lon: 69.1813, info: '' },
      info: '',
      flag: 'maps/world/flags/af.svg'
    },
    'Armenia': {
      capital: { name: 'Yerevan', lat: 40.1831, lon: 44.5116, info: '' },
      info: 'All of Armenia lies south of the Caucasus mountains, so it is in Asia, but it is a member of the Council of Europe and is often counted in Europe too.',
      flag: 'maps/world/flags/am.svg'
    },
    'Azerbaijan': {
      capital: { name: 'Baku', lat: 40.3972, lon: 49.8603, info: '' },
      info: 'Azerbaijan is between Europe and Asia. Most of it lies south of the main ridge of the Caucasus mountains, which is often taken as the line between them, so it is usually counted in Asia; a little of the north lies beyond it. It is a member of the Council of Europe and is often counted in Europe too. Nakhchivan is a separate place on the maps of all countries and territories.',
      flag: 'maps/world/flags/az.svg'
    },
    'Bahrain': {
      capital: { name: 'Manama', lat: 26.2361, lon: 50.5831, info: '', nudge: [27.136, 49.983] },
      info: '',
      flag: 'maps/world/flags/bh.svg'
    },
    'Bangladesh': {
      capital: { name: 'Dhaka', lat: 23.725, lon: 90.4066, info: '' },
      info: 'Formerly East Pakistan (until 1971).',
      flag: 'maps/world/flags/bd.svg'
    },
    'Bhutan': {
      capital: { name: 'Thimphu', lat: 27.473, lon: 89.639, info: '' },
      info: '',
      flag: 'maps/world/flags/bt.svg'
    },
    'Brunei': {
      capital: { name: 'Bandar Seri Begawan', lat: 4.8833, lon: 114.9333, info: '' },
      info: '',
      flag: 'maps/world/flags/bn.svg'
    },
    'Cambodia': {
      capital: { name: 'Phnom Penh', lat: 11.552, lon: 104.9147, info: '' },
      info: 'Called Kampuchea from 1975 to 1989.',
      flag: 'maps/world/flags/kh.svg'
    },
    'China': {
      capital: { name: 'Beijing', lat: 39.9017, lon: 116.3942, info: '' },
      info: 'Hong Kong, Macau, and Hainan are separate places on the maps of all countries and territories. There, Kashmir is one place, with the parts that India, Pakistan, and China hold. Tibet, in the south-west, is one of China\'s five autonomous regions.',
      flag: 'maps/world/flags/cn.svg'
    },
    'Christmas Island': {
      info: 'An Australian territory in the Indian Ocean, south of Java. It is on the Asian side of the Wallace Line (between Bali and Lombok), so it is on the Asia maps, though it is often listed with Australia in Oceania.',
      flag: 'maps/world/flags/cx.svg'
    },
    'Cocos (Keeling) Islands': {
      info: 'An Australian territory in the Indian Ocean, south-west of Sumatra. It is on the Asian side of the Wallace Line (between Bali and Lombok), so it is on the Asia maps, though it is often listed with Australia in Oceania.',
      flag: 'maps/world/flags/cc.svg'
    },
    'Cyprus': {
      capital: { name: 'Nicosia', lat: 35.1667, lon: 33.3666, info: '', nudge: [34.97, 33.37] },
      info: 'The island of Cyprus is in Asia, south of Türkiye, but Cyprus is a member of the European Union and is usually counted in Europe too.',
      flag: 'maps/world/flags/cy.svg'
    },
    'Egypt': {
      capital: { name: 'Cairo', lat: 30.0519, lon: 31.248, info: '' },
      info: 'Cairo is the capital. A planned New Capital is being built to the east of Cairo, and much of the government has moved there. Egypt is in both Africa and Asia: most of it is in Africa, but the Sinai Peninsula, east of the Suez Canal, is in Asia.',
      flag: 'maps/world/flags/eg.svg'
    },
    'Georgia': {
      capital: { name: 'Tbilisi', lat: 41.727, lon: 44.7888, info: '' },
      info: 'Georgia is between Europe and Asia. Most of it lies south of the main ridge of the Caucasus mountains, which is often taken as the line between them, so it is usually counted in Asia; a little lies north of it. It is a member of the Council of Europe and is often counted in Europe too. On the maps of UN countries, Abkhazia and South Ossetia are part of Georgia; on the maps of all countries and territories they are separate places.',
      flag: 'maps/world/flags/ge.svg'
    },
    'Hong Kong': {
      info: '',
      flag: 'maps/world/flags/hk.svg'
    },
    'India': {
      capital: { name: 'New Delhi', lat: 28.6, lon: 77.2, info: '' },
      info: 'The Andaman and Nicobar Islands and Lakshadweep are separate places on the maps of all countries and territories. There, Kashmir is one place, with the parts that India, Pakistan, and China hold.',
      flag: 'maps/world/flags/in.svg'
    },
    'Indonesia': {
      capital: { name: 'Jakarta', lat: -6.1725, lon: 106.8275, info: '' },
      info: 'Jakarta is the capital. A new capital, Nusantara, is being built on Borneo; the move is planned but hasn\'t happened yet. Indonesia is in both Asia and Oceania: Western New Guinea (its Papua provinces), on the island of New Guinea, is usually counted as part of Oceania.',
      flag: 'maps/world/flags/id.svg'
    },
    'Iran': {
      capital: { name: 'Tehran', lat: 35.6739, lon: 51.4224, info: '' },
      info: 'Called Persia in English until 1935. Tehran is the capital; the government has proposed moving it to the Makran coast in the south, but no move has begun.',
      flag: 'maps/world/flags/ir.svg'
    },
    'Iraq': {
      capital: { name: 'Baghdad', lat: 33.3406, lon: 44.3919, info: '' },
      info: 'The Kurdistan Region is a separate place on the maps of all countries and territories. Kirkuk and some other areas are claimed by both the Kurdistan Region and Iraq\'s government; on these maps they are part of Iraq.',
      flag: 'maps/world/flags/iq.svg'
    },
    'Israel': {
      capital: { name: 'West Jerusalem', lat: 31.7767, lon: 35.2059, info: '', nudge: [31.5, 34.9] },
      info: 'Israel considers all of Jerusalem its capital; its government and parliament sit in West Jerusalem. Israel has occupied East Jerusalem since 1967, and its annexation of it is not recognised internationally; most countries keep their embassies in Tel Aviv. The Golan Heights, which Israel holds and Syria claims, are a separate place on the maps of all countries and territories.',
      flag: 'maps/world/flags/il.svg'
    },
    'Japan': {
      capital: { name: 'Tokyo', lat: 35.687, lon: 139.7495, info: '' },
      info: 'The Okinawa Islands are a separate place on the maps of all countries and territories. The Ogasawara (Bonin) Islands are a separate place on the maps of all countries and territories, and on the Oceania maps. Japan claims the four southern Kuril Islands (its Northern Territories), which Russia holds.',
      flag: 'maps/world/flags/jp.svg'
    },
    'Jordan': {
      capital: { name: 'Amman', lat: 31.952, lon: 35.9314, info: '' },
      info: '',
      flag: 'maps/world/flags/jo.svg'
    },
    'Kazakhstan': {
      capital: { name: 'Astana', lat: 51.1694, lon: 71.4491, info: '' },
      info: 'Astana has been the capital since 1997 (before that it was Almaty); it was called Nur-Sultan from 2019 to 2022. Kazakhstan is in both Asia and Europe: a small part, west of the Ural River, is counted as Europe.',
      flag: 'maps/world/flags/kz.svg'
    },
    'Kuwait': {
      capital: { name: 'Kuwait City', lat: 29.3717, lon: 47.9764, info: '' },
      info: '',
      flag: 'maps/world/flags/kw.svg'
    },
    'Kyrgyzstan': {
      capital: { name: 'Bishkek', lat: 42.875, lon: 74.5833, info: '' },
      info: 'Formerly called Kirghizia (until 1991).',
      flag: 'maps/world/flags/kg.svg'
    },
    'Laos': {
      capital: { name: 'Vientiane', lat: 17.9667, lon: 102.6, info: '' },
      info: '',
      flag: 'maps/world/flags/la.svg'
    },
    'Lebanon': {
      capital: { name: 'Beirut', lat: 33.8739, lon: 35.5078, info: '' },
      info: '',
      flag: 'maps/world/flags/lb.svg'
    },
    'Macau': {
      info: '',
      flag: 'maps/world/flags/mo.svg'
    },
    'Malaysia': {
      capital: { name: 'Kuala Lumpur', lat: 3.1398, lon: 101.6887, info: '' },
      info: 'Kuala Lumpur is the capital; most of the government has moved to Putrajaya, nearby.',
      flag: 'maps/world/flags/my.svg'
    },
    'Maldives': {
      capital: { name: 'Malé', lat: 4.172, lon: 73.5089, info: '' },
      info: '',
      flag: 'maps/world/flags/mv.svg'
    },
    'Mongolia': {
      capital: { name: 'Ulaanbaatar', lat: 47.9186, lon: 106.9147, info: '' },
      info: '',
      flag: 'maps/world/flags/mn.svg'
    },
    'Myanmar': {
      capital: { name: 'Naypyidaw', lat: 19.745, lon: 96.1297, info: '' },
      info: 'Formerly called Burma (the name changed in 1989, and some countries still use it). Naypyidaw has been the capital since 2005; before that it was Yangon (Rangoon), the largest city.',
      flag: 'maps/world/flags/mm.svg'
    },
    'Nakhchivan': {
      info: 'An exclave of Azerbaijan: an autonomous republic, cut off from the rest of the country by Armenia. It has no official flag of its own. Like Azerbaijan, it is usually counted in Asia, and often in Europe too.',
      flag: ''
    },
    'Nepal': {
      capital: { name: 'Kathmandu', lat: 27.7186, lon: 85.3147, info: '' },
      info: '',
      flag: 'maps/world/flags/np.svg'
    },
    'North Korea': {
      capital: { name: 'Pyongyang', lat: 39.0214, lon: 125.7527, info: '' },
      info: '',
      flag: 'maps/world/flags/kp.svg'
    },
    'Northern Cyprus': {
      capital: { name: 'North Nicosia', lat: 35.1856, lon: 33.3823, info: '', nudge: [35.3, 33.55] },
      info: 'The north of the island of Cyprus, which declared itself independent in 1983. Only Türkiye recognises it, and Cyprus claims it. The island of Cyprus is in Asia, south of Türkiye, but it is usually counted in Europe too.',
      claimed_by: ['Cyprus'],
      flag: 'maps/world/flags/northern-cyprus.svg'
    },
    'Okinawa Islands': {
      info: '',
      flag: 'maps/world/flags/jp-47.svg'
    },
    'Oman': {
      capital: { name: 'Muscat', lat: 23.5852, lon: 58.3783, info: '' },
      info: '',
      flag: 'maps/world/flags/om.svg'
    },
    'Pakistan': {
      capital: { name: 'Islamabad', lat: 33.6894, lon: 73.0806, info: '' },
      info: 'On the maps of all countries and territories, Kashmir is one place, with the parts that India, Pakistan, and China hold.',
      flag: 'maps/world/flags/pk.svg'
    },
    'Palestine': {
      capital: { name: 'Ramallah', lat: 31.9038, lon: 35.2034, info: '', nudge: [32.1, 35.25] },
      info: 'Palestine declares East Jerusalem its capital; the Palestinian Authority\'s government works in Ramallah.',
      flag: 'maps/world/flags/ps.svg'
    },
    'Philippines': {
      capital: { name: 'Manila', lat: 14.6061, lon: 120.9803, info: '' },
      info: 'Bangsamoro is a separate place on the maps of all countries and territories.',
      flag: 'maps/world/flags/ph.svg'
    },
    'Qatar': {
      capital: { name: 'Doha', lat: 25.2866, lon: 51.533, info: '', nudge: [24.387, 52.433] },
      info: '',
      flag: 'maps/world/flags/qa.svg'
    },
    'Russia': {
      capital: { name: 'Moscow', lat: 55.7541, lon: 37.6136, info: '' },
      info: 'Russia is in both Europe and Asia. Its Asian part, Siberia, east of the Ural Mountains, is about three-quarters of its land, but most Russians live in its European part, west of the Urals, where Moscow is. This map is cut off in the north and east, so northern Siberia, Kamchatka, and Chukotka don\'t show. Kaliningrad, and Sakhalin and the Kuril Islands, are separate places on the maps of all countries and territories.',
      flag: 'maps/world/flags/ru.svg'
    },
    'Sakhalin and the Kuril Islands': {
      info: 'Russia\'s Sakhalin Oblast: the island of Sakhalin and the Kuril Islands, a chain that runs to Japan\'s Hokkaido. Japan claims the four southern Kurils (its Northern Territories), which the Soviet Union took in 1945. The flag is the Sakhalin Oblast\'s.',
      flag: 'maps/world/flags/ru-sak.svg'
    },
    'Saudi Arabia': {
      capital: { name: 'Riyadh', lat: 24.6345, lon: 46.7205, info: '' },
      info: '',
      flag: 'maps/world/flags/sa.svg'
    },
    'Singapore': {
      capital: { name: 'Singapore', lat: 1.295, lon: 103.8539, info: '' },
      info: '',
      flag: 'maps/world/flags/sg.svg'
    },
    'South Korea': {
      capital: { name: 'Seoul', lat: 37.5683, lon: 126.9978, info: '' },
      info: 'Seoul is the capital. Many government ministries have moved to Sejong, a city built to be the administrative capital. Jeju is a separate place on the maps of all countries and territories.',
      flag: 'maps/world/flags/kr.svg'
    },
    'South Ossetia': {
      capital: { name: 'Tskhinvali', lat: 42.2325, lon: 43.975, info: '' },
      info: 'In the Caucasus mountains, part of Georgia. It broke away in 1991-1992 and governs itself with Russia\'s support. Russia and a few other countries have recognised it as independent since 2008; most countries count it as part of Georgia. Like Georgia, it is usually counted in Asia, and often in Europe too.',
      claimed_by: ['Georgia'],
      flag: 'maps/world/flags/south-ossetia.svg'
    },
    'Sri Lanka': {
      capital: { name: 'Sri Jayawardenepura Kotte', lat: 6.9108, lon: 79.8878, info: '' },
      info: 'Formerly called Ceylon (until 1972). Sri Jayawardenepura Kotte is the official capital, where parliament meets; Colombo, next to it, is the largest city and where most of the government works.',
      flag: 'maps/world/flags/lk.svg'
    },
    'Syria': {
      capital: { name: 'Damascus', lat: 33.502, lon: 36.2981, info: '' },
      info: 'The Golan Heights, which Israel has held since 1967 and Syria claims, are grey on the maps of UN countries and a separate place on the maps of all countries and territories.',
      flag: 'maps/world/flags/sy.svg'
    },
    'Taiwan': {
      capital: { name: 'Taipei', lat: 25.0358, lon: 121.5683, info: '' },
      info: 'Governed by the Republic of China since 1949. The People\'s Republic of China claims it.',
      claimed_by: ['China'],
      flag: 'maps/world/flags/tw.svg'
    },
    'Tajikistan': {
      capital: { name: 'Dushanbe', lat: 38.56, lon: 68.7739, info: '' },
      info: '',
      flag: 'maps/world/flags/tj.svg'
    },
    'Thailand': {
      capital: { name: 'Bangkok', lat: 13.7519, lon: 100.5147, info: '' },
      info: 'Formerly called Siam (until 1939).',
      flag: 'maps/world/flags/th.svg'
    },
    'Timor-Leste': {
      capital: { name: 'Dili', lat: -8.5594, lon: 125.5795, info: '' },
      info: 'Also known as East Timor. It lies close to Australia and is on the Oceania maps too.',
      flag: 'maps/world/flags/tl.svg'
    },
    'Turkmenistan': {
      capital: { name: 'Ashgabat', lat: 37.95, lon: 58.3833, info: '' },
      info: '',
      flag: 'maps/world/flags/tm.svg'
    },
    'Türkiye': {
      capital: { name: 'Ankara', lat: 39.9292, lon: 32.8624, info: '' },
      info: 'Formerly called Turkey in English: the country asked to be called Türkiye in 2022. Türkiye is in both Asia and Europe. Most of it is Anatolia, in Asia; the small part west of the Bosporus, with part of Istanbul, is in Europe.',
      flag: 'maps/world/flags/tr.svg'
    },
    'United Arab Emirates': {
      capital: { name: 'Abu Dhabi', lat: 24.4667, lon: 54.3666, info: '' },
      info: '',
      flag: 'maps/world/flags/ae.svg'
    },
    'Uzbekistan': {
      capital: { name: 'Tashkent', lat: 41.3038, lon: 69.2688, info: '' },
      info: 'Karakalpakstan is a separate place on the maps of all countries and territories.',
      flag: 'maps/world/flags/uz.svg'
    },
    'Vietnam': {
      capital: { name: 'Hanoi', lat: 21.0353, lon: 105.8481, info: '' },
      info: '',
      flag: 'maps/world/flags/vn.svg'
    },
    'Yemen': {
      capital: { name: 'Sanaa', lat: 15.3567, lon: 44.2046, info: '' },
      info: 'The Socotra Archipelago is a separate place on the maps of all countries and territories.',
      flag: 'maps/world/flags/ye.svg'
    },
    'Golan Heights': {
      info: 'A plateau in the south-west of Syria. Israel captured it in 1967 and applied its own law there in 1981; Syria claims it, and most countries consider it Syrian territory under Israeli occupation. On the maps of UN countries it is grey.',
      claimed_by: ['Israel', 'Syria'],
      flag: ''
    },
    'Andaman and Nicobar Islands': {
      info: 'Islands in the Bay of Bengal, between Myanmar and Indonesia: a union territory of India.',
      flag: ''
    },
    'Ogasawara/Bonin Islands': {
      info: 'Islands of Japan in the Pacific, about 1,000 km south of Tokyo, of which they are a part: the Bonin Islands, the Volcano Islands (with Iwo Jima) and Minami-Torishima. They are on the Oceania maps too (in Micronesia); on the other Asia maps they are part of Japan.',
      flag: 'maps/world/flags/jp-13-ogasawara.svg'
    }
  }
});
