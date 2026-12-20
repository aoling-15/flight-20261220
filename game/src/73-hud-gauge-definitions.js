// STORM LEDGER — 73 HUD gauge definitions: dials, ranges, arcs, and units.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.hudGaugeDefinitions = [
    { id: "airspeed", label: "IAS", unit: "kt", min: 0, max: 220, warn: 55, danger: 38, arc: "#7fd4ff", major: 20, minor: 10, decimals: 0 },
    { id: "altitude", label: "ALT", unit: "ft", min: 0, max: 12000, warn: 800, danger: 400, arc: "#ffd97f", major: 1000, minor: 200, decimals: 0 },
    { id: "verticalSpeed", label: "V/S", unit: "fpm", min: -2000, max: 2000, warn: 1200, danger: 1700, arc: "#9dffb0", major: 500, minor: 100, decimals: 0 },
    { id: "heading", label: "HDG", unit: "deg", min: 0, max: 360, warn: null, danger: null, arc: "#ffffff", major: 30, minor: 10, decimals: 0 },
    { id: "bank", label: "BANK", unit: "deg", min: -60, max: 60, warn: 35, danger: 50, arc: "#ff9d7f", major: 15, minor: 5, decimals: 0 },
    { id: "pitch", label: "PITCH", unit: "deg", min: -30, max: 30, warn: 18, danger: 25, arc: "#c7a6ff", major: 10, minor: 5, decimals: 1 },
    { id: "fuel", label: "FUEL", unit: "%", min: 0, max: 100, warn: 25, danger: 12, arc: "#ffb35c", major: 25, minor: 5, decimals: 0 },
    { id: "engineRpm", label: "RPM", unit: "%", min: 0, max: 110, warn: 95, danger: 103, arc: "#ff7f7f", major: 20, minor: 5, decimals: 0 },
    { id: "windCross", label: "XWIND", unit: "kt", min: -35, max: 35, warn: 18, danger: 27, arc: "#7fffe0", major: 10, minor: 5, decimals: 0 },
    { id: "gForce", label: "G", unit: "g", min: -2, max: 6, warn: 3.5, danger: 4.8, arc: "#f2f27f", major: 1, minor: 0.5, decimals: 1 }
  ];
  FL.sys.gaugeFraction = function (gauge, value) {
    if (!gauge || gauge.max === gauge.min) return 0;
    var f = (value - gauge.min) / (gauge.max - gauge.min);
    return Math.max(0, Math.min(1, f));
  };
})();
