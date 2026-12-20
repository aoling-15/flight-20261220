// STORM LEDGER — 55 Gate Sequence Planner
// Ordered ring gates that flip the world on each pass.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.gateSequencePlans = [
    { id: "opener", gates: 6, pattern: "straight", flipEvery: 1, parSec: 45, reward: 100 },
    { id: "slalom", gates: 10, pattern: "s-curve", flipEvery: 1, parSec: 70, reward: 180 },
    { id: "staircase", gates: 12, pattern: "climb", flipEvery: 2, parSec: 85, reward: 220 },
    { id: "corkscrew", gates: 14, pattern: "spiral", flipEvery: 1, parSec: 95, reward: 300 },
    { id: "gauntlet", gates: 16, pattern: "tight", flipEvery: 1, parSec: 100, reward: 380 },
    { id: "mirror", gates: 12, pattern: "paired", flipEvery: 1, parSec: 80, reward: 260 },
    { id: "descent", gates: 10, pattern: "dive", flipEvery: 2, parSec: 60, reward: 200 },
    { id: "storm-run", gates: 18, pattern: "random", flipEvery: 1, parSec: 120, reward: 500 },
    { id: "finale", gates: 20, pattern: "mixed", flipEvery: 1, parSec: 135, reward: 650 },
    { id: "practice", gates: 8, pattern: "wide", flipEvery: 3, parSec: 60, reward: 60 }
  ];
  // Pure helper: estimate score for a plan given time and missed gates.
  FL.sys.scoreGateRun = function (plan, elapsedSec, missed) {
    if (!plan) return 0;
    var timeBonus = Math.max(0, plan.parSec - elapsedSec) * 2;
    return Math.max(0, Math.round(plan.reward + timeBonus - missed * 25));
  };
})();
