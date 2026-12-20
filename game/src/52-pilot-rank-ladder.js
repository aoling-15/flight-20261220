// STORM LEDGER — 52 Pilot Rank Ladder
// Ranks earned by storm-mail pilots as their ledger entries accumulate.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.pilotRankLadder = [
    { id: "rank-01", rank: "Deckhand", minSorties: 0, minScore: 0, insignia: "Plain brass pin", perk: "Access to training lanes" },
    { id: "rank-02", rank: "Courier", minSorties: 5, minScore: 800, insignia: "Single wing stripe", perk: "Standard mail contracts" },
    { id: "rank-03", rank: "Lane Runner", minSorties: 15, minScore: 3000, insignia: "Double wing stripe", perk: "Storm-lane contracts unlocked" },
    { id: "rank-04", rank: "Ring Pilot", minSorties: 30, minScore: 7500, insignia: "Silver ring badge", perk: "Priority refit workshop slots" },
    { id: "rank-05", rank: "Storm Courier", minSorties: 50, minScore: 14000, insignia: "Storm-cloud chevron", perk: "Night post authorization" },
    { id: "rank-06", rank: "Ledger Captain", minSorties: 80, minScore: 24000, insignia: "Gilded ledger clasp", perk: "Heavy hauler aircraft access" },
    { id: "rank-07", rank: "Front Runner", minSorties: 120, minScore: 38000, insignia: "Lightning wing", perk: "Storm-front expedition contracts" },
    { id: "rank-08", rank: "Master of Post", minSorties: 175, minScore: 56000, insignia: "Sealed-letter crest", perk: "Workshop synergy discounts" },
    { id: "rank-09", rank: "Sky Postmaster", minSorties: 250, minScore: 82000, insignia: "Crowned compass rose", perk: "Name entered in the great ledger" },
    { id: "rank-10", rank: "Legend of the Ledger", minSorties: 400, minScore: 130000, insignia: "Storm ledger itself", perk: "A pier named in your honor" }
  ];

  FL.sys.rankForPilot = function (ladder, sorties, score) {
    var earned = null;
    (ladder || []).forEach(function (row) {
      if (sorties >= row.minSorties && score >= row.minScore) earned = row;
    });
    return earned;
  };
})();
