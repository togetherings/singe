"""
Play steps for Edugame Kit's real-Kolibri test (the "Real Kolibri" job in
.github/workflows/build.yml; on your own computer: edugame kolibri-test .).

The kit sets up a throwaway Kolibri, adds each package's zip (every package in edugame.json) to a channel of
its own and opens it in Learn as a learner. It checks the save reaches Kolibri, fits SCORM 1.2
and comes back next time; these steps play so there's something to save, in each package:

  1. first visit: the package's first map with mode buttons (not a globe map) in Capitals mode (its pass mark is 0, so every finished
     round counts), played to the end like a learner who doesn't know the answers: click a
     circle, and after the wrong tries the game allows, the one it highlights. Then the results
     page, and Kolibri must count the lesson as done (with no score);
  2. second visit: the menu shows that round's best result again.

Not part of the game (edugame.json's exclude has tests/*).
"""

# Plays a whole round in the page, without looking at the game's answers: clicks a capital that
# isn't found yet (going round them in turn) and, once the game highlights the answer, clicks
# that. Returns how many clicks it took.
PLAY_ROUND = """async () => {
  var game = document.getElementById('game'), next = 0;
  function click(el) { el.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, view: window})); }
  for (var n = 0; n < 50000; n++) {
    await new Promise(function (r) { setTimeout(r, 0); });          // let the game answer, as between real clicks
    if (game.classList.contains('hidden')) return n;                // the results page: the round is over
    var hint = game.querySelector('[data-c].hint');
    if (hint) { click(hint); continue; }
    var open = game.querySelectorAll('[data-c]:not(.found)');
    if (!open.length) return n;
    click(open[next++ % open.length]);
  }
  return -1;
}"""

# The first map with mode buttons (a package of globe maps has none: see globe_only).
CARD = "document.querySelector('#menu .mapCard .modes')"
FIRST = "#menu .mapCard:has(.modes)"


# A package of globe maps only (Physical world): its last map's first box (Lines on the globe: nine places), played
# with the answers from its settings, so the round reaches its goal and counts.
PLAY_GLOBE = """async () => {
  const s = window.GeoMapSettings.find(x => x.id === 'lines'), m = s.models[0].m, order = [];
  Object.keys(m).forEach(p => { if (m[p] !== false && order.indexOf(m[p]) < 0) order.push(m[p]); });
  const game = document.getElementById('game');
  let n = 0;
  for (; n < 60 && !game.classList.contains('hidden'); n++) {
    const el = document.querySelector('#mapBox .region[data-i="' + order.indexOf(document.getElementById('prompt').textContent) + '"]');
    if (!el) return -1;
    el.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await new Promise(r => setTimeout(r, 0));
  }
  return n;
}"""


def last_boxes(game):
    return game.frame.locator("#menu .mapCard").last.locator(".gBox")


def globe_only(game):
    return not game.frame.locator(FIRST).count() and last_boxes(game).count() > 0


def first_visit(game):
    game.check(game.wait_for("!!document.querySelector('#menu .mapCard .modes, #menu .mapCard .gBox')", timeout=60),
               "the menu lists the maps")
    if globe_only(game):
        game.data["map"] = game.frame.locator("#menu .mapCard").last.locator("h3").inner_text()
        last_boxes(game).first.locator(".modeBtn").click()      # not played yet: opens Learn
        game.frame.locator("#learnPlay").click()
        game.check(game.wait_for("!document.getElementById('game').classList.contains('hidden')"),
                   "a round of %s started" % game.data["map"])
        clicks = game.js(PLAY_GLOBE)
        game.check(clicks > 0 and game.wait_for("!document.getElementById('results').classList.contains('hidden')"),
                   "played the round to the end (%s clicks)" % clicks)
        game.data["result"] = game.text("#resMap")
        game.shot("results")
        game.expect_complete = True
        game.page.wait_for_timeout(1000)
        return
    game.data["map"] = game.frame.locator(FIRST).first.locator("h3").inner_text()
    game.frame.locator(FIRST).first.locator('.modeBtn[data-mode="capitals"]').first.click()   # (Major cities on a joined card)
    game.check(game.wait_for("!document.getElementById('game').classList.contains('hidden') && "
                             "document.querySelectorAll('#game [data-c]').length > 0"),
               "a Capitals round of %s started" % game.data["map"])
    game.shot("round")
    clicks = game.js(PLAY_ROUND)
    game.check(clicks > 0 and game.wait_for("!document.getElementById('results').classList.contains('hidden')"),
               "played the round to the end (%s clicks)" % clicks)
    game.data["result"] = game.text("#resMap")
    game.shot("results")
    game.expect_complete = True        # a round that counts: Kolibri gets "passed"
    game.page.wait_for_timeout(1000)


def came_back(game):
    game.check(game.wait_for("!!document.querySelector('#menu .mapCard .modes, #menu .mapCard .gBox')", timeout=60),
               "the menu came back")
    if globe_only(game):
        btn = last_boxes(game).first.locator(".modeBtn")
        game.check("met" in (btn.get_attribute("class") or ""), "the menu shows the round's goal reached")
        return
    capitals = game.frame.locator(FIRST).first.locator('.modeBtn[data-mode="capitals"]').first
    text = capitals.inner_text()
    game.check(any(ch.isdigit() for ch in text) and "%" in text,
               "the menu shows the Capitals round's best result: %s" % " / ".join(text.split("\n")))
