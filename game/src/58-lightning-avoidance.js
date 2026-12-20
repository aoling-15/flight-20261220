// STORM LEDGER — 58 Lightning Avoidance
// Cell types, standoff distances and strike effects.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.lightningAvoidanceRules = [
    { cell: "Single cell", standoffNm: 10, strikeRisk: 3, cue: "Isolated tower", action: "Deviate upwind" },
    { cell: "Multicell cluster", standoffNm: 15, strikeRisk: 4, cue: "Merged anvils", action: "Route around cluster" },
    { cell: "Supercell", standoffNm: 20, strikeRisk: 5, cue: "Rotating wall cloud", action: "Stay well clear" },
    { cell: "Squall line", standoffNm: 20, strikeRisk: 5, cue: "Solid radar line", action: "Find a gap or divert" },
    { cell: "Anvil crawl", standoffNm: 12, strikeRisk: 3, cue: "Discharges under anvil", action: "Avoid under-anvil air" },
    { cell: "Embedded storm", standoffNm: 15, strikeRisk: 4, cue: "Hidden in stratiform", action: "Use radar tilt" },
    { cell: "Orographic storm", standoffNm: 10, strikeRisk: 3, cue: "Anchored to ridge", action: "Cross at a pass gap" },
    { cell: "Nocturnal cell", standoffNm: 12, strikeRisk: 4, cue: "Flashes at night", action: "Widen standoff" },
    { cell: "Decaying cell", standoffNm: 8, strikeRisk: 2, cue: "Rain area shrinking", action: "Wait or skirt edge" },
    { cell: "Tropical cell", standoffNm: 15, strikeRisk: 4, cue: "Warm rain, few flashes", action: "Respect turbulence" }
  ];
  // Pure helper: is a distance safe for a given cell type?
  FL.sys.isLightningSafe = function (cellName, distanceNm) {
    for (var i = 0; i < FL.data.lightningAvoidanceRules.length; i++) {
      var r = FL.data.lightningAvoidanceRules[i];
      if (r.cell === cellName) return distanceNm >= r.standoffNm;
    }
    return distanceNm >= 20;
  };
})();
