// STORM LEDGER — 70 Achievements Showcase
// Medals pinned inside the ledger cover, from first flight to legend.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.achievementsShowcase = [
    { id: "ach-first-post", name: "First Post", rarity: "common", points: 10, condition: "Deliver your first contract", flavour: "Ink still wet." },
    { id: "ach-ten-rings", name: "Ten Rings Turned", rarity: "common", points: 20, condition: "Pass 10 flip rings", flavour: "Up is a suggestion." },
    { id: "ach-fog-walker", name: "Fog Walker", rarity: "uncommon", points: 40, condition: "Land safely in full fog", flavour: "The estuary applauds, quietly." },
    { id: "ach-night-audit", name: "Night Auditor", rarity: "uncommon", points: 50, condition: "Finish a night sortie", flavour: "Books balanced by beacon light." },
    { id: "ach-storm-rider", name: "Storm Rider", rarity: "rare", points: 100, condition: "Deliver during a storm front", flavour: "The shelf sang. You answered." },
    { id: "ach-perfect-ledger", name: "Perfect Ledger", rarity: "rare", points: 120, condition: "10 deliveries, zero damage", flavour: "Not a blot anywhere." },
    { id: "ach-orphan", name: "Orphan Returned", rarity: "epic", points: 200, condition: "Complete an orphan route", flavour: "No chart. Still home." },
    { id: "ach-hundred", name: "Hundred Contracts", rarity: "epic", points: 250, condition: "Deliver 100 contracts", flavour: "The ledger needs a second volume." },
    { id: "ach-unbroken", name: "Unbroken Seals", rarity: "rare", points: 90, condition: "50 sealed deliveries intact", flavour: "Trust, delivered daily." },
    { id: "ach-legend", name: "Storm Crown", rarity: "legendary", points: 500, condition: "Reach Living Legend standing", flavour: "Towers stand when you pass." }
  ];
  FL.sys.achievementPoints = function (earnedIds) {
    var total = 0;
    FL.data.achievementsShowcase.forEach(function (a) {
      if (earnedIds.indexOf(a.id) !== -1) total += a.points;
    });
    return total;
  };
})();
