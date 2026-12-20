// STORM LEDGER — 74 instrument warning lights: lamps, severity, blink rules.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.instrumentWarningLights = [
    { id: "stall", label: "STALL", color: "#ff3b30", severity: 5, blinkHz: 3, tone: "horn", message: "Lower the nose, add power" },
    { id: "terrain", label: "TERRAIN", color: "#ff3b30", severity: 5, blinkHz: 2, tone: "whoop", message: "Pull up — ground closing" },
    { id: "fuelLow", label: "FUEL LOW", color: "#ff9500", severity: 4, blinkHz: 1, tone: "chime", message: "Divert or land soon" },
    { id: "engineHot", label: "ENG HOT", color: "#ff9500", severity: 4, blinkHz: 1, tone: "chime", message: "Reduce throttle, open cowl" },
    { id: "icing", label: "ICING", color: "#64d2ff", severity: 3, blinkHz: 1, tone: "bell", message: "Leave the cloud layer" },
    { id: "gear", label: "GEAR", color: "#ffd60a", severity: 3, blinkHz: 2, tone: "bell", message: "Gear not down and locked" },
    { id: "door", label: "DOOR", color: "#ffd60a", severity: 2, blinkHz: 0, tone: "none", message: "Cargo door unlatched" },
    { id: "pitot", label: "PITOT", color: "#ffd60a", severity: 2, blinkHz: 0, tone: "none", message: "Airspeed may read low" },
    { id: "alternator", label: "ALT FAIL", color: "#ff9500", severity: 3, blinkHz: 1, tone: "chime", message: "Battery only — shed load" },
    { id: "mailLoose", label: "MAIL", color: "#30d158", severity: 1, blinkHz: 0, tone: "none", message: "Sacks shifted in the hold" }
  ];
  FL.sys.activeWarnings = function (lights, minSeverity) {
    var floor = typeof minSeverity === "number" ? minSeverity : 1;
    return (lights || []).filter(function (l) { return l.severity >= floor; })
      .slice().sort(function (a, b) { return b.severity - a.severity; });
  };
})();
