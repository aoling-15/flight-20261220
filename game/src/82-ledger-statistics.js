// STORM LEDGER — 82 ledger statistics: tracked counters and how they format.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.ledgerStatistics = [
    { id: "contractsDone", label: "Contracts delivered", unit: "count", format: "int", group: "career", icon: "stamp" },
    { id: "mailKg", label: "Mail carried", unit: "kg", format: "int", group: "career", icon: "sack" },
    { id: "flightMinutes", label: "Time aloft", unit: "min", format: "duration", group: "career", icon: "clock" },
    { id: "distanceNm", label: "Distance flown", unit: "nm", format: "int", group: "career", icon: "route" },
    { id: "ringsPassed", label: "Flip rings passed", unit: "count", format: "int", group: "skill", icon: "ring" },
    { id: "perfectLandings", label: "Perfect landings", unit: "count", format: "int", group: "skill", icon: "feather" },
    { id: "stormCrossings", label: "Storm fronts crossed", unit: "count", format: "int", group: "skill", icon: "bolt" },
    { id: "bestPayout", label: "Best single payout", unit: "credits", format: "money", group: "ledger", icon: "coin" },
    { id: "totalEarned", label: "Total earned", unit: "credits", format: "money", group: "ledger", icon: "ledger" },
    { id: "fuelBurned", label: "Fuel burned", unit: "L", format: "int", group: "ledger", icon: "gauge" },
    { id: "nearMisses", label: "Near misses", unit: "count", format: "int", group: "skill", icon: "warning" },
    { id: "airportsVisited", label: "Airports visited", unit: "count", format: "int", group: "career", icon: "pin" }
  ];
  FL.sys.formatStatistic = function (stat, value) {
    var v = typeof value === "number" ? value : 0;
    if (stat && stat.format === "money") return v.toLocaleString("en-US") + " cr";
    if (stat && stat.format === "duration") return Math.floor(v / 60) + "h " + (v % 60) + "m";
    return Math.round(v).toLocaleString("en-US") + (stat && stat.unit !== "count" ? " " + stat.unit : "");
  };
})();
