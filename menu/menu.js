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
           "countries": in the third card, "Countries" (the maps of single countries, each with all its maps, physical
           ones too); the others are in the first card (the continents' and the World's countries)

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

  function render() {
    site = EduGame.site();                     // again, now the save is read: each package's "done"
    var lists = { main: el("egMenuList"), physical: el("egMenuListPhysical"), countries: el("egMenuListCountries") };
    var counts = { main: [0, 0], physical: [0, 0], countries: [0, 0] }, n = 0, nextShown = false;   // [done, counted] of each card
    clear(lists.main); clear(lists.physical); clear(lists.countries);
    site.packages.forEach(function (pkg) {
      var opts = (pkg.config && pkg.config.menu) || {}, group = lists.hasOwnProperty(opts.group) ? opts.group : "main";
      if (!opts.mark) { n++; }
      if (opts.count !== false) { counts[group][1]++; if (pkg.done) { counts[group][0]++; } }
      var b = make("button", "eg-menu-item" + (pkg.done ? " done" : "") + (opts.wide ? " wide" : ""));
      b.type = "button";
      if (!opts.mark) { b.setAttribute("data-number", String(n)); }   // (its number key: 1-9)
      var mark = make("span", "eg-menu-mark", pkg.done ? "✓" : (opts.mark || String(n)));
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
      lists[group].appendChild(li);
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
    el("egMenuDone").textContent = t("kit.menu_done", { n: counts.main[0], total: counts.main[1] });
    el("egMenuDonePhysical").textContent = t("kit.menu_done", { n: counts.physical[0], total: counts.physical[1] });
    el("egMenuPhysical").hidden = !lists.physical.firstChild;
    el("egMenuDoneCountries").textContent = t("kit.menu_done", { n: counts.countries[0], total: counts.countries[1] });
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
