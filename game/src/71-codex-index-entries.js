// STORM LEDGER — 71 Codex Index Entries
// Index of codex lore: fronts, rings, seals, and the towns between.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.codexIndexEntries = [
    { id: "codex-fronts", title: "Storm Fronts", category: "weather", page: 3, summary: "How fronts are named, tracked, and priced into contracts." },
    { id: "codex-rings", title: "Flip Rings", category: "flight", page: 9, summary: "Why the world turns at a ring, and how counters stay sane." },
    { id: "codex-seals", title: "Post Seals", category: "post", page: 14, summary: "Wax, ink, and the law of the unbroken seal." },
    { id: "codex-ledger", title: "The Storm Ledger", category: "history", page: 1, summary: "The great book every courier's name is entered into." },
    { id: "codex-towers", title: "Beacon Towers", category: "places", page: 21, summary: "Keepers, ribbons, and the language of tower lights." },
    { id: "codex-orphan", title: "Orphan Routes", category: "post", page: 27, summary: "Unmapped deliveries and the couriers who vanish into them." },
    { id: "codex-shelf", title: "The Howling Shelf", category: "places", page: 31, summary: "Geology, gales, and the strongroom at the edge of weather." },
    { id: "codex-icing", title: "Icing & Rime", category: "weather", page: 36, summary: "Ledger Heights cold and the rigs that defeat it." },
    { id: "codex-crew", title: "Dispatchers' Guild", category: "people", page: 40, summary: "The voices on the wire who talk planes home." },
    { id: "codex-standing", title: "Standing & Seals", category: "history", page: 45, summary: "From blank seal to storm crown: how reputation is kept." }
  ];
  FL.sys.codexByCategory = function (category) {
    return FL.data.codexIndexEntries.filter(function (e) { return e.category === category; })
      .sort(function (a, b) { return a.page - b.page; });
  };
})();
