// STORM LEDGER — 76 sky palettes by weather front: gradients, fog, sun tint.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.skyPaletteByFront = [
    { front: "clear", top: "#2a6fd4", horizon: "#cfe8ff", fog: "#dcefff", fogNear: 900, fogFar: 9000, sun: "#fff3d6", ambient: 1.0 },
    { front: "dawn", top: "#3a4a8a", horizon: "#ffb37f", fog: "#f2c9a8", fogNear: 700, fogFar: 7000, sun: "#ffcf9e", ambient: 0.85 },
    { front: "dusk", top: "#2c2a5e", horizon: "#ff8a6b", fog: "#c98a8a", fogNear: 600, fogFar: 6000, sun: "#ffb08a", ambient: 0.75 },
    { front: "overcast", top: "#6b7a8a", horizon: "#c4ccd4", fog: "#b8c0c8", fogNear: 500, fogFar: 4500, sun: "#e8ecef", ambient: 0.8 },
    { front: "rain", top: "#46586a", horizon: "#93a5b5", fog: "#8296a8", fogNear: 300, fogFar: 2800, sun: "#cfd8e0", ambient: 0.65 },
    { front: "storm", top: "#232c3d", horizon: "#5a6a80", fog: "#4a586c", fogNear: 180, fogFar: 1800, sun: "#aebdd0", ambient: 0.5 },
    { front: "fogBank", top: "#9fb2c0", horizon: "#e6edf2", fog: "#dde6ec", fogNear: 60, fogFar: 700, sun: "#f4f7f9", ambient: 0.7 },
    { front: "snow", top: "#8aa4c4", horizon: "#eef4fb", fog: "#e2ecf6", fogNear: 250, fogFar: 2200, sun: "#ffffff", ambient: 0.9 },
    { front: "haze", top: "#7a9cc4", horizon: "#f0dfbc", fog: "#e6d5ae", fogNear: 450, fogFar: 3800, sun: "#ffe9b8", ambient: 0.88 },
    { front: "night", top: "#060a1c", horizon: "#16233f", fog: "#0d1626", fogNear: 400, fogFar: 3500, sun: "#cdd9ff", ambient: 0.32 }
  ];
  FL.sys.paletteForFront = function (front) {
    var list = FL.data.skyPaletteByFront;
    for (var i = 0; i < list.length; i++) if (list[i].front === front) return list[i];
    return list[0];
  };
})();
