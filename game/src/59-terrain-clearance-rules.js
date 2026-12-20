// STORM LEDGER — 59 Terrain Clearance Rules
// Minimum safe altitudes over ridges, valleys and coasts.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.terrainClearanceRules = [
    { terrain: "Ridge line", clearanceFt: 2000, downdraftKt: 15, note: "Cross at 45 degrees" },
    { terrain: "Mountain pass", clearanceFt: 1000, downdraftKt: 10, note: "Keep an escape turn" },
    { terrain: "Valley floor", clearanceFt: 500, downdraftKt: 5, note: "Watch valley fog" },
    { terrain: "Plateau", clearanceFt: 1500, downdraftKt: 8, note: "Density altitude bites" },
    { terrain: "Coastal cliff", clearanceFt: 800, downdraftKt: 6, note: "Sea breeze rotor" },
    { terrain: "Canyon", clearanceFt: 1200, downdraftKt: 12, note: "No turn-around room" },
    { terrain: "Volcanic peak", clearanceFt: 2500, downdraftKt: 18, note: "Lenticular cap cloud" },
    { terrain: "Forest canopy", clearanceFt: 500, downdraftKt: 3, note: "Few forced-landing spots" },
    { terrain: "Urban area", clearanceFt: 1000, downdraftKt: 4, note: "Glide clear of buildings" },
    { terrain: "Glacier", clearanceFt: 1500, downdraftKt: 10, note: "Whiteout risk" },
    { terrain: "Desert mesa", clearanceFt: 1000, downdraftKt: 9, note: "Thermal bumps midday" }
  ];
  // Pure helper: minimum safe altitude for terrain elevation plus rule.
  FL.sys.minSafeAltitude = function (terrain, elevationFt) {
    for (var i = 0; i < FL.data.terrainClearanceRules.length; i++) {
      var r = FL.data.terrainClearanceRules[i];
      if (r.terrain === terrain) return elevationFt + r.clearanceFt;
    }
    return elevationFt + 2000;
  };
})();
