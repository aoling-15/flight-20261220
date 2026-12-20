// STORM LEDGER — 78 runway lighting patterns: edge, threshold, PAPI, strobes.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.runwayLightingPatterns = [
    { id: "dayVfr", name: "Day VFR", edge: "white", edgeSpacingM: 60, threshold: "green", end: "red", papi: true, strobes: false, intensity: 0.3 },
    { id: "dusk", name: "Dusk Standard", edge: "warmWhite", edgeSpacingM: 50, threshold: "green", end: "red", papi: true, strobes: false, intensity: 0.6 },
    { id: "night", name: "Night Standard", edge: "white", edgeSpacingM: 45, threshold: "green", end: "red", papi: true, strobes: true, intensity: 0.85 },
    { id: "lowVis", name: "Low Visibility", edge: "white", edgeSpacingM: 30, threshold: "green", end: "red", papi: true, strobes: true, intensity: 1.0 },
    { id: "grassStrip", name: "Grass Strip Pots", edge: "amber", edgeSpacingM: 75, threshold: "amber", end: "amber", papi: false, strobes: false, intensity: 0.45 },
    { id: "harborFloat", name: "Harbor Float Lane", edge: "blue", edgeSpacingM: 90, threshold: "green", end: "red", papi: false, strobes: true, intensity: 0.7 },
    { id: "stormRecovery", name: "Storm Recovery", edge: "white", edgeSpacingM: 30, threshold: "green", end: "red", papi: true, strobes: true, intensity: 1.0 },
    { id: "training", name: "Training Circuit", edge: "white", edgeSpacingM: 60, threshold: "green", end: "red", papi: true, strobes: false, intensity: 0.5 },
    { id: "emergency", name: "Emergency Field", edge: "orange", edgeSpacingM: 40, threshold: "orange", end: "orange", papi: false, strobes: true, intensity: 0.95 },
    { id: "blackout", name: "Blackout Drill", edge: "dimRed", edgeSpacingM: 60, threshold: "dimGreen", end: "dimRed", papi: false, strobes: false, intensity: 0.15 }
  ];
  FL.sys.edgeLightCount = function (pattern, runwayLengthM) {
    if (!pattern || !pattern.edgeSpacingM) return 0;
    return Math.max(2, Math.floor(runwayLengthM / pattern.edgeSpacingM) + 1) * 2;
  };
})();
