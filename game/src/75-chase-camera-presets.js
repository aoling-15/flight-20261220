// STORM LEDGER — 75 chase camera presets: offsets, FOV, lag, and shake.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.chaseCameraPresets = [
    { id: "classic", name: "Classic Chase", back: 18, up: 5, side: 0, fov: 62, lag: 0.12, shake: 0.3, lookAhead: 30 },
    { id: "close", name: "Close Tail", back: 9, up: 2.5, side: 0, fov: 70, lag: 0.06, shake: 0.5, lookAhead: 18 },
    { id: "wide", name: "Wide Survey", back: 34, up: 12, side: 0, fov: 50, lag: 0.2, shake: 0.1, lookAhead: 55 },
    { id: "wing", name: "Wing Rider", back: 2, up: 1.2, side: 7, fov: 68, lag: 0.03, shake: 0.7, lookAhead: 22 },
    { id: "cockpit", name: "Cockpit", back: -1.5, up: 1.6, side: 0, fov: 74, lag: 0, shake: 0.9, lookAhead: 40 },
    { id: "orbit", name: "Slow Orbit", back: 24, up: 8, side: 14, fov: 55, lag: 0.35, shake: 0, lookAhead: 12 },
    { id: "storm", name: "Storm Runner", back: 14, up: 3.5, side: -3, fov: 78, lag: 0.09, shake: 1.2, lookAhead: 36 },
    { id: "landing", name: "Landing Eye", back: 16, up: 7, side: 4, fov: 58, lag: 0.15, shake: 0.2, lookAhead: 48 },
    { id: "cinematic", name: "Ledger Cinema", back: 28, up: 4, side: -10, fov: 45, lag: 0.4, shake: 0.05, lookAhead: 20 },
    { id: "topDown", name: "Chart Table", back: 0, up: 70, side: 0, fov: 40, lag: 0.25, shake: 0, lookAhead: 0 }
  ];
  FL.sys.cameraPresetById = function (presets, id) {
    var list = presets || FL.data.chaseCameraPresets;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return list[0] || null;
  };
})();
