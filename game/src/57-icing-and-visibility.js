// STORM LEDGER — 57 Icing And Visibility
// Ice accretion and low-visibility conditions and counters.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.icingVisibilityConditions = [
    { id: "rime", type: "icing", tempC: -10, accretion: "rough, opaque", counter: "Boots cycle", severity: 3 },
    { id: "clear-ice", type: "icing", tempC: -2, accretion: "smooth, heavy", counter: "Exit cloud fast", severity: 5 },
    { id: "mixed", type: "icing", tempC: -6, accretion: "layered", counter: "Climb above layer", severity: 4 },
    { id: "frost", type: "icing", tempC: 0, accretion: "ground frost", counter: "De-ice before takeoff", severity: 2 },
    { id: "carb-ice", type: "icing", tempC: 5, accretion: "intake icing", counter: "Carb heat on", severity: 3 },
    { id: "fog", type: "visibility", visM: 300, accretion: "none", counter: "Instrument approach", severity: 4 },
    { id: "haze", type: "visibility", visM: 4000, accretion: "none", counter: "Lower altitude", severity: 2 },
    { id: "blizzard", type: "visibility", visM: 500, accretion: "snow", counter: "Divert", severity: 5 },
    { id: "rain-shaft", type: "visibility", visM: 1500, accretion: "none", counter: "Skirt the cell", severity: 3 },
    { id: "smoke", type: "visibility", visM: 2500, accretion: "none", counter: "Climb above layer", severity: 2 },
    { id: "whiteout", type: "visibility", visM: 100, accretion: "snow", counter: "Trust instruments", severity: 5 }
  ];
  // Pure helper: worst severity among conditions matching a type.
  FL.sys.worstSeverity = function (type) {
    var worst = 0;
    FL.data.icingVisibilityConditions.forEach(function (c) {
      if (c.type === type && c.severity > worst) worst = c.severity;
    });
    return worst;
  };
})();
