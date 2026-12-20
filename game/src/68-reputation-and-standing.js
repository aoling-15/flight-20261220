// STORM LEDGER — 68 Reputation and Standing
// Standing tiers earned with the Post, the towers, and the storm towns.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {}; FL.ui = FL.ui || {};
  FL.data.reputationAndStanding = [
    { tier: 0, title: "Unknown Courier", minRep: 0, perk: "Standard contracts", insignia: "blank seal" },
    { tier: 1, title: "Reliable Hand", minRep: 100, perk: "Priority loading", insignia: "tin wing" },
    { tier: 2, title: "Ledger Trusted", minRep: 300, perk: "Sealed-mail routes", insignia: "inked wing" },
    { tier: 3, title: "Front Runner", minRep: 700, perk: "Storm-pay +10%", insignia: "brass front" },
    { tier: 4, title: "Ring Counter", minRep: 1200, perk: "Flipgate shortcuts", insignia: "double ring" },
    { tier: 5, title: "Tower Friend", minRep: 2000, perk: "Free beacon priority", insignia: "lit tower" },
    { tier: 6, title: "Storm Ledger Name", minRep: 3200, perk: "Emergency dispatches", insignia: "silver ledger" },
    { tier: 7, title: "Howling Shelf Ace", minRep: 5000, perk: "Orphan routes offered", insignia: "black ribbon" },
    { tier: 8, title: "Master of the Post", minRep: 8000, perk: "Name your contracts", insignia: "gold seal" },
    { tier: 9, title: "Living Legend", minRep: 12000, perk: "Towers stand for you", insignia: "storm crown" }
  ];
  FL.sys.standingForRep = function (rep) {
    var current = FL.data.reputationAndStanding[0];
    FL.data.reputationAndStanding.forEach(function (t) { if (rep >= t.minRep) current = t; });
    return current;
  };
})();
