// STORM LEDGER — 63 Sortie Briefing Cards
// Pre-flight cards shown before each sortie: route, risk, reward, and flavour.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.sortieBriefingCards = [
    { id: "brief-dawn-patrol", title: "Dawn Patrol", region: "Vesperine Narrows", risk: 1, reward: 120, cargo: "Weather slips", note: "Calm air, cold coffee, easy ledger ink." },
    { id: "brief-glass-crossing", title: "Glass Crossing", region: "Mirror Sound", risk: 2, reward: 210, cargo: "Lens crates", note: "Flat water hides a crosswind at the far shore." },
    { id: "brief-ember-run", title: "Ember Run", region: "Cinder Coast", risk: 3, reward: 340, cargo: "Forge mail", note: "Thermals lift you; ash blinds the low pass." },
    { id: "brief-fog-ledger", title: "Fog Ledger", region: "Pale Estuary", risk: 3, reward: 360, cargo: "Sealed accounts", note: "Trust the compass, not the shoreline lights." },
    { id: "brief-ring-courier", title: "Ring Courier", region: "Flipgate Chain", risk: 4, reward: 520, cargo: "Priority post", note: "Every ring turns the world; count your flips." },
    { id: "brief-night-audit", title: "Night Audit", region: "Ledger Heights", risk: 4, reward: 560, cargo: "Audit books", note: "Beacon hops only. No heroics after midnight." },
    { id: "brief-storm-post", title: "Storm Post", region: "Howling Shelf", risk: 5, reward: 820, cargo: "Emergency dispatches", note: "The front arrives early. So must you." },
    { id: "brief-salt-express", title: "Salt Express", region: "Brine Flats", risk: 2, reward: 240, cargo: "Salt contracts", note: "Glare off the pans; bring tinted goggles." },
    { id: "brief-orphan-route", title: "Orphan Route", region: "Unmapped Reaches", risk: 5, reward: 900, cargo: "Unknown", note: "No chart, no tower, double pay, no questions." },
    { id: "brief-harvest-mail", title: "Harvest Mail", region: "Amber Fields", risk: 1, reward: 150, cargo: "Seed catalogues", note: "Farmers wave. Geese do not yield." }
  ];
  FL.sys.briefingForRisk = function (maxRisk) {
    return FL.data.sortieBriefingCards.filter(function (c) { return c.risk <= maxRisk; })
      .sort(function (a, b) { return b.reward - a.reward; });
  };
})();
