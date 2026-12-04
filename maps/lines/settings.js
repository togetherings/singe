/* ==========================================================================
   MAP SETTINGS: Lines on the globe   (hand-edited; the shapes are made by tools/physical.py: maps/lines/shapes.js)
   --------------------------------------------------------------------------
   A GLOBE MAP shown on the menu as BOXES (menu_style: 'boxes', like the Seas and coasts map): one box per model, each
   with its own board and goal, and a Learn button. maps/continents/settings.js explains the settings. In a model's
   "m", each piece of the shapes file is the place it belongs to, '' (drawn, but not asked about: the lakes and
   rivers around the deltas) or false (not drawn: a layer of another box). A place that is a line (a river) or a
   point (a peak) is drawn and clicked like an area (js/globe.js, tools/physical.py). docs/PHYSICAL_WORLD.md says
   which places are on the map, and why.
   One box (2026-12-04): the Equator, the tropics, the polar circles, the Prime Meridian, the International Date
   Line (Natural Earth's, which bends around island countries), and the two poles (circles).
   Translations: maps/lines/lang/<code>.json.
   ========================================================================== */
(function () {
  var M = { LN_EQU: "Equator", LN_TCN: "Tropic of Cancer", LN_TCP: "Tropic of Capricorn", LN_ARC: "Arctic Circle", LN_ANT: "Antarctic Circle", LN_PRM: "Prime Meridian", LN_IDL: "International Date Line", PO_N: "North Pole", PO_S: "South Pole" };

  (window.GeoMapSettings = window.GeoMapSettings || []).push({
    id: 'lines',
    name: 'Lines on the globe',
    blurb: 'The Equator, the tropics, the polar circles, the Prime Meridian, the Date Line, and the poles.',
    credit: 'The International Date Line and the land: Natural Earth (public domain). Drawn on a globe with d3-geo.',
    menu_style: 'boxes',
    learn_first: true,
    default_model: 'lines',
    rotate: [-20, -20],
    skip: true,
    learn: {
      heading: 'Lines on the globe',
      intro: 'Lines of latitude run east and west, around the globe; lines of longitude (meridians) run from pole to pole. The faint grid shows every 10 degrees.',
      headings: { a: 'Where it is', b: 'About it' }
    },
    groups: {
      "Equator": {"colour": "#e07a5f", "centre": [0, 0], "a": "Halfway between the North and South Poles: latitude 0°.", "b": "It divides the Earth into the Northern and Southern Hemispheres. Days and nights there are about 12 hours long all year."},
      "Tropic of Cancer": {"colour": "#3f7fd0", "centre": [0, 23.4], "a": "About 23.4° north of the Equator.", "b": "The farthest north the sun is ever straight overhead, at noon on the June solstice (about 21 June)."},
      "Tropic of Capricorn": {"colour": "#d9a23c", "centre": [0, -23.4], "a": "About 23.4° south of the Equator.", "b": "The farthest south the sun is ever straight overhead, at noon on the December solstice (about 21 December). Between the two tropics are the tropics."},
      "Arctic Circle": {"colour": "#8c6bb1", "centre": [0, 66.6], "a": "About 66.6° north of the Equator.", "b": "North of it, the sun does not set for at least one day in summer, and does not rise for at least one day in winter."},
      "Antarctic Circle": {"colour": "#2a9d8f", "centre": [0, -66.6], "a": "About 66.6° south of the Equator.", "b": "South of it, the sun does not set for at least one day in summer (December), and does not rise for at least one day in winter (June)."},
      "Prime Meridian": {"colour": "#c0477a", "centre": [0, 30], "a": "Longitude 0°, from the North Pole to the South Pole through Greenwich in London.", "b": "The line from which longitude is measured east and west, agreed in 1884. With the 180° meridian it divides the Eastern and Western Hemispheres."},
      "International Date Line": {"colour": "#7fb069", "centre": [180, 0], "a": "Mostly along the 180° meridian, in the middle of the Pacific.", "b": "Cross it going west and the date moves on a day; going east, it goes back a day. It bends around countries so that each one keeps a single date."},
      "North Pole": {"colour": "#e9c46a", "centre": [0, 90], "a": "The northernmost point of the Earth, in the middle of the Arctic Ocean.", "b": "The Earth turns around the line through the two poles. It lies on floating sea ice, not land."},
      "South Pole": {"colour": "#5b5f73", "centre": [0, -90], "a": "The southernmost point of the Earth, in the middle of Antarctica.", "b": "It lies on about 2,700 m of ice. A research station has stood there since 1956."}
    },
    models: [
      { id: 'lines', board: 'lines', goal: 80, centre: [20, 20], title: 'Lines and poles', short: 'lines and poles',
        add: 'Lines and poles', m: M,
        a: 'Five lines of latitude, two of longitude, and the two poles.',
        b: 'The tropics and the polar circles move very slowly, as the Earth\'s tilt changes: they are drawn here where they are today.' }
    ]
  });
})();
