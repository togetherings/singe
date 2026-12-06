/*
  menu.js - the menu's list of packages (menu.html). EduGame.site() lists the packages in this page's language, in
  edugame.json's order, each with its title, description, address, config and done (its page called
  EduGame.complete()). Each is one button; done ones get a tick, and the first one not done is "Next". Every one stays
  open.

  A package's config can change how it shows here:  "menu": { "wide": true, "count": false, "mark": "★", "group": "countries" }
    wide   take a whole row (like a review after the lessons it covers)
    count  false: not counted in "3 of 8 done"
    mark   what shows in its circle instead of its place in the list
    group  "physical": listed in the second card, "Physical geography", with its own "x of y done" (the globe maps of
           the land and the water: continents, plates, oceans, seas, rivers, mountains ...);
           "countries": in the third card, "Country maps" (the maps of single countries, each with all its maps,
           physical ones too), under a heading for its continent; the others are in the first card (the continents'
           and the World's countries)
    continent  (countries only) the heading it is listed under: "europe", "asia", "africa", "oceania",
           "north_america" or "south_america" (words: menu.continent_<name>), in that order. A continent with one
           set of maps takes a whole row; with two or more, two columns.
    flag   (countries only) the picture in place of the numbered circle: the map's flag, a file of the package
           ("maps/france/flag.svg"). The country maps have no "x of y done" and no numbers.

  SOON: sets of maps still to come, shown greyed (not buttons) after the package named in "after", like
  { after: "africa", title: "menu.soon_oceania", about: "menu.soon" } (words in lang/). Empty now.
*/
(function () {
  var t = EduGame.t, site = EduGame.site();
  var SOON = [];
  function el(id) { return document.getElementById(id); }
  function make(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) { e.className = cls; }
    if (text != null) { e.textContent = text; }
    return e;
  }
  function clear(list) { while (list.firstChild) { list.removeChild(list.firstChild); } }

  var CONTINENTS = ["europe", "asia", "africa", "oceania", "north_america", "south_america"];

  function render() {
    site = EduGame.site();                     // again, now the save is read: each package's "done"
    var lists = { main: el("egMenuList"), physical: el("egMenuListPhysical"), countries: el("egMenuListCountries") };
    var byCont = {};                           // the country maps' items, by continent
    var counts = { main: [0, 0], physical: [0, 0], countries: [0, 0] }, n = 0, nextShown = false;   // [done, counted] of each card
    clear(lists.main); clear(lists.physical); clear(lists.countries);
    site.packages.forEach(function (pkg) {
      var opts = (pkg.config && pkg.config.menu) || {}, group = lists.hasOwnProperty(opts.group) ? opts.group : "main";
      var country = group === "countries";
      if (!opts.mark && !country) { n++; }
      if (opts.count !== false) { counts[group][1]++; if (pkg.done) { counts[group][0]++; } }
      var b = make("button", "eg-menu-item" + (pkg.done ? " done" : "") + (opts.wide ? " wide" : ""));
      b.type = "button";
      if (!opts.mark && !country) { b.setAttribute("data-number", String(n)); }   // (its number key: 1-9)
      var mark;
      if (country) {                           // a country map: its flag
        mark = make("span", "eg-menu-flag");
        if (opts.flag) {
          var img = make("img");
          img.src = pkg.url + opts.flag;
          img.alt = "";
          img.addEventListener("error", function () { img.style.display = "none"; });
          mark.appendChild(img);
        }
      } else { mark = make("span", "eg-menu-mark", pkg.done ? "✓" : (opts.mark || String(n))); }
      mark.setAttribute("aria-hidden", "true");
      var text = make("span", "eg-menu-text");
      // (the set's short name, "World": its config "name"; the full title, "Studies In Geography: World", is for Kolibri)
      var name = make("span", "eg-menu-name", pkg.config && pkg.config.name ? t(pkg.config.name) : pkg.title);
      text.appendChild(name);
      if (pkg.description) { text.appendChild(make("span", "eg-menu-about", pkg.description)); }
      if (!pkg.done && !nextShown) {
        nextShown = true;
        b.className += " next";
        name.appendChild(document.createTextNode(" "));
        name.appendChild(make("span", "eg-menu-tag", t("kit.menu_next")));
      }
      b.appendChild(mark);
      b.appendChild(text);
      b.addEventListener("click", function () { EduGame.goTo(pkg.url); });
      var li = make("li", opts.wide ? "wide" : null);
      li.appendChild(b);
      if (country) {
        var c = CONTINENTS.indexOf(opts.continent) >= 0 ? opts.continent : "other";
        (byCont[c] = byCont[c] || []).push(li);
      } else { lists[group].appendChild(li); }
      SOON.forEach(function (s) {
        if (s.after !== pkg.id) { return; }
        var box = make("div", "eg-menu-soon"), mk = make("span", "eg-menu-mark", "…"), tx = make("span", "eg-menu-text");
        mk.setAttribute("aria-hidden", "true");
        tx.appendChild(make("span", "eg-menu-name", t(s.title)));
        tx.appendChild(make("span", "eg-menu-about", t(s.about)));
        box.appendChild(mk);
        box.appendChild(tx);
        var sli = make("li");
        sli.appendChild(box);
        lists[group].appendChild(sli);
      });
    });
    // The country maps: a heading for each continent, then its sets of maps (one alone takes the whole row)
    CONTINENTS.concat(["other"]).forEach(function (c) {
      var items = byCont[c];
      if (!items) { return; }
      if (c !== "other") { lists.countries.appendChild(make("h3", "eg-menu-cont", t("menu.continent_" + c))); }
      var ul = make("ul", "eg-menu-list");
      items.forEach(function (li) {
        if (items.length === 1) { li.className = "wide"; }
        ul.appendChild(li);
      });
      lists.countries.appendChild(ul);
    });
    el("egMenuDone").textContent = t("kit.menu_done", { n: counts.main[0], total: counts.main[1] });
    el("egMenuDonePhysical").textContent = t("kit.menu_done", { n: counts.physical[0], total: counts.physical[1] });
    el("egMenuPhysical").hidden = !lists.physical.firstChild;
    el("egMenuCountries").hidden = !lists.countries.firstChild;
    var more = site.languages.filter(function (l) { return l.packages > site.packages.length; });
    el("egMenuMore").hidden = !more.length;
    el("egMenuMore").textContent = t("kit.menu_more", { names: more.map(function (l) { return l.name; }).join(", ") });
  }

  // The list of keys: the kit's (EduGame.addKeys) puts a ⌨ button beside Options and opens the list with it, ? and /.
  EduGame.addKeys({ id: "menu", keys: [
    { keys: ["Tab", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"], label: "keys.k_tab_menu", does: "keys.t_tab_menu" },
    { keys: ["Home", "End"], label: "keys.k_ends", does: "keys.t_ends" },
    { keys: ["Enter", " "], label: "keys.k_choose", does: "keys.t_choose_menu" },
    { keys: ["1", "2", "3", "4", "5", "6", "7", "8", "9"], label: "keys.k_number", does: "keys.t_number" },
    { help: true }
  ] });
  // The arrow keys go to the nearest set of maps that way, in either card (from nowhere: to "Next"), Home and End to
  // the first and last, and 1-9 open the one with that number.
  EduGame.arrowNav(document.querySelector(".eg-menu"), ".eg-menu-item", { numbers: true, start: ".next" });

  if (!site) { return; }                     // only on the website and in the offline copy
  EduGame.ready().then(render);
})();
