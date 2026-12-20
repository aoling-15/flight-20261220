// STORM LEDGER — 51 Feat Unlock Conditions
// Pilot feats, their trigger conditions, and ledger rewards.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {};
  FL.sys = FL.sys || {};

  FL.data.featUnlockConditions = [
    { id: "first-flip", name: "First Inversion", condition: "Pass a ring and survive the world flipping", reward: 100, tier: "bronze" },
    { id: "clean-sheet", name: "Clean Sheet", condition: "Deliver a full manifest with zero cargo damage", reward: 250, tier: "silver" },
    { id: "storm-runner", name: "Storm Runner", condition: "Complete a sortie inside an active storm front", reward: 400, tier: "gold" },
    { id: "greased-thrice", name: "Thrice Greased", condition: "Score 95+ on three consecutive landings", reward: 350, tier: "gold" },
    { id: "night-post", name: "Night Post", condition: "Deliver after dark with lanterns only", reward: 200, tier: "silver" },
    { id: "fuel-miser", name: "Fuel Miser", condition: "Land with over 40 percent fuel remaining", reward: 150, tier: "bronze" },
    { id: "ring-streak", name: "Ring Streak", condition: "Thread ten rings without missing one", reward: 300, tier: "silver" },
    { id: "gale-landing", name: "Gale Landing", condition: "Land safely in a 35-knot crosswind", reward: 450, tier: "gold" },
    { id: "ledger-keeper", name: "Ledger Keeper", condition: "Deliver 100 contracts across a season", reward: 600, tier: "platinum" },
    { id: "untouched", name: "Untouched", condition: "Finish a storm sortie with no airframe damage", reward: 500, tier: "platinum" }
  ];

  FL.sys.featsByTier = function (feats, tier) {
    return (feats || []).filter(function (feat) { return feat.tier === tier; });
  };
  FL.sys.totalFeatReward = function (feats) {
    return (feats || []).reduce(function (sum, feat) { return sum + feat.reward; }, 0);
  };
})();
