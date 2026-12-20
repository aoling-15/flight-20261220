// STORM LEDGER — 56 Turbulence Severity Scale
// Bumpiness grades from smooth air to structural danger.
(function () {
  var FL = window.FL = window.FL || {};
  FL.data = FL.data || {}; FL.sys = FL.sys || {};
  FL.data.turbulenceSeverityScale = [
    { level: 0, name: "Smooth", gRange: "0.0-0.1", shake: 0, action: "Normal flight", damagePerSec: 0 },
    { level: 1, name: "Light Chop", gRange: "0.1-0.3", shake: 1, action: "Secure loose cargo", damagePerSec: 0 },
    { level: 2, name: "Light", gRange: "0.3-0.5", shake: 2, action: "Reduce speed slightly", damagePerSec: 0 },
    { level: 3, name: "Moderate", gRange: "0.5-0.8", shake: 4, action: "Maneuvering speed", damagePerSec: 1 },
    { level: 4, name: "Moderate-Severe", gRange: "0.8-1.1", shake: 6, action: "Change altitude", damagePerSec: 2 },
    { level: 5, name: "Severe", gRange: "1.1-1.5", shake: 9, action: "Exit area immediately", damagePerSec: 4 },
    { level: 6, name: "Extreme", gRange: "1.5+", shake: 14, action: "Survival only", damagePerSec: 8 },
    { level: 7, name: "Rotor", gRange: "varies", shake: 11, action: "Avoid lee of ridges", damagePerSec: 6 },
    { level: 8, name: "Clear-Air", gRange: "0.4-1.0", shake: 5, action: "No visual warning", damagePerSec: 2 },
    { level: 9, name: "Wake", gRange: "0.3-0.9", shake: 7, action: "Offset behind heavies", damagePerSec: 3 }
  ];
  // Pure helper: return the scale entry for a level, clamped to range.
  FL.sys.turbulenceAt = function (level) {
    var list = FL.data.turbulenceSeverityScale;
    var idx = Math.max(0, Math.min(list.length - 1, Math.round(level || 0)));
    return list[idx];
  };
})();
